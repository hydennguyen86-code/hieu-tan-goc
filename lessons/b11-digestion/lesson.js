/* Lesson: b11-digestion — Dinh dưỡng và tiêu hoá ở động vật (Sinh học 11, Chương 1, Bài 8). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-digestion/gut-lab'].model, D = M.draw;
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
  function man(x, y, c) { return dot(x, y, 14, c || '#fcd9b6') + path('M' + x + ',' + (y + 14) + ' V' + (y + 52) + ' M' + (x - 18) + ',' + (y + 28) + ' H' + (x + 18) + ' M' + x + ',' + (y + 52) + ' L' + (x - 13) + ',' + (y + 76) + ' M' + x + ',' + (y + 52) + ' L' + (x + 13) + ',' + (y + 76), INK, 6); }
  function sun(x, y) { return path('M' + (x - 26) + ',' + y + ' H' + (x + 26) + ' M' + x + ',' + (y - 26) + ' V' + (y + 26) + ' M' + (x - 18) + ',' + (y - 18) + ' L' + (x + 18) + ',' + (y + 18) + ' M' + (x - 18) + ',' + (y + 18) + ' L' + (x + 18) + ',' + (y - 18), '#f59e0b', 4) + dot(x, y, 14, '#fde047'); }
  function leaf(x, y) { return '<path d="M' + (x - 34) + ',' + y + ' Q' + x + ',' + (y - 40) + ' ' + (x + 34) + ',' + y + ' Q' + x + ',' + (y + 40) + ' ' + (x - 34) + ',' + y + ' Z" fill="#22c55e" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x - 26) + ',' + y + ' H' + (x + 26), '#15803d', 4); }
  function drop(x, y) { return '<path d="M' + x + ',' + (y - 13) + ' Q' + (x + 15) + ',' + (y + 8) + ' ' + x + ',' + (y + 11) + ' Q' + (x - 15) + ',' + (y + 8) + ' ' + x + ',' + (y - 13) + ' Z" fill="#38bdf8" stroke="' + INK + '" stroke-width="2"/>'; }
  function tree(x, y) { return tile(x - 8, y + 24, 16, 52, '#a16207') + '<ellipse cx="' + x + '" cy="' + y + '" rx="44" ry="27" fill="#22c55e" stroke="' + INK + '" stroke-width="3"/>'; }
  function roots(x, y) { return path('M' + x + ',' + y + ' V' + (y + 66) + ' M' + x + ',' + (y + 18) + ' L' + (x - 24) + ',' + (y + 40) + ' M' + x + ',' + (y + 18) + ' L' + (x + 24) + ',' + (y + 40) + ' M' + x + ',' + (y + 40) + ' L' + (x - 16) + ',' + (y + 60) + ' M' + x + ',' + (y + 40) + ' L' + (x + 16) + ',' + (y + 60), '#a16207', 6); }
  function dots(list, c) { return list.map(function (p) { return dot(p[0], p[1], 8, c); }).join(''); }
  function tuber(x, y) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="26" ry="19" fill="#d6a76a" stroke="' + INK + '" stroke-width="3"/>'; }
  function gate(x, y, open) { var d = open ? 22 : 11, r = open ? 13 : 10; return [-1, 1].map(function (k) { return '<ellipse cx="' + (x + k * d) + '" cy="' + y + '" rx="' + r + '" ry="36" fill="#4ade80" stroke="' + INK + '" stroke-width="3"/>'; }).join(''); }
  function sep(x) { return path('M' + x + ',14 V110', '#94a3b8', 3); }

  function meat(x, y) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="26" ry="18" fill="#f87171" stroke="' + INK + '" stroke-width="3"/>' + dot(x - 8, y, 6, '#fff'); }
  function pouch(x, y) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="30" ry="24" fill="#fca5a5" stroke="' + INK + '" stroke-width="3"/>'; }
  function gut(x, y, n) { var d = 'M' + x + ',' + y, i; for (i = 0; i < n; i += 1) d += ' V' + (y - 32) + ' H' + (x + 12 + 24 * i) + ' V' + (y + 32) + ' H' + (x + 24 + 24 * i); return path(d + ' V' + y + ' H' + (x + 24 * n + 12), '#be185d', 6); }
  function bugs(list) { return list.map(function (p) { return dot(p[0], p[1], 5, '#a855f7'); }).join(''); }
  function villi(x, y) { var d = 'M' + x + ',' + y, i; for (i = 0; i < 4; i += 1) d += ' V' + (y - 44) + ' Q' + (x + 9 + 32 * i) + ',' + (y - 60) + ' ' + (x + 18 + 32 * i) + ',' + (y - 44) + ' V' + y + ' H' + (x + 32 + 32 * i); return path(d, '#be185d', 5); }
  function tooth(x, y) { return '<path d="M' + (x - 22) + ',' + (y - 26) + ' H' + (x + 22) + ' V' + (y + 4) + ' L' + (x + 14) + ',' + (y + 32) + ' L' + x + ',' + (y + 8) + ' L' + (x - 14) + ',' + (y + 32) + ' L' + (x - 22) + ',' + (y + 4) + ' Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>'; }
  function fang(x, y) { return '<path d="M' + (x - 16) + ',' + (y - 28) + ' H' + (x + 16) + ' L' + x + ',' + (y + 34) + ' Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>'; }

  var figHook = card(path('M30,104 Q36,60 26,34 M50,104 Q50,56 52,24 M70,104 Q66,64 80,36', '#22c55e', 7) + go(104, 66, 148, 66, INK) + '<ellipse cx="210" cy="60" rx="48" ry="28" fill="#64748b" stroke="' + INK + '" stroke-width="3"/>' + path('M180,86 V108 M240,86 V108', '#475569', 10) + big(332, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figSteps = card(tooth(44, 58) + go(76, 62, 104, 62, INK) + pouch(146, 62) + go(186, 62, 212, 62, INK) + villi(224, 92) + go(362, 62, 384, 62, INK), 124);
  var figCell = card('<ellipse cx="90" cy="62" rx="66" ry="42" fill="#fef3c7" stroke="' + INK + '" stroke-width="3"/>' + dot(62, 66, 10, '#a855f7') + '<circle cx="112" cy="58" r="18" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + dot(112, 58, 7, '#f97316') + sep(186) + path('M248,16 V38 Q214,54 222,84 Q232,108 266,108 Q300,108 310,84 Q318,54 284,38 V16', INK, 5) + dot(266, 82, 11, '#f97316'), 124);
  var figTube = card(path('M20,34 H380 M20,92 H380', INK, 5) + dot(58, 63, 16, '#f97316') + go(84, 63, 124, 63, INK) + dot(156, 63, 11, '#f97316') + go(180, 63, 220, 63, INK) + dot(250, 63, 7, '#f97316') + go(272, 63, 312, 63, INK) + dot(342, 63, 5, '#a16207'), 126);

  /* learning part 2 */
  var figStart = card(tooth(44, 58) + go(76, 62, 110, 62, INK) + pouch(154, 62) + big(240, 74, 'HCl', '#c2410c', 28) + go(274, 62, 310, 62, INK) + meat(346, 62).replace('rx="26" ry="18"', 'rx="18" ry="12"'), 124);
  var figBile = card(dot(56, 62, 30, '#fde047') + go(98, 62, 146, 62, GREEN) + [[170, 40], [200, 60], [172, 84], [226, 36], [230, 88]].map(function (p) { return dot(p[0], p[1], 9, '#fde047'); }).join('') + go(252, 62, 298, 62, INK) + path('M314,44 L340,52 M320,70 L346,62 M316,92 L342,86', '#ca8a04', 6), 124);
  var figVilli = card(villi(40, 100) + dots([[66, 20], [104, 18], [138, 22]], '#4ade80') + go(190, 62, 238, 62, INK) + path('M256,46 H366', '#ef4444', 10) + path('M256,82 H366', '#eab308', 10), 124);

  /* learning part 3 */
  var figDiet = card(fang(38, 58) + pouch(92, 62) + gut(134, 62, 1) + sep(190) + tooth(222, 58) + gut(258, 62, 4), 124);
  var figCud = card('<circle cx="70" cy="62" r="42" fill="#bbf7d0" stroke="' + INK + '" stroke-width="3"/>' + bugs([[50, 48], [74, 40], [90, 62], [60, 76], [80, 84]]) + go(120, 44, 160, 30, GREEN) + tooth(190, 46) + go(218, 44, 250, 58, INK) + dot(278, 62, 19, '#fed7aa') + dot(316, 62, 15, '#fed7aa') + dot(354, 62, 22, '#fca5a5'), 124);

  /* questions */
  var figC1 = card(path('M66,16 V38 Q32,54 40,84 Q50,108 84,108 Q118,108 128,84 Q136,54 102,38 V16', INK, 5) + dot(84, 80, 15, '#f97316') + dot(190, 44, 12, '#f97316') + go(172, 44, 122, 24, INK) + big(320, 84, '?', RED, 54), 126);
  var figC2 = card('<path d="M52,24 Q84,40 76,76 Q60,104 40,82 Q26,52 52,24 Z" fill="#86efac" stroke="' + INK + '" stroke-width="3"/>' + path('M104,36 L150,88 M150,36 L104,88', RED, 7) + dot(218, 62, 30, '#fde047') + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(pouch(70, 62) + dot(70, 62, 10, '#f97316') + go(112, 62, 160, 62, INK) + path('M180,42 H270', '#ef4444', 11) + path('M180,84 H270', '#ef4444', 11) + big(336, 84, '?', RED, 54), 126);
  var figP2 = card('<circle cx="70" cy="62" r="42" fill="#bbf7d0" stroke="' + INK + '" stroke-width="3"/>' + bugs([[50, 48], [74, 40], [90, 62], [60, 76], [80, 84]]) + go(128, 62, 176, 62, INK) + '<circle cx="234" cy="62" r="42" fill="#e2e8f0" stroke="' + INK + '" stroke-width="3"/>' + big(336, 84, '?', RED, 54), 126);
  var figP3 = card('<rect x="34" y="42" width="96" height="40" rx="20" fill="#fda4af" stroke="' + INK + '" stroke-width="3"/>' + go(146, 62, 184, 62, INK) + pouch(226, 62) + big(336, 84, '?', RED, 54), 126);
  var figP4 = card(tile(24, 30, 72, 64, '#fef3c7') + big(60, 73, '60', INK, 28) + tile(110, 30, 72, 64, '#fecaca') + big(146, 73, '20', INK, 28) + tile(196, 30, 72, 64, '#fde047') + big(232, 73, '10', INK, 28) + big(336, 84, '?', RED, 54), 126);
  var figP5 = card(villi(16, 94) + sep(164) + tooth(212, 58) + sep(260) + dots([[292, 42], [320, 66], [296, 88], [350, 40], [352, 88]], '#fde047'), 124);
  var figP6 = card('<ellipse cx="70" cy="50" rx="42" ry="25" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + dot(116, 36, 12, '#475569') + path('M48,76 V100 M92,76 V100', INK, 6) + gut(154, 62, 4) + big(336, 84, '?', RED, 54), 126);
  var figA1 = card(dot(50, 36, 17, '#fcd9b6') + path('M50,54 V88 M30,68 H70', '#2563eb', 9) + drop(108, 40) + drop(108, 78) + go(134, 62, 180, 62, INK) + tile(196, 28, 50, 72, '#e0f2fe') + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(tile(20, 44, 66, 36, '#93c5fd') + go(98, 62, 130, 62, INK) + tile(142, 44, 46, 36, '#93c5fd') + go(200, 62, 232, 62, INK) + tile(244, 50, 26, 26, '#93c5fd') + big(338, 84, '?', RED, 54), 126);
  var figA3 = card(tile(34, 44, 74, 56, '#bbf7d0') + path('M108,56 H128 V86 H108', INK, 4) + go(144, 66, 184, 66, INK) + big(232, 76, '−2 kg', '#c2410c', 26) + big(342, 84, '?', RED, 54), 126);
  var figSummary = card(tooth(40, 58) + go(72, 62, 100, 62, INK) + pouch(142, 62) + go(182, 62, 208, 62, INK) + gut(222, 62, 2) + go(294, 62, 322, 62, INK) + path('M336,42 H384 M336,82 H384', '#ef4444', 10), 124);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-digestion',
    version: 1,
    minutes: 45,
    summary: q('Mọi động vật đều phải cắt nhỏ thức ăn rồi mới dùng được. Con so amip, sứa, giun, chó, trâu và chính mình để thấy mỗi loài làm việc ấy ra sao.', 'Every animal must cut food small before using it. Compare an amoeba, jellyfish, worm, dog, buffalo and yourself to see how each does it.'),
    terms: [q('tiêu hoá nội bào', 'intracellular digestion'), q('tiêu hoá ngoại bào', 'extracellular digestion'), q('ống tiêu hoá', 'digestive tract'), q('hấp thụ', 'absorption'), q('động vật nhai lại', 'ruminant')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-27', title: q('Sinh 11: Dinh dưỡng và tiêu hoá ở động vật, phần 1', 'Grade 11 biology: animal nutrition and digestion, part 1 (Vietnamese)'), url: 'https://www.youtube.com/watch?v=LPU8EHcysfY' },
      { kind: 'video', lang: 'en', source: 'Macmillan Education India', verified: '2026-12-27', title: q('Tiêu hoá ở động vật ăn cỏ (tiếng Anh)', 'Digestion in grass-eating animals'), url: 'https://www.youtube.com/watch?v=CJomFwt3eMs' }
    ],
    steps: {
      hook: {
        scenario: q('Con trâu cả đời chỉ gặm cỏ, thứ có rất ít đạm. Vậy mà nó nặng nửa tấn, bắp thịt cuồn cuộn.', 'A buffalo grazes all its life on grass, which has very little protein. Yet it weighs half a tonne and is packed with muscle.'),
        prompt: q('Đạm nuôi bắp thịt ấy từ đâu ra?', 'Where does the protein for that muscle come from?'),
        figure: { svg: figHook, alt: q('Cỏ đi vào con trâu, và dấu hỏi.', 'Grass goes into a buffalo, and a question mark.') },
        options: [
          { text: q('Trâu tự làm đạm từ nắng', 'It makes protein from sunlight') },
          { text: q('Trâu lén ăn côn trùng', 'It secretly eats insects') },
          { text: q('Từ vi sinh vật nuôi trong dạ dày', 'From microbes kept in its stomach') }
        ],
        answer: 2,
        reveal: q('Dạ dày trâu là một thùng lên men khổng lồ. Vi sinh vật ở đó phá cỏ, sinh sôi, rồi trôi xuống ngăn sau và bị tiêu hoá. Trâu nuôi chúng bằng cỏ, rồi ăn chính chúng.', 'Its stomach is a giant fermenting vat. Microbes there break down grass, multiply, then drift to the next chamber and are digested. The buffalo feeds them grass, then eats them.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-digestion/gut-lab',
        tasks: [
          { id: 'b11dg-t1', auto: true, text: q('Mở Tiêu hoá ở đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where it digests. Get 4 cases right on the first guess.') },
          { id: 'b11dg-t2', auto: true, text: q('Mở Ruột kể chuyện. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What the gut tells. Get 4 cases right on the first guess.') },
          { id: 'b11dg-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao ống hơn túi một lỗ?', 'Answer for yourself, then tick: why does a tube beat a one-hole sac?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Ba kiểu máy cắt nhỏ', 'Three kinds of cutting machine'),
            items: [
              { svg: figSteps, alt: q('Lấy thức ăn, tiêu hoá, hấp thụ, đem dùng.', 'Take food, digest, absorb, use.'), text: q('Dinh dưỡng đi qua các chặng: lấy thức ăn, **tiêu hoá**, **hấp thụ**, đem dùng, rồi thải bã.', 'Nutrition runs in stages: take food, **digest**, **absorb**, use it, then pass out what is left.') },
              { svg: figCell, alt: q('Bọng trong một tế bào; cái túi có một lỗ.', 'A bubble in one cell; a sac with one opening.'), text: q('Amip tiêu hoá **nội bào**, trong một bọng nhỏ. Thuỷ tức tiết enzyme ra túi (**ngoại bào**), rồi tế bào làm nốt.', 'An amoeba digests **inside its cell**, in a bubble. A hydra releases enzymes into a sac (**outside cells**); its cells then finish.') },
              { svg: figTube, alt: q('Ống dài, mẩu thức ăn nhỏ dần theo một chiều.', 'A long tube where food shrinks as it moves one way.'), text: q('Từ giun tới người là **ống tiêu hoá** hai đầu. Thức ăn đi một chiều, mỗi đoạn chuyên một việc, ăn tiếp được ngay.', 'From worms to people it is a **tract** with two ends. Food goes one way, each part specialises, and eating can continue.') }
            ]
          },
          { type: 'check', question: mc('b11dg-c1', 'predict',
            q('Thuỷ tức vừa nuốt một con mồi. Con mồi thứ hai bơi tới ngay. So với giun đất, nó ăn tiếp có dễ không?', 'A hydra has just swallowed prey when a second one swims up. Compared with an earthworm, how easily can it go on eating?'),
            [
              [q('Dễ hơn giun, vì túi rộng hơn ống', 'More easily, as a sac is wider'), q('Túi rộng, nhưng bã phải ra bằng lối nào?', 'Wide, yes, but how does waste get out?')],
              [q('Khó hơn giun, vì bã chưa ra hết', 'Less easily, as waste is still inside'), q('Một cửa thì không thể vừa nhập vừa xuất.', 'One door cannot take in and let out at once.'), true],
              [q('Như giun, vì cả hai có enzyme', 'The same, as both have enzymes'), q('Có enzyme rồi, nhưng hình dáng khoang có giống nhau không?', 'Both have enzymes, but are the spaces the same shape?')],
              [q('Dễ, vì mồi trước tan ngay lập tức', 'Easily, as the first dissolves at once'), q('Enzyme cần thời gian hay làm xong tức khắc?', 'Do enzymes take time or finish instantly?')]
            ],
            q('Có hai đầu rồi, tiến hoá mới chia được việc: đoạn nghiền, đoạn acid, đoạn hút. Một cái túi thì mọi việc dồn một chỗ.', 'Only with two ends could evolution split the work: grinding, acid, absorbing. In a sac everything happens in one place.'),
            { svg: figC1, alt: q('Túi còn mồi, mồi thứ hai tới.', 'A sac with prey inside and a second arriving.') }) },
          {
            type: 'chain',
            title: q('Trong ống của con', 'Inside your own tube'),
            items: [
              { svg: figStart, alt: q('Răng, dạ dày, HCl, mẩu thịt nhỏ lại.', 'Teeth, stomach, HCl, smaller meat.'), text: q('Răng nghiền, nước bọt bắt đầu cắt tinh bột. Dạ dày co bóp; HCl và enzyme pepsin cắt protein.', 'Teeth grind and saliva starts on starch. The stomach churns; HCl and the enzyme pepsin cut protein.') },
              { svg: figBile, alt: q('Giọt mỡ lớn tách thành giọt nhỏ rồi thành mẩu.', 'A big fat drop splits into droplets, then pieces.'), text: q('Ở ruột non, **mật** tách mỡ thành giọt nhỏ, enzyme của tuỵ cắt nốt. Còn lại đường đơn, amino acid, acid béo.', 'In the small intestine **bile** splits fat into droplets and pancreas enzymes finish. Simple sugars, amino acids and fatty acids remain.') },
              { svg: figVilli, alt: q('Lông ruột đưa chất vào mạch máu và mạch bạch huyết.', 'Villi pass nutrients to blood and lymph vessels.'), text: q('Hàng triệu **lông ruột** mở rộng mặt hút. Đường, amino acid vào máu; phần lớn chất béo vào bạch huyết.', 'Millions of **villi** widen the absorbing surface. Sugars and amino acids enter blood; most fat enters lymph.') }
            ]
          },
          { type: 'check', question: mc('b11dg-c2', 'explain',
            q('Một cô đã cắt túi mật. Ăn cơm với thịt nạc thì bình thường, ăn đồ chiên ngập dầu thì đầy bụng, tiêu chảy. Vì sao?', 'A woman has had her gall bladder removed. Rice and lean meat are fine, but greasy fried food brings bloating and diarrhoea. Why?'),
            [
              [q('Vì mật là enzyme cắt tinh bột', 'Because bile is the enzyme for starch'), q('Vậy sao cô ăn cơm vẫn bình thường?', 'Then why is rice fine?')],
              [q('Vì dạ dày cô không còn acid nữa', 'Because her stomach has no acid left'), q('Acid do dạ dày tự tiết hay do túi mật?', 'Is acid made by the stomach or the gall bladder?')],
              [q('Vì không có sẵn nhiều mật để tách mỡ', 'Because no big store of bile is ready'), q('Gan vẫn làm mật, nhưng chỉ nhỏ giọt đều đều.', 'The liver still makes bile, but only in a steady trickle.'), true],
              [q('Vì ruột già cô không giữ được cơm', 'Because her large intestine lets rice through'), q('Món nào làm cô khó chịu, cơm hay dầu?', 'Which upsets her, rice or oil?')]
            ],
            q('Chia mỡ ra nhiều bữa nhỏ là ổn. Mật không cắt mỡ, nó chỉ tách mỡ ra để enzyme có chỗ bám.', 'Spreading fat over small meals solves it. Bile does not cut fat; it only splits it so enzymes can get a grip.'),
            { svg: figC2, alt: q('Túi mật bị bỏ, giọt mỡ lớn.', 'The gall bladder removed, a big drop of fat.') }) },
          {
            type: 'chain',
            title: q('Ruột theo món ăn', 'Guts fit the menu'),
            items: [
              { svg: figDiet, alt: q('Răng nhọn, ruột ngắn; răng phẳng, ruột dài.', 'Sharp tooth, short gut; flat tooth, long gut.'), text: q('Thịt dễ tiêu: thú ăn thịt có răng nhọn, ruột ngắn. Cỏ khó tiêu: thú ăn cỏ có răng phẳng, ruột rất dài.', 'Meat digests easily: meat eaters have sharp teeth and short guts. Grass is hard: plant eaters have flat teeth and very long guts.') },
              { svg: figCud, alt: q('Dạ cỏ có vi khuẩn, ợ lên nhai lại, qua ba ngăn sau.', 'The rumen with microbes, chewing again, then three more chambers.'), text: q('Trâu, bò có bốn ngăn. Dạ cỏ nuôi vi sinh vật phá cellulose; cỏ được ợ lên nhai lại; ngăn cuối mới tiết acid.', 'Cattle have four chambers. The rumen houses cellulose-breaking microbes; grass comes back up for chewing; only the last chamber makes acid.') }
            ]
          },
          { type: 'callout', kind: 'model', text: q('Vẽ ruột thẳng cho dễ nhìn. Ruột thật cuộn lại, và nhiều loài ăn tạp như người, heo, gà nằm giữa hai kiểu.', 'Guts are drawn neatly here. Real ones are coiled, and omnivores such as people, pigs and hens sit in between.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Răng, dạ dày, ruột, rồi vào máu.', 'Teeth, stomach, gut, then blood.') },
        keyPoints: [
          { svg: figTube, alt: q('Ống một chiều.', 'A one-way tube.'), text: q('Bọng, túi, rồi ống: càng về sau càng chia việc kĩ.', 'Bubble, sac, then tube: work is split ever more finely.') },
          { svg: figVilli, alt: q('Lông ruột.', 'Villi.'), text: q('Cắt nhỏ là tiêu hoá, qua thành ruột là hấp thụ.', 'Cutting small is digestion; crossing the gut wall is absorption.') },
          { svg: figCud, alt: q('Dạ cỏ.', 'The rumen.'), text: q('Thú ăn cỏ sống nhờ vi sinh vật trong bụng.', 'Plant eaters live by the microbes in their bellies.') }
        ],
        links: [
          { lesson: 'b11-exchange', note: q('Tiêu hoá là chặng “lấy vào” của động vật.', 'Digestion is the animal’s “take in” stage.') },
          { lesson: 'b10-enzyme', note: q('Vì sao mỗi enzyme chỉ cắt một loại chất.', 'Why each enzyme cuts only one kind of substance.') }
        ]
      },
      practice: {
        questions: [
          mc('b11dg-p1', 'find-error',
            q('Bảo nói: “Cơm xuống tới dạ dày là đã vào trong cơ thể rồi.” Nhà sinh học không đồng ý. Vì sao?', 'Bao says: “Once rice reaches the stomach it is inside the body.” A biologist disagrees. Why?'),
            [
              [q('Dạ dày nằm ở ngoài ổ bụng', 'The stomach lies outside the belly'), q('Khi đói con nghe bụng réo ở đâu?', 'Where do you hear a hungry rumble?')],
              [q('Cơm chỉ vào người qua đường mũi', 'Rice only enters through the nose'), q('Con ăn bằng gì?', 'What do you eat with?')],
              [q('Cơm bị đốt sạch ở cổ họng', 'Rice is burnt up in the throat'), q('Vậy dạ dày co bóp thứ gì?', 'Then what does the stomach churn?')],
              [q('Phải qua thành ruột vào máu mới tính', 'It counts only after crossing the gut wall'), q('Lòng ống tiêu hoá vẫn thông với bên ngoài.', 'The inside of the tube still opens to the outside.'), true]
            ],
            q('Nuốt nhầm một hạt nhựa, nó đi suốt ống rồi ra ngoài mà chưa từng vào tế bào nào. Người giống như cái bánh vòng.', 'Swallow a plastic bead and it travels through and out without entering a single cell. A person is shaped like a doughnut.'),
            { svg: figP1, alt: q('Dạ dày có thức ăn, mạch máu ở ngoài.', 'A stomach with food, blood vessels beyond.') }),
          mc('b11dg-p2', 'what-if',
            q('Bò được cho kháng sinh quá mạnh, vi sinh vật dạ cỏ chết hết. Cỏ vẫn cho ăn đầy đủ. Bò sẽ thế nào?', 'A cow gets an over-strong antibiotic and all its rumen microbes die. Grass is still plentiful. What happens to the cow?'),
            [
              [q('Béo lên vì bớt kẻ ăn chung', 'It fattens with fewer mouths to share'), q('Ai là người cắt cellulose cho bò?', 'Who cuts cellulose for the cow?')],
              [q('Không sao, bò tự có enzyme phá cellulose', 'Fine, it has its own cellulose enzyme'), q('Bò có gene làm enzyme ấy không?', 'Does the cow have the gene for that enzyme?')],
              [q('Gầy đi dù bụng đầy cỏ', 'It starves with a belly full of grass'), q('Mất cả thợ phá cỏ lẫn nguồn đạm.', 'It loses both its grass cutters and its protein.'), true],
              [q('Đổi sang ăn thịt', 'It switches to meat'), q('Răng và ruột bò có hợp với thịt không?', 'Do a cow’s teeth and gut suit meat?')]
            ],
            q('Bác sĩ thú y cứu bằng cách truyền dịch dạ cỏ của một con bò khoẻ sang, như trồng lại một khu vườn.', 'Vets can help by transferring rumen fluid from a healthy cow, like replanting a garden.'),
            { svg: figP2, alt: q('Dạ cỏ có vi sinh vật, rồi trống không.', 'A rumen with microbes, then empty.') }),
          mc('b11dg-p3', 'explain',
            q('Có loại viên thuốc ghi: “Bao tan ở ruột, không bẻ, không nhai.” Lớp bao ấy để làm gì?', 'Some tablets say: “Gut-dissolving coat. Do not break or chew.” What is that coat for?'),
            [
              [q('Để thuốc ngấm ngay ở lưỡi', 'So it soaks in at the tongue'), q('Nếu ngấm ở lưỡi thì cần bao làm gì?', 'If it soaked in there, why coat it?')],
              [q('Để acid dạ dày không chạm vào thuốc', 'So stomach acid never touches the drug'), q('Acid có thể phá thuốc, hoặc thuốc làm rát dạ dày.', 'Acid can wreck the drug, or the drug can sting the stomach.'), true],
              [q('Để viên thuốc đi thẳng ra ngoài mà không ngấm', 'So the tablet goes straight out unabsorbed'), q('Vậy uống để làm gì?', 'Then why take it?')],
              [q('Để dạ dày co bóp mạnh hơn khi đói', 'So the stomach churns harder when hungry'), q('Lớp vỏ có điều khiển được cơ dạ dày không?', 'Can a coat command stomach muscles?')]
            ],
            q('Lớp bao bền trong môi trường acid, tan khi gặp dịch ruột hơi kiềm. Bẻ ra là mất tác dụng ấy.', 'The coat survives acid and dissolves in the slightly alkaline gut. Break it and that is lost.'),
            { svg: figP3, alt: q('Viên thuốc đi tới dạ dày.', 'A tablet heading for the stomach.') }),
          {
            id: 'b11dg-p4', type: 'numeric', kind: 'compute',
            prompt: q('Bữa trưa có 60 g tinh bột, 20 g đạm, 10 g béo. Mỗi gam tinh bột hay đạm cho 4 kcal, mỗi gam béo cho 9 kcal. Cả bữa bao nhiêu kcal?', 'Lunch has 60 g of starch, 20 g of protein and 10 g of fat. Starch and protein give 4 kcal per gram, fat gives 9 kcal. How many kcal in all?'),
            figure: { svg: figP4, alt: q('Ba ô: 60, 20, 10.', 'Three boxes: 60, 20, 10.') },
            answer: 410, tolerance: 0, unit: q('kcal', 'kcal'),
            commonErrors: [
              { value: 360, feedback: q('Con dùng số 4 cho cả chất béo. Đề cho béo mấy?', 'You used 4 for fat too. What does the question give fat?') },
              { value: 320, feedback: q('Còn thiếu một nhóm chất nữa.', 'One group is still missing.') }
            ],
            wrongFeedback: q('Tính riêng từng nhóm rồi mới cộng.', 'Work out each group, then add.'),
            hint: q('Tinh bột và đạm chung một số, béo số khác.', 'Starch and protein share a number; fat has another.'),
            explain: q('60 × 4 + 20 × 4 + 10 × 9 = 240 + 80 + 90 = 410 kcal. Béo ít gam mà góp hơn một phần năm bữa.', '60 × 4 + 20 × 4 + 10 × 9 = 240 + 80 + 90 = 410 kcal. Few grams of fat, yet over a fifth of the meal.')
          },
          {
            id: 'b11dg-p5', type: 'order', kind: 'predict',
            prompt: q('Một miếng mỡ trong thịt kho đi qua người con. Xếp thứ tự.', 'A piece of fat from braised pork goes through you. Put the stages in order.'),
            figure: { svg: figP5, alt: q('Lông ruột, cái răng, các giọt mỡ nhỏ.', 'Villi, a tooth, tiny fat droplets.') },
            items: [
              { text: q('Răng nghiền, nuốt xuống dạ dày', 'Ground by teeth and swallowed') },
              { text: q('Mật tách thành giọt li ti', 'Split by bile into tiny droplets') },
              { text: q('Lipase cắt ra acid béo', 'Cut by lipase into fatty acids') },
              { text: q('Qua lông ruột, vào bạch huyết', 'Through the villi into lymph') }
            ],
            wrongFeedback: q('Enzyme cần bề mặt rộng để bám. Ai tạo ra bề mặt ấy?', 'Enzymes need surface to grip. Who makes that surface?'),
            hint: q('Tách nhỏ trước, cắt sau, rồi mới hút.', 'Split first, then cut, then absorb.'),
            explain: q('Mỡ đi lâu nhất nên bữa nhiều dầu làm no lâu. Đừng ăn no đồ chiên ngay trước giờ thể dục.', 'Fat takes longest, so oily meals keep you full. Avoid a big fried meal just before sport.')
          },
          mc('b11dg-p6', 'compute',
            q('Thân một con cừu dài 120 cm, ruột nó dài 30 m. Ruột dài gấp mấy lần thân?', 'A sheep’s body is 120 cm long and its gut is 30 m. How many times its body length is the gut?'),
            [
              [q('25 lần', '25 times'), q('Mèo chỉ khoảng 4 lần: thịt dễ tiêu hơn cỏ.', 'A cat manages with about 4: meat is easier than grass.'), true],
              [q('4 lần', '4 times'), q('Con lấy số nào chia số nào? Đơn vị giống nhau chưa?', 'Which did you divide by which? Are the units the same?')],
              [q('36 lần', '36 times'), q('“Gấp mấy lần” là nhân hay chia?', 'Does “how many times” mean multiply or divide?')],
              [q('250 lần', '250 times'), q('30 m là bao nhiêu xăng-ti-mét?', 'How many centimetres is 30 m?')]
            ],
            q('30 m = 3000 cm, 3000 : 120 = 25. Nhìn tỉ lệ này, nhà khoa học đoán được món ăn của loài lạ.', '30 m = 3000 cm, 3000 : 120 = 25. From this ratio scientists can guess what an unfamiliar animal eats.'),
            { svg: figP6, alt: q('Con cừu và đoạn ruột dài.', 'A sheep and a long gut.') })
        ]
      },
      apply: {
        intro: q('Em bé tiêu chảy, xưởng tháo xe cũ, gói trà giảm cân.', 'A baby with diarrhoea, a car-breaking yard, a slimming tea.'),
        questions: [
          mc('b11dg-a1', 'real-world',
            q('Em họ 4 tuổi tiêu chảy từ sáng, khát nước, ít đi tiểu, nằm lả. Nên làm gì trước?', 'Your 4-year-old cousin has had diarrhoea since morning, is thirsty, hardly passes urine and lies limp. What comes first?'),
            [
              [q('Cho uống oresol pha đúng, đưa đi khám ngay', 'Give correctly mixed ORS and see a doctor now'), q('Nguy hiểm nhất là mất nước và muối.', 'Losing water and salts is the greatest danger.'), true],
              [q('Cho nhịn uống, vì uống vào lại đi ngoài', 'Stop all drinks, since they only run out again'), q('Nước đang mất. Nhịn uống thì bù bằng gì?', 'Water is being lost. What would replace it?')],
              [q('Pha oresol đặc gấp đôi cho mau khoẻ', 'Mix ORS twice as strong to work faster'), q('Đặc hơn máu thì nước chạy về phía nào?', 'If it is stronger than blood, which way does water go?')],
              [q('Cho uống kháng sinh còn dư lần trước', 'Give antibiotics left over from last time'), q('Đã biết là do vi khuẩn chưa? Liều cho trẻ thế nào?', 'Do we know it is bacteria? What is a child’s dose?')]
            ],
            q('Mỗi ngày ruột người lớn nhận khoảng 9 lít dịch và hút lại gần hết. Khi ruột hỏng việc ấy, trẻ nhỏ cạn nước rất nhanh.', 'An adult gut handles about 9 litres of fluid a day and takes nearly all back. When that fails, small children dry out very fast.'),
            { svg: figA1, alt: q('Đứa trẻ mất nước và ly nước.', 'A child losing water, and a glass.') }),
          mc('b11dg-a2', 'connect',
            q('Xưởng tháo xe cũ: xe vào một đầu, trạm đầu tháo cửa, trạm sau tháo máy, trạm cuối nhặt ốc. Giống chuyện gì trong bài?', 'A car-breaking yard: cars enter at one end, the first station takes doors, the next engines, the last picks out screws. What in the lesson is like this?'),
            [
              [q('Amip bọc mồi trong bọng', 'An amoeba wraps prey in a bubble'), q('Xưởng có một phòng hay nhiều trạm nối nhau?', 'Is the yard one room or a line of stations?')],
              [q('Trâu nuôi vi sinh vật', 'A buffalo keeps microbes'), q('Trong xưởng có ai được nuôi để ăn không?', 'Is anyone in the yard raised to be eaten?')],
              [q('Mồi nhả ra bằng miệng', 'Scraps go out by the mouth'), q('Xe đã tháo có quay ra cửa vào không?', 'Do the wrecks leave by the entrance?')],
              [q('Ống tiêu hoá chia việc', 'A gut splits its work'), q('Đi một chiều, mỗi trạm một việc.', 'One direction, one job per station.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: phụ tùng xe đem lắp lại nguyên vẹn, còn protein bị cắt tới amino acid rồi ghép thành protein khác.', 'The picture breaks at one point: car parts are reused whole, but protein is cut to amino acids and rebuilt into new protein.'),
            { svg: figA2, alt: q('Khối lớn nhỏ dần qua ba trạm.', 'A block shrinks through three stations.') }),
          {
            id: 'b11dg-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con uống “trà giảm cân”, đi ngoài liên tục, ba ngày sụt 2 kg và khoe là hết mỡ. Con nói gì với bạn?', 'A friend drinks “slimming tea”, runs to the toilet all day, loses 2 kg in three days and boasts the fat is gone. What do you say?'),
            figure: { svg: figA3, alt: q('Cốc trà và số trừ 2 kg.', 'A cup of tea and minus 2 kg.') },
            points: [
              q('Phần sụt chủ yếu là nước, chưa phải mỡ.', 'What was lost is mostly water, not fat.'),
              q('Ruột không kịp hút nước, muối và chất bổ.', 'The gut has no time to take back water, salts and nutrients.'),
              q('Nên ngừng, uống bù nước; mệt hay chóng mặt thì đi khám.', 'Stop and replace fluids; see a doctor if weak or dizzy.')
            ],
            model: q('Hai ki-lô-gam ấy chủ yếu là nước, không phải mỡ: uống nước lại là cân trở về. Trà làm ruột đẩy mọi thứ ra quá nhanh, chưa kịp hút nước, muối và chất bổ. Bạn nên ngừng, uống bù nước, và đi khám nếu mệt, chóng mặt.', 'Those 2 kg are mostly water, not fat: drink and the weight returns. The tea rushes everything out before the gut can take back water, salts and nutrients. Stop, replace fluids, and see a doctor if weak or dizzy.'),
            explain: q('Mất muối có thể làm tim đập loạn. Cơ thể tuổi đang lớn cần đủ ăn; lo về cân nặng thì nói với người lớn con tin.', 'Losing salts can upset the heartbeat. Growing bodies need enough food; if weight worries you, talk to an adult you trust.')
          }
        ],
        mission: q('Nhỏ dầu ăn vào ly nước rồi khuấy: dầu nổi lại thành mảng. Thêm một giọt nước rửa chén, khuấy tiếp. Dầu thay đổi ra sao? Đó là việc của mật. Xong thì đổ đi.', 'Stir cooking oil into a glass of water: it floats back together. Add a drop of dish soap and stir again. What changes? That is what bile does. Pour it away afterwards.')
      },
      review: {
        cards: [
          { id: 'b11dg-r1', front: q('Tiêu hoá nội bào là gì?', 'What is intracellular digestion?'), back: q('Thức ăn được cắt trong bọng bên trong tế bào.', 'Food is cut up in a bubble inside the cell.') },
          { id: 'b11dg-r2', front: q('Ống tiêu hoá hơn túi ở điểm nào?', 'Why is a tract better than a sac?'), back: q('Đi một chiều, chia việc theo đoạn, ăn liên tục được.', 'One-way flow, work split by section, continuous eating.') },
          { id: 'b11dg-r3', front: q('Mật làm gì với mỡ?', 'What does bile do to fat?'), back: q('Tách thành giọt nhỏ cho enzyme bám vào.', 'Splits it into droplets for enzymes to grip.') },
          { id: 'b11dg-r4', front: q('Trâu lấy đạm từ đâu?', 'Where does a buffalo get protein?'), back: q('Phần lớn từ vi sinh vật dạ cỏ bị tiêu hoá ở ngăn cuối.', 'Mostly from rumen microbes digested in the last chamber.') },
          { id: 'b11dg-r5', front: q('Hấp thụ khác tiêu hoá thế nào?', 'How does absorption differ from digestion?'), back: q('Hấp thụ là chất nhỏ đi qua thành ruột vào máu, bạch huyết.', 'Absorption is small molecules crossing the gut wall into blood and lymph.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
