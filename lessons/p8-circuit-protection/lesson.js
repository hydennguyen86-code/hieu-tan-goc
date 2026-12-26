/* KHTN 8: cầu chì, cầu dao tự động, rơ-le, chuông điện (công dụng), mở rộng phần thiết bị bảo vệ và điều khiển mạch điện.
 * Scope, terms and order checked against the grade-8 curriculum topic; no text, exercise or number set copied. All pictures are our own SVG.
 * Sources, read 2026-12-26:
 * - Fuses must have the right size for the circuit; a larger one can present a serious fire hazard; an appliance that keeps blowing fuses or
 *   tripping breakers must be unplugged and repaired: U.S. Consumer Product Safety Commission,
 *   https://www.cpsc.gov/Newsroom/News-Releases/2000/CPSC-and-NESF-Urge-Consumers-to-Plug-Into-Electrical-Safety
 * - Circuit breakers and fuses protect against overloading and short circuits, not against electrocution; the residual-current device (RCD) is the
 *   device designed for people: Government of Western Australia, RCD safety switches,
 *   https://www.wa.gov.au/government/multi-step-guides/Electrical%20safety%20at%20home%20/rcd-safety-switches
 * - Breaker: can be reset; a bimetallic strip answers smaller, longer over-currents, a solenoid trips with no intentional delay on a short circuit:
 *   https://en.wikipedia.org/wiki/Circuit_breaker
 * - Fuse: wired in series, a metal strip melts, works once, blows faster when the current is larger; copper wire or coins put in its place defeat it:
 *   https://en.wikipedia.org/wiki/Fuse_(electrical)
 * - Relay: coil, iron armature, spring, normally open / normally closed contacts, two separate circuits: https://en.wikipedia.org/wiki/Relay
 * - Electric bell: the clapper opens its own circuit, springs back, closes it again: https://en.wikipedia.org/wiki/Electric_bell
 * All currents in the lesson are invented round numbers ("giả sử"); no power formula and no Ohm's law are used. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, D = KL.widgets['p8-circuit-protection/guard-lab'].model.draw;
  var line = D.line, rect = D.rect, dot = D.dot, lab = D.lab, cell = D.cell, lamp = D.lamp, fuse = D.fuse, waves = D.waves, arrow = S.arrow, card = S.card;
  var INK = '#334155', RED = '#b91c1c', BLUE = '#0369a1', GREY = '#64748b', GREEN = '#0f766e', COPPER = '#c2410c';
  function q(vi, en) { return { vi: vi, en: en }; }
  function same(x, y, s, fill, anchor) { return lab(x, y, s, s, fill, anchor); }
  function item(svg, alt, text) { return { svg: svg, alt: alt, text: text }; }
  function flame(x, y) { return '<path d="M' + x + ',' + y + ' C' + (x - 20) + ',' + (y - 14) + ' ' + (x - 8) + ',' + (y - 30) + ' ' + x + ',' + (y - 44) + ' C' + (x + 6) + ',' + (y - 28) + ' ' + (x + 22) + ',' + (y - 16) + ' ' + x + ',' + y + ' Z" fill="#fb923c" stroke="' + RED + '" stroke-width="2.5"/>'; }

  /* ---------- household things ---------- */
  function kettle(x, y) { return '<path d="M' + (x - 18) + ',' + (y + 20) + ' L' + (x - 13) + ',' + (y - 14) + ' H' + (x + 13) + ' L' + (x + 18) + ',' + (y + 20) + ' Z" fill="#e2e8f0" stroke="' + INK + '" stroke-width="2.5"/>' + line('M' + (x + 14) + ',' + (y - 10) + ' q18,2 6,22 M' + (x - 15) + ',' + (y - 4) + ' l-10,-8 M' + (x - 5) + ',' + (y - 19) + ' h10', INK, 3); }
  function oven(x, y) { return rect(x - 26, y - 18, 52, 38, '#e2e8f0') + rect(x - 20, y - 11, 28, 24, '#fed7aa', INK, 3) + dot(x + 17, y - 7, 2.5, INK) + dot(x + 17, y + 5, 2.5, INK); }
  function heater(x, y) { return rect(x - 26, y - 18, 52, 36, '#e2e8f0') + line('M' + (x - 14) + ',' + (y - 10) + ' v20 M' + x + ',' + (y - 10) + ' v20 M' + (x + 14) + ',' + (y - 10) + ' v20', '#dc2626', 4); }
  /** A breaker, 60 x 92, wire above and below. */
  function breaker(x, y, on) {
    return '<g class="breaker" data-on="' + (on ? 1 : 0) + '">' + line('M' + x + ',' + (y - 64) + ' V' + (y - 46) + ' M' + x + ',' + (y + 46) + ' V' + (y + 64), INK, 5) + rect(x - 30, y - 46, 60, 92, '#ffffff', INK, 8) + rect(x - 14, y - 26, 28, 52, '#e2e8f0', GREY, 4) +
      rect(x - 14, on ? y - 26 : y + 4, 28, 22, on ? '#0f766e' : '#b91c1c', INK, 4) + '</g>';
  }
  function bulbOff(x, y) { return line('M' + x + ',' + (y - 40) + ' V' + (y - 18), INK, 3) + dot(x, y, 16, '#94a3b8') + rect(x - 7, y - 24, 14, 10, '#64748b', INK, 2); }

  /* ---------- hook ---------- */
  var figHook = card('<rect x="12" y="12" width="376" height="206" rx="12" fill="#334155"/><rect x="24" y="24" width="352" height="182" rx="8" fill="#475569"/>' +
    bulbOff(200, 66) + rect(30, 148, 182, 8, '#94a3b8', '#1e293b', 2) + kettle(60, 128) + oven(118, 126) + heater(180, 128) +
    dot(300, 128, 62, '#f8fafc', '#fbbf24') + fuse(300, 128, true) + line('M246,128 H262 M338,128 H354', INK, 4), 230);

  /* ---------- too much current ---------- */
  function charges(y, xs, color) { return xs.map(function (x) { return dot(x, y, 7, color, INK); }).join(''); }
  var figHeat = card(line('M30,62 H370', '#fdba74', 30) + charges(62, [90, 200, 310], '#38bdf8') + lab(200, 106, 'Dòng vừa mức, dây hơi ấm', 'Normal current, wire just warm', INK) +
    line('M30,206 H370', '#ef4444', 30) + charges(206, [50, 85, 120, 155, 190, 225, 260, 295, 330], '#38bdf8') + waves([110, 200, 290], 184) + lab(200, 250, 'Dòng quá lớn, dây rất nóng', 'Too much current, wire very hot', RED), 288);
  var figShort = card(line('M129,180 H340 V127 M340,93 V50 H210', GREY, 3) + line('M210,50 H50 V180 H111', RED, 8) + line('M129,180 H210', RED, 8) + line('M210,50 V180', COPPER, 9, ' class="bridge"') +
    '<rect x="106" y="158" width="28" height="44" fill="#f8fafc"/>' + cell(120, 180) + lamp(340, 110, false) + arrow(80, 74, 160, 74, RED, 4) + lab(276, 106, 'Chập', 'Short', COPPER), 214);
  var LOADS = [8, 9, 5];
  var figOverload = card(line('M14,118 H150', RED, 14) + line('M150,46 V190 M150,46 H236 M150,118 H236 M150,190 H236', INK, 5) + kettle(270, 48) + oven(270, 118) + heater(270, 190) +
    LOADS.map(function (a, i) { return same(350, 56 + 72 * i, a + ' A', BLUE); }).join('') + same(76, 94, (LOADS[0] + LOADS[1] + LOADS[2]) + ' A', RED), 234);
  var figFire = card(line('M20,120 H130 M270,120 H380', '#1f2937', 26) + line('M130,120 H270', '#ef4444', 10) + '<path d="M130,133 q6,26 12,0 Z M258,133 q6,30 12,0 Z" fill="#1f2937"/>' + flame(176, 114) + flame(224, 114) + waves([200], 92) +
    lab(200, 176, 'Vỏ nhựa chảy, bắt lửa', 'The plastic melts and burns', RED), 212);

  /* ---------- two guards ---------- */
  var figFuse = card(line('M20,60 H62 M138,60 H180 M220,60 H262 M338,60 H380', INK, 6) + fuse(100, 60, false) + fuse(300, 60, true) + arrow(186, 60, 214, 60, RED, 4) + lab(100, 114, 'Còn nguyên', 'Whole', GREEN) + lab(300, 114, 'Đã đứt', 'Blown', RED), 152);
  var figBreaker = card(breaker(100, 78, true) + breaker(300, 78, false) + arrow(158, 78, 242, 78, RED, 4) + lab(100, 172, 'Đang đóng', 'Closed', GREEN) + lab(300, 172, 'Đã tự ngắt', 'Tripped', RED), 208);
  var figSeries = card(line('M111,170 H50 V60 H92 M168,60 H330 V93 M330,127 V170 H129', INK, 4) + cell(120, 170) + fuse(130, 60, false) + lamp(330, 110, true) + arrow(212, 44, 276, 44, BLUE, 4) + lab(130, 104, 'Cầu chì', 'Fuse', GREEN), 200);
  function bars(rows, k) {
    return rows.map(function (b, i) { var y = 38 + 54 * i; return lab(14, y, b[0], b[1], INK, 'start') + '<rect class="bar" x="172" y="' + (y - 17) + '" width="' + k * b[2] + '" height="28" fill="' + b[3] + '"/>' + same(184 + k * b[2], y + 5, b[2] + ' A', INK, 'start'); }).join('');
  }
  var figBand = card(bars([['Bình thường', 'Normal', 2, BLUE], ['Cầu chì', 'Fuse', 5, '#ca8a04'], ['Dây chịu', 'Wire limit', 12, GREY]], 12), 184);

  /* ---------- relay and bell ---------- */
  function relayCard(o) { return card(D.relay(o) + D.loops(), 272); }
  var figRelayOff = relayCard({ k: 0 }), figRelayOn = relayCard({ k: 1 });
  var figBell = card(line('M230,37 V14 H28 V90 M28,128 V200 H71 M89,200 H124 V178 H150 M150,118 H98 V66 H114', INK, 3) + line('M28,128 L12,94', INK, 4) + dot(28, 90, 4, '#ffffff') + dot(28, 128, 4, '#ffffff') + same(56, 118, 'K') + cell(80, 200) +
    dot(318, 62, 30, '#fde68a') + dot(318, 62, 5, INK) + line('M232,54 L266,47', '#475569', 6) + dot(272, 46, 9, '#475569') + D.head({ nc: 1, k: 0 }) + lab(318, 126, 'Chuông', 'Bell', INK), 228);

  /* ---------- how fast ---------- */
  function trace(d, tripX, vi, en, lx) {
    return line('M44,30 V190 H388', INK, 3) + line('M44,130 H388', RED, 3, ' stroke-dasharray="8 7"') + line(d, BLUE, 5, ' class="trace" data-trip="' + tripX + '"') + lab(340, 88, 'Mức ghi', 'Rating', RED) + lab(330, 218, 'Thời gian', 'Time', INK) + lab(lx, 218, vi, en, GREEN);
  }
  var figFast = card(trace('M44,165 H120 V40 H126 V190', 126, 'Ngắt ngay', 'Cut at once', 126), 252);
  var figSlow = card(trace('M44,165 H90 V112 H262 V190', 262, 'Ngắt sau một lúc', 'Cut after a while', 150), 252);

  /* ---------- summary ---------- */
  function box(x, y, w, h, fill, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>'; }
  var figSummary = card(
    box(12, 12, 376, 62, '#fee2e2', RED) + lab(200, 38, 'Dòng điện quá lớn', 'Too large a current') + arrow(90, 78, 90, 122, RED, 4) + lab(200, 97, 'làm', 'makes', RED) +
    box(12, 128, 376, 62, '#ffedd5', COPPER) + lab(200, 154, 'Dây nóng, có thể cháy', 'Hot wires, a possible fire') + arrow(90, 194, 90, 238, GREEN, 4) + lab(200, 213, 'phòng bằng', 'prevented by', GREEN) +
    box(12, 244, 182, 114, '#dcfce7', GREEN) + lab(103, 270, 'Cầu chì', 'Fuse') + lab(103, 324, 'Thay mới', 'Replace it') +
    box(206, 244, 182, 114, '#dcfce7', GREEN) + lab(297, 270, 'Cầu dao', 'Breaker') + lab(297, 324, 'Đóng lại', 'Reset it') +
    box(12, 384, 376, 62, '#dbeafe', BLUE) + lab(200, 410, 'Dòng nhỏ qua nam châm điện', 'Small current, electromagnet') + arrow(90, 450, 90, 494, BLUE, 4) + lab(236, 469, 'đóng hoặc ngắt', 'closes or opens', BLUE) +
    box(12, 500, 376, 62, '#dbeafe', BLUE) + lab(200, 526, 'Mạch 2 có dòng lớn', 'Circuit 2 with a large current'), 576);

  /* ---------- questions ---------- */
  function spot(x, y, n) { return rect(x - 18, y - 18, 36, 36, '#fef08a', INK, 6) + same(x, y + 8, n); }
  var figPlace = card(line('M91,190 H36 V48 H350 V123 M350,157 V190 H109 M230,48 V123 M230,157 V190', INK, 4) + dot(230, 48, 4, INK) + dot(230, 190, 4, INK) + cell(100, 190) + lamp(230, 140, true) + lamp(350, 140, true) +
    spot(230, 88, '1') + spot(120, 48, '2') + spot(350, 88, '3'), 220);
  var figCopper = card(line('M30,70 H122 M278,70 H370', INK, 7) + rect(118, 42, 26, 56, '#cbd5e1', GREY, 4) + rect(256, 42, 26, 56, '#cbd5e1', GREY, 4) + line('M131,70 C160,40 240,40 269,70', COPPER, 9) + lab(200, 122, 'Dây đồng to', 'Thick copper wire', COPPER), 160);
  var figStrip = card(D.relay({ k: 0, copper: 1 }) + D.loops() + '<rect x="150" y="207" width="100" height="9" fill="' + COPPER + '"/>' + lab(200, 240, 'Lá đồng', 'Copper', COPPER), 272);
  var figPump = card(rect(232, 34, 146, 164, '#ffffff', INK, 4) + '<rect x="235" y="150" width="140" height="45" fill="#93c5fd"/>' + dot(306, 142, 14, '#fb923c') + line('M306,128 V60', INK, 4) + rect(20, 40, 136, 66, '#ffffff') + lab(88, 68, 'Rơ-le', 'Relay') +
    line('M306,60 H156', GREY, 3, ' stroke-dasharray="7 6"') + line('M88,106 V136', INK, 4) + dot(88, 158, 22, '#cbd5e1') + line('M110,158 H204 V22 H262 V44', BLUE, 7) + lab(88, 206, 'Máy bơm', 'Pump'), 244);
  function plug(x, y) { return rect(x - 13, y, 26, 26, '#e2e8f0') + line('M' + (x - 6) + ',' + y + ' v-13 M' + (x + 6) + ',' + y + ' v-13', INK, 4) + line('M' + x + ',' + (y + 26) + ' q0,18 12,18', INK, 3); }
  var figUnplug = card(breaker(80, 84, false) + plug(190, 66) + plug(265, 66) + plug(340, 66) + lab(265, 146, 'Đã rút hết', 'All unplugged', INK), 186);
  var figTwo = card(same(116, 36, 'A') + same(306, 36, 'B') + '<g transform="translate(-60 46)">' + D.head({ k: 0 }) + '</g><g transform="translate(130 46)">' + D.head({ k: 0, nc: 1 }) + '</g>', 244);

  function mc(id, kind, prompt, options, explain, figure) {   // the right option has a third item
    var out = { id: id, type: 'mcq', kind: kind, prompt: prompt, explain: explain, options: options.map(function (o) { var x = { text: o[0], feedback: o[1] }; if (o[2]) x.correct = true; return x; }) };
    if (figure) out.figure = figure;
    return out;
  }
  var altFuse = q('Bên trái, sợi dây trong cầu chì còn nguyên. Bên phải, sợi dây đã chảy đứt.', 'Left: the wire inside the fuse is whole. Right: it has melted through.');
  var altBand = q('Ba thanh: dòng bình thường 2 A, cầu chì 5 A, dây chịu được 12 A.', 'Three bars: normal current 2 A, fuse 5 A, wire limit 12 A.');
  var altHeat = q('Dây trên có ít hạt mang điện chạy qua, hơi ấm. Dây dưới có rất nhiều hạt, đỏ rực và toả nhiệt.', 'The upper wire carries few charges and is just warm. The lower one carries many, glows red and gives off heat.');
  var altOn = q('Mạch 1 kín, cuộn dây hút lá sắt xuống chạm tiếp điểm. Mạch 2 kín, đèn sáng.', 'Circuit 1 is closed and the coil pulls the iron strip down onto the contact. Circuit 2 is closed and its lamp is lit.');
  var altSlow = q('Đồ thị dòng điện hơi cao hơn mức ghi, kéo dài một lúc rồi mới rơi về 0.', 'Graph: the current stays a little above the rating for a while, then drops to zero.');

  KL.registerLesson({
    id: 'p8-circuit-protection', version: 1, minutes: 28,
    summary: q('Vì sao người ta cố ý đặt một sợi dây dễ đứt vào mạch điện? Rơ-le và chuông điện hoạt động thế nào?', 'Why put a wire that breaks easily into a circuit on purpose? And how do relays and electric bells work?'),
    terms: [q('cầu chì', 'fuse'), q('cầu dao tự động (aptomat)', 'circuit breaker'), q('chập điện', 'short circuit'), q('quá tải', 'overload'), q('rơ-le', 'relay'), q('tiếp điểm', 'contact')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Kỹ thuật Điện - Điện tử', verified: '2026-12-26', title: q('Cầu dao tự động (aptomat) hoạt động thế nào', 'How a circuit breaker works'), url: 'https://www.youtube.com/watch?v=RzvETBSOO_k' },
      { kind: 'video', lang: 'vi', source: 'IT Học Điện', verified: '2026-12-26', title: q('Rơ-le là gì? Dòng nhỏ điều khiển dòng lớn', 'What is a relay? A small current controls a large one'), url: 'https://www.youtube.com/watch?v=ZerprKivNV4' },
      { kind: 'video', lang: 'en', source: 'The Engineering Mindset', verified: '2026-12-26', title: q('Bên trong cầu dao tự động (tiếng Anh)', 'Circuit breaker basics'), url: 'https://www.youtube.com/watch?v=VGj32euYZ2c' }
    ],
    steps: {
      hook: {
        scenario: q('Tối mưa lạnh, nhà Lan bật ấm nước, lò nướng và máy sưởi cùng lúc. Phụt, cả nhà tối om. Bố soi đèn pin, thấy sợi dây bên trong cầu chì đã đứt.',
          'On a cold, rainy evening, Lan\'s family runs the kettle, the oven and a heater together. Pop, the whole house goes dark. Dad shines a torch and sees that the wire inside the fuse has broken.'),
        figure: { svg: figHook, alt: q('Căn phòng tối, bóng đèn tắt, có ấm, lò nướng và máy sưởi. Vòng tròn phóng to cho thấy sợi dây trong cầu chì bị đứt.', 'A dark room with the lamp off, a kettle, an oven and a heater. A magnified circle shows the broken wire inside the fuse.') },
        prompt: q('Vì sao người ta lại dùng một sợi dây dễ đứt như thế?', 'Why would anyone use a wire that breaks so easily?'),
        options: [{ text: q('Để nó đứt trước khi dây nhà cháy', 'So it breaks before the house wires burn') }, { text: q('Vì dây ấy rẻ, chưa ai làm loại bền', 'Because it is cheap and nobody made a tougher one') }, { text: q('Để nhà dùng ít điện hơn', 'So the family uses less electricity') }],
        answer: 0,
        reveal: q('Sợi dây ấy được làm để đứt. Dòng điện quá lớn làm mọi đoạn dây nóng lên. Dây trong cầu chì chảy trước, mạch hở, dây trong tường kịp nguội. Mất điện một lúc còn hơn cháy nhà.',
          'That wire is made to break. Too large a current heats every piece of wire. The one in the fuse melts first, the circuit opens, and the wires in the wall can cool down. A dark evening is better than a house fire.')
      },
      explore: {
        intro: q('Có hai trò. **Cầu chì và dây**: con so ba số ampe rồi đoán kết quả. **Rơ-le**: con nhìn hình hai mạch rồi đoán đèn ở mạch 2. Mỗi câu chỉ tính lần đoán đầu tiên.',
          'There are two games. **Fuse and wire**: compare three numbers of amperes and guess the result. **Relay**: look at the two circuits and guess what the lamp in circuit 2 does. Only the first guess of each one counts.'),
        widget: 'p8-circuit-protection/guard-lab',
        tasks: [
          { id: 'p8cp-t1', auto: true, text: q('Trò Cầu chì và dây: đoán đúng ngay lần đầu 4 mạch.', 'Fuse and wire: guess 4 circuits right the first time.') },
          { id: 'p8cp-t2', auto: true, text: q('Trò Rơ-le: đoán đúng ngay lần đầu 4 rơ-le.', 'Relay: guess 4 relays right the first time.') },
          { id: 'p8cp-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: khi nào dây nóng quá mà cầu chì vẫn không đứt?', 'Answer for yourself, then tick: when does the wire get too hot while the fuse stays whole?') }
        ]
      },
      why: { blocks: [
        { type: 'chain', title: q('Dòng điện quá lớn nguy hiểm ở đâu?', 'What is dangerous about too much current?'), items: [
          item(figHeat, altHeat, q('Dòng điện làm dây nóng lên. Dòng càng lớn, dây càng nóng.', 'A current heats the wire. The larger the current, the hotter the wire.')),
          item(figShort, q('Mạch có pin và đèn. Một đoạn dây nối tắt hai dây trước đèn, dòng điện màu đỏ đi qua đoạn nối tắt, đèn tắt.', 'A circuit with a cell and a lamp. A piece of wire joins the two wires before the lamp; the red current takes this shortcut and the lamp is off.'),
            q('Chập điện là hai dây chạm nhau. Dòng điện đi tắt, không qua đèn. Lối tắt gần như không cản nên dòng tăng vọt.', 'In a short circuit two wires touch. Current takes the shortcut past the lamp. Almost nothing holds it back, so it shoots up.')),
          item(figOverload, q('Ba máy dùng 8 A, 9 A và 5 A cùng nối vào một dây chung. Dây chung mang 22 A.', 'Three appliances using 8 A, 9 A and 5 A share one wire. That wire carries 22 A.'),
            q('Quá tải là quá nhiều máy chạy cùng lúc. Dây chung phải chở dòng điện của tất cả các máy.', 'An overload is too many appliances at once. The shared wire carries the current of them all.')),
          item(figFire, q('Dây điện nóng đỏ, vỏ nhựa chảy ra và bốc lửa.', 'A wire glows red; its plastic cover melts and catches fire.'), q('Dây nóng quá thì vỏ nhựa chảy và có thể bắt lửa, kể cả khi dây nằm trong tường.', 'An overheated wire melts its cover and can start a fire, even inside a wall.'))
        ] },
        { type: 'chain', title: q('Hai người gác cho mạch điện', 'Two guards for a circuit'), items: [
          item(figFuse, altFuse, q('Dây trong cầu chì dễ nóng chảy. Nó đứt thì mạch hở, hết dòng điện. Cầu chì chỉ dùng được một lần.', 'The wire in a fuse melts easily. Once it breaks, the circuit is open and the current stops. A fuse works only once.')),
          item(figBreaker, q('Bên trái, cần gạt của cầu dao ở trên, đang đóng. Bên phải, cần gạt đã tự bật xuống.', 'Left: the breaker lever is up, closed. Right: the lever has flipped down by itself.'),
            q('Cầu dao tự động thì bật ra, tách tiếp điểm. Sửa xong lỗi, người lớn đóng lại và dùng tiếp.', 'A circuit breaker flips and separates its contacts. Once the fault is fixed, an adult resets it.')),
          item(figSeries, q('Một vòng dây có pin, cầu chì rồi tới đèn. Mũi tên chỉ dòng điện qua cầu chì trước khi tới đèn.', 'One loop with a cell, a fuse and then a lamp. An arrow shows the current passing the fuse before the lamp.'),
            q('Cả hai được mắc nối tiếp, để dòng điện nào cũng phải đi qua. Người gác chỉ canh được dòng đi qua mình.', 'Both are connected in series, so all the current must pass. A guard can only watch the current that goes through it.')),
          item(figBand, altBand, q('Số ghi trên cầu chì phải lớn hơn dòng bình thường, nhưng nhỏ hơn mức dây chịu được.', 'The number on the fuse must be above the normal current but below what the wire can bear.'))
        ] },
        { type: 'callout', kind: 'myth', text: q('Cầu chì ghi số càng lớn càng an toàn? Không. Số quá lớn thì dây trong tường hỏng trước, cầu chì vẫn chưa đứt.', 'Is a fuse with a bigger number safer? No. If the number is too big, the wire in the wall fails first and the fuse is still whole.') },
        { type: 'callout', kind: 'myth', text: q('Có cầu dao thường thì không lo điện giật? Sai. Nó canh dây khỏi cháy. Chống giật cần thiết bị chống dòng rò.', 'Does an ordinary breaker keep you safe from shock? No. It guards wires against fire. Shock protection needs a residual-current device.') },
        { type: 'check', question: mc('p8cp-c1', 'explain', q('Thầy chỉ có một cầu chì mà muốn canh cho cả hai nhánh đèn. Thầy nên đặt cầu chì vào chỗ số mấy?', 'A teacher has only one fuse but wants it to guard both lamp branches. At which numbered place should it go?'), [
          [q('Chỗ số 1', 'Number 1'), q('Nếu nhánh bên phải bị chập, dòng điện lớn có đi qua chỗ này không?', 'If the right-hand branch has a short, does the large current pass here?')],
          [q('Chỗ số 2', 'Number 2'), q('Dòng điện của cả hai nhánh đều đi qua đây.', 'The current of both branches passes here.'), 1],
          [q('Chỗ số 3', 'Number 3'), q('Chỗ này nằm trong một nhánh. Nhánh còn lại lấy ai canh?', 'This place is inside one branch. Who guards the other one?')]
        ], q('Chỗ số 2 nằm trước chỗ rẽ nên mang dòng điện chung. Nhánh nào hỏng thì cầu chì cũng thấy dòng quá lớn.', 'Number 2 lies before the fork, so it carries the shared current. Whichever branch fails, the fuse meets the large current.'),
          { svg: figPlace, alt: q('Mạch có pin và hai đèn ở hai nhánh. Số 1 nằm trong nhánh đèn bên trái, số 2 nằm trên dây chung, số 3 nằm trong nhánh đèn bên phải.', 'A circuit with a cell and two lamps in two branches. Place 1 is in the left lamp branch, place 2 on the shared wire, place 3 in the right lamp branch.') }) },
        { type: 'chain', title: q('Chập và quá tải ngắt khác nhau', 'Shorts and overloads trip differently'), items: [
          item(figFast, q('Đồ thị dòng điện vọt lên rất cao, vượt mức ghi rồi rơi ngay về 0.', 'Graph: the current shoots far above the rating and drops to zero at once.'), q('Chập điện làm dòng vọt lên rất cao. Nam châm điện trong cầu dao giật tiếp điểm ra gần như tức thì.', 'A short makes the current shoot up. An electromagnet in the breaker pulls the contacts apart almost at once.')),
          item(figSlow, altSlow, q('Quá tải nhẹ thì chậm hơn. Lá kim loại trong cầu dao phải nóng dần, cong dần rồi mới làm mạch ngắt.', 'A mild overload is slower. A metal strip in the breaker must warm up and bend before it opens the circuit.'))
        ] },
        { type: 'chain', title: q('Dòng nhỏ điều khiển mạch khác', 'A small current controls another circuit'), items: [
          item(figRelayOff, q('Mạch 1 có pin, công tắc K đang mở và cuộn dây. Mạch 2 có pin, đèn và lá sắt chưa chạm tiếp điểm, đèn tắt.', 'Circuit 1 has a cell, open switch K and a coil. Circuit 2 has a cell, a lamp and an iron strip not touching its contact; the lamp is off.'),
            q('Rơ-le gồm hai mạch không nối với nhau. Mạch 1 có nam châm điện. Mạch 2 có lá sắt và tiếp điểm.', 'A relay has two circuits that are not joined. Circuit 1 has an electromagnet. Circuit 2 has an iron strip and a contact.')),
          item(figRelayOn, altOn, q('Đóng K, nam châm hút lá sắt chạm tiếp điểm, mạch 2 kín. Nhờ vậy dòng nhỏ bật được dòng lớn.', 'Close K: the magnet pulls the strip onto the contact and circuit 2 closes. So a small current turns on a large one.')),
          item(figBell, q('Chuông điện có pin, nút K, cuộn dây, lá sắt gắn búa và một chuông tròn. Dòng điện vào cuộn dây phải đi qua lá sắt và tiếp điểm.', 'An electric bell: a cell, button K, a coil, an iron strip with a hammer, and a round gong. Current to the coil must pass the strip and its contact.'),
            q('Chuông điện: búa bị hút, gõ chuông và làm hở mạch. Lò xo kéo búa về, mạch lại kín. Cứ thế chuông reo.', 'Electric bell: the hammer is pulled, strikes and opens the circuit. The spring brings it back and the circuit closes. So it keeps ringing.'))
        ] },
        { type: 'check', question: mc('p8cp-c2', 'explain', q('Máy bơm ở mạch 2 cần dòng 9 A. Cuộn dây rơ-le ở mạch 1 chỉ cần 0,2 A. Khi bơm đang chạy, dòng điện qua nút bấm ở mạch 1 bằng bao nhiêu?', 'The pump in circuit 2 needs 9 A. The relay coil in circuit 1 needs only 0.2 A. While the pump runs, how large is the current through the button in circuit 1?'), [
          [q('Bằng dòng qua cuộn dây', 'Same as through the coil'), q('Nút bấm và cuộn dây nằm chung một vòng dây.', 'The button and the coil share one loop.'), 1],
          [q('Bằng dòng qua máy bơm', 'Same as through the pump'), q('Con lần theo dây từ nút bấm xem có tới được máy bơm không.', 'Follow the wire from the button. Does it ever reach the pump?')],
          [q('Bằng tổng của hai dòng', 'The sum of both currents'), q('Muốn cộng thì hai dòng phải gặp nhau trên một dây. Hai mạch này có dây chung không?', 'To add up, two currents must meet in one wire. Do these circuits share a wire?')]
        ], q('Hai mạch tách rời nên nút bấm chỉ mang 0,2 A. Nhờ vậy, một nút nhỏ bật được máy bơm lớn mà không bị nóng.', 'The circuits are separate, so the button carries only 0.2 A. That is how a small button can start a big pump without getting hot.')) },
        { type: 'callout', kind: 'warning', text: q('Con không mở tủ điện, không thay cầu chì. Cầu dao cứ nhảy lại thì gọi người lớn và thợ điện. Chỉ thử với pin tới 4,5 V, có người lớn.', 'Never open a fuse box or change a fuse. If a breaker keeps tripping, call an adult and an electrician. Experiment only with batteries up to 4.5 V, with an adult.') },
        { type: 'callout', kind: 'model', text: q('Trò đoán coi cầu chì đứt khi vượt số ghi. Cầu chì thật chịu được hơi quá mức một lúc, quá càng nhiều thì đứt càng nhanh.', 'In the game a fuse blows above its number. A real one can bear a little extra for a while; the more extra, the faster it blows.') }
      ] },
      summary: {
        figure: { svg: figSummary, alt: q('Dòng điện quá lớn làm dây nóng, có thể cháy. Phòng bằng cầu chì, đứt thì thay mới, hoặc cầu dao tự động, ngắt rồi đóng lại được. Phần dưới: dòng nhỏ qua nam châm điện đóng hoặc ngắt mạch 2 có dòng lớn.',
          'Too large a current makes hot wires and a possible fire. It is prevented by a fuse, which melts and is replaced, or by a breaker, which trips and can be reset. Below: a small current through an electromagnet closes or opens circuit 2 with a large current.') },
        keyPoints: [
          item(figHeat, altHeat, q('Dòng điện càng lớn, dây càng nóng.', 'The larger the current, the hotter the wire.')),
          item(figFuse, altFuse, q('Cầu chì chỉ dùng một lần, cầu dao thì đóng lại được.', 'A fuse works once; a breaker can be reset.')),
          item(figBand, altBand, q('Mức ghi nằm giữa dòng bình thường và mức dây chịu.', 'The rating sits between normal current and wire limit.')),
          item(figSlow, altSlow, q('Chập thì ngắt ngay, quá tải nhẹ thì ngắt chậm.', 'Shorts trip at once, mild overloads trip slowly.')),
          item(figRelayOn, altOn, q('Rơ-le: dòng nhỏ mạch 1 điều khiển mạch 2.', 'Relay: a small current controls circuit 2.'))
        ],
        links: [
          { lesson: 'p8-circuits', note: q('Con đã biết mạch hở thì hết dòng điện. Cầu chì và cầu dao dùng đúng điều đó, tự làm hở mạch khi có nguy hiểm.', 'You know that an open circuit carries no current. Fuses and breakers use this: they open the circuit by themselves when there is danger.') },
          { lesson: 'p7-electromagnet', note: q('Nam châm điện chỉ hút khi có dòng điện. Nhờ vậy rơ-le và chuông điện đóng, ngắt được mạch.', 'An electromagnet pulls only while current flows. That lets relays and bells open and close circuits.') }
        ]
      },
      practice: { questions: [
        mc('p8cp-p1', 'real-world', q('Phòng thực hành hay bị lắp nhầm dây, tuần nào cũng vài lần quá dòng. Lần nào thầy cũng tìm ra lỗi và sửa ngay. Nên lắp gì để an toàn mà đỡ phải mua đồ thay?', 'In a school lab, wiring mistakes cause too much current several times a week. The teacher always finds and fixes the fault at once. What is safe and saves buying replacements?'), [
          [q('Cầu chì loại nhỏ hơn mức cũ', 'A fuse smaller than the old one'), q('Loại nhỏ hơn thì đứt ít đi hay nhiều lên?', 'Would a smaller one blow less often, or more?')],
          [q('Dây dẫn to hơn, bỏ cầu chì đi', 'Thicker wire and no fuse at all'), q('Khi lắp nhầm thành chập điện, cái gì sẽ ngắt mạch?', 'When a mistake makes a short circuit, what will cut it off?')],
          [q('Cầu dao tự động đúng mức', 'A breaker with the right rating'), q('Sửa xong là đóng lại được, không tốn đồ mới.', 'After the repair it can be closed again; nothing new to buy.'), 1]
        ], q('Cả cầu chì lẫn cầu dao đều ngắt được mạch. Chỗ hay gặp sự cố thì cầu dao tiện hơn, vì dùng lại được nhiều lần.', 'Both a fuse and a breaker cut the circuit. Where faults are frequent, a breaker is handier because it can be used again and again.')),
        { id: 'p8cp-p2', type: 'numeric', kind: 'compute',
          prompt: q('Giả sử một mạch bình thường có dòng 4 A, dây chịu được tới 9 A. Có bốn loại cầu chì ghi 3, 6, 10 và 16 ampe. Thợ điện nên lắp loại ghi bao nhiêu ampe?', 'Suppose a circuit normally carries 4 A and its wire can bear 9 A. There are four fuses, marked 3, 6, 10 and 16 amperes. Which one should the electrician fit?'),
          answer: 6, tolerance: 0, unit: q('A', 'A'),
          wrongFeedback: q('Con thử từng loại với hai câu hỏi. Lúc máy chạy bình thường nó có đứt không? Lúc dây sắp quá nóng nó có đứt không?', 'Test each fuse with two questions. Does it blow in normal use? Does it blow when the wire is about to overheat?'),
          commonErrors: [
            { value: 3, feedback: q('Máy vừa chạy bình thường thì cầu chì này đã đứt rồi.', 'This fuse blows as soon as the machine runs normally.') },
            { value: 10, feedback: q('Con so loại này với mức dây chịu được. Cái nào tới trước?', 'Compare this one with the wire limit. Which is reached first?') },
            { value: 16, feedback: q('Khi dòng điện lên 12 A, cầu chì này chưa đứt. Dây thì sao?', 'At 12 A this fuse is still whole. What about the wire?') }
          ],
          explain: q('Phải lớn hơn 4 và nhỏ hơn 9, chỉ có loại 6 ampe nằm giữa. Loại 3 đứt oan, loại 10 và 16 để dây nóng quá.', 'It must be above 4 and below 9; only the 6-ampere fuse fits. The 3 blows for nothing; the 10 and 16 let the wire overheat.') },
        mc('p8cp-p3', 'find-error', q('Cầu chì nhà bác Tư cứ đứt hoài. Bác lắp dây đồng to vào chỗ ấy. Ba ngày sau không mất điện nữa, bác nói: “Vậy là sửa xong rồi.” Bác sai ở đâu?', 'Mr Tu\'s fuse kept blowing, so he put thick copper wire in its place. For three days the power stayed on and he said, “It is fixed.” Where is he wrong?'), [
          [q('Dây đồng dẫn điện kém nên máy sẽ chạy yếu', 'Copper conducts badly, so machines will run weakly'), q('Lõi dây điện làm bằng gì? Đồng dẫn điện tốt hay kém?', 'What is the core of a cable made of? Does copper conduct well or badly?')],
          [q('Dòng quá lớn vẫn còn, chỉ là không bị ngắt', 'The large current remains; nothing cuts it off'), q('Không mất điện chưa có nghĩa là hết lỗi.', 'Power staying on does not mean the fault is gone.'), 1],
          [q('Ba ngày còn ít, phải chờ đủ một tháng', 'Three days is too short; he must wait a month'), q('Chờ lâu hơn thì dây trong tường nguội đi hay cứ nóng mãi?', 'If he waits longer, do the wires in the wall cool down or stay hot?')]
        ], q('Cầu chì đứt hoài là lời báo có lỗi. Dây đồng to rất khó chảy nên lời báo mất đi, còn dây trong tường vẫn nóng. Phải gọi thợ điện tìm nguyên nhân.', 'A fuse that keeps blowing is a warning. Thick copper hardly ever melts, so the warning is gone while the wires in the wall stay hot. An electrician must find the cause.'),
          { svg: figCopper, alt: q('Đế cầu chì có một sợi dây đồng to nối giữa hai đầu kẹp.', 'A fuse holder with a thick copper wire between its two clips.') }),
        { id: 'p8cp-p4', type: 'order', kind: 'explain',
          prompt: q('Bể nước trên mái tự bơm nhờ một cái phao và một rơ-le. Xếp các việc theo thứ tự xảy ra, bắt đầu từ lúc bể vơi.', 'A roof tank fills itself with the help of a float and a relay. Put the events in order, starting when the tank runs low.'),
          items: [
            { text: q('Phao hạ xuống, đóng mạch pin', 'The float drops and closes the battery circuit') },
            { text: q('Cuộn dây trở thành nam châm', 'The coil becomes a magnet') },
            { text: q('Lá sắt chạm tiếp điểm', 'The iron strip touches the contact') },
            { text: q('Máy bơm chạy, nước dâng lên', 'The pump runs and the water rises') },
            { text: q('Phao nổi lên, mạch pin hở', 'The float rises and the battery circuit opens') }
          ],
          wrongFeedback: q('Với mỗi việc, con hỏi việc nào phải xảy ra trước thì nó mới xảy ra được.', 'For each event, ask what must happen first to make it possible.'),
          explain: q('Phao chỉ đóng mạch nhỏ. Mạch nhỏ làm nam châm hút, nhờ đó mạch của bơm kín. Nước đầy thì phao tự ngắt, nam châm nhả, bơm dừng.', 'The float only closes the small circuit. That makes the magnet pull, which closes the pump circuit. When the tank is full, the float opens the small circuit, the magnet lets go and the pump stops.'),
          figure: { svg: figPump, alt: q('Bể nước còn ít nước, một phao nổi trên mặt nước nối với hộp rơ-le. Dưới rơ-le là máy bơm có ống dẫn lên bể.', 'A tank with little water; a float on the surface is linked to a relay box. Below the relay is a pump with a pipe to the tank.') } },
        mc('p8cp-p5', 'connect', q('Ở bài nam châm điện, con đã biết nam châm hút những vật nào. Nhóm con làm rơ-le chạy pin nhưng lắp nhầm lá đồng thay cho lá sắt, như hình. Đóng K thì sao?', 'From the electromagnet lesson you know which things a magnet attracts. Your group builds a battery relay but fits a copper strip instead of an iron one, as shown. What happens when K is closed?'), [
          [q('Đèn vẫn không sáng chút nào', 'The lamp does not light at all'), q('Nam châm không hút đồng nên lá ấy đứng yên.', 'A magnet does not attract copper, so the strip stays put.'), 1],
          [q('Đèn sáng như khi dùng lá sắt', 'The lamp lights as with iron'), q('Muốn đèn sáng thì lá phải chạm tiếp điểm. Lực nào kéo nó xuống?', 'To light the lamp the strip must touch the contact. What pulls it down?')],
          [q('Đèn sáng nhưng yếu hơn trước', 'The lamp lights, only dimmer'), q('Con xem hình. Giữa lá đồng và tiếp điểm có khe hở không?', 'Look at the picture. Is there a gap between the copper strip and the contact?')]
        ], q('Cuộn dây vẫn thành nam châm, nhưng đồng không phải vật liệu từ. Lá đồng dẫn điện tốt mà không bị hút xuống, nên mạch 2 vẫn hở.', 'The coil does become a magnet, but copper is not magnetic. The strip conducts well yet is not pulled down, so circuit 2 stays open.'),
          { svg: figStrip, alt: q('Rơ-le có công tắc K đang mở. Lá phía trên cuộn dây làm bằng đồng, cách tiếp điểm một khe hở.', 'A relay with switch K open. The strip above the coil is made of copper, with a gap to the contact.') }),
        mc('p8cp-p6', 'what-if', q('Cầu dao nhà Mai nhảy, bố gọi thợ điện. Chú thợ rút hết phích cắm, tắt hết đèn rồi mới đóng cầu dao. Nếu cầu dao vẫn nhảy ngay thì nên nghi điều gì?', 'The breaker at Mai\'s home trips, so Dad calls an electrician. He unplugs everything, turns off all lamps, then closes the breaker. If it still trips at once, what should they suspect?'), [
          [q('Quá nhiều máy chạy cùng lúc', 'Too many machines running at once'), q('Lúc ấy còn mấy máy đang chạy?', 'How many machines are running at that moment?')],
          [q('Một máy đang cắm bị chập', 'A short in a plugged-in machine'), q('Con nhìn hình xem còn phích nào cắm trong ổ không.', 'Look at the picture. Is any plug still in a socket?')],
          [q('Dây trong tường hoặc cầu dao hỏng', 'Faulty wall wires or a faulty breaker'), q('Máy đã rút hết nên chỉ còn hai chỗ này.', 'With every machine unplugged, only these are left.'), 1]
        ], q('Chú thợ loại trừ dần. Không còn máy nào nên không phải quá tải, cũng không phải máy hỏng. Còn lại là đường dây và chính cầu dao, chú phải đo tiếp mới biết.', 'The electrician rules things out. With no machine connected, it is neither an overload nor a broken machine. The wiring and the breaker itself remain, and he must measure to find out.'),
          { svg: figUnplug, alt: q('Cầu dao có cần gạt ở phía dưới, bên cạnh là ba phích cắm đã rút ra.', 'A breaker with its lever down, next to three plugs that have been pulled out.') })
      ] },
      apply: {
        intro: q('Giờ con làm người tư vấn. Việc sửa thật luôn để thợ điện làm.', 'Now you are the adviser. Real repairs are always left to an electrician.'),
        questions: [
          mc('p8cp-a1', 'real-world', q('Bếp nhà Hà có dây chịu được 20 A và cầu dao 16 A. Bếp mới mua chạy bình thường đã cần 25 A. Thợ điện nên đổi thành bộ nào?', 'Ha\'s kitchen has a wire that can bear 20 A and a 16 A breaker. The new cooker needs 25 A in normal use. Which set should the electrician fit?'), [
            [q('Giữ dây 20 A, cầu dao 32 A', 'Keep the 20 A wire, 32 A breaker'), q('Khi bếp chạy, dây phải chở 25 A. Dây này chịu nổi không?', 'With the cooker on, the wire carries 25 A. Can this one take it?')],
            [q('Dây mới 40 A, cầu dao 16 A', 'New 40 A wire, 16 A breaker'), q('Bếp vừa chạy bình thường thì cầu dao này làm gì?', 'What will this breaker do as soon as the cooker runs normally?')],
            [q('Dây mới 40 A, cầu dao 32 A', 'New 40 A wire, 32 A breaker'), q('Xếp từ nhỏ tới lớn được 25, 32, 40.', 'In order of size: 25, 32, 40.'), 1]
          ], q('Máy cần nhiều hơn mức dây cũ chịu được, nên phải đổi cả dây. Sau đó chọn cầu dao nằm giữa 25 A và 40 A. Chỉ đổi cầu dao thì dây cũ sẽ nóng quá mức.', 'The cooker needs more than the old wire can bear, so the wire must change too. Then pick a breaker between 25 A and 40 A. Changing only the breaker would leave the old wire to overheat.')),
          mc('p8cp-a2', 'real-world', q('Con thiết kế đèn cầu thang tự sáng khi nhà mất điện. Mạch 1 lấy điện của nhà qua bộ nguồn an toàn, mạch 2 có pin và đèn. Hình vẽ lúc cuộn dây không có điện. Chọn rơ-le nào?', 'You design a stair lamp that lights by itself in a power cut. Circuit 1 uses house power through a safe adapter; circuit 2 has a battery and lamp. The picture shows the coils without current. Which relay?'), [
            [q('Chỉ rơ-le A', 'Only relay A'), q('Khi nhà mất điện, nam châm còn hút không? Lúc đó tiếp điểm của A ra sao?', 'In a power cut, does the magnet still pull? What do the contacts of A do then?')],
            [q('Chỉ rơ-le B', 'Only relay B'), q('Mất điện thì lá sắt được thả ra, đúng lúc mạch đèn kín.', 'With no power the strip is let go, just as the lamp circuit closes.'), 1],
            [q('A hay B đều được', 'Either A or B works'), q('Con so hai hình. Lá sắt có chạm tiếp điểm ở cả hai không?', 'Compare the pictures. Does the strip touch the contact in both?')]
          ], q('Lúc có điện, nam châm của B giữ lá sắt rời tiếp điểm nên đèn tắt, đỡ tốn pin. Mất điện thì lò xo kéo lá sắt lên, đèn sáng. A làm ngược lại.', 'While there is power, the magnet of B holds the strip away from the contact, so the lamp is off and saves the battery. In a power cut the spring lifts the strip and the lamp lights. A does the opposite.'),
            { svg: figTwo, alt: q('Hai rơ-le khi cuộn dây không có điện. Ở A, lá sắt không chạm tiếp điểm phía dưới. Ở B, lá sắt đang chạm tiếp điểm phía trên.', 'Two relays with no current in the coil. In A the iron strip does not touch the contact below. In B the strip touches the contact above.') }),
          { id: 'p8cp-a3', type: 'open', kind: 'explain',
            prompt: q('Nhà An vừa đóng cầu dao là nó nhảy lại ngay. Nhà Bình thì bật nhiều máy khoảng một giờ cầu dao mới nhảy. Con đoán nguyên nhân ở mỗi nhà và khuyên họ nên làm gì.', 'At An\'s home the breaker trips the moment it is closed. At Binh\'s it trips only after many machines have run for about an hour. Guess the cause in each home and say what each family should do.'),
            points: [
              q('Nhà An nhảy ngay nên có thể bị chập. Không đóng lại nữa, gọi thợ điện.', 'An\'s trips at once, so a short is likely. Stop resetting and call an electrician.'),
              q('Nhà Bình nhảy chậm nên có thể quá tải. Tắt bớt máy, đừng bật cùng lúc.', 'Binh\'s trips slowly, so an overload is likely. Run fewer machines at once.'),
              q('Không đổi cầu dao lớn hơn. Vẫn nhảy thì gọi thợ điện.', 'Do not fit a bigger breaker. If it still trips, call an electrician.')
            ],
            model: q('Nhà An có thể bị chập, vì dòng vọt lên thì cầu dao ngắt ngay. Phải để yên và gọi thợ điện. Nhà Bình có thể quá tải, vì cầu dao nóng dần mới ngắt. Nên bớt máy chạy cùng lúc. Cả hai nhà đừng lắp cầu dao lớn hơn.', 'An\'s home may have a short: the current shoots up and the breaker trips at once. Leave it off and call an electrician. Binh\'s may be overloaded: the breaker warms up first. Run fewer machines together. Neither should fit a bigger breaker.'),
            explain: q('Thời gian tới lúc nhảy là một manh mối, chưa phải kết luận chắc chắn. Thợ điện sẽ đo để biết rõ.', 'The time before tripping is a clue, not proof. An electrician measures to be sure.') }
        ],
        mission: q('Nhờ bố mẹ chỉ cho con chỗ đặt cầu dao trong nhà. Con chỉ đứng nhìn, không chạm. Con đọc số ampe ghi trên từng cầu dao và hỏi xem mỗi cái canh cho phòng nào.', 'Ask your parents to show you where the breakers are at home. Only look, do not touch. Read the number of amperes on each breaker and ask which room it guards.')
      },
      review: { cards: [
        { id: 'p8cp-r1', front: q('Vì sao dòng điện quá lớn nguy hiểm?', 'Why is too large a current dangerous?'), back: q('Dây nóng lên quá mức, vỏ nhựa chảy và có thể gây cháy.', 'The wire overheats, its cover melts and a fire can start.') },
        { id: 'p8cp-r2', front: q('Cầu chì và cầu dao tự động giống và khác nhau ở đâu?', 'How are a fuse and a circuit breaker alike and different?'), back: q('Cả hai ngắt mạch khi dòng quá lớn. Cầu chì đứt thì phải thay, cầu dao thì đóng lại được sau khi sửa lỗi.', 'Both open the circuit when the current is too large. A blown fuse must be replaced; a breaker can be reset once the fault is fixed.') },
        { id: 'p8cp-r3', front: q('Chọn số ghi trên cầu chì thế nào?', 'How do you choose the number on a fuse?'), back: q('Lớn hơn dòng bình thường, nhỏ hơn mức dây chịu được. Không thay bằng dây đồng.', 'Above the normal current and below what the wire can bear. Never replace it with copper wire.') },
        { id: 'p8cp-r4', front: q('Rơ-le dùng để làm gì?', 'What is a relay for?'), back: q('Dùng dòng nhỏ qua nam châm điện để đóng hoặc ngắt một mạch khác, thường có dòng lớn hơn.', 'It uses a small current through an electromagnet to close or open another circuit, often one with a larger current.') },
        { id: 'p8cp-r5', front: q('Cầu dao cứ nhảy lại thì con làm gì?', 'What do you do if a breaker keeps tripping?'), back: q('Không đụng vào, báo người lớn để gọi thợ điện. Đó là dấu hiệu mạch có lỗi hoặc quá tải.', 'Do not touch it. Tell an adult, who calls an electrician. It is a sign of a fault or an overload.') }
      ] }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
