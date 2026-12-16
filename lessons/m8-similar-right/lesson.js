/* [Gemini] Lô LO-1 — Toán 8 tập hai, Chương IX Bài 36–37 (KNTT). Tự soạn 100%. */
(function (root) {
  'use strict';
  var T = root.KL.svg.t, card = root.KL.svg.card;

  /* 1. Hook figure: stick + pole shadows under parallel sun rays */
  var picHook = card(
    /* cùng tỉ lệ 20 px = 1 m: cọc 1,5 m bóng 1 m; cột cờ 9 m bóng 6 m */
    '<line x1="16" y1="198" x2="384" y2="198" stroke="#64748b" stroke-width="2.5"/>' +
    '<polygon points="80,198 80,168 100,198" fill="#dbeafe" stroke="#1d4ed8" stroke-width="3"/>' +
    '<path d="M80,190 h8 v8" fill="none" stroke="#1d4ed8" stroke-width="2"/>' +
    T(72, 180, '1,5 m', '1.5 m', { size: 18, weight: 700, fill: '#1e3a8a', anchor: 'end' }) +
    T(90, 224, '1 m', '1 m', { size: 18, weight: 700, fill: '#1e3a8a' }) +
    '<polygon points="200,198 200,18 320,198" fill="#dcfce7" stroke="#15803d" stroke-width="3"/>' +
    '<path d="M200,188 h10 v10" fill="none" stroke="#15803d" stroke-width="2"/>' +
    T(190, 108, '? m', '? m', { size: 19, weight: 800, fill: '#c2410c', anchor: 'end' }) +
    T(260, 224, '6 m', '6 m', { size: 18, weight: 700, fill: '#14532d' }),
    250
  );

  /* 2. Why chain 1: Three cases for right triangles */
  var picRightCases = card(
    '<rect x="12" y="20" width="118" height="178" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>' +
    T(71, 62, '1 góc nhọn', '1 acute ang.', { size: 18, weight: 700, fill: '#1d4ed8' }) +
    T(71, 134, 'bằng nhau', 'equal', { size: 18, weight: 700, fill: '#334155' }) +
    '<rect x="141" y="20" width="118" height="178" rx="12" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>' +
    T(200, 62, '2 cạnh góc', '2 legs', { size: 18, weight: 700, fill: '#047857' }) +
    T(200, 134, 'vuông tỉ lệ', 'proportional', { size: 18, weight: 700, fill: '#334155' }) +
    '<rect x="270" y="20" width="118" height="178" rx="12" fill="#fff7ed" stroke="#c2410c" stroke-width="2"/>' +
    T(329, 62, 'Cạnh huyền', 'Hypotenuse', { size: 18, weight: 700, fill: '#c2410c' }) +
    T(329, 134, '+ 1 cạnh gv', '+ 1 leg', { size: 18, weight: 700, fill: '#334155' }),
    218
  );

  /* 3. Why chain 2: Altitude ratio equals scale factor k */
  var picAltitude = card(
    '<polygon points="34,158 142,158 88,92" fill="#eff6ff" stroke="#1d4ed8" stroke-width="3"/>' +
    '<line x1="88" y1="92" x2="88" y2="158" stroke="#c2410c" stroke-width="2.5" stroke-dasharray="5 4"/>' +
    T(102, 134, 'h', 'h', { size: 18, weight: 700, fill: '#c2410c' }) +
    '<polygon points="196,158 366,158 281,46" fill="#ecfdf5" stroke="#059669" stroke-width="3"/>' +
    '<line x1="281" y1="46" x2="281" y2="158" stroke="#c2410c" stroke-width="2.5" stroke-dasharray="5 4"/>' +
    T(298, 118, 'h\'', 'h\'', { size: 18, weight: 700, fill: '#c2410c' }) +
    T(200, 196, 'Tỉ số đường cao h\' : h = k', 'Altitude ratio h\' : h = k', { size: 18, weight: 700, fill: '#1e293b' }),
    230
  );

  /* 4. Why chain 3: Homothety / similar figures */
  var picHomo = card(
    '<line x1="36" y1="110" x2="342" y2="44" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="5 4"/>' +
    '<line x1="36" y1="110" x2="342" y2="176" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="5 4"/>' +
    '<rect x="136" y="88" width="60" height="44" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.5"/>' +
    '<rect x="236" y="66" width="106" height="88" fill="#ffedd5" fill-opacity="0.7" stroke="#c2410c" stroke-width="2.5"/>' +
    '<circle cx="36" cy="110" r="5" fill="#0f172a"/>' +
    T(36, 94, 'O', 'O', { size: 18, weight: 700, fill: '#0f172a' }) +
    T(200, 204, 'Đồng dạng phối cảnh tâm O', 'Homothety from center O', { size: 18, weight: 700, fill: '#9a3412' }),
    238
  );

  /* 5. Summary map */
  var picSummary = card(
    '<rect x="20" y="10" width="360" height="60" rx="12" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>' +
    T(200, 38, 'Tam giác vuông & đồng dạng', 'Right & similar shapes', { size: 18, weight: 700, fill: '#1e3a8a' }) +
    '<path d="M200 68 V88 M104 88 H296 M104 88 V106 M296 88 V106" fill="none" stroke="#64748b" stroke-width="2.5"/>' +
    '<rect x="14" y="106" width="180" height="106" rx="12" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2"/>' +
    T(104, 140, '3 TH vuông', '3 right cases', { size: 18, weight: 700, fill: '#1e3a8a' }) +
    T(104, 188, 'h\' : h = k', 'h\' : h = k', { size: 19, weight: 700, fill: '#1d4ed8' }) +
    '<rect x="206" y="106" width="180" height="106" rx="12" fill="#fff7ed" stroke="#c2410c" stroke-width="2"/>' +
    T(296, 140, 'Hình đồng dạng', 'Similar shapes', { size: 18, weight: 700, fill: '#9a3412' }) +
    T(296, 188, 'Tâm O, tỉ số k', 'Center O, ratio k', { size: 18, weight: 700, fill: '#c2410c' }),
    228
  );

  /* 6. Connect figure linking Pythagoras (m8-pythagoras) to hypotenuse-leg similarity */
  var picConnect = card(
    '<rect x="16" y="16" width="368" height="114" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>' +
    T(200, 48, 'Pythagore: c² = a² + b²', 'Pythagoras: c² = a² + b²', { size: 19, weight: 700, fill: '#1d4ed8' }) +
    T(200, 102, 'Biết huyền và 1 cạnh ⇒ ra cạnh kia', 'Hyp + 1 leg ⇒ other leg', { size: 18, weight: 700, fill: '#334155' }) +
    '<path d="M200 132 V160 M193 151 L200 160 L207 151" fill="none" stroke="#64748b" stroke-width="3" stroke-linecap="round"/>' +
    '<rect x="16" y="164" width="368" height="118" rx="12" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>' +
    T(200, 198, 'Đồng dạng cạnh huyền – cạnh gv', 'Hypotenuse–leg similarity', { size: 18, weight: 700, fill: '#047857' }) +
    T(200, 252, 'Cả 3 cạnh tỉ lệ ⇒ đồng dạng (c.c.c)', 'All 3 sides proportional (SSS)', { size: 18, weight: 700, fill: '#065f46' }),
    298
  );

  /* 7. Practice find-error figure: two non-similar rectangles 2x3 and 4x5 */
  var picRects = card(
    '<rect x="38" y="68" width="90" height="60" fill="#dbeafe" stroke="#1d4ed8" stroke-width="3"/>' +
    T(83, 56, '3 cm', '3 cm', { size: 18, weight: 700, fill: '#1e3a8a' }) +
    T(83, 152, '2 × 3', '2 × 3', { size: 18, weight: 700, fill: '#1e3a8a' }) +
    '<rect x="196" y="42" width="150" height="120" fill="#ffedd5" stroke="#c2410c" stroke-width="3"/>' +
    T(271, 32, '5 cm', '5 cm', { size: 18, weight: 700, fill: '#9a3412' }) +
    T(271, 186, '4 × 5', '4 × 5', { size: 18, weight: 700, fill: '#9a3412' }),
    210
  );

  root.KL.registerLesson({
    id: 'm8-similar-right',
    version: 1,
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
          vi: 'Cùng một thời điểm nắng trưa, chiếc cọc cắm thẳng đứng cao 1,5 m đổ bóng dài 1 m, còn cột cờ gần đó đổ bóng dài 6 m.',
          en: 'At the same midday moment, a vertical 1.5 m stick casts a 1 m shadow while a nearby flagpole casts a 6 m shadow.'
        },
        prompt: {
          vi: 'Cột cờ cao khoảng bao nhiêu mét?',
          en: 'About how tall is the flagpole?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'Hai tam giác vuông tạo bởi cọc 1,5 m bóng 1 m và cột cờ chưa biết chiều cao bóng 6 m.',
            en: 'Two right triangles formed by a 1.5 m stick with a 1 m shadow and a flagpole with a 6 m shadow.'
          }
        },
        options: [
          { text: { vi: '9 m', en: '9 m' } },
          { text: { vi: '6,5 m', en: '6.5 m' } },
          { text: { vi: '4 m', en: '4 m' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Tia nắng song song tạo hai tam giác vuông đồng dạng. Bóng cột gấp 6 lần bóng cọc nên chiều cao cột là 1,5 · 6 = 9 m.',
          en: 'Parallel sun rays form similar right triangles. The pole’s shadow is 6 times longer, so its height is 1.5 · 6 = 9 m.'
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
                text: { vi: 'Hai tam giác vuông đồng dạng nếu có 1 góc nhọn bằng nhau, 2 cạnh góc vuông tỉ lệ, hoặc huyền–cạnh tỉ lệ.', en: 'Right triangles are similar by 1 acute angle, 2 proportional legs, or proportional hypotenuse and 1 leg.' },
                alt: { vi: 'Ba trường hợp đồng dạng của hai tam giác vuông.', en: 'Three similarity cases for right triangles.' },
                svg: picRightCases
              },
              {
                text: { vi: 'Khi hai tam giác đồng dạng theo tỉ số k, tỉ số hai đường cao tương ứng cũng đúng bằng k.', en: 'When two triangles are similar with ratio k, their corresponding altitudes also share ratio k.' },
                alt: { vi: 'Hai tam giác đồng dạng có tỉ số đường cao h phẩy trên h bằng k.', en: 'Two similar triangles whose altitudes h prime and h have ratio k.' },
                svg: picAltitude
              },
              {
                text: { vi: 'Phóng to hay thu nhỏ hình H từ tâm O theo tỉ số k tạo hình đồng dạng phối cảnh với H.', en: 'Scaling shape H from center O by factor k creates a homothetic figure similar to H.' },
                alt: { vi: 'Hình chữ nhật được phóng to theo tia xuất phát từ tâm phối cảnh O.', en: 'Rectangle enlarged along rays starting from center of homothety O.' },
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
                vi: 'Vì sao hai tam giác vuông chỉ cần một cặp góc nhọn bằng nhau là đủ kết luận đồng dạng?',
                en: 'Why does just one pair of equal acute angles prove two right triangles similar?'
              },
              explain: {
                vi: 'Cả hai tam giác đã có sẵn một góc vuông 90° bằng nhau, thêm một góc nhọn nữa là đủ hai cặp góc bằng nhau (g.g).',
                en: 'Both already share a 90° right angle, so one equal acute angle completes AA similarity.'
              },
              options: [
                {
                  text: { vi: 'Vì đã có sẵn góc 90° bằng nhau nên đủ g.g', en: 'Because both already have a 90° angle, giving AA' },
                  feedback: { vi: 'Chính xác: góc 90° cộng thêm một góc nhọn bằng nhau là đủ trường hợp g.g.', en: 'Exactly: the 90° angle plus one acute angle satisfies AA.' },
                  correct: true
                },
                {
                  text: { vi: 'Vì hai cạnh huyền của tam giác vuông luôn bằng nhau', en: 'Because hypotenuses of right triangles are always equal' },
                  feedback: { vi: 'Hai cạnh huyền có thể dài ngắn rất khác nhau theo tỉ số k.', en: 'Hypotenuses can differ in length by any positive ratio k.' }
                },
                {
                  text: { vi: 'Vì hai góc nhọn của mọi tam giác vuông đều bằng 45°', en: 'Because acute angles in right triangles are always 45°' },
                  feedback: { vi: 'Tổng hai góc nhọn là 90°, nhưng không bắt buộc mỗi góc đều bằng 45°.', en: 'The two acute angles sum to 90°, not necessarily 45° each.' }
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
            vi: 'Sơ đồ gồm ba trường hợp đồng dạng tam giác vuông, tỉ số đường cao bằng k và hình đồng dạng phối cảnh.',
            en: 'Map of the three right-triangle similarity cases, altitude ratio k, and similar figures.'
          }
        },
        keyPoints: [
          { text: { vi: 'Tam giác vuông đồng dạng: 1 góc nhọn, 2 cạnh gv, hoặc huyền–cạnh.', en: 'Right similarity: 1 acute angle, 2 legs, or hypotenuse-leg.' }, svg: picRightCases, alt: { vi: 'Ba trường hợp đồng dạng của hai tam giác vuông.', en: 'Three similarity cases for right triangles.' } },
          { text: { vi: 'Tỉ số hai đường cao tương ứng bằng đúng tỉ số đồng dạng k.', en: 'Corresponding altitudes share the exact scale factor k.' }, svg: picAltitude, alt: { vi: 'Hai tam giác đồng dạng có tỉ số đường cao bằng k.', en: 'Two similar triangles whose altitudes have ratio k.' } },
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
              vi: 'Định lí Pythagore giải thích vì sao chỉ cần cạnh huyền và một cạnh góc vuông tỉ lệ là cạnh góc vuông còn lại cũng tự động tỉ lệ theo.',
              en: 'Pythagoras’ theorem explains why proportional hypotenuse and one leg force the second leg to share the same ratio.'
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
              vi: 'Nối với định lí Pythagore: hai tam giác vuông có cạnh huyền 5 cm, 10 cm và một cạnh góc vuông tương ứng là 3 cm, 6 cm. Cạnh góc vuông còn lại tỉ lệ theo tỉ số nào?',
              en: 'Connecting to Pythagoras: two right triangles have hypotenuses 5 cm, 10 cm and legs 3 cm, 6 cm. What ratio do their remaining legs share?'
            },
            figure: {
              svg: picConnect,
              alt: {
                vi: 'Sơ đồ nối định lí Pythagore với trường hợp đồng dạng cạnh huyền – cạnh góc vuông.',
                en: 'Diagram connecting Pythagoras’ theorem to hypotenuse-leg similarity.'
              }
            },
            explain: {
              vi: 'Theo Pythagore, hai cạnh góc vuông còn lại lần lượt là √(5² − 3²) = 4 cm và √(10² − 6²) = 8 cm, nên tỉ số là 8 : 4 = 2.',
              en: 'By Pythagoras, the remaining legs are √(5² − 3²) = 4 cm and √(10² − 6²) = 8 cm, giving ratio 8 : 4 = 2.'
            },
            options: [
              {
                text: { vi: 'Cũng bằng 2 (tức 4 cm và 8 cm)', en: 'Also 2 (namely 4 cm and 8 cm)' },
                feedback: { vi: 'Chuẩn xác: Pythagore cho 4 cm và 8 cm, cùng tỉ số 2 nên hai tam giác đồng dạng.', en: 'Exact: Pythagoras yields 4 cm and 8 cm, sharing ratio 2.' },
                correct: true
              },
              {
                text: { vi: 'Bằng 4 vì bình phương của 2 là 4', en: 'Equals 4 because 2 squared is 4' },
                feedback: { vi: '4 là tỉ số bình phương cạnh; khi lấy căn bậc hai thì tỉ số độ dài vẫn là 2.', en: '4 is the ratio of squared sides; taking the square root brings the length ratio back to 2.' }
              },
              {
                text: { vi: 'Không xác định được nếu chưa biết góc nhọn', en: 'Cannot be found without an acute angle' },
                feedback: { vi: 'Biết cạnh huyền và một cạnh góc vuông là tính ngay được cạnh thứ ba nhờ Pythagore.', en: 'Hypotenuse and one leg uniquely determine the third side via Pythagoras.' }
              }
            ]
          },
          {
            id: 'm8sr-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Hải nói: "Hình chữ nhật 2 cm × 3 cm đồng dạng với hình chữ nhật 4 cm × 5 cm vì mỗi cạnh đều tăng thêm 2 cm". Hải nhầm ở điểm nào?',
              en: 'Hai says: "A 2 cm × 3 cm rectangle is similar to a 4 cm × 5 cm one because both sides grow by 2 cm." What is Hai’s error?'
            },
            figure: {
              svg: picRects,
              alt: {
                vi: 'Hai hình chữ nhật kích thước 2 nhân 3 và 4 nhân 5 đặt cạnh nhau.',
                en: 'Two rectangles of sizes 2 by 3 and 4 by 5 side by side.'
              }
            },
            explain: {
              vi: 'Đồng dạng đòi hỏi các cạnh tỉ lệ bằng nhau, nhưng 4 : 2 = 2 còn 5 : 3 ≈ 1,67 không bằng nhau.',
              en: 'Similarity requires equal side ratios, yet 4 : 2 = 2 while 5 : 3 ≈ 1.67.'
            },
            options: [
              {
                text: { vi: 'Cộng thêm cùng một số làm lệch tỉ số cạnh (4 : 2 ≠ 5 : 3)', en: 'Adding the same amount breaks the ratio (4 : 2 ≠ 5 : 3)' },
                feedback: { vi: 'Rất chuẩn: muốn đồng dạng phải nhân cùng tỉ số k, không phải cộng thêm 2 cm.', en: 'Spot on: similarity multiplies all sides by k rather than adding 2 cm.' },
                correct: true
              },
              {
                text: { vi: 'Hình chữ nhật không bao giờ đồng dạng với nhau', en: 'Rectangles can never be similar to one another' },
                feedback: { vi: 'Ví dụ 2 × 3 và 4 × 6 vẫn đồng dạng với tỉ số k = 2.', en: 'A 2 × 3 rectangle and a 4 × 6 rectangle are similar with k = 2.' }
              },
              {
                text: { vi: 'Chỉ cần diện tích tăng gấp đôi là hai hình đồng dạng', en: 'Doubling the area alone makes two shapes similar' },
                feedback: { vi: 'Diện tích bằng nhau hay gấp đôi không bảo đảm hình giữ đúng tỉ lệ các cạnh.', en: 'Area ratios alone do not guarantee proportional corresponding sides.' }
              }
            ]
          },
          {
            id: 'm8sr-p3',
            type: 'mcq',
            kind: 'compute',
            prompt: {
              vi: 'Hai tam giác vuông đồng dạng theo tỉ số k = 5/2. Biết đường cao ứng với cạnh huyền của tam giác nhỏ dài 6 cm, đường cao tương ứng của tam giác lớn dài bao nhiêu?',
              en: 'Two right triangles are similar with scale factor k = 5/2. If the smaller triangle’s altitude to the hypotenuse is 6 cm, how long is the larger one’s?'
            },
            explain: {
              vi: 'Tỉ số hai đường cao tương ứng bằng đúng tỉ số đồng dạng k, nên h\' = 6 · (5/2) = 15 cm.',
              en: 'Corresponding altitudes share scale factor k, so h\' = 6 · (5/2) = 15 cm.'
            },
            options: [
              {
                text: { vi: '15 cm', en: '15 cm' },
                feedback: { vi: 'Chính xác: h\' = 6 · (5/2) = 15 cm.', en: 'Correct: h\' = 6 · (5/2) = 15 cm.' },
                correct: true
              },
              {
                text: { vi: '37,5 cm', en: '37.5 cm' },
                feedback: { vi: '37,5 cm là nhân với k² = 25/4 (dùng cho diện tích, không phải độ dài đường cao).', en: '37.5 cm multiplies by k² = 25/4, which is for area rather than altitude.' }
              },
              {
                text: { vi: '12 cm', en: '12 cm' },
                feedback: { vi: '12 cm là nhân với 2, còn tỉ số k ở đây là 5/2 = 2,5.', en: '12 cm multiplies by 2, while k = 5/2 = 2.5.' }
              }
            ]
          },
          {
            id: 'm8sr-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Tam giác vuông ABC có một góc nhọn 35°. Nếu tam giác vuông DEF có một góc nhọn 55°, hai tam giác này có đồng dạng không?',
              en: 'Right triangle ABC has an acute angle of 35°. If right triangle DEF has an acute angle of 55°, are they similar?'
            },
            explain: {
              vi: 'Trong △ABC, góc nhọn còn lại là 90° − 35° = 55°, trùng với góc nhọn 55° của △DEF nên chúng đồng dạng.',
              en: 'In △ABC, the other acute angle is 90° − 35° = 55°, matching DEF’s 55° angle, so they are similar.'
            },
            options: [
              {
                text: { vi: 'Có, vì góc nhọn kia của △ABC đúng bằng 55°', en: 'Yes, because △ABC’s other acute angle is 55°' },
                feedback: { vi: 'Rất tinh ý: 90° − 35° = 55° nên hai tam giác vuông có góc nhọn tương ứng bằng nhau.', en: 'Great catch: 90° − 35° = 55°, giving a matching acute angle.' },
                correct: true
              },
              {
                text: { vi: 'Không, vì 35° khác 55°', en: 'No, because 35° does not equal 55°' },
                feedback: { vi: 'Hai góc nhọn trong tam giác vuông phụ nhau (tổng 90°), nên cần tính góc nhọn còn lại.', en: 'Acute angles in a right triangle sum to 90°, so always check the complementary angle.' }
              },
              {
                text: { vi: 'Chưa kết luận được vì chưa biết độ dài cạnh huyền', en: 'Cannot tell without knowing the hypotenuse' },
                feedback: { vi: 'Chỉ cần một cặp góc nhọn bằng nhau là đủ kết luận hai tam giác vuông đồng dạng.', en: 'One pair of equal acute angles already guarantees right-triangle similarity.' }
              }
            ]
          }
        ]
      },
      apply: {
        intro: {
          vi: 'Vận dụng tam giác vuông đồng dạng và hình đồng dạng vào đo đạc thực tế và in ảnh đúng tỉ lệ.',
          en: 'Apply similar right triangles and similar figures to real-world height measurement and photo scaling.'
        },
        questions: [
          {
            id: 'm8sr-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Để đo chiều cao cây phượng trên sân trường, Minh đặt gương phẳng trên mặt đất cách gốc cây 8 m, đứng lùi cách gương 1,6 m sao cho thấy ngọn cây trong gương. Biết mắt Minh cao 1,5 m, cây phượng cao bao nhiêu?',
              en: 'To measure a schoolyard tree, Minh places a flat mirror 8 m from the trunk and stands 1.6 m from the mirror to see the treetop. With Minh’s eyes 1.5 m high, how tall is the tree?'
            },
            explain: {
              vi: 'Góc tới bằng góc phản xạ tạo hai tam giác vuông đồng dạng. Chiều cao cây là 1,5 · (8 : 1,6) = 1,5 · 5 = 7,5 m.',
              en: 'Equal incidence and reflection angles form similar right triangles. Tree height = 1.5 · (8 : 1.6) = 1.5 · 5 = 7.5 m.'
            },
            options: [
              {
                text: { vi: '7,5 m', en: '7.5 m' },
                feedback: { vi: 'Chính xác: tỉ số khoảng cách 8 : 1,6 = 5, nên chiều cao cây là 1,5 · 5 = 7,5 m.', en: 'Correct: distance ratio 8 : 1.6 = 5, so tree height is 1.5 · 5 = 7.5 m.' },
                correct: true
              },
              {
                text: { vi: '6,0 m', en: '6.0 m' },
                feedback: { vi: 'Kiểm tra lại thương 8 : 1,6 = 5, không phải 4.', en: 'Recheck 8 : 1.6 = 5, not 4.' }
              },
              {
                text: { vi: '9,6 m', en: '9.6 m' },
                feedback: { vi: '9,6 m lấy nhầm 8 · 1,6 rồi chia khác tỉ số; phải nhân 1,5 với (8 : 1,6).', en: 'Multiply 1.5 by the ratio (8 : 1.6) = 5.' }
              }
            ]
          },
          {
            id: 'm8sr-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Một bức ảnh gốc cỡ 10 cm × 15 cm cần phóng to đồng dạng để in khổ có cạnh ngắn 24 cm mà không bị méo hình. Cạnh dài bức ảnh sau khi phóng phải là bao nhiêu?',
              en: 'A 10 cm × 15 cm photo is enlarged similarly without distortion so its short side becomes 24 cm. How long must the long side be?'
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
            front: { vi: 'Nêu ba trường hợp đồng dạng của hai tam giác vuông.', en: 'List the three right-triangle similarity cases.' },
            back: { vi: '1 góc nhọn bằng nhau; 2 cạnh góc vuông tỉ lệ; hoặc cạnh huyền và 1 cạnh góc vuông tỉ lệ.', en: '1 equal acute angle; 2 proportional legs; or proportional hypotenuse and 1 leg.' }
          },
          {
            id: 'm8sr-r2',
            front: { vi: 'Tỉ số hai đường cao tương ứng của hai tam giác đồng dạng tỉ số k bằng mấy?', en: 'What is the ratio of corresponding altitudes in similar triangles with factor k?' },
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
            back: { vi: 'Tia nắng song song tạo hai tam giác vuông có góc nhọn bằng nhau nên đồng dạng.', en: 'Parallel sun rays form similar right triangles with equal acute angles.' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
