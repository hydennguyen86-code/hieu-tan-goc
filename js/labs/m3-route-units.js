/* Phòng thử · Toán 3 · m3-route-units · bài m3-km · kỹ năng km-convert (Lô VD-5).
 * Comparing routes with mixed units (km and m): convert to the same unit before adding or comparing.
 * Simulated distances ("Số giả sử"):
 *   Market route (fixed): 400 m + 350 m + 300 m = 1 050 m.
 *   Bridge route (adjustable): b1 in [900, 970, 1000] x b2 in [50, 80, 100] -> 9 combos.
 * Equal cases: (970, 80) -> 1 050 m and (1000, 50) -> 1 050 m.
 * Grade 3 rules: font-size >= 22 in 400 px viewBox; no %, no decimals, no >=/<=.
 * Hints never write out the calculation to the answer (luật 19).
 * Question ids xp-ru-* are new and appear in no lesson.
 * Nguồn tham khảo: SGK Toán 2 KNTT Bài 55 (Ki-lô-mét) & Toán 3 KNTT Bài 30 (Mi-li-mét), REPO-GOC commit 8f71218 (lessons/m3-km/lesson.js); lời, số giả sử, câu hỏi và hình SVG tự viết.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', MUTED = '#475569';
  var BLUE = '#1d4ed8', ORANGE = '#c2410c', GREEN = '#15803d';

  var MARKET_SEGS = [400, 350, 300];
  var MARKET_TOTAL = 1050;
  var SCALE = 0.3; // 1 100 m -> 330 px (x from 35 to 365)

  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }
  function fmt(n) {
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  }
  function r1(x) { return Math.round(x * 10) / 10; }

  function drawBase() {
    var s = '<rect width="400" height="380" rx="14" fill="#f8fafc"/>';
    s += T(200, 28, 'Hai đường đi học (số giả sử)', 'Two routes to school (sim.)', { size: 22, weight: 800, fill: INK, anchor: 'middle' });

    // Top schematic: Market route (3 segments, no total shown to avoid spoiling prediction)
    s += T(24, 80, 'Qua chợ (3 đoạn)', 'Via market (3 parts)', { size: 22, weight: 800, fill: BLUE, anchor: 'start' });
    s += '<line x1="34" y1="152" x2="146" y2="152" stroke="' + BLUE + '" stroke-width="6" stroke-linecap="round"/>';
    s += '<line x1="146" y1="152" x2="256" y2="152" stroke="#3b82f6" stroke-width="6" stroke-linecap="round"/>';
    s += '<line x1="256" y1="152" x2="366" y2="152" stroke="' + BLUE + '" stroke-width="6" stroke-linecap="round"/>';
    s += '<circle cx="34" cy="152" r="6" fill="' + INK + '"/><circle cx="146" cy="152" r="5" fill="#fff" stroke="' + BLUE + '" stroke-width="3"/>';
    s += '<circle cx="256" cy="152" r="5" fill="#fff" stroke="' + BLUE + '" stroke-width="3"/><circle cx="366" cy="152" r="6" fill="' + INK + '"/>';
    s += '<text x="90" y="138" font-size="22" font-weight="800" fill="' + BLUE + '" text-anchor="middle">400 m</text>';
    s += '<text x="201" y="138" font-size="22" font-weight="800" fill="' + BLUE + '" text-anchor="middle">350 m</text>';
    s += '<text x="311" y="138" font-size="22" font-weight="800" fill="' + BLUE + '" text-anchor="middle">300 m</text>';

    // Bottom schematic: Bridge route (2 segments: 1 km and 80 m)
    s += T(24, 194, 'Qua cầu (2 đoạn)', 'Via bridge (2 parts)', { size: 22, weight: 800, fill: ORANGE, anchor: 'start' });
    s += '<line x1="34" y1="264" x2="244" y2="264" stroke="' + ORANGE + '" stroke-width="6" stroke-linecap="round"/>';
    s += '<line x1="244" y1="264" x2="366" y2="264" stroke="#f97316" stroke-width="6" stroke-linecap="round"/>';
    s += '<circle cx="34" cy="264" r="6" fill="' + INK + '"/><circle cx="244" cy="264" r="5" fill="#fff" stroke="' + ORANGE + '" stroke-width="3"/>';
    s += '<circle cx="366" cy="264" r="6" fill="' + INK + '"/>';
    s += '<text x="139" y="250" font-size="22" font-weight="800" fill="' + ORANGE + '" text-anchor="middle">1 km</text>';
    s += '<text x="305" y="250" font-size="22" font-weight="800" fill="' + ORANGE + '" text-anchor="middle">80 m</text>';

    s += T(200, 298, 'Đường nào ngắn hơn?', 'Which route is shorter?', { size: 22, weight: 800, fill: GREEN, anchor: 'middle' });
    s += T(200, 346, 'Sơ đồ, không vẽ theo tỉ lệ', 'Sketch, not to scale', { size: 22, weight: 700, fill: MUTED, anchor: 'middle' });
    return svg(400, 380, s);
  }

  function drawModel(b1, b2) {
    var bridgeTotal = b1 + b2;
    var diff = bridgeTotal - MARKET_TOTAL;
    var x0 = 35;
    var s = '<rect width="400" height="466" rx="14" fill="#f8fafc"/>';
    s += T(200, 28, 'So độ dài cùng đơn vị mét', 'Compare lengths in metres', { size: 22, weight: 800, fill: INK, anchor: 'middle' });

    // Proportional route 1: Market (400 + 350 + 300 = 1 050 m -> 120 + 105 + 90 = 315 px)
    var yM = 112;
    var m1 = r1(MARKET_SEGS[0] * SCALE);
    var m2 = r1(MARKET_SEGS[1] * SCALE);
    var m3 = r1(MARKET_SEGS[2] * SCALE);
    s += T(x0, 74, 'Đường qua chợ', 'Via market', { size: 22, weight: 800, fill: BLUE, anchor: 'start' });
    s += '<line data-seg="m1" data-m="400" x1="' + x0 + '" y1="' + yM + '" x2="' + r1(x0 + m1) + '" y2="' + yM + '" stroke="' + BLUE + '" stroke-width="8" stroke-linecap="butt"/>';
    s += '<line data-seg="m2" data-m="350" x1="' + r1(x0 + m1) + '" y1="' + yM + '" x2="' + r1(x0 + m1 + m2) + '" y2="' + yM + '" stroke="#3b82f6" stroke-width="8" stroke-linecap="butt"/>';
    s += '<line data-seg="m3" data-m="300" x1="' + r1(x0 + m1 + m2) + '" y1="' + yM + '" x2="' + r1(x0 + m1 + m2 + m3) + '" y2="' + yM + '" stroke="' + BLUE + '" stroke-width="8" stroke-linecap="butt"/>';
    s += '<circle cx="' + x0 + '" cy="' + yM + '" r="5" fill="' + INK + '"/>';
    s += '<circle cx="' + r1(x0 + m1) + '" cy="' + yM + '" r="4.5" fill="#fff" stroke="' + BLUE + '" stroke-width="2.5"/>';
    s += '<circle cx="' + r1(x0 + m1 + m2) + '" cy="' + yM + '" r="4.5" fill="#fff" stroke="' + BLUE + '" stroke-width="2.5"/>';
    s += '<circle cx="' + r1(x0 + m1 + m2 + m3) + '" cy="' + yM + '" r="5" fill="' + INK + '"/>';
    s += '<text x="' + r1(x0 + m1 / 2) + '" y="' + (yM + 26) + '" font-size="22" font-weight="700" fill="' + BLUE + '" text-anchor="middle">400</text>';
    s += '<text x="' + r1(x0 + m1 + m2 / 2) + '" y="' + (yM + 26) + '" font-size="22" font-weight="700" fill="' + BLUE + '" text-anchor="middle">350</text>';
    s += '<text x="' + r1(x0 + m1 + m2 + m3 / 2) + '" y="' + (yM + 26) + '" font-size="22" font-weight="700" fill="' + BLUE + '" text-anchor="middle">300</text>';

    // Proportional route 2: Bridge (b1 + b2)
    var yB = 204;
    var w1 = r1(b1 * SCALE);
    var w2 = r1(b2 * SCALE);
    s += T(x0, 166, 'Đường qua cầu', 'Via bridge', { size: 22, weight: 800, fill: ORANGE, anchor: 'start' });
    s += '<line data-seg="b1" data-m="' + b1 + '" x1="' + x0 + '" y1="' + yB + '" x2="' + r1(x0 + w1) + '" y2="' + yB + '" stroke="' + ORANGE + '" stroke-width="8" stroke-linecap="butt"/>';
    s += '<line data-seg="b2" data-m="' + b2 + '" x1="' + r1(x0 + w1) + '" y1="' + yB + '" x2="' + r1(x0 + w1 + w2) + '" y2="' + yB + '" stroke="#fb923c" stroke-width="8" stroke-linecap="butt"/>';
    s += '<circle cx="' + x0 + '" cy="' + yB + '" r="5" fill="' + INK + '"/>';
    s += '<circle cx="' + r1(x0 + w1) + '" cy="' + yB + '" r="4.5" fill="#fff" stroke="' + ORANGE + '" stroke-width="2.5"/>';
    s += '<circle cx="' + r1(x0 + w1 + w2) + '" cy="' + yB + '" r="5" fill="' + INK + '"/>';
    var b1Lbl = b1 === 1000 ? '1 km = 1 000 m' : (fmt(b1) + ' m');
    s += '<text x="' + r1(x0 + w1 / 2) + '" y="' + (yB + 28) + '" font-size="22" font-weight="700" fill="' + ORANGE + '" text-anchor="middle">' + b1Lbl + '</text>';
    s += '<text x="384" y="' + (yB + 28) + '" font-size="22" font-weight="700" fill="#ea580c" text-anchor="end">+' + b2 + ' m</text>';

    // Divider
    s += '<line x1="20" y1="250" x2="380" y2="250" stroke="#cbd5e1" stroke-width="2"/>';

    // Total bars (same scale: 0.3 px/m)
    var barMW = r1(MARKET_TOTAL * SCALE);
    var barBW = r1(bridgeTotal * SCALE);
    s += T(x0, 276, 'Tổng qua chợ: ' + fmt(MARKET_TOTAL) + ' m', 'Market total: ' + fmt(MARKET_TOTAL) + ' m', { size: 22, weight: 800, fill: BLUE, anchor: 'start' });
    s += '<rect data-bar="market" data-m="' + MARKET_TOTAL + '" x="' + x0 + '" y="304" width="' + barMW + '" height="18" rx="6" fill="#60a5fa" stroke="' + BLUE + '" stroke-width="2"/>';

    s += T(x0, 350, 'Tổng qua cầu: ' + fmt(bridgeTotal) + ' m', 'Bridge total: ' + fmt(bridgeTotal) + ' m', { size: 22, weight: 800, fill: ORANGE, anchor: 'start' });
    s += '<rect data-bar="bridge" data-m="' + bridgeTotal + '" x="' + x0 + '" y="378" width="' + barBW + '" height="18" rx="6" fill="#fb923c" stroke="' + ORANGE + '" stroke-width="2"/>';

    var cmpVi = diff === 0 ? 'Hai đường bằng nhau!' : (diff < 0 ? 'Qua cầu ngắn hơn ' + (-diff) + ' m' : 'Qua cầu dài hơn ' + diff + ' m');
    var cmpEn = diff === 0 ? 'Both routes equal!' : (diff < 0 ? 'Bridge shorter by ' + (-diff) + ' m' : 'Bridge longer by ' + diff + ' m');
    var cmpCol = diff === 0 ? GREEN : (diff < 0 ? ORANGE : BLUE);
    s += T(200, 424, cmpVi, cmpEn, { size: 22, weight: 800, fill: cmpCol, anchor: 'middle' });

    return svg(400, 466, s);
  }

  KL.labs.define({
    id: 'm3-route-units',
    lesson: 'm3-km',
    skill: 'km-convert',
    minutes: [1, 3, 2],
    use: B('Đổi độ dài hai đoạn đường qua cầu để thấy trước khi cộng hay so hai độ dài, cần đổi về cùng một đơn vị (1 km = 1 000 m).',
      'Change the two stretches of the bridge route to see why lengths are converted to the same unit (1 km = 1 000 m) before adding or comparing.'),
    hero: {
      tag: B('Đổi đơn vị trước khi so', 'Convert units before comparing'),
      question: B('Đường nào từ nhà tới trường ngắn hơn: đường qua chợ hay đường qua cầu?',
        'Which way from home to school is shorter: via the market or via the bridge?'),
      lead: B('Đổi hai đoạn đường qua cầu (số giả sử) rồi so tổng độ dài với đường qua chợ.',
        'Change the two stretches of the bridge route (simulated lengths) and compare totals with the market route.')
    },
    base: {
      text: B('Từ nhà Na tới trường có hai đường (số giả sử). Đường qua chợ gồm 3 đoạn: 400 m, 350 m và 300 m. Đường qua cầu gồm 2 đoạn: 1 km và 80 m. Bin nói: "Đường qua cầu chỉ có 1 với 80, cộng lại là 81, ngắn hơn nhiều."',
        'Na has two routes to school (simulated lengths). The market route has 3 stretches: 400 m, 350 m, and 300 m. The bridge route has 2 stretches: 1 km and 80 m. Bin says: "The bridge route is just 1 and 80, which makes 81, much shorter."'),
      draw: drawBase,
      alt: B('Sơ đồ hai đường giả sử: đường qua chợ gồm 3 đoạn 400 m, 350 m, 300 m; đường qua cầu gồm 2 đoạn 1 km và 80 m.',
        'Schematic of two simulated routes: market route 400 m, 350 m, 300 m; bridge route 1 km and 80 m.')
    },
    predict: {
      question: B('Theo con, đường nào từ nhà Na tới trường ngắn hơn?',
        'Which route from Na’s home to school is shorter?'),
      options: [
        B('Đường qua chợ ngắn hơn', 'The market route is shorter'),
        B('Đường qua cầu ngắn hơn', 'The bridge route is shorter'),
        B('Hai đường dài bằng nhau', 'Both routes are equal in length')
      ],
      answer: 0
    },
    model: {
      title: B('Đổi độ dài hai đoạn của đường qua cầu', 'Change the two stretches of the bridge route'),
      keep: B('Giữ nguyên đường qua chợ gồm 3 đoạn: 400 m + 350 m + 300 m = 1 050 m (số giả sử).',
        'Keep the market route fixed at 400 m + 350 m + 300 m = 1 050 m (simulated).'),
      controls: [
        {
          id: 'b1', kind: 'choice',
          label: B('Đoạn đầu đường qua cầu', 'First stretch via bridge'),
          values: [900, 970, 1000], start: 1000,
          text: function (n) {
            return n === 1000 ? B('1 km = 1 000 m', '1 km = 1 000 m') : B(n + ' m', n + ' m');
          },
          spec: {
            change: B('độ dài đoạn đầu của đường qua cầu', 'length of the first stretch via the bridge'),
            unit: B('mét (hoặc 1 km = 1 000 m)', 'metres (or 1 km = 1 000 m)'),
            range: B('900 m, 970 m hoặc 1 km (1 000 m)', '900 m, 970 m, or 1 km (1 000 m)'),
            keep: B('đường qua chợ 1 050 m và đoạn sau đường qua cầu', 'the 1 050 m market route and the second bridge stretch'),
            rule: B('đoạn đầu càng dài thì tổng đường qua cầu càng dài; 1 km đổi thành 1 000 m trước khi cộng', 'a longer first stretch makes the bridge route longer; convert 1 km to 1 000 m before adding')
          }
        },
        {
          id: 'b2', kind: 'choice',
          label: B('Đoạn sau đường qua cầu', 'Second stretch via bridge'),
          values: [50, 80, 100], start: 80,
          text: function (n) { return B(n + ' m', n + ' m'); },
          spec: {
            change: B('độ dài đoạn sau của đường qua cầu', 'length of the second stretch via the bridge'),
            unit: B('mét', 'metres'),
            range: B('50 m, 80 m hoặc 100 m', '50 m, 80 m, or 100 m'),
            keep: B('đường qua chợ 1 050 m và đoạn đầu đường qua cầu', 'the 1 050 m market route and the first bridge stretch'),
            rule: B('cộng thêm đoạn sau vào số mét của đoạn đầu để ra tổng độ dài đường qua cầu', 'add the second stretch in metres to the first stretch to get the bridge total')
          }
        }
      ],
      draw: function (v) { return drawModel(v.b1, v.b2); },
      alt: function (v) {
        var t = v.b1 + v.b2;
        return B('Đường qua chợ dài 1 050 m; đường qua cầu gồm ' + (v.b1 === 1000 ? '1 km (1 000 m)' : v.b1 + ' m') + ' và ' + v.b2 + ' m, tổng ' + fmt(t) + ' m.',
          'Market route is 1 050 m; bridge route is ' + (v.b1 === 1000 ? '1 km (1 000 m)' : v.b1 + ' m') + ' plus ' + v.b2 + ' m, total ' + fmt(t) + ' m.');
      },
      readout: function (v) {
        var t = v.b1 + v.b2;
        var diff = t - MARKET_TOTAL;
        var b1Txt = v.b1 === 1000 ? '1 km + ' + v.b2 + ' m = 1 000 m' : (fmt(v.b1) + ' m');
        var line1 = B('Đường qua cầu: ' + b1Txt + ' + ' + v.b2 + ' m = ' + fmt(t) + ' m (đường qua chợ: 1 050 m).',
          'Bridge route: ' + b1Txt + ' + ' + v.b2 + ' m = ' + fmt(t) + ' m (market route: 1 050 m).');
        var line2;
        if (diff === 0) {
          line2 = B('Hai đường dài bằng nhau (cùng bằng 1 050 m).',
            'Both routes are equal in length (both 1 050 m).');
        } else if (diff < 0) {
          line2 = B('Đường qua cầu ngắn hơn đường qua chợ ' + (-diff) + ' m.',
            'The bridge route is ' + (-diff) + ' m shorter than the market route.');
        } else {
          line2 = B('Đường qua cầu dài hơn đường qua chợ ' + diff + ' m.',
            'The bridge route is ' + diff + ' m longer than the market route.');
        }
        return [line1, line2];
      }
    },
    explain: {
      title: B('Đổi về cùng một đơn vị trước khi cộng hay so', 'Convert to the same unit before adding or comparing'),
      lines: [
        B('Không cộng thẳng số đo khác đơn vị: 1 km và 80 m không cho ra 81.',
          'Do not add numbers with different units: 1 km and 80 m do not make 81.'),
        B('Trước khi cộng hay so hai độ dài, cần đổi về cùng một đơn vị (chẳng hạn đổi 1 km = 1 000 m).',
          'Before adding or comparing two lengths, convert them to the same unit (such as 1 km = 1 000 m).'),
        B('Khi đổi ra mét: đường qua cầu gồm 1 000 m + 80 m = 1 080 m, dài hơn đường qua chợ 1 050 m đúng 30 m.',
          'In metres: the bridge route is 1 000 m + 80 m = 1 080 m, which is 30 m longer than the 1 050 m market route.')
      ],
      limit: B('Đường ngắn hơn chưa chắc đã đi nhanh hơn vì còn tùy đường đông, đèn đỏ hay dốc cầu. Bài này chỉ so độ dài quãng đường, và các độ dài trong bài là số giả sử.',
        'A shorter route is not guaranteed to be faster because of traffic, red lights, or bridge slopes. This lab compares distance only, using simulated lengths.')
    },
    transfer: [
      {
        id: 'xp-ru-sum',
        question: B('Một con đường (số giả sử) gồm hai đoạn: 1 km và 250 m. Con đường đó dài bao nhiêu mét?',
          'A simulated road has two stretches: 1 km and 250 m. How many metres long is the road?'),
        options: [
          { text: B('1 250 m', '1 250 m') },
          { text: B('251 m', '251 m'),
            hint: B('Con vừa cộng thẳng 1 với 250 khi hai đoạn đang khác đơn vị. Hãy đổi 1 km ra mét trước rồi mới cộng.',
              'You added 1 and 250 directly while the units differ. Convert 1 km to metres first, then add.') },
          { text: B('350 m', '350 m'),
            hint: B('1 km dài hơn 100 m rất nhiều. Con nhớ lại xem 1 km bằng bao nhiêu mét nhé.',
              '1 km is much longer than 100 m. Recall how many metres make 1 km.') },
          { text: B('1 025 m', '1 025 m'),
            hint: B('Con kiểm tra lại các chữ số của 250 m khi cộng thêm vào số mét của 1 km.',
              'Check the digits of 250 m again when adding them to the metres in 1 km.') }
        ],
        correct: 0,
        proof: B('Đổi 1 km = 1 000 m. Tổng độ dài con đường là 1 000 + 250 = 1 250 m.',
          'Convert 1 km = 1 000 m. The total length is 1 000 + 250 = 1 250 m.')
      },
      {
        id: 'xp-ru-error',
        question: B('Tí so 2 km với 1 500 m rồi nói: "1 500 lớn hơn 2 nên 1 500 m dài hơn." Nhận xét nào đúng?',
          'Ti compares 2 km with 1 500 m and says: "1 500 is greater than 2, so 1 500 m is longer." Which statement is right?'),
        options: [
          { text: B('Sai, vì 2 km bằng 2 000 m nên dài hơn 1 500 m', 'Wrong, because 2 km equals 2 000 m, which is longer than 1 500 m') },
          { text: B('Đúng, vì số 1 500 lớn hơn số 2 rất nhiều', 'Right, because the number 1 500 is much larger than 2'),
            hint: B('Hai độ dài này đang viết bằng hai đơn vị khác nhau là km và m. Con đổi 2 km ra mét trước khi so nhé.',
              'These two lengths use different units (km and m). Convert 2 km into metres before comparing.') },
          { text: B('Sai, vì 2 km bằng 200 m nên ngắn hơn 1 500 m', 'Wrong, because 2 km equals 200 m, which is shorter than 1 500 m'),
            hint: B('Mỗi ki-lô-mét gồm một nghìn mét, không phải một trăm mét. Con kiểm tra lại cách đổi 2 km ra mét.',
              'Each kilometre is one thousand metres, not one hundred. Recheck how to convert 2 km to metres.') },
          { text: B('Sai, vì 2 km và 1 500 m dài bằng nhau', 'Wrong, because 2 km and 1 500 m are equal in length'),
            hint: B('Con hãy đổi 2 km ra mét rồi đặt cạnh 1 500 m xem hai số mét có bằng nhau không.',
              'Convert 2 km to metres and compare it with 1 500 m to see whether they are equal.') }
        ],
        correct: 0,
        proof: B('Đổi về cùng đơn vị mét: 2 km = 2 000 m. Vì 2 000 m lớn hơn 1 500 m nên 2 km dài hơn 1 500 m.',
          'Convert to metres: 2 km = 2 000 m. Since 2 000 m > 1 500 m, 2 km is longer than 1 500 m.')
      },
      {
        id: 'xp-ru-choose',
        question: B('Muốn cộng 1 km với 80 m cho đúng, làm thế nào?',
          'How should you add 1 km and 80 m correctly?'),
        options: [
          { text: B('Đổi 1 km thành 1 000 m rồi cộng với 80 m', 'Convert 1 km into 1 000 m, then add 80 m') },
          { text: B('Cộng thẳng 1 với 80 rồi giữ đơn vị m', 'Add 1 and 80 directly and keep the unit m'),
            hint: B('Số 1 đang tính theo km còn 80 tính theo m. Hai số khác đơn vị chưa thể cộng thẳng với nhau.',
              'The 1 is in km while 80 is in m. Numbers in different units cannot be added directly.') },
          { text: B('Đổi 80 m thành 80 km rồi cộng với 1 km', 'Change 80 m into 80 km, then add 1 km'),
            hint: B('80 m ngắn hơn 1 km nhiều nên không thể bằng 80 km. Con hãy đổi đơn vị lớn hơn sang đơn vị nhỏ hơn.',
              '80 m is much shorter than 1 km, so it cannot equal 80 km. Convert the larger unit to the smaller unit.') },
          { text: B('Bỏ chữ km và m đi rồi cộng hai con số', 'Drop the km and m labels and add the two numbers'),
            hint: B('Nếu bỏ đơn vị đi thì 1 km bị coi như 1 m. Cần đưa cả hai về cùng đơn vị trước khi cộng.',
              'Dropping units treats 1 km as 1 m. Put both measurements in the same unit before adding.') }
        ],
        correct: 0,
        proof: B('Trước khi cộng hai độ dài khác đơn vị, cần đổi về cùng một đơn vị: đổi 1 km thành 1 000 m rồi cộng với 80 m.',
          'Before adding lengths in different units, convert them to the same unit: change 1 km to 1 000 m and then add 80 m.')
      }
    ],
    done: B('Trước khi cộng hay so hai độ dài, cần đổi về cùng một đơn vị (chẳng hạn 1 km = 1 000 m). Đường ngắn hơn chưa chắc đi nhanh hơn vì còn tùy giao thông.',
      'Before adding or comparing two lengths, convert them to the same unit (such as 1 km = 1 000 m). A shorter route is not guaranteed to be faster due to traffic.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);
