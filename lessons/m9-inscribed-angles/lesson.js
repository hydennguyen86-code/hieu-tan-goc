/* [GPT] Đợt 7. Hình và câu hỏi tự soạn. */
(function (root) {
  'use strict';
  root.KL.registerLesson({
    "id": "m9-inscribed-angles",
    "version": 5,
    "minutes": 25,
    "summary": {
      "vi": "Đứng ở đâu trên đường tròn để nhìn một đường kính dưới góc vuông?",
      "en": "Where on the circle does a diameter make a right angle?"
    },
    "terms": [
      {
        "vi": "góc ở tâm",
        "en": "central angle"
      },
      {
        "vi": "cung bị chắn",
        "en": "intercepted arc"
      },
      {
        "vi": "góc nội tiếp",
        "en": "inscribed angle"
      }
    ],
    "videos": [
      {
        "kind": "search",
        "lang": "vi",
        "source": "YouTube",
        "title": {
          "vi": "Góc ở tâm và góc nội tiếp",
          "en": "Central and inscribed angles"
        },
        "url": "https://www.youtube.com/results?search_query=G%C3%B3c%20%E1%BB%9F%20t%C3%A2m%20v%C3%A0%20g%C3%B3c%20n%E1%BB%99i%20ti%E1%BA%BFp"
      },
      {
        "kind": "search",
        "lang": "en",
        "source": "YouTube",
        "title": {
          "vi": "Góc ở tâm và góc nội tiếp",
          "en": "Central and inscribed angles"
        },
        "url": "https://www.youtube.com/results?search_query=Central%20and%20inscribed%20angles"
      }
    ],
    "steps": {
      "hook": {
        "scenario": {
          "vi": "Trên mép sân tròn, C nhìn hai đầu A và B của một đường kính.",
          "en": "On a circular court, C looks towards the ends A and B of a diameter."
        },
        "prompt": {
          "vi": "AB là đường kính sân tròn. C đứng trên mép sân, khác A và B. Góc ACB là góc gì?",
          "en": "AB is a diameter of a circular court. C stands elsewhere on the edge. What kind of angle is ACB?"
        },
        "figure": {
          "alt": {
            "vi": "A và B là hai đầu đường kính. C nằm trên mép sân.",
            "en": "A and B are the ends of a diameter. C is on the edge of the court."
          },
          "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"18\" fill=\"#f8fafc\"/><circle cx=\"200\" cy=\"101\" r=\"75\" fill=\"#f0f9ff\" stroke=\"#94a3b8\" stroke-width=\"2\"/><path d=\"M200.000 26.000 A75 75 0 0 1 200.000 176.000\" fill=\"none\" stroke=\"#c2410c\" stroke-width=\"5\"/><path d=\"M200.000 26.000 L200 101 L200.000 176.000\" fill=\"none\" stroke=\"#6d28d9\" stroke-width=\"2\"/><path d=\"M200.000 26.000 L129.523 126.652 L200.000 176.000\" fill=\"none\" stroke=\"#0369a1\" stroke-width=\"3\"/><circle cx=\"200.000\" cy=\"26.000\" r=\"4\" fill=\"#1e293b\"/><text x=\"200.0\" y=\"18.25\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">A</text><circle cx=\"200.000\" cy=\"176.000\" r=\"4\" fill=\"#1e293b\"/><text x=\"200.0\" y=\"193.75\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">B</text><circle cx=\"129.523\" cy=\"126.652\" r=\"4\" fill=\"#1e293b\"/><text x=\"114.0181251980894\" y=\"136.01226757682744\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">C</text><text x=\"180\" y=\"112\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\" paint-order=\"stroke\" stroke=\"#f0f9ff\" stroke-width=\"3\">O</text></svg>"
        },
        "options": [
          {
            "text": {
              "vi": "Góc vuông",
              "en": "A right angle"
            }
          },
          {
            "text": {
              "vi": "Góc bẹt",
              "en": "A straight angle"
            }
          },
          {
            "text": {
              "vi": "Góc nhọn",
              "en": "An acute angle"
            }
          }
        ],
        "answer": 0,
        "reveal": {
          "vi": "Mỗi nửa đường tròn là cung 180°. Góc chắn cung đó là 90°.",
          "en": "A semicircle is a 180° arc. Its inscribed angle is 90°."
        }
      },
      "explore": {
        "intro": {
          "vi": "Con đổi cung bị chắn, rồi dời đỉnh C trên phần còn lại của đường tròn.",
          "en": "Change the intercepted arc and then move vertex C along the other part of the circle."
        },
        "widget": "m9-inscribed-angles/arc-lab",
        "tasks": [
          {
            "id": "move",
            "text": {
              "vi": "Dời đỉnh C để so sánh góc.",
              "en": "Move C to compare the angles."
            },
            "auto": true
          },
          {
            "id": "diameter",
            "text": {
              "vi": "Đặt cung AB bằng 180°.",
              "en": "Set arc AB to 180°."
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
                  "vi": "Góc ở tâm chắn cung nhỏ 80°.",
                  "en": "The central angle intercepts an 80° minor arc."
                },
                "alt": {
                  "vi": "Cung AB có số đo 80°. Góc ACB có số đo 40°.",
                  "en": "Arc AB measures 80°. Angle ACB measures 40°."
                },
                "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"18\" fill=\"#f8fafc\"/><circle cx=\"200\" cy=\"101\" r=\"75\" fill=\"#f0f9ff\" stroke=\"#94a3b8\" stroke-width=\"2\"/><path d=\"M257.453 52.791 A75 75 0 0 1 257.453 149.209\" fill=\"none\" stroke=\"#c2410c\" stroke-width=\"5\"/><path d=\"M257.453 52.791 L200 101 L257.453 149.209\" fill=\"none\" stroke=\"#6d28d9\" stroke-width=\"2\"/><path d=\"M257.453 52.791 L125.000 101.000 L257.453 149.209\" fill=\"none\" stroke=\"#0369a1\" stroke-width=\"3\"/><circle cx=\"257.453\" cy=\"52.791\" r=\"4\" fill=\"#1e293b\"/><text x=\"270.0930665453865\" y=\"49.59538725000618\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">A</text><circle cx=\"257.453\" cy=\"149.209\" r=\"4\" fill=\"#1e293b\"/><text x=\"270.0930665453865\" y=\"162.40461274999382\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">B</text><circle cx=\"125.000\" cy=\"101.000\" r=\"4\" fill=\"#1e293b\"/><text x=\"108.5\" y=\"106.00000000000001\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">C</text><text x=\"180\" y=\"112\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\" paint-order=\"stroke\" stroke=\"#f0f9ff\" stroke-width=\"3\">O</text><text x=\"200\" y=\"207\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"20\" font-weight=\"700\">80° ÷ 2 = 40°</text></svg>"
              },
              {
                "text": {
                  "vi": "Góc nội tiếp chắn cùng cung đó bằng 40°.",
                  "en": "The inscribed angle on the same arc is 40°."
                },
                "alt": {
                  "vi": "Cung AB có số đo 80°. Góc ACB có số đo 40°.",
                  "en": "Arc AB measures 80°. Angle ACB measures 40°."
                },
                "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"18\" fill=\"#f8fafc\"/><circle cx=\"200\" cy=\"101\" r=\"75\" fill=\"#f0f9ff\" stroke=\"#94a3b8\" stroke-width=\"2\"/><path d=\"M257.453 52.791 A75 75 0 0 1 257.453 149.209\" fill=\"none\" stroke=\"#c2410c\" stroke-width=\"5\"/><path d=\"M257.453 52.791 L200 101 L257.453 149.209\" fill=\"none\" stroke=\"#6d28d9\" stroke-width=\"2\"/><path d=\"M257.453 52.791 L137.822 59.061 L257.453 149.209\" fill=\"none\" stroke=\"#0369a1\" stroke-width=\"3\"/><circle cx=\"257.453\" cy=\"52.791\" r=\"4\" fill=\"#1e293b\"/><text x=\"270.0930665453865\" y=\"49.59538725000618\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">A</text><circle cx=\"257.453\" cy=\"149.209\" r=\"4\" fill=\"#1e293b\"/><text x=\"270.0930665453865\" y=\"162.40461274999382\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">B</text><circle cx=\"137.822\" cy=\"59.061\" r=\"4\" fill=\"#1e293b\"/><text x=\"124.14306211121367\" y=\"56.93082272044198\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">C</text><text x=\"180\" y=\"112\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\" paint-order=\"stroke\" stroke=\"#f0f9ff\" stroke-width=\"3\">O</text><text x=\"200\" y=\"207\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"20\" font-weight=\"700\">80° ÷ 2 = 40°</text></svg>"
              }
            ]
          },
          {
            "type": "chain",
            "items": [
              {
                "text": {
                  "vi": "Dời đỉnh mà vẫn chắn cung AB thì góc giữ nguyên.",
                  "en": "Moving the vertex on the other arc leaves the angle unchanged."
                },
                "alt": {
                  "vi": "Cung AB có số đo 80°. Góc ACB có số đo 40°.",
                  "en": "Arc AB measures 80°. Angle ACB measures 40°."
                },
                "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"18\" fill=\"#f8fafc\"/><circle cx=\"200\" cy=\"101\" r=\"75\" fill=\"#f0f9ff\" stroke=\"#94a3b8\" stroke-width=\"2\"/><path d=\"M257.453 52.791 A75 75 0 0 1 257.453 149.209\" fill=\"none\" stroke=\"#c2410c\" stroke-width=\"5\"/><path d=\"M257.453 52.791 L200 101 L257.453 149.209\" fill=\"none\" stroke=\"#6d28d9\" stroke-width=\"2\"/><path d=\"M257.453 52.791 L137.822 142.939 L257.453 149.209\" fill=\"none\" stroke=\"#0369a1\" stroke-width=\"3\"/><circle cx=\"257.453\" cy=\"52.791\" r=\"4\" fill=\"#1e293b\"/><text x=\"270.0930665453865\" y=\"49.59538725000618\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">A</text><circle cx=\"257.453\" cy=\"149.209\" r=\"4\" fill=\"#1e293b\"/><text x=\"270.0930665453865\" y=\"162.40461274999382\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">B</text><circle cx=\"137.822\" cy=\"142.939\" r=\"4\" fill=\"#1e293b\"/><text x=\"124.1430621112137\" y=\"155.069177279558\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">C</text><text x=\"180\" y=\"112\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\" paint-order=\"stroke\" stroke=\"#f0f9ff\" stroke-width=\"3\">O</text><text x=\"200\" y=\"207\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"20\" font-weight=\"700\">80° ÷ 2 = 40°</text></svg>"
              },
              {
                "text": {
                  "vi": "Góc nội tiếp chắn nửa đường tròn là góc vuông.",
                  "en": "An inscribed angle on a semicircle is a right angle."
                },
                "alt": {
                  "vi": "Cung AB có số đo 180°. Góc ACB có số đo 90°.",
                  "en": "Arc AB measures 180°. Angle ACB measures 90°."
                },
                "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"18\" fill=\"#f8fafc\"/><circle cx=\"200\" cy=\"101\" r=\"75\" fill=\"#f0f9ff\" stroke=\"#94a3b8\" stroke-width=\"2\"/><path d=\"M200.000 26.000 A75 75 0 0 1 200.000 176.000\" fill=\"none\" stroke=\"#c2410c\" stroke-width=\"5\"/><path d=\"M200.000 26.000 L200 101 L200.000 176.000\" fill=\"none\" stroke=\"#6d28d9\" stroke-width=\"2\"/><path d=\"M200.000 26.000 L129.523 126.652 L200.000 176.000\" fill=\"none\" stroke=\"#0369a1\" stroke-width=\"3\"/><circle cx=\"200.000\" cy=\"26.000\" r=\"4\" fill=\"#1e293b\"/><text x=\"200.0\" y=\"18.25\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">A</text><circle cx=\"200.000\" cy=\"176.000\" r=\"4\" fill=\"#1e293b\"/><text x=\"200.0\" y=\"193.75\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">B</text><circle cx=\"129.523\" cy=\"126.652\" r=\"4\" fill=\"#1e293b\"/><text x=\"114.0181251980894\" y=\"136.01226757682744\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">C</text><text x=\"180\" y=\"112\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\" paint-order=\"stroke\" stroke=\"#f0f9ff\" stroke-width=\"3\">O</text><text x=\"294\" y=\"207\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"20\" font-weight=\"700\">180° ÷ 2 = 90°</text></svg>"
              }
            ]
          },
          {
            "type": "callout",
            "kind": "myth",
            "text": {
              "vi": "Để tìm cung bị chắn, con chọn cung nối hai đầu dây mà không đi qua đỉnh góc.",
              "en": "The intercepted arc joins the chord endpoints without passing through the vertex."
            }
          },
          {
            "type": "callout",
            "kind": "myth",
            "text": {
              "vi": "Góc nội tiếp bằng nửa số đo cung. Góc ở tâm chắn cung nhỏ có số đo bằng số đo cung nhỏ ấy.",
              "en": "An inscribed angle is half its arc. A central angle intercepting a minor arc equals the measure of that minor arc."
            }
          },
          {
            "type": "check",
            "question": {
              "id": "check-vertex",
              "type": "mcq",
              "kind": "explain",
              "prompt": {
                "vi": "Đỉnh của góc nội tiếp ở đâu?",
                "en": "Where is the vertex of an inscribed angle?"
              },
              "explain": {
                "vi": "Đỉnh nằm trên đường tròn. Hai cạnh chứa hai dây cung.",
                "en": "The vertex lies on the circle. The sides contain chords."
              },
              "options": [
                {
                  "text": {
                    "vi": "Trên đường tròn",
                    "en": "On the circle"
                  },
                  "feedback": {
                    "vi": "Đỉnh nằm trên đường tròn. Hai cạnh chứa hai dây cung.",
                    "en": "The vertex lies on the circle. The sides contain chords."
                  },
                  "correct": true
                },
                {
                  "text": {
                    "vi": "Ở tâm đường tròn",
                    "en": "At the centre"
                  },
                  "feedback": {
                    "vi": "Đỉnh ở tâm là góc ở tâm.",
                    "en": "An angle with its vertex at the centre is a central angle."
                  }
                },
                {
                  "text": {
                    "vi": "Ở ngoài đường tròn",
                    "en": "Outside the circle"
                  },
                  "feedback": {
                    "vi": "Đỉnh ngoài đường tròn không tạo góc nội tiếp.",
                    "en": "A vertex outside the circle does not form an inscribed angle."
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
            "vi": "Đứng ở đâu trên đường tròn để nhìn một đường kính dưới góc vuông?",
            "en": "Where on the circle does a diameter make a right angle?"
          },
          "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"18\" fill=\"#f8fafc\"/><rect x=\"124\" y=\"13\" width=\"152\" height=\"42\" rx=\"12\" fill=\"#ddd6fe\"/><text x=\"200\" y=\"40\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"21\" font-weight=\"700\">∠ACB</text><path d=\"M200 54 V75 H68 V93\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"2\"/><rect x=\"6\" y=\"93\" width=\"124\" height=\"117\" rx=\"10\" fill=\"#fff\" stroke=\"#cbd5e1\"/><g transform=\"translate(10 96) scale(.29)\"><circle cx=\"200\" cy=\"101\" r=\"75\" fill=\"#f0f9ff\" stroke=\"#94a3b8\" stroke-width=\"2\"/><path d=\"M257.453 52.791 A75 75 0 0 1 257.453 149.209\" fill=\"none\" stroke=\"#c2410c\" stroke-width=\"5\"/><path d=\"M257.453 52.791 L200 101 L257.453 149.209\" fill=\"none\" stroke=\"#6d28d9\" stroke-width=\"2\"/><path d=\"M257.453 52.791 L125.000 101.000 L257.453 149.209\" fill=\"none\" stroke=\"#0369a1\" stroke-width=\"3\"/><circle cx=\"257.453\" cy=\"52.791\" r=\"4\" fill=\"#1e293b\"/><circle cx=\"257.453\" cy=\"149.209\" r=\"4\" fill=\"#1e293b\"/><circle cx=\"125.000\" cy=\"101.000\" r=\"4\" fill=\"#1e293b\"/></g><text class=\"vi\" x=\"68\" y=\"174\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">Góc ở tâm</text><text class=\"en\" x=\"68\" y=\"198\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"16\" font-weight=\"700\">Central angle</text><path d=\"M200 54 V75 H200 V93\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"2\"/><rect x=\"138\" y=\"93\" width=\"124\" height=\"117\" rx=\"10\" fill=\"#fff\" stroke=\"#cbd5e1\"/><g transform=\"translate(142 96) scale(.29)\"><circle cx=\"200\" cy=\"101\" r=\"75\" fill=\"#f0f9ff\" stroke=\"#94a3b8\" stroke-width=\"2\"/><path d=\"M257.453 52.791 A75 75 0 0 1 257.453 149.209\" fill=\"none\" stroke=\"#c2410c\" stroke-width=\"5\"/><path d=\"M257.453 52.791 L200 101 L257.453 149.209\" fill=\"none\" stroke=\"#6d28d9\" stroke-width=\"2\"/><path d=\"M257.453 52.791 L137.822 59.061 L257.453 149.209\" fill=\"none\" stroke=\"#0369a1\" stroke-width=\"3\"/><circle cx=\"257.453\" cy=\"52.791\" r=\"4\" fill=\"#1e293b\"/><circle cx=\"257.453\" cy=\"149.209\" r=\"4\" fill=\"#1e293b\"/><circle cx=\"137.822\" cy=\"59.061\" r=\"4\" fill=\"#1e293b\"/></g><text class=\"vi\" x=\"200\" y=\"174\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">Góc nội tiếp</text><text class=\"en\" x=\"200\" y=\"198\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"16\" font-weight=\"700\">Inscribed angle</text><path d=\"M200 54 V75 H332 V93\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"2\"/><rect x=\"270\" y=\"93\" width=\"124\" height=\"117\" rx=\"10\" fill=\"#fff\" stroke=\"#cbd5e1\"/><g transform=\"translate(274 96) scale(.29)\"><circle cx=\"200\" cy=\"101\" r=\"75\" fill=\"#f0f9ff\" stroke=\"#94a3b8\" stroke-width=\"2\"/><path d=\"M200.000 26.000 A75 75 0 0 1 200.000 176.000\" fill=\"none\" stroke=\"#c2410c\" stroke-width=\"5\"/><path d=\"M200.000 26.000 L200 101 L200.000 176.000\" fill=\"none\" stroke=\"#6d28d9\" stroke-width=\"2\"/><path d=\"M200.000 26.000 L129.523 126.652 L200.000 176.000\" fill=\"none\" stroke=\"#0369a1\" stroke-width=\"3\"/><circle cx=\"200.000\" cy=\"26.000\" r=\"4\" fill=\"#1e293b\"/><circle cx=\"200.000\" cy=\"176.000\" r=\"4\" fill=\"#1e293b\"/><circle cx=\"129.523\" cy=\"126.652\" r=\"4\" fill=\"#1e293b\"/></g><text class=\"vi\" x=\"332\" y=\"174\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">Góc vuông</text><text class=\"en\" x=\"332\" y=\"198\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"16\" font-weight=\"700\">Right angle</text></svg>"
        },
        "keyPoints": [
          {
            "text": {
              "vi": "Góc ở tâm chắn cung nhỏ 80°.",
              "en": "The central angle intercepts an 80° minor arc."
            },
            "alt": {
              "vi": "Cung AB có số đo 80°. Góc ACB có số đo 40°.",
              "en": "Arc AB measures 80°. Angle ACB measures 40°."
            },
            "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"18\" fill=\"#f8fafc\"/><circle cx=\"200\" cy=\"101\" r=\"75\" fill=\"#f0f9ff\" stroke=\"#94a3b8\" stroke-width=\"2\"/><path d=\"M257.453 52.791 A75 75 0 0 1 257.453 149.209\" fill=\"none\" stroke=\"#c2410c\" stroke-width=\"5\"/><path d=\"M257.453 52.791 L200 101 L257.453 149.209\" fill=\"none\" stroke=\"#6d28d9\" stroke-width=\"2\"/><path d=\"M257.453 52.791 L125.000 101.000 L257.453 149.209\" fill=\"none\" stroke=\"#0369a1\" stroke-width=\"3\"/><circle cx=\"257.453\" cy=\"52.791\" r=\"4\" fill=\"#1e293b\"/><text x=\"270.0930665453865\" y=\"49.59538725000618\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">A</text><circle cx=\"257.453\" cy=\"149.209\" r=\"4\" fill=\"#1e293b\"/><text x=\"270.0930665453865\" y=\"162.40461274999382\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">B</text><circle cx=\"125.000\" cy=\"101.000\" r=\"4\" fill=\"#1e293b\"/><text x=\"108.5\" y=\"106.00000000000001\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">C</text><text x=\"180\" y=\"112\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\" paint-order=\"stroke\" stroke=\"#f0f9ff\" stroke-width=\"3\">O</text><text x=\"200\" y=\"207\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"20\" font-weight=\"700\">80° ÷ 2 = 40°</text></svg>"
          },
          {
            "text": {
              "vi": "Góc nội tiếp chắn cùng cung đó bằng 40°.",
              "en": "The inscribed angle on the same arc is 40°."
            },
            "alt": {
              "vi": "Cung AB có số đo 80°. Góc ACB có số đo 40°.",
              "en": "Arc AB measures 80°. Angle ACB measures 40°."
            },
            "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"18\" fill=\"#f8fafc\"/><circle cx=\"200\" cy=\"101\" r=\"75\" fill=\"#f0f9ff\" stroke=\"#94a3b8\" stroke-width=\"2\"/><path d=\"M257.453 52.791 A75 75 0 0 1 257.453 149.209\" fill=\"none\" stroke=\"#c2410c\" stroke-width=\"5\"/><path d=\"M257.453 52.791 L200 101 L257.453 149.209\" fill=\"none\" stroke=\"#6d28d9\" stroke-width=\"2\"/><path d=\"M257.453 52.791 L137.822 59.061 L257.453 149.209\" fill=\"none\" stroke=\"#0369a1\" stroke-width=\"3\"/><circle cx=\"257.453\" cy=\"52.791\" r=\"4\" fill=\"#1e293b\"/><text x=\"270.0930665453865\" y=\"49.59538725000618\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">A</text><circle cx=\"257.453\" cy=\"149.209\" r=\"4\" fill=\"#1e293b\"/><text x=\"270.0930665453865\" y=\"162.40461274999382\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">B</text><circle cx=\"137.822\" cy=\"59.061\" r=\"4\" fill=\"#1e293b\"/><text x=\"124.14306211121367\" y=\"56.93082272044198\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">C</text><text x=\"180\" y=\"112\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\" paint-order=\"stroke\" stroke=\"#f0f9ff\" stroke-width=\"3\">O</text><text x=\"200\" y=\"207\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"20\" font-weight=\"700\">80° ÷ 2 = 40°</text></svg>"
          },
          {
            "text": {
              "vi": "Góc nội tiếp chắn nửa đường tròn là góc vuông.",
              "en": "An inscribed angle on a semicircle is a right angle."
            },
            "alt": {
              "vi": "Cung AB có số đo 180°. Góc ACB có số đo 90°.",
              "en": "Arc AB measures 180°. Angle ACB measures 90°."
            },
            "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"18\" fill=\"#f8fafc\"/><circle cx=\"200\" cy=\"101\" r=\"75\" fill=\"#f0f9ff\" stroke=\"#94a3b8\" stroke-width=\"2\"/><path d=\"M200.000 26.000 A75 75 0 0 1 200.000 176.000\" fill=\"none\" stroke=\"#c2410c\" stroke-width=\"5\"/><path d=\"M200.000 26.000 L200 101 L200.000 176.000\" fill=\"none\" stroke=\"#6d28d9\" stroke-width=\"2\"/><path d=\"M200.000 26.000 L129.523 126.652 L200.000 176.000\" fill=\"none\" stroke=\"#0369a1\" stroke-width=\"3\"/><circle cx=\"200.000\" cy=\"26.000\" r=\"4\" fill=\"#1e293b\"/><text x=\"200.0\" y=\"18.25\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">A</text><circle cx=\"200.000\" cy=\"176.000\" r=\"4\" fill=\"#1e293b\"/><text x=\"200.0\" y=\"193.75\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">B</text><circle cx=\"129.523\" cy=\"126.652\" r=\"4\" fill=\"#1e293b\"/><text x=\"114.0181251980894\" y=\"136.01226757682744\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">C</text><text x=\"180\" y=\"112\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\" paint-order=\"stroke\" stroke=\"#f0f9ff\" stroke-width=\"3\">O</text><text x=\"294\" y=\"207\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"20\" font-weight=\"700\">180° ÷ 2 = 90°</text></svg>"
          }
        ]
      ,
        "links": [{"lesson":"m7-angles","note":{"vi":"Khái niệm số đo góc và góc vuông 90° từ lớp 7 giúp nhận ra ngay góc nội tiếp chắn nửa đường tròn.","en":"Angle measures and 90° right angles from grade 7 explain the inscribed angle in a semicircle."}},{"lesson":"m8-pythagoras","note":{"vi":"Vì góc nội tiếp chắn đường kính bằng 90°, tam giác tạo thành là tam giác vuông để áp dụng định lí Pythagore.","en":"An angle inscribed in a semicircle is 90°, forming a right triangle for Pythagoras’ theorem."}}]
      },
      "practice": {
        "questions": [
          {
            "id": "vertex",
            "type": "mcq",
            "kind": "explain",
            "prompt": {
              "vi": "Đỉnh của góc nội tiếp ở đâu?",
              "en": "Where is the vertex of an inscribed angle?"
            },
            "explain": {
              "vi": "Đỉnh nằm trên đường tròn. Hai cạnh chứa hai dây cung.",
              "en": "The vertex lies on the circle. The sides contain chords."
            },
            "options": [
              {
                "text": {
                  "vi": "Trên đường tròn",
                  "en": "On the circle"
                },
                "feedback": {
                  "vi": "Đỉnh nằm trên đường tròn. Hai cạnh chứa hai dây cung.",
                  "en": "The vertex lies on the circle. The sides contain chords."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "Ở tâm đường tròn",
                  "en": "At the centre"
                },
                "feedback": {
                  "vi": "Đỉnh ở tâm là góc ở tâm.",
                  "en": "An angle with its vertex at the centre is a central angle."
                }
              },
              {
                "text": {
                  "vi": "Ở ngoài đường tròn",
                  "en": "Outside the circle"
                },
                "feedback": {
                  "vi": "Đỉnh ngoài đường tròn không tạo góc nội tiếp.",
                  "en": "A vertex outside the circle does not form an inscribed angle."
                }
              }
            ]
          },
          {
            "id": "same-arc",
            "type": "mcq",
            "kind": "what-if",
            "prompt": {
              "vi": "Nếu đỉnh C trượt trên cùng cung lớn AB, góc ACB đổi thế nào?",
              "en": "If C slides along the same major arc AB, what happens to angle ACB?"
            },
            "explain": {
              "vi": "Góc vẫn chắn cung nhỏ AB.",
              "en": "The angle still intercepts the minor arc AB."
            },
            "options": [
              {
                "text": {
                  "vi": "Số đo giữ nguyên",
                  "en": "It stays the same"
                },
                "feedback": {
                  "vi": "Góc vẫn chắn cung nhỏ AB.",
                  "en": "The angle still intercepts the minor arc AB."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "Số đo luôn tăng",
                  "en": "It always grows"
                },
                "feedback": {
                  "vi": "Độ lớn do cung bị chắn quyết định.",
                  "en": "Its size depends on the intercepted arc."
                }
              },
              {
                "text": {
                  "vi": "Số đo luôn giảm",
                  "en": "It always shrinks"
                },
                "feedback": {
                  "vi": "Cung bị chắn chưa đổi nên góc không đổi.",
                  "en": "The intercepted arc has not changed, so the angle stays the same."
                }
              }
            ]
          },
          {
            "id": "half",
            "type": "mcq",
            "kind": "find-error",
            "prompt": {
              "vi": "Một bạn nói góc nội tiếp bằng số đo cung bị chắn. Cần sửa lại thế nào?",
              "en": "A friend says an inscribed angle equals its arc measure. What needs fixing?"
            },
            "explain": {
              "vi": "Theo định lí góc nội tiếp, số đo góc bằng một nửa số đo cung.",
              "en": "The inscribed angle theorem gives a factor of one half."
            },
            "options": [
              {
                "text": {
                  "vi": "Góc bằng nửa số đo cung",
                  "en": "The angle is half the arc measure"
                },
                "feedback": {
                  "vi": "Theo định lí góc nội tiếp, số đo góc bằng một nửa số đo cung.",
                  "en": "The inscribed angle theorem gives a factor of one half."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "Góc bằng hai lần số đo cung",
                  "en": "The angle is twice the arc measure"
                },
                "feedback": {
                  "vi": "Cung 80° chỉ cho góc 40°.",
                  "en": "An 80° arc gives a 40° angle."
                }
              },
              {
                "text": {
                  "vi": "Góc luôn là góc vuông",
                  "en": "The angle is always a right angle"
                },
                "feedback": {
                  "vi": "Góc vuông ứng với cung 180°.",
                  "en": "A right angle intercepts a 180° arc."
                }
              }
            ]
          },
          {
            "id": "major",
            "type": "mcq",
            "kind": "explain",
            "prompt": {
              "vi": "Nếu C nằm trên cung nhỏ AB, góc ACB chắn cung nào?",
              "en": "Which arc does angle ACB intercept if C lies on the minor arc AB?"
            },
            "explain": {
              "vi": "Cung bị chắn không chứa đỉnh C.",
              "en": "The intercepted arc does not contain C."
            },
            "options": [
              {
                "text": {
                  "vi": "Cung lớn AB",
                  "en": "The major arc AB"
                },
                "feedback": {
                  "vi": "Cung bị chắn không chứa đỉnh C.",
                  "en": "The intercepted arc does not contain C."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "Cung nhỏ AB",
                  "en": "The minor arc AB"
                },
                "feedback": {
                  "vi": "Cung nhỏ chứa C, nên cần chọn cung còn lại.",
                  "en": "The minor arc contains C, so use the other arc."
                }
              },
              {
                "text": {
                  "vi": "Cả hai cung AB",
                  "en": "Both arcs AB"
                },
                "feedback": {
                  "vi": "Một góc nội tiếp chỉ chắn một trong hai cung.",
                  "en": "An inscribed angle intercepts only one of the two arcs."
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
            "id": "diameter",
            "type": "mcq",
            "kind": "connect",
            "figure": { "svg": "<svg viewBox=\"0 0 400 421\" role=\"img\" aria-label=\"Sơ đồ nối góc ở tâm 180 độ với góc nội tiếp chắn nửa đường tròn 90 độ\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"189\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Đường kính AB</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Diameter AB</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"24\">Góc ở tâm = 180°</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"130\" font-size=\"19\">Central angle = 180°</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"162\" font-size=\"22\">Chắn đúng nửa đường tròn</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"185\" font-size=\"18\">Spans half the circle</text></g><path d=\"M200,209 L200,237 M193,228 L200,237 L207,228\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"243\" width=\"372\" height=\"164\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"277\" font-size=\"22\">Góc nội tiếp ∠ACB</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"300\" font-size=\"18\">Inscribed angle ∠ACB</text></g><text x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"334\" font-size=\"24\">180° : 2 = 90°</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"366\" font-size=\"22\">Góc nội tiếp bằng nửa góc ở tâm</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"389\" font-size=\"18\">Half the central angle</text></g></svg>", "alt": {"vi":"Đường kính AB tạo góc ở tâm 180°, nên góc nội tiếp ACB chắn nửa đường tròn luôn bằng 90°.","en":"Diameter AB gives a 180° central angle, so the inscribed angle ACB is always 90°."} },
            "prompt": {
              "vi": "AB là đường kính sân tròn. C đứng trên mép sân, khác A và B. Góc ACB là góc gì?",
              "en": "AB is a diameter of a circular court. C stands elsewhere on the edge. What kind of angle is ACB?"
            },
            "explain": {
              "vi": "Mỗi nửa đường tròn là cung 180°. Góc chắn cung đó là 90°.",
              "en": "A semicircle is a 180° arc. Its inscribed angle is 90°."
            },
            "options": [
              {
                "text": {
                  "vi": "Góc vuông",
                  "en": "A right angle"
                },
                "feedback": {
                  "vi": "Mỗi nửa đường tròn là cung 180°. Góc chắn cung đó là 90°.",
                  "en": "A semicircle is a 180° arc. Its inscribed angle is 90°."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "Góc bẹt",
                  "en": "A straight angle"
                },
                "feedback": {
                  "vi": "Cung có số đo 180°, còn góc chỉ bằng nửa.",
                  "en": "The arc is 180°, while the angle is half as large."
                }
              },
              {
                "text": {
                  "vi": "Góc nhọn",
                  "en": "An acute angle"
                },
                "feedback": {
                  "vi": "Chắn nửa đường tròn thì góc đúng 90°.",
                  "en": "An angle on a semicircle is exactly 90°."
                }
              }
            ]
          },
          {
            "id": "arc",
            "type": "mcq",
            "kind": "compute",
            "prompt": {
              "vi": "Một góc nội tiếp 110° chắn một cung có số đo bao nhiêu?",
              "en": "What is the measure of the arc intercepted by a 110° inscribed angle?"
            },
            "explain": {
              "vi": "Cung bị chắn lớn gấp đôi góc nên bằng 220°.",
              "en": "The arc measure is twice the angle, or 220°."
            },
            "options": [
              {
                "text": {
                  "vi": "220°",
                  "en": "220°"
                },
                "feedback": {
                  "vi": "Cung bị chắn lớn gấp đôi góc nên bằng 220°.",
                  "en": "The arc measure is twice the angle, or 220°."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "110°",
                  "en": "110°"
                },
                "feedback": {
                  "vi": "Góc nội tiếp bằng nửa số đo cung.",
                  "en": "The inscribed angle is half the arc measure."
                }
              },
              {
                "text": {
                  "vi": "55°",
                  "en": "55°"
                },
                "feedback": {
                  "vi": "Muốn tìm số đo cung từ góc nội tiếp thì nhân đôi.",
                  "en": "Double the angle to get the arc measure."
                }
              }
            ]
          }
        ]
      },
      "review": {
        "cards": [
          {
            "id": "vertex",
            "front": {
              "vi": "Đỉnh góc nội tiếp ở đâu?",
              "en": "Where is the vertex of an inscribed angle?"
            },
            "back": {
              "vi": "Đỉnh nằm trên đường tròn.",
              "en": "It lies on the circle."
            }
          },
          {
            "id": "central",
            "front": {
              "vi": "Đỉnh góc ở tâm ở đâu?",
              "en": "Where is the vertex of a central angle?"
            },
            "back": {
              "vi": "Đỉnh nằm tại tâm đường tròn.",
              "en": "It is at the centre."
            }
          },
          {
            "id": "arc",
            "front": {
              "vi": "Chọn cung bị chắn thế nào?",
              "en": "How do you identify the intercepted arc?"
            },
            "back": {
              "vi": "Chọn cung nối hai đầu dây và không chứa đỉnh.",
              "en": "Choose the arc joining the chord endpoints and excluding the vertex."
            }
          },
          {
            "id": "half",
            "front": {
              "vi": "Góc nội tiếp bằng bao nhiêu phần số đo cung bị chắn?",
              "en": "How does an inscribed angle compare with its arc?"
            },
            "back": {
              "vi": "Bằng một nửa số đo cung bị chắn.",
              "en": "It is half the intercepted arc measure."
            }
          },
          {
            "id": "diameter",
            "front": {
              "vi": "Góc chắn nửa đường tròn bằng bao nhiêu?",
              "en": "What is the angle on a semicircle?"
            },
            "back": {
              "vi": "Bằng 90°.",
              "en": "It is 90°."
            }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
