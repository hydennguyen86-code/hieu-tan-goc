/* Bộ luyện Tự nhiên và Xã hội 2 tìm chỗ nhầm và đổi một dữ kiện, phần 2: 8 kĩ năng, mỗi kĩ năng thêm 4 câu (tt5 bài của bạn đúng chưa, tt6 đổi một điều, tt7 nghĩ ngược, tt8 đời thực).
 * Gemini soạn dữ liệu, Claude giải lại từng câu, viết lại lời và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s2-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-tnxh2-tim-loi-2.test.js.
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
      var need = h.cot.map(function (c, i) { return Math.max.apply(null, [long(c)].concat(h.hang.map(function (r) { return long(r[i]); }))) * 13 + 16; });
      var sum = need.reduce(function (a, b) { return a + b; }, 0), W = Math.min(376, Math.max(280, sum)), x0 = 200 - W / 2, edge = [x0], s, H = 42;
      need.forEach(function (w, i) { edge.push(edge[i] + w * W / sum); });
      s = box(x0, 14, W, H, '#e0f2fe', LINE, 0, ' data-part="head"');
      h.hang.forEach(function (r, k) { s += box(x0, 14 + (k + 1) * H, W, H, '#ffffff', LINE, 0, ' data-part="row"'); });
      [h.cot].concat(h.hang).forEach(function (r, k) { r.forEach(function (c, i) { s += sw((edge[i] + edge[i + 1]) / 2, 14 + k * H + 28, c); }); });
      edge.slice(1, -1).forEach(function (x) { s += ln(x, 14, x, 14 + (h.hang.length + 1) * H, LINE); });
      return [28 + (h.hang.length + 1) * H, s];
    },
    'cot': function (h) {
      var n = h.cot.length, top = Math.ceil(Math.max.apply(null, h.cot.map(function (c) { return c.so; })) / h.vach), g = 26, y0 = 44 + top * g, x0 = top * h.vach > 999 ? 78 : 62, w = (388 - x0) / n, s = label(12, 28, h.donVi, 30, 'start'), k, most = 1, fit = Math.floor((w - 6) / 11);
      for (k = 0; k <= top; k++) s += ln(x0, y0 - k * g, 388, y0 - k * g, k ? '#cbd5e1' : INK, k ? 1.5 : 2.5) + tx(x0 - 8, y0 - k * g + 7, String(k * h.vach).replace(/\B(?=(\d{3})+$)/g, ' '), 'end');
      h.cot.forEach(function (c, i) {
        s += box(x0 + (i + 0.5) * w - 20, y0 - c.so / h.vach * g, 40, c.so / h.vach * g, '#7dd3fc', '#0369a1', 0, ' data-part="bar"') + label(x0 + (i + 0.5) * w, y0 + 26, c.nhan, fit);
        most = Math.max(most, rows(c.nhan, fit));
      });
      return [y0 + 16 + most * 23, s];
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

  var KIND = { tt5: 'explain', tt6: 'what-if', tt7: 'compute', tt8: 'real-world' };
  /** at: chỗ của đáp án đúng (0–2); hình là dữ liệu cho DRAW. */
  function q(id, review, at, prompt, right, wrong, explain, hinh) {
    var list = wrong.map(function (w) { return { text: { vi: w.vi, en: w.en }, feedback: w.loi }; });
    list.splice(at, 0, { text: right, correct: true, feedback: { vi: 'Con chọn đúng rồi.', en: 'You chose correctly.' } });
    var x = { id: id, type: 'mcq', kind: KIND[id.slice(-3)], level: id.replace(/-(de|tt)\d$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 4 }; }
  var GOAL = { vi: 'Mỗi kĩ năng 4 câu: xem bài của bạn, đổi một điều, nghĩ ngược và gặp ngoài đời.', en: 'Four questions per skill: check a friend’s work, change one thing, think backwards, and real life.' };

  KL.tnxh2TimLoi2Drills = [
    {
      id: "tnxh2-tl-xuong-co", title: {"vi":"Tự nhiên và Xã hội 2 · Tìm chỗ nhầm, đổi một điều: xương, khớp và cơ","en":"Nature and Society 2 · Spot the slip, change one thing: bones, joints and muscles"}, goal: GOAL,
      levels: [
        lv("s2-bm-structure", "Xương, khớp và việc nâng đỡ, che chở cơ thể", "Bones and joints, support and protection"),
        lv("s2-bm-muscles", "Cơ kéo xương và giữ xương, cơ khoẻ", "Muscles pulling bones, and keeping them healthy")
      ],
      questions: [
        q("s2-bm-structure-tt5", "s2-bones-muscles", 0,
          {"vi":"Hà giải thích vì sao chân gập lại được khi ngồi, như hình. Hà nghĩ đúng chưa?","en":"Ha explains why a leg can bend when we sit, as shown. Is it right?"},
          {"vi":"Nhầm ở ô 3","en":"Box 3 is wrong"},
          [{"vi":"Đúng cả ba ô","en":"All three are right","loi":{"vi":"Con sờ dọc ống chân khi ngồi. Chỗ ấy cứng hay mềm?","en":"Feel along your shin as you sit. Is it hard or soft?"}},
            {"vi":"Nhầm ở ô 1","en":"Box 1 is wrong","loi":{"vi":"Con đặt tay lên đầu gối rồi co duỗi chân. Chỗ ấy có cử động không?","en":"Put a hand on your knee and move your leg. Does that place move?"}}],
          {"vi":"Xương cứng, không cong lại. Chân gập ở chỗ khớp đầu gối.","en":"Bones are hard and do not bend. The leg bends at the knee joint."},
          {"loai":"day","o":[{"vi":"1) Đầu gối có khớp","en":"1) The knee has a joint"},{"vi":"2) Cơ co thì kéo xương","en":"2) Muscles pull the bones"},{"vi":"3) Xương chân cong lại","en":"3) The leg bone curves"}],"alt":{"vi":"Ba ô: 1) Đầu gối có khớp. 2) Cơ co thì kéo xương. 3) Xương chân cong lại.","en":"Three boxes: 1) The knee has a joint. 2) Muscles pull the bones. 3) The leg bone curves."}}),
        q("s2-bm-structure-tt6", "s2-bones-muscles", 1,
          {"vi":"Nếu các ngón tay không có khớp nào thì việc nào khó làm nhất?","en":"If your fingers had no joints at all, which would be the hardest to do?"},
          {"vi":"Nắm chặt quả bóng nhỏ","en":"Hold a small ball tightly"},
          [{"vi":"Chỉ tay về phía trước","en":"Point straight ahead","loi":{"vi":"Con duỗi thẳng cả bàn tay rồi làm thử việc này.","en":"Keep your whole hand straight and try this."}},
            {"vi":"Úp bàn tay lên bàn","en":"Lay your hand on the table","loi":{"vi":"Khi làm việc này, các ngón có phải gập lại không?","en":"Do your fingers have to bend to do this?"}}],
          {"vi":"Muốn nắm chặt thì ngón tay phải gập lại, mà gập được là nhờ khớp.","en":"To hold tightly, fingers must bend, and joints let them bend."}),
        q("s2-bm-structure-tt7", "s2-bones-muscles", 2,
          {"vi":"Cánh tay cứng mà vẫn gập được. Đồ vật nào trong bảng giống cánh tay nhất?","en":"An arm is hard but can still bend. Which thing in the table is most like an arm?"},
          {"vi":"Cánh cửa","en":"The door"},
          [{"vi":"Thước kẻ","en":"The ruler","loi":{"vi":"Vật này cứng giống xương. Nó có chỗ nào gập được không?","en":"This is hard like a bone. Can it bend anywhere?"}},
            {"vi":"Khăn tay","en":"The hanky","loi":{"vi":"Tay con có gập được ở giữa cẳng tay không?","en":"Can your arm bend in the middle of the lower part?"}}],
          {"vi":"Cánh cửa cứng, chỉ xoay ở bản lề, giống xương cứng chỉ gập ở khớp.","en":"A door is hard and moves only at its hinge, just as bones move only at joints."},
          {"loai":"bang","cot":[{"vi":"Đồ vật","en":"Thing"},{"vi":"Thế nào","en":"Feels"},{"vi":"Gập","en":"Bends"}],"hang":[[{"vi":"Thước kẻ","en":"Ruler"},{"vi":"cứng","en":"hard"},{"vi":"không","en":"no"}],[{"vi":"Khăn tay","en":"Hanky"},{"vi":"mềm","en":"soft"},{"vi":"khắp nơi","en":"anywhere"}],[{"vi":"Cánh cửa","en":"Door"},{"vi":"cứng","en":"hard"},{"vi":"bản lề","en":"at hinge"}]],"alt":{"vi":"Bảng ba đồ vật: thước kẻ cứng, không gập; khăn tay mềm, gập khắp nơi; cánh cửa cứng, gập ở bản lề.","en":"Table of three things: ruler, hard, does not bend; hanky, soft, bends anywhere; door, hard, bends at the hinge."}}),
        q("s2-bm-structure-tt8", "s2-bones-muscles", 0,
          {"vi":"Dọc giữa lưng có nhiều xương nhỏ nối nhau bằng khớp. Nhờ đó con làm được việc nào?","en":"Down your back, many small bones are linked by joints. What does this let you do?"},
          {"vi":"Cúi người nhặt bút","en":"Bend down for a pencil"},
          [{"vi":"Há miệng nhai cơm","en":"Open your mouth to chew","loi":{"vi":"Con làm thử việc này. Chỗ nào trên người cử động?","en":"Try this. Which part of your body moves?"}},
            {"vi":"Nắm tay cầm thìa","en":"Close your hand on a spoon","loi":{"vi":"Con ngồi yên lưng rồi làm thử. Có làm được không?","en":"Keep your back still and try. Can you do it?"}}],
          {"vi":"Lưng có nhiều khớp nên cong xuống được khi con cúi người.","en":"The back has many joints, so it can curve when you bend down."}),
        q("s2-bm-muscles-tt5", "s2-bones-muscles", 1,
          {"vi":"Khoa giải thích vì sao chân vung lên đá bóng, như hình. Khoa nghĩ đúng chưa?","en":"Khoa explains how a leg swings up to kick a ball, as shown. Is it right?"},
          {"vi":"Đúng cả ba ô","en":"All three are right"},
          [{"vi":"Nhầm ở ô 1","en":"Box 1 is wrong","loi":{"vi":"Sợi dây muốn kéo được cái hộp thì có phải buộc vào hộp không?","en":"To pull a box with a string, must the string be tied to it?"}},
            {"vi":"Nhầm ở ô 2","en":"Box 2 is wrong","loi":{"vi":"Con đặt tay lên đùi rồi đá nhẹ chân. Bắp đùi cứng lên hay mềm đi?","en":"Put a hand on your thigh and kick gently. Does it get hard or soft?"}}],
          {"vi":"Cơ bám vào xương. Cơ co lại thì kéo xương, nên chân vung lên.","en":"Muscles are fixed to bones. When they tighten, they pull the bones, so the leg swings."},
          {"loai":"day","o":[{"vi":"1) Cơ đùi bám vào xương","en":"1) Muscles hold the bones"},{"vi":"2) Cơ co lại, kéo xương","en":"2) They tighten and pull"},{"vi":"3) Vì thế chân vung lên","en":"3) So the leg swings up"}],"alt":{"vi":"Ba ô: 1) Cơ đùi bám vào xương. 2) Cơ co lại, kéo xương. 3) Vì thế chân vung lên.","en":"Three boxes: 1) Muscles hold the bones. 2) They tighten and pull. 3) So the leg swings up."}}),
        q("s2-bm-muscles-tt6", "s2-bones-muscles", 2,
          {"vi":"Ngày nào Nam cũng đi bộ tới trường. Nếu mấy tháng liền Nam chỉ ngồi, cơ chân thế nào?","en":"Nam walks to school every day. If Nam only sat for months, what about the leg muscles?"},
          {"vi":"Yếu dần đi","en":"They get weaker"},
          [{"vi":"Khoẻ hơn vì được nghỉ","en":"Stronger, from the rest","loi":{"vi":"Nghỉ một đêm và nghỉ mấy tháng có giống nhau không?","en":"Is resting for a night the same as resting for months?"}},
            {"vi":"Vẫn khoẻ như cũ","en":"Just as strong","loi":{"vi":"Cơ khoẻ lên là nhờ làm việc gì đều đặn?","en":"What does a muscle need to do often to be strong?"}}],
          {"vi":"Cơ cần được vận động đều. Lâu không dùng thì cơ yếu đi.","en":"Muscles need regular movement. If they are not used for long, they get weak."}),
        q("s2-bm-muscles-tt7", "s2-bones-muscles", 0,
          {"vi":"Cơ mặt trước cánh tay của Lan đang co ngắn và phồng lên. Lan đang làm gì?","en":"The front muscle of Lan’s upper arm is short and bulging. What is Lan doing?"},
          {"vi":"Gập tay nâng cốc nước","en":"Lifting a cup to drink"},
          [{"vi":"Duỗi tay chỉ ra xa","en":"Pointing far away","loi":{"vi":"Con duỗi thẳng tay rồi sờ bắp tay. Nó phồng hay xẹp?","en":"Hold your arm straight and feel the muscle. Is it bulging or flat?"}},
            {"vi":"Buông thõng hai tay","en":"Letting both arms hang","loi":{"vi":"Con thả lỏng tay rồi sờ bắp tay xem.","en":"Let your arm hang loose and feel the muscle."}}],
          {"vi":"Khi gập tay, cơ mặt trước co ngắn, phồng lên và kéo cẳng tay lại.","en":"When the arm bends, the front muscle shortens, bulges and pulls the lower arm up."}),
        q("s2-bm-muscles-tt8", "s2-bones-muscles", 1,
          {"vi":"Con muốn cả cơ tay lẫn cơ chân cùng làm việc nhiều. Chọn trò nào trong bảng?","en":"You want both arm and leg muscles to work hard. Which game do you choose?"},
          {"vi":"Nhảy dây","en":"Skipping"},
          [{"vi":"Đá cầu","en":"Kick the shuttle","loi":{"vi":"Trò này cơ chân làm nhiều. Còn cơ tay thì sao?","en":"The legs work hard here. What about the arms?"}},
            {"vi":"Ô ăn quan","en":"Pebble game","loi":{"vi":"Khi chơi trò này, chân con làm gì?","en":"What are your legs doing in this game?"}}],
          {"vi":"Nhảy dây thì tay quay dây, chân bật lên, nên cả hai cùng làm việc.","en":"When skipping, arms turn the rope and legs jump, so both work."},
          {"loai":"bang","cot":[{"vi":"Trò chơi","en":"Game"},{"vi":"Cách chơi","en":"How"}],"hang":[[{"vi":"Đá cầu","en":"Shuttle"},{"vi":"tâng cầu","en":"kick it up"}],[{"vi":"Ô ăn quan","en":"Pebbles"},{"vi":"rải sỏi","en":"drop them"}],[{"vi":"Nhảy dây","en":"Skipping"},{"vi":"quay và bật","en":"turn, jump"}]],"alt":{"vi":"Bảng ba trò chơi: đá cầu, chân tâng cầu; ô ăn quan, tay rải sỏi; nhảy dây, quay dây rồi bật.","en":"Table of three games: kick the shuttle, kick it up; pebble game, drop pebbles; skipping, turn the rope and jump."}})
      ]
    },
    {
      id: "tnxh2-tl-ho-hap", title: {"vi":"Tự nhiên và Xã hội 2 · Tìm chỗ nhầm, đổi một điều: hít thở","en":"Nature and Society 2 · Spot the slip, change one thing: breathing"}, goal: GOAL,
      levels: [
        lv("s2-br-air", "Đường đi của không khí và hai lá phổi", "The path of air and the two lungs"),
        lv("s2-br-care", "Nhịp thở và giữ gìn đường thở", "Breathing pace and caring for the airways")
      ],
      questions: [
        q("s2-br-air-tt5", "s2-breathing", 2,
          {"vi":"Kiên kể đường đi của không khí khi hít vào, như hình. Kiên nghĩ đúng chưa?","en":"Kien tells where air goes when we breathe in, as shown. Is it right?"},
          {"vi":"Nhầm ở ô 2","en":"Box 2 is wrong"},
          [{"vi":"Đúng cả ba ô","en":"All three are right","loi":{"vi":"Con hít vào nhẹ và đặt tay lên ngực. Chỗ nào phồng lên?","en":"Breathe in gently with a hand on your chest. What rises?"}},
            {"vi":"Nhầm ở ô 1","en":"Box 1 is wrong","loi":{"vi":"Con để tay gần mũi rồi thở. Có thấy luồng khí không?","en":"Hold a hand near your nose and breathe. Do you feel air?"}}],
          {"vi":"Từ mũi, không khí xuống khí quản rồi vào phổi. Dạ dày là chỗ của thức ăn.","en":"From the nose, air goes down the windpipe to the lungs. The stomach is for food."},
          {"loai":"day","o":[{"vi":"1) Không khí vào mũi","en":"1) Air goes in the nose"},{"vi":"2) Rồi xuống dạ dày","en":"2) Then to the stomach"},{"vi":"3) Rồi vào hai lá phổi","en":"3) Then to both lungs"}],"alt":{"vi":"Ba ô: 1) Không khí vào mũi. 2) Rồi xuống dạ dày. 3) Rồi vào hai lá phổi.","en":"Three boxes: 1) Air goes in the nose. 2) Then to the stomach. 3) Then to both lungs."}}),
        q("s2-br-air-tt6", "s2-breathing", 0,
          {"vi":"Hôm nay con nghẹt mũi nên phải thở tạm bằng miệng. Không khí hít vào sẽ đi tới đâu?","en":"Your nose is blocked today, so you breathe through your mouth. Where does the air go?"},
          {"vi":"Vẫn tới hai lá phổi","en":"Still to the lungs"},
          [{"vi":"Xuống dạ dày như cơm","en":"To the stomach, like rice","loi":{"vi":"Thở bằng miệng thì ngực có còn phồng lên không?","en":"When you breathe through your mouth, does your chest still rise?"}},
            {"vi":"Chỉ ở trong miệng","en":"It stays in the mouth","loi":{"vi":"Cơ thể cần không khí ở chỗ nào?","en":"Where does the body need the air?"}}],
          {"vi":"Mũi hay miệng chỉ là cửa vào. Sau đó không khí vẫn qua khí quản tới phổi.","en":"Nose or mouth is only the way in. Then air still goes down the windpipe to the lungs."}),
        q("s2-br-air-tt7", "s2-breathing", 1,
          {"vi":"Không khí vừa rời phổi và đang ở trong khí quản. Lúc này con đang làm gì?","en":"Air has just left the lungs and is in the windpipe. What are you doing now?"},
          {"vi":"Đang thở ra","en":"Breathing out"},
          [{"vi":"Đang hít vào","en":"Breathing in","loi":{"vi":"Con lấy ngón tay vẽ đường đi từ phổi. Nó đi lên hay đi xuống?","en":"Trace the way from the lungs with a finger. Is it going up or down?"}},
            {"vi":"Đang nuốt nước","en":"Swallowing water","loi":{"vi":"Nước uống có đi ra từ phổi không?","en":"Does the water we drink come out of the lungs?"}}],
          {"vi":"Từ phổi lên khí quản rồi ra mũi là đường thở ra.","en":"From the lungs up the windpipe and out of the nose is the way out."}),
        q("s2-br-air-tt8", "s2-breathing", 2,
          {"vi":"Vì sao không nên vừa ăn vừa cười đùa?","en":"Why should we not laugh and play while eating?"},
          {"vi":"Thức ăn lạc vào khí quản","en":"Food may enter the windpipe"},
          [{"vi":"Không khí tràn vào dạ dày","en":"Air fills the stomach","loi":{"vi":"Con hay bị ho sặc khi ăn. Ho là để đẩy vật lạ ra khỏi đâu?","en":"You may cough and choke. Coughing pushes things out of where?"}},
            {"vi":"Hai lá phổi bị no","en":"The lungs get full","loi":{"vi":"Bộ phận nào chứa thức ăn, phổi hay dạ dày?","en":"Which one holds food, the lungs or the stomach?"}}],
          {"vi":"Cười đùa thì đường thở mở ra, thức ăn dễ lạc vào làm con bị sặc.","en":"When we laugh, the airway is open, so food may slip in and make us choke."}),
        q("s2-br-care-tt5", "s2-breathing", 1,
          {"vi":"Đi qua chỗ đang xây nhà, Vy làm như hình. Vy nghĩ đúng chưa?","en":"Walking past a building site, Vy does as shown. Is it right?"},
          {"vi":"Nhầm ở ô 3","en":"Box 3 is wrong"},
          [{"vi":"Đúng cả ba ô","en":"All three are right","loi":{"vi":"Hít sâu ở chỗ này thì cái gì vào mũi nhiều hơn?","en":"If you breathe deeply here, what else gets into your nose?"}},
            {"vi":"Nhầm ở ô 2","en":"Box 2 is wrong","loi":{"vi":"Bụi vào người theo đường nào? Che chỗ ấy có ích không?","en":"How does dust get in? Does covering that place help?"}}],
          {"vi":"Chỗ nhiều bụi thì thở nhẹ và đi qua, không hít sâu, để bụi khỏi vào phổi.","en":"In a dusty place, breathe gently and move on, so less dust gets into the lungs."},
          {"loai":"day","o":[{"vi":"1) Chỗ này nhiều bụi","en":"1) It is dusty here"},{"vi":"2) Đeo khẩu trang kín mũi","en":"2) Mask over the nose"},{"vi":"3) Dừng lại hít thật sâu","en":"3) Stop, breathe in deeply"}],"alt":{"vi":"Ba ô: 1) Chỗ này nhiều bụi. 2) Đeo khẩu trang kín mũi. 3) Dừng lại hít thật sâu.","en":"Three boxes: 1) It is dusty here. 2) Cover the nose with a mask. 3) Stop and breathe deeply."}}),
        q("s2-br-care-tt6", "s2-breathing", 0,
          {"vi":"Mọi hôm nhà mình quét khô. Hôm nay lau sàn bằng khăn ẩm. Bụi bay lên thế nào?","en":"We usually sweep the dry floor. Today we wipe it with a damp cloth. What about the dust?"},
          {"vi":"Bay lên ít hơn","en":"Less dust flies up"},
          [{"vi":"Bay lên nhiều hơn","en":"More dust flies up","loi":{"vi":"Bụi gặp nước thì nhẹ đi hay dính lại?","en":"When dust gets wet, does it float or stick?"}},
            {"vi":"Vẫn bay như mọi hôm","en":"The same as before","loi":{"vi":"Lau xong, con nhìn chiếc khăn. Trên khăn có gì?","en":"After wiping, look at the cloth. What is on it?"}}],
          {"vi":"Bụi dính vào khăn ẩm nên bay ít hơn, mọi người thở dễ chịu hơn.","en":"Dust sticks to the damp cloth, so less flies up and the air is cleaner."}),
        q("s2-br-care-tt7", "s2-breathing", 2,
          {"vi":"Biểu đồ ghi nhịp thở của Hùng. Có một lúc Hùng thở 30 nhịp một phút. Lúc ấy Hùng làm gì?","en":"The chart shows Hung’s breathing. One time it is 30 breaths a minute. What is Hung doing?"},
          {"vi":"Đi bộ nhanh","en":"Walking fast"},
          [{"vi":"Nằm nghỉ trưa","en":"Having a nap","loi":{"vi":"Số nhịp này nhiều hơn hay ít hơn lúc ngồi yên?","en":"Is this more or less than when sitting still?"}},
            {"vi":"Chạy đua hết sức","en":"Racing at full speed","loi":{"vi":"Chạy đua thì mệt hơn hay đỡ mệt hơn nhảy dây?","en":"Is racing more tiring or less tiring than skipping?"}}],
          {"vi":"30 nằm giữa 20 và 40, nên hợp với việc vừa phải như đi bộ nhanh.","en":"30 is between 20 and 40, so it fits something in between, like walking fast."},
          {"loai":"cot","donVi":{"vi":"nhịp một phút","en":"breaths a minute"},"vach":10,"cot":[{"so":20,"nhan":{"vi":"Ngồi yên","en":"Sitting"}},{"so":40,"nhan":{"vi":"Nhảy dây","en":"Skipping"}}],"alt":{"vi":"Biểu đồ cột nhịp thở một phút: ngồi yên 20, nhảy dây 40.","en":"Bar chart of breaths a minute: sitting still 20, skipping 40."}}),
        q("s2-br-care-tt8", "s2-breathing", 1,
          {"vi":"Đang chạy chơi, con thấy khó thở và tức ngực. Con nên làm gì?","en":"While running about, you find it hard to breathe and your chest feels tight. What do you do?"},
          {"vi":"Dừng lại, báo cô giáo","en":"Stop and tell the teacher"},
          [{"vi":"Ngồi nghỉ, không nói ai","en":"Rest and tell no one","loi":{"vi":"Nếu lát nữa con vẫn khó thở thì ai biết mà giúp?","en":"If it is still hard to breathe later, who will know to help?"}},
            {"vi":"Chạy chậm lại cho xong","en":"Slow down and finish","loi":{"vi":"Cơ thể đang cần chạy tiếp hay cần nghỉ?","en":"Does your body need to go on or to rest?"}}],
          {"vi":"Khó thở, tức ngực thì dừng ngay và báo người lớn để được giúp.","en":"If it is hard to breathe, stop at once and tell an adult so they can help."})
      ]
    },
    {
      id: "tnxh2-tl-bai-tiet", title: {"vi":"Tự nhiên và Xã hội 2 · Tìm chỗ nhầm, đổi một điều: cơ quan bài tiết nước tiểu","en":"Nature and Society 2 · Spot the slip, change one thing: the urinary organs"}, goal: GOAL,
      levels: [
        lv("s2-ur-organs", "Biết các bộ phận tạo ra và đưa nước tiểu ra ngoài", "Knowing the organs that make and carry urine"),
        lv("s2-ur-care", "Giữ sạch, uống đủ nước và không nhịn tiểu", "Staying clean, drinking enough and not holding on")
      ],
      questions: [
        q("s2-ur-organs-tt5", "s2-urinary", 0,
          {"vi":"Linh kể nước tiểu từ đâu mà có, như hình. Linh nghĩ đúng chưa?","en":"Linh tells where urine comes from, as shown. Is it right?"},
          {"vi":"Đúng cả ba ô","en":"All three are right"},
          [{"vi":"Nhầm ở ô 1","en":"Box 1 is wrong","loi":{"vi":"Bộ phận nào giống cái rây, giữ chất tốt và bỏ chất thải?","en":"Which part is like a sieve, keeping good things and removing waste?"}},
            {"vi":"Nhầm ở ô 3","en":"Box 3 is wrong","loi":{"vi":"Vì sao con không phải đi tiểu suốt cả ngày?","en":"Why do you not need the toilet all day long?"}}],
          {"vi":"Thận lọc máu tạo ra nước tiểu, nước tiểu theo ống dẫn xuống bóng đái.","en":"The kidneys filter blood and make urine, which goes down the tubes to the bladder."},
          {"loai":"day","o":[{"vi":"1) Hai thận lọc máu","en":"1) Kidneys filter the blood"},{"vi":"2) Nước tiểu theo ống xuống","en":"2) Urine goes down tubes"},{"vi":"3) Bóng đái chứa tạm","en":"3) The bladder stores it"}],"alt":{"vi":"Ba ô: 1) Hai thận lọc máu. 2) Nước tiểu theo ống xuống. 3) Bóng đái chứa tạm.","en":"Three boxes: 1) Two kidneys filter blood. 2) Urine goes down tubes. 3) The bladder stores it."}}),
        q("s2-ur-organs-tt6", "s2-urinary", 2,
          {"vi":"Mô hình dùng hai ống hút làm ống dẫn nước tiểu. Ống hút bị gập thì nước không tới được đâu?","en":"A model uses two straws as the tubes for urine. If the straws are bent shut, where can water not go?"},
          {"vi":"Bóng đái","en":"The bladder"},
          [{"vi":"Hai quả thận","en":"The two kidneys","loi":{"vi":"Trong cơ thể, thận nằm trước hay nằm sau ống dẫn?","en":"In the body, do the kidneys come before or after the tubes?"}},
            {"vi":"Chỗ nào cũng tới được","en":"It can go everywhere","loi":{"vi":"Con bóp chặt một ống hút rồi thử hút nước xem.","en":"Pinch a straw shut and try to drink through it."}}],
          {"vi":"Nước tiểu từ thận theo ống dẫn xuống bóng đái. Ống gập thì bóng đái không có nước.","en":"Urine goes from the kidneys down the tubes to the bladder. Bent tubes stop it."}),
        q("s2-ur-organs-tt7", "s2-urinary", 1,
          {"vi":"Đố con: bộ phận bài tiết nào có một đôi mà không lọc máu?","en":"A riddle: which urinary part comes as a pair but does not filter blood?"},
          {"vi":"Hai ống dẫn nước tiểu","en":"The two tubes"},
          [{"vi":"Hai quả thận","en":"The two kidneys","loi":{"vi":"Bộ phận này có một đôi. Nó làm việc gì?","en":"This one is a pair. What is its job?"}},
            {"vi":"Bóng đái","en":"The bladder","loi":{"vi":"Trong người con có mấy cái này?","en":"How many of these do you have?"}}],
          {"vi":"Thận và ống dẫn đều có đôi. Thận lọc máu, còn ống dẫn chỉ đưa nước tiểu xuống.","en":"Kidneys and tubes both come in pairs. Kidneys filter; the tubes only carry urine down."}),
        q("s2-ur-organs-tt8", "s2-urinary", 0,
          {"vi":"Tổ con nặn đất làm mô hình cơ quan bài tiết nước tiểu. Cần nặn những gì?","en":"Your group makes a clay model of the urinary organs. What do you need?"},
          {"vi":"Hai thận, một bóng đái","en":"Two kidneys, one bladder"},
          [{"vi":"Một thận, hai bóng đái","en":"One kidney, two bladders","loi":{"vi":"Bộ phận nào nằm ở hai bên lưng?","en":"Which part is on both sides of the back?"}},
            {"vi":"Hai thận, hai bóng đái","en":"Two kidneys, two bladders","loi":{"vi":"Hai ống dẫn đi xuống rồi gặp nhau ở mấy chỗ?","en":"The two tubes go down. In how many places do they end?"}}],
          {"vi":"Có hai thận, hai ống dẫn cùng chảy xuống một bóng đái, rồi tới ống đái.","en":"There are two kidneys and two tubes leading to one bladder, then the way out."}),
        q("s2-ur-care-tt5", "s2-urinary", 2,
          {"vi":"Đức kể việc mình làm hằng ngày như hình. Đức làm đúng chưa?","en":"Duc tells what they do every day, as shown. Is it right?"},
          {"vi":"Nhầm ở ô 1","en":"Box 1 is wrong"},
          [{"vi":"Đúng cả ba ô","en":"All three are right","loi":{"vi":"Cả ngày không uống gì thì lúc học con thấy thế nào?","en":"If you drink nothing all day, how do you feel in class?"}},
            {"vi":"Nhầm ở ô 2","en":"Box 2 is wrong","loi":{"vi":"Nhịn lâu thì bụng dưới của con thấy thế nào?","en":"If you hold on for long, how does your tummy feel?"}}],
          {"vi":"Nên uống đều trong ngày. Để tới tối mới uống dồn thì ban ngày cơ thể thiếu nước.","en":"Drink through the day. If you leave it all to the evening, your body lacks water in the day."},
          {"loai":"day","o":[{"vi":"1) Tới tối mới uống nước","en":"1) Drink only at night"},{"vi":"2) Buồn tiểu thì đi ngay","en":"2) Go when you need to"},{"vi":"3) Đi xong thì rửa tay","en":"3) Then wash your hands"}],"alt":{"vi":"Ba ô: 1) Để tới tối mới uống nước. 2) Buồn tiểu thì đi ngay. 3) Đi xong thì rửa tay.","en":"Three boxes: 1) Drink only in the evening. 2) Go to the toilet at once. 3) Then wash hands."}}),
        q("s2-ur-care-tt6", "s2-urinary", 1,
          {"vi":"Mọi hôm My uống nước đều cả ngày. Hôm nay My dồn hết vào lúc sắp ngủ. Điều gì dễ xảy ra?","en":"My usually drinks all through the day. Today My drinks it all just before bed. What may happen?"},
          {"vi":"Đêm phải dậy đi tiểu","en":"Waking up to use the toilet"},
          [{"vi":"Cả ngày không thấy khát","en":"Not feeling thirsty all day","loi":{"vi":"Ban ngày hôm nay My có uống gì không?","en":"Did My drink anything in the daytime today?"}},
            {"vi":"Thận nghỉ cả đêm","en":"The kidneys rest all night","loi":{"vi":"Khi con ngủ, cơ thể có ngừng làm việc không?","en":"When you sleep, does your body stop working?"}}],
          {"vi":"Uống nhiều thì thận tạo nhiều nước tiểu, nên bóng đái đầy giữa đêm.","en":"Drinking a lot makes more urine, so the bladder fills up in the night."}),
        q("s2-ur-care-tt7", "s2-urinary", 0,
          {"vi":"Bảng ghi thói quen của ba bạn. Bạn nào làm đúng cả hai điều?","en":"The table shows the habits of three children. Who does both things well?"},
          {"vi":"Bạn Chi","en":"Chi"},
          [{"vi":"Bạn An","en":"An","loi":{"vi":"Bạn này làm tốt một điều. Còn điều kia thì sao?","en":"This child does one thing well. What about the other?"}},
            {"vi":"Bạn Bình","en":"Binh","loi":{"vi":"Con đọc cả hai cột của bạn này rồi nghĩ lại.","en":"Read both columns for this child and think again."}}],
          {"vi":"Chi vừa uống đều trong ngày vừa không nhịn tiểu.","en":"Chi drinks through the day and does not hold on."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Child"},{"vi":"Uống","en":"Drinks"},{"vi":"Buồn tiểu","en":"Toilet"}],"hang":[["An",{"vi":"đều","en":"often"},{"vi":"nhịn lâu","en":"holds on"}],[{"vi":"Bình","en":"Binh"},{"vi":"rất ít","en":"little"},{"vi":"đi ngay","en":"at once"}],["Chi",{"vi":"đều","en":"often"},{"vi":"đi ngay","en":"at once"}]],"alt":{"vi":"Bảng thói quen: An uống đều, nhịn tiểu lâu; Bình uống rất ít, đi tiểu ngay; Chi uống đều, đi tiểu ngay.","en":"Table of habits: An drinks often, holds on; Binh drinks little, goes at once; Chi drinks often, goes at once."}}),
        q("s2-ur-care-tt8", "s2-urinary", 2,
          {"vi":"Còn 5 phút nữa là vào giờ kiểm tra. Con thấy hơi buồn đi tiểu. Con làm gì?","en":"A test starts in 5 minutes. You feel you need the toilet a little. What do you do?"},
          {"vi":"Đi vệ sinh ngay bây giờ","en":"Go to the toilet now"},
          [{"vi":"Chờ làm xong bài kiểm tra","en":"Wait until after the test","loi":{"vi":"Lát nữa buồn nhiều hơn thì con có làm bài được không?","en":"If you need it more later, can you do the test well?"}},
            {"vi":"Ngồi ôn thêm 5 phút","en":"Study for 5 more minutes","loi":{"vi":"Hết 5 phút ấy thì con còn lúc nào để đi?","en":"After those 5 minutes, when can you go?"}}],
          {"vi":"Đi ngay lúc còn giờ thì không phải nhịn, lại yên tâm làm bài.","en":"Going while there is time means no holding on, and a calm test."})
      ]
    },
    {
      id: "tnxh2-tl-mua-sam", title: {"vi":"Tự nhiên và Xã hội 2 · Tìm chỗ nhầm, đổi một điều: mua sắm","en":"Nature and Society 2 · Spot the slip, change one thing: shopping"}, goal: GOAL,
      levels: [
        lv("s2-sh-order", "Mua bán đúng thứ tự và chọn đồ cần trước", "Buying in the right order and putting needs first"),
        lv("s2-sh-select", "Xem hạn dùng, bao bì và giá trước khi mua", "Checking date, pack and price before buying")
      ],
      questions: [
        q("s2-sh-order-tt5", "s2-shopping", 1,
          {"vi":"Quân kể các bước mua hộp màu cùng mẹ như hình. Quân làm đúng chưa?","en":"Quan tells the steps of buying paints with Mum, as shown. Is it right?"},
          {"vi":"Nhầm ở ô 2","en":"Box 2 is wrong"},
          [{"vi":"Đúng cả ba ô","en":"All three are right","loi":{"vi":"Đồ trên kệ là của ai khi mình chưa ra quầy?","en":"Whose are the things on the shelf before we get to the till?"}},
            {"vi":"Nhầm ở ô 1","en":"Box 1 is wrong","loi":{"vi":"Mua món đang cần dùng là việc nên hay không nên?","en":"Is it good to buy the thing you need?"}}],
          {"vi":"Chưa trả tiền thì hộp màu còn là của cửa hàng. Trả tiền xong mới cất vào cặp.","en":"Before paying, the paints belong to the shop. Pay first, then put them in the bag."},
          {"loai":"day","o":[{"vi":"1) Chọn hộp màu đang cần","en":"1) Pick the paints you need"},{"vi":"2) Cất luôn vào cặp","en":"2) Put them in the bag"},{"vi":"3) Ra quầy trả tiền","en":"3) Go to the till and pay"}],"alt":{"vi":"Ba ô: 1) Chọn hộp màu đang cần. 2) Cất luôn vào cặp. 3) Ra quầy trả tiền.","en":"Three boxes: 1) Pick the paints you need. 2) Put them in the bag. 3) Go to the till and pay."}}),
        q("s2-sh-order-tt6", "s2-shopping", 2,
          {"vi":"Bảng ghi đồ ở nhà. Hôm nay gãy mất 1 thước và 1 bút chì. Nên mua món nào trước?","en":"The table shows things at home. Today 1 ruler and 1 pencil broke. Which should you buy first?"},
          {"vi":"Thước kẻ","en":"A ruler"},
          [{"vi":"Bút chì","en":"A pencil","loi":{"vi":"Gãy một cái rồi thì ở nhà còn cái nào để dùng không?","en":"One broke. Is there any left at home to use?"}},
            {"vi":"Ô tô nhỏ","en":"A toy car","loi":{"vi":"Món này cần để học hay chỉ là món con thích?","en":"Do you need this for school, or do you just like it?"}}],
          {"vi":"Thước có 1 cái, gãy là hết. Bút chì có 4 cái, gãy 1 vẫn còn 3.","en":"There was 1 ruler and now there is none. There were 4 pencils and 3 are left."},
          {"loai":"bang","cot":[{"vi":"Đồ","en":"Thing"},{"vi":"Ở nhà có","en":"At home"}],"hang":[[{"vi":"Thước kẻ","en":"Ruler"},"1"],[{"vi":"Bút chì","en":"Pencil"},"4"],[{"vi":"Ô tô nhỏ","en":"Toy car"},"0"]],"alt":{"vi":"Bảng đồ ở nhà: thước kẻ 1 cái, bút chì 4 cái, ô tô nhỏ 0 cái.","en":"Table of things at home: ruler 1, pencils 4, toy cars 0."}}),
        q("s2-sh-order-tt7", "s2-shopping", 0,
          {"vi":"Mỗi hình là 10 nghìn đồng. Nhà có 60 nghìn, cần mua sữa trước. Sau đó còn đủ mua gì?","en":"Each picture is 10 thousand dong. We have 60 thousand and need milk first. What else can we buy?"},
          {"vi":"Hộp bút","en":"The pencil case"},
          [{"vi":"Cái ba lô","en":"The backpack","loi":{"vi":"Con che số hình tiền sữa đi. Còn lại mấy hình?","en":"Cover the pictures for the milk. How many are left from 6?"}},
            {"vi":"Cả hai món","en":"Both things","loi":{"vi":"Con cộng tiền ba món xem có quá 60 nghìn không.","en":"Add up all three. Is it more than 60 thousand?"}}],
          {"vi":"Mua sữa hết 40 nghìn, còn 60 − 40 = 20 nghìn, vừa đủ mua hộp bút.","en":"Milk costs 40 thousand, so 60 − 40 = 20 thousand is left, just enough for the pencil case."},
          {"loai":"tranh","moiHinh":10,"vat":{"vi":"nghìn đồng","en":"thousand dong"},"hang":[{"soHinh":4,"nhan":{"vi":"Sữa","en":"Milk"}},{"soHinh":2,"nhan":{"vi":"Hộp bút","en":"Case"}},{"soHinh":5,"nhan":{"vi":"Ba lô","en":"Bag"}}],"alt":{"vi":"Biểu đồ tranh, mỗi hình 10 nghìn đồng: sữa 4 hình, hộp bút 2 hình, ba lô 5 hình.","en":"Picture graph, each picture is 10 thousand dong: milk 4, pencil case 2, backpack 5."}}),
        q("s2-sh-order-tt8", "s2-shopping", 1,
          {"vi":"Bố mua hai món trong bảng, đưa tờ 50 nghìn và nhận lại 10 nghìn. Con thấy tiền thừa thế nào?","en":"Dad buys both things, pays with a 50 thousand note and gets 10 thousand back. Is the change right?"},
          {"vi":"Thiếu 5 nghìn","en":"5 thousand short"},
          [{"vi":"Đủ rồi","en":"Just right","loi":{"vi":"Con cộng tiền hai món rồi cộng thêm tiền nhận lại xem.","en":"Add the two prices and the change. What do you get?"}},
            {"vi":"Thừa 5 nghìn","en":"5 thousand too much","loi":{"vi":"Bố phải nhận lại nhiều hơn hay ít hơn 10 nghìn?","en":"Should Dad get back more than 10 thousand, or less?"}}],
          {"vi":"Hai món hết 35 nghìn, phải nhận lại 15 nghìn. Con nhắc bố hỏi lại người bán.","en":"Both cost 35 thousand, so the change is 15 thousand. Remind Dad to ask the seller."},
          {"loai":"bang","cot":[{"vi":"Món","en":"Item"},{"vi":"Giá (nghìn)","en":"Thousands"}],"hang":[[{"vi":"Bó rau","en":"Greens"},"15"],[{"vi":"Hộp đậu","en":"Tofu"},"20"]],"alt":{"vi":"Bảng giá: bó rau 15 nghìn, hộp đậu 20 nghìn.","en":"Price table: greens 15 thousand, box of tofu 20 thousand."}}),
        q("s2-sh-select-tt5", "s2-shopping", 2,
          {"vi":"Có hai gói bánh cùng loại. Mai chọn như hình. Mai nghĩ đúng chưa?","en":"There are two packs of the same biscuits. Mai chooses as shown. Is it right?"},
          {"vi":"Đúng cả ba ô","en":"All three are right"},
          [{"vi":"Nhầm ở ô 2","en":"Box 2 is wrong","loi":{"vi":"Vỏ gói bánh rách một chút thì có gì lọt vào được không?","en":"If the pack has a small tear, can anything get in?"}},
            {"vi":"Nhầm ở ô 3","en":"Box 3 is wrong","loi":{"vi":"Hai gói giống hệt nhau thì trả nhiều tiền hơn có lợi gì không?","en":"If both packs are just the same, is there any gain in paying more?"}}],
          {"vi":"Xem hạn, xem vỏ trước. Hai gói tốt như nhau thì chọn gói rẻ hơn.","en":"Check the date and the pack first. If both are just as good, take the cheaper one."},
          {"loai":"day","o":[{"vi":"1) Cả hai gói còn hạn","en":"1) Both are in date"},{"vi":"2) Cả hai gói vỏ nguyên","en":"2) Both packs are whole"},{"vi":"3) Chọn gói rẻ hơn","en":"3) Take the cheaper one"}],"alt":{"vi":"Ba ô: 1) Cả hai gói còn hạn. 2) Cả hai gói vỏ nguyên. 3) Chọn gói rẻ hơn.","en":"Three boxes: 1) Both are in date. 2) Both packs are whole. 3) Take the cheaper one."}}),
        q("s2-sh-select-tt6", "s2-shopping", 0,
          {"vi":"Hộp bánh vẫn thế, chỉ thay vỏ mới in hình siêu nhân. Bánh bên trong có tốt hơn không?","en":"The biscuits are the same, but the new box has a superhero on it. Are the biscuits better?"},
          {"vi":"Không, chỉ vỏ đổi","en":"No, only the box changed"},
          [{"vi":"Có, vỏ đẹp thì ngon","en":"Yes, a nice box is tastier","loi":{"vi":"Con ăn bánh hay ăn vỏ hộp? Phần nào đã đổi?","en":"Do you eat the biscuits or the box? Which part changed?"}},
            {"vi":"Có, vỏ mới thì lâu hỏng","en":"Yes, a new box keeps longer","loi":{"vi":"Muốn biết bánh dùng được tới lúc nào thì con tìm gì trên hộp?","en":"What do you look for on the box to know how long it keeps?"}}],
          {"vi":"Hình trên vỏ không làm bánh tốt lên. Vẫn phải xem hạn dùng và vỏ còn nguyên.","en":"A picture does not make biscuits better. Still check the date and that the box is whole."}),
        q("s2-sh-select-tt7", "s2-shopping", 1,
          {"vi":"Đang tháng 11. Mẹ chọn hộp mứt 3 và bỏ hai hộp kia. Vì sao mẹ bỏ hộp 2?","en":"It is November. Mum picks jam 3 and leaves the others. Why does Mum leave jam 2?"},
          {"vi":"Vì vỏ bị rách","en":"Its pack is torn"},
          [{"vi":"Vì đã hết hạn","en":"It is out of date","loi":{"vi":"Tháng ghi ở hộp 2 đã qua chưa?","en":"Has the month on jam 2 passed yet?"}},
            {"vi":"Vì hạn còn quá dài","en":"Its date is too far off","loi":{"vi":"Hộp 3 có cùng hạn mà mẹ vẫn chọn. Vậy hạn có phải lí do không?","en":"Jam 3 has the same date and Mum picks it. Is the date the reason?"}}],
          {"vi":"Hộp 2 và hộp 3 cùng hạn, chỉ khác ở vỏ. Vỏ rách thì không nên mua.","en":"Jams 2 and 3 have the same date; only the pack differs. Do not buy a torn pack."},
          {"loai":"bang","cot":[{"vi":"Hộp","en":"Jam"},{"vi":"Hạn","en":"Use by"},{"vi":"Vỏ","en":"Pack"}],"hang":[["1",{"vi":"tháng 9","en":"Sept"},{"vi":"nguyên","en":"whole"}],["2",{"vi":"tháng 12","en":"Dec"},{"vi":"rách","en":"torn"}],["3",{"vi":"tháng 12","en":"Dec"},{"vi":"nguyên","en":"whole"}]],"alt":{"vi":"Bảng ba hộp mứt: hộp 1 hạn tháng 9, vỏ nguyên; hộp 2 hạn tháng 12, vỏ rách; hộp 3 hạn tháng 12, vỏ nguyên.","en":"Table of three jams: 1, use by September, whole; 2, use by December, torn; 3, use by December, whole."}}),
        q("s2-sh-select-tt8", "s2-shopping", 0,
          {"vi":"Đang tháng 7. Vỏ hộp sữa chua ghi như bảng. Bây giờ còn dùng được không?","en":"It is July. A yoghurt pot says what is in the table. Can we still eat it?"},
          {"vi":"Còn dùng được","en":"Yes, we can"},
          [{"vi":"Không, qua tháng 6 rồi","en":"No, June has passed","loi":{"vi":"Tháng 6 là lúc làm ra hay là lúc hết hạn?","en":"Is June when it was made or when it runs out?"}},
            {"vi":"Chưa, phải chờ tháng 9","en":"Not yet, wait for September","loi":{"vi":"Hạn dùng nghĩa là dùng trước mốc ấy hay sau mốc ấy?","en":"Does “use by” mean before that month or after it?"}}],
          {"vi":"Hạn dùng là tháng 9, bây giờ mới tháng 7 và vỏ còn nguyên nên dùng được.","en":"The use-by month is September. It is only July and the pot is whole, so we can eat it."},
          {"loai":"bang","cot":[{"vi":"Trên vỏ","en":"On the pot"},{"vi":"Ghi","en":"Says"}],"hang":[[{"vi":"Làm ra","en":"Made"},{"vi":"tháng 6","en":"June"}],[{"vi":"Hạn dùng","en":"Use by"},{"vi":"tháng 9","en":"September"}],[{"vi":"Vỏ hộp","en":"Pot"},{"vi":"còn nguyên","en":"whole"}]],"alt":{"vi":"Bảng trên vỏ sữa chua: làm ra tháng 6, hạn dùng tháng 9, vỏ còn nguyên.","en":"Table on the yoghurt pot: made in June, use by September, pot is whole."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { tnxh2: KL.tnxh2TimLoi2Drills };
})(typeof window === 'undefined' ? globalThis : window);
