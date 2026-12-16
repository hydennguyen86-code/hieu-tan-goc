(function () {
  'use strict';

  var lesson = {
    "id": "c7-formula-write",
    "version": 3,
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
        "kind": "video",
        "lang": "vi",
        "source": "Học trực tuyến OLM",
        "verified": "2026-12-16",
        "title": {
          "vi": "Từng bước lập công thức hoá học từ hoá trị",
          "en": "Writing a formula from valencies, step by step"
        },
        "url": "https://www.youtube.com/watch?v=WVboK7CwyO4"
      },
      {
        "kind": "video",
        "lang": "vi",
        "source": "BÀI HỌC THÚ VỊ",
        "verified": "2026-12-16",
        "title": {
          "vi": "Mẹo lập nhanh công thức hoá học",
          "en": "Tips for writing formulas quickly"
        },
        "url": "https://www.youtube.com/watch?v=E7EEUNlOlCg"
      },
      {
        "kind": "video",
        "lang": "vi",
        "source": "VietJack Tiểu học & THCS",
        "verified": "2026-12-16",
        "title": {
          "vi": "Luyện lập công thức và tính phần trăm khối lượng",
          "en": "Practice: writing formulas and percentage by mass"
        },
        "url": "https://www.youtube.com/watch?v=jltuhBJoiPc"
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
  var figCuValency = KL.svg.card(
    chip(30, 36, 110, 44, 'Cu (II)') + joins([[140, 50, 196, 50], [140, 66, 196, 66]]) + chip(196, 36, 96, 44, 'O (II)', '#fee2e2', '#b91c1c') +
    T(345, 66, 'CuO', 'CuO', { size: 26, weight: 800, fill: NAVY }) +
    '<line x1="20" y1="106" x2="380" y2="106" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="6 5"/>' +
    chip(30, 140, 110, 44, 'Cu (I)') + hooks(140, [162], 1) +
    chip(196, 140, 96, 44, 'O (II)', '#fee2e2', '#b91c1c') + hooks(196, [152, 172], -1, '#b91c1c') +
    '<rect x="310" y="134" width="70" height="56" rx="12" fill="#fff" stroke="#7c3aed" stroke-width="2.5" stroke-dasharray="7 5"/>' +
    T(345, 174, '?', '?', { size: 32, weight: 800, fill: '#7c3aed' }), 210);
  var figPH3 = KL.svg.card(
    chip(30, 70, 110, 80, 'P (III)', '#dbeafe', '#1d4ed8', 22) + hooks(140, [88, 110, 132], 1) +
    chip(224, 86, 80, 48, 'H (I)', '#fef3c7', '#b45309') + hooks(224, [110], -1, '#b45309') +
    '<rect x="140" y="170" width="120" height="40" rx="10" fill="#fff" stroke="' + WARN + '" stroke-width="2.5"/>' +
    T(200, 198, 'P₃H ?', 'P₃H ?', { size: 24, weight: 800, fill: WARN }), 220);
  var P = lesson.steps.practice.questions;
  insertAfter(P, 'p-iron', { id: 'c7-fw-whatif-cu-valency', type: 'mcq', kind: 'what-if',
    prompt: { vi: 'O giữ 2 tay (hoá trị II). Nếu Cu đổi từ hoá trị II (công thức CuO) xuống hoá trị I (1 tay), công thức oxide mới là gì?', en: 'O keeps 2 hands (valency II). If Cu changes from valency II (CuO) down to valency I (1 hand), what is the new oxide formula?' },
    figure: { svg: figCuValency, alt: { vi: 'Hàng trên là hình nắm tay CuO giữa Cu hai tay và O hai tay; hàng dưới là thẻ Cu một tay, thẻ O hai tay và dấu hỏi.', en: 'Top row shows CuO with 2-hand Cu joined to 2-hand O; bottom row shows 1-hand Cu, 2-hand O, and a question mark.' } },
    options: opts([
      ['Cu₂O', 'Cu₂O', 'Đúng. Một O có 2 tay cần 2 nguyên tử Cu (mỗi Cu 1 tay) để cân: 2 × 1 = 1 × 2, viết Cu₂O.', 'Right. One 2-hand O needs 2 Cu atoms (1 hand each) to balance: 2 × 1 = 1 × 2, giving Cu₂O.'],
      ['CuO₂', 'CuO₂', 'Con đặt ngược chỉ số 2 sang O: Cu cho 1 × 1 = 1 tay, còn 2 O cho 2 × 2 = 4 tay, lệch nhau.', 'Subscript 2 is on the wrong element: 1 Cu gives 1 hand, while 2 O give 4 hands.'],
      ['CuO', 'CuO', 'CuO chỉ cân khi Cu có hoá trị II. Khi Cu còn 1 tay, 1 Cu không đủ nối với 2 tay của O.', 'CuO only balances when Cu has valency II. With 1 hand, one Cu cannot match both hands of O.']
    ]),
    explain: { vi: 'Cu hoá trị I (1 tay) và O hoá trị II (2 tay) cần 2 Cu cho mỗi 1 O để hai phía cùng bằng 2, nên viết Cu₂O.', en: 'Cu(I) (1 hand) and O(II) (2 hands) need 2 Cu per O so both sides equal 2, giving Cu₂O.' } });
  insertAfter(P, 'p-magnesium', { id: 'c7-fw-err-reverse-ph3', type: 'mcq', kind: 'find-error',
    prompt: { vi: 'Cho P có 3 tay (hoá trị III) và H có 1 tay (hoá trị I). Bạn Lan viết ngược chỉ số thành P₃H. Công thức đúng là gì?', en: 'P has 3 hands (valency III) and H has 1 hand (valency I). Lan reverses the subscripts and writes P₃H. What is the right formula?' },
    figure: { svg: figPH3, alt: { vi: 'Thẻ P có ba tay hoá trị III đối diện thẻ mẫu H có một tay hoá trị I, bên dưới ghi công thức sai P₃H kèm dấu hỏi.', en: 'A 3-hand P(III) card facing a sample 1-hand H(I) card, with the wrong formula P₃H ? shown below.' } },
    options: opts([
      ['PH₃', 'PH₃', 'Đúng. Một P có 3 tay nối vừa với 3 nguyên tử H (mỗi H 1 tay): 1 × 3 = 3 × 1 = 3, viết PH₃.', 'Right. One 3-hand P balances 3 H atoms (1 hand each): 1 × 3 = 3 × 1 = 3, giving PH₃.'],
      ['P₃H', 'P₃H', 'P₃H có 3 P góp 3 × 3 = 9 tay, còn 1 H chỉ có 1 tay nên hai phía lệch hẳn nhau.', 'P₃H gives 3 × 3 = 9 hands from P against only 1 hand from H, so the sides do not balance.'],
      ['PH', 'PH', 'PH chỉ có 1 H (1 tay) nối với 1 P (3 tay), còn thừa tới 2 tay nối chưa ghép.', 'PH has only 1 H (1 hand) for 1 P (3 hands), leaving 2 hands unmatched.']
    ]),
    explain: { vi: 'Một P hoá trị III (3 tay) cần 3 H hoá trị I (1 tay) để hai tích cùng bằng 3, nên công thức đúng là PH₃.', en: 'One P(III) (3 hands) needs 3 H(I) (1 hand each) so both products equal 3, giving the formula PH₃.' } });
  KL.registerLesson(lesson);
})();
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("c7-formula-write", {
 "figures": {
  "p-aluminium": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><text x=\"172\" y=\"52\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#2563eb\">III</text><text x=\"228\" y=\"52\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#dc2626\">II</text><text x=\"200\" y=\"92\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#1e293b\">AlₓOᵧ</text><rect x=\"76\" y=\"124\" width=\"248\" height=\"62\" rx=\"12\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><text x=\"200\" y=\"162\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#c2410c\">x = ?  ,  y = ?</text></svg>",
   "alt": {
    "vi": "Thẻ AlxOy với hoá trị III trên Al và II trên O cùng khung trống tìm x, y.",
    "en": "Card AlxOy with valences III on Al and II on O above empty box for x, y."
   }
  },
  "p-magnesium": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"62\" width=\"166\" height=\"92\" rx=\"12\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><text x=\"101\" y=\"100\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">Mg(II), O(II)</text><text x=\"101\" y=\"134\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#2563eb\">→ Mg₂O₂</text><line x1=\"190\" y1=\"108\" x2=\"248\" y2=\"108\" stroke=\"#ea580c\" stroke-width=\"3.5\"/><polygon points=\"256,108 248,111.6 248,104.4\" fill=\"#ea580c\"/><text x=\"223\" y=\"94\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#ea580c\">: 2</text><rect x=\"262\" y=\"62\" width=\"120\" height=\"92\" rx=\"12\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><text x=\"322\" y=\"118\" text-anchor=\"middle\" font-size=\"32\" font-weight=\"700\" fill=\"#c2410c\">?</text></svg>",
   "alt": {
    "vi": "Bảng nháp Mg(II), O(II) thành Mg2O2 có mũi tên chia 2 sang ô dấu hỏi.",
    "en": "Draft Mg(II), O(II) to Mg2O2 with divide-by-2 arrow pointing to ?."
   }
  },
  "p-iron": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"16\" y=\"42\" width=\"174\" height=\"136\" rx=\"12\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2.5\"/><text x=\"103\" y=\"92\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#166534\">Fe(II) + O(II)</text><text x=\"103\" y=\"142\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#15803d\">→ FeO</text><rect x=\"210\" y=\"42\" width=\"174\" height=\"136\" rx=\"12\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><text x=\"297\" y=\"92\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#c2410c\">Fe(III) + O(II)</text><text x=\"297\" y=\"142\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#ea580c\">→ ?</text></svg>",
   "alt": {
    "vi": "Trái: Fe(II) + O(II) thành FeO; phải: Fe(III) + O(II) thành dấu chấm hỏi cam.",
    "en": "Left: Fe(II) + O(II) → FeO; right: Fe(III) + O(II) → ?."
   }
  },
  "p-potassium": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><text x=\"174\" y=\"52\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#2563eb\">I</text><text x=\"226\" y=\"52\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#dc2626\">II</text><text x=\"200\" y=\"92\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#1e293b\">KₓOᵧ</text><rect x=\"76\" y=\"124\" width=\"248\" height=\"62\" rx=\"12\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><text x=\"200\" y=\"162\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#c2410c\">x = ?  ,  y = ?</text></svg>",
   "alt": {
    "vi": "Thẻ KxOy với hoá trị I trên K và II trên O kèm dấu hỏi ở chỉ số x, y.",
    "en": "Card KxOy with valences I on K and II on O and ? for subscripts x and y."
   }
  },
  "a-lime": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"70\" y=\"46\" width=\"260\" height=\"148\" rx=\"18\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"3\"/><rect x=\"116\" y=\"24\" width=\"168\" height=\"24\" rx=\"6\" fill=\"#94a3b8\"/><text x=\"200\" y=\"96\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">Calcium oxide</text><text x=\"200\" y=\"134\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">Ca(II) , O(II)</text><text x=\"200\" y=\"170\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ea580c\">→ ?</text></svg>",
   "alt": {
    "vi": "Hũ vôi sống trắng ghi nhãn Calcium oxide: Ca(II), O(II) thành dấu hỏi.",
    "en": "White quicklime jar labelled Calcium oxide: Ca(II), O(II) → ?."
   }
  },
  "a-salt": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"70\" y=\"46\" width=\"260\" height=\"148\" rx=\"18\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"3\"/><rect x=\"116\" y=\"24\" width=\"168\" height=\"24\" rx=\"6\" fill=\"#2563eb\"/><text x=\"200\" y=\"96\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e3a8a\">Sodium chloride</text><text x=\"200\" y=\"134\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">Na(I) , Cl(I)</text><text x=\"200\" y=\"170\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ea580c\">→ ?</text></svg>",
   "alt": {
    "vi": "Lọ muối ăn trắng ghi nhãn Sodium chloride: Na(I), Cl(I) thành dấu hỏi.",
    "en": "Table salt jar labelled Sodium chloride: Na(I), Cl(I) → ?."
   }
  }
 },
 "cards": {
  "rule": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"24\" y=\"28\" width=\"352\" height=\"62\" rx=\"12\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><text x=\"200\" y=\"68\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e40af\">A(a), B(b)  →  x / y = b / a</text><line x1=\"200\" y1=\"96\" x2=\"200\" y2=\"123\" stroke=\"#16a34a\" stroke-width=\"3\"/><polygon points=\"200,130 196.9,123 203.2,123\" fill=\"#16a34a\"/><rect x=\"44\" y=\"136\" width=\"312\" height=\"62\" rx=\"12\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"162\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#166534\">Rút gọn phân số tối giản</text><text class=\"en\" x=\"200\" y=\"181\" text-anchor=\"middle\" font-size=\"14\" fill=\"#166534\">Simplify to lowest terms</text></g></svg>",
   "alt": {
    "vi": "Tỉ lệ chéo x / y = b / a từ A(a), B(b) rồi rút gọn tối giản.",
    "en": "Cross-ratio rule x / y = b / a from valences A(a), B(b) simplified to lowest terms."
   }
  },
  "count": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"34\" width=\"174\" height=\"152\" rx=\"12\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2.5\"/><text x=\"105\" y=\"86\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#0369a1\">H₂O</text><text x=\"105\" y=\"138\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#0284c7\">2 H , 1 O</text><rect x=\"208\" y=\"34\" width=\"174\" height=\"152\" rx=\"12\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2.5\"/><text x=\"295\" y=\"86\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#92400e\">CO₂</text><text x=\"295\" y=\"138\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#b45309\">1 C , 2 O</text></svg>",
   "alt": {
    "vi": "Đếm số nguyên tử từ chỉ số chân chữ trong phân tử H2O và CO2.",
    "en": "Counting atoms from subscripts in H2O and CO2 molecules."
   }
  },
  "one": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"24\" y=\"28\" width=\"352\" height=\"52\" rx=\"10\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"200\" y=\"62\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e40af\">K₂O₁  →  K₂O</text><rect x=\"24\" y=\"94\" width=\"352\" height=\"52\" rx=\"10\" fill=\"#ecfdf5\" stroke=\"#16a34a\" stroke-width=\"2\"/><text x=\"200\" y=\"128\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#166534\">Mg₁O₁  →  MgO</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"178\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">Bỏ chỉ số 1</text><text class=\"en\" x=\"200\" y=\"197\" text-anchor=\"middle\" font-size=\"14\" fill=\"#dc2626\">Drop subscript 1</text></g></svg>",
   "alt": {
    "vi": "K2O1 viết gọn thành K2O và Mg1O1 viết gọn thành MgO vì bỏ chỉ số 1.",
    "en": "K2O1 simplifies to K2O and Mg1O1 simplifies to MgO by omitting subscript 1."
   }
  },
  "example": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"14\" y=\"64\" width=\"106\" height=\"84\" rx=\"10\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2\"/><text x=\"67\" y=\"114\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#92400e\">FeₓOᵧ</text><line x1=\"124\" y1=\"106\" x2=\"138\" y2=\"106\" stroke=\"#334155\" stroke-width=\"2.5\"/><polygon points=\"144,106 138,108.7 138,103.3\" fill=\"#334155\"/><rect x=\"148\" y=\"64\" width=\"108\" height=\"84\" rx=\"10\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"202\" y=\"114\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e40af\">x/y = 2/3</text><line x1=\"260\" y1=\"106\" x2=\"274\" y2=\"106\" stroke=\"#334155\" stroke-width=\"2.5\"/><polygon points=\"280,106 274,108.7 274,103.3\" fill=\"#334155\"/><rect x=\"284\" y=\"64\" width=\"102\" height=\"84\" rx=\"10\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2.5\"/><text x=\"335\" y=\"114\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#166534\">Fe₂O₃</text></svg>",
   "alt": {
    "vi": "Ví dụ lập công thức Fe(III) và O(II): FexOy rồi x/y = 2/3 ra Fe2O3.",
    "en": "Step-by-step Fe(III) and O(II) formula: FexOy to x/y = 2/3 giving Fe2O3."
   }
  }
 },
 "games": [
  {
   "step": "practice",
   "replace": null,
   "q": {
    "id": "p-write-oxide-order",
    "type": "order",
    "kind": "explain",
    "prompt": {
     "vi": "Sắp các bước lập công thức hoá học của hợp chất tạo bởi Carbon hoá trị IV và Oxygen hoá trị II.",
     "en": "Order the steps to write the chemical formula of a compound made from Carbon(IV) and Oxygen(II)."
    },
    "explain": {
     "vi": "Lập công thức theo hoá trị gồm 4 bước: đặt AₓBᵧ, lập tỉ lệ x/y = b/a, rút gọn tối giản, rồi thay chỉ số (bỏ số 1).",
     "en": "Writing a formula takes 4 steps: write AₓBᵧ, form x/y = b/a, simplify to lowest terms, and substitute (omitting 1)."
    },
    "items": [
     {
      "text": {
       "vi": "Đặt công thức chung CₓOᵧ",
       "en": "Write general formula CₓOᵧ"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"22\" width=\"164\" height=\"96\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"78\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">C(IV) · O(II)</text></svg>",
      "alt": {
       "vi": "CxOy ghi hoá trị IV trên C và II trên O.",
       "en": "CxOy with IV on C and II on O."
      }
     },
     {
      "text": {
       "vi": "Lập tỉ lệ x/y = 2/4",
       "en": "Set ratio x/y = 2/4"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"22\" width=\"164\" height=\"96\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"78\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">x/y = 2/4</text></svg>",
      "alt": {
       "vi": "Phép biến đổi IV · x = II · y suy ra x/y = 2/4.",
       "en": "Step IV · x = II · y giving x/y = 2/4."
      }
     },
     {
      "text": {
       "vi": "Rút gọn tỉ lệ còn 1/2",
       "en": "Simplify ratio to 1/2"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"22\" width=\"164\" height=\"96\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"78\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">x = 1, y = 2</text></svg>",
      "alt": {
       "vi": "Phân số rút gọn 2/4 = 1/2 nên x = 1, y = 2.",
       "en": "Reduced fraction 2/4 = 1/2 so x = 1, y = 2."
      }
     },
     {
      "text": {
       "vi": "Viết công thức đúng CO₂",
       "en": "Write final formula CO₂"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"22\" width=\"164\" height=\"96\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"78\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">CO₂</text></svg>",
      "alt": {
       "vi": "Thẻ hoàn chỉnh CO2 bỏ chỉ số 1 ở C.",
       "en": "Final formula CO2 omitting subscript 1."
      }
     }
    ],
    "wrongFeedback": {
     "vi": "Bước đầu tiên là đặt công thức dạng chung CₓOᵧ cùng hoá trị IV và II.",
     "en": "First write the general formula CₓOᵧ with valences IV and II."
    }
   }
  },
  {
   "step": "apply",
   "replace": null,
   "q": {
    "id": "a-ratio-group-sort",
    "type": "classify",
    "kind": "connect",
    "prompt": {
     "vi": "Xếp mỗi cặp nguyên tố (kèm hoá trị) vào đúng dạng tỉ lệ công thức tối giản của chúng.",
     "en": "Sort each element pair (with valences) into its matching simplified formula ratio."
    },
    "explain": {
     "vi": "Cùng hoá trị luôn rút gọn về tỉ lệ 1 : 1; hoá trị I–II cho tỉ lệ 2 : 1; hoá trị III–II cho tỉ lệ 2 : 3.",
     "en": "Equal valences simplify to 1 : 1; I–II gives 2 : 1; III–II gives 2 : 3."
    },
    "buckets": [
     {
      "id": "b1",
      "label": {
       "vi": "Dạng AB (tỉ lệ 1 : 1)",
       "en": "Type AB (1 : 1)"
      }
     },
     {
      "id": "b2",
      "label": {
       "vi": "Dạng A₂B hoặc AB₂ (1 : 2)",
       "en": "Type A₂B or AB₂ (1 : 2)"
      }
     },
     {
      "id": "b3",
      "label": {
       "vi": "Dạng A₂B₃ (tỉ lệ 2 : 3)",
       "en": "Type A₂B₃ (2 : 3)"
      }
     }
    ],
    "items": [
     {
      "text": {
       "vi": "Ca(II) và O(II)",
       "en": "Ca(II) and O(II)"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"22\" width=\"164\" height=\"96\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"78\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Ca(II) + O(II)</text></svg>",
      "alt": {
       "vi": "Cặp thẻ Ca(II) + O(II).",
       "en": "Pair card Ca(II) + O(II)."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Hai hoá trị bằng nhau (II và II) nên rút gọn tỉ lệ 2 : 2 còn 1 : 1 (CaO).",
       "en": "Equal valences (II and II) simplify from 2 : 2 to 1 : 1 (CaO)."
      }
     },
     {
      "text": {
       "vi": "Na(I) và Cl(I)",
       "en": "Na(I) and Cl(I)"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"22\" width=\"164\" height=\"96\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"78\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Na(I) + Cl(I)</text></svg>",
      "alt": {
       "vi": "Cặp thẻ Na(I) + Cl(I).",
       "en": "Pair card Na(I) + Cl(I)."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Na(I) và Cl(I) cùng hoá trị I nên ghép theo tỉ lệ 1 : 1 (NaCl).",
       "en": "Na(I) and Cl(I) both have valence I, giving a 1 : 1 ratio (NaCl)."
      }
     },
     {
      "text": {
       "vi": "K(I) và O(II)",
       "en": "K(I) and O(II)"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"22\" width=\"164\" height=\"96\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"78\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">K(I) + O(II)</text></svg>",
      "alt": {
       "vi": "Cặp thẻ K(I) + O(II).",
       "en": "Pair card K(I) + O(II)."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "K(I) và O(II) cần 2 nguyên tử K ghép 1 nguyên tử O, tạo K₂O (tỉ lệ 2 : 1).",
       "en": "K(I) and O(II) need 2 K per 1 O, forming K₂O (a 2 : 1 ratio)."
      }
     },
     {
      "text": {
       "vi": "Mg(II) và Cl(I)",
       "en": "Mg(II) and Cl(I)"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"22\" width=\"164\" height=\"96\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"78\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Mg(II) + Cl(I)</text></svg>",
      "alt": {
       "vi": "Cặp thẻ Mg(II) + Cl(I).",
       "en": "Pair card Mg(II) + Cl(I)."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Mg(II) và Cl(I) cần 1 Mg ghép 2 Cl, tạo MgCl₂ (tỉ lệ 1 : 2).",
       "en": "Mg(II) and Cl(I) need 1 Mg per 2 Cl, forming MgCl₂ (a 1 : 2 ratio)."
      }
     },
     {
      "text": {
       "vi": "Al(III) và O(II)",
       "en": "Al(III) and O(II)"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"22\" width=\"164\" height=\"96\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"78\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Al(III) + O(II)</text></svg>",
      "alt": {
       "vi": "Cặp thẻ Al(III) + O(II).",
       "en": "Pair card Al(III) + O(II)."
      },
      "bucket": "b3",
      "feedback": {
       "vi": "Al(III) và O(II) cho tỉ lệ chỉ số 2 : 3, tạo công thức Al₂O₃.",
       "en": "Al(III) and O(II) give the 2 : 3 ratio, forming Al₂O₃."
      }
     },
     {
      "text": {
       "vi": "Fe(III) và O(II)",
       "en": "Fe(III) and O(II)"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"22\" width=\"164\" height=\"96\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"78\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Fe(III) + O(II)</text></svg>",
      "alt": {
       "vi": "Cặp thẻ Fe(III) + O(II).",
       "en": "Pair card Fe(III) + O(II)."
      },
      "bucket": "b3",
      "feedback": {
       "vi": "Fe(III) và O(II) cho tỉ lệ chỉ số 2 : 3, tạo công thức Fe₂O₃.",
       "en": "Fe(III) and O(II) give the 2 : 3 ratio, forming Fe₂O₃."
      }
     }
    ]
   }
  }
 ],
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "what-if",
  "prompt": {
   "vi": "Trong tự nhiên, sắt có thể mang hoá trị II hoặc III khi kết hợp với oxygen hoá trị II. Nếu đổi hoá trị sắt từ II sang III thì công thức oxide thay đổi thế nào và vì sao?",
   "en": "Iron can have valence II or III when combining with oxygen(II). If iron's valence changes from II to III, how does the oxide formula change and why?"
  },
  "points": [
   {
    "vi": "Với Fe(II) và O(II), hai hoá trị bằng nhau nên tỉ lệ 1 : 1, công thức là FeO.",
    "en": "With Fe(II) and O(II), equal valences give a 1 : 1 ratio, so the formula is FeO."
   },
   {
    "vi": "Với Fe(III) và O(II), quy tắc hoá trị III × x = II × y cho x/y = 2/3, công thức là Fe₂O₃.",
    "en": "With Fe(III) and O(II), III × x = II × y gives x/y = 2/3, so the formula is Fe₂O₃."
   }
  ],
  "model": {
   "vi": "Khi sắt hoá trị II kết hợp oxygen hoá trị II, tỉ lệ chỉ số rút gọn là 1 : 1 nên công thức là FeO. Khi sắt đổi sang hoá trị III, theo quy tắc hoá trị III × x = II × y ta được x/y = 2/3, nên công thức đổi thành Fe₂O₃ (cần 2 Fe và 3 O để hai tích cùng bằng 6).",
   "en": "With iron(II) and oxygen(II), the simplified ratio is 1 : 1, giving FeO. Changing iron to valence III gives III × x = II × y, so x/y = 2/3 and the formula becomes Fe₂O₃ (both products equal 6)."
  },
  "explain": {
   "vi": "Thay đổi hoá trị của một nguyên tố làm thay đổi tỉ lệ nguyên tử liên kết, dẫn đến công thức chất khác.",
   "en": "Changing an element's valence changes its combining ratio, producing a different chemical formula."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"16\" y=\"42\" width=\"174\" height=\"136\" rx=\"12\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2.5\"/><text x=\"103\" y=\"92\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#166534\">Fe(II) + O(II)</text><text x=\"103\" y=\"142\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#15803d\">→ FeO</text><rect x=\"210\" y=\"42\" width=\"174\" height=\"136\" rx=\"12\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><text x=\"297\" y=\"92\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#c2410c\">Fe(III) + O(II)</text><text x=\"297\" y=\"142\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#ea580c\">→ ?</text></svg>",
   "alt": {
    "vi": "Trái: Fe(II) + O(II) tạo FeO; phải: Fe(III) + O(II) kèm dấu hỏi.",
    "en": "Left: Fe(II) + O(II) gives FeO; right: Fe(III) + O(II) gives ?."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
