/* Lesson b8-stick-insect (v1): A twig that walks: why does a stick insect sway in the wind?
 * Extension of Grade 8 Natural Science — Ecological factors and Communities.
 * Sources checked on 2026-12-31:
 *   - Bian, Elgar & Peters (2015), Behavioral Ecology — 17/21 sway in wind vs 0/21 without wind; swaying matches windblown plants; survival benefit needs further study [trích]:
 *     https://doi.org/10.1093/beheco/arv125
 *   - Suetsugu et al. (2018), Ecology [trích] (https://doi.org/10.1002/ecy.2230) & Kobe University release
 *     (https://www.kobe-u.ac.jp/en/news/article/2018_05_28_01/) — 5 to 20% of eggs pass intact through birds, 2 hatched.
 *   - Niekampf et al. (2026), Journal of Chemical Ecology — defensive irritating spray in many stick insects [trích]:
 *     https://pmc.ncbi.nlm.nih.gov/articles/PMC13534177/
 *   - Safety: American Academy of Ophthalmology (https://www.aao.org/eye-health/ask-ophthalmologist-q/if-i-suffer-injury-from-two-striped-walking-stick-),
 *     University of Florida IFAS (https://ask.ifas.ufl.edu/publication/IN590.pdf).
 *   - Videos (verified 2027-01-01): Cùng An Khám Phá Sự Sống (https://www.youtube.com/watch?v=L3BT5zOYq9w),
 *     Deep Look (https://www.youtube.com/watch?v=Nxs0Q7ktaKU).
 * All assumed scenario numbers (20 s, 20 insects, 60 eggs, 15%, 4 bushes, 20 brown/20 green sticks, 5 days) are marked giả sử / assumed.
 * All SVGs, questions and interactive cases were written from scratch for this lesson. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerLesson) return;

  var D = KL.widgets && KL.widgets['b8-stick-insect/lab'] && KL.widgets['b8-stick-insect/lab'].model.draw;
  var INK = '#0f172a', LINE = '#334155', GREY = '#64748b',
    GREEN = '#15803d', BLUE = '#1d4ed8', RED = '#dc2626';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (giây|phút|ngày|cành|con|trứng|câu|lượt|lần|tổ|que|%)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (s|sec|min|days|twigs|eggs|sentences|rounds|times|nests|sticks|%)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function opt(vi, en, fbVi, fbEn, right) {
    return { text: q(vi, en), correct: !!right, feedback: q(fbVi, fbEn) };
  }
  function wrap(w, h, inner) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '">' + inner + '</svg>';
  }
  function lab(x, y, vi, en, opts) {
    return KL.svg.t(x, y, nbVi(vi), nbEn(en), opts);
  }

  /* ---------- Lesson SVG figures (Rule 91: text >= 22 on 400px width, clean margins) ---------- */
  function figHook() {
    var s = D.rect(0, 0, 400, 256, '#ecfdf5', null, 0, 16);
    s += D.wind(36, 54);
    s += D.twig(70, 142, 260, { leaves: true });
    s += D.stickInsect(206, 118, { scale: 1.3, rot: -10 });
    s += lab(326, 86, '?', '?', { size: 36, weight: 800, fill: RED });
    s += lab(200, 220, 'Gió thổi, cành nhỏ cũng lắc?', 'Wind blows, twig sways?', { size: 22, weight: 700, fill: BLUE });
    return wrap(400, 256, s);
  }

  function figChainShape() {
    var s = D.rect(0, 0, 400, 256, '#ecfdf5', null, 0, 16);
    s += D.twig(52, 138, 296, { leaves: true });
    s += D.stickInsect(198, 118, { scale: 1.2, rot: -8 });
    s += D.bird(84, 68, 0.9);
    s += lab(200, 220, 'Thân mảnh giống cành cây', 'Slender twig-like body', { size: 22, weight: 700, fill: INK });
    return wrap(400, 256, s);
  }

  function figChainSway() {
    var s = D.rect(0, 0, 400, 256, '#ecfdf5', null, 0, 16);
    s += D.wind(34, 68);
    s += D.twig(76, 144, 268, { leaves: true });
    s += D.stickInsect(214, 116, { scale: 1.2, rot: -8, sway: true });
    s += lab(200, 220, 'Gặp gió, tự nhún chân lắc lư', 'In wind, rocks on its legs', { size: 22, weight: 700, fill: BLUE });
    return wrap(400, 256, s);
  }

  function figChainEggs() {
    var s = D.rect(0, 0, 400, 256, '#fefce8', null, 0, 16);
    s += D.twig(44, 82, 170, { leaves: true });
    s += D.stickInsect(132, 68, { scale: 0.9, rot: 4 });
    s += KL.svg.arrow(188, 92, 188, 136, GREY, 2.8);
    s += D.forestFloor(46, 146, 308, 42, true);
    s += lab(200, 222, 'Trứng nhỏ rơi xuống nền rừng', 'Tiny eggs drop to forest floor', { size: 22, weight: 700, fill: INK });
    return wrap(400, 256, s);
  }

  function figRealNum() {
    var s = D.rect(0, 0, 400, 208, '#f8fafc', null, 0, 16);
    s += lab(200, 34, 'Số liệu từ nghiên cứu thật', 'Real study measurements', { size: 22, weight: 800, fill: INK });
    s += D.rect(12, 62, 376, 58, '#dcfce7', '#16a34a', 2.2, 12);
    s += lab(200, 86, 'Gió: 17/21 lắc; lặng: 0/21', 'Wind: 17/21; calm: 0/21', { size: 22, weight: 700, fill: GREEN });
    s += D.rect(12, 132, 376, 58, '#dbeafe', '#2563eb', 2.2, 12);
    s += lab(200, 154, 'Qua chim: 5–20% nguyên', 'Via bird: 5–20% intact', { size: 22, weight: 700, fill: BLUE });
    return wrap(400, 208, s);
  }

  function figC1() {
    var s = D.rect(0, 0, 400, 256, '#ecfdf5', null, 0, 16);
    s += D.wind(28, 62);
    s += D.twig(74, 146, 260, { leaves: true });
    s += D.stickInsect(220, 120, { scale: 1.15, rot: 0 });
    s += D.bird(94, 80, 0.85);
    s += lab(324, 96, '?', '?', { size: 36, weight: 800, fill: RED });
    s += lab(200, 220, 'Bụi lắc, một con đứng yên?', 'Bush sways, one stays still?', { size: 22, weight: 700, fill: BLUE });
    return wrap(400, 256, s);
  }

  function figC2() {
    var s = D.rect(0, 0, 400, 256, '#f1f5f9', null, 0, 16);
    s += D.rect(16, 46, 156, 132, '#ecfdf5', LINE, 1.8, 10);
    s += D.wind(28, 62);
    s += D.twig(34, 142, 116, { leaves: false });
    s += D.stickInsect(94, 124, { scale: 0.82, rot: -6 });
    s += D.rect(228, 46, 156, 132, '#f8fafc', LINE, 1.8, 10);
    s += D.twig(246, 142, 116, { leaves: false });
    s += D.stickInsect(306, 124, { scale: 0.82, rot: 0 });
    s += lab(200, 122, '?', '?', { size: 32, weight: 800, fill: RED });
    s += lab(200, 220, 'Tự lắc hay bị cành kéo?', 'Self-sway or twig pull?', { size: 22, weight: 700, fill: BLUE });
    return wrap(400, 256, s);
  }

  function figP1() {
    var s = D.rect(0, 0, 400, 256, '#ecfdf5', null, 0, 16);
    s += D.wind(32, 62);
    s += D.twig(90, 138, 220, { leaves: true });
    s += D.stickInsect(204, 118, { scale: 1.0, rot: -8 });
    s += D.bird(314, 72, 0.85);
    s += lab(200, 220, 'Nhân tố nào cùng nhóm?', 'Which factor matches?', { size: 22, weight: 700, fill: BLUE });
    return wrap(400, 256, s);
  }

  function figP2() {
    var s = D.rect(0, 0, 400, 256, '#ecfdf5', null, 0, 16);
    s += D.twig(54, 142, 230, { leaves: true });
    s += D.stickInsect(166, 122, { scale: 1.05, rot: -8 });
    s += D.bird(296, 80, 0.95);
    s += lab(346, 126, '?', '?', { size: 36, weight: 800, fill: RED });
    s += lab(200, 220, 'Giống cành là an toàn hẳn?', 'Twig look means 100% safe?', { size: 22, weight: 700, fill: BLUE });
    return wrap(400, 256, s);
  }

  function figP3() {
    var s = D.rect(0, 0, 400, 256, '#f1f5f9', null, 0, 16);
    s += D.rect(20, 46, 162, 132, '#ecfdf5', LINE, 1.8, 10);
    s += D.twig(36, 132, 130, { leaves: true });
    s += D.stickInsect(102, 116, { scale: 0.72, rot: -8 });
    s += KL.svg.arrow(186, 112, 212, 112, LINE, 3.2);
    s += D.rect(218, 46, 162, 132, '#dcfce7', LINE, 1.8, 10);
    s += D.rect(220, 140, 158, 36, '#4ade80', null, 0, 6);
    s += lab(299, 116, '?', '?', { size: 36, weight: 800, fill: RED });
    s += lab(200, 220, 'Dọn bụi thành bãi cỏ thấp?', 'Bush cleared to short grass?', { size: 22, weight: 700, fill: BLUE });
    return wrap(400, 256, s);
  }

  function figP4() {
    var s = D.rect(0, 0, 400, 256, '#f8fafc', null, 0, 16);
    s += D.rect(12, 40, 376, 144, '#fefce8', LINE, 1.8, 12);
    s += D.bird(64, 92, 0.85);
    s += lab(232, 80, '60 trứng: 15% nguyên', '60 eggs: 15% intact', { size: 22, weight: 700, fill: INK });
    s += lab(232, 146, '1/3 nở -> ? trứng', '1/3 hatch -> ? eggs', { size: 22, weight: 800, fill: RED });
    s += lab(200, 222, 'Tính số trứng nở được', 'Find how many eggs hatch', { size: 22, weight: 700, fill: BLUE });
    return wrap(400, 256, s);
  }

  function figP5() {
    var s = D.rect(0, 0, 400, 224, '#f8fafc', null, 0, 16);
    s += lab(200, 34, 'Sắp xếp 5 chặng vòng đời', 'Order the 5 life stages', { size: 22, weight: 700, fill: INK });
    for (var i = 0; i < 5; i++) {
      var x = 18 + i * 74;
      s += D.rect(x, 68, 62, 68, '#ffffff', '#94a3b8', 2, 10);
      s += lab(x + 31, 112, String(i + 1), String(i + 1), { size: 26, weight: 800, fill: LINE });
      if (i < 4) s += KL.svg.arrow(x + 63, 102, x + 73, 102, GREY, 2.5);
    }
    s += lab(200, 184, 'Từ trứng tới trưởng thành', 'From egg to adult', { size: 22, weight: 700, fill: GREY });
    return wrap(400, 224, s);
  }

  function figP6() {
    var rows = [
      ['A', 90, 6],
      ['B', 20, 0],
      ['C', 80, 1],
      ['D', 50, 3]
    ];
    var s = D.rect(0, 0, 400, 296, '#f8fafc', null, 0, 16);
    s += lab(62, 26, 'Bụi', 'Bush', { size: 22, weight: 800, fill: INK });
    s += lab(186, 26, 'Lá non %', 'Fresh %', { size: 22, weight: 800, fill: INK });
    s += lab(322, 26, 'Tổ chim', 'Nests', { size: 22, weight: 800, fill: INK });
    s += D.path('M16,64 H384', '#94a3b8', 2);
    rows.forEach(function (r, idx) {
      var y = 74 + idx * 52;
      s += '<rect class="trow" data-bush="' + r[0] + '" data-leaf="' + r[1] + '" data-nest="' + r[2] + '" x="16" y="' + y + '" width="368" height="44" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1.6"/>';
      s += lab(62, y + 30, r[0], r[0], { size: 22, weight: 800, fill: INK });
      s += lab(186, y + 30, String(r[1]), String(r[1]), { size: 22, weight: 700, fill: LINE });
      s += lab(322, y + 30, String(r[2]), String(r[2]), { size: 22, weight: 700, fill: LINE });
    });
    return wrap(400, 296, s);
  }

  function figA1() {
    var s = D.rect(0, 0, 400, 268, '#f1f5f9', null, 0, 16);
    s += lab(103, 30, 'Hộp trái', 'Left box', { size: 22, weight: 700, fill: GREEN });
    s += lab(297, 30, 'Hộp phải?', 'Right box?', { size: 22, weight: 700, fill: RED });
    s += D.rect(22, 68, 162, 118, '#ecfdf5', '#94a3b8', 2.2, 10);
    s += D.rect(216, 68, 162, 118, '#fefce8', '#94a3b8', 2.2, 10);
    s += D.twig(40, 136, 124, { leaves: true });
    s += D.stickInsect(104, 118, { scale: 0.8, rot: -8 });
    s += D.twig(234, 136, 124, { leaves: true });
    s += D.stickInsect(298, 118, { scale: 0.8, rot: 4 });
    s += lab(200, 228, 'Kiểm tra loại lá ra sao?', 'How to test the leaves?', { size: 22, weight: 700, fill: INK });
    return wrap(400, 268, s);
  }

  function figA2() {
    var s = D.rect(0, 0, 400, 256, '#fef3c7', null, 0, 16);
    s += D.twig(42, 116, 316, { leaves: false });
    s += D.rect(96, 86, 56, 8, '#78350f', '#451a03', 1.4, 3);
    s += D.rect(236, 86, 56, 8, '#16a34a', '#14532d', 1.4, 3);
    s += lab(200, 152, '?', '?', { size: 36, weight: 800, fill: RED });
    s += lab(200, 220, 'So que nâu và xanh sao đều?', 'How to compare fairly?', { size: 22, weight: 700, fill: BLUE });
    return wrap(400, 256, s);
  }

  function figA3() {
    /* Neutral greyscale / slate diagram — no bright green/blue/purple/orange/red cue colors */
    var s = D.rect(0, 0, 400, 256, '#f1f5f9', null, 0, 16);
    s += D.rect(28, 48, 344, 134, '#e2e8f0', '#64748b', 2, 12);
    s += D.rect(236, 78, 96, 72, '#ffffff', '#475569', 2, 8);
    s += D.stickInsect(118, 116, { scale: 1.0, rot: -10, pale: true });
    s += lab(200, 124, '?', '?', { size: 36, weight: 800, fill: '#334155' });
    s += lab(200, 220, 'Em đòi bắt bỏ hộp nuôi?', 'Keep it in a box?', { size: 22, weight: 700, fill: '#0f172a' });
    return wrap(400, 256, s);
  }

  function figSummary() {
    var s = D.rect(0, 0, 400, 256, '#ecfdf5', null, 0, 16);
    s += D.wind(34, 62);
    s += D.twig(74, 144, 268, { leaves: true });
    s += D.stickInsect(214, 116, { scale: 1.2, rot: -8, sway: true });
    s += lab(200, 220, 'Giống cành và lắc theo gió', 'Twig-like and sways in wind', { size: 22, weight: 700, fill: GREEN });
    return wrap(400, 256, s);
  }

  /* ---------- Lesson object ---------- */
  KL.registerLesson({
    id: 'b8-stick-insect',
    version: 1,
    subject: 'biology',
    grade: 8,
    title: q('Cành cây biết đi: gió thổi sao bọ que lại lắc lư?', 'A twig that walks: why does a stick insect sway in the wind?'),
    summary: q('Mở rộng bài Nhân tố sinh thái: vì sao bọ que giống cành cây lại tự lắc lư khi gió thổi.',
      'Extension of Ecological factors and Communities: why a twig-like stick insect sways when wind blows.'),
    terms: [
      q('môi trường sống', 'habitat'),
      q('nhân tố sinh thái', 'ecological factor'),
      q('nhân tố hữu sinh', 'biotic factor'),
      q('nhân tố vô sinh', 'abiotic factor'),
      q('loài', 'species'),
      q('quần thể', 'population'),
      q('quần xã', 'community'),
      q('sinh vật tiêu thụ', 'consumer'),
      q('kẻ săn mồi', 'predator'),
      q('con mồi', 'prey'),
      q('thích nghi', 'adaptation'),
      q('giả thuyết', 'hypothesis')
    ],
    videos: [
      {
        kind: 'video',
        lang: 'vi',
        source: 'Cùng An Khám Phá Sự Sống',
        verified: '2027-01-01',
        title: q('Vòng đời của bọ que', 'The life cycle of a stick insect (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=L3BT5zOYq9w'
      },
      {
        kind: 'video',
        lang: 'en',
        source: 'Deep Look',
        verified: '2027-01-01',
        title: q('Bọ que giả cành cây ra sao (tiếng Anh)', 'Walking sticks stop, drop and clone to survive'),
        url: 'https://www.youtube.com/watch?v=Nxs0Q7ktaKU'
      }
    ],
    steps: {
      hook: {
        scenario: q('Con đi dạo trong vườn quốc gia với ba. Gió thổi làm lá và cành đung đưa. Ba chỉ một cành nâu nhỏ cũng đang đung đưa; tới lúc gió ngừng, cành đó nhấc chân bước đi: thì ra là một con bọ que!',
          'You walk through a national park with your dad. Wind sways the leaves and twigs. Dad points at one small brown twig swaying too; when the breeze stops, it lifts its legs and walks: a stick insect!'),
        figure: {
          svg: figHook(),
          alt: q('Bụi cây có gió thổi, một con bọ que màu nâu nhạt đậu trên cành nâu kèm dấu hỏi.',
            'Wind sweeping a bush where a light-brown stick insect perches on a brown twig with a question mark.')
        },
        prompt: q('Theo con, vì sao con bọ que lại đung đưa khi gió thổi?', 'Why do you think the stick insect sways when the wind blows?'),
        options: [
          { text: q('Nó tự nhún chân lắc thân theo nhịp gần giống cành cây trong gió', 'It rocks on its legs in a rhythm close to twigs in the wind') },
          { text: q('Nó là một nhánh cây nhỏ hoá thành côn trùng khi gặp gió lớn', 'It is a small twig that turns into an insect in strong wind') },
          { text: q('Chân nó không bám được cành nên gió nhẹ thổi là thân bị đẩy nghiêng', 'Its legs cannot grip the twig, so light wind pushes it sideways') }
        ],
        reveal: q('Bọ que là côn trùng ăn lá có thân dài mảnh giống cành cây. Khi gặp gió, nhiều con tự nhún chân lắc thân theo nhịp gần giống cành lá đung đưa.',
          'Stick insects are leaf-eating insects with slender twig-like bodies. When wind blows, many rock on their legs at a rhythm close to swaying twigs.')
      },
      explore: {
        intro: q('Trước khi đọc giải thích, con thử hai trò ngắn với tình huống giả sử về bọ que trên bụi cây. Hãy đoán trước khi xem kết quả.',
          'Before reading the explanation, try two short games using assumed bush scenes. Predict before seeing each result.'),
        widget: 'b8-stick-insect/lab',
        tasks: [
          {
            id: 'b8bq-t1', auto: true,
            text: q('Đoán đúng ngay lần đầu ở 4 câu trong trò "Chim tìm lâu hơn hay mau hơn?".',
              'Guess right on the first try in 4 cases of "Does the bird spot it sooner or later?".')
          },
          {
            id: 'b8bq-t2', auto: true,
            text: q('Đoán đúng ngay lần đầu ở 4 câu trong trò "Dấu này nói gì?".',
              'Guess right on the first try in 4 cases of "What does this clue tell?".')
          }
        ]
      },
      why: {
        blocks: [
          {
            type: 'text',
            text: q('Bọ que là loài côn trùng ăn lá có thân mảnh màu nâu hoặc xanh rất giống cành nhỏ. Nhiều kẻ săn mồi như chim săn bằng mắt, nên dáng giống cành giúp con mồi khó bị nhận ra hơn.',
              'Stick insects are leaf-eating insects with slender brown or green bodies shaped like twigs. Many predators like birds hunt by sight, so looking like a twig makes them harder to spot.')
          },
          {
            type: 'chain',
            items: [
              {
                svg: figChainShape(),
                alt: q('Con bọ que màu nâu mảnh nằm lẫn trên cành cây khi chim nhỏ bay phía trên.', 'A slender brown stick insect blends on a twig while a small bird looks on.'),
                text: q('Thân mảnh màu nâu hoặc xanh giúp bọ que lẫn vào cành trong bụi cây.', 'A slender brown or green body blends with twigs in the bush.')
              },
              {
                svg: figChainSway(),
                alt: q('Ba nét gió xanh thổi qua cành cây, con bọ que nhún chân lắc với hai mũi tên cong.', 'Light-blue wind sweeps the twig as the stick insect rocks with curved arrows.'),
                text: q('Khi gió thổi, cành lá đung đưa và nhiều con bọ que cũng tự nhún chân lắc lư.', 'When wind blows, twigs sway and many stick insects rock on their legs.')
              },
              {
                svg: figChainEggs(),
                alt: q('Bọ que thả những hạt trứng nâu nhỏ rơi xuống nền rừng có lá khô.', 'A stick insect drops tiny brown eggs down onto the leaf-covered forest floor.'),
                text: q('Một số trứng đi qua bụng chim vẫn còn nguyên; các nhà khoa học nghĩ chúng có thể nhờ thế đi xa.', 'Some eggs pass intact through birds; scientists think this may help them disperse.')
              }
            ]
          },
          {
            type: 'figure',
            svg: figRealNum(),
            alt: q('Hai số liệu thật: có gió 17/21 con lắc lư so với 0/21 lúc không gió; 5 tới 20% trứng qua bụng chim còn nguyên.',
              'Two real study numbers: 17/21 sway in wind vs 0/21 in calm air; 5 to 20% of eggs pass intact through birds.')
          },
          {
            type: 'text',
            text: q('Nhóm nghiên cứu ở Úc (2015): có gió thì 17 trong 21 con bọ que lắc lư, lặng gió thì 0 trong 21 con. Lắc lư có giúp tránh bị ăn không thì mới là giả thuyết.', 'An Australian team (2015): with wind, 17 of 21 stick insects swayed; in still air, 0 of 21. Whether swaying helps them avoid being eaten is still a hypothesis.')
          },
          {
            type: 'text',
            text: q('Một nghiên cứu ở Nhật (2018) cho chim ăn trứng bọ que trộn trong thức ăn thấy khoảng 5 tới 20% số trứng đi ra vẫn còn nguyên và có trứng đã nở.',
              'A Japanese study (2018) fed birds stick insect eggs mixed with food and found about 5 to 20% passed out intact, with some later hatching.')
          },
          {
            type: 'callout',
            kind: 'myth',
            title: q('Hiểu lầm 1: Bọ que là cành cây hoá thành', 'Myth 1: A twig turns into a bug'),
            text: q('Không phải. Bọ que là động vật thuộc nhóm côn trùng, nở ra từ trứng và ăn lá cây để lớn lên.',
              'No. A stick insect is an insect that hatches from an egg and eats leaves to grow.')
          },
          {
            type: 'callout',
            kind: 'myth',
            title: q('Hiểu lầm 2: Gió thổi mạnh nên xô nó lắc', 'Myth 2: Wind simply pushes it'),
            text: q('Không phải. Thử nghiệm cho thấy khi gặp gió, bọ que tự nhún chân làm thân lắc lư chứ không chỉ bị gió xô.',
              'No. Experiments show stick insects actively rock on their legs in wind rather than just being blown.')
          },
          {
            type: 'callout',
            kind: 'warning',
            title: q('Giữ an toàn khi gặp bọ que', 'Stay safe around stick insects'),
            text: q('Chỉ nhìn, không bắt, không thò tay vô bụi rậm: vài loài tiết chất cay. Dính mắt: rửa nước sạch 15 phút, báo người lớn đưa đi khám.',
              'Only look, never catch or reach into dense bushes: some spray irritating fluid. Eye contact: rinse with clean water 15 min, tell an adult.')
          },
          {
            type: 'check',
            question: {
              id: 'b8bq-c1',
              type: 'mcq',
              kind: 'explain',
              figure: {
                svg: figC1(),
                alt: q('Gió thổi qua bụi cây, một con bọ que đứng yên trên cành trước mắt con chim nhỏ kèm dấu hỏi.',
                  'Wind blows over a bush while one stick insect stays still on a twig in front of a bird with a question mark.')
              },
              prompt: q('Giả sử gió thổi cả bụi cây đung đưa, riêng một con bọ que bị lạnh cứng nên đứng yên. Con chim đậu gần đó chú ý tới nó trước tiên. Vì sao?',
                'Assume wind sways the whole bush, yet one chilled stick insect stays completely still. A nearby bird notices it first. Why?'),
              options: [
                opt('Vì đứng yên thì nắng chiếu mãi một chỗ nên màu nâu trên thân nó sáng hơn hẳn màu cành', 'Because sunlight stays on one spot of a still body, so its brown looks much brighter than the twigs',
                  'Cành nâu đứng yên dưới nắng có đổi màu không? Vậy điều gì khác giữa nó và đám cành?', 'Does a still brown twig change colour in the sun? So what differs between it and the twigs?'),
                opt('Vì mọi cành quanh nó đều đung đưa, nên vật đứng yên khác hẳn và dễ bị chú ý',
                  'Because every twig around it sways, so the still object stands out to the bird',
                  'Giữa nền cành lá đang chuyển động đồng loạt, thứ duy nhất đứng im lại tách biệt hẳn trong tầm mắt chim.',
                  'Against twigs all moving together, the one motionless shape breaks the pattern and draws the eye.', true),
                opt('Vì con bị lạnh cứng thì nặng hơn nên làm cành oằn xuống', 'Because a chilled insect is heavier and bends the twig down',
                  'Lạnh có làm một con vật nặng thêm không? Con thử so sự chuyển động.', 'Does cold make an animal heavier? Try comparing the movement instead.'),
                opt('Vì mắt chim chỉ thấy được những vật nhỏ đứng yên, không thấy vật đang động', 'Because bird eyes can only see small objects that stay still, not moving ones',
                  'Chim vẫn bắt được côn trùng đang bay: vậy nó có thấy vật động không?', 'Birds catch flying insects: so can they see moving things?')
              ],
              explain: q('Khi cả bụi cây đang đung đưa trong gió, một vật đứng yên lại trái ngược với chuyển động xung quanh nên rất dễ lọt vào mắt chim.',
                'When the whole bush sways in the wind, one motionless shape contrasts with everything around it and catches the bird’s eye.')
            }
          },
          {
            type: 'check',
            question: {
              id: 'b8bq-c2',
              type: 'mcq',
              kind: 'real-world',
              figure: {
                svg: figC2(),
                alt: q('Hai khung thử nghiệm đặt cạnh nhau: bên trái có gió thổi qua cành có bọ que, bên phải không gió kèm dấu hỏi.',
                  'Two test frames side by side: wind over a twig with a stick insect on the left, calm air on the right, with a question mark.')
              },
              prompt: q('Giả sử nhóm nghiên cứu muốn biết bọ que tự lắc hay chỉ bị cành lay kéo theo. Cách thử nào chắc nhất?',
                'Assume researchers want to know whether stick insects rock on their own or are just pulled by a shaking twig. Which test is clearest?'),
              options: [
                opt('Cột chặt cành khỏi lay; cùng 20 con, thử lúc quạt nhẹ và tắt quạt rồi đếm số lần lắc',
                  'Tie the twig still; test the same 20 insects with a gentle fan on and off and count sways',
                  'Cố định cành loại bỏ lực kéo từ cành, còn so có quạt với tắt quạt trên cùng 20 con tách riêng phản ứng với gió.',
                  'Fixing the twig removes twig pull, and comparing fan on vs off on the same 20 insects isolates the wind response.', true),
                opt('Để bọ que đậu trên cành mềm lay tự do trong gió rồi đếm số lần thân nó lắc',
                  'Leave stick insects on a loose swaying twig in the breeze and count how often they sway',
                  'Nếu cành vẫn lay tự do thì làm sao phân biệt được bọ que tự nhún hay bị cành lắc kéo theo?',
                  'If the twig itself keeps swaying, how can you tell self-rocking from twig motion?'),
                opt('Cột chặt cành rồi chỉ thử 20 con lúc bật quạt nhẹ mà không thử lúc tắt quạt',
                  'Tie the twig still and test 20 insects only with the gentle fan on, skipping fan off',
                  'Không có lượt tắt quạt để đối chứng thì sao biết chúng không lắc ngay cả khi trời lặng?',
                  'Without a fan-off check, how do you know they do not rock in calm air too?'),
                opt('Thử 1 con bọ que lúc bật quạt trên cành ngắn và 1 con khác lúc tắt quạt trên cành dài',
                  'Test 1 insect with the fan on a short twig and 1 different insect with the fan off on a long twig',
                  'Mỗi bên chỉ có 1 con và lại đổi cả độ dài cành thì kết quả có đủ tin cậy không?',
                  'With only 1 insect per side and different twigs, can you trust the comparison?')
              ],
              explain: q('Phải cột chặt cành để loại khả năng bị cành kéo lay, rồi thử cùng 20 con ở hai điều kiện có quạt nhẹ và tắt quạt để đối chứng.',
                'Tie the twig still to rule out passive shaking, then compare the same 20 insects with a gentle fan on versus off.')
            }
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'b8bq-p1',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: figP1(),
              alt: q('Bụi cây có gió thổi, lá xanh, con bọ que và con chim nhỏ kèm dấu hỏi về nhân tố cùng nhóm.',
                'A bush with wind, green leaves, a stick insect, and a small bird with a question mark on the matching factor.')
            },
            prompt: q('Giả sử xét môi trường sống của bọ que, con chim ăn nó là nhân tố hữu sinh. Yếu tố nào sau đây cũng là nhân tố hữu sinh?',
              'Assume in a stick insect’s habitat the bird that eats it is a biotic factor. Which of the following is also a biotic factor?'),
            options: [
              opt('Cơn gió nhẹ thổi qua tán bụi làm cành lá đung đưa',
                'The gentle breeze blowing through the bush and swaying twigs',
                'Gió có phải là sinh vật không?', 'Is wind a living thing?'),
              opt('Độ ẩm của lớp đất và lá mục nằm dưới nền rừng',
                'The moisture of the soil and leaf litter on the forest floor',
                'Độ ẩm có ăn, thở, lớn lên không?', 'Does moisture eat, breathe or grow?'),
              opt('Cây bụi có những chiếc lá non mà con bọ que thường ăn',
                'The leafy bush whose fresh leaves the stick insect feeds on',
                'Cây bụi là sinh vật sống trong quần xã, cùng nhóm nhân tố hữu sinh với con chim.',
                'The leafy bush is a living organism in the community, biotic just like the bird.', true),
              opt('Ánh trăng chiếu xuống tán cây rừng vào những đêm trời quang',
                'Moonlight shining down onto the forest canopy on clear nights',
                'Ánh trăng là vật sống hay không sống?', 'Is moonlight living or non-living?')
            ],
            explain: q('Nhân tố hữu sinh là các sinh vật sống tác động tới bọ que như cây có lá nó ăn và chim săn nó; gió, độ ẩm và ánh trăng là nhân tố vô sinh.',
              'Biotic factors are living organisms such as its food plant and bird predators; wind, moisture, and moonlight are abiotic.')
          },
          {
            id: 'b8bq-p2',
            type: 'mcq',
            kind: 'find-error',
            figure: {
              svg: figP2(),
              alt: q('Con bọ que đậu trên cành nâu trong khi con chim nhỏ nhìn về phía nó kèm dấu hỏi.',
                'A stick insect perched on a brown twig while a small bird looks toward it with a question mark.')
            },
            prompt: q('Giả sử bạn Phúc nói: "Bọ que giống cành cây như vậy thì không con vật nào ăn được nó." Câu nói của Phúc sai ở đâu?',
              'Assume Phuc says: "Because stick insects look so much like twigs, no animal can ever eat them." What is wrong with Phuc’s claim?'),
            options: [
              opt('Sai vì bọ que an toàn là nhờ tiết chất cay, còn dáng giống cành thì chẳng giúp được gì', 'Wrong because stick insects are safe only thanks to a stinging spray, and the twig look does not help at all',
                'Trong phần giảng, dáng giống cành có giúp gì cho bọ que không?', 'In the lesson, does the twig look help the stick insect in any way?'),
              opt('Sai vì ban đêm chim mới nhìn rõ, còn ban ngày thì không thấy bọ que', 'Wrong because birds see well only at night and miss stick insects by day',
                'Đa số chim con thấy quanh nhà đi kiếm ăn lúc nào?', 'When do most birds around your home look for food?'),
              opt('Sai vì chỉ bọ que con mới giống cành, con trưởng thành thì không', 'Wrong because only young stick insects look like twigs, not adults',
                'Con bọ que trong hình giảng là con trưởng thành: nó trông giống gì?', 'The stick insect in the lesson picture is an adult: what does it look like?'),
              opt('Sai vì giống cành chỉ làm nó khó bị thấy hơn; chim và nhiều con khác vẫn tìm ra ăn',
                'Wrong because twig camouflage only makes it harder to spot; birds and other animals still eat it',
                'Thích nghi ngụy trang chỉ giảm nguy cơ bị phát hiện chứ không bảo vệ hoàn toàn trước mọi kẻ săn mồi.',
                'Camouflage lowers the chance of being noticed but never prevents all predators from finding and eating it.', true)
            ],
            explain: q('Dáng giống cành cây chỉ giúp bọ que khó bị nhận ra hơn chứ không bất khả xâm phạm: chim và nhiều kẻ săn mồi khác vẫn tìm thấy và ăn nó.',
              'Looking like a twig only makes a stick insect harder to spot; birds and other predators still find and eat them.')
          },
          {
            id: 'b8bq-p3',
            type: 'mcq',
            kind: 'what-if',
            figure: {
              svg: figP3(),
              alt: q('Bên trái là bụi cây rậm có cành lá và bọ que nâu; mũi tên chỉ sang bên phải là bãi cỏ thấp xanh mướt có dấu hỏi.',
                'Left: dense bush with twigs and a brown stick insect; arrow right to short green grass with a question mark.')
            },
            prompt: q('Giả sử bụi cây rậm bị dọn sạch, chỉ còn bãi cỏ thấp xanh mướt. Số bọ que nâu ở đó sau một mùa dễ thay đổi ra sao và vì sao?',
              'Assume a dense bush is cleared, leaving only short bright green grass. How will brown stick insect numbers likely change after one season, and why?'),
            options: [
              opt('Dễ tăng mạnh vì bãi cỏ thoáng gió, chúng lắc lư được cả ngày nên chim không thấy', 'Likely surges because open grass is breezy, so they can sway all day and birds miss them',
                'Con nâu đứng giữa cỏ xanh thấp thì lẫn vào đâu, và ăn lá gì?', 'On short green grass, what would a brown insect blend into, and which leaves would it eat?'),
              opt('Dễ ít đi, vì chúng mất nguồn lá ăn và mất chỗ lẫn mình nên dễ bị thấy',
                'Likely drops, as they lose food leaves and twig cover so predators spot them easily',
                'Mất bụi cây đồng nghĩa mất cả thức ăn lẫn nơi ngụy trang phù hợp với màu nâu của thân.',
                'Clearing the bush removes both their food leaves and brown twig cover, leaving them exposed.', true),
              opt('Giữ nguyên vì bọ que nâu nhịn ăn được rất lâu', 'Stays the same because brown stick insects can go very long without food',
                'Cả một mùa không có lá ăn thì số con có giữ nguyên được không?', 'With no leaves for a whole season, could the numbers stay the same?'),
              opt('Dễ tăng gấp đôi vì chim cần có bụi cây để đậu nên không tìm mồi trên bãi cỏ', 'Likely doubles because birds need bushes to perch on and never hunt over grass',
                'Con đã thấy chim sẻ, chim sáo kiếm ăn trên cỏ chưa?', 'Have you seen sparrows or mynas feeding on grass?')
            ],
            explain: q('Khi bụi cây bị dọn sạch thành bãi cỏ thấp xanh mướt, quần thể bọ que nâu mất cả lá ăn lẫn chỗ lẫn mình cùng màu nên dễ giảm mạnh.',
              'Clearing the bush into short green grass strips brown stick insects of both food leaves and matching cover, so numbers likely fall.')
          },
          {
            id: 'b8bq-p4',
            type: 'numeric',
            kind: 'compute',
            figure: {
              svg: figP4(),
              alt: q('Khung minh họa con chim, 60 trứng bọ que, 15% còn nguyên, một phần ba số đó nở kèm dấu hỏi.',
                'Diagram with a bird, 60 stick insect eggs, 15% intact, and one third hatching with a question mark.')
            },
            prompt: q('Giả sử một con chim ăn phải 60 trứng bọ que; 15% số trứng đi ra còn nguyên, và 1/3 số trứng còn nguyên nở được. Có bao nhiêu trứng nở?',
              'Assume a bird swallows 60 stick insect eggs; 15% pass out intact, and 1/3 of those intact eggs hatch. How many eggs hatch?'),
            answer: 3,
            tolerance: 0,
            unit: q('trứng', 'eggs'),
            hint: q('Trứng nào mới có cơ hội nở: cả 60 trứng hay chỉ những trứng còn nguyên?', 'Which eggs have a chance to hatch: all 60 or only the intact ones?'),
            wrongFeedback: q('15% của 60 là mấy trứng? Trong số đó, 1/3 là mấy trứng?', 'How many eggs is 15% of 60? And how many is 1/3 of those?'),
            commonErrors: [
              {
                value: 9,
                feedback: q('Con số này là trứng còn nguyên hay trứng nở được?', 'Is this the number of intact eggs or of hatched eggs?')
              },
              {
                value: 20,
                feedback: q('Có phải cả 60 trứng đều còn nguyên không?', 'Are all 60 eggs still intact?')
              },
              {
                value: 51,
                feedback: q('Đây là số trứng vỡ hay số trứng còn nguyên?', 'Is this the broken eggs or the intact eggs?')
              }
            ],
            explain: q('Số trứng đi ra còn nguyên là 60 × 15% = 9 trứng; trong đó 1/3 nở được nên có 9 : 3 = 3 trứng nở.',
              'Intact eggs passed out: 60 × 15% = 9 eggs; 1/3 of those hatch, giving 9 ÷ 3 = 3 eggs.')
          },
          {
            id: 'b8bq-p5',
            type: 'order',
            kind: 'explain',
            figure: {
              svg: figP5(),
              alt: q('Năm khung trống đánh số 1 đến 5 nối bằng mũi tên xám cho năm chặng vòng đời bọ que.',
                'Five numbered grey-bordered boxes 1 to 5 linked by arrows for the five life stages.')
            },
            prompt: q('Sắp xếp 5 chặng vòng đời của bọ que theo đúng thứ tự thời gian:',
              'Put the 5 stages of a stick insect’s life cycle in chronological order:'),
            items: [
              { text: q('Con cái thả trứng xuống nền rừng', 'The female drops eggs onto the forest floor') },
              { text: q('Trứng nằm giữa lớp lá mục', 'The eggs rest among the decaying leaf litter') },
              { text: q('Con non chui ra khỏi vỏ trứng', 'A young nymph hatches out of the eggshell') },
              { text: q('Con non leo lên cây ăn lá', 'The young nymph climbs up a plant to eat leaves') },
              { text: q('Nó lột xác nhiều lần rồi thành con trưởng thành', 'It molts several times and becomes an adult') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            explain: q('Vòng đời đi từ lúc con cái thả trứng xuống nền rừng → trứng nằm trong lá mục → con non nở → leo lên cây ăn lá → lột xác nhiều lần thành trưởng thành.',
              'The cycle runs from egg dropping → resting in leaf litter → hatching → climbing to eat leaves → molting into an adult.')
          },
          {
            id: 'b8bq-p6',
            type: 'mcq',
            kind: 'real-world',
            figure: {
              svg: figP6(),
              alt: q('Bảng 4 bụi cây A, B, C, D với phần trăm lá non còn tươi (90, 20, 80, 50) và số tổ chim ở gần (6, 0, 1, 3).',
                'Table of 4 bushes A, B, C, D showing fresh leaves % (90, 20, 80, 50) and nearby bird nests (6, 0, 1, 3).')
            },
            prompt: q('Giả sử bảng 4 bụi cây có lá non 20 tới 90%, 0 tới 6 tổ chim. Nhóm bảo tồn cần bụi có ít nhất 70% lá non và không quá 1 tổ chim để thả bọ que. Nên chọn bụi nào?',
              'Assume the 4-bush table spans 20 to 90% fresh leaves and 0 to 6 bird nests. Conservation staff need at least 70% fresh leaves and at most 1 nest. Which bush fits?'),
            options: [
              opt('Bụi A, nhiều lá non nhất: 90% lá non, 6 tổ chim', 'Bush A, the leafiest: 90% fresh leaves, 6 bird nests',
                'Bụi A nhiều lá non, còn số tổ chim thì có đạt không?', 'Bush A has many fresh leaves, but does its nest count pass?'),
              opt('Bụi B, vắng chim: 20% lá non, 0 tổ chim', 'Bush B, no birds: 20% fresh leaves, 0 bird nests',
                'Bụi B không có tổ chim, còn lá non thì có đạt không?', 'Bush B has no nests, but do its fresh leaves pass?'),
              opt('Bụi C, có 80% lá non và 1 tổ chim', 'Bush C, with 80% fresh leaves and 1 bird nest',
                'Bụi C đạt cả hai mức: 80% lá non (từ 70% trở lên) và 1 tổ chim (không quá 1).',
                'Bush C meets both targets: 80% fresh leaves (at least 70%) and 1 nest (at most 1).', true),
              opt('Bụi D, vừa vừa: 50% lá, 3 tổ chim', 'Bush D, middling: 50% leaves, 3 nests',
                'Con so từng số của bụi D với hai mức yêu cầu: có số nào đạt không?', 'Compare each number for bush D with the two limits: does either pass?')
            ],
            explain: q('Chỉ có bụi C đạt cả hai: 80% lá non (cần ít nhất 70%) và 1 tổ chim (không quá 1).', 'Only bush C passes both: 80% fresh leaves (at least 70% needed) and 1 bird nest (at most 1).')
          }
        ]
      },
      apply: {
        intro: q('Bây giờ vận dụng cách thử công bằng và nguyên tắc an toàn vào ba tình huống giả sử về bọ que.',
          'Now apply fair testing and safety rules to three assumed situations about stick insects.'),
        questions: [
          {
            id: 'b8bq-a1',
            type: 'mcq',
            kind: 'real-world',
            figure: {
              svg: figA1(),
              alt: q('Hai hộp nuôi bọ que giống nhau: hộp trái ăn khoẻ, hộp phải đổi loại lá khác kèm dấu hỏi.',
                'Two identical stick-insect enclosures: left feeding well, right switched to another leaf kind with a question mark.')
            },
            prompt: q('Giả sử vườn thú có hai hộp nuôi bọ que giống nhau; hộp phải từ hôm đổi sang loại lá khác thì gần như bỏ ăn. Nghi điều gì và kiểm thế nào cho chắc?',
              'Assume a zoo has two identical stick-insect boxes; since switching to a different leaf type, the right box barely eats. What to suspect and how to test cleanly?'),
            options: [
              opt('Nghi lá mới không hợp; đặt lá cũ và lá mới cùng cân nặng cạnh nhau trong cả hai hộp, cân phần ăn trong 5 ngày',
                'Suspect the new leaf does not suit them; place equal weights of both leaves in both boxes for 5 days',
                'Đặt cả hai loại lá cùng cân nặng trong hai hộp giúp xem trực tiếp bọ que chọn ăn loại nào nhiều hơn.',
                'Offering equal weights of both leaves in both boxes directly shows which leaf type they eat more.', true),
              opt('Nghi hộp phải thiếu nắng; đem riêng hộp phải ra chỗ nhiều nắng hơn rồi coi trong 5 ngày nó ăn lại không', 'Suspect the right box lacks sun; move only that box to a sunnier spot and see over 5 days whether they eat again',
                'Hộp phải bỏ ăn từ hôm đổi thứ gì? Cách này có thử đúng thứ đó không?', 'What was changed on the day they stopped eating? Does this test that thing?'),
              opt('Nghi bọ que hộp phải sắp lột xác; cứ giữ lá mới, chờ thêm 5 ngày rồi kết luận', 'Suspect they are about to moult; keep the new leaf, wait 5 more days and then conclude',
                'Chỉ chờ mà không so với lá cũ thì làm sao biết lá mới có hợp không?', 'If you only wait and never compare with the old leaf, how do you know whether the new leaf suits them?'),
              opt('Nghi hộp phải chật hơn; đổi sang hộp to gấp đôi cùng lúc thay thêm một loại lá thứ ba chưa thử',
                'Suspect the right box is cramped; move them to a double-sized box while adding a third untested leaf',
                'Đổi cả hộp lẫn lá cùng lúc thì biết bỏ ăn là do đâu?', 'If box and leaf both change, how do you know why they stopped eating?')
            ],
            explain: q('Để kiểm tra nghi ngờ loại lá mới không hợp, hãy đặt lá cũ và lá mới cùng cân nặng cạnh nhau trong cả hai hộp rồi cân lượng ăn trong 5 ngày.',
              'To test whether the new leaf is unsuitable, offer equal weights of old and new leaves side by side in both boxes and weigh how much is eaten over 5 days.')
          },
          {
            id: 'b8bq-a2',
            type: 'mcq',
            kind: 'real-world',
            figure: {
              svg: figA2(),
              alt: q('Bụi cành khô màu nâu có que gỗ nâu và que gỗ xanh cùng cỡ đặt lẫn với dấu hỏi.',
                'Dry brown twigs with equal-sized brown and green wooden sticks and a question mark.')
            },
            prompt: q('Giả sử nhóm con muốn biết que gỗ màu nâu hay xanh khó tìm hơn trong bụi cành khô. Cách thử nào công bằng nhất?',
              'Assume your group wants to test whether brown or green wooden sticks are harder to find in dry twigs. Which plan is fairest?'),
            options: [
              opt('Giấu 20 que nâu dài 5 cm và 20 que xanh dài 15 cm, rồi cho một bạn tìm tới khi chán thì dừng',
                'Hide 20 brown sticks 5 cm long and 20 green sticks 15 cm long, letting one friend search until bored',
                'Hai màu khác hẳn kích cỡ và không giới hạn thời gian thì kết quả có công bằng không?',
                'Different stick lengths and no set time limit skew the count; what should stay equal?'),
              opt('Giấu 20 que nâu trong bụi khô tối, còn 20 que xanh đặt ngoài bãi cỏ sáng rồi so số tìm được',
                'Hide 20 brown sticks in dark dry twigs and 20 green sticks on bright grass, then compare counts',
                'Nếu que xanh bị tìm ra mau hơn thì do màu que hay do bãi cỏ sáng?', 'If green sticks are found faster, is it their colour or the bright grass?'),
              opt('Chính bạn vừa giấu que tự đi tìm lại ngay trong 2 phút, làm đúng 1 lượt rồi kết luận luôn',
                'Have the same person who hid the sticks search for 2 min in just 1 round and conclude',
                'Người tự giấu que thì có phải đang thật sự đi tìm không?', 'Is the person who hid the sticks really searching for them?'),
              opt('20 que nâu và 20 que xanh cùng cỡ do người khác giấu lẫn, mỗi bạn tìm đúng 2 phút, đổi người 5 lượt',
                '20 brown and 20 green equal-sized sticks hidden mixed by someone else, 2 min per search, 5 searchers',
                'Giữ cùng số lượng, cùng cỡ, cùng bụi, cùng 2 phút và lặp 5 lượt người tìm khác nhau giúp so công bằng.',
                'Matching counts, size, bush, and 2 min across 5 different searchers makes the colour comparison fair.', true)
            ],
            explain: q('Phải giữ bằng nhau số que (20 mỗi màu), kích cỡ, cùng bụi khô, nhờ người khác giấu lẫn lộn, tìm đúng 2 phút và lặp 5 lượt đổi người.',
              'Match stick counts (20 each), size, and bush, have someone else hide them mixed, time 2 min per search, and repeat across 5 searchers.')
          },
          {
            id: 'b8bq-a3',
            type: 'open',
            kind: 'explain',
            figure: {
              svg: figA3(),
              alt: q('Hình xám trung tính gồm con bọ que, chiếc hộp trống và dấu hỏi khi em nhỏ đòi bắt đem về nhà nuôi.',
                'Neutral grey diagram showing a stick insect, an empty box, and a question mark as a child asks to catch it.')
            },
            prompt: q('Em nhỏ thấy con bọ que trên bụi cây nên đòi bắt bỏ vô hộp đem về nhà nuôi. Con sẽ trả lời em thế nào?',
              'A younger child spots a stick insect on a bush and asks to catch it in a box to keep at home. What do you say?'),
            points: [
              q('Khuyên để nó ở lại vì nó cần đúng loại lá và môi trường sống tự nhiên',
                'Leave it there because it needs the right host leaves and natural habitat'),
              q('Nhắc vài loài bọ que tiết chất làm cay mắt khi bị chạm hoặc bắt',
                'Warn that some stick insects spray a fluid that stings eyes when handled'),
              q('Gợi ý cách an toàn: đứng nhìn hoặc chụp tấm hình rồi về nhà coi',
                'Suggest a safe alternative: just watch or take a photo to view at home')
            ],
            model: q('Mình để bạn bọ que ở lại bụi cây nhé, vì nó cần đúng loại lá và chỗ sống ngoài vườn; đem về hộp dễ làm nó chết đói. Vài loài còn tiết chất làm cay mắt nếu bị đụng vô. Tụi mình đứng xa chụp tấm hình rồi về nhà coi lại cho an toàn.',
              'Let us leave the stick insect on the bush, because it needs the right leaves and habitat and could starve in a box. Some species also spray fluid that stings eyes if touched. Let us take a photo from a safe distance to look at back home.'),
            explain: q('Lời khuyên tốt cần đủ ba ý: để bọ que ở lại đúng môi trường và loại lá của nó, nhắc nguy cơ vài loài tiết chất cay mắt khi bị bắt, và gợi ý chụp hình hay quan sát từ xa.',
              'A complete safe answer covers all three points: leave it in its habitat with its host leaves, note that some spray eye-stinging fluid, and suggest taking a photo instead.')
          }
        ],
        mission: q('Chọn một cái cây gần nhà, đứng xa nhìn 5 cành nhỏ; lúc gió nhẹ đếm số lần mỗi cành đung đưa trong 30 giây, lúc gió mạnh hơn đếm lại; kẻ bảng ghi từng cành, gió nhẹ hay mạnh, số lần; viết 2 câu: gió mạnh thì nhịp đung đưa đổi sao, và một con bọ que đậu ở đó phải lắc thế nào mới giống. Trời dông thì vô nhà, không đứng gần cây.',
          'Pick a tree near home and watch 5 small twigs from a safe distance; in light wind count how many times each twig sways in 30 s, then recount in stronger wind; table each twig, wind strength, and counts; write 2 sentences: how stronger wind shifts the sway, and how a perched stick insect would need to sway to match. Go indoors if a storm starts; do not stand near trees.')
      },
      summary: {
        figure: {
          svg: figSummary(),
          alt: q('Tóm tắt trực quan: gió thổi qua cành cây, con bọ que thân mảnh lắc lư theo nhịp gió.',
            'Visual summary: wind blows over a twig as the slender stick insect sways in rhythm.')
        },
        keyPoints: [
          {
            svg: figChainShape(),
            alt: q('Con bọ que màu nâu mảnh nằm lẫn trên cành cây.', 'Slender brown stick insect blending on a twig.'),
            text: q('Bọ que là côn trùng ăn lá có thân mảnh giống cành cây.',
              'Stick insects are leaf-eating insects shaped like slender twigs.')
          },
          {
            svg: figChainSway(),
            alt: q('Bọ que tự nhún chân lắc lư khi gió thổi qua cành.', 'Stick insect rocking on its legs when wind blows.'),
            text: q('Gặp gió, nhiều con tự nhún chân lắc gần giống nhịp cành cây.',
              'In wind, many rock on their legs to match swaying twigs.')
          },
          {
            svg: figRealNum(),
            alt: q('Hai số liệu nghiên cứu thật: 17/21 con lắc khi có gió và 5–20% trứng còn nguyên.', 'Two real study figures: 17/21 sway in wind and 5–20% eggs stay intact.'),
            text: q('Lắc lư có giúp tránh bị ăn hay không vẫn là giả thuyết.',
              'Whether swaying lowers predation remains a hypothesis needing more study.')
          },
          {
            svg: figChainEggs(),
            alt: q('Trứng bọ que nhỏ rơi xuống nền rừng có lá khô.', 'Tiny stick insect eggs on the forest floor.'),
            text: q('Chỉ nhìn, không bắt hay thò tay vào bụi rậm có bọ que.',
              'Only look; never catch stick insects or reach into dense bushes.')
          }
        ],
        links: [
          {
            lesson: 'b8-ecological-factors',
            note: q('Ôn lại các nhân tố của môi trường sống và cách sinh vật thích nghi với môi trường.',
              'Review environmental factors and how organisms adapt to their surroundings.')
          },
          {
            lesson: 'b8-populations-communities',
            note: q('Ôn lại quần thể, quần xã và mối quan hệ giữa sinh vật ăn thực vật với kẻ săn mồi.',
              'Review populations, communities, and relationships between plant-eaters and predators.')
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'b8bq-r1',
            front: q('Vì sao khi gió thổi, nhiều con bọ que lại đung đưa trên cành?', 'Why do many stick insects sway on a twig when wind blows?'),
            back: q('Chúng tự nhún chân cho thân lắc theo nhịp gần giống cành lá trong gió; thử nghiệm ở Úc thấy 17/21 con lắc khi có gió và 0/21 khi lặng gió.',
              'They actively rock on their legs in a rhythm close to windblown twigs; an Australian study saw 17/21 sway in wind vs 0/21 in calm air.')
          },
          {
            id: 'b8bq-r2',
            front: q('Có thể khẳng định chắc chắn việc lắc lư giúp bọ que tránh bị chim ăn không?', 'Can we state for certain that swaying keeps birds from eating stick insects?'),
            back: q('Chưa. Các nhà khoa học thấy nhịp lắc giống cây trong gió, nhưng lợi ích tránh kẻ săn mồi vẫn cần nghiên cứu thêm và hiện là giả thuyết.',
              'Not yet. The rhythm matches swaying plants, yet whether it lowers predation still needs more study and remains a hypothesis.')
          },
          {
            id: 'b8bq-r3',
            front: q('Thử nghiệm ở Nhật (2018) phát hiện điều gì về trứng bọ que khi bị chim ăn?', 'What did the 2018 Japanese study find about stick insect eggs eaten by birds?'),
            back: q('Khoảng 5 tới 20% số trứng đi qua bụng chim vẫn còn nguyên và có trứng đã nở; các nhà khoa học nghĩ điều đó có thể giúp trứng đi xa.',
              'About 5 to 20% passed out intact and some hatched; scientists think this may help eggs disperse farther.')
          },
          {
            id: 'b8bq-r4',
            front: q('Muốn kiểm tra bọ que tự lắc hay bị cành kéo lay, cần thiết kế thí nghiệm thế nào?', 'How should you design a test to tell self-rocking from passive twig shaking?'),
            back: q('Cột chặt cành cho khỏi lay, dùng cùng một nhóm bọ que rồi so sánh số lần lắc khi bật quạt nhẹ và khi tắt quạt.',
              'Tie the twig still so it cannot shake, then compare sway counts of the same insects with a gentle fan on versus off.')
          },
          {
            id: 'b8bq-r5',
            front: q('Cần giữ an toàn thế nào khi gặp bọ que ngoài tự nhiên?', 'How should you stay safe when spotting a stick insect outdoors?'),
            back: q('Chỉ nhìn, không bắt, không thò tay vô bụi rậm vì vài loài tiết chất cay. Nếu dính mắt: rửa nước sạch 15 phút và báo người lớn đưa đi khám.',
              'Only look, never catch or reach into dense bushes because some spray irritating fluid. Eye contact: rinse with clean water for 15 min and tell an adult.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
