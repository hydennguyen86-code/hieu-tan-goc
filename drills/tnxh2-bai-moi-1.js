/* Bộ luyện Tự nhiên và Xã hội 2 cho các bài mới, phần 1: 2 kĩ năng, mỗi kĩ năng 4 câu (de1 hiểu, de2 dùng, tt1 đời thực, tt2 xem lại lời bạn hoặc đổi một điều).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s2-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop2-bai-moi.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};
  /* ---------- Hình vẽ từ dữ liệu: chữ ≥ 20, nhãn một dòng nằm giữa ô ở cả ba chế độ (js không tự đo chữ, nên bề rộng ước theo số kí tự) ---------- */
  var INK = '#0f172a', LINE = '#94a3b8', RED = '#dc2626', BLUE = '#2563eb', MID = 'middle';
  function r1(v) { return Math.round(v * 10) / 10; }
  function two(v) { return v && typeof v === 'object' ? v : { vi: String(v), en: String(v) }; }
  function long(v) { v = two(v); return Math.max(v.vi.length, v.en.length); }
  function tx(x, y, s, a, cls) { return '<text' + (cls ? ' class="' + cls + '"' : '') + ' x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (a || MID) + '" font-size="24" font-weight="700" fill="' + INK + '">' + s + '</text>'; }
  /** Nhãn: tiếng Anh cùng chỗ với tiếng Việt, chỉ hiện ở chế độ EN. */
  function sw(x, y, v, a) { v = two(v); return v.vi === v.en ? tx(x, y, v.vi, a) : '<g class="bi-svg">' + tx(x, y, v.vi, a, 'vi') + tx(x, y, v.en, a, 'en en-swap') + '</g>'; }
  /** Ngắt một chuỗi thành các dòng tối đa n kí tự; phần trong ngoặc luôn sang dòng mới khi phải ngắt. */
  function cut(s, n) {
    if (s.length <= n) return [s];
    var i = s.indexOf(' ('), out = [];
    if (i > 0) return cut(s.slice(0, i), n).concat(cut(s.slice(i + 1), n));
    s.split(' ').forEach(function (w) { var k = out.length - 1; if (k >= 0 && (out[k] + ' ' + w).length <= n) out[k] += ' ' + w; else out.push(w); });
    return out;
  }
  function rows(v, n) { v = two(v); return Math.max(cut(v.vi, n).length, cut(v.en, n).length); }
  function label(x, y, v, n, a) {
    v = two(v);
    var p = cut(v.vi, n), e = cut(v.en, n), s = '', i;
    for (i = 0; i < Math.max(p.length, e.length); i++) s += sw(x, y + i * 23, { vi: p[i] || '', en: e[i] || '' }, a);
    return s;
  }
  function ln(x1, y1, x2, y2, c, w, ex) { return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + (c || INK) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"' + (ex || '') + '/>'; }
  function box(x, y, w, h, fill, stroke, rx, ex) { return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" rx="' + (rx || 0) + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || INK) + '" stroke-width="2"' + (ex || '') + '/>'; }
  function dot(x, y, r, fill, ex) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="2"' + (ex || '') + '/>'; }
  function poly(pts, fill, ex) { return '<polygon points="' + pts.map(function (p) { return r1(p[0]) + ',' + r1(p[1]); }).join(' ') + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="1.5" stroke-linejoin="round"' + (ex || '') + '/>'; }
  var DRAW = {
    'bang': function (h) {
      var need = h.cot.map(function (c, i) { return Math.max.apply(null, [long(c)].concat(h.hang.map(function (r) { return long(r[i]); }))) * 11 + 16; });
      var sum = need.reduce(function (a, b) { return a + b; }, 0), W = Math.min(376, Math.max(280, sum)), x0 = 200 - W / 2, edge = [x0], s, H = 42;
      need.forEach(function (w, i) { edge.push(edge[i] + w * W / sum); });
      s = box(x0, 14, W, H, '#e0f2fe', LINE, 0, ' data-part="head"');
      h.hang.forEach(function (r, k) { s += box(x0, 14 + (k + 1) * H, W, H, '#ffffff', LINE, 0, ' data-part="row"'); });
      [h.cot].concat(h.hang).forEach(function (r, k) { r.forEach(function (c, i) { s += sw((edge[i] + edge[i + 1]) / 2, 14 + k * H + 28, c); }); });
      edge.slice(1, -1).forEach(function (x) { s += ln(x, 14, x, 14 + (h.hang.length + 1) * H, LINE); });
      return [28 + (h.hang.length + 1) * H, s];
    },
    'tranh': function (h) {
      var s = '', y = 62, X = 168, icon = function (x, yy, half) { return half ? '<path d="M' + x + ' ' + (yy - 11) + ' A11 11 0 0 0 ' + x + ' ' + (yy + 11) + ' Z" fill="#4ade80" stroke="#166534" stroke-width="2" data-part="half"/>' : '<circle cx="' + x + '" cy="' + yy + '" r="11" fill="#4ade80" stroke="#166534" stroke-width="2" data-part="icon"/>'; };
      s += icon(30, 30).replace('data-part="icon"', 'data-part="key"') + sw(50, 37, { vi: '= ' + String(h.moiHinh).replace(/\B(?=(\d{3})+$)/g, ' ') + ' ' + two(h.vat).vi, en: '= ' + String(h.moiHinh).replace(/\B(?=(\d{3})+$)/g, ' ') + ' ' + two(h.vat).en }, 'start') + ln(12, 52, 388, 52, LINE, 1.5);
      h.hang.forEach(function (r) {
        var m = rows(r.nhan, 13), H = Math.max(40, m * 23 + 10), i;
        s += label(16, y + H / 2 + 7 - (m - 1) * 11.5, r.nhan, 13, 'start');
        for (i = 0; i < Math.floor(r.soHinh); i++) s += icon(X + 14 + i * 27, y + H / 2);
        if (r.soHinh % 1) s += icon(X + 14 + i * 27, y + H / 2, true);
        y += H; s += ln(12, y, 388, y, '#cbd5e1', 1.5);
      });
      return [y + 14, s];
    },
    'goc-giao': function (h) { return [190, cross(h, 200, 95, h.goc, 0, 80)]; },
    'day': function (h) {
      var s = '', y = 14;
      h.o.forEach(function (c, i) {
        var m = rows(c, 32), H = 20 + m * 23;
        if (i) { s += ln(200, y, 200, y + 14, INK, 3) + poly([[193, y + 12], [207, y + 12], [200, y + 22]], INK); y += 24; }
        s += box(20, y, 360, H, '#f0f9ff', '#0369a1', 10, ' data-part="step"') + label(200, y + 28, c, 32); y += H;
      });
      return [y + 14, s];
    }
  };
  function fig(h) {
    var d = DRAW[h.loai](h);
    return { svg: '<svg viewBox="0 0 400 ' + r1(d[0]) + '" xmlns="http://www.w3.org/2000/svg" role="img"><rect x="2" y="2" width="396" height="' + r1(d[0] - 4) + '" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' + d[1] + '</svg>', alt: h.alt };
  }

  var KIND = { de1: 'explain', de2: 'compute', tt1: 'real-world', tt2: 'what-if' };
  /** at: chỗ của đáp án đúng (0–2); hình là dữ liệu cho DRAW. */
  function q(id, review, at, prompt, right, wrong, explain, hinh) {
    var list = wrong.map(function (w) { return { text: { vi: w.vi, en: w.en }, feedback: w.loi }; });
    list.splice(at, 0, { text: right, correct: true, feedback: { vi: 'Con chọn đúng rồi.', en: 'You chose correctly.' } });
    var x = { id: id, type: 'mcq', kind: KIND[id.slice(-3)], level: id.replace(/-(de|tt)\d$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 4 }; }
  var GOAL = { vi: 'Mỗi kĩ năng 4 câu: hiểu, dùng, gặp ngoài đời và xem lại lời một bạn.', en: 'Four questions per skill: understand, use, real life, and check a friend’s idea.' };

  KL.tnxh2BaiMoi1Drills = [
    {
      id: "tnxh2-bm-lu-sat-lo", title: {"vi":"Tự nhiên và Xã hội 2 · Luyện: mưa lớn, lũ và sạt lở đất","en":"Nature and Society 2 · Practise: heavy rain, floods and landslides"}, goal: GOAL,
      levels: [
        lv("s2-fl-cause", "Vì sao có lũ, sạt lở và cây giúp gì", "Why floods and landslides happen and how trees help"),
        lv("s2-fl-safety", "Nhận ra dấu hiệu nguy hiểm và giữ an toàn khi có lũ", "Spotting warning signs and staying safe in floods")
      ],
      questions: [
        q("s2-fl-cause-de1", "s2-floods-landslides", 1,
          {"vi":"Ba ngọn đồi dốc như nhau, cùng gặp mưa lớn kéo dài. Đồi nào dễ sạt lở nhất?","en":"Three equally steep hills get long, heavy rain. Which hill is most likely to slide?"},
          {"vi":"Đồi B","en":"Hill B"},
          [{"vi":"Đồi A","en":"Hill A","loi":{"vi":"Rễ cây bám sâu trong đất giúp giữ đất lại hay đẩy đất trôi đi nhỉ?","en":"Do deep tree roots hold the soil in place or push it away?"}},
            {"vi":"Đồi C","en":"Hill C","loi":{"vi":"Đồi này có cây không? Con nhớ lại rễ cây làm gì trong đất nhé.","en":"Does this hill have trees? Remember what roots do in the soil."}}],
          {"vi":"Đồi B là đồi trọc không có cây, thiếu rễ giữ đất nên dễ sạt lở nhất.","en":"Hill B is bare with no trees or roots to hold the soil, so it slides most easily."},
          {"loai":"tranh","moiHinh":5,"vat":{"vi":"cây xanh","en":"trees"},"hang":[{"soHinh":6,"nhan":{"vi":"Đồi A","en":"Hill A"}},{"soHinh":0,"nhan":{"vi":"Đồi B","en":"Hill B"}},{"soHinh":4,"nhan":{"vi":"Đồi C","en":"Hill C"}}],"alt":{"vi":"Biểu đồ tranh, mỗi hình là 5 cây xanh: Đồi A có 6 hình, Đồi B có 0 hình, Đồi C có 4 hình.","en":"Pictograph where each picture is 5 trees: Hill A has 6 pictures, Hill B has 0, Hill C has 4."}}),
        q("s2-fl-cause-de2", "s2-floods-landslides", 0,
          {"vi":"Dãy mũi tên kể vì sao có lũ. Ô dấu hỏi là điều gì xảy ra?","en":"These arrows show how a flood starts. What goes in the question mark?"},
          {"vi":"Nước đổ xuống sông","en":"Water rushes to rivers"},
          [{"vi":"Nước ngấm hết vào đất","en":"All the water soaks in","loi":{"vi":"Nếu đất hút hết nước thì vùng thấp có bị ngập không?","en":"If the soil took in all the water, would low areas flood?"}},
            {"vi":"Nước đọng lại trên núi","en":"Water stays on the hills","loi":{"vi":"Nước trên núi thường ở yên hay chảy xuống chỗ thấp?","en":"Does water stay up on a hill or run down to low places?"}}],
          {"vi":"Mưa lớn trên núi làm nước đổ xuống sông, khiến nước dâng nhanh gây lũ vùng thấp.","en":"Heavy hill rain sends water rushing into rivers, making them rise and flood low areas."},
          {"loai":"day","o":[{"vi":"Mưa lớn trên núi","en":"Heavy hill rain"},{"vi":"?","en":"?"},{"vi":"Lũ ở vùng thấp","en":"Flood down low"}],"alt":{"vi":"Dãy ba ô nối bằng mũi tên: Mưa lớn trên núi, rồi dấu hỏi, rồi Lũ ở vùng thấp.","en":"Three boxes joined by arrows: Heavy hill rain, then a question mark, then Flood down low."}}),
        q("s2-fl-cause-tt1", "s2-floods-landslides", 2,
          {"vi":"Người dân trồng thêm cây lên đồi trọc như tranh. Đất trên đồi thay đổi sao?","en":"People plant more trees on a bare hill as shown. How does the soil change?"},
          {"vi":"Đất đỡ bị trôi hơn","en":"Soil washes away less"},
          [{"vi":"Đất trôi đi nhanh hơn","en":"Soil washes away faster","loi":{"vi":"Rễ cây bám sâu xuống đất giúp giữ đất lại hay làm đất trôi nhanh hơn?","en":"Do deep tree roots hold the soil together or make it wash away faster?"}},
            {"vi":"Đất vẫn trôi như cũ","en":"Soil washes away the same","loi":{"vi":"Thêm cây thì trong đất có thêm gì? Con nhớ lại trò trên đồi nhé.","en":"With more trees, what else is in the soil? Think back to the hill game."}}],
          {"vi":"Trồng thêm nhiều cây giúp rễ cây bám sâu giữ đất, nên đất đỡ bị trôi hơn.","en":"Planting more trees adds deep roots to hold the soil, so it washes away less."},
          {"loai":"tranh","moiHinh":5,"vat":{"vi":"cây xanh","en":"trees"},"hang":[{"soHinh":1,"nhan":{"vi":"Tháng 3","en":"March"}},{"soHinh":5,"nhan":{"vi":"Tháng 6","en":"June"}}],"alt":{"vi":"Biểu đồ tranh, mỗi hình là 5 cây xanh: Tháng 3 có 1 hình, Tháng 6 có 5 hình.","en":"Pictograph where each picture is 5 trees: March has 1 picture, June has 5 pictures."}}),
        q("s2-fl-cause-tt2", "s2-floods-landslides", 2,
          {"vi":"Cùng một đồi trọc, sang Thứ Ba trời đổi như bảng. Nguy cơ sạt lở thế nào?","en":"On one bare hill, weather changes on Tuesday as shown. What happens to landslide risk?"},
          {"vi":"Nguy cơ tăng cao","en":"Risk gets higher"},
          [{"vi":"Nguy cơ giảm đi","en":"Risk gets lower","loi":{"vi":"Nước mưa nhiều và chảy mạnh hơn thì đất trên đồi trọc dễ giữ hay dễ trôi?","en":"With much more rain rushing down a bare hill, does soil stay put or wash away?"}},
            {"vi":"Vẫn y như cũ","en":"Stays the same","loi":{"vi":"Con nhớ lại lúc thử mưa nhỏ và mưa lớn trên cùng đồi trọc xem sao.","en":"Remember testing light rain and heavy rain on the same bare hill."}}],
          {"vi":"Đồi trọc gặp mưa rất lớn thì nước cuốn đất mạnh hơn, nên nguy cơ sạt lở tăng cao.","en":"Heavy rain on a bare hill washes soil down much faster, so landslide risk rises."},
          {"loai":"bang","cot":[{"vi":"Hôm","en":"Day"},{"vi":"Thời tiết","en":"Weather"}],"hang":[[{"vi":"Thứ Hai","en":"Monday"},{"vi":"Mưa nhỏ","en":"Light rain"}],[{"vi":"Thứ Ba","en":"Tuesday"},{"vi":"Mưa rất lớn","en":"Heavy rain"}]],"alt":{"vi":"Bảng 2 cột Hôm và Thời tiết: Thứ Hai là Mưa nhỏ, Thứ Ba là Mưa rất lớn.","en":"Two-column table of Day and Weather: Monday is Light rain, Tuesday is Heavy rain."}}),
        q("s2-fl-safety-de1", "s2-floods-landslides", 0,
          {"vi":"Nhìn bảng các dấu hiệu quanh xóm. Nơi nào đang báo hiệu nguy hiểm lũ?","en":"Look at the signs around the village. Which place warns of flood danger?"},
          {"vi":"Bờ suối","en":"Stream"},
          [{"vi":"Sân nhà","en":"Yard","loi":{"vi":"Con đọc lại dấu hiệu ở sân. Ở đó có nước không?","en":"Read the sign for the yard again. Is there any water there?"}},
            {"vi":"Góc vườn","en":"Garden","loi":{"vi":"Gió nhẹ có làm nước dâng lên không?","en":"Does a light breeze make water rise?"}}],
          {"vi":"Nước ở bờ suối đục và dâng cao là dấu hiệu báo lũ sắp về, cần tránh xa.","en":"Muddy, high water at the stream is a warning sign of a flood, so keep away."},
          {"loai":"bang","cot":[{"vi":"Nơi","en":"Place"},{"vi":"Dấu hiệu","en":"Sign"}],"hang":[[{"vi":"Sân nhà","en":"Yard"},{"vi":"Khô ráo","en":"Dry ground"}],[{"vi":"Bờ suối","en":"Stream"},{"vi":"Nước đục, cao","en":"Muddy, high"}],[{"vi":"Góc vườn","en":"Garden"},{"vi":"Gió nhẹ","en":"Light breeze"}]],"alt":{"vi":"Bảng 2 cột Nơi và Dấu hiệu: Sân nhà Khô ráo, Bờ suối Nước đục cao, Góc vườn Gió nhẹ.","en":"Two-column table of Place and Sign: Yard Dry ground, Stream Muddy high, Garden Light breeze."}}),
        q("s2-fl-safety-de2", "s2-floods-landslides", 1,
          {"vi":"Loa xóm báo nước sắp dâng. Con cùng bố mẹ nên di chuyển tới đâu?","en":"The village loudspeaker warns of rising water. Where should you go with parents?"},
          {"vi":"Nơi C","en":"Spot C"},
          [{"vi":"Nơi A","en":"Spot A","loi":{"vi":"Khi nước sắp dâng, đứng gần dòng nước chảy xiết có an toàn không nhỉ?","en":"When water is rising, is staying near fast-flowing water safe?"}},
            {"vi":"Nơi B","en":"Spot B","loi":{"vi":"Khi mưa lớn, đất đá trên đồi có thể trượt xuống đâu? Con chọn chỗ khác nhé.","en":"In heavy rain, where can wet hill soil slide down? Pick a safer spot."}}],
          {"vi":"Khi có tin lũ, cần cùng người lớn lên chỗ cao (Nơi C), tránh xa bờ sông và chân đồi.","en":"During a flood alert, move to high ground (Spot C) with adults, away from rivers and hills."},
          {"loai":"bang","cot":[{"vi":"Chỗ","en":"Place"},{"vi":"Vị trí","en":"Where"}],"hang":[[{"vi":"Nơi A","en":"Spot A"},{"vi":"Sát bờ sông","en":"By the river"}],[{"vi":"Nơi B","en":"Spot B"},{"vi":"Chân sườn đồi","en":"Foot of hill"}],[{"vi":"Nơi C","en":"Spot C"},{"vi":"Nhà tầng cao","en":"High ground"}]],"alt":{"vi":"Bảng 2 cột Chỗ và Vị trí: Nơi A Sát bờ sông, Nơi B Chân sườn đồi, Nơi C Nhà tầng cao.","en":"Two-column table of Place and Where: Spot A By the river, Spot B Foot of hill, Spot C High ground."}}),
        q("s2-fl-safety-tt1", "s2-floods-landslides", 1,
          {"vi":"Mưa lớn làm quả bóng trôi xuống rãnh nước chảy xiết. Con nên làm gì?","en":"Heavy rain washes a ball into fast flood water. What should you do?"},
          {"vi":"Bỏ lại, gọi người lớn","en":"Leave it, call adults"},
          [{"vi":"Chạy theo vớt bóng","en":"Chase after the ball","loi":{"vi":"Nước chảy xiết rất dễ làm ngã. Quả bóng hay sự an toàn của con quan trọng hơn?","en":"Fast water can easily knock you over. What matters more, the ball or safety?"}},
            {"vi":"Đứng sát mép rãnh nhìn","en":"Stand close and watch","loi":{"vi":"Mép nước trời mưa rất trơn và nước chảy mạnh. Con nên đứng sát hay tránh xa?","en":"Wet edges are slippery and water flows fast. Should you stand close or step back?"}}],
          {"vi":"Không tự vớt đồ và không đứng sát dòng nước chảy xiết; hãy tránh xa và gọi người lớn.","en":"Never chase toys or stand near fast flood water; step back and call an adult."}),
        q("s2-fl-safety-tt2", "s2-floods-landslides", 0,
          {"vi":"Xem dãy bước ứng xử khi có tin lũ. Nhận xét nào đúng?","en":"Look at these steps for a flood alert. Which statement is right?"},
          {"vi":"Bước 2 chưa an toàn","en":"Step 2 is not safe"},
          [{"vi":"Cả ba bước đều đúng","en":"All three steps are safe","loi":{"vi":"Con đọc lại từng ô xem có việc nào đưa mình tới gần dòng nước không nhé.","en":"Read each box again: does any step take you close to the water?"}},
            {"vi":"Bước 3 chưa an toàn","en":"Step 3 is not safe","loi":{"vi":"Khi có tin lũ, đi lên chỗ cao cùng người lớn có giúp mình an toàn không?","en":"During a flood alert, does going to high ground with adults keep you safe?"}}],
          {"vi":"Bước 2 ra bờ sông xem rất nguy hiểm; cần nghe loa và lên chỗ cao cùng người lớn.","en":"Step 2 is unsafe because you must stay away from the river and move to high ground."},
          {"loai":"day","o":[{"vi":"1. Nghe loa báo lũ","en":"1. Hear flood alert"},{"vi":"2. Ra bờ sông xem","en":"2. Watch by river"},{"vi":"3. Lên chỗ cao ngay","en":"3. Go to high spot"}],"alt":{"vi":"Dãy ba bước nối bằng mũi tên: 1 Nghe loa báo lũ, 2 Ra bờ sông xem, 3 Lên chỗ cao ngay.","en":"Three steps joined by arrows: 1 Hear flood alert, 2 Watch by river, 3 Go to high spot."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { tnxh2: KL.tnxh2BaiMoi1Drills };
})(typeof window === 'undefined' ? globalThis : window);
