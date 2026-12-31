/* Bộ luyện Toán 4 cho các bài mới, phần 3: 2 kĩ năng, mỗi kĩ năng 4 câu (de1, de2 hiểu và dùng; tt1, tt2 đời thực, đổi một điều).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m4-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop4-bai-moi-3.test.js.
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

  KL.toan4BaiMoi3Drills = [
    {
      id: "toan4-bm-nhan-phan-so", title: {"vi":"Toán 4 · Nhân, chia phân số","en":"Maths 4 · Multiplying and dividing fractions"}, goal: GOAL,
      levels: [
        lv("m4-mf-mul", "Nhân phân số", "Multiplying fractions"),
        lv("m4-mf-div", "Chia phân số", "Dividing fractions")
      ],
      questions: [
        q("m4-mf-mul-de1", "m4-multiply-fractions", 1,
          {"vi":"Bảng dưới đây ghi kích thước một luống hoa hình chữ nhật và lối đi bên cạnh. Diện tích luống hoa (viết ở dạng tối giản) là bao nhiêu?","en":"The table shows the sizes of a rectangular flowerbed and the path beside it. What is the area of the flowerbed in simplest form?"},
          {"vi":"1/2 m²","en":"1/2 m²"},
          [{"vi":"8/11 m²","en":"8/11 m²","loi":{"vi":"Cách này cộng tử với tử và mẫu với mẫu. Con vẽ hình chữ nhật chia ô để kiểm lại diện tích.","en":"This adds tops and adds bottoms. Draw a gridded rectangle to check the area."}},
            {"vi":"3/10 m²","en":"3/10 m²","loi":{"vi":"Số này dùng nhầm kích thước của phần không thuộc luống hoa. Con đối chiếu kĩ hai cạnh của riêng luống hoa.","en":"This uses a size that is not part of the flowerbed. Check the two sides of the flowerbed carefully."}},
            {"vi":"5/12 m²","en":"5/12 m²","loi":{"vi":"Số này ghép nhầm một cạnh của luống hoa với phần bên ngoài. Con xem lại hai kích thước của luống hoa.","en":"This pairs one side of the flowerbed with an outside measure. Re-check both sides of the flowerbed."}}],
          {"vi":"Diện tích luống hoa là 5/6 × 3/5 = 15/30 m². Rút gọn bằng cách chia cả tử và mẫu cho 15 được 1/2 m².","en":"The flowerbed area is 5/6 × 3/5 = 15/30 m². Dividing top and bottom by 15 gives 1/2 m²."},
          {"loai":"bang","cot":[{"vi":"Phần vườn","en":"Garden part"},{"vi":"Độ dài","en":"Length"}],"hang":[[{"vi":"Dài luống hoa","en":"Bed length"},"5/6 m"],[{"vi":"Rộng luống hoa","en":"Bed width"},"3/5 m"],[{"vi":"Rộng lối đi","en":"Path width"},"1/2 m"]],"alt":{"vi":"Bảng hai cột: Dài luống hoa 5/6 m; Rộng luống hoa 3/5 m; Rộng lối đi 1/2 m.","en":"Two-column table: Bed length 5/6 m; Bed width 3/5 m; Path width 1/2 m."}}),
        q("m4-mf-mul-de2", "m4-multiply-fractions", 3,
          {"vi":"Minh tính 2/3 × 9/10 rồi rút gọn theo các bước dưới đây. Minh làm đúng chưa, nếu sai thì từ bước nào?","en":"Minh worked out 2/3 × 9/10 and simplified it in the steps below. Is Minh right, or where does the first mistake occur?"},
          {"vi":"Minh làm đúng cả ba bước","en":"Minh did all three steps right"},
          [{"vi":"Sai từ bước đầu tiên","en":"Wrong from the first step","loi":{"vi":"Con tự nhẩm lại phép tính hai tử số xem tích có khớp không.","en":"Check the product of the two top numbers yourself."}},
            {"vi":"Sai từ bước thứ hai","en":"Wrong from the second step","loi":{"vi":"Khi nhân hai phân số, ta không cần quy đồng mẫu. Con kiểm lại tích hai mẫu số.","en":"Multiplying fractions needs no common bottom. Check the product of the two bottom numbers."}},
            {"vi":"Sai từ bước thứ ba","en":"Wrong from the third step","loi":{"vi":"Con thử chia cả tử và mẫu của 18/30 cho cùng một số, chia tới khi không chia tiếp được.","en":"Divide the top and bottom of 18/30 by the same number until you cannot go further."}}],
          {"vi":"Minh làm đúng hết: 2 × 9 = 18, 3 × 10 = 30, rồi chia cả tử và mẫu của 18/30 cho 6 được 3/5.","en":"Minh is completely right: 2 × 9 = 18, 3 × 10 = 30, and dividing 18/30 by 6 gives 3/5."},
          {"loai":"day","o":[{"vi":"Nhân tử: 2 × 9 = 18","en":"Tops: 2 × 9 = 18"},{"vi":"Nhân mẫu: 3 × 10 = 30","en":"Bottoms: 3 × 10 = 30"},{"vi":"Rút gọn 18/30 được 3/5","en":"Simplify 18/30 to 3/5"}],"alt":{"vi":"Ba bước nối tiếp: Nhân tử 2 × 9 = 18; Nhân mẫu 3 × 10 = 30; Rút gọn 18/30 được 3/5.","en":"Three steps in order: Tops 2 × 9 = 18; Bottoms 3 × 10 = 30; Simplify 18/30 to 3/5."}}),
        q("m4-mf-mul-tt1", "m4-multiply-fractions", 0,
          {"vi":"Mỗi lá cờ dây trang trí lớp cần 3/8 m vải. Tổ 2 may 4 lá cờ giống nhau. Cần bao nhiêu mét vải (viết ở dạng tối giản)?","en":"Each classroom bunting flag needs 3/8 m of cloth. Group 2 sews 4 identical flags. How many metres of cloth are needed in simplest form?"},
          {"vi":"3/2 m","en":"3/2 m"},
          [{"vi":"12/32 m","en":"12/32 m","loi":{"vi":"Con cộng 3/8 bốn lần: cỡ mỗi phần có đổi không? Rồi so với vải của một lá cờ.","en":"Add 3/8 four times. Does the size of each part change? Then compare with the cloth for one flag."}},
            {"vi":"7/8 m","en":"7/8 m","loi":{"vi":"Số này chưa tới 1 m, trong khi riêng 3 lá cờ đã dài hơn 1 m rồi. Con thử cộng lặp lại từng lá cờ.","en":"This is under 1 m, yet 3 flags alone already pass 1 m. Try adding each flag one by one."}},
            {"vi":"3/32 m","en":"3/32 m","loi":{"vi":"Số này còn ngắn hơn cả một lá cờ. May nhiều lá cờ giống nhau thì tổng vải phải dài lên.","en":"This is shorter than a single flag. Sewing several equal flags must use more cloth."}}],
          {"vi":"Số vải cần là 4 × 3/8 = 12/8 m. Chia cả tử và mẫu cho 4 được 3/2 m.","en":"Cloth needed is 4 × 3/8 = 12/8 m. Dividing top and bottom by 4 gives 3/2 m."}),
        q("m4-mf-mul-tt2", "m4-multiply-fractions", 2,
          {"vi":"Một khu vườn hình chữ nhật dài 3/4 km, rộng 2/5 km, diện tích 3/10 km². Nếu chiều dài tăng gấp đôi, chiều rộng giữ nguyên thì diện tích là bao nhiêu (viết ở dạng tối giản)?","en":"A rectangular garden is 3/4 km long and 2/5 km wide. Its area is 3/10 km². If the length doubles and the width stays the same, what is the area in simplest form?"},
          {"vi":"3/5 km²","en":"3/5 km²"},
          [{"vi":"3/20 km²","en":"3/20 km²","loi":{"vi":"Số này bằng nửa diện tích cũ. Vườn dài ra thì diện tích lớn lên hay nhỏ đi?","en":"This is half of the old area. When the garden gets longer, does the area grow or shrink?"}},
            {"vi":"3/10 km²","en":"3/10 km²","loi":{"vi":"Đây là diện tích cũ. Con vẽ vườn cũ, rồi vẽ thêm phần dài ra xem.","en":"This is the old area. Draw the old garden, then draw the extra length."}},
            {"vi":"6/5 km²","en":"6/5 km²","loi":{"vi":"Số này gấp 4 lần diện tích cũ. Con xem lại có mấy cạnh thay đổi.","en":"This is 4 times the old area. Check how many of the sides changed."}}],
          {"vi":"Chiều dài mới là 2 × 3/4 = 3/2 km. Diện tích mới là 3/2 × 2/5 = 6/10 = 3/5 km², gấp đôi diện tích cũ.","en":"The new length is 2 × 3/4 = 3/2 km. The new area is 3/2 × 2/5 = 6/10 = 3/5 km², twice the old area."}),
        q("m4-mf-div-de1", "m4-multiply-fractions", 2,
          {"vi":"Cô bán hàng đóng hết bao đậu xanh trong bảng vào các túi nhỏ như nhau. Cô đóng được mấy túi đậu xanh?","en":"The shopkeeper packs the whole green bean sack from the table into equal small bags. How many bags of green beans are packed?"},
          {"vi":"4 túi","en":"4 bags"},
          [{"vi":"9/4 túi","en":"9/4 bags","loi":{"vi":"Mỗi túi chưa tới 1 kg. Vậy 3 kg đóng được nhiều hơn hay ít hơn 3 túi?","en":"Each bag holds less than 1 kg. So will 3 kg fill more than 3 bags, or fewer?"}},
            {"vi":"3 túi","en":"3 bags","loi":{"vi":"Nếu chỉ đóng 3 túi thì mới dùng hết 9/4 kg, vẫn còn thừa đậu xanh trong bao.","en":"Three bags would use only 9/4 kg, leaving green beans still inside the sack."}},
            {"vi":"12 túi","en":"12 bags","loi":{"vi":"Số này đúng nếu mỗi túi chỉ nặng 1/4 kg. Con nhìn lại khối lượng mỗi túi trong bảng.","en":"This would fit if each bag weighed 1/4 kg. Re-check the weight of each bag in the table."}}],
          {"vi":"Số túi đậu xanh là 3 : 3/4 = 3 × 4/3 = 12/3 = 4 túi.","en":"The number of bags is 3 ÷ 3/4 = 3 × 4/3 = 12/3 = 4 bags."},
          {"loai":"bang","cot":[{"vi":"Mục","en":"Item"},{"vi":"Khối lượng","en":"Mass"}],"hang":[[{"vi":"Bao đậu xanh","en":"Green beans"},"3 kg"],[{"vi":"Bao đậu đỏ","en":"Red beans"},"2 kg"],[{"vi":"Mỗi túi nhỏ","en":"Each small bag"},"3/4 kg"]],"alt":{"vi":"Bảng hai cột: Bao đậu xanh 3 kg; Bao đậu đỏ 2 kg; Mỗi túi nhỏ 3/4 kg.","en":"Two-column table: Green beans 3 kg; Red beans 2 kg; Each small bag 3/4 kg."}}),
        q("m4-mf-div-de2", "m4-multiply-fractions", 0,
          {"vi":"Lan tính 4/7 : 2/3 theo các bước dưới đây. Lan làm đúng chưa, nếu sai thì từ bước nào?","en":"Lan worked out 4/7 ÷ 2/3 in the steps below. Is Lan right, or where does the first mistake occur?"},
          {"vi":"Sai từ bước đầu tiên","en":"Wrong from the first step"},
          [{"vi":"Lan làm đúng cả ba bước","en":"Lan did all three steps right","loi":{"vi":"Con thử nhân kết quả 21/8 ngược lại với 2/3 xem có ra lại 4/7 không.","en":"Try multiplying 21/8 back by 2/3 to see whether it returns 4/7."}},
            {"vi":"Sai từ bước thứ hai","en":"Wrong from the second step","loi":{"vi":"Con tính lại 7 × 3 và 4 × 2, rồi xem các bước còn lại.","en":"Work out 7 × 3 and 4 × 2 again, then look at the other steps."}},
            {"vi":"Sai từ bước thứ ba","en":"Wrong from the third step","loi":{"vi":"Bước này chỉ chép lại kết quả của bước trước. Con thử nhân 21/8 với 2/3 xem có ra 4/7 không.","en":"This step only copies the result above. Multiply 21/8 by 2/3 and see if you get 4/7."}}],
          {"vi":"Lan sai từ bước đầu vì đảo ngược cả hai phân số. Đúng ra phải giữ nguyên 4/7 và chỉ đảo 2/3: 4/7 × 3/2 = 12/14 = 6/7.","en":"Lan went wrong in the first step and flipped both fractions. Keep 4/7 and flip only 2/3: 4/7 × 3/2 = 12/14 = 6/7."},
          {"loai":"day","o":[{"vi":"Đảo cả hai thành 7/4 và 3/2","en":"Flip both to 7/4 and 3/2"},{"vi":"Nhân: 7/4 × 3/2 = 21/8","en":"Multiply: 7/4 × 3/2 = 21/8"},{"vi":"Viết kết quả là 21/8","en":"Write the result 21/8"}],"alt":{"vi":"Ba bước nối tiếp: Đảo cả hai thành 7/4 và 3/2; Nhân 7/4 × 3/2 = 21/8; Viết kết quả là 21/8.","en":"Three steps in order: Flip both to 7/4 and 3/2; Multiply 7/4 × 3/2 = 21/8; Write the result 21/8."}}),
        q("m4-mf-div-tt1", "m4-multiply-fractions", 3,
          {"vi":"Chú thợ có cuộn dây thừng dài 9/2 m, cắt thành các đoạn bằng nhau, mỗi đoạn 3/4 m. Chú cắt được mấy đoạn dây?","en":"A worker has a 9/2 m rope and cuts it into equal 3/4 m pieces. How many pieces of rope does the worker get?"},
          {"vi":"6 đoạn","en":"6 pieces"},
          [{"vi":"27/8 đoạn","en":"27/8 pieces","loi":{"vi":"Con nhân thử số đoạn này với 3/4 m xem có ra 9/2 m không.","en":"Multiply this number of pieces by 3/4 m. Do you get 9/2 m?"}},
            {"vi":"3 đoạn","en":"3 pieces","loi":{"vi":"Ba đoạn mới dài 9/4 m. Con so với độ dài cả cuộn dây.","en":"Three pieces are only 9/4 m long. Compare that with the whole rope."}},
            {"vi":"18 đoạn","en":"18 pieces","loi":{"vi":"Số này khớp với mỗi đoạn 1/4 m chứ không phải 3/4 m. Con thử nhân ngược lại với 3/4 m xem.","en":"This matches 1/4 m pieces instead of 3/4 m pieces. Multiply back by 3/4 m to test."}}],
          {"vi":"Số đoạn dây cắt được là 9/2 : 3/4 = 9/2 × 4/3 = 36/6 = 6 đoạn.","en":"The number of pieces is 9/2 ÷ 3/4 = 9/2 × 4/3 = 36/6 = 6 pieces."}),
        q("m4-mf-div-tt2", "m4-multiply-fractions", 1,
          {"vi":"Một bình có 3/2 lít mật ong. Ban đầu rót vào chai 1/4 lít được 6 chai. Nếu đổi sang rót vào chai 1/8 lít thì số chai thế nào?","en":"A jar holds 3/2 litres of honey. Pouring into 1/4-litre bottles fills 6 bottles. If poured into 1/8-litre bottles instead, what happens to the bottle count?"},
          {"vi":"Tăng lên thành 12 chai","en":"Increases to 12 bottles"},
          [{"vi":"Giảm xuống còn 3 chai","en":"Drops down to 3 bottles","loi":{"vi":"Cách này nhầm chai 1/8 lít lớn hơn chai 1/4 lít. Con so sánh cỡ hai chai trước khi tính.","en":"This mistakes a 1/8-litre bottle for bigger than 1/4 litre. Compare the two bottle sizes first."}},
            {"vi":"Giữ nguyên vẫn là 6 chai","en":"Stays the same at 6 bottles","loi":{"vi":"Lượng mật ong không đổi nhưng mỗi chai nhỏ đi một nửa, nên cần nhiều chai hơn để chứa hết.","en":"The honey amount stays the same, yet each bottle is half as large, so more bottles are needed."}},
            {"vi":"Tăng lên thành 8 chai","en":"Increases to 8 bottles","loi":{"vi":"8 chai 1/8 lít mới chứa được 1 lít, chưa hết 3/2 lít mật ong trong bình.","en":"Eight 1/8-litre bottles hold only 1 litre, leaving honey still inside the 3/2-litre jar."}}],
          {"vi":"Mỗi chai 1/8 lít nhỏ bằng nửa chai 1/4 lít nên số chai gấp đôi: 3/2 : 1/8 = 3/2 × 8 = 12 chai.","en":"Each 1/8-litre bottle is half of 1/4 litre, doubling the count: 3/2 ÷ 1/8 = 3/2 × 8 = 12 bottles."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan4: KL.toan4BaiMoi3Drills };
})(typeof window === 'undefined' ? globalThis : window);
