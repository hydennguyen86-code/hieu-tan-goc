/* Lesson: m8-parallelogram — Hình bình hành (Toán 8 KNTT · Chương III Bài 12). */
(function (root) {
  'use strict';
  var card = root.KL.svg.card;

  function biSvg(x, y, vi, en, opts) {
    opts = opts || {};
    var viSz = opts.size || 21;
    var enSz = opts.enSize || Math.max(18, Math.round(viSz * 0.86));
    var anchor = opts.anchor || 'middle';
    var fill = opts.fill || '#0f172a';
    var enFill = opts.enFill || '#475569';
    var weight = opts.weight || 700;
    var gap = Math.ceil(viSz * 1.15);
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + x + '" y="' + y + '" text-anchor="' + anchor + '" font-size="' + viSz + '" font-weight="' + weight + '" fill="' + fill + '">' + vi + '</text>' +
      '<text class="en" x="' + x + '" y="' + (y + gap) + '" text-anchor="' + anchor + '" font-size="' + enSz + '" font-weight="600" fill="' + enFill + '">' + en + '</text>' +
      '</g>';
  }

  /* Hook figure (distinct from all why-chain figures!): folding scissor gate with 2 linked parallelograms */
  var picHook = card([
    '<line x1="22" y1="162" x2="378" y2="162" stroke="#64748b" stroke-width="3"/>',
    '<line x1="58" y1="38" x2="58" y2="160" stroke="#1e293b" stroke-width="6" stroke-linecap="round"/>',
    '<line x1="172" y1="38" x2="172" y2="160" stroke="#1e293b" stroke-width="6" stroke-linecap="round"/>',
    '<line x1="286" y1="38" x2="286" y2="160" stroke="#1e293b" stroke-width="6" stroke-linecap="round"/>',
    '<polygon points="58,52 172,82 172,142 58,112" fill="#dbeafe" fill-opacity="0.72" stroke="#1d4ed8" stroke-width="2.6"/>',
    '<polygon points="172,82 286,52 286,112 172,142" fill="#dcfce7" fill-opacity="0.72" stroke="#15803d" stroke-width="2.6"/>',
    '<circle cx="58" cy="52" r="4" fill="#0f172a"/><circle cx="58" cy="112" r="4" fill="#0f172a"/>',
    '<circle cx="172" cy="82" r="4" fill="#0f172a"/><circle cx="172" cy="142" r="4" fill="#0f172a"/>',
    '<circle cx="286" cy="52" r="4" fill="#0f172a"/><circle cx="286" cy="112" r="4" fill="#0f172a"/>',
    '<line x1="308" y1="98" x2="358" y2="98" stroke="#dc2626" stroke-width="2.4"/>',
    '<polygon points="362,98 352,92 352,104" fill="#dc2626"/>',
    '<polygon points="304,98 314,92 314,104" fill="#dc2626"/>',
    '<text x="51" y="28" font-size="21" font-weight="700" fill="#1d4ed8">A</text>',
    '<text x="165" y="28" font-size="21" font-weight="700" fill="#1d4ed8">B</text>',
    '<text x="279" y="28" font-size="21" font-weight="700" fill="#15803d">E</text>',
    biSvg(200, 198, 'Các trụ luôn song song', 'Gate: posts stay parallel', { size: 21, fill: '#1e3a8a' })
  ].join(''), 244);

  /* Chain 1: Parallelogram definition + opposite sides & angles equal */
  /* Exact coords: A(120,44), B(280,44), C(240,144), D(80,144) -> AB=DC=160, AD=BC=sqrt(11600) */
  var picDef = card([
    '<polygon points="120,44 280,44 240,144 80,144" fill="#dbeafe" fill-opacity="0.58" stroke="#1d4ed8" stroke-width="2.4"/>',
    '<polyline points="194,39 203,44 194,49" fill="none" stroke="#1d4ed8" stroke-width="2.2"/>',
    '<polyline points="154,139 163,144 154,149" fill="none" stroke="#1d4ed8" stroke-width="2.2"/>',
    '<line x1="94" y1="90" x2="106" y2="95" stroke="#dc2626" stroke-width="2.4"/>',
    '<line x1="92" y1="97" x2="104" y2="102" stroke="#dc2626" stroke-width="2.4"/>',
    '<line x1="254" y1="90" x2="266" y2="95" stroke="#dc2626" stroke-width="2.4"/>',
    '<line x1="252" y1="97" x2="264" y2="102" stroke="#dc2626" stroke-width="2.4"/>',
    '<path d="M142,44 A22,22 0 0,1 111.8,64.4" fill="none" stroke="#15803d" stroke-width="2.4"/>',
    '<path d="M218,144 A22,22 0 0,1 248.2,123.6" fill="none" stroke="#15803d" stroke-width="2.4"/>',
    '<text x="100" y="38" font-size="21" font-weight="700" fill="#0f172a">A</text>',
    '<text x="286" y="40" font-size="21" font-weight="700" fill="#0f172a">B</text>',
    '<text x="246" y="158" font-size="21" font-weight="700" fill="#0f172a">C</text>',
    '<text x="58" y="158" font-size="21" font-weight="700" fill="#0f172a">D</text>',
    biSvg(200, 198, 'AB = CD, AD = BC · Â = Ĉ', 'Equal opposite sides & angles', { size: 21, fill: '#1e3a8a' })
  ].join(''), 244);

  /* Chain 2: Diagonals bisect each other at exact midpoint O(180,94), AC != BD */
  var picDiagonals = card([
    '<polygon points="120,44 280,44 240,144 80,144" fill="#ecfdf5" fill-opacity="0.6" stroke="#0f766e" stroke-width="2.4"/>',
    '<line x1="120" y1="44" x2="240" y2="144" stroke="#dc2626" stroke-width="2"/>',
    '<line x1="280" y1="44" x2="80" y2="144" stroke="#1d4ed8" stroke-width="2"/>',
    '<circle cx="180" cy="94" r="4.2" fill="#0f172a"/>',
    '<line x1="146" y1="73" x2="154" y2="64" stroke="#dc2626" stroke-width="2.2"/>',
    '<line x1="206" y1="123" x2="214" y2="114" stroke="#dc2626" stroke-width="2.2"/>',
    '<line x1="224" y1="64" x2="230" y2="75" stroke="#1d4ed8" stroke-width="2.2"/>',
    '<line x1="230" y1="61" x2="236" y2="72" stroke="#1d4ed8" stroke-width="2.2"/>',
    '<line x1="124" y1="114" x2="130" y2="125" stroke="#1d4ed8" stroke-width="2.2"/>',
    '<line x1="130" y1="111" x2="136" y2="122" stroke="#1d4ed8" stroke-width="2.2"/>',
    '<text x="100" y="38" font-size="21" font-weight="700" fill="#0f172a">A</text>',
    '<text x="286" y="40" font-size="21" font-weight="700" fill="#0f172a">B</text>',
    '<text x="246" y="158" font-size="21" font-weight="700" fill="#0f172a">C</text>',
    '<text x="58" y="158" font-size="21" font-weight="700" fill="#0f172a">D</text>',
    '<text x="172" y="76" font-size="21" font-weight="700" fill="#0f172a">O</text>',
    biSvg(200, 198, 'OA = OC, OB = OD', 'Diagonals bisect each other', { size: 21, fill: '#0f766e' })
  ].join(''), 244);

  /* Chain 3: Valid sign (AB // CD & AB = CD) vs trap (MN // QP & MQ = NP isosceles trapezoid) */
  var picSigns = card([
    '<polygon points="62,74 162,74 132,154 32,154" fill="#dcfce7" fill-opacity="0.72" stroke="#15803d" stroke-width="2.2"/>',
    '<line x1="109" y1="68" x2="115" y2="80" stroke="#15803d" stroke-width="2.4"/>',
    '<line x1="79" y1="148" x2="85" y2="160" stroke="#15803d" stroke-width="2.4"/>',
    '<text x="98" y="38" text-anchor="middle" font-size="21" font-weight="700" fill="#15803d">✓ AB//CD, AB=CD</text>',
    '<text x="56" y="72" text-anchor="end" font-size="21" font-weight="700" fill="#0f172a">A</text>',
    '<text x="168" y="72" font-size="21" font-weight="700" fill="#0f172a">B</text>',
    '<text x="140" y="170" font-size="21" font-weight="700" fill="#0f172a">C</text>',
    '<text x="26" y="170" text-anchor="end" font-size="21" font-weight="700" fill="#0f172a">D</text>',
    '<text x="256" y="72" text-anchor="end" font-size="21" font-weight="700" fill="#0f172a">M</text>',
    '<text x="338" y="72" font-size="21" font-weight="700" fill="#0f172a">N</text>',
    '<text x="368" y="170" font-size="21" font-weight="700" fill="#0f172a">P</text>',
    '<text x="226" y="170" text-anchor="end" font-size="21" font-weight="700" fill="#0f172a">Q</text>',
    biSvg(98, 198, 'Hình bình hành', 'Parallelogram', { size: 21, fill: '#15803d' }),
    '<line x1="200" y1="54" x2="200" y2="236" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4 3"/>',
    '<polygon points="262,74 332,74 362,154 232,154" fill="#fee2e2" fill-opacity="0.72" stroke="#dc2626" stroke-width="2.2"/>',
    '<line x1="241" y1="111" x2="253" y2="116" stroke="#dc2626" stroke-width="2.4"/>',
    '<line x1="341" y1="116" x2="353" y2="111" stroke="#dc2626" stroke-width="2.4"/>',
    '<text x="302" y="38" text-anchor="middle" font-size="21" font-weight="700" fill="#dc2626">✗ MN//QP, MQ=NP</text>',
    biSvg(302, 198, 'Hình thang cân', 'Isosceles trapezoid', { size: 21, fill: '#dc2626' })
  ].join(''), 244);

  /* Figure for m8pa-p2: concrete isosceles trapezoid EFGH with EF // HG, EF = 6 cm, HG = 10 cm, EH = FG = 5 cm */
  /* Scale 20 px/cm: H(100,164), G(300,164) [200px = 10cm]; E(140,72.35), F(260,72.35) [120px = 6cm]; h=sqrt(100^2-40^2)=91.65 */
  var picP2 = card([
    '<polygon points="140,72.35 260,72.35 300,164 100,164" fill="#fef3c7" fill-opacity="0.7" stroke="#b45309" stroke-width="2.2"/>',
    '<polyline points="196,67 205,72.35 196,78" fill="none" stroke="#15803d" stroke-width="2.2"/>',
    '<polyline points="196,158 205,164 196,170" fill="none" stroke="#15803d" stroke-width="2.2"/>',
    '<line x1="112" y1="114" x2="128" y2="121" stroke="#dc2626" stroke-width="2.5"/>',
    '<line x1="288" y1="114" x2="272" y2="121" stroke="#dc2626" stroke-width="2.5"/>',
    '<text x="120" y="68" font-size="21" font-weight="700" fill="#0f172a">E</text>',
    '<text x="268" y="68" font-size="21" font-weight="700" fill="#0f172a">F</text>',
    '<text x="308" y="172" font-size="21" font-weight="700" fill="#0f172a">G</text>',
    '<text x="78" y="172" font-size="21" font-weight="700" fill="#0f172a">H</text>',
    '<text x="200" y="54" text-anchor="middle" font-size="21" font-weight="700" fill="#1d4ed8">6 cm</text>',
    '<text x="200" y="194" text-anchor="middle" font-size="21" font-weight="700" fill="#1d4ed8">10 cm</text>',
    '<text x="79" y="118" text-anchor="middle" font-size="21" font-weight="700" fill="#dc2626">5 cm</text>',
    '<text x="321" y="118" text-anchor="middle" font-size="21" font-weight="700" fill="#dc2626">5 cm</text>'
  ].join(''), 214);

  /* Connect figure (m8pa-p5): Diagonal AC creates alternate interior angles (does NOT print answer) */
  var picConnect = card([
    '<polygon points="120,42 280,42 240,140 80,140" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.2"/>',
    '<line x1="120" y1="42" x2="240" y2="140" stroke="#dc2626" stroke-width="2.4"/>',
    '<path d="M150,42 A30,30 0 0,1 143,61" fill="none" stroke="#dc2626" stroke-width="2.2"/>',
    '<path d="M210,140 A30,30 0 0,1 217,121" fill="none" stroke="#1d4ed8" stroke-width="2.2"/>',
    '<text x="100" y="36" font-size="21" font-weight="700" fill="#0f172a">A</text>',
    '<text x="286" y="36" font-size="21" font-weight="700" fill="#0f172a">B</text>',
    '<text x="246" y="156" font-size="21" font-weight="700" fill="#0f172a">C</text>',
    '<text x="58" y="156" font-size="21" font-weight="700" fill="#0f172a">D</text>',
    '<text x="156" y="64" font-size="21" font-weight="700" fill="#dc2626">1</text>',
    '<text x="194" y="134" font-size="21" font-weight="700" fill="#1d4ed8">2</text>',
    biSvg(200, 196, 'AB // CD · đường chéo AC', 'AB // CD · diagonal AC', { size: 21, fill: '#b91c1c' })
  ].join(''), 242);

  /* Summary figure: visual parallelogram icons + short bilingual labels */
  var picSummary = card([
    '<polygon points="44,30 144,30 124,104 24,104" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.2"/>',
    '<polyline points="90,25 99,30 90,35" fill="none" stroke="#1d4ed8" stroke-width="2"/>',
    '<polyline points="70,99 79,104 70,109" fill="none" stroke="#1d4ed8" stroke-width="2"/>',
    biSvg(276, 56, 'Cạnh đối bằng nhau', 'Equal opposite sides', { size: 21, fill: '#1d4ed8' }),

    '<polygon points="44,142 144,142 124,216 24,216" fill="#ecfdf5" stroke="#0f766e" stroke-width="2.2"/>',
    '<line x1="44" y1="142" x2="124" y2="216" stroke="#dc2626" stroke-width="1.8"/>',
    '<line x1="144" y1="142" x2="24" y2="216" stroke="#1d4ed8" stroke-width="1.8"/>',
    '<circle cx="84" cy="179" r="3.5" fill="#0f172a"/>',
    biSvg(276, 168, 'Chéo cắt trung điểm', 'Diagonals bisect', { size: 21, fill: '#0f766e' })
  ].join(''), 240);

  root.KL.registerLesson({
    id: 'm8-parallelogram',
    version: 2,
    minutes: 35,
    summary: {
      vi: 'Cổng xếp kéo dãn hay thu gọn mà các trụ vẫn luôn song song nhờ tính chất nào của hình bình hành?',
      en: 'Which parallelogram property keeps a folding gate’s posts parallel as it expands and collapses?'
    },
    terms: [
      { vi: 'hình bình hành', en: 'parallelogram' },
      { vi: 'cạnh đối song song', en: 'parallel opposite sides' },
      { vi: 'trung điểm đường chéo', en: 'diagonal midpoint' },
      { vi: 'dấu hiệu nhận biết', en: 'recognition test' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Hình bình hành: tính chất, dấu hiệu', en: 'Parallelograms: properties and tests' }, url: 'https://www.youtube.com/watch?v=qy_NQllwdn0' },
      { kind: 'video', lang: 'vi', source: 'THẦY LIÊM', verified: '2026-12-17', title: { vi: 'Giải bài tập hình bình hành', en: 'Parallelogram exercises' }, url: 'https://www.youtube.com/watch?v=MBnyYp7WWt0' },
      { kind: 'video', lang: 'vi', source: 'Tech12h - Kênh học tập tốt nhất', verified: '2026-12-17', title: { vi: 'Bài giảng hình bình hành', en: 'Lesson on parallelograms' }, url: 'https://www.youtube.com/watch?v=P2HFVfL-JXQ' },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Properties of parallelograms geometry', en: 'Properties of parallelograms geometry' },
        url: 'https://www.youtube.com/results?search_query=properties+of+parallelograms+geometry'
      },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Proving a quadrilateral is a parallelogram', en: 'Proving a quadrilateral is a parallelogram' },
        url: 'https://www.youtube.com/results?search_query=proving+a+quadrilateral+is+a+parallelogram'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Khi đẩy cổng xếp đóng mở, góc nghiêng giữa các thanh chéo thay đổi liên tục nhưng các trụ đứng vẫn luôn song song với nhau.',
          en: 'As a folding gate opens and closes, the tilt angles change continuously while every upright post stays parallel.'
        },
        prompt: {
          vi: 'Vì sao mỗi mắt lưới chỉ cần chế tạo các cặp thanh đối bằng nhau là các trụ đứng luôn giữ nguyên phương song song?',
          en: 'Why does making opposite bars equal in each cell guarantee the upright posts stay parallel?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'Cổng xếp gồm hai mắt lưới hình bình hành nối tiếp nhau với các trụ đứng song song',
            en: 'Folding gate made of two linked parallelograms keeping upright posts parallel'
          }
        },
        options: [
          { text: { vi: 'Cạnh đối bằng nhau tạo hình bình hành nên song song', en: 'Equal opposite sides form a parallelogram, staying parallel' } },
          { text: { vi: 'Mọi tứ giác bốn cạnh bất kì đều có cạnh đối song song', en: 'Every four-sided polygon always has parallel opposite sides' } },
          { text: { vi: 'Các thanh chéo luôn giữ góc cố định 90° với trụ đứng', en: 'The diagonal bars stay locked at 90° to the upright posts' } },
          { text: { vi: 'Hai đường chéo mỗi ô lưới luôn bằng nhau khi kéo cổng', en: 'Both diagonals of each cell stay equal as the gate moves' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Tứ giác có các cạnh đối bằng nhau luôn là hình bình hành; do đó hai trụ đứng đối diện luôn song song ở mọi độ mở của cổng.',
          en: 'Equal opposite sides guarantee a parallelogram, so opposite upright posts remain parallel at every opening width.'
        }
      },
      explore: {
        intro: {
          vi: 'Kéo lệch cạnh trên AB để quan sát hai trung điểm đường chéo, rồi mở phản ví dụ hình thang cân và trường hợp góc vuông.',
          en: 'Shear top side AB to watch the diagonal midpoints, then test the isosceles trapezoid trap and the right-angle case.'
        },
        widget: 'm8-parallelogram/para-signs',
        tasks: [
          {
            id: 'shear',
            text: { vi: 'Kéo lệch cạnh trên AB của hình bình hành và kiểm tra hai trung điểm đường chéo luôn trùng nhau.', en: 'Shear top side AB and verify both diagonal midpoints always coincide.' },
            auto: true
          },
          {
            id: 'trap',
            text: { vi: 'Mở mẫu "Hình thang cân (bẫy)" để thấy AB // CD và AD = BC nhưng trung điểm hai đường chéo tách rời.', en: 'Open "Isosceles trapezoid (trap)" to see AB // CD and AD = BC yet separate diagonal midpoints.' },
            auto: true
          },
          {
            id: 'rect',
            text: { vi: 'Mở mẫu "Hình bình hành góc vuông" để thấy khi nào hai đường chéo AC = BD.', en: 'Open "Right-angle parallelogram" to see when diagonals AC = BD.' },
            auto: true
          }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              {
                text: {
                  vi: 'Hình bình hành có các cạnh đối song song nên các cạnh đối bằng nhau, các góc đối bằng nhau.',
                  en: 'A parallelogram has parallel opposite sides, so opposite sides are equal and opposite angles are equal.'
                },
                svg: picDef,
                alt: { vi: 'Hình bình hành ABCD có cạnh đối song song và bằng nhau, góc đối bằng nhau', en: 'Parallelogram ABCD with parallel equal opposite sides and equal opposite angles' }
              },
              {
                text: {
                  vi: 'Hai đường chéo cắt nhau tại trung điểm mỗi đường (OA = OC, OB = OD), nhưng nói chung không bằng nhau.',
                  en: 'Diagonals bisect each other (OA = OC, OB = OD), though in general AC ≠ BD.'
                },
                svg: picDiagonals,
                alt: { vi: 'Hai đường chéo AC và BD cắt nhau tại trung điểm O nhưng AC khác BD', en: 'Diagonals AC and BD bisect each other at O with AC ≠ BD' }
              },
              {
                text: {
                  vi: 'Dấu hiệu một cặp cạnh đối cần cặp song song đó bằng nhau; khác cặp có thể là hình thang cân.',
                  en: 'The one-pair test needs the parallel pair itself to be equal; mixing pairs can yield an isosceles trapezoid.'
                },
                svg: picSigns,
                alt: { vi: 'So sánh dấu hiệu đúng AB // CD, AB = CD với trường hợp bẫy hình thang cân', en: 'Comparing valid test AB // CD, AB = CD against the isosceles trapezoid trap' }
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              vi: 'Hai nhầm lẫn hay gặp: (1) Đường chéo hình bình hành cắt nhau tại trung điểm mỗi đường nhưng không bắt buộc bằng nhau; (2) Hai góc kề một cạnh bất kì bù nhau (180°), chỉ góc đối mới bằng nhau.',
              en: 'Two common traps: (1) Parallelogram diagonals bisect each other but need not be equal; (2) Adjacent angles are supplementary (180°), while only opposite angles are equal.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'm8pa-c1',
              type: 'mcq',
              kind: 'compute',
              prompt: {
                vi: 'Hình bình hành ABCD có Â = 70°. Số đo góc Ĉ và góc B̂ lần lượt bằng bao nhiêu?',
                en: 'In parallelogram ABCD, ∠A = 70°. What are ∠C and ∠B?'
              },
              explain: {
                vi: 'Trong hình bình hành, góc đối bằng nhau nên Ĉ = Â = 70°; hai góc kề cạnh AB bù nhau nên B̂ = 180° − 70° = 110°.',
                en: 'Opposite angles are equal so ∠C = ∠A = 70°; adjacent angles are supplementary so ∠B = 180° − 70° = 110°.'
              },
              options: [
                {
                  text: { vi: 'Ĉ = 70° và B̂ = 110°', en: '∠C = 70° and ∠B = 110°' },
                  correct: true,
                  feedback: { vi: 'Chính xác! Góc đối bằng nhau (70°), góc kề cạnh bù nhau (110°).', en: 'Correct! Opposite angles match (70°) and adjacent angles sum to 180° (110°).' }
                },
                {
                  text: { vi: 'Ĉ = 110° và B̂ = 70°', en: '∠C = 110° and ∠B = 70°' },
                  feedback: { vi: 'Góc Ĉ đối diện với Â nên Ĉ bằng Â, còn B̂ kề cạnh với Â nên bù với 70°.', en: '∠C is opposite ∠A so ∠C = ∠A, while ∠B is adjacent to ∠A, so it is supplementary to 70°.' }
                },
                {
                  text: { vi: 'Ĉ = 70° và B̂ = 70°', en: '∠C = 70° and ∠B = 70°' },
                  feedback: { vi: 'Nếu cả 4 góc đều bằng 70° thì tổng chỉ là 280°, không đủ 360°.', en: 'Four 70° angles would sum to only 280°, not 360°.' }
                }
              ]
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: picSummary,
          alt: { vi: 'Tóm tắt tính chất cạnh đối song song bằng nhau và đường chéo cắt tại trung điểm của hình bình hành', en: 'Summary of parallelogram opposite sides and bisecting diagonals' }
        },
        keyPoints: [
          {
            text: { vi: 'Cạnh đối song song, bằng nhau và các góc đối bằng nhau.', en: 'Opposite sides are parallel and equal; opposite angles are equal.' },
            svg: picDef,
            alt: { vi: 'Cạnh đối và góc đối hình bình hành', en: 'Opposite sides and angles' }
          },
          {
            text: { vi: 'Hai đường chéo cắt nhau tại trung điểm nhưng không cần bằng nhau.', en: 'Diagonals bisect each other but need not be equal.' },
            svg: picDiagonals,
            alt: { vi: 'Hai đường chéo cắt nhau tại trung điểm', en: 'Bisecting diagonals' }
          },
          {
            text: { vi: 'Dấu hiệu một cặp cạnh đối: cặp song song đó phải bằng nhau.', en: 'One-pair test requires the parallel pair itself to be equal.' },
            svg: picSigns,
            alt: { vi: 'Dấu hiệu một cặp cạnh đối song song và bằng nhau', en: 'One pair parallel and equal test' }
          }
        ],
        links: [
          {
            lesson: 'm8-quadrilaterals',
            note: {
              vi: 'Ôn lại tổng bốn góc 360° của tứ giác và các tính chất của hình thang cân.',
              en: 'Review the 360° angle sum of a quadrilateral and the properties of an isosceles trapezoid.'
            }
          },
          {
            lesson: 'm7-parallel',
            note: {
              vi: 'Ôn lại các cặp góc tạo bởi một đường thẳng cắt hai đường thẳng song song.',
              en: 'Review the angle pairs formed when a line crosses two parallel lines.'
            }
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'm8pa-p1',
            type: 'mcq',
            kind: 'compute',
            prompt: {
              vi: 'Hình bình hành ABCD có AB = 9 cm và BC = 6 cm. Chu vi của hình bình hành ABCD bằng bao nhiêu?',
              en: 'Parallelogram ABCD has AB = 9 cm and BC = 6 cm. What is its perimeter?'
            },
            explain: {
              vi: 'Các cạnh đối bằng nhau nên CD = AB = 9 cm và AD = BC = 6 cm. Chu vi bằng 2 × (9 + 6) = 30 cm.',
              en: 'Opposite sides are equal, so CD = 9 cm and AD = 6 cm. Perimeter = 2 × (9 + 6) = 30 cm.'
            },
            options: [
              {
                text: { vi: '15 cm', en: '15 cm' },
                feedback: { vi: '15 cm mới là nửa chu vi (AB + BC); cần nhân đôi cho cả bốn cạnh.', en: '15 cm is only half the perimeter (AB + BC); multiply by 2.' }
              },
              {
                text: { vi: '30 cm', en: '30 cm' },
                correct: true,
                feedback: { vi: 'Đúng! 2 × (9 + 6) = 30 cm.', en: 'Correct! 2 × (9 + 6) = 30 cm.' }
              },
              {
                text: { vi: '54 cm', en: '54 cm' },
                feedback: { vi: '9 × 6 = 54 là tích hai cạnh, không phải chu vi.', en: '9 × 6 = 54 is the product of two sides, not the perimeter.' }
              }
            ]
          },
          {
            id: 'm8pa-p2',
            type: 'mcq',
            kind: 'find-error',
            figure: {
              svg: picP2,
              alt: {
                vi: 'Tứ giác EFGH có EF song song HG, EF = 6 cm, HG = 10 cm, EH = FG = 5 cm',
                en: 'Quadrilateral EFGH with EF parallel to HG, EF = 6 cm, HG = 10 cm, EH = FG = 5 cm'
              }
            },
            prompt: {
              vi: 'Tứ giác EFGH có EF // HG, EF = 6 cm, HG = 10 cm và EH = FG = 5 cm. Nam kết luận EFGH là hình bình hành. Nam sai ở đâu?',
              en: 'Quadrilateral EFGH has EF // HG, EF = 6 cm, HG = 10 cm, and EH = FG = 5 cm. Nam concludes EFGH is a parallelogram. Where is Nam wrong?'
            },
            explain: {
              vi: 'Cặp cạnh song song là EF = 6 cm và HG = 10 cm, không bằng nhau. EH = FG = 5 cm chỉ là hai cạnh bên, nên EFGH là hình thang cân, không phải hình bình hành.',
              en: 'The parallel sides are EF = 6 cm and HG = 10 cm, which are not equal. EH = FG = 5 cm are only the legs, so EFGH is an isosceles trapezoid, not a parallelogram.'
            },
            options: [
              {
                text: { vi: 'Hai cạnh song song EF, HG không bằng nhau', en: 'The parallel sides EF and HG are not equal' },
                correct: true,
                feedback: { vi: 'Đúng! EF = 6 cm, HG = 10 cm. Cặp cạnh bằng nhau EH, FG lại không phải cặp đã biết song song.', en: 'Correct! EF = 6 cm and HG = 10 cm. The equal pair EH, FG is not the pair known to be parallel.' }
              },
              {
                text: { vi: 'Hai cạnh EH, FG phải dài bằng cạnh EF', en: 'Sides EH and FG must be as long as side EF' },
                feedback: { vi: 'Hình bình hành chỉ cần các cạnh đối bằng nhau; EH không phải cạnh đối của EF.', en: 'A parallelogram only needs equal opposite sides; EH is not opposite EF.' }
              },
              {
                text: { vi: 'Hai cạnh EH, FG phải vuông góc với HG', en: 'Sides EH and FG must be perpendicular to HG' },
                feedback: { vi: 'Hình bình hành không cần góc vuông. Hãy so sánh hai cạnh đã biết là song song.', en: 'A parallelogram needs no right angle. Compare the two sides known to be parallel.' }
              }
            ]
          },
          {
            id: 'm8pa-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Kéo lệch hình bình hành ABCD sao cho góc Â tăng thêm 15° mà ABCD vẫn là hình bình hành. Ba góc còn lại thay đổi thế nào?',
              en: 'Parallelogram ABCD is sheared so that ∠A grows by 15° while ABCD stays a parallelogram. How do the other three angles change?'
            },
            explain: {
              vi: 'Góc đối bằng nhau nên Ĉ tăng 15° cùng Â. Góc kề một cạnh bù nhau nên B̂ và D̂ cùng giảm 15°. Tổng vẫn là 360°.',
              en: 'Opposite angles are equal, so ∠C grows by 15° with ∠A. Adjacent angles are supplementary, so ∠B and ∠D each shrink by 15°. The total stays 360°.'
            },
            options: [
              {
                text: { vi: 'Ĉ tăng 15°, còn B̂ và D̂ giảm 15°', en: '∠C grows by 15°; ∠B and ∠D shrink by 15°' },
                correct: true,
                feedback: { vi: 'Đúng! Ĉ luôn bằng Â, còn B̂ và D̂ luôn bù với Â.', en: 'Correct! ∠C always equals ∠A, while ∠B and ∠D always stay supplementary to ∠A.' }
              },
              {
                text: { vi: 'Ĉ giảm 15°, còn B̂ và D̂ tăng 15°', en: '∠C shrinks by 15°; ∠B and ∠D grow by 15°' },
                feedback: { vi: 'Nếu vậy thì Â và Ĉ không còn bằng nhau, trái với tính chất hai góc đối.', en: 'Then ∠A and ∠C would no longer be equal, which breaks the opposite-angle property.' }
              },
              {
                text: { vi: 'Cả ba góc cùng giảm đi 5° mỗi góc', en: 'All three other angles shrink by 5° each' },
                feedback: { vi: 'Chia đều phần tăng giữ được tổng 360°, nhưng Ĉ sẽ không còn bằng Â.', en: 'Sharing the increase keeps the 360° total, but ∠C would no longer equal ∠A.' }
              }
            ]
          },
          {
            id: 'm8pa-p4',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Tứ giác lồi MNPQ có M̂ = 75°, N̂ = 105° và P̂ = 75°. Kết luận nào đúng?',
              en: 'Convex quadrilateral MNPQ has ∠M = 75°, ∠N = 105°, and ∠P = 75°. Which conclusion holds?'
            },
            explain: {
              vi: 'Q̂ = 360° − (75° + 105° + 75°) = 105°. Vậy M̂ = P̂ và N̂ = Q̂. Tứ giác có các góc đối bằng nhau là hình bình hành (Định lí 3).',
              en: '∠Q = 360° − (75° + 105° + 75°) = 105°. So ∠M = ∠P and ∠N = ∠Q. A quadrilateral with equal opposite angles is a parallelogram.'
            },
            options: [
              {
                text: { vi: 'MNPQ là hình bình hành', en: 'MNPQ is a parallelogram' },
                correct: true,
                feedback: { vi: 'Đúng! Q̂ = 360° − 255° = 105° = N̂, nên các góc đối bằng nhau.', en: 'Correct! ∠Q = 360° − 255° = 105° = ∠N, so opposite angles are equal.' }
              },
              {
                text: { vi: 'MNPQ là hình thang cân', en: 'MNPQ is an isosceles trapezoid' },
                feedback: { vi: 'Hình thang cân cần hai góc kề một đáy bằng nhau; ở đây các góc bằng nhau lại đối nhau.', en: 'An isosceles trapezoid needs equal angles on one base; here the equal angles are opposite each other.' }
              },
              {
                text: { vi: 'Chưa đủ dữ kiện để kết luận', en: 'There is not enough information' },
                feedback: { vi: 'Từ ba góc, ta tính được góc thứ tư. Hãy tính Q̂ rồi so sánh với N̂.', en: 'Three angles give you the fourth. Find ∠Q and compare it with ∠N.' }
              }
            ]
          },
          {
            id: 'm8pa-p5',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: picConnect,
              alt: {
                vi: 'Hình bình hành ABCD có đường chéo AC; góc 1 nằm giữa AB và AC tại A, góc 2 nằm giữa CD và AC tại C',
                en: 'Parallelogram ABCD with diagonal AC; angle 1 lies between AB and AC at A, angle 2 lies between CD and AC at C'
              }
            },
            prompt: {
              vi: 'Nhớ lại bài Hai đường thẳng song song (lớp 7): đường chéo AC của hình bình hành ABCD tạo ra hai góc Â₁ và Ĉ₂ như hình. Hai góc này có quan hệ gì?',
              en: 'Recall Parallel Lines (Grade 7): diagonal AC of parallelogram ABCD forms angles A₁ and C₂ as shown. How are these two angles related?'
            },
            explain: {
              vi: 'AB // CD nên Â₁ = Ĉ₂ (so le trong). Tương tự, AD // BC cho thêm một cặp góc so le trong; cùng với cạnh chung AC ta có ΔABC = ΔCDA (g.c.g), suy ra AB = CD và AD = BC.',
              en: 'AB // CD gives ∠A₁ = ∠C₂ (alternate interior). Likewise AD // BC gives a second pair; with shared side AC, ΔABC ≅ ΔCDA (ASA), so AB = CD and AD = BC.'
            },
            options: [
              {
                text: { vi: 'Bằng nhau, vì là hai góc so le trong', en: 'Equal, as alternate interior angles' },
                correct: true,
                feedback: { vi: 'Đúng! AB // CD và AC cắt cả hai, nên hai góc so le trong Â₁ và Ĉ₂ bằng nhau.', en: 'Correct! AB // CD and AC crosses both, so alternate interior angles A₁ and C₂ are equal.' }
              },
              {
                text: { vi: 'Bằng nhau, vì là hai góc đồng vị', en: 'Equal, as corresponding angles' },
                feedback: { vi: 'Hai góc này bằng nhau thật, nhưng chúng nằm giữa AB và CD, ở hai phía của AC, nên không đồng vị.', en: 'They are indeed equal, but they lie between AB and CD on opposite sides of AC, so they are not corresponding.' }
              },
              {
                text: { vi: 'Bù nhau, vì là hai góc trong cùng phía', en: 'Supplementary, as co-interior angles' },
                feedback: { vi: 'Hai góc trong cùng phía nằm cùng một phía của AC; Â₁ và Ĉ₂ nằm ở hai phía.', en: 'Co-interior angles lie on the same side of AC; A₁ and C₂ lie on opposite sides.' }
              }
            ]
          },
          {
            id: 'm8pa-p6',
            type: 'mcq',
            kind: 'compute',
            prompt: {
              vi: 'Hình bình hành ABCD có hai đường chéo cắt nhau tại O. Biết AB = 8 cm, BD = 10 cm và chu vi ΔOAB bằng 20 cm. Độ dài đoạn OA bằng bao nhiêu?',
              en: 'Diagonals of parallelogram ABCD meet at O. Given AB = 8 cm, BD = 10 cm, and perimeter of ΔOAB is 20 cm, what is OA?'
            },
            explain: {
              vi: 'Vì hai đường chéo cắt nhau tại trung điểm O nên OB = BD : 2 = 5 cm. Do chu vi ΔOAB là OA + OB + AB = 20 cm nên OA = 20 − 5 − 8 = 7 cm.',
              en: 'Since diagonals bisect at O, OB = BD / 2 = 5 cm. From perimeter OA + OB + AB = 20 cm, we get OA = 20 − 5 − 8 = 7 cm.'
            },
            options: [
              {
                text: { vi: '7 cm', en: '7 cm' },
                correct: true,
                feedback: { vi: 'Đúng! OB = 10 : 2 = 5 cm, nên OA = 20 − 8 − 5 = 7 cm.', en: 'Correct! OB = 10 / 2 = 5 cm, so OA = 20 − 8 − 5 = 7 cm.' }
              },
              {
                text: { vi: '2 cm', en: '2 cm' },
                feedback: { vi: '2 cm là do trừ cả đường chéo BD = 10 cm, trong khi chỉ được trừ OB = 5 cm.', en: '2 cm comes from subtracting the whole diagonal BD = 10 cm, when only OB = 5 cm should be subtracted.' }
              },
              {
                text: { vi: '14 cm', en: '14 cm' },
                feedback: { vi: '14 cm là độ dài cả đường chéo AC, còn đề bài hỏi nửa đường chéo OA.', en: '14 cm is the full diagonal AC; the question asks for OA.' }
              }
            ]
          }
        ]
      },
      apply: {
        intro: {
          vi: 'Vận dụng dấu hiệu nhận biết và tính chất hình bình hành vào một chiếc đèn học và một khung gỗ.',
          en: 'Apply parallelogram tests and properties to a desk lamp and a wooden frame.'
        },
        questions: [
          {
            id: 'm8pa-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Cánh tay đèn học là khung hình bình hành: hai thanh dài 30 cm, hai khớp đứng ở đế và ở đầu đèn dài 12 cm. Giả sử thợ lắp nhầm một thanh 32 cm. Khi nâng hạ đèn, điều gì xảy ra?',
              en: 'A desk lamp arm is a parallelogram frame: two 30 cm bars and two 12 cm upright joints, one at the base and one at the head. Suppose one bar is replaced by a 32 cm bar. What happens when the lamp is raised or lowered?'
            },
            explain: {
              vi: 'Khi hai thanh cùng 30 cm, các cạnh đối bằng nhau nên khung luôn là hình bình hành, khớp đầu đèn song song với khớp ở đế. Đổi một thanh thành 32 cm thì mất điều kiện đó và đầu đèn bị nghiêng.',
              en: 'With both bars 30 cm, opposite sides are equal, so the frame is always a parallelogram and the head joint stays parallel to the base joint. A 32 cm bar breaks this, and the head tilts.'
            },
            options: [
              {
                text: { vi: 'Đầu đèn bị nghiêng so với khớp ở đế', en: 'The lamp head tilts away from the base joint' },
                correct: true,
                feedback: { vi: 'Đúng! 30 cm ≠ 32 cm nên khung không còn là hình bình hành, hai khớp không còn song song.', en: 'Correct! 30 cm ≠ 32 cm, so the frame is no longer a parallelogram and the two joints are not parallel.' }
              },
              {
                text: { vi: 'Đầu đèn vẫn song song với khớp ở đế', en: 'The lamp head stays parallel to the base joint' },
                feedback: { vi: 'Hai khớp cùng dài 12 cm chưa đủ; cặp thanh kia cũng phải bằng nhau thì khung mới là hình bình hành.', en: 'Two equal 12 cm joints are not enough; the other pair of bars must be equal too.' }
              },
              {
                text: { vi: 'Cả cánh tay đèn bị khoá cứng', en: 'The whole lamp arm locks and cannot move' },
                feedback: { vi: 'Khung bốn khớp xoay vẫn cử động được; nó chỉ không giữ được hướng của đầu đèn.', en: 'A four-bar frame can still move; it just cannot hold the direction of the lamp head.' }
              }
            ]
          },
          {
            id: 'm8pa-a2',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Một thợ mộc ghim hai thanh gỗ AC và BD tại điểm O, với OA = OC = 25 cm và OB = OD = 18 cm. Tính AC, BD. Tứ giác ABCD là hình gì? Nếu xoay hai thanh quanh O thì ABCD có còn là hình đó không? Giải thích.',
              en: 'A carpenter pins two sticks AC and BD at point O, with OA = OC = 25 cm and OB = OD = 18 cm. Find AC and BD. What shape is quadrilateral ABCD? If the sticks turn about O, is ABCD still that shape? Explain.'
            },
            explain: {
              vi: 'AC = 2 × 25 = 50 cm, BD = 2 × 18 = 36 cm. O là trung điểm của cả AC và BD nên ABCD là hình bình hành. Khi xoay, O vẫn là trung điểm của hai thanh nên ABCD vẫn là hình bình hành, chỉ các góc và cạnh thay đổi (miễn là hai thanh không nằm trùng nhau).',
              en: 'AC = 2 × 25 = 50 cm and BD = 2 × 18 = 36 cm. O is the midpoint of both sticks, so ABCD is a parallelogram. As the sticks turn, O stays the midpoint of both, so ABCD is still a parallelogram; only its angles and sides change (as long as the sticks do not line up).'
            },
            model: {
              vi: 'AC = 2 × 25 = 50 cm và BD = 2 × 18 = 36 cm. Vì O là trung điểm của cả AC và BD nên ABCD là hình bình hành (Định lí 3). Khi xoay hai thanh quanh O, OA = OC và OB = OD không đổi, nên ABCD vẫn là hình bình hành, chỉ các góc và cạnh thay đổi.',
              en: 'AC = 2 × 25 = 50 cm and BD = 2 × 18 = 36 cm. O is the midpoint of both AC and BD, so ABCD is a parallelogram. When the sticks turn about O, OA = OC and OB = OD do not change, so ABCD is still a parallelogram; only its angles and sides change.'
            },
            points: [
              { vi: 'Tính đúng AC = 50 cm và BD = 36 cm.', en: 'Compute AC = 50 cm and BD = 36 cm.' },
              { vi: 'Kết luận ABCD là hình bình hành vì hai đường chéo cắt nhau tại trung điểm mỗi đường.', en: 'Conclude ABCD is a parallelogram because its diagonals bisect each other.' },
              { vi: 'Giải thích khi xoay, O vẫn là trung điểm hai thanh nên ABCD vẫn là hình bình hành.', en: 'Explain that O stays the midpoint of both sticks as they turn, so ABCD is still a parallelogram.' }
            ]
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'm8pa-r1',
            front: { vi: 'Định nghĩa hình bình hành?', en: 'Definition of a parallelogram?' },
            back: { vi: 'Tứ giác có các cạnh đối song song (AB // CD và AD // BC).', en: 'A quadrilateral with both pairs of opposite sides parallel.' }
          },
          {
            id: 'm8pa-r2',
            front: { vi: 'Ba tính chất chính của hình bình hành (Định lí 1)?', en: 'Three main properties of a parallelogram?' },
            back: { vi: 'Các cạnh đối bằng nhau; các góc đối bằng nhau; hai đường chéo cắt nhau tại trung điểm mỗi đường.', en: 'Opposite sides equal; opposite angles equal; diagonals bisect each other.' }
          },
          {
            id: 'm8pa-r3',
            front: { vi: 'Quan hệ giữa hai góc kề một cạnh bất kì của hình bình hành?', en: 'Relationship between two adjacent angles of a parallelogram?' },
            back: { vi: 'Hai góc kề một cạnh luôn bù nhau (tổng bằng 180°).', en: 'They are supplementary (sum to 180°).' }
          },
          {
            id: 'm8pa-r4',
            front: { vi: 'Năm dấu hiệu nhận biết hình bình hành?', en: 'Five tests to prove a quadrilateral is a parallelogram?' },
            back: { vi: '2 cặp cạnh đối song song; 2 cặp cạnh đối bằng nhau; 1 cặp cạnh đối vừa song song vừa bằng nhau; các góc đối bằng nhau; 2 đường chéo cắt nhau tại trung điểm mỗi đường.', en: 'Both pairs parallel; both pairs equal; one pair both parallel and equal; opposite angles equal; diagonals bisect each other.' }
          },
          {
            id: 'm8pa-r5',
            front: { vi: 'Hai đường chéo hình bình hành có luôn bằng nhau không?', en: 'Are parallelogram diagonals always equal?' },
            back: { vi: 'Không! Chúng chỉ cắt nhau tại trung điểm mỗi đường; chỉ bằng nhau khi hình bình hành có góc vuông.', en: 'No! They bisect each other, and are equal only when the parallelogram has right angles.' }
          },
          {
            id: 'm8pa-r6',
            front: { vi: 'Vì sao AB // CD và AD = BC chưa đủ kết luận hình bình hành?', en: 'Why are AB // CD and AD = BC insufficient for a parallelogram?' },
            back: { vi: 'Vì cặp song song khác cặp bằng nhau — hình thang cân cũng thoả mãn điều kiện đó.', en: 'The parallel pair differs from the equal pair — an isosceles trapezoid also satisfies that.' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
