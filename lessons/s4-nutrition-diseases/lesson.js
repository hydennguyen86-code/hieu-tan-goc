/* s4-nutrition-diseases · Ăn thiếu chất, ăn thừa chất: cơ thể báo gì? (Khoa học 4, CT GDPT 2018).
 * Original Vietnamese-English lesson, inline SVGs via KL.svg, widget s4-nutrition-diseases/weekly-plate.
 * Grounded in CT GDPT 2018 (TT 32/2018/TT-BGDĐT), Viện Dinh dưỡng quốc gia (Tổng điều tra dinh dưỡng 2019–2020,
 * công bố 15/4/2021; bài hướng dẫn bổ sung vi chất dinh dưỡng 12/4/2025).
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;
  var INK = '#1e293b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#0284c7', AMBER = '#b45309', SLATE = '#475569';

  function b(vi, en) { return { vi: vi, en: en }; }
  function lbl(x, y, vi, en, o) {
    o = o || {};
    return S.t(x, y, vi, en, { size: o.size || 21, weight: o.weight || 800, fill: o.fill || INK, anchor: o.anchor || 'middle' });
  }
  function search(lang, title, q) {
    return { kind: 'search', source: 'YouTube', lang: lang, title: title,
      url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q) };
  }
  function vid(source, title, id) {
    return { kind: 'video', lang: 'vi', source: source, verified: '2026-12-21', title: title,
      url: 'https://www.youtube.com/watch?v=' + id };
  }
  function opt(vi, en, fbVi, fbEn, ok) {
    var r = { text: b(vi, en), feedback: b(fbVi, fbEn) };
    if (ok) r.correct = true;
    return r;
  }

  /* ---------- SVG figures (viewBox 400 wide, font >= 21, Rule 91 box-fit verified) ---------- */
  var figHook = {
    svg: S.card(
      '<rect x="14" y="14" width="372" height="202" rx="14" fill="#fffbeb" stroke="#fbbf24" stroke-width="2.5"/>' +
      '<circle class="obj-plate" cx="102" cy="112" r="54" fill="#fff" stroke="#94a3b8" stroke-width="3"/>' +
      '<circle cx="92" cy="108" r="24" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="2"/>' +
      '<rect x="114" y="96" width="26" height="14" rx="6" fill="#f87171"/>' +
      '<rect x="162" y="34" width="210" height="162" rx="12" fill="#fff" stroke="#cbd5e1" stroke-width="2.5"/>' +
      lbl(267, 78, 'Thiếu thịt, rau', 'No meat, greens', { size: 21, fill: AMBER }) +
      lbl(267, 128, 'Mệt, da xanh', 'Tired, pale', { size: 21, fill: RED }) +
      lbl(267, 174, 'Khó tập trung', 'Hard to focus', { size: 21, fill: SLATE }), 230),
    alt: b('Đĩa ăn chỉ có cơm trắng và một ít xúc xích, thiếu thịt cá rau xanh; bên cạnh ghi dấu hiệu hay mệt, da xanh, khó tập trung.', 'A plate with mostly white rice and sausage, lacking meat and greens, next to signs: tired, pale, hard to focus.')
  };

  var figDeficiency = {
    svg: S.card(
      '<rect x="14" y="14" width="372" height="226" rx="14" fill="#f0f9ff" stroke="#38bdf8" stroke-width="2.5"/>' +
      '<rect class="obj-def-1" x="28" y="28" width="344" height="52" rx="10" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>' +
      lbl(200, 61, 'Thiếu sắt: mệt, da xanh', 'Low iron: tired, pale', { size: 21, fill: BLUE }) +
      '<rect class="obj-def-2" x="28" y="94" width="344" height="52" rx="10" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2.5"/>' +
      lbl(200, 127, 'Thiếu vitamin A: quáng gà', 'Low vit A: dim-light blur', { size: 21, fill: AMBER }) +
      '<rect class="obj-def-3" x="28" y="160" width="344" height="52" rx="10" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.5"/>' +
      lbl(200, 193, 'Thiếu canxi, D: còi xương', 'Low calcium, D: weak bones', { size: 21, fill: GREEN }), 254),
    alt: b('Ba nhóm thiếu chất thường gặp: thiếu sắt gây mệt mỏi da xanh; thiếu vitamin A gây quáng gà; thiếu canxi và vitamin D gây còi xương.', 'Three common deficiencies: low iron causes fatigue and paleness; low vitamin A affects dim-light vision; low calcium and D weaken bones.')
  };

  var figExcess = {
    svg: S.card(
      '<rect x="14" y="14" width="178" height="206" rx="12" fill="#fef2f2" stroke="#fca5a5" stroke-width="2.5"/>' +
      '<rect class="obj-cup" x="78" y="42" width="50" height="72" rx="8" fill="#fca5a5" stroke="' + RED + '" stroke-width="3"/>' +
      '<line x1="103" y1="24" x2="103" y2="42" stroke="' + RED + '" stroke-width="4"/>' +
      lbl(103, 162, 'Ngọt, chiên', 'Sweet, fried', { size: 21, fill: RED }) +
      '<rect x="208" y="14" width="178" height="206" rx="12" fill="#f0fdf4" stroke="#86efac" stroke-width="2.5"/>' +
      '<circle class="obj-ball" cx="297" cy="78" r="34" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="3"/>' +
      '<path d="M273,78 Q297,56 321,78 Q297,100 273,78 Z" fill="none" stroke="' + GREEN + '" stroke-width="2.5"/>' +
      lbl(297, 162, 'Ăn đều, chơi', 'Balanced, fit', { size: 21, fill: GREEN }), 234),
    alt: b('Bên trái là đồ ngọt và đồ chiên nhiều dầu mỡ dễ gây thừa cân; bên phải là ăn cân đối và vận động giúp khoẻ mạnh.', 'Left shows sugary and fried foods linked to excess weight; right shows balanced meals and active play.')
  };

  var figFoods = {
    svg: S.card(
      '<rect x="6" y="14" width="388" height="214" rx="14" fill="#f0fdf4" stroke="#86efac" stroke-width="2.5"/>' +
      '<rect x="14" y="28" width="118" height="184" rx="10" fill="#fff" stroke="' + RED + '" stroke-width="2.5"/>' +
      lbl(73, 66, 'Sắt', 'Iron', { size: 21, fill: RED }) +
      lbl(73, 122, 'Thịt', 'Meat', { size: 21, fill: INK }) +
      lbl(73, 174, 'Cá, đậu', 'Fish, bean', { size: 21, fill: SLATE }) +
      '<rect x="141" y="28" width="118" height="184" rx="10" fill="#fff" stroke="' + AMBER + '" stroke-width="2.5"/>' +
      lbl(200, 66, 'Vit A', 'Vit A', { size: 21, fill: AMBER }) +
      lbl(200, 122, 'Bí đỏ', 'Squash', { size: 21, fill: INK }) +
      lbl(200, 174, 'Gan', 'Liver', { size: 21, fill: SLATE }) +
      '<rect x="268" y="28" width="118" height="184" rx="10" fill="#fff" stroke="' + BLUE + '" stroke-width="2.5"/>' +
      lbl(327, 66, 'Canxi', 'Calcium', { size: 21, fill: BLUE }) +
      lbl(327, 122, 'Tôm', 'Shrimp', { size: 21, fill: INK }) +
      lbl(327, 174, 'Sữa', 'Milk', { size: 21, fill: SLATE }), 242),
    alt: b('Ba nhóm thực phẩm giàu vi chất: thịt, cá, đậu giàu sắt; bí đỏ, gan giàu vitamin A; tôm, sữa giàu canxi.', 'Three micronutrient-rich food groups: meat, fish and beans for iron; squash and liver for vitamin A; shrimp and milk for calcium.')
  };

  var figConnect = {
    svg: S.card(
      '<rect x="14" y="14" width="176" height="204" rx="14" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.5"/>' +
      lbl(102, 54, 'Bạn A', 'Student A', { size: 21, fill: BLUE }) +
      lbl(102, 114, 'Mờ cả ngày', 'Blurry all day', { size: 21, fill: INK }) +
      lbl(102, 168, 'Nheo nhìn xa', 'Squints afar', { size: 21, fill: SLATE }) +
      '<rect x="210" y="14" width="176" height="204" rx="14" fill="#fffbeb" stroke="' + AMBER + '" stroke-width="2.5"/>' +
      lbl(298, 54, 'Bạn B', 'Student B', { size: 21, fill: AMBER }) +
      lbl(298, 114, 'Sáng rõ', 'Clear by day', { size: 21, fill: INK }) +
      lbl(298, 168, 'Tối khó thấy', 'Dim at dusk', { size: 21, fill: SLATE }), 234),
    alt: b('So sánh hai bạn: Bạn A nhìn xa mờ cả ban ngày; Bạn B ban ngày nhìn rõ nhưng lúc chạng vạng tối lại khó thấy.', 'Comparing two children: Student A sees far things blurry all day; Student B sees clearly by day but struggles at dusk.')
  };

  /* Unique summary map layout for s4-nutrition-diseases: 2x2 four-quadrant grid */
  var figSummary = {
    svg: S.card(
      '<rect x="14" y="14" width="178" height="118" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.5"/>' +
      lbl(103, 56, 'Thiếu sắt', 'Low iron', { size: 21, fill: BLUE }) +
      lbl(103, 102, 'Mệt, da xanh', 'Tired, pale', { size: 21, fill: INK }) +
      '<rect x="208" y="14" width="178" height="118" rx="12" fill="#fffbeb" stroke="' + AMBER + '" stroke-width="2.5"/>' +
      lbl(297, 56, 'Thiếu vit A', 'Low vit A', { size: 21, fill: AMBER }) +
      lbl(297, 102, 'Khô mắt', 'Dry eyes', { size: 21, fill: INK }) +
      '<rect x="14" y="146" width="178" height="118" rx="12" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2.5"/>' +
      lbl(103, 188, 'Thiếu đạm', 'Low protein', { size: 21, fill: GREEN }) +
      lbl(103, 234, 'Nhẹ, thấp', 'Low weight', { size: 21, fill: INK }) +
      '<rect x="208" y="146" width="178" height="118" rx="12" fill="#fef2f2" stroke="' + RED + '" stroke-width="2.5"/>' +
      lbl(297, 188, 'Thừa ngọt', 'Too sweet', { size: 21, fill: RED }) +
      lbl(297, 234, 'Thừa cân', 'Overweight', { size: 21, fill: INK }), 278),
    alt: b('Lưới 4 ô bệnh liên quan dinh dưỡng: thiếu sắt gây mệt da xanh; thiếu vitamin A gây khô mắt; thiếu đạm gây nhẹ cân thấp còi; thừa đồ ngọt béo dễ thừa cân.', 'Four-quadrant grid: low iron (tired, pale); low vit A (dry eyes); low protein (low weight); excess sweets (overweight).')
  };

  KL.registerLesson({
    id: 's4-nutrition-diseases',
    version: 1,
    minutes: 22,
    summary: b(
      'Vì sao ăn thiếu chất hay thừa đồ ngọt đều có hại? Khi thấy dấu hiệu lạ, con nên làm gì?',
      'Why do both missing nutrients and too many sweets harm health? What should you do when signs appear?'
    ),
    terms: [
      { vi: 'suy dinh dưỡng', en: 'malnutrition', note: b('Tình trạng nhẹ cân hoặc thấp còi do thiếu đạm và năng lượng lâu ngày.', 'Being underweight or stunted from long-term lack of protein and energy.') },
      { vi: 'thiếu máu thiếu sắt', en: 'iron deficiency anemia', note: b('Cơ thể thiếu sắt khiến dễ mệt mỏi, da xanh xao, kém tập trung.', 'Low iron causing fatigue, pale skin and poor focus.') },
      { vi: 'quáng gà', en: 'night blindness', note: b('Nhìn kém rõ lúc chạng vạng tối do thiếu vitamin A.', 'Difficulty seeing in dim dusk light linked to low vitamin A.') },
      { vi: 'còi xương', en: 'rickets', note: b('Xương yếu, chậm phát triển do thiếu vitamin D và canxi.', 'Weakened bone growth caused by low vitamin D and calcium.') },
      { vi: 'thừa cân, béo phì', en: 'overweight and obesity', note: b('Tích tụ mỡ thừa do ăn nhiều đồ ngọt, chất béo và ít vận động.', 'Excess body fat from sugary, fatty food and too little activity.') }
    ],
    videos: [
      vid('Học trực tuyến OLM', b('Bệnh liên quan đến dinh dưỡng, phần 1 (OLM)', 'Nutrition-related diseases, part 1 (OLM)'), 'o2twuUMcLOo'),
      vid('Học trực tuyến OLM', b('Phòng tránh bệnh liên quan đến dinh dưỡng, phần 2 (OLM)', 'Preventing nutrition-related diseases, part 2 (OLM)'), 'j4QVZ31n51k'),
      search('en', b('Dinh dưỡng cân đối cho học sinh tiểu học', 'Balanced nutrition and healthy habits for kids'), 'balanced diet nutrients vitamins for kids science'),
      search('en', b('Phòng tránh thừa cân và thiếu chất ở trẻ em', 'Healthy eating and exercise habits for kids'), 'healthy eating exercise habits for kids')
    ],
    steps: {
      hook: {
        scenario: b(
          'Hằng ngày, một bạn chỉ thích ăn cơm trắng với xúc xích, hầu như không ăn thịt bò, trứng, cá hay rau xanh. Gần đây bạn hay mệt, da xanh và khó tập trung.',
          'Every day, a child eats mostly white rice and sausage, skipping beef, eggs, fish and greens. Lately they feel tired, look pale and struggle to focus.'
        ),
        figure: figHook,
        prompt: b('Theo con, tình huống này gợi ý điều gì và nên làm gì?', 'What might this suggest, and what is the best step?'),
        options: [
          { text: b('Dễ thiếu sắt, cần báo bố mẹ đi khám và ăn đa dạng', 'Possible low iron; tell parents, see a doctor, eat varied') },
          { text: b('Chắc chắn bị béo phì vì ăn nhiều cơm trắng mỗi ngày', 'Definitely obesity from eating white rice daily') },
          { text: b('Chỉ cần tự mua thuốc bổ uống thêm, không cần khám', 'Just buy supplements on your own; no doctor needed') }
        ],
        answer: 0,
        reveal: b(
          'Mệt mỏi, da xanh, khó tập trung là dấu hiệu cảnh báo thiếu sắt. Gia đình cần đưa bạn tới cơ sở y tế và đổi thực đơn đa dạng hơn.',
          'Fatigue, paleness and poor focus can signal iron deficiency. Tell parents to visit a doctor and eat varied meals rather than self-medicating.'
        )
      },
      explore: {
        widget: 's4-nutrition-diseases/weekly-plate',
        intro: b(
          'Thực đơn mặc định đang bật 3 đèn đỏ báo mất cân đối. Bấm thêm hoặc bớt món để tắt hết đèn đỏ trong vài lần bấm.',
          'The starting weekly plate shows 3 red warning lights. Add or remove foods to turn all 3 lights green in a few taps.'
        ),
        tasks: [
          { id: 'fix-iron', auto: true, text: b('Thêm thực phẩm giàu sắt để tắt đèn đỏ Ít sắt.', 'Add iron-rich food to clear the Low Iron light.') },
          { id: 'cut-sweet', auto: true, text: b('Bớt đồ ngọt và đồ chiên để tắt đèn Dư ngọt.', 'Cut sweets and fried food to clear the Too Sweet light.') },
          { id: 'all-green', auto: true, text: b('Tắt cả 3 đèn đỏ thành xanh cân đối.', 'Turn all 3 lights green for a balanced week.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: b('Thiếu chất hay thừa chất đều gây bệnh', 'Both too little and too much harm health'),
            items: [
              { svg: figDeficiency.svg, alt: figDeficiency.alt, text: b('Thiếu đạm, sắt, **vitamin A**, canxi gây suy dinh dưỡng, thiếu máu, còi xương.', 'Low protein, iron, **vitamin A** or calcium leads to deficiency diseases.') },
              { svg: figExcess.svg, alt: figExcess.alt, text: b('Ăn nhiều đồ ngọt, dầu mỡ, ít vận động gây **thừa cân, béo phì**.', 'Too many sweets, fatty foods and little exercise cause **overweight and obesity**.') },
              { svg: figFoods.svg, alt: figFoods.alt, text: b('Mỗi nhóm thực phẩm cho một loại **vi chất** riêng.', 'Each food group gives its own **micronutrients**.') }
            ]
          },
          {
            type: 'callout',
            kind: 'tip',
            text: b(
              'Viện Dinh dưỡng quốc gia: thịt, trứng, cá, đậu giàu sắt; gan, bí đỏ, đu đủ giàu vitamin A; tôm, sữa giàu canxi. Không tự uống thuốc bổ.',
              'National Institute of Nutrition: meat, eggs, fish and beans give iron; liver, squash and papaya give vitamin A; shrimp and milk give calcium. Never self-dose supplements.'
            )
          },
          {
            type: 'check',
            question: {
              id: 's4nd-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: b('Dấu hiệu khô mắt và nhìn kém rõ khi trời chạng vạng tối (quáng gà) liên quan tới thiếu chất nào?', 'Dry eyes and poor vision in dim dusk light (night blindness) are linked to lacking which nutrient?'),
              options: [
                opt('Thiếu vitamin A kéo dài trong bữa ăn', 'Long-term lack of vitamin A in meals', 'Đúng. Vitamin A giúp bảo vệ mắt; thiếu kéo dài gây khô mắt, quáng gà.', 'Right. Vitamin A protects vision; lacking it causes dry eyes and night blindness.', true),
                opt('Thiếu tinh bột do buổi tối ăn ít cơm quá', 'Too little starch from skipping rice at dinner', 'Thiếu tinh bột làm nhanh đói, mệt chứ không gây khô mắt hay quáng gà; mắt cần vitamin A.', 'Low starch causes hunger and low energy, not dry eyes or night blindness.'),
                opt('Thiếu chất béo nên mắt bị mờ khi trời tối', 'Too little fat making eyes blurry in dim light', 'Chất béo giúp hấp thụ vitamin, nhưng nguyên nhân trực tiếp gây quáng gà là thiếu vitamin A.', 'Fat helps absorb vitamins, yet night blindness stems directly from low vitamin A.')
              ],
              explain: b('Thiếu vitamin A gây khô mắt và quáng gà (nhìn kém lúc chạng vạng).', 'Vitamin A deficiency causes dry eyes and night blindness in dim light.')
            }
          },
          {
            type: 'callout',
            kind: 'myth',
            text: b(
              '“Ăn một món thật bổ mỗi ngày là đủ chất.” Sai. Không thực phẩm nào chứa đủ mọi vi chất cơ thể cần.',
              '“Eating one nutritious food every day is enough.” Wrong. No single food holds every nutrient the body needs.'
            )
          },
          {
            type: 'check',
            question: {
              id: 's4nd-c2',
              type: 'mcq',
              kind: 'explain',
              prompt: b('Vì sao ăn nhiều đồ ngọt, đồ chiên rán và ít vận động dễ gây thừa cân, béo phì?', 'Why do sugary snacks, fried food and low activity cause overweight and obesity?'),
              options: [
                opt('Vì đồ ngọt làm cơ thể giữ nhiều nước nên nặng', 'Because sweets make the body hold extra water', 'Thừa cân, béo phì là do tích tụ mỡ thừa từ năng lượng dư, không phải chỉ do giữ nước.', 'Overweight comes from stored body fat from surplus energy, not just water.'),
                opt('Nạp dư năng lượng khiến cơ thể tích mỡ thừa', 'Surplus energy gets stored as body fat', 'Đúng. Nạp nhiều năng lượng từ đường, chất béo nhưng ít vận động nên cơ thể tích mỡ thừa.', 'Right. Taking in extra energy with little activity stores excess fat.', true),
                opt('Vì đồ chiên khó tiêu nên đọng lại mãi trong bụng', 'Fried food stays undigested in the tummy', 'Đồ chiên vẫn được tiêu hoá; phần năng lượng dư không dùng hết mới tích thành mỡ.', 'Fried food is still digested; unused extra energy is what gets stored as fat.')
              ],
              explain: b('Thừa cân, béo phì xảy ra khi nạp quá nhiều đồ ngọt, chất béo trong khi vận động quá ít.', 'Overweight and obesity result from excess sugary, fatty foods combined with low physical activity.')
            }
          }
        ]
      },
      summary: {
        figure: figSummary,
        keyPoints: [
          { svg: figDeficiency.svg, alt: figDeficiency.alt, text: b('Thiếu chất gây mệt, quáng gà, còi xương.', 'Missing nutrients cause fatigue, rickets.') },
          { svg: figExcess.svg, alt: figExcess.alt, text: b('Năng lượng dư thừa tích tụ thành mỡ.', 'Surplus energy is stored as body fat.') },
          { svg: figFoods.svg, alt: figFoods.alt, text: b('Mỗi nhóm thực phẩm giàu vi chất riêng.', 'Each food group supplies distinct nutrients.') },
          { svg: figHook.svg, alt: figHook.alt, text: b('Thiếu hay thừa chất đều có hại.', 'Too little or too much both harm.') }
        ],
        links: [
          { lesson: 's3-digestion', note: b('Bài Cơ quan tiêu hoá: cơ thể hấp thụ chất dinh dưỡng từ thức ăn. Ăn thiếu hay thừa chất đều ảnh hưởng trực tiếp tới sức khoẻ.', 'Digestion: the body absorbs nutrients from meals. Too little or too much directly affects health.') },
          { lesson: 's3-eye-care', note: b('Bài Bảo vệ mắt: cận thị do nhìn gần và thiếu sáng. Bài này phân biệt với quáng gà do thiếu vitamin A.', 'Eye care: nearsightedness comes from close strain. This lesson distinguishes it from vitamin A night blindness.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 's4nd-p1',
            type: 'mcq',
            kind: 'find-error',
            prompt: b('Nam nói: "Bạn nào càng bụ bẫm, thừa cân thì càng khoẻ mạnh, chẳng lo bệnh gì." Nam nhầm ở đâu?', 'Nam says: "The heavier and more overweight a child is, the healthier they are." What is his mistake?'),
            options: [
              opt('Thừa cân, béo phì làm nhanh mệt, dễ sinh bệnh', 'Overweight causes fatigue and health risks', 'Đúng. Thừa cân, béo phì cũng là bệnh liên quan dinh dưỡng, cần điều chỉnh ăn uống và vận động.', 'Right. Overweight and obesity are nutrition-related conditions needing balanced diet and exercise.', true),
              opt('Chỉ người lớn mới thừa cân còn trẻ em không bao giờ bị', 'Only adults become overweight, never school children', 'Trẻ em vẫn có thể bị thừa cân, béo phì nếu ăn thừa đồ ngọt béo và ít vận động.', 'Children can also become overweight from sugary, fatty diets and little movement.'),
              opt('Muốn hết thừa cân thì trẻ em phải nhịn ăn hẳn bữa sáng', 'To lose excess weight, children should skip breakfast', 'Nhịn bữa sáng gây mệt và thiếu chất; cần ăn đủ, giảm đồ ngọt béo và tăng vận động.', 'Skipping breakfast causes fatigue; eat balanced meals, cut sweets and stay active.')
            ],
            explain: b('Thừa cân, béo phì không phải dấu hiệu khoẻ mạnh; trẻ cần cân nặng hợp lý nhờ ăn cân đối và vận động đều.', 'Being overweight is not a sign of good health; balanced meals and active play keep weight healthy.')
          },
          {
            id: 's4nd-p2',
            type: 'classify',
            kind: 'explain',
            prompt: b('Phân loại các dấu hiệu sau theo nhóm Do thiếu chất dinh dưỡng hay Do thừa chất và ít vận động.', 'Sort each sign into Caused by nutrient deficiency or Caused by excess food and low activity.'),
            buckets: [
              { id: 'lack', label: b('Do thiếu chất', 'Nutrient deficiency') },
              { id: 'over', label: b('Do thừa chất, ít vận động', 'Excess food, low activity') }
            ],
            items: [
              { text: b('Nhẹ cân, thấp còi do thiếu đạm và năng lượng lâu ngày', 'Underweight or stunted from lacking protein and energy'), bucket: 'lack', feedback: b('Thiếu đạm và năng lượng kéo dài dẫn tới suy dinh dưỡng nhẹ cân, thấp còi.', 'Long-term lack of protein and energy causes malnutrition.') },
              { text: b('Da xanh xao, hay mệt do khẩu phần ăn thiếu sắt', 'Pale skin and frequent fatigue from too little iron'), bucket: 'lack', feedback: b('Thiếu sắt là nguyên nhân phổ biến gây thiếu máu thiếu sắt.', 'Too little iron leads to iron deficiency anemia.') },
              { text: b('Tích nhiều mỡ thừa do uống nước ngọt mỗi ngày và ngồi lâu', 'Excess body fat from daily sweet drinks and long sitting'), bucket: 'over', feedback: b('Thừa đường, chất béo và ít vận động gây thừa cân, béo phì.', 'Excess sugar, fat and little movement cause overweight.') },
              { text: b('Xương yếu, chậm phát triển do thiếu vitamin D và canxi', 'Weak bones from lacking vitamin D and calcium'), bucket: 'lack', feedback: b('Thiếu vitamin D và canxi có thể dẫn tới còi xương.', 'Low vitamin D and calcium can lead to rickets.') }
            ],
            explain: b('Phân biệt rõ bệnh do thiếu chất (suy dinh dưỡng, thiếu máu, quáng gà, còi xương) và bệnh do thừa chất (thừa cân, béo phì).', 'Distinguish deficiency diseases (malnutrition, anemia, night blindness, rickets) from excess weight.')
          },
          {
            id: 's4nd-p3',
            type: 'mcq',
            kind: 'explain',
            prompt: b('Em nhỏ ở nhà ít ăn tôm, cua, cá, không uống sữa và suốt ngày ở trong nhà nên có nguy cơ còi xương. Gia đình nên điều chỉnh thói quen nào?', 'A younger sibling rarely eats shrimp, fish or milk and stays indoors all day, risking rickets. Which family habit helps prevent it?'),
            figure: figFoods,
            options: [
              opt('Cho em ăn thật nhiều cơm trắng mỗi bữa cho đủ năng lượng', 'Give much more plain white rice at each meal for energy', 'Cơm trắng chủ yếu cung cấp tinh bột, rất ít canxi và không giúp tổng hợp vitamin D.', 'White rice mainly provides starch, with very little calcium or vitamin D.'),
              opt('Thêm tôm, cá nhỏ, sữa và vui chơi ngoài trời sáng sớm', 'Add shrimp, small fish, milk and morning outdoor play', 'Đúng. Tôm, cua, cá, sữa giàu canxi; vui chơi ngoài trời nắng sớm giúp cơ thể tạo vitamin D phòng còi xương.', 'Right. Shrimp, fish and milk supply calcium, while morning outdoor play supports vitamin D for strong bones.', true),
              opt('Cho em ngồi yên trong nhà suốt ngày để giữ sức khoẻ', 'Keep the child resting indoors all day to stay strong', 'Ở trong nhà suốt ngày dễ thiếu vitamin D và giảm vận động cần cho xương chắc khoẻ.', 'Staying indoors all day limits vitamin D and bone-building movement.')
            ],
            explain: b('Phòng tránh còi xương cần bổ sung thực phẩm giàu canxi (tôm, cua, cá, sữa) và vui chơi ngoài trời hợp lý.', 'Preventing rickets combines calcium-rich foods (shrimp, fish, milk) with safe outdoor play.')
          },
          {
            id: 's4nd-p4',
            type: 'mcq',
            kind: 'find-error',
            prompt: b('Thấy em họ lớp 2 nhẹ cân, thấp hơn bạn cùng tuổi, Minh nói: "Chắc do bố mẹ thấp, ăn uống thế nào cũng vậy." Minh nhầm ở đâu?', 'Seeing a second-grade cousin who is underweight and short for their age, Minh says: "It is just genetics; meals make no difference." What is his mistake?'),
            options: [
              opt('Thiếu đạm, năng lượng lâu ngày vẫn gây thấp còi', 'Long-term lack of protein and energy causes stunting', 'Đúng. Ăn thiếu đạm và năng lượng kéo dài dẫn tới suy dinh dưỡng nhẹ cân, thấp còi; cần ăn đủ chất và theo dõi cân đo.', 'Right. Long-term lack of protein and energy leads to malnutrition and stunting; varied meals and growth checks matter.', true),
              opt('Ăn thật nhiều bánh kẹo là em sẽ hết thấp còi', 'Eating plenty of sweet snacks will quickly fix stunting', 'Bánh kẹo nhiều đường không cung cấp đủ chất đạm và vi chất giúp cơ thể phát triển chiều cao.', 'Sugary snacks lack the protein and micronutrients needed for healthy growth.'),
              opt('Trẻ nhỏ ăn ít thế nào cũng không bị suy dinh dưỡng', 'Young children never get malnutrition even if they eat little', 'Trẻ nhỏ đang lớn rất dễ suy dinh dưỡng nếu khẩu phần thiếu đạm và năng lượng kéo dài.', 'Growing children can easily become malnourished when meals lack protein and energy.')
            ],
            explain: b('Di truyền chỉ là một phần; ăn thiếu đạm và năng lượng lâu ngày là nguyên nhân trực tiếp gây suy dinh dưỡng nhẹ cân, thấp còi.', 'Heredity is only one factor; long-term lack of protein and energy directly causes underweight and stunting.')
          },
          {
            id: 's4nd-p5',
            type: 'mcq',
            kind: 'what-if',
            prompt: b('Một bạn cùng lớp dạo này gầy đi, da xanh và hay chóng mặt. Bạn ấy định nhờ mua thuốc bổ uống cho nhanh khoẻ. Con khuyên bạn thế nào?', 'A classmate has grown thin, pale and dizzy, and wants to buy supplements to get strong fast. What do you advise?'),
            options: [
              opt('Uống thật nhiều viên vitamin mỗi ngày cho mau khỏi', 'Take plenty of vitamin pills daily to recover fast', 'Tự ý uống thuốc bổ hay vitamin liều cao có thể gây hại; phải có bác sĩ chỉ định.', 'Self-dosing vitamins or supplements can be harmful without medical advice.'),
              opt('Báo bố mẹ đưa đi khám, không tự uống thuốc bổ', 'Tell parents to see a doctor; skip self-dosing', 'Đúng. Bác sĩ sẽ tìm đúng nguyên nhân và hướng dẫn chế độ ăn hoặc điều trị phù hợp.', 'Right. A doctor can find the true cause and guide proper diet or care.', true),
              opt('Ăn thật nhiều cơm trắng mỗi bữa là tự hết thiếu máu', 'Just eat extra white rice to fix low iron', 'Cơm trắng chủ yếu cung cấp tinh bột, rất ít sắt nên không khắc phục được thiếu máu thiếu sắt.', 'White rice mainly provides starch and very little iron, so it will not fix anemia.')
            ],
            explain: b('Khi có dấu hiệu nghi thiếu chất, luôn báo bố mẹ đưa đi khám bác sĩ, không tự ý mua thuốc bổ.', 'When deficiency signs appear, tell parents to visit a doctor instead of taking unprescribed supplements.')
          }
        ]
      },
      apply: {
        intro: b('Vận dụng kiến thức phòng tránh bệnh dinh dưỡng vào bữa ăn và thói quen hằng ngày.', 'Apply nutrition disease prevention to real meals and daily habits.'),
        questions: [
          {
            id: 's4nd-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: b('Thực đơn 3 ngày của Tuấn (giả sử) toàn cơm thịt kho, bánh ngọt và trà sữa, không có rau xanh hay quả chín. Con gợi ý chỉnh thế nào?', 'Suppose Tuan’s 3-day menu has only braised pork, cakes and milk tea, with no greens or fruit. How should he adjust it?'),
            options: [
              opt('Bớt đồ ngọt, thêm rau xanh, quả chín, vận động', 'Cut sweets; add greens, fruit and daily play', 'Đúng. Bớt đồ ngọt béo và bổ sung rau lá xanh, quả chín cùng vận động giúp cân đối.', 'Right. Cutting sugary drinks and adding greens, ripe fruit and play restores balance.', true),
              opt('Giữ nguyên thực đơn nhưng uống thêm nước ép đóng hộp', 'Keep the menu and add boxed fruit juice instead', 'Nước ép đóng hộp thường có nhiều đường và ít chất xơ, không thay thế được rau xanh và quả tươi.', 'Boxed fruit juice often has added sugar and little fiber, unlike fresh greens and fruit.'),
              opt('Bỏ hẳn cơm và thịt, chỉ uống nước lọc suốt cả ngày', 'Skip all rice and meat, drinking only plain water', 'Cắt bỏ cơm và thịt sẽ làm cơ thể thiếu năng lượng và chất đạm.', 'Cutting rice and meat causes energy and protein deficiency.')
            ],
            explain: b('Bữa ăn cân đối cần giảm đồ ngọt béo, thêm rau xanh, quả chín và kết hợp vận động hằng ngày.', 'Balanced habits mean fewer sugary foods, more vegetables and fruit, plus daily exercise.')
          },
          {
            id: 's4nd-a2',
            type: 'mcq',
            kind: 'connect',
            figure: figConnect,
            prompt: b('Nối bài Bảo vệ mắt: Bạn A nhìn bảng mờ cả ban ngày; Bạn B ban ngày nhìn rõ nhưng lúc chạng vạng tối lại khó thấy. Hai dấu hiệu này gợi ý điều gì?', 'Connecting to Eye Care: Student A sees the board blurry all day; Student B sees clearly by day but poorly at dusk. What do these signs suggest?'),
            options: [
              opt('Cả hai bạn đều chỉ bị mỏi mắt nhẹ sau giờ học ở lớp', 'Both students only have mild eye fatigue after class', 'Nhìn mờ kéo dài ban ngày hay khó thấy lúc chạng vạng là hai dấu hiệu khác nhau, không nên chủ quan.', 'Persistent blur and dusk vision trouble are distinct signs that should not be ignored.'),
              opt('Bạn A dễ bị cận thị; Bạn B gợi ý thiếu vitamin A', 'A suggests nearsightedness; B suggests low vit A', 'Đúng. Cận thị mờ khi nhìn xa cả ngày; quáng gà khó thấy lúc chạng vạng gợi ý thiếu vitamin A; cả hai đều cần đi khám mắt.', 'Right. Nearsightedness blurs distance all day; dusk trouble hints at vitamin A deficiency; both need an eye check.', true),
              opt('Bạn A cần ăn thêm bí đỏ còn Bạn B chỉ cần đổi chỗ ngồi', 'A just needs squash while B only needs a front seat', 'Bạn A nhìn mờ cả ngày cần đo mắt kiểm tra cận thị; Bạn B cần kiểm tra nguy cơ thiếu vitamin A.', 'Student A needs an exam for nearsightedness; Student B needs a check for vitamin A deficiency.')
            ],
            explain: b('Phân biệt cận thị (mờ khi nhìn xa cả ban ngày) với quáng gà (khó nhìn lúc chạng vạng do thiếu vitamin A).', 'Distinguish nearsightedness (blurry distance all day) from night blindness (poor dusk vision from low vitamin A).')
          },
          {
            id: 's4nd-a3',
            type: 'open',
            kind: 'real-world',
            prompt: b('Theo Tổng điều tra Dinh dưỡng 2019–2020 (Bộ Y tế / Viện Dinh dưỡng), năm 2020 cứ khoảng 5 trẻ từ 5 đến 19 tuổi ở Việt Nam thì gần 1 bạn thừa cân hoặc béo phì. Con hãy đề xuất 3 việc làm cụ thể cho gia đình mình để phòng tránh các bệnh liên quan đến dinh dưỡng.', 'According to the 2019–2020 National Nutrition Survey (Ministry of Health / NIN), in 2020 nearly 1 in 5 children aged 5 to 19 in Vietnam had overweight or obesity. Suggest 3 concrete habits for your family to prevent nutrition-related diseases.'),
            points: [
              b('Ăn đa dạng các nhóm thực phẩm: thịt, cá, trứng, sữa, rau lá xanh và quả chín.', 'Eat varied food groups: meat, fish, eggs, milk, leafy greens and ripe fruit.'),
              b('Hạn chế nước ngọt, bánh kẹo, đồ chiên rán; duy trì vận động vui chơi hằng ngày.', 'Limit sweet drinks, candy and fried food; stay physically active each day.'),
              b('Theo dõi cân nặng, chiều cao định kỳ và đi khám bác sĩ khi có dấu hiệu bất thường.', 'Track weight and height regularly and visit a doctor if unusual signs appear.')
            ],
            model: b(
              'Gia đình con có thể làm 3 việc: (1) Ăn đa dạng thịt, cá, trứng, tôm, rau xanh và quả chín mỗi ngày; (2) Giảm nước ngọt, bánh kẹo, đồ chiên và cùng nhau đi bộ hoặc chơi thể thao; (3) Cân đo định kỳ, thấy dấu hiệu mệt mỏi hay nhìn kém thì đi khám bác sĩ.',
              'My family can do 3 things: (1) Eat varied meat, fish, eggs, greens and fruit daily; (2) Cut sweet drinks, candy and fried food while exercising together; (3) Track growth regularly and visit a doctor if unusual signs appear.'
            ),
            explain: b('Phòng tránh bệnh dinh dưỡng dựa vào 3 trụ cột: ăn đa dạng cân đối, hạn chế đồ ngọt béo kết hợp vận động, và theo dõi sức khoẻ định kỳ.', 'Prevention relies on three habits: varied balanced meals, fewer sweets with daily movement, and regular health checks.')
          }
        ],
        mission: b(
          'Cùng bố mẹ xem lại thực đơn 2 ngày gần nhất của nhà mình xem đã có đủ rau xanh, quả chín và ít đồ ngọt chưa.',
          'With your parents, review your last 2 days of family meals for leafy greens, fruit and fewer sweets.'
        )
      },
      review: {
        cards: [
          { id: 's4nd-r1', front: b('Thiếu sắt lâu ngày dễ gây bệnh gì và có dấu hiệu nào?', 'What can long-term lack of iron cause, and what are the signs?'), back: b('Thiếu máu thiếu sắt: hay mệt mỏi, da xanh xao, khó tập trung.', 'Iron deficiency anemia: frequent tiredness, pale skin, poor focus.') },
          { id: 's4nd-r2', front: b('Dấu hiệu chính của thiếu vitamin A là gì?', 'What are the main signs of vitamin A deficiency?'), back: b('Khô mắt, nhìn kém hẳn vào lúc chạng vạng tối (quáng gà).', 'Dry eyes and poor vision in dim dusk light (night blindness).') },
          { id: 's4nd-r3', front: b('Thiếu vitamin D và canxi ở trẻ nhỏ dễ dẫn tới bệnh gì?', 'What condition is linked to low vitamin D and calcium in children?'), back: b('Còi xương (xương yếu, chậm phát triển chiều cao).', 'Rickets (weakened bones and slower growth).') },
          { id: 's4nd-r4', front: b('Nguyên nhân chính gây thừa cân, béo phì ở tuổi học sinh là gì?', 'What mainly causes overweight and obesity in school-age children?'), back: b('Ăn nhiều đồ ngọt, thức ăn chiên béo kết hợp ít vận động.', 'Too many sugary or fried foods combined with too little physical activity.') },
          { id: 's4nd-r5', front: b('Khi thấy dấu hiệu nghi thiếu hoặc thừa chất, con cần làm gì?', 'What should you do if signs of nutrient deficiency or excess appear?'), back: b('Báo bố mẹ đưa đi khám bác sĩ, không tự ý mua thuốc bổ uống.', 'Tell parents to see a doctor; never take unprescribed supplements.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
