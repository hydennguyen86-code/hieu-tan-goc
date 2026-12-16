/* Lesson: m6-sets — Tập hợp và số tự nhiên (Toán 6 KNTT · Chương I Bài 1–3). */
(function (root) {
  'use strict';
  var T = root.KL.svg.t;
  var card = root.KL.svg.card;

  /* Hook figure (distinct from all why-chain figures): same digit set {0; 2; 5} forming 205 vs 502. */
  var picHook = card([
    '<rect x="20" y="10" width="360" height="58" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>',
    T(200, 34, 'Cùng tập thẻ: {0; 2; 5}', 'Same digit set: {0; 2; 5}', { size: 18, weight: 700, fill: '#92400e' }),

    '<rect x="22" y="76" width="164" height="92" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>',
    '<rect x="34" y="88" width="40" height="46" rx="6" fill="#ffffff" stroke="#3b82f6"/>',
    '<rect x="84" y="88" width="40" height="46" rx="6" fill="#ffffff" stroke="#3b82f6"/>',
    '<rect x="134" y="88" width="40" height="46" rx="6" fill="#ffffff" stroke="#3b82f6"/>',
    '<text x="54" y="119" text-anchor="middle" font-size="22" font-weight="700" fill="#1d4ed8">2</text>',
    '<text x="104" y="119" text-anchor="middle" font-size="22" font-weight="700" fill="#64748b">0</text>',
    '<text x="154" y="119" text-anchor="middle" font-size="22" font-weight="700" fill="#0f766e">5</text>',
    '<text x="104" y="158" text-anchor="middle" font-size="18" font-weight="700" fill="#1e3a8a">205</text>',

    '<rect x="214" y="76" width="164" height="92" rx="10" fill="#ecfdf5" stroke="#0f766e" stroke-width="1.8"/>',
    '<rect x="226" y="88" width="40" height="46" rx="6" fill="#ffffff" stroke="#10b981"/>',
    '<rect x="276" y="88" width="40" height="46" rx="6" fill="#ffffff" stroke="#10b981"/>',
    '<rect x="326" y="88" width="40" height="46" rx="6" fill="#ffffff" stroke="#10b981"/>',
    '<text x="246" y="119" text-anchor="middle" font-size="22" font-weight="700" fill="#0f766e">5</text>',
    '<text x="296" y="119" text-anchor="middle" font-size="22" font-weight="700" fill="#64748b">0</text>',
    '<text x="346" y="119" text-anchor="middle" font-size="22" font-weight="700" fill="#1d4ed8">2</text>',
    '<text x="296" y="158" text-anchor="middle" font-size="18" font-weight="700" fill="#065f46">502</text>',

    T(200, 198, 'Vì sao đổi vị trí lại hơn 297 đơn vị?', 'Why does swapping add 297?', { size: 18, weight: 700, fill: '#334155' })
  ].join(''), 234);

  /* Chain 1: Set notation, ∈ / ∉, two ways to describe a set. */
  var picSets = card([
    '<ellipse cx="145" cy="84" rx="112" ry="58" fill="#eff6ff" stroke="#2563eb" stroke-width="2.2"/>',
    '<text x="48" y="42" font-size="19" font-weight="700" fill="#1d4ed8">P</text>',
    '<text x="92" y="76" font-size="20" font-weight="700" fill="#0f172a">0   1   2</text>',
    '<text x="92" y="108" font-size="20" font-weight="700" fill="#0f172a">3   4   5</text>',
    '<circle cx="326" cy="84" r="24" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>',
    '<text x="326" y="91" text-anchor="middle" font-size="20" font-weight="700" fill="#991b1b">7</text>',
    '<text x="286" y="44" font-size="18" font-weight="700" fill="#15803d">3 ∈ P</text>',
    '<text x="286" y="138" font-size="18" font-weight="700" fill="#dc2626">7 ∉ P</text>',
    '<rect x="16" y="156" width="368" height="36" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>',
    '<text x="200" y="180" text-anchor="middle" font-size="18" font-weight="700" fill="#1e293b">P = {0; 1; 2; 3; 4; 5} = {n ∈ ℕ | n &lt; 6}</text>',
    T(200, 218, 'Liệt kê phần tử hoặc nêu dấu hiệu', 'List elements or state a rule', { size: 18, fill: '#334155' })
  ].join(''), 252);

  /* Chain 2: Decimal place-value table for 4 508. */
  var picPlaceValue = card([
    '<rect x="16" y="16" width="368" height="114" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5"/>',
    '<line x1="108" y1="16" x2="108" y2="130" stroke="#cbd5e1" stroke-width="1.4"/>',
    '<line x1="200" y1="16" x2="200" y2="130" stroke="#cbd5e1" stroke-width="1.4"/>',
    '<line x1="292" y1="16" x2="292" y2="130" stroke="#cbd5e1" stroke-width="1.4"/>',
    '<line x1="16" y1="54" x2="384" y2="54" stroke="#cbd5e1" stroke-width="1.4"/>',
    '<line x1="16" y1="92" x2="384" y2="92" stroke="#cbd5e1" stroke-width="1.4"/>',
    T(62, 40, 'Nghìn', '1 000s', { size: 18, weight: 700, fill: '#1d4ed8' }),
    T(154, 40, 'Trăm', '100s', { size: 18, weight: 700, fill: '#0f766e' }),
    T(246, 40, 'Chục', '10s', { size: 18, weight: 700, fill: '#64748b' }),
    T(338, 40, 'Đơn vị', '1s', { size: 18, weight: 700, fill: '#b45309' }),
    '<text x="62" y="80" text-anchor="middle" font-size="22" font-weight="700" fill="#1d4ed8">4</text>',
    '<text x="154" y="80" text-anchor="middle" font-size="22" font-weight="700" fill="#0f766e">5</text>',
    '<text x="246" y="80" text-anchor="middle" font-size="22" font-weight="700" fill="#64748b">0</text>',
    '<text x="338" y="80" text-anchor="middle" font-size="22" font-weight="700" fill="#b45309">8</text>',
    '<text x="62" y="118" text-anchor="middle" font-size="18" font-weight="700" fill="#1e3a8a">4 000</text>',
    '<text x="154" y="118" text-anchor="middle" font-size="18" font-weight="700" fill="#065f46">500</text>',
    '<text x="246" y="118" text-anchor="middle" font-size="18" font-weight="700" fill="#475569">0</text>',
    '<text x="338" y="118" text-anchor="middle" font-size="18" font-weight="700" fill="#92400e">8</text>',
    '<text x="200" y="162" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">4 508 = 4×1 000 + 5×100 + 0×10 + 8</text>',
    T(200, 194, 'Mỗi hàng gấp 10 lần hàng bên phải', 'Each place is 10 times the right', { size: 18, fill: '#334155' })
  ].join(''), 230);

  /* Chain 3: Roman numerals 1 to 30. */
  var picRoman = card([
    '<rect x="18" y="16" width="108" height="60" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>',
    '<text x="72" y="42" text-anchor="middle" font-size="20" font-weight="700" fill="#1d4ed8">I = 1</text>',
    '<text x="72" y="66" text-anchor="middle" font-size="18" fill="#334155">IV = 4</text>',

    '<rect x="146" y="16" width="108" height="60" rx="8" fill="#ecfdf5" stroke="#0f766e" stroke-width="1.6"/>',
    '<text x="200" y="42" text-anchor="middle" font-size="20" font-weight="700" fill="#0f766e">V = 5</text>',
    '<text x="200" y="66" text-anchor="middle" font-size="18" fill="#334155">IX = 9</text>',

    '<rect x="274" y="16" width="108" height="60" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>',
    '<text x="328" y="42" text-anchor="middle" font-size="20" font-weight="700" fill="#92400e">X = 10</text>',
    '<text x="328" y="66" text-anchor="middle" font-size="18" fill="#334155">XXX = 30</text>',

    '<rect x="18" y="92" width="364" height="44" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>',
    '<text x="200" y="120" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">XIV = 10 + 4 = 14  ·  XIX = 10 + 9 = 19</text>',
    T(200, 166, ['Không có số 0; viết IV thay IIII'], 'No zero; write IV instead of IIII', { size: 18, weight: 700, fill: '#b91c1c' })
  ].join(''), 208);

  /* Chain 4: Number ray N and N*. */
  var picNumberLine = card([
    '<line x1="28" y1="78" x2="368" y2="78" stroke="#1e293b" stroke-width="2.6"/>',
    '<polygon points="368,72 382,78 368,84" fill="#1e293b"/>',
    '<circle cx="48" cy="78" r="5" fill="#dc2626"/>',
    '<circle cx="100" cy="78" r="4.5" fill="#1d4ed8"/>',
    '<circle cx="152" cy="78" r="4.5" fill="#1d4ed8"/>',
    '<circle cx="204" cy="78" r="4.5" fill="#1d4ed8"/>',
    '<circle cx="256" cy="78" r="4.5" fill="#1d4ed8"/>',
    '<circle cx="308" cy="78" r="4.5" fill="#1d4ed8"/>',
    '<text x="48" y="106" text-anchor="middle" font-size="18" font-weight="700" fill="#dc2626">0</text>',
    '<text x="100" y="106" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">1</text>',
    '<text x="152" y="106" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">2</text>',
    '<text x="204" y="106" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">3</text>',
    '<text x="256" y="106" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">4</text>',
    '<text x="308" y="106" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">5</text>',
    '<text x="48" y="54" text-anchor="middle" font-size="18" font-weight="700" fill="#dc2626">O</text>',
    '<path d="M 100 50 Q 204 28 308 50" fill="none" stroke="#0f766e" stroke-width="2" stroke-dasharray="5 3"/>',
    T(204, 34, '2 < 5 (trái → nhỏ hơn)', '2 < 5 (left = smaller)', { size: 18, weight: 700, fill: '#0f766e' }),
    '<text x="200" y="144" text-anchor="middle" font-size="18" font-weight="700" fill="#1e3a8a">ℕ = {0; 1; 2; ...}  ·  ℕ* = {1; 2; 3; ...}</text>',
    T(200, 178, '0 thuộc ℕ nhưng 0 không thuộc ℕ*', '0 is in ℕ but not in ℕ*', { size: 18, fill: '#334155' })
  ].join(''), 214);

  /* Connect figure (m6st-p6): Linking decimal place value with powers of 10 (m6-powers). */
  var picConnect = card([
    '<rect x="18" y="16" width="364" height="50" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>',
    '<text x="200" y="48" text-anchor="middle" font-size="20" font-weight="700" fill="#1d4ed8">5 307</text>',
    '<rect x="18" y="82" width="112" height="62" rx="8" fill="#ecfdf5" stroke="#0f766e" stroke-width="1.5"/>',
    '<text x="74" y="108" text-anchor="middle" font-size="18" font-weight="700" fill="#065f46">5 × 1 000</text>',
    '<text x="74" y="132" text-anchor="middle" font-size="18" font-weight="700" fill="#0f766e">5 × 10³</text>',
    '<rect x="144" y="82" width="112" height="62" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>',
    '<text x="200" y="108" text-anchor="middle" font-size="18" font-weight="700" fill="#92400e">3 × 100</text>',
    '<text x="200" y="132" text-anchor="middle" font-size="18" font-weight="700" fill="#b45309">3 × 10²</text>',
    '<rect x="270" y="82" width="112" height="62" rx="8" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5"/>',
    '<text x="326" y="108" text-anchor="middle" font-size="18" font-weight="700" fill="#334155">0×10 + 7</text>',
    '<text x="326" y="132" text-anchor="middle" font-size="18" font-weight="700" fill="#475569">+ 7</text>',
    T(200, 178, 'Mỗi hàng là một luỹ thừa của 10', 'Each place is a power of 10', { size: 18, weight: 700, fill: '#1e3a8a' })
  ].join(''), 214);

  /* Summary diagram: 3 stacked boxes. */
  var picSummary = card([
    '<rect x="12" y="10" width="376" height="86" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>',
    T(200, 34, 'Tập hợp: { ... }, ∈ và ∉', 'Sets: { ... }, ∈ and ∉', { size: 18, weight: 700, fill: '#1d4ed8' }),
    T(200, 72, 'Liệt kê 1 lần hoặc nêu tính chất', 'List once or state a rule', { size: 18, fill: '#1e293b' }),

    '<rect x="12" y="106" width="376" height="86" rx="10" fill="#ecfdf5" stroke="#0f766e" stroke-width="1.6"/>',
    T(200, 130, 'Hệ thập phân và số La Mã (1–30)', 'Decimal places & Roman (1–30)', { size: 18, weight: 700, fill: '#0f766e' }),
    T(200, 168, '10 hàng dưới = 1 hàng trên', '10 in one place = 1 in next', { size: 18, fill: '#1e293b' }),

    '<rect x="12" y="202" width="376" height="86" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>',
    T(200, 226, 'Thứ tự trên tia số: ℕ và ℕ*', 'Order on ray: ℕ and ℕ*', { size: 18, weight: 700, fill: '#92400e' }),
    T(200, 264, 'a < b nằm trái; 0 ∈ ℕ, 0 ∉ ℕ*', 'a < b left; 0 ∈ ℕ, 0 ∉ ℕ*', { size: 18, fill: '#1e293b' })
  ].join(''), 300);

  root.KL.registerLesson({
    id: 'm6-sets',
    version: 1,
    minutes: 30,
    summary: {
      vi: 'Cùng ba chữ số 0, 2, 5: vì sao trong tập hợp {0; 2; 5} thứ tự không quan trọng, còn khi viết số 205 và 502 lại khác hẳn nhau?',
      en: 'Same digits 0, 2, 5: why does order not matter in set {0; 2; 5}, yet 205 and 502 have totally different values?'
    },
    terms: [
      { vi: 'tập hợp', en: 'set' },
      { vi: 'phần tử', en: 'element' },
      { vi: 'tập hợp số tự nhiên (ℕ, ℕ*)', en: 'natural numbers (ℕ, ℕ*)' },
      { vi: 'hệ thập phân', en: 'decimal system' },
      { vi: 'số La Mã', en: 'Roman numerals' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Tập hợp và phần tử', en: 'Sets and elements' }, url: 'https://www.youtube.com/watch?v=vWh41JLvOTM' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Cách ghi số tự nhiên', en: 'Writing natural numbers' }, url: 'https://www.youtube.com/watch?v=_H9gdHRcu2I' },
      { kind: 'video', lang: 'vi', source: 'THẦY LIÊM', verified: '2026-12-17', title: { vi: 'Thứ tự trong tập số tự nhiên', en: 'Order of natural numbers' }, url: 'https://www.youtube.com/watch?v=ZOcFMRZ20D8' },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Introduction to sets and elements math', en: 'Introduction to sets and elements math' },
        url: 'https://www.youtube.com/results?search_query=introduction+to+sets+and+elements+middle+school+math'
      },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Place value and Roman numerals explained', en: 'Place value and Roman numerals explained' },
        url: 'https://www.youtube.com/results?search_query=decimal+place+value+and+Roman+numerals+explained'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Từ cùng một tập hợp ba thẻ chữ số {0; 2; 5}, Minh xếp thành số 205, còn Nam đổi chỗ hai thẻ để xếp thành số 502.',
          en: 'From the same set of three digit cards {0; 2; 5}, Minh forms 205 while Nam swaps two cards to form 502.'
        },
        prompt: {
          vi: 'Cùng gồm đúng ba chữ số 0, 2, 5, vì sao 502 lại lớn hơn 205 tới 297 đơn vị?',
          en: 'Using the exact same digits 0, 2, 5, why is 502 larger than 205 by 297?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'So sánh hai số 205 và 502 tạo từ cùng tập thẻ chữ số {0; 2; 5}',
            en: 'Comparing 205 and 502 formed from the same digit card set {0; 2; 5}'
          }
        },
        options: [
          { text: { vi: 'Vì trong hệ thập phân, mỗi vị trí (hàng) quyết định giá trị gấp 10 lần hàng bên phải', en: 'Because in the decimal system, each place gives 10 times the value of the place to its right' } },
          { text: { vi: 'Vì số 502 có nhiều chữ số hơn số 205 nên giá trị lớn hơn', en: 'Because 502 has more digits than 205, making its value larger' } },
          { text: { vi: 'Vì tập hợp {5; 0; 2} có tổng các phần tử lớn hơn tập hợp {2; 0; 5}', en: 'Because set {5; 0; 2} has a larger sum of elements than set {2; 0; 5}' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Đúng rồi! Trong tập hợp, thứ tự viết không đổi bản chất ({2; 0; 5} = {5; 0; 2}). Nhưng trong hệ thập phân, chữ số 5 ở hàng trăm có giá trị 500, còn ở hàng đơn vị chỉ là 5!',
          en: 'Exactly! In a set, order does not matter ({2; 0; 5} = {5; 0; 2}). In the decimal system, digit 5 in the hundreds place is worth 500, not 5!'
        }
      },

      explore: {
        intro: {
          vi: 'Chạm vào từng cột hàng để đọc giá trị của chữ số trong hệ thập phân, đổi thử chữ số, rồi chuyển sang thẻ Số La Mã để xem cách viết từ 1 đến 30.',
          en: 'Click each place column to inspect its decimal value, adjust digits, then switch to Roman Numerals to explore 1 to 30.'
        },
        widget: 'm6-sets/place-value',
        tasks: [
          {
            id: 'inspect',
            text: { vi: 'Chạm vào một cột hàng bất kì (ví dụ hàng trăm hoặc hàng nghìn) để xem giá trị chữ số.', en: 'Click any place column (such as hundreds or thousands) to inspect its digit value.' },
            auto: true
          },
          {
            id: 'change-digit',
            text: { vi: 'Tăng hoặc giảm một chữ số để thấy tổng phân tích tự cập nhật theo từng hàng.', en: 'Increase or decrease a digit to watch the expanded sum update by place.' },
            auto: true
          },
          {
            id: 'roman',
            text: { vi: 'Mở mục Số La Mã và kéo đến số 14 (XIV) hoặc 19 (XIX) để thấy quy tắc cụm IV, IX.', en: 'Open Roman Numerals and slide to 14 (XIV) or 19 (XIX) to see the IV, IX rule.' },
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
                  vi: 'Tập hợp viết bằng chữ in hoa, phần tử trong {…} cách bằng dấu chấm phẩy; dùng ∈, ∉.',
                  en: 'Sets use capital letters with elements inside {…} separated by semicolons; use ∈ and ∉.'
                },
                svg: picSets,
                alt: { vi: 'Minh hoạ tập hợp P = {0; 1; 2; 3; 4; 5} với 3 thuộc P và 7 không thuộc P', en: 'Set P = {0; 1; 2; 3; 4; 5} showing 3 ∈ P and 7 ∉ P' }
              },
              {
                text: {
                  vi: 'Trong hệ thập phân, cứ 10 đơn vị ở một hàng bằng 1 đơn vị ở hàng liền trước bên trái.',
                  en: 'In the decimal system, 10 units in one place equal 1 unit in the place immediately to its left.'
                },
                svg: picPlaceValue,
                alt: { vi: 'Bảng giá trị hàng của số 4 508 trong hệ thập phân', en: 'Decimal place-value table for 4 508' }
              },
              {
                text: {
                  vi: 'Số La Mã 1–30 ghép từ I, V, X cùng IV, IX; không có số 0.',
                  en: 'Roman numerals 1 to 30 combine I (1), V (5), X (10) plus IV (4), IX (9); there is no zero.'
                },
                svg: picRoman,
                alt: { vi: 'Các kí hiệu số La Mã I, V, X, IV, IX và ví dụ XIV, XIX', en: 'Roman numeral symbols I, V, X, IV, IX and examples XIV, XIX' }
              },
              {
                text: {
                  vi: 'Trên tia số gốc O, số nhỏ hơn nằm bên trái. Tập ℕ gồm cả 0, còn ℕ* bỏ 0.',
                  en: 'On ray O, smaller numbers lie left. ℕ includes 0, while ℕ* excludes 0.'
                },
                svg: picNumberLine,
                alt: { vi: 'Tia số tự nhiên gốc O minh hoạ thứ tự và sự khác nhau giữa N và N sao', en: 'Natural number ray from O showing order and difference between ℕ and ℕ*' }
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              vi: 'Ba lỗi hay gặp: (1) viết lặp phần tử trong tập hợp; (2) nhầm 0 ∈ ℕ* (sai, 0 chỉ thuộc ℕ); (3) viết bốn chữ I liền nhau như IIII thay vì IV.',
              en: 'Three common traps: (1) repeating an element in a set; (2) thinking 0 ∈ ℕ* (false, 0 is only in ℕ); (3) writing four I’s like IIII instead of IV.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'm6st-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Khẳng định nào sau đây là đúng về số 0 trong hai tập hợp ℕ và ℕ*?',
                en: 'Which statement is true about 0 in the sets ℕ and ℕ*?'
              },
              explain: {
                vi: 'Tập hợp số tự nhiên ℕ = {0; 1; 2; ...} có số 0, còn tập hợp số tự nhiên khác 0 là ℕ* = {1; 2; 3; ...} không có số 0.',
                en: 'The natural numbers ℕ = {0; 1; 2; ...} include 0, whereas nonzero natural numbers ℕ* = {1; 2; 3; ...} exclude 0.'
              },
              options: [
                {
                  text: { vi: '0 ∈ ℕ và 0 ∈ ℕ*', en: '0 ∈ ℕ and 0 ∈ ℕ*' },
                  feedback: { vi: 'Kí hiệu dấu sao ở ℕ* dùng để loại số 0 ra khỏi tập hợp số tự nhiên.', en: 'The asterisk in ℕ* specifically excludes 0 from the natural numbers.' }
                },
                {
                  text: { vi: '0 ∈ ℕ nhưng 0 ∉ ℕ*', en: '0 ∈ ℕ but 0 ∉ ℕ*' },
                  correct: true,
                  feedback: { vi: 'Chuẩn xác! Số 0 là số tự nhiên nhỏ nhất nên 0 ∈ ℕ, còn ℕ* bắt đầu từ 1.', en: 'Exact! 0 is the smallest natural number so 0 ∈ ℕ, while ℕ* starts at 1.' }
                },
                {
                  text: { vi: '0 ∉ ℕ và 0 ∉ ℕ*', en: '0 ∉ ℕ and 0 ∉ ℕ*' },
                  feedback: { vi: 'Trong Toán 6 Kết nối tri thức, 0 là phần tử đầu tiên của tập hợp ℕ.', en: 'In this curriculum, 0 is the first element of ℕ.' }
                }
              ]
            }
          }
        ]
      },

      summary: {
        figure: {
          svg: picSummary,
          alt: { vi: 'Tóm tắt tập hợp, hệ thập phân, số La Mã và thứ tự số tự nhiên', en: 'Summary of sets, decimal places, Roman numerals, and order' }
        },
        keyPoints: [
          {
            text: { vi: 'Mỗi phần tử chỉ liệt kê một lần; dùng ∈ và ∉.', en: 'List each set element once; use ∈ and ∉.' },
            svg: picSets,
            alt: { vi: 'Kí hiệu tập hợp', en: 'Set notation' }
          },
          {
            text: { vi: 'Giá trị mỗi chữ số phụ thuộc hàng của nó trong hệ thập phân.', en: 'Each digit’s value depends on its decimal place.' },
            svg: picPlaceValue,
            alt: { vi: 'Hệ thập phân', en: 'Decimal place value' }
          },
          {
            text: { vi: 'Số La Mã 1–30 dùng I, V, X, IV, IX và không có 0.', en: 'Roman numerals 1–30 use I, V, X, IV, IX with no zero.' },
            svg: picRoman,
            alt: { vi: 'Số La Mã', en: 'Roman numerals' }
          },
          {
            text: { vi: 'Số nhỏ hơn nằm bên trái; 0 ∈ ℕ, 0 ∉ ℕ*.', en: 'Smaller numbers lie left; 0 ∈ ℕ, 0 ∉ ℕ*.' },
            svg: picNumberLine,
            alt: { vi: 'Tia số tự nhiên', en: 'Natural number ray' }
          }
        ],
        links: [
          {
            lesson: 'm6-powers',
            note: {
              vi: 'Giá trị các hàng 10, 100, 1 000 trong hệ thập phân chính là các luỹ thừa của 10 (10¹, 10², 10³).',
              en: 'Decimal place values 10, 100, 1 000 are powers of 10 (10¹, 10², 10³).'
            }
          }
        ]
      },

      practice: {
        questions: [
          {
            id: 'm6st-p1',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Cho tập hợp A = {x ∈ ℕ | 3 < x ≤ 7}. Cách viết tập hợp A bằng cách liệt kê phần tử nào sau đây là đúng?',
              en: 'Given set A = {x ∈ ℕ | 3 < x ≤ 7}, which listing of elements is correct?'
            },
            explain: {
              vi: 'Vì 3 < x nên không lấy số 3; vì x ≤ 7 nên lấy cả số 7. Vậy A = {4; 5; 6; 7}.',
              en: 'Because 3 < x, exclude 3; because x ≤ 7, include 7. Thus A = {4; 5; 6; 7}.'
            },
            options: [
              {
                text: { vi: 'A = {3; 4; 5; 6; 7}', en: 'A = {3; 4; 5; 6; 7}' },
                feedback: { vi: 'Dấu < chặt ở 3 < x nghĩa là x phải lớn hơn hẳn 3, không lấy 3.', en: 'The strict < in 3 < x excludes 3.' }
              },
              {
                text: { vi: 'A = {4; 5; 6; 7}', en: 'A = {4; 5; 6; 7}' },
                correct: true,
                feedback: { vi: 'Rất chính xác! Không lấy 3 nhưng lấy 7 nhờ dấu ≤.', en: 'Very accurate! Exclude 3 and include 7 because of ≤.' }
              },
              {
                text: { vi: 'A = {4; 5; 6}', en: 'A = {4; 5; 6}' },
                feedback: { vi: 'Dấu ≤ (nhỏ hơn hoặc bằng) ở x ≤ 7 cho phép lấy cả số 7.', en: 'The ≤ symbol in x ≤ 7 includes 7.' }
              }
            ]
          },
          {
            id: 'm6st-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Lan viết số 24 bằng số La Mã là XXIIII vì nghĩ 24 = 10 + 10 + 1 + 1 + 1 + 1. Lan đã vi phạm quy tắc nào?',
              en: 'Lan wrote 24 in Roman numerals as XXIIII, thinking 24 = 10 + 10 + 1 + 1 + 1 + 1. Which rule did Lan break?'
            },
            explain: {
              vi: 'Trong hệ số La Mã, không viết bốn chữ I liền nhau; số 4 được viết là cụm IV nên 24 viết đúng là XXIV.',
              en: 'In Roman numerals, four I’s are never written in a row; 4 is written as IV, so 24 is XXIV.'
            },
            options: [
              {
                text: { vi: 'Không được viết chữ X hai lần liền nhau', en: 'X cannot be written twice in a row' },
                feedback: { vi: 'Chữ X được phép lặp tối đa ba lần (X = 10, XX = 20, XXX = 30).', en: 'X can repeat up to three times (X = 10, XX = 20, XXX = 30).' }
              },
              {
                text: { vi: 'Không viết IIII cho số 4 mà phải dùng cụm IV, nên đúng là XXIV', en: 'Do not write IIII for 4; use IV, so 24 is XXIV' },
                correct: true,
                feedback: { vi: 'Bắt lỗi chuẩn! Số 4 luôn viết là IV, vì vậy 24 = XX + IV = XXIV.', en: 'Great catch! 4 is always IV, so 24 = XX + IV = XXIV.' }
              },
              {
                text: { vi: 'Số 24 phải viết là XXVI vì 20 cộng 4', en: '24 must be written XXVI for 20 plus 4' },
                feedback: { vi: 'VI có giá trị 5 + 1 = 6, nên XXVI là 26 chứ không phải 24.', en: 'VI equals 5 + 1 = 6, so XXVI is 26, not 24.' }
              }
            ]
          },
          {
            id: 'm6st-p3',
            type: 'mcq',
            kind: 'compute',
            prompt: {
              vi: 'Trong số tự nhiên 27 405, chữ số 7 nằm ở hàng nào và có giá trị bằng bao nhiêu?',
              en: 'In the natural number 27 405, what place is digit 7 in and what is its value?'
            },
            explain: {
              vi: 'Đếm từ phải sang trái: 5 (đơn vị), 0 (chục), 4 (trăm), 7 (nghìn), 2 (chục nghìn). Vậy chữ số 7 ở hàng nghìn, giá trị 7 000.',
              en: 'From right to left: 5 (ones), 0 (tens), 4 (hundreds), 7 (thousands), 2 (ten-thousands). Digit 7 is worth 7 000.'
            },
            options: [
              {
                text: { vi: 'Hàng trăm, giá trị 700', en: 'Hundreds place, value 700' },
                feedback: { vi: 'Hàng trăm là chữ số 4; chữ số 7 đứng ngay bên trái hàng trăm.', en: 'Digit 4 is in the hundreds place; 7 sits one place left of it.' }
              },
              {
                text: { vi: 'Hàng nghìn, giá trị 7 000', en: 'Thousands place, value 7 000' },
                correct: true,
                feedback: { vi: 'Đúng rồi! 27 405 = 20 000 + 7 000 + 400 + 5.', en: 'Right! 27 405 = 20 000 + 7 000 + 400 + 5.' }
              },
              {
                text: { vi: 'Hàng chục nghìn, giá trị 70 000', en: 'Ten-thousands place, value 70 000' },
                feedback: { vi: 'Hàng chục nghìn là chữ số 2 (giá trị 20 000), không phải chữ số 7.', en: 'Digit 2 is in the ten-thousands place (20 000), not 7.' }
              }
            ]
          },
          {
            id: 'm6st-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Cho số 3 418. Nếu đổi chỗ hai chữ số 3 và 8 cho nhau, số mới thay đổi như thế nào so với số ban đầu?',
              en: 'Given 3 418, if digits 3 and 8 swap places, how does the new number change compared to the original?'
            },
            explain: {
              vi: 'Đổi chỗ 3 và 8 được 8 413. Hiệu hai số là 8 413 − 3 418 = 4 995, nên số mới tăng thêm 4 995 đơn vị.',
              en: 'Swapping 3 and 8 gives 8 413. Since 8 413 − 3 418 = 4 995, the new number increases by 4 995.'
            },
            options: [
              {
                text: { vi: 'Tăng thêm 5 000 đơn vị', en: 'Increases by 5 000' },
                feedback: { vi: 'Hàng nghìn tăng 5 000 (từ 3 000 lên 8 000), nhưng hàng đơn vị lại giảm đi 5 (từ 8 xuống 3)!', en: 'Thousands rise by 5 000, but ones drop by 5 (from 8 to 3)!' }
              },
              {
                text: { vi: 'Tăng thêm 4 995 đơn vị', en: 'Increases by 4 995' },
                correct: true,
                feedback: { vi: 'Tính nhẩm quá sắc! Hàng nghìn tăng 5 000, hàng đơn vị giảm 5 nên tổng tăng 4 995.', en: 'Sharp mental math! +5 000 in thousands and −5 in ones gives +4 995.' }
              },
              {
                text: { vi: 'Không đổi vì tổng các chữ số vẫn bằng 16', en: 'Unchanged because the digit sum is still 16' },
                feedback: { vi: 'Tổng chữ số giữ nguyên, nhưng giá trị vị trí đã đổi hẳn từ 3 418 thành 8 413.', en: 'The digit sum stays 16, yet place values jump from 3 418 to 8 413.' }
              }
            ]
          },
          {
            id: 'm6st-p5',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Trên tia số tự nhiên, biết điểm a nằm bên trái điểm b, và điểm b nằm bên trái điểm c. Kết luận nào luôn đúng?',
              en: 'On the natural number ray, point a lies left of b, and b lies left of c. Which conclusion always holds?'
            },
            explain: {
              vi: 'Theo tính chất bắc cầu của thứ tự: a < b và b < c suy ra a < c, tức là điểm a nằm bên trái điểm c.',
              en: 'By the transitive property of order, a < b and b < c imply a < c, so a lies to the left of c.'
            },
            options: [
              {
                text: { vi: 'a < c và b nằm giữa a và c', en: 'a < c and b lies between a and c' },
                correct: true,
                feedback: { vi: 'Chính xác! Đó chính là tính chất bắc cầu của thứ tự số tự nhiên.', en: 'Correct! That is the transitive property of natural number order.' }
              },
              {
                text: { vi: 'a, b, c chắc chắn là ba số tự nhiên liên tiếp', en: 'a, b, c must be three consecutive numbers' },
                feedback: { vi: 'Chưa chắc liên tiếp — ví dụ a = 1, b = 4, c = 10 vẫn thoả mãn a < b < c.', en: 'Not necessarily consecutive — for example 1 < 4 < 10 also satisfies this.' }
              },
              {
                text: { vi: 'c < a vì tia số hướng sang phải', en: 'c < a because the ray points right' },
                feedback: { vi: 'Càng sang phải số càng lớn, nên c ở bên phải nhất là số lớn nhất.', en: 'Numbers grow toward the right, so c on the far right is the largest.' }
              }
            ]
          },
          {
            id: 'm6st-p6',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: picConnect,
              alt: { vi: 'Biểu diễn số 5 307 bằng tổng các chữ số nhân với luỹ thừa của 10', en: 'Writing 5 307 using digits multiplied by powers of 10' }
            },
            prompt: {
              vi: 'Nối với bài Luỹ thừa: khi biểu diễn số 5 307 trong hệ thập phân bằng luỹ thừa của 10, cách viết nào sau đây đúng?',
              en: 'Connecting to Powers: when writing 5 307 in decimal form with powers of 10, which expression is correct?'
            },
            explain: {
              vi: '5 307 = 5 × 1 000 + 3 × 100 + 0 × 10 + 7 = 5 × 10³ + 3 × 10² + 7.',
              en: '5 307 = 5 × 1 000 + 3 × 100 + 0 × 10 + 7 = 5 × 10³ + 3 × 10² + 7.'
            },
            options: [
              {
                text: { vi: '5 × 10³ + 3 × 10² + 7', en: '5 × 10³ + 3 × 10² + 7' },
                correct: true,
                feedback: { vi: 'Tuyệt vời! 1 000 = 10³, 100 = 10², hàng chục bằng 0 nên bỏ qua 0 × 10¹.', en: 'Great! 1 000 = 10³, 100 = 10², and 0 tens drops out cleanly.' }
              },
              {
                text: { vi: '5 × 10⁴ + 3 × 10³ + 7', en: '5 × 10⁴ + 3 × 10³ + 7' },
                feedback: { vi: '10⁴ = 10 000 (hàng chục nghìn), còn chữ số 5 chỉ ở hàng nghìn (10³).', en: '10⁴ = 10 000 (ten-thousands), while 5 is in the thousands place (10³).' }
              },
              {
                text: { vi: '5 × 10³ + 3 × 10¹ + 7', en: '5 × 10³ + 3 × 10¹ + 7' },
                feedback: { vi: '3 × 10¹ chỉ bằng 30, tạo thành số 5 037 chứ không phải 5 307.', en: '3 × 10¹ is only 30, giving 5 037 instead of 5 307.' }
              }
            ]
          }
        ]
      },

      apply: {
        intro: {
          vi: 'Vận dụng tập hợp, hệ thập phân và số La Mã vào đọc mục lục sách và lịch hằng năm.',
          en: 'Apply sets, decimal place value, and Roman numerals to book chapters and calendar months.'
        },
        questions: [
          {
            id: 'm6st-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Một cuốn truyện đánh số chương bằng số La Mã. Em đang đọc hết chương XIX thì chương kế tiếp mang số mấy và tương ứng chương thứ bao nhiêu?',
              en: 'A storybook numbers its chapters in Roman numerals. After finishing chapter XIX, what is the next chapter numeral and number?'
            },
            explain: {
              vi: 'XIX = 10 + 9 = 19. Số tự nhiên liền sau 19 là 20, viết bằng số La Mã là XX.',
              en: 'XIX = 10 + 9 = 19. The next natural number is 20, written XX in Roman numerals.'
            },
            options: [
              {
                text: { vi: 'Chương XX (chương 20)', en: 'Chapter XX (chapter 20)' },
                correct: true,
                feedback: { vi: 'Chính xác! XIX là 19 nên liền sau là XX (20).', en: 'Correct! XIX is 19, so the next chapter is XX (20).' }
              },
              {
                text: { vi: 'Chương XII (chương 12)', en: 'Chapter XII (chapter 12)' },
                feedback: { vi: 'Em đã nhầm XIX (19) thành XI (11); chú ý chữ X đứng sau chữ I tạo cụm IX = 9.', en: 'You mistook XIX (19) for XI (11); IX at the end equals 9.' }
              },
              {
                text: { vi: 'Chương XXII (chương 22)', en: 'Chapter XXII (chapter 22)' },
                feedback: { vi: 'XXII là 22, nghĩa là đã nhảy qua hai chương 20 và 21.', en: 'XXII is 22, skipping chapters 20 and 21.' }
              }
            ]
          },
          {
            id: 'm6st-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Gọi T là tập hợp các tháng trong năm dương lịch có đúng 30 ngày. Khẳng định nào sau đây đúng?',
              en: 'Let T be the set of calendar months with exactly 30 days. Which statement is true?'
            },
            explain: {
              vi: 'Các tháng có đúng 30 ngày là tháng 4, 6, 9, 11. Tháng 2 có 28 hoặc 29 ngày, còn tháng 7 có 31 ngày, nên tháng 9 ∈ T và tháng 7 ∉ T.',
              en: 'Months with exactly 30 days are April (4), June (6), September (9), and November (11). Thus September ∈ T and July ∉ T.'
            },
            options: [
              {
                text: { vi: 'Tháng 2 ∈ T vì tháng 2 có ít hơn 31 ngày', en: 'February ∈ T because it has fewer than 31 days' },
                feedback: { vi: 'Tập T đòi hỏi đúng 30 ngày; tháng 2 chỉ có 28 hoặc 29 ngày nên tháng 2 ∉ T.', en: 'Set T requires exactly 30 days; February has 28 or 29 days, so February ∉ T.' }
              },
              {
                text: { vi: 'Tháng 9 ∈ T và tháng 7 ∉ T', en: 'September ∈ T and July ∉ T' },
                correct: true,
                feedback: { vi: 'Chuẩn không cần chỉnh! T = {tháng 4; tháng 6; tháng 9; tháng 11}.', en: 'Spot on! T = {April; June; September; November}.' }
              },
              {
                text: { vi: 'Tháng 4 ∈ T và tháng 8 ∈ T', en: 'April ∈ T and August ∈ T' },
                feedback: { vi: 'Tháng 7 và tháng 8 là hai tháng liên tiếp đều có 31 ngày nên tháng 8 ∉ T.', en: 'Both July and August have 31 days, so August ∉ T.' }
              }
            ]
          },
          {
            id: 'm6st-a3',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Cho tập hợp bốn thẻ chữ số {0; 2; 5; 8}. Ghép cả bốn thẻ để tạo số tự nhiên có bốn chữ số khác nhau lớn nhất và nhỏ nhất. Em giải thích cách xếp nhé.',
              en: 'Given four digit cards {0; 2; 5; 8}, arrange all four to make the largest and smallest 4-digit numbers. Explain your placement.'
            },
            explain: {
              vi: 'Số lớn nhất xếp chữ số lớn nhất ở hàng cao nhất: 8 520. Số nhỏ nhất đặt chữ số khác 0 nhỏ nhất (2) ở hàng nghìn rồi xếp tăng dần: 2 058.',
              en: 'Largest puts biggest digits in highest places: 8 520. Smallest puts the smallest nonzero digit (2) in thousands, then ascending: 2 058.'
            },
            model: {
              vi: 'Số lớn nhất là 8 520 vì ta xếp các chữ số giảm dần từ hàng nghìn đến hàng đơn vị (8 > 5 > 2 > 0). Số nhỏ nhất là 2 058 vì hàng nghìn không thể là 0 nên chọn 2, sau đó xếp 0, 5, 8 tăng dần ở các hàng còn lại.',
              en: 'The largest is 8 520 by placing digits in descending order from thousands to ones (8 > 5 > 2 > 0). The smallest is 2 058 because thousands cannot be 0, so 2 goes first, followed by 0, 5, 8 ascending.'
            },
            points: [
              { vi: 'Tìm đúng số lớn nhất là 8 520 (xếp giảm dần từ trái sang phải).', en: 'Find the largest number 8 520 (descending left to right).' },
              { vi: 'Tìm đúng số nhỏ nhất là 2 058 (không đặt 0 ở hàng nghìn).', en: 'Find the smallest number 2 058 (avoiding 0 in the thousands place).' },
              { vi: 'Giải thích dựa trên giá trị hàng trong hệ thập phân.', en: 'Explain using decimal place values.' }
            ]
          }
        ]
      },

      review: {
        cards: [
          {
            id: 'm6st-r1',
            front: { vi: 'Hai cách mô tả một tập hợp là gì?', en: 'What are the two ways to describe a set?' },
            back: { vi: '(1) Liệt kê các phần tử trong { ... } cách nhau bằng dấu ; (mỗi phần tử một lần); (2) Nêu dấu hiệu đặc trưng.', en: '(1) List elements inside { ... } separated by semicolons (each once); (2) State a defining property.' }
          },
          {
            id: 'm6st-r2',
            front: { vi: 'Kí hiệu ∈ và ∉ đọc là gì?', en: 'What do ∈ and ∉ mean?' },
            back: { vi: 'a ∈ A đọc là "a thuộc A" (a là phần tử của A); b ∉ A đọc là "b không thuộc A".', en: 'a ∈ A means "a belongs to A"; b ∉ A means "b does not belong to A".' }
          },
          {
            id: 'm6st-r3',
            front: { vi: 'Tập hợp ℕ và ℕ* khác nhau ở điểm nào?', en: 'How do ℕ and ℕ* differ?' },
            back: { vi: 'ℕ = {0; 1; 2; 3; ...} có số 0, còn ℕ* = {1; 2; 3; ...} chỉ gồm các số tự nhiên khác 0.', en: 'ℕ = {0; 1; 2; 3; ...} includes 0, whereas ℕ* = {1; 2; 3; ...} excludes 0.' }
          },
          {
            id: 'm6st-r4',
            front: { vi: 'Nguyên tắc cơ bản của hệ thập phân?', en: 'Core rule of the decimal system?' },
            back: { vi: 'Dùng 10 chữ số 0–9; cứ 10 đơn vị ở một hàng bằng 1 đơn vị ở hàng liền trước bên trái.', en: 'Uses digits 0–9; 10 units in any place equal 1 unit in the place to its left.' }
          },
          {
            id: 'm6st-r5',
            front: { vi: 'Viết các số 4, 9, 14, 19, 29 bằng số La Mã?', en: 'Write 4, 9, 14, 19, 29 in Roman numerals?' },
            back: { vi: '4 = IV, 9 = IX, 14 = XIV, 19 = XIX, 29 = XXIX (hệ số La Mã không có số 0).', en: '4 = IV, 9 = IX, 14 = XIV, 19 = XIX, 29 = XXIX (no zero in Roman numerals).' }
          },
          {
            id: 'm6st-r6',
            front: { vi: 'So sánh hai số tự nhiên a < b trên tia số?', en: 'How does a < b appear on the number ray?' },
            back: { vi: 'Điểm a nằm bên trái điểm b; nếu a < b và b < c thì a < c (tính chất bắc cầu).', en: 'Point a lies to the left of b; if a < b and b < c then a < c (transitivity).' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
