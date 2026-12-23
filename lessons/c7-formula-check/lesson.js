(function () {
  'use strict';

  var lesson = {
    "id": "c7-formula-check",
    "version": 4,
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
        "kind": "video",
        "lang": "vi",
        "source": "BÀI HỌC THÚ VỊ",
        "verified": "2026-12-16",
        "title": {
          "vi": "Cách nhanh kiểm tra công thức hoá học bằng hoá trị",
          "en": "A quick way to check a formula using valency"
        },
        "url": "https://www.youtube.com/watch?v=E7EEUNlOlCg"
      },
      {
        "kind": "video",
        "lang": "vi",
        "source": "Học trực tuyến OLM",
        "verified": "2026-12-16",
        "title": {
          "vi": "Công thức hoá học cho biết gì, quy tắc hoá trị",
          "en": "What a formula tells you, and the valency rule"
        },
        "url": "https://www.youtube.com/watch?v=pb1wA4aqkLw"
      },
      {
        "kind": "video",
        "lang": "vi",
        "source": "VietJack Tiểu học & THCS",
        "verified": "2026-12-16",
        "title": {
          "vi": "Bảng hoá trị thường gặp và bài tập kiểm tra công thức",
          "en": "Common valencies and formula-checking exercises"
        },
        "url": "https://www.youtube.com/watch?v=jltuhBJoiPc"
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
                "vi": "Rút gọn tỉ lệ ở thẻ K₂Br₂.",
                "en": "Reduce the ratio on the K₂Br₂ card."
              },
              "formula": "K₂Br₂",
              "left": [
                0,
                "K",
                1
              ],
              "right": [
                0,
                "Br",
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
              "vi": "Rút gọn tỉ lệ ở thẻ K₂Br₂.",
              "en": "Reduce the ratio on the K₂Br₂ card."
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
                    "vi": "Có 3 nhóm H₂O",
                    "en": "Three H₂O units"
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
                  "vi": "Đổi lại thành CaO",
                  "en": "Change to CaO"
                },
                "feedback": {
                  "vi": "Ca cho 1 × 2 = 2, còn O cho 1 × 2 = 2. Hai tổng bằng nhau và tỉ lệ đã tối giản.",
                  "en": "Ca gives 1 × 2 = 2 and O gives 1 × 2 = 2. The totals match and the ratio is simplest."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "Giữ nguyên Ca₂O₂",
                  "en": "Keep as Ca₂O₂"
                },
                "feedback": {
                  "vi": "Hai tổng cùng bằng 4. Chia cả hai chỉ số cho 2 để được tỉ lệ nhỏ nhất.",
                  "en": "Both totals equal 4. Divide both subscripts by 2 to get the smallest ratio."
                }
              },
              {
                "text": {
                  "vi": "Đổi lại thành CaO₂",
                  "en": "Change to CaO₂"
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
                  "en": "Number of CO₂ units"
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
              "vi": "Bạn viết KS cho K(I) và S(II), thấy hai chỉ số bằng nhau nên cho là đúng. Sửa thế nào?",
              "en": "A friend writes KS for K(I) and S(II) and thinks equal subscripts make it correct. How do you fix it?"
            },
            "explain": {
              "vi": "K cho 2 × 1 = 2, còn S cho 1 × 2 = 2. Hai tổng bằng nhau và tỉ lệ đã tối giản.",
              "en": "K gives 2 × 1 = 2 and S gives 1 × 2 = 2. The totals match and the ratio is simplest."
            },
            "options": [
              {
                "text": {
                  "vi": "K₂S",
                  "en": "K₂S"
                },
                "feedback": {
                  "vi": "K cho 2 × 1 = 2, còn S cho 1 × 2 = 2. Hai tổng bằng nhau và tỉ lệ đã tối giản.",
                  "en": "K gives 2 × 1 = 2 and S gives 1 × 2 = 2. The totals match and the ratio is simplest."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "KS",
                  "en": "KS"
                },
                "feedback": {
                  "vi": "K cho 1 × 1 = 1, còn S cho 1 × 2 = 2. Hai tổng lệch nhau nên cần đổi chỉ số.",
                  "en": "K gives 1 × 1 = 1 but S gives 1 × 2 = 2. The totals differ, so change the subscripts."
                }
              },
              {
                "text": {
                  "vi": "KS₂",
                  "en": "KS₂"
                },
                "feedback": {
                  "vi": "K cho 1 × 1 = 1, còn S cho 2 × 2 = 4. Hai tổng lệch nhau nên cần đổi chỉ số.",
                  "en": "K gives 1 × 1 = 1 but S gives 2 × 2 = 4. The totals differ, so change the subscripts."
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
                  "vi": "Không, đó là hai chất khác nhau",
                  "en": "No, those are two different substances"
                },
                "feedback": {
                  "vi": "Chỉ số là thành phần của mỗi phân tử. Hệ số đếm số phân tử.",
                  "en": "Subscripts give each molecule’s composition. Coefficients count molecules."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "Có, vì cả hai công thức đều có O₂",
                  "en": "Yes, because both formulas include O₂"
                },
                "feedback": {
                  "vi": "O₂ trong H₂O₂ nói mỗi phân tử có hai O; H₂O chỉ có một O mỗi phân tử.",
                  "en": "H₂O₂ has two O atoms per molecule; H₂O has one."
                }
              },
              {
                "text": {
                  "vi": "Có, vì cả hai công thức đều có H₂",
                  "en": "Yes, because both formulas include H₂"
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
              "vi": "Trên thẻ tên chất có Na₂Cl₂. Con sửa thẻ thế nào để đúng tỉ lệ đơn giản nhất của sodium chloride?",
              "en": "A label says Na₂Cl₂. How do you fix the card to show sodium chloride's simplest ratio?"
            },
            "explain": {
              "vi": "Na cho 1 × 1 = 1, còn Cl cho 1 × 1 = 1. Hai tổng bằng nhau và tỉ lệ đã tối giản.",
              "en": "Na gives 1 × 1 = 1 and Cl gives 1 × 1 = 1. The totals match and the ratio is simplest."
            },
            "options": [
              {
                "text": {
                  "vi": "Sửa lại thành NaCl",
                  "en": "Change it to NaCl"
                },
                "feedback": {
                  "vi": "Na cho 1 × 1 = 1, còn Cl cho 1 × 1 = 1. Hai tổng bằng nhau và tỉ lệ đã tối giản.",
                  "en": "Na gives 1 × 1 = 1 and Cl gives 1 × 1 = 1. The totals match and the ratio is simplest."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "Giữ nguyên Na₂Cl₂",
                  "en": "Keep it as Na₂Cl₂"
                },
                "feedback": {
                  "vi": "Hai tổng cùng bằng 2. Chia cả hai chỉ số cho 2 để được tỉ lệ nhỏ nhất.",
                  "en": "Both totals equal 2. Divide both subscripts by 2 to get the smallest ratio."
                }
              },
              {
                "text": {
                  "vi": "Sửa lại thành Na₂Cl",
                  "en": "Change it to Na₂Cl"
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
              "vi": "Nhãn một lọ chất hút ẩm ghi nhầm P₅O₂. Biết P hoá trị V, O hoá trị II, con sửa công thức thế nào?",
              "en": "A drying-agent label wrongly reads P₅O₂. With P at valency V and O at valency II, how do you fix the formula?"
            },
            "options": [
              {
                "text": {
                  "vi": "Viết P₂O₅",
                  "en": "Write P₂O₅"
                },
                "feedback": {
                  "vi": "Hai P góp 10 và năm O góp 10. Cặp 2 và 5 không rút gọn được.",
                  "en": "Two P give 10 and five O give 10. The pair 2 and 5 cannot be reduced."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "Giữ P₅O₂",
                  "en": "Keep P₅O₂"
                },
                "feedback": {
                  "vi": "Năm P góp 25, hai O góp 4. Hai tích chưa cân.",
                  "en": "Five P give 25 and two O give 4. The products do not match."
                }
              },
              {
                "text": {
                  "vi": "Viết P₁₀O₁₀",
                  "en": "Write P₁₀O₁₀"
                },
                "feedback": {
                  "vi": "10 là tổng hoá trị mỗi bên, không phải số nguyên tử. Con phải chia cho hoá trị để tìm chỉ số.",
                  "en": "10 is the total for each side, not the number of atoms. Divide by each valency to find the subscripts."
                }
              }
            ],
            "explain": {
              "vi": "Tổng chung là 10. Chia cho 5 được 2 P, chia cho 2 được 5 O.",
              "en": "The shared total is 10. Divide by 5 for 2 P and by 2 for 5 O."
            }
          }
        ]
      },
      "review": {
        "cards": [
          {
            "id": "rule",
            "front": {
              "vi": "Khi soát lỗi công thức hai nguyên tố, điều kiện nào phải đạt?",
              "en": "When checking a two-element formula, what condition must hold?"
            },
            "back": {
              "vi": "Tích chỉ số nhân hoá trị hai bên phải bằng nhau và tỉ lệ chỉ số phải tối giản.",
              "en": "Both subscript × valency products must be equal, and the subscripts must be in the simplest ratio."
            }
          },
          {
            "id": "count",
            "front": {
              "vi": "Số nhỏ viết thấp áp dụng cho nguyên tố nào?",
              "en": "Which element does a small subscript apply to?"
            },
            "back": {
              "vi": "Số viết thấp ở chân chỉ áp dụng cho đúng nguyên tố đứng liền trước nó.",
              "en": "A subscript applies strictly to the single element symbol right before it."
            }
          },
          {
            "id": "one",
            "front": {
              "vi": "Kí hiệu không ghi chỉ số thì con tính chỉ số bằng mấy?",
              "en": "What subscript do you use when none is written?"
            },
            "back": {
              "vi": "Ta tính chỉ số bằng 1 vì quy ước không ghi số 1 sau kí hiệu nguyên tố.",
              "en": "Use 1, because chemical formulas omit the subscript 1 after a symbol."
            }
          },
          {
            "id": "myth",
            "front": {
              "vi": "Vì sao không được thay 2H₂O bằng H₂O₂ dù đều có số 2?",
              "en": "Why can you not replace 2H₂O with H₂O₂ even though both have a 2?"
            },
            "back": {
              "vi": "Số 2 đứng trước đếm hai phân tử nước, còn số 2 ở chân O đổi thành một chất khác hẳn.",
              "en": "The front 2 counts two water molecules, while a subscript 2 on O creates a different substance."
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
    svg: KL.svg.card(T(200, 62, "P (V)     O (II)", "P (V)     O (II)", { size: 32, weight: 800, fill: '#153054' }) +
      T(200, 110, "P₅O₂", "P₅O₂", { size: 24, weight: 700, fill: '#153054' }), 145),
    alt: {"vi": "Nhãn lọ chất hút ẩm ghi P₅O₂, P hoá trị V và O hoá trị II.", "en": "Drying-agent label showing P₅O₂, P of valency V and O of valency II."}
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
  function sideBox(x, y, s, fill, stroke) {
    return '<rect x="' + x + '" y="' + y + '" width="128" height="50" rx="12" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>' +
      T(x + 64, y + 32, s, s, { size: 20, weight: 800, fill: NAVY });
  }
  var figSiO3 = KL.svg.card(
    T(44, 66, 'SiO₂', 'SiO₂', { size: 24, weight: 800, fill: NAVY }) +
    sideBox(84, 34, '1 × IV = 4', '#dbeafe', '#1e40af') + T(233, 68, '=', '=', { size: 28, weight: 800, fill: NAVY }) + sideBox(254, 34, '2 × II = 4', '#fef3c7', '#b45309') +
    '<line x1="20" y1="110" x2="380" y2="110" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="6 5"/>' +
    T(44, 166, 'SiO₃', 'SiO₃', { size: 24, weight: 800, fill: WARN }) +
    sideBox(84, 134, '1 × IV = ?', '#dbeafe', '#1e40af') + T(233, 168, '?', '?', { size: 28, weight: 800, fill: WARN }) + sideBox(254, 134, '3 × II = ?', '#fef3c7', '#b45309'), 210);
  insertAfter(lesson.steps.practice.questions, 'p-prefix', { id: 'c7-fc-whatif-change-sub-sio2', type: 'mcq', kind: 'what-if',
    prompt: { vi: 'Công thức SiO₂ đúng với Si(IV) và O(II) vì 1 × 4 = 2 × 2 = 4. Nếu đổi chỉ số O thành 3 (viết SiO₃), hai tích thay đổi thế nào?', en: 'SiO₂ is correct for Si(IV) and O(II) because 1 × 4 = 2 × 2 = 4. If O\'s subscript changes to 3 (SiO₃), how do the two products change?' },
    figure: { svg: figSiO3, alt: { vi: 'Hàng trên minh hoạ SiO₂ cân bằng 1 nhân 4 bằng 2 nhân 2 bằng 4; hàng dưới là SiO₃ với hai tích 1 nhân 4 và 3 nhân 2 để dấu hỏi.', en: 'Top row shows SiO₂ balanced with 1 × IV = 4 and 2 × II = 4; bottom row shows SiO₃ with 1 × IV = ? and 3 × II = ?.' } },
    options: opts([
      ['Bên Si vẫn là 4, bên O tăng lên 6 nên hai tích lệch nhau', 'Si stays 4 while O rises to 6, so the two products no longer match', 'Đúng. Chỉ số của Si không đổi (1 × 4 = 4), còn bên O thành 3 × 2 = 6; hai tích lệch nhau nên SiO₃ sai.', 'Right. Si\'s subscript stays 1 (1 × 4 = 4), while O becomes 3 × 2 = 6; the products mismatch, so SiO₃ is wrong.'],
      ['Cả hai bên cùng tăng lên 6 nên công thức vẫn đúng', 'Both sides rise to 6 together, so the formula remains correct', 'Chỉ số 3 đứng sau O chỉ nhân cho O (3 × 2 = 6), không làm thay đổi tích bên Si (vẫn 1 × 4 = 4).', 'The subscript 3 after O multiplies only O (3 × 2 = 6) and does not change Si\'s product (still 1 × 4 = 4).'],
      ['Bên Si thành 12, bên O thành 6 nên rút gọn lại được', 'Si becomes 12 while O becomes 6, which can then be simplified', 'Chỉ số của O không nhân sang Si; bên Si chỉ có 1 nguyên tử nên tích vẫn là 1 × 4 = 4.', 'O\'s subscript does not multiply Si; with 1 Si atom, Si\'s product remains 1 × 4 = 4.']
    ]),
    explain: { vi: 'Đổi chỉ số O từ 2 thành 3 làm tích bên O tăng từ 4 lên 6, trong khi bên Si giữ nguyên 4, nên công thức SiO₃ sai.', en: 'Changing O\'s subscript from 2 to 3 raises O\'s product from 4 to 6 while Si stays 4, making SiO₃ incorrect.' } });
  KL.registerLesson(lesson);
})();
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("c7-formula-check", {
 "figures": {
  "p-reduce": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"20\" y=\"34\" width=\"154\" height=\"148\" rx=\"12\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><text x=\"97\" y=\"74\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e40af\">Ca₂O₂</text><text x=\"97\" y=\"114\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#166534\">II × 2 = 4</text><text x=\"97\" y=\"148\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#166534\">II × 2 = 4</text><line x1=\"182\" y1=\"108\" x2=\"258\" y2=\"108\" stroke=\"#ea580c\" stroke-width=\"3.5\"/><polygon points=\"266,108 258,111.6 258,104.4\" fill=\"#ea580c\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"224\" y=\"72\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#c2410c\">Rút gọn?</text><text class=\"en\" x=\"224\" y=\"93\" text-anchor=\"middle\" font-size=\"18\" fill=\"#c2410c\">Simplify?</text></g><rect x=\"274\" y=\"64\" width=\"106\" height=\"88\" rx=\"12\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><text x=\"327\" y=\"118\" text-anchor=\"middle\" font-size=\"32\" font-weight=\"700\" fill=\"#c2410c\">?</text></svg>",
   "alt": {
    "vi": "Thẻ Ca2O2 có tích II × 2 = 4 bằng nhau, mũi tên rút gọn sang dấu hỏi.",
    "en": "Card Ca2O2 with balanced products II × 2 = 4 pointing via simplify arrow to ?."
   }
  },
  "p-swap": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"36\" y=\"24\" width=\"328\" height=\"54\" rx=\"10\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"200\" y=\"59\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e40af\">Al(III) ,  Cl(I)</text><rect x=\"86\" y=\"102\" width=\"144\" height=\"74\" rx=\"12\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><text x=\"158\" y=\"148\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#991b1b\">Al₃Cl</text><circle cx=\"294\" cy=\"139\" r=\"26\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><text x=\"294\" y=\"148\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#ea580c\">?</text></svg>",
   "alt": {
    "vi": "Thẻ ghi Al(III), Cl(I) và công thức viết ngược Al3Cl kèm dấu chấm hỏi cam.",
    "en": "Card showing Al(III), Cl(I) and swapped formula Al3Cl with an orange question mark."
   }
  },
  "p-prefix": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"14\" y=\"20\" width=\"152\" height=\"148\" rx=\"12\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><circle cx=\"62\" cy=\"66\" r=\"13\" fill=\"#ef4444\" stroke=\"#991b1b\" stroke-width=\"1.5\"/><circle cx=\"90\" cy=\"66\" r=\"13\" fill=\"#1e293b\"/><circle cx=\"118\" cy=\"66\" r=\"13\" fill=\"#ef4444\" stroke=\"#991b1b\" stroke-width=\"1.5\"/><circle cx=\"62\" cy=\"124\" r=\"13\" fill=\"#ef4444\" stroke=\"#991b1b\" stroke-width=\"1.5\"/><circle cx=\"90\" cy=\"124\" r=\"13\" fill=\"#1e293b\"/><circle cx=\"118\" cy=\"124\" r=\"13\" fill=\"#ef4444\" stroke=\"#991b1b\" stroke-width=\"1.5\"/><text x=\"90\" y=\"198\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">2 CO₂</text><line x1=\"172\" y1=\"94\" x2=\"210\" y2=\"94\" stroke=\"#2563eb\" stroke-width=\"3\"/><polygon points=\"218,94 209,99 209,89\" fill=\"#2563eb\"/><rect x=\"224\" y=\"20\" width=\"162\" height=\"148\" rx=\"12\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><circle cx=\"277\" cy=\"52\" r=\"12\" fill=\"#ef4444\" stroke=\"#991b1b\" stroke-width=\"1.5\"/><circle cx=\"305\" cy=\"52\" r=\"12\" fill=\"#1e293b\"/><circle cx=\"333\" cy=\"52\" r=\"12\" fill=\"#ef4444\" stroke=\"#991b1b\" stroke-width=\"1.5\"/><circle cx=\"277\" cy=\"94\" r=\"12\" fill=\"#ef4444\" stroke=\"#991b1b\" stroke-width=\"1.5\"/><circle cx=\"305\" cy=\"94\" r=\"12\" fill=\"#1e293b\"/><circle cx=\"333\" cy=\"94\" r=\"12\" fill=\"#ef4444\" stroke=\"#991b1b\" stroke-width=\"1.5\"/><circle cx=\"277\" cy=\"136\" r=\"12\" fill=\"#ef4444\" stroke=\"#991b1b\" stroke-width=\"1.5\"/><circle cx=\"305\" cy=\"136\" r=\"12\" fill=\"#1e293b\"/><circle cx=\"333\" cy=\"136\" r=\"12\" fill=\"#ef4444\" stroke=\"#991b1b\" stroke-width=\"1.5\"/><text x=\"305\" y=\"198\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#ea580c\">3 CO₂  (?)</text></svg>",
   "alt": {
    "vi": "Thẻ trái 2CO2 với 2 cụm phân tử, mũi tên sang thẻ phải 3CO2 kèm dấu hỏi.",
    "en": "Left card 2CO2 pointing to right card 3CO2 with a question mark on what changes."
   }
  },
  "p-product": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><text x=\"200\" y=\"34\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">KS ?</text><line x1=\"70\" y1=\"132\" x2=\"330\" y2=\"168\" stroke=\"#475569\" stroke-width=\"4\"/><polygon points=\"200,150 184,186 216,186\" fill=\"#94a3b8\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"34\" y=\"64\" width=\"128\" height=\"48\" rx=\"8\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"98\" y=\"94\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">I × 1 = 1</text><rect x=\"238\" y=\"92\" width=\"128\" height=\"48\" rx=\"8\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"302\" y=\"122\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#9a3412\">II × 1 = 2</text></svg>",
   "alt": {
    "vi": "Cân kiểm tra KS lệch giữa I × 1 = 1 và II × 1 = 2, bên phải nặng hơn, kèm dấu hỏi.",
    "en": "Tilted balance for KS comparing I × 1 = 1 against II × 1 = 2, right side heavier, with ?."
   }
  },
  "a-label": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"200\" y1=\"16\" x2=\"200\" y2=\"204\" stroke=\"#cbd5e1\" stroke-width=\"2\" stroke-dasharray=\"5 5\"/><line x1=\"80\" y1=\"96\" x2=\"120\" y2=\"96\" stroke=\"#475569\" stroke-width=\"4\"/><circle cx=\"80\" cy=\"96\" r=\"18\" fill=\"#ef4444\"/><circle cx=\"120\" cy=\"96\" r=\"18\" fill=\"#ef4444\"/><circle cx=\"52\" cy=\"116\" r=\"11\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"2\"/><circle cx=\"148\" cy=\"116\" r=\"11\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"2\"/><text x=\"100\" y=\"174\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#dc2626\">H₂O₂</text><circle cx=\"256\" cy=\"96\" r=\"16\" fill=\"#ef4444\"/><circle cx=\"240\" cy=\"116\" r=\"9\" fill=\"#bae6fd\"/><circle cx=\"272\" cy=\"116\" r=\"9\" fill=\"#bae6fd\"/><circle cx=\"344\" cy=\"96\" r=\"16\" fill=\"#ef4444\"/><circle cx=\"328\" cy=\"116\" r=\"9\" fill=\"#bae6fd\"/><circle cx=\"360\" cy=\"116\" r=\"9\" fill=\"#bae6fd\"/><text x=\"300\" y=\"174\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#0284c7\">2H₂O</text><text x=\"200\" y=\"52\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#ea580c\">?</text></svg>",
   "alt": {
    "vi": "Trái: phân tử H2O2 gồm 2 O nối nhau và 2 H; phải: 2 phân tử H2O tách rời.",
    "en": "Left: one H2O2 molecule with linked O atoms; right: two separate H2O molecules with ?."
   }
  },
  "a-bridge": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"116\" y=\"22\" width=\"168\" height=\"62\" rx=\"12\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><text x=\"200\" y=\"62\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#991b1b\">P₅O₂</text><rect x=\"18\" y=\"114\" width=\"174\" height=\"72\" rx=\"12\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2\"/><rect x=\"208\" y=\"114\" width=\"174\" height=\"72\" rx=\"12\" fill=\"#ecfdf5\" stroke=\"#16a34a\" stroke-width=\"2\"/><text x=\"105\" y=\"158\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e40af\">V × ? = ?</text><text x=\"295\" y=\"158\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#166534\">II × ? = ?</text></svg>",
   "alt": {
    "vi": "Nhãn P5O2 viết sai, bên dưới có hai ô tích V × ? = ? và II × ? = ?.",
    "en": "Incorrect P5O2 label with two product boxes V × ? = ? and II × ? = ? below."
   }
  }
 },
 "cards": {
  "rule": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><text x=\"172\" y=\"54\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#dc2626\">a</text><text x=\"228\" y=\"54\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">b</text><text x=\"200\" y=\"92\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#1e293b\">AₓBᵧ</text><rect x=\"74\" y=\"122\" width=\"252\" height=\"68\" rx=\"14\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"3\"/><text x=\"200\" y=\"165\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#166534\">a × x = b × y</text></svg>",
   "alt": {
    "vi": "Công thức AxBy với hoá trị a, b phía trên và quy tắc a × x = b × y.",
    "en": "Formula AxBy with valences a, b above and boxed rule a × x = b × y."
   }
  },
  "count": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><text x=\"200\" y=\"120\" text-anchor=\"middle\" font-size=\"48\" font-weight=\"700\" fill=\"#1e293b\"><tspan fill=\"#2563eb\">2</tspan>H<tspan dy=\"12\" font-size=\"28\" fill=\"#ea580c\">2</tspan><tspan dy=\"-12\">O</tspan></text><line x1=\"124\" y1=\"54\" x2=\"146\" y2=\"76\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><polygon points=\"151,81 142,78 148,72\" fill=\"#2563eb\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"68\" y=\"34\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">2 phân tử</text><text class=\"en\" x=\"68\" y=\"55\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e40af\">2 molecules</text></g><line x1=\"258\" y1=\"162\" x2=\"232\" y2=\"140\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><polygon points=\"227,135 236,137 231,144\" fill=\"#ea580c\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"312\" y=\"180\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#9a3412\">2 nguyên tử H</text><text class=\"en\" x=\"312\" y=\"201\" text-anchor=\"middle\" font-size=\"18\" fill=\"#9a3412\">2 H atoms</text></g></svg>",
   "alt": {
    "vi": "Kí hiệu 2H2O chỉ rõ 2 lớn là 2 phân tử, 2 nhỏ là 2 nguyên tử H.",
    "en": "Notation 2H2O pointing to coefficient 2 (2 molecules) and subscript 2 (2 H atoms)."
   }
  },
  "one": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"24\" y=\"28\" width=\"352\" height=\"52\" rx=\"10\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"200\" y=\"62\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e40af\">H₂O₁  →  H₂O</text><rect x=\"24\" y=\"94\" width=\"352\" height=\"52\" rx=\"10\" fill=\"#ecfdf5\" stroke=\"#16a34a\" stroke-width=\"2\"/><text x=\"200\" y=\"128\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#166534\">Na₁Cl₁  →  NaCl</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"176\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">Chỉ số 1 không viết</text><text class=\"en\" x=\"200\" y=\"197\" text-anchor=\"middle\" font-size=\"18\" fill=\"#dc2626\">Omit subscript 1</text></g></svg>",
   "alt": {
    "vi": "H2O1 viết thành H2O và Na1Cl1 viết thành NaCl vì chỉ số 1 không cần viết.",
    "en": "H2O1 becomes H2O and Na1Cl1 becomes NaCl because subscript 1 is omitted."
   }
  },
  "myth": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"14\" y=\"42\" width=\"158\" height=\"136\" rx=\"12\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><text x=\"93\" y=\"92\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e40af\">2H₂O</text><g class=\"bi-svg\"><text class=\"vi\" x=\"93\" y=\"132\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e40af\">2 phân tử nước</text><text class=\"en\" x=\"93\" y=\"153\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e40af\">2 water mol.</text></g><text x=\"200\" y=\"118\" text-anchor=\"middle\" font-size=\"34\" font-weight=\"700\" fill=\"#dc2626\">≠</text><rect x=\"228\" y=\"42\" width=\"158\" height=\"136\" rx=\"12\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><text x=\"307\" y=\"92\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#991b1b\">H₂O₂</text><g class=\"bi-svg\"><text class=\"vi\" x=\"307\" y=\"132\" text-anchor=\"middle\" font-size=\"18\" fill=\"#991b1b\">1 chất khác</text><text class=\"en\" x=\"307\" y=\"153\" text-anchor=\"middle\" font-size=\"18\" fill=\"#991b1b\">Other subst.</text></g></svg>",
   "alt": {
    "vi": "So sánh 2H2O (2 phân tử nước) khác hoàn toàn H2O2 (1 phân tử chất khác).",
    "en": "Comparing 2H2O (2 water molecules) not equal to H2O2 (1 different molecule)."
   }
  }
 },
 "games": [
  {
   "step": "practice",
   "replace": null,
   "q": {
    "id": "p-formula-valid-sort",
    "type": "classify",
    "kind": "explain",
    "prompt": {
     "vi": "Biết Na(I), Ca(II), Al(III), O(II), Cl(I). Xếp mỗi công thức hoá học vào nhóm \"Viết đúng\" hoặc \"Viết sai\".",
     "en": "Given Na(I), Ca(II), Al(III), O(II), Cl(I), sort each chemical formula into \"Correct\" or \"Incorrect\"."
    },
    "explain": {
     "vi": "Một công thức hợp chất hai nguyên tố đúng phải thoả mãn quy tắc hoá trị (a × x = b × y) và có chỉ số rút gọn tối giản.",
     "en": "A valid binary formula must satisfy the valence rule (a × x = b × y) and use simplified subscripts."
    },
    "buckets": [
     {
      "id": "b1",
      "label": {
       "vi": "Viết đúng",
       "en": "Correct"
      }
     },
     {
      "id": "b2",
      "label": {
       "vi": "Viết sai",
       "en": "Incorrect"
      }
     }
    ],
    "items": [
     {
      "text": {
       "vi": "Al₂O₃",
       "en": "Al₂O₃"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"22\" width=\"164\" height=\"96\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"80\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">Al₂O₃</text></svg>",
      "alt": {
       "vi": "Thẻ lớn ghi công thức Al2O3.",
       "en": "Large card showing Al2O3."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Kiểm tra quy tắc hoá trị: III × 2 = 6 bằng II × 3 = 6 và đã tối giản, nên Al₂O₃ đúng.",
       "en": "Valence rule gives III × 2 = 6 = II × 3 and simplified, so Al₂O₃ is correct."
      }
     },
     {
      "text": {
       "vi": "Al₃O₂",
       "en": "Al₃O₂"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"22\" width=\"164\" height=\"96\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"80\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">Al₃O₂</text></svg>",
      "alt": {
       "vi": "Thẻ lớn ghi công thức Al3O2.",
       "en": "Large card showing Al3O2."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Tích hoá trị bị lệch: III × 3 = 9 khác II × 2 = 4; đúng phải là Al₂O₃.",
       "en": "Products disagree: III × 3 = 9 ≠ II × 2 = 4; it should be Al₂O₃."
      }
     },
     {
      "text": {
       "vi": "Na₂O",
       "en": "Na₂O"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"22\" width=\"164\" height=\"96\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"80\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">Na₂O</text></svg>",
      "alt": {
       "vi": "Thẻ lớn ghi công thức Na2O.",
       "en": "Large card showing Na2O."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Na(I) và O(II) có I × 2 = II × 1 = 2, tỉ lệ 2 : 1 đã tối giản nên Na₂O đúng.",
       "en": "Na(I) and O(II) give I × 2 = II × 1 = 2, and 2 : 1 is simplest, so Na₂O is correct."
      }
     },
     {
      "text": {
       "vi": "NaCl₂",
       "en": "NaCl₂"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"22\" width=\"164\" height=\"96\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"80\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">NaCl₂</text></svg>",
      "alt": {
       "vi": "Thẻ lớn ghi công thức NaCl2.",
       "en": "Large card showing NaCl2."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "I × 1 = 1 khác I × 2 = 2, hai tích lệch nhau.",
       "en": "I × 1 = 1 ≠ I × 2 = 2, so the products do not match."
      }
     },
     {
      "text": {
       "vi": "CaCl₂",
       "en": "CaCl₂"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"22\" width=\"164\" height=\"96\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"80\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">CaCl₂</text></svg>",
      "alt": {
       "vi": "Thẻ lớn ghi công thức CaCl2.",
       "en": "Large card showing CaCl2."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Ca(II) và Cl(I) có II × 1 = I × 2 = 2, nên CaCl₂ đúng.",
       "en": "Ca(II) and Cl(I) give II × 1 = I × 2 = 2, so CaCl₂ is correct."
      }
     },
     {
      "text": {
       "vi": "Ca₂Cl₄",
       "en": "Ca₂Cl₄"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"22\" width=\"164\" height=\"96\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"80\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">Ca₂Cl₄</text></svg>",
      "alt": {
       "vi": "Thẻ lớn ghi công thức Ca2Cl4.",
       "en": "Large card showing Ca2Cl4."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Hai tích II × 2 = I × 4 = 4 bằng nhau nhưng tỉ lệ 2 : 4 chưa tối giản; cần rút gọn thành CaCl₂.",
       "en": "The products II × 2 = I × 4 = 4 match, but 2 : 4 is not simplest; reduce it to CaCl₂."
      }
     }
    ]
   }
  },
  {
   "step": "apply",
   "replace": null,
   "q": {
    "id": "a-check-fix-order",
    "type": "order",
    "kind": "connect",
    "prompt": {
     "vi": "Bạn Nam viết công thức methane là C₄H. Sắp các bước kiểm tra và sửa công thức đúng.",
     "en": "Nam wrote methane as C₄H. Order the steps to check and fix the formula."
    },
    "explain": {
     "vi": "Khi kiểm tra công thức, luôn so sánh hai tích hoá trị × chỉ số; nếu lệch thì chọn lại tỉ lệ tối giản và bỏ chỉ số 1.",
     "en": "Always compare valency × subscript products; if unequal, choose the simplest matching ratio and omit subscript 1."
    },
    "items": [
     {
      "text": {
       "vi": "Ghi hoá trị C(IV) và H(I)",
       "en": "Write valencies C(IV) and H(I)"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"14\" y=\"22\" width=\"172\" height=\"96\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"62\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">C: IV</text><text x=\"100\" y=\"100\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">H: I</text></svg>",
      "alt": {
       "vi": "Thẻ ghi C hoá trị IV và H hoá trị I.",
       "en": "Card showing C: IV and H: I."
      }
     },
     {
      "text": {
       "vi": "Thử tích: 4·4 khác 1·1",
       "en": "Test products: 4·4 is not 1·1"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"14\" y=\"22\" width=\"172\" height=\"96\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"62\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">IV × 4</text><text x=\"100\" y=\"100\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">≠ I × 1</text></svg>",
      "alt": {
       "vi": "Thẻ ghi IV × 4 khác I × 1.",
       "en": "Card showing IV × 4 ≠ I × 1."
      }
     },
     {
      "text": {
       "vi": "Chọn 1 C và 4 H",
       "en": "Choose 1 C and 4 H"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"14\" y=\"22\" width=\"172\" height=\"96\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"62\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">IV × 1</text><text x=\"100\" y=\"100\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">= I × 4</text></svg>",
      "alt": {
       "vi": "Thẻ ghi IV × 1 = I × 4.",
       "en": "Card showing IV × 1 = I × 4."
      }
     },
     {
      "text": {
       "vi": "Viết gọn đúng là CH₄",
       "en": "Write the correct formula CH₄"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"14\" y=\"22\" width=\"172\" height=\"96\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"80\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">CH₄</text></svg>",
      "alt": {
       "vi": "Thẻ ghi công thức CH4, không viết chỉ số 1.",
       "en": "Card showing CH4, with subscript 1 omitted."
      }
     }
    ],
    "wrongFeedback": {
     "vi": "Bước đầu là xác định đúng hoá trị của từng nguyên tố: C(IV) và H(I).",
     "en": "First check each element's valency: C(IV) and H(I)."
    }
   }
  }
 ],
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "find-error",
  "prompt": {
   "vi": "Minh thấy CO và CO₂ đều gồm C và O nên nói: “Một trong hai công thức chắc chắn viết sai.” Minh sai ở đâu?",
   "en": "Minh sees CO and CO₂, both made of C and O, and says: \"One of these formulas must be wrong.\" Where is Minh wrong?"
  },
  "points": [
   {
    "vi": "CO: C hoá trị II, II × 1 = II × 1.",
    "en": "CO: C has valency II, II × 1 = II × 1."
   },
   {
    "vi": "CO₂: C hoá trị IV, IV × 1 = II × 2.",
    "en": "CO₂: C has valency IV, IV × 1 = II × 2."
   },
   {
    "vi": "C có nhiều hoá trị, nên phải biết hoá trị trong chất đó rồi mới kiểm.",
    "en": "C has more than one valency, so find its valency in that substance before checking."
   }
  ],
  "model": {
   "vi": "Minh sai vì C có nhiều hoá trị. Trong CO, C hoá trị II: II × 1 = II × 1. Trong CO₂, C hoá trị IV: IV × 1 = II × 2. Hai tích đều cân nên cả hai công thức đều đúng, chỉ là hai chất khác nhau.",
   "en": "Minh is wrong because C has more than one valency. In CO, C has valency II: II × 1 = II × 1. In CO₂, C has valency IV: IV × 1 = II × 2. Both checks balance, so both formulas are correct; they are two different substances."
  },
  "explain": {
   "vi": "Cùng hai nguyên tố vẫn có thể tạo nhiều chất. Con dùng hoá trị của C trong từng chất để kiểm, không dùng một hoá trị cho mọi chất.",
   "en": "The same two elements can form several substances. Check each one with the valency of C in that substance, not one valency for all."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"168\" cy=\"88\" r=\"38\" fill=\"#475569\"/><circle cx=\"236\" cy=\"88\" r=\"34\" fill=\"#dc2626\"/><text x=\"166\" y=\"96\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ffffff\">C</text><text x=\"238\" y=\"96\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ffffff\">O</text><text x=\"200\" y=\"178\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e40af\">CO</text></svg>",
   "alt": {
    "vi": "Một phân tử CO gồm 1 nguyên tử C và 1 nguyên tử O.",
    "en": "One CO molecule made of 1 C atom and 1 O atom."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("c7-formula-check", [
 {
  "q": "a-label-salt",
  "img": "table-salt-spoon",
  "h": 225,
  "alt": {
   "vi": "Một bát sứ nhỏ đựng đầy hạt muối ăn màu trắng mịn cùng một chiếc thìa gỗ nhỏ đặt cạnh trên mặt bàn bếp sáng.",
   "en": "A small ceramic bowl filled with fine white table salt crystals and a small wooden spoon next to it on a bright kitchen counter."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
