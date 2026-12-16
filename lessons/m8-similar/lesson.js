/* [Gemini] Lô LO-1 — Toán 8 tập hai, Chương IX Bài 33–34 (KNTT). Tự soạn 100%. */
(function (root) {
  'use strict';
  var T = root.KL.svg.t, card = root.KL.svg.card;

  /* 1. Hook figure: two similar triangles 3-4-5 and 6-8-10 */
  var picHook = card(
    '<polygon points="32,164 112,164 62,104" fill="#dbeafe" stroke="#1d4ed8" stroke-width="3"/>' +
    T(72, 188, '4', '4', { size: 18, weight: 700, fill: '#1e3a8a' }) +
    T(36, 128, '3', '3', { size: 18, weight: 700, fill: '#1e3a8a' }) +
    T(100, 128, '5', '5', { size: 18, weight: 700, fill: '#1e3a8a' }) +
    '<polygon points="186,164 346,164 246,44" fill="#dcfce7" stroke="#15803d" stroke-width="3"/>' +
    T(266, 188, '8', '8', { size: 18, weight: 700, fill: '#14532d' }) +
    T(200, 96, '6', '6', { size: 18, weight: 700, fill: '#14532d' }) +
    T(312, 96, '10', '10', { size: 18, weight: 700, fill: '#14532d' }),
    216
  );

  /* 2. Why chain 1: Definition — equal angles & proportional sides */
  var picDef = card(
    '<polygon points="34,148 118,148 70,84" fill="#eff6ff" stroke="#1d4ed8" stroke-width="3"/>' +
    '<polygon points="200,148 368,148 272,20" fill="#ecfdf5" stroke="#059669" stroke-width="3"/>' +
    T(76, 174, '△ABC', '△ABC', { size: 18, weight: 700, fill: '#1d4ed8' }) +
    T(284, 174, '△A\'B\'C\'', '△A\'B\'C\'', { size: 18, weight: 700, fill: '#047857' }) +
    T(200, 212, 'Góc bằng nhau, cạnh tỉ lệ k', 'Equal angles, side ratio k', { size: 18, weight: 700, fill: '#1e293b' }),
    248
  );

  /* 3. Why chain 2: Parallel line cuts two sides (Thales link) */
  var picParallel = card(
    '<polygon points="90,174 310,174 185,28" fill="#f8fafc" stroke="#1d4ed8" stroke-width="3"/>' +
    '<line x1="138" y1="101" x2="248" y2="101" stroke="#c2410c" stroke-width="3.5"/>' +
    T(185, 20, 'A', 'A', { size: 18, weight: 700, fill: '#1e293b' }) +
    T(74, 182, 'B', 'B', { size: 18, weight: 700, fill: '#1e293b' }) +
    T(324, 182, 'C', 'C', { size: 18, weight: 700, fill: '#1e293b' }) +
    T(118, 106, 'M', 'M', { size: 18, weight: 700, fill: '#c2410c' }) +
    T(266, 106, 'N', 'N', { size: 18, weight: 700, fill: '#c2410c' }) +
    T(200, 208, 'MN // BC ⇒ △AMN ∽ △ABC', 'MN // BC ⇒ △AMN ∽ △ABC', { size: 18, weight: 700, fill: '#9a3412' }),
    236
  );

  /* 4. Why chain 3: Three similarity criteria c.c.c, c.g.c, g.g */
  var picCases = card(
    '<rect x="14" y="22" width="116" height="176" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>' +
    T(72, 62, 'c.c.c', 'SSS', { size: 21, weight: 800, fill: '#1d4ed8' }) +
    T(72, 134, '3 cạnh tỉ lệ', '3 side ratios', { size: 18, weight: 700, fill: '#334155' }) +
    '<rect x="142" y="22" width="116" height="176" rx="12" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>' +
    T(200, 62, 'c.g.c', 'SAS', { size: 21, weight: 800, fill: '#047857' }) +
    T(200, 134, '2 cạnh + góc', '2 sides + inc.', { size: 18, weight: 700, fill: '#334155' }) +
    '<rect x="270" y="22" width="116" height="176" rx="12" fill="#fff7ed" stroke="#c2410c" stroke-width="2"/>' +
    T(328, 62, 'g.g', 'AA', { size: 21, weight: 800, fill: '#c2410c' }) +
    T(328, 134, '2 góc bằng', '2 equal ang.', { size: 18, weight: 700, fill: '#334155' }),
    220
  );

  /* 5. Summary map */
  var picSummary = card(
    '<rect x="64" y="12" width="272" height="54" rx="12" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>' +
    T(200, 42, '△A\'B\'C\' ∽ △ABC (tỉ số k)', '△A\'B\'C\' ∽ △ABC (ratio k)', { size: 18, weight: 700, fill: '#1e3a8a' }) +
    '<path d="M200 66 V86 M72 86 H328 M72 86 V104 M200 86 V104 M328 86 V104" fill="none" stroke="#64748b" stroke-width="2.5"/>' +
    '<rect x="14" y="104" width="116" height="106" rx="10" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2"/>' +
    T(72, 146, 'c.c.c', 'SSS', { size: 20, weight: 700, fill: '#1d4ed8' }) +
    '<rect x="142" y="104" width="116" height="106" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>' +
    T(200, 146, 'c.g.c', 'SAS', { size: 20, weight: 700, fill: '#047857' }) +
    '<rect x="270" y="104" width="116" height="106" rx="10" fill="#fff7ed" stroke="#c2410c" stroke-width="2"/>' +
    T(328, 146, 'g.g', 'AA', { size: 20, weight: 700, fill: '#c2410c' }),
    224
  );

  /* 6. Connect figure: Grade 7 congruent (k = 1) -> Grade 8 similar (any k > 0) */
  var picConnect = card(
    '<rect x="16" y="16" width="368" height="114" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>' +
    T(200, 48, 'Lớp 7: Hai tam giác bằng nhau', 'Grade 7: Congruent triangles', { size: 19, weight: 700, fill: '#1d4ed8' }) +
    T(200, 102, 'Góc bằng nhau, cạnh bằng nhau (k = 1)', 'Equal angles, equal sides (k = 1)', { size: 18, weight: 700, fill: '#334155' }) +
    '<path d="M200 132 V160 M193 151 L200 160 L207 151" fill="none" stroke="#64748b" stroke-width="3" stroke-linecap="round"/>' +
    '<rect x="16" y="164" width="368" height="118" rx="12" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>' +
    T(200, 198, 'Lớp 8: Hai tam giác đồng dạng', 'Grade 8: Similar triangles', { size: 19, weight: 700, fill: '#047857' }) +
    T(200, 252, 'Góc bằng nhau, cạnh tỉ lệ k > 0', 'Equal angles, side ratio k > 0', { size: 18, weight: 700, fill: '#065f46' }),
    298
  );

  /* 7. Practice find-error figure: angle NOT included between the two given sides */
  var picNotIncluded = card(
    '<polygon points="34,162 154,162 104,68" fill="#fff7ed" stroke="#c2410c" stroke-width="3"/>' +
    T(94, 186, '6', '6', { size: 18, weight: 700, fill: '#9a3412' }) +
    T(54, 106, '4', '4', { size: 18, weight: 700, fill: '#9a3412' }) +
    T(124, 148, '50°', '50°', { size: 18, weight: 700, fill: '#dc2626' }) +
    '<polygon points="212,162 362,162 302,44" fill="#eff6ff" stroke="#1d4ed8" stroke-width="3"/>' +
    T(288, 186, '9', '9', { size: 18, weight: 700, fill: '#1e3a8a' }) +
    T(244, 96, '6', '6', { size: 18, weight: 700, fill: '#1e3a8a' }) +
    T(258, 148, '50°', '50°', { size: 18, weight: 700, fill: '#1d4ed8' }),
    214
  );

  root.KL.registerLesson({
    id: 'm8-similar',
    version: 1,
    minutes: 25,
    summary: {
      vi: 'Vì sao hai tam giác to nhỏ khác nhau vẫn giữ nguyên dáng, và cần ít nhất bao nhiêu dữ kiện để kết luận đồng dạng?',
      en: 'Why do scaled triangles keep the same shape, and what is the least data needed to prove similarity?'
    },
    terms: [
      { vi: 'tam giác đồng dạng', en: 'similar triangles' },
      { vi: 'tỉ số đồng dạng', en: 'scale factor' },
      { vi: 'góc xen giữa', en: 'included angle' },
      { vi: 'đỉnh tương ứng', en: 'corresponding vertices' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-16', title: { vi: 'Hai tam giác đồng dạng', en: 'Similar triangles' }, url: 'https://www.youtube.com/watch?v=DSaKTM_Kv-0' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-16', title: { vi: 'Ba trường hợp đồng dạng của tam giác', en: 'Three similarity tests for triangles' }, url: 'https://www.youtube.com/watch?v=Cg2oc7-0UIw' },
      { kind: 'video', lang: 'vi', source: 'Thầy An', verified: '2026-12-16', title: { vi: 'Lí thuyết và ví dụ tam giác đồng dạng', en: 'Theory and examples of similar triangles' }, url: 'https://www.youtube.com/watch?v=DjcQ3NwiAOg' },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Ba trường hợp đồng dạng SSS SAS AA', en: 'Similar triangles SSS SAS AA' },
        url: 'https://www.youtube.com/results?search_query=similar+triangles+SSS+SAS+AA+grade+8'
      },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Tỉ số đồng dạng và tìm cạnh chưa biết', en: 'Scale factor and missing sides of similar triangles' },
        url: 'https://www.youtube.com/results?search_query=scale+factor+missing+sides+similar+triangles'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Lan cắt hai tam giác giấy: một tam giác có các cạnh 3 cm, 4 cm, 5 cm và một tam giác lớn hơn có các cạnh 6 cm, 8 cm, 10 cm.',
          en: 'Lan cuts two paper triangles: one with sides 3 cm, 4 cm, 5 cm and a larger one with sides 6 cm, 8 cm, 10 cm.'
        },
        prompt: {
          vi: 'Khi đặt chồng từng góc tương ứng của hai tam giác này lên nhau, con dự đoán điều gì xảy ra?',
          en: 'When you place corresponding corners of these two triangles on top of each other, what happens?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'Hai tam giác có cạnh 3, 4, 5 và 6, 8, 10 vẽ đúng tỉ lệ cạnh.',
            en: 'Two triangles with sides 3, 4, 5 and 6, 8, 10 drawn to scale.'
          }
        },
        options: [
          { text: { vi: 'Các góc tương ứng khớp khít bằng nhau', en: 'Corresponding angles match and are equal' } },
          { text: { vi: 'Các góc tam giác lớn gấp đôi tam giác nhỏ', en: 'Angles of the big triangle are doubled' } },
          { text: { vi: 'Chỉ có một góc bằng nhau, hai góc kia lệch', en: 'Only one angle matches; the other two differ' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Mọi cạnh đều gấp đôi nên các góc tương ứng giữ nguyên tuyệt đối. Đó là hai tam giác đồng dạng với tỉ số k = 2.',
          en: 'Every side doubles while every corresponding angle stays identical. The two triangles are similar with scale factor k = 2.'
        }
      },
      explore: {
        intro: {
          vi: 'Kéo thanh tỉ số k để phóng to hoặc thu nhỏ tam giác và kiểm tra ba trường hợp đồng dạng c.c.c, c.g.c và g.g.',
          en: 'Drag the scale factor k to resize the triangle and inspect the three similarity criteria: SSS, SAS, and AA.'
        },
        widget: 'm8-similar/triangle-scaler',
        tasks: [
          { id: 't-scale', text: { vi: 'Kéo thanh k để thấy cạnh đổi tỉ lệ còn góc giữ nguyên.', en: 'Drag k to see sides scale while angles stay fixed.' }, auto: true },
          { id: 't-k1', text: { vi: 'Đưa k về đúng 1 để thấy hai tam giác bằng nhau.', en: 'Set k to 1 to see congruent triangles.' }, auto: true },
          { id: 't-cgc', text: { vi: 'Bấm Kiểm tra c.g.c để xem hai cạnh và góc xen giữa.', en: 'Click Check SAS to inspect two sides and the included angle.' }, auto: true },
          { id: 't-gg', text: { vi: 'Bấm Kiểm tra g.g để thấy hai góc bằng nhau đã đủ.', en: 'Click Check AA to see two equal angles suffice.' }, auto: true }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              {
                text: { vi: '△A\'B\'C\' ∽ △ABC nghĩa là các góc tương ứng bằng nhau và các cạnh tương ứng tỉ lệ theo tỉ số k.', en: '△A\'B\'C\' ∽ △ABC means corresponding angles are equal and corresponding sides share ratio k.' },
                alt: { vi: 'Hai tam giác đồng dạng ABC và A phẩy B phẩy C phẩy có góc bằng nhau và cạnh tỉ lệ k.', en: 'Similar triangles ABC and A prime B prime C prime with equal angles and ratio k.' },
                svg: picDef
              },
              {
                text: { vi: 'Đường thẳng song song một cạnh cắt hai cạnh kia tạo ra tam giác mới đồng dạng với tam giác đã cho.', en: 'A line parallel to one side cutting the other two forms a smaller triangle similar to the original.' },
                alt: { vi: 'Tam giác ABC có đoạn MN song song với BC tạo nên tam giác AMN đồng dạng tam giác ABC.', en: 'Triangle ABC with segment MN parallel to BC forming triangle AMN similar to ABC.' },
                svg: picParallel
              },
              {
                text: { vi: 'Không cần đo đủ 6 yếu tố: chỉ cần c.c.c, c.g.c (góc xen giữa) hoặc g.g là đủ kết luận đồng dạng.', en: 'You need not measure all 6 parts: SSS, SAS (included angle), or AA is enough.' },
                alt: { vi: 'Ba thẻ tóm tắt ba trường hợp đồng dạng: c.c.c, c.g.c và g.g.', en: 'Three summary cards for similarity cases: SSS, SAS, and AA.' },
                svg: picCases
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: {
              vi: '**Hai cạnh tỉ lệ và một góc bất kì bằng nhau là đủ c.g.c.** Sai. Góc bằng nhau bắt buộc phải xen giữa hai cạnh tỉ lệ đó.',
              en: '**Two proportional sides and any equal angle give SAS.** Wrong. The equal angle must lie between those two sides.'
            }
          },
          {
            type: 'callout',
            kind: 'tip',
            text: {
              vi: 'Thứ tự đỉnh rất quan trọng: viết △A\'B\'C\' ∽ △ABC theo tỉ số k thì △ABC ∽ △A\'B\'C\' theo tỉ số 1/k.',
              en: 'Vertex order matters: if △A\'B\'C\' ∽ △ABC with ratio k, then △ABC ∽ △A\'B\'C\' with ratio 1/k.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'm8sm-chk1',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Vì sao chỉ cần hai góc tương ứng bằng nhau (g.g) là đủ kết luận hai tam giác đồng dạng?',
                en: 'Why are just two pairs of equal angles (AA) enough to prove two triangles similar?'
              },
              explain: {
                vi: 'Tổng ba góc của tam giác luôn bằng 180°, nên hai góc bằng nhau kéo theo góc thứ ba cũng bằng nhau và các cạnh tương ứng tỉ lệ.',
                en: 'Triangle angles sum to 180°, so two equal angles force the third to match as well, fixing the shape.'
              },
              options: [
                {
                  text: { vi: 'Góc thứ ba tự động bằng nhau nhờ tổng 180°', en: 'The third angle automatically matches via the 180° sum' },
                  feedback: { vi: 'Chính xác. Khi cả ba góc bằng nhau thì hai tam giác có cùng hình dạng và cạnh tỉ lệ.', en: 'Exactly. All three angles match, locking in the same shape and side ratios.' },
                  correct: true
                },
                {
                  text: { vi: 'Hai góc bằng nhau suy ra các cạnh bằng nhau', en: 'Two equal angles force all sides to be equal' },
                  feedback: { vi: 'Các cạnh chỉ tỉ lệ theo tỉ số k, không nhất thiết bằng nhau.', en: 'Sides are proportional by k, not necessarily equal.' }
                },
                {
                  text: { vi: 'Mọi tam giác có hai góc bằng nhau đều là tam giác cân', en: 'Any triangle with two equal angles is isosceles' },
                  feedback: { vi: 'Ở đây là hai cặp góc tương ứng của hai tam giác khác nhau bằng nhau.', en: 'AA compares two pairs of angles across two different triangles.' }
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
            vi: 'Sơ đồ hai tam giác đồng dạng tỉ số k cùng ba trường hợp c.c.c, c.g.c và g.g.',
            en: 'Map of similar triangles with scale factor k and three cases: SSS, SAS, AA.'
          }
        },
        keyPoints: [
          { text: { vi: 'Hai tam giác đồng dạng có góc bằng nhau, cạnh tỉ lệ k.', en: 'Similar triangles have equal angles and side ratio k.' }, svg: picDef, alt: { vi: 'Hai tam giác đồng dạng góc bằng nhau và cạnh tỉ lệ k.', en: 'Two similar triangles with equal angles and scale factor k.' } },
          { text: { vi: 'Đường song song một cạnh tạo tam giác mới đồng dạng.', en: 'A line parallel to one side forms a similar triangle.' }, svg: picParallel, alt: { vi: 'Tam giác ABC có MN song song BC tạo tam giác AMN đồng dạng.', en: 'Triangle ABC with MN parallel to BC forming similar triangle AMN.' } },
          { text: { vi: 'Ba trường hợp đồng dạng: c.c.c, c.g.c (góc xen giữa), g.g.', en: 'Three criteria: SSS, SAS (included angle), and AA.' }, svg: picCases, alt: { vi: 'Ba thẻ tóm tắt ba trường hợp đồng dạng c.c.c, c.g.c và g.g.', en: 'Three summary cards for SSS, SAS, and AA.' } }
        ],
        links: [
          {
            lesson: 'm7-congruent-triangles',
            note: {
              vi: 'Ở lớp 7 con đã học hai tam giác bằng nhau (c.c.c, c.g.c, g.c.g); đó chính là trường hợp đặc biệt của đồng dạng khi tỉ số k = 1.',
              en: 'Grade 7 covered congruent triangles (SSS, SAS, ASA), which is the special case of similarity when scale factor k = 1.'
            }
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'm8sm-p1',
            type: 'mcq',
            kind: 'connect',
            prompt: {
              vi: 'Nối với bài lớp 7 về hai tam giác bằng nhau: nếu △MNP = △ABC thì △MNP có đồng dạng với △ABC không, và tỉ số đồng dạng k bằng mấy?',
              en: 'Connecting to grade 7 congruence: if △MNP ≅ △ABC, are they similar, and what is the scale factor k?'
            },
            figure: {
              svg: picConnect,
              alt: {
                vi: 'Sơ đồ nối hai tam giác bằng nhau lớp 7 (k = 1) với hai tam giác đồng dạng lớp 8 (k > 0).',
                en: 'Diagram connecting grade 7 congruence (k = 1) to grade 8 similarity (k > 0).'
              }
            },
            explain: {
              vi: 'Hai tam giác bằng nhau có các góc tương ứng bằng nhau và tỉ số các cạnh tương ứng đều bằng 1, nên chúng đồng dạng với k = 1.',
              en: 'Congruent triangles have equal angles and every side ratio equals 1, so they are similar with k = 1.'
            },
            options: [
              {
                text: { vi: 'Có, đồng dạng với tỉ số k = 1', en: 'Yes, similar with scale factor k = 1' },
                feedback: { vi: 'Chuẩn xác: bằng nhau là trường hợp đặc biệt của đồng dạng khi k = 1.', en: 'Spot on: congruence is the special case of similarity where k = 1.' },
                correct: true
              },
              {
                text: { vi: 'Không, vì hai tam giác đồng dạng phải khác cỡ', en: 'No, because similar triangles must differ in size' },
                feedback: { vi: 'Tỉ số đồng dạng k là số dương bất kì, kể cả k = 1.', en: 'Scale factor k can be any positive number, including 1.' }
              },
              {
                text: { vi: 'Có, nhưng tỉ số đồng dạng bằng 0', en: 'Yes, but with scale factor k = 0' },
                feedback: { vi: 'Nếu k = 0 thì mọi cạnh đều bằng 0, không tạo thành tam giác.', en: 'If k = 0, every side would have length 0.' }
              }
            ]
          },
          {
            id: 'm8sm-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Hai tam giác trên hình có tỉ số hai cặp cạnh 4 : 6 = 6 : 9 = 2/3 và cùng có một góc 50°. Nam kết luận chúng đồng dạng theo c.g.c. Nam nhầm chỗ nào?',
              en: 'The two triangles shown have side ratios 4 : 6 = 6 : 9 = 2/3 and both have a 50° angle. Nam concludes SAS similarity. Where is the mistake?'
            },
            figure: {
              svg: picNotIncluded,
              alt: {
                vi: 'Hai tam giác có cạnh 4, 6 và 6, 9; góc 50 độ ở tam giác trái không xen giữa cạnh 4 và 6.',
                en: 'Two triangles with sides 4, 6 and 6, 9; the 50-degree angle on the left is not between sides 4 and 6.'
              }
            },
            explain: {
              vi: 'Ở tam giác bên trái, góc 50° không nằm xen giữa hai cạnh 4 và 6, nên không đủ điều kiện áp dụng trường hợp c.g.c.',
              en: 'In the left triangle, the 50° angle is not between sides 4 and 6, so SAS does not apply.'
            },
            options: [
              {
                text: { vi: 'Góc 50° ở tam giác trái không xen giữa hai cạnh tỉ lệ', en: 'The 50° angle on the left is not between the two sides' },
                feedback: { vi: 'Rất chính xác: điều kiện c.g.c đòi hỏi góc bằng nhau phải xen giữa đúng hai cạnh tỉ lệ.', en: 'Sharp catch: SAS requires the equal angle to be included between the two proportional sides.' },
                correct: true
              },
              {
                text: { vi: 'Tỉ số 4 : 6 khác với tỉ số 6 : 9', en: 'The ratio 4 : 6 differs from 6 : 9' },
                feedback: { vi: 'Cả 4 : 6 và 6 : 9 đều rút gọn bằng 2/3; lỗi nằm ở vị trí góc 50°.', en: 'Both 4 : 6 and 6 : 9 equal 2/3; the error is the angle position.' }
              },
              {
                text: { vi: 'Phải có thêm góc thứ hai bằng 50° mới kết luận được', en: 'A second 50° angle is needed for SAS' },
                feedback: { vi: 'Trường hợp c.g.c chỉ cần một cặp góc bằng nhau, miễn là góc xen giữa.', en: 'SAS needs only one equal angle pair, provided it is the included angle.' }
              }
            ]
          },
          {
            id: 'm8sm-p3',
            type: 'mcq',
            kind: 'compute',
            prompt: {
              vi: 'Cho △A\'B\'C\' ∽ △ABC theo tỉ số k = 3/2. Biết cạnh AB = 8 cm, độ dài cạnh tương ứng A\'B\' bằng bao nhiêu?',
              en: 'Given △A\'B\'C\' ∽ △ABC with scale factor k = 3/2 and AB = 8 cm, what is the corresponding side A\'B\'?'
            },
            explain: {
              vi: 'Vì A\'B\' : AB = k = 3/2 nên A\'B\' = 8 · (3/2) = 12 cm.',
              en: 'Since A\'B\' : AB = k = 3/2, we get A\'B\' = 8 · (3/2) = 12 cm.'
            },
            options: [
              {
                text: { vi: '12 cm', en: '12 cm' },
                feedback: { vi: 'Tốt lắm: A\'B\' = (3/2) · 8 = 12 cm.', en: 'Well done: A\'B\' = (3/2) · 8 = 12 cm.' },
                correct: true
              },
              {
                text: { vi: '16/3 cm', en: '16/3 cm' },
                feedback: { vi: '16/3 cm là nhân với 2/3 (tỉ số ngược của △ABC với △A\'B\'C\').', en: '16/3 cm multiplies by 2/3, which is the reverse ratio.' }
              },
              {
                text: { vi: '10 cm', en: '10 cm' },
                feedback: { vi: 'Cạnh tương ứng thay đổi theo phép nhân với k, không phải cộng thêm.', en: 'Corresponding sides scale by multiplication, not addition.' }
              }
            ]
          },
          {
            id: 'm8sm-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Nếu △A\'B\'C\' ∽ △ABC theo tỉ số k = 3/4, thì △ABC ∽ △A\'B\'C\' theo tỉ số nào?',
              en: 'If △A\'B\'C\' ∽ △ABC with ratio k = 3/4, what is the scale factor of △ABC ∽ △A\'B\'C\'?'
            },
            explain: {
              vi: 'Đổi chiều hai tam giác đồng dạng thì tỉ số đồng dạng là nghịch đảo: 1 : (3/4) = 4/3.',
              en: 'Reversing the order of similar triangles takes the reciprocal ratio: 1 : (3/4) = 4/3.'
            },
            options: [
              {
                text: { vi: '4/3', en: '4/3' },
                feedback: { vi: 'Đúng rồi: đảo thứ tự hai tam giác thì lấy nghịch đảo 1/k = 4/3.', en: 'Right: swapping the order gives the reciprocal 1/k = 4/3.' },
                correct: true
              },
              {
                text: { vi: '3/4', en: '3/4' },
                feedback: { vi: '3/4 là tỉ số từ tam giác nhỏ sang lớn, còn đảo lại phải lớn hơn 1.', en: '3/4 goes small-to-large; the reverse ratio must exceed 1.' }
              },
              {
                text: { vi: '1/4', en: '1/4' },
                feedback: { vi: '1/4 là lấy 1 − 3/4, không phải nghịch đảo của 3/4.', en: '1/4 is 1 − 3/4, not the reciprocal of 3/4.' }
              }
            ]
          },
          {
            id: 'm8sm-p5',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Cho △ABC có góc A = 40°, góc B = 75° và △DEF có góc D = 40°, góc F = 65°. Hai tam giác này có đồng dạng không?',
              en: 'Triangle ABC has A = 40°, B = 75°, and triangle DEF has D = 40°, F = 65°. Are they similar?'
            },
            explain: {
              vi: 'Trong △ABC, góc C = 180° − 40° − 75° = 65° = góc F. Do có góc A = góc D và góc C = góc F nên △ABC ∽ △DEF (g.g).',
              en: 'In △ABC, C = 180° − 40° − 75° = 65° = F. With A = D and C = F, △ABC ∽ △DEF by AA.'
            },
            options: [
              {
                text: { vi: 'Có, đồng dạng theo trường hợp g.g vì góc C = 65° = góc F', en: 'Yes, similar by AA because angle C = 65° = angle F' },
                feedback: { vi: 'Chính xác: tính góc còn lại C = 65° thấy ngay hai cặp góc bằng nhau.', en: 'Correct: finding the third angle C = 65° reveals two matching pairs.' },
                correct: true
              },
              {
                text: { vi: 'Không, vì 75° khác 65°', en: 'No, because 75° does not equal 65°' },
                feedback: { vi: 'Đừng vội so góc B với góc F trước khi tính góc thứ ba của mỗi tam giác.', en: 'Always compute the third angle before ruling out a match.' }
              },
              {
                text: { vi: 'Chưa đủ dữ kiện vì chưa biết độ dài cạnh nào', en: 'Not enough data without any side lengths' },
                feedback: { vi: 'Trường hợp g.g chỉ cần hai cặp góc tương ứng bằng nhau, không cần cạnh.', en: 'AA needs only two equal angle pairs and no side lengths.' }
              }
            ]
          }
        ]
      },
      apply: {
        intro: {
          vi: 'Vận dụng hai tam giác đồng dạng vào bản vẽ mô hình và đo khoảng cách gián tiếp.',
          en: 'Apply similar triangles to scale models and indirect distance measurements.'
        },
        questions: [
          {
            id: 'm8sm-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Để đo chiều rộng con rạch AB, nhóm học sinh cắm cọc tạo △AMN với MN // BC, đo được AM = 6 m, AB = 18 m và MN = 5 m. Chiều rộng BC của con rạch bằng bao nhiêu?',
              en: 'To measure canal width BC, students stake △AMN with MN // BC, measuring AM = 6 m, AB = 18 m, and MN = 5 m. How wide is BC?'
            },
            figure: {
              svg: picParallel,
              alt: {
                vi: 'Tam giác ABC có đoạn MN song song BC với AM = 6 m, AB = 18 m, MN = 5 m.',
                en: 'Triangle ABC with MN parallel to BC where AM = 6 m, AB = 18 m, MN = 5 m.'
              }
            },
            explain: {
              vi: 'Vì MN // BC nên △AMN ∽ △ABC, suy ra MN : BC = AM : AB = 6 : 18 = 1/3. Vậy BC = 5 · 3 = 15 m.',
              en: 'Since MN // BC, △AMN ∽ △ABC, so MN : BC = AM : AB = 6 : 18 = 1/3. Thus BC = 5 · 3 = 15 m.'
            },
            options: [
              {
                text: { vi: '15 m', en: '15 m' },
                feedback: { vi: 'Chính xác: AB gấp 3 lần AM nên BC gấp 3 lần MN, tức 5 · 3 = 15 m.', en: 'Correct: AB is 3 times AM, so BC is 3 times MN, giving 15 m.' },
                correct: true
              },
              {
                text: { vi: '10 m', en: '10 m' },
                feedback: { vi: '10 m là nhân với (18 − 6) : 6 = 2, nhưng tỉ số đồng dạng phải lấy AB : AM = 18 : 6 = 3.', en: '10 m uses BM : AM = 2 instead of full side AB : AM = 3.' }
              },
              {
                text: { vi: '17 m', en: '17 m' },
                feedback: { vi: 'Không cộng thêm hiệu 18 − 6 vào MN; phải nhân theo tỉ số đồng dạng.', en: 'Use the side ratio rather than adding 18 − 6 to MN.' }
              }
            ]
          },
          {
            id: 'm8sm-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Một tấm buồm tam giác mô hình có các cạnh 12 cm, 15 cm, 18 cm đồng dạng với tấm buồm thật có cạnh ngắn nhất dài 2,4 m. Cạnh dài nhất của tấm buồm thật là bao nhiêu?',
              en: 'A model triangular sail has sides 12 cm, 15 cm, 18 cm and is similar to a real sail whose shortest side is 2.4 m. What is the real sail’s longest side?'
            },
            explain: {
              vi: 'Đổi 2,4 m = 240 cm. Tỉ số đồng dạng k = 240 : 12 = 20. Cạnh dài nhất thật là 18 · 20 = 360 cm = 3,6 m.',
              en: 'Convert 2.4 m = 240 cm. Scale factor k = 240 : 12 = 20. Longest real side = 18 · 20 = 360 cm = 3.6 m.'
            },
            options: [
              {
                text: { vi: '3,6 m', en: '3.6 m' },
                feedback: { vi: 'Chuẩn rồi: 240 : 12 = 20, nên 18 cm · 20 = 360 cm = 3,6 m.', en: 'Exact: 240 : 12 = 20, so 18 cm · 20 = 360 cm = 3.6 m.' },
                correct: true
              },
              {
                text: { vi: '3,0 m', en: '3.0 m' },
                feedback: { vi: '3,0 m là độ dài cạnh giữa (15 cm · 20), đề hỏi cạnh dài nhất ứng với 18 cm.', en: '3.0 m corresponds to the 15 cm side, not the longest 18 cm side.' }
              },
              {
                text: { vi: '2,46 m', en: '2.46 m' },
                feedback: { vi: 'Không cộng thêm 6 cm vào 2,4 m; mọi cạnh phải phóng to cùng tỉ số 20.', en: 'Multiply by scale factor 20 rather than adding 6 cm.' }
              }
            ]
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'm8sm-r1',
            front: { vi: 'Hai tam giác đồng dạng có đặc điểm gì?', en: 'What defines two similar triangles?' },
            back: { vi: 'Các góc tương ứng bằng nhau và các cạnh tương ứng tỉ lệ theo tỉ số k.', en: 'Corresponding angles are equal and corresponding sides share scale factor k.' }
          },
          {
            id: 'm8sm-r2',
            front: { vi: 'Nếu △A\'B\'C\' ∽ △ABC theo tỉ số k thì ngược lại tỉ số là mấy?', en: 'If △A\'B\'C\' ∽ △ABC has ratio k, what is the reverse ratio?' },
            back: { vi: '△ABC ∽ △A\'B\'C\' theo tỉ số nghịch đảo 1/k.', en: '△ABC ∽ △A\'B\'C\' with the reciprocal scale factor 1/k.' }
          },
          {
            id: 'm8sm-r3',
            front: { vi: 'Nêu ba trường hợp đồng dạng của hai tam giác.', en: 'Name the three triangle similarity criteria.' },
            back: { vi: 'Cạnh–cạnh–cạnh (c.c.c), cạnh–góc–cạnh (c.g.c), và góc–góc (g.g).', en: 'Side-Side-Side (SSS), Side-Angle-Side (SAS), and Angle-Angle (AA).' }
          },
          {
            id: 'm8sm-r4',
            front: { vi: 'Trong trường hợp c.g.c, góc bằng nhau phải nằm ở đâu?', en: 'In SAS similarity, where must the equal angle be?' },
            back: { vi: 'Phải nằm xen giữa hai cạnh tỉ lệ tương ứng.', en: 'It must be the included angle between the two proportional sides.' }
          },
          {
            id: 'm8sm-r5',
            front: { vi: 'Đường thẳng song song BC cắt AB, AC tại M, N cho kết luận gì?', en: 'What does a line parallel to BC cutting AB, AC at M, N give?' },
            back: { vi: 'Tạo tam giác mới đồng dạng với tam giác ban đầu: △AMN ∽ △ABC.', en: 'It forms a new triangle similar to the original: △AMN ∽ △ABC.' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
