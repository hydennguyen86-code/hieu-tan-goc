/* [GPT] Đợt 7. Hình và câu hỏi tự soạn. */
/* Added 12/12/2026 (idea only from OpenSciEd unit 8.3 "Inheritance and Variation of Traits", CC BY-NC 4.0: changing a parent's genotype; words and pictures our own) */
/* Nâng cấp v6. Nguồn đã đối chiếu, đọc ngày 2026-12-25:
 * - Số liệu của Mendel: G. Mendel (1866), "Versuche über Pflanzen-Hybriden", bản dịch "Experiments on Plant Hybrids by Gregor Mendel", Genetics (2016),
 *   https://pmc.ncbi.nlm.nih.gov/articles/PMC5068836/ ; đối chiếu thêm bản dịch Bateson trên MendelWeb, http://www.mendelweb.org/Mendel.html .
 *   Màu hạt F₂: 258 cây, 8 023 hạt, 6 022 vàng và 2 001 xanh (3,01 : 1). Dạng hạt F₂: 253 cây, 7 324 hạt, 5 474 trơn và 1 850 nhăn (2,96 : 1).
 *   Từng cây lệch nhiều: có cây 32 vàng, 1 xanh; có cây 20 vàng, 19 xanh.
 *   Cách chọn dòng thuần ở câu "green" cũng là cách của Mendel: gieo riêng 519 hạt vàng F₂, 166 cây chỉ cho hạt vàng, 353 cây cho cả hai màu.
 * - Các số còn lại trong câu hỏi và trò chơi là số giả sử. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1e3a8a', LINE = '#334155', GREY = '#64748b', YEL = '#fbbf24', GRN = '#84cc16';
  function q(vi, en) { return { vi: vi, en: en }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill) { return lab(x, y, s, s, fill); }

  /* One pea seed with its genotype: green only when it is aa. */
  function seed(x, y, g) { return '<circle class="seed" data-g="' + g + '" cx="' + x + '" cy="' + y + '" r="27" fill="' + (g === 'aa' ? GRN : g === '?' ? '#e2e8f0' : YEL) + '" stroke="' + LINE + '" stroke-width="2.5"/>' + same(x, y + 8, g); }
  /* One gamete: a small round cell with one allele. */
  function gamete(x, y, a) { return '<circle class="gamete" data-a="' + a + '" cx="' + x + '" cy="' + y + '" r="22" fill="#e0f2fe" stroke="' + BLUE + '" stroke-width="2.5"/>' + same(x, y + 8, a); }
  function dot(x, y, green) { return '<circle class="' + (green ? 'gdot' : 'ydot') + '" cx="' + x + '" cy="' + y + '" r="8" fill="' + (green ? '#4d7c0f' : YEL) + '" stroke="' + LINE + '" stroke-width="1.5"/>'; }
  function dots(x, y, cols, n, green) { var s = ''; for (var i = 0; i < n; i++) s += dot(x + 20 * (i % cols), y + 20 * Math.floor(i / cols), green); return s; }

  /* A pea pod with closed seeds: the colours are not shown before the guess. */
  function pod(x, y, w) { return '<path d="M' + x + ',' + y + ' C' + (x + w * 0.2) + ',' + (y - 48) + ' ' + (x + w * 0.8) + ',' + (y - 48) + ' ' + (x + w) + ',' + y + ' C' + (x + w * 0.8) + ',' + (y + 48) + ' ' + (x + w * 0.2) + ',' + (y + 48) + ' ' + x + ',' + y + ' Z" fill="#86efac" stroke="#15803d" stroke-width="3"/>'; }
  var figHook = card(seed(200, 48, 'Aa') + lab(330, 44, 'cây lai', 'hybrid') + S.arrow(200, 84, 200, 116) + pod(48, 164, 304) + [120, 160, 200, 240, 280].map(function (x) { return '<circle cx="' + x + '" cy="164" r="18" fill="#e2e8f0" stroke="' + LINE + '" stroke-width="2"/>' + same(x, 172, '?', GREY); }).join('') +
    lab(200, 232, '8 023 hạt', '8,023 seeds'), 268);

  var figF1 = card(same(30, 64, 'P') + seed(130, 56, 'AA') + same(200, 64, '×') + seed(270, 56, 'aa') + S.arrow(200, 92, 200, 134) + same(30, 180, 'F₁') + seed(200, 172, 'Aa'), 222);

  /* Mendel's F₂ counts as bars, one scale: 270 for 6 022. */
  function bar(y, n, vi, en, fill) {
    var w = +(270 * n / 6022).toFixed(1), s = String(n);
    return lab(14, y + 26, vi, en, INK, 'start') + '<rect class="bar" data-n="' + n + '" x="116" y="' + y + '" width="' + w + '" height="56" rx="6" fill="' + fill + '" stroke="' + LINE + '" stroke-width="2"/>' + lab(116 + w / 2, y + 24, s[0] + ' ' + s.slice(1), s[0] + ',' + s.slice(1));
  }
  var figF2 = card(bar(16, 6022, 'vàng', 'yellow', '#fde68a') + bar(78, 2001, 'xanh', 'green', '#bef264') + '<path d="M14,150 H386" stroke="#94a3b8" stroke-width="2" stroke-dasharray="7 6"/>' + bar(166, 5474, 'trơn', 'round', '#fed7aa') + bar(228, 1850, 'nhăn', 'wrinkled', '#fdba74'), 300);

  var figSplit = card(seed(200, 44, 'Aa') + S.arrow(174, 68, 118, 104) + S.arrow(226, 68, 282, 104) + [42, 100, 158].map(function (x) { return gamete(x, 140, 'A'); }).join('') + [242, 300, 358].map(function (x) { return gamete(x, 140, 'a'); }).join('') +
    lab(100, 196, 'một nửa', 'half') + lab(300, 196, 'một nửa', 'half'), 232);

  /* Punnett square: one parent on top, one at the side. */
  function square(top, side, cell) {
    var s = '';
    [0, 1].forEach(function (i) {
      s += '<g class="men-top">' + gamete(175 + 100 * i, 36, top[i]) + '</g><g class="men-side">' + gamete(92, 104 + 72 * i, side[i]) + '</g>';
      [0, 1].forEach(function (j) { s += '<rect class="men-cell" x="' + (125 + 100 * j) + '" y="' + (68 + 72 * i) + '" width="100" height="72" fill="#ffffff" stroke="' + GREY + '" stroke-width="2"/>' + cell(175 + 100 * j, 104 + 72 * i, side[i] === 'a' && top[j] === 'A' ? 'Aa' : side[i] + top[j]); });
    });
    return s;
  }
  var figSquare = card(square('Aa', 'Aa', seed), 226);
  var figThree = card('<path d="M24,102 V112 H278 V102 M298,102 V112 H376 V102" fill="none" stroke="' + LINE + '" stroke-width="3"/>' + seed(60, 62, 'AA') + seed(150, 62, 'Aa') + seed(240, 62, 'Aa') + seed(337, 62, 'aa') +
    lab(151, 142, '3 vàng', '3 yellow') + lab(337, 142, '1 xanh', '1 green'), 178);

  /* Two single plants of Mendel: 20 yellow and 19 green, 32 yellow and 1 green. */
  var figFew = card(lab(98, 34, 'một cây', 'one plant') + lab(302, 34, 'cây khác', 'another') + '<path d="M200,16 V214" stroke="#94a3b8" stroke-width="2" stroke-dasharray="7 6"/>' + dots(32, 82, 4, 20) + dots(118, 82, 4, 19, true) + dots(222, 82, 8, 32) + dots(222, 162, 8, 1, true) +
    same(98, 208, '20 : 19') + same(302, 208, '32 : 1'), 228);
  /* 6 022 of 8 023 is 0.7506 of the bar; the mark stands at 3/4. */
  var WIDE = 360, PART = +(WIDE * 6022 / 8023).toFixed(1);
  var figMany = card(lab(200, 34, 'cả 258 cây', 'all 258 plants') + '<rect class="share" x="20" y="72" width="' + PART + '" height="62" fill="#fde68a" stroke="' + LINE + '" stroke-width="2"/><rect class="share" x="' + (20 + PART) + '" y="72" width="' + (WIDE - PART).toFixed(1) + '" height="62" fill="#bef264" stroke="' + LINE + '" stroke-width="2"/>' +
    lab(155, 98, '6 022 vàng', '6,022 yellow') + lab(335, 98, '2 001', '2,001') + '<path class="mark" d="M' + (20 + WIDE * 0.75) + ',138 l-9,15 h18 z" fill="' + RED + '"/>' + lab(262, 180, 'dự kiến 3 : 1', 'expected 3 : 1', RED), 216);

  var figAsk = card(seed(110, 56, '?') + same(200, 64, '×') + seed(290, 56, 'aa') + lab(110, 116, 'AA hay Aa?', 'AA or Aa?', RED) + lab(290, 116, 'hạt xanh', 'green seed', GREEN), 154).replace('fill="#e2e8f0"', 'fill="' + YEL + '"');
  function meet(y, a, g) { return gamete(56, y, a) + same(120, y + 8, '+') + gamete(184, y, 'a') + S.arrow(222, y, 280, y) + seed(330, y, g); }
  var figMeet = card(meet(44, 'A', 'Aa') + meet(114, 'a', 'aa'), 160);
  function family(x, head, list) { return same(x + 32, 36, head) + S.arrow(x + 32, 50, x + 32, 76) + list.map(function (g, i) { return seed(x + 64 * (i % 2), 112 + 64 * Math.floor(i / 2), g); }).join(''); }
  var figTest = card(family(66, 'AA × aa', ['Aa', 'Aa', 'Aa', 'Aa']) + '<path d="M200,16 V212" stroke="#94a3b8" stroke-width="2" stroke-dasharray="7 6"/>' + family(270, 'Aa × aa', ['Aa', 'Aa', 'aa', 'aa']), 222);

  /* The whole story: P, F₁, F₂, and the test cross that tells AA from Aa. */
  var figSummary = card(same(30, 52, 'P') + seed(140, 44, 'AA') + same(200, 52, '×') + seed(260, 44, 'aa') + S.arrow(200, 78, 200, 108) + same(30, 146, 'F₁') + seed(200, 138, 'Aa') + S.arrow(200, 170, 200, 222) + lab(216, 194, 'tự thụ phấn', 'self-pollinates', GREEN, 'start') +
    same(30, 260, 'F₂') + seed(95, 252, 'AA') + seed(170, 252, 'Aa') + seed(245, 252, 'Aa') + seed(338, 252, 'aa') + '<path d="M66,290 V300 H274 V290 M309,290 V300 H367 V290" fill="none" stroke="' + LINE + '" stroke-width="3"/>' + lab(170, 330, '3 vàng', '3 yellow') + lab(338, 330, '1 xanh', '1 green'), 366);

  /* AA × Aa: gametes A, A on top and A, a at the side; the four boxes only show "?". */
  var picParentAAQ = card(square('AA', 'Aa', function (x, y) { return same(x, y + 8, '?', RED); }) + same(346, 44, 'AA') + same(34, 148, 'Aa'), 226);
  /* An and Bình counted the same share, one half; the two bars are equally long. */
  function half(y, name, n) { return lab(200, y, name + ' đếm ' + n + ' hạt', name.replace('ì', 'i') + ' counts ' + n + ' seeds') + '<rect class="half" x="50" y="' + (y + 34) + '" width="150" height="38" fill="#fde68a" stroke="' + LINE + '" stroke-width="2"/><rect class="half" x="200" y="' + (y + 34) + '" width="150" height="38" fill="#bef264" stroke="' + LINE + '" stroke-width="2"/>' + same(125, y + 61, String(n / 2)) + same(275, y + 61, String(n / 2)); }
  var figTwo = card(half(34, 'An', 8) + half(144, 'Bình', 800), 236);

  KL.registerLesson({
    "id": "b9-mendel",
    "version": 6,
    "minutes": 25,
    "summary": q('Hai cây mọc từ hạt vàng vẫn có thể cho hạt xanh. Con đoán đời con của một phép lai, rồi nhìn đời con để tìm ra bố mẹ.', 'Two plants grown from yellow seeds can still give green ones. Predict the offspring of a cross, then use offspring to work out the parents.'),
    "terms": [q('allele', 'allele'), q('kiểu gene', 'genotype'), q('kiểu hình', 'phenotype'), q('phân li', 'segregation')],
    "videos": [
      {
        "kind": "video",
        "lang": "vi",
        "source": "EmyeuKH",
        "verified": "2026-12-16",
        "title": {
          "vi": "Cách viết sơ đồ lai và dự đoán kiểu gene, kiểu hình",
          "en": "How to write Punnett crosses and predict offspring traits"
        },
        "url": "https://www.youtube.com/watch?v=1I0kM7Rml3s"
      },
      {
        "kind": "video",
        "lang": "vi",
        "source": "Học trực tuyến OLM",
        "verified": "2026-12-16",
        "title": {
          "vi": "Quy luật phân li, phép lai phân tích và phân li độc lập",
          "en": "Laws of segregation, test cross, and independent assortment"
        },
        "url": "https://www.youtube.com/watch?v=i5-3UuPYMdA"
      },
      {
        "kind": "video",
        "lang": "vi",
        "source": "BÀI HỌC THÚ VỊ",
        "verified": "2026-12-16",
        "title": {
          "vi": "Thí nghiệm lai hoa tím × hoa trắng và tỉ lệ F₂ 3:1",
          "en": "Purple vs white pea flower cross and 3:1 F2 ratio"
        },
        "url": "https://www.youtube.com/watch?v=b_xuiNI6KoY"
      },
      {
        "kind": "search",
        "lang": "en",
        "source": "YouTube",
        "title": {
          "vi": "Các quy luật di truyền của Mendel",
          "en": "Mendelian inheritance"
        },
        "url": "https://www.youtube.com/results?search_query=Mendelian%20inheritance"
      }
    ],
    "steps": {
      "hook": {
        "scenario": q('Ở hạt đậu, A cho màu vàng, trội hoàn toàn so với a cho màu xanh. Mendel trồng 258 cây lai Aa, cho mỗi cây tự thụ phấn rồi bóc quả ra đếm. Tất cả được 8 023 hạt.', 'In pea seeds, A gives yellow and is completely dominant over a, which gives green. Mendel grew 258 hybrid Aa plants, let each one pollinate itself, then opened the pods. He counted 8,023 seeds in all.'),
        "prompt": q('Con đoán trong số đó có bao nhiêu hạt xanh?', 'How many of them do you think were green?'),
        "figure": { "svg": figHook, "alt": q('Từ một cây lai Aa có một quả đậu, năm hạt bên trong đều ghi dấu hỏi.', 'A hybrid Aa plant gives a pod; the five seeds inside all show question marks.') },
        "options": [
          { "text": q('Khoảng một phần tư', 'About one quarter') },
          { "text": q('Khoảng một nửa', 'About one half') },
          { "text": q('Không có hạt nào', 'None at all') }
        ],
        "answer": 0,
        "reveal": q('Có 2 001 hạt xanh, gần đúng một phần tư. Hạt phải nhận a từ cả hai giao tử thì mới xanh. Trong bốn cách ghép giao tử, chỉ có một cách như vậy.', 'There were 2,001 green seeds, very close to one quarter. A seed is green only if both gametes bring a. Of the four ways to combine the gametes, just one does that.')
      },
      "explore": {
        "intro": q('Con chọn trò, chọn câu rồi đoán. Đoán xong, hình mới hiện giao tử và bốn ô ghép. Mỗi câu chỉ tính lần đoán đầu tiên.', 'Pick a game, pick a question, then guess. The gametes and the four boxes appear only after your guess. Only the first guess for each question counts.'),
        "widget": "b9-mendel/cross-lab",
        "tasks": [
          { "id": "first", "text": q('Mở **Đoán đời con**. Đoán đúng ngay lần đầu ở 4 câu.', 'Open **Guess the offspring**. Get 4 questions right on the first guess.'), "auto": true },
          { "id": "second", "text": q('Mở **Tìm bố mẹ**. Đoán đúng ngay lần đầu ở 4 câu.', 'Open **Find the parents**. Get 4 questions right on the first guess.'), "auto": true }
        ]
      },
      "why": {
        "blocks": [
          { "type": "chain", "items": [
            { "svg": figF1, "alt": q('Hạt vàng AA lai với hạt xanh aa, mũi tên chỉ xuống hạt vàng Aa.', 'Yellow AA crossed with green aa; an arrow points to a yellow Aa seed.'), "text": q('Mendel lai hai dòng thuần, AA với aa. Đời F₁ đều mang Aa, hạt nào cũng vàng.', 'Mendel crossed two pure lines, AA and aa. The whole F₁ is Aa, and every seed is yellow.') },
            { "svg": figF2, "alt": q('Bốn thanh: 6 022 hạt vàng, 2 001 hạt xanh; 5 474 hạt trơn, 1 850 hạt nhăn.', 'Four bars: 6,022 yellow and 2,001 green seeds; 5,474 round and 1,850 wrinkled seeds.'), "text": q('Cho F₁ tự thụ phấn được F₂. Màu hạt hay dạng hạt cũng ra gần **3 trội : 1 lặn**.', 'The F₁ plants pollinate themselves and give the F₂. Colour or shape, the result is close to **3 dominant : 1 recessive**.') }
          ] },
          { "type": "chain", "items": [
            { "svg": figSplit, "alt": q('Cây Aa tạo ra ba giao tử A và ba giao tử a.', 'An Aa plant makes three A gametes and three a gametes.'), "text": q('Khi cây Aa tạo giao tử, hai allele **phân li**, tức là tách nhau ra. Nửa số giao tử mang A, nửa mang a.', 'When an Aa plant makes gametes, the two alleles **segregate**: they separate. Half of the gametes carry A, half carry a.') },
            { "svg": figSquare, "alt": q('Bảng ghép giao tử A, a với A, a: một ô AA, hai ô Aa, một ô aa.', 'Gametes A, a combined with A, a: one AA box, two Aa boxes, one aa box.'), "text": q('Giao tử gặp nhau ngẫu nhiên nên bốn ô dễ ra như nhau. Kiểu gene 1 AA : 2 Aa : 1 aa.', 'Gametes meet by chance, so the four boxes are equally likely. The genotypes are 1 AA : 2 Aa : 1 aa.') },
            { "svg": figThree, "alt": q('Ba hạt vàng AA, Aa, Aa và một hạt xanh aa.', 'Three yellow seeds AA, Aa, Aa and one green seed aa.'), "text": q('A **trội hoàn toàn** nên có một A là hạt đã vàng. Ba ô vàng, một ô xanh.', 'A is **completely dominant**, so one A is enough for a yellow seed. Three boxes are yellow, one is green.') }
          ] },
          { "type": "check", "question": {
            "id": "check-gamete", "type": "mcq", "kind": "explain",
            "prompt": q('Một cây đậu Aa tạo ra 400 hạt phấn. Các hạt phấn ấy mang gì?', 'An Aa pea plant makes 400 pollen grains. What do they carry?'),
            "options": [
              { "text": q('Khoảng 200 hạt mang A, 200 hạt mang a', 'About 200 carry A and 200 carry a'), "correct": true, "feedback": q('Hai allele tách nhau nên đi vào giao tử nhiều ngang nhau.', 'The two alleles separate and reach equal numbers of gametes.') },
              { "text": q('Cả 400 hạt đều mang đủ hai allele A và a', 'All 400 carry both alleles, A and a'), "feedback": q('Nếu vậy, khi hai giao tử gặp nhau, đời con sẽ có tới bốn allele.', 'If so, two gametes would meet and the offspring would have four alleles.') },
              { "text": q('Khoảng 300 hạt mang A, 100 hạt mang a', 'About 300 carry A and 100 carry a'), "feedback": q('3 : 1 là tỉ lệ màu của hạt đậu đời con. Đây mới là hạt phấn của một cây.', '3 : 1 is the colour ratio among offspring seeds. These are the pollen grains of one plant.') }
            ],
            "explain": q('Trội hay lặn chỉ quyết định màu hiện ra, không làm A vào giao tử nhiều hơn a.', 'Being dominant only decides which colour shows. It does not put A into more gametes than a.')
          } },
          { "type": "callout", "kind": "myth", "text": q('Hạt vàng không có nghĩa là hết allele a. Cây Aa vẫn truyền a cho đời sau, chỉ là màu xanh bị che đi.', 'A yellow seed does not mean allele a is gone. An Aa plant still passes a on; the green colour is only hidden.') },
          { "type": "chain", "items": [
            { "svg": figFew, "alt": q('Một cây có 20 hạt vàng, 19 hạt xanh. Cây khác có 32 hạt vàng, 1 hạt xanh.', 'One plant has 20 yellow and 19 green seeds. Another has 32 yellow and 1 green.'), "text": q('Xem riêng từng cây Aa của Mendel thì lệch nhiều. Có cây 20 vàng, 19 xanh. Có cây 32 vàng, 1 xanh.', 'Single Aa plants of Mendel’s vary a lot. One gave 20 yellow and 19 green, another 32 yellow and 1 green.') },
            { "svg": figMany, "alt": q('Thanh dài chia thành phần vàng và phần xanh; chỗ chia gần trùng mốc 3 : 1.', 'A long bar split into yellow and green; the split almost meets the 3 : 1 mark.'), "text": q('Gộp cả 258 cây thì được 3,01 : 1. Số hạt càng lớn, tỉ lệ thường càng gần dự kiến.', 'All 258 plants together give 3.01 : 1. The more seeds there are, the closer the ratio usually gets to what we expect.') }
          ] },
          { "type": "callout", "kind": "myth", "text": q('Bóc ba hạt đều vàng, hạt sau có dễ xanh hơn không? Không. Mỗi lần thụ tinh là một lần may rủi riêng, không bù cho lần trước.', 'Three seeds in a row are yellow. Is the next more likely to be green? No. Each fertilisation is a separate chance and does not make up for earlier ones.') },
          { "type": "chain", "items": [
            { "svg": figAsk, "alt": q('Hạt vàng ghi dấu hỏi lai với hạt xanh aa.', 'A yellow seed with a question mark crossed with a green aa seed.'), "text": q('Hạt vàng là AA hay Aa? Nhìn không biết. Lai cây ấy với cây aa, gọi là **phép lai phân tích**.', 'Is a yellow seed AA or Aa? You cannot tell by looking. Cross that plant with an aa plant: this is a **test cross**.') },
            { "svg": figMeet, "alt": q('Giao tử A gặp a thành hạt vàng Aa. Giao tử a gặp a thành hạt xanh aa.', 'Gamete A meets a: yellow Aa. Gamete a meets a: green aa.'), "text": q('Cây aa chỉ góp a. Vì thế màu hạt con cho biết giao tử của cây kia mang gì.', 'The aa plant gives only a. So the colour of each new seed shows what the other gamete carried.') },
            { "svg": figTest, "alt": q('AA lai aa cho bốn hạt vàng Aa. Aa lai aa cho hai hạt vàng Aa, hai hạt xanh aa.', 'AA × aa gives four yellow Aa seeds. Aa × aa gives two yellow Aa and two green aa.'), "text": q('Cây AA cho toàn hạt vàng. Cây Aa cho vàng và xanh, dự kiến 1 : 1.', 'An AA plant gives only yellow seeds. An Aa plant gives yellow and green, expected 1 : 1.') }
          ] },
          { "type": "callout", "kind": "model", "text": q('Bài này xét một gene, hai allele, trội hoàn toàn. Chiều cao, màu mắt ở người do nhiều gene nên không tính theo cách này.', 'This lesson is about one gene, two alleles and complete dominance. Human height and eye colour depend on many genes, so this method does not fit them.') }
        ]
      },
      "summary": {
        "figure": { "svg": figSummary, "alt": q('AA lai aa cho F₁ là Aa. F₁ tự thụ phấn cho F₂ gồm AA, Aa, Aa vàng và aa xanh, dự kiến 3 vàng : 1 xanh.', 'AA × aa gives F₁ Aa. F₁ self-pollination gives F₂: yellow AA, Aa, Aa and green aa, expected 3 yellow : 1 green.') },
        "keyPoints": [
          { "svg": figSplit, "alt": q('Cây Aa tạo giao tử A và giao tử a nhiều ngang nhau.', 'An Aa plant makes equal numbers of A and a gametes.'), "text": q('Hai allele phân li, mỗi giao tử nhận một allele.', 'The two alleles segregate; each gamete gets one.') },
          { "svg": figSquare, "alt": q('Bốn ô ghép: AA, Aa, Aa, aa.', 'Four boxes: AA, Aa, Aa, aa.'), "text": q('Aa × Aa cho kiểu gene 1 : 2 : 1.', 'Aa × Aa gives genotypes 1 : 2 : 1.') },
          { "svg": figThree, "alt": q('Ba hạt vàng, một hạt xanh.', 'Three yellow seeds and one green.'), "text": q('A trội hoàn toàn thì kiểu hình dự kiến 3 : 1.', 'With A completely dominant, expect phenotypes 3 : 1.') },
          { "svg": figMany, "alt": q('Kết quả gộp của 258 cây gần trùng mốc 3 : 1.', 'The total of 258 plants almost meets the 3 : 1 mark.'), "text": q('Ít hạt thì dễ lệch, nhiều hạt thì gần dự kiến hơn.', 'Few seeds vary a lot; many seeds come closer.') },
          { "svg": figAsk, "alt": q('Hạt vàng chưa rõ kiểu gene lai với hạt xanh aa.', 'A yellow seed of unknown genotype crossed with green aa.'), "text": q('Muốn phân biệt AA với Aa thì lai với cây aa.', 'To tell AA from Aa, cross with an aa plant.') }
        ],
        "links": [
          { "lesson": "b7-reproduction", "note": q('Sinh sản hữu tính cần giao tử đực và giao tử cái. Mỗi giao tử mang một allele của cặp.', 'Sexual reproduction needs a male and a female gamete. Each one carries one allele of the pair.') },
          { "lesson": "m7-probability", "note": q('Mỗi hạt của phép lai Aa × Aa có xác suất 1/4 là hạt xanh.', 'Each seed from Aa × Aa has a probability of 1/4 of being green.') }
        ]
      },
      "practice": {
        "questions": [
          {
            "id": "unknown-yellow", "type": "mcq", "kind": "explain",
            "prompt": q('Con gieo một hạt vàng giống trong hình. Cây mọc lên đem lai với cây aa, được 7 hạt là 6 vàng và 1 xanh. Cây của con có kiểu gene gì?', 'You sow a yellow seed like those in the picture. You cross the plant with an aa plant and get 7 seeds, 6 yellow and 1 green. What is your plant’s genotype?'),
            "options": [
              { "text": q('Chắc chắn là Aa', 'It must be Aa'), "correct": true, "feedback": q('Hạt xanh là aa, một a trong đó phải do cây của con góp.', 'The green seed is aa, and one of its a alleles must come from your plant.') },
              { "text": q('Chắc chắn là AA', 'It must be AA'), "feedback": q('Cây AA chỉ có giao tử A. Khi đó hạt xanh kia lấy đâu ra hai allele a?', 'An AA plant has only A gametes. Then where would the green seed get two a alleles?') },
              { "text": q('Chưa thể biết được', 'We cannot tell yet'), "feedback": q('Đúng là 7 hạt thì ít và dễ lệch. Nhưng con thử tìm xem hạt xanh nhận hai allele a từ đâu.', 'Seven seeds are few, so the ratio can be far off. But ask where the green seed got its two a alleles.') }
            ],
            "explain": q('Số hạt ít nên không ra đúng 1 : 1. Dù vậy chỉ một hạt xanh cũng đủ cho biết cây kia có allele a.', 'With so few seeds the ratio is not exactly 1 : 1. Still, a single green seed is enough to show that the plant has allele a.')
          },
          {
            "id": "hidden", "type": "mcq", "kind": "find-error",
            "prompt": q('Vườn nhà Khoa có 40 cây đậu hoa trắng và 5 cây hoa tím. Khoa kết luận hoa trắng là tính trạng trội. Khoa sai ở đâu?', 'Khoa’s garden has 40 pea plants with white flowers and 5 with purple. Khoa concludes that white is the dominant trait. What is wrong with this reasoning?'),
            "options": [
              { "text": q('Đếm cây trong vườn không cho biết dạng nào trội', 'Counting garden plants cannot show which form is dominant'), "correct": true, "feedback": q('Vườn nhiều hoa trắng có thể chỉ vì nhà Khoa gieo nhiều hạt của giống hoa trắng.', 'There may be many white flowers simply because the family sowed more seeds of a white variety.') },
              { "text": q('Khoa phải đếm thêm nhiều vườn nữa rồi mới kết luận', 'Khoa should count many more gardens before concluding'), "feedback": q('Thử nghĩ cả làng cùng mua một giống hoa trắng. Đếm thêm vườn thì biết được điều gì?', 'Imagine the whole village buys the same white variety. What would counting more gardens tell you?') },
              { "text": q('Dạng nào gặp ít hơn trong vườn mới là dạng trội', 'The form seen less often in a garden is the dominant one'), "feedback": q('Nếu năm sau nhà Khoa gieo toàn hạt giống hoa tím thì dạng ít gặp lại đổi. Allele thì vẫn thế.', 'If the family sows only purple varieties next year, the rarer form changes. The alleles do not.') }
            ],
            "explain": q('Muốn biết dạng nào trội, lai hai dòng thuần tím và trắng rồi xem F₁ ra màu gì.', 'To find the dominant form, cross pure purple with pure white and see the colour of the F₁.')
          },
          {
            "id": "test-cross", "type": "mcq", "kind": "what-if",
            "prompt": q('Ở phép lai Aa × Aa, bác Ba chờ khoảng một phần tư số hạt là hạt xanh. Nếu bác thay một cây bằng cây aa và thu 200 hạt, bác nên chờ bao nhiêu hạt xanh?', 'From Aa × Aa, a farmer expects about one quarter green seeds. If one plant is replaced by an aa plant and 200 seeds are collected, how many green ones should be expected?'),
            "options": [
              { "text": q('Khoảng 100 hạt', 'About 100 seeds'), "correct": true, "feedback": q('Cây aa luôn góp a, nên hạt xanh hay vàng tuỳ vào giao tử của cây Aa.', 'The aa plant always gives a, so the colour depends on the gamete from the Aa plant.') },
              { "text": q('Khoảng 50 hạt', 'About 50 seeds'), "feedback": q('Số này ứng với hai cây Aa. Con ghép lại giao tử khi một bên chỉ có a nhé.', 'That fits two Aa plants. Combine the gametes again, now with only a on one side.') },
              { "text": q('Khoảng 150 hạt', 'About 150 seeds'), "feedback": q('Cây Aa có góp giao tử A. Con xem mỗi giao tử A ấy cho ra hạt màu gì.', 'The Aa plant does give A gametes. Check which colour each of them leads to.') }
            ],
            "explain": q('Dự kiến nửa vàng, nửa xanh. Một nửa của 200 là 100, còn số đếm thật có thể lệch ít nhiều.', 'Expect half yellow, half green. Half of 200 is 100; a real count may differ a little.')
          },
          {
            "id": "ratio", "type": "mcq", "kind": "explain",
            "prompt": q('Cho tự thụ phấn, cây mọc từ hạt xanh luôn cho toàn hạt xanh. Cây mọc từ hạt vàng thì không chắc cho toàn hạt vàng. Vì sao cây hạt xanh chắc chắn được như vậy?', 'When it pollinates itself, a plant from a green seed always gives only green seeds. A plant from a yellow seed may not give only yellow. Why is the green one so reliable?'),
            "options": [
              { "text": q('Hạt xanh chỉ có thể là aa', 'A green seed can only be aa'), "correct": true, "feedback": q('Chỉ cần có một A là hạt đã vàng, nên hạt xanh không giấu allele nào khác.', 'One A would already make the seed yellow, so a green seed hides no other allele.') },
              { "text": q('Hạt xanh chỉ mang một allele', 'A green seed has just one allele'), "feedback": q('Hạt nào cũng nhận một allele từ giao tử đực và một allele từ giao tử cái.', 'Every seed gets one allele from the male gamete and one from the female gamete.') },
              { "text": q('Allele a đẩy A ra khỏi hạt', 'Allele a pushes A out of the seed'), "feedback": q('Trong hạt Aa, hai allele vẫn cùng có mặt. Con nhớ lại hạt Aa màu gì.', 'In an Aa seed both alleles are still there. Remember what colour an Aa seed is.') }
            ],
            "explain": q('Cây aa chỉ có giao tử a nên đời con lại là aa. Hạt vàng thì có thể là AA hoặc Aa.', 'An aa plant has only a gametes, so its offspring are aa again. A yellow seed can be AA or Aa.')
          },
          {
            "id": "b9-men-whatif-parent-dominant", "type": "mcq", "kind": "what-if",
            "prompt": q('Phép lai Aa × Aa cho đời con có ba loại kiểu gene. Nếu đổi một cây thành AA như trong hình, tỉ lệ kiểu gene ở đời con là gì?', 'Aa × Aa gives offspring with three genotypes. If one plant is changed to AA, as in the picture, what is the offspring genotype ratio?'),
            "figure": { "svg": picParentAAQ, "alt": q('Bảng ghép giao tử của cây AA và cây Aa, bốn ô kết quả để dấu hỏi.', 'Gametes of an AA plant and an Aa plant around a square; the four boxes show question marks.') },
            "options": [
              { "text": q('1 AA : 1 Aa', '1 AA : 1 Aa'), "correct": true, "feedback": q('Hai ô nhận A từ cả hai bên, hai ô còn lại nhận a từ cây Aa.', 'Two boxes get A from both sides; the other two get a from the Aa plant.') },
              { "text": q('1 AA : 2 Aa : 1 aa', '1 AA : 2 Aa : 1 aa'), "feedback": q('Muốn có ô aa thì cả hai bên phải góp a. Con xem lại hai giao tử của cây AA.', 'An aa box needs a from both sides. Look again at the two gametes of the AA plant.') },
              { "text": q('100% AA', '100% AA'), "feedback": q('Cây Aa không chỉ góp A. Con ghép thử hàng có giao tử a xem.', 'The Aa plant does not give only A. Try filling in the row with gamete a.') }
            ],
            "explain": q('Bốn ô là AA, AA, Aa, Aa. Hạt nào cũng có A nên tất cả đều vàng, dù kiểu gene khác nhau.', 'The four boxes are AA, AA, Aa, Aa. Every seed has an A, so all are yellow although their genotypes differ.')
          }
        ]
      },
      "apply": {
        "intro": q('Con dùng điều vừa học để chọn cách làm trong hai tình huống sau.', 'Use what you have learned to decide what to do in these two situations.'),
        "questions": [
          {
            "id": "green", "type": "mcq", "kind": "real-world",
            "prompt": q('Các hạt vàng, hạt xanh trên thớt đều do cây Aa tự thụ phấn cho ra. Con muốn có giống đậu vụ nào tự thụ phấn cũng chỉ cho hạt vàng. Nên làm cách nào?', 'The loose yellow and green seeds on the board all come from self-pollinated Aa plants. You want a variety that gives only yellow seeds every season when it pollinates itself. What should you do?'),
            "options": [
              { "text": q('Gieo riêng từng hạt vàng, giữ cây chỉ cho hạt vàng', 'Sow yellow seeds separately, keep plants giving only yellow'), "correct": true, "feedback": q('Cây Aa sẽ tự lộ ra vì trong quả có hạt xanh. Mỗi cây nên đếm nhiều hạt cho chắc.', 'Aa plants give themselves away with green seeds in their pods. Count many seeds per plant to be sure.') },
              { "text": q('Bỏ hết hạt xanh, gieo chung tất cả các hạt vàng', 'Throw away the green seeds and sow all the yellow ones together'), "feedback": q('Trong đống hạt vàng này có cả hạt Aa. Vụ sau những cây ấy sẽ cho hạt màu gì?', 'Some of these yellow seeds are Aa. What colours will those plants give next season?') },
              { "text": q('Chọn những hạt vàng đậm nhất để gieo cho vụ sau', 'Choose the deepest yellow seeds and sow them for next season'), "feedback": q('A trội hoàn toàn nên một A hay hai A đều vàng như nhau. Nhìn màu không tách được.', 'A is completely dominant, so one A or two A look equally yellow. Colour cannot separate them.') }
            ],
            "explain": q('Mendel cũng làm như vậy. Đậu Hà Lan thường tự thụ phấn, nên giữ được cây AA thì các vụ sau vẫn cho hạt vàng.', 'Mendel did the same. Peas usually pollinate themselves, so once you have AA plants, later seasons stay yellow.')
          },
          {
            "id": "sample", "type": "mcq", "kind": "connect",
            "prompt": q('Con nhớ lại bài xác suất. An và Bình đều nói hạt của mình là từ phép lai Aa × Aa, và cả hai đều đếm được một nửa là hạt xanh. Kết quả của ai đáng nghi hơn?', 'Think back to probability. An and Binh both say their seeds come from Aa × Aa, and both find that half are green. Whose result is more suspicious?'),
            "figure": { "svg": figTwo, "alt": q('An đếm 8 hạt, 4 vàng và 4 xanh. Bình đếm 800 hạt, 400 vàng và 400 xanh.', 'An counts 8 seeds, 4 yellow and 4 green. Binh counts 800 seeds, 400 yellow and 400 green.') },
            "options": [
              { "text": q('Kết quả của Bình', 'Binh’s result'), "correct": true, "feedback": q('Với 800 hạt, chờ khoảng 200 hạt xanh. Lệch tới 200 hạt thì khó là do may rủi.', 'With 800 seeds you expect about 200 green ones. Being 200 off is hardly just chance.') },
              { "text": q('Kết quả của An', 'An’s result'), "feedback": q('An chờ 2 hạt xanh mà gặp 4. Con nhớ lại những cây đậu riêng lẻ của Mendel lệch thế nào.', 'An expected 2 green seeds and got 4. Remember how much Mendel’s single plants varied.') },
              { "text": q('Cả hai như nhau', 'Both the same'), "feedback": q('Tỉ lệ giống nhau nhưng số hạt khác nhau. Con so với tung đồng xu 4 lần và 400 lần, lần nào dễ ra toàn sấp?', 'The shares are equal but the numbers of seeds are not. When is all heads easier, in 4 coin tosses or in 400?') }
            ],
            "explain": q('Có lẽ hạt của Bình do phép lai Aa × aa mà ra. Còn 8 hạt của An thì quá ít để kết luận.', 'Binh’s seeds may well come from Aa × aa. An’s 8 seeds are too few to tell.')
          }
        ]
      },
      "review": {
        "cards": [
          {
            "id": "first",
            "front": {
              "vi": "AA lai aa cho đời con nào?",
              "en": "What offspring does AA crossed with aa give?"
            },
            "back": {
              "vi": "F₁ đều Aa. Nếu A trội hoàn toàn, mọi cây F₁ biểu hiện tính trạng trội.",
              "en": "All F₁ are Aa. If A is completely dominant, they all show the dominant trait."
            }
          },
          {
            "id": "sep",
            "front": {
              "vi": "Hai allele phân li khi nào?",
              "en": "When do the two alleles segregate?"
            },
            "back": {
              "vi": "Khi tạo giao tử, mỗi giao tử nhận một allele của cặp.",
              "en": "During gamete formation, each gamete gets one allele of the pair."
            }
          },
          {
            "id": "geno",
            "front": {
              "vi": "Aa × Aa cho tỉ lệ kiểu gene nào?",
              "en": "What genotype ratio comes from Aa × Aa?"
            },
            "back": {
              "vi": "Tỉ lệ dự kiến là 1 AA : 2 Aa : 1 aa.",
              "en": "The expected ratio is 1 AA : 2 Aa : 1 aa."
            }
          },
          {
            "id": "pheno",
            "front": {
              "vi": "Vì sao Aa × Aa cho tỉ lệ kiểu hình 3 : 1 khi A trội hoàn toàn?",
              "en": "Why does Aa × Aa give a 3 : 1 phenotype ratio when A is completely dominant?"
            },
            "back": {
              "vi": "AA và Aa biểu hiện kiểu hình trội. Chỉ aa biểu hiện kiểu hình lặn.",
              "en": "AA and Aa show the dominant phenotype. Only aa shows the recessive phenotype."
            }
          },
          {
            "id": "sample",
            "front": {
              "vi": "Tỉ lệ dự kiến có đúng cho từng nhóm bốn hạt không?",
              "en": "Does the expected ratio hold for each group of four seeds?"
            },
            "back": {
              "vi": "Số hạt xanh trong một nhóm nhỏ có thể khác dự kiến.",
              "en": "The number of green seeds in a small group may differ from the expectation."
            }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("b9-mendel", [
 {
  "q": "unknown-yellow",
  "img": "yellow-pea-seeds",
  "h": 225,
  "alt": {
   "vi": "Một nhúm hạt đậu Hà Lan tròn màu vàng đặt cạnh một quả đậu xanh tươi trên mặt bàn gỗ sạch.",
   "en": "A small pile of smooth round yellow garden pea seeds next to a fresh green pea pod on a wooden table."
  }
 },
 {
  "q": "green",
  "img": "yellow-and-green-peas",
  "h": 225,
  "alt": {
   "vi": "Một quả đậu Hà Lan tách vỏ đặt trên bàn gỗ, bên cạnh có cả những hạt đậu tròn màu vàng và hạt đậu tròn màu xanh.",
   "en": "A split open green pea pod on a wooden table beside a small mixed group of round yellow and green pea seeds."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
