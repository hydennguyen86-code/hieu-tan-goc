/* [Opus] m4-big-numbers widgets: "place-board" = the place-value board drawn as 3 houses (periods) of 3 rooms (places).
 * Tap a room to choose a place, press "+1" / "-1": 10 of a place carry into 1 of the place above (and borrow back).
 * Shows the number written the SGK way (352 000) and read aloud in Vietnamese and English.
 * Pure model: KL.widgets['m4-big-numbers/place-board'].model (unit tests in tests/m4-big-numbers.test.js).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var MAX = 999999999;
  var POW = [1, 10, 100, 1000, 10000, 100000, 1000000, 10000000, 100000000];
  var PLACES = [
    { id: 'ones',             pow: 0, cls: 'units',     vi: 'đơn vị',     en: 'ones' },
    { id: 'tens',             pow: 1, cls: 'units',     vi: 'chục',       en: 'tens' },
    { id: 'hundreds',         pow: 2, cls: 'units',     vi: 'trăm',       en: 'hundreds' },
    { id: 'thousands',        pow: 3, cls: 'thousands', vi: 'nghìn',      en: 'thousands' },
    { id: 'tenThousands',     pow: 4, cls: 'thousands', vi: 'chục nghìn', en: 'ten thousands' },
    { id: 'hundredThousands', pow: 5, cls: 'thousands', vi: 'trăm nghìn', en: 'hundred thousands' },
    { id: 'millions',         pow: 6, cls: 'millions',  vi: 'triệu',      en: 'millions' },
    { id: 'tenMillions',      pow: 7, cls: 'millions',  vi: 'chục triệu', en: 'ten millions' },
    { id: 'hundredMillions',  pow: 8, cls: 'millions',  vi: 'trăm triệu', en: 'hundred millions' }
  ];
  var CLASSES = [
    { id: 'millions',  vi: 'lớp triệu',  en: 'millions',  fill: '#ede9fe', ink: '#6d28d9', pows: [8, 7, 6] },
    { id: 'thousands', vi: 'lớp nghìn',  en: 'thousands', fill: '#dbeafe', ink: '#1d4ed8', pows: [5, 4, 3] },
    { id: 'units',     vi: 'lớp đơn vị', en: 'ones',      fill: '#ffedd5', ink: '#c2410c', pows: [2, 1, 0] }
  ];

  var U_VI = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'];
  var ONES_EN = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve',
    'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  var TENS_EN = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function T(x, y, vi, en, opt) {
    opt = opt || {};
    var fs = Math.max(21, opt.size || 21);
    var fill = opt.fill || '#1e293b';
    var weight = opt.weight || 800;
    var anchor = opt.anchor || 'middle';
    var a = ' x="' + x + '" text-anchor="' + anchor + '" fill="' + fill + '" font-weight="' + weight + '"';
    if (!en || en === vi) return '<text' + a + ' y="' + y + '" font-size="' + fs + '">' + esc(vi) + '</text>';
    var enFs = Math.max(18, Math.round(fs * 0.82));
    var gap = Math.ceil(fs * 1.15);
    return '<g class="bi-svg"><text class="vi"' + a + ' y="' + y + '" font-size="' + fs + '">' + esc(vi) + '</text>' +
      '<text class="en"' + a + ' y="' + (y + gap) + '" font-size="' + enFs + '">' + esc(en) + '</text></g>';
  }

  function isNum(n) { return typeof n === 'number' && Math.floor(n) === n && n >= 0 && n <= MAX; }
  function check(n) { if (!isNum(n)) throw new Error('m4-big-numbers: need a whole number 0..999 999 999, got ' + n); }

  function tripleVi(n, full) {
    var h = Math.floor(n / 100), t = Math.floor(n / 10) % 10, u = n % 10, w = [];
    var said = h > 0 || full;
    if (said) w.push(U_VI[h], 'trăm');
    if (t === 0) {
      if (u > 0) { if (said) w.push('linh'); w.push(U_VI[u]); }
    } else if (t === 1) {
      w.push('mười');
      if (u === 5) w.push('lăm'); else if (u > 0) w.push(U_VI[u]);
    } else {
      w.push(U_VI[t], 'mươi');
      if (u === 1) w.push('mốt'); else if (u === 4) w.push('tư'); else if (u === 5) w.push('lăm'); else if (u > 0) w.push(U_VI[u]);
    }
    return w.join(' ');
  }
  function tripleEn(n) {
    var h = Math.floor(n / 100), r = n % 100, w = [];
    if (h) w.push(ONES_EN[h] + ' hundred');
    if (r) w.push(r < 20 ? ONES_EN[r] : TENS_EN[Math.floor(r / 10)] + (r % 10 ? '-' + ONES_EN[r % 10] : ''));
    return w.join(' ');
  }
  function periods(n) { return [Math.floor(n / 1000000), Math.floor(n / 1000) % 1000, n % 1000]; }

  var model = {
    MAX: MAX,
    PLACES: PLACES,
    CLASSES: CLASSES,
    PRESETS: [0, 352000, 999999],

    place: function (p) {
      if (typeof p === 'number') return PLACES[p] || null;
      return PLACES.filter(function (x) { return x.id === p; })[0] || null;
    },
    classOf: function (p) { var x = model.place(p); return x ? x.cls : null; },
    digits: function (n) { check(n); return String(n).split('').map(Number); },
    digitAt: function (n, p) { check(n); var x = model.place(p); return Math.floor(n / POW[x.pow]) % 10; },
    valueOf: function (n, p) { var x = model.place(p); return model.digitAt(n, p) * POW[x.pow]; },
    length: function (n) { check(n); return String(n).length; },
    format: function (n) {
      check(n);
      var s = String(n), out = '';
      while (s.length > 3) { out = ' ' + s.slice(-3) + out; s = s.slice(0, -3); }
      return s + out;
    },
    groups: function (n) { return model.format(n).split(' '); },
    readVi: function (n) {
      check(n);
      if (n === 0) return 'không';
      var p = periods(n), names = ['triệu', 'nghìn', ''], out = [], started = false;
      for (var i = 0; i < 3; i++) {
        if (p[i] === 0) continue;
        out.push(tripleVi(p[i], started) + (names[i] ? ' ' + names[i] : ''));
        started = true;
      }
      return out.join(' ');
    },
    readEn: function (n) {
      check(n);
      if (n === 0) return 'zero';
      var p = periods(n), names = [' million', ' thousand', ''], out = [];
      for (var i = 0; i < 3; i++) if (p[i]) out.push(tripleEn(p[i]) + names[i]);
      return out.join(' ');
    },
    step: function (n, p, delta) {
      check(n);
      var x = model.place(p), next = n + (delta < 0 ? -1 : 1) * POW[x.pow];
      if (next < 0 || next > MAX) return { n: n, carries: 0, borrows: 0, blocked: true };
      var k = 0, i = x.pow;
      if (delta > 0) { while (i < 9 && model.digitAt(n, i) === 9) { k++; i++; } return { n: next, carries: k, borrows: 0, blocked: false }; }
      while (i < 9 && model.digitAt(n, i) === 0) { k++; i++; }
      return { n: next, carries: 0, borrows: k, blocked: false };
    },

    boardSvg: function (n, o) {
      o = o || {};
      check(n);
      var y = o.y || 0, s = '', len = model.length(n), size = o.digitSize || 36;
      CLASSES.forEach(function (c, ci) {
        var x = 2 + ci * 132, w = 128;
        s += '<path class="roof" d="M' + x + ',' + (y + 54) + ' L' + (x + 3) + ',' + (y + 2) + ' L' + (x + w - 3) + ',' + (y + 2) + ' L' + (x + w) + ',' + (y + 54) +
          ' Z" fill="' + c.fill + '" stroke="' + c.ink + '" stroke-width="3" stroke-linejoin="round"/>';
        s += T(x + w / 2, y + 25, c.vi, c.en, { size: 21, weight: 800, fill: c.ink });
        c.pows.forEach(function (pw, k) {
          var rx = x + k * w / 3, on = o.hi === pw;
          s += '<rect class="room" data-pow="' + pw + '" x="' + rx.toFixed(1) + '" y="' + (y + 58) + '" width="' + (w / 3).toFixed(1) + '" height="66" fill="' +
            (on ? '#fde047' : '#ffffff') + '" stroke="' + c.ink + '" stroke-width="' + (on ? 5 : 3) + '"/>';
          var show = !o.empty && (pw < len || o.blankLeading === false);
          if (show) s += '<text class="dg" data-pow="' + pw + '" x="' + (rx + w / 6).toFixed(1) + '" y="' + (y + 104) + '" text-anchor="middle" font-size="' + size +
            '" font-weight="800" fill="#1e293b">' + model.digitAt(n, pw) + '</text>';
        });
      });
      return s;
    }
  };

  function placeBoard(host, ctx) {
    var S = KL.svg, h = KL.ui.h, bi = KL.ui.bi;
    var st = { n: 0, pow: 0, last: null, done: {} };
    KL.ui.addStyle('m4-big-numbers', '.bn4-board .room,.bn4-board .dg{cursor:pointer}.bn4-row{display:flex;flex-wrap:wrap;gap:.6rem;margin-top:.6rem}' +
      '.bn4-row .wk-btn{min-height:52px;font-size:1rem;flex:1 1 9rem}.bn4-big{font-size:1.6rem;font-weight:900;letter-spacing:.02em;white-space:nowrap}' +
      '.bn4-read{font-weight:800}.bn4-lab .wk-seg button{min-height:46px}');
    var wrap = h('div.bn4-lab');
    host.appendChild(wrap);

    var svg = S.create(400, 132, { class: 'bn4-board', alt: { vi: 'Bảng hàng và lớp: ba ngôi nhà, mỗi nhà ba phòng, mỗi phòng một chữ số', en: 'Place-value board: three houses with three rooms each, one digit per room' } });
    var g = S.el('g');
    svg.appendChild(g);
    g.addEventListener('click', function (e) {
      var pw = e.target && e.target.getAttribute && e.target.getAttribute('data-pow');
      if (pw != null) { st.pow = +pw; st.last = null; draw(); }
    });

    var presetBox = h('div.wk-seg', { role: 'group', 'data-role': 'preset' });
    var plus = h('button.wk-btn', { type: 'button', 'data-role': 'plus', onclick: function () { press(1); } });
    var minus = h('button.wk-btn', { type: 'button', 'data-role': 'minus', onclick: function () { press(-1); } });
    var placeSeg = h('div.wk-seg', { role: 'group', 'data-role': 'place' });
    var big = h('div.wk-value.bn4-big', { 'data-role': 'number' });
    var read = h('div.wk-value.bn4-read', { 'data-role': 'read' });
    var info = h('div.wk-value', { 'data-role': 'place-info' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(svg);
    wrap.appendChild(h('div.wk-group', null, [bi({ vi: 'Hàng đang chọn (chạm vào một phòng hoặc một nút)', en: 'Chosen place (tap a room or a button)' }, 'span', 'wk-label'), placeSeg]));
    wrap.appendChild(h('div.bn4-row', null, [plus, minus]));
    wrap.appendChild(h('div.wk-readout', null, [big, read, info]));
    wrap.appendChild(msg);
    wrap.appendChild(h('div.wk-controls', null, [h('div.wk-group', null, [bi({ vi: 'Bắt đầu lại từ số', en: 'Start again from' }, 'span', 'wk-label'), presetBox])]));

    function fmt(n) { return model.format(n).replace(/ /g, '\u00a0'); }
    function press(delta) {
      var r = model.step(st.n, st.pow, delta);
      st.last = { delta: delta, r: r, from: st.n };
      if (!r.blocked) st.n = r.n;
      if (!r.blocked && delta > 0 && r.carries > 0 && st.n === 1000000 && !st.done.million) { st.done.million = true; ctx.done('million'); }
      draw();
    }
    function drawPresets() {
      KL.ui.clear(presetBox);
      model.PRESETS.forEach(function (v) {
        presetBox.appendChild(h('button', { type: 'button', 'data-value': String(v), 'aria-pressed': st.n === v ? 'true' : 'false',
          onclick: function () { st.n = v; st.last = null; draw(); } }, h('span', { text: model.format(v) })));
      });
    }
    function drawPlaces() {
      KL.ui.clear(placeSeg);
      PLACES.slice().reverse().forEach(function (p) {
        placeSeg.appendChild(h('button', { type: 'button', 'data-value': String(p.pow), 'aria-pressed': st.pow === p.pow ? 'true' : 'false',
          onclick: function () { st.pow = p.pow; st.last = null; draw(); } }, bi({ vi: p.vi, en: p.en })));
      });
    }
    function draw() {
      var p = PLACES[st.pow], c = CLASSES.filter(function (k) { return k.id === p.cls; })[0], unit = fmt(POW[st.pow]);
      g.innerHTML = model.boardSvg(st.n, { y: 4, hi: st.pow });
      Array.prototype.forEach.call(g.querySelectorAll('.room'), function (r) {
        var pw = +r.getAttribute('data-pow'), q = PLACES[pw];
        r.setAttribute('role', 'button'); r.setAttribute('tabindex', '0');
        r.setAttribute('aria-label', KL.i18n.plain({ vi: 'hàng ' + q.vi, en: q.en + ' place' }));
        r.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); st.pow = pw; st.last = null; draw(); } });
      });
      drawPlaces(); drawPresets();
      KL.ui.clear(plus).appendChild(bi({ vi: 'Thêm 1 ' + p.vi + ' (+' + unit + ')', en: 'Add 1 ' + p.en.replace(/s$/, '') + ' (+' + unit + ')' }));
      KL.ui.clear(minus).appendChild(bi({ vi: 'Bớt 1 ' + p.vi + ' (−' + unit + ')', en: 'Take away 1 ' + p.en.replace(/s$/, '') + ' (−' + unit + ')' }));
      KL.ui.clear(big).appendChild(h('span', { text: fmt(st.n) }));
      KL.ui.clear(read).appendChild(bi({ vi: 'Đọc là: ' + model.readVi(st.n), en: 'Say: ' + model.readEn(st.n) }));
      var d = model.digitAt(st.n, st.pow), v = model.valueOf(st.n, st.pow);
      KL.ui.clear(info).appendChild(bi({ vi: 'Hàng ' + p.vi + ' (' + c.vi + '): chữ số ' + d + ', giá trị ' + fmt(v),
        en: p.en.charAt(0).toUpperCase() + p.en.slice(1) + ' place (' + c.en + ' period): digit ' + d + ', value ' + fmt(v) }));
      KL.ui.clear(msg).appendChild(bi(message(p)));
      if (st.n === 352000 && st.pow === 4 && !st.done['value-5']) { st.done['value-5'] = true; ctx.done('value-5'); }
      if (st.n === 105000 && !st.done['build-105']) { st.done['build-105'] = true; ctx.done('build-105'); }
      if (st.n === 3002000 && !st.done['build-3002']) { st.done['build-3002'] = true; ctx.done('build-3002'); }
    }
    function message(p) {
      var L = st.last;
      if (!L) {
        if (st.n === 0) return { vi: 'Con chạm vào một phòng để chọn hàng, rồi bấm “Thêm 1”.', en: 'Tap a room to choose a place, then press “Add 1”.' };
        return { vi: 'Con chọn một hàng rồi bấm thêm hoặc bớt. Xem chữ số và cách đọc thay đổi nhé.', en: 'Choose a place, then add or take away. Watch the digits and the reading change.' };
      }
      var r = L.r;
      if (r.blocked) return L.delta > 0
        ? { vi: 'Bảng này chỉ tới ' + fmt(MAX) + ', không thêm được nữa.', en: 'This board stops at ' + fmt(MAX) + '. You cannot add more.' }
        : { vi: 'Không bớt được nữa, vì số không thể nhỏ hơn 0.', en: 'You cannot take away more: the number cannot go below 0.' };
      var up = PLACES[Math.min(8, p.pow + 1)];
      if (r.carries === 1) return { vi: 'Hàng ' + p.vi + ' đủ 10 rồi, nên đổi thành 1 ' + up.vi + '. Hàng ' + p.vi + ' về 0.',
        en: 'The ' + p.en + ' place reached 10, so it became 1 in the ' + up.en + ' place. The ' + p.en + ' place is back to 0.' };
      if (r.carries > 1) return { vi: 'Đủ 10 đổi 1, liền ' + r.carries + ' lần: ' + fmt(L.from) + ' thành ' + fmt(r.n) + '.',
        en: '10 make 1, ' + r.carries + ' times in a row: ' + fmt(L.from) + ' became ' + fmt(r.n) + '.' };
      if (r.borrows > 0) return { vi: 'Hàng ' + p.vi + ' đang là 0, nên đổi 1 ở hàng trên ra 10 rồi mới bớt.',
        en: 'The ' + p.en + ' place was 0, so 1 from the place above was broken into 10 first.' };
      return L.delta > 0
        ? { vi: 'Thêm 1 ' + p.vi + ': chữ số ở hàng ' + p.vi + ' tăng 1.', en: 'Added 1 in the ' + p.en + ' place: that digit went up by 1.' }
        : { vi: 'Bớt 1 ' + p.vi + ': chữ số ở hàng ' + p.vi + ' giảm 1.', en: 'Took away 1 in the ' + p.en + ' place: that digit went down by 1.' };
    }
    draw();
    return { destroy: function () {} };
  }
  placeBoard.model = model;

  KL.registerWidget('m4-big-numbers/place-board', placeBoard);
})(typeof window !== 'undefined' ? window : globalThis);
