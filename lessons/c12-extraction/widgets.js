/* Widget for c12-extraction: (1) how to obtain a metal by its potential; (2) name the extraction method.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (mm|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }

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

  /* ---------- drawings ---------- */
  var INK = '#0f172a', BLUE = '#1d4ed8', RED = '#dc2626', ORANGE = '#b45309', GREEN = '#15803d';
  function r1(n) { return Math.round(n * 10) / 10; }
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>'; }
  function dot(x, y, r, fill, stroke) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || INK) + '" stroke-width="2"/>'; }
  function same(x, y, s, fill) { return KL.svg.t(x, y, s, s, { size: 21, weight: 700, fill: fill || INK }); }
  function minus(n) { return String(n).replace('-', '−'); }

  /* ---------- cases ---------- */
  function dec(n) { return { vi: String(n).replace('.', ',').replace('-', '−'), en: String(n).replace('-', '−') }; }
  function num(x, y, n, unit, fill, size) { var d = dec(n); return KL.svg.t(x, y, d.vi + '\u00a0' + unit, d.en + '\u00a0' + unit, { size: size || 22, weight: 800, fill: fill || INK }); }
  function lab(x, y, vi, en, fill) { return KL.svg.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK }); }
  function opts(keys, unit) { return keys.map(function (n) { if (typeof n !== 'number') return n; var d = dec(n); return q(d.vi + ' ' + unit, d.en + ' ' + unit); }); }
  /** way game: very low potential = molten electrolysis, very high = found as metal, between = heated with carbon. name game: which family of method a step belongs to. */
  var E0 = { Na: -271, Mg: -236, Zn: -76, Fe: -44, Pt: 118, Au: 150 };
  function way(c) { return E0[c.metal] < -160 ? 0 : E0[c.metal] > 100 ? 2 : 1; }
  function kind(c) { return c.power ? 2 : c.water ? 1 : 0; }
  function found(c) { return c.game === 'way' ? way(c) : kind(c); }
  var WAY = [q('Dùng điện, muối nóng chảy', 'Electricity through molten salt'), q('Nung quặng với than', 'Heat the ore with carbon'), q('Nhặt được kim loại sẵn', 'Pick it up as metal')];
  function m(id, metal, v, e, answer, why) { return { id: id, game: 'way', metal: metal, opts: WAY, answer: answer, ask: q('Muốn có ' + v + ' thì làm cách nào?', 'How do we get ' + e + '?'), why: why }; }
  var WAYS = [
    m('a1', 'Na', 'sodium', 'sodium', 0, q('Na giữ chặt phần của mình, than không lấy lại nổi.', 'Na clings so tightly that carbon cannot win it back.')),
    m('a2', 'Au', 'vàng', 'gold', 2, q('Vàng gần như không phản ứng nên nằm nguyên trong cát.', 'Gold hardly reacts, so it lies unchanged in sand.')),
    m('a3', 'Pt', 'bạch kim', 'platinum', 2, q('Bạch kim cũng lười phản ứng như vàng.', 'Platinum is as unwilling to react as gold.')),
    m('a4', 'Fe', 'sắt', 'iron', 1, q('Trong lò cao, khí CO lấy oxygen ra khỏi quặng.', 'In a blast furnace, CO takes oxygen from the ore.')),
    m('a5', 'Zn', 'kẽm', 'zinc', 1, q('Than thắng được kẽm khi lò đủ nóng.', 'Carbon beats zinc when the furnace is hot enough.')),
    m('a6', 'Mg', 'magnesium', 'magnesium', 0, q('Mg đứng rất thấp, người ta điện phân MgCl₂ nóng chảy.', 'Mg sits very low; molten MgCl₂ is electrolysed.'))
  ];
  var KIND = [q('Nhiệt luyện', 'Smelting'), q('Thuỷ luyện', 'Wet extraction'), q('Điện phân', 'Electrolysis')];
  function k(id, water, power, v, e, answer, why) { return { id: id, game: 'kind', water: water, power: power, opts: KIND, answer: answer, ask: q(v + '. Đây là cách nào?', e + '. Which method is it?'), why: why }; }
  var KINDS = [
    k('b1', false, true, 'Cho dòng điện chạy qua CaCl₂ nóng chảy', 'A current runs through molten CaCl₂', 2, q('Có nguồn điện ép Ca²⁺ nhận electron.', 'A power source forces electrons on Ca²⁺.')),
    k('b2', false, false, 'Khí CO nóng đi qua Fe₂O₃', 'Hot CO gas passes over Fe₂O₃', 0, q('Nóng, có chất khử, không có nước.', 'Hot, with a reducing agent and no water.')),
    k('b3', false, false, 'Nung SnO₂ với than', 'SnO₂ is heated with carbon', 0, q('Thiếc đã được nấu như vậy từ thời đồ đồng.', 'Tin has been made this way since the Bronze Age.')),
    k('b4', true, false, 'Hoà tan quặng bạc, rồi rắc bột kẽm vào', 'Silver ore is dissolved, then zinc powder is added', 1, q('Kẽm đẩy bạc ra khỏi dung dịch.', 'Zinc pushes silver out of the solution.')),
    k('b5', true, false, 'Bỏ sắt vụn vào nước mỏ có Cu²⁺', 'Scrap iron goes into mine water with Cu²⁺', 1, q('Sắt đổi chỗ cho đồng, đồng bột lắng xuống.', 'Iron trades places with copper, which settles as powder.')),
    k('b6', false, true, 'Al₂O₃ tan trong cryolite nóng, nối hai điện cực', 'Al₂O₃ in hot cryolite is joined to two electrodes', 2, q('Có điện cực là có điện phân.', 'Where there are electrodes, there is electrolysis.'))
  ];
  var GAMES = [
    { id: 'way', task: 'c12ex-t1', name: q('Lấy bằng cách nào', 'How to get it'), rule: q('Thứ tự thế từ thấp tới cao: Na, Mg, Zn, Fe, Pt, Au.', 'Potentials from low to high: Na, Mg, Zn, Fe, Pt, Au.'), cases: WAYS },
    { id: 'kind', task: 'c12ex-t2', name: q('Gọi tên', 'Name it'), rule: q('Hỏi: có nguồn điện không? Có dung dịch nước không?', 'Ask: is there a power source? Is there a water solution?'), cases: KINDS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function dot(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), el, icon;
    if (c.game === 'way') s += dot(90, 137, 44, '#fbbf24') + big(90, 147, c.metal, INK, 32);
    else s += path('M46,170 L78,104 L118,118 L140,170 Z', INK, 4) + dot(84, 142, 9, '#f59e0b') + dot(110, 150, 7, '#f59e0b');
    s += path('M154,137 H196 M184,127 L196,137 L184,147', INK, 5);
    if (!done) return s + big(280, 156, '?', RED, 60);
    s += '<g class="found" data-n="' + n + '">';
    el = '<rect x="220" y="130" width="130" height="80" rx="8" fill="#fdba74" stroke="' + INK + '" stroke-width="4"/><rect x="246" y="80" width="16" height="104" fill="#64748b" stroke="' + INK + '" stroke-width="3"/><rect x="308" y="80" width="16" height="104" fill="#64748b" stroke="' + INK + '" stroke-width="3"/>' + path('M244,62 H264', '#2563eb', 6) + path('M306,62 H326 M316,52 V72', '#dc2626', 6);
    icon = path('M240,210 L256,84 H314 L330,210 Z', INK, 4) + '<path d="M285,196 Q258,176 285,130 Q312,176 285,196 Z" fill="#f97316" stroke="' + INK + '" stroke-width="3"/>';
    if (c.game === 'way') s += n === 0 ? el : n === 1 ? icon : dot(262, 150, 20, '#fde047') + dot(306, 138, 15, '#fde047') + dot(296, 176, 12, '#fde047');
    else s += n === 2 ? el : n === 0 ? icon : '<path d="M230,90 V200 Q230,214 244,214 H328 Q342,214 342,200 V90" fill="#93c5fd" stroke="' + INK + '" stroke-width="4"/>' + dot(262, 196, 9, '#c2410c') + dot(286, 198, 9, '#c2410c') + dot(310, 195, 9, '#c2410c');
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c12-extraction-w', '.c12ex .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c12ex .wk-seg{flex-wrap:wrap}.c12ex .wk-seg button{min-height:46px;min-width:48px}.c12ex .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c12ex'), redraw = [];
    container.appendChild(wrap);

    /** A labelled group of buttons, made once; look(value) is read again after each press. */
    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v), key = o.label.vi + '|' + o.label.en;
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== key) { clear(b.el).appendChild(bi(o.label)); b.was = key; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))]);
    }
    var pic = KL.svg.create(400, 274, { alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.') });
    pic.setAttribute('data-role', 'picture');
    var rule = h('div.wk-readout', { 'data-role': 'rule' });
    var say = h('div.wk-readout', { 'data-role': 'ask' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1], function (i) { return { pressed: st.game === i, label: GAMES[i].name }; }, function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Câu số', 'Case'), [0, 1, 2, 3, 4, 5], function (i) {
      var b = book[st.game], id = GAMES[st.game].cases[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '', t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
      return { pressed: st.at[st.game] === i, mark: m, label: q(t, t) };
    }, function (i) {
      var g = st.game, id = GAMES[g].cases[i].id;
      st.at[g] = i;
      st.shown[g] = book[g].ok[id] || book[g].lock[id] ? { id: id, old: true } : null;
    }));
    wrap.appendChild(rule);
    wrap.appendChild(say);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) {
      var s = st.shown[st.game];
      return { pressed: !!s && s.pick === i, label: now().opts[i] };
    }, function (i) {
      var g = st.game, c = now();
      if (st.shown[g]) { st.shown[g].late = true; return; }   // a result is on screen: choose a case first
      var right = i === c.answer;
      st.shown[g] = { id: c.id, pick: i, right: right, res: book[g].guess(c.id, right) };
      if (book[g].count() >= NEED) ctx.done(GAMES[g].task);
    }));
    wrap.appendChild(msg);

    function note() {
      var g = st.game, s = st.shown[g], n = book[g].count(), c = now();
      if (!s) return q('Đã đúng ' + n + ' trên ' + NEED + ' câu cần có.', 'Right so far: ' + n + ' of the ' + NEED + ' you need.');
      if (s.late) return q('Câu này đã hiện kết quả. Con chọn một câu khác nhé.', 'This one already shows its result. Pick another one.');
      if (s.old) return book[g].ok[s.id] ? join(q('Câu này con đã đoán đúng. ', 'You got this one right. '), c.why) : join(c.why, AGAIN);
      return join(join(s.right ? q('Đúng. ', 'Right. ') : q('Chưa đúng. ', 'Not yet. '), c.why), s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
    }
    function render() {
      redraw.forEach(function (f) { f(); });
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(now().ask));
      pic.innerHTML = draw(now(), !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, WAYS: WAYS, KINDS: KINDS, way: way, kind: kind, E0: E0, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c12-extraction/ore-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
