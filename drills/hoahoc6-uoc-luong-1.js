/* Bộ luyện Hoá học 6 xét kết luận và chọn cách thử, phần 1: 16 kĩ năng, mỗi kĩ năng 2 câu (tt7: kết luận này có đứng vững không; tt8: chọn cách tìm hiểu đúng).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài c6-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-toan6-hoa6-uoc-luong.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};
  /* ---------- Hình vẽ từ dữ liệu: chữ ≥ 20, nhãn một dòng nằm giữa ô ở cả ba chế độ (js không tự đo chữ, nên bề rộng ước theo số kí tự) ---------- */
  var INK = '#0f172a', LINE = '#94a3b8', RED = '#dc2626', BLUE = '#2563eb', MID = 'middle';
  function r1(v) { return Math.round(v * 10) / 10; }
  function two(v) { return v && typeof v === 'object' ? v : { vi: String(v), en: String(v) }; }
  function long(v) { v = two(v); return Math.max(v.vi.length, v.en.length); }
  function tx(x, y, s, a, cls) { return '<text' + (cls ? ' class="' + cls + '"' : '') + ' x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (a || MID) + '" font-size="20" font-weight="700" fill="' + INK + '">' + s + '</text>'; }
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
    'cot': function (h) {
      var n = h.cot.length, top = Math.ceil(Math.max.apply(null, h.cot.map(function (c) { return c.so; })) / h.vach), g = 26, y0 = 44 + top * g, x0 = top * h.vach > 999 ? 78 : 62, w = (388 - x0) / n, s = label(12, 28, h.donVi, 30, 'start'), k, most = 1, fit = Math.floor((w - 6) / 11);
      for (k = 0; k <= top; k++) s += ln(x0, y0 - k * g, 388, y0 - k * g, k ? '#cbd5e1' : INK, k ? 1.5 : 2.5) + tx(x0 - 8, y0 - k * g + 7, String(k * h.vach).replace(/\B(?=(\d{3})+$)/g, ' '), 'end');
      h.cot.forEach(function (c, i) {
        s += box(x0 + (i + 0.5) * w - 20, y0 - c.so / h.vach * g, 40, c.so / h.vach * g, '#7dd3fc', '#0369a1', 0, ' data-part="bar"') + label(x0 + (i + 0.5) * w, y0 + 26, c.nhan, fit);
        most = Math.max(most, rows(c.nhan, fit));
      });
      return [y0 + 16 + most * 23, s];
    },
    'quat': function (h) {
      var C = ['#7dd3fc', '#fcd34d', '#86efac', '#fda4af', '#ddd6fe'], cx = 106, R = 88, H = Math.max(204, 28 + h.phan.reduce(function (a, p) { return a + rows(p.nhan, 14) * 23 + 14; }, 0)), cy = H / 2, a = -Math.PI / 2, s = '', y = H / 2 - (H - 28) / 2 + (H - 28 - h.phan.reduce(function (t, p) { return t + rows(p.nhan, 14) * 23 + 14; }, 0)) / 2;
      h.phan.forEach(function (p, i) {
        var b = a + p.so * Math.PI / 50, m = (a + b) / 2, at = function (r, t) { return r1(cx + r * Math.cos(t)) + ' ' + r1(cy + r * Math.sin(t)); }, r = p.so < 12 ? 0.76 : 0.62;
        s += '<path d="M' + cx + ' ' + r1(cy) + ' L' + at(R, a) + ' A' + R + ' ' + R + ' 0 ' + (p.so > 50 ? 1 : 0) + ' 1 ' + at(R, b) + ' Z" fill="' + C[i] + '" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round" data-part="slice" data-so="' + p.so + '"/>';
        s += sw(cx + R * r * Math.cos(m), cy + R * r * Math.sin(m) + 7, { vi: String(p.so).replace('.', ',') + '%', en: p.so + '%' });
        s += box(212, y + 5, 20, 20, C[i], INK, 3) + label(240, y + 22, p.nhan, 14, 'start'); y += rows(p.nhan, 14) * 23 + 14; a = b;
      });
      return [H, s];
    },
    'gap': function (h) {
      var n = h.diem.length, top = Math.ceil(Math.max.apply(null, h.diem.map(function (c) { return c.so; })) / h.vach), g = 26, y0 = 44 + top * g, x0 = top * h.vach > 999 ? 78 : 62, w = (388 - x0) / n, s = label(12, 28, h.donVi, 30, 'start'), k, pt = h.diem.map(function (c, i) { return [x0 + (i + 0.5) * w, y0 - c.so / h.vach * g]; });
      for (k = 0; k <= top; k++) s += ln(x0, y0 - k * g, 388, y0 - k * g, k ? '#cbd5e1' : INK, k ? 1.5 : 2.5) + tx(x0 - 8, y0 - k * g + 7, String(k * h.vach).replace(/\B(?=(\d{3})+$)/g, ' '), 'end');
      s += '<polyline points="' + pt.map(function (p) { return r1(p[0]) + ',' + r1(p[1]); }).join(' ') + '" fill="none" stroke="#0369a1" stroke-width="3" stroke-linejoin="round"/>';
      h.diem.forEach(function (c, i) { s += dot(pt[i][0], pt[i][1], 6, '#7dd3fc', ' data-part="point"') + sw(pt[i][0], y0 + 26, c.nhan); });
      return [y0 + 39, s];
    },
    'goc-giao': function (h) { return [190, cross(h, 200, 95, h.goc, 0, 80)]; }
  };
  function fig(h) {
    var d = DRAW[h.loai](h);
    return { svg: '<svg viewBox="0 0 400 ' + r1(d[0]) + '" xmlns="http://www.w3.org/2000/svg" role="img"><rect x="2" y="2" width="396" height="' + r1(d[0] - 4) + '" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' + d[1] + '</svg>', alt: h.alt };
  }

  /** at: chỗ của đáp án đúng (0–3); hình là dữ liệu cho DRAW. */
  function q(id, review, at, prompt, right, wrong, explain, hinh) {
    var list = wrong.map(function (w) { return { text: { vi: w.vi, en: w.en }, feedback: w.loi }; });
    list.splice(at, 0, { text: right, correct: true, feedback: { vi: 'Con chọn đúng rồi.', en: 'You chose correctly.' } });
    var x = { id: id, type: 'mcq', kind: /sai ở/.test(prompt.vi) ? 'find-error' : 'real-world', level: id.replace(/-tt\d$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 2 }; }
  var GOAL = { vi: 'Con chưa cần tính hết. Hãy nghĩ xem kết quả có hợp lí không, hoặc cách làm nào đúng.', en: 'You need not work everything out. Decide if a result is reasonable, or which method is right.' };

  KL.hoahoc6UocLuong1Drills = [
    {
      id: "hoahoc6-ul-chat-the-cua-chat", title: {"vi":"Hoá học 6 · Xét kết luận, chọn cách thử: chất và các thể của chất","en":"Chemistry 6 · Check a claim, choose a test: substances and states of matter"}, goal: GOAL,
      levels: [
        lv("c6-sb-objects", "Vật thể tự nhiên, nhân tạo, vật sống, vật không sống và chất", "Natural and man-made objects, living things and substances"),
        lv("c6-sb-props", "Phân biệt tính chất vật lí và tính chất hoá học", "Telling physical from chemical properties"),
        lv("c6-st-props", "Đặc điểm ba thể rắn, lỏng, khí và tính nén được", "Properties of solids, liquids and gases"),
        lv("c6-st-change", "Nóng chảy, đông đặc, bay hơi, sôi và ngưng tụ", "Melting, freezing, evaporation, boiling and condensation"),
        lv("c6-st-apply", "Giải thích hiện tượng chuyển thể trong đời sống và tạo mây", "Explaining state changes in daily life and cloud formation")
      ],
      questions: [
        q("c6-sb-objects-tt7", "c6-substances", 1,
          {"vi":"Một khúc gỗ khô trôi dạt vào bờ sông. Hùng nói: “Nó không còn sống, nhưng vẫn là vật thể tự nhiên.” Hùng nói đúng hay sai?","en":"A dry log drifts onto the river bank. Hung says, “It is no longer living, but it is still a natural object.” Is Hung right or wrong?"},
          {"vi":"Đúng, vì khúc gỗ này có sẵn, không ai làm ra","en":"Right, because nobody made this log"},
          [{"vi":"Đúng, vì nó tự trôi được nên vẫn là vật sống","en":"Right, because it can drift, so it is still living","loi":{"vi":"Chai nhựa rỗng cũng trôi theo dòng nước. Nó có sống không?","en":"An empty plastic bottle drifts along too. Is it living?"}},
            {"vi":"Sai, vì vật không sống thì là vật thể nhân tạo","en":"Wrong, because non-living things are man-made","loi":{"vi":"Hòn sỏi dưới sông có sống không? Ai làm ra nó?","en":"Is a river pebble living? Who made it?"}},
            {"vi":"Sai, vì gỗ là thứ người ta dùng để đóng bàn ghế","en":"Wrong, because people use wood to make furniture","loi":{"vi":"Lúc còn trôi trên sông, khúc gỗ ấy đã được ai đóng thành đồ dùng chưa?","en":"While it was drifting, had anyone made that log into something?"}}],
          {"vi":"Tự nhiên hay nhân tạo là xem vật có sẵn hay do người làm ra. Còn sống hay không là chuyện khác: khúc gỗ khô và hòn sỏi đều không sống mà vẫn là vật thể tự nhiên.","en":"Natural or man-made depends on whether people made it. Living or non-living is a different question: a dry log and a pebble are both non-living yet natural."}),
        q("c6-sb-objects-tt8", "c6-substances", 3,
          {"vi":"Ngoài vườn có một vật nhỏ bám trên tảng đá chưa rõ là sinh vật hay mảnh khoáng vật. Cách tìm hiểu nào xác định đúng nó có phải vật sống hay không?","en":"A small object on a garden rock might be a living organism or a mineral piece. Which check correctly determines whether it is living?"},
          {"vi":"Theo dõi xem nó có trao đổi chất, lớn lên và sinh sản không","en":"Observe whether it exchanges substances, grows and reproduces"},
          [{"vi":"Đặt vật ra nắng xem nó có tự di chuyển sang chỗ khác không","en":"Put it in sunlight to see if it moves to another spot","loi":{"vi":"Nhớ lại cây xanh hay rêu: chúng đứng yên một chỗ nhưng vẫn là vật sống hay vật không sống?","en":"Recall green plants or moss: they stay in one place, yet are they living or non-living?"}},
            {"vi":"Xem vật đó cứng hay mềm khi chạm que vào","en":"Touch it with a stick to see whether it is hard or soft","loi":{"vi":"Vỏ ốc rất cứng, đất sét ướt thì mềm. Cứng hay mềm có cho biết vật sống không?","en":"A snail shell is hard and wet clay is soft. Does that tell you what is living?"}},
            {"vi":"Cân khối lượng vật đó một lần rồi so với viên sỏi bên cạnh","en":"Weigh the object once and compare it with a nearby pebble","loi":{"vi":"Cân một lần chỉ cho biết nặng nhẹ lúc đó, không cho biết vật có lớn lên theo thời gian không.","en":"A single weighing only tells its current mass, not whether it grows over time."}}],
          {"vi":"Vật sống có trao đổi chất, lớn lên và sinh sản. Rêu đứng yên một chỗ vẫn là vật sống, nên phải theo dõi một thời gian mới biết.","en":"Living things exchange substances, grow and reproduce. Moss stays in one place but is living, so you need to watch for a while to be sure."}),
        q("c6-sb-props-tt7", "c6-substances", 0,
          {"vi":"Thanh đồng đỏ để lâu ngoài không khí ẩm bị phủ một lớp gỉ xanh, xốp, dễ bong. Mai nói: “Việc này cho thấy một tính chất hoá học của đồng.” Mai nói đúng hay sai?","en":"A red copper bar left in damp air becomes covered in a green, crumbly layer. Mai says, “This shows a chemical property of copper.” Is Mai right or wrong?"},
          {"vi":"Đúng, vì lớp gỉ xanh là chất mới, không còn là đồng","en":"Right, because the green layer is a new substance, not copper"},
          [{"vi":"Đúng, vì hễ đồ vật bị đổi màu thì luôn là tính chất hoá học","en":"Right, as any colour change always indicates a chemical property","loi":{"vi":"Nhớ lại việc pha màu thực phẩm vào nước lọc: nước đổi màu nhưng có tạo ra chất mới không?","en":"Recall mixing food colouring into water: the colour changes, yet is any new substance formed?"}},
            {"vi":"Sai, vì lớp gỉ vẫn bám trên thanh đồng nên không có chất mới","en":"Wrong, as the crust stays on the bar so no new substance formed","loi":{"vi":"So sánh độ cứng, màu sắc của lớp gỉ xanh xốp với kim loại đồng đỏ sáng bên trong.","en":"Compare the crumbly green crust with the shiny reddish copper metal underneath."}},
            {"vi":"Sai, vì không đốt lửa hay đun nóng thì không thể có chất mới","en":"Wrong, as no new substance can form without fire or heating","loi":{"vi":"Nghĩ đến đinh sắt bị gỉ ngoài mưa hay sữa bị chua: chúng có cần đốt lửa mới tạo chất mới không?","en":"Think of iron rusting in rain or milk souring: do they need fire to form new substances?"}}],
          {"vi":"Đồng biến đổi thành lớp gỉ xanh có tính chất khác hẳn đồng đỏ ban đầu, tức là đã tạo ra chất mới. Khả năng biến đổi thành chất mới là tính chất hoá học.","en":"Copper turns into a green crust with different properties from reddish copper, meaning a new substance formed. Forming a new substance is a chemical property."}),
        q("c6-sb-props-tt8", "c6-substances", 2,
          {"vi":"Hai mẩu kim loại trắng xám to nhỏ khác nhau, nhìn rất giống nhau. Thầy muốn biết chắc hai mẩu có phải hai chất khác nhau không. Nên so điều gì?","en":"Two grey-white pieces of metal differ in size but look alike. The teacher wants to find out whether they are different substances. What should be compared?"},
          {"vi":"Nhiệt độ nóng chảy của hai mẩu","en":"The melting points of the two pieces"},
          [{"vi":"Khối lượng của hai mẩu","en":"The masses of the two pieces","loi":{"vi":"Bẻ đôi một viên phấn thành phần to, phần nhỏ. Khối lượng khác nhau, chất có khác không?","en":"Break a stick of chalk into a big and a small part. The masses differ; do the substances?"}},
            {"vi":"Hình dạng của hai mẩu","en":"The shapes of the two pieces","loi":{"vi":"Nặn một cục đất sét thành hình khác thì nó có thành chất khác không?","en":"If you press clay into another shape, does it become another substance?"}},
            {"vi":"Nhiệt độ của hai mẩu lúc này","en":"The temperatures of the two pieces now","loi":{"vi":"Để hai mẩu cạnh nhau trên bàn một lúc thì nhiệt độ của chúng thế nào?","en":"If both pieces lie on the table for a while, what happens to their temperatures?"}}],
          {"vi":"Mỗi chất tinh khiết nóng chảy ở một nhiệt độ xác định, mẩu to hay nhỏ đều vậy. Nhiệt độ nóng chảy khác nhau thì là hai chất khác nhau.","en":"Each pure substance melts at a fixed temperature, whether the piece is big or small. If the melting points differ, the substances differ."}),
        q("c6-st-props-tt7", "c6-states", 2,
          {"vi":"Nhìn bảng ba mẫu chất, Dũng nói: “Mẫu A không có hình dạng cố định nên các hạt của nó ở rất xa nhau như chất khí.” Dũng nói đúng hay sai?","en":"Looking at the table, Dung says: “Sample A has no fixed shape, so its particles must be far apart like a gas.” Is Dung right or wrong?"},
          {"vi":"Sai, vì Mẫu A khó nén nên là chất lỏng, hạt vẫn ở gần nhau","en":"Wrong, as Sample A is hard to compress, meaning it is a liquid"},
          [{"vi":"Đúng, vì chỉ có chất khí mới không giữ được hình dạng cố định","en":"Right, as only gases lack a fixed shape","loi":{"vi":"Khi rót nước vào cốc cao hay bát rộng, nước lỏng có giữ hình dạng cố định hay theo hình vật chứa?","en":"When pouring liquid water into a tall glass or wide bowl, does it keep one shape?"}},
            {"vi":"Sai, vì Mẫu A khó nén nên nó phải là chất rắn xếp khít trật tự","en":"Wrong, as Sample A is hard to compress so it must be a solid","loi":{"vi":"Kiểm tra lại cột Giữ hình của Mẫu A: chất rắn có giữ hình dạng cố định không?","en":"Recheck the Fixed shape column for Sample A: does a solid keep a fixed shape?"}},
            {"vi":"Đúng, vì Mẫu A và Mẫu B đều không giữ hình nên cùng thể khí","en":"Right, as Samples A and B both lack fixed shape so both are gases","loi":{"vi":"So sánh cột Dễ nén của Mẫu A và Mẫu B xem hai mẫu này có cùng thể hay khác thể.","en":"Compare the compressibility of Samples A and B to see if they are in the same state."}}],
          {"vi":"Chất lỏng và chất khí đều không giữ hình dạng cố định, nhưng chất khí dễ nén (hạt rất xa nhau) còn chất lỏng khó nén (hạt gần nhau, trượt lên nhau). Mẫu A là chất lỏng.","en":"Both liquids and gases lack a fixed shape, but gases compress easily (far-apart particles) whereas liquids are hard to compress (close, sliding particles). Sample A is a liquid."},
          {"loai":"bang","cot":[{"vi":"Mẫu","en":"Sample"},{"vi":"Giữ hình","en":"Fixed shape"},{"vi":"Dễ nén","en":"Easy compress"}],"hang":[[{"vi":"Mẫu A","en":"Sample A"},{"vi":"Không","en":"No"},{"vi":"Không","en":"No"}],[{"vi":"Mẫu B","en":"Sample B"},{"vi":"Không","en":"No"},{"vi":"Có","en":"Yes"}],[{"vi":"Mẫu C","en":"Sample C"},{"vi":"Có","en":"Yes"},{"vi":"Không","en":"No"}]],"alt":{"vi":"Bảng đặc điểm ba mẫu chất: Mẫu A không giữ hình và không dễ nén, Mẫu B không giữ hình và dễ nén, Mẫu C giữ hình và không dễ nén.","en":"Table of three samples: Sample A no fixed shape and hard to compress, Sample B no fixed shape and easy to compress, Sample C fixed shape and hard to compress."}}),
        q("c6-st-props-tt8", "c6-states", 0,
          {"vi":"Muốn chứng minh chất khí dễ nén hơn chất lỏng chỉ bằng hai ống tiêm nhựa giống hệt nhau (không gắn kim), cách thử nào trả lời đúng câu hỏi?","en":"Using only two identical plastic syringes (no needles), which test best shows that a gas is more compressible than a liquid?"},
          {"vi":"Lấy cùng thể tích khí và nước, bịt kín đầu ống rồi ấn pít-tông","en":"Fill equal volumes of air and water, seal tips, and push plungers"},
          [{"vi":"Để hở đầu cả hai ống tiêm rồi ấn pít-tông xem ống nào hết nhanh hơn","en":"Leave both syringe tips open and see which empties faster","loi":{"vi":"Khi đầu ống hở, khí và nước thoát ra ngoài chứ không bị nén lại bên trong ống.","en":"With open tips, air and water escape outside instead of being compressed inside."}},
            {"vi":"Đặt hai ống tiêm lên cân xem ống đựng nước có nặng hơn ống đựng khí","en":"Weigh both syringes to see if the water one is heavier","loi":{"vi":"Cân nặng cho biết khối lượng nặng nhẹ chứ không kiểm tra khả năng chịu nén của chất.","en":"Weighing compares mass rather than testing how easily each state can be compressed."}},
            {"vi":"Đổ đầy nước vào một ống, lấy ít khí ở ống kia rồi bịt đầu ấn","en":"Fill one syringe full of water and put little air in the other, then seal","loi":{"vi":"Để so sánh công bằng hai thể, thể tích ban đầu và lực ấn cần được giữ giống nhau.","en":"For a fair comparison between states, start with equal volumes and press equally."}}],
          {"vi":"Giữ cùng thể tích ban đầu, bịt kín đầu ống để chất không thoát ra, rồi ấn pít-tông như nhau: pít-tông ống khí tụt sâu còn ống nước gần như đứng yên.","en":"With equal starting volumes and sealed tips so nothing escapes, pressing equally pushes the air plunger far in while the water plunger barely moves."}),
        q("c6-st-change-tt7", "c6-states", 3,
          {"vi":"Thầy giáo đun cốc nước ở áp suất thường và ghi đồ thị nhiệt độ như hình. Một bạn cho rằng từ phút 6 đến phút 10 bếp đã tắt vì nhiệt độ ngừng tăng. Nhận xét này có hợp lí không?","en":"A teacher heats water at normal pressure and plots the graph shown. A pupil claims the burner was turned off between 6 and 10 minutes because temperature stopped rising. Is this reasonable?"},
          {"vi":"Không hợp lí, vì nước đang sôi ở 100 °C nên nhiệt độ đứng yên","en":"Not reasonable, as boiling water stays steady at 100 °C"},
          [{"vi":"Hợp lí, vì nếu bếp vẫn cháy thì nhiệt độ nước phải tăng quá 100 °C","en":"Reasonable, as a lit burner would push water above 100 °C","loi":{"vi":"Nhớ lại nhiệt độ của nước tinh khiết trong suốt quá trình đang sôi ở áp suất thường.","en":"Recall what happens to the temperature of pure water while it boils at normal pressure."}},
            {"vi":"Hợp lí, vì tắt bếp ở phút 6 thì nước giữ mãi 100 °C","en":"Reasonable, as turning off the burner at 6 min keeps water at 100 °C","loi":{"vi":"Nếu tắt bếp đi, cốc nước nóng 100 °C đặt trong phòng mát sẽ giữ nguyên nhiệt độ hay nguội dần?","en":"If the burner is switched off, does 100 °C water in a cool room stay at 100 °C or cool down?"}},
            {"vi":"Không hợp lí, vì từ phút 6 đến phút 10 nước đang nóng chảy","en":"Not reasonable, as water is melting between 6 and 10 minutes","loi":{"vi":"Kiểm tra lại nhiệt độ trên trục đứng: 100 °C là mốc nóng chảy hay mốc sôi của nước?","en":"Check the vertical axis: is 100 °C the melting point or the boiling point of water?"}}],
          {"vi":"Ở áp suất thường, nước sôi ở 100 °C và giữ nguyên 100 °C trong suốt lúc sôi; nhiệt lượng bếp cấp dùng để chuyển nước sang thể hơi. Nếu tắt bếp, nước sẽ nguội dần dưới 100 °C.","en":"At normal pressure, water boils at 100 °C and stays at 100 °C while boiling; extra heat turns liquid into vapour. Turning off the burner would make it cool below 100 °C."},
          {"loai":"gap","donVi":{"vi":"°C","en":"°C"},"vach":20,"diem":[{"nhan":{"vi":"0p","en":"0m"},"so":40},{"nhan":{"vi":"2p","en":"2m"},"so":60},{"nhan":{"vi":"4p","en":"4m"},"so":80},{"nhan":{"vi":"6p","en":"6m"},"so":100},{"nhan":{"vi":"8p","en":"8m"},"so":100},{"nhan":{"vi":"10p","en":"10m"},"so":100}],"alt":{"vi":"Biểu đồ đoạn thẳng nhiệt độ cốc nước đun ở áp suất thường: 0 phút 40 °C, 2 phút 60 °C, 4 phút 80 °C, 6 phút 100 °C, 8 phút 100 °C, 10 phút 100 °C.","en":"Line graph of water temperature heated at normal pressure: 0 min 40 °C, 2 min 60 °C, 4 min 80 °C, 6 min 100 °C, 8 min 100 °C, 10 min 100 °C."}}),
        q("c6-st-change-tt8", "c6-states", 1,
          {"vi":"Quan sát từ xa hai nồi nước nóng thầy cô đang đun trên bếp, dấu hiệu nào giúp phân biệt rõ nồi nào đang sôi với nồi nào mới chỉ đang bay hơi?","en":"Observing two pots of hot water heated by a teacher from a safe distance, which sign clearly tells a boiling pot from one that is only evaporating?"},
          {"vi":"Nồi sôi có bọt hơi nổi mạnh từ trong lòng chất lỏng lên mặt","en":"Boiling forms vapour bubbles rising from inside the liquid"},
          [{"vi":"Chỉ nồi đang sôi mới có làn trắng bốc lên phía trên mặt nồi","en":"Only a boiling pot has white mist rising above the surface","loi":{"vi":"Cốc nước nóng 70 °C chưa sôi vẫn có hơi nước bay lên gặp lạnh tạo làn trắng; hãy tìm dấu hiệu riêng của sôi.","en":"Hot water at 70 °C already produces mist without boiling; look for what happens inside the liquid."}},
            {"vi":"Chỉ nồi đang sôi mới có mực nước giảm dần theo thời gian","en":"Only a boiling pot loses water level over time","loi":{"vi":"Một đĩa nước mát để trên bàn không đun sôi có tự cạn dần không?","en":"Does an unheated dish of cool water on a table still dry up slowly over time?"}},
            {"vi":"Nồi đang sôi thì nước bên trong chuyển sang màu trắng đục hẳn","en":"Boiling turns the liquid water completely opaque white","loi":{"vi":"Bản thân nước lỏng đang sôi vẫn trong suốt; hiện tượng đặc trưng xảy ra ở cả trong lòng và mặt nước là gì?","en":"Boiling water itself remains transparent; what distinct event happens both inside and at the surface?"}}],
          {"vi":"Bay hơi chỉ diễn ra trên mặt thoáng ở mọi nhiệt độ, còn sự sôi diễn ra ở cả trong lòng chất lỏng tạo bọt hơi to nổi liên tục lên mặt thoáng và vỡ ra.","en":"Evaporation happens only at the surface at any temperature, whereas boiling occurs throughout the liquid, producing large vapour bubbles rising continuously."}),
        q("c6-st-apply-tt7", "c6-states", 1,
          {"vi":"Trời rét, An thở ra thấy một làn trắng trước miệng. An nói: “Làn trắng này là những giọt nước li ti, không phải hơi nước.” An nói đúng hay sai?","en":"On a cold day An breathes out and sees a white cloud. An says, “This white cloud is tiny water droplets, not water vapour.” Is An right or wrong?"},
          {"vi":"Đúng, vì hơi nước gặp lạnh thì ngưng tụ","en":"Right, because vapour condenses in the cold"},
          [{"vi":"Đúng, vì trong hơi thở không hề có hơi nước","en":"Right, because there is no water vapour in our breath","loi":{"vi":"Hà hơi lên tấm kính lạnh thì kính mờ đi. Nước ấy từ đâu ra?","en":"Breathe on cold glass and it mists over. Where does that water come from?"}},
            {"vi":"Sai, vì hơi nước vốn có màu trắng","en":"Wrong, because water vapour is naturally white","loi":{"vi":"Trong lớp học luôn có hơi nước. Con có nhìn thấy màu trắng không?","en":"There is always water vapour in the classroom. Can you see anything white?"}},
            {"vi":"Sai, vì đó là khí carbon dioxide gặp lạnh","en":"Wrong, because it is carbon dioxide getting cold","loi":{"vi":"Mùa hè con cũng thở ra carbon dioxide. Có thấy làn trắng không?","en":"You breathe out carbon dioxide in summer too. Do you see a white cloud?"}}],
          {"vi":"Hơi nước không nhìn thấy được. Khi hơi thở ấm gặp không khí lạnh, hơi nước trong đó ngưng tụ thành rất nhiều giọt nước nhỏ, nên con mới thấy làn trắng.","en":"Water vapour cannot be seen. When warm breath meets cold air, its vapour condenses into many tiny droplets, and that is the white cloud you see."}),
        q("c6-st-apply-tt8", "c6-states", 3,
          {"vi":"Nhóm con muốn biết riêng nhiệt độ có làm nước bay hơi nhanh hơn không. Bảng cho biết hai đĩa nước giống hay khác nhau ở điểm nào. Nên chọn cách nào?","en":"Your group wants to know whether temperature alone makes water evaporate faster. The table shows how the two dishes are alike or different. Which way should you choose?"},
          {"vi":"Cách 1","en":"Way 1"},
          [{"vi":"Cách 2","en":"Way 2","loi":{"vi":"Nếu một đĩa cạn trước thì đó là do gió hay do nhiệt độ?","en":"If one dish dries first, is it because of the wind or the temperature?"}},
            {"vi":"Cách 3","en":"Way 3","loi":{"vi":"Hai đĩa ở cách này có khác nhau về nhiệt độ không?","en":"Do the two dishes here differ in temperature?"}},
            {"vi":"Cách 4","en":"Way 4","loi":{"vi":"Có bao nhiêu điều đang khác nhau giữa hai đĩa?","en":"How many things differ between the two dishes?"}}],
          {"vi":"Muốn biết riêng nhiệt độ thì chỉ để nhiệt độ khác nhau, còn gió và lượng nước phải giống nhau. Chỉ Cách 1 làm được như vậy.","en":"To test temperature alone, only temperature may differ; wind and amount of water must be the same. Only Way 1 does this."},
          {"loai":"bang","cot":[{"vi":"Cách","en":"Way"},{"vi":"Gió","en":"Wind"},{"vi":"Nước","en":"Water"},{"vi":"Nhiệt","en":"Temp"}],"hang":[[{"vi":"Cách 1","en":"Way 1"},{"vi":"Giống","en":"Same"},{"vi":"Giống","en":"Same"},{"vi":"Khác","en":"Differ"}],[{"vi":"Cách 2","en":"Way 2"},{"vi":"Khác","en":"Differ"},{"vi":"Giống","en":"Same"},{"vi":"Khác","en":"Differ"}],[{"vi":"Cách 3","en":"Way 3"},{"vi":"Giống","en":"Same"},{"vi":"Khác","en":"Differ"},{"vi":"Giống","en":"Same"}],[{"vi":"Cách 4","en":"Way 4"},{"vi":"Khác","en":"Differ"},{"vi":"Khác","en":"Differ"},{"vi":"Khác","en":"Differ"}]],"alt":{"vi":"Bảng so hai đĩa về gió, lượng nước, nhiệt độ. Cách 1: giống, giống, khác. Cách 2: khác, giống, khác. Cách 3: giống, khác, giống. Cách 4: khác cả ba.","en":"Two dishes compared by wind, water and temperature. Way 1: same, same, different. Way 2: different, same, different. Way 3: same, different, same. Way 4: all different."}})
      ]
    },
    {
      id: "hoahoc6-ul-khong-khi-nhien-lieu", title: {"vi":"Hoá học 6 · Xét kết luận, chọn cách thử: không khí, nhiên liệu và thực phẩm","en":"Chemistry 6 · Check a claim, choose a test: air, fuels and food"}, goal: GOAL,
      levels: [
        lv("c6-ox-comp", "Thành phần phần trăm các khí trong không khí", "Composition of air by volume"),
        lv("c6-ox-role", "Vai trò của oxygen đối với sự sống và sự cháy", "Role of oxygen in breathing and burning"),
        lv("c6-ox-apply", "Vận dụng kiến thức không khí và bảo vệ bầu không khí sạch", "Applying air knowledge and keeping air clean"),
        lv("c6-ff-fuels", "Nhiên liệu và dùng an toàn, tiết kiệm", "Fuels and using them safely"),
        lv("c6-ff-food", "Lương thực, thực phẩm và các nhóm chất", "Staple foods and nutrient groups")
      ],
      questions: [
        q("c6-ox-comp-tt7", "c6-oxygen-air", 0,
          {"vi":"Một bạn vẽ biểu đồ thành phần thể tích không khí sạch như hình. Nhận xét nào chỉ ra đúng chỗ sai của biểu đồ?","en":"A pupil drew this pie chart for the volume composition of clean air. Which comment correctly identifies the error?"},
          {"vi":"Oxygen phải khoảng 21% và các khí khác chỉ khoảng 1%","en":"Oxygen should be about 21% and other gases only about 1%"},
          [{"vi":"Biểu đồ hoàn toàn đúng vì tổng ba phần đã cộng đủ 100%","en":"The chart is completely right since all three parts add to 100%","loi":{"vi":"Cộng đủ 100% mới là điều kiện cần; hãy đối chiếu tỉ lệ từng khí với thành phần không khí sạch.","en":"Adding to 100% is only necessary; check each gas percentage against clean air composition."}},
            {"vi":"Nitrogen bị vẽ quá lớn vì oxygen mới chiếm 78% không khí","en":"Nitrogen is drawn too large because oxygen makes up 78% of air","loi":{"vi":"Kiểm tra lại khí nào chiếm phần lớn nhất (khoảng 78%) trong không khí quanh ta.","en":"Recheck which gas makes up the largest share (about 78%) of the air around us."}},
            {"vi":"Thiếu phần hơi nước nên tổng không khí phải lớn hơn 100%","en":"Water vapour is missing so the total must exceed 100%","loi":{"vi":"Hơi nước và carbon dioxide đã nằm trong nhóm các khí khác, và tổng phần trăm luôn đúng 100%.","en":"Water vapour and carbon dioxide belong in other gases, and percentages of a whole always sum to 100%."}}],
          {"vi":"Theo thể tích, không khí sạch gồm khoảng 78% nitrogen, 21% oxygen và 1% các khí khác (carbon dioxide, hơi nước…). Biểu đồ ghi 12% oxygen và 10% khí khác là sai tỉ lệ.","en":"By volume, clean air is about 78% nitrogen, 21% oxygen and 1% other gases. Showing 12% oxygen and 10% other gases is wrong."},
          {"loai":"quat","phan":[{"nhan":{"vi":"Nitrogen","en":"Nitrogen"},"so":78},{"nhan":{"vi":"Oxygen","en":"Oxygen"},"so":12},{"nhan":{"vi":"Khí khác","en":"Other gases"},"so":10}],"alt":{"vi":"Biểu đồ hình quạt tròn một bạn vẽ thành phần không khí sạch: Nitrogen 78%, Oxygen 12%, Khí khác 10%.","en":"Pie chart drawn by a pupil for clean air: Nitrogen 78%, Oxygen 12%, Other gases 10%."}}),
        q("c6-ox-comp-tt8", "c6-oxygen-air", 2,
          {"vi":"Hơi nước trong không khí không nhìn thấy được. Cách làm nào cho thấy trong không khí có hơi nước?","en":"You cannot see the water vapour in air. Which way shows that air contains water vapour?"},
          {"vi":"Để cốc nước đá khô vỏ ra bàn, xem mặt ngoài có đọng nước không","en":"Leave a dry-sided cup of iced water out and look for drops outside"},
          [{"vi":"Để một đĩa nước ra bàn, xem nước trong đĩa có cạn dần không","en":"Leave a dish of water out and see whether the water slowly goes down","loi":{"vi":"Nước cạn cho biết nước đi đâu. Trước đó trong không khí đã có hơi nước chưa?","en":"That tells you where the water goes. Was there already vapour in the air?"}},
            {"vi":"Nhờ thầy cô đưa que đang cháy vào lọ không khí, xem có cháy tiếp không","en":"Ask the teacher to put a burning splint into a jar of air","loi":{"vi":"Que cháy tiếp thì cho biết trong lọ có khí nào?","en":"If the splint keeps burning, which gas does that show?"}},
            {"vi":"Sục không khí qua nước vôi trong, xem nước có đục không","en":"Bubble air through limewater and see whether it turns cloudy","loi":{"vi":"Nước vôi trong dùng để nhận ra khí nào?","en":"Which gas is limewater used to detect?"}}],
          {"vi":"Hơi nước trong không khí gặp vỏ cốc lạnh thì ngưng tụ thành giọt. Nước đọng ở mặt ngoài cho biết nó đến từ không khí.","en":"Water vapour in the air meets the cold cup and condenses into drops. Water on the outside shows that it came from the air."}),
        q("c6-ox-role-tt7", "c6-oxygen-air", 2,
          {"vi":"Nước đun sôi để nguội còn rất ít oxygen hoà tan. Nam nói: “Vì vậy không nên thả cá ngay vào nước đó.” Nam nói đúng hay sai?","en":"Water that has been boiled and cooled has very little dissolved oxygen. Nam says, “So you should not put fish straight into it.” Is Nam right or wrong?"},
          {"vi":"Đúng, vì cá thở bằng oxygen hoà tan trong nước","en":"Right, because fish breathe the oxygen dissolved in water"},
          [{"vi":"Đúng, vì nước đã đun sôi thì không còn là nước nữa","en":"Right, because boiled water is no longer water","loi":{"vi":"Nước sôi để nguội mình vẫn uống hằng ngày là chất gì?","en":"What is the boiled, cooled water we drink every day?"}},
            {"vi":"Sai, vì cá lấy oxygen từ chính các hạt nước","en":"Wrong, because fish take oxygen from the water particles","loi":{"vi":"Bể cá đông mà máy sục khí ngừng chạy thì cá ngoi lên. Nước trong bể có ít đi không?","en":"Fish gasp when the air pump stops in a crowded tank. Has the amount of water dropped?"}},
            {"vi":"Sai, vì nước đun sôi sạch hơn nên cá dễ thở hơn","en":"Wrong, because boiled water is cleaner, so breathing is easier","loi":{"vi":"Nước sạch mà không có oxygen hoà tan thì cá lấy gì để thở?","en":"If clean water has no dissolved oxygen, what can fish breathe?"}}],
          {"vi":"Cá không tách được oxygen ra khỏi hạt nước; chúng dùng khí oxygen hoà tan trong nước. Sục khí một lúc thì oxygen hoà tan trở lại.","en":"Fish cannot pull oxygen out of water particles; they use oxygen gas dissolved in the water. Bubbling air through it for a while puts oxygen back."}),
        q("c6-ox-role-tt8", "c6-oxygen-air", 0,
          {"vi":"Cô có hai cây nến giống nhau và muốn cho thấy: thiếu không khí mới thì nến tắt sớm. Cô nên làm theo cách nào trong bảng?","en":"The teacher has two identical candles and wants to show that without fresh air a candle goes out early. Which way in the table should the teacher use?"},
          {"vi":"Cách 4","en":"Way 4"},
          [{"vi":"Cách 1","en":"Way 1","loi":{"vi":"Cả hai nến cùng tắt thì có biết nến để thoáng sẽ thế nào không?","en":"If both candles go out, do you know what one in the open would do?"}},
            {"vi":"Cách 2","en":"Way 2","loi":{"vi":"Hai nến cùng cháy lâu. Đã thấy điều gì xảy ra khi thiếu không khí mới chưa?","en":"Both burn for a long time. Have you seen what happens without fresh air?"}},
            {"vi":"Cách 3","en":"Way 3","loi":{"vi":"Nến tắt ở đây là do bị úp kín hay do nến ngắn hơn?","en":"Did it go out because it was covered, or because it was shorter?"}}],
          {"vi":"Hai nến giống nhau, chỉ khác một điều: úp kín hay để thoáng. Nến úp kín tắt trước thì đúng là do thiếu không khí mới.","en":"The candles are the same and only one thing differs: covered or open. If the covered one goes out first, the lack of fresh air is the reason."},
          {"loai":"bang","cot":[{"vi":"Cách","en":"Way"},{"vi":"Nến 1","en":"Candle 1"},{"vi":"Nến 2","en":"Candle 2"}],"hang":[[{"vi":"Cách 1","en":"Way 1"},{"vi":"Úp kín","en":"Covered"},{"vi":"Úp kín","en":"Covered"}],[{"vi":"Cách 2","en":"Way 2"},{"vi":"Để thoáng","en":"Open"},{"vi":"Để thoáng","en":"Open"}],[{"vi":"Cách 3","en":"Way 3"},{"vi":"Cắt, úp","en":"Cut,cover"},{"vi":"Để thoáng","en":"Open"}],[{"vi":"Cách 4","en":"Way 4"},{"vi":"Úp kín","en":"Covered"},{"vi":"Để thoáng","en":"Open"}]],"alt":{"vi":"Bảng hai cây nến. Cách 1: cả hai úp kín. Cách 2: cả hai để thoáng. Cách 3: nến 1 cắt ngắn rồi úp kín, nến 2 để thoáng. Cách 4: nến 1 úp kín, nến 2 để thoáng.","en":"Two candles. Way 1: both covered. Way 2: both open. Way 3: candle 1 cut short and covered, candle 2 open. Way 4: candle 1 covered, candle 2 open."}}),
        q("c6-ox-apply-tt7", "c6-oxygen-air", 3,
          {"vi":"Nhìn biểu đồ mức bụi mịn đo cùng buổi sáng tại bốn nơi, một bạn kết luận: “Chỉ có xe cộ trên đường mới làm không khí bị ô nhiễm bụi.” Kết luận này có đứng vững không?","en":"From the morning fine-dust chart at four locations, a pupil concludes: “Only road traffic causes dust air pollution.” Does this conclusion hold up?"},
          {"vi":"Không đứng vững, vì bãi đốt rác có mức bụi cao nhất (100)","en":"No, because the rubbish fire has the highest dust level (100)"},
          [{"vi":"Đứng vững, vì đường lớn có mức bụi cao gấp bốn lần công viên","en":"Yes, as the main road has four times the park's dust level","loi":{"vi":"Nhìn hết cả bốn cột trên biểu đồ xem còn nguồn nào có mức bụi cao hơn cả đường lớn không.","en":"Inspect all four bars on the chart to see if another source exceeds the main road."}},
            {"vi":"Không đứng vững, vì công viên cũng bị ô nhiễm nặng nhất biểu đồ","en":"No, as the park is the most heavily polluted spot on the chart","loi":{"vi":"Đọc lại chiều cao cột Công viên (20) so với ba cột còn lại.","en":"Recheck the Park bar height (20) compared with the other three bars."}},
            {"vi":"Đứng vững, vì khói đốt rác chỉ bay lên cao chứ không tạo bụi mịn","en":"Yes, as burning rubbish smoke rises away without creating fine dust","loi":{"vi":"Đối chiếu phát biểu đó với số liệu đo thực tế tại cột Bãi đốt rác trên biểu đồ.","en":"Check that claim against the measured bar for the Trash fire site on the chart."}}],
          {"vi":"Xe cộ trên đường lớn gây mức bụi cao (80), nhưng cột Bãi đốt rác còn cao hơn nữa (100). Điều này chứng tỏ đốt rác cũng là nguồn gây ô nhiễm không khí nặng.","en":"Traffic on the main road causes high dust (80), yet the Trash fire bar is even higher (100). Open burning is also a major source of air pollution."},
          {"loai":"cot","donVi":{"vi":"đơn vị","en":"units"},"vach":20,"cot":[{"nhan":{"vi":"Công viên","en":"Park"},"so":20},{"nhan":{"vi":"Ngõ nhỏ","en":"Alley"},"so":40},{"nhan":{"vi":"Đường lớn","en":"Main road"},"so":80},{"nhan":{"vi":"Bãi đốt rác","en":"Trash fire"},"so":100}],"alt":{"vi":"Biểu đồ cột mức bụi mịn giả sử ở bốn nơi: Công viên 20, Ngõ nhỏ 40, Đường lớn 80, Bãi đốt rác 100 đơn vị.","en":"Bar chart of hypothetical fine dust at four spots: Park 20, Alley 40, Main road 80, Trash fire 100 units."}}),
        q("c6-ox-apply-tt8", "c6-oxygen-air", 1,
          {"vi":"Trường trồng hàng cây dọc tường rào, một nửa tường chưa trồng. Muốn biết hàng cây có chắn bớt bụi từ đường vào sân không, nên đo thế nào?","en":"A school plants trees along half of its fence. How should you measure to find out whether the trees block some road dust from the yard?"},
          {"vi":"Đo cùng lúc ở sau hai nửa tường rào","en":"Measure dust at the same time behind both halves of the fence"},
          [{"vi":"Đo bụi sau chỗ có cây vào một buổi sáng","en":"Measure dust behind the trees on one morning","loi":{"vi":"Chỉ có một con số thì con so với số nào?","en":"With only one number, what can you compare it with?"}},
            {"vi":"Đo chỗ có cây hôm mưa, chỗ chưa có cây hôm nắng","en":"Measure behind the trees on a rainy day and the rest on a sunny day","loi":{"vi":"Mưa có làm bụi trong không khí ít đi không?","en":"Does rain take dust out of the air?"}},
            {"vi":"Xem lá cây mới trồng có bám bụi hay không","en":"Check whether there is dust on the new leaves","loi":{"vi":"Lá bám bụi rồi, nhưng bụi vào sân nhiều hay ít thì đã biết chưa?","en":"There is dust on the leaves, but do you know how much still gets into the yard?"}}],
          {"vi":"Hai chỗ cùng nằm sát đường, đo cùng lúc nên xe và thời tiết như nhau. Chỉ khác có cây hay không, nên so được tác dụng của cây.","en":"Both places are beside the road and measured at the same time, so traffic and weather match. Only the trees differ, so you can see their effect."}),
        q("c6-ff-fuels-tt7", "c6-fuels-food", 1,
          {"vi":"Đêm rét, có người định sưởi bằng bếp than trong phòng đóng kín. Bà ngăn lại: “Dù không ngửi thấy mùi gì, vẫn có thể chết người.” Bà nói đúng hay sai?","en":"On a cold night someone plans to heat a closed room with a charcoal stove. Grandma stops them: “Even if you smell nothing, it can kill.” Is she right or wrong?"},
          {"vi":"Đúng, vì khí độc từ than không màu, không mùi","en":"Right, because carbon monoxide has no colour and no smell"},
          [{"vi":"Đúng, vì hơi nóng làm da khô và nứt nẻ","en":"Right, because the heat from charcoal dries and cracks the skin","loi":{"vi":"Da khô có làm người đang ngủ ngạt thở không?","en":"Can dry skin stop a sleeping person from breathing?"}},
            {"vi":"Sai, vì khí độc nào cũng có mùi khó chịu báo trước","en":"Wrong, because every poisonous gas has a bad smell as a warning","loi":{"vi":"Khí gas nấu ăn phải pha thêm chất có mùi. Người ta làm vậy để làm gì?","en":"A smelly substance is added to cooking gas. Why do people do that?"}},
            {"vi":"Sai, vì than hồng không có lửa thì không sinh khí độc","en":"Wrong, because glowing charcoal without flames makes no poisonous gas","loi":{"vi":"Than hồng không có ngọn lửa mà vẫn nóng và vơi dần. Nó còn đang cháy không?","en":"Glowing charcoal has no flames but stays hot and shrinks. Is it still burning?"}}],
          {"vi":"Than cháy hay còn âm ỉ đều sinh carbon monoxide, không nhìn thấy, không ngửi thấy mà rất độc. Không bao giờ để bếp than trong phòng kín.","en":"Burning or glowing charcoal makes carbon monoxide, which you cannot see or smell and is very poisonous. Never keep a charcoal stove in a closed room."}),
        q("c6-ff-fuels-tt8", "c6-fuels-food", 3,
          {"vi":"Người thợ muốn biết bếp gas A hay bếp gas B đun nước đỡ tốn gas hơn. Hai nồi giống nhau, nước lúc đầu mát như nhau. Nên chọn cách nào?","en":"A repairer wants to know which gas stove, A or B, uses less gas to boil water. The pots are the same and the water starts equally cool. Which way fits?"},
          {"vi":"Cách 2","en":"Way 2"},
          [{"vi":"Cách 1","en":"Way 1","loi":{"vi":"Bếp lửa to đun nhanh hơn. Nó có chắc là dùng ít gas hơn không?","en":"A stove with a big flame is quicker. Does it surely use less gas?"}},
            {"vi":"Cách 3","en":"Way 3","loi":{"vi":"Nồi nhiều nước hơn tốn nhiều gas hơn. Đó là do bếp hay do lượng nước?","en":"More water needs more gas. Is that because of the stove or the water?"}},
            {"vi":"Cách 4","en":"Way 4","loi":{"vi":"Bếp nóng hơn thì gas đã dùng là bao nhiêu gam? Con đọc được từ đâu?","en":"If one stove is hotter, how many grams of gas did it use? Where can you read that?"}}],
          {"vi":"Muốn biết bếp nào tốn gas thì phải đo đúng lượng gas đã dùng, với lượng nước như nhau. Cân bình gas trước và sau khi đun sôi là biết.","en":"To find which stove uses more gas, measure the gas used, with equal water. Weigh the gas bottle before and after boiling."},
          {"loai":"bang","cot":[{"vi":"Cách","en":"Way"},{"vi":"Nước A, B","en":"Water A, B"},{"vi":"Đo gì","en":"Measure"}],"hang":[[{"vi":"Cách 1","en":"Way 1"},"2 l, 2 l",{"vi":"Phút sôi","en":"Boil time"}],[{"vi":"Cách 2","en":"Way 2"},"2 l, 2 l",{"vi":"Gas dùng","en":"Gas used"}],[{"vi":"Cách 3","en":"Way 3"},"3 l, 1 l",{"vi":"Gas dùng","en":"Gas used"}],[{"vi":"Cách 4","en":"Way 4"},"2 l, 2 l",{"vi":"Độ nóng","en":"Heat"}]],"alt":{"vi":"Nước ở nồi A, B và điều cần đo. Cách 1: 2, 2 lít, phút sôi. Cách 2: 2, 2 lít, gas dùng. Cách 3: 3, 1 lít, gas dùng. Cách 4: 2, 2 lít, độ nóng.","en":"Water in pots A, B and what is measured. Way 1: 2 and 2 litres, time to boil. Way 2: 2 and 2 litres, gas used. Way 3: 3 and 1 litres, gas used. Way 4: 2 and 2 litres, stove heat."}}),
        q("c6-ff-food-tt7", "c6-fuels-food", 0,
          {"vi":"Nhìn bảng thực đơn bữa trưa, Chi nói: “Bữa này đã có tinh bột, protein và vitamin, nên thêm ít dầu ăn hoặc lạc rang để bổ sung chất béo.” Chi nói đúng hay sai?","en":"Looking at the lunch table, Chi says: “This meal has starch, protein and vitamins, so adding a little cooking oil or roasted peanuts supplies fat.” Right or wrong?"},
          {"vi":"Đúng, vì chất béo cung cấp năng lượng và giúp hấp thu vitamin","en":"Right, as fat provides energy and helps absorb some vitamins"},
          [{"vi":"Sai, vì chất béo chỉ gây hại nên cần loại bỏ khỏi mọi bữa ăn","en":"Wrong, as fat is purely harmful and must be removed from all meals","loi":{"vi":"Cơ thể có cần một lượng chất béo hợp lí để dự trữ năng lượng và hấp thu một số vitamin không?","en":"Does the body need a moderate amount of fat for energy storage and vitamin absorption?"}},
            {"vi":"Sai, vì cơm trắng đã có đủ mọi nhóm chất béo cần cho cơ thể","en":"Wrong, as white rice already supplies all the fat the body needs","loi":{"vi":"Kiểm tra lại cột Nhóm chất chính của cơm trắng trong bảng xem nó giàu tinh bột hay chất béo.","en":"Recheck the Main nutrient column for white rice: is it rich in starch or fat?"}},
            {"vi":"Đúng, vì ăn càng nhiều chất béo thì cơ thể càng khoẻ","en":"Right, because the more fat you eat, the healthier you are","loi":{"vi":"Đề nói thêm ít hay thêm thật nhiều dầu ăn? Vì sao lại nói vậy?","en":"Does the question say a little oil or a lot? Why?"}}],
          {"vi":"Bữa ăn cân đối cần đủ bốn nhóm chất cơ bản (tinh bột, protein, chất béo, vitamin và khoáng chất). Một lượng vừa phải dầu thực vật hoặc lạc giúp cung cấp năng lượng và hấp thu vitamin.","en":"A balanced meal includes all four main nutrient groups. Moderate plant oil or peanuts supply energy and help absorb fat-soluble vitamins."},
          {"loai":"bang","cot":[{"vi":"Món ăn","en":"Dish"},{"vi":"Nhóm chất chính","en":"Main nutrient"}],"hang":[[{"vi":"Cơm trắng","en":"White rice"},{"vi":"Tinh bột","en":"Starch"}],[{"vi":"Cá hấp","en":"Steamed fish"},{"vi":"Protein","en":"Protein"}],[{"vi":"Rau luộc","en":"Boiled greens"},{"vi":"Vitamin","en":"Vitamin"}]],"alt":{"vi":"Bảng thực đơn bữa trưa: Cơm trắng giàu tinh bột, Cá hấp giàu protein, Rau luộc giàu vitamin.","en":"Lunch menu table: White rice rich in starch, Steamed fish rich in protein, Boiled greens rich in vitamins."}}),
        q("c6-ff-food-tt8", "c6-fuels-food", 2,
          {"vi":"Con muốn cùng người lớn tìm hiểu: để trong tủ lạnh, sữa tươi có lâu hỏng hơn để ngoài bàn không. Cách làm nào phù hợp?","en":"With an adult, you want to find out whether fresh milk keeps longer in the fridge than on the table. Which way fits?"},
          {"vi":"Chia một hộp sữa vào hai cốc đậy kín, để hai nơi rồi nhìn mỗi ngày","en":"Pour one carton into two covered cups, keep them in the two places and look daily"},
          [{"vi":"Để một cốc sữa tươi ngoài bàn, một cốc sữa đặc trong tủ lạnh","en":"Keep a cup of fresh milk on the table and a cup of condensed milk in the fridge","loi":{"vi":"Nếu cốc ngoài bàn hỏng trước thì do chỗ để hay do loại sữa?","en":"If the table cup spoils first, is it the place or the kind of milk?"}},
            {"vi":"Để cả hai cốc sữa ngoài bàn, đậy kín rồi nhìn mỗi ngày","en":"Keep both covered cups on the table and look at them daily","loi":{"vi":"Làm vậy thì đã biết gì về tủ lạnh chưa?","en":"Does that tell you anything about the fridge?"}},
            {"vi":"Để cả hai cốc trong tủ lạnh, cốc đầy, cốc vơi","en":"Keep both cups in the fridge, one full and one half full","loi":{"vi":"Hai cốc này khác nhau ở chỗ để hay ở lượng sữa?","en":"Do these cups differ in place or in amount?"}}],
          {"vi":"Cùng một hộp sữa, cùng đậy kín, chỉ khác chỗ để thì mới biết tác dụng của tủ lạnh. Sữa vón cục là đã hỏng: chỉ nhìn, không nếm.","en":"Same milk, same covers, only the place differs: then you can see what the fridge does. Lumpy milk has gone off: look only, never taste."})
      ]
    },
    {
      id: "hoahoc6-ul-vat-lieu-hon-hop", title: {"vi":"Hoá học 6 · Xét kết luận, chọn cách thử: vật liệu, hỗn hợp và tách chất","en":"Chemistry 6 · Check a claim, choose a test: materials, mixtures and separation"}, goal: GOAL,
      levels: [
        lv("c6-mt-materials", "Tính chất và cách dùng vật liệu", "Properties and uses of materials"),
        lv("c6-mt-raw", "Nguyên liệu và khai thác bền vững", "Raw materials and sustainable use"),
        lv("c6-mx-kinds", "Chất tinh khiết, dung dịch, huyền phù, nhũ tương", "Pure substances, solutions, suspensions, emulsions"),
        lv("c6-mx-dissolve", "Sự hoà tan và yếu tố ảnh hưởng", "Dissolving and what affects it"),
        lv("c6-sp-choose", "Chọn cách tách theo tính chất", "Choosing a separation method"),
        lv("c6-sp-methods", "Lọc, cô cạn, chiết trong thực tế", "Filtering, evaporating and decanting in real life")
      ],
      questions: [
        q("c6-mt-materials-tt7", "c6-materials", 2,
          {"vi":"Nhìn bảng ba vật liệu, Tú nói: “Đồng cứng và bền hơn nhựa nên dùng làm vỏ bọc ngoài ổ cắm điện sẽ an toàn hơn.” Tú nói đúng hay sai?","en":"Looking at the table, Tu says: “Copper is harder and tougher than plastic, so using it for the outer casing of a power socket is safer.” Right or wrong?"},
          {"vi":"Sai, vì đồng dẫn điện tốt nên chạm vào vỏ dễ bị điện giật","en":"Wrong, as copper conducts electricity and causes electric shock"},
          [{"vi":"Đúng, vì vỏ ổ cắm chỉ cần thật cứng và chịu va đập tốt","en":"Right, as a socket casing only needs to be hard and tough","loi":{"vi":"Xem cột Dẫn điện của đồng: tay người thường xuyên chạm vào vỏ ổ cắm khi cắm phích điện.","en":"Check copper's Conducts column: hands touch the socket casing whenever plugging in."}},
            {"vi":"Đúng, vì đồng cứng nên chặn hoàn toàn dòng điện bên trong ổ","en":"Right, as hard copper completely blocks electricity inside the socket","loi":{"vi":"Độ cứng và khả năng cách điện là hai tính chất khác nhau; đối chiếu lại cột Dẫn điện trong bảng.","en":"Hardness and electrical insulation are separate properties; recheck the Conducts column."}},
            {"vi":"Sai, vì đồng mềm quá nên không làm được đồ dùng điện","en":"Wrong, as copper is too soft to be used in electrical items","loi":{"vi":"Đồng vẫn dùng làm lõi dây dẫn và chân phích cắm; lí do không dùng làm vỏ ngoài nằm ở cột nào?","en":"Copper is used inside wires and plugs; which column explains why it cannot form the outer shell?"}}],
          {"vi":"Vỏ ổ cắm điện là nơi tay người tiếp xúc trực tiếp nên bắt buộc phải cách điện. Đồng dẫn điện rất tốt nên chỉ dùng làm lõi dẫn, không làm vỏ bọc ngoài.","en":"People touch socket casings directly, so the casing must insulate. Copper conducts electricity well, making it ideal for inner wires but unsafe as an outer shell."},
          {"loai":"bang","cot":[{"vi":"Vật liệu","en":"Material"},{"vi":"Độ cứng","en":"Hardness"},{"vi":"Dẫn điện","en":"Conducts"}],"hang":[[{"vi":"Đồng","en":"Copper"},{"vi":"Cứng","en":"Hard"},{"vi":"Tốt","en":"Good"}],[{"vi":"Nhựa cứng","en":"Hard plastic"},{"vi":"Cứng","en":"Hard"},{"vi":"Không","en":"No"}],[{"vi":"Thuỷ tinh","en":"Glass"},{"vi":"Cứng","en":"Hard"},{"vi":"Không","en":"No"}]],"alt":{"vi":"Bảng tính chất ba vật liệu: Đồng cứng dẫn điện tốt, Nhựa cứng cứng không dẫn điện, Thuỷ tinh cứng không dẫn điện.","en":"Table of three materials: Copper hard and conducts well, Hard plastic hard and non-conducting, Glass hard and non-conducting."}}),
        q("c6-mt-materials-tt8", "c6-materials", 0,
          {"vi":"Nhóm học sinh muốn thử xem trong ba thanh gỗ, nhôm và nhựa, vật liệu nào dẫn nhiệt tốt nhất bằng cốc nước ấm (làm cùng người lớn). Cách thử nào công bằng nhất?","en":"With an adult, pupils want to test which of wood, aluminium or plastic conducts heat best using warm water. Which test is fairest?"},
          {"vi":"Cắm ba thanh cùng kích cỡ vào cùng cốc nước ấm rồi so đầu trên","en":"Put three equal rods together in one warm cup and compare tops"},
          [{"vi":"Cắm ba thanh vào ba cốc nước có nhiệt độ khác nhau rồi so đầu trên","en":"Place the three rods in three cups at different temperatures","loi":{"vi":"Nếu nhiệt độ nước ở ba cốc khác nhau thì thanh nóng hơn chưa chắc đã dẫn nhiệt tốt hơn.","en":"If the cups have different water temperatures, a hotter rod might just sit in hotter water."}},
            {"vi":"Dùng thanh nhôm ngắn, thanh gỗ dài gấp đôi rồi cắm vào cùng cốc nước ấm","en":"Use a short aluminium rod and a wood rod twice as long in one cup","loi":{"vi":"Chiều dài hai thanh khác nhau làm quãng đường nhiệt truyền tới đầu trên không công bằng.","en":"Different rod lengths give heat unequal distances to travel to the top."}},
            {"vi":"Ngâm ngập hẳn cả ba thanh dưới đáy nước ấm rồi vớt ra cân khối lượng","en":"Submerge all three rods completely and weigh them afterwards","loi":{"vi":"Cân khối lượng không đo được khả năng dẫn nhiệt của từng vật liệu.","en":"Weighing the rods does not measure how well each material conducts heat."}}],
          {"vi":"Giữ cùng kích cỡ thanh, cùng nguồn nhiệt (một cốc nước ấm) và cùng thời gian giúp so sánh công bằng tốc độ truyền nhiệt dọc theo ba vật liệu.","en":"Keeping rod size, heat source (one warm cup) and time identical gives a fair comparison of heat conduction across the three materials."}),
        q("c6-mt-raw-tt7", "c6-materials", 3,
          {"vi":"Biểu đồ ghi nguồn nguyên liệu làm thép của một nhà máy. Bình nói: “Nếu làm gấp đôi lượng thép mà biểu đồ vẫn thế này thì lượng quặng mới cần dùng không đổi.” Bình nói đúng hay sai?","en":"The chart shows what a factory makes its steel from. Binh says, “If it makes twice as much steel and the chart stays the same, it needs no more new ore.” Is Binh right or wrong?"},
          {"vi":"Sai, vì 35% ấy cũng tăng gấp đôi","en":"Wrong, because that 35% doubles as well"},
          [{"vi":"Sai, vì khi đó quặng mới phải chiếm 70%","en":"Wrong, because new ore would then make up 70%","loi":{"vi":"Đề nói biểu đồ có thay đổi không?","en":"Does the question say the chart changes?"}},
            {"vi":"Đúng, vì quặng mới vẫn là 35%","en":"Right, because new ore is still 35%","loi":{"vi":"35% của 100 tấn và 35% của 200 tấn có bằng nhau không?","en":"Is 35% of 100 tonnes equal to 35% of 200 tonnes?"}},
            {"vi":"Đúng, vì thép tái chế bù đủ phần làm thêm","en":"Right, because recycled steel covers all the extra","loi":{"vi":"Nếu chỉ thép tái chế tăng thì biểu đồ có còn như cũ không?","en":"If only recycled steel increased, would the chart still look the same?"}}],
          {"vi":"Làm 100 tấn thép cần quặng mới cho 35 tấn; làm 200 tấn thì cần cho 70 tấn. Muốn đỡ đào quặng phải tăng phần tái chế hoặc dùng thép ít đi.","en":"100 tonnes of steel need new ore for 35 tonnes; 200 tonnes need it for 70. To dig less ore, recycle a larger share or use less steel."},
          {"loai":"quat","phan":[{"nhan":{"vi":"Quặng mới","en":"New ore"},"so":35},{"nhan":{"vi":"Thép tái chế","en":"Recycled steel"},"so":65}],"alt":{"vi":"Biểu đồ hình quạt tròn nguồn sản xuất thép của một nhà máy: Quặng mới 35%, Thép tái chế 65%.","en":"Pie chart of a factory's steel sources: New ore 35%, Recycled steel 65%."}}),
        q("c6-mt-raw-tt8", "c6-materials", 1,
          {"vi":"Nhà có mấy lọ mứt thuỷ tinh đã dùng hết, còn nguyên và đậy kín được. Nhà đang cần đồ đựng hạt khô. Cách nào tốn ít nguyên liệu và năng lượng nhất?","en":"A family has some empty glass jam jars, whole and with good lids. They need containers for dried beans. Which way uses the least raw material and energy?"},
          {"vi":"Rửa sạch mấy lọ ấy rồi đựng hạt","en":"Wash those jars, let them dry and use them"},
          [{"vi":"Đem lọ đi tái chế rồi mua lọ mới","en":"Send the jars for recycling and buy new ones","loi":{"vi":"Muốn nấu chảy thuỷ tinh cũ thành lọ mới thì cần thêm gì?","en":"What does it take to melt old glass into new jars?"}},
            {"vi":"Cất lọ đi, mua hộp nhựa cho nhẹ","en":"Put the jars away and buy light plastic boxes","loi":{"vi":"Hộp nhựa mới được làm từ nguyên liệu nào?","en":"What raw material are new plastic boxes made from?"}},
            {"vi":"Đổi lấy lọ làm từ thuỷ tinh tái chế","en":"Swap them for jars made of recycled glass","loi":{"vi":"Lọ tái chế có cần nung chảy một lần nữa không?","en":"Did the recycled jars have to be melted again?"}}],
          {"vi":"Dùng lại đồ còn tốt thì không phải nấu chảy hay làm đồ mới. Tái chế cũng tốt, nhưng vẫn tốn năng lượng, nên để dành cho lọ đã vỡ hoặc không dùng được nữa.","en":"Reusing something that still works needs no melting and no new item. Recycling is good too, but it takes energy, so save it for jars that are broken or no longer usable."}),
        q("c6-mx-kinds-tt7", "c6-mixtures", 1,
          {"vi":"Cốc sữa tươi trắng đều, để yên không thấy cặn. Linh nói: “Dù vậy, sữa không phải là dung dịch.” Linh nói đúng hay sai?","en":"A glass of fresh milk is evenly white and leaves nothing at the bottom. Linh says, “Even so, milk is not a solution.” Is Linh right or wrong?"},
          {"vi":"Đúng, vì sữa có giọt chất béo không tan","en":"Right, because milk has undissolved drops of fat"},
          [{"vi":"Đúng, vì dung dịch thì không bao giờ có màu","en":"Right, because solutions never have any colour","loi":{"vi":"Nước pha màu thực phẩm trong suốt và có màu đỏ. Đó là loại hỗn hợp nào?","en":"Water with red food colouring is clear and red. What kind of mixture is it?"}},
            {"vi":"Sai, vì hỗn hợp nào trắng đều thì là dung dịch","en":"Wrong, because any evenly white mixture is a solution","loi":{"vi":"Soi đèn qua cốc nước đường, rồi qua cốc sữa. Ánh sáng đi qua có như nhau không?","en":"Shine a torch through sugar water, then through milk. Does light pass the same way?"}},
            {"vi":"Sai, vì không có cặn lắng thì là dung dịch","en":"Wrong, because no sediment means it is a solution","loi":{"vi":"Giọt dầu trong nước có chìm xuống thành cặn không?","en":"Do oil drops in water sink and form sediment?"}}],
          {"vi":"Sữa là nhũ tương: rất nhiều giọt chất béo nhỏ lơ lửng trong nước. Mắt thường thấy trắng đều, nhưng sữa đục chứ không trong suốt như dung dịch.","en":"Milk is an emulsion: many tiny drops of fat float in water. It looks evenly white, but it is cloudy, not clear like a solution."}),
        q("c6-mx-kinds-tt8", "c6-mixtures", 3,
          {"vi":"Trước mặt có một cốc chất lỏng đục đều chưa rõ là huyền phù hay nhũ tương. Không được nếm, cách quan sát nào phân biệt đúng hai loại này?","en":"A cup holds a uniformly cloudy liquid that is either a suspension or an emulsion. Without tasting, which observation distinguishes them?"},
          {"vi":"Để yên một lúc xem hạt rắn lắng đáy hay giọt lỏng tách lớp","en":"Let it stand to see if solid grains settle or liquid droplets separate"},
          [{"vi":"Khuấy thật mạnh xem chất lỏng có trong lại không","en":"Stir hard to see whether the liquid turns clear","loi":{"vi":"Khuấy nước bột gạch thì hạt bột tan đi hay chỉ bay khắp cốc?","en":"When you stir brick powder in water, does it dissolve or just swirl around?"}},
            {"vi":"Đếm xem mất mấy phút thì cốc nguội hẳn","en":"Time how many minutes the cup takes to cool down","loi":{"vi":"Cốc nước lọc cũng nguội dần. Điều đó có cho biết bên trong có hạt hay giọt không?","en":"A cup of plain water cools too. Does that show whether there are grains or drops?"}},
            {"vi":"Xem chất lỏng trong cốc đục nhiều hay đục ít","en":"Look at whether the liquid is very cloudy or only a little cloudy","loi":{"vi":"Pha loãng sữa thì sữa bớt đục. Nó có đổi sang loại hỗn hợp khác không?","en":"Thin milk with water and it looks less cloudy. Is it a different kind of mixture now?"}}],
          {"vi":"Huyền phù gồm hạt chất rắn không tan phân tán trong chất lỏng (để yên sẽ lắng đáy), còn nhũ tương gồm giọt chất lỏng không tan phân tán trong chất lỏng khác (để yên thường tách lớp).","en":"A suspension contains insoluble solid particles that settle on standing, whereas an emulsion contains insoluble liquid droplets that separate into layers."}),
        q("c6-mx-dissolve-tt7", "c6-mixtures", 0,
          {"vi":"Dùng bảng thí nghiệm hai cốc đường, thấy cốc 1 tan nhanh hơn. Một bạn kết luận: “Chỉ riêng nước nóng đã làm đường cốc 1 tan nhanh hơn.” Kết luận có đứng vững không?","en":"Using the table, sugar dissolves faster in Cup 1. A pupil concludes: “Hot water alone caused Cup 1 to dissolve faster.” Does this conclusion hold up?"},
          {"vi":"Không đứng vững, vì cả nhiệt độ, cỡ hạt và việc khuấy đều khác nhau","en":"No, because temperature, grain size and stirring all differ between cups"},
          [{"vi":"Đứng vững, vì nước nóng luôn là yếu tố duy nhất ảnh hưởng tốc độ tan","en":"Yes, as hot water is the only factor affecting dissolving speed","loi":{"vi":"Nhớ lại ba cách làm chất rắn tan nhanh hơn trong nước: nhiệt độ, khuấy và kích thước hạt.","en":"Recall the three ways to speed up dissolving a solid: temperature, stirring and particle size."}},
            {"vi":"Đứng vững, vì cốc 1 tan nhanh hơn nên mọi yếu tố khác không quan trọng","en":"Yes, since Cup 1 dissolved faster so other factors do not matter","loi":{"vi":"Khi có ba yếu tố cùng khác nhau giữa hai cốc, có thể gán toàn bộ kết quả cho riêng một yếu tố không?","en":"When three factors differ simultaneously between the cups, can you credit the whole result to just one?"}},
            {"vi":"Không đứng vững, vì nước lạnh mới làm đường tan nhanh hơn nước nóng","en":"No, because cold water dissolves sugar faster than hot water","loi":{"vi":"Thử nhớ lại khi pha nước đường hay trà nóng so với nước đá lạnh: đường tan nhanh hơn trong nước nào?","en":"Recall mixing sugar into warm tea versus iced water: in which does sugar dissolve faster?"}}],
          {"vi":"Cả ba yếu tố tăng tốc độ tan (nước nóng, hạt nhỏ, khuấy) đều có mặt ở cốc 1 và đều vắng mặt ở cốc 2 nên không thể kết luận chỉ riêng nước nóng gây ra chênh lệch.","en":"All three speed-up factors (hot water, fine grains, stirring) are present in Cup 1 and absent in Cup 2, so the difference cannot be attributed to hot water alone."},
          {"loai":"bang","cot":[{"vi":"Cốc","en":"Cup"},{"vi":"Nước","en":"Water"},{"vi":"Đường","en":"Sugar"},{"vi":"Khuấy?","en":"Stirred"}],"hang":[[{"vi":"Cốc 1","en":"Cup 1"},{"vi":"Nóng","en":"Hot"},{"vi":"Hạt nhỏ","en":"Fine"},{"vi":"Có","en":"Yes"}],[{"vi":"Cốc 2","en":"Cup 2"},{"vi":"Lạnh","en":"Cold"},{"vi":"Viên to","en":"Lump"},{"vi":"Không","en":"No"}]],"alt":{"vi":"Bảng thí nghiệm hoà tan đường: Cốc 1 nước nóng, đường hạt nhỏ, có khuấy; Cốc 2 nước lạnh, đường viên to, không khuấy.","en":"Sugar dissolving table: Cup 1 hot water, fine sugar, stirred; Cup 2 cold water, lump sugar, not stirred."}}),
        q("c6-mx-dissolve-tt8", "c6-mixtures", 2,
          {"vi":"Muốn kiểm tra xem nghiền nhỏ muối hạt có làm muối tan trong nước nhanh hơn không, cần giữ giống nhau những điều kiện nào ở hai cốc thử?","en":"To test whether grinding coarse salt makes it dissolve faster in water, which conditions must be kept identical in both cups?"},
          {"vi":"Giữ cùng lượng nước, nhiệt độ, lượng muối và cách khuấy","en":"Keep water volume, water temperature, salt mass and stirring identical"},
          [{"vi":"Giữ cùng loại cốc và cùng lượng nước; nước nóng hay lạnh đều được","en":"Keep the same cups and amount of water; hot or cold does not matter","loi":{"vi":"Muối tan trong nước nóng có nhanh như trong nước lạnh không?","en":"Does salt dissolve as fast in cold water as in hot water?"}},
            {"vi":"Cho cốc muối nghiền ít nước hơn và khuấy nhanh hơn cốc muối hạt to","en":"Give the ground salt less water and stir it faster than the coarse salt","loi":{"vi":"Cốc muối nghiền tan trước thì do nghiền nhỏ, do ít nước hay do khuấy nhanh?","en":"If the ground salt dissolves first, is it the grinding, the water or the stirring?"}},
            {"vi":"Dùng nước nóng cho muối nghiền và nước lạnh cho muối hạt để thấy rõ","en":"Use hot water for ground salt and cold water for coarse salt to see clearly","loi":{"vi":"Nếu cả hai cốc đều là muối hạt mà nước nóng, nước lạnh khác nhau thì có tan như nhau không?","en":"If both cups had coarse salt but one was hot and one cold, would they dissolve equally fast?"}}],
          {"vi":"Trong thí nghiệm so sánh ảnh hưởng của kích thước hạt, chỉ thay đổi cỡ hạt muối (nghiền nhỏ so với hạt to), còn lại lượng nước, nhiệt độ nước, khối lượng muối và cách khuấy đều phải giống nhau.","en":"To test particle size fairly, vary only salt grain size while keeping water volume, temperature, salt mass and stirring identical."}),
        q("c6-sp-choose-tt7", "c6-separation", 2,
          {"vi":"Nhìn bảng tính chất, một bạn đề xuất đổ nước vào hỗn hợp cát và bột sắt rồi lọc qua giấy lọc để tách riêng hai chất. Cách này có hợp lí không?","en":"From the table, a pupil suggests adding water to sand and iron dust and filtering to separate them. Is this reasonable?"},
          {"vi":"Không hợp lí, vì cả cát và bột sắt đều không tan trong nước","en":"Not reasonable, as both sand and iron dust are insoluble in water"},
          [{"vi":"Hợp lí, vì bột sắt tan hết trong nước còn cát ở lại trên giấy","en":"Reasonable, as iron dust dissolves while sand stays on the paper","loi":{"vi":"Khuấy bột sắt vào nước rồi để yên. Nhìn cột Tan nước thì bột sắt sẽ ở đâu?","en":"Stir iron powder into water and let it stand. Look at the Soluble column: where will the iron be?"}},
            {"vi":"Hợp lí, vì giấy lọc chỉ giữ cát còn bột sắt chảy hết qua giấy","en":"Reasonable, as filter paper traps sand while iron dust passes through","loi":{"vi":"Giấy lọc giữ lại những chất thế nào? Bột sắt có như vậy không?","en":"What kind of substances does filter paper hold back? Is iron powder like that?"}},
            {"vi":"Không hợp lí, vì phải cô cạn nước thì bột sắt mới bay hơi hết","en":"Not reasonable, as evaporating water is needed to boil iron away","loi":{"vi":"Đun cạn một nồi nước thì cái nồi kim loại có bay hơi theo không?","en":"When a pot boils dry, does the metal pot evaporate too?"}}],
          {"vi":"Cả cát lẫn bột sắt đều không tan trong nước nên khi lọc cả hai cùng nằm lại trên giấy lọc. Dùng nam châm hút bột sắt ra thì tách được.","en":"Both sand and iron dust are insoluble, so filtering leaves both on the paper. Use a magnet to pull the iron dust out instead."},
          {"loai":"bang","cot":[{"vi":"Chất","en":"Substance"},{"vi":"Tan nước","en":"Soluble"},{"vi":"Bị hút?","en":"Pulled?"}],"hang":[[{"vi":"Cát","en":"Sand"},{"vi":"Không","en":"No"},{"vi":"Không","en":"No"}],[{"vi":"Bột sắt","en":"Iron dust"},{"vi":"Không","en":"No"},{"vi":"Có","en":"Yes"}],[{"vi":"Muối ăn","en":"Salt"},{"vi":"Tan","en":"Yes"},{"vi":"Không","en":"No"}]],"alt":{"vi":"Bảng tính chất ba chất rắn: Cát không tan không bị nam châm hút, Bột sắt không tan bị nam châm hút, Muối ăn tan không bị nam châm hút.","en":"Table of three solids: Sand insoluble non-magnetic, Iron dust insoluble magnetic, Salt soluble non-magnetic."}}),
        q("c6-sp-choose-tt8", "c6-separation", 0,
          {"vi":"Một cốc chứa hỗn hợp dầu ăn nổi trên mặt nước và cát lắng dưới đáy. Trình tự tách nào thu được riêng cả ba chất sạch nhất?","en":"A cup contains cooking oil floating on water with sand settled at the bottom. Which sequence best separates all three?"},
          {"vi":"Lọc lấy cát trước, rồi dùng phễu chiết tách dầu","en":"Filter out the sand, then use a separating funnel"},
          [{"vi":"Cô cạn cả cốc cho nước bay hơi, lấy phần còn lại","en":"Evaporate the water from the cup and take what is left","loi":{"vi":"Nước bay đi rồi thì cát và dầu còn lại có nằm riêng nhau không?","en":"When the water is gone, are the sand and oil apart?"}},
            {"vi":"Khuấy đều cả cốc rồi để yên thật lâu cho lắng","en":"Stir the whole cup, then let it stand for a long time","loi":{"vi":"Để yên thì ba chất nằm thành lớp, nhưng đã ở ba cốc riêng chưa?","en":"They settle into layers, but are they in three separate cups yet?"}},
            {"vi":"Lọc qua giấy lọc một lần để giữ lại cả cát lẫn dầu ăn","en":"Filter once through paper to trap both sand and cooking oil","loi":{"vi":"Nước chảy qua giấy lọc được. Dầu ăn cũng là chất lỏng, vậy nó đi đâu?","en":"Water passes through filter paper. Oil is a liquid too, so where does it go?"}}],
          {"vi":"Cát là chất rắn không tan nên dùng lọc để tách cát trước. Phần chất lỏng còn lại gồm dầu ăn và nước không hoà tan vào nhau, tách lớp rõ nên dùng phễu chiết tách riêng dầu và nước.","en":"Filter first to remove insoluble solid sand. The remaining immiscible layers of oil and water are then separated cleanly using a separating funnel."}),
        q("c6-sp-methods-tt7", "c6-separation", 3,
          {"vi":"Nhóm bạn tách cát và muối bằng cách hoà nước, lọc rồi cô cạn. Bảng ghi khối lượng cân được. Kết quả này có hợp lí không?","en":"A group separates sand and salt by dissolving, filtering and evaporating. The table shows the masses. Is this result reasonable?"},
          {"vi":"Không hợp lí, vì 32 + 24 lớn hơn 50","en":"Not reasonable, because 32 + 24 is more than 50"},
          [{"vi":"Không hợp lí, vì cát và muối phải nặng bằng nhau","en":"Not reasonable, because sand and salt must weigh the same","loi":{"vi":"Trộn 1 thìa muối với 3 thìa cát thì hai chất có nặng bằng nhau không?","en":"Mix 1 spoon of salt with 3 spoons of sand. Do they weigh the same?"}},
            {"vi":"Hợp lí, vì đã cho thêm nước nên nặng hơn","en":"Reasonable, because water was added, so it is heavier","loi":{"vi":"Cát đã khô và nước đã bay hơi hết thì nước ấy có còn trên cân không?","en":"If the sand is dry and the water is gone, is that water still on the scale?"}},
            {"vi":"Hợp lí, vì cát nhiều hơn muối","en":"Reasonable, because there is more sand than salt","loi":{"vi":"Trước khi so cát với muối, hãy so cả hai với lúc đầu.","en":"Before comparing sand with salt, compare both with the start."}}],
          {"vi":"32 + 24 = 56 g, nhiều hơn 50 g lúc đầu. Tách chất không sinh thêm cát hay muối, nên có thể cát hoặc muối vẫn còn ướt. Cần làm khô rồi cân lại.","en":"32 + 24 = 56 g, more than the 50 g at the start. Separating makes no extra sand or salt, so something is probably still wet. Dry them and weigh again."},
          {"loai":"bang","cot":[{"vi":"Thứ đem cân","en":"Weighed"},{"vi":"Khối lượng","en":"Mass"}],"hang":[[{"vi":"Cát lẫn muối","en":"Mixture"},"50 g"],[{"vi":"Cát thu được","en":"Sand"},"32 g"],[{"vi":"Muối thu được","en":"Salt"},"24 g"]],"alt":{"vi":"Bảng khối lượng. Cát lẫn muối lúc đầu: 50 g. Cát thu được: 32 g. Muối thu được: 24 g.","en":"Table of masses. Mixture at the start: 50 g. Sand collected: 32 g. Salt collected: 24 g."}}),
        q("c6-sp-methods-tt8", "c6-separation", 1,
          {"vi":"Sau khi lọc và cô cạn, nhóm con thu được một ít muối trắng. Muốn biết trong muối còn lẫn cát mịn không, nên làm gì?","en":"After filtering and evaporating, your group has some white salt. How can you find out whether there is still fine sand in it?"},
          {"vi":"Hoà muối vào nước xem có hạt nào không tan","en":"Dissolve it in water and look for grains that stay"},
          [{"vi":"Cân số muối ấy xem nặng bao nhiêu gam","en":"Weigh the salt to see how many grams there are","loi":{"vi":"Muối sạch và muối lẫn cát có thể nặng bằng nhau không?","en":"Can clean salt and sandy salt have the same mass?"}},
            {"vi":"Đưa nam châm lại gần xem có hạt nào bị hút","en":"Hold a magnet near it to see if any grains are pulled","loi":{"vi":"Nam châm có hút cát không?","en":"Does a magnet attract sand?"}},
            {"vi":"Đun tiếp cho thật khô xem muối có vơi đi","en":"Heat it until very dry to see if it shrinks","loi":{"vi":"Vơi đi là do mất nước hay mất cát?","en":"If it shrinks, has it lost water or sand?"}}],
          {"vi":"Muối tan trong nước còn cát thì không. Nước trong, không có hạt lắng thì muối không lẫn cát; còn hạt lắng thì phải lọc lại. Không nếm để thử.","en":"Salt dissolves in water but sand does not. If the water is clear with nothing at the bottom, there is no sand; if grains remain, filter again. Never taste it."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { hoahoc6: KL.hoahoc6UocLuong1Drills };
})(typeof window === 'undefined' ? globalThis : window);
