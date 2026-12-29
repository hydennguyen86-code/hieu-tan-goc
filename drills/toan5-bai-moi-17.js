/* Bộ luyện Toán 5 cho các bài mới, phần 17: 4 kĩ năng, mỗi kĩ năng 4 câu thêm (de3, de4 hiểu và dùng; tt3, tt4 đời thực, đổi một điều), tiếp theo các phần trước.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m5-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop45-bai-moi-15.test.js.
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
    var kind = /đúng chưa/.test(prompt.vi) ? 'find-error' : /Nếu /.test(prompt.vi) ? 'what-if' : /-tt\d$/.test(id) ? 'real-world' : /\d/.test(right.vi) ? 'compute' : 'explain';
    var x = { id: id, type: 'mcq', kind: kind, level: id.replace(/-(de|tt)\d$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 4 }; }
  var GOAL = { vi: 'Mỗi kĩ năng 4 câu: hiểu, dùng, gặp ngoài đời và đổi một điều.', en: 'Four questions per skill: understand, use, real life, and change one thing.' };

  KL.toan5BaiMoi17Drills = [
    {
      id: "toan5-bm-so-do-thap-phan-2", title: {"vi":"Toán 5 · Số đo viết bằng số thập phân (thêm)","en":"Maths 5 · Measures as decimals (more)"}, goal: GOAL,
      levels: [
        lv("m5-md-convert", "Đổi số đo sang số thập phân", "Write measures as decimals"),
        lv("m5-md-apply", "Đổi đơn vị rồi giải", "Change units, then solve")
      ],
      questions: [
        q("m5-md-convert-de3", "m5-measure-decimals", 1,
          {"vi":"Bảng ghi cách bốn bạn viết lại số đo. Bạn nào viết đúng?","en":"The table shows how four children rewrote a measure. Who is right?"},
          {"vi":"Bình","en":"Binh"},
          [{"vi":"An","en":"An","loi":{"vi":"1 m² bằng 10 dm² hay 100 dm²? Khác với mét ở chỗ nào?","en":"Is 1 m² equal to 10 dm² or 100 dm²? How is that different from metres?"}},
            {"vi":"Chi","en":"Chi","loi":{"vi":"50 dm² là một nửa của 1 m². Số thập phân viết ra có bằng nửa mét vuông không?","en":"50 dm² is half of 1 m². Does the decimal show half a square metre?"}},
            {"vi":"Dũng","en":"Dung","loi":{"vi":"5 cm là mấy phần của 1 m? Con viết phân số ra trước.","en":"What fraction of 1 m is 5 cm? Write the fraction first."}}],
          {"vi":"1 m = 10 dm nên 5 dm = 0,5 m, và 3 m 5 dm = 3,5 m. Các bạn kia phải viết: 3 m² 5 dm² = 3,05 m²; 3 m² 50 dm² = 3,5 m²; 3 m 5 cm = 3,05 m.","en":"1 m = 10 dm, so 5 dm = 0.5 m and 3 m 5 dm = 3.5 m. The others should be 3 m² 5 dm² = 3.05 m², 3 m² 50 dm² = 3.5 m² and 3 m 5 cm = 3.05 m."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Child"},{"vi":"Số đo","en":"Measure"},{"vi":"Viết lại","en":"Rewritten"}],"hang":[["An","3 m² 5 dm²",{"vi":"3,5 m²","en":"3.5 m²"}],[{"vi":"Bình","en":"Binh"},"3 m 5 dm",{"vi":"3,5 m","en":"3.5 m"}],["Chi","3 m² 50 dm²",{"vi":"3,05 m²","en":"3.05 m²"}],[{"vi":"Dũng","en":"Dung"},"3 m 5 cm",{"vi":"3,5 m","en":"3.5 m"}]],"alt":{"vi":"Bảng: An viết 3 m² 5 dm² là 3,5 m²; Bình viết 3 m 5 dm là 3,5 m; Chi viết 3 m² 50 dm² là 3,05 m²; Dũng viết 3 m 5 cm là 3,5 m.","en":"Table: An writes 3 m² 5 dm² as 3.5 m²; Binh writes 3 m 5 dm as 3.5 m; Chi writes 3 m² 50 dm² as 3.05 m²; Dung writes 3 m 5 cm as 3.5 m."}}),
        q("m5-md-convert-de4", "m5-measure-decimals", 3,
          {"vi":"Công thức làm bánh ghi: nướng 1,25 giờ. Đồng hồ hẹn giờ của lò chỉ đặt được theo phút. Phải đặt bao nhiêu phút?","en":"A recipe says: bake for 1.25 hours. The oven timer only takes minutes. How many minutes should it be set to?"},
          {"vi":"75 phút","en":"75 minutes"},
          [{"vi":"125 phút","en":"125 minutes","loi":{"vi":"Cách này coi 1 giờ là 100 phút. Một giờ có mấy phút?","en":"This treats 1 hour as 100 minutes. How many minutes are in an hour?"}},
            {"vi":"85 phút","en":"85 minutes","loi":{"vi":"Cách này đọc phần thập phân thành 25 phút. 0,25 giờ là một phần mấy của giờ?","en":"This reads the decimal part as 25 minutes. What fraction of an hour is 0.25?"}},
            {"vi":"65 phút","en":"65 minutes","loi":{"vi":"Phần lẻ là 0,25 giờ. Con lấy 60 phút chia làm bốn phần xem.","en":"The extra part is 0.25 hours. Try splitting 60 minutes into four."}}],
          {"vi":"0,25 giờ = 0,25 × 60 = 15 phút, nên 1,25 giờ = 60 + 15 = 75 phút. Giờ và phút đổi theo 60, không theo 100.","en":"0.25 hours = 0.25 × 60 = 15 minutes, so 1.25 hours = 60 + 15 = 75 minutes. Hours and minutes change by 60, not 100."}),
        q("m5-md-convert-tt3", "m5-measure-decimals", 0,
          {"vi":"Bảng ghi khối lượng ba món đồ. Số của chồng sách chỉ còn đọc được các chữ số 1, 2, 5 theo thứ tự ấy, dấu phẩy đã mờ. Chồng sách nặng hơn từ điển và nhẹ hơn cặp. Chồng sách nặng bao nhiêu?","en":"The table gives the mass of three things. For the books, only the digits 1, 2, 5 can be read, in that order; the decimal point has faded. The books are heavier than the dictionary and lighter than the bag. What is their mass?"},
          {"vi":"1,25 kg","en":"1.25 kg"},
          [{"vi":"0,125 kg","en":"0.125 kg","loi":{"vi":"Con so số này với khối lượng quyển từ điển.","en":"Compare this with the mass of the dictionary."}},
            {"vi":"12,5 kg","en":"12.5 kg","loi":{"vi":"Con so số này với khối lượng chiếc cặp.","en":"Compare this with the mass of the bag."}},
            {"vi":"125 kg","en":"125 kg","loi":{"vi":"Chồng sách có nặng hơn cả một người lớn không?","en":"Could a pile of books be heavier than an adult?"}}],
          {"vi":"Đặt dấu phẩy vào các chữ số 1, 2, 5 thì chỉ có 1,25 nằm giữa 0,85 và 2,4. Dấu phẩy dời một chỗ là số đo gấp hoặc kém 10 lần.","en":"Of the ways to place the point in 1, 2, 5, only 1.25 is between 0.85 and 2.4. Moving the point one place makes the measure 10 times bigger or smaller."},
          {"loai":"bang","cot":[{"vi":"Đồ vật","en":"Thing"},{"vi":"Khối lượng","en":"Mass"}],"hang":[[{"vi":"Từ điển","en":"Dictionary"},{"vi":"0,85 kg","en":"0.85 kg"}],[{"vi":"Chồng sách","en":"Books"},"?"],[{"vi":"Chiếc cặp","en":"Bag"},{"vi":"2,4 kg","en":"2.4 kg"}]],"alt":{"vi":"Bảng khối lượng: từ điển 0,85 kg; chồng sách chưa rõ; chiếc cặp 2,4 kg.","en":"Mass table: dictionary 0.85 kg; books unknown; bag 2.4 kg."}}),
        q("m5-md-convert-tt4", "m5-measure-decimals", 2,
          {"vi":"Can dầu ăn chứa 8,04 l. Người ghi sổ bỏ sót số 0, viết thành 8,4 l. Sổ ghi nhiều hơn thật bao nhiêu mi-li-lít?","en":"A can holds 8.04 l of cooking oil. The person keeping the record left out the 0 and wrote 8.4 l. How many millilitres too many is that?"},
          {"vi":"360 ml","en":"360 ml"},
          [{"vi":"36 ml","en":"36 ml","loi":{"vi":"0,36 l đổi ra mi-li-lít thì nhân với mấy?","en":"To change 0.36 l to millilitres, what do you multiply by?"}},
            {"vi":"400 ml","en":"400 ml","loi":{"vi":"Đây là phần lẻ của số ghi trong sổ. Trong can thật cũng có một phần lẻ.","en":"This is the extra part in the record. The real can has an extra part too."}},
            {"vi":"40 ml","en":"40 ml","loi":{"vi":"Đây là phần lẻ có thật trong can. Đề hỏi sổ ghi thừa bao nhiêu.","en":"This is the real extra part in the can. The question asks how much too many."}}],
          {"vi":"8,4 − 8,04 = 0,36 l = 360 ml. Hay đổi trước: 8,4 l là 8 l 400 ml, còn 8,04 l là 8 l 40 ml.","en":"8.4 − 8.04 = 0.36 l = 360 ml. Or change first: 8.4 l is 8 l 400 ml, but 8.04 l is 8 l 40 ml."}),
        q("m5-md-apply-de3", "m5-measure-decimals", 2,
          {"vi":"Ba bạn cùng đo chiều dài một tấm bảng rồi ghi như trong bảng. Chỉ có một bạn ghi nhầm. Bạn ấy phải sửa thế nào?","en":"Three children measure the same board and write the lengths in the table. Only one of them made a mistake. How should it be put right?"},
          {"vi":"Châu sửa thành 18,5 dm","en":"Chau should write 18.5 dm"},
          [{"vi":"Châu sửa thành 1,85 dm","en":"Chau should write 1.85 dm","loi":{"vi":"1,85 dm dài chừng một gang tay. Tấm bảng có ngắn vậy không?","en":"1.85 dm is about one hand span. Is the board that short?"}},
            {"vi":"Bình sửa thành 1 850 cm","en":"Binh should write 1 850 cm","loi":{"vi":"1 m bằng 100 cm hay 1 000 cm? Con đổi 1,85 m xem.","en":"Is 1 m equal to 100 cm or 1 000 cm? Change 1.85 m."}},
            {"vi":"An sửa thành 18,05 m","en":"An should write 18.05 m","loi":{"vi":"Con đổi cả ba số ra xăng-ti-mét. Hai số nào khớp nhau?","en":"Change all three to centimetres. Which two match?"}}],
          {"vi":"1,85 m = 185 cm nên An và Bình khớp nhau. 18,05 dm = 180,5 cm, lệch hẳn. 185 cm = 18,5 dm.","en":"1.85 m = 185 cm, so An and Binh agree. 18.05 dm = 180.5 cm, which does not match. 185 cm = 18.5 dm."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Child"},{"vi":"Số đo","en":"Length"}],"hang":[["An",{"vi":"1,85 m","en":"1.85 m"}],[{"vi":"Bình","en":"Binh"},"185 cm"],[{"vi":"Châu","en":"Chau"},{"vi":"18,05 dm","en":"18.05 dm"}]],"alt":{"vi":"Bảng số đo: An 1,85 m; Bình 185 cm; Châu 18,05 dm.","en":"Table of lengths: An 1.85 m; Binh 185 cm; Chau 18.05 dm."}}),
        q("m5-md-apply-de4", "m5-measure-decimals", 0,
          {"vi":"Cuộn ruy băng dài 3,5 m. Cô cắt 4 đoạn, mỗi đoạn 75 cm. Phần còn lại có cắt được thêm một đoạn như thế không?","en":"A roll of ribbon is 3.5 m long. A teacher cuts 4 pieces of 75 cm. Can one more piece like that be cut from what is left?"},
          {"vi":"Không, còn thiếu 25 cm","en":"No, it is 25 cm too short"},
          [{"vi":"Không, còn thiếu 50 cm","en":"No, it is 50 cm too short","loi":{"vi":"50 cm là phần còn lại hay phần còn thiếu?","en":"Is 50 cm what is left or what is missing?"}},
            {"vi":"Được, còn thừa 50 cm","en":"Yes, with 50 cm to spare","loi":{"vi":"Con so phần còn lại với 75 cm.","en":"Compare what is left with 75 cm."}},
            {"vi":"Được, vừa hết cuộn","en":"Yes, it uses up the roll","loi":{"vi":"Năm đoạn như thế dài tất cả bao nhiêu?","en":"How long are five such pieces in all?"}}],
          {"vi":"4 đoạn dài 75 × 4 = 300 cm = 3 m. Còn 3,5 − 3 = 0,5 m = 50 cm, chưa đủ 75 cm, thiếu 25 cm.","en":"4 pieces take 75 × 4 = 300 cm = 3 m. That leaves 3.5 − 3 = 0.5 m = 50 cm, which is 25 cm less than 75 cm."}),
        q("m5-md-apply-tt3", "m5-measure-decimals", 3,
          {"vi":"Cửa phòng rộng 0,92 m. Chiếc tủ rộng 85 cm, hai bên hông đều bọc xốp dày 4 cm để khỏi trầy. Khiêng tủ thẳng qua cửa có lọt không?","en":"A doorway is 0.92 m wide. A cabinet is 85 cm wide, with 4 cm of foam on both sides so it does not get scratched. Will it go straight through?"},
          {"vi":"Không, rộng quá 1 cm","en":"No, it is 1 cm too wide"},
          [{"vi":"Có, còn dư 3 cm","en":"Yes, with 3 cm to spare","loi":{"vi":"Xốp bọc ở mấy bên hông tủ?","en":"On how many sides of the cabinet is there foam?"}},
            {"vi":"Có, còn dư 7 cm","en":"Yes, with 7 cm to spare","loi":{"vi":"Lúc qua cửa, lớp xốp có chiếm chỗ không?","en":"Does the foam take up room in the doorway?"}},
            {"vi":"Không, rộng quá 9 cm","en":"No, it is 9 cm too wide","loi":{"vi":"Xốp ở mặt trước và mặt sau tủ có làm tủ rộng thêm không?","en":"Would foam on the front and back make it any wider?"}}],
          {"vi":"0,92 m = 92 cm. Tủ và xốp rộng 85 + 4 + 4 = 93 cm, hơn cửa 1 cm.","en":"0.92 m = 92 cm. The cabinet with foam is 85 + 4 + 4 = 93 cm wide, 1 cm more than the doorway."}),
        q("m5-md-apply-tt4", "m5-measure-decimals", 1,
          {"vi":"Can có 2,4 l nước, rót đầy hai bình, mỗi bình 650 ml. Khang tính số nước còn lại như trong sơ đồ. Bài làm của Khang đúng chưa? Nếu chưa thì sai từ bước nào?","en":"A can has 2.4 l of water. It fills two jugs of 650 ml each. Khang works out what is left, as shown. Is Khang’s work right? If not, which step goes wrong first?"},
          {"vi":"Sai từ bước 1","en":"It goes wrong at step 1"},
          [{"vi":"Đúng cả ba bước","en":"All three steps are right","loi":{"vi":"Hai bình đều hơn nửa lít. Vậy trong can còn được hơn 2 l không?","en":"Each jug holds more than half a litre. Could there still be over 2 l in the can?"}},
            {"vi":"Sai từ bước 2","en":"It goes wrong at step 2","loi":{"vi":"Con nhân đôi đúng số mà Khang đang dùng xem có khớp không.","en":"Double the number Khang is using. Does it match?"}},
            {"vi":"Sai từ bước 3","en":"It goes wrong at step 3","loi":{"vi":"Con lấy 2,4 trừ đúng số Khang vừa tìm được.","en":"Take the number Khang just found away from 2.4."}}],
          {"vi":"650 ml = 650 : 1 000 = 0,65 l. Hai bình chứa 1,3 l, nên trong can còn 2,4 − 1,3 = 1,1 l.","en":"650 ml = 650 ÷ 1 000 = 0.65 l. Two jugs hold 1.3 l, so 2.4 − 1.3 = 1.1 l is left in the can."},
          {"loai":"day","o":[{"vi":"650 ml là 0,065 l","en":"650 ml is 0.065 l"},{"vi":"Hai bình chứa 0,13 l","en":"Two jugs hold 0.13 l"},{"vi":"Can còn 2,27 l","en":"2.27 l is left"}],"alt":{"vi":"Sơ đồ ba bước làm của Khang: 650 ml là 0,065 l; tiếp theo Hai bình chứa 0,13 l; tiếp theo Can còn 2,27 l.","en":"Three-step chain of Khang’s work: 650 ml is 0.065 l; then Two jugs hold 0.13 l; then 2.27 l is left."}})
      ]
    },
    {
      id: "toan5-bm-tung-nhieu-lan-2", title: {"vi":"Toán 5 · Tung nhiều lần (thêm)","en":"Maths 5 · Many trials (more)"}, goal: GOAL,
      levels: [
        lv("m5-rc-ratio", "Tỉ số số lần ra", "The ratio of results"),
        lv("m5-rc-variation", "Vì sao mỗi lượt một khác", "Why rounds differ")
      ],
      questions: [
        q("m5-rc-ratio-de3", "m5-repeat-count", 1,
          {"vi":"Lan rút một viên bi rồi bỏ lại, làm 40 lần. Số của bi xanh trong bảng bị mờ. Tỉ số số lần ra bi xanh so với tổng số lần rút là bao nhiêu?","en":"Lan takes out a marble and puts it back, 40 times in all. In the table, the number for blue has faded. What is the ratio of blue to all the draws?"},
          {"vi":"14/40","en":"14/40"},
          [{"vi":"26/40","en":"26/40","loi":{"vi":"26 là số lần của những màu nào?","en":"Which colours does 26 stand for?"}},
            {"vi":"14/26","en":"14/26","loi":{"vi":"26 có phải là tất cả các lần rút không?","en":"Is 26 all of the draws?"}},
            {"vi":"11/40","en":"11/40","loi":{"vi":"Đây là số lần của màu nào trong bảng?","en":"Which colour in the table does this belong to?"}}],
          {"vi":"Bi xanh ra 40 − 15 − 11 = 14 lần, nên tỉ số là 14/40. Luôn so với tổng số lần, không so với các màu kia.","en":"Blue came up 40 − 15 − 11 = 14 times, so the ratio is 14/40. Always compare with all the draws, not with the other colours."},
          {"loai":"bang","cot":[{"vi":"Màu bi","en":"Colour"},{"vi":"Số lần","en":"Times"}],"hang":[[{"vi":"Đỏ","en":"Red"},"15"],[{"vi":"Vàng","en":"Yellow"},"11"],[{"vi":"Xanh","en":"Blue"},"?"]],"alt":{"vi":"Bảng số lần rút: đỏ 15, vàng 11, xanh chưa rõ.","en":"Table of draws: red 15, yellow 11, blue unknown."}}),
        q("m5-rc-ratio-de4", "m5-repeat-count", 3,
          {"vi":"Một khối gỗ có mặt tròn và mặt vuông. Tung 35 lần thì tỉ số ra mặt tròn là 3/7, các lần khác đều ra mặt vuông. Mặt vuông ra bao nhiêu lần?","en":"A wooden block has a round face and a square face. In 35 tosses, the ratio for the round face is 3/7, and all the others land on the square face. How many times is it square?"},
          {"vi":"20 lần","en":"20 times"},
          [{"vi":"15 lần","en":"15 times","loi":{"vi":"Đây là số lần ra mặt nào?","en":"Which face does this belong to?"}},
            {"vi":"5 lần","en":"5 times","loi":{"vi":"Đây là một phần trong 7 phần. Mặt vuông chiếm mấy phần?","en":"This is one part out of 7. How many parts are square?"}},
            {"vi":"28 lần","en":"28 times","loi":{"vi":"Cách này lấy 35 trừ 7. Số 7 ở đây là số lần hay số phần?","en":"This takes 7 from 35. Is 7 a number of tosses or of parts?"}}],
          {"vi":"35 : 7 = 5 lần cho mỗi phần. Mặt vuông chiếm 7 − 3 = 4 phần, tức là 5 × 4 = 20 lần.","en":"35 ÷ 7 = 5 tosses for each part. The square face takes 7 − 3 = 4 parts, which is 5 × 4 = 20 times."}),
        q("m5-rc-ratio-tt3", "m5-repeat-count", 0,
          {"vi":"Bảng ghi số quả vào rổ của ba tổ. Hai tổ nào có tỉ số ném vào bằng nhau?","en":"The table shows how many balls three teams got into the basket. Which two teams have the same ratio?"},
          {"vi":"Tổ 1 và Tổ 2","en":"Teams 1 and 2"},
          [{"vi":"Tổ 1 và Tổ 3","en":"Teams 1 and 3","loi":{"vi":"Con viết hai tỉ số thành phần trăm rồi so.","en":"Write both ratios as percentages and compare."}},
            {"vi":"Tổ 2 và Tổ 3","en":"Teams 2 and 3","loi":{"vi":"Số quả vào gần bằng nhau, nhưng hai tổ có ném cùng số quả không?","en":"They got nearly the same number in, but did they throw the same number?"}},
            {"vi":"Không có hai tổ nào","en":"No two teams","loi":{"vi":"Số vào khác nhau, số ném cũng khác nhau. Con thử rút gọn từng tỉ số.","en":"The numbers are all different, but try making each ratio simpler."}}],
          {"vi":"6/20 = 3/10 và 9/30 = 3/10, tức là cùng 30%. Tổ 3 là 8/25 = 32%. Số lần khác nhau mà tỉ số vẫn có thể bằng nhau.","en":"6/20 = 3/10 and 9/30 = 3/10, so both are 30%. Team 3 is 8/25 = 32%. The numbers can differ and the ratio still be the same."},
          {"loai":"bang","cot":[{"vi":"Tổ","en":"Team"},{"vi":"Vào rổ","en":"In"},{"vi":"Đã ném","en":"Throws"}],"hang":[["1","6","20"],["2","9","30"],["3","8","25"]],"alt":{"vi":"Bảng: Tổ 1 vào 6 trong 20 quả; Tổ 2 vào 9 trong 30 quả; Tổ 3 vào 8 trong 25 quả.","en":"Table: Team 1 gets 6 of 20 in; Team 2 gets 9 of 30; Team 3 gets 8 of 25."}}),
        q("m5-rc-ratio-tt4", "m5-repeat-count", 2,
          {"vi":"Đợt đầu Minh quay 20 lần, được 8 lần xanh. Đợt sau quay 30 lần, được 7 lần xanh. Minh gộp hai đợt như trong sơ đồ. Bài làm của Minh đúng chưa? Nếu chưa thì sai từ bước nào?","en":"First Minh spins 20 times and gets blue 8 times. Then Minh spins 30 times and gets blue 7 times. Minh joins the two rounds, as shown. Is Minh’s work right? If not, which step goes wrong first?"},
          {"vi":"Sai từ bước 2","en":"It goes wrong at step 2"},
          [{"vi":"Đúng cả ba bước","en":"All three steps are right","loi":{"vi":"Nếu gần một nửa số lần là xanh, thì mỗi đợt có được gần một nửa không?","en":"If about half of all spins are blue, was each round about half?"}},
            {"vi":"Sai từ bước 1","en":"It goes wrong at step 1","loi":{"vi":"Con cộng lại số lần xanh của hai đợt.","en":"Add the blue spins of the two rounds again."}},
            {"vi":"Sai từ bước 3","en":"It goes wrong at step 3","loi":{"vi":"Con viết tỉ số từ hai số Minh đang có xem đúng chưa.","en":"Write the ratio from the two numbers Minh has. Does it match?"}}],
          {"vi":"Gộp số lần xanh thì phải gộp cả số lần quay: 20 + 30 = 50. Tỉ số đúng là 15/50 = 30%.","en":"If you join the blue spins, you must join all the spins too: 20 + 30 = 50. The right ratio is 15/50 = 30%."},
          {"loai":"day","o":[{"vi":"Có 8 + 7 = 15 lần xanh","en":"Blue: 8 + 7 = 15 times"},{"vi":"Tổng số lần quay là 30","en":"All the spins: 30"},{"vi":"Tỉ số là 15/30","en":"The ratio is 15/30"}],"alt":{"vi":"Sơ đồ ba bước làm của Minh: Có 8 + 7 = 15 lần xanh; tiếp theo Tổng số lần quay là 30; tiếp theo Tỉ số là 15/30.","en":"Three-step chain of Minh’s work: Blue: 8 + 7 = 15 times; then All the spins: 30; then The ratio is 15/30."}}),
        q("m5-rc-variation-de3", "m5-repeat-count", 2,
          {"vi":"Trong hộp kín có 5 thẻ, không ai biết vẽ gì. Rút một thẻ rồi trả lại, cả 10 lần đều ra hình sao. Điều nào chắc chắn đúng?","en":"A closed box has 5 cards, and nobody knows what is on them. One card is taken out and put back 10 times, and it is a star every time. What is certain?"},
          {"vi":"Trong hộp có ít nhất một thẻ sao","en":"The box has at least one star card"},
          [{"vi":"Cả 5 thẻ trong hộp đều là thẻ sao","en":"All 5 cards in the box are stars","loi":{"vi":"Có thể có một thẻ khác mà 10 lần chưa rút trúng không?","en":"Could there be another card that just never came out?"}},
            {"vi":"Lần thứ 11 sẽ lại ra thẻ sao","en":"The 11th card will be a star again","loi":{"vi":"Nếu trong hộp còn thẻ khác thì lần sau có thể ra gì?","en":"If there is another kind of card, what could come next?"}},
            {"vi":"Lần thứ 11 sẽ ra thẻ khác","en":"The 11th card will be different","loi":{"vi":"Chiếc hộp có nhớ mười lần trước để đổi hình không?","en":"Does the box remember the ten draws before?"}}],
          {"vi":"Đã rút được sao thì trong hộp phải có thẻ sao. Còn lại chỉ là đoán: 10 lần giống nhau làm ta nghĩ có nhiều thẻ sao, chứ chưa chứng tỏ thẻ nào cũng là sao.","en":"A star came out, so there must be a star card. The rest is a guess: 10 stars suggest there are many, but do not prove that every card is one."}),
        q("m5-rc-variation-de4", "m5-repeat-count", 0,
          {"vi":"Rút một viên bi rồi bỏ lại, làm 20 lần. Với túi nào trong bảng, ta biết trước chắc chắn sẽ được đúng 20 lần bi đỏ?","en":"A marble is taken out and put back 20 times. For which bag in the table do we know for sure that red will come up exactly 20 times?"},
          {"vi":"Túi 1","en":"Bag 1"},
          [{"vi":"Túi 2","en":"Bag 2","loi":{"vi":"Trong túi này có viên nào không phải màu đỏ không?","en":"Does this bag have any marble that is not red?"}},
            {"vi":"Túi 3","en":"Bag 3","loi":{"vi":"Hai màu bằng nhau thì có chắc lần nào cũng ra đỏ không?","en":"If the colours are equal, is red sure to come every time?"}},
            {"vi":"Không túi nào","en":"None of them","loi":{"vi":"Có túi nào mà rút kiểu gì cũng chỉ được một màu không?","en":"Is there a bag where only one colour can come out?"}}],
          {"vi":"Túi 1 không có bi vàng, nên lần nào cũng ra đỏ. Hai túi kia còn bi vàng thì chỉ đoán được, không chắc được.","en":"Bag 1 has no yellow marbles, so it is red every time. The other bags have yellow ones, so we can guess but not be sure."},
          {"loai":"bang","cot":[{"vi":"Túi","en":"Bag"},{"vi":"Bi đỏ","en":"Red"},{"vi":"Bi vàng","en":"Yellow"}],"hang":[["1","8","0"],["2","19","1"],["3","4","4"]],"alt":{"vi":"Bảng số bi: túi 1 có 8 đỏ, 0 vàng; túi 2 có 19 đỏ, 1 vàng; túi 3 có 4 đỏ, 4 vàng.","en":"Table of marbles: bag 1 has 8 red, 0 yellow; bag 2 has 19 red, 1 yellow; bag 3 has 4 red, 4 yellow."}}),
        q("m5-rc-variation-tt3", "m5-repeat-count", 3,
          {"vi":"Gói hạt ghi: khoảng 80% số hạt nảy mầm. Lan và Hà cùng chăm như nhau, mỗi bạn gieo 10 hạt. Lan được 9 cây, Hà được 6 cây. Nhận xét nào hợp lí nhất?","en":"A seed packet says: about 80% will sprout. Lan and Ha care for theirs in the same way, with 10 seeds each. Lan gets 9 plants and Ha gets 6. Which remark makes the most sense?"},
          {"vi":"Gieo ít hạt thì lệch như thế là thường","en":"With so few seeds, this is quite usual"},
          [{"vi":"Nhãn ghi sai, vì không ai được 8 cây","en":"The packet is wrong, as nobody got 8","loi":{"vi":"“Khoảng 80%” có nghĩa là cứ 10 hạt thì phải đúng 8 không?","en":"Does “about 80%” mean exactly 8 in every 10?"}},
            {"vi":"Gói hạt của Hà chắc chắn là hạt hỏng","en":"Ha’s seeds must be bad ones","loi":{"vi":"Chỉ 10 hạt đã đủ để chắc chắn chưa?","en":"Are 10 seeds enough to be sure?"}},
            {"vi":"Lần sau Hà sẽ được 10 cây để bù lại","en":"Next time Ha will get 10 to make up","loi":{"vi":"Hạt mới gieo có biết lần trước được mấy cây không?","en":"Do new seeds know what happened last time?"}}],
          {"vi":"Mỗi lượt chỉ 10 hạt nên kết quả dễ lên xuống quanh 8. Gộp lại được 15/20 = 75%, đã gần 80% hơn. Gieo nhiều hạt mới xét được nhãn đúng hay sai.","en":"With only 10 seeds, results easily go up and down around 8. Together it is 15/20 = 75%, nearer to 80%. Many more seeds are needed to judge the packet."}),
        q("m5-rc-variation-tt4", "m5-repeat-count", 1,
          {"vi":"Vòng quay chia hai nửa xanh và vàng. Biểu đồ ghi số lần ra xanh của bốn bạn, mỗi bạn quay 10 lần. Muốn xem vòng quay có lệch về màu nào không thì nên dựa vào đâu?","en":"A spinner is half blue and half yellow. The chart shows how often four children got blue in 10 spins each. To see if the spinner leans to one colour, what is best to look at?"},
          {"vi":"Tổng cả 40 lần của bốn bạn","en":"All 40 spins together"},
          [{"vi":"Lượt của Dũng, vì nhiều xanh nhất","en":"Dung’s round, as it has the most blue","loi":{"vi":"Nếu chọn lượt của An thì có kết luận ngược lại không?","en":"If you chose An’s round, would you say the opposite?"}},
            {"vi":"Lượt của Bình, vì gần một nửa nhất","en":"Binh’s round, as it is nearest to half","loi":{"vi":"Chọn sẵn lượt vừa ý thì còn là thử nữa không?","en":"If you pick the round you like, is it still a test?"}},
            {"vi":"Lượt của Bình và Chi, bỏ hai lượt kia","en":"Binh’s and Chi’s, leaving out the others","loi":{"vi":"Hai lượt kia có quay sai không, hay chỉ là số khác?","en":"Were the other two done wrongly, or are the numbers just different?"}}],
          {"vi":"Gộp lại được 3 + 6 + 4 + 7 = 20 lần xanh trong 40 lần, đúng một nửa. Mỗi lượt ngắn thì dễ lệch, gộp nhiều lần thì đáng tin hơn. Không tự bỏ số nào.","en":"Together there are 3 + 6 + 4 + 7 = 20 blue in 40 spins, exactly half. Short rounds vary a lot; many spins are safer to trust. Do not throw any numbers away."},
          {"loai":"cot","donVi":{"vi":"lần","en":"times"},"vach":1,"cot":[{"so":3,"nhan":{"vi":"An","en":"An"}},{"so":6,"nhan":{"vi":"Bình","en":"Binh"}},{"so":4,"nhan":{"vi":"Chi","en":"Chi"}},{"so":7,"nhan":{"vi":"Dũng","en":"Dung"}}],"alt":{"vi":"Biểu đồ cột số lần ra xanh: An 3, Bình 6, Chi 4, Dũng 7.","en":"Bar chart of blue spins: An 3, Binh 6, Chi 4, Dung 7."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan5: KL.toan5BaiMoi17Drills };
})(typeof window === 'undefined' ? globalThis : window);
