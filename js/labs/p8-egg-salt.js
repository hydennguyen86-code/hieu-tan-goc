/* Phòng thử · KHTN 8 · p8-egg-salt · bài p8-buoyancy · kỹ năng p8-bu-float (Lô VD-13).
 * Adding salt spoon by spoon increases water density D_water = 1 000 + 14 * n (kg/m³), ignoring volume increase.
 * Simulated data ("số giả sử"):
 *   spoons in [0, 1, 2, 3, 4, 5] x egg in ['fresh' (1 028 kg/m³), 'old' (995 kg/m³)] -> 12 combos:
 *     n=0 (1 000): fresh sink,    old float
 *     n=1 (1 014): fresh sink,    old float
 *     n=2 (1 028): fresh suspend, old float   (EQUAL CASE: 1 028 = 1 028)
 *     n=3 (1 042): fresh float,   old float   (FIRST FRESH FLOAT: states egg mass unchanged, refutes Huy)
 *     n=4 (1 056): fresh float,   old float
 *     n=5 (1 070): fresh float,   old float
 * SVG: beaker with water level, egg positioned at bottom / middle / surface (data-state="sink|suspend|float"),
 * n countable small salt spoons (data-spoon="1..n"), shared density scale 980-1 080 kg/m³. font-size >= 22.
 * Base SVG does NOT reveal the 2-spoon answer (luật 18).
 * Hints never write out the calculation to the answer (luật 19). No parentheses on transfer options (luật 18).
 * Question ids xp-es-* are new and appear in no lesson.
 * Nguồn tham khảo: REPO-GOC commit 8f71218 (lessons/p8-buoyancy/lesson.js và widget float-sink), SGK KHTN 8 Kết nối tri thức
 * (bài Lực đẩy Ác-si-mét — chưa đối chiếu số trang cụ thể), bảng tra khối lượng riêng dung dịch muối NaCl theo nồng độ
 * (Engineering ToolBox / tài liệu phổ thông đại học) và khuyến cáo an toàn thực phẩm về thử trứng của USDA FSIS
 * (đọc đối chiếu ngày 19/12/2026, chỉ lấy ý); lời, số giả sử, câu hỏi và hình SVG tự viết.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', MUTED = '#475569';
  var BLUE = '#0284c7', WATER = '#bae6fd', ORANGE = '#c2410c', EGG_FILL = '#fde68a', EGG_STROKE = '#b45309', GREEN = '#15803d', RED = '#b91c1c';

  var EGGS = {
    fresh: { d: 1028, vi: 'trứng tươi',   en: 'fresh egg', titleVi: 'Trứng tươi',   titleEn: 'Fresh egg' },
    old:   { d: 995,  vi: 'trứng để lâu', en: 'older egg', titleVi: 'Trứng để lâu', titleEn: 'Older egg' }
  };

  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }

  function fmtNum(n) {
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  }

  function calcState(dWater, dEgg) {
    if (dWater < dEgg) return 'sink';
    if (dWater === dEgg) return 'suspend';
    return 'float';
  }

  function drawSpoonIcon(x, y, idx) {
    var s = '<g data-spoon="' + idx + '">';
    // Spoon handle + bowl + tiny salt mound
    s += '<line x1="' + x + '" y1="' + y + '" x2="' + (x + 26) + '" y2="' + y + '" stroke="#64748b" stroke-width="3.5" stroke-linecap="round"/>';
    s += '<ellipse cx="' + (x + 34) + '" cy="' + y + '" rx="11" ry="6" fill="#cbd5e1" stroke="#64748b" stroke-width="1.8"/>';
    s += '<path d="M ' + (x + 25) + ' ' + (y - 2) + ' Q ' + (x + 34) + ' ' + (y - 12) + ' ' + (x + 43) + ' ' + (y - 2) + ' Z" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>';
    s += '</g>';
    return s;
  }

  function drawBase() {
    var s = '<rect width="400" height="444" rx="14" fill="#f8fafc"/>';
    s += T(200, 26, 'Cốc 500 ml nước lọc & trứng', '500 ml plain water & egg', { size: 22, weight: 800, fill: INK, anchor: 'middle' });

    // Beaker card
    s += '<rect x="14" y="64" width="372" height="222" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    // Beaker (left-center)
    s += '<rect x="48" y="128" width="136" height="142" rx="4" fill="' + WATER + '" opacity="0.8"/>';
    s += '<path d="M 48 90 L 48 270 L 184 270 L 184 90" fill="none" stroke="#334155" stroke-width="3" stroke-linejoin="round"/>';
    s += '<line x1="48" y1="128" x2="184" y2="128" stroke="' + BLUE + '" stroke-width="2.5"/>';
    // Fresh egg resting at bottom
    s += '<ellipse cx="116" cy="242" rx="22" ry="25" fill="' + EGG_FILL + '" stroke="' + EGG_STROKE + '" stroke-width="2.2"/>';

    // Single reference spoon on the right (does NOT reveal 2 spoons)
    s += T(288, 128, '1 thìa muối', '1 salt spoon', { size: 22, weight: 700, fill: INK, anchor: 'middle' });
    s += T(288, 182, '≈ 10 g', '≈ 10 g', { size: 22, weight: 700, fill: MUTED, anchor: 'middle' });
    s += '<line x1="252" y1="244" x2="292" y2="244" stroke="#64748b" stroke-width="4" stroke-linecap="round"/>';
    s += '<ellipse cx="304" cy="244" rx="14" ry="8" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/>';
    s += '<path d="M 292 241 Q 304 227 316 241 Z" fill="#ffffff" stroke="#94a3b8" stroke-width="1.4"/>';

    // Bottom claim box (Huy's misconception)
    s += '<rect x="14" y="298" width="372" height="134" rx="12" fill="#fee2e2" stroke="#fca5a5" stroke-width="2"/>';
    s += T(200, 328, 'Huy: Muối làm quả trứng nhẹ đi', 'Huy: Salt makes the egg lighter', { size: 22, weight: 800, fill: RED, anchor: 'middle' });
    s += T(200, 382, 'nên quả trứng sẽ nổi lên?', 'so the egg will float up?', { size: 22, weight: 800, fill: RED, anchor: 'middle' });
    return svg(400, 444, s);
  }

  // Floating egg: the part above the surface (y = 132) holds 1 − D trứng / D nước of the egg's volume.
  // Cap of a spheroid with vertical semi-axis R: V_cap / V = h²(3R − h) / (4R³); solve h by bisection.
  function floatCy(fracUnder) {
    var R = 25, target = 1 - fracUnder, lo = 0, hi = 2 * R;
    for (var i = 0; i < 40; i++) {
      var h = (lo + hi) / 2;
      if (h * h * (3 * R - h) / (4 * R * R * R) < target) lo = h; else hi = h;
    }
    return 132 - lo + R;
  }

  function drawModel(spoons, eggKey) {
    var egg = EGGS[eggKey];
    var dWater = 1000 + 14 * spoons;
    var dEgg = egg.d;
    var state = calcState(dWater, dEgg);
    var diff = Math.abs(dWater - dEgg);

    var stateVi = state === 'sink' ? 'Chìm' : (state === 'suspend' ? 'Lơ lửng' : 'Nổi');
    var stateEn = state === 'sink' ? 'Sinks' : (state === 'suspend' ? 'Suspends' : 'Floats');
    var stateCol = state === 'sink' ? RED : (state === 'suspend' ? ORANGE : GREEN);

    var s = '<rect width="400" height="548" rx="14" fill="#f8fafc"/>';
    var titleVi = (spoons === 0 ? 'Chưa thêm muối · ' : spoons + ' thìa muối · ') + egg.titleVi;
    var titleEn = (spoons === 0 ? 'No salt · ' : spoons + (spoons === 1 ? ' spoon salt · ' : ' spoons salt · ')) + egg.titleEn;
    s += T(200, 26, titleVi, titleEn, { size: 22, weight: 800, fill: INK, anchor: 'middle' });

    // Left panel: Beaker & Egg
    s += '<rect x="14" y="64" width="212" height="226" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    var waterOpacity = (0.55 + spoons * 0.08).toFixed(2);
    s += '<rect x="46" y="132" width="148" height="142" rx="4" fill="#7dd3fc" opacity="' + waterOpacity + '"/>';
    // Subtle dissolved salt specks
    for (var d = 0; d < spoons * 3; d++) {
      var sx = 58 + ((d * 37) % 124);
      var sy = 148 + ((d * 29) % 114);
      s += '<circle cx="' + sx + '" cy="' + sy + '" r="2" fill="#ffffff" opacity="0.85"/>';
    }
    // Egg positioned according to state
    var eggCy = state === 'sink' ? 248 : (state === 'suspend' ? 200 : floatCy(dEgg / dWater));
    s += '<ellipse data-egg="' + eggKey + '" data-state="' + state + '" cx="120" cy="' + eggCy + '" rx="22" ry="25" fill="' + EGG_FILL + '" stroke="' + EGG_STROKE + '" stroke-width="2.4"/>';
    // Water surface line and beaker walls drawn on top
    s += '<line x1="46" y1="132" x2="194" y2="132" stroke="' + BLUE + '" stroke-width="2.5"/>';
    s += '<path d="M 46 88 L 46 274 L 194 274 L 194 88" fill="none" stroke="#334155" stroke-width="3" stroke-linejoin="round"/>';

    // Right panel: Countable spoons (luật 36)
    s += '<rect x="234" y="64" width="152" height="226" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    s += T(310, 90, 'Muối đã hòa', 'Salt added', { size: 22, weight: 700, fill: INK, anchor: 'middle' });
    if (spoons === 0) {
      s += T(310, 196, 'Chưa thêm', 'None yet', { size: 22, weight: 700, fill: MUTED, anchor: 'middle' });
    } else {
      for (var i = 1; i <= spoons; i++) {
        var syPos = 136 + (i - 1) * 32;
        s += drawSpoonIcon(286, syPos, i);
      }
    }

    // Bottom panel: Shared scale 980 to 1 080 kg/m³ (3.4 px per kg/m³)
    s += '<rect x="14" y="302" width="372" height="234" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    s += T(200, 326, 'So khối lượng riêng (kg/m³)', 'Density comparison (kg/m³)', { size: 22, weight: 800, fill: INK, anchor: 'middle' });

    // Water density bar
    s += T(28, 378, 'D nước: ' + fmtNum(dWater), 'Water: ' + fmtNum(dWater), { size: 22, weight: 800, fill: BLUE, anchor: 'start' });
    s += T(372, 378, stateVi, stateEn, { size: 22, weight: 800, fill: stateCol, anchor: 'end' });
    var wWater = Math.round((dWater - 980) * 3.4);
    s += '<rect x="30" y="408" width="340" height="16" rx="6" fill="#e2e8f0"/>';
    s += '<rect data-bar="water" data-density="' + dWater + '" x="30" y="408" width="' + wWater + '" height="16" rx="6" fill="' + BLUE + '"/>';

    // Egg density bar
    s += T(28, 452, 'D trứng: ' + fmtNum(dEgg), 'Egg: ' + fmtNum(dEgg), { size: 22, weight: 800, fill: EGG_STROKE, anchor: 'start' });
    var diffVi = diff === 0 ? 'Bằng nhau' : 'Chênh: ' + diff;
    var diffEn = diff === 0 ? 'Equal' : 'Gap: ' + diff;
    s += T(372, 452, diffVi, diffEn, { size: 22, weight: 700, fill: MUTED, anchor: 'end' });
    var wEgg = Math.round((dEgg - 980) * 3.4);
    s += '<rect x="30" y="482" width="340" height="16" rx="6" fill="#e2e8f0"/>';
    s += '<rect data-bar="egg" data-density="' + dEgg + '" x="30" y="482" width="' + wEgg + '" height="16" rx="6" fill="' + ORANGE + '"/>';

    // Shared scale ticks (980, 1 030, 1 080)
    s += '<text x="30" y="524" text-anchor="start" font-size="22" font-weight="700" fill="' + MUTED + '">980</text>';
    s += '<text x="200" y="524" text-anchor="middle" font-size="22" font-weight="700" fill="' + MUTED + '">1 030</text>';
    s += '<text x="370" y="524" text-anchor="end" font-size="22" font-weight="700" fill="' + MUTED + '">1 080</text>';

    return svg(400, 548, s);
  }

  KL.labs.define({
    id: 'p8-egg-salt',
    lesson: 'p8-buoyancy',
    skill: 'p8-bu-float',
    minutes: [1, 3, 2],
    use: B('Hòa từng thìa muối vào cốc 500 ml nước để thấy khối lượng riêng của nước tăng dần theo D = 1 000 + 14 · n (kg/m³), làm trứng tươi lần lượt chìm, lơ lửng rồi nổi trong khi khối lượng quả trứng không đổi.',
      'Dissolve salt spoon by spoon in 500 ml of water to raise water density D = 1 000 + 14 · n (kg/m³), shifting a fresh egg from sinking to suspended to floating while the egg’s mass stays unchanged.'),
    hero: {
      tag: B('Hòa muối và lực đẩy Ác-si-mét', 'Salt water & buoyancy'),
      question: B('Quả trứng chìm trong nước, cho thêm muối thì nó có nổi lên không? Vì sao?',
        'An egg sinks in plain water—if you add salt, will it float? Why?'),
      lead: B('Chọn số thìa muối đã tan hết và loại trứng (số giả sử) để so khối lượng riêng của nước với của trứng trên cùng thang đo.',
        'Pick the number of dissolved salt spoons and egg type (simulated) to compare water density and egg density on a shared scale.')
    },
    base: {
      text: B('Trong cốc có 500 ml nước lọc và một quả trứng tươi nằm ở đáy (số giả sử). Mỗi thìa muối nặng khoảng 10 g. Bạn Huy nói: "Muối làm quả trứng nhẹ đi nên trứng sẽ nổi."',
        'A beaker holds 500 ml of plain water with a fresh egg resting on the bottom (simulated). Each spoon of salt weighs about 10 g. Huy says: "Salt makes the egg lighter, so the egg will float."'),
      draw: drawBase,
      alt: B('Cốc 500 ml nước lọc có quả trứng tươi nằm dưới đáy, bên cạnh là một thìa muối khoảng 10 g và nhận xét của Huy.',
        'A 500 ml beaker of plain water with a fresh egg on the bottom, a 10 g salt spoon beside it, and Huy’s claim.')
    },
    predict: {
      question: B('Cần khoảng mấy thìa muối để quả trứng tươi lơ lửng giữa cốc?',
        'About how many spoons of salt are needed to suspend the fresh egg mid-beaker?'),
      options: [
        B('Khoảng 2 thìa muối', 'About 2 spoons of salt'),
        B('Chỉ cần một hạt muối', 'Just one grain of salt'),
        B('Bao nhiêu cũng không nổi', 'It will never float')
      ],
      answer: 0
    },
    model: {
      title: B('Chọn số thìa muối đã tan và loại trứng', 'Choose dissolved salt spoons and egg type'),
      keep: B('Giữ nguyên 500 ml nước, bỏ qua phần thể tích nước tăng thêm khi hòa muối và coi muối tan hết theo D = 1 000 + 14 · n kg/m³ (số giả sử).',
        'Keep 500 ml of water, ignore the slight volume increase when salt dissolves, and model D = 1 000 + 14 · n kg/m³ (simulated).'),
      controls: [
        {
          id: 'spoons', kind: 'choice',
          label: B('Số thìa muối đã tan (n)', 'Dissolved salt spoons (n)'),
          values: [0, 1, 2, 3, 4, 5], start: 0,
          text: function (val) {
            if (val === 0) return B('Chưa thêm', 'No salt');
            return B(val + ' thìa', val + (val === 1 ? ' spoon' : ' spoons'));
          },
          spec: {
            change: B('số thìa muối (mỗi thìa khoảng 10 g) đã hòa tan hết trong cốc nước', 'number of salt spoons (about 10 g each) fully dissolved in the water'),
            unit: B('thìa', 'spoons'),
            range: B('chưa thêm muối hoặc từ 1 đến 5 thìa', 'no salt or 1 to 5 spoons'),
            keep: B('cùng quả trứng đã chọn, 500 ml nước và khối lượng trứng không đổi', 'same chosen egg, 500 ml of water, and constant egg mass'),
            rule: B('thêm mỗi thìa muối làm khối lượng riêng nước tăng thêm 14 kg/m³ theo D = 1 000 + 14 · n, còn khối lượng quả trứng không đổi',
              'each spoon of salt raises water density by 14 kg/m³ via D = 1 000 + 14 · n while the egg’s mass stays unchanged')
          }
        },
        {
          id: 'egg', kind: 'choice',
          label: B('Loại trứng thả vào cốc', 'Type of egg in the beaker'),
          values: ['fresh', 'old'], start: 'fresh',
          text: function (val) {
            return val === 'fresh'
              ? B('Trứng tươi (1 028)', 'Fresh egg (1 028)')
              : B('Trứng để lâu (995)', 'Older egg (995)');
          },
          spec: {
            change: B('khối lượng riêng trung bình của quả trứng do kích thước buồng khí bên trong', 'average density of the egg due to its internal air pocket size'),
            unit: B('kg/m³', 'kg/m³'),
            range: B('trứng tươi 1 028 kg/m³ hoặc trứng để lâu 995 kg/m³', 'fresh egg 1 028 kg/m³ or older egg 995 kg/m³'),
            keep: B('số thìa muối n và công thức D nước trong cốc', 'number of salt spoons n and water density formula'),
            rule: B('trứng để lâu có buồng khí lớn hơn nên khối lượng riêng nhỏ hơn 1 000 kg/m³ và nổi ngay trong nước lọc',
              'an older egg has a larger air pocket, so its density is below 1 000 kg/m³ and it floats even in plain water')
          }
        }
      ],
      draw: function (v) { return drawModel(v.spoons, v.egg); },
      alt: function (v) {
        var egg = EGGS[v.egg];
        var dWater = 1000 + 14 * v.spoons;
        var state = calcState(dWater, egg.d);
        var stateVi = state === 'sink' ? 'chìm dưới đáy' : (state === 'suspend' ? 'lơ lửng giữa cốc' : 'nổi một phần trên mặt nước');
        var stateEn = state === 'sink' ? 'sinking on the bottom' : (state === 'suspend' ? 'suspended mid-beaker' : 'floating partially above the surface');
        var saltVi = v.spoons === 0 ? 'chưa thêm muối' : v.spoons + ' thìa muối';
        var saltEn = v.spoons === 0 ? 'no salt added' : v.spoons + (v.spoons === 1 ? ' spoon of salt' : ' spoons of salt');
        return B('Cốc nước với ' + saltVi + ' (D nước = ' + fmtNum(dWater) + ' kg/m³) và ' + egg.vi + ' (D trứng = ' + fmtNum(egg.d) + ' kg/m³): trứng đang ' + stateVi + '.',
          'Beaker with ' + saltEn + ' (water D = ' + fmtNum(dWater) + ' kg/m³) and ' + egg.en + ' (egg D = ' + fmtNum(egg.d) + ' kg/m³): egg is ' + stateEn + '.');
      },
      readout: function (v) {
        var n = v.spoons;
        var egg = EGGS[v.egg];
        var dWater = 1000 + 14 * n;
        var dEgg = egg.d;
        var state = calcState(dWater, dEgg);
        var diff = Math.abs(dWater - dEgg);

        var saltVi = n === 0 ? 'Chưa thêm thìa muối nào' : 'Hòa ' + n + ' thìa muối';
        var saltEn = n === 0 ? 'No salt added' : 'With ' + n + (n === 1 ? ' spoon of salt' : ' spoons of salt');
        var stateVi = state === 'sink' ? 'chìm' : (state === 'suspend' ? 'lơ lửng' : 'nổi');
        var stateEn = state === 'sink' ? 'sinks' : (state === 'suspend' ? 'suspends' : 'floats');
        var diffTextVi = diff === 0 ? 'hai khối lượng riêng bằng nhau' : 'chênh lệch ' + diff + ' kg/m³';
        var diffTextEn = diff === 0 ? 'equal densities' : 'difference ' + diff + ' kg/m³';

        var line1 = B(saltVi + ' (số giả sử): D nước = ' + fmtNum(dWater) + ' kg/m³, ' + egg.vi + ' có D trứng = ' + fmtNum(dEgg) + ' kg/m³, ' + diffTextVi + ' → trứng ' + stateVi + '.',
          saltEn + ' (simulated): water D = ' + fmtNum(dWater) + ' kg/m³, ' + egg.en + ' has egg D = ' + fmtNum(dEgg) + ' kg/m³, ' + diffTextEn + ' → egg ' + stateEn + '.');

        var line2;
        if (state === 'sink') {
          line2 = B('D nước nhỏ hơn D trứng nên lực đẩy Ác-si-mét khi trứng ngập hết nhỏ hơn trọng lượng quả trứng, trứng chìm xuống đáy.',
            'Water density is less than egg density, so the buoyant force when fully submerged is smaller than the egg’s weight and it sinks.');
        } else if (state === 'suspend') {
          line2 = B('Ca bằng nhau: D nước bằng đúng D trứng (1 028 = 1 028 kg/m³), lực đẩy Ác-si-mét khi trứng ngập hết bằng trọng lượng quả trứng nên trứng lơ lửng giữa cốc.',
            'Equal case: water density equals egg density (1 028 = 1 028 kg/m³), so full-submersion buoyant force equals weight and the egg stays suspended.');
        } else if (v.egg === 'fresh' && n === 3) {
          line2 = B('D nước lớn hơn D trứng nên trứng nổi lên và chỉ ngập một phần. Khối lượng quả trứng không đổi ở mọi lần thử; muối không làm trứng nhẹ đi mà làm nước đặc hơn.',
            'Water density exceeds egg density, so the egg floats partially submerged. The egg’s mass never changes—salt does not make the egg lighter, it makes the water denser.');
        } else if (v.egg === 'old' && n === 0) {
          line2 = B('Trứng để lâu có buồng khí lớn hơn nên D trứng nhỏ hơn D nước lọc; D nước lớn hơn D trứng nên trứng nổi lên và chỉ ngập một phần ngay khi chưa thêm muối.',
            'An older egg has a larger air pocket, so its density is below plain water; water density exceeds egg density, so it floats partially submerged even with no salt.');
        } else {
          line2 = B('D nước lớn hơn D trứng nên trứng nổi lên và chỉ ngập một phần trên mặt nước; khối lượng quả trứng vẫn không đổi.',
            'Water density exceeds egg density, so the egg floats partially above the surface; the egg’s mass remains unchanged.');
        }
        return [line1, line2];
      }
    },
    explain: {
      title: B('So khối lượng riêng của chất lỏng với của vật', 'Compare liquid density with object density'),
      lines: [
        B('Một vật đặc ngập hoàn toàn trong chất lỏng sẽ nổi lên khi D chất lỏng > D vật, lơ lửng khi D chất lỏng = D vật và chìm khi D chất lỏng < D vật. Ở đây, so sánh khối lượng riêng là điều kiện cần và đủ vì khối lượng riêng trung bình của quả trứng không đổi.',
          'A solid object fully submerged in a liquid floats up when liquid density > object density, stays suspended when equal, and sinks when smaller. Comparing densities is both necessary and sufficient here because the egg’s average density is constant.'),
        B('Muối không làm quả trứng nhẹ đi. Khi hòa tan muối, nước trở nên nặng hơn trong cùng một thể tích (D nước tăng lên), làm lực đẩy Ác-si-mét khi trứng ngập hết lớn hơn.',
          'Salt does not make the egg lighter. Dissolving salt packs more mass into the same volume of water (higher water density), increasing the buoyant force when submerged.'),
        B('Ngoài đời: thử độ tươi của trứng bằng cốc nước lọc không muối (trứng tươi chìm, trứng để lâu có thể nổi); nước biển mặn có khối lượng riêng lớn hơn nước sông nên đỡ người bơi dễ hơn; khi ngâm muối dưa cà, nước muối đậm cũng làm rau quả dễ nổi lên trên mặt.',
          'In daily life: test egg freshness in plain water (fresh eggs sink, older eggs may float); salty seawater is denser than river water and supports swimmers more easily; strong brine also lifts pickled vegetables.')
      ],
      limit: B('Số liệu trong bài là số giả sử; công thức D = 1 000 + 14 · n chỉ gần đúng khi lượng muối ít và tan hết (cho quá nhiều muối sẽ không tan hết). Trứng thật mỗi quả mỗi khác và ngoài đời rất khó giữ trứng lơ lửng ổn định. Lưu ý an toàn thực phẩm: trứng nổi trong nước lọc chỉ cho thấy trứng đã để lâu, phép thử này không đủ để biết trứng còn ăn được hay đã hỏng; cần đập trứng ra bát để nhìn và ngửi, tuyệt đối không ăn trứng có mùi lạ.',
        'Numbers are simulated; D = 1 000 + 14 · n is an approximation only for small amounts of fully dissolved salt (excess salt stops dissolving). Real eggs vary and neutral buoyancy is hard to hold steady. Food safety note: floating in plain water only shows an egg is older—it is not enough to judge whether it is safe to eat; crack it open to look and smell, and never eat an egg with an off odor.')
    },
    transfer: [
      {
        id: 'xp-es-calc',
        question: B('Theo công thức D = 1 000 + 14 · n (kg/m³) của bài (số giả sử, n là số nguyên thìa muối tan hết), một vật đặc có khối lượng riêng 1 050 kg/m³ cần ít nhất mấy thìa muối thì nổi lên?',
          'Using the lab’s formula D = 1 000 + 14 · n (kg/m³, simulated, whole dissolved spoons n), what is the fewest spoons of salt needed for a solid object of density 1 050 kg/m³ to float?'),
        options: [
          { text: B('4 thìa', '4 spoons') },
          { text: B('3 thìa', '3 spoons'),
            hint: B('Hãy thay n = 3 vào công thức D nước rồi so với 1 050 kg/m³: nước đã đặc hơn vật chưa?',
              'Plug n = 3 into the water density formula and compare with 1 050 kg/m³: is the water denser than the object yet?') },
          { text: B('5 thìa', '5 spoons'),
            hint: B('Với 5 thìa vật nổi được, nhưng đề hỏi số thìa ít nhất; hãy kiểm thử số thìa ngay trước 5.',
              'With 5 spoons the object floats, but the question asks for the fewest spoons—check one spoon fewer.') },
          { text: B('50 thìa', '50 spoons'),
            hint: B('Mỗi thìa muối làm D nước tăng 14 kg/m³, không phải tăng 1 kg/m³; con kiểm lại số bước tăng cần thiết.',
              'Each spoon raises water density by 14 kg/m³, not 1 kg/m³; recheck how many steps are needed.') }
        ],
        correct: 0,
        proof: B('Với n = 3 thìa, D nước = 1 000 + 14 · 3 = 1 042 kg/m³ < 1 050 kg/m³ (vật vẫn chìm). Với n = 4 thìa, D nước = 1 000 + 14 · 4 = 1 056 kg/m³ > 1 050 kg/m³ nên vật nổi lên. Vậy cần ít nhất 4 thìa.',
          'At n = 3 spoons, water density is 1 000 + 14 × 3 = 1 042 kg/m³ < 1 050 kg/m³ (still sinks). At n = 4 spoons, water density is 1 000 + 14 × 4 = 1 056 kg/m³ > 1 050 kg/m³ (floats). So at least 4 spoons are needed.')
      },
      {
        id: 'xp-es-error',
        question: B('Huy nói: "Trứng nổi vì muối làm quả trứng nhẹ đi." Nhận xét nào đúng?',
          'Huy says: "The egg floats because salt makes the egg lighter." Which statement is right?'),
        options: [
          { text: B('Sai; khối lượng trứng không đổi, muối làm khối lượng riêng của nước tăng nên lực đẩy khi trứng ngập hết lớn hơn',
            'Wrong; the egg’s mass stays unchanged, and salt raises water density so the full-submersion buoyant force grows') },
          { text: B('Đúng; muối bám quanh vỏ kéo quả trứng nhẹ bớt lại nên trọng lượng quả trứng giảm nhỏ hơn lực đẩy của nước',
            'Right; salt sticking to the shell makes the egg lighter so its weight drops below the water’s upward push'),
            hint: B('Trứng có mất bớt chất bên trong hay nhẹ đi khi thả vào nước muối không? Đại lượng nào thật sự tăng lên?',
              'Does the egg lose mass when placed in salt water? Which quantity actually increases?') },
          { text: B('Sai; muối không đổi khối lượng riêng của nước, chỉ làm nước ấm lên nên quả trứng tự nổi lên trên mặt nước',
            'Wrong; salt does not change water density, it only warms the water so the egg rises to the surface'),
            hint: B('Khi hòa tan thêm muối vào cùng 500 ml nước, khối lượng của phần nước muối đó tăng hay giữ nguyên?',
              'When salt dissolves in the same 500 ml of water, does the mass of the liquid increase or stay the same?') },
          { text: B('Sai; khối lượng trứng tăng thêm khi ngấm muối qua vỏ nên quả trứng tự đẩy mặt nước xuống để nổi lên trên',
            'Wrong; the egg gains mass by absorbing salt through its shell, pushing the water down to float upward'),
            hint: B('Nếu một vật nặng thêm trong cùng thể tích thì nó sẽ dễ chìm hơn hay dễ nổi hơn?',
              'If an object becomes heavier with the same volume, does it sink more easily or float more easily?') }
        ],
        correct: 0,
        proof: B('Khối lượng quả trứng không đổi. Hòa muối làm khối lượng riêng của nước tăng lên nên lực đẩy Ác-si-mét khi trứng ngập hết lớn hơn trọng lượng trứng, đẩy trứng nổi lên.',
          'The egg’s mass does not change. Dissolving salt raises water density, making the buoyant force when submerged exceed the egg’s weight.')
      },
      {
        id: 'xp-es-test',
        question: B('Muốn so độ tươi của 3 quả trứng cho công bằng bằng nước, nên làm thế nào?',
          'How should you fairly compare the freshness of 3 eggs using water?'),
        options: [
          { text: B('Thả lần lượt từng quả vào cùng một cốc nước lọc không muối',
            'Place each egg one by one into the same beaker of plain unsalted water') },
          { text: B('Thả mỗi quả vào một cốc nước có lượng muối pha khác nhau',
            'Place each egg into a separate beaker with a different amount of salt'),
            hint: B('Nếu vừa đổi quả trứng vừa đổi lượng muối trong nước thì có biết quả nào nổi là do để lâu hay do nước mặn không?',
              'If both the egg and the salt amount change, how could you tell whether floating is from age or salty water?') },
          { text: B('Đun một nồi nước thật nóng rồi thả cả ba quả vào cho nhanh',
            'Heat a pot of very hot water and drop all three eggs in together'),
            hint: B('Nước nóng có thể làm chín trứng và đổi tính chất nước; phép thử độ tươi cần nước lọc bình thường.',
              'Hot water can cook the eggs and change water properties; freshness testing needs plain room-temperature water.') },
          { text: B('Chỉ nhìn màu vỏ bên ngoài của từng quả mà không cần thử nước',
            'Only inspect the outside shell color of each egg without using water'),
            hint: B('Màu vỏ phụ thuộc giống gà chứ không cho biết kích thước buồng khí bên trong quả trứng.',
              'Shell color depends on the hen breed, not on the size of the internal air pocket.') }
        ],
        correct: 0,
        proof: B('Để so sánh công bằng, cần giữ giống nhau chất lỏng (cùng một cốc nước lọc không muối) và chỉ đổi quả trứng cần thử. Nhớ rằng trứng nổi chỉ báo trứng để lâu, vẫn cần đập ra kiểm tra mùi và hình dạng trước khi ăn.',
          'For a fair comparison, keep the liquid identical (plain unsalted water) and vary only the egg. Remember floating only shows age—still crack, look, and smell before eating.')
      }
    ],
    done: B('Vật đặc ngập hoàn toàn trong chất lỏng nổi lên khi D chất lỏng > D vật, lơ lửng khi bằng nhau và chìm khi nhỏ hơn. Muối không làm trứng nhẹ đi mà làm tăng khối lượng riêng của nước; khi thử trứng bằng nước lọc, trứng nổi chỉ cho thấy trứng để lâu chứ chưa đủ để kết luận còn ăn được.',
      'A fully submerged solid floats when liquid density > object density, suspends when equal, and sinks when smaller. Salt makes the water denser rather than making the egg lighter; floating in plain water only shows an egg is older, not whether it is safe to eat.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);
