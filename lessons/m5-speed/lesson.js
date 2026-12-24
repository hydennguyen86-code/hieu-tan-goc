/* [GPT] Đợt 7. Hình và câu hỏi tự soạn. */
(function (root) {
  'use strict';
  /* ---------- Added 12/12/2026 (idea only from Illustrative Mathematics K–5, Grade 5 (unit not checked), CC BY 4.0, https://im.kendallhunt.com/; words and pictures our own) ---------- */
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', BLUE = '#0369a1', ORANGE = '#c2410c', GREEN = '#15803d';
  var L23 = { size: 23, weight: 700, fill: INK };
  function tick(x, y) { return '<line class="tick" x1="' + x + '" y1="' + (y - 9) + '" x2="' + x + '" y2="' + (y + 9) + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function line(x1, x2, y, color) { return '<line x1="' + x1 + '" y1="' + y + '" x2="' + x2 + '" y2="' + y + '" stroke="' + color + '" stroke-width="7" stroke-linecap="round"/>'; }
  function bracket(x1, x2, y) { return '<path d="M' + x1 + ',' + (y + 8) + ' V' + y + ' H' + x2 + ' V' + (y + 8) + '" fill="none" stroke="#64748b" stroke-width="3"/>'; }
  function miniBike(x, y, color, dir) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + dir + ' 1)">' +
      '<circle cx="-10" cy="0" r="6" fill="none" stroke="' + color + '" stroke-width="2.5"/>' +
      '<circle cx="10" cy="0" r="6" fill="none" stroke="' + color + '" stroke-width="2.5"/>' +
      '<path d="M-10 0 L-2 -9 L8 -9 L10 0 M-2 -9 L2 0 L-10 0 M-4 -12 H1 M6 -13 H11 L8 -9" fill="none" stroke="' + color + '" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>' +
      '</g>';
  }

  /* Hook: Blue bike 5 km in 30 min (half hour) vs Orange bike 8 km in 1 hour (27 px per km, no answer shown) */
  var picHook = card(
    T(200, 28, 'Ai đi xa hơn trong 1 giờ?', 'Who goes farther in 1 hour?', { size: 23, weight: 800, fill: INK }) +
    line(104, 104 + 5 * 27, 88, BLUE) + miniBike(104 + 5 * 27, 72, BLUE, 1) +
    T(14, 94, 'Xanh', 'Blue', { size: 23, weight: 800, fill: BLUE, anchor: 'start' }) +
    T(200, 120, '5 km (30 phút)', '5 km (30 min)', { size: 23, weight: 700, fill: BLUE }) +
    line(104, 104 + 8 * 27, 184, ORANGE) + miniBike(104 + 8 * 27, 168, ORANGE, 1) +
    T(14, 190, 'Cam', 'Orange', { size: 23, weight: 800, fill: ORANGE, anchor: 'start' }) +
    T(200, 216, '8 km (1 giờ)', '8 km (1 hour)', { size: 23, weight: 700, fill: ORANGE }),
    260
  );

  /* Chain 1 figures: 20 km in 2 hours -> 10 km/h (disjoint from 12 km/h, 3 h, 18 km/h, 30 km, 6 km) */
  var picC1Compare = card(
    T(200, 28, 'Cùng 1 giờ: nhanh đi xa hơn', 'Same 1 h: faster goes farther', { size: 23, weight: 800, fill: INK }) +
    line(46, 326, 96, BLUE) + miniBike(326, 80, BLUE, 1) +
    line(46, 214, 160, ORANGE) + miniBike(214, 144, ORANGE, 1) +
    T(200, 200, 'Cùng thời gian 1 giờ', 'Same time: 1 hour', { size: 23, weight: 700, fill: INK }),
    232
  );
  /** Two equal hours of 10 km each, the rule in words, then the numbers. */
  function twoHours(vi, en, numVi, numEn) {
    function hour(x) { return '<rect class="hour-10km" x="' + x + '" y="24" width="128" height="44" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>' +
      '<text x="' + (x + 64) + '" y="54" text-anchor="middle" fill="' + INK + '" font-size="23" font-weight="800">10 km</text>' + T(x + 64, 94, '1 giờ', '1 hour', { size: 23, weight: 700, fill: '#475569' }); }
    return card(hour(72) + hour(200) + T(200, 154, vi, en, { size: 23, weight: 800, fill: BLUE }) + T(200, 210, numVi, numEn, { size: 23, weight: 800, fill: INK }), 250);
  }
  var picC1Speed = twoHours('Quãng đường : thời gian', 'Distance ÷ time', '20 : 2 = 10 km/giờ', '20 ÷ 2 = 10 km/h');
  var picC1Dist = twoHours('Vận tốc × thời gian', 'Speed × time', '10 × 2 = 20 km', '10 km/h × 2 h = 20 km');
  var picC1Time = twoHours('Quãng đường : vận tốc', 'Distance ÷ speed', '20 : 10 = 2 giờ', '20 ÷ 10 = 2 hours');

  /** Two bikes at their starting places on one road; each arrow under the road is the way ridden in 1 hour. One scale (px per km) for the whole picture.
   *  o: { x1, x2: starting places, d2: way of the orange bike (1 or -1), px, v1, v2, gap: text of the starting distance, end: [vi, en] } */
  function road(title, titleEn, o) {
    var up = o.gap ? 0 : 26;   // no starting distance written: less empty space under the title
    function way(x, d, v, color, cls) { var e = x + d * v * o.px;
      return '<path class="' + cls + '" d="M' + x + ',' + (150 - up) + ' H' + e + '" fill="none" stroke="' + color + '" stroke-width="5"/><path d="M' + (e - d * 11) + ',' + (142 - up) + ' L' + e + ',' + (150 - up) + ' L' + (e - d * 11) + ',' + (158 - up) + '" fill="none" stroke="' + color + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'; }
    return card(T(200, 30, title, titleEn, { size: 23, weight: 800, fill: INK }) +
      (o.gap ? bracket(o.x1, o.x2, 94) + '<text x="200" y="84" text-anchor="middle" fill="' + INK + '" font-size="23" font-weight="800">' + o.gap + '</text>' : '') +
      '<path d="M16,' + (132 - up) + ' H384" fill="none" stroke="#94a3b8" stroke-width="5"/>' + miniBike(o.x1, 122 - up, BLUE, 1) + miniBike(o.x2, 122 - up, ORANGE, o.d2) +
      way(o.x1, 1, o.v1, BLUE, 'way-blue') + way(o.x2, o.d2, o.v2, ORANGE, 'way-orange') +
      T(o.t1, 186 - up, o.v1 + ' km/giờ', o.v1 + ' km/h', { size: 23, weight: 800, fill: BLUE }) + T(o.t2, 186 - up, o.v2 + ' km/giờ', o.v2 + ' km/h', { size: 23, weight: 800, fill: ORANGE }) +
      T(200, 242 - up, o.end[0], o.end[1], { size: 23, weight: 800, fill: GREEN }), 284 - up);
  }
  /* Chain 2: 15 and 10 km/h, 8 px per km. The questions use other speeds. */
  var picC2Meet = road('Đi về phía nhau, cùng lúc', 'Towards each other, same time', { x1: 40, x2: 360, d2: -1, px: 8, v1: 15, v2: 10, t1: 100, t2: 300, end: ['Mỗi giờ gần thêm 25 km', '25 km closer each hour'] });
  var picC2Catch = road('Cùng chiều, cùng lúc', 'Same way, same time', { x1: 40, x2: 240, d2: 1, px: 8, v1: 15, v2: 10, t1: 100, t2: 300, end: ['Mỗi giờ gần thêm 5 km', '5 km closer each hour'] });

  /* why, before check-speed: two 10 km double number lines, 21 px per km (x = 150..360); An 1 hour (10 km/h), Binh 2 hours (5 km/h) */
  var X0 = 150, PX = 21, KM = 10;
  function hourLine(y, hours, color, name, nameEn) {
    var s = line(X0, X0 + KM * PX, y, color), step = KM * PX / hours;
    for (var h = 0; h <= hours; h++) {
      s += tick(X0 + h * step, y);
      s += h === 0 ? T(X0, y + 30, '0', '', L23) : T(X0 + h * step, y + 30, h + ' giờ', h + ' h', L23);
      if (h > 0) s += T(X0 + (h - 0.5) * step, y - 14, (KM / hours) + ' km', '', { size: 23, weight: 800, fill: color });
    }
    return s + T(8, y + 8, name, nameEn, { size: 23, weight: 800, fill: color, anchor: 'start' });
  }
  var picSameDistance = card(T(X0 + KM * PX / 2, 28, KM + ' km', '', { size: 23, weight: 800, fill: INK }) + bracket(X0, X0 + KM * PX, 38) +
    hourLine(88, 1, BLUE, 'An: 1 giờ', 'An: 1 h') + hourLine(192, 2, ORANGE, 'Bình: 2 giờ', 'Binh: 2 h'), 260);

  /* practice what-if after hours: 36 km bar in 2 equal hour parts (x = 60..340); one "? km/giờ" on the first hour */
  var picLessTime = card(T(200, 34, '36 km', '', { size: 24, weight: 800, fill: INK }) + bracket(60, 340, 44) +
    T(130, 84, '? km/giờ', '? km/h', { size: 23, weight: 800, fill: ORANGE }) +
    '<rect x="60" y="112" width="280" height="26" rx="6" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2"/>' +
    '<rect class="hour-part" x="60" y="112" width="140" height="26" rx="6" fill="#fed7aa" opacity="0.8"/>' +
    tick(60, 125) + tick(200, 125) + tick(340, 125) +
    T(60, 170, '0', '', L23) + T(200, 170, '1 giờ', '1 h', L23) + T(340, 170, '2 giờ', '2 h', L23), 228);

  /* apply meet: 50 km between the starting places, 18 and 12 km/h, all at 6 px per km; no result printed */
  var picMeetQ = road('Đi về phía nhau, cùng lúc', 'Towards each other, same time', { x1: 50, x2: 350, d2: -1, px: 6, v1: 18, v2: 12, t1: 104, t2: 314, gap: '50 km', end: ['Sau 1 giờ gần thêm ? km', 'After 1 h: ? km closer'] });

  /* apply after catch: two trips drawn to scale, 12 px per km from x = 115 (An 14 km, Binh 18 km); no speeds shown */
  var A0 = 115, APX = 12;
  var picCompare = card(
    line(A0, A0 + 14 * APX, 92, BLUE) + T(A0 + 14 * APX / 2, 52, '14 km · 2 giờ', '14 km · 2 h', { size: 23, weight: 800, fill: BLUE }) +
    T(20, 100, 'An', '', { size: 23, weight: 800, fill: BLUE, anchor: 'start' }) +
    line(A0, A0 + 18 * APX, 182, ORANGE) + T(A0 + 18 * APX / 2, 142, '18 km · 3 giờ', '18 km · 3 h', { size: 23, weight: 800, fill: ORANGE }) +
    T(20, 190, 'Bình', 'Binh', { size: 23, weight: 800, fill: ORANGE, anchor: 'start' }), 228);

  /* Summary figure: the rule in words, then when to add and when to subtract two speeds */
  function rule(y, dir, a, b, color) {
    return '<rect x="20" y="' + y + '" width="360" height="116" rx="14" fill="#fff" stroke="#94a3b8" stroke-width="2"/>' + miniBike(50, y + 66, BLUE, 1) + miniBike(98, y + 66, ORANGE, dir) +
      T(250, y + 30, a[0], a[1], { size: 23, weight: 800, fill: INK }) + T(250, y + 82, b[0], b[1], { size: 23, weight: 800, fill: color });
  }
  var figSummary = '<svg viewBox="0 0 400 394" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="394" rx="18" fill="#f8fafc"/>' +
    '<rect x="20" y="12" width="360" height="118" rx="14" fill="#ede9fe" stroke="#6d28d9" stroke-width="2.5"/>' +
    T(200, 42, 'Quãng đường', 'Distance', { size: 23, weight: 800, fill: '#4c1d95' }) + T(200, 95, '= vận tốc × thời gian', '= speed × time', { size: 23, weight: 800, fill: '#4c1d95' }) +
    rule(140, -1, ['Đi về phía nhau:', 'Towards each other:'], ['cộng hai vận tốc', 'add the speeds'], BLUE) +
    rule(266, 1, ['Xe nhanh ở sau:', 'Faster one behind:'], ['lấy hiệu vận tốc', 'subtract speeds'], ORANGE) + '</svg>';

  root.KL.registerLesson({
    "id": "m5-speed",
    "version": 7,
    "minutes": 25,
    "summary": {
      "vi": "Cùng đi một giờ, xe nào đi được xa hơn?",
      "en": "Which bike travels farther in one hour?"
    },
    "terms": [
      { "vi": "vận tốc", "en": "speed" },
      { "vi": "quãng đường", "en": "distance" },
      { "vi": "thời gian", "en": "time" }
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
          "vi": "Giả sử hai bạn đội mũ bảo hiểm, đạp xe cùng người lớn ở đường công viên: xe xanh đi 5 km trong 30 phút (nửa giờ), xe cam đi 8 km trong 1 giờ.",
          "en": "Suppose two friends wear helmets and cycle with an adult in a park: the blue bike covers 5 km in 30 minutes (half an hour), and the orange bike covers 8 km in 1 hour."
        },
        "prompt": {
          "vi": "Nếu cả hai đi đều, trong 1 giờ xe nào đi được xa hơn?",
          "en": "If both ride steadily, which bike goes farther in 1 hour?"
        },
        "figure": {
          "alt": {
            "vi": "Hai xe đạp trên đường: xe xanh đi 5 km trong 30 phút, xe cam đi 8 km trong 1 giờ.",
            "en": "Two bikes on tracks: blue bike covers 5 km in 30 min, orange bike covers 8 km in 1 hour."
          },
          "svg": picHook
        },
        "options": [
          { "text": { "vi": "Xe xanh đi được xa hơn trong 1 giờ", "en": "The blue bike goes farther in 1 hour" } },
          { "text": { "vi": "Xe cam đi được xa hơn trong 1 giờ", "en": "The orange bike goes farther in 1 hour" } },
          { "text": { "vi": "Hai xe đi được quãng đường như nhau", "en": "Both bikes cover the same distance" } }
        ],
        "answer": 0,
        "reveal": {
          "vi": "Xe xanh đi xa hơn! 30 phút là nửa giờ, nên trong 1 giờ xe xanh đi được 5 × 2 = 10 km, nhiều hơn 8 km của xe cam.",
          "en": "The blue bike goes farther! 30 minutes is half an hour, so in 1 hour the blue bike covers 5 × 2 = 10 km, beating the orange bike’s 8 km."
        }
      },
      "explore": {
        "intro": {
          "vi": "Hai xe xuất phát cùng lúc từ hai nơi trên một đường thẳng. Con chọn số giờ, hướng đi rồi đoán khoảng cách giữa hai xe.",
          "en": "The two bikes set off at the same time from two places on a straight road. Choose the hours and the direction, then guess how far apart they are."
        },
        "widget": "m5-speed/travel-lab",
        "tasks": [
          {
            "id": "longer",
            "text": {
              "vi": "Cho hai xe đi **về phía nhau** trong **2 giờ**. Con đoán đúng khoảng cách ngay lần đầu; đoán sai thì thử khoảng cách khác.",
              "en": "Let the bikes ride **towards each other** for **2 h**. Guess the distance right the first time; if not, try another distance."
            },
            "auto": true
          },
          {
            "id": "follow",
            "text": {
              "vi": "Đổi sang **Đuổi theo**, chọn 1 hoặc 2 giờ. Con đoán đúng khoảng cách ngay lần đầu; đoán sai thì thử khoảng cách khác.",
              "en": "Switch to **Following** and choose 1 h or 2 h. Guess the distance right the first time; if not, try another distance."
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
                  "vi": "Cùng thời gian, xe có vận tốc lớn đi xa hơn.",
                  "en": "In the same time, greater speed covers more distance."
                },
                "alt": {
                  "vi": "Hai xe đạp cùng đi 1 giờ, xe nhanh đi được đoạn đường dài hơn.",
                  "en": "Two bikes cycling 1 hour; the faster bike travels farther."
                },
                "svg": picC1Compare
              },
              {
                "text": {
                  "vi": "Vận tốc bằng quãng đường chia thời gian (v = s : t).",
                  "en": "Speed equals distance divided by time (v = s ÷ t)."
                },
                "alt": {
                  "vi": "Đoạn đường 20 km chia 2 giờ ra vận tốc 10 km/giờ.",
                  "en": "20 km split over 2 hours gives a speed of 10 km/h."
                },
                "svg": picC1Speed
              },
              {
                "text": {
                  "vi": "Quãng đường bằng vận tốc nhân thời gian (s = v × t).",
                  "en": "Distance equals speed times time (s = v × t)."
                },
                "alt": {
                  "vi": "Mỗi giờ 10 km nhân 2 giờ ra quãng đường 20 km.",
                  "en": "10 km per hour times 2 hours gives 20 km."
                },
                "svg": picC1Dist
              },
              {
                "text": {
                  "vi": "Thời gian bằng quãng đường chia vận tốc (t = s : v).",
                  "en": "Time equals distance divided by speed (t = s ÷ v)."
                },
                "alt": {
                  "vi": "20 km chia vận tốc 10 km/giờ ra thời gian 2 giờ.",
                  "en": "20 km divided by 10 km/h gives 2 hours."
                },
                "svg": picC1Time
              }
            ]
          },
          {
            "type": "chain",
            "items": [
              {
                "text": {
                  "vi": "Từ hai nơi đi về phía nhau, cùng lúc, đều: cộng hai vận tốc.",
                  "en": "From two places towards each other, same start time, steady: add the speeds."
                },
                "alt": {
                  "vi": "Hai xe 15 và 10 km/giờ ở hai nơi, đi về phía nhau; mỗi giờ gần thêm 25 km.",
                  "en": "Bikes at 15 and 10 km/h start from two places and ride towards each other; 25 km closer each hour."
                },
                "svg": picC2Meet
              },
              {
                "text": {
                  "vi": "Xe nhanh ở phía sau, cùng chiều, cùng lúc, đều: lấy hiệu vận tốc.",
                  "en": "Faster bike behind, same way, same start time, steady: subtract the speeds."
                },
                "alt": {
                  "vi": "Xe 15 km/giờ ở phía sau, xe 10 km/giờ ở phía trước, đi cùng chiều; mỗi giờ gần thêm 5 km.",
                  "en": "The 15 km/h bike is behind the 10 km/h bike, going the same way; 5 km closer each hour."
                },
                "svg": picC2Catch
              }
            ]
          },
          {
            "type": "callout",
            "kind": "tip",
            "text": {
              "vi": "Nếu giữ đều vận tốc, đi lâu gấp đôi thì quãng đường cũng gấp đôi.",
              "en": "At a steady speed, doubling the time doubles the distance."
            }
          },
          {
            "type": "callout",
            "kind": "warning",
            "text": {
              "vi": "Chỉ cộng hay trừ hai vận tốc khi hai xe xuất phát cùng lúc từ hai nơi, trên một đường thẳng, đi đều. Cùng chiều thì xe nhanh phải ở phía sau.",
              "en": "Add or subtract two speeds only when both bikes set off at the same time from two places, on one straight road, at steady speeds. Going the same way, the faster bike must be behind."
            }
          },
          {
            "type": "callout",
            "kind": "model",
            "text": {
              "vi": "Bài toán giả sử xe đi đều. Ngoài đời, con đi xe đạp cùng người lớn, đội mũ bảo hiểm và đi tốc độ an toàn, không phóng nhanh.",
              "en": "Problems assume steady speeds. In real life, cycle with an adult, wear a helmet, and ride at a safe pace — never speed."
            }
          },
          /* Added 12/12/2026 (idea only from Illustrative Mathematics K–5, Grade 5 (unit not checked), CC BY 4.0; words and pictures our own) */
          {
            "type": "figure",
            "id": "m5-sp-chain-double-line",
            "svg": picSameDistance,
            "alt": {
              "vi": "Hai tia số cùng dài 10 km: An đi hết 1 giờ (10 km/giờ), Bình đi hết 2 giờ (mỗi giờ 5 km).",
              "en": "Two 10 km number lines: An takes 1 hour (10 km/h) and Binh takes 2 hours (5 km/h)."
            },
            "caption": {
              "vi": "Cùng đi 10 km, ai hết ít thời gian hơn thì nhanh hơn.",
              "en": "Over 10 km, taking less time means moving faster."
            }
          },
          {
            "type": "check",
            "question": {
              "id": "check-speed",
              "type": "mcq",
              "kind": "explain",
              "prompt": {
                "vi": "Giả sử xe đạp đi đều 16 km/giờ. Nam bảo “chuyến đi dài đúng 16 km”. Nhận xét nào đúng?",
                "en": "Suppose a bike rides steadily at 16 km/h. Nam says “the whole trip is 16 km”. Which view is right?"
              },
              "explain": {
                "vi": "16 km/giờ chỉ cho biết mỗi giờ đi được 16 km; cả chuyến dài bao nhiêu còn tuỳ thời gian đi.",
                "en": "16 km/h only tells you it covers 16 km per hour; total distance depends on how long it rides."
              },
              "options": [
                {
                  "text": {
                    "vi": "Chưa chắc: 16 km là quãng đường đi trong 1 giờ",
                    "en": "Not sure: 16 km is the distance in 1 hour"
                  },
                  "feedback": {
                    "vi": "Đúng rồi! 16 km/giờ nghĩa là mỗi giờ đi 16 km; nếu đi 2 giờ sẽ dài 32 km.",
                    "en": "Yes! 16 km/h means 16 km each hour; a 2-hour ride would cover 32 km."
                  },
                  "correct": true
                },
                {
                  "text": {
                    "vi": "Đúng rồi: 16 km/giờ cho biết tổng quãng đường",
                    "en": "Correct: 16 km/h tells the total distance"
                  },
                  "feedback": {
                    "vi": "Nếu xe đi 2 giờ thì cả chuyến còn dài đúng 16 km nữa không?",
                    "en": "If the bike rides for 2 hours, is the whole trip still exactly 16 km?"
                  }
                },
                {
                  "text": {
                    "vi": "Chưa chắc: 16 là số giờ cần để đi hết chuyến",
                    "en": "Not sure: 16 is the hours needed to finish"
                  },
                  "feedback": {
                    "vi": "Số 16 đi với ki-lô-mét, không phải với giờ. Con đọc lại đơn vị km/giờ.",
                    "en": "The 16 goes with kilometres, not with hours. Read the unit km/h again."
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
            "vi": "Quãng đường bằng vận tốc nhân thời gian; hai xe đi về phía nhau thì cộng hai vận tốc; xe nhanh ở sau thì lấy hiệu vận tốc.",
            "en": "Distance equals speed times time; bikes riding towards each other: add the speeds; faster bike behind: subtract the speeds."
          },
          "svg": figSummary
        },
        "keyPoints": [
          {
            "text": {
              "vi": "Quãng đường = vận tốc × thời gian.",
              "en": "Distance = speed × time."
            },
            "alt": {
              "vi": "Quãng đường bằng vận tốc nhân thời gian: 10 nhân 2 bằng 20 km.",
              "en": "Distance equals speed times time: 10 times 2 equals 20 km."
            },
            "svg": picC1Dist
          },
          {
            "text": {
              "vi": "Đi về phía nhau: cộng hai vận tốc.",
              "en": "Towards each other: add the speeds."
            },
            "alt": {
              "vi": "Hai xe 15 và 10 km/giờ đi về phía nhau: mỗi giờ gần thêm 25 km.",
              "en": "Two bikes at 15 and 10 km/h heading towards each other: 25 km closer each hour."
            },
            "svg": picC2Meet
          },
          {
            "text": {
              "vi": "Xe nhanh ở sau: lấy hiệu vận tốc.",
              "en": "Faster bike behind: subtract speeds."
            },
            "alt": {
              "vi": "Xe 15 km/giờ đuổi theo xe 10 km/giờ ở phía trước: mỗi giờ gần thêm 5 km.",
              "en": "A 15 km/h bike follows a 10 km/h bike ahead of it: 5 km closer each hour."
            },
            "svg": picC2Catch
          }
        ],
        "links": [
          {
            "lesson": "m3-km",
            "note": {
              "vi": "Đơn vị quãng đường km và thời gian giờ, phút từ lớp 3 ghép lại thành đơn vị vận tốc km/giờ.",
              "en": "Kilometres and hours/minutes from grade 3 combine into speed units like km/h."
            }
          },
          {
            "lesson": "p7-speed",
            "note": {
              "vi": "Công thức vận tốc bằng quãng đường chia thời gian ở Toán 5 là nền tảng trực tiếp cho bài Tốc độ ở lớp 7.",
              "en": "Speed = distance ÷ time from Grade 5 maths leads straight into Grade 7 physics speed and graphs."
            }
          }
        ]
      },
      "practice": {
        "questions": [
          {
            "id": "double",
            "type": "mcq",
            "kind": "what-if",
            "prompt": {
              "vi": "Trên cùng một quãng đường, nếu xe đi đều với vận tốc gấp đôi thì thời gian đi thay đổi thế nào?",
              "en": "Over the same distance, if a steady bike goes at double the speed, how does the travel time change?"
            },
            "explain": {
              "vi": "Ví dụ 40 km: với 10 km/giờ hết 4 giờ, với 20 km/giờ hết 2 giờ. Vận tốc gấp đôi thì thời gian còn một nửa.",
              "en": "For 40 km: 4 hours at 10 km/h, 2 hours at 20 km/h. Double the speed, half the time."
            },
            "options": [
              {
                "text": {
                  "vi": "Thời gian còn một nửa",
                  "en": "The time is cut in half"
                },
                "feedback": {
                  "vi": "Đúng rồi. Mỗi giờ đi được gấp đôi nên chỉ cần nửa thời gian.",
                  "en": "Right. Each hour covers twice as much, so half the time is enough."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "Thời gian tăng gấp đôi",
                  "en": "The time is doubled"
                },
                "feedback": {
                  "vi": "Đi nhanh hơn mà lại lâu hơn sao? Con thử tính 40 km với 10 km/giờ, rồi với 20 km/giờ.",
                  "en": "Faster but taking longer? Try 40 km at 10 km/h, then at 20 km/h."
                }
              },
              {
                "text": {
                  "vi": "Thời gian vẫn như cũ",
                  "en": "The time stays the same"
                },
                "feedback": {
                  "vi": "Quãng đường như cũ, nhưng mỗi giờ xe đi được nhiều hơn.",
                  "en": "The distance is the same, but the bike covers more each hour."
                }
              }
            ]
          },
          {
            "id": "units",
            "type": "mcq",
            "kind": "find-error",
            "prompt": {
              "vi": "Một bạn đổi 12 km/giờ thành 12 m/phút. Bạn ấy sai ở đâu, kết quả đúng là bao nhiêu?",
              "en": "A friend rewrites 12 km/h as 12 m/min. What went wrong, and what is the right value?"
            },
            "explain": {
              "vi": "12 km = 12 000 m và 1 giờ = 60 phút → 12 000 : 60 = 200 m/phút.",
              "en": "12 km = 12 000 m and 1 hour = 60 min → 12 000 ÷ 60 = 200 m/min."
            },
            "options": [
              {
                "text": {
                  "vi": "Phải đổi cả km lẫn giờ, đúng là 200 m/phút",
                  "en": "Convert both km and hours: 200 m/min"
                },
                "feedback": {
                  "vi": "Đúng rồi! 12 km = 12 000 m, chia cho 60 phút được 200 m/phút.",
                  "en": "Yes! 12 km = 12 000 m; divide by 60 min to get 200 m/min."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "Chỉ cần đổi 12 km sang mét là 12 000 m/phút",
                  "en": "Convert only 12 km to metres: 12 000 m/min"
                },
                "feedback": {
                  "vi": "12 000 m là quãng đường đi trong 1 giờ. Còn trong 1 phút thì sao?",
                  "en": "12 000 m is the distance in 1 hour. What about 1 minute?"
                }
              },
              {
                "text": {
                  "vi": "Chỉ cần chia 12 cho 60 phút là 0,2 m/phút",
                  "en": "Divide only 12 by 60 min: 0.2 m/min"
                },
                "feedback": {
                  "vi": "0,2 là số ki-lô-mét đi trong 1 phút. Con chưa đổi ki-lô-mét ra mét.",
                  "en": "0.2 is the number of kilometres ridden in 1 minute. The kilometres are not in metres yet."
                }
              },
              {
                "text": {
                  "vi": "Lấy 12 nhân với 60 phút, đúng là 720 m/phút",
                  "en": "Multiply 12 by 60 minutes: 720 m/min"
                },
                "feedback": {
                  "vi": "Trong 1 phút xe đi được ít hơn trong 1 giờ, sao lại nhân với 60?",
                  "en": "In 1 minute a bike covers less than in 1 hour, so why multiply by 60?"
                }
              }
            ]
          },
          {
            "id": "time",
            "type": "mcq",
            "kind": "compute",
            "prompt": {
              "vi": "Giả sử xe đạp đi quãng đường 36 km với vận tốc đều 12 km/giờ. Chuyến đi mất bao lâu?",
              "en": "Suppose a bike rides 36 km at a steady 12 km/h. How long does the ride take?"
            },
            "explain": {
              "vi": "Thời gian = quãng đường : vận tốc = 36 : 12 = 3 giờ.",
              "en": "Time = distance ÷ speed = 36 ÷ 12 = 3 hours."
            },
            "options": [
              {
                "text": {
                  "vi": "3 giờ",
                  "en": "3 hours"
                },
                "feedback": {
                  "vi": "Đúng rồi! Lấy 36 chia 12 được 3 giờ.",
                  "en": "Yes! Divide 36 by 12 to get 3 hours."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "24 giờ",
                  "en": "24 hours"
                },
                "feedback": {
                  "vi": "Con lấy ki-lô-mét trừ km/giờ. Mỗi giờ đi 12 km thì đi 36 km cần mấy giờ?",
                  "en": "You took km/h away from km. At 12 km each hour, how many hours fit in 36 km?"
                }
              },
              {
                "text": {
                  "vi": "48 giờ",
                  "en": "48 hours"
                },
                "feedback": {
                  "vi": "Con cộng ki-lô-mét với km/giờ. Mỗi giờ đi 12 km thì đi 36 km cần mấy giờ?",
                  "en": "You added km and km/h. At 12 km each hour, how many hours fit in 36 km?"
                }
              },
              {
                "text": {
                  "vi": "1/3 giờ",
                  "en": "1/3 hour"
                },
                "feedback": {
                  "vi": "Con lấy 12 chia 36. Thử lại: đi 1/3 giờ với 12 km/giờ chỉ được 4 km.",
                  "en": "You divided 12 by 36. Check: 1/3 hour at 12 km/h covers only 4 km."
                }
              }
            ]
          },
          {
            "id": "hours",
            "type": "mcq",
            "kind": "explain",
            "prompt": {
              "vi": "Giả sử xe đạp đi đều 8 km/giờ trong 30 phút. Hà tính 8 × 30 = 240 km. Hà cần sửa bước nào?",
              "en": "Suppose a bike rides at a steady 8 km/h for 30 minutes. Ha computes 8 × 30 = 240 km. What must Ha fix?"
            },
            "explain": {
              "vi": "Vận tốc tính theo km/giờ nên phải đổi 30 phút thành 0,5 giờ trước khi nhân: 8 × 0,5 = 4 km.",
              "en": "Because speed is in km/h, convert 30 minutes to 0.5 hours before multiplying: 8 × 0.5 = 4 km."
            },
            "options": [
              {
                "text": {
                  "vi": "Đổi 30 phút thành 0,5 giờ trước khi nhân",
                  "en": "Convert 30 min to 0.5 h before multiplying"
                },
                "feedback": {
                  "vi": "Đúng rồi! Vận tốc là km/giờ nên thời gian phải đổi sang giờ (30 phút = 0,5 giờ → 8 × 0,5 = 4 km).",
                  "en": "Yes! With speed in km/h, time must be in hours (30 min = 0.5 h → 8 × 0.5 = 4 km)."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "Đổi 30 phút thành 1 800 giây trước khi nhân",
                  "en": "Convert 30 min to 1 800 s before multiplying"
                },
                "feedback": {
                  "vi": "Con so giây với đơn vị thời gian trong km/giờ: hai đơn vị đã giống nhau chưa?",
                  "en": "Compare seconds with the time unit inside km/h: are they the same?"
                }
              },
              {
                "text": {
                  "vi": "Giữ nguyên 30 phút rồi lấy 30 chia cho 8",
                  "en": "Keep 30 minutes and divide 30 by 8 instead"
                },
                "feedback": {
                  "vi": "Hà chọn đúng phép nhân để tìm quãng đường. Chỗ sai nằm ở một trong hai số đem nhân.",
                  "en": "Ha was right to multiply to find the distance. The mistake is in one of the two numbers."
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
              "vi": "Giả sử trước đây xe đi 36 km hết 4 giờ (9 km/giờ). Nay cũng quãng đường ấy chỉ hết 2 giờ. Vận tốc mới là bao nhiêu?",
              "en": "Suppose a bike used to ride 36 km in 4 hours (9 km/h). Now the same trip takes 2 hours. What is the new speed?"
            },
            "explain": {
              "vi": "Vận tốc mới bằng 36 : 2 = 18 km/giờ.",
              "en": "The new speed is 36 ÷ 2 = 18 km/h."
            },
            "options": [
              {
                "text": { "vi": "18 km/giờ", "en": "18 km/h" },
                "feedback": {
                  "vi": "Đúng! Ta lấy quãng đường chia thời gian: 36 : 2 = 18 km/giờ.",
                  "en": "Right! Divide distance by time: 36 ÷ 2 = 18 km/h."
                },
                "correct": true
              },
              {
                "text": { "vi": "72 km/giờ", "en": "72 km/h" },
                "feedback": {
                  "vi": "Con nhân 36 với 2. Thử lại: 72 km/giờ thì đi 2 giờ được bao xa?",
                  "en": "You multiplied 36 by 2. Check: how far does 72 km/h take you in 2 hours?"
                }
              },
              {
                "text": { "vi": "9 km/giờ", "en": "9 km/h" },
                "feedback": {
                  "vi": "Quãng đường như cũ mà hết ít giờ hơn thì vận tốc phải lớn hơn trước.",
                  "en": "The same distance in less time needs a greater speed than before."
                }
              }
            ]
          }
        ]
      },
      "apply": {
        "intro": {
          "vi": "Các chuyến xe đạp dưới đây đều là giả sử, trên đường thẳng và đi đều. Ngoài đời con nhớ đội mũ bảo hiểm và đi cùng người lớn.",
          "en": "The bike trips below are made up, on a straight road at steady speeds. In real life, wear a helmet and ride with an adult."
        },
        "questions": [
          {
            "id": "meet",
            "type": "mcq",
            "kind": "connect",
            "figure": {
              "svg": picMeetQ,
              "alt": {
                "vi": "Hai xe đạp cách nhau 50 km đi về phía nhau trên đường thẳng: xe xanh 18 km/giờ, xe cam 12 km/giờ; hỏi sau 1 giờ gần thêm mấy km.",
                "en": "Two bikes 50 km apart heading towards each other on a straight road at 18 km/h and 12 km/h, asking how much closer they are after 1 hour."
              }
            },
            "prompt": {
              "vi": "Giả sử hai xe đạp xuất phát cùng lúc từ hai nơi cách nhau 50 km, đi về phía nhau trên một đường thẳng với vận tốc đều 18 và 12 km/giờ. Sau 1 giờ, khoảng cách giảm mấy km?",
              "en": "Suppose two bikes set off at the same time from two places 50 km apart, towards each other on a straight road, at steady speeds of 18 and 12 km/h. By how many km does the distance shrink in 1 hour?"
            },
            "explain": {
              "vi": "Sau 1 giờ hai xe đi được 18 km và 12 km về phía nhau nên khoảng cách giảm 30 km, còn 20 km.",
              "en": "In 1 hour the bikes ride 18 km and 12 km towards each other, so the distance shrinks by 30 km, leaving 20 km."
            },
            "options": [
              {
                "text": { "vi": "30 km", "en": "30 km" },
                "feedback": {
                  "vi": "Đúng rồi. Cả hai xe đều tiến lại gần nhau: 18 + 12 = 30 km.",
                  "en": "Right. Both bikes move closer: 18 + 12 = 30 km."
                },
                "correct": true
              },
              {
                "text": { "vi": "6 km", "en": "6 km" },
                "feedback": {
                  "vi": "Con lấy 18 trừ 12. Con vẽ hai mũi tên xem mỗi xe đi về phía nào.",
                  "en": "You took 12 from 18. Draw two arrows to see which way each bike goes."
                }
              },
              {
                "text": { "vi": "18 km", "en": "18 km" },
                "feedback": {
                  "vi": "Đó mới là quãng đường của một xe. Xe kia cũng đang đi.",
                  "en": "That is how far one bike goes. The other one is moving too."
                }
              },
              {
                "text": { "vi": "20 km", "en": "20 km" },
                "feedback": {
                  "vi": "Đó là khoảng cách còn lại. Đề hỏi khoảng cách đã giảm bao nhiêu.",
                  "en": "That is the distance that remains. The question asks by how much it shrank."
                }
              }
            ]
          },
          {
            "id": "catch",
            "type": "mcq",
            "kind": "real-world",
            "prompt": {
              "vi": "Giả sử hai xe đạp xuất phát cùng lúc, cùng chiều trên một đường thẳng, xe sau cách xe trước 20 km. Xe sau đi đều 16 km/giờ, xe trước 10 km/giờ. Sau 1 giờ, khoảng cách giảm mấy km?",
              "en": "Suppose two bikes set off at the same time, the same way on a straight road, the rear one 20 km behind. It rides a steady 16 km/h, the front one 10 km/h. By how many km does the distance shrink in 1 hour?"
            },
            "explain": {
              "vi": "Xe sau đi 16 km, xe trước đi thêm 10 km nên khoảng cách giảm 6 km, còn 14 km.",
              "en": "The rear bike rides 16 km while the front one rides 10 km, so the distance shrinks by 6 km, leaving 14 km."
            },
            "options": [
              {
                "text": { "vi": "6 km", "en": "6 km" },
                "feedback": {
                  "vi": "Đúng rồi. Xe sau tiến 16 km nhưng xe trước cũng tiến 10 km: 16 − 10 = 6 km.",
                  "en": "Right. The rear bike rides 16 km, but the front one also moves 10 km: 16 − 10 = 6 km."
                },
                "correct": true
              },
              {
                "text": { "vi": "26 km", "en": "26 km" },
                "feedback": {
                  "vi": "Con cộng 16 với 10. Con vẽ mũi tên cho xe trước: xe ấy tiến lại gần hay đi ra xa xe sau?",
                  "en": "You added 16 and 10. Draw an arrow for the front bike: is it coming closer to the rear bike or riding away?"
                }
              },
              {
                "text": { "vi": "16 km", "en": "16 km" },
                "feedback": {
                  "vi": "Xe trước không đứng yên. Trong 1 giờ ấy nó cũng đi thêm một đoạn.",
                  "en": "The front bike is not standing still. It moves on during that hour as well."
                }
              },
              {
                "text": { "vi": "14 km", "en": "14 km" },
                "feedback": {
                  "vi": "Đó là khoảng cách còn lại. Con đọc lại: đề hỏi khoảng cách giảm.",
                  "en": "That is the distance that remains. Read again: the question asks how much it shrank."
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
              "vi": "Giả sử An đạp đều 14 km hết 2 giờ, Bình đạp đều 18 km hết 3 giờ. Ai đi nhanh hơn?",
              "en": "Suppose An cycles 14 km in 2 hours and Binh cycles 18 km in 3 hours, both steadily. Who is faster?"
            },
            "explain": {
              "vi": "An đi 14 : 2 = 7 km/giờ, Bình đi 18 : 3 = 6 km/giờ. Vì 7 > 6 nên An đi nhanh hơn.",
              "en": "An rides at 14 ÷ 2 = 7 km/h and Binh at 18 ÷ 3 = 6 km/h. Since 7 > 6, An is faster."
            },
            "options": [
              {
                "text": { "vi": "An đi nhanh hơn Bình", "en": "An cycles faster than Binh" },
                "feedback": {
                  "vi": "Đúng! An đi 14 : 2 = 7 km/giờ, Bình đi 18 : 3 = 6 km/giờ, nên An đi nhanh hơn.",
                  "en": "Right! An rides 14 ÷ 2 = 7 km/h and Binh rides 18 ÷ 3 = 6 km/h, so An is faster."
                },
                "correct": true
              },
              {
                "text": { "vi": "Bình đi nhanh hơn An", "en": "Binh cycles faster than An" },
                "feedback": {
                  "vi": "Bình đi xa hơn nhưng cũng đi lâu hơn. Con tính xem trong 1 giờ mỗi bạn đi được bao xa.",
                  "en": "Binh rides farther but also for longer. Work out how far each one goes in 1 hour."
                }
              },
              {
                "text": { "vi": "Hai bạn nhanh như nhau", "en": "Both cycle equally fast" },
                "feedback": {
                  "vi": "Quãng đường khác nhau, thời gian cũng khác nhau. Con tính vận tốc của từng bạn rồi mới so.",
                  "en": "The distances differ and so do the times. Find each speed before comparing."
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
            "front": { "vi": "Tìm vận tốc thế nào?", "en": "How do you find speed?" },
            "back": { "vi": "Lấy quãng đường chia thời gian (v = s : t).", "en": "Divide distance by time (v = s ÷ t)." }
          },
          {
            "id": "dist",
            "front": { "vi": "Tìm quãng đường thế nào?", "en": "How do you find distance?" },
            "back": { "vi": "Lấy vận tốc nhân thời gian (s = v × t).", "en": "Multiply speed by time (s = v × t)." }
          },
          {
            "id": "time",
            "front": { "vi": "Tìm thời gian thế nào?", "en": "How do you find time?" },
            "back": { "vi": "Lấy quãng đường chia vận tốc (t = s : v).", "en": "Divide distance by speed (t = s ÷ v)." }
          },
          {
            "id": "meet",
            "front": { "vi": "Hai xe xuất phát cùng lúc từ hai nơi, đi đều về phía nhau trên đường thẳng. Mỗi giờ gần thêm bao nhiêu?", "en": "Two steady bikes set off at the same time from two places, towards each other on a straight road. How much closer each hour?" },
            "back": { "vi": "Cộng hai vận tốc. Ví dụ 15 và 10 km/giờ: mỗi giờ gần thêm 25 km.", "en": "Add the speeds. For example, 15 and 10 km/h: 25 km closer each hour." }
          },
          {
            "id": "follow",
            "front": { "vi": "Hai xe xuất phát cùng lúc, đi đều cùng chiều trên đường thẳng, xe nhanh ở phía sau. Mỗi giờ gần thêm bao nhiêu?", "en": "Two steady bikes set off at the same time, the same way on a straight road, the faster one behind. How much closer each hour?" },
            "back": { "vi": "Lấy hiệu hai vận tốc. Ví dụ 15 và 10 km/giờ: mỗi giờ gần thêm 5 km.", "en": "Subtract the speeds. For example, 15 and 10 km/h: 5 km closer each hour." }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
