/* Bộ luyện Tự nhiên và Xã hội 2 cho các bài mới, phần 6: 4 kĩ năng, mỗi kĩ năng 4 câu (de1 hiểu, de2 dùng, tt1 đời thực, tt2 xem lại lời bạn hoặc đổi một điều).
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
      var need = h.cot.map(function (c, i) { return Math.max.apply(null, [long(c)].concat(h.hang.map(function (r) { return long(r[i]); }))) * 13 + 16; });
      var sum = need.reduce(function (a, b) { return a + b; }, 0), W = Math.min(376, Math.max(280, sum)), x0 = 200 - W / 2, edge = [x0], s, H = 42;
      need.forEach(function (w, i) { edge.push(edge[i] + w * W / sum); });
      s = box(x0, 14, W, H, '#e0f2fe', LINE, 0, ' data-part="head"');
      h.hang.forEach(function (r, k) { s += box(x0, 14 + (k + 1) * H, W, H, '#ffffff', LINE, 0, ' data-part="row"'); });
      [h.cot].concat(h.hang).forEach(function (r, k) { r.forEach(function (c, i) { s += sw((edge[i] + edge[i + 1]) / 2, 14 + k * H + 28, c); }); });
      edge.slice(1, -1).forEach(function (x) { s += ln(x, 14, x, 14 + (h.hang.length + 1) * H, LINE); });
      return [28 + (h.hang.length + 1) * H, s];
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

  KL.tnxh2BaiMoi6Drills = [
    {
      id: "tnxh2-bm-giu-noi-song", title: {"vi":"Tự nhiên và Xã hội 2 · Luyện: giữ nơi sống","en":"Nature and Society 2 · Practise: looking after habitats"}, goal: GOAL,
      levels: [
        lv("s2-hc-impact", "Nhận ra việc làm hại hay giữ nơi sống", "Telling what harms or helps habitats"),
        lv("s2-hc-action", "Chọn việc làm đúng cho cây và con vật", "Choosing the right thing to do for plants and animals")
      ],
      questions: [
        q("s2-hc-impact-de1", "s2-habitat-care", 1,
          {"vi":"Bảng ghi ba việc và nơi làm. Việc nào hại nơi sống của cá, tôm?","en":"The table shows three jobs and where they are done. Which harms the home of fish and shrimps?"},
          {"vi":"Đổ dầu thừa","en":"Pouring out used oil"},
          [{"vi":"Tưới cây non","en":"Watering young trees","loi":{"vi":"Nước sạch tưới trong vườn có làm bẩn nơi cá, tôm ở không?","en":"Does clean water in a garden dirty the place where fish live?"}},
            {"vi":"Gom rác nhựa","en":"Picking up plastic","loi":{"vi":"Gom rác ven hồ thì rác còn trôi xuống nước được không?","en":"If the plastic is picked up, can it still blow into the lake?"}}],
          {"vi":"Dầu đổ xuống mương làm nước bẩn, cá và tôm khó sống.","en":"Oil in a ditch makes the water dirty, so fish and shrimps struggle to live."},
          {"loai":"bang","cot":[{"vi":"Việc làm","en":"Job"},{"vi":"Nơi làm","en":"Place"}],"hang":[[{"vi":"Đổ dầu thừa","en":"Pour out oil"},{"vi":"Mương nước","en":"Ditch"}],[{"vi":"Tưới cây non","en":"Water young trees"},{"vi":"Vườn nhà","en":"Garden"}],[{"vi":"Gom rác nhựa","en":"Pick up plastic"},{"vi":"Ven hồ","en":"Lakeside"}]],"alt":{"vi":"Bảng việc làm và nơi làm: đổ dầu thừa ở mương nước, tưới cây non ở vườn nhà, gom rác nhựa ở ven hồ.","en":"Jobs and places: pour out oil in a ditch, water young trees in the garden, pick up plastic by the lake."}}),
        q("s2-hc-impact-de2", "s2-habitat-care", 0,
          {"vi":"Chặt hết cây ven suối rồi mưa to. Ô trống là chuyện gì?","en":"All the trees by a stream are cut down, then it rains hard. What goes in the blank box?"},
          {"vi":"Đất trôi, nước đục","en":"Soil washes in, muddy water"},
          [{"vi":"Nước mát hơn","en":"The water gets cooler","loi":{"vi":"Không còn bóng cây, nắng chiếu thẳng xuống suối thì nước ra sao?","en":"With no shade, the sun shines straight on the stream. What happens to the water?"}},
            {"vi":"Lá rụng xuống nhiều hơn","en":"More leaves fall in","loi":{"vi":"Cây ven suối còn không? Lá rụng từ đâu xuống?","en":"Are there still trees by the stream? Where would the leaves come from?"}}],
          {"vi":"Rễ cây giữ đất. Mất cây, mưa cuốn đất xuống suối, nước đục, cá có thể khó sống.","en":"Tree roots hold soil. Without them, rain washes soil in, and fish may struggle."},
          {"loai":"day","o":[{"vi":"Chặt hết cây ven suối","en":"Trees by a stream cut"},{"vi":"Mưa to","en":"Heavy rain"},{"vi":"…","en":"…"},{"vi":"Cá khó sống","en":"Fish struggle"}],"alt":{"vi":"Dãy bốn ô: chặt hết cây ven suối, mưa to, ô trống, cá khó sống.","en":"Four boxes: trees by a stream cut, heavy rain, blank, fish struggle."}}),
        q("s2-hc-impact-tt1", "s2-habitat-care", 2,
          {"vi":"Con dọn vườn cùng ông. Việc nào có thể hại cây và con vật quanh vườn?","en":"You help Grandad in the garden. Which job could harm plants and animals there?"},
          {"vi":"Đốt túi nhựa","en":"Burning plastic bags"},
          [{"vi":"Ủ lá làm phân","en":"Composting leaves","loi":{"vi":"Lá ủ thành phân thì cây có thêm chất nuôi hay bị hại?","en":"When leaves turn into compost, does it feed the plants or harm them?"}},
            {"vi":"Tỉa cành khô","en":"Trimming dry twigs","loi":{"vi":"Cành đã khô rồi, bỏ đi thì cây có mất gì không con?","en":"The twigs are already dry. Does the tree lose anything?"}}],
          {"vi":"Đốt nhựa sinh khói độc, hại cây, con vật và cả người. Túi nhựa nên bỏ vào thùng rác.","en":"Burning plastic makes toxic smoke that harms plants, animals and people. Put bags in the bin."},
          {"loai":"bang","cot":[{"vi":"Việc trong vườn","en":"Garden job"},{"vi":"Nơi làm","en":"Place"}],"hang":[[{"vi":"Ủ lá làm phân","en":"Compost leaves"},{"vi":"Góc vườn","en":"Corner"}],[{"vi":"Đốt túi nhựa","en":"Burn plastic bags"},{"vi":"Cạnh ao","en":"By the pond"}],[{"vi":"Tỉa cành khô","en":"Trim dry twigs"},{"vi":"Gốc ổi","en":"Guava tree"}]],"alt":{"vi":"Bảng việc trong vườn: ủ lá làm phân ở góc vườn, đốt túi nhựa cạnh ao, tỉa cành khô ở gốc ổi.","en":"Garden jobs: compost leaves in the corner, burn plastic bags by the pond, trim dry twigs on the guava tree."}}),
        q("s2-hc-impact-tt2", "s2-habitat-care", 2,
          {"vi":"Xóm vớt hết rác dưới kênh nhưng vẫn đổ nước bẩn xuống. Cá đã dễ sống chưa?","en":"Neighbours clear all the litter from a canal but still pour dirty water in. Can fish live well now?"},
          {"vi":"Chưa, nước còn bẩn","en":"Not yet, it is still dirty"},
          [{"vi":"Rồi, vì đã hết rác","en":"Yes, the litter is gone","loi":{"vi":"Con xem bảng: còn việc nào chưa làm?","en":"Look at the table: which job is not done yet?"}},
            {"vi":"Rồi, cá quen nước bẩn","en":"Yes, fish get used to it","loi":{"vi":"Nước bẩn có ít khí thở hơn. Cá có dễ thở không?","en":"Dirty water holds less air to breathe. Is that easy for fish?"}}],
          {"vi":"Vớt rác là tốt nhưng chưa đủ. Ngừng đổ nước bẩn thì nước mới sạch dần.","en":"Clearing litter is good but not enough. The water gets cleaner once the dirty water stops."},
          {"loai":"bang","cot":[{"vi":"Việc ở con kênh","en":"Canal job"},{"vi":"Đã làm?","en":"Done?"}],"hang":[[{"vi":"Vớt rác","en":"Clear litter"},{"vi":"Rồi","en":"Yes"}],[{"vi":"Ngừng đổ nước bẩn","en":"Stop dirty water"},{"vi":"Chưa","en":"Not yet"}]],"alt":{"vi":"Bảng việc ở con kênh: vớt rác đã làm, ngừng đổ nước bẩn chưa làm.","en":"Canal jobs: clear litter, done; stop dirty water, not yet."}}),
        q("s2-hc-action-de1", "s2-habitat-care", 0,
          {"vi":"Trong công viên, một bạn định bẻ cành hoa. Con nói gì với bạn?","en":"In the park, a child is about to snap off a flowering twig. What do you say?"},
          {"vi":"Để hoa trên cây nhé","en":"Leave it on the tree"},
          [{"vi":"Bẻ cành nhỏ thôi nhé","en":"Just take a small one","loi":{"vi":"Cành nhỏ bị bẻ thì lá và nụ trên cành đó ra sao?","en":"If a small twig is snapped off, what happens to its leaves and buds?"}},
            {"vi":"Cây còn nhiều hoa mà","en":"There are plenty left","loi":{"vi":"Nếu ai đi qua cũng bẻ một cành thì cây còn lại gì?","en":"If everyone who walks by takes one, what is left on the tree?"}}],
          {"vi":"Hoa trên cây cho ong, bướm hút mật, và ai đi qua cũng được ngắm.","en":"Flowers on the tree feed bees and butterflies, and everyone can enjoy them."}),
        q("s2-hc-action-de2", "s2-habitat-care", 1,
          {"vi":"Lớp dọn bãi cỏ và thấy ba vật như bảng. Gặp mảnh kính, con làm gì?","en":"Your class tidies the grass and finds the things in the table. What do you do about the glass?"},
          {"vi":"Báo người lớn dọn","en":"Tell a grown-up"},
          [{"vi":"Nhặt thật nhẹ tay","en":"Pick it up gently","loi":{"vi":"Kính sắc thì cầm nhẹ có chắc không đứt tay không con?","en":"Glass is sharp. Is holding it gently sure to be safe?"}},
            {"vi":"Gạt vào bụi cây","en":"Push it into a bush","loi":{"vi":"Con vật nhỏ hay chui vào bụi cây thì sao?","en":"What about the small animals that hide in the bush?"}}],
          {"vi":"Mảnh kính rất sắc. Con đứng xa và báo thầy cô hoặc người lớn dọn.","en":"Broken glass is very sharp. Stay back and tell a teacher or another adult."},
          {"loai":"bang","cot":[{"vi":"Vật thấy","en":"Item found"},{"vi":"Đặc điểm","en":"Feature"}],"hang":[[{"vi":"Vỏ chai nhựa","en":"Plastic bottle"},{"vi":"Nhẹ, không sắc","en":"Light, blunt"}],[{"vi":"Mảnh kính vỡ","en":"Broken glass"},{"vi":"Rất sắc nhọn","en":"Very sharp"}],[{"vi":"Giấy gói bánh","en":"Sweet wrapper"},{"vi":"Mềm, dễ gom","en":"Soft, light"}]],"alt":{"vi":"Bảng ba vật trên bãi cỏ: Vỏ chai nhựa nhẹ không sắc, Mảnh kính vỡ rất sắc nhọn, Giấy gói bánh mềm dễ gom.","en":"Table of three items on the grass: Plastic bottle is light and blunt, Broken glass is very sharp, Sweet wrapper is soft and light."}}),
        q("s2-hc-action-tt1", "s2-habitat-care", 1,
          {"vi":"Nhà bác không nuôi được chim cảnh nữa. Cách nào tốt cho chim?","en":"My uncle can no longer keep his pet bird. What is best for the bird?"},
          {"vi":"Gửi người biết chăm","en":"Give it to a good carer"},
          [{"vi":"Thả ở công viên","en":"Free it in the park","loi":{"vi":"Chim quen được cho ăn trong lồng. Ra công viên nó tự tìm ăn được không?","en":"This bird is used to being fed. Could it find its own food in the park?"}},
            {"vi":"Thả vào rừng","en":"Free it in the forest","loi":{"vi":"Chim chưa từng sống trong rừng. Nó có biết tránh con vật săn mồi không?","en":"It has never lived in a forest. Would it know how to escape hunters?"}}],
          {"vi":"Chim nuôi trong lồng khó tự kiếm ăn và tự tránh nguy hiểm, nên cần người chăm.","en":"A caged bird struggles to find food and avoid danger, so it needs a carer."}),
        q("s2-hc-action-tt2", "s2-habitat-care", 0,
          {"vi":"Nhặt rác vườn trường xong, Lan nói tay nhìn sạch nên khỏi rửa. Lan đúng không?","en":"After picking up litter, Lan says her hands look clean, so no need to wash. Is Lan right?"},
          {"vi":"Sai, cần rửa xà phòng","en":"No, wash with soap"},
          [{"vi":"Đúng, tay sạch rồi","en":"Yes, they are clean","loi":{"vi":"Có thứ bẩn nào nhỏ tới mức mắt không thấy không con?","en":"Can some dirt be too small to see?"}},
            {"vi":"Sai, nhưng phủi là đủ","en":"No, but a quick brush will do","loi":{"vi":"Phủi tay thì thứ bẩn nhỏ xíu có rơi hết không?","en":"Does brushing get rid of the tiny dirt you cannot see?"}}],
          {"vi":"Trên tay có thể có vi khuẩn mắt không thấy. Nhặt rác xong, rửa tay với xà phòng.","en":"Hands can carry germs you cannot see. After picking up litter, wash with soap."})
      ]
    },
    {
      id: "tnxh2-bm-giao-thong", title: {"vi":"Tự nhiên và Xã hội 2 · Luyện: đường và phương tiện","en":"Nature and Society 2 · Practise: routes and vehicles"}, goal: GOAL,
      levels: [
        lv("s2-tr-classify", "Xếp phương tiện vào đúng loại đường", "Matching vehicles to their routes"),
        lv("s2-tr-choose", "Chọn phương tiện, nơi đón khách hợp chuyến đi", "Choosing vehicles and boarding places for a trip")
      ],
      questions: [
        q("s2-tr-classify-de1", "s2-transport", 2,
          {"vi":"Phương tiện nào trong bảng có bánh xe nhưng không thuộc đường bộ?","en":"Which vehicle in the table has wheels but is not road transport?"},
          {"vi":"Máy bay","en":"Aeroplane"},
          [{"vi":"Xe đạp","en":"Bicycle","loi":{"vi":"Xe đạp có bánh. Nó chạy ở đâu con nhỉ?","en":"A bicycle has wheels. Where does it travel?"}},
            {"vi":"Ca nô","en":"Motorboat","loi":{"vi":"Ca nô không đi đường bộ. Nhưng nó có bánh xe không?","en":"A motorboat is not on the road. But does it have wheels?"}}],
          {"vi":"Máy bay có bánh để chạy trên đường băng, nhưng chở khách bằng đường hàng không.","en":"An aeroplane has wheels for the runway, but it carries people by air."},
          {"loai":"bang","cot":[{"vi":"Phương tiện","en":"Vehicle"},{"vi":"Bánh xe","en":"Wheels"}],"hang":[[{"vi":"Ca nô","en":"Motorboat"},{"vi":"Không","en":"No"}],[{"vi":"Máy bay","en":"Aeroplane"},{"vi":"Có","en":"Yes"}],[{"vi":"Xe đạp","en":"Bicycle"},{"vi":"Có","en":"Yes"}]],"alt":{"vi":"Bảng phương tiện: ca nô không có bánh xe, máy bay có, xe đạp có.","en":"Vehicles: the motorboat has no wheels, the aeroplane has wheels, the bicycle has wheels."}}),
        q("s2-tr-classify-de2", "s2-transport", 2,
          {"vi":"Phương tiện nào hợp với ô có dấu hỏi?","en":"Which vehicle belongs in the box with the question mark?"},
          {"vi":"Tàu hoả","en":"Train"},
          [{"vi":"Xe buýt","en":"Bus","loi":{"vi":"Xe buýt chạy trên mặt đường hay trên đường ray?","en":"Does a bus run on a road or on rails?"}},
            {"vi":"Thuyền máy","en":"Motorboat","loi":{"vi":"Thuyền máy đi trên sông, hồ. Sông, hồ có đường ray không?","en":"A motorboat goes on rivers and lakes. Do they have rails?"}}],
          {"vi":"Tàu hoả chạy trên đường ray nên thuộc đường sắt.","en":"A train runs on rails, so it is railway transport."},
          {"loai":"bang","cot":[{"vi":"Loại đường","en":"Route"},{"vi":"Ví dụ","en":"Example"}],"hang":[[{"vi":"Đường bộ","en":"Road"},{"vi":"Xe máy, xe tải","en":"Lorry, moped"}],[{"vi":"Đường thuỷ","en":"Waterway"},{"vi":"Tàu chở hàng","en":"Cargo ship"}],[{"vi":"Đường sắt","en":"Railway"},{"vi":"?","en":"?"}]],"alt":{"vi":"Bảng phân loại ba nhóm đường: Đường bộ có xe máy, xe tải; Đường thuỷ có tàu chở hàng; Đường sắt có dấu hỏi chấm.","en":"Sorting table of three route types: Road has lorry and moped, Waterway has cargo ship, Railway has a question mark."}}),
        q("s2-tr-classify-tt1", "s2-transport", 0,
          {"vi":"Nhà Na đi chơi ba chặng như hình. Chuyến đi dùng mấy loại đường?","en":"Na's family takes a trip in three parts. How many kinds of route do they use?"},
          {"vi":"3 loại","en":"3 kinds"},
          [{"vi":"1 loại","en":"1 kind","loi":{"vi":"Taxi và máy bay có đi chung một loại đường không con?","en":"Do a taxi and an aeroplane use the same kind of route?"}},
            {"vi":"2 loại","en":"2 kinds","loi":{"vi":"Con xem lại chặng cuối: từ bờ ra đảo thì đi trên gì?","en":"Check the last part: what do you travel on from the shore to an island?"}}],
          {"vi":"Taxi đi đường bộ, máy bay đi đường hàng không, tàu ra đảo đi đường thuỷ: 3 loại.","en":"The taxi goes by road, the plane by air and the boat by water: 3 kinds."},
          {"loai":"day","o":[{"vi":"Xe taxi ra sân bay","en":"Taxi to the airport"},{"vi":"Máy bay tới tỉnh biển","en":"Fly to coastal town"},{"vi":"Tàu cao tốc ra đảo","en":"Fast boat to island"}],"alt":{"vi":"Chuỗi ba chặng đi: Xe taxi ra sân bay, rồi Máy bay tới tỉnh biển, rồi Tàu cao tốc ra đảo.","en":"Three-leg journey chain: Taxi to the airport, then Fly to coastal town, then Fast boat to island."}}),
        q("s2-tr-classify-tt2", "s2-transport", 1,
          {"vi":"Khôi xếp thuyền buồm vào đường hàng không vì gió đẩy nó. Khôi đúng không?","en":"Khoi says a sailing boat travels by air because the wind pushes it. Is Khoi right?"},
          {"vi":"Sai, là đường thuỷ","en":"No, it is by water"},
          [{"vi":"Đúng, vì nhờ gió đẩy","en":"Yes, the wind pushes it","loi":{"vi":"Gió đẩy cánh buồm, còn thân thuyền đang ở trên gì?","en":"The wind pushes the sail, but what is the boat itself on?"}},
            {"vi":"Sai, là đường bộ","en":"No, it is by road","loi":{"vi":"Thuyền buồm có chạy trên mặt đường được không?","en":"Can a sailing boat travel along a road?"}}],
          {"vi":"Thuyền buồm nhờ gió đẩy nhưng vẫn đi trên mặt nước, nên thuộc đường thuỷ.","en":"The wind pushes it, but a sailing boat still travels on water, so it goes by water."}),
        q("s2-tr-choose-de1", "s2-transport", 1,
          {"vi":"Cô Mai kéo va li tới nơi có đường ray để đi xa. Cô đang ở đâu?","en":"Ms Mai takes her suitcase to a place with rails for a long trip. Where is she?"},
          {"vi":"Nhà ga","en":"Railway station"},
          [{"vi":"Bến xe","en":"Bus station","loi":{"vi":"Xe khách chạy trên mặt đường. Nơi nào mới cần đường ray?","en":"Coaches run on roads. Which place needs rails?"}},
            {"vi":"Sân bay","en":"Airport","loi":{"vi":"Máy bay cất cánh từ đường băng hay từ đường ray?","en":"Do planes take off from a runway or from rails?"}}],
          {"vi":"Tàu hoả chạy trên đường ray và đón khách ở nhà ga.","en":"Trains run on rails and pick people up at a railway station."},
          {"loai":"bang","cot":[{"vi":"Nơi đón khách","en":"Boarding place"},{"vi":"Có gì","en":"What it has"}],"hang":[[{"vi":"Bến phà","en":"Ferry pier"},{"vi":"Sát bờ sông","en":"River bank"}],[{"vi":"Sân bay","en":"Airport"},{"vi":"Đường băng","en":"Runway"}],[{"vi":"?","en":"?"},{"vi":"Đường ray","en":"Rails"}]],"alt":{"vi":"Bảng nơi đón khách: bến phà sát bờ sông, sân bay có đường băng, ô dấu hỏi có đường ray.","en":"Boarding places: ferry pier on the river bank, airport with a runway, a question mark with rails."}}),
        q("s2-tr-choose-de2", "s2-transport", 0,
          {"vi":"Theo bảng, muốn sang đảo nhỏ thì đi bằng gì?","en":"From the table, how can you get to the small island?"},
          {"vi":"Tàu thuỷ","en":"Ship"},
          [{"vi":"Ô tô khách","en":"Coach","loi":{"vi":"Con xem hàng đảo nhỏ: ở đó ghi loại đường nào?","en":"Look at the small island row: which route does it have?"}},
            {"vi":"Máy bay","en":"Aeroplane","loi":{"vi":"Máy bay cần sân bay. Hàng đảo nhỏ có ghi sân bay không?","en":"Planes need an airport. Does the small island row have one?"}}],
          {"vi":"Đảo nhỏ chỉ có đường thuỷ, nên đi tàu thuỷ.","en":"The small island can only be reached by water, so go by ship."},
          {"loai":"bang","cot":[{"vi":"Nơi đến","en":"Place"},{"vi":"Đường có","en":"Routes"}],"hang":[[{"vi":"Nhà ngoại","en":"Gran’s house"},{"vi":"Đường bộ","en":"Road"}],[{"vi":"Phố xa","en":"Far city"},{"vi":"Bộ, sân bay","en":"Road, airport"}],[{"vi":"Đảo nhỏ","en":"Small island"},{"vi":"Đường thuỷ","en":"Water"}]],"alt":{"vi":"Bảng nơi đến và đường có: nhà ngoại có đường bộ, phố xa có đường bộ và sân bay, đảo nhỏ có đường thuỷ.","en":"Places and routes: Gran’s house by road, far city by road and air, small island by water."}}),
        q("s2-tr-choose-tt1", "s2-transport", 2,
          {"vi":"Bác Tư ở làng trong bảng, cần chở 20 bao gạo ra chợ. Nên dùng gì?","en":"Mr Tu lives in the village in the table. He must take 20 sacks of rice to market. What should he use?"},
          {"vi":"Ghe chở hàng","en":"Cargo boat"},
          [{"vi":"Xe tải","en":"Lorry","loi":{"vi":"Lối vào làng rộng hay hẹp? Xe tải có vào được không?","en":"Is the way into the village wide or narrow? Could a lorry get in?"}},
            {"vi":"Xe đạp","en":"Bicycle","loi":{"vi":"Xe đạp đi lọt lối nhỏ. Nhưng 20 bao gạo thì chở mấy chuyến?","en":"A bicycle fits the path. But how many trips for 20 sacks?"}}],
          {"vi":"Kênh rộng, hàng nhiều và nặng, nên đi ghe là hợp nhất.","en":"The canal is wide and the load is big and heavy, so a boat fits best."},
          {"loai":"bang","cot":[{"vi":"Đường đi","en":"Way"},{"vi":"Thế nào","en":"What it is like"}],"hang":[[{"vi":"Đường bộ","en":"Road"},{"vi":"Lối nhỏ, hẹp","en":"Narrow path"}],[{"vi":"Đường thuỷ","en":"Water"},{"vi":"Kênh rộng","en":"Wide canal"}]],"alt":{"vi":"Bảng đường tới chợ: đường bộ là lối nhỏ, hẹp; đường thuỷ là kênh rộng.","en":"Ways to market: the road is a narrow path; by water there is a wide canal."}}),
        q("s2-tr-choose-tt2", "s2-transport", 2,
          {"vi":"Nhà Bin chuyển nhiều tủ, giường sang phố bên. Trời đổ mưa thì nên đổi sang xe nào?","en":"Bin's family is moving wardrobes and beds to the next street. If it rains, which vehicle is best?"},
          {"vi":"Xe tải thùng kín","en":"Closed lorry"},
          [{"vi":"Xe tải không mui","en":"Open lorry","loi":{"vi":"Xe này chở nhiều được. Nhưng mưa thì đồ gỗ ra sao?","en":"It can carry a lot. But what happens to the wood in the rain?"}},
            {"vi":"Xe máy","en":"Motorbike","loi":{"vi":"Chiếc giường to có chở gọn trên xe máy được không?","en":"Can a big bed fit safely on a motorbike?"}}],
          {"vi":"Xe tải thùng kín vừa chở được đồ to, vừa che mưa cho đồ đạc.","en":"A closed lorry can carry big things and keep them dry."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { tnxh2: KL.tnxh2BaiMoi6Drills };
})(typeof window === 'undefined' ? globalThis : window);
