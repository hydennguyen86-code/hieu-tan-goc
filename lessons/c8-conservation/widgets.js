/* c8-conservation/balance-eq: guess first, then see. Game 1: which pan sinks? Game 2: is this equation written well? Game 3: which coefficient is missing?
 * Only the first guess of each case counts. When all three tasks are done the old balancing tool opens as a free workbench. */
(function (root) {
  'use strict';
  var KL = root.KL;

  var EQUATIONS = [
    {
      id: 'h2-o2',
      title: { vi: 'H₂ + O₂ → H₂O', en: 'H₂ + O₂ → H₂O' },
      left: [
        { f: 'H₂', atoms: { H: 2 } },
        { f: 'O₂', atoms: { O: 2 } }
      ],
      right: [
        { f: 'H₂O', atoms: { H: 2, O: 1 } }
      ],
      elements: ['H', 'O']
    },
    {
      id: 'al-o2',
      title: { vi: 'Al + O₂ → Al₂O₃', en: 'Al + O₂ → Al₂O₃' },
      left: [
        { f: 'Al', atoms: { Al: 1 } },
        { f: 'O₂', atoms: { O: 2 } }
      ],
      right: [
        { f: 'Al₂O₃', atoms: { Al: 2, O: 3 } }
      ],
      elements: ['Al', 'O']
    },
    {
      id: 'fe-o2',
      title: { vi: 'Fe + O₂ → Fe₃O₄', en: 'Fe + O₂ → Fe₃O₄' },
      left: [
        { f: 'Fe', atoms: { Fe: 1 } },
        { f: 'O₂', atoms: { O: 2 } }
      ],
      right: [
        { f: 'Fe₃O₄', atoms: { Fe: 3, O: 4 } }
      ],
      elements: ['Fe', 'O']
    }
  ];

  /* Same atom colours as the other grade 8 chemistry lessons: H white with a dark outline, O red; Al light grey, Fe orange-brown */
  var ATOM_STYLE = {
    H:  { fill: '#f8fafc', stroke: '#475569', r: 6.5 },
    O:  { fill: '#fecaca', stroke: '#dc2626', r: 8 },
    Al: { fill: '#e2e8f0', stroke: '#64748b', r: 8 },
    Fe: { fill: '#fdba74', stroke: '#9a3412', r: 8 }
  };
  var AMU = { H: 1, O: 16, Al: 27, Fe: 56 };
  var MAX_COEFF = 6;
  var NEED = 4;

  function getEq(id) {
    return EQUATIONS.find(function (e) { return e.id === id; }) || EQUATIONS[0];
  }

  function count(side, coeffs) {
    var totals = {};
    side.forEach(function (term, i) {
      var c = Number(coeffs[i]) || 0;
      Object.keys(term.atoms).forEach(function (el) {
        totals[el] = (totals[el] || 0) + term.atoms[el] * c;
      });
    });
    return totals;
  }

  /** Mass of one side in amu from its atom counts: the balance compares masses, not numbers of atoms. */
  function massOf(counts) {
    return Object.keys(counts).reduce(function (sum, sym) { return sum + AMU[sym] * counts[sym]; }, 0);
  }

  /** Largest number that divides all the coefficients. */
  function commonFactor(coeffs) {
    return coeffs.reduce(function gcd(a, b) { return b ? gcd(b, a % b) : a; });
  }

  function isBalanced(eqId, coeffs) {
    var eq = getEq(eqId);
    var totalTerms = eq.left.length + eq.right.length;
    if (!Array.isArray(coeffs) || coeffs.length !== totalTerms) return false;
    for (var i = 0; i < coeffs.length; i++) {
      var v = Number(coeffs[i]);
      if (!Number.isInteger(v) || v < 1) return false;
    }
    var L = count(eq.left, coeffs.slice(0, eq.left.length));
    var R = count(eq.right, coeffs.slice(eq.left.length));
    return eq.elements.every(function (el) { return (L[el] || 0) === (R[el] || 0) && (L[el] || 0) > 0; });
  }

  function massAfter(massesBefore) {
    var sum = 0;
    (massesBefore || []).forEach(function (m) { sum += Number(m) || 0; });
    return Math.round(sum * 100) / 100;
  }

  function tasksDone(state) {
    var out = {};
    if (state.solved && state.solved['h2-o2']) out['t-h2o'] = true;
    if (state.solved && state.solved['al-o2']) out['t-al2o3'] = true;
    if (state.solved && state.solved['fe-o2']) out['t-fe3o4'] = true;
    return out;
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

  /* ---------- game 1: molecules on two pans, coefficients k of H₂, O₂, H₂O ---------- */
  var SINK = {
    left: { vi: 'Đĩa trái chìm', en: 'The left pan sinks' },
    level: { vi: 'Hai đĩa ngang nhau', en: 'The pans stay level' },
    right: { vi: 'Đĩa phải chìm', en: 'The right pan sinks' }
  };
  var PANS = [
    { id: 'p111', k: [1, 1, 1], result: 'left', order: ['right', 'left', 'level'], why: { vi: 'Đĩa trái có 2 O, đĩa phải chỉ có 1 O.', en: 'The left pan has 2 O, the right pan only 1 O.' } },
    { id: 'p212', k: [2, 1, 2], result: 'level', order: ['level', 'right', 'left'], why: { vi: 'Mỗi đĩa đều có 4 H và 2 O.', en: 'Each pan has 4 H and 2 O.' } },
    { id: 'p112', k: [1, 1, 2], result: 'right', order: ['right', 'level', 'left'], why: { vi: 'Số O bằng nhau, nhưng đĩa phải thừa 2 H.', en: 'The O atoms match, but the right pan has 2 extra H.' } },
    { id: 'p424', k: [4, 2, 4], result: 'level', order: ['left', 'right', 'level'], why: { vi: 'Mỗi đĩa đều có 8 H và 4 O.', en: 'Each pan has 8 H and 4 O.' } },
    { id: 'p413', k: [4, 1, 3], result: 'right', order: ['level', 'left', 'right'], why: { vi: 'Đĩa trái thừa 2 H, đĩa phải thừa 1 O. Một O nặng bằng 16 H.', en: 'The left pan has 2 extra H, the right one 1 extra O. One O has the mass of 16 H.' } },
    { id: 'p222', k: [2, 2, 2], result: 'left', order: ['level', 'left', 'right'], why: { vi: 'Số H bằng nhau, nhưng đĩa trái thừa 2 O.', en: 'The H atoms match, but the left pan has 2 extra O.' } }
  ];

  /* ---------- game 2: a friend's equation for burning aluminium; l and r = atoms on each side ---------- */
  var FORM = {
    good: { vi: 'Đủ nguyên tử, đúng chất', en: 'Atoms match, right substances' },
    count: { vi: 'Số nguyên tử còn lệch', en: 'The atoms do not match' },
    swap: { vi: 'Đã đổi sang chất khác', en: 'It changed a substance' }
  };
  var NOTES = [
    { id: 'n-alo2', eq: 'Al + O₂ → AlO₂', l: { Al: 1, O: 2 }, r: { Al: 1, O: 2 }, bad: 'AlO₂ ≠ Al₂O₃', result: 'swap', order: ['swap', 'count', 'good'], why: { vi: 'Hai vế có khớp, nhưng nhôm cháy tạo Al₂O₃, không phải AlO₂.', en: 'The sides match, but burning aluminium makes Al₂O₃, not AlO₂.' } },
    { id: 'n-432', eq: '4Al + 3O₂ → 2Al₂O₃', l: { Al: 4, O: 6 }, r: { Al: 4, O: 6 }, result: 'good', order: ['count', 'swap', 'good'], why: { vi: 'Mỗi vế có 4 Al và 6 O, công thức giữ nguyên.', en: 'Each side has 4 Al and 6 O, and no formula was touched.' } },
    { id: 'n-422', eq: '4Al + 2O₂ → 2Al₂O₃', l: { Al: 4, O: 4 }, r: { Al: 4, O: 6 }, result: 'count', order: ['good', 'swap', 'count'], why: { vi: 'Al đã đủ, nhưng vế trái có 4 O còn vế phải có 6 O.', en: 'Al matches, but the left has 4 O and the right has 6 O.' } },
    { id: 'n-o3', eq: '2Al + O₃ → Al₂O₃', l: { Al: 2, O: 3 }, r: { Al: 2, O: 3 }, bad: 'O₃ ≠ O₂', result: 'swap', order: ['good', 'swap', 'count'], why: { vi: 'Hai vế có khớp, nhưng O₃ là khí ozone, không phải khí oxygen.', en: 'The sides match, but O₃ is ozone gas, not oxygen gas.' } },
    { id: 'n-232', eq: '2Al + 3O₂ → 2Al₂O₃', l: { Al: 2, O: 6 }, r: { Al: 4, O: 6 }, result: 'count', order: ['swap', 'count', 'good'], why: { vi: 'O đã đủ, nhưng vế trái có 2 Al còn vế phải có 4 Al.', en: 'O matches, but the left has 2 Al and the right has 4 Al.' } },
    { id: 'n-864', eq: '8Al + 6O₂ → 4Al₂O₃', l: { Al: 8, O: 12 }, r: { Al: 8, O: 12 }, result: 'good', order: ['good', 'count', 'swap'], why: { vi: 'Mỗi vế có 8 Al và 12 O. Chia các hệ số cho 2 thì gọn hơn.', en: 'Each side has 8 Al and 12 O. Dividing the coefficients by 2 makes it simpler.' } }
  ];

  /* ---------- game 3: k = coefficients of Fe, O₂, Fe₃O₄; miss = which one is hidden; order = the three numbers offered ---------- */
  var GAPS = [
    { id: 'g-1', k: [3, 2, 1], miss: 1, order: [4, 3, 2], why: { vi: 'Fe₃O₄ có 4 O. Mỗi phân tử O₂ góp 2 O.', en: 'Fe₃O₄ has 4 O. Each O₂ molecule gives 2 O.' } },
    { id: 'g-2', k: [6, 4, 2], miss: 0, order: [2, 6, 3], why: { vi: 'Mỗi Fe₃O₄ có 3 Fe, mà ở đây có 2 phần.', en: 'Each Fe₃O₄ has 3 Fe, and there are 2 of them.' } },
    { id: 'g-3', k: [9, 6, 3], miss: 2, order: [1, 3, 6], why: { vi: 'Vế trái có 9 Fe và 12 O. Mỗi Fe₃O₄ lấy 3 Fe và 4 O.', en: 'The left has 9 Fe and 12 O. Each Fe₃O₄ takes 3 Fe and 4 O.' } },
    { id: 'g-4', k: [12, 8, 4], miss: 1, order: [8, 16, 4], why: { vi: 'Vế phải có 16 O. Mỗi phân tử O₂ góp 2 O.', en: 'The right has 16 O. Each O₂ molecule gives 2 O.' } },
    { id: 'g-5', k: [15, 10, 5], miss: 0, order: [15, 5, 10], why: { vi: 'Mỗi Fe₃O₄ có 3 Fe, mà ở đây có 5 phần.', en: 'Each Fe₃O₄ has 3 Fe, and there are 5 of them.' } },
    { id: 'g-6', k: [18, 12, 6], miss: 2, order: [18, 12, 6], why: { vi: 'Vế trái có 18 Fe và 24 O. Mỗi Fe₃O₄ lấy 3 Fe và 4 O.', en: 'The left has 18 Fe and 24 O. Each Fe₃O₄ takes 3 Fe and 4 O.' } }
  ];
  GAPS.forEach(function (c) { c.result = c.k[c.miss]; });

  function reached(list, ok) { return list.filter(function (c) { return ok[c.id]; }).length >= NEED; }

  /* ---------- pictures as strings ---------- */
  var INK = '#0f172a';
  function word(x, y, s, fill, size) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" fill="' + (fill || INK) + '" font-size="' + (size || 22) + '" font-weight="800">' + s + '</text>'; }
  function ball(sym, x, y, r) { var st = ATOM_STYLE[sym]; return '<circle class="atom-' + sym + '" cx="' + x + '" cy="' + y + '" r="' + (r || st.r) + '" fill="' + st.fill + '" stroke="' + st.stroke + '" stroke-width="1.8"/>'; }
  function times(n, f) { var s = '', i; for (i = 0; i < n; i++) s += f(i); return s; }
  function term(n, f) { return (n === 1 ? '' : n) + f; }

  /** The pans stand still until the guess. */
  function drawPans(c, open) {
    var k = c.k, t = open ? { left: -12, level: 0, right: 12 }[c.result] : 0, yl = 142 - t, yr = 142 + t, L = count(EQUATIONS[0].left, k), R = count(EQUATIONS[0].right, k.slice(2));
    var s = '<rect width="400" height="248" rx="16" fill="#e8edf4"/>' + word(100, 34, term(k[0], 'H₂') + ' + ' + term(k[1], 'O₂'), '#1d4ed8') + word(300, 34, term(k[2], 'H₂O'), '#c2410c');
    s += times(k[1], function (i) { var x = 100 + (i - (k[1] - 1) / 2) * 48; return ball('O', x - 8, yl - 44) + ball('O', x + 8, yl - 44); });
    s += times(k[0], function (i) { var x = 100 + (i - (k[0] - 1) / 2) * 40; return ball('H', x - 6.5, yl - 20) + ball('H', x + 6.5, yl - 20); });
    s += times(k[2], function (i) { var x = 300 + (i - (k[2] - 1) / 2) * 42; return ball('H', x - 11, yr - 17) + ball('H', x + 11, yr - 17) + ball('O', x, yr - 27); });
    s += '<path class="beam" data-l="' + yl + '" data-r="' + yr + '" d="M100,' + (yl + 14) + ' L300,' + (yr + 14) + '" stroke="#475569" stroke-width="5" stroke-linecap="round"/>';
    s += '<path d="M12,' + yl + ' H182 M100,' + yl + ' V' + (yl + 14) + '" stroke="#2563eb" stroke-width="5" stroke-linecap="round"/><path d="M218,' + yr + ' H388 M300,' + yr + ' V' + (yr + 14) + '" stroke="#ea580c" stroke-width="5" stroke-linecap="round"/>';
    s += '<path d="M200,158 L182,190 H218 Z" fill="#64748b"/>';
    return s + (open ? word(100, 228, L.H + ' H, ' + L.O + ' O', '#1d4ed8') + word(300, 228, R.H + ' H, ' + R.O + ' O', '#c2410c') : word(200, 228, '?', INK, 30));
  }
  function cluster(sym, n, x, y) { return times(n > 8 ? 7 : n, function (i) { return ball(sym, x + (i % 4) * 18, y + Math.floor(i / 4) * 18); }) + (n > 8 ? word(x + 58, y + 25, '…', '#334155', 21) : ''); }
  /** One row for each element, left and right box; null = not known yet. */
  function rows(els, l, r) {
    return els.map(function (sym, i) {
      var y = 66 + i * 56, a = l[sym], b = r[sym], both = a !== null && b !== null;
      function box(x, n, fill, stroke, ink) { return '<rect x="' + x + '" y="' + y + '" width="176" height="48" rx="8" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.5"/>' + (n === null ? '' : cluster(sym, n, x + 11, y + 15)) + word(x + 126, y + 32, sym + ': ' + (n === null ? '?' : n), ink, 21); }
      return box(8, a, '#eff6ff', '#3b82f6', '#1d4ed8') + box(216, b, '#fff7ed', '#f97316', '#c2410c') + (both ? word(200, y + 33, a === b ? '=' : '≠', a === b ? '#15803d' : '#dc2626', 24) : '');
    }).join('');
  }
  function board(eq, body, fill, stroke) { return '<rect width="400" height="222" rx="16" fill="#e8edf4"/><rect x="20" y="10" width="360" height="44" rx="12" fill="' + (fill || '#ffffff') + '" stroke="' + (stroke || '#94a3b8') + '" stroke-width="2.5"/>' + word(200, 40, eq, INK, 23) + body; }
  function drawNote(c, open) {
    var none = { Al: null, O: null };
    if (!open) return board(c.eq, rows(['Al', 'O'], none, none));
    return board(c.eq, rows(['Al', 'O'], c.l, c.r) + (c.bad ? word(200, 206, c.bad, '#b91c1c', 23) : ''), c.result === 'good' ? '#dcfce7' : '#fee2e2', c.result === 'good' ? '#15803d' : '#b91c1c');
  }
  function gapEq(c, open) {
    var t = c.k.map(function (n, i) { return i === c.miss && !open ? '?' + ['Fe', 'O₂', 'Fe₃O₄'][i] : term(n, ['Fe', 'O₂', 'Fe₃O₄'][i]); });
    return t[0] + ' + ' + t[1] + ' → ' + t[2];
  }
  function drawGap(c, open) {
    function hide(i, n) { return i === c.miss && !open ? null : n; }
    return board(gapEq(c, open), rows(['Fe', 'O'], { Fe: hide(0, c.k[0]), O: hide(1, 2 * c.k[1]) }, { Fe: hide(2, 3 * c.k[2]), O: hide(2, 4 * c.k[2]) }), open ? '#dcfce7' : '', open ? '#15803d' : '');
  }

  function same(v) { return { vi: String(v), en: String(v) }; }
  var CASES = { vi: 'Con chọn câu', en: 'Pick a case' };
  function byNumber(c, i) { return same(i + 1); }
  var GAMES = {
    pans: { task: 't-h2o', list: PANS, height: 248, tab: { vi: 'Đĩa nào chìm?', en: 'Which pan sinks?' }, draw: drawPans, label: function (c, i) { return SINK[c.order[i]]; }, say: function (c) { return SINK[c.result]; },
      ask: function (c) { var l = term(c.k[0], 'H₂'), o = term(c.k[1], 'O₂'), r = term(c.k[2], 'H₂O'); return { vi: 'Đĩa trái có ' + l + ' và ' + o + ', đĩa phải có ' + r + '. Một nguyên tử O nặng bằng 16 nguyên tử H. Thả cân ra thì sao?', en: 'The left pan holds ' + l + ' and ' + o + ', the right pan ' + r + '. One O atom has the mass of 16 H atoms. What happens when the scale is let go?' }; },
      alt: { vi: 'Cân hai đĩa đang bị giữ, trên đĩa là các phân tử. Đoán xong cân mới chuyển động và hiện số nguyên tử.', en: 'A held balance with molecules on both pans. It moves and shows the atom counts only after the guess.' } },
    notes: { task: 't-al2o3', list: NOTES, height: 222, tab: { vi: 'Soát phương trình', en: 'Check the equation' }, draw: drawNote, label: function (c, i) { return FORM[c.order[i]]; }, say: function (c) { return FORM[c.result]; },
      ask: function (c) { return { vi: 'Nhôm cháy trong khí oxygen O₂ tạo ra Al₂O₃. Bạn con viết ' + c.eq + '. Viết thế có được không?', en: 'Aluminium burns in oxygen gas, O₂, and makes Al₂O₃. Your friend writes ' + c.eq + '. Is that all right?' }; },
      alt: { vi: 'Phương trình bạn viết và ô đếm Al, O ở hai vế. Đoán xong mới hiện số nguyên tử.', en: 'The friend\'s equation with boxes for Al and O on both sides. The counts show only after the guess.' } },
    gaps: { task: 't-fe3o4', list: GAPS, height: 222, tab: { vi: 'Số còn thiếu', en: 'Missing number' }, draw: drawGap, label: function (c, i) { return same(c.order[i]); }, say: function (c) { return same(gapEq(c, true)); },
      ask: function (c) { return { vi: 'Sắt cháy trong khí oxygen: ' + gapEq(c, false) + '. Dấu ? là số mấy thì hai vế đủ nguyên tử như nhau?', en: 'Iron burns in oxygen: ' + gapEq(c, false) + '. Which number in place of ? gives both sides the same atoms?' }; },
      alt: { vi: 'Phương trình thiếu một hệ số và các quả cầu Fe, O đếm được. Đoán xong mới hiện đủ.', en: 'An equation with one coefficient missing and the Fe and O balls that can be counted. The rest shows after the guess.' } }
  };

  function balanceEq(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg;
    KL.ui.addStyle('c8-conservation-w', '.c8cvw .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8cvw .wk-seg{flex-wrap:wrap}.c8cvw .wk-seg button,.c8cvw .wk-controls button{min-height:46px;min-width:48px}.c8cvw .wk-group{margin-top:.6rem}');
    var wrap = h('div.c8cvw'), redraw = [], mode = 'pans', won = {}, bench = h('div', { 'data-role': 'panel-bench' }), KEYS = Object.keys(GAMES);
    host.appendChild(wrap);
    function free() { return KEYS.every(function (k) { return won[k]; }); }

    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v);
          b.el.hidden = !!o.hidden;
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== o.label.vi) { clear(b.el).appendChild(bi(o.label)); b.was = o.label.vi; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))]);
    }

    wrap.appendChild(seg('mode', { vi: 'Con chơi trò nào?', en: 'Which game?' }, KEYS.concat('bench'), function (v) {
      return { pressed: mode === v, hidden: v === 'bench' && !free(), label: v === 'bench' ? { vi: 'Bàn thử tự do', en: 'Free workbench' } : GAMES[v].tab };
    }, function (v) { mode = v; }));

    KEYS.forEach(function (key) {
      var g = GAMES[key], st = { at: 0, pick: null, seen: null, note: null }, b = marks(g.list.map(function (c) { return c.id; }));
      function now() { return g.list[st.at]; }
      function full(c) { return { vi: g.say(c).vi + '. ' + c.why.vi, en: g.say(c).en + '. ' + c.why.en }; }
      var WAIT = { vi: 'Câu này đang để sau. Con đoán đúng một câu mới đã.', en: 'This one is waiting. Get a new one right first.' };
      var pic = S.create(400, g.height, { alt: g.alt });
      pic.setAttribute('data-role', 'picture');
      var ask = h('div.wk-readout', { 'data-role': 'ask-' + key }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg-' + key });
      var panel = h('div', { 'data-role': 'panel-' + key }, [
        seg(key + '-case', CASES, g.list.map(function (_, i) { return i; }), function (i) {
          var c = g.list[i], m = b.ok[c.id] ? 'ok' : b.lock[c.id] ? 'lock' : '', t = m === 'ok' ? ' ✓' : m ? ' ✗' : '';
          return { pressed: st.at === i, mark: m, label: same(byNumber(c, i).vi + t) };
        }, function (i) {
          st.at = i; st.pick = null; st.note = null; st.seen = null;
          if (b.ok[now().id]) { st.seen = now().id; st.note = full(now()); }
          if (b.lock[now().id]) st.note = WAIT;
        }),
        ask, pic,
        seg(key + '-pick', { vi: 'Con đoán', en: 'Your guess' }, [0, 1, 2], function (i) { return { pressed: st.pick === i, label: g.label(now(), i) }; }, function (i) {
          var c = now(), right = c.order[i] === c.result, res, f = full(c), tail;
          if (b.lock[c.id]) { st.note = WAIT; return; }
          if (b.ok[c.id]) { st.note = { vi: 'Câu này con đã đoán đúng. Con chọn câu khác nhé.', en: 'You already have this one. Pick another.' }; return; }
          res = b.guess(c.id, right); st.pick = i; st.seen = c.id;
          tail = right ? (res.freed ? { vi: ' Câu sai lúc trước đã mở lại.', en: ' The one you missed is open again.' } : { vi: '', en: '' })
            : res.reopened ? { vi: ' Con được thử lại các câu còn lại.', en: ' You can try the remaining ones again.' } : { vi: ' Con đoán đúng một câu mới rồi quay lại câu này.', en: ' Get a new one right, then come back to this one.' };
          if (reached(g.list, b.ok) && !won[key]) {
            won[key] = true; ctx.done(g.task);
            if (free()) tail = { vi: tail.vi + ' Bàn thử tự do đã mở ở phía trên.', en: tail.en + ' The free workbench is now open above.' };
          }
          st.note = { vi: (right ? 'Đúng. ' : 'Chưa đúng. ') + f.vi + tail.vi, en: (right ? 'Right. ' : 'Not yet. ') + f.en + tail.en };
        }),
        msg]);
      wrap.appendChild(panel);
      var was = '';
      redraw.push(function () {
        var c = now();
        panel.hidden = mode !== key;
        pic.innerHTML = g.draw(c, st.seen === c.id);
        if (was !== c.id) { clear(ask).appendChild(bi(g.ask(c))); was = c.id; }
        clear(msg).appendChild(bi(st.note || { vi: 'Đoán trước, rồi mới thấy kết quả. Đã đúng ' + b.count() + ' câu.', en: 'Guess first, then see the result. Right so far: ' + b.count() + '.' }));
      });
    });
    wrap.appendChild(bench);
    workbench(bench);
    redraw.push(function () { bench.hidden = mode !== 'bench'; });
    function render() { redraw.forEach(function (f) { f(); }); }
    render();
    return { destroy: function () {} };
  }

  /** The balancing tool: + and - change the coefficients, the balance follows. No task depends on it. */
  function workbench(host) {
    var h = KL.ui.h, bi = KL.ui.bi, svg = KL.svg, el = svg.el;
    var state = {
      eqId: 'h2-o2',
      coeffs: [1, 1, 1]
    };

    var board = svg.create(400, 290, {
      alt: {
        vi: 'Phương trình đang chỉnh, số nguyên tử từng nguyên tố ở hai vế và một cái cân chìm về vế có khối lượng lớn hơn',
        en: 'The equation being adjusted, the atoms of each element on both sides, and a balance that tips towards the side with more mass'
      }
    });
    board.setAttribute('data-role', 'picture');
    var eqSeg = h('div.wk-seg', { role: 'group', 'data-role': 'equation' });
    var eqBtns = {};
    var coeffBar = h('div.wk-controls');
    var terms = [];   // the - / + buttons and the label of each formula, made once for each equation
    var readout = h('p.wk-readout', { 'aria-live': 'polite' });
    var note = h('p.wk-msg', { 'aria-live': 'polite' });

    function fmtCoeff(c) { return c === 1 ? '' : String(c); }

    function updateEqButtons() {
      EQUATIONS.forEach(function (eq) {
        if (eqBtns[eq.id]) {
          eqBtns[eq.id].setAttribute('aria-pressed', eq.id === state.eqId ? 'true' : 'false');
        }
      });
    }

    /** Two short rows of balls. More than 8: seven balls and "…"; the number beside them is always the full count. */
    function drawAtomCluster(sym, n, x0, y0) {
      var st = ATOM_STYLE[sym], show = n > 8 ? 7 : n;
      for (var i = 0; i < show; i++) {
        board.appendChild(el('circle', { class: 'atom-' + sym, cx: x0 + (i % 4) * 18, cy: y0 + Math.floor(i / 4) * 18, r: st.r, fill: st.fill, stroke: st.stroke, 'stroke-width': 1.8 }));
      }
      if (n > 8) board.appendChild(el('text', { x: x0 + 58, y: y0 + 25, 'text-anchor': 'middle', fill: '#334155', 'font-size': 21, 'font-weight': 800 }, ['…']));
    }

    function setCoeff(i, step) {
      var next = state.coeffs[i] + step;
      if (next < 1 || next > MAX_COEFF) return;
      state.coeffs[i] = next;
      draw();
    }

    function buildControls() {
      var eq = getEq(state.eqId);
      KL.ui.clear(coeffBar);
      terms = eq.left.concat(eq.right).map(function (term, i) {
        var label = h('span.wk-label');
        var minus = h('button.wk-btn', { type: 'button', 'data-term': term.f, 'data-op': 'minus', 'aria-label': 'Giảm hệ số ' + term.f + ' / Decrease the coefficient of ' + term.f, onclick: function () { setCoeff(i, -1); } }, ['−']);
        var plus = h('button.wk-btn', { type: 'button', 'data-term': term.f, 'data-op': 'plus', 'aria-label': 'Tăng hệ số ' + term.f + ' / Increase the coefficient of ' + term.f, onclick: function () { setCoeff(i, 1); } }, ['+']);
        /* one group for each formula, so its two buttons never end up on different lines */
        coeffBar.appendChild(h('span', { style: 'display:inline-flex;align-items:center;gap:.4rem' }, [label, minus, plus]));
        return { f: term.f, label: label, minus: minus, plus: plus };
      });
    }

    function draw() {
      var eq = getEq(state.eqId);
      var bal = isBalanced(state.eqId, state.coeffs);
      var L = count(eq.left, state.coeffs.slice(0, eq.left.length));
      var R = count(eq.right, state.coeffs.slice(eq.left.length));

      var eqStr = fmtCoeff(state.coeffs[0]) + eq.left[0].f + ' + ' + fmtCoeff(state.coeffs[1]) + eq.left[1].f +
        (bal ? ' → ' : ' ⇢ ') + fmtCoeff(state.coeffs[2]) + eq.right[0].f;

      /* The heavier side goes down */
      var mL = massOf(L), mR = massOf(R);
      var tilt = mL > mR ? -7 : (mL < mR ? 7 : 0);

      KL.ui.clear(board);
      board.appendChild(el('rect', { width: 400, height: 290, rx: 14, fill: '#f8fafc' }));

      /* Equation header */
      board.appendChild(el('rect', {
        x: 20, y: 10, width: 360, height: 44, rx: 12,
        fill: bal ? '#dcfce7' : '#fff', stroke: bal ? '#15803d' : '#94a3b8', 'stroke-width': 2.5
      }));
      board.appendChild(el('text', {
        x: 200, y: 40, 'text-anchor': 'middle', fill: bal ? '#15803d' : '#1e293b', 'font-size': 23, 'font-weight': 800
      }, [eqStr]));

      /* Atom count comparison rows with colored atom beads */
      eq.elements.forEach(function (sym, idx) {
        var y = 62 + idx * 54;
        var lVal = L[sym] || 0, rVal = R[sym] || 0;
        var eqOk = lVal === rVal;
        board.appendChild(el('rect', { x: 8, y: y, width: 176, height: 48, rx: 8, fill: '#eff6ff', stroke: '#3b82f6', 'stroke-width': 1.5 }));
        drawAtomCluster(sym, lVal, 19, y + 15);
        board.appendChild(el('text', { x: 134, y: y + 32, 'text-anchor': 'middle', fill: '#1d4ed8', 'font-size': 21, 'font-weight': 800 }, [sym + ': ' + lVal]));

        board.appendChild(el('text', { x: 200, y: y + 33, 'text-anchor': 'middle', fill: eqOk ? '#15803d' : '#dc2626', 'font-size': 24, 'font-weight': 800 }, [eqOk ? '=' : '≠']));

        board.appendChild(el('rect', { x: 216, y: y, width: 176, height: 48, rx: 8, fill: '#fff7ed', stroke: '#f97316', 'stroke-width': 1.5 }));
        drawAtomCluster(sym, rVal, 227, y + 15);
        board.appendChild(el('text', { x: 342, y: y + 32, 'text-anchor': 'middle', fill: '#c2410c', 'font-size': 21, 'font-weight': 800 }, [sym + ': ' + rVal]));
      });

      /* Balance with two pans: the beam turns around the top of the stand */
      board.appendChild(el('polygon', { points: '190,226 210,226 200,204', fill: '#64748b' }));
      board.appendChild(el('rect', { x: 170, y: 226, width: 60, height: 7, rx: 3, fill: '#475569' }));
      board.appendChild(el('line', {
        class: 'beam', x1: 80, y1: 204 - tilt, x2: 320, y2: 204 + tilt,
        stroke: bal ? '#15803d' : '#b45309', 'stroke-width': 4, 'stroke-linecap': 'round'
      }));
      [[80, 204 - tilt, '#3b82f6'], [320, 204 + tilt, '#f97316']].forEach(function (p) {
        board.appendChild(el('path', { class: 'pan', d: 'M' + (p[0] - 46) + ',' + (p[1] - 10) + ' Q' + p[0] + ',' + (p[1] + 14) + ' ' + (p[0] + 46) + ',' + (p[1] - 10) + ' Z', fill: '#e2e8f0', stroke: p[2], 'stroke-width': 2 }));
      });
      board.appendChild(el('circle', { cx: 200, cy: 204, r: 4, fill: '#1e293b' }));

      board.appendChild(svg.biText(200, 256,
        bal ? { vi: 'Hai vế đã cân bằng!', en: 'Balanced on both sides!' } : (tilt < 0 ? { vi: 'Khối lượng vế trái lớn hơn', en: 'The left side has more mass' } : { vi: 'Khối lượng vế phải lớn hơn', en: 'The right side has more mass' }),
        { size: 23, weight: 800, fill: bal ? '#15803d' : '#b45309' }
      ));

      /* Coefficient controls: only the numbers change, the buttons stay */
      terms.forEach(function (t, i) {
        t.label.textContent = t.f + ': ' + state.coeffs[i];
        t.minus.setAttribute('aria-disabled', state.coeffs[i] <= 1 ? 'true' : 'false');
        t.plus.setAttribute('aria-disabled', state.coeffs[i] >= MAX_COEFF ? 'true' : 'false');
      });

      updateEqButtons();

      var k = commonFactor(state.coeffs);
      KL.ui.clear(readout);
      readout.appendChild(bi(!bal ? {
        vi: 'Số nguyên tử hai vế chưa bằng nhau. Hãy tăng hoặc giảm hệ số trước mỗi công thức.',
        en: 'The atom counts do not match yet. Adjust the coefficients in front of each formula.'
      } : k > 1 ? {
        vi: 'Hai vế đã bằng nhau. Con chia các hệ số cho ' + k + ' để được phương trình gọn nhất.',
        en: 'Both sides match. Divide the coefficients by ' + k + ' to get the simplest equation.'
      } : {
        vi: 'Chuẩn xác! Phương trình cân bằng: ' + eqStr + ' (tỉ lệ mol ' + state.coeffs.join(' : ') + ').',
        en: 'Balanced! Equation: ' + eqStr + ' (mole ratio ' + state.coeffs.join(' : ') + ').'
      }));

      KL.ui.clear(note);
      note.appendChild(bi({
        vi: 'Quy tắc vàng: chỉ thay đổi hệ số đứng trước, tuyệt đối không sửa chỉ số nhỏ trong công thức.',
        en: 'Golden rule: only change coefficients in front, never edit subscripts inside a formula.'
      }));
    }

    EQUATIONS.forEach(function (eq) {
      var btn = h('button.wk-btn', {
        type: 'button',
        'data-value': eq.id,
        'aria-pressed': eq.id === state.eqId ? 'true' : 'false',
        onclick: function () {
          if (state.eqId === eq.id) return;
          state.eqId = eq.id;
          state.coeffs = [1, 1, 1];
          buildControls();
          draw();
        }
      }, [bi(eq.title)]);
      eqBtns[eq.id] = btn;
      eqSeg.appendChild(btn);
    });

    host.appendChild(board);
    host.appendChild(eqSeg);
    host.appendChild(coeffBar);
    host.appendChild(readout);
    host.appendChild(note);
    buildControls();
    draw();
  }

  balanceEq.model = {
    EQUATIONS: EQUATIONS,
    count: count,
    massOf: massOf,
    commonFactor: commonFactor,
    isBalanced: isBalanced,
    massAfter: massAfter,
    tasksDone: tasksDone,
    marks: marks, NEED: NEED, reached: reached, PANS: PANS, NOTES: NOTES, GAPS: GAPS
  };

  KL.registerWidget('c8-conservation/balance-eq', balanceEq);
})(typeof window === 'undefined' ? globalThis : window);
