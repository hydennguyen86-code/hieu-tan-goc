/* Thư viện tranh dùng chung (js/tranh.js): đủ tệp WebP nhẹ, có dòng CREDITS, server phục vụ được,
 * chọn tranh theo bài → chủ đề → môn + khối lớp → hình dự phòng SVG, cho mọi lớp 1–9. Run: node --test tests/tranh.test.js */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { load, ROOT } = require('./helpers');

const { KL, run } = load();
run('js/tranh.js');
const T = KL.tranh;

test('index.html loads js/tranh.js before the home screen that uses it', () => {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const a = html.indexOf('src="js/tranh.js"'), b = html.indexOf('src="js/htg2-home.js"');
  assert.ok(a > 0 && b > a);
});

test('every picture: lessons exist, each WebP width exists, is WebP, 5:3, under 60 KB, credited and served', () => {
  const files = [];
  T.all().forEach((p) => {
    p.lessons.forEach((id) => assert.ok(KL.nodes[id], p.id + ': unknown lesson ' + id));
    p.topics.forEach((t) => assert.ok(T.topics[t], p.id + ': unknown topic ' + t));
    assert.equal(p.ratio.join(':'), '5:3');
    assert.ok(p.grades[0] >= 1 && p.grades[1] <= 9 && p.grades[0] <= p.grades[1]);
    T.files(p).forEach((f, i) => {
      const b = fs.readFileSync(path.join(ROOT, f));
      assert.equal(b.slice(0, 4).toString(), 'RIFF', f); assert.equal(b.slice(8, 12).toString(), 'WEBP', f);
      assert.ok(b.length < 60 * 1024, f + ' is ' + b.length + ' bytes');
      // VP8 (lossy) frame header: width/height at bytes 26–29
      const w = b.readUInt16LE(26) & 0x3fff, h = b.readUInt16LE(28) & 0x3fff;
      assert.equal(w, p.widths[i], f + ' width'); assert.ok(Math.abs(h - w * 3 / 5) <= 1, f + ' is not 5:3 (' + w + '×' + h + ')');
      files.push(f);
    });
  });
  const credits = fs.readFileSync(path.join(ROOT, 'img/tranh/CREDITS.md'), 'utf8');
  T.all().forEach((p) => assert.ok(credits.indexOf(p.src.replace('img/tranh/', '') + '-{') >= 0, p.id + ' not in CREDITS.md'));
  const code = 'import importlib.util,sys,pathlib;s=importlib.util.spec_from_file_location("o",sys.argv[1]);o=importlib.util.module_from_spec(s);s.loader.exec_module(o);' +
    'r=pathlib.Path(sys.argv[2]);print("\\n".join(str(o.asset_path(r,"/"+h) is not None) for h in sys.argv[3:]))';
  const out = execFileSync('python3', ['-c', code, path.join(ROOT, 'serve-learning.py'), ROOT].concat(files), { encoding: 'utf8' }).trim().split('\n');
  files.forEach((f, i) => assert.equal(out[i], 'True', f + ' is not served'));
  // no PNG originals in the repo folder
  fs.readdirSync(path.join(ROOT, 'img/tranh')).forEach((d) => {
    const dir = path.join(ROOT, 'img/tranh', d);
    if (fs.statSync(dir).isDirectory()) fs.readdirSync(dir).forEach((f) => assert.match(f, /^[a-z0-9-]+-\d{3,4}\.webp$/, d + '/' + f));
  });
});

