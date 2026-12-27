/* Bộ luyện Tự nhiên và Xã hội 3 xét kết luận và chọn cách thử, phần 4: 16 kĩ năng, mỗi kĩ năng 2 câu (tt7: kết luận này có đứng vững không; tt8: chọn cách tìm hiểu đúng).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s3-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-sinh7-tnxh3-uoc-luong.test.js.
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
    'dong-ho': function (h) {
      var n = h.mat.length, R = 80, s = '', most = 1;
      h.mat.forEach(function (m, i) {
        var cx = n === 1 ? 200 : 103 + i * 194, cy = 96, k, at = function (r, t) { t *= Math.PI / 30; return [cx + r * Math.sin(t), cy - r * Math.cos(t)]; }, p, e;
        s += dot(cx, cy, R, '#ffffff', ' data-face="' + i + '"');
        for (k = 0; k < 60; k += 1) { p = at(R - 2, k); e = at(R - (k % 5 ? 6 : 11), k); s += ln(p[0], p[1], e[0], e[1], k % 5 ? LINE : INK, k % 5 ? 1 : 3); }
        for (k = 1; k <= 12; k++) { p = at(R - 24, k * 5); s += tx(p[0], p[1] + 7, String(k)); }
        p = at(28, (m.gio % 12) * 5 + m.phut / 12); s += ln(cx, cy, p[0], p[1], INK, 7, ' data-hand="hour"');
        p = at(44, m.phut); s += ln(cx, cy, p[0], p[1], BLUE, 4, ' data-hand="minute"') + '<circle cx="' + cx + '" cy="' + cy + '" r="5" fill="' + INK + '"/>';
        s += label(cx, 204, m.nhan, n === 1 ? 34 : 17); most = Math.max(most, rows(m.nhan, n === 1 ? 34 : 17));
      });
      return [198 + most * 23, s];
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

  KL.tnxh3UocLuong4Drills = [
    {
      id: "tnxh3-ul-truong-hoc", title: {"vi":"TNXH 3 · Xét kết luận, chọn cách thử: an toàn và truyền thống trường em","en":"Science 3 · Check a claim, choose a test: school safety and traditions"}, goal: GOAL,
      levels: [
        lv("s3-ss-safe", "An toàn ở trường", "Staying safe at school"),
        lv("s3-ss-clean", "Giữ vệ sinh ở trường", "Keeping school clean"),
        lv("s3-st-know", "Tìm hiểu truyền thống trường", "Learning about school traditions"),
        lv("s3-st-keep", "Giữ gìn truyền thống trường", "Keeping school traditions")
      ],
      questions: [
        q("s3-ss-safe-tt7", "s3-school-safety", 1,
          {"vi":"Sân trường vừa mưa xong còn ướt trơn. Thấy một bạn chạy ngang qua không ngã, Nam nói sân đã an toàn cho cả lớp đá bóng. Nam nói đúng hay sai?","en":"After rain, the schoolyard is still wet and slippery. Seeing one classmate run across without falling, Nam says the yard is safe for football. Is Nam right or wrong?"},
          {"vi":"Sai, vì một người không ngã chưa chứng tỏ sân ướt an toàn","en":"Wrong, because one person not falling does not prove wet ground is safe"},
          [{"vi":"Sai, vì sân trường luôn cấm học sinh chơi bóng vào mọi ngày","en":"Wrong, because schoolyards always ban students from playing football on every day","loi":{"vi":"Cách này nghĩ sân trường cấm chơi bóng quanh năm. Hãy nhìn lại điều kiện mặt sân vừa mưa xong trong đề.","en":"This assumes football is always banned. Check the wet surface condition right after rain in the prompt."}},
            {"vi":"Đúng, vì đã có một bạn chạy thử qua sân mà không trượt","en":"Right, because one classmate already ran across the yard without slipping once","loi":{"vi":"Cách này chỉ dựa vào một lần may mắn. Thử tưởng tượng nhiều bạn cùng chạy đổi hướng trên mặt sân ướt sẽ ra sao.","en":"This relies on one lucky run. Picture many children sprinting and turning on wet ground together."}},
            {"vi":"Đúng, vì giày thể thao giúp chạy trên sân ướt không bao giờ trượt","en":"Right, because trainers stop anyone from ever slipping on wet ground","loi":{"vi":"Cách này tin giày thể thao bám tuyệt đối trên nước. Thử nhớ cảm giác bước lên nền gạch ướt xem có trơn không.","en":"This assumes trainers never slip on water. Think how slippery wet tiles still feel even in trainers."}}],
          {"vi":"Một bạn chạy qua không ngã chỉ là may mắn; sân ướt vẫn rất trơn, khi cả lớp chạy đá bóng rất dễ trượt chân ngã đau.","en":"One classmate not falling was just luck; wet ground stays slippery, so a whole class playing football risks painful falls."}),
        q("s3-ss-safe-tt8", "s3-school-safety", 3,
          {"vi":"Giờ ra chơi, An thấy thanh lan can tầng hai lung lay. Bình đã chạy đi báo cô giáo. Trong lúc chờ cô tới, An nên làm gì để không ai bị ngã?","en":"At break, An sees a loose railing on the second floor. Binh has run to tell the teacher. What should An do while waiting so that nobody falls?"},
          {"vi":"Đứng cách xa lan can và nhắc các bạn đừng lại gần","en":"Stand well back and tell others to keep away"},
          [{"vi":"Lấy tay giữ chặt lan can cho tới khi cô giáo đến","en":"Hold the railing tightly until the teacher comes","loi":{"vi":"Nếu lan can rơi ra, người đang giữ nó sẽ thế nào?","en":"If the railing came off, what would happen to the person holding it?"}},
            {"vi":"Lay thử thêm vài lần xem lan can có hỏng nặng không","en":"Shake it a few more times to see how bad it is","loi":{"vi":"Lay thêm thì thanh lan can chắc hơn hay lỏng hơn?","en":"Would more shaking make the railing firmer or looser?"}},
            {"vi":"Vào lớp chơi vì đã có bạn đi báo cô giáo rồi","en":"Go inside, since someone is already telling the teacher","loi":{"vi":"Bạn khác không biết, đến tựa vào lan can thì sao?","en":"What if another child does not know and leans on it?"}}],
          {"vi":"Lan can lung lay có thể rơi bất cứ lúc nào. Đứng xa và nhắc các bạn thì không ai tựa vào, còn việc giữ và sửa là của người lớn.","en":"A loose railing may fall at any time. Standing back and warning others keeps everyone off it. Holding or mending it is a job for adults."}),
        q("s3-ss-clean-tt7", "s3-school-safety", 0,
          {"vi":"Sơ đồ ghi ba bước đi vệ sinh ở trường của bạn Chi. Chi nói làm đúng thứ tự này sẽ giữ tay sạch vi khuẩn nhất. Chi nói đúng hay sai?","en":"The diagram shows Chi's three steps after using the school toilet. Chi says following this order keeps hands cleanest from germs. Is Chi right or wrong?"},
          {"vi":"Đúng, vì xả nước trước rồi mới rửa sạch vi khuẩn bám tay","en":"Right, because flushing first lets soap wash germs off hands afterwards"},
          [{"vi":"Đúng, vì bước lau khô mới làm trôi hết vi khuẩn","en":"Right, because drying is the step that rinses all the germs away","loi":{"vi":"Bước nào có xà phòng và nước chảy để cuốn vi khuẩn đi?","en":"Which step uses soap and running water to carry germs away?"}},
            {"vi":"Sai, vì phải rửa tay xong rồi mới quay lại nhấn nút xả","en":"Wrong, because you must wash hands first then press the flush button","loi":{"vi":"Cách này làm tay sạch chạm lại vào nút xả có nhiều vi khuẩn. Thử xếp lại thứ tự xem tay chạm nút xả lúc nào tốt hơn.","en":"This makes clean hands touch a germy flush button again. Check when touching the flush button keeps hands cleanest."}},
            {"vi":"Sai, vì làm theo thứ tự nào tay cũng sạch hoàn toàn như nhau","en":"Wrong, because any order leaves your hands just as completely clean","loi":{"vi":"Cách này bỏ qua vi khuẩn trên nút xả. So sánh bàn tay sau khi rửa xong có chạm thêm nút xả hay không.","en":"This ignores germs on the flush button. Compare hands that touch the button before washing versus after washing."}}],
          {"vi":"Nút xả bồn cầu có nhiều vi khuẩn, nên cần xả nước trước, rồi rửa tay bằng xà phòng và lau khô tay để tay sạch hẳn.","en":"Toilet flush buttons carry germs, so flushing first, then washing with soap and drying hands keeps hands truly clean."},
          {"loai":"day","o":[{"vi":"1. Xả nước","en":"1. Flush"},{"vi":"2. Rửa xà phòng","en":"2. Soap wash"},{"vi":"3. Lau khô tay","en":"3. Dry hands"}],"alt":{"vi":"Dãy 3 ô mũi tên: 1. Xả nước, 2. Rửa xà phòng, 3. Lau khô tay.","en":"Three-step sequence: 1. Flush, 2. Soap wash, 3. Dry hands."}}),
        q("s3-ss-clean-tt8", "s3-school-safety", 2,
          {"vi":"Thùng rác của lớp hay bị đầy tràn. Nhóm trực nhật muốn biết nên đổ rác vào lúc nào trong ngày. Cách tìm hiểu nào tốt nhất?","en":"The class bin often overflows. The clean-up group wants to know what time of day to empty it. Which way of finding out is best?"},
          {"vi":"Xem và ghi mức rác sau mỗi giờ ra chơi, suốt tuần","en":"Check and note the level after every break for a week"},
          [{"vi":"Xem thùng rác một lần vào sáng thứ Hai rồi quyết định","en":"Look at the bin once on Monday morning, then decide","loi":{"vi":"Sáng sớm chưa ai ăn quà. Lúc ấy có thấy được khi nào thùng đầy không?","en":"Nobody has had a snack early in the day. Could you see when the bin fills up?"}},
            {"vi":"Hỏi một bạn xem bạn ấy thích đổ rác vào lúc nào","en":"Ask one classmate when they like to empty the bin","loi":{"vi":"Giờ bạn ấy thích có chắc là giờ thùng đầy không?","en":"Is the time they like sure to be the time the bin is full?"}},
            {"vi":"Đếm xem trong trường có tất cả bao nhiêu thùng rác","en":"Count how many bins there are in the whole school","loi":{"vi":"Biết số thùng của trường có cho biết thùng lớp mình đầy lúc nào không?","en":"Would that number tell you when your own class bin is full?"}}],
          {"vi":"Ghi mức rác nhiều lần trong ngày, qua nhiều ngày, sẽ thấy thùng thường đầy vào lúc nào. Đổ rác ngay sau lúc đó thì lớp luôn sạch.","en":"Noting the level several times a day over many days shows when the bin usually fills up. Emptying it right after that keeps the room clean."}),
        q("s3-st-know-tt7", "s3-school-tradition", 2,
          {"vi":"Biểu đồ cột ghi số năm thành lập tính đến 2026 của ba trường tiểu học. Bạn Vy nói Trường Bình Minh có lịch sử lâu năm nhất, nhiều hơn Trường Sao Mai 15 năm. Lời Vy có hợp lí không?","en":"The bar chart shows years since founding up to 2026 for three primary schools. Vy says Binh Minh has the longest history, 15 years older than Sao Mai. Is Vy right?"},
          {"vi":"Hợp lí, vì Bình Minh 35 năm, nhiều hơn Sao Mai đúng 15 năm","en":"Reasonable, because Binh Minh has 35 years, 15 more than Sao Mai"},
          [{"vi":"Hợp lí, vì Trường Bình Minh có 35 năm, gấp đôi Trường Sao Mai","en":"Reasonable, because Binh Minh has 35 years, double Sao Mai's age","loi":{"vi":"Cách này kiểm tra phép gấp đôi chưa đúng. Thử lấy 20 nhân 2 xem có bằng 35 hay không.","en":"This checks doubling incorrectly. Multiply 20 by 2 to see if it equals 35."}},
            {"vi":"Không hợp lí, vì Bình Minh chỉ nhiều hơn Sao Mai đúng 20 năm","en":"Unreasonable, because Binh Minh is only 20 years older than Sao Mai","loi":{"vi":"Cách này tính hiệu hai cột bị lệch 5 năm. Lấy 35 trừ 20 trên biểu đồ để kiểm lại.","en":"This subtraction is off by 5 years. Subtract 20 from 35 on the chart to check."}},
            {"vi":"Không hợp lí, vì Ánh Dương ít năm nhất nên mới lâu đời nhất","en":"Unreasonable, because Anh Duong has the fewest years so it is oldest","loi":{"vi":"Cách này hiểu ngược giữa số năm ít nhất với lâu đời nhất. So 15 năm, 20 năm và 35 năm xem trường nào mở lâu nhất.","en":"This confuses fewest years with oldest school. Compare 15, 20, and 35 years to see which opened earliest."}}],
          {"vi":"Bình Minh có 35 năm, cao nhất trong ba trường; hơn Sao Mai là 35 − 20 = 15 năm (và hơn Ánh Dương 35 − 15 = 20 năm), nên nhận xét của Vy hoàn toàn hợp lí.","en":"Binh Minh has 35 years, the tallest bar; it exceeds Sao Mai by 35 − 20 = 15 years, so Vy's statement is completely reasonable."},
          {"loai":"cot","donVi":{"vi":"năm","en":"years"},"vach":5,"cot":[{"so":20,"nhan":{"vi":"Sao Mai","en":"Sao Mai"}},{"so":35,"nhan":{"vi":"Bình Minh","en":"Binh Minh"}},{"so":15,"nhan":{"vi":"Ánh Dương","en":"Anh Duong"}}],"alt":{"vi":"Biểu đồ cột số năm thành lập đến 2026 của ba trường: Sao Mai 20 năm, Bình Minh 35 năm, Ánh Dương 15 năm.","en":"Bar chart of school ages up to 2026: Sao Mai 20 years, Binh Minh 35 years, Anh Duong 15 years."}}),
        q("s3-st-know-tt8", "s3-school-tradition", 0,
          {"vi":"Tổ con được giao viết một đoạn ngắn giới thiệu năm thành lập và thành tích tiêu biểu của trường mình. Cách tìm hiểu nào giúp có thông tin đúng và đầy đủ nhất?","en":"Your team must write a short note on your school's founding year and key achievements. Which way gives the most accurate and complete facts?"},
          {"vi":"Xem phòng truyền thống, đọc bảng thành tích và hỏi thêm thầy cô","en":"Visit the heritage room, read achievement boards, and ask teachers"},
          [{"vi":"Đoán đại một năm bất kì rồi hỏi vài bạn cùng lớp đồng ý","en":"Guess any random year and ask a few classmates to agree","loi":{"vi":"Cách này không dựa vào ghi chép chính thức của nhà trường. Tìm nơi trong trường lưu giữ ảnh xưa và giấy khen.","en":"This ignores official school records. Think where the school keeps old photos and award certificates."}},
            {"vi":"Chỉ đếm số phòng học hiện tại rồi suy ra năm thành lập trường","en":"Count current classrooms only and deduce the school's founding year","loi":{"vi":"Cách này không cho biết trường mở năm nào hay đạt thành tích gì. Chọn nguồn ghi chép lịch sử thật của trường.","en":"Room counts do not reveal founding years or awards. Choose a source that records actual school history."}},
            {"vi":"Chép nguyên năm thành lập của trường tiểu học ở xã bên cạnh","en":"Copy the exact founding year from a neighbouring town's primary school","loi":{"vi":"Cách này lấy thông tin của trường khác thay cho trường mình. Kiểm tra xem cần hỏi ai và xem ở đâu trong trường con.","en":"This uses another school's facts instead of your own. Check who and where inside your school can confirm."}}],
          {"vi":"Phòng truyền thống, bảng thành tích và thầy cô là nguồn thông tin chính xác nhất để tìm hiểu lịch sử thành lập và các hoạt động tiêu biểu của trường.","en":"The heritage room, achievement boards, and teachers are the most trustworthy sources for a school's founding history and honours."}),
        q("s3-st-keep-tt7", "s3-school-tradition", 3,
          {"vi":"Lớp có bạn mới chuyển đến còn rụt rè đứng một mình giờ ra chơi. Một bạn bảo cứ mặc kệ vì giữ truyền thống trường chỉ cần học điểm cao. Lời bạn đó có hợp lí không?","en":"A shy new pupil stands alone at break time. One classmate says to leave them alone because school tradition only means getting top marks. Is that reasonable?"},
          {"vi":"Không hợp lí, vì đoàn kết, giúp bạn mới cũng là truyền thống quý","en":"Unreasonable, welcoming new classmates builds school tradition too"},
          [{"vi":"Không hợp lí, vì học sinh lớp 3 chưa thể góp vào truyền thống","en":"Unreasonable, because Year 3 pupils cannot contribute to school tradition yet","loi":{"vi":"Cách này phủ nhận vai trò của học sinh lớp nhỏ. Nghĩ xem học chăm, giữ sạch lớp và giúp bạn có góp sức không.","en":"This denies younger pupils' role. Think whether studying well, keeping tidy, and helping friends contribute."}},
            {"vi":"Hợp lí, vì phòng truyền thống chỉ trưng bày giấy khen điểm cao","en":"Reasonable, because the heritage room displays only high-mark certificates","loi":{"vi":"Cách này thu hẹp truyền thống trường vào mỗi điểm số. Nhớ lại truyền thống còn gồm cả tình đoàn kết và việc làm tốt.","en":"This narrows tradition down to grades alone. Recall that kindness, teamwork, and good deeds are also prized traditions."}},
            {"vi":"Hợp lí, vì bạn mới nên tự đứng nhìn cho quen lớp","en":"Reasonable, because new pupils should watch alone until they feel ready","loi":{"vi":"Cách này thiếu sự quan tâm với bạn mới. Thử đặt mình vào vị trí một bạn vừa chuyển lớp sẽ mong các bạn làm gì.","en":"This lacks care for a newcomer. Imagine being new in class and hoping someone says hello."}}],
          {"vi":"Truyền thống nhà trường không chỉ là điểm số hay cúp khen mà còn là nếp sống đoàn kết, lễ phép, yêu thương; chủ động rủ bạn mới cùng chơi là góp phần giữ đẹp truyền thống trường.","en":"School tradition includes kindness, teamwork, and respect—not just grades; welcoming a new classmate warmly helps keep that tradition alive."}),
        q("s3-st-keep-tt8", "s3-school-tradition", 1,
          {"vi":"Con muốn kể cho các bạn nghỉ ốm nghe về một chiếc cúp cũ trong phòng truyền thống mà không làm hỏng cúp. Cách nào tốt nhất?","en":"You want to tell classmates who are off sick about an old trophy in the school heritage room, without harming it. Which way is best?"},
          {"vi":"Xin phép chụp ảnh qua tủ kính và chép lời ghi bên cạnh","en":"Ask to take a photo through the glass and copy down the label"},
          [{"vi":"Nhờ một bạn mở tủ, cầm cúp lên cho con chụp rõ hơn","en":"Have a friend open the case and hold up the trophy for a photo","loi":{"vi":"Nếu bạn ấy trượt tay thì chiếc cúp sẽ thế nào?","en":"What would happen to the trophy if your friend’s hand slipped?"}},
            {"vi":"Mang cúp về lớp vài hôm rồi đem trả lại chỗ cũ","en":"Take the trophy to class for a few days, then put it back","loi":{"vi":"Chiếc cúp là của chung. Ai giữ nó an toàn khi ở lớp?","en":"The trophy belongs to everyone. Who would keep it safe in class?"}},
            {"vi":"Ngắm thật nhanh rồi về đoán năm và tên giải thưởng","en":"Take a quick look, then guess the year and the prize later","loi":{"vi":"Các bạn nghe xong có biết đúng năm và tên giải không?","en":"Would your classmates learn the right year and prize?"}}],
          {"vi":"Chụp qua tủ kính thì không ai phải chạm vào cúp. Chép lời ghi chú thì kể đúng năm và tên giải cho các bạn.","en":"A photo through the glass means nobody has to touch the trophy. Copying the label lets you tell the right year and prize."})
      ]
    },
    {
      id: "tnxh3-ul-cong-dong-tai-che", title: {"vi":"TNXH 3 · Xét kết luận, chọn cách thử: việc cộng đồng, gom vỏ chai","en":"Science 3 · Check a claim, choose a test: community work and bottle drives"}, goal: GOAL,
      levels: [
        lv("s3-ca-join", "Chọn việc cộng đồng vừa sức", "Choosing community tasks that fit"),
        lv("s3-ca-safe", "An toàn khi đi hoạt động", "Staying safe at activities"),
        lv("s3-bd-picto", "Đọc biểu đồ tranh", "Reading a pictograph"),
        lv("s3-bd-recycle", "Làm sạch và gom vỏ chai", "Cleaning and collecting bottles")
      ],
      questions: [
        q("s3-ca-join-tt7", "s3-community-action", 1,
          {"vi":"Biểu đồ tranh ghi số cây hoa ba tổ vừa trồng ở vườn trường (giả sử, 1 hình = 10 cây). Cô giáo nói trồng xong 90 cây vẫn cần phân công tưới nước nhiều ngày tiếp theo. Lời cô đúng hay sai?","en":"The pictogram shows flowers three teams planted at school (1 picture = 10 plants). The teacher says all 90 plants still need watering for days afterwards. Is she right or wrong?"},
          {"vi":"Đúng, vì cây mới trồng cần tưới và chăm mới sống khoẻ","en":"Right, because newly planted flowers need watering and care to thrive"},
          [{"vi":"Đúng, vì cả ba tổ mới chỉ trồng được tổng cộng 9 cây","en":"Right, because all three teams planted only 9 flowers in total","loi":{"vi":"Cách này đếm số hình mà bỏ qua chú thích 1 hình bằng 10 cây. Thử lấy tổng số hình nhân với 10 xem ra mấy cây.","en":"This counts pictures without the key of 10 plants each. Multiply the total pictures by 10 to check."}},
            {"vi":"Sai, vì trồng cây xuống đất xong là hoàn thành hết việc rồi","en":"Wrong, because once flowers are placed in soil the job is finished","loi":{"vi":"Cách này quên nhu cầu nước của cây non. Thử nghĩ cây mới trồng mấy ngày không có nước sẽ héo hay tươi.","en":"This forgets a young plant's need for water. Think what happens to new plants left without water for days."}},
            {"vi":"Sai, vì cây trồng ngoài vườn chỉ cần nước mưa là đủ","en":"Wrong, because garden plants need only the rain","loi":{"vi":"Nếu nhiều ngày liền trời nắng thì cây non lấy nước ở đâu?","en":"If it stays sunny for many days, where would young plants get water?"}}],
          {"vi":"Ba tổ trồng được (3 + 2 + 4) × 10 = 90 cây hoa. Cây mới trồng cần được tưới nước và trông nom nhiều ngày mới bám rễ, sống khoẻ.","en":"The three teams planted (3 + 2 + 4) × 10 = 90 flowers. Newly planted seedlings need watering and care over many days to take root and stay healthy."},
          {"loai":"tranh","moiHinh":10,"vat":{"vi":"cây","en":"plants"},"hang":[{"soHinh":3,"nhan":{"vi":"Tổ 1","en":"Team 1"}},{"soHinh":2,"nhan":{"vi":"Tổ 2","en":"Team 2"}},{"soHinh":4,"nhan":{"vi":"Tổ 3","en":"Team 3"}}],"alt":{"vi":"Biểu đồ tranh số cây hoa trồng ở vườn trường, mỗi hình bằng 10 cây: Tổ 1 có 3 hình, Tổ 2 có 2 hình, Tổ 3 có 4 hình.","en":"Pictogram of planted flowers, each picture = 10 plants: Team 1 has 3, Team 2 has 2, Team 3 has 4."}}),
        q("s3-ca-join-tt8", "s3-community-action", 3,
          {"vi":"Lớp góp áo ấm tặng các bạn vùng cao. Trước khi về nhà chọn áo, lớp nên làm gì để món quà dùng được thật?","en":"Your class is giving warm clothes to children in the highlands. Before choosing clothes at home, what should the class do so that the gifts are truly useful?"},
          {"vi":"Hỏi cô xem các bạn ấy đang cần đồ gì, cỡ nào","en":"Ask the teacher what is needed and in which sizes"},
          [{"vi":"Thi xem tổ nào góp nhiều nhất, món gì cũng được","en":"See which team gives the most, whatever it is","loi":{"vi":"Nhiều áo nhưng mỏng hoặc quá chật thì có mặc ấm được không?","en":"Would many thin or tiny clothes keep anyone warm?"}},
            {"vi":"Mỗi bạn góp món mình không thích mặc nữa là đủ","en":"Each pupil just gives something they no longer like","loi":{"vi":"Món mình không thích có chắc là món người nhận đang cần không?","en":"Is something you dislike sure to be what they need?"}},
            {"vi":"Cả lớp chọn áo vừa cỡ của mình cho giống nhau","en":"Everyone picks clothes in their own size to match","loi":{"vi":"Các bạn nhận quà có bằng tuổi và cỡ người với lớp mình không?","en":"Are the children all the same age and size as your class?"}}],
          {"vi":"Hỏi trước thì biết nơi nhận cần áo dày hay chăn, cỡ nào. Sau đó mới chọn đồ sạch, lành lặn và xin phép bố mẹ trước khi góp.","en":"Asking first tells you whether they need thick coats or blankets, and which sizes. Then choose clean, whole items and ask a parent before giving them."}),
        q("s3-ca-safe-tt7", "s3-community-action", 0,
          {"vi":"Cùng lớp nhặt lá khô ở công viên, thấy một mảnh sành vỡ lẫn trong cỏ, bạn Dũng định dùng tay không nhặt bỏ vào bao cho sạch. Dũng làm vậy đúng hay sai?","en":"While picking dry leaves with the class in a park, Dung spots a broken pottery shard in the grass and reaches to pick it up bare-handed. Is that right or wrong?"},
          {"vi":"Sai, vì mảnh sành sắc dễ đứt tay; cần lùi lại báo người lớn","en":"Wrong, because sharp shards cut hands; step back and tell an adult"},
          [{"vi":"Sai, vì học sinh lớp 3 không nên tham gia nhặt lá khô","en":"Wrong, because Year 3 pupils should never join leaf clean-ups","loi":{"vi":"Cách này nhầm việc nhẹ với vật nguy hiểm. Tách riêng việc nhặt lá khô với việc chạm vào mảnh sành sắc nhọn.","en":"This mixes safe light chores with sharp hazards. Separate picking dry leaves from touching sharp broken pottery."}},
            {"vi":"Đúng, vì nhặt nhanh bằng tay giúp công viên sạch sẽ ngay lập tức","en":"Right, because grabbing it quickly by hand cleans the park right away","loi":{"vi":"Cách này chỉ nghĩ đến sạch mà bỏ qua cạnh sắc của mảnh sành. Thử nghĩ cạnh vỡ chạm vào ngón tay sẽ gây ra chuyện gì.","en":"This focuses only on tidiness while ignoring sharp edges. Think what happens if a sharp edge touches fingers."}},
            {"vi":"Đúng, vì mảnh sành nhỏ hơn mảnh kính nên cầm tay vẫn an toàn","en":"Right, because pottery shards are smaller than glass so hands stay safe","loi":{"vi":"Cách này xem nhẹ độ sắc của đồ sành sứ vỡ. Cả mảnh kính lẫn mảnh sành vỡ đều có cạnh sắc dễ gây chảy máu.","en":"This underestimates broken pottery edges. Both broken glass and broken pottery have sharp edges that cut skin."}}],
          {"vi":"Mảnh sành vỡ có cạnh rất sắc dễ cắt đứt tay; học sinh lớp 3 chỉ nhặt lá khô, giấy vụn, còn gặp vật sắc nhọn phải tránh xa và báo ngay thầy cô hoặc người lớn.","en":"Broken pottery has sharp edges that easily cut hands; Year 3 pupils pick only dry leaves or paper and must step back and tell an adult about sharp objects."}),
        q("s3-ca-safe-tt8", "s3-community-action", 2,
          {"vi":"Trước buổi dọn vệ sinh khu phố cùng cô giáo, lớp cần thống nhất quy tắc nào để không ai bị lạc nhóm và luôn an toàn?","en":"Before a neighbourhood clean-up with the teacher, which rule should the class agree on so nobody gets lost and everyone stays safe?"},
          {"vi":"Luôn ở trong tầm mắt cô giáo, nếu lạc thì đứng yên gọi to","en":"Stay in teacher's sight; stand still and call if lost"},
          [{"vi":"Chia nhau tự đi sang các con ngõ xa để dọn cho được nhiều","en":"Split up into faraway lanes alone to clean a much wider area","loi":{"vi":"Cách này làm học sinh tách khỏi tầm quan sát của người lớn. Nghĩ xem đi sang ngõ xa một mình dễ xảy ra chuyện gì.","en":"This moves children out of adult sight. Think what risks happen when wandering into faraway lanes alone."}},
            {"vi":"Nếu lạc lớp thì chạy thật nhanh khắp phố hoặc tự đi bộ về","en":"If lost from class, run quickly around streets or walk home alone","loi":{"vi":"Cách này khiến thầy cô càng khó tìm ra con. Thử nghĩ cô giáo sẽ dễ thấy con hơn khi con đứng yên hay chạy đi nơi khác.","en":"This makes you much harder for the teacher to find. Think whether standing still or running away helps teachers find you."}},
            {"vi":"Nhờ người lạ đi ngang chở xe về lại cổng trường","en":"Ask any passing stranger for a ride back to the school gate","loi":{"vi":"Cách này vi phạm nguyên tắc an toàn với người lạ. Kiểm tra lại khi ở ngoài trường con chỉ đi cùng ai.","en":"This breaks the safety rule about strangers. Check whom you should stay with during outdoor activities."}}],
          {"vi":"Khi hoạt động cộng đồng ngoài trường, học sinh luôn ở nơi thầy cô nhìn thấy, không đi theo người lạ; nếu lỡ lạc thì đứng yên tại chỗ gọi to tên cô hoặc nhờ bảo vệ mặc đồng phục.","en":"During outdoor community work, stay where the teacher can see you, never go with strangers, and if lost stay put and call the teacher or ask uniformed staff."}),
        q("s3-bd-picto-tt7", "s3-bottle-drive", 2,
          {"vi":"Biểu đồ tranh ghi số vỏ chai sạch hai nhóm gom (giả sử, 1 hình = 10 chai). Nhóm A có 4 bạn, Nhóm B có 2 bạn. An nói mỗi bạn góp bằng nhau. Lời An có hợp lí không?","en":"The pictogram shows clean bottles two groups collected (1 picture = 10 bottles). Group A has 4 pupils, Group B has 2. An says each pupil contributed equally. Is this reasonable?"},
          {"vi":"Không hợp lí, vì Nhóm A góp 5 chai/bạn còn Nhóm B góp 10","en":"Unreasonable: Group A averaged 5 per pupil, Group B 10"},
          [{"vi":"Không hợp lí, vì Nhóm A góp 2 chai còn Nhóm B góp 20","en":"Unreasonable, as Group A collected 2 bottles while Group B collected 20","loi":{"vi":"Cách này đổi số hình của hai nhóm không giống nhau. Đếm lại số hình mỗi hàng rồi nhân cùng 10 chai.","en":"This converted the two rows differently. Recount pictures in each row and multiply both by 10 bottles."}},
            {"vi":"Hợp lí, vì cả hai nhóm đều vẽ đúng 2 hình chai bằng nhau","en":"Reasonable, because both groups show the exact same 2 bottle pictures","loi":{"vi":"Cách này mới so tổng số chai mà quên số bạn mỗi nhóm khác nhau. Thử chia 20 chai cho 4 bạn và cho 2 bạn xem sao.","en":"This compares totals while ignoring group size. Divide 20 bottles by 4 pupils and by 2 pupils to compare."}},
            {"vi":"Hợp lí, vì Nhóm A đông hơn nên mỗi bạn góp nhiều hơn","en":"Reasonable, because Group A is larger so each pupil must bring more","loi":{"vi":"Cách này nghĩ nhóm đông hơn thì mỗi bạn góp nhiều hơn khi cùng tổng. Thử chia đều 20 chai cho 4 bạn rồi so với 2 bạn.","en":"This assumes a larger group means more per pupil for the same total. Share 20 bottles among 4 versus 2 pupils."}}],
          {"vi":"Hai nhóm đều gom 2 × 10 = 20 chai; Nhóm A mỗi bạn góp 20 : 4 = 5 chai, Nhóm B góp 20 : 2 = 10 chai nên không bằng nhau.","en":"Both groups collected 2 × 10 = 20 bottles, but Group A averaged 20 ÷ 4 = 5 bottles per pupil while Group B averaged 20 ÷ 2 = 10, so they are not equal."},
          {"loai":"tranh","moiHinh":10,"vat":{"vi":"chai","en":"bottles"},"hang":[{"soHinh":2,"nhan":{"vi":"Nhóm A (4 bạn)","en":"Group A (4)"}},{"soHinh":2,"nhan":{"vi":"Nhóm B (2 bạn)","en":"Group B (2)"}}],"alt":{"vi":"Biểu đồ tranh số vỏ chai sạch, mỗi hình bằng 10 chai: Nhóm A có 4 bạn vẽ 2 hình, Nhóm B có 2 bạn vẽ 2 hình.","en":"Pictogram of clean bottles, each picture = 10 bottles: Group A (4 pupils) has 2 pictures, Group B (2 pupils) has 2 pictures."}}),
        q("s3-bd-picto-tt8", "s3-bottle-drive", 0,
          {"vi":"Biểu đồ tranh ghi số vỏ chai sạch của Nhóm Mây và Nhóm Gió tuần này (giả sử, 1 hình = 8 chai). Cách làm nào tìm đúng Nhóm Mây gom nhiều hơn Nhóm Gió bao nhiêu chai?","en":"The pictogram shows clean bottles from Cloud Group and Wind Group this week (1 picture = 8 bottles). Which method correctly finds how many more bottles Cloud Group collected?"},
          {"vi":"Tìm hiệu số hình giữa hai nhóm rồi nhân với chú thích 8 chai","en":"Subtract pictures between the two groups and multiply by 8 bottles"},
          [{"vi":"Lấy số hình Nhóm Mây trừ Nhóm Gió ra ngay 4 chai","en":"Subtract Wind Group's pictures from Cloud Group's to get 4 bottles","loi":{"vi":"Cách này dùng số hình thay cho số chai thật. Nhìn phần chú thích ở biểu đồ xem 1 hình bằng mấy vỏ chai.","en":"This treats picture count as actual bottles. Check the pictogram key to see how many bottles 1 picture represents."}},
            {"vi":"Cộng số hình cả hai nhóm lại rồi nhân với chú thích 8 chai","en":"Add both groups' pictures together and multiply by the 8-bottle key","loi":{"vi":"Cách này tính tổng hai nhóm chứ không tìm phần hơn. Đọc kĩ câu hỏi đang hỏi tổng hay phần nhiều hơn.","en":"This finds the combined total rather than the difference. Re-read whether the question asks for total or how many more."}},
            {"vi":"Lấy số hình của Nhóm Mây cộng thêm 8 chai theo dòng chú thích","en":"Take Cloud Group's picture count and add 8 bottles from the key","loi":{"vi":"Cách này cộng số hình với giá trị một hình. Thử đếm 1 hình là 8, 2 hình là 16 xem cần phép cộng hay nhân.","en":"This adds picture count to key value. Count 1 picture = 8, 2 pictures = 16 to check which operation fits."}}],
          {"vi":"Nhóm Mây nhiều hơn Nhóm Gió là 7 − 3 = 4 hình chai; mỗi hình ứng với 8 chai nên lấy 4 × 8 = 32 vỏ chai (56 − 24 = 32).","en":"Cloud Group has 7 − 3 = 4 more pictures than Wind Group; since each picture equals 8 bottles, 4 × 8 = 32 more bottles (56 − 24 = 32)."},
          {"loai":"tranh","moiHinh":8,"vat":{"vi":"chai","en":"bottles"},"hang":[{"soHinh":7,"nhan":{"vi":"Nhóm Mây","en":"Cloud Group"}},{"soHinh":3,"nhan":{"vi":"Nhóm Gió","en":"Wind Group"}}],"alt":{"vi":"Biểu đồ tranh số vỏ chai sạch, mỗi hình bằng 8 chai: Nhóm Mây có 7 hình, Nhóm Gió có 3 hình.","en":"Pictogram of clean bottles, each picture = 8 bottles: Cloud Group has 7 pictures, Wind Group has 3 pictures."}}),
        q("s3-bd-recycle-tt7", "s3-bottle-drive", 3,
          {"vi":"Uống xong chai nước trái cây, bé Hà đổ hết nước thừa, tráng sạch để ráo rồi tháo nắp để riêng và bóp dẹp thân chai trước khi bỏ thùng gom. Cách làm của Hà có hợp lí không?","en":"After finishing juice, Ha pours out leftovers, rinses and drains the bottle, removes the cap separately, and flattens the body before binning. Is Ha's method reasonable?"},
          {"vi":"Hợp lí, vì giúp thùng gom sạch không mùi, dễ phân loại và gọn","en":"Reasonable, as it keeps the bin odour-free, neatly sorted, and space-saving"},
          [{"vi":"Hợp lí, vì tháo nắp giúp nước thừa còn trong chai tự bay hơi","en":"Reasonable, because removing the cap makes leftover juice evaporate alone","loi":{"vi":"Cách này nêu sai lí do tháo nắp chai. Thử nhớ nắp chai và thân chai thường làm từ cùng một loại nhựa hay khác loại.","en":"This gives the wrong reason for removing caps. Check whether bottle caps and bodies are made from different plastics."}},
            {"vi":"Không hợp lí, vì chỉ cần vặn thật chặt nắp thì không có mùi","en":"Unreasonable, because screwing the cap tightly already stops all bad smells","loi":{"vi":"Cách này để lại nước ngọt bên trong gây khó tái chế và lẫn loại nhựa. Kiểm tra lại hướng dẫn làm sạch chai nhựa.","en":"This leaves sweet liquid inside, hindering recycling and mixing plastics. Review proper plastic bottle preparation."}},
            {"vi":"Không hợp lí, vì bóp dẹp chai làm nhà máy khó tái chế","en":"Unreasonable, because flattening the bottle stops factories from recycling it","loi":{"vi":"Cách này hiểu sai về việc bóp dẹp chai nhựa. Nghĩ xem khi bóp dẹp thì thùng chứa đựng được nhiều chai hơn hay ít hơn.","en":"This misunderstands flattening bottles. Think whether flattened bottles save space in collection bins."}}],
          {"vi":"Đổ nước thừa và tráng ráo tránh mùi hôi, kiến ruồi; tháo nắp để riêng vì nắp khác loại nhựa với thân chai; bóp dẹp giúp thùng gom gọn gàng hơn.","en":"Emptying and rinsing prevents smells and ants; separating caps sorts different plastics; flattening saves bin space."}),
        q("s3-bd-recycle-tt8", "s3-bottle-drive", 1,
          {"vi":"Sơ đồ ghi ba bước bỏ vỏ chai. Lớp muốn làm bảng hướng dẫn để cả các em lớp 1 chưa đọc thạo cũng bỏ đúng. Nên làm thế nào?","en":"The diagram lists three steps for binning a bottle. Your class wants a sign that even Year 1 children who cannot read well can follow. What should you do?"},
          {"vi":"Vẽ hình từng bước rồi nhờ vài em lớp 1 làm thử","en":"Draw each step, then let some Year 1 children try it"},
          [{"vi":"Vẽ hình từng bước rồi nhờ các bạn lớp mình làm thử","en":"Draw each step, then let your own classmates try it","loi":{"vi":"Các bạn lớp mình đã biết cách làm. Các em lớp 1 có hiểu hình như vậy không?","en":"Your classmates already know the steps. Would Year 1 children read the drawings the same way?"}},
            {"vi":"Viết chữ thật to, kể đủ mọi điều cần nhớ","en":"Write in very big letters and list every rule","loi":{"vi":"Chữ to hơn thì em chưa đọc thạo có hiểu được không?","en":"Do bigger letters help a child who cannot read well?"}},
            {"vi":"Dán thật nhiều hình đẹp cho các em thích đến xem","en":"Put up many pretty pictures so children come to look","loi":{"vi":"Hình đẹp có chỉ ra phải tráng chai và tháo nắp không?","en":"Do pretty pictures show how to rinse a bottle and take off the cap?"}}],
          {"vi":"Hình vẽ từng bước giúp em chưa đọc thạo cũng làm theo được. Nhờ chính các em lớp 1 làm thử thì biết ngay chỗ nào khó hiểu để sửa.","en":"Step-by-step drawings help children who cannot read well. Letting Year 1 children try it shows which part is unclear, so you can fix it."},
          {"loai":"day","o":[{"vi":"1. Tráng sạch chai","en":"1. Rinse the bottle"},{"vi":"2. Tháo nắp","en":"2. Take off the cap"},{"vi":"3. Bóp dẹp","en":"3. Flatten it"}],"alt":{"vi":"Sơ đồ các bước: Tráng sạch chai; Tháo nắp; Bóp dẹp.","en":"Steps: Rinse the bottle; Take off the cap; Flatten it."}})
      ]
    },
    {
      id: "tnxh3-ul-san-xuat-ho-hang", title: {"vi":"TNXH 3 · Xét kết luận, chọn cách thử: sản xuất ở địa phương, họ hàng","en":"Science 3 · Check a claim, choose a test: local production and relatives"}, goal: GOAL,
      levels: [
        lv("s3-lp-groups", "Nông nghiệp, thủ công, công nghiệp", "Farming, handicraft, industry"),
        lv("s3-lp-respect", "Dùng tiết kiệm, quý công người làm", "Using less, valuing work"),
        lv("s3-fr-kin", "Họ nội, họ ngoại", "Both sides of the family"),
        lv("s3-fr-days", "Ngày kỉ niệm của gia đình", "Family special days")
      ],
      questions: [
        q("s3-lp-groups-tt7", "s3-local-production", 1,
          {"vi":"Thấy đôi dép nhựa bày bán ở chợ quê, bạn Minh kết luận dép nhựa là sản phẩm thủ công của làng quê đó. Kết luận của Minh có hợp lí không?","en":"Seeing plastic sandals sold at a village market, Minh concludes they are handmade craft products from that village. Is Minh's conclusion reasonable?"},
          {"vi":"Không hợp lí, vì chợ chỉ bán, còn dép nhựa do máy làm","en":"Unreasonable, because a market only sells them; machines make them"},
          [{"vi":"Không hợp lí, vì dép nhựa là sản phẩm trồng trọt nông nghiệp","en":"Unreasonable, because plastic sandals come from farming and agriculture","loi":{"vi":"Cách này xếp nhầm đồ nhựa sang nhóm trồng trọt. Thử nghĩ dép nhựa được làm ra ở ruộng vườn hay trong nhà máy.","en":"This puts plastic goods into farming. Think whether plastic sandals come from fields or factories."}},
            {"vi":"Hợp lí, vì món đồ nào bán ở chợ quê cũng là thủ công","en":"Reasonable, because every item sold at a village market is handmade","loi":{"vi":"Cách này nhầm nơi bán với nơi sản xuất. Nhìn quanh chợ quê xem có bán vở, bút hay dép làm từ nhà máy không.","en":"This mixes up the selling place with how it is made. Think whether village markets also sell factory notebooks or pens."}},
            {"vi":"Hợp lí, vì mỗi đôi dép nhựa đều đan tỉ mỉ bằng đôi tay","en":"Reasonable, because every pair of plastic sandals is woven carefully by hand","loi":{"vi":"Cách này nhầm cách làm dép nhựa với rổ mây tre. So sánh xem trăm đôi dép nhựa có giống hệt nhau do máy đúc không.","en":"This confuses plastic sandals with woven baskets. Check whether hundreds of identical plastic sandals are machine-moulded."}}],
          {"vi":"Chợ quê chỉ là nơi bày bán nhiều loại hàng; dép nhựa được sản xuất hàng loạt bằng máy trong nhà máy nên thuộc nhóm công nghiệp, không phải thủ công.","en":"A village market sells all kinds of goods; plastic sandals are mass-produced by factory machines, so they belong to industry rather than handicrafts."}),
        q("s3-lp-groups-tt8", "s3-local-production", 3,
          {"vi":"Ở một gian hàng có nhiều chiếc bát cùng kiểu. An muốn đoán xem chúng được nặn bằng tay hay đúc bằng máy. Cách nào giúp An đoán đúng hơn?","en":"A stall has many bowls of the same design. An wants to work out whether they were shaped by hand or by machine. Which way helps most?"},
          {"vi":"Đặt vài chiếc cạnh nhau xem có chỗ nào khác","en":"Put a few side by side and look for small differences"},
          [{"vi":"Xem giá ghi dưới đáy, bát đắt là bát nặn bằng tay","en":"Check the price; dear bowls must be handmade","loi":{"vi":"Bát làm bằng máy có khi nào cũng bán giá cao không?","en":"Could a machine-made bowl also have a high price?"}},
            {"vi":"Xem màu men, bát có men xanh là bát nặn bằng tay","en":"Check the glaze; blue bowls must be handmade","loi":{"vi":"Bát làm bằng máy có tráng men xanh được không?","en":"Could a machine-made bowl have a blue glaze too?"}},
            {"vi":"Xem nơi bán, bát bán ở chợ quê là bát nặn bằng tay","en":"Check the place; village bowls must be handmade","loi":{"vi":"Chợ quê có bán đồ làm ở nhà máy không?","en":"Do village markets sell factory goods too?"}}],
          {"vi":"Đồ nặn bằng tay thì mỗi chiếc hơi khác nhau một chút, còn đồ máy đúc hàng loạt thì giống hệt nhau. An có thể hỏi thêm người bán cho chắc.","en":"Things shaped by hand each differ a little, while machine-made ones look exactly alike. An can also ask the seller to make sure."}),
        q("s3-lp-respect-tt7", "s3-local-production", 0,
          {"vi":"Biểu đồ ghi số tờ giấy trắng còn dư của ba lớp (giả sử). An nói: \"Gom lại đóng tập nháp, mỗi tập 20 tờ, thì được đúng 5 tập, không bỏ phí tờ nào.\" An nói có hợp lí không?","en":"The chart shows the blank sheets three classes have left (made up). An says, “If we put them together in pads of 20 sheets, we get exactly 5 pads and waste nothing.” Is this reasonable?"},
          {"vi":"Hợp lí, vì có tất cả 100 tờ, chia 20 được 5 tập","en":"Reasonable, because 100 sheets make 5 pads of 20"},
          [{"vi":"Hợp lí, vì lớp 3B có 50 tờ nên đóng được 5 tập","en":"Reasonable, because 50 sheets in 3B make 5 pads","loi":{"vi":"Một tập có 20 tờ. Riêng 50 tờ thì đóng được mấy tập?","en":"A pad has 20 sheets. How many pads can 50 sheets make?"}},
            {"vi":"Không, vì 50 tờ của lớp 3B chia cho 20 còn dư","en":"No, because the 50 sheets in 3B leave some over","loi":{"vi":"An gom giấy của mấy lớp lại với nhau?","en":"How many classes does An put together?"}},
            {"vi":"Không, vì ba lớp chỉ đóng được 3 tập nháp","en":"No, because three classes make only 3 pads","loi":{"vi":"Số tập phụ thuộc vào số lớp hay vào số tờ giấy?","en":"Does the number of pads depend on classes or on sheets?"}}],
          {"vi":"Ba lớp còn 20 + 50 + 30 = 100 tờ. 100 : 20 = 5 tập, không thừa tờ nào. Dùng lại giấy trắng là quý công người làm ra giấy.","en":"The classes have 20 + 50 + 30 = 100 sheets. 100 : 20 = 5 pads with none left over. Using blank paper again respects the people who made it."},
          {"loai":"cot","donVi":{"vi":"tờ","en":"sheets"},"vach":10,"cot":[{"so":20,"nhan":{"vi":"Lớp 3A","en":"3A"}},{"so":50,"nhan":{"vi":"Lớp 3B","en":"3B"}},{"so":30,"nhan":{"vi":"Lớp 3C","en":"3C"}}],"alt":{"vi":"Biểu đồ cột số tờ giấy trắng còn dư cuối năm: Lớp 3A có 20 tờ, Lớp 3B có 50 tờ, Lớp 3C có 30 tờ.","en":"Bar chart of spare blank sheets at year-end: 3A has 20, 3B has 50, 3C has 30."}}),
        q("s3-lp-respect-tt8", "s3-local-production", 2,
          {"vi":"Lớp đi thăm xưởng dệt chiếu. Nhóm con muốn biết dệt một chiếc chiếu qua những bước nào mà không làm phiền bác thợ. Nên làm thế nào?","en":"Your class visits a mat-weaving workshop. Your group wants to learn the steps of weaving a mat without disturbing the weaver. What should you do?"},
          {"vi":"Đứng xem, ghi lại các bước, chờ bác nghỉ tay rồi hỏi","en":"Watch, note the steps, then ask when the weaver rests"},
          [{"vi":"Hỏi liên tục trong lúc bác dệt để kịp giờ ra về","en":"Keep asking during the weaving to finish in time","loi":{"vi":"Vừa dệt vừa phải trả lời mãi thì bác có dễ dệt nhầm không?","en":"Could the weaver make mistakes while answering all the time?"}},
            {"vi":"Tự dệt thử vài hàng vào chiếc chiếu bác làm dở","en":"Try weaving a few rows on the unfinished mat","loi":{"vi":"Nếu con dệt lệch thì chiếc chiếu của bác sẽ ra sao?","en":"If your rows are crooked, what happens to the mat?"}},
            {"vi":"Lấy một chiếc chiếu đã xong rồi tháo ra để xem","en":"Take a finished mat apart to see how it is made","loi":{"vi":"Bác mất bao nhiêu công để dệt xong chiếc chiếu ấy?","en":"How much work went into that finished mat?"}}],
          {"vi":"Quan sát và ghi lại thì biết được các bước mà không làm hỏng chiếu. Chờ bác nghỉ tay mới hỏi là tôn trọng công việc của bác.","en":"Watching and taking notes shows the steps without harming the mat. Waiting for a rest before asking shows respect for the work."}),
        q("s3-fr-kin-tt7", "s3-family-relatives", 2,
          {"vi":"Trong một câu chuyện, Tuấn là em trai ruột của mẹ Chi. Một bạn nói Chi phải gọi Tuấn là chú và xếp vào họ nội. Bạn đó nói đúng hay sai?","en":"In a story, Tuan is the younger brother of Chi’s mum. A classmate says Chi should call him chú and place him on her dad’s side. Is that right or wrong?"},
          {"vi":"Sai, vì em trai ruột của mẹ thuộc họ ngoại và gọi là cậu","en":"Wrong, because Mum's younger brother belongs to Mum's side (cậu)"},
          [{"vi":"Sai, vì em trai ruột của mẹ thuộc họ ngoại và gọi là dì","en":"Wrong, because Mum's younger brother belongs to Mum's side (dì)","loi":{"vi":"Cách này xếp đúng họ ngoại nhưng nhầm cách gọi nam và nữ. Phân biệt lại cách gọi em trai và em gái của mẹ.","en":"This picks Mum's side right but mixes up uncle and aunt. Distinguish Mum's younger brother from Mum's younger sister."}},
            {"vi":"Đúng, vì người thân là nam giới thì luôn thuộc họ nội gọi chú","en":"Right, because male relatives always belong to Dad's side as chú","loi":{"vi":"Cách này chia họ hàng theo nam hay nữ thay vì bên bố hay bên mẹ. Kiểm tra xem người này là em ruột của ai.","en":"This sorts relatives by gender instead of Dad's or Mum's side. Check whose brother Tuan is."}},
            {"vi":"Đúng, vì em trai của bố hay của mẹ đều gọi chung là chú","en":"Right, because both Dad's and Mum's younger brothers are called chú","loi":{"vi":"Cách này gộp chung cách gọi hai bên họ nội và họ ngoại. Nói to cặp phân biệt giữa em trai bố với em trai mẹ.","en":"This merges terms for both sides. Say aloud the Vietnamese terms for Dad's younger brother versus Mum's younger brother."}}],
          {"vi":"Người thân bên mẹ thuộc họ ngoại; em trai ruột của mẹ gọi là cậu, còn chú là em trai ruột của bố thuộc họ nội.","en":"Relatives on Mum's side are maternal relatives; Mum's younger brother is called cậu, whereas chú is Dad's younger brother."}),
        q("s3-fr-kin-tt8", "s3-family-relatives", 0,
          {"vi":"Bảng ghi bốn người thân của bạn Quân. Muốn vẽ sơ đồ tách riêng hai nhánh họ nội và họ ngoại, Quân cần xếp theo tiêu chí nào?","en":"The table lists four of Quan's relatives. To draw a family chart separating Dad's side and Mum's side, which rule should Quan use?"},
          {"vi":"Xếp người bên bố vào họ nội, người bên mẹ vào họ ngoại","en":"Group Dad's relatives on Dad's side and Mum's relatives on Mum's side"},
          [{"vi":"Xếp tất cả nam giới một nhánh, tất cả nữ giới một nhánh","en":"Put all male relatives in one branch and all female ones together","loi":{"vi":"Cách này chia theo giới tính nên cô (bên bố) bị xếp nhầm sang bên mẹ. Đọc cột quan hệ trong bảng để chia đúng.","en":"Sorting by gender puts Dad's sister on the wrong side. Read the relation column in the table to group properly."}},
            {"vi":"Xếp người ở gần nhà vào họ nội, người ở xa vào họ ngoại","en":"Put nearby relatives on Dad's side and distant ones on Mum's side","loi":{"vi":"Cách này chia theo khoảng cách nhà ở. Dù ở gần hay xa, quan hệ họ nội hay họ ngoại có thay đổi không.","en":"Distance does not change family branches. Check whether living far away changes which side a relative belongs to."}},
            {"vi":"Xếp người lớn tuổi vào họ nội, người ít tuổi hơn vào họ ngoại","en":"Put older relatives on Dad's side and younger ones on Mum's side","loi":{"vi":"Cách này chia theo tuổi tác thay vì theo bên bố hay bên mẹ. Đối chiếu lại cột quan hệ của từng người trong bảng.","en":"Age does not separate maternal and paternal sides. Check the relation column for each person in the table."}}],
          {"vi":"Họ nội gồm ông bà nội và cô, chú, bác bên bố; họ ngoại gồm ông bà ngoại và dì, cậu, bác bên mẹ. Do đó cần xếp theo bên bố và bên mẹ.","en":"Paternal relatives are on Dad's side and maternal relatives are on Mum's side, so grouping follows Dad's versus Mum's side."},
          {"loai":"bang","cot":[{"vi":"Người thân","en":"Relative"},{"vi":"Quan hệ","en":"Relation"}],"hang":[[{"vi":"Bà nội","en":"Grandma"},{"vi":"Mẹ của bố","en":"Dad's mum"}],[{"vi":"Cô Hoa","en":"Aunt Hoa"},{"vi":"Em gái bố","en":"Dad's sister"}],[{"vi":"Cậu Minh","en":"Uncle Minh"},{"vi":"Em trai mẹ","en":"Mum's brother"}],[{"vi":"Dì Lan","en":"Aunt Lan"},{"vi":"Em gái mẹ","en":"Mum's sister"}]],"alt":{"vi":"Bảng 2 cột bốn người thân giả sử: Bà nội là mẹ của bố, Cô Hoa là em gái bố, Cậu Minh là em trai mẹ, Dì Lan là em gái mẹ.","en":"Two-column table of four relatives: Grandma is Dad's mum, Aunt Hoa is Dad's sister, Uncle Minh is Mum's brother, Aunt Lan is Mum's sister."}}),
        q("s3-fr-days-tt7", "s3-family-relatives", 3,
          {"vi":"Dịp sinh nhật ông nội, bé Bảo tự vẽ thiệp tặng ông và phụ lau bàn, còn việc châm nến trên bánh sinh nhật thì nhờ bố làm giúp. Cách làm của Bảo đúng hay sai?","en":"For Grandpa's birthday, Bao draws a card and wipes the table, while asking Dad to light the birthday candles. Is Bao's approach right or wrong?"},
          {"vi":"Đúng, vì Bảo chọn việc vừa sức và để người lớn dùng lửa","en":"Right, because Bao picks safe tasks and lets an adult handle candles"},
          [{"vi":"Đúng, vì bé lớp 3 không nên phụ lau bàn trong ngày sinh nhật","en":"Right, because Year 3 children should never wipe tables on birthdays","loi":{"vi":"Cách này nêu sai lí do khen Bảo. Thử kiểm tra lại lau bàn ăn có phải là việc nhẹ vừa sức không.","en":"This gives the wrong reason for praising Bao. Check whether wiping a table is a safe, light task."}},
            {"vi":"Sai, vì Bảo nên tự bật diêm châm nến để tỏ lòng tự lập","en":"Wrong, because Bao should strike matches alone to show independence","loi":{"vi":"Cách này quên nguyên tắc an toàn với lửa. Nghĩ xem tự bật lửa hay diêm một mình dễ gây nguy hiểm gì.","en":"This ignores fire safety rules. Think what danger happens when a child handles matches or lighters alone."}},
            {"vi":"Sai, vì tự vẽ thiệp không ý nghĩa bằng mua quà đắt","en":"Wrong, because drawing a card means less than buying expensive gifts","loi":{"vi":"Cách này đánh giá tình cảm theo giá tiền món quà. Nhớ xem điều gì làm người thân vui nhất trong ngày kỉ niệm.","en":"This measures care by price. Think what brings relatives the warmest joy on family celebration days."}}],
          {"vi":"Vẽ thiệp và lau bàn là việc vừa sức, chân thành; nhờ bố châm nến giữ an toàn với lửa, rất phù hợp với học sinh lớp 3.","en":"Drawing a card and wiping the table are thoughtful, age-appropriate jobs, while asking Dad to light candles keeps fire safety."}),
        q("s3-fr-days-tt8", "s3-family-relatives", 1,
          {"vi":"Sắp đến ngày giỗ ông cố, bé lớp 3 muốn biết thêm chuyện xưa về ông cố để thêm gắn bó với họ hàng. Cách tìm hiểu nào phù hợp và lễ phép nhất?","en":"Before a great-grandfather's memorial day, a Year 3 pupil wants to learn old stories about him to feel closer to relatives. Which way is most respectful?"},
          {"vi":"Nghe ông bà, bố mẹ kể chuyện và xem ảnh cũ","en":"Listen to family stories and view old photos together"},
          [{"vi":"Tự trèo ghế lấy khung ảnh đặt trên bàn thờ xuống xem một mình","en":"Climb a chair to pull framed photos off the altar alone","loi":{"vi":"Cách này vừa dễ ngã, dễ chạm hương nóng vừa thiếu trang trọng. Tìm cách vừa an toàn vừa có người lớn hướng dẫn.","en":"This risks falls, burns from incense, and disrespect. Choose a safe way with adult guidance."}},
            {"vi":"Ra sân chơi riêng vì chưa từng gặp ông cố nên không cần nghe","en":"Go play outside alone since you never met him so stories do not matter","loi":{"vi":"Cách này bỏ lỡ dịp hiểu về cội nguồn gia đình. Nghĩ xem ngày giỗ có ý nghĩa gì với con cháu trong nhà.","en":"This misses learning about family roots. Think what a memorial day means for younger generations."}},
            {"vi":"Đọc chuyện về một người nổi tiếng trùng tên ông cố","en":"Read about a famous person with the same name","loi":{"vi":"Chuyện của người trùng tên có phải chuyện của ông cố nhà mình không?","en":"Is the story of someone with the same name a story about your own great-grandfather?"}}],
          {"vi":"Chăm chú lắng nghe ông bà, bố mẹ kể chuyện và cùng người lớn xem ảnh kỉ niệm giúp bé hiểu thêm về tổ tiên một cách lễ phép và an toàn.","en":"Listening attentively to grandparents and parents and viewing old photos together respectfully and safely teaches family history."})
      ]
    },
    {
      id: "tnxh3-ul-di-tich-bao-tang", title: {"vi":"TNXH 3 · Xét kết luận, chọn cách thử: di tích, cảnh đẹp, bảo tàng","en":"Science 3 · Check a claim, choose a test: landmarks and museums"}, goal: GOAL,
      levels: [
        lv("s3-lm-tell", "Di tích và cảnh quan thiên nhiên", "Historic sites and natural places"),
        lv("s3-lm-care", "Cư xử khi tham quan", "Good manners when visiting"),
        lv("s3-mv-time", "Giờ tham quan", "Visiting times"),
        lv("s3-mv-ticket", "Tiền vé và khoản chi", "Tickets and costs")
      ],
      questions: [
        q("s3-lm-tell-tt7", "s3-landmarks", 1,
          {"vi":"Bảng ghi ai tạo ra từng phần của Động Phong Nha. Thấy có đồ do người làm, Nga xếp động vào nhóm di tích lịch sử – văn hoá, không phải cảnh thiên nhiên. Nga xếp đúng hay sai?","en":"The table shows who made each part of Phong Nha Cave. Seeing things made by people, Nga puts it with historical and cultural sites, not natural landscapes. Is she right or wrong?"},
          {"vi":"Sai, vì hang mới là cảnh chính, do tự nhiên tạo ra","en":"Wrong, because the cave is the main sight and nature made it"},
          [{"vi":"Sai, vì nơi nào có lắp đèn thì đều là cảnh thiên nhiên","en":"Wrong, because any place with lamps is a natural landscape","loi":{"vi":"Văn Miếu cũng có đèn. Vậy Văn Miếu có phải do tự nhiên tạo ra không?","en":"The Temple of Literature has lamps too. Did nature make it?"}},
            {"vi":"Đúng, vì chỗ nào có đồ con người làm thì là di tích","en":"Right, because anything people have added to is a historical site","loi":{"vi":"Bãi biển có ghế đá thì bãi biển ấy do ai tạo ra?","en":"If a beach has stone benches, who made the beach?"}},
            {"vi":"Đúng, vì động nổi tiếng và có rất đông khách đến thăm","en":"Right, because the cave is famous and has many visitors","loi":{"vi":"Vịnh Hạ Long cũng đông khách. Vịnh ấy do ai tạo ra?","en":"Ha Long Bay has many visitors too. Who made the bay?"}}],
          {"vi":"Muốn xếp nhóm, ta hỏi cảnh chính do ai tạo ra. Hang động do nước chảy qua núi đá rất lâu tạo thành, nên là cảnh thiên nhiên. Lối đi và đèn chỉ giúp khách tham quan.","en":"To sort a place, ask who made its main feature. Water flowing through rock for ages made the cave, so it is a natural landscape. Paths and lamps only help visitors."},
          {"loai":"bang","cot":[{"vi":"Phần","en":"Part"},{"vi":"Ai tạo ra","en":"Made by"}],"hang":[[{"vi":"Hang đá","en":"Rock cave"},{"vi":"Nước chảy","en":"Water"}],[{"vi":"Lối đi","en":"Paths"},{"vi":"Con người","en":"People"}],[{"vi":"Đèn","en":"Lamps"},{"vi":"Con người","en":"People"}]],"alt":{"vi":"Bảng: hang đá do nước chảy tạo ra; lối đi và đèn do con người làm.","en":"Table: the rock cave was made by water; the paths and lamps were made by people."}}),
        q("s3-lm-tell-tt8", "s3-landmarks", 3,
          {"vi":"Khi đến thăm một địa điểm mới ở tỉnh khác, muốn biết đó là di tích lịch sử – văn hoá hay cảnh quan thiên nhiên, cách tìm hiểu nào chính xác nhất?","en":"When visiting a new place in another province, which way best finds out whether it is a historical-cultural site or a natural landscape?"},
          {"vi":"Đọc bảng giới thiệu, hỏi hướng dẫn viên xem tự nhiên hay người xây","en":"Read signs and ask a guide who made the place"},
          [{"vi":"Đếm xem có bao nhiêu xe khách đậu ở ngoài cổng khu tham quan","en":"Count how many tour coaches are parked outside the entrance gate","loi":{"vi":"Cách này chỉ biết nơi đó đông hay vắng khách. Nghĩ xem yếu tố nào giúp phân biệt di tích với cảnh quan thiên nhiên.","en":"This only shows how busy the place is. Think what actually separates a historical site from a natural landscape."}},
            {"vi":"Xem giá vé vào cổng cao hay thấp rồi đoán loại địa điểm","en":"Check whether the entry ticket price is high or low to guess","loi":{"vi":"Cách này dựa vào giá tiền không liên quan đến nguồn gốc. Thử nghĩ di tích và cảnh thiên nhiên khác nhau ở ai tạo nên.","en":"Ticket price does not tell how a place was formed. Recall what makes historical sites and natural sights different."}},
            {"vi":"Chỉ chụp ảnh góc cổng rồi tự đoán, không đọc biển","en":"Snap one photo of the gate and guess without reading any sign","loi":{"vi":"Cách này dễ nhầm vì nhiều cảnh thiên nhiên cũng xây cổng chào. Tìm nguồn thông tin chính thức ngay tại địa điểm.","en":"Many natural parks also have built gates, so guessing misleads. Look for official information right at the site."}}],
          {"vi":"Đọc bảng giới thiệu và hỏi hướng dẫn viên giúp biết chính xác địa điểm đó do ông cha xây dựng gắn với lịch sử hay do thiên nhiên tạo thành.","en":"Reading information boards and asking guides reveals accurately whether ancestors built the place or nature formed it."}),
        q("s3-lm-care-tt7", "s3-landmarks", 0,
          {"vi":"Vào thăm hang động đá vôi, bạn Sơn bảo chỉ cần sờ thật nhẹ một lần vào khối nhũ đá để thử độ cứng thì chẳng làm hỏng hang động. Sơn nói đúng hay sai?","en":"Inside a limestone cave, Son says touching a stalactite very gently just once to feel how hard it is will not harm the cave. Is Son right or wrong?"},
          {"vi":"Sai, vì mồ hôi và nhiều người cùng chạm sẽ làm hỏng nhũ đá","en":"Wrong, because sweat and many visitors touching will damage the stalactites"},
          [{"vi":"Sai, vì nhũ đá mềm như đất sét nên chạm vào sẽ vỡ ngay","en":"Wrong, because stalactites are soft like clay and shatter right away","loi":{"vi":"Cách này nêu sai tính chất của nhũ đá vôi. Thử nghĩ nếu hàng nghìn khách ai cũng chạm nhẹ một lần thì điều gì xảy ra.","en":"This misstates what limestone stalactites are like. Picture thousands of visitors each touching once over the years."}},
            {"vi":"Đúng, vì một cái chạm nhẹ bằng ngón tay không thể tạo vết xước","en":"Right, because one gentle fingertip touch can never leave a scratch","loi":{"vi":"Mỗi ngày có rất nhiều khách vào hang. Nếu ai cũng chạm một lần thì sao?","en":"Many visitors enter the cave each day. What if every one of them touched it once?"}},
            {"vi":"Đúng, miễn là không bẻ gãy nhũ đá đem về nhà làm kỉ niệm","en":"Right, as long as nobody snaps a piece off to take home","loi":{"vi":"Cách này bỏ qua quy định không chạm tay trong hang động. Đối chiếu với quy tắc giữ gìn khi đi thăm hang động đá vôi.","en":"This ignores the no-touching rule in caves. Check the preservation rule for visiting limestone caves."}}],
          {"vi":"Mồ hôi và cọ xát từ tay rất nhiều du khách sẽ làm mòn, đổi màu và ngừng sự phát triển của nhũ đá rất khó khôi phục; khi thăm hang động chỉ ngắm nhìn từ đúng lối đi.","en":"Sweat and rubbing from many hands wear down and discolour fragile stalactites that take ages to form; stay on the path and look without touching."}),
        q("s3-lm-care-tt8", "s3-landmarks", 2,
          {"vi":"Biểu đồ ghi số mảnh rác rơi ở ba nơi trong khu di tích (giả sử). Bãi cỏ sắp có thêm thùng rác. Muốn biết thùng mới có làm bớt rác không, nên đếm thế nào?","en":"The chart shows litter found in three places at a heritage site (made up). The lawn will soon get more bins. To find out whether they cut down litter, how should it be counted?"},
          {"vi":"Đếm ở bãi cỏ trước và sau khi đặt, lúc đông khách như nhau","en":"Count on the lawn before and after, on days that are equally busy"},
          [{"vi":"Đếm cả ba nơi sau khi đặt rồi xem nơi nào ít nhất","en":"Count all three places once afterwards and see which has least","loi":{"vi":"Cần so bãi cỏ với hồ nước, hay so bãi cỏ lúc trước với lúc sau?","en":"Should you compare the lawn with the pond, or the lawn before with the lawn after?"}},
            {"vi":"Đếm trước vào ngày lễ đông, đếm sau vào ngày vắng","en":"Count before on a busy holiday and after on a quiet day","loi":{"vi":"Ngày vắng khách ít rác hơn là nhờ thùng mới hay nhờ ít người?","en":"Is a quiet day cleaner because of the bins or because of fewer people?"}},
            {"vi":"Đếm trước và sau ở cổng, nơi không có thùng mới","en":"Count before and after at the gate, where no bin was added","loi":{"vi":"Thùng mới đặt ở đâu? Rác ở cổng có cho biết điều đó không?","en":"Where are the new bins? Would litter at the gate tell you about them?"}}],
          {"vi":"Đếm đúng chỗ đặt thùng, trước và sau, vào những ngày đông khách như nhau. Khi đó nếu rác ít đi thì mới có thể nghĩ là nhờ thùng mới.","en":"Count where the bins are, before and after, on equally busy days. Then, if there is less litter, the new bins are a likely reason."},
          {"loai":"cot","donVi":{"vi":"mảnh","en":"pieces"},"vach":5,"cot":[{"so":10,"nhan":{"vi":"Cổng","en":"Gate"}},{"so":40,"nhan":{"vi":"Bãi cỏ","en":"Lawn"}},{"so":20,"nhan":{"vi":"Hồ nước","en":"Pond"}}],"alt":{"vi":"Biểu đồ cột số mảnh rác rơi ở ba nơi trong di tích: Cổng 10 mảnh, Bãi cỏ 40 mảnh, Hồ nước 20 mảnh.","en":"Bar chart of dropped litter in a heritage site: Gate 10, Lawn 40, Pond 20 pieces."}}),
        q("s3-mv-time-tt7", "s3-museum-visit", 2,
          {"vi":"Bảo tàng nghỉ trưa từ 11 giờ 15 sáng. Cả nhà rời nhà buổi sáng theo giờ đồng hồ, xe chạy hết 40 phút. Bo nói đến lúc 11 giờ 10 nên kịp vào xem. Bo tính có hợp lí không?","en":"The museum closes for lunch at 11:15 a.m. The family leaves at the morning clock time and drives 40 minutes. Bo says they arrive at 11:10 in time to enter. Is Bo's calculation reasonable?"},
          {"vi":"Không hợp lí, vì đến nơi lúc 11 giờ 20, đã quá giờ nghỉ","en":"Unreasonable, arriving at 11:20 is past the lunch break"},
          [{"vi":"Không hợp lí, vì 10 giờ 80 vẫn chưa tới 11 giờ","en":"Unreasonable, because arriving at 10:80 is not even 11 o'clock yet","loi":{"vi":"Cách này chưa đổi 80 phút sang giờ và phút. Nhớ 1 giờ bằng 60 phút, thử tách 80 phút thành 60 phút cộng mấy phút.","en":"This has not converted 80 minutes into hours and minutes. Since 1 hour is 60 minutes, split 80 into 60 plus the rest."}},
            {"vi":"Hợp lí, vì 10 giờ 40 cộng 40 phút đúng bằng 11 giờ 10","en":"Reasonable, because 10:40 plus 40 minutes equals exactly 11:10 a.m.","loi":{"vi":"Từ 10 giờ 40 thêm mấy phút thì tới 11 giờ? Trong 40 phút còn lại mấy phút nữa?","en":"How many minutes from 10:40 to 11:00? How many of the 40 minutes are left after that?"}},
            {"vi":"Hợp lí, vì rời nhà lúc 10 giờ 40 trước 11 giờ 15","en":"Reasonable, because leaving at 10:40 is still before the 11:15 break","loi":{"vi":"Cách này so giờ xuất phát mà quên cộng 40 phút đi đường. Cộng thêm thời gian xe chạy rồi mới so với 11 giờ 15.","en":"This compares departure time without adding the 40-minute drive. Add travel time first before checking 11:15."}}],
          {"vi":"Đồng hồ chỉ 10 giờ 40 phút. Cộng 40 phút: thêm 20 phút tới 11 giờ 00, thêm 20 phút nữa là 11 giờ 20 phút, đã quá giờ nghỉ trưa 11 giờ 15 nên không kịp vào ngay.","en":"The clock shows 10:40. Adding 40 minutes: 20 minutes reaches 11:00, plus 20 more gives 11:20, which is past the 11:15 lunch break."},
          {"loai":"dong-ho","mat":[{"gio":10,"phut":40,"nhan":{"vi":"Rời nhà","en":"Leave home"}}],"alt":{"vi":"Một mặt đồng hồ buổi sáng ghi Rời nhà lúc 10 giờ 40 phút.","en":"One morning clock face labelled Leave home at 10:40."}}),
        q("s3-mv-time-tt8", "s3-museum-visit", 0,
          {"vi":"Đồng hồ chỉ giờ buổi sáng lớp 3B vào cổng bảo tàng. Cả lớp tham quan trong 55 phút. Cách tính nào đúng để tìm giờ ra khỏi cổng mà không bị nhầm mốc 60 phút?","en":"The clock shows the morning time Class 3B enters a museum. The visit lasts 55 minutes. Which method avoids errors across 60 minutes when finding the exit time?"},
          {"vi":"Tách 55 phút thành 40 và 15: lên 9 giờ rồi cộng 15 phút","en":"Split 55 into 40 and 15: reach 9:00 then add 15 minutes"},
          [{"vi":"Cộng 20 với 55 được 75 rồi viết ngay thành 9 giờ 05 phút","en":"Add 20 plus 55 to get 75 and write 9:05 straight away","loi":{"vi":"Cách này đổi 75 phút sang giờ bị lệch 10 phút. Lấy 75 trừ 60 xem còn dư đúng mấy phút.","en":"This converts 75 minutes with a 10-minute slip. Subtract 60 from 75 to see how many minutes remain."}},
            {"vi":"Giữ nguyên 8 giờ, cộng 20 với 55 thành 8 giờ 75 phút sáng","en":"Keep 8 hours and add 20 plus 55 to write 8:75 a.m.","loi":{"vi":"Cách này để số phút lớn hơn 60 chưa đổi sang giờ. Nhớ trên đồng hồ tối đa 60 phút sẽ nhảy sang giờ tiếp theo.","en":"This leaves minutes above 60 unconverted. On a clock, every 60 minutes turns into the next hour."}},
            {"vi":"Lấy 55 trừ 20 được 35 rồi ghi 8 giờ 35","en":"Subtract 20 from 55 to get 35 and write 8:35 a.m.","loi":{"vi":"Cách này làm phép trừ thay vì cộng thêm thời gian tham quan. Chỉ tay theo chiều kim đồng hồ quay tiến từ 8 giờ 20.","en":"This subtracts instead of adding visit length. Trace clockwise forwards from 8:20 on the clock face."}}],
          {"vi":"Từ 8 giờ 20 phút cần thêm 40 phút để tròn 9 giờ 00; tách 55 = 40 + 15 nên giờ ra cổng là 9 giờ 15 phút sáng.","en":"From 8:20, 40 minutes brings the time to 9:00; splitting 55 = 40 + 15 gives an exit time of 9:15 a.m."},
          {"loai":"dong-ho","mat":[{"gio":8,"phut":20,"nhan":{"vi":"Vào cổng","en":"Enter"}}],"alt":{"vi":"Một mặt đồng hồ buổi sáng ghi Vào cổng lúc 8 giờ 20 phút.","en":"One morning clock face labelled Enter at 8:20."}}),
        q("s3-mv-ticket-tt7", "s3-museum-visit", 3,
          {"vi":"Nhìn bảng giá vé bảo tàng. Mẹ mua 1 vé người lớn và 2 vé trẻ em rồi đưa tờ 100 000 đồng. Mai tính mẹ sẽ nhận lại 45 000 đồng tiền thừa. Mai tính có hợp lí không?","en":"Look at the museum ticket table. Mum buys 1 adult ticket and 2 child tickets and pays with 100 000 dong. Mai figures Mum gets 45 000 dong change. Is Mai's figure reasonable?"},
          {"vi":"Hợp lí, vì tổng vé 55 000 đồng nên còn thừa 45 000 đồng","en":"Reasonable, because tickets cost 55 000 dong leaving 45 000 dong change"},
          [{"vi":"Hợp lí, vì 25 000 cộng 15 000 gần bằng 45 000 đồng","en":"Reasonable, because 25 000 plus 15 000 is close to 45 000 dong","loi":{"vi":"45 000 đồng là tiền thừa hay tiền vé? Mẹ mua mấy vé trẻ em?","en":"Is 45 000 the change or the ticket cost? How many child tickets does Mum buy?"}},
            {"vi":"Không hợp lí, vì tổng vé 65 000 đồng, thừa 35 000 đồng","en":"Unreasonable, because tickets cost 65 000 dong leaving 35 000 dong change","loi":{"vi":"Cách này nhầm số lượng vé người lớn và trẻ em. Đọc lại đề xem mẹ mua mấy vé 25 000 và mấy vé 15 000.","en":"This swapped adult and child ticket counts. Re-read how many 25 000 and 15 000 tickets Mum bought."}},
            {"vi":"Không hợp lí, vì 100 000 trừ 55 000 ra 55 000 đồng","en":"Unreasonable, because 100 000 minus 55 000 equals 55 000 dong","loi":{"vi":"Cách này trừ có nhớ bị lệch một chục nghìn. Thử lấy 55 000 cộng lại với 55 000 xem có vượt 100 000 không.","en":"This slipped by ten thousand when borrowing. Add 55 000 plus 55 000 to see if it exceeds 100 000."}}],
          {"vi":"Tiền vé là 25 000 + 15 000 × 2 = 25 000 + 30 000 = 55 000 đồng. Đưa 100 000 đồng sẽ nhận lại 100 000 − 55 000 = 45 000 đồng, nên Mai tính đúng.","en":"Tickets cost 25 000 + 15 000 × 2 = 55 000 dong. Paying 100 000 dong returns 100 000 − 55 000 = 45 000 dong change, so Mai is right."},
          {"loai":"bang","cot":[{"vi":"Loại vé","en":"Ticket"},{"vi":"Giá (đồng)","en":"Price (VND)"}],"hang":[[{"vi":"Người lớn","en":"Adult"},"25 000"],[{"vi":"Trẻ em","en":"Child"},"15 000"]],"alt":{"vi":"Bảng 2 cột giá vé bảo tàng giả sử: Người lớn 25 000 đồng, Trẻ em 15 000 đồng.","en":"Two-column table of made-up museum ticket prices: Adult 25 000 dong, Child 15 000 dong."}}),
        q("s3-mv-ticket-tt8", "s3-museum-visit", 1,
          {"vi":"Tối nay cả nhà chuẩn bị đi thăm một khu di tích ở xa vào sáng mai. Kiểm tra thông tin nào trước ở nhà giúp mang đủ tiền vé và không đến trúng giờ nghỉ?","en":"Tonight a family prepares to visit a distant heritage site tomorrow morning. Which check at home ensures enough ticket money and avoids arriving during a closed break?"},
          {"vi":"Tra giờ mở cửa, giờ nghỉ trưa và giá vé của đúng di tích","en":"Check opening hours, lunch breaks, and ticket prices for that site"},
          [{"vi":"Hỏi giá vé bảo tàng khác gần nhà rồi mang y hệt","en":"Ask ticket prices at a different nearby museum and bring the same","loi":{"vi":"Cách này dùng giá của nơi khác cho điểm đến mới. Nghĩ xem mỗi di tích có cùng giá vé và giờ nghỉ giống nhau không.","en":"This uses another place's prices for a new destination. Think whether every heritage site has identical fees and hours."}},
            {"vi":"Chỉ đếm số người trong đoàn mà không xem giá vé hay giờ mở","en":"Count only the people going without checking ticket prices or hours","loi":{"vi":"Cách này mới có số người mà thiếu giá từng vé và giờ đóng mở cửa. Đối chiếu với hai mục tiêu trong câu hỏi.","en":"This gives group size but lacks prices and opening times. Match both goals stated in the question."}},
            {"vi":"Xem ảnh khu di tích để biết cảnh ở đó có đẹp không","en":"Look at photos of the site to see how pretty it is","loi":{"vi":"Ảnh đẹp có cho biết giá vé và giờ nghỉ không?","en":"Do pretty photos tell you the ticket price and the closing times?"}}],
          {"vi":"Tra trước giờ mở cửa, giờ nghỉ trưa và giá vé của đúng khu di tích sắp đến giúp tính đủ tiền vé và chọn giờ xuất phát hợp lí.","en":"Checking that specific site's opening times, lunch break, and ticket prices ensures enough money and a smooth arrival."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { tnxh3: KL.tnxh3UocLuong4Drills };
})(typeof window === 'undefined' ? globalThis : window);
