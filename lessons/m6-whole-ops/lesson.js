/* Lesson: m6-whole-ops — Bốn phép tính với số tự nhiên (Toán 6 KNTT · Chương I Bài 4–5). */
(function (root) {
  'use strict';
  var T = root.KL.svg.t;
  var card = root.KL.svg.card;

  /* Hook figure (distinct from all why-chain figures): 45 students boarding 16-seat buses. */
  var picHook = card([
    '<rect x="18" y="16" width="110" height="88" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>',
    '<circle cx="42" cy="108" r="9" fill="#334155"/><circle cx="104" cy="108" r="9" fill="#334155"/>',
    T(73, 42, 'Xe 1', 'Bus 1', { size: 18, weight: 700, fill: '#1d4ed8' }),
    '<text x="73" y="90" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">16 / 16</text>',

    '<rect x="145" y="16" width="110" height="88" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>',
    '<circle cx="169" cy="108" r="9" fill="#334155"/><circle cx="231" cy="108" r="9" fill="#334155"/>',
    T(200, 42, 'Xe 2', 'Bus 2', { size: 18, weight: 700, fill: '#1d4ed8' }),
    '<text x="200" y="90" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">16 / 16</text>',

    '<rect x="272" y="16" width="110" height="88" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2" stroke-dasharray="6 4"/>',
    T(327, 42, 'Còn lại', 'Left', { size: 18, weight: 700, fill: '#b45309' }),
    '<text x="327" y="90" text-anchor="middle" font-size="18" font-weight="700" fill="#dc2626">13 HS</text>',

    '<rect x="18" y="130" width="364" height="40" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>',
    '<text x="200" y="156" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">45 = 16 × 2 + 13</text>',
    T(200, 198, 'Cần mấy xe để chở đủ 45 bạn?', 'How many buses for all 45?', { size: 18, weight: 700, fill: '#334155' })
  ].join(''), 234);

  /* Chain 1: Addition properties & subtraction condition in N. */
  var picAddSub = card([
    '<rect x="16" y="12" width="368" height="90" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>',
    T(200, 38, 'Phép cộng: giao hoán, kết hợp', 'Addition: comm. & associative', { size: 18, weight: 700, fill: '#1d4ed8' }),
    '<text x="200" y="88" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">a+b = b+a · (a+b)+c = a+(b+c)</text>',

    '<rect x="16" y="114" width="368" height="90" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>',
    T(200, 140, 'Phép trừ trong ℕ: cần a ≥ b', 'Subtraction in ℕ: needs a ≥ b', { size: 18, weight: 700, fill: '#92400e' }),
    '<text x="200" y="190" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">15 − 9 = 6 (✓) · 9 − 15 ∉ ℕ (✗)</text>'
  ].join(''), 218);

  /* Chain 2: Multiplication & distributive property via area rectangles. */
  var picMulProps = card([
    '<rect x="34" y="28" width="160" height="88" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>',
    '<rect x="194" y="28" width="120" height="88" fill="#d1fae5" stroke="#0f766e" stroke-width="2"/>',
    '<text x="18" y="78" text-anchor="middle" font-size="19" font-weight="700" fill="#0f172a">a</text>',
    '<text x="114" y="20" text-anchor="middle" font-size="19" font-weight="700" fill="#1d4ed8">b</text>',
    '<text x="254" y="20" text-anchor="middle" font-size="19" font-weight="700" fill="#0f766e">c</text>',
    '<text x="114" y="78" text-anchor="middle" font-size="19" font-weight="700" fill="#1e3a8a">a · b</text>',
    '<text x="254" y="78" text-anchor="middle" font-size="19" font-weight="700" fill="#065f46">a · c</text>',
    '<rect x="16" y="132" width="368" height="44" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>',
    '<text x="200" y="160" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">a · (b + c) = a · b + a · c</text>',
    T(200, 204, 'Phân phối giúp đặt thừa số chung', 'Distributive law factors terms', { size: 18, fill: '#334155' })
  ].join(''), 238);

  /* Chain 3: Exact division vs division with remainder (a = b*q + r, 0 <= r < b). */
  var picDivMod = card([
    '<rect x="18" y="14" width="364" height="48" rx="8" fill="#ecfdf5" stroke="#0f766e" stroke-width="1.8"/>',
    '<text x="200" y="45" text-anchor="middle" font-size="22" font-weight="700" fill="#065f46">a = b · q + r</text>',
    '<rect x="18" y="74" width="174" height="84" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>',
    T(105, 100, 'Chia hết: r = 0', 'Exact: r = 0', { size: 18, weight: 700, fill: '#1d4ed8' }),
    '<text x="105" y="146" text-anchor="middle" font-size="18" fill="#1e293b">24 = 6 · 4 + 0</text>',
    '<rect x="208" y="74" width="174" height="84" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>',
    T(295, 100, 'Có dư: 0 < r < b', 'Rem.: 0 < r < b', { size: 18, weight: 700, fill: '#92400e' }),
    '<text x="295" y="146" text-anchor="middle" font-size="18" fill="#1e293b">26 = 6 · 4 + 2</text>',
    T(200, 188, 'Bắt buộc: b ≠ 0 và 0 ≤ r < b', 'Required: b ≠ 0 and 0 ≤ r < b', { size: 18, weight: 700, fill: '#b91c1c' })
  ].join(''), 224);

  /* Chain 4: Smart grouping for mental math. */
  var picMental = card([
    '<rect x="18" y="16" width="174" height="64" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>',
    '<text x="105" y="44" text-anchor="middle" font-size="19" font-weight="700" fill="#1d4ed8">25 × 4 = 100</text>',
    '<text x="105" y="68" text-anchor="middle" font-size="18" fill="#334155">5 × 2 = 10</text>',

    '<rect x="208" y="16" width="174" height="64" rx="8" fill="#ecfdf5" stroke="#0f766e" stroke-width="1.6"/>',
    '<text x="295" y="44" text-anchor="middle" font-size="19" font-weight="700" fill="#0f766e">125 × 8 = 1 000</text>',
    '<text x="295" y="68" text-anchor="middle" font-size="18" fill="#334155">50 × 2 = 100</text>',

    '<rect x="18" y="96" width="364" height="50" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>',
    '<text x="200" y="128" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">25 × 17 × 4 = (25 × 4) × 17 = 1 700</text>',
    T(200, 178, 'Ghép cặp tròn trăm, nghìn để nhẩm', 'Pair 100 or 1 000 for mental math', { size: 18, fill: '#334155' })
  ].join(''), 214);

  /* Connect figure (m6wo-p6): Repeated addition (multiplication) vs repeated multiplication (powers, m6-powers). */
  var picConnect = card([
    '<rect x="18" y="14" width="174" height="118" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>',
    T(105, 40, 'Cộng lặp → Nhân', 'Repeat + → ×', { size: 18, weight: 700, fill: '#1d4ed8' }),
    '<text x="105" y="88" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">5 + 5 + 5</text>',
    '<text x="105" y="118" text-anchor="middle" font-size="20" font-weight="700" fill="#1d4ed8">= 5 × 3 = 15</text>',

    '<rect x="208" y="14" width="174" height="118" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>',
    T(295, 40, 'Nhân lặp → Luỹ thừa', 'Repeat × → Power', { size: 18, weight: 700, fill: '#92400e' }),
    '<text x="295" y="88" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">5 × 5 × 5</text>',
    '<text x="295" y="118" text-anchor="middle" font-size="20" font-weight="700" fill="#b45309">= 5³ = 125</text>',

    T(200, 162, 'Đừng nhầm 5³ với 5 × 3!', 'Do not confuse 5³ with 5 × 3!', { size: 18, weight: 700, fill: '#b91c1c' })
  ].join(''), 198);

  /* Summary diagram: 3 stacked boxes. */
  var picSummary = card([
    '<rect x="12" y="10" width="376" height="92" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>',
    T(200, 34, 'Cộng & trừ trong ℕ', 'Add & subtract in ℕ', { size: 18, weight: 700, fill: '#1d4ed8' }),
    T(200, 74, 'Cộng: giao hoán; trừ cần a ≥ b', 'Add: comm.; sub needs a ≥ b', { size: 18, fill: '#1e293b' }),

    '<rect x="12" y="112" width="376" height="92" rx="10" fill="#ecfdf5" stroke="#0f766e" stroke-width="1.6"/>',
    T(200, 136, 'Nhân & phân phối', 'Multiply & distributive', { size: 18, weight: 700, fill: '#0f766e' }),
    T(200, 176, 'a(b+c)=ab+ac; cặp 25×4, 125×8', 'a(b+c)=ab+ac; 25×4, 125×8', { size: 18, fill: '#1e293b' }),

    '<rect x="12" y="214" width="376" height="92" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>',
    T(200, 238, 'Chia hết & chia có dư', 'Exact & remainder div', { size: 18, weight: 700, fill: '#92400e' }),
    T(200, 278, 'a = b·q + r (b ≠ 0, 0 ≤ r < b)', 'a = b·q + r (b ≠ 0, 0 ≤ r < b)', { size: 18, fill: '#1e293b' })
  ].join(''), 318);

  root.KL.registerLesson({
    id: 'm6-whole-ops',
    version: 1,
    minutes: 30,
    summary: {
      vi: '45 học sinh đi xe 16 chỗ: phép chia ra thương 2, nhưng vì sao vẫn phải thuê tới 3 xe — và số dư luôn phải nhỏ hơn số chia?',
      en: '45 students ride 16-seat buses: division gives quotient 2, yet why do you need 3 buses — and why is remainder always less than divisor?'
    },
    terms: [
      { vi: 'tính chất giao hoán', en: 'commutative property' },
      { vi: 'tính chất kết hợp', en: 'associative property' },
      { vi: 'tính chất phân phối', en: 'distributive property' },
      { vi: 'phép chia có dư', en: 'division with remainder' },
      { vi: 'thương và số dư', en: 'quotient and remainder' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Phép nhân, phép chia số tự nhiên', en: 'Multiplying and dividing whole numbers' }, url: 'https://www.youtube.com/watch?v=WSrnBKeDed4' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Phép cộng, phép trừ số tự nhiên', en: 'Adding and subtracting whole numbers' }, url: 'https://www.youtube.com/watch?v=NUh2pcudjdQ' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Bài giảng phép nhân và phép chia', en: 'Lesson on multiplication and division' }, url: 'https://www.youtube.com/watch?v=RdHfwwmVKSU' },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Distributive property of multiplication explained', en: 'Distributive property of multiplication explained' },
        url: 'https://www.youtube.com/results?search_query=distributive+property+of+multiplication+visual+explained'
      },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Division with remainders word problems', en: 'Division with remainders word problems' },
        url: 'https://www.youtube.com/results?search_query=division+with+remainders+word+problems+math'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Lớp 6A có 45 học sinh đi tham quan bằng xe 16 chỗ ngồi. Ta tính 45 = 16 × 2 + 13 (thương 2, dư 13).',
          en: 'Class 6A has 45 students going on a trip in 16-seat buses. We compute 45 = 16 × 2 + 13 (quotient 2, remainder 13).'
        },
        prompt: {
          vi: 'Cần thuê ít nhất bao nhiêu xe 16 chỗ để chở hết cả 45 học sinh?',
          en: 'What is the minimum number of 16-seat buses needed for all 45 students?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: '45 học sinh xếp lên hai xe 16 chỗ đầy và còn dư 13 bạn',
            en: '45 students filling two 16-seat buses with 13 students left over'
          }
        },
        options: [
          { text: { vi: '2 xe vì thương của phép chia 45 cho 16 bằng 2', en: '2 buses because the quotient of 45 divided by 16 is 2' } },
          { text: { vi: '3 xe vì 13 bạn còn dư vẫn cần thêm 1 xe nữa', en: '3 buses because the remaining 13 students still need 1 more bus' } },
          { text: { vi: '4 xe vì làm tròn 45 lên 60 rồi chia cho 16', en: '4 buses by rounding 45 up to 60 and dividing by 16' } }
        ],
        answer: 1,
        reveal: {
          vi: 'Chính xác là 3 xe! Hai xe chỉ chở được 16 × 2 = 32 bạn; 13 bạn còn dư bắt buộc cần thêm 1 xe thứ ba. Phép chia có dư trong thực tế luôn phải nhìn kĩ số dư!',
          en: 'It is 3 buses! Two buses only hold 16 × 2 = 32 students; the 13 leftover students require a third bus. Real-life remainder problems always depend on how you handle the remainder!'
        }
      },

      explore: {
        intro: {
          vi: 'Kéo thanh trượt chọn tổng số đồ vật a và cỡ mỗi nhóm b để xem các nhóm đầy (thương q) và phần lẻ (số dư r).',
          en: 'Drag the sliders for total items a and group size b to see full groups (quotient q) and leftovers (remainder r).'
        },
        widget: 'm6-whole-ops/divmod-lab',
        tasks: [
          {
            id: 'exact',
            text: { vi: 'Chỉnh a và b sao cho phép chia hết (số dư r = 0, không còn chấm lẻ).', en: 'Adjust a and b to get exact division (remainder r = 0, no leftover dots).' },
            auto: true
          },
          {
            id: 'remainder',
            text: { vi: 'Chỉnh để xuất hiện phép chia có dư (r > 0) và kiểm tra công thức a = b · q + r.', en: 'Adjust to create a remainder (r > 0) and verify a = b · q + r.' },
            auto: true
          },
          {
            id: 'change-divisor',
            text: { vi: 'Thay đổi cỡ nhóm b và quan sát số dư r luôn thoả mãn 0 ≤ r < b.', en: 'Change group size b and observe that remainder r always satisfies 0 ≤ r < b.' },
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
                  vi: 'Phép cộng giao hoán, kết hợp. Trong ℕ, phép trừ a − b cần a ≥ b.',
                  en: 'Addition is commutative and associative. In ℕ, subtraction a − b requires a ≥ b.'
                },
                svg: picAddSub,
                alt: { vi: 'Tính chất phép cộng và điều kiện phép trừ trong tập hợp số tự nhiên', en: 'Addition properties and subtraction condition in natural numbers' }
              },
              {
                text: {
                  vi: 'Phép nhân có tính giao hoán, kết hợp và phân phối đối với phép cộng: a(b + c) = ab + ac.',
                  en: 'Multiplication is commutative, associative, and distributive over addition: a(b + c) = ab + ac.'
                },
                svg: picMulProps,
                alt: { vi: 'Minh hoạ tính chất phân phối a(b + c) = ab + ac bằng hình chữ nhật', en: 'Area diagram illustrating distributive law a(b + c) = ab + ac' }
              },
              {
                text: {
                  vi: 'Với b ≠ 0, viết duy nhất a = bq + r (0 ≤ r < b); r = 0 là chia hết.',
                  en: 'For b ≠ 0, uniquely a = bq + r (0 ≤ r < b). When r = 0, division is exact.'
                },
                svg: picDivMod,
                alt: { vi: 'So sánh phép chia hết r = 0 và phép chia có dư 0 < r < b', en: 'Comparing exact division r = 0 and remainder division 0 < r < b' }
              },
              {
                text: {
                  vi: 'Nhờ giao hoán, kết hợp và phân phối, ta ghép cặp tròn trăm (25 × 4, 125 × 8) để tính nhẩm nhanh.',
                  en: 'Using commutative, associative, and distributive laws, pair friendly factors (25 × 4, 125 × 8) to compute mentally.'
                },
                svg: picMental,
                alt: { vi: 'Các cặp số tròn trăm tròn nghìn giúp tính nhẩm nhanh', en: 'Friendly pairs 25 × 4 = 100 and 125 × 8 = 1 000 for mental math' }
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              vi: 'Ba lỗi cần tránh: (1) chia cho 0 (phép chia không xác định khi b = 0); (2) để số dư r ≥ b; (3) áp dụng giao hoán cho phép trừ hoặc phép chia.',
              en: 'Three traps to avoid: (1) dividing by 0 (undefined when b = 0); (2) leaving remainder r ≥ b; (3) swapping order in subtraction or division.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'm6wo-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Khi chia một số tự nhiên cho 7, số dư lớn nhất có thể nhận được là bao nhiêu?',
                en: 'When dividing a natural number by 7, what is the largest possible remainder?'
              },
              explain: {
                vi: 'Trong phép chia có dư cho b = 7, số dư r phải thoả mãn 0 ≤ r < 7, nên r ∈ {0; 1; 2; 3; 4; 5; 6}; lớn nhất là 6.',
                en: 'When dividing by b = 7, remainder r must satisfy 0 ≤ r < 7, so r ∈ {0; 1; 2; 3; 4; 5; 6}; the largest is 6.'
              },
              options: [
                {
                  text: { vi: '6', en: '6' },
                  correct: true,
                  feedback: { vi: 'Chính xác! Nếu số dư lên tới 7 thì ta đã gom thêm được 1 nhóm đầy nữa rồi.', en: 'Exact! A remainder of 7 would form one more complete group.' }
                },
                {
                  text: { vi: '7', en: '7' },
                  feedback: { vi: 'Số dư luôn phải nhỏ hơn hẳn số chia (r < 7); dư 7 nghĩa là chia hết.', en: 'The remainder must be strictly less than the divisor (r < 7).' }
                },
                {
                  text: { vi: '8', en: '8' },
                  feedback: { vi: '8 lớn hơn số chia 7 nên không bao giờ là số dư hợp lệ.', en: '8 exceeds the divisor 7, so it can never be a valid remainder.' }
                }
              ]
            }
          }
        ]
      },

      summary: {
        figure: {
          svg: picSummary,
          alt: { vi: 'Tóm tắt bốn phép tính với số tự nhiên và phép chia có dư', en: 'Summary of four operations and division with remainder' }
        },
        keyPoints: [
          {
            text: { vi: 'Cộng và nhân đều có tính chất giao hoán, kết hợp.', en: 'Both addition and multiplication are commutative and associative.' },
            svg: picAddSub,
            alt: { vi: 'Cộng và trừ trong N', en: 'Addition and subtraction in N' }
          },
          {
            text: { vi: 'Tính chất phân phối: a(b + c) = ab + ac giúp tính nhanh.', en: 'Distributive law a(b + c) = ab + ac speeds up calculations.' },
            svg: picMulProps,
            alt: { vi: 'Tính chất phân phối', en: 'Distributive property' }
          },
          {
            text: { vi: 'Chia có dư: a = bq + r, số dư nhỏ hơn b.', en: 'Division: a = bq + r, remainder less than b.' },
            svg: picDivMod,
            alt: { vi: 'Phép chia hết và có dư', en: 'Exact and remainder division' }
          },
          {
            text: { vi: 'Ghép 25×4 = 100, 125×8 = 1 000 để tính nhẩm.', en: 'Group 25 × 4 = 100 and 125 × 8 = 1 000 for mental math.' },
            svg: picMental,
            alt: { vi: 'Tính nhẩm nhanh', en: 'Mental math pairs' }
          }
        ],
        links: [
          {
            lesson: 'm6-sets',
            note: {
              vi: 'Tập hợp ℕ quy định điều kiện a ≥ b cho phép trừ và b ∈ ℕ* (tức b ≠ 0) cho phép chia.',
              en: 'Set ℕ sets the rules a ≥ b for subtraction and b ∈ ℕ* (b ≠ 0) for division.'
            }
          },
          {
            lesson: 'm6-powers',
            note: {
              vi: 'Phép nhân nhiều thừa số bằng nhau dẫn trực tiếp tới phép nâng lên luỹ thừa.',
              en: 'Multiplying repeated equal factors leads directly to powers.'
            }
          }
        ]
      },

      practice: {
        questions: [
          {
            id: 'm6wo-p1',
            type: 'mcq',
            kind: 'compute',
            prompt: {
              vi: 'Dùng tính chất phân phối của phép nhân đối với phép cộng để tính nhanh: 37 × 64 + 37 × 36.',
              en: 'Use the distributive property to compute quickly: 37 × 64 + 37 × 36.'
            },
            explain: {
              vi: 'Đặt thừa số chung 37: 37 × (64 + 36) = 37 × 100 = 3 700.',
              en: 'Factor out 37: 37 × (64 + 36) = 37 × 100 = 3 700.'
            },
            options: [
              {
                text: { vi: '3 700', en: '3 700' },
                correct: true,
                feedback: { vi: 'Chuẩn xác! 64 + 36 = 100 nên 37 × 100 = 3 700 trong một giây.', en: 'Spot on! 64 + 36 = 100, so 37 × 100 = 3 700 instantly.' }
              },
              {
                text: { vi: '3 370', en: '3 370' },
                feedback: { vi: 'Kiểm tra tổng trong ngoặc: 64 + 36 = 100, không phải 91.', en: 'Check the sum inside brackets: 64 + 36 = 100.' }
              },
              {
                text: { vi: '7 400', en: '7 400' },
                feedback: { vi: 'Em đã cộng hai lần thừa số 37 thành 74 rồi mới nhân 100!', en: 'You added the two 37s into 74 before multiplying by 100!' }
              }
            ]
          },
          {
            id: 'm6wo-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Khi chia 53 cho 6, Bình viết: 53 = 6 × 7 + 11 và kết luận thương là 7, số dư là 11. Bình sai ở đâu?',
              en: 'Dividing 53 by 6, Binh wrote 53 = 6 × 7 + 11 and concluded quotient 7, remainder 11. What is Binh’s error?'
            },
            explain: {
              vi: 'Tuy 6 × 7 + 11 = 53 nhưng số dư 11 lớn hơn số chia 6, vi phạm điều kiện 0 ≤ r < 6. Đúng là 53 = 6 × 8 + 5 (thương 8, dư 5).',
              en: 'Although 6 × 7 + 11 = 53, remainder 11 exceeds divisor 6, breaking 0 ≤ r < 6. Correct: 53 = 6 × 8 + 5 (quotient 8, remainder 5).'
            },
            options: [
              {
                text: { vi: 'Tính sai vì 6 × 7 + 11 không bằng 53', en: 'Arithmetic error: 6 × 7 + 11 ≠ 53' },
                feedback: { vi: '6 × 7 + 11 = 42 + 11 = 53 là đúng về mặt cộng nhân, nhưng chưa phải phép chia có dư chuẩn.', en: '6 × 7 + 11 = 53 is arithmetically true, yet it violates the remainder rule.' }
              },
              {
                text: { vi: 'Số dư 11 lớn hơn số chia 6; đúng phải là thương 8, dư 5', en: 'Remainder 11 exceeds divisor 6; correct is quotient 8, remainder 5' },
                correct: true,
                feedback: { vi: 'Bắt lỗi trúng phóc! Từ 11 còn tách thêm được 1 nhóm 6 nữa, nên thương là 8 và dư 5.', en: 'Great catch! Another group of 6 fits inside 11, giving quotient 8 and remainder 5.' }
              },
              {
                text: { vi: 'Số 53 chia hết cho 6 nên không có số dư', en: '53 is divisible by 6 with no remainder' },
                feedback: { vi: '6 × 8 = 48 và 6 × 9 = 54, nên 53 không chia hết cho 6.', en: '6 × 8 = 48 and 6 × 9 = 54, so 53 is not divisible by 6.' }
              }
            ]
          },
          {
            id: 'm6wo-p3',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Với hai số tự nhiên a, b ∈ ℕ, điều kiện để thực hiện được phép trừ a − b trong ℕ và phép chia a : b là gì?',
              en: 'For natural numbers a, b ∈ ℕ, what conditions allow a − b in ℕ and division a : b?'
            },
            explain: {
              vi: 'Trong ℕ, phép trừ a − b cần a ≥ b; phép chia a : b cần số chia khác 0 (b ≠ 0).',
              en: 'In ℕ, subtraction a − b requires a ≥ b; division a : b requires a nonzero divisor (b ≠ 0).'
            },
            options: [
              {
                text: { vi: 'Phép trừ cần a ≥ b; phép chia cần b ≠ 0', en: 'Subtraction needs a ≥ b; division needs b ≠ 0' },
                correct: true,
                feedback: { vi: 'Chính xác! Không bao giờ chia cho 0, và trong ℕ số bị trừ không được nhỏ hơn số trừ.', en: 'Correct! Never divide by 0, and in ℕ the minuend cannot be less than the subtrahend.' }
              },
              {
                text: { vi: 'Phép trừ cần a > b; phép chia cần a > b', en: 'Subtraction needs a > b; division needs a > b' },
                feedback: { vi: 'Trừ hai số bằng nhau vẫn được 0 (a = b), và 3 : 5 vẫn chia có dư được (thương 0, dư 3).', en: 'Subtracting equal numbers gives 0 (a = b), and 3 : 5 gives quotient 0, remainder 3.' }
              },
              {
                text: { vi: 'Cả hai phép tính đều thực hiện được với mọi a, b ∈ ℕ', en: 'Both operations work for all a, b ∈ ℕ' },
                feedback: { vi: 'Thử 3 − 5 (không nằm trong ℕ) và 5 : 0 (không xác định) sẽ thấy ngay giới hạn.', en: 'Try 3 − 5 (not in ℕ) and 5 : 0 (undefined) to see why conditions are needed.' }
              }
            ]
          },
          {
            id: 'm6wo-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Một số tự nhiên a chia cho 9 được thương q và dư 5 (a = 9 · q + 5). Nếu tăng a thêm 4 đơn vị rồi chia cho 9, kết quả thay đổi thế nào?',
              en: 'A natural number a divided by 9 gives quotient q and remainder 5 (a = 9 · q + 5). If a increases by 4 and is divided by 9, what happens?'
            },
            explain: {
              vi: 'a + 4 = 9 · q + 5 + 4 = 9 · q + 9 = 9 · (q + 1). Do đó phép chia mới trở thành chia hết với thương tăng 1 và số dư bằng 0.',
              en: 'a + 4 = 9 · q + 5 + 4 = 9 · (q + 1). The new division is exact: quotient rises by 1 and remainder becomes 0.'
            },
            options: [
              {
                text: { vi: 'Thương giữ nguyên q và số dư thành 9', en: 'Quotient stays q and remainder becomes 9' },
                feedback: { vi: 'Số dư không thể bằng số chia 9; 9 đơn vị dư ghép thành 1 nhóm đầy nữa!', en: 'Remainder cannot equal divisor 9; 9 leftover units form 1 more full group!' }
              },
              {
                text: { vi: 'Trở thành phép chia hết: thương tăng 1 (q + 1) và số dư bằng 0', en: 'Becomes exact: quotient increases by 1 (q + 1) and remainder is 0' },
                correct: true,
                feedback: { vi: 'Tư duy rất sắc! 5 + 4 = 9 gom đủ một nhóm chia 9 nên thương tăng thêm 1.', en: 'Sharp reasoning! 5 + 4 = 9 completes one more group of 9, raising quotient by 1.' }
              },
              {
                text: { vi: 'Thương tăng 4 (q + 4) và số dư vẫn là 5', en: 'Quotient increases by 4 (q + 4) and remainder stays 5' },
                feedback: { vi: 'Tăng số bị chia thêm 4 đơn vị chứ không phải tăng thêm 4 lần số chia 9.', en: 'We added 4 to the dividend, not 4 times the divisor 9.' }
              }
            ]
          },
          {
            id: 'm6wo-p5',
            type: 'mcq',
            kind: 'compute',
            prompt: {
              vi: 'Áp dụng tính chất giao hoán và kết hợp của phép nhân để tính nhanh: 25 × 17 × 4.',
              en: 'Use commutative and associative properties of multiplication to compute: 25 × 17 × 4.'
            },
            explain: {
              vi: '25 × 17 × 4 = (25 × 4) × 17 = 100 × 17 = 1 700.',
              en: '25 × 17 × 4 = (25 × 4) × 17 = 100 × 17 = 1 700.'
            },
            options: [
              {
                text: { vi: '1 700', en: '1 700' },
                correct: true,
                feedback: { vi: 'Rất nhanh! Ghép 25 × 4 = 100 rồi nhân 17 ra ngay 1 700.', en: 'Super fast! Pair 25 × 4 = 100 then multiply by 17 to get 1 700.' }
              },
              {
                text: { vi: '1 070', en: '1 070' },
                feedback: { vi: '17 × 100 phải thêm hai chữ số 0 vào cuối 17, tức 1 700.', en: '17 × 100 appends two zeros to 17, giving 1 700.' }
              },
              {
                text: { vi: '425', en: '425' },
                feedback: { vi: '425 mới là 25 × 17, em chưa nhân tiếp với 4.', en: '425 is only 25 × 17; you still need to multiply by 4.' }
              }
            ]
          },
          {
            id: 'm6wo-p6',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: picConnect,
              alt: { vi: 'So sánh phép cộng lặp 5 + 5 + 5 = 5 × 3 với phép nhân lặp 5 × 5 × 5 = 5 mũ 3', en: 'Comparing repeated addition 5 + 5 + 5 = 5 × 3 with repeated multiplication 5 × 5 × 5 = 5³' }
            },
            prompt: {
              vi: 'Nối với bài Luỹ thừa: so sánh hai biểu thức 5 + 5 + 5 và 5 × 5 × 5, khẳng định nào đúng?',
              en: 'Connecting to Powers: comparing 5 + 5 + 5 and 5 × 5 × 5, which statement is true?'
            },
            explain: {
              vi: 'Cộng 3 số hạng bằng 5 là phép nhân 5 × 3 = 15; còn nhân 3 thừa số bằng 5 là luỹ thừa 5³ = 125.',
              en: 'Adding three 5s is multiplication 5 × 3 = 15; multiplying three 5s is the power 5³ = 125.'
            },
            options: [
              {
                text: { vi: '5 + 5 + 5 = 5 × 3 = 15, còn 5 × 5 × 5 = 5³ = 125', en: '5 + 5 + 5 = 5 × 3 = 15, while 5 × 5 × 5 = 5³ = 125' },
                correct: true,
                feedback: { vi: 'Tuyệt vời! Phân biệt rõ cộng lặp (nhân) và nhân lặp (luỹ thừa) giúp tránh sai rất nhiều bài tập.', en: 'Excellent! Separating repeated addition (×) from repeated multiplication (power) prevents many errors.' }
              },
              {
                text: { vi: 'Cả hai đều bằng 5³ = 15 vì đều có ba số 5', en: 'Both equal 5³ = 15 because both have three 5s' },
                feedback: { vi: '5³ là 5 × 5 × 5 = 125, hoàn toàn khác 5 × 3 = 15.', en: '5³ is 5 × 5 × 5 = 125, totally different from 5 × 3 = 15.' }
              },
              {
                text: { vi: '5 × 5 × 5 = 5 × 3 = 15, còn 5 + 5 + 5 = 5³', en: '5 × 5 × 5 = 5 × 3 = 15, while 5 + 5 + 5 = 5³' },
                feedback: { vi: 'Em đã đảo ngược định nghĩa của phép nhân và phép nâng lên luỹ thừa.', en: 'You swapped the definitions of multiplication and exponentiation.' }
              }
            ]
          }
        ]
      },

      apply: {
        intro: {
          vi: 'Vận dụng phép chia có dư và tính chất phân phối vào đóng hàng và mua sắm thực tế.',
          en: 'Apply division with remainder and the distributive property to packing and shopping.'
        },
        questions: [
          {
            id: 'm6wo-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Một xưởng đóng 140 chai nước vào các thùng, mỗi thùng xếp đúng 12 chai. Hỏi đóng đầy được bao nhiêu thùng và còn dư mấy chai?',
              en: 'A workshop packs 140 bottles into boxes of 12 bottles each. How many full boxes are packed and how many bottles remain?'
            },
            explain: {
              vi: 'Thực hiện phép chia có dư: 140 = 12 × 11 + 8. Vậy đóng đầy được 11 thùng và còn dư 8 chai.',
              en: 'Perform division with remainder: 140 = 12 × 11 + 8. That gives 11 full boxes with 8 bottles left over.'
            },
            options: [
              {
                text: { vi: '11 thùng đầy, dư 8 chai', en: '11 full boxes, 8 bottles left' },
                correct: true,
                feedback: { vi: 'Chính xác! 12 × 11 = 132 chai, còn dư 140 − 132 = 8 chai.', en: 'Correct! 12 × 11 = 132 bottles, leaving 140 − 132 = 8 bottles.' }
              },
              {
                text: { vi: '10 thùng đầy, dư 20 chai', en: '10 full boxes, 20 bottles left' },
                feedback: { vi: '20 chai dư vẫn đóng đầy thêm được 1 thùng 12 chai nữa!', en: '20 leftover bottles can still fill 1 more box of 12!' }
              },
              {
                text: { vi: '12 thùng đầy, dư 4 chai', en: '12 full boxes, 4 bottles left' },
                feedback: { vi: '12 thùng đầy cần tới 12 × 12 = 144 chai, nhiều hơn 140 chai.', en: '12 full boxes need 12 × 12 = 144 bottles, more than 140.' }
              }
            ]
          },
          {
            id: 'm6wo-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Hiệu sách nhập 8 thùng vở kẻ ngang (25 quyển/thùng) và 8 thùng vở ô li (15 quyển/thùng). Tổng số quyển vở nhập về là bao nhiêu?',
              en: 'A bookstore receives 8 boxes of lined notebooks (25 each) and 8 boxes of grid notebooks (15 each). How many notebooks in total?'
            },
            explain: {
              vi: 'Dùng tính chất phân phối: 8 × 25 + 8 × 15 = 8 × (25 + 15) = 8 × 40 = 320 quyển vở.',
              en: 'By the distributive property: 8 × 25 + 8 × 15 = 8 × (25 + 15) = 8 × 40 = 320 notebooks.'
            },
            options: [
              {
                text: { vi: '280 quyển', en: '280 notebooks' },
                feedback: { vi: 'Kiểm tra lại phép cộng 25 + 15 = 40, rồi nhân 8 × 40 = 320.', en: 'Recheck 25 + 15 = 40, then 8 × 40 = 320.' }
              },
              {
                text: { vi: '320 quyển', en: '320 notebooks' },
                correct: true,
                feedback: { vi: 'Chuẩn không cần chỉnh! 8 × (25 + 15) = 8 × 40 = 320 quyển.', en: 'Spot on! 8 × (25 + 15) = 8 × 40 = 320 notebooks.' }
              },
              {
                text: { vi: '640 quyển', en: '640 notebooks' },
                feedback: { vi: '640 = 16 × 40 — em đã cộng hai số 8 lại trước khi nhân tổng 25 + 15.', en: '640 = 16 × 40 — you added the two 8s instead of factoring out 8.' }
              }
            ]
          },
          {
            id: 'm6wo-a3',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Em có 200 000 đồng để mua vở giá 12 000 đồng mỗi quyển. Em mua được nhiều nhất bao nhiêu quyển và còn thừa bao nhiêu tiền? Hãy viết rõ phép chia có dư.',
              en: 'You have 200 000 VND to buy notebooks costing 12 000 VND each. What is the maximum number of notebooks you can buy, and how much change remains? Show the remainder division.'
            },
            explain: {
              vi: 'Chia 200 000 cho 12 000 (hoặc 200 cho 12): 200 000 = 12 000 × 16 + 8 000. Mua được nhiều nhất 16 quyển, còn thừa 8 000 đồng.',
              en: 'Divide 200 000 by 12 000: 200 000 = 12 000 × 16 + 8 000. You can buy at most 16 notebooks with 8 000 VND left.'
            },
            model: {
              vi: 'Ta thực hiện phép chia có dư: 200 000 = 12 000 × 16 + 8 000 (vì 12 000 × 16 = 192 000 và 8 000 < 12 000). Vì 8 000 đồng không đủ mua thêm 1 quyển nên em mua được nhiều nhất 16 quyển vở và còn thừa 8 000 đồng.',
              en: 'Using division with remainder: 200 000 = 12 000 × 16 + 8 000 (since 12 000 × 16 = 192 000 and 8 000 < 12 000). Because 8 000 VND is not enough for another notebook, you can buy at most 16 notebooks and have 8 000 VND left.'
            },
            points: [
              { vi: 'Viết đúng phép chia có dư 200 000 = 12 000 × 16 + 8 000.', en: 'Write the exact remainder division 200 000 = 12 000 × 16 + 8 000.' },
              { vi: 'Kết luận mua được nhiều nhất 16 quyển (không làm tròn lên).', en: 'Conclude at most 16 notebooks (do not round up).' },
              { vi: 'Nêu đúng số tiền thừa là 8 000 đồng (nhỏ hơn giá 1 quyển).', en: 'State the leftover change of 8 000 VND (less than one notebook).' }
            ]
          }
        ]
      },

      review: {
        cards: [
          {
            id: 'm6wo-r1',
            front: { vi: 'Các tính chất của phép cộng số tự nhiên?', en: 'Properties of natural number addition?' },
            back: { vi: 'Giao hoán (a + b = b + a), kết hợp ((a + b) + c = a + (b + c)), và cộng với 0 (a + 0 = a).', en: 'Commutative (a + b = b + a), associative ((a + b) + c = a + (b + c)), and adding 0 (a + 0 = a).' }
          },
          {
            id: 'm6wo-r2',
            front: { vi: 'Khi nào phép trừ a − b thực hiện được trong ℕ?', en: 'When is a − b possible in ℕ?' },
            back: { vi: 'Khi số bị trừ lớn hơn hoặc bằng số trừ: a ≥ b.', en: 'When the minuend is greater than or equal to the subtrahend: a ≥ b.' }
          },
          {
            id: 'm6wo-r3',
            front: { vi: 'Tính chất phân phối của phép nhân với phép cộng?', en: 'Distributive property of multiplication over addition?' },
            back: { vi: 'a · (b + c) = a · b + a · c (và tương tự với phép trừ: a · (b − c) = a · b − a · c).', en: 'a · (b + c) = a · b + a · c (and over subtraction: a · (b − c) = a · b − a · c).' }
          },
          {
            id: 'm6wo-r4',
            front: { vi: 'Công thức và điều kiện của phép chia có dư?', en: 'Formula and condition of division with remainder?' },
            back: { vi: 'a = b · q + r với b ≠ 0 và 0 ≤ r < b (a: số bị chia, b: số chia, q: thương, r: số dư).', en: 'a = b · q + r with b ≠ 0 and 0 ≤ r < b (dividend a, divisor b, quotient q, remainder r).' }
          },
          {
            id: 'm6wo-r5',
            front: { vi: 'Hai cặp tích tròn trăm, tròn nghìn hay dùng để tính nhẩm?', en: 'Two friendly products used for fast mental math?' },
            back: { vi: '25 × 4 = 100 và 125 × 8 = 1 000.', en: '25 × 4 = 100 and 125 × 8 = 1 000.' }
          },
          {
            id: 'm6wo-r6',
            front: { vi: 'Trong bài toán thực tế, khi nào lấy thương q, khi nào lấy q + 1?', en: 'In word problems, when do you take q vs q + 1?' },
            back: { vi: 'Hỏi số hộp đầy / số đồ mua được tối đa → lấy q; hỏi số xe / số hộp tối thiểu để chứa hết (khi r > 0) → lấy q + 1.', en: 'Full boxes / max items bought → take q; minimum buses / boxes to fit everyone (when r > 0) → take q + 1.' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
