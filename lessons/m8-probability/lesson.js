/* [Gemini] Lô LO-1 — Toán 8 tập hai, Chương VIII Bài 30–32 (KNTT). Tự soạn 100%. */
(function (root) {
  'use strict';
  var card = root.KL.svg.card;
  function BI(x, y, vi, en, opts) {
    opts = opts || {};
    var fs = opts.size || 21;
    var enFs = Math.max(18, opts.enSize || 18);
    var gap = Math.ceil(fs * 1.2);
    var anchor = opts.anchor || 'middle';
    var fill = opts.fill || '#1e293b';
    var w = opts.weight ? ' font-weight="' + opts.weight + '"' : '';
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + x + '" y="' + y + '" text-anchor="' + anchor + '" font-size="' + fs + '"' + w + ' fill="' + fill + '">' + vi + '</text>' +
      '<text class="en" x="' + x + '" y="' + (y + gap) + '" text-anchor="' + anchor + '" font-size="' + enFs + '"' + w + ' fill="' + fill + '">' + en + '</text>' +
      '</g>';
  }
  function N(x, y, txt, opts) {
    opts = opts || {};
    var fs = opts.size || 21;
    var anchor = opts.anchor || 'middle';
    var fill = opts.fill || '#1e293b';
    var w = opts.weight ? ' font-weight="' + opts.weight + '"' : '';
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + anchor + '" font-size="' + fs + '"' + w + ' fill="' + fill + '">' + txt + '</text>';
  }

  /* 1. Hook figure: 10 cards numbered 1–10, all alike (the picture must not show the answer) */
  var picHook = (function () {
    var body = '<rect x="24" y="14" width="352" height="148" rx="14" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="2"/>';
    for (var i = 1; i <= 10; i++) {
      var col = (i - 1) % 5, row = Math.floor((i - 1) / 5);
      var x = 42 + col * 66, y = 24 + row * 66;
      body += '<rect class="hook-card" x="' + x + '" y="' + y + '" width="52" height="52" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>';
      body += N(x + 26, y + 34, String(i), { weight: 700, fill: '#334155' });
    }
    body += BI(200, 192, 'Rút 1 thẻ từ 1 đến 10', 'Draw 1 card from 1 to 10', { size: 21, weight: 700, fill: '#1e293b' });
    return card(body, 232);
  })();

  /* 2. Why chain 1: Possible vs favourable outcomes (5 cards 1–5, event: < 3 => 1, 2) */
  var picOutcomes = (function () {
    var body = '';
    for (var i = 1; i <= 5; i++) {
      var x = 35 + (i - 1) * 68;
      var ok = i < 3;
      body += '<rect x="' + x + '" y="26" width="56" height="60" rx="10" fill="' + (ok ? '#dbeafe' : '#ffffff') + '" stroke="' + (ok ? '#1d4ed8' : '#cbd5e1') + '" stroke-width="' + (ok ? 3 : 2) + '"/>';
      body += '<circle cx="' + (x + 12) + '" cy="38" r="3" fill="' + (ok ? '#1d4ed8' : '#cbd5e1') + '"/>';
      body += N(x + 28, 66, String(i), { size: 22, weight: 700, fill: ok ? '#1e3a8a' : '#475569' });
    }
    body += BI(200, 122, '5 kết quả có thể (1–5)', '5 possible outcomes (1–5)', { size: 21, weight: 700, fill: '#334155' });
    body += BI(200, 182, '2 thuận lợi (< 3): 1, 2', '2 favourable (< 3): 1, 2', { size: 21, weight: 700, fill: '#1d4ed8' });
    return card(body, 224);
  })();

  /* 3. Why chain 2: Ratio probability P(E) = fav / total (2 : 5 = 2/5 = 0,4) */
  var picRatio = card(
    '<rect x="20" y="16" width="360" height="86" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>' +
    BI(200, 50, 'P(E) = Thuận lợi : Tổng số', 'P(E) = Favourable : Total', { size: 21, weight: 700, fill: '#1e3a8a' }) +
    '<rect x="40" y="118" width="320" height="86" rx="12" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>' +
    BI(200, 152, '2 : 5 = 2/5 = 0,4', '2 : 5 = 2/5 = 0.4', { size: 22, weight: 800, fill: '#14532d' }),
    220
  );

  /* 4. Why chain 3: k / n swings, then settles near P(E) = 0,4. Height scale: 125 px = 1, so y = 154 − 125 · (k/n) */
  var picExp = card(
    '<line x1="56" y1="154" x2="366" y2="154" stroke="#64748b" stroke-width="2"/>' +
    '<line x1="56" y1="26" x2="56" y2="154" stroke="#64748b" stroke-width="2"/>' +
    '<line class="theory-line" x1="56" y1="104" x2="366" y2="104" stroke="#1d4ed8" stroke-width="2.5" stroke-dasharray="7 5"/>' +
    '<polyline class="exp-curve" points="72,64 130,132 196,86 266,112 348,103" fill="none" stroke="#c2410c" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<circle cx="72" cy="64" r="5" fill="#c2410c"/><circle cx="196" cy="86" r="5" fill="#c2410c"/><circle cx="348" cy="103" r="5" fill="#c2410c"/>' +
    BI(304, 48, 'P(E) = 0,4', 'P(E) = 0.4', { size: 21, weight: 700, fill: '#1d4ed8' }) +
    N(28, 42, 'k/n', { weight: 700, fill: '#9a3412' }) +
    N(382, 160, 'n', { weight: 700, fill: '#475569' }) +
    BI(208, 186, 'n lớn: k/n thường gần P(E)', 'Large n: k/n is usually near P(E)', { size: 21, weight: 700, fill: '#9a3412' }),
    228
  );

  /* 5. Summary map */
  var picSummary = card(
    '<rect x="44" y="12" width="312" height="66" rx="12" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>' +
    BI(200, 38, 'Xác suất của biến cố', 'Probability of an event', { size: 21, weight: 700, fill: '#1e3a8a' }) +
    '<path d="M200 78 V96 M102 96 H298 M102 96 V112 M298 96 V112" fill="none" stroke="#64748b" stroke-width="2.5"/>' +
    '<rect x="10" y="112" width="184" height="114" rx="12" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2"/>' +
    BI(102, 144, 'Đồng khả năng', 'Equally likely', { size: 21, weight: 700, fill: '#1e3a8a' }) +
    N(102, 208, 'P(E) = m / n', { size: 21, weight: 700, fill: '#1d4ed8' }) +
    '<rect x="206" y="112" width="184" height="114" rx="12" fill="#fff7ed" stroke="#c2410c" stroke-width="2"/>' +
    BI(298, 144, 'Thực nghiệm', 'Experimental', { size: 21, weight: 700, fill: '#9a3412' }) +
    N(298, 208, 'k / n ≈ P(E)', { size: 21, weight: 700, fill: '#c2410c' }),
    240
  );

  /* 6. Connect figure (m8pr-p1): the six faces of a die from grade 7, none highlighted */
  var picDieFaces = (function () {
    var spots = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
    var body = '';
    for (var i = 1; i <= 6; i++) {
      var x = 19 + (i - 1) * 62, y = 24;
      body += '<rect class="die-face" x="' + x + '" y="' + y + '" width="52" height="52" rx="10" fill="#ffffff" stroke="#64748b" stroke-width="2"/>';
      spots[i].forEach(function (k) {
        body += '<circle class="die-pip" cx="' + (x + 12 + (k % 3) * 14) + '" cy="' + (y + 12 + Math.floor(k / 3) * 14) + '" r="5" fill="#1e293b"/>';
      });
    }
    body += BI(200, 108, 'Sáu mặt của xúc xắc cân đối', 'The six faces of a fair die', { size: 21, weight: 700, fill: '#1e293b' });
    return card(body, 148);
  })();

  /* 7. Practice box figure (find-error): 5 green tokens and 2 yellow tokens */
  var picBag = card(
    '<rect x="20" y="22" width="360" height="104" rx="16" fill="#f8fafc" stroke="#64748b" stroke-width="2.5"/>' +
    '<path d="M20,44 H380" stroke="#cbd5e1" stroke-width="2"/>' +
    '<circle class="tok-g" cx="56" cy="84" r="20" fill="#16a34a" stroke="#14532d" stroke-width="2"/>' +
    '<circle class="tok-g" cx="104" cy="84" r="20" fill="#16a34a" stroke="#14532d" stroke-width="2"/>' +
    '<circle class="tok-g" cx="152" cy="84" r="20" fill="#16a34a" stroke="#14532d" stroke-width="2"/>' +
    '<circle class="tok-g" cx="200" cy="84" r="20" fill="#16a34a" stroke="#14532d" stroke-width="2"/>' +
    '<circle class="tok-g" cx="248" cy="84" r="20" fill="#16a34a" stroke="#14532d" stroke-width="2"/>' +
    '<circle class="tok-y" cx="296" cy="84" r="20" fill="#facc15" stroke="#a16207" stroke-width="2"/>' +
    '<circle class="tok-y" cx="344" cy="84" r="20" fill="#facc15" stroke="#a16207" stroke-width="2"/>' +
    BI(200, 162, '5 thẻ xanh lá và 2 thẻ vàng', '5 green and 2 yellow tokens', { size: 21, weight: 700, fill: '#1e293b' }),
    204
  );

  root.KL.registerLesson({
    id: 'm8-probability',
    version: 2,
    minutes: 25,
    summary: {
      vi: 'Vì sao cùng rút một thẻ số hay kiểm tra sản phẩm, ta vẫn tính và ước lượng được khả năng xảy ra?',
      en: 'How can we calculate or estimate how likely an event is from outcomes or repeated trials?'
    },
    terms: [
      { vi: 'kết quả có thể', en: 'possible outcome' },
      { vi: 'kết quả thuận lợi', en: 'favourable outcome' },
      { vi: 'đồng khả năng', en: 'equally likely' },
      { vi: 'xác suất thực nghiệm', en: 'experimental probability' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-16', title: { vi: 'Xác suất thực nghiệm và xác suất', en: 'Experimental and theoretical probability' }, url: 'https://www.youtube.com/watch?v=nVfOMSfcVEY' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-16', title: { vi: 'Tính xác suất của biến cố bằng tỉ số', en: 'Probability as a ratio of outcomes' }, url: 'https://www.youtube.com/watch?v=6UzB6EE081A' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-16', title: { vi: 'Kết quả có thể và kết quả thuận lợi', en: 'Possible and favourable outcomes' }, url: 'https://www.youtube.com/watch?v=rFtYPXAKFpA' },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Xác suất lí thuyết và kết quả thuận lợi', en: 'Theoretical probability favourable outcomes' },
        url: 'https://www.youtube.com/results?search_query=theoretical+probability+favourable+outcomes+middle+school'
      },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Xác suất thực nghiệm và thực hành', en: 'Experimental vs theoretical probability' },
        url: 'https://www.youtube.com/results?search_query=experimental+vs+theoretical+probability+grade+8'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Một hộp đựng 10 tấm thẻ giống hệt nhau ghi các số từ 1 đến 10. Minh rút ngẫu nhiên một thẻ và mong rút được số chia hết cho 3.',
          en: 'A box holds 10 identical cards numbered 1 to 10. Minh draws one card at random hoping for a multiple of 3.'
        },
        prompt: {
          vi: 'Trong 10 thẻ đó, có mấy kết quả thuận lợi cho biến cố "rút được số chia hết cho 3"?',
          en: 'Among those 10 cards, how many outcomes are favourable to drawing a multiple of 3?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'Mười thẻ số từ 1 đến 10 giống nhau.',
            en: 'Ten identical cards numbered 1 to 10.'
          }
        },
        options: [
          { text: { vi: '3 kết quả (3, 6, 9)', en: '3 outcomes (3, 6, 9)' } },
          { text: { vi: '4 kết quả (1, 3, 6, 9)', en: '4 outcomes (1, 3, 6, 9)' } },
          { text: { vi: '2 kết quả (3, 6)', en: '2 outcomes (3, 6)' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Chỉ có 3, 6 và 9 chia hết cho 3. Tỉ số 3 : 10 = 3/10 chính là xác suất của biến cố này.',
          en: 'Only 3, 6, and 9 are divisible by 3. The ratio 3 : 10 = 3/10 is the probability of this event.'
        }
      },
      explore: {
        intro: {
          vi: 'Đổi dụng cụ và biến cố để xem số kết quả thuận lợi, rồi chạy thử 20 lần và 200 lần để so sánh k/n với P(E).',
          en: 'Switch setups and events to inspect favourable outcomes, then run 20 and 200 trials to compare k/n with P(E).'
        },
        widget: 'm8-probability/trial-lab',
        tasks: [
          { id: 't-list', text: { vi: 'Đổi biến cố để xem các số thuận lợi đổi theo.', en: 'Switch the event to see favourable outcomes change.' }, auto: true },
          { id: 't-ratio', text: { vi: 'Đổi sang xúc xắc 6 mặt hoặc vòng quay 8 phần.', en: 'Switch to the 6-sided die or 8-sector spinner.' }, auto: true },
          { id: 't-run20', text: { vi: 'Chạy thử 20 lần và so sánh k/n với P(E).', en: 'Run 20 trials and compare k/n with P(E).' }, auto: true },
          { id: 't-run200', text: { vi: 'Chạy thử 200 lần rồi so k/n với lúc chạy 20 lần.', en: 'Run 200 trials, then compare k/n with the 20-trial run.' }, auto: true }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              {
                text: { vi: 'Liệt kê mọi kết quả có thể, rồi đếm các kết quả thuận lợi cho biến cố E.', en: 'List all possible outcomes, then count those favourable to event E.' },
                alt: { vi: 'Năm thẻ số từ 1 đến 5, tô đậm hai thẻ nhỏ hơn 3 là 1 và 2.', en: 'Five cards numbered 1 to 5 with cards under 3 (1 and 2) highlighted.' },
                svg: picOutcomes
              },
              {
                text: { vi: 'Khi các kết quả đồng khả năng, P(E) bằng số kết quả thuận lợi chia tổng số kết quả có thể.', en: 'When outcomes are equally likely, P(E) is favourable outcomes divided by total possible outcomes.' },
                alt: { vi: 'Công thức P(E) bằng số kết quả thuận lợi chia tổng số kết quả, ví dụ 2 chia 5 bằng 0,4.', en: 'Formula P(E) equals favourable over total, example 2 divided by 5 equals 0.4.' },
                svg: picRatio
              },
              {
                text: { vi: 'Thử n lần, E xảy ra k lần: xác suất thực nghiệm là k/n. Khi n lớn, k/n thường gần P(E).', en: 'E happens k times in n trials: the experimental probability is k/n. For large n, k/n is usually near P(E).' },
                alt: { vi: 'Đồ thị minh hoạ: k/n lên xuống nhiều khi n nhỏ, khi n lớn thì ở gần đường P(E) = 0,4.', en: 'Sketch graph: k/n swings widely for small n and stays near the line P(E) = 0.4 for large n.' },
                svg: picExp
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: {
              vi: '**Có 4 màu bi nên xác suất rút mỗi màu luôn là 1/4.** Sai. Công thức tỉ số chỉ đúng khi mọi kết quả có thể đều đồng khả năng.',
              en: '**Four ball colours mean each has probability 1/4.** Wrong. The ratio rule requires every single outcome to be equally likely.'
            }
          },
          {
            type: 'callout',
            kind: 'tip',
            text: {
              vi: 'Khi số lần thử n đủ lớn, ta ước lượng P(E) ≈ k/n và dự báo số lần xảy ra trong N lần là N · (k/n).',
              en: 'For large n, estimate P(E) ≈ k/n and forecast the count in N trials as N · (k/n).'
            }
          },
          {
            type: 'check',
            question: {
              id: 'm8pr-chk1',
              type: 'mcq',
              kind: 'explain',
              prompt: { vi: 'Vòng quay có nửa vòng đỏ, một phần tư xanh, một phần tư vàng. Muốn tính xác suất bằng cách đếm phần, con cần làm gì trước?', en: 'A spinner is half red, one quarter blue and one quarter yellow. To find probabilities by counting sectors, what must you do first?' },
              explain: { vi: 'Công thức đếm chỉ dùng khi các phần đồng khả năng. Kẻ đôi nửa đỏ thì có 4 phần bằng nhau: đỏ 2 phần, xanh 1 phần, vàng 1 phần. Khi đó mới lấy số phần chia cho 4.', en: 'Counting works only when the sectors are equally likely. Split the red half in two: 4 equal sectors, 2 red, 1 blue, 1 yellow. Only then divide by 4.' },
              options: [
                {
                  text: { vi: 'Kẻ lại thành 4 phần bằng nhau', en: 'Redraw it as 4 equal sectors' },
                  feedback: { vi: 'Đúng. Bốn phần bằng nhau thì đồng khả năng: đỏ 2 phần, xanh 1 phần, vàng 1 phần.', en: 'Right. Four equal sectors are equally likely: 2 red, 1 blue, 1 yellow.' },
                  correct: true
                },
                {
                  text: { vi: 'Đếm 3 màu là 3 kết quả', en: 'Count 3 colours as 3 outcomes' },
                  feedback: { vi: 'Phần đỏ rộng gấp đôi mỗi phần kia, nên ba màu không đồng khả năng.', en: 'The red part is twice as wide as each of the others, so the three colours are not equally likely.' }
                },
                {
                  text: { vi: 'Quay thật nhiều lần rồi đếm', en: 'Spin many times, then count' },
                  feedback: { vi: 'Cách đó cho xác suất thực nghiệm. Đề hỏi cách tính bằng đếm phần.', en: 'That gives an experimental probability. The question asks about counting sectors.' }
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
            vi: 'Sơ đồ hai nhánh: xác suất khi đồng khả năng P(E) = m/n và xác suất thực nghiệm k/n ≈ P(E).',
            en: 'Two-branch map: equally likely P(E) = m/n and experimental k/n ≈ P(E).'
          }
        },
        keyPoints: [
          { text: { vi: 'Liệt kê đủ kết quả có thể rồi đếm kết quả thuận lợi.', en: 'List all possible outcomes, then count favourable ones.' }, svg: picOutcomes, alt: { vi: 'Năm thẻ số tô đậm hai kết quả thuận lợi 1 và 2.', en: 'Five cards highlighting favourable outcomes 1 and 2.' } },
          { text: { vi: 'Đồng khả năng: P(E) = số thuận lợi : tổng số kết quả.', en: 'Equally likely: P(E) = favourable : total outcomes.' }, svg: picRatio, alt: { vi: 'Công thức P(E) bằng số thuận lợi chia tổng số kết quả.', en: 'Formula P(E) equals favourable divided by total.' } },
          { text: { vi: 'Sau n lần thử có k lần xảy ra: xác suất thực nghiệm k/n.', en: 'In n trials with k hits: experimental probability is k/n.' }, svg: picExp, alt: { vi: 'Đồ thị minh hoạ: khi n lớn, k/n ở gần đường P(E).', en: 'Sketch graph: for large n, k/n stays near the line P(E).' } }
        ],
        links: [
          {
            lesson: 'm7-probability',
            note: {
              vi: 'Ở lớp 7 con đã biết biến cố đồng khả năng có xác suất 1/n cho mỗi kết quả đơn; lớp 8 mở rộng lên m/n cho biến cố gồm m kết quả thuận lợi và thêm xác suất thực nghiệm.',
              en: 'Grade 7 introduced 1/n for each single equally likely outcome; grade 8 generalizes to m/n for m favourable outcomes and adds experimental probability.'
            }
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'm8pr-p1',
            type: 'mcq',
            kind: 'connect',
            prompt: { vi: 'Từ bài lớp 7, mỗi mặt xúc xắc cân đối có xác suất 1/6. Vậy xác suất gieo được số chấm lớn hơn 4 là bao nhiêu?', en: 'From grade 7, each face of a fair die has probability 1/6. What is the probability of rolling a number greater than 4?' },
            figure: {
              svg: picDieFaces,
              alt: { vi: 'Sáu mặt xúc xắc từ 1 đến 6 chấm.', en: 'The six faces of a die, 1 to 6 dots.' }
            },
            explain: { vi: 'Có 2 kết quả thuận lợi (5 và 6) trong 6 kết quả đồng khả năng, nên P(E) = 2 : 6 = 1/3.', en: 'There are 2 favourable outcomes (5 and 6) out of 6 equally likely ones, so P(E) = 2 : 6 = 1/3.' },
            options: [
              {
                text: { vi: '1/3', en: '1/3' },
                feedback: { vi: 'Đúng. Có 2 mặt thuận lợi (5 và 6) trong 6 mặt, 2/6 rút gọn thành 1/3.', en: 'Right. 2 favourable faces (5 and 6) out of 6, and 2/6 simplifies to 1/3.' },
                correct: true
              },
              {
                text: { vi: '2/3', en: '2/3' },
                feedback: { vi: '2/3 là xác suất của số chấm không lớn hơn 4 (1, 2, 3, 4).', en: '2/3 is the probability of a number not greater than 4 (1, 2, 3, 4).' }
              },
              {
                text: { vi: '1/6', en: '1/6' },
                feedback: { vi: '1/6 chỉ là xác suất của một mặt, còn lớn hơn 4 có hai mặt.', en: '1/6 is for one face only, while two faces are greater than 4.' }
              }
            ]
          },
          {
            id: 'm8pr-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: { vi: 'Hộp có 5 thẻ xanh lá và 2 thẻ vàng cùng kích thước. Bình tính xác suất rút ngẫu nhiên được thẻ vàng là 2/5. Bình sai ở đâu?', en: 'A box holds 5 green tokens and 2 yellow tokens of the same size. Binh says the probability of drawing yellow at random is 2/5. What is the mistake?' },
            figure: {
              svg: picBag,
              alt: { vi: 'Hộp có bảy thẻ tròn cùng kích thước: 5 thẻ xanh lá và 2 thẻ vàng.', en: 'A box with seven round tokens of the same size: 5 green and 2 yellow.' }
            },
            explain: { vi: 'Có 5 + 2 = 7 thẻ đồng khả năng, trong đó 2 thẻ vàng, nên xác suất là 2/7. Số 2/5 chỉ so thẻ vàng với thẻ xanh.', en: 'There are 5 + 2 = 7 equally likely tokens and 2 are yellow, so the probability is 2/7. The number 2/5 only compares yellow with green.' },
            options: [
              {
                text: { vi: 'Chia cho số thẻ xanh thay vì tổng số thẻ', en: 'Divided by the green tokens, not by all tokens' },
                feedback: { vi: 'Đúng. Trong hộp có 5 + 2 = 7 thẻ, nên xác suất là 2/7.', en: 'Right. The box has 5 + 2 = 7 tokens, so the probability is 2/7.' },
                correct: true
              },
              {
                text: { vi: 'Chưa rút thử nhiều lần để có tỉ số đúng', en: 'Did not run enough trials to get the true ratio' },
                feedback: { vi: 'Biết rõ số thẻ mỗi màu thì tính được ngay, không cần rút thử.', en: 'You know how many tokens of each colour there are, so you can calculate it without any trials.' }
              },
              {
                text: { vi: 'Phải chia đều khả năng cho hai màu trong hộp', en: 'Should split the chance evenly between the two colours' },
                feedback: { vi: 'Hai màu có số thẻ khác nhau nên không đồng khả năng. Từng thẻ mới đồng khả năng.', en: 'The colours have different numbers of tokens, so they are not equally likely. The single tokens are.' }
              }
            ]
          },
          {
            id: 'm8pr-p3',
            type: 'mcq',
            kind: 'compute',
            prompt: { vi: 'Chọn ngẫu nhiên 1 thẻ từ 12 thẻ đánh số 1 đến 12. Xác suất chọn được thẻ ghi ước của 12 là bao nhiêu?', en: 'Draw 1 card at random from 12 cards numbered 1 to 12. What is the probability of drawing a divisor of 12?' },
            explain: { vi: 'Các ước của 12 là 1, 2, 3, 4, 6, 12 (6 số). Vậy xác suất là 6 : 12 = 1/2.', en: 'The divisors of 12 are 1, 2, 3, 4, 6, 12 (6 numbers). So the probability is 6 : 12 = 1/2.' },
            options: [
              {
                text: { vi: '1/2', en: '1/2' },
                feedback: { vi: 'Đúng. Các ước của 12 là 1, 2, 3, 4, 6, 12: có 6 thẻ trong 12 thẻ.', en: 'Right. The divisors of 12 are 1, 2, 3, 4, 6 and 12: 6 cards out of 12.' },
                correct: true
              },
              {
                text: { vi: '1/3', en: '1/3' },
                feedback: { vi: 'Con chỉ đếm 2, 3, 4, 6. Số 1 và chính số 12 cũng là ước của 12.', en: 'You counted only 2, 3, 4 and 6. The numbers 1 and 12 are divisors of 12 too.' }
              },
              {
                text: { vi: '5/12', en: '5/12' },
                feedback: { vi: 'Con còn thiếu một thẻ. Hãy thử chia 12 cho từng số từ 1 đến 12.', en: 'You are missing one card. Try dividing 12 by each number from 1 to 12.' }
              }
            ]
          },
          {
            id: 'm8pr-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: { vi: 'Gieo một đồng xu cân đối 20 lần được 13 lần sấp. Gieo tiếp 20 lần nữa, dự đoán nào hợp lí nhất về số lần sấp trong 20 lần sau?', en: 'A fair coin is tossed 20 times and gives 13 tails. It is tossed 20 more times. What is the best prediction for tails in the next 20?' },
            explain: { vi: 'Mỗi lần gieo, khả năng ra sấp vẫn là 1/2, nên 20 lần sau có khoảng 10 lần sấp. Tính cả 40 lần thì khoảng 23/40 = 0,575, đã gần 0,5 hơn 13/20 = 0,65 dù không hề bù.', en: 'Each toss still has a 1/2 chance of tails, so expect about 10 in the next 20. Over all 40 that is about 23/40 = 0.575, already closer to 0.5 than 13/20 = 0.65 with no evening out.' },
            options: [
              {
                text: { vi: 'Khoảng 10 lần', en: 'About 10 times' },
                feedback: { vi: 'Đúng. Đồng xu vẫn cân đối, nên dự đoán 20 · 1/2 = 10 lần.', en: 'Right. The coin is still fair, so predict 20 · 1/2 = 10.' },
                correct: true
              },
              {
                text: { vi: 'Khoảng 13 lần', en: 'About 13 times' },
                feedback: { vi: '13/20 chỉ là kết quả của 20 lần đầu. Đồng xu cân đối không ưu tiên mặt sấp.', en: '13/20 is just what the first 20 tosses gave. A fair coin does not favour tails.' }
              },
              {
                text: { vi: 'Khoảng 7 lần', en: 'About 7 times' },
                feedback: { vi: 'Con muốn bù để đủ 20 lần sấp trong 40 lần. Đồng xu không nhớ kết quả cũ nên không bù.', en: 'You want to make up for it and reach 20 tails in 40. The coin does not remember, so it does not even things out.' }
              }
            ]
          },
          {
            id: 'm8pr-p5',
            type: 'mcq',
            kind: 'explain',
            prompt: { vi: 'Túi có 1 bi vàng và 3 bi đỏ cùng cỡ. Rút có hoàn lại 50 lần, bi vàng ra 12 lần. Xác suất thực nghiệm rút được bi vàng là bao nhiêu?', en: 'A bag has 1 yellow and 3 red balls of the same size. In 50 draws with replacement, yellow comes up 12 times. What is the experimental probability of yellow?' },
            explain: { vi: 'Xác suất thực nghiệm = 12 : 50 = 0,24. Số này gần với 1 : 4 = 0,25 nhưng không bắt buộc bằng.', en: 'Experimental probability = 12 : 50 = 0.24. It is close to 1 : 4 = 0.25 but does not have to equal it.' },
            options: [
              {
                text: { vi: '0,24', en: '0.24' },
                feedback: { vi: 'Đúng. Lấy số lần ra bi vàng chia cho số lần rút: 12 : 50 = 0,24.', en: 'Right. Divide the yellow results by the number of draws: 12 : 50 = 0.24.' },
                correct: true
              },
              {
                text: { vi: '0,12', en: '0.12' },
                feedback: { vi: 'Con lấy 12 : 100. Ở đây chỉ rút 50 lần.', en: 'You did 12 : 100. There were only 50 draws.' }
              },
              {
                text: { vi: '0,25', en: '0.25' },
                feedback: { vi: '0,25 = 1 : 4 là xác suất tính từ số bi trong túi. Đề hỏi xác suất thực nghiệm, tính từ kết quả rút.', en: '0.25 = 1 : 4 comes from the balls in the bag. The question asks for the experimental probability, from the actual draws.' }
              }
            ]
          }
        ]
      },
      apply: {
        intro: {
          vi: 'Vận dụng xác suất lí thuyết và xác suất thực nghiệm vào kiểm tra chất lượng và dự báo thực tế.',
          en: 'Apply theoretical and experimental probability to quality checks and real-world forecasts.'
        },
        questions: [
          {
            id: 'm8pr-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Giả sử một xưởng kiểm tra ngẫu nhiên 200 bóng đèn LED và thấy 6 bóng lỗi. Ước lượng trong lô 5 000 bóng có khoảng bao nhiêu bóng lỗi?',
              en: 'Suppose a workshop inspects 200 random LED bulbs and finds 6 defective. Estimate how many defective bulbs are in a batch of 5,000.'
            },
            explain: {
              vi: 'Xác suất thực nghiệm bóng lỗi là 6 : 200 = 0,03. Trong 5 000 bóng có khoảng 5 000 · 0,03 = 150 bóng lỗi.',
              en: 'Experimental defect rate is 6 : 200 = 0.03. In 5,000 bulbs, expect about 5,000 · 0.03 = 150 defective.'
            },
            options: [
              {
                text: { vi: 'Khoảng 150 bóng', en: 'About 150 bulbs' },
                feedback: { vi: 'Chính xác: 6/200 = 0,03, nhân 5 000 cho khoảng 150 bóng lỗi.', en: 'Correct: 6/200 = 0.03, and 0.03 times 5,000 gives about 150.' },
                correct: true
              },
              {
                text: { vi: 'Khoảng 30 bóng', en: 'About 30 bulbs' },
                feedback: { vi: '30 bóng tương ứng lô 1 000 bóng, còn lô này lớn gấp 5 lần thế.', en: '30 corresponds to 1,000 bulbs, while this batch is five times larger.' }
              },
              {
                text: { vi: 'Khoảng 300 bóng', en: 'About 300 bulbs' },
                feedback: { vi: 'Kiểm tra lại tỉ lệ 6 : 200 = 0,03, không phải 0,06.', en: 'Recheck the rate: 6 : 200 = 0.03, not 0.06.' }
              }
            ]
          },
          {
            id: 'm8pr-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Giả sử theo bảng theo dõi 1 000 trẻ sơ sinh tại một bệnh viện sản, có 512 bé trai. Xác suất thực nghiệm để một ca sinh là bé gái là bao nhiêu?',
              en: 'Suppose a maternity hospital records 1,000 newborns, of whom 512 are boys. What is the experimental probability that a birth is a girl?'
            },
            explain: {
              vi: 'Số bé gái là 1 000 − 512 = 488. Xác suất thực nghiệm là 488 : 1 000 = 0,488.',
              en: 'Number of girls is 1,000 − 512 = 488. Experimental probability is 488 : 1,000 = 0.488.'
            },
            options: [
              {
                text: { vi: '0,488', en: '0.488' },
                feedback: { vi: 'Đúng rồi: 1 000 − 512 = 488 bé gái, chia 1 000 được 0,488.', en: 'Right: 1,000 − 512 = 488 girls, divided by 1,000 gives 0.488.' },
                correct: true
              },
              {
                text: { vi: '0,512', en: '0.512' },
                feedback: { vi: '0,512 là xác suất thực nghiệm của bé trai, đề hỏi bé gái.', en: '0.512 is the experimental probability for boys, not girls.' }
              },
              {
                text: { vi: '0,500', en: '0.500' },
                feedback: { vi: 'Đề yêu cầu tính theo số liệu thực nghiệm 1 000 ca, không lấy ước lượng 1/2.', en: 'Use the recorded data out of 1,000 births rather than assuming 1/2.' }
              }
            ]
          },
          {
            id: 'm8pr-a3',
            type: 'open',
            kind: 'explain',
            prompt: {
              vi: 'Vì sao nhà sản xuất nên kiểm tra mẫu 500 sản phẩm thay vì chỉ 10 sản phẩm để ước lượng tỉ lệ lỗi của cả lô hàng?',
              en: 'Why should a factory test a sample of 500 items instead of just 10 to estimate the batch defect rate?'
            },
            explain: {
              vi: 'Mẫu lớn thì xác suất thực nghiệm k/n thường ổn định hơn và gần xác suất thật hơn.',
              en: 'With a larger sample, k/n is usually more stable and closer to the true rate.'
            },
            model: {
              vi: 'Khi số lần thử n lớn, xác suất thực nghiệm k/n thường ổn định và gần xác suất thật của lô hàng hơn. Mẫu 10 sản phẩm quá nhỏ: chỉ thêm 1 sản phẩm lỗi là tỉ lệ đã tăng 10%.',
              en: 'When n is large, k/n is usually more stable and closer to the true rate of the batch. A sample of 10 is too small: just 1 more defective item raises the rate by 10%.'
            },
            points: [
              { vi: 'Mẫu lớn thì k/n thường gần xác suất thật hơn', en: 'With a large sample, k/n is usually closer to the true probability' },
              { vi: 'Mẫu nhỏ 10 sản phẩm dễ bị sai lệch ngẫu nhiên', en: 'A sample of 10 is easily thrown off by chance' }
            ]
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'm8pr-r1',
            front: { vi: 'Kết quả thuận lợi cho biến cố E là gì?', en: 'What is a favourable outcome for event E?' },
            back: { vi: 'Là kết quả có thể của phép thử làm cho biến cố E xảy ra.', en: 'A possible outcome of the experiment that makes event E occur.' }
          },
          {
            id: 'm8pr-r2',
            front: { vi: 'Công thức tính P(E) khi các kết quả đồng khả năng?', en: 'Formula for P(E) when outcomes are equally likely?' },
            back: { vi: 'P(E) = số kết quả thuận lợi cho E : tổng số kết quả có thể.', en: 'P(E) = number of favourable outcomes : total possible outcomes.' }
          },
          {
            id: 'm8pr-r3',
            front: { vi: 'Xác suất thực nghiệm được tính thế nào?', en: 'How is experimental probability calculated?' },
            back: { vi: 'Lấy số lần xảy ra biến cố k chia cho tổng số lần thực nghiệm n (k/n).', en: 'Divide the number of times the event occurs (k) by total trials (n): k/n.' }
          },
          {
            id: 'm8pr-r4',
            front: { vi: 'Mối liên hệ giữa k/n và P(E) khi n lớn?', en: 'How do k/n and P(E) relate when n is large?' },
            back: { vi: 'Khi n lớn, k/n thường gần P(E), nhưng không bắt buộc bằng P(E).', en: 'For large n, k/n is usually near P(E), but it does not have to equal P(E).' }
          },
          {
            id: 'm8pr-r5',
            front: { vi: 'Ước lượng số lần xảy ra E trong N lần thử tiếp theo?', en: 'How do you forecast occurrences of E in N trials?' },
            back: { vi: 'Nhân N với xác suất thực nghiệm k/n (hoặc P(E) nếu đã biết).', en: 'Multiply N by experimental probability k/n (or P(E) if known).' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
