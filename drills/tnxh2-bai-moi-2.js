/* Bộ luyện Tự nhiên và Xã hội 2 cho các bài mới, phần 2: 4 kĩ năng, mỗi kĩ năng 4 câu (de1 hiểu, de2 dùng, tt1 đời thực, tt2 xem lại lời bạn hoặc đổi một điều).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s2-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop2-bai-moi-2.test.js.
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
    'thuoc': function (h) {
      var u = 344 / h.dai, x0 = 28, s = label((x0 + h.tu * u + x0 + h.den * u) / 2 < 130 ? x0 : (x0 * 2 + (h.tu + h.den) * u) / 2, 32, h.nhan, 30, (x0 * 2 + (h.tu + h.den) * u) / 2 < 130 ? 'start' : MID), i;
      s += box(x0 + h.tu * u, 44, (h.den - h.tu) * u, 22, '#86efac', '#15803d', 3, ' data-part="object"') + box(x0 - 14, 72, h.dai * u + 28, 58, '#fef3c7', '#b45309', 4);
      for (i = 0; i <= h.dai * 10; i++) s += ln(x0 + i * u / 10, 73, x0 + i * u / 10, 73 + (i % 10 === 0 ? 20 : i % 5 === 0 ? 14 : 8), INK, i % 10 ? 1 : 2, i % 10 ? '' : ' data-cm="' + i / 10 + '"');
      for (i = 0; i <= h.dai; i++) s += tx(x0 + i * u, 116, String(i));
      s += ln(x0 + h.den * u, 42, x0 + h.den * u, 82, RED, 2, ' data-part="end"');
      return [146, s];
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

  KL.tnxh2BaiMoi2Drills = [
    {
      id: "tnxh2-bm-xuong-co", title: {"vi":"Tự nhiên và Xã hội 2 · Luyện: xương, cơ và khớp","en":"Nature and Society 2 · Practise: bones, muscles and joints"}, goal: GOAL,
      levels: [
        lv("s2-bm-structure", "Xương, khớp và việc nâng đỡ, che chở cơ thể", "Bones and joints, support and protection"),
        lv("s2-bm-muscles", "Cơ kéo xương và giữ xương, cơ khoẻ", "Muscles pulling bones, and keeping them healthy")
      ],
      questions: [
        q("s2-bm-structure-de1", "s2-bones-muscles", 1,
          {"vi":"Trong bảng, dấu hỏi ở hàng khớp nối là việc gì?","en":"In the table, what job goes in the question mark for joints?"},
          {"vi":"Giúp tay chân gập","en":"Helps limbs bend"},
          [{"vi":"Che chở bộ não","en":"Guards the brain","loi":{"vi":"Bộ não đã có phần xương cứng trên đầu che chở. Khớp nằm ở chỗ nối hai xương làm gì nhỉ?","en":"The hard bone in the head already guards the brain. What do joints between bones do?"}},
            {"vi":"Nâng đỡ phần ngực","en":"Holds up the chest","loi":{"vi":"Nâng đỡ là việc của bộ xương cứng. Còn khớp nằm ở khuỷu tay hay đầu gối giúp làm gì?","en":"Hard bones hold the body up. What do joints at the elbow or knee let us do?"}}],
          {"vi":"Khớp nối các đoạn xương với nhau giúp tay, chân gập duỗi dễ dàng.","en":"Joints connect bones so arms and legs can bend and straighten."},
          {"loai":"bang","cot":[{"vi":"Bộ phận","en":"Part"},{"vi":"Việc","en":"Job"}],"hang":[[{"vi":"Xương sọ","en":"Skull"},{"vi":"Che não","en":"For brain"}],[{"vi":"Xương sườn","en":"Ribcage bones"},{"vi":"Che phổi","en":"For lungs"}],[{"vi":"Khớp nối","en":"Joints"},"?"]],"alt":{"vi":"Bảng ba bộ phận và nhiệm vụ: xương sọ che chở não, xương sườn che phổi, khớp nối là dấu hỏi.","en":"Table of three body parts and jobs: skull guards brain, ribcage guards lungs, joints question mark."}}),
        q("s2-bm-structure-de2", "s2-bones-muscles", 0,
          {"vi":"Mô hình xương cẳng tay đặt trên thước như hình. Khi gập khuỷu tay, xương này dài mấy?","en":"A forearm bone model sits on the ruler. When the elbow bends, how long is it?"},
          {"vi":"Vẫn dài 8 cm","en":"Still 8 cm"},
          [{"vi":"Ngắn còn 5 cm","en":"Shrinks to 5 cm","loi":{"vi":"Xương rất cứng, tay chỉ gập ở khớp khuỷu. Khi gập tay, bản thân đoạn xương có ngắn đi không?","en":"Bones are rigid and bend only at the elbow joint. Does the bone itself get shorter?"}},
            {"vi":"Dài ra 10 cm","en":"Stretches to 10 cm","loi":{"vi":"Đầu trái mô hình ở vạch 2, không ở vạch 0. Hơn nữa xương cứng có tự dài ra khi gập không?","en":"The left end is at 2, not 0. Also, can a hard bone stretch when you bend?"}}],
          {"vi":"Đoạn xương nằm từ vạch 2 đến 10 nên dài 8 cm. Xương cứng nên khi gập khớp vẫn dài 8 cm.","en":"From 2 to 10 is 8 cm. Bones are hard, so bending the joint keeps it 8 cm."},
          {"loai":"thuoc","dai":10,"tu":2,"den":10,"nhan":{"vi":"Đoạn xương","en":"Bone model"},"alt":{"vi":"Thước cm từ 0 đến 10, mô hình xương cẳng tay đặt từ vạch 2 tới vạch 10.","en":"Centimetre ruler from 0 to 10 with a forearm bone model from mark 2 to mark 10."}}),
        q("s2-bm-structure-tt1", "s2-bones-muscles", 2,
          {"vi":"Bảng ghi các động tác hằng ngày của Minh. Nhờ đâu các chỗ trong bảng đều gập được?","en":"The table shows Minh’s daily moves. What lets all these places bend?"},
          {"vi":"Có các khớp nối","en":"They have joints"},
          [{"vi":"Xương ở đó mềm","en":"Bones there are soft","loi":{"vi":"Xương nâng đỡ cơ thể thì cứng hay mềm nhỉ? Con nhớ lại cấu tạo chỗ nối hai xương nhé.","en":"Are bones that hold up the body hard or soft? Think what connects two bones."}},
            {"vi":"Da bên ngoài co","en":"Skin pulls tight","loi":{"vi":"Da chỉ bọc bên ngoài cơ thể. Giữa hai đoạn xương cứng phải có bộ phận gì mới gập được?","en":"Skin only covers the outside. What sits between two hard bones so they can bend?"}}],
          {"vi":"Đầu gối, cổ tay và khuỷu tay đều có khớp nối các xương nên gập duỗi được.","en":"Knees, wrists, and elbows all have joints connecting bones so they can bend."},
          {"loai":"bang","cot":[{"vi":"Động tác","en":"Action"},{"vi":"Chỗ gập","en":"Bends at"}],"hang":[[{"vi":"Nhặt bút","en":"Pick up pen"},{"vi":"Đầu gối","en":"Knee"}],[{"vi":"Vẫy tay","en":"Wave"},{"vi":"Cổ tay","en":"Wrist"}],[{"vi":"Xúc cơm","en":"Use a spoon"},{"vi":"Khuỷu tay","en":"Elbow"}]],"alt":{"vi":"Bảng ba động tác và chỗ gập: nhặt bút ở đầu gối, vẫy tay ở cổ tay, xúc cơm ở khuỷu tay.","en":"Table of three actions and where the body bends: pick up a pen, knee; wave, wrist; use a spoon, elbow."}}),
        q("s2-bm-structure-tt2", "s2-bones-muscles", 2,
          {"vi":"Cánh tay robot là một khúc cứng. Nam muốn tay gập được ở hai chỗ. Nam cần làm gì?","en":"A robot arm is one stiff piece. Nam wants it to bend in two places. What should Nam do?"},
          {"vi":"Thêm hai khớp","en":"Add two joints"},
          [{"vi":"Thêm một khớp","en":"Add one joint","loi":{"vi":"Tay con gập được ở khuỷu và cổ tay. Mỗi chỗ gập có mấy khớp?","en":"Your arm bends at the elbow and the wrist. How many joints does each place have?"}},
            {"vi":"Nối tay dài thêm","en":"Make it longer","loi":{"vi":"Cái thước cứng dài hơn thì có gập lại được không?","en":"Would a longer stiff ruler be able to bend?"}}],
          {"vi":"Khúc cứng chỉ gập được ở khớp. Muốn gập hai chỗ thì cần hai khớp, như khuỷu tay và cổ tay.","en":"A stiff piece bends only at a joint. Two bends need two joints, like the elbow and the wrist."}),
        q("s2-bm-muscles-de1", "s2-bones-muscles", 0,
          {"vi":"Ô dấu hỏi trong sơ đồ nên điền bước nào để đúng cách tay gập lên?","en":"Which step fits the question mark to show how the arm bends up?"},
          {"vi":"Cơ kéo xương lên","en":"Muscle pulls bone"},
          [{"vi":"Cơ đẩy xương ra","en":"Muscle pushes bone","loi":{"vi":"Khi co ngắn lại, cơ tác động lên xương theo hướng kéo vào hay đẩy ra nhỉ?","en":"When a muscle shortens, does it pull on the bone or push it?"}},
            {"vi":"Xương tự kéo cơ","en":"Bone pulls muscle","loi":{"vi":"Xương có tự di chuyển được không, hay nhờ phần bám vào xương co lại để kéo?","en":"Can a bone move by itself, or does the part attached to it pull?"}}],
          {"vi":"Cơ bám vào xương; khi cơ co ngắn lại thì kéo xương cẳng tay gập lên.","en":"Muscles attach to bones; when a muscle shortens, it pulls the forearm bone up."},
          {"loai":"day","o":[{"vi":"Cơ cánh tay co lại","en":"Arm muscle shortens"},{"vi":"?","en":"?"},{"vi":"Cẳng tay gập lên","en":"Forearm bends up"}],"alt":{"vi":"Sơ đồ ba bước nối tiếp: cơ cánh tay co lại, dấu hỏi, cẳng tay gập lên.","en":"Three-step sequence: arm muscle shortens, question mark, forearm bends up."}}),
        q("s2-bm-muscles-de2", "s2-bones-muscles", 1,
          {"vi":"Khi con mỉm cười tươi với bạn, bộ phận nào trên mặt co lại giúp miệng cười?","en":"When you smile at a friend, what in your face contracts to move your mouth?"},
          {"vi":"Các cơ ở mặt","en":"Muscles in face"},
          [{"vi":"Các xương ở mặt","en":"Bones in the face","loi":{"vi":"Con sờ gò má xem xương cứng hay mềm. Xương cứng có co lại được không?","en":"Feel your cheekbone. Is it hard? Can hard bone shorten?"}},
            {"vi":"Răng và lưỡi","en":"Teeth and tongue","loi":{"vi":"Con ngậm miệng mà vẫn mỉm cười được không? Con thử soi gương nhé.","en":"Can you smile with your mouth shut? Try it in a mirror."}}],
          {"vi":"Cơ có ở khắp cơ thể, kể cả khuôn mặt, giúp con cười nói và cử động.","en":"Muscles are all over the body, including the face, helping you smile and move."}),
        q("s2-bm-muscles-tt1", "s2-bones-muscles", 1,
          {"vi":"Nhìn bảng, bạn nào đang có thói quen tốt giúp xương và cơ khoẻ mạnh?","en":"Looking at the table, who has a good habit for healthy bones and muscles?"},
          {"vi":"Bạn Bình","en":"Binh"},
          [{"vi":"Bạn An","en":"An","loi":{"vi":"Đeo cặp lệch một bên làm vai dễ mỏi. Cách nào trong bảng giúp cơ thể khoẻ và thoải mái?","en":"Carrying a bag on one shoulder tires it out. Which habit keeps the body strong?"}},
            {"vi":"Bạn Chi","en":"Chi","loi":{"vi":"Ngồi cúi sát làm lưng và cổ nhanh mỏi. Con xem bạn nào giữ thói quen tốt cho xương cơ nhé.","en":"Hunching over tires your back and neck. Check which friend has a healthy habit."}}],
          {"vi":"Vận động hằng ngày như bạn Bình giúp xương và cơ dẻo dai, khoẻ mạnh.","en":"Being active every day like Binh keeps bones and muscles strong."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Child"},{"vi":"Thói quen","en":"Habit"}],"hang":[[{"vi":"An","en":"An"},{"vi":"Đeo cặp 1 vai","en":"One-strap bag"}],[{"vi":"Bình","en":"Binh"},{"vi":"Vận động đều","en":"Active daily"}],[{"vi":"Chi","en":"Chi"},{"vi":"Ngồi cúi sát","en":"Hunched desk"}]],"alt":{"vi":"Bảng thói quen ba bạn: An đeo cặp 1 vai, Bình vận động đều, Chi ngồi cúi sát.","en":"Table of three children’s habits: An uses a one-strap bag, Binh is active daily, Chi hunches at desk."}}),
        q("s2-bm-muscles-tt2", "s2-bones-muscles", 0,
          {"vi":"Tí bảo: “Khi duỗi tay, cơ mặt trước cánh tay đẩy xương ra xa.” Tí nói đúng không?","en":"Ti says, “To straighten the arm, the front arm muscle pushes the bone.” Is Ti right?"},
          {"vi":"Sai, cơ chỉ kéo","en":"No, muscles pull"},
          [{"vi":"Đúng, cơ đẩy xương","en":"Yes, muscles push","loi":{"vi":"Cơ hoạt động giống như sợi dây chun co vào. Sợi dây kéo được vật hay đẩy được vật?","en":"A muscle works like a tightening string. Can a string pull a bone or push it?"}},
            {"vi":"Sai, xương tự duỗi","en":"No, bones move alone","loi":{"vi":"Xương cứng có tự cử động được không, hay cần phần bám vào nó?","en":"Can a hard bone move by itself, or does it need the part attached to it?"}}],
          {"vi":"Tí nói sai. Cơ chỉ biết kéo xương chứ không bao giờ đẩy xương.","en":"Ti is wrong. Muscles can only pull on bones; they never push."})
      ]
    },
    {
      id: "tnxh2-bm-hit-tho", title: {"vi":"Tự nhiên và Xã hội 2 · Luyện: con hít thở như thế nào","en":"Nature and Society 2 · Practise: how we breathe"}, goal: GOAL,
      levels: [
        lv("s2-br-air", "Đường đi của không khí và hai lá phổi", "The path of air and the two lungs"),
        lv("s2-br-care", "Nhịp thở và giữ gìn đường thở", "Breathing pace and caring for the airways")
      ],
      questions: [
        q("s2-br-air-de1", "s2-breathing", 2,
          {"vi":"Sơ đồ vẽ đường đi của không khí khi thở ra. Ô dấu hỏi là bộ phận nào?","en":"This chart shows the path of air when breathing out. What goes in the question mark?"},
          {"vi":"Khí quản","en":"Windpipe"},
          [{"vi":"Dạ dày","en":"Stomach","loi":{"vi":"Dạ dày là nơi chứa thức ăn ở dưới bụng. Ống dẫn không khí nối mũi với phổi tên là gì?","en":"The stomach holds food in the belly. What tube carries air between the nose and lungs?"}},
            {"vi":"Xương sườn","en":"Ribcage","loi":{"vi":"Xương sườn che chở bên ngoài ngực. Không khí đi từ phổi ra mũi qua ống dẫn nào nhỉ?","en":"The ribcage guards the chest outside. Which air tube connects the lungs to the nose?"}}],
          {"vi":"Khi thở ra, không khí đi ngược từ hai lá phổi qua khí quản rồi ra ngoài mũi.","en":"When breathing out, air travels back from the lungs through the windpipe and out the nose."},
          {"loai":"day","o":[{"vi":"Hai lá phổi","en":"Two lungs"},{"vi":"?","en":"?"},{"vi":"Ra ngoài mũi","en":"Out the nose"}],"alt":{"vi":"Sơ đồ ba bước khi thở ra: hai lá phổi, dấu hỏi, ra ngoài mũi.","en":"Three-step sequence when breathing out: two lungs, question mark, out the nose."}}),
        q("s2-br-air-de2", "s2-breathing", 2,
          {"vi":"Nhìn bảng, khi con thở ra nhẹ nhàng thì lồng ngực thay đổi thế nào?","en":"Looking at the table, how does your chest change when you breathe out gently?"},
          {"vi":"Xẹp nhỏ xuống","en":"Gets smaller"},
          [{"vi":"Phồng to thêm","en":"Gets even bigger","loi":{"vi":"Khi thở ra, không khí đi ra khỏi hai lá phổi. Lồng ngực lúc đó nở thêm hay xẹp xuống?","en":"When breathing out, air leaves the lungs. Does the chest swell more or shrink down?"}},
            {"vi":"Giữ nguyên cỡ","en":"Stays the same","loi":{"vi":"Con đặt nhẹ tay lên ngực rồi thở ra êm dịu xem lồng ngực có hạ xuống không nhé.","en":"Rest a hand gently on your chest and breathe out softly to feel how it moves."}}],
          {"vi":"Khi thở ra, không khí rời hai lá phổi nên lồng ngực xẹp nhỏ xuống.","en":"When breathing out, air leaves both lungs so the chest gets smaller."},
          {"loai":"bang","cot":[{"vi":"Động tác","en":"Action"},{"vi":"Lồng ngực","en":"Chest"}],"hang":[[{"vi":"Hít vào","en":"Breathe in"},{"vi":"Phồng lên","en":"Gets bigger"}],[{"vi":"Thở ra","en":"Breathe out"},"?"]],"alt":{"vi":"Bảng thay đổi lồng ngực: hít vào phồng to lên, thở ra dấu hỏi.","en":"Table of chest changes: breathe in gets bigger, breathe out question mark."}}),
        q("s2-br-air-tt1", "s2-breathing", 0,
          {"vi":"An đặt nhẹ tay lên hai bên ngực lúc hít vào. Vì sao cả hai bên cùng phồng đều?","en":"An rests hands on both sides of the chest while breathing in. Why do both sides rise?"},
          {"vi":"Có hai lá phổi","en":"There are two lungs"},
          [{"vi":"Có một lá phổi","en":"There is one lung","loi":{"vi":"Con nhớ lại trong lồng ngực có mấy lá phổi nằm ở hai bên trái và phải nhé.","en":"Remember how many lungs sit inside the chest on the left and right sides."}},
            {"vi":"Không khí vào bụng","en":"Air fills the belly","loi":{"vi":"Bụng là nơi chứa thức ăn ở dạ dày. Bộ phận nở ra trong lồng ngực khi hít vào là gì?","en":"The belly holds food in the stomach. What fills with air inside the chest?"}}],
          {"vi":"Trong lồng ngực có hai lá phổi trái và phải cùng nở ra khi hít vào.","en":"There are two lungs, left and right, inside the chest that both fill when breathing in."}),
        q("s2-br-air-tt2", "s2-breathing", 1,
          {"vi":"Bi vẽ đường đi của không khí khi hít vào như hình. Bi vẽ đúng chưa?","en":"Bi drew the path of air when breathing in. Is Bi’s drawing right?"},
          {"vi":"Sai ở ô giữa","en":"Middle box is wrong"},
          [{"vi":"Sai ở ô đầu","en":"First box is wrong","loi":{"vi":"Khi hít vào, không khí từ bên ngoài đi vào cơ thể qua đâu trước?","en":"When you breathe in, where does air from outside enter first?"}},
            {"vi":"Đúng cả ba ô","en":"All boxes are right","loi":{"vi":"Thức ăn đi đâu, không khí đi đâu? Con nhớ lại hai đường đó nhé.","en":"Where does food go, and where does air go? Think of the two paths."}}],
          {"vi":"Không khí từ mũi qua khí quản tới phổi. Dạ dày là nơi chứa thức ăn.","en":"Air goes from the nose through the windpipe to the lungs. The stomach is for food."},
          {"loai":"day","o":[{"vi":"Mũi","en":"Nose"},{"vi":"Dạ dày","en":"Stomach"},{"vi":"Hai lá phổi","en":"Two lungs"}],"alt":{"vi":"Sơ đồ Bi vẽ gồm ba ô nối tiếp: mũi, dạ dày, hai lá phổi.","en":"Bi’s three-step diagram: nose, stomach, two lungs."}}),
        q("s2-br-care-de1", "s2-breathing", 1,
          {"vi":"Biểu đồ ghi số nhịp thở bạn An đếm thử trong 1 phút. Lúc nào An thở nhanh nhất?","en":"The chart shows An’s sample breaths in 1 minute. When did An breathe fastest?"},
          {"vi":"Lúc chạy sân","en":"While running"},
          [{"vi":"Lúc ngồi đọc","en":"While reading","loi":{"vi":"Thở nhanh nhất nghĩa là số nhịp trong 1 phút nhiều nhất. Con so chiều cao ba cột nhé.","en":"Breathing fastest means the most breaths in 1 minute. Compare the heights of the three bars."}},
            {"vi":"Lúc đi bộ","en":"While walking","loi":{"vi":"Cột đi bộ cao hơn ngồi đọc, nhưng đã phải cột cao nhất trong biểu đồ chưa nhỉ?","en":"Walking is taller than reading, but is it the tallest bar on the chart?"}}],
          {"vi":"Cột chạy sân cao nhất với 35 nhịp trong 1 phút vì khi chạy cơ thể cần nhiều khí hơn.","en":"Running is tallest at 35 breaths in 1 minute because running needs more air."},
          {"loai":"cot","donVi":{"vi":"nhịp","en":"breaths"},"vach":5,"cot":[{"nhan":{"vi":"Ngồi đọc","en":"Reading"},"so":20},{"nhan":{"vi":"Đi bộ","en":"Walking"},"so":25},{"nhan":{"vi":"Chạy sân","en":"Running"},"so":35}],"alt":{"vi":"Biểu đồ cột số nhịp thở bạn An đếm thử trong 1 phút: ngồi đọc 20, đi bộ 25, chạy sân 35.","en":"Bar chart of An’s sample breaths in 1 minute: reading 20, walking 25, running 35."}}),
        q("s2-br-care-de2", "s2-breathing", 0,
          {"vi":"Khi thở bình thường hằng ngày, con nên thở bằng bộ phận nào để giữ sạch đường thở?","en":"During normal daily breathing, how should you breathe to help keep your airways clean?"},
          {"vi":"Thở bằng mũi","en":"Through the nose"},
          [{"vi":"Há miệng thở","en":"Through the mouth","loi":{"vi":"Trong lỗ mũi có lông nhỏ giữ bụi. Trong miệng có không?","en":"Tiny hairs in the nose catch dust. Are there any in your mouth?"}},
            {"vi":"Mũi hay miệng như nhau","en":"Nose or mouth, no difference","loi":{"vi":"Con soi gương nhìn lỗ mũi và miệng xem có gì khác nhau nhé.","en":"Look at your nose and mouth in a mirror. What is different?"}}],
          {"vi":"Lông nhỏ trong mũi giữ bớt bụi, nên không khí vào phổi sạch hơn.","en":"Tiny hairs in the nose catch some dust, so cleaner air reaches the lungs."}),
        q("s2-br-care-tt1", "s2-breathing", 2,
          {"vi":"Nhìn bảng, giờ ra chơi con nên chọn chỗ nào để giữ đường thở sạch khoẻ?","en":"Looking at the table, where should you play at break time for clean airways?"},
          {"vi":"Sân có cây","en":"The shady yard"},
          [{"vi":"Gần bếp củi","en":"By the wood stove","loi":{"vi":"Hít phải nhiều khói không tốt cho mũi và phổi. Con tìm nơi không khí sạch trong bảng nhé.","en":"Breathing in smoke is bad for your nose and lungs. Find the place with fresh air."}},
            {"vi":"Gần chỗ rác","en":"By the rubbish","loi":{"vi":"Nơi có bụi và mùi không tốt cho đường thở. Con xem nơi nào không khí trong lành nhất nhé.","en":"Dusty, smelly air is not good for breathing. Check which place has fresh air."}}],
          {"vi":"Sân có cây thoáng, ít khói bụi, nên tốt cho mũi và phổi.","en":"The shady yard is airy with little smoke or dust, so it is good for your nose and lungs."},
          {"loai":"bang","cot":[{"vi":"Chỗ chơi","en":"Place"},{"vi":"Không khí","en":"Air"}],"hang":[[{"vi":"Sân có cây","en":"Shady yard"},{"vi":"Thoáng","en":"Airy"}],[{"vi":"Bếp củi","en":"Wood stove"},{"vi":"Nhiều khói","en":"Smoky"}],[{"vi":"Chỗ rác","en":"By rubbish"},{"vi":"Có bụi","en":"Dusty"}]],"alt":{"vi":"Bảng ba chỗ chơi: sân có cây thoáng, bếp củi nhiều khói, gần chỗ rác có bụi.","en":"Table of three play spots: shady yard airy, wood stove smoky, by the rubbish dusty."}}),
        q("s2-br-care-tt2", "s2-breathing", 2,
          {"vi":"Lớp quét nhà nhiều bụi. Mai kéo khẩu trang xuống dưới mũi, bảo che miệng là đủ. Mai nói đúng không?","en":"The class is sweeping up dust. Mai pulls the mask below the nose and says covering the mouth is enough. Is Mai right?"},
          {"vi":"Sai, bụi vào theo mũi","en":"No, dust gets in the nose"},
          [{"vi":"Đúng, che miệng là đủ","en":"Yes, the mouth is enough","loi":{"vi":"Con đang thở vào bằng chỗ nào? Chỗ đó đã được che chưa?","en":"Where are you breathing in right now? Is that place covered?"}},
            {"vi":"Đúng, mũi chặn hết bụi","en":"Yes, the nose stops all dust","loi":{"vi":"Mũi giữ được một phần bụi. Chỗ nhiều bụi thì con cần thêm gì nữa?","en":"The nose catches some dust. What else helps in a dusty place?"}}],
          {"vi":"Con thở bằng mũi, nên khẩu trang phải che cả mũi và miệng.","en":"You breathe through your nose, so a mask must cover both nose and mouth."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { tnxh2: KL.tnxh2BaiMoi2Drills };
})(typeof window === 'undefined' ? globalThis : window);
