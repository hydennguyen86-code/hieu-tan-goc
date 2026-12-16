/* [Gemini] Lô LO-1 — Toán 8 tập hai, Chương VIII Bài 30–32 (KNTT). Tự soạn 100%. */
(function (root) {
  'use strict';
  var T = root.KL.svg.t, card = root.KL.svg.card;

  /* 1. Hook figure: 10 numbered cards 1–10 with multiples of 3 highlighted */
  var picHook = (function () {
    var body = '';
    for (var i = 1; i <= 10; i++) {
      var col = (i - 1) % 5, row = Math.floor((i - 1) / 5);
      var x = 42 + col * 66, y = 26 + row * 68;
      var ok = i % 3 === 0;
      body += '<rect x="' + x + '" y="' + y + '" width="52" height="52" rx="10" fill="' + (ok ? '#dcfce7' : '#ffffff') + '" stroke="' + (ok ? '#15803d' : '#94a3b8') + '" stroke-width="' + (ok ? 3 : 2) + '"/>';
      body += T(x + 26, y + 33, String(i), String(i), { size: 20, weight: 700, fill: ok ? '#14532d' : '#334155' });
    }
    body += T(200, 184, 'Rút 1 thẻ từ 1 đến 10', 'Draw 1 card from 1 to 10', { size: 18, weight: 700, fill: '#1e293b' });
    return card(body, 224);
  })();

  /* 2. Why chain 1: Possible vs favourable outcomes (die 1–6, event: even) */
  var picOutcomes = (function () {
    var body = '';
    for (var i = 1; i <= 6; i++) {
      var x = 28 + (i - 1) * 58;
      var ok = i % 2 === 0;
      body += '<rect x="' + x + '" y="36" width="46" height="46" rx="9" fill="' + (ok ? '#dbeafe' : '#ffffff') + '" stroke="' + (ok ? '#1d4ed8' : '#cbd5e1') + '" stroke-width="' + (ok ? 3 : 2) + '"/>';
      body += T(x + 23, 66, String(i), String(i), { size: 20, weight: 700, fill: ok ? '#1e3a8a' : '#475569' });
    }
    body += T(200, 124, '6 kết quả có thể', '6 possible outcomes', { size: 19, weight: 700, fill: '#334155' });
    body += T(200, 178, '3 kết quả thuận lợi: 2, 4, 6', '3 favourable: 2, 4, 6', { size: 19, weight: 700, fill: '#1d4ed8' });
    return card(body, 220);
  })();

  /* 3. Why chain 2: Ratio probability P(E) = fav / total */
  var picRatio = card(
    '<rect x="28" y="20" width="344" height="86" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>' +
    T(200, 56, 'P(E) = Thuận lợi : Tổng số', 'P(E) = Favourable : Total', { size: 19, weight: 700, fill: '#1e3a8a' }) +
    '<rect x="54" y="122" width="292" height="78" rx="10" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>' +
    T(200, 156, '3 : 6 = 1/2 = 0,5', '3 : 6 = 1/2 = 0.5', { size: 21, weight: 800, fill: '#14532d' }),
    218
  );

  /* 4. Why chain 3: Experimental probability k / n converges to P(E) */
  var picExp = card(
    '<line x1="56" y1="154" x2="366" y2="154" stroke="#64748b" stroke-width="2"/>' +
    '<line x1="56" y1="32" x2="56" y2="154" stroke="#64748b" stroke-width="2"/>' +
    '<line x1="56" y1="92" x2="366" y2="92" stroke="#1d4ed8" stroke-width="2.5" stroke-dasharray="7 5"/>' +
    '<polyline points="72,56 130,126 196,76 266,98 348,91" fill="none" stroke="#c2410c" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<circle cx="72" cy="56" r="5" fill="#c2410c"/><circle cx="196" cy="76" r="5" fill="#c2410c"/><circle cx="348" cy="91" r="5" fill="#c2410c"/>' +
    T(324, 56, 'P(E) = 0,5', 'P(E) = 0.5', { size: 18, weight: 700, fill: '#1d4ed8' }) +
    T(210, 186, 'Số lần thử n tăng ⇒ k/n gần P(E)', 'As n grows ⇒ k/n nears P(E)', { size: 18, weight: 700, fill: '#9a3412' }),
    224
  );

  /* 5. Summary map */
  var picSummary = card(
    '<rect x="74" y="14" width="252" height="54" rx="12" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>' +
    T(200, 44, 'Xác suất của biến cố', 'Probability of an event', { size: 19, weight: 700, fill: '#1e3a8a' }) +
    '<path d="M200 68 V88 M104 88 H296 M104 88 V106 M296 88 V106" fill="none" stroke="#64748b" stroke-width="2.5"/>' +
    '<rect x="14" y="106" width="180" height="106" rx="12" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2"/>' +
    T(104, 140, 'Đồng khả năng', 'Equally likely', { size: 18, weight: 700, fill: '#1e3a8a' }) +
    T(104, 188, 'P(E) = m / n', 'P(E) = m / n', { size: 19, weight: 700, fill: '#1d4ed8' }) +
    '<rect x="206" y="106" width="180" height="106" rx="12" fill="#fff7ed" stroke="#c2410c" stroke-width="2"/>' +
    T(296, 140, 'Thực nghiệm', 'Experimental', { size: 18, weight: 700, fill: '#9a3412' }) +
    T(296, 188, 'k / n ≈ P(E)', 'k / n ≈ P(E)', { size: 19, weight: 700, fill: '#c2410c' }),
    228
  );

  /* 6. Connect figure linking Grade 7 (1/k) to Grade 8 (m/n) */
  var picConnect = card(
    '<rect x="16" y="16" width="368" height="114" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>' +
    T(200, 48, 'Lớp 7: 1 kết quả trong n', 'Grade 7: 1 of n outcomes', { size: 19, weight: 700, fill: '#1d4ed8' }) +
    T(200, 102, 'P = 1 / n (vd: 1 / 6)', 'P = 1 / n (e.g. 1 / 6)', { size: 19, weight: 700, fill: '#334155' }) +
    '<path d="M200 132 V160 M193 151 L200 160 L207 151" fill="none" stroke="#64748b" stroke-width="3" stroke-linecap="round"/>' +
    '<rect x="16" y="164" width="368" height="118" rx="12" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>' +
    T(200, 198, 'Lớp 8: m kết quả thuận lợi', 'Grade 8: m favourable', { size: 19, weight: 700, fill: '#047857' }) +
    T(200, 252, 'P(E) = m / n (vd: 3 / 6)', 'P(E) = m / n (e.g. 3 / 6)', { size: 19, weight: 700, fill: '#065f46' }),
    298
  );

  /* 7. Practice uneven bag figure (find-error) */
  var picBag = card(
    '<rect x="30" y="24" width="340" height="96" rx="14" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>' +
    '<circle cx="90" cy="72" r="22" fill="#dc2626"/><circle cx="150" cy="72" r="22" fill="#dc2626"/>' +
    '<circle cx="210" cy="72" r="22" fill="#dc2626"/><circle cx="270" cy="72" r="22" fill="#dc2626"/>' +
    '<circle cx="330" cy="72" r="22" fill="#2563eb"/>' +
    T(200, 158, '4 bi đỏ và 1 bi xanh', '4 red and 1 blue', { size: 19, weight: 700, fill: '#1e293b' }),
    200
  );

  root.KL.registerLesson({
    id: 'm8-probability',
    version: 1,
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
            vi: 'Mười thẻ số từ 1 đến 10, trong đó ba thẻ 3, 6, 9 được tô màu xanh lá.',
            en: 'Ten cards numbered 1 to 10 with 3, 6, and 9 highlighted in green.'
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
          { id: 't-ratio', text: { vi: 'Đổi sang vòng quay 8 phần hoặc 10 thẻ số.', en: 'Switch to the 8-sector spinner or 10 cards.' }, auto: true },
          { id: 't-run20', text: { vi: 'Chạy thử 20 lần và so sánh k/n với P(E).', en: 'Run 20 trials and compare k/n with P(E).' }, auto: true },
          { id: 't-run200', text: { vi: 'Chạy thử 200 lần để xem k/n tiến gần P(E).', en: 'Run 200 trials to see k/n move closer to P(E).' }, auto: true }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              {
                text: { vi: 'Liệt kê mọi kết quả có thể, rồi đếm các kết quả thuận lợi cho biến cố E.', en: 'List all possible outcomes, then count those favourable to event E.' },
                alt: { vi: 'Sáu mặt xúc xắc từ 1 đến 6, tô đậm ba số chẵn 2, 4, 6.', en: 'Six die faces 1 to 6 with even numbers 2, 4, 6 highlighted.' },
                svg: picOutcomes
              },
              {
                text: { vi: 'Khi các kết quả đồng khả năng, P(E) bằng số kết quả thuận lợi chia tổng số kết quả có thể.', en: 'When outcomes are equally likely, P(E) is favourable outcomes divided by total possible outcomes.' },
                alt: { vi: 'Công thức P(E) bằng số kết quả thuận lợi chia tổng số kết quả, ví dụ 3 chia 6 bằng 1/2.', en: 'Formula P(E) equals favourable over total, example 3 divided by 6 equals 1/2.' },
                svg: picRatio
              },
              {
                text: { vi: 'Sau n lần thử có k lần xảy ra E, xác suất thực nghiệm k/n tiến gần P(E) khi n lớn.', en: 'After n trials with k hits of E, experimental probability k/n nears P(E) as n grows.' },
                alt: { vi: 'Đồ thị tỉ số k/n dao động và tiến dần về đường P(E) bằng 0,5 khi n tăng.', en: 'Graph of k/n fluctuating and converging toward P(E) = 0.5 as n increases.' },
                svg: picExp
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: {
              vi: '**Có 2 màu bi nên xác suất rút mỗi màu luôn là 1/2.** Sai. Công thức tỉ số chỉ đúng khi mọi kết quả có thể đều đồng khả năng.',
              en: '**Two ball colours mean each has probability 1/2.** Wrong. The ratio rule requires every single outcome to be equally likely.'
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
              prompt: {
                vi: 'Điều kiện bắt buộc để tính P(E) bằng tỉ số số kết quả thuận lợi trên tổng số kết quả có thể là gì?',
                en: 'What condition is required to compute P(E) as favourable outcomes divided by total outcomes?'
              },
              explain: {
                vi: 'Mọi kết quả có thể của phép thử phải có cùng khả năng xảy ra (đồng khả năng).',
                en: 'Every possible outcome of the experiment must be equally likely.'
              },
              options: [
                {
                  text: { vi: 'Các kết quả có thể đều đồng khả năng', en: 'All possible outcomes are equally likely' },
                  feedback: { vi: 'Chính xác. Nếu các kết quả không đồng khả năng thì không thể chia đều bằng tỉ số đơn giản.', en: 'Spot on. Without equal likelihood, simple counting ratios fail.' },
                  correct: true
                },
                {
                  text: { vi: 'Số lần thử nghiệm phải lớn hơn 100', en: 'The number of trials must exceed 100' },
                  feedback: { vi: 'Số lần thử lớn là điều kiện của xác suất thực nghiệm, không phải xác suất lí thuyết.', en: 'Many trials apply to experimental estimates, not theoretical ratio probability.' }
                },
                {
                  text: { vi: 'Tổng số kết quả phải là một số chẵn', en: 'The total number of outcomes must be even' },
                  feedback: { vi: 'Tổng số kết quả có thể là bất kì số tự nhiên dương nào, chẵn hay lẻ đều được.', en: 'Total outcomes can be any positive integer, odd or even.' }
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
          { text: { vi: 'Liệt kê đủ kết quả có thể rồi đếm kết quả thuận lợi.', en: 'List all possible outcomes, then count favourable ones.' }, svg: picOutcomes, alt: { vi: 'Sáu mặt xúc xắc tô đậm ba kết quả thuận lợi 2, 4, 6.', en: 'Six die faces highlighting favourable outcomes 2, 4, 6.' } },
          { text: { vi: 'Đồng khả năng: P(E) = số thuận lợi : tổng số kết quả.', en: 'Equally likely: P(E) = favourable : total outcomes.' }, svg: picRatio, alt: { vi: 'Công thức P(E) bằng số thuận lợi chia tổng số kết quả.', en: 'Formula P(E) equals favourable divided by total.' } },
          { text: { vi: 'Sau n lần thử có k lần xảy ra: xác suất thực nghiệm k/n.', en: 'In n trials with k hits: experimental probability is k/n.' }, svg: picExp, alt: { vi: 'Đồ thị tỉ số thực nghiệm k/n tiến dần về P(E) khi n tăng.', en: 'Graph of k/n approaching P(E) as n increases.' } }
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
            prompt: {
              vi: 'Từ bài lớp 7, mỗi mặt xúc xắc cân đối có xác suất 1/6. Vậy xác suất gieo được số chấm lớn hơn 4 là bao nhiêu?',
              en: 'From grade 7, each face of a fair die has probability 1/6. What is the probability of rolling a number greater than 4?'
            },
            figure: {
              svg: picConnect,
              alt: {
                vi: 'Sơ đồ nối công thức lớp 7 P = 1/n sang công thức lớp 8 P(E) = m/n.',
                en: 'Diagram connecting grade 7 formula P = 1/n to grade 8 formula P(E) = m/n.'
              }
            },
            explain: {
              vi: 'Có 2 kết quả thuận lợi (5 và 6) trong 6 kết quả đồng khả năng, nên P(E) = 2 : 6 = 1/3.',
              en: 'There are 2 favourable outcomes (5 and 6) out of 6 equally likely ones, so P(E) = 2 : 6 = 1/3.'
            },
            options: [
              {
                text: { vi: '1/3', en: '1/3' },
                feedback: { vi: 'Chuẩn rồi: 2 mặt thuận lợi (5, 6) trên 6 mặt nên 2/6 rút gọn thành 1/3.', en: 'Exactly: 2 favourable faces (5, 6) out of 6 simplifies to 1/3.' },
                correct: true
              },
              {
                text: { vi: '1/2', en: '1/2' },
                feedback: { vi: '1/2 là 3/6, tức là bạn đã tính nhầm cả mặt 4 vào nhóm lớn hơn 4.', en: '1/2 is 3/6, which mistakenly includes 4 as greater than 4.' }
              },
              {
                text: { vi: '1/6', en: '1/6' },
                feedback: { vi: '1/6 chỉ là xác suất của một mặt duy nhất, còn lớn hơn 4 có tới hai mặt.', en: '1/6 is for one face only, while greater than 4 has two faces.' }
              }
            ]
          },
          {
            id: 'm8pr-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Trong túi có 4 bi đỏ và 1 bi xanh cùng kích thước. An nói: "Chỉ có hai màu nên xác suất rút được bi xanh là 1/2". An sai ở đâu?',
              en: 'A bag holds 4 identical red balls and 1 blue ball. An says: "Two colours mean probability 1/2 for blue." What is An’s mistake?'
            },
            figure: {
              svg: picBag,
              alt: {
                vi: 'Năm viên bi kích thước như nhau gồm 4 viên đỏ và 1 viên xanh.',
                en: 'Five identical balls: 4 red and 1 blue.'
              }
            },
            explain: {
              vi: '5 viên bi mới đồng khả năng, không phải 2 màu. Bi xanh chỉ chiếm 1 trong 5 viên nên xác suất là 1/5.',
              en: 'The 5 individual balls are equally likely, not the 2 colours. Blue is 1 of 5, so P = 1/5.'
            },
            options: [
              {
                text: { vi: 'Hai màu không đồng khả năng; đúng là 1/5', en: 'The two colours are not equally likely; P = 1/5' },
                feedback: { vi: 'Rất tinh mắt: phải đếm theo 5 viên bi đồng khả năng, ra 1/5.', en: 'Sharp catch: count the 5 equally likely balls, giving 1/5.' },
                correct: true
              },
              {
                text: { vi: 'An chia nhầm thứ tự; đúng phải là 1/4', en: 'An divided in the wrong order; it should be 1/4' },
                feedback: { vi: 'Mẫu số phải là tổng số bi trong túi (4 + 1 = 5), không phải số bi đỏ.', en: 'The denominator must be total balls (4 + 1 = 5), not red balls.' }
              },
              {
                text: { vi: 'An chưa rút thử đủ nhiều lần để tính P(E)', en: 'An did not run enough trials to compute P(E)' },
                feedback: { vi: 'Biết rõ 4 bi đỏ và 1 bi xanh giống nhau nên tính trực tiếp được xác suất lí thuyết 1/5.', en: 'Knowing the exact identical balls lets us find theoretical probability 1/5 directly.' }
              }
            ]
          },
          {
            id: 'm8pr-p3',
            type: 'mcq',
            kind: 'compute',
            prompt: {
              vi: 'Chọn ngẫu nhiên 1 thẻ từ 8 thẻ đánh số 1 đến 8. Xác suất chọn được thẻ ghi số nguyên tố là bao nhiêu?',
              en: 'Draw 1 card at random from 8 cards numbered 1 to 8. What is the probability of drawing a prime number?'
            },
            explain: {
              vi: 'Các số nguyên tố từ 1 đến 8 là 2, 3, 5, 7 (4 số). Vậy P(E) = 4 : 8 = 1/2.',
              en: 'The primes from 1 to 8 are 2, 3, 5, 7 (4 numbers). Thus P(E) = 4 : 8 = 1/2.'
            },
            options: [
              {
                text: { vi: '1/2', en: '1/2' },
                feedback: { vi: 'Chính xác: bốn số nguyên tố 2, 3, 5, 7 trên 8 thẻ cho 4/8 = 1/2.', en: 'Correct: four primes (2, 3, 5, 7) out of 8 give 4/8 = 1/2.' },
                correct: true
              },
              {
                text: { vi: '5/8', en: '5/8' },
                feedback: { vi: 'Số 1 không phải số nguyên tố nên chỉ có 4 số thuận lợi, không phải 5.', en: '1 is not prime, so there are 4 favourable cards, not 5.' }
              },
              {
                text: { vi: '3/8', en: '3/8' },
                feedback: { vi: 'Đừng quên số 2 cũng là số nguyên tố chẵn duy nhất.', en: 'Do not forget that 2 is also a prime number.' }
              }
            ]
          },
          {
            id: 'm8pr-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Một lớp gieo đồng xu cân đối 20 lần thấy 13 lần sấp. Nếu tiếp tục gieo lên 2 000 lần, xác suất thực nghiệm của mặt sấp nhiều khả năng sẽ đổi thế nào?',
              en: 'A class tosses a fair coin 20 times and gets 13 tails. If they continue to 2,000 tosses, how will the experimental probability of tails likely behave?'
            },
            explain: {
              vi: 'Khi số lần thử tăng rất lớn, xác suất thực nghiệm k/n tiến dần gần xác suất lí thuyết 0,5.',
              en: 'As the number of trials grows very large, experimental probability k/n tends to get closer to 0.5.'
            },
            options: [
              {
                text: { vi: 'Tiến gần về 0,5 hơn so với 0,65', en: 'Move closer to 0.5 than 0.65' },
                feedback: { vi: 'Đúng hướng: số lần thử càng lớn, tỉ số thực nghiệm càng ổn định quanh 0,5.', en: 'Right on track: more trials stabilize the ratio near 0.5.' },
                correct: true
              },
              {
                text: { vi: 'Giữ nguyên đúng bằng 0,65 mãi mãi', en: 'Stay fixed at exactly 0.65 forever' },
                feedback: { vi: '20 lần còn quá ít nên 13/20 = 0,65 chịu nhiều dao động ngẫu nhiên.', en: '20 trials is small, so 13/20 = 0.65 has high random fluctuation.' }
              },
              {
                text: { vi: 'Chắc chắn bằng đúng 1 000 / 2 000 = 0,5', en: 'Equal exactly 1,000 / 2,000 = 0.5 for sure' },
                feedback: { vi: 'Tỉ số tiến gần 0,5 nhưng không bắt buộc ra đúng chẵn 1 000 lần sấp.', en: 'The ratio approaches 0.5, yet it does not guarantee exactly 1,000 tails.' }
              }
            ]
          },
          {
            id: 'm8pr-p5',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Trong 50 lần rút thăm có hoàn lại, màu vàng xuất hiện 12 lần. Xác suất thực nghiệm của biến cố rút được màu vàng là bao nhiêu?',
              en: 'In 50 draws with replacement, yellow appears 12 times. What is the experimental probability of drawing yellow?'
            },
            explain: {
              vi: 'Xác suất thực nghiệm bằng số lần xảy ra chia tổng số lần thử: 12 : 50 = 6/25 = 0,24.',
              en: 'Experimental probability is hits divided by total trials: 12 : 50 = 6/25 = 0.24.'
            },
            options: [
              {
                text: { vi: '0,24 (tức 6/25)', en: '0.24 (or 6/25)' },
                feedback: { vi: 'Tốt lắm: 12 : 50 rút gọn còn 6/25, viết thập phân là 0,24.', en: 'Nicely done: 12 : 50 simplifies to 6/25, or 0.24.' },
                correct: true
              },
              {
                text: { vi: '0,12 (tức 3/25)', en: '0.12 (or 3/25)' },
                feedback: { vi: '0,12 là chia cho 100, trong khi ở đây chỉ thực hiện 50 lần rút.', en: '0.12 divides by 100, whereas only 50 draws were made.' }
              },
              {
                text: { vi: '0,38 (tức 19/50)', en: '0.38 (or 19/50)' },
                feedback: { vi: '38/50 là phần không phải màu vàng (50 − 12 = 38), không phải màu vàng.', en: '38/50 is the non-yellow share (50 − 12 = 38), not yellow.' }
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
              vi: 'Một xưởng kiểm tra ngẫu nhiên 200 bóng đèn LED và thấy 6 bóng lỗi. Dựa vào xác suất thực nghiệm, ước lượng trong lô 5 000 bóng có khoảng bao nhiêu bóng lỗi?',
              en: 'A workshop inspects 200 random LED bulbs and finds 6 defective. Using experimental probability, estimate how many defective bulbs are in a batch of 5,000.'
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
              vi: 'Theo bảng theo dõi 1 000 trẻ sơ sinh tại một bệnh viện sản, có 512 bé trai. Xác suất thực nghiệm để một ca sinh là bé gái xấp xỉ bao nhiêu?',
              en: 'Among 1,000 newborns recorded at a maternity hospital, 512 are boys. What is the experimental probability that a birth is a girl?'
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
                text: { vi: '0,5', en: '0.5' },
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
              vi: 'Mẫu càng lớn thì xác suất thực nghiệm k/n càng ổn định và gần xác suất thật hơn.',
              en: 'A larger sample makes experimental probability k/n more stable and closer to the true rate.'
            },
            model: {
              vi: 'Vì khi số lần thử n càng lớn, xác suất thực nghiệm k/n càng ổn định và tiến gần xác suất thật của lô hàng; mẫu 10 sản phẩm quá nhỏ nên dễ sai lệch mạnh do ngẫu nhiên.',
              en: 'As the sample size n grows, experimental probability k/n stabilizes closer to the true batch rate; a sample of 10 is too small and swings heavily by chance.'
            },
            points: [
              { vi: 'Số lần thử lớn giúp k/n gần xác suất thật hơn', en: 'Larger n brings k/n closer to true probability' },
              { vi: 'Mẫu nhỏ 10 sản phẩm dễ bị sai lệch ngẫu nhiên', en: 'A sample of 10 fluctuates strongly by chance' }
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
            back: { vi: 'Khi n càng lớn, xác suất thực nghiệm k/n càng tiến gần xác suất P(E).', en: 'As n grows larger, experimental probability k/n gets closer to P(E).' }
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
