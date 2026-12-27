/* Lesson: c11-phenol — Phenol: tính acid yếu, thế ở vòng, an toàn (Hoá học 11, Chương 5, Bài 21). */
/* Kiến thức chuẩn của chương trình Hoá học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c11-phenol/phenol-lab'].model, D = M.draw;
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
  function pts(x, y, r) { return [0, 1, 2, 3, 4, 5].map(function (i) { return [+(x + r * Math.sin(i * Math.PI / 3)).toFixed(1), +(y - r * Math.cos(i * Math.PI / 3)).toFixed(1)]; }); }
  function hex(x, y, r) { return path('M' + pts(x, y, r).map(function (a) { return a.join(','); }).join(' L') + ' Z', INK, 5) + '<circle cx="' + x + '" cy="' + y + '" r="' + (r * 0.55).toFixed(1) + '" fill="none" stroke="#f97316" stroke-width="5"/>'; }
  /** Ring with OH on top; filled dots on places 2, 4, 6 when asked. */
  function phen(x, y, r, c) { return hex(x, y, r) + path('M' + x + ',' + (y - r) + ' V' + (y - r - 12), INK, 5) + dot(x, y - r - 20, 10, '#dc2626') + (c ? [1, 3, 5].map(function (k) { var p = pts(x, y, r)[k]; return dot(p[0], p[1], 10, c); }).join('') : ''); }
  function tube(x, y, c, cloud) { return '<path d="M' + (x - 19) + ',' + y + ' V' + (y + 66) + ' Q' + x + ',' + (y + 90) + ' ' + (x + 19) + ',' + (y + 66) + ' V' + y + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>' + (cloud ? [[-8, 30], [7, 38], [-3, 50], [8, 60], [-8, 64]].map(function (p) { return dot(x + p[0], y + p[1], 4, '#94a3b8'); }).join('') : ''); }
  function hand(x, y, hurt) { return '<path d="M' + x + ',' + y + ' h44 v44 q-22,16 -44,0 Z" fill="#fcd9b6" stroke="' + INK + '" stroke-width="3"/>' + [4, 15, 26, 37].map(function (d) { return path('M' + (x + d) + ',' + y + ' v-18', '#e8b98a', 8); }).join('') + (hurt ? dot(x + 22, y + 24, 11, '#ef4444') : ''); }

  var figHook = card(big(84, 40, 'C₂H₅OH', INK, 25) + hand(62, 74, false) + path('M196,14 V126', '#94a3b8', 3) + big(300, 40, 'C₆H₅OH', RED, 25) + hand(278, 74, true), 140);

  /* learning part 1 */
  var figWhat = card(hex(90, 62, 42) + path('M126,62 H150', INK, 6) + big(182, 73, 'OH', RED, 32) + path('M232,16 V108', '#94a3b8', 3) + big(314, 72, 'C₆H₅OH', INK, 27), 124);
  var figPull = card(hex(80, 66, 40) + path('M115,66 H146', INK, 6) + dot(162, 66, 16, '#dc2626') + path('M178,66 H214', INK, 5) + dot(226, 66, 12, '#e2e8f0') + go(162, 28, 100, 28, '#f97316') + go(244, 66, 296, 66, GREEN) + big(342, 76, 'H⁺', GREEN, 32), 122);
  var figRank = card([['HCl', 150, '#dc2626'], ['H₂CO₃', 80, '#f97316'], ['C₆H₅OH', 46, '#facc15'], ['C₂H₅OH', 8, '#e2e8f0']].map(function (r, i) { return big(80, 34 + i * 32, r[0], INK, 23) + '<rect x="156" y="' + (14 + i * 32) + '" width="' + r[1] + '" height="22" rx="5" fill="' + r[2] + '" stroke="' + INK + '" stroke-width="2"/>'; }).join(''), 146);

  /* learning part 2 */
  var figSites = card(phen(90, 82, 36, '#22c55e') + go(152, 82, 200, 82, INK) + big(284, 60, '2, 4, 6', GREEN, 32) + big(284, 108, '+ e⁻', '#c2410c', 30), 136);
  var figBrom = card(phen(48, 80, 32) + big(142, 88, '+ 3 Br₂', '#b45309', 24) + go(204, 78, 240, 78, INK) + phen(284, 80, 32, '#b45309') + tube(362, 26, '#f8fafc', true), 130);
  var figNitro = card(phen(44, 80, 32) + big(148, 88, '+ 3 HNO₃', BLUE, 22) + go(222, 78, 254, 78, INK) + phen(296, 80, 32, '#eab308') + tile(346, 60, 38, 38, '#fde047'), 130);

  /* learning part 3 */
  var figBurn = card('<path d="M80,16 L130,100 H30 Z" fill="#fde047" stroke="' + INK + '" stroke-width="4"/>' + big(80, 86, '!', INK, 38) + go(152, 62, 204, 62, INK) + hand(234, 44, true) + path('M310,62 H330', INK, 4) + '<path d="M356,30 Q326,68 356,90 Q386,68 356,30 Z" fill="#60a5fa" stroke="' + INK + '" stroke-width="3"/>', 118);
  var figUse = card(phen(56, 74, 30) + go(104, 66, 146, 66, INK) + '<rect x="166" y="46" width="70" height="34" rx="17" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + path('M201,46 V80', INK, 3) + '<path d="M268,96 V60 Q310,20 352,60 V96 Z" fill="#78350f" stroke="' + INK + '" stroke-width="3"/>' + path('M294,96 V78 H326 V96', '#fcd34d', 5), 118);

  /* questions */
  var figC1 = card(tube(60, 16, '#f1f5f9', true) + go(88, 60, 122, 60, BLUE) + tube(152, 16, '#e0f2fe') + big(226, 46, '+ HCl', RED, 24) + go(188, 74, 262, 74, RED) + tube(300, 16, '#fff') + big(356, 76, '?', RED, 44), 122);
  var figC2 = card(hex(56, 72, 32) + big(140, 58, 'FeBr₃', INK, 25) + go(104, 82, 176, 82, INK) + path('M206,16 V120', '#94a3b8', 3) + phen(256, 82, 32) + go(300, 82, 344, 82, INK) + big(368, 60, '?', RED, 40), 132);
  var figP1 = card(tube(76, 16, '#f8fafc') + '<rect x="70" y="4" width="12" height="54" fill="#a78bfa" stroke="' + INK + '" stroke-width="2"/>' + go(122, 62, 172, 62, INK) + '<rect x="210" y="24" width="26" height="80" fill="#a78bfa" stroke="' + INK + '" stroke-width="3"/>' + big(306, 80, '?', RED, 50), 122);
  var figP2 = card(hand(60, 54, false) + '<path d="M82,4 Q66,24 82,32 Q98,24 82,4 Z" fill="#dc2626"/>' + go(130, 72, 180, 72, INK) + tile(206, 52, 74, 40, '#fff') + path('M220,64 H266 M220,78 H254', '#94a3b8', 4) + big(334, 90, '?', RED, 50), 126);
  var figP3 = card(tile(60, 14, 90, 100, '#fef9c3') + '<rect x="62" y="64" width="86" height="48" fill="#bae6fd"/>' + dot(84, 40, 9, '#dc2626') + dot(124, 44, 9, '#dc2626') + go(170, 64, 218, 64, INK) + tile(240, 14, 90, 100, '#fef9c3') + '<rect x="242" y="64" width="86" height="48" fill="#bae6fd"/>' + dot(264, 90, 9, '#dc2626') + dot(304, 86, 9, '#dc2626'), 128);
  var figP4 = card(phen(60, 80, 32) + big(136, 88, '+ Br₂', '#b45309', 26) + go(190, 78, 230, 78, INK) + tube(268, 24, '#f8fafc', true) + big(340, 92, '? g', RED, 36), 130);
  var figP5 = card(tube(60, 14, '#fff', true) + path('M100,20 V108', '#94a3b8', 3) + '<path d="M130,18 H190 L168,66 V104 H152 V66 Z" fill="#fef9c3" stroke="' + INK + '" stroke-width="3"/>' + path('M136,46 H184', '#38bdf8', 5) + path('M220,20 V108', '#94a3b8', 3) + '<path d="M250,30 H340 L300,74 V106 H290 V74 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + [282, 295, 308].map(function (x) { return dot(x, 44, 6, '#cbd5e1'); }).join(''), 122);
  var figP6 = card(tile(40, 26, 96, 76, '#fef3c7') + [[62, 48], [92, 76], [114, 48]].map(function (p) { return dot(p[0], p[1], 9, '#dc2626'); }).join('') + [[84, 50], [62, 80], [116, 80]].map(function (p) { return dot(p[0], p[1], 7, '#60a5fa'); }).join('') + big(204, 58, '+ NaOH', BLUE, 25) + go(156, 80, 252, 80, INK) + big(320, 86, '?', RED, 50), 122);
  var figA1 = card('<path d="M54,30 H106 V108 H54 Z" fill="#92400e" stroke="' + INK + '" stroke-width="3"/>' + tile(66, 12, 28, 18, '#e2e8f0') + '<path d="M80,48 L98,82 H62 Z" fill="#fde047" stroke="' + INK + '" stroke-width="2.5"/>' + go(130, 66, 180, 66, INK) + hand(212, 52, true) + big(330, 86, '?', RED, 52), 122);
  function kid(x, y, c, up) { return dot(x, y, 12, c) + path('M' + x + ',' + (y + 13) + ' V' + (y + 40), c, 8) + (up ? path('M' + x + ',' + (y + 20) + ' L' + (x + 16) + ',' + (y - 8), c, 5) : ''); }
  var figA2 = card(kid(60, 50, '#dc2626', false) + go(92, 66, 136, 66, INK) + kid(200, 50, '#dc2626', true) + [262, 300, 338].map(function (x) { return kid(x, 50, '#f97316', true); }).join(''), 116);
  var figA3 = card('<path d="M50,40 H130 L120,100 H60 Z" fill="#bbf7d0" stroke="' + INK + '" stroke-width="3"/>' + path('M130,52 H148 V80 H126', INK, 5) + '<path d="M66,58 Q88,40 110,60 Q88,76 66,58 Z" fill="#15803d"/>' + big(200, 82, '≠', RED, 44) + '<path d="M296,20 L342,102 H250 Z" fill="#fde047" stroke="' + INK + '" stroke-width="4"/>' + big(296, 90, '!', INK, 38), 120);
  var figSummary = card(phen(70, 72, 34, '#22c55e') + go(124, 50, 172, 34, BLUE) + go(124, 76, 172, 94, '#b45309') + big(270, 42, 'C₆H₅ONa', GREEN, 26) + big(270, 104, 'C₆H₂Br₃OH', GREEN, 25), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c11-phenol',
    version: 1,
    minutes: 40,
    summary: q('Cũng nhóm OH ấy, gắn thẳng vào vòng thơm thì tính nết đổi hẳn. Con xem vòng làm OH chua hơn, và OH làm vòng dễ phản ứng hơn.', 'The same OH group, fixed straight on an aromatic ring, behaves quite differently. See the ring make OH more acidic, and OH make the ring more reactive.'),
    terms: [q('phenol', 'phenol'), q('muối phenolate', 'phenolate salt'), q('ảnh hưởng qua lại', 'mutual influence'), q('kết tủa', 'precipitate')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học Hóa Đến Chết', verified: '2026-12-27', title: q('Hoá 11, Bài 21: Phenol', 'Grade 11 chemistry: phenol (Vietnamese)'), url: 'https://www.youtube.com/watch?v=jmEAbPljLMQ' },
      { kind: 'video', lang: 'en', source: 'A2 Chemistry', verified: '2026-12-27', title: q('Vì sao phenol chua hơn nước (tiếng Anh)', 'Why phenol is more acidic than water'), url: 'https://www.youtube.com/watch?v=Ot9rJD4YtEo' }
    ],
    steps: {
      hook: {
        scenario: q('Năm 1865, bác sĩ Lister dùng phenol để sát trùng vết mổ và cứu được nhiều người. Nhưng tay bác sĩ dần nứt nẻ, bỏng rát. Cồn cũng có nhóm OH, cũng sát trùng, mà xoa tay được.', 'In 1865 the surgeon Lister used phenol to disinfect wounds and saved many lives. But surgeons’ hands cracked and burned. Alcohol has an OH group too, also disinfects, yet is fine on hands.'),
        prompt: q('Vì sao cùng có OH mà phenol lại khác hẳn?', 'Both have OH, so why is phenol so different?'),
        figure: { svg: figHook, alt: q('Tay lành với C₂H₅OH, tay bỏng với C₆H₅OH.', 'A healthy hand with C₂H₅OH, a burned hand with C₆H₅OH.') },
        options: [
          { text: q('Vì phenol nóng hơn cồn', 'Because phenol is hotter than alcohol') },
          { text: q('Vì phenol có nhiều OH hơn', 'Because phenol has more OH') },
          { text: q('Vì OH của nó gắn thẳng vào vòng thơm', 'Because its OH sits right on an aromatic ring') }
        ],
        answer: 2,
        reveal: q('Vòng thơm kéo bớt electron của O, làm H trong OH dễ rời đi hơn, nên phenol là một acid yếu. Vòng ấy cũng giúp nó ngấm qua da và phá protein. Đổi chỗ gắn của một nhóm là đổi cả tính chất.', 'The aromatic ring draws electrons from O, so the H of OH leaves more easily and phenol is a weak acid. The ring also helps it soak into skin and damage protein. Move a group, and you change the behaviour.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c11-phenol/phenol-lab',
        tasks: [
          { id: 'c11pn-t1', auto: true, text: q('Mở Phenol hay alcohol. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Phenol or alcohol. Get 4 cases right on the first guess.') },
          { id: 'c11pn-t2', auto: true, text: q('Mở Phenol gặp ai. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Who phenol meets. Get 4 cases right on the first guess.') },
          { id: 'c11pn-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao C₆H₅–CH₂–OH không phải là phenol?', 'Answer for yourself, then tick: why is C₆H₅–CH₂–OH not a phenol?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vòng đổi tính của OH', 'The ring changes OH'),
            items: [
              { svg: figWhat, alt: q('Vòng thơm nối thẳng với OH: C₆H₅OH.', 'An aromatic ring joined straight to OH: C₆H₅OH.'), text: q('**Phenol** là chất có OH gắn thẳng vào C của vòng benzene. Đơn giản nhất là C₆H₅OH.', 'A **phenol** has OH fixed straight to a C of a benzene ring. The simplest is C₆H₅OH.') },
              { svg: figPull, alt: q('Electron của O bị kéo về vòng, H⁺ rời đi.', 'Electrons of O are pulled to the ring; H⁺ leaves.'), text: q('Vòng kéo electron của O về phía mình. O giữ H lỏng hơn, nên H⁺ dễ rời đi.', 'The ring pulls the electrons of O towards itself. O holds H more loosely, so H⁺ leaves easily.') },
              { svg: figRank, alt: q('Độ mạnh giảm dần: HCl, H₂CO₃, C₆H₅OH, C₂H₅OH.', 'Strength falling: HCl, H₂CO₃, C₆H₅OH, C₂H₅OH.'), text: q('Phenol là acid rất yếu: tác dụng được với NaOH, nhưng còn yếu hơn carbonic acid trong nước ngọt có ga.', 'Phenol is a very weak acid: it reacts with NaOH, yet is weaker than the carbonic acid in fizzy drinks.') }
            ]
          },
          { type: 'check', question: mc('c11pn-c1', 'predict',
            q('Phenol trong nước lạnh làm ống đục. Thêm NaOH, ống trong lại. Giờ thêm HCl cho dư. Ống sẽ thế nào?', 'Phenol in cold water makes a cloudy tube. Add NaOH and it clears. Now add excess HCl. What happens?'),
            [
              [q('Sủi bọt rất mạnh', 'It fizzes strongly'), q('Trong ống có muối carbonate nào không?', 'Is there any carbonate in the tube?')],
              [q('Đục trở lại', 'It clouds again'), q('Acid mạnh trả H cho muối, phenol ít tan lại hiện ra.', 'A strong acid gives H back, and barely soluble phenol returns.'), true],
              [q('Vẫn trong như cũ', 'It stays clear'), q('HCl và phenol, acid nào mạnh hơn?', 'Which is the stronger acid, HCl or phenol?')],
              [q('Hoá xanh lam', 'It turns blue'), q('Có ion đồng trong ống không?', 'Is there copper in the tube?')]
            ],
            q('Nhờ trò hoà tan rồi trả lại này, người ta tách được phenol ra khỏi các chất khác.', 'This trick of dissolving and returning is used to separate phenol from other substances.'),
            { svg: figC1, alt: q('Ống đục, rồi ống trong, rồi thêm HCl.', 'A cloudy tube, a clear one, then HCl is added.') }) },
          {
            type: 'chain',
            title: q('OH đổi tính của vòng', 'OH changes the ring'),
            items: [
              { svg: figSites, alt: q('Vị trí 2, 4, 6 của vòng được tô xanh.', 'Places 2, 4 and 6 of the ring are green.'), text: q('Ngược lại, OH làm vòng giàu electron hơn, nhất là ở ba vị trí 2, 4, 6.', 'In return, OH makes the ring richer in electrons, above all at places 2, 4 and 6.') },
              { svg: figBrom, alt: q('Phenol và 3 Br₂ cho chất rắn trắng.', 'Phenol and 3 Br₂ give a white solid.'), text: q('Vì thế nước bromine loãng cũng thế được cả ba chỗ, ra **kết tủa** trắng. Đây là phép thử phenol.', 'So even dilute bromine water swaps all three places, giving a white **precipitate**. This is a test for phenol.') },
              { svg: figNitro, alt: q('Phenol và 3 HNO₃ cho chất màu vàng.', 'Phenol and 3 HNO₃ give a yellow substance.'), text: q('Với HNO₃ đặc cũng vậy: ba nhóm NO₂ vào, ra picric acid màu vàng, dễ nổ khi khô.', 'Concentrated HNO₃ does the same: three NO₂ go in, giving yellow picric acid, explosive when dry.') }
            ]
          },
          { type: 'check', question: mc('c11pn-c2', 'explain',
            q('Benzene cần bromine khan và FeBr₃ mới thế được. Phenol chỉ cần nước bromine, không xúc tác. Vì sao?', 'Benzene needs pure bromine and FeBr₃ to substitute. Phenol needs only bromine water, no catalyst. Why?'),
            [
              [q('Vì phenol tan vô hạn trong nước lạnh', 'Because phenol mixes freely with cold water'), q('Ống phenol trong nước lạnh trông thế nào?', 'How does phenol in cold water look?')],
              [q('Vì phenol có nối đôi thật', 'Because phenol has real double bonds'), q('Vòng của phenol khác vòng benzene ở chỗ nào?', 'How does phenol’s ring differ from benzene’s?')],
              [q('Vì OH đẩy thêm electron vào vòng', 'Because OH pushes electrons into the ring'), q('Bromine tìm chỗ giàu electron mà đánh.', 'Bromine attacks where electrons are plentiful.'), true],
              [q('Vì OH tự nó là chất xúc tác', 'Because OH is itself a catalyst'), q('Ethanol có OH. Nó có làm bromine mất màu không?', 'Ethanol has OH. Does it fade bromine?')]
            ],
            q('Hai phần trong một phân tử đổi tính của nhau. Chỉ biết từng phần thôi thì chưa đoán được cả phân tử.', 'Two parts of one molecule change each other. Knowing each part alone is not enough to predict the whole.'),
            { svg: figC2, alt: q('Benzene cần FeBr₃; phenol thì không cần.', 'Benzene needs FeBr₃; phenol does not.') }) },
          {
            type: 'chain',
            title: q('Vừa cứu người vừa gây bỏng', 'Healer and burner'),
            items: [
              { svg: figBurn, alt: q('Phenol làm bỏng da; rửa bằng nhiều nước.', 'Phenol burns skin; rinse with plenty of water.'), text: q('Phenol làm bỏng da và ngấm vào máu gây độc. Dính phải thì xả thật nhiều nước ngay, rồi đi viện.', 'Phenol burns skin and passes into the blood as a poison. If splashed, rinse at once with plenty of water, then go to hospital.') },
              { svg: figUse, alt: q('Từ phenol làm ra thuốc và nhựa cứng.', 'Phenol is made into medicine and hard plastic.'), text: q('Từ phenol, nhà máy làm aspirin, nhựa ổ cắm điện, keo dán gỗ.', 'From phenol, factories make aspirin, the plastic of electric sockets and wood glue.') }
            ]
          },
          { type: 'callout', kind: 'model', text: q('Mũi tên “kéo”, “đẩy” electron là cách nói gọn. O vừa hút vừa cho electron; với phenol, phần cho thắng.', 'Arrows that “pull” or “push” electrons are shorthand. O does both; in phenol, giving to the ring wins.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Phenol cho muối hoặc chất ba bromine.', 'Phenol gives a salt or a three-bromine product.') },
        keyPoints: [
          { svg: figPull, alt: q('H⁺ rời phenol.', 'H⁺ leaves phenol.'), text: q('Vòng thơm làm OH có tính acid yếu.', 'The aromatic ring makes OH weakly acidic.') },
          { svg: figBrom, alt: q('Kết tủa trắng.', 'A white solid.'), text: q('OH làm vòng dễ thế ở vị trí 2, 4, 6.', 'OH makes the ring substitute easily at 2, 4 and 6.') },
          { svg: figBurn, alt: q('Cảnh báo bỏng.', 'Burn warning.'), text: q('Phenol gây bỏng và độc: xả nước ngay, đi viện.', 'Phenol burns and poisons: rinse at once, go to hospital.') }
        ],
        links: [
          { lesson: 'c11-alcohol', note: q('OH trên C no gần như không có tính acid.', 'OH on a saturated C is hardly acidic.') },
          { lesson: 'c11-arene', note: q('Benzene thế khó hơn phenol nhiều.', 'Benzene substitutes far less easily than phenol.') }
        ]
      },
      practice: {
        questions: [
          mc('c11pn-p1', 'find-error',
            q('Lan nhúng quỳ tím vào dung dịch phenol, giấy vẫn tím. Lan kết luận: “Phenol không phải là acid.” Lan sai ở đâu?', 'Lan dips litmus into phenol solution and the paper does not change. Lan concludes: “Phenol is not an acid.” What is wrong?'),
            [
              [q('Quỳ tím chỉ dùng cho base', 'Litmus only works for bases'), q('Giấm làm quỳ tím đổi màu gì?', 'What colour does vinegar turn litmus?')],
              [q('Lan phải nhúng lâu hơn', 'It needed a longer dip'), q('Giấy quỳ cần mấy giây để đổi màu?', 'How many seconds does litmus need?')],
              [q('Phenol đã tẩy trắng tờ giấy', 'Phenol bleached the paper'), q('Tờ giấy lúc ấy màu gì?', 'What colour was the paper?')],
              [q('Nó là acid, chỉ quá yếu để đổi màu giấy', 'It is an acid, just too weak to change the paper'), q('Thử với NaOH mới thấy nó nhường H.', 'NaOH shows that it gives up H.'), true]
            ],
            q('Không thấy dấu hiệu chưa chắc là không có. Có khi phép thử chưa đủ nhạy.', 'Seeing no sign does not prove absence. The test may not be sensitive enough.'),
            { svg: figP1, alt: q('Quỳ tím nhúng vào phenol vẫn giữ màu tím.', 'Litmus dipped in phenol stays purple.') }),
          mc('c11pn-p2', 'what-if',
            q('Giọt phenol rơi lên mu bàn tay. Nếu chỉ thấm khô bằng giấy rồi làm tiếp thì sao?', 'A drop of phenol lands on the back of a hand. What if it is just dabbed dry with paper and work goes on?'),
            [
              [q('Phenol bay hơi hết sau vài giây', 'The phenol evaporates within seconds'), q('Phenol sôi ở khoảng 182 °C. Nó bay nhanh thế không?', 'Phenol boils near 182 °C. Would it leave that fast?')],
              [q('Da trung hoà hết phenol', 'The skin neutralises it all'), q('Da có sẵn kiềm mạnh không?', 'Does skin hold strong alkali?')],
              [q('Phần đã ngấm vẫn gây bỏng và độc', 'What soaked in still burns and poisons'), q('Lúc đầu còn tê, không đau, nên dễ chủ quan.', 'It numbs at first, so people feel falsely safe.'), true],
              [q('Giấy hút sạch nên không sao', 'The paper takes it all, so no harm'), q('Giấy hút được phần đã vào trong da không?', 'Can paper reach what is already inside the skin?')]
            ],
            q('Đúng cách: cởi găng, áo dính hoá chất, xả nước liên tục ít nhất 15 phút, gọi người lớn và đi viện.', 'Proper action: take off soiled gloves and clothes, rinse for at least 15 minutes, call an adult and go to hospital.'),
            { svg: figP2, alt: q('Giọt phenol rơi trên tay, bên cạnh tờ giấy thấm.', 'A drop of phenol falls on a hand beside a tissue.') }),
          mc('c11pn-p3', 'explain',
            q('Có hỗn hợp phenol tan trong benzene. Lắc với dung dịch NaOH rồi để yên, phenol rời khỏi lớp benzene. Vì sao?', 'Phenol is dissolved in benzene. Shake with NaOH solution and let it stand, and phenol leaves the benzene layer. Why?'),
            [
              [q('Vì phenol nặng nên chìm xuống', 'Because phenol is heavy and sinks'), q('Trước khi có NaOH, sao nó không chìm?', 'Why did it not sink before NaOH came?')],
              [q('Vì nó thành muối, tan trong nước', 'Because it becomes a salt that water dissolves'), q('Benzene không phản ứng nên ở lại lớp trên.', 'Benzene does not react and stays on top.'), true],
              [q('Vì NaOH phá huỷ benzene', 'Because NaOH destroys benzene'), q('Benzene có phản ứng với kiềm không?', 'Does benzene react with alkali?')],
              [q('Vì benzene bay hơi hết', 'Because the benzene evaporates'), q('Bình có bị đun không?', 'Is the flask being heated?')]
            ],
            q('Chất có ion thường thích nước, chất không phân cực thích dầu. Biến một chất thành muối là cách chuyển nó sang lớp nước.', 'Ions tend to like water and non-polar molecules like oil. Turning a substance into a salt moves it to the water layer.'),
            { svg: figP3, alt: q('Chấm đỏ chuyển từ lớp trên xuống lớp nước.', 'Red dots move from the top layer to the water layer.') }),
          {
            id: 'c11pn-p4', type: 'numeric', kind: 'compute',
            prompt: q('Cho 9,4 g phenol (94 g/mol) gặp nước bromine dư. Kết tủa trắng có khối lượng mol 331 g/mol. Thu được bao nhiêu gam?', '9.4 g of phenol (94 g/mol) meets excess bromine water. The white solid has a molar mass of 331 g/mol. How many grams form?'),
            figure: { svg: figP4, alt: q('Phenol và Br₂ cho kết tủa, chưa biết khối lượng.', 'Phenol and Br₂ give a solid of unknown mass.') },
            answer: 33.1, tolerance: 0.05, unit: q('g', 'g'),
            commonErrors: [
              { value: 17.3, feedback: q('Con mới thay một H. Bromine vào mấy chỗ?', 'You swapped one H. How many places does bromine take?') },
              { value: 9.4, feedback: q('Br gắn vào thì khối lượng có giữ nguyên không?', 'Does the mass stay the same when Br goes on?') }
            ],
            wrongFeedback: q('Một mol phenol cho mấy mol kết tủa?', 'How many moles of solid come from one mole of phenol?'),
            hint: q('Đổi 9,4 g sang mol trước.', 'Change 9.4 g to moles first.'),
            explain: q('9,4 : 94 = 0,1 mol, cho 0,1 × 331 = 33,1 g. Kết tủa nặng gấp hơn ba lần, nên chỉ cần rất ít phenol trong nước thải cũng đo được.', '9.4 : 94 = 0.1 mol gives 0.1 × 331 = 33.1 g. The solid weighs over three times as much, so even a trace of phenol in waste water can be measured.')
          },
          {
            id: 'c11pn-p5', type: 'order', kind: 'predict',
            prompt: q('Muốn lấy lại phenol tinh khiết từ hỗn hợp với benzene. Xếp các bước.', 'You want pure phenol back from a mixture with benzene. Put the steps in order.'),
            figure: { svg: figP5, alt: q('Ống đục, phễu có hai lớp, phễu lọc có chất rắn.', 'A cloudy tube, a funnel with two layers, a filter with a solid.') },
            items: [
              { text: q('Lắc với dung dịch NaOH', 'Shake with NaOH solution') },
              { text: q('Để yên rồi tách lấy lớp nước', 'Let it stand and draw off the water layer') },
              { text: q('Thêm HCl vào lớp nước ấy', 'Add HCl to that water layer') },
              { text: q('Làm lạnh rồi lọc chất rắn', 'Chill, then filter the solid') }
            ],
            wrongFeedback: q('Nếu thêm HCl khi benzene còn trong bình thì phenol sẽ chạy về đâu?', 'If HCl comes while benzene is still there, where will phenol go?'),
            hint: q('NaOH đưa phenol vào nước, HCl đuổi nó ra.', 'NaOH takes phenol into the water; HCl drives it out.'),
            explain: q('Phải bỏ benzene đi trước khi thêm HCl. Nếu không, phenol vừa hiện ra lại tan ngay vào benzene.', 'Benzene must go before HCl comes. Otherwise the phenol that appears dissolves straight back into it.')
          },
          mc('c11pn-p6', 'compute',
            q('Hỗn hợp phenol và ethanol nặng 23,4 g phản ứng vừa đủ với 0,2 mol NaOH. Trong đó có bao nhiêu gam ethanol? (phenol 94 g/mol, ethanol 46 g/mol)', 'A 23.4 g mixture of phenol and ethanol reacts with exactly 0.2 mol of NaOH. How many grams of it are ethanol? (phenol 94 g/mol, ethanol 46 g/mol)'),
            [
              [q('4,6 g', '4.6 g'), q('Chỉ phenol phản ứng: 18,8 g. Phần còn lại là ethanol.', 'Only phenol reacts: 18.8 g. The rest is ethanol.'), true],
              [q('9,2 g', '9.2 g'), q('Ethanol có tác dụng với NaOH không?', 'Does ethanol react with NaOH?')],
              [q('14,0 g', '14.0 g'), q('Có đúng 0,1 mol phenol không?', 'Is it really 0.1 mol of phenol?')],
              [q('18,8 g', '18.8 g'), q('Đó là khối lượng của chất nào?', 'Which substance has that mass?')]
            ],
            q('Tìm một chất chỉ phản ứng với một thành phần, ta đo được riêng nó trong hỗn hợp.', 'Find a reagent that touches only one component, and you can measure it alone in a mixture.'),
            { svg: figP6, alt: q('Hỗn hợp hai loại hạt gặp NaOH.', 'A mixture of two kinds of particle meets NaOH.') })
        ]
      },
      apply: {
        intro: q('Chai sát trùng chuồng heo, một bạn nhút nhát, một ấm chè xanh.', 'A bottle of pigsty disinfectant, a shy friend, a pot of green tea.'),
        questions: [
          mc('c11pn-a1', 'real-world',
            q('Ở trại heo có chai sát trùng chuồng chứa cresol, cùng họ với phenol. Bạn con trầy tay, định lấy nó rửa vết thương. Nên làm gì?', 'A pig farm has pen disinfectant containing cresol, from the phenol family. Your friend scrapes a hand and wants to wash the wound with it. What should be done?'),
            [
              [q('Cất chai đi, rửa bằng nước sạch và xà phòng', 'Put it away; wash with clean water and soap'), q('Vết thương hở càng dễ ngấm chất độc.', 'An open wound lets poison in even more easily.'), true],
              [q('Pha loãng gấp đôi rồi rửa vết thương cho chắc', 'Dilute it to half strength, then wash the wound'), q('Bác sĩ thời Lister cũng dùng loãng. Tay họ ra sao?', 'Lister’s surgeons used it dilute. What became of their hands?')],
              [q('Nhỏ vài giọt thôi', 'Use just a few drops'), q('Vài giọt trên vết thương hở có vào máu không?', 'Can a few drops on an open wound reach the blood?')],
              [q('Bôi rồi băng thật kín', 'Dab it on and bandage tightly'), q('Băng kín giữ hoá chất ở lại lâu hơn hay ít hơn?', 'Does a tight bandage keep it there longer or shorter?')]
            ],
            q('Diệt được vi khuẩn chưa có nghĩa là an toàn cho người. Đọc nhãn: dùng cho chuồng trại thì chỉ dùng cho chuồng trại.', 'Killing germs does not mean safe for people. Read the label: what is for pens is only for pens.'),
            { svg: figA1, alt: q('Chai có biển cảnh báo và bàn tay bị thương.', 'A bottle with a warning sign and a hurt hand.') }),
          mc('c11pn-a2', 'connect',
            q('Bạn nhút nhát ngồi cạnh nhóm bạn sôi nổi thì mạnh dạn hẳn, mà cả nhóm cũng hăng hơn nhờ có bạn ấy. Chuyện này giống điều gì ở phenol?', 'A shy friend beside a lively group grows bold, and the group gets livelier too. What in phenol is this like?'),
            [
              [q('Phenol tan ít trong nước lạnh', 'Phenol dissolves little in cold water'), q('Trong chuyện này ai thay đổi, và vì ai?', 'Who changes in the story, and because of whom?')],
              [q('Muối của phenol tan tốt', 'Phenol’s salt dissolves well'), q('Có ai rời khỏi nhóm trong chuyện không?', 'Does anyone leave the group in the story?')],
              [q('Hai phân tử phenol hút nhau', 'Two phenol molecules attract'), q('Đây là chuyện trong một phân tử hay giữa hai phân tử?', 'Is this inside one molecule or between two?')],
              [q('OH và vòng làm đổi tính nhau', 'OH and the ring change each other'), q('OH chua hơn, vòng dễ phản ứng hơn.', 'OH grows more acidic, the ring more reactive.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: bạn bè có lúc giận nhau, còn trong phân tử ảnh hưởng ấy luôn có mặt.', 'The picture breaks at one point: friends may fall out, but in a molecule the influence is always there.'),
            { svg: figA2, alt: q('Một bạn rụt rè, rồi cùng ba bạn giơ tay.', 'A shy friend, then raising a hand with three others.') }),
          {
            id: 'c11pn-a3', type: 'open', kind: 'explain',
            prompt: q('Mẹ đọc thấy chè xanh có “polyphenol”, lo lắng: “Phenol gây bỏng, thôi đừng uống chè nữa.” Con giải thích cho mẹ thế nào?', 'Your mother reads that green tea has “polyphenols” and worries: “Phenol burns, so no more tea.” How do you explain?'),
            figure: { svg: figA3, alt: q('Chén chè không giống biển cảnh báo.', 'A cup of tea is not the same as a warning sign.') },
            points: [
              q('Polyphenol là cả một họ chất, không phải chất phenol gây bỏng.', 'Polyphenols are a whole family, not the phenol that burns.'),
              q('Giống nhau ở OH trên vòng thơm, nhưng phân tử to và khác hẳn.', 'They share OH on aromatic rings, but are large and quite different.'),
              q('Chè pha vừa phải thì an toàn; độc hay không còn tuỳ chất, tuỳ lượng.', 'Tea in normal amounts is safe; harm depends on the substance and dose.')
            ],
            model: q('Polyphenol là tên cả một họ chất, không phải phenol gây bỏng. Chúng giống nhau ở nhóm OH trên vòng thơm, nhưng phân tử to và khác hẳn. Người ta uống chè từ lâu đời. Uống vừa phải thì an toàn, vì độc hay không còn tuỳ chất và tuỳ lượng.', 'Polyphenol names a whole family, not the phenol that burns. They share OH on aromatic rings, but their molecules are large and quite different. People have long drunk tea. In normal amounts it is safe, as harm depends on the substance and the dose.'),
            explain: q('Tên gọi cho biết phân tử có gì chung, không cho biết độc hay lành. Muốn biết phải xem từng chất và liều lượng.', 'A name tells what molecules share, not whether they are harmful. For that, look at each substance and its dose.')
          }
        ],
        mission: q('Cùng người lớn ngâm một chiếc đinh gỉ trong giấm qua đêm. Nhỏ nước ngâm ấy vào chén chè đặc. Màu đổi ra sao? Đừng uống chén chè này.', 'With an adult, soak a rusty nail in vinegar overnight. Drip that liquid into strong tea. How does the colour change? Do not drink this tea.')
      },
      review: {
        cards: [
          { id: 'c11pn-r1', front: q('Phenol khác alcohol ở chỗ nào?', 'How does a phenol differ from an alcohol?'), back: q('OH của phenol gắn thẳng vào C của vòng benzene.', 'Its OH is fixed straight to a C of a benzene ring.') },
          { id: 'c11pn-r2', front: q('Phenol có tác dụng với NaOH không?', 'Does phenol react with NaOH?'), back: q('Có, ra muối tan và nước.', 'Yes, giving a soluble salt and water.') },
          { id: 'c11pn-r3', front: q('Nhận ra phenol bằng gì?', 'How do you test for phenol?'), back: q('Nước bromine mất màu và có kết tủa trắng.', 'Bromine water fades and a white solid forms.') },
          { id: 'c11pn-r4', front: q('Phenol và carbonic acid, chất nào mạnh hơn?', 'Which is stronger, phenol or carbonic acid?'), back: q('Carbonic acid, nên CO₂ đẩy được phenol khỏi muối.', 'Carbonic acid, so CO₂ drives phenol out of its salt.') },
          { id: 'c11pn-r5', front: q('Dính phenol vào da thì làm gì?', 'What do you do if phenol touches skin?'), back: q('Xả thật nhiều nước ngay rồi đi viện.', 'Rinse at once with plenty of water, then go to hospital.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
