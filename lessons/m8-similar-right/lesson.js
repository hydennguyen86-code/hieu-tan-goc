/* [Gemini] Lô LO-1 — Toán 8 tập hai, Chương IX Bài 36–37 (KNTT). Tự soạn 100%. */
(function (root) {
  'use strict';
  var T = root.KL.svg.t, card = root.KL.svg.card;

  /* 1. Hook figure: exact scale 20 px = 1 m (stick 1.5 m -> 30 px, shadow 1 m -> 20 px; pole 9 m -> 180 px, shadow 6 m -> 120 px). */
  var picHook = card(
    '<line x1="16" y1="200" x2="384" y2="200" stroke="#64748b" stroke-width="2.5"/>' +
    /* Stick + shadow */
    '<polygon points="84,200 84,170 104,200" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.6"/>' +
    '<line x1="84" y1="200" x2="84" y2="170" stroke="#92400e" stroke-width="4"/>' +
    '<path d="M84,192 h8 v8" fill="none" stroke="#1d4ed8" stroke-width="2"/>' +
    '<line x1="84" y1="170" x2="104" y2="200" stroke="#eab308" stroke-width="2" stroke-dasharray="4 3"/>' +
    T(76, 160, '1,5 m', '1.5 m', { size: 23, weight: 700, fill: '#1e3a8a', anchor: 'end' }) +
    '<text x="94" y="226" text-anchor="middle" font-size="21" font-weight="700" fill="#1e3a8a">1 m</text>' +
    /* Flagpole + flag + shadow */
    '<polygon points="206,200 206,20 326,200" fill="#dcfce7" stroke="#15803d" stroke-width="2.6"/>' +
    '<line x1="206" y1="200" x2="206" y2="20" stroke="#334155" stroke-width="4"/>' +
    '<polygon points="206,20 238,30 206,40" fill="#dc2626"/>' +
    '<path d="M206,188 h12 v12" fill="none" stroke="#15803d" stroke-width="2"/>' +
    '<line x1="206" y1="20" x2="326" y2="200" stroke="#eab308" stroke-width="2" stroke-dasharray="5 4"/>' +
    '<text x="194" y="114" text-anchor="end" font-size="21" font-weight="800" fill="#c2410c">? m</text>' +
    '<text x="266" y="226" text-anchor="middle" font-size="21" font-weight="700" fill="#14532d">6 m</text>',
    244
  );

  /* 2. Why chain 1: three pairs of similar right triangles, all with ratio 1.25; the equal angle, the legs, or the hypotenuse and a leg are marked. */
  var picRightCases = card(
    '<polygon points="10,142 54,142 10,102" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.4"/>' +
    '<polygon points="66,142 121,142 66,92" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.4"/>' +
    '<path d="M10,133 h9 v9" fill="none" stroke="#1d4ed8" stroke-width="1.8"/>' +
    '<path d="M66,133 h9 v9" fill="none" stroke="#1d4ed8" stroke-width="1.8"/>' +
    '<path d="M40,142 A14,14 0 0,1 43.6,132.6" fill="none" stroke="#dc2626" stroke-width="2.4"/>' +
    '<path d="M107,142 A14,14 0 0,1 110.6,132.6" fill="none" stroke="#dc2626" stroke-width="2.4"/>' +
    T(67, 184, '1 góc nhọn', 'acute angle', { size: 23, weight: 700, fill: '#1d4ed8' }) +
    '<line x1="133" y1="22" x2="133" y2="214" stroke="#cbd5e1" stroke-width="1.4" stroke-dasharray="4 3"/>' +
    '<polygon points="144,142 188,142 144,102" fill="#ecfdf5" stroke="#94a3b8" stroke-width="1.8"/>' +
    '<polygon points="200,142 255,142 200,92" fill="#d1fae5" stroke="#94a3b8" stroke-width="1.8"/>' +
    '<polyline points="144,102 144,142 188,142" fill="none" stroke="#059669" stroke-width="3.2"/>' +
    '<polyline points="200,92 200,142 255,142" fill="none" stroke="#059669" stroke-width="3.2"/>' +
    '<path d="M144,133 h9 v9" fill="none" stroke="#059669" stroke-width="1.8"/>' +
    '<path d="M200,133 h9 v9" fill="none" stroke="#059669" stroke-width="1.8"/>' +
    T(199, 184, '2 cạnh gv', '2 legs', { size: 23, weight: 700, fill: '#047857' }) +
    '<line x1="266" y1="22" x2="266" y2="214" stroke="#cbd5e1" stroke-width="1.4" stroke-dasharray="4 3"/>' +
    '<polygon points="278,142 322,142 278,102" fill="#fff7ed" stroke="#94a3b8" stroke-width="1.8"/>' +
    '<polygon points="334,142 389,142 334,92" fill="#ffedd5" stroke="#94a3b8" stroke-width="1.8"/>' +
    '<polyline points="278,142 278,102 322,142" fill="none" stroke="#c2410c" stroke-width="3.2"/>' +
    '<polyline points="334,142 334,92 389,142" fill="none" stroke="#c2410c" stroke-width="3.2"/>' +
    '<path d="M278,133 h9 v9" fill="none" stroke="#c2410c" stroke-width="1.8"/>' +
    '<path d="M334,133 h9 v9" fill="none" stroke="#c2410c" stroke-width="1.8"/>' +
    T(333, 184, 'huyền, gv', 'hyp, leg', { size: 23, weight: 700, fill: '#c2410c' }),
    228
  );

  /* 3. Why chain 2: Altitude ratio equals scale factor k = 1.5 (exact) */
  var picAltitude = card(
    '<polygon points="32,162 140,162 86,90" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.8"/>' +
    '<line x1="86" y1="90" x2="86" y2="162" stroke="#c2410c" stroke-width="2.6" stroke-dasharray="5 4"/>' +
    '<path d="M86,152 h10 v10" fill="none" stroke="#c2410c" stroke-width="1.8"/>' +
    '<text x="104" y="136" text-anchor="middle" font-size="21" font-weight="700" fill="#c2410c">h</text>' +
    '<polygon points="196,162 358,162 277,54" fill="#ecfdf5" stroke="#059669" stroke-width="2.8"/>' +
    '<line x1="277" y1="54" x2="277" y2="162" stroke="#c2410c" stroke-width="2.6" stroke-dasharray="5 4"/>' +
    '<path d="M277,152 h10 v10" fill="none" stroke="#c2410c" stroke-width="1.8"/>' +
    '<text x="298" y="118" text-anchor="middle" font-size="21" font-weight="700" fill="#c2410c">h\'</text>' +
    '<text x="86" y="188" text-anchor="middle" font-size="21" font-weight="700" fill="#1d4ed8">ABC</text>' +
    '<text x="277" y="188" text-anchor="middle" font-size="21" font-weight="700" fill="#047857">A\'B\'C\'</text>' +
    '<text x="200" y="216" text-anchor="middle" font-size="21" font-weight="700" fill="#1e293b">h\' / h = k</text>',
    234
  );

  /* 4. Why chain 3: Exact homothety from O(36,112) with k = 2:
   * Base rect [136,88]-[196,136] (60x48) -> Scaled [236,64]-[356,160] (120x96). */
  var picHomo = card(
    '<line x1="36" y1="112" x2="356" y2="64" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="5 4"/>' +
    '<line x1="36" y1="112" x2="356" y2="160" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="5 4"/>' +
    '<line x1="36" y1="112" x2="236" y2="64" stroke="#cbd5e1" stroke-width="1.4" stroke-dasharray="4 4"/>' +
    '<line x1="36" y1="112" x2="236" y2="160" stroke="#cbd5e1" stroke-width="1.4" stroke-dasharray="4 4"/>' +
    '<rect x="136" y="88" width="60" height="48" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.6"/>' +
    '<rect x="236" y="64" width="120" height="96" fill="#ffedd5" fill-opacity="0.7" stroke="#c2410c" stroke-width="2.6"/>' +
    '<circle cx="36" cy="112" r="5" fill="#0f172a"/>' +
    '<text x="36" y="94" text-anchor="middle" font-size="21" font-weight="700" fill="#0f172a">O</text>' +
    '<text x="200" y="204" text-anchor="middle" font-size="21" font-weight="700" fill="#9a3412">O, k = 2</text>',
    224
  );

  /* 5. Summary: similar right triangles (k = 1.25) with altitudes h, h', and a homothety from O (k = 2). */
  var picSummary = card(
    '<polygon points="24,154 96,154 24,100" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.4"/>' +
    '<polygon points="110,154 200,154 110,86.5" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="2.4"/>' +
    '<path d="M24,144 h10 v10 M110,144 h10 v10" fill="none" stroke="#1d4ed8" stroke-width="1.8"/>' +
    '<line x1="24" y1="154" x2="49.9" y2="119.4" stroke="#c2410c" stroke-width="2.4" stroke-dasharray="5 3"/>' +
    '<line x1="110" y1="154" x2="142.4" y2="110.8" stroke="#c2410c" stroke-width="2.4" stroke-dasharray="5 3"/>' +
    '<text x="54" y="149" text-anchor="middle" font-size="21" font-weight="700" fill="#c2410c">h</text>' +
    '<text x="152" y="146" text-anchor="middle" font-size="21" font-weight="700" fill="#c2410c">h\'</text>' +
    '<text x="110" y="192" text-anchor="middle" font-size="21" font-weight="700" fill="#1d4ed8">h\' / h = k</text>' +
    '<line x1="214" y1="18" x2="214" y2="204" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4 3"/>' +
    '<line x1="226" y1="108" x2="386" y2="74" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>' +
    '<line x1="226" y1="108" x2="386" y2="142" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>' +
    '<rect x="274" y="91" width="32" height="34" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.2"/>' +
    '<rect x="322" y="74" width="64" height="68" fill="#ffedd5" fill-opacity="0.7" stroke="#c2410c" stroke-width="2.2"/>' +
    '<circle cx="226" cy="108" r="4.5" fill="#0f172a"/>' +
    '<text x="290" y="200" text-anchor="middle" font-size="21" font-weight="700" fill="#c2410c">O, k</text>',
    214
  );

  /* 6. Connect figure (m8sr-p1): real 3-4-5 and 6-8-10 right triangles hiding the 2nd leg as ? */
  var picConnect = card(
    /* 1 cm = 14 px: left 3x4x5 -> (46,164)-(102,164)-(46,122); right 6x8x10 -> (210,164)-(322,164)-(210,80) */
    '<polygon points="46,164 102,164 46,122" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.6"/>' +
    '<path d="M46,154 h10 v10" fill="none" stroke="#1d4ed8" stroke-width="2"/>' +
    '<text x="34" y="148" text-anchor="end" font-size="21" font-weight="700" fill="#1e3a8a">3</text>' +
    '<text x="86" y="136" text-anchor="middle" font-size="21" font-weight="700" fill="#1e3a8a">5</text>' +
    '<text x="74" y="190" text-anchor="middle" font-size="21" font-weight="800" fill="#dc2626">?</text>' +
    '<polygon points="210,164 322,164 210,80" fill="#dcfce7" stroke="#059669" stroke-width="2.6"/>' +
    '<path d="M210,152 h12 v12" fill="none" stroke="#059669" stroke-width="2"/>' +
    '<text x="198" y="128" text-anchor="end" font-size="21" font-weight="700" fill="#065f46">6</text>' +
    '<text x="282" y="114" text-anchor="middle" font-size="21" font-weight="700" fill="#065f46">10</text>' +
    '<text x="266" y="190" text-anchor="middle" font-size="21" font-weight="800" fill="#dc2626">?</text>',
    210
  );

  /* 7. Practice find-error figure: 2 x 3 and 4 x 5 rectangles, 1 cm = 30 px. */
  var picRects = card(
    '<rect x="66" y="76" width="90" height="60" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.8"/>' +
    '<text x="111" y="64" text-anchor="middle" font-size="21" font-weight="700" fill="#1e3a8a">3 cm</text>' +
    '<text x="58" y="114" text-anchor="end" font-size="21" font-weight="700" fill="#1e3a8a">2 cm</text>' +
    '<rect x="236" y="42" width="150" height="120" fill="#ffedd5" stroke="#c2410c" stroke-width="2.8"/>' +
    '<text x="311" y="30" text-anchor="middle" font-size="21" font-weight="700" fill="#9a3412">5 cm</text>' +
    '<text x="228" y="110" text-anchor="end" font-size="21" font-weight="700" fill="#9a3412">4 cm</text>',
    212
  );

  /* 8. Apply mirror figure (m8sr-a1): 1 m = 22 px. Eye (80,153), mirror (115.2,186), tree base (291.2,186), top (291.2,21); both rays make 43.15° with the mirror. */
  var picMirror = card(
    '<line x1="16" y1="186" x2="384" y2="186" stroke="#64748b" stroke-width="2.5"/>' +
    '<line x1="80" y1="186" x2="80" y2="162" stroke="#1d4ed8" stroke-width="3.2"/>' +
    '<circle cx="80" cy="153" r="9" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.2"/>' +
    '<line x1="291.2" y1="186" x2="291.2" y2="21" stroke="#78350f" stroke-width="5"/>' +
    '<circle cx="291.2" cy="54" r="33" fill="#bbf7d0" fill-opacity="0.7" stroke="#15803d" stroke-width="2.4"/>' +
    '<line x1="104" y1="186" x2="126" y2="186" stroke="#0284c7" stroke-width="5"/>' +
    '<line x1="291.2" y1="21" x2="115.2" y2="186" stroke="#dc2626" stroke-width="2.4"/>' +
    '<line x1="115.2" y1="186" x2="80" y2="153" stroke="#dc2626" stroke-width="2.4"/>' +
    '<circle cx="80" cy="153" r="3" fill="#0f172a"/>' +
    '<path d="M97.2,186 A18,18 0 0,1 102.1,173.7" fill="none" stroke="#dc2626" stroke-width="2"/>' +
    '<path d="M133.2,186 A18,18 0 0,0 128.3,173.7" fill="none" stroke="#dc2626" stroke-width="2"/>' +
    T(66, 150, '1,5 m', '1.5 m', { size: 23, weight: 700, fill: '#1e3a8a', anchor: 'end' }) +
    T(98, 214, '1,6 m', '1.6 m', { size: 23, weight: 700, fill: '#1e3a8a' }) +
    '<text x="212" y="214" text-anchor="middle" font-size="21" font-weight="700" fill="#14532d">8 m</text>' +
    '<text x="330" y="114" text-anchor="start" font-size="21" font-weight="700" fill="#c2410c">? m</text>',
    250
  );

  /* 9. Apply photo figure (m8sr-a2): 1 cm = 5 px. Small photo 75 x 50 (15 x 10 cm), enlarged photo 180 x 120 (36 x 24 cm). */
  var picPhoto = card(
    '<rect x="78" y="96" width="75" height="50" fill="#e0f2fe" stroke="#1d4ed8" stroke-width="2.6"/>' +
    '<polygon points="84,146 106,118 126,146" fill="#86efac"/>' +
    '<circle cx="134" cy="112" r="6" fill="#fde047"/>' +
    '<text x="115.5" y="174" text-anchor="middle" font-size="21" font-weight="700" fill="#1e3a8a">15 cm</text>' +
    '<text x="70" y="128" text-anchor="end" font-size="21" font-weight="700" fill="#1e3a8a">10 cm</text>' +
    '<rect x="214" y="42" width="180" height="120" fill="#e0f2fe" stroke="#059669" stroke-width="2.6"/>' +
    '<polygon points="228,162 281,95 329,162" fill="#86efac"/>' +
    '<circle cx="348" cy="80" r="14" fill="#fde047"/>' +
    '<text x="206" y="78" text-anchor="end" font-size="21" font-weight="700" fill="#065f46">24 cm</text>' +
    '<text x="304" y="192" text-anchor="middle" font-size="21" font-weight="700" fill="#c2410c">? cm</text>',
    214
  );

  root.KL.registerLesson({
    id: 'm8-similar-right',
    version: 2,
    minutes: 25,
    summary: {
      vi: 'Chỉ dùng một chiếc cọc và bóng nắng, làm sao đo được chiều cao cột cờ, và khi nào hai hình bất kì đồng dạng?',
      en: 'How can a stick and its shadow measure a flagpole, and when are any two figures similar?'
    },
    terms: [
      { vi: 'tam giác vuông đồng dạng', en: 'similar right triangles' },
      { vi: 'cạnh huyền – cạnh góc vuông', en: 'hypotenuse-leg' },
      { vi: 'hình đồng dạng phối cảnh', en: 'homothetic figures' },
      { vi: 'tâm phối cảnh', en: 'center of homothety' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-16', title: { vi: 'Đồng dạng của hai tam giác vuông', en: 'Similar right triangles' }, url: 'https://www.youtube.com/watch?v=iZcvedsBtDA' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-16', title: { vi: 'Hình đồng dạng và hình phối cảnh', en: 'Similar figures and perspective' }, url: 'https://www.youtube.com/watch?v=9YYKQvi6OVk' },
      { kind: 'video', lang: 'vi', source: 'Tech12h - Kênh học tập tốt nhất', verified: '2026-12-16', title: { vi: 'Bài giảng đồng dạng tam giác vuông', en: 'Lesson on similar right triangles' }, url: 'https://www.youtube.com/watch?v=d0TK8x5T_MQ' },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Đo chiều cao gián tiếp bằng bóng nắng', en: 'Indirect measurement using shadows and similar right triangles' },
        url: 'https://www.youtube.com/results?search_query=indirect+measurement+shadows+similar+right+triangles'
      },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Phép vị tự và hình đồng dạng', en: 'Dilations and similar figures grade 8' },
        url: 'https://www.youtube.com/results?search_query=dilations+and+similar+figures+grade+8'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Giả sử trên sân phẳng, cùng một lúc trưa nắng, một cọc thẳng đứng cao 1,5 m đổ bóng dài 1 m, còn cột cờ thẳng đứng đổ bóng dài 6 m. Lưu ý an toàn: khi đo bóng nắng, tuyệt đối không nhìn thẳng vào Mặt Trời.',
          en: 'Suppose that on level ground, at the same sunny midday moment, an upright 1.5 m stick casts a 1 m shadow and an upright flagpole casts a 6 m shadow. Safety note: when measuring shadows, never look directly at the Sun.'
        },
        prompt: {
          vi: 'Cột cờ cao khoảng bao nhiêu mét?',
          en: 'About how tall is the flagpole?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'Hai tam giác vuông vẽ đúng tỉ lệ: cọc cao 1,5 m có bóng dài 1 m và cột cờ có bóng dài 6 m.',
            en: 'Two right triangles drawn to scale: a 1.5 m stick with a 1 m shadow and a flagpole with a 6 m shadow.'
          }
        },
        options: [
          { text: { vi: '9 m', en: '9 m' } },
          { text: { vi: '6,5 m', en: '6.5 m' } },
          { text: { vi: '4 m', en: '4 m' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Cùng một lúc, các tia nắng coi như song song nên hai tam giác vuông đồng dạng. Cột cao 1,5 · (6 : 1) = 9 m. Cộng hiệu (1,5 + 5 = 6,5 m) hay chia ngược (6 : 1,5 = 4 m) đều sai.',
          en: 'At the same moment the sun rays are taken as parallel, so the two right triangles are similar. The pole is 1.5 · (6 : 1) = 9 m tall. Adding the difference (1.5 + 5 = 6.5 m) or dividing the wrong way (6 : 1.5 = 4 m) is wrong.'
        }
      },
      explore: {
        intro: {
          vi: 'Thay đổi độ dài bóng cột để xem chiều cao thay đổi theo tỉ số đồng dạng, rồi chuyển sang phép đồng dạng phối cảnh tâm O.',
          en: 'Adjust the pole shadow to see height scale with similarity, then switch to homothety from center O.'
        },
        widget: 'm8-similar-right/shadow-homothety',
        tasks: [
          { id: 't-shadow', text: { vi: 'Kéo độ dài bóng cột để xem chiều cao tỉ lệ theo.', en: 'Drag the pole shadow to see height scale proportionally.' }, auto: true },
          { id: 't-homo', text: { vi: 'Chuyển sang chế độ Đồng dạng phối cảnh.', en: 'Switch to Homothety mode.' }, auto: true },
          { id: 't-shrink', text: { vi: 'Đặt tỉ số k < 1 để thu nhỏ hình về gần tâm O.', en: 'Set k < 1 to shrink the figure toward center O.' }, auto: true },
          { id: 't-enlarge', text: { vi: 'Đặt tỉ số k > 1 để phóng to hình ra xa tâm O.', en: 'Set k > 1 to enlarge the figure away from O.' }, auto: true }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              {
                text: { vi: 'Hai tam giác vuông đồng dạng nếu có 1 góc nhọn bằng nhau, 2 cạnh góc vuông tỉ lệ, hoặc huyền–cạnh tỉ lệ.', en: 'Two right triangles are similar if they have 1 equal acute angle, 2 proportional legs, or a proportional hypotenuse and leg.' },
                alt: { vi: 'Ba cặp tam giác vuông minh hoạ ba trường hợp đồng dạng.', en: 'Three right-triangle pairs illustrating the three similarity cases.' },
                svg: picRightCases
              },
              {
                text: { vi: '△A\'B\'C\' ∽ △ABC theo tỉ số k thì hai đường cao tương ứng cũng có tỉ số h\' / h = k.', en: 'If △A\'B\'C\' ∽ △ABC with ratio k, then the matching altitudes also have ratio h\' / h = k.' },
                alt: { vi: 'Tam giác ABC có đường cao h và tam giác đồng dạng A\'B\'C\' lớn hơn có đường cao h\'; h\' / h = k.', en: 'Triangle ABC with altitude h and a larger similar triangle A\'B\'C\' with altitude h\'; h\' / h = k.' },
                svg: picAltitude
              },
              {
                text: { vi: 'Phóng to hay thu nhỏ hình H từ tâm O theo tỉ số k tạo hình đồng dạng phối cảnh với H.', en: 'Scaling shape H from center O by factor k creates a homothetic figure similar to H.' },
                alt: { vi: 'Hình chữ nhật được phóng to đúng tỉ số k = 2 theo tia xuất phát từ tâm phối cảnh O.', en: 'Rectangle enlarged by exact factor k = 2 along rays starting from center of homothety O.' },
                svg: picHomo
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: {
              vi: '**Mọi hình chữ nhật đều đồng dạng với nhau.** Sai. Hai hình chữ nhật chỉ đồng dạng khi tỉ số chiều rộng trên chiều dài bằng nhau.',
              en: '**All rectangles are similar.** Wrong. Two rectangles are similar only when their width-to-length ratios match.'
            }
          },
          {
            type: 'callout',
            kind: 'tip',
            text: {
              vi: 'Hai hình vuông bất kì luôn đồng dạng, hai đường tròn bất kì luôn đồng dạng, còn hai hình chữ nhật thì phải kiểm tra tỉ lệ cạnh.',
              en: 'Any two squares or two circles are always similar, whereas rectangles require equal side ratios.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'm8sr-chk1',
                type: 'mcq',
                kind: 'explain',
                prompt: {
                  vi: 'Miếng gỗ hình △ABC vuông tại A có AB = 4 cm, AC = 5 cm. Cần cưa miếng △DEF vuông tại D với số đo nào để △DEF ∽ △ABC?',
                  en: 'A wooden piece △ABC has a right angle at A, AB = 4 cm and AC = 5 cm. Which measurements for △DEF, with a right angle at D, give △DEF ∽ △ABC?'
                },
                explain: {
                  vi: '△DEF ∽ △ABC thì D ứng với A, E ứng với B, F ứng với C. Hai cạnh góc vuông DE, DF phải cùng gấp một số lần AB, AC: 16 / 4 = 20 / 5 = 4.',
                  en: 'For △DEF ∽ △ABC, D matches A, E matches B and F matches C. Legs DE and DF must be the same multiple of AB and AC: 16 / 4 = 20 / 5 = 4.'
                },
                options: [
                  {
                    text: { vi: 'DE = 16 cm, DF = 20 cm', en: 'DE = 16 cm, DF = 20 cm' },
                    feedback: { vi: 'Đúng! DE / AB = 16 / 4 = 4 và DF / AC = 20 / 5 = 4: hai cạnh góc vuông tỉ lệ.', en: 'Correct! DE / AB = 16 / 4 = 4 and DF / AC = 20 / 5 = 4: the two legs are proportional.' },
                    correct: true
                  },
                  {
                    text: { vi: 'DE = 20 cm, DF = 16 cm', en: 'DE = 20 cm, DF = 16 cm' },
                    feedback: { vi: 'Theo thứ tự đỉnh, DE ứng với AB, nhưng 20 / 4 = 5 còn 16 / 5 = 3,2.', en: 'By vertex order DE matches AB, but 20 / 4 = 5 while 16 / 5 = 3.2.' }
                  },
                  {
                    text: { vi: 'DE = 16 cm, EF = 20 cm', en: 'DE = 16 cm, EF = 20 cm' },
                    feedback: { vi: 'EF là cạnh huyền, không ứng với cạnh góc vuông AC. Khi đó DF = 12 cm, mà 12 / 5 khác 16 / 4.', en: 'EF is the hypotenuse; it does not match leg AC. Then DF = 12 cm, and 12 / 5 is not equal to 16 / 4.' }
                  }
                ]
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: picSummary,
          alt: {
            vi: 'Hình tóm tắt tam giác vuông đồng dạng (h phẩy trên h bằng k) và hình đồng dạng phối cảnh tâm O.',
            en: 'Visual summary of similar right triangles (h prime over h equals k) and central homothety from O.'
          }
        },
        keyPoints: [
          { text: { vi: 'Tam giác vuông đồng dạng: một góc nhọn, hai cạnh góc vuông, hoặc huyền–cạnh.', en: 'Right triangles are similar by one acute angle, two legs, or hypotenuse–leg.' }, svg: picRightCases, alt: { vi: 'Ba cặp tam giác vuông minh hoạ ba trường hợp đồng dạng.', en: 'Three right-triangle pairs illustrating similarity cases.' } },
          { text: { vi: 'Tỉ số hai đường cao tương ứng bằng đúng tỉ số đồng dạng k.', en: 'The ratio of matching altitudes equals the similarity ratio k.' }, svg: picAltitude, alt: { vi: 'Hai tam giác đồng dạng có tỉ số đường cao bằng k.', en: 'Two similar triangles whose altitudes have ratio k.' } },
          { text: { vi: 'Hình đồng dạng phối cảnh phóng to hoặc thu nhỏ từ tâm O.', en: 'Homothety enlarges or shrinks a figure from center O.' }, svg: picHomo, alt: { vi: 'Hình chữ nhật đồng dạng phối cảnh qua tâm O.', en: 'Homothetic rectangles from center O.' } }
        ],
        links: [
          {
            lesson: 'm8-similar',
            note: {
              vi: 'Ba trường hợp đồng dạng của tam giác vuông rút gọn trực tiếp từ c.c.c, c.g.c và g.g ở bài trước nhờ có sẵn góc 90°.',
              en: 'The three right-triangle similarity cases streamline SSS, SAS, and AA from the previous lesson using the built-in 90° angle.'
            }
          },
          {
            lesson: 'm8-pythagoras',
            note: {
              vi: 'Trường hợp huyền–cạnh được suy ra nhờ định lí Pythagore: biết cạnh huyền và một cạnh góc vuông thì tính được cạnh còn lại.',
              en: 'The hypotenuse–leg case follows from Pythagoras’ theorem: the hypotenuse and one leg give the other leg.'
            }
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'm8sr-p1',
            type: 'mcq',
            kind: 'connect',
            prompt: {
              vi: 'Nối với định lí Pythagore: hai tam giác vuông có cạnh huyền lần lượt 5 cm và 10 cm, một cạnh góc vuông lần lượt 3 cm và 6 cm. Cạnh góc vuông còn lại của tam giác lớn dài gấp mấy lần của tam giác nhỏ?',
              en: 'Connecting to Pythagoras: two right triangles have hypotenuses 5 cm and 10 cm, and one leg 3 cm and 6 cm, in that order. How many times as long is the larger triangle’s other leg?'
            },
            figure: {
              svg: picConnect,
              alt: {
                vi: 'Hai tam giác vuông: hình nhỏ có cạnh huyền 5 cm và một cạnh góc vuông 3 cm, hình lớn có cạnh huyền 10 cm và một cạnh góc vuông 6 cm; cạnh còn lại đánh dấu hỏi.',
                en: 'Two right triangles: the small one has hypotenuse 5 cm and one leg 3 cm, the large one has hypotenuse 10 cm and one leg 6 cm; the other legs are marked with a question mark.'
              }
            },
            explain: {
              vi: 'Cạnh góc vuông còn lại của tam giác nhỏ là √(5² − 3²) = 4 cm, của tam giác lớn là √(10² − 6²) = 8 cm. Tỉ số là 8 : 4 = 2, bằng tỉ số hai cạnh huyền.',
              en: 'The smaller triangle’s other leg is √(5² − 3²) = 4 cm, and the larger one’s is √(10² − 6²) = 8 cm. The ratio is 8 : 4 = 2, the same as for the hypotenuses.'
            },
            options: [
              {
                text: { vi: '2 lần', en: '2 times' },
                feedback: { vi: 'Đúng! Pythagore cho 4 cm và 8 cm, 8 : 4 = 2.', en: 'Correct! Pythagoras gives 4 cm and 8 cm, and 8 : 4 = 2.' },
                correct: true
              },
              {
                text: { vi: '4 lần', en: '4 times' },
                feedback: { vi: '4 lần là tỉ số của hai bình phương, 64 : 16. Đề hỏi tỉ số độ dài.', en: '4 times is the ratio of the squares, 64 : 16. The question asks about lengths.' }
              },
              {
                text: { vi: 'Chưa tính được', en: 'Cannot be found' },
                feedback: { vi: 'Biết cạnh huyền và một cạnh góc vuông thì tính được cạnh còn lại nhờ định lí Pythagore.', en: 'With the hypotenuse and one leg, Pythagoras’ theorem gives the other leg.' }
              }
            ]
          },
          {
            id: 'm8sr-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Hải nói: "Hình chữ nhật 2 cm × 3 cm đồng dạng với hình chữ nhật 4 cm × 5 cm vì mỗi cạnh đều tăng thêm 2 cm". Hải nhầm ở điểm nào?',
              en: 'Hai says: "A 2 cm × 3 cm rectangle is similar to a 4 cm × 5 cm one because each side grows by 2 cm." What is Hai’s mistake?'
            },
            figure: {
              svg: picRects,
              alt: {
                vi: 'Hai hình chữ nhật vẽ đúng tỉ lệ: hình nhỏ rộng 2 cm, dài 3 cm; hình lớn rộng 4 cm, dài 5 cm',
                en: 'Two rectangles drawn to scale: the small one is 2 cm by 3 cm, the large one 4 cm by 5 cm'
              }
            },
            explain: {
              vi: 'Hai hình chữ nhật đồng dạng khi các cạnh tương ứng tỉ lệ. Ở đây 4 : 2 = 2 còn 5 : 3 ≈ 1,67, không bằng nhau, nên hai hình không đồng dạng.',
              en: 'Two rectangles are similar when matching sides are proportional. Here 4 : 2 = 2 but 5 : 3 ≈ 1.67, which are not equal, so the rectangles are not similar.'
            },
            options: [
              {
                text: { vi: 'Cộng 2 cm làm lệch tỉ số cạnh', en: 'Adding 2 cm changes the side ratio' },
                feedback: { vi: 'Đúng! 4 : 2 = 2 còn 5 : 3 ≈ 1,67. Muốn đồng dạng thì mọi cạnh phải nhân với cùng một số.', en: 'Correct! 4 : 2 = 2 but 5 : 3 ≈ 1.67. For similarity, every side must be multiplied by the same number.' },
                correct: true
              },
              {
                text: { vi: 'Chưa so sánh các góc của hai hình', en: 'The angles were not compared' },
                feedback: { vi: 'Bốn góc của hình chữ nhật nào cũng bằng 90° nên phần góc đã khớp. Điều cần kiểm tra là tỉ số cạnh.', en: 'Every rectangle has four 90° angles, so the angles already match. The side ratios are what must be checked.' }
              },
              {
                text: { vi: 'Chưa xoay hai hình về cùng chiều', en: 'The shapes were not turned the same way' },
                feedback: { vi: 'Xoay hình không đổi độ dài cạnh: 2 : 3 vẫn khác 4 : 5.', en: 'Turning a shape does not change its sides: 2 : 3 still differs from 4 : 5.' }
              }
            ]
          },
          {
            id: 'm8sr-p3',
            type: 'mcq',
            kind: 'compute',
            prompt: {
              vi: 'Hai tam giác vuông đồng dạng theo tỉ số k = 5/2 (tam giác lớn so với tam giác nhỏ). Biết đường cao ứng với cạnh huyền của tam giác nhỏ dài 6 cm, đường cao tương ứng của tam giác lớn dài bao nhiêu?',
              en: 'Two right triangles are similar with scale factor k = 5/2 (larger to smaller). If the smaller triangle’s altitude to the hypotenuse is 6 cm, how long is the larger one’s?'
            },
            explain: {
              vi: 'Tỉ số hai đường cao tương ứng bằng tỉ số đồng dạng k, nên đường cao của tam giác lớn là 6 · (5/2) = 15 cm.',
              en: 'The ratio of matching altitudes equals the scale factor k, so the larger triangle’s altitude is 6 · (5/2) = 15 cm.'
            },
            options: [
              {
                text: { vi: '15 cm', en: '15 cm' },
                feedback: { vi: 'Đúng! 6 · (5/2) = 15 cm.', en: 'Correct! 6 · (5/2) = 15 cm.' },
                correct: true
              },
              {
                text: { vi: '37,5 cm', en: '37.5 cm' },
                feedback: { vi: '37,5 cm là nhân với k² = 25/4. k² là tỉ số diện tích, không phải tỉ số đường cao.', en: '37.5 cm multiplies by k² = 25/4. k² is the ratio of areas, not of altitudes.' }
              },
              {
                text: { vi: '8,5 cm', en: '8.5 cm' },
                feedback: { vi: '8,5 cm là lấy 6 + 5/2. Tỉ số đồng dạng dùng để nhân.', en: '8.5 cm is 6 + 5/2. A scale factor multiplies.' }
              }
            ]
          },
          {
            id: 'm8sr-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: '△ABC vuông tại A có một góc nhọn 35°. △DEF vuông tại D có một góc nhọn 55°. Hai tam giác này có đồng dạng không?',
              en: '△ABC has a right angle at A and an acute angle of 35°. △DEF has a right angle at D and an acute angle of 55°. Are the two triangles similar?'
            },
            explain: {
              vi: 'Trong △ABC, góc nhọn còn lại là 90° − 35° = 55°, bằng góc nhọn 55° của △DEF. Hai tam giác vuông có một góc nhọn bằng nhau nên đồng dạng.',
              en: 'In △ABC the other acute angle is 90° − 35° = 55°, equal to the 55° angle of △DEF. Right triangles with one equal acute angle are similar.'
            },
            options: [
              {
                text: { vi: 'Có, chắc chắn đồng dạng', en: 'Yes, certainly similar' },
                feedback: { vi: 'Đúng! Góc nhọn còn lại của △ABC là 90° − 35° = 55°, bằng góc nhọn của △DEF.', en: 'Correct! The other acute angle of △ABC is 90° − 35° = 55°, equal to the one in △DEF.' },
                correct: true
              },
              {
                text: { vi: 'Không đồng dạng', en: 'No, not similar' },
                feedback: { vi: '35° và 55° thuộc hai tam giác, nhưng mỗi tam giác vuông có hai góc nhọn. Hãy tính góc còn lại.', en: '35° and 55° belong to different triangles, but each right triangle has two acute angles. Find the other one.' }
              },
              {
                text: { vi: 'Chưa đủ dữ kiện để biết', en: 'Not enough information' },
                feedback: { vi: 'Hai tam giác vuông có một cặp góc nhọn bằng nhau là đồng dạng, không cần biết cạnh.', en: 'Two right triangles with one pair of equal acute angles are similar; no side is needed.' }
              }
            ]
          }
        ]
      },
      apply: {
        intro: {
          vi: 'Vận dụng hình đồng dạng để đo chiều cao bằng gương và phóng ảnh đúng tỉ lệ. Khi dùng gương, không nhìn ảnh Mặt Trời trong gương và không hắt nắng vào mắt ai.',
          en: 'Use similar figures to measure height with a mirror and enlarge a photo in proportion. With a mirror, never look at the Sun’s reflection and never reflect sunlight into anyone’s eyes.'
        },
        questions: [
          {
            id: 'm8sr-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Giả sử một cây phượng mọc thẳng đứng trên sân phẳng. Minh đặt gương nằm ngang cách gốc cây 8 m, rồi đứng cách gương 1,6 m thì thấy ngọn cây trong gương. Mắt Minh cách mặt đất 1,5 m. Cây cao bao nhiêu?',
              en: 'Suppose a tree stands upright on level ground. Minh lays a mirror flat on the ground 8 m from the trunk, then sees the treetop in it from 1.6 m away. Minh’s eyes are 1.5 m above the ground. How tall is the tree?'
            },
            figure: {
              svg: picMirror,
              alt: {
                vi: 'Mắt Minh cao 1,5 m, cách gương 1,6 m; gương nằm ngang trên đất, cách gốc cây 8 m; tia sáng từ ngọn cây phản xạ ở gương tới mắt Minh',
                en: 'Minh’s eyes are 1.5 m high and 1.6 m from a mirror lying flat on the ground 8 m from the trunk; light from the treetop reflects at the mirror to Minh’s eyes'
              }
            },
            explain: {
              vi: 'Tia sáng tới và tia phản xạ tạo với mặt gương hai góc bằng nhau, nên hai tam giác vuông đồng dạng. Chiều cao cây là 1,5 · (8 : 1,6) = 1,5 · 5 = 7,5 m.',
              en: 'The incoming and reflected rays make equal angles with the mirror, so the two right triangles are similar. The tree’s height is 1.5 · (8 : 1.6) = 1.5 · 5 = 7.5 m.'
            },
            options: [
              {
                text: { vi: '7,5 m', en: '7.5 m' },
                feedback: { vi: 'Đúng! 8 : 1,6 = 5 nên cây cao 1,5 · 5 = 7,5 m.', en: 'Correct! 8 : 1.6 = 5, so the tree is 1.5 · 5 = 7.5 m tall.' },
                correct: true
              },
              {
                text: { vi: '7,9 m', en: '7.9 m' },
                feedback: { vi: '7,9 m là cộng hiệu 8 − 1,6 = 6,4 vào 1,5. Hai tam giác đồng dạng thì phải nhân theo tỉ số.', en: '7.9 m adds the difference 8 − 1.6 = 6.4 to 1.5. With similar triangles you must multiply by the ratio.' }
              },
              {
                text: { vi: '8,5 m', en: '8.5 m' },
                feedback: { vi: '8,5 m là lấy 8 · 1,6 : 1,5 (làm tròn), ghép nhầm cạnh. Chiều cao cây ứng với chiều cao mắt, 8 m ứng với 1,6 m.', en: '8.5 m is 8 · 1.6 : 1.5 (rounded), which pairs the wrong sides. Tree height matches eye height; 8 m matches 1.6 m.' }
              }
            ]
          },
          {
            id: 'm8sr-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Giả sử một bức ảnh cỡ 10 cm × 15 cm được phóng to mà không bị méo hình. Cạnh ngắn của ảnh mới dài 24 cm. Cạnh dài của ảnh mới dài bao nhiêu?',
              en: 'Suppose a 10 cm × 15 cm photo is enlarged without distortion. The short side of the new photo is 24 cm. How long is its long side?'
            },
            figure: {
              svg: picPhoto,
              alt: {
                vi: 'Ảnh gốc có cạnh ngắn 10 cm, cạnh dài 15 cm; ảnh phóng to có cạnh ngắn 24 cm, cạnh dài chưa biết.',
                en: 'The original photo has a 10 cm short side and a 15 cm long side; the enlarged photo has a 24 cm short side and an unknown long side.'
              }
            },
            explain: {
              vi: 'Tỉ số phóng to k = 24 : 10 = 2,4. Cạnh dài mới là 15 · 2,4 = 36 cm.',
              en: 'Enlargement ratio k = 24 : 10 = 2.4. New long side = 15 · 2.4 = 36 cm.'
            },
            options: [
              {
                text: { vi: '36 cm', en: '36 cm' },
                feedback: { vi: 'Tốt lắm: k = 24 : 10 = 2,4, nên cạnh dài là 15 · 2,4 = 36 cm.', en: 'Nicely done: k = 24 : 10 = 2.4, giving 15 · 2.4 = 36 cm.' },
                correct: true
              },
              {
                text: { vi: '29 cm', en: '29 cm' },
                feedback: { vi: '29 cm là cộng thêm 14 cm vào cả hai cạnh, khiến ảnh bị bóp méo tỉ lệ.', en: '29 cm adds 14 cm to both sides, distorting the photo.' }
              },
              {
                text: { vi: '30 cm', en: '30 cm' },
                feedback: { vi: '30 cm ứng với k = 2 (khổ 20 × 30 cm), còn ở đây cạnh ngắn là 24 cm.', en: '30 cm corresponds to k = 2 (20 × 30 cm), not short side 24 cm.' }
              }
            ]
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'm8sr-r1',
            front: { vi: 'Nhờ có sẵn góc 90°, hai tam giác vuông cần điều kiện gì để đồng dạng?', en: 'With a built-in 90° angle, what conditions prove two right triangles similar?' },
            back: { vi: '1 góc nhọn bằng nhau; 2 cạnh góc vuông tỉ lệ; hoặc cạnh huyền và 1 cạnh góc vuông tỉ lệ.', en: '1 equal acute angle; 2 proportional legs; or proportional hypotenuse and 1 leg.' }
          },
          {
            id: 'm8sr-r2',
            front: { vi: '△A\'B\'C\' ∽ △ABC theo tỉ số k. Tỉ số hai đường cao tương ứng h\' / h bằng mấy?', en: '△A\'B\'C\' ∽ △ABC with ratio k. What is the ratio h\' / h of the matching altitudes?' },
            back: { vi: 'Bằng đúng tỉ số đồng dạng k.', en: 'It equals the exact scale factor k.' }
          },
          {
            id: 'm8sr-r3',
            front: { vi: 'Hình đồng dạng phối cảnh tâm O tỉ số k > 1 làm hình đổi thế nào?', en: 'What does a homothety from O with k > 1 do to a figure?' },
            back: { vi: 'Phóng to hình gấp k lần và giữ nguyên hình dạng.', en: 'Enlarges the figure by factor k while preserving its shape.' }
          },
          {
            id: 'm8sr-r4',
            front: { vi: 'Khi nào hai hình chữ nhật đồng dạng với nhau?', en: 'When are two rectangles similar?' },
            back: { vi: 'Khi tỉ số chiều rộng trên chiều dài của hai hình bằng nhau.', en: 'When their width-to-length ratios are equal.' }
          },
          {
            id: 'm8sr-r5',
            front: { vi: 'Vì sao đo bóng nắng tìm được chiều cao cây mà không cần trèo?', en: 'Why do sun shadows let us measure a tree without climbing it?' },
            back: { vi: 'Cùng một lúc, trên đất phẳng, cọc và cây thẳng đứng: tia nắng song song tạo hai tam giác vuông có góc nhọn bằng nhau nên đồng dạng.', en: 'At the same moment, on level ground, with an upright stick and tree: parallel sun rays make two right triangles with equal acute angles, so they are similar.' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
