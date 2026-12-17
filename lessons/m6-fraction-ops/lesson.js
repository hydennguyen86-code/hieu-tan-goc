/* Lesson: m6-fraction-ops — Phép tính với phân số và hai bài toán về phân số (Toán 6 KNTT · Chương VI Bài 25–27). */
(function (root) {
  'use strict';
  var T = root.KL.svg.t;
  var card = root.KL.svg.card;

  /* Hook figure (distinct from all why-chain figures): 6-part cake bar showing 1/3 (=2/6) + 1/2 (=3/6) = 5/6. */
  var picHook = card([
    /* 6 equal boxes of width 54 px from x=38 to x=362 (total 324 px) */
    '<rect x="38" y="34" width="54" height="54" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2"/>',
    '<rect x="92" y="34" width="54" height="54" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2"/>',
    '<rect x="146" y="34" width="54" height="54" fill="#6ee7b7" stroke="#0f766e" stroke-width="2"/>',
    '<rect x="200" y="34" width="54" height="54" fill="#6ee7b7" stroke="#0f766e" stroke-width="2"/>',
    '<rect x="254" y="34" width="54" height="54" fill="#6ee7b7" stroke="#0f766e" stroke-width="2"/>',
    '<rect x="308" y="34" width="54" height="54" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 3"/>',

    '<text x="92" y="24" text-anchor="middle" font-size="18" font-weight="700" fill="#1d4ed8">1/3 = 2/6</text>',
    '<text x="227" y="24" text-anchor="middle" font-size="18" font-weight="700" fill="#0f766e">1/2 = 3/6</text>',
    '<text x="335" y="68" text-anchor="middle" font-size="18" font-weight="700" fill="#64748b">1/6</text>',

    '<rect x="24" y="102" width="352" height="54" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>',
    T(200, 124, '1/3 + 1/2 = 2/5 hay 5/6?', '1/3 + 1/2 = 2/5 or 5/6?', { size: 18, weight: 700, fill: '#92400e' }),
    T(200, 184, 'Cùng chia thành 6 phần để cộng!', 'Split into 6 equal parts to add!', { size: 18, weight: 700, fill: '#334155' })
  ].join(''), 222);

  /* Chain 1: Addition, subtraction and opposite of fractions. */
  var picAddSub = card([
    '<rect x="16" y="12" width="368" height="96" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>',
    T(200, 36, 'Cùng mẫu: cộng, trừ các tử', 'Like denom.: add/sub numerators', { size: 18, weight: 700, fill: '#1d4ed8' }),
    '<text x="200" y="92" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">a/m ± b/m = (a ± b)/m</text>',

    '<rect x="16" y="120" width="368" height="106" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>',
    T(200, 144, 'Khác mẫu: quy đồng trước', 'Unlike denom.: common denom.', { size: 18, weight: 700, fill: '#92400e' }),
    T(200, 192, 'Số đối: a/b + (−a/b) = 0', 'Opposite: a/b + (−a/b) = 0', { size: 18, weight: 700, fill: '#0f172a' })
  ].join(''), 238);

  /* Chain 2: Multiplication and division via reciprocal. */
  var picMulDiv = card([
    '<rect x="16" y="12" width="368" height="90" rx="10" fill="#ecfdf5" stroke="#0f766e" stroke-width="1.6"/>',
    T(200, 38, 'Nhân: tử × tử, mẫu × mẫu', 'Multiply: top × top, bot × bot', { size: 18, weight: 700, fill: '#065f46' }),
    '<text x="200" y="88" text-anchor="middle" font-size="19" font-weight="700" fill="#0f172a">(a/b) · (c/d) = (a·c) / (b·d)</text>',

    '<rect x="16" y="114" width="368" height="90" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6"/>',
    T(200, 140, 'Chia: nhân với nghịch đảo', 'Divide: multiply by reciprocal', { size: 18, weight: 700, fill: '#991b1b' }),
    '<text x="200" y="190" text-anchor="middle" font-size="19" font-weight="700" fill="#0f172a">(a/b) : (c/d) = (a/b) · (d/c)</text>'
  ].join(''), 218);

  /* Chain 3: Properties for smart computing. */
  var picProps = card([
    '<rect x="16" y="12" width="368" height="90" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>',
    T(200, 38, 'Ghép phân số cùng mẫu', 'Group matching denominators', { size: 18, weight: 700, fill: '#1d4ed8' }),
    '<text x="200" y="88" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">(−3/7) + 2/5 + (−4/7) = −1 + 2/5</text>',

    '<rect x="16" y="114" width="368" height="90" rx="10" fill="#ecfdf5" stroke="#0f766e" stroke-width="1.6"/>',
    T(200, 140, 'Đặt thừa số chung (phân phối)', 'Factor out common fraction', { size: 18, weight: 700, fill: '#065f46' }),
    '<text x="200" y="190" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">a·b + a·c = a·(b + c)</text>'
  ].join(''), 218);

  /* Chain 4: Two fraction problems (find part vs find whole). */
  var picTwoProbs = card([
    '<rect x="16" y="12" width="368" height="106" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>',
    T(200, 36, 'Bài toán 1: tìm m/n của a', 'Problem 1: find m/n of a', { size: 18, weight: 700, fill: '#1d4ed8' }),
    T(200, 84, 'a · (m/n) · 2/3 của 60 = 40', 'a · (m/n) · 2/3 of 60 = 40', { size: 18, weight: 700, fill: '#0f172a' }),

    '<rect x="16" y="128" width="368" height="106" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>',
    T(200, 152, 'Bài toán 2: m/n của ? bằng b', 'Problem 2: m/n of ? equals b', { size: 18, weight: 700, fill: '#92400e' }),
    T(200, 200, 'b : (m/n) · 40 : 2/3 = 60', 'b ÷ (m/n) · 40 ÷ 2/3 = 60', { size: 18, weight: 700, fill: '#0f172a' })
  ].join(''), 246);

  /* Connect figure (m6fo-p6): Connecting fractions to percentages (m6-percent): 3/4 = 75% of 200 = 150. */
  var picConnect = card([
    '<rect x="24" y="22" width="88" height="54" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2"/>',
    '<rect x="112" y="22" width="88" height="54" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2"/>',
    '<rect x="200" y="22" width="88" height="54" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2"/>',
    '<rect x="288" y="22" width="88" height="54" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>',
    '<text x="68" y="56" text-anchor="middle" font-size="18" font-weight="700" fill="#1e3a8a">25%</text>',
    '<text x="156" y="56" text-anchor="middle" font-size="18" font-weight="700" fill="#1e3a8a">25%</text>',
    '<text x="244" y="56" text-anchor="middle" font-size="18" font-weight="700" fill="#1e3a8a">25%</text>',
    '<text x="332" y="56" text-anchor="middle" font-size="18" fill="#64748b">25%</text>',

    '<rect x="20" y="92" width="360" height="54" rx="8" fill="#ecfdf5" stroke="#0f766e" stroke-width="1.6"/>',
    T(200, 114, '3/4 = 75% · 75% của 200 = ?', '3/4 = 75% · 75% of 200 = ?', { size: 18, weight: 700, fill: '#065f46' }),
    T(200, 174, 'Phần trăm chính là phân số mẫu 100', 'Percent is a fraction over 100', { size: 18, fill: '#334155' })
  ].join(''), 214);

  /* Summary diagram: 3 stacked boxes. */
  var picSummary = card([
    '<rect x="12" y="10" width="376" height="92" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>',
    T(200, 34, 'Cộng & trừ phân số', 'Add & subtract fractions', { size: 18, weight: 700, fill: '#1d4ed8' }),
    T(200, 74, 'Quy đồng mẫu; trừ = cộng số đối', 'Common denom.; sub = add opposite', { size: 18, fill: '#1e293b' }),

    '<rect x="12" y="112" width="376" height="92" rx="10" fill="#ecfdf5" stroke="#0f766e" stroke-width="1.6"/>',
    T(200, 136, 'Nhân & chia phân số', 'Multiply & divide fractions', { size: 18, weight: 700, fill: '#0f766e' }),
    T(200, 176, 'Nhân thẳng; chia = nhân nghịch đảo', 'Multiply across; div = × reciprocal', { size: 18, fill: '#1e293b' }),

    '<rect x="12" y="214" width="376" height="92" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>',
    T(200, 238, 'Hai bài toán phân số', 'Two fraction problems', { size: 18, weight: 700, fill: '#92400e' }),
    T(200, 278, 'Tìm phần: a·(m/n); tìm cả: b:(m/n)', 'Find part: a·(m/n); whole: b:(m/n)', { size: 18, fill: '#1e293b' })
  ].join(''), 318);

  root.KL.registerLesson({
    id: 'm6-fraction-ops',
    version: 1,
    minutes: 35,
    summary: {
      vi: 'Vì sao 1/3 + 1/2 không bằng 2/5, và khi nào bài toán phân số phải dùng phép nhân, khi nào phải dùng phép chia?',
      en: 'Why does 1/3 + 1/2 not equal 2/5, and when does a fraction word problem call for multiplication versus division?'
    },
    terms: [
      { vi: 'số đối của phân số', en: 'opposite of a fraction' },
      { vi: 'phân số nghịch đảo', en: 'reciprocal fraction' },
      { vi: 'quy đồng mẫu số', en: 'common denominator' },
      { vi: 'giá trị phân số của một số', en: 'fractional part of a number' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Hai bài toán về phân số', en: 'Two kinds of fraction problems' }, url: 'https://www.youtube.com/watch?v=MrRmD_iAf9M' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Cộng, trừ phân số', en: 'Adding and subtracting fractions' }, url: 'https://www.youtube.com/watch?v=aCQll-ofz1o' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Nhân, chia phân số', en: 'Multiplying and dividing fractions' }, url: 'https://www.youtube.com/watch?v=3VBcRJoYekk' },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Adding and dividing fractions visual model', en: 'Adding and dividing fractions visual model' },
        url: 'https://www.youtube.com/results?search_query=adding+and+dividing+fractions+visual+bar+model'
      },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Fraction of a number and finding the whole', en: 'Fraction of a number and finding the whole' },
        url: 'https://www.youtube.com/results?search_query=finding+whole+from+fraction+bar+model+math'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Bình ăn 1/3 chiếc bánh vào buổi sáng và ăn thêm 1/2 chiếc bánh đó vào buổi chiều. Một bạn nhẩm nhanh: cộng tử với tử, mẫu với mẫu ra 2/5 chiếc bánh.',
          en: 'Binh ate 1/3 of a cake in the morning and another 1/2 in the afternoon. A friend quickly added tops and bottoms to get 2/5.'
        },
        prompt: {
          vi: 'Tổng phần bánh Bình đã ăn thực sự bằng bao nhiêu chiếc bánh?',
          en: 'What fraction of the whole cake did Binh actually eat?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'Thanh bánh chia 6 phần bằng nhau gồm 2 phần (1/3) và 3 phần (1/2) thành 5/6',
            en: 'Cake bar split into 6 equal parts showing 2/6 (1/3) plus 3/6 (1/2) equals 5/6'
          }
        },
        options: [
          { text: { vi: '2/5 chiếc bánh vì 1 + 1 = 2 và 3 + 2 = 5', en: '2/5 of the cake since 1 + 1 = 2 and 3 + 2 = 5' } },
          { text: { vi: '5/6 chiếc bánh vì 1/3 = 2/6 và 1/2 = 3/6 nên tổng là 5/6', en: '5/6 of the cake since 1/3 = 2/6 and 1/2 = 3/6, totalling 5/6' } },
          { text: { vi: '1/5 chiếc bánh vì lấy 1 phần chia cho tổng mẫu 3 + 2', en: '1/5 of the cake by keeping 1 over 3 + 2' } }
        ],
        answer: 1,
        reveal: {
          vi: 'Chính xác là 5/6! Chỉ riêng 1/2 đã lớn hơn 2/5 rồi, nên 1/3 + 1/2 không thể nhỏ xuống thành 2/5. Quy đồng về cùng mẫu 6 cho thấy ngay 2/6 + 3/6 = 5/6.',
          en: 'It is 5/6! Even 1/2 alone exceeds 2/5, so 1/3 + 1/2 can never shrink to 2/5. Using denominator 6 shows 2/6 + 3/6 = 5/6 right away.'
        }
      },

      explore: {
        intro: {
          vi: 'Chỉnh hai phân số trên thanh chia phần để quan sát quy đồng khi cộng, rồi chuyển sang thẻ Hai bài toán để so sánh tìm phần và tìm cả số ban đầu.',
          en: 'Adjust two fractions on the bar to watch common denominators when adding, then switch to Two Problems to compare finding a part vs the whole.'
        },
        widget: 'm6-fraction-ops/fraction-bar',
        tasks: [
          {
            id: 'same-denom',
            text: { vi: 'Chọn hai phân số cùng mẫu và quan sát tổng chỉ cộng hai tử số.', en: 'Choose two fractions with the same denominator and see only numerators add.' },
            auto: true
          },
          {
            id: 'diff-denom',
            text: { vi: 'Chọn hai phân số khác mẫu để xem thanh tự chia nhỏ về mẫu chung.', en: 'Choose two fractions with different denominators to watch the bar subdivide.' },
            auto: true
          },
          {
            id: 'two-probs',
            text: { vi: 'Mở thẻ Hai bài toán và đổi thử tổng số a hoặc giá trị phần b.', en: 'Open Two Problems and test changing total a or part value b.' },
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
                  vi: 'Cộng, trừ phân số phải cùng mẫu; trừ một phân số chính là cộng với số đối của nó.',
                  en: 'Adding or subtracting fractions needs a common denominator; subtracting equals adding the opposite.'
                },
                svg: picAddSub,
                alt: { vi: 'Quy tắc cộng trừ phân số cùng mẫu, khác mẫu và số đối', en: 'Rules for adding, subtracting fractions and opposites' }
              },
              {
                text: {
                  vi: 'Nhân phân số: nhân tử với tử, mẫu với mẫu. Chia cho c/d khác 0: nhân với nghịch đảo d/c.',
                  en: 'Multiply numerators and denominators directly. To divide by nonzero c/d, multiply by reciprocal d/c.'
                },
                svg: picMulDiv,
                alt: { vi: 'Quy tắc nhân hai phân số và chia bằng phân số nghịch đảo', en: 'Rules for multiplying fractions and dividing by reciprocal' }
              },
              {
                text: {
                  vi: 'Phép cộng và nhân phân số vẫn giữ tính giao hoán, kết hợp và phân phối để tính nhanh.',
                  en: 'Fraction addition and multiplication keep commutative, associative, and distributive properties.'
                },
                svg: picProps,
                alt: { vi: 'Ghép cặp cùng mẫu và đặt thừa số chung trong tính toán phân số', en: 'Grouping like denominators and factoring common fractions' }
              },
              {
                text: {
                  vi: 'Tìm m/n của a thì nhân a · (m/n); tìm số biết m/n của nó là b thì chia b : (m/n).',
                  en: 'To find m/n of a, multiply a · (m/n); to find the whole whose m/n is b, divide b : (m/n).'
                },
                svg: picTwoProbs,
                alt: { vi: 'So sánh hai bài toán ngược nhau về phân số', en: 'Comparing the two inverse fraction word problems' }
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              vi: 'Ba lỗi hay gặp: (1) cộng mẫu với mẫu khi cộng phân số; (2) chia phân số mà quên đảo phân số thứ hai; (3) nhầm phép nhân với phép chia giữa hai bài toán phân số.',
              en: 'Three traps: (1) adding denominators; (2) dividing without flipping the second fraction; (3) swapping multiply and divide between the two fraction problems.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'm6fo-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Phân số nghịch đảo của −3/5 là phân số nào?',
                en: 'What is the reciprocal of −3/5?'
              },
              explain: {
                vi: 'Hai phân số nghịch đảo có tích bằng 1. Ta có (−3/5) · (−5/3) = 1 nên nghịch đảo của −3/5 là −5/3.',
                en: 'Reciprocals multiply to 1. Since (−3/5) · (−5/3) = 1, the reciprocal of −3/5 is −5/3.'
              },
              options: [
                {
                  text: { vi: '3/5', en: '3/5' },
                  feedback: { vi: '3/5 là số đối của −3/5 (tổng bằng 0), không phải nghịch đảo (tích bằng 1).', en: '3/5 is the opposite (sum 0), not the reciprocal (product 1).' }
                },
                {
                  text: { vi: '−5/3', en: '−5/3' },
                  correct: true,
                  feedback: { vi: 'Chính xác! Nghịch đảo giữ nguyên dấu âm và đảo vị trí tử với mẫu.', en: 'Exact! The reciprocal keeps the negative sign and swaps numerator and denominator.' }
                },
                {
                  text: { vi: '5/3', en: '5/3' },
                  feedback: { vi: '(−3/5) · (5/3) = −1, chưa bằng 1; em không được bỏ dấu âm.', en: '(−3/5) · (5/3) = −1, not 1; keep the minus sign.' }
                }
              ]
            }
          }
        ]
      },

      summary: {
        figure: {
          svg: picSummary,
          alt: { vi: 'Sơ đồ tóm tắt bốn phép tính phân số và hai bài toán về phân số', en: 'Summary of four fraction operations and two fraction problems' }
        },
        keyPoints: [
          {
            text: { vi: 'Cộng trừ khác mẫu phải quy đồng; trừ bằng cộng số đối.', en: 'Use common denominators to add/sub; subtract by adding opposite.' },
            svg: picAddSub,
            alt: { vi: 'Cộng trừ phân số', en: 'Adding and subtracting fractions' }
          },
          {
            text: { vi: 'Chia phân số là nhân với phân số nghịch đảo của số chia.', en: 'Dividing by a fraction means multiplying by its reciprocal.' },
            svg: picMulDiv,
            alt: { vi: 'Nhân chia phân số', en: 'Multiplying and dividing fractions' }
          },
          {
            text: { vi: 'Dùng giao hoán, kết hợp, phân phối để tính nhanh biểu thức.', en: 'Use commutative, associative, and distributive laws to simplify.' },
            svg: picProps,
            alt: { vi: 'Tính chất phép tính phân số', en: 'Fraction operation properties' }
          },
          {
            text: { vi: 'Tìm phần của số: nhân; tìm số ban đầu từ phần: chia.', en: 'Find part of a whole: multiply; find whole from part: divide.' },
            svg: picTwoProbs,
            alt: { vi: 'Hai bài toán phân số', en: 'Two fraction problems' }
          }
        ],
        links: [
          {
            lesson: 'm6-fractions',
            note: {
              vi: 'Rút gọn và quy đồng mẫu số từ bài Phân số là bước đầu tiên để cộng, trừ phân số.',
              en: 'Simplifying and finding common denominators from Fractions power addition and subtraction.'
            }
          },
          {
            lesson: 'm6-percent',
            note: {
              vi: 'Hai bài toán tỉ số phần trăm chính là hai bài toán phân số khi mẫu số bằng 100.',
              en: 'Percentage word problems are the exact same two fraction problems with denominator 100.'
            }
          }
        ]
      },

      practice: {
        questions: [
          {
            id: 'm6fo-p1',
            type: 'mcq',
            kind: 'compute',
            prompt: {
              vi: 'Tính giá trị biểu thức: (−5/6) + 7/9 (viết dưới dạng phân số tối giản).',
              en: 'Compute (−5/6) + 7/9 in simplest fraction form.'
            },
            explain: {
              vi: 'Quy đồng mẫu chung 18: (−15/18) + (14/18) = (−15 + 14)/18 = −1/18.',
              en: 'Use common denominator 18: (−15/18) + (14/18) = −1/18.'
            },
            options: [
              {
                text: { vi: '−1/18', en: '−1/18' },
                correct: true,
                feedback: { vi: 'Chuẩn xác! −15/18 + 14/18 = −1/18.', en: 'Spot on! −15/18 + 14/18 = −1/18.' }
              },
              {
                text: { vi: '2/15', en: '2/15' },
                feedback: { vi: 'Không được cộng mẫu 6 + 9 = 15; phải quy đồng về mẫu chung 18.', en: 'Do not add denominators 6 + 9; convert both to denominator 18.' }
              },
              {
                text: { vi: '1/18', en: '1/18' },
                feedback: { vi: 'Vì −15 + 14 = −1, tổng vẫn mang dấu âm (−1/18).', en: 'Since −15 + 14 = −1, the sum stays negative (−1/18).' }
              }
            ]
          },
          {
            id: 'm6fo-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Nam tính phép chia (−4/5) : (2/3) như sau: (−4/5) : (2/3) = (−4 · 2) / (5 · 3) = −8/15. Nam sai ở đâu?',
              en: 'Nam computed (−4/5) : (2/3) = (−4 · 2) / (5 · 3) = −8/15. What is Nam’s mistake?'
            },
            explain: {
              vi: 'Nam đã nhân thẳng thay vì đảo phân số thứ hai. Đúng là (−4/5) · (3/2) = −12/10 = −6/5.',
              en: 'Nam multiplied directly instead of flipping the divisor. Correct: (−4/5) · (3/2) = −12/10 = −6/5.'
            },
            options: [
              {
                text: { vi: 'Nam quên đổi dấu âm thành dương', en: 'Nam forgot to turn the minus into plus' },
                feedback: { vi: 'Số âm chia số dương vẫn cho kết quả âm; lỗi nằm ở phân số thứ hai.', en: 'Negative divided by positive is still negative; check the second fraction.' }
              },
              {
                text: { vi: 'Nam quên đảo 2/3 thành 3/2; kết quả đúng là −6/5', en: 'Nam forgot to flip 2/3 to 3/2; true answer is −6/5' },
                correct: true,
                feedback: { vi: 'Bắt lỗi trúng phóc! (−4/5) · (3/2) = −12/10 = −6/5.', en: 'Great catch! (−4/5) · (3/2) = −12/10 = −6/5.' }
              },
              {
                text: { vi: 'Nam phải quy đồng mẫu trước khi chia hai phân số', en: 'Nam had to find a common denominator before dividing' },
                feedback: { vi: 'Chia phân số không cần quy đồng mẫu, chỉ cần nhân với nghịch đảo của số chia.', en: 'Dividing fractions does not need a common denominator — just multiply by the reciprocal.' }
              }
            ]
          },
          {
            id: 'm6fo-p3',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Biết 3/5 số học sinh lớp 6B là 24 bạn. Muốn tìm tổng số học sinh của lớp 6B, ta chọn phép tính nào?',
              en: '3/5 of Class 6B equals 24 students. Which calculation finds the total number of students in Class 6B?'
            },
            explain: {
              vi: 'Đây là bài toán tìm một số biết giá trị phân số của nó: ta lấy 24 : (3/5) = 24 · (5/3) = 40 học sinh.',
              en: 'This finds the whole from a known fractional part: compute 24 : (3/5) = 24 · (5/3) = 40 students.'
            },
            options: [
              {
                text: { vi: '24 · (3/5) = 14,4 học sinh', en: '24 · (3/5) = 14.4 students' },
                feedback: { vi: '24 là giá trị của 3/5 lớp chứ không phải cả lớp; nhân 3/5 sẽ làm số nhỏ đi vô lí.', en: '24 is only 3/5 of the class, not the whole; multiplying shrinks it.' }
              },
              {
                text: { vi: '24 : (3/5) = 40 học sinh', en: '24 : (3/5) = 40 students' },
                correct: true,
                feedback: { vi: 'Rất chắc chắn! 3 phần là 24 bạn → 1 phần là 8 bạn → cả 5 phần là 40 bạn.', en: 'Solid reasoning! 3 parts = 24 → 1 part = 8 → all 5 parts = 40.' }
              },
              {
                text: { vi: '24 + 3/5 = 24,6 học sinh', en: '24 + 3/5 = 24.6 students' },
                feedback: { vi: '3/5 là tỉ lệ của cả lớp, không phải 3/5 học sinh để cộng thêm.', en: '3/5 is a fraction of the class, not 3/5 of a student to add.' }
              }
            ]
          },
          {
            id: 'm6fo-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Cho một số dương a. Nếu đem a chia cho phân số 1/4, kết quả thu được so với a như thế nào?',
              en: 'Given a positive number a, how does a : (1/4) compare to a?'
            },
            explain: {
              vi: 'Chia cho 1/4 chính là nhân với nghịch đảo 4/1 = 4, nên a : (1/4) = 4a (gấp 4 lần a).',
              en: 'Dividing by 1/4 equals multiplying by its reciprocal 4, so a : (1/4) = 4a (four times larger).'
            },
            options: [
              {
                text: { vi: 'Lớn gấp 4 lần a vì chia cho 1/4 bằng nhân 4', en: 'Four times larger than a because dividing by 1/4 equals × 4' },
                correct: true,
                feedback: { vi: 'Tư duy rất sắc! Chia cho phân số nhỏ hơn 1 luôn làm kết quả lớn lên.', en: 'Sharp insight! Dividing by a positive fraction less than 1 makes the result bigger.' }
              },
              {
                text: { vi: 'Nhỏ đi 4 lần vì phép chia luôn làm số bé đi', en: 'Four times smaller because division always shrinks a number' },
                feedback: { vi: 'Chỉ chia cho số lớn hơn 1 mới làm bé đi; trong mỗi đơn vị có tới 4 phần tư!', en: 'Only dividing by a number > 1 shrinks it; each whole holds four quarters!' }
              },
              {
                text: { vi: 'Bằng đúng a vì tử số của 1/4 bằng 1', en: 'Equal to a because the numerator of 1/4 is 1' },
                feedback: { vi: 'Chỉ chia cho 1 mới giữ nguyên a, còn 1/4 nhỏ hơn 1 bốn lần.', en: 'Only dividing by 1 keeps a unchanged; 1/4 is four times smaller than 1.' }
              }
            ]
          },
          {
            id: 'm6fo-p5',
            type: 'mcq',
            kind: 'compute',
            prompt: {
              vi: 'Tính hợp lí bằng tính chất phân phối: (3/7) · (5/11) + (3/7) · (6/11).',
              en: 'Use the distributive property to compute: (3/7) · (5/11) + (3/7) · (6/11).'
            },
            explain: {
              vi: 'Đặt 3/7 ra ngoài: (3/7) · (5/11 + 6/11) = (3/7) · (11/11) = (3/7) · 1 = 3/7.',
              en: 'Factor out 3/7: (3/7) · (5/11 + 6/11) = (3/7) · 1 = 3/7.'
            },
            options: [
              {
                text: { vi: '3/7', en: '3/7' },
                correct: true,
                feedback: { vi: 'Quá gọn! 5/11 + 6/11 = 1 nên tích ra ngay 3/7.', en: 'So clean! 5/11 + 6/11 = 1, leaving 3/7 immediately.' }
              },
              {
                text: { vi: '6/7', en: '6/7' },
                feedback: { vi: 'Khi đặt 3/7 làm thừa số chung, chỉ giữ một thừa số 3/7 chứ không cộng hai lần.', en: 'Factoring out 3/7 keeps one copy of 3/7, not two added together.' }
              },
              {
                text: { vi: '33/77', en: '33/77' },
                feedback: { vi: '33/77 bằng 3/7 nhưng chưa rút gọn cho 11.', en: '33/77 equals 3/7, but it should be reduced by dividing by 11.' }
              }
            ]
          },
          {
            id: 'm6fo-p6',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: picConnect,
              alt: { vi: 'Thanh 4 phần bằng nhau tô 3 phần cho thấy 3/4 bằng 75 phần trăm của 200', en: '4-part bar with 3 shaded parts showing 3/4 equals 75% of 200' }
            },
            prompt: {
              vi: 'Nối với bài Tỉ số phần trăm: vì 3/4 = 75%, tìm 75% của 200 bằng cách tính giá trị phân số 3/4 của 200 cho kết quả nào?',
              en: 'Connecting to Percentages: since 3/4 = 75%, finding 75% of 200 as 3/4 of 200 gives which value?'
            },
            explain: {
              vi: 'Giá trị 3/4 của 200 là 200 · (3/4) = 150 (khớp với 200 · 75/100 = 150).',
              en: '3/4 of 200 is 200 · (3/4) = 150 (matching 200 · 75/100 = 150).'
            },
            options: [
              {
                text: { vi: '150', en: '150' },
                correct: true,
                feedback: { vi: 'Tuyệt vời! 200 : 4 = 50, rồi 50 × 3 = 150.', en: 'Great! 200 : 4 = 50, then 50 × 3 = 150.' }
              },
              {
                text: { vi: '125', en: '125' },
                feedback: { vi: '1/4 của 200 là 50, nên 3/4 phải là 150 (không phải 200 − 75).', en: '1/4 of 200 is 50, so 3/4 is 150 (not 200 − 75).' }
              },
              {
                text: { vi: '50', en: '50' },
                feedback: { vi: '50 mới là 1/4 (25%) của 200, chưa nhân lên 3 phần.', en: '50 is only 1/4 (25%) of 200; multiply by 3 parts.' }
              }
            ]
          }
        ]
      },

      apply: {
        intro: {
          vi: 'Vận dụng hai bài toán phân số vào tính quãng đường, đọc sách và chia nguyên liệu thực tế.',
          en: 'Apply the two fraction problems to travel distances, reading goals, and recipes.'
        },
        questions: [
          {
            id: 'm6fo-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Một cuốn truyện dày 135 trang. Ngày thứ nhất Minh đọc 2/9 cuốn sách, ngày thứ hai đọc 1/3 cuốn sách. Hỏi Minh còn lại bao nhiêu trang chưa đọc?',
              en: 'A storybook has 135 pages. Minh reads 2/9 on day 1 and 1/3 on day 2. How many pages remain unread?'
            },
            explain: {
              vi: 'Tổng phần đã đọc: 2/9 + 1/3 = 2/9 + 3/9 = 5/9 cuốn. Phần còn lại: 1 − 5/9 = 4/9 cuốn, tức 135 · (4/9) = 60 trang.',
              en: 'Read fraction: 2/9 + 3/9 = 5/9. Remaining: 4/9 of 135 = 60 pages.'
            },
            options: [
              {
                text: { vi: '60 trang', en: '60 pages' },
                correct: true,
                feedback: { vi: 'Chính xác! Đã đọc 30 + 45 = 75 trang, còn lại 60 trang.', en: 'Correct! Read 30 + 45 = 75 pages, leaving 60 pages.' }
              },
              {
                text: { vi: '75 trang', en: '75 pages' },
                feedback: { vi: '75 trang là số trang Minh đã đọc, đề hỏi số trang còn lại.', en: '75 is the number of pages already read; the question asks for pages left.' }
              },
              {
                text: { vi: '90 trang', en: '90 pages' },
                feedback: { vi: '90 trang mới trừ ngày thứ hai (45 trang) mà quên trừ ngày thứ nhất (30 trang).', en: '90 only subtracts day 2 (45 pages) and forgets day 1 (30 pages).' }
              }
            ]
          },
          {
            id: 'm6fo-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Lan mua một chiếc ba lô giá 240 000 đồng, số tiền này bằng 3/4 số tiền tiết kiệm của Lan. Trước khi mua, Lan có bao nhiêu tiền tiết kiệm?',
              en: 'Lan buys a backpack for 240 000 VND, which is 3/4 of her savings. How much savings did Lan have before buying it?'
            },
            explain: {
              vi: 'Tìm số tiền ban đầu biết 3/4 của nó là 240 000: lấy 240 000 : (3/4) = 240 000 · (4/3) = 320 000 đồng.',
              en: 'Find the whole whose 3/4 is 240 000: compute 240 000 : (3/4) = 320 000 VND.'
            },
            options: [
              {
                text: { vi: '180 000 đồng', en: '180 000 VND' },
                feedback: { vi: '180 000 là 3/4 của 240 000; tiền tiết kiệm ban đầu phải lớn hơn giá ba lô!', en: '180 000 is 3/4 of 240 000; total savings must exceed the backpack price!' }
              },
              {
                text: { vi: '320 000 đồng', en: '320 000 VND' },
                correct: true,
                feedback: { vi: 'Đúng rồi! 1 phần là 80 000 đồng, cả 4 phần là 320 000 đồng.', en: 'Right! 1 part is 80 000 VND, so all 4 parts equal 320 000 VND.' }
              },
              {
                text: { vi: '300 000 đồng', en: '300 000 VND' },
                feedback: { vi: '3/4 của 300 000 chỉ là 225 000 đồng, chưa bằng 240 000 đồng.', en: '3/4 of 300 000 is only 225 000 VND, not 240 000 VND.' }
              }
            ]
          },
          {
            id: 'm6fo-a3',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Một công thức làm 8 chiếc bánh cần 2/3 cốc đường. Nếu chỉ làm 6 chiếc bánh thì cần bao nhiêu cốc đường? Hãy nêu rõ các bước tính.',
              en: 'A recipe for 8 cakes uses 2/3 cup of sugar. How many cups of sugar are needed for 6 cakes? Show your steps.'
            },
            explain: {
              vi: 'Mỗi chiếc bánh cần (2/3) : 8 = 1/12 cốc đường. Vậy 6 chiếc bánh cần (1/12) · 6 = 6/12 = 1/2 cốc đường.',
              en: 'One cake needs (2/3) : 8 = 1/12 cup. Six cakes need 6 · (1/12) = 1/2 cup of sugar.'
            },
            model: {
              vi: 'Bước 1: Lượng đường cho 1 chiếc bánh là (2/3) : 8 = (2/3) · (1/8) = 2/24 = 1/12 (cốc). Bước 2: Lượng đường cho 6 chiếc bánh là (1/12) · 6 = 6/12 = 1/2 (cốc đường).',
              en: 'Step 1: Sugar for 1 cake is (2/3) : 8 = (2/3) · (1/8) = 1/12 cup. Step 2: Sugar for 6 cakes is 6 · (1/12) = 6/12 = 1/2 cup.'
            },
            points: [
              { vi: 'Tính đúng lượng đường cho 1 chiếc bánh là 1/12 cốc (hoặc tỉ số 6/8 = 3/4).', en: 'Find sugar per cake as 1/12 cup (or ratio 6/8 = 3/4).' },
              { vi: 'Nhân đúng để ra 6/12 cốc.', en: 'Multiply correctly to get 6/12 cup.' },
              { vi: 'Rút gọn kết quả cuối cùng thành 1/2 cốc đường.', en: 'Simplify the final answer to 1/2 cup of sugar.' }
            ]
          }
        ]
      },

      review: {
        cards: [
          {
            id: 'm6fo-r1',
            front: { vi: 'Quy tắc cộng hai phân số không cùng mẫu?', en: 'Rule for adding fractions with unlike denominators?' },
            back: { vi: 'Quy đồng về cùng mẫu dương, rồi cộng các tử và giữ nguyên mẫu chung.', en: 'Rewrite with a common positive denominator, then add numerators and keep the denominator.' }
          },
          {
            id: 'm6fo-r2',
            front: { vi: 'Số đối của phân số a/b là gì?', en: 'What is the opposite of a fraction a/b?' },
            back: { vi: 'Là phân số −a/b sao cho a/b + (−a/b) = 0. Phép trừ phân số bằng cộng với số đối.', en: 'It is −a/b such that a/b + (−a/b) = 0. Subtracting equals adding the opposite.' }
          },
          {
            id: 'm6fo-r3',
            front: { vi: 'Phân số nghịch đảo của phân số c/d (c, d ≠ 0)?', en: 'Reciprocal of a nonzero fraction c/d?' },
            back: { vi: 'Là d/c (giữ nguyên dấu, đổi tử và mẫu) sao cho (c/d) · (d/c) = 1.', en: 'It is d/c (same sign, flipped) so that (c/d) · (d/c) = 1.' }
          },
          {
            id: 'm6fo-r4',
            front: { vi: 'Quy tắc chia hai phân số?', en: 'Rule for dividing two fractions?' },
            back: { vi: 'Nhân phân số bị chia với phân số nghịch đảo của phân số chia: (a/b) : (c/d) = (a/b) · (d/c).', en: 'Multiply the dividend by the reciprocal of the divisor: (a/b) : (c/d) = (a/b) · (d/c).' }
          },
          {
            id: 'm6fo-r5',
            front: { vi: 'Muốn tìm m/n của một số a cho trước ta làm sao?', en: 'How to find m/n of a given number a?' },
            back: { vi: 'Tính phép nhân: a · (m/n).', en: 'Multiply: a · (m/n).' }
          },
          {
            id: 'm6fo-r6',
            front: { vi: 'Muốn tìm một số biết m/n của nó bằng b ta làm sao?', en: 'How to find a number whose m/n equals b?' },
            back: { vi: 'Tính phép chia: b : (m/n) = b · (n/m).', en: 'Divide: b : (m/n) = b · (n/m).' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
