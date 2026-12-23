(function () {
  'use strict';

  var lesson = {
    "id": "c7-formula-write",
    "version": 4,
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
                "vi": "Calcium có hoá trị II và chlorine có hoá trị I. Cứ 1 nguyên tử Ca cần ghép với mấy nguyên tử Cl?",
                "en": "Calcium has valency II and chlorine has valency I. How many Cl atoms pair with 1 Ca atom?"
              },
              "explain": {
                "vi": "Một Ca góp 1 × 2 = 2 nên cần 2 nguyên tử Cl (2 × 1 = 2) để cân, viết CaCl₂.",
                "en": "One Ca contributes 1 × 2 = 2, so 2 Cl atoms (2 × 1 = 2) are needed, giving CaCl₂."
              },
              "options": [
                {
                  "text": {
                    "vi": "2 nguyên tử Cl (tạo CaCl₂)",
                    "en": "2 Cl atoms (forms CaCl₂)"
                  },
                  "feedback": {
                    "vi": "Đúng! 1 × II = 2 × I nên cần 2 nguyên tử Cl cho mỗi 1 Ca, viết CaCl₂.",
                    "en": "Right! 1 × II = 2 × I, so 2 Cl atoms pair with each Ca, giving CaCl₂."
                  },
                  "correct": true
                },
                {
                  "text": {
                    "vi": "1 nguyên tử Cl (tạo CaCl)",
                    "en": "1 Cl atom (forms CaCl)"
                  },
                  "feedback": {
                    "vi": "1 Ca cho tích 2 còn 1 Cl chỉ cho tích 1, hai phía chưa bằng nhau.",
                    "en": "1 Ca gives product 2 while 1 Cl gives only 1, so the sides do not balance."
                  }
                },
                {
                  "text": {
                    "vi": "3 nguyên tử Cl (tạo CaCl₃)",
                    "en": "3 Cl atoms (forms CaCl₃)"
                  },
                  "feedback": {
                    "vi": "3 Cl cho tích 3 × 1 = 3, vượt quá tích 1 × 2 = 2 của 1 Ca.",
                    "en": "3 Cl give product 3 × 1 = 3, exceeding 1 × 2 = 2 from 1 Ca."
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
              "vi": "Magnesium hoá trị II kết hợp với nitrogen hoá trị III. Dùng bội chung nhỏ nhất của 2 và 3 (Toán 6), con chọn công thức nào?",
              "en": "Magnesium (valency II) combines with nitrogen (valency III). Using the least common multiple of 2 and 3 from Grade 6 maths, which formula do you choose?"
            },
            "explain": {
              "vi": "Bội chung nhỏ nhất của 2 và 3 là 6. Cần 6 : 2 = 3 nguyên tử Mg và 6 : 3 = 2 nguyên tử N.",
              "en": "The least common multiple of 2 and 3 is 6. You need 6 : 2 = 3 Mg and 6 : 3 = 2 N."
            },
            "options": [
              {
                "text": {
                  "vi": "Mg₃N₂",
                  "en": "Mg₃N₂"
                },
                "feedback": {
                  "vi": "Đúng. 3 × II = 2 × III = 6, và 3 : 2 đã tối giản.",
                  "en": "Right. 3 × II = 2 × III = 6, and 3 : 2 is already simplest."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "Mg₂N₃",
                  "en": "Mg₂N₃"
                },
                "feedback": {
                  "vi": "Hai chỉ số bị đặt ngược: 2 × II = 4, còn 3 × III = 9.",
                  "en": "The subscripts are swapped: 2 × II = 4 but 3 × III = 9."
                }
              },
              {
                "text": {
                  "vi": "MgN₃",
                  "en": "MgN₃"
                },
                "feedback": {
                  "vi": "Con ghi hoá trị của N ngay sau N. Khi đó 1 × II = 2, còn 3 × III = 9.",
                  "en": "This puts N’s own valency after N. Then 1 × II = 2 but 3 × III = 9."
                }
              },
              {
                "text": {
                  "vi": "Mg₃N",
                  "en": "Mg₃N"
                },
                "feedback": {
                  "vi": "3 × II = 6, nhưng 1 × III mới được 3. Con cần thêm nguyên tử N.",
                  "en": "3 × II = 6, but 1 × III is only 3. You need more N."
                }
              }
            ]
          },
          {
            "id": "p-magnesium",
            "type": "mcq",
            "kind": "find-error",
            "prompt": {
              "vi": "Từ Mg(II) và O(II), Nam viết MgO₂ và nói: “O có hoá trị II nên sau O phải ghi số 2.” Câu nào chỉ đúng chỗ sai của Nam?",
              "en": "From Mg(II) and O(II), Nam writes MgO₂ and says: “O has valency II, so I must write 2 after O.” Which sentence names Nam’s mistake?"
            },
            "explain": {
              "vi": "Chỉ số cho biết số nguyên tử, hoá trị cho biết khả năng liên kết. Hai số đó khác nhau.",
              "en": "A subscript counts atoms; a valency tells how an atom can bond. They are different numbers."
            },
            "options": [
              {
                "text": {
                  "vi": "Nam coi hoá trị của O là số nguyên tử O",
                  "en": "Nam took O’s valency as the number of O atoms"
                },
                "feedback": {
                  "vi": "Đúng. Một Mg(II) đã cân với một O(II), nên chỉ cần 1 nguyên tử O.",
                  "en": "Right. One Mg(II) already balances one O(II), so one O atom is enough."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "Nam phải ghi số 2 sau Mg, không phải O",
                  "en": "Nam should put the 2 after Mg, not after O"
                },
                "feedback": {
                  "vi": "Mg₂O có 2 × II = 4 và 1 × II = 2, vẫn chưa cân.",
                  "en": "Mg₂O gives 2 × II = 4 and 1 × II = 2, still unbalanced."
                }
              },
              {
                "text": {
                  "vi": "Nam quên ghi cả hoá trị của Mg sau Mg",
                  "en": "Nam forgot to write Mg’s valency after Mg too"
                },
                "feedback": {
                  "vi": "Khi đó thành Mg₂O₂: hai tích bằng nhau nhưng tỉ lệ 2 : 2 còn rút gọn được.",
                  "en": "That gives Mg₂O₂: the products match, but 2 : 2 can still be reduced."
                }
              }
            ]
          },
          {
            "id": "p-iron",
            "type": "mcq",
            "kind": "what-if",
            "prompt": {
              "vi": "4 nguyên tử Fe(II) ghép vừa đủ với 4 nguyên tử O(II). Nếu là 4 nguyên tử Fe(III) thì cần mấy nguyên tử O, và công thức là gì?",
              "en": "4 Fe(II) atoms exactly balance 4 O(II) atoms. With 4 Fe(III) atoms instead, how many O atoms are needed, and what is the formula?"
            },
            "explain": {
              "vi": "4 Fe(III) góp 12, mỗi O góp 2 nên cần 6 O. Tỉ lệ 4 : 6 rút gọn thành 2 : 3.",
              "en": "4 Fe(III) give 12 and each O gives 2, so 6 O are needed. The ratio 4 : 6 reduces to 2 : 3."
            },
            "options": [
              {
                "text": {
                  "vi": "6 nguyên tử O, viết Fe₂O₃",
                  "en": "6 O atoms, written Fe₂O₃"
                },
                "feedback": {
                  "vi": "Đúng. 4 × III = 12 = 6 × II, rồi rút gọn 4 : 6 thành 2 : 3.",
                  "en": "Right. 4 × III = 12 = 6 × II, then 4 : 6 reduces to 2 : 3."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "6 nguyên tử O, viết Fe₄O₆",
                  "en": "6 O atoms, written Fe₄O₆"
                },
                "feedback": {
                  "vi": "Đếm đúng rồi, nhưng 4 : 6 còn chia được cho 2.",
                  "en": "The count is right, but 4 : 6 still divides by 2."
                }
              },
              {
                "text": {
                  "vi": "4 nguyên tử O, viết FeO",
                  "en": "4 O atoms, written FeO"
                },
                "feedback": {
                  "vi": "Fe hoá trị III góp 4 × 3 = 12, còn 4 O chỉ góp 4 × 2 = 8.",
                  "en": "Fe(III) gives 4 × 3 = 12, while 4 O give only 4 × 2 = 8."
                }
              }
            ]
          },
          {
            "id": "p-potassium",
            "type": "mcq",
            "kind": "explain",
            "prompt": {
              "vi": "Potassium hoá trị I và sulfur hoá trị II tạo thành một hợp chất. Bạn nào chọn đúng công thức và giải thích đúng?",
              "en": "Potassium (valency I) and sulfur (valency II) form a compound. Who has both the right formula and the right reason?"
            },
            "explain": {
              "vi": "Mỗi K góp 1, mỗi S góp 2, nên 2 K cân với 1 S. Công thức là K₂S.",
              "en": "Each K gives 1 and each S gives 2, so 2 K balance 1 S. The formula is K₂S."
            },
            "options": [
              {
                "text": {
                  "vi": "K₂S, vì phải có 2 nguyên tử K mới cân 1 nguyên tử S",
                  "en": "K₂S, as it takes 2 K atoms to balance 1 S atom"
                },
                "feedback": {
                  "vi": "Đúng. 2 × I = 1 × II.",
                  "en": "Right. 2 × I = 1 × II."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "KS₂, vì S có hoá trị II nên phải ghi số 2 ngay sau S",
                  "en": "KS₂, as S has valency II so a 2 goes right after S"
                },
                "feedback": {
                  "vi": "KS₂ có 1 × I = 1, còn 2 × II = 4. Hoá trị không ghi thẳng thành chỉ số.",
                  "en": "KS₂ gives 1 × I = 1 but 2 × II = 4. A valency is not simply copied as a subscript."
                }
              },
              {
                "text": {
                  "vi": "KS, vì mỗi bên góp 1 nguyên tử thì hai bên cân nhau",
                  "en": "KS, as one atom from each side makes both balance"
                },
                "feedback": {
                  "vi": "Một K chỉ góp 1, một S góp 2. Con so tích, không chỉ so số nguyên tử.",
                  "en": "One K gives 1 and one S gives 2. Compare products, not just atom counts."
                }
              }
            ]
          }
        ]
      },
      "apply": {
        "intro": {
          "vi": "Đọc nhãn sản phẩm quen thuộc một cách an toàn rồi áp dụng quy tắc hoá trị.",
          "en": "Read everyday product labels safely and apply the valency rule."
        },
        "questions": [
          {
            "id": "a-lime",
            "type": "mcq",
            "kind": "real-world",
            "prompt": {
              "vi": "Nhãn bao vôi sống in CaO. Con chỉ đọc nhãn từ xa, không chạm tay vào bao. Một hạt cực nhỏ có 600 nguyên tử Ca thì có bao nhiêu nguyên tử O?",
              "en": "A quicklime bag is printed CaO. You only read the label from a distance and never touch the bag. A tiny speck has 600 Ca atoms. How many O atoms does it have?"
            },
            "explain": {
              "vi": "Không ghi chỉ số nghĩa là chỉ số 1, nên cứ 1 Ca có 1 O. Vôi sống gặp nước toả nhiệt mạnh, gây bỏng da và mắt: chỉ người lớn có đồ bảo hộ mới được dùng.",
              "en": "No subscript means 1, so there is 1 O for each Ca. Quicklime gets very hot with water and burns skin and eyes: only adults with protective gear may use it."
            },
            "options": [
              {
                "text": {
                  "vi": "600 nguyên tử O",
                  "en": "600 O atoms"
                },
                "feedback": {
                  "vi": "Đúng. CaO có tỉ lệ Ca : O là 1 : 1.",
                  "en": "Right. In CaO the Ca : O ratio is 1 : 1."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "300 nguyên tử O",
                  "en": "300 O atoms"
                },
                "feedback": {
                  "vi": "Tỉ lệ này ứng với Ca₂O. Trên nhãn không có số 2 nào.",
                  "en": "That ratio fits Ca₂O. There is no 2 on the label."
                }
              },
              {
                "text": {
                  "vi": "1200 nguyên tử O",
                  "en": "1200 O atoms"
                },
                "feedback": {
                  "vi": "Con lấy hoá trị II của O để nhân. Nhãn CaO cho 1 Ca ứng với 1 O.",
                  "en": "You multiplied by O’s valency II. CaO means 1 O for each Ca."
                }
              }
            ]
          },
          {
            "id": "a-salt",
            "type": "mcq",
            "kind": "real-world",
            "prompt": {
              "vi": "Nhãn gói muối giảm natri ghi có potassium chloride, một hợp chất ion. Với K(I) và Cl(I), cách viết nào đúng?",
              "en": "A low-sodium salt label lists potassium chloride, an ionic compound. With K(I) and Cl(I), which way of writing it is correct?"
            },
            "explain": {
              "vi": "K và Cl cùng hoá trị I nên tỉ lệ tối giản là 1 : 1. Đây là tỉ lệ trong tinh thể, không phải một phân tử riêng.",
              "en": "K and Cl both have valency I, so the simplest ratio is 1 : 1. It is the ratio in the crystal, not a separate molecule."
            },
            "options": [
              {
                "text": {
                  "vi": "KCl",
                  "en": "KCl"
                },
                "feedback": {
                  "vi": "Đúng. 1 × I = 1 × I, và chỉ số 1 thì không ghi.",
                  "en": "Right. 1 × I = 1 × I, and a subscript 1 is not written."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "K₁Cl₁",
                  "en": "K₁Cl₁"
                },
                "feedback": {
                  "vi": "Tỉ lệ đúng, nhưng theo quy ước chỉ số 1 không ghi.",
                  "en": "The ratio is right, but by convention a 1 is not written."
                }
              },
              {
                "text": {
                  "vi": "K₂Cl₂",
                  "en": "K₂Cl₂"
                },
                "feedback": {
                  "vi": "Hai tích bằng nhau, nhưng tỉ lệ 2 : 2 còn rút gọn được.",
                  "en": "The products match, but 2 : 2 can still be reduced."
                }
              }
            ]
          },
          {
            "id": "a-bridge",
            "type": "mcq",
            "kind": "connect",
            "prompt": {
              "vi": "Bảng có hai thẻ SO₂ và SO₃. Trong hợp chất đang xét, sulfur có hoá trị VI. Thẻ nào đúng, và kiểm bằng cách nào?",
              "en": "The board has two cards, SO₂ and SO₃. In this compound sulfur has valency VI. Which card is right, and how do you check?"
            },
            "options": [
              {
                "text": {
                  "vi": "SO₃, vì 1 × 6 = 3 × 2",
                  "en": "SO₃, as 1 × 6 = 3 × 2"
                },
                "feedback": {
                  "vi": "Đúng. Sulfur góp 1 × 6 = 6, ba O góp 3 × 2 = 6.",
                  "en": "Right. Sulfur gives 1 × 6 = 6 and three O give 3 × 2 = 6."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "SO₂, vì 1 × 4 = 2 × 2",
                  "en": "SO₂, as 1 × 4 = 2 × 2"
                },
                "feedback": {
                  "vi": "Phép này lấy hoá trị IV cho sulfur. Đề cho hoá trị VI: 1 × 6 = 6, còn 2 × 2 = 4.",
                  "en": "This check gives sulfur valency IV. Here it is VI: 1 × 6 = 6, but 2 × 2 = 4."
                }
              },
              {
                "text": {
                  "vi": "Cả hai, vì cùng có S, O",
                  "en": "Both, as each has S and O"
                },
                "feedback": {
                  "vi": "Cùng nguyên tố nhưng khác tỉ lệ thì là hai chất khác nhau.",
                  "en": "The same elements in different ratios make different substances."
                }
              }
            ],
            "explain": {
              "vi": "Thay hoá trị vào từng thẻ rồi so hai tích. SO₂ chỉ đúng khi sulfur có hoá trị IV.",
              "en": "Put the valencies into each card and compare the products. SO₂ is right only when sulfur has valency IV."
            }
          }
        ]
      },
      "review": {
        "cards": [
          {
            "id": "rule",
            "front": {
              "vi": "Khi lập công thức từ hoá trị A(a) và B(b), bước tìm tỉ lệ chỉ số làm thế nào?",
              "en": "When writing a formula from A(a) and B(b), how do you find the subscript ratio?"
            },
            "back": {
              "vi": "Đặt x/y = b/a rồi rút gọn thành phân số tối giản để chọn chỉ số nguyên nhỏ nhất.",
              "en": "Set x/y = b/a and simplify to lowest terms to get the smallest whole subscripts."
            }
          },
          {
            "id": "count",
            "front": {
              "vi": "Trong công thức Al₂O₃, cặp chỉ số 2 và 3 cho biết tỉ lệ nguyên tử ra sao?",
              "en": "In the formula Al₂O₃, what atom ratio do subscripts 2 and 3 show?"
            },
            "back": {
              "vi": "Cứ 2 nguyên tử Al ghép với 3 nguyên tử O, làm hai tích hoá trị cùng bằng 6.",
              "en": "Every 2 Al atoms pair with 3 O atoms, making both valency products equal 6."
            }
          },
          {
            "id": "one",
            "front": {
              "vi": "Sau khi rút gọn tỉ lệ ra x = 1, y = 2 cho CO₂, ta xử lí chỉ số 1 thế nào?",
              "en": "After simplifying a ratio to x = 1, y = 2 for CO₂, what happens to the 1?"
            },
            "back": {
              "vi": "Không ghi số 1 dưới chân kí hiệu C mà viết gọn là CO₂.",
              "en": "Omit the 1 under C and write the compact formula CO₂."
            }
          },
          {
            "id": "myth",
            "front": {
              "vi": "Vì sao hai nguyên tố cùng hoá trị như Ca(II) và O(II) không viết là Ca₂O₂?",
              "en": "Why are equal-valency elements like Ca(II) and O(II) not written as Ca₂O₂?"
            },
            "back": {
              "vi": "Cần rút gọn tỉ lệ 2 : 2 về 1 : 1 để thu được công thức tối giản CaO.",
              "en": "Reduce the 2 : 2 ratio to 1 : 1 to obtain the simplest formula CaO."
            }
          },
          {
            "id": "example",
            "front": {
              "vi": "Từ phosphorus hoá trị V và oxygen hoá trị II, lập được công thức nào?",
              "en": "From phosphorus(V) and oxygen(II), which formula do you write?"
            },
            "back": {
              "vi": "P₂O₅, vì 2 × V = 5 × II = 10 và tỉ lệ 2 : 5 đã tối giản.",
              "en": "P₂O₅, since 2 × V = 5 × II = 10 and 2 : 5 is already simplest."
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
    var y = 12 + 114 * i, active = i === 1;
    return '<rect x="14" y="' + y + '" width="372" height="98" rx="14" fill="' + (active ? '#cfe3ff' : '#f2f5fa') + '" stroke="' + (active ? '#1e40af' : '#8496b1') + '" stroke-width="2"/>' +
      '<g class="bi-svg"><text class="vi" x="200" y="' + (y + 26) + '" text-anchor="middle" font-size="21" font-weight="700" fill="#153054">' + row[0] + '</text>' +
      '<text class="en" x="200" y="' + (y + 50) + '" text-anchor="middle" font-size="18" font-weight="700" fill="#153054">' + row[1] + '</text></g>' +
      T(200, y + 84, row[2], row[2], { size: 22, weight: 700, fill: '#153054' }) +
      (i < 2 ? KL.svg.arrow(200, y + 100, 200, y + 112, '#374e69', 2) : '');
  }).join('');
  lesson.steps.summary.figure = {
    svg: KL.svg.card(bridge, 350),
    alt: {"vi": "MgCl₂: một Mg hoá trị II và hai Cl hoá trị I. Cặp chỉ số 1 và 2 cân hai tích. Kiểm lại từng tích được 2.", "en": "MgCl₂: one Mg of valency II and two Cl of valency I. Subscripts 1 and 2 balance the products. Both products equal 2."},
    caption: {"vi": "Biết hai hoá trị, con lập công thức. Bài sau dùng hai tích để phát hiện chỉ số sai.", "en": "Use two valencies to write a formula. Next, compare the products to find wrong subscripts."}
  };
  lesson.steps.apply.figure = {
    svg: KL.svg.card(T(200, 62, "S (VI) , O (II)", "S (VI) , O (II)", { size: 32, weight: 800, fill: '#153054' }) +
      T(200, 110, "SO₂   /   SO₃", "SO₂   /   SO₃", { size: 24, weight: 700, fill: '#153054' }), 145),
    alt: {"vi": "S hoá trị VI và O hoá trị II, với hai công thức SO₂ và SO₃ để so.", "en": "S of valency VI and O of valency II, with two formulas, SO₂ and SO₃, to compare."}
  };
  lesson.steps.summary.keyPoints = points.map(function (_, i) { return diagram(i); });
  /* Added 11/12/2026 (Tự soạn: own "valence hooks" idea, one hook per unit of valency; words and pictures our own) */
  var NAVY = '#153054', HOOK = '#0f766e', JOIN = '#16a34a', WARN = '#dc2626';
  function chip(x, y, w, h, s, fill, stroke, size) {
    var fs = Math.max(21, size || 21);
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="' + (fill || '#dbeafe') + '" stroke="' + (stroke || '#1e40af') + '" stroke-width="2.5"/>' +
      T(x + w / 2, y + h / 2 + Math.round(fs * 0.35), s, s, { size: fs, weight: 800, fill: NAVY });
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
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><text x=\"172\" y=\"52\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">II</text><text x=\"228\" y=\"52\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#dc2626\">III</text><text x=\"200\" y=\"100\" text-anchor=\"middle\" font-size=\"40\" font-weight=\"700\" fill=\"#1e293b\">Mg<tspan dy=\"8\" font-size=\"26\">x</tspan><tspan dy=\"-8\">N</tspan><tspan dy=\"8\" font-size=\"26\">y</tspan></text><rect x=\"76\" y=\"128\" width=\"248\" height=\"62\" rx=\"12\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><text x=\"200\" y=\"168\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#c2410c\">x = ?  ,  y = ?</text></svg>",
   "alt": {
    "vi": "Thẻ MgxNy với hoá trị II trên Mg và III trên N, x và y để trống.",
    "en": "Card MgxNy with valency II above Mg and III above N; x and y are blank."
   }
  },
  "p-magnesium": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"16\" y=\"58\" width=\"186\" height=\"104\" rx=\"12\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><text x=\"109\" y=\"118\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"700\" fill=\"#1e40af\">Mg(II), O(II)</text><line x1=\"208\" y1=\"110\" x2=\"248\" y2=\"110\" stroke=\"#dc2626\" stroke-width=\"3.5\"/><polygon points=\"256,110 248,113.6 248,106.4\" fill=\"#dc2626\"/><rect x=\"262\" y=\"58\" width=\"122\" height=\"104\" rx=\"12\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><text x=\"323\" y=\"118\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#b91c1c\">MgO₂ ?</text></svg>",
   "alt": {
    "vi": "Bảng nháp Mg(II), O(II) với công thức sai MgO2 và dấu chấm hỏi đỏ.",
    "en": "Draft Mg(II), O(II) pointing to the wrong formula MgO2 with a red question mark."
   }
  },
  "p-iron": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"8\" y=\"42\" width=\"188\" height=\"136\" rx=\"12\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2.5\"/><text x=\"102\" y=\"92\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"700\" fill=\"#166534\">Fe(II) + O(II)</text><text x=\"102\" y=\"142\" text-anchor=\"middle\" font-size=\"23\" font-weight=\"700\" fill=\"#15803d\">→ FeO</text><rect x=\"204\" y=\"42\" width=\"188\" height=\"136\" rx=\"12\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><text x=\"298\" y=\"92\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"700\" fill=\"#c2410c\">Fe(III) + O(II)</text><text x=\"298\" y=\"142\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#ea580c\">→ ?</text></svg>",
   "alt": {
    "vi": "Trái: Fe(II) + O(II) thành FeO; phải: Fe(III) + O(II) thành dấu chấm hỏi cam.",
    "en": "Left: Fe(II) + O(II) → FeO; right: Fe(III) + O(II) → ?."
   }
  },
  "p-potassium": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"74\" y=\"28\" width=\"110\" height=\"92\" rx=\"12\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><text x=\"129\" y=\"62\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e40af\">I</text><text x=\"129\" y=\"104\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"700\" fill=\"#1e40af\">K</text><rect x=\"216\" y=\"28\" width=\"110\" height=\"92\" rx=\"12\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2.5\"/><text x=\"271\" y=\"62\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#92400e\">II</text><text x=\"271\" y=\"104\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"700\" fill=\"#92400e\">S</text><rect x=\"116\" y=\"140\" width=\"168\" height=\"56\" rx=\"12\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"200\" y=\"178\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">K ? S ?</text></svg>",
   "alt": {
    "vi": "Thẻ K hoá trị I và thẻ S hoá trị II, chỗ chỉ số để dấu hỏi.",
    "en": "A K card with valency I and an S card with valency II; the subscripts are question marks."
   }
  },
  "a-lime": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"66\" y=\"44\" width=\"268\" height=\"152\" rx=\"18\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"3\"/><rect x=\"116\" y=\"22\" width=\"168\" height=\"24\" rx=\"6\" fill=\"#94a3b8\"/><text x=\"200\" y=\"94\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Calcium oxide</text><text x=\"200\" y=\"134\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"700\" fill=\"#2563eb\">CaO</text><text x=\"200\" y=\"174\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ea580c\">600 Ca : ? O</text></svg>",
   "alt": {
    "vi": "Nhãn bao vôi sống ghi calcium oxide, CaO; bên dưới là 600 Ca ứng với dấu hỏi O.",
    "en": "A quicklime bag label reading calcium oxide, CaO; below it, 600 Ca against a question mark O."
   }
  },
  "a-salt": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"66\" y=\"44\" width=\"268\" height=\"152\" rx=\"18\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"3\"/><rect x=\"116\" y=\"22\" width=\"168\" height=\"24\" rx=\"6\" fill=\"#2563eb\"/><text x=\"200\" y=\"94\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e3a8a\">Potassium chloride</text><text x=\"200\" y=\"134\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"700\" fill=\"#1e40af\">K(I) , Cl(I)</text><text x=\"200\" y=\"174\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#15803d\">→ ?</text></svg>",
   "alt": {
    "vi": "Nhãn gói muối ghi potassium chloride: K(I), Cl(I) và dấu hỏi.",
    "en": "Salt label reading potassium chloride: K(I), Cl(I) and a question mark."
   }
  }
 },
 "cards": {
  "rule": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"20\" y=\"22\" width=\"360\" height=\"62\" rx=\"12\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><text x=\"200\" y=\"62\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"700\" fill=\"#1e40af\">A(a), B(b) → x / y = b / a</text><line x1=\"200\" y1=\"90\" x2=\"200\" y2=\"116\" stroke=\"#16a34a\" stroke-width=\"3\"/><polygon points=\"200,124 196.9,116 203.2,116\" fill=\"#16a34a\"/><rect x=\"28\" y=\"130\" width=\"344\" height=\"72\" rx=\"12\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"160\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"700\" fill=\"#166534\">Rút gọn phân số tối giản</text><text class=\"en\" x=\"200\" y=\"186\" text-anchor=\"middle\" font-size=\"18\" fill=\"#166534\">Simplify to lowest terms</text></g></svg>",
   "alt": {
    "vi": "Tỉ lệ chéo x / y = b / a từ A(a), B(b) rồi rút gọn tối giản.",
    "en": "Cross-ratio rule x / y = b / a from valences A(a), B(b) simplified to lowest terms."
   }
  },
  "count": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"60\" y=\"34\" width=\"280\" height=\"152\" rx=\"12\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2.5\"/><text x=\"200\" y=\"100\" text-anchor=\"middle\" font-size=\"44\" font-weight=\"700\" fill=\"#0369a1\">Al₂O₃</text><text x=\"200\" y=\"154\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#0284c7\">2 Al , 3 O</text></svg>",
   "alt": {
    "vi": "Thẻ Al₂O₃ với số nguyên tử: 2 Al và 3 O.",
    "en": "Card Al₂O₃ with the atom count: 2 Al and 3 O."
   }
  },
  "one": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"24\" y=\"20\" width=\"352\" height=\"52\" rx=\"10\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"200\" y=\"54\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e40af\">K₂O₁  →  K₂O</text><rect x=\"24\" y=\"82\" width=\"352\" height=\"52\" rx=\"10\" fill=\"#ecfdf5\" stroke=\"#16a34a\" stroke-width=\"2\"/><text x=\"200\" y=\"116\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#166534\">Mg₁O₁  →  MgO</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"168\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"700\" fill=\"#dc2626\">Bỏ chỉ số 1</text><text class=\"en\" x=\"200\" y=\"194\" text-anchor=\"middle\" font-size=\"18\" fill=\"#dc2626\">Drop subscript 1</text></g></svg>",
   "alt": {
    "vi": "K2O1 viết gọn thành K2O và Mg1O1 viết gọn thành MgO vì bỏ chỉ số 1.",
    "en": "K2O1 simplifies to K2O and Mg1O1 simplifies to MgO by omitting subscript 1."
   }
  },
  "example": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"8\" y=\"64\" width=\"96\" height=\"84\" rx=\"10\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2\"/><text x=\"56\" y=\"114\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#92400e\">P<tspan dy=\"6\" font-size=\"22\">x</tspan><tspan dy=\"-6\">O</tspan><tspan dy=\"6\" font-size=\"22\">y</tspan></text><line x1=\"108\" y1=\"106\" x2=\"122\" y2=\"106\" stroke=\"#334155\" stroke-width=\"2.5\"/><polygon points=\"128,106 122,108.7 122,103.3\" fill=\"#334155\"/><rect x=\"132\" y=\"64\" width=\"124\" height=\"84\" rx=\"10\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"194\" y=\"114\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"700\" fill=\"#1e40af\">x/y = 2/5</text><line x1=\"260\" y1=\"106\" x2=\"274\" y2=\"106\" stroke=\"#334155\" stroke-width=\"2.5\"/><polygon points=\"280,106 274,108.7 274,103.3\" fill=\"#334155\"/><rect x=\"284\" y=\"64\" width=\"108\" height=\"84\" rx=\"10\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2\"/><text x=\"338\" y=\"114\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#166534\">P₂O₅</text></svg>",
   "alt": {
    "vi": "Ví dụ lập công thức P(V) và O(II): PxOy rồi x/y = 2/5 ra P2O5.",
    "en": "Step-by-step P(V) and O(II) formula: PxOy to x/y = 2/5 giving P2O5."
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
     "vi": "Sắp các bước lập công thức hoá học của hợp chất tạo bởi carbon hoá trị IV và oxygen hoá trị II.",
     "en": "Order the steps to write the chemical formula of a compound made from carbon(IV) and oxygen(II)."
    },
    "explain": {
     "vi": "Lập công thức theo hoá trị gồm 4 bước: đặt AxBy, lập tỉ lệ x/y = b/a, rút gọn tối giản, rồi thay chỉ số (bỏ số 1).",
     "en": "Writing a formula takes 4 steps: write AxBy, form x/y = b/a, simplify to lowest terms, and substitute (omitting 1)."
    },
    "items": [
     {
      "text": {
       "vi": "Đặt công thức chung CxOy",
       "en": "Write general formula CxOy"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"12\" y=\"12\" width=\"176\" height=\"116\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"62\" y=\"54\" text-anchor=\"middle\" font-size=\"34\" font-weight=\"700\" fill=\"#1e293b\">IV</text><text x=\"118\" y=\"54\" text-anchor=\"middle\" font-size=\"34\" font-weight=\"700\" fill=\"#1e293b\">II</text><text x=\"100\" y=\"110\" text-anchor=\"middle\" font-size=\"50\" font-weight=\"700\" fill=\"#1e293b\">C<tspan dy=\"6\" font-size=\"34\">x</tspan><tspan dy=\"-6\">O</tspan><tspan dy=\"6\" font-size=\"34\">y</tspan></text></svg>",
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
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"12\" y=\"12\" width=\"176\" height=\"116\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"88\" text-anchor=\"middle\" font-size=\"52\" font-weight=\"700\" fill=\"#1e293b\">2/4</text></svg>",
      "alt": {
       "vi": "Thẻ ghi phân số 2/4.",
       "en": "Card with the fraction 2/4."
      }
     },
     {
      "text": {
       "vi": "Rút gọn tỉ lệ còn 1/2",
       "en": "Simplify ratio to 1/2"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"12\" y=\"12\" width=\"176\" height=\"116\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"88\" text-anchor=\"middle\" font-size=\"52\" font-weight=\"700\" fill=\"#1e293b\">1/2</text></svg>",
      "alt": {
       "vi": "Thẻ ghi phân số 1/2.",
       "en": "Card with the fraction 1/2."
      }
     },
     {
      "text": {
       "vi": "Viết công thức đúng CO₂",
       "en": "Write final formula CO₂"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"12\" y=\"12\" width=\"176\" height=\"116\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"88\" text-anchor=\"middle\" font-size=\"52\" font-weight=\"700\" fill=\"#1e293b\">CO₂</text></svg>",
      "alt": {
       "vi": "Thẻ hoàn chỉnh CO2 bỏ chỉ số 1 ở C.",
       "en": "Final formula CO2 omitting subscript 1."
      }
     }
    ],
    "wrongFeedback": {
     "vi": "Bước đầu tiên là đặt công thức dạng chung CxOy cùng hoá trị IV và II.",
     "en": "First write the general formula CxOy with valencies IV and II."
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
     "en": "Sort each element pair (with valencies) into its matching simplified formula ratio."
    },
    "explain": {
     "vi": "Hoá trị bằng nhau cho 1 : 1. I với II, hoặc IV với II, cho 1 : 2. III với II cho 2 : 3.",
     "en": "Equal valencies give 1 : 1. I with II, or IV with II, gives 1 : 2. III with II gives 2 : 3."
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
       "vi": "Mg(II) và S(II)",
       "en": "Mg(II) and S(II)"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"12\" y=\"16\" width=\"84\" height=\"108\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"54\" y=\"56\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#1e293b\">II</text><text x=\"54\" y=\"104\" text-anchor=\"middle\" font-size=\"40\" font-weight=\"700\" fill=\"#1e293b\">Mg</text><rect x=\"104\" y=\"16\" width=\"84\" height=\"108\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"146\" y=\"56\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#1e293b\">II</text><text x=\"146\" y=\"104\" text-anchor=\"middle\" font-size=\"40\" font-weight=\"700\" fill=\"#1e293b\">S</text></svg>",
      "alt": {
       "vi": "Cặp thẻ Mg(II) + S(II).",
       "en": "Pair card Mg(II) + S(II)."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Hai hoá trị bằng nhau nên tỉ lệ là 1 : 1 (MgS).",
       "en": "Equal valencies give 1 : 1 (MgS)."
      }
     },
     {
      "text": {
       "vi": "Al(III) và N(III)",
       "en": "Al(III) and N(III)"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"12\" y=\"16\" width=\"84\" height=\"108\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"54\" y=\"56\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#1e293b\">III</text><text x=\"54\" y=\"104\" text-anchor=\"middle\" font-size=\"40\" font-weight=\"700\" fill=\"#1e293b\">Al</text><rect x=\"104\" y=\"16\" width=\"84\" height=\"108\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"146\" y=\"56\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#1e293b\">III</text><text x=\"146\" y=\"104\" text-anchor=\"middle\" font-size=\"40\" font-weight=\"700\" fill=\"#1e293b\">N</text></svg>",
      "alt": {
       "vi": "Cặp thẻ Al(III) + N(III).",
       "en": "Pair card Al(III) + N(III)."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Cùng hoá trị III nên 3 : 3 rút gọn thành 1 : 1 (AlN).",
       "en": "Both are III, so 3 : 3 reduces to 1 : 1 (AlN)."
      }
     },
     {
      "text": {
       "vi": "Na(I) và O(II)",
       "en": "Na(I) and O(II)"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"12\" y=\"16\" width=\"84\" height=\"108\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"54\" y=\"56\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#1e293b\">I</text><text x=\"54\" y=\"104\" text-anchor=\"middle\" font-size=\"40\" font-weight=\"700\" fill=\"#1e293b\">Na</text><rect x=\"104\" y=\"16\" width=\"84\" height=\"108\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"146\" y=\"56\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#1e293b\">II</text><text x=\"146\" y=\"104\" text-anchor=\"middle\" font-size=\"40\" font-weight=\"700\" fill=\"#1e293b\">O</text></svg>",
      "alt": {
       "vi": "Cặp thẻ Na(I) + O(II).",
       "en": "Pair card Na(I) + O(II)."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Cần 2 Na cho 1 O (Na₂O).",
       "en": "2 Na are needed for 1 O (Na₂O)."
      }
     },
     {
      "text": {
       "vi": "Si(IV) và O(II)",
       "en": "Si(IV) and O(II)"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"12\" y=\"16\" width=\"84\" height=\"108\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"54\" y=\"56\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#1e293b\">IV</text><text x=\"54\" y=\"104\" text-anchor=\"middle\" font-size=\"40\" font-weight=\"700\" fill=\"#1e293b\">Si</text><rect x=\"104\" y=\"16\" width=\"84\" height=\"108\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"146\" y=\"56\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#1e293b\">II</text><text x=\"146\" y=\"104\" text-anchor=\"middle\" font-size=\"40\" font-weight=\"700\" fill=\"#1e293b\">O</text></svg>",
      "alt": {
       "vi": "Cặp thẻ Si(IV) + O(II).",
       "en": "Pair card Si(IV) + O(II)."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "2 : 4 rút gọn thành 1 : 2 (SiO₂).",
       "en": "2 : 4 reduces to 1 : 2 (SiO₂)."
      }
     },
     {
      "text": {
       "vi": "Al(III) và S(II)",
       "en": "Al(III) and S(II)"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"12\" y=\"16\" width=\"84\" height=\"108\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"54\" y=\"56\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#1e293b\">III</text><text x=\"54\" y=\"104\" text-anchor=\"middle\" font-size=\"40\" font-weight=\"700\" fill=\"#1e293b\">Al</text><rect x=\"104\" y=\"16\" width=\"84\" height=\"108\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"146\" y=\"56\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#1e293b\">II</text><text x=\"146\" y=\"104\" text-anchor=\"middle\" font-size=\"40\" font-weight=\"700\" fill=\"#1e293b\">S</text></svg>",
      "alt": {
       "vi": "Cặp thẻ Al(III) + S(II).",
       "en": "Pair card Al(III) + S(II)."
      },
      "bucket": "b3",
      "feedback": {
       "vi": "2 × III = 3 × II = 6 (Al₂S₃).",
       "en": "2 × III = 3 × II = 6 (Al₂S₃)."
      }
     },
     {
      "text": {
       "vi": "N(III) và O(II)",
       "en": "N(III) and O(II)"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"12\" y=\"16\" width=\"84\" height=\"108\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"54\" y=\"56\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#1e293b\">III</text><text x=\"54\" y=\"104\" text-anchor=\"middle\" font-size=\"40\" font-weight=\"700\" fill=\"#1e293b\">N</text><rect x=\"104\" y=\"16\" width=\"84\" height=\"108\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"146\" y=\"56\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#1e293b\">II</text><text x=\"146\" y=\"104\" text-anchor=\"middle\" font-size=\"40\" font-weight=\"700\" fill=\"#1e293b\">O</text></svg>",
      "alt": {
       "vi": "Cặp thẻ N(III) + O(II).",
       "en": "Pair card N(III) + O(II)."
      },
      "bucket": "b3",
      "feedback": {
       "vi": "2 × III = 3 × II = 6 (N₂O₃).",
       "en": "2 × III = 3 × II = 6 (N₂O₃)."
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
   "vi": "Với oxygen hoá trị II, nitrogen có thể mang hoá trị I, II hoặc IV. Con lập ba công thức oxide. Công thức nào phải rút gọn tỉ lệ, vì sao?",
   "en": "With oxygen of valency II, nitrogen can have valency I, II or IV. Write the three oxide formulas. Which ones need the ratio reduced, and why?"
  },
  "points": [
   {
    "vi": "N(I): x/y = 2/1 nên viết N₂O, tỉ lệ đã tối giản.",
    "en": "N(I): x/y = 2/1 gives N₂O, already simplest."
   },
   {
    "vi": "N(II): x/y = 2/2 = 1/1 nên viết NO.",
    "en": "N(II): x/y = 2/2 = 1/1 gives NO."
   },
   {
    "vi": "N(IV): x/y = 2/4 = 1/2 nên viết NO₂; NO và NO₂ phải rút gọn để chỉ số nhỏ nhất.",
    "en": "N(IV): x/y = 2/4 = 1/2 gives NO₂; NO and NO₂ need reducing so the subscripts are smallest."
   }
  ],
  "model": {
   "vi": "N(I) cho N₂O, tỉ lệ 2 : 1 đã gọn. N(II) có tỉ lệ 2 : 2, rút gọn thành NO. N(IV) có tỉ lệ 2 : 4, rút gọn thành NO₂. Phải rút gọn để hai chỉ số là số nguyên nhỏ nhất.",
   "en": "N(I) gives N₂O; 2 : 1 is already simplest. N(II) has 2 : 2, which reduces to NO. N(IV) has 2 : 4, which reduces to NO₂. Reducing gives the smallest whole subscripts."
  },
  "explain": {
   "vi": "Cùng hai nguyên tố, hoá trị khác thì công thức khác. Khi hai hoá trị cùng chia hết cho 2 thì phải rút gọn.",
   "en": "The same two elements give different formulas for different valencies. When both valencies divide by 2, you must reduce."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"30\" y=\"18\" width=\"340\" height=\"54\" rx=\"12\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2.5\"/><text x=\"200\" y=\"54\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#166534\">N(I) + O(II) → ?</text><rect x=\"30\" y=\"83\" width=\"340\" height=\"54\" rx=\"12\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><text x=\"200\" y=\"119\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#c2410c\">N(II) + O(II) → ?</text><rect x=\"30\" y=\"148\" width=\"340\" height=\"54\" rx=\"12\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><text x=\"200\" y=\"184\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e40af\">N(IV) + O(II) → ?</text></svg>",
   "alt": {
    "vi": "Ba dòng ghép N hoá trị I, II, IV với O hoá trị II, mỗi dòng có dấu hỏi.",
    "en": "Three lines pairing N of valency I, II and IV with O of valency II, each ending in a question mark."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
