(function () {
  'use strict';

  var lesson = {
    "id": "c7-formula-write",
    "version": 2,
    "minutes": 12,
    "summary": {
      "vi": "Lập công thức theo hoá trị.",
      "en": "Write formulas from valencies."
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
          "vi": "Lập công thức theo hoá trị",
          "en": "Write formulas from valencies"
        },
        "url": "https://www.youtube.com/results?search_query=L%E1%BA%ADp+c%C3%B4ng+th%E1%BB%A9c+theo+ho%C3%A1+tr%E1%BB%8B"
      },
      {
        "kind": "search",
        "lang": "en",
        "source": "YouTube",
        "title": {
          "vi": "Lập công thức theo hoá trị",
          "en": "Write formulas from valencies"
        },
        "url": "https://www.youtube.com/results?search_query=Write+formulas+from+valencies+valency"
      }
    ],
    "steps": {
      "hook": {
        "scenario": {
          "vi": "Trên nhãn vôi sống có công thức CaO.",
          "en": "A quicklime label shows CaO."
        },
        "prompt": {
          "vi": "Ca và O đều hoá trị II. Có cần viết Ca₂O₂ không?",
          "en": "Ca and O both have valency II. Do we need to write Ca₂O₂?"
        },
        "options": [
          {
            "text": {
              "vi": "Có",
              "en": "Yes"
            }
          },
          {
            "text": {
              "vi": "Không",
              "en": "No"
            }
          }
        ],
        "answer": 1,
        "reveal": {
          "vi": "Một Ca và một O đã cân nhau. Viết CaO.",
          "en": "One Ca and one O already balance. Write CaO."
        }
      },
      "explore": {
        "intro": {
          "vi": "Chọn cặp chỉ số nhỏ nhất để hai tổng bằng nhau.",
          "en": "Choose the smallest subscripts that make the two totals equal."
        },
        "widget": "c7-formula-write/balance",
        "props": {
          "cases": [
            {
              "id": "ca",
              "auto": true,
              "text": {
                "vi": "Tìm tỉ lệ Ca và O nhỏ nhất.",
                "en": "Find the smallest ratio of Ca to O."
              },
              "formula": "Ca – O",
              "left": [
                0,
                "Ca",
                2
              ],
              "right": [
                0,
                "O",
                2
              ],
              "options": [
                [
                  1,
                  2
                ],
                [
                  2,
                  2
                ],
                [
                  1,
                  1
                ]
              ]
            },
            {
              "id": "al",
              "auto": true,
              "text": {
                "vi": "Tìm tỉ lệ Al và O nhỏ nhất.",
                "en": "Find the smallest ratio of Al to O."
              },
              "formula": "Al – O",
              "left": [
                0,
                "Al",
                3
              ],
              "right": [
                0,
                "O",
                2
              ],
              "options": [
                [
                  3,
                  2
                ],
                [
                  2,
                  3
                ],
                [
                  1,
                  1
                ]
              ]
            }
          ]
        },
        "tasks": [
          {
            "id": "ca",
            "auto": true,
            "text": {
              "vi": "Tìm tỉ lệ Ca và O nhỏ nhất.",
              "en": "Find the smallest ratio of Ca to O."
            }
          },
          {
            "id": "al",
            "auto": true,
            "text": {
              "vi": "Tìm tỉ lệ Al và O nhỏ nhất.",
              "en": "Find the smallest ratio of Al to O."
            }
          }
        ]
      },
      "why": {
        "blocks": [
          {
            "type": "chain",
            "title": {
              "vi": "Lập công thức",
              "en": "Write formulas"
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
              "vi": "Hai chỉ số bằng nhau chưa chắc hai tổng hoá trị bằng nhau.",
              "en": "Equal subscripts do not guarantee equal valency totals."
            }
          },
          {
            "type": "callout",
            "kind": "myth",
            "text": {
              "vi": "Hai tổng bằng nhau rồi, kiểm tra tiếp xem còn rút gọn được không.",
              "en": "Once the totals match, check whether the ratio can be reduced."
            }
          },
          {
            "type": "check",
            "question": {
              "id": "c-calcium",
              "type": "mcq",
              "kind": "explain",
              "prompt": {
                "vi": "Ca hoá trị II, Cl hoá trị I. Công thức nào phù hợp?",
                "en": "Ca has valency II and Cl valency I. Which formula fits?"
              },
              "explain": {
                "vi": "Ca cho 1 × 2 = 2, còn Cl cho 2 × 1 = 2. Hai tổng bằng nhau và tỉ lệ đã tối giản.",
                "en": "Ca gives 1 × 2 = 2 and Cl gives 2 × 1 = 2. The totals match and the ratio is simplest."
              },
              "options": [
                {
                  "text": {
                    "vi": "CaCl₂",
                    "en": "CaCl₂"
                  },
                  "feedback": {
                    "vi": "Ca cho 1 × 2 = 2, còn Cl cho 2 × 1 = 2. Hai tổng bằng nhau và tỉ lệ đã tối giản.",
                    "en": "Ca gives 1 × 2 = 2 and Cl gives 2 × 1 = 2. The totals match and the ratio is simplest."
                  },
                  "correct": true
                },
                {
                  "text": {
                    "vi": "CaCl",
                    "en": "CaCl"
                  },
                  "feedback": {
                    "vi": "Ca cho 1 × 2 = 2, còn Cl cho 1 × 1 = 1. Hai tổng lệch nhau nên cần đổi chỉ số.",
                    "en": "Ca gives 1 × 2 = 2 but Cl gives 1 × 1 = 1. The totals differ, so change the subscripts."
                  }
                },
                {
                  "text": {
                    "vi": "Ca₂Cl",
                    "en": "Ca₂Cl"
                  },
                  "feedback": {
                    "vi": "Ca cho 2 × 2 = 4, còn Cl cho 1 × 1 = 1. Hai tổng lệch nhau nên cần đổi chỉ số.",
                    "en": "Ca gives 2 × 2 = 4 but Cl gives 1 × 1 = 1. The totals differ, so change the subscripts."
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
            "lesson": "c7-valence-read",
            "note": {
              "vi": "Bài trước đọc chỉ số để tìm hoá trị. Ở đây con biết hoá trị trước rồi tìm chỉ số.",
              "en": "The previous lesson inferred valency from subscripts. Here you use known valencies to find the subscripts."
            }
          },
          {
            "lesson": "c7-formula-check",
            "note": {
              "vi": "Đem công thức vừa lập sang bài tiếp theo để kiểm tích và kiểm tỉ lệ.",
              "en": "Take the formula to the next lesson to check its products and ratio."
            }
          }
        ]
      },
      "practice": {
        "questions": [
          {
            "id": "p-aluminium",
            "type": "mcq",
            "kind": "connect",
            "figure": { "svg": "<svg viewBox=\"0 0 400 132\" role=\"img\" aria-label=\"Sơ đồ nối hoá trị đã biết Al(III), O(II) với lập công thức Al₂O₃\"><rect x=\"14\" y=\"18\" width=\"166\" height=\"96\" rx=\"10\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"1.8\"/><text x=\"97\" y=\"40\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#1D4ED8\" class=\"vi\">Bài trước: Hoá trị</text><text x=\"97\" y=\"40\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#1D4ED8\" class=\"en\">Earlier: Valencies</text><text x=\"97\" y=\"68\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"700\" fill=\"#1E3A8A\">Al (III)  và  O (II)</text><text x=\"97\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\" class=\"vi\">Hai hoá trị khác nhau</text><text x=\"97\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\" class=\"en\">Two known valencies</text><path d=\"M184 66 H212\" stroke=\"#64748B\" stroke-width=\"2\" fill=\"none\"/><polygon points=\"212,61 222,66 212,71\" fill=\"#64748B\"/><rect x=\"226\" y=\"18\" width=\"160\" height=\"96\" rx=\"10\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"1.8\"/><text x=\"306\" y=\"40\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#047857\" class=\"vi\">Lập công thức hoá học</text><text x=\"306\" y=\"40\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#047857\" class=\"en\">Write chemical formula</text><text x=\"306\" y=\"68\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"700\" fill=\"#065F46\">x · III = y · II  ⇒  Al_x O_y</text><text x=\"306\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" fill=\"#047857\" class=\"vi\">Chọn cặp chỉ số tối giản</text><text x=\"306\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" fill=\"#047857\" class=\"en\">Pick simplest ratio</text></svg>", "alt": {"vi":"Từ hoá trị Al(III) và O(II), chọn cặp chỉ số tối giản sao cho tích chỉ số và hoá trị bằng nhau.","en":"From Al(III) and O(II), pick the simplest subscripts so subscript × valency matches."} },
            "prompt": {
              "vi": "Al hoá trị III, O hoá trị II. Công thức nào phù hợp?",
              "en": "Al has valency III and O valency II. Which formula fits?"
            },
            "explain": {
              "vi": "Al cho 2 × 3 = 6, còn O cho 3 × 2 = 6. Hai tổng bằng nhau và tỉ lệ đã tối giản.",
              "en": "Al gives 2 × 3 = 6 and O gives 3 × 2 = 6. The totals match and the ratio is simplest."
            },
            "options": [
              {
                "text": {
                  "vi": "Al₂O₃",
                  "en": "Al₂O₃"
                },
                "feedback": {
                  "vi": "Al cho 2 × 3 = 6, còn O cho 3 × 2 = 6. Hai tổng bằng nhau và tỉ lệ đã tối giản.",
                  "en": "Al gives 2 × 3 = 6 and O gives 3 × 2 = 6. The totals match and the ratio is simplest."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "AlO",
                  "en": "AlO"
                },
                "feedback": {
                  "vi": "Al cho 1 × 3 = 3, còn O cho 1 × 2 = 2. Hai tổng lệch nhau nên cần đổi chỉ số.",
                  "en": "Al gives 1 × 3 = 3 but O gives 1 × 2 = 2. The totals differ, so change the subscripts."
                }
              },
              {
                "text": {
                  "vi": "Al₃O₂",
                  "en": "Al₃O₂"
                },
                "feedback": {
                  "vi": "Al cho 3 × 3 = 9, còn O cho 2 × 2 = 4. Hai tổng lệch nhau nên cần đổi chỉ số.",
                  "en": "Al gives 3 × 3 = 9 but O gives 2 × 2 = 4. The totals differ, so change the subscripts."
                }
              }
            ]
          },
          {
            "id": "p-magnesium",
            "type": "mcq",
            "kind": "find-error",
            "prompt": {
              "vi": "Bạn viết Mg₂O₂ cho Mg(II) và O(II). Viết công thức tối giản thế nào?",
              "en": "A friend writes Mg₂O₂ for Mg(II) and O(II). What is the simplest formula?"
            },
            "explain": {
              "vi": "Mg cho 1 × 2 = 2, còn O cho 1 × 2 = 2. Hai tổng bằng nhau và tỉ lệ đã tối giản.",
              "en": "Mg gives 1 × 2 = 2 and O gives 1 × 2 = 2. The totals match and the ratio is simplest."
            },
            "options": [
              {
                "text": {
                  "vi": "MgO",
                  "en": "MgO"
                },
                "feedback": {
                  "vi": "Mg cho 1 × 2 = 2, còn O cho 1 × 2 = 2. Hai tổng bằng nhau và tỉ lệ đã tối giản.",
                  "en": "Mg gives 1 × 2 = 2 and O gives 1 × 2 = 2. The totals match and the ratio is simplest."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "Mg₂O₂",
                  "en": "Mg₂O₂"
                },
                "feedback": {
                  "vi": "Hai tổng cùng bằng 4. Chia cả hai chỉ số cho 2 để được tỉ lệ nhỏ nhất.",
                  "en": "Both totals equal 4. Divide both subscripts by 2 to get the smallest ratio."
                }
              },
              {
                "text": {
                  "vi": "MgO₂",
                  "en": "MgO₂"
                },
                "feedback": {
                  "vi": "Mg cho 1 × 2 = 2, còn O cho 2 × 2 = 4. Hai tổng lệch nhau nên cần đổi chỉ số.",
                  "en": "Mg gives 1 × 2 = 2 but O gives 2 × 2 = 4. The totals differ, so change the subscripts."
                }
              }
            ]
          },
          {
            "id": "p-iron",
            "type": "mcq",
            "kind": "what-if",
            "prompt": {
              "vi": "O giữ hoá trị II. Nếu Fe đổi từ II sang III, công thức oxide nào phù hợp?",
              "en": "O stays at valency II. If Fe changes from II to III, which oxide formula fits?"
            },
            "explain": {
              "vi": "Fe cho 2 × 3 = 6, còn O cho 3 × 2 = 6. Hai tổng bằng nhau và tỉ lệ đã tối giản.",
              "en": "Fe gives 2 × 3 = 6 and O gives 3 × 2 = 6. The totals match and the ratio is simplest."
            },
            "options": [
              {
                "text": {
                  "vi": "Fe₂O₃",
                  "en": "Fe₂O₃"
                },
                "feedback": {
                  "vi": "Fe cho 2 × 3 = 6, còn O cho 3 × 2 = 6. Hai tổng bằng nhau và tỉ lệ đã tối giản.",
                  "en": "Fe gives 2 × 3 = 6 and O gives 3 × 2 = 6. The totals match and the ratio is simplest."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "FeO",
                  "en": "FeO"
                },
                "feedback": {
                  "vi": "Fe cho 1 × 3 = 3, còn O cho 1 × 2 = 2. Hai tổng lệch nhau nên cần đổi chỉ số.",
                  "en": "Fe gives 1 × 3 = 3 but O gives 1 × 2 = 2. The totals differ, so change the subscripts."
                }
              },
              {
                "text": {
                  "vi": "FeO₂",
                  "en": "FeO₂"
                },
                "feedback": {
                  "vi": "Fe cho 1 × 3 = 3, còn O cho 2 × 2 = 4. Hai tổng lệch nhau nên cần đổi chỉ số.",
                  "en": "Fe gives 1 × 3 = 3 but O gives 2 × 2 = 4. The totals differ, so change the subscripts."
                }
              }
            ]
          },
          {
            "id": "p-potassium",
            "type": "mcq",
            "kind": "explain",
            "prompt": {
              "vi": "K hoá trị I, O hoá trị II. Công thức nào phù hợp?",
              "en": "K has valency I and O valency II. Which formula fits?"
            },
            "explain": {
              "vi": "K cho 2 × 1 = 2, còn O cho 1 × 2 = 2. Hai tổng bằng nhau và tỉ lệ đã tối giản.",
              "en": "K gives 2 × 1 = 2 and O gives 1 × 2 = 2. The totals match and the ratio is simplest."
            },
            "options": [
              {
                "text": {
                  "vi": "K₂O",
                  "en": "K₂O"
                },
                "feedback": {
                  "vi": "K cho 2 × 1 = 2, còn O cho 1 × 2 = 2. Hai tổng bằng nhau và tỉ lệ đã tối giản.",
                  "en": "K gives 2 × 1 = 2 and O gives 1 × 2 = 2. The totals match and the ratio is simplest."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "KO",
                  "en": "KO"
                },
                "feedback": {
                  "vi": "K cho 1 × 1 = 1, còn O cho 1 × 2 = 2. Hai tổng lệch nhau nên cần đổi chỉ số.",
                  "en": "K gives 1 × 1 = 1 but O gives 1 × 2 = 2. The totals differ, so change the subscripts."
                }
              },
              {
                "text": {
                  "vi": "KO₂",
                  "en": "KO₂"
                },
                "feedback": {
                  "vi": "K cho 1 × 1 = 1, còn O cho 2 × 2 = 4. Hai tổng lệch nhau nên cần đổi chỉ số.",
                  "en": "K gives 1 × 1 = 1 but O gives 2 × 2 = 4. The totals differ, so change the subscripts."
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
            "id": "a-lime",
            "type": "mcq",
            "kind": "real-world",
            "prompt": {
              "vi": "Vôi sống là calcium oxide. Ca và O đều hoá trị II. Công thức nào đúng?",
              "en": "Quicklime is calcium oxide. Ca and O both have valency II. Which formula is correct?"
            },
            "explain": {
              "vi": "Ca cho 1 × 2 = 2, còn O cho 1 × 2 = 2. Hai tổng bằng nhau và tỉ lệ đã tối giản.",
              "en": "Ca gives 1 × 2 = 2 and O gives 1 × 2 = 2. The totals match and the ratio is simplest."
            },
            "options": [
              {
                "text": {
                  "vi": "CaO",
                  "en": "CaO"
                },
                "feedback": {
                  "vi": "Ca cho 1 × 2 = 2, còn O cho 1 × 2 = 2. Hai tổng bằng nhau và tỉ lệ đã tối giản.",
                  "en": "Ca gives 1 × 2 = 2 and O gives 1 × 2 = 2. The totals match and the ratio is simplest."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "CaO₂",
                  "en": "CaO₂"
                },
                "feedback": {
                  "vi": "Ca cho 1 × 2 = 2, còn O cho 2 × 2 = 4. Hai tổng lệch nhau nên cần đổi chỉ số.",
                  "en": "Ca gives 1 × 2 = 2 but O gives 2 × 2 = 4. The totals differ, so change the subscripts."
                }
              },
              {
                "text": {
                  "vi": "Ca₂O",
                  "en": "Ca₂O"
                },
                "feedback": {
                  "vi": "Ca cho 2 × 2 = 4, còn O cho 1 × 2 = 2. Hai tổng lệch nhau nên cần đổi chỉ số.",
                  "en": "Ca gives 2 × 2 = 4 but O gives 1 × 2 = 2. The totals differ, so change the subscripts."
                }
              }
            ]
          },
          {
            "id": "a-salt",
            "type": "mcq",
            "kind": "real-world",
            "prompt": {
              "vi": "Muối ăn chứa sodium chloride. Na và Cl đều hoá trị I. Công thức nào phù hợp?",
              "en": "Table salt contains sodium chloride. Na and Cl both have valency I. Which formula fits?"
            },
            "explain": {
              "vi": "Na cho 1 × 1 = 1, còn Cl cho 1 × 1 = 1. Hai tổng bằng nhau và tỉ lệ đã tối giản.",
              "en": "Na gives 1 × 1 = 1 and Cl gives 1 × 1 = 1. The totals match and the ratio is simplest."
            },
            "options": [
              {
                "text": {
                  "vi": "NaCl",
                  "en": "NaCl"
                },
                "feedback": {
                  "vi": "Na cho 1 × 1 = 1, còn Cl cho 1 × 1 = 1. Hai tổng bằng nhau và tỉ lệ đã tối giản.",
                  "en": "Na gives 1 × 1 = 1 and Cl gives 1 × 1 = 1. The totals match and the ratio is simplest."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "NaCl₂",
                  "en": "NaCl₂"
                },
                "feedback": {
                  "vi": "Na cho 1 × 1 = 1, còn Cl cho 2 × 1 = 2. Hai tổng lệch nhau nên cần đổi chỉ số.",
                  "en": "Na gives 1 × 1 = 1 but Cl gives 2 × 1 = 2. The totals differ, so change the subscripts."
                }
              },
              {
                "text": {
                  "vi": "Na₂Cl",
                  "en": "Na₂Cl"
                },
                "feedback": {
                  "vi": "Na cho 2 × 1 = 2, còn Cl cho 1 × 1 = 1. Hai tổng lệch nhau nên cần đổi chỉ số.",
                  "en": "Na gives 2 × 1 = 2 but Cl gives 1 × 1 = 1. The totals differ, so change the subscripts."
                }
              }
            ]
          },
          {
            "id": "a-bridge",
            "type": "mcq",
            "kind": "connect",
            "prompt": {
              "vi": "Bảng có hai thẻ K₂O và KO. Cách nào kiểm được công thức con vừa lập?",
              "en": "The board has K₂O and KO. Which check confirms the formula you wrote?"
            },
            "options": [
              {
                "text": {
                  "vi": "K₂O có 2 × 1 = 1 × 2",
                  "en": "K₂O gives 2 × 1 = 1 × 2"
                },
                "feedback": {
                  "vi": "K₂O có hai K hoá trị I và một O hoá trị II.",
                  "en": "K₂O has two K of valency I and one O of valency II."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "KO có chỉ số bằng nhau",
                  "en": "KO has equal subscripts"
                },
                "feedback": {
                  "vi": "Hai chỉ số 1 không đủ. KO có hai tích 1 và 2.",
                  "en": "Two subscripts of 1 are insufficient. The products for KO are 1 and 2."
                }
              },
              {
                "text": {
                  "vi": "Cả hai cùng có K và O",
                  "en": "Both have K and O"
                },
                "feedback": {
                  "vi": "Tên nguyên tố giống nhau vẫn có thể cho hai tỉ lệ khác nhau.",
                  "en": "The same element names can still give different ratios."
                }
              }
            ],
            "explain": {
              "vi": "Dùng hai tích để kiểm chỉ số, rồi xem tỉ lệ còn rút gọn được không.",
              "en": "Check the two products, then check whether the ratio can be reduced."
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
              "vi": "Hai chỉ số bằng nhau chưa chắc hai tổng hoá trị bằng nhau.",
              "en": "Equal subscripts do not guarantee equal valency totals."
            }
          },
          {
            "id": "example",
            "front": {
              "vi": "Ca hoá trị II, Cl hoá trị I. Công thức nào phù hợp?",
              "en": "Ca has valency II and Cl valency I. Which formula fits?"
            },
            "back": {
              "vi": "CaCl₂ cho hai tổng hoá trị bằng nhau với chỉ số nhỏ nhất.",
              "en": "CaCl₂ gives equal valency totals with the smallest subscripts."
            }
          }
        ]
      }
    }
  };
  var points = [{"vi": "Mỗi Al góp 3, mỗi O góp 2.", "en": "Each Al contributes 3 and each O contributes 2."}, {"vi": "Tổng chung nhỏ nhất là 6.", "en": "The smallest common total is 6."}, {"vi": "Cần 2 Al và 3 O.", "en": "We need 2 Al and 3 O."}];
  var values = ["Al₂O₃", "2 × III", "3 × II"];
  var T = KL.svg.t;
  function diagram(stage) {
    var sides = stage === 0 ? [0] : stage === 1 ? [1] : [0, 1];
    var art = T(200, 51, values[0], values[0], { size: 32, weight: 800, fill: '#153054' });
    sides.forEach(function (side) {
      var x = side ? 294 : 106;
      art += '<rect x="' + (x - 70) + '" y="77" width="140" height="89" rx="15" fill="' + (side ? '#fef3c7' : '#dbeafe') + '"/>';
      art += T(x, 127, values[side + 1], values[side + 1], { size: 27, weight: 700, fill: '#153054' });
    });
    if (stage === 2) art += T(200, 126, '=', '=', { size: 27, weight: 700, fill: '#153054' });
    return {
      svg: KL.svg.card(art, 190),
      alt: { vi: values[0] + '. ' + sides.map(function (side) { return values[side + 1]; }).join(' = '),
        en: values[0] + '. ' + sides.map(function (side) { return values[side + 1]; }).join(' = ') },
      text: points[stage]
    };
  }
  lesson.steps.hook.figure = { svg: KL.svg.card(T(200, 105, 'Ca     O', 'Ca     O', { size: 44, weight: 800, fill: '#153054' }), 170),
    alt: { vi: 'Thẻ kí hiệu Ca     O', en: 'Symbol card Ca     O' } };
  lesson.steps.why.blocks[0].items = points.map(function (_, i) { return diagram(i); });
  // The same example and visual order carry through all three short lessons.
  var bridge = [
    ['Tìm hoá trị', 'Find valency', 'MgCl₂  →  Mg (II)'],
    ['Lập công thức', 'Write the formula', 'Mg (II) + Cl (I)  →  MgCl₂'],
    ['Kiểm tra', 'Check the ratio', '1 × 2 = 2 × 1']
  ].map(function (row, i) {
    var y = 12 + 106 * i, active = i === 1;
    return '<rect x="20" y="' + y + '" width="360" height="89" rx="15" fill="' + (active ? '#cfe3ff' : '#f2f5fa') + '" stroke="' + (active ? '#1e40af' : '#8496b1') + '" stroke-width="2"/>' +
      T(200, y + 26, row[0], row[1], { size: 20, weight: 700, fill: '#153054' }) +
      T(200, y + 76, row[2], row[2], { size: 23, weight: 700, fill: '#153054' }) +
      (i < 2 ? KL.svg.arrow(200, y + 91, 200, y + 103, '#374e69', 2) : '');
  }).join('');
  lesson.steps.summary.figure = {
    svg: KL.svg.card(bridge, 323),
    alt: {"vi": "MgCl₂: một Mg hoá trị II và hai Cl hoá trị I. Cặp chỉ số 1 và 2 cân hai tích. Kiểm lại từng tích được 2.", "en": "MgCl₂: one Mg of valency II and two Cl of valency I. Subscripts 1 and 2 balance the products. Both products equal 2."},
    caption: {"vi": "Biết hai hoá trị, con lập công thức. Bài sau dùng hai tích để phát hiện chỉ số sai.", "en": "Use two valencies to write a formula. Next, compare the products to find wrong subscripts."}
  };
  lesson.steps.apply.figure = {
    svg: KL.svg.card(T(200, 62, "K (I)     O (II)", "K (I)     O (II)", { size: 32, weight: 800, fill: '#153054' }) +
      T(200, 110, "K₂O   /   KO", "K₂O   /   KO", { size: 24, weight: 700, fill: '#153054' }), 145),
    alt: {"vi": "K hoá trị I và O hoá trị II, với hai công thức để so.", "en": "K of valency I and O of valency II, with two formulas to compare."}
  };
  lesson.steps.summary.keyPoints = points.map(function (_, i) { return diagram(i); });
  KL.registerLesson(lesson);
})();
