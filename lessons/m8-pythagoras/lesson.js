/* [GPT] Đợt 7. Hình và câu hỏi tự soạn. */
(function (root) {
  'use strict';
  /* Added 12/12/2026 (nguồn mở đợt 3 nhóm N; words and pictures our own): two question figures, both drawn to scale */
  var T = root.KL.svg.t, card = root.KL.svg.card;
  function W(svg) { return '<g stroke="#f8fafc" stroke-width="4" paint-order="stroke" stroke-linejoin="round">' + svg + '</g>'; }
  /* practice what-if: screen 48 cm by 20 cm at 4 px per cm (192 x 80 px); the diagonal is "? cm" */
  var picScreen20 = card('<rect class="screen" data-w="48" data-h="20" x="104" y="86" width="192" height="80" fill="#e0f2fe" stroke="#1d4ed8" stroke-width="3"/>' +
    '<path d="M104,154 h12 v12" fill="none" stroke="#1d4ed8" stroke-width="2"/>' +
    '<line class="diag" x1="104" y1="166" x2="296" y2="86" stroke="#c2410c" stroke-width="3" stroke-dasharray="8 6"/>' +
    W(T(200, 74, '48 cm', '48 cm', { size: 19, weight: 800, fill: '#1d4ed8' }) + T(96, 133, '20 cm', '20 cm', { size: 19, weight: 800, fill: '#1d4ed8', anchor: 'end' }) +
      T(176, 116, '? cm', '? cm', { size: 20, weight: 800, fill: '#c2410c' })), 220);
  /* apply: a 50-120-130 cm frame at 1.6 px per cm, the 130 cm strip lying flat so the corner opposite it is not drawn square to the page;
   * C is placed by the sides alone: foot at 50²/130 cm from A, height 50 · 120 / 130 cm */
  var picFrame = (function () {
    var k = 1.6, A = [96, 172], B = [96 + 130 * k, 172], C = [+(96 + 2500 / 130 * k).toFixed(2), +(172 - 6000 / 130 * k).toFixed(2)];
    function seg(cls, P, Q) { return '<line class="' + cls + '" x1="' + P[0] + '" y1="' + P[1] + '" x2="' + Q[0] + '" y2="' + Q[1] + '" stroke="#92400e" stroke-width="7" stroke-linecap="round"/>'; }
    return card(seg('s130', A, B) + seg('s50', A, C) + seg('s120', C, B) +
      W(T(200, 198, '130 cm', '130 cm', { size: 19, weight: 800, fill: '#92400e' }) + T(100, 128, '50 cm', '50 cm', { size: 19, weight: 800, fill: '#92400e', anchor: 'end' }) +
        T(226, 118, '120 cm', '120 cm', { size: 19, weight: 800, fill: '#92400e', anchor: 'start' }) + T(C[0], C[1] - 14, '?', '?', { size: 26, weight: 800, fill: '#c2410c' })), 220);
  })();

  root.KL.registerLesson({
    "id": "m8-pythagoras",
    "version": 6,
    "minutes": 25,
    "summary": {
      "vi": "Chiếc thang, bức tường và mặt đất tạo thành một tam giác. Từ hai cạnh đã biết, con có thể tìm cạnh thứ ba.",
      "en": "A ladder, a wall and the ground form a triangle. Find the third side."
    },
    "terms": [
      {
        "vi": "cạnh huyền",
        "en": "hypotenuse"
      },
      {
        "vi": "cạnh góc vuông",
        "en": "leg"
      },
      {
        "vi": "định lí đảo",
        "en": "converse"
      }
    ],
    "videos": [
      {
        "kind": "video",
        "lang": "vi",
        "source": "Học trực tuyến OLM",
        "verified": "2026-12-16",
        "title": {
          "vi": "Vận dụng định lí Pythagore đo độ dài và khoảng cách",
          "en": "Apply the Pythagorean theorem to real-life distances"
        },
        "url": "https://www.youtube.com/watch?v=SA6AEkZpPb8"
      },
      {
        "kind": "video",
        "lang": "vi",
        "source": "Học trực tuyến OLM",
        "verified": "2026-12-16",
        "title": {
          "vi": "Định lí Pythagore thuận và đảo trong tam giác vuông",
          "en": "Pythagorean theorem and its converse in right triangles"
        },
        "url": "https://www.youtube.com/watch?v=_Z5XDBxQPA4"
      },
      {
        "kind": "video",
        "lang": "vi",
        "source": "Học trực tuyến OLM",
        "verified": "2026-12-16",
        "title": {
          "vi": "Thực hành tính chiều cao và khoảng cách bằng Pythagore",
          "en": "Practice finding real-world heights with Pythagoras"
        },
        "url": "https://www.youtube.com/watch?v=f5O_OTCRMA8"
      },
      {
        "kind": "search",
        "lang": "en",
        "source": "YouTube",
        "title": {
          "vi": "Định lí Pythagore và ứng dụng",
          "en": "Pythagoras’ theorem"
        },
        "url": "https://www.youtube.com/results?search_query=Pythagoras%E2%80%99%20theorem"
      }
    ],
    "steps": {
      "hook": {
        "scenario": {
          "vi": "Một chiếc thang tựa tường. Tường và mặt đất tạo góc vuông.",
          "en": "A ladder leans against a wall. The wall is at right angles to the ground."
        },
        "prompt": {
          "vi": "Trong tam giác vuông, cạnh nào là cạnh huyền?",
          "en": "Which side is the hypotenuse?"
        },
        "figure": {
          "alt": {
            "vi": "Cạnh đối diện góc vuông là cạnh huyền.",
            "en": "The side opposite the right angle is the hypotenuse."
          },
          "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"18\" fill=\"#f8fafc\"/><path d=\"M124 79 V115 H172 Z\" fill=\"#e0f2fe\" stroke=\"#0369a1\" stroke-width=\"3\"/><path d=\"M124 105 h10 v10\" fill=\"none\" stroke=\"#0369a1\" stroke-width=\"2\"/><text x=\"102\" y=\"103.0\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">3</text><text x=\"148.0\" y=\"143\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">4</text><text x=\"158.0\" y=\"85.0\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">5</text></svg>"
        },
        "options": [
          {
            "text": {
              "vi": "Cạnh đối diện góc vuông",
              "en": "The side opposite the right angle"
            }
          },
          {
            "text": {
              "vi": "Cạnh thẳng đứng trên hình",
              "en": "The vertical side of the diagram"
            }
          },
          {
            "text": {
              "vi": "Một trong hai cạnh góc vuông",
              "en": "Either side forming the right angle"
            }
          }
        ],
        "answer": 0,
        "reveal": {
          "vi": "Cạnh huyền nằm đối diện góc 90°.",
          "en": "The hypotenuse is opposite the 90° angle."
        }
      },
      "explore": {
        "intro": {
          "vi": "Con đổi độ dài hai cạnh góc vuông. Rồi thử xem ba cạnh cho sẵn có tạo góc vuông không.",
          "en": "Change the two legs. Then test whether three given lengths make a right angle."
        },
        "widget": "m8-pythagoras/triangle-lab",
        "tasks": [
          {
            "id": "change",
            "text": {
              "vi": "Tăng một cạnh góc vuông.",
              "en": "Increase one leg."
            },
            "auto": true
          },
          {
            "id": "converse",
            "text": {
              "vi": "Thử bộ cạnh 4, 5, 6.",
              "en": "Test lengths 4, 5 and 6."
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
                  "vi": "Cạnh đối diện góc vuông là cạnh huyền.",
                  "en": "The side opposite the right angle is the hypotenuse."
                },
                "alt": {
                  "vi": "Cạnh đối diện góc vuông là cạnh huyền.",
                  "en": "The side opposite the right angle is the hypotenuse."
                },
                "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"18\" fill=\"#f8fafc\"/><path d=\"M124 79 V115 H172 Z\" fill=\"#e0f2fe\" stroke=\"#0369a1\" stroke-width=\"3\"/><path d=\"M124 105 h10 v10\" fill=\"none\" stroke=\"#0369a1\" stroke-width=\"2\"/><text x=\"102\" y=\"103.0\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">3</text><text x=\"148.0\" y=\"143\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">4</text><text x=\"158.0\" y=\"85.0\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">5</text></svg>"
              },
              {
                "text": {
                  "vi": "Hai ô vuông nhỏ có tổng diện tích bằng ô vuông lớn.",
                  "en": "The two smaller squares have the same total area as the large square."
                },
                "alt": {
                  "vi": "Hai ô vuông nhỏ có tổng diện tích bằng ô vuông lớn.",
                  "en": "The two smaller squares have the same total area as the large square."
                },
                "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"18\" fill=\"#f8fafc\"/><path d=\"M124 79 V115 H172 Z\" fill=\"#e0f2fe\" stroke=\"#0369a1\" stroke-width=\"3\"/><path d=\"M124 105 h10 v10\" fill=\"none\" stroke=\"#0369a1\" stroke-width=\"2\"/><rect x=\"88\" y=\"79\" width=\"36\" height=\"36\" fill=\"#dbeafe\" stroke=\"#0369a1\"/><rect x=\"124\" y=\"115\" width=\"48\" height=\"48\" fill=\"#dcfce7\" stroke=\"#15803d\"/><path d=\"M124 79 l48 36 l36 -48 l-48 -36 Z\" fill=\"#ffedd5\" stroke=\"#c2410c\"/><text x=\"106.0\" y=\"103.0\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">9</text><text x=\"148.0\" y=\"145.0\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">16</text><text x=\"166.0\" y=\"79.0\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">25</text></svg>"
              }
            ]
          },
          {
            "type": "chain",
            "items": [
              {
                "text": {
                  "vi": "Nếu ba cạnh thoả hệ thức thì tam giác vuông.",
                  "en": "If the sides satisfy this equation, the triangle is right-angled."
                },
                "alt": {
                  "vi": "Nếu ba cạnh thoả hệ thức thì tam giác vuông.",
                  "en": "If the sides satisfy this equation, the triangle is right-angled."
                },
                "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"18\" fill=\"#f8fafc\"/><text x=\"200\" y=\"90\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"24\" font-weight=\"700\">3² + 4² = 5²</text><text x=\"200\" y=\"148\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"24\" font-weight=\"700\">9 + 16 = 25</text></svg>"
              },
              {
                "text": {
                  "vi": "Ba cạnh này tạo tam giác, nhưng không tạo góc vuông.",
                  "en": "These sides form a triangle, but they do not form a right angle."
                },
                "alt": {
                  "vi": "Ba cạnh này tạo tam giác, nhưng không tạo góc vuông.",
                  "en": "These sides form a triangle, but they do not form a right angle."
                },
                "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"18\" fill=\"#f8fafc\"/><text x=\"200\" y=\"90\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"24\" font-weight=\"700\">4² + 5² ≠ 6²</text><text x=\"200\" y=\"148\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"24\" font-weight=\"700\">16 + 25 ≠ 36</text></svg>"
              }
            ]
          },
          {
            "type": "callout",
            "kind": "myth",
            "text": {
              "vi": "**Cộng hai cạnh góc vuông là ra cạnh huyền.** Sai. Phải cộng hai bình phương rồi mới lấy căn bậc hai.",
              "en": "**Adding the two legs gives the hypotenuse.** Wrong. Add the squares of the legs, then take the square root."
            }
          },
          {
            "type": "callout",
            "kind": "myth",
            "text": {
              "vi": "**Lấy cạnh nào làm cạnh huyền cũng được.** Sai. Muốn kiểm tra tam giác có vuông không, con lấy cạnh dài nhất.",
              "en": "**Any side can be the hypotenuse.** Wrong. To test for a right angle, use the longest side."
            }
          },
          {
            "type": "check",
            "question": {
              "id": "check-hypotenuse",
              "type": "mcq",
              "kind": "explain",
              "prompt": {
                "vi": "Trong tam giác vuông, cạnh nào là cạnh huyền?",
                "en": "Which side is the hypotenuse?"
              },
              "explain": {
                "vi": "Cạnh huyền nằm đối diện góc 90°.",
                "en": "The hypotenuse is opposite the 90° angle."
              },
              "options": [
                {
                  "text": {
                    "vi": "Cạnh đối diện góc vuông",
                    "en": "The side opposite the right angle"
                  },
                  "feedback": {
                    "vi": "Cạnh huyền nằm đối diện góc 90°.",
                    "en": "The hypotenuse is opposite the 90° angle."
                  },
                  "correct": true
                },
                {
                  "text": {
                    "vi": "Cạnh thẳng đứng trên hình",
                    "en": "The vertical side of the diagram"
                  },
                  "feedback": {
                    "vi": "Xoay hình không đổi cạnh huyền.",
                    "en": "Turning the triangle does not change its hypotenuse."
                  }
                },
                {
                  "text": {
                    "vi": "Một trong hai cạnh góc vuông",
                    "en": "Either side forming the right angle"
                  },
                  "feedback": {
                    "vi": "Hai cạnh tạo góc vuông là hai cạnh góc vuông.",
                    "en": "The two sides forming the right angle are the legs."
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
            "vi": "Sơ đồ: cạnh huyền, diện tích ba hình vuông, định lí đảo.",
            "en": "Map: the hypotenuse, the three square areas, the converse."
          },
          "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"18\" fill=\"#f8fafc\"/><rect x=\"124\" y=\"13\" width=\"152\" height=\"42\" rx=\"12\" fill=\"#ddd6fe\"/><text x=\"200\" y=\"40\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"21\" font-weight=\"700\">Pythagore</text><path d=\"M200 54 V75 H68 V93\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"2\"/><rect x=\"6\" y=\"93\" width=\"124\" height=\"117\" rx=\"10\" fill=\"#fff\" stroke=\"#cbd5e1\"/><g transform=\"translate(10 96) scale(.29)\"><path d=\"M124 79 V115 H172 Z\" fill=\"#e0f2fe\" stroke=\"#0369a1\" stroke-width=\"3\"/><path d=\"M124 105 h10 v10\" fill=\"none\" stroke=\"#0369a1\" stroke-width=\"2\"/></g><text class=\"vi\" x=\"68\" y=\"174\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">Cạnh huyền</text><text class=\"en\" x=\"68\" y=\"198\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"16\" font-weight=\"700\">Hypotenuse</text><path d=\"M200 54 V75 H200 V93\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"2\"/><rect x=\"138\" y=\"93\" width=\"124\" height=\"117\" rx=\"10\" fill=\"#fff\" stroke=\"#cbd5e1\"/><g transform=\"translate(142 96) scale(.29)\"><path d=\"M124 79 V115 H172 Z\" fill=\"#e0f2fe\" stroke=\"#0369a1\" stroke-width=\"3\"/><path d=\"M124 105 h10 v10\" fill=\"none\" stroke=\"#0369a1\" stroke-width=\"2\"/><rect x=\"88\" y=\"79\" width=\"36\" height=\"36\" fill=\"#dbeafe\" stroke=\"#0369a1\"/><rect x=\"124\" y=\"115\" width=\"48\" height=\"48\" fill=\"#dcfce7\" stroke=\"#15803d\"/><path d=\"M124 79 l48 36 l36 -48 l-48 -36 Z\" fill=\"#ffedd5\" stroke=\"#c2410c\"/></g><text class=\"vi\" x=\"200\" y=\"174\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">Diện tích</text><text class=\"en\" x=\"200\" y=\"198\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"16\" font-weight=\"700\">Areas</text><path d=\"M200 54 V75 H332 V93\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"2\"/><rect x=\"270\" y=\"93\" width=\"124\" height=\"117\" rx=\"10\" fill=\"#fff\" stroke=\"#cbd5e1\"/><g transform=\"translate(274 96) scale(.29)\"><text x=\"200\" y=\"135\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"54\" font-weight=\"700\">a²+b²=c²</text></g><text class=\"vi\" x=\"332\" y=\"174\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">Định lí đảo</text><text class=\"en\" x=\"332\" y=\"198\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"16\" font-weight=\"700\">Converse</text></svg>"
        },
        "keyPoints": [
          {
            "text": {
              "vi": "Cạnh đối diện góc vuông là cạnh huyền.",
              "en": "The side opposite the right angle is the hypotenuse."
            },
            "alt": {
              "vi": "Cạnh đối diện góc vuông là cạnh huyền.",
              "en": "The side opposite the right angle is the hypotenuse."
            },
            "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"18\" fill=\"#f8fafc\"/><path d=\"M124 79 V115 H172 Z\" fill=\"#e0f2fe\" stroke=\"#0369a1\" stroke-width=\"3\"/><path d=\"M124 105 h10 v10\" fill=\"none\" stroke=\"#0369a1\" stroke-width=\"2\"/><text x=\"102\" y=\"103.0\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">3</text><text x=\"148.0\" y=\"143\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">4</text><text x=\"158.0\" y=\"85.0\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">5</text></svg>"
          },
          {
            "text": {
              "vi": "Hai ô vuông nhỏ có tổng diện tích bằng ô vuông lớn.",
              "en": "The two smaller squares have the same total area as the large square."
            },
            "alt": {
              "vi": "Hai ô vuông nhỏ có tổng diện tích bằng ô vuông lớn.",
              "en": "The two smaller squares have the same total area as the large square."
            },
            "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"18\" fill=\"#f8fafc\"/><path d=\"M124 79 V115 H172 Z\" fill=\"#e0f2fe\" stroke=\"#0369a1\" stroke-width=\"3\"/><path d=\"M124 105 h10 v10\" fill=\"none\" stroke=\"#0369a1\" stroke-width=\"2\"/><rect x=\"88\" y=\"79\" width=\"36\" height=\"36\" fill=\"#dbeafe\" stroke=\"#0369a1\"/><rect x=\"124\" y=\"115\" width=\"48\" height=\"48\" fill=\"#dcfce7\" stroke=\"#15803d\"/><path d=\"M124 79 l48 36 l36 -48 l-48 -36 Z\" fill=\"#ffedd5\" stroke=\"#c2410c\"/><text x=\"106.0\" y=\"103.0\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">9</text><text x=\"148.0\" y=\"145.0\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">16</text><text x=\"166.0\" y=\"79.0\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">25</text></svg>"
          },
          {
            "text": {
              "vi": "Nếu ba cạnh thoả hệ thức thì tam giác vuông.",
              "en": "If the sides satisfy this equation, the triangle is right-angled."
            },
            "alt": {
              "vi": "Nếu ba cạnh thoả hệ thức thì tam giác vuông.",
              "en": "If the sides satisfy this equation, the triangle is right-angled."
            },
            "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"18\" fill=\"#f8fafc\"/><text x=\"200\" y=\"90\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"24\" font-weight=\"700\">3² + 4² = 5²</text><text x=\"200\" y=\"148\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"24\" font-weight=\"700\">9 + 16 = 25</text></svg>"
          }
        ],
        "links": [
          {
            "lesson": "m3-perimeter-area",
            "note": {
              "vi": "Định lí Pythagore nối trực tiếp với diện tích hình vuông: hai ô vuông trên hai cạnh góc vuông ghép vừa bằng ô vuông trên cạnh huyền.",
              "en": "Pythagoras’ theorem links straight back to square area: the two squares on the legs match the square on the hypotenuse."
            }
          },
          {
            "lesson": "m7-angles",
            "note": {
              "vi": "Nhờ khái niệm góc vuông 90° đã học ở lớp 7, con nhận ra cạnh huyền là cạnh đối diện góc vuông.",
              "en": "Using the 90° right angle from grade 7, you spot the hypotenuse as the side opposite the right angle."
            }
          }
        ]
      },
      "practice": {
        "questions": [
          {
            "id": "hypotenuse",
            "type": "mcq",
            "kind": "explain",
            "prompt": {
              "vi": "Trong tam giác vuông, cạnh nào là cạnh huyền?",
              "en": "Which side is the hypotenuse?"
            },
            "explain": {
              "vi": "Cạnh huyền nằm đối diện góc 90°.",
              "en": "The hypotenuse is opposite the 90° angle."
            },
            "options": [
              {
                "text": {
                  "vi": "Cạnh đối diện góc vuông",
                  "en": "The side opposite the right angle"
                },
                "feedback": {
                  "vi": "Cạnh huyền nằm đối diện góc 90°.",
                  "en": "The hypotenuse is opposite the 90° angle."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "Cạnh thẳng đứng trên hình",
                  "en": "The vertical side of the diagram"
                },
                "feedback": {
                  "vi": "Xoay hình không đổi cạnh huyền.",
                  "en": "Turning the triangle does not change its hypotenuse."
                }
              },
              {
                "text": {
                  "vi": "Một trong hai cạnh góc vuông",
                  "en": "Either side forming the right angle"
                },
                "feedback": {
                  "vi": "Hai cạnh tạo góc vuông là hai cạnh góc vuông.",
                  "en": "The two sides forming the right angle are the legs."
                }
              }
            ]
          },
          {
            "id": "sum",
            "type": "mcq",
            "kind": "find-error",
            "prompt": {
              "vi": "Một bạn cộng hai cạnh góc vuông để tìm cạnh huyền. Bạn ấy sai ở đâu?",
              "en": "A friend adds the two legs to find the hypotenuse. What is the mistake?"
            },
            "explain": {
              "vi": "Cộng hai bình phương, rồi lấy căn bậc hai.",
              "en": "Add the two squared lengths, then take the square root."
            },
            "options": [
              {
                "text": {
                  "vi": "Phải cộng hai bình phương",
                  "en": "Add the two squared lengths"
                },
                "feedback": {
                  "vi": "Cộng hai bình phương, rồi lấy căn bậc hai.",
                  "en": "Add the two squared lengths, then take the square root."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "Phải cộng cả ba cạnh",
                  "en": "Add all three side lengths"
                },
                "feedback": {
                  "vi": "Cộng ba cạnh thì được chu vi.",
                  "en": "Adding all sides gives the perimeter."
                }
              },
              {
                "text": {
                  "vi": "Phải lấy hiệu hai cạnh",
                  "en": "Subtract one leg from the other"
                },
                "feedback": {
                  "vi": "Cạnh huyền dài hơn mỗi cạnh góc vuông.",
                  "en": "The hypotenuse is longer than either leg."
                }
              }
            ]
          },
          {
            "id": "double",
            "type": "mcq",
            "kind": "what-if",
            "prompt": {
              "vi": "Nếu hai cạnh góc vuông cùng gấp đôi thì cạnh huyền thế nào?",
              "en": "What happens to the hypotenuse if both legs double?"
            },
            "explain": {
              "vi": "Tổng bình phương gấp bốn, nên căn bậc hai gấp đôi.",
              "en": "The sum of squares quadruples, so its square root doubles."
            },
            "options": [
              {
                "text": {
                  "vi": "Cũng gấp đôi",
                  "en": "The hypotenuse also doubles"
                },
                "feedback": {
                  "vi": "Tổng bình phương gấp bốn, nên căn bậc hai gấp đôi.",
                  "en": "The sum of squares quadruples, so its square root doubles."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "Cạnh huyền gấp bốn",
                  "en": "The hypotenuse quadruples"
                },
                "feedback": {
                  "vi": "Bình phương cạnh huyền mới gấp bốn.",
                  "en": "It is the squared hypotenuse that quadruples."
                }
              },
              {
                "text": {
                  "vi": "Cạnh huyền giữ nguyên",
                  "en": "The hypotenuse stays the same"
                },
                "feedback": {
                  "vi": "Cả hai cạnh góc vuông đều tăng nên cạnh huyền cũng tăng.",
                  "en": "Both legs grow, so the hypotenuse grows as well."
                }
              }
            ]
          },
          {
            "id": "converse",
            "type": "mcq",
            "kind": "connect",
            "prompt": {
              "vi": "Muốn dùng định lí đảo, con so sánh những gì?",
              "en": "What do you compare when using the converse?"
            },
            "figure": {
              "svg": "<svg viewBox=\"0 0 400 396\" role=\"img\" aria-label=\"Sơ đồ nối diện tích hình vuông với góc vuông 90° theo định lí Pythagore đảo\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"164\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Diện tích 3 hình vuông</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Areas of 3 squares</text></g><text x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"24\">a² + b²  ?  c²</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"137\" font-size=\"22\">c là cạnh dài nhất</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"160\" font-size=\"18\">c is the longest side</text></g><path d=\"M200,184 L200,212 M193,203 L200,212 L207,203\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"218\" width=\"372\" height=\"164\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"252\" font-size=\"22\">Kết luận về góc (Lớp 7)</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"275\" font-size=\"18\">Angle check (Grade 7)</text></g><text x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"309\" font-size=\"24\">=  ⇒  90°</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"341\" font-size=\"22\">Tam giác vuông tại đỉnh đối c</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"364\" font-size=\"18\">Right angle opposite side c</text></g></svg>",
              "alt": {
                "vi": "So sánh bình phương cạnh dài nhất với tổng bình phương hai cạnh kia để kiểm tra góc vuông 90°.",
                "en": "Compare the longest side squared with the sum of the other two squares to test for a 90° angle."
              }
            },
            "explain": {
              "vi": "Nếu bằng nhau thì góc đối diện cạnh dài nhất là góc vuông.",
              "en": "If they match, the angle opposite the longest side is right."
            },
            "options": [
              {
                "text": {
                  "vi": "Bình phương cạnh dài nhất với tổng bình phương hai cạnh kia",
                  "en": "Square of the longest side and sum of the other two squares"
                },
                "feedback": {
                  "vi": "Nếu bằng nhau thì góc đối diện cạnh dài nhất là góc vuông.",
                  "en": "If they match, the angle opposite the longest side is right."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "Bình phương cạnh ngắn nhất với bình phương cạnh dài nhất",
                  "en": "Square of the shortest side and square of the longest side"
                },
                "feedback": {
                  "vi": "Cần dùng cả ba cạnh để kiểm tra.",
                  "en": "The check uses all three sides."
                }
              },
              {
                "text": {
                  "vi": "Chu vi với tổng độ dài hai cạnh ngắn hơn",
                  "en": "Perimeter and sum of the shorter side lengths"
                },
                "feedback": {
                  "vi": "Chu vi chỉ là tổng độ dài các cạnh.",
                  "en": "Perimeter simply adds the side lengths."
                }
              }
            ]
          },
          /* Added 12/12/2026 (Tự soạn theo SGK Toán 8 KNTT, Chương IX, Bài 35, nguồn mở đợt 3 nhóm N; words and pictures our own) */
          {
            "id": "m8-py-whatif-screen-20",
            "type": "mcq",
            "kind": "what-if",
            "prompt": {
              "vi": "Màn hình rộng 48 cm, cao 36 cm có đường chéo 60 cm. Nếu giữ rộng 48 cm và giảm chiều cao xuống 20 cm, đường chéo mới dài bao nhiêu?",
              "en": "A 48 cm by 36 cm screen has a 60 cm diagonal. If the width stays 48 cm and the height drops to 20 cm, what is the new diagonal?"
            },
            "figure": {
              "svg": picScreen20,
              "alt": {
                "vi": "Màn hình hình chữ nhật vẽ đúng tỉ lệ rộng 48 cm, cao 20 cm với đường chéo ghi dấu hỏi.",
                "en": "Scale 48 cm by 20 cm rectangular screen with a question mark on the diagonal."
              }
            },
            "explain": {
              "vi": "Đường chéo là cạnh huyền của tam giác vuông có hai cạnh 48 cm và 20 cm: √(48² + 20²) = √2 704 = 52 cm.",
              "en": "The diagonal is the hypotenuse of a right triangle with legs 48 cm and 20 cm: √(48² + 20²) = √2,704 = 52 cm."
            },
            "options": [
              {
                "text": { "vi": "52 cm", "en": "52 cm" },
                "feedback": {
                  "vi": "Đúng! Ta có 48² + 20² = 2 304 + 400 = 2 704 = 52², nên đường chéo mới dài 52 cm.",
                  "en": "Right! 48² + 20² = 2,304 + 400 = 2,704 = 52², so the new diagonal is 52 cm."
                },
                "correct": true
              },
              {
                "text": { "vi": "68 cm", "en": "68 cm" },
                "feedback": {
                  "vi": "68 cm là tổng 48 + 20. Đường chéo là cạnh huyền nên luôn ngắn hơn tổng hai cạnh góc vuông.",
                  "en": "68 cm is 48 + 20. The diagonal is the hypotenuse, so it is always shorter than the sum of the two legs."
                }
              },
              {
                "text": { "vi": "44 cm", "en": "44 cm" },
                "feedback": {
                  "vi": "44 cm lấy 60 − 16 khi thấy chiều cao giảm 16 cm, nhưng đường chéo không giảm tuyến tính và không thể ngắn hơn cạnh 48 cm.",
                  "en": "44 cm subtracts 16 from 60, but the diagonal does not shrink linearly and cannot be shorter than the 48 cm side."
                }
              }
            ]
          }
        ]
      },
      "apply": {
        "intro": {
          "vi": "Con thử dùng điều vừa học trong các tình huống sau.",
          "en": "Use what you learned in these situations."
        },
        "questions": [
          {
            "id": "ladder",
            "type": "mcq",
            "kind": "compute",
            "prompt": {
              "vi": "Chân thang cách tường 1,5 m. Đầu thang cao 2 m. Thang dài bao nhiêu?",
              "en": "A ladder reaches 2 m up a wall and stands 1.5 m from it. How long is it?"
            },
            "explain": {
              "vi": "Với tường vuông góc mặt đất, căn của 1,5² + 2² là 2,5.",
              "en": "With a right angle at the wall, the square root of 1.5² + 2² is 2.5."
            },
            "options": [
              {
                "text": {
                  "vi": "2,5 m",
                  "en": "2.5 m"
                },
                "feedback": {
                  "vi": "Với tường vuông góc mặt đất, căn của 1,5² + 2² là 2,5.",
                  "en": "With a right angle at the wall, the square root of 1.5² + 2² is 2.5."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "3,5 m",
                  "en": "3.5 m"
                },
                "feedback": {
                  "vi": "Đường đi dọc tường rồi dọc đất dài hơn chiếc thang.",
                  "en": "The path along the wall and ground is longer than the ladder."
                }
              },
              {
                "text": {
                  "vi": "6,25 m",
                  "en": "6.25 m"
                },
                "feedback": {
                  "vi": "6,25 là bình phương chiều dài thang.",
                  "en": "6.25 is the square of the ladder length."
                }
              }
            ]
          },
          {
            "id": "screen",
            "type": "mcq",
            "kind": "compute",
            "prompt": {
              "vi": "Màn hình rộng 48 cm, cao 36 cm. Đường chéo dài bao nhiêu?",
              "en": "A screen is 48 cm wide and 36 cm tall. How long is its diagonal?"
            },
            "explain": {
              "vi": "Căn bậc hai của 48² + 36² bằng 60.",
              "en": "The square root of 48² + 36² is 60."
            },
            "options": [
              {
                "text": {
                  "vi": "60 cm",
                  "en": "60 cm"
                },
                "feedback": {
                  "vi": "Căn bậc hai của 48² + 36² bằng 60.",
                  "en": "The square root of 48² + 36² is 60."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "84 cm",
                  "en": "84 cm"
                },
                "feedback": {
                  "vi": "Đường chéo không đi theo hai cạnh.",
                  "en": "The diagonal does not follow the two edges."
                }
              },
              {
                "text": {
                  "vi": "12 cm",
                  "en": "12 cm"
                },
                "feedback": {
                  "vi": "Hiệu hai cạnh không ra độ dài đường chéo.",
                  "en": "The difference of the two edges does not give the diagonal."
                }
              }
            ]
          },
          /* Added 12/12/2026 (idea only from Illustrative Mathematics 6–8, v3, grade 8 unit 8 "Pythagorean Theorem and Irrational Numbers", CC BY 4.0; words and pictures our own) */
          {
            "id": "m8-py-apply-carpenter-frame",
            "type": "mcq",
            "kind": "real-world",
            "prompt": {
              "vi": "Bác thợ mộc ghép 3 thanh gỗ dài 50 cm, 120 cm và 130 cm thành một khung tam giác để kê góc tường. Khung gỗ này có tạo được góc vuông không?",
              "en": "A carpenter joins three wooden strips of 50 cm, 120 cm, and 130 cm into a triangular frame for a wall corner. Does it form a right angle?"
            },
            "figure": {
              "svg": picFrame,
              "alt": {
                "vi": "Khung gỗ tam giác có ba thanh dài 50 cm, 120 cm và 130 cm kèm dấu hỏi tại góc đối diện thanh 130 cm.",
                "en": "Triangular wooden frame with sides 50 cm, 120 cm, and 130 cm, with a question mark at the corner opposite 130 cm."
              }
            },
            "explain": {
              "vi": "So sánh bình phương cạnh dài nhất: 50² + 120² = 16 900 = 130². Vậy khung có góc vuông đối diện thanh 130 cm.",
              "en": "Compare with the longest side squared: 50² + 120² = 16,900 = 130², so the right angle is opposite 130 cm."
            },
            "options": [
              {
                "text": { "vi": "Có, góc vuông nằm đối diện thanh 130 cm", "en": "Yes, the right angle is opposite the 130 cm strip" },
                "feedback": {
                  "vi": "Đúng! Vì 50² + 120² = 2 500 + 14 400 = 16 900 = 130², theo định lí đảo góc đối diện thanh 130 cm là 90°.",
                  "en": "Right! Since 50² + 120² = 2,500 + 14,400 = 16,900 = 130², the angle opposite 130 cm is 90°."
                },
                "correct": true
              },
              {
                "text": { "vi": "Không, vì 50 + 120 = 170 khác 130", "en": "No, because 50 + 120 = 170 does not equal 130" },
                "feedback": {
                  "vi": "Định lí đảo so sánh tổng hai bình phương (50² + 120²) với 130², không so sánh tổng độ dài 50 + 120.",
                  "en": "The converse compares 50² + 120² with 130², not the plain sum 50 + 120."
                }
              },
              {
                "text": { "vi": "Có, góc vuông nằm đối diện thanh 50 cm", "en": "Yes, the right angle is opposite the 50 cm strip" },
                "feedback": {
                  "vi": "Góc vuông luôn đối diện cạnh dài nhất (cạnh huyền), tức là thanh 130 cm, không phải thanh 50 cm.",
                  "en": "The right angle is always opposite the longest side (hypotenuse), which is 130 cm, not 50 cm."
                }
              }
            ]
          }
        ]
      },
      "review": {
        "cards": [
          {
            "id": "hyp",
            "front": {
              "vi": "Cạnh huyền nằm ở đâu?",
              "en": "Where is the hypotenuse?"
            },
            "back": {
              "vi": "Cạnh huyền đối diện góc 90°.",
              "en": "It is opposite the 90° angle."
            }
          },
          {
            "id": "formula",
            "front": {
              "vi": "Ba cạnh tam giác vuông liên hệ thế nào?",
              "en": "How are the three sides related?"
            },
            "back": {
              "vi": "Bình phương cạnh huyền bằng tổng bình phương hai cạnh góc vuông.",
              "en": "The square of the hypotenuse equals the sum of the squares of the legs."
            }
          },
          {
            "id": "reverse",
            "front": {
              "vi": "Kiểm tra góc vuông từ ba cạnh thế nào?",
              "en": "How can three sides reveal a right angle?"
            },
            "back": {
              "vi": "So bình phương cạnh dài nhất với tổng hai bình phương còn lại.",
              "en": "Compare the longest side squared with the sum of the other two squares."
            }
          },
          {
            "id": "check",
            "front": {
              "vi": "Vì sao 4, 5, 6 không tạo tam giác vuông?",
              "en": "Why do 4, 5 and 6 not form a right triangle?"
            },
            "back": {
              "vi": "Vì 4² + 5² = 41, khác 6² = 36.",
              "en": "Because 4² + 5² = 41, but 6² = 36."
            }
          },
          {
            "id": "screen",
            "front": {
              "vi": "Tìm đường chéo hình chữ nhật thế nào?",
              "en": "How do you find a rectangle’s diagonal?"
            },
            "back": {
              "vi": "Xem hai cạnh kề là hai cạnh góc vuông rồi dùng định lí Pythagore.",
              "en": "Use the adjacent edges as the legs in Pythagoras’ theorem."
            }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
