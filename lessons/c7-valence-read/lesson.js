(function () {
  'use strict';

  var lesson = {
    "id": "c7-valence-read",
    "version": 3,
    "minutes": 12,
    "summary": {
      "vi": "Tìm hoá trị từ công thức.",
      "en": "Find valency from a formula."
    },
    "terms": [
      {
        "vi": "hoá trị",
        "en": "valency"
      },
      {
        "vi": "chỉ số",
        "en": "subscript"
      },
      {
        "vi": "công thức hoá học",
        "en": "chemical formula"
      }
    ],
    "videos": [
      {
        "kind": "video",
        "lang": "vi",
        "source": "KHO KIẾN THỨC PHỔ THÔNG",
        "verified": "2026-12-16",
        "title": {
          "vi": "Đọc hoá trị từ công thức và mẹo ghi nhớ",
          "en": "Reading valency from a formula, with memory tips"
        },
        "url": "https://www.youtube.com/watch?v=Ejo-dR4szBs"
      },
      {
        "kind": "video",
        "lang": "vi",
        "source": "Học trực tuyến OLM",
        "verified": "2026-12-16",
        "title": {
          "vi": "Hoá trị là gì, quy tắc hoá trị",
          "en": "What valency is, and the valency rule"
        },
        "url": "https://www.youtube.com/watch?v=pb1wA4aqkLw"
      },
      {
        "kind": "video",
        "lang": "vi",
        "source": "BÀI GIẢNG KHOA HỌC TỰ NHIÊN",
        "verified": "2026-12-16",
        "title": {
          "vi": "Lấy H và O làm mốc để tìm hoá trị",
          "en": "Using H and O as reference to find valency"
        },
        "url": "https://www.youtube.com/watch?v=rBFChukBYBk"
      },
      {
        "kind": "search",
        "lang": "en",
        "source": "YouTube",
        "title": {
          "vi": "Tìm hoá trị từ công thức",
          "en": "Find valency from a formula"
        },
        "url": "https://www.youtube.com/results?search_query=Find+valency+from+a+formula+valency"
      }
    ],
    "steps": {
      "hook": {
        "scenario": {
          "vi": "Trên hai thẻ mẫu có Cu₂O và CuO.",
          "en": "Two sample labels read Cu₂O and CuO."
        },
        "prompt": {
          "vi": "Cu có hoá trị giống nhau trên hai thẻ không?",
          "en": "Does Cu have the same valency on both labels?"
        },
        "options": [
          {
            "text": {
              "vi": "Giống nhau",
              "en": "The same"
            }
          },
          {
            "text": {
              "vi": "Khác nhau",
              "en": "Different"
            }
          }
        ],
        "answer": 1,
        "reveal": {
          "vi": "Cu có hoá trị I trong Cu₂O và II trong CuO.",
          "en": "Cu has valency I in Cu₂O and II in CuO."
        }
      },
      "explore": {
        "intro": {
          "vi": "Chọn hoá trị để làm cho tổng hai phía bằng nhau.",
          "en": "Choose a valency that makes the two totals equal."
        },
        "widget": "c7-valence-read/balance",
        "props": {
          "cases": [
            {
              "id": "cu",
              "auto": true,
              "text": {
                "vi": "Ở Cu₂O, chọn hoá trị của Cu.",
                "en": "For Cu₂O, choose the valency of Cu."
              },
              "formula": "Cu₂O",
              "left": [
                2,
                "Cu",
                0
              ],
              "right": [
                1,
                "O",
                2
              ],
              "options": [
                1,
                2,
                3
              ]
            },
            {
              "id": "fe",
              "auto": true,
              "text": {
                "vi": "Ở Fe₂O₃, chọn hoá trị của Fe.",
                "en": "For Fe₂O₃, choose the valency of Fe."
              },
              "formula": "Fe₂O₃",
              "left": [
                2,
                "Fe",
                0
              ],
              "right": [
                3,
                "O",
                2
              ],
              "options": [
                2,
                3,
                6
              ]
            }
          ]
        },
        "tasks": [
          {
            "id": "cu",
            "auto": true,
            "text": {
              "vi": "Ở Cu₂O, chọn hoá trị của Cu.",
              "en": "For Cu₂O, choose the valency of Cu."
            }
          },
          {
            "id": "fe",
            "auto": true,
            "text": {
              "vi": "Ở Fe₂O₃, chọn hoá trị của Fe.",
              "en": "For Fe₂O₃, choose the valency of Fe."
            }
          }
        ]
      },
      "why": {
        "blocks": [
          {
            "type": "chain",
            "title": {
              "vi": "Tìm hoá trị",
              "en": "Find valency"
            },
            "items": []
          },
          {
            "type": "callout",
            "kind": "model",
            "text": {
              "vi": "Hai tổng là mô hình đếm để xét tỉ lệ. Chúng không vẽ hình dạng phân tử hay mạng tinh thể.",
              "en": "The totals are a counting model for ratios, not a drawing of a molecule or crystal."
            }
          },
          {
            "type": "callout",
            "kind": "myth",
            "text": {
              "vi": "Chỉ số đếm nguyên tử. Hoá trị là số liên kết theo mô hình đang học.",
              "en": "A subscript counts atoms. Valency describes bonding in this model."
            }
          },
          {
            "type": "callout",
            "kind": "myth",
            "text": {
              "vi": "Cùng một nguyên tố có thể có hoá trị khác nhau trong các hợp chất khác nhau.",
              "en": "An element can have different valencies in different compounds."
            }
          },
          {
            "type": "check",
            "question": {
              "id": "c-mgo",
              "type": "mcq",
              "kind": "explain",
              "prompt": {
                "vi": "Trong MgO, O có hoá trị II. Mg có hoá trị mấy?",
                "en": "In MgO, O has valency II. What is the valency of Mg?"
              },
              "explain": {
                "vi": "Một Mg cân với một O hoá trị II.",
                "en": "One Mg balances one O of valency II."
              },
              "options": [
                {
                  "text": {
                    "vi": "II",
                    "en": "II"
                  },
                  "feedback": {
                    "vi": "Một Mg cân với một O hoá trị II.",
                    "en": "One Mg balances one O of valency II."
                  },
                  "correct": true
                },
                {
                  "text": {
                    "vi": "I",
                    "en": "I"
                  },
                  "feedback": {
                    "vi": "Chỉ số 1 cho biết có một Mg, chưa nói Mg hoá trị I.",
                    "en": "The subscript 1 counts Mg atoms, without giving its valency."
                  }
                },
                {
                  "text": {
                    "vi": "IV",
                    "en": "IV"
                  },
                  "feedback": {
                    "vi": "Hai vế có cùng tổng, nên không cộng hai hoá trị.",
                    "en": "The totals match, so do not add the two valencies."
                  }
                }
              ]
            }
          }
        ]
      },
      "summary": {
        "keyPoints": [],
        "links": [
          {
            "lesson": "c7-bonds",
            "note": {
              "vi": "Bài Liên kết giúp con hiểu vì sao nguyên tử kết hợp với nhau. Bài này dùng chỉ số để suy ra hoá trị.",
              "en": "Bonding explains why atoms combine. This lesson uses their ratio to find valency."
            }
          },
          {
            "lesson": "c7-formula-write",
            "note": {
              "vi": "Đảo chiều sơ đồ. Từ hoá trị đã biết, tìm tỉ lệ rồi viết công thức.",
              "en": "Reverse the steps: use known valencies to find the ratio and write the formula."
            }
          }
        ]
      },
      "practice": {
        "questions": [
          {
            "id": "p-ferric",
            "type": "mcq",
            "kind": "find-error",
            "prompt": {
              "vi": "Bạn An nói Fe trong Fe₂O₃ có hoá trị II vì Fe có chỉ số 2. Hoá trị đúng là gì?",
              "en": "An says Fe in Fe₂O₃ has valency II because its subscript is 2. What is its valency?"
            },
            "explain": {
              "vi": "Ba O cho tổng 6. Chia cho hai Fe được III.",
              "en": "Three O give a total of 6. Divide by two Fe to get III."
            },
            "options": [
              {
                "text": {
                  "vi": "III",
                  "en": "III"
                },
                "feedback": {
                  "vi": "Ba O cho tổng 6. Chia cho hai Fe được III.",
                  "en": "Three O give a total of 6. Divide by two Fe to get III."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "II",
                  "en": "II"
                },
                "feedback": {
                  "vi": "Số 2 đếm Fe; cần lấy tổng từ ba O chia cho 2.",
                  "en": "The 2 counts Fe. Divide the total from three O by 2."
                }
              },
              {
                "text": {
                  "vi": "VI",
                  "en": "VI"
                },
                "feedback": {
                  "vi": "6 là tổng cho hai Fe; mỗi Fe chỉ nhận 3.",
                  "en": "6 is the total for two Fe; each accounts for 3."
                }
              }
            ]
          },
          {
            "id": "p-copper-change",
            "type": "mcq",
            "kind": "what-if",
            "prompt": {
              "vi": "Trong Cu₂O, O có hoá trị II. Nếu nhãn là CuO thì Cu có hoá trị mấy?",
              "en": "In Cu₂O, O has valency II. If the label is CuO instead, what is the valency of Cu?"
            },
            "explain": {
              "vi": "Trong CuO, một Cu cân với một O hoá trị II.",
              "en": "In CuO, one Cu balances one O of valency II."
            },
            "options": [
              {
                "text": {
                  "vi": "II",
                  "en": "II"
                },
                "feedback": {
                  "vi": "Trong CuO, một Cu cân với một O hoá trị II.",
                  "en": "In CuO, one Cu balances one O of valency II."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "I",
                  "en": "I"
                },
                "feedback": {
                  "vi": "I đúng với Cu₂O. CuO chỉ có một Cu trên mỗi O.",
                  "en": "I fits Cu₂O. CuO has only one Cu per O."
                }
              },
              {
                "text": {
                  "vi": "IV",
                  "en": "IV"
                },
                "feedback": {
                  "vi": "O chỉ góp tổng 2. Cu không cần góp 4.",
                  "en": "O contributes a total of 2; Cu does not contribute 4."
                }
              }
            ]
          },
          {
            "id": "p-aluminium",
            "type": "mcq",
            "kind": "connect",
            "prompt": {
              "vi": "Al₂O₃ có O hoá trị II. Mỗi Al có hoá trị mấy?",
              "en": "O in Al₂O₃ has valency II. What is the valency of each Al?"
            },
            "explain": {
              "vi": "Tổng 3 × 2 = 6, chia cho 2 Al được 3.",
              "en": "The total is 3 × 2 = 6. Dividing by 2 Al gives 3."
            },
            "options": [
              {
                "text": {
                  "vi": "III",
                  "en": "III"
                },
                "feedback": {
                  "vi": "Tổng 3 × 2 = 6, chia cho 2 Al được 3.",
                  "en": "The total is 3 × 2 = 6. Dividing by 2 Al gives 3."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "II (bằng O)",
                  "en": "II (same as O)"
                },
                "feedback": {
                  "vi": "II là hoá trị của O. Cần tính riêng cho Al.",
                  "en": "II is the valency of O. Calculate it separately for Al."
                }
              },
              {
                "text": {
                  "vi": "VI",
                  "en": "VI"
                },
                "feedback": {
                  "vi": "VI là tổng của hai Al. Mỗi Al có hoá trị III.",
                  "en": "VI is the total for two Al; each Al has valency III."
                }
              }
            ]
          },
          {
            "id": "p-sulfur",
            "type": "mcq",
            "kind": "explain",
            "prompt": {
              "vi": "Trong H₂S, H có hoá trị I. S có hoá trị mấy?",
              "en": "In H₂S, H has valency I. What is the valency of S?"
            },
            "explain": {
              "vi": "Hai H góp tổng 2; một S cân với tổng đó.",
              "en": "Two H contribute a total of 2; one S balances that total."
            },
            "options": [
              {
                "text": {
                  "vi": "II",
                  "en": "II"
                },
                "feedback": {
                  "vi": "Hai H góp tổng 2; một S cân với tổng đó.",
                  "en": "Two H contribute a total of 2; one S balances that total."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "I",
                  "en": "I"
                },
                "feedback": {
                  "vi": "I là hoá trị của từng H; trong công thức có hai H.",
                  "en": "I is the valency of each H; the formula contains two H."
                }
              },
              {
                "text": {
                  "vi": "III",
                  "en": "III"
                },
                "feedback": {
                  "vi": "Con chỉ cộng phần của hai H, không cộng thêm số S.",
                  "en": "Use the two H contributions; do not add the count of S."
                }
              }
            ]
          }
        ]
      },
      "apply": {
        "intro": {
          "vi": "Đọc các nhãn chất quen thuộc rồi thử tự giải.",
          "en": "Read the labels of familiar substances and try to solve these on your own."
        },
        "questions": [
          {
            "id": "a-rust",
            "type": "mcq",
            "kind": "real-world",
            "prompt": {
              "vi": "Một thành phần của gỉ sắt là Fe₂O₃. Cho O hoá trị II. Fe có hoá trị mấy?",
              "en": "Fe₂O₃ is one compound found in rust. If O has valency II, what is the valency of Fe?"
            },
            "explain": {
              "vi": "Ba O góp 6. Hai Fe chia đều tổng 6.",
              "en": "Three O contribute 6. Two Fe share that total."
            },
            "options": [
              {
                "text": {
                  "vi": "III",
                  "en": "III"
                },
                "feedback": {
                  "vi": "Ba O góp 6. Hai Fe chia đều tổng 6.",
                  "en": "Three O contribute 6. Two Fe share that total."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "II",
                  "en": "II"
                },
                "feedback": {
                  "vi": "Chỉ số 2 đếm các nguyên tử Fe, không cho sẵn hoá trị.",
                  "en": "The subscript 2 counts Fe atoms without specifying valency."
                }
              },
              {
                "text": {
                  "vi": "VI",
                  "en": "VI"
                },
                "feedback": {
                  "vi": "Tổng 6 thuộc về hai Fe, không phải chỉ một Fe.",
                  "en": "The total of 6 is for two Fe, not just one."
                }
              }
            ]
          },
          {
            "id": "a-smoke",
            "type": "mcq",
            "kind": "real-world",
            "prompt": {
              "vi": "Trong CO₂ mà con thở ra, O có hoá trị II. C có hoá trị mấy?",
              "en": "In the CO₂ you breathe out, O has valency II. What is the valency of C?"
            },
            "explain": {
              "vi": "Hai O cho tổng 4; một C cân với tổng đó.",
              "en": "Two O give a total of 4; one C balances that total."
            },
            "options": [
              {
                "text": {
                  "vi": "IV",
                  "en": "IV"
                },
                "feedback": {
                  "vi": "Hai O cho tổng 4; một C cân với tổng đó.",
                  "en": "Two O give a total of 4; one C balances that total."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "II",
                  "en": "II"
                },
                "feedback": {
                  "vi": "II chỉ tính một O; công thức có hai O.",
                  "en": "II accounts for one O, but there are two O atoms."
                }
              },
              {
                "text": {
                  "vi": "I",
                  "en": "I"
                },
                "feedback": {
                  "vi": "C không có chỉ số nghĩa là có một C, không phải C hoá trị I.",
                  "en": "No subscript on C means there is one C, not valency I."
                }
              }
            ]
          },
          {
            "id": "a-bridge",
            "type": "mcq",
            "kind": "connect",
            "prompt": {
              "vi": "Hai Cl hoá trị I góp tổng 2 trong CaCl₂. Nếu lập công thức Ca với O hoá trị II, con chọn cặp chỉ số nào?",
              "en": "Two Cl of valency I contribute 2 in CaCl₂. If O has valency II, which subscript pair fits Ca and O?"
            },
            "options": [
              {
                "text": {
                  "vi": "Ca : O = 1 : 1",
                  "en": "Ca : O = 1 : 1"
                },
                "feedback": {
                  "vi": "Ca có hoá trị II. Mỗi bên chỉ cần một nguyên tử để hai tích cùng bằng 2.",
                  "en": "Ca has valency II. One atom on each side makes both products 2."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "Ca : O = 1 : 2",
                  "en": "Ca : O = 1 : 2"
                },
                "feedback": {
                  "vi": "Tỉ lệ 1 : 2 hợp với Cl hoá trị I. Hai O hoá trị II góp tổng 4.",
                  "en": "The ratio 1 : 2 fits Cl of valency I. Two O of valency II contribute 4."
                }
              },
              {
                "text": {
                  "vi": "Ca : O = 2 : 2",
                  "en": "Ca : O = 2 : 2"
                },
                "feedback": {
                  "vi": "Hai tích bằng nhau nhưng vẫn chia được cả hai chỉ số cho 2.",
                  "en": "The products match, but both subscripts can still be divided by 2."
                }
              }
            ],
            "explain": {
              "vi": "Tìm Ca hoá trị II từ CaCl₂ rồi ghép với O hoá trị II theo tỉ lệ 1 : 1.",
              "en": "Find valency II for Ca from CaCl₂, then match it with O of valency II in a 1 : 1 ratio."
            }
          }
        ]
      },
      "review": {
        "cards": [
          {
            "id": "rule",
            "front": {
              "vi": "Muốn kiểm tra công thức của hợp chất hai nguyên tố, con so hai số nào?",
              "en": "Which totals do you compare when checking a two-element formula?"
            },
            "back": {
              "vi": "So số nguyên tử nhân hoá trị ở mỗi phía. Hai tích phải bằng nhau.",
              "en": "Compare the atom count times valency on each side. The products must match."
            }
          },
          {
            "id": "count",
            "front": {
              "vi": "Chỉ số cho biết gì?",
              "en": "What does a subscript tell you?"
            },
            "back": {
              "vi": "Chỉ số đếm nguyên tử của nguyên tố đứng ngay trước nó.",
              "en": "A subscript counts atoms of the element immediately before it."
            }
          },
          {
            "id": "one",
            "front": {
              "vi": "Khi chỉ có một nguyên tử, con có viết chỉ số 1 không?",
              "en": "Do you write a subscript of 1 for one atom?"
            },
            "back": {
              "vi": "Không. Kí hiệu đứng một mình có chỉ số ngầm định là 1.",
              "en": "No. A symbol on its own has an implied subscript of 1."
            }
          },
          {
            "id": "myth",
            "front": {
              "vi": "Một bạn nhầm ở đâu khi đọc công thức?",
              "en": "What can go wrong when reading a formula?"
            },
            "back": {
              "vi": "Chỉ số đếm nguyên tử. Hoá trị là số liên kết theo mô hình đang học.",
              "en": "A subscript counts atoms. Valency describes bonding in this model."
            }
          },
          {
            "id": "example",
            "front": {
              "vi": "Trong MgO, O có hoá trị II. Mg có hoá trị mấy?",
              "en": "In MgO, O has valency II. What is the valency of Mg?"
            },
            "back": {
              "vi": "Một Mg cân với một O hoá trị II.",
              "en": "One Mg balances one O of valency II."
            }
          }
        ]
      }
    }
  };
  var points = [{"vi": "Một O góp tổng 2.", "en": "One O contributes a total of 2."}, {"vi": "Hai Cu phải góp cùng tổng 2.", "en": "Two Cu must contribute that same total of 2."}, {"vi": "Mỗi Cu có hoá trị I.", "en": "Each Cu has valency I."}];
  var values = ["Cu₂O", "2 × I", "1 × II"];
  var T = KL.svg.t;
  function diagram(stage) {
    var sides = stage === 0 ? [1] : [0, 1];
    var art = T(200, 51, values[0], values[0], { size: 32, weight: 800, fill: '#153054' });
    sides.forEach(function (side) {
      var x = side ? 294 : 106;
      art += '<rect x="' + (x - 70) + '" y="77" width="140" height="89" rx="15" fill="' + (side ? '#fef3c7' : '#dbeafe') + '"/>';
      art += T(x, 127, stage === 1 && side === 0 ? '2 × ?' : values[side + 1], stage === 1 && side === 0 ? '2 × ?' : values[side + 1], { size: 27, weight: 700, fill: '#153054' });
    });
    if (stage > 0) art += T(200, 126, '=', '=', { size: 27, weight: 700, fill: '#153054' });
    return {
      svg: KL.svg.card(art, 190),
      alt: { vi: values[0] + '. ' + sides.map(function (side) { return stage === 1 && side === 0 ? '2 × ?' : values[side + 1]; }).join(' = '),
        en: values[0] + '. ' + sides.map(function (side) { return stage === 1 && side === 0 ? '2 × ?' : values[side + 1]; }).join(' = ') },
      text: points[stage]
    };
  }
  lesson.steps.hook.figure = { svg: KL.svg.card(T(200, 105, 'Cu₂O     CuO', 'Cu₂O     CuO', { size: 44, weight: 800, fill: '#153054' }), 170),
    alt: { vi: 'Thẻ kí hiệu Cu₂O     CuO', en: 'Symbol card Cu₂O     CuO' } };
  lesson.steps.why.blocks[0].items = points.map(function (_, i) { return diagram(i); });
  // The same example and visual order carry through all three short lessons.
  var bridge = [
    ['Tìm hoá trị', 'Find valency', 'MgCl₂  →  Mg (II)'],
    ['Lập công thức', 'Write the formula', 'Mg (II) + Cl (I)  →  MgCl₂'],
    ['Kiểm tra', 'Check the ratio', '1 × 2 = 2 × 1']
  ].map(function (row, i) {
    var y = 12 + 106 * i, active = i === 0;
    return '<rect x="20" y="' + y + '" width="360" height="89" rx="15" fill="' + (active ? '#cfe3ff' : '#f2f5fa') + '" stroke="' + (active ? '#1e40af' : '#8496b1') + '" stroke-width="2"/>' +
      T(200, y + 26, row[0], row[1], { size: 20, weight: 700, fill: '#153054' }) +
      T(200, y + 76, row[2], row[2], { size: 23, weight: 700, fill: '#153054' }) +
      (i < 2 ? KL.svg.arrow(200, y + 91, 200, y + 103, '#374e69', 2) : '');
  }).join('');
  lesson.steps.summary.figure = {
    svg: KL.svg.card(bridge, 323),
    alt: {"vi": "MgCl₂: một Mg hoá trị II và hai Cl hoá trị I. Cặp chỉ số 1 và 2 cân hai tích. Kiểm lại từng tích được 2.", "en": "MgCl₂: one Mg of valency II and two Cl of valency I. Subscripts 1 and 2 balance the products. Both products equal 2."},
    caption: {"vi": "Biết công thức, con tìm hoá trị. Bài sau dùng hoá trị để lập lại công thức.", "en": "Use a formula to find valency. Next, use valency to write the formula."}
  };
  lesson.steps.apply.figure = {
    svg: KL.svg.card(T(200, 62, "CaCl₂", "CaCl₂", { size: 32, weight: 800, fill: '#153054' }) +
      T(200, 110, "Cl (I)", "Cl (I)", { size: 24, weight: 700, fill: '#153054' }), 145),
    alt: {"vi": "Thẻ ghi CaCl₂ và Cl hoá trị I.", "en": "Card showing CaCl₂ and Cl of valency I."}
  };
  lesson.steps.summary.keyPoints = points.map(function (_, i) { return diagram(i); });
  /* Added 11/12/2026 (Tự soạn: own "valence hooks" idea, one hook per unit of valency; words and pictures our own) */
  var NAVY = '#153054', HOOK = '#0f766e', JOIN = '#16a34a', WARN = '#dc2626';
  function chip(x, y, w, h, s, fill, stroke, size) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="' + (fill || '#dbeafe') + '" stroke="' + (stroke || '#1e40af') + '" stroke-width="2.5"/>' +
      T(x + w / 2, y + h / 2 + Math.round((size || 20) * 0.35), s, s, { size: size || 20, weight: 800, fill: NAVY });
  }
  /* free hooks: short arms from the card edge x, one per y, pointing dir (+1 right, -1 left) */
  function hooks(x, ys, dir, col) {
    return ys.map(function (y) {
      return '<line class="hook" x1="' + x + '" y1="' + y + '" x2="' + (x + dir * 20) + '" y2="' + y + '" stroke="' + (col || HOOK) + '" stroke-width="4" stroke-linecap="round"/>' +
        '<circle cx="' + (x + dir * 20) + '" cy="' + y + '" r="5" fill="' + (col || HOOK) + '"/>';
    }).join('');
  }
  /* joined hooks: one line per pair of hooks that meet */
  function joins(pairs) {
    return pairs.map(function (p) { return '<line class="join" x1="' + p[0] + '" y1="' + p[1] + '" x2="' + p[2] + '" y2="' + p[3] + '" stroke="' + JOIN + '" stroke-width="4" stroke-linecap="round"/>'; }).join('');
  }
  function insertAfter(list, afterId, q) {
    for (var i = 0; i < list.length; i++) if (list[i].id === afterId) { list.splice(i + 1, 0, q); return; }
    list.push(q);
  }
  function opts(list) {
    return list.map(function (o, i) { var x = { text: { vi: o[0], en: o[1] }, feedback: { vi: o[2], en: o[3] } }; if (i === 0) x.correct = true; return x; });
  }
  var figMgToAl = KL.svg.card(
    chip(30, 40, 110, 44, 'Mg (II)') + joins([[140, 54, 210, 36], [140, 70, 210, 84]]) +
    chip(210, 19, 96, 34, 'Cl (I)', '#fef3c7', '#b45309', 18) + chip(210, 67, 96, 34, 'Cl (I)', '#fef3c7', '#b45309', 18) +
    T(352, 70, 'MgCl₂', 'MgCl₂', { size: 26, weight: 800, fill: NAVY }) +
    '<line x1="20" y1="120" x2="380" y2="120" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="6 5"/>' +
    chip(30, 170, 110, 44, 'Al (?)', '#ffedd5', '#ea580c') +
    chip(210, 132, 96, 34, 'Cl (I)', '#fef3c7', '#b45309', 18) + chip(210, 176, 96, 34, 'Cl (I)', '#fef3c7', '#b45309', 18) +
    chip(210, 220, 96, 34, 'Cl (I)', '#fef3c7', '#b45309', 18) + hooks(210, [149, 193, 237], -1) +
    T(352, 200, 'AlCl₃', 'AlCl₃', { size: 26, weight: 800, fill: NAVY }), 266);
  var figClSub = KL.svg.card(
    '<text x="150" y="66" text-anchor="end" font-size="44" font-weight="800" fill="' + NAVY + '">MgCl</text>' +
    '<text class="sub" x="153" y="78" text-anchor="start" font-size="28" font-weight="800" fill="' + NAVY + '">2</text>' +
    '<circle cx="161" cy="68" r="18" fill="none" stroke="' + WARN + '" stroke-width="2.5" stroke-dasharray="5 4"/>' +
    T(292, 40, 'Cl hoá trị II?', 'Cl valency II?', { size: 23, weight: 800, fill: WARN }) + KL.svg.arrow(222, 82, 184, 74, WARN, 3) +
    chip(40, 130, 110, 44, 'Mg (II)') + joins([[150, 144, 220, 123], [150, 160, 220, 177]]) +
    chip(220, 106, 96, 34, 'Cl (?)', '#fef3c7', '#b45309', 18) + chip(220, 160, 96, 34, 'Cl (?)', '#fef3c7', '#b45309', 18), 220);
  var figK2O = KL.svg.card(
    T(200, 34, 'K₂O (phân kali)', 'K₂O (potash)', { size: 23, weight: 800, fill: NAVY }) +
    chip(40, 84, 100, 40, 'K (?)', '#ffedd5', '#ea580c') + chip(40, 152, 100, 40, 'K (?)', '#ffedd5', '#ea580c') +
    T(190, 148, '=', '=', { size: 32, weight: 800, fill: NAVY }) +
    chip(250, 116, 110, 44, 'O (II)', '#fee2e2', '#b91c1c') + hooks(250, [128, 148], -1, '#b91c1c'), 220);
  var P = lesson.steps.practice.questions, A = lesson.steps.apply.questions;
  insertAfter(P, 'p-copper-change', { id: 'c7-vr-whatif-mgcl2-to-alcl3', type: 'mcq', kind: 'what-if',
    prompt: { vi: 'Trong MgCl₂, mỗi Cl có 1 tay (hoá trị I) nên đọc ra Mg hoá trị II. Nếu công thức có 3 Cl (như AlCl₃), kim loại có hoá trị mấy?', en: 'In MgCl₂, each Cl has 1 hand (valency I), giving Mg valency II. If a formula has 3 Cl (such as AlCl₃), what is the metal\'s valency?' },
    figure: { svg: figMgToAl, alt: { vi: 'Hàng trên là hình nắm tay MgCl₂ với Mg hai tay nối hai Cl một tay; hàng dưới là AlCl₃ gồm Al đánh dấu hỏi đối diện ba thẻ Cl một tay.', en: 'Top row shows MgCl₂ with 2-hand Mg joined to two 1-hand Cl; bottom row shows AlCl₃ with Al marked ? facing three 1-hand Cl cards.' } },
    options: opts([
      ['III', 'III', 'Đúng. Ba nguyên tử Cl góp 3 × 1 = 3 tay, nên một nguyên tử Al cân bằng 3 tay đó và có hoá trị III.', 'Right. Three Cl atoms contribute 3 × 1 = 3 hands, so one Al atom balances those 3 hands with valency III.'],
      ['II', 'II', 'II ứng với 2 Cl như trong MgCl₂. Khi tăng lên 3 Cl thì tổng tay là 3, không còn là 2.', 'II matches 2 Cl as in MgCl₂. With 3 Cl, the total is 3 hands rather than 2.'],
      ['I', 'I', 'I là chỉ số ngầm định 1 của kim loại, không phải hoá trị. Vì nối với 3 Cl (3 tay), Al có hoá trị III.', 'I is the implied subscript 1 of the metal, not its valency. Paired with 3 Cl (3 hands), Al has valency III.']
    ]),
    explain: { vi: 'Đổi chỉ số Cl từ 2 lên 3 làm tổng tay phía Cl tăng lên 3 × 1 = 3, nên một nguyên tử Al có hoá trị III.', en: 'Raising Cl\'s subscript from 2 to 3 increases the Cl side to 3 × 1 = 3 hands, so one Al atom has valency III.' } });
  insertAfter(P, 'p-sulfur', { id: 'c7-vr-err-mgcl2-sub', type: 'mcq', kind: 'find-error',
    prompt: { vi: 'Thấy công thức MgCl₂ có số 2 ngay sau Cl, bạn Nam nói: "Cl có hoá trị II." Nam sai ở đâu?', en: 'Seeing the 2 right after Cl in MgCl₂, Nam says: "Cl has valency II." Where is Nam wrong?' },
    figure: { svg: figClSub, alt: { vi: 'Công thức MgCl₂ có chỉ số 2 khoanh đỏ kèm câu hỏi Cl hoá trị II, phía dưới là một thẻ Mg hai tay nối với hai thẻ Cl đánh dấu hỏi.', en: 'Formula MgCl₂ with subscript 2 circled beside "Cl valency II?", above one 2-hand Mg facing two Cl cards marked ?.' } },
    options: opts([
      ['Số 2 chỉ đếm 2 nguyên tử Cl; hoá trị của Cl vẫn là I', 'The 2 only counts 2 Cl atoms; the valency of Cl is still I', 'Đúng. Chỉ số 2 đứng sau Cl cho biết có 2 nguyên tử Cl; mỗi Cl có 1 tay (hoá trị I) để cân với 1 Mg (2 tay).', 'Right. Subscript 2 after Cl means 2 Cl atoms; each Cl has 1 hand (valency I) to balance one 2-hand Mg.'],
      ['Nam nhầm vì số 2 đó đếm 2 nguyên tử Mg', 'Nam is wrong because that 2 counts 2 Mg atoms', 'Chỉ số đếm nguyên tử của nguyên tố đứng ngay trước nó, nên số 2 đếm 2 Cl, không phải Mg; lỗi của Nam là nhầm chỉ số thành hoá trị.', 'A subscript counts the element immediately before it, so 2 counts Cl, not Mg; Nam confused a subscript with valency.'],
      ['Hoá trị của Cl đổi theo chất, trong MgCl₂ là II', 'Cl changes its valency by compound, so it is II in MgCl₂', 'Cl trong các chất đã học luôn có hoá trị I; số 2 chỉ đếm 2 nguyên tử Cl, để 2 × I = 1 × II.', 'In the compounds studied, Cl always has valency I; subscript 2 simply counts 2 Cl atoms so 2 × I = 1 × II.']
    ]),
    explain: { vi: 'Chỉ số 2 trong MgCl₂ chỉ đếm có 2 nguyên tử Cl, không phải hoá trị. Mỗi Cl có hoá trị I (2 × 1 = 1 × 2).', en: 'Subscript 2 in MgCl₂ only counts 2 Cl atoms, not valency. Each Cl has valency I (2 × 1 = 1 × 2).' } });
  insertAfter(A, 'a-smoke', { id: 'c7-vr-apply-k2o', type: 'mcq', kind: 'real-world',
    prompt: { vi: 'Bao phân kali ghi hàm lượng theo K₂O. Biết O có 2 tay (hoá trị II), K trong K₂O có hoá trị mấy?', en: 'A potash fertilizer bag lists nutrient content as K₂O. Given that O has 2 hands (valency II), what is the valency of K in K₂O?' },
    figure: { svg: figK2O, alt: { vi: 'Sơ đồ K₂O trên bao phân kali gồm hai thẻ K đánh dấu hỏi cân bằng với một thẻ O hoá trị II có hai tay nối.', en: 'Diagram of K₂O for potash fertilizer showing two K cards marked ? balanced against one 2-hand O(II) card.' } },
    options: opts([
      ['I', 'I', 'Đúng. Một O góp 2 tay (1 × 2 = 2), chia đều cho 2 nguyên tử K nên mỗi K có 1 tay (hoá trị I).', 'Right. One O contributes 2 hands (1 × 2 = 2), shared evenly by 2 K atoms so each K has 1 hand (valency I).'],
      ['II', 'II', 'II là hoá trị của O (hoặc chép nhầm chỉ số 2 của K). Hai K cùng cân 2 tay của O nên mỗi K chỉ hoá trị I.', 'II is O\'s valency (or copying K\'s subscript 2). Two K atoms share O\'s 2 hands, so each K has valency I.'],
      ['IV', 'IV', 'Con đang nhân 2 × 2 = 4. Phải chia 2 tay của O cho 2 nguyên tử K: 2 : 2 = 1 (hoá trị I).', 'That multiplies 2 × 2 = 4. Instead divide O\'s 2 hands by 2 K atoms: 2 ÷ 2 = 1 (valency I).']
    ]),
    explain: { vi: 'Trong K₂O, 1 nguyên tử O hoá trị II góp 2 tay nối; chia đều cho 2 nguyên tử K nên mỗi K có hoá trị I (2 × 1 = 1 × 2).', en: 'In K₂O, one O atom of valency II contributes 2 hands; divided evenly between 2 K atoms, each K has valency I (2 × 1 = 1 × 2).' } });
  KL.registerLesson(lesson);
})();
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("c7-valence-read", {
 "figures": {
  "p-ferric": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><text x=\"116\" y=\"128\" text-anchor=\"middle\" font-size=\"40\" font-weight=\"700\" fill=\"#1e293b\">Fe<tspan dy=\"10\" font-size=\"24\">2</tspan><tspan dy=\"-10\">O</tspan><tspan dy=\"10\" font-size=\"24\">3</tspan></text><text x=\"148\" y=\"76\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" fill=\"#2563eb\">O(II)</text><text x=\"84\" y=\"76\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" fill=\"#ea580c\">Fe(?)</text><rect x=\"218\" y=\"54\" width=\"166\" height=\"106\" rx=\"12\" fill=\"#fff7ed\" stroke=\"#ea580c\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"301\" y=\"88\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#9a3412\">An: \"Chỉ số 2 nên</text><text class=\"en\" x=\"301\" y=\"105\" text-anchor=\"middle\" font-size=\"13\" fill=\"#9a3412\">An: \"Subscript 2,</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"301\" y=\"126\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#9a3412\">Fe hoá trị II?\"</text><text class=\"en\" x=\"301\" y=\"143\" text-anchor=\"middle\" font-size=\"13\" fill=\"#9a3412\">so Fe is II?\"</text></g></svg>",
   "alt": {
    "vi": "Công thức Fe2O3 có O(II) kèm lời An hỏi Fe có hoá trị II vì chỉ số là 2.",
    "en": "Formula Fe2O3 with O(II) and An asking if Fe has valence II because its subscript is 2."
   }
  },
  "p-copper-change": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"34\" width=\"174\" height=\"152\" rx=\"14\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2.5\"/><text x=\"105\" y=\"86\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#166534\">Cu₂O</text><text x=\"105\" y=\"136\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#15803d\">Cu(I), O(II)</text><rect x=\"208\" y=\"34\" width=\"174\" height=\"152\" rx=\"14\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><text x=\"295\" y=\"86\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#c2410c\">CuO</text><text x=\"295\" y=\"136\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ea580c\">Cu(?), O(II)</text></svg>",
   "alt": {
    "vi": "Trái: Cu2O có O(II) và Cu(I); phải: CuO có O(II) và Cu(?).",
    "en": "Left: Cu2O with O(II) and Cu(I); right: CuO with O(II) and Cu(?)."
   }
  },
  "p-aluminium": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><text x=\"222\" y=\"46\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#dc2626\">II</text><text x=\"200\" y=\"88\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#1e293b\">Al₂O₃</text><rect x=\"52\" y=\"122\" width=\"296\" height=\"64\" rx=\"12\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><text x=\"200\" y=\"162\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e40af\">? × 2  =  II × 3</text></svg>",
   "alt": {
    "vi": "Thẻ Al2O3 có O(II) phía trên và phép cân bằng ? × 2 = II × 3 bên dưới.",
    "en": "Card Al2O3 with O(II) above and balance equation ? × 2 = II × 3 below."
   }
  },
  "p-sulfur": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><text x=\"178\" y=\"46\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#2563eb\">I</text><text x=\"200\" y=\"88\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#1e293b\">H₂S</text><rect x=\"52\" y=\"122\" width=\"296\" height=\"64\" rx=\"12\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2.5\"/><text x=\"200\" y=\"162\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#92400e\">I × 2  =  ? × 1</text></svg>",
   "alt": {
    "vi": "Phân tử H2S có H(I) phía trên và phép cân bằng I × 2 = ? × 1 bên dưới.",
    "en": "Card H2S with H(I) above and balance equation I × 2 = ? × 1 below."
   }
  },
  "a-rust": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"44\" y=\"64\" width=\"28\" height=\"72\" rx=\"4\" fill=\"#92400e\"/><polygon points=\"72,88 184,88 204,100 184,112 72,112\" fill=\"#b45309\" stroke=\"#78350f\" stroke-width=\"2\"/><rect x=\"224\" y=\"42\" width=\"154\" height=\"126\" rx=\"12\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><text x=\"301\" y=\"86\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#9a3412\">Fe₂O₃</text><text x=\"301\" y=\"136\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">O(II) → Fe(?)</text></svg>",
   "alt": {
    "vi": "Chiếc đinh sắt phủ gỉ nâu đỏ có nhãn Fe2O3, O(II) suy ra Fe(?).",
    "en": "Rusty brown iron nail labelled Fe2O3 with O(II) asking Fe(?)."
   }
  },
  "a-smoke": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"74\" y=\"34\" width=\"252\" height=\"152\" rx=\"16\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><text x=\"172\" y=\"82\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ea580c\">?</text><text x=\"228\" y=\"82\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#dc2626\">II</text><text x=\"200\" y=\"134\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"700\" fill=\"#1e3a8a\">CO₂</text></svg>",
   "alt": {
    "vi": "Phân tử khí CO2 với hoá trị O(II) ở trên và dấu hỏi trên đầu chữ C.",
    "en": "Carbon dioxide CO2 with O(II) above O and a question mark above C."
   }
  }
 },
 "cards": {
  "rule": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"34\" y=\"42\" width=\"332\" height=\"136\" rx=\"16\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"3\"/><text x=\"200\" y=\"94\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#166534\">AₓBᵧ</text><text x=\"200\" y=\"146\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#15803d\">a = (b × y) : x</text></svg>",
   "alt": {
    "vi": "Công thức tính hoá trị a = (b × y) : x từ công thức hoá học AxBy.",
    "en": "Formula to find valence a = (b × y) : x from chemical formula AxBy."
   }
  },
  "count": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><text x=\"200\" y=\"82\" text-anchor=\"middle\" font-size=\"38\" font-weight=\"700\" fill=\"#1e293b\">CO₂</text><line x1=\"176\" y1=\"94\" x2=\"120\" y2=\"128.3\" stroke=\"#2563eb\" stroke-width=\"3\"/><polygon points=\"114,132 118.3,125.7 121.6,131\" fill=\"#2563eb\"/><line x1=\"224\" y1=\"94\" x2=\"280\" y2=\"128.3\" stroke=\"#ea580c\" stroke-width=\"3\"/><polygon points=\"286,132 278.4,131 281.7,125.7\" fill=\"#ea580c\"/><text x=\"106\" y=\"166\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e40af\">C: x = 1</text><text x=\"294\" y=\"166\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#c2410c\">O: y = 2</text></svg>",
   "alt": {
    "vi": "Công thức CO2 chỉ rõ C không ghi chỉ số nghĩa là x = 1, O có y = 2.",
    "en": "CO2 showing C has hidden subscript x = 1 and O has subscript y = 2."
   }
  },
  "one": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"42\" width=\"174\" height=\"136\" rx=\"14\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><text x=\"105\" y=\"96\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e40af\">H (I)</text><g class=\"bi-svg\"><text class=\"vi\" x=\"105\" y=\"138\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e40af\">Luôn là I</text><text class=\"en\" x=\"105\" y=\"157\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e40af\">Always I</text></g><rect x=\"208\" y=\"42\" width=\"174\" height=\"136\" rx=\"14\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><text x=\"295\" y=\"96\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#991b1b\">O (II)</text><g class=\"bi-svg\"><text class=\"vi\" x=\"295\" y=\"138\" text-anchor=\"middle\" font-size=\"18\" fill=\"#991b1b\">Luôn là II</text><text class=\"en\" x=\"295\" y=\"157\" text-anchor=\"middle\" font-size=\"14\" fill=\"#991b1b\">Always II</text></g></svg>",
   "alt": {
    "vi": "Hai mốc chuẩn hay dùng nhất: H luôn có hoá trị I và O luôn có hoá trị II.",
    "en": "Two key reference valences: H is always I and O is always II."
   }
  },
  "example": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"24\" y=\"28\" width=\"352\" height=\"58\" rx=\"12\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"200\" y=\"66\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e40af\">SO₃ :  a × 1 = II × 3</text><line x1=\"200\" y1=\"92\" x2=\"200\" y2=\"119\" stroke=\"#16a34a\" stroke-width=\"3\"/><polygon points=\"200,126 196.9,119 203.2,119\" fill=\"#16a34a\"/><rect x=\"24\" y=\"132\" width=\"352\" height=\"60\" rx=\"12\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2.5\"/><text x=\"200\" y=\"170\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#166534\">a = 6  →  S (VI)</text></svg>",
   "alt": {
    "vi": "Tìm hoá trị S trong SO3: a × 1 = II × 3 suy ra S hoá trị VI.",
    "en": "Example finding S valence in SO3: a × 1 = II × 3 gives S(VI)."
   }
  }
 },
 "games": [
  {
   "step": "practice",
   "replace": null,
   "q": {
    "id": "p-read-valence-sort",
    "type": "classify",
    "kind": "explain",
    "prompt": {
     "vi": "Biết O có hoá trị II và H có hoá trị I. Xếp mỗi công thức theo hoá trị của nguyên tố còn lại.",
     "en": "Given O(II) and H(I), sort each formula by the valence of the other element."
    },
    "explain": {
     "vi": "Dùng quy tắc hoá trị a × x = b × y với mốc chuẩn H(I) và O(II), con tìm ngay hoá trị nguyên tố còn lại bằng phép chia đơn giản.",
     "en": "Using a × x = b × y with standard H(I) and O(II), simple division immediately gives the other element's valence."
    },
    "buckets": [
     {
      "id": "b1",
      "label": {
       "vi": "Hoá trị II",
       "en": "Valence II"
      }
     },
     {
      "id": "b2",
      "label": {
       "vi": "Hoá trị III",
       "en": "Valence III"
      }
     },
     {
      "id": "b3",
      "label": {
       "vi": "Hoá trị IV",
       "en": "Valence IV"
      }
     }
    ],
    "items": [
     {
      "text": {
       "vi": "MgO (tìm hoá trị Mg)",
       "en": "MgO (find Mg valence)"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"20\" width=\"164\" height=\"100\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"64\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e293b\">MgO</text><text x=\"100\" y=\"100\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">O(II)</text></svg>",
      "alt": {
       "vi": "Thẻ MgO với O hoá trị II.",
       "en": "Card MgO with O(II)."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Trong MgO có a × 1 = II × 1 nên Mg mang hoá trị II.",
       "en": "In MgO, a × 1 = II × 1, so Mg has valence II."
      }
     },
     {
      "text": {
       "vi": "H₂S (tìm hoá trị S)",
       "en": "H₂S (find S valence)"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"20\" width=\"164\" height=\"100\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"64\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e293b\">H₂S</text><text x=\"100\" y=\"100\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">H(I)</text></svg>",
      "alt": {
       "vi": "Thẻ H2S với H hoá trị I.",
       "en": "Card H2S with H(I)."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Trong H₂S có I × 2 = b × 1 nên S mang hoá trị II.",
       "en": "In H₂S, I × 2 = b × 1, so S has valence II."
      }
     },
     {
      "text": {
       "vi": "Al₂O₃ (tìm hoá trị Al)",
       "en": "Al₂O₃ (find Al valence)"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"20\" width=\"164\" height=\"100\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"64\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e293b\">Al₂O₃</text><text x=\"100\" y=\"100\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">O(II)</text></svg>",
      "alt": {
       "vi": "Thẻ Al2O3 với O hoá trị II.",
       "en": "Card Al2O3 with O(II)."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Trong Al₂O₃ có a × 2 = II × 3 = 6 nên a = 6 : 2 = III.",
       "en": "In Al₂O₃, a × 2 = II × 3 = 6, so a = 6 : 2 = III."
      }
     },
     {
      "text": {
       "vi": "NH₃ (tìm hoá trị N)",
       "en": "NH₃ (find N valence)"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"20\" width=\"164\" height=\"100\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"64\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e293b\">NH₃</text><text x=\"100\" y=\"100\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">H(I)</text></svg>",
      "alt": {
       "vi": "Thẻ NH3 với H hoá trị I.",
       "en": "Card NH3 with H(I)."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Trong NH₃ có a × 1 = I × 3 nên N mang hoá trị III.",
       "en": "In NH₃, a × 1 = I × 3, so N has valence III."
      }
     },
     {
      "text": {
       "vi": "CO₂ (tìm hoá trị C)",
       "en": "CO₂ (find C valence)"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"20\" width=\"164\" height=\"100\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"64\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e293b\">CO₂</text><text x=\"100\" y=\"100\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">O(II)</text></svg>",
      "alt": {
       "vi": "Thẻ CO2 với O hoá trị II.",
       "en": "Card CO2 with O(II)."
      },
      "bucket": "b3",
      "feedback": {
       "vi": "Trong CO₂ có a × 1 = II × 2 = 4 nên C mang hoá trị IV.",
       "en": "In CO₂, a × 1 = II × 2 = 4, so C has valence IV."
      }
     },
     {
      "text": {
       "vi": "CH₄ (tìm hoá trị C)",
       "en": "CH₄ (find C valence)"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"20\" width=\"164\" height=\"100\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"64\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e293b\">CH₄</text><text x=\"100\" y=\"100\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">H(I)</text></svg>",
      "alt": {
       "vi": "Thẻ CH4 với H hoá trị I.",
       "en": "Card CH4 with H(I)."
      },
      "bucket": "b3",
      "feedback": {
       "vi": "Trong CH₄ có a × 1 = I × 4 = 4 nên C mang hoá trị IV.",
       "en": "In CH₄, a × 1 = I × 4 = 4, so C has valence IV."
      }
     }
    ]
   }
  },
  {
   "step": "apply",
   "replace": null,
   "q": {
    "id": "a-find-valence-order",
    "type": "order",
    "kind": "connect",
    "prompt": {
     "vi": "Sắp các bước tìm hoá trị của Phosphorus (P) trong hợp chất P₂O₅ (biết O có hoá trị II).",
     "en": "Order the steps to find the valence of Phosphorus (P) in P₂O₅ (given O has valence II)."
    },
    "explain": {
     "vi": "Theo quy tắc hoá trị: a × 2 = II × 5 = 10, suy ra a = 10 : 2 = 5, viết là hoá trị V.",
     "en": "By the valence rule: a × 2 = II × 5 = 10, so a = 10 : 2 = 5, written as valence V."
    },
    "items": [
     {
      "text": {
       "vi": "Gọi hoá trị P là a",
       "en": "Let P valence be a"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"20\" width=\"164\" height=\"100\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"64\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">P(a), O(II)</text><text x=\"100\" y=\"100\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">P₂O₅</text></svg>",
      "alt": {
       "vi": "P2O5 ghi a trên P và II trên O.",
       "en": "P2O5 with a above P and II above O."
      }
     },
     {
      "text": {
       "vi": "Viết đẳng thức a·2 = 2·5",
       "en": "Write equation a·2 = 2·5"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"20\" width=\"164\" height=\"100\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"78\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">a × 2 = II × 5</text></svg>",
      "alt": {
       "vi": "Cân thăng bằng a × 2 = II × 5.",
       "en": "Balanced equation a × 2 = II × 5."
      }
     },
     {
      "text": {
       "vi": "Tính ra a bằng 5",
       "en": "Compute a equals 5"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"20\" width=\"164\" height=\"100\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"78\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">a = 10 : 2 = 5</text></svg>",
      "alt": {
       "vi": "Phép tính a = 10 : 2 = 5.",
       "en": "Calculation a = 10 : 2 = 5."
      }
     },
     {
      "text": {
       "vi": "Ghi P có hoá trị V",
       "en": "State P has valence V"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"20\" width=\"164\" height=\"100\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"64\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e293b\">P (V)</text><text x=\"100\" y=\"100\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">P₂O₅</text></svg>",
      "alt": {
       "vi": "Thẻ kết quả P hoá trị V trong P2O5.",
       "en": "Final card P has valence V in P2O5."
      }
     }
    ],
    "wrongFeedback": {
     "vi": "Bước đầu gọi hoá trị cần tìm của P là a và ghi sẵn hoá trị II của O.",
     "en": "First denote the unknown valence of P as a and note O(II)."
    }
   }
  }
 ],
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "find-error",
  "prompt": {
   "vi": "Nhìn công thức gỉ sắt Fe₂O₃, bạn Hà nói: “Chữ Fe có chỉ số 2 nên sắt hoá trị II, còn O có chỉ số 3 nên oxygen hoá trị III.” Hà hiểu nhầm quy tắc nào?",
   "en": "Looking at rust Fe₂O₃, Ha says: \"Fe has subscript 2 so iron has valence II, and O has subscript 3 so oxygen has valence III.\" What rule did Ha misunderstand?"
  },
  "points": [
   {
    "vi": "Chỉ số ở chân cho biết số nguyên tử trong phân tử, không phải hoá trị nguyên tố.",
    "en": "Subscripts count atoms in a molecule; they are not the valence of that same element."
   },
   {
    "vi": "Theo quy tắc hoá trị (a × x = b × y), hai tích bằng nhau, không lấy chỉ số làm hoá trị.",
    "en": "The valence rule requires equal products (a × x = b × y), not copying subscripts as valences."
   },
   {
    "vi": "Với O luôn hoá trị II: a × 2 = II × 3 = 6 nên sắt có hoá trị III (6 : 2 = 3).",
    "en": "With O(II): a × 2 = II × 3 = 6, so iron actually has valence III (6 : 2 = 3)."
   }
  ],
  "model": {
   "vi": "Hà nhầm chỉ số nguyên tử với hoá trị. Trong Fe₂O₃, số 2 và 3 chỉ số nguyên tử Fe và O trong phân tử. Biết O luôn có hoá trị II, theo quy tắc hoá trị a × 2 = II × 3 = 6 nên hoá trị của sắt là 6 : 2 = III (bắt chéo với chỉ số của O, không phải chỉ số của Fe).",
   "en": "Ha confused atom subscripts with valences. In Fe₂O₃, 2 and 3 count Fe and O atoms. Since O has valence II, the valence rule gives a × 2 = II × 3 = 6, so iron has valence 6 : 2 = III."
  },
  "explain": {
   "vi": "Hoá trị được tìm từ đẳng thức tích (a × x = b × y), không bao giờ đọc thẳng từ chỉ số của chính nguyên tố đó.",
   "en": "Valence is found from equal products (a × x = b × y), never read directly from an element's own subscript."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><text x=\"200\" y=\"126\" text-anchor=\"middle\" font-size=\"44\" font-weight=\"700\" fill=\"#1e293b\">Fe<tspan dy=\"10\" font-size=\"26\">2</tspan><tspan dy=\"-10\">O</tspan><tspan dy=\"10\" font-size=\"26\">3</tspan></text><path d=\"M196,150 C196,184 128,184 128,110 C128,60 158,54 166,76\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\" stroke-dasharray=\"5 4\"/><polygon points=\"168,82 161,74 170,73\" fill=\"#2563eb\"/><path d=\"M258,150 C274,178 308,162 308,108 C308,60 248,54 236,76\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"2.5\" stroke-dasharray=\"5 4\"/><polygon points=\"233,82 232,72 240,75\" fill=\"#ea580c\"/><circle cx=\"64\" cy=\"110\" r=\"22\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"64\" y=\"118\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ea580c\">?</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"32\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Suy hoá trị từ chỉ số?</text><text class=\"en\" x=\"200\" y=\"48\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1e293b\">Read valence from subscripts?</text></g></svg>",
   "alt": {
    "vi": "Công thức Fe2O3 có mũi tên nét đứt từ chỉ số 2, 3 lên Fe, O kèm dấu hỏi.",
    "en": "Formula Fe2O3 with dashed arrows pointing from subscript 2 to Fe and 3 to O with ?."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("c7-valence-read", [
 {
  "at": "steps.apply.questions.a-rust.figure",
  "img": "rusty-iron-nail",
  "h": 400,
  "alt": {
   "vi": "Một chiếc đinh sắt cũ phủ dày lớp gỉ sần sùi màu nâu đỏ nằm chéo trên tấm ván gỗ dưới ánh sáng tự nhiên.",
   "en": "A single old iron nail heavily coated with rough reddish-brown rust lying diagonally on a wooden board in natural light."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
