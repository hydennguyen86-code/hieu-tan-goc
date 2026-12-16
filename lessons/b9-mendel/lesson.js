/* [GPT] Đợt 7. Hình và câu hỏi tự soạn. */
(function (root) {
  'use strict';

  /* Added 12/12/2026 (idea only from OpenSciEd unit 8.3 "Inheritance and Variation of Traits", CC BY-NC 4.0: changing a parent's genotype; words and pictures our own) */
  /* AA × Aa Punnett square: gametes A, A across the top and A, a down the side; the four cells only show "?". */
  var T = root.KL.svg.t, card = root.KL.svg.card, INK = '#1e293b', ORANGE = '#ea580c', MUTED = '#64748b', GRID = { x: 120, y: 108, w: 80, h: 60 };
  var picParentAAQ = card(
    T(200, 28, 'AA × Aa', 'AA × Aa', { size: 20, weight: 800, fill: INK }) +
    T(200, 56, 'Giao tử: A, A', 'Gametes: A, A', { size: 18, weight: 700, fill: MUTED }) +
    ['A', 'A'].map(function (g, k) { return '<g class="men-top">' + T(GRID.x + GRID.w * (k + 0.5), GRID.y - 10, g, g, { size: 20, weight: 800, fill: '#b45309' }) + '</g>'; }).join('') +
    ['A', 'a'].map(function (g, k) { return '<g class="men-side">' + T(GRID.x - 16, GRID.y + GRID.h * (k + 0.5) + 7, g, g, { size: 20, weight: 800, fill: '#4d7c0f' }) + '</g>'; }).join('') +
    T(GRID.x - 60, GRID.y + GRID.h + 7, 'Aa', 'Aa', { size: 18, weight: 700, fill: MUTED }) +
    [0, 1].map(function (r) { return [0, 1].map(function (c) {
      return '<rect class="men-cell" x="' + (GRID.x + c * GRID.w) + '" y="' + (GRID.y + r * GRID.h) + '" width="' + GRID.w + '" height="' + GRID.h + '" fill="#fff7ed" stroke="' + MUTED + '" stroke-width="2"/>' +
        T(GRID.x + (c + 0.5) * GRID.w, GRID.y + (r + 0.5) * GRID.h + 7, '?', '?', { size: 20, weight: 800, fill: ORANGE });
    }).join(''); }).join('') +
    T(200, 262, 'Kiểu gene: ?', 'Genotypes: ?', { size: 19, weight: 800, fill: ORANGE }), 300);

  root.KL.registerLesson({
    "id": "b9-mendel",
    "version": 5,
    "minutes": 25,
    "summary": {
      "vi": "Khi hai cây đều cho hạt vàng, đời sau vẫn có thể có hạt xanh. Con thử phép lai một tính trạng.",
      "en": "Two yellow-seed parents can produce green seeds. Explore a single-trait cross."
    },
    "terms": [
      {
        "vi": "allele",
        "en": "allele"
      },
      {
        "vi": "kiểu gene",
        "en": "genotype"
      },
      {
        "vi": "kiểu hình",
        "en": "phenotype"
      },
      {
        "vi": "phân li",
        "en": "segregation"
      }
    ],
    "videos": [
      {
        "kind": "video",
        "lang": "vi",
        "source": "EmyeuKH",
        "verified": "2026-12-16",
        "title": {
          "vi": "Cách viết sơ đồ lai và dự đoán kiểu gene, kiểu hình",
          "en": "How to write Punnett crosses and predict offspring traits"
        },
        "url": "https://www.youtube.com/watch?v=1I0kM7Rml3s"
      },
      {
        "kind": "video",
        "lang": "vi",
        "source": "Học trực tuyến OLM",
        "verified": "2026-12-16",
        "title": {
          "vi": "Quy luật phân li, phép lai phân tích và phân li độc lập",
          "en": "Laws of segregation, test cross, and independent assortment"
        },
        "url": "https://www.youtube.com/watch?v=i5-3UuPYMdA"
      },
      {
        "kind": "video",
        "lang": "vi",
        "source": "BÀI HỌC THÚ VỊ",
        "verified": "2026-12-16",
        "title": {
          "vi": "Thí nghiệm lai hoa tím × hoa trắng và tỉ lệ F₂ 3:1",
          "en": "Purple vs white pea flower cross and 3:1 F2 ratio"
        },
        "url": "https://www.youtube.com/watch?v=b_xuiNI6KoY"
      },
      {
        "kind": "search",
        "lang": "en",
        "source": "YouTube",
        "title": {
          "vi": "Các quy luật di truyền của Mendel",
          "en": "Mendelian inheritance"
        },
        "url": "https://www.youtube.com/results?search_query=Mendelian%20inheritance"
      }
    ],
    "steps": {
      "hook": {
        "scenario": {
          "vi": "Hai cây đậu Hà Lan đều cho hạt vàng và đều có kiểu gene Aa.",
          "en": "Two pea plants have yellow seeds and genotype Aa."
        },
        "prompt": {
          "vi": "Trong phép lai Aa × Aa, vì sao có thể gặp hạt xanh?",
          "en": "Why can green seeds appear in an Aa × Aa cross?"
        },
        "figure": {
          "alt": {
            "vi": "Hai cây đều cho hạt vàng và cùng có kiểu gene Aa.",
            "en": "Both parents give yellow seeds and have genotype Aa."
          },
          "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"18\" fill=\"#f8fafc\"/><circle cx=\"115\" cy=\"100\" r=\"24\" fill=\"#fbbf24\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"115\" y=\"106\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">Aa</text><text x=\"200\" y=\"107\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"24\" font-weight=\"700\">×</text><circle cx=\"285\" cy=\"100\" r=\"24\" fill=\"#fbbf24\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"285\" y=\"106\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">Aa</text></svg>"
        },
        "options": [
          {
            "text": {
              "vi": "Đời con nhận a từ cả bố và mẹ",
              "en": "The offspring receives a from each parent"
            }
          },
          {
            "text": {
              "vi": "Hạt vàng đổi màu khi lớn",
              "en": "Yellow seeds change as they grow"
            }
          },
          {
            "text": {
              "vi": "Đời con chỉ nhận gene từ một bên",
              "en": "The offspring gets the gene from one parent"
            }
          }
        ],
        "answer": 0,
        "reveal": {
          "vi": "Hai allele a tạo kiểu gene aa, cho hạt xanh.",
          "en": "Two a alleles form aa and give a green seed."
        }
      },
      "explore": {
        "intro": {
          "vi": "Con chọn kiểu gene của hai cây. Xem giao tử ghép thành từng cặp rồi đếm kiểu hình.",
          "en": "Choose the parent genotypes. See how gametes pair and count the phenotypes."
        },
        "widget": "b9-mendel/cross-lab",
        "tasks": [
          {
            "id": "first",
            "text": {
              "vi": "Lai AA với aa để xem F₁.",
              "en": "Cross AA with aa to see the F₁."
            },
            "auto": true
          },
          {
            "id": "second",
            "text": {
              "vi": "Lai Aa với Aa để xem F₂.",
              "en": "Cross Aa with Aa to see the F₂."
            },
            "auto": true
          }
        ]
      },
      "why": {
        "blocks": [
          {
            "type": "chain",
            "items": [
              {
                "text": {
                  "vi": "Cây AA lai với cây aa cho F₁ đều Aa.",
                  "en": "Crossing AA with aa gives only Aa in the F₁ generation."
                },
                "alt": {
                  "vi": "Cây AA lai với cây aa cho F₁ đều Aa.",
                  "en": "Crossing AA with aa gives only Aa in the F₁ generation."
                },
                "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"18\" fill=\"#f8fafc\"/><circle cx=\"113\" cy=\"49\" r=\"24\" fill=\"#fbbf24\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"113\" y=\"55\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">AA</text><text x=\"200\" y=\"55\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"24\" font-weight=\"700\">×</text><circle cx=\"287\" cy=\"49\" r=\"24\" fill=\"#65a30d\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"287\" y=\"55\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">aa</text><path d=\"M200 71 V111 l-8 -9 m8 9 l8 -9\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"3\"/><circle cx=\"200\" cy=\"155\" r=\"24\" fill=\"#fbbf24\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"200\" y=\"161\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">Aa</text></svg>"
              },
              {
                "text": {
                  "vi": "Khi tạo giao tử, hai allele phân li. Mỗi giao tử nhận một allele.",
                  "en": "When gametes form, the two alleles separate. Each gamete gets one allele."
                },
                "alt": {
                  "vi": "Khi tạo giao tử, hai allele phân li. Mỗi giao tử nhận một allele.",
                  "en": "When gametes form, the two alleles separate. Each gamete gets one allele."
                },
                "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"18\" fill=\"#f8fafc\"/><circle cx=\"200\" cy=\"50\" r=\"24\" fill=\"#fbbf24\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"200\" y=\"56\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">Aa</text><path d=\"M200 80 V104 M116 135 V104 H284 V135\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"3\"/><circle cx=\"116\" cy=\"161\" r=\"24\" fill=\"#e0f2fe\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"116\" y=\"167\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">A</text><circle cx=\"284\" cy=\"161\" r=\"24\" fill=\"#e0f2fe\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"284\" y=\"167\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">a</text></svg>"
              }
            ]
          },
          {
            "type": "chain",
            "items": [
              {
                "text": {
                  "vi": "Cho F₁ (Aa) giao phấn, F₂ có tỉ lệ kiểu gene 1 AA : 2 Aa : 1 aa.",
                  "en": "Crossing F₁ (Aa) plants gives an F₂ genotype ratio of 1 AA : 2 Aa : 1 aa."
                },
                "alt": {
                  "vi": "Cho F₁ (Aa) giao phấn, F₂ có tỉ lệ kiểu gene 1 AA : 2 Aa : 1 aa.",
                  "en": "Crossing F₁ (Aa) plants gives an F₂ genotype ratio of 1 AA : 2 Aa : 1 aa."
                },
                "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"18\" fill=\"#f8fafc\"/><path d=\"M110 74 H290 V200 H110 Z M200 74 V200 M110 139 H290\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"155\" y=\"62\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">A</text><text x=\"245\" y=\"62\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">a</text><text x=\"91\" y=\"111\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">A</text><text x=\"91\" y=\"171\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">a</text><circle cx=\"155\" cy=\"109\" r=\"24\" fill=\"#fbbf24\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"155\" y=\"115\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">AA</text><circle cx=\"245\" cy=\"109\" r=\"24\" fill=\"#fbbf24\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"245\" y=\"115\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">Aa</text><circle cx=\"155\" cy=\"169\" r=\"24\" fill=\"#fbbf24\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"155\" y=\"175\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">Aa</text><circle cx=\"245\" cy=\"169\" r=\"24\" fill=\"#65a30d\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"245\" y=\"175\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">aa</text></svg>"
              },
              {
                "text": {
                  "vi": "Vì A trội hoàn toàn, kiểu hình dự kiến là ba vàng, một xanh.",
                  "en": "With complete dominance, the expected phenotype ratio is three yellow to one green."
                },
                "alt": {
                  "vi": "Vì A trội hoàn toàn, kiểu hình dự kiến là ba vàng, một xanh.",
                  "en": "With complete dominance, the expected phenotype ratio is three yellow to one green."
                },
                "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"18\" fill=\"#f8fafc\"/><circle cx=\"86\" cy=\"113\" r=\"24\" fill=\"#fbbf24\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"86\" y=\"119\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">AA</text><circle cx=\"162\" cy=\"113\" r=\"24\" fill=\"#fbbf24\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"162\" y=\"119\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">Aa</text><circle cx=\"238\" cy=\"113\" r=\"24\" fill=\"#fbbf24\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"238\" y=\"119\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">Aa</text><circle cx=\"314\" cy=\"113\" r=\"24\" fill=\"#65a30d\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"314\" y=\"119\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">aa</text><text x=\"200\" y=\"174\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"24\" font-weight=\"700\">3 : 1</text></svg>"
              }
            ]
          },
          {
            "type": "callout",
            "kind": "myth",
            "text": {
              "vi": "Allele lặn vẫn có thể truyền sang đời sau, ngay cả khi tính trạng lặn không biểu hiện.",
              "en": "A recessive allele can pass to offspring even when its trait is hidden."
            }
          },
          {
            "type": "callout",
            "kind": "myth",
            "text": {
              "vi": "Tỉ lệ 3 : 1 là tỉ lệ dự kiến. Mỗi nhóm bốn hạt không nhất thiết có đúng một hạt xanh.",
              "en": "The 3 : 1 ratio is an expectation. Each set of four seeds need not contain exactly one green seed."
            }
          },
          {
            "type": "callout",
            "kind": "model",
            "text": {
              "vi": "Mô hình xét một gene với hai allele và trội hoàn toàn. Nhiều tính trạng thực tế phức tạp hơn.",
              "en": "The model considers one gene with two alleles and complete dominance. Many real traits are more complex."
            }
          },
          {
            "type": "check",
            "question": {
              "id": "check-gamete",
              "type": "mcq",
              "kind": "explain",
              "prompt": {
                "vi": "Mỗi giao tử của cây Aa nhận gì?",
                "en": "What does each gamete from an Aa plant receive?"
              },
              "explain": {
                "vi": "Hai allele phân li khi tạo giao tử.",
                "en": "The two alleles separate when gametes form."
              },
              "options": [
                {
                  "text": {
                    "vi": "Một allele A hoặc a",
                    "en": "One allele, A or a"
                  },
                  "feedback": {
                    "vi": "Hai allele phân li khi tạo giao tử.",
                    "en": "The two alleles separate when gametes form."
                  },
                  "correct": true
                },
                {
                  "text": {
                    "vi": "Cả hai allele A và a",
                    "en": "Both alleles A and a"
                  },
                  "feedback": {
                    "vi": "Mỗi giao tử chỉ mang một allele của cặp đang xét.",
                    "en": "Each gamete carries just one allele of the pair."
                  }
                },
                {
                  "text": {
                    "vi": "Chỉ allele trội A",
                    "en": "Only the dominant allele A"
                  },
                  "feedback": {
                    "vi": "Cả A và a đều có thể đi vào giao tử.",
                    "en": "Either A or a can go into a gamete."
                  }
                }
              ]
            }
          }
        ]
      },
      "summary": {
        "figure": {
          "alt": {
            "vi": "Khi hai cây đều cho hạt vàng, đời sau vẫn có thể có hạt xanh. Con thử phép lai một tính trạng.",
            "en": "Two yellow-seed parents can produce green seeds. Explore a single-trait cross."
          },
          "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"18\" fill=\"#f8fafc\"/><rect x=\"124\" y=\"13\" width=\"152\" height=\"42\" rx=\"12\" fill=\"#ddd6fe\"/><text x=\"200\" y=\"40\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"21\" font-weight=\"700\">Mendel</text><path d=\"M200 54 V75 H68 V93\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"2\"/><rect x=\"6\" y=\"93\" width=\"124\" height=\"117\" rx=\"10\" fill=\"#fff\" stroke=\"#cbd5e1\"/><g transform=\"translate(10 96) scale(.29)\"><circle cx=\"113\" cy=\"49\" r=\"24\" fill=\"#fbbf24\" stroke=\"#334155\" stroke-width=\"2\"/><circle cx=\"287\" cy=\"49\" r=\"24\" fill=\"#65a30d\" stroke=\"#334155\" stroke-width=\"2\"/><path d=\"M200 71 V111 l-8 -9 m8 9 l8 -9\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"3\"/><circle cx=\"200\" cy=\"155\" r=\"24\" fill=\"#fbbf24\" stroke=\"#334155\" stroke-width=\"2\"/></g><text x=\"68\" y=\"174\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">F₁</text><path d=\"M200 54 V75 H200 V93\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"2\"/><rect x=\"138\" y=\"93\" width=\"124\" height=\"117\" rx=\"10\" fill=\"#fff\" stroke=\"#cbd5e1\"/><g transform=\"translate(142 96) scale(.29)\"><path d=\"M110 74 H290 V200 H110 Z M200 74 V200 M110 139 H290\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"2\"/><circle cx=\"155\" cy=\"109\" r=\"24\" fill=\"#fbbf24\" stroke=\"#334155\" stroke-width=\"2\"/><circle cx=\"245\" cy=\"109\" r=\"24\" fill=\"#fbbf24\" stroke=\"#334155\" stroke-width=\"2\"/><circle cx=\"155\" cy=\"169\" r=\"24\" fill=\"#fbbf24\" stroke=\"#334155\" stroke-width=\"2\"/><circle cx=\"245\" cy=\"169\" r=\"24\" fill=\"#65a30d\" stroke=\"#334155\" stroke-width=\"2\"/></g><text class=\"vi\" x=\"200\" y=\"174\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">Kiểu gene</text><text class=\"en\" x=\"200\" y=\"198\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"16\" font-weight=\"700\">Genotype</text><path d=\"M200 54 V75 H332 V93\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"2\"/><rect x=\"270\" y=\"93\" width=\"124\" height=\"117\" rx=\"10\" fill=\"#fff\" stroke=\"#cbd5e1\"/><g transform=\"translate(274 96) scale(.29)\"><circle cx=\"86\" cy=\"113\" r=\"24\" fill=\"#fbbf24\" stroke=\"#334155\" stroke-width=\"2\"/><circle cx=\"162\" cy=\"113\" r=\"24\" fill=\"#fbbf24\" stroke=\"#334155\" stroke-width=\"2\"/><circle cx=\"238\" cy=\"113\" r=\"24\" fill=\"#fbbf24\" stroke=\"#334155\" stroke-width=\"2\"/><circle cx=\"314\" cy=\"113\" r=\"24\" fill=\"#65a30d\" stroke=\"#334155\" stroke-width=\"2\"/></g><text class=\"vi\" x=\"332\" y=\"174\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">Kiểu hình</text><text class=\"en\" x=\"332\" y=\"198\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"16\" font-weight=\"700\">Phenotype</text></svg>"
        },
        "keyPoints": [
          {
            "text": {
              "vi": "Cây AA lai với cây aa cho F₁ đều Aa.",
              "en": "Crossing AA with aa gives only Aa in the F₁ generation."
            },
            "alt": {
              "vi": "Cây AA lai với cây aa cho F₁ đều Aa.",
              "en": "Crossing AA with aa gives only Aa in the F₁ generation."
            },
            "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"18\" fill=\"#f8fafc\"/><circle cx=\"113\" cy=\"49\" r=\"24\" fill=\"#fbbf24\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"113\" y=\"55\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">AA</text><text x=\"200\" y=\"55\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"24\" font-weight=\"700\">×</text><circle cx=\"287\" cy=\"49\" r=\"24\" fill=\"#65a30d\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"287\" y=\"55\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">aa</text><path d=\"M200 71 V111 l-8 -9 m8 9 l8 -9\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"3\"/><circle cx=\"200\" cy=\"155\" r=\"24\" fill=\"#fbbf24\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"200\" y=\"161\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">Aa</text></svg>"
          },
          {
            "text": {
              "vi": "Kiểu gene F₂ có tỉ lệ 1 : 2 : 1.",
              "en": "The F₂ genotype ratio is 1 : 2 : 1."
            },
            "alt": {
              "vi": "Cho F₁ (Aa) giao phấn, F₂ có tỉ lệ kiểu gene 1 AA : 2 Aa : 1 aa.",
              "en": "Crossing F₁ (Aa) plants gives an F₂ genotype ratio of 1 AA : 2 Aa : 1 aa."
            },
            "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"18\" fill=\"#f8fafc\"/><path d=\"M110 74 H290 V200 H110 Z M200 74 V200 M110 139 H290\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"155\" y=\"62\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">A</text><text x=\"245\" y=\"62\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">a</text><text x=\"91\" y=\"111\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">A</text><text x=\"91\" y=\"171\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">a</text><circle cx=\"155\" cy=\"109\" r=\"24\" fill=\"#fbbf24\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"155\" y=\"115\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">AA</text><circle cx=\"245\" cy=\"109\" r=\"24\" fill=\"#fbbf24\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"245\" y=\"115\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">Aa</text><circle cx=\"155\" cy=\"169\" r=\"24\" fill=\"#fbbf24\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"155\" y=\"175\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">Aa</text><circle cx=\"245\" cy=\"169\" r=\"24\" fill=\"#65a30d\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"245\" y=\"175\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">aa</text></svg>"
          },
          {
            "text": {
              "vi": "Vì A trội hoàn toàn, kiểu hình dự kiến là ba vàng, một xanh.",
              "en": "With complete dominance, the expected phenotype ratio is three yellow to one green."
            },
            "alt": {
              "vi": "Vì A trội hoàn toàn, kiểu hình dự kiến là ba vàng, một xanh.",
              "en": "With complete dominance, the expected phenotype ratio is three yellow to one green."
            },
            "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"18\" fill=\"#f8fafc\"/><circle cx=\"86\" cy=\"113\" r=\"24\" fill=\"#fbbf24\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"86\" y=\"119\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">AA</text><circle cx=\"162\" cy=\"113\" r=\"24\" fill=\"#fbbf24\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"162\" y=\"119\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">Aa</text><circle cx=\"238\" cy=\"113\" r=\"24\" fill=\"#fbbf24\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"238\" y=\"119\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">Aa</text><circle cx=\"314\" cy=\"113\" r=\"24\" fill=\"#65a30d\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"314\" y=\"119\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">aa</text><text x=\"200\" y=\"174\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"24\" font-weight=\"700\">3 : 1</text></svg>"
          }
        ],
        "links": [
          {
            "lesson": "b7-reproduction",
            "note": {
              "vi": "Sinh sản hữu tính tạo giao tử đực và cái — mỗi giao tử mang một allele từ bố hoặc mẹ.",
              "en": "Sexual reproduction forms male and female gametes — each carries one allele from a parent."
            }
          },
          {
            "lesson": "m7-probability",
            "note": {
              "vi": "Tỉ lệ 3 : 1 là xác suất dự kiến (1/4 hạt xanh), nên mẫu nhỏ bốn hạt có thể ra khác.",
              "en": "The 3 : 1 ratio is an expected probability (1/4 green), so a small sample of four seeds can vary."
            }
          }
        ]
      },
      "practice": {
        "questions": [
          {
            "id": "unknown-yellow",
            "type": "mcq",
            "kind": "explain",
            "prompt": {
              "vi": "Cây hạt vàng chưa biết kiểu gene lai với cây aa. Đời con 100% hạt vàng. Cây hạt vàng có kiểu gene gì?",
              "en": "A yellow-seeded plant of unknown genotype is crossed with an aa plant. All offspring have yellow seeds. What is the yellow plant's genotype?"
            },
            "explain": {
              "vi": "Đây là phép lai phân tích. Cây aa chỉ cho giao tử a, nên đời con toàn vàng khi cây kia chỉ cho giao tử A.",
              "en": "This is a test cross. The aa plant only gives a gametes, so all offspring are yellow only if the other plant only gives A gametes."
            },
            "options": [
              {
                "text": {
                  "vi": "AA (đồng hợp)",
                  "en": "AA (homozygous)"
                },
                "feedback": {
                  "vi": "Cây AA chỉ cho giao tử A, nên mọi cây con là Aa, hạt vàng.",
                  "en": "An AA plant only gives A gametes, so every offspring is Aa with yellow seeds."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "Aa (dị hợp)",
                  "en": "Aa (heterozygous)"
                },
                "feedback": {
                  "vi": "Cây Aa lai với aa sẽ cho khoảng 1 vàng : 1 xanh.",
                  "en": "Aa crossed with aa gives about 1 yellow : 1 green."
                }
              },
              {
                "text": {
                  "vi": "aa (đồng hợp lặn)",
                  "en": "aa (homozygous recessive)"
                },
                "feedback": {
                  "vi": "Cây aa có hạt xanh, không phải hạt vàng.",
                  "en": "An aa plant has green seeds, not yellow ones."
                }
              }
            ]
          },
          {
            "id": "hidden",
            "type": "mcq",
            "kind": "find-error",
            "prompt": {
              "vi": "Một bạn nói hạt vàng Aa đã mất allele a. Bạn ấy sai ở đâu?",
              "en": "A friend says an Aa yellow seed has lost allele a. What is wrong?"
            },
            "explain": {
              "vi": "Tính trạng lặn không biểu hiện ở Aa, nhưng allele a vẫn có mặt.",
              "en": "The recessive trait is hidden in Aa, but allele a remains."
            },
            "options": [
              {
                "text": {
                  "vi": "Aa vẫn mang allele a",
                  "en": "Aa still carries allele a"
                },
                "feedback": {
                  "vi": "Tính trạng lặn không biểu hiện ở Aa, nhưng allele a vẫn có mặt.",
                  "en": "The recessive trait is hidden in Aa, but allele a remains."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "Aa chỉ còn allele A",
                  "en": "Aa only has allele A left"
                },
                "feedback": {
                  "vi": "Kí hiệu Aa ghi cả allele A và allele a.",
                  "en": "The notation Aa lists both allele A and allele a."
                }
              },
              {
                "text": {
                  "vi": "a biến thành allele A",
                  "en": "a turns into allele A"
                },
                "feedback": {
                  "vi": "Trội hoàn toàn mô tả kiểu hình, không làm allele này biến thành allele kia.",
                  "en": "Complete dominance describes the phenotype. It does not change one allele into another."
                }
              }
            ]
          },
          {
            "id": "test-cross",
            "type": "mcq",
            "kind": "what-if",
            "prompt": {
              "vi": "Nếu lai cây Aa với cây aa thì kiểu hình có tỉ lệ dự kiến nào?",
              "en": "What phenotype ratio is expected when Aa is crossed with aa?"
            },
            "explain": {
              "vi": "Cây aa cho giao tử a. Cây Aa cho A hoặc a, nên đời con là Aa hoặc aa.",
              "en": "The aa parent gives a. The Aa parent gives A or a, so the offspring are Aa or aa."
            },
            "options": [
              {
                "text": {
                  "vi": "Một vàng, một xanh",
                  "en": "One yellow to one green"
                },
                "feedback": {
                  "vi": "Cây aa cho giao tử a. Cây Aa cho A hoặc a, nên đời con là Aa hoặc aa.",
                  "en": "The aa parent gives a. The Aa parent gives A or a, so the offspring are Aa or aa."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "Ba vàng, một xanh",
                  "en": "Three yellow to one green"
                },
                "feedback": {
                  "vi": "Tỉ lệ đó ứng với hai bố mẹ đều Aa trong mô hình này.",
                  "en": "That ratio requires two Aa parents in this model."
                }
              },
              {
                "text": {
                  "vi": "Chỉ có hạt vàng",
                  "en": "Only yellow seeds"
                },
                "feedback": {
                  "vi": "Khi hai giao tử đều mang a, con có kiểu gene aa và hạt xanh.",
                  "en": "Two a gametes produce aa, which gives green seeds."
                }
              }
            ]
          },
          {
            "id": "ratio",
            "type": "mcq",
            "kind": "explain",
            "prompt": {
              "vi": "Vì sao cả AA và Aa đều cho hạt vàng?",
              "en": "Why do both AA and Aa give yellow seeds?"
            },
            "explain": {
              "vi": "Trong ví dụ này, chỉ cần có A thì kiểu hình vàng đã xuất hiện.",
              "en": "One copy of A is enough to give yellow in this example."
            },
            "options": [
              {
                "text": {
                  "vi": "A trội hoàn toàn so với a",
                  "en": "A is completely dominant over a"
                },
                "feedback": {
                  "vi": "Trong ví dụ này, chỉ cần có A thì kiểu hình vàng đã xuất hiện.",
                  "en": "One copy of A is enough to give yellow in this example."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "a bị loại khỏi cây Aa",
                  "en": "a is lost from the Aa plant"
                },
                "feedback": {
                  "vi": "Cây Aa vẫn mang allele a và có thể truyền cho đời sau.",
                  "en": "An Aa plant still carries a and can pass it on."
                }
              },
              {
                "text": {
                  "vi": "Màu hạt theo cây mẹ",
                  "en": "Colour comes from the mother"
                },
                "feedback": {
                  "vi": "Con nhận một allele từ mỗi cây bố mẹ.",
                  "en": "Offspring receive one allele from each parent."
                }
              }
            ]
          },
          { "id": "b9-men-whatif-parent-dominant", "type": "mcq", "kind": "what-if",
            "prompt": { "vi": "Lai Aa × Aa cho F₂ có 1 AA : 2 Aa : 1 aa. Nếu đổi một cây bố mẹ thành AA (AA × Aa), tỉ lệ kiểu gene đời con là gì?", "en": "Crossing Aa × Aa gives F₂ with 1 AA : 2 Aa : 1 aa. If one parent changes to AA (AA × Aa), what is the offspring genotype ratio?" },
            "figure": { "svg": picParentAAQ, "alt": { "vi": "Bảng tổ hợp phép lai AA với Aa có hàng giao tử A, A và cột giao tử A, a, bốn ô kết quả để dấu hỏi.", "en": "Punnett square for AA × Aa with gametes A, A across the top and A, a down the side, leaving four cells as question marks." } },
            "options": [
              { "text": { "vi": "1 AA : 1 Aa", "en": "1 AA : 1 Aa" }, "correct": true,
                "feedback": { "vi": "Đúng! Bảng giao tử A, A ghép với A, a cho 2 ô AA và 2 ô Aa, tức tỉ lệ kiểu gene 1 AA : 1 Aa.", "en": "Right! Pairing gametes A, A with A, a gives 2 AA and 2 Aa boxes, a 1 AA : 1 Aa genotype ratio." } },
              { "text": { "vi": "1 AA : 2 Aa : 1 aa", "en": "1 AA : 2 Aa : 1 aa" },
                "feedback": { "vi": "Tỉ lệ 1 AA : 2 Aa : 1 aa chỉ có khi cả hai cây bố mẹ đều là Aa. Cây AA không tạo giao tử a.", "en": "A 1 AA : 2 Aa : 1 aa ratio only happens when both parents are Aa. The AA parent makes no a gametes." } },
              { "text": { "vi": "100% AA", "en": "100% AA" },
                "feedback": { "vi": "Cây Aa vẫn góp giao tử a cho một nửa số cây con, tạo ra 50% Aa chứ không phải 100% AA.", "en": "The Aa parent still gives an a gamete to half the offspring, producing 50% Aa rather than 100% AA." } }
            ],
            "explain": { "vi": "Hàng giao tử A, A ghép với cột giao tử A, a, được 2 ô AA và 2 ô Aa. Không có aa, nên 100% hạt vàng.", "en": "Top gametes A, A paired with side gametes A, a give 2 AA and 2 Aa boxes. With no aa, 100% of seeds are yellow." } }
        ]
      },
      "apply": {
        "intro": {
          "vi": "Con thử dùng điều vừa học trong các tình huống sau.",
          "en": "Use what you learned in these situations."
        },
        "questions": [
          {
            "id": "green",
            "type": "mcq",
            "kind": "real-world",
            "prompt": {
              "vi": "Trong phép lai Aa × Aa, vì sao có thể gặp hạt xanh?",
              "en": "Why can green seeds appear in an Aa × Aa cross?"
            },
            "explain": {
              "vi": "Hai allele a tạo kiểu gene aa, cho hạt xanh.",
              "en": "Two a alleles form aa and give a green seed."
            },
            "options": [
              {
                "text": {
                  "vi": "Đời con nhận a từ cả bố và mẹ",
                  "en": "The offspring receives a from each parent"
                },
                "feedback": {
                  "vi": "Hai allele a tạo kiểu gene aa, cho hạt xanh.",
                  "en": "Two a alleles form aa and give a green seed."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "Hạt vàng đổi màu khi lớn",
                  "en": "Yellow seeds change as they grow"
                },
                "feedback": {
                  "vi": "Màu hạt xanh ở đây do kiểu gene aa.",
                  "en": "The green colour here comes from genotype aa."
                }
              },
              {
                "text": {
                  "vi": "Đời con chỉ nhận gene từ một bên",
                  "en": "The offspring gets the gene from one parent"
                },
                "feedback": {
                  "vi": "Mỗi bên góp một allele vào cặp.",
                  "en": "Each parent contributes one allele to the pair."
                }
              }
            ]
          },
          {
            "id": "sample",
            "type": "mcq",
            "kind": "connect",
            "figure": {
              "alt": {
                "vi": "Sơ đồ nối Sinh sản hữu tính (giao tử A, a) và Xác suất (1/4 hạt xanh) với phép lai Aa × Aa.",
                "en": "Diagram linking sexual reproduction (gametes A, a) and probability (1/4 green) to the Aa × Aa cross."
              },
              "svg": "<svg viewBox=\"0 0 400 530\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"530\" rx=\"18\" fill=\"#f8fafc\"/><rect x=\"14\" y=\"14\" width=\"372\" height=\"128\" rx=\"12\" fill=\"#dcfce7\" stroke=\"#15803d\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#14532d\" font-weight=\"700\" y=\"46\" font-size=\"22\">Sinh sản hữu tính</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#14532d\" font-weight=\"700\" y=\"69\" font-size=\"18\">Sexual reproduction</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#166534\" y=\"103\" font-size=\"22\">Mỗi giao tử: A hoặc a</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#166534\" y=\"126\" font-size=\"18\">Each gamete: A or a</text></g><rect x=\"14\" y=\"152\" width=\"372\" height=\"128\" rx=\"12\" fill=\"#dbeafe\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1e3a8a\" font-weight=\"700\" y=\"184\" font-size=\"22\">Xác suất (Toán 7)</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1e3a8a\" font-weight=\"700\" y=\"207\" font-size=\"18\">Probability (Math 7)</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1e40af\" y=\"241\" font-size=\"22\">Khả năng aa = 1/4</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1e40af\" y=\"264\" font-size=\"18\">Chance of aa = 1/4</text></g><path d=\"M200,286 L200,314 M193,305 L200,314 L207,305\" fill=\"none\" stroke=\"#475569\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"320\" width=\"372\" height=\"196\" rx=\"14\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"2\"/><circle cx=\"104\" cy=\"364\" r=\"27\" fill=\"#fbbf24\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"104\" y=\"372\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"22\" font-weight=\"700\">AA</text><circle cx=\"168\" cy=\"364\" r=\"27\" fill=\"#fbbf24\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"168\" y=\"372\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"22\" font-weight=\"700\">Aa</text><circle cx=\"232\" cy=\"364\" r=\"27\" fill=\"#fbbf24\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"232\" y=\"372\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"22\" font-weight=\"700\">Aa</text><circle cx=\"296\" cy=\"364\" r=\"27\" fill=\"#65a30d\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"296\" y=\"372\" text-anchor=\"middle\" fill=\"#ffffff\" font-size=\"22\" font-weight=\"700\">aa</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#78350f\" font-weight=\"700\" y=\"424\" font-size=\"22\">3 : 1 là tỉ lệ dự kiến</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#78350f\" font-weight=\"700\" y=\"447\" font-size=\"18\">3 : 1 is the expected ratio</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#92400e\" y=\"478\" font-size=\"22\">4 hạt thực tế có thể khác</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#92400e\" y=\"501\" font-size=\"18\">4 real seeds may vary</text></g></svg>"
            },
            "prompt": {
              "vi": "Gieo bốn hạt từ phép lai Aa × Aa, có chắc gặp đúng một hạt xanh không?",
              "en": "Are exactly one in four seeds guaranteed to be green after an Aa × Aa cross?"
            },
            "explain": {
              "vi": "Với mẫu nhỏ, số hạt xanh có thể khác tỉ lệ dự kiến.",
              "en": "Small samples can differ from the expected ratio."
            },
            "options": [
              {
                "text": {
                  "vi": "Không, đó là tỉ lệ dự kiến",
                  "en": "No, it is an expected ratio"
                },
                "feedback": {
                  "vi": "Với mẫu nhỏ, số hạt xanh có thể khác tỉ lệ dự kiến.",
                  "en": "Small samples can differ from the expected ratio."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "Có, cứ bốn hạt là một xanh",
                  "en": "Yes, every four includes one green"
                },
                "feedback": {
                  "vi": "Các ô trong bảng chỉ cho biết khả năng, không phải thứ tự hạt.",
                  "en": "The boxes show possibilities, not the order of the seeds."
                }
              },
              {
                "text": {
                  "vi": "Không, tất cả đều vàng",
                  "en": "No, every seed will be yellow"
                },
                "feedback": {
                  "vi": "Cả hai cây đều có thể góp allele a, tạo hạt xanh.",
                  "en": "Both plants may contribute a, giving green seeds."
                }
              }
            ]
          }
        ]
      },
      "review": {
        "cards": [
          {
            "id": "first",
            "front": {
              "vi": "AA lai aa cho đời con nào?",
              "en": "What offspring does AA crossed with aa give?"
            },
            "back": {
              "vi": "F₁ đều Aa. Nếu A trội hoàn toàn, mọi cây F₁ biểu hiện tính trạng trội.",
              "en": "All F₁ are Aa. If A is completely dominant, they all show the dominant trait."
            }
          },
          {
            "id": "sep",
            "front": {
              "vi": "Hai allele phân li khi nào?",
              "en": "When do the two alleles segregate?"
            },
            "back": {
              "vi": "Khi tạo giao tử, mỗi giao tử nhận một allele của cặp.",
              "en": "During gamete formation, each gamete gets one allele of the pair."
            }
          },
          {
            "id": "geno",
            "front": {
              "vi": "Aa × Aa cho tỉ lệ kiểu gene nào?",
              "en": "What genotype ratio comes from Aa × Aa?"
            },
            "back": {
              "vi": "Tỉ lệ dự kiến là 1 AA : 2 Aa : 1 aa.",
              "en": "The expected ratio is 1 AA : 2 Aa : 1 aa."
            }
          },
          {
            "id": "pheno",
            "front": {
              "vi": "Vì sao tỉ lệ kiểu hình là 3 : 1?",
              "en": "Why is the phenotype ratio 3 : 1?"
            },
            "back": {
              "vi": "AA và Aa biểu hiện kiểu hình trội. Chỉ aa biểu hiện kiểu hình lặn.",
              "en": "AA and Aa show the dominant phenotype. Only aa shows the recessive phenotype."
            }
          },
          {
            "id": "sample",
            "front": {
              "vi": "Tỉ lệ dự kiến có đúng cho từng nhóm bốn hạt không?",
              "en": "Does the expected ratio hold for each group of four seeds?"
            },
            "back": {
              "vi": "Số hạt xanh trong một nhóm nhỏ có thể khác dự kiến.",
              "en": "The number of green seeds in a small group may differ from the expectation."
            }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("b9-mendel", [
 {
  "q": "unknown-yellow",
  "img": "yellow-pea-seeds",
  "h": 225,
  "alt": {
   "vi": "Một nhúm hạt đậu Hà Lan tròn màu vàng đặt cạnh một quả đậu xanh tươi trên mặt bàn gỗ sạch.",
   "en": "A small pile of smooth round yellow garden pea seeds next to a fresh green pea pod on a wooden table."
  }
 },
 {
  "q": "green",
  "img": "yellow-and-green-peas",
  "h": 225,
  "alt": {
   "vi": "Một quả đậu Hà Lan tách vỏ đặt trên bàn gỗ, bên cạnh có cả những hạt đậu tròn màu vàng và hạt đậu tròn màu xanh.",
   "en": "A split open green pea pod on a wooden table beside a small mixed group of round yellow and green pea seeds."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
