/* Bộ luyện Toán 5 cho các bài mới, phần 7: 2 kĩ năng, mỗi kĩ năng 4 câu (de1, de2 hiểu và dùng; tt1, tt2 đời thực, đổi một điều).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m5-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop45-bai-moi-5.test.js.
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
    'thuoc': function (h) {
      var u = 344 / h.dai, x0 = 28, s = label((x0 + h.tu * u + x0 + h.den * u) / 2 < 130 ? x0 : (x0 * 2 + (h.tu + h.den) * u) / 2, 32, h.nhan, 30, (x0 * 2 + (h.tu + h.den) * u) / 2 < 130 ? 'start' : MID), i;
      s += box(x0 + h.tu * u, 44, (h.den - h.tu) * u, 22, '#86efac', '#15803d', 3, ' data-part="object"') + box(x0 - 14, 72, h.dai * u + 28, 58, '#fef3c7', '#b45309', 4);
      for (i = 0; i <= h.dai * 10; i++) s += ln(x0 + i * u / 10, 73, x0 + i * u / 10, 73 + (i % 10 === 0 ? 20 : i % 5 === 0 ? 14 : 8), INK, i % 10 ? 1 : 2, i % 10 ? '' : ' data-cm="' + i / 10 + '"');
      for (i = 0; i <= h.dai; i++) s += tx(x0 + i * u, 116, String(i));
      s += ln(x0 + h.den * u, 42, x0 + h.den * u, 82, RED, 2, ' data-part="end"');
      return [146, s];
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

  KL.toan5BaiMoi7Drills = [
    {
      id: "toan5-bm-lam-tron", title: {"vi":"Toán 5 · Làm tròn số thập phân","en":"Maths 5 · Rounding decimals"}, goal: GOAL,
      levels: [
        lv("m5-rd-place", "Làm tròn tới một hàng", "Round to a place"),
        lv("m5-rd-use", "Lấy dư hay lấy bớt", "Round up or down in real life")
      ],
      questions: [
        q("m5-rd-place-de1", "m5-round-decimals", 1,
          {"vi":"Thước trong hình đo chiếc kẹp giấy đặt từ vạch 1 cm. Làm tròn chiều dài kẹp giấy tới số tự nhiên gần nhất thì được mấy xăng-ti-mét?","en":"The ruler shows a paperclip that starts at the 1 cm mark. How long is it, rounded to the nearest whole centimetre?"},
          {"vi":"8 cm","en":"8 cm"},
          [{"vi":"9 cm","en":"9 cm","loi":{"vi":"Kẹp giấy có bắt đầu từ vạch 0 không? Con tính chiều dài thật trước.","en":"Does the clip start at 0? Find its real length first."}},
            {"vi":"7 cm","en":"7 cm","loi":{"vi":"Đây là bỏ phần sau dấu phẩy. Chữ số đầu tiên sau dấu phẩy là mấy?","en":"This just drops the decimal part. What is the first digit after the point?"}},
            {"vi":"6 cm","en":"6 cm","loi":{"vi":"Con đọc lại vạch ở hai đầu rồi lấy vạch cuối trừ vạch đầu.","en":"Read the marks at both ends again, then subtract the start from the end."}}],
          {"vi":"Chiều dài thật của kẹp giấy là 8,6 − 1 = 7,6 cm. Chữ số hàng phần mười là 6 (từ 5 trở lên) nên làm tròn tới số tự nhiên gần nhất được 8 cm.","en":"The true length is 8.6 − 1 = 7.6 cm. Since the tenths digit is 6 (5 or more), rounding to the nearest whole number gives 8 cm."},
          {"loai":"thuoc","dai":10,"tu":1,"den":8.6,"nhan":{"vi":"Kẹp giấy","en":"Paperclip"},"alt":{"vi":"Thước dài 10 cm, chiếc kẹp giấy đặt từ vạch 1 cm tới vạch 8,6 cm.","en":"A 10 cm ruler with a paperclip stretching from 1 cm to 8.6 cm."}}),
        q("m5-rd-place-de2", "m5-round-decimals", 3,
          {"vi":"Thảo làm tròn 4,648 tới hàng phần mười như trong sơ đồ. Bài làm của Thảo đúng chưa? Nếu chưa thì sai từ bước nào?","en":"Thao rounds 4.648 to the nearest tenth as shown. Is Thao’s work right? If not, which step goes wrong first?"},
          {"vi":"Sai từ bước 1","en":"It goes wrong at step 1"},
          [{"vi":"Đúng cả ba bước","en":"All three steps are right","loi":{"vi":"Con đặt 4,648 giữa 4,6 và 4,7. Nó gần số nào hơn?","en":"Place 4.648 between 4.6 and 4.7. Which one is it nearer to?"}},
            {"vi":"Sai từ bước 2","en":"It goes wrong at step 2","loi":{"vi":"4,65 đúng giữa 4,6 và 4,7 thì làm tròn lên là phải. Có bước nào sai trước đó không?","en":"4.65 is halfway, so rounding up is right. Did something go wrong earlier?"}},
            {"vi":"Sai từ bước 3","en":"It goes wrong at step 3","loi":{"vi":"Bước này chép lại kết quả của các bước trên. Con xem lỗi bắt đầu từ đâu.","en":"This step only copies the result from above. Find where the mistake starts."}}],
          {"vi":"Làm tròn tới hàng phần mười thì nhìn ngay chữ số hàng phần trăm của 4,648. Đó là 4, bé hơn 5, nên được 4,6. Không làm tròn qua hai chặng.","en":"To round to tenths, look straight at the hundredths digit of 4.648. It is 4, less than 5, so the answer is 4.6. Do not round in two stages."},
          {"loai":"day","o":[{"vi":"4,648 tròn thành 4,65","en":"4.648 rounds to 4.65"},{"vi":"4,65 tròn thành 4,7","en":"4.65 rounds to 4.7"},{"vi":"Vậy 4,648 tròn thành 4,7","en":"So 4.648 rounds to 4.7"}],"alt":{"vi":"Sơ đồ ba bước làm của Thảo: 4,648 tròn thành 4,65; tiếp theo 4,65 tròn thành 4,7; tiếp theo Vậy 4,648 tròn thành 4,7.","en":"Three-step chain of Thao’s work: 4.648 rounds to 4.65; then 4.65 rounds to 4.7; then So 4.648 rounds to 4.7."}}),
        q("m5-rd-place-tt1", "m5-round-decimals", 0,
          {"vi":"Bảng ghi số cân của bốn túi quả. Tem dán làm tròn tới hàng phần trăm. Túi nào có tem ghi 3,00 kg?","en":"The table shows the masses of four bags of fruit. The labels are rounded to hundredths. Which bag’s label says 3.00 kg?"},
          {"vi":"Túi lê","en":"Pears"},
          [{"vi":"Túi cam","en":"Oranges","loi":{"vi":"3,006 rất gần 3. Nhưng chữ số hàng phần nghìn là 6 thì hàng phần trăm thế nào?","en":"3.006 is very close to 3. But with 6 thousandths, what happens to the hundredths?"}},
            {"vi":"Túi táo","en":"Apples","loi":{"vi":"2,941 tròn tới số tự nhiên thì được 3. Nhưng tem làm tròn tới hàng nào?","en":"2.941 is 3 to the nearest whole number. But which place do the labels round to?"}},
            {"vi":"Túi ổi","en":"Guavas","loi":{"vi":"Con nhìn chữ số hàng phần nghìn của 2,904. Hàng phần trăm có đổi không?","en":"Look at the thousandths digit of 2.904. Do the hundredths change?"}}],
          {"vi":"Túi lê 2,996 kg: hàng phần nghìn là 6 nên thêm 1 phần trăm vào 2,99, được 3,00 kg. Túi cam thành 3,01, táo 2,94, ổi 2,90.","en":"Pears, 2.996 kg: 6 thousandths, so add 1 hundredth to 2.99 to get 3.00 kg. Oranges become 3.01, apples 2.94 and guavas 2.90."},
          {"loai":"bang","cot":[{"vi":"Túi quả","en":"Bag"},{"vi":"Số cân","en":"Mass"}],"hang":[[{"vi":"Táo","en":"Apples"},{"vi":"2,941 kg","en":"2.941 kg"}],[{"vi":"Lê","en":"Pears"},{"vi":"2,996 kg","en":"2.996 kg"}],[{"vi":"Ổi","en":"Guavas"},{"vi":"2,904 kg","en":"2.904 kg"}],[{"vi":"Cam","en":"Oranges"},{"vi":"3,006 kg","en":"3.006 kg"}]],"alt":{"vi":"Bảng số cân: táo 2,941 kg, lê 2,996 kg, ổi 2,904 kg, cam 3,006 kg.","en":"Table of masses: apples 2.941 kg, pears 2.996 kg, guavas 2.904 kg, oranges 3.006 kg."}}),
        q("m5-rd-place-tt2", "m5-round-decimals", 2,
          {"vi":"Con ốc dài 3,45 cm, làm tròn tới hàng phần mười được 3,5 cm. Mài ngắn đi 0,01 cm thì kết quả làm tròn thành bao nhiêu?","en":"A screw is 3.45 cm long, or 3.5 cm to the nearest tenth. If 0.01 cm is filed off, what does it round to now?"},
          {"vi":"3,4 cm","en":"3.4 cm"},
          [{"vi":"Vẫn 3,5 cm","en":"Still 3.5 cm","loi":{"vi":"Con tính chiều dài mới rồi nhìn chữ số hàng phần trăm. Có còn đủ 5 không?","en":"Find the new length and look at the hundredths digit. Is it still 5 or more?"}},
            {"vi":"3,44 cm","en":"3.44 cm","loi":{"vi":"Đây là chiều dài sau khi mài. Đã làm tròn tới hàng phần mười chưa?","en":"This is the length after filing. Is it rounded to tenths yet?"}},
            {"vi":"3 cm","en":"3 cm","loi":{"vi":"Đây là làm tròn tới số tự nhiên. Đề đang làm tròn tới hàng nào?","en":"This rounds to a whole number. Which place is the question using?"}}],
          {"vi":"Trước khi mài: 3,45 làm tròn tới hàng phần mười được 3,5. Sau khi mài: 3,45 − 0,01 = 3,44 cm; chữ số hàng phần trăm là 4 nên làm tròn thành 3,4 cm.","en":"Before filing: 3.45 rounds to 3.5. After filing: 3.45 − 0.01 = 3.44 cm; the hundredths digit is 4, so it rounds to 3.4 cm."}),
        q("m5-rd-use-de1", "m5-round-decimals", 2,
          {"vi":"Bảng ghi chiều rộng hai mảnh sân sau khi làm tròn tới hàng phần mười. Kết luận nào đúng?","en":"The table shows the widths of two yards, rounded to tenths. Which statement is right?"},
          {"vi":"Hai sân có thể rộng hơi khác nhau","en":"The yards may differ a little"},
          [{"vi":"Hai sân chắc chắn rộng bằng nhau","en":"The yards are surely equally wide","loi":{"vi":"Con thử tìm hai số khác nhau cùng làm tròn thành 18,4.","en":"Try to find two different numbers that both round to 18.4."}},
            {"vi":"Mỗi sân rộng đúng 18,40 m","en":"Each yard is exactly 18.40 m wide","loi":{"vi":"18,4 là số đã làm tròn. Số đo ban đầu có chắc là đúng 18,40 không?","en":"18.4 has been rounded. Was the first measurement surely 18.40?"}},
            {"vi":"Có sân rộng 18,49 m","en":"One yard may be 18.49 m wide","loi":{"vi":"Con làm tròn 18,49 tới hàng phần mười xem được bao nhiêu.","en":"Round 18.49 to tenths. What do you get?"}}],
          {"vi":"Mọi số đo từ 18,35 m tới dưới 18,45 m đều làm tròn thành 18,4 m. Vì vậy hai sân ghi cùng 18,4 m vẫn có thể chênh nhau một chút.","en":"Any width from 18.35 m up to under 18.45 m rounds to 18.4 m, so two yards sharing 18.4 m may still differ slightly."},
          {"loai":"bang","cot":[{"vi":"Mảnh sân","en":"Yard"},{"vi":"Ghi tròn","en":"Rounded"}],"hang":[[{"vi":"Sân A","en":"Yard A"},{"vi":"18,4 m","en":"18.4 m"}],[{"vi":"Sân B","en":"Yard B"},{"vi":"18,4 m","en":"18.4 m"}]],"alt":{"vi":"Bảng ghi số đo đã làm tròn tới 0,1 m: Sân A 18,4 m, Sân B 18,4 m.","en":"Table of widths rounded to 0.1 m: Yard A 18.4 m, Yard B 18.4 m."}}),
        q("m5-rd-use-de2", "m5-round-decimals", 0,
          {"vi":"Hai việc cùng tính ra 6,8. Việc A: số xe để chở hết học sinh. Việc B: số ổ bánh đủ cỡ nặn được từ thau bột. Việc nào lấy số 6?","en":"Two tasks both come to 6.8. Task A: buses to carry all the pupils. Task B: full-size loaves from a bowl of dough. Which task takes 6?"},
          {"vi":"Chỉ việc B","en":"Only task B"},
          [{"vi":"Chỉ việc A","en":"Only task A","loi":{"vi":"Nếu chỉ có 6 xe thì các bạn còn lại đi bằng gì?","en":"With only 6 buses, how would the other pupils travel?"}},
            {"vi":"Cả hai việc","en":"Both tasks","loi":{"vi":"Một việc cần chở hết, một việc chỉ đếm cái trọn vẹn. Con xét riêng từng việc.","en":"One task must fit everyone; the other counts only whole things. Look at each one alone."}},
            {"vi":"Không việc nào","en":"Neither task","loi":{"vi":"6,8 đúng là gần 7 hơn. Nhưng phần bột còn lại có đủ nặn thêm một ổ không?","en":"6.8 is indeed nearer to 7. But is the dough left enough for one more loaf?"}}],
          {"vi":"Việc A phải chở hết học sinh nên lấy dư thành 7 xe. Việc B chỉ tính ổ bánh đủ cỡ, phần 0,8 chưa đủ 1 ổ nên phải lấy bớt là 6 ổ.","en":"Task A must carry every pupil so it rounds up to 7 buses. Task B counts full loaves, so 0.8 is not enough and it takes 6."}),
        q("m5-rd-use-tt1", "m5-round-decimals", 3,
          {"vi":"Cô pha 14,2 lít nước cam rồi rót hết vào các bình giống nhau, mỗi bình chứa tối đa 2 lít. Cần ít nhất mấy bình để đựng hết số nước cam?","en":"A teacher mixes 14.2 litres of orange juice and pours all of it into 2-litre jugs. What is the fewest jugs needed?"},
          {"vi":"8 bình","en":"8 jugs"},
          [{"vi":"7 bình","en":"7 jugs","loi":{"vi":"7 bình đựng được mấy lít? Có còn thừa nước cam không?","en":"How much do 7 jugs hold? Is any juice left over?"}},
            {"vi":"7,1 bình","en":"7.1 jugs","loi":{"vi":"Phép chia đúng rồi. Nhưng có lấy được 0,1 cái bình không?","en":"The division is right. But can you take 0.1 of a jug?"}},
            {"vi":"9 bình","en":"9 jugs","loi":{"vi":"Bớt đi một bình thì còn đủ chỗ không? Con thử tính.","en":"With one jug fewer, is there still enough room? Try it."}}],
          {"vi":"14,2 : 2 = 7,1 bình. Bảy bình chỉ đựng được 7 × 2 = 14 lít, còn dư 0,2 lít nước cam nên phải lấy dư lên thành 8 bình.","en":"14.2 ÷ 2 = 7.1 jugs. Seven jugs hold only 7 × 2 = 14 litres, leaving 0.2 litre, so we must round up to 8 jugs."}),
        q("m5-rd-use-tt2", "m5-round-decimals", 1,
          {"vi":"Bảng ghi lượng dầu cô bán hàng có. Cô chỉ bán chai đầy 1 lít. Nếu có thêm 0,3 lít dầu thì cô rót thêm được mấy chai đầy?","en":"The table shows a shopkeeper’s oil. Only full 1-litre bottles are sold. With 0.3 litre more oil, how many more full bottles can be filled?"},
          {"vi":"Thêm 1 chai đầy","en":"1 extra full bottle"},
          [{"vi":"Không thêm chai nào","en":"No extra bottle","loi":{"vi":"0,3 lít thì chưa đủ một chai. Nhưng dầu lẻ lúc đầu còn bao nhiêu?","en":"0.3 litre is not a full bottle. But how much oil was left over at the start?"}},
            {"vi":"Thêm 2 chai đầy","en":"2 extra full bottles","loi":{"vi":"Con cộng hết dầu lại. Có đủ cho 7 chai đầy không?","en":"Add all the oil. Is it enough for 7 full bottles?"}},
            {"vi":"Thêm 6 chai đầy","en":"6 extra full bottles","loi":{"vi":"Đây là tất cả số chai đầy. Đề hỏi thêm được mấy chai?","en":"This is all the full bottles. How many more does the question ask for?"}}],
          {"vi":"Lúc đầu 5,8 lít rót được 5 chai đầy (dư 0,8 lít). Đổ thêm 0,3 lít được 5,8 + 0,3 = 6,1 lít, rót được 6 chai đầy. Vậy tăng thêm 6 − 5 = 1 chai đầy.","en":"At first 5.8 litres fills 5 full bottles (0.8 litre left). Adding 0.3 litre gives 5.8 + 0.3 = 6.1 litres, filling 6 bottles — that is 6 − 5 = 1 extra bottle."},
          {"loai":"bang","cot":[{"vi":"Mục","en":"Item"},{"vi":"Số đo","en":"Amount"}],"hang":[[{"vi":"Dầu lúc đầu","en":"Start oil"},{"vi":"5,8 lít","en":"5.8 litres"}],[{"vi":"Cỡ mỗi chai","en":"Bottle size"},{"vi":"1 lít","en":"1 litre"}]],"alt":{"vi":"Bảng ghi lượng dầu lúc đầu 5,8 lít và cỡ mỗi chai là 1 lít.","en":"Table showing 5.8 litres of oil at start and 1 litre per bottle."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan5: KL.toan5BaiMoi7Drills };
})(typeof window === 'undefined' ? globalThis : window);
