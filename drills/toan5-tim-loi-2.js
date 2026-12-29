/* Bộ luyện Toán 5 tìm chỗ nhầm và đổi một dữ kiện, phần 2: 8 kĩ năng, mỗi kĩ năng 4 câu (tt5, tt7: bài làm của bạn đúng chưa, nhầm ở đâu; tt6, tt8: đổi một điều thì điều gì đổi theo).
 * Gemini soạn dữ liệu, Claude giải lại từng câu, viết lại lời và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m5-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-toan5-tim-loi-2.test.js.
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
    'duong': function (h) {
      var len = function (c) { var t = two(c).vi, ps = t.match(/(\d+)\/(\d+)/), v = ps ? ps[1] / ps[2] : Number(t.replace(/[^\d,]/g, '').replace(',', '.')); return /km/.test(t) ? v * 1000 : v; }, s = '', y = 32;
      var sum = h.duong.map(function (d) { return d.chang.reduce(function (a, c) { return a + len(c); }, 0); }), full = Math.max.apply(null, sum), best = h.duong.length > 1 ? 330 : 350;
      h.duong.forEach(function (d, i) {
        var x = 24, w = best * sum[i] / full, low = 78, free = d.chang.reduce(function (a, c) { return a + Math.max(0, len(c) - 0); }, 0);
        var px = d.chang.map(function (c) { return Math.max(low, len(c) / free * w); }), over = px.reduce(function (a, b) { return a + b; }, 0) - w;
        if (over > 0) px = px.map(function (p) { return p === Math.max.apply(null, px) ? p - over : p; });
        s += sw(16, y, d.ten, 'start');
        d.chang.forEach(function (c, k) { s += ln(x, y + 48, x + px[k], y + 48, i ? '#d97706' : '#16a34a', 6, ' data-part="leg"') + sw(x + px[k] / 2, y + 36, c); x += px[k]; });
        x = 24; s += dot(x, y + 48, 8, '#ffffff'); px.forEach(function (p, k) { x += p; s += dot(x, y + 48, k === px.length - 1 ? 9 : 6, k === px.length - 1 ? RED : '#ffffff'); });
        y += 92;
      });
      return [y - 12, s];
    },
    'day': function (h) {
      var s = '', y = 14;
      h.o.forEach(function (c, i) {
        var m = rows(c, 32), H = 20 + m * 23;
        if (i) { s += ln(200, y, 200, y + 14, INK, 3) + poly([[193, y + 12], [207, y + 12], [200, y + 22]], INK); y += 24; }
        s += box(20, y, 360, H, '#f0f9ff', '#0369a1', 10, ' data-part="step"') + label(200, y + 28, c, 32); y += H;
      });
      return [y + 14, s];
    },
    'thuoc': function (h) {
      var u = 344 / h.dai, x0 = 28, s = label((x0 + h.tu * u + x0 + h.den * u) / 2 < 130 ? x0 : (x0 * 2 + (h.tu + h.den) * u) / 2, 32, h.nhan, 30, (x0 * 2 + (h.tu + h.den) * u) / 2 < 130 ? 'start' : MID), i;
      s += box(x0 + h.tu * u, 44, (h.den - h.tu) * u, 22, '#86efac', '#15803d', 3, ' data-part="object"') + box(x0 - 14, 72, h.dai * u + 28, 58, '#fef3c7', '#b45309', 4);
      for (i = 0; i <= h.dai * 10; i++) s += ln(x0 + i * u / 10, 73, x0 + i * u / 10, 73 + (i % 10 === 0 ? 20 : i % 5 === 0 ? 14 : 8), INK, i % 10 ? 1 : 2, i % 10 ? '' : ' data-cm="' + i / 10 + '"');
      for (i = 0; i <= h.dai; i++) s += tx(x0 + i * u, 116, String(i));
      s += ln(x0 + h.den * u, 42, x0 + h.den * u, 82, RED, 2, ' data-part="end"');
      return [146, s];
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
    var x = { id: id, type: 'mcq', kind: /-tt[57]$/.test(id) ? 'find-error' : 'what-if', level: id.replace(/-tt\d+$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 4 }; }
  var GOAL = { vi: 'Con xem bạn làm đúng chưa, rồi nghĩ xem đổi một điều thì kết quả đổi thế nào.', en: 'Check if a friend’s work is right, then think about what happens when one thing changes.' };

  KL.toan5TimLoi2Drills = [
    {
      id: "toan5-tl-lam-tron", title: {"vi":"Toán 5 · Tìm chỗ nhầm, thử đổi: làm tròn số thập phân","en":"Maths 5 · Spot the slip, try a change: rounding decimals"}, goal: GOAL,
      levels: [
        lv("m5-rd-place", "Làm tròn tới một hàng", "Rounding to a place"),
        lv("m5-rd-use", "Dùng số đã làm tròn", "Using rounded numbers")
      ],
      questions: [
        q("m5-rd-place-tt5", "m5-round-decimals", 0,
          {"vi":"Minh làm tròn 6,37 tới số tự nhiên gần nhất rồi cộng với 4 như sơ đồ. Minh làm đúng hết chưa, hay sai ở đâu?","en":"Minh rounds 6.37 to the nearest whole number, then adds 4 as the chart shows. Is it all correct, or where does Minh go wrong?"},
          {"vi":"Sai bước 2, vì làm tròn xuống thì giữ nguyên số 6","en":"Wrong at step 2, because rounding down keeps the 6"},
          [{"vi":"Sai bước 1, vì phải nhìn cả chữ số 7 ở cuối","en":"Wrong at step 1, because the last digit 7 matters too","loi":{"vi":"Muốn làm tròn tới số tự nhiên, chữ số nào đứng ngay sau hàng đơn vị?","en":"To round to a whole number, which digit comes right after the ones?"}},
            {"vi":"Sai bước 3, vì phải cộng 4 trước rồi mới làm tròn","en":"Wrong at step 3, because 4 must be added before rounding","loi":{"vi":"Đề bài cho Minh làm việc nào trước?","en":"Which job is Minh told to do first?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con đánh dấu 6,37 trên tia số. Nó nằm giữa hai số tự nhiên nào?","en":"Mark 6.37 on a number line. Which two whole numbers is it between?"}}],
          {"vi":"6,37 nằm giữa 6 và 7, gần 6 hơn, nên làm tròn thành 6. \"Làm tròn xuống\" nghĩa là bỏ phần sau dấu phẩy, không phải bớt đi 1. Kết quả là 6 + 4 = 10.","en":"6.37 lies between 6 and 7 and is nearer 6, so it rounds to 6. Rounding down drops the part after the point; it does not take away 1. The answer is 6 + 4 = 10."},
          {"loai":"day","o":[{"vi":"Nhìn chữ số 3 ở hàng phần mười","en":"Look at the 3 in the tenths place"},{"vi":"Làm tròn xuống, 6 bớt 1 còn 5","en":"Round down: 6 becomes 5"},{"vi":"5 + 4 = 9","en":"5 + 4 = 9"}],"alt":{"vi":"Dãy 3 bước: Nhìn chữ số 3 ở hàng phần mười; Làm tròn xuống, 6 bớt 1 còn 5; 5 + 4 = 9.","en":"Three steps: Look at the 3 in the tenths place; Round down: 6 becomes 5; 5 + 4 = 9."}}),
        q("m5-rd-place-tt6", "m5-round-decimals", 1,
          {"vi":"Que gỗ nằm trên thước như hình. Nếu đẩy que sang phải 1 cm rồi làm tròn chiều dài que tới số tự nhiên gần nhất thì được bao nhiêu?","en":"A stick lies on a ruler as shown. If you push it 1 cm to the right and round its length to the nearest whole number, what do you get?"},
          {"vi":"Vẫn được 7 cm","en":"Still 7 cm"},
          [{"vi":"Tăng thành 8 cm","en":"It goes up to 8 cm","loi":{"vi":"Đầu phải tới vạch xa hơn, còn đầu trái thì ở đâu? Que có dài ra không?","en":"The right end is at a higher mark, but where is the left end? Did the stick get longer?"}},
            {"vi":"Vẫn được 6 cm","en":"Still 6 cm","loi":{"vi":"Khi chữ số sau dấu phẩy là 5 thì quy ước làm tròn thế nào?","en":"What is the rule when the digit after the point is 5?"}},
            {"vi":"Giảm còn 5 cm","en":"It goes down to 5 cm","loi":{"vi":"Đẩy que đi thì hai đầu cùng dời. Con tính lại khoảng cách giữa hai đầu.","en":"When you push the stick, both ends move. Work out the distance between them again."}}],
          {"vi":"Que dài 6,5 cm. Đẩy đi thì que nằm từ vạch 1 tới vạch 7,5, vẫn dài 6,5 cm. Chữ số sau dấu phẩy là 5 nên làm tròn lên thành 7 cm.","en":"The stick is 6.5 cm long. After the push it lies from 1 to 7.5, still 6.5 cm. The digit after the point is 5, so it rounds up to 7 cm."},
          {"loai":"thuoc","dai":10,"tu":0,"den":6.5,"nhan":{"vi":"Que gỗ","en":"Stick"},"alt":{"vi":"Thước dài 10 cm, que gỗ nằm từ vạch 0 đến vạch 6,5 cm.","en":"A 10 cm ruler with a stick lying from 0 to the 6.5 cm mark."}}),
        q("m5-rd-place-tt7", "m5-round-decimals", 2,
          {"vi":"Hoa làm tròn ba số trong bảng tới hàng phần mười. Bước 1: dải A thành 4,3 m. Bước 2: dải B thành 4,3 m. Bước 3: dải C cũng thành 4,3 m. Theo con, bài của Hoa thế nào?","en":"Hoa rounds the three numbers in the table to the nearest tenth. Step 1: strip A becomes 4.3 m. Step 2: strip B becomes 4.3 m. Step 3: strip C becomes 4.3 m too. What do you think of Hoa’s work?"},
          {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong"},
          [{"vi":"Sai bước 1, vì 4,28 phải thành 4,2","en":"Wrong at step 1, because 4.28 should become 4.2","loi":{"vi":"4,28 nằm giữa 4,2 và 4,3. Nó gần số nào hơn?","en":"4.28 lies between 4.2 and 4.3. Which is nearer?"}},
            {"vi":"Sai bước 2, vì 4,34 phải thành 4,4","en":"Wrong at step 2, because 4.34 should become 4.4","loi":{"vi":"4,34 nằm giữa 4,3 và 4,4. Con tính xem nó cách mỗi số bao nhiêu.","en":"4.34 lies between 4.3 and 4.4. Work out how far it is from each."}},
            {"vi":"Sai bước 3, vì 4,25 phải thành 4,2","en":"Wrong at step 3, because 4.25 should become 4.2","loi":{"vi":"4,25 ở đúng giữa hai số. Khi đó quy ước làm tròn thế nào?","en":"4.25 is exactly halfway. What is the rounding rule then?"}}],
          {"vi":"4,28 gần 4,3 hơn 4,2; 4,34 gần 4,3 hơn 4,4; còn 4,25 ở đúng giữa thì quy ước làm tròn lên. Ba dải dài khác nhau nhưng làm tròn ra cùng một số.","en":"4.28 is nearer 4.3 than 4.2; 4.34 is nearer 4.3 than 4.4; and 4.25 is halfway, so it rounds up. Three different lengths round to the same number."},
          {"loai":"bang","cot":[{"vi":"Dải","en":"Strip"},{"vi":"Chiều dài","en":"Length"}],"hang":[[{"vi":"Dải A","en":"Strip A"},{"vi":"4,28 m","en":"4.28 m"}],[{"vi":"Dải B","en":"Strip B"},{"vi":"4,34 m","en":"4.34 m"}],[{"vi":"Dải C","en":"Strip C"},{"vi":"4,25 m","en":"4.25 m"}]],"alt":{"vi":"Bảng. Dải: Dải A, Chiều dài: 4,28 m; Dải: Dải B, Chiều dài: 4,34 m; Dải: Dải C, Chiều dài: 4,25 m.","en":"Table. Strip: Strip A, Length: 4.28 m; Strip: Strip B, Length: 4.34 m; Strip: Strip C, Length: 4.25 m."}}),
        q("m5-rd-place-tt8", "m5-round-decimals", 3,
          {"vi":"Bạn làm tròn số 8,452 tới hàng phần trăm. Nếu làm tròn chính số ấy tới hàng phần mười thì kết quả đổi thế nào?","en":"You round 8.452 to the nearest hundredth. If you round the same number to the nearest tenth instead, how does the result change?"},
          {"vi":"Từ 8,45 thành 8,5","en":"From 8.45 to 8.5"},
          [{"vi":"Từ 8,45 thành 8,4","en":"From 8.45 to 8.4","loi":{"vi":"Con so 8,452 với 8,45, là số ở đúng giữa 8,4 và 8,5.","en":"Compare 8.452 with 8.45, which is halfway between 8.4 and 8.5."}},
            {"vi":"Từ 8,46 thành 8,5","en":"From 8.46 to 8.5","loi":{"vi":"Chữ số cuối là 2. Khi làm tròn tới hàng phần trăm, 8,452 gần 8,45 hay 8,46 hơn?","en":"The last digit is 2. To the nearest hundredth, is 8.452 nearer 8.45 or 8.46?"}},
            {"vi":"Vẫn là 8,45","en":"It stays 8.45","loi":{"vi":"Làm tròn tới hàng phần mười thì sau dấu phẩy còn mấy chữ số?","en":"How many digits are left after the point when you round to tenths?"}}],
          {"vi":"Tới hàng phần trăm: nhìn chữ số 2, được 8,45. Tới hàng phần mười: nhìn chữ số 5, được 8,5. Mỗi lần đều làm tròn từ số ban đầu.","en":"To hundredths: look at the 2 and get 8.45. To tenths: look at the 5 and get 8.5. Each time, round from the original number."}),
        q("m5-rd-use-tt5", "m5-round-decimals", 2,
          {"vi":"Mỗi chiếc bàn cần 2,4 m giấy bọc, lớp có 10 bàn. Nam tính số giấy phải mua như sơ đồ. Con xem từng bước rồi cho biết: bài này đúng chưa?","en":"Each table needs 2.4 m of covering paper, and there are 10 tables. Nam works out how much paper to buy as the chart shows. Check each step: is this work right?"},
          {"vi":"Sai bước 1, vì làm tròn sớm thì bàn nào cũng thiếu","en":"Wrong at step 1, because rounding early leaves every table short"},
          [{"vi":"Sai bước 2, vì phải lấy 2 cộng với 10","en":"Wrong at step 2, because 2 should be added to 10","loi":{"vi":"10 bàn, bàn nào cũng cần chừng ấy giấy. Đó là phép tính gì?","en":"There are 10 tables and each needs that much paper. Which operation is it?"}},
            {"vi":"Sai bước 3, vì mua 20 m thì còn thừa giấy","en":"Wrong at step 3, because 20 m leaves paper over","loi":{"vi":"Con thử chia đều 20 m cho 10 bàn. Mỗi bàn được bao nhiêu, đủ chưa?","en":"Share 20 m among 10 tables. How much does each get, and is it enough?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con tính số giấy cần dùng mà không làm tròn gì, rồi so với 20 m.","en":"Work out the paper needed without any rounding, then compare it with 20 m."}}],
          {"vi":"Cần 2,4 × 10 = 24 m. Bỏ 0,4 m ở mỗi bàn thì 10 bàn thiếu tới 4 m. Nên tính xong rồi mới làm tròn.","en":"The class needs 2.4 × 10 = 24 m. Dropping 0.4 m at each table makes 10 tables 4 m short. Work it out first, then round."},
          {"loai":"day","o":[{"vi":"Làm tròn 2,4 m thành 2 m","en":"Round 2.4 m to 2 m"},{"vi":"2 × 10 = 20 m","en":"2 × 10 = 20 m"},{"vi":"Mua 20 m là đủ","en":"Buying 20 m is enough"}],"alt":{"vi":"Dãy 3 bước: Làm tròn 2,4 m thành 2 m; 2 × 10 = 20 m; Mua 20 m là đủ.","en":"Three steps: Round 2.4 m to 2 m; 2 × 10 = 20 m; Buying 20 m is enough."}}),
        q("m5-rd-use-tt6", "m5-round-decimals", 3,
          {"vi":"Ngăn kéo dài 24,3 cm. Hộp bút dài 24,2 cm nên đặt vừa. Nếu đổi sang hộp dài hơn 0,2 cm thì sao?","en":"A drawer is 24.3 cm long. A pencil case of 24.2 cm fits. What if you use a case that is 0.2 cm longer?"},
          {"vi":"Vẫn làm tròn thành 24 cm, nhưng không vừa","en":"It still rounds to 24 cm, but does not fit"},
          [{"vi":"Vẫn làm tròn thành 24 cm, nên vẫn vừa","en":"It still rounds to 24 cm, so it still fits","loi":{"vi":"Hai số cùng làm tròn thành 24 thì có chắc bằng nhau không? Con so số đo thật.","en":"If two numbers both round to 24, are they sure to be equal? Compare the real lengths."}},
            {"vi":"Làm tròn thành 25 cm, nên không vừa","en":"It rounds to 25 cm, so it does not fit","loi":{"vi":"Con tính chiều dài hộp mới rồi xem chữ số ở hàng phần mười.","en":"Work out the new length, then look at the tenths digit."}},
            {"vi":"Làm tròn thành 25 cm, nhưng vẫn vừa","en":"It rounds to 25 cm, but still fits","loi":{"vi":"Con so chiều dài hộp mới với chiều dài thật của ngăn kéo.","en":"Compare the new case with the real length of the drawer."}}],
          {"vi":"Hộp mới dài 24,2 + 0,2 = 24,4 cm, làm tròn vẫn là 24 cm. Nhưng 24,4 cm dài hơn 24,3 cm nên không vừa. Khi cần đặt lọt, phải so số đo thật.","en":"The new case is 24.2 + 0.2 = 24.4 cm, which still rounds to 24 cm. But 24.4 cm is more than 24.3 cm, so it does not fit. To see if something fits, compare the real lengths."}),
        q("m5-rd-use-tt7", "m5-round-decimals", 0,
          {"vi":"Ba món hàng giá 19 500 đồng, 28 900 đồng và 9 800 đồng. Khang xem mang 60 000 đồng có đủ không như sơ đồ. Nhận xét nào về bài của Khang là đúng?","en":"Three items cost 19 500, 28 900 and 9 800 dong. Khang checks if 60 000 dong is enough as the chart shows. Which comment on Khang’s work is right?"},
          {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong"},
          [{"vi":"Sai bước 1, vì phải làm tròn tới hàng nghìn mới được","en":"Wrong at step 1, because they must be rounded to thousands","loi":{"vi":"Khang cần biết đúng số tiền hay chỉ cần biết có đủ không?","en":"Does Khang need the exact cost, or just whether it is enough?"}},
            {"vi":"Sai bước 2, vì phải cộng giá thật rồi mới làm tròn","en":"Wrong at step 2, because real prices must be added before rounding","loi":{"vi":"Muốn ước lượng cho nhanh, người ta làm tròn để làm gì?","en":"Why do people round when they want a quick estimate?"}},
            {"vi":"Sai bước 3, vì đã làm tròn thì có thể thiếu tiền","en":"Wrong at step 3, because after rounding, the money may fall short","loi":{"vi":"Mỗi giá sau khi làm tròn cao hơn hay thấp hơn giá thật?","en":"Is each rounded price above or below the real one?"}}],
          {"vi":"Cả ba giá đều được làm tròn lên, nên tổng thật chắc chắn không quá 60 000 đồng. Tính đúng là 58 200 đồng, đủ trả.","en":"All three prices were rounded up, so the real total cannot be more than 60 000 dong. The exact total is 58 200 dong, so it is enough."},
          {"loai":"day","o":[{"vi":"Làm tròn: 20 000; 30 000; 10 000","en":"Round: 20 000; 30 000; 10 000"},{"vi":"Cộng lại: 60 000 đồng","en":"Total: 60 000 dong"},{"vi":"Vậy 60 000 đồng là đủ trả","en":"So 60 000 dong is enough"}],"alt":{"vi":"Dãy 3 bước: Làm tròn: 20 000; 30 000; 10 000; Cộng lại: 60 000 đồng; Vậy 60 000 đồng là đủ trả.","en":"Three steps: Round: 20 000; 30 000; 10 000; Total: 60 000 dong; So 60 000 dong is enough."}}),
        q("m5-rd-use-tt8", "m5-round-decimals", 1,
          {"vi":"Cân cũ làm tròn tới hàng phần mười, ghi túi quả nặng 1,5 kg. Nếu đặt chính túi ấy lên cân mới làm tròn tới hàng phần trăm thì cân có thể ghi số nào?","en":"An old scale rounds to the nearest tenth and shows 1.5 kg for a bag of fruit. If the same bag goes on a new scale that rounds to the nearest hundredth, which number could it show?"},
          {"vi":"1,47 kg","en":"1.47 kg"},
          [{"vi":"1,42 kg","en":"1.42 kg","loi":{"vi":"Con làm tròn số này tới hàng phần mười. Có ra số trên cân cũ không?","en":"Round this to the nearest tenth. Does it match the old scale?"}},
            {"vi":"1,56 kg","en":"1.56 kg","loi":{"vi":"Số này bắt đầu bằng 1,5. Nhưng làm tròn tới hàng phần mười thì ra bao nhiêu?","en":"This starts with 1.5. But what does it round to in tenths?"}},
            {"vi":"1,05 kg","en":"1.05 kg","loi":{"vi":"Số này có chữ số 5 ở hàng nào? Con so nó với 1,5.","en":"Which place is the 5 in here? Compare it with 1.5."}}],
          {"vi":"1,47 làm tròn tới hàng phần mười được 1,5, đúng như cân cũ. Còn 1,42 thành 1,4; 1,56 thành 1,6; 1,05 thành 1,1. Cân làm tròn tới hàng nhỏ hơn cho biết sát hơn.","en":"1.47 rounds to 1.5, just as the old scale shows. But 1.42 becomes 1.4, 1.56 becomes 1.6 and 1.05 becomes 1.1. Rounding to a smaller place tells you more exactly."})
      ]
    },
    {
      id: "toan5-tl-so-do", title: {"vi":"Toán 5 · Tìm chỗ nhầm, thử đổi: số đo viết bằng số thập phân","en":"Maths 5 · Spot the slip, try a change: measurements as decimals"}, goal: GOAL,
      levels: [
        lv("m5-md-convert", "Đổi số đo", "Changing measurements"),
        lv("m5-md-apply", "So sánh và dùng số đo", "Comparing and using measurements")
      ],
      questions: [
        q("m5-md-convert-tt5", "m5-measure-decimals", 1,
          {"vi":"Linh vẽ tranh 0,3 giờ rồi dọn bàn 15 phút. Linh tính cả hai việc hết bao nhiêu phút như sơ đồ. Linh làm đúng hết chưa, hay sai ở đâu?","en":"Linh paints for 0.3 hours, then tidies the desk for 15 minutes. Linh works out the total in minutes as the chart shows. Is it all correct, or where does Linh go wrong?"},
          {"vi":"Sai bước 1, vì 1 giờ là 60 phút, không phải 100 phút","en":"Wrong at step 1, because 1 hour is 60 minutes, not 100"},
          [{"vi":"Sai bước 2, vì phải lấy 30 trừ đi 15","en":"Wrong at step 2, because 15 should be taken away from 30","loi":{"vi":"Linh muốn biết thời gian của cả hai việc hay phần chênh nhau?","en":"Does Linh want the time for both jobs or the difference?"}},
            {"vi":"Sai bước 3, vì 45 phút phải ghi thành 0,45 giờ","en":"Wrong at step 3, because 45 minutes must be written as 0.45 hours","loi":{"vi":"Đề bài hỏi theo giờ hay theo phút? Mà 45 phút là mấy phần của một giờ?","en":"Is the answer wanted in hours or minutes? And what part of an hour is 45 minutes?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Nửa giờ viết là 0,5 giờ. Con xem 0,3 giờ có thể dài bằng nửa giờ không.","en":"Half an hour is 0.5 hours. Could 0.3 hours be as long as half an hour?"}}],
          {"vi":"0,3 giờ = 0,3 × 60 = 18 phút. Cả hai việc hết 18 + 15 = 33 phút.","en":"0.3 hours = 0.3 × 60 = 18 minutes. Both jobs take 18 + 15 = 33 minutes."},
          {"loai":"day","o":[{"vi":"0,3 giờ = 30 phút","en":"0.3 hours = 30 minutes"},{"vi":"30 + 15 = 45","en":"30 + 15 = 45"},{"vi":"Cả hai việc hết 45 phút","en":"Both jobs take 45 minutes"}],"alt":{"vi":"Dãy 3 bước: 0,3 giờ = 30 phút; 30 + 15 = 45; Cả hai việc hết 45 phút.","en":"Three steps: 0.3 hours = 30 minutes; 30 + 15 = 45; Both jobs take 45 minutes."}}),
        q("m5-md-convert-tt6", "m5-measure-decimals", 2,
          {"vi":"Bạn viết 3 m 5 cm thành 3,05 m. Nếu số đo là 3 m 5 mm thì viết theo mét thế nào?","en":"You write 3 m 5 cm as 3.05 m. If the length is 3 m 5 mm instead, how do you write it in metres?"},
          {"vi":"3,005 m","en":"3.005 m"},
          [{"vi":"3,05 m","en":"3.05 m","loi":{"vi":"Mi-li-mét và xăng-ti-mét có dài bằng nhau không? Số đo mới dài hơn hay ngắn hơn?","en":"Are a millimetre and a centimetre the same? Is the new length longer or shorter?"}},
            {"vi":"3,5 m","en":"3.5 m","loi":{"vi":"Số này là 3 m và nửa mét nữa. 5 mm có dài chừng ấy không?","en":"This is 3 m and half a metre more. Is 5 mm that long?"}},
            {"vi":"3,0005 m","en":"3.0005 m","loi":{"vi":"1 m chia làm mấy mi-li-mét? Sau dấu phẩy cần mấy chữ số?","en":"How many millimetres make 1 m? How many digits do you need after the point?"}}],
          {"vi":"1 m = 1 000 mm nên 5 mm = 0,005 m, và 3 m 5 mm = 3,005 m. Đổi từ cm sang mm thì chữ số 5 lùi thêm một hàng.","en":"1 m = 1 000 mm, so 5 mm = 0.005 m and 3 m 5 mm = 3.005 m. Changing cm to mm moves the 5 one more place."}),
        q("m5-md-convert-tt7", "m5-measure-decimals", 3,
          {"vi":"Sợi dây dài 2,4 m, cắt bỏ 30 cm. Tú tính phần còn lại như sơ đồ. Theo con, bài của Tú thế nào?","en":"A string is 2.4 m long and 30 cm is cut off. Tu works out what is left as the chart shows. What do you think of Tu’s work?"},
          {"vi":"Sai bước 2, vì 0,4 m là 40 cm","en":"Wrong at step 2, because 0.4 m is 40 cm"},
          [{"vi":"Sai bước 1, vì 2,4 m phải tách thành 2 m và 4 m","en":"Wrong at step 1, because 2.4 m should split into 2 m and 4 m","loi":{"vi":"Chữ số 4 đứng sau dấu phẩy. Nó chỉ mấy phần của một mét?","en":"The 4 is after the point. What part of a metre does it show?"}},
            {"vi":"Sai bước 3, vì phải đổi 30 cm thành 0,03 m","en":"Wrong at step 3, because 30 cm must be changed to 0.03 m","loi":{"vi":"Ở bước 3 hai số đang dùng đơn vị gì? Đã trừ được chưa?","en":"What unit do both numbers use at step 3? Can you subtract already?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con lấy thước dây ra. 0,4 m dài hơn hay ngắn hơn một gang tay?","en":"Take out a tape measure. Is 0.4 m longer or shorter than your hand span?"}}],
          {"vi":"Mỗi phần mười của mét là 10 cm, nên 0,4 m = 40 cm và 2,4 m = 240 cm. Còn lại 240 − 30 = 210 cm.","en":"Each tenth of a metre is 10 cm, so 0.4 m = 40 cm and 2.4 m = 240 cm. 240 − 30 = 210 cm is left."},
          {"loai":"day","o":[{"vi":"2,4 m là 2 m và 0,4 m","en":"2.4 m is 2 m and 0.4 m"},{"vi":"2 m = 200 cm; 0,4 m = 4 cm","en":"2 m = 200 cm; 0.4 m = 4 cm"},{"vi":"204 − 30 = 174 cm","en":"204 − 30 = 174 cm"}],"alt":{"vi":"Dãy 3 bước: 2,4 m là 2 m và 0,4 m; 2 m = 200 cm; 0,4 m = 4 cm; 204 − 30 = 174 cm.","en":"Three steps: 2.4 m is 2 m and 0.4 m; 2 m = 200 cm; 0.4 m = 4 cm; 204 − 30 = 174 cm."}}),
        q("m5-md-convert-tt8", "m5-measure-decimals", 0,
          {"vi":"Cây bút chì đặt trên thước xăng-ti-mét như hình. Nếu ghi chiều dài của nó theo mi-li-mét thì điều gì đổi?","en":"A pencil lies on a centimetre ruler as shown. If you write its length in millimetres, what changes?"},
          {"vi":"Số ghi thành 85, cây bút vẫn dài như cũ","en":"The number becomes 85; the pencil is just as long"},
          [{"vi":"Số ghi thành 85, cây bút dài gấp 10 lần","en":"The number becomes 85; the pencil is 10 times longer","loi":{"vi":"Đổi cách ghi thì cây bút trên bàn có dài ra không?","en":"Does the pencil on the desk grow when you write it differently?"}},
            {"vi":"Số ghi thành 0,85, cây bút vẫn dài như cũ","en":"The number becomes 0.85; the pencil is just as long","loi":{"vi":"Đơn vị nhỏ hơn thì cần nhiều hơn hay ít hơn để đo hết cây bút?","en":"With a smaller unit, do you need more or fewer of them to measure the pencil?"}},
            {"vi":"Số ghi thành 850, cây bút vẫn dài như cũ","en":"The number becomes 850; the pencil is just as long","loi":{"vi":"Con đếm trên thước: mỗi xăng-ti-mét có mấy vạch mi-li-mét?","en":"Look at a ruler. How many millimetres are in each centimetre?"}}],
          {"vi":"1 cm = 10 mm nên 8,5 cm = 85 mm. Đơn vị nhỏ đi 10 lần thì số ghi lớn lên 10 lần, còn cây bút không đổi.","en":"1 cm = 10 mm, so 8.5 cm = 85 mm. The unit is 10 times smaller, so the number is 10 times bigger, but the pencil is the same."},
          {"loai":"thuoc","dai":10,"tu":0,"den":8.5,"nhan":{"vi":"Bút chì","en":"Pencil"},"alt":{"vi":"Thước dài 10 cm, cây bút chì nằm từ vạch 0 đến vạch 8,5 cm.","en":"A 10 cm ruler with a pencil lying from 0 to the 8.5 cm mark."}}),
        q("m5-md-apply-tt5", "m5-measure-decimals", 3,
          {"vi":"Chi tìm chai nhiều nước nhất trong bảng. Bước 1: chai B có 1,2 lít. Bước 2: chai C có 1,3 lít. Bước 3: chai C nhiều nhất. Con xem từng bước rồi cho biết: bài này đúng chưa?","en":"Chi looks for the bottle with the most water in the table. Step 1: bottle B has 1.2 litres. Step 2: bottle C has 1.3 litres. Step 3: bottle C has the most. Check each step: is this work right?"},
          {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong"},
          [{"vi":"Sai bước 1, vì chai B phải là 1,02 lít","en":"Wrong at step 1, because bottle B should be 1.02 litres","loi":{"vi":"1 lít chia làm 10 phần thì mỗi phần bao nhiêu mi-li-lít? 200 ml là mấy phần?","en":"If 1 litre is split into 10 parts, how many millilitres is each? How many parts is 200 ml?"}},
            {"vi":"Sai bước 2, vì chai C phải là 13 lít","en":"Wrong at step 2, because bottle C should be 13 litres","loi":{"vi":"1 300 ml nhiều hơn 1 lít một chút hay nhiều hơn hẳn?","en":"Is 1 300 ml a little more than 1 litre, or far more?"}},
            {"vi":"Sai bước 3, vì 1,25 có nhiều chữ số hơn 1,3","en":"Wrong at step 3, because 1.25 has more digits than 1.3","loi":{"vi":"Con viết 1,3 thành 1,30 rồi so từng hàng với 1,25.","en":"Write 1.3 as 1.30, then compare it with 1.25 place by place."}}],
          {"vi":"Chai A có 1,25 lít, chai B có 1,2 lít, chai C có 1,3 lít. So hàng phần mười: 3 lớn hơn 2, nên chai C nhiều nhất.","en":"Bottle A has 1.25 litres, bottle B has 1.2 and bottle C has 1.3. Compare the tenths: 3 is more than 2, so bottle C has the most."},
          {"loai":"bang","cot":[{"vi":"Chai","en":"Bottle"},{"vi":"Lượng nước","en":"Water"}],"hang":[[{"vi":"Chai A","en":"Bottle A"},{"vi":"1,25 lít","en":"1.25 litres"}],[{"vi":"Chai B","en":"Bottle B"},{"vi":"1 lít 200 ml","en":"1 litre 200 ml"}],[{"vi":"Chai C","en":"Bottle C"},"1 300 ml"]],"alt":{"vi":"Bảng. Chai: Chai A, Lượng nước: 1,25 lít; Chai: Chai B, Lượng nước: 1 lít 200 ml; Chai: Chai C, Lượng nước: 1 300 ml.","en":"Table. Bottle: Bottle A, Water: 1.25 litres; Bottle: Bottle B, Water: 1 litre 200 ml; Bottle: Bottle C, Water: 1 300 ml."}}),
        q("m5-md-apply-tt6", "m5-measure-decimals", 0,
          {"vi":"Hình vẽ hai đường đi tới công viên. Đang sửa đường nên đường nào cũng phải vòng thêm 250 m. Lúc này hai đường chênh nhau bao nhiêu?","en":"The picture shows two ways to the park. Because of roadworks, both ways are now 250 m longer. How far apart are the two distances now?"},
          {"vi":"Vẫn chênh 200 m","en":"Still 200 m apart"},
          [{"vi":"Chênh 450 m","en":"450 m apart","loi":{"vi":"Số này chỉ cộng 250 m cho một đường. Đường kia có phải vòng không?","en":"This adds 250 m to one way only. Does the other way have the detour too?"}},
            {"vi":"Chênh 700 m","en":"700 m apart","loi":{"vi":"Số này cộng cả hai lần 250 m vào phần chênh. Con tính riêng từng đường xem.","en":"This adds both detours to the difference. Work out each way on its own."}},
            {"vi":"Không còn chênh nữa","en":"No difference any more","loi":{"vi":"Hai đường lúc đầu có dài bằng nhau không? Con đổi hết ra mét rồi cộng.","en":"Were the two ways equal at first? Change everything to metres and add."}}],
          {"vi":"Qua chợ: 850 + 450 = 1 300 m. Qua cầu: 700 + 800 = 1 500 m, chênh 200 m. Cùng thêm 250 m thành 1 550 m và 1 750 m, vẫn chênh 200 m.","en":"By the market: 850 + 450 = 1 300 m. By the bridge: 700 + 800 = 1 500 m, 200 m apart. With 250 m more each, they are 1 550 m and 1 750 m, still 200 m apart."},
          {"loai":"duong","duong":[{"ten":{"vi":"Qua chợ","en":"By the market"},"chang":[{"vi":"0,85 km","en":"0.85 km"},{"vi":"450 m","en":"450 m"}]},{"ten":{"vi":"Qua cầu","en":"By the bridge"},"chang":[{"vi":"0,7 km","en":"0.7 km"},{"vi":"800 m","en":"800 m"}]}],"alt":{"vi":"Hai đường đi. Qua chợ: 0,85 km rồi 450 m. Qua cầu: 0,7 km rồi 800 m.","en":"Two ways. By the market: 0.85 km then 450 m. By the bridge: 0.7 km then 800 m."}}),
        q("m5-md-apply-tt7", "m5-measure-decimals", 1,
          {"vi":"Hai túi gạo nặng 2,5 kg và 2 kg 45 g. Đức tìm túi nặng hơn như sơ đồ. Nhận xét nào về bài của Đức là đúng?","en":"Two bags of rice weigh 2.5 kg and 2 kg 45 g. Duc finds the heavier one as the chart shows. Which comment on Duc’s work is right?"},
          {"vi":"Sai bước 3, vì phải so hàng phần mười trước","en":"Wrong at step 3, because the tenths must be compared first"},
          [{"vi":"Sai bước 1, vì 2 kg 45 g phải là 2,45 kg","en":"Wrong at step 1, because 2 kg 45 g should be 2.45 kg","loi":{"vi":"Nửa ki-lô-gam là 500 g. 45 g có gần nửa ki-lô-gam không?","en":"Half a kilogram is 500 g. Is 45 g close to half a kilogram?"}},
            {"vi":"Sai bước 2, vì phần nguyên của hai số khác nhau","en":"Wrong at step 2, because the whole parts are different","loi":{"vi":"Con đọc chữ số đứng trước dấu phẩy ở từng số.","en":"Read the digit before the point in each number."}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con đổi cả hai túi ra gam rồi so lại.","en":"Change both bags to grams and compare again."}}],
          {"vi":"2,5 = 2,500. So hàng phần mười: 5 lớn hơn 0, nên 2,5 kg nặng hơn 2,045 kg. Theo gam là 2 500 g và 2 045 g.","en":"2.5 = 2.500. Compare the tenths: 5 is more than 0, so 2.5 kg is heavier than 2.045 kg. In grams, that is 2 500 g and 2 045 g."},
          {"loai":"day","o":[{"vi":"2 kg 45 g = 2,045 kg","en":"2 kg 45 g = 2.045 kg"},{"vi":"Phần nguyên đều là 2","en":"Both whole parts are 2"},{"vi":"45 lớn hơn 5: chọn túi 2,045 kg","en":"45 beats 5: choose 2.045 kg"}],"alt":{"vi":"Dãy 3 bước: 2 kg 45 g = 2,045 kg; Phần nguyên đều là 2; 45 lớn hơn 5: chọn túi 2,045 kg.","en":"Three steps: 2 kg 45 g = 2.045 kg; Both whole parts are 2; 45 beats 5: choose 2.045 kg."}}),
        q("m5-md-apply-tt8", "m5-measure-decimals", 2,
          {"vi":"Biểu đồ ghi cân nặng ba quả dưa. Gọt vỏ xong, quả nào cũng nhẹ đi 0,15 kg. Lúc này quả nặng nhất nặng bao nhiêu ki-lô-gam?","en":"The chart shows the mass of three melons. After peeling, each one is 0.15 kg lighter. How many kilograms is the heaviest one now?"},
          {"vi":"1,05 kg","en":"1.05 kg"},
          [{"vi":"1,15 kg","en":"1.15 kg","loi":{"vi":"Con cộng ngược: 1,15 thêm 0,15 thì có ra cân nặng lúc đầu không?","en":"Add back: does 1.15 and 0.15 make the mass at the start?"}},
            {"vi":"1,35 kg","en":"1.35 kg","loi":{"vi":"Bỏ vỏ đi thì quả dưa nặng thêm hay nhẹ bớt?","en":"Without its peel, is a melon heavier or lighter?"}},
            {"vi":"0,85 kg","en":"0.85 kg","loi":{"vi":"Số này là của một quả khác. Con tìm lại cột cao nhất.","en":"This belongs to another melon. Find the tallest bar again."}}],
          {"vi":"Quả B nặng nhất: 1 200 g = 1,2 kg. Quả nào cũng nhẹ đi như nhau nên quả B vẫn nặng nhất: 1,2 − 0,15 = 1,05 kg.","en":"Melon B is the heaviest: 1 200 g = 1.2 kg. All lose the same amount, so B is still the heaviest: 1.2 − 0.15 = 1.05 kg."},
          {"loai":"cot","donVi":{"vi":"Gam","en":"Grams"},"vach":200,"cot":[{"so":800,"nhan":{"vi":"Quả A","en":"Melon A"}},{"so":1200,"nhan":{"vi":"Quả B","en":"Melon B"}},{"so":1000,"nhan":{"vi":"Quả C","en":"Melon C"}}],"alt":{"vi":"Biểu đồ cột, đơn vị gam, mỗi vạch 200: Quả A 800, Quả B 1200, Quả C 1000.","en":"Bar chart in grams, 200 per mark: Melon A 800, Melon B 1200, Melon C 1000."}})
      ]
    },
    {
      id: "toan5-tl-hon-so", title: {"vi":"Toán 5 · Tìm chỗ nhầm, thử đổi: hỗn số","en":"Maths 5 · Spot the slip, try a change: mixed numbers"}, goal: GOAL,
      levels: [
        lv("m5-mn-convert", "Hỗn số và phân số", "Mixed numbers and fractions"),
        lv("m5-mn-compare", "So sánh hỗn số", "Comparing mixed numbers")
      ],
      questions: [
        q("m5-mn-convert-tt5", "m5-mixed-numbers", 1,
          {"vi":"An đổi 17/5 thành hỗn số như sơ đồ. An làm đúng hết chưa, hay sai ở đâu?","en":"An changes 17/5 into a mixed number as the chart shows. Is it all correct, or where does An go wrong?"},
          {"vi":"Sai bước 2, vì phần nguyên là thương 3, không phải số dư","en":"Wrong at step 2, because the whole part is the 3, not the remainder"},
          [{"vi":"Sai bước 1, vì 17 chia 5 phải được 3 dư 3","en":"Wrong at step 1, because 17 ÷ 5 should be 3 remainder 3","loi":{"vi":"Con lấy 5 × 3 rồi thêm số dư. Có ra 17 không?","en":"Work out 5 × 3 and add the remainder. Do you get 17?"}},
            {"vi":"Sai bước 3, vì mẫu số mới phải là 3","en":"Wrong at step 3, because the new bottom should be 3","loi":{"vi":"Mỗi phần vẫn là một phần năm hay đã đổi cỡ?","en":"Is each part still a fifth, or has its size changed?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con đổi kết quả của An ngược lại thành phân số. Có về 17/5 không?","en":"Change An’s answer back into a fraction. Do you get 17/5?"}}],
          {"vi":"17 phần năm gom được 3 cái nguyên (15 phần năm) và còn 2 phần năm. Vậy 17/5 = 3 và 2/5.","en":"17 fifths make 3 wholes (15 fifths) with 2 fifths left. So 17/5 = 3 and 2/5."},
          {"loai":"day","o":[{"vi":"17 : 5 = 3 dư 2","en":"17 ÷ 5 = 3 remainder 2"},{"vi":"Phần nguyên là 2","en":"The whole part is 2"},{"vi":"Vậy 17/5 = 2 và 3/5","en":"So 17/5 = 2 and 3/5"}],"alt":{"vi":"Dãy 3 bước: 17 : 5 = 3 dư 2; Phần nguyên là 2; Vậy 17/5 = 2 và 3/5.","en":"Three steps: 17 ÷ 5 = 3 remainder 2; The whole part is 2; So 17/5 = 2 and 3/5."}}),
        q("m5-mn-convert-tt6", "m5-mixed-numbers", 3,
          {"vi":"Bạn đổi 3 và 2/7 thành phân số có mẫu số 7. Nếu phần nguyên tăng thêm 1, phần phân số như cũ, thì tử số của phân số ấy thế nào?","en":"You change 3 and 2/7 into a fraction with 7 at the bottom. If the whole part goes up by 1 and the fraction part stays, what happens to the top number?"},
          {"vi":"Tăng thêm 7","en":"It goes up by 7"},
          [{"vi":"Tăng thêm 1","en":"It goes up by 1","loi":{"vi":"Thêm một cái nguyên là thêm mấy phần bảy?","en":"One more whole is how many more sevenths?"}},
            {"vi":"Tăng thêm 2","en":"It goes up by 2","loi":{"vi":"Phần 2/7 có đổi không? Cái mới thêm vào là gì?","en":"Does the 2/7 change? What is the new thing being added?"}},
            {"vi":"Tăng thêm 9","en":"It goes up by 9","loi":{"vi":"Con tính hai tử số, lúc trước và lúc sau, rồi mới tìm phần chênh.","en":"Work out both top numbers, before and after, then find the difference."}}],
          {"vi":"3 và 2/7 = 23/7, còn 4 và 2/7 = 30/7. Một cái nguyên là 7 phần bảy nên tử số tăng thêm 7.","en":"3 and 2/7 = 23/7, while 4 and 2/7 = 30/7. One whole is 7 sevenths, so the top number goes up by 7."}),
        q("m5-mn-convert-tt7", "m5-mixed-numbers", 0,
          {"vi":"Hà đổi 2 và 3/4 thành phân số như sơ đồ. Theo con, bài của Hà thế nào?","en":"Ha changes 2 and 3/4 into a fraction as the chart shows. What do you think of Ha’s work?"},
          {"vi":"Sai bước 3, vì mỗi phần vẫn là phần tư, mẫu số là 4","en":"Wrong at step 3, because the parts are still quarters, so the bottom is 4"},
          [{"vi":"Sai bước 1, vì phải lấy 2 nhân với tử số 3","en":"Wrong at step 1, because 2 should be multiplied by the top, 3","loi":{"vi":"Mỗi cái bánh cắt thành mấy phần? Hai cái thì có mấy phần?","en":"How many parts is each cake cut into? So how many in two cakes?"}},
            {"vi":"Sai bước 2, vì phải lấy 8 trừ đi 3","en":"Wrong at step 2, because 3 should be taken away from 8","loi":{"vi":"Ngoài hai cái nguyên, Hà còn thêm hay bớt 3 phần tư?","en":"Besides the two wholes, are 3 quarters added or taken away?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"11/8 lớn hơn 1 một chút. Con so nó với 2 và 3/4 xem.","en":"11/8 is a little more than 1. Compare it with 2 and 3/4."}}],
          {"vi":"2 cái nguyên là 8 phần tư, thêm 3 phần tư là 11 phần tư: 11/4. Số 8 là số phần, không phải cỡ của mỗi phần.","en":"2 wholes are 8 quarters, and 3 more make 11 quarters: 11/4. The 8 counts parts; it is not the size of each part."},
          {"loai":"day","o":[{"vi":"2 × 4 = 8 phần","en":"2 × 4 = 8 parts"},{"vi":"8 + 3 = 11 phần","en":"8 + 3 = 11 parts"},{"vi":"Vậy được 11/8","en":"So it is 11/8"}],"alt":{"vi":"Dãy 3 bước: 2 × 4 = 8 phần; 8 + 3 = 11 phần; Vậy được 11/8.","en":"Three steps: 2 × 4 = 8 parts; 8 + 3 = 11 parts; So it is 11/8."}}),
        q("m5-mn-convert-tt8", "m5-mixed-numbers", 2,
          {"vi":"Biểu đồ tranh ghi số gói bánh trên hai kệ. Cứ 4 gói thì đầy một hộp. Nếu có thêm 3 gói nữa thì xếp được bao nhiêu hộp?","en":"The picture chart shows the packs of biscuits on two shelves. 4 packs fill a box. If there are 3 more packs, how many boxes can be filled?"},
          {"vi":"3 hộp","en":"3 boxes"},
          [{"vi":"2 và 1/4 hộp","en":"2 and 1/4 boxes","loi":{"vi":"Đây là lúc chưa có thêm. Còn 3 gói mới thì sao?","en":"This is before the extra packs. What about the 3 new ones?"}},
            {"vi":"2 và 3/4 hộp","en":"2 and 3/4 boxes","loi":{"vi":"Ngoài các gói mới, lúc đầu còn gói lẻ nào chưa đủ hộp không?","en":"Besides the new packs, was there an odd pack left over at first?"}},
            {"vi":"5 và 1/4 hộp","en":"5 and 1/4 boxes","loi":{"vi":"Thêm 3 gói hay thêm 3 hộp? Một hộp có mấy gói?","en":"Is it 3 more packs or 3 more boxes? How many packs are in a box?"}}],
          {"vi":"Hai kệ có 4 + 5 = 9 gói, tức 9/4 = 2 và 1/4 hộp. Thêm 3 gói là 12 gói: 12/4 = 3 hộp đầy.","en":"The shelves hold 4 + 5 = 9 packs, which is 9/4 = 2 and 1/4 boxes. With 3 more there are 12 packs: 12/4 = 3 full boxes."},
          {"loai":"tranh","moiHinh":2,"vat":{"vi":"gói","en":"packs"},"hang":[{"soHinh":2,"nhan":{"vi":"Kệ trên","en":"Top shelf"}},{"soHinh":2.5,"nhan":{"vi":"Kệ dưới","en":"Low shelf"}}],"alt":{"vi":"Biểu đồ tranh, mỗi hình là 2 gói: Kệ trên 2 hình, Kệ dưới 2 hình rưỡi.","en":"Picture chart, each picture is 2 packs: Top shelf 2 pictures, Low shelf 2 and a half pictures."}}),
        q("m5-mn-compare-tt5", "m5-mixed-numbers", 3,
          {"vi":"Bình so sánh 3 và 1/5 với 2 và 4/5 như sơ đồ. Con xem từng bước rồi cho biết: bài này đúng chưa?","en":"Binh compares 3 and 1/5 with 2 and 4/5 as the chart shows. Check each step: is this work right?"},
          {"vi":"Sai bước 1, vì phải so phần nguyên trước","en":"Wrong at step 1, because the whole parts must be compared first"},
          [{"vi":"Sai bước 2, vì 1/5 lớn hơn 4/5","en":"Wrong at step 2, because 1/5 is more than 4/5","loi":{"vi":"Cùng là phần năm, 1 phần hay 4 phần nhiều hơn?","en":"They are all fifths. Which is more, 1 part or 4 parts?"}},
            {"vi":"Sai bước 3, vì hai số này phải bằng nhau","en":"Wrong at step 3, because the two numbers must be equal","loi":{"vi":"Con đổi cả hai số ra phần năm rồi so tử số.","en":"Change both numbers into fifths and compare the tops."}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con vẽ 3 cái bánh và một miếng nhỏ, rồi 2 cái bánh và một miếng to. Bên nào nhiều hơn?","en":"Draw 3 cakes and a small piece, then 2 cakes and a big piece. Which side has more?"}}],
          {"vi":"Phần nguyên 3 lớn hơn 2, nên 3 và 1/5 lớn hơn 2 và 4/5. Chỉ khi phần nguyên bằng nhau mới so tới phần phân số.","en":"3 wholes is more than 2 wholes, so 3 and 1/5 is more than 2 and 4/5. Compare the fraction parts only when the wholes are equal."},
          {"loai":"day","o":[{"vi":"Chỉ so hai phần phân số","en":"Compare only the fraction parts"},{"vi":"4/5 lớn hơn 1/5","en":"4/5 is more than 1/5"},{"vi":"Vậy 2 và 4/5 lớn hơn","en":"So 2 and 4/5 is more"}],"alt":{"vi":"Dãy 3 bước: Chỉ so hai phần phân số; 4/5 lớn hơn 1/5; Vậy 2 và 4/5 lớn hơn.","en":"Three steps: Compare only the fraction parts; 4/5 is more than 1/5; So 2 and 4/5 is more."}}),
        q("m5-mn-compare-tt6", "m5-mixed-numbers", 1,
          {"vi":"Trên tia số, từ 2 đến 3 chia thành 4 phần bằng nhau, điểm M ở vạch thứ 3 sau số 2. Nếu chia đôi mỗi phần để có 8 phần bằng nhau thì điểm M thế nào?","en":"On a number line, the space from 2 to 3 is split into 4 equal parts, and point M is at the third mark after 2. If each part is halved to make 8 equal parts, what about M?"},
          {"vi":"Ở vạch thứ 6, vẫn chỉ số ấy","en":"At the sixth mark, still the same number"},
          [{"vi":"Ở vạch thứ 6, chỉ số lớn gấp đôi","en":"At the sixth mark, a number twice as big","loi":{"vi":"Kẻ thêm vạch thì điểm M có chạy đi đâu không?","en":"Does M move when you draw more marks?"}},
            {"vi":"Ở vạch thứ 3, vẫn chỉ số ấy","en":"At the third mark, still the same number","loi":{"vi":"Giữa số 2 và điểm M có thêm vạch mới nào không?","en":"Are there any new marks between 2 and M?"}},
            {"vi":"Ở vạch thứ 7, vẫn chỉ số ấy","en":"At the seventh mark, still the same number","loi":{"vi":"Mỗi phần cũ thành mấy phần mới? Con đếm lại từ số 2.","en":"How many new parts does each old part make? Count again from 2."}}],
          {"vi":"Điểm M đứng yên nên vẫn chỉ số cũ. 3 phần cũ thành 6 phần mới: 2 và 3/4 = 2 và 6/8.","en":"M does not move, so it shows the same number. 3 old parts become 6 new ones: 2 and 3/4 = 2 and 6/8."}),
        q("m5-mn-compare-tt7", "m5-mixed-numbers", 2,
          {"vi":"Long tìm thanh gỗ dài nhất trong bảng. Bước 1: bỏ thanh C vì ngắn hơn 3 m. Bước 2: 2/5 = 4/10 và 1/2 = 5/10. Bước 3: thanh B dài nhất. Nhận xét nào về bài của Long là đúng?","en":"Long looks for the longest plank in the table. Step 1: leave out C, as it is under 3 m. Step 2: 2/5 = 4/10 and 1/2 = 5/10. Step 3: plank B is the longest. Which comment on Long’s work is right?"},
          {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong"},
          [{"vi":"Sai bước 1, vì 9/10 lớn nhất nên phải giữ thanh C","en":"Wrong at step 1, because 9/10 is the biggest, so C must stay","loi":{"vi":"Thanh C còn thiếu bao nhiêu nữa mới đủ 3 m?","en":"How much more does plank C need to reach 3 m?"}},
            {"vi":"Sai bước 2, vì 2/5 phải bằng 2/10","en":"Wrong at step 2, because 2/5 should be 2/10","loi":{"vi":"Chia đôi mỗi phần năm thì số phần có tăng theo không?","en":"If you halve each fifth, does the number of parts grow too?"}},
            {"vi":"Sai bước 3, vì 2/5 có tử số lớn hơn nên thanh A dài nhất","en":"Wrong at step 3, because 2/5 has the bigger top, so A is the longest","loi":{"vi":"Một phần năm và một phần hai có to bằng nhau không?","en":"Are a fifth and a half the same size?"}}],
          {"vi":"Thanh C chưa tới 3 m nên bỏ ra trước. Thanh A và B cùng phần nguyên 3, mà 5/10 lớn hơn 4/10, nên thanh B dài nhất.","en":"Plank C is under 3 m, so it goes first. A and B both have 3 wholes, and 5/10 is more than 4/10, so B is the longest."},
          {"loai":"bang","cot":[{"vi":"Thanh","en":"Plank"},{"vi":"Độ dài","en":"Length"}],"hang":[[{"vi":"Thanh A","en":"Plank A"},{"vi":"3 và 2/5 m","en":"3 and 2/5 m"}],[{"vi":"Thanh B","en":"Plank B"},{"vi":"3 và 1/2 m","en":"3 and 1/2 m"}],[{"vi":"Thanh C","en":"Plank C"},{"vi":"2 và 9/10 m","en":"2 and 9/10 m"}]],"alt":{"vi":"Bảng. Thanh: Thanh A, Độ dài: 3 và 2/5 m; Thanh: Thanh B, Độ dài: 3 và 1/2 m; Thanh: Thanh C, Độ dài: 2 và 9/10 m.","en":"Table. Plank: Plank A, Length: 3 and 2/5 m; Plank: Plank B, Length: 3 and 1/2 m; Plank: Plank C, Length: 2 and 9/10 m."}}),
        q("m5-mn-compare-tt8", "m5-mixed-numbers", 0,
          {"vi":"Hai sợi dây dài 4 và 1/3 m và 4 và 2/3 m. Nếu cắt ở mỗi sợi một đoạn dài 2/3 m thì sợi nào còn dài từ 4 m trở lên?","en":"Two strings are 4 and 1/3 m and 4 and 2/3 m long. If 2/3 m is cut off each one, which string is still 4 m or longer?"},
          {"vi":"Chỉ sợi dài hơn","en":"Only the longer one"},
          [{"vi":"Chỉ sợi ngắn hơn","en":"Only the shorter one","loi":{"vi":"Sợi ngắn có 1/3 m ngoài 4 m. Cắt 2/3 m thì lấy vào đâu?","en":"The shorter one has 1/3 m beyond 4 m. Where does the 2/3 m come from?"}},
            {"vi":"Cả hai sợi","en":"Both of them","loi":{"vi":"Con tính riêng từng sợi. Phần lẻ của sợi nào không đủ để cắt?","en":"Work out each string on its own. Which one has too small a fraction part to cut from?"}},
            {"vi":"Không sợi nào","en":"Neither of them","loi":{"vi":"Sợi dài có phần lẻ đúng bằng đoạn cắt đi. Cắt xong còn lại gì?","en":"The longer one has a fraction part equal to the piece cut off. What is left?"}}],
          {"vi":"Sợi dài: 4 và 2/3 − 2/3 = 4 m. Sợi ngắn chỉ có 1/3 m lẻ nên phải lấy thêm ở phần nguyên: 13/3 − 2/3 = 11/3 = 3 và 2/3 m.","en":"Longer string: 4 and 2/3 − 2/3 = 4 m. The shorter one has only 1/3 m extra, so the wholes must be used too: 13/3 − 2/3 = 11/3 = 3 and 2/3 m."})
      ]
    },
    {
      id: "toan5-tl-phep-tinh", title: {"vi":"Toán 5 · Tìm chỗ nhầm, thử đổi: phép tính với số thập phân","en":"Maths 5 · Spot the slip, try a change: calculating with decimals"}, goal: GOAL,
      levels: [
        lv("m5-do-addsub", "Cộng, trừ số thập phân", "Adding and subtracting decimals"),
        lv("m5-do-muldiv", "Nhân, chia số thập phân", "Multiplying and dividing decimals")
      ],
      questions: [
        q("m5-do-addsub-tt5", "m5-decimal-ops", 2,
          {"vi":"Hai hộp sữa có 0,8 lít và 0,5 lít. Mai rót ra 0,1 lít rồi tính phần còn lại như sơ đồ. Mai làm đúng hết chưa, hay sai ở đâu?","en":"Two cartons hold 0.8 litres and 0.5 litres of milk. Mai pours out 0.1 litres, then works out what is left as the chart shows. Is it all correct, or where does Mai go wrong?"},
          {"vi":"Sai bước 2, vì 13 phần mười là 1,3","en":"Wrong at step 2, because 13 tenths is 1.3"},
          [{"vi":"Sai bước 1, vì 0,8 là 80 phần mười","en":"Wrong at step 1, because 0.8 is 80 tenths","loi":{"vi":"Một lít chia thành 10 phần bằng nhau. 0,8 lít là mấy phần?","en":"Split a litre into 10 equal parts. How many parts is 0.8 litres?"}},
            {"vi":"Sai bước 3, vì 0,13 bớt 0,1 phải còn 0,12","en":"Wrong at step 3, because 0.13 take away 0.1 should be 0.12","loi":{"vi":"Chữ số 1 trong 0,1 thẳng cột với chữ số nào của 0,13?","en":"Which digit of 0.13 lines up with the 1 in 0.1?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Riêng hộp thứ nhất đã có 0,8 lít. Con so số ấy với phần còn lại Mai tìm được.","en":"The first carton alone holds 0.8 litres. Compare that with what Mai says is left."}}],
          {"vi":"10 phần mười là 1 lít, nên 13 phần mười là 1,3 lít. Còn lại 1,3 − 0,1 = 1,2 lít.","en":"10 tenths make 1 litre, so 13 tenths is 1.3 litres. 1.3 − 0.1 = 1.2 litres are left."},
          {"loai":"day","o":[{"vi":"8 phần mười và 5 phần mười","en":"8 tenths and 5 tenths"},{"vi":"Được 13 phần mười, là 0,13 lít","en":"13 tenths, which is 0.13 litres"},{"vi":"0,13 − 0,1 = 0,03 lít","en":"0.13 − 0.1 = 0.03 litres"}],"alt":{"vi":"Dãy 3 bước: 8 phần mười và 5 phần mười; Được 13 phần mười, là 0,13 lít; 0,13 − 0,1 = 0,03 lít.","en":"Three steps: 8 tenths and 5 tenths; 13 tenths, which is 0.13 litres; 0.13 − 0.1 = 0.03 litres."}}),
        q("m5-do-addsub-tt6", "m5-decimal-ops", 0,
          {"vi":"Hai túi gạo nặng 3,45 kg và 2,6 kg. Nếu xúc 0,5 kg từ túi nhẹ sang túi nặng thì tổng và phần chênh của hai túi thế nào?","en":"Two bags of rice weigh 3.45 kg and 2.6 kg. If 0.5 kg is moved from the lighter bag to the heavier one, what happens to the total and the difference?"},
          {"vi":"Tổng như cũ, chênh thêm 1 kg","en":"Same total, 1 kg further apart"},
          [{"vi":"Tổng như cũ, chênh thêm 0,5 kg","en":"Same total, 0.5 kg further apart","loi":{"vi":"Túi nặng thêm 0,5 kg. Còn túi nhẹ có đứng yên không?","en":"The heavier bag gains 0.5 kg. Does the lighter bag stay the same?"}},
            {"vi":"Tổng thêm 0,5 kg, chênh như cũ","en":"0.5 kg more in total, same difference","loi":{"vi":"Chỗ gạo thêm vào túi này lấy từ đâu ra?","en":"Where does the rice added to one bag come from?"}},
            {"vi":"Tổng như cũ, chênh như cũ","en":"Same total, same difference","loi":{"vi":"Con tính cân nặng mới của từng túi rồi lấy hiệu.","en":"Work out the new mass of each bag, then find the difference."}}],
          {"vi":"Tổng vẫn là 6,05 kg vì gạo chỉ chuyển chỗ. Hai túi thành 3,95 kg và 2,1 kg: chênh 1,85 kg, trước đó chênh 0,85 kg, nên chênh thêm 1 kg.","en":"The total is still 6.05 kg, as the rice only moves. The bags become 3.95 kg and 2.1 kg: 1.85 kg apart instead of 0.85 kg, so 1 kg further apart."}),
        q("m5-do-addsub-tt7", "m5-decimal-ops", 3,
          {"vi":"Cuộn dây điện dài 12,5 m, đã dùng 3,48 m. Sơn tính phần còn lại như sơ đồ. Theo con, bài của Sơn thế nào?","en":"A roll of wire is 12.5 m long and 3.48 m has been used. Son works out what is left as the chart shows. What do you think of Son’s work?"},
          {"vi":"Sai bước 1, vì số 0 phải thêm vào cuối: 12,50","en":"Wrong at step 1, because the 0 goes at the end: 12.50"},
          [{"vi":"Sai bước 2, vì 12,05 trừ 3,48 phải bằng 9,57","en":"Wrong at step 2, because 12.05 − 3.48 should be 9.57","loi":{"vi":"Con cộng ngược: 9,57 thêm 3,48 thì được bao nhiêu?","en":"Add back: what do 9.57 and 3.48 make?"}},
            {"vi":"Sai bước 3, vì phải cộng thêm 3,48 vào kết quả","en":"Wrong at step 3, because 3.48 must be added to the result","loi":{"vi":"Đề bài hỏi phần đã dùng, phần còn lại hay cả cuộn?","en":"Is the question about the used part, the part left or the whole roll?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"12,5 m là 12 m và nửa mét. Con xem Sơn có đổi độ dài cuộn dây không.","en":"12.5 m is 12 m and half a metre. See if Son has changed the length of the roll."}}],
          {"vi":"Thêm 0 vào cuối thì số không đổi: 12,5 = 12,50. Còn 12,05 bé hơn 12,5. Phần còn lại là 12,50 − 3,48 = 9,02 m.","en":"Adding 0 at the end keeps the number the same: 12.5 = 12.50. But 12.05 is less than 12.5. What is left is 12.50 − 3.48 = 9.02 m."},
          {"loai":"day","o":[{"vi":"Viết 12,5 thành 12,05","en":"Write 12.5 as 12.05"},{"vi":"12,05 − 3,48 = 8,57","en":"12.05 − 3.48 = 8.57"},{"vi":"Còn lại 8,57 m","en":"8.57 m is left"}],"alt":{"vi":"Dãy 3 bước: Viết 12,5 thành 12,05; 12,05 − 3,48 = 8,57; Còn lại 8,57 m.","en":"Three steps: Write 12.5 as 12.05; 12.05 − 3.48 = 8.57; 8.57 m is left."}}),
        q("m5-do-addsub-tt8", "m5-decimal-ops", 1,
          {"vi":"Dây xanh dài 7,4 m, dây đỏ dài 2,85 m. Nếu nối thêm 0,6 m vào dây xanh và cắt bớt 0,4 m ở dây đỏ thì hai dây chênh nhau thế nào?","en":"A blue rope is 7.4 m and a red rope is 2.85 m. If 0.6 m is added to the blue rope and 0.4 m is cut off the red one, how does the difference change?"},
          {"vi":"Chênh thêm 1 m","en":"1 m more apart"},
          [{"vi":"Chênh thêm 0,2 m","en":"0.2 m more apart","loi":{"vi":"Con vẽ hai dây cạnh nhau. Cắt dây ngắn thì khoảng chênh rộng ra hay hẹp lại?","en":"Draw the ropes side by side. When the short one is cut, does the gap grow or shrink?"}},
            {"vi":"Chênh bớt 0,2 m","en":"0.2 m less apart","loi":{"vi":"Dây dài được nối thêm. Hai dây có thể gần bằng nhau hơn không?","en":"The long rope gets longer. Could the ropes be closer in length?"}},
            {"vi":"Chênh thêm 0,6 m","en":"0.6 m more apart","loi":{"vi":"Số này mới tính dây xanh. Còn dây đỏ thì sao?","en":"This counts only the blue rope. What about the red one?"}}],
          {"vi":"Lúc đầu chênh 7,4 − 2,85 = 4,55 m. Sau đó là 8 − 2,45 = 5,55 m. Dây dài thêm 0,6 m, dây ngắn bớt 0,4 m, nên chênh thêm 0,6 + 0,4 = 1 m.","en":"At first the gap is 7.4 − 2.85 = 4.55 m. Then it is 8 − 2.45 = 5.55 m. The long one gains 0.6 m and the short one loses 0.4 m, so the gap grows by 0.6 + 0.4 = 1 m."}),
        q("m5-do-muldiv-tt5", "m5-decimal-ops", 1,
          {"vi":"Chia đều 6,15 kg cam vào 3 giỏ. Quân tính cân nặng mỗi giỏ như sơ đồ. Con xem từng bước rồi cho biết: bài này đúng chưa?","en":"6.15 kg of oranges are shared equally into 3 baskets. Quan works out the mass of each as the chart shows. Check each step: is this work right?"},
          {"vi":"Sai bước 3, vì phải viết 0 ở hàng phần mười trước số 5","en":"Wrong at step 3, because a 0 must go in the tenths place before the 5"},
          [{"vi":"Sai bước 1, vì chưa được viết dấu phẩy ở thương","en":"Wrong at step 1, because the point cannot be written yet","loi":{"vi":"Chia xong phần nguyên thì sắp chia tới hàng nào?","en":"After the whole part, which place comes next?"}},
            {"vi":"Sai bước 2, vì 1 phần mười chia 3 được 3","en":"Wrong at step 2, because 1 tenth ÷ 3 is 3","loi":{"vi":"Có 1 phần mười mà chia cho 3 giỏ. Mỗi giỏ được trọn một phần mười không?","en":"There is 1 tenth for 3 baskets. Does each get a whole tenth?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con nhân 2,5 với 3. Có ra lại số cam lúc đầu không?","en":"Multiply 2.5 by 3. Do you get the oranges back?"}}],
          {"vi":"Hàng phần mười không đủ chia thì viết 0 ở đó, rồi mới chia tiếp 15 phần trăm. Mỗi giỏ 2,05 kg. Thử lại: 2,05 × 3 = 6,15.","en":"When the tenths cannot be shared, write 0 there, then share the 15 hundredths. Each basket gets 2.05 kg. Check: 2.05 × 3 = 6.15."},
          {"loai":"day","o":[{"vi":"6 : 3 = 2, viết 2 rồi dấu phẩy","en":"6 ÷ 3 = 2: write 2, then the point"},{"vi":"1 phần mười không đủ chia cho 3","en":"1 tenth is not enough for 3"},{"vi":"15 : 3 = 5, được 2,5 kg","en":"15 ÷ 3 = 5, so 2.5 kg"}],"alt":{"vi":"Dãy 3 bước: 6 : 3 = 2, viết 2 rồi dấu phẩy; 1 phần mười không đủ chia cho 3; 15 : 3 = 5, được 2,5 kg.","en":"Three steps: 6 ÷ 3 = 2: write 2, then the point; 1 tenth is not enough for 3; 15 ÷ 3 = 5, so 2.5 kg."}}),
        q("m5-do-muldiv-tt6", "m5-decimal-ops", 2,
          {"vi":"Rót đều 9,6 lít nước vào 4 bình. Nếu số nước gấp đôi và số bình cũng gấp đôi thì mỗi bình có bao nhiêu?","en":"9.6 litres of water are poured equally into 4 jugs. If there is twice as much water and twice as many jugs, how much is in each jug?"},
          {"vi":"Vẫn như cũ","en":"The same as before"},
          [{"vi":"Gấp đôi lúc đầu","en":"Twice as much","loi":{"vi":"Số này chỉ tính nước nhiều lên. Có thêm bình để chia không?","en":"This counts only the extra water. Are there more jugs to share it?"}},
            {"vi":"Bằng một nửa lúc đầu","en":"Half as much","loi":{"vi":"Số này chỉ tính bình nhiều lên. Còn nước thì sao?","en":"This counts only the extra jugs. What about the water?"}},
            {"vi":"Gấp bốn lần lúc đầu","en":"Four times as much","loi":{"vi":"Con tính mỗi bình được bao nhiêu, lúc trước và lúc sau.","en":"Work out what each jug gets, before and after."}}],
          {"vi":"Lúc đầu: 9,6 : 4 = 2,4 lít. Sau đó: 19,2 : 8 = 2,4 lít. Giống như có hai nhóm y hệt nhóm đầu, nên mỗi bình vẫn như cũ.","en":"At first: 9.6 ÷ 4 = 2.4 litres. Then: 19.2 ÷ 8 = 2.4 litres. It is like having two copies of the first group, so each jug is the same."}),
        q("m5-do-muldiv-tt7", "m5-decimal-ops", 0,
          {"vi":"Mỗi khúc gỗ dài 2,4 m, có 15 khúc xếp nối nhau. Nga tính cả hàng dài bao nhiêu như sơ đồ. Nhận xét nào về bài của Nga là đúng?","en":"Each log is 2.4 m long, and 15 logs lie end to end. Nga works out how long the row is as the chart shows. Which comment on Nga’s work is right?"},
          {"vi":"Sai bước 3, vì tách một chữ số của 360 thì được 36,0","en":"Wrong at step 3, because one digit split off 360 gives 36.0"},
          [{"vi":"Sai bước 1, vì 24 × 15 phải bằng 240","en":"Wrong at step 1, because 24 × 15 should be 240","loi":{"vi":"24 × 10 là 240. Còn 5 lần nữa thì sao?","en":"24 × 10 is 240. What about 5 more times?"}},
            {"vi":"Sai bước 2, vì phải tính cả chữ số 2 đứng trước","en":"Wrong at step 2, because the digit before the point counts too","loi":{"vi":"Con chỉ đếm những chữ số nằm bên nào của dấu phẩy?","en":"On which side of the point do you count the digits?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con ước lượng: 15 khúc, khúc nào cũng dài hơn 2 m. Cả hàng dài chừng bao nhiêu?","en":"Estimate: 15 logs, each over 2 m long. About how long is the row?"}}],
          {"vi":"24 × 15 = 360, tách một chữ số thì được 36,0 = 36 m. Nga bỏ số 0 trước rồi mới đặt dấu phẩy nên ra số bé đi 10 lần.","en":"24 × 15 = 360, and one digit after the point gives 36.0 = 36 m. Nga dropped the 0 before placing the point, so the answer is 10 times too small."},
          {"loai":"day","o":[{"vi":"24 × 15 = 360","en":"24 × 15 = 360"},{"vi":"2,4 có một chữ số sau dấu phẩy","en":"2.4 has one digit after the point"},{"vi":"Vậy cả hàng dài 3,6 m","en":"So the row is 3.6 m long"}],"alt":{"vi":"Dãy 3 bước: 24 × 15 = 360; 2,4 có một chữ số sau dấu phẩy; Vậy cả hàng dài 3,6 m.","en":"Three steps: 24 × 15 = 360; 2.4 has one digit after the point; So the row is 3.6 m long."}}),
        q("m5-do-muldiv-tt8", "m5-decimal-ops", 3,
          {"vi":"Mỗi chai đựng 1,25 lít nước, có 6 chai. Nếu mỗi chai đựng thêm 0,1 lít thì cả 6 chai thêm bao nhiêu?","en":"Each bottle holds 1.25 litres of water, and there are 6 bottles. If each one holds 0.1 litres more, how much more do all 6 hold?"},
          {"vi":"Thêm 0,6 lít","en":"0.6 litres more"},
          [{"vi":"Thêm 0,1 lít","en":"0.1 litres more","loi":{"vi":"Số này là phần thêm của một chai. Có mấy chai được thêm?","en":"This is the extra for one bottle. How many bottles get more?"}},
            {"vi":"Thêm 0,06 lít","en":"0.06 litres more","loi":{"vi":"6 lần của 1 phần mười là mấy phần mười?","en":"6 times 1 tenth is how many tenths?"}},
            {"vi":"Thêm 6 lít","en":"6 litres more","loi":{"vi":"Muốn thêm 6 lít thì mỗi chai phải thêm bao nhiêu?","en":"To get 6 litres more, how much would each bottle need?"}}],
          {"vi":"Mỗi chai thêm 1 phần mười lít, 6 chai thêm 6 phần mười lít: 0,1 × 6 = 0,6 lít. Cả thảy từ 7,5 lít thành 8,1 lít.","en":"Each bottle gains 1 tenth of a litre, so 6 bottles gain 6 tenths: 0.1 × 6 = 0.6 litres. The total goes from 7.5 to 8.1 litres."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan5: KL.toan5TimLoi2Drills };
})(typeof window === 'undefined' ? globalThis : window);
