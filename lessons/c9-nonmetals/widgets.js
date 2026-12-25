/* Widget for c9-nonmetals: guess first, then see. Game 1: which sample lights the lamp. Game 2: where the electrons go.
 * Only the first guess of each case counts. */
(function (root) {
  'use strict';
  var KL = root.KL;

  var ELEMENTS = {
    Fe: { metal: true }, Cu: { metal: true }, Mg: { metal: true }, Na: { metal: true }, Al: { metal: true }, Hg: { metal: true }, K: { metal: true }, Ca: { metal: true },
    C: { metal: false }, S: { metal: false }, Cl: { metal: false }, Br: { metal: false }, I: { metal: false }, O: { metal: false }, H: { metal: false }
  };
  function isMetal(el) { return !!(ELEMENTS[el] && ELEMENTS[el].metal); }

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

  /* ---------- game 1: the lamp ---------- */
  var LAMP = {
    bright: { vi: 'Sáng rõ', en: 'Bright' },
    dim: { vi: 'Sáng yếu', en: 'Dim' },
    off: { vi: 'Không sáng', en: 'Stays off' }
  };
  var SAMPLES = [
    { id: 'S', el: 'S', look: 'lumps', color: '#fde047', line: '#a16207', name: { vi: 'Lưu huỳnh', en: 'Sulfur' }, result: 'off', order: ['dim', 'off', 'bright'],
      ask: { vi: 'Cục lưu huỳnh màu vàng, rắn.', en: 'A yellow, solid lump of sulfur.' },
      why: { vi: 'Lưu huỳnh là phi kim, không dẫn điện.', en: 'Sulfur is a non-metal and does not conduct.' } },
    { id: 'Cu', el: 'Cu', look: 'bar', color: '#fdba74', line: '#9a3412', name: { vi: 'Đồng', en: 'Copper' }, result: 'bright', order: ['off', 'bright', 'dim'],
      ask: { vi: 'Thanh đồng màu đỏ cam.', en: 'An orange-red bar of copper.' },
      why: { vi: 'Đồng là kim loại, dẫn điện rất tốt.', en: 'Copper is a metal and conducts very well.' } },
    { id: 'graphite', el: 'C', look: 'bar', color: '#64748b', line: '#0f172a', name: { vi: 'Than chì', en: 'Graphite' }, result: 'dim', order: ['bright', 'off', 'dim'],
      ask: { vi: 'Thanh than chì xám đen, giống ruột bút chì.', en: 'A dark grey bar of graphite, like a pencil lead.' },
      why: { vi: 'Than chì là phi kim mà vẫn dẫn điện, nhưng yếu hơn kim loại.', en: 'Graphite is a non-metal that still conducts, but less well than metals.' } },
    { id: 'I', el: 'I', look: 'lumps', color: '#475569', line: '#0f172a', shine: true, name: { vi: 'Iodine', en: 'Iodine' }, result: 'off', order: ['off', 'dim', 'bright'],
      ask: { vi: 'Tinh thể iodine đen, bóng loáng.', en: 'Black, shiny crystals of iodine.' },
      why: { vi: 'Iodine bóng như kim loại nhưng là phi kim, không dẫn điện.', en: 'Iodine shines like a metal, but it is a non-metal and does not conduct.' } },
    { id: 'Hg', el: 'Hg', look: 'liquid', color: '#cbd5e1', line: '#334155', name: { vi: 'Thuỷ ngân', en: 'Mercury' }, result: 'bright', order: ['bright', 'dim', 'off'],
      ask: { vi: 'Thuỷ ngân lỏng, màu bạc.', en: 'Silvery liquid mercury.' },
      why: { vi: 'Thuỷ ngân ở thể lỏng nhưng vẫn là kim loại, vẫn dẫn điện tốt. Chất này độc, con chỉ thử trên hình.', en: 'Mercury is a liquid, yet it is still a metal and still conducts well. It is toxic: test it only on screen.' } },
    { id: 'diamond', el: 'C', look: 'gem', color: '#e0f2fe', line: '#0369a1', name: { vi: 'Kim cương', en: 'Diamond' }, result: 'off', order: ['bright', 'off', 'dim'],
      ask: { vi: 'Viên kim cương trong suốt.', en: 'A clear diamond.' },
      why: { vi: 'Kim cương cũng là carbon như than chì, nhưng không dẫn điện.', en: 'Diamond is carbon too, like graphite, but it does not conduct.' } },
    { id: 'Al', el: 'Al', look: 'bar', color: '#e2e8f0', line: '#475569', name: { vi: 'Nhôm', en: 'Aluminium' }, result: 'bright', order: ['bright', 'off', 'dim'],
      ask: { vi: 'Thanh nhôm nhẹ, màu trắng bạc.', en: 'A light, silvery bar of aluminium.' },
      why: { vi: 'Nhôm nhẹ nhưng là kim loại, dẫn điện tốt.', en: 'Aluminium is light, but it is a metal and conducts well.' } },
    { id: 'Br', el: 'Br', look: 'liquid', color: '#b45309', line: '#7c2d12', name: { vi: 'Bromine', en: 'Bromine' }, result: 'off', order: ['bright', 'dim', 'off'],
      ask: { vi: 'Bromine lỏng, màu nâu đỏ.', en: 'Red-brown liquid bromine.' },
      why: { vi: 'Bromine là phi kim ở thể lỏng, không dẫn điện. Chất này độc, con chỉ thử trên hình.', en: 'Bromine is a liquid non-metal and does not conduct. It is toxic: test it only on screen.' } }
  ];

  /* ---------- game 2: the electrons. outer = electrons in the outer shell ---------- */
  function pair(id, a, b, kind, order, eq, why) { return { id: id, a: a, b: b, kind: kind, order: order, eq: eq, why: why }; }
  var OUTER = { K: 1, Mg: 2, Ca: 2, H: 1, C: 4, O: 6, S: 6, Br: 7, Cl: 7 };
  var PAIRS = [
    pair('KBr', 'K', 'Br', 'ab', ['ab', 'ba', 'share'], '2K + Br₂ → 2KBr',
      { vi: 'Kim loại K nhường 1 electron thành K⁺. Phi kim Br nhận 1 electron thành Br⁻.', en: 'The metal K gives 1 electron and becomes K⁺. The non-metal Br takes 1 and becomes Br⁻.' }),
    pair('HCl', 'H', 'Cl', 'share', ['ba', 'ab', 'share'], 'H₂ + Cl₂ → 2HCl',
      { vi: 'Hai phi kim gặp nhau: không bên nào nhường hẳn, chúng góp chung electron. Không có ion.', en: 'Two non-metals meet: neither gives electrons away, they share them. There are no ions.' }),
    pair('CaS', 'S', 'Ca', 'ba', ['ab', 'share', 'ba'], 'Ca + S → CaS',
      { vi: 'Kim loại Ca nhường 2 electron thành Ca²⁺. Phi kim S nhận 2 electron thành S²⁻.', en: 'The metal Ca gives 2 electrons and becomes Ca²⁺. The non-metal S takes 2 and becomes S²⁻.' }),
    pair('CO2', 'C', 'O', 'share', ['ba', 'share', 'ab'], 'C + O₂ → CO₂',
      { vi: 'C và O đều là phi kim nên góp chung electron. Cháy trong oxygen không có nghĩa là tạo ion.', en: 'C and O are both non-metals, so they share electrons. Burning in oxygen does not have to make ions.' }),
    pair('H2O', 'O', 'H', 'share', ['ab', 'share', 'ba'], '2H₂ + O₂ → 2H₂O',
      { vi: 'H và O đều là phi kim. Trong phân tử nước, chúng góp chung electron.', en: 'H and O are both non-metals. In a water molecule they share electrons.' }),
    pair('MgO', 'O', 'Mg', 'ba', ['ba', 'share', 'ab'], '2Mg + O₂ → 2MgO',
      { vi: 'Kim loại Mg nhường 2 electron thành Mg²⁺. Phi kim O nhận 2 electron thành O²⁻.', en: 'The metal Mg gives 2 electrons and becomes Mg²⁺. The non-metal O takes 2 and becomes O²⁻.' })
  ];
  function moveLabel(p, k) {
    if (k === 'share') return { vi: 'Góp chung electron', en: 'They share electrons' };
    var g = k === 'ab' ? p.a : p.b, t = k === 'ab' ? p.b : p.a;
    return { vi: g + ' nhường, ' + t + ' nhận', en: g + ' gives, ' + t + ' takes' };
  }
  var NEED = { lamp: 5, move: 4 };
  /** Five right first guesses in the lamp game, four with the electrons; in the lamp game both a metal and a non-metal must be among them. */
  function lampDone(ok) {
    var got = SAMPLES.filter(function (s) { return ok[s.id]; });
    return got.length >= NEED.lamp && got.some(function (s) { return isMetal(s.el); }) && got.some(function (s) { return !isMetal(s.el); });
  }

  /* ---------- pictures ---------- */
  var BG = '<rect width="400" height="220" rx="16" fill="#f8fafc"/>', INK = '#0f172a';
  function r1(v) { return Math.round(v * 10) / 10; }
  function dot(x, y) { return '<circle class="e" cx="' + r1(x) + '" cy="' + r1(y) + '" r="5" fill="#1d4ed8"/>'; }
  function text(x, y, s) { return KL.svg.t(x, y, s, s, { size: 24, weight: 700, fill: INK }); }
  function lampSvg(result) {
    var glow = result === 'bright' ? '#fde047' : result === 'dim' ? '#fef9c3' : result ? '#e2e8f0' : '#ffffff', s = '';
    var n = result === 'bright' ? 8 : result === 'dim' ? 4 : 0, len = result === 'bright' ? 16 : 8;
    for (var i = 0; i < n; i++) {
      var a = Math.PI * 2 * i / n + (n === 4 ? Math.PI / 4 : Math.PI / 8);
      s += '<line class="ray" x1="' + r1(200 + 34 * Math.cos(a)) + '" y1="' + r1(60 + 34 * Math.sin(a)) + '" x2="' + r1(200 + (34 + len) * Math.cos(a)) + '" y2="' + r1(60 + (34 + len) * Math.sin(a)) + '" stroke="#ca8a04" stroke-width="4" stroke-linecap="round"/>';
    }
    return s + '<circle cx="200" cy="60" r="26" fill="' + glow + '" stroke="#334155" stroke-width="3"/>' + (result ? '<path d="M190,66 L195,52 L200,66 L205,52 L210,66" fill="none" stroke="#334155" stroke-width="2.5"/>' : text(200, 68, '?'));
  }
  function sampleSvg(m) {
    var f = '" fill="' + m.color + '" stroke="' + m.line + '" stroke-width="3" stroke-linejoin="round"/>';
    if (m.look === 'bar') return '<rect x="140" y="164" width="120" height="26" rx="6' + f;
    if (m.look === 'liquid') return '<rect x="148" y="156" width="104" height="38' + f + '<path d="M144,140 V198 H256 V140" fill="none" stroke="#64748b" stroke-width="4"/><path d="M138,178 H166 M262,178 H234" fill="none" stroke="#0f172a" stroke-width="5"/>';
    if (m.look === 'gem') return '<polygon points="140,170 164,150 236,150 260,170 200,206' + f + '<path d="M140,170 H260 M176,170 L200,206 L224,170" fill="none" stroke="' + m.line + '" stroke-width="2"/>';
    return '<polygon points="140,188 150,156 186,150 204,166 198,194 160,198' + f + '<polygon points="200,194 206,164 232,152 260,170 252,196' + f +
      (m.shine ? '<path d="M158,166 L178,160 M218,172 L236,164" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>' : '');
  }
  function drawLamp(m, open) {
    return BG + '<path d="M60,96 V60 H174 M226,60 H340 V178 H262 M138,178 H60 V136" fill="none" stroke="#334155" stroke-width="4"/>' +
      '<path d="M36,100 H84 M48,132 H72" fill="none" stroke="#334155" stroke-width="5"/><path d="M96,92 h12 M102,86 v12" fill="none" stroke="#b91c1c" stroke-width="3"/><path d="M60,100 V96 M60,132 V136" fill="none" stroke="#334155" stroke-width="4"/>' +
      sampleSvg(m) + '<circle cx="138" cy="178" r="6" fill="#334155"/><circle cx="262" cy="178" r="6" fill="#334155"/>' + lampSvg(open ? m.result : null);
  }
  /** n outer electrons around (x, y): one on each side first (the side facing `face` first), then pairs. */
  function ring(x, y, r, n, face) {
    var first = [0, 180, 90, 270], second = [180, 90, 270, 0], s = '';
    first.forEach(function (side, i) {
      if (i >= n) return;
      var two = second.indexOf(side) < n - 4;
      (two ? [-13, 13] : [0]).forEach(function (d) { var a = (face + side + d) * Math.PI / 180; s += dot(x + r * Math.cos(a), y + r * Math.sin(a)); });
    });
    return s;
  }
  function atom(x, y, el, n, face, charge) {
    return '<circle cx="' + x + '" cy="' + y + '" r="44" fill="#ffffff" stroke="' + (isMetal(el) ? '#1d4ed8' : '#b45309') + '" stroke-width="3"' + (n ? '' : ' stroke-dasharray="7 5"') + '/>' + ring(x, y, 44, n, face) + text(x, y + 8, el + (charge || ''));
  }
  /** Two circles joined by k shared pairs, drawn between their edges. */
  function shared(x1, y1, x2, y2, k) {
    var L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, mx = (x1 + x2) / 2, my = (y1 + y2) / 2, s = '';
    for (var i = 0; i < k; i++) [-7, 7].forEach(function (o) { var t = (i - (k - 1) / 2) * 15; s += dot(mx + ux * t - uy * o, my + uy * t + ux * o); });
    return s;
  }
  function ball(x, y, el) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="32" fill="#ffffff" stroke="#b45309" stroke-width="3"/>' + text(r1(x), r1(y + 8), el); }
  function drawPair(p, open) {
    if (!open) return BG + atom(110, 110, p.a, OUTER[p.a], 0) + atom(290, 110, p.b, OUTER[p.b], 180) + text(200, 118, '?');
    if (p.kind !== 'share') {
      var give = p.kind === 'ab' ? p.a : p.b, n = OUTER[give] === 1 ? '' : '²';
      return BG + [[110, p.a, 0], [290, p.b, 180]].map(function (t) { return atom(t[0], 110, t[1], t[1] === give ? 0 : 8, t[2], n + (t[1] === give ? '⁺' : '⁻')); }).join('');
    }
    if (p.id === 'HCl') return BG + ball(145, 110, 'H') + ball(255, 110, 'Cl') + shared(145, 110, 255, 110, 1);
    if (p.id === 'CO2') return BG + ball(80, 110, 'O') + ball(200, 110, 'C') + ball(320, 110, 'O') + shared(80, 110, 200, 110, 2) + shared(200, 110, 320, 110, 2);
    var h = 52.25 * Math.PI / 180, dx = 110 * Math.sin(h), dy = 110 * Math.cos(h);   // the water molecule, 104.5° between its bonds
    return BG + ball(200, 72, 'O') + ball(200 - dx, 72 + dy, 'H') + ball(200 + dx, 72 + dy, 'H') + shared(200, 72, 200 - dx, 72 + dy, 1) + shared(200, 72, 200 + dx, 72 + dy, 1);
  }

  var GAMES = {
    lamp: { task: 'c9nm-t1', list: SAMPLES, right: function (c) { return c.result; }, tab: { vi: 'Đèn có sáng không?', en: 'Does the lamp light?' }, pickCase: { vi: 'Con chọn mẫu', en: 'Pick a sample' },
      name: function (c) { return c.name; }, label: function (c, k) { return LAMP[k]; }, ask: function (c) { return { vi: c.ask.vi + ' Lắp vào mạch thì đèn thế nào?', en: c.ask.en + ' Put it in the circuit: what does the lamp do?' }; },
      draw: drawLamp, full: function (c) { return { vi: LAMP[c.result].vi + '. ' + c.why.vi, en: LAMP[c.result].en + '. ' + c.why.en }; }, done: function (b) { return lampDone(b.ok); } },
    move: { task: 'c9nm-t2', list: PAIRS, right: function (c) { return c.kind; }, tab: { vi: 'Electron đi đâu?', en: 'Where do electrons go?' }, pickCase: { vi: 'Con chọn cặp', en: 'Pick a pair' },
      name: function (c) { return { vi: c.a + ' và ' + c.b, en: c.a + ' and ' + c.b }; }, label: moveLabel,
      ask: function (c) { return { vi: 'Chấm xanh là electron lớp ngoài cùng. ' + c.a + ' phản ứng với ' + c.b + ' thì electron thế nào?', en: 'Blue dots are outer-shell electrons. When ' + c.a + ' reacts with ' + c.b + ', what do the electrons do?' }; },
      draw: drawPair, full: function (c) { var only = c.kind === 'share'; return { vi: c.why.vi + (only ? ' Hình chỉ vẽ các electron góp chung. ' : ' ') + c.eq, en: c.why.en + (only ? ' The picture shows only the shared electrons. ' : ' ') + c.eq }; }, done: function (b) { return b.count() >= NEED.move; } }
  };

  function widget(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg;
    KL.ui.addStyle('c9-nonmetals-w', '.c9nm .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c9nm .wk-seg button{min-height:46px;min-width:48px}.c9nm .wk-group{margin-top:.6rem}');
    var wrap = h('div.c9nm'), redraw = [], mode = 'lamp', state = {};
    container.appendChild(wrap);

    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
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

    wrap.appendChild(seg('mode', { vi: 'Con chơi trò nào?', en: 'Which game?' }, ['lamp', 'move'], function (v) { return { pressed: mode === v, label: GAMES[v].tab }; }, function (v) { mode = v; }));

    Object.keys(GAMES).forEach(function (key) {
      var g = GAMES[key], st = state[key] = { at: 0, pick: null, seen: null, note: null }, b = marks(g.list.map(function (c) { return c.id; }));
      function now() { return g.list[st.at]; }
      function fresh(id) { return !b.ok[id] && !b.lock[id]; }
      var pic = S.create(400, 220, { alt: key === 'lamp' ? { vi: 'Mạch điện gồm pin, bóng đèn và mẫu đang chọn; đoán xong đèn mới đổi', en: 'A circuit with a battery, a lamp and the chosen sample; the lamp changes only after the guess' }
        : { vi: 'Hai nguyên tử với các electron lớp ngoài cùng; đoán xong mới hiện kết quả', en: 'Two atoms with their outer electrons; the result shows only after the guess' } });
      pic.setAttribute('data-role', 'picture');
      var ask = h('div.wk-readout', { 'data-role': 'ask-' + key }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg-' + key });
      var idx = g.list.map(function (_, i) { return i; });
      var panel = h('div', { 'data-role': 'panel-' + key }, [
        seg(key + '-case', g.pickCase, idx, function (i) {
          var id = g.list[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '', t = m === 'ok' ? ' ✓' : m ? ' ✗' : '', n = g.name(g.list[i]);
          return { pressed: st.at === i, mark: m, label: { vi: n.vi + t, en: n.en + t } };
        }, function (i) {
          st.at = i; st.pick = null; st.note = null;
          st.seen = b.ok[now().id] ? now().id : null;
          if (b.ok[now().id]) st.note = g.full(now());
          if (b.lock[now().id]) st.note = { vi: 'Câu này đang để sau. Con đoán đúng một câu mới đã.', en: 'This one is waiting. Get a new one right first.' };
        }),
        pic, ask,
        seg(key + '-pick', { vi: 'Con đoán', en: 'Your guess' }, [0, 1, 2], function (i) { return { pressed: st.pick === i, label: g.label(now(), now().order[i]) }; }, function (i) {
          var c = now(), right = c.order[i] === g.right(c), res;
          if (b.lock[c.id]) { st.note = { vi: 'Câu này đang để sau. Con đoán đúng một câu mới đã.', en: 'This one is waiting. Get a new one right first.' }; return; }
          if (!fresh(c.id)) { st.note = { vi: 'Câu này con đã đoán đúng. Con chọn câu khác nhé.', en: 'You already have this one. Pick another.' }; return; }
          res = b.guess(c.id, right); st.pick = i; st.seen = c.id;
          var f = g.full(c), tail = right ? (res.freed ? { vi: ' Câu sai lúc trước đã mở lại.', en: ' The one you missed is open again.' } : { vi: '', en: '' })
            : res.reopened ? { vi: ' Con được thử lại các câu còn lại.', en: ' You can try the remaining ones again.' } : { vi: ' Con đoán đúng một câu mới rồi quay lại câu này.', en: ' Get a new one right, then come back to this one.' };
          st.note = { vi: (right ? 'Đúng. ' : 'Chưa đúng. ') + f.vi + tail.vi, en: (right ? 'Right. ' : 'Not yet. ') + f.en + tail.en };
          if (g.done(b)) ctx.done(g.task);
        }),
        msg]);
      wrap.appendChild(panel);
      var was = '';
      redraw.push(function () {
        panel.hidden = mode !== key;
        var c = now();
        pic.innerHTML = g.draw(c, st.seen === c.id);
        if (was !== c.id) { clear(ask).appendChild(bi(g.ask(c))); was = c.id; }
        clear(msg).appendChild(bi(st.note || { vi: 'Đoán trước, rồi mới thấy kết quả. Đã đúng ' + b.count() + ' câu.', en: 'Guess first, then see the result. Right so far: ' + b.count() + '.' }));
      });
    });
    function render() { redraw.forEach(function (f) { f(); }); }
    render();
  }

  widget.model = { isMetal: isMetal, ELEMENTS: ELEMENTS, marks: marks, SAMPLES: SAMPLES, PAIRS: PAIRS, OUTER: OUTER, NEED: NEED, lampDone: lampDone, moveLabel: moveLabel };
  KL.registerWidget('c9-nonmetals/element-sorter', widget);
})(typeof window !== 'undefined' ? window : globalThis);
