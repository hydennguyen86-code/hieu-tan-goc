/* Bộ luyện Tự nhiên và Xã hội 2 cho các bài mới, phần 8: 8 kĩ năng, mỗi kĩ năng thêm 4 câu (de3 đọc hình rồi nghĩ, de4 nghĩ ngược hoặc chọn, tt3 đời thực, tt4 đổi một điều hoặc xét lời bạn), tiếp theo các phần trước.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s2-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop2-bai-moi-12.test.js.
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

  var KIND = { de3: 'explain', de4: 'compute', tt3: 'real-world', tt4: 'what-if' };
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

  KL.tnxh2BaiMoi8Drills = [
    {
      id: "tnxh2-bm-xuong-co-2", title: {"vi":"Tự nhiên và Xã hội 2 · Luyện: xương, cơ và khớp (thêm)","en":"Nature and Society 2 · Practise: bones, muscles and joints (more)"}, goal: GOAL,
      levels: [
        lv("s2-bm-structure", "Xương, khớp và việc nâng đỡ, che chở cơ thể", "Bones and joints, support and protection"),
        lv("s2-bm-muscles", "Cơ kéo xương và giữ xương, cơ khoẻ", "Muscles pulling bones, and keeping them healthy")
      ],
      questions: [
        q("s2-bm-structure-de3", "s2-bones-muscles", 1,
          {"vi":"Vì sao chân không gập được ở giữa ống chân?","en":"Why can your leg not bend in the middle of the shin?"},
          {"vi":"Ở đó không có khớp","en":"There is no joint there"},
          [{"vi":"Ở đó không có xương","en":"There is no bone there","loi":{"vi":"Con sờ nhẹ ống chân. Bên trong cứng hay mềm?","en":"Touch your shin gently. Is it hard or soft inside?"}},
            {"vi":"Ở đó da quá dày","en":"The skin is too thick there","loi":{"vi":"Hai chỗ gập được trong bảng có gì chung?","en":"What do the two places that bend have in common?"}}],
          {"vi":"Khuỷu tay và đầu gối có khớp nối hai xương nên gập được. Giữa ống chân là xương liền, cứng.","en":"Elbows and knees have joints between bones, so they bend. The shin is one long hard bone."},
          {"loai":"bang","cot":[{"vi":"Chỗ","en":"Place"},{"vi":"Gập được","en":"Can bend"}],"hang":[[{"vi":"Khuỷu tay","en":"Elbow"},{"vi":"Có","en":"Yes"}],[{"vi":"Đầu gối","en":"Knee"},{"vi":"Có","en":"Yes"}],[{"vi":"Giữa ống chân","en":"Mid shin"},{"vi":"Không","en":"No"}]],"alt":{"vi":"Bảng: khuỷu tay gập được, đầu gối gập được, giữa ống chân không gập được.","en":"Table: elbow bends, knee bends, middle of the shin does not bend."}}),
        q("s2-bm-structure-de4", "s2-bones-muscles", 0,
          {"vi":"Mũ bảo hiểm che chở đầu. Trong cơ thể, xương nào làm việc giống thế?","en":"A helmet protects your head. Which bones in your body do the same job?"},
          {"vi":"Xương sọ","en":"The skull"},
          [{"vi":"Xương sườn","en":"The ribs","loi":{"vi":"Con đặt tay lên hai bên ngực. Xương này che chở chỗ nào?","en":"Put your hands on your chest. What do these bones protect?"}},
            {"vi":"Xương chân","en":"The leg bones","loi":{"vi":"Con đứng lên. Xương này giúp con làm gì?","en":"Stand up. What do these bones help you do?"}}],
          {"vi":"Xương sọ cứng, bọc quanh não như chiếc mũ. Đội thêm mũ bảo hiểm thì đầu được che chở hơn.","en":"The skull is hard and goes around the brain like a helmet. A real helmet protects it even more."}),
        q("s2-bm-structure-tt3", "s2-bones-muscles", 2,
          {"vi":"Búp bê vải cứ ngồi là đổ. Con nên cho thêm gì vào bên trong?","en":"A cloth doll falls over when it sits. What should you put inside it?"},
          {"vi":"Một khung que cứng","en":"A frame of hard sticks"},
          [{"vi":"Thật nhiều bông mềm","en":"Lots and lots of soft cotton","loi":{"vi":"Con dựng thử một cái gối bông. Nó có đứng thẳng được lâu không?","en":"Try to stand up a soft pillow. Does it stay straight?"}},
            {"vi":"Một lớp áo thật dày","en":"A very thick coat","loi":{"vi":"Áo nằm ở ngoài. Bên trong búp bê có gì để tựa vào không?","en":"A coat is on the outside. Is there anything inside to lean on?"}}],
          {"vi":"Khung cứng nâng đỡ búp bê, giống bộ xương nâng đỡ cơ thể con.","en":"A hard frame holds up the doll, just as your bones hold up your body."}),
        q("s2-bm-structure-tt4", "s2-bones-muscles", 2,
          {"vi":"Bi quấn tấm bìa cứng quanh khuỷu tay. Bây giờ cánh tay thế nào?","en":"Bi wraps stiff card around one elbow. What is the arm like now?"},
          {"vi":"Khó gập lại","en":"Hard to bend"},
          [{"vi":"Gập dễ hơn","en":"Easier to bend","loi":{"vi":"Con thử cuộn vở quanh khuỷu tay rồi gập. Thấy sao?","en":"Roll a notebook around your elbow and try to bend. How does it feel?"}},
            {"vi":"Gập ở chỗ khác","en":"Bends somewhere else","loi":{"vi":"Ngoài khuỷu tay, giữa cẳng tay có khớp nào không?","en":"Is there a joint in the middle of your forearm?"}}],
          {"vi":"Tay gập được nhờ khớp khuỷu. Bìa cứng giữ khớp lại nên tay khó gập.","en":"The arm bends at the elbow joint. Stiff card holds the joint, so it is hard to bend."},
          {"loai":"day","o":[{"vi":"Khuỷu tay là khớp","en":"The elbow is a joint"},{"vi":"Quấn bìa cứng quanh","en":"Wrap stiff card on it"},{"vi":"Cánh tay: ?","en":"The arm: ?"}],"alt":{"vi":"Ba ô: khuỷu tay là khớp, quấn bìa cứng quanh, cánh tay thế nào chưa biết.","en":"Three boxes: the elbow is a joint, wrap stiff card on it, the arm is unknown."}}),
        q("s2-bm-muscles-de3", "s2-bones-muscles", 0,
          {"vi":"Bảng ghi việc các bạn làm hôm nay. Bạn nào chưa vận động chút nào?","en":"The table shows what the children did today. Who has not been active at all?"},
          {"vi":"Khang","en":"Khang"},
          [{"vi":"Hà","en":"Ha","loi":{"vi":"Con xem cả buổi sáng lẫn buổi chiều. Có lúc nào bạn ấy vận động không?","en":"Look at the morning and the afternoon. Was there any active time?"}},
            {"vi":"Linh","en":"Linh","loi":{"vi":"Buổi sáng bạn ấy ngồi yên. Còn buổi chiều thì sao?","en":"This child sat still in the morning. What about the afternoon?"}}],
          {"vi":"Khang ngồi xem phim rồi ngồi vẽ. Vận động mỗi ngày giúp xương và cơ khoẻ.","en":"Khang sat for a film, then sat to draw. Moving every day keeps bones and muscles strong."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Child"},{"vi":"Sáng","en":"Morning"},{"vi":"Chiều","en":"Afternoon"}],"hang":[[{"vi":"Hà","en":"Ha"},{"vi":"Đạp xe","en":"Cycle"},{"vi":"Đọc sách","en":"Read"}],["Khang",{"vi":"Xem phim","en":"Film"},{"vi":"Vẽ tranh","en":"Draw"}],["Linh",{"vi":"Xếp hình","en":"Puzzle"},{"vi":"Nhảy dây","en":"Skip"}]],"alt":{"vi":"Bảng: Hà sáng đạp xe, chiều đọc sách; Khang sáng xem phim, chiều vẽ tranh; Linh sáng xếp hình, chiều nhảy dây.","en":"Table: Ha cycles, then reads; Khang sees a film, then draws; Linh does a puzzle, then skips."}}),
        q("s2-bm-muscles-de4", "s2-bones-muscles", 1,
          {"vi":"Gập tay và duỗi tay nhờ hai cơ. Ô dấu hỏi là gì?","en":"Two muscles bend and straighten your arm. What goes in the box with the question mark?"},
          {"vi":"Co ngắn","en":"Gets short"},
          [{"vi":"Dài ra","en":"Gets long","loi":{"vi":"Hàng trên, lúc một cơ co thì cơ kia thế nào? Con so xuống hàng dưới.","en":"In the top row, one muscle shortens. What does the other do? Now look at the next row."}},
            {"vi":"Đứng yên","en":"Stays still","loi":{"vi":"Tay đang duỗi ra thì phải có cơ kéo. Cơ nào kéo lúc này?","en":"The arm is moving, so a muscle must pull. Which one pulls now?"}}],
          {"vi":"Hai cơ thay nhau làm việc. Lúc duỗi tay, cơ mặt sau co lại và kéo xương.","en":"The two muscles take turns. To straighten the arm, the back muscle shortens and pulls the bone."},
          {"loai":"bang","cot":[{"vi":"Tay","en":"Arm"},{"vi":"Cơ trước","en":"Front"},{"vi":"Cơ sau","en":"Back"}],"hang":[[{"vi":"Gập","en":"Bend"},{"vi":"Co ngắn","en":"Short"},{"vi":"Dài ra","en":"Long"}],[{"vi":"Duỗi","en":"Straight"},{"vi":"Dài ra","en":"Long"},"?"]],"alt":{"vi":"Bảng: gập tay thì cơ trước co ngắn, cơ sau dài ra; duỗi tay thì cơ trước dài ra, cơ sau chưa biết.","en":"Table: bend, front muscle short, back muscle long; straight, front muscle long, back muscle unknown."}}),
        q("s2-bm-muscles-tt3", "s2-bones-muscles", 1,
          {"vi":"Con ngồi vẽ lâu nên lưng thấy mỏi. Làm gì thì lưng đỡ mỏi?","en":"You have been sitting and drawing for a long time. Your back is tired. What helps?"},
          {"vi":"Đứng dậy, vươn vai","en":"Stand up and stretch"},
          [{"vi":"Cúi thấp hơn nữa","en":"Bend down lower","loi":{"vi":"Con cúi thấp một lúc xem. Lưng thấy dễ chịu hay căng hơn?","en":"Bend low for a moment. Does your back feel better or tighter?"}},
            {"vi":"Ngồi im thêm lúc nữa","en":"Sit still a bit longer","loi":{"vi":"Lưng mỏi vì giữ một dáng quá lâu. Vẫn dáng ấy thì có đỡ không?","en":"Your back is tired from one position. Will the same position help?"}}],
          {"vi":"Đổi dáng và đi lại một chút thì cơ lưng được nghỉ, bớt mỏi.","en":"Change your position and walk a little. Your back muscles can rest."}),
        q("s2-bm-muscles-tt4", "s2-bones-muscles", 0,
          {"vi":"Tú nói: “Tay xách được túi là nhờ cả xương lẫn cơ.” Tú đúng không?","en":"Tu says: “My arm can lift a bag because of both bones and muscles.” Is Tu right?"},
          {"vi":"Đúng, cơ kéo xương","en":"Yes, muscles pull bones"},
          [{"vi":"Sai, chỉ nhờ xương","en":"No, only bones","loi":{"vi":"Xương có tự nhúc nhích được không? Cái gì kéo nó?","en":"Can a bone move by itself? What pulls it?"}},
            {"vi":"Sai, chỉ nhờ cơ","en":"No, only muscles","loi":{"vi":"Nếu bên trong tay toàn chỗ mềm thì có giữ được cái túi không?","en":"If your arm were all soft inside, could it hold the bag?"}}],
          {"vi":"Xương cứng nâng đỡ, cơ co lại kéo xương. Thiếu một thứ thì tay không nhấc được túi.","en":"Hard bones give support and muscles pull them. Without one of these, the arm cannot lift the bag."})
      ]
    },
    {
      id: "tnxh2-bm-hit-tho-2", title: {"vi":"Tự nhiên và Xã hội 2 · Luyện: con hít thở như thế nào (thêm)","en":"Nature and Society 2 · Practise: how we breathe (more)"}, goal: GOAL,
      levels: [
        lv("s2-br-air", "Đường đi của không khí và hai lá phổi", "The path of air and the two lungs"),
        lv("s2-br-care", "Nhịp thở và giữ gìn đường thở", "Breathing pace and caring for the airways")
      ],
      questions: [
        q("s2-br-air-de3", "s2-breathing", 2,
          {"vi":"Lồng ngực đang xẹp xuống. Không khí trong khí quản sắp đi tới đâu?","en":"The chest is going down. Where is the air in the windpipe going next?"},
          {"vi":"Lên mũi","en":"Up to the nose"},
          [{"vi":"Vào phổi","en":"Into the lungs","loi":{"vi":"Không khí vào thêm thì lồng ngực phồng hay xẹp?","en":"When more air comes in, does the chest go up or down?"}},
            {"vi":"Xuống dạ dày","en":"Down to the stomach","loi":{"vi":"Dạ dày chứa thức ăn. Con đặt tay trước mũi lúc thở ra xem.","en":"The stomach holds food. Put a hand in front of your nose and breathe out."}}],
          {"vi":"Lồng ngực xẹp là đang thở ra. Không khí từ phổi qua khí quản rồi ra ngoài.","en":"When the chest goes down, you are breathing out. Air goes from the lungs, through the windpipe and out."},
          {"loai":"day","o":[{"vi":"Lồng ngực đang xẹp","en":"Chest is going down"},{"vi":"Khí ở khí quản","en":"Air is in the windpipe"},{"vi":"Sắp đi tới: ?","en":"Going next to: ?"}],"alt":{"vi":"Ba ô: lồng ngực đang xẹp, không khí ở khí quản, sắp đi tới chỗ chưa biết.","en":"Three boxes: chest is going down, air is in the windpipe, going next to an unknown place."}}),
        q("s2-br-air-de4", "s2-breathing", 2,
          {"vi":"Đố con: bảng này nói về bộ phận nào của cơ thể?","en":"A riddle: which part of the body is this table about?"},
          {"vi":"Hai lá phổi","en":"Two lungs"},
          [{"vi":"Hai quả thận","en":"Two kidneys","loi":{"vi":"Bộ phận này lọc máu. Nó có phồng lên khi con hít vào không?","en":"These clean the blood. Do they fill up when you breathe in?"}},
            {"vi":"Hai lỗ mũi","en":"Two nostrils","loi":{"vi":"Cũng có hai cái đấy. Nhưng nó ở trên mặt hay trong ngực?","en":"There are two of these too. But are they on the face or in the chest?"}}],
          {"vi":"Không khí vào đầy hai lá phổi thì lồng ngực phồng lên.","en":"When air fills the two lungs, the chest gets bigger."},
          {"loai":"bang","cot":[{"vi":"Câu hỏi","en":"Clue"},{"vi":"Trả lời","en":"Answer"}],"hang":[[{"vi":"Mấy cái","en":"How many"},"2"],[{"vi":"Ở đâu","en":"Where"},{"vi":"Trong ngực","en":"In the chest"}],[{"vi":"Lúc hít vào","en":"Breathing in"},{"vi":"Phồng lên","en":"Gets bigger"}]],"alt":{"vi":"Bảng câu đố: có 2 cái, ở trong ngực, lúc hít vào thì phồng lên.","en":"Riddle table: there are 2, in the chest, get bigger when breathing in."}}),
        q("s2-br-air-tt3", "s2-breathing", 0,
          {"vi":"Thổi vào ống hút thì hai quả bóng cùng phồng. Ống hút giống bộ phận nào?","en":"Blow into the straw and both balloons fill. Which part of the body is the straw like?"},
          {"vi":"Khí quản","en":"The windpipe"},
          [{"vi":"Lá phổi","en":"A lung","loi":{"vi":"Trong mẫu này, cái gì phồng lên và chứa không khí?","en":"In this model, what fills up and holds the air?"}},
            {"vi":"Xương sườn","en":"A rib","loi":{"vi":"Xương có cho không khí đi qua bên trong không?","en":"Does air travel along the inside of this bone?"}}],
          {"vi":"Ống hút dẫn không khí tới hai quả bóng, như khí quản dẫn không khí tới hai lá phổi.","en":"The straw takes air to the balloons, just as the windpipe takes air to the lungs."},
          {"loai":"bang","cot":[{"vi":"Đồ làm mẫu","en":"Model"},{"vi":"Giống","en":"Is like"}],"hang":[[{"vi":"Hai quả bóng","en":"Two balloons"},{"vi":"Hai lá phổi","en":"Two lungs"}],[{"vi":"Ống hút","en":"Straw"},"?"]],"alt":{"vi":"Bảng: hai quả bóng giống hai lá phổi, ống hút giống bộ phận chưa biết.","en":"Table: two balloons are like two lungs, the straw is like an unknown part."}}),
        q("s2-br-air-tt4", "s2-breathing", 1,
          {"vi":"Hình vẽ lúc hít vào. Hoa nói: “Thở ra thì đi ngược lại.” Hoa đúng không?","en":"The picture shows breathing in. Hoa says: “Breathing out goes the other way.” Is Hoa right?"},
          {"vi":"Đúng, từ phổi ra mũi","en":"Yes, from lungs to nose"},
          [{"vi":"Sai, vẫn đi xuống phổi","en":"No, still down to the lungs","loi":{"vi":"Con đặt tay trước mũi rồi thở ra. Tay thấy gì?","en":"Put a hand in front of your nose. Breathe out. What do you feel?"}},
            {"vi":"Sai, đi xuống bụng","en":"No, down to the tummy","loi":{"vi":"Bụng có dạ dày chứa thức ăn. Không khí thở ra có ở lại đó không?","en":"The tummy has the stomach for food. Does the air you breathe out stay there?"}}],
          {"vi":"Thở ra: phổi, khí quản, rồi mũi. Vẫn những bộ phận ấy, chỉ đổi chiều.","en":"Breathing out: lungs, windpipe, nose. The parts are the same. Only the direction changes."},
          {"loai":"day","o":[{"vi":"Mũi","en":"Nose"},{"vi":"Khí quản","en":"Windpipe"},{"vi":"Hai lá phổi","en":"Two lungs"}],"alt":{"vi":"Ba ô khi hít vào: mũi, khí quản, hai lá phổi.","en":"Three boxes for breathing in: nose, windpipe, two lungs."}}),
        q("s2-br-care-de3", "s2-breathing", 1,
          {"vi":"Nam đếm nhịp thở lúc đọc sách, đi bộ và nhảy dây. Cột nào là lúc nhảy dây?","en":"Nam counts breaths while reading, walking and skipping. Which bar is for skipping?"},
          {"vi":"Cột B","en":"Bar B"},
          [{"vi":"Cột A","en":"Bar A","loi":{"vi":"Ngồi đọc và nhảy dây, lúc nào con thở nhanh hơn?","en":"Reading or skipping: when do you breathe faster?"}},
            {"vi":"Cột C","en":"Bar C","loi":{"vi":"Có cột nào cao hơn cột này không? Việc nào mệt nhất?","en":"Is any bar taller than this one? Which activity is the hardest?"}}],
          {"vi":"Vận động càng mạnh thì thở càng nhanh. Nhảy dây mệt nhất nên là cột cao nhất.","en":"The harder you move, the faster you breathe. Skipping is the hardest, so it is the tallest bar."},
          {"loai":"cot","donVi":{"vi":"nhịp","en":"breaths"},"vach":5,"cot":[{"so":20,"nhan":{"vi":"A","en":"A"}},{"so":35,"nhan":{"vi":"B","en":"B"}},{"so":25,"nhan":{"vi":"C","en":"C"}}],"alt":{"vi":"Biểu đồ cột số nhịp thở Nam tự đếm trong 1 phút: A 20, B 35, C 25.","en":"Bar chart of breaths Nam counts in 1 minute: A 20, B 35, C 25."}}),
        q("s2-br-care-de4", "s2-breathing", 0,
          {"vi":"Nam chạy xong rồi ngồi nghỉ một lúc lâu. Nhịp thở về gần số nào?","en":"Nam runs, then rests for a long time. Which number does the breathing go back to?"},
          {"vi":"Gần 20 nhịp","en":"About 20 breaths"},
          [{"vi":"Gần 35 nhịp","en":"About 35 breaths","loi":{"vi":"Đó là lúc đang chạy. Nghỉ lâu rồi thì có thở nhanh như thế nữa không?","en":"That is while running. After a long rest, is it still that fast?"}},
            {"vi":"Gần 50 nhịp","en":"About 50 breaths","loi":{"vi":"Ngồi nghỉ thì thở nhanh hơn lúc chạy à?","en":"Do you breathe faster at rest than when you run?"}}],
          {"vi":"Nghỉ một lúc thì nhịp thở chậm dần, về gần như lúc ngồi đọc.","en":"After a rest, breathing slows down. It goes back to about the same as when reading."},
          {"loai":"bang","cot":[{"vi":"Lúc","en":"Time"},{"vi":"Nhịp thở","en":"Breaths"}],"hang":[[{"vi":"Ngồi đọc","en":"Reading"},"20"],[{"vi":"Chạy","en":"Running"},"35"],[{"vi":"Nghỉ lâu","en":"Long rest"},"?"]],"alt":{"vi":"Bảng nhịp thở Nam tự đếm trong 1 phút: ngồi đọc 20, chạy 35, nghỉ lâu chưa biết.","en":"Table of breaths Nam counts in 1 minute: reading 20, running 35, long rest unknown."}}),
        q("s2-br-care-tt3", "s2-breathing", 2,
          {"vi":"Đang ngồi học thì con muốn hắt hơi mà không có khăn giấy. Con làm gì?","en":"You are in class and need to sneeze. You have no tissue. What do you do?"},
          {"vi":"Che bằng khuỷu tay","en":"Cover with your elbow"},
          [{"vi":"Che bằng bàn tay","en":"Cover with your hand","loi":{"vi":"Sau đó bàn tay con sẽ cầm bút, mở cửa. Những gì dính vào đó?","en":"Then your hand holds a pencil and opens a door. What gets on them?"}},
            {"vi":"Quay sang chỗ khác","en":"Turn the other way","loi":{"vi":"Bên kia có bạn nào ngồi không? Giọt nước bắn đi đâu?","en":"Is anyone sitting on that side? Where do the drops go?"}}],
          {"vi":"Khuỷu tay ít chạm vào đồ vật nên đỡ lây mầm bệnh cho bạn.","en":"Your elbow does not touch many things, so fewer germs reach your friends."}),
        q("s2-br-care-tt4", "s2-breathing", 2,
          {"vi":"Phòng nhiều bụi. Kiên nói: “Đóng kín cửa rồi hãy quét.” Kiên đúng không?","en":"The room is very dusty. Kien says: “Shut all the windows, then sweep.” Is Kien right?"},
          {"vi":"Sai, nên mở cửa ra","en":"No, open them"},
          [{"vi":"Đúng, bụi nằm yên","en":"Yes, dust stays still","loi":{"vi":"Con nhìn vệt nắng lúc quét nhà. Bụi nằm yên hay bay lên?","en":"Look at a sunbeam when someone sweeps. Is the dust still?"}},
            {"vi":"Đúng, cửa nào cũng vậy","en":"Yes, it makes no difference","loi":{"vi":"Bụi bay lên thì thoát đi đâu? Nó có lối ra không?","en":"The dust flies up. Does it have a way out?"}}],
          {"vi":"Quét thì bụi bay lên. Phòng thoáng cho bụi bay bớt ra ngoài. Con đeo thêm khẩu trang nhé.","en":"Sweeping makes dust fly up. Fresh air carries some of it outside. Wear a mask too."})
      ]
    },
    {
      id: "tnxh2-bm-nuoc-tieu-2", title: {"vi":"Tự nhiên và Xã hội 2 · Luyện: cơ thể thải nước tiểu (thêm)","en":"Nature and Society 2 · Practise: how the body makes urine (more)"}, goal: GOAL,
      levels: [
        lv("s2-ur-organs", "Biết các bộ phận tạo ra và đưa nước tiểu ra ngoài", "Knowing the organs that make and carry urine"),
        lv("s2-ur-care", "Giữ sạch, uống đủ nước và không nhịn tiểu", "Staying clean, drinking enough and not holding on")
      ],
      questions: [
        q("s2-ur-organs-de3", "s2-urinary", 0,
          {"vi":"Đường đi của nước tiểu còn thiếu một ô. Ô dấu hỏi là gì?","en":"One box is missing from the path of urine. What goes in it?"},
          {"vi":"Hai ống dẫn nước tiểu","en":"Two tubes from the kidneys"},
          [{"vi":"Ống đái","en":"The tube to the outside","loi":{"vi":"Bộ phận này đưa nước tiểu ra ngoài. Nó nằm trước hay sau bóng đái?","en":"This part lets urine out. Is it before or after the bladder?"}},
            {"vi":"Khí quản","en":"The windpipe","loi":{"vi":"Bộ phận này dẫn không khí hay dẫn nước tiểu?","en":"Does this part carry air or urine?"}}],
          {"vi":"Mỗi quả thận có một ống đưa nước tiểu xuống bóng đái.","en":"Each kidney has a tube that takes urine down to the bladder."},
          {"loai":"day","o":[{"vi":"Hai quả thận","en":"Two kidneys"},{"vi":"?","en":"?"},{"vi":"Bóng đái","en":"Bladder"}],"alt":{"vi":"Ba ô: hai quả thận, dấu hỏi, bóng đái.","en":"Three boxes: two kidneys, question mark, bladder."}}),
        q("s2-ur-organs-de4", "s2-urinary", 1,
          {"vi":"Bóng đái lúc nãy xẹp, bây giờ căng đầy. Điều gì đã xảy ra?","en":"The bladder was empty. Now it is full. What happened?"},
          {"vi":"Nước tiểu chảy xuống dần","en":"Urine slowly came down"},
          [{"vi":"Bạn ấy vừa đi tiểu xong","en":"The child just went to the toilet","loi":{"vi":"Đi tiểu xong thì bóng đái đầy hay xẹp?","en":"After the toilet, is the bladder full or empty?"}},
            {"vi":"Bóng đái tự làm ra nước","en":"The bladder made the water","loi":{"vi":"Bộ phận nào lọc máu để có nước tiểu?","en":"Which part cleans the blood to make urine?"}}],
          {"vi":"Hai quả thận lọc máu suốt ngày. Nước tiểu chảy xuống dần làm bóng đái đầy lên.","en":"The two kidneys clean the blood all day. Urine comes down little by little and fills the bladder."},
          {"loai":"day","o":[{"vi":"Lúc nãy: xẹp","en":"Before: empty"},{"vi":"?","en":"?"},{"vi":"Bây giờ: đầy","en":"Now: full"}],"alt":{"vi":"Ba ô về bóng đái: lúc nãy xẹp, dấu hỏi, bây giờ đầy.","en":"Three boxes about the bladder: before, empty; question mark; now, full."}}),
        q("s2-ur-organs-tt3", "s2-urinary", 1,
          {"vi":"Rót trà qua cái rây, bã trà ở lại. Bộ phận nào cũng làm việc lọc như thế?","en":"Pour tea through a strainer and the leaves stay behind. Which part of the body also cleans like this?"},
          {"vi":"Hai quả thận","en":"The two kidneys"},
          [{"vi":"Bóng đái","en":"The bladder","loi":{"vi":"Bộ phận này giống cái bình chứa hay giống cái rây?","en":"Is this part more like a pot or a strainer?"}},
            {"vi":"Ống đái","en":"The tube to the outside","loi":{"vi":"Bộ phận này cho nước tiểu đi ra. Nó có giữ lại thứ gì không?","en":"This part lets urine out. Does it hold anything back?"}}],
          {"vi":"Hai quả thận lọc máu. Chất thải và nước thừa thành nước tiểu.","en":"The kidneys clean the blood. Waste and extra water become urine."}),
        q("s2-ur-organs-tt4", "s2-urinary", 0,
          {"vi":"Vy nói: “Uống nước xong, nước chảy thẳng xuống bóng đái.” Vy đúng không?","en":"Vy says: “When I drink, the water goes straight down to the bladder.” Is Vy right?"},
          {"vi":"Sai, còn qua máu, thận","en":"No, blood and kidneys first"},
          [{"vi":"Đúng, chảy thẳng xuống","en":"Yes, straight down","loi":{"vi":"Vậy hai quả thận làm việc gì? Con nhớ lại xem.","en":"Then what do the two kidneys do? Think back."}},
            {"vi":"Sai, nước ở mãi trong bụng","en":"No, it stays in the tummy","loi":{"vi":"Nếu nước ở mãi trong đó thì nước tiểu lấy từ đâu?","en":"If the water stayed there, where would urine come from?"}}],
          {"vi":"Nước vào máu trước. Thận lọc máu, phần nước thừa mới thành nước tiểu xuống bóng đái.","en":"Water goes into the blood first. The kidneys clean the blood, and extra water goes to the bladder as urine."}),
        q("s2-ur-care-de3", "s2-urinary", 2,
          {"vi":"Nhìn bảng một ngày của Hà. Buổi nào Hà cần nhớ uống thêm nước nhất?","en":"Look at Ha’s day. When does Ha most need to remember to drink?"},
          {"vi":"Buổi chiều","en":"Afternoon"},
          [{"vi":"Buổi sáng","en":"Morning","loi":{"vi":"Lúc ấy Hà đã uống chưa? Con xem cột ở giữa.","en":"Did Ha drink then? Look at the middle column."}},
            {"vi":"Buổi trưa","en":"Midday","loi":{"vi":"Lúc ấy Hà nằm nghỉ. Có ra nhiều mồ hôi không?","en":"Ha is resting then. Is there a lot of sweat?"}}],
          {"vi":"Đá bóng ra nhiều mồ hôi mà Hà chưa uống. Uống đủ nước giúp thận làm việc tốt.","en":"Football makes you sweat, and Ha has not had a drink. Enough water helps the kidneys work well."},
          {"loai":"bang","cot":[{"vi":"Buổi","en":"Time"},{"vi":"Uống","en":"Drink"},{"vi":"Việc","en":"What"}],"hang":[[{"vi":"Sáng","en":"Morning"},{"vi":"Có","en":"Yes"},{"vi":"Học","en":"Study"}],[{"vi":"Trưa","en":"Midday"},{"vi":"Có","en":"Yes"},{"vi":"Nghỉ","en":"Rest"}],[{"vi":"Chiều","en":"Afternoon"},{"vi":"Chưa","en":"No"},{"vi":"Đá bóng","en":"Football"}]],"alt":{"vi":"Bảng một ngày của Hà: sáng học, có uống nước; trưa nghỉ, có uống nước; chiều đá bóng, chưa uống nước.","en":"Ha’s day: morning study, drink; midday rest, drink; afternoon football, no drink."}}),
        q("s2-ur-care-de4", "s2-urinary", 2,
          {"vi":"Trời nóng, Nam ra nhiều mồ hôi mà quên uống nước. Nước tiểu của Nam thế nào?","en":"It is hot. Nam sweats a lot and forgets to drink. What happens to Nam’s urine?"},
          {"vi":"Ít hơn mọi khi","en":"Less than usual"},
          [{"vi":"Nhiều hơn mọi khi","en":"More than usual","loi":{"vi":"Nước đã ra theo mồ hôi rồi. Phần thừa còn nhiều hay ít?","en":"Water has gone out as sweat. Is there much left over?"}},
            {"vi":"Vẫn như mọi khi","en":"The same as usual","loi":{"vi":"Mọi khi Nam có uống nước. Hôm nay có gì khác?","en":"Nam usually drinks water. What is different today?"}}],
          {"vi":"Nước ra theo mồ hôi nên phần thừa còn ít. Nam cần uống thêm nước.","en":"Water leaves as sweat, so there is little left over. Nam needs to drink more."},
          {"loai":"day","o":[{"vi":"Trời nóng","en":"Hot day"},{"vi":"Ra nhiều mồ hôi","en":"Lots of sweat"},{"vi":"Quên uống nước","en":"Forgets to drink"},{"vi":"Nước tiểu: ?","en":"Urine: ?"}],"alt":{"vi":"Bốn ô: trời nóng, ra nhiều mồ hôi, quên uống nước, nước tiểu thế nào chưa biết.","en":"Four boxes: hot day, lots of sweat, forgets to drink, urine unknown."}}),
        q("s2-ur-care-tt3", "s2-urinary", 0,
          {"vi":"Cô đang giảng bài thì con buồn đi tiểu. Con nên làm gì?","en":"The teacher is talking and you need the toilet. What should you do?"},
          {"vi":"Giơ tay xin cô đi","en":"Put up your hand and ask"},
          [{"vi":"Cố đợi tới giờ ra chơi","en":"Try to wait until break","loi":{"vi":"Đợi lâu thì bụng có dễ chịu không? Con có nghe giảng được không?","en":"Does your tummy feel good if you wait long? Can you still listen?"}},
            {"vi":"Lần sau không uống nước","en":"Drink no water next time","loi":{"vi":"Cơ thể có cần nước không? Còn cách nào khác nhỉ?","en":"Does your body need water? What else could you do?"}}],
          {"vi":"Buồn thì đi ngay, không nhịn. Xin phép cô rồi đi, nhớ rửa tay.","en":"Go when you need to and do not hold on. Ask the teacher, go, then wash your hands."}),
        q("s2-ur-care-tt4", "s2-urinary", 1,
          {"vi":"Sắp đi chơi xa, Linh nói: “Uống ít nước cho khỏi đi vệ sinh.” Linh đúng không?","en":"Before a long trip Linh says: “I will drink less, so I will not need the toilet.” Is Linh right?"},
          {"vi":"Sai, vẫn cần uống đủ","en":"No, you still need water"},
          [{"vi":"Đúng, đỡ phải dừng xe","en":"Yes, fewer stops","loi":{"vi":"Đỡ dừng xe thật. Nhưng cơ thể thiếu nước thì sao?","en":"Fewer stops, yes. But what if your body is short of water?"}},
            {"vi":"Đúng, ngồi xe không khát","en":"Yes, no thirst in a car","loi":{"vi":"Ngồi yên thì cơ thể có thở, có ra mồ hôi nữa không?","en":"When you sit still, do you still breathe and sweat?"}}],
          {"vi":"Lúc nào cơ thể cũng cần nước. Con đi vệ sinh trước khi lên xe và ghé trạm nghỉ.","en":"Your body always needs water. Use the toilet before you go, and at rest stops."})
      ]
    },
    {
      id: "tnxh2-bm-gia-dinh-2", title: {"vi":"Tự nhiên và Xã hội 2 · Luyện: gia đình và công việc (thêm)","en":"Nature and Society 2 · Practise: family and work (more)"}, goal: GOAL,
      levels: [
        lv("s2-fw-generations", "Nhận ra các thế hệ trên sơ đồ gia đình", "Spotting generations on a family tree"),
        lv("s2-fw-work-share", "Quý trọng mọi công việc và chia sẻ việc nhà", "Valuing all helpful work and sharing chores")
      ],
      questions: [
        q("s2-fw-generations-de3", "s2-family-work", 1,
          {"vi":"Bốn người trong bảng sống cùng nhà. Nhà ấy có mấy thế hệ?","en":"The four people in the table live together. How many generations are there?"},
          {"vi":"3 thế hệ","en":"3 generations"},
          [{"vi":"4 thế hệ","en":"4 generations","loi":{"vi":"Đó là số người. Có hai người nào cùng là con của ông Ba không?","en":"That is the number of people. Do two of them have the same father?"}},
            {"vi":"2 thế hệ","en":"2 generations","loi":{"vi":"Con vẽ từng hàng: ông, rồi con của ông, rồi tới ai nữa?","en":"Draw the rows: grandfather, his children, and then who?"}}],
          {"vi":"Ông Ba một hàng. Bố Tâm và cô Tư một hàng. Nam một hàng. Có 3 hàng.","en":"Grandpa Ba is one row. Dad Tam and Aunt Tu are one row. Nam is one row. That is 3 rows."},
          {"loai":"bang","cot":[{"vi":"Người","en":"Person"},{"vi":"Là","en":"Is"}],"hang":[[{"vi":"Ông Ba","en":"Grandpa Ba"},{"vi":"Ông của Nam","en":"Nam’s grandpa"}],[{"vi":"Bố Tâm","en":"Dad Tam"},{"vi":"Con ông Ba","en":"Ba’s child"}],[{"vi":"Cô Tư","en":"Aunt Tu"},{"vi":"Con ông Ba","en":"Ba’s child"}],["Nam",{"vi":"Con bố Tâm","en":"Tam’s child"}]],"alt":{"vi":"Bảng: ông Ba là ông của Nam; bố Tâm và cô Tư là con ông Ba; Nam là con bố Tâm.","en":"Table: Grandpa Ba is Nam’s grandpa; Dad Tam and Aunt Tu are Ba’s children; Nam is Tam’s child."}}),
        q("s2-fw-generations-de4", "s2-family-work", 0,
          {"vi":"Một nhà có 4 người mà chỉ có 2 thế hệ. Nhà nào hợp?","en":"A home has 4 people but only 2 generations. Which home fits?"},
          {"vi":"Bố, mẹ và hai con","en":"Dad, Mum and two children"},
          [{"vi":"Bà, mẹ và hai con","en":"Grandma, Mum and two children","loi":{"vi":"Đúng là 4 người. Con vẽ thử các hàng xem được mấy hàng.","en":"Yes, 4 people. Draw the rows. How many rows are there?"}},
            {"vi":"Cụ, ông, bố và con","en":"Great-grandpa, Grandpa, Dad and child","loi":{"vi":"Có hai người nào cùng một hàng không?","en":"Are any two of them in the same row?"}}],
          {"vi":"Bố và mẹ cùng một hàng, hai con cùng một hàng. 4 người mà có 2 hàng.","en":"Dad and Mum share a row, and the two children share a row. 4 people, 2 rows."}),
        q("s2-fw-generations-tt3", "s2-family-work", 2,
          {"vi":"Cậu là em của mẹ. Vẽ sơ đồ gia đình, con đặt cậu ở hàng nào?","en":"Your uncle is your mum’s brother. Which row does he go in on the family chart?"},
          {"vi":"Hàng của mẹ","en":"Mum’s row"},
          [{"vi":"Hàng của ông bà","en":"The grandparents’ row","loi":{"vi":"Cậu là con của ai? Con và bố mẹ có ở cùng hàng không?","en":"Whose child is your uncle? Do children and parents share a row?"}},
            {"vi":"Hàng của con","en":"Your row","loi":{"vi":"Cậu có phải là anh em của con không?","en":"Is your uncle your brother?"}}],
          {"vi":"Mẹ và cậu cùng là con của ông bà nên cùng một thế hệ.","en":"Your mum and uncle are both your grandparents’ children, so they are the same generation."},
          {"loai":"bang","cot":[{"vi":"Người","en":"Person"},{"vi":"Là","en":"Is"}],"hang":[[{"vi":"Ông bà","en":"Grandparents"},{"vi":"Bố mẹ của mẹ","en":"Mum’s parents"}],[{"vi":"Mẹ","en":"Mum"},{"vi":"Con ông bà","en":"Their child"}],[{"vi":"Cậu","en":"Uncle"},{"vi":"Con ông bà","en":"Their child"}]],"alt":{"vi":"Bảng: ông bà là bố mẹ của mẹ; mẹ là con ông bà; cậu là con ông bà.","en":"Table: grandparents are Mum’s parents; Mum is their child; Uncle is their child."}}),
        q("s2-fw-generations-tt4", "s2-family-work", 2,
          {"vi":"Nhà có bố, mẹ, Minh và mới thêm em bé. Minh nói: “Vẫn 2 thế hệ.” Đúng không?","en":"Dad, Mum and Minh have a new baby at home. Minh says: “Still 2 generations.” Is that right?"},
          {"vi":"Đúng, em cùng hàng Minh","en":"Yes, the baby joins Minh’s row"},
          [{"vi":"Sai, thành 3 thế hệ","en":"No, now there are 3","loi":{"vi":"Em bé là con của ai? Con đặt em vào hàng nào?","en":"Whose child is the baby? Which row does the baby go in?"}},
            {"vi":"Sai, thành 4 thế hệ","en":"No, now there are 4","loi":{"vi":"Nhà có 4 người. Số người có phải là số hàng không?","en":"There are 4 people. Is that the number of rows?"}}],
          {"vi":"Em bé và Minh đều là con của bố mẹ nên chung một hàng. Thêm người mà không thêm thế hệ.","en":"The baby and Minh are both children of Dad and Mum. One more person, but no new generation."},
          {"loai":"day","o":[{"vi":"Bố, mẹ và Minh","en":"Dad, Mum and Minh"},{"vi":"Thêm em bé","en":"A new baby"},{"vi":"Mấy thế hệ: ?","en":"Generations: ?"}],"alt":{"vi":"Ba ô: bố, mẹ và Minh; thêm em bé; mấy thế hệ chưa biết.","en":"Three boxes: Dad, Mum and Minh; a new baby; generations unknown."}}),
        q("s2-fw-work-share-de3", "s2-family-work", 0,
          {"vi":"Hình ghi số việc nhà hôm nay. Ai nhận thêm việc thì chia đều hơn?","en":"The picture shows today’s chores. Who should take more, to share them more evenly?"},
          {"vi":"Mẹ","en":"Mum"},
          [{"vi":"Bố","en":"Dad","loi":{"vi":"Con đếm số hình ở hàng này. Nhận thêm nữa thì có đều hơn không?","en":"Count the pictures in this row. Would more make it even?"}},
            {"vi":"Anh Hai","en":"Big brother","loi":{"vi":"Có ai đang làm ít hơn anh ấy không?","en":"Is anyone doing fewer than he is?"}}],
          {"vi":"Mẹ có 1 việc, bố và anh Hai mỗi người 4 việc. Mẹ nhận bớt thì ba người đỡ chênh nhau.","en":"Mum has 1 chore. Dad and big brother have 4 each. If Mum takes some, it is more even."},
          {"loai":"tranh","moiHinh":1,"vat":{"vi":"việc nhà","en":"chore"},"hang":[{"soHinh":4,"nhan":{"vi":"Bố","en":"Dad"}},{"soHinh":1,"nhan":{"vi":"Mẹ","en":"Mum"}},{"soHinh":4,"nhan":{"vi":"Anh Hai","en":"Brother"}}],"alt":{"vi":"Biểu đồ tranh, mỗi hình 1 việc nhà: bố 4, mẹ 1, anh Hai 4.","en":"Picture graph, each picture is 1 chore: Dad 4, Mum 1, brother 4."}}),
        q("s2-fw-work-share-de4", "s2-family-work", 1,
          {"vi":"Con muốn giúp cả nhà. Việc nào vừa sức và an toàn cho con?","en":"You want to help at home. Which job is right and safe for you?"},
          {"vi":"Gấp khăn đã khô","en":"Fold dry towels"},
          [{"vi":"Rót nước sôi","en":"Pour boiling water","loi":{"vi":"Nước nóng đổ ra tay thì sao? Việc này nên để ai làm?","en":"What if hot water spills on a hand? Who should do this?"}},
            {"vi":"Lau cửa sổ trên cao","en":"Clean high windows","loi":{"vi":"Muốn với tới đó phải đứng lên đâu? Có dễ ngã không?","en":"What would you stand on to reach it? Could you fall?"}}],
          {"vi":"Gấp khăn thì nhẹ và an toàn. Việc có nước nóng hay ở trên cao để người lớn làm.","en":"Folding towels is light and safe. Leave hot water and high places to adults."}),
        q("s2-fw-work-share-tt3", "s2-family-work", 1,
          {"vi":"Một tuần không ai tới gom rác ở phố. Ai thấy khó chịu?","en":"For a week nobody collects the rubbish in the street. Who is unhappy?"},
          {"vi":"Mọi người trong phố","en":"Everyone in the street"},
          [{"vi":"Chỉ người gom rác","en":"Only the rubbish collectors","loi":{"vi":"Rác nằm ở đâu suốt tuần đó? Ai đi qua chỗ ấy?","en":"Where is the rubbish all that week? Who walks past it?"}},
            {"vi":"Chỉ nhà nhiều rác","en":"Only homes with much rubbish","loi":{"vi":"Mùi hôi có dừng lại trước cửa một nhà không?","en":"Does a bad smell stop at one door?"}}],
          {"vi":"Rác chất đống thì cả phố hôi và bẩn. Công việc gom rác giúp ích cho tất cả.","en":"Piles of rubbish make the whole street smelly and dirty. Collecting it helps everybody."}),
        q("s2-fw-work-share-tt4", "s2-family-work", 0,
          {"vi":"Bác Tâm đổi nghề như hình. Nghề nào đáng quý hơn?","en":"Tam changes jobs, as shown. Which job is worth more respect?"},
          {"vi":"Hai nghề đều đáng quý","en":"Both jobs are worth respect"},
          [{"vi":"Nghề dạy học đáng quý hơn","en":"Teaching is worth more","loi":{"vi":"Nếu cả tháng không ai chở rác thì trường học sẽ ra sao?","en":"If nobody took rubbish away for a month, what would schools be like?"}},
            {"vi":"Nghề nhiều tiền đáng quý hơn","en":"The job with more money","loi":{"vi":"Có việc nào không lấy tiền mà vẫn giúp được nhiều người không?","en":"Can work with no pay still help many people?"}}],
          {"vi":"Dạy học giúp trẻ em biết nhiều điều. Chở rác giữ phố sạch. Nghề nào cũng giúp mọi người.","en":"Teaching helps children learn. Taking rubbish away keeps streets clean. Each job helps people."},
          {"loai":"day","o":[{"vi":"Trước đây: dạy học","en":"Before: teacher"},{"vi":"Bây giờ: chở rác","en":"Now: rubbish lorry"}],"alt":{"vi":"Hai ô: trước đây dạy học, bây giờ chở rác.","en":"Two boxes: before, teacher; now, rubbish lorry."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { tnxh2: KL.tnxh2BaiMoi8Drills };
})(typeof window === 'undefined' ? globalThis : window);
