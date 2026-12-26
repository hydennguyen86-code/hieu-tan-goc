/* p6-intro-safety/safety-signs — six situations: which warning sign belongs here, and what is the safe thing to do?
 * Pure model (no DOM): signIds(), meaning(id) -> { title, hazard, action } or null.
 * Only the first answer (sign and action together) counts. A miss closes the situation until a new one is right.
 * Signs drawn after ISO 7010 (W012, W016, W017, W021, W022, W023): https://en.wikipedia.org/wiki/ISO_7010 (opened 2026-12-25).
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', MUTED = '#475569', PAPER = '#f8fafc', LINE = '#334155';
  var BLUE = '#1d4ed8', GREEN = '#15803d', RUST = '#b45309', RED = '#b91c1c';

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function r1(v) { return Math.round(v * 10) / 10; }

  /* A label: Vietnamese 23, English 18 under it; the same text in both languages is written once. */
  function T(x, y, vi, en, o) {
    o = o || {};
    var at = '" text-anchor="' + (o.anchor || 'middle') + '" font-size="';
    if (!en || en === vi) return '<text x="' + r1(x) + '" y="' + r1(y) + at + '23" font-weight="700" fill="' + (o.fill || INK) + '">' + esc(vi) + '</text>';
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + r1(x) + '" y="' + r1(y) + at + '23" font-weight="700" fill="' + (o.fill || INK) + '">' + esc(vi) + '</text>' +
      '<text class="en" x="' + r1(x) + '" y="' + r1(y + 25) + at + '18" font-weight="600" fill="' + MUTED + '">' + esc(en) + '</text></g>';
  }
  function svgWrap(h, body) {
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="14" fill="' + PAPER + '"/>' + body + '</svg>';
  }
  function dot(x, y, r, fill, stroke, w) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 1.5) + '"' : '') + '/>'; }
  function box(x, y, w, h, fill, stroke, rx) { return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" rx="' + (rx || 0) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="2.5"' : '') + '/>'; }
  function curve(d, stroke, w) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function blob(d, fill, stroke, w) { return '<path d="' + d + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 2.5) + '" stroke-linejoin="round"' : '') + '/>'; }
  function at(x, y, k) { return function (a, b) { return r1(x + a * k) + ' ' + r1(y + b * k); }; }
  function seg(x1, y1, x2, y2, col, w) { return curve('M ' + r1(x1) + ' ' + r1(y1) + ' L ' + r1(x2) + ' ' + r1(y2), col || LINE, w || 3); }
  /* Bottom middle at x, y. */
  function flame(x, y, k) {
    var p = at(x, y, k);
    return blob('M ' + p(-14, 0) + ' Q ' + p(-22, -18) + ' ' + p(-4, -42) + ' Q ' + p(0, -26) + ' ' + p(8, -32) + ' Q ' + p(22, -14) + ' ' + p(14, 0) + ' Z', '#fb923c', '#c2410c', 2) + blob('M ' + p(-7, 0) + ' Q ' + p(-9, -10) + ' ' + p(0, -20) + ' Q ' + p(10, -10) + ' ' + p(7, 0) + ' Z', '#fde047');
  }
  function plate(x, y, k, on) { return box(x - 48 * k, y, 96 * k, 18 * k, '#475569', LINE, 5) + box(x - 36 * k, y - 5 * k, 72 * k, 6 * k, on ? '#ef4444' : '#94a3b8', LINE, 2); }
  /* Top left of the top at x, y; h = height of the table. */
  function table(x, y, w, h) { return seg(x + 14, y + 8, x + 14, y + h, '#92400e', 8) + seg(x + w - 14, y + 8, x + w - 14, y + h, '#92400e', 8) + box(x, y, w, 11, '#d97706', LINE, 3); }
  /* Warning signs after ISO 7010: yellow triangle, black border, black symbol. Middle at x, y; k = 1 is about 120 px wide. */
  function sign(x, y, k, id) {
    var p = at(x, y, k), s = blob('M ' + p(0, -52) + ' L ' + p(58, 48) + ' L ' + p(-58, 48) + ' Z', '#facc15', '#111827', 9 * k), B = '#111827';
    if (id === 'flammable') s += blob('M ' + p(-15, 25) + ' Q ' + p(-27, 6) + ' ' + p(-6, -20) + ' Q ' + p(-3, -6) + ' ' + p(4, -12) + ' Q ' + p(6, -18) + ' ' + p(3, -24) + ' Q ' + p(28, 2) + ' ' + p(14, 25) + ' Q ' + p(10, 8) + ' ' + p(1, 6) + ' Q ' + p(-9, 14) + ' ' + p(-15, 25) + ' Z', B) + seg(x - 24 * k, y + 33 * k, x + 24 * k, y + 33 * k, B, 6 * k);
    if (id === 'toxic') s += curve('M ' + p(-25, 16) + ' L ' + p(25, 36) + ' M ' + p(25, 16) + ' L ' + p(-25, 36), B, 6 * k) + dot(x, y + 1 * k, 17 * k, B) + blob('M ' + p(-10, 10) + ' L ' + p(10, 10) + ' L ' + p(9, 24) + ' L ' + p(-9, 24) + ' Z', B) + dot(x - 7 * k, y + 2 * k, 4.5 * k, '#facc15') + dot(x + 7 * k, y + 2 * k, 4.5 * k, '#facc15') + curve('M ' + p(0, 9) + ' L ' + p(0, 12) + ' M ' + p(-4, 18) + ' L ' + p(-4, 23) + ' M ' + p(4, 18) + ' L ' + p(4, 23), '#facc15', 2 * k);
    if (id === 'electric') s += blob('M ' + p(5, -20) + ' L ' + p(-12, 10) + ' L ' + p(1, 6) + ' L ' + p(-3, 26) + ' L ' + p(-10, 24) + ' L ' + p(-2, 40) + ' L ' + p(9, 27) + ' L ' + p(3, 27) + ' L ' + p(13, -5) + ' L ' + p(0, -1) + ' L ' + p(10, -18) + ' Z', B);
    if (id === 'sharp') s += blob('M ' + p(0, 4) + ' L ' + p(6, 18) + ' L ' + p(6, 38) + ' L ' + p(-6, 38) + ' L ' + p(-6, 18) + ' Z', B) + blob('M ' + p(-24, -1) + ' L ' + p(-8, -13) + ' L ' + p(14, -12) + ' Q ' + p(22, -8) + ' ' + p(15, -5) + ' L ' + p(24, 1) + ' Q ' + p(22, 7) + ' ' + p(12, 2) + ' L ' + p(-12, 0) + ' L ' + p(-20, 10) + ' Z', B) + curve('M ' + p(3, -11) + ' L ' + p(1, 0) + ' M ' + p(9, -11) + ' L ' + p(7, 0), '#facc15', 2.5 * k);
    if (id === 'hot') { [-15, 0, 15].forEach(function (d) { s += curve('M ' + p(d, 24) + ' Q ' + p(d - 9, 15) + ' ' + p(d, 6) + ' Q ' + p(d + 8, -2) + ' ' + p(d, -11), B, 5 * k); }); s += seg(x - 27 * k, y + 34 * k, x + 27 * k, y + 34 * k, B, 6 * k); }
    if (id === 'corrosive') s += [-1, 1].map(function (m) { return seg(x + m * 5 * k, y - 14 * k, x + m * 16 * k, y - 3 * k, B, 8 * k) + dot(x + m * 19 * k, y + 9 * k, 3 * k, B) + dot(x + m * 19 * k, y + 18 * k, 2.6 * k, B); }).join('') + blob('M ' + p(-34, 26) + ' L ' + p(-20, 26) + ' L ' + p(-15, 31) + ' L ' + p(-10, 26) + ' L ' + p(-2, 26) + ' L ' + p(-2, 36) + ' L ' + p(-34, 36) + ' Z', B) + blob('M ' + p(4, 36) + ' L ' + p(4, 29) + ' L ' + p(9, 25) + ' L ' + p(14, 29) + ' L ' + p(19, 25) + ' L ' + p(34, 31) + ' L ' + p(34, 36) + ' Z', B);
    return s;
  }
  function bottle(x, y, k, col, cap) { return box(x - 9 * k, y - 76 * k, 18 * k, 14 * k, cap || '#475569', LINE, 3) + blob('M ' + at(x, y, k)(-8, -62) + ' L ' + at(x, y, k)(8, -62) + ' L ' + at(x, y, k)(24, -44) + ' L ' + at(x, y, k)(24, 0) + ' L ' + at(x, y, k)(-24, 0) + ' L ' + at(x, y, k)(-24, -44) + ' Z', col || '#e0f2fe', LINE, 2.5); }
  /* A spirit lamp with or without its flame; the bottom at x, y. */
  function lamp(x, y, k, lit) { var p = at(x, y, k); return (lit ? flame(x, y - 44 * k, 0.8 * k) : '') + box(x - 7 * k, y - 46 * k, 14 * k, 12 * k, '#94a3b8', LINE, 2) + blob('M ' + p(-8, -34) + ' L ' + p(8, -34) + ' Q ' + p(30, -20) + ' ' + p(24, 0) + ' L ' + p(-24, 0) + ' Q ' + p(-30, -20) + ' ' + p(-8, -34) + ' Z', '#ddd6fe', LINE, 2.5); }
  function call(x, y) { return curve('M ' + x + ' ' + (y - 7) + ' l 11 -6 M ' + (x + 1) + ' ' + y + ' h 12 M ' + x + ' ' + (y + 7) + ' l 11 6', RED, 3); }

  function two(vi, en) { return { vi: vi, en: en }; }
  function sceneOf(title, look, scene, hazard, good, bad1, bad2, start, draw) { return { title: title, look: look, scene: scene, hazard: hazard, acts: { good: good, bad1: bad1, bad2: bad2 }, start: start, draw: draw }; }
  var SCENES = {
    electric: sceneOf(two('Điện nguy hiểm', 'Electricity'), two('Tia sét', 'Lightning bolt'),
      two('Tủ điện của phòng thực hành đang hở nắp.', 'The electric cabinet of the lab is open.'), two('Chạm vào có thể bị điện giật.', 'Touching it can give an electric shock.'),
      two('Đứng xa, gọi thầy cô', 'Stay away, call the teacher'), two('Đóng nắp giúp thầy cô', 'Close the lid for the teacher'), two('Lau khô tay rồi đóng nắp', 'Dry your hands, then close it'), 0,
      function () { return box(64, 34, 78, 104, '#94a3b8', LINE, 5) + box(74, 44, 58, 84, '#1e293b') + curve('M 86 52 V 84 Q 86 100 104 100 V 120 M 104 52 V 76 M 120 52 V 92 Q 120 108 104 112', '#f59e0b', 4) + blob('M 142 34 L 186 48 L 186 150 L 142 138 Z', '#cbd5e1', LINE, 2.5) + dot(178, 98, 3.5, INK); }),
    flammable: sceneOf(two('Chất dễ cháy', 'Flammable'), two('Ngọn lửa', 'Flame'),
      two('Chai cồn thầy cô dùng để đốt đèn.', 'A bottle of alcohol the teacher uses for the lamp.'), two('Hơi cồn bắt lửa rất nhanh.', 'Alcohol vapour catches fire very quickly.'),
      two('Giữ xa mọi ngọn lửa', 'Keep it far from any flame'), two('Đậy hờ nắp là được', 'A loose lid is fine'), two('Chỉ cần giữ xa cốc nước', 'Just keep it away from water'), 1,
      function () { return table(34, 146, 176, 22) + bottle(88, 146, 1.35, '#ede9fe') + lamp(164, 146, 1.05, false); }),
    corrosive: sceneOf(two('Chất ăn mòn', 'Corrosive'), two('Hai ống nhỏ giọt', 'Two dripping tubes'),
      two('Nhỏ vài giọt lên thanh sắt, thanh sắt bị mòn lõm.', 'A few drops on an iron bar eat a hole into it.'), two('Nó làm hỏng da, mắt và kim loại.', 'It damages skin, eyes and metal.'),
      two('Đeo kính và găng tay', 'Wear goggles and gloves'), two('Chỉ cần đeo khẩu trang', 'A face mask is enough'), two('Chỉ cần buộc tóc gọn', 'Tying your hair is enough'), 2,
      function () { return bottle(78, 146, 1.3, '#d9f99d') + blob('M 118 124 L 146 124 Q 156 142 168 124 L 206 124 L 206 146 L 118 146 Z', '#94a3b8', LINE, 2.5) + dot(157, 82, 5, '#84cc16', '#3f6212', 1.5) + dot(157, 102, 5, '#84cc16', '#3f6212', 1.5) + seg(30, 148, 212, 148, '#92400e', 5); }),
    hot: sceneOf(two('Bề mặt nóng', 'Hot surface'), two('Ba làn sóng trên vạch', 'Three waves above a bar'),
      two('Bếp điện vừa tắt, mặt bếp đã hết đỏ.', 'The hot plate was just switched off and no longer glows.'), two('Mặt bếp còn nóng lâu sau khi tắt.', 'The plate stays hot long after it is off.'),
      two('Chờ bếp nguội hẳn', 'Wait until it is cold'), two('Dọn ngay vì đã tắt', 'Tidy it up, it is off'), two('Rút phích rồi cất bếp', 'Unplug it, put it away'), 0,
      function () { return table(34, 146, 176, 22) + plate(122, 126, 1.35, false) + dot(74, 138, 4, '#e2e8f0', INK, 1.5); }),
    sharp: sceneOf(two('Vật sắc nhọn', 'Sharp object'), two('Bàn tay trên lưỡi nhọn', 'Hand above a blade'),
      two('Khay có dao mổ để cắt lát củ hành.', 'A tray with a scalpel for slicing an onion.'), two('Lưỡi dao rất bén, dễ làm đứt tay.', 'The blade is very sharp and cuts easily.'),
      two('Để thầy cô cắt mẫu', 'Let the teacher cut it'), two('Cầm dao thật chắc tay', 'Hold the knife tightly'), two('Đeo găng vải rồi cắt', 'Cut with cloth gloves on'), 1,
      function () { return box(34, 116, 176, 30, '#cbd5e1', LINE, 6) + seg(62, 131, 120, 131, '#475569', 9) + blob('M 120 126 L 158 126 Q 172 130 176 137 L 120 137 Z', '#f8fafc', LINE, 2) + dot(122, 82, 22, '#d8b4fe', '#7e22ce', 2.5) + curve('M 122 60 Q 118 50 112 46 M 122 60 Q 126 50 132 46 M 112 66 Q 104 82 114 100 M 132 66 Q 140 82 130 100', '#7e22ce', 2.5); }),
    toxic: sceneOf(two('Chất độc', 'Toxic'), two('Đầu lâu, xương chéo', 'Skull and crossed bones'),
      two('Lọ bột trắng trông như đường, nuốt một ít cũng ngộ độc nặng.', 'White powder that looks like sugar; even a little is poisonous.'), two('Vào người một ít cũng gây hại nặng.', 'Even a small amount does great harm.'),
      two('Không chạm, không nếm', 'Do not touch or taste it'), two('Chạm được, chỉ không nếm', 'Touch it, just do not taste'), two('Đậy bằng tờ giấy sạch', 'Cover it with clean paper'), 2,
      function () { return box(88, 40, 68, 16, '#475569', LINE, 4) + box(82, 56, 80, 90, '#f8fafc', LINE, 12) + blob('M 85 100 Q 102 88 122 98 Q 142 106 159 94 L 159 132 Q 158 143 148 143 L 96 143 Q 86 143 85 132 Z', '#e2e8f0') + seg(30, 148, 212, 148, '#92400e', 5); })
  };
  var ORDER = Object.keys(SCENES), SIGNS = ['flammable', 'toxic', 'electric', 'sharp', 'hot', 'corrosive'], ACTS = ['good', 'bad1', 'bad2'];
  function signIds() { return SIGNS.slice(); }
  function meaning(id) { var s = Object.prototype.hasOwnProperty.call(SCENES, id) ? SCENES[id] : null; return s && { title: s.title, hazard: s.hazard, action: s.acts.good }; }

  /* First predictions only. rec[key]: 'right', 'missed' (closed) or nothing (open).
   * A right answer on an open case opens the missed ones again. When everything left has been missed, all of it opens
   * again, except the case just seen (if there is another one), so a pupil is never stuck. */
  function createTrack(keys) {
    var rec = {};
    return {
      state: function (k) { return rec[k] || 'open'; },
      answer: function (k, ok) {
        if (rec[k]) return 'closed';
        rec[k] = ok ? 'right' : 'missed';
        var left = keys.filter(function (x) { return rec[x] !== 'right'; });
        if (ok) { left.forEach(function (x) { delete rec[x]; }); return 'right'; }
        if (!left.every(function (x) { return rec[x]; })) return 'missed';
        left.forEach(function (x) { if (x !== k || left.length === 1) delete rec[x]; });
        return 'reopened';
      }
    };
  }
  /* Place of the right button among n: never where the last press was, nor where a steady rhythm (0, 1, 2 ... or 2, 1, 0 ...) goes next. */
  function spot(hist, n, start) {
    if (!hist.length) return start % n;
    var last = hist[hist.length - 1], step = hist.length > 1 ? last - hist[hist.length - 2] : 0, next = ((last + step) % n + n) % n, free = [];
    for (var i = 0; i < n; i++) if (i !== last && i !== next) free.push(i);
    return free[start % free.length];
  }
  function lineUp(keys, right, at) { var rest = keys.filter(function (k) { return k !== right; }); rest.splice(at, 0, right); return rest; }
  function renderSvg(id, shown) {
    var s = SCENES[id], body = box(8, 8, 226, 164, '#f1f5f9', null, 10) + s.draw();
    body += shown ? sign(316, 76, 0.95, id) : blob('M 316 27 L 371 122 L 261 122 Z', '#ffffff', '#94a3b8', 5) + T(316, 100, '?');
    return svgWrap(shown ? 238 : 180, body + (shown ? T(200, 200, s.title.vi, s.title.en) : ''));
  }
  function signSvg(id) { return '<svg viewBox="0 0 132 116" width="74" height="65" aria-hidden="true">' + sign(66, 58, 1, id) + '</svg>'; }

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    ui.addStyle('p6-is-signs',
      '.p6is-wrap{display:flex;flex-direction:column;gap:.55rem}.p6is-svg>svg{display:block;width:100%;max-width:400px;margin:0 auto}' +
      '.p6is-wrap .wk-seg button{min-height:44px;min-width:44px}.p6is-wrap .wk-seg button[aria-pressed="true"]{background:#dbeafe;color:#0f172a;border-color:#1d4ed8}' +
      '.p6is-signs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.4rem;max-width:460px}.p6is-signs button{display:flex;flex-direction:column;align-items:center;padding:.3rem}.p6is-signs svg{max-width:100%}');
    var track = createTrack(ORDER), right = {}, cur = ORDER[0], shown = false, picked = null, act = null, hist = [], order = [];
    var svgHost = h('div.p6is-svg', { 'data-role': 'picture' }), sceneText = h('div.wk-label', { 'data-role': 'scene' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var caseRow = h('div.wk-seg'), signRow = h('div.wk-seg.p6is-signs'), actRow = h('div.wk-seg'), caseBtns = {}, marks = {}, signBtns = {}, actBtns = {};
    function say(vi, en) { ui.clear(msg).appendChild(bi({ vi: vi, en: en })); }

    ORDER.forEach(function (k, i) {
      marks[k] = h('span', { 'aria-hidden': 'true' });
      caseBtns[k] = h('button', { type: 'button', 'data-scene': k, 'aria-label': KL.i18n.plain({ vi: 'Tình huống ' + (i + 1), en: 'Situation ' + (i + 1) }), onclick: function () { select(k); } }, [String(i + 1), marks[k]]);
      caseRow.appendChild(caseBtns[k]);
    });
    SIGNS.forEach(function (k) {
      var pic = h('span', { 'aria-hidden': 'true' }); pic.innerHTML = signSvg(k);
      signBtns[k] = h('button', { type: 'button', 'data-sign': k, onclick: function () {
        if (closed()) return again();
        picked = k; draw(); say('Giờ con chọn cách làm an toàn.', 'Now choose the safe action.');
      } }, [pic, bi(SCENES[k].look)]);
      signRow.appendChild(signBtns[k]);
    });
    ACTS.forEach(function (k) {
      actBtns[k] = h('button', { type: 'button', 'data-action': k, onclick: function () {
        if (closed()) return again();
        if (!picked) return say('Con chọn biển ở bước 2 trước đã.', 'First choose the sign in step 2.');
        hist.push(order.indexOf(k)); check(k);
      } });
    });
    function closed() { return shown || track.state(cur) !== 'open'; }
    function again() { say('Kết quả ở đây đã hiện nên lần này không tính. Con chọn tình huống khác nhé.', 'The result here has already been shown, so this does not count. Pick another situation.'); }
    function draw() {
      svgHost.innerHTML = renderSvg(cur, shown);
      ORDER.forEach(function (k) { var st = track.state(k); caseBtns[k].setAttribute('aria-pressed', String(k === cur)); marks[k].textContent = st === 'right' ? ' ✓' : st === 'missed' ? ' ✗' : ''; });
      SIGNS.forEach(function (k) { signBtns[k].setAttribute('aria-pressed', String(k === picked)); });
      ACTS.forEach(function (k) { actBtns[k].setAttribute('aria-pressed', String(k === act)); });
    }
    function select(k) {
      var s = SCENES[k], st = track.state(k); cur = k; picked = act = null; shown = st !== 'open';
      ui.clear(sceneText).appendChild(bi(s.scene));
      order = lineUp(ACTS, 'good', spot(hist, ACTS.length, s.start)); ui.clear(actRow);
      order.forEach(function (a) { ui.clear(actBtns[a]).appendChild(bi(s.acts[a])); actRow.appendChild(actBtns[a]); });
      draw();
      if (st === 'missed') say('Con đã xem kết quả này. Con làm đúng một tình huống mới, rồi nó mở lại.', 'You have seen this result. Get a new situation right, then this one opens again.');
      else if (shown) say('Con đã làm đúng ở đây rồi. Con thử tình huống khác nhé.', 'You already got this one right. Try another situation.');
      else say('Con nhìn hình và nghĩ: ở đây có mối nguy gì?', 'Look at the picture and think: what is the danger here?');
    }
    function check(k) {
      var s = SCENES[cur], okSign = picked === cur, out = track.answer(cur, okSign && k === 'good'), n, vi, en;
      act = k; shown = true; vi = s.hazard.vi + ' Cách làm an toàn: ' + s.acts.good.vi.charAt(0).toLowerCase() + s.acts.good.vi.slice(1) + '.'; en = s.hazard.en + ' Safe action: ' + s.acts.good.en.charAt(0).toLowerCase() + s.acts.good.en.slice(1) + '.';
      if (out === 'right') {
        right[cur] = true; n = Object.keys(right).length;
        if (n >= 3) ctx.done('p6is-t1');
        if (right.electric && right.corrosive) ctx.done('p6is-t2');
        say('Đúng ngay lần đầu cả hai bước! ' + s.hazard.vi + ' Con đã đúng ' + n + ' tình huống.', 'Both steps right the first time! ' + s.hazard.en + ' Situations right so far: ' + n + '.');
      } else say((okSign ? 'Biển đúng, cách làm chưa an toàn. ' : 'Biển chưa khớp. ') + vi + (out === 'missed' ? ' Con làm đúng một tình huống mới, rồi chỗ này mở lại.' : ' Các tình huống chưa đúng đã mở lại.'),
        (okSign ? 'The sign is right, the action is not safe. ' : 'The sign does not match. ') + en + (out === 'missed' ? ' Get a new situation right, then this one opens again.' : ' The situations you missed are open again.'));
      draw();
    }

    host.appendChild(h('div.p6is-wrap', null, [
      h('div.wk-label', null, bi({ vi: 'Bước 1. Chọn một tình huống:', en: 'Step 1. Pick a situation:' })), caseRow, sceneText, svgHost,
      h('div.wk-label', null, bi({ vi: 'Bước 2. Ở đây cần biển nào?', en: 'Step 2. Which sign belongs here?' })), signRow,
      h('div.wk-label', null, bi({ vi: 'Bước 3. Con làm gì cho an toàn?', en: 'Step 3. What is the safe thing to do?' })), actRow, msg]));
    select(cur);
    return { destroy: function () { ui.clear(host); } };
  }

  mount.model = { SCENES: SCENES, ORDER: ORDER, signIds: signIds, meaning: meaning, renderSvg: renderSvg, signSvg: signSvg, createTrack: createTrack, spot: spot, shots: function () { return ORDER.map(function (k) { return [k, renderSvg(k, false)]; }).concat(ORDER.map(function (k) { return [k + ' shown', renderSvg(k, true)]; })); } };
  KL.registerWidget('p6-intro-safety/safety-signs', mount);
})(typeof window !== 'undefined' ? window : globalThis);
