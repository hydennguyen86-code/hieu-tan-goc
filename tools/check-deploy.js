#!/usr/bin/env node
/* Kiểm tra nhanh sau triển khai (docs/TRIEN-KHAI.md). CHỈ ĐỌC: gửi GET tới trang, không ghi gì lên máy chủ.
 *   node tools/check-deploy.js http://127.0.0.1:8875                     # so với HEAD của repo này
 *   node tools/check-deploy.js https://<trang> --commit origin/qoder-noi-dung
 * Báo:
 *   - file thiếu: index.html gọi tới, hoặc manifest bài học (lessons/manifest.js) liệt kê mà trang trả lỗi
 *     ("manifest mới nhưng thiếu file bài");
 *   - file khác bản mong đợi ("trang còn phục vụ bản cũ"), và commit nào trên nhánh khớp với bản đang chạy
 *     (so mã băm git blob của từng file với 40 commit gần nhất).
 * Thoát 0 khi trang đủ file và khớp đúng commit mong đợi; 1 khi có vấn đề; 2 khi không gọi được trang.
 */
'use strict';
const crypto = require('crypto');
const path = require('path');
const { execFileSync } = require('child_process');
const ROOT = path.join(__dirname, '..');

function git(args) { return execFileSync('git', ['-C', ROOT].concat(args), { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }); }
/** git's own hash of a file's bytes: the same value `git ls-tree` prints, so served bytes can be matched to any commit. */
function blobHash(buf) { return crypto.createHash('sha1').update('blob ' + buf.length + '\0').update(buf).digest('hex'); }
/** { 'path/in/repo': blobHash } for one commit. */
function tree(commit) {
  const out = {};
  git(['ls-tree', '-r', commit]).split('\n').forEach((line) => { const m = line.match(/^\d+ blob ([0-9a-f]{40})\t(.+)$/); if (m) out[m[2]] = m[1]; });
  return out;
}
async function get(base, rel) {
  try {
    const r = await fetch(base.replace(/\/$/, '') + '/' + rel, { redirect: 'manual', cache: 'no-store' });
    return { status: r.status, body: r.status === 200 ? Buffer.from(await r.arrayBuffer()) : null };
  } catch (e) { return { status: 0, error: e.message, body: null }; }
}
/** The files a running copy must serve: index.html, its scripts and styles, every lesson of the served manifest, every mock exam. */
function wanted(index, manifest, mockExams, synthesisIndex, labsIndex, drillsIndex) {
  const list = ['index.html'];
  const re = /<(?:script[^>]*\ssrc|link[^>]*\shref)="([^"]+)"/g; let m;
  while ((m = re.exec(index))) if (!/^(https?:|data:)?\/\/|^data:/.test(m[1])) list.push(m[1].replace(/^\.?\//, ''));
  if (list.includes('js/synthesis/index.js')) {
    const grades = new Set();
    if (typeof synthesisIndex === 'string' && synthesisIndex.length) {
      const gRe = /"grade"\s*:\s*([1-9])/g;
      while ((m = gRe.exec(synthesisIndex))) grades.add(m[1]);
    }
    const gradeList = grades.size ? Array.from(grades).sort() : ['1', '2', '3', '4', '5', '6', '7', '8', '9'];
    gradeList.forEach((g) => list.push('js/synthesis/g' + g + '.js'));
    list.push('js/synthesis-content.js');
  }
  if (list.includes('js/labs-index.js') && typeof labsIndex === 'string' && labsIndex.length) {
    const fRe = /"file"\s*:\s*"([a-z0-9-]+)"/g;
    while ((m = fRe.exec(labsIndex))) list.push('js/labs/' + m[1] + '.js');
  }
  if (list.includes('js/drills-index.js') && typeof drillsIndex === 'string' && drillsIndex.length) {
    const cfMatch = /"courseFiles"\s*:\s*(\{[^}]+\})/.exec(drillsIndex);
    if (cfMatch) {
      const dRe = /"([a-z0-9-]+)"/g;
      let dm;
      const keys = new Set(['toan3', 'tnxh3', 'toan7', 'sinhhoc7', 'hoahoc7', 'vatly7']);
      while ((dm = dRe.exec(cfMatch[1]))) if (!keys.has(dm[1])) list.push('drills/' + dm[1] + '.js');
    }
  }
  const ids = []; const idRe = /\bid:\s*'([a-z0-9]+(?:-[a-z0-9]+)*)'/g;
  const body = manifest.slice(manifest.indexOf('lessons'));
  while ((m = idRe.exec(body))) ids.push(m[1]);
  ids.forEach((id) => { list.push('lessons/' + id + '/widgets.js', 'lessons/' + id + '/lesson.js'); });
  const files = (mockExams.match(/var FILES = \[([^\]]*)\]/) || [, ''])[1].match(/'([a-z0-9-]+)'/g) || [];
  files.forEach((f) => list.push('exams/' + f.replace(/'/g, '') + '.js'));
  return { files: Array.from(new Set(list)), lessons: ids.length, exams: files.length };
}

async function check(base, opts) {
  opts = opts || {};
  const expect = opts.commit || 'HEAD';
  const expectSha = git(['rev-parse', expect]).trim();
  const index = await get(base, 'index.html');
  if (index.status !== 200) return { ok: false, fatal: 'index.html: ' + (index.error || 'HTTP ' + index.status) };
  const man = await get(base, 'lessons/manifest.js'), mock = await get(base, 'js/mock-exams.js');
  if (man.status !== 200 || mock.status !== 200) return { ok: false, fatal: 'lessons/manifest.js or js/mock-exams.js: HTTP ' + man.status + '/' + mock.status };
  const indexHtml = index.body.toString('utf8');
  const synIdx = /src="\.?\/?js\/synthesis\/index\.js"/.test(indexHtml) ? await get(base, 'js/synthesis/index.js') : null;
  const labIdx = /src="\.?\/?js\/labs-index\.js"/.test(indexHtml) ? await get(base, 'js/labs-index.js') : null;
  const drillIdx = /src="\.?\/?js\/drills-index\.js"/.test(indexHtml) ? await get(base, 'js/drills-index.js') : null;
  const w = wanted(indexHtml, man.body.toString('utf8'), mock.body.toString('utf8'),
    synIdx && synIdx.status === 200 ? synIdx.body.toString('utf8') : undefined,
    labIdx && labIdx.status === 200 ? labIdx.body.toString('utf8') : undefined,
    drillIdx && drillIdx.status === 200 ? drillIdx.body.toString('utf8') : undefined);
  const served = {}, missing = [];
  const queue = w.files.slice();
  await Promise.all(Array.from({ length: 8 }, async () => {
    while (queue.length) {
      const rel = queue.shift(), r = rel === 'index.html' ? index : rel === 'lessons/manifest.js' ? man : rel === 'js/mock-exams.js' ? mock : (rel === 'js/synthesis/index.js' && synIdx) ? synIdx : (rel === 'js/labs-index.js' && labIdx) ? labIdx : (rel === 'js/drills-index.js' && drillIdx) ? drillIdx : await get(base, rel);
      if (r.status !== 200) missing.push(rel + ' (' + (r.error || 'HTTP ' + r.status) + ')'); else served[rel] = blobHash(r.body);
    }
  }));
  const want = tree(expectSha);
  const differ = Object.keys(served).filter((rel) => want[rel] !== served[rel]).sort();
  /* which commit of the branch is running: the newest one whose files all match */
  let running = null;
  if (differ.length) {
    const log = git(['log', '--format=%H %h %s', '-n', String(opts.depth || 40), opts.branch || expect]).trim().split('\n');
    for (const line of log) {
      const [sha, short, ...msg] = line.split(' '), t = tree(sha);
      if (Object.keys(served).every((rel) => t[rel] === served[rel])) { running = { sha, short, subject: msg.join(' ') }; break; }
    }
  } else running = { sha: expectSha, short: expectSha.slice(0, 7), subject: git(['log', '-1', '--format=%s', expectSha]).trim() };
  return { ok: !missing.length && !differ.length, expect: expectSha, files: w.files.length, lessons: w.lessons, exams: w.exams, missing: missing.sort(), differ, running };
}

module.exports = { check, blobHash, wanted };

if (require.main === module) {
  const args = process.argv.slice(2), url = args.find((a) => /^https?:\/\//.test(a));
  const opt = (k) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : undefined; };
  if (!url) { console.error('Cách dùng: node tools/check-deploy.js <url> [--commit <ref>] [--branch <ref>]'); process.exit(2); }
  check(url, { commit: opt('--commit'), branch: opt('--branch') }).then((r) => {
    if (r.fatal) { console.error('KHÔNG KIỂM ĐƯỢC: ' + r.fatal); process.exit(2); }
    console.log('Trang: ' + url);
    console.log('Mong đợi commit: ' + r.expect.slice(0, 7) + ' · ' + r.files + ' file (' + r.lessons + ' bài, ' + r.exams + ' đề thi thử)');
    console.log('Bản đang chạy: ' + (r.running ? r.running.short + ' · ' + r.running.subject : 'không khớp commit nào trong 40 commit gần nhất (bản sửa tay?)'));
    if (r.missing.length) { console.log('THIẾU FILE (' + r.missing.length + '): manifest/index gọi tới nhưng trang không trả về:'); r.missing.forEach((m) => console.log('  - ' + m)); }
    if (r.differ.length) { console.log('KHÁC BẢN MONG ĐỢI (' + r.differ.length + '): trang còn phục vụ bản cũ hoặc bản khác:'); r.differ.slice(0, 30).forEach((m) => console.log('  - ' + m)); if (r.differ.length > 30) console.log('  … và ' + (r.differ.length - 30) + ' file nữa'); }
    console.log(r.ok ? 'KẾT QUẢ: ĐẠT' : 'KẾT QUẢ: CHƯA ĐẠT');
    process.exit(r.ok ? 0 : 1);
  });
}