test('pick: the lesson first, then its topic, then the subject for that age, else a light SVG', () => {
  const a = T.pick({ lesson: 'm3-perimeter-area', grade: 3 });
  assert.equal(a.kind, 'img'); assert.equal(a.id, 'vuon-rau'); assert.equal(a.level, 'lesson'); assert.equal(a.bg, '#fff0ca');
  const b = T.pick({ lesson: 'm7-proportional', grade: 7 });
  assert.equal(b.id, 'dap-xe'); assert.equal(b.level, 'lesson'); assert.equal(b.bg, '#d9eef7');
  const c = T.pick({ lesson: 'p7-speed', grade: 7 });                      // same topic (tỉ lệ, tốc độ), Physics
  assert.equal(c.id, 'dap-xe'); assert.equal(c.level, 'topic');
  const d = T.pick({ lesson: 'm3-shapes-make', grade: 3 });   // same topic; m3-measure now has its own picture
  assert.equal(d.id, 'vuon-rau'); assert.equal(d.level, 'topic');
  const e = T.pick({ lesson: 'm7-polynomial', grade: 7 });                  // no picture yet: drawn fallback for Maths, older band
  assert.equal(e.kind, 'svg'); assert.equal(e.level, 'fallback'); assert.equal(e.id, 'fallback-math-old'); assert.equal(e.bg, '#d9eef7');
  assert.equal(T.pick({ lesson: 'b7-respiration', grade: 7 }).id, 'fallback-life-old');
  assert.equal(T.pick({ subject: 'science', grade: 3 }).id, 'fallback-life-young');
  assert.equal(T.pick({}).id, 'fallback-any-young');
  // grade bands keep a picture for its own ages: a topic picture for 1–5 is not reused for grade 8
  T.topic('t-test', ['m8-polynomials']); T.all()[0].topics.push('t-test');
  assert.equal(T.pick({ lesson: 'm8-polynomials', grade: 8 }).kind, 'svg');
  T.all()[0].topics.pop();
});

test('every grade 1–9 and every subject gets something to show, and fallbacks carry no words', () => {
  for (let g = 1; g <= 9; g++) ['math', 'physics', 'chemistry', 'biology', 'science', 'natsci', 'history'].forEach((s) => {
    const p = T.pick({ subject: s, grade: g });
    assert.ok(p.bg && (p.kind === 'img' || p.kind === 'svg'));
    if (p.kind === 'svg') {
      const svg = T.fallbackSvg(p.group, p.band);
      assert.ok(svg.length < 4000, 'fallback stays light');
      assert.doesNotMatch(svg, /<text|<image|href=/);
    }
  });
});

test('PT-1 lab pictures: each one belongs to its own lesson and age band only', () => {
  [['m3-fractions', 'chia-banh', 3, '#fce7d6'], ['m3-mul-div', 'dia-cam', 3, '#fff0ca'], ['m3-clock', 'xem-phim', 3, '#e3eef9'],
    ['m7-triangle-sides', 'que-tam-giac', 7, '#e6f0e8'], ['p7-reflection', 'den-guong', 7, '#e8e6f5'], ['c7-atom', 'phong-thi-nghiem', 7, '#dff1f1']]
    .forEach(([lesson, id, grade, bg]) => {
      const p = T.pick({ lesson, grade });
      assert.equal(p.kind, 'img'); assert.equal(p.id, id); assert.equal(p.level, 'lesson'); assert.equal(p.bg, bg);
    });
  // no topic or subject sharing: another chemistry or maths lesson still gets the drawn fallback
  assert.equal(T.pick({ lesson: 'c7-bonds', grade: 7 }).kind, 'svg');
  assert.equal(T.pick({ lesson: 'm3-shapes-make', grade: 3 }).id, 'vuon-rau');
});

test('PT-2 and PT-3 lab pictures: each one belongs to its own lesson and age band only', () => {
  [['m3-measure', 'rot-nuoc', 3, '#e3f2f5'], ['m3-money', 'cho-que', 3, '#fbebd3'], ['m3-times-more-less', 'bi-ve', 3, '#eaf3dc'], ['m3-chance', 'tui-bi', 3, '#f3e6f4'], ['s3-sun-shadow', 'cam-que', 3, '#fff0ca'], ['s3-day-night', 'chang-vang', 3, '#e3eef9'], ['p7-light-shadow', 'bong-tay', 7, '#e8e6f5'], ['c7-valence', 'tinh-the-muoi', 7, '#dff1f1'], ['b7-seed-germination', 'hat-dau', 7, '#e6f0e8'], ['p7-braking', 'qua-duong', 7, '#e3eef9'], ['m7-parallel', 'cau-vuot', 7, '#edebe3']]
    .forEach(([lesson, id, grade, bg]) => {
      const p = T.pick({ lesson, grade });
      assert.equal(p.kind, 'img', lesson); assert.equal(p.id, id); assert.equal(p.level, 'lesson'); assert.equal(p.bg, bg);
    });
  assert.equal(T.pick({ lesson: 'p7-speed', grade: 7 }).id, 'dap-xe');   // still the bike ride, through its topic
});
