/* Bộ luyện Tự nhiên và Xã hội 3 tìm chỗ nhầm và đổi một dữ kiện, phần 2: 32 kĩ năng, mỗi kĩ năng 2 câu (tt9: bài làm của bạn đúng chưa, nhầm ở đâu; tt10: đổi một dữ kiện thì điều gì đổi theo).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s3-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-tnxh3-tim-loi.test.js.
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
    'thuoc': function (h) {
      var u = 344 / h.dai, x0 = 28, s = label((x0 + h.tu * u + x0 + h.den * u) / 2 < 130 ? x0 : (x0 * 2 + (h.tu + h.den) * u) / 2, 32, h.nhan, 30, (x0 * 2 + (h.tu + h.den) * u) / 2 < 130 ? 'start' : MID), i;
      s += box(x0 + h.tu * u, 44, (h.den - h.tu) * u, 22, '#86efac', '#15803d', 3, ' data-part="object"') + box(x0 - 14, 72, h.dai * u + 28, 58, '#fef3c7', '#b45309', 4);
      for (i = 0; i <= h.dai * 10; i++) s += ln(x0 + i * u / 10, 73, x0 + i * u / 10, 73 + (i % 10 === 0 ? 20 : i % 5 === 0 ? 14 : 8), INK, i % 10 ? 1 : 2, i % 10 ? '' : ' data-cm="' + i / 10 + '"');
      for (i = 0; i <= h.dai; i++) s += tx(x0 + i * u, 116, String(i));
      s += ln(x0 + h.den * u, 42, x0 + h.den * u, 82, RED, 2, ' data-part="end"');
      return [146, s];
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
    var x = { id: id, type: 'mcq', kind: /-tt9$/.test(id) ? 'find-error' : 'what-if', level: id.replace(/-tt\d+$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 2 }; }
  var GOAL = { vi: 'Con xem bạn làm đúng chưa, rồi nghĩ xem đổi một điều thì kết quả đổi thế nào.', en: 'Check if a friend’s work is right, then think about what happens when one thing changes.' };

  KL.tnxh3TimLoi2Drills = [
    {
      id: "tnxh3-tl-ngay-dem-bong-nang", title: {"vi":"TNXH 3 · Tìm chỗ nhầm, thử đổi: ngày đêm và bóng nắng","en":"Science 3 · Spot the slip, try a change: day, night and shadows"}, goal: GOAL,
      levels: [
        lv("s3-dn-spin", "Trái Đất tự quay tạo ngày, đêm và hướng mọc lặn", "Earth spinning creates day, night and sunrise/sunset"),
        lv("s3-dn-time", "Chu kì 24 giờ và so sánh sáng tối hai nửa Trái Đất", "24-hour spin and comparing day/night halves"),
        lv("s3-dn-apply", "Mô hình đèn pin, múi giờ và Mặt Trăng", "Torch model, time zones and the Moon"),
        lv("s3-dl-time", "Độ dài ban ngày", "How long daytime lasts"),
        lv("s3-dl-season", "Ngày dài, ngày ngắn theo mùa", "Long and short days by season"),
        lv("s3-ss-shadow", "Hướng của bóng nắng", "Which way shadows point"),
        lv("s3-ss-clock", "Giờ và độ dài bóng", "Time and shadow length")
      ],
      questions: [
        q("s3-dn-spin-tt9", "s3-day-night", 1,
          {"vi":"Minh ghi 3 ý: 1) Trái Đất tự quay quanh trục; 2) Nửa hướng về Mặt Trời là ban ngày; 3) Ta thấy Mặt Trời mọc ở phía Đông, lặn ở phía Tây. Bài làm này đúng hay sai ở đâu?","en":"Minh wrote 3 points: 1) Earth spins on its axis; 2) The half facing the Sun has day; 3) We see the Sun rise in the east and set in the west. Is this right, or where does it go wrong?"},
          {"vi":"Đúng hết, không ý nào sai","en":"All correct, no point is wrong"},
          [{"vi":"Sai ý 1, vì Mặt Trời chạy quanh Trái Đất mỗi ngày","en":"Wrong at point 1, because the Sun goes around Earth every day","loi":{"vi":"Ngồi trên tàu, con thấy hàng cây chạy lùi. Hàng cây có chạy thật không?","en":"From a train, the trees seem to move. Are they really moving?"}},
            {"vi":"Sai ý 2, vì nửa hướng về Mặt Trời là ban đêm","en":"Wrong at point 2, because the side facing the Sun has night","loi":{"vi":"Con chiếu đèn pin vào quả bóng. Mặt nào của quả bóng sáng?","en":"Shine a torch on a ball. Which side is lit?"}},
            {"vi":"Sai ý 3, vì Mặt Trời mọc ở Tây, lặn ở Đông","en":"Wrong at point 3, because the Sun rises in the west and sets in the east","loi":{"vi":"Sáng sớm, nắng chiếu tới nhà con từ phía nào?","en":"Early in the morning, which side does the sunlight come from?"}}],
          {"vi":"Cả 3 ý Minh ghi đều chính xác: Trái Đất tự quay quanh trục khiến nửa nhận ánh sáng là ban ngày, và ta thấy Mặt Trời mọc ở Đông, lặn ở Tây.","en":"All 3 of Minh's points are accurate: Earth spins on its axis so the sunlit half has day, and the Sun appears to rise in the east and set in the west."}),
        q("s3-dn-spin-tt10", "s3-day-night", 3,
          {"vi":"Đèn pin chiếu vào quả địa cầu đang quay nên mọi nơi lần lượt sáng rồi tối. Nếu quả địa cầu đứng yên, đèn vẫn chiếu, thì sao?","en":"A torch shines on a spinning globe, so every place is lit and then dark. What if the globe stands still while the torch stays on?"},
          {"vi":"Một nửa sáng mãi, nửa kia tối mãi","en":"One half stays lit and the other stays dark"},
          [{"vi":"Cả hai nửa cùng sáng","en":"Both halves are lit","loi":{"vi":"Đèn chỉ ở một phía. Ánh sáng có vòng ra sau quả cầu được không?","en":"The torch is on one side. Can its light bend round to the back?"}},
            {"vi":"Mọi nơi vẫn lần lượt sáng rồi tối","en":"Every place is still lit and then dark in turn","loi":{"vi":"Lúc quay, vì sao một nơi đang sáng lại chuyển sang tối? Giờ còn điều đó không?","en":"When it spins, why does a lit place go dark? Does that still happen?"}},
            {"vi":"Cả hai nửa cùng tối","en":"Both halves are dark","loi":{"vi":"Đèn pin còn bật hay đã tắt?","en":"Is the torch still on, or is it off?"}}],
          {"vi":"Quả địa cầu quay thì từng nơi đi vào rồi ra khỏi vùng sáng. Đứng yên thì nửa hướng về đèn sáng mãi, nửa kia tối mãi.","en":"A spinning globe carries each place into the light and out again. If it stands still, the half facing the torch stays lit and the other stays dark."}),
        q("s3-dn-time-tt9", "s3-day-night", 0,
          {"vi":"Ban ngày dài 11 giờ, Lan tính ban đêm: 1) Một ngày đêm có 24 giờ; 2) 24 + 11 = 35; 3) Ban đêm dài 35 giờ. Con đồng ý với nhận xét nào?","en":"Daytime lasts 11 hours. Lan works out the night: 1) A day and night make 24 hours; 2) 24 + 11 = 35; 3) The night lasts 35 hours. Which comment do you agree with?"},
          {"vi":"Sai bước 2, vì phải lấy 24 trừ 11","en":"Wrong at step 2, because it should be 24 take away 11"},
          [{"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Cách này tin luôn kết quả. Con so 35 giờ với cả một ngày đêm.","en":"This trusts the answer. Compare 35 hours with a whole day and night."}},
            {"vi":"Sai bước 1, vì một ngày đêm chỉ có 12 giờ","en":"Wrong at step 1, because a day and night make only 12 hours","loi":{"vi":"Từ 7 giờ sáng nay tới 7 giờ sáng mai, kim giờ quay mấy vòng?","en":"From 7 this morning to 7 tomorrow morning, how many times does the hour hand go round?"}},
            {"vi":"Sai bước 3, vì 24 + 11 = 36","en":"Wrong at step 3, because 24 + 11 = 36","loi":{"vi":"Con cộng lại 24 + 11. Rồi hỏi: ở đây nên cộng hay trừ?","en":"Add 24 + 11 again. Then ask: should we add here, or subtract?"}}],
          {"vi":"Một ngày đêm gồm ban ngày và ban đêm gộp lại bằng 24 giờ. Biết ban ngày 11 giờ thì phải lấy 24 − 11 = 13 giờ, nên bước 2 cộng vào là sai.","en":"Day and night together total 24 hours. Knowing day is 11 hours means subtracting 24 − 11 = 13 hours, so adding in step 2 is wrong."}),
        q("s3-dn-time-tt10", "s3-day-night", 2,
          {"vi":"Hai đồng hồ chỉ cùng một lúc: ở Việt Nam là 9 giờ sáng, ở một thành phố nửa bên kia Trái Đất là 9 giờ tối. 3 giờ sau, thành phố kia là mấy giờ?","en":"Two clocks show the same moment: 9 in the morning in Vietnam and 9 at night in a city on the other side of Earth. What time is it in that city 3 hours later?"},
          {"vi":"12 giờ đêm","en":"12 midnight"},
          [{"vi":"Vẫn là 9 giờ tối","en":"Still 9 at night","loi":{"vi":"Ở Việt Nam trôi qua 3 giờ thì ở thành phố kia trôi qua mấy giờ?","en":"If 3 hours pass in Vietnam, how many pass in the other city?"}},
            {"vi":"12 giờ trưa","en":"12 noon","loi":{"vi":"Đó là giờ ở Việt Nam. Thành phố kia bắt đầu từ 9 giờ tối.","en":"That is the time in Vietnam. The other city starts from 9 at night."}},
            {"vi":"6 giờ tối","en":"6 in the evening","loi":{"vi":"Cách này quay kim lùi lại. “3 giờ sau” thì kim đi về phía nào?","en":"This turns the hands back. Which way do they go for “3 hours later”?"}}],
          {"vi":"Sau 3 giờ, Việt Nam chuyển từ 9 giờ sáng sang 12 giờ trưa, còn thành phố kia chuyển từ 9 giờ tối sang 12 giờ đêm, hai nơi vẫn lệch 12 giờ.","en":"3 hours later, Vietnam moves from 9 AM to 12 noon while the opposite city moves from 9 PM to 12 midnight, staying 12 hours apart."},
          {"loai":"dong-ho","mat":[{"gio":9,"phut":0,"nhan":{"vi":"Việt Nam (sáng)","en":"Vietnam (AM)"}},{"gio":9,"phut":0,"nhan":{"vi":"Nửa kia (tối)","en":"Other side (PM)"}}],"alt":{"vi":"Hai đồng hồ: Việt Nam 9 giờ sáng, Nửa kia Trái Đất 9 giờ tối.","en":"Two clocks: Vietnam 9:00 AM, Other side 9:00 PM."}}),
        q("s3-dn-apply-tt9", "s3-day-night", 2,
          {"vi":"Huy làm mô hình ngày và đêm bằng đèn pin và quả địa cầu như hình. Con kiểm tra lại, thấy thế nào?","en":"Huy makes a day-and-night model with a torch and a globe, as shown. Check it again. What do you find?"},
          {"vi":"Sai bước 2, vì phải giữ yên đèn và xoay quả cầu","en":"Wrong at step 2, because the torch should stay still and the globe should spin"},
          [{"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Cách này đọc lướt. Đèn pin thay cho gì, quả địa cầu thay cho gì? Ngoài đời, cái nào tự quay?","en":"This reads too fast. What do the torch and globe stand for? Which one spins in real life?"}},
            {"vi":"Sai bước 1, vì không được dán gì lên quả cầu","en":"Wrong at step 1, because nothing may be stuck on the globe","loi":{"vi":"Nếu không có dấu, làm sao biết Việt Nam đang sáng hay tối?","en":"Without a mark, how can you tell if Vietnam is lit or dark?"}},
            {"vi":"Sai bước 3, vì chỉ cần nhìn đèn pin","en":"Wrong at step 3, because you only need to watch the torch","loi":{"vi":"Huy muốn biết nơi nào là ngày, nơi nào là đêm. Nhìn vào đâu mới thấy?","en":"Huy wants to see where it is day and night. Where should Huy look?"}}],
          {"vi":"Trong mô hình ngày đêm, đèn pin đóng vai Mặt Trời nên phải giữ yên, còn quả địa cầu đóng vai Trái Đất phải tự xoay quanh trục. Bước 2 làm ngược là sai.","en":"In the model, the torch stands for the still Sun and the globe must spin like Earth. Moving the torch around a still globe in step 2 is wrong."},
          {"loai":"day","o":[{"vi":"Dán chấm màu lên Việt Nam","en":"Stick a dot on Vietnam"},{"vi":"Giữ yên quả cầu, quay đèn pin","en":"Hold globe still, orbit torch"},{"vi":"Xem chấm màu lúc sáng lúc tối","en":"Watch dot get lit and dark"}],"alt":{"vi":"Dãy 3 ô: Dán chấm màu lên Việt Nam, Giữ yên quả cầu quay đèn pin, Xem chấm màu lúc sáng lúc tối.","en":"3-step strip: Stick a dot on Vietnam, Hold globe still orbit torch, Watch dot get lit and dark."}}),
        q("s3-dn-apply-tt10", "s3-day-night", 0,
          {"vi":"Đèn pin chiếu vào quả địa cầu. Chấm Việt Nam đang ở chính giữa nửa sáng. Nếu xoay quả cầu thêm nửa vòng, chấm ấy ở đâu?","en":"A torch shines on a globe. The dot for Vietnam is in the middle of the lit half. If the globe makes half a turn, where is the dot?"},
          {"vi":"Ở giữa nửa tối, tức là ban đêm","en":"In the middle of the dark half, so it is night"},
          [{"vi":"Vẫn ở nửa sáng, vì đèn đứng yên","en":"Still in the lit half, because the torch is still","loi":{"vi":"Đèn đứng yên, còn chấm dán trên quả cầu thì có đứng yên không?","en":"The torch is still. Is the dot on the globe still too?"}},
            {"vi":"Ở chỗ sáng và tối gặp nhau","en":"Where light and dark meet","loi":{"vi":"Con xoay thử một phần tư vòng, rồi xoay thêm một phần tư nữa. Chấm đi tới đâu?","en":"Try a quarter turn, then another quarter. Where does the dot get to?"}},
            {"vi":"Về lại đúng chỗ cũ","en":"Back where it started","loi":{"vi":"Xoay bao nhiêu thì chấm mới về chỗ cũ: nửa vòng hay cả vòng?","en":"How far must it turn to come back: half a turn or a full one?"}}],
          {"vi":"Nửa vòng đưa chấm từ giữa nửa sáng sang phía đối diện, là giữa nửa tối. Lúc ấy ở Việt Nam là ban đêm.","en":"Half a turn takes the dot from the middle of the lit half to the opposite side, the middle of the dark half. It is then night in Vietnam."}),
        q("s3-dl-time-tt9", "s3-day-length", 3,
          {"vi":"Mặt Trời mọc 6 giờ sáng, lặn 6 giờ tối. Vy tính: 1) 6 giờ tối là 18 giờ; 2) Ban ngày 18 − 6 = 12 giờ; 3) Ban đêm 10 giờ. Con kiểm tra lại, thấy thế nào?","en":"In Hanoi, the Sun rises at 6 AM and sets at 6 PM (18:00). Vy wrote: 1) 6 PM is 18:00; 2) 18 minus 6 is 12 hours of daylight; 3) Night is 10 hours. Check it again. What do you find?"},
          {"vi":"Sai bước 3, vì 24 − 12 = 12 giờ","en":"Wrong at step 3, because 24 − 12 = 12 hours"},
          [{"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Cách này tin luôn. Con cộng ban ngày với ban đêm xem được bao nhiêu giờ.","en":"This trusts it at once. Add the day and the night. How many hours is that?"}},
            {"vi":"Sai bước 1, vì 6 giờ tối là 16 giờ","en":"Wrong at step 1, because 6 in the evening is 16:00","loi":{"vi":"12 giờ trưa rồi đếm tiếp: 1 giờ chiều là 13 giờ. Còn 6 giờ tối?","en":"Count on from noon: 1 pm is 13:00. What is 6 pm?"}},
            {"vi":"Sai bước 2, vì phải lấy 18 + 6","en":"Wrong at step 2, because it should be 18 + 6","loi":{"vi":"Từ 6 giờ tới 18 giờ thì đếm qua mấy giờ? Con vẽ một đoạn thẳng ra xem.","en":"How many hours are there from 6:00 to 18:00? Draw a line to see."}}],
          {"vi":"Ban ngày dài 18 − 6 = 12 giờ là đúng. Vì một ngày đêm có 24 giờ nên ban đêm dài 24 − 12 = 12 giờ, không phải 10 giờ; bước 3 sai.","en":"Daylight is 18 − 6 = 12 hours. Since a full cycle is 24 hours, night is 24 − 12 = 12 hours, not 10; step 3 is wrong."}),
        q("s3-dl-time-tt10", "s3-day-length", 1,
          {"vi":"Hai đồng hồ ghi giờ Mặt Trời mọc (sáng) và lặn (tối). Nếu Mặt Trời mọc muộn hơn 15 phút mà lặn như cũ, ban ngày đổi thế nào?","en":"The clocks show sunrise (morning) and sunset (evening). If the Sun rises 15 minutes later but sets at the same time, how does daytime change?"},
          {"vi":"Từ 13 giờ còn 12 giờ 45 phút","en":"From 13 hours to 12 hours 45 minutes"},
          [{"vi":"Từ 13 giờ lên 13 giờ 15 phút","en":"From 13 hours to 13 hours 15 minutes","loi":{"vi":"Trời sáng muộn hơn thì ban ngày dài ra hay ngắn lại?","en":"If it gets light later, is the day longer or shorter?"}},
            {"vi":"Vẫn là 13 giờ","en":"It stays at 13 hours","loi":{"vi":"Giờ lặn không đổi, còn giờ mọc thì sao?","en":"Sunset is the same. What about sunrise?"}},
            {"vi":"Từ 12 giờ còn 11 giờ 45 phút","en":"From 12 hours to 11 hours 45 minutes","loi":{"vi":"Con tính lại ban ngày lúc đầu: từ 5 giờ 30 tới 18 giờ 30.","en":"Work out the first daytime again: from 5:30 to 18:30."}}],
          {"vi":"Từ 5 giờ 30 tới 18 giờ 30 là 13 giờ. Mặt Trời mọc muộn hơn 15 phút nên ban ngày ngắn đi 15 phút, còn 12 giờ 45 phút.","en":"From 5:30 to 18:30 is 13 hours. A sunrise 15 minutes later makes the day 15 minutes shorter: 12 hours 45 minutes."},
          {"loai":"dong-ho","mat":[{"gio":5,"phut":30,"nhan":{"vi":"Mọc (sáng)","en":"Rise (AM)"}},{"gio":6,"phut":30,"nhan":{"vi":"Lặn (tối)","en":"Set (PM)"}}],"alt":{"vi":"Hai đồng hồ: Mặt Trời mọc 5 giờ 30 sáng, lặn 6 giờ 30 tối.","en":"Two clocks: Sunrise 5:30 AM, Sunset 6:30 PM."}}),
        q("s3-dl-season-tt9", "s3-day-length", 1,
          {"vi":"Kiên ghi về ban ngày ở miền Bắc Việt Nam như hình. Nhận xét nào đúng?","en":"Kien wrote about daytime in northern Vietnam, as shown. Which comment is right?"},
          {"vi":"Sai dòng 2, vì mùa đông trời tối sớm, ngày ngắn","en":"Wrong in row 2, because winter evenings are early and days are short"},
          [{"vi":"Đúng hết, không dòng nào sai","en":"All correct, no row is wrong","loi":{"vi":"Cách này đọc lướt. Con nhớ lại lúc tan học: mùa đông hay mùa hè trời tối sớm hơn?","en":"This reads too fast. After school, does it get dark sooner in winter or summer?"}},
            {"vi":"Sai dòng 1, vì mùa hè ngày ngắn","en":"Wrong in row 1, because summer days are short","loi":{"vi":"Nghỉ hè, 6 giờ chiều con còn chơi ngoài sân được không?","en":"In the summer holidays, can you still play outside at 6 pm?"}},
            {"vi":"Sai dòng 3, vì mùa đông một ngày đêm chỉ có 20 giờ","en":"Wrong in row 3, because in winter a day and night make 20 hours","loi":{"vi":"Mùa đông, kim giờ có quay nhanh hơn không?","en":"Does the hour hand go faster in winter?"}}],
          {"vi":"Ở miền Bắc, mùa hè ngày dài, mùa đông ngày ngắn. Ngày và đêm cộng lại luôn là 24 giờ. Dòng 2 sai.","en":"In the north, summer days are long and winter days are short. Day and night always add up to 24 hours. Row 2 is wrong."},
          {"loai":"bang","cot":[{"vi":"Mùa","en":"Season"},{"vi":"Ban ngày","en":"Daytime"}],"hang":[[{"vi":"Mùa hè","en":"Summer"},{"vi":"Dài","en":"Long"}],[{"vi":"Mùa đông","en":"Winter"},{"vi":"Dài","en":"Long"}],[{"vi":"Cả năm","en":"All year"},{"vi":"Ngày+đêm=24h","en":"Day+night=24h"}]],"alt":{"vi":"Bảng: Mùa hè – Dài; Mùa đông – Dài; Cả năm – Ngày+đêm=24h.","en":"Table: Summer – Long; Winter – Long; All year – Day+night=24h."}}),
        q("s3-dl-season-tt10", "s3-day-length", 3,
          {"vi":"Ở Hà Nội, tháng 6 ban ngày dài khoảng 13 giờ, ban đêm 11 giờ. Sang tháng 12, ban ngày còn khoảng 11 giờ. Ban đêm đổi thế nào?","en":"In Hanoi in June, daytime is about 13 hours and night is 11. In December, daytime is about 11 hours. How does the night change?"},
          {"vi":"Từ 11 giờ lên 13 giờ","en":"From 11 hours to 13"},
          [{"vi":"Từ 11 giờ xuống 9 giờ","en":"From 11 hours down to 9","loi":{"vi":"Con cộng thử 11 giờ ngày với 9 giờ đêm. Có đủ một ngày đêm không?","en":"Add 11 hours of day and 9 of night. Is that a whole day and night?"}},
            {"vi":"Vẫn là 11 giờ","en":"It stays at 11 hours","loi":{"vi":"Con cộng thử 11 giờ ngày với 11 giờ đêm xem được bao nhiêu.","en":"Add 11 hours of day and 11 of night. What do you get?"}},
            {"vi":"Từ 11 giờ lên 15 giờ","en":"From 11 hours to 15","loi":{"vi":"Con cộng thử 11 giờ ngày với 15 giờ đêm xem có quá 24 giờ không.","en":"Add 11 hours of day and 15 of night. Is it over 24?"}}],
          {"vi":"Tổng ban ngày và ban đêm luôn là 24 giờ. Khi ban ngày giảm còn 11 giờ, ban đêm tăng lên 24 − 11 = 13 giờ (dài thêm 2 giờ).","en":"Day and night always total 24 hours. When daylight drops to 11 hours, night grows to 24 − 11 = 13 hours (2 hours longer)."}),
        q("s3-ss-shadow-tt9", "s3-sun-shadow", 0,
          {"vi":"Châu ghi sổ quan sát bóng của cây cột gỗ ngoài sân vào 3 thời điểm cùng ngày nắng (giả sử) như hình. Con đồng ý với nhận xét nào?","en":"Chau logged a wooden post's shadow at 3 times on a sunny day (made-up data). Which comment do you agree with?"},
          {"vi":"Sai dòng 3, vì chiều bóng ngả về phía Đông","en":"Wrong in row 3, because afternoon shadows point east"},
          [{"vi":"Đúng hết, không dòng nào sai","en":"All correct, no row is wrong","loi":{"vi":"Cách này đọc lướt. Con vẽ Mặt Trời lúc 8 giờ sáng và lúc 4 giờ chiều rồi vẽ bóng.","en":"This reads too fast. Draw the Sun at 8 in the morning and at 4 in the afternoon, then the shadows."}},
            {"vi":"Sai dòng 1, vì 8 giờ sáng bóng ngả về phía Đông","en":"Wrong in row 1, because at 8 in the morning shadows point east","loi":{"vi":"Buổi sáng Mặt Trời ở phía nào? Bóng nằm cùng phía hay ngược phía?","en":"Where is the Sun in the morning? Is the shadow on the same side or opposite?"}},
            {"vi":"Sai dòng 2, vì giữa trưa bóng dài nhất","en":"Wrong in row 2, because shadows are longest at noon","loi":{"vi":"Con chiếu đèn pin từ trên đầu cây bút xuống. Bóng dài hay ngắn?","en":"Shine a torch from right above a pencil. Is the shadow long or short?"}}],
          {"vi":"Sáng Mặt Trời ở Đông nên bóng hướng Tây, trưa Mặt Trời cao nhất nên bóng rất ngắn. Chiều Mặt Trời ở Tây nên bóng phải ngả về Đông; dòng 3 sai.","en":"Morning shadows point West and noon shadows are shortest. By 4 PM the Sun is West, so shadows fall East; row 3 is wrong."},
          {"loai":"bang","cot":[{"vi":"Giờ","en":"Time"},{"vi":"Hướng bóng","en":"Shadow"}],"hang":[[{"vi":"8 giờ sáng","en":"8 AM"},{"vi":"Hướng Tây","en":"West"}],[{"vi":"12 giờ trưa","en":"12 noon"},{"vi":"Rất ngắn","en":"Very short"}],[{"vi":"16 giờ chiều","en":"4 PM"},{"vi":"Hướng Tây","en":"West"}]],"alt":{"vi":"Bảng 3 dòng: 8 giờ sáng bóng hướng Tây; 12 giờ trưa rất ngắn; 16 giờ chiều hướng Tây.","en":"3-row table: 8 AM shadow West; 12 noon very short; 4 PM shadow West."}}),
        q("s3-ss-shadow-tt10", "s3-sun-shadow", 2,
          {"vi":"Từ 8 giờ tới 11 giờ sáng một ngày nắng, bóng của cột cờ sẽ đổi thế nào?","en":"On a sunny day, how does the flagpole’s shadow change from 8 to 11 in the morning?"},
          {"vi":"Ngắn dần, vì Mặt Trời lên cao dần","en":"It gets shorter, because the Sun climbs higher"},
          [{"vi":"Dài dần, vì Mặt Trời lên cao dần","en":"It gets longer, because the Sun climbs higher","loi":{"vi":"Con giơ đèn pin cao dần bên cạnh cây bút chì. Bóng dài ra hay ngắn lại?","en":"Raise a torch higher beside a pencil. Does the shadow get longer or shorter?"}},
            {"vi":"Không đổi, vì cột cờ không cao thêm","en":"It stays the same, because the pole does not grow","loi":{"vi":"Cột cờ không đổi, nhưng nắng chiếu tới từ chỗ khác. Bóng có đổi không?","en":"The pole is the same, but the sunlight comes from a new place. Does the shadow change?"}},
            {"vi":"Ngắn dần, vì nắng yếu dần","en":"It gets shorter, because the sunlight gets weaker","loi":{"vi":"Càng gần trưa thì nắng yếu đi hay gắt hơn?","en":"Nearer to noon, is the sunshine weaker or stronger?"}}],
          {"vi":"Sáng sớm Mặt Trời ở thấp nên nắng chiếu xiên tạo bóng dài. Càng gần trưa Mặt Trời lên càng cao nên bóng cột cờ ngắn dần lại.","en":"Early morning sunlight hits low and slanted, making long shadows. As the Sun rises toward noon, the shadow grows steadily shorter."}),
        q("s3-ss-clock-tt9", "s3-sun-shadow", 2,
          {"vi":"9 giờ sáng, bóng cái cọc dài 95 cm (giả sử). An ghi: 1) Giữa trưa, bóng ngắn hơn 95 cm; 2) 3 giờ chiều, bóng dài hơn giữa trưa; 3) 4 giờ, bóng ngắn lại. Con kiểm tra lại, thấy thế nào?","en":"At 9 in the morning a stick’s shadow is 95 cm (made-up data). An writes: 1) At noon it is under 95 cm; 2) At 3 pm it is longer than at noon; 3) By 4 pm it is getting shorter. Check it again. What do you find?"},
          {"vi":"Sai ý 3, vì càng về chiều muộn bóng càng dài","en":"Wrong at point 3, because shadows keep growing late in the day"},
          [{"vi":"Đúng hết, không ý nào sai","en":"All correct, no point is wrong","loi":{"vi":"Cách này đọc lướt. Con vẽ Mặt Trời ở từng giờ rồi vẽ bóng cây cọc.","en":"This reads too fast. Draw the Sun at each time, then the stick’s shadow."}},
            {"vi":"Sai ý 1, vì giữa trưa bóng dài hơn 95 cm","en":"Wrong at point 1, because at noon the shadow is over 95 cm","loi":{"vi":"Lúc 9 giờ và lúc 12 giờ, khi nào Mặt Trời cao hơn?","en":"When is the Sun higher, at 9 or at noon?"}},
            {"vi":"Sai ý 2, vì 3 giờ chiều bóng ngắn như giữa trưa","en":"Wrong at point 2, because at 3 pm it is as short as at noon","loi":{"vi":"Sau giữa trưa, Mặt Trời đứng yên hay xuống dần?","en":"After noon, does the Sun stay put or go down?"}}],
          {"vi":"Giữa trưa bóng ngắn nhất. Sau đó Mặt Trời xuống thấp dần nên bóng dài dần: 4 giờ dài hơn 3 giờ. Ý 3 sai.","en":"Shadows are shortest at noon. Then the Sun sinks and they grow, so the one at 4 pm is longer than at 3 pm. Point 3 is wrong."}),
        q("s3-ss-clock-tt10", "s3-sun-shadow", 0,
          {"vi":"Lúc 2 giờ chiều như đồng hồ, bóng cây bàng dài 120 cm và ngả về phía Đông (giả sử). Tới 4 giờ chiều, bóng ấy thế nào?","en":"At 2 in the afternoon, as on the clock, a tree’s shadow is 120 cm and points east (made-up data). What is it like at 4?"},
          {"vi":"Dài hơn 120 cm, vẫn ngả về phía Đông","en":"Longer than 120 cm, still pointing east"},
          [{"vi":"Ngắn hơn 120 cm, vẫn ngả về phía Đông","en":"Shorter than 120 cm, still pointing east","loi":{"vi":"Từ 2 giờ tới 4 giờ chiều, Mặt Trời lên cao hay xuống thấp?","en":"From 2 to 4 in the afternoon, does the Sun go up or down?"}},
            {"vi":"Dài hơn 120 cm, ngả sang phía Tây","en":"Longer than 120 cm, now pointing west","loi":{"vi":"Buổi chiều Mặt Trời ở phía Tây. Bóng có ngả về phía Mặt Trời không?","en":"In the afternoon the Sun is in the west. Do shadows point towards the Sun?"}},
            {"vi":"Vẫn dài 120 cm, vì cùng là buổi chiều","en":"Still 120 cm, because it is still afternoon","loi":{"vi":"Trong 2 giờ ấy Mặt Trời có đứng yên không?","en":"Does the Sun stay still for those 2 hours?"}}],
          {"vi":"Từ 2 giờ chiều tới 4 giờ chiều, Mặt Trời hạ thấp dần về phía Tây làm tia nắng xiên hơn, nên bóng cây bàng dài ra hơn 120 cm.","en":"From 2 PM to 4 PM, the Sun sinks lower in the West, slanting sunlight more and stretching the shadow past 120 cm."},
          {"loai":"dong-ho","mat":[{"gio":2,"phut":0,"nhan":{"vi":"Buổi chiều","en":"Afternoon"}}],"alt":{"vi":"Đồng hồ chỉ 2 giờ buổi chiều.","en":"Clock showing 2:00 in the afternoon."}})
      ]
    },
    {
      id: "tnxh3-tl-phuong-huong-duong-di", title: {"vi":"TNXH 3 · Tìm chỗ nhầm, thử đổi: phương hướng và đường đi","en":"Science 3 · Spot the slip, try a change: directions and routes"}, goal: GOAL,
      levels: [
        lv("s3-dr-four", "Bốn phương chính và phương Mặt Trời mọc, lặn", "The four directions and where the Sun rises and sets"),
        lv("s3-dr-map", "Xác định phương trên sơ đồ và bằng la bàn", "Finding directions on a map and with a compass"),
        lv("s3-dr-apply", "Dùng Mặt Trời và sơ đồ để chỉ phương ngoài đời", "Using the Sun and maps to point directions outdoors"),
        lv("s3-sr-length", "Độ dài đường đến trường", "Length of the way to school"),
        lv("s3-sr-safe", "Chọn đường đi an toàn", "Choosing a safe route")
      ],
      questions: [
        q("s3-dr-four-tt9", "s3-directions", 3,
          {"vi":"Phong đứng quay mặt về hướng Bắc rồi lập bảng như hình. Nhận xét nào đúng?","en":"Phong faces north and makes the table shown. Which comment is right?"},
          {"vi":"Sai dòng 3, vì tay phải chỉ hướng Đông","en":"Wrong in row 3, because the right hand points east"},
          [{"vi":"Đúng hết, không dòng nào sai","en":"All correct, no row is wrong","loi":{"vi":"Cách này đọc lướt. Con đứng lên, coi bức tường trước mặt là Bắc rồi dang hai tay ra.","en":"This reads too fast. Stand up, call the wall in front north, and stretch out your arms."}},
            {"vi":"Sai dòng 2, vì sau lưng là hướng Đông","en":"Wrong in row 2, because east is behind","loi":{"vi":"Hướng nào đối diện với hướng Bắc? Con nhìn chữ trên la bàn.","en":"Which direction is opposite north? Look at a compass."}},
            {"vi":"Sai dòng 4, vì tay trái chỉ hướng Đông","en":"Wrong in row 4, because the left hand points east","loi":{"vi":"Trên bản đồ, Bắc ở trên thì Tây ở bên nào?","en":"On a map with north at the top, which side is west?"}}],
          {"vi":"Mặt quay về Bắc thì sau lưng là Nam, tay phải là Đông, tay trái là Tây. Dòng 3 ghi tay phải là Tây nên sai.","en":"Facing north, south is behind, east is on the right and west is on the left. Row 3 puts west on the right, so it is wrong."},
          {"loai":"bang","cot":[{"vi":"Phía","en":"Side"},{"vi":"Hướng","en":"Direction"}],"hang":[[{"vi":"Trước mặt","en":"In front"},{"vi":"Bắc","en":"North"}],[{"vi":"Sau lưng","en":"Behind"},{"vi":"Nam","en":"South"}],[{"vi":"Tay phải","en":"Right hand"},{"vi":"Tây","en":"West"}],[{"vi":"Tay trái","en":"Left hand"},{"vi":"Tây","en":"West"}]],"alt":{"vi":"Bảng: Trước mặt – Bắc; Sau lưng – Nam; Tay phải – Tây; Tay trái – Tây.","en":"Table: In front – North; Behind – South; Right hand – West; Left hand – West."}}),
        q("s3-dr-four-tt10", "s3-directions", 1,
          {"vi":"Lan quay mặt về hướng Đông, tay phải chỉ hướng Nam. Nếu Lan quay hẳn ra sau, mặt về hướng Tây, tay phải chỉ hướng nào?","en":"Lan faces east with the right hand pointing south. If Lan turns right round to face west, where does the right hand point?"},
          {"vi":"Hướng Bắc","en":"North"},
          [{"vi":"Hướng Nam","en":"South","loi":{"vi":"Con đứng lên, dang tay phải rồi quay hẳn ra sau. Tay còn chỉ bức tường cũ không?","en":"Stand up, hold out your right arm and turn right round. Is it still pointing at the same wall?"}},
            {"vi":"Hướng Đông","en":"East","loi":{"vi":"Mặt Lan quay về Tây thì Đông ở phía nào của Lan?","en":"If Lan faces west, where is east?"}},
            {"vi":"Hướng Tây","en":"West","loi":{"vi":"Hướng Tây đang ở trước mặt Lan. Tay phải dang ngang có chỉ ra trước không?","en":"West is in front of Lan. Does an arm held out to the side point forwards?"}}],
          {"vi":"Khi quay mặt về Đông, tay phải chỉ Nam. Khi xoay nửa vòng quay mặt về Tây, tay phải xoay sang phía đối diện là hướng Bắc.","en":"Facing East puts South on the right. Turning halfway around to face West swings the right hand to the opposite direction, North."}),
        q("s3-dr-map-tt9", "s3-directions", 1,
          {"vi":"Mai ghi 3 ý về la bàn: 1) Chữ N là hướng Bắc; 2) Phải đặt la bàn nằm phẳng; 3) Con xoay người thì kim vẫn chỉ hướng cũ. Bài làm này đúng hay sai ở đâu?","en":"Mai wrote 3 points about a compass: 1) N means north; 2) It must lie flat; 3) If you turn round, the needle still points the same way. Is this right, or where does it go wrong?"},
          {"vi":"Đúng hết, không ý nào sai","en":"All correct, no point is wrong"},
          [{"vi":"Sai ý 1, vì N là chữ đầu của Nam","en":"Wrong at point 1, because N is the first letter of Nam, south in Vietnamese","loi":{"vi":"Chữ trên la bàn viết theo tiếng Anh. “North” nghĩa là gì?","en":"The letters on a compass are English. What does “north” start with?"}},
            {"vi":"Sai ý 2, vì dựng đứng la bàn mới dễ đọc","en":"Wrong at point 2, because it is easier to read upright","loi":{"vi":"Con thử dựng đứng la bàn lên. Kim còn quay tự do không?","en":"Try holding a compass upright. Can the needle still turn freely?"}},
            {"vi":"Sai ý 3, vì con xoay người thì kim xoay theo","en":"Wrong at point 3, because the needle turns when you turn","loi":{"vi":"Con cầm la bàn rồi xoay chậm một vòng, mắt nhìn vào kim. Kim chỉ về đâu?","en":"Hold a compass and turn slowly, watching the needle. Where does it point?"}}],
          {"vi":"Cả 3 ý đều đúng. N là Bắc. La bàn nằm phẳng thì kim quay dễ. Con xoay người, kim vẫn chỉ hướng Bắc – Nam.","en":"All 3 points are right. N is north. The needle turns freely when the compass is flat. When you turn, it still points north and south."}),
        q("s3-dr-map-tt10", "s3-directions", 3,
          {"vi":"Trên sơ đồ có hướng Bắc ở phía trên, trường học ở bên phải công viên. Đi từ công viên tới trường là đi về hướng Đông. Đi ngược lại thì sao?","en":"On a plan with north at the top, the school is to the right of the park. Going from the park to the school is east. What about going back?"},
          {"vi":"Đi về hướng Tây","en":"You go west"},
          [{"vi":"Vẫn đi về hướng Đông","en":"You still go east","loi":{"vi":"Con chấm hai điểm rồi vẽ mũi tên từ trường về công viên. Mũi tên chỉ sang bên nào?","en":"Draw two dots and an arrow from the school to the park. Which side does it point to?"}},
            {"vi":"Đi về hướng Bắc","en":"You go north","loi":{"vi":"Hướng Bắc ở phía trên sơ đồ. Đường về có đi lên trên không?","en":"North is at the top of the plan. Does the way back go up?"}},
            {"vi":"Đi về hướng Nam","en":"You go south","loi":{"vi":"Hướng Nam ở phía dưới sơ đồ. Đường về có đi xuống dưới không?","en":"South is at the bottom of the plan. Does the way back go down?"}}],
          {"vi":"Công viên ở bên trái Trường học. Trên sơ đồ có phương Bắc ở trên, đi từ phải sang trái là đi về phương Tây, ngược lại với phương Đông.","en":"The Park lies to the left of the School. On a North-up map, moving right to left goes West, the opposite of East."}),
        q("s3-dr-apply-tt9", "s3-directions", 0,
          {"vi":"7 giờ sáng, Khoa quay mặt về phía Mặt Trời mọc rồi ghi: 1) Trước mặt là Đông; 2) Sau lưng là Tây; 3) Tay phải là Bắc. Con đồng ý với nhận xét nào?","en":"At 7 in the morning, Khoa faces the rising Sun and writes: 1) East is in front; 2) West is behind; 3) North is on the right. Which comment do you agree with?"},
          {"vi":"Sai ý 3, vì tay phải chỉ hướng Nam","en":"Wrong at point 3, because the right hand points south"},
          [{"vi":"Đúng hết, không ý nào sai","en":"All correct, no point is wrong","loi":{"vi":"Cách này đọc lướt. Con cầm bản đồ, quay cho hướng Đông ở trước mặt rồi nhìn hai bên.","en":"This reads too fast. Turn a map so that east is in front of you, then look at each side."}},
            {"vi":"Sai ý 1, vì buổi sáng Mặt Trời ở phía Tây","en":"Wrong at point 1, because the Sun is in the west in the morning","loi":{"vi":"Mặt Trời mọc ở phía nào và lặn ở phía nào?","en":"Where does the Sun rise, and where does it set?"}},
            {"vi":"Sai ý 2, vì sau lưng là hướng Nam","en":"Wrong at point 2, because south is behind","loi":{"vi":"Hướng nào đối diện với hướng Đông?","en":"Which direction is opposite east?"}}],
          {"vi":"Sáng sớm quay mặt về Mặt Trời mọc (Đông) thì sau lưng là Tây, tay trái là Bắc và tay phải là Nam. Ý 3 ghi tay phải là Bắc nên sai.","en":"Facing the morning rising Sun (East) puts West behind you, North on your left, and South on your right. Point 3 is wrong."}),
        q("s3-dr-apply-tt10", "s3-directions", 2,
          {"vi":"8 giờ sáng trời nắng, bóng của con ngả về phía Tây. Tới 4 giờ chiều, bóng ngả về phía nào?","en":"At 8 on a sunny morning your shadow points west. Which way does it point at 4 in the afternoon?"},
          {"vi":"Phía Đông","en":"East"},
          [{"vi":"Vẫn là phía Tây","en":"Still west","loi":{"vi":"Buổi chiều Mặt Trời ở phía nào? Bóng nằm cùng phía hay ngược phía với Mặt Trời?","en":"Where is the Sun in the afternoon? Is your shadow on the same side or the opposite side?"}},
            {"vi":"Không ngả về phía nào, vì bóng rất ngắn","en":"Neither way, because it is very short","loi":{"vi":"Bóng rất ngắn là lúc Mặt Trời lên cao nhất. Lúc 4 giờ chiều có phải thế không?","en":"Shadows are very short when the Sun is highest. Is that at 4 in the afternoon?"}},
            {"vi":"Phía nào cũng được, tuỳ con đứng","en":"Any way, depending on how you stand","loi":{"vi":"Con xoay người tại chỗ. Bóng trên sân có đổi hướng theo không?","en":"Turn round on the spot. Does the direction of your shadow change?"}}],
          {"vi":"Buổi sáng Mặt Trời ở phía Đông nên bóng đổ về Tây. Tới 4 giờ chiều Mặt Trời sang phía Tây nên bóng đổi ngược lại, ngả dài về phía Đông.","en":"Morning Sun in the East casts shadows West. At 4 PM the Sun is in the West, so shadows swing opposite and stretch East."}),
        q("s3-sr-length-tt9", "s3-school-route", 2,
          {"vi":"Khang so hai đường: 1) Đường A dài 450 + 380 = 830 m; 2) Đường B dài 1 km = 100 m; 3) Chọn đường B vì ngắn hơn. Nhận xét nào đúng?","en":"Khang compares two routes: 1) Route A is 450 + 380 = 830 m; 2) Route B is 1 km = 100 m; 3) Choose B, because it is shorter. Which comment is right?"},
          {"vi":"Sai bước 2, vì 1 km = 1 000 m","en":"Wrong at step 2, because 1 km = 1 000 m"},
          [{"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Cách này tin luôn kết quả. Con nghĩ xem đi bộ 1 km lâu hay mau.","en":"This trusts the answer. Does walking 1 km take a long time or a short time?"}},
            {"vi":"Sai bước 1, vì 450 + 380 = 730","en":"Wrong at step 1, because 450 + 380 = 730","loi":{"vi":"Con cộng hàng chục trước: 50 + 80 được bao nhiêu?","en":"Add the tens first: what is 50 + 80?"}},
            {"vi":"Sai bước 3, vì 100 m dài hơn 830 m","en":"Wrong at step 3, because 100 m is longer than 830 m","loi":{"vi":"Con so 100 với 830. Nếu hai số ấy đúng thì chọn B có hợp lí không?","en":"Compare 100 and 830. If both numbers were right, would B make sense?"}}],
          {"vi":"Đường A dài 450 + 380 = 830 m. Đường B dài 1 km = 1 000 m chứ không phải 100 m, nên Đường A ngắn hơn. Bước 2 sai.","en":"Route A is 450 + 380 = 830 m. Route B is 1 km = 1 000 m, not 100 m, making Route A shorter. Step 2 is wrong."},
          {"loai":"duong","duong":[{"ten":{"vi":"Đường A","en":"Route A"},"chang":[{"vi":"450 m","en":"450 m"},{"vi":"380 m","en":"380 m"}]},{"ten":{"vi":"Đường B","en":"Route B"},"chang":[{"vi":"1 km","en":"1 km"}]}],"alt":{"vi":"Hai đường: Đường A gồm hai chặng 450 m và 380 m; Đường B một chặng 1 km.","en":"Two routes: Route A has 450 m and 380 m; Route B has 1 km."}}),
        q("s3-sr-length-tt10", "s3-school-route", 0,
          {"vi":"Đường tới trường gồm 3 chặng như hình. Nếu chặng 2 phải đi vòng thêm 150 m, cả quãng đường đổi thế nào?","en":"The way to school has 3 parts, as shown. If a detour adds 150 m to part 2, how does the whole trip change?"},
          {"vi":"Từ 750 m lên 900 m","en":"From 750 m to 900 m"},
          [{"vi":"Từ 750 m xuống 600 m","en":"From 750 m down to 600 m","loi":{"vi":"Đi vòng thêm thì đường dài ra hay ngắn lại?","en":"Does a detour make the trip longer or shorter?"}},
            {"vi":"Từ 310 m lên 460 m","en":"From 310 m to 460 m","loi":{"vi":"Số này mới là chặng 2. Cả quãng đường có mấy chặng?","en":"This is only part 2. How many parts are there?"}},
            {"vi":"Từ 750 m lên 1 050 m","en":"From 750 m to 1 050 m","loi":{"vi":"Số này thêm tới 300 m. Con xem lại đi vòng thêm bao nhiêu.","en":"This adds 300 m. How long is the detour?"}}],
          {"vi":"Ban đầu quãng đường dài 240 + 310 + 200 = 750 m. Đi vòng thêm 150 m làm tổng tăng lên 750 + 150 = 900 m.","en":"Originally the route is 240 + 310 + 200 = 750 m. Adding a 150 m detour brings it to 750 + 150 = 900 m."},
          {"loai":"duong","duong":[{"ten":{"vi":"Đường tới trường","en":"School route"},"chang":[{"vi":"240 m","en":"240 m"},{"vi":"310 m","en":"310 m"},{"vi":"200 m","en":"200 m"}]}],"alt":{"vi":"Đường tới trường gồm 3 chặng: 240 m, 310 m và 200 m.","en":"School route with 3 legs: 240 m, 310 m, and 200 m."}}),
        q("s3-sr-safe-tt9", "s3-school-route", 3,
          {"vi":"Vy ghi những điều nên chọn ở đường đi bộ tới trường như hình. Bài làm này đúng hay sai ở đâu?","en":"Vy listed what to choose in a walking route to school, as shown. Is this right, or where does it go wrong?"},
          {"vi":"Sai dòng 3, vì chỗ vắng khó gọi người giúp","en":"Wrong in row 3, because it is hard to get help on an empty road"},
          [{"vi":"Đúng hết, không dòng nào sai","en":"All correct, no row is wrong","loi":{"vi":"Cách này đọc lướt. Với từng dòng, con nghĩ xem đi ở đó có thể gặp nguy hiểm gì.","en":"This reads too fast. For each row, think about what could go wrong there."}},
            {"vi":"Sai dòng 1, vì vỉa hè chỉ để đỗ xe","en":"Wrong in row 1, because pavements are only for parking","loi":{"vi":"Không có vỉa hè thì người đi bộ phải đi ở đâu?","en":"Without a pavement, where would people have to walk?"}},
            {"vi":"Sai dòng 2, vì chờ đèn làm đi học muộn","en":"Wrong in row 2, because waiting at lights makes you late","loi":{"vi":"Chờ đèn mất thêm một chút thời gian. Đổi lại, con được gì?","en":"Waiting takes a little time. What do you get in return?"}}],
          {"vi":"Vỉa hè rộng và đèn giao thông giúp đi bộ an toàn. Đường tắt vắng thì khó gọi người giúp khi cần, nên dòng 3 sai.","en":"Wide pavements and traffic lights keep walkers safe. On an empty shortcut it is hard to get help, so row 3 is wrong."},
          {"loai":"bang","cot":[{"vi":"Con đường","en":"Route"},{"vi":"Nên chọn","en":"Choose it"}],"hang":[[{"vi":"Vỉa hè rộng","en":"Wide pavement"},{"vi":"Có","en":"Yes"}],[{"vi":"Đèn giao thông","en":"Traffic light"},{"vi":"Có","en":"Yes"}],[{"vi":"Đường tắt vắng","en":"Quiet shortcut"},{"vi":"Có","en":"Yes"}]],"alt":{"vi":"Bảng: Vỉa hè rộng – Có; Đèn giao thông – Có; Đường tắt vắng – Có.","en":"Table: Wide pavement – Yes; Traffic light – Yes; Quiet shortcut – Yes."}}),
        q("s3-sr-safe-tt10", "s3-school-route", 1,
          {"vi":"Lối 1 có vỉa hè nên con đang đi lối 1. Lối 2 chưa có vỉa hè. Nếu lối 2 cũng có vỉa hè và vạch sang đường, con nên chọn thế nào?","en":"Path 1 has a pavement, so you use it. Path 2 has none. If path 2 also gets a pavement and a crossing, which should you choose?"},
          {"vi":"Lối 2, vì cũng an toàn và ngắn hơn 120 m","en":"Path 2: just as safe and 120 m shorter"},
          [{"vi":"Lối 1, vì ngắn hơn 120 m","en":"Path 1: it is 120 m shorter","loi":{"vi":"Con cộng các chặng của từng lối trên hình rồi so lại.","en":"Add up the parts of each path in the picture and compare again."}},
            {"vi":"Lối 2, vì ngắn hơn 220 m","en":"Path 2: it is 220 m shorter","loi":{"vi":"Con tính lại độ dài từng lối rồi trừ cẩn thận.","en":"Work out each length again and subtract carefully."}},
            {"vi":"Lối nào cũng được, vì dài bằng nhau","en":"Either one: they are the same length","loi":{"vi":"Hai lối có dài bằng nhau không? Con cộng từng lối xem.","en":"Are they the same length? Add up each path."}}],
          {"vi":"Trước đây Lối 1 an toàn hơn. Khi Lối 2 có thêm vỉa hè và vạch kẻ đường, cả hai đều an toàn nên chọn Lối 2 ngắn hơn 620 − 500 = 120 m.","en":"Once Path 2 gains a pavement and zebra crossing, both routes are safe, so Path 2 becomes best as it is 620 − 500 = 120 m shorter."},
          {"loai":"duong","duong":[{"ten":{"vi":"Lối 1","en":"Path 1"},"chang":[{"vi":"320 m","en":"320 m"},{"vi":"300 m","en":"300 m"}]},{"ten":{"vi":"Lối 2","en":"Path 2"},"chang":[{"vi":"280 m","en":"280 m"},{"vi":"220 m","en":"220 m"}]}],"alt":{"vi":"Hai đường: Lối 1 gồm 320 m và 300 m; Lối 2 gồm 280 m và 220 m.","en":"Two routes: Path 1 has 320 m and 300 m; Path 2 has 280 m and 220 m."}})
      ]
    },
    {
      id: "tnxh3-tl-chat-tinh-dien", title: {"vi":"TNXH 3 · Tìm chỗ nhầm, thử đổi: thể của chất và tĩnh điện","en":"Science 3 · Spot the slip, try a change: states of matter and static"}, goal: GOAL,
      levels: [
        lv("s3-st-three", "Đặc điểm ba thể rắn, lỏng, khí của vật chất", "Properties of solids, liquids and gases"),
        lv("s3-st-change", "Nóng chảy, bay hơi và ngưng tụ của nước", "Melting, evaporation and condensation of water"),
        lv("s3-st-apply", "Giải thích gương mờ, vũng nước khô và thoát hơi nước ở lá", "Explaining foggy mirrors, drying puddles and leaf vapour"),
        lv("s3-sc-rub", "Nhiễm điện do cọ xát và lực hút vật nhẹ", "Static electricity from rubbing and attracting light bits"),
        lv("s3-sc-storm", "Sấm sét và quy tắc an toàn khi có dông", "Thunder, lightning and storm safety rules"),
        lv("s3-sc-apply", "Giải thích bụi bám quạt, tất dính và tia lửa nhỏ", "Explaining dusty fans, clinging socks and tiny sparks")
      ],
      questions: [
        q("s3-st-three-tt9", "s3-states", 1,
          {"vi":"Hoa lập bảng đặc điểm của ba thể vật chất như hình. Nhận xét nào đúng?","en":"Hoa made a table of the three states of matter as shown. Which comment is right?"},
          {"vi":"Đúng hết, không dòng nào sai","en":"All correct, no row is wrong"},
          [{"vi":"Sai dòng 1, vì cát đổ vào cốc cũng theo hình cốc","en":"Wrong in row 1, because sand in a cup takes the cup’s shape","loi":{"vi":"Con nhìn riêng một hạt cát. Hạt ấy có đổi hình khi nằm trong cốc không?","en":"Look at a single grain of sand. Does it change shape in the cup?"}},
            {"vi":"Sai dòng 2, vì nước luôn giữ hình cái cốc","en":"Wrong in row 2, because water always keeps the shape of a cup","loi":{"vi":"Con rót cốc nước ấy ra đĩa. Nước còn hình cái cốc không?","en":"Pour that water onto a plate. Is it still cup-shaped?"}},
            {"vi":"Sai dòng 3, vì khí trong bóng bay chỉ ở một góc","en":"Wrong in row 3, because air in a balloon stays in one corner","loi":{"vi":"Con thổi bóng bay. Quả bóng căng một góc hay căng đều?","en":"Blow up a balloon. Does it swell in one corner or all over?"}}],
          {"vi":"Cả 3 dòng đều chính xác: vật rắn có hình dạng xác định, vật lỏng có hình dạng của vật chứa nó, còn vật khí không có hình cố định và lan toả khắp không gian.","en":"All 3 rows are right: solids keep a fixed shape, liquids take their container's shape, and gases spread out to fill space."},
          {"loai":"bang","cot":[{"vi":"Thể","en":"State"},{"vi":"Hình dạng","en":"Shape"}],"hang":[[{"vi":"Thể rắn","en":"Solid"},{"vi":"Xác định","en":"Fixed shape"}],[{"vi":"Thể lỏng","en":"Liquid"},{"vi":"Theo vật chứa","en":"Fits cup"}],[{"vi":"Thể khí","en":"Gas"},{"vi":"Lan toả khắp","en":"Spreads out"}]],"alt":{"vi":"Bảng 3 dòng: Thể rắn hình dạng xác định; Thể lỏng theo vật chứa; Thể khí lan toả khắp.","en":"3-row table: Solid fixed shape; Liquid takes container; Gas spreads out."}}),
        q("s3-st-three-tt10", "s3-states", 3,
          {"vi":"Con rót hết nước từ ca sang chai cổ nhỏ, không đổ giọt nào. Điều gì đổi, điều gì không?","en":"You pour all the water from a jug into a narrow bottle without spilling a drop. What changes and what does not?"},
          {"vi":"Hình dạng đổi, lượng nước như cũ","en":"The shape changes, the amount does not"},
          [{"vi":"Hình dạng đổi, lượng nước nhiều lên","en":"The shape changes and there is more water","loi":{"vi":"Nước trong chai dâng cao hơn vì chai hẹp. Rót lại vào ca thì mực nước ở đâu?","en":"The water stands higher because the bottle is narrow. Where is the level if you pour it back?"}},
            {"vi":"Hình dạng như cũ, lượng nước ít đi","en":"The shape stays the same and there is less water","loi":{"vi":"Con vừa rót mà không đổ giọt nào. Phần nước bị ít đi đã đi đâu?","en":"You did not spill a drop. Where could any water have gone?"}},
            {"vi":"Hình dạng và lượng nước đều như cũ","en":"The shape and the amount both stay the same","loi":{"vi":"Con vẽ phần nước trong ca, rồi vẽ phần nước trong chai. Hai hình có giống nhau không?","en":"Draw the water in the jug, then in the bottle. Do the drawings look the same?"}}],
          {"vi":"Nước ở thể lỏng nên khi rót sang chai, hình dạng nước đổi theo lòng chai, nhưng vì không làm đổ hay thêm nước nên lượng nước vẫn như cũ.","en":"Liquid water takes the bottle's shape when poured, yet since none was spilled or added, the amount of water stays the same."}),
        q("s3-st-change-tt9", "s3-states", 0,
          {"vi":"Đức vẽ chuyện gì xảy ra với nước trong nồi đang đun, đậy vung mát. Bài làm này đúng hay sai ở đâu?","en":"Duc drew what happens to water heated in a pot with a cool lid. Is this right, or where does it go wrong?"},
          {"vi":"Sai bước 3, vì hơi nước gặp vung mát thành giọt nước","en":"Wrong at step 3, because vapour turns to water drops on the cool lid"},
          [{"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Cách này tin luôn sơ đồ. Khi mở vung nồi canh đang sôi, con thấy gì ở mặt trong?","en":"This trusts the diagram. What do you see inside the lid of a boiling pot?"}},
            {"vi":"Sai bước 1, vì đun nóng làm nước đông lại","en":"Wrong at step 1, because heating makes water freeze","loi":{"vi":"Muốn làm nước đá, con cho nước vào đâu?","en":"Where do you put water to make ice?"}},
            {"vi":"Sai bước 2, vì hơi nước không còn là nước nữa","en":"Wrong at step 2, because vapour is no longer water","loi":{"vi":"Hơi bay lên từ nồi, gặp lạnh lại thành thứ gì?","en":"What does the vapour from a pot turn back into when it cools?"}}],
          {"vi":"Nước lỏng đun nóng bay hơi thành hơi nước. Khi hơi nước gặp mặt vung lạnh hơn, nó ngưng tụ thành giọt nước lỏng chứ không thành cục đá, nên bước 3 sai.","en":"Heated water evaporates into vapour. Meeting a cooler lid makes it condense into liquid water drops rather than solid ice, so step 3 is wrong."},
          {"loai":"day","o":[{"vi":"Nước lỏng đun nóng","en":"Liquid water heated"},{"vi":"Bay hơi thành hơi nước","en":"Evaporates to vapour"},{"vi":"Gặp vung lạnh thành đá","en":"Hits cool lid, turns ice"}],"alt":{"vi":"Dãy 3 ô: Nước lỏng đun nóng, Bay hơi thành hơi nước, Gặp vung lạnh thành đá.","en":"3-step strip: Liquid water heated, Evaporates to vapour, Hits cool lid turns ice."}}),
        q("s3-st-change-tt10", "s3-states", 2,
          {"vi":"Khay nước đá để ngoài phòng ấm nên tan hết thành nước. Nếu cất khay vào ngăn đá vài giờ, nước trong khay sẽ thế nào?","en":"A tray of ice melts in a warm room. If the tray goes back in the freezer for a few hours, what happens to the water?"},
          {"vi":"Đông lại thành nước đá","en":"It freezes back into ice"},
          [{"vi":"Vẫn lỏng, vì đá tan rồi không đông lại được","en":"It stays liquid, because melted ice cannot refreeze","loi":{"vi":"Viên đá đầu tiên được làm từ thứ gì?","en":"What was the ice made from in the first place?"}},
            {"vi":"Vẫn lỏng, chỉ lạnh hơn","en":"It stays liquid, just colder","loi":{"vi":"Cất vào ngăn đá vài giờ chứ không phải ngăn mát. Ở ngăn đá, nước thành gì?","en":"It is in the freezer for hours, not the fridge. What does water become there?"}},
            {"vi":"Bay hơi hết, khay khô","en":"It all evaporates and the tray is dry","loi":{"vi":"Nước bay hơi nhanh ở chỗ nóng hay chỗ lạnh?","en":"Does water evaporate faster where it is hot or cold?"}}],
          {"vi":"Nước chuyển từ thể rắn sang lỏng khi ấm và đông đặc trở lại thành nước đá thể rắn khi gặp lạnh sâu trong ngăn đá.","en":"Water melts from solid to liquid when warmed and freezes back into solid ice in the cold freezer."}),
        q("s3-st-apply-tt9", "s3-states", 2,
          {"vi":"Chi giải thích vì sao vũng nước trên sân khô: 1) Nắng làm nước ấm lên; 2) Nước bay hơi; 3) Nước biến mất, không còn ở đâu nữa. Con đồng ý với nhận xét nào?","en":"Chi explains why a puddle dries: 1) The Sun warms the water; 2) The water evaporates; 3) The water is gone and is nowhere now. Which comment do you agree with?"},
          {"vi":"Sai ý 3, vì nước thành hơi, vẫn ở trong không khí","en":"Wrong at point 3, because the water is vapour and is still in the air"},
          [{"vi":"Đúng hết, không ý nào sai","en":"All correct, no point is wrong","loi":{"vi":"Cách này đọc lướt. Nếu nước mất hẳn thì mưa lấy nước ở đâu?","en":"This reads too fast. If water were gone for good, where would rain come from?"}},
            {"vi":"Sai ý 1, vì nắng không làm nước ấm lên","en":"Wrong at point 1, because the Sun does not warm water","loi":{"vi":"Chậu nước để ngoài sân lúc trưa nắng, con thử tay vào thấy thế nào?","en":"How does a bowl of water left in the midday sun feel?"}},
            {"vi":"Sai ý 2, vì nước phải sôi mới bay hơi","en":"Wrong at point 2, because water must boil to evaporate","loi":{"vi":"Quần áo ướt phơi ngoài dây khô được. Có ai đun sôi chúng không?","en":"Wet clothes dry on the line. Does anyone boil them?"}}],
          {"vi":"Nắng làm nước ấm lên và bay hơi. Hơi nước lẫn vào không khí, mắt không thấy nhưng vẫn còn, nên ý 3 sai.","en":"The Sun warms the water and it evaporates. The vapour mixes with the air, unseen but still there, so point 3 is wrong."}),
        q("s3-st-apply-tt10", "s3-states", 0,
          {"vi":"Tắm xong, gương phòng tắm bị mờ vì các giọt nước rất nhỏ bám vào. Nếu mở cửa cho gió khô lùa vào thì sao?","en":"After a bath, the mirror is foggy with tiny water drops. What if you open the window and let dry air blow in?"},
          {"vi":"Gương trong dần, vì các giọt nước bay hơi","en":"It slowly clears, because the drops evaporate"},
          [{"vi":"Gương trong dần, vì kính hút hết nước","en":"It slowly clears, because the glass soaks up the water","loi":{"vi":"Cốc thuỷ tinh đựng nước cả ngày có bị nước ngấm vào không?","en":"If a glass holds water all day, does the water soak in?"}},
            {"vi":"Gương mờ hơn, vì gió mang thêm nước tới","en":"It gets foggier, because the wind brings more water","loi":{"vi":"Gió ở đây khô. Quần áo ướt gặp gió khô thì sao?","en":"This air is dry. What happens to wet clothes in dry wind?"}},
            {"vi":"Gương vẫn mờ tới khi có người lau","en":"It stays foggy until someone wipes it","loi":{"vi":"Sàn nhà ướt không ai lau, một lúc sau thế nào?","en":"What happens to a wet floor that nobody wipes?"}}],
          {"vi":"Không khí khô thoáng có gió giúp các giọt nước nhỏ ngưng tụ trên mặt gương bay hơi nhanh vào không khí, làm gương trong lại.","en":"Dry, moving air helps the tiny condensed water droplets evaporate back into the air, so the mirror clears up."}),
        q("s3-sc-rub-tt9", "s3-static", 3,
          {"vi":"Bình ghi 3 bước làm thí nghiệm thước nhựa hút giấy vụn như hình. Con kiểm tra lại, thấy thế nào?","en":"Binh wrote 3 steps for a plastic ruler attracting paper bits as shown. Check it again. What do you find?"},
          {"vi":"Sai bước 2, vì thước ướt thì mất tĩnh điện","en":"Wrong at step 2, because a wet ruler loses its static"},
          [{"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Cách này đọc lướt. Con làm thử hai lần: một lần thước khô, một lần thước ướt.","en":"This reads too fast. Try it twice: once with a dry ruler, once with a wet one."}},
            {"vi":"Sai bước 1, vì thước không cọ cũng hút được giấy","en":"Wrong at step 1, because a ruler picks up paper without rubbing","loi":{"vi":"Con đưa thước chưa cọ lại gần giấy vụn. Giấy có nhúc nhích không?","en":"Hold an unrubbed ruler near paper bits. Do they move?"}},
            {"vi":"Sai bước 3, vì lại gần thì giấy bị đẩy ra xa","en":"Wrong at step 3, because up close the paper is pushed away","loi":{"vi":"Con cọ thước khô rồi đưa lại gần dần. Giấy bay về phía thước hay ra xa?","en":"Rub a dry ruler and bring it closer. Does the paper move towards it or away?"}}],
          {"vi":"Cọ thước nhựa vào vải len khô tạo ra tĩnh điện. Nếu nhúng vào nước ở bước 2, tĩnh điện mất đi nên thước không hút giấy vụn nữa.","en":"Rubbing plastic on dry wool creates static charge. Dipping it in water in step 2 removes that charge so it stops attracting paper."},
          {"loai":"day","o":[{"vi":"Cọ thước nhựa vào vải len khô","en":"Rub plastic ruler on dry wool"},{"vi":"Nhúng đầu thước vào chậu nước","en":"Dip ruler tip in water bowl"},{"vi":"Đưa thước lại gần giấy vụn khô","en":"Hold ruler near dry paper bits"}],"alt":{"vi":"Dãy 3 ô: Cọ thước nhựa vào vải len khô, Nhúng đầu thước vào chậu nước, Đưa thước lại gần giấy vụn khô.","en":"3-step strip: Rub plastic ruler on dry wool, Dip ruler tip in water bowl, Hold ruler near dry paper bits."}}),
        q("s3-sc-rub-tt10", "s3-static", 1,
          {"vi":"Quả bóng bay cọ vào khăn len khô thì hút được giấy vụn. Nếu thay giấy vụn bằng những viên sỏi thì sao?","en":"A balloon rubbed on dry wool picks up bits of paper. What if the paper is replaced with pebbles?"},
          {"vi":"Bóng không nhấc được sỏi, vì sỏi nặng","en":"It cannot lift the pebbles, because they are heavy"},
          [{"vi":"Bóng nhấc sỏi mạnh hơn, vì sỏi to hơn","en":"It lifts them more strongly, because they are bigger","loi":{"vi":"Con cầm một viên sỏi và một mẩu giấy. Nhấc cái nào tốn sức hơn?","en":"Hold a pebble and a bit of paper. Which takes more effort to lift?"}},
            {"vi":"Bóng nhấc sỏi dễ như giấy","en":"It lifts pebbles as easily as paper","loi":{"vi":"Giấy vụn bay lên được vì nó thế nào? Sỏi có giống thế không?","en":"What is it about paper bits that lets them fly up? Are pebbles like that?"}},
            {"vi":"Bóng nhấc được sỏi, chỉ chậm hơn","en":"It lifts pebbles, only more slowly","loi":{"vi":"Con thử đưa bóng lại gần sỏi rồi chờ thật lâu. Sỏi có rời mặt bàn không?","en":"Hold the balloon near a pebble and wait. Does it leave the table?"}}],
          {"vi":"Lực hút do tĩnh điện khá nhỏ nên chỉ hút được vật rất nhẹ như mẩu giấy vụn, sợi tóc; khi đổi sang viên sỏi nặng, bóng bay không nhấc lên được.","en":"Static attraction is quite small and only lifts very light items like paper scraps or hair; heavy pebbles are too heavy to be lifted."}),
        q("s3-sc-storm-tt9", "s3-static", 1,
          {"vi":"Trang ghi 3 bước xử lí an toàn khi đang đi ngoài đường thì nghe tiếng sấm rền. Nhận xét nào đúng?","en":"Trang wrote 3 safety steps when hearing thunder outdoors. Which comment is right?"},
          {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong"},
          [{"vi":"Sai bước 1, vì trú dưới cây cao gần hơn","en":"Wrong at step 1, because a tall tree is a nearer shelter","loi":{"vi":"Sét hay đánh vào chỗ thấp hay chỗ cao?","en":"Does lightning tend to strike low things or high things?"}},
            {"vi":"Sai bước 2, vì đứng sát cửa sổ xem sấm chớp cũng được","en":"Wrong at step 2, because watching lightning right by the window is fine","loi":{"vi":"Cửa sổ có thể vỡ và có khung kim loại. Đứng xa hay đứng sát thì an toàn hơn?","en":"Windows can break and may have metal frames. Is it safer near or far?"}},
            {"vi":"Sai bước 3, vì mưa vừa ngớt là ra ngoài được","en":"Wrong at step 3, because you can go out as soon as the rain eases","loi":{"vi":"Mưa ngớt mà vẫn nghe tiếng sấm thì dông đã đi xa chưa?","en":"If the rain eases but you still hear thunder, has the storm gone?"}}],
          {"vi":"Cả 3 bước của Trang đều đúng quy tắc phòng tránh sét: vào nhà kín ngay, tránh xa cửa sổ và nước, chờ dông tan hẳn mới ra ngoài.","en":"All 3 of Trang's steps follow lightning safety rules: go indoors, stay away from windows and water, and wait until the storm ends."},
          {"loai":"day","o":[{"vi":"Vào ngay trong nhà kín","en":"Go inside a closed building"},{"vi":"Tránh xa cửa sổ và nước","en":"Stay off windows and water"},{"vi":"Chờ hết dông mới ra ngoài","en":"Wait until storm passes"}],"alt":{"vi":"Dãy 3 ô: Vào ngay trong nhà kín, Tránh xa cửa sổ và nước, Chờ hết dông mới ra ngoài.","en":"3-step strip: Go inside a closed building, Stay off windows and water, Wait until storm passes."}}),
        q("s3-sc-storm-tt10", "s3-static", 3,
          {"vi":"Ngồi trong nhà, con thấy chớp rồi đếm được 9 giây mới nghe sấm (cứ 3 giây là 1 km). Lát sau chỉ đếm được 3 giây. Cơn dông thế nào?","en":"Indoors, you see lightning and count 9 seconds until the thunder (3 seconds for each km). Later you count only 3. What is the storm doing?"},
          {"vi":"Lại gần hơn: từ 3 km còn 1 km","en":"Coming closer: from 3 km to 1 km"},
          [{"vi":"Ra xa hơn: từ 1 km thành 3 km","en":"Moving away: from 1 km to 3 km","loi":{"vi":"Lần đầu đếm được mấy giây? Con chia số giây của từng lần cho 3.","en":"How many seconds was the first count? Divide each count by 3."}},
            {"vi":"Đứng yên: vẫn cách 3 km","en":"Staying put: still 3 km away","loi":{"vi":"Nếu dông đứng yên thì số giây đếm được có đổi không?","en":"If the storm stayed put, would the count change?"}},
            {"vi":"Lại gần hơn: từ 9 km còn 3 km","en":"Coming closer: from 9 km to 3 km","loi":{"vi":"9 và 3 là số giây. Con đổi ra ki-lô-mét trước đã.","en":"9 and 3 are seconds. Change them into kilometres first."}}],
          {"vi":"Lúc đầu 9 : 3 = 3 km. Sau đó 3 : 3 = 1 km. Thời gian đếm giảm cho thấy cơn dông đang tiến lại gần hơn, cần tiếp tục ở trong nhà.","en":"At first 9 ÷ 3 = 3 km. Later 3 ÷ 3 = 1 km. Fewer seconds show the storm is moving closer, so stay safely indoors."}),
        q("s3-sc-apply-tt9", "s3-static", 0,
          {"vi":"Quân giải thích vì sao cánh quạt bám bụi: 1) Cánh quay cọ vào không khí; 2) Cánh bị nhiễm tĩnh điện nhẹ; 3) Bụi dính vì cánh quạt ướt. Bài làm này đúng hay sai ở đâu?","en":"Quan explains why fan blades gather dust: 1) The blades rub against air; 2) They pick up a little static; 3) Dust sticks because the blades are wet. Is this right, or where does it go wrong?"},
          {"vi":"Sai ý 3, vì bụi bám là do tĩnh điện hút","en":"Wrong at point 3, because static pulls the dust in"},
          [{"vi":"Đúng hết, không ý nào sai","en":"All correct, no point is wrong","loi":{"vi":"Cách này đọc lướt. Con sờ thử cánh một chiếc quạt đã rút điện xem thấy gì.","en":"This reads too fast. Touch the blade of an unplugged fan. What do you feel?"}},
            {"vi":"Sai ý 1, vì không khí không cọ vào cánh quạt được","en":"Wrong at point 1, because air cannot rub against the blades","loi":{"vi":"Con vẫy mạnh bàn tay. Da tay có thấy gì lướt qua không?","en":"Wave your hand fast. Do you feel something brush past?"}},
            {"vi":"Sai ý 2, vì chỉ quần áo len mới có tĩnh điện","en":"Wrong at point 2, because only wool clothes get static","loi":{"vi":"Thước nhựa cọ xong hút được giấy. Thước có phải bằng len không?","en":"A rubbed plastic ruler picks up paper. Is the ruler made of wool?"}}],
          {"vi":"Cánh quạt quay, cọ vào không khí nên nhiễm tĩnh điện và hút bụi nhẹ. Cánh quạt khô chứ không ướt, nên ý 3 sai.","en":"Spinning blades rub against the air, pick up static and pull in light dust. They are dry, not wet, so point 3 is wrong."}),
        q("s3-sc-apply-tt10", "s3-static", 2,
          {"vi":"Trời khô, chải bằng lược nhựa làm tóc con dựng lên. Nếu làm lược hơi ẩm rồi chải lại, tóc sẽ thế nào?","en":"On a dry day, a plastic comb makes your hair stand up. If you dampen the comb a little and comb again, what happens?"},
          {"vi":"Bớt dựng, vì tĩnh điện giảm","en":"It stands up less, because there is less static"},
          [{"vi":"Dựng cao hơn, vì tĩnh điện tăng","en":"It stands up more, because there is more static","loi":{"vi":"Tóc hay dựng vào ngày mưa ẩm hay ngày hanh khô?","en":"Does hair stand up on damp days or on dry days?"}},
            {"vi":"Vẫn dựng như cũ, vì lược vẫn là nhựa","en":"It stands up the same, because the comb is still plastic","loi":{"vi":"Lược vẫn là nhựa, nhưng đã ẩm. Thước nhựa ướt còn hút giấy tốt không?","en":"The comb is still plastic, but damp. Does a wet ruler pick up paper well?"}},
            {"vi":"Bớt dựng, vì tĩnh điện tăng","en":"It stands up less, because there is more static","loi":{"vi":"Cái gì làm tóc dựng lên? Thứ ấy tăng thì tóc dựng nhiều hay ít?","en":"What makes hair stand up? If there is more of it, does hair stand up more or less?"}}],
          {"vi":"Độ ẩm giúp làm giảm tĩnh điện rất nhanh. Khi làm hơi ẩm chiếc lược nhựa, tĩnh điện giảm đi nên tóc không còn bị dựng xoè nữa.","en":"Moisture reduces static charge quickly. Dampening the plastic comb cuts static so hair lies down neatly."})
      ]
    },
    {
      id: "tnxh3-tl-an-toan-tiet-kiem", title: {"vi":"TNXH 3 · Tìm chỗ nhầm, thử đổi: sống an toàn và tiết kiệm","en":"Science 3 · Spot the slip, try a change: staying safe and saving"}, goal: GOAL,
      levels: [
        lv("s3-hf-fit", "Chọn cỡ mũ và cài quai", "Choosing a helmet size and buckling up"),
        lv("s3-hf-protect", "Lớp xốp và mũ đạt chuẩn", "Helmet foam and safety standards"),
        lv("s3-hm-know", "Nhận biết chất và hoạt động có hại cho thần kinh", "Recognising things that harm the nervous system"),
        lv("s3-hm-say-no", "Từ chối thuốc lá, rượu bia, chất kích thích và lo sợ kéo dài", "Saying no to smoke, alcohol, stimulants and lasting worry"),
        lv("s3-hm-apply", "Chọn cách sống lành mạnh ở nhà, ở hàng quán", "Choosing healthy habits at home and when eating out"),
        lv("s3-uw-use", "Nhận ra đồ dùng, thức ăn lấy từ thực vật và động vật", "Spotting things and food that come from plants and animals"),
        lv("s3-uw-save", "Tìm chỗ sai khi dùng phí hay săn bắt bừa bãi", "Finding wasteful use and careless hunting"),
        lv("s3-uw-apply", "Dùng tiết kiệm giấy, thức ăn, không mua chim hoang dã", "Saving paper and food, not buying wild birds")
      ],
      questions: [
        q("s3-hf-fit-tt9", "s3-helmet-fit", 2,
          {"vi":"Nam ghi 3 bước đội mũ bảo hiểm đúng cách trước khi đi xe đạp như hình. Con đồng ý với nhận xét nào?","en":"Nam wrote 3 steps to wear a bike helmet properly as shown. Which comment do you agree with?"},
          {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong"},
          [{"vi":"Sai bước 1, vì mũ phải kéo ra sau gáy cho dễ nhìn","en":"Wrong at step 1, because the helmet should sit back so you can see","loi":{"vi":"Kéo mũ ra sau thì phần nào của đầu bị hở?","en":"If the helmet sits back, which part of the head is bare?"}},
            {"vi":"Sai bước 2, vì đi chậm thì không cần cài khoá","en":"Wrong at step 2, because slow riding needs no buckle","loi":{"vi":"Đi chậm có khi nào vẫn ngã không? Lúc ngã, mũ không cài sẽ thế nào?","en":"Can you fall when riding slowly? What does an unbuckled helmet do then?"}},
            {"vi":"Sai bước 3, vì quai phải thật rộng cho dễ thở","en":"Wrong at step 3, because the strap should be very loose for easy breathing","loi":{"vi":"Con thử lắc đầu khi quai rất rộng. Mũ có xô lệch không?","en":"Shake your head with a very loose strap. Does the helmet slide?"}}],
          {"vi":"Cả 3 bước Nam ghi đều chuẩn an toàn: vành mũ ngay ngắn cách chân mày khoảng 2 ngón tay, cài khoá và chỉnh quai vừa lọt 2 ngón dưới cằm.","en":"All 3 steps are right: level rim two fingers above eyebrows, buckled strap, and snug enough to fit two fingers under the chin."},
          {"loai":"day","o":[{"vi":"Vành mũ cách mày 2 ngón","en":"Keep rim 2 fingers above brows"},{"vi":"Cài khoá quai mũ dưới cằm","en":"Buckle chin strap under chin"},{"vi":"Quai vừa lọt 2 ngón tay","en":"Fit strap snugly for 2 fingers"}],"alt":{"vi":"Dãy 3 ô: Đặt vành mũ cách chân mày 2 ngón, Cài khoá quai mũ dưới cằm, Chỉnh quai vừa lọt hai ngón tay.","en":"3-step strip: Keep rim 2 fingers above brows, Buckle chin strap under chin, Fit strap snugly for 2 fingers."}}),
        q("s3-hf-fit-tt10", "s3-helmet-fit", 0,
          {"vi":"Vành mũ của Khôi đang cách chân mày 3 cm như hình, vừa đúng. Nếu Khôi đẩy mũ ra sau, vành mũ cách chân mày 7 cm thì sao?","en":"Khoi’s helmet rim is 3 cm above the brows, as shown, which is right. What if Khoi pushes it back so the rim is 7 cm above the brows?"},
          {"vi":"Trán hở thêm 4 cm, dễ bị thương hơn","en":"4 cm more forehead is bare, so it is less safe"},
          [{"vi":"Trán hở thêm 4 cm, vẫn an toàn như cũ","en":"4 cm more forehead is bare, but it is just as safe","loi":{"vi":"Khi ngã về phía trước, chỗ nào trên đầu dễ chạm đất?","en":"If you fall forwards, which part of the head may hit the ground?"}},
            {"vi":"Trán hở thêm 7 cm, dễ bị thương hơn","en":"7 cm more forehead is bare, so it is less safe","loi":{"vi":"Lúc đầu đã cách 3 cm rồi. Phần hở thêm là bao nhiêu?","en":"It was already 3 cm at first. How much more is bare?"}},
            {"vi":"Trán được che thêm 4 cm, an toàn hơn","en":"4 cm more forehead is covered, so it is safer","loi":{"vi":"Vành mũ đi lên cao hơn hay xuống thấp hơn? Trán được che hay bị hở?","en":"Does the rim go up or down? Is the forehead covered or bare?"}}],
          {"vi":"Đẩy vành mũ từ 3 cm lên 7 cm làm trán bị hở thêm 7 − 3 = 4 cm, khiến mũ không che chắn được vùng trán nếu chẳng may va chạm.","en":"Pushing the rim from 3 cm to 7 cm exposes 7 − 3 = 4 cm more forehead, reducing protection if a fall occurs."},
          {"loai":"thuoc","dai":10,"tu":0,"den":3,"nhan":{"vi":"Cách chân mày","en":"Above brows"},"alt":{"vi":"Thước 10 cm đo đoạn từ vạch 0 đến vạch 3 cm ghi Cách chân mày.","en":"10 cm ruler measuring from 0 to 3 cm labelled Above brows."}}),
        q("s3-hf-protect-tt9", "s3-helmet-fit", 3,
          {"vi":"Lâm lập bảng các dấu hiệu cần thay mũ bảo hiểm mới như hình. Con kiểm tra lại, thấy thế nào?","en":"Lam made a table of signs for replacing a helmet as shown. Check it again. What do you find?"},
          {"vi":"Sai dòng 2, vì quai đứt không giữ mũ trên đầu","en":"Wrong in row 2, because torn straps cannot hold helmets"},
          [{"vi":"Đúng hết, không dòng nào sai","en":"All correct, no row is wrong","loi":{"vi":"Cách này đọc lướt. Với từng dòng, con hỏi: mũ còn làm được việc của nó không?","en":"This reads too fast. For each row ask: can the helmet still do its job?"}},
            {"vi":"Sai dòng 1, vì xốp lún thì mũ êm hơn","en":"Wrong in row 1, because dented foam is softer","loi":{"vi":"Lớp xốp phải đủ dày mới đỡ được va đập. Lún rồi thì còn dày không?","en":"Foam must be thick to soften a blow. Is dented foam still thick?"}},
            {"vi":"Sai dòng 3, vì mũ chưa vỡ thì dùng bao lâu cũng được","en":"Wrong in row 3, because an unbroken helmet lasts forever","loi":{"vi":"Nhựa và xốp để lâu năm thì bền như mới hay giòn dần?","en":"After many years, are plastic and foam as strong as new?"}}],
          {"vi":"Xốp bị lún hoặc mũ quá hạn khoảng 5 năm đều cần thay mới. Nếu quai bị đứt ở dòng 2, mũ sẽ văng ra khi va chạm nên không được dùng tiếp.","en":"Dented foam or helmets over 5 years old need replacing. A torn strap in row 2 cannot keep the helmet on, so keeping it is unsafe."},
          {"loai":"bang","cot":[{"vi":"Tình trạng mũ","en":"Helmet state"},{"vi":"Nên làm","en":"Action"}],"hang":[[{"vi":"Xốp bị lún","en":"Dented foam"},{"vi":"Thay mũ mới","en":"Replace it"}],[{"vi":"Quai bị đứt","en":"Torn strap"},{"vi":"Dùng tiếp","en":"Keep using"}],[{"vi":"Quá hạn 5 năm","en":"Over 5 years"},{"vi":"Thay mũ mới","en":"Replace it"}]],"alt":{"vi":"Bảng 3 dòng: Xốp bị lún Thay mũ mới; Quai bị đứt Dùng tiếp; Quá hạn 5 năm Thay mũ mới.","en":"3-row table: Dented foam Replace it; Torn strap Keep using; Over 5 years Replace it."}}),
        q("s3-hf-protect-tt10", "s3-helmet-fit", 1,
          {"vi":"Mũ bảo hiểm đang cất ở chỗ mát. Nếu để mũ ngoài nắng gắt nhiều tháng liền thì sao?","en":"A helmet is kept in a cool place. What if it is left in strong sun for months?"},
          {"vi":"Vỏ giòn hơn, bảo vệ đầu kém đi","en":"The shell gets brittle and protects less"},
          [{"vi":"Vỏ cứng hơn, bảo vệ đầu tốt hơn","en":"The shell gets harder and protects better","loi":{"vi":"Con thấy chiếc xô nhựa phơi nắng lâu ngày chưa? Bóp vào thì sao?","en":"Have you seen a plastic bucket left in the sun for ages? What if you squeeze it?"}},
            {"vi":"Chỉ bạc màu, vẫn bền như cũ","en":"It only fades and stays just as strong","loi":{"vi":"Màu đổi là dấu hiệu nắng đã làm gì với lớp nhựa?","en":"The colour has changed. What has the sun been doing to the plastic?"}},
            {"vi":"Không đổi gì, vì mũ làm ra để đội ngoài nắng","en":"Nothing changes, because helmets are made for the sun","loi":{"vi":"Đội mũ một lúc khác với phơi nắng cả ngày, nhiều tháng liền ở chỗ nào?","en":"How is wearing it for a while different from months in the sun?"}}],
          {"vi":"Phơi mũ bảo hiểm lâu ngoài nắng gắt khiến vỏ nhựa nhanh lão hoá, giòn và bạc màu, làm giảm khả năng bảo vệ đầu khi va chạm.","en":"Leaving a helmet in harsh sunlight ages the plastic shell, making it brittle and faded and weakening head protection."}),
        q("s3-hm-know-tt9", "s3-harmful", 1,
          {"vi":"Hân lập bảng về ba đồ uống cho trẻ em vào buổi tối như hình. Con kiểm tra lại, thấy thế nào?","en":"Han made a table of three evening drinks for children, as shown. Check it again. What do you find?"},
          {"vi":"Sai dòng 2, vì nước tăng lực có chất kích thích","en":"Wrong in row 2, because energy drinks contain a stimulant"},
          [{"vi":"Đúng hết, không dòng nào sai","en":"All correct, no row is wrong","loi":{"vi":"Cách này đọc lướt. Trong ba đồ uống, trên vỏ của loại nào hay ghi “không dùng cho trẻ em”?","en":"This reads too fast. Which of these often says “not for children” on the can?"}},
            {"vi":"Sai dòng 1, vì nước lọc không có gì bổ nên vô ích","en":"Wrong in row 1, because plain water has nothing in it, so it is useless","loi":{"vi":"Con khát mà không có nước uống thì thấy thế nào?","en":"How do you feel when you are thirsty with no water?"}},
            {"vi":"Sai dòng 3, vì sữa có chất kích thích như cà phê","en":"Wrong in row 3, because milk has a stimulant like coffee","loi":{"vi":"Em bé uống sữa xong thường tỉnh táo hơn hay ngủ ngon?","en":"After milk, do babies usually get more awake or sleep well?"}}],
          {"vi":"Nước lọc và sữa uống được. Nước tăng lực có chất kích thích làm tim đập nhanh, khó ngủ, trẻ em không nên uống, nên dòng 2 sai.","en":"Plain water and milk are fine. Energy drinks have a stimulant that speeds up the heart and disturbs sleep. Children should not drink them, so row 2 is wrong."},
          {"loai":"bang","cot":[{"vi":"Đồ uống","en":"Drink"},{"vi":"Với trẻ em","en":"For children"}],"hang":[[{"vi":"Nước lọc","en":"Plain water"},{"vi":"Nên uống","en":"Good"}],[{"vi":"Nước tăng lực","en":"Energy drink"},{"vi":"Nên uống","en":"Good"}],[{"vi":"Sữa","en":"Milk"},{"vi":"Uống được","en":"Fine"}]],"alt":{"vi":"Bảng: Nước lọc – Nên uống; Nước tăng lực – Nên uống; Sữa – Uống được.","en":"Table: Plain water – Good; Energy drink – Good; Milk – Fine."}}),
        q("s3-hm-know-tt10", "s3-harmful", 3,
          {"vi":"Buổi tối, một bạn nhỏ thường uống nước lọc và ngủ ngon. Nếu đổi sang uống trà đặc thì sao?","en":"A child usually drinks plain water in the evening and sleeps well. What if the child changes to strong tea?"},
          {"vi":"Tim dễ đập nhanh, khó ngủ hơn","en":"The heart may beat faster and sleep is harder"},
          [{"vi":"Tim đập chậm lại, dễ ngủ hơn","en":"The heart slows down and sleep is easier","loi":{"vi":"Người lớn hay uống trà đặc vào lúc nào: khi cần tỉnh hay khi buồn ngủ muốn đi ngủ?","en":"When do adults drink strong tea: to stay awake, or to go to sleep?"}},
            {"vi":"Khó ngủ hơn, còn tim như cũ","en":"Sleep is harder but the heart stays the same","loi":{"vi":"Chất kích thích đi theo máu tới khắp cơ thể. Nó có tới tim không?","en":"The stimulant travels in the blood all round the body. Does it reach the heart?"}},
            {"vi":"Không đổi gì, vì trà cũng là nước","en":"Nothing changes, because tea is water too","loi":{"vi":"Trà khác nước lọc ở vị và màu. Trong đó có thêm chất gì?","en":"Tea tastes and looks different from water. What else is in it?"}}],
          {"vi":"Trà đặc có chất kích thích, làm tim đập nhanh hơn và khó ngủ. Buổi tối, trẻ em nên uống nước lọc.","en":"Strong tea has a stimulant that makes the heart beat faster and sleep harder. Plain water is best for children in the evening."}),
        q("s3-hm-say-no-tt9", "s3-harmful", 0,
          {"vi":"Tùng ghi 3 bước khi người lạ gần cổng trường mời kẹo lạ như hình. Nhận xét nào đúng?","en":"Tung wrote 3 steps for when a stranger near school offers strange sweets, as shown. Which comment is right?"},
          {"vi":"Sai bước 2, vì không được nếm đồ lạ, dù chỉ một chút","en":"Wrong at step 2, because you must not taste strange food, not even a bit"},
          [{"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Cách này đọc lướt. Ở mỗi bước, con hỏi: làm vậy có thể gặp nguy hiểm gì?","en":"This reads too fast. At each step ask: what danger could there be?"}},
            {"vi":"Sai bước 1, vì không nhận quà là bất lịch sự","en":"Wrong at step 1, because refusing a gift is rude","loi":{"vi":"Giữ an toàn và giữ lịch sự với người lạ, điều nào cần hơn?","en":"Which matters more with a stranger: being safe or being polite?"}},
            {"vi":"Sai bước 3, vì kể ra sẽ bị mắng nên giữ kín","en":"Wrong at step 3, because telling means a scolding, so keep it secret","loi":{"vi":"Nếu con giữ kín, các bạn khác có biết mà tránh không?","en":"If you keep it secret, can other children know to stay away?"}}],
          {"vi":"Khi người lạ mời đồ ăn hay thức uống lạ, phải kiên quyết nói không, tránh xa và báo ngay cho thầy cô, bố mẹ. Tuyệt đối không nếm thử ở bước 2.","en":"When a stranger offers unknown food or drink, say no firmly, step away, and tell a trusted adult. Never taste it as in step 2."},
          {"loai":"day","o":[{"vi":"Nói không và lùi lại ngay","en":"Say no and step back fast"},{"vi":"Nếm thử một miếng nhỏ xem sao","en":"Taste a tiny bite to check"},{"vi":"Báo ngay thầy cô, bố mẹ","en":"Tell teachers or parents now"}],"alt":{"vi":"Dãy 3 ô: Nói không và lùi lại ngay, Nếm thử một miếng nhỏ xem sao, Báo ngay cho thầy cô hoặc bố mẹ.","en":"3-step strip: Say no and step back fast, Taste a tiny bite to check, Tell teachers or parents now."}}),
        q("s3-hm-say-no-tt10", "s3-harmful", 2,
          {"vi":"Có bạn rủ con hút thử thuốc lá điện tử. Con đã nói “Không” mà bạn vẫn nài. Bây giờ con nên làm gì?","en":"Someone asks you to try an e-cigarette. You said “No”, but they keep asking. What should you do now?"},
          {"vi":"Đi ngay tới chỗ người lớn tin cậy và kể lại","en":"Go straight to a trusted adult and tell them"},
          [{"vi":"Đứng lại giải thích tới khi bạn chịu thôi","en":"Stay and explain until they give up","loi":{"vi":"Càng đứng lâu thì càng dễ bị nài thêm hay càng yên?","en":"If you stay longer, will they stop or ask even more?"}},
            {"vi":"Cầm hộ một lúc rồi trả lại","en":"Hold it for a while and give it back","loi":{"vi":"Lúc nãy con nói “Không”. Cầm vào rồi thì lời nói ấy còn rõ không?","en":"You said “No”. Is that still clear if you take it?"}},
            {"vi":"Bỏ đi, rồi giữ kín không kể với ai","en":"Walk away and keep it secret","loi":{"vi":"Bỏ đi là đúng. Nhưng lần sau bị rủ nữa thì ai giúp con?","en":"Walking away is right. But who can help if it happens again?"}}],
          {"vi":"Nếu đã từ chối mà vẫn bị nài nỉ, con cần rời khỏi chỗ đó ngay, đi tới nơi có bố mẹ, thầy cô hoặc người lớn con tin cậy và kể lại.","en":"If someone keeps insisting after you say no, leave immediately, go to a trusted adult like Mum, Dad, or a teacher, and tell them."}),
        q("s3-hm-apply-tt9", "s3-harmful", 2,
          {"vi":"Thảo ghi 3 thói quen tốt cho thần kinh: 1) Chơi thể thao buổi chiều; 2) Kể bố mẹ khi lo buồn; 3) Tránh xa khói thuốc lá. Bài làm này đúng hay sai ở đâu?","en":"Thao listed 3 healthy habits for nerves: 1) Play outdoor sports in the afternoon; 2) Share worries with parents; 3) Stay away from tobacco smoke. Is this right, or where does it go wrong?"},
          {"vi":"Đúng hết, không ý nào sai","en":"All correct, no point is wrong"},
          [{"vi":"Sai ý 1, vì chơi thể thao làm não mệt thêm","en":"Wrong at point 1, because sport makes the brain more tired","loi":{"vi":"Con nhớ lại sau một buổi chơi ngoài trời: đầu óc thấy thoải mái hay căng thẳng?","en":"After playing outside, does your mind feel relaxed or tense?"}},
            {"vi":"Sai ý 2, vì kể ra chỉ làm bố mẹ lo thêm","en":"Wrong at point 2, because it only makes parents worry","loi":{"vi":"Bố mẹ muốn biết để giúp con hay muốn con chịu một mình?","en":"Do parents want to know and help, or want you to face it alone?"}},
            {"vi":"Sai ý 3, vì chỉ người hút thuốc mới bị hại","en":"Wrong at point 3, because only the smoker is harmed","loi":{"vi":"Khói bay ra khắp phòng. Người ngồi cạnh hít vào thứ gì?","en":"Smoke fills the room. What does the person beside breathe in?"}}],
          {"vi":"Cả 3 thói quen của Thảo đều lành mạnh: vận động ngoài trời, chia sẻ nỗi lo với người thân và tránh xa khói thuốc lá.","en":"All 3 of Thao's habits protect health: outdoor exercise, talking about worries with family, and avoiding tobacco smoke."}),
        q("s3-hm-apply-tt10", "s3-harmful", 0,
          {"vi":"Phong hay lo về bài tập mà chỉ giữ trong lòng. Nếu Phong kể với bố mẹ và cả nhà cùng sắp xếp giờ học thì sao?","en":"Phong often worries about homework but keeps it inside. What if Phong tells a parent and they plan study time together?"},
          {"vi":"Bớt căng thẳng, dễ ngủ hơn","en":"Less stress and easier sleep"},
          [{"vi":"Căng thẳng hơn, vì có người biết","en":"More stress, because someone knows","loi":{"vi":"Con nhớ lại một lần kể được chuyện buồn ra. Sau đó con thấy nhẹ hay nặng lòng hơn?","en":"Think of a time you told someone a worry. Did you feel lighter or heavier?"}},
            {"vi":"Không đổi gì, vì bài tập vẫn còn","en":"No change, because the homework is still there","loi":{"vi":"Bài tập vẫn còn, nhưng giờ học đã được sắp xếp. Phong còn phải lo một mình không?","en":"The homework is still there, but there is a plan. Is Phong still alone with it?"}},
            {"vi":"Hết lo ngay và không cần học nữa","en":"No more worry and no more studying","loi":{"vi":"Kể ra giúp Phong nhẹ lòng. Còn bài tập thì có tự xong không?","en":"Talking helps Phong feel better. Does the homework do itself?"}}],
          {"vi":"Chia sẻ khó khăn với người lớn tin cậy giúp giải toả căng thẳng kéo dài, nhờ đó hệ thần kinh thư giãn, ngủ ngon và tập trung học tốt hơn.","en":"Sharing worries with trusted adults eases ongoing stress, helping the nervous system relax, sleep well, and focus better."}),
        q("s3-uw-use-tt9", "s3-use-wisely", 3,
          {"vi":"Ngọc lập bảng nguồn gốc của 3 đồ dùng hằng ngày như hình. Nhận xét nào đúng?","en":"Ngoc made a table of where 3 daily items come from as shown. Which comment is right?"},
          {"vi":"Sai dòng 2, vì len lấy từ lông cừu, không phải cây","en":"Wrong in row 2, because wool comes from sheep, not plants"},
          [{"vi":"Đúng hết, không dòng nào sai","en":"All correct, no row is wrong","loi":{"vi":"Cách này đọc lướt. Với từng món, con hỏi: nó lấy từ cây hay từ con vật?","en":"This reads too fast. For each item ask: does it come from a plant or an animal?"}},
            {"vi":"Sai dòng 1, vì gỗ không phải là thực vật","en":"Wrong in row 1, because wood is not from a plant","loi":{"vi":"Trước khi thành bàn, tấm gỗ là phần nào của cái gì?","en":"Before it was a desk, what was the wood part of?"}},
            {"vi":"Sai dòng 3, vì giấy lấy từ lông động vật","en":"Wrong in row 3, because paper comes from animal hair","loi":{"vi":"Người ta trồng rừng để làm giấy. Giấy lấy từ gì?","en":"People grow forests to make paper. So what does paper come from?"}}],
          {"vi":"Bàn gỗ và vở giấy làm từ gỗ của cây, tức là từ thực vật. Áo len dệt từ lông cừu, tức là từ động vật, nên dòng 2 sai.","en":"The desk and the notebook are made from wood, so from plants. The jumper is knitted from sheep’s wool, so from an animal. Row 2 is wrong."},
          {"loai":"bang","cot":[{"vi":"Đồ dùng","en":"Item"},{"vi":"Làm từ","en":"Made from"}],"hang":[[{"vi":"Bàn gỗ","en":"Wooden desk"},{"vi":"Thực vật","en":"Plant"}],[{"vi":"Áo len","en":"Wool jumper"},{"vi":"Thực vật","en":"Plant"}],[{"vi":"Vở giấy","en":"Paper book"},{"vi":"Thực vật","en":"Plant"}]],"alt":{"vi":"Bảng: Bàn gỗ – Thực vật; Áo len – Thực vật; Vở giấy – Thực vật.","en":"Table: Wooden desk – Plant; Wool jumper – Plant; Paper book – Plant."}}),
        q("s3-uw-use-tt10", "s3-use-wisely", 1,
          {"vi":"Bữa sáng của con có bánh mì và sữa bò. Nếu thay sữa bò bằng một quả táo, thức ăn có nguồn gốc từ đâu?","en":"Your breakfast is bread and cow’s milk. If you swap the milk for an apple, where does the food come from?"},
          {"vi":"Từ có cả hai, giờ chỉ còn thực vật","en":"It was from both, now only from plants"},
          [{"vi":"Từ có cả hai, giờ chỉ còn động vật","en":"It was from both, now only from animals","loi":{"vi":"Con kể lại từng món còn trên bàn. Mỗi món từ cây hay từ con vật?","en":"Name each thing still on the table. Is it from a plant or an animal?"}},
            {"vi":"Vẫn có cả thực vật và động vật","en":"Still from both plants and animals","loi":{"vi":"Món nào trong bữa sáng lúc đầu là của con vật? Món ấy còn không?","en":"Which food came from an animal at first? Is it still there?"}},
            {"vi":"Từ chỉ có thực vật, giờ có cả hai","en":"It was only from plants, now from both","loi":{"vi":"Lúc đầu có sữa bò. Sữa bò lấy từ đâu?","en":"There was cow’s milk at first. Where does that come from?"}}],
          {"vi":"Ban đầu bánh mì từ thực vật và sữa tươi từ động vật. Đổi sữa sang quả táo (thực vật) làm cả bữa sáng chỉ còn nguồn gốc thực vật.","en":"Bread is from plants and milk is from animals. Swapping milk for an apple leaves only plant-based foods."}),
        q("s3-uw-save-tt9", "s3-use-wisely", 1,
          {"vi":"Sơn ghi 3 việc tiết kiệm: 1) Khoá chặt vòi nước; 2) Tắt quạt khi ra khỏi phòng; 3) Vở còn vài trang trắng thì bỏ, mua vở mới. Bài làm này đúng hay sai ở đâu?","en":"Son wrote 3 ways to save: 1) Turn taps off tightly; 2) Switch off the fan when leaving; 3) Throw away a notebook with a few blank pages and buy a new one. Is this right, or where does it go wrong?"},
          {"vi":"Sai ý 3, vì bỏ trang trắng là phí giấy","en":"Wrong at point 3, because throwing away blank pages wastes paper"},
          [{"vi":"Đúng hết, không ý nào sai","en":"All correct, no point is wrong","loi":{"vi":"Cách này đọc lướt. Với từng việc, con hỏi: làm vậy thì thứ gì được dùng ít đi?","en":"This reads too fast. For each one ask: what do we use less of?"}},
            {"vi":"Sai ý 1, vì khoá chặt vòi làm vòi mau hỏng","en":"Wrong at point 1, because turning it tight breaks the tap","loi":{"vi":"Con hứng một vòi nhỏ giọt cả đêm vào chậu. Sáng ra có bao nhiêu nước?","en":"Put a bowl under a dripping tap all night. How much water is there by morning?"}},
            {"vi":"Sai ý 2, vì tắt quạt rồi bật lại tốn điện hơn","en":"Wrong at point 2, because switching it off and on uses more power","loi":{"vi":"Quạt quay trong phòng trống thì có ai được mát không?","en":"If a fan runs in an empty room, who is it cooling?"}}],
          {"vi":"Khoá chặt vòi và tắt quạt đều tiết kiệm. Vở còn trang trắng thì dùng tiếp làm nháp, bỏ đi là phí giấy, nên ý 3 sai.","en":"Turning taps off and switching off fans both save. Blank pages can still be used for rough work, so throwing them away wastes paper. Point 3 is wrong."}),
        q("s3-uw-save-tt10", "s3-use-wisely", 3,
          {"vi":"Biểu đồ ghi số tờ giấy dùng lại của 3 tổ, mỗi hình là 5 tờ. Nếu Tổ 3 có thêm 2 hình nữa, tổng số tờ của cả lớp đổi thế nào?","en":"The chart shows sheets of paper reused by 3 teams, 5 sheets for each icon. If Team 3 gets 2 more icons, how does the class total change?"},
          {"vi":"Từ 45 lên 55 tờ","en":"From 45 to 55 sheets"},
          [{"vi":"Từ 45 lên 47 tờ","en":"From 45 to 47 sheets","loi":{"vi":"Cách này coi mỗi hình là 1 tờ. Con đọc lại chú thích của biểu đồ.","en":"This counts each icon as 1 sheet. Read the key again."}},
            {"vi":"Từ 45 lên 50 tờ","en":"From 45 to 50 sheets","loi":{"vi":"Cách này mới thêm 1 hình. Đề cho thêm mấy hình?","en":"This adds only 1 icon. How many were added?"}},
            {"vi":"Vẫn là 45 tờ","en":"Still 45 sheets","loi":{"vi":"Tổng của cả lớp gồm cả Tổ 3. Tổ 3 có thêm thì tổng thế nào?","en":"The class total includes Team 3. What happens if Team 3 has more?"}}],
          {"vi":"Ban đầu có 4 + 3 + 2 = 9 hình, tức 9 × 5 = 45 tờ. Thêm 2 hình là thêm 2 × 5 = 10 tờ, tổng tăng lên 55 tờ.","en":"At first there are 4 + 3 + 2 = 9 icons, or 9 × 5 = 45 sheets. Adding 2 icons adds 10 sheets, bringing the total to 55."},
          {"loai":"tranh","moiHinh":5,"vat":{"vi":"tờ","en":"sheets"},"hang":[{"nhan":{"vi":"Tổ 1","en":"Team 1"},"soHinh":4},{"nhan":{"vi":"Tổ 2","en":"Team 2"},"soHinh":3},{"nhan":{"vi":"Tổ 3","en":"Team 3"},"soHinh":2}],"alt":{"vi":"Biểu đồ tranh, mỗi hình 5 tờ: Tổ 1 có 4 hình, Tổ 2 có 3 hình, Tổ 3 có 2 hình.","en":"Pictograph, 5 sheets per icon: Team 1 has 4 icons, Team 2 has 3, Team 3 has 2."}}),
        q("s3-uw-apply-tt9", "s3-use-wisely", 0,
          {"vi":"An ghi 3 việc nên làm với thức ăn, giấy và chim rừng như hình. Con đồng ý với nhận xét nào?","en":"An wrote 3 good habits about food, paper and wild birds, as shown. Which comment do you agree with?"},
          {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong"},
          [{"vi":"Sai bước 1, vì lấy đầy bát mới lịch sự","en":"Wrong at step 1, because a full bowl is more polite","loi":{"vi":"Lấy nhiều mà ăn không hết thì phần thừa đi đâu?","en":"If you take too much, where do the leftovers go?"}},
            {"vi":"Sai bước 2, vì giấy viết một mặt rồi là bỏ","en":"Wrong at step 2, because paper is finished once one side is used","loi":{"vi":"Con lật tờ giấy nháp lại. Mặt sau còn dùng được không?","en":"Turn a scrap sheet over. Can you still use the back?"}},
            {"vi":"Sai bước 3, vì nuôi chim rừng trong lồng là cứu chim","en":"Wrong at step 3, because keeping wild birds in cages saves them","loi":{"vi":"Nếu nhiều người mua chim rừng, người bẫy chim sẽ làm gì?","en":"If many people buy wild birds, what will the trappers do?"}}],
          {"vi":"Cả 3 việc của An đều đúng và có ích: không bỏ thừa thức ăn, dùng tiết kiệm cả hai mặt giấy và bảo vệ động vật hoang dã.","en":"All 3 of An's actions are helpful: taking only needed food, using both sides of paper, and refusing to buy wild birds."},
          {"loai":"day","o":[{"vi":"Lấy thức ăn vừa đủ ăn hết","en":"Take only what you finish"},{"vi":"Dùng hai mặt giấy làm nháp","en":"Use both sides of paper"},{"vi":"Không mua chim rừng làm cảnh","en":"Never buy wild forest birds"}],"alt":{"vi":"Dãy 3 ô: Lấy thức ăn vừa đủ ăn hết, Dùng hai mặt giấy làm nháp, Không mua chim rừng làm cảnh.","en":"3-step strip: Take only what you finish, Use both sides of paper, Never buy wild forest birds."}}),
        q("s3-uw-apply-tt10", "s3-use-wisely", 2,
          {"vi":"Đi chợ, một gia đình dùng 20 túi ni-lông mỗi tuần. Mang giỏ theo thì chỉ dùng 4 túi mỗi tuần. Sau 4 tuần, họ bớt được bao nhiêu túi?","en":"A family uses 20 plastic bags a week at the market. With a basket they use only 4 a week. How many fewer bags is that after 4 weeks?"},
          {"vi":"Bớt được 64 túi","en":"64 fewer"},
          [{"vi":"Bớt được 16 túi","en":"16 fewer","loi":{"vi":"Đây mới là số túi bớt được trong một tuần.","en":"That is how many fewer in one week."}},
            {"vi":"Bớt được 80 túi","en":"80 fewer","loi":{"vi":"80 là số túi dùng trong 4 tuần lúc chưa có giỏ. Có giỏ rồi vẫn dùng mấy túi?","en":"80 is what they used in 4 weeks before. How many do they still use with a basket?"}},
            {"vi":"Bớt được 76 túi","en":"76 fewer","loi":{"vi":"Cách này lấy 80 trừ 4. Mỗi tuần dùng 4 túi thì 4 tuần dùng mấy túi?","en":"This is 80 − 4. If they use 4 a week, how many is that in 4 weeks?"}}],
          {"vi":"Trước đây 4 tuần dùng 20 × 4 = 80 túi. Sau khi đổi, 4 tuần chỉ dùng 4 × 4 = 16 túi, giảm được 80 − 16 = 64 túi nhựa.","en":"Before, 4 weeks used 20 × 4 = 80 bags. Now 4 weeks use 4 × 4 = 16 bags, saving 80 − 16 = 64 plastic bags."})
      ]
    },
    {
      id: "tnxh3-tl-mach-ngu-phan-xa", title: {"vi":"TNXH 3 · Tìm chỗ nhầm, thử đổi: nhịp mạch, giấc ngủ, phản xạ","en":"Science 3 · Spot the slip, try a change: pulse, sleep and reactions"}, goal: GOAL,
      levels: [
        lv("s3-pc-count", "Đếm mạch 15 giây", "Counting a pulse for 15 seconds"),
        lv("s3-pc-table", "Đọc bảng nhịp tim", "Reading a heart rate table"),
        lv("s3-sh-hours", "Tính giờ ngủ qua nửa đêm", "Sleep hours across midnight"),
        lv("s3-sh-enough", "Ngủ đủ giấc", "Getting enough sleep"),
        lv("s3-rc-read", "Đọc thước, đổi ra mm", "Reading a ruler in mm"),
        lv("s3-rc-react", "Mắt, não và tay phản ứng", "Eyes, brain and hand reacting")
      ],
      questions: [
        q("s3-pc-count-tt9", "s3-pulse-count", 2,
          {"vi":"Tuấn ghi 3 bước đo nhịp mạch mỗi phút ở cổ tay lúc ngồi nghỉ như hình. Nhận xét nào đúng?","en":"Tuan wrote 3 steps to measure resting wrist pulse per minute as shown. Which comment is right?"},
          {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong"},
          [{"vi":"Sai bước 1, vì phải dùng ngón tay cái","en":"Wrong at step 1, because you must use your thumb","loi":{"vi":"Ngón cái có mạch đập khá rõ. Dùng nó thì con đang đếm mạch của ngón nào?","en":"The thumb has a strong pulse of its own. Whose pulse would you be counting?"}},
            {"vi":"Sai bước 2, vì phải đếm đủ 60 giây mới được","en":"Wrong at step 2, because you must count for a full 60 seconds","loi":{"vi":"Đếm 60 giây cũng được. Nhưng 15 giây lấy 4 lần thì được bao nhiêu giây?","en":"Counting for 60 seconds works too. But what do four lots of 15 seconds make?"}},
            {"vi":"Sai bước 3, vì phải nhân số vừa đếm với 2","en":"Wrong at step 3, because you must multiply the count by 2","loi":{"vi":"15 giây lấy 2 lần được bao nhiêu giây? Đã đủ 1 phút chưa?","en":"What do two lots of 15 seconds make? Is that 1 minute yet?"}}],
          {"vi":"Cả 3 bước Tuấn ghi đều đúng chuẩn: bắt mạch nhẹ bằng hai ngón tay ở cổ tay, đếm trong 15 giây rồi nhân 4 vì 15 × 4 = 60 giây (1 phút).","en":"All 3 steps are right: feel the wrist gently with two fingers, count beats for 15 seconds, and multiply by 4 since 15 × 4 = 60 seconds."},
          {"loai":"day","o":[{"vi":"Đặt hai ngón tay lên cổ tay","en":"Place two fingers on wrist"},{"vi":"Đếm số nhịp trong đúng 15 giây","en":"Count beats for 15 seconds"},{"vi":"Nhân số vừa đếm với 4","en":"Multiply that count by 4"}],"alt":{"vi":"Dãy 3 ô: Đặt hai ngón tay lên cổ tay, Đếm số nhịp trong đúng 15 giây, Nhân số vừa đếm với 4.","en":"3-step strip: Place two fingers on wrist, Count beats for 15 seconds, Multiply that count by 4."}}),
        q("s3-pc-count-tt10", "s3-pulse-count", 0,
          {"vi":"Ngồi yên, Hà đếm được 21 nhịp trong 15 giây (giả sử). Nhảy dây xong, Hà đếm được 31 nhịp trong 15 giây. Mỗi phút tăng thêm bao nhiêu nhịp?","en":"At rest, Ha counts 21 beats in 15 seconds (made-up data). After skipping, Ha counts 31 in 15 seconds. How many more beats is that per minute?"},
          {"vi":"Tăng thêm 40 nhịp","en":"40 more beats"},
          [{"vi":"Tăng thêm 10 nhịp","en":"10 more beats","loi":{"vi":"Đây mới là phần tăng trong 15 giây. 1 phút có mấy lần 15 giây?","en":"This is the rise in 15 seconds. How many 15-second parts are in 1 minute?"}},
            {"vi":"Tăng thêm 20 nhịp","en":"20 more beats","loi":{"vi":"Cách này nhân với 2. Hai lần 15 giây đã đủ 1 phút chưa?","en":"This multiplies by 2. Do two lots of 15 seconds make a minute?"}},
            {"vi":"Tăng thêm 124 nhịp","en":"124 more beats","loi":{"vi":"124 là cả số nhịp mỗi phút sau khi nhảy dây. Đề hỏi phần tăng thêm.","en":"124 is the whole count per minute after skipping. The question asks for the increase."}}],
          {"vi":"Lúc nghỉ: 21 × 4 = 84 nhịp/phút. Sau nhảy dây: 31 × 4 = 124 nhịp/phút. Nhịp mạch tăng thêm 124 − 84 = 40 nhịp mỗi phút.","en":"At rest: 21 × 4 = 84 beats/min. After skipping: 31 × 4 = 124 beats/min. The increase is 124 − 84 = 40 beats/min."}),
        q("s3-pc-table-tt9", "s3-pulse-count", 3,
          {"vi":"Hùng lập bảng đổi nhịp mạch từ 15 giây sang 1 phút của 3 trạng thái (giả sử) như hình. Bài làm này đúng hay sai ở đâu?","en":"Hung made a table converting 15-second pulse counts to 1 minute across 3 states (made-up data). Is this right, or where does it go wrong?"},
          {"vi":"Sai dòng 2, vì 26 × 4 = 104","en":"Wrong in row 2, because 26 × 4 = 104"},
          [{"vi":"Đúng hết, không dòng nào sai","en":"All correct, no row is wrong","loi":{"vi":"Cách này tin bảng ngay. Con lấy từng số ở cột 15 giây nhân với 4.","en":"This trusts the table. Multiply each number in the 15-second column by 4."}},
            {"vi":"Sai dòng 1, vì 22 × 4 = 84","en":"Wrong in row 1, because 22 × 4 = 84","loi":{"vi":"Con tính 20 × 4 và 2 × 4 rồi cộng lại.","en":"Work out 20 × 4 and 2 × 4, then add."}},
            {"vi":"Sai dòng 3, vì 32 × 4 = 124","en":"Wrong in row 3, because 32 × 4 = 124","loi":{"vi":"Con tính 30 × 4 và 2 × 4 rồi cộng lại.","en":"Work out 30 × 4 and 2 × 4, then add."}}],
          {"vi":"Dòng 1 có 22 × 4 = 88 và dòng 3 có 32 × 4 = 128 đều đúng. Ở dòng 2, 26 × 4 = 104 chứ không phải 94 nên dòng 2 sai.","en":"Rows 1 (22 × 4 = 88) and 3 (32 × 4 = 128) are right. In row 2, 26 × 4 = 104, not 94, so row 2 is wrong."},
          {"loai":"bang","cot":[{"vi":"Lúc đo","en":"State"},{"vi":"15 giây","en":"15 sec"},{"vi":"1 phút","en":"1 min"}],"hang":[[{"vi":"Ngồi yên","en":"Resting"},22,88],[{"vi":"Đi bộ","en":"Walking"},26,94],[{"vi":"Chạy nhẹ","en":"Jogging"},32,128]],"alt":{"vi":"Bảng 3 dòng: Ngồi yên 22 và 88; Đi bộ 26 và 94; Chạy nhẹ 32 và 128.","en":"3-row table: Resting 22 and 88; Walking 26 and 94; Jogging 32 and 128."}}),
        q("s3-pc-table-tt10", "s3-pulse-count", 1,
          {"vi":"Biểu đồ ghi nhịp tim mỗi phút của 3 bạn sau khi chạy nhẹ (giả sử). Nghỉ 5 phút, nhịp tim của Minh giảm 40 nhịp. So với cột của Chi thì sao?","en":"The chart shows 3 children’s heartbeats per minute after a jog (made-up data). After 5 minutes of rest, Minh’s drops by 40. How does it compare with Chi’s bar?"},
          {"vi":"Còn 100 nhịp, bằng cột của Chi","en":"It is 100, level with Chi’s bar"},
          [{"vi":"Còn 40 nhịp, thấp hơn cột của Chi","en":"It is 40, lower than Chi’s bar","loi":{"vi":"Giảm 40 khác với giảm còn 40. Con tính số còn lại.","en":"Dropping by 40 is not dropping to 40. Work out what is left."}},
            {"vi":"Còn 120 nhịp, cao hơn cột của Chi","en":"It is 120, higher than Chi’s bar","loi":{"vi":"Cách này mới giảm 1 vạch. Mỗi vạch là bao nhiêu nhịp?","en":"This goes down 1 mark. How many beats is each mark?"}},
            {"vi":"Thành 180 nhịp, cao hơn cột của Chi","en":"It is 180, higher than Chi’s bar","loi":{"vi":"Ngồi nghỉ thì nhịp tim tăng lên hay giảm đi?","en":"Does the heart speed up or slow down at rest?"}}],
          {"vi":"Cột của Minh là 140 nhịp. Giảm 40 nhịp thì còn 140 − 40 = 100 nhịp, bằng cột của Chi.","en":"Minh’s bar is 140 beats. A drop of 40 leaves 140 − 40 = 100 beats, level with Chi’s bar."},
          {"loai":"cot","donVi":{"vi":"nhịp","en":"beats"},"vach":20,"cot":[{"nhan":{"vi":"An","en":"An"},"so":120},{"nhan":{"vi":"Minh","en":"Minh"},"so":140},{"nhan":{"vi":"Chi","en":"Chi"},"so":100}],"alt":{"vi":"Biểu đồ cột nhịp tim: An 120, Minh 140, Chi 100 nhịp mỗi phút.","en":"Bar chart of heart rate: An 120, Minh 140, Chi 100 beats per minute."}}),
        q("s3-sh-hours-tt9", "s3-sleep-hours", 1,
          {"vi":"Bảo tính giờ ngủ theo hai đồng hồ: 1) Tới nửa đêm là 3 giờ; 2) Từ nửa đêm tới lúc dậy là 6 giờ 30 phút; 3) Lấy 6 giờ 30 phút trừ 3 giờ. Con đồng ý với nhận xét nào?","en":"Bao works out the sleep shown by two clocks: 1) It is 3 hours to midnight; 2) From midnight to waking is 6 hours 30 minutes; 3) Take 3 hours from 6 hours 30 minutes. Which comment do you agree with?"},
          {"vi":"Sai bước 3, vì phải cộng hai khoảng thời gian lại","en":"Wrong at step 3, because the two times should be added"},
          [{"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Cách này tin luôn. Con làm nốt phép tính rồi xem ngủ ngần ấy giờ có hợp lí không.","en":"This trusts it at once. Finish the sum. Does that much sleep make sense?"}},
            {"vi":"Sai bước 1, vì tới nửa đêm là 4 giờ","en":"Wrong at step 1, because it is 4 hours to midnight","loi":{"vi":"Con đếm trên mặt đồng hồ từ số 9 tới số 12.","en":"Count round the clock from 9 to 12."}},
            {"vi":"Sai bước 2, vì nửa đêm tới lúc dậy là 5 giờ 30","en":"Wrong at step 2, because midnight to waking is 5 hours 30 minutes","loi":{"vi":"Nửa đêm là 0 giờ. Lúc dậy đồng hồ chỉ mấy giờ?","en":"Midnight is 0 o’clock. What does the clock show at waking?"}}],
          {"vi":"Hai khoảng ngủ trước và sau nửa đêm nối tiếp nhau nên phải cộng lại: 3 giờ + 6 giờ 30 phút = 9 giờ 30 phút. Bước 3 trừ đi là sai.","en":"The time before and after midnight joins together, so you add: 3 hours + 6 hours 30 minutes = 9 hours 30 minutes. Step 3 wrongly subtracted."},
          {"loai":"dong-ho","mat":[{"gio":9,"phut":0,"nhan":{"vi":"Ngủ (tối)","en":"Bed (PM)"}},{"gio":6,"phut":30,"nhan":{"vi":"Dậy (sáng)","en":"Wake (AM)"}}],"alt":{"vi":"Hai đồng hồ: Ngủ lúc 9 giờ tối, Dậy lúc 6 giờ 30 phút sáng.","en":"Two clocks: Bed at 9:00 PM, Wake at 6:30 AM."}}),
        q("s3-sh-hours-tt10", "s3-sleep-hours", 3,
          {"vi":"Hai đồng hồ ghi giờ đi ngủ tối và giờ dậy sáng của Đạt. Nếu Đạt đi ngủ sớm hơn 30 phút mà vẫn dậy giờ ấy, thời gian ngủ đổi thế nào?","en":"The clocks show Dat’s bedtime and waking time. If Dat goes to bed 30 minutes earlier and wakes at the same time, how does the sleep change?"},
          {"vi":"Từ 9 giờ lên 9 giờ 30 phút","en":"From 9 hours to 9 hours 30 minutes"},
          [{"vi":"Từ 9 giờ xuống 8 giờ 30 phút","en":"From 9 hours down to 8 hours 30 minutes","loi":{"vi":"Đi ngủ sớm hơn mà dậy như cũ thì ngủ được nhiều hơn hay ít hơn?","en":"With an earlier bedtime and the same waking time, is there more sleep or less?"}},
            {"vi":"Từ 9 giờ lên 10 giờ","en":"From 9 hours to 10 hours","loi":{"vi":"Số này thêm hẳn 1 giờ. Đạt đi ngủ sớm hơn bao nhiêu phút?","en":"This adds a whole hour. How many minutes earlier is bedtime?"}},
            {"vi":"Vẫn là 9 giờ","en":"It stays at 9 hours","loi":{"vi":"Giờ dậy không đổi, còn giờ đi ngủ thì sao?","en":"The waking time is the same. What about bedtime?"}}],
          {"vi":"Từ 9 giờ 30 tối đến 6 giờ 30 sáng là 9 giờ. Ngủ sớm hơn 30 phút (lúc 9 giờ tối) giúp giấc ngủ tăng thêm 30 phút thành 9 giờ 30 phút.","en":"From 9:30 PM to 6:30 AM is 9 hours. Sleeping 30 minutes earlier at 9:00 PM extends sleep to 9 hours 30 minutes."},
          {"loai":"dong-ho","mat":[{"gio":9,"phut":30,"nhan":{"vi":"Ngủ (tối)","en":"Bed (PM)"}},{"gio":6,"phut":30,"nhan":{"vi":"Dậy (sáng)","en":"Wake (AM)"}}],"alt":{"vi":"Hai đồng hồ: Ngủ lúc 9 giờ 30 phút tối, Dậy lúc 6 giờ 30 phút sáng.","en":"Two clocks: Bed at 9:30 PM, Wake at 6:30 AM."}}),
        q("s3-sh-enough-tt9", "s3-sleep-hours", 0,
          {"vi":"Trẻ tiểu học cần ngủ ít nhất 9 giờ mỗi đêm. Nhi ghi nhận xét về ba bạn trong bảng (giả sử). Con kiểm tra lại, thấy thế nào?","en":"Primary school children need at least 9 hours of sleep a night. Nhi wrote about three friends in the table (made-up data). Check it again. What do you find?"},
          {"vi":"Sai dòng 2, vì 7 giờ ít hơn 9 giờ","en":"Wrong in row 2, because 7 hours is less than 9 hours"},
          [{"vi":"Đúng hết, không dòng nào sai","en":"All correct, no row is wrong","loi":{"vi":"Cách này đọc lướt. Con so từng số giờ với mức ghi trong đề.","en":"This reads too fast. Compare each number of hours with the one in the question."}},
            {"vi":"Sai dòng 1, vì 10 giờ là ngủ quá mức cho phép","en":"Wrong in row 1, because 10 hours is more than allowed","loi":{"vi":"Đề nói “ít nhất 9 giờ”. Ngủ nhiều hơn 9 giờ một chút có sao không?","en":"It says “at least 9 hours”. Is a little more than 9 a problem?"}},
            {"vi":"Sai dòng 3, vì 9 giờ vẫn chưa đủ","en":"Wrong in row 3, because 9 hours is not enough yet","loi":{"vi":"“Ít nhất 9 giờ” thì đúng 9 giờ có được tính là đủ không?","en":"If you need “at least 9 hours”, does exactly 9 count?"}}],
          {"vi":"An ngủ 10 giờ và Chi ngủ 9 giờ đều đủ, vì ít nhất 9 giờ là từ 9 giờ trở lên. Bình ngủ 7 giờ là thiếu, nên dòng 2 sai.","en":"An’s 10 hours and Chi’s 9 hours are enough, because at least 9 means 9 or more. Binh’s 7 hours is too little, so row 2 is wrong."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Student"},{"vi":"Số giờ ngủ","en":"Sleep"}],"hang":[[{"vi":"An (đủ)","en":"An (enough)"},{"vi":"10 giờ","en":"10 hours"}],[{"vi":"Bình (đủ)","en":"Binh (enough)"},{"vi":"7 giờ","en":"7 hours"}],[{"vi":"Chi (đủ)","en":"Chi (enough)"},{"vi":"9 giờ","en":"9 hours"}]],"alt":{"vi":"Bảng 3 dòng: An (đủ) 10 giờ; Bình (đủ) 7 giờ; Chi (đủ) 9 giờ.","en":"3-row table: An (enough) 10 hours; Binh (enough) 7 hours; Chi (enough) 9 hours."}}),
        q("s3-sh-enough-tt10", "s3-sleep-hours", 2,
          {"vi":"Biểu đồ ghi giờ ngủ 3 đêm của Khôi (giả sử). Nếu đêm thứ Năm Khôi ngủ thêm 2 giờ, số đêm ngủ đủ ít nhất 9 giờ đổi thế nào?","en":"The chart shows Khoi’s sleep on 3 nights (made-up data). If Khoi sleeps 2 hours more on Thursday, how does the number of nights with at least 9 hours change?"},
          {"vi":"Từ 2 đêm lên 3 đêm","en":"From 2 nights to 3"},
          [{"vi":"Vẫn là 2 đêm","en":"It stays at 2 nights","loi":{"vi":"Con cộng thêm 2 giờ vào cột thứ Năm rồi so với 9.","en":"Add 2 hours to the Thursday bar, then compare it with 9."}},
            {"vi":"Từ 2 đêm xuống 1 đêm","en":"From 2 nights down to 1","loi":{"vi":"Ngủ thêm thì có đêm nào bị thiếu đi không?","en":"If Khoi sleeps more, does any night become too short?"}},
            {"vi":"Từ 1 đêm lên 2 đêm","en":"From 1 night to 2","loi":{"vi":"Con đếm lại lúc đầu có mấy cột cao từ 9 giờ trở lên.","en":"Count again: how many bars were at 9 or more at first?"}}],
          {"vi":"Ban đầu có 2 đêm đủ giấc (Thứ Ba và Thứ Tư đều 10 giờ). Khi Thứ Năm ngủ thêm 2 giờ thành 8 + 2 = 10 giờ, cả 3 đêm đều đủ giấc.","en":"At first 2 nights met the goal (Tue and Wed at 10 hr). Adding 2 hours on Thursday brings it to 8 + 2 = 10 hr, so all 3 nights are enough."},
          {"loai":"cot","donVi":{"vi":"giờ","en":"hours"},"vach":2,"cot":[{"nhan":{"vi":"Thứ Ba","en":"Tue"},"so":10},{"nhan":{"vi":"Thứ Tư","en":"Wed"},"so":10},{"nhan":{"vi":"Thứ Năm","en":"Thu"},"so":8}],"alt":{"vi":"Biểu đồ cột giờ ngủ: Thứ Ba 10 giờ, Thứ Tư 10 giờ, Thứ Năm 8 giờ.","en":"Bar chart of sleep: Tue 10 hours, Wed 10 hours, Thu 8 hours."}}),
        q("s3-rc-read-tt9", "s3-ruler-catch", 2,
          {"vi":"Linh đọc quãng rơi trên thước như hình: 1) 9 − 2 = 7 cm; 2) 1 cm = 10 mm; 3) 7 cm = 700 mm. Con đồng ý với nhận xét nào?","en":"Linh reads the drop on the ruler shown: 1) 9 − 2 = 7 cm; 2) 1 cm = 10 mm; 3) 7 cm = 700 mm. Which comment do you agree with?"},
          {"vi":"Sai bước 3, vì 7 cm = 70 mm","en":"Wrong at step 3, because 7 cm = 70 mm"},
          [{"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Cách này tin luôn kết quả. Cả cái thước 12 cm trên hình dài bao nhiêu mi-li-mét?","en":"This trusts the answer. How many millimetres long is the whole 12 cm ruler?"}},
            {"vi":"Sai bước 1, vì quãng rơi là 9 cm","en":"Wrong at step 1, because the drop is 9 cm","loi":{"vi":"Quãng rơi bắt đầu ở vạch nào? Con đếm từng xăng-ti-mét từ đó.","en":"Which mark does the drop start from? Count the centimetres from there."}},
            {"vi":"Sai bước 2, vì 1 cm = 100 mm","en":"Wrong at step 2, because 1 cm = 100 mm","loi":{"vi":"Con đếm số khoảng nhỏ trong 1 cm trên thước của con.","en":"Count the small gaps in 1 cm on your own ruler."}}],
          {"vi":"Từ vạch 2 cm tới vạch 9 cm là 7 cm. Mỗi xăng-ti-mét có 10 mm nên 7 cm = 7 × 10 = 70 mm. Bước 3 sai.","en":"From 2 cm to 9 cm is 7 cm. Each centimetre is 10 mm, so 7 cm = 7 × 10 = 70 mm. Step 3 is wrong."},
          {"loai":"thuoc","dai":12,"tu":2,"den":9,"nhan":{"vi":"Quãng rơi","en":"Drop span"},"alt":{"vi":"Thước 12 cm đánh dấu đoạn từ vạch 2 cm đến vạch 9 cm ghi Quãng rơi.","en":"12 cm ruler marking from 2 cm to 9 cm labelled Drop span."}}),
        q("s3-rc-read-tt10", "s3-ruler-catch", 0,
          {"vi":"Lượt 1, An bắt thước ở vạch 8 cm như hình. Lượt 2, mỏi mắt nên An bắt chậm hơn, thước rơi thêm 30 mm. Lượt 2 là bao nhiêu?","en":"In round 1, An catches the ruler at 8 cm, as shown. In round 2, with tired eyes, An is slower and it falls 30 mm further. What is round 2?"},
          {"vi":"110 mm, tức là vạch 11 cm","en":"110 mm, the 11 cm mark"},
          [{"vi":"50 mm, tức là vạch 5 cm","en":"50 mm, the 5 cm mark","loi":{"vi":"Bắt chậm hơn thì thước rơi nhiều hơn hay ít hơn?","en":"If An is slower, does the ruler fall more or less?"}},
            {"vi":"380 mm, tức là vạch 38 cm","en":"380 mm, the 38 cm mark","loi":{"vi":"Cách này cộng 8 với 30 mà chưa đổi cùng đơn vị. 30 mm là mấy xăng-ti-mét?","en":"This adds 8 and 30 in different units. How many centimetres is 30 mm?"}},
            {"vi":"80 mm, tức là vạch 8 cm","en":"80 mm, the 8 cm mark","loi":{"vi":"Đây là kết quả lượt 1. Lượt 2 thước rơi thêm bao nhiêu?","en":"That is round 1. How much further did it fall in round 2?"}}],
          {"vi":"Lượt 1 là 8 cm = 80 mm. Rơi thêm 30 mm (tức 3 cm) làm lượt 2 lên thành 80 + 30 = 110 mm, ứng với vạch 11 cm.","en":"Round 1 is 8 cm = 80 mm. Falling 30 mm (3 cm) farther gives 80 + 30 = 110 mm, or the 11 cm mark."},
          {"loai":"thuoc","dai":12,"tu":0,"den":8,"nhan":{"vi":"Lượt 1","en":"Round 1"},"alt":{"vi":"Thước 12 cm đo đoạn từ vạch 0 cm đến vạch 8 cm ghi Lượt 1.","en":"12 cm ruler measuring from 0 cm to 8 cm labelled Round 1."}}),
        q("s3-rc-react-tt9", "s3-ruler-catch", 3,
          {"vi":"Chi vẽ thứ tự việc cơ thể làm khi chơi bắt thước rơi như hình. Con kiểm tra lại, thấy thế nào?","en":"Chi drew the order of what the body does in the ruler-drop game. Check it again. What do you find?"},
          {"vi":"Sai bước 1, vì mắt phải thấy thước rơi trước","en":"Wrong at step 1, because the eyes must see it fall first"},
          [{"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Cách này đọc lướt. Con nhắm mắt chơi thử một lượt xem có bắt được thước không.","en":"This reads too fast. Play a round with your eyes shut. Can you catch it?"}},
            {"vi":"Sai bước 2, vì tai mới biết thước rơi","en":"Wrong at step 2, because the ears notice the ruler falling","loi":{"vi":"Con bịt tai rồi chơi thử. Có còn bắt được thước không?","en":"Cover your ears and play. Can you still catch it?"}},
            {"vi":"Sai bước 3, vì tay tự kẹp, không cần não ra lệnh","en":"Wrong at step 3, because the hand pinches by itself, without the brain","loi":{"vi":"Lúc con mải nghĩ chuyện khác, con bắt thước nhanh hay chậm?","en":"When your mind is on something else, do you catch it fast or slowly?"}}],
          {"vi":"Thứ tự đúng là mắt thấy thước rơi → não xử lí và ra lệnh → tay kẹp chặt thước. Đặt tay kẹp thước lên bước 1 trước khi mắt thấy là sai.","en":"The right order is eyes see the drop → brain commands → hand catches. Putting the hand catch first in step 1 is out of order."},
          {"loai":"day","o":[{"vi":"Tay kẹp chặt thước lại","en":"Hand pinches ruler shut"},{"vi":"Mắt thấy thước bắt đầu rơi","en":"Eyes see ruler start falling"},{"vi":"Não nhận tin rồi ra lệnh","en":"Brain gets news and commands"}],"alt":{"vi":"Dãy 3 ô: Tay kẹp chặt thước lại, Mắt thấy thước bắt đầu rơi, Não nhận tin rồi ra lệnh.","en":"3-step strip: Hand pinches ruler shut, Eyes see ruler start falling, Brain gets news and commands."}}),
        q("s3-rc-react-tt10", "s3-ruler-catch", 1,
          {"vi":"Ngủ đủ, Nam bắt được thước ở vạch 7 cm (giả sử). Nếu tối nay Nam thức khuya, chỉ ngủ 6 giờ, thì sáng mai vạch bắt được có thể thế nào?","en":"After enough sleep, Nam catches the ruler at 7 cm (made-up data). If Nam stays up late and sleeps only 6 hours, what might the mark be tomorrow?"},
          {"vi":"Hơn 7 cm, vì phản xạ chậm hơn","en":"Over 7 cm, because the reaction is slower"},
          [{"vi":"Dưới 7 cm, vì phản xạ chậm hơn","en":"Under 7 cm, because the reaction is slower","loi":{"vi":"Tay kẹp chậm hơn thì thước đã rơi được nhiều hơn hay ít hơn?","en":"If the hand is slower, has the ruler fallen more or less?"}},
            {"vi":"Hơn 7 cm, vì phản xạ nhanh hơn","en":"Over 7 cm, because the reaction is faster","loi":{"vi":"Phản xạ nhanh thì thước bị bắt sớm hay muộn?","en":"With a fast reaction, is the ruler caught early or late?"}},
            {"vi":"Đúng 7 cm, vì vẫn là tay của Nam","en":"Exactly 7 cm, because it is still Nam’s hand","loi":{"vi":"Tay thì vẫn thế, nhưng não ra lệnh có nhanh như lúc ngủ đủ không?","en":"The hand is the same, but does the brain work as fast as after a good sleep?"}}],
          {"vi":"Thiếu ngủ làm não bộ mệt mỏi, phản xạ chậm hơn nên thước rơi qua quãng dài hơn 7 cm trước khi tay kịp kẹp lại.","en":"Losing sleep tires the brain and slows reaction time, so the ruler drops past 7 cm before the hand pinches it."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { tnxh3: KL.tnxh3TimLoi2Drills };
})(typeof window === 'undefined' ? globalThis : window);
