/* Bộ luyện Tự nhiên và Xã hội 2 tìm chỗ nhầm và đổi một dữ kiện, phần 3: 8 kĩ năng, mỗi kĩ năng thêm 4 câu (tt5 bài của bạn đúng chưa, tt6 đổi một điều, tt7 nghĩ ngược, tt8 đời thực).
 * Gemini soạn dữ liệu, Claude giải lại từng câu, viết lại lời và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s2-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-tnxh2-tim-loi-3.test.js.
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

  KL.tnxh2TimLoi3Drills = [
    {
      id: "tnxh2-tl-lu-sat-lo", title: {"vi":"Tự nhiên và Xã hội 2 · Tìm chỗ nhầm, đổi một điều: lũ và sạt lở đất","en":"Nature and Society 2 · Spot the slip, change one thing: floods and landslides"}, goal: GOAL,
      levels: [
        lv("s2-fl-cause", "Vì sao có lũ, sạt lở và cây giúp gì", "Why floods and landslides happen and how trees help"),
        lv("s2-fl-safety", "Nhận ra dấu hiệu nguy hiểm và giữ an toàn khi có lũ", "Spotting warning signs and staying safe in floods")
      ],
      questions: [
        q("s2-fl-cause-tt5", "s2-floods-landslides", 0,
          {"vi":"Minh nghĩ cách giữ đất cho sườn đồi, như hình. Minh nghĩ đúng chưa?","en":"Minh thinks of ways to keep soil on a hillside, as shown. Is it right?"},
          {"vi":"Nhầm ở ô 3","en":"Box 3 is wrong"},
          [{"vi":"Đúng cả ba ô","en":"All three are right","loi":{"vi":"Dưới mỗi gốc cây còn có gì bám vào đất?","en":"What is still holding the soil under each stump?"}},
            {"vi":"Nhầm ở ô 2","en":"Box 2 is wrong","loi":{"vi":"Con nhổ thử một bụi cỏ. Đất có bám theo lên không?","en":"Pull up a clump of grass. Does soil come up with it?"}}],
          {"vi":"Gốc cây còn rễ giữ đất. Nhổ gốc lên thì đất tơi ra, dễ trôi hơn.","en":"A stump still has roots that hold soil. Pull it out and the loose soil washes away."},
          {"loai":"day","o":[{"vi":"1) Trồng thêm cây","en":"1) Plant more trees"},{"vi":"2) Giữ cỏ dưới gốc cây","en":"2) Keep grass under trees"},{"vi":"3) Nhổ các gốc cây cũ","en":"3) Pull out old stumps"}],"alt":{"vi":"Ba ô: 1) Trồng thêm cây. 2) Giữ cỏ dưới gốc cây. 3) Nhổ các gốc cây cũ.","en":"Three boxes: 1) Plant more trees. 2) Keep the grass. 3) Pull out old stumps."}}),
        q("s2-fl-cause-tt6", "s2-floods-landslides", 1,
          {"vi":"Mưa trút trong một buổi làm sông dâng cao. Nếu lượng mưa ấy rơi rải ra cả tuần thì sao?","en":"Rain pours down in one morning and the river rises high. What if the same rain fell over a week?"},
          {"vi":"Sông dâng ít hơn","en":"The river rises less"},
          [{"vi":"Sông dâng cao như thế","en":"The river rises just as high","loi":{"vi":"Rót cả ca nước vào phễu một lúc, rồi rót từ từ. Lúc nào nước ứ lại?","en":"Pour a jug into a funnel all at once, then slowly. When does it back up?"}},
            {"vi":"Sông dâng cao hơn","en":"The river rises higher","loi":{"vi":"Trong lúc mưa rơi từ từ, nước sông có kịp chảy đi không?","en":"While the rain falls slowly, does the river have time to flow away?"}}],
          {"vi":"Mưa rải ra thì nước kịp ngấm và chảy đi, nên sông dâng ít hơn.","en":"When rain is spread out, water has time to soak in and flow away."}),
        q("s2-fl-cause-tt7", "s2-floods-landslides", 2,
          {"vi":"Hai đồi cùng gặp một trận mưa, cây nhiều như nhau. Đồi 1 trôi đất nhiều hơn. Vì sao có thể thế?","en":"Two hills get the same rain and have as many trees. Hill 1 loses more soil. Why might that be?"},
          {"vi":"Đồi 1 dốc hơn","en":"Hill 1 is steeper"},
          [{"vi":"Đồi 1 nhiều cỏ hơn","en":"Hill 1 has more grass","loi":{"vi":"Rễ cỏ giữ đất hay làm đất trôi đi?","en":"Do grass roots hold soil or wash it away?"}},
            {"vi":"Đồi 1 thoai thoải hơn","en":"Hill 1 slopes more gently","loi":{"vi":"Đổ nước lên tấm ván dựng nghiêng nhiều và nghiêng ít. Bên nào chảy mạnh?","en":"Pour water on a steep board and a gentle one. Which flows harder?"}}],
          {"vi":"Sườn càng dốc, nước chảy càng mạnh và kéo theo nhiều đất hơn.","en":"The steeper the slope, the harder water flows and the more soil it carries."}),
        q("s2-fl-cause-tt8", "s2-floods-landslides", 0,
          {"vi":"Lá cây và túi ni lông bịt kín miệng cống đầu ngõ. Trời đổ mưa to thì ngõ dễ bị sao?","en":"Leaves and plastic bags block the drain in a lane. Heavy rain comes. What may happen to the lane?"},
          {"vi":"Ngõ bị ngập nước","en":"The lane floods"},
          [{"vi":"Nước vẫn thoát hết","en":"The water still drains away","loi":{"vi":"Nước mưa trong ngõ thường chảy xuống chỗ nào?","en":"Where does rainwater in the lane usually go?"}},
            {"vi":"Túi ni lông hút hết nước","en":"The bags soak up the water","loi":{"vi":"Đổ nước vào túi ni lông, túi có thấm nước như khăn không?","en":"Pour water on a plastic bag. Does it soak it up like a towel?"}}],
          {"vi":"Cống bị bịt thì nước không thoát được. Con báo người lớn, đừng tự thò tay xuống cống.","en":"A blocked drain cannot take water away. Tell an adult; never reach in yourself."}),
        q("s2-fl-safety-tt5", "s2-floods-landslides", 1,
          {"vi":"Nước lũ rút, An theo mẹ về nhà. An làm như hình. An làm đúng chưa?","en":"The flood has gone and An goes home with Mum. An does as shown. Is it right?"},
          {"vi":"Nhầm ở ô 3","en":"Box 3 is wrong"},
          [{"vi":"Đúng cả ba ô","en":"All three are right","loi":{"vi":"Nước lũ đã chảy qua những chỗ nào trước khi ngấm vào quả?","en":"Where had the flood water been before it soaked the fruit?"}},
            {"vi":"Nhầm ở ô 2","en":"Box 2 is wrong","loi":{"vi":"Dây điện rơi có thể còn điện không? Đứng gần thì sao?","en":"Could a fallen wire still be live? What if you stand near?"}}],
          {"vi":"Nước lũ mang nhiều chất bẩn ngấm vào đồ ăn. Quả ngâm nước lũ phải bỏ đi.","en":"Flood water carries dirt and germs into food. Fruit soaked in it must be thrown away."},
          {"loai":"day","o":[{"vi":"1) Đi sau người lớn","en":"1) Walk behind an adult"},{"vi":"2) Tránh xa dây điện rơi","en":"2) Avoid fallen wires"},{"vi":"3) Rửa quả ngâm lũ rồi ăn","en":"3) Wash flooded fruit, eat"}],"alt":{"vi":"Ba ô: 1) Đi sau người lớn. 2) Tránh xa dây điện rơi. 3) Rửa quả ngâm lũ rồi ăn.","en":"Three boxes: 1) Walk behind an adult. 2) Keep away from fallen wires. 3) Wash flooded fruit and eat it."}}),
        q("s2-fl-safety-tt6", "s2-floods-landslides", 2,
          {"vi":"Mọi hôm hai mẹ con đi đường 1 cho gần. Nay đã mưa lớn mấy ngày liền. Nên đi đường nào?","en":"Mum and child usually take road 1, the shortest. It has rained hard for days. Which road now?"},
          {"vi":"Đường 3","en":"Road 3"},
          [{"vi":"Đường 1","en":"Road 1","loi":{"vi":"Mưa nhiều ngày thì đất trên sườn đồi thành ra thế nào?","en":"After days of rain, what happens to the soil on the hillside?"}},
            {"vi":"Đường 2","en":"Road 2","loi":{"vi":"Mưa nhiều ngày thì nước suối cao lên hay thấp đi?","en":"After days of rain, is the stream higher or lower?"}}],
          {"vi":"Đường 3 xa nhất nhưng tránh được cả chân đồi lẫn bờ suối.","en":"Road 3 is the longest, but it keeps away from both the hill and the stream."},
          {"loai":"bang","cot":[{"vi":"Số","en":"Road"},{"vi":"Đi mất","en":"Takes"},{"vi":"Đi qua","en":"Passes"}],"hang":[["1",{"vi":"10 phút","en":"10 min"},{"vi":"chân đồi","en":"foot of hill"}],["2",{"vi":"15 phút","en":"15 min"},{"vi":"ven suối","en":"the stream"}],["3",{"vi":"25 phút","en":"25 min"},{"vi":"khu nhà","en":"houses"}]],"alt":{"vi":"Bảng ba con đường: đường 1 đi 10 phút, men chân đồi; đường 2 đi 15 phút, ven suối; đường 3 đi 25 phút, qua khu nhà.","en":"Three roads: road 1, 10 minutes, under the hill; road 2, 15 minutes, by the stream; road 3, 25 minutes, past the houses."}}),
        q("s2-fl-safety-tt7", "s2-floods-landslides", 0,
          {"vi":"5 giờ chiều nước lũ tới xóm. Đi lên chỗ cao mất 1 giờ. Nhà nào kịp tới nơi?","en":"The water will reach the village at 5 pm. High ground is 1 hour away. Which family gets there in time?"},
          {"vi":"Nhà Tâm","en":"Tam’s family"},
          [{"vi":"Nhà Lan","en":"Lan’s family","loi":{"vi":"Nhà này đi lúc nào? Thêm 1 giờ nữa là mấy giờ?","en":"When do they leave? What time is it 1 hour later?"}},
            {"vi":"Nhà Bình","en":"Binh’s family","loi":{"vi":"Lúc nhà này ra khỏi cửa thì nước đang ở đâu?","en":"Where is the water when this family leaves home?"}}],
          {"vi":"Đi lúc 3 giờ thì 4 giờ tới nơi. Nghe báo lũ, đi càng sớm càng tốt.","en":"Leaving at 3, they arrive at 4. When a flood is coming, the sooner you go the better."},
          {"loai":"bang","cot":[{"vi":"Nhà","en":"Family"},{"vi":"Giờ đi","en":"Leaves at"}],"hang":[[{"vi":"Lan","en":"Lan"},{"vi":"4 giờ rưỡi","en":"half past 4"}],[{"vi":"Tâm","en":"Tam"},{"vi":"3 giờ","en":"3 o’clock"}],[{"vi":"Bình","en":"Binh"},{"vi":"5 giờ","en":"5 o’clock"}]],"alt":{"vi":"Bảng giờ đi: nhà Lan 4 giờ rưỡi, nhà Tâm 3 giờ, nhà Bình 5 giờ.","en":"Leaving times: Lan’s family half past 4, Tam’s family 3 o’clock, Binh’s family 5 o’clock."}}),
        q("s2-fl-safety-tt8", "s2-floods-landslides", 1,
          {"vi":"Cả xóm lên trường tránh lũ. Khi nào thì cả nhà về được?","en":"The whole village is at the school, safe from the flood. When can your family go home?"},
          {"vi":"Khi có báo đã an toàn","en":"When told it is safe"},
          [{"vi":"Khi trời vừa tạnh mưa","en":"As soon as rain stops","loi":{"vi":"Tạnh mưa rồi, nước trên núi đã chảy xuống hết chưa?","en":"When the rain stops, has all the water come down the mountains?"}},
            {"vi":"Khi các bạn thấy buồn","en":"When the children feel bored","loi":{"vi":"Ở lại chơi thêm một lúc và về gặp nước lũ, điều nào nguy hiểm hơn?","en":"Which is more dangerous: waiting longer, or meeting the flood on the way?"}}],
          {"vi":"Tạnh mưa rồi nước vẫn có thể dâng, nên chờ thông báo rồi về cùng người lớn.","en":"Water may still rise after the rain, so wait to be told, then go with an adult."})
      ]
    },
    {
      id: "tnxh2-tl-an-toan-nha", title: {"vi":"Tự nhiên và Xã hội 2 · Tìm chỗ nhầm, đổi một điều: an toàn trong nhà","en":"Nature and Society 2 · Spot the slip, change one thing: safety at home"}, goal: GOAL,
      levels: [
        lv("s2-hs-poison", "Phòng tránh ngộ độc trong nhà", "Preventing poisoning at home"),
        lv("s2-hs-clean", "Giữ nhà sạch và ăn uống an toàn", "Keeping home clean and food safe")
      ],
      questions: [
        q("s2-hs-poison-tt5", "s2-home-safety", 2,
          {"vi":"Bà soạn lại tủ thuốc, Nga phụ bà như hình. Nga làm đúng chưa?","en":"Grandma tidies the medicine cupboard and Nga helps as shown. Is it right?"},
          {"vi":"Đúng cả ba ô","en":"All three are right"},
          [{"vi":"Nhầm ở ô 1","en":"Box 1 is wrong","loi":{"vi":"Hộp hết hạn mà để lẫn vào tủ thì lần sau dễ xảy ra chuyện gì?","en":"If an out-of-date box stays in the cupboard, what may happen next time?"}},
            {"vi":"Nhầm ở ô 3","en":"Box 3 is wrong","loi":{"vi":"Bụi thuốc dính trên ngón tay có thể đi vào đâu lúc con ăn?","en":"Where could medicine dust on your fingers go when you eat?"}}],
          {"vi":"Báo bà hộp hết hạn, không tự bóc thuốc và rửa tay sau đó đều đúng.","en":"Telling Grandma, not opening medicine and washing hands are all right."},
          {"loai":"day","o":[{"vi":"1) Hộp hết hạn thì báo bà","en":"1) Out of date: tell Gran"},{"vi":"2) Không tự bóc thuốc","en":"2) Do not open medicine"},{"vi":"3) Xong việc thì rửa tay","en":"3) Wash hands after"}],"alt":{"vi":"Ba ô: 1) Hộp hết hạn thì báo bà. 2) Không tự bóc thuốc. 3) Xong việc thì rửa tay.","en":"Three boxes: 1) Tell Grandma about old boxes. 2) Do not open medicine. 3) Wash hands after."}}),
        q("s2-hs-poison-tt6", "s2-home-safety", 0,
          {"vi":"Chai nước rửa bát để dưới thấp, có chữ “Không uống” thật to. Em bé 2 tuổi an toàn chưa?","en":"Washing-up liquid is kept low down with a big “Do not drink” label. Is a 2-year-old safe?"},
          {"vi":"Chưa, em chưa biết đọc","en":"No, the child cannot read"},
          [{"vi":"Rồi, chữ to dễ thấy","en":"Yes, the words are big","loi":{"vi":"Em bé nhìn những chữ ấy thì hiểu được gì?","en":"What can a 2-year-old understand from those words?"}},
            {"vi":"Rồi, em sẽ hỏi mẹ","en":"Yes, the child will ask Mum","loi":{"vi":"Em bé 2 tuổi thấy vật lạ thường làm gì trước tiên?","en":"What does a 2-year-old often do first with a new thing?"}}],
          {"vi":"Nhãn chỉ giúp người biết đọc. Vẫn phải cất chai trên cao, có khoá.","en":"A label only helps people who can read. The bottle must still be locked up high."}),
        q("s2-hs-poison-tt7", "s2-home-safety", 1,
          {"vi":"Chiều nay có em bé tới chơi. Trong bảng, mấy món cần cất lên cao?","en":"A toddler is visiting this afternoon. How many things in the table must be put up high?"},
          {"vi":"2 món","en":"2 things"},
          [{"vi":"1 món","en":"1 thing","loi":{"vi":"Em bé có thể mở túi ra xem không? Trong túi có gì?","en":"Could a toddler open the bag? What is in it?"}},
            {"vi":"3 món","en":"3 things","loi":{"vi":"Món nào trong bảng em bé ăn được cùng người lớn?","en":"Which one could the toddler eat with an adult?"}}],
          {"vi":"Nước lau sàn và vỉ thuốc trong túi đều ở chỗ em bé với tới, phải cất lên cao.","en":"The floor cleaner and the pills in the bag are both within reach, so move them up."},
          {"loai":"bang","cot":[{"vi":"Món","en":"Thing"},{"vi":"Đang ở","en":"Where"}],"hang":[[{"vi":"nước lau sàn","en":"floor cleaner"},{"vi":"gầm bếp","en":"under sink"}],[{"vi":"vỉ thuốc","en":"pills"},{"vi":"túi trên ghế","en":"bag on chair"}],[{"vi":"quả chuối","en":"banana"},{"vi":"bàn ăn","en":"table"}]],"alt":{"vi":"Bảng ba món và chỗ để: nước lau sàn ở gầm bếp, vỉ thuốc trong túi trên ghế, quả chuối trên bàn ăn.","en":"Three things and where they are: floor cleaner under the sink, pills in a bag on a chair, a banana on the table."}}),
        q("s2-hs-poison-tt8", "s2-home-safety", 2,
          {"vi":"Con thấy chim ăn quả đỏ lạ ở bụi cây. Con ăn thử được không?","en":"You see a bird eating strange red berries on a bush. Can you try one?"},
          {"vi":"Không, quả có thể độc","en":"No, they may be poisonous"},
          [{"vi":"Được, chim ăn không sao","en":"Yes, the bird is fine","loi":{"vi":"Bụng chim và bụng người có giống nhau không?","en":"Is a bird’s stomach the same as a person’s?"}},
            {"vi":"Được, nếu rửa thật sạch","en":"Yes, if you wash them","loi":{"vi":"Rửa thì sạch bụi ở vỏ. Còn thứ nằm bên trong quả thì sao?","en":"Washing cleans the skin. What about what is inside?"}}],
          {"vi":"Có quả chim ăn được mà người ăn vào bị ngộ độc. Quả lạ thì không nếm.","en":"Some berries are safe for birds but poison people. Never taste strange berries."}),
        q("s2-hs-clean-tt5", "s2-home-safety", 1,
          {"vi":"Quân rửa tay trước bữa cơm như hình. Quân làm đúng chưa?","en":"Quan washes hands before a meal as shown. Is it right?"},
          {"vi":"Nhầm ở ô 2","en":"Box 2 is wrong"},
          [{"vi":"Đúng cả ba ô","en":"All three are right","loi":{"vi":"Kẽ ngón tay và móng tay của Quân đã sạch chưa?","en":"Are the gaps between Quan’s fingers and the nails clean yet?"}},
            {"vi":"Nhầm ở ô 3","en":"Box 3 is wrong","loi":{"vi":"Lau bằng khăn bẩn thì tay sẽ ra sao?","en":"What happens if you dry your hands on a dirty towel?"}}],
          {"vi":"Phải chà kĩ lòng bàn tay, kẽ ngón, móng tay rồi mới xả nước.","en":"Rub palms, between fingers and nails well before you rinse."},
          {"loai":"day","o":[{"vi":"1) Lấy xà phòng ra tay","en":"1) Put soap on hands"},{"vi":"2) Xả nước luôn cho nhanh","en":"2) Rinse at once"},{"vi":"3) Lau bằng khăn sạch","en":"3) Dry with a clean towel"}],"alt":{"vi":"Ba ô: 1) Lấy xà phòng ra tay. 2) Xả nước luôn cho nhanh. 3) Lau bằng khăn sạch.","en":"Three boxes: 1) Put soap on hands. 2) Rinse at once. 3) Dry with a clean towel."}}),
        q("s2-hs-clean-tt6", "s2-home-safety", 0,
          {"vi":"Nhà mình có khăn riêng để lau bàn ăn. Hôm nay lấy nhầm khăn lau sàn thì sao?","en":"We have a special cloth for the dining table. Today we take the floor cloth by mistake. What happens?"},
          {"vi":"Chất bẩn dính sang bàn","en":"Dirt gets on the table"},
          [{"vi":"Bàn sạch vì khăn ướt","en":"Clean, as the cloth is wet","loi":{"vi":"Khăn ấy vừa lau những chỗ nào?","en":"Where has that cloth just been?"}},
            {"vi":"Bàn sạch như mọi hôm","en":"As clean as every day","loi":{"vi":"Lát nữa thìa, đũa đặt lên bàn sẽ chạm vào cái gì?","en":"What will the spoons and chopsticks touch on the table?"}}],
          {"vi":"Khăn lau sàn mang chất bẩn từ sàn lên bàn, rồi dính vào thìa, đũa.","en":"A floor cloth carries dirt from the floor to the table, then to the spoons."}),
        q("s2-hs-clean-tt7", "s2-home-safety", 2,
          {"vi":"Kiến bò thành hàng tới một góc bếp. Ở góc ấy có thể đang có gì?","en":"Ants walk in a line to a corner of the kitchen. What may be in that corner?"},
          {"vi":"Vụn bánh ngọt","en":"Cake crumbs"},
          [{"vi":"Chồng bát đã rửa","en":"A pile of clean bowls","loi":{"vi":"Kiến bò đi tìm thứ gì để mang về tổ?","en":"What do ants look for to carry home?"}},
            {"vi":"Chai nước lọc đậy kín","en":"A closed bottle of water","loi":{"vi":"Kiến có ngửi thấy mùi gì từ chai này không?","en":"Would ants smell anything from this?"}}],
          {"vi":"Kiến tới vì có đồ ăn rơi. Quét sạch vụn bánh thì kiến không tới nữa.","en":"Ants come for dropped food. Sweep up the crumbs and they stop coming."}),
        q("s2-hs-clean-tt8", "s2-home-safety", 1,
          {"vi":"Con giúp bố xếp tủ lạnh. Thịt sống và rau ăn sống nên để thế nào?","en":"You help Dad fill the fridge. How should raw meat and salad be kept?"},
          {"vi":"Thịt hộp kín, để dưới","en":"Meat boxed, at the bottom"},
          [{"vi":"Để chung một rổ","en":"Together in one basket","loi":{"vi":"Nước từ thịt sống dính vào rau thì rau có còn sạch không?","en":"If juice from raw meat gets on the salad, is it still clean?"}},
            {"vi":"Thịt trên, rau dưới","en":"Meat above, salad below","loi":{"vi":"Nước từ thịt có thể nhỏ xuống chỗ nào?","en":"Where could juice from the meat drip?"}}],
          {"vi":"Hộp kín và để dưới thì nước thịt không nhỏ vào rau ăn sống.","en":"In a closed box at the bottom, meat juice cannot drip on the salad."})
      ]
    },
    {
      id: "tnxh2-tl-bien-bao", title: {"vi":"Tự nhiên và Xã hội 2 · Tìm chỗ nhầm, đổi một điều: biển báo và đi lại an toàn","en":"Nature and Society 2 · Spot the slip, change one thing: traffic signs and safe travel"}, goal: GOAL,
      levels: [
        lv("s2-ts-signs", "Nhận ra nhóm biển báo qua hình dạng và màu", "Telling sign types by shape and colour"),
        lv("s2-ts-safe-travel", "An toàn khi đi xe máy, xe buýt và đò", "Staying safe on motorbikes, buses and boats")
      ],
      questions: [
        q("s2-ts-signs-tt5", "s2-traffic-signs", 0,
          {"vi":"Hà gặp biển tam giác vàng, giữa vẽ hai em nhỏ. Hà nghĩ như hình. Đúng chưa?","en":"Ha sees a yellow triangle sign with two children on it and thinks as shown. Is it right?"},
          {"vi":"Đúng cả ba ô","en":"All three are right"},
          [{"vi":"Nhầm ở ô 1","en":"Box 1 is wrong","loi":{"vi":"Biển cấm có hình gì? Biển này có hình gì?","en":"What shape is a “no” sign? What shape is this one?"}},
            {"vi":"Nhầm ở ô 3","en":"Box 3 is wrong","loi":{"vi":"Trẻ em có thể chạy ra đường bất ngờ. Đi nhanh thì có kịp dừng không?","en":"Children may run out suddenly. Can a fast car stop in time?"}}],
          {"vi":"Tam giác vàng là biển báo nguy hiểm: gần đó có trẻ em nên xe đi chậm.","en":"A yellow triangle warns of danger: children are near, so cars slow down."},
          {"loai":"day","o":[{"vi":"1) Biển báo nguy hiểm","en":"1) A warning sign"},{"vi":"2) Gần đây có trẻ em","en":"2) Children are near"},{"vi":"3) Xe cần đi chậm lại","en":"3) Cars must slow down"}],"alt":{"vi":"Ba ô: 1) Biển báo nguy hiểm. 2) Gần đây có trẻ em. 3) Xe cần đi chậm lại.","en":"Three boxes: 1) It is a warning sign. 2) Children are near. 3) Cars must slow down."}}),
        q("s2-ts-signs-tt6", "s2-traffic-signs", 2,
          {"vi":"Trên biển cấm xe đạp, thay hình xe đạp bằng hình xe máy. Biển mới cho biết gì?","en":"On a “no bicycles” sign, the bicycle is changed to a motorbike. What does the new sign say?"},
          {"vi":"Xe máy không được vào","en":"No motorbikes"},
          [{"vi":"Xe máy được vào","en":"Motorbikes may go in","loi":{"vi":"Viền đỏ của biển có đổi không?","en":"Has the red border changed?"}},
            {"vi":"Xe đạp không được vào","en":"No bicycles","loi":{"vi":"Hình ở giữa biển bây giờ là xe gì?","en":"What is in the middle of the sign now?"}}],
          {"vi":"Hình tròn, viền đỏ vẫn là cấm. Hình ở giữa cho biết cấm xe nào.","en":"The red circle still means “no”. The picture tells which vehicle."}),
        q("s2-ts-signs-tt7", "s2-traffic-signs", 1,
          {"vi":"Bố thấy một biển báo rồi nói: “Đường này xe mình không được vào.” Biển ấy có hình gì?","en":"Dad sees a sign and says, “We may not drive in here.” What does the sign look like?"},
          {"vi":"Hình tròn viền đỏ","en":"A red-edged circle"},
          [{"vi":"Hình tam giác vàng","en":"A yellow triangle","loi":{"vi":"Gặp biển này xe đi chậm lại hay phải dừng, không vào?","en":"At this sign, do cars slow down or stay out?"}},
            {"vi":"Hình vuông xanh dương","en":"A blue square","loi":{"vi":"Biển này cấm đi hay chỉ lối, chỉ chỗ?","en":"Does this sign forbid, or show the way?"}}],
          {"vi":"Không được vào là lệnh cấm, nên đó là biển tròn viền đỏ.","en":"“May not go in” is a ban, so it is a circle with a red edge."}),
        q("s2-ts-signs-tt8", "s2-traffic-signs", 0,
          {"vi":"Đường tới trường có biển tam giác vàng vẽ người đang xúc đất. Hai mẹ con nên làm gì?","en":"On the way to school is a yellow triangle sign showing a person digging. What should Mum and child do?"},
          {"vi":"Đi chậm, tránh chỗ đào","en":"Go slowly, avoid the digging"},
          [{"vi":"Quay về vì đường cấm","en":"Go back, the road is closed","loi":{"vi":"Biển cấm có hình gì, màu gì?","en":"What shape and colour is a “no” sign?"}},
            {"vi":"Đi nhanh cho qua hẳn","en":"Hurry to get past","loi":{"vi":"Đi nhanh thì có kịp thấy hố hay đá trên đường không?","en":"If you hurry, will you see holes or stones in time?"}}],
          {"vi":"Biển báo nguy hiểm: phía trước đang sửa đường. Vẫn đi được, nhưng đi chậm và tránh xa.","en":"It warns that the road is being mended. You can go on, slowly and well clear."}),
        q("s2-ts-safe-travel-tt5", "s2-traffic-signs", 2,
          {"vi":"Nam đi xe buýt cùng mẹ như hình. Nam làm đúng chưa?","en":"Nam takes the bus with Mum as shown. Is it right?"},
          {"vi":"Nhầm ở ô 1","en":"Box 1 is wrong"},
          [{"vi":"Đúng cả ba ô","en":"All three are right","loi":{"vi":"Xe đang vào trạm thì có thể lấn sát tới chỗ nào?","en":"When a bus pulls in, how close can it come?"}},
            {"vi":"Nhầm ở ô 2","en":"Box 2 is wrong","loi":{"vi":"Bậc lên xe cao. Tay làm gì để khỏi ngã?","en":"The step is high. What can your hand do so you do not fall?"}}],
          {"vi":"Đứng lùi vào trong, chờ xe dừng hẳn rồi mới tới gần cửa.","en":"Stand back and wait until the bus stops fully before going near the door."},
          {"loai":"day","o":[{"vi":"1) Xe sắp tới, chạy ra đón","en":"1) Run out to meet the bus"},{"vi":"2) Lên xe thì vịn tay","en":"2) Hold the rail"},{"vi":"3) Ngồi yên tới khi dừng","en":"3) Sit until it stops"}],"alt":{"vi":"Ba ô: 1) Xe sắp tới, chạy ra đón. 2) Lên xe thì vịn tay. 3) Ngồi yên tới khi xe dừng.","en":"Three boxes: 1) Run out to meet the bus. 2) Hold the rail getting on. 3) Sit until it stops."}}),
        q("s2-ts-safe-travel-tt6", "s2-traffic-signs", 1,
          {"vi":"Trời lạnh, con quàng thêm khăn dài để đi xe máy cùng bố. Con cần làm thêm gì?","en":"It is cold, so you wear a long scarf on Dad’s motorbike. What else must you do?"},
          {"vi":"Nhét gọn hai đầu khăn","en":"Tuck in both ends"},
          [{"vi":"Giữ khăn bằng một tay","en":"Hold it with one hand","loi":{"vi":"Lúc xe chạy, hai tay con cần làm gì?","en":"What must both your hands do while the motorbike moves?"}},
            {"vi":"Không cần làm gì thêm","en":"Nothing more","loi":{"vi":"Gió thổi khăn bay thì khăn có thể vướng vào đâu?","en":"If wind blows the scarf, where could it get caught?"}}],
          {"vi":"Khăn bay có thể cuốn vào bánh xe. Nhét gọn khăn để hai tay còn bám bố.","en":"A loose scarf can catch in the wheel. Tuck it in so both hands can hold on."}),
        q("s2-ts-safe-travel-tt7", "s2-traffic-signs", 0,
          {"vi":"Đò chở nhiều nhất 12 người, trên đò đã có 11 người. Hai bà cháu nên làm gì?","en":"A ferry boat can carry 12 people at most. It has 11. What should Grandma and child do?"},
          {"vi":"Chờ chuyến sau","en":"Wait for the next boat"},
          [{"vi":"Lên cả, ngồi sát lại","en":"Both get on, squeeze up","loi":{"vi":"Thêm hai bà cháu thì đò chở bao nhiêu người?","en":"With both of them, how many people would be on the boat?"}},
            {"vi":"Cháu lên trước một mình","en":"The child goes alone","loi":{"vi":"Qua sông một mình, ai trông cháu?","en":"Who would look after the child on the way across?"}}],
          {"vi":"11 thêm 2 là 13, quá 12 người. Đò chở quá người rất dễ lật.","en":"11 and 2 make 13, more than 12. An overloaded boat can tip over."}),
        q("s2-ts-safe-travel-tt8", "s2-traffic-signs", 2,
          {"vi":"Ô tô đỗ sát vỉa hè. Bố bảo con xuống xe. Con xuống phía nào?","en":"The car is parked by the pavement. Dad says you can get out. Which side do you use?"},
          {"vi":"Phía vỉa hè","en":"The pavement side"},
          [{"vi":"Phía lòng đường cho rộng","en":"The road side, more room","loi":{"vi":"Bên ấy có gì đang chạy tới từ phía sau?","en":"What may be coming from behind on that side?"}},
            {"vi":"Phía nào gần con hơn","en":"Whichever is nearer","loi":{"vi":"Nếu phía gần con là chỗ xe đang chạy thì sao?","en":"What if the nearer side is where the traffic is?"}}],
          {"vi":"Phía vỉa hè không có xe chạy qua, xuống bên ấy an toàn hơn.","en":"No traffic goes by on the pavement side, so it is safer."})
      ]
    },
    {
      id: "tnxh2-tl-phuong-tien", title: {"vi":"Tự nhiên và Xã hội 2 · Tìm chỗ nhầm, đổi một điều: đường và phương tiện giao thông","en":"Nature and Society 2 · Spot the slip, change one thing: routes and vehicles"}, goal: GOAL,
      levels: [
        lv("s2-tr-classify", "Xếp phương tiện vào đúng loại đường", "Matching vehicles to their routes"),
        lv("s2-tr-choose", "Chọn phương tiện, nơi đón khách hợp chuyến đi", "Choosing vehicles and boarding places for a trip")
      ],
      questions: [
        q("s2-tr-classify-tt5", "s2-transport", 1,
          {"vi":"Vy xếp ba chuyến đi vào loại đường như hình. Vy xếp đúng chưa?","en":"Vy sorts three trips by kind of route, as shown. Is it right?"},
          {"vi":"Nhầm ở ô 2","en":"Box 2 is wrong"},
          [{"vi":"Đúng cả ba ô","en":"All three are right","loi":{"vi":"Mỗi thứ đang chạy trên đất, trên ray hay trên nước?","en":"Is each one moving on land, on rails or on water?"}},
            {"vi":"Nhầm ở ô 3","en":"Box 3 is wrong","loi":{"vi":"Trong hầm, bánh tàu lăn trên cái gì?","en":"In the tunnel, what do the train wheels run on?"}}],
          {"vi":"Thuyền đạp phải đạp như xe đạp, nhưng nó đi trên mặt nước nên là đường thuỷ.","en":"You pedal it like a bicycle, but it moves on water, so it is a waterway."},
          {"loai":"day","o":[{"vi":"1) Ô tô ở hầm: đường bộ","en":"1) Car in tunnel: road"},{"vi":"2) Thuyền đạp: đường bộ","en":"2) Pedal boat: road"},{"vi":"3) Tàu ở hầm: đường sắt","en":"3) Train in tunnel: rail"}],"alt":{"vi":"Ba ô: 1) Ô tô chui hầm: đường bộ. 2) Thuyền đạp ở hồ: đường bộ. 3) Tàu hoả chui hầm: đường sắt.","en":"Three boxes: 1) Car in a tunnel: road. 2) Pedal boat on a lake: road. 3) Train in a tunnel: rail."}}),
        q("s2-tr-classify-tt6", "s2-transport", 2,
          {"vi":"Con kênh trước làng được lấp đi, làm thành đường nhựa. Nơi đón khách mới nên là gì?","en":"The canal by the village is filled in and becomes a tarmac road. What should the new stop be?"},
          {"vi":"Trạm xe buýt","en":"A bus stop"},
          [{"vi":"Bến đò","en":"A boat landing","loi":{"vi":"Bây giờ trước làng còn nước cho đò chạy không?","en":"Is there still water there for boats?"}},
            {"vi":"Nhà ga","en":"A railway station","loi":{"vi":"Đường nhựa có thanh ray cho tàu hoả không?","en":"Does a tarmac road have rails for a train?"}}],
          {"vi":"Kênh là đường thuỷ, đường nhựa là đường bộ, nên cần chỗ đón xe buýt.","en":"A canal is a waterway; a tarmac road is for road vehicles, so a bus stop fits."}),
        q("s2-tr-classify-tt7", "s2-transport", 0,
          {"vi":"Chuyến đi có ba chặng, mỗi chặng một loại đường khác nhau. Chặng 2 có thể đi bằng gì?","en":"A trip has three parts, each on a different kind of route. What could part 2 be?"},
          {"vi":"Máy bay","en":"A plane"},
          [{"vi":"Xe máy","en":"A motorbike","loi":{"vi":"Chặng nào trong hình cũng đi đường bộ rồi?","en":"Which part in the picture already goes by road?"}},
            {"vi":"Ca nô","en":"A motorboat","loi":{"vi":"Ca nô và tàu thuỷ có đi khác loại đường không?","en":"Do a motorboat and a ship use different kinds of route?"}}],
          {"vi":"Đã có đường bộ và đường thuỷ. Máy bay đi đường hàng không nên khác cả hai.","en":"Road and water are used already. A plane goes by air, which is different."},
          {"loai":"day","o":[{"vi":"1) Ô tô khách","en":"1) Coach"},{"vi":"2) ?","en":"2) ?"},{"vi":"3) Tàu thuỷ","en":"3) Ship"}],"alt":{"vi":"Ba chặng: chặng 1 ô tô khách, chặng 2 dấu hỏi, chặng 3 tàu thuỷ.","en":"Three parts: part 1 coach, part 2 a question mark, part 3 ship."}}),
        q("s2-tr-classify-tt8", "s2-transport", 1,
          {"vi":"Loa nhắc: “Tàu sắp vào, mời đứng sau vạch vàng. Tàu có 9 toa.” Con sắp đi loại đường nào?","en":"A loudspeaker says, “Stand behind the yellow line. Nine carriages are coming.” Which kind of route is this?"},
          {"vi":"Đường sắt","en":"Railway"},
          [{"vi":"Đường thuỷ","en":"Waterway","loi":{"vi":"Tàu thuỷ có nhiều toa nối nhau không?","en":"Does a ship have many carriages joined together?"}},
            {"vi":"Đường bộ","en":"Road","loi":{"vi":"Xe khách ở bến xe có nối 9 toa không?","en":"Does a coach at a bus station pull nine carriages?"}}],
          {"vi":"Nhiều toa nối nhau là tàu hoả, chạy trên đường sắt.","en":"Many carriages joined together make a train, which runs on a railway."}),
        q("s2-tr-choose-tt5", "s2-transport", 2,
          {"vi":"Nam chọn cách đi cho ba việc như hình. Nam chọn hợp chưa?","en":"Nam picks a way to travel for three jobs, as shown. Are the choices sensible?"},
          {"vi":"Đúng cả ba ô","en":"All three are right"},
          [{"vi":"Nhầm ở ô 1","en":"Box 1 is wrong","loi":{"vi":"Nhà bên cách nhà Nam mấy bước chân?","en":"How many steps away is the house next door?"}},
            {"vi":"Nhầm ở ô 2","en":"Box 2 is wrong","loi":{"vi":"Tủ to và nặng thì cần chỗ chở thế nào?","en":"What kind of space does a big, heavy cupboard need?"}}],
          {"vi":"Gần thì đi bộ, đồ nặng thì xe tải, ra đảo thì đi tàu thuỷ.","en":"Walk when it is near, use a truck for heavy things and a ship to reach an island."},
          {"loai":"day","o":[{"vi":"1) Sang nhà bên: đi bộ","en":"1) Next door: walk"},{"vi":"2) Chở tủ to: xe tải","en":"2) Big cupboard: truck"},{"vi":"3) Ra đảo: tàu thuỷ","en":"3) Island: ship"}],"alt":{"vi":"Ba ô: 1) Sang nhà bên: đi bộ. 2) Chở tủ to: xe tải. 3) Ra đảo: tàu thuỷ.","en":"Three boxes: 1) Next door: walk. 2) Big cupboard: truck. 3) Island: ship."}}),
        q("s2-tr-choose-tt6", "s2-transport", 0,
          {"vi":"Biểu đồ ghi số phút tới trường. Hôm nay mỗi xe chậm thêm 15 phút. Cách nào tới sớm nhất?","en":"The chart shows the usual minutes to school. Today traffic makes each vehicle 15 minutes slower. Which is quickest?"},
          {"vi":"Đi bộ cùng mẹ","en":"Walking with Mum"},
          [{"vi":"Ô tô","en":"Car","loi":{"vi":"Mọi hôm đi mất 10 phút. Thêm 15 phút là bao nhiêu?","en":"It usually takes 10 minutes. What is it with 15 more?"}},
            {"vi":"Xe buýt","en":"Bus","loi":{"vi":"Con cộng thêm 15 phút cho xe này rồi so lại nhé.","en":"Add 15 minutes to this one, then compare again."}}],
          {"vi":"Ô tô mất 25 phút, xe buýt 30 phút. Đi bộ vẫn 20 phút nên sớm nhất.","en":"The car takes 25 minutes and the bus 30. Walking still takes 20, so it is quickest."},
          {"loai":"cot","donVi":{"vi":"phút","en":"minutes"},"vach":5,"cot":[{"so":10,"nhan":{"vi":"Ô tô","en":"Car"}},{"so":15,"nhan":{"vi":"Xe buýt","en":"Bus"}},{"so":20,"nhan":{"vi":"Đi bộ","en":"Walking"}}],"alt":{"vi":"Biểu đồ cột số phút tới trường mọi hôm: ô tô 10, xe buýt 15, đi bộ 20.","en":"Bar chart of usual minutes to school: car 10, bus 15, walking 20."}}),
        q("s2-tr-choose-tt7", "s2-transport", 1,
          {"vi":"Cô Hoa đi xa, xem bảng rồi chọn tàu hoả. Cô Hoa chọn vì điều gì?","en":"Hoa has a long trip, reads the table and picks the train. Why?"},
          {"vi":"Muốn đỡ tốn tiền","en":"To save money"},
          [{"vi":"Muốn tới nơi sớm","en":"To arrive sooner","loi":{"vi":"Đi tàu hoả và đi máy bay, cách nào ít giờ hơn?","en":"Which takes fewer hours, the train or the plane?"}},
            {"vi":"Không thích đi đường ray","en":"To avoid railways","loi":{"vi":"Tàu hoả chạy trên loại đường nào?","en":"What kind of route does a train use?"}}],
          {"vi":"Tàu hoả chậm hơn nhưng vé rẻ hơn. Ai cần tiết kiệm thì chọn tàu hoả.","en":"The train is slower but the ticket is cheaper, so it suits someone saving money."},
          {"loai":"bang","cot":[{"vi":"Đi bằng","en":"By"},{"vi":"Đi mất","en":"Takes"},{"vi":"Giá vé","en":"Ticket"}],"hang":[[{"vi":"tàu hoả","en":"train"},{"vi":"9 giờ","en":"9 hours"},{"vi":"rẻ","en":"cheap"}],[{"vi":"máy bay","en":"plane"},{"vi":"1 giờ","en":"1 hour"},{"vi":"đắt","en":"dear"}]],"alt":{"vi":"Bảng hai cách đi: tàu hoả 9 giờ, vé rẻ; máy bay 1 giờ, vé đắt.","en":"Two ways to travel: train 9 hours, cheap ticket; plane 1 hour, dear ticket."}}),
        q("s2-tr-choose-tt8", "s2-transport", 0,
          {"vi":"Ông ngồi xe lăn, đi xe buýt cùng cả nhà. Nên lên xe nào trong bảng?","en":"Grandpa uses a wheelchair and takes the bus with the family. Which bus in the table is best?"},
          {"vi":"Xe 2","en":"Bus 2"},
          [{"vi":"Xe 1","en":"Bus 1","loi":{"vi":"Xe này tới sớm nhất. Nhưng xe lăn lên cửa ấy bằng cách nào?","en":"It comes first. But how would a wheelchair get in at that door?"}},
            {"vi":"Xe 3","en":"Bus 3","loi":{"vi":"Con xem lại cột cửa lên. Xe nào xe lăn vào được?","en":"Check the door column. Which bus can a wheelchair get into?"}}],
          {"vi":"Xe 2 có tấm dốc cho xe lăn lên. Chờ thêm vài phút mà ông đi an toàn.","en":"Bus 2 has a ramp for the wheelchair. A few more minutes and Grandpa rides safely."},
          {"loai":"bang","cot":[{"vi":"Xe","en":"Bus"},{"vi":"Tới sau","en":"Comes in"},{"vi":"Cửa lên","en":"Door"}],"hang":[[{"vi":"Xe 1","en":"Bus 1"},{"vi":"2 phút","en":"2 min"},{"vi":"bậc cao","en":"high step"}],[{"vi":"Xe 2","en":"Bus 2"},{"vi":"8 phút","en":"8 min"},{"vi":"tấm dốc","en":"ramp"}],[{"vi":"Xe 3","en":"Bus 3"},{"vi":"5 phút","en":"5 min"},{"vi":"bậc cao","en":"high step"}]],"alt":{"vi":"Bảng ba xe buýt: xe 1 tới sau 2 phút, bậc cao; xe 2 tới sau 8 phút, có tấm dốc; xe 3 tới sau 5 phút, bậc cao.","en":"Three buses: bus 1 in 2 minutes, high step; bus 2 in 8 minutes, ramp; bus 3 in 5 minutes, high step."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { tnxh2: KL.tnxh2TimLoi3Drills };
})(typeof window === 'undefined' ? globalThis : window);
