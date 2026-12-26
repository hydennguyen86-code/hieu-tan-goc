/* Widget for c9-alkenes: guess first, then see. Game 1: what happens to the colour of bromine water (one C=C takes one Br₂).
 * Game 2: how many H atoms the circled C carries (every C has four bonds). Only the first guess of each case counts. */
(function (root) {
  'use strict';
  var KL = root.KL;

  /* kept from the first version: which gases decolorize bromine water */
  var SUBSTANCES = [
    { id: 'methane', vi: 'Methane (CH₄)', en: 'Methane (CH₄)', kind: 'alkane', decolor: false },
    { id: 'ethane', vi: 'Ethane (C₂H₆)', en: 'Ethane (C₂H₆)', kind: 'alkane', decolor: false },
    { id: 'ethylene', vi: 'Ethylene (C₂H₄)', en: 'Ethylene (C₂H₄)', kind: 'alkene', decolor: true },
    { id: 'propylene', vi: 'Propylene (C₃H₆)', en: 'Propylene (C₃H₆)', kind: 'alkene', decolor: true }
  ];
  function info(name) {
    var key = String(name || '').toLowerCase();
    return SUBSTANCES.filter(function (s) { return s.id === key; })[0] || SUBSTANCES[0];
  }
  function decolorises(name) {
    var key = String(name || '').toLowerCase();
    return SUBSTANCES.some(function (s) { return s.id === key && s.decolor; });
  }

  /** First tries of a group of cases. A miss locks the case until a NEW case is right the first time;
   *  when every case left is locked, all of them open again. */
  function marks(ids) {
    var ok = {}, lock = {};
    return {
      ok: ok, lock: lock,
      count: function () { return Object.keys(ok).length; },
      guess: function (id, right) {
        var out = { reopened: false, freed: false };
        if (ok[id] || lock[id]) return out;
        if (right) {
          ok[id] = true; out.freed = Object.keys(lock).length > 0;
          Object.keys(lock).forEach(function (k) { delete lock[k]; });
        } else {
          lock[id] = true;
          if (ids.every(function (k) { return ok[k] || lock[k]; })) {
            out.reopened = true;
            Object.keys(lock).forEach(function (k) { delete lock[k]; });
          }
        }
        return out;
      }
    };
  }
  var NEED = 4;

  /* ---------- game 1: n molecules of a gas go into water that holds br molecules of Br₂ ---------- */
  var COLOR = { gone: { vi: 'Mất màu hẳn', en: 'No colour left' }, fade: { vi: 'Nhạt bớt', en: 'Paler' }, same: { vi: 'Vẫn da cam', en: 'Still orange' } };
  function used(c) { return c.gas.indexOf('=') < 0 ? 0 : Math.min(c.n, c.br); }
  function shade(c) { var u = used(c); return !u ? 'same' : u === c.br ? 'gone' : 'fade'; }
  var BROMINE = [
    { id: 'b1', gas: 'CH₂=CH₂', vi: 'ethylene', en: 'ethylene', n: 3, br: 3, picks: ['gone', 'fade', 'same'],
      why: { vi: 'Mỗi nối đôi giữ lấy một phân tử Br₂. Ba nối đôi vừa đủ cho 3 phân tử Br₂.', en: 'Each double bond takes one Br₂ molecule. Three double bonds are just enough for 3 Br₂.' } },
    { id: 'b2', gas: 'CH₃–CH₃', vi: 'ethane', en: 'ethane', n: 4, br: 2, picks: ['gone', 'fade', 'same'],
      why: { vi: 'Ethane không có nối đôi, thêm nhiều phân tử nữa cũng không cộng được Br₂.', en: 'Ethane has no double bond. Even more molecules would not add any Br₂.' } },
    { id: 'b3', gas: 'CH₂=CH₂', vi: 'ethylene', en: 'ethylene', n: 2, br: 5, picks: ['same', 'gone', 'fade'],
      why: { vi: '2 nối đôi chỉ giữ được 2 phân tử Br₂, trong nước còn 3 phân tử nên vẫn còn màu.', en: '2 double bonds take only 2 Br₂. There are 3 left in the water, so some colour stays.' } },
    { id: 'b4', gas: 'CH₄', vi: 'methane', en: 'methane', n: 5, br: 3, picks: ['fade', 'same', 'gone'],
      why: { vi: 'Methane chỉ có một C, không thể có nối đôi C=C.', en: 'Methane has a single C, so it cannot have a C=C bond.' } },
    { id: 'b5', gas: 'CH₂=CH–CH₂–CH₂–CH₃', vi: 'một alkene năm C', en: 'an alkene with five C', n: 1, br: 4, picks: ['gone', 'fade', 'same'],
      why: { vi: 'Phân tử dài nhưng vẫn chỉ có một nối đôi, nên chỉ giữ được 1 phân tử Br₂.', en: 'The molecule is long but still has one double bond, so it takes only 1 Br₂.' } },
    { id: 'b6', gas: 'CH₂=CH–CH₃', vi: 'propylene', en: 'propylene', n: 4, br: 3, picks: ['gone', 'same', 'fade'],
      why: { vi: 'Ba phân tử propylene đã giữ hết Br₂. Phân tử thứ tư không còn gì để cộng.', en: 'Three propylene molecules took all the Br₂. The fourth has nothing left to add.' } }
  ];
  BROMINE.forEach(function (c, i) {
    c.name = { vi: 'Ống ' + (i + 1), en: 'Tube ' + (i + 1) };
    c.out = shade(c); c.options = c.picks.map(function (k) { return COLOR[k]; }); c.answer = c.picks.indexOf(c.out);
    c.ask = { vi: 'Ống có ' + c.br + ' phân tử Br₂. Cho vào ' + c.n + ' phân tử ' + c.vi + '. Màu da cam của nước sẽ thế nào?', en: 'The tube holds ' + c.br + ' Br₂ molecules. Add ' + c.n + ' of ' + c.en + '. What happens to the orange colour?' };
    c.full = { vi: COLOR[c.out].vi + '. ' + c.why.vi, en: COLOR[c.out].en + '. ' + c.why.en };
  });

  /* ---------- game 2: n C atoms in a row, double bond after atom d, branch = a CH₃ under that atom, at = the circled C ---------- */
  function links(m, i) {   // bonds that atom i already has with other C atoms
    return (i > 0 ? 1 : 0) + (i < m.n - 1 ? 1 : 0) + (i === m.d || i === m.d + 1 ? 1 : 0) + (i === m.branch ? 1 : 0);
  }
  function hOf(m, i) { return 4 - links(m, i); }
  function total(m) { var s = m.branch === undefined ? 0 : 3; for (var i = 0; i < m.n; i++) s += hOf(m, i); return s; }
  var HCOUNT = [
    { id: 'h1', n: 2, d: 0, at: 0, picks: [1, 2, 3] },
    { id: 'h2', n: 3, d: 0, at: 1, picks: [1, 3, 2] },
    { id: 'h3', n: 3, d: 0, at: 2, picks: [3, 2, 1] },
    { id: 'h4', n: 5, d: 0, at: 2, picks: [3, 1, 2] },
    { id: 'h5', n: 4, d: 0, at: 1, branch: 1, picks: [2, 1, 0] },
    { id: 'h6', n: 5, d: 1, at: 2, picks: [2, 1, 3] }
  ];
  HCOUNT.forEach(function (c, i) {
    var have = links(c, c.at), need = hOf(c, c.at), carbons = c.n + (c.branch === undefined ? 0 : 1);
    c.name = { vi: 'Hình ' + (i + 1), en: 'Picture ' + (i + 1) };
    c.out = need; c.options = c.picks.map(function (k) { return { vi: k + ' H', en: k + ' H' }; }); c.answer = c.picks.indexOf(need);
    c.ask = { vi: 'Hình mới vẽ các nguyên tử C, chưa vẽ H. Nguyên tử C trong vòng tròn gắn với mấy H?', en: 'Only the C atoms are drawn, no H yet. How many H atoms does the circled C carry?' };
    c.full = {
      vi: 'C này gắn ' + need + ' H. Nó đã có ' + have + ' gạch nối với C bên cạnh' + (c.at === c.d || c.at === c.d + 1 ? ', nối đôi tính là hai gạch' : '') + '. C luôn có đủ bốn gạch. Cả phân tử có ' + carbons + ' C và ' + total(c) + ' H.',
      en: 'This C carries ' + need + ' H. It already has ' + have + ' bond' + (have > 1 ? 's' : '') + ' to other C atoms' + (c.at === c.d || c.at === c.d + 1 ? ', the double bond counting as two' : '') + '. C always has four bonds. The whole molecule has ' + carbons + ' C and ' + total(c) + ' H.'
    };
  });

  /* ---------- pictures ---------- */
  var INK = '#0f172a', GREY = '#334155', RED = '#b91c1c', AMBER = '#92400e';
  var WATER = { before: '#fdba74', gone: '#f0f9ff', fade: '#ffedd5', same: '#fdba74' };
  function text(x, y, vi, en, fill, size) { return KL.svg.t(x, y, vi, en, { size: size || 22, weight: 700, fill: fill || INK }); }
  function seg(x1, y1, x2, y2, color) { return '<path class="bond" d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" fill="none" stroke="' + (color || GREY) + '" stroke-width="3"/>'; }
  function ball(x, y, r, fill, cls) { return '<circle' + (cls ? ' class="' + cls + '"' : '') + ' cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + GREY + '" stroke-width="1.5"/>'; }
  var BR = '#9a3412', CARBON = '#94a3b8';
  function drawTube(c, open) {
    var s = '<rect width="400" height="270" rx="16" fill="#f8fafc"/>' + text(200, 36, c.gas, c.gas, INK, 22), u = open ? used(c) : 0, i, x, y;
    s += '<path d="M62,62 V216 Q62,246 92,246 H132 Q162,246 162,216 V62" fill="#ffffff" stroke="' + GREY + '" stroke-width="3"/>' +
      '<path class="water ' + (open ? c.out : 'before') + '" d="M64,84 H160 V216 Q160,244 132,244 H92 Q64,244 64,216 Z" fill="' + WATER[open ? c.out : 'before'] + '"/>';
    for (i = 0; i < c.br - u; i++) { y = 104 + 28 * i; x = 112 + (i % 2 ? 14 : -14); s += ball(x - 8, y, 8, BR, 'br2') + ball(x + 8, y, 8, BR); }
    var dbl = c.gas.indexOf('=') > 0, one = c.gas === 'CH₄';
    for (i = 0; i < c.n; i++) {
      y = 78 + 34 * i; x = 212;
      if (one) { s += ball(x + 13, y, 8, CARBON, 'gas'); continue; }
      s += dbl && i >= u ? seg(x, y - 3, x + 26, y - 3) + seg(x, y + 3, x + 26, y + 3) : seg(x, y, x + 26, y);
      s += ball(x, y, 8, CARBON, 'gas') + ball(x + 26, y, 8, CARBON);
      if (i < u) s += ball(x - 16, y, 8, BR, 'added') + ball(x + 42, y, 8, BR);
    }
    return s + (open ? text(330, 150, { gone: 'Hết màu', fade: 'Nhạt bớt', same: 'Da cam' }[c.out], { gone: 'No colour', fade: 'Paler', same: 'Orange' }[c.out], c.out === 'gone' ? '#1e3a8a' : AMBER) : text(330, 158, '?', '?', AMBER, 32));
  }
  var STEP = 66, ROW = 80;
  function heightOf(c) { return c.branch === undefined ? 162 : 250; }
  function drawH(c, open) {
    var x0 = 200 - STEP * (c.n - 1) / 2, s = '<rect width="400" height="' + heightOf(c) + '" rx="16" fill="#f8fafc"/>', i;
    function C(x, y) { return text(x, y + 7, 'C', 'C', INK, 23); }
    function H(x, y, dx, dy, mine) {
      if (!open) return '';
      var k = dx ? [17, 31, 46] : [mine ? 20 : 14, 33, 46];
      return seg(x + dx * k[0], y + dy * k[0], x + dx * k[1], y + dy * k[1], mine ? RED : GREY) + '<g class="' + (mine ? 'h mine' : 'h') + '">' + text(x + dx * k[2], y + dy * k[2] + 7, 'H', 'H', mine ? RED : '#1e3a8a', 23) + '</g>';
    }
    for (i = 0; i < c.n; i++) {
      var x = x0 + STEP * i, me = i === c.at, h = hOf(c, i), dirs = [];
      if (me) s += '<circle class="target" cx="' + x + '" cy="' + ROW + '" r="18" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2.5"/>';
      s += C(x, ROW);
      if (i < c.n - 1) s += i === c.d ? seg(x + 21, ROW - 4, x + STEP - 21, ROW - 4) + seg(x + 21, ROW + 4, x + STEP - 21, ROW + 4) : seg(x + 21, ROW, x + STEP - 21, ROW);
      if (h > 0) dirs.push([0, -1]);
      if (h > 1) dirs.push([0, 1]);
      if (h > 2) dirs.push([i ? 1 : -1, 0]);
      dirs.forEach(function (d) { s += H(x, ROW, d[0], d[1], me); });
      if (i === c.branch) s += seg(x, ROW + 21, x, ROW + 73) + C(x, ROW + 90) + H(x, ROW + 90, -1, 0) + H(x, ROW + 90, 1, 0) + H(x, ROW + 90, 0, 1);
    }
    return s;
  }

  var GAMES = {
    bromine: { task: 'c9al-t1', list: BROMINE, height: 270, draw: drawTube, key: { vi: 'Cặp hạt nâu là Br₂. Hạt xám là C, mạch dài chỉ vẽ hai C đầu. ', en: 'Brown pairs are Br₂. Grey beads are C; for long chains only the first two are drawn. ' }, tab: { vi: 'Nước bromine', en: 'Bromine water' },
      alt: { vi: 'Ống nghiệm nước bromine màu da cam và các phân tử khí; đoán xong mới hiện màu nước', en: 'A tube of orange bromine water and some gas molecules; the final colour shows after the guess' } },
    count: { task: 'c9al-t2', list: HCOUNT, height: 250, draw: drawH, key: { vi: '', en: '' }, tab: { vi: 'Đếm H', en: 'Count H' },
      alt: { vi: 'Mạch carbon của một alkene, một nguyên tử C được khoanh tròn; đoán xong mới hiện các H', en: 'The carbon chain of an alkene with one C circled; the H atoms show after the guess' } }
  };
  var model = { substances: SUBSTANCES, decolorises: decolorises, info: info, marks: marks, NEED: NEED, BROMINE: BROMINE, HCOUNT: HCOUNT, shade: shade, hOf: hOf, total: total };

  function mount(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg;
    KL.ui.addStyle('c9-alkenes-w', '.c9al .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c9al .wk-seg button{min-height:46px;min-width:48px}.c9al .wk-group{margin-top:.6rem}');
    var wrap = h('div.c9al', null, []), redraw = [], mode = 'bromine';
    host.appendChild(wrap);

    function group(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }, []) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v);
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== o.label.vi) { clear(b.el).appendChild(bi(o.label)); b.was = o.label.vi; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))]);
    }
    wrap.appendChild(group('mode', { vi: 'Con chơi trò nào?', en: 'Which game?' }, ['bromine', 'count'], function (v) { return { pressed: mode === v, label: GAMES[v].tab }; }, function (v) { mode = v; }));

    Object.keys(GAMES).forEach(function (key) {
      var g = GAMES[key], st = { at: 0, pick: null, seen: false, note: null }, book = marks(g.list.map(function (c) { return c.id; })), was = '';
      var WAIT = { vi: 'Câu này đang để sau. Con đoán đúng một câu mới đã.', en: 'This one is waiting. Get a new one right first.' };
      function now() { return g.list[st.at]; }
      var pic = S.create(400, g.height, { alt: g.alt });
      pic.setAttribute('data-role', 'picture');
      var ask = h('div.wk-readout', { 'data-role': key + '-ask' }, []), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': key + '-msg' }, []);
      g.panel = h('div', { 'data-role': 'panel-' + key }, [
        group(key + '-case', { vi: 'Chọn câu', en: 'Pick a case' }, g.list.map(function (_, i) { return i; }), function (i) {
          var c = g.list[i], m = book.ok[c.id] ? 'ok' : book.lock[c.id] ? 'lock' : '', t = m === 'ok' ? ' ✓' : m ? ' ✗' : '';
          return { pressed: st.at === i, mark: m, label: { vi: c.name.vi + t, en: c.name.en + t } };
        }, function (i) {
          st.at = i; st.pick = null; st.note = null; st.seen = false;
          if (book.ok[now().id]) { st.seen = true; st.note = now().full; }
          if (book.lock[now().id]) st.note = WAIT;
        }),
        ask, pic,
        group(key + '-pick', { vi: 'Con đoán', en: 'Your guess' }, [0, 1, 2], function (i) { return { pressed: st.pick === i, label: now().options[i] }; }, function (i) {
          var c = now(), right = i === c.answer, res, tail;
          if (book.lock[c.id]) { st.note = WAIT; return; }
          if (book.ok[c.id]) { st.note = { vi: 'Câu này con đã đoán đúng. Con chọn câu khác nhé.', en: 'You already have this one. Pick another.' }; return; }
          res = book.guess(c.id, right); st.pick = i; st.seen = true;
          tail = right ? (res.freed ? { vi: ' Câu sai lúc trước đã mở lại.', en: ' The one you missed is open again.' } : { vi: '', en: '' })
            : res.reopened ? { vi: ' Con được thử lại các câu còn lại.', en: ' You can try the remaining ones again.' } : { vi: ' Con đoán đúng một câu mới rồi quay lại câu này.', en: ' Get a new one right, then come back to this one.' };
          st.note = { vi: (right ? 'Đúng. ' : 'Chưa đúng. ') + c.full.vi + tail.vi, en: (right ? 'Right. ' : 'Not yet. ') + c.full.en + tail.en };
          if (book.count() >= NEED) ctx.done(g.task);
        }),
        msg]);
      wrap.appendChild(g.panel);
      redraw.push(function () {
        var c = now();
        g.panel.hidden = mode !== key;
        if (was !== c.id) { was = c.id; clear(ask).appendChild(bi(c.ask)); }
        if (key === 'count') pic.setAttribute('viewBox', '0 0 400 ' + heightOf(c));
        pic.innerHTML = g.draw(c, st.seen);
        clear(msg).appendChild(bi(st.note || { vi: g.key.vi + 'Con chọn một ô để đoán. Đã đúng ' + book.count() + ' câu, cần ' + NEED + ' câu.', en: g.key.en + 'Press a box to guess. Right so far: ' + book.count() + ', you need ' + NEED + '.' }));
      });
    });
    function render() { redraw.forEach(function (f) { f(); }); }
    render();
  }

  mount.model = model;
  KL.registerWidget('c9-alkenes/bromine-test', mount);
})(typeof window !== 'undefined' ? window : globalThis);
