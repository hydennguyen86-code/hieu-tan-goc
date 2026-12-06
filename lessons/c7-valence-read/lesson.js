(function () {
  'use strict';

  var lesson = {
    "id": "c7-valence-read",
    "version": 2,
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
        "kind": "search",
        "lang": "vi",
        "source": "YouTube",
        "title": {
          "vi": "Tìm hoá trị từ công thức",
          "en": "Find valency from a formula"
        },
        "url": "https://www.youtube.com/results?search_query=T%C3%ACm+ho%C3%A1+tr%E1%BB%8B+t%E1%BB%AB+c%C3%B4ng+th%E1%BB%A9c"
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
            "figure": { "svg": "<svg viewBox=\"0 0 400 132\" role=\"img\" aria-label=\"Sơ đồ nối quy tắc hoá trị với tìm hoá trị của Al trong Al₂O₃\"><rect x=\"14\" y=\"18\" width=\"166\" height=\"96\" rx=\"10\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"1.8\"/><text x=\"97\" y=\"40\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#1D4ED8\" class=\"vi\">Bài trước: Liên kết & tỉ lệ</text><text x=\"97\" y=\"40\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#1D4ED8\" class=\"en\">Earlier: Bonding & ratio</text><text x=\"97\" y=\"68\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"700\" fill=\"#1E3A8A\">Al₂O₃  (O hoá trị II)</text><text x=\"97\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\" class=\"vi\">2 nguyên tử Al, 3 nguyên tử O</text><text x=\"97\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\" class=\"en\">2 Al atoms, 3 O atoms</text><path d=\"M184 66 H212\" stroke=\"#64748B\" stroke-width=\"2\" fill=\"none\"/><polygon points=\"212,61 222,66 212,71\" fill=\"#64748B\"/><rect x=\"226\" y=\"18\" width=\"160\" height=\"96\" rx=\"10\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"1.8\"/><text x=\"306\" y=\"40\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#047857\" class=\"vi\">Quy tắc hoá trị</text><text x=\"306\" y=\"40\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#047857\" class=\"en\">Valency rule</text><text x=\"306\" y=\"68\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"700\" fill=\"#065F46\">2 × a = 3 × II</text><text x=\"306\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" fill=\"#047857\" class=\"vi\">Tìm hoá trị a của Al</text><text x=\"306\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" fill=\"#047857\" class=\"en\">Solve for Al valency a</text></svg>", "alt": {"vi":"Áp dụng quy tắc hoá trị 2 × a = 3 × II cho Al₂O₃ để tìm hoá trị của Al.","en":"Apply the valency rule 2 × a = 3 × II to Al₂O₃ to find the valency of Al."} },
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
  KL.registerLesson(lesson);
})();
