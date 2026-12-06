(function () {
  'use strict';

  var lesson = {
    "id": "c7-formula-check",
    "version": 2,
    "minutes": 12,
    "summary": {
      "vi": "Tìm và sửa lỗi công thức.",
      "en": "Find and fix formula errors."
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
      },
      {
        "vi": "hệ số",
        "en": "coefficient"
      }
    ],
    "videos": [
      {
        "kind": "search",
        "lang": "vi",
        "source": "YouTube",
        "title": {
          "vi": "Tìm và sửa lỗi công thức",
          "en": "Find and fix formula errors"
        },
        "url": "https://www.youtube.com/results?search_query=T%C3%ACm+v%C3%A0+s%E1%BB%ADa+l%E1%BB%97i+c%C3%B4ng+th%E1%BB%A9c"
      },
      {
        "kind": "search",
        "lang": "en",
        "source": "YouTube",
        "title": {
          "vi": "Tìm và sửa lỗi công thức",
          "en": "Find and fix formula errors"
        },
        "url": "https://www.youtube.com/results?search_query=Find+and+fix+formula+errors+valency"
      }
    ],
    "steps": {
      "hook": {
        "scenario": {
          "vi": "Hai tấm thẻ ghi MgCl và MgCl₂.",
          "en": "Two cards read MgCl and MgCl₂."
        },
        "prompt": {
          "vi": "Mg hoá trị II, Cl hoá trị I. Tấm nào ghi đúng?",
          "en": "Mg has valency II and Cl valency I. Which card is correct?"
        },
        "options": [
          {
            "text": {
              "vi": "MgCl",
              "en": "MgCl"
            }
          },
          {
            "text": {
              "vi": "MgCl₂",
              "en": "MgCl₂"
            }
          }
        ],
        "answer": 1,
        "reveal": {
          "vi": "MgCl₂ có một Mg hoá trị II và hai Cl hoá trị I.",
          "en": "MgCl₂ has one Mg of valency II and two Cl of valency I."
        }
      },
      "explore": {
        "intro": {
          "vi": "Thử từng cách sửa rồi xem hai tổng có cân và chỉ số có tối giản không.",
          "en": "Try a correction and check the totals and the simplest ratio."
        },
        "widget": "c7-formula-check/balance",
        "props": {
          "cases": [
            {
              "id": "mg",
              "auto": true,
              "text": {
                "vi": "Sửa thẻ MgCl cho đúng.",
                "en": "Correct the MgCl card."
              },
              "formula": "MgCl",
              "left": [
                0,
                "Mg",
                2
              ],
              "right": [
                0,
                "Cl",
                1
              ],
              "options": [
                [
                  1,
                  1
                ],
                [
                  1,
                  2
                ],
                [
                  2,
                  1
                ]
              ]
            },
            {
              "id": "na",
              "auto": true,
              "text": {
                "vi": "Rút gọn tỉ lệ ở thẻ Na₂Cl₂.",
                "en": "Reduce the ratio on the Na₂Cl₂ card."
              },
              "formula": "Na₂Cl₂",
              "left": [
                0,
                "Na",
                1
              ],
              "right": [
                0,
                "Cl",
                1
              ],
              "options": [
                [
                  2,
                  2
                ],
                [
                  2,
                  1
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
            "id": "mg",
            "auto": true,
            "text": {
              "vi": "Sửa thẻ MgCl cho đúng.",
              "en": "Correct the MgCl card."
            }
          },
          {
            "id": "na",
            "auto": true,
            "text": {
              "vi": "Rút gọn tỉ lệ ở thẻ Na₂Cl₂.",
              "en": "Reduce the ratio on the Na₂Cl₂ card."
            }
          }
        ]
      },
      "why": {
        "blocks": [
          {
            "type": "chain",
            "title": {
              "vi": "Sửa công thức",
              "en": "Fix formulas"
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
              "vi": "Hệ số nhân cả công thức. Chỉ số nằm trong công thức và chỉ đếm nguyên tử của nguyên tố đứng trước.",
              "en": "A coefficient multiplies the whole formula. A subscript counts atoms of the preceding element."
            }
          },
          {
            "type": "callout",
            "kind": "myth",
            "text": {
              "vi": "Hai tổng bằng nhau chưa đủ. Chỉ số còn phải ở tỉ lệ tối giản.",
              "en": "Matching totals are only one check. The subscripts must be in the simplest ratio."
            }
          },
          {
            "type": "check",
            "question": {
              "id": "c-count",
              "type": "mcq",
              "kind": "explain",
              "prompt": {
                "vi": "Ở 3H₂O, số 3 đứng trước cho biết gì?",
                "en": "What does the 3 in front of 3H₂O tell you?"
              },
              "explain": {
                "vi": "Hệ số nhân cả nhóm H₂O.",
                "en": "The coefficient multiplies the whole H₂O unit."
              },
              "options": [
                {
                  "text": {
                    "vi": "3 nhóm H₂O",
                    "en": "3 H₂O units"
                  },
                  "feedback": {
                    "vi": "Hệ số nhân cả nhóm H₂O.",
                    "en": "The coefficient multiplies the whole H₂O unit."
                  },
                  "correct": true
                },
                {
                  "text": {
                    "vi": "H có chỉ số 3",
                    "en": "H has subscript 3"
                  },
                  "feedback": {
                    "vi": "Chỉ số H là số 2 viết thấp ngay sau H.",
                    "en": "The H subscript is the small 2 after H."
                  }
                },
                {
                  "text": {
                    "vi": "O có chỉ số 3",
                    "en": "O has subscript 3"
                  },
                  "feedback": {
                    "vi": "O vẫn có chỉ số ngầm định là 1 trong mỗi nhóm.",
                    "en": "O still has an implied subscript of 1 in each unit."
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
            "lesson": "c7-formula-write",
            "note": {
              "vi": "Ở bài trước con lập công thức từ hai hoá trị. Giờ dùng chính hai hoá trị ấy để dò lỗi trong một công thức.",
              "en": "In the previous lesson you wrote a formula from two valencies. Now use those valencies to spot an error."
            }
          }
        ]
      },
      "practice": {
        "questions": [
          {
            "id": "p-reduce",
            "type": "mcq",
            "kind": "find-error",
            "prompt": {
              "vi": "Bạn đã kiểm Ca₂O₂ thấy hai tích bằng nhau. Nếu viết công thức tối giản, con sửa thế nào?",
              "en": "The products for Ca₂O₂ match. How do you write the formula in its simplest form?"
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
                  "vi": "Ca₂O₂",
                  "en": "Ca₂O₂"
                },
                "feedback": {
                  "vi": "Hai tổng cùng bằng 4. Chia cả hai chỉ số cho 2 để được tỉ lệ nhỏ nhất.",
                  "en": "Both totals equal 4. Divide both subscripts by 2 to get the smallest ratio."
                }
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
              }
            ]
          },
          {
            "id": "p-swap",
            "type": "mcq",
            "kind": "connect",
            "figure": { "svg": "<svg viewBox=\"0 0 400 132\" role=\"img\" aria-label=\"Sơ đồ nối lập công thức theo hoá trị với kiểm tra lỗi Al₃Cl\"><rect x=\"14\" y=\"18\" width=\"166\" height=\"96\" rx=\"10\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"1.8\"/><text x=\"97\" y=\"40\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#1D4ED8\" class=\"vi\">Công thức bị ngược</text><text x=\"97\" y=\"40\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#1D4ED8\" class=\"en\">Swapped formula</text><text x=\"97\" y=\"68\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"700\" fill=\"#1E3A8A\">Al₃Cl : 3×III ≠ 1×I</text><text x=\"97\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\" class=\"vi\">9 ≠ 1 → sai quy tắc</text><text x=\"97\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\" class=\"en\">9 ≠ 1 → fails check</text><path d=\"M184 66 H212\" stroke=\"#64748B\" stroke-width=\"2\" fill=\"none\"/><polygon points=\"212,61 222,66 212,71\" fill=\"#64748B\"/><rect x=\"226\" y=\"18\" width=\"160\" height=\"96\" rx=\"10\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"1.8\"/><text x=\"306\" y=\"40\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#047857\" class=\"vi\">Sửa đúng theo hoá trị</text><text x=\"306\" y=\"40\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#047857\" class=\"en\">Fix using valencies</text><text x=\"306\" y=\"68\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"700\" fill=\"#065F46\">Al(III), Cl(I) → AlCl₃</text><text x=\"306\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" fill=\"#047857\" class=\"vi\">1×III = 3×I (đúng)</text><text x=\"306\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" fill=\"#047857\" class=\"en\">1×III = 3×I (balanced)</text></svg>", "alt": {"vi":"Kiểm tra tích chỉ số và hoá trị giúp phát hiện lỗi đặt ngược chỉ số ở Al₃Cl và sửa thành AlCl₃.","en":"Checking subscript × valency catches the swapped subscripts in Al₃Cl and corrects it to AlCl₃."} },
            "prompt": {
              "vi": "Bạn bắt chéo rồi viết Al₃Cl. Dùng Al(III) và Cl(I), con sửa thế nào?",
              "en": "A friend crosses the numbers and writes Al₃Cl. Using Al(III) and Cl(I), how do you fix it?"
            },
            "explain": {
              "vi": "Al cho 1 × 3 = 3, còn Cl cho 3 × 1 = 3. Hai tổng bằng nhau và tỉ lệ đã tối giản.",
              "en": "Al gives 1 × 3 = 3 and Cl gives 3 × 1 = 3. The totals match and the ratio is simplest."
            },
            "options": [
              {
                "text": {
                  "vi": "AlCl₃",
                  "en": "AlCl₃"
                },
                "feedback": {
                  "vi": "Al cho 1 × 3 = 3, còn Cl cho 3 × 1 = 3. Hai tổng bằng nhau và tỉ lệ đã tối giản.",
                  "en": "Al gives 1 × 3 = 3 and Cl gives 3 × 1 = 3. The totals match and the ratio is simplest."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "Al₃Cl",
                  "en": "Al₃Cl"
                },
                "feedback": {
                  "vi": "Al cho 3 × 3 = 9, còn Cl cho 1 × 1 = 1. Hai tổng lệch nhau nên cần đổi chỉ số.",
                  "en": "Al gives 3 × 3 = 9 but Cl gives 1 × 1 = 1. The totals differ, so change the subscripts."
                }
              },
              {
                "text": {
                  "vi": "AlCl",
                  "en": "AlCl"
                },
                "feedback": {
                  "vi": "Al cho 1 × 3 = 3, còn Cl cho 1 × 1 = 1. Hai tổng lệch nhau nên cần đổi chỉ số.",
                  "en": "Al gives 1 × 3 = 3 but Cl gives 1 × 1 = 1. The totals differ, so change the subscripts."
                }
              }
            ]
          },
          {
            "id": "p-prefix",
            "type": "mcq",
            "kind": "what-if",
            "prompt": {
              "vi": "Nếu đổi 2CO₂ thành 3CO₂ thì điều gì đổi?",
              "en": "If 2CO₂ becomes 3CO₂, what changes?"
            },
            "explain": {
              "vi": "Hệ số tăng; mỗi nhóm vẫn có một C và hai O.",
              "en": "The coefficient increases; each unit still has one C and two O."
            },
            "options": [
              {
                "text": {
                  "vi": "Số nhóm CO₂",
                  "en": "The number of CO₂ units"
                },
                "feedback": {
                  "vi": "Hệ số tăng; mỗi nhóm vẫn có một C và hai O.",
                  "en": "The coefficient increases; each unit still has one C and two O."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "Chỉ số của C",
                  "en": "The subscript of C"
                },
                "feedback": {
                  "vi": "C vẫn không có chỉ số viết ra, nghĩa là một C mỗi nhóm.",
                  "en": "C still has no written subscript, meaning one C per unit."
                }
              },
              {
                "text": {
                  "vi": "Chỉ số của O",
                  "en": "The subscript of O"
                },
                "feedback": {
                  "vi": "Chỉ số O vẫn là 2, dù có thêm một nhóm.",
                  "en": "The O subscript is still 2, even with one more unit."
                }
              }
            ]
          },
          {
            "id": "p-product",
            "type": "mcq",
            "kind": "find-error",
            "prompt": {
              "vi": "Bạn viết MgCl, thấy hai chỉ số bằng nhau nên cho là đúng. Sửa thế nào?",
              "en": "A friend writes MgCl and thinks equal subscripts make it correct. How do you fix it?"
            },
            "explain": {
              "vi": "Mg cho 1 × 2 = 2, còn Cl cho 2 × 1 = 2. Hai tổng bằng nhau và tỉ lệ đã tối giản.",
              "en": "Mg gives 1 × 2 = 2 and Cl gives 2 × 1 = 2. The totals match and the ratio is simplest."
            },
            "options": [
              {
                "text": {
                  "vi": "MgCl₂",
                  "en": "MgCl₂"
                },
                "feedback": {
                  "vi": "Mg cho 1 × 2 = 2, còn Cl cho 2 × 1 = 2. Hai tổng bằng nhau và tỉ lệ đã tối giản.",
                  "en": "Mg gives 1 × 2 = 2 and Cl gives 2 × 1 = 2. The totals match and the ratio is simplest."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "MgCl",
                  "en": "MgCl"
                },
                "feedback": {
                  "vi": "Mg cho 1 × 2 = 2, còn Cl cho 1 × 1 = 1. Hai tổng lệch nhau nên cần đổi chỉ số.",
                  "en": "Mg gives 1 × 2 = 2 but Cl gives 1 × 1 = 1. The totals differ, so change the subscripts."
                }
              },
              {
                "text": {
                  "vi": "Mg₂Cl",
                  "en": "Mg₂Cl"
                },
                "feedback": {
                  "vi": "Mg cho 2 × 2 = 4, còn Cl cho 1 × 1 = 1. Hai tổng lệch nhau nên cần đổi chỉ số.",
                  "en": "Mg gives 2 × 2 = 4 but Cl gives 1 × 1 = 1. The totals differ, so change the subscripts."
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
            "id": "a-label",
            "type": "mcq",
            "kind": "real-world",
            "prompt": {
              "vi": "Một nhãn ghi H₂O₂. Có thể viết thành 2H₂O mà vẫn chỉ cùng một chất không?",
              "en": "A label reads H₂O₂. Can it be written as 2H₂O and still name the same substance?"
            },
            "explain": {
              "vi": "Chỉ số là thành phần của mỗi phân tử. Hệ số đếm số phân tử.",
              "en": "Subscripts give each molecule’s composition. Coefficients count molecules."
            },
            "options": [
              {
                "text": {
                  "vi": "Không",
                  "en": "No"
                },
                "feedback": {
                  "vi": "Chỉ số là thành phần của mỗi phân tử. Hệ số đếm số phân tử.",
                  "en": "Subscripts give each molecule’s composition. Coefficients count molecules."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "Có, vì đều có O₂",
                  "en": "Yes, because both have O₂"
                },
                "feedback": {
                  "vi": "O₂ trong H₂O₂ nói mỗi phân tử có hai O; H₂O chỉ có một O mỗi phân tử.",
                  "en": "H₂O₂ has two O atoms per molecule; H₂O has one."
                }
              },
              {
                "text": {
                  "vi": "Có, vì đều có H₂",
                  "en": "Yes, because both have H₂"
                },
                "feedback": {
                  "vi": "2H₂O có hai H trong mỗi phân tử và bốn H tổng cộng.",
                  "en": "2H₂O has two H per molecule and four H in total."
                }
              }
            ]
          },
          {
            "id": "a-label-salt",
            "type": "mcq",
            "kind": "real-world",
            "prompt": {
              "vi": "Trên thẻ tên chất có Na₂Cl₂. Thẻ nào ghi đúng tỉ lệ đơn giản nhất của sodium chloride?",
              "en": "A label says Na₂Cl₂. Which label gives the simplest ratio for sodium chloride?"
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
                  "vi": "Na₂Cl₂",
                  "en": "Na₂Cl₂"
                },
                "feedback": {
                  "vi": "Hai tổng cùng bằng 2. Chia cả hai chỉ số cho 2 để được tỉ lệ nhỏ nhất.",
                  "en": "Both totals equal 2. Divide both subscripts by 2 to get the smallest ratio."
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
              "vi": "Thẻ ghi Al₃O₂. Al hoá trị III, O hoá trị II. Con sửa thế nào để hai tích cùng bằng 6?",
              "en": "A card reads Al₃O₂. Aluminium has valency III and oxygen valency II. How can you make both products 6?"
            },
            "options": [
              {
                "text": {
                  "vi": "Viết Al₂O₃",
                  "en": "Write Al₂O₃"
                },
                "feedback": {
                  "vi": "Hai Al góp 6 và ba O góp 6. Cặp 2 và 3 không rút gọn được.",
                  "en": "Two Al give 6 and three O give 6. The pair 2 and 3 cannot be reduced."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "Giữ Al₃O₂",
                  "en": "Keep Al₃O₂"
                },
                "feedback": {
                  "vi": "Ba Al góp 9, hai O góp 4. Hai tích chưa cân.",
                  "en": "Three Al give 9 and two O give 4. The products do not match."
                }
              },
              {
                "text": {
                  "vi": "Viết Al₆O₆",
                  "en": "Write Al₆O₆"
                },
                "feedback": {
                  "vi": "6 là tổng hoá trị cần đạt mỗi bên. Con phải chia cho hoá trị để tìm chỉ số.",
                  "en": "6 is the total for each side. Divide by each valency to find the subscripts."
                }
              }
            ],
            "explain": {
              "vi": "Dùng tổng chung 6 từ bài lập công thức. Chia cho 3 được 2 Al, chia cho 2 được 3 O.",
              "en": "Reuse the common total of 6. Divide by 3 for 2 Al and by 2 for 3 O."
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
              "vi": "Hệ số nhân cả công thức. Chỉ số nằm trong công thức và chỉ đếm nguyên tử của nguyên tố đứng trước.",
              "en": "A coefficient multiplies the whole formula. A subscript counts atoms of the preceding element."
            }
          },
          {
            "id": "example",
            "front": {
              "vi": "Ở 3H₂O, số 3 đứng trước cho biết gì?",
              "en": "What does the 3 in front of 3H₂O tell you?"
            },
            "back": {
              "vi": "Hệ số nhân cả nhóm H₂O.",
              "en": "The coefficient multiplies the whole H₂O unit."
            }
          }
        ]
      }
    }
  };
  var points = [{"vi": "Đọc đúng chỉ số trước.", "en": "Read the subscripts first."}, {"vi": "Tính hai tổng để phát hiện lỗi.", "en": "Find errors by comparing the totals."}, {"vi": "Hai tổng cân nhau và tỉ lệ đã tối giản.", "en": "The totals match and the ratio is simplest."}];
  var values = ["MgCl₂", "1 × II", "2 × I"];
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
  lesson.steps.hook.figure = { svg: KL.svg.card(T(200, 105, 'Mg     Cl', 'Mg     Cl', { size: 44, weight: 800, fill: '#153054' }), 170),
    alt: { vi: 'Thẻ kí hiệu Mg     Cl', en: 'Symbol card Mg     Cl' } };
  lesson.steps.why.blocks[0].items = points.map(function (_, i) { return diagram(i); });
  // The same example and visual order carry through all three short lessons.
  var bridge = [
    ['Tìm hoá trị', 'Find valency', 'MgCl₂  →  Mg (II)'],
    ['Lập công thức', 'Write the formula', 'Mg (II) + Cl (I)  →  MgCl₂'],
    ['Kiểm tra', 'Check the ratio', '1 × 2 = 2 × 1']
  ].map(function (row, i) {
    var y = 12 + 106 * i, active = i === 2;
    return '<rect x="20" y="' + y + '" width="360" height="89" rx="15" fill="' + (active ? '#cfe3ff' : '#f2f5fa') + '" stroke="' + (active ? '#1e40af' : '#8496b1') + '" stroke-width="2"/>' +
      T(200, y + 26, row[0], row[1], { size: 20, weight: 700, fill: '#153054' }) +
      T(200, y + 76, row[2], row[2], { size: 23, weight: 700, fill: '#153054' }) +
      (i < 2 ? KL.svg.arrow(200, y + 91, 200, y + 103, '#374e69', 2) : '');
  }).join('');
  lesson.steps.summary.figure = {
    svg: KL.svg.card(bridge, 323),
    alt: {"vi": "MgCl₂: một Mg hoá trị II và hai Cl hoá trị I. Cặp chỉ số 1 và 2 cân hai tích. Kiểm lại từng tích được 2.", "en": "MgCl₂: one Mg of valency II and two Cl of valency I. Subscripts 1 and 2 balance the products. Both products equal 2."},
    caption: {"vi": "Dùng lại cách lập công thức. Hai tích phải bằng nhau và chỉ số ở tỉ lệ nhỏ nhất.", "en": "Reuse the formula rule. Both products must match and the subscripts must be in the simplest ratio."}
  };
  lesson.steps.apply.figure = {
    svg: KL.svg.card(T(200, 62, "Al (III)     O (II)", "Al (III)     O (II)", { size: 32, weight: 800, fill: '#153054' }) +
      T(200, 110, "Al₃O₂", "Al₃O₂", { size: 24, weight: 700, fill: '#153054' }), 145),
    alt: {"vi": "Thẻ ghi Al₃O₂, Al hoá trị III và O hoá trị II.", "en": "Card showing Al₃O₂, aluminium of valency III and oxygen of valency II."}
  };
  lesson.steps.summary.keyPoints = points.map(function (_, i) { return diagram(i); });
  KL.registerLesson(lesson);
})();
