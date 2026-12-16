/* [GPT] Đợt 7. Hình và câu hỏi tự soạn. */
(function (root) {
  'use strict';
  /* ---------- Added 12/12/2026 (idea only from Illustrative Mathematics K–5, Grade 5 (unit not checked), CC BY 4.0, https://im.kendallhunt.com/; words and pictures our own) ---------- */
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', BLUE = '#0369a1', ORANGE = '#c2410c';
  var L22 = { size: 22, weight: 700, fill: INK };
  function tick(x, y) { return '<line class="tick" x1="' + x + '" y1="' + (y - 9) + '" x2="' + x + '" y2="' + (y + 9) + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function line(x1, x2, y, color) { return '<line x1="' + x1 + '" y1="' + y + '" x2="' + x2 + '" y2="' + y + '" stroke="' + color + '" stroke-width="7" stroke-linecap="round"/>'; }
  function bracket(x1, x2, y) { return '<path d="M' + x1 + ',' + (y + 8) + ' V' + y + ' H' + x2 + ' V' + (y + 8) + '" fill="none" stroke="#64748b" stroke-width="3"/>'; }
  /* why, before check-speed: two 12 km double number lines, 18 px per km (x = 150..366); An 2 hours, Binh 3 hours */
  var X0 = 150, PX = 18, KM = 12;
  function hourLine(y, hours, color, name, nameEn) {
    var s = line(X0, X0 + KM * PX, y, color), step = KM * PX / hours;
    for (var h = 0; h <= hours; h++) {
      s += tick(X0 + h * step, y);
      s += h === 0 ? T(X0, y + 30, '0', '', L22) : T(X0 + h * step, y + 30, h + ' giờ', h + ' h', L22);
      if (h > 0) s += T(X0 + (h - 0.5) * step, y - 14, (KM / hours) + ' km', '', { size: 22, weight: 800, fill: color });
    }
    return s + T(8, y + 8, name, nameEn, { size: 22, weight: 800, fill: color, anchor: 'start' });
  }
  var picSameDistance = card(T(X0 + KM * PX / 2, 28, KM + ' km', '', { size: 22, weight: 800, fill: INK }) + bracket(X0, X0 + KM * PX, 38) +
    hourLine(88, 2, BLUE, 'An: 2 giờ', 'An: 2 h') + hourLine(192, 3, ORANGE, 'Bình: 3 giờ', 'Binh: 3 h'), 256);
  /* practice what-if after hours: 36 km bar in 2 equal hour parts (x = 60..340); one "? km/giờ" on the first hour */
  var picLessTime = card(T(200, 34, '36 km', '', { size: 24, weight: 800, fill: INK }) + bracket(60, 340, 44) +
    T(130, 84, '? km/giờ', '? km/h', { size: 22, weight: 800, fill: ORANGE }) +
    '<rect x="60" y="112" width="280" height="26" rx="6" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2"/>' +
    '<rect class="hour-part" x="60" y="112" width="140" height="26" rx="6" fill="#fed7aa" opacity="0.8"/>' +
    tick(60, 125) + tick(200, 125) + tick(340, 125) +
    T(60, 170, '0', '', L22) + T(200, 170, '1 giờ', '1 h', L22) + T(340, 170, '2 giờ', '2 h', L22), 220);
  /* apply after catch: two trips drawn to scale, 12 px per km from x = 115 (An 14 km, Binh 18 km); no speeds shown */
  var A0 = 115, APX = 12;
  var picCompare = card(
    line(A0, A0 + 14 * APX, 92, BLUE) + T(A0 + 14 * APX / 2, 52, '14 km · 2 giờ', '14 km · 2 h', { size: 22, weight: 800, fill: BLUE }) +
    T(20, 100, 'An', '', { size: 22, weight: 800, fill: BLUE, anchor: 'start' }) +
    line(A0, A0 + 18 * APX, 182, ORANGE) + T(A0 + 18 * APX / 2, 142, '18 km · 3 giờ', '18 km · 3 h', { size: 22, weight: 800, fill: ORANGE }) +
    T(20, 190, 'Bình', 'Binh', { size: 22, weight: 800, fill: ORANGE, anchor: 'start' }), 220);

  root.KL.registerLesson({
    "id": "m5-speed",
    "version": 6,
    "minutes": 25,
    "summary": {
      "vi": "Cùng đi một giờ, xe nào đi được xa hơn?",
      "en": "Which bike travels farther in one hour?"
    },
    "terms": [
      {
        "vi": "vận tốc",
        "en": "speed"
      },
      {
        "vi": "quãng đường",
        "en": "distance"
      },
      {
        "vi": "thời gian",
        "en": "time"
      }
    ],
    "videos": [
      {
        "kind": "video",
        "lang": "vi",
        "source": "Học trực tuyến OLM",
        "verified": "2026-12-16",
        "title": {
          "vi": "Thực hành đo và ước lượng vận tốc, quãng đường, thời gian",
          "en": "Measuring and estimating speed, distance, and time"
        },
        "url": "https://www.youtube.com/watch?v=vgUtSBQRzNE"
      },
      {
        "kind": "video",
        "lang": "vi",
        "source": "Học trực tuyến OLM",
        "verified": "2026-12-16",
        "title": {
          "vi": "Hiểu khái niệm và cách tính vận tốc chuyển động đều",
          "en": "Understanding speed and how to calculate it"
        },
        "url": "https://www.youtube.com/watch?v=Azuzbx-ZPDc"
      },
      {
        "kind": "video",
        "lang": "vi",
        "source": "Học trực tuyến OLM",
        "verified": "2026-12-16",
        "title": {
          "vi": "Tính quãng đường bằng cách nhân vận tốc với thời gian",
          "en": "Finding distance by multiplying speed and time"
        },
        "url": "https://www.youtube.com/watch?v=QwtwT79RqV0"
      },
      {
        "kind": "search",
        "lang": "en",
        "source": "YouTube",
        "title": {
          "vi": "Vận tốc, quãng đường, thời gian",
          "en": "Speed, distance and time"
        },
        "url": "https://www.youtube.com/results?search_query=Speed%2C%20distance%20and%20time"
      }
    ],
    "steps": {
      "hook": {
        "scenario": {
          "vi": "Hai bạn đạp xe một giờ trên đường làng.",
          "en": "Two friends cycle for one hour."
        },
        "prompt": {
          "vi": "Cùng đạp một giờ, xe nào đi xa hơn?",
          "en": "Both cycle for one hour. Which bike travels farther?"
        },
        "figure": {
          "alt": {
            "vi": "Cùng thời gian, xe nhanh đi xa hơn.",
            "en": "The faster bike travels farther in the same time."
          },
          "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"18\" fill=\"#f8fafc\"/><path d=\"M38 89 H362 M38 139 H362\" stroke=\"#94a3b8\" stroke-width=\"4\"/><circle cx=\"57\" cy=\"89\" r=\"8\" fill=\"#0369a1\"/><circle cx=\"92\" cy=\"89\" r=\"8\" fill=\"#0369a1\"/><circle cx=\"127\" cy=\"89\" r=\"8\" fill=\"#0369a1\"/><circle cx=\"162\" cy=\"89\" r=\"8\" fill=\"#0369a1\"/><circle cx=\"197\" cy=\"89\" r=\"8\" fill=\"#0369a1\"/><circle cx=\"232\" cy=\"89\" r=\"8\" fill=\"#0369a1\"/><circle cx=\"57\" cy=\"139\" r=\"8\" fill=\"#b45309\"/><circle cx=\"92\" cy=\"139\" r=\"8\" fill=\"#b45309\"/><circle cx=\"127\" cy=\"139\" r=\"8\" fill=\"#b45309\"/><circle cx=\"162\" cy=\"139\" r=\"8\" fill=\"#b45309\"/><text class=\"vi\" x=\"200\" y=\"191\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"24\" font-weight=\"700\">1 giờ</text><text class=\"en\" x=\"200\" y=\"212\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"16\" font-weight=\"700\">1 h</text></svg>"
        },
        "options": [
          {
            "text": {
              "vi": "Xe chạy nhanh hơn",
              "en": "The faster bike"
            }
          },
          {
            "text": {
              "vi": "Xe chạy chậm hơn",
              "en": "The slower bike"
            }
          },
          {
            "text": {
              "vi": "Hai xe đi bằng nhau",
              "en": "The two bikes tie"
            }
          }
        ],
        "answer": 0,
        "reveal": {
          "vi": "Trong cùng thời gian, vận tốc lớn hơn cho quãng đường dài hơn.",
          "en": "At the same travel time, greater speed gives more distance."
        }
      },
      "explore": {
        "intro": {
          "vi": "Con đổi số giờ rồi đổi hướng của hai xe. Nhìn khoảng cách sau mỗi giờ.",
          "en": "Change the time, then change the bikes’ directions. Watch the gap."
        },
        "widget": "m5-speed/travel-lab",
        "tasks": [
          {
            "id": "longer",
            "text": {
              "vi": "Cho xe đi hai giờ.",
              "en": "Let the bikes travel for two hours."
            },
            "auto": true
          },
          {
            "id": "follow",
            "text": {
              "vi": "Cho xe nhanh đuổi theo xe chậm.",
              "en": "Make the faster bike follow the slower one."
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
                  "vi": "Cùng thời gian, xe nhanh đi xa hơn.",
                  "en": "The faster bike travels farther in the same time."
                },
                "alt": {
                  "vi": "Cùng thời gian, xe nhanh đi xa hơn.",
                  "en": "The faster bike travels farther in the same time."
                },
                "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"18\" fill=\"#f8fafc\"/><path d=\"M38 89 H362 M38 139 H362\" stroke=\"#94a3b8\" stroke-width=\"4\"/><circle cx=\"57\" cy=\"89\" r=\"8\" fill=\"#0369a1\"/><circle cx=\"92\" cy=\"89\" r=\"8\" fill=\"#0369a1\"/><circle cx=\"127\" cy=\"89\" r=\"8\" fill=\"#0369a1\"/><circle cx=\"162\" cy=\"89\" r=\"8\" fill=\"#0369a1\"/><circle cx=\"197\" cy=\"89\" r=\"8\" fill=\"#0369a1\"/><circle cx=\"232\" cy=\"89\" r=\"8\" fill=\"#0369a1\"/><circle cx=\"57\" cy=\"139\" r=\"8\" fill=\"#b45309\"/><circle cx=\"92\" cy=\"139\" r=\"8\" fill=\"#b45309\"/><circle cx=\"127\" cy=\"139\" r=\"8\" fill=\"#b45309\"/><circle cx=\"162\" cy=\"139\" r=\"8\" fill=\"#b45309\"/><text class=\"vi\" x=\"200\" y=\"191\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"24\" font-weight=\"700\">1 giờ</text><text class=\"en\" x=\"200\" y=\"212\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"16\" font-weight=\"700\">1 h</text></svg>"
              },
              {
                "text": {
                  "vi": "Chia quãng đường cho thời gian.",
                  "en": "Divide distance by time."
                },
                "alt": {
                  "vi": "Chia quãng đường cho thời gian.",
                  "en": "Divide distance by time."
                },
                "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"18\" fill=\"#f8fafc\"/><rect x=\"72\" y=\"76\" width=\"256\" height=\"34\" rx=\"8\" fill=\"#dbeafe\"/><path d=\"M200 76 V110\" stroke=\"#0369a1\" stroke-width=\"3\"/><text x=\"136\" y=\"101\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"22\" font-weight=\"700\">12 km</text><text x=\"264\" y=\"101\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"22\" font-weight=\"700\">12 km</text><text x=\"200\" y=\"174\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"24\" font-weight=\"700\">24 : 2 = 12</text></svg>"
              },
              {
                "text": {
                  "vi": "Nhân vận tốc với thời gian.",
                  "en": "Multiply speed by time."
                },
                "alt": {
                  "vi": "Nhân vận tốc với thời gian.",
                  "en": "Multiply speed by time."
                },
                "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"18\" fill=\"#f8fafc\"/><rect x=\"72\" y=\"76\" width=\"256\" height=\"34\" rx=\"8\" fill=\"#dbeafe\"/><path d=\"M200 76 V110\" stroke=\"#0369a1\" stroke-width=\"3\"/><text x=\"136\" y=\"101\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"22\" font-weight=\"700\">12 km</text><text x=\"264\" y=\"101\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"22\" font-weight=\"700\">12 km</text><text x=\"200\" y=\"174\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"24\" font-weight=\"700\">12 × 2 = 24</text></svg>"
              },
              {
                "text": {
                  "vi": "Chia quãng đường cho vận tốc.",
                  "en": "Divide distance by speed."
                },
                "alt": {
                  "vi": "Chia quãng đường cho vận tốc.",
                  "en": "Divide distance by speed."
                },
                "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"18\" fill=\"#f8fafc\"/><rect x=\"72\" y=\"76\" width=\"256\" height=\"34\" rx=\"8\" fill=\"#dbeafe\"/><path d=\"M200 76 V110\" stroke=\"#0369a1\" stroke-width=\"3\"/><text x=\"136\" y=\"101\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"22\" font-weight=\"700\">12 km</text><text x=\"264\" y=\"101\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"22\" font-weight=\"700\">12 km</text><text x=\"200\" y=\"174\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"24\" font-weight=\"700\">24 : 12 = 2</text></svg>"
              }
            ]
          },
          {
            "type": "chain",
            "items": [
              {
                "text": {
                  "vi": "Đi về phía nhau, cộng hai vận tốc.",
                  "en": "Add the speeds when moving towards each other."
                },
                "alt": {
                  "vi": "Đi về phía nhau, cộng hai vận tốc.",
                  "en": "Add the speeds when moving towards each other."
                },
                "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"18\" fill=\"#f8fafc\"/><path d=\"M56 100 H344\" stroke=\"#94a3b8\" stroke-width=\"5\"/><path d=\"M85 100 H175 L161 89 M303 100 H243 L257 89\" fill=\"none\" stroke=\"#0369a1\" stroke-width=\"7\"/><text x=\"200\" y=\"165\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"24\" font-weight=\"700\">18 + 12 = 30</text></svg>"
              },
              {
                "text": {
                  "vi": "Xe nhanh đuổi theo xe chậm, lấy hiệu hai vận tốc.",
                  "en": "Subtract the speeds when the faster vehicle follows the slower one."
                },
                "alt": {
                  "vi": "Xe nhanh đuổi theo xe chậm, lấy hiệu hai vận tốc.",
                  "en": "Subtract the speeds when the faster vehicle follows the slower one."
                },
                "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"18\" fill=\"#f8fafc\"/><path d=\"M56 100 H344\" stroke=\"#94a3b8\" stroke-width=\"5\"/><path d=\"M70 100 H160 L146 89 M237 100 H297 L283 89\" fill=\"none\" stroke=\"#0369a1\" stroke-width=\"7\"/><text x=\"200\" y=\"165\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"24\" font-weight=\"700\">18 − 12 = 6</text></svg>"
              }
            ]
          },
          {
            "type": "callout",
            "kind": "myth",
            "text": {
              "vi": "Nếu giữ đều vận tốc, đi lâu gấp đôi thì quãng đường cũng gấp đôi.",
              "en": "At a steady speed, doubling the time doubles the distance."
            }
          },
          {
            "type": "callout",
            "kind": "myth",
            "text": {
              "vi": "Hai xe cùng chiều thì phải xem xe nào ở phía sau. Xe nhanh ở sau mới thu hẹp khoảng cách.",
              "en": "Check which bike is behind. The gap shrinks when the faster bike is behind."
            }
          },
          {
            "type": "callout",
            "kind": "model",
            "text": {
              "vi": "Mô hình cho xe đi đều trên đường thẳng. Xe thật có lúc nhanh, lúc chậm.",
              "en": "The bikes move at steady speeds on a straight road. Real bikes can change speed."
            }
          },
          /* Added 12/12/2026 (idea only from Illustrative Mathematics K–5, Grade 5 (unit not checked), CC BY 4.0; words and pictures our own) */
          {
            "type": "figure",
            "id": "m5-sp-chain-double-line",
            "svg": picSameDistance,
            "alt": {
              "vi": "Hai tia số cùng dài 12 km: An đi hết 2 giờ (mỗi giờ 6 km), Bình đi hết 3 giờ (mỗi giờ 4 km).",
              "en": "Two 12 km number lines: An takes 2 hours (6 km/h) and Binh takes 3 hours (4 km/h)."
            },
            "caption": {
              "vi": "Cùng đi 12 km, ai hết ít thời gian hơn thì nhanh hơn.",
              "en": "Over 12 km, taking less time means moving faster."
            }
          },
          {
            "type": "check",
            "question": {
              "id": "check-speed",
              "type": "mcq",
              "kind": "explain",
              "prompt": {
                "vi": "Vận tốc 12 km/giờ cho biết gì?",
                "en": "What does a speed of 12 km/h tell you?"
              },
              "explain": {
                "vi": "Mỗi giờ đi được 12 km nếu giữ đều vận tốc.",
                "en": "It covers 12 km each hour at that steady speed."
              },
              "options": [
                {
                  "text": {
                    "vi": "Đi 12 km trong một giờ",
                    "en": "It covers 12 km in one hour"
                  },
                  "feedback": {
                    "vi": "Mỗi giờ đi được 12 km nếu giữ đều vận tốc.",
                    "en": "It covers 12 km each hour at that steady speed."
                  },
                  "correct": true
                },
                {
                  "text": {
                    "vi": "Đi hết 12 giờ mỗi lượt",
                    "en": "It travels 12 hours each trip"
                  },
                  "feedback": {
                    "vi": "12 km là quãng đường trong một giờ.",
                    "en": "The 12 km is a distance covered in an hour."
                  }
                },
                {
                  "text": {
                    "vi": "Đi cả chuyến đúng 12 km",
                    "en": "The whole trip is exactly 12 km"
                  },
                  "feedback": {
                    "vi": "Cả chuyến dài bao nhiêu còn tuỳ số giờ đi.",
                    "en": "The whole distance depends on the travel time."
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
            "vi": "Cùng đi một giờ, xe nào đi được xa hơn?",
            "en": "Which bike travels farther in one hour?"
          },
          "svg": "<svg viewBox=\"0 0 400 320\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"320\" rx=\"18\" fill=\"#f8fafc\"/><rect x=\"114\" y=\"12\" width=\"172\" height=\"48\" rx=\"12\" fill=\"#ddd6fe\"/><text x=\"200\" y=\"45\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"26\" font-weight=\"700\">s = v × t</text><path d=\"M200 60 V72 H40 V300\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"2\"/><path d=\"M40 116 H52\" stroke=\"#64748b\" stroke-width=\"2\"/><rect x=\"52\" y=\"82\" width=\"340\" height=\"68\" rx=\"10\" fill=\"#fff\" stroke=\"#cbd5e1\"/><g transform=\"translate(32 70) scale(.5)\"><rect x=\"72\" y=\"76\" width=\"256\" height=\"34\" rx=\"8\" fill=\"#dbeafe\"/><path d=\"M200 76 V110\" stroke=\"#0369a1\" stroke-width=\"3\"/></g><text class=\"vi\" x=\"214\" y=\"113\" text-anchor=\"start\" fill=\"#1e293b\" font-size=\"24\" font-weight=\"700\">Quãng đường</text><text class=\"en\" x=\"214\" y=\"138\" text-anchor=\"start\" fill=\"#1e293b\" font-size=\"19\" font-weight=\"700\">Distance</text><path d=\"M40 194 H52\" stroke=\"#64748b\" stroke-width=\"2\"/><rect x=\"52\" y=\"160\" width=\"340\" height=\"68\" rx=\"10\" fill=\"#fff\" stroke=\"#cbd5e1\"/><g transform=\"translate(32 148) scale(.5)\"><path d=\"M56 100 H344\" stroke=\"#94a3b8\" stroke-width=\"5\"/><path d=\"M85 100 H175 L161 89 M303 100 H243 L257 89\" fill=\"none\" stroke=\"#0369a1\" stroke-width=\"7\"/></g><text class=\"vi\" x=\"214\" y=\"191\" text-anchor=\"start\" fill=\"#1e293b\" font-size=\"24\" font-weight=\"700\">Gặp nhau</text><text class=\"en\" x=\"214\" y=\"216\" text-anchor=\"start\" fill=\"#1e293b\" font-size=\"19\" font-weight=\"700\">Meeting</text><path d=\"M40 272 H52\" stroke=\"#64748b\" stroke-width=\"2\"/><rect x=\"52\" y=\"238\" width=\"340\" height=\"68\" rx=\"10\" fill=\"#fff\" stroke=\"#cbd5e1\"/><g transform=\"translate(32 226) scale(.5)\"><path d=\"M56 100 H344\" stroke=\"#94a3b8\" stroke-width=\"5\"/><path d=\"M70 100 H160 L146 89 M237 100 H297 L283 89\" fill=\"none\" stroke=\"#0369a1\" stroke-width=\"7\"/></g><text class=\"vi\" x=\"214\" y=\"269\" text-anchor=\"start\" fill=\"#1e293b\" font-size=\"24\" font-weight=\"700\">Đuổi kịp</text><text class=\"en\" x=\"214\" y=\"294\" text-anchor=\"start\" fill=\"#1e293b\" font-size=\"19\" font-weight=\"700\">Catching up</text></svg>"
        },
        "keyPoints": [
          {
            "text": {
              "vi": "Nhân vận tốc với thời gian.",
              "en": "Multiply speed by time."
            },
            "alt": {
              "vi": "Nhân vận tốc với thời gian.",
              "en": "Multiply speed by time."
            },
            "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"18\" fill=\"#f8fafc\"/><rect x=\"72\" y=\"76\" width=\"256\" height=\"34\" rx=\"8\" fill=\"#dbeafe\"/><path d=\"M200 76 V110\" stroke=\"#0369a1\" stroke-width=\"3\"/><text x=\"136\" y=\"101\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"22\" font-weight=\"700\">12 km</text><text x=\"264\" y=\"101\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"22\" font-weight=\"700\">12 km</text><text x=\"200\" y=\"174\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"24\" font-weight=\"700\">12 × 2 = 24</text></svg>"
          },
          {
            "text": {
              "vi": "Đi về phía nhau, cộng hai vận tốc.",
              "en": "Add the speeds when moving towards each other."
            },
            "alt": {
              "vi": "Đi về phía nhau, cộng hai vận tốc.",
              "en": "Add the speeds when moving towards each other."
            },
            "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"18\" fill=\"#f8fafc\"/><path d=\"M56 100 H344\" stroke=\"#94a3b8\" stroke-width=\"5\"/><path d=\"M85 100 H175 L161 89 M303 100 H243 L257 89\" fill=\"none\" stroke=\"#0369a1\" stroke-width=\"7\"/><text x=\"200\" y=\"165\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"24\" font-weight=\"700\">18 + 12 = 30</text></svg>"
          },
          {
            "text": {
              "vi": "Đuổi theo nhau thì lấy hiệu vận tốc.",
              "en": "Subtract the speeds when the faster vehicle follows the slower one."
            },
            "alt": {
              "vi": "Đuổi theo nhau thì lấy hiệu vận tốc.",
              "en": "Subtract the speeds when the faster vehicle follows the slower one."
            },
            "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"18\" fill=\"#f8fafc\"/><path d=\"M56 100 H344\" stroke=\"#94a3b8\" stroke-width=\"5\"/><path d=\"M70 100 H160 L146 89 M237 100 H297 L283 89\" fill=\"none\" stroke=\"#0369a1\" stroke-width=\"7\"/><text x=\"200\" y=\"165\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"24\" font-weight=\"700\">18 − 12 = 6</text></svg>"
          }
        ]
      ,
        "links": [{"lesson":"m3-km","note":{"vi":"Đơn vị quãng đường km và thời gian giờ, phút từ lớp 3 ghép lại thành đơn vị vận tốc km/giờ.","en":"Kilometres and hours/minutes from grade 3 combine into speed units like km/h."}},{"lesson":"p7-speed","note":{"vi":"Công thức v = s : t ở Toán 5 là nền tảng trực tiếp cho bài Tốc độ và đồ thị s–t ở Vật lí 7.","en":"The formula v = s ÷ t from Grade 5 maths leads straight into Grade 7 physics speed and s–t graphs."}}]
      },
      "practice": {
        "questions": [
          {
            "id": "double",
            "type": "mcq",
            "kind": "what-if",
            "prompt": {
              "vi": "Giữ vận tốc, đi lâu gấp đôi thì sao?",
              "en": "At the same speed, what if you travel twice as long?"
            },
            "explain": {
              "vi": "Mỗi giờ đi thêm một đoạn dài như nhau.",
              "en": "Each hour adds the same distance."
            },
            "options": [
              {
                "text": {
                  "vi": "Quãng đường gấp đôi",
                  "en": "Twice the distance"
                },
                "feedback": {
                  "vi": "Mỗi giờ đi thêm một đoạn dài như nhau.",
                  "en": "Each hour adds the same distance."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "Quãng đường giảm một nửa",
                  "en": "Half the distance"
                },
                "feedback": {
                  "vi": "Đi thêm giờ thì quãng đường tăng thêm.",
                  "en": "More time adds more distance."
                }
              },
              {
                "text": {
                  "vi": "Quãng đường giữ nguyên",
                  "en": "The same distance"
                },
                "feedback": {
                  "vi": "Vận tốc giữ nguyên, còn quãng đường tăng.",
                  "en": "Speed stays the same while distance increases."
                }
              }
            ]
          },
          {
            "id": "units",
            "type": "mcq",
            "kind": "find-error",
            "prompt": {
              "vi": "Một bạn đổi 12 km/giờ thành 12 m/phút. Bạn ấy sai ở đâu?",
              "en": "A friend rewrites 12 km/h as 12 m/min. What went wrong?"
            },
            "explain": {
              "vi": "12 km là 12 000 m. Chia cho 60 phút được 200 m/phút.",
              "en": "12 km is 12 000 m. Divide by 60 min to get 200 m/min."
            },
            "options": [
              {
                "text": {
                  "vi": "Phải đổi cả km lẫn giờ",
                  "en": "Convert both kilometres and hours"
                },
                "feedback": {
                  "vi": "12 km là 12 000 m. Chia cho 60 phút được 200 m/phút.",
                  "en": "12 km is 12 000 m. Divide by 60 min to get 200 m/min."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "Chỉ cần đổi đơn vị giờ",
                  "en": "Only change the unit of time"
                },
                "feedback": {
                  "vi": "Đổi sang m thì phải đổi cả quãng đường.",
                  "en": "Changing to metres also requires converting the distance."
                }
              },
              {
                "text": {
                  "vi": "Chỉ cần đổi đơn vị km",
                  "en": "Only change the unit of distance"
                },
                "feedback": {
                  "vi": "Mỗi phút là một phần sáu mươi giờ.",
                  "en": "Each minute is one sixtieth of an hour."
                }
              }
            ]
          },
          {
            "id": "time",
            "type": "mcq",
            "kind": "compute",
            "prompt": {
              "vi": "Xe đi 36 km với vận tốc 12 km/giờ mất bao lâu?",
              "en": "How long does it take to travel 36 km at 12 km/h?"
            },
            "explain": {
              "vi": "Lấy 36 chia 12, được 3 giờ.",
              "en": "Divide 36 by 12 to get 3 hours."
            },
            "options": [
              {
                "text": {
                  "vi": "3 giờ",
                  "en": "3 hours"
                },
                "feedback": {
                  "vi": "Lấy 36 chia 12, được 3 giờ.",
                  "en": "Divide 36 by 12 to get 3 hours."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "24 giờ",
                  "en": "24 hours"
                },
                "feedback": {
                  "vi": "Lấy quãng đường chia vận tốc.",
                  "en": "Divide distance by speed."
                }
              },
              {
                "text": {
                  "vi": "48 giờ",
                  "en": "48 hours"
                },
                "feedback": {
                  "vi": "Cộng vận tốc với quãng đường không ra thời gian.",
                  "en": "Adding speed and distance cannot give time."
                }
              }
            ]
          },
          {
            "id": "hours",
            "type": "mcq",
            "kind": "explain",
            "prompt": {
              "vi": "Khi dùng đơn vị km/giờ, thời gian cần tính theo gì?",
              "en": "What unit of time goes with km/h?"
            },
            "explain": {
              "vi": "Mỗi giờ ứng với số ki-lô-mét trong vận tốc.",
              "en": "The speed tells you the kilometres per hour."
            },
            "options": [
              {
                "text": {
                  "vi": "Theo giờ",
                  "en": "Hours"
                },
                "feedback": {
                  "vi": "Mỗi giờ ứng với số ki-lô-mét trong vận tốc.",
                  "en": "The speed tells you the kilometres per hour."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "Theo phút",
                  "en": "Minutes"
                },
                "feedback": {
                  "vi": "Nếu đề cho phút, con đổi sang giờ trước khi nhân.",
                  "en": "Convert minutes to hours before multiplying."
                }
              },
              {
                "text": {
                  "vi": "Theo giây",
                  "en": "Seconds"
                },
                "feedback": {
                  "vi": "Giây phải đổi sang giờ nếu vẫn dùng km/giờ.",
                  "en": "Convert seconds to hours when using kilometres per hour."
                }
              }
            ]
          },
          /* Added 12/12/2026 (idea only from Illustrative Mathematics K–5, Grade 5 (unit not checked), CC BY 4.0; words and pictures our own) */
          {
            "id": "m5-sp-whatif-less-time",
            "type": "mcq",
            "kind": "what-if",
            "figure": {
              "svg": picLessTime,
              "alt": {
                "vi": "Đoạn đường 36 km chia hai phần bằng nhau ứng với 2 giờ kèm dấu hỏi vận tốc.",
                "en": "A 36 km bar split into two equal hours with a question mark for speed."
              }
            },
            "prompt": {
              "vi": "Xe đi 36 km hết 3 giờ (12 km/giờ). Nếu chỉ đi hết 2 giờ, vận tốc mới là bao nhiêu?",
              "en": "A bike rides 36 km in 3 hours (12 km/h). If it takes only 2 hours, what is the new speed?"
            },
            "explain": {
              "vi": "Vận tốc mới bằng 36 : 2 = 18 km/giờ.",
              "en": "The new speed is 36 / 2 = 18 km/h."
            },
            "options": [
              {
                "text": { "vi": "18 km/giờ", "en": "18 km/h" },
                "feedback": {
                  "vi": "Đúng! Ta lấy quãng đường chia thời gian: 36 : 2 = 18 km/giờ.",
                  "en": "Right! Divide distance by time: 36 / 2 = 18 km/h."
                },
                "correct": true
              },
              {
                "text": { "vi": "72 km/giờ", "en": "72 km/h" },
                "feedback": {
                  "vi": "Con đang nhân 36 với 2. Muốn tìm vận tốc, lấy quãng đường chia thời gian.",
                  "en": "You multiplied 36 by 2. To find speed, divide distance by time."
                }
              },
              {
                "text": { "vi": "12 km/giờ", "en": "12 km/h" },
                "feedback": {
                  "vi": "Quãng đường vẫn 36 km mà đi ít giờ hơn, nên vận tốc phải lớn hơn 12 km/giờ.",
                  "en": "The distance is still 36 km in less time, so the speed must be greater than 12 km/h."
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
            "id": "meet",
            "type": "mcq",
            "kind": "connect",
            "figure": { "svg": "<svg viewBox=\"0 0 400 396\" role=\"img\" aria-label=\"Sơ đồ nối vận tốc v = s/t với hai xe đi ngược chiều gặp nhau\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"164\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Hai xe đi về phía nhau</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Two vehicles heading together</text></g><text x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"24\">18 km/h  →  ←  12 km/h</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"137\" font-size=\"22\">Mỗi giờ cả hai cùng rút ngắn</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"160\" font-size=\"18\">Both shorten the gap each hour</text></g><path d=\"M200,184 L200,212 M193,203 L200,212 L207,203\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"218\" width=\"372\" height=\"164\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"252\" font-size=\"22\">Tổng vận tốc mỗi giờ</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"275\" font-size=\"18\">Combined speed per hour</text></g><text x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"309\" font-size=\"24\">18 + 12 = 30 km/h</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"341\" font-size=\"22\">Khoảng cách giảm 30 km mỗi giờ</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"364\" font-size=\"18\">Gap shrinks by 30 km each hour</text></g></svg>", "alt": {"vi":"Hai xe đi ngược chiều tiến lại gần nhau nên mỗi giờ khoảng cách giữa chúng giảm đi đúng bằng tổng hai vận tốc.","en":"Moving toward each other, the distance between the two vehicles shrinks each hour by the sum of their speeds."} },
            "prompt": {
              "vi": "Hai xe chạy về phía nhau với 18 và 12 km/giờ. Mỗi giờ khoảng cách giảm bao nhiêu?",
              "en": "Two bikes ride towards each other at 18 and 12 km/h. How much closer do they get in one hour?"
            },
            "explain": {
              "vi": "Mỗi xe rút ngắn một đoạn của khoảng cách, nên con cộng 18 và 12.",
              "en": "Each bike covers part of the gap. Add 18 and 12."
            },
            "options": [
              {
                "text": {
                  "vi": "30 km",
                  "en": "30 km"
                },
                "feedback": {
                  "vi": "Mỗi xe rút ngắn một đoạn của khoảng cách, nên con cộng 18 và 12.",
                  "en": "Each bike covers part of the gap. Add 18 and 12."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "6 km",
                  "en": "6 km"
                },
                "feedback": {
                  "vi": "Cả hai đang tiến về nhau nên hai quãng đường cộng lại.",
                  "en": "Both ride towards each other, so add the distances."
                }
              },
              {
                "text": {
                  "vi": "18 km",
                  "en": "18 km"
                },
                "feedback": {
                  "vi": "Xe chậm cũng làm khoảng cách giảm 12 km.",
                  "en": "The slower bike closes the gap by 12 km too."
                }
              }
            ]
          },
          {
            "id": "catch",
            "type": "mcq",
            "kind": "real-world",
            "prompt": {
              "vi": "Xe 18 km/giờ đuổi theo xe 12 km/giờ. Mỗi giờ khoảng cách giảm bao nhiêu?",
              "en": "An 18 km/h bike follows a 12 km/h bike. How much does the gap shrink in one hour?"
            },
            "explain": {
              "vi": "Xe sau đi thêm 18 km, xe trước đi xa thêm 12 km. Hiệu là 6 km.",
              "en": "The rear bike covers 18 km and the front bike covers 12 km. The gap shrinks by 6 km."
            },
            "options": [
              {
                "text": {
                  "vi": "6 km",
                  "en": "6 km"
                },
                "feedback": {
                  "vi": "Xe sau đi thêm 18 km, xe trước đi xa thêm 12 km. Hiệu là 6 km.",
                  "en": "The rear bike covers 18 km and the front bike covers 12 km. The gap shrinks by 6 km."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "30 km",
                  "en": "30 km"
                },
                "feedback": {
                  "vi": "Cả hai đi cùng chiều. Xe trước vẫn đi xa thêm.",
                  "en": "Both ride the same way. The front bike keeps moving away."
                }
              },
              {
                "text": {
                  "vi": "18 km",
                  "en": "18 km"
                },
                "feedback": {
                  "vi": "Xe trước cũng chạy tiếp nên con phải trừ quãng đường xe trước đi.",
                  "en": "The front bike moves too, so subtract its distance."
                }
              }
            ]
          },
          /* Added 12/12/2026 (idea only from Illustrative Mathematics K–5, Grade 5 (unit not checked), CC BY 4.0; words and pictures our own) */
          {
            "id": "m5-sp-apply-compare",
            "type": "mcq",
            "kind": "real-world",
            "figure": {
              "svg": picCompare,
              "alt": {
                "vi": "Hai đoạn đường theo tỉ lệ: An đạp 14 km hết 2 giờ và Bình đạp 18 km hết 3 giờ, chưa ghi vận tốc.",
                "en": "Two scaled bars showing An cycling 14 km in 2 hours and Binh cycling 18 km in 3 hours, without speeds shown."
              }
            },
            "prompt": {
              "vi": "An đạp 14 km hết 2 giờ. Bình đạp 18 km hết 3 giờ. Ai đi nhanh hơn?",
              "en": "An cycles 14 km in 2 hours. Binh cycles 18 km in 3 hours. Who is faster?"
            },
            "explain": {
              "vi": "An đi 14 : 2 = 7 km/giờ, Bình đi 18 : 3 = 6 km/giờ. Vì 7 > 6 nên An đi nhanh hơn.",
              "en": "An rides at 14 / 2 = 7 km/h and Binh at 18 / 3 = 6 km/h. Since 7 > 6, An is faster."
            },
            "options": [
              {
                "text": { "vi": "An", "en": "An" },
                "feedback": {
                  "vi": "Đúng! An đi 14 : 2 = 7 km/giờ, Bình đi 18 : 3 = 6 km/giờ, nên An đi nhanh hơn.",
                  "en": "Right! An rides 14 / 2 = 7 km/h and Binh rides 18 / 3 = 6 km/h, so An is faster."
                },
                "correct": true
              },
              {
                "text": { "vi": "Bình, vì đi được xa hơn", "en": "Binh, because he rides farther" },
                "feedback": {
                  "vi": "Bình đi xa hơn nhưng mất tới 3 giờ (6 km/giờ), còn An đi 7 km/giờ nên An nhanh hơn.",
                  "en": "Binh rides farther but takes 3 hours (6 km/h), while An rides at 7 km/h, so An is faster."
                }
              },
              {
                "text": { "vi": "Nhanh như nhau", "en": "Equally fast" },
                "feedback": {
                  "vi": "Muốn so nhanh chậm khi khác cả quãng đường lẫn thời gian, ta tính vận tốc từng bạn: 7 km/giờ khác 6 km/giờ.",
                  "en": "When both distance and time differ, find each speed first: 7 km/h is not equal to 6 km/h."
                }
              }
            ]
          }
        ]
      },
      "review": {
        "cards": [
          {
            "id": "speed",
            "front": {
              "vi": "Tìm vận tốc thế nào?",
              "en": "How do you find speed?"
            },
            "back": {
              "vi": "Lấy quãng đường chia thời gian.",
              "en": "Divide distance by time."
            }
          },
          {
            "id": "dist",
            "front": {
              "vi": "Tìm quãng đường thế nào?",
              "en": "How do you find distance?"
            },
            "back": {
              "vi": "Lấy vận tốc nhân thời gian.",
              "en": "Multiply speed by time."
            }
          },
          {
            "id": "time",
            "front": {
              "vi": "Tìm thời gian thế nào?",
              "en": "How do you find time?"
            },
            "back": {
              "vi": "Lấy quãng đường chia vận tốc.",
              "en": "Divide distance by speed."
            }
          },
          {
            "id": "meet",
            "front": {
              "vi": "Hai xe tiến về nhau thì làm gì?",
              "en": "What if two bikes approach each other?"
            },
            "back": {
              "vi": "Cộng hai vận tốc để tìm xem mỗi giờ hai xe gần nhau thêm bao nhiêu.",
              "en": "Add the speeds to find how much the gap shrinks each hour."
            }
          },
          {
            "id": "follow",
            "front": {
              "vi": "Xe nhanh đuổi xe chậm thì sao?",
              "en": "What if a faster bike follows a slower one?"
            },
            "back": {
              "vi": "Lấy hiệu hai vận tốc để biết hai xe gần nhau nhanh đến mức nào.",
              "en": "Subtract the speeds to find how quickly the gap shrinks."
            }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
