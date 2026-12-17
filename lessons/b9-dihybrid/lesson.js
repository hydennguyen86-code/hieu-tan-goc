(function (root) {
  'use strict';

  var KL = root.KL;
  var S = {
    wrap: function (inner, h) {
      return '<svg viewBox="0 0 400 ' + (h || 220) + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
    },
    rect: function (x, y, w, h, rx, fill, stroke, sw) {
      return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 8) + '" fill="' + fill + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (sw || 1.5) + '"/>';
    },
    line: function (x1, y1, x2, y2, stroke, sw) {
      return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"/>';
    },
    t: function (x, y, vi, en, o) {
      o = o || {};
      return KL.svg.t(x, y, vi, en, {
        size: o.size || 19,
        weight: o.bold ? 700 : (o.weight || 500),
        fill: o.fill || '#0f172a',
        anchor: o.anchor || 'middle'
      });
    }
  };

  var svgHook = S.wrap(
    S.rect(8, 8, 384, 204, 14, '#f8fafc', '#cbd5e1', 1.5) +
    S.rect(20, 26, 152, 74, 10, '#fef08a', '#ca8a04', 2) +
    S.t(96, 56, 'Vàng, trơn', 'Yellow, round', { bold: true, fill: '#854d0e', size: 19 }) +
    S.t(200, 68, '×', '×', { bold: true, fill: '#334155', size: 22 }) +
    S.rect(228, 26, 152, 74, 10, '#bbf7d0', '#16a34a', 2) +
    S.t(304, 56, 'Xanh, nhăn', 'Green, wrinkled', { bold: true, fill: '#166534', size: 19 }) +
    S.line(200, 100, 200, 122, '#334155', 2.5) +
    S.rect(40, 124, 320, 72, 10, '#e0f2fe', '#0284c7', 2) +
    S.t(200, 154, 'F1 tự thụ phấn → F2 ra mấy kiểu?', 'F1 self-cross -> F2 phenotypes?', { bold: true, fill: '#0369a1', size: 19 })
  );

  var svgMendel556 = S.wrap(
    S.rect(8, 8, 384, 204, 14, '#f8fafc', '#cbd5e1', 1.5) +
    S.t(200, 34, 'F2 của Mendel (556 hạt)', 'Mendel F2 (556 seeds)', { bold: true, fill: '#1e3a8a', size: 19 }) +
    S.rect(18, 74, 86, 120, 8, '#fef08a', '#ca8a04', 2) +
    S.t(61, 106, '315', '315', { bold: true, fill: '#854d0e', size: 20 }) +
    S.t(61, 152, 'V-Trơn', 'Y-Rnd', { size: 19 }) +
    S.rect(112, 74, 86, 120, 8, '#fed7aa', '#ea580c', 2) +
    S.t(155, 106, '108', '108', { bold: true, fill: '#9a3412', size: 20 }) +
    S.t(155, 152, 'V-Nhăn', 'Y-Wrk', { size: 19 }) +
    S.rect(206, 74, 86, 120, 8, '#bbf7d0', '#16a34a', 2) +
    S.t(249, 106, '101', '101', { bold: true, fill: '#166534', size: 20 }) +
    S.t(249, 152, 'X-Trơn', 'G-Rnd', { size: 19 }) +
    S.rect(300, 74, 86, 120, 8, '#cbd5e1', '#475569', 2) +
    S.t(343, 106, '32', '32', { bold: true, fill: '#1e293b', size: 20 }) +
    S.t(343, 152, 'X-Nhăn', 'G-Wrk', { size: 19 })
  );

  var svgProduct31 = S.wrap(
    S.rect(8, 8, 384, 204, 14, '#f8fafc', '#cbd5e1', 1.5) +
    S.rect(20, 26, 168, 74, 10, '#fef9c3', '#ca8a04', 2) +
    S.t(104, 56, 'Màu hạt: 3 : 1', 'Color: 3 : 1', { bold: true, fill: '#854d0e', size: 19 }) +
    S.rect(212, 26, 168, 74, 10, '#dcfce7', '#16a34a', 2) +
    S.t(296, 56, 'Dạng hạt: 3 : 1', 'Shape: 3 : 1', { bold: true, fill: '#166534', size: 19 }) +
    S.rect(20, 120, 360, 74, 10, '#dbeafe', '#2563eb', 2) +
    S.t(200, 152, '(3 : 1) × (3 : 1) = 9 : 3 : 3 : 1', '(3 : 1) × (3 : 1) = 9 : 3 : 3 : 1', { bold: true, fill: '#1d4ed8', size: 19 })
  );

  var svgGametes4 = S.wrap(
    S.rect(8, 8, 384, 204, 14, '#f8fafc', '#cbd5e1', 1.5) +
    S.rect(130, 20, 140, 56, 10, '#e0f2fe', '#0284c7', 2) +
    S.t(200, 46, 'F1: AaBb', 'F1: AaBb', { bold: true, fill: '#0369a1', size: 20 }) +
    S.line(200, 76, 62, 114, '#64748b', 2) +
    S.line(200, 76, 154, 114, '#64748b', 2) +
    S.line(200, 76, 246, 114, '#64748b', 2) +
    S.line(200, 76, 338, 114, '#64748b', 2) +
    S.rect(22, 116, 80, 76, 8, '#fef08a', '#ca8a04', 2) +
    S.t(62, 150, 'AB', '25%', { bold: true, fill: '#854d0e', size: 19 }) +
    S.rect(114, 116, 80, 76, 8, '#fed7aa', '#ea580c', 2) +
    S.t(154, 150, 'Ab', '25%', { bold: true, fill: '#9a3412', size: 19 }) +
    S.rect(206, 116, 80, 76, 8, '#bbf7d0', '#16a34a', 2) +
    S.t(246, 150, 'aB', '25%', { bold: true, fill: '#166534', size: 19 }) +
    S.rect(298, 116, 80, 76, 8, '#cbd5e1', '#475569', 2) +
    S.t(338, 150, 'ab', '25%', { bold: true, fill: '#1e293b', size: 19 })
  );

  var svgRecomb = S.wrap(
    S.rect(8, 8, 384, 204, 14, '#f8fafc', '#cbd5e1', 1.5) +
    S.rect(20, 26, 172, 168, 10, '#f1f5f9', '#64748b', 2) +
    S.t(106, 62, 'Giống P', 'Parental', { bold: true, fill: '#334155', size: 19 }) +
    S.t(106, 112, 'Vàng, trơn', 'Y, round', { size: 19 }) +
    S.t(106, 156, 'Xanh, nhăn', 'G, wrinkled', { size: 19 }) +
    S.rect(208, 26, 172, 168, 10, '#fff7ed', '#ea580c', 2) +
    S.t(294, 62, 'Biến dị tổ hợp', 'Recombinant', { bold: true, fill: '#c2410c', size: 19 }) +
    S.t(294, 112, 'Vàng, nhăn', 'Y, wrinkled', { size: 19 }) +
    S.t(294, 156, 'Xanh, trơn', 'G, round', { size: 19 })
  );

  var svgConnectMendel = S.wrap(
    S.rect(8, 8, 384, 204, 14, '#f8fafc', '#cbd5e1', 1.5) +
    S.rect(20, 28, 160, 164, 10, '#ede9fe', '#7c3aed', 2) +
    S.t(100, 66, '1 cặp (Aa×Aa)', '1 trait', { bold: true, fill: '#5b21b6', size: 19 }) +
    S.t(100, 122, '3 : 1', '3 : 1', { bold: true, fill: '#6d28d9', size: 22 }) +
    S.line(180, 110, 220, 110, '#2563eb', 3) +
    S.rect(220, 28, 160, 164, 10, '#dbeafe', '#2563eb', 2) +
    S.t(300, 66, '2 cặp độc lập', '2 traits', { bold: true, fill: '#1d4ed8', size: 19 }) +
    S.t(300, 122, '?', '?', { bold: true, fill: '#1e40af', size: 22 })
  );

  var svgSummary = S.wrap(
    S.rect(8, 8, 384, 204, 14, '#f8fafc', '#cbd5e1', 1.5) +
    S.rect(18, 28, 114, 164, 10, '#e0f2fe', '#0284c7', 2) +
    S.t(75, 72, '4 giao tử', '4 gametes', { bold: true, fill: '#0369a1', size: 19 }) +
    S.t(75, 126, 'AB Ab aB ab', '25% each', { size: 19 }) +
    S.rect(143, 28, 114, 164, 10, '#fef08a', '#ca8a04', 2) +
    S.t(200, 72, '16 tổ hợp', '16 boxes', { bold: true, fill: '#854d0e', size: 19 }) +
    S.t(200, 126, '9 : 3 : 3 : 1', '9 : 3 : 3 : 1', { size: 19 }) +
    S.rect(268, 28, 114, 164, 10, '#ffedd5', '#ea580c', 2) +
    S.t(325, 72, 'Tổ hợp mới', 'Recomb.', { bold: true, fill: '#c2410c', size: 19 }) +
    S.t(325, 126, 'Đa dạng', 'Diversity', { size: 19 })
  );

  KL.registerLesson({
    id: 'b9-dihybrid',
    version: 1,
    minutes: 25,
    summary: {
      vi: 'Khi lai hai cặp tính trạng ở đậu hà lan, vì sao F2 xuất hiện thêm hai kiểu hình mới theo tỉ lệ 9 : 3 : 3 : 1?',
      en: 'In a pea dihybrid cross, why do two new phenotypes appear in F2 at a 9 : 3 : 3 : 1 ratio?'
    },
    terms: [
      { vi: 'phân li độc lập', en: 'independent assortment' },
      { vi: 'biến dị tổ hợp', en: 'recombinant variation' },
      { vi: 'bảng Punnett 4×4', en: '4×4 Punnett square' },
      { vi: 'lai phân tích', en: 'testcross' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Các quy luật di truyền của Mendel', en: 'Mendel laws' }, url: 'https://www.youtube.com/watch?v=yaeSvElLOMk' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Lai hai cặp tính trạng', en: 'Dihybrid cross' }, url: 'https://www.youtube.com/watch?v=i5-3UuPYMdA' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Phân li độc lập', en: 'Independent assortment' }, url: 'https://www.youtube.com/watch?v=JnDNZo7qKvc' },
      {
        kind: 'search',
        lang: 'en',
        source: 'YouTube',
        title: { vi: 'Bảng Punnett 4×4 và phân li độc lập (tiếng Anh)', en: 'Dihybrid cross and law of independent assortment' },
        url: 'https://www.youtube.com/results?search_query=dihybrid+cross+Punnett+square+law+of+independent+assortment'
      },
      {
        kind: 'search',
        lang: 'en',
        source: 'YouTube',
        title: { vi: 'Thí nghiệm đậu hà lan 9 : 3 : 3 : 1 (tiếng Anh)', en: 'Mendel dihybrid cross 9:3:3:1 pea plants' },
        url: 'https://www.youtube.com/results?search_query=Mendel+dihybrid+cross+9+3+3+1+pea+plants'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Mendel lai đậu thuần chủng hạt vàng, vỏ trơn (AABB) với hạt xanh, vỏ nhăn (aabb) được F1 toàn vàng, trơn.',
          en: 'Mendel crossed pure yellow-round peas (AABB) with green-wrinkled (aabb), producing all yellow-round F1 plants.'
        },
        prompt: {
          vi: 'Khi cho cây F1 (AaBb) tự thụ phấn, đời F2 sẽ xuất hiện mấy loại kiểu hình?',
          en: 'When F1 plants (AaBb) self-pollinate, how many phenotypes appear in F2?'
        },
        figure: {
          svg: svgHook,
          alt: {
            vi: 'Phép lai đậu hạt vàng trơn với hạt xanh nhăn tạo F1 tự thụ phấn sang F2.',
            en: 'Cross between yellow-round and green-wrinkled peas producing F1 that self-pollinates to F2.'
          }
        },
        options: [
          { text: { vi: '4 kiểu hình, có thêm vàng nhăn và xanh trơn mới', en: '4 phenotypes, adding yellow-wrinkled and green-round' } },
          { text: { vi: 'Chỉ 2 kiểu hình giống hệt bố mẹ P theo tỉ lệ 3 : 1', en: 'Only the 2 parental phenotypes in a 3 : 1 ratio' } },
          { text: { vi: 'Chỉ 1 kiểu hình duy nhất là hạt vàng, vỏ trơn', en: 'Only 1 phenotype: yellow and round seeds' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Hai cặp tính trạng phân li độc lập nên F2 xuất hiện 4 kiểu hình theo tỉ lệ 9 : 3 : 3 : 1, gồm hai kiểu hình mới.',
          en: 'Independent assortment produces 4 F2 phenotypes in a 9 : 3 : 3 : 1 ratio, including two new combinations.'
        }
      },

      explore: {
        intro: {
          vi: 'Chọn kiểu gene bố mẹ trong bảng Punnett 4×4 để xem 16 tổ hợp giao tử và tỉ lệ kiểu hình đời con.',
          en: 'Pick parent genotypes in the 4×4 Punnett square to inspect all 16 combinations and phenotype ratios.'
        },
        widget: 'b9-dihybrid/punnett-4x4',
        tasks: [
          {
            id: 'b9dh-t1',
            auto: true,
            text: { vi: 'Quan sát phép lai F1 × F1 (AaBb × AaBb) và kiểm tra tỉ lệ 9 : 3 : 3 : 1.', en: 'Inspect F1 × F1 (AaBb × AaBb) and verify the 9 : 3 : 3 : 1 ratio.' }
          },
          {
            id: 'b9dh-t2',
            auto: true,
            text: { vi: 'Chuyển sang phép lai phân tích AaBb × aabb để xem tỉ lệ kiểu hình mới.', en: 'Switch to the testcross AaBb × aabb and check the resulting ratio.' }
          },
          {
            id: 'b9dh-t3',
            text: { vi: 'Đếm số ô vàng nhăn và xanh trơn trong bảng AaBb × AaBb.', en: 'Count the yellow-wrinkled and green-round cells in AaBb × AaBb.' }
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
                  vi: '15 cây F1 tự thụ phấn cho 556 hạt F2: 315 vàng trơn, 108 vàng nhăn, 101 xanh trơn, 32 xanh nhăn.',
                  en: '15 selfed F1 plants gave 556 F2 seeds: 315 Y-round, 108 Y-wrinkled, 101 G-round, 32 G-wrinkled.'
                },
                alt: {
                  vi: 'Biểu đồ 4 số liệu F2 của Mendel: 315, 108, 101 và 32 hạt.',
                  en: 'Chart of Mendel’s four F2 seed counts: 315, 108, 101, and 32.'
                },
                svg: svgMendel556
              },
              {
                text: {
                  vi: 'Từng tính trạng đều xấp xỉ 3 : 1; nhân hai tỉ lệ riêng được 9 : 3 : 3 : 1.',
                  en: 'Each single trait is about 3 : 1; multiplying both gives 9 : 3 : 3 : 1.'
                },
                alt: {
                  vi: 'Tích hai tỉ lệ riêng 3 : 1 cho ra tỉ lệ chung 9 : 3 : 3 : 1.',
                  en: 'Product of two 3 : 1 ratios giving 9 : 3 : 3 : 1.'
                },
                svg: svgProduct31
              }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'b9dh-c1',
              type: 'mcq',
              kind: 'compute',
              prompt: {
                vi: 'Trong 556 hạt F2 của Mendel (315 vàng trơn, 108 vàng nhăn, 101 xanh trơn, 32 xanh nhăn), tổng số hạt màu vàng là bao nhiêu?',
                en: 'Among Mendel’s 556 F2 seeds (315 Y-round, 108 Y-wrinkled, 101 G-round, 32 G-wrinkled), how many seeds are yellow?'
              },
              explain: {
                vi: 'Cộng hai nhóm hạt vàng: 315 vàng trơn + 108 vàng nhăn = 423 hạt vàng.',
                en: 'Add both yellow groups: 315 yellow-round + 108 yellow-wrinkled = 423 yellow seeds.'
              },
              options: [
                { text: { vi: '423 hạt', en: '423 seeds' }, correct: true, feedback: { vi: 'Chính xác! 315 + 108 = 423 hạt vàng, chiếm khoảng 3/4 tổng số 556 hạt.', en: 'Correct! 315 + 108 = 423 yellow seeds, about 3/4 of 556.' } },
                { text: { vi: '416 hạt', en: '416 seeds' }, feedback: { vi: '416 = 315 + 101 là tổng số hạt vỏ trơn, không phải tổng số hạt màu vàng.', en: '416 = 315 + 101 is the total number of round seeds, not yellow seeds.' } },
                { text: { vi: '133 hạt', en: '133 seeds' }, feedback: { vi: '133 = 101 + 32 là tổng số hạt màu xanh.', en: '133 = 101 + 32 is the total number of green seeds.' } },
                { text: { vi: '209 hạt', en: '209 seeds' }, feedback: { vi: '209 = 108 + 101 là tổng số hạt mang kiểu hình biến dị tổ hợp.', en: '209 = 108 + 101 is the sum of the two recombinant phenotypes.' } }
              ]
            }
          },
          {
            type: 'chain',
            items: [
              {
                text: {
                  vi: 'Cặp allele phân li độc lập nên F1 (AaBb) tạo 4 giao tử AB, Ab, aB, ab bằng nhau (25%).',
                  en: 'Independent assortment makes F1 (AaBb) form 4 equal gametes: AB, Ab, aB, ab (25% each).'
                },
                alt: {
                  vi: 'Sơ đồ cây F1 AaBb tạo 4 loại giao tử AB, Ab, aB, ab mỗi loại 25%.',
                  en: 'Diagram of F1 AaBb forming four equal gametes AB, Ab, aB, ab.'
                },
                svg: svgGametes4
              },
              {
                text: {
                  vi: 'Vàng nhăn và xanh trơn khác bố mẹ P là biến dị tổ hợp, tạo đa dạng sinh vật.',
                  en: 'Yellow-wrinkled and green-round are recombinant traits that boost species diversity.'
                },
                alt: {
                  vi: 'So sánh kiểu hình giống P với hai kiểu hình biến dị tổ hợp vàng nhăn và xanh trơn.',
                  en: 'Comparison of parental types and recombinant yellow-wrinkled and green-round types.'
                },
                svg: svgRecomb
              }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'b9dh-c2',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Vì sao đời F2 xuất hiện hai kiểu hình khác bố mẹ P là vàng nhăn và xanh trơn?',
                en: 'Why do two non-parental phenotypes (yellow-wrinkled and green-round) appear in F2?'
              },
              explain: {
                vi: 'Các cặp allele phân li độc lập khi tạo giao tử và tổ hợp tự do trong thụ tinh tạo biến dị tổ hợp.',
                en: 'Independent assortment during gamete formation and random fertilization create recombinants.'
              },
              options: [
                { text: { vi: 'Các cặp allele phân li độc lập và tổ hợp tự do', en: 'Allele pairs assort independently and recombine freely' }, correct: true, feedback: { vi: 'Tuyệt vời! Giao tử Ab và aB kết hợp tự do tạo ra các tổ hợp tính trạng mới.', en: 'Great! Gametes Ab and aB combine freely to produce new trait combinations.' } },
                { text: { vi: 'Do cây F1 bị đột biến đồng loạt khi trồng trong môi trường ẩm ướt', en: 'Because all F1 plants mutated together in moist soil conditions' }, feedback: { vi: 'Đây là kết quả quy luật phân li độc lập ổn định, không phải đột biến ngẫu nhiên.', en: 'This comes from predictable independent assortment, not random mutation.' } },
                { text: { vi: 'Do allele A và allele B luôn dính chặt với nhau không thể tách rời', en: 'Because alleles A and B stay tightly locked together forever' }, feedback: { vi: 'Nếu A và B dính chặt thì F1 chỉ tạo AB và ab, không tạo được vàng nhăn hay xanh trơn.', en: 'If A and B stayed linked, F1 would only make AB and ab with no recombinants.' } },
                { text: { vi: 'Do hạt xanh vỏ nhăn ở đời P bị loại bỏ hoàn toàn trước khi thụ phấn', en: 'Because green-wrinkled P seeds were completely removed before pollination' }, feedback: { vi: 'Allele lặn a và b vẫn truyền nguyên vẹn qua F1 để tái tổ hợp ở F2.', en: 'Recessive alleles a and b pass intact through F1 and recombine in F2.' } }
              ]
            }
          }
        ]
      },

      summary: {
        figure: {
          svg: svgSummary,
          alt: {
            vi: 'Tóm tắt quy luật phân li độc lập: 4 giao tử, 16 tổ hợp 9 : 3 : 3 : 1 và biến dị tổ hợp.',
            en: 'Summary of independent assortment: 4 gametes, 16 boxes at 9 : 3 : 3 : 1, and recombination.'
          }
        },
        keyPoints: [
          {
            text: { vi: 'AaBb tạo 4 giao tử bằng nhau: AB, Ab, aB, ab.', en: 'AaBb makes 4 equal gametes: AB, Ab, aB, ab.' },
            alt: { vi: '4 loại giao tử của F1.', en: '4 F1 gamete types.' },
            svg: svgGametes4
          },
          {
            text: { vi: 'F2 gồm 16 tổ hợp, 9 kiểu gene, 4 kiểu hình.', en: 'F2 has 16 boxes, 9 genotypes, 4 phenotypes.' },
            alt: { vi: 'Số liệu F2 của Mendel.', en: 'Mendel F2 counts.' },
            svg: svgMendel556
          },
          {
            text: { vi: 'Tỉ lệ chung bằng tích hai tỉ lệ 3 : 1.', en: 'Combined ratio is the product of two 3 : 1 ratios.' },
            alt: { vi: 'Tích hai tỉ lệ 3 : 1.', en: 'Product of two 3 : 1 ratios.' },
            svg: svgProduct31
          },
          {
            text: { vi: 'Phân li độc lập tạo biến dị tổ hợp đa dạng.', en: 'Independent assortment creates diverse recombinants.' },
            alt: { vi: 'Biến dị tổ hợp vàng nhăn và xanh trơn.', en: 'Recombinant phenotypes.' },
            svg: svgRecomb
          }
        ],
        links: [
          {
            lesson: 'b9-mendel',
            note: {
              vi: 'Mỗi cặp tính trạng riêng lẻ vẫn tuân theo quy luật phân li 3 : 1 đã học ở lai một cặp tính trạng.',
              en: 'Each individual trait still follows the 3 : 1 law of segregation from monohybrid crosses.'
            }
          }
        ]
      },

      practice: {
        questions: [
          {
            id: 'b9dh-p1',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: svgConnectMendel,
              alt: {
                vi: 'Sơ đồ nối phép lai 1 cặp tính trạng tỉ lệ 3 : 1 với phép lai 2 cặp tính trạng độc lập.',
                en: 'Diagram connecting single-trait 3 : 1 ratio to an independent two-trait cross.'
              }
            },
            prompt: {
              vi: 'Nối lại quy luật phân li ở bài trước: khi hai cặp tính trạng di truyền độc lập và mỗi cặp đều cho F2 tỉ lệ 3 : 1, tỉ lệ chung ở F2 bằng bao nhiêu?',
              en: 'Linking back to segregation: if two independent traits each give a 3 : 1 F2 ratio, what is their combined F2 ratio?'
            },
            explain: {
              vi: 'Nhân hai tỉ lệ độc lập (3 : 1) × (3 : 1) thu được tỉ lệ chung 9 : 3 : 3 : 1.',
              en: 'Multiplying two independent ratios (3 : 1) × (3 : 1) yields 9 : 3 : 3 : 1.'
            },
            options: [
              { text: { vi: '9 : 3 : 3 : 1', en: '9 : 3 : 3 : 1' }, correct: true, feedback: { vi: 'Chuẩn xác! Nhân hai tỉ lệ độc lập (3 : 1) × (3 : 1) thu được 9 : 3 : 3 : 1.', en: 'Spot on! Multiplying (3 : 1) × (3 : 1) gives 9 : 3 : 3 : 1.' } },
              { text: { vi: '6 : 2 : 0 : 0', en: '6 : 2 : 0 : 0' }, feedback: { vi: 'Ta nhân xác suất hai biến cố độc lập, không cộng hai tỉ lệ 3 : 1.', en: 'Independent ratios multiply; you do not add 3 : 1 and 3 : 1.' } },
              { text: { vi: '3 : 1 : 0 : 0', en: '3 : 1 : 0 : 0' }, feedback: { vi: '3 : 1 chỉ là tỉ lệ khi xét một cặp tính trạng đơn lẻ.', en: '3 : 1 applies only to a single trait.' } },
              { text: { vi: '1 : 1 : 1 : 1', en: '1 : 1 : 1 : 1' }, feedback: { vi: '1 : 1 : 1 : 1 là kết quả của phép lai phân tích AaBb × aabb, không phải F1 × F1.', en: '1 : 1 : 1 : 1 is the testcross AaBb × aabb ratio, not F1 × F1.' } }
            ]
          },
          {
            id: 'b9dh-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Bạn Minh viết: "Cơ thể có kiểu gene AaBb chỉ tạo ra 2 loại giao tử là AB và ab." Nhận định này sai ở đâu?',
              en: 'Minh writes: "An AaBb parent only makes 2 gamete types: AB and ab." What is wrong with this claim?'
            },
            explain: {
              vi: 'Hai cặp allele phân li độc lập nên AaBb tạo đủ 4 loại giao tử AB, Ab, aB, ab.',
              en: 'Independent assortment produces all 4 gamete types: AB, Ab, aB, and ab.'
            },
            options: [
              { text: { vi: 'Thiếu 2 loại giao tử Ab và aB', en: 'Misses the Ab and aB gametes' }, correct: true, feedback: { vi: 'Đúng! Hai cặp allele phân li độc lập nên AaBb tạo đủ 4 loại giao tử AB, Ab, aB, ab.', en: 'Right! Independent assortment produces all 4 gametes: AB, Ab, aB, ab.' } },
              { text: { vi: 'Cơ thể AaBb chỉ tạo đúng 1 loại giao tử duy nhất là AaBb', en: 'An AaBb parent only produces 1 gamete type: AaBb' }, feedback: { vi: 'Mỗi giao tử chỉ mang một allele của mỗi cặp (AB, Ab, aB hoặc ab), không mang cả 4 allele.', en: 'Each gamete carries one allele per gene, never all four alleles.' } },
              { text: { vi: 'Cơ thể AaBb phải tạo ra giao tử Aa và Bb mới đúng quy luật', en: 'An AaBb parent must form Aa and Bb gametes instead' }, feedback: { vi: 'Allele A và a phải phân li về hai giao tử khác nhau, không đi chung trong một giao tử.', en: 'Alleles A and a separate into different gametes during meiosis.' } },
              { text: { vi: 'Cơ thể AaBb tạo tới 16 loại giao tử khác nhau trước khi thụ tinh', en: 'An AaBb parent produces 16 distinct gamete types before fertilization' }, feedback: { vi: '16 là số tổ hợp ở F2 (4 × 4), còn mỗi cây F1 chỉ tạo 4 loại giao tử.', en: '16 is the F2 combination count (4 × 4); each F1 plant makes 4 gamete types.' } }
            ]
          },
          {
            id: 'b9dh-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Nếu đem cây đậu F1 dị hợp hai cặp (AaBb) lai phân tích với cây đồng hợp lặn (aabb), tỉ lệ kiểu hình ở đời con là bao nhiêu?',
              en: 'If an F1 plant (AaBb) is testcrossed with a double-recessive plant (aabb), what is the offspring phenotype ratio?'
            },
            explain: {
              vi: 'AaBb tạo 4 loại giao tử bằng nhau ghép với giao tử ab duy nhất cho tỉ lệ 1 : 1 : 1 : 1.',
              en: 'Four equal gametes from AaBb combine with ab to give a 1 : 1 : 1 : 1 phenotype ratio.'
            },
            options: [
              { text: { vi: '1 : 1 : 1 : 1', en: '1 : 1 : 1 : 1' }, correct: true, feedback: { vi: 'Chính xác! Bốn giao tử của AaBb kết hợp với ab cho 4 kiểu hình bằng nhau 1 : 1 : 1 : 1.', en: 'Correct! Four equal gametes from AaBb pair with ab for a 1 : 1 : 1 : 1 ratio.' } },
              { text: { vi: '9 : 3 : 3 : 1', en: '9 : 3 : 3 : 1' }, feedback: { vi: '9 : 3 : 3 : 1 là kết quả khi tự thụ phấn AaBb × AaBb.', en: '9 : 3 : 3 : 1 comes from selfing AaBb × AaBb.' } },
              { text: { vi: '3 : 1 : 0 : 0', en: '3 : 1 : 0 : 0' }, feedback: { vi: 'Phép lai hai cặp AaBb × aabb cho đủ cả 4 kiểu hình, không chỉ 2 kiểu hình.', en: 'AaBb × aabb yields all 4 phenotypes, not just 2.' } },
              { text: { vi: '100% hạt vàng, vỏ trơn', en: '100% yellow and round seeds' }, feedback: { vi: '100% vàng trơn xảy ra ở phép lai AABB × aabb, không phải AaBb × aabb.', en: '100% yellow-round comes from AABB × aabb, not AaBb × aabb.' } }
            ]
          },
          {
            id: 'b9dh-p4',
            type: 'mcq',
            kind: 'compute',
            prompt: {
              vi: 'Trong bảng Punnett 4×4 của phép lai AaBb × AaBb (16 tổ hợp), có mấy tổ hợp cho kiểu hình hạt xanh, vỏ nhăn (aabb)?',
              en: 'In the 4×4 Punnett square for AaBb × AaBb (16 boxes), how many boxes give green, wrinkled seeds (aabb)?'
            },
            explain: {
              vi: 'Chỉ có 1 ô giao giữa giao tử ab của bố và ab của mẹ cho kiểu gene aabb (1/16).',
              en: 'Only 1 cell where ab meets ab produces genotype aabb (1/16).'
            },
            options: [
              { text: { vi: '1 tổ hợp (1/16)', en: '1 box (1/16)' }, correct: true, feedback: { vi: 'Rất đúng! Chỉ có đúng 1 ô giao giữa giao tử ab và ab tạo ra aabb.', en: 'Exact! Only 1 cell where ab meets ab produces aabb.' } },
              { text: { vi: '3 tổ hợp (3/16)', en: '3 boxes (3/16)' }, feedback: { vi: '3/16 là tỉ lệ của kiểu hình vàng nhăn (A-bb) hoặc xanh trơn (aaB-).', en: '3/16 is for yellow-wrinkled (A-bb) or green-round (aaB-).' } },
              { text: { vi: '4 tổ hợp (4/16)', en: '4 boxes (4/16)' }, feedback: { vi: '4/16 = 1/4 là tỉ lệ kiểu hình lặn khi chỉ xét một cặp tính trạng.', en: '4/16 = 1/4 is the recessive fraction for a single trait.' } },
              { text: { vi: '9 tổ hợp (9/16)', en: '9 boxes (9/16)' }, feedback: { vi: '9/16 là tỉ lệ kiểu hình trội cả hai tính trạng (vàng, vỏ trơn).', en: '9/16 is for both dominant traits (yellow and round).' } }
            ]
          },
          {
            id: 'b9dh-p5',
            type: 'mcq',
            kind: 'predict',
            prompt: {
              vi: 'Khi hai cặp gene phân li độc lập, kiểu gene nào sau đây tạo ra đúng 2 loại giao tử với tỉ lệ bằng nhau?',
              en: 'With independent assortment, which genotype below forms exactly 2 equal gamete types?'
            },
            explain: {
              vi: 'Aabb có một cặp dị hợp (Aa) và một cặp đồng hợp (bb) nên tạo 2 loại giao tử Ab và ab.',
              en: 'Aabb has one heterozygous pair (Aa) and one homozygous pair (bb), forming Ab and ab.'
            },
            options: [
              { text: { vi: 'Aabb', en: 'Aabb' }, correct: true, feedback: { vi: 'Chính xác! Cặp Aa cho 2 loại (A, a), cặp bb chỉ cho b, nên Aabb tạo Ab và ab.', en: 'Correct! Aa gives 2 alleles while bb gives only b, forming Ab and ab.' } },
              { text: { vi: 'AABB', en: 'AABB' }, feedback: { vi: 'AABB đồng hợp cả hai cặp nên chỉ tạo 1 loại giao tử duy nhất là AB.', en: 'AABB is homozygous for both genes and forms only 1 gamete type (AB).' } },
              { text: { vi: 'AaBb', en: 'AaBb' }, feedback: { vi: 'AaBb dị hợp cả hai cặp nên tạo 4 loại giao tử AB, Ab, aB, ab.', en: 'AaBb is heterozygous for both genes and forms 4 gamete types.' } },
              { text: { vi: 'aabb', en: 'aabb' }, feedback: { vi: 'aabb đồng hợp lặn cả hai cặp nên chỉ tạo 1 loại giao tử là ab.', en: 'aabb is homozygous recessive and forms only 1 gamete type (ab).' } }
            ]
          },
          {
            id: 'b9dh-p6',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Phát biểu nào sau đây SAI khi nói về biến dị tổ hợp trong quy luật phân li độc lập?',
              en: 'Which statement below is INCORRECT about recombinant variation under independent assortment?'
            },
            explain: {
              vi: 'Biến dị tổ hợp phát sinh nhờ phân li độc lập và tổ hợp tự do giao tử ở sinh sản hữu tính.',
              en: 'Recombinant variation arises via independent assortment and fertilization in sexual reproduction.'
            },
            options: [
              { text: { vi: 'Chỉ xuất hiện ở sinh vật sinh sản vô tính', en: 'Only appears in asexual organisms' }, correct: true, feedback: { vi: 'Chuẩn! Biến dị tổ hợp xuất hiện nhờ tổ hợp tự do giao tử ở sinh sản hữu tính.', en: 'Right! Recombinant variation arises through gamete union in sexual reproduction.' } },
              { text: { vi: 'Góp phần tạo sự đa dạng phong phú ở các loài sinh vật', en: 'Contributes to rich biological diversity across species' }, feedback: { vi: 'Phát biểu này đúng với ý nghĩa SGK của biến dị tổ hợp.', en: 'This statement is true and matches the textbook.' } },
              { text: { vi: 'Ở thí nghiệm Mendel, vàng nhăn và xanh trơn là biến dị tổ hợp', en: 'In Mendel’s cross, yellow-wrinkled and green-round are recombinants' }, feedback: { vi: 'Phát biểu này đúng vì cả hai kiểu hình đều khác bố mẹ P.', en: 'This is true because both differ from the P parents.' } },
              { text: { vi: 'Càng nhiều cặp gene dị hợp phân li độc lập thì tổ hợp mới càng nhiều', en: 'More independent heterozygous pairs yield more new combinations' }, feedback: { vi: 'Phát biểu này đúng vì số loại giao tử tăng nhanh theo số cặp dị hợp.', en: 'This is true as gamete counts grow rapidly with heterozygous pairs.' } }
            ]
          }
        ]
      },

      apply: {
        intro: {
          vi: 'Vận dụng quy luật phân li độc lập vào chọn giống và dự đoán kết quả phép lai thực tế.',
          en: 'Apply independent assortment to selective breeding and predicting real cross outcomes.'
        },
        questions: [
          {
            id: 'b9dh-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Một nhà chọn giống lai hai dòng lúa thuần chủng (ví dụ minh hoạ): dòng 1 thân thấp, hạt dẻo; dòng 2 thân cao, hạt cứng (hai cặp gene phân li độc lập). Mục đích chính là gì?',
              en: 'A plant breeder crosses two pure rice lines (illustrative): short-sticky × tall-firm (independent genes). What is the main goal?'
            },
            explain: {
              vi: 'Phân li độc lập tạo biến dị tổ hợp giúp ghép các tính trạng mong muốn vào một giống mới.',
              en: 'Independent assortment generates recombinants combining desired traits in a new variety.'
            },
            options: [
              { text: { vi: 'Tạo biến dị tổ hợp để chọn giống mới ghép tính trạng quý', en: 'Create recombinants combining desired traits in a new line' }, correct: true, feedback: { vi: 'Chính xác! Phân li độc lập giúp nhà chọn giống ghép các tính trạng quý từ hai giống khác nhau.', en: 'Correct! Independent assortment lets breeders combine useful traits from both parents.' } },
              { text: { vi: 'Đảm bảo mọi cây đời F2 đều có kiểu hình giống hệt một trong hai cây bố mẹ', en: 'Guarantee every F2 plant looks identical to one of the two parents' }, feedback: { vi: 'Phép lai hai cặp độc lập luôn sinh thêm tổ hợp mới khác bố mẹ ở F2.', en: 'Independent assortment produces new non-parental combinations in F2.' } },
              { text: { vi: 'Ngăn hoàn toàn sự tạo giao tử ở các cây F1 trong quá trình sinh sản', en: 'Completely stop F1 plants from producing gametes during reproduction' }, feedback: { vi: 'Cây F1 phải tạo giao tử và thụ phấn bình thường mới thu được đời F2.', en: 'F1 plants must form gametes normally to produce the F2 generation.' } },
              { text: { vi: 'Biến đổi hai cặp gene độc lập thành một cặp allele duy nhất ở F2', en: 'Merge two independent gene pairs into a single allele pair in F2' }, feedback: { vi: 'Lai hữu tính chỉ tổ hợp lại các allele, không gộp hai gene thành một.', en: 'Sexual crossing recombines alleles without merging two genes into one.' } }
            ]
          },
          {
            id: 'b9dh-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Trong thí nghiệm minh hoạ ở vườn trường, nếu gieo 160 hạt F2 từ phép lai AaBb × AaBb theo đúng tỉ lệ lí thuyết 9 : 3 : 3 : 1, dự kiến có khoảng bao nhiêu cây hạt vàng, vỏ trơn?',
              en: 'In an illustrative school-garden plot, if 160 F2 pea seeds from AaBb × AaBb follow the exact 9 : 3 : 3 : 1 ratio, about how many are yellow and round?'
            },
            explain: {
              vi: 'Kiểu hình vàng, trơn chiếm 9/16 tổng số hạt: (9/16) × 160 = 90 cây.',
              en: 'Yellow-round makes up 9/16 of the total: (9/16) × 160 = 90 plants.'
            },
            options: [
              { text: { vi: 'Khoảng 90 cây', en: 'About 90 plants' }, correct: true, feedback: { vi: 'Đúng! Kiểu hình vàng, trơn chiếm 9/16, nên (9/16) × 160 = 90 cây.', en: 'Right! Yellow-round is 9/16, so (9/16) × 160 = 90 plants.' } },
              { text: { vi: 'Khoảng 30 cây', en: 'About 30 plants' }, feedback: { vi: '30 cây (3/16 × 160) là số lượng dự kiến của vàng nhăn hoặc xanh trơn.', en: '30 plants (3/16 × 160) is the expected count for yellow-wrinkled or green-round.' } },
              { text: { vi: 'Khoảng 10 cây', en: 'About 10 plants' }, feedback: { vi: '10 cây (1/16 × 160) là số lượng dự kiến của xanh, vỏ nhăn.', en: '10 plants (1/16 × 160) is the expected count for green-wrinkled.' } },
              { text: { vi: 'Khoảng 120 cây', en: 'About 120 plants' }, feedback: { vi: '120 cây (3/4 × 160) là tổng tất cả các cây hạt vàng (cả trơn lẫn nhăn).', en: '120 plants (3/4 × 160) is the total yellow count (both round and wrinkled).' } }
            ]
          },
          {
            id: 'b9dh-a3',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Giải thích ngắn gọn vì sao trong cùng một gia đình hoặc cùng một lứa cây trồng giao phấn, các cá thể con thường mang nhiều tổ hợp tính trạng khác nhau.',
              en: 'Briefly explain why offspring from the same cross-pollinated crop or family often display many different trait combinations.'
            },
            explain: {
              vi: 'Liên hệ quy luật phân li độc lập và biến dị tổ hợp với đa dạng sinh học.',
              en: 'Connect independent assortment and recombinant variation to diversity.'
            },
            points: [
              { vi: 'Các cặp allele phân li độc lập tạo ra nhiều loại giao tử khác nhau.', en: 'Independent assortment of allele pairs generates many gamete types.' },
              { vi: 'Sự tổ hợp tự do giao tử khi thụ tinh tạo ra nhiều biến dị tổ hợp mới.', en: 'Random gamete union at fertilization produces new trait combinations.' }
            ],
            model: {
              vi: 'Khi tạo giao tử, các cặp allele quy định các tính trạng khác nhau phân li độc lập nên sinh ra nhiều loại giao tử. Trong thụ tinh, các giao tử tổ hợp ngẫu nhiên tạo ra nhiều biến dị tổ hợp, giúp đời con đa dạng và phong phú.',
              en: 'During gamete formation, allele pairs for different traits assort independently, creating many gamete types. Random fertilization recombines them into diverse trait combinations among offspring.'
            }
          }
        ]
      },

      review: {
        cards: [
          {
            id: 'b9dh-r1',
            front: { vi: 'Kết quả F2 của Mendel (556 hạt)', en: 'Mendel’s F2 counts (556 seeds)' },
            back: { vi: '315 vàng trơn : 108 vàng nhăn : 101 xanh trơn : 32 xanh nhăn (≈ 9 : 3 : 3 : 1).', en: '315 Y-round : 108 Y-wrinkled : 101 G-round : 32 G-wrinkled (≈ 9 : 3 : 3 : 1).' }
          },
          {
            id: 'b9dh-r2',
            front: { vi: 'Giao tử của F1 (AaBb)', en: 'Gametes of F1 (AaBb)' },
            back: { vi: '4 loại bằng nhau (mỗi loại 25%): AB, Ab, aB, ab.', en: '4 equal types (25% each): AB, Ab, aB, ab.' }
          },
          {
            id: 'b9dh-r3',
            front: { vi: 'Tích tỉ lệ hai cặp tính trạng', en: 'Product of two single ratios' },
            back: { vi: '(3 : 1) × (3 : 1) = 9 : 3 : 3 : 1.', en: '(3 : 1) × (3 : 1) = 9 : 3 : 3 : 1.' }
          },
          {
            id: 'b9dh-r4',
            front: { vi: 'Bảng Punnett 4×4 của AaBb × AaBb', en: '4×4 Punnett square (AaBb × AaBb)' },
            back: { vi: '16 kiểu tổ hợp, 9 kiểu gene, 4 kiểu hình (9 : 3 : 3 : 1).', en: '16 combinations, 9 genotypes, 4 phenotypes (9 : 3 : 3 : 1).' }
          },
          {
            id: 'b9dh-r5',
            front: { vi: 'Lai phân tích AaBb × aabb', en: 'Testcross AaBb × aabb' },
            back: { vi: 'Cho 4 kiểu hình với tỉ lệ bằng nhau 1 : 1 : 1 : 1.', en: 'Produces 4 phenotypes in an equal 1 : 1 : 1 : 1 ratio.' }
          },
          {
            id: 'b9dh-r6',
            front: { vi: 'Biến dị tổ hợp', en: 'Recombinant variation' },
            back: { vi: 'Kiểu hình mới khác bố mẹ (vàng nhăn, xanh trơn), tạo đa dạng sinh vật.', en: 'New non-parental phenotypes (Y-wrinkled, G-round) creating diversity.' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
