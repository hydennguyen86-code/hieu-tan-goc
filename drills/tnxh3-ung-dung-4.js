/* Bộ luyện Tự nhiên và Xã hội 3 trong đời thực, phần 4: 18 kĩ năng, mỗi kĩ năng 2 câu ứng dụng.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s3-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-tnxh3-ung-dung.test.js.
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

  KL.tnxh3UngDung4Drills = [
    {
      id: "tnxh3-ud-thoi-tiet-nui", title: {"vi":"TNXH 3 · Thời tiết, núi đồi và cây trồng trong đời thực","en":"Science 3 · Weather, hills and growing plants in real life"}, goal: GOAL,
      levels: [
        lv("s3-wc-tally", "Kiểm đếm ngày nắng, mưa", "Tallying sunny and rainy days"),
        lv("s3-wc-chance", "Chắc chắn, có thể, không thể", "Certain, possible, impossible"),
        lv("s3-rg-measure", "Đo lượng mưa", "Measuring rainfall"),
        lv("s3-rg-data", "Bảng và biểu đồ lượng mưa", "Rainfall tables and charts"),
        lv("s3-mh-numbers", "So sánh, làm tròn độ cao", "Comparing and rounding heights"),
        lv("s3-mh-landforms", "Núi, đồi và đồng bằng", "Mountains, hills and plains"),
        lv("s3-pn-fair", "Thí nghiệm công bằng với cây", "Fair tests with plants"),
        lv("s3-pn-table", "Theo dõi cây lớn lên", "Tracking how plants grow")
      ],
      questions: [
        q("s3-wc-tally-tt1", "s3-weather-chance", 1,
          {"vi":"Biểu đồ tranh ghi kết quả kiểm đếm thời tiết tháng 4 giả sử (mỗi hình ứng với 1 bó 5 ngày). Số ngày nắng nhiều hơn số ngày mưa bao nhiêu ngày?","en":"The picture graph shows sample April weather tallies (each symbol equals one bundle of 5 days). How many more sunny days than rainy days were there?"},
          {"vi":"15 ngày","en":"15 days"},
          [{"vi":"3 ngày","en":"3 days","loi":{"vi":"Số 4 − 1 mới là hiệu số hình trên biểu đồ; mỗi hình ứng với 1 bó 5 ngày nên con cần nhân với 5 nhé.","en":"4 − 1 is only the difference in symbols; each symbol stands for 5 days, so multiply by 5."}},
            {"vi":"20 ngày","en":"20 days","loi":{"vi":"Số 4 × 5 mới là tổng số ngày nắng; con nhớ trừ đi số ngày mưa (1 × 5 = 5 ngày) nữa nhé.","en":"4 × 5 is the total sunny days; remember to subtract the 5 rainy days."}},
            {"vi":"25 ngày","en":"25 days","loi":{"vi":"Số 20 + 5 đã cộng gộp ngày nắng và ngày mưa; muốn tìm nhiều hơn bao nhiêu ngày thì lấy số ngày nắng trừ ngày mưa.","en":"20 + 5 adds sunny and rainy days; subtract rainy days from sunny days to find how many more."}}],
          {"vi":"Ngày nắng có 4 × 5 = 20 ngày, ngày mưa có 1 × 5 = 5 ngày. Số ngày nắng nhiều hơn ngày mưa là 20 − 5 = 15 ngày.","en":"Sunny days equal 4 × 5 = 20 and rainy days equal 1 × 5 = 5. There are 20 − 5 = 15 more sunny days."},
          {"loai":"tranh","moiHinh":5,"vat":{"vi":"ngày","en":"days"},"hang":[{"nhan":{"vi":"Ngày nắng","en":"Sunny days"},"soHinh":4},{"nhan":{"vi":"Nhiều mây","en":"Cloudy days"},"soHinh":1},{"nhan":{"vi":"Ngày mưa","en":"Rainy days"},"soHinh":1}],"alt":{"vi":"Biểu đồ tranh mỗi hình là 5 ngày: Ngày nắng 4 hình, Nhiều mây 1 hình, Ngày mưa 1 hình","en":"Picture graph with 5 days per symbol: Sunny 4, Cloudy 1, Rainy 1"}}),
        q("s3-wc-tally-tt2", "s3-weather-chance", 3,
          {"vi":"Kiểm đếm ngày mưa tháng 10 bằng bó 5 gạch, bạn Nhi đếm được 3 bó nhưng giấy bị che mất phần gạch lẻ cuối hàng (giả sử). Còn thiếu điều gì mới biết đúng tổng số ngày mưa?","en":"Tallying October rainy days in bundles of 5, Nhi counts 3 bundles but the extra strokes at the end are covered (sample). What is missing to find the exact total?"},
          {"vi":"Số gạch lẻ còn lại ở cuối hàng để cộng vào 15 ngày","en":"The extra single marks at the end to add to 15 days"},
          [{"vi":"Không thiếu gì vì cứ 3 bó 5 gạch là chắc chắn 15 ngày","en":"Nothing is missing since 3 bundles always mean 15 days","loi":{"vi":"Nếu phần bị che có thêm 1 đến 4 gạch lẻ thì tổng số ngày mưa sẽ lớn hơn 15 ngày; cần biết số gạch lẻ đó.","en":"If 1 to 4 extra strokes are hidden, the total is more than 15 days; you need those extra strokes."}},
            {"vi":"Số ngày nắng trong tháng 9 của năm ngoái để so sánh","en":"The number of sunny days in September last year","loi":{"vi":"Số ngày tháng 9 năm ngoái không cho biết số ngày mưa tháng 10; con cần phần gạch lẻ đang bị che cuối hàng.","en":"Last year's September data cannot tell October's rain count; you need the covered single tally marks."}},
            {"vi":"Tổng số ngày của cả một năm dương lịch để chia đều","en":"The total number of days in a whole calendar year","loi":{"vi":"Đếm bó 5 gạch không chia từ cả năm mà lấy 3 × 5 = 15 rồi cộng thêm số gạch lẻ ở cuối hàng.","en":"Tally counts do not divide a full year; multiply 3 × 5 = 15 and add the remaining single marks."}}],
          {"vi":"Ba bó 5 gạch ứng với 3 × 5 = 15 ngày. Vì phần cuối hàng bị che, còn thiếu số gạch lẻ (từ 0 đến 4 gạch) để cộng vào 15 ngày mới ra tổng chính xác.","en":"Three bundles of 5 equal 15 days. Because the end of the row is covered, you still need the extra single marks to add to 15."}),
        q("s3-wc-chance-tt1", "s3-weather-chance", 0,
          {"vi":"Sáng thứ Bảy, bản tin thời tiết dự báo: \"Chiều nay có thể có mưa rào.\" Gia đình dự định đi công viên chiều nay. Cách hiểu và chuẩn bị nào hợp lí nhất?","en":"On Saturday morning, the weather report says: 'This afternoon it may rain.' The family plans a park visit. Which understanding and plan is best?"},
          {"vi":"Trời có thể mưa hoặc tạnh nên mang sẵn áo mưa phòng trước","en":"It may rain or stay dry, so pack raincoats just in case"},
          [{"vi":"Chắc chắn sẽ có bão lớn nên không bao giờ được ra khỏi nhà","en":"A huge storm is certain so never step outside today","loi":{"vi":"\"Có thể có mưa\" không phải \"chắc chắn có bão\"; trời vẫn có thể tạnh, chỉ cần theo dõi và mang áo mưa phòng sẵn.","en":"'May rain' does not mean a guaranteed storm; it could stay dry, so just pack rain gear and check the sky."}},
            {"vi":"Có thể nghĩa là hiếm khi mưa nên không cần mang theo áo mưa","en":"May means rain will not happen so leave raincoats at home","loi":{"vi":"\"Có thể\" nghĩa là mưa vẫn có khả năng xảy ra bất cứ lúc nào; mang sẵn áo mưa giúp cả nhà không bị ướt.","en":"'May' means rain can still happen; packing raincoats keeps everyone dry if showers start."}},
            {"vi":"Trời sẽ mưa suốt cả buổi chiều nên phải bỏ hẳn chuyến đi","en":"It will rain all afternoon, so the trip must be cancelled","loi":{"vi":"Cách này hiểu \"có thể\" thành \"chắc chắn\"; con nghĩ xem trời còn khả năng nào khác.","en":"This reads \"may\" as \"certainly\"; think about what else the weather could do."}}],
          {"vi":"\"Có thể có mưa\" nghĩa là trời có thể mưa hoặc cũng có thể tạnh. Vì vậy cách hợp lí nhất là chuẩn bị sẵn áo mưa, ô khi ra ngoài.","en":"'May rain' means rain might happen or stay dry, so bringing raincoats just in case is the smartest preparation."}),
        q("s3-wc-chance-tt2", "s3-weather-chance", 2,
          {"vi":"Xem bảng thời tiết tháng 3 mùa khô ở miền Nam (giả sử) thấy có 29 ngày nắng và 2 ngày mưa. Bạn Quang bảo: \"Mưa ít thế thì tháng 3 sang năm KHÔNG THỂ có mưa.\" Quang hiểu sai ở đâu?","en":"Looking at a dry-season March chart in southern Vietnam with 29 sunny days and 2 rainy days (sample), Quang says next March it is IMPOSSIBLE to rain. Where is Quang wrong?"},
          {"vi":"Nhầm ít khi với không thể; mưa trái mùa vẫn có thể xảy ra","en":"Confusing rare with impossible; off-season rain can still happen"},
          [{"vi":"Quang nói đúng vì chỉ có 2 ngày mưa là quá ít để tính","en":"Quang is right because just 2 rainy days are too few to count","loi":{"vi":"Dù rất ít khi xảy ra, mưa trái mùa trong mùa khô vẫn là \"có thể\", không được gọi là \"không thể\".","en":"Even when very rare, dry-season rain is still 'possible', never 'impossible'."}},
            {"vi":"Phải nói tháng 3 sang năm CHẮC CHẮN mưa suốt cả 31 ngày","en":"He should say next March will CERTAINLY rain all 31 days","loi":{"vi":"Thời tiết đổi từng ngày nên không thể khẳng định chắc chắn mưa cả tháng; đúng nhất là \"có thể có mưa\".","en":"Weather changes daily so you cannot call rain certain; 'possible' is the accurate level."}},
            {"vi":"Mùa khô ở miền Nam là mùa có số ngày mưa nhiều nhất năm","en":"The dry season in southern Vietnam has the most rainy days","loi":{"vi":"Mùa khô ít mưa hơn mùa mưa, nhưng ít khi mưa không đồng nghĩa với không thể có mưa.","en":"The dry season has fewer rainy days than the rainy season, yet rare rain is still possible."}}],
          {"vi":"\"Không thể\" chỉ dùng cho việc không bao giờ xảy ra. Mùa khô dù ít mưa vẫn có thể có mưa trái mùa nên phải nói là \"có thể\".","en":"'Impossible' applies only to events that can never happen. Even rare dry-season showers are still 'possible'."}),
        q("s3-rg-measure-tt1", "s3-rain-gauge", 2,
          {"vi":"Sơ đồ bốn bước tự đo lượng mưa bằng chai nhựa thẳng thành ngoài sân có một bước làm sai rất nguy hiểm. Bước nào sai và cần sửa thế nào?","en":"This four-step rain gauge routine using a straight-sided bottle outside has one dangerous wrong step. Which step is wrong and how to fix it?"},
          {"vi":"Ô 2 sai, phải ở trong nhà đợi hết sấm sét mới ra","en":"Box 2 is wrong; stay indoors until lightning passes completely"},
          [{"vi":"Ô 1 sai, nên đặt ống sát mái hiên để hứng thêm nước","en":"Box 1 is wrong; place it under eaves to catch more water","loi":{"vi":"Đặt sát mái hiên sẽ hứng thêm nước chảy từ mái làm số đo sai; đặt ngoài sân trống phẳng là đúng.","en":"Under eaves the gauge catches roof runoff and reads too high; an open flat yard is correct."}},
            {"vi":"Ô 3 sai, nên đứng thẳng nhìn từ trên cao xuống mặt nước","en":"Box 3 is wrong; stand tall and look down from above","loi":{"vi":"Nhìn xiên từ trên xuống sẽ thấy lệch vạch mm; cúi mắt ngang mặt nước mới đọc đúng.","en":"Looking down at an angle distorts the mark; keeping eyes level with the water is right."}},
            {"vi":"Ô 4 sai, nên giữ lại nước mưa trong ống để dùng dần","en":"Box 4 is wrong; keep rainwater inside the tube for later","loi":{"vi":"Đổ sạch nước sau khi đo giúp hôm sau đo đúng lượng mưa mới và tránh nước đọng sinh muỗi.","en":"Emptying the tube keeps tomorrow's measurement accurate and stops standing water from breeding mosquitoes."}}],
          {"vi":"Ra sân trống lúc đang có sấm sét cực kì nguy hiểm vì dễ bị sét đánh. Cần sửa ô 2 thành ở yên trong nhà, đợi tạnh hẳn sấm sét rồi mới ra đọc vạch mm.","en":"Going into an open yard during lightning is very dangerous. Fix box 2 by staying indoors until all thunder and lightning end."},
          {"loai":"day","o":[{"vi":"Đặt ống ngoài sân trống phẳng","en":"Place gauge in open flat yard"},{"vi":"Đang sấm sét vẫn ra sân đọc","en":"Go read it during lightning"},{"vi":"Cúi mắt ngang mặt nước đọc","en":"Keep eyes level with water"},{"vi":"Ghi mm rồi đổ sạch nước đi","en":"Record mm and empty water"}],"alt":{"vi":"Sơ đồ 4 bước đo mưa: đặt ống ngoài sân trống phẳng, đang sấm sét vẫn ra sân đọc, cúi mắt ngang mặt nước đọc, ghi mm rồi đổ sạch nước đi","en":"Four-step chain: place in open flat yard, go read during lightning, keep eyes level with water, record mm and empty"}}),
        q("s3-rg-measure-tt2", "s3-rain-gauge", 0,
          {"vi":"Đặt hai chiếc cốc nhựa thẳng thành cạnh nhau ngoài sân trống trong cùng một cơn mưa: cốc to rộng gấp đôi cốc nhỏ. Bạn Minh bảo cốc to sẽ đo được mực nước mưa cao gấp đôi. Minh hiểu sai ở đâu?","en":"Two straight-sided cups sit side by side in an open yard during rain; one is twice as wide as the other. Minh says the wider cup will measure twice the depth. Where is Minh wrong?"},
          {"vi":"Hai cốc thẳng thành có mực nước mưa cao bằng nhau","en":"Both straight-sided cups collect the exact same water depth"},
          [{"vi":"Cốc nhỏ hơn mới có mực nước mưa cao gấp đôi cốc to","en":"The narrower cup collects twice the water depth instead","loi":{"vi":"Cốc nhỏ hẹp hơn nên hứng ít giọt mưa hơn nhưng đáy cũng nhỏ hơn tương ứng; hai cốc thẳng thành dâng cao bằng nhau.","en":"The narrower cup catches fewer drops over a smaller base, so both straight-sided cups rise to the same height."}},
            {"vi":"Minh nói đúng vì miệng cốc rộng gấp đôi hứng nhiều giọt hơn","en":"Minh is right because a wider rim catches twice the raindrops","loi":{"vi":"Cốc rộng hứng nhiều nước hơn nhưng đáy cũng rộng gấp đôi nên nước dàn đều ra, chiều cao mực nước vẫn bằng nhau.","en":"A wider cup catches more water, yet its base is also twice as wide, so the depth stays equal."}},
            {"vi":"Phải dùng chiếc lọ miệng loe rộng mới đo đúng lượng mưa","en":"Only a wide-flared funnel jar measures rainfall accurately","loi":{"vi":"Lọ miệng loe rộng hơn thân sẽ làm mực nước dâng cao hơn mưa thật; ống đo mưa phải có thành thẳng đứng.","en":"A flared jar makes water rise higher than real rainfall; rain gauges must have straight vertical sides."}}],
          {"vi":"Mọi ống hay cốc có thành thẳng đứng (miệng rộng bằng đáy) đặt cạnh nhau ngoài sân trống đều có mực nước mưa dâng cao bằng nhau.","en":"Any straight-sided containers (rim equal to base) placed side by side in an open yard fill to the exact same rain depth."}),
        q("s3-rg-data-tt1", "s3-rain-gauge", 3,
          {"vi":"Biểu đồ ghi lượng mưa giả sử 4 ngày đầu tuần ở sân trường (vườn cây cần ít nhất 40 mm nước để không phải tưới thêm). Tổng lượng mưa 4 ngày là bao nhiêu và vườn đủ nước chưa?","en":"The chart shows sample rainfall over 4 days at school (the garden needs at least 40 mm to skip watering). What is the 4-day total, and is it enough?"},
          {"vi":"44 mm và vườn đã đủ nước","en":"44 mm and the garden has enough water"},
          [{"vi":"36 mm và vườn chưa đủ nước","en":"36 mm and the garden needs more water","loi":{"vi":"Số 12 + 24 mới cộng Thứ Hai và Thứ Tư, bỏ sót 8 mm của Thứ Năm; con cộng đủ cả bốn ngày nhé.","en":"12 + 24 only adds Monday and Wednesday, skipping Thursday's 8 mm; sum all four days."}},
            {"vi":"40 mm và vườn vừa đủ nước","en":"40 mm and the garden has just enough water","loi":{"vi":"Số này hụt mất 1 vạch 4 mm; con đọc lại chiều cao từng cột (12, 0, 24, 8) rồi cộng lại nhé.","en":"This misses one 4 mm grid step; re-read each bar (12, 0, 24, 8) and add them again."}},
            {"vi":"44 mm và vườn chưa đủ nước","en":"44 mm and the garden needs more water","loi":{"vi":"Cộng tổng 12 + 0 + 24 + 8 đúng rồi, nhưng 44 mm lớn hơn mức 40 mm nên vườn cây đã đủ nước.","en":"Adding 12 + 0 + 24 + 8 is right, yet 44 mm exceeds the 40 mm need so the garden has enough."}}],
          {"vi":"Tổng lượng mưa bốn ngày là 12 + 0 + 24 + 8 = 44 mm. Vì 44 mm vượt mức 40 mm nên vườn cây đã đủ nước, chưa cần bơm tưới thêm.","en":"The 4-day total is 12 + 0 + 24 + 8 = 44 mm, which exceeds the 40 mm needed so the garden has enough water."},
          {"loai":"cot","donVi":{"vi":"mm","en":"mm"},"vach":4,"cot":[{"nhan":{"vi":"Thứ Hai","en":"Mon"},"so":12},{"nhan":{"vi":"Thứ Ba","en":"Tue"},"so":0},{"nhan":{"vi":"Thứ Tư","en":"Wed"},"so":24},{"nhan":{"vi":"Thứ Năm","en":"Thu"},"so":8}],"alt":{"vi":"Biểu đồ cột lượng mưa 4 ngày: Thứ Hai 12 mm, Thứ Ba 0 mm, Thứ Tư 24 mm, Thứ Năm 8 mm","en":"Bar chart of 4-day rainfall: Mon 12 mm, Tue 0 mm, Wed 24 mm, Thu 8 mm"}}),
        q("s3-rg-data-tt2", "s3-rain-gauge", 1,
          {"vi":"Sáng Thứ Tư đo được 11 mm mưa nhưng bé quên đổ sạch nước cũ trong ống. Sáng Thứ Năm mực nước lên tới vạch 27 mm (giả sử). Riêng ngày Thứ Năm mưa bao nhiêu mm và xong cần làm gì?","en":"Wednesday morning's gauge read 11 mm, but the water was not emptied. Thursday morning it reached 27 mm (sample). How much rain fell on Thursday alone, and what should be done next?"},
          {"vi":"16 mm và đổ sạch nước trong ống","en":"16 mm and empty all water from the gauge"},
          [{"vi":"27 mm và đổ sạch nước trong ống","en":"27 mm and empty all water from the gauge","loi":{"vi":"Số 27 mm gộp cả 11 mm nước cũ hôm Thứ Tư còn sót lại; con lấy 27 trừ 11 để tìm riêng mưa Thứ Năm nhé.","en":"27 mm includes Wednesday's leftover 11 mm; subtract 11 from 27 to get Thursday's rainfall alone."}},
            {"vi":"38 mm và đổ sạch nước trong ống","en":"38 mm and empty all water from the gauge","loi":{"vi":"Số 27 + 11 đã cộng thêm phần nước cũ thay vì trừ bớt đi; con lấy mực mới trừ mực cũ nhé.","en":"27 + 11 adds the leftover water instead of subtracting it; take the new reading minus the old one."}},
            {"vi":"16 mm và giữ nguyên nước trong ống","en":"16 mm and leave the water inside the gauge","loi":{"vi":"Tính đúng 27 − 11 nhưng nếu để nước đọng trong ống thì hôm sau dễ đo nhầm và còn tạo chỗ cho muỗi đẻ trứng.","en":"27 − 11 is right, yet leaving standing water causes reading errors and lets mosquitoes breed."}}],
          {"vi":"Trừ đi 11 mm nước cũ còn sót lại, riêng Thứ Năm mưa 27 − 11 = 16 mm. Đọc xong phải đổ sạch nước để hôm sau đo đúng và tránh sinh muỗi.","en":"Subtracting Wednesday's leftover 11 mm gives 27 − 11 = 16 mm for Thursday. Empty the gauge afterward for accurate readings and mosquito safety."}),
        q("s3-mh-numbers-tt1", "s3-mountain-heights", 1,
          {"vi":"Biểu đồ ghi độ cao giả sử ba địa điểm trên đường gia đình đi du lịch. Núi Mây cao hơn Đồi Thông bao nhiêu mét?","en":"The chart shows sample heights of three spots on a family trip. How many metres higher is Cloud Mountain than Pine Hill?"},
          {"vi":"1 600 m","en":"1600 m"},
          [{"vi":"800 m","en":"800 m","loi":{"vi":"Số 1 800 − 1 000 là độ chênh giữa Núi Mây và Núi Xanh; đề hỏi so Núi Mây với Đồi Thông (200 m) nhé.","en":"1800 − 1000 compares Cloud Mt with Green Mt; subtract Pine Hill (200 m) from Cloud Mt instead."}},
            {"vi":"2 000 m","en":"2000 m","loi":{"vi":"Số 1 800 + 200 đã cộng gộp hai độ cao; muốn biết cao hơn bao nhiêu mét thì lấy số lớn trừ số bé.","en":"1800 + 200 adds both heights; subtract the shorter height from the taller one."}},
            {"vi":"1 400 m","en":"1400 m","loi":{"vi":"Số này hụt mất 1 vạch 200 m; con đọc lại cột Núi Mây (1 800 m) rồi trừ cột Đồi Thông (200 m) nhé.","en":"This is short by one 200 m step; re-read Cloud Mt (1800 m) and subtract Pine Hill (200 m)."}}],
          {"vi":"Núi Mây cao 1 800 m, Đồi Thông cao 200 m (Núi Xanh 1 000 m là dữ kiện thừa). Núi Mây cao hơn Đồi Thông 1 800 − 200 = 1 600 m.","en":"Cloud Mt is 1800 m and Pine Hill is 200 m (Green Mt is extra). The difference is 1800 − 200 = 1600 m."},
          {"loai":"cot","donVi":{"vi":"m","en":"m"},"vach":200,"cot":[{"nhan":{"vi":"Đồi Thông","en":"Pine Hill"},"so":200},{"nhan":{"vi":"Núi Xanh","en":"Green Mt."},"so":1000},{"nhan":{"vi":"Núi Mây","en":"Cloud Mt."},"so":1800}],"alt":{"vi":"Biểu đồ cột độ cao: Đồi Thông 200 m, Núi Xanh 1 000 m, Núi Mây 1 800 m","en":"Bar chart of heights: Pine Hill 200 m, Green Mt 1000 m, Cloud Mt 1800 m"}}),
        q("s3-mh-numbers-tt2", "s3-mountain-heights", 3,
          {"vi":"Xem bản đồ du lịch ghi Núi Bạc cao 975 m và Núi Vàng cao 1 130 m (giả sử), bạn Tùng bảo Núi Bạc cao hơn vì chữ số đầu 9 lớn hơn 1. Bạn Tùng hiểu sai ở đâu?","en":"On a map, Silver Mountain is 975 m and Gold Mountain is 1130 m (sample). Tung says Silver is higher because 9 beats 1. Where is Tung wrong?"},
          {"vi":"Số 1 130 có 4 chữ số nên lớn hơn số 975","en":"1130 has 4 digits so it is larger than 3-digit 975"},
          [{"vi":"Tùng nói đúng vì chữ số 9 ở đầu luôn lớn hơn 1","en":"Tung is right because starting with 9 always beats 1","loi":{"vi":"Chỉ so chữ số đầu khi hai số có cùng số chữ số; ở đây 1 130 có tới 4 chữ số nên lớn hơn hẳn 975.","en":"Compare first digits only when digit counts match; 4-digit 1130 is greater than 3-digit 975."}},
            {"vi":"Hai ngọn núi cao bằng nhau vì đều làm tròn thành 1 000 m","en":"Both mountains have equal height since both round to 1000 m","loi":{"vi":"Làm tròn 975 thành 1 000 m còn 1 130 làm tròn hàng trăm thành 1 100 m; và 1 130 lớn hơn 975.","en":"975 rounds to 1000 m while 1130 rounds to 1100 m, and 1130 is clearly higher than 975."}},
            {"vi":"Núi Bạc cao hơn vì chữ số hàng đơn vị 5 lớn hơn 0","en":"Silver is higher because its ones digit 5 beats 0","loi":{"vi":"Không so từ hàng đơn vị; trước hết luôn đếm số chữ số, số nhiều chữ số hơn sẽ lớn hơn.","en":"Never compare from the ones place first; count digits first—more digits always means larger."}}],
          {"vi":"Khi so hai số tự nhiên, số nào có nhiều chữ số hơn thì lớn hơn. Vì 1 130 có 4 chữ số còn 975 có 3 chữ số nên Núi Vàng cao hơn Núi Bạc.","en":"A number with more digits is always greater. Because 1130 has 4 digits and 975 has 3 digits, Gold Mountain is higher."}),
        q("s3-mh-landforms-tt1", "s3-mountain-heights", 0,
          {"vi":"Bảng ghi đặc điểm ba vùng đất gia đình đi qua trên đường từ quê ra biển. Xếp ba vùng theo đúng thứ tự: đồng bằng → đồi → núi.","en":"The table describes three landforms passed on a road trip. Order them as plain → hill → mountain."},
          {"vi":"Vùng A → Vùng B → Vùng C","en":"Area A → Area B → Area C"},
          [{"vi":"Vùng B → Vùng A → Vùng C","en":"Area B → Area A → Area C","loi":{"vi":"Vùng đất rộng lớn, thấp và bằng phẳng (Vùng A) mới là đồng bằng; Vùng B có sườn thoải là đồi.","en":"Wide and flat land (Area A) is a plain, while low gentle slopes (Area B) describe a hill."}},
            {"vi":"Vùng A → Vùng C → Vùng B","en":"Area A → Area C → Area B","loi":{"vi":"Vùng C cao, sườn dốc đứng là núi; đồi phải thấp hơn và sườn thoải nên là Vùng B đứng trước Vùng C.","en":"High steep land (Area C) is a mountain; a hill is lower and gentler, so Area B comes before Area C."}},
            {"vi":"Vùng C → Vùng B → Vùng A","en":"Area C → Area B → Area A","loi":{"vi":"Thứ tự này đang xếp ngược từ núi xuống đồng bằng; đề hỏi bắt đầu từ đồng bằng (Vùng A) nhé.","en":"This order runs backward from mountain to plain; start with the flat plain (Area A)."}}],
          {"vi":"Đồng bằng rộng và bằng phẳng (Vùng A), đồi thấp đỉnh tròn sườn thoải (Vùng B), còn núi cao hơn hẳn và sườn dốc đứng (Vùng C).","en":"A plain is wide and flat (Area A), a hill is low with gentle slopes (Area B), and a mountain is high and steep (Area C)."},
          {"loai":"bang","cot":[{"vi":"Vùng đất","en":"Area"},{"vi":"Đặc điểm","en":"Features"}],"hang":[[{"vi":"Vùng A","en":"Area A"},{"vi":"Rộng, phẳng","en":"Wide, flat"}],[{"vi":"Vùng B","en":"Area B"},{"vi":"Thấp, thoải","en":"Low, gentle"}],[{"vi":"Vùng C","en":"Area C"},{"vi":"Cao, dốc đứng","en":"High, steep"}]],"alt":{"vi":"Bảng 3 vùng đất: Vùng A rộng phẳng, Vùng B thấp thoải, Vùng C cao dốc đứng","en":"Table of 3 areas: Area A wide flat, Area B low gentle, Area C high steep"}}),
        q("s3-mh-landforms-tt2", "s3-mountain-heights", 2,
          {"vi":"Xem bức ảnh chụp một nơi có cây xanh nhô cao nhưng bị cắt mất phần đỉnh và sườn, lại không ghi độ cao mét. Còn thiếu điều gì mới biết chắc đó là đồi hay núi?","en":"A photo shows a tree-covered rise, but the top, slopes, and height in metres are missing. What else is needed to tell if it is a hill or a mountain?"},
          {"vi":"Độ cao mét và dáng đỉnh tròn hay nhọn, sườn thoải hay dốc","en":"Height in metres plus peak shape and gentle or steep slopes"},
          [{"vi":"Màu lá của hàng cây xanh đang mọc ở dưới chân dốc","en":"The green shade of the trees growing near the bottom","loi":{"vi":"Cả đồi lẫn núi đều có cây xanh; muốn phân biệt cần biết độ cao, hình dáng đỉnh và độ dốc của sườn.","en":"Both hills and mountains have green trees; you need height, peak shape, and slope steepness."}},
            {"vi":"Không thiếu gì vì cứ nhô cao hơn mặt đường đều là núi","en":"Nothing is missing since anything rising above roads is a mountain","loi":{"vi":"Không phải chỗ nào nhô cao cũng là núi; đồi thấp hơn, đỉnh tròn sườn thoải, còn núi cao hơn và sườn dốc.","en":"Not every rise is a mountain; hills are lower with rounded tops and gentle slopes, unlike steep tall mountains."}},
            {"vi":"Tên con đường nhựa chạy ngang qua dưới chân bức ảnh","en":"The name of the paved road passing at the bottom","loi":{"vi":"Tên đường không cho biết dạng địa hình; cần độ cao mét cùng hình dáng đỉnh và sườn để phân biệt đồi với núi.","en":"A road's name does not identify landforms; check height in metres along with top and slope shape."}}],
          {"vi":"Để phân biệt đồi (thấp, đỉnh tròn, sườn thoải) với núi (cao hơn hẳn, đỉnh nhọn, sườn dốc), còn thiếu độ cao mét cùng hình dáng đỉnh và sườn.","en":"To distinguish a hill (low, rounded top, gentle slope) from a mountain (much taller, steeper slope), you need its height and top/slope shape."}),
        q("s3-pn-fair-tt1", "s3-plant-needs", 2,
          {"vi":"Sơ đồ bốn bước trồng hai chậu đậu ở lớp để thử xem cây có cần ánh sáng không có một bước làm sai. Bước nào sai và cần sửa thế nào?","en":"This four-step bean experiment testing if plants need light has one wrong step. Which step is wrong and how to fix it?"},
          {"vi":"Ô 3 sai, phải tưới nước đều như nhau cho cả hai chậu","en":"Box 3 is wrong; water both pots equally the same way"},
          [{"vi":"Ô 1 sai, nên dùng đất khác nhau cho mỗi chậu đậu","en":"Box 1 is wrong; use different soil in each bean pot","loi":{"vi":"Muốn thử công bằng chỉ được đổi đúng một điều kiện là ánh sáng, nên đất và chậu phải giống hệt nhau.","en":"A fair test changes only light, so keeping the soil and pots identical in box 1 is right."}},
            {"vi":"Ô 2 sai, cần đặt cả hai chậu cùng ngoài nắng như nhau","en":"Box 2 is wrong; place both pots in sunlight together","loi":{"vi":"Đang thử vai trò của ánh sáng nên phải để một chậu nắng và một chậu tối; con xem các ô còn lại nhé.","en":"Since you are testing light, one pot must get sun and one dark; check the other boxes."}},
            {"vi":"Ô 4 sai, chỉ cần đo chiều cao không cần xem màu lá","en":"Box 4 is wrong; measure height only without leaf colour","loi":{"vi":"Xem thêm màu lá giúp phát hiện cây vống yếu trong tối; con xem các ô còn lại nhé.","en":"Checking leaf colour catches weak pale sprouts in the dark; check the other boxes."}}],
          {"vi":"Thử công bằng chỉ đổi đúng một điều kiện (ánh sáng). Chỉ tưới Chậu 1 là đổi cả nước lẫn ánh sáng; cần sửa ô 3 thành tưới đều như nhau cho cả hai chậu.","en":"A fair test changes only one condition (light). Watering only Pot 1 changes water too; fix box 3 to water both pots equally."},
          {"loai":"day","o":[{"vi":"Gieo đậu cùng loại đất và chậu","en":"Plant beans in identical soil"},{"vi":"Đặt Chậu 1 nắng, Chậu 2 tối","en":"Put Pot 1 sun, Pot 2 dark"},{"vi":"Chỉ tưới nước đều cho Chậu 1","en":"Water only Pot 1 regularly"},{"vi":"Đo chiều cao và xem màu lá","en":"Measure height and leaf colour"}],"alt":{"vi":"Sơ đồ 4 bước: gieo đậu cùng loại đất chậu, đặt Chậu 1 nắng Chậu 2 tối, chỉ tưới nước đều cho Chậu 1, đo chiều cao và xem màu lá","en":"Four-step chain: same soil, Pot 1 in sun and Pot 2 in dark, water only Pot 1, measure height and leaf colour"}}),
        q("s3-pn-fair-tt2", "s3-plant-needs", 0,
          {"vi":"Để kiểm tra cây rau cải có cần chất khoáng trong đất không, bạn Mai trồng Chậu 1 bằng đất vườn, Chậu 2 bằng bông ướt, và tưới nước như nhau. Còn thiếu điều gì mới biết phép thử công bằng?","en":"To test if mustard greens need soil minerals, Mai plants Pot 1 in garden soil and Pot 2 on wet cotton with equal watering. What is missing to know the test is fair?"},
          {"vi":"Hai chậu có được đặt cùng chỗ ánh sáng như nhau không","en":"Whether both pots receive the same amount of sunlight"},
          [{"vi":"Chậu 1 có màu đỏ hay màu xanh ở bên ngoài thành chậu","en":"Whether Pot 1 is painted red or green on the outside","loi":{"vi":"Màu vỏ chậu không quyết định phép thử công bằng; hai chậu cần giống nhau về nước và ánh sáng, chỉ khác đất.","en":"Pot colour does not affect fairness; both pots must share the same water and light, differing only in soil."}},
            {"vi":"Không thiếu gì vì hai chậu đã tưới lượng nước như nhau","en":"Nothing is missing since both pots get equal water","loi":{"vi":"Nếu một chậu đặt ngoài nắng còn một chậu cất trong tối thì đã đổi hai điều kiện; cần chắc ánh sáng như nhau.","en":"If one pot sits in sun and the other in dark, two things changed; confirm both get equal light."}},
            {"vi":"Có tưới nước ngập đầy miệng chậu suốt cả ngày hay không","en":"Whether water overflows the pot rim all day long","loi":{"vi":"Đất ngập nước làm rễ thiếu không khí; điều cần kiểm tra để công bằng là cả hai chậu có cùng ánh sáng không.","en":"Flooded soil starves roots of air; to check fairness, verify both pots get the same sunlight."}}],
          {"vi":"Muốn thử riêng vai trò của đất (chất khoáng), mọi điều kiện khác như nước và ánh sáng phải giống nhau. Vì vậy còn thiếu thông tin hai chậu có cùng ánh sáng không.","en":"To test soil minerals alone, all other conditions—both water and sunlight—must match, so you need to check if both pots share equal light."}),
        q("s3-pn-table-tt1", "s3-plant-needs", 3,
          {"vi":"Biểu đồ ghi chiều cao giả sử của Chậu đậu A (đủ nắng, nước, đất, lá xanh đậm) qua các ngày đo. Từ Ngày 2 đến Ngày 10, cây đậu cao thêm bao nhiêu cm?","en":"The chart shows sample heights of Bean Pot A (sun, water, soil, dark green leaves) across days. From Day 2 to Day 10, how many cm did it grow?"},
          {"vi":"18 cm","en":"18 cm"},
          [{"vi":"9 cm","en":"9 cm","loi":{"vi":"Số 12 − 3 mới tính phần cây cao thêm từ Ngày 2 đến Ngày 6; đề hỏi đến Ngày 10 (21 cm) nhé.","en":"12 − 3 only covers growth from Day 2 to Day 6; check growth all the way to Day 10 (21 cm)."}},
            {"vi":"21 cm","en":"21 cm","loi":{"vi":"Số 21 cm là chiều cao ngày cuối; muốn biết cao thêm bao nhiêu cm từ Ngày 2 phải trừ đi 3 cm ban đầu.","en":"21 cm is the final height on Day 10; subtract the starting 3 cm on Day 2 to find growth."}},
            {"vi":"24 cm","en":"24 cm","loi":{"vi":"Số 21 + 3 đã cộng hai ngày đo thay vì trừ; lấy chiều cao Ngày 10 trừ chiều cao Ngày 2 nhé.","en":"21 + 3 adds both heights instead of subtracting; take Day 10 height minus Day 2 height."}}],
          {"vi":"Ngày 2 cây cao 3 cm, Ngày 10 cây cao 21 cm. Vậy từ Ngày 2 đến Ngày 10 cây cao thêm 21 − 3 = 18 cm.","en":"Pot A grew from 3 cm on Day 2 to 21 cm on Day 10, an increase of 21 − 3 = 18 cm."},
          {"loai":"cot","donVi":{"vi":"cm","en":"cm"},"vach":3,"cot":[{"nhan":{"vi":"Ngày 2","en":"Day 2"},"so":3},{"nhan":{"vi":"Ngày 6","en":"Day 6"},"so":12},{"nhan":{"vi":"Ngày 10","en":"Day 10"},"so":21}],"alt":{"vi":"Biểu đồ cột chiều cao Chậu đậu A: Ngày 2 là 3 cm, Ngày 6 là 12 cm, Ngày 10 là 21 cm","en":"Bar chart of Pot A height: Day 2 is 3 cm, Day 6 is 12 cm, Day 10 is 21 cm"}}),
        q("s3-pn-table-tt2", "s3-plant-needs", 1,
          {"vi":"Sau 8 ngày trồng đậu ở lớp, Chậu 1 (ngoài nắng) cao 15 cm, thân mập, lá xanh; Chậu 2 (trong tủ tối) cao 20 cm nhưng thân mảnh yếu, lá vàng (giả sử). Chậu nào khoẻ hơn và vì sao?","en":"After 8 days, Pot 1 (in sun) is 15 cm with thick stems and green leaves; Pot 2 (in a dark cabinet) is 20 cm with thin weak stems and yellow leaves (sample). Which pot is healthier and why?"},
          {"vi":"Chậu 1 khoẻ hơn vì đủ nắng nên thân mập, lá xanh","en":"Pot 1 is healthier because sunlight keeps stems thick and green"},
          [{"vi":"Chậu 2 khoẻ hơn vì cao 20 cm lớn hơn 15 cm","en":"Pot 2 is healthier because 20 cm is taller than 15 cm","loi":{"vi":"Không chỉ nhìn chiều cao; Chậu 2 thiếu nắng nên bị vống lên cao nhưng thân mảnh, lá vàng và rất yếu.","en":"Height alone is not health; Pot 2 stretched tall in the dark with thin, pale, weak stems."}},
            {"vi":"Hai chậu khoẻ ngang nhau vì đều trồng đủ 8 ngày","en":"Both pots are equally healthy since both grew for 8 days","loi":{"vi":"Tuy trồng cùng 8 ngày nhưng Chậu 1 có nắng nên thân mập, lá xanh, còn Chậu 2 thiếu sáng bị yếu vàng.","en":"Both grew 8 days, yet Pot 1 has thick green growth from sunlight while Pot 2 is pale and weak."}},
            {"vi":"Chậu 2 khoẻ hơn vì trồng trong tủ tối lá càng vàng càng tốt","en":"Pot 2 is healthier because yellowing leaves show strong growth","loi":{"vi":"Lá xanh đón ánh sáng tạo thức ăn mới là cây khoẻ; lá vàng, thân mảnh là dấu hiệu cây thiếu ánh sáng.","en":"Green leaves use sunlight to make food; yellow leaves and thin stems signal a lack of light."}}],
          {"vi":"Chậu 2 thiếu ánh sáng nên mọc vống lên 20 cm nhưng thân mảnh, lá vàng (yếu). Chậu 1 đủ nắng nên thân mập, lá xanh và khoẻ hơn.","en":"Pot 2 stretched to 20 cm in the dark but is pale and weak. Pot 1 gets sunlight, growing thick stems and healthy green leaves."})
      ]
    },
    {
      id: "tnxh3-ud-o-nha", title: {"vi":"TNXH 3 · Bữa sáng, thú nuôi và an toàn ở nhà trong đời thực","en":"Science 3 · Breakfast, pets and home safety in real life"}, goal: GOAL,
      levels: [
        lv("s3-rc-read", "Đọc thước, đổi ra mm", "Reading a ruler in mm"),
        lv("s3-rc-react", "Mắt, não và tay phản ứng", "Eyes, brain and hand reacting"),
        lv("s3-bb-money", "Tiền bữa sáng và tiền thừa", "Breakfast cost and change"),
        lv("s3-bb-groups", "Bữa sáng đủ nhóm chất", "A balanced breakfast"),
        lv("s3-pf-diet", "Con vật ăn gì", "What animals eat"),
        lv("s3-pf-grams", "Lượng thức ăn của thú cưng", "How much pets eat"),
        lv("s3-fs-hazard", "Nguy cơ cháy trong nhà", "Fire hazards at home"),
        lv("s3-fs-escape", "Thoát nạn khi có khói", "Escaping smoke"),
        lv("s3-hh-mosquito", "Nước đọng và muỗi", "Standing water and mosquitoes"),
        lv("s3-hh-clean", "Phân loại rác, rửa tay", "Sorting rubbish, washing hands")
      ],
      questions: [
        q("s3-rc-read-tt1", "s3-ruler-catch", 1,
          {"vi":"Hình thước cm ghi vạch bắt thước của bé Trâm lúc tỉnh táo (đặt ngón tay ở vạch 0 cm, giả sử). So với lượt trước rơi 95 mm, lượt này Trâm bắt ở mấy mm và nhanh hơn hay chậm hơn?","en":"The ruler shows Tram's catch mark while alert (starting at 0 cm, sample). Compared with 95 mm earlier, how many mm is this catch, and is it faster or slower?"},
          {"vi":"75 mm và nhanh hơn lượt trước","en":"75 mm and faster than before"},
          [{"vi":"75 mm và chậm hơn lượt trước","en":"75 mm and slower than before","loi":{"vi":"Đổi 7 cm 5 mm đúng rồi, nhưng số mm nhỏ hơn nghĩa là thước mới rơi đoạn ngắn đã bắt kịp nên nhanh hơn.","en":"Converting 7 cm 5 mm is right, yet fewer mm means the ruler fell less before being caught, so it is faster."}},
            {"vi":"12 mm và nhanh hơn lượt trước","en":"12 mm and faster than before","loi":{"vi":"Số 7 + 5 quên đổi 7 cm thành 70 mm trước khi cộng 5 mm; mỗi 1 cm bằng 10 mm nhé.","en":"7 + 5 skips converting 7 cm to 70 mm before adding 5 mm; remember 1 cm equals 10 mm."}},
            {"vi":"70 mm và nhanh hơn lượt trước","en":"70 mm and faster than before","loi":{"vi":"Số 70 mm mới tính phần 7 cm mà bỏ quên 5 mm lẻ ở vạch giữa 7 và 8; con cộng thêm 5 mm nhé.","en":"70 mm counts only 7 cm and drops the extra 5 mm halfway past 7; add those 5 mm too."}}],
          {"vi":"Thước chỉ 7 cm 5 mm = 70 mm + 5 mm = 75 mm. Vì 75 mm nhỏ hơn 95 mm nên thước rơi ngắn hơn, chứng tỏ lượt này Trâm phản ứng nhanh hơn.","en":"The mark is 7 cm 5 mm = 75 mm. Because 75 mm is shorter than 95 mm, Tram caught the ruler sooner and reacted faster."},
          {"loai":"thuoc","dai":10,"tu":0,"den":7.5,"nhan":{"vi":"Vạch bắt của Trâm","en":"Tram's catch"},"alt":{"vi":"Thước 10 cm đo đoạn rơi của Trâm nằm từ vạch 0 cm đến vạch 7 cm 5 mm","en":"A 10 cm ruler showing Tram's drop from 0 cm to 7 cm 5 mm"}}),
        q("s3-rc-read-tt2", "s3-ruler-catch", 3,
          {"vi":"Bé Khánh để ngón tay ở vạch 1 cm thay vì vạch 0, rồi bắt được thước ở vạch 9 cm 5 mm (giả sử). Thước dài 12 cm. Đoạn thước đã rơi dài mấy mm?","en":"Khanh starts with fingers at the 1 cm mark instead of 0, then catches the ruler at 9 cm 5 mm (sample). The ruler is 12 cm long. How many mm did it drop?"},
          {"vi":"85 mm","en":"85 mm"},
          [{"vi":"95 mm","en":"95 mm","loi":{"vi":"Số 95 mm đọc thẳng vạch cuối như thể đo từ 0 cm; đoạn này bắt đầu ở vạch 1 cm (10 mm) nên phải trừ 10 mm.","en":"95 mm reads the end mark as if starting at 0 cm; subtract 10 mm because it begins at 1 cm."}},
            {"vi":"105 mm","en":"105 mm","loi":{"vi":"Số 95 + 10 đã cộng thêm vạch đầu 1 cm thay vì trừ đi; con lấy 95 mm trừ 10 mm để ra độ dài thật nhé.","en":"95 + 10 adds the starting 1 cm instead of subtracting it; subtract 10 mm from 95 mm."}},
            {"vi":"120 mm","en":"120 mm","loi":{"vi":"Số 120 mm là chiều dài cả cây thước 12 cm (dữ kiện thừa); con chỉ tính đoạn từ vạch 1 cm đến 9 cm 5 mm thôi.","en":"120 mm is the whole 12 cm ruler (extra data); find only the span from 1 cm to 9 cm 5 mm."}}],
          {"vi":"Đoạn rơi từ 1 cm (10 mm) đến 9 cm 5 mm (95 mm) dài 95 − 10 = 85 mm (thước 12 cm là dữ kiện thừa).","en":"From 1 cm (10 mm) to 9 cm 5 mm (95 mm) is 95 − 10 = 85 mm (the 12 cm length is extra)."},
          {"loai":"thuoc","dai":12,"tu":1,"den":9.5,"nhan":{"vi":"Đoạn rơi của Khánh","en":"Khanh's drop"},"alt":{"vi":"Thước 12 cm đo đoạn rơi của Khánh nằm từ vạch 1 cm đến vạch 9 cm 5 mm","en":"A 12 cm ruler showing Khanh's drop from 1 cm to 9 cm 5 mm"}}),
        q("s3-rc-react-tt1", "s3-ruler-catch", 0,
          {"vi":"Sơ đồ bốn bước chơi trò bắt thước đo tốc độ phản ứng cùng bạn có một bước làm sai khiến kết quả không công bằng. Bước nào sai và cần sửa thế nào?","en":"This four-step ruler-catch test with a friend has one wrong step that makes the result unfair. Which step is wrong and how to fix it?"},
          {"vi":"Ô 2 sai, cần thả thước bất ngờ không hô đếm trước","en":"Box 2 is wrong; drop the ruler suddenly without counting"},
          [{"vi":"Ô 1 sai, nên đặt ngón tay sẵn ở vạch 10 cm","en":"Box 1 is wrong; hold fingers at the 10 cm mark","loi":{"vi":"Đặt ngón tay ở vạch 0 cm là đúng để đọc ngay đoạn thước rơi; con xem các ô còn lại nhé.","en":"Starting at 0 cm is right so you read the drop directly; check the other boxes."}},
            {"vi":"Ô 3 sai, vì tay tự bóp thước không cần tới bộ não","en":"Box 3 is wrong; the hand catches without the brain","loi":{"vi":"Mắt thấy thước rơi, truyền tin về não để não gửi lệnh xuống cơ tay bóp lại là đúng đường thần kinh.","en":"Eyes send signals to the brain, which orders the hand to catch—that pathway in box 3 is right."}},
            {"vi":"Ô 4 sai, chỉ cần đọc cm và bỏ qua phần mm lẻ","en":"Box 4 is wrong; read only cm and skip extra mm","loi":{"vi":"Đọc đủ cả cm và mm giúp so chính xác các lượt sát nhau; con xem các ô còn lại nhé.","en":"Reading both cm and mm keeps close results accurate; check the other boxes."}}],
          {"vi":"Nếu hô \"1, 2, 3\" trước thì người bắt sẽ đoán trước thời điểm thả khiến kết quả bị lệch. Cần sửa ô 2 thành thả thước bất ngờ.","en":"Counting aloud lets the catcher guess the drop time, skewing the test. Fix box 2 by dropping the ruler unexpectedly."},
          {"loai":"day","o":[{"vi":"Đặt ngón tay ở vạch 0 cm","en":"Hold fingers at 0 cm mark"},{"vi":"Bạn hô 1, 2, 3 rồi thả","en":"Friend counts 1, 2, 3 to drop"},{"vi":"Mắt nhìn thấy, não lệnh tay bóp","en":"Eyes see, brain tells hand"},{"vi":"Đọc đúng cả cm và mm","en":"Read both cm and mm marks"}],"alt":{"vi":"Sơ đồ 4 bước: đặt ngón tay ở vạch 0 cm, bạn hô to 1 2 3 rồi thả, mắt nhìn thấy não lệnh tay bóp, đọc đúng cả cm và mm","en":"Four-step chain: fingers at 0 cm, friend counts 1 2 3 to drop, eyes see brain tells hand, read cm and mm"}}),
        q("s3-rc-react-tt2", "s3-ruler-catch", 2,
          {"vi":"Buổi sáng ngủ đủ giấc, bé Vy bắt thước ở vạch 118 mm; tối muộn buồn ngủ, Vy bắt ở vạch 174 mm (giả sử). Vì sao buổi tối vạch bắt lại dài hơn?","en":"After a full night's sleep, Vy catches the ruler at 118 mm; late at night while sleepy, she catches it at 174 mm (sample). Why is the nighttime mark longer?"},
          {"vi":"Khi buồn ngủ não xử lí tin và ra lệnh chậm hơn","en":"When sleepy, the brain processes signals and orders more slowly"},
          [{"vi":"Buổi tối chiếc thước nhựa tự nặng hơn nên rơi nhanh hơn","en":"At night the plastic ruler becomes heavier and falls faster","loi":{"vi":"Chiếc thước không tự nặng lên vào buổi tối; chính cơ thể mệt và buồn ngủ làm bộ não phản ứng chậm lại.","en":"The ruler's weight does not change at night; sleepiness slows how fast the brain reacts."}},
            {"vi":"Buổi tối Vy phản ứng nhanh hơn vì 174 mm lớn hơn 118 mm","en":"Vy reacted faster at night since 174 mm is larger than 118 mm","loi":{"vi":"Số mm lớn hơn nghĩa là thước kịp rơi dài hơn trước khi tay bóp, tức là phản ứng chậm hơn chứ không nhanh hơn.","en":"A larger mm mark means the ruler fell farther before being caught, showing a slower reaction."}},
            {"vi":"Buổi tối vạch chia mm trên thước bị dãn dài ra nhiều hơn","en":"At night the millimetre marks on the ruler stretch farther apart","loi":{"vi":"Các vạch trên thước không tự dãn ra; vạch dài hơn là do não mệt nên gửi lệnh xuống tay chậm hơn.","en":"Ruler markings do not stretch; the longer drop happens because a tired brain sends signals slower."}}],
          {"vi":"Khi buồn ngủ, bộ não xử lí tín hiệu từ mắt và gửi lệnh xuống tay chậm hơn nên thước rơi được đoạn dài hơn (174 mm so với 118 mm).","en":"Sleepiness slows the brain's signal processing and hand command, so the ruler drops farther (174 mm vs 118 mm) before being caught."}),
        q("s3-bb-money-tt1", "s3-breakfast-budget", 2,
          {"vi":"Nhìn bảng giá căng tin (giả sử). Bé mua suất đủ 3 nhóm chất gồm Xôi đỗ xanh, Sữa tươi và Quả táo rồi đưa cô bán hàng 40 000 đồng. Tiền thừa cô trả lại là bao nhiêu?","en":"From the canteen price table (sample), a child buys a balanced meal of Sticky rice, Fresh milk, and Apple, paying 40000 VND. How much change should they get back?"},
          {"vi":"12 000 đồng","en":"12000 VND"},
          [{"vi":"28 000 đồng","en":"28000 VND","loi":{"vi":"Số 13 000 + 9 000 + 6 000 mới là tổng tiền ba món đã mua; con lấy 40 000 trừ tổng đó để ra tiền thừa nhé.","en":"13000 + 9000 + 6000 is the total cost; subtract it from 40000 VND to find the change."}},
            {"vi":"5 000 đồng","en":"5000 VND","loi":{"vi":"Số này đã cộng luôn gói Bim bim 7 000 đ (dữ kiện thừa, bé không mua); con chỉ cộng đúng ba món đã chọn thôi.","en":"This includes the 7000 VND chips (extra item not bought); add only the three chosen items."}},
            {"vi":"22 000 đồng","en":"22000 VND","loi":{"vi":"Khi trừ 40 000 − 28 000, hàng nghìn mượn 1 chục nghìn nên 3 trừ 2 còn 1 chục nghìn; con đặt tính lại nhé.","en":"When subtracting 40000 − 28000, borrowing 1 ten-thousand leaves 3 − 2 = 1; recheck the subtraction."}}],
          {"vi":"Tổng ba món là 13 000 + 9 000 + 6 000 = 28 000 đồng (Bim bim là dữ kiện thừa). Tiền thừa cô trả lại là 40 000 − 28 000 = 12 000 đồng.","en":"The three items cost 13000 + 9000 + 6000 = 28000 VND (chips are extra). Change back is 40000 − 28000 = 12000 VND."},
          {"loai":"bang","cot":[{"vi":"Món ăn","en":"Item"},{"vi":"Giá tiền","en":"Price"}],"hang":[[{"vi":"Xôi đỗ xanh","en":"Sticky rice"},"13 000 đ"],[{"vi":"Sữa tươi","en":"Fresh milk"},"9 000 đ"],[{"vi":"Quả táo","en":"Apple"},"6 000 đ"],[{"vi":"Bim bim","en":"Chips"},"7 000 đ"]],"alt":{"vi":"Bảng giá căng tin: Xôi đỗ xanh 13 000 đ, Sữa tươi 9 000 đ, Quả táo 6 000 đ, Bim bim 7 000 đ","en":"Canteen prices: Sticky rice 13000, Fresh milk 9000, Apple 6000, Chips 7000 VND"}}),
        q("s3-bb-money-tt2", "s3-breakfast-budget", 0,
          {"vi":"Cuối tuần đi ăn sáng cùng bố mẹ, suất ăn đủ chất gồm Phở gà nhỏ 21 000 đồng, Sữa hạt 7 000 đồng và Quả chuối 4 000 đồng (giả sử). Đưa tờ 50 000 đồng thì tiền thừa là bao nhiêu?","en":"A balanced weekend breakfast costs 21000 VND for small pho, 7000 VND for nut milk, and 4000 VND for a banana (sample). Paying with 50000 VND, what is the change?"},
          {"vi":"18 000 đồng","en":"18000 VND"},
          [{"vi":"32 000 đồng","en":"32000 VND","loi":{"vi":"Số 21 000 + 7 000 + 4 000 mới là tổng tiền ba món; con lấy tờ tiền 50 000 đồng trừ đi tổng đó nhé.","en":"21000 + 7000 + 4000 is the meal total; subtract it from 50000 VND to find the change."}},
            {"vi":"28 000 đồng","en":"28000 VND","loi":{"vi":"Khi tính 50 000 − 32 000, hàng nghìn mượn 1 chục nghìn nên 4 trừ 3 còn 1 chục nghìn; con trừ lại cẩn thận nhé.","en":"In 50000 − 32000, borrowing leaves 4 − 3 = 1 ten-thousand, not 2; recheck your subtraction."}},
            {"vi":"22 000 đồng","en":"22000 VND","loi":{"vi":"Số 50 000 − 28 000 đã quên cộng quả chuối 4 000 đồng vào tổng tiền; con cộng đủ cả ba món trước khi trừ nhé.","en":"50000 − 28000 skips the 4000 VND banana; add all three items before subtracting from 50000 VND."}}],
          {"vi":"Tổng ba món đủ bột đường, đạm và trái cây là 21 000 + 7 000 + 4 000 = 32 000 đồng. Tiền thừa là 50 000 − 32 000 = 18 000 đồng.","en":"The three items total 21000 + 7000 + 4000 = 32000 VND. Change from 50000 VND is 50000 − 32000 = 18000 VND."}),
        q("s3-bb-groups-tt1", "s3-breakfast-budget", 3,
          {"vi":"Có 35 000 đồng và bảng giá bữa sáng (giả sử). Chọn suất ăn nào vừa đủ 3 nhóm chất tốt cho tiêu hoá vừa không vượt 35 000 đồng?","en":"With 35000 VND and the breakfast menu (sample), which meal has all 3 nutrient groups for healthy digestion and stays within 35000 VND?"},
          {"vi":"Cháo yến mạch + Sữa tươi + Quả quýt","en":"Oatmeal + Fresh milk + Tangerine"},
          [{"vi":"Cháo yến mạch + Nước ngọt + Quả quýt","en":"Oatmeal + Soda + Tangerine","loi":{"vi":"Nước ngọt nhiều đường không thay thế được sữa tươi giàu đạm và canxi, dù giá hai món bằng nhau.","en":"Sugary soda cannot replace fresh milk's protein and calcium, even though both cost the same."}},
            {"vi":"Hai bát Cháo yến mạch + Quả quýt","en":"Two bowls of Oatmeal + Tangerine","loi":{"vi":"Suất này hết 18 000 + 18 000 + 5 000 = 41 000 đồng, vượt quá số tiền 35 000 đồng con đang có.","en":"This totals 18000 + 18000 + 5000 = 41000 VND, which exceeds your 35000 VND budget."}},
            {"vi":"Sữa tươi + Nước ngọt + Quả quýt","en":"Fresh milk + Soda + Tangerine","loi":{"vi":"Suất này thiếu nhóm chất bột đường giúp no lâu và lại có nước ngọt nhiều đường không tốt cho buổi sáng.","en":"This misses starch energy for morning fullness and includes sugary soda instead of a main dish."}}],
          {"vi":"Cháo yến mạch + Sữa tươi + Quả quýt cung cấp đủ bột đường, đạm và vitamin, với tổng tiền 18 000 + 8 000 + 5 000 = 31 000 đồng (dư 4 000 đồng).","en":"Oatmeal, fresh milk, and tangerine supply carbs, protein, and vitamins for 18000 + 8000 + 5000 = 31000 VND, within budget."},
          {"loai":"bang","cot":[{"vi":"Món ăn","en":"Item"},{"vi":"Giá tiền","en":"Price"}],"hang":[[{"vi":"Cháo yến mạch","en":"Oatmeal"},"18 000 đ"],[{"vi":"Sữa tươi","en":"Fresh milk"},"8 000 đ"],[{"vi":"Quả quýt","en":"Tangerine"},"5 000 đ"],[{"vi":"Nước ngọt","en":"Soda"},"8 000 đ"]],"alt":{"vi":"Bảng giá: Cháo yến mạch 18 000 đ, Sữa tươi 8 000 đ, Quả quýt 5 000 đ, Nước ngọt 8 000 đ","en":"Prices: Oatmeal 18000, Fresh milk 8000, Tangerine 5000, Soda 8000 VND"}}),
        q("s3-bb-groups-tt2", "s3-breakfast-budget", 1,
          {"vi":"Có 25 000 đồng, bé đã chọn bánh bao 11 000 đồng và quả cam 5 000 đồng (giả sử), muốn mua thêm sữa tươi cho đủ 3 nhóm chất. Còn thiếu điều gì mới biết có đủ tiền không?","en":"With 25000 VND, a child picks an 11000 VND bun and a 5000 VND orange (sample), and wants to add fresh milk for 3 nutrient groups. What is missing to know if there is enough money?"},
          {"vi":"Giá tiền của một hộp sữa tươi không đường","en":"The price of one carton of unsweetened fresh milk"},
          [{"vi":"Số tiền bé còn lại sau khi mua bánh bao và cam","en":"How much money stays after buying the bun and orange","loi":{"vi":"Tiền còn lại ta đã tính được ngay (25 000 − 16 000 = 9 000 đồng); thứ chưa biết là giá hộp sữa tươi.","en":"Remaining money is already known (25000 − 16000 = 9000 VND); what is missing is the milk's price."}},
            {"vi":"Giá tiền một lon nước ngọt có ga để mua thay sữa","en":"The price of a can of soda to buy instead of milk","loi":{"vi":"Nước ngọt nhiều đường không thay thế được sữa tươi; con cần biết giá hộp sữa tươi để so với 9 000 đồng còn lại.","en":"Soda cannot replace milk; you need the fresh milk's price to compare with the remaining 9000 VND."}},
            {"vi":"Màu vỏ hộp của loại sữa tươi bán ở căng tin","en":"The carton colour of the fresh milk sold at the canteen","loi":{"vi":"Màu vỏ hộp không cho biết có đủ 9 000 đồng trả hay không; điều còn thiếu là giá tiền hộp sữa.","en":"Carton colour does not show whether 9000 VND is enough; you need the milk's price."}}],
          {"vi":"Mua bánh bao và cam hết 11 000 + 5 000 = 16 000 đồng, còn dư 9 000 đồng. Vì vậy còn thiếu giá hộp sữa tươi để so xem có nhỏ hơn hay bằng 9 000 đồng không.","en":"Bun and orange cost 16000 VND, leaving 9000 VND. You still need the milk's price to see if 9000 VND covers it."}),
        q("s3-pf-diet-tt1", "s3-pet-food", 1,
          {"vi":"Nhìn bảng thức ăn quen thuộc của một số vật nuôi. Nhóm con vật nào ăn cả thực vật lẫn động vật?","en":"From the pet food table, which pair of animals eats both plants and animals?"},
          {"vi":"Gà và Vịt","en":"Chicken and Duck"},
          [{"vi":"Thỏ và Mèo","en":"Rabbit and Cat","loi":{"vi":"Thỏ chỉ ăn thực vật (cỏ khô, rau), còn mèo ăn động vật (cá, thịt); không con nào ăn cả hai nhóm.","en":"Rabbits eat only plants and cats eat meat; neither animal eats both plant and animal foods."}},
            {"vi":"Thỏ và Gà","en":"Rabbit and Chicken","loi":{"vi":"Gà ăn cả thóc lẫn giun, nhưng thỏ là loài ăn thực vật (chủ yếu cỏ khô và rau), không ăn thịt.","en":"Chickens eat grain and worms, but rabbits eat only plants like hay and greens, not animals."}},
            {"vi":"Mèo và Vịt","en":"Cat and Duck","loi":{"vi":"Vịt ăn cả cám lẫn ốc nhỏ, nhưng mèo là động vật ăn thịt (cá, thịt), không phải nhóm ăn cả hai.","en":"Ducks eat bran and snails, but cats are meat-eaters and do not belong to the both-foods group."}}],
          {"vi":"Gà ăn thóc (thực vật) và giun (động vật); vịt ăn cám (thực vật) và ốc nhỏ (động vật). Cả gà và vịt đều ăn cả hai nhóm.","en":"Chickens eat grain (plant) and worms (animal), and ducks eat bran (plant) and snails (animal), so both eat plants and animals."},
          {"loai":"bang","cot":[{"vi":"Con vật","en":"Animal"},{"vi":"Thức ăn chính","en":"Main food"}],"hang":[[{"vi":"Thỏ","en":"Rabbit"},{"vi":"Cỏ khô, rau","en":"Hay, greens"}],[{"vi":"Mèo","en":"Cat"},{"vi":"Cá, thịt nạc","en":"Fish, meat"}],[{"vi":"Gà","en":"Chicken"},{"vi":"Thóc, giun","en":"Grain, worms"}],[{"vi":"Vịt","en":"Duck"},{"vi":"Cám, ốc nhỏ","en":"Bran, snails"}]],"alt":{"vi":"Bảng thức ăn vật nuôi: Thỏ ăn cỏ khô rau, Mèo ăn cá thịt nạc, Gà ăn thóc giun, Vịt ăn cám ốc nhỏ","en":"Pet food table: Rabbit eats hay and greens, Cat eats fish and meat, Chicken eats grain and worms, Duck eats bran and snails"}}),
        q("s3-pf-diet-tt2", "s3-pet-food", 3,
          {"vi":"Khi chăm thú cưng ở nhà, bạn Nam cho mèo ăn mẩu sô-cô-la ngọt rồi kéo đuôi lúc mèo đang ăn cá. Bạn Nam làm sai ở đâu?","en":"While caring for a pet cat, Nam feeds it sweet chocolate and pulls its tail while it eats fish. What did Nam do wrong?"},
          {"vi":"Cho mèo ăn sô-cô-la có hại và trêu mèo lúc đang ăn","en":"Giving harmful chocolate and teasing the cat while it eats"},
          [{"vi":"Chỉ sai ở việc cho ăn cá, còn sô-cô-la mèo ăn được","en":"Only feeding fish is wrong; chocolate is safe for cats","loi":{"vi":"Cá bỏ xương phù hợp với mèo, còn sô-cô-la gây hại cho mèo và trêu khi con vật đang ăn rất dễ bị cào cắn.","en":"Boneless fish suits cats, whereas chocolate harms them and teasing an eating pet risks scratches or bites."}},
            {"vi":"Chỉ sai ở việc kéo đuôi, còn sô-cô-la thì ăn bình thường","en":"Only pulling its tail is wrong; chocolate is fine","loi":{"vi":"Ngoài việc không trêu con vật đang ăn, sô-cô-la cũng là thức ăn có hại mà tuyệt đối không cho chó mèo ăn.","en":"Besides not teasing an eating pet, chocolate is harmful and must never be given to dogs or cats."}},
            {"vi":"Không làm sai vì mèo thích đồ ngọt và thích đùa giỡn","en":"Nothing is wrong since cats enjoy sweets and rough play","loi":{"vi":"Sô-cô-la có hại cho thú cưng, và trêu chọc khi con vật đang ăn có thể khiến nó giật mình cào hoặc cắn.","en":"Chocolate harms pets, and teasing an animal while eating can startle it into scratching or biting."}}],
          {"vi":"Không cho thú cưng ăn sô-cô-la, đồ mặn hay xương nhỏ sắc, và không trêu chọc con vật khi đang ăn để tránh bị cào cắn.","en":"Never feed pets chocolate, salty foods, or sharp small bones, and never tease them while eating to avoid bites or scratches."}),
        q("s3-pf-grams-tt1", "s3-pet-food", 0,
          {"vi":"Nhìn bảng lượng hạt ăn mỗi ngày (giả sử). Nhà bé có túi hạt cho chó nặng 1 kg và cho chó con ăn đều 6 ngày. Trong túi còn bao nhiêu gam hạt?","en":"From the daily pet kibble table (sample), a family has a 1 kg puppy food bag and feeds the puppy evenly for 6 days. How many grams remain?"},
          {"vi":"340 g","en":"340 g"},
          [{"vi":"660 g","en":"660 g","loi":{"vi":"Số 110 × 6 = 660 g mới là lượng hạt chó ăn trong 6 ngày; lấy 1 000 g trừ phần đó để ra lượng còn lại nhé.","en":"110 × 6 = 660 g is the amount eaten in 6 days; subtract it from 1000 g to find what remains."}},
            {"vi":"890 g","en":"890 g","loi":{"vi":"Số 1 000 − 110 mới trừ phần ăn của 1 ngày; chó con ăn đều trong 6 ngày nên cần nhân 110 × 6 trước khi trừ.","en":"1000 − 110 subtracts only 1 day; multiply 110 × 6 days first before subtracting from 1000 g."}},
            {"vi":"440 g","en":"440 g","loi":{"vi":"Khi trừ 1 000 − 660, hàng chục mượn 1 trăm nên ở hàng trăm còn 9 − 6 = 3; con đặt tính lại nhé.","en":"In 1000 − 660, borrowing for the tens leaves 9 − 6 = 3 in the hundreds place; recheck the subtraction."}}],
          {"vi":"Đổi 1 kg = 1 000 g. Trong 6 ngày chó con ăn 110 × 6 = 660 g (Mèo con và Thỏ là dữ kiện thừa). Túi còn lại 1 000 − 660 = 340 g.","en":"Convert 1 kg = 1000 g. In 6 days the puppy eats 110 × 6 = 660 g (kitten and rabbit are extra). Remaining: 1000 − 660 = 340 g."},
          {"loai":"bang","cot":[{"vi":"Vật nuôi","en":"Pet"},{"vi":"Mỗi ngày ăn","en":"Daily food"}],"hang":[[{"vi":"Chó con","en":"Puppy"},"110 g"],[{"vi":"Mèo con","en":"Kitten"},"65 g"],[{"vi":"Thỏ","en":"Rabbit"},"85 g"]],"alt":{"vi":"Bảng lượng thức ăn mỗi ngày: Chó con 110 g, Mèo con 65 g, Thỏ 85 g","en":"Daily pet food table: Puppy 110 g, Kitten 65 g, Rabbit 85 g"}}),
        q("s3-pf-grams-tt2", "s3-pet-food", 2,
          {"vi":"Cả nhà về quê 5 ngày, nhờ bác hàng xóm cho mèo ăn mỗi ngày 75 g hạt (giả sử). Trong túi còn 400 g hạt. Số hạt đó có đủ không?","en":"The family is away for 5 days and a neighbour feeds the cat 75 g of kibble a day (sample). The bag has 400 g left. Is that enough?"},
          {"vi":"Đủ, còn dư 25 g","en":"Yes, with 25 g left over"},
          [{"vi":"Không đủ, thiếu 25 g","en":"No, it is 25 g short","loi":{"vi":"Hiệu 25 g thì đúng, nhưng con so lại xem số hạt trong túi hay số hạt mèo cần lớn hơn.","en":"The difference of 25 g is right, but compare again: is the bag or the need larger?"}},
            {"vi":"Đủ, còn dư 325 g","en":"Yes, with 325 g left over","loi":{"vi":"Số 400 − 75 mới tính một ngày; con tính lượng hạt cho cả chuyến đi trước.","en":"400 − 75 covers only one day; first find the amount for the whole trip."}},
            {"vi":"Đủ, còn dư 100 g","en":"Yes, with 100 g left over","loi":{"vi":"Số này ra từ 75 × 4 = 300, thiếu mất một ngày; con đếm lại số ngày nhé.","en":"This comes from 75 × 4 = 300, which misses one day; count the days again."}}],
          {"vi":"Năm ngày mèo cần 75 × 5 = 375 g. Trong túi có 400 g, nhiều hơn 375 g nên đủ, còn dư 400 − 375 = 25 g.","en":"Five days need 75 × 5 = 375 g. The bag has 400 g, more than 375 g, so it is enough, with 400 − 375 = 25 g left."}),
        q("s3-fs-hazard-tt1", "s3-fire-safety", 2,
          {"vi":"Nhìn bảng các đồ vật đang đặt cạnh nhau trong nhà. Chỗ nào dễ gây cháy nhất khi bật thiết bị?","en":"From the table of items placed next to each other at home, which spot is most likely to start a fire when turned on?"},
          {"vi":"Phòng ngủ có máy sưởi đặt sát rèm vải","en":"The bedroom with a heater next to curtains"},
          [{"vi":"Phòng bếp có bếp đã tắt đặt cạnh nồi","en":"The kitchen with an off stove and pot","loi":{"vi":"Bếp đã tắt không sinh nhiệt và nồi kim loại chịu nhiệt tốt; chỗ nguy hiểm là máy sưởi nóng đặt sát rèm dễ bén lửa.","en":"An off stove produces no heat and a metal pot resists heat; a hot heater touching fabric curtains is the fire risk."}},
            {"vi":"Phòng khách có bàn gỗ đặt cạnh ghế","en":"The living room with a table and chair","loi":{"vi":"Gỗ cháy được khi có nguồn nhiệt nhưng bàn ghế không tự phát nhiệt; máy sưởi đang bật sát rèm vải mới dễ gây cháy.","en":"Wood needs a heat source to ignite; a turned-on heater right next to fabric curtains is the real hazard."}},
            {"vi":"Phòng tắm có xà phòng đặt cạnh ca nhựa","en":"The bathroom with soap next to a mug","loi":{"vi":"Xà phòng và ca nhựa không có nguồn nhiệt; con tìm chỗ có thiết bị toả nhiệt đặt gần đồ vải dễ cháy nhé.","en":"Soap and a mug have no heat source; look for a hot appliance placed next to flammable fabric."}}],
          {"vi":"Máy sưởi toả nhiệt mạnh, nếu đặt sát rèm vải rất dễ làm rèm nóng lên và bén lửa gây cháy.","en":"A heater gives off intense heat, so placing it next to fabric curtains can easily ignite them and cause a fire."},
          {"loai":"bang","cot":[{"vi":"Phòng","en":"Room"},{"vi":"Đồ để cạnh","en":"Nearby items"}],"hang":[[{"vi":"Phòng bếp","en":"Kitchen"},{"vi":"Bếp tắt, nồi","en":"Off stove, pot"}],[{"vi":"Phòng ngủ","en":"Bedroom"},{"vi":"Máy sưởi, rèm","en":"Heater, drape"}],[{"vi":"Phòng khách","en":"Living room"},{"vi":"Bàn gỗ, ghế","en":"Table, chair"}],[{"vi":"Phòng tắm","en":"Bathroom"},{"vi":"Xà phòng, ca","en":"Soap, mug"}]],"alt":{"vi":"Bảng đồ đặt cạnh nhau: Phòng bếp có bếp tắt và nồi, Phòng ngủ có máy sưởi và rèm, Phòng khách có bàn gỗ và ghế, Phòng tắm có xà phòng và ca","en":"Table of nearby items: Kitchen off stove and pot, Bedroom heater and drape, Living room table and chair, Bathroom soap and mug"}}),
        q("s3-fs-hazard-tt2", "s3-fire-safety", 0,
          {"vi":"Tối mất điện, bạn Minh thắp nến đặt sát chồng sách báo và rèm cửa rồi sang phòng khác chơi. Bạn Minh làm sai ở đâu?","en":"During a power outage, Minh lights a candle right next to books and curtains, then leaves to play in another room. What did Minh do wrong?"},
          {"vi":"Đặt nến cháy gần giấy, rèm dễ cháy và bỏ đi không trông","en":"Placing a lit candle near paper and drapes and leaving it"},
          [{"vi":"Đặt nến thấp quá khiến ánh sáng không soi rõ cả căn phòng","en":"Placing the candle too low to light the whole room","loi":{"vi":"Mối nguy không phải độ sáng mà là lửa nến đặt sát giấy, rèm dễ bén cháy lại không có người lớn trông coi.","en":"The danger is not brightness, but an unattended open flame placed right next to flammable paper and fabric."}},
            {"vi":"Chỉ sai ở việc không đóng cửa sổ, còn để gần sách thì ổn","en":"Only leaving the window open is wrong; near books is fine","loi":{"vi":"Sách báo là giấy rất dễ bắt lửa; khi dùng nến phải có người lớn trông và đặt xa hẳn giấy, rèm, đồ dễ cháy.","en":"Paper books ignite easily; candles need adult supervision and must stay far from paper, drapes, or fabrics."}},
            {"vi":"Không sai vì ngọn nến nhỏ không đủ nóng để làm cháy rèm","en":"Not wrong since a small candle flame cannot burn curtains","loi":{"vi":"Chỉ một tia lửa hay ngọn nến nhỏ cũng đủ làm bùng cháy giấy và rèm vải nếu đặt sát nhau.","en":"Even a tiny candle flame is hot enough to set paper or curtains ablaze if placed close by."}}],
          {"vi":"Nến có ngọn lửa trần dễ làm cháy giấy và rèm vải. Trẻ em không tự thắp nến, luôn để nến xa đồ dễ cháy và tắt trước khi rời phòng.","en":"An open candle flame easily ignites paper and curtains. Kids should not light candles alone; keep flames far from flammables and put them out."}),
        q("s3-fs-escape-tt1", "s3-fire-safety", 3,
          {"vi":"Sơ đồ bốn bước thoát nạn khi trong nhà có khói cháy bị sai ở một bước. Bước nào sai và cần sửa thế nào?","en":"This four-step fire escape plan has one wrong step. Which step is wrong and how should it be fixed?"},
          {"vi":"Ô 3 sai, không quay lại lấy đồ mà đi thẳng ra ngoài","en":"Box 3 is wrong; never go back for items, exit straight out"},
          [{"vi":"Ô 1 sai, nên im lặng tự đi ra để mọi người đỡ sợ","en":"Box 1 is wrong; leave quietly so others stay calm","loi":{"vi":"Hô to báo người lớn ngay giúp cả nhà kịp thoát nạn; con xem các ô còn lại nhé.","en":"Shouting to alert adults helps everyone escape in time; check the other boxes."}},
            {"vi":"Ô 2 sai, nên đứng thẳng chạy thật nhanh cho kịp ra cửa","en":"Box 2 is wrong; stand upright and run fast to the door","loi":{"vi":"Khói nóng bốc lên cao nên cúi thấp sát sàn mới đỡ hít khói độc; con xem các ô còn lại nhé.","en":"Hot smoke rises so staying low helps you breathe cleaner air; check the other boxes."}},
            {"vi":"Ô 4 sai, cần đứng ngay trong phòng nhiều khói để gọi 114","en":"Box 4 is wrong; stay inside the smoky room to call 114","loi":{"vi":"Phải ra ngoài chỗ an toàn trước rồi mới gọi 114; con xem các ô còn lại nhé.","en":"Always get to safety outside before calling 114; check the other boxes."}}],
          {"vi":"Khi có cháy, tính mạng quan trọng nhất: tuyệt đối không quay lại lấy cặp hay đồ chơi, phải thoát thẳng ra chỗ an toàn rồi gọi 114.","en":"In a fire, life comes first: never go back for bags or toys; go straight out to safety and then call 114."},
          {"loai":"day","o":[{"vi":"Báo người lớn, hô to có cháy","en":"Alert adults and shout fire"},{"vi":"Cúi thấp sát sàn đi ra ngoài","en":"Stay low and head outside"},{"vi":"Quay lại phòng lấy cặp sách","en":"Go back inside for schoolbag"},{"vi":"Ra chỗ an toàn rồi gọi 114","en":"Reach safety then call 114"}],"alt":{"vi":"Sơ đồ 4 bước thoát cháy: báo người lớn hô to, cúi thấp sát sàn đi ra, quay lại phòng lấy cặp sách, ra chỗ an toàn gọi 114","en":"Four-step escape chain: alert adults, stay low heading out, go back for schoolbag, reach safety and call 114"}}),
        q("s3-fs-escape-tt2", "s3-fire-safety", 1,
          {"vi":"Khi cần đi qua hành lang có khói để ra cửa thoát hiểm, vì sao bé phải cúi thấp người sát sàn?","en":"When moving through a smoky hallway toward the exit, why must you stay low near the floor?"},
          {"vi":"Khói nóng bốc lên cao nên sát sàn có không khí sạch hơn","en":"Hot smoke rises high, leaving cleaner air near the floor"},
          [{"vi":"Khói luôn chìm xuống sát sàn nên cúi xuống để nhìn rõ khói","en":"Smoke sinks to the floor so crouching lets you see it","loi":{"vi":"Ngược lại, khói nóng nhẹ hơn không khí nên bay lên phía trên trần, còn lớp sát sàn ít khói và dễ thở hơn.","en":"Actually, hot smoke is lighter and rises toward the ceiling, leaving cleaner, easier-to-breathe air near the floor."}},
            {"vi":"Cúi thấp để dễ chui vào trốn trong tủ quần áo hoặc gầm giường","en":"Crouching helps hide inside a closet or under a bed","loi":{"vi":"Tuyệt đối không trốn trong tủ hay gầm giường vì lính cứu hoả khó tìm thấy; cúi thấp là để đi ra ngoài an toàn.","en":"Never hide in closets or under beds where rescuers cannot find you; stay low to move straight outside."}},
            {"vi":"Cúi thấp để tự cầm xô nước chạy lại tạt thẳng vào đám cháy","en":"Staying low lets you run back and splash water on fire","loi":{"vi":"Trẻ em không tự dập lửa lớn và không tạt nước vào lửa điện; cúi thấp giúp tránh hít khói khi thoát ra ngoài.","en":"Kids must not fight big fires or splash electrical fires; staying low keeps you out of smoke while escaping."}}],
          {"vi":"Khói nóng bốc lên cao phía trần nhà nên không khí sát sàn sạch và dễ thở hơn. Bé cúi thấp sát sàn đi nhanh ra ngoài, không trốn trong tủ.","en":"Hot smoke rises toward the ceiling, leaving cleaner air near the floor. Stay low, head straight outside, and never hide inside closets."}),
        q("s3-hh-mosquito-tt1", "s3-home-hygiene", 1,
          {"vi":"Nhìn sơ đồ vòng đời của muỗi vằn. Vì sao đổ hết nước đọng, cọ rửa và úp ngược xô chậu lại ngăn được muỗi sinh sôi?","en":"From the Aedes mosquito life cycle, why do emptying standing water, scrubbing, and flipping buckets upside down stop mosquitoes from multiplying?"},
          {"vi":"Trứng, lăng quăng cần nước đọng nên đổ nước sẽ ngăn thành muỗi","en":"Eggs and larvae need standing water, so emptying it stops mosquitoes"},
          [{"vi":"Muỗi trưởng thành sợ mùi nước rửa nên không bao giờ bay tới","en":"Adult mosquitoes fear water smells and never fly near","loi":{"vi":"Dọn nước đọng tác động vào giai đoạn trứng, lăng quăng và quăng sống trong nước, cắt đứt vòng đời trước khi thành muỗi.","en":"Removing standing water targets eggs, larvae, and pupae that live in water, breaking the cycle before they become adults."}},
            {"vi":"Đổ nước ra sân làm nền ướt nên muỗi không còn chỗ đậu","en":"Pouring water wets the yard so mosquitoes cannot land","loi":{"vi":"Đổ nước vào chỗ thoát khô và úp ngược đồ chứa là để loại bỏ nơi đẻ trứng của muỗi, không phải để làm ướt sân.","en":"Draining and flipping containers removes mosquito breeding water so eggs and larvae cannot survive."}},
            {"vi":"Úp ngược xô làm muỗi trưởng thành bị nhốt chặt bên trong","en":"Flipping buckets traps adult mosquitoes tightly inside","loi":{"vi":"Úp ngược xô sau khi cọ rửa là để nước mưa không đọng lại nữa, không cho trứng và lăng quăng có nơi phát triển.","en":"Flipping clean buckets keeps rainwater from collecting so eggs and larvae have nowhere to grow."}}],
          {"vi":"Ba giai đoạn đầu của muỗi (trứng, lăng quăng, quăng) đều sống trong nước đọng. Đổ nước, cọ rửa thành xô và úp ngược sẽ cắt vòng đời muỗi.","en":"A mosquito's first three stages (egg, larva, pupa) live in standing water. Emptying, scrubbing, and flipping containers breaks its life cycle."},
          {"loai":"day","o":[{"vi":"Trứng đẻ ở nước đọng","en":"Eggs in standing water"},{"vi":"Lăng quăng (bọ gậy)","en":"Larva (wiggler)"},{"vi":"Quăng trong nước","en":"Pupa in water"},{"vi":"Muỗi trưởng thành bay ra","en":"Adult mosquito flies out"}],"alt":{"vi":"Vòng đời muỗi vằn gồm 4 giai đoạn: trứng đẻ ở nước đọng, lăng quăng (bọ gậy), quăng trong nước, muỗi trưởng thành bay ra","en":"Four-stage Aedes mosquito life cycle: eggs in standing water, larva, pupa in water, adult mosquito flies out"}}),
        q("s3-hh-mosquito-tt2", "s3-home-hygiene", 3,
          {"vi":"Bạn Hà thấy bình hoa trên bàn có nước máy rất trong nên cả tuần không thay nước, nghĩ rằng muỗi chỉ đẻ ở vũng nước bẩn. Bạn Hà hiểu sai ở đâu?","en":"Ha sees clear tap water in a table vase and leaves it unchanged all week, thinking mosquitoes breed only in dirty puddles. What is Ha's mistake?"},
          {"vi":"Muỗi vằn đẻ cả ở nước trong nên cần thay nước hằng tuần","en":"Aedes mosquitoes breed in clean water too, so change it weekly"},
          [{"vi":"Chỉ cần châm thêm chút nước mới vào bình là muỗi không đẻ","en":"Just topping up the vase with fresh water stops eggs","loi":{"vi":"Châm thêm nước không loại bỏ trứng và lăng quăng bám trong bình; cần đổ hết nước cũ, cọ bình và thay nước mới mỗi tuần.","en":"Topping up leaves eggs and larvae inside; empty the vase, scrub it, and replace the water every week."}},
            {"vi":"Bạn Hà không sai vì muỗi chỉ đẻ trứng ở cống rãnh nước đục","en":"Ha is right since mosquitoes lay eggs only in muddy drains","loi":{"vi":"Muỗi vằn truyền sốt xuất huyết rất thích đẻ trứng ở nước trong đọng lâu như bình hoa, xô nước mưa hay đĩa chậu cây.","en":"Dengue-carrying Aedes mosquitoes love laying eggs in still clean water like vases, rainwater buckets, and plant saucers."}},
            {"vi":"Chỉ sai ở chỗ đặt bình trong nhà, mang ra sân thì không sao","en":"Only keeping the vase indoors is wrong; outdoors is fine","loi":{"vi":"Dù đặt trong nhà hay ngoài sân, nước đọng không thay nhiều ngày đều là nơi muỗi vằn đẻ trứng và nở thành lăng quăng.","en":"Indoors or outdoors, standing water left unchanged for days lets Aedes mosquitoes lay eggs and hatch larvae."}}],
          {"vi":"Muỗi vằn truyền sốt xuất huyết đẻ trứng cả ở nước mưa và nước máy rất trong nếu để đọng lâu. Cần thay nước và cọ rửa bình hoa hằng tuần.","en":"Dengue-spreading Aedes mosquitoes lay eggs even in clear rainwater or tap water left still. Scrub vases and change water weekly."}),
        q("s3-hh-clean-tt1", "s3-home-hygiene", 0,
          {"vi":"Nhìn bảng phân loại rác. Khi quét sân thấy chiếc cốc thuỷ tinh vỡ thành nhiều mảnh sắc, bé nên xử lí thế nào để vừa sạch vừa an toàn?","en":"From the waste sorting table, if you spot a broken glass cup with sharp shards while sweeping the yard, what is the safest way to handle it?"},
          {"vi":"Báo người lớn gom mảnh vỡ, bọc kĩ bỏ vào nhóm rác khác","en":"Tell an adult to wrap the shards safely for other rubbish"},
          [{"vi":"Tự nhặt mảnh vỡ bằng tay trần rồi bỏ vào thùng rác tái chế","en":"Pick up shards bare-handed and drop into recycling","loi":{"vi":"Nhặt mảnh thuỷ tinh vỡ bằng tay trần rất dễ đứt tay; cần báo người lớn thu gom, bọc kĩ và bỏ vào nhóm rác khác.","en":"Bare hands easily get cut by glass shards; ask an adult to collect, wrap them safely, and place in other rubbish."}},
            {"vi":"Quét mảnh thuỷ tinh bỏ chung vào thùng rác hữu cơ với lá cây","en":"Sweep glass shards into organic rubbish with fallen leaves","loi":{"vi":"Thuỷ tinh không phân huỷ như lá cây và có thể làm người thu gom bị thương; cần báo người lớn bọc kĩ bỏ rác khác.","en":"Glass does not decompose like leaves and can cut workers; tell an adult to wrap it safely for other rubbish."}},
            {"vi":"Đá mảnh vỡ sang góc sân để tránh giẫm phải khi đi qua","en":"Kick the shards into a yard corner out of the walkway","loi":{"vi":"Đá mảnh vỡ khiến thuỷ tinh bắn ra gây nguy hiểm cho người khác; hãy đứng tránh xa và báo người lớn thu gom ngay.","en":"Kicking shards scatters sharp glass and endangers others; step back and tell an adult to clean them up."}}],
          {"vi":"Mảnh thuỷ tinh vỡ rất sắc, dễ gây đứt tay chân. Bé không tự nhặt mà báo người lớn thu gom, bọc kĩ rồi bỏ vào nhóm rác khác.","en":"Broken glass is sharp and causes cuts. Do not pick it up yourself; tell an adult to gather, wrap it safely, and put it in other rubbish."},
          {"loai":"bang","cot":[{"vi":"Nhóm rác","en":"Rubbish group"},{"vi":"Ví dụ","en":"Examples"}],"hang":[[{"vi":"Rác hữu cơ","en":"Organic"},{"vi":"Vỏ chuối, lá","en":"Peels, leaves"}],[{"vi":"Rác tái chế","en":"Recyclable"},{"vi":"Vỏ hộp, chai","en":"Boxes, bottles"}],[{"vi":"Rác khác","en":"Other rubbish"},{"vi":"Bát vỡ, tã","en":"Broken cup"}]],"alt":{"vi":"Bảng phân loại 3 nhóm rác: Rác hữu cơ (vỏ chuối, lá), Rác tái chế (vỏ hộp, chai), Rác khác (bát vỡ, tã)","en":"Waste sorting table: Organic (peels, leaves), Recyclable (boxes, bottles), Other rubbish (broken cup)"}}),
        q("s3-hh-clean-tt2", "s3-home-hygiene", 2,
          {"vi":"Sau khi đi vệ sinh và dọn rác quanh lớp, việc làm nào giúp giữ sạch nhà vệ sinh và bảo vệ sức khoẻ đúng cách?","en":"After using the restroom and tidying classroom rubbish, which action keeps the restroom clean and protects your health properly?"},
          {"vi":"Xả nước, bỏ rác đúng thùng và rửa tay với xà phòng","en":"Flush, bin rubbish properly, and wash hands with soap"},
          [{"vi":"Vứt vỏ kẹo, khăn ướt vào bồn cầu rồi xả nước cho gọn","en":"Drop candy wrappers and wet wipes into the toilet","loi":{"vi":"Vỏ kẹo và khăn ướt không tan trong nước sẽ làm tắc bồn cầu; rác phải bỏ đúng thùng và rửa tay bằng xà phòng.","en":"Wrappers and wet wipes do not dissolve and clog toilets; use the rubbish bin and wash hands with soap."}},
            {"vi":"Tự trộn hai loại nước tẩy rửa khác nhau để cọ cho trắng","en":"Mix two different cleaning liquids together to scrub","loi":{"vi":"Tuyệt đối không tự pha trộn hoá chất tẩy rửa vì có thể sinh khí độc và bỏng da; việc cọ bằng hoá chất để người lớn làm.","en":"Never mix cleaning chemicals as they can release toxic fumes or burn skin; leave chemical scrubbing to adults."}},
            {"vi":"Chỉ cần tráng tay qua nước lạnh, không cần dùng xà phòng","en":"Just rinse hands with cold water without any soap","loi":{"vi":"Tráng nước lã không rửa sạch được vi khuẩn và chất bẩn bám trên tay; cần rửa tay kĩ bằng xà phòng và nước sạch.","en":"Plain water does not remove germs well; wash hands thoroughly with soap and clean water."}}],
          {"vi":"Giữ sạch nhà vệ sinh bằng cách xả nước, bỏ rác đúng thùng, không tự pha hoá chất tẩy rửa và luôn rửa tay bằng xà phòng với nước sạch.","en":"Keep restrooms clean by flushing, binning rubbish, never mixing cleaning chemicals, and always washing hands with soap and clean water."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { tnxh3: KL.tnxh3UngDung4Drills };
})(typeof window === 'undefined' ? globalThis : window);
