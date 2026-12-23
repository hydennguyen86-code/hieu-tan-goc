(function () {
  'use strict';

  var lesson = {
    "id": "c7-valence-read",
    "version": 4,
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
              "vi": "Trong bột màu lục Cr₂O₃, O có hoá trị II. An nói chromium (Cr) có hoá trị II vì có chỉ số 2. Hoá trị đúng của Cr là gì?",
              "en": "In the green pigment Cr₂O₃, O has valency II. An says chromium (Cr) has valency II because its subscript is 2. What is the correct valency of Cr?"
            },
            "explain": {
              "vi": "Ba O góp 3 × 2 = 6. Chia cho hai Cr được III.",
              "en": "Three O contribute 3 × 2 = 6. Divide by two Cr to get III."
            },
            "options": [
              {
                "text": {
                  "vi": "III",
                  "en": "III"
                },
                "feedback": {
                  "vi": "Ba O góp 3 × 2 = 6. Chia cho hai Cr được III.",
                  "en": "Three O contribute 3 × 2 = 6. Divide by two Cr to get III."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "II",
                  "en": "II"
                },
                "feedback": {
                  "vi": "Số 2 đếm nguyên tử Cr. Lấy tổng của ba O rồi chia cho 2.",
                  "en": "The 2 counts Cr atoms. Take the total from three O and divide by 2."
                }
              },
              {
                "text": {
                  "vi": "VI",
                  "en": "VI"
                },
                "feedback": {
                  "vi": "6 là tổng của cả hai Cr. Con chia tiếp cho hai nguyên tử.",
                  "en": "6 is the total for both Cr atoms. Now divide it between the two."
                }
              }
            ]
          },
          {
            "id": "p-copper-change",
            "type": "mcq",
            "kind": "what-if",
            "prompt": {
              "vi": "Trong PbO, chì (Pb) có hoá trị II. Trong PbO₂ ở bình ắc quy, Pb có hoá trị mấy? Biết O có hoá trị II.",
              "en": "In PbO, lead (Pb) has valency II. What is its valency in PbO₂, found in car batteries? O has valency II."
            },
            "explain": {
              "vi": "Hai O góp 2 × 2 = 4. Một Pb cân tổng đó nên có hoá trị IV.",
              "en": "Two O contribute 2 × 2 = 4. One Pb balances that, so its valency is IV."
            },
            "options": [
              {
                "text": {
                  "vi": "IV",
                  "en": "IV"
                },
                "feedback": {
                  "vi": "Hai O góp 2 × 2 = 4. Một Pb cân tổng đó nên có hoá trị IV.",
                  "en": "Two O contribute 2 × 2 = 4. One Pb balances that, so its valency is IV."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "II",
                  "en": "II"
                },
                "feedback": {
                  "vi": "II đúng với PbO. PbO₂ có thêm một O nên tổng phải cân lớn hơn.",
                  "en": "II fits PbO. PbO₂ has one more O, so the total to balance is larger."
                }
              },
              {
                "text": {
                  "vi": "I",
                  "en": "I"
                },
                "feedback": {
                  "vi": "Con đã chia 2 cho 2. Ở đây có hai O, phải nhân: 2 × 2.",
                  "en": "That divides 2 by 2. There are two O atoms here, so multiply: 2 × 2."
                }
              }
            ]
          },
          {
            "id": "p-aluminium",
            "type": "mcq",
            "kind": "connect",
            "prompt": {
              "vi": "Trong CrO₃, O có hoá trị II. Cr có hoá trị mấy?",
              "en": "In CrO₃, O has valency II. What is the valency of Cr?"
            },
            "explain": {
              "vi": "Ba O góp 3 × 2 = 6. Chỉ có một Cr nên Cr có hoá trị VI. Cùng là Cr nhưng trong Cr₂O₃ hoá trị là III.",
              "en": "Three O contribute 3 × 2 = 6. There is only one Cr, so its valency is VI. In Cr₂O₃ the same element has valency III."
            },
            "options": [
              {
                "text": {
                  "vi": "VI",
                  "en": "VI"
                },
                "feedback": {
                  "vi": "Ba O góp 3 × 2 = 6. Chỉ có một Cr nên Cr có hoá trị VI. Cùng là Cr nhưng trong Cr₂O₃ hoá trị là III.",
                  "en": "Three O contribute 3 × 2 = 6. There is only one Cr, so its valency is VI. In Cr₂O₃ the same element has valency III."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "III",
                  "en": "III"
                },
                "feedback": {
                  "vi": "3 là số nguyên tử O. Mỗi O còn có hoá trị II, nên phải nhân.",
                  "en": "3 is the number of O atoms. Each has valency II, so you must multiply."
                }
              },
              {
                "text": {
                  "vi": "II",
                  "en": "II"
                },
                "feedback": {
                  "vi": "II là hoá trị của O. Cần tính riêng cho Cr.",
                  "en": "II is the valency of O. Work out Cr separately."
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
              "vi": "Gỉ sắt có Fe₂O₃. Sắt còn tạo oxide FeO. Biết O có hoá trị II, Fe có hoá trị mấy trong từng chất?",
              "en": "Rust contains Fe₂O₃. Iron also forms the oxide FeO. If O has valency II, what is the valency of Fe in each?"
            },
            "explain": {
              "vi": "Fe₂O₃: 3 × 2 = 6, chia cho hai Fe được III. FeO: một Fe cân một O nên là II.",
              "en": "Fe₂O₃: 3 × 2 = 6, divided by two Fe gives III. FeO: one Fe balances one O, giving II."
            },
            "options": [
              {
                "text": {
                  "vi": "III trong Fe₂O₃, II trong FeO",
                  "en": "III in Fe₂O₃, II in FeO"
                },
                "feedback": {
                  "vi": "Fe₂O₃: 3 × 2 = 6, chia cho hai Fe được III. FeO: một Fe cân một O nên là II.",
                  "en": "Fe₂O₃: 3 × 2 = 6, divided by two Fe gives III. FeO: one Fe balances one O, giving II."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "II trong Fe₂O₃, I trong FeO",
                  "en": "II in Fe₂O₃, I in FeO"
                },
                "feedback": {
                  "vi": "Đó là chỉ số của Fe, không phải hoá trị.",
                  "en": "Those are the subscripts of Fe, not its valencies."
                }
              },
              {
                "text": {
                  "vi": "III trong cả hai, vì đều là Fe",
                  "en": "III in both, as both are Fe"
                },
                "feedback": {
                  "vi": "Một nguyên tố có thể có nhiều hoá trị. Phải tính lại theo từng công thức.",
                  "en": "One element can have more than one valency. Work it out for each formula."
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
              "vi": "Từ công thức AₓBᵧ đã biết hoá trị b của B, tính hoá trị a của A bằng phép tính nào?",
              "en": "From formula AₓBᵧ with known valency b of B, how do you compute valency a of A?"
            },
            "back": {
              "vi": "Lấy tổng hoá trị phía đã biết chia cho chỉ số phía cần tìm: a = (b × y) : x.",
              "en": "Divide the known side's total by the unknown element's subscript: a = (b × y) ÷ x."
            }
          },
          {
            "id": "count",
            "front": {
              "vi": "Khi đọc công thức CO₂ để thay vào đẳng thức tích, chỉ số x của C và y của O là bao nhiêu?",
              "en": "When reading CO₂ for the equal-product equation, what are subscripts x of C and y of O?"
            },
            "back": {
              "vi": "C đứng một mình nên chỉ số ngầm định x = 1; O có chỉ số y = 2.",
              "en": "C stands alone with implied subscript x = 1; O has subscript y = 2."
            }
          },
          {
            "id": "one",
            "front": {
              "vi": "Hai nguyên tố nào thường lấy làm mốc cố định để suy ra hoá trị nguyên tố còn lại?",
              "en": "Which two reference elements are used as fixed anchors to deduce another element's valency?"
            },
            "back": {
              "vi": "Trong các hợp chất học ở lớp 7, thường lấy H có hoá trị I và O có hoá trị II.",
              "en": "In the compounds studied in Grade 7, H is usually taken as valency I and O as valency II."
            }
          },
          {
            "id": "myth",
            "front": {
              "vi": "Vì sao nhìn Al₂O₃ rồi đọc ngay Al hoá trị II là sai?",
              "en": "Why is it wrong to glance at Al₂O₃ and immediately read Al as valency II?"
            },
            "back": {
              "vi": "Số 2 chỉ đếm 2 nguyên tử Al; phải tính (2 × 3) : 2 = 3 nên Al hoá trị III.",
              "en": "The 2 only counts 2 Al atoms; dividing (2 × 3) ÷ 2 = 3 gives Al valency III."
            }
          },
          {
            "id": "example",
            "front": {
              "vi": "Từ công thức SO₃ (biết O hoá trị II), suy ra S có hoá trị mấy?",
              "en": "From SO₃ (given O has valency II), what valency do you deduce for S?"
            },
            "back": {
              "vi": "Ba nguyên tử O góp tổng 2 × 3 = 6, chia cho 1 nguyên tử S nên S có hoá trị VI.",
              "en": "Three O atoms give total 2 × 3 = 6; divided by 1 S atom, S has valency VI."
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
  lesson.steps.hook.figure = { svg: KL.svg.card([['Cu₂O', 24, '#dbeafe', '#1e40af'], ['CuO', 212, '#fef3c7', '#b45309']].map(function (c) {
    return '<rect x="' + c[1] + '" y="30" width="164" height="110" rx="15" fill="' + c[2] + '" stroke="' + c[3] + '" stroke-width="2.5"/>' +
      T(c[1] + 82, 100, c[0], c[0], { size: 44, weight: 800, fill: '#153054' });
  }).join(''), 170),
    alt: { vi: 'Hai thẻ riêng: một thẻ ghi Cu₂O, một thẻ ghi CuO.', en: 'Two separate cards: one reads Cu₂O, the other CuO.' } };
  lesson.steps.why.blocks[0].items = points.map(function (_, i) { return diagram(i); });
  // The same example and visual order carry through all three short lessons.
  var bridge = [
    ['Tìm hoá trị', 'Find valency', 'MgCl₂  →  Mg (II)'],
    ['Lập công thức', 'Write the formula', 'Mg (II) + Cl (I)  →  MgCl₂'],
    ['Kiểm tra', 'Check the ratio', '1 × 2 = 2 × 1']
  ].map(function (row, i) {
    var y = 10 + 108 * i, active = i === 0;
    return '<rect x="20" y="' + y + '" width="360" height="92" rx="15" fill="' + (active ? '#cfe3ff' : '#f2f5fa') + '" stroke="' + (active ? '#1e40af' : '#8496b1') + '" stroke-width="2"/>' +
      '<g class="bi-svg"><text class="vi" x="200" y="' + (y + 24) + '" text-anchor="middle" font-size="20" font-weight="700" fill="#153054">' + row[0] + '</text><text class="en" x="200" y="' + (y + 46) + '" text-anchor="middle" font-size="18" fill="#153054">' + row[1] + '</text></g>' +
      T(200, y + 79, row[2], row[2], { size: 22, weight: 700, fill: '#153054' }) +
      (i < 2 ? KL.svg.arrow(200, y + 94, 200, y + 105, '#374e69', 2) : '');
  }).join('');
  lesson.steps.summary.figure = {
    svg: KL.svg.card(bridge, 330),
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
  /* VI line with an English line of its own (18 or more); T() would draw it at 0.8 of the Vietnamese size */
  function label(x, y, vi, en, size, fill) {
    var a = ' x="' + x + '" text-anchor="middle" font-weight="800" fill="' + fill + '"';
    return '<g class="bi-svg"><text class="vi"' + a + ' y="' + y + '" font-size="' + size + '">' + vi + '</text>' +
      '<text class="en"' + a + ' y="' + (y + Math.ceil(size * 1.15)) + '" font-size="18">' + en + '</text></g>';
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
  var figFSub = KL.svg.card(
    '<text x="150" y="66" text-anchor="end" font-size="44" font-weight="800" fill="' + NAVY + '">CaF</text>' +
    '<text class="sub" x="153" y="78" text-anchor="start" font-size="28" font-weight="800" fill="' + NAVY + '">2</text>' +
    '<circle cx="161" cy="68" r="18" fill="none" stroke="' + WARN + '" stroke-width="2.5" stroke-dasharray="5 4"/>' +
    label(292, 34, 'F hoá trị II?', 'F valency II?', 22, WARN) + KL.svg.arrow(222, 82, 184, 74, WARN, 3) +
    chip(40, 130, 110, 44, 'Ca (II)') + hooks(150, [144, 160], 1) +
    chip(220, 106, 96, 34, 'F (?)', '#fef3c7', '#b45309', 18) + chip(220, 160, 96, 34, 'F (?)', '#fef3c7', '#b45309', 18), 220);
  var figK2O = KL.svg.card(
    label(200, 32, 'K₂O (phân kali)', 'K₂O (potash)', 23, NAVY) +
    chip(40, 84, 100, 40, 'K (?)', '#ffedd5', '#ea580c') + chip(40, 152, 100, 40, 'K (?)', '#ffedd5', '#ea580c') +
    T(190, 148, '=', '=', { size: 32, weight: 800, fill: NAVY }) +
    chip(250, 116, 110, 44, 'O (II)', '#fee2e2', '#b91c1c') + hooks(250, [128, 148], -1, '#b91c1c'), 220);
  var P = lesson.steps.practice.questions, A = lesson.steps.apply.questions;
  insertAfter(P, 'p-copper-change', { id: 'c7-vr-whatif-mgcl2-to-alcl3', type: 'mcq', kind: 'what-if',
    prompt: { vi: 'Coi mỗi đơn vị hoá trị là một tay nối. Trong MgCl₂, mỗi Cl có 1 tay nên Mg hoá trị II. Nếu công thức có 3 Cl (như AlCl₃), kim loại có hoá trị mấy?', en: 'Think of each unit of valency as one hand. In MgCl₂, each Cl has 1 hand, so Mg has valency II. If a formula has 3 Cl (such as AlCl₃), what is the metal\'s valency?' },
    figure: { svg: figMgToAl, alt: { vi: 'Hàng trên là hình nắm tay MgCl₂ với Mg hai tay nối hai Cl một tay; hàng dưới là AlCl₃ gồm Al đánh dấu hỏi đối diện ba thẻ Cl một tay.', en: 'Top row shows MgCl₂ with 2-hand Mg joined to two 1-hand Cl; bottom row shows AlCl₃ with Al marked ? facing three 1-hand Cl cards.' } },
    options: opts([
      ['III', 'III', 'Đúng. Ba nguyên tử Cl góp 3 × 1 = 3 tay, nên một nguyên tử Al cân bằng 3 tay đó và có hoá trị III.', 'Right. Three Cl atoms contribute 3 × 1 = 3 hands, so one Al atom balances those 3 hands with valency III.'],
      ['II', 'II', 'II ứng với 2 Cl như trong MgCl₂. Khi tăng lên 3 Cl thì tổng tay là 3, không còn là 2.', 'II matches 2 Cl as in MgCl₂. With 3 Cl, the total is 3 hands rather than 2.'],
      ['I', 'I', 'I là chỉ số ngầm định 1 của kim loại, không phải hoá trị. Vì nối với 3 Cl (3 tay), Al có hoá trị III.', 'I is the implied subscript 1 of the metal, not its valency. Paired with 3 Cl (3 hands), Al has valency III.']
    ]),
    explain: { vi: 'Đổi chỉ số Cl từ 2 lên 3 làm tổng tay phía Cl tăng lên 3 × 1 = 3, nên một nguyên tử Al có hoá trị III.', en: 'Raising Cl\'s subscript from 2 to 3 increases the Cl side to 3 × 1 = 3 hands, so one Al atom has valency III.' } });
  /* the id keeps its old name; the compound is CaF₂ because MgCl₂ with Cl (I) is already shown before this question */
  insertAfter(P, 'p-sulfur', { id: 'c7-vr-err-mgcl2-sub', type: 'mcq', kind: 'find-error',
    prompt: { vi: 'Trong CaF₂, Ca có hoá trị II. Bạn Nam nói: "Fluorine (F) có hoá trị II vì có chỉ số 2." Nam sai ở đâu?', en: 'In CaF₂, Ca has valency II. Nam says: "Fluorine (F) has valency II because of the subscript 2." Where is Nam wrong?' },
    figure: { svg: figFSub, alt: { vi: 'Công thức CaF₂ có chỉ số 2 khoanh đỏ kèm câu hỏi F hoá trị II, phía dưới là một thẻ Ca (II) có hai tay và hai thẻ F đánh dấu hỏi.', en: 'Formula CaF₂ with subscript 2 circled beside "F valency II?", above one Ca (II) card with 2 hands and two F cards marked ?.' } },
    options: opts([
      ['Số 2 chỉ đếm số F; F có hoá trị I', 'The 2 only counts F atoms; F has valency I', 'Đúng. Một Ca góp 1 × 2 = 2, chia đều cho hai F nên mỗi F có hoá trị I.', 'Right. One Ca contributes 1 × 2 = 2, shared by two F, so each F has valency I.'],
      ['Số 2 chỉ đếm số F; F có hoá trị IV', 'The 2 only counts F atoms; F has valency IV', 'Con đã nhân 2 × 2. Hai F cùng cân với một Ca, nên phải chia đều tổng của Ca.', 'That multiplies 2 × 2. Two F together balance one Ca, so share out the total from Ca.'],
      ['Không sai, F trong CaF₂ có hoá trị II', 'Nowhere: F in CaF₂ does have valency II', 'Nếu F hoá trị II thì hai F góp 4, còn một Ca chỉ góp 2. Hai tổng không bằng nhau.', 'If F had valency II, two F would contribute 4 but one Ca only 2. The totals would differ.']
    ]),
    explain: { vi: 'Chỉ số 2 đếm nguyên tử F, không phải hoá trị. Một Ca góp 2, chia cho hai F nên F có hoá trị I (1 × 2 = 2 × 1).', en: 'Subscript 2 counts F atoms, not valency. One Ca contributes 2, shared by two F, so F has valency I (1 × 2 = 2 × 1).' } });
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
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><text x=\"110\" y=\"128\" text-anchor=\"middle\" font-size=\"40\" font-weight=\"700\" fill=\"#1e293b\">Cr<tspan dy=\"10\" font-size=\"24\">2</tspan><tspan dy=\"-10\">O</tspan><tspan dy=\"10\" font-size=\"24\">3</tspan></text><text x=\"144\" y=\"76\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" fill=\"#2563eb\">O(II)</text><text x=\"78\" y=\"76\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" fill=\"#ea580c\">Cr(?)</text><rect x=\"184\" y=\"42\" width=\"208\" height=\"136\" rx=\"12\" fill=\"#fff7ed\" stroke=\"#ea580c\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"288\" y=\"72\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#9a3412\">An: \"Chỉ số 2 nên</text><text class=\"en\" x=\"288\" y=\"92\" text-anchor=\"middle\" font-size=\"18\" fill=\"#9a3412\">An: \"2 after Cr,</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"288\" y=\"132\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#9a3412\">Cr hoá trị II?\"</text><text class=\"en\" x=\"288\" y=\"152\" text-anchor=\"middle\" font-size=\"18\" fill=\"#9a3412\">so Cr is II?\"</text></g></svg>",
   "alt": {
    "vi": "Công thức Cr₂O₃ có O(II), kèm lời An hỏi Cr có hoá trị II không.",
    "en": "Formula Cr₂O₃ with O(II) and An asking whether Cr has valency II."
   }
  },
  "p-copper-change": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"34\" width=\"174\" height=\"152\" rx=\"14\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2.5\"/><text x=\"105\" y=\"86\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#166534\">PbO</text><text x=\"105\" y=\"136\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#15803d\">Pb(II), O(II)</text><rect x=\"208\" y=\"34\" width=\"174\" height=\"152\" rx=\"14\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><text x=\"295\" y=\"86\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#c2410c\">PbO₂</text><text x=\"295\" y=\"136\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ea580c\">Pb(?), O(II)</text></svg>",
   "alt": {
    "vi": "Trái: PbO có Pb(II), O(II). Phải: PbO₂ có Pb(?), O(II).",
    "en": "Left: PbO with Pb(II), O(II). Right: PbO₂ with Pb(?), O(II)."
   }
  },
  "p-aluminium": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"74\" y=\"34\" width=\"252\" height=\"152\" rx=\"14\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><text x=\"195\" y=\"152\" text-anchor=\"end\" font-size=\"60\" font-weight=\"700\" fill=\"#1e293b\">Cr</text><text x=\"197\" y=\"152\" text-anchor=\"start\" font-size=\"60\" font-weight=\"700\" fill=\"#1e293b\">O₃</text><text x=\"163\" y=\"88\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#ea580c\">?</text><text x=\"220\" y=\"88\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#dc2626\">II</text></svg>",
   "alt": {
    "vi": "Thẻ CrO₃ có II trên O và dấu hỏi trên Cr.",
    "en": "Card CrO₃ with II above O and a question mark above Cr."
   }
  },
  "p-sulfur": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"74\" y=\"34\" width=\"252\" height=\"152\" rx=\"14\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2.5\"/><text x=\"217\" y=\"152\" text-anchor=\"end\" font-size=\"60\" font-weight=\"700\" fill=\"#1e293b\">H₂</text><text x=\"219\" y=\"152\" text-anchor=\"start\" font-size=\"60\" font-weight=\"700\" fill=\"#1e293b\">S</text><text x=\"168\" y=\"88\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#2563eb\">I</text><text x=\"238\" y=\"88\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#ea580c\">?</text></svg>",
   "alt": {
    "vi": "Thẻ H₂S có I trên H và dấu hỏi trên S.",
    "en": "Card H₂S with I above H and a question mark above S."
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
    "en": "Formula to find valency a = (b × y) : x from chemical formula AxBy."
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
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"42\" width=\"174\" height=\"136\" rx=\"14\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><text x=\"105\" y=\"94\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e40af\">H (I)</text><g class=\"bi-svg\"><text class=\"vi\" x=\"105\" y=\"134\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e40af\">Thường là I</text><text class=\"en\" x=\"105\" y=\"158\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e40af\">Usually I</text></g><rect x=\"208\" y=\"42\" width=\"174\" height=\"136\" rx=\"14\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><text x=\"295\" y=\"94\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#991b1b\">O (II)</text><g class=\"bi-svg\"><text class=\"vi\" x=\"295\" y=\"134\" text-anchor=\"middle\" font-size=\"18\" fill=\"#991b1b\">Thường là II</text><text class=\"en\" x=\"295\" y=\"158\" text-anchor=\"middle\" font-size=\"18\" fill=\"#991b1b\">Usually II</text></g></svg>",
   "alt": {
    "vi": "Hai mốc hay dùng: H thường có hoá trị I và O thường có hoá trị II.",
    "en": "Two common reference valencies: H is usually I and O is usually II."
   }
  },
  "example": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"24\" y=\"28\" width=\"352\" height=\"58\" rx=\"12\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"200\" y=\"66\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e40af\">SO₃ :  a × 1 = II × 3</text><line x1=\"200\" y1=\"92\" x2=\"200\" y2=\"119\" stroke=\"#16a34a\" stroke-width=\"3\"/><polygon points=\"200,126 196.9,119 203.2,119\" fill=\"#16a34a\"/><rect x=\"24\" y=\"132\" width=\"352\" height=\"60\" rx=\"12\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2.5\"/><text x=\"200\" y=\"170\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#166534\">a = 6  →  S (VI)</text></svg>",
   "alt": {
    "vi": "Tìm hoá trị S trong SO3: a × 1 = II × 3 suy ra S hoá trị VI.",
    "en": "Example finding the valency of S in SO3: a × 1 = II × 3 gives S(VI)."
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
     "vi": "Biết O hoá trị II, Cl hoá trị I. Xếp 6 công thức theo hoá trị của nguyên tố đứng trước.",
     "en": "Given O(II) and Cl(I), group the 6 formulas by the valency of the first element."
    },
    "explain": {
     "vi": "Tính tổng hoá trị của O(II) hoặc Cl(I) rồi chia cho chỉ số của nguyên tố đứng trước: a = (b × y) : x.",
     "en": "Multiply the known valency of O(II) or Cl(I) by its subscript, then divide by the first element's subscript: a = (b × y) ÷ x."
    },
    "buckets": [
     {
      "id": "b1",
      "label": {
       "vi": "Hoá trị I",
       "en": "Valency I"
      }
     },
     {
      "id": "b2",
      "label": {
       "vi": "Hoá trị II",
       "en": "Valency II"
      }
     },
     {
      "id": "b3",
      "label": {
       "vi": "Hoá trị IV",
       "en": "Valency IV"
      }
     }
    ],
    "items": [
     {
      "text": {
       "vi": "Na₂O (tìm Na)",
       "en": "Na₂O (find Na)"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"12\" y=\"16\" width=\"176\" height=\"108\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"62\" text-anchor=\"middle\" font-size=\"32\" font-weight=\"700\" fill=\"#1e293b\">Na₂O</text><text x=\"100\" y=\"104\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e40af\">O(II)</text></svg>",
      "alt": {
       "vi": "Thẻ Na2O với mốc O(II).",
       "en": "Card Na2O with anchor O(II)."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Một O góp 2; chia đều cho 2 nguyên tử Na nên Na có hoá trị I.",
       "en": "One O gives 2; divided by 2 Na atoms, Na has valency I."
      }
     },
     {
      "text": {
       "vi": "AgCl (tìm Ag)",
       "en": "AgCl (find Ag)"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"12\" y=\"16\" width=\"176\" height=\"108\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"62\" text-anchor=\"middle\" font-size=\"32\" font-weight=\"700\" fill=\"#1e293b\">AgCl</text><text x=\"100\" y=\"104\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#b45309\">Cl(I)</text></svg>",
      "alt": {
       "vi": "Thẻ AgCl với mốc Cl(I).",
       "en": "Card AgCl with anchor Cl(I)."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Một Ag cân với một Cl hoá trị I nên Ag có hoá trị I.",
       "en": "One Ag balances one Cl of valency I, so Ag has valency I."
      }
     },
     {
      "text": {
       "vi": "ZnO (tìm Zn)",
       "en": "ZnO (find Zn)"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"12\" y=\"16\" width=\"176\" height=\"108\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"62\" text-anchor=\"middle\" font-size=\"32\" font-weight=\"700\" fill=\"#1e293b\">ZnO</text><text x=\"100\" y=\"104\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e40af\">O(II)</text></svg>",
      "alt": {
       "vi": "Thẻ ZnO với mốc O(II).",
       "en": "Card ZnO with anchor O(II)."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Một Zn cân với một O hoá trị II nên Zn có hoá trị II.",
       "en": "One Zn balances one O of valency II, so Zn has valency II."
      }
     },
     {
      "text": {
       "vi": "BaCl₂ (tìm Ba)",
       "en": "BaCl₂ (find Ba)"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"12\" y=\"16\" width=\"176\" height=\"108\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"62\" text-anchor=\"middle\" font-size=\"32\" font-weight=\"700\" fill=\"#1e293b\">BaCl₂</text><text x=\"100\" y=\"104\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#b45309\">Cl(I)</text></svg>",
      "alt": {
       "vi": "Thẻ BaCl2 với mốc Cl(I).",
       "en": "Card BaCl2 with anchor Cl(I)."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Hai Cl góp 1 × 2 = 2; một Ba cân tổng đó nên Ba có hoá trị II.",
       "en": "Two Cl give 1 × 2 = 2; one Ba balances that, so Ba has valency II."
      }
     },
     {
      "text": {
       "vi": "SiO₂ (tìm Si)",
       "en": "SiO₂ (find Si)"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"12\" y=\"16\" width=\"176\" height=\"108\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"62\" text-anchor=\"middle\" font-size=\"32\" font-weight=\"700\" fill=\"#1e293b\">SiO₂</text><text x=\"100\" y=\"104\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e40af\">O(II)</text></svg>",
      "alt": {
       "vi": "Thẻ SiO2 với mốc O(II).",
       "en": "Card SiO2 with anchor O(II)."
      },
      "bucket": "b3",
      "feedback": {
       "vi": "Hai O góp 2 × 2 = 4; chia cho 1 nguyên tử Si nên Si có hoá trị IV.",
       "en": "Two O give 2 × 2 = 4; divided by 1 Si atom, Si has valency IV."
      }
     },
     {
      "text": {
       "vi": "SO₂ (tìm S)",
       "en": "SO₂ (find S)"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"12\" y=\"16\" width=\"176\" height=\"108\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"62\" text-anchor=\"middle\" font-size=\"32\" font-weight=\"700\" fill=\"#1e293b\">SO₂</text><text x=\"100\" y=\"104\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e40af\">O(II)</text></svg>",
      "alt": {
       "vi": "Thẻ SO2 với mốc O(II).",
       "en": "Card SO2 with anchor O(II)."
      },
      "bucket": "b3",
      "feedback": {
       "vi": "Hai O góp 2 × 2 = 4; chia cho 1 nguyên tử S nên S có hoá trị IV.",
       "en": "Two O give 2 × 2 = 4; divided by 1 S atom, S has valency IV."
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
     "vi": "Sắp các bước tìm hoá trị của phosphorus (P) trong P₂O₅, biết O có hoá trị II.",
     "en": "Order the steps to find the valency of phosphorus (P) in P₂O₅, given that O has valency II."
    },
    "explain": {
     "vi": "Theo quy tắc hoá trị: a × 2 = II × 5 = 10, suy ra a = 10 : 2 = 5, viết là hoá trị V.",
     "en": "By the valency rule: a × 2 = II × 5 = 10, so a = 10 ÷ 2 = 5, written as valency V."
    },
    "items": [
     {
      "text": {
       "vi": "Gọi hoá trị P là a",
       "en": "Let P valency be a"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"6\" y=\"10\" width=\"188\" height=\"120\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"96\" y=\"112\" text-anchor=\"end\" font-size=\"46\" font-weight=\"700\" fill=\"#1e293b\">P₂</text><text x=\"98\" y=\"112\" text-anchor=\"start\" font-size=\"46\" font-weight=\"700\" fill=\"#1e293b\">O₅</text><text x=\"61\" y=\"58\" text-anchor=\"middle\" font-size=\"34\" font-weight=\"700\" fill=\"#1e40af\">a</text><text x=\"116\" y=\"58\" text-anchor=\"middle\" font-size=\"34\" font-weight=\"700\" fill=\"#1e40af\">II</text></svg>",
      "alt": {
       "vi": "P₂O₅ ghi a trên P và II trên O.",
       "en": "P₂O₅ with a above P and II above O."
      }
     },
     {
      "text": {
       "vi": "Viết đẳng thức a·2 = 2·5",
       "en": "Write equation a·2 = 2·5"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"6\" y=\"10\" width=\"188\" height=\"120\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"62\" text-anchor=\"middle\" font-size=\"38\" font-weight=\"700\" fill=\"#1e293b\">a × 2</text><text x=\"100\" y=\"110\" text-anchor=\"middle\" font-size=\"38\" font-weight=\"700\" fill=\"#1e293b\">= 2 × 5</text></svg>",
      "alt": {
       "vi": "Đẳng thức tích a×2 = 2×5.",
       "en": "Product equation a×2 = 2×5."
      }
     },
     {
      "text": {
       "vi": "Tính ra a bằng 5",
       "en": "Compute a equals 5"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"6\" y=\"10\" width=\"188\" height=\"120\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"83\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"700\" fill=\"#1e293b\">a = 10:2</text></svg>",
      "alt": {
       "vi": "Phép chia a = 10:2.",
       "en": "Division a = 10:2."
      }
     },
     {
      "text": {
       "vi": "Ghi P có hoá trị V",
       "en": "State P has valency V"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"6\" y=\"10\" width=\"188\" height=\"120\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"64\" text-anchor=\"middle\" font-size=\"38\" font-weight=\"700\" fill=\"#166534\">P (V)</text><text x=\"100\" y=\"112\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"700\" fill=\"#1e293b\">P₂O₅</text></svg>",
      "alt": {
       "vi": "Thẻ kết quả P hoá trị V trong P2O5.",
       "en": "Final card P has valency V in P2O5."
      }
     }
    ],
    "wrongFeedback": {
     "vi": "Bước đầu gọi hoá trị cần tìm của P là a và ghi sẵn hoá trị II của O.",
     "en": "First denote the unknown valency of P as a and note O(II)."
    }
   }
  }
 ],
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "find-error",
  "prompt": {
   "vi": "Hà nói: “N₂O và NO₂ đều có 3 nguyên tử, nên N có hoá trị như nhau trong hai chất.” Hà sai ở đâu? Dùng quy tắc hoá trị, biết O có hoá trị II.",
   "en": "Ha says: \"N₂O and NO₂ both have 3 atoms, so N has the same valency in both.\" Where is Ha wrong? Use the valency rule; O has valency II."
  },
  "points": [
   {
    "vi": "Hoá trị không tính từ tổng số nguyên tử, mà từ hai tích bằng nhau.",
    "en": "Valency does not come from the total number of atoms but from two equal products."
   },
   {
    "vi": "N₂O: a × 2 = II × 1 nên theo quy tắc hoá trị, N có hoá trị I.",
    "en": "N₂O: a × 2 = II × 1, so by the valency rule N has valency I."
   },
   {
    "vi": "NO₂: a × 1 = II × 2 nên theo quy tắc hoá trị, N có hoá trị IV.",
    "en": "NO₂: a × 1 = II × 2, so by the valency rule N has valency IV."
   }
  ],
  "model": {
   "vi": "Hà chỉ đếm tổng số nguyên tử. Phải cân hai tích trong từng công thức. Trong N₂O, một O góp 2, chia cho hai N nên theo quy tắc hoá trị N có hoá trị I. Trong NO₂, hai O góp 4 cho một N nên N có hoá trị IV.",
   "en": "Ha only counted all the atoms. The two products must balance in each formula. In N₂O, one O contributes 2, shared by two N, so by the valency rule N has valency I. In NO₂, two O contribute 4 for one N, so N has valency IV."
  },
  "explain": {
   "vi": "Cùng tổng số nguyên tử nhưng chỉ số khác nhau thì hoá trị có thể khác nhau.",
   "en": "With the same total number of atoms, different subscripts can give different valencies."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"34\" width=\"174\" height=\"152\" rx=\"14\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2.5\"/><text x=\"111\" y=\"146\" text-anchor=\"end\" font-size=\"50\" font-weight=\"700\" fill=\"#1e293b\">N₂</text><text x=\"113\" y=\"146\" text-anchor=\"start\" font-size=\"50\" font-weight=\"700\" fill=\"#1e293b\">O</text><text x=\"71\" y=\"88\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#ea580c\">?</text><text x=\"132\" y=\"88\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#dc2626\">II</text><rect x=\"208\" y=\"34\" width=\"174\" height=\"152\" rx=\"14\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><text x=\"277\" y=\"146\" text-anchor=\"end\" font-size=\"50\" font-weight=\"700\" fill=\"#1e293b\">N</text><text x=\"279\" y=\"146\" text-anchor=\"start\" font-size=\"50\" font-weight=\"700\" fill=\"#1e293b\">O₂</text><text x=\"259\" y=\"88\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#ea580c\">?</text><text x=\"299\" y=\"88\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#dc2626\">II</text></svg>",
   "alt": {
    "vi": "Hai thẻ N₂O và NO₂, có dấu hỏi trên N và II trên O.",
    "en": "Two cards, N₂O and NO₂, with a question mark above N and II above O."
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
