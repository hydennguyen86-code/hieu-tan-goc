/* Lesson: p11-current — Cường độ dòng điện (Vật lí 11, Chương IV, Bài 22). */
/* Kiến thức chuẩn của chương trình Vật lí 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p11-current/flow-lab'].model, D = M.draw;
  var path = D.path, dot = D.dot, r1 = D.r1;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#b45309', GREY = '#94a3b8';
  function nb(s) { return s.replace(/(\d) (kN|N|km\/h|m\/s²|m\/s|km|cm|kg|m|s|giây|seconds?)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, nb(vi), nb(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, nb(s), nb(s), { size: size || 22, weight: 800, fill: fill || INK }); }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 6); }
  function ground(y, c) { return path('M12,' + y + ' H388', c || GREY, 4); }
  function person(x, y, c) { return dot(x, y - 40, 8, '#f2c79b') + path('M' + x + ',' + (y - 30) + ' V' + (y - 14), c, 10, ' stroke-linecap="round"') + path('M' + (x - 6) + ',' + y + ' L' + x + ',' + (y - 13) + ' L' + (x + 6) + ',' + y, INK, 4, ' stroke-linejoin="round"'); }

  function big(x, y, s, fill, size) { return S.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function tile(x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="' + (c || '#fff') + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  var wire = M.wire, ball = M.ball;
  function lamp(x, y, on) { return '<circle cx="' + x + '" cy="' + y + '" r="20" fill="' + (on ? '#fde047' : '#fff') + '" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x - 13) + ',' + (y - 13) + ' L' + (x + 13) + ',' + (y + 13) + ' M' + (x + 13) + ',' + (y - 13) + ' L' + (x - 13) + ',' + (y + 13), INK, 3); }

  var figHook = card(tile(20, 40, 64, 44, '#cbd5e1') + path('M36,76 L66,50', RED, 6) + path('M84,62 H316', '#c2410c', 7) + lamp(338, 62, 1) + ball(110, 34, 11, -1) + big(200, 46, '5 m', INK, 28) + lab(68, 112, 'công tắc', 'switch') + lab(338, 112, 'đèn', 'lamp'), 148);

  /* learning part 1 */
  var figCount = card(wire(20, 46, 210, [2, 1, 1]) + path('M150,2 V90', RED, 4) + tile(246, 20, 146, 54, '#fef9c3') + big(319, 55, 'I = ΔQ/Δt', INK, 22) + lab(130, 116, 'đếm qua vạch', 'count at the line', RED), 152);
  var figUnit = card(tile(20, 14, 170, 60, '#dbeafe') + big(105, 53, '1 A = 1 C/s', INK, 22) + go(200, 44, 238, 44, INK) + big(318, 50, '≈ 6·10¹⁸', RED, 27) + lab(304, 82, 'hạt mỗi giây', 'each second'), 116);
  var figWay = card('<rect x="20" y="16" width="360" height="54" rx="8" fill="#fed7aa" stroke="' + INK + '" stroke-width="3"/>' + [96, 206, 316].map(function (x) { return ball(x, 43, 13, -1) + go(x - 18, 43, x - 56, 43, BLUE); }).join('') + go(110, 100, 290, 100, RED) + big(326, 110, 'I', RED, 30), 124);

  /* learning part 2 */
  var figDrift = card('<rect x="14" y="14" width="372" height="100" rx="8" fill="#fed7aa" stroke="' + INK + '" stroke-width="3"/>' + path('M320,64 L270,30 L300,98 L230,40 L250,96 L180,34 L210,100 L130,46 L150,96 L80,56', BLUE, 3.5) + ball(320, 64, 11, -1) + '<circle cx="80" cy="56" r="8" fill="none" stroke="' + INK + '" stroke-width="3"/>' + go(300, 136, 110, 136, RED) + lab(200, 172, 'trôi rất chậm', 'a very slow drift', RED), 206);
  var figFormula = card(wire(10, 44, 176, [2, 1, 1]) + path('M10,92 H186 M10,86 v12 M186,86 v12', INK, 3) + big(98, 122, 'v·Δt', INK, 25) + big(204, 54, 'S', RED, 28) + tile(226, 22, 166, 54, '#fef9c3') + big(309, 57, 'I = n·S·v·e', INK, 21), 136);
  var figSlow = card(path('M30,96 Q40,70 74,82 Q80,50 112,50 Q144,54 142,86 L150,96 Z', '#a16207', 5) + path('M34,76 L26,54 M44,74 L42,52', '#a16207', 4) + '<circle cx="112" cy="76" r="14" fill="#fde68a" stroke="' + INK + '" stroke-width="3"/>' + go(26, 112, 6, 112, INK) + S.t(290, 60, '0,07 mm/s', '0.07 mm/s', { size: 27, weight: 800, fill: RED }) + lab(118, 142, 'ốc sên nhanh hơn', 'a snail is faster'), 178);

  /* learning part 3 */
  var figSame = card(path('M60,30 H340 V110 H214 M190,110 H60 V30', INK, 4) + '<rect x="176" y="8" width="48" height="44" fill="#f8fafc"/>' + lamp(200, 30, 1) + path('M190,92 V128', RED, 4) + path('M212,100 V120', INK, 7) + go(90, 14, 150, 14, RED) + go(250, 14, 310, 14, RED) + lab(98, 72, 'vào', 'in', RED) + lab(302, 72, 'ra', 'out', RED), 140);
  var figScale = card([['10 mA', 'co cơ', 'cramp', '#fca5a5', 20], ['2 A', 'sạc máy', 'charging', '#bbf7d0', 44], ['30 kA', 'tia sét', 'lightning', '#fde68a', 88]].map(function (r, i) { var x = 72 + i * 128; return tile(x - 30, 124 - r[4], 60, r[4], r[3]) + big(x, 112 - r[4], r[0], INK, 24) + lab(x + 0, 152, r[1], r[2]); }).join(''), 186);

  /* questions */
  var figC1 = card('<rect x="20" y="10" width="360" height="92" rx="40" fill="#fdf4ff" stroke="' + INK + '" stroke-width="3"/>' + [90, 200, 290].map(function (x) { return ball(x, 36, 12, 1) + go(x + 16, 36, x + 46, 36, RED); }).join('') + [130, 220, 320].map(function (x) { return ball(x, 76, 12, -1) + go(x - 16, 76, x - 46, 76, BLUE); }).join(''), 112);
  var figC2 = card(wire(60, 34, 260, [1, 2, 1]) + lamp(350, 34, 1) + tile(8, 14, 42, 40, '#cbd5e1') + path('M18,46 L40,22', RED, 5), 70);
  var figP1 = card(wire(30, 26, 340, [1, 1, 1]) + '<rect x="30" y="62" width="340" height="68" rx="8" fill="#fed7aa" stroke="' + INK + '" stroke-width="3"/>' + big(200, 108, '?', RED, 34), 142);
  var figP2 = card('<path d="M20,16 H200 V38 H380 V72 H200 V94 H20 Z" fill="#fed7aa" stroke="' + INK + '" stroke-width="3"/>' + ball(80, 40, 10, -1) + ball(140, 70, 10, -1) + go(94, 40, 124, 40, INK) + ball(270, 55, 10, -1) + big(310, 65, '?', RED, 30), 110);
  var figP3 = card(tile(50, 20, 250, 76, '#86efac') + tile(300, 42, 16, 30, '#94a3b8') + S.t(175, 58, '1\u00a0000 mAh', '1,000 mAh', { size: 29, weight: 800, fill: INK }), 124);
  var figP4 = card('<rect x="20" y="24" width="250" height="48" rx="8" fill="#fed7aa" stroke="' + INK + '" stroke-width="3"/>' + big(145, 58, '36 C', INK, 28) + path('M210,10 V86', RED, 4) + '<circle cx="330" cy="48" r="36" fill="#fff" stroke="' + INK + '" stroke-width="4"/>' + path('M330,48 V20 M330,48 L348,58', INK, 5) + lab(330, 112, '2 phút', '2 minutes'), 148);
  var figP5 = card([['K', '6 C', '2 s'], ['L', '10 C', '10 s'], ['M', '8 C', '1 s'], ['N', '10 C', '2 s']].map(function (r, i) { var x = 8 + i * 97; return tile(x, 12, 93, 86, '#f8fafc') + big(x + 46, 46, r[1], RED, 25) + big(x + 46, 84, r[2], INK, 25) + big(x + 46, 130, r[0], INK, 26); }).join(''), 146);
  var figP6 = card(wire(20, 44, 200, [2, 1, 1]) + path('M160,2 V88', RED, 4) + S.t(310, 30, '0,8 A', '0.8 A', { size: 28, weight: 800, fill: INK }) + big(310, 100, '? e', RED, 28), 116);
  var figA1 = card(tile(150, 10, 100, 100, '#e2e8f0') + path('M20,34 H150 M250,34 H380 M20,86 H150 M250,86 H380', INK, 4) + go(290, 34, 350, 34, RED) + go(350, 86, 290, 86, BLUE) + big(200, 74, '= ?', INK, 32) + lab(66, 128, 'từ lưới', 'from grid') + lab(330, 128, 'tới máy', 'to devices'), 164);
  var figA2 = card('<rect x="10" y="16" width="380" height="88" fill="#94a3b8"/>' + path('M10,60 H390', '#fff', 3) + [50, 130, 210, 290].map(function (x, i) { return tile(x, 26, 46, 24, i % 2 ? '#fca5a5' : '#93c5fd') + tile(x + 24, 70, 46, 24, i % 2 ? '#bbf7d0' : '#fde68a'); }).join('') + path('M376,8 V112', RED, 5), 118);
  var figA3 = card(path('M20,50 H380', '#c2410c', 8) + [70, 130, 190, 250, 310].map(function (x) { return ball(x, 50, 12, -1) + path('M' + (x + 16) + ',50 h12', '#fff', 4); }).join('') + path('M40,18 H330 M330,10 L346,18 L330,26', RED, 4) + lab(200, 98, 'điện trường / hạt', 'field / grains'), 134);
  var figSummary = card(wire(20, 46, 180, [2, 1, 1]) + path('M140,4 V88', RED, 4) + big(300, 42, 'I = ΔQ/Δt', INK, 27) + big(300, 88, 'I = n·S·v·e', RED, 25), 104);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p11-current',
    version: 1,
    minutes: 40,
    summary: q('Dòng điện là dòng hạt mang điện trôi đi. Con đếm nó bằng culông mỗi giây, và gặp một điều lạ: hạt trôi chậm hơn ốc sên.', 'A current is a drift of charged grains. You count it in coulombs each second, and meet a surprise: they move slower than a snail.'),
    terms: [q('cường độ dòng điện', 'electric current'), q('ampe', 'ampere'), q('hạt tải điện', 'charge carrier'), q('tốc độ trôi', 'drift speed')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Vật lí 11, Bài 22: Cường độ dòng điện', 'Grade 11 physics: electric current (Vietnamese)'), url: 'https://www.youtube.com/watch?v=Cxi6Ng5mO20' },
      { kind: 'video', lang: 'en', source: 'PHYMICS', verified: '2026-12-27', title: q('Electron có thật sự “chảy” không? (tiếng Anh)', 'Do Electrons Actually “Flow”?'), url: 'https://www.youtube.com/watch?v=52IWbCQkZQ0' }
    ],
    steps: {
      hook: {
        scenario: q('Nhà vườn dùng đèn chạy bằng ắc quy. Dây từ công tắc tới đèn dài 5 m. Con gạt công tắc, đèn sáng ngay lập tức.', 'A garden hut has a lamp run by a car battery. The wire from switch to lamp is 5 m long. You flip the switch and the lamp lights at once.'),
        prompt: q('Electron đứng sát công tắc lúc ấy, bao lâu sau mới tới đèn?', 'How long until an electron that was right at the switch reaches the lamp?'),
        figure: { svg: figHook, alt: q('Công tắc, dây dài 5 m và đèn.', 'A switch, a 5 m wire and a lamp.') },
        options: [
          { text: q('Chưa tới một giây', 'Under a second') },
          { text: q('Khoảng một phút', 'About a minute') },
          { text: q('Gần cả ngày', 'Most of a day') }
        ],
        answer: 2,
        reveal: q('Với dây đồng nhỏ thường dùng, electron chỉ nhích chưa tới một phần mười milimét mỗi giây. Đi hết đoạn dây mất chừng hai mươi giờ. Vậy mà đèn sáng ngay! Bài này gỡ câu đố ấy.', 'In an ordinary thin copper wire, electrons creep less than a tenth of a millimetre each second. The trip takes about twenty hours. Yet the lamp lights at once! This lesson solves that puzzle.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p11-current/flow-lab',
        tasks: [
          { id: 'p11cu-t1', auto: true, text: q('Mở Dòng nào mạnh hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which is stronger? Get 4 cases right on the first guess.') },
          { id: 'p11cu-t2', auto: true, text: q('Mở Dòng hướng nào? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which way? Get 4 cases right on the first guess.') },
          { id: 'p11cu-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: muốn dòng mạnh lên, con đổi được những thứ gì?', 'Answer for yourself, then tick: what could you change to make a current stronger?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Đếm điện tích đi qua', 'Counting charge going by'),
            items: [
              { svg: figCount, alt: q('Electron trôi qua một vạch trên dây, I = ΔQ/Δt.', 'Electrons drift past a line on the wire, I = ΔQ/Δt.'), text: q('Kẻ một vạch ngang dây. Điện tích qua vạch trong mỗi giây là **cường độ dòng điện**: I = ΔQ/Δt.', 'Draw a line across a wire. The charge crossing it each second is the **electric current**: I = ΔQ/Δt.') },
              { svg: figUnit, alt: q('1 A là 1 C/s, khoảng 6·10¹⁸ electron mỗi giây.', '1 A is 1 C/s, about 6·10¹⁸ electrons a second.'), text: q('Đơn vị là ampe. 1 A nghĩa là mỗi giây có 1 C đi qua, ứng với chừng 6·10¹⁸ electron.', 'The unit is the ampere. 1 A means 1 C goes by each second, or about 6·10¹⁸ electrons.') },
              { svg: figWay, alt: q('Electron trôi sang trái, dòng điện hướng sang phải.', 'Electrons drift left, the current points right.'), text: q('Người ta quy ước dòng điện hướng theo chiều hạt dương đi. Trong dây kim loại, electron trôi ngược chiều dòng điện.', 'By agreement a current points the way positive charge would go. In metal wires the electrons drift the opposite way.') }
            ]
          },
          { type: 'check', question: mc('p11cu-c1', 'predict',
            q('Trong ống đèn nê-ông, hạt dương chạy sang phải, cùng lúc electron chạy sang trái. So với khi chỉ có hạt dương chạy, dòng điện thế nào?', 'In a neon tube, positive grains go right while electrons go left. Compared with positive grains alone, how is the current?'),
            [
              [q('Yếu đi', 'It weakens'), q('Chiều ngược, dấu cũng ngược. Ngược hai lần thì sao?', 'Opposite way and opposite sign. What do two opposites make?')],
              [q('Tăng lên', 'It grows'), q('Cả hai cùng góp vào một dòng hướng sang phải.', 'Both add to one current pointing right.'), true],
              [q('Bằng không', 'Zero'), q('Khi nào hai loại mới bù hết cho nhau?', 'When would the two kinds cancel?')],
              [q('Không đổi', 'No change'), q('Electron có mang điện không?', 'Do electrons carry charge?')]
            ],
            q('Trong dây kim loại chỉ electron trôi. Trong nước muối, trong ống đèn và trong dây thần kinh của con, nhiều loại hạt cùng tham gia.', 'In metal only electrons drift. In salt water, in lamps and in your nerves, several kinds of grain take part.'),
            { svg: figC1, alt: q('Hạt dương sang phải, electron sang trái trong ống đèn.', 'Positive grains go right and electrons left in a tube.') }) },
          {
            type: 'chain',
            title: q('Trôi chậm mà mạnh', 'Slow yet strong'),
            items: [
              { svg: figDrift, alt: q('Electron chạy zích zắc và trôi dần sang trái.', 'An electron zigzags while drifting left.'), text: q('Electron luôn lao đi loạn xạ rất nhanh. Điện trường chỉ thêm vào một chút lệch, nên tính chung nó **trôi** chậm.', 'Electrons always dart about at great speed. The field adds only a slight lean, so overall they **drift** slowly.') },
              { svg: figFormula, alt: q('Đoạn dây dài v·Δt, tiết diện S; I = nSve.', 'A wire piece v·Δt long with section S; I = nSve.'), text: q('Trong Δt, mọi hạt trong đoạn dài v·Δt đều qua vạch. Vậy I = nSve, với n là số hạt mỗi mét khối.', 'In Δt, all electrons within a length v·Δt cross the line. So I = nSve, with n their number per cubic metre.') },
              { svg: figSlow, alt: q('Ốc sên nhanh hơn electron trôi 0,07 mm/s.', 'A snail beats electrons drifting at 0.07 mm/s.'), text: q('Dây đồng 1 mm² mang dòng 1 A thì v chỉ chừng 0,07 mm/s. Dòng vẫn mạnh vì n lớn khủng khiếp.', 'In a 1 mm² copper wire carrying 1 A, v is only about 0.07 mm/s. The current is still strong because n is enormous.') }
            ]
          },
          { type: 'check', question: mc('p11cu-c2', 'explain',
            q('Electron trôi chậm hơn ốc sên. Vì sao bật công tắc thì đèn vẫn sáng gần như tức thì?', 'Electrons drift slower than a snail. Why does the lamp still light almost at once?'),
            [
              [q('Vì electron đầu tiên phóng rất nhanh rồi mới chậm lại', 'Because the first electron shoots off fast, then slows'), q('Có gì khiến riêng hạt ấy được đẩy mạnh hơn không?', 'What would push that one harder?')],
              [q('Vì trong bóng đèn đã có sẵn pin', 'Because the lamp has its own battery'), q('Rút dây ra, bóng còn sáng không?', 'Unplug it: does it stay lit?')],
              [q('Vì electron ở khắp dây cùng nhích một lúc', 'Because electrons all along the wire start together'), q('Dây luôn đầy electron, trong dây tóc cũng có sẵn.', 'The wire is always full of them, the filament too.'), true],
              [q('Vì ánh sáng chạy trước, electron tới sau', 'Because light runs ahead and electrons follow'), q('Ánh sáng sinh ra ở đâu, công tắc hay bóng đèn?', 'Where is light made, at the switch or the lamp?')]
            ],
            q('Giống như ống nước đã đầy: vừa mở vòi ở đầu này, nước ở đầu kia chảy ra ngay.', 'It is like a hose already full: open the tap at one end and water leaves the other at once.'),
            { svg: figC2, alt: q('Dây đầy electron nối công tắc với đèn.', 'A wire full of electrons joins switch and lamp.') }) },
          {
            type: 'chain',
            title: q('Bao nhiêu ampe là nhiều?', 'How many amps is a lot?'),
            items: [
              { svg: figSame, alt: q('Dòng vào đèn bằng dòng ra khỏi đèn.', 'The current into the lamp equals the current out.'), text: q('Đèn không “ăn” electron. Dòng vào bao nhiêu thì ra bấy nhiêu, đèn chỉ lấy năng lượng.', 'A lamp does not eat electrons. As much current leaves as enters; the lamp only takes energy.') },
              { svg: figScale, alt: q('10 mA tay co cứng, 2 A sạc máy, 30 kA tia sét.', '10 mA locks a hand, 2 A charges a phone, 30 kA is lightning.'), text: q('Sạc điện thoại dùng cỡ 2 A, tia sét cỡ 30 kA. Còn qua người, chừng 10 mA đã làm tay co cứng.', 'Charging a phone takes around 2 A, lightning around 30 kA. Through a body, some 10 mA already locks the hand.') }
            ]
          },
          { type: 'callout', kind: 'warning', text: q('Dòng qua người chỉ bằng một phần nhỏ dòng sạc máy cũng nguy hiểm. Tay ướt thì đừng chạm vào ổ cắm.', 'Even a small part of a charger’s current is dangerous through a body. Never touch a socket with wet hands.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('I = ΔQ/Δt và I = nSve.', 'I = ΔQ/Δt and I = nSve.') },
        keyPoints: [
          { svg: figCount, alt: q('I = ΔQ/Δt.', 'I = ΔQ/Δt.'), text: q('I = ΔQ/Δt, đo bằng ampe.', 'I = ΔQ/Δt, measured in amperes.') },
          { svg: figWay, alt: q('Dòng điện ngược chiều electron.', 'The current is opposite to electrons.'), text: q('Dòng điện hướng theo hạt dương.', 'Current points the way of positive charge.') },
          { svg: figFormula, alt: q('I = nSve.', 'I = nSve.'), text: q('I = nSve: trôi chậm nhưng rất đông.', 'I = nSve: slow, but in vast numbers.') }
        ],
        links: [
          { lesson: 'p11-potential', note: q('Hiệu điện thế giữ cho điện tích trôi mãi.', 'A potential difference keeps charges drifting.') },
          { lesson: 'p9-ohm', note: q('I trong định luật Ohm chính là số culông mỗi giây này.', 'The I in Ohm’s law is this number of coulombs per second.') }
        ]
      },
      practice: {
        questions: [
          mc('p11cu-p1', 'find-error',
            q('Khôi bảo: “Dây to gấp đôi thì dòng điện trong nó luôn mạnh gấp đôi.” Khôi quên điều gì?', 'Khoi says: “A wire twice as thick always carries twice the current.” What is Khoi forgetting?'),
            [
              [q('Dây càng to thì dòng càng yếu', 'Thicker wires carry less'), q('Nhìn I = nSve, S lớn thì sao?', 'Look at I = nSve. What does a large S do?')],
              [q('Dòng điện không dính gì tới độ to', 'Thickness plays no part at all'), q('S có trong công thức không?', 'Is S in the formula?')],
              [q('Electron chỉ đi trong lớp vỏ nhựa bọc ngoài', 'Electrons travel only in the plastic coat'), q('Vỏ nhựa dẫn điện hay cách điện?', 'Does plastic conduct or insulate?')],
              [q('Electron có thể trôi chậm lại', 'Electrons may drift more slowly'), q('Còn v nữa. S gấp đôi mà v còn một nửa thì I như cũ.', 'There is v too. Double S with half v gives the same I.'), true]
            ],
            q('Khi một công thức có nhiều thừa số, đổi một thứ chỉ có kết quả chắc chắn nếu giữ yên những thứ kia.', 'When a formula has several factors, changing one gives a sure result only if the rest stay fixed.'),
            { svg: figP1, alt: q('Dây nhỏ và dây to gấp đôi.', 'A thin wire and one twice as thick.') }),
          mc('p11cu-p2', 'what-if',
            q('Một dây đồng đang to bỗng thu nhỏ lại. Dòng điện trong cả hai đoạn như nhau. Ở đoạn nhỏ, electron trôi thế nào?', 'A thick copper wire suddenly narrows. The current is the same in both parts. How do electrons drift in the narrow part?'),
            [
              [q('Chậm hơn', 'More slowly'), q('Lối đi hẹp mà mỗi giây vẫn phải qua đủ số hạt thì sao?', 'A narrow way, yet as many must pass each second. So?')],
              [q('Vẫn như trước', 'Just as before'), q('n không đổi, S giảm, I giữ nguyên. Còn lại là gì?', 'n is fixed, S drops, I stays. What is left?')],
              [q('Với tốc độ lớn hơn', 'At a higher speed'), q('S nhỏ đi bao nhiêu lần, v tăng bấy nhiêu lần.', 'However many times S shrinks, v grows as much.'), true],
              [q('Dồn lại rồi dừng', 'They pile up and stop'), q('Nếu dồn lại, dòng ở hai đoạn có còn bằng nhau không?', 'If they piled up, would the currents still match?')]
            ],
            q('Con bóp đầu vòi nước thì nước phun nhanh hơn, cùng một lí do. Đoạn dây hẹp cũng nóng hơn, cầu chì dùng đúng điều này.', 'Squeeze a hose and water shoots out faster for the same reason. The narrow part also gets hotter, which is how a fuse works.'),
            { svg: figP2, alt: q('Dây to nối với đoạn dây nhỏ.', 'A thick wire joined to a narrow part.') }),
          mc('p11cu-p3', 'explain',
            q('Trên viên pin sạc có ghi số mAh, là miliampe nhân với giờ. Số ấy cho biết điều gì?', 'A rechargeable cell is marked in mAh, that is milliamps times hours. What does that number tell you?'),
            [
              [q('Dòng điện mạnh nhất mà viên pin này chịu nổi', 'The strongest current this cell can stand'), q('Dòng điện thì chỉ cần ampe. Nhân thêm giờ để làm gì?', 'A current needs only amps. Why multiply by hours?')],
              [q('Lượng điện tích pin đẩy đi được', 'How much charge it can push round'), q('Dòng điện nhân thời gian ra điện tích.', 'Current times time gives charge.'), true],
              [q('Pin dùng được mấy giờ', 'How many hours it lasts'), q('Cắm vào đèn nhỏ và quạt to, pin có hết cùng lúc không?', 'Would it last equally with a small lamp and a big fan?')],
              [q('Hiệu điện thế giữa hai cực', 'The voltage between its ends'), q('Vôn có đo bằng ampe nhân giờ không?', 'Are volts measured in amps times hours?')]
            ],
            q('Pin 1\u00a0000 mAh ứng với 3\u00a0600 C. Lấy dòng gấp đôi thì thời gian dùng còn một nửa.', 'A 1,000 mAh cell means 3,600 C. Draw twice the current and it lasts half as long.'),
            { svg: figP3, alt: q('Viên pin ghi 1\u00a0000 mAh.', 'A cell marked 1,000 mAh.') }),
          {
            id: 'p11cu-p4', type: 'numeric', kind: 'compute',
            prompt: q('Trong 2 phút có 36 C đi qua dây của một quạt nhỏ. Cường độ dòng điện trung bình là bao nhiêu mA?', 'In 2 minutes 36 C pass through the wire of a small fan. What is the average current in mA?'),
            figure: { svg: figP4, alt: q('36 C qua vạch trong 2 phút.', '36 C cross the line in 2 minutes.') },
            answer: 300, tolerance: 0, unit: q('mA', 'mA'),
            commonErrors: [
              { value: 18, feedback: q('Con chia cho phút. Ampe là culông trên mỗi giây.', 'You divided by minutes. An amp is a coulomb per second.') },
              { value: 0.3, feedback: q('Đó là ampe. Đề hỏi miliampe.', 'That is in amps. The question asks for milliamps.') }
            ],
            wrongFeedback: q('Đổi phút ra giây rồi mới chia.', 'Change minutes to seconds before dividing.'),
            hint: q('I = ΔQ/Δt, sau đó nhân một nghìn để ra mA.', 'I = ΔQ/Δt, then times a thousand for mA.'),
            explain: q('36 : 120 = 0,3 A, tức 300 mA. Quạt cầm tay thường nằm quanh mức này.', '36 ÷ 120 = 0.3 A, or 300 mA. Hand-held fans are usually around this.')
          },
          {
            id: 'p11cu-p5', type: 'order', kind: 'predict',
            prompt: q('Mỗi thẻ ghi điện tích đi qua một dây và thời gian. Xếp các dây từ dòng mạnh nhất đến yếu nhất.', 'Each card gives the charge that passed a wire and the time taken. Order the wires from strongest current to weakest.'),
            figure: { svg: figP5, alt: q('K: 6 C, 2 s. L: 10 C, 10 s. M: 8 C, 1 s. N: 10 C, 2 s.', 'K: 6 C, 2 s. L: 10 C, 10 s. M: 8 C, 1 s. N: 10 C, 2 s.') },
            items: [
              { text: q('Dây M', 'Wire M') },
              { text: q('Dây N', 'Wire N') },
              { text: q('Dây K', 'Wire K') },
              { text: q('Dây L', 'Wire L') }
            ],
            wrongFeedback: q('Nhiều điện tích chưa chắc là dòng mạnh. Xem cả thời gian.', 'Much charge need not mean a strong current. Look at the time too.'),
            hint: q('Tính xem mỗi giây dây nào có bao nhiêu culông đi qua.', 'Work out the coulombs per second in each.'),
            explain: q('L và N có cùng điện tích, nhưng L kéo dài gấp năm lần nên dòng yếu bằng một phần năm.', 'L and N passed the same charge, but L took five times as long, so its current is a fifth.')
          },
          mc('p11cu-p6', 'compute',
            q('Dòng điện qua đèn là 0,8 A. Mỗi electron mang 1,6·10⁻¹⁹ C. Mỗi giây có bao nhiêu electron qua đèn?', 'The current through a lamp is 0.8 A. Each electron carries 1.6·10⁻¹⁹ C. How many pass through the lamp each second?'),
            [
              [q('5·10¹⁸', '5·10¹⁸'), q('Chia điện tích một giây cho phần của mỗi hạt.', 'Divide one second’s charge by the share of each one.'), true],
              [q('2·10⁻¹⁹', '2·10⁻¹⁹'), q('Số hạt có nhỏ hơn một được không? Xem lại chia cái gì cho cái gì.', 'Can the count be less than one? Check which you divide by which.')],
              [q('1,28·10⁻¹⁹', '1.28·10⁻¹⁹'), q('Con nhân. Nhiều hạt nhỏ gộp thành 0,8 C thì tìm số hạt bằng phép gì?', 'You multiplied. Many tiny shares make 0.8 C; how do you find how many?')],
              [q('5·10¹⁹', '5·10¹⁹'), q('Xem lại số mũ: 0,8 : 1,6 bằng mấy?', 'Check the power: what is 0.8 ÷ 1.6?')]
            ],
            q('Nếu mỗi giây con đếm được một tỉ hạt, đếm hết số này mất hơn một trăm năm mươi năm.', 'Counting a billion of them every second, it would take you over a hundred and fifty years.'),
            { svg: figP6, alt: q('Dòng 0,8 A qua vạch trên dây.', 'A current of 0.8 A past a line on the wire.') })
        ]
      },
      apply: {
        intro: q('Cầu dao chống giật, dòng xe trên cầu: ở đâu cũng là đếm cái gì đi qua.', 'A safety switch, cars on a bridge: it is all about counting what goes by.'),
        questions: [
          mc('p11cu-a1', 'real-world',
            q('Cầu dao chống giật liên tục so dòng đi ra với dòng quay về. Khi nào nó ngắt điện?', 'A shock-protection switch keeps comparing the current going out with the current coming back. When does it cut the power?'),
            [
              [q('Khi dòng về ít hơn dòng ra', 'When less comes back than went out'), q('Phần thiếu đang rò đi lối khác, có khi qua người.', 'The missing part is leaking elsewhere, perhaps through a person.'), true],
              [q('Khi hai dòng bằng nhau', 'When the two are equal'), q('Bằng nhau thì có gì bị rò không?', 'If they are equal, is anything leaking?')],
              [q('Khi mọi máy trong nhà đều tắt', 'When everything at home is off'), q('Khi ấy hai dòng cùng bằng không. Có chênh không?', 'Then both are zero. Is there any gap?')],
              [q('Khi cắm quá nhiều máy cùng lúc', 'When too many devices are plugged in'), q('Dòng ra tăng, dòng về có tăng theo không?', 'More goes out. Does more come back too?')]
            ],
            q('Chỉ cần chênh chừng 30 mA là nó ngắt, nhanh hơn một cái chớp mắt.', 'A gap of about 30 mA is enough, and it acts faster than a blink.'),
            { svg: figA1, alt: q('Cầu dao so dòng ra với dòng về.', 'A switch compares outgoing and returning current.') }),
          mc('p11cu-a2', 'connect',
            q('Đứng trên cầu đếm xe qua một vạch mỗi phút, con được “dòng xe”. Nếu so với I = nSve thì số làn đường ứng với gì?', 'Stand on a bridge and count cars past a line each minute: a “car current”. Compared with I = nSve, what matches the number of lanes?'),
            [
              [q('Độ đông của hạt', 'How crowded the grains are'), q('Cái đó giống số xe trên mỗi mét đường. Còn số làn?', 'That is like cars per metre of lane. And the lanes?')],
              [q('Tốc độ trôi của hạt', 'How fast they drift'), q('Thêm làn thì xe tự chạy nhanh hơn à?', 'Do extra lanes make each car faster?')],
              [q('Điện tích của mỗi hạt', 'The charge on each grain'), q('Cái đó giống số người trong mỗi xe hơn.', 'That is more like the people in each car.')],
              [q('Độ to của dây', 'How thick the wire is'), q('Cả hai đều là bề rộng của lối đi.', 'Both are the width of the way through.'), true]
            ],
            q('Lúc tắc đường, xe rất đông mà dòng xe gần bằng không, vì v gần bằng không. Đông chưa phải là mạnh.', 'In a jam there are many cars but almost no flow, since v is near zero. Crowded does not mean strong.'),
            { svg: figA2, alt: q('Xe trên hai làn đường đi qua một vạch.', 'Cars in two lanes pass a line.') }),
          {
            id: 'p11cu-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con nói: “Điện chạy nhanh như ánh sáng.” Con viết xem câu ấy đúng ở chỗ nào, sai ở chỗ nào.', 'A friend says: “Electricity runs as fast as light.” Write what is right about that and what is wrong.'),
            figure: { svg: figA3, alt: q('Điện trường lan nhanh, electron nhích chậm.', 'The field spreads fast; electrons creep.') },
            points: [
              q('Electron trôi rất chậm, chưa tới một milimét mỗi giây.', 'Electrons drift very slowly, under a millimetre a second.'),
              q('Điện trường lan trong dây nhanh gần bằng ánh sáng.', 'The field spreads along the wire nearly as fast as light.'),
              q('Nhờ vậy electron ở mọi chỗ gần như cùng bắt đầu trôi.', 'So electrons everywhere start drifting almost together.')
            ],
            model: q('Sai nếu nói về electron: chúng trôi rất chậm, chưa tới một milimét mỗi giây. Đúng nếu nói về tín hiệu: khi đóng công tắc, điện trường lan dọc dây nhanh gần bằng ánh sáng, nên electron ở mọi chỗ gần như cùng lúc bắt đầu trôi.', 'Wrong if it means the electrons: they drift very slowly, under a millimetre a second. Right if it means the signal: on closing the switch the field spreads along the wire nearly as fast as light, so electrons everywhere start drifting almost together.'),
            explain: q('Nhiều câu nửa đúng nửa sai vì nói lẫn hai thứ. Con hỏi “cái gì đang chạy?” là gỡ được.', 'Many half-true sentences mix two things up. Ask “what exactly is moving?” and they come apart.')
          }
        ],
        mission: q('Cùng người lớn đọc nhãn một củ sạc, tìm số ampe ở dòng “Output”. Tính xem mỗi phút nó đẩy được nhiều nhất bao nhiêu culông.', 'With an adult, read the label of a charger and find the amps after “Output”. Work out the most coulombs it can push in a minute.')
      },
      review: {
        cards: [
          { id: 'p11cu-r1', front: q('Cường độ dòng điện là gì?', 'What is electric current?'), back: q('Điện tích đi qua tiết diện dây trong mỗi giây: I = ΔQ/Δt.', 'Charge crossing a section of wire each second: I = ΔQ/Δt.') },
          { id: 'p11cu-r2', front: q('Dòng điện hướng theo chiều nào?', 'Which way does current point?'), back: q('Chiều hạt dương đi. Trong dây kim loại thì ngược chiều electron.', 'The way positive charge goes. In metal, opposite to the electrons.') },
          { id: 'p11cu-r3', front: q('I = nSve: từng chữ là gì?', 'I = nSve: what is each letter?'), back: q('Mật độ hạt, tiết diện, tốc độ trôi, điện tích mỗi hạt.', 'Density of carriers, section, drift speed, charge of each.') },
          { id: 'p11cu-r4', front: q('Vì sao đèn sáng ngay?', 'Why does a lamp light at once?'), back: q('Dây đã đầy electron, và chúng cùng bắt đầu trôi khắp dây.', 'The wire is already full of electrons, and they all start drifting together.') },
          { id: 'p11cu-r5', front: q('Đèn có làm dòng điện yếu đi khi qua nó không?', 'Is the current weaker after a lamp?'), back: q('Không. Vào bao nhiêu ra bấy nhiêu, đèn chỉ lấy năng lượng.', 'No. What enters also leaves; the lamp takes only energy.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
