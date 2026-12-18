/* Thư viện tranh minh họa dùng chung (Hiểu Tận Gốc 2.0).
 * Tranh chỉ để trang trí: alt rỗng, aria-hidden, không chữ, không số. Nút, chữ, công thức, sơ đồ và trạng thái luôn dựng bằng HTML/CSS/SVG.
 *
 * Chọn tranh theo thứ tự: bài học → chủ đề → môn + khối lớp → hình dự phòng (SVG nhẹ vẽ bằng mã, theo môn và độ tuổi).
 *   KL.tranh.pick({ lesson, subject, grade }) → { kind: 'img'|'svg', id, level: 'lesson'|'topic'|'subject'|'fallback', bg, ... }
 *   KL.tranh.el(pick, { sizes })               → <div class="htg-art"> với <img srcset> WebP (lazy, có width/height) hoặc <svg>
 *
 * Thêm tranh cho một bài: đặt các bản WebP 5:3 vào img/tranh/<id-bài>/<tên>-<rộng>.webp (480/720/1080, mỗi bản < 60 KB),
 * ghi một dòng vào img/tranh/CREDITS.md, rồi gọi add() bên dưới. Ảnh gốc (PNG) để ngoài repo.
 * Chạy được cho mọi lớp 1–9: grades là khoảng khối lớp tranh hợp với độ tuổi.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};
  var PICS = [], TOPICS = {};
  var W = [480, 720, 1080], RATIO = [5, 3];
  // nền phía trên của tranh: khung chữ dùng đúng màu này để chữ và tranh liền một mảng
  var BAND = { young: { bg: '#fff0ca', hill: '#a8ce7c', hill2: '#639c54' }, old: { bg: '#d9eef7', hill: '#79b9ba', hill2: '#4799ba' } };
  var SUBJECT_GROUP = { math: 'math', physics: 'physics', chemistry: 'chemistry', biology: 'life', science: 'life', natsci: 'life' };

  function band(grade) { return (grade || 0) <= 5 ? 'young' : 'old'; }

  /** A topic: a named group of lessons that may share a picture. */
  function topic(id, lessons) { TOPICS[id] = (TOPICS[id] || []).concat(lessons); }
  /** A picture: { id, src (no width/extension), bg, lessons, topics, subjects, grades: [from, to], widths } */
  function add(pic) {
    var x = { id: pic.id, src: pic.src, bg: pic.bg || null, lessons: pic.lessons || [], topics: pic.topics || [], subjects: pic.subjects || [],
      grades: pic.grades || [1, 9], widths: pic.widths || W, ratio: pic.ratio || RATIO };
    PICS.push(x);
    return x;
  }
  function topicsOf(lesson) { return Object.keys(TOPICS).filter(function (t) { return TOPICS[t].indexOf(lesson) >= 0; }); }
  function inGrades(x, g) { return !g || (g >= x.grades[0] && g <= x.grades[1]); }
  function subjectOf(lesson) {
    var n = lesson && KL.nodes ? KL.nodes[lesson] : null;
    return n ? n.subject : null;
  }

  function pick(o) {
    o = o || {};
    var g = o.grade, lesson = o.lesson || null, subject = o.subject || subjectOf(lesson), found = null, level = null;
    if (lesson) found = PICS.filter(function (x) { return x.lessons.indexOf(lesson) >= 0; })[0], level = 'lesson';
    if (!found && lesson) {
      var ts = topicsOf(lesson);
      found = PICS.filter(function (x) { return inGrades(x, g) && x.topics.some(function (t) { return ts.indexOf(t) >= 0; }); })[0]; level = 'topic';
    }
    if (!found && subject) found = PICS.filter(function (x) { return inGrades(x, g) && x.subjects.indexOf(subject) >= 0; })[0], level = 'subject';
    var b = band(g);
    if (found) return { kind: 'img', id: found.id, level: level, bg: found.bg || BAND[b].bg, src: found.src, widths: found.widths, ratio: found.ratio };
    return { kind: 'svg', id: 'fallback-' + (SUBJECT_GROUP[subject] || 'any') + '-' + b, level: 'fallback', bg: BAND[b].bg, group: SUBJECT_GROUP[subject] || 'any', band: b };
  }

  function files(pic) { return pic.widths.map(function (w) { return pic.src + '-' + w + '.webp'; }); }

  /* ---------- hình dự phòng: SVG nhẹ, không chữ; đồi + mặt trời theo độ tuổi, một biểu tượng theo môn ---------- */
  var MOTIF = {
    math: '<g transform="translate(330 150)"><rect x="-70" y="-50" width="140" height="100" rx="8" fill="#fffdf6" stroke="#2f5d57" stroke-width="5"/><path d="M-70 -17H70M-70 17H70M-23 -50V50M23 -50V50" stroke="#2f5d57" stroke-width="3" opacity=".5"/><rect x="-70" y="-50" width="47" height="33" fill="#ffb44d" opacity=".8"/><path d="M95 40l40-70l40 70z" fill="#ff8a5c"/><circle cx="-115" cy="10" r="26" fill="#5ba3c8"/></g>',
    physics: '<g transform="translate(330 150)" fill="none" stroke-linecap="round"><path d="M-110 0q27-45 55 0t55 0t55 0t55 0" stroke="#2f6d9a" stroke-width="8"/><path d="M-80 60h160" stroke="#ff8a5c" stroke-width="10"/><circle cx="0" cy="-70" r="18" fill="#ffbf4b" stroke="none"/></g>',
    chemistry: '<g transform="translate(330 150)"><path d="M-30-80h60M-18-80v45l-55 95q-6 14 10 14h126q16 0 10-14l-55-95v-45" fill="#fffdf6" stroke="#2f5d57" stroke-width="6" stroke-linejoin="round"/><path d="M-55 40h110l14 26q4 8-6 8h-126q-10 0-6-8z" fill="#7cc4b8"/><circle cx="-10" cy="45" r="7" fill="#fff"/><circle cx="18" cy="55" r="5" fill="#fff"/></g>',
    life: '<g transform="translate(330 160)"><path d="M0 70V-10" stroke="#3c6e3a" stroke-width="8"/><path d="M0 10Q-80 0-75-70Q-5-60 0 10" fill="#78b85a"/><path d="M0 -10Q70-20 72-85Q8-80 0-10" fill="#9ccc65"/><circle cx="85" cy="30" r="14" fill="#ff8a5c"/></g>',
    any: '<g transform="translate(330 150)"><circle r="55" fill="#fffdf6" stroke="#2f5d57" stroke-width="6"/><path d="M-20 0l14 16l30-34" fill="none" stroke="#2f8a6a" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></g>'
  };
  function fallbackSvg(group, b) {
    var c = BAND[b];
    return '<svg viewBox="0 0 550 330" focusable="false" preserveAspectRatio="xMaxYMax meet">' +
      '<circle cx="470" cy="70" r="42" fill="#ffbf4b" opacity=".85"/><path d="M80 92q0-19 25-17q12-41 49-8q24-2 25 25" fill="#fff"/>' +
      '<path d="M0 250Q160 170 330 230Q450 180 550 205V330H0Z" fill="' + c.hill + '"/><path d="M0 330Q186 236 329 270Q430 235 550 258V330" fill="' + c.hill2 + '"/>' +
      (MOTIF[group] || MOTIF.any) + '</svg>';
  }

  function el(p, opts) {
    var h = KL.ui.h, box = h('div.htg-art', { 'aria-hidden': 'true', 'data-art': p.id, 'data-art-level': p.level });
    if (p.kind === 'img') {
      var last = p.widths[p.widths.length - 1];
      box.appendChild(h('img', { src: p.src + '-' + p.widths[1 % p.widths.length] + '.webp', alt: '',
        srcset: p.widths.map(function (w) { return p.src + '-' + w + '.webp ' + w + 'w'; }).join(', '),
        sizes: (opts && opts.sizes) || '(max-width: 760px) calc(100vw - 2rem), 560px',
        width: String(last), height: String(Math.round(last * p.ratio[1] / p.ratio[0])), loading: 'lazy', decoding: 'async', draggable: 'false' }));
    } else {
      box.innerHTML = fallbackSvg(p.group, p.band);
    }
    return box;
  }

  KL.tranh = { add: add, topic: topic, pick: pick, el: el, files: files, all: function () { return PICS.slice(); }, topics: TOPICS, band: band, fallbackSvg: fallbackSvg };

  /* ---------- chủ đề ---------- */
  topic('t3-hinh-do-luong', ['m3-perimeter-area', 'm3-shapes-make', 'm3-measure']);   // Toán 3: hình phẳng, đo lường
  topic('t7-ti-le-chuyen-dong', ['m7-proportional', 'p7-speed']);   // Toán 7 + Lý 7: đại lượng tỉ lệ thuận, tốc độ (đi đều). Chỉ gom bài hợp cảnh đạp xe

  /* ---------- tranh (Gemini Nano Banana, cắt 5:3, xem img/tranh/CREDITS.md) ---------- */
  add({ id: 'vuon-rau', src: 'img/tranh/m3-perimeter-area/vuon-rau', bg: '#fff0ca',
    lessons: ['m3-perimeter-area'], topics: ['t3-hinh-do-luong'], grades: [1, 5] });
  add({ id: 'dap-xe', src: 'img/tranh/m7-proportional/dap-xe', bg: '#d9eef7',
    lessons: ['m7-proportional'], topics: ['t7-ti-le-chuyen-dong'], grades: [6, 9] });
  // Lô phòng thử PT-1 (18/12): mỗi tranh gắn đúng một bài, không chia sẻ theo chủ đề vì cảnh chỉ hợp bài đó
  add({ id: 'chia-banh', src: 'img/tranh/m3-fractions/chia-banh', bg: '#fce7d6', lessons: ['m3-fractions'], grades: [1, 5] });
  add({ id: 'dia-cam', src: 'img/tranh/m3-mul-div/dia-cam', bg: '#fff0ca', lessons: ['m3-mul-div'], grades: [1, 5] });
  add({ id: 'xem-phim', src: 'img/tranh/m3-clock/xem-phim', bg: '#e3eef9', lessons: ['m3-clock'], grades: [1, 5] });
  add({ id: 'que-tam-giac', src: 'img/tranh/m7-triangle-sides/que-tam-giac', bg: '#e6f0e8', lessons: ['m7-triangle-sides'], grades: [6, 9] });
  add({ id: 'den-guong', src: 'img/tranh/p7-reflection/den-guong', bg: '#e8e6f5', lessons: ['p7-reflection'], grades: [6, 9] });
  add({ id: 'phong-thi-nghiem', src: 'img/tranh/c7-atom/phong-thi-nghiem', bg: '#dff1f1', lessons: ['c7-atom'], grades: [6, 9] });
  // Lô phòng thử PT-2, PT-3 (18/12). p7-speed dùng tranh đạp xe qua chủ đề, không vẽ thêm
  add({ id: 'rot-nuoc', src: 'img/tranh/m3-measure/rot-nuoc', bg: '#e3f2f5', lessons: ['m3-measure'], grades: [1, 5] });
  add({ id: 'cho-que', src: 'img/tranh/m3-money/cho-que', bg: '#fbebd3', lessons: ['m3-money'], grades: [1, 5] });
  add({ id: 'bi-ve', src: 'img/tranh/m3-times-more-less/bi-ve', bg: '#eaf3dc', lessons: ['m3-times-more-less'], grades: [1, 5] });
  add({ id: 'tui-bi', src: 'img/tranh/m3-chance/tui-bi', bg: '#f3e6f4', lessons: ['m3-chance'], grades: [1, 5] });
  add({ id: 'cam-que', src: 'img/tranh/s3-sun-shadow/cam-que', bg: '#fff0ca', lessons: ['s3-sun-shadow'], grades: [1, 5] });
  add({ id: 'chang-vang', src: 'img/tranh/s3-day-night/chang-vang', bg: '#e3eef9', lessons: ['s3-day-night'], grades: [1, 5] });
  add({ id: 'bong-tay', src: 'img/tranh/p7-light-shadow/bong-tay', bg: '#e8e6f5', lessons: ['p7-light-shadow'], grades: [6, 9] });
  add({ id: 'tinh-the-muoi', src: 'img/tranh/c7-valence/tinh-the-muoi', bg: '#dff1f1', lessons: ['c7-valence'], grades: [6, 9] });
  add({ id: 'hat-dau', src: 'img/tranh/b7-seed-germination/hat-dau', bg: '#e6f0e8', lessons: ['b7-seed-germination'], grades: [6, 9] });
  add({ id: 'qua-duong', src: 'img/tranh/p7-braking/qua-duong', bg: '#e3eef9', lessons: ['p7-braking'], grades: [6, 9] });
  add({ id: 'cau-vuot', src: 'img/tranh/m7-parallel/cau-vuot', bg: '#edebe3', lessons: ['m7-parallel'], grades: [6, 9] });
})(typeof window !== 'undefined' ? window : globalThis);
