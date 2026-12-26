/* [Gemini] c8-reaction-rate/rate-lab. Bản 3: ba trò đoán cốc nào sủi bọt nhanh hơn, đoán xong bọt khí mới hiện. Chỉ tính lần đoán đầu của mỗi câu.
 * Khoai sống, khoai luộc với H2O2: nguồn ở đầu lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL, NEED = 4, NB = '\u00a0';

  var CONC_FACTOR = { low: 1, high: 2 };
  var TEMP_FACTOR = { cold: 1, warm: 2, hot: 3 };
  var SURF_FACTOR = { chunk: 1, powder: 2 };

  function rate(cond) {
    var c = cond || {};
    return (CONC_FACTOR[c.conc] || 1) * (TEMP_FACTOR[c.temp] || 1) * (SURF_FACTOR[c.surface] || 1) * (c.catalyst ? 3 : 1);
  }

  /* Lưu ý: hệ số × chỉ là mô hình minh hoạ chiều tăng giảm theo SGK, không phải số đo cố định cho mọi phản ứng.
   * The factors only put the settings in order; no number of times is ever shown to the pupil. */
  var LEVELS = (function () {
    var seen = [];
    [1, 2].forEach(function (c) { [1, 2, 3].forEach(function (t) { [1, 2].forEach(function (p) { [1, 3].forEach(function (k) {
      if (seen.indexOf(c * t * p * k) < 0) seen.push(c * t * p * k);
    }); }); }); });
    return seen.sort(function (a, b) { return a - b; });
  })();
  function bubbles(cond) { return 3 + Math.round(LEVELS.indexOf(rate(cond)) * 1.5); }
  function compare(a, b) {
    var ra = rate(a), rb = rate(b);
    return ra > rb ? 'faster' : ra < rb ? 'slower' : 'same';
  }
  function tasksDone(state) {
    var out = {};
    if (state && state.testedConc) out['t-conc'] = true;
    if (state && state.testedSurface) out['t-surface'] = true;
    if (state && state.testedCatalyst) out['t-cat'] = true;
    return out;
  }

  function q(v, e) { return { vi: v.replace(/(\d) (?=(?:g|mL|M|mol|°C|cm²)(?![\wÀ-ỹ]))/g, '$1' + NB), en: e }; }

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

  /* Each cup: h = height of the liquid (px), in = what lies at the bottom, tag = label under the cup, n = bubbles after the guess (order only). */
  function cup(h, what, n, v, e, more) { var o = { h: h, what: what, n: n, tag: q(v, e || v) }; Object.keys(more || {}).forEach(function (k) { o[k] = more[k]; }); return o; }

  /* ---------- game 1: concentration and temperature; the same small strip of magnesium in HCl ---------- */
  var CONC = [
    { id: 'water', result: 'b', order: ['b', 'a', 'same'], name: q('Có sẵn nước', 'Water first'),
      say: q('Cô rót 50 mL HCl 1 M vào mỗi cốc, nhưng cốc A đã có sẵn 50 mL nước.', 'The teacher pours 50 mL of 1 M HCl into each cup, but cup A already holds 50 mL of water.'),
      why: q('Có thêm nước nên hạt acid ở cốc A thưa ra, ít chạm vào magnesium hơn.', 'The extra water spreads out the acid particles in cup A, so they hit the magnesium less often.'),
      a: cup(100, 'strip', 4, 'Thêm nước', 'With water'), b: cup(50, 'strip', 12, '1 M') },
    { id: 'volume', result: 'same', order: ['a', 'b', 'same'], name: q('Nhiều acid hơn', 'More acid'),
      say: q('Cốc A có 50 mL HCl 1 M. Cốc B có 100 mL HCl 1 M.', 'Cup A holds 50 mL of 1 M HCl. Cup B holds 100 mL of 1 M HCl.'),
      why: q('Cốc B nhiều hơn, nhưng quanh mẩu magnesium hạt acid vẫn dày như nhau.', 'Cup B holds more, but around the magnesium the acid particles are just as crowded.'),
      a: cup(50, 'strip', 8, '50 mL, 1 M'), b: cup(100, 'strip', 8, '100 mL, 1 M') },
    { id: 'ice', result: 'a', order: ['same', 'b', 'a'], name: q('Ngâm nước đá', 'In ice water'),
      say: q('Hai cốc đều có 50 mL HCl 1 M. Cô ngâm cốc B vào nước đá cho lạnh rồi mới thả magnesium.', 'Both cups hold 50 mL of 1 M HCl. The teacher chills cup B in ice water before dropping in the magnesium.'),
      why: q('Cốc B lạnh nên các hạt chuyển động chậm hơn.', 'Cup B is cold, so its particles move more slowly.'),
      a: cup(50, 'strip', 12, '25 °C'), b: cup(50, 'strip', 4, 'Nước đá', 'Ice water', { bath: true }) },
    { id: 'mol', result: 'same', order: ['b', 'same', 'a'], name: q('Nhiều mol hơn', 'More moles'),
      say: q('Cốc A có 0,1 mol HCl trong 100 mL dung dịch. Cốc B có 0,3 mol HCl trong 300 mL dung dịch.', 'Cup A has 0.1 mol of HCl in 100 mL of solution. Cup B has 0.3 mol of HCl in 300 mL of solution.'),
      why: q('Chia số mol cho số lít, cả hai cốc đều là 1 M.', 'Divide the moles by the litres: both cups are 1 M.'),
      a: cup(38, 'strip', 8, '100 mL'), b: cup(114, 'strip', 8, '300 mL') },
    { id: 'weak', result: 'a', order: ['same', 'a', 'b'], name: q('Cốc đầy, cốc vơi', 'Full and low'),
      say: q('Cốc A có 50 mL HCl 2 M. Cốc B có 250 mL HCl 0,4 M.', 'Cup A holds 50 mL of 2 M HCl. Cup B holds 250 mL of 0.4 M HCl.'),
      why: q('Cốc B đầy hơn nhưng loãng hơn.', 'Cup B is fuller but more dilute.'),
      a: cup(24, 'strip', 12, '2 M'), b: cup(120, 'strip', 4, '0,4 M', '0.4 M') },
    { id: 'warm', result: 'b', order: ['b', 'same', 'a'], name: q('Hai nhiệt độ', 'Two temperatures'),
      say: q('Hai cốc đều có 50 mL HCl 1 M. Cốc A ở 20 °C, cốc B ở 40 °C.', 'Both cups hold 50 mL of 1 M HCl. Cup A is at 20 °C, cup B at 40 °C.'),
      why: q('Cốc B ấm hơn nên các hạt chuyển động nhanh hơn.', 'Cup B is warmer, so its particles move faster.'),
      a: cup(50, 'strip', 4, '20 °C'), b: cup(50, 'strip', 12, '40 °C', '40 °C', { warm: true }) }
  ];

  /* ---------- game 2: contact area; zinc in the same HCl solution ---------- */
  var SURF = [
    { id: 'cut', result: 'a', order: ['b', 'a', 'same'], name: q('Cắt nhỏ', 'Cut up'),
      say: q('Hai khối kẽm bằng nhau. Khối ở cốc A được cắt thành 8 khối nhỏ rồi mới thả.', 'Two equal zinc cubes. The one for cup A is cut into 8 small cubes first.'),
      why: q('Cắt ra thì có thêm nhiều mặt chạm acid.', 'Cutting it gives many more faces that touch the acid.'),
      a: cup(100, 'eight', 12, '8 khối nhỏ', '8 pieces'), b: cup(100, 'cube', 4, '1 khối', '1 cube') },
    { id: 'thick', result: 'same', order: ['same', 'a', 'b'], name: q('Tấm dày hơn', 'A thicker sheet'),
      say: q('Hai tấm kẽm rộng như nhau, tấm ở cốc B dày gấp đôi. Mép tấm rất mỏng nên coi như không đáng kể.', 'Two zinc sheets are equally wide; the one in cup B is twice as thick. The edges are so thin that we ignore them.'),
      why: q('Acid chỉ chạm mặt ngoài, mà hai mặt ngoài rộng bằng nhau.', 'Acid touches only the outside, and the outsides are equally wide.'),
      a: cup(100, 'thin', 8, 'Tấm mỏng', 'Thin sheet'), b: cup(100, 'thick', 8, 'Tấm dày', 'Thick sheet') },
    { id: 'powder', result: 'b', order: ['b', 'same', 'a'], name: q('Cục và bột', 'Lump and powder'),
      say: q('Cốc A có một cục kẽm 3 g. Cốc B có 3 g bột kẽm.', 'Cup A has one 3 g lump of zinc. Cup B has 3 g of zinc powder.'),
      why: q('Cùng 3 g, bột chạm acid ở nhiều chỗ hơn hẳn.', 'With the same 3 g, powder touches the acid in far more places.'),
      a: cup(100, 'cube', 4, 'Cục 3 g', '3 g lump'), b: cup(100, 'powder', 12, 'Bột 3 g', '3 g powder') },
    { id: 'fold', result: 'a', order: ['same', 'b', 'a'], name: q('Gập chặt', 'Folded tight'),
      say: q('Hai lá kẽm giống nhau. Lá ở cốc A để phẳng, lá ở cốc B gập lại nhiều lần rồi ép thật chặt.', 'Two identical zinc foils. The one in cup A is left flat; the one in cup B is folded many times and pressed tight.'),
      why: q('Gập chặt thì phần bên trong bị che, acid không chạm tới.', 'When it is folded tight, the inner part is hidden from the acid.'),
      a: cup(100, 'thin', 12, 'Để phẳng', 'Flat'), b: cup(100, 'folded', 4, 'Gập chặt', 'Folded') },
    { id: 'half', result: 'same', order: ['b', 'a', 'same'], name: q('Nhúng một nửa', 'Half dipped'),
      say: q('Tấm kẽm 10 cm² ở cốc A ngập hết trong acid. Tấm 20 cm² cùng độ dày ở cốc B chỉ ngập một nửa.', 'A 10 cm² zinc sheet in cup A is fully under the acid. A 20 cm² sheet, equally thick, in cup B is only half under.'),
      why: q('Phần chạm acid ở hai cốc đều là 10 cm².', 'In both cups, 10 cm² is under the acid.'),
      a: cup(70, 'dip', 8, '10 cm²'), b: cup(70, 'halfdip', 8, '20 cm²') },
    { id: 'heavy', result: 'b', order: ['a', 'b', 'same'], name: q('Cục nặng, bột nhẹ', 'Heavy lump, light powder'),
      say: q('Cốc A có một cục kẽm 6 g. Cốc B có 3 g bột kẽm mịn.', 'Cup A has one 6 g lump of zinc. Cup B has 3 g of fine zinc powder.'),
      why: q('Bột nhẹ hơn nhưng có nhiều mặt chạm acid hơn cục kẽm.', 'The powder is lighter, but it has more surface touching the acid than the lump.'),
      a: cup(100, 'bigcube', 4, 'Cục 6 g', '6 g lump'), b: cup(100, 'powder', 12, 'Bột 3 g', '3 g powder') }
  ];

  /* ---------- game 3: catalysts and dilute H₂O₂ ---------- */
  var CAT = [
    { id: 'mno2', result: 'b', order: ['same', 'a', 'b'], name: q('Thêm MnO₂', 'Add MnO₂'),
      say: q('Hai cốc đều có H₂O₂ loãng. Cô rắc thêm một ít bột MnO₂ vào cốc B.', 'Both cups hold dilute H₂O₂. The teacher sprinkles a little MnO₂ powder into cup B.'),
      why: q('Có MnO₂, H₂O₂ phân huỷ nhanh hơn nhiều.', 'With MnO₂, H₂O₂ breaks down much faster.'),
      a: cup(90, '', 1, 'H₂O₂'), b: cup(90, 'black', 12, 'Có MnO₂', 'With MnO₂') },
    { id: 'alone', result: 'same', order: ['same', 'b', 'a'], name: q('Chỉ có nước', 'Only water'),
      say: q('Hai cốc đều chỉ có nước, không có H₂O₂. Cô rắc bột MnO₂ vào cốc A.', 'Both cups hold only water, no H₂O₂. The teacher sprinkles MnO₂ powder into cup A.'),
      why: q('Cả hai cốc đều không sủi. Không có H₂O₂ thì MnO₂ không có phản ứng nào để giúp.', 'Neither cup fizzes. Without H₂O₂, there is no reaction for MnO₂ to help.'),
      a: cup(90, 'black', 0, 'Nước, MnO₂', 'Water, MnO₂'), b: cup(90, '', 0, 'Nước', 'Water') },
    { id: 'raw', result: 'a', order: ['a', 'same', 'b'], name: q('Khoai sống', 'Raw potato'),
      say: q('Hai cốc đều có H₂O₂ loãng. Cô thả vài miếng khoai tây sống vào cốc A.', 'Both cups hold dilute H₂O₂. The teacher drops a few pieces of raw potato into cup A.'),
      why: q('Trong khoai sống có enzyme làm H₂O₂ phân huỷ nhanh hơn.', 'Raw potato contains an enzyme that makes H₂O₂ break down faster.'),
      a: cup(90, 'raw', 12, 'Khoai sống', 'Raw potato'), b: cup(90, '', 1, 'H₂O₂') },
    { id: 'water', result: 'a', order: ['b', 'a', 'same'], name: q('Cùng có MnO₂', 'MnO₂ in both'),
      say: q('Cô rắc lượng bột MnO₂ như nhau vào hai cốc. Cốc A là H₂O₂ loãng, cốc B là nước.', 'The teacher sprinkles equal amounts of MnO₂ powder into both cups. Cup A is dilute H₂O₂, cup B is water.'),
      why: q('Cốc B không có H₂O₂ nên không có gì để phân huỷ ra khí.', 'Cup B has no H₂O₂, so there is nothing to break down into gas.'),
      a: cup(90, 'black', 12, 'H₂O₂'), b: cup(90, 'black', 0, 'Nước', 'Water') },
    { id: 'boiled', result: 'same', order: ['a', 'same', 'b'], name: q('Khoai luộc', 'Boiled potato'),
      say: q('Hai cốc đều có H₂O₂ loãng. Cô thả vài miếng khoai tây đã luộc kĩ vào cốc B.', 'Both cups hold dilute H₂O₂. The teacher drops a few pieces of well-boiled potato into cup B.'),
      why: q('Cả hai cốc hầu như không sủi. Luộc kĩ làm hỏng enzyme trong khoai.', 'Both cups hardly fizz. Boiling ruins the enzyme in the potato.'),
      a: cup(90, '', 1, 'H₂O₂'), b: cup(90, 'boiled', 1, 'Khoai luộc', 'Boiled potato') },
    { id: 'lump', result: 'b', order: ['same', 'a', 'b'], name: q('MnO₂ cục, MnO₂ bột', 'MnO₂ lump, powder'),
      say: q('Hai cốc H₂O₂ như nhau. Cốc A có một cục MnO₂, cốc B có bột MnO₂ mịn nặng bằng cục đó.', 'Two equal cups of H₂O₂. Cup A gets one lump of MnO₂, cup B gets fine MnO₂ powder of the same mass.'),
      why: q('Bột MnO₂ có nhiều mặt chạm vào H₂O₂ hơn.', 'MnO₂ powder has more surface touching the H₂O₂.'),
      a: cup(90, 'blacklump', 4, 'Cục MnO₂', 'MnO₂ lump'), b: cup(90, 'black', 12, 'Bột MnO₂', 'MnO₂ powder') }
  ];

  /* ---------- pictures: cup A in x 24..164, cup B in x 236..376, bottom of both at y 200 ---------- */
  var BASE = 200, W = 140;
  function rect(x, y, w, h, fill, line) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '" stroke="' + (line || '#475569') + '" stroke-width="2"/>'; }
  function grid(n, per, x, y, step, size, fill, line) { for (var i = 0, s = ''; i < n; i++) s += rect(x + (i % per) * step, y - Math.floor(i / per) * step, size, size, fill, line); return s; }
  function grains(cx, fill) { for (var i = 0, s = ''; i < 21; i++) s += '<circle cx="' + (cx - 40 + (i % 11) * 8 + (i > 10 ? 4 : 0)) + '" cy="' + (i > 10 ? 189 : 195) + '" r="3" fill="' + fill + '"/>'; return s; }
  var SOLID = {
    '': function () { return ''; },
    strip: function (x) { return rect(x - 22, 188, 44, 8, '#cbd5e1'); },
    cube: function (x) { return rect(x - 18, 162, 36, 36, '#94a3b8'); },
    bigcube: function (x) { return rect(x - 23, 152, 46, 46, '#94a3b8'); },
    eight: function (x) { return grid(8, 4, x - 46, 180, 25, 18, '#94a3b8'); },
    powder: function (x) { return grains(x, '#64748b'); },
    thin: function (x) { return rect(x - 48, 190, 96, 6, '#94a3b8'); },
    thick: function (x) { return rect(x - 48, 184, 96, 12, '#94a3b8'); },
    folded: function (x) { return rect(x - 12, 172, 24, 24, '#94a3b8') + '<path d="M' + (x - 12) + ',178 h24 M' + (x - 12) + ',184 h24 M' + (x - 12) + ',190 h24" stroke="#475569" stroke-width="2"/>'; },
    dip: function (x) { return rect(x - 15, 146, 30, 50, '#94a3b8'); },
    halfdip: function (x) { return rect(x - 15, 80, 30, 100, '#94a3b8'); },
    black: function (x) { return grains(x, '#111827'); },
    blacklump: function (x) { return rect(x - 14, 170, 28, 28, '#111827'); },
    raw: function (x) { return grid(4, 4, x - 50, 176, 26, 20, '#fde68a', '#b45309'); },
    boiled: function (x) { return grid(4, 4, x - 50, 176, 26, 20, '#fef9c3', '#a16207'); }
  };
  function text(x, y, t, size, color) { return KL.svg.t(x, y, t.vi.replace(/\u00a0/g, ' '), t.en, { size: size || 23, weight: 700, fill: color || '#0f172a' }); }
  function drawCup(name, c, x, open) {
    var top = BASE - c.h, mid = x + W / 2, s = '', i;
    if (c.bath) s += '<rect x="' + (x - 11) + '" y="126" width="' + (W + 22) + '" height="80" rx="6" fill="#bae6fd"/>' + rect(x - 9, 130, 8, 14, '#ffffff', '#38bdf8') + rect(x + W + 1, 146, 8, 14, '#ffffff', '#38bdf8');
    s += '<rect class="liquid" x="' + x + '" y="' + top + '" width="' + W + '" height="' + c.h + '" fill="' + (c.warm ? '#fed7aa' : '#e0f2fe') + '"/>' + SOLID[c.what](mid) +
      '<path d="M' + x + ',66 V' + BASE + ' H' + (x + W) + ' V66" fill="none" stroke="#0284c7" stroke-width="3" stroke-linejoin="round"/>';
    if (open) for (i = 0; i < c.n; i++) s += '<circle class="bubble-' + name + '" cx="' + (x + 12 + Math.round((0.1 + i * 0.7549) % 1 * (W - 24))) + '" cy="' + Math.round(top + 7 + (0.2 + i * 0.5698) % 1 * (c.h - 14)) + '" r="4.5" fill="#ffffff" stroke="#0284c7" stroke-width="1.5"/>';
    return s + text(mid, 28, q('Cốc ' + name, 'Cup ' + name)) + text(mid, 232, c.tag, 23, '#334155');
  }
  var SIGN = { a: '>', b: '<', same: '=' };
  function draw(c, open) {
    var sign = open ? SIGN[c.result] : '?';
    return '<rect width="400" height="270" rx="16" fill="#f8fafc"/>' + drawCup('A', c.a, 24, open) + drawCup('B', c.b, 236, open) + text(200, 142, { vi: sign, en: sign }, 34, open ? '#15803d' : '#b45309');
  }

  var LABELS = { a: q('Cốc A', 'Cup A'), b: q('Cốc B', 'Cup B'), same: q('Như nhau', 'The same') };
  var FULL = { a: q('Cốc A sủi nhanh hơn.', 'Cup A fizzes faster.'), b: q('Cốc B sủi nhanh hơn.', 'Cup B fizzes faster.'), same: q('Hai cốc như nhau.', 'Both cups are the same.') };
  var ALT = q('Hai cốc A và B đặt cạnh nhau; đoán xong bọt khí mới hiện ra', 'Cups A and B side by side; the bubbles show only after the guess');
  var GAMES = {
    conc: { task: 't-conc', list: CONC, tab: q('Đặc, loãng, nóng, lạnh', 'Strong, weak, hot, cold'), pickCase: q('Thả hai mẩu magnesium như nhau vào HCl', 'Equal strips of magnesium go into HCl'),
      ask: q('Lúc mới thả, cốc nào sủi bọt nhanh hơn?', 'Just after the drop, which cup fizzes faster?') },
    surface: { task: 't-surface', list: SURF, tab: q('Chia nhỏ', 'Cut it up'), pickCase: q('Thả kẽm vào hai cốc HCl như nhau', 'Zinc goes into two equal cups of HCl'),
      ask: q('Lúc mới thả, cốc nào sủi bọt nhanh hơn?', 'Just after the drop, which cup fizzes faster?') },
    cat: { task: 't-cat', list: CAT, tab: q('Chất xúc tác', 'Catalyst'), pickCase: q('H₂O₂ tự phân huỷ rất chậm, sinh ra khí oxygen', 'H₂O₂ breaks down very slowly by itself, giving oxygen'),
      ask: q('Cốc nào sủi bọt nhanh hơn?', 'Which cup fizzes faster?') }
  };

  function rateLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg;
    KL.ui.addStyle('c8-reaction-rate-w', '.c8rr .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8rr .wk-seg{flex-wrap:wrap}.c8rr .wk-seg button{min-height:46px;min-width:48px}.c8rr .wk-group{margin-top:.6rem}');
    var wrap = h('div.c8rr'), redraw = [], mode = 'conc';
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
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))]);
    }

    wrap.appendChild(seg('mode', q('Con chơi trò nào?', 'Which game?'), Object.keys(GAMES), function (v) { return { pressed: mode === v, label: GAMES[v].tab }; }, function (v) { mode = v; }));

    Object.keys(GAMES).forEach(function (key) {
      var g = GAMES[key], st = { at: 0, pick: null, seen: null, note: null }, b = marks(g.list.map(function (c) { return c.id; }));
      function now() { return g.list[st.at]; }
      function full(c) { return { vi: FULL[c.result].vi + ' ' + c.why.vi, en: FULL[c.result].en + ' ' + c.why.en }; }
      var WAIT = q('Câu này đang để sau. Con đoán đúng một câu mới đã.', 'This one is waiting. Get a new one right first.');
      var pic = S.create(400, 270, { alt: ALT });
      pic.setAttribute('data-role', 'picture');
      var ask = h('div.wk-readout', { 'data-role': 'ask-' + key }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg-' + key });
      var panel = h('div', { 'data-role': 'panel-' + key }, [
        seg(key + '-case', g.pickCase, g.list.map(function (_, i) { return i; }), function (i) {
          var c = g.list[i], m = b.ok[c.id] ? 'ok' : b.lock[c.id] ? 'lock' : '', t = m === 'ok' ? ' ✓' : m ? ' ✗' : '';
          return { pressed: st.at === i, mark: m, label: { vi: c.name.vi + t, en: c.name.en + t } };
        }, function (i) {
          st.at = i; st.pick = null; st.note = null; st.seen = null;
          if (b.ok[now().id]) { st.seen = now().id; st.note = full(now()); }
          if (b.lock[now().id]) st.note = WAIT;
        }),
        ask, pic,
        seg(key + '-pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) { return { pressed: st.pick === i, label: LABELS[now().order[i]] }; }, function (i) {
          var c = now(), right = c.order[i] === c.result, res, f = full(c), tail;
          if (b.lock[c.id]) { st.note = WAIT; return; }
          if (b.ok[c.id]) { st.note = q('Câu này con đã đoán đúng. Con chọn câu khác nhé.', 'You already have this one. Pick another.'); return; }
          res = b.guess(c.id, right); st.pick = i; st.seen = c.id;
          tail = right ? (res.freed ? q(' Câu sai lúc trước đã mở lại.', ' The one you missed is open again.') : q('', ''))
            : res.reopened ? q(' Con được thử lại các câu còn lại.', ' You can try the remaining ones again.') : q(' Con đoán đúng một câu mới rồi quay lại câu này.', ' Get a new one right, then come back to this one.');
          st.note = { vi: (right ? 'Đúng. ' : 'Chưa đúng. ') + f.vi + tail.vi, en: (right ? 'Right. ' : 'Not yet. ') + f.en + tail.en };
          if (b.count() >= NEED) ctx.done(g.task);
        }),
        msg]);
      wrap.appendChild(panel);
      var was = '';
      redraw.push(function () {
        var c = now();
        panel.hidden = mode !== key;
        pic.innerHTML = draw(c, st.seen === c.id);
        if (was !== c.id) { clear(ask).appendChild(bi({ vi: c.say.vi + ' ' + g.ask.vi, en: c.say.en + ' ' + g.ask.en })); was = c.id; }
        clear(msg).appendChild(bi(st.note || q('Đoán trước, rồi mới thấy bọt khí. Đã đúng ' + b.count() + ' câu.', 'Guess first, then see the bubbles. Right so far: ' + b.count() + '.')));
      });
    });
    wrap.appendChild(h('p.wk-label', { style: 'margin-top:.6rem' }, [bi(q('Số bọt khí chỉ để so nhanh chậm, không phải số đo. Thí nghiệm với HCl và H₂O₂ chỉ do thầy cô làm.', 'The bubbles only show faster or slower; they are not measurements. Only the teacher does experiments with HCl and H₂O₂.'))]));
    function render() { redraw.forEach(function (f) { f(); }); }
    render();
    return { destroy: function () {} };
  }

  rateLab.model = { rate: rate, bubbles: bubbles, compare: compare, tasksDone: tasksDone, marks: marks, CONC: CONC, SURF: SURF, CAT: CAT, NEED: NEED };
  KL.registerWidget('c8-reaction-rate/rate-lab', rateLab);
})(typeof window === 'undefined' ? globalThis : window);
