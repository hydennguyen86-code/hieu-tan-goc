/* Bộ luyện Toán 4 tìm chỗ nhầm và đổi một dữ kiện, phần 3: 8 kĩ năng, mỗi kĩ năng 4 câu (tt5, tt7: bài làm của bạn đúng chưa, nhầm ở đâu; tt6, tt8: đổi một điều thì điều gì đổi theo).
 * Gemini soạn dữ liệu, Claude giải lại từng câu, viết lại lời và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m4-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-toan4-tim-loi-3.test.js.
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
    'luoi': function (h) {
      var c = Math.min(36, Math.floor(360 / h.dong[0].length)), x0 = 200 - h.dong[0].length * c / 2, s = '';
      h.dong.forEach(function (d, r) { d.split('').forEach(function (ch, k) {
        var x = x0 + k * c, y = 14 + r * c;
        s += box(x, y, c, c, ch === '#' ? '#86efac' : '#ffffff', LINE, 0, ' data-cell="' + ch + '"');
        if (ch === 'n') s += poly([[x, y + c], [x + c, y + c], [x + c, y]], '#86efac');
      }); });
      return [28 + h.dong.length * c, s];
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

  KL.toan4TimLoi3Drills = [
    {
      id: "toan4-tl-cong-phan-so", title: {"vi":"Toán 4 · Tìm chỗ nhầm, thử đổi: cộng, trừ phân số","en":"Maths 4 · Spot the slip, try a change: adding and subtracting fractions"}, goal: GOAL,
      levels: [
        lv("m4-af-same", "Phân số cùng mẫu số", "Same denominator"),
        lv("m4-af-diff", "Phân số khác mẫu số", "Different denominators")
      ],
      questions: [
        q("m4-af-same-tt5", "m4-add-fractions", 1,
          {"vi":"Hải tính 5/9 + 6/9 rồi so với 1 như sơ đồ. Hải làm đúng hết chưa, hay sai ở đâu?","en":"Hai adds 5/9 + 6/9 and compares it with 1 as the chart shows. Is it all correct, or where does Hai go wrong?"},
          {"vi":"Sai bước 1, vì các phần đều là phần chín, mẫu số vẫn là 9","en":"Wrong at step 1, because the parts are all ninths, so the bottom stays 9"},
          [{"vi":"Sai bước 2, vì phải so 11 với một nửa của 18","en":"Wrong at step 2, because 11 must be compared with half of 18","loi":{"vi":"So với một nửa thì biết phân số hơn hay kém 1/2. Ở đây Hải muốn so với số nào?","en":"Comparing with half tells you about 1/2. Which number does Hai want to compare with?"}},
            {"vi":"Sai bước 3, vì cộng hai phân số thì luôn được hơn 1","en":"Wrong at step 3, because adding two fractions always gives more than 1","loi":{"vi":"Con thử với 1/9 và 2/9. Tổng có hơn 1 không?","en":"Try 1/9 and 2/9. Is the total more than 1?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"5/9 đã hơn một nửa chưa? Còn 6/9? Hai phần cùng hơn một nửa thì gộp lại thế nào?","en":"Is 5/9 more than half? And 6/9? What happens when two parts, each more than half, are put together?"}}],
          {"vi":"5 phần chín thêm 6 phần chín là 11 phần chín: 11/9, lớn hơn 1. Gộp lại thì số phần tăng, còn cỡ mỗi phần không đổi.","en":"5 ninths and 6 ninths make 11 ninths: 11/9, which is more than 1. The number of parts grows, but each part stays the same size."},
          {"loai":"day","o":[{"vi":"5/9 + 6/9 = 11/18","en":"5/9 + 6/9 = 11/18"},{"vi":"Tử số 11 bé hơn mẫu số 18","en":"The top, 11, is less than the bottom, 18"},{"vi":"Vậy tổng bé hơn 1","en":"So the total is less than 1"}],"alt":{"vi":"Dãy 3 bước: 5/9 + 6/9 = 11/18; Tử số 11 bé hơn mẫu số 18; Vậy tổng bé hơn 1.","en":"Three steps: 5/9 + 6/9 = 11/18; The top, 11, is less than the bottom, 18; So the total is less than 1."}}),
        q("m4-af-same-tt6", "m4-add-fractions", 3,
          {"vi":"Hình ghi hai chặng đi bộ sáng nay của bác Nam. Sáng mai bác đi chặng đầu ngắn hơn 1/8 km, chặng sau dài hơn 1/8 km. Cả quãng đường sáng mai thế nào?","en":"The picture shows Mr Nam’s two walks this morning. Tomorrow the first walk will be 1/8 km shorter and the second 1/8 km longer. How long will the whole walk be?"},
          {"vi":"Vẫn dài 7/8 km","en":"Still 7/8 km"},
          [{"vi":"Dài đúng 1 km","en":"Exactly 1 km","loi":{"vi":"Số này thêm 1/8 km ở chặng sau. Còn chặng đầu thì sao?","en":"This adds 1/8 km to the second walk. What about the first one?"}},
            {"vi":"Chỉ còn 6/8 km","en":"Only 6/8 km","loi":{"vi":"Số này bớt 1/8 km ở chặng đầu. Con xem lại chặng sau.","en":"This takes 1/8 km off the first walk. Look at the second one again."}},
            {"vi":"Thành 7/16 km","en":"It becomes 7/16 km","loi":{"vi":"Hai chặng đều đo bằng phần tám. Gộp lại thì có thành phần mười sáu không?","en":"Both walks are measured in eighths. Do they turn into sixteenths when put together?"}}],
          {"vi":"Sáng nay: 3/8 + 4/8 = 7/8 km. Sáng mai: 2/8 + 5/8 = 7/8 km. Bớt bao nhiêu ở chặng này lại thêm bấy nhiêu ở chặng kia thì tổng không đổi.","en":"Today: 3/8 + 4/8 = 7/8 km. Tomorrow: 2/8 + 5/8 = 7/8 km. Taking away from one walk and adding the same to the other keeps the total."},
          {"loai":"duong","duong":[{"ten":{"vi":"Sáng nay","en":"This morning"},"chang":[{"vi":"3/8 km","en":"3/8 km"},{"vi":"4/8 km","en":"4/8 km"}]}],"alt":{"vi":"Đường đi bộ sáng nay: chặng đầu 3/8 km, chặng sau 4/8 km.","en":"This morning’s walk: first 3/8 km, then 4/8 km."}}),
        q("m4-af-same-tt7", "m4-add-fractions", 0,
          {"vi":"Lớp có 1 bao phân bón cây, buổi sáng dùng 5/12 bao, buổi chiều dùng 4/12 bao. Thảo tìm phần còn lại như sơ đồ. Theo con, bài của Thảo thế nào?","en":"A class has 1 bag of plant food and uses 5/12 of it in the morning and 4/12 in the afternoon. Thao finds what is left as the chart shows. What do you think of Thao’s work?"},
          {"vi":"Sai bước 3, vì 9/12 bao là phần đã dùng hết","en":"Wrong at step 3, because 9/12 is the part that has been used"},
          [{"vi":"Sai bước 1, vì phải lấy 5/12 trừ đi 4/12","en":"Wrong at step 1, because it should be 5/12 take away 4/12","loi":{"vi":"Buổi chiều lớp dùng thêm hay trả lại phân bón?","en":"In the afternoon, did the class use more or put some back?"}},
            {"vi":"Sai bước 2, vì 12 cộng 12 nên phải là 9/24 bao","en":"Wrong at step 2, because 12 and 12 make 24, so it is 9/24","loi":{"vi":"Dùng hai lần thì mỗi phần mười hai của bao có nhỏ đi không?","en":"Does using the bag twice make each twelfth smaller?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con vẽ bao phân chia 12 phần rồi gạch đi những phần đã dùng. Còn mấy phần chưa gạch?","en":"Draw the bag in 12 parts and cross out what was used. How many parts are left?"}}],
          {"vi":"Cả bao là 12/12. Đã dùng 9/12 nên còn 12/12 − 9/12 = 3/12 bao.","en":"The whole bag is 12/12. 9/12 is used, so 12/12 − 9/12 = 3/12 is left."},
          {"loai":"day","o":[{"vi":"Cả ngày dùng 5/12 + 4/12","en":"In the whole day: 5/12 + 4/12"},{"vi":"5/12 + 4/12 = 9/12","en":"5/12 + 4/12 = 9/12"},{"vi":"Vậy còn lại 9/12 bao","en":"So 9/12 of the bag is left"}],"alt":{"vi":"Dãy 3 bước: Cả ngày dùng 5/12 + 4/12; 5/12 + 4/12 = 9/12; Vậy còn lại 9/12 bao.","en":"Three steps: In the whole day: 5/12 + 4/12; 5/12 + 4/12 = 9/12; So 9/12 of the bag is left."}}),
        q("m4-af-same-tt8", "m4-add-fractions", 2,
          {"vi":"Hôm qua Vân đọc 2/9 quyển truyện, hôm nay đọc 4/9 quyển, còn 3/9 quyển. Nếu hôm nay Vân đọc nhiều hơn thế 2/9 quyển thì sao?","en":"Van read 2/9 of a story book yesterday and 4/9 today, so 3/9 is left. What if Van had read 2/9 more than that today?"},
          {"vi":"Đã đọc 8/9 quyển, còn 1/9 quyển","en":"8/9 is read and 1/9 is left"},
          [{"vi":"Đã đọc 8/9 quyển, còn 3/9 quyển","en":"8/9 is read and 3/9 is left","loi":{"vi":"Con gộp phần đã đọc với phần còn lại. Có vừa đúng một quyển không?","en":"Put the part read and the part left together. Do they make exactly one book?"}},
            {"vi":"Đã đọc 6/9 quyển, còn 3/9 quyển","en":"6/9 is read and 3/9 is left","loi":{"vi":"Đây là lúc chưa đổi gì. Vân đọc thêm thì hai số này có đứng yên không?","en":"This is before the change. If Van reads more, do these numbers stay the same?"}},
            {"vi":"Đã đọc 8/18 quyển, còn 10/18 quyển","en":"8/18 is read and 10/18 is left","loi":{"vi":"8/18 còn chưa được một nửa quyển. Con so với phần đọc hôm nay xem.","en":"8/18 is less than half the book. Compare it with what Van read today."}}],
          {"vi":"Đã đọc 2/9 + 6/9 = 8/9 quyển. Cả quyển là 9/9, nên còn 1/9. Phần đã đọc thêm bao nhiêu thì phần còn lại bớt bấy nhiêu.","en":"Van has read 2/9 + 6/9 = 8/9. The whole book is 9/9, so 1/9 is left. The part left shrinks by as much as the part read grows."}),
        q("m4-af-diff-tt5", "m4-add-fractions", 2,
          {"vi":"Tuấn tính 5/6 − 1/3 như sơ đồ. Con xem từng bước rồi cho biết: bài này đúng chưa?","en":"Tuan works out 5/6 − 1/3 as the chart shows. Check each step: is this work right?"},
          {"vi":"Sai bước 2, vì cộng 3 vào cả tử và mẫu làm phân số đổi khác","en":"Wrong at step 2, because adding 3 to top and bottom changes the fraction"},
          [{"vi":"Sai bước 1, vì mẫu số chung phải là 6 × 3 = 18","en":"Wrong at step 1, because the common bottom must be 6 × 3 = 18","loi":{"vi":"Chia đôi mỗi phần ba thì được phần mấy? Có cần chia nhỏ hơn nữa không?","en":"If you halve each third, what do you get? Do you need smaller parts?"}},
            {"vi":"Sai bước 3, vì phải trừ cả hai mẫu số cho nhau","en":"Wrong at step 3, because the bottoms must be subtracted too","loi":{"vi":"5 phần sáu bớt đi 4 phần sáu thì còn mấy phần sáu?","en":"If you have 5 sixths and take away 4 sixths, how many sixths are left?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con tô 1/3 băng giấy rồi chia đôi từng phần. Lúc này đã tô mấy phần sáu?","en":"Colour 1/3 of a strip, then halve every part. How many sixths are coloured now?"}}],
          {"vi":"Chia đôi từng phần ba thì được phần sáu, và 1/3 thành 2/6. Vậy 5/6 − 2/6 = 3/6, tức là một nửa.","en":"Halving each third makes sixths, and 1/3 becomes 2/6. So 5/6 − 2/6 = 3/6, which is a half."},
          {"loai":"day","o":[{"vi":"Chọn mẫu số chung là 6","en":"Choose 6 as the common bottom"},{"vi":"1 + 3 = 4, 3 + 3 = 6: được 4/6","en":"1 + 3 = 4, 3 + 3 = 6: it is 4/6"},{"vi":"5/6 − 4/6 = 1/6","en":"5/6 − 4/6 = 1/6"}],"alt":{"vi":"Dãy 3 bước: Chọn mẫu số chung là 6; 1 + 3 = 4, 3 + 3 = 6: được 4/6; 5/6 − 4/6 = 1/6.","en":"Three steps: Choose 6 as the common bottom; 1 + 3 = 4, 3 + 3 = 6: it is 4/6; 5/6 − 4/6 = 1/6."}}),
        q("m4-af-diff-tt6", "m4-add-fractions", 1,
          {"vi":"Bảng ghi phần tấm vải cô thợ đã dùng. Nếu cô may thêm một chiếc túi giống hệt chiếc trước thì phần vải đã dùng so với một nửa tấm thế nào?","en":"The table shows how much of a cloth a tailor has used. If the tailor makes one more bag just like the first, how does the cloth used compare with half the cloth?"},
          {"vi":"Lúc đầu đúng một nửa, sau đó hơn một nửa","en":"Exactly half at first, then more than half"},
          [{"vi":"Lúc đầu chưa tới một nửa, sau đó đúng một nửa","en":"Less than half at first, then exactly half","loi":{"vi":"Con đổi 1/3 ra phần sáu rồi cộng với chiếc túi thứ nhất.","en":"Change 1/3 into sixths, then add the first bag."}},
            {"vi":"Cả hai lúc đều chưa tới một nửa","en":"Less than half both times","loi":{"vi":"Một nửa tấm là mấy phần sáu? Con đếm xem đã dùng mấy phần sáu.","en":"How many sixths are in half the cloth? Count how many are used."}},
            {"vi":"Lúc đầu đúng một nửa, sau đó hết cả tấm","en":"Exactly half at first, then the whole cloth","loi":{"vi":"Cả tấm là 6 phần sáu. Con đếm lại số phần đã dùng.","en":"The whole cloth is 6 sixths. Count the parts used again."}}],
          {"vi":"1/3 = 2/6. Lúc đầu dùng 2/6 + 1/6 = 3/6, đúng một nửa. Thêm 1/6 nữa là 4/6, hơn một nửa.","en":"1/3 = 2/6. At first 2/6 + 1/6 = 3/6, exactly half. With 1/6 more it is 4/6, more than half."},
          {"loai":"bang","cot":[{"vi":"Món đồ","en":"Item"},{"vi":"Phần vải","en":"Cloth"}],"hang":[[{"vi":"Chiếc áo","en":"Shirt"},"1/3"],[{"vi":"Chiếc túi","en":"Bag"},"1/6"]],"alt":{"vi":"Bảng. Món đồ: Chiếc áo, Phần vải: 1/3; Món đồ: Chiếc túi, Phần vải: 1/6.","en":"Table. Item: Shirt, Cloth: 1/3; Item: Bag, Cloth: 1/6."}}),
        q("m4-af-diff-tt7", "m4-add-fractions", 3,
          {"vi":"Linh tính 3/4 + 5/12 như sơ đồ. Nhận xét nào về bài của Linh là đúng?","en":"Linh works out 3/4 + 5/12 as the chart shows. Which comment on Linh’s work is right?"},
          {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong"},
          [{"vi":"Sai bước 1, vì phải đổi 5/12 ra phần tư thì mới gọn","en":"Wrong at step 1, because 5/12 should be changed into quarters","loi":{"vi":"Mỗi phần tư gồm 3 phần mười hai. 5 phần mười hai có chia vừa thành các phần tư không?","en":"Each quarter is 3 twelfths. Can 5 twelfths be split exactly into quarters?"}},
            {"vi":"Sai bước 2, vì cộng cả hai mẫu thì phải ra 14/24","en":"Wrong at step 2, because adding the bottoms too gives 14/24","loi":{"vi":"14/24 bé hơn hay lớn hơn 3/4? Cộng thêm mà kết quả lại như thế có được không?","en":"Is 14/24 more or less than 3/4? Can that happen when you add something?"}},
            {"vi":"Sai bước 3, vì phân số lớn hơn 1 thì không rút gọn được","en":"Wrong at step 3, because a fraction bigger than 1 cannot be simplified","loi":{"vi":"14 và 12 có cùng chia hết cho số nào không?","en":"Is there a number that divides both 14 and 12 exactly?"}}],
          {"vi":"3/4 = 9/12. Cộng 5/12 được 14/12, chia cả tử và mẫu cho 2 được 7/6. Tổng lớn hơn 1 là hợp lí, vì 3/4 thêm 1/4 đã đủ 1.","en":"3/4 = 9/12. Adding 5/12 gives 14/12, and dividing both by 2 gives 7/6. More than 1 makes sense, as 3/4 and 1/4 already make 1."},
          {"loai":"day","o":[{"vi":"3/4 = 9/12","en":"3/4 = 9/12"},{"vi":"9/12 + 5/12 = 14/12","en":"9/12 + 5/12 = 14/12"},{"vi":"14/12 = 7/6","en":"14/12 = 7/6"}],"alt":{"vi":"Dãy 3 bước: 3/4 = 9/12; 9/12 + 5/12 = 14/12; 14/12 = 7/6.","en":"Three steps: 3/4 = 9/12; 9/12 + 5/12 = 14/12; 14/12 = 7/6."}}),
        q("m4-af-diff-tt8", "m4-add-fractions", 0,
          {"vi":"Bình có 5/6 lít nước. An rót ra 1/3 lít. Nếu An chỉ rót ra 1/6 lít thì nước còn lại trong bình thế nào so với cách rót trước?","en":"A jug holds 5/6 litre of water. An pours out 1/3 litre. If An poured out only 1/6 litre, how would the water left compare with the first way?"},
          {"vi":"Nhiều hơn 1/6 lít","en":"1/6 litre more"},
          [{"vi":"Ít hơn 1/6 lít","en":"1/6 litre less","loi":{"vi":"Rót ra ít đi thì trong bình còn nhiều hơn hay ít hơn?","en":"If less is poured out, is there more or less left in the jug?"}},
            {"vi":"Bằng nhau","en":"The same","loi":{"vi":"Một phần ba lít và một phần sáu lít có bằng nhau không? Con vẽ hai băng giấy để so.","en":"Are a third of a litre and a sixth of a litre the same? Draw two strips to compare."}},
            {"vi":"Nhiều hơn 1/3 lít","en":"1/3 litre more","loi":{"vi":"1/3 lít là chỗ rót ra lúc đầu. Lần sau An có rót ra chút nào không?","en":"1/3 litre is what was poured at first. Was anything poured out the second time?"}}],
          {"vi":"1/3 = 2/6. Rót 2/6 thì còn 3/6 lít, rót 1/6 thì còn 4/6 lít. Rót ít đi 1/6 lít thì còn nhiều hơn 1/6 lít.","en":"1/3 = 2/6. Pouring 2/6 leaves 3/6 litre, and pouring 1/6 leaves 4/6 litre. Pouring 1/6 litre less leaves 1/6 litre more."})
      ]
    },
    {
      id: "toan4-tl-nhan-phan-so", title: {"vi":"Toán 4 · Tìm chỗ nhầm, thử đổi: nhân, chia phân số","en":"Maths 4 · Spot the slip, try a change: multiplying and dividing fractions"}, goal: GOAL,
      levels: [
        lv("m4-mf-mul", "Nhân phân số", "Multiplying fractions"),
        lv("m4-mf-div", "Chia phân số", "Dividing fractions")
      ],
      questions: [
        q("m4-mf-mul-tt5", "m4-multiply-fractions", 2,
          {"vi":"Quân tính 3/4 × 4/5 như sơ đồ. Quân làm đúng hết chưa, hay sai ở đâu?","en":"Quan works out 3/4 × 4/5 as the chart shows. Is it all correct, or where does Quan go wrong?"},
          {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong"},
          [{"vi":"Sai bước 1, vì phải đưa về cùng mẫu số rồi mới nhân","en":"Wrong at step 1, because you need a common bottom before multiplying","loi":{"vi":"Khi lấy 3/4 của một phần, ta có đang gộp các phần lại như phép cộng không?","en":"When you take 3/4 of a part, are you putting parts together as in adding?"}},
            {"vi":"Sai bước 2, vì phải lấy mẫu số lớn hơn là 5","en":"Wrong at step 2, because you should keep the bigger bottom, 5","loi":{"vi":"Chia mỗi phần năm thành 4 phần nữa thì cả hình có mấy phần nhỏ?","en":"If each fifth is split into 4 more, how many small parts does the whole have?"}},
            {"vi":"Sai bước 3, vì 12/20 chỉ rút gọn được tới 6/10","en":"Wrong at step 3, because 12/20 can only be simplified to 6/10","loi":{"vi":"6 và 10 còn cùng chia hết cho số nào nữa không?","en":"Is there still a number that divides both 6 and 10?"}}],
          {"vi":"Nhân tử với tử, mẫu với mẫu: 12/20. Chia cả hai cho 4 được 3/5, bé hơn 4/5 vì chỉ lấy 3/4 của 4/5.","en":"Multiply the tops and the bottoms: 12/20. Divide both by 4 to get 3/5. It is less than 4/5 because we take only 3/4 of it."},
          {"loai":"day","o":[{"vi":"Tử số: 3 × 4 = 12","en":"Top: 3 × 4 = 12"},{"vi":"Mẫu số: 4 × 5 = 20","en":"Bottom: 4 × 5 = 20"},{"vi":"12/20 = 3/5","en":"12/20 = 3/5"}],"alt":{"vi":"Dãy 3 bước: Tử số: 3 × 4 = 12; Mẫu số: 4 × 5 = 20; 12/20 = 3/5.","en":"Three steps: Top: 3 × 4 = 12; Bottom: 4 × 5 = 20; 12/20 = 3/5."}}),
        q("m4-mf-mul-tt6", "m4-multiply-fractions", 3,
          {"vi":"Lan lấy 3/5 tấm bìa, rồi lấy 2/3 của phần ấy: đó là các ô xanh trong hình. Nếu Lan lấy 2/3 tấm bìa trước, rồi mới lấy 3/5 của phần ấy thì phần cuối cùng thế nào?","en":"Lan takes 3/5 of a card, then 2/3 of that part: the green squares in the picture. If Lan took 2/3 of the card first and then 3/5 of that part, what would the final part be like?"},
          {"vi":"To bằng phần xanh trong hình","en":"As big as the green part"},
          [{"vi":"To hơn, vì 2/3 tấm bìa lớn hơn 3/5 tấm bìa","en":"Bigger, because 2/3 of the card is more than 3/5","loi":{"vi":"Lấy 2/3 trước thì đúng là nhiều hơn. Nhưng sau đó Lan còn làm gì nữa?","en":"Taking 2/3 first does give more. But what does Lan do next?"}},
            {"vi":"Nhỏ hơn, vì 3/5 lấy sau bé hơn 2/3","en":"Smaller, because the 3/5 taken last is less than 2/3","loi":{"vi":"Con so cả bước lấy trước nữa. Hai lần lấy, lần nào cũng ảnh hưởng tới kết quả.","en":"Compare the first step too. Both steps matter to the result."}},
            {"vi":"Không biết được, vì chưa rõ tấm bìa to cỡ nào","en":"We cannot tell, as the card’s size is not given","loi":{"vi":"Vẫn là một tấm bìa ấy. Con kẻ lưới như trong hình rồi thử lấy theo cách mới.","en":"It is the same card. Draw the grid and try the new way on it."}}],
          {"vi":"2/3 × 3/5 và 3/5 × 2/3 đều bằng 6/15. Đổi chỗ hai thừa số thì tích không đổi, nên lấy phần nào trước cũng được 6 ô.","en":"2/3 × 3/5 and 3/5 × 2/3 both make 6/15. Swapping the factors keeps the product, so either way gives 6 squares."},
          {"loai":"luoi","dong":["###..","###..","....."],"alt":{"vi":"Lưới 3 hàng, mỗi hàng 5 ô. Hai hàng đầu, mỗi hàng có 3 ô xanh.","en":"A grid of 3 rows with 5 squares each. The first two rows have 3 green squares each."}}),
        q("m4-mf-mul-tt7", "m4-multiply-fractions", 1,
          {"vi":"Dải lụa dài 3/4 m, Hà dùng 2/3 dải để thắt nơ. Hà tính số mét lụa đã dùng như sơ đồ. Theo con, bài của Hà thế nào?","en":"A silk ribbon is 3/4 m long and Ha uses 2/3 of it for a bow. Ha works out how many metres are used as the chart shows. What do you think of Ha’s work?"},
          {"vi":"Sai bước 2, vì hai mẫu số phải nhân với nhau","en":"Wrong at step 2, because the bottoms must be multiplied"},
          [{"vi":"Sai bước 1, vì phải lấy 3/4 trừ đi 2/3","en":"Wrong at step 1, because it should be 3/4 take away 2/3","loi":{"vi":"2/3 ở đây là 2/3 mét hay là 2/3 của dải lụa?","en":"Is 2/3 here 2/3 of a metre or 2/3 of the ribbon?"}},
            {"vi":"Sai bước 3, vì kết quả phải là số dải, không phải số mét","en":"Wrong at step 3, because the answer should be in ribbons, not metres","loi":{"vi":"3/4 đo bằng gì? Lấy một phần của nó thì được số đo bằng gì?","en":"What is 3/4 measured in? If you take a part of it, what is that measured in?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Hà chỉ dùng một phần của dải. Số mét đã dùng phải hơn hay kém 3/4 m?","en":"Ha uses only part of the ribbon. Should the metres used be more or less than 3/4 m?"}}],
          {"vi":"3/4 × 2/3 = 6/12, tức là 1/2 m. Còn 6/7 m thì dài hơn cả dải lụa, không thể đúng.","en":"3/4 × 2/3 = 6/12, which is 1/2 m. 6/7 m is longer than the whole ribbon, so it cannot be right."},
          {"loai":"day","o":[{"vi":"Đã dùng: 3/4 × 2/3","en":"Used: 3/4 × 2/3"},{"vi":"3 × 2 = 6 và 4 + 3 = 7","en":"3 × 2 = 6 and 4 + 3 = 7"},{"vi":"Đã dùng 6/7 m lụa","en":"6/7 m of ribbon is used"}],"alt":{"vi":"Dãy 3 bước: Đã dùng: 3/4 × 2/3; 3 × 2 = 6 và 4 + 3 = 7; Đã dùng 6/7 m lụa.","en":"Three steps: Used: 3/4 × 2/3; 3 × 2 = 6 and 4 + 3 = 7; 6/7 m of ribbon is used."}}),
        q("m4-mf-mul-tt8", "m4-multiply-fractions", 0,
          {"vi":"Các ô xanh là 1/2 của 3/4 tấm bìa. Nếu chỉ lấy 1/4 của 3/4 tấm bìa thì phần lấy ra đổi thế nào?","en":"The green squares are 1/2 of 3/4 of a card. If only 1/4 of the 3/4 is taken, how does the part taken change?"},
          {"vi":"Còn một nửa phần xanh: 3/16 tấm bìa","en":"Half of the green part: 3/16 of the card"},
          [{"vi":"Gấp đôi phần xanh: 6/8 tấm bìa","en":"Twice the green part: 6/8 of the card","loi":{"vi":"4 lớn hơn 2, nhưng một phần tư có to hơn một nửa không?","en":"4 is more than 2, but is a quarter bigger than a half?"}},
            {"vi":"Vẫn bằng phần xanh: 3/8 tấm bìa","en":"The same as the green part: 3/8 of the card","loi":{"vi":"3/4 tấm bìa thì vẫn thế. Phần lấy ra từ đó có như cũ không?","en":"The 3/4 of the card stays. Is the part taken from it the same as before?"}},
            {"vi":"Kém phần xanh một ô: 2/8 tấm bìa","en":"One square less than the green part: 2/8 of the card","loi":{"vi":"Phần xanh có 3 ô. Con thử chia đôi phần ấy xem được mấy ô.","en":"The green part has 3 squares. Halve it: how many squares is that?"}}],
          {"vi":"1/4 bằng một nửa của 1/2, nên phần lấy ra cũng chỉ còn một nửa: 1/4 × 3/4 = 3/16. Lúc đầu là 3/8, tức là 6/16.","en":"1/4 is half of 1/2, so the part taken halves too: 1/4 × 3/4 = 3/16. At first it was 3/8, which is 6/16."},
          {"loai":"luoi","dong":["###.","...."],"alt":{"vi":"Lưới 2 hàng, mỗi hàng 4 ô. Hàng đầu có 3 ô xanh.","en":"A grid of 2 rows with 4 squares each. The first row has 3 green squares."}}),
        q("m4-mf-div-tt5", "m4-multiply-fractions", 2,
          {"vi":"Có 4 cái bánh như nhau, mỗi bạn ăn 2/3 cái. Khôi tìm số bạn được chia bánh như sơ đồ. Con xem từng bước rồi cho biết: bài này đúng chưa?","en":"There are 4 equal cakes and each child eats 2/3 of a cake. Khoi finds how many children can have some as the chart shows. Check each step: is this work right?"},
          {"vi":"Sai bước 1, vì mỗi bạn ăn 2 phần chứ không phải 1 phần","en":"Wrong at step 1, because each child eats 2 parts, not 1 part"},
          [{"vi":"Sai bước 2, vì phải lấy 4 chia cho 3","en":"Wrong at step 2, because it should be 4 divided by 3","loi":{"vi":"Có mấy cái bánh, và cái nào cũng cắt như nhau. Ta gộp các cái bánh lại bằng phép tính nào?","en":"How many cakes are there, all cut the same way? Which operation puts the cakes together?"}},
            {"vi":"Sai bước 3, vì số bạn phải ít hơn số bánh là 4","en":"Wrong at step 3, because there must be fewer children than 4 cakes","loi":{"vi":"Mỗi bạn ăn chưa hết một cái bánh. Vậy số bạn phải nhiều hơn hay ít hơn số bánh?","en":"Each child eats less than a whole cake. So are there more or fewer children than cakes?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con vẽ 4 cái bánh, cắt mỗi cái làm 3 phần rồi khoanh phần ăn của từng bạn.","en":"Draw 4 cakes, cut each into 3 parts, then circle what each child eats."}}],
          {"vi":"4 cái bánh có 4 × 3 = 12 phần, mỗi bạn 2 phần nên đủ cho 12 : 2 = 6 bạn. Tính bằng phép chia cũng thế: 4 : 2/3 = 6.","en":"4 cakes make 4 × 3 = 12 parts, and each child has 2, so there is enough for 12 : 2 = 6 children. Division agrees: 4 : 2/3 = 6."},
          {"loai":"day","o":[{"vi":"Mỗi cái bánh cắt làm 3 phần, đủ 3 bạn","en":"Cut each cake into 3 parts for 3 children"},{"vi":"4 cái bánh: 4 × 3 = 12","en":"4 cakes: 4 × 3 = 12"},{"vi":"Vậy chia được cho 12 bạn","en":"So 12 children can have some"}],"alt":{"vi":"Dãy 3 bước: Mỗi cái bánh cắt làm 3 phần, đủ 3 bạn; 4 cái bánh: 4 × 3 = 12; Vậy chia được cho 12 bạn.","en":"Three steps: Cut each cake into 3 parts for 3 children; 4 cakes: 4 × 3 = 12; So 12 children can have some."}}),
        q("m4-mf-div-tt6", "m4-multiply-fractions", 1,
          {"vi":"Rót hết bình sữa trong bảng ra các cốc thì được 12 cốc. Nếu mỗi cốc rót nhiều thêm 1/8 lít thì được mấy cốc?","en":"Pouring out all the milk in the table fills 12 cups. If each cup gets 1/8 litre more, how many cups can be filled?"},
          {"vi":"8 cốc","en":"8 cups"},
          [{"vi":"24 cốc","en":"24 cups","loi":{"vi":"Số này chia 3 lít cho 1/8 lít. 1/8 lít là cả cốc sữa hay chỉ là phần rót thêm?","en":"This divides 3 litres by 1/8 litre. Is 1/8 litre the whole cup or only the extra?"}},
            {"vi":"12 cốc","en":"12 cups","loi":{"vi":"Bình vẫn có 3 lít, nhưng mỗi cốc tốn nhiều sữa hơn. Số cốc có như cũ được không?","en":"The jug still holds 3 litres, but each cup takes more. Can the number of cups stay the same?"}},
            {"vi":"6 cốc","en":"6 cups","loi":{"vi":"6 cốc là khi mỗi cốc đựng gấp đôi. 1/4 thêm 1/8 đã gấp đôi 1/4 chưa?","en":"6 cups would mean each holds twice as much. Is 1/4 and 1/8 more twice 1/4?"}}],
          {"vi":"1/4 = 2/8, thêm 1/8 thành 3/8 lít mỗi cốc. 3 : 3/8 = 3 × 8/3 = 8 cốc. Mỗi cốc nhiều hơn thì số cốc ít đi.","en":"1/4 = 2/8, and 1/8 more makes 3/8 litre per cup. 3 : 3/8 = 3 × 8/3 = 8 cups. Fuller cups mean fewer cups."},
          {"loai":"bang","cot":[{"vi":"Bình và cốc","en":"Jug and cup"},{"vi":"Lượng sữa","en":"Milk"}],"hang":[[{"vi":"Cả bình","en":"Whole jug"},{"vi":"3 lít","en":"3 litres"}],[{"vi":"Mỗi cốc","en":"Each cup"},{"vi":"1/4 lít","en":"1/4 litre"}]],"alt":{"vi":"Bảng. Bình và cốc: Cả bình, Lượng sữa: 3 lít; Bình và cốc: Mỗi cốc, Lượng sữa: 1/4 lít.","en":"Table. Jug and cup: Whole jug, Milk: 3 litres; Jug and cup: Each cup, Milk: 1/4 litre."}}),
        q("m4-mf-div-tt7", "m4-multiply-fractions", 3,
          {"vi":"My tính 3/4 : 1/2 như sơ đồ. Nhận xét nào về bài của My là đúng?","en":"My works out 3/4 : 1/2 as the chart shows. Which comment on My’s work is right?"},
          {"vi":"Sai bước 3, vì rút gọn là chia, không phải bớt đi 2","en":"Wrong at step 3, because simplifying means dividing, not taking away 2"},
          [{"vi":"Sai bước 1, vì phải viết là 3/4 × 1/2","en":"Wrong at step 1, because it should be written 3/4 × 1/2","loi":{"vi":"Trong 1 có mấy lần một nửa? Vậy chia cho một nửa giống như nhân với số nào?","en":"How many halves are in 1? So dividing by a half is like multiplying by what?"}},
            {"vi":"Sai bước 2, vì 3 × 2 = 6 nhưng 4 × 1 phải bằng 5","en":"Wrong at step 2, because 3 × 2 = 6, but 4 × 1 should be 5","loi":{"vi":"Bốn lần 1 là mấy? Con đừng lẫn với bốn thêm 1.","en":"What are four lots of 1? Do not mix it up with four and 1 more."}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Trong 3/4 có hơn 1 lần một nửa. Đã được 2 lần một nửa chưa?","en":"There is more than one half in 3/4. Are there as many as two halves?"}}],
          {"vi":"3/4 × 2/1 = 6/4. Chia cả tử và mẫu cho 2 được 3/2. Còn 4/2 bằng 2, không bằng 6/4.","en":"3/4 × 2/1 = 6/4. Dividing top and bottom by 2 gives 3/2. But 4/2 is 2, which is not equal to 6/4."},
          {"loai":"day","o":[{"vi":"3/4 : 1/2 = 3/4 × 2/1","en":"3/4 : 1/2 = 3/4 × 2/1"},{"vi":"3/4 × 2/1 = 6/4","en":"3/4 × 2/1 = 6/4"},{"vi":"6 − 2 = 4, 4 − 2 = 2: được 4/2","en":"6 − 2 = 4, 4 − 2 = 2: it is 4/2"}],"alt":{"vi":"Dãy 3 bước: 3/4 : 1/2 = 3/4 × 2/1; 3/4 × 2/1 = 6/4; 6 − 2 = 4, 4 − 2 = 2: được 4/2.","en":"Three steps: 3/4 : 1/2 = 3/4 × 2/1; 3/4 × 2/1 = 6/4; 6 − 2 = 4, 4 − 2 = 2: it is 4/2."}}),
        q("m4-mf-div-tt8", "m4-multiply-fractions", 0,
          {"vi":"Sợi dây 4 m cắt thành các đoạn 1/3 m thì được 12 đoạn, nhiều hơn 4. Nếu muốn số đoạn ít hơn 4 thì mỗi đoạn dài bao nhiêu?","en":"A 4 m rope cut into pieces of 1/3 m makes 12 pieces, more than 4. To get fewer than 4 pieces, how long should each piece be?"},
          {"vi":"4/3 m","en":"4/3 m"},
          [{"vi":"2/3 m","en":"2/3 m","loi":{"vi":"Đoạn này dài gấp đôi 1/3 m. Con tính xem số đoạn đã xuống dưới 4 chưa.","en":"This is twice as long as 1/3 m. Work out if the number of pieces is below 4 yet."}},
            {"vi":"1 m","en":"1 m","loi":{"vi":"Cắt mỗi đoạn 1 m thì được mấy đoạn? Số ấy có ít hơn 4 không?","en":"How many 1 m pieces are there? Is that fewer than 4?"}},
            {"vi":"3/4 m","en":"3/4 m","loi":{"vi":"3/4 m có dài bằng 1 m không? Cứ 1 m dây thì cắt được hơn hay chưa tới một đoạn?","en":"Is 3/4 m as long as 1 m? Does each metre give more or less than one piece?"}}],
          {"vi":"Đoạn 1 m thì được đúng 4 đoạn. Muốn ít hơn, mỗi đoạn phải dài hơn 1 m: 4 : 4/3 = 3 đoạn.","en":"Pieces of 1 m make exactly 4. For fewer, each piece must be longer than 1 m: 4 : 4/3 = 3 pieces."})
      ]
    },
    {
      id: "toan4-tl-tim-mot-phan", title: {"vi":"Toán 4 · Tìm chỗ nhầm, thử đổi: tìm giá trị một phần","en":"Maths 4 · Spot the slip, try a change: finding one part first"}, goal: GOAL,
      levels: [
        lv("m4-ur-solve", "Tìm một phần rồi tìm nhiều phần", "Find one, then find many"),
        lv("m4-ur-reason", "Khi nào dùng được cách này", "When this way works")
      ],
      questions: [
        q("m4-ur-solve-tt5", "m4-unit-rate", 3,
          {"vi":"4 hộp bánh như nhau có 36 cái. An tính số bánh trong 7 hộp như sơ đồ. An làm đúng hết chưa, hay sai ở đâu?","en":"4 equal boxes hold 36 cakes. An works out how many cakes are in 7 boxes as the chart shows. Is it all correct, or where does An go wrong?"},
          {"vi":"Sai bước 1, vì thêm 3 hộp không phải là thêm 3 cái bánh","en":"Wrong at step 1, because 3 more boxes does not mean 3 more cakes"},
          [{"vi":"Sai bước 2, vì phải lấy 36 trừ đi 3","en":"Wrong at step 2, because it should be 36 take away 3","loi":{"vi":"7 hộp có nhiều bánh hơn hay ít bánh hơn 4 hộp?","en":"Do 7 boxes hold more or fewer cakes than 4 boxes?"}},
            {"vi":"Sai bước 3, vì phải viết là 39 hộp","en":"Wrong at step 3, because it should say 39 boxes","loi":{"vi":"Bài hỏi số hộp hay số bánh?","en":"Does the question ask for boxes or cakes?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"8 hộp thì gấp đôi 4 hộp, có bao nhiêu cái? Con so số ấy với kết quả của An.","en":"8 boxes is twice 4 boxes. How many cakes is that? Compare it with An’s answer."}}],
          {"vi":"Một hộp có 36 : 4 = 9 cái, nên 7 hộp có 9 × 7 = 63 cái. Thêm 3 hộp là thêm 3 × 9 = 27 cái.","en":"One box holds 36 : 4 = 9, so 7 boxes hold 9 × 7 = 63. Three more boxes add 3 × 9 = 27 cakes."},
          {"loai":"day","o":[{"vi":"7 hơn 4 là 3, nên thêm 3 cái","en":"7 is 3 more than 4, so add 3"},{"vi":"36 + 3 = 39","en":"36 + 3 = 39"},{"vi":"Vậy 7 hộp có 39 cái bánh","en":"So 7 boxes hold 39 cakes"}],"alt":{"vi":"Dãy 3 bước: 7 hơn 4 là 3, nên thêm 3 cái; 36 + 3 = 39; Vậy 7 hộp có 39 cái bánh.","en":"Three steps: 7 is 3 more than 4, so add 3; 36 + 3 = 39; So 7 boxes hold 39 cakes."}}),
        q("m4-ur-solve-tt6", "m4-unit-rate", 2,
          {"vi":"Bảng ghi giá khăn tay, chiếc nào cũng cùng giá. Nếu giá 5 chiếc tăng thành 50 000 đồng thì mua 8 chiếc phải trả thêm bao nhiêu?","en":"The table shows handkerchief prices; each one costs the same. If the price of 5 rises to 50 000 dong, how much more do 8 cost?"},
          {"vi":"Thêm 8 000 đồng","en":"8 000 dong more"},
          [{"vi":"Thêm 5 000 đồng","en":"5 000 dong more","loi":{"vi":"5 000 đồng là phần tăng của mấy chiếc khăn?","en":"5 000 dong is the rise for how many handkerchiefs?"}},
            {"vi":"Thêm 40 000 đồng","en":"40 000 dong more","loi":{"vi":"Số này coi mỗi chiếc tăng 5 000 đồng. Có đúng một chiếc tăng chừng ấy không?","en":"This lets each one rise by 5 000 dong. Is that how much one of them rises?"}},
            {"vi":"Thêm 1 000 đồng","en":"1 000 dong more","loi":{"vi":"Đây là phần tăng của một chiếc. Cô mua mấy chiếc?","en":"This is the rise for one. How many are being bought?"}}],
          {"vi":"5 chiếc tăng 5 000 đồng, nên một chiếc tăng 1 000 đồng, và 8 chiếc tăng 8 000 đồng. Thử lại: 10 000 × 8 = 80 000 đồng.","en":"5 of them rise by 5 000 dong, so one rises by 1 000 and 8 rise by 8 000. Check: 10 000 × 8 = 80 000 dong."},
          {"loai":"bang","cot":[{"vi":"Số khăn","en":"How many"},{"vi":"Giá tiền","en":"Price"}],"hang":[[{"vi":"5 chiếc","en":"5"},{"vi":"45 000 đồng","en":"45 000 dong"}],[{"vi":"8 chiếc","en":"8"},{"vi":"72 000 đồng","en":"72 000 dong"}]],"alt":{"vi":"Bảng. Số khăn: 5 chiếc, Giá tiền: 45 000 đồng; Số khăn: 8 chiếc, Giá tiền: 72 000 đồng.","en":"Table. How many: 5, Price: 45 000 dong; How many: 8, Price: 72 000 dong."}}),
        q("m4-ur-solve-tt7", "m4-unit-rate", 0,
          {"vi":"Xếp đều 54 viên bi vào 6 túi. Minh tìm xem 72 viên bi thì xếp được mấy túi như thế, theo sơ đồ. Theo con, bài của Minh thế nào?","en":"54 marbles are shared equally into 6 bags. Minh finds how many such bags 72 marbles fill, as the chart shows. What do you think of Minh’s work?"},
          {"vi":"Sai bước 3, vì phải chia 72 cho số bi của một túi","en":"Wrong at step 3, because 72 must be divided by the marbles in one bag"},
          [{"vi":"Sai bước 1, vì phải lấy 54 × 6 để tìm số bi một túi","en":"Wrong at step 1, because the marbles in one bag should be 54 × 6","loi":{"vi":"Một túi có thể đựng nhiều bi hơn cả 6 túi gộp lại không?","en":"Can one bag hold more marbles than all 6 bags together?"}},
            {"vi":"Sai bước 2, vì nhiều bi hơn thì mỗi túi phải đựng nhiều hơn","en":"Wrong at step 2, because more marbles means more in each bag","loi":{"vi":"Đề nói xếp vào những túi \"như thế\". Số bi trong một túi có đổi không?","en":"The question says \"such bags\". Does the number in each bag change?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con thử ngược lại: số túi của Minh, mỗi túi 9 viên, thì có tất cả bao nhiêu viên?","en":"Check it backwards: with Minh’s number of bags and 9 in each, how many marbles are there?"}}],
          {"vi":"Mỗi túi 9 viên, nên 72 viên xếp được 72 : 9 = 8 túi. Số 6 là số túi lúc đầu, không dùng để chia ở bước này.","en":"Each bag has 9, so 72 marbles fill 72 : 9 = 8 bags. The 6 is the first number of bags and is not used here."},
          {"loai":"day","o":[{"vi":"Một túi có 54 : 6 = 9 viên","en":"One bag has 54 : 6 = 9 marbles"},{"vi":"Túi mới cũng đựng 9 viên","en":"The new bags hold 9 too"},{"vi":"72 : 6 = 12 túi","en":"72 : 6 = 12 bags"}],"alt":{"vi":"Dãy 3 bước: Một túi có 54 : 6 = 9 viên; Túi mới cũng đựng 9 viên; 72 : 6 = 12 túi.","en":"Three steps: One bag has 54 : 6 = 9 marbles; The new bags hold 9 too; 72 : 6 = 12 bags."}}),
        q("m4-ur-solve-tt8", "m4-unit-rate", 1,
          {"vi":"Một máy chạy đều, 3 giờ đóng được 180 hộp sữa, nên 360 hộp mất 6 giờ. Nếu có thêm một máy y như thế cùng chạy thì 360 hộp mất mấy giờ?","en":"A machine runs steadily and packs 180 cartons in 3 hours, so 360 cartons take 6 hours. If another machine just like it runs too, how long do 360 cartons take?"},
          {"vi":"3 giờ","en":"3 hours"},
          [{"vi":"12 giờ","en":"12 hours","loi":{"vi":"Hai máy cùng làm một việc thì xong sớm hơn hay muộn hơn?","en":"If two machines share one job, do they finish sooner or later?"}},
            {"vi":"5 giờ","en":"5 hours","loi":{"vi":"Số này bớt 1 giờ vì thêm 1 máy. Mỗi giờ hai máy đóng được bao nhiêu hộp?","en":"This takes off 1 hour for 1 more machine. How many cartons do two machines pack each hour?"}},
            {"vi":"6 giờ","en":"6 hours","loi":{"vi":"Số hộp vẫn thế, nhưng mỗi giờ bây giờ đóng được bao nhiêu?","en":"The number of cartons is the same, but how many are packed each hour now?"}}],
          {"vi":"Một máy mỗi giờ đóng 180 : 3 = 60 hộp, hai máy đóng 120 hộp. Vậy 360 : 120 = 3 giờ, bằng một nửa lúc đầu.","en":"One machine packs 180 : 3 = 60 an hour, and two pack 120. So 360 : 120 = 3 hours, half the time."}),
        q("m4-ur-reason-tt5", "m4-unit-rate", 0,
          {"vi":"Ba quả dưa nặng 2 kg, 3 kg và 4 kg bán theo cân, hết tất cả 90 000 đồng. Bình tính tiền 5 quả dưa bất kì như sơ đồ. Con xem từng bước rồi cho biết: bài này đúng chưa?","en":"Three melons weigh 2 kg, 3 kg and 4 kg. They are sold by weight for 90 000 dong in all. Binh works out the price of any 5 melons as the chart shows. Check each step: is this work right?"},
          {"vi":"Sai bước 2, vì mỗi quả nặng một khác nên giá cũng khác","en":"Wrong at step 2, because each melon weighs differently, so prices differ"},
          [{"vi":"Sai bước 1, vì không gộp tiền ba quả to nhỏ khác nhau được","en":"Wrong at step 1, because you cannot total melons of different sizes","loi":{"vi":"Đi chợ mua ba thứ khác nhau, con có tính được tất cả hết bao nhiêu không?","en":"If you buy three different things, can you still find what they cost in all?"}},
            {"vi":"Sai bước 3, vì biết tiền một quả thì phải chia cho 5","en":"Wrong at step 3, because from the price of one, you should divide by 5","loi":{"vi":"5 quả thì nhiều tiền hơn hay ít tiền hơn 1 quả?","en":"Do 5 melons cost more or less than 1?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Nếu mua 5 quả đều nhỏ như quả 2 kg, con có phải trả chừng ấy tiền không?","en":"If you bought 5 small melons of 2 kg each, would you pay that much?"}}],
          {"vi":"Chia đều rồi nhân lên chỉ đúng khi các phần bằng nhau. Ở đây phải tìm giá 1 kg: 2 + 3 + 4 = 9 kg, 90 000 : 9 = 10 000 đồng, rồi cân 5 quả dưa lên.","en":"Sharing equally and multiplying works only for equal parts. Here, find the price of 1 kg: 2 + 3 + 4 = 9 kg, 90 000 : 9 = 10 000 dong, then weigh the 5 melons."},
          {"loai":"day","o":[{"vi":"Cả 3 quả hết 90 000 đồng","en":"All 3 melons cost 90 000 dong"},{"vi":"Một quả: 90 000 : 3 = 30 000 đồng","en":"One melon: 90 000 : 3 = 30 000 dong"},{"vi":"5 quả: 30 000 × 5 = 150 000 đồng","en":"5 melons: 30 000 × 5 = 150 000 dong"}],"alt":{"vi":"Dãy 3 bước: Cả 3 quả hết 90 000 đồng; Một quả: 90 000 : 3 = 30 000 đồng; 5 quả: 30 000 × 5 = 150 000 đồng.","en":"Three steps: All 3 melons cost 90 000 dong; One melon: 90 000 : 3 = 30 000 dong; 5 melons: 30 000 × 5 = 150 000 dong."}}),
        q("m4-ur-reason-tt6", "m4-unit-rate", 3,
          {"vi":"Bảng ghi hai lốc sữa cùng loại. Nếu lốc Y giảm còn 42 000 đồng, lốc X giữ nguyên giá, thì mua lốc nào lợi hơn, tính theo từng hộp?","en":"The table shows two packs of the same milk. If pack Y drops to 42 000 dong and pack X stays the same, which pack is better value per carton?"},
          {"vi":"Lúc đầu X lợi hơn, sau đó hai lốc như nhau","en":"X at first, then the two are equal"},
          [{"vi":"Lúc đầu và sau đó đều là X lợi hơn","en":"X both at first and after","loi":{"vi":"28 000 đồng ít hơn 42 000 đồng, nhưng mỗi lốc có mấy hộp?","en":"28 000 dong is less than 42 000 dong, but how many cartons are in each pack?"}},
            {"vi":"Lúc đầu X lợi hơn, sau đó Y lợi hơn","en":"X at first, then Y","loi":{"vi":"Giảm giá thì Y lợi hơn trước thật. Con tính một hộp của Y rồi so với X.","en":"Pack Y is better value than before. Work out one carton of Y and compare it with X."}},
            {"vi":"Lúc đầu Y lợi hơn, sau đó hai lốc như nhau","en":"Y at first, then the two are equal","loi":{"vi":"Con tính giá một hộp của từng lốc theo bảng, khi chưa giảm.","en":"Work out one carton of each pack from the table, before the price drop."}}],
          {"vi":"Lúc đầu: X 28 000 : 4 = 7 000 đồng, Y 48 000 : 6 = 8 000 đồng một hộp. Giảm rồi, Y còn 42 000 : 6 = 7 000 đồng, bằng X.","en":"At first X is 28 000 : 4 = 7 000 dong and Y is 48 000 : 6 = 8 000 dong a carton. After the drop, Y is 42 000 : 6 = 7 000 dong, the same as X."},
          {"loai":"bang","cot":[{"vi":"Lốc","en":"Pack"},{"vi":"Số hộp","en":"Cartons"},{"vi":"Giá","en":"Price"}],"hang":[["X","4","28 000"],["Y","6","48 000"]],"alt":{"vi":"Bảng. Lốc: X, Số hộp: 4, Giá: 28 000; Lốc: Y, Số hộp: 6, Giá: 48 000.","en":"Table. Pack: X, Cartons: 4, Price: 28 000; Pack: Y, Cartons: 6, Price: 48 000."}}),
        q("m4-ur-reason-tt7", "m4-unit-rate", 1,
          {"vi":"Vở giá 8 000 đồng một quyển, cứ mua 4 quyển được tặng 1 quyển. Hoa muốn lấy 10 quyển và tính tiền như sơ đồ. Nhận xét nào về bài của Hoa là đúng?","en":"Notebooks cost 8 000 dong each. For every 4 you buy, you get 1 free. Hoa wants 10 notebooks and works out the cost as the chart shows. Which comment on Hoa’s work is right?"},
          {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong"},
          [{"vi":"Sai bước 1, vì lấy 5 quyển thì phải trả đủ tiền 5 quyển","en":"Wrong at step 1, because taking 5 notebooks means paying for 5","loi":{"vi":"Quyển được tặng thì có phải trả tiền không?","en":"Do you pay for the one that is free?"}},
            {"vi":"Sai bước 2, vì phải lấy 10 chia cho 4 quyển đã mua","en":"Wrong at step 2, because 10 should be divided by the 4 bought","loi":{"vi":"Mỗi lần mua 4 quyển, Hoa mang về mấy quyển?","en":"Each time Hoa buys 4, how many does Hoa take home?"}},
            {"vi":"Sai bước 3, vì 10 quyển thì phải là 10 × 8 000 đồng","en":"Wrong at step 3, because 10 notebooks should cost 10 × 8 000","loi":{"vi":"Cách ấy đúng khi quyển nào cũng phải trả tiền. Ở đây có thế không?","en":"That works when every notebook is paid for. Is that so here?"}}],
          {"vi":"Mỗi nhóm 5 quyển chỉ trả tiền 4 quyển, và nhóm nào cũng như nhau nên nhân lên được: 32 000 × 2 = 64 000 đồng.","en":"Each group of 5 costs the price of 4, and all groups are alike, so you can multiply: 32 000 × 2 = 64 000 dong."},
          {"loai":"day","o":[{"vi":"Mỗi nhóm 5 quyển trả 4 × 8 000 = 32 000","en":"Each group of 5 costs 4 × 8 000 = 32 000"},{"vi":"10 quyển là 10 : 5 = 2 nhóm","en":"10 notebooks are 10 : 5 = 2 groups"},{"vi":"32 000 × 2 = 64 000 đồng","en":"32 000 × 2 = 64 000 dong"}],"alt":{"vi":"Dãy 3 bước: Mỗi nhóm 5 quyển trả 4 × 8 000 = 32 000; 10 quyển là 10 : 5 = 2 nhóm; 32 000 × 2 = 64 000 đồng.","en":"Three steps: Each group of 5 costs 4 × 8 000 = 32 000; 10 notebooks are 10 : 5 = 2 groups; 32 000 × 2 = 64 000 dong."}}),
        q("m4-ur-reason-tt8", "m4-unit-rate", 2,
          {"vi":"3 gói bánh như nhau giá 24 nghìn đồng. Muốn mua 6 gói, Mai nhân đôi ngay, được 48 nghìn đồng. Nếu Mai mua 7 gói thì tính thế nào cho đúng?","en":"3 equal packs of biscuits cost 24 thousand dong. For 6 packs, Mai just doubles it to 48 thousand. If Mai buys 7 packs, how can the price be found?"},
          {"vi":"Lấy 24 chia 3, rồi nhân với 7","en":"Divide 24 by 3, then multiply by 7"},
          [{"vi":"Nhân đôi được 48, rồi cộng thêm 1","en":"Double to 48, then add 1","loi":{"vi":"Gói thứ bảy có giá 1 nghìn đồng không?","en":"Does the seventh pack cost 1 thousand dong?"}},
            {"vi":"Nhân đôi được 48, rồi cộng thêm 24","en":"Double to 48, then add 24","loi":{"vi":"24 nghìn đồng là giá của mấy gói? Mai cần thêm mấy gói?","en":"How many packs does 24 thousand dong buy? How many more does Mai need?"}},
            {"vi":"Lấy luôn 24 nhân với 7","en":"Just multiply 24 by 7","loi":{"vi":"24 nghìn đồng có phải là giá một gói không?","en":"Is 24 thousand dong the price of one pack?"}}],
          {"vi":"6 gói gấp đôi 3 gói nên nhân đôi được. 7 gói không gấp 3 gói một số lần tròn, nên tìm giá một gói trước: 24 : 3 = 8, rồi 8 × 7 = 56 nghìn đồng.","en":"6 packs is twice 3 packs, so doubling works. 7 is not a whole number of 3s, so find one pack first: 24 : 3 = 8, then 8 × 7 = 56 thousand dong."})
      ]
    },
    {
      id: "toan4-tl-day-so-lieu", title: {"vi":"Toán 4 · Tìm chỗ nhầm, thử đổi: dãy số liệu","en":"Maths 4 · Spot the slip, try a change: data series"}, goal: GOAL,
      levels: [
        lv("m4-ds-read", "Đọc dãy số liệu", "Reading a data series"),
        lv("m4-ds-order", "Thứ tự trong dãy", "Order in a series")
      ],
      questions: [
        q("m4-ds-read-tt5", "m4-data-series", 1,
          {"vi":"Lan viết số bông hoa giấy của năm bạn thành một dãy số liệu rồi ghi ba ý. Ý 1: dãy có 5 số liệu. Ý 2: cả năm bạn gấp 70 bông. Ý 3: dãy có 5 giá trị khác nhau. Lan làm đúng hết chưa, hay sai ở đâu?","en":"Lan writes the paper flowers of five friends as a data series, then notes three points. Point 1: the series has 5 numbers. Point 2: they made 70 flowers in all. Point 3: the series has 5 different values. Is it all correct, or where does Lan go wrong?"},
          {"vi":"Sai ý 3, vì có những bạn gấp số hoa bằng nhau","en":"Wrong at point 3, because some friends made the same number"},
          [{"vi":"Sai ý 1, vì số nào lặp lại thì chỉ đếm một lần","en":"Wrong at point 1, because a repeated number is counted only once","loi":{"vi":"Mỗi bạn cho ta một số liệu. Có mấy bạn?","en":"Each friend gives one number. How many friends are there?"}},
            {"vi":"Sai ý 2, vì biểu đồ chỉ có 14 bông hoa","en":"Wrong at point 2, because the chart shows only 14 flowers","loi":{"vi":"Con xem dòng chú thích trên cùng: mỗi hình là mấy bông?","en":"Look at the key at the top: how many flowers is each picture?"}},
            {"vi":"Đúng hết, không ý nào sai","en":"All correct, no point is wrong","loi":{"vi":"Con viết cả dãy số ra giấy rồi khoanh những số giống nhau.","en":"Write out the whole series, then circle the numbers that match."}}],
          {"vi":"Dãy là 10; 15; 10; 20; 15: có 5 số liệu, tổng 70. Nhưng 10 và 15 lặp lại, nên chỉ có 3 giá trị khác nhau: 10, 15 và 20.","en":"The series is 10; 15; 10; 20; 15: 5 numbers with a total of 70. But 10 and 15 repeat, so there are only 3 different values: 10, 15 and 20."},
          {"loai":"tranh","moiHinh":5,"vat":{"vi":"bông hoa","en":"flowers"},"hang":[{"soHinh":2,"nhan":{"vi":"An","en":"An"}},{"soHinh":3,"nhan":{"vi":"Bình","en":"Binh"}},{"soHinh":2,"nhan":{"vi":"Châu","en":"Chau"}},{"soHinh":4,"nhan":{"vi":"Dũng","en":"Dung"}},{"soHinh":3,"nhan":{"vi":"Hà","en":"Ha"}}],"alt":{"vi":"Biểu đồ tranh, mỗi hình là 5 bông hoa: An 2 hình, Bình 3 hình, Châu 2 hình, Dũng 4 hình, Hà 3 hình.","en":"Picture chart, each picture is 5 flowers: An 2 pictures, Binh 3 pictures, Chau 2 pictures, Dung 4 pictures, Ha 3 pictures."}}),
        q("m4-ds-read-tt6", "m4-data-series", 3,
          {"vi":"Bảng ghi số lượt mượn bóng. Ô trống là tổ chưa báo. Nếu Tổ 4 báo là không mượn lượt nào thì số các số liệu và số giá trị khác nhau của dãy thế nào?","en":"The table shows how often each group borrowed a ball. A blank means the group has not reported. If Group 4 reports that it borrowed none, what happens to how many numbers and how many different values there are?"},
          {"vi":"Thêm 1 số liệu, vẫn 3 giá trị khác nhau","en":"1 more number, still 3 different values"},
          [{"vi":"Thêm 1 số liệu, thành 4 giá trị khác nhau","en":"1 more number, now 4 different values","loi":{"vi":"Con xem trong bảng đã có tổ nào ghi giống Tổ 4 chưa.","en":"Check if any group in the table already has the same number as Group 4."}},
            {"vi":"Vẫn 4 số liệu, vẫn 3 giá trị khác nhau","en":"Still 4 numbers, still 3 different values","loi":{"vi":"Không mượn lượt nào thì ghi số mấy? Số ấy có được đếm không?","en":"What number do you write for none? Does it count?"}},
            {"vi":"Thêm 1 số liệu, chỉ còn 2 giá trị khác nhau","en":"1 more number, only 2 different values","loi":{"vi":"Ghi thêm một số vào dãy có làm mất đi giá trị nào không?","en":"Does writing one more number make any value disappear?"}}],
          {"vi":"Lúc đầu có 4 số liệu: 4; 0; 6; 4. Tổ 4 báo thì ghi thêm số 0, thành 5 số liệu. Số 0 đã có ở Tổ 2 nên vẫn là 3 giá trị: 0, 4 và 6.","en":"At first there are 4 numbers: 4; 0; 6; 4. Group 4 adds a 0, making 5 numbers. Group 2 already has 0, so there are still 3 values: 0, 4 and 6."},
          {"loai":"bang","cot":[{"vi":"Tổ","en":"Group"},{"vi":"Lượt mượn","en":"Times"}],"hang":[[{"vi":"Tổ 1","en":"Group 1"},"4"],[{"vi":"Tổ 2","en":"Group 2"},"0"],[{"vi":"Tổ 3","en":"Group 3"},"6"],[{"vi":"Tổ 4","en":"Group 4"}," "],[{"vi":"Tổ 5","en":"Group 5"},"4"]],"alt":{"vi":"Bảng. Tổ: Tổ 1, Lượt mượn: 4; Tổ: Tổ 2, Lượt mượn: 0; Tổ: Tổ 3, Lượt mượn: 6; Tổ: Tổ 4, Lượt mượn:  ; Tổ: Tổ 5, Lượt mượn: 4.","en":"Table. Group: Group 1, Times: 4; Group: Group 2, Times: 0; Group: Group 3, Times: 6; Group: Group 4, Times:  ; Group: Group 5, Times: 4."}}),
        q("m4-ds-read-tt7", "m4-data-series", 2,
          {"vi":"Bảng ghi số cây các lớp đã trồng. Ô trống là lớp chưa báo. Nam ghi ba ý. Ý 1: lớp 4B và 4D đều không trồng cây nào. Ý 2: bảng đã có 4 số liệu. Ý 3: các lớp đã báo trồng tất cả 39 cây. Theo con, bài của Nam thế nào?","en":"The table shows the trees each class planted. A blank means the class has not reported. Nam notes three points. Point 1: 4B and 4D planted no trees. Point 2: the table has 4 numbers so far. Point 3: the classes that reported planted 39 trees. What do you think of Nam’s work?"},
          {"vi":"Sai ý 1, vì chưa biết lớp 4D trồng mấy cây","en":"Wrong at point 1, because we do not know yet how many 4D planted"},
          [{"vi":"Sai ý 2, vì số 0 thì không tính là số liệu","en":"Wrong at point 2, because 0 does not count as a number in the series","loi":{"vi":"Lớp 4B có báo không? Số lớp ấy ghi cho biết điều gì?","en":"Did 4B report? What does the number it gave tell us?"}},
            {"vi":"Sai ý 3, vì hai lớp cùng 12 cây chỉ cộng một lần","en":"Wrong at point 3, because two classes with 12 are added only once","loi":{"vi":"Hai lớp trồng ở hai chỗ khác nhau. Có mấy cây được trồng ở hai lớp ấy?","en":"Two classes planted in two places. How many trees did they plant between them?"}},
            {"vi":"Đúng hết, không ý nào sai","en":"All correct, no point is wrong","loi":{"vi":"Con đọc lại xem ô trống trong bảng này nghĩa là gì.","en":"Read again what a blank means in this table."}}],
          {"vi":"Lớp 4B báo là 0 cây. Lớp 4D để trống, tức là chưa báo, có thể đã trồng nhiều cây. Các lớp đã báo trồng 12 + 0 + 15 + 12 = 39 cây.","en":"4B reported 0 trees. 4D is blank, so it has not reported and may have planted many. The classes that reported planted 12 + 0 + 15 + 12 = 39."},
          {"loai":"bang","cot":[{"vi":"Lớp","en":"Class"},{"vi":"Số cây","en":"Trees"}],"hang":[["4A","12"],["4B","0"],["4C","15"],["4D"," "],["4E","12"]],"alt":{"vi":"Bảng. Lớp: 4A, Số cây: 12; Lớp: 4B, Số cây: 0; Lớp: 4C, Số cây: 15; Lớp: 4D, Số cây:  ; Lớp: 4E, Số cây: 12.","en":"Table. Class: 4A, Trees: 12; Class: 4B, Trees: 0; Class: 4C, Trees: 15; Class: 4D, Trees:  ; Class: 4E, Trees: 12."}}),
        q("m4-ds-read-tt8", "m4-data-series", 0,
          {"vi":"Biểu đồ ghi số quyển vở bốn bạn góp. Nếu Minh nhờ Khánh góp hộ 4 quyển của mình, thì dãy số vở của bốn bạn có mấy số liệu, mấy giá trị khác nhau?","en":"The chart shows the notebooks four friends give. If 4 of Minh’s notebooks are given by Khanh instead, how many numbers and how many different values does the series have?"},
          {"vi":"4 số liệu, 1 giá trị","en":"4 numbers, 1 value"},
          [{"vi":"4 số liệu, 3 giá trị","en":"4 numbers, 3 values","loi":{"vi":"Đây là lúc chưa đổi. Con viết lại số vở của Khánh và của Minh.","en":"This is before the change. Write the new numbers for Khanh and Minh."}},
            {"vi":"1 số liệu, 1 giá trị","en":"1 number, 1 value","loi":{"vi":"Nếu các số giống nhau, ta có bỏ bớt bạn nào khỏi dãy không?","en":"If the numbers are the same, do we drop any friend from the series?"}},
            {"vi":"4 số liệu, 2 giá trị","en":"4 numbers, 2 values","loi":{"vi":"Cách này đổi số của mấy bạn? Khánh thêm 4 thì Minh thế nào?","en":"How many friends’ numbers did this change? If Khanh has 4 more, what about Minh?"}}],
          {"vi":"Lúc đầu là 8; 12; 16; 12. Khánh thêm 4 thành 12, Minh bớt 4 thành 12. Dãy mới 12; 12; 12; 12 vẫn có 4 số liệu, nhưng chỉ một giá trị.","en":"At first: 8; 12; 16; 12. Khanh goes up 4 to 12 and Minh goes down 4 to 12. The new series 12; 12; 12; 12 still has 4 numbers but only one value."},
          {"loai":"tranh","moiHinh":4,"vat":{"vi":"quyển vở","en":"notebooks"},"hang":[{"soHinh":2,"nhan":{"vi":"Khánh","en":"Khanh"}},{"soHinh":3,"nhan":{"vi":"Linh","en":"Linh"}},{"soHinh":4,"nhan":{"vi":"Minh","en":"Minh"}},{"soHinh":3,"nhan":{"vi":"Ngân","en":"Ngan"}}],"alt":{"vi":"Biểu đồ tranh, mỗi hình là 4 quyển vở: Khánh 2 hình, Linh 3 hình, Minh 4 hình, Ngân 3 hình.","en":"Picture chart, each picture is 4 notebooks: Khanh 2 pictures, Linh 3 pictures, Minh 4 pictures, Ngan 3 pictures."}}),
        q("m4-ds-order-tt5", "m4-data-series", 0,
          {"vi":"Từ biểu đồ, Vy ghi ba ý. Ý 1: theo ngày là 20; 40; 30; 50. Ý 2: từ bé đến lớn là 20; 30; 40; 50. Ý 3: chỉ nhìn dãy ở ý 2 thì không biết ngày nào đọc 40 phút. Bài này đúng chưa?","en":"From the chart, Vy notes three points. Point 1: by day it is 20; 40; 30; 50. Point 2: from smallest to largest it is 20; 30; 40; 50. Point 3: from point 2 alone, you cannot tell which day had 40 minutes. Is this work right?"},
          {"vi":"Đúng hết, không ý nào sai","en":"All correct, no point is wrong"},
          [{"vi":"Sai ý 1, vì dãy số liệu phải viết từ bé đến lớn","en":"Wrong at point 1, because a series must go from smallest to largest","loi":{"vi":"Dãy ở ý 1 đi theo thứ tự nào? Con đối chiếu với các ngày dưới chân cột.","en":"What order does point 1 follow? Compare it with the days under the bars."}},
            {"vi":"Sai ý 2, vì sắp lại thì phải viết thêm tên ngày","en":"Wrong at point 2, because a sorted list must keep the names of the days","loi":{"vi":"Ý 2 chỉ nói tới thứ tự của các số. Thứ tự ấy có đúng không?","en":"Point 2 is only about the order of the numbers. Is that order right?"}},
            {"vi":"Sai ý 3, vì 40 đứng liền trước 50 nên là của Thứ 4","en":"Wrong at point 3, because 40 comes just before 50, so it is Wednesday’s","loi":{"vi":"Con xem cột Thứ 4 trong biểu đồ. Hôm ấy đọc mấy phút?","en":"Look at the bar for Wednesday. How many minutes was it?"}}],
          {"vi":"Ba ý đều đúng. Sắp lại giúp thấy số bé nhất, lớn nhất, nhưng không còn cho biết số nào của ngày nào.","en":"All three points are right. Sorting helps you see the smallest and largest, but it no longer tells which day each number is from."},
          {"loai":"cot","donVi":{"vi":"Số phút đọc","en":"Minutes"},"vach":10,"cot":[{"so":20,"nhan":{"vi":"Thứ 2","en":"Mon"}},{"so":40,"nhan":{"vi":"Thứ 3","en":"Tue"}},{"so":30,"nhan":{"vi":"Thứ 4","en":"Wed"}},{"so":50,"nhan":{"vi":"Thứ 5","en":"Thu"}}],"alt":{"vi":"Biểu đồ cột, đơn vị số phút đọc, mỗi vạch 10: Thứ 2 20, Thứ 3 40, Thứ 4 30, Thứ 5 50.","en":"Bar chart in minutes, 10 per mark: Mon 20, Tue 40, Wed 30, Thu 50."}}),
        q("m4-ds-order-tt6", "m4-data-series", 2,
          {"vi":"Biểu đồ ghi điểm năm lượt nhảy dây của Khoa. Con sắp năm số ấy từ bé đến lớn. Nếu lượt cao điểm nhất được 50 điểm thì số bé nhất, số đứng chính giữa và số lớn nhất, số nào đổi?","en":"The chart shows Khoa’s scores in five skipping turns. Sort the five numbers from smallest to largest. If the best turn had scored 50, which would change: the smallest, the middle or the largest number?"},
          {"vi":"Chỉ số lớn nhất đổi","en":"Only the largest"},
          [{"vi":"Số lớn nhất và số chính giữa đổi","en":"The largest and the middle","loi":{"vi":"Con viết dãy mới từ bé đến lớn. Số đứng thứ ba là số nào?","en":"Write the new list from smallest to largest. Which number is third?"}},
            {"vi":"Cả ba số đều đổi","en":"All three","loi":{"vi":"Con đếm xem có mấy lượt đổi điểm.","en":"Count how many turns have a new score."}},
            {"vi":"Không số nào đổi","en":"None of them","loi":{"vi":"Lượt cao điểm nhất lúc đầu được mấy điểm? Có phải 50 không?","en":"What did the best turn score at first? Was it 50?"}}],
          {"vi":"Trước: 20; 25; 30; 35; 40. Sau: 20; 25; 30; 35; 50. Số ở cuối lớn thêm nhưng vẫn đứng cuối, nên hai số kia đứng yên.","en":"Before: 20; 25; 30; 35; 40. After: 20; 25; 30; 35; 50. The last number grows but stays last, so the other two do not move."},
          {"loai":"cot","donVi":{"vi":"Điểm","en":"Points"},"vach":5,"cot":[{"so":25,"nhan":{"vi":"Lượt 1","en":"Turn 1"}},{"so":35,"nhan":{"vi":"Lượt 2","en":"Turn 2"}},{"so":20,"nhan":{"vi":"Lượt 3","en":"Turn 3"}},{"so":40,"nhan":{"vi":"Lượt 4","en":"Turn 4"}},{"so":30,"nhan":{"vi":"Lượt 5","en":"Turn 5"}}],"alt":{"vi":"Biểu đồ cột, đơn vị điểm, mỗi vạch 5: Lượt 1 25, Lượt 2 35, Lượt 3 20, Lượt 4 40, Lượt 5 30.","en":"Bar chart in points, 5 per mark: Turn 1 25, Turn 2 35, Turn 3 20, Turn 4 40, Turn 5 30."}}),
        q("m4-ds-order-tt7", "m4-data-series", 3,
          {"vi":"Số khách từ Thứ 2 đến Thứ 5 là 40; 25; 35; 50. Huy tìm xem từ ngày nào sang ngày liền sau thì số khách tăng nhiều nhất, theo sơ đồ. Nhận xét nào về bài của Huy là đúng?","en":"From Monday to Thursday there were 40; 25; 35; 50 visitors. Huy looks for the biggest rise from one day to the next, as the chart shows. Which comment on Huy’s work is right?"},
          {"vi":"Sai bước 2, vì sắp lại thì hai số cạnh nhau không còn là hai ngày liền nhau","en":"Wrong at step 2, because after sorting, neighbours are no longer days in a row"},
          [{"vi":"Sai bước 1, vì phải viết từ ngày đông nhất trước","en":"Wrong at step 1, because the busiest day must be written first","loi":{"vi":"Dãy ở bước 1 đi theo thứ tự nào? Có giúp so ngày này với ngày sau không?","en":"What order is step 1 in? Does it help you compare one day with the next?"}},
            {"vi":"Sai bước 3, vì từ 25 lên 35 chỉ tăng 5","en":"Wrong at step 3, because from 25 to 35 is a rise of only 5","loi":{"vi":"Con đếm từ 25 tới 35 xem thêm bao nhiêu.","en":"Count from 25 up to 35. How much is added?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con chỉ tay vào từng cặp ngày liền nhau trong đề rồi so. Kết quả có giống của Huy không?","en":"Point to each pair of days in a row in the question and compare. Do you get what Huy gets?"}}],
          {"vi":"Phải so theo đúng thứ tự ngày: 25 lên 35 tăng 10, 35 lên 50 tăng 15. Vậy từ Thứ 4 sang Thứ 5 tăng nhiều nhất.","en":"Compare in the order of the days: 25 to 35 is a rise of 10, and 35 to 50 is a rise of 15. So Wednesday to Thursday is the biggest."},
          {"loai":"day","o":[{"vi":"Dãy theo ngày: 40; 25; 35; 50","en":"By day: 40; 25; 35; 50"},{"vi":"Sắp lại cho dễ so: 25; 35; 40; 50","en":"Sort to compare: 25; 35; 40; 50"},{"vi":"25 lên 35, 40 lên 50 đều tăng 10","en":"25 to 35 and 40 to 50: both up 10"}],"alt":{"vi":"Dãy 3 bước: Dãy theo ngày: 40; 25; 35; 50; Sắp lại cho dễ so: 25; 35; 40; 50; 25 lên 35, 40 lên 50 đều tăng 10.","en":"Three steps: By day: 40; 25; 35; 50; Sort to compare: 25; 35; 40; 50; 25 to 35 and 40 to 50: both up 10."}}),
        q("m4-ds-order-tt8", "m4-data-series", 1,
          {"vi":"Số trang truyện Hà đọc năm ngày là 12; 15; 11; 60; 14. Hà định sửa 60 thành 16 vì nghĩ là ghi nhầm. Nếu mở sổ ra thấy hôm ấy Hà đọc đúng 60 trang thật thì nên làm gì?","en":"Over five days Ha read 12; 15; 11; 60; 14 pages. Ha wants to change 60 to 16, thinking it is a slip. What if Ha’s notebook shows that it really was 60 pages that day?"},
          {"vi":"Giữ số 60 trong dãy","en":"Keep 60 in the series"},
          [{"vi":"Vẫn sửa 60 thành 16","en":"Still change 60 to 16","loi":{"vi":"Sửa như thế thì dãy có còn cho biết điều đã xảy ra không?","en":"If you change it, does the series still tell what really happened?"}},
            {"vi":"Bỏ số 60 ra khỏi dãy","en":"Take 60 out of the series","loi":{"vi":"Bỏ đi thì dãy còn mấy ngày? Hôm ấy Hà có đọc sách không?","en":"If you drop it, how many days are left? Did Ha read that day?"}},
            {"vi":"Đổi 60 thành 15 cho gần các số kia","en":"Change 60 to 15, close to the others","loi":{"vi":"Các số trong dãy phải gần nhau, hay phải đúng với việc đã xảy ra?","en":"Must the numbers be close together, or must they match what happened?"}}],
          {"vi":"Số khác hẳn các số kia thì nên kiểm tra lại. Kiểm rồi mà đúng thì giữ, vì dãy số liệu phải ghi đúng điều đã xảy ra.","en":"A number very different from the others should be checked. If it is right, keep it, because a data series must record what really happened."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan4: KL.toan4TimLoi3Drills };
})(typeof window === 'undefined' ? globalThis : window);
