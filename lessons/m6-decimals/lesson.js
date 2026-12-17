/* Lesson: m6-decimals — Số thập phân, tính toán, làm tròn và ước lượng (Toán 6 KNTT · Chương VII Bài 28–30). */
(function (root) {
  'use strict';
  var T = root.KL.svg.t;
  var card = root.KL.svg.card;

  /* Hook figure (distinct from all why-chain figures): number line from -4 to -3 showing -3,8 < -3,25.
   * Exact scale: x=40 is -4.0, x=360 is -3.0 (320 px per 1.0 unit => 32 px per 0.1).
   * -3.8 => x = 40 + 0.2*320 = 104.
   * -3.25 => x = 40 + 0.75*320 = 280. */
  var picHook = card([
    '<line x1="26" y1="96" x2="376" y2="96" stroke="#334155" stroke-width="2.6"/>',
    '<polygon points="376,96 364,89 364,103" fill="#334155"/>',
    '<line x1="40" y1="86" x2="40" y2="106" stroke="#334155" stroke-width="2"/>',
    '<line x1="200" y1="88" x2="200" y2="104" stroke="#64748b" stroke-width="1.8"/>',
    '<line x1="360" y1="86" x2="360" y2="106" stroke="#334155" stroke-width="2"/>',

    '<text x="40" y="130" text-anchor="middle" font-size="18" font-weight="700" fill="#334155">−4</text>',
    '<text x="200" y="130" text-anchor="middle" font-size="18" fill="#64748b">−3,5</text>',
    '<text x="360" y="130" text-anchor="middle" font-size="18" font-weight="700" fill="#334155">−3</text>',

    '<circle cx="104" cy="96" r="7" fill="#dc2626"/>',
    '<text x="104" y="72" text-anchor="middle" font-size="18" font-weight="700" fill="#dc2626">−3,8 °C</text>',
    T(104, 34, 'Sáng sớm', 'Early AM', { size: 18, weight: 700, fill: '#991b1b' }),

    '<circle cx="280" cy="96" r="7" fill="#1d4ed8"/>',
    '<text x="280" y="72" text-anchor="middle" font-size="18" font-weight="700" fill="#1d4ed8">−3,25 °C</text>',
    T(280, 34, 'Tối qua', 'Last night', { size: 18, weight: 700, fill: '#1d4ed8' }),

    T(200, 174, 'Bên nào trên trục số lạnh hơn?', 'Which temperature is colder?', { size: 18, weight: 700, fill: '#334155' })
  ].join(''), 212);

  /* Chain 1: Decimal fractions, negative decimals, and ordering. */
  var picNegDec = card([
    '<rect x="16" y="12" width="368" height="90" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>',
    T(200, 38, 'Phân số thập phân ↔ Số thập phân', 'Decimal fraction ↔ Decimal', { size: 18, weight: 700, fill: '#1d4ed8' }),
    '<text x="200" y="88" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">−17/10 = −1,7  ·  −25/100 = −0,25</text>',

    '<rect x="16" y="114" width="368" height="90" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>',
    T(200, 140, 'So sánh: a > b > 0 ⇒ −a < −b', 'Order: a > b > 0 ⇒ −a < −b', { size: 18, weight: 700, fill: '#92400e' }),
    '<text x="200" y="190" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">0,30 > 0,25  ·  −7,6 < −7,52</text>'
  ].join(''), 218);

  /* Chain 2: Adding and subtracting positive/negative decimals. */
  var picAddSub = card([
    '<rect x="16" y="12" width="368" height="90" rx="10" fill="#ecfdf5" stroke="#0f766e" stroke-width="1.6"/>',
    T(200, 38, 'Cùng dấu: cộng phần số, giữ dấu', 'Like signs: add values, keep sign', { size: 18, weight: 700, fill: '#065f46' }),
    '<text x="200" y="88" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">(−2,5) + (−0,25) = −2,75</text>',

    '<rect x="16" y="114" width="368" height="90" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>',
    T(200, 140, 'Trừ = cộng số đối (đặt thẳng phẩy)', 'Sub = add opposite (align dots)', { size: 18, weight: 700, fill: '#1d4ed8' }),
    '<text x="200" y="190" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">3,2 − 5,7 = −(5,7 − 3,2) = −2,5</text>'
  ].join(''), 218);

  /* Chain 3: Multiplying and dividing decimals with sign rules. */
  var picMulDiv = card([
    '<rect x="16" y="12" width="368" height="90" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>',
    T(200, 38, 'Nhân: đếm tổng chữ số thập phân', 'Multiply: count decimal places', { size: 18, weight: 700, fill: '#1d4ed8' }),
    '<text x="200" y="88" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">(−1,2) × 0,4 = −0,48 (1 + 1 = 2)</text>',

    '<rect x="16" y="114" width="368" height="90" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6"/>',
    T(200, 140, 'Chia: cùng dấu (+), khác dấu (−)', 'Divide: like (+), unlike (−)', { size: 18, weight: 700, fill: '#991b1b' }),
    '<text x="200" y="190" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">(−3,6) : (−0,9) = 36 : 9 = 4</text>'
  ].join(''), 218);

  /* Chain 4: Rounding rule & estimation. */
  var picRoundEst = card([
    '<rect x="16" y="12" width="368" height="106" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>',
    T(200, 36, 'Nhìn đúng 1 chữ số ngay bên phải', 'Check 1 digit to the right only', { size: 18, weight: 700, fill: '#92400e' }),
    T(200, 84, '< 5 giữ nguyên · ≥ 5 tăng 1', '< 5 keep · ≥ 5 add 1', { size: 18, weight: 700, fill: '#0f172a' }),

    '<rect x="16" y="128" width="368" height="96" rx="10" fill="#ecfdf5" stroke="#0f766e" stroke-width="1.6"/>',
    T(200, 152, 'Ước lượng: làm tròn trước rồi tính', 'Estimate: round first, then compute', { size: 18, weight: 700, fill: '#065f46' }),
    '<text x="200" y="206" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">2,9 × 38 000 ≈ 3 × 40 000 = 120 000</text>'
  ].join(''), 236);

  /* Connect figure (m6de-p6): Connecting to m5-decimals — multiplying/dividing by 0,1 and 0,01 shifts the comma. */
  var picConnect = card([
    '<rect x="16" y="12" width="368" height="90" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>',
    T(200, 38, 'Nhân 0,01: dịch phẩy trái 2 hàng', '× 0.01: shift decimal left 2', { size: 18, weight: 700, fill: '#1d4ed8' }),
    '<text x="200" y="88" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">(−4,5) × 0,01 = −0,045</text>',

    '<rect x="16" y="114" width="368" height="90" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>',
    T(200, 140, 'Chia 0,01: dịch phẩy phải 2 hàng', '÷ 0.01: shift decimal right 2', { size: 18, weight: 700, fill: '#92400e' }),
    '<text x="200" y="190" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">(−4,5) : 0,01 = −450</text>'
  ].join(''), 218);

  /* Summary diagram: 3 stacked boxes. */
  var picSummary = card([
    '<rect x="12" y="10" width="376" height="92" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>',
    T(200, 34, 'Số thập phân âm & so sánh', 'Negative decimals & order', { size: 18, weight: 700, fill: '#1d4ed8' }),
    T(200, 74, 'So từng hàng; âm lớn hơn thì bé hơn', 'Compare by place; −a < −b if a > b', { size: 18, fill: '#1e293b' }),

    '<rect x="12" y="112" width="376" height="92" rx="10" fill="#ecfdf5" stroke="#0f766e" stroke-width="1.6"/>',
    T(200, 136, 'Bốn phép tính số thập phân', 'Four decimal operations', { size: 18, weight: 700, fill: '#0f766e' }),
    T(200, 176, 'Dấu giống ℤ; nhân đếm chữ số phẩy', 'Signs match ℤ; count decimal digits', { size: 18, fill: '#1e293b' }),

    '<rect x="12" y="214" width="376" height="92" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>',
    T(200, 238, 'Làm tròn & ước lượng', 'Rounding & estimation', { size: 18, weight: 700, fill: '#92400e' }),
    T(200, 278, 'Làm tròn 1 bước (<5 giữ, ≥5 tăng 1)', 'Round once (<5 down, ≥5 up)', { size: 18, fill: '#1e293b' })
  ].join(''), 318);

  root.KL.registerLesson({
    id: 'm6-decimals',
    version: 1,
    minutes: 35,
    summary: {
      vi: 'Vì sao −3,8 °C lại lạnh hơn −3,25 °C dù 8 nhỏ hơn 25, và làm tròn hai bước liên tiếp có thể gây sai lệch thế nào?',
      en: 'Why is −3.8 °C colder than −3.25 °C even though 8 < 25, and how can step-by-step rounding give the wrong answer?'
    },
    terms: [
      { vi: 'phân số thập phân', en: 'decimal fraction' },
      { vi: 'số thập phân âm', en: 'negative decimal' },
      { vi: 'làm tròn số thập phân', en: 'rounding decimals' },
      { vi: 'ước lượng kết quả', en: 'estimating results' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Làm tròn và ước lượng', en: 'Rounding and estimating' }, url: 'https://www.youtube.com/watch?v=gGXVtSk9I9c' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Tính toán với số thập phân', en: 'Computing with decimals' }, url: 'https://www.youtube.com/watch?v=KfdwK2qJXwo' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Số thập phân', en: 'Decimals' }, url: 'https://www.youtube.com/watch?v=4ylM53Hp5d4' },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Comparing and computing negative decimals', en: 'Comparing and computing negative decimals' },
        url: 'https://www.youtube.com/results?search_query=comparing+and+computing+negative+decimals+middle+school'
      },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Rounding decimals on a number line', en: 'Rounding decimals on a number line' },
        url: 'https://www.youtube.com/results?search_query=rounding+decimals+number+line+explained'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Trên đỉnh Mẫu Sơn mùa đông, nhiệt kế tối qua chỉ −3,25 °C, còn sáng sớm nay chỉ −3,8 °C. Một bạn cho rằng −3,25 °C lạnh hơn vì 25 lớn hơn 8.',
          en: 'On Mau Son peak in winter, last night was −3.25 °C and early this morning was −3.8 °C. A friend thinks −3.25 °C is colder because 25 > 8.'
        },
        prompt: {
          vi: 'Thời điểm nào thực sự lạnh hơn (nhiệt độ thấp hơn)?',
          en: 'Which time was actually colder (lower temperature)?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'Trục số từ âm 4 đến âm 3 biểu diễn âm 3,8 nằm bên trái âm 3,25',
            en: 'Number line from −4 to −3 showing −3.8 to the left of −3.25'
          }
        },
        options: [
          { text: { vi: 'Tối qua (−3,25 °C) vì 3,25 có nhiều chữ số hơn 3,8', en: 'Last night (−3.25 °C) because 3.25 has more digits than 3.8' } },
          { text: { vi: 'Sáng sớm (−3,8 °C) vì 3,80 > 3,25 nên −3,8 < −3,25', en: 'Early morning (−3.8 °C) since 3.80 > 3.25 gives −3.8 < −3.25' } },
          { text: { vi: 'Hai thời điểm lạnh ngang nhau vì cùng có phần nguyên −3', en: 'Both are equally cold because both start with −3' } }
        ],
        answer: 1,
        reveal: {
          vi: 'Sáng sớm lạnh hơn! Viết đủ hai chữ số thập phân: 3,8 = 3,80 > 3,25, do đó khi gắn dấu trừ thì −3,8 < −3,25 (nằm xa về bên trái 0 hơn). Nhiều chữ số hơn không có nghĩa là lớn hơn!',
          en: 'Early morning was colder! Pad to two decimal places: 3.8 = 3.80 > 3.25, so with minus signs −3.8 < −3.25 (further left of 0). More digits never means a larger number!'
        }
      },

      explore: {
        intro: {
          vi: 'Kéo thanh trượt chọn một số thập phân x và chọn hàng làm tròn (đơn vị, phần mười hoặc hàng chục) để xem điểm x nằm gần mốc nào nhất trên trục số.',
          en: 'Drag the slider to pick a decimal x and choose a rounding place (ones, tenths, or tens) to see the nearest tick on the number line.'
        },
        widget: 'm6-decimals/round-line',
        tasks: [
          {
            id: 'round-down',
            text: { vi: 'Chọn một số có chữ số ngay sau hàng làm tròn nhỏ hơn 5 (làm tròn giữ nguyên).', en: 'Pick a number whose next digit is under 5 (rounds down).' },
            auto: true
          },
          {
            id: 'round-up',
            text: { vi: 'Chọn một số có chữ số ngay sau hàng làm tròn từ 5 trở lên (tăng 1 đơn vị).', en: 'Pick a number whose next digit is 5 or more (rounds up).' },
            auto: true
          },
          {
            id: 'round-neg',
            text: { vi: 'Chuyển sang một số thập phân âm và xem quy tắc làm tròn đối xứng qua 0.', en: 'Switch to a negative decimal and see rounding mirror across 0.' },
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
                  vi: 'Mọi phân số thập phân viết được thành số thập phân; so sánh số âm ngược chiều với số dương.',
                  en: 'Every decimal fraction converts to a decimal; ordering negative decimals reverses the positive order.'
                },
                svg: picNegDec,
                alt: { vi: 'Đổi phân số thập phân sang số thập phân âm và quy tắc so sánh', en: 'Converting decimal fractions to negative decimals and comparing them' }
              },
              {
                text: {
                  vi: 'Cộng, trừ số thập phân áp dụng đúng quy tắc dấu số nguyên và đặt thẳng hàng dấu phẩy.',
                  en: 'Adding and subtracting decimals follow integer sign rules while aligning decimal points.'
                },
                svg: picAddSub,
                alt: { vi: 'Quy tắc cộng và trừ số thập phân cùng dấu và khác dấu', en: 'Adding and subtracting like-sign and unlike-sign decimals' }
              },
              {
                text: {
                  vi: 'Nhân, chia số thập phân dùng quy tắc dấu giống ℤ; tích có số chữ số thập phân bằng tổng hai thừa số.',
                  en: 'Multiplying and dividing follow ℤ sign rules; product decimal places equal the sum of both factors.'
                },
                svg: picMulDiv,
                alt: { vi: 'Quy tắc đặt dấu phẩy khi nhân và quy tắc dấu khi chia số thập phân', en: 'Decimal placement in multiplication and sign rules in division' }
              },
              {
                text: {
                  vi: 'Làm tròn chỉ xét đúng một chữ số ngay bên phải hàng làm tròn (< 5 giữ, ≥ 5 tăng 1).',
                  en: 'Rounding checks only the single digit immediately to the right (< 5 stays, ≥ 5 adds 1).'
                },
                svg: picRoundEst,
                alt: { vi: 'Quy tắc làm tròn một bước và ước lượng nhanh kết quả phép tính', en: 'One-step rounding rule and quick estimation' }
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              vi: 'Ba lỗi cần tránh: (1) tưởng 0,25 > 0,3 vì 25 > 3; (2) quên đếm đủ chữ số thập phân khi nhân; (3) làm tròn nối đuôi từng chữ số một thay vì làm tròn một bước.',
              en: 'Three traps: (1) thinking 0.25 > 0.3 because 25 > 3; (2) misplacing the decimal in a product; (3) rounding digit-by-digit instead of one direct step.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'm6de-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Làm tròn số 24,067 đến hàng phần mười ta được kết quả nào?',
                en: 'What is 24.067 rounded to the tenths place?'
              },
              explain: {
                vi: 'Chữ số hàng phần mười là 0; chữ số ngay bên phải (hàng phần trăm) là 6 ≥ 5 nên tăng 0 thêm 1 thành 1 và bỏ các chữ số sau đó: 24,1.',
                en: 'The tenths digit is 0; the digit right next to it is 6 ≥ 5, so increase 0 by 1 to 1 and drop trailing digits: 24.1.'
              },
              options: [
                {
                  text: { vi: '24,0', en: '24.0' },
                  feedback: { vi: 'Chữ số ngay bên phải hàng phần mười là 6 (≥ 5), nên phải tăng chữ số 0 thêm 1 thành 24,1.', en: 'The digit next to tenths is 6 (≥ 5), so 0 must round up to 24.1.' }
                },
                {
                  text: { vi: '24,1', en: '24.1' },
                  correct: true,
                  feedback: { vi: 'Chính xác! Vì 6 ≥ 5 nên tăng chữ số 0 ở hàng phần mười lên 1 được 24,1.', en: 'Exact! Since 6 ≥ 5, increase the tenths digit 0 to 1, giving 24.1.' }
                },
                {
                  text: { vi: '24,07', en: '24.07' },
                  feedback: { vi: '24,07 là làm tròn đến hàng phần trăm, còn đề yêu cầu hàng phần mười.', en: '24.07 rounds to hundredths, whereas the question asks for tenths.' }
                }
              ]
            }
          }
        ]
      },

      summary: {
        figure: {
          svg: picSummary,
          alt: { vi: 'Tóm tắt số thập phân âm, bốn phép tính và làm tròn ước lượng', en: 'Summary of negative decimals, four operations, rounding and estimation' }
        },
        keyPoints: [
          {
            text: { vi: 'So sánh số thập phân theo từng hàng; với số âm thì đảo chiều.', en: 'Compare decimals place by place; negative numbers reverse order.' },
            svg: picNegDec,
            alt: { vi: 'Số thập phân âm và so sánh', en: 'Negative decimals and ordering' }
          },
          {
            text: { vi: 'Cộng, trừ đặt thẳng dấu phẩy và áp dụng quy tắc dấu số nguyên.', en: 'Align decimal points and apply integer sign rules for add/sub.' },
            svg: picAddSub,
            alt: { vi: 'Cộng trừ số thập phân', en: 'Adding and subtracting decimals' }
          },
          {
            text: { vi: 'Nhân, chia dùng quy tắc dấu ℤ và đếm đủ chữ số thập phân.', en: 'Multiply/divide follow ℤ sign rules and count decimal places.' },
            svg: picMulDiv,
            alt: { vi: 'Nhân chia số thập phân', en: 'Multiplying and dividing decimals' }
          },
          {
            text: { vi: 'Làm tròn một bước theo chữ số ngay bên phải.', en: 'Round in one step using the digit right next.' },
            svg: picRoundEst,
            alt: { vi: 'Làm tròn và ước lượng', en: 'Rounding and estimation' }
          }
        ],
        links: [
          {
            lesson: 'm6-fractions',
            note: {
              vi: 'Số thập phân âm chính là cách viết gọn của phân số thập phân có mẫu 10, 100, 1 000.',
              en: 'Negative decimals are compact forms of decimal fractions over 10, 100, 1 000.'
            }
          },
          {
            lesson: 'm5-decimals',
            note: {
              vi: 'Lớp 5 đã học số thập phân dương; lớp 6 mở rộng sang số âm và quy tắc làm tròn tổng quát.',
              en: 'Grade 5 covered positive decimals; Grade 6 extends to negatives and general rounding.'
            }
          },
          {
            lesson: 'm6-percent',
            note: {
              vi: 'Đổi số thập phân sang tỉ số phần trăm chỉ cần nhân 100 (dịch phẩy sang phải 2 hàng).',
              en: 'Converting decimals to percents simply multiplies by 100 (shifts right 2 places).'
            }
          }
        ]
      },

      practice: {
        questions: [
          {
            id: 'm6de-p1',
            type: 'mcq',
            kind: 'compute',
            prompt: {
              vi: 'Tính tổng hai số thập phân khác dấu: (−2,4) + 5,15.',
              en: 'Compute the sum of two unlike-sign decimals: (−2.4) + 5.15.'
            },
            explain: {
              vi: 'Vì 5,15 > 2,40 nên (−2,4) + 5,15 = 5,15 − 2,40 = 2,75.',
              en: 'Since 5.15 > 2.40, (−2.4) + 5.15 = 5.15 − 2.40 = 2.75.'
            },
            options: [
              {
                text: { vi: '2,75', en: '2.75' },
                correct: true,
                feedback: { vi: 'Chuẩn xác! 5,15 − 2,40 = 2,75.', en: 'Spot on! 5.15 − 2.40 = 2.75.' }
              },
              {
                text: { vi: '7,55', en: '7.55' },
                feedback: { vi: 'Hai số khác dấu phải trừ phần số (5,15 − 2,40), không cộng lại.', en: 'Unlike signs subtract magnitudes (5.15 − 2.40), not add.' }
              },
              {
                text: { vi: '−2,75', en: '−2.75' },
                feedback: { vi: 'Số dương 5,15 có phần số lớn hơn 2,4 nên kết quả mang dấu dương.', en: 'Positive 5.15 has the larger magnitude, so the sum is positive.' }
              }
            ]
          },
          {
            id: 'm6de-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'An nhân 1,2 × 0,4 rồi viết kết quả bằng 4,8 vì thấy 12 × 4 = 48 và mỗi thừa số có 1 chữ số thập phân. An sai ở đâu?',
              en: 'An multiplied 1.2 × 0.4 and wrote 4.8, noting 12 × 4 = 48 and each factor has 1 decimal place. What is An’s error?'
            },
            explain: {
              vi: 'Tổng số chữ số sau dấu phẩy của hai thừa số là 1 + 1 = 2 chữ số, nên phải đặt dấu phẩy thành 0,48 (không phải 4,8).',
              en: 'Total decimal places in both factors is 1 + 1 = 2, so the product is 0.48 (not 4.8).'
            },
            options: [
              {
                text: { vi: 'An nhân sai 12 × 4', en: 'An multiplied 12 × 4 wrongly' },
                feedback: { vi: '12 × 4 = 48 hoàn toàn đúng; lỗi nằm ở vị trí đặt dấu phẩy.', en: '12 × 4 = 48 is right; the mistake is the decimal point position.' }
              },
              {
                text: { vi: 'Phải cộng số chữ số thập phân (1 + 1 = 2); kết quả đúng là 0,48', en: 'Must add decimal places (1 + 1 = 2); true product is 0.48' },
                correct: true,
                feedback: { vi: 'Bắt lỗi trúng phóc! Hơn nữa 0,4 < 1 nên tích phải nhỏ hơn 1,2.', en: 'Great catch! Also 0.4 < 1, so the product must be smaller than 1.2.' }
              },
              {
                text: { vi: 'Kết quả phải là 0,048 vì cần tới 3 chữ số sau dấu phẩy', en: 'Result should be 0.048 with 3 decimal places' },
                feedback: { vi: '1,2 có 1 chữ số và 0,4 có 1 chữ số thập phân, tổng là 2 chữ số → 0,48.', en: '1.2 has 1 and 0.4 has 1 decimal place, totalling 2 → 0.48.' }
              }
            ]
          },
          {
            id: 'm6de-p3',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Trong hai số thập phân âm −7,52 và −7,6, số nào lớn hơn?',
              en: 'Between the two negative decimals −7.52 and −7.6, which one is greater?'
            },
            explain: {
              vi: 'So sánh phần số dương: 7,52 < 7,60, nên khi thêm dấu trừ thì đảo chiều: −7,52 > −7,6.',
              en: 'Comparing positive parts: 7.52 < 7.60, so with minus signs the order reverses: −7.52 > −7.6.'
            },
            options: [
              {
                text: { vi: '−7,52 lớn hơn −7,6 vì 7,52 < 7,60', en: '−7.52 is greater than −7.6 since 7.52 < 7.60' },
                correct: true,
                feedback: { vi: 'Rất vững! Trên trục số, −7,52 nằm gần 0 hơn (bên phải −7,6).', en: 'Solid! On the number line, −7.52 sits closer to 0 (right of −7.6).' }
              },
              {
                text: { vi: '−7,6 lớn hơn −7,52 vì 6 nhỏ hơn 52', en: '−7.6 is greater than −7.52 because 6 < 52' },
                feedback: { vi: 'Chữ số 6 ở hàng phần mười tương ứng 60 phần trăm, lớn hơn 52 phần trăm!', en: 'The 6 is in tenths, which is 60 hundredths — larger than 52 hundredths!' }
              },
              {
                text: { vi: 'Hai số bằng nhau vì cùng có chữ số 7 đứng đầu', en: 'They are equal because both start with 7' },
                feedback: { vi: 'Phần thập phân khác nhau (,52 và ,60) nên hai số không thể bằng nhau.', en: 'Their decimal parts differ (.52 vs .60), so they are unequal.' }
              }
            ]
          },
          {
            id: 'm6de-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Để làm tròn số 1,448 đến hàng phần mười, nếu ai đó làm tròn 2 bước (1,448 → 1,45 → 1,5) thay vì làm tròn 1 bước trực tiếp thì kết quả bị lệch thế nào?',
              en: 'To round 1.448 to tenths, if someone rounds in two steps (1.448 → 1.45 → 1.5) instead of directly in one step, what goes wrong?'
            },
            explain: {
              vi: 'Làm tròn 1 bước: chữ số ngay sau hàng phần mười là 4 < 5, nên kết quả đúng là 1,4 (vì 1,448 gần 1,4 hơn 1,5). Làm tròn nối đuôi gây sai thành 1,5.',
              en: 'One direct step: the hundredths digit is 4 < 5, so the true answer is 1.4 (1.448 is closer to 1.4 than 1.5). Chained rounding wrongly gives 1.5.'
            },
            options: [
              {
                text: { vi: 'Sai thành 1,5 trong khi làm tròn 1 bước đúng là 1,4', en: 'Wrongly gives 1.5 while one-step rounding correctly gives 1.4' },
                correct: true,
                feedback: { vi: 'Quá chuẩn! Khoảng cách tới 1,4 là 0,048 còn tới 1,5 tới 0,052.', en: 'Spot on! Distance to 1.4 is 0.048 vs 0.052 to 1.5.' }
              },
              {
                text: { vi: 'Vẫn đúng bằng 1,5 vì chữ số 8 ở cuối đẩy số lên', en: 'Still right at 1.5 because the trailing 8 pushes it up' },
                feedback: { vi: '8 phần nghìn không đủ đưa 1,448 vượt qua điểm giữa 1,45!', en: '8 thousandths is not enough to push 1.448 past the midpoint 1.45!' }
              },
              {
                text: { vi: 'Cả hai cách đều cho cùng kết quả là 1,4', en: 'Both methods give the same result 1.4' },
                feedback: { vi: 'Cách làm tròn 2 bước ra 1,5, khác hẳn kết quả đúng 1,4.', en: 'Two-step rounding yields 1.5, disagreeing with the true 1.4.' }
              }
            ]
          },
          {
            id: 'm6de-p5',
            type: 'mcq',
            kind: 'compute',
            prompt: {
              vi: 'Tính thương của hai số thập phân âm: (−3,6) : (−0,9).',
              en: 'Compute the quotient of two negative decimals: (−3.6) : (−0.9).'
            },
            explain: {
              vi: 'Hai số cùng dấu âm nên thương dương: (−3,6) : (−0,9) = 3,6 : 0,9 = 36 : 9 = 4.',
              en: 'Two negative numbers give a positive quotient: 3.6 : 0.9 = 36 : 9 = 4.'
            },
            options: [
              {
                text: { vi: '4', en: '4' },
                correct: true,
                feedback: { vi: 'Chính xác! Cùng dấu ra dương và 36 : 9 = 4.', en: 'Correct! Like signs give positive and 36 : 9 = 4.' }
              },
              {
                text: { vi: '−4', en: '−4' },
                feedback: { vi: 'Chia hai số cùng dấu âm luôn cho thương dương.', en: 'Dividing two negatives always produces a positive quotient.' }
              },
              {
                text: { vi: '0,4', en: '0.4' },
                feedback: { vi: 'Dịch dấu phẩy sang phải 1 hàng ở cả hai số ta được 36 : 9 = 4, không phải 0,4.', en: 'Shifting both decimals right 1 place gives 36 : 9 = 4, not 0.4.' }
              }
            ]
          },
          {
            id: 'm6de-p6',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: picConnect,
              alt: { vi: 'Quy tắc dịch dấu phẩy khi nhân và chia số thập phân âm với 0,01', en: 'Shifting the decimal point when multiplying and dividing a negative decimal by 0.01' }
            },
            prompt: {
              vi: 'Nối với bài Số thập phân lớp 5: dùng mẹo dịch dấu phẩy để tính nhẩm (−4,5) : (−0,01) ra kết quả nào?',
              en: 'Connecting to Grade 5 Decimals: use decimal shifting to compute (−4.5) : (−0.01).'
            },
            explain: {
              vi: 'Cùng dấu âm cho kết quả dương; chia cho 0,01 dịch dấu phẩy sang phải 2 hàng: 4,5 → 450.',
              en: 'Like signs give positive; dividing by 0.01 shifts the decimal right 2 places: 4.5 → 450.'
            },
            options: [
              {
                text: { vi: '450', en: '450' },
                correct: true,
                feedback: { vi: 'Tuyệt vời! Hai dấu âm thành dương và dịch phẩy phải 2 hàng ra 450.', en: 'Great! Two negatives turn positive and shifting right 2 gives 450.' }
              },
              {
                text: { vi: '−450', en: '−450' },
                feedback: { vi: 'Cả −4,5 và −0,01 đều âm nên thương phải là số dương.', en: 'Both −4.5 and −0.01 are negative, so the quotient is positive.' }
              },
              {
                text: { vi: '0,045', en: '0.045' },
                feedback: { vi: '0,045 là nhân với 0,01 (dịch sang trái), còn chia cho 0,01 phải dịch sang phải.', en: '0.045 is multiplying by 0.01 (left shift); dividing shifts right.' }
              }
            ]
          }
        ]
      },

      apply: {
        intro: {
          vi: 'Vận dụng số thập phân âm, làm tròn và ước lượng vào mua sắm, đo độ sâu và tải trọng cầu.',
          en: 'Apply negative decimals, rounding, and estimation to shopping, ocean depth, and bridge limits.'
        },
        questions: [
          {
            id: 'm6de-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Mẹ đưa Huy 120 000 đồng đi mua cam giá 38 000 đồng/kg. Huy chọn một túi cam nặng 2,9 kg. Dùng ước lượng, Huy có đủ tiền trả không?',
              en: 'Mom gives Huy 120 000 VND to buy oranges at 38 000 VND/kg. Huy picks a 2.9 kg bag. By estimation, does Huy have enough money?'
            },
            explain: {
              vi: 'Ước lượng tăng lên: 2,9 kg < 3 kg và 38 000 đ < 40 000 đ, nên tiền mua chắc chắn nhỏ hơn 3 × 40 000 = 120 000 đồng (chính xác là 110 200 đồng). Huy đủ tiền!',
              en: 'Over-estimate: 2.9 kg < 3 kg and 38 000 < 40 000, so cost is strictly below 3 × 40 000 = 120 000 VND (exact: 110 200 VND). Huy has enough!'
            },
            options: [
              {
                text: { vi: 'Đủ tiền, vì kể cả làm tròn lên 3 kg × 40 000 đồng cũng chỉ bằng 120 000 đồng', en: 'Enough, because even rounding up 3 kg × 40 000 VND equals 120 000 VND' },
                correct: true,
                feedback: { vi: 'Ước lượng cực thông minh! Làm tròn lên cả hai số mà vẫn ≤ 120 000 thì chắc chắn đủ.', en: 'Smart estimation! Rounding both up still stays ≤ 120 000, guaranteeing enough.' }
              },
              {
                text: { vi: 'Không đủ tiền, vì 2,9 × 38 000 lớn hơn 120 000 đồng', en: 'Not enough, because 2.9 × 38 000 exceeds 120 000 VND' },
                feedback: { vi: '3 × 38 000 mới là 114 000 đồng, nhỏ hơn 120 000 đồng rồi.', en: 'Even 3 × 38 000 is only 114 000 VND, already under 120 000.' }
              },
              {
                text: { vi: 'Không thể biết nếu không đặt tính nhân đến từng đồng lẻ', en: 'Impossible to tell without exact long multiplication' },
                feedback: { vi: 'Ước lượng nhanh giúp quyết định ngay tại quầy mà không cần máy tính!', en: 'Quick estimation lets you decide right at the counter without a calculator!' }
              }
            ]
          },
          {
            id: 'm6de-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Một tàu lặn nghiên cứu đang ở độ cao −0,25 km (so với mực nước biển), sau đó nổi lên thêm 0,08 km. Độ cao mới của tàu là bao nhiêu?',
              en: 'A research sub is at altitude −0.25 km (relative to sea level) and rises by 0.08 km. What is its new altitude?'
            },
            explain: {
              vi: 'Nổi lên tức là cộng thêm +0,08 km: (−0,25) + 0,08 = −(0,25 − 0,08) = −0,17 km.',
              en: 'Rising adds +0.08 km: (−0.25) + 0.08 = −(0.25 − 0.08) = −0.17 km.'
            },
            options: [
              {
                text: { vi: '−0,17 km', en: '−0.17 km' },
                correct: true,
                feedback: { vi: 'Chính xác! Tàu tiến gần mặt nước hơn nên ở độ sâu 0,17 km (−0,17 km).', en: 'Correct! The sub moved closer to the surface, now at −0.17 km.' }
              },
              {
                text: { vi: '−0,33 km', en: '−0.33 km' },
                feedback: { vi: '−0,33 km là tàu lặn sâu xuống thêm, còn đề bài nói tàu nổi lên.', en: '−0.33 km means diving deeper, whereas the sub rose up.' }
              },
              {
                text: { vi: '+0,17 km', en: '+0.17 km' },
                feedback: { vi: 'Nổi lên 0,08 km chưa đủ vượt qua 0,25 km để lên trên mặt nước.', en: 'Rising 0.08 km is not enough to clear 0.25 km above sea level.' }
              }
            ]
          },
          {
            id: 'm6de-a3',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Một xe tải không hàng nặng 11,5 tấn, trên xe chở 8 kiện hàng nặng 1,4 tấn mỗi kiện. Cây cầu phía trước có biển giới hạn tổng tải trọng không quá 23 tấn. Hỏi xe có được phép qua cầu không? Trình bày cách tính.',
              en: 'An empty truck weighs 11.5 tons and carries 8 crates of 1.4 tons each. A bridge ahead has a 23-ton weight limit. Is the truck allowed to cross? Show your steps.'
            },
            explain: {
              vi: 'Khối lượng hàng: 8 × 1,4 = 11,2 tấn. Tổng khối lượng xe và hàng: 11,5 + 11,2 = 22,7 tấn < 23 tấn. Xe được phép qua cầu.',
              en: 'Cargo weight: 8 × 1.4 = 11.2 tons. Total weight: 11.5 + 11.2 = 22.7 tons ≤ 23 tons. The truck may cross.'
            },
            model: {
              vi: 'Bước 1: Tổng khối lượng 8 kiện hàng là 8 × 1,4 = 11,2 (tấn). Bước 2: Tổng khối lượng cả xe và hàng là 11,5 + 11,2 = 22,7 (tấn). Bước 3: Vì 22,7 tấn ≤ 23 tấn nên chiếc xe tải này được phép đi qua cầu.',
              en: 'Step 1: Cargo weight = 8 × 1.4 = 11.2 tons. Step 2: Total weight = 11.5 + 11.2 = 22.7 tons. Step 3: Since 22.7 tons ≤ 23 tons, the truck is allowed to cross the bridge.'
            },
            points: [
              { vi: 'Tính đúng khối lượng 8 kiện hàng: 8 × 1,4 = 11,2 tấn.', en: 'Compute cargo weight: 8 × 1.4 = 11.2 tons.' },
              { vi: 'Tính đúng tổng khối lượng: 11,5 + 11,2 = 22,7 tấn.', en: 'Compute total weight: 11.5 + 11.2 = 22.7 tons.' },
              { vi: 'So sánh 22,7 ≤ 23 và kết luận xe được phép qua cầu.', en: 'Compare 22.7 ≤ 23 and conclude the truck may cross.' }
            ]
          }
        ]
      },

      review: {
        cards: [
          {
            id: 'm6de-r1',
            front: { vi: 'Cách so sánh hai số thập phân âm −a và −b (a, b > 0)?', en: 'How to compare two negative decimals −a and −b (a, b > 0)?' },
            back: { vi: 'Nếu a > b thì −a < −b (số có phần dương lớn hơn thì nằm xa về bên trái 0 hơn nên nhỏ hơn).', en: 'If a > b then −a < −b (larger positive part lies further left of 0, so it is smaller).' }
          },
          {
            id: 'm6de-r2',
            front: { vi: 'Quy tắc đặt dấu phẩy khi nhân hai số thập phân?', en: 'Where does the decimal point go when multiplying two decimals?' },
            back: { vi: 'Nhân như số tự nhiên rồi tách ở tích số chữ số thập phân bằng tổng số chữ số thập phân của cả hai thừa số.', en: 'Multiply as whole numbers, then mark total decimal places equal to the sum from both factors.' }
          },
          {
            id: 'm6de-r3',
            front: { vi: 'Mẹo tính nhẩm khi nhân hoặc chia cho 0,1; 0,01; 0,001?', en: 'Shortcut for multiplying or dividing by 0.1, 0.01, 0.001?' },
            back: { vi: 'Nhân → dịch dấu phẩy sang trái 1, 2, 3 hàng; Chia → dịch dấu phẩy sang phải 1, 2, 3 hàng.', en: 'Multiply → shift decimal left 1, 2, 3 places; Divide → shift right 1, 2, 3 places.' }
          },
          {
            id: 'm6de-r4',
            front: { vi: 'Quy tắc làm tròn số thập phân dương đến một hàng cho trước?', en: 'Rule for rounding a positive decimal to a given place?' },
            back: { vi: 'Xét chữ số ngay bên phải hàng làm tròn: < 5 giữ nguyên, ≥ 5 tăng 1; bỏ phần thập phân thừa (hoặc thay bằng 0 ở phần nguyên).', en: 'Look at the digit immediately to the right: < 5 stays, ≥ 5 adds 1; drop extra decimal digits (or zero out integer places).' }
          },
          {
            id: 'm6de-r5',
            front: { vi: 'Cách làm tròn một số thập phân âm?', en: 'How do you round a negative decimal?' },
            back: { vi: 'Làm tròn số đối dương của nó rồi đặt lại dấu (−) đằng trước kết quả.', en: 'Round its positive opposite and place the minus sign back in front.' }
          },
          {
            id: 'm6de-r6',
            front: { vi: 'Vì sao không được làm tròn từng bước liên tiếp?', en: 'Why must you not round step-by-step?' },
            back: { vi: 'Làm tròn nối đuôi có thể đẩy nhầm số vượt mốc giữa (như 1,448 → 1,45 → 1,5 thay vì đúng là 1,4).', en: 'Chained rounding can wrongly push a value past the midpoint (e.g. 1.448 → 1.45 → 1.5 instead of 1.4).' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
