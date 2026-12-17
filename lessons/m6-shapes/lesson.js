/* Lesson: m6-shapes — Hình phẳng trong thực tiễn: chu vi và diện tích (Toán 6 KNTT · Chương IV Bài 18–20). */
(function (root) {
  'use strict';
  var T = root.KL.svg.t;
  var card = root.KL.svg.card;

  /* Hook figure (distinct from all why-chain figures): rectangle 6x4 pushed into parallelogram 6x4 with h=3.
   * Exact scale: 1 m = 22 px.
   * Rect: x=20..152 (w=132=6m), y=38..126 (h=88=4m).
   * Para: base (188,126)-(320,126) (132px=6m), h=66px (3m), slant=88px (4m) => dx = sqrt(88^2-66^2)=58.2px.
   * Top edge: (246.2,60)-(378.2,60). */
  var picHook = card([
    '<rect x="20" y="38" width="132" height="88" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.2"/>',
    '<text x="86" y="30" text-anchor="middle" font-size="18" font-weight="700" fill="#1d4ed8">6 m</text>',
    '<text x="42" y="88" text-anchor="middle" font-size="18" font-weight="700" fill="#1d4ed8">4 m</text>',
    '<text x="86" y="150" text-anchor="middle" font-size="18" font-weight="700" fill="#1e3a8a">S = 24 m²</text>',

    '<polygon points="188,126 320,126 378.2,60 246.2,60" fill="#d1fae5" stroke="#0f766e" stroke-width="2.2"/>',
    '<line x1="246.2" y1="60" x2="246.2" y2="126" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="5 3"/>',
    '<rect x="246.2" y="114" width="12" height="12" fill="none" stroke="#dc2626" stroke-width="1.6"/>',
    '<text x="312" y="50" text-anchor="middle" font-size="18" font-weight="700" fill="#0f766e">6 m</text>',
    '<text x="206" y="86" text-anchor="middle" font-size="18" font-weight="700" fill="#0f766e">4 m</text>',
    '<text x="274" y="102" text-anchor="middle" font-size="18" font-weight="700" fill="#dc2626">h=3 m</text>',
    '<text x="284" y="150" text-anchor="middle" font-size="18" font-weight="700" fill="#dc2626">S = ? m²</text>',

    T(200, 186, 'Đẩy nghiêng: C và S đổi sao?', 'Tilt frame: how do C and S change?', { size: 18, weight: 700, fill: '#334155' })
  ].join(''), 222);

  /* Chain 1: Equilateral triangle (s=80, h=69.3), square (s=76), regular hexagon (r=44). */
  var picRegular = card([
    /* Equilateral triangle: center x=68, base y=112, top (68, 42.7), left (28,112), right (108,112) */
    '<polygon points="68,42.7 28,112 108,112" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.2"/>',
    '<text x="68" y="138" text-anchor="middle" font-size="18" font-weight="700" fill="#1d4ed8">60°</text>',
    T(68, 162, 'Tam giác đều', 'Eq. triangle', { size: 18, fill: '#334155' }),

    /* Square: x=156..232, y=36..112 */
    '<rect x="156" y="36" width="76" height="76" fill="#ecfdf5" stroke="#0f766e" stroke-width="2.2"/>',
    '<rect x="156" y="100" width="12" height="12" fill="none" stroke="#0f766e" stroke-width="1.6"/>',
    '<text x="194" y="138" text-anchor="middle" font-size="18" font-weight="700" fill="#0f766e">90°</text>',
    T(194, 162, 'Hình vuông', 'Square', { size: 18, fill: '#334155' }),

    /* Regular hexagon: center (322, 74), radius 44 => vertices at 0,60,120,180,240,300 deg */
    '<polygon points="366,74 344,112.1 300,112.1 278,74 300,35.9 344,35.9" fill="#fef3c7" stroke="#d97706" stroke-width="2.2"/>',
    '<line x1="278" y1="74" x2="366" y2="74" stroke="#d97706" stroke-width="1.4" stroke-dasharray="4 3"/>',
    '<line x1="300" y1="35.9" x2="344" y2="112.1" stroke="#d97706" stroke-width="1.4" stroke-dasharray="4 3"/>',
    '<line x1="344" y1="35.9" x2="300" y2="112.1" stroke="#d97706" stroke-width="1.4" stroke-dasharray="4 3"/>',
    '<text x="322" y="138" text-anchor="middle" font-size="18" font-weight="700" fill="#b45309">120°</text>',
    T(322, 162, 'Lục giác đều', 'Reg. hexagon', { size: 18, fill: '#334155' })
  ].join(''), 194);

  /* Chain 2: Parallelogram cut-and-move proof of S = a * h.
   * Base a=160 (x=70..230, y=126), height h=76 (y=50..126), shift dx=48 => top (118,50)..(278,50). */
  var picRectPara = card([
    '<polygon points="70,126 118,126 118,50" fill="#fde68a" stroke="#d97706" stroke-width="1.8"/>',
    '<polygon points="118,126 230,126 278,50 118,50" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>',
    '<polygon points="230,126 278,126 278,50" fill="#fef3c7" stroke="#d97706" stroke-width="1.8" stroke-dasharray="5 3"/>',
    '<line x1="118" y1="50" x2="118" y2="126" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="5 3"/>',
    '<rect x="118" y="114" width="12" height="12" fill="none" stroke="#dc2626" stroke-width="1.6"/>',
    '<text x="174" y="150" text-anchor="middle" font-size="18" font-weight="700" fill="#1d4ed8">a</text>',
    '<text x="136" y="96" font-size="18" font-weight="700" fill="#dc2626">h</text>',
    '<text x="200" y="34" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">S = a · h   ·   C = 2(a + b)</text>',
    T(200, 184, 'Cắt ghép thành hình chữ nhật a×h', 'Cut & move → a × h rectangle', { size: 18, fill: '#334155' })
  ].join(''), 220);

  /* Chain 3: Rhombus with perpendicular diagonals d1=160, d2=96 centered at (200, 82). */
  var picRhombus = card([
    '<polygon points="200,34 280,82 200,130 120,82" fill="#ecfdf5" stroke="#0f766e" stroke-width="2.4"/>',
    '<line x1="120" y1="82" x2="280" y2="82" stroke="#1d4ed8" stroke-width="2" stroke-dasharray="5 3"/>',
    '<line x1="200" y1="34" x2="200" y2="130" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 3"/>',
    '<rect x="200" y="70" width="12" height="12" fill="none" stroke="#0f172a" stroke-width="1.6"/>',
    '<text x="158" y="74" text-anchor="middle" font-size="18" font-weight="700" fill="#1d4ed8">d₁</text>',
    '<text x="218" y="58" font-size="18" font-weight="700" fill="#dc2626">d₂</text>',
    '<text x="254" y="54" font-size="18" font-weight="700" fill="#0f766e">m</text>',
    '<text x="200" y="160" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">C = 4m   ·   S = ½ · d₁ · d₂</text>',
    T(200, 192, '4 cạnh bằng nhau; chéo vuông góc', '4 equal sides; perp. diagonals', { size: 18, fill: '#334155' })
  ].join(''), 226);

  /* Chain 4: Isosceles trapezoid: top base a=112 (x=144..256, y=42), bottom b=224 (x=88..312, y=126), h=84. */
  var picTrapezoid = card([
    '<polygon points="144,42 256,42 312,126 88,126" fill="#fef3c7" stroke="#d97706" stroke-width="2.4"/>',
    '<line x1="144" y1="42" x2="144" y2="126" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="5 3"/>',
    '<rect x="144" y="114" width="12" height="12" fill="none" stroke="#dc2626" stroke-width="1.6"/>',
    '<text x="200" y="34" text-anchor="middle" font-size="18" font-weight="700" fill="#92400e">a</text>',
    '<text x="200" y="148" text-anchor="middle" font-size="18" font-weight="700" fill="#92400e">b</text>',
    '<text x="160" y="92" font-size="18" font-weight="700" fill="#dc2626">h</text>',
    '<text x="102" y="84" font-size="18" font-weight="700" fill="#b45309">c</text>',
    '<text x="292" y="84" font-size="18" font-weight="700" fill="#b45309">c</text>',
    '<text x="200" y="176" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">S = ½ · (a + b) · h</text>',
    T(200, 206, 'Hai đáy //; cạnh bên bằng nhau', 'Parallel bases; equal legs', { size: 18, fill: '#334155' })
  ].join(''), 240);

  /* Practice 1 figure: exact rhombus with d1=8 cm (160 px), d2=6 cm (120 px) centered at (200, 82). */
  var picP1 = card([
    '<polygon points="200,22 280,82 200,142 120,82" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.4"/>',
    '<line x1="120" y1="82" x2="280" y2="82" stroke="#0f766e" stroke-width="2" stroke-dasharray="5 3"/>',
    '<line x1="200" y1="22" x2="200" y2="142" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 3"/>',
    '<rect x="200" y="70" width="12" height="12" fill="none" stroke="#0f172a" stroke-width="1.6"/>',
    '<text x="150" y="74" text-anchor="middle" font-size="18" font-weight="700" fill="#0f766e">8 cm</text>',
    '<text x="234" y="54" text-anchor="middle" font-size="18" font-weight="700" fill="#dc2626">6 cm</text>',
    T(200, 176, 'Tính S hình thoi: d₁=8, d₂=6 cm', 'Rhombus area: d₁=8, d₂=6 cm', { size: 18, weight: 700, fill: '#1e3a8a' })
  ].join(''), 210);

  /* Connect figure (m6sh-p6): Tiling a 6 m x 4 m floor with 50 cm x 50 cm square tiles (connecting m5-area-units).
   * Exact scale: floor 6m x 4m => 180px x 120px (1m = 30px), x=40..220, y=30..150. Tile 50cm=0.5m => 15px x 15px! */
  var picConnect = card([
    '<rect x="40" y="30" width="180" height="120" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.2"/>',
    '<rect x="40" y="30" width="15" height="15" fill="#f59e0b" stroke="#92400e" stroke-width="1.2"/>',
    '<text x="130" y="22" text-anchor="middle" font-size="18" font-weight="700" fill="#1d4ed8">6 m</text>',
    '<text x="20" y="96" text-anchor="middle" font-size="18" font-weight="700" fill="#1d4ed8">4 m</text>',
    '<rect x="264" y="42" width="60" height="60" fill="#fef3c7" stroke="#d97706" stroke-width="2.2"/>',
    '<text x="294" y="126" text-anchor="middle" font-size="18" font-weight="700" fill="#92400e">50 cm</text>',
    T(294, 72, '1 viên', '1 tile', { size: 18, weight: 700, fill: '#b45309' }),
    T(200, 184, 'Đổi 1 m² = 10 000 cm² rồi chia!', 'Convert 1 m² = 10 000 cm² first!', { size: 18, weight: 700, fill: '#b91c1c' })
  ].join(''), 220);

  /* Summary diagram: 3 stacked boxes. */
  var picSummary = card([
    '<rect x="12" y="10" width="376" height="92" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>',
    T(200, 34, 'Tam giác đều, vuông, lục giác đều', 'Eq. triangle, square, hexagon', { size: 18, weight: 700, fill: '#1d4ed8' }),
    T(200, 74, 'Vuông: C=4a, S=a²; 60°, 90°, 120°', 'Square: C=4a, S=a²; 60°,90°,120°', { size: 18, fill: '#1e293b' }),

    '<rect x="12" y="112" width="376" height="92" rx="10" fill="#ecfdf5" stroke="#0f766e" stroke-width="1.6"/>',
    T(200, 136, 'Hình chữ nhật & hình bình hành', 'Rectangle & parallelogram', { size: 18, weight: 700, fill: '#0f766e' }),
    T(200, 176, 'C=2(a+b); S_hcn=ab, S_hbh=a·h', 'C=2(a+b); S_rect=ab, S_para=a·h', { size: 18, fill: '#1e293b' }),

    '<rect x="12" y="214" width="376" height="92" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>',
    T(200, 238, 'Hình thoi & hình thang cân', 'Rhombus & isosceles trapezoid', { size: 18, weight: 700, fill: '#92400e' }),
    T(200, 278, 'S_thoi=½d₁d₂; S_thang=½(a+b)h', 'S_rhom=½d₁d₂; S_trap=½(a+b)h', { size: 18, fill: '#1e293b' })
  ].join(''), 318);

  root.KL.registerLesson({
    id: 'm6-shapes',
    version: 1,
    minutes: 35,
    summary: {
      vi: 'Đẩy nghiêng khung gỗ hình chữ nhật thành hình bình hành: chu vi giữ nguyên, nhưng vì sao diện tích lại nhỏ đi?',
      en: 'Tilt a rectangular wooden frame into a parallelogram: the perimeter stays the same, so why does the area shrink?'
    },
    terms: [
      { vi: 'tam giác đều, hình vuông, lục giác đều', en: 'equilateral triangle, square, regular hexagon' },
      { vi: 'hình bình hành', en: 'parallelogram' },
      { vi: 'hình thoi', en: 'rhombus' },
      { vi: 'hình thang cân', en: 'isosceles trapezoid' },
      { vi: 'chu vi và diện tích', en: 'perimeter and area' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Chu vi và diện tích tứ giác', en: 'Perimeter and area of quadrilaterals' }, url: 'https://www.youtube.com/watch?v=BqbSUW8Yj8o' },
      { kind: 'video', lang: 'vi', source: 'THẦY LIÊM', verified: '2026-12-17', title: { vi: 'Tam giác đều, hình vuông, lục giác đều', en: 'Equilateral triangles, squares, hexagons' }, url: 'https://www.youtube.com/watch?v=il49HXOz-1A' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Bài giảng chu vi, diện tích', en: 'Lesson on perimeter and area' }, url: 'https://www.youtube.com/watch?v=XrtKLBBIuXY' },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Area of parallelogram rhombus and trapezoid visual proof', en: 'Area of parallelogram rhombus and trapezoid visual proof' },
        url: 'https://www.youtube.com/results?search_query=area+of+parallelogram+rhombus+trapezoid+visual+proof'
      },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Perimeter vs area real world tiling problems', en: 'Perimeter vs area real world tiling problems' },
        url: 'https://www.youtube.com/results?search_query=perimeter+vs+area+tiling+floor+word+problems'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Một khung gỗ hình chữ nhật có hai cạnh 6 m và 4 m (diện tích 24 m²). Em đẩy nghiêng khung thành hình bình hành giữ nguyên độ dài cạnh 6 m và 4 m, lúc này chiều cao chỉ còn 3 m.',
          en: 'A rectangular wooden frame has sides 6 m and 4 m (area 24 m²). Tilting it into a parallelogram keeps sides 6 m and 4 m, while its height drops to 3 m.'
        },
        prompt: {
          vi: 'Khi đẩy nghiêng khung gỗ, chu vi và diện tích thay đổi như thế nào?',
          en: 'When tilting the frame, how do perimeter and area change?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'Khung gỗ hình chữ nhật 6 m nhân 4 m đẩy nghiêng thành hình bình hành chiều cao 3 m',
            en: 'A 6 m by 4 m rectangular frame tilted into a parallelogram of height 3 m'
          }
        },
        options: [
          { text: { vi: 'Chu vi và diện tích đều giữ nguyên (20 m và 24 m²) vì cạnh không đổi', en: 'Both perimeter and area stay unchanged (20 m and 24 m²) since sides stay equal' } },
          { text: { vi: 'Chu vi giữ nguyên 20 m, nhưng diện tích giảm xuống 18 m² vì chiều cao còn 3 m', en: 'Perimeter stays 20 m, but area drops to 18 m² because height is now 3 m' } },
          { text: { vi: 'Chu vi giảm còn 18 m, còn diện tích vẫn bằng 24 m²', en: 'Perimeter drops to 18 m, while area remains 24 m²' } }
        ],
        answer: 1,
        reveal: {
          vi: 'Chính xác! Độ dài bốn thanh gỗ không đổi nên chu vi vẫn là 2 × (6 + 4) = 20 m. Nhưng diện tích hình bình hành tính theo chiều cao vuông góc: 6 × 3 = 18 m², nhỏ hơn 24 m²!',
          en: 'Exactly! The four wooden bars keep the same lengths so perimeter stays 2 × (6 + 4) = 20 m. Yet parallelogram area uses perpendicular height: 6 × 3 = 18 m², smaller than 24 m²!'
        }
      },

      explore: {
        intro: {
          vi: 'Kéo thanh trượt để lát ô vuông lên hình chữ nhật hoặc hình bình hành, bấm nút cắt-ghép để thấy vì sao diện tích hình bình hành bằng a × h.',
          en: 'Slide the dimensions to tile a rectangle or parallelogram, and toggle cut-and-move to see why parallelogram area equals a × h.'
        },
        widget: 'm6-shapes/tiling-lab',
        tasks: [
          {
            id: 'resize-rect',
            text: { vi: 'Ở chế độ Hình chữ nhật, kéo cạnh a hoặc b để đếm tổng số ô vuông bằng a × b.', en: 'In Rectangle mode, slide side a or b to see total squares equal a × b.' },
            auto: true
          },
          {
            id: 'switch-para',
            text: { vi: 'Chuyển sang chế độ Hình bình hành và quan sát chiều cao h vuông góc với đáy a.', en: 'Switch to Parallelogram mode and observe height h perpendicular to base a.' },
            auto: true
          },
          {
            id: 'cut-move',
            text: { vi: 'Bấm "Cắt ghép thành hình chữ nhật" để thấy hai hình có đúng cùng diện tích a × h.', en: 'Click "Cut & move to rectangle" to see both shapes share exact area a × h.' },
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
                  vi: 'Tam giác đều (3 cạnh bằng nhau, góc 60°), hình vuông (4 cạnh, góc 90°), lục giác đều (6 cạnh, góc 120°).',
                  en: 'Equilateral triangle (3 equal sides, 60°), square (4 sides, 90°), regular hexagon (6 sides, 120°).'
                },
                svg: picRegular,
                alt: { vi: 'Tam giác đều, hình vuông và hình lục giác đều cùng số đo góc', en: 'Equilateral triangle, square, and regular hexagon with angle measures' }
              },
              {
                text: {
                  vi: 'Hình chữ nhật có S = ab; hình bình hành cắt ghép thành hình chữ nhật nên S = ah.',
                  en: 'Rectangle has S = ab; parallelogram cuts into a rectangle, so S = ah.'
                },
                svg: picRectPara,
                alt: { vi: 'Chứng minh diện tích hình bình hành S = a nhân h bằng cách cắt ghép tam giác', en: 'Cut-and-move proof that parallelogram area equals a × h' }
              },
              {
                text: {
                  vi: 'Hình thoi có 4 cạnh bằng nhau m, hai đường chéo vuông góc: C = 4m, S = ½d₁d₂.',
                  en: 'A rhombus has 4 equal sides m and perpendicular diagonals: C = 4m and S = ½ · d₁ · d₂.'
                },
                svg: picRhombus,
                alt: { vi: 'Hình thoi với cạnh m và hai đường chéo vuông góc d1, d2', en: 'Rhombus with side m and perpendicular diagonals d1, d2' }
              },
              {
                text: {
                  vi: 'Hình thang cân có hai đáy song song, hai cạnh bên bằng nhau và S = ½(a + b)h.',
                  en: 'An isosceles trapezoid has parallel bases, equal legs, and S = ½(a + b)h.'
                },
                svg: picTrapezoid,
                alt: { vi: 'Hình thang cân với hai đáy a, b, cạnh bên c và chiều cao h', en: 'Isosceles trapezoid with bases a, b, legs c, and height h' }
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              vi: 'Ba lỗi hay gặp: (1) nhân cạnh bên thay chiều cao h ở hình bình hành; (2) quên ½ ở hình thoi, hình thang; (3) quên đổi 1 m² = 10 000 cm².',
              en: 'Three traps: (1) using slant side instead of height h for parallelograms; (2) dropping ½ in rhombus/trapezoid; (3) forgetting 1 m² = 10 000 cm².'
            }
          },
          {
            type: 'check',
            question: {
              id: 'm6sh-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Một hình bình hành có cạnh đáy 10 cm, cạnh bên 6 cm và chiều cao ứng với cạnh đáy là 5 cm. Diện tích hình bình hành đó là bao nhiêu?',
                en: 'A parallelogram has base 10 cm, slant side 6 cm, and height 5 cm to that base. What is its area?'
              },
              explain: {
                vi: 'Diện tích hình bình hành bằng cạnh đáy nhân chiều cao tương ứng: S = 10 × 5 = 50 cm² (không nhân với cạnh bên 6 cm).',
                en: 'Parallelogram area equals base times perpendicular height: S = 10 × 5 = 50 cm² (not the 6 cm slant side).'
              },
              options: [
                {
                  text: { vi: '50 cm²', en: '50 cm²' },
                  correct: true,
                  feedback: { vi: 'Chuẩn xác! Luôn lấy cạnh đáy nhân chiều cao vuông góc: 10 × 5 = 50 cm².', en: 'Exact! Always multiply base by perpendicular height: 10 × 5 = 50 cm².' }
                },
                {
                  text: { vi: '60 cm²', en: '60 cm²' },
                  feedback: { vi: '60 = 10 × 6 là nhân với cạnh bên bị nghiêng; chỉ hình chữ nhật mới nhân hai cạnh kề.', en: '60 = 10 × 6 uses the tilted side; only rectangles multiply adjacent sides.' }
                },
                {
                  text: { vi: '32 cm²', en: '32 cm²' },
                  feedback: { vi: '32 cm là chu vi 2 × (10 + 6), không phải diện tích.', en: '32 cm is the perimeter 2 × (10 + 6), not the area.' }
                }
              ]
            }
          }
        ]
      },

      summary: {
        figure: {
          svg: picSummary,
          alt: { vi: 'Tóm tắt tính chất, chu vi và diện tích các hình phẳng lớp 6', en: 'Summary of properties, perimeter, and area of Grade 6 plane shapes' }
        },
        keyPoints: [
          {
            text: { vi: 'Tam giác đều (60°), hình vuông (90°), lục giác đều (120°).', en: 'Equilateral triangle (60°), square (90°), regular hexagon (120°).' },
            svg: picRegular,
            alt: { vi: 'Các hình đều', en: 'Regular shapes' }
          },
          {
            text: { vi: 'Hình bình hành: C = 2(a + b) và S = a · h.', en: 'Parallelogram: C = 2(a + b) and S = a · h.' },
            svg: picRectPara,
            alt: { vi: 'Hình chữ nhật và hình bình hành', en: 'Rectangle and parallelogram' }
          },
          {
            text: { vi: 'Hình thoi: C = 4m và S = ½ · d₁ · d₂.', en: 'Rhombus: C = 4m and S = ½ · d₁ · d₂.' },
            svg: picRhombus,
            alt: { vi: 'Hình thoi', en: 'Rhombus' }
          },
          {
            text: { vi: 'Hình thang cân: S = ½ · (a + b) · h.', en: 'Isosceles trapezoid: S = ½ · (a + b) · h.' },
            svg: picTrapezoid,
            alt: { vi: 'Hình thang cân', en: 'Isosceles trapezoid' }
          }
        ],
        links: [
          {
            lesson: 'm6-symmetry',
            note: {
              vi: 'Hình vuông, hình thoi, hình lục giác đều và hình thang cân đều có trục đối xứng (nhiều hình còn có tâm đối xứng).',
              en: 'Squares, rhombuses, regular hexagons, and isosceles trapezoids all have symmetry axes.'
            }
          },
          {
            lesson: 'm5-area-units',
            note: {
              vi: 'Bài toán lát nền luôn cần đổi đơn vị diện tích chuẩn xác: 1 m² = 100 dm² = 10 000 cm².',
              en: 'Floor tiling problems rely on area unit conversion: 1 m² = 100 dm² = 10 000 cm².'
            }
          }
        ]
      },

      practice: {
        questions: [
          {
            id: 'm6sh-p1',
            type: 'mcq',
            kind: 'compute',
            figure: {
              svg: picP1,
              alt: { vi: 'Hình thoi có hai đường chéo vuông góc dài 8 cm và 6 cm', en: 'Rhombus with perpendicular diagonals 8 cm and 6 cm' }
            },
            prompt: {
              vi: 'Tính diện tích của hình thoi có độ dài hai đường chéo lần lượt là 8 cm và 6 cm.',
              en: 'Find the area of a rhombus whose diagonals measure 8 cm and 6 cm.'
            },
            explain: {
              vi: 'Áp dụng công thức diện tích hình thoi: S = ½ × d₁ × d₂ = ½ × 8 × 6 = 24 cm².',
              en: 'Using the rhombus area formula: S = ½ × d₁ × d₂ = ½ × 8 × 6 = 24 cm².'
            },
            options: [
              {
                text: { vi: '14 cm²', en: '14 cm²' },
                feedback: { vi: '14 là tổng 8 + 6; diện tích hình thoi lấy nửa tích hai đường chéo.', en: '14 is the sum 8 + 6; rhombus area takes half the product of diagonals.' }
              },
              {
                text: { vi: '24 cm²', en: '24 cm²' },
                correct: true,
                feedback: { vi: 'Đúng rồi! ½ × 8 × 6 = 24 cm².', en: 'Right! ½ × 8 × 6 = 24 cm².' }
              },
              {
                text: { vi: '48 cm²', en: '48 cm²' },
                feedback: { vi: '48 = 8 × 6 là diện tích hình chữ nhật bao ngoài hình thoi; em quên chia 2!', en: '48 = 8 × 6 is the bounding rectangle; you forgot to divide by 2!' }
              }
            ]
          },
          {
            id: 'm6sh-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Nam tính diện tích hình thang cân có hai đáy 6 cm, 10 cm và chiều cao 4 cm như sau: S = (6 + 10) × 4 = 64 cm². Nam sai ở đâu?',
              en: 'Nam computed the area of a trapezoid with bases 6 cm, 10 cm and height 4 cm as S = (6 + 10) × 4 = 64 cm². What is Nam’s error?'
            },
            explain: {
              vi: 'Công thức diện tích hình thang là S = ½ · (a + b) · h. Nam quên chia cho 2; kết quả đúng là (6 + 10) × 4 : 2 = 32 cm².',
              en: 'Trapezoid area is S = ½ · (a + b) · h. Nam forgot to divide by 2; the true area is (6 + 10) × 4 : 2 = 32 cm².'
            },
            options: [
              {
                text: { vi: 'Nam cộng sai hai đáy 6 + 10', en: 'Nam added bases 6 + 10 wrongly' },
                feedback: { vi: '6 + 10 = 16 là phép cộng đúng; lỗi nằm ở công thức thiếu chia 2.', en: '6 + 10 = 16 is right; the formula is missing division by 2.' }
              },
              {
                text: { vi: 'Nam quên chia cho 2; diện tích đúng là 32 cm²', en: 'Nam forgot to divide by 2; true area is 32 cm²' },
                correct: true,
                feedback: { vi: 'Bắt lỗi trúng phóc! Ghép hai hình thang giống hệt nhau mới ra hình bình hành diện tích 64 cm².', en: 'Great catch! Two identical trapezoids make a 64 cm² parallelogram, so one is 32 cm².' }
              },
              {
                text: { vi: 'Nam phải nhân hai đáy 6 × 10 rồi nhân 4', en: 'Nam should multiply 6 × 10 then multiply by 4' },
                feedback: { vi: 'Diện tích hình thang dùng tổng hai đáy (a + b), không phải tích a × b.', en: 'Trapezoid area uses the sum of bases (a + b), not their product.' }
              }
            ]
          },
          {
            id: 'm6sh-p3',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Trong các tứ giác đã học (hình chữ nhật, hình bình hành, hình thoi, hình vuông), hai hình nào luôn có hai đường chéo vuông góc với nhau?',
              en: 'Among rectangles, parallelograms, rhombuses, and squares, which two always have perpendicular diagonals?'
            },
            explain: {
              vi: 'Hình thoi và hình vuông (cũng là một hình thoi đặc biệt có góc vuông) luôn có hai đường chéo vuông góc nhau.',
              en: 'Rhombuses and squares (a special rhombus with right angles) always have perpendicular diagonals.'
            },
            options: [
              {
                text: { vi: 'Hình chữ nhật và hình bình hành', en: 'Rectangle and parallelogram' },
                feedback: { vi: 'Hình chữ nhật có hai đường chéo bằng nhau nhưng chỉ vuông góc khi nó là hình vuông.', en: 'Rectangles have equal diagonals, only perpendicular when it is a square.' }
              },
              {
                text: { vi: 'Hình thoi và hình vuông', en: 'Rhombus and square' },
                correct: true,
                feedback: { vi: 'Chính xác! Cả hai hình đều có bốn cạnh bằng nhau và hai đường chéo vuông góc.', en: 'Correct! Both have four equal sides and perpendicular diagonals.' }
              },
              {
                text: { vi: 'Hình thang cân và hình chữ nhật', en: 'Isosceles trapezoid and rectangle' },
                feedback: { vi: 'Cả hai hình này có hai đường chéo bằng nhau, nhưng không nhất thiết vuông góc.', en: 'Both have equal diagonals, not necessarily perpendicular ones.' }
              }
            ]
          },
          {
            id: 'm6sh-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Nếu tăng gấp đôi cả chiều dài lẫn chiều rộng của một hình chữ nhật thì chu vi và diện tích thay đổi như thế nào?',
              en: 'If both length and width of a rectangle double, how do its perimeter and area change?'
            },
            explain: {
              vi: 'Chu vi mới: 2(2a + 2b) = 2 · [2(a + b)] (gấp 2 lần). Diện tích mới: (2a) · (2b) = 4ab (gấp 4 lần).',
              en: 'New perimeter: 2(2a + 2b) = 2 · [2(a + b)] (doubles). New area: (2a)(2b) = 4ab (quadruples).'
            },
            options: [
              {
                text: { vi: 'Chu vi gấp 2 lần, diện tích gấp 2 lần', en: 'Perimeter doubles, area doubles' },
                feedback: { vi: 'Diện tích là tích hai cạnh nên nhân 2 ở cả hai chiều sẽ thành 2 × 2 = 4 lần!', en: 'Area multiplies both sides, so doubling each scales area by 2 × 2 = 4!' }
              },
              {
                text: { vi: 'Chu vi gấp 2 lần, diện tích gấp 4 lần', en: 'Perimeter doubles, area quadruples' },
                correct: true,
                feedback: { vi: 'Tư duy hình học quá chuẩn! Diện tích tỉ lệ với bình phương tỉ số phóng to (2² = 4).', en: 'Sharp geometric insight! Area scales by the square of the factor (2² = 4).' }
              },
              {
                text: { vi: 'Chu vi gấp 4 lần, diện tích gấp 4 lần', en: 'Perimeter quadruples, area quadruples' },
                feedback: { vi: 'Chu vi là tổng độ dài các cạnh nên chỉ tăng gấp 2 lần.', en: 'Perimeter is a sum of side lengths, so it only doubles.' }
              }
            ]
          },
          {
            id: 'm6sh-p5',
            type: 'mcq',
            kind: 'compute',
            prompt: {
              vi: 'Một mảnh vườn hình thang cân có đáy bé 8 m, đáy lớn 12 m, mỗi cạnh bên dài 5 m và chiều cao 4 m. Chu vi và diện tích mảnh vườn là bao nhiêu?',
              en: 'An isosceles trapezoid garden has bases 8 m and 12 m, legs 5 m each, and height 4 m. What are its perimeter and area?'
            },
            explain: {
              vi: 'Chu vi: C = 8 + 12 + 5 + 5 = 30 m. Diện tích: S = ½ × (8 + 12) × 4 = 40 m².',
              en: 'Perimeter: C = 8 + 12 + 5 + 5 = 30 m. Area: S = ½ × (8 + 12) × 4 = 40 m².'
            },
            options: [
              {
                text: { vi: 'Chu vi 30 m, diện tích 40 m²', en: 'Perimeter 30 m, area 40 m²' },
                correct: true,
                feedback: { vi: 'Chuẩn không cần chỉnh! C = 8 + 12 + 5 + 5 = 30 m và S = ½ × 20 × 4 = 40 m².', en: 'Spot on! C = 8 + 12 + 5 + 5 = 30 m and S = ½ × 20 × 4 = 40 m².' }
              },
              {
                text: { vi: 'Chu vi 25 m, diện tích 40 m²', en: 'Perimeter 25 m, area 40 m²' },
                feedback: { vi: 'Hình thang cân có hai cạnh bên bằng nhau (5 m và 5 m), em mới cộng một cạnh bên.', en: 'An isosceles trapezoid has two equal legs (5 m each); you only added one.' }
              },
              {
                text: { vi: 'Chu vi 30 m, diện tích 50 m²', en: 'Perimeter 30 m, area 50 m²' },
                feedback: { vi: 'Em đã lấy cạnh bên 5 m thay vì chiều cao 4 m để tính diện tích.', en: 'You used slant leg 5 m instead of height 4 m for the area.' }
              }
            ]
          },
          {
            id: 'm6sh-p6',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: picConnect,
              alt: { vi: 'Lát nền phòng hình chữ nhật 6 m nhân 4 m bằng gạch vuông cạnh 50 cm', en: 'Tiling a 6 m by 4 m room floor with 50 cm square tiles' }
            },
            prompt: {
              vi: 'Nối với bài Đổi đơn vị diện tích: lát kín nền phòng hình chữ nhật 6 m × 4 m bằng gạch vuông cạnh 50 cm (bỏ qua mạch vữa). Cần bao nhiêu viên gạch?',
              en: 'Connecting to Area Units: tiling a 6 m × 4 m rectangular floor with 50 cm square tiles (ignoring grout). How many tiles are needed?'
            },
            explain: {
              vi: 'Diện tích nền: 6 × 4 = 24 m² = 240 000 cm². Diện tích 1 viên gạch: 50 × 50 = 2 500 cm². Số viên gạch: 240 000 : 2 500 = 96 viên.',
              en: 'Floor area: 6 × 4 = 24 m² = 240 000 cm². One tile: 50 × 50 = 2 500 cm². Tiles needed: 240 000 : 2 500 = 96 tiles.'
            },
            options: [
              {
                text: { vi: '96 viên', en: '96 tiles' },
                correct: true,
                feedback: { vi: 'Tuyệt vời! Cách nhẩm khác: 6 m = 12 viên, 4 m = 8 viên ⇒ 12 × 8 = 96 viên.', en: 'Great! Mental check: 6 m = 12 tiles, 4 m = 8 tiles ⇒ 12 × 8 = 96 tiles.' }
              },
              {
                text: { vi: '48 viên', en: '48 tiles' },
                feedback: { vi: 'Mỗi mét vuông cần tới 4 viên gạch cạnh 50 cm (vì 10 000 : 2 500 = 4), nên 24 × 4 = 96 viên.', en: 'Each square meter takes 4 tiles of 50 cm (10 000 : 2 500 = 4), so 24 × 4 = 96.' }
              },
              {
                text: { vi: '24 viên', en: '24 tiles' },
                feedback: { vi: '24 m² chỉ cần 24 viên nếu mỗi viên gạch lớn 1 m × 1 m.', en: '24 tiles would only work if each tile were 1 m × 1 m.' }
              }
            ]
          }
        ]
      },

      apply: {
        intro: {
          vi: 'Vận dụng chu vi, diện tích và đổi đơn vị vào làm hàng rào, trang trí lục giác và lát sân.',
          en: 'Apply perimeter, area, and unit conversion to fencing, hexagon design, and yard tiling.'
        },
        questions: [
          {
            id: 'm6sh-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Bác Tư rào quanh khu vườn hình chữ nhật dài 15 m, rộng 10 m và chừa lại một lối cổng rộng 2 m không rào. Tổng chiều dài hàng rào cần làm là bao nhiêu?',
              en: 'Uncle Tu fences a 15 m by 10 m rectangular garden, leaving a 2 m gate open. What is the total fence length needed?'
            },
            explain: {
              vi: 'Chu vi khu vườn: 2 × (15 + 10) = 50 m. Trừ đi lối cổng 2 m: 50 − 2 = 48 m.',
              en: 'Garden perimeter: 2 × (15 + 10) = 50 m. Subtracting the 2 m gate gives 50 − 2 = 48 m.'
            },
            options: [
              {
                text: { vi: '48 m', en: '48 m' },
                correct: true,
                feedback: { vi: 'Chính xác! Chu vi 50 m trừ lối cổng 2 m còn đúng 48 m.', en: 'Correct! 50 m perimeter minus 2 m gate leaves 48 m.' }
              },
              {
                text: { vi: '50 m', en: '50 m' },
                feedback: { vi: '50 m là chu vi khép kín, em quên trừ lối cổng rộng 2 m không cần rào.', en: '50 m is the closed perimeter; remember to subtract the 2 m gate.' }
              },
              {
                text: { vi: '148 m', en: '148 m' },
                feedback: { vi: '150 m² là diện tích, còn chiều dài hàng rào phải tính theo chu vi!', en: '150 m² is area, while fence length uses perimeter!' }
              }
            ]
          },
          {
            id: 'm6sh-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Ghép 6 miếng gỗ hình tam giác đều cạnh 4 cm quanh một đỉnh chung để tạo thành một hình lục giác đều. Chu vi của hình lục giác đều đó bằng bao nhiêu?',
              en: 'Joining 6 equilateral triangular wood tiles of side 4 cm around a shared center forms a regular hexagon. What is the hexagon’s perimeter?'
            },
            explain: {
              vi: 'Hình lục giác đều có 6 cạnh ngoài bằng đúng cạnh tam giác đều (4 cm), nên chu vi C = 6 × 4 = 24 cm.',
              en: 'The regular hexagon has 6 outer edges each equal to the triangle side (4 cm), so C = 6 × 4 = 24 cm.'
            },
            options: [
              {
                text: { vi: '24 cm', en: '24 cm' },
                correct: true,
                feedback: { vi: 'Rất chuẩn! Chỉ đếm 6 cạnh ngoài cùng: 6 × 4 = 24 cm.', en: 'Spot on! Count only the 6 outer edges: 6 × 4 = 24 cm.' }
              },
              {
                text: { vi: '72 cm', en: '72 cm' },
                feedback: { vi: '72 cm là tổng chu vi của cả 6 tam giác rời nhau (đếm luôn các cạnh ghép bên trong).', en: '72 cm adds all 6 separate triangles, counting interior shared edges.' }
              },
              {
                text: { vi: '16 cm', en: '16 cm' },
                feedback: { vi: '16 cm chỉ có 4 cạnh, còn lục giác đều có tới 6 cạnh bằng nhau.', en: '16 cm is only 4 sides, whereas a regular hexagon has 6.' }
              }
            ]
          },
          {
            id: 'm6sh-a3',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Một khoảng sân hình bình hành có cạnh đáy 8 m và chiều cao 5 m được lát kín bằng gạch vuông cạnh 40 cm. Hãy trình bày các bước tính số viên gạch cần dùng.',
              en: 'A parallelogram courtyard with base 8 m and height 5 m is tiled with 40 cm square tiles. Show the steps to find how many tiles are needed.'
            },
            explain: {
              vi: 'Diện tích sân: 8 × 5 = 40 m² = 400 000 cm². Diện tích 1 viên gạch: 40 × 40 = 1 600 cm². Số viên gạch: 400 000 : 1 600 = 250 viên.',
              en: 'Yard area: 8 × 5 = 40 m² = 400 000 cm². One tile: 40 × 40 = 1 600 cm². Tiles needed: 400 000 : 1 600 = 250 tiles.'
            },
            model: {
              vi: 'Bước 1: Tính diện tích sân hình bình hành: S = 8 × 5 = 40 m². Bước 2: Đổi đơn vị sang cm²: 40 m² = 40 × 10 000 = 400 000 cm². Bước 3: Diện tích một viên gạch vuông là 40 × 40 = 1 600 cm². Bước 4: Số viên gạch cần dùng là 400 000 : 1 600 = 250 viên.',
              en: 'Step 1: Parallelogram yard area S = 8 × 5 = 40 m². Step 2: Convert to cm²: 40 m² = 400 000 cm². Step 3: One square tile area = 40 × 40 = 1 600 cm². Step 4: Number of tiles = 400 000 : 1 600 = 250 tiles.'
            },
            points: [
              { vi: 'Tính đúng diện tích sân hình bình hành S = 8 × 5 = 40 m².', en: 'Compute parallelogram area S = 8 × 5 = 40 m².' },
              { vi: 'Đổi đúng 40 m² = 400 000 cm² (1 m² = 10 000 cm²) và tính 1 viên = 1 600 cm².', en: 'Convert 40 m² = 400 000 cm² and compute 1 tile = 1 600 cm².' },
              { vi: 'Chia ra đúng 250 viên gạch.', en: 'Divide to get 250 tiles.' }
            ]
          }
        ]
      },

      review: {
        cards: [
          {
            id: 'm6sh-r1',
            front: { vi: 'Số đo mỗi góc của tam giác đều, hình vuông và lục giác đều?', en: 'Interior angle of equilateral triangle, square, and regular hexagon?' },
            back: { vi: 'Tam giác đều: 60°; hình vuông: 90°; hình lục giác đều: 120°.', en: 'Equilateral triangle: 60°; square: 90°; regular hexagon: 120°.' }
          },
          {
            id: 'm6sh-r2',
            front: { vi: 'Công thức chu vi và diện tích hình bình hành?', en: 'Perimeter and area formulas for a parallelogram?' },
            back: { vi: 'C = 2(a + b) và S = a · h (với h là chiều cao vuông góc ứng với cạnh đáy a).', en: 'C = 2(a + b) and S = a · h (where h is perpendicular height to base a).' }
          },
          {
            id: 'm6sh-r3',
            front: { vi: 'Công thức chu vi và diện tích hình thoi?', en: 'Perimeter and area formulas for a rhombus?' },
            back: { vi: 'C = 4m (m là độ dài cạnh) và S = ½ · d₁ · d₂ (d₁, d₂ là hai đường chéo vuông góc).', en: 'C = 4m (side m) and S = ½ · d₁ · d₂ (perpendicular diagonals d₁, d₂).' }
          },
          {
            id: 'm6sh-r4',
            front: { vi: 'Công thức diện tích hình thang cân?', en: 'Area formula for an isosceles trapezoid?' },
            back: { vi: 'S = ½ · (a + b) · h (trung bình cộng hai đáy nhân chiều cao).', en: 'S = ½ · (a + b) · h (half the sum of bases times height).' }
          },
          {
            id: 'm6sh-r5',
            front: { vi: 'Tính chất đặc trưng hai đường chéo của hình thoi và hình thang cân?', en: 'Diagonal properties of a rhombus vs an isosceles trapezoid?' },
            back: { vi: 'Hình thoi: hai đường chéo vuông góc; hình thang cân: hai đường chéo bằng nhau.', en: 'Rhombus: perpendicular diagonals; isosceles trapezoid: equal diagonals.' }
          },
          {
            id: 'm6sh-r6',
            front: { vi: 'Quy tắc đổi m² sang cm² khi giải bài toán lát gạch?', en: 'How to convert m² to cm² in tiling problems?' },
            back: { vi: '1 m = 100 cm nên 1 m² = 100 × 100 = 10 000 cm².', en: '1 m = 100 cm, so 1 m² = 100 × 100 = 10 000 cm².' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
