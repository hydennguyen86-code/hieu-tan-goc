/* [Gemini] c8-oxides/oxide-sort. Bản 3: ba trò đoán trước rồi mới thấy kết quả (oxide gặp acid, gặp base, hai ống nghiệm). Chỉ tính lần đoán đầu của mỗi câu.
 * Reactions checked with the sources at the top of lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL, NEED = 4;

  var OXIDES = [
    { formula: 'CaO', name: 'calcium oxide', type: 'base', eq: 'CaO + 2HCl → CaCl₂ + H₂O' },
    { formula: 'CuO', name: 'copper(II) oxide', type: 'base', eq: 'CuO + 2HCl → CuCl₂ + H₂O' },
    { formula: 'Na₂O', name: 'sodium oxide', type: 'base', eq: 'Na₂O + 2HCl → 2NaCl + H₂O' },
    { formula: 'CO₂', name: 'carbon dioxide', type: 'acid', eq: 'CO₂ + Ca(OH)₂ → CaCO₃ + H₂O' },
    { formula: 'SO₂', name: 'sulfur dioxide', type: 'acid', eq: 'SO₂ + 2NaOH → Na₂SO₃ + H₂O' },
    { formula: 'P₂O₅', name: 'diphosphorus pentoxide', type: 'acid', eq: 'P₂O₅ + 6NaOH → 2Na₃PO₄ + 3H₂O' },
    { formula: 'Al₂O₃', name: 'aluminium oxide', type: 'amphoteric', eq: 'Al₂O₃ + 6HCl → 2AlCl₃ + 3H₂O' },
    { formula: 'ZnO', name: 'zinc oxide', type: 'amphoteric', eq: 'ZnO + 2HCl → ZnCl₂ + H₂O' },
    { formula: 'CO', name: 'carbon monoxide', type: 'neutral' },
    { formula: 'NO', name: 'nitrogen monoxide', type: 'neutral' }
  ];

  function normalize(f) {
    return String(f || '').replace(/₂/g, '2').replace(/₃/g, '3').replace(/₅/g, '5').replace(/\s+/g, '');
  }
  function isOxide(formula) {
    var uniq = [];
    (normalize(formula).match(/[A-Z][a-z]?/g) || []).forEach(function (el) { if (uniq.indexOf(el) < 0) uniq.push(el); });
    return uniq.length === 2 && uniq.indexOf('O') >= 0;
  }
  function classify(formula) {
    var norm = normalize(formula);
    if (!isOxide(norm)) return 'not-oxide';
    var found = OXIDES.find(function (o) { return normalize(o.formula) === norm; });
    return found ? found.type : 'unknown';
  }
  /** A sample reaction, or for a neutral oxide that there is none. */
  function evidence(item) {
    if (item.type === 'neutral') return { vi: item.formula + ' không tác dụng với dung dịch HCl và dung dịch NaOH.', en: item.formula + ' reacts with neither HCl nor NaOH solution.' };
    var more = item.type === 'amphoteric';
    return { vi: 'Ví dụ: ' + item.eq + '.' + (more ? ' Chất này cũng tan trong dung dịch NaOH.' : ''), en: 'Example: ' + item.eq + '.' + (more ? ' It also dissolves in NaOH solution.' : '') };
  }
  function tasksDone(state) {
    var out = {};
    if (state && state.sortedBase) out['t-base'] = true;
    if (state && state.sortedAcid) out['t-acid'] = true;
    if (state && state.sortedSpecial) out['t-special'] = true;
    return out;
  }
  function q(v, e) { return { vi: v, en: e }; }

  /** First tries of a group of cases. A miss locks the case until a NEW case is right the first time;
   *  when every case left is locked, all of them open again. */
  function marks(ids) {
    var ok = {}, lock = {};
    function open() { Object.keys(lock).forEach(function (k) { delete lock[k]; }); }
    return {
      ok: ok, lock: lock,
      count: function () { return Object.keys(ok).length; },
      guess: function (id, right) {
        var out = { reopened: false, freed: false };
        if (ok[id] || lock[id]) return out;
        if (right) { ok[id] = true; out.freed = Object.keys(lock).length > 0; open(); }
        else {
          lock[id] = true;
          if (ids.every(function (k) { return ok[k] || lock[k]; })) { out.reopened = true; open(); }
        }
        return out;
      }
    };
  }

  /* ---------- game 1: a little of X goes into dilute HCl. form = how X looks; after = colour of the solution ---------- */
  var ACID = [
    { id: 'CuO', result: 'salt', form: 'powder', color: '#111827', after: '#7dd3fc', order: ['salt', 'none', 'gas'],
      say: q('Thả ít bột đen copper(II) oxide (CuO) vào dung dịch HCl loãng.', 'A little black copper(II) oxide (CuO) powder goes into dilute HCl.'),
      eq: 'CuO + 2HCl → CuCl₂ + H₂O', why: q('Bột đen tan dần, dung dịch có màu.', 'The black powder dissolves and the solution takes on a colour.') },
    { id: 'Mg', result: 'gas', form: 'ribbon', color: '#cbd5e1', order: ['none', 'salt', 'gas'],
      say: q('Thả một mẩu kim loại magnesium (Mg) vào dung dịch HCl loãng.', 'A small piece of magnesium metal (Mg) goes into dilute HCl.'),
      eq: 'Mg + 2HCl → MgCl₂ + H₂', why: q('Mg là kim loại, chưa phải oxide. Không có O để tạo nước, nên H thoát ra thành khí.', 'Mg is a metal, not an oxide. There is no O to make water, so H leaves as a gas.') },
    { id: 'SiO₂', result: 'none', form: 'powder', color: '#fde68a', order: ['gas', 'salt', 'none'],
      say: q('Thả ít cát trắng (SiO₂) vào dung dịch HCl loãng.', 'A little white sand (SiO₂) goes into dilute HCl.'),
      why: q('Cát vẫn nằm ở đáy. Si là phi kim.', 'The sand stays at the bottom. Si is a non-metal.') },
    { id: 'CaO', result: 'salt', form: 'powder', color: '#ffffff', order: ['none', 'salt', 'gas'],
      say: q('Thầy cô thả một chút calcium oxide (CaO) vào dung dịch HCl loãng.', 'A teacher puts a tiny bit of calcium oxide (CaO) into dilute HCl.'),
      eq: 'CaO + 2HCl → CaCl₂ + H₂O', why: q('Ca là kim loại, và CaO phản ứng được với acid giống CuO.', 'Ca is a metal, and CaO reacts with the acid just as CuO does.') },
    { id: 'CO₂', result: 'none', form: 'gas', color: '#e2e8f0', order: ['salt', 'none', 'gas'],
      say: q('Dẫn khí carbon dioxide (CO₂) vào dung dịch HCl loãng.', 'Carbon dioxide gas (CO₂) is passed into dilute HCl.'),
      why: q('Bọt CO₂ nổi lên rồi bay ra. C là phi kim.', 'The CO₂ bubbles rise and leave. C is a non-metal.') },
    { id: 'MgO', result: 'salt', form: 'powder', color: '#ffffff', order: ['salt', 'gas', 'none'],
      say: q('Thả ít bột trắng magnesium oxide (MgO) vào dung dịch HCl loãng, ấm.', 'A little white magnesium oxide (MgO) powder goes into warm dilute HCl.'),
      eq: 'MgO + 2HCl → MgCl₂ + H₂O', why: q('MgO có sẵn O để ghép với H thành nước, nên không sủi khí như Mg.', 'MgO already has O to join with H into water, so there is no gas as with Mg.') }
  ];

  /* ---------- game 2: which of three substances reacts with the base? ---------- */
  var DILUTE = q('dung dịch NaOH loãng', 'dilute NaOH solution');
  var BASE = [
    { id: 'g1', result: 'SO₂', order: ['MgO', 'SO₂', 'Fe₂O₃'], eq: 'SO₂ + 2NaOH → Na₂SO₃ + H₂O', why: q('S là phi kim. Mg và Fe là kim loại.', 'S is a non-metal. Mg and Fe are metals.') },
    { id: 'g2', result: 'P₂O₅', order: ['P₂O₅', 'CuO', 'MgO'], eq: 'P₂O₅ + 6NaOH → 2Na₃PO₄ + 3H₂O', why: q('P là phi kim. Cu và Mg là kim loại.', 'P is a non-metal. Cu and Mg are metals.') },
    { id: 'g3', result: 'SO₃', order: ['SO₃', 'NO', 'MgO'], eq: 'SO₃ + 2NaOH → Na₂SO₄ + H₂O', why: q('NO cũng là oxide phi kim mà lại không phản ứng.', 'NO is a non-metal oxide too, yet it does not react.') },
    { id: 'g4', result: 'CO₂', order: ['NO', 'CuO', 'CO₂'], base: q('nước vôi trong Ca(OH)₂', 'limewater, Ca(OH)₂'), jar: 'Ca(OH)₂', eq: 'CO₂ + Ca(OH)₂ → CaCO₃ + H₂O', why: q('CaCO₃ không tan nên nước vôi trong bị đục.', 'CaCO₃ does not dissolve, so the limewater turns cloudy.') },
    { id: 'g5', result: 'SiO₂', order: ['Fe₂O₃', 'MgO', 'SiO₂'], base: q('dung dịch NaOH đặc, nóng', 'hot concentrated NaOH solution'), eq: 'SiO₂ + 2NaOH → Na₂SiO₃ + H₂O', why: q('Cát không phản ứng với HCl, nhưng phản ứng được với NaOH đặc, nóng.', 'Sand does not react with HCl, but it does react with hot concentrated NaOH.') },
    { id: 'g6', result: 'N₂O₅', order: ['N₂O', 'N₂O₅', 'NO'], base: q('nước vôi trong Ca(OH)₂', 'limewater, Ca(OH)₂'), jar: 'Ca(OH)₂', eq: 'N₂O₅ + Ca(OH)₂ → Ca(NO₃)₂ + H₂O', why: q('Cùng là oxide của nitrogen mà N₂O và NO không phản ứng.', 'All three are oxides of nitrogen, yet N₂O and NO do not react.') }
  ];
  BASE.forEach(function (c, i) {
    var b = c.base || DILUTE;
    c.name = q('Nhóm ' + (i + 1), 'Set ' + (i + 1)); c.jar = c.jar || 'NaOH';
    c.say = q('Có ba chất là ' + c.order.join(', ') + '. Thử từng chất với ' + b.vi + '.', 'Here are ' + c.order.join(', ') + '. Each one is tested with ' + b.en + '.');
  });

  /* ---------- game 3: the same oxide in two tubes, HCl and NaOH ---------- */
  var TUBES = [
    { id: 'Al₂O₃', result: 'both', order: ['acid', 'none', 'both', 'base'], form: 'powder', color: '#ffffff',
      say: q('Aluminium oxide (Al₂O₃) là lớp mỏng bọc ngoài đồ nhôm.', 'Aluminium oxide (Al₂O₃) is the thin layer that covers aluminium objects.'),
      why: q('Al là kim loại, vậy mà khi đun nóng, Al₂O₃ phản ứng với cả acid lẫn base. Đó là oxide lưỡng tính.', 'Al is a metal, yet when heated Al₂O₃ reacts with both the acid and the base. It is an amphoteric oxide.') },
    { id: 'SO₂', result: 'base', order: ['base', 'both', 'acid', 'none'], form: 'gas', color: '#fef08a',
      say: q('Sulfur dioxide (SO₂) là oxide của phi kim sulfur.', 'Sulfur dioxide (SO₂) is an oxide of the non-metal sulfur.'),
      why: q('SO₂ chỉ phản ứng với base. Đó là oxide acid.', 'SO₂ reacts only with the base. It is an acidic oxide.') },
    { id: 'NO', result: 'none', order: ['acid', 'both', 'base', 'none'], form: 'gas', color: '#e2e8f0',
      say: q('Nitrogen monoxide (NO) là oxide của phi kim nitrogen.', 'Nitrogen monoxide (NO) is an oxide of the non-metal nitrogen.'),
      why: q('NO không phản ứng với bên nào. Đó là oxide trung tính.', 'NO reacts with neither. It is a neutral oxide.') },
    { id: 'MgO', result: 'acid', order: ['none', 'acid', 'both', 'base'], form: 'powder', color: '#ffffff',
      say: q('Magnesium oxide (MgO) là oxide của kim loại magnesium.', 'Magnesium oxide (MgO) is an oxide of the metal magnesium.'),
      why: q('MgO chỉ phản ứng với acid. Đó là oxide base.', 'MgO reacts only with the acid. It is a basic oxide.') },
    { id: 'CO', result: 'none', order: ['none', 'both', 'acid', 'base'], form: 'gas', color: '#e2e8f0',
      say: q('Carbon monoxide (CO) là oxide của phi kim carbon, không màu, rất độc.', 'Carbon monoxide (CO) is an oxide of the non-metal carbon, colourless and very toxic.'),
      why: q('CO khác hẳn CO₂. Nó là oxide trung tính.', 'CO is quite unlike CO₂. It is a neutral oxide.') },
    { id: 'ZnO', result: 'both', order: ['base', 'none', 'both', 'acid'], form: 'powder', color: '#ffffff',
      say: q('Zinc oxide (ZnO) là bột trắng có trong một số kem chống nắng.', 'Zinc oxide (ZnO) is a white powder found in some sunscreens.'),
      why: q('ZnO tan trong cả hai ống, giống Al₂O₃. Đó là oxide lưỡng tính.', 'ZnO dissolves in both tubes, like Al₂O₃. It is an amphoteric oxide.') }
  ];
  ACID.concat(TUBES).forEach(function (c) { c.name = q(c.id, c.id); });

  /* ---------- pictures ---------- */
  var BACK = '<rect width="400" height="262" rx="16" fill="#f1f5f9"/>', INK = '#0f172a';
  function text(x, y, v, e, size, color) { return KL.svg.t(x, y, v, e, { size: size || 23, weight: 700, fill: color || INK }); }
  function same(x, y, s, size, color) { return text(x, y, s, s, size, color); }
  /** drawn signs, so that nothing depends on colour or on a font */
  function yes(x, y) { return '<path class="yes" d="M' + (x - 13) + ',' + y + ' l9,11 l17,-22" fill="none" stroke="#15803d" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function no(x, y) { return '<path class="no" d="M' + (x - 10) + ',' + (y - 10) + ' l20,20 m0,-20 l-20,20" fill="none" stroke="#b91c1c" stroke-width="6" stroke-linecap="round"/>'; }
  function heap(cx, base, w, color) { return '<path class="solid" d="M' + (cx - w) + ',' + base + ' Q' + cx + ',' + (base - w * 1.1) + ' ' + (cx + w) + ',' + base + ' Z" fill="' + color + '" stroke="#475569" stroke-width="2"/>'; }
  function bubbles(cls, list, color) { return list.map(function (p) { return '<circle class="' + cls + '" cx="' + p[0] + '" cy="' + p[1] + '" r="7" fill="' + color + '" stroke="#475569" stroke-width="2"/>'; }).join(''); }
  function vessel(x, top, w, base, water) {
    return '<rect x="' + x + '" y="' + (top + 34) + '" width="' + w + '" height="' + (base - top - 34) + '" fill="' + water + '"/><path d="M' + x + ',' + top + ' V' + base + ' H' + (x + w) + ' V' + top + '" fill="none" stroke="#0284c7" stroke-width="3" stroke-linejoin="round"/>';
  }
  function thing(c, cx, y) {
    if (c.form === 'gas') return bubbles('sample', [[cx - 24, y - 12], [cx, y - 26], [cx + 24, y - 10], [cx + 4, y - 4]], c.color);
    if (c.form === 'ribbon') return '<rect class="sample" x="' + (cx - 34) + '" y="' + (y - 14) + '" width="68" height="12" rx="3" fill="' + c.color + '" stroke="#475569" stroke-width="2"/>';
    return heap(cx, y, 36, c.color);
  }
  function drawAcid(c, open) {
    var s = BACK + vessel(36, 30, 150, 200, open && c.after || '#e0f2fe') + same(111, 236, 'HCl') + thing(c, 296, 92) + same(296, 126, c.id);
    if (!open) return s + same(111, 146, '?', 34) + '<path d="M246,62 H206 m12,-9 l-12,9 l12,9" fill="none" stroke="#64748b" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>';
    if (c.result === 'none') return s + (c.form === 'gas' ? bubbles('through', [[80, 170], [104, 132], [128, 96], [112, 46]], c.color) : heap(111, 198, 40, c.color)) + no(296, 184);
    if (c.result === 'gas') s += bubbles('h2', [[74, 178], [96, 150], [122, 168], [144, 128], [88, 104], [118, 84], [104, 48]], '#ffffff');
    return s + same(296, 182, c.eq.split('→ ')[1].split(' + ')[0]) + same(296, 220, '+ ' + c.eq.split(' + ').pop());
  }
  function drawBase(c, open) {
    var s = BACK + vessel(70, 140, 260, 246, open && c.result === 'CO₂' ? '#ffffff' : '#ede9fe');
    c.order.forEach(function (f, i) {
      var x = 75 + 125 * i;
      s += '<rect x="' + (x - 52) + '" y="16" width="104" height="48" rx="10" fill="#ffffff" stroke="#475569" stroke-width="2"/>' + same(x, 48, f);
      if (open) s += f === c.result ? yes(x, 92) : no(x, 92);
    });
    return s + (open ? same(200, 220, c.eq.split('→ ')[1], 23) : same(200, 220, c.jar + ' ?', 26));
  }
  function drawTubes(c, open) {
    var s = BACK + thing(c, 200, 84) + same(200, 118, c.id);
    [['HCl', 34, '#e0f2fe', ['acid', 'both']], ['NaOH', 286, '#ede9fe', ['base', 'both']]].forEach(function (r) {
      var on = r[3].indexOf(c.result) >= 0, cx = r[1] + 40;
      s += vessel(r[1], 20, 80, 170, r[2]) + same(cx, 204, r[0]);
      if (!open) { s += same(cx, 124, '?', 30); return; }
      if (!on) s += c.form === 'gas' ? bubbles('through', [[cx - 14, 146], [cx + 12, 112], [cx - 8, 78], [cx + 8, 38]], c.color) : heap(cx, 168, 28, c.color);
      s += on ? yes(cx, 232) : no(cx, 232);
    });
    return s;
  }

  var FORMULA = {};
  BASE.forEach(function (c) { c.order.forEach(function (f) { FORMULA[f] = q(f, f); }); });
  var GAMES = {
    acid: { task: 't-base', list: ACID, draw: drawAcid, tab: q('Gặp acid', 'Meet the acid'), pickCase: q('Con chọn chất nào?', 'Which substance?'),
      ask: q('Con đoán xem thu được gì?', 'What do you think forms?'),
      labels: { salt: q('Muối và nước', 'A salt and water'), gas: q('Muối và khí H₂', 'A salt and H₂ gas'), none: q('Không phản ứng', 'No reaction') },
      alt: q('Cốc acid HCl và chất sắp cho vào; đoán xong mới hiện kết quả', 'A beaker of HCl and the substance to go in; the result shows only after the guess') },
    base: { task: 't-acid', list: BASE, draw: drawBase, tab: q('Gặp base', 'Meet the base'), pickCase: q('Con chọn nhóm nào?', 'Which set?'),
      ask: q('Chỉ một chất phản ứng. Con đoán là chất nào?', 'Only one of them reacts. Which one do you think?'), labels: FORMULA,
      alt: q('Ba thẻ công thức phía trên chậu base; đoán xong mới hiện chất nào phản ứng', 'Three formula cards above a tank of base; the one that reacts shows only after the guess') },
    tubes: { task: 't-special', list: TUBES, draw: drawTubes, tab: q('Hai ống nghiệm', 'Two tubes'), pickCase: q('Con chọn oxide nào?', 'Which oxide?'),
      ask: q('Cho vào hai ống HCl và NaOH, ống nào có phản ứng?', 'It goes into two tubes, HCl and NaOH. Which tube shows a reaction?'),
      labels: { acid: q('Chỉ ống HCl', 'Only the HCl tube'), base: q('Chỉ ống NaOH', 'Only the NaOH tube'), both: q('Cả hai ống', 'Both tubes'), none: q('Không ống nào', 'Neither tube') },
      alt: q('Một oxide ở giữa hai ống HCl và NaOH; đoán xong mới hiện ống nào phản ứng', 'An oxide between two tubes, HCl and NaOH; the tube that reacts shows only after the guess') }
  };

  function oxideSort(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg;
    KL.ui.addStyle('c8-oxides-w', '.c8ox .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8ox .wk-seg{flex-wrap:wrap}.c8ox .wk-seg button{min-height:46px;min-width:48px}.c8ox .wk-group{margin-top:.6rem}');
    var wrap = h('div.c8ox'), redraw = [], mode = 'acid';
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

    Object.keys(GAMES).forEach(function (key) {
      var g = GAMES[key], st = { at: 0, pick: null, seen: null, note: null }, b = marks(g.list.map(function (c) { return c.id; }));
      function now() { return g.list[st.at]; }
      function full(c) {
        var r = g.labels[c.result], e = c.eq ? ' ' + c.eq + '.' : '';
        return key === 'base' ? q(r.vi + ' phản ứng. ' + c.why.vi + e, r.en + ' reacts. ' + c.why.en + e) : q(r.vi + '. ' + c.why.vi + e, r.en + '. ' + c.why.en + e);
      }
      var WAIT = q('Câu này đang để sau. Con đoán đúng một câu mới đã.', 'This one is waiting. Get a new one right first.');
      var pic = S.create(400, 262, { alt: g.alt });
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
        seg(key + '-pick', q('Con đoán', 'Your guess'), g.list[0].order.map(function (_, i) { return i; }), function (i) { return { pressed: st.pick === i, label: g.labels[now().order[i]] }; }, function (i) {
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
        if (was !== c.id) { clear(ask).appendChild(bi(q(c.say.vi + ' ' + g.ask.vi, c.say.en + ' ' + g.ask.en))); was = c.id; }
        clear(msg).appendChild(bi(st.note || q('Đoán trước, rồi mới thấy kết quả. Đã đúng ' + b.count() + ' câu.', 'Guess first, then see the result. Right so far: ' + b.count() + '.')));
      });
    });
    function render() { redraw.forEach(function (f) { f(); }); }
    render();
    return { destroy: function () {} };
  }

  oxideSort.model = { OXIDES: OXIDES, isOxide: isOxide, classify: classify, evidence: evidence, tasksDone: tasksDone, marks: marks, ACID: ACID, BASE: BASE, TUBES: TUBES, NEED: NEED };
  KL.registerWidget('c8-oxides/oxide-sort', oxideSort);
})(typeof window === 'undefined' ? globalThis : window);
