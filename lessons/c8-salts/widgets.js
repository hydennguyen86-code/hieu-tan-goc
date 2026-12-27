/* [Gemini] c8-salts/salt-builder. Bản 3: ba trò đoán trước rồi mới thấy kết quả (lập công thức, tra tính tan, trộn hai dung dịch).
 * Chỉ tính lần đoán đầu của mỗi câu. Tính tan theo Bảng 11.3, SGK KHTN 8 (tr. 49), đối chiếu lại với trang sách ngày 26/12/2026. */
(function (root) {
  'use strict';
  var KL = root.KL, NEED = 4;

  var CATIONS = [
    { id: 'Na',  sym: 'Na',  ion: 'Na⁺',  val: 1, nameVi: 'Sodium',     nameEn: 'Sodium' },
    { id: 'Ag',  sym: 'Ag',  ion: 'Ag⁺',  val: 1, nameVi: 'Silver',     nameEn: 'Silver' },
    { id: 'Ca',  sym: 'Ca',  ion: 'Ca²⁺', val: 2, nameVi: 'Calcium',    nameEn: 'Calcium' },
    { id: 'Ba',  sym: 'Ba',  ion: 'Ba²⁺', val: 2, nameVi: 'Barium',     nameEn: 'Barium' },
    { id: 'Cu',  sym: 'Cu',  ion: 'Cu²⁺', val: 2, nameVi: 'Copper(II)', nameEn: 'Copper(II)' },
    { id: 'Fe2', sym: 'Fe',  ion: 'Fe²⁺', val: 2, nameVi: 'Iron(II)',   nameEn: 'Iron(II)' },
    { id: 'Al',  sym: 'Al',  ion: 'Al³⁺', val: 3, nameVi: 'Aluminium',  nameEn: 'Aluminium' },
    { id: 'K',   sym: 'K',   ion: 'K⁺',   val: 1, nameVi: 'Potassium',  nameEn: 'Potassium' },
    { id: 'Mg',  sym: 'Mg',  ion: 'Mg²⁺', val: 2, nameVi: 'Magnesium',  nameEn: 'Magnesium' },
    { id: 'Zn',  sym: 'Zn',  ion: 'Zn²⁺', val: 2, nameVi: 'Zinc',       nameEn: 'Zinc' },
    { id: 'Fe3', sym: 'Fe',  ion: 'Fe³⁺', val: 3, nameVi: 'Iron(III)',  nameEn: 'Iron(III)' }
  ];

  var ANIONS = [
    { id: 'Cl',  sym: 'Cl',  rad: '−Cl',  ion: 'Cl⁻',   val: 1, multi: false, nameVi: 'chloride',  nameEn: 'chloride' },
    { id: 'NO3', sym: 'NO₃', rad: '−NO₃', ion: 'NO₃⁻',  val: 1, multi: true,  nameVi: 'nitrate',   nameEn: 'nitrate' },
    { id: 'SO4', sym: 'SO₄', rad: '=SO₄', ion: 'SO₄²⁻', val: 2, multi: true,  nameVi: 'sulfate',   nameEn: 'sulfate' },
    { id: 'CO3', sym: 'CO₃', rad: '=CO₃', ion: 'CO₃²⁻', val: 2, multi: true,  nameVi: 'carbonate', nameEn: 'carbonate' },
    { id: 'PO4', sym: 'PO₄', rad: '≡PO₄', ion: 'PO₄³⁻', val: 3, multi: true,  nameVi: 'phosphate', nameEn: 'phosphate' }
  ];

  var SOLUBILITY = {
    Cl:  { Na: 't', Ag: 'k', Ca: 't', Ba: 't', Cu: 't', Fe2: 't', Al: 't', K: 't', Mg: 't', Zn: 't', Fe3: 't' },
    NO3: { Na: 't', Ag: 't', Ca: 't', Ba: 't', Cu: 't', Fe2: 't', Al: 't', K: 't', Mg: 't', Zn: 't', Fe3: 't' },
    SO4: { Na: 't', Ag: 'i', Ca: 'i', Ba: 'k', Cu: 't', Fe2: 't', Al: 't', K: 't', Mg: 't', Zn: 't', Fe3: 't' },
    CO3: { Na: 't', Ag: 'k', Ca: 'k', Ba: 'k', Cu: '-', Fe2: 'k', Al: '-', K: 't', Mg: 'k', Zn: 'k', Fe3: '-' },
    PO4: { Na: 't', Ag: 'k', Ca: 'k', Ba: 'k', Cu: 'k', Fe2: 'k', Al: 'k', K: 't', Mg: 'k', Zn: 'k', Fe3: 'k' }
  };
  var SHOWN = ['K', 'Na', 'Ag', 'Mg', 'Ca', 'Ba', 'Zn', 'Cu', 'Fe2'];   // columns of the table on screen

  var SUB = { 1: '', 2: '₂', 3: '₃' }, ROMAN = { 1: 'I', 2: 'II', 3: 'III' };
  function q(v, e) { return { vi: v, en: e }; }
  function gcd(a, b) { return b === 0 ? a : gcd(b, a % b); }
  function findById(list, id) { return list.filter(function (x) { return x.id === id; })[0] || list[0]; }
  /** How many of each ion make the charges equal, in lowest terms. */
  function counts(catId, anId) {
    var c = findById(CATIONS, catId).val, a = findById(ANIONS, anId).val, g = gcd(c, a);
    return { cat: a / g, an: c / g };
  }
  function formula(catId, anId) {
    var c = findById(CATIONS, catId), a = findById(ANIONS, anId), n = counts(catId, anId);
    return c.sym + SUB[n.cat] + (a.multi && n.an > 1 ? '(' + a.sym + ')' + SUB[n.an] : a.sym + SUB[n.an]);
  }
  function name(catId, anId) {
    var c = findById(CATIONS, catId), a = findById(ANIONS, anId);
    return { vi: c.nameVi + ' ' + a.nameVi, en: c.nameEn + ' ' + a.nameEn };
  }
  function soluble(catId, anId) { return (SOLUBILITY[anId] && SOLUBILITY[anId][catId]) || '-'; }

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

  /* ---------- game 1: which formula? The right one comes from formula(); the other two break the valence rule ---------- */
  var BUILD = [
    { cat: 'Zn', an: 'Cl', order: ['ZnCl₂', 'ZnCl', 'Zn₂Cl'] },
    { cat: 'Na', an: 'CO3', order: ['NaCO₃', 'Na(CO₃)₂', 'Na₂CO₃'] },
    { cat: 'Fe3', an: 'NO3', order: ['FeNO₃', 'Fe₃NO₃', 'Fe(NO₃)₃'] },
    { cat: 'Ca', an: 'PO4', order: ['CaPO₄', 'Ca₃(PO₄)₂', 'Ca₂(PO₄)₃'] },
    { cat: 'Cu', an: 'SO4', order: ['Cu₂SO₄', 'CuSO₄', 'Cu(SO₄)₂'] },
    { cat: 'K', an: 'PO4', order: ['K₃PO₄', 'KPO₄', 'K(PO₄)₃'] }
  ];
  BUILD.forEach(function (c) {
    var m = findById(CATIONS, c.cat), a = findById(ANIONS, c.an), n = counts(c.cat, c.an), low = name(c.cat, c.an).en.toLowerCase().replace(/\(i+\)/, function (r) { return r.toUpperCase(); }), v = ROMAN[m.val], w = ROMAN[a.val];
    c.id = c.cat + c.an; c.name = name(c.cat, c.an); c.result = formula(c.cat, c.an);
    c.say = q('Kim loại ' + m.sym + ' có hoá trị ' + v + ', gốc ' + a.nameVi + ' ' + a.rad + ' có hoá trị ' + w + '. Muối ' + low + ' có công thức nào?', 'The metal ' + m.sym + ' has valence ' + v + ' and the ' + a.nameEn + ' radical ' + a.rad + ' has valence ' + w + '. What is the formula of ' + low + '?');
    c.why = q('Công thức là ' + c.result + ', vì ' + n.cat + ' × ' + v + ' = ' + n.an + ' × ' + w + '. Hai hàng ion dài bằng nhau.', 'The formula is ' + c.result + ', because ' + n.cat + ' × ' + v + ' = ' + n.an + ' × ' + w + '. The two rows of ions are equally long.');
  });

  /* ---------- game 2: which of three salts dissolves / does not? order = [cation, radical] ---------- */
  var DISSOLVE = [
    { id: 'calcium', name: q('Muối calcium', 'Calcium salts'), want: 't', order: [['Ca', 'CO3'], ['Ca', 'Cl'], ['Ca', 'PO4']] },
    { id: 'barium', name: q('Muối barium', 'Barium salts'), want: 'k', order: [['Ba', 'SO4'], ['Ba', 'NO3'], ['Ba', 'Cl']] },
    { id: 'carbonate', name: q('Muối carbonate', 'Carbonates'), want: 't', order: [['Na', 'CO3'], ['Fe2', 'CO3'], ['Zn', 'CO3']] },
    { id: 'phosphate', name: q('Muối phosphate', 'Phosphates'), want: 't', order: [['Mg', 'PO4'], ['Fe2', 'PO4'], ['K', 'PO4']] },
    { id: 'sulfate', name: q('Muối sulfate', 'Sulfates'), want: 't', order: [['Ba', 'SO4'], ['Ag', 'SO4'], ['Cu', 'SO4']] },
    { id: 'copper', name: q('Muối copper(II)', 'Copper(II) salts'), want: 'k', order: [['Cu', 'Cl'], ['Cu', 'PO4'], ['Cu', 'SO4']] }
  ];
  DISSOLVE.forEach(function (c) {
    c.salts = c.order.map(function (p) { return { f: formula(p[0], p[1]), name: name(p[0], p[1]), code: soluble(p[0], p[1]), cat: p[0] }; });
    c.order = c.salts.map(function (s) { return s.f; });
    c.result = c.salts.filter(function (s) { return s.code === c.want; })[0].f;
    c.say = c.want === 't' ? q('Khuấy mỗi muối một thìa nhỏ vào một cốc nước. Con tra bảng rồi đoán xem muối nào tan hết.', 'Stir a small spoonful of each salt into its own glass of water. Use the table to predict which one dissolves completely.')
      : q('Khuấy mỗi muối một thìa nhỏ vào một cốc nước. Con tra bảng rồi đoán xem muối nào không tan.', 'Stir a small spoonful of each salt into its own glass of water. Use the table to predict which one does not dissolve.');
    c.why = q('Trong bảng, ' + c.salts.map(function (s) { return s.f + ' ghi ' + s.code; }).join(', ') + '.', 'In the table, ' + c.salts.map(function (s) { return s.f + ' has ' + s.code; }).join(', ') + '.');
  });

  /* ---------- game 3: two solutions are mixed. swap = what changing partners would give; sign = what leaves the solution ---------- */
  var MIX = [
    { id: 'phosphate', a: 'CaCl₂', b: 'K₃PO₄', order: ['none', 'gas', 'solid'], result: 'solid', sign: 'Ca₃(PO₄)₂↓', swap: q('Ca₃(PO₄)₂ và KCl', 'Ca₃(PO₄)₂ and KCl'),
      why: q('Ca₃(PO₄)₂ ghi k nên tách ra thành chất rắn.', 'Ca₃(PO₄)₂ has k, so it separates as a solid.') },
    { id: 'potash', a: 'K₂CO₃', b: 'HCl', order: ['gas', 'solid', 'none'], result: 'gas', sign: 'CO₂↑', swap: q('KCl và H₂CO₃, mà H₂CO₃ dễ tách thành CO₂ và nước', 'KCl and H₂CO₃, and H₂CO₃ easily splits into CO₂ and water'),
      why: q('CO₂ là chất khí nên thoát ra. K₂CO₃ + 2HCl → 2KCl + CO₂↑ + H₂O.', 'CO₂ is a gas, so it escapes. K₂CO₃ + 2HCl → 2KCl + CO₂↑ + H₂O.') },
    { id: 'zinc', a: 'ZnCl₂', b: 'Na₂SO₄', order: ['none', 'solid', 'gas'], result: 'none', swap: q('ZnSO₄ và NaCl', 'ZnSO₄ and NaCl'),
      why: q('ZnSO₄ và NaCl đều ghi t. Không chất nào rời khỏi dung dịch.', 'ZnSO₄ and NaCl both have t. Nothing leaves the solution.') },
    { id: 'magnesium', a: 'MgSO₄', b: 'HCl', order: ['gas', 'none', 'solid'], result: 'none', swap: q('MgCl₂ và H₂SO₄, acid này tan trong nước', 'MgCl₂ and H₂SO₄, an acid that dissolves in water'),
      why: q('Có acid chưa chắc có khí. Ở đây MgCl₂ và H₂SO₄ đều tan.', 'An acid alone does not mean gas. Here MgCl₂ and H₂SO₄ both dissolve.') },
    { id: 'barium', a: 'BaCl₂', b: 'H₂SO₄', order: ['gas', 'solid', 'none'], result: 'solid', sign: 'BaSO₄↓', swap: q('BaSO₄ và HCl, acid này tan trong nước', 'BaSO₄ and HCl, an acid that dissolves in water'),
      why: q('BaSO₄ ghi k. BaCl₂ + H₂SO₄ → BaSO₄↓ + 2HCl.', 'BaSO₄ has k. BaCl₂ + H₂SO₄ → BaSO₄↓ + 2HCl.') },
    { id: 'soda', a: 'Na₂CO₃', b: 'HNO₃', order: ['none', 'solid', 'gas'], result: 'gas', sign: 'CO₂↑', swap: q('NaNO₃ và H₂CO₃, mà H₂CO₃ dễ tách thành CO₂ và nước', 'NaNO₃ and H₂CO₃, and H₂CO₃ easily splits into CO₂ and water'),
      why: q('NaNO₃ tan, còn CO₂ thoát ra. Na₂CO₃ + 2HNO₃ → 2NaNO₃ + CO₂↑ + H₂O.', 'NaNO₃ dissolves, but CO₂ escapes. Na₂CO₃ + 2HNO₃ → 2NaNO₃ + CO₂↑ + H₂O.') }
  ];
  MIX.forEach(function (c) {
    c.name = q(c.a + ' + ' + c.b, c.a + ' + ' + c.b);
    c.say = q('Thầy cô trộn hai dung dịch loãng ' + c.a + ' và ' + c.b + '. Nếu đổi ion cho nhau thì được ' + c.swap.vi + '. Con đoán xem thấy gì?', 'A teacher mixes dilute solutions of ' + c.a + ' and ' + c.b + '. Swapping ions would give ' + c.swap.en + '. What do you expect to see?');
  });

  /* ---------- pictures ---------- */
  function text(x, y, v, e, size, color) { return KL.svg.t(x, y, v, e, { size: size || 23, weight: 700, fill: color || '#0f172a' }); }
  function back(h) { return '<rect width="400" height="' + h + '" rx="16" fill="#f1f5f9"/>'; }
  function glass(x, top, w, base, water) {
    return '<rect x="' + x + '" y="' + (top + 24) + '" width="' + w + '" height="' + (base - top - 24) + '" fill="' + water + '"/>' +
      '<path d="M' + x + ',' + top + ' V' + base + ' H' + (x + w) + ' V' + top + '" fill="none" stroke="#0284c7" stroke-width="3" stroke-linejoin="round"/>';
  }
  function heapAt(cx, base, rx, ry, fill) { return '<path class="solid" d="M' + (cx - rx) + ',' + (base - 2) + ' Q' + cx + ',' + (base - 2 - 2 * ry) + ' ' + (cx + rx) + ',' + (base - 2) + ' Z" fill="' + (fill || '#ffffff') + '" stroke="#64748b" stroke-width="2"/>'; }
  /** One tile per ion; a tile is as long as its charge, so equal rows mean equal charge. */
  function drawBuild(c, open) {
    var m = findById(CATIONS, c.cat), a = findById(ANIONS, c.an), all = counts(c.cat, c.an), U = all.cat * m.val > 3 ? 56 : 68, n = open ? all : { cat: 1, an: 1 };
    function row(cls, ion, val, count, y, fill, stroke) {
      for (var i = 0, s = ''; i < count; i++) s += '<rect class="' + cls + '" x="' + (32 + i * val * U) + '" y="' + y + '" width="' + (val * U) + '" height="52" rx="8" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>' + text(32 + (i + 0.5) * val * U, y + 34, ion, ion, 21);
      return s;
    }
    return back(224) + row('cat', m.ion, m.val, n.cat, 22, '#dbeafe', '#2563eb') + row('an', a.ion, a.val, n.an, 82, '#dcfce7', '#15803d') +
      text(200, 188, open ? c.result : '?', open ? c.result : '?', 32, open ? '#6d28d9' : '#b45309');
  }
  var CODE = { t: q('Tan hết', 'All gone'), i: q('Ít tan', 'Slightly'), k: q('Không tan', 'Stays solid') };
  function drawDissolve(c, open) {
    return back(240) + c.salts.map(function (s, i) {
      var x = 16 + 130 * i, cx = x + 54, blue = open && s.cat === 'Cu' && s.code === 't';
      return glass(x, 54, 108, 176, blue ? '#7dd3fc' : '#dbeafe') + text(cx, 36, s.f, s.f, 21) +
        (open ? (s.code === 't' ? '' : heapAt(cx, 176, s.code === 'i' ? 34 : 42, s.code === 'i' ? 12 : 20, s.f === 'Cu₃(PO₄)₂' ? '#38bdf8' : '')) + text(cx, 204, CODE[s.code].vi, CODE[s.code].en, 22, s.code === 't' ? '#15803d' : s.code === 'i' ? '#92400e' : '#9f1239')
          : text(cx, 132, '?', '?', 32, '#b45309'));
    }).join('');
  }
  function drawMix(c, open) {
    var s = back(284) + glass(120, 76, 160, 216, '#dbeafe') + text(74, 40, c.a, c.a, 23, '#1d4ed8') + text(326, 40, c.b, c.b, 23, '#15803d') +
      KL.svg.arrow(92, 54, 142, 84, '#1d4ed8', 4) + KL.svg.arrow(308, 54, 258, 84, '#15803d', 4);
    if (!open) return s + text(200, 172, '?', '?', 34, '#b45309');
    if (c.result === 'solid') s += heapAt(200, 216, 70, 26);
    if (c.result === 'gas') s += [[150, 196], [176, 164], [204, 190], [228, 150], [250, 180], [196, 128], [164, 134], [232, 116]].map(function (p) { return '<circle class="bubble" cx="' + p[0] + '" cy="' + p[1] + '" r="7" fill="#ffffff" stroke="#0369a1" stroke-width="2"/>'; }).join('');
    return s + (c.sign ? text(200, 250, c.sign, c.sign, 24, '#9f1239') : text(200, 246, 'Không có gì mới', 'Nothing new', 23, '#475569'));
  }

  function same(s) { return q(s, s); }
  var SEE = { solid: q('Có chất rắn', 'A solid forms'), gas: q('Có khí', 'A gas forms'), none: q('Không có gì mới', 'Nothing new') };
  var GAMES = {
    build: { task: 't-agcl', list: BUILD, draw: drawBuild, height: 224, tab: q('Lập công thức', 'Build the formula'), pickCase: q('Muối nào?', 'Which salt?'),
      label: function (c, k) { return same(k); }, answer: function () { return same(''); },
      alt: q('Hai hàng ion, ô dài theo hoá trị; đoán xong mới hiện đủ số ion và công thức', 'Two rows of ions, each tile as long as its valence; the full rows and the formula show only after the guess') },
    dissolve: { task: 't-baso4', list: DISSOLVE, draw: drawDissolve, height: 240, table: true, tab: q('Tan hay không', 'Does it dissolve?'), pickCase: q('Nhóm muối nào?', 'Which group of salts?'),
      label: function (c, k) { return c.salts.filter(function (s) { return s.f === k; })[0].name; }, answer: function (c) { return q('Đó là ' + c.result + '. ', 'It is ' + c.result + '. '); },
      alt: q('Ba cốc nước có tên ba muối; đoán xong mới hiện muối nào tan', 'Three glasses of water named after three salts; what dissolves shows only after the guess') },
    mix: { task: 't-naco3', list: MIX, draw: drawMix, height: 284, table: true, tab: q('Trộn hai dung dịch', 'Mix two solutions'), pickCase: q('Trộn cặp nào?', 'Which pair?'),
      label: function (c, k) { return SEE[k]; }, answer: function (c) { return q(SEE[c.result].vi + '. ', SEE[c.result].en + '. '); },
      alt: q('Hai dung dịch đổ vào một cốc; đoán xong mới hiện chất rắn, bọt khí hoặc không có gì mới', 'Two solutions poured into one beaker; a solid, bubbles or nothing new shows only after the guess') }
  };

  function saltBuilder(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg;
    KL.ui.addStyle('c8-salts-w', '.c8sa .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8sa .wk-seg{flex-wrap:wrap}.c8sa .wk-seg button{min-height:46px;min-width:48px}.c8sa .wk-group{margin-top:.6rem}' +
      '.c8sa-t{margin:.7rem auto;max-width:460px}.c8sa-t table{width:100%;border-collapse:collapse;font-size:16px;text-align:center}.c8sa-t th,.c8sa-t td{border:1px solid #94a3b8;padding:5px 1px}.c8sa-t td[data-code="k"]{font-weight:800;background:#ffe4e6;color:#9f1239}.c8sa-t td[data-code="i"]{font-weight:800;background:#fef3c7;color:#92400e}');
    var wrap = h('div.c8sa'), redraw = [], mode = 'build';
    host.appendChild(wrap);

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
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role, 'aria-label': KL.i18n.plain(label) }, btns.map(function (b) { return b.el; }))]);
    }

    wrap.appendChild(seg('mode', q('Con chơi trò nào?', 'Which game?'), Object.keys(GAMES), function (v) { return { pressed: mode === v, label: GAMES[v].tab }; }, function (v) { mode = v; }));

    var table = h('div.c8sa-t', { 'data-role': 'table' }, [
      h('span.wk-label', null, [bi(q('Bảng tính tan (trích Bảng 11.3). t: tan, i: ít tan, k: không tan', 'Solubility table (part of Table 11.3). t: soluble, i: slightly soluble, k: insoluble'))]),
      h('table', null, [h('tr', null, [h('th', null, [''])].concat(SHOWN.map(function (c) { return h('th', { scope: 'col' }, [c === 'Fe2' ? 'Fe(II)' : c]); })))].concat(ANIONS.map(function (a) {
        return h('tr', null, [h('th', { scope: 'row' }, [a.rad])].concat(SHOWN.map(function (c) { var k = soluble(c, a.id); return h('td', { 'data-code': k }, [k === '-' ? '−' : k]); })));
      })))]);

    Object.keys(GAMES).forEach(function (key) {
      var g = GAMES[key], st = { at: 0, pick: null, seen: null, note: null }, b = marks(g.list.map(function (c) { return c.id; }));
      function now() { return g.list[st.at]; }
      function full(c) { return q(g.answer(c).vi + c.why.vi, g.answer(c).en + c.why.en); }
      var WAIT = q('Câu này đang để sau. Con đoán đúng một câu mới đã.', 'This one is waiting. Get a new one right first.');
      var pic = S.create(400, g.height, { alt: g.alt });
      pic.setAttribute('data-role', 'picture');
      var ask = h('div.wk-readout', { 'data-role': 'ask-' + key }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg-' + key });
      var panel = h('div', { 'data-role': 'panel-' + key }, [
        seg(key + '-case', g.pickCase, g.list.map(function (_, i) { return i; }), function (i) {
          var c = g.list[i], m = b.ok[c.id] ? 'ok' : b.lock[c.id] ? 'lock' : '', t = m === 'ok' ? ' ✓' : m ? ' ✗' : '';
          return { pressed: st.at === i, mark: m, label: q(c.name.vi + t, c.name.en + t) };
        }, function (i) {
          st.at = i; st.pick = null; st.note = null; st.seen = null;
          if (b.ok[now().id]) { st.seen = now().id; st.note = full(now()); }
          if (b.lock[now().id]) st.note = WAIT;
        }),
        ask, pic,
        seg(key + '-pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) { return { pressed: st.pick === i, label: g.label(now(), now().order[i]) }; }, function (i) {
          var c = now(), right = c.order[i] === c.result, res, f = full(c), tail;
          if (b.lock[c.id]) { st.note = WAIT; return; }
          if (b.ok[c.id]) { st.note = q('Câu này con đã đoán đúng. Con chọn câu khác nhé.', 'You already have this one. Pick another.'); return; }
          res = b.guess(c.id, right); st.pick = i; st.seen = c.id;
          tail = right ? (res.freed ? q(' Câu sai lúc trước đã mở lại.', ' The one you missed is open again.') : q('', ''))
            : res.reopened ? q(' Con được thử lại các câu còn lại.', ' You can try the remaining ones again.') : q(' Con đoán đúng một câu mới rồi quay lại câu này.', ' Get a new one right, then come back to this one.');
          st.note = q((right ? 'Đúng. ' : 'Chưa đúng. ') + f.vi + tail.vi, (right ? 'Right. ' : 'Not yet. ') + f.en + tail.en);
          if (b.count() >= NEED) ctx.done(g.task);
        }),
        msg]);
      wrap.appendChild(panel);
      var was = '';
      redraw.push(function () {
        var c = now();
        panel.hidden = mode !== key;
        pic.innerHTML = g.draw(c, st.seen === c.id);
        if (was !== c.id) { clear(ask).appendChild(bi(c.say)); was = c.id; }
        clear(msg).appendChild(bi(st.note || q('Đoán trước, rồi mới thấy kết quả. Đã đúng ' + b.count() + ' câu.', 'Guess first, then see the result. Right so far: ' + b.count() + '.')));
      });
    });
    wrap.appendChild(table);
    redraw.push(function () { table.hidden = !GAMES[mode].table; });
    function render() { redraw.forEach(function (f) { f(); }); }
    render();
    return { destroy: function () {} };
  }

  saltBuilder.model = {
    CATIONS: CATIONS, ANIONS: ANIONS, SOLUBILITY: SOLUBILITY, formula: formula, name: name, soluble: soluble, counts: counts,
    marks: marks, BUILD: BUILD, DISSOLVE: DISSOLVE, MIX: MIX, SHOWN: SHOWN, NEED: NEED
  };
  KL.registerWidget('c8-salts/salt-builder', saltBuilder);
})(typeof window === 'undefined' ? globalThis : window);
