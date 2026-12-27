/* Bộ luyện Vật lí 6 trong đời thực, phần 2: 13 kĩ năng, mỗi kĩ năng 2 câu ứng dụng.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài p6-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-vatly6-ung-dung.test.js.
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

  /** at: chỗ của đáp án đúng (0–3); hình là dữ liệu cho DRAW. */
  function q(id, review, at, prompt, right, wrong, explain, hinh) {
    var list = wrong.map(function (w) { return { text: { vi: w.vi, en: w.en }, feedback: w.loi }; });
    list.splice(at, 0, { text: right, correct: true, feedback: { vi: 'Con chọn đúng rồi.', en: 'You chose correctly.' } });
    var x = { id: id, type: 'mcq', kind: /sai ở/.test(prompt.vi) ? 'find-error' : 'real-world', level: id.replace(/-tt\d$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 2 }; }
  var GOAL = { vi: 'Mỗi kĩ năng 2 câu: dùng khoa học vào việc thật hằng ngày.', en: 'Two questions per skill: using science in everyday life.' };

  KL.vatly6UngDung2Drills = [
    {
      id: "vatly6-ud-thuc-hanh", title: {"vi":"Vật lí 6 · Phòng thực hành và kính trong đời thực","en":"Physics 6 · Lab safety and lenses in real life"}, goal: GOAL,
      levels: [
        lv("p6-is-science", "Khoa học tự nhiên và vật sống", "Natural science and living things"),
        lv("p6-is-safety", "An toàn trong phòng thực hành", "Safety in the lab"),
        lv("p6-mm-magnifier", "Dùng kính lúp", "Using a magnifier"),
        lv("p6-mm-microscope", "Dùng kính hiển vi", "Using a microscope")
      ],
      questions: [
        q("p6-is-science-tt1", "p6-intro-safety", 1,
          {"vi":"Vy xếp bốn thứ trong vườn trường như bảng. Dòng nào xếp sai?","en":"Vy sorts four things in the school garden as shown. Which row is wrong?"},
          {"vi":"Đám rêu","en":"Moss patch"},
          [{"vi":"Con giun","en":"Earthworm","loi":{"vi":"Giun ăn, lớn lên và đẻ ra giun con. Con xét từng dòng theo các dấu hiệu ấy.","en":"Earthworms eat, grow and have young. Check each row for these signs."}},
            {"vi":"Vòi phun nước","en":"Sprinkler","loi":{"vi":"Vòi phun chuyển động được nhưng có lớn lên hay sinh sản không? Con xét từng dòng theo các dấu hiệu ấy.","en":"A sprinkler can move, but does it grow or reproduce? Check each row for these signs."}},
            {"vi":"Hòn sỏi","en":"Pebble","loi":{"vi":"Hòn sỏi không lấy thức ăn, không sinh sản. Con xét từng dòng theo các dấu hiệu ấy.","en":"A pebble takes in no food and does not reproduce. Check each row for these signs."}}],
          {"vi":"Rêu nằm yên nhưng vẫn lấy nước, lớn lên và sinh sản, nên rêu là vật sống.","en":"Moss stays still, yet it takes in water, grows and reproduces, so it is a living thing."},
          {"loai":"bang","cot":[{"vi":"Thứ","en":"Thing"},{"vi":"Vy xếp vào","en":"Vy’s group"}],"hang":[[{"vi":"Con giun","en":"Earthworm"},{"vi":"Sống","en":"Living"}],[{"vi":"Vòi phun nước","en":"Sprinkler"},{"vi":"Không sống","en":"Non-living"}],[{"vi":"Đám rêu","en":"Moss patch"},{"vi":"Không sống","en":"Non-living"}],[{"vi":"Hòn sỏi","en":"Pebble"},{"vi":"Không sống","en":"Non-living"}]],"alt":{"vi":"Bảng hai cột: con giun, sống; vòi phun nước, không sống; đám rêu, không sống; hòn sỏi, không sống.","en":"Two-column table: earthworm, living; sprinkler, non-living; moss patch, non-living; pebble, non-living."}}),
        q("p6-is-science-tt2", "p6-intro-safety", 3,
          {"vi":"Bốn nhóm học sinh khảo sát ao cá trong vườn trường theo bảng bên dưới. Việc làm của nhóm nào thuộc lĩnh vực Vật lí học?","en":"Four student groups study the school garden fish pond as shown in the table. Which group's task belongs to physics?"},
          {"vi":"Nhóm A vì đo nhiệt độ thuộc hiện tượng vật lí","en":"Group A since temperature is a physical quantity"},
          [{"vi":"Nhóm B vì theo dõi sự sinh trưởng của cá con","en":"Group B since it tracks young fish growing up","loi":{"vi":"Tìm hiểu về cá và sự sinh sản, phát triển của sinh vật thuộc lĩnh vực Sinh học.","en":"Studying fish and how living organisms grow belongs to biology, not physics."}},
            {"vi":"Nhóm C vì kiểm tra tính chất hoá học của nước","en":"Group C since it checks water's chemical traits","loi":{"vi":"Xác định độ chua hay thành phần chất hoà tan trong nước thuộc lĩnh vực Hoá học.","en":"Testing acidity and dissolved substances in water belongs to chemistry."}},
            {"vi":"Nhóm D vì quan sát các lớp bùn đất đáy ao","en":"Group D since it inspects mud layers at the bottom","loi":{"vi":"Nghiên cứu đất đá, bùn cát và cấu tạo bề mặt đất thuộc lĩnh vực Khoa học Trái Đất.","en":"Studying soil, rocks, and mud layers belongs to Earth science."}}],
          {"vi":"Đo nhiệt độ liên quan đến hiện tượng nhiệt nên thuộc Vật lí học; cá thuộc Sinh học, độ chua thuộc Hoá học, lớp bùn thuộc Khoa học Trái Đất.","en":"Measuring temperature deals with thermal phenomena in physics; fish are biology, acidity is chemistry, and mud layers are Earth science."},
          {"loai":"bang","cot":[{"vi":"Nhóm","en":"Group"},{"vi":"Việc khảo sát","en":"Survey task"}],"hang":[[{"vi":"Nhóm A","en":"Group A"},{"vi":"Đo nhiệt độ","en":"Measure temp"}],[{"vi":"Nhóm B","en":"Group B"},{"vi":"Đếm số cá con","en":"Count fry"}],[{"vi":"Nhóm C","en":"Group C"},{"vi":"Thử độ chua","en":"Test acidity"}],[{"vi":"Nhóm D","en":"Group D"},{"vi":"Xem lớp bùn","en":"Study mud"}]],"alt":{"vi":"Bảng bốn nhóm khảo sát ao cá: nhóm A đo nhiệt độ, nhóm B đếm số cá con, nhóm C thử độ chua, nhóm D xem lớp bùn.","en":"Table of four pond survey groups: Group A measures temp, Group B counts fry, Group C tests acidity, Group D studies mud."}}),
        q("p6-is-safety-tt1", "p6-intro-safety", 0,
          {"vi":"Trong giờ thực hành, vài giọt hoá chất bắn lên mu bàn tay Trang. Trang xử lí theo dãy việc bên dưới. Trang đã làm sai ở đâu?","en":"During lab work, a few drops of chemical splash onto Trang's hand. She follows the steps below. Where did Trang go wrong?"},
          {"vi":"Dùng khăn giấy lau khô thay vì xả nước ngay lập tức","en":"Wiping with paper instead of rinsing immediately"},
          [{"vi":"Gọi báo thầy cô ngay khi hoá chất vừa bắn lên tay","en":"Calling the teacher right when the splash happened","loi":{"vi":"Báo thầy cô ngay lập tức là việc đầu tiên rất cần thiết để thầy cô hỗ trợ kịp thời.","en":"Alerting the teacher immediately is essential so an adult can help right away."}},
            {"vi":"Xả tay dưới vòi nước sạch chảy liên tục nhiều phút","en":"Rinsing the hand under running clean water long","loi":{"vi":"Xả nước sạch liên tục dưới vòi chảy là cách đúng để pha loãng và rửa trôi hoá chất khỏi da.","en":"Rinsing continuously under running water properly dilutes and washes chemicals off the skin."}},
            {"vi":"Chờ thầy cô kiểm tra vết dính sau khi đã rửa sạch","en":"Waiting for the teacher to inspect after rinsing","loi":{"vi":"Để thầy cô kiểm tra giúp bảo đảm da an toàn và xử lí y tế nếu cần.","en":"Having the teacher inspect ensures the skin is safe and gets care if needed."}}],
          {"vi":"Lau bằng khăn giấy khô không làm trôi hết hoá chất mà còn dễ chà rộng ra da gây bỏng nặng hơn; cần gọi thầy cô và xả ngay dưới vòi nước chảy.","en":"Wiping with dry paper spreads chemicals across the skin and worsens burns; call the teacher and rinse under running water immediately."},
          {"loai":"day","o":[{"vi":"Gọi báo thầy cô ngay","en":"Call the teacher right away"},{"vi":"Lấy khăn giấy lau khô","en":"Wipe dry with paper towel"},{"vi":"Xả vòi nước nhiều phút","en":"Rinse under tap for minutes"},{"vi":"Chờ thầy cô kiểm tra","en":"Wait for teacher to check"}],"alt":{"vi":"Dãy bốn việc khi hoá chất dính tay: gọi báo thầy cô ngay, lấy khăn giấy lau khô, xả vòi nước nhiều phút, chờ thầy cô kiểm tra.","en":"Four steps after chemical splash: call teacher, wipe dry with paper towel, rinse under tap for minutes, wait for teacher."}}),
        q("p6-is-safety-tt2", "p6-intro-safety", 2,
          {"vi":"Trước giờ thực hành có dùng đèn cồn, trên bàn có xấp khăn giấy đặt sát lọ cồn và một bạn để tóc xoã dài. Nhóm cần làm gì trước khi bắt đầu?","en":"Before a lab using an alcohol lamp, paper towels sit next to the alcohol bottle and a student has loose hair. What should the group do first?"},
          {"vi":"Buộc gọn tóc, dời giấy xa cồn và chờ thầy cô châm lửa","en":"Tie hair back, move paper away, wait for teacher"},
          [{"vi":"Châm đèn cồn trước rồi mới dọn khăn giấy sang góc khác","en":"Light the lamp first and move paper towels later","loi":{"vi":"Học sinh không tự châm đèn cồn, và châm lửa khi giấy ở sát lọ cồn rất dễ bùng cháy nguy hiểm.","en":"Students must not light alcohol lamps, and lighting fire near paper and alcohol risks a dangerous flare-up."}},
            {"vi":"Giữ nguyên khăn giấy trên bàn để lau ngay nếu đổ cồn","en":"Keep paper towels nearby in case alcohol spills","loi":{"vi":"Khăn giấy thấm cồn cực kì dễ bắt lửa; nếu đổ hoá chất phải đứng ra xa và báo thầy cô.","en":"Paper soaked in alcohol catches fire easily; if anything spills, step back and tell the teacher."}},
            {"vi":"Chỉ cần đeo kính bảo hộ, còn tóc dài vẫn để xoã thoải mái","en":"Just wear goggles while leaving long hair loose","loi":{"vi":"Tóc xoã dài rất dễ chạm vào ngọn lửa đèn cồn hoặc nhúng vào hoá chất gây bỏng nguy hiểm.","en":"Loose long hair can easily catch fire on the alcohol lamp or dip into chemicals."}}],
          {"vi":"Để giữ an toàn cháy nổ trong phòng thực hành, cần buộc gọn tóc, dời vật dễ cháy ra xa lọ cồn và chỉ để thầy cô châm đèn cồn.","en":"For lab fire safety, tie back long hair, keep flammable paper away from alcohol, and let only the teacher light the lamp."}),
        q("p6-mm-magnifier-tt1", "p6-magnifier-microscope", 2,
          {"vi":"Một con tem bưu chính giá 4 000 đồng có dòng chữ nhỏ cao 1,5 mm. Giả sử dùng kính lúp có độ phóng to 6 lần để đọc, dòng chữ trông cao khoảng bao nhiêu?","en":"A 4 000 VND postage stamp has tiny print 1.5 mm tall. Suppose you use a 6x magnifying glass to read it. About how tall does the print look?"},
          {"vi":"9 mm","en":"9 mm"},
          [{"vi":"7,5 mm","en":"7.5 mm","loi":{"vi":"Độ phóng to 6 lần nghĩa là kích thước nhìn thấy gấp 6 lần kích thước thật, không phải tăng thêm 6 mm.","en":"6x magnification means the apparent size is 6 times larger, not 6 mm taller."}},
            {"vi":"0,25 mm","en":"0.25 mm","loi":{"vi":"Số này nhỏ hơn cả dòng chữ thật. Con nghĩ xem nhìn qua kính lúp thì chữ to lên hay nhỏ đi.","en":"This is smaller than the real print. Does a magnifier make letters look bigger or smaller?"}},
            {"vi":"24 mm","en":"24 mm","loi":{"vi":"Giá tiền 4 000 đồng trên con tem là thông tin thừa, không dùng để tính chiều cao ảnh qua kính lúp.","en":"The stamp's 4 000 VND price is extra data and does not affect the magnified height."}}],
          {"vi":"Giá 4 000 đồng là dữ kiện thừa. Qua kính lúp phóng to 6 lần, dòng chữ cao 1,5 mm trông cao khoảng 1,5 · 6 = 9 mm.","en":"The 4 000 VND price is extra data. Through a 6x magnifier, 1.5 mm print looks about 1.5 · 6 = 9 mm tall."}),
        q("p6-mm-magnifier-tt2", "p6-magnifier-microscope", 0,
          {"vi":"Chữ ghi trên khung kính lúp đã mòn hết. Mai đặt kính lên giấy kẻ ô 2 mm, nhìn qua kính thấy mỗi ô rộng khoảng 10 mm (giả sử). Kính phóng to mấy lần?","en":"The marking on a magnifier has worn off. Mai looks through it at paper with 2 mm squares, and each square looks about 10 mm wide (assumed). How many times does it magnify?"},
          {"vi":"5 lần","en":"5 times"},
          [{"vi":"8 lần","en":"8 times","loi":{"vi":"Số này là phần rộng thêm, tính bằng milimét. Con xếp các ô 2 mm cho đủ 10 mm rồi đếm xem mấy ô.","en":"This is the extra width in millimeters. Line up 2 mm squares to reach 10 mm and count them."}},
            {"vi":"12 lần","en":"12 times","loi":{"vi":"Số này cộng cỡ thật với cỡ nhìn thấy. Con thử lại: ô 2 mm to lên 12 lần thì rộng bao nhiêu?","en":"This adds the real size and the size seen. Check: how wide is a 2 mm square made 12 times bigger?"}},
            {"vi":"20 lần","en":"20 times","loi":{"vi":"Con thử lại: ô 2 mm to lên 20 lần thì rộng bao nhiêu? So với 10 mm nhé.","en":"Check: how wide is a 2 mm square made 20 times bigger? Compare with 10 mm."}}],
          {"vi":"Ô 2 mm trông rộng 10 mm, tức là gấp 10 : 2 = 5 lần. Kính này phóng to khoảng 5 lần.","en":"A 2 mm square looks 10 mm wide, which is 10 : 2 = 5 times. This lens magnifies about 5 times."}),
        q("p6-mm-microscope-tt1", "p6-magnifier-microscope", 3,
          {"vi":"Bảng ghi số phóng to trên thị kính và vật kính của bốn kính hiển vi trong phòng thực hành. Kính nào cho độ phóng to mẫu lớn nhất?","en":"The table lists the eyepiece and objective markings on four lab microscopes. Which microscope magnifies a specimen the most?"},
          {"vi":"Kính C với độ phóng to 300 lần","en":"Scope C with 300x total magnification"},
          [{"vi":"Kính B với độ phóng to 45 lần","en":"Scope B with 45x total magnification","loi":{"vi":"Độ phóng to của kính hiển vi không tìm bằng cách cộng số ghi trên thị kính và vật kính; hãy xem lại quy tắc tính.","en":"Total magnification is not the sum of eyepiece and objective numbers; review how both lenses combine."}},
            {"vi":"Kính B vì có số vật kính 40x lớn nhất","en":"Scope B since its 40x objective is largest","loi":{"vi":"Chỉ nhìn riêng vật kính chưa đủ, vì ảnh còn được phóng to tiếp qua thị kính nữa.","en":"Looking at the objective alone is not enough because the eyepiece magnifies the image further."}},
            {"vi":"Kính A với độ phóng to 200 lần","en":"Scope A with 200x total magnification","loi":{"vi":"Hãy tính độ phóng to của cả bốn kính trong bảng để so sánh xem kính nào cho kết quả lớn nhất.","en":"Check the total magnification of all four microscopes in the table to see which is highest."}}],
          {"vi":"Độ phóng to bằng số thị kính nhân số vật kính: A là 200 lần, B là 200 lần, C là 15 · 20 = 300 lần, D là 100 lần. Kính C lớn nhất.","en":"Total magnification is eyepiece times objective: A is 200x, B is 200x, C is 15 · 20 = 300x, D is 100x. Scope C is highest."},
          {"loai":"bang","cot":[{"vi":"Kính","en":"Scope"},{"vi":"Thị kính","en":"Eyepiece"},{"vi":"Vật kính","en":"Objective"}],"hang":[[{"vi":"Kính A","en":"Scope A"},"10x","20x"],[{"vi":"Kính B","en":"Scope B"},"5x","40x"],[{"vi":"Kính C","en":"Scope C"},"15x","20x"],[{"vi":"Kính D","en":"Scope D"},"10x","10x"]],"alt":{"vi":"Bảng độ phóng to của bốn kính hiển vi: Kính A 10x và 20x, Kính B 5x và 40x, Kính C 15x và 20x, Kính D 10x và 10x.","en":"Table of four microscopes: Scope A 10x and 20x, Scope B 5x and 40x, Scope C 15x and 20x, Scope D 10x and 10x."}}),
        q("p6-mm-microscope-tt2", "p6-magnifier-microscope", 1,
          {"vi":"Hà soi tiêu bản vảy hành theo dãy việc bên dưới khiến vật kính suýt chạm vỡ lam kính. Hà đã làm sai ở đâu?","en":"Ha viewed an onion skin slide using the steps below and nearly crushed the slide with the lens. Where did Ha go wrong?"},
          {"vi":"Vừa nhìn thị kính vừa vặn ốc to hạ vật kính xuống","en":"Looking into the eyepiece while lowering the coarse knob"},
          [{"vi":"Dùng hai thanh kẹp cố định tiêu bản trên bàn kính","en":"Using the two stage clips to hold the slide still","loi":{"vi":"Kẹp giữ tiêu bản nằm yên ngay vùng sáng trên bàn kính là thao tác đúng và cần thiết.","en":"Clipping the slide onto the lit stage area keeps the specimen steady and is correct."}},
            {"vi":"Bắt đầu tìm mẫu bằng vật kính nhỏ nhất 4x","en":"Starting to locate the specimen with the 4x lens","loi":{"vi":"Luôn chọn vật kính có độ phóng to nhỏ nhất trước để dễ tìm mẫu và an toàn cho kính.","en":"Starting with the lowest-power objective makes finding the specimen easier and safer."}},
            {"vi":"Vặn ốc nhỏ từ từ ở cuối cùng để làm ảnh rõ nét","en":"Turning the fine knob slowly at the end for clarity","loi":{"vi":"Ốc nhỏ chỉ dịch chuyển rất ít nên dùng để chỉnh ảnh nét là hoàn toàn đúng.","en":"The fine knob moves tiny distances and is meant for sharpening the final focus."}}],
          {"vi":"Khi mắt đang nhìn vào thị kính, chỉ vặn ốc to để nâng vật kính lên; nếu cần hạ vật kính phải nhìn từ bên cạnh để tránh làm vỡ tiêu bản.","en":"While looking through the eyepiece, only raise the objective with the coarse knob; look from the side when lowering to avoid cracking the slide."},
          {"loai":"day","o":[{"vi":"Kẹp tiêu bản lên bàn kính","en":"Clip slide onto stage"},{"vi":"Chọn vật kính 4x trước","en":"Start with 4x objective"},{"vi":"Nhìn thị kính vặn ốc to xuống","en":"Look in eyepiece, lower coarse"},{"vi":"Chỉnh ốc nhỏ cho ảnh nét","en":"Use fine knob to focus"}],"alt":{"vi":"Dãy bốn bước soi tiêu bản: kẹp tiêu bản lên bàn kính, chọn vật kính 4x trước, nhìn thị kính vặn ốc to xuống, chỉnh ốc nhỏ cho ảnh nét.","en":"Four microscope steps: clip slide onto stage, start with 4x objective, look in eyepiece while lowering coarse knob, use fine knob."}})
      ]
    },
    {
      id: "vatly6-ud-bau-troi", title: {"vi":"Vật lí 6 · Bầu trời trong đời thực","en":"Physics 6 · The sky in real life"}, goal: GOAL,
      levels: [
        lv("p6-ss-sun", "Mặt Trời mọc và lặn", "Sunrise and sunset"),
        lv("p6-ss-system", "Hệ Mặt Trời", "The Solar System"),
        lv("p6-mn-light", "Ánh sáng của Mặt Trăng", "The light of the Moon"),
        lv("p6-mn-phases", "Các pha của Mặt Trăng", "Phases of the Moon"),
        lv("p6-mn-apply", "Mặt Trăng trong đời sống", "The Moon in daily life"),
        lv("p6-em-ratio", "Tỉ số kích thước và khoảng cách", "Size and distance ratios"),
        lv("p6-em-model", "Kiểm tra mô hình", "Checking a model"),
        lv("p6-sn-find", "Tìm sao Bắc Cực và hướng bắc", "Finding Polaris and north"),
        lv("p6-sn-height", "Đo độ cao của sao", "Measuring how high a star is")
      ],
      questions: [
        q("p6-ss-sun-tt1", "p6-sun-solar-system", 1,
          {"vi":"Một bức tường cao chạy theo hướng bắc – nam. Con muốn chiếc xe đạp nằm trong bóng râm của tường từ 2 giờ tới 4 giờ chiều. Nên dựng xe ở phía nào của tường?","en":"A tall wall runs north–south. You want your bike in the wall’s shade from 2 to 4 p.m. On which side of the wall should you park it?"},
          {"vi":"Phía đông của tường","en":"East side of the wall"},
          [{"vi":"Phía tây của tường","en":"West side of the wall","loi":{"vi":"Con nghĩ xem buổi chiều Mặt Trời ở phía nào, và phía ấy của tường được nắng hay được che.","en":"Where is the Sun in the afternoon? Is that side of the wall sunny or shaded?"}},
            {"vi":"Đầu phía nam của tường","en":"South end of the wall","loi":{"vi":"Đầu tường hẹp nên che được rất ít. Con nghĩ xem buổi chiều nắng chiếu tới từ phía nào.","en":"The end of the wall is narrow and gives little shade. Where does afternoon sunlight come from?"}},
            {"vi":"Phía nào cũng râm như nhau","en":"Both sides are equally shaded","loi":{"vi":"Nắng chiều chiếu xiên từ một phía. Con vẽ bức tường và tia nắng rồi xem bên nào được che.","en":"Afternoon sunlight slants in from one side. Draw the wall and the rays, then see which side is covered."}}],
          {"vi":"Buổi chiều ta thấy Mặt Trời ở phía tây. Nắng chiếu từ phía tây nên bóng của tường ngả sang phía đông.","en":"In the afternoon the Sun is in the west. Its light comes from the west, so the wall’s shadow falls to the east."}),
        q("p6-ss-sun-tt2", "p6-sun-solar-system", 3,
          {"vi":"Biểu đồ cột ghi chiều dài bóng cây phượng sân trường ở bốn giờ nắng trong ngày. Thời điểm nào Mặt Trời lên cao nhất trên bầu trời?","en":"The bar chart records a schoolyard tree's shadow length at four sunny hours. At which time is the Sun highest in the sky?"},
          {"vi":"Lúc 12 giờ vì bóng cây ngắn nhất trong ngày","en":"At 12 PM because the shadow is shortest then"},
          [{"vi":"Lúc 8 giờ vì bóng cây trên sân dài nhất","en":"At 8 AM because the shadow is longest then","loi":{"vi":"Bóng cây dài nhất xảy ra khi Mặt Trời ở thấp gần chân trời và ánh nắng chiếu xiên góc.","en":"The longest shadow happens when the Sun is low near the horizon and rays hit at a low angle."}},
            {"vi":"Lúc 15 giờ vì buổi chiều mặt đất nóng nhất","en":"At 3 PM because the ground feels warmest then","loi":{"vi":"Mặt đất nóng nhất không phải lúc Mặt Trời cao nhất. Con chiếu đèn pin vào cây bút từ thấp lên cao rồi xem bóng đổi thế nào.","en":"The ground is not hottest when the Sun is highest. Shine a torch on a pencil from low to high and watch the shadow."}},
            {"vi":"Lúc 10 giờ vì bóng cây giảm đúng một nửa","en":"At 10 AM because the shadow dropped by half","loi":{"vi":"Từ 8 giờ tới 10 giờ bóng ngắn đi vì Mặt Trời lên cao dần. Con xem sau 10 giờ bóng còn đổi thế nào.","en":"From 8 to 10 the shadow shrinks as the Sun climbs. See how it changes after 10."}}],
          {"vi":"Khi Mặt Trời càng lên cao, tia sáng chiếu càng gần thẳng đứng nên bóng vật càng ngắn. Lúc 12 giờ bóng ngắn nhất (1 m).","en":"The higher the Sun, the steeper its rays and the shorter the shadow. At 12 PM the shadow is shortest (1 m)."},
          {"loai":"cot","donVi":{"vi":"m","en":"m"},"vach":1,"cot":[{"so":6,"nhan":{"vi":"8 giờ","en":"8 AM"}},{"so":3,"nhan":{"vi":"10 giờ","en":"10 AM"}},{"so":1,"nhan":{"vi":"12 giờ","en":"12 PM"}},{"so":4,"nhan":{"vi":"15 giờ","en":"3 PM"}}],"alt":{"vi":"Biểu đồ cột chiều dài bóng cây: 8 giờ dài 6 m, 10 giờ dài 3 m, 12 giờ dài 1 m, 15 giờ dài 4 m.","en":"Bar chart of tree shadow length: 8 AM is 6 m, 10 AM is 3 m, 12 PM is 1 m, 3 PM is 4 m."}}),
        q("p6-ss-system-tt1", "p6-sun-solar-system", 0,
          {"vi":"Linh ghi “địa chỉ vũ trụ” của trường mình, từ nơi nhỏ tới nơi lớn như hình. Linh sai ở đâu?","en":"Linh writes her school’s “space address” from the smallest place to the largest, as shown. What did Linh get wrong?"},
          {"vi":"Hệ Mặt Trời nằm trong Ngân Hà nên phải ghi trước","en":"The Solar System is inside the Milky Way, so it comes first"},
          [{"vi":"Trái Đất lớn hơn Hệ Mặt Trời nên phải ghi cuối","en":"The Earth is larger than the Solar System, so it goes last","loi":{"vi":"Trái Đất chỉ là một hành tinh quay quanh Mặt Trời. Con vẽ ba vòng tròn lồng nhau rồi ghi tên từng vòng.","en":"The Earth is just one planet going around the Sun. Draw three nested circles and label them."}},
            {"vi":"Ngân Hà và Hệ Mặt Trời là một nên thừa một dòng","en":"They are the same thing, so one line is extra","loi":{"vi":"Hệ Mặt Trời chỉ có một ngôi sao. Con nhớ lại Ngân Hà có bao nhiêu ngôi sao.","en":"The Solar System has only one star. Recall how many stars the Milky Way has."}},
            {"vi":"Mặt Trăng ở giữa trường và Trái Đất nên bị ghi thiếu","en":"The Moon lies between the school and the Earth, so it is missing","loi":{"vi":"Mặt Trăng quay quanh Trái Đất, trường mình không nằm trên đó. Con vẽ các vòng tròn lồng nhau để kiểm tra.","en":"The Moon goes around the Earth, and the school is not on it. Draw nested circles to check."}}],
          {"vi":"Trái Đất ở trong Hệ Mặt Trời, Hệ Mặt Trời ở trong Ngân Hà. Thứ tự đúng là Trái Đất, Hệ Mặt Trời, Ngân Hà.","en":"The Earth is in the Solar System, and the Solar System is in the Milky Way. The right order is Earth, Solar System, Milky Way."},
          {"loai":"day","o":[{"vi":"Trường của Linh","en":"Linh’s school"},{"vi":"Trái Đất","en":"Earth"},{"vi":"Ngân Hà","en":"Milky Way"},{"vi":"Hệ Mặt Trời","en":"Solar System"}],"alt":{"vi":"Bốn ô nối nhau: trường của Linh, Trái Đất, Ngân Hà, Hệ Mặt Trời.","en":"Four linked boxes: Linh’s school, Earth, Milky Way, Solar System."}}),
        q("p6-ss-system-tt2", "p6-sun-solar-system", 2,
          {"vi":"Cùng người lớn ngắm trời đêm, Bình nói: \"Hệ Mặt Trời nằm ngay tâm Ngân Hà, và các hành tinh sáng lên vì chúng tự phát sáng.\" Bình hiểu sai ở đâu?","en":"Stargazing with adults, Binh says: 'The Solar System sits at the Milky Way's center, and planets shine by their own light.' Where is Binh wrong?"},
          {"vi":"Hệ Mặt Trời ở xa tâm Ngân Hà, hành tinh không tự sáng","en":"The Solar System is off-center and planets reflect sunlight"},
          [{"vi":"Ngân Hà chỉ có duy nhất tám hành tinh chứ không có ngôi sao","en":"The Milky Way holds only eight planets and no stars","loi":{"vi":"Ngân Hà là một đĩa khổng lồ chứa hàng trăm tỉ ngôi sao, trong đó Mặt Trời chỉ là một ngôi sao.","en":"The Milky Way is a vast disk containing hundreds of billions of stars, with the Sun as just one."}},
            {"vi":"Mặt Trời cũng là một hành tinh nên không tự phát sáng","en":"The Sun is also a planet so it does not emit light","loi":{"vi":"Mặt Trời là một ngôi sao tự phát sáng; chỉ có các hành tinh và vệ tinh mới sáng nhờ phản chiếu ánh sáng Mặt Trời.","en":"The Sun is a self-luminous star; only planets and moons shine by reflecting its light."}},
            {"vi":"Không thể nhìn thấy dải Ngân Hà bằng mắt thường từ Trái Đất","en":"The Milky Way band cannot be seen with bare eyes","loi":{"vi":"Vào đêm trời quang và tối, ta vẫn thấy Ngân Hà như một dải sáng mờ vì Trái Đất nằm bên trong chiếc đĩa đó.","en":"On dark clear nights, we can see the Milky Way as a faint band because Earth lies inside its disk."}}],
          {"vi":"Hệ Mặt Trời nằm khá xa tâm của đĩa Ngân Hà, còn các hành tinh không tự phát sáng mà chỉ sáng nhờ ánh sáng Mặt Trời chiếu vào.","en":"The Solar System lies far from the Milky Way's center, and planets do not make light—they reflect sunlight."}),
        q("p6-mn-light-tt1", "p6-moon", 2,
          {"vi":"Tối mùng 5 âm lịch, Mặt Trăng hiện ra hình lưỡi liềm mảnh. Vì sao trong đêm đó phần lớn mặt Trăng quay về phía ta lại tối?","en":"On the 5th night of the lunar month, the Moon looks like a thin crescent. Why is most of the side facing us dark?"},
          {"vi":"Phần lớn nửa hướng về Trái Đất lúc đó không được nắng chiếu","en":"Most of the Earth-facing side is turned away from sunlight"},
          [{"vi":"Bóng của Trái Đất che khuất gần hết mặt Trăng vào đầu tháng","en":"Earth's shadow covers almost all of the Moon early on","loi":{"vi":"Bóng Trái Đất chỉ che Mặt Trăng khi xảy ra nguyệt thực vào một số đêm Trăng tròn, không gây ra pha khuyết.","en":"Earth's shadow only falls on the Moon during a lunar eclipse at full moon, not normal crescent phases."}},
            {"vi":"Ánh sáng tự phát ra từ Mặt Trăng lúc đầu tháng còn rất yếu","en":"Light generated by the Moon is still weak early in the month","loi":{"vi":"Mặt Trăng không tự phát sáng mà luôn chỉ phản chiếu ánh sáng từ Mặt Trời.","en":"The Moon does not make its own light; it only reflects sunlight."}},
            {"vi":"Mây đêm trên bầu trời luôn che đúng phần tối của Mặt Trăng","en":"Night clouds always block the exact dark part of the Moon","loi":{"vi":"Hình lưỡi liềm xuất hiện đều đặn mỗi đầu tháng ngay cả khi bầu trời quang đãng không một gợn mây.","en":"The crescent appears regularly every early month even on completely cloudless nights."}}],
          {"vi":"Mặt Trăng luôn có một nửa được Mặt Trời chiếu sáng. Vào mùng 5, phần lớn nửa sáng ấy quay đi, nên nửa hướng về Trái Đất chủ yếu là phần tối.","en":"One half of the Moon is always sunlit. On day 5, most of that lit half faces away, leaving most of our view dark."}),
        q("p6-mn-light-tt2", "p6-moon", 0,
          {"vi":"An vẽ Mặt Trăng trên quỹ đạo quanh Trái Đất nhưng quên đánh dấu hướng ánh sáng Mặt Trời. An đã tô đúng nửa sáng của Mặt Trăng được chưa?","en":"An draws the Moon orbiting Earth on paper but forgets to mark the sunlight direction. Can An shade the Moon's lit half yet?"},
          {"vi":"Chưa được vì thiếu hướng ánh sáng Mặt Trời chiếu tới","en":"Not yet because the sunlight direction is missing"},
          [{"vi":"Tô được ngay nửa quay về phía Trái Đất làm phần sáng","en":"Yes, always shade the half facing Earth as the lit side","loi":{"vi":"Nửa hướng về Trái Đất không phải lúc nào cũng sáng; nửa sáng luôn là nửa hướng về phía Mặt Trời.","en":"The side facing Earth is not always lit; the lit half is always the side facing the Sun."}},
            {"vi":"Tô được ngay nửa bên phải của Mặt Trăng trên trang giấy","en":"Yes, always shade the right half on the paper as lit","loi":{"vi":"Phía sáng trên hình phụ thuộc Mặt Trời nằm bên nào của trang giấy, không cố định là bên phải.","en":"Which side is lit depends on where the Sun sits on the page, not always the right."}},
            {"vi":"Chưa được vì thiếu khoảng cách tính bằng ki-lô-mét","en":"Not yet because the distance in kilometres is missing","loi":{"vi":"Để xác định nửa nào được chiếu sáng chỉ cần biết hướng tia nắng từ Mặt Trời chiếu tới.","en":"Knowing which half is sunlit only requires the direction of incoming sunlight, not exact kilometres."}}],
          {"vi":"Nửa hướng về Mặt Trời của Mặt Trăng luôn sáng. Vì hình thiếu hướng ánh sáng Mặt Trời nên chưa thể xác định nửa sáng để tô.","en":"The Moon's Sun-facing half is always lit. Without the sunlight direction, we cannot determine which half to shade."}),
        q("p6-mn-phases-tt1", "p6-moon", 3,
          {"vi":"Nhìn về hướng nam từ Việt Nam, Minh xếp thứ tự bốn pha Mặt Trăng trong một tháng âm lịch như dãy bên dưới. Minh đã xếp sai ở đâu?","en":"Looking south from Vietnam, Minh arranged four Moon phases in a lunar month as shown below. Where did Minh go wrong?"},
          {"vi":"Đổi chỗ pha bán nguyệt đầu tháng với bán nguyệt cuối tháng","en":"Swapped the first-quarter and last-quarter half Moons"},
          [{"vi":"Đặt pha Không Trăng ở đầu tháng âm lịch trước các pha kia","en":"Placing New Moon at the start of the lunar month","loi":{"vi":"Tháng âm lịch bắt đầu từ ngày mùng 1 ứng với pha Không Trăng, nên vị trí mở đầu này đúng.","en":"A lunar month starts around day 1 with the New Moon, so beginning there is right."}},
            {"vi":"Đặt pha Trăng tròn nằm giữa hai pha bán nguyệt trong tháng","en":"Putting Full Moon halfway between the two half Moons","loi":{"vi":"Trăng tròn xuất hiện vào khoảng giữa tháng (rằm), đúng giữa pha bán nguyệt đầu tháng và cuối tháng.","en":"Full Moon occurs mid-month, right between the first-quarter and last-quarter half Moons."}},
            {"vi":"Chỉ chọn bốn pha chính thay vì liệt kê đủ cả tám pha","en":"Listing only four main phases instead of all eight","loi":{"vi":"Bốn pha chính cách nhau khoảng một tuần nên kể vậy là đủ. Con nhớ lại đầu tháng, Trăng sáng dần từ bên nào.","en":"Four main phases about a week apart are enough. Early in the month, from which side does the Moon light up?"}}],
          {"vi":"Nhìn về hướng nam từ Việt Nam, nửa đầu tháng Trăng sáng bên phải và tròn dần; sau Trăng tròn mới khuyết dần với phần sáng bên trái.","en":"Looking south from Vietnam, the Moon is lit on the right while waxing before Full Moon, then lit on the left while waning."},
          {"loai":"day","o":[{"vi":"Không Trăng","en":"New Moon"},{"vi":"Bán nguyệt sáng trái","en":"Half lit on left"},{"vi":"Trăng tròn","en":"Full Moon"},{"vi":"Bán nguyệt sáng phải","en":"Half lit on right"}],"alt":{"vi":"Dãy bốn pha Trăng Minh xếp: Không Trăng, bán nguyệt sáng trái, Trăng tròn, bán nguyệt sáng phải.","en":"Minh's sequence of four Moon phases: New Moon, half lit on left, Full Moon, half lit on right."}}),
        q("p6-mn-phases-tt2", "p6-moon", 1,
          {"vi":"Bảng ghi lịch ngắm Mặt Trăng trong tháng 4 theo Tuần Trăng 29,5 ngày. Pha Không Trăng trong bảng rơi vào khoảng ngày nào của tháng 4?","en":"The table tracks Moon phases in April using a 29.5-day lunar cycle. Around which April date does the New Moon occur?"},
          {"vi":"Khoảng ngày 18","en":"Around April 18"},
          [{"vi":"Khoảng ngày 13","en":"Around April 13","loi":{"vi":"Mỗi phần tư Tuần Trăng dài khoảng một tuần, nên từ bán nguyệt tới Không Trăng cần thêm khoảng 7 đến 8 ngày.","en":"Each quarter of the 29.5-day cycle takes about a week, so New Moon is about 7 to 8 days after Half Moon."}},
            {"vi":"Khoảng ngày 25","en":"Around April 25","loi":{"vi":"Khoảng cách từ Trăng tròn tới Không Trăng chỉ bằng nửa Tuần Trăng, chưa tới ba tuần.","en":"From Full Moon to New Moon is only half a lunar cycle, not three full weeks."}},
            {"vi":"Khoảng ngày 30","en":"Around April 30","loi":{"vi":"Sau gần trọn một Tuần Trăng 29,5 ngày thì Mặt Trăng quay lại pha Trăng tròn chứ không phải Không Trăng.","en":"After nearly a full 29.5-day cycle, the Moon returns to Full Moon rather than New Moon."}}],
          {"vi":"Từ Trăng tròn tới Không Trăng mất nửa Tuần Trăng, tức khoảng 15 ngày (29,5 : 2 ≈ 15). Vậy Không Trăng rơi vào khoảng 3 + 15 = 18 tháng 4.","en":"From Full Moon to New Moon is half a cycle, about 15 days (29.5 : 2 ≈ 15), giving 3 + 15 = April 18."},
          {"loai":"bang","cot":[{"vi":"Pha Trăng","en":"Moon phase"},{"vi":"Ngày tháng 4","en":"April date"}],"hang":[[{"vi":"Trăng tròn","en":"Full Moon"},{"vi":"Ngày 3","en":"April 3"}],[{"vi":"Bán nguyệt","en":"Half Moon"},{"vi":"Ngày 10","en":"April 10"}],[{"vi":"Không Trăng","en":"New Moon"},{"vi":"Ngày ?","en":"April ?"}]],"alt":{"vi":"Bảng pha Trăng tháng 4: Trăng tròn ngày 3, bán nguyệt ngày 10, Không Trăng ghi dấu hỏi.","en":"April Moon table: Full Moon on April 3, Half Moon on April 10, New Moon marked with a question mark."}}),
        q("p6-mn-apply-tt1", "p6-moon", 1,
          {"vi":"Đêm mùng 1 Tết Nguyên đán (ngày mùng 1 tháng Giêng âm lịch), trời quang đãng không mây. Khi cùng người lớn đi dạo tối, con có thấy Trăng tròn không?","en":"On the first night of Lunar New Year (day 1 of the lunar month), the sky is clear. Walking outside with adults, will you see a Full Moon?"},
          {"vi":"Không, vì mùng 1 là Không Trăng nên nửa sáng quay đi","en":"No, day 1 is New Moon so the lit half faces away"},
          [{"vi":"Có, vì đầu năm mới trời quang nên Trăng sáng tròn nhất","en":"Yes, a clear sky on New Year makes the Moon look full","loi":{"vi":"Trời quang chỉ giúp không bị mây che, còn hình dạng Trăng phụ thuộc vị trí trên quỹ đạo theo ngày âm lịch.","en":"Clear skies only remove clouds; the Moon's phase depends on its orbital position on the lunar calendar."}},
            {"vi":"Chỉ thấy bán nguyệt sáng bên phải treo cao trên đầu","en":"You will only see a right-lit half Moon high overhead","loi":{"vi":"Bán nguyệt sáng bên phải xuất hiện khoảng một tuần sau mùng 1, vào khoảng mùng 7 hoặc mùng 8 âm lịch.","en":"A right-lit half Moon appears about a week after day 1, around day 7 or 8."}},
            {"vi":"Có, nhưng chỉ thấy Trăng tròn vào khoảng nửa đêm","en":"Yes, but the Full Moon only appears around midnight","loi":{"vi":"Trăng tròn lên cao lúc nửa đêm vào khoảng ngày rằm (15 âm lịch), không phải ngày mùng 1.","en":"Full Moon rises high at midnight around day 15 of the lunar month, not day 1."}}],
          {"vi":"Âm lịch bám sát Tuần Trăng nên mùng 1 ứng với pha Không Trăng: Mặt Trăng ở giữa Trái Đất và Mặt Trời, nửa sáng quay đi nên ta không thấy.","en":"The lunar calendar follows the Moon's cycle, so day 1 is New Moon: the lit half faces the Sun, away from Earth."}),
        q("p6-mn-apply-tt2", "p6-moon", 3,
          {"vi":"Chiều rằm tháng Tám, trời quang. Mặt Trời vừa lặn ở phía tây. Con muốn ngắm Trăng tròn vừa mọc thì nên nhìn về phía nào?","en":"It is a clear evening on Mid-Autumn day and the Sun has just set in the west. Where should you look to see the Full Moon rising?"},
          {"vi":"Phía đông","en":"East"},
          [{"vi":"Phía tây","en":"West","loi":{"vi":"Phía ấy là nơi Mặt Trời vừa lặn. Con nhớ lại lúc Trăng tròn thì Trái Đất nằm ở đâu so với Mặt Trời và Mặt Trăng.","en":"That is where the Sun has just set. At Full Moon, where is the Earth compared with the Sun and the Moon?"}},
            {"vi":"Ngay trên đỉnh đầu","en":"Straight overhead","loi":{"vi":"Trăng rằm lên cao vào khoảng nửa đêm. Con nghĩ xem lúc vừa mọc thì nó ở gần chân trời nào.","en":"The Full Moon is high around midnight. When it has just risen, which horizon is it near?"}},
            {"vi":"Đêm đó không thấy Trăng","en":"No Moon that night","loi":{"vi":"Rằm là khoảng giữa tháng âm lịch. Con nhớ lại hình dạng của Trăng vào những ngày ấy.","en":"This is the middle of the lunar month. Recall what the Moon looks like around then."}}],
          {"vi":"Lúc Trăng tròn, Trái Đất nằm giữa Mặt Trời và Mặt Trăng. Mặt Trời vừa lặn ở phía tây nên Mặt Trăng mọc ở phía ngược lại, phía đông.","en":"At Full Moon the Earth is between the Sun and the Moon. The Sun has just set in the west, so the Moon rises on the opposite side, in the east."}),
        q("p6-em-ratio-tt1", "p6-earth-moon-scale", 0,
          {"vi":"Nhóm học sinh dùng quả bóng rổ đường kính 24 cm làm Trái Đất. Lấy Mặt Trăng rộng bằng 0,27 lần Trái Đất, nên chọn vật nào trong bảng làm Mặt Trăng?","en":"Students use a 24 cm basketball as Earth. Taking the Moon's diameter as 0.27 times Earth's, which object in the table best represents the Moon?"},
          {"vi":"Quả quýt rộng 6,5 cm","en":"Tangerine at 6.5 cm"},
          [{"vi":"Bóng nhựa rộng 12 cm","en":"Plastic ball at 12 cm","loi":{"vi":"Vật này rộng bằng một nửa quả bóng rổ, trong khi Mặt Trăng chỉ rộng khoảng hơn một phần tư Trái Đất.","en":"This ball is half the basketball's width, whereas the Moon is only about a quarter of Earth's width."}},
            {"vi":"Bi ve rộng 2 cm","en":"Marble at 2 cm","loi":{"vi":"Viên bi chỉ rộng bằng một phần mười hai quả bóng rổ, quá nhỏ so với tỉ số 0,27 lần.","en":"The marble is only one-twelfth of the basketball's width, much too small for the 0.27 ratio."}},
            {"vi":"Hạt tiêu rộng 0,5 cm","en":"Peppercorn at 0.5 cm","loi":{"vi":"Hạt tiêu quá nhỏ bé so với tỉ số khoảng một phần tư bề rộng của quả bóng 24 cm.","en":"A peppercorn is far too tiny compared to roughly one quarter of a 24 cm ball."}}],
          {"vi":"Mặt Trăng rộng khoảng 0,27 lần Trái Đất nên đường kính cần chọn là 24 · 0,27 = 6,48 cm, gần nhất với quả quýt 6,5 cm.","en":"The Moon is about 0.27 times Earth's width, so 24 · 0.27 = 6.48 cm, closest to the 6.5 cm tangerine."},
          {"loai":"bang","cot":[{"vi":"Vật mẫu","en":"Object"},{"vi":"Đường kính","en":"Diameter"}],"hang":[[{"vi":"Hạt tiêu","en":"Peppercorn"},{"vi":"0,5 cm","en":"0.5 cm"}],[{"vi":"Bi ve","en":"Marble"},"2 cm"],[{"vi":"Quả quýt","en":"Tangerine"},{"vi":"6,5 cm","en":"6.5 cm"}],[{"vi":"Bóng nhựa","en":"Plastic ball"},"12 cm"]],"alt":{"vi":"Bảng đường kính bốn vật mẫu: hạt tiêu 0,5 cm, bi ve 2 cm, quả quýt 6,5 cm, bóng nhựa 12 cm.","en":"Table of four object diameters: peppercorn 0.5 cm, marble 2 cm, tangerine 6.5 cm, plastic ball 12 cm."}}),
        q("p6-em-ratio-tt2", "p6-earth-moon-scale", 2,
          {"vi":"Lớp định bày mô hình Trái Đất – Mặt Trăng đúng tỉ lệ khoảng cách (gấp 30 lần bề rộng Trái Đất) dọc hành lang dài 15 m, nhưng chưa biết cỡ quả cầu Trái Đất. Có biết mô hình vừa hành lang không?","en":"The class plans a scale Earth–Moon distance model (30 times Earth's width) along a 15 m hallway, without knowing the Earth sphere's size yet. Can they tell if it fits?"},
          {"vi":"Chưa biết được vì thiếu đường kính quả cầu Trái Đất","en":"Not yet since Earth's model diameter is missing"},
          [{"vi":"Chắc chắn vừa vì hành lang 15 m rất dài và rộng","en":"It surely fits because a 15 m hallway is very long","loi":{"vi":"Nếu quả cầu Trái Đất quá to, khoảng cách gấp 30 lần đường kính của nó vẫn có thể vượt quá 15 m.","en":"If the Earth sphere is too large, 30 times its diameter can still exceed 15 m."}},
            {"vi":"Không vừa vì Mặt Trăng thật ở cách rất xa Trái Đất","en":"It will not fit because the real Moon is very far","loi":{"vi":"Chỉ cần chọn quả cầu Trái Đất đủ nhỏ thì mô hình đúng tỉ lệ vẫn đặt gọn trong hành lang 15 m.","en":"With a small enough Earth sphere, a true scale model can easily fit inside a 15 m hallway."}},
            {"vi":"Chưa biết được vì thiếu khối lượng hai quả cầu","en":"Not yet because both spheres' masses are missing","loi":{"vi":"Quả cầu nặng hay nhẹ thì chỗ đặt vẫn vậy. Con nghĩ xem “30 lần” là 30 lần của cái gì.","en":"Heavy or light, the spheres stand in the same place. “30 times” means 30 times what?"}}],
          {"vi":"Khoảng cách mô hình bằng 30 lần đường kính quả cầu Trái Đất. Vì đề chưa cho đường kính quả cầu Trái Đất nên chưa kiểm tra được có vừa 15 m không.","en":"Model distance equals 30 times the Earth sphere's diameter. Without knowing that diameter, we cannot tell if it fits in 15 m."}),
        q("p6-em-model-tt1", "p6-earth-moon-scale", 2,
          {"vi":"Trên áp phích lớp học, Tú vẽ Trái Đất rộng 8 cm, Mặt Trăng rộng 2,2 cm và đặt hai hình cách nhau 24 cm, rồi ghi chú \"Đúng tỉ lệ thật\". Tú sai ở đâu?","en":"On a class poster, Tu draws Earth 8 cm wide, the Moon 2.2 cm wide, and spaces them 24 cm apart, labeled 'True to scale.' Where is Tu wrong?"},
          {"vi":"Khoảng cách hai hình quá gần so với tỉ lệ 30 lần","en":"The two drawings are far closer than the 30x scale"},
          [{"vi":"Mặt Trăng vẽ rộng 2,2 cm là quá lớn so với Trái Đất","en":"Drawing the Moon 2.2 cm wide is far too large","loi":{"vi":"Với Trái Đất rộng 8 cm, cỡ Mặt Trăng theo tỉ lệ 0,27 lần là khoảng 2,16 cm, nên 2,2 cm đã gần đúng.","en":"For an 8 cm Earth, 0.27 times gives about 2.16 cm, so 2.2 cm is already close to scale."}},
            {"vi":"Trái Đất rộng 8 cm là quá nhỏ nên không thể vẽ tỉ lệ","en":"An 8 cm Earth is too small to draw to scale","loi":{"vi":"Ta có thể chọn bất kì kích thước nào cho Trái Đất, miễn là cỡ Mặt Trăng và khoảng cách cùng tuân theo đúng tỉ số.","en":"Any Earth size works as long as both the Moon's size and the spacing match the true ratios."}},
            {"vi":"Khoảng cách 24 cm lại quá xa so với tỉ lệ thực tế","en":"A 24 cm spacing is actually too far for true scale","loi":{"vi":"Trong thực tế khoảng cách gấp tới 30 lần bề rộng Trái Đất, lớn hơn rất nhiều so với 3 lần.","en":"The real spacing is 30 times Earth's width, much larger than just 3 times."}}],
          {"vi":"Cỡ Mặt Trăng gần đúng (8 · 0,27 = 2,16 cm ≈ 2,2 cm), nhưng khoảng cách đúng tỉ lệ phải là 8 · 30 = 240 cm (2,4 m), gấp mười lần số Tú vẽ.","en":"The Moon's size is close (8 · 0.27 ≈ 2.2 cm), but true distance needs 8 · 30 = 240 cm (2.4 m), ten times farther than drawn."}),
        q("p6-em-model-tt2", "p6-earth-moon-scale", 0,
          {"vi":"Một chiếc bàn cao 75 cm dùng để bày mô hình Trái Đất – Mặt Trăng đúng tỉ lệ. Nếu chọn quả cầu Trái Đất rộng 5 cm và khoảng cách gấp 30 lần bề rộng đó, hai quả cầu cách nhau bao nhiêu mét?","en":"A 75 cm high table holds a scale Earth–Moon model. Using a 5 cm Earth sphere and a distance 30 times its width, how many metres apart should the spheres be?"},
          {"vi":"1,5 m","en":"1.5 m"},
          [{"vi":"15 m","en":"15 m","loi":{"vi":"Hãy kiểm tra lại cách đổi từ xentimét sang mét vì mỗi mét gồm 100 xentimét, không phải 10 xentimét.","en":"Recheck the conversion from centimetres to metres since 1 metre equals 100 centimetres, not 10."}},
            {"vi":"0,75 m","en":"0.75 m","loi":{"vi":"Chiều cao 75 cm của chiếc bàn là dữ kiện thừa, không phải khoảng cách giữa Trái Đất và Mặt Trăng trong mô hình.","en":"The table's 75 cm height is extra data and does not set the model spacing."}},
            {"vi":"2,25 m","en":"2.25 m","loi":{"vi":"Không cộng thêm chiều cao của chiếc bàn vào khoảng cách mô hình; khoảng cách chỉ phụ thuộc đường kính quả cầu Trái Đất.","en":"Do not include the table's height in the model spacing; distance depends only on Earth's diameter."}}],
          {"vi":"Chiều cao bàn 75 cm là dữ kiện thừa. Khoảng cách mô hình là 5 · 30 = 150 cm = 1,5 m.","en":"The 75 cm table height is extra data. The model spacing is 5 · 30 = 150 cm = 1.5 m."}),
        q("p6-sn-find-tt1", "p6-star-north", 3,
          {"vi":"Đi cắm trại buổi tối cùng người lớn, Dũng tìm sao Bắc Cực theo dãy việc bên dưới nhưng mãi không tìm ra đúng hướng bắc. Dũng đã làm sai ở đâu?","en":"Camping at night with adults, Dung tried to find Polaris using the steps below but missed true north. Where did Dung go wrong?"},
          {"vi":"Kéo dài từ hai sao cán gáo thay vì mép ngoài thân gáo","en":"Extending from handle stars instead of outer bowl stars"},
          [{"vi":"Đi ra bãi đất thoáng cùng người lớn vào buổi tối","en":"Going to an open area with adults at night","loi":{"vi":"Ra chỗ thoáng xa đường xe chạy cùng người lớn giúp ngắm sao an toàn và không bị cây cối che khuất.","en":"Going to an open, safe place with adults keeps stargazing safe and unobstructed."}},
            {"vi":"Tìm bảy ngôi sao xếp hình cái gáo của chòm Gấu Lớn","en":"Finding the seven stars of the Big Dipper first","loi":{"vi":"Nhận ra hình cái gáo của chòm Gấu Lớn chính là mốc mở đầu chuẩn để lần ra sao Bắc Cực.","en":"Spotting the Big Dipper's shape is the standard starting landmark for locating Polaris."}},
            {"vi":"Quay thẳng mặt về phía ngôi sao Bắc Cực đã tìm thấy","en":"Facing directly toward Polaris once it is located","loi":{"vi":"Khi đã tìm đúng sao Bắc Cực, quay mặt về phía sao ấy chính là đang quay về hướng bắc.","en":"Once you find Polaris correctly, facing it aligns you directly toward north."}}],
          {"vi":"Hai sao chỉ đường nằm ở mép ngoài thân gáo (từ đáy gáo qua miệng gáo, kéo dài khoảng 5 lần), không phải ở phần cán gáo.","en":"The two pointer stars are on the outer edge of the Dipper's bowl (extended 5 times), not on its handle."},
          {"loai":"day","o":[{"vi":"Ra chỗ thoáng cùng người lớn","en":"Go to open spot with adults"},{"vi":"Tìm hình cái gáo Gấu Lớn","en":"Spot the Big Dipper shape"},{"vi":"Kéo dài từ hai sao cán gáo","en":"Extend from two handle stars"},{"vi":"Quay mặt về sao tìm được","en":"Face the star you found"}],"alt":{"vi":"Dãy bốn bước tìm sao Bắc Cực: ra chỗ thoáng cùng người lớn, tìm cái gáo Gấu Lớn, kéo dài từ hai sao cán gáo, quay mặt về sao tìm được.","en":"Four steps to find Polaris: go to open spot with adults, spot Big Dipper, extend from two handle stars, face the star."}}),
        q("p6-sn-find-tt2", "p6-star-north", 1,
          {"vi":"Buổi tối đi từ lều ra hồ cùng người lớn, Chi luôn thấy sao Bắc Cực ngay trước mặt. Lúc quay về theo đúng đường thẳng ấy, điều nào đúng?","en":"Walking from the tent to the lake with adults at night, Chi always sees the North Star straight ahead. On the way back along the same straight path, which is true?"},
          {"vi":"Sao ở sau lưng, Chi đi về hướng nam","en":"The star is behind her, she walks south"},
          [{"vi":"Sao vẫn ở trước mặt, Chi đi về hướng bắc","en":"The star is still ahead, she walks north","loi":{"vi":"Lúc ra hồ mới như vậy. Con đứng dậy, quay ngược lại rồi xem thứ trước mặt lúc nãy giờ ở đâu.","en":"That was the way to the lake. Stand up, turn around and see where the thing in front of you is now."}},
            {"vi":"Sao ở sau lưng, Chi đi về hướng bắc","en":"The star is behind her, she walks north","loi":{"vi":"Sao Bắc Cực luôn cho biết một hướng cố định. Con nhớ lại đó là hướng nào, rồi xem Chi đang đi về phía nó hay đi xa nó.","en":"The North Star marks one fixed direction. Recall which, then see if Chi is walking toward it or away from it."}},
            {"vi":"Sao ở bên phải, Chi đi về hướng tây","en":"The star is on her right, she walks west","loi":{"vi":"Như thế là Chi chỉ quay một góc vuông. Con thử đứng dậy đi tới rồi quay về đúng đường cũ.","en":"That would be only a quarter turn. Try walking forward, then coming back along the same line."}}],
          {"vi":"Lúc đi, sao Bắc Cực ở trước mặt nên Chi đi về hướng bắc. Lúc về, Chi quay ngược lại nên sao ở sau lưng và Chi đi về hướng nam.","en":"Going out, the North Star was ahead, so Chi walked north. Coming back she turned around, so the star is behind her and she walks south."}),
        q("p6-sn-height-tt1", "p6-star-north", 1,
          {"vi":"Biểu đồ cột ghi độ cao góc của sao Bắc Cực đo tại bốn địa điểm ở bắc bán cầu. Địa điểm nào nằm gần xích đạo nhất?","en":"The bar chart shows the altitude angle of Polaris measured at four northern-hemisphere sites. Which site is closest to the equator?"},
          {"vi":"Nơi A vì sao Bắc Cực thấp nhất, vĩ độ bắc nhỏ nhất","en":"Site A since Polaris is lowest at the smallest latitude"},
          [{"vi":"Nơi D vì sao Bắc Cực cao nhất trên bầu trời","en":"Site D since Polaris is highest in the sky","loi":{"vi":"Độ cao sao Bắc Cực càng lớn thì vĩ độ bắc càng lớn, nghĩa là địa điểm đó càng xa xích đạo.","en":"A higher Polaris angle means a larger northern latitude, which is farther from the equator."}},
            {"vi":"Nơi C vì độ cao góc đúng bằng hai nắm tay","en":"Site C since the angle equals two full fists","loi":{"vi":"Độ cao 20° vẫn lớn hơn một số địa điểm khác trong biểu đồ; nơi gần xích đạo nhất phải có vĩ độ nhỏ nhất.","en":"20° is still higher than other sites in the chart; the site closest to the equator has the smallest latitude."}},
            {"vi":"Cả bốn nơi cách xích đạo bằng nhau vì cùng thấy sao","en":"All four are equally close since all see Polaris","loi":{"vi":"Mọi nơi ở bắc bán cầu đều thấy sao Bắc Cực, nhưng độ cao góc của sao thay đổi đúng theo vĩ độ từng nơi.","en":"All northern sites see Polaris, but its altitude angle changes directly with each site's latitude."}}],
          {"vi":"Độ cao góc sao Bắc Cực xấp xỉ vĩ độ bắc nơi đứng; càng gần xích đạo vĩ độ càng nhỏ. Nơi A thấp nhất (10°) nên gần xích đạo nhất.","en":"Polaris's altitude roughly equals northern latitude; closer to the equator means lower latitude. Site A (10°) is closest."},
          {"loai":"cot","donVi":{"vi":"độ","en":"deg"},"vach":5,"cot":[{"so":10,"nhan":{"vi":"Nơi A","en":"Site A"}},{"so":15,"nhan":{"vi":"Nơi B","en":"Site B"}},{"so":20,"nhan":{"vi":"Nơi C","en":"Site C"}},{"so":35,"nhan":{"vi":"Nơi D","en":"Site D"}}],"alt":{"vi":"Biểu đồ cột độ cao góc sao Bắc Cực: Nơi A 10 độ, Nơi B 15 độ, Nơi C 20 độ, Nơi D 35 độ.","en":"Bar chart of Polaris altitude: Site A 10 deg, Site B 15 deg, Site C 20 deg, Site D 35 deg."}}),
        q("p6-sn-height-tt2", "p6-star-north", 3,
          {"vi":"Một bạn ở bắc bán cầu kể đã đo từ chân trời lên sao Bắc Cực được 3 nắm tay nhưng không nói rõ khi đo có duỗi thẳng cánh tay hay không. Có khẳng định được vĩ độ nơi đó khoảng 30° bắc không?","en":"A student in the northern hemisphere measured 3 fists from the horizon to Polaris without saying if their arm was fully extended. Can we confirm the latitude is about 30° N?"},
          {"vi":"Chưa chắc vì thiếu thông tin có duỗi thẳng tay hay không","en":"Not sure because arm extension is not mentioned"},
          [{"vi":"Khẳng định được ngay vì mỗi nắm tay luôn che đúng 10°","en":"Yes, because every fist always covers exactly 10°","loi":{"vi":"Quy ước một nắm tay khoảng 10° chỉ đúng khi cánh tay duỗi thẳng; nếu co tay gần mắt, mỗi nắm sẽ che góc lớn hơn 10°.","en":"One fist equals about 10° only with a straight arm; bending the arm closer to the eye makes each fist cover more than 10°."}},
            {"vi":"Chưa chắc vì thiếu giờ đo lúc đầu tối hay nửa đêm","en":"Not sure because the clock time of night is missing","loi":{"vi":"Sao Bắc Cực gần như đứng yên cả đêm nên giờ đo không quan trọng. Con thử đo một vật bằng nắm tay theo vài cách.","en":"The North Star hardly moves all night, so the time does not matter. Try measuring something with your fist in a few ways."}},
            {"vi":"Khẳng định được ngay vì 3 nắm tay luôn nhỏ hơn đỉnh đầu","en":"Yes, because 3 fists is always below the zenith","loi":{"vi":"Thấp hơn đỉnh đầu không bảo đảm mỗi nắm tay ứng với 10° nếu không biết cánh tay có được duỗi thẳng hay không.","en":"Being below overhead does not ensure each fist equals 10° unless we know the arm was fully extended."}}],
          {"vi":"Chỉ khi duỗi thẳng tay thì một nắm tay mới che khoảng 10°. Nếu bạn co tay, số đo 3 nắm tay sẽ lệch hẳn so với 30°, nên thiếu thông tin này chưa thể khẳng định.","en":"One fist covers about 10° only with a straight arm. Without knowing if the arm was extended, 3 fists may not equal 30°."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { vatly6: KL.vatly6UngDung2Drills };
})(typeof window === 'undefined' ? globalThis : window);
