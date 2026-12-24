/* b8-herd-immunity — Bao nhiêu phần trăm cần tiêm sởi?
 * Liên môn: KHTN 8 (Miễn dịch, tiêm chủng — KNTT) × Toán 8 (Phân thức đại số).
 * Nguồn tham khảo (đã mở và đối chiếu ngày thật):
 *   - Guerra F.M. et al. (2017), Lancet Infect Dis 17(12): e420–e428, PMID 28757186 (https://pubmed.ncbi.nlm.nih.gov/28757186/): R₀ sởi thường được trích là 12–18; tổng quan Guerra 2017 thấy dải còn rộng hơn.
 *   - CDC, Measles Vaccination (https://www.cdc.gov/measles/vaccines/index.html, xuất bản 21/07/2024, cập nhật 10/12/2026): 1 mũi MMR ≈ 93%, 2 mũi MMR ≈ 97%.
 *   - WHO, Measles vaccines: WHO position paper – April 2017, WER 92(17): 205–227 (28/04/2017, https://iris.who.int/bitstreams/d6eb6000-f026-4a86-8fbb-879772642f55/download) & Strategic Framework 2021–2030: mục tiêu thực tế ≥ 95% với đủ 2 mũi MCV.
 *   - WHO / UNICEF / Gavi Joint Press Release (28/05/2025, https://www.unicef.org/vietnam/press-releases/resurgence-preventable-diseases-threatens-children-east-asia-and-pacific): 81 691 ca nghi sởi tính từ đầu năm 2025 tới lúc ra thông cáo (chưa phải cả năm). Số này không còn dùng trong bài.
 *   - Tuyên bố chung WHO & UNICEF (18/03/2025, https://www.who.int/vietnam/news/detail/18-03-2025-joint-statement-from-who-and-unicef-on-measles-prevention-efforts-in-viet-nam): nỗ lực phòng sởi tại Việt Nam (tuyên bố không nêu nhóm tuổi).
 *   - Bộ Y tế, QĐ 905/QĐ-BYT ngày 18/03/2025 (đọc 24/12/2026, https://thuvienphapluat.vn/van-ban/The-thao-Y-te/Quyet-dinh-905-QD-BYT-2025-Ke-hoach-trien-khai-chien-dich-tiem-chung-vac-xin-phong-chong-dich-Soi-647751.aspx): tiêm cho trẻ 1–10 tuổi còn thiếu mũi, và trẻ từ 6 đến dưới 9 tháng ở vùng nguy cơ.
 *   - CDC, vaccine MMR (đọc 24/12/2026, https://www.cdc.gov/measles/hcp/vaccine-considerations/index.html , https://www.cdc.gov/measles/about/questions.html): 1 mũi ≈ 93%, 2 mũi ≈ 97%; vaccine sống giảm độc lực, bác sĩ quyết định ai nên hoãn.
 *   - WHO, mục tiêu ≥ 95% đủ 2 mũi (đọc 24/12/2026, https://www.who.int/news/item/23-11-2022-nearly-40-million-children-are-dangerously-susceptible-to-growing-measles-threat , https://www.who.int/teams/immunization-vaccines-and-biologicals/diseases/measles).
 * Nguồn trước đây nằm trong khung mẹo: "R₀ sởi thường trích 12–18 (Guerra 2017 thấy dải rộng hơn); CDC (10/12/2026: 2 mũi MMR ≈ 97%); WHO (2017 & 2021–2030: ≥ 95% đủ 2 mũi); WHO/UNICEF (18/03/2025) và WHO/UNICEF/Gavi (28/05/2025)."
 * Luật 77 & 91: mọi SVG dùng viewBox 400, chữ hai thứ tiếng size 22–23 (EN 18), chữ dùng chung >= 21.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#0f172a', GREY = '#334155', RED = '#b91c1c', BLUE = '#0369a1', GREEN = '#15803d', ORANGE = '#c2410c', VIOLET = '#7c3aed';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  /* Bộ vẽ chung của bài: S = KL.svg, nền thẻ 400 px, chữ hai thứ tiếng cỡ 23 (EN 18), chữ dùng chung >= 21 */
  var S = KL.svg;
  function txt(x, y, vi, en, fill, anchor, size) { return S.t(x, y, vi, en, { size: size || 23, weight: 800, fill: fill, anchor: anchor }); }
  function pathOf(d, fill, stroke, w, more) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (w || 0) + '" stroke-linejoin="round" stroke-linecap="round"' + (more ? ' ' + more : '') + '/>'; }
  function lineOf(x1, y1, x2, y2, stroke, w, more) { return pathOf('M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2, 'none', stroke, w, more); }
  function box(x, y, w, h, fill, stroke, r, k, more) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + fill + '" stroke="' + (stroke || 'none') + '" stroke-width="' + k + '"' + (more ? ' ' + more : '') + '/>'; }
  function dot(x, y, r, fill, stroke, w) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (w || 0) + '"/>'; }
  function at(x, y, k, inner) { return '<g transform="translate(' + x + ',' + y + ') scale(' + k + ')">' + inner + '</g>'; }
  /* Người: xanh có dấu tích = có miễn dịch, cam = chưa, đỏ có dấu cộng = đang bệnh */
  var IMMUNE = '#15803d', NOT_YET = '#f59e0b', SICK = '#dc2626';
  function man(x, y, k, fill) {
    var mark = fill === IMMUNE ? pathOf('M-5,6 L-1,10 L6,1', 'none', '#ffffff', 3) : fill === SICK ? pathOf('M-5,3 L5,3 M0,-2 L0,8', 'none', '#ffffff', 3) : '';
    return at(x, y, k, dot(0, -13, 8, fill) + pathOf('M-13,14 C-13,-4 13,-4 13,14 Z', fill) + mark);
  }
  /* Mở bài: hai nhóm mười người, mỗi nhóm đúng tám người miễn dịch */
  function tenPeople(x, y) {
    var s = '';
    for (var i = 0; i < 10; i++) s += man(x + (i % 5) * 32, y + (i < 5 ? 0 : 44), 1, i === 3 || i === 6 ? NOT_YET : IMMUNE);
    return s;
  }
  var figHook = S.card(
    box(8, 50, 186, 116, '#f0fdf4', '#86efac', 12, 2.5) + box(206, 50, 186, 116, '#fef2f2', '#fca5a5', 12, 2.5) + tenPeople(37, 86) + tenPeople(235, 86)
    + txt(101, 34, 'R₀ ≈ 2', 'R₀ ≈ 2', GREEN, 'middle', 24) + txt(299, 34, 'R₀ ≈ 15', 'R₀ ≈ 15', RED, 'middle', 24)
    + txt(101, 190, 'Tắt dần', 'Fades out', GREEN) + txt(299, 190, 'Vẫn lan', 'Still spreads', RED)
    + man(36, 250, 1, IMMUNE) + txt(56, 252, 'Có miễn dịch', 'Immune', GREEN, 'start') + man(246, 250, 1, NOT_YET) + txt(266, 252, 'Chưa có', 'Not yet', ORANGE, 'start'), 290);

  /* Chuỗi 1: chưa ai miễn dịch thì 1 ca thành 2 ca; có người miễn dịch thì một nhánh lây bị chặn */
  var figR0 = S.card(
    txt(100, 28, 'Chưa miễn dịch', 'Nobody immune', ORANGE) + txt(300, 28, 'Một số đã có', 'Some immune', GREEN) + lineOf(200, 70, 200, 206, '#cbd5e1', 2)
    + man(100, 92, 1.4, SICK) + S.arrow(84, 118, 62, 148, RED, 4) + S.arrow(116, 118, 138, 148, RED, 4) + man(54, 176, 1.4, SICK) + man(146, 176, 1.4, SICK)
    + man(300, 92, 1.4, SICK) + S.arrow(284, 118, 262, 148, RED, 4) + lineOf(316, 118, 330, 138, '#94a3b8', 4) + pathOf('M324,132 L340,146 M340,132 L324,146', 'none', GREEN, 5)
    + man(254, 176, 1.4, SICK) + man(346, 176, 1.4, IMMUNE)
    + txt(100, 226, '1 ca → 2 ca', '1 case → 2 cases', RED) + txt(300, 226, '1 ca → 1 ca', '1 case → 1 case', GREEN), 262);

  /* Chuỗi 2: đúng 100 hình người, 97 xanh và 3 cam */
  var figVaccine = (function () {
    var s = '';
    for (var i = 0; i < 100; i++) s += at(29 + (i % 20) * 18, 76 + Math.floor(i / 20) * 29, 0.6, dot(0, -13, 8, i > 96 ? NOT_YET : IMMUNE) + pathOf('M-13,14 C-13,-4 13,-4 13,14 Z', i > 96 ? NOT_YET : IMMUNE));
    return S.card(txt(200, 26, '100 người tiêm đủ 2 mũi', '100 people with 2 doses', INK) + s
      + man(40, 238, 1, IMMUNE) + txt(60, 240, '97 có miễn dịch', '97 immune', GREEN, 'start') + man(268, 238, 1, NOT_YET) + txt(288, 240, '3 chưa', '3 not', ORANGE, 'start'), 278);
  })();

  /* Cột ngưỡng: cao đúng 1,4 px mỗi %; ask = thêm ô dấu hỏi cho R₀ = 20 (câu p2) */
  function figBars(ask) {
    var s = lineOf(50, 30, 50, 196, GREY, 3) + lineOf(50, 196, 392, 196, GREY, 3) + lineOf(50, 56, 392, 56, '#94a3b8', 2, 'stroke-dasharray="7 7"') + txt(56, 48, '100%', '100%', '#64748b', 'start', 21);
    [2, 5, 10].forEach(function (r0, i) {
      var p = Math.round((r0 - 1) / r0 * 100), x = (ask ? 72 : 92) + i * (ask ? 82 : 104), h = p * 1.4;
      s += box(x, 196 - h, 52, h, '#38bdf8', BLUE, 4, 2, 'class="bar" data-v="' + p + '"') + txt(x + 26, 224 - h, p + '%', p + '%', '#082f49', 'middle', 21) + txt(x + 26, 222, String(r0), String(r0), INK);
    });
    if (ask) s += box(318, 56, 52, 140, '#f5f3ff', '#a78bfa', 4, 2, 'stroke-dasharray="6 6"') + txt(344, 140, '?', '?', VIOLET, 'middle', 36) + txt(344, 222, '20', '20', INK);
    return S.card(s + txt(210, 254, 'Hệ số lây R₀', 'Spread number R₀', INK), 290);
  }

  /* Tóm tắt: ba việc, mỗi việc một hình thật */
  var figSummaryMap = S.card(
    man(54, 70, 1.8, SICK) + S.arrow(84, 58, 112, 46, RED, 4) + S.arrow(84, 76, 112, 92, RED, 4) + man(128, 46, 0.9, SICK) + man(128, 96, 0.9, SICK)
    + txt(156, 62, 'R₀: lây mạnh cỡ nào', 'R₀: how it spreads', RED, 'start', 22)
    + man(38, 156, 1, IMMUNE) + man(70, 156, 1, IMMUNE) + man(102, 156, 1, IMMUNE) + man(134, 156, 1, NOT_YET) + txt(156, 156, 'Ngưỡng miễn dịch', 'Immunity threshold', GREEN, 'start', 22)
    + box(38, 232, 80, 24, '#e0f2fe', BLUE, 6, 2.5) + box(38, 232, 56, 24, '#7dd3fc', BLUE, 6, 2.5) + lineOf(118, 244, 140, 244, GREY, 3) + lineOf(38, 244, 22, 244, GREY, 5) + lineOf(22, 232, 22, 256, GREY, 5)
    + txt(156, 240, 'Tiêm đủ 2 mũi', 'Both doses', BLUE, 'start', 22), 282);

  KL.registerLesson({
    id: 'b8-herd-immunity',
    version: 2,
    minutes: 25,
    summary: q(
      'Vì sao độ bao phủ 80% chặn được nhiều bệnh nhưng vẫn chưa đủ để dập tắt một đợt bùng phát sởi?',
      'Why can 80% immunity stop many diseases yet still fail to halt a measles outbreak?'
    ),
    terms: [
      { vi: 'hệ số lây nhiễm cơ bản (R₀)', en: 'basic reproduction number (R₀)', note: q('số người trung bình một ca bệnh lây cho khi chưa ai trong cộng đồng có miễn dịch', 'average number of people one case infects when nobody in the community has immunity') },
      { vi: 'miễn dịch cộng đồng', en: 'herd immunity', note: q('trạng thái đủ nhiều người có miễn dịch làm cắt chuỗi lây, giúp che chắn cả người chưa thể tiêm', 'high community immunity that breaks spread chains and indirectly shields those who cannot be vaccinated') },
      { vi: 'hiệu quả vaccine (E)', en: 'vaccine effectiveness (E)', note: q('tỉ lệ phần trăm giảm nguy cơ mắc bệnh ở nhóm đã tiêm đủ mũi so với nhóm chưa tiêm', 'percentage reduction in disease risk among fully vaccinated people compared with unvaccinated') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-20', title: q('HCDC hỏi đáp về bệnh sởi: vì sao cần tiêm đủ mũi', 'Measles Q&A from HCMC CDC: why vaccinate (Vietnamese)'), url: 'https://www.youtube.com/watch?v=m0EmRg-NE88' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Herd immunity threshold and R0 math explained (tiếng Anh)', 'Herd immunity threshold and R0 math explained (English)'), url: search('herd immunity threshold R0 measles math explained') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Why measles requires 95 percent vaccination WHO (tiếng Anh)', 'Why measles requires 95 percent vaccination WHO (English)'), url: search('why measles needs 95 percent vaccination WHO') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Trong một mô hình đơn giản (mọi người tiếp xúc như nhau), khu phố có 80% người đã có miễn dịch: bệnh A (R₀ ≈ 2) tắt dần, còn bệnh sởi (R₀ ≈ 15) vẫn có thể bùng phát.',
          'In a simple model (uniform mixing), a ward has 80% immunity: disease A (R₀ ≈ 2) dies out, yet measles (R₀ ≈ 15) can still spread.'
        ),
        figure: {
          svg: figHook,
          alt: q('Hai nhóm mười người, nhóm nào cũng có tám người miễn dịch: bệnh R₀ ≈ 2 và bệnh R₀ ≈ 15.', 'Two groups of ten people, eight immune in each: a disease with R₀ ≈ 2 and one with R₀ ≈ 15.')
        },
        prompt: q('Cùng 80% miễn dịch, vì sao sởi vẫn lan?', 'Both groups are 80% immune, so why does measles still spread?'),
        options: [
          { text: q('Virus sởi sống lâu hơn nhiều trong cơ thể người đã khỏi', 'Measles virus lives far longer in people who have recovered') },
          { text: q('Người đã có miễn dịch vẫn mắc và truyền sởi như thường', 'Immune people still catch and pass on measles as usual') },
          { text: q('Nhóm sởi có nhiều người chưa miễn dịch hơn nhóm kia', 'The measles group has more people who are not immune') },
          { text: q('Mỗi ca sởi lây cho nhiều người hơn, nên 20% vẫn đủ nối chuỗi', 'Each measles case infects more people, so 20% keeps it going') }
        ],
        answer: 3,
        reveal: q(
          'Trong mô hình đơn giản với R₀ ≈ 15, ngay cả khi chỉ còn 20% chưa miễn dịch, một ca sởi vẫn lây trung bình 15 × 0,2 = 3 người nữa!',
          'In a simple model with R₀ ≈ 15, even when only 20% remain susceptible, one measles case still infects 15 × 0.2 = 3 more people on average!'
        )
      },
      explore: {
        intro: q('Đây là mô hình đơn giản: 50 người, ai cũng gặp nhau như nhau. Con dự đoán trước, rồi kéo thanh tỉ lệ miễn dịch và thả tay để thử.', 'This is a simple model: 50 people who all mix equally. Predict first, then drag the immune-share slider and let go to test it.'),
        widget: 'b8-herd-immunity/herd-grid',
        tasks: [
          { id: 'herd-r6', auto: true, text: q('Dự đoán trước. Giữ “R₀ ≈ 6 (bại liệt)”, kéo rồi thả tay ở mức thấp nhất làm chuỗi lây tắt dần.', 'Predict first. Keep “R₀ ≈ 6 (polio)”, drag and let go at the lowest level that makes the chain fade out.') },
          { id: 'herd-r15', auto: true, text: q('Đổi sang “R₀ ≈ 15 (sởi)”, rồi cũng tìm và thả tay ở mức thấp nhất làm chuỗi lây tắt dần.', 'Switch to “R₀ ≈ 15 (measles)”, then find the lowest level that makes the chain fade out and let go there.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Từ hệ số lây R₀ tới mục tiêu tiêm chủng của phường', 'From R₀ to a ward vaccination target'),
            items: [
              {
                svg: figR0,
                alt: q('Bên trái một ca lây cho hai người; bên phải một người đã miễn dịch nên chỉ còn một người bị lây.', 'On the left one case infects two people; on the right one person is immune, so only one is infected.'),
                text: q('R₀: số người một ca lây khi chưa ai có miễn dịch. Dịch tắt dần khi mỗi ca lây dưới 1 người.', 'R₀: how many people one case infects when nobody is immune. An outbreak fades when each case infects fewer than 1.')
              },
              {
                svg: figVaccine,
                alt: q('Một trăm người tiêm đủ hai mũi: 97 người có miễn dịch, 3 người chưa.', 'One hundred people with two doses: 97 are immune and 3 are not.'),
                text: q('Trong mô hình đơn giản, ngưỡng miễn dịch là (R₀ − 1)/R₀. Tiêm đủ 2 mũi MMR bảo vệ khoảng 97% người tiêm (CDC).', 'In a simple model, the immunity threshold is (R₀ − 1)/R₀. Two MMR doses protect about 97% of those vaccinated (CDC).')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'model',
            text: q('Đây là mô hình đơn giản: mọi người gặp nhau như nhau. Vaccine bảo vệ rất tốt nhưng không phải 100%. Ai tiêm, tiêm lúc nào là do cán bộ y tế quyết định.', 'This is a simple model: everyone mixes equally. Vaccines protect very well but not 100%. Health workers decide who gets vaccinated and when.')
          },
          {
            type: 'check',
            question: {
              id: 'b8hi-w1',
              type: 'mcq',
              prompt: q('Một bệnh có R₀ ≈ 3 tới nơi chưa ai có miễn dịch. Từ 1 ca đầu tiên, lượt lây thứ hai có thêm khoảng mấy ca?', 'A disease with R₀ ≈ 3 reaches a place where nobody is immune. From 1 first case, about how many new cases come in the second round?'),
              options: [
                { text: q('Khoảng 9 ca', 'About 9 cases'), correct: true, feedback: q('Lượt một có khoảng 3 ca mới. Mỗi ca đó lại lây khoảng 3 người: 3 × 3 = 9.', 'Round one brings about 3 new cases. Each of them infects about 3 more: 3 × 3 = 9.') },
                { text: q('Khoảng 3 ca', 'About 3 cases'), feedback: q('3 ca là của lượt thứ nhất. Lượt thứ hai, mỗi ca trong 3 ca ấy lại lây tiếp.', '3 cases is round one. In round two, each of those 3 passes it on again.') },
                { text: q('Khoảng 6 ca', 'About 6 cases'), feedback: q('Đó là phép cộng 3 + 3. Ở đây có 3 người bệnh và mỗi người lây cho khoảng 3 người, nên phải nhân.', 'That is adding 3 + 3. Here 3 sick people each infect about 3, so you multiply.') },
                { text: q('Khoảng 5 ca', 'About 5 cases'), feedback: q('R₀ không phải số ca thêm đều mỗi lượt. Hãy đếm: 3 người bệnh, mỗi người lây cho khoảng 3 người.', 'R₀ is not a fixed number added each round. Count it: 3 sick people, each infecting about 3.') }
              ],
              explain: q('R₀ là số người trung bình một ca lây cho khi chưa ai có miễn dịch. R₀ lớn hơn 1 thì mỗi lượt lại nhân lên. Đây là mô hình đơn giản, ngoài đời số ca còn thay đổi.', 'R₀ is the average number of people one case infects when nobody is immune. Above 1, each round multiplies. This is a simple model; real numbers vary.')
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummaryMap,
          alt: q('Ba việc: xem bệnh lây mạnh cỡ nào, tính ngưỡng miễn dịch, tiêm đủ hai mũi.', 'Three steps: see how the disease spreads, find the immunity threshold, get both doses.')
        },
        keyPoints: [
          {
            svg: figR0,
            alt: q('Bên trái một ca lây cho hai người; bên phải một người đã miễn dịch nên chỉ còn một người bị lây.', 'On the left one case infects two people; on the right one person is immune, so only one is infected.'),
            text: q('R₀ đo tốc độ lây ban đầu khi chưa ai có miễn dịch.', 'R₀ measures base spread with zero immunity.')
          },
          {
            svg: figBars(false),
            alt: q('Ba cột ngưỡng miễn dịch: 50% khi R₀ bằng 2, 80% khi R₀ bằng 5, 90% khi R₀ bằng 10.', 'Three threshold bars: 50% for R₀ of 2, 80% for R₀ of 5 and 90% for R₀ of 10.'),
            text: q('Trong mô hình đơn giản, mỗi R₀ đặt một ngưỡng riêng.', 'In a simple model, each R₀ sets its own threshold.')
          },
          {
            svg: figVaccine,
            alt: q('Một trăm người tiêm đủ hai mũi: 97 người có miễn dịch, 3 người chưa.', 'One hundred people with two doses: 97 are immune and 3 are not.'),
            text: q('Vaccine không đạt 100%, nên WHO đặt mục tiêu ≥ 95% đủ 2 mũi.', 'Vaccines are not 100% effective, so WHO aims for ≥ 95% with 2 doses.')
          }
        ],
        links: [
          {
            lesson: 'b6-viruses',
            note: q('Ôn lại đặc điểm virus và vì sao không dùng kháng sinh trị bệnh do virus.', 'Review viruses and why antibiotics do not treat viral diseases.')
          },
          {
            lesson: 'm8-fractions-alg',
            note: q('Ôn lại cách tính và biến đổi phân thức đại số trong Toán 8.', 'Review calculating and manipulating algebraic fractions in Grade 8 Maths.')
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'b8hi-p1',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Cả tỉnh trung bình 95% trẻ tiêm đủ 2 mũi sởi, riêng xã X mới 70%. Vì sao sởi vẫn có thể lan ở xã X?', 'A province averages 95% of children with 2 measles doses, but commune X has only 70%. Why can measles still spread in X?'),
            options: [
              { text: q('Trẻ trong xã gặp nhau hằng ngày, mà nhiều em chưa tiêm đủ', 'Local children meet daily, and many are not fully vaccinated'), correct: true, feedback: q('Sởi lây giữa những người ở gần nhau. Số trung bình của cả tỉnh không cho thấy khoảng trống ở riêng xã X.', 'Measles spreads between people who are near each other. The provincial average hides the gap in commune X.') },
              { text: q('Một nơi dưới 95% thì chắc chắn năm nào cũng có dịch', 'Any place below 95% is certain to have an outbreak each year'), feedback: q('Tỉ lệ thấp làm nguy cơ cao hơn, không có nghĩa là chắc chắn có dịch.', 'A low rate raises the risk. It does not make an outbreak certain.') },
              { text: q('Vaccine chỉ có tác dụng khi cả xã cùng tiêm một lúc', 'Vaccines only work when the whole commune gets them together'), feedback: q('Trẻ đã tiêm đủ mũi vẫn được bảo vệ tốt, dù người khác chưa tiêm.', 'Children with both doses are still well protected, even if others are not vaccinated yet.') },
              { text: q('Trẻ xã khác tiêm nhiều nên virus dồn hết về xã này', 'Others are vaccinated, so the virus all moves to this commune'), feedback: q('Virus không tự dồn đi đâu. Nó lây khi người bệnh gặp người chưa có miễn dịch.', 'The virus does not move to a place by itself. It spreads when a sick person meets someone who is not immune.') }
            ],
            explain: q('Nhiều em chưa tiêm đủ vì ốm đúng lịch, ở xa trạm y tế hoặc mới chuyển tới. Tiêm bù giúp khép khoảng trống ấy.', 'Many children miss doses because they were ill, live far from a clinic or have just moved. Catch-up shots close the gap.')
          },
          {
            id: 'b8hi-p2',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: figBars(true), alt: q('Ba cột ngưỡng miễn dịch cho R₀ bằng 2, 5, 10 và một ô dấu hỏi cho R₀ bằng 20.', 'Three threshold bars for R₀ of 2, 5 and 10, and a question mark for R₀ of 20.') },
            prompt: q('Trong mô hình đơn giản, ba cột cho thấy ngưỡng miễn dịch khi R₀ là 2, 5 và 10. Nếu R₀ tăng từ 10 lên 20 thì ngưỡng đổi thế nào?', 'In a simple model, three bars show the immunity threshold for R₀ of 2, 5 and 10. If R₀ goes from 10 to 20, how does the threshold change?'),
            options: [
              { text: q('Tăng thêm ít, lên khoảng 95%', 'It rises a bit, to about 95%'), correct: true, feedback: q('19 ÷ 20 = 95%. R₀ càng lớn, ngưỡng càng gần 100% nhưng mỗi lần tăng thêm càng ít.', '19 ÷ 20 = 95%. The larger R₀ is, the closer the threshold gets to 100%, but in smaller steps.') },
              { text: q('Tăng gấp đôi, thành khoảng 180%', 'It doubles, to about 180%'), feedback: q('Không thể có hơn 100% số người có miễn dịch. Hãy tính 19 ÷ 20.', 'More than 100% of people cannot be immune. Work out 19 ÷ 20.') },
              { text: q('Giữ nguyên, vẫn khoảng 90%', 'It stays the same, about 90%'), feedback: q('90% là của R₀ = 10. Bệnh lây mạnh hơn thì ngưỡng vẫn nhích lên.', '90% belongs to R₀ = 10. For a faster-spreading disease the threshold still moves up.') },
              { text: q('Giảm một nửa, còn khoảng 45%', 'It halves, down to about 45%'), feedback: q('Nhìn ba cột: R₀ tăng thì cột cao lên, không thấp xuống.', 'Look at the three bars: as R₀ goes up, the bars get taller, not shorter.') }
            ],
            explain: q('Ngưỡng = (R₀ − 1)/R₀ luôn nhỏ hơn 100%. Khi R₀ đã lớn, ngưỡng rất cao và chỉ còn tăng chậm. Mục tiêu tiêm 95% của WHO trùng số này nhưng không tính từ phép này.', 'Threshold = (R₀ − 1)/R₀ is always under 100%. Once R₀ is large, the threshold is very high and climbs only slowly. WHO’s 95% vaccination goal is the same number but does not come from this sum.')
          },
          {
            id: 'b8hi-p3',
            type: 'numeric',
            kind: 'compute',
            prompt: q('Sởi có R₀ khoảng 12–18. Trong mô hình đơn giản, lấy R₀ = 15. Tính ngưỡng miễn dịch (R₀ − 1)/R₀ × 100%, làm tròn một chữ số thập phân.', 'Measles has an R₀ of about 12–18. In a simple model take R₀ = 15. Work out the immunity threshold (R₀ − 1)/R₀ × 100%, to one decimal place.'),
            answer: 93.3,
            tolerance: 0.2,
            unit: q('%', '%'),
            wrongFeedback: q('Con làm từng bước: lấy R₀ trừ 1, chia cho chính R₀, rồi nhân 100. Nhớ làm tròn một chữ số sau dấu phẩy.', 'Go step by step: subtract 1 from R₀, divide by R₀ itself, then multiply by 100. Round to one decimal place.'),
            explain: q('14 ÷ 15 × 100% ≈ 93,3%. Vì 80% còn thấp hơn mức này nên sởi vẫn lan được ở khu phố đầu bài. Với R₀ từ 12 đến 18, ngưỡng nằm trong khoảng 91,7%–94,4%.', '14 ÷ 15 × 100% ≈ 93.3%. Since 80% is below this, measles can still spread in the ward from the start of the lesson. For R₀ from 12 to 18 the threshold is about 91.7%–94.4%.')
          },
          {
            id: 'b8hi-p4',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Một bệnh có ngưỡng miễn dịch 80%, vaccine có hiệu quả 90%. Lan tính tỉ lệ cần tiêm: 80% × 0,90 = 72%. Lan sai ở đâu?', 'A disease has an 80% immunity threshold and a 90% effective vaccine. Lan works out the share to vaccinate: 80% × 0.90 = 72%. Where is the mistake?'),
            options: [
              { text: q('Đáng lẽ phải chia 80% cho 0,90 để tăng tỉ lệ tiêm.', 'Should divide 80% by 0.90 to raise target coverage.'), correct: true, feedback: q('Chuẩn xác! Vì hiệu quả vaccine dưới 100% (0,90), tỉ lệ cần tiêm phải CAO HƠN ngưỡng miễn dịch: ta phải chia cho 0,90 chứ không nhân.', 'Spot on! Because effectiveness is below 100% (0.90), target coverage must exceed the immunity threshold: divide by 0.90, not multiply.') },
              { text: q('Đáng lẽ phải dùng hiệu quả 0,50 thay vì 0,90 khi tính.', 'Should use 0.50 effectiveness instead of 0.90 here.'), feedback: q('Đề giả sử vaccine đạt hiệu quả 90% (0,90); lỗi của Lan nằm ở phép nhân thay vì phép chia.', 'The problem states 90% (0.90) effectiveness; Lan’s mistake is multiplying instead of dividing.') },
              { text: q('Quên cộng thêm 90% vào kết quả sau khi nhân 0,90.', 'Forgot to add 90% after multiplying by 0.90.'), feedback: q('Cộng thêm 90% sẽ vượt quá 100% là vô lí; chỉ cần chia ngưỡng 80% cho 0,90.', 'Adding 90% pushes coverage over 100%; simply divide the 80% threshold by 0.90.') },
              { text: q('Đáng lẽ phải chia 80% cho 90 thay vì đổi ra 0,90.', 'Should divide 80% by 90 instead of using 0.90.'), feedback: q('Chia cho 90 sẽ ra chưa tới 1%, sai hàng trăm lần; phải đổi 90% thành 0,90 rồi chia.', 'Dividing by 90 gives under 1%, off by 100×; convert 90% to 0.90 before dividing.') }
            ],
            explain: q('Vì hiệu quả vaccine nhỏ hơn 1 (0,90), ta phải chia ngưỡng miễn dịch cho hiệu quả (80% ÷ 0,90 ≈ 88,9%) để ra tỉ lệ bao phủ cần thiết.', 'Because vaccine effectiveness is below 1 (0.90), divide the threshold by effectiveness (80% ÷ 0.90 ≈ 88.9%) to get needed coverage.')
          },
          {
            id: 'b8hi-p5',
            type: 'numeric',
            kind: 'compute',
            prompt: q('Trong mô hình, ngưỡng miễn dịch của sởi là 14/15. Hai mũi vaccine bảo vệ khoảng 97% số người tiêm. Cần tiêm cho bao nhiêu phần trăm số người? (Lấy một chữ số thập phân.)', 'In the model, the measles threshold is 14/15. Two doses protect about 97% of the people vaccinated. What percentage of people must be vaccinated? (One decimal place.)'),
            answer: 96.2,
            tolerance: 0.2,
            unit: q('%', '%'),
            wrongFeedback: q('Không phải ai tiêm cũng có miễn dịch, nên số người tiêm phải nhiều hơn ngưỡng. Con thử lấy ngưỡng chia cho 0,97.', 'Not everyone vaccinated becomes immune, so more people must be vaccinated than the threshold. Try dividing the threshold by 0.97.'),
            explain: q('14/15 ÷ 0,97 ≈ 96,2%. Đây là kết quả của mô hình đơn giản. Mục tiêu thật WHO đặt ra là ít nhất 95% trẻ tiêm đủ 2 mũi, dựa trên nhiều bằng chứng chứ không chỉ phép tính này.', '14/15 ÷ 0.97 ≈ 96.2%. This is a simple-model result. WHO\'s real goal is at least 95% of children with 2 doses, based on much evidence and not just this sum.')
          },
          {
            id: 'b8hi-p6',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Trong mô hình đơn giản, một bệnh có R₀ = 12. Trước đây 96% người trong vùng có miễn dịch, nay còn 88%. Một ca bệnh tới thì dễ xảy ra điều gì?', 'In a simple model, a disease has R₀ = 12. In one area 96% of people used to be immune; now 88% are. What is likely when one case arrives?'),
            options: [
              { text: q('Mỗi ca lây cho hơn 1 người, nên bệnh dễ lan', 'Each case infects over 1 person, so it can spread'), correct: true, feedback: q('12 × 0,12 ≈ 1,4 người, lớn hơn 1. Khi còn 96% miễn dịch thì chỉ 12 × 0,04 ≈ 0,5 người.', '12 × 0.12 ≈ 1.4 people, more than 1. At 96% immune it was only 12 × 0.04 ≈ 0.5.') },
              { text: q('Đa số vẫn miễn dịch, nên bệnh tắt như trước', 'Most people are still immune, so it fades as before'), feedback: q('88% là đa số nhưng chưa đủ với bệnh lây mạnh. Hãy tính 12 × 0,12.', '88% is a majority, but not enough for a disease that spreads this fast. Work out 12 × 0.12.') },
              { text: q('R₀ cũng giảm theo, nên bệnh lây chậm hơn trước', 'R₀ falls as well, so it spreads slower than before'), feedback: q('R₀ tính cho nơi chưa ai có miễn dịch, nên không giảm khi tỉ lệ miễn dịch giảm.', 'R₀ describes a place with no immunity, so it does not fall when the immune share falls.') },
              { text: q('Người đã tiêm mất miễn dịch vì có người chưa tiêm', 'Vaccinated people lose immunity as others are not'), feedback: q('Miễn dịch của người đã tiêm không mất đi vì người khác. Nhưng bệnh lan rộng thì ai cũng dễ gặp nguồn bệnh hơn.', 'Vaccinated people do not lose immunity because of others. But when a disease spreads, everyone is more likely to meet it.') }
            ],
            explain: q('Khoảng trống chỉ tăng từ 4% lên 12% mà bệnh từ tắt dần thành lan được. Vì vậy cần giữ lịch tiêm đều đặn qua các năm.', 'The gap only grew from 4% to 12%, yet the disease went from fading to spreading. That is why vaccination must stay regular every year.')
          }
        ]
      },
      apply: {
        intro: q('Con dùng điều vừa học để giải thích chuyện ở lớp, ở nhà và ở trạm y tế.', 'Use what you learned to explain things at school, at home and at the clinic.'),
        questions: [
          {
            id: 'b8hi-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Bạn cùng lớp đang chữa bệnh nên bác sĩ dặn tạm chưa tiêm vaccine sởi. Cả lớp nên làm gì?', 'A classmate is having medical treatment, and the doctor says not to have the measles vaccine for now. What should the class do?'),
            options: [
              { text: q('Theo lời bác sĩ; bạn nào tiêm được thì tiêm đủ mũi', 'Follow the doctor; those who can get all their doses'), correct: true, feedback: q('Quanh bạn ấy càng nhiều người có miễn dịch thì sởi càng khó tới. Bạn không tiêm được không có lỗi gì.', 'The more people around them are immune, the harder it is for measles to reach them. Not being able to have the shot is nobody\'s fault.') },
              { text: q('Yên tâm, cả lớp tiêm rồi thì bạn không thể mắc sởi', 'Relax: the class is vaccinated, so they cannot catch it'), feedback: q('Nguy cơ giảm nhiều nhưng không về 0. Nếu có ca sởi, nhà trường và gia đình cần báo cho bác sĩ của bạn.', 'The risk drops a lot but not to zero. If a case appears, school and family should tell the classmate\'s doctor.') },
              { text: q('Khuyên bạn cứ tiêm, vì vaccine nào cũng như nhau', 'Tell them to have it anyway, as all vaccines are alike'), feedback: q('Vaccine sởi là vaccine sống đã làm yếu. Ai nên hoãn là do bác sĩ quyết định.', 'Measles vaccine is a live, weakened vaccine. Doctors decide who should wait.') },
              { text: q('Bảo bạn nghỉ học cho tới khi nào tiêm được thì thôi', 'Ask them to stay home until they are able to have it'), feedback: q('Đi học thế nào là do bác sĩ và gia đình bàn với trường. Lớp mình nên đối xử với bạn như thường.', 'Doctors, family and school decide about attendance. The class should treat them as usual.') }
            ],
            explain: q('Miễn dịch cộng đồng che chở cho những người chưa thể tiêm. Chuyện bệnh của bạn là chuyện riêng, con không cần hỏi dồn hay kể cho người khác.', 'Herd immunity shields people who cannot be vaccinated yet. A classmate\'s illness is private, so there is no need to press them or tell others.')
          },
          {
            id: 'b8hi-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Đợt dịch sởi năm 2025, nhiều trẻ 1–10 tuổi còn thiếu mũi được tiêm bù. Vì sao việc đó giúp cả những em bé còn quá nhỏ để tiêm?', 'In the 2025 measles outbreak, many children aged 1–10 who had missed doses got catch-up shots. Why did that also help babies too young to be vaccinated?'),
            options: [
              { text: q('Ít trẻ lớn mắc sởi hơn nên ít người lây cho em bé', 'Fewer older children catch it, so fewer pass it to babies'), correct: true, feedback: q('Em bé thường lây từ anh chị và người chăm sóc. Người quanh bé có miễn dịch thì sởi khó tới bé hơn.', 'Babies often catch it from siblings and carers. When people around a baby are immune, measles reaches the baby less easily.') },
              { text: q('Anh chị tiêm xong thì kháng thể truyền sang em bé', 'After the shot, siblings pass their antibodies to babies'), feedback: q('Kháng thể không truyền từ anh chị sang em khi chơi chung. Bé được lợi vì ít gặp nguồn bệnh hơn.', 'Antibodies do not pass between siblings who play together. Babies benefit because they meet the disease less often.') },
              { text: q('Em bé còn nhỏ thì không mắc sởi, chỉ trẻ lớn mới mắc', 'Babies this young never catch measles; older ones do'), feedback: q('Trẻ nhỏ vẫn mắc được và dễ bị nặng. Vì vậy càng cần người xung quanh tiêm đủ.', 'Babies can catch it and may become very ill. That is why people around them need all their doses.') },
              { text: q('Vaccine làm virus sởi ngoài môi trường yếu dần đi', 'The vaccine slowly weakens measles virus in the air'), feedback: q('Vaccine tập cho cơ thể người tiêm chống bệnh, không làm yếu virus ở bên ngoài.', 'A vaccine trains the body of the person who gets it. It does not weaken virus outside.') }
            ],
            explain: q('Tiêm bù giảm số ca trong nhà và ở trường. Khi có dịch, Bộ Y tế còn cho tiêm thêm một mũi cho trẻ từ 6 đến dưới 9 tháng ở vùng nguy cơ. Tiêm lúc nào là do cán bộ y tế quyết định.', 'Catch-up shots cut cases at home and at school. In the outbreak, the Ministry of Health also gave an extra dose to babies from 6 to under 9 months in areas at risk. Health workers decide the timing.')
          },
          {
            id: 'b8hi-a3',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Có người nói: “Sởi chỉ nổi ban vài ngày rồi khỏi, tiêm làm gì.” Trả lời thế nào là đúng nhất?', 'Someone says: "Measles is just a rash for a few days, so why vaccinate?" Which reply is best?'),
            options: [
              { text: q('Sởi có thể gây viêm phổi, viêm não, nhất là ở trẻ nhỏ', 'It can cause pneumonia and encephalitis, mostly in the young'), correct: true, feedback: q('Nhiều người khỏi, nhưng một số bị biến chứng nặng. Tiêm vaccine an toàn hơn nhiều so với mắc sởi.', 'Many recover, but some have serious complications. Being vaccinated is far safer than having measles.') },
              { text: q('Đúng thế, mắc sởi một lần rồi khỏi là tốt hơn tiêm', 'True: catching it once and recovering beats a vaccine'), feedback: q('Khỏi sởi thì có miễn dịch, nhưng phải chịu nguy cơ biến chứng. Vaccine cho miễn dịch mà không phải mắc bệnh.', 'Recovery does give immunity, but at the risk of complications. A vaccine gives immunity without the illness.') },
              { text: q('Sởi chỉ nặng ở người lớn, còn trẻ em thì luôn nhẹ', 'It is only serious in adults and always mild in children'), feedback: q('Trẻ dưới 5 tuổi là nhóm dễ bị sởi nặng.', 'Children under 5 are among those most likely to become seriously ill.') },
              { text: q('Sởi nặng thật, nhưng uống kháng sinh sớm là khỏi', 'It is serious, but early antibiotics will cure it'), feedback: q('Kháng sinh không diệt được virus. Bác sĩ chỉ dùng khi có thêm nhiễm khuẩn.', 'Antibiotics do not kill viruses. Doctors use them only if bacteria cause a further infection.') }
            ],
            explain: q('Nếu con sốt cao, phát ban, khó thở hoặc li bì, hãy báo ngay người lớn để đi khám.', 'If you have a high fever, a rash, trouble breathing or are very drowsy, tell an adult at once and see a doctor.')
          },
          {
            id: 'b8hi-a4',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Xem sổ tiêm chủng cùng bố mẹ, con thấy mình mới có 1 mũi sởi vì hôm tiêm mũi 2 bị ốm. Nên làm gì?', 'Looking at your vaccination book with your parents, you see only 1 measles dose, as you were ill on the day of dose 2. What now?'),
            options: [
              { text: q('Đem sổ tới trạm y tế để hỏi lịch tiêm bù', 'Take the book to the clinic and ask about a catch-up'), correct: true, feedback: q('Lỡ một mũi là chuyện thường gặp. Cán bộ y tế xem sổ rồi hẹn ngày tiêm phù hợp.', 'Missing a dose is common. Health staff will check the book and give you a suitable date.') },
              { text: q('Bỏ qua, vì đã có một mũi thì coi như đủ rồi', 'Leave it, because one dose already counts as enough'), feedback: q('Theo CDC, một mũi bảo vệ khoảng 93%, đủ hai mũi khoảng 97%. Mũi 2 bù cho những người mà mũi 1 chưa tạo được miễn dịch.', 'CDC says one dose is about 93% effective and two about 97%. Dose 2 covers people whose first dose did not work.') },
              { text: q('Tiêm lại từ đầu, vì mũi một để lâu đã mất hết', 'Start all over again, as the first dose has worn off'), feedback: q('Thường chỉ cần tiêm tiếp mũi còn thiếu, không phải tiêm lại từ đầu. Cán bộ y tế sẽ cho biết.', 'Usually you only need the missing dose and do not start again. Health staff will tell you.') },
              { text: q('Chờ khi nào quanh nhà có người mắc rồi mới tiêm', 'Wait until somebody nearby is ill and then have it'), feedback: q('Cơ thể cần thời gian để tạo miễn dịch sau khi tiêm. Chờ có dịch mới tiêm thì dễ bị muộn.', 'The body needs time to build immunity after a shot. Waiting for an outbreak may be too late.') }
            ],
            explain: q('Lịch tiêm bù do cán bộ y tế quyết định sau khi xem sổ và hỏi về sức khoẻ của con.', 'Health workers set the catch-up date after checking your book and asking about your health.')
          }
        ],
        mission: q(
          'Hôm nay con thử cùng bố mẹ mở sổ tiêm chủng hoặc ứng dụng Sổ sức khoẻ điện tử để kiểm tra xem mình đã đủ 2 mũi sởi chưa; nếu chưa rõ, hỏi thêm trạm y tế phường nhé.',
          'Today check your vaccination card with your parents to see if you have both measles doses; if unsure, ask your local health station.'
        )
      },
      review: {
        cards: [
          { id: 'b8hi-r1', front: q('Hệ số R₀ cho biết điều gì?', 'What does R₀ tell us?'), back: q('Số người trung bình mà 1 ca bệnh lây cho trong cộng đồng chưa có ai có miễn dịch. R₀ của sởi khoảng 12–18.', 'Average number of people 1 case infects when nobody has immunity. Measles has an R₀ of about 12–18.') },
          { id: 'b8hi-r2', front: q('Công thức ngưỡng miễn dịch cộng đồng theo R₀ (mô hình đơn giản)?', 'Simple-model herd immunity threshold formula from R₀?'), back: q('Phân thức (R₀ − 1)/R₀ (hay 1 − 1/R₀). Phần chưa miễn dịch phải nhỏ hơn 1/R₀ (khoảng 7% với R₀ = 15).', 'The fraction (R₀ − 1)/R₀ (or 1 − 1/R₀). The share not immune must stay below 1/R₀ (about 7% at R₀ = 15).') },
          { id: 'b8hi-r3', front: q('Vì sao phải CHIA cho hiệu quả vaccine E (< 1) chứ không nhân?', 'Why DIVIDE by vaccine effectiveness E (< 1) instead of multiplying?'), back: q('Vì hiệu quả vaccine dưới 100% (2 mũi MMR ≈ 97%, CDC), tỉ lệ tiêm trong mô hình phải cao hơn ngưỡng miễn dịch (p / E). Trong thực tế, WHO khuyến nghị đạt ≥ 95% đủ 2 mũi.', 'Since effectiveness is below 100% (2-dose MMR ≈ 97%, CDC), model coverage must exceed the immunity threshold (p / E). In practice, WHO recommends ≥ 95% with 2 doses.') },
          { id: 'b8hi-r4', front: q('Vì sao một xã đạt 70% vẫn có thể bùng dịch dù cả tỉnh đạt 95%?', 'Why can a commune at 70% still have an outbreak when the province averages 95%?'), back: q('Miễn dịch cộng đồng hoạt động theo cụm tiếp xúc tại chỗ; khoảng trống 30% ở xã đó đủ để chuỗi lây sởi bùng phát.', 'Herd immunity works in local contact clusters; a 30% local gap lets measles chains grow inside that commune.') },
          { id: 'b8hi-r5', front: q('Cần làm gì nếu sổ tiêm bị lỡ mũi 2 hoặc có triệu chứng nặng?', 'What should you do if dose 2 was missed or severe symptoms appear?'), back: q('Mang sổ tiêm tới trạm y tế hỏi lịch tiêm bù; nếu có sốt cao, phát ban hay khó thở cần đi khám bác sĩ, không tự uống thuốc.', 'Bring the card to the clinic for catch-up advice; if high fever, rash or breathing trouble occurs, see a doctor and never self-medicate.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
