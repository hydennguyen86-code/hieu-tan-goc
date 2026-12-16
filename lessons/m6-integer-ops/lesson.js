/* Lesson: m6-integer-ops — Dấu ngoặc, nhân và chia hết số nguyên (Toán 6 KNTT · Chương III Bài 15–17). */
(function (root) {
  'use strict';
  var T = root.KL.svg.t;
  var card = root.KL.svg.card;

  /* Hook figure (distinct from all why-chain figures): cancelling 4 penalty cards of -5 points => +20. */
  var picHook = card([
    '<rect x="18" y="18" width="76" height="58" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>',
    '<text x="56" y="54" text-anchor="middle" font-size="22" font-weight="700" fill="#991b1b">−5</text>',
    '<line x1="24" y1="24" x2="88" y2="70" stroke="#15803d" stroke-width="3"/>',

    '<rect x="108" y="18" width="76" height="58" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>',
    '<text x="146" y="54" text-anchor="middle" font-size="22" font-weight="700" fill="#991b1b">−5</text>',
    '<line x1="114" y1="24" x2="178" y2="70" stroke="#15803d" stroke-width="3"/>',

    '<rect x="198" y="18" width="76" height="58" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>',
    '<text x="236" y="54" text-anchor="middle" font-size="22" font-weight="700" fill="#991b1b">−5</text>',
    '<line x1="204" y1="24" x2="268" y2="70" stroke="#15803d" stroke-width="3"/>',

    '<rect x="288" y="18" width="76" height="58" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>',
    '<text x="326" y="54" text-anchor="middle" font-size="22" font-weight="700" fill="#991b1b">−5</text>',
    '<line x1="294" y1="24" x2="358" y2="70" stroke="#15803d" stroke-width="3"/>',

    '<rect x="18" y="96" width="364" height="48" rx="8" fill="#ecfdf5" stroke="#15803d" stroke-width="1.8"/>',
    '<text x="200" y="126" text-anchor="middle" font-size="20" font-weight="700" fill="#065f46">(−4) × (−5) = ?</text>',
    T(200, 178, 'Xoá 4 lần phạt −5: tăng hay giảm?', 'Cancel four −5 penalties: gain?', { size: 18, weight: 700, fill: '#334155' })
  ].join(''), 214);

  /* Chain 1: Bracket removal rule (+ keeps signs, - flips every sign inside). */
  var picBrackets = card([
    '<rect x="16" y="12" width="368" height="90" rx="10" fill="#ecfdf5" stroke="#0f766e" stroke-width="1.8"/>',
    T(200, 38, 'Trước (+) → giữ nguyên dấu', 'Before (+) → keep all signs', { size: 18, weight: 700, fill: '#065f46' }),
    '<text x="200" y="88" text-anchor="middle" font-size="19" font-weight="700" fill="#0f172a">a + (b − c) = a + b − c</text>',

    '<rect x="16" y="114" width="368" height="90" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>',
    T(200, 140, 'Trước (−) → đổi dấu mọi số hạng', 'Before (−) → flip every sign', { size: 18, weight: 700, fill: '#991b1b' }),
    '<text x="200" y="190" text-anchor="middle" font-size="19" font-weight="700" fill="#0f172a">a − (b − c + d) = a − b + c − d</text>'
  ].join(''), 218);

  /* Chain 2: Sign rule for multiplying integers. */
  var picMulSign = card([
    '<rect x="16" y="14" width="176" height="114" rx="10" fill="#ecfdf5" stroke="#15803d" stroke-width="1.8"/>',
    T(104, 40, 'Cùng dấu → (+)', 'Same signs → (+)', { size: 18, weight: 700, fill: '#15803d' }),
    '<text x="104" y="88" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">(+) × (+) = (+)</text>',
    '<text x="104" y="114" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">(−) × (−) = (+)</text>',

    '<rect x="208" y="14" width="176" height="114" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>',
    T(296, 40, 'Khác dấu → (−)', 'Unlike signs → (−)', { size: 18, weight: 700, fill: '#b91c1c' }),
    '<text x="296" y="88" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">(+) × (−) = (−)</text>',
    '<text x="296" y="114" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">(−) × (+) = (−)</text>',

    '<rect x="16" y="140" width="368" height="44" rx="8" fill="#eff6ff" stroke="#2563eb"/>',
    '<text x="200" y="168" text-anchor="middle" font-size="18" font-weight="700" fill="#1e3a8a">(−4) × (−5) = 20  ·  (−4) × 5 = −20</text>'
  ].join(''), 198);

  /* Chain 3: Integer divisibility and quotient sign rule. */
  var picDivSign = card([
    '<rect x="16" y="14" width="368" height="60" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>',
    T(200, 38, 'a = b·q (b ≠ 0) ⇒ a ⋮ b, a:b = q', 'a = b·q (b ≠ 0) ⇒ b | a, a:b = q', { size: 18, weight: 700, fill: '#1d4ed8' }),

    '<rect x="16" y="86" width="176" height="82" rx="8" fill="#ecfdf5" stroke="#0f766e" stroke-width="1.5"/>',
    T(104, 112, 'Cùng dấu → (+)', 'Same signs → (+)', { size: 18, weight: 700, fill: '#065f46' }),
    '<text x="104" y="156" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">(−24) : (−6) = 4</text>',

    '<rect x="208" y="86" width="176" height="82" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>',
    T(296, 112, 'Khác dấu → (−)', 'Unlike signs → (−)', { size: 18, weight: 700, fill: '#92400e' }),
    '<text x="296" y="156" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">(−24) : 6 = −4</text>',

    T(200, 196, 'Dấu phép chia giống phép nhân', 'Quotient sign matches product', { size: 18, fill: '#334155' })
  ].join(''), 232);

  /* Chain 4: Integer divisors and multiples (positive + negative opposites). */
  var picDivisors = card([
    '<rect x="16" y="12" width="368" height="90" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>',
    T(200, 38, 'Ước của 4 trong ℤ (cả số đối)', 'Divisors of 4 in ℤ (± pairs)', { size: 18, weight: 700, fill: '#1d4ed8' }),
    '<text x="200" y="88" text-anchor="middle" font-size="19" font-weight="700" fill="#0f172a">−4;  −2;  −1;  1;  2;  4</text>',

    '<rect x="16" y="114" width="368" height="90" rx="10" fill="#ecfdf5" stroke="#0f766e" stroke-width="1.6"/>',
    T(200, 140, 'Bội của 7 trong ℤ', 'Multiples of 7 in ℤ', { size: 18, weight: 700, fill: '#065f46' }),
    '<text x="200" y="190" text-anchor="middle" font-size="19" font-weight="700" fill="#0f172a">0;  7;  −7;  14;  −14;  ...</text>'
  ].join(''), 218);

  /* Connect figure (m6io-p6): Divisors of 6 in N vs in Z (connecting m6-divisibility). */
  var picConnect = card([
    '<rect x="16" y="12" width="368" height="86" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>',
    T(200, 36, 'Trong ℕ (Chia hết): 4 ước', 'In ℕ (Divisibility): 4 divisors', { size: 18, weight: 700, fill: '#1d4ed8' }),
    '<text x="200" y="84" text-anchor="middle" font-size="19" font-weight="700" fill="#0f172a">{ 1;  2;  3;  6 }</text>',

    '<rect x="16" y="110" width="368" height="88" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>',
    T(200, 134, 'Mở rộng sang ℤ: gấp đôi ước!', 'Extended to ℤ: twice as many!', { size: 18, weight: 700, fill: '#92400e' }),
    '<text x="200" y="182" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">{ −6; −3; −2; −1; 1; 2; 3; 6 }</text>'
  ].join(''), 212);

  /* Summary diagram: 3 stacked boxes. */
  var picSummary = card([
    '<rect x="12" y="10" width="376" height="92" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6"/>',
    T(200, 34, 'Quy tắc dấu ngoặc', 'Bracket rule', { size: 18, weight: 700, fill: '#991b1b' }),
    T(200, 74, 'Trước (+): giữ; trước (−): đổi dấu', 'Before (+): keep; before (−): flip', { size: 18, fill: '#1e293b' }),

    '<rect x="12" y="112" width="376" height="92" rx="10" fill="#ecfdf5" stroke="#0f766e" stroke-width="1.6"/>',
    T(200, 136, 'Nhân và chia hết trong ℤ', 'Multiply & divide in ℤ', { size: 18, weight: 700, fill: '#0f766e' }),
    T(200, 176, 'Cùng dấu (+); khác dấu (−); b ≠ 0', 'Like (+); unlike (−); b ≠ 0', { size: 18, fill: '#1e293b' }),

    '<rect x="12" y="214" width="376" height="92" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>',
    T(200, 238, 'Ước và bội số nguyên', 'Integer divisors & multiples', { size: 18, weight: 700, fill: '#1d4ed8' }),
    T(200, 278, 'Ước gồm cả ±; bội gồm cả 0', 'Divisors include ±; multiples have 0', { size: 18, fill: '#1e293b' })
  ].join(''), 318);

  root.KL.registerLesson({
    id: 'm6-integer-ops',
    version: 1,
    minutes: 35,
    summary: {
      vi: 'Vì sao nhân hai số âm lại ra số dương, và bỏ dấu ngoặc có dấu trừ đằng trước phải đổi dấu tất cả các số hạng bên trong?',
      en: 'Why does multiplying two negatives give a positive, and why does a minus before brackets flip every sign inside?'
    },
    terms: [
      { vi: 'quy tắc dấu ngoặc', en: 'bracket removal rule' },
      { vi: 'nhân hai số nguyên', en: 'multiplying integers' },
      { vi: 'phép chia hết trong ℤ', en: 'integer divisibility' },
      { vi: 'ước của số nguyên', en: 'divisor of an integer' },
      { vi: 'bội của số nguyên', en: 'multiple of an integer' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Quy tắc dấu ngoặc', en: 'The bracket rule' }, url: 'https://www.youtube.com/watch?v=_3INCKZfhAw' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Phép nhân số nguyên', en: 'Multiplying integers' }, url: 'https://www.youtube.com/watch?v=eS3gwJAe_hA' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Chia hết, ước và bội số nguyên', en: 'Divisors and multiples of integers' }, url: 'https://www.youtube.com/watch?v=FVw9F_jVPZ0' },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Why is negative times negative positive', en: 'Why is negative times negative positive' },
        url: 'https://www.youtube.com/results?search_query=why+is+negative+times+negative+positive+explained'
      },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Multiplying and dividing integers rules', en: 'Multiplying and dividing integers rules' },
        url: 'https://www.youtube.com/results?search_query=multiplying+and+dividing+integers+rules+middle+school'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Trong trò chơi đố vui, mỗi câu sai bị phạt −5 điểm. Trọng tài phát hiện lỗi hệ thống nên xoá bỏ (−4 lần) bốn lần phạt −5 điểm cho đội em.',
          en: 'In a quiz game, each wrong answer gives −5 points. The referee cancels 4 wrongful −5 penalties (represented by (−4) × (−5)).'
        },
        prompt: {
          vi: 'Sau khi xoá 4 lần phạt −5 điểm, tổng điểm của đội em thay đổi bao nhiêu?',
          en: 'After cancelling four −5 penalties, how does your team’s total score change?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'Bốn thẻ phạt trừ 5 điểm bị gạch xoá minh hoạ phép nhân âm 4 nhân âm 5',
            en: 'Four −5 penalty cards crossed out illustrating (−4) × (−5)'
          }
        },
        options: [
          { text: { vi: 'Giảm 20 điểm (−20) vì hai số đều mang dấu âm', en: 'Drops by 20 points (−20) because both numbers are negative' } },
          { text: { vi: 'Tăng 20 điểm (+20) vì xoá đi 4 lần mất 5 điểm tương đương được cộng 20 điểm', en: 'Gains 20 points (+20) because removing four losses of 5 equals gaining 20' } },
          { text: { vi: 'Không đổi (0 điểm) vì dấu âm triệt tiêu nhau hoàn toàn', en: 'Unchanged (0 points) because the negative signs cancel out to zero' } }
        ],
        answer: 1,
        reveal: {
          vi: 'Chính xác là +20 điểm! Bỏ đi 4 lần phạt −5 điểm nghĩa là đội em được hoàn lại 20 điểm: (−4) × (−5) = +20. Hai số nguyên cùng dấu nhân nhau luôn cho kết quả dương!',
          en: 'It is +20 points! Removing four −5 penalties restores 20 points: (−4) × (−5) = +20. Multiplying two same-sign integers always gives a positive result!'
        }
      },

      explore: {
        intro: {
          vi: 'Chạm vào dấu của từng số hạng để tự tay bỏ ngoặc, bấm Kiểm tra xem đã đổi dấu đủ chưa, rồi mở thẻ Ước số nguyên để khám phá các cặp ước đối nhau.',
          en: 'Tap each term’s sign to remove brackets, press Check to verify, then open Integer Divisors to inspect positive and negative pairs.'
        },
        widget: 'm6-integer-ops/bracket-lab',
        tasks: [
          {
            id: 'minus-bracket',
            text: { vi: 'Giải đúng một biểu thức có dấu (−) trước ngoặc bằng cách chạm đổi dấu mọi số hạng bên trong.', en: 'Solve an expression with (−) before brackets by flipping every sign inside.' },
            auto: true
          },
          {
            id: 'plus-bracket',
            text: { vi: 'Chuyển sang biểu thức có dấu (+) trước ngoặc và kiểm tra giữ nguyên dấu.', en: 'Switch to a (+) bracket expression and verify signs stay unchanged.' },
            auto: true
          },
          {
            id: 'divisors',
            text: { vi: 'Mở thẻ Ước số nguyên và chọn một số bất kì để xem đủ cả ước dương lẫn ước âm.', en: 'Open Integer Divisors and pick any number to inspect both positive and negative divisors.' },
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
                  vi: 'Bỏ ngoặc sau (+) giữ nguyên dấu; sau (−) đổi dấu mọi số hạng bên trong.',
                  en: 'Dropping brackets after (+) keeps signs; after (−) flips every sign inside.'
                },
                svg: picBrackets,
                alt: { vi: 'Quy tắc bỏ dấu ngoặc trước có dấu cộng và dấu trừ', en: 'Bracket removal rules for plus and minus' }
              },
              {
                text: {
                  vi: 'Nhân hai số nguyên cùng dấu cho kết quả dương, khác dấu cho kết quả âm; vẫn giữ giao hoán, kết hợp, phân phối.',
                  en: 'Multiplying like signs gives positive, unlike signs gives negative; commutative, associative, and distributive laws still hold.'
                },
                svg: picMulSign,
                alt: { vi: 'Bảng quy tắc dấu khi nhân hai số nguyên cùng dấu và khác dấu', en: 'Sign rule chart for multiplying integers' }
              },
              {
                text: {
                  vi: 'Nếu a = bq (b ≠ 0) thì a ⋮ b và thương a : b = q theo quy tắc dấu phép nhân.',
                  en: 'If a = bq (b ≠ 0), then a ⋮ b and quotient a : b = q follows multiplication sign rules.'
                },
                svg: picDivSign,
                alt: { vi: 'Phép chia hết trong tập số nguyên Z và quy tắc dấu thương', en: 'Integer divisibility and quotient sign rules' }
              },
              {
                text: {
                  vi: 'Ước của số nguyên gồm cả ước dương và số đối âm của chúng; bội gồm số 0, bội dương và bội âm.',
                  en: 'Integer divisors include positive divisors and their negative opposites; multiples include 0, positive, and negative multiples.'
                },
                svg: picDivisors,
                alt: { vi: 'Tập ước nguyên của 4 và bội nguyên của 7', en: 'Integer divisors of 4 and multiples of 7' }
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              vi: 'Hai lỗi phổ biến nhất: (1) khi bỏ ngoặc sau dấu (−), chỉ đổi dấu số đầu mà quên đổi dấu các số phía sau; (2) tìm ước số nguyên mà quên các ước âm.',
              en: 'Two top traps: (1) flipping only the first term after −(...) and forgetting later terms; (2) listing only positive divisors and missing negative ones.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'm6io-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Khi bỏ dấu ngoặc trong biểu thức 20 − (15 − 8 + 3), ta thu được biểu thức nào sau đây?',
                en: 'When removing brackets from 20 − (15 − 8 + 3), which expression do you obtain?'
              },
              explain: {
                vi: 'Trước ngoặc là dấu (−) nên đổi dấu cả ba số hạng: +15 thành −15, −8 thành +8, +3 thành −3 → 20 − 15 + 8 − 3.',
                en: 'A minus before brackets flips all three signs: +15 → −15, −8 → +8, +3 → −3, giving 20 − 15 + 8 − 3.'
              },
              options: [
                {
                  text: { vi: '20 − 15 − 8 + 3', en: '20 − 15 − 8 + 3' },
                  feedback: { vi: 'Em mới đổi dấu số 15 mà quên đổi dấu −8 và +3 phía sau.', en: 'You flipped 15 but forgot to flip −8 and +3.' }
                },
                {
                  text: { vi: '20 − 15 + 8 − 3', en: '20 − 15 + 8 − 3' },
                  correct: true,
                  feedback: { vi: 'Chuẩn xác! Cả ba số hạng trong ngoặc đều được đổi dấu đầy đủ.', en: 'Exact! All three terms inside the brackets flipped sign.' }
                },
                {
                  text: { vi: '20 − 15 + 8 + 3', en: '20 − 15 + 8 + 3' },
                  feedback: { vi: 'Số hạng cuối +3 trong ngoặc cũng phải đổi dấu thành −3.', en: 'The last term +3 inside the brackets must also flip to −3.' }
                }
              ]
            }
          }
        ]
      },

      summary: {
        figure: {
          svg: picSummary,
          alt: { vi: 'Tóm tắt quy tắc dấu ngoặc, phép nhân chia hết và ước bội số nguyên', en: 'Summary of bracket rule, integer multiplication/division, and divisors' }
        },
        keyPoints: [
          {
            text: { vi: 'Bỏ ngoặc sau (−) phải đổi dấu mọi số hạng bên trong.', en: 'Dropping brackets after (−) flips every sign inside.' },
            svg: picBrackets,
            alt: { vi: 'Quy tắc dấu ngoặc', en: 'Bracket rule' }
          },
          {
            text: { vi: 'Nhân hai số cùng dấu ra (+), khác dấu ra (−).', en: 'Multiplying like signs gives (+), unlike gives (−).' },
            svg: picMulSign,
            alt: { vi: 'Quy tắc dấu phép nhân', en: 'Multiplication sign rule' }
          },
          {
            text: { vi: 'Chia hết trong ℤ giữ nguyên quy tắc dấu như phép nhân.', en: 'Integer division follows the exact same sign rules.' },
            svg: picDivSign,
            alt: { vi: 'Phép chia hết trong Z', en: 'Integer divisibility' }
          },
          {
            text: { vi: 'Tìm ước trong ℤ luôn lấy cả ước dương và số đối âm.', en: 'Integer divisors always include both positive and negative opposites.' },
            svg: picDivisors,
            alt: { vi: 'Ước và bội số nguyên', en: 'Integer divisors and multiples' }
          }
        ],
        links: [
          {
            lesson: 'm6-integers',
            note: {
              vi: 'Cộng, trừ số nguyên và khái niệm số đối là nền tảng trực tiếp cho quy tắc dấu ngoặc.',
              en: 'Integer addition, subtraction, and opposites underpin the bracket rule.'
            }
          },
          {
            lesson: 'm6-divisibility',
            note: {
              vi: 'Quan hệ chia hết, ước và bội trong ℕ được mở rộng sang ℤ bằng cách thêm các số đối âm.',
              en: 'Divisibility, divisors, and multiples from ℕ extend to ℤ by adding negative opposites.'
            }
          }
        ]
      },

      practice: {
        questions: [
          {
            id: 'm6io-p1',
            type: 'mcq',
            kind: 'compute',
            prompt: {
              vi: 'Dùng tính chất giao hoán và kết hợp để tính nhanh tích: (−125) × 7 × (−8).',
              en: 'Use commutative and associative properties to compute: (−125) × 7 × (−8).'
            },
            explain: {
              vi: 'Ghép hai thừa số âm trước: [(−125) × (−8)] × 7 = 1 000 × 7 = 7 000.',
              en: 'Pair the two negative factors first: [(−125) × (−8)] × 7 = 1 000 × 7 = 7 000.'
            },
            options: [
              {
                text: { vi: '7 000', en: '7 000' },
                correct: true,
                feedback: { vi: 'Rất nhanh! (−125) × (−8) = +1 000, nhân 7 ra ngay 7 000.', en: 'Fast work! (−125) × (−8) = +1 000, times 7 gives 7 000.' }
              },
              {
                text: { vi: '−7 000', en: '−7 000' },
                feedback: { vi: 'Có hai thừa số âm cùng dấu nhân nhau tạo kết quả dương (+1 000).', en: 'Two negative factors multiply to a positive (+1 000).' }
              },
              {
                text: { vi: '−700', en: '−700' },
                feedback: { vi: '125 × 8 = 1 000 (không phải 100), và hai dấu âm cho kết quả dương.', en: '125 × 8 = 1 000 (not 100), and two negatives make a positive.' }
              }
            ]
          },
          {
            id: 'm6io-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Hùng tính 50 − (18 − 12) bằng cách bỏ ngoặc thành 50 − 18 − 12 = 20. Hùng sai ở bước nào?',
              en: 'Hung computed 50 − (18 − 12) by writing 50 − 18 − 12 = 20. Where is Hung’s mistake?'
            },
            explain: {
              vi: 'Trước ngoặc có dấu (−), nên −12 trong ngoặc phải đổi thành +12: 50 − 18 + 12 = 44 (khớp với 50 − 6 = 44).',
              en: 'Because of (−) before the bracket, −12 must flip to +12: 50 − 18 + 12 = 44 (matching 50 − 6 = 44).'
            },
            options: [
              {
                text: { vi: 'Hùng đổi sai dấu số 18 thành −18', en: 'Hung wrongly changed 18 to −18' },
                feedback: { vi: 'Đổi +18 thành −18 là đúng rồi; lỗi nằm ở số hạng −12 phía sau.', en: 'Changing +18 to −18 is right; the error is on the −12 term.' }
              },
              {
                text: { vi: 'Hùng quên đổi dấu −12 thành +12; kết quả đúng là 44', en: 'Hung forgot to flip −12 to +12; the true value is 44' },
                correct: true,
                feedback: { vi: 'Bắt lỗi chính xác! Kiểm tra nhanh: 18 − 12 = 6 và 50 − 6 = 44.', en: 'Great catch! Quick check: 18 − 12 = 6 and 50 − 6 = 44.' }
              },
              {
                text: { vi: 'Hùng trừ sai 50 − 18 − 12', en: 'Hung subtracted 50 − 18 − 12 wrongly' },
                feedback: { vi: '50 − 18 − 12 đúng bằng 20, nhưng chính bước bỏ ngoặc đã sai dấu.', en: '50 − 18 − 12 really is 20, so the error happened when removing brackets.' }
              }
            ]
          },
          {
            id: 'm6io-p3',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Số nguyên −6 có tất cả bao nhiêu ước nguyên trong tập hợp ℤ?',
              en: 'How many integer divisors does −6 have in total in ℤ?'
            },
            explain: {
              vi: 'Các ước dương của −6 là 1; 2; 3; 6, kèm các số đối âm −1; −2; −3; −6. Tổng cộng có 8 ước nguyên.',
              en: 'Positive divisors of −6 are 1, 2, 3, 6, plus their opposites −1, −2, −3, −6 — 8 integer divisors in all.'
            },
            options: [
              {
                text: { vi: '4 ước nguyên', en: '4 integer divisors' },
                feedback: { vi: '4 chỉ là số ước dương (hoặc chỉ ước âm); trong ℤ phải tính cả hai phía!', en: '4 counts only positive (or only negative) divisors; ℤ includes both!' }
              },
              {
                text: { vi: '8 ước nguyên', en: '8 integer divisors' },
                correct: true,
                feedback: { vi: 'Đúng rồi! Gồm ±1; ±2; ±3; ±6 — đủ 8 ước nguyên.', en: 'Right! They are ±1, ±2, ±3, ±6 — 8 divisors in total.' }
              },
              {
                text: { vi: 'Vô số ước nguyên', en: 'Infinitely many integer divisors' },
                feedback: { vi: 'Bội của −6 mới có vô số, còn ước của −6 chỉ có hữu hạn (8 ước).', en: 'Multiples of −6 are infinite, while divisors of −6 are finite (8).' }
              }
            ]
          },
          {
            id: 'm6io-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Tích của 5 số nguyên khác 0 đang có đúng 3 thừa số âm nên tích mang dấu âm. Nếu đổi dấu đúng 1 thừa số âm thành dương, dấu của tích sẽ thế nào?',
              en: 'A product of 5 nonzero integers has 3 negative factors (so it is negative). If 1 negative factor becomes positive, what happens to the sign of the product?'
            },
            explain: {
              vi: 'Khi đổi 1 thừa số âm thành dương, tích chỉ còn 2 thừa số âm (số chẵn). Hai thừa số âm nhân nhau ra dương nên cả tích đổi sang dấu dương.',
              en: 'Changing 1 negative factor to positive leaves 2 negative factors (an even count). Two negatives multiply to positive, so the product turns positive.'
            },
            options: [
              {
                text: { vi: 'Đổi sang dấu dương vì chỉ còn 2 thừa số âm (số chẵn)', en: 'Turns positive because only 2 negative factors remain (even)' },
                correct: true,
                feedback: { vi: 'Rất chuẩn! Số chẵn thừa số âm luôn cho tích dương, số lẻ thừa số âm cho tích âm.', en: 'Spot on! An even number of negative factors yields a positive product.' }
              },
              {
                text: { vi: 'Vẫn mang dấu âm vì vẫn còn tới 2 thừa số âm', en: 'Stays negative because 2 negative factors still remain' },
                feedback: { vi: 'Hai số âm nhân với nhau ra dương: (−) × (−) = (+).', en: 'Two negative factors multiply to a positive: (−) × (−) = (+).' }
              },
              {
                text: { vi: 'Bằng 0 vì số thừa số dương nhiều hơn thừa số âm', en: 'Becomes 0 because positive factors outnumber negatives' },
                feedback: { vi: 'Một tích chỉ bằng 0 khi có ít nhất một thừa số bằng 0.', en: 'A product is 0 only when at least one factor is 0.' }
              }
            ]
          },
          {
            id: 'm6io-p5',
            type: 'mcq',
            kind: 'compute',
            prompt: {
              vi: 'Tính giá trị của biểu thức: (−48) : 6 + (−3) × (−5).',
              en: 'Evaluate the expression: (−48) : 6 + (−3) × (−5).'
            },
            explain: {
              vi: 'Thực hiện nhân chia trước: (−48) : 6 = −8 và (−3) × (−5) = 15. Sau đó cộng: (−8) + 15 = 7.',
              en: 'Divide and multiply first: (−48) : 6 = −8 and (−3) × (−5) = 15. Then add: (−8) + 15 = 7.'
            },
            options: [
              {
                text: { vi: '−23', en: '−23' },
                feedback: { vi: 'Chú ý (−3) × (−5) cùng dấu nên ra +15, không phải −15.', en: 'Watch out: (−3) × (−5) has like signs, giving +15, not −15.' }
              },
              {
                text: { vi: '7', en: '7' },
                correct: true,
                feedback: { vi: 'Chính xác! (−8) + 15 = 7.', en: 'Correct! (−8) + 15 = 7.' }
              },
              {
                text: { vi: '23', en: '23' },
                feedback: { vi: 'Thương (−48) : 6 khác dấu nên phải là −8, không phải +8.', en: '(−48) : 6 has unlike signs, so it is −8, not +8.' }
              }
            ]
          },
          {
            id: 'm6io-p6',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: picConnect,
              alt: { vi: 'So sánh tập ước của 6 trong tập số tự nhiên N và trong tập số nguyên Z', en: 'Comparing divisors of 6 in ℕ versus in ℤ' }
            },
            prompt: {
              vi: 'Nối với bài Quan hệ chia hết: trong ℕ số 6 có 4 ước là {1; 2; 3; 6}. Khi mở rộng sang ℤ, tập ước của 6 có thêm những số nào?',
              en: 'Connecting to Divisibility: in ℕ, 6 has 4 divisors {1; 2; 3; 6}. Extended to ℤ, which extra numbers join the divisors of 6?'
            },
            explain: {
              vi: 'Mỗi ước dương d của 6 đều có số đối −d cũng là ước của 6, nên thêm bốn số −1; −2; −3; −6 (tổng cộng 8 ước).',
              en: 'Every positive divisor d of 6 has an opposite −d that also divides 6, adding −1, −2, −3, −6 (8 divisors total).'
            },
            options: [
              {
                text: { vi: 'Thêm bốn số đối −1; −2; −3; −6', en: 'Adds the four opposites −1; −2; −3; −6' },
                correct: true,
                feedback: { vi: 'Tuyệt vời! Trong ℤ, mọi ước dương đều đi kèm một ước âm đối xứng.', en: 'Great! In ℤ, every positive divisor comes with a symmetric negative one.' }
              },
              {
                text: { vi: 'Thêm số 0 vì 0 là số nguyên nằm giữa âm và dương', en: 'Adds 0 because 0 sits between negatives and positives' },
                feedback: { vi: 'Không thể chia cho 0 nên 0 không bao giờ là ước của bất kì số nguyên khác 0 nào.', en: 'You cannot divide by 0, so 0 is never a divisor of any nonzero integer.' }
              },
              {
                text: { vi: 'Không thêm số nào vì 6 là số dương', en: 'Adds nothing because 6 is positive' },
                feedback: { vi: 'Vì 6 = (−2) × (−3), nên −2 và −3 vẫn là ước của số dương 6!', en: 'Since 6 = (−2) × (−3), −2 and −3 still divide positive 6!' }
              }
            ]
          }
        ]
      },

      apply: {
        intro: {
          vi: 'Vận dụng phép nhân, chia số nguyên vào theo dõi nhiệt độ kho lạnh và tính điểm thi đấu.',
          en: 'Apply integer multiplication and division to cold-storage temperature and game scoring.'
        },
        questions: [
          {
            id: 'm6io-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Nhiệt độ trong một kho lạnh giảm đều 3 °C mỗi giờ (biểu diễn là −3 °C/giờ). Sau 6 giờ, nhiệt độ thay đổi bao nhiêu độ so với lúc ban đầu?',
              en: 'A cold room cools steadily by 3 °C per hour (−3 °C/h). After 6 hours, what is the total temperature change?'
            },
            explain: {
              vi: 'Độ thay đổi nhiệt độ là 6 × (−3) = −18 °C, tức là nhiệt độ đã giảm đi 18 °C.',
              en: 'Total temperature change is 6 × (−3) = −18 °C, meaning a drop of 18 °C.'
            },
            options: [
              {
                text: { vi: '−18 °C (giảm 18 °C)', en: '−18 °C (drops by 18 °C)' },
                correct: true,
                feedback: { vi: 'Chính xác! 6 × (−3) = −18 °C.', en: 'Correct! 6 × (−3) = −18 °C.' }
              },
              {
                text: { vi: '+18 °C (tăng 18 °C)', en: '+18 °C (rises by 18 °C)' },
                feedback: { vi: '6 và −3 khác dấu nên tích phải mang dấu âm (−18 °C).', en: '6 and −3 have unlike signs, so the product must be negative (−18 °C).' }
              },
              {
                text: { vi: '−9 °C (giảm 9 °C)', en: '−9 °C (drops by 9 °C)' },
                feedback: { vi: 'Em đã cộng 6 + 3 = 9 thay vì nhân 6 × (−3) = −18.', en: 'You added 6 + 3 instead of multiplying 6 × (−3) = −18.' }
              }
            ]
          },
          {
            id: 'm6io-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Trong cuộc thi toán, mỗi câu đúng được +6 điểm, mỗi câu sai bị −4 điểm. Lan làm đúng 5 câu và sai 7 câu. Tổng điểm của Lan là bao nhiêu?',
              en: 'In a math contest, each right answer earns +6 points and each wrong answer gets −4 points. Lan got 5 right and 7 wrong. What is Lan’s score?'
            },
            explain: {
              vi: 'Tổng điểm: 5 × 6 + 7 × (−4) = 30 + (−28) = +2 điểm.',
              en: 'Total score: 5 × 6 + 7 × (−4) = 30 + (−28) = +2 points.'
            },
            options: [
              {
                text: { vi: '−2 điểm', en: '−2 points' },
                feedback: { vi: 'Điểm cộng 30 lớn hơn điểm trừ 28 nên tổng điểm vẫn dương (+2).', en: 'Positive points (30) exceed penalties (28), so the total is +2.' }
              },
              {
                text: { vi: '+2 điểm', en: '+2 points' },
                correct: true,
                feedback: { vi: 'Chuẩn xác! 30 + (−28) = 2 điểm.', en: 'Spot on! 30 + (−28) = 2 points.' }
              },
              {
                text: { vi: '+58 điểm', en: '+58 points' },
                feedback: { vi: 'Em đã cộng 30 + 28 mà quên dấu âm ở −4 điểm mỗi câu sai.', en: 'You added 30 + 28 and ignored the minus sign on −4.' }
              }
            ]
          },
          {
            id: 'm6io-a3',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Trong tập ℕ, nếu a ⋮ b và b ⋮ a thì chắc chắn a = b. Trong tập ℤ, hãy lấy ví dụ hai số khác nhau a ≠ b mà vẫn có cả a ⋮ b lẫn b ⋮ a, rồi giải thích vì sao.',
              en: 'In ℕ, a ⋮ b and b ⋮ a force a = b. In ℤ, give an example of two distinct integers a ≠ b where both a ⋮ b and b ⋮ a hold, and explain why.'
            },
            explain: {
              vi: 'Ví dụ a = 5 và b = −5: ta có 5 = (−5) × (−1) nên 5 ⋮ (−5), và −5 = 5 × (−1) nên (−5) ⋮ 5, dù 5 ≠ −5.',
              en: 'Example: a = 5 and b = −5. We have 5 = (−5) × (−1) so 5 ⋮ (−5), and −5 = 5 × (−1) so (−5) ⋮ 5, even though 5 ≠ −5.'
            },
            model: {
              vi: 'Chọn hai số đối nhau khác 0, chẳng hạn a = 5 và b = −5. Vì 5 = (−5) × (−1) nên 5 chia hết cho −5; ngược lại −5 = 5 × (−1) nên −5 cũng chia hết cho 5. Trong ℤ có thêm số −1 nên hai số đối nhau luôn chia hết cho nhau.',
              en: 'Pick any nonzero opposites, such as a = 5 and b = −5. Since 5 = (−5) × (−1), 5 is divisible by −5; conversely −5 = 5 × (−1), so −5 is divisible by 5. Because −1 exists in ℤ, opposites always divide each other.'
            },
            points: [
              { vi: 'Nêu được một cặp số đối nhau khác 0 (ví dụ 5 và −5).', en: 'Provide a pair of nonzero opposites (e.g. 5 and −5).' },
              { vi: 'Kiểm chứng được a = b · (−1) và b = a · (−1).', en: 'Verify a = b · (−1) and b = a · (−1).' },
              { vi: 'Giải thích được vai trò của thừa số −1 trong tập số nguyên ℤ.', en: 'Explain the role of factor −1 in ℤ.' }
            ]
          }
        ]
      },

      review: {
        cards: [
          {
            id: 'm6io-r1',
            front: { vi: 'Quy tắc bỏ dấu ngoặc có dấu (+) đằng trước?', en: 'Rule for removing brackets preceded by (+)?' },
            back: { vi: 'Giữ nguyên dấu của tất cả các số hạng trong ngoặc: a + (b − c) = a + b − c.', en: 'Keep the sign of every term inside: a + (b − c) = a + b − c.' }
          },
          {
            id: 'm6io-r2',
            front: { vi: 'Quy tắc bỏ dấu ngoặc có dấu (−) đằng trước?', en: 'Rule for removing brackets preceded by (−)?' },
            back: { vi: 'Đổi dấu tất cả các số hạng trong ngoặc (+ thành −, − thành +): a − (b − c) = a − b + c.', en: 'Flip the sign of every term inside (+ to −, − to +): a − (b − c) = a − b + c.' }
          },
          {
            id: 'm6io-r3',
            front: { vi: 'Quy tắc dấu khi nhân hai số nguyên?', en: 'Sign rule for multiplying two integers?' },
            back: { vi: 'Cùng dấu ra dương (+); khác dấu ra âm (−); nhân với 0 luôn bằng 0.', en: 'Like signs give positive (+); unlike signs give negative (−); times 0 is 0.' }
          },
          {
            id: 'm6io-r4',
            front: { vi: 'Khi nào số nguyên a chia hết cho số nguyên b (b ≠ 0)?', en: 'When is integer a divisible by b (b ≠ 0)?' },
            back: { vi: 'Khi tồn tại số nguyên q sao cho a = b · q; viết là a ⋮ b và thương a : b = q.', en: 'When an integer q exists such that a = b · q; written a ⋮ b with quotient a : b = q.' }
          },
          {
            id: 'm6io-r5',
            front: { vi: 'Cách tìm tất cả các ước nguyên của một số nguyên a ≠ 0?', en: 'How to find all integer divisors of a ≠ 0?' },
            back: { vi: 'Tìm tất cả các ước dương của |a| rồi lấy thêm các số đối âm của chúng.', en: 'Find all positive divisors of |a| and include all their negative opposites.' }
          },
          {
            id: 'm6io-r6',
            front: { vi: 'Tích của nhiều số nguyên khác 0 khi nào dương, khi nào âm?', en: 'When is a product of nonzero integers positive vs negative?' },
            back: { vi: 'Số chẵn thừa số âm → tích dương; số lẻ thừa số âm → tích âm.', en: 'Even count of negative factors → positive; odd count → negative.' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
