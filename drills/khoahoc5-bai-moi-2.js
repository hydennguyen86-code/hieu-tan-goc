/* Bộ luyện Khoa học 5 cho các bài mới, phần 2: 2 kĩ năng, mỗi kĩ năng 4 câu (de1, de2 hiểu và dùng; tt1, tt2 đời thực, đổi một điều).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s5-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop45-bai-moi-2.test.js.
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
    'day': function (h) {
      var s = '', y = 14;
      h.o.forEach(function (c, i) {
        var m = rows(c, 32), H = 20 + m * 23;
        if (i) { s += ln(200, y, 200, y + 14, INK, 3) + poly([[193, y + 12], [207, y + 12], [200, y + 22]], INK); y += 24; }
        s += box(20, y, 360, H, '#f0f9ff', '#0369a1', 10, ' data-part="step"') + label(200, y + 28, c, 32); y += H;
      });
      return [y + 14, s];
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
    var kind = /nhận xét đúng/.test(prompt.vi) ? 'find-error' : /Nếu /.test(prompt.vi) ? 'what-if' : /-tt\d$/.test(id) ? 'real-world' : /\d/.test(right.vi) ? 'compute' : 'explain';
    var x = { id: id, type: 'mcq', kind: kind, level: id.replace(/-(de|tt)\d$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 4 }; }
  var GOAL = { vi: 'Mỗi kĩ năng 4 câu: hiểu, dùng, gặp ngoài đời và đổi một điều.', en: 'Four questions per skill: understand, use, real life, and change one thing.' };

  KL.khoahoc5BaiMoi2Drills = [
    {
      id: "khoahoc5-bm-vi-khuan", title: {"vi":"Khoa học 5 · Vi khuẩn","en":"Science 5 · Bacteria"}, goal: GOAL,
      levels: [
        lv("s5-ba-roles", "Có ích và có hại", "Helpful and harmful"),
        lv("s5-ba-hygiene", "Phòng vi khuẩn có hại", "Keeping harmful bacteria away")
      ],
      questions: [
        q("s5-ba-roles-de1", "s5-bacteria", 1,
          {"vi":"Ba cốc sữa giống hệt nhau để ở ba nơi. Biểu đồ cho biết số chấm vi khuẩn sau 4 giờ (hình đơn giản hoá, không phải số thật). Vì sao cốc ở Bàn ấm nhiều chấm nhất?","en":"Three cups of the same milk were left in three places. The chart shows bacteria dots after 4 hours (a simple picture, not real numbers). Why does the Warm table cup have the most dots?"},
          {"vi":"Ở chỗ ấm, vi khuẩn sinh sôi nhanh hơn","en":"Bacteria multiply faster in a warm place"},
          [{"vi":"Cốc ở Bàn ấm có nhiều thức ăn cho vi khuẩn hơn","en":"The Warm table cup has more food for bacteria","loi":{"vi":"Ba cốc sữa giống hệt nhau. Con tìm xem ba nơi để khác nhau ở điểm nào.","en":"The three cups of milk are the same. Look for what is different about the three places."}},
            {"vi":"Ngăn mát đã diệt hết vi khuẩn","en":"The Fridge killed all the bacteria","loi":{"vi":"Con nhìn hàng Ngăn mát xem có còn chấm nào không.","en":"Look at the Fridge row. Are there any dots left?"}},
            {"vi":"Sữa trong Ngăn mát đã khô hết nước","en":"The milk in the Fridge dried up","loi":{"vi":"Sữa để trong ngăn mát vài giờ có còn lỏng không?","en":"Is milk still runny after a few hours in the fridge?"}}],
          {"vi":"Cả ba cốc đều ẩm và có thức ăn như nhau, chỉ khác độ ấm. Chỗ càng ấm, vi khuẩn sinh sôi càng nhanh: 10, 20 rồi 40 chấm.","en":"All three cups are equally moist and have the same food; only the warmth differs. The warmer the place, the faster bacteria multiply: 10, 20, then 40 dots."},
          {"loai":"tranh","moiHinh":10,"vat":{"vi":"chấm","en":"dots"},"hang":[{"soHinh":1,"nhan":{"vi":"Ngăn mát","en":"Fridge"}},{"soHinh":2,"nhan":{"vi":"Bàn mát","en":"Cool table"}},{"soHinh":4,"nhan":{"vi":"Bàn ấm","en":"Warm table"}}],"alt":{"vi":"Biểu đồ tranh mỗi hình ứng với 10 chấm: Ngăn mát 1 hình, Bàn mát 2 hình, Bàn ấm 4 hình","en":"Pictogram with each icon equal to 10 dots: Fridge 1 icon, Cool table 2 icons, Warm table 4 icons"}}),
        q("s5-ba-roles-de2", "s5-bacteria", 3,
          {"vi":"Bốn hũ chứa thức ăn có điều kiện như bảng dưới đây. Ở hũ nào vi khuẩn khó sinh sôi nhất?","en":"Four food jars are kept under the conditions shown in the table. In which jar is it hardest for bacteria to multiply?"},
          {"vi":"Hũ 2","en":"Jar 2"},
          [{"vi":"Hũ 1","en":"Jar 1","loi":{"vi":"Con nhớ lại: vi khuẩn thích những điều kiện nào? Hũ này có mấy điều kiện ấy?","en":"Remember what bacteria like. How many of those things does this jar have?"}},
            {"vi":"Hũ 3","en":"Jar 3","loi":{"vi":"Hũ này khô, nhưng còn điều kiện nào vi khuẩn thích không?","en":"This jar is dry, but does it still have something bacteria like?"}},
            {"vi":"Hũ 4","en":"Jar 4","loi":{"vi":"Hũ này lạnh, nhưng còn điều kiện nào vi khuẩn thích không?","en":"This jar is cold, but does it still have something bacteria like?"}}],
          {"vi":"Vi khuẩn cần ấm và ẩm để sinh sôi nhanh. Hũ 2 vừa lạnh vừa khô nên vi khuẩn khó sinh sôi nhất.","en":"Bacteria need warmth and moisture to multiply fast. Jar 2 is both cold and dry, so growth is slowest there."},
          {"loai":"bang","cot":[{"vi":"Hũ","en":"Jar"},{"vi":"Điều kiện","en":"Condition"}],"hang":[[{"vi":"Hũ 1","en":"Jar 1"},{"vi":"Ấm và ẩm","en":"Warm and moist"}],[{"vi":"Hũ 2","en":"Jar 2"},{"vi":"Lạnh và khô","en":"Cold and dry"}],[{"vi":"Hũ 3","en":"Jar 3"},{"vi":"Ấm và khô","en":"Warm and dry"}],[{"vi":"Hũ 4","en":"Jar 4"},{"vi":"Lạnh và ẩm","en":"Cold and moist"}]],"alt":{"vi":"Bảng điều kiện bốn hũ thức ăn: Hũ 1 ấm và ẩm; Hũ 2 lạnh và khô; Hũ 3 ấm và khô; Hũ 4 lạnh và ẩm","en":"Table of four food jar conditions: Jar 1 warm and moist; Jar 2 cold and dry; Jar 3 warm and dry; Jar 4 cold and moist"}}),
        q("s5-ba-roles-tt1", "s5-bacteria", 0,
          {"vi":"Người lớn làm sữa chua: trộn một hộp sữa chua vào nồi sữa ấm rồi ủ ấm khoảng 6 giờ. Hộp sữa chua trộn vào để làm gì?","en":"An adult makes yoghurt: they mix a small pot of yoghurt into warm milk and keep it warm for about 6 hours. What is the small pot of yoghurt for?"},
          {"vi":"Cung cấp vi khuẩn có ích giúp ủ sữa thành sữa chua","en":"Supplies helpful bacteria to turn milk into yoghurt"},
          [{"vi":"Tiêu diệt toàn bộ mọi vi khuẩn đang có trong nồi sữa","en":"Kills every bacterium already inside the pot of milk","loi":{"vi":"Nếu mọi vi khuẩn chết hết thì sau 6 giờ ủ, sữa có đổi gì không?","en":"If every bacterium died, would the milk change at all in those 6 hours?"}},
            {"vi":"Làm lạnh nồi sữa nhanh hơn để sữa tự đông đặc lại","en":"Chills the warm milk faster so it sets into a solid","loi":{"vi":"Nồi sữa được giữ ấm hay làm lạnh? Con đọc lại đề.","en":"Is the milk kept warm or made cold? Read the question again."}},
            {"vi":"Hút hết nước ẩm trong sữa để sữa không bị hỏng","en":"Removes all moisture from the milk so it cannot spoil","loi":{"vi":"Sữa chua làm xong khô hay vẫn ướt, mềm?","en":"Is finished yoghurt dry, or still wet and soft?"}}],
          {"vi":"Trong sữa chua có vi khuẩn có ích. Gặp sữa ấm, chúng sinh sôi và biến sữa thành sữa chua.","en":"Yoghurt contains helpful bacteria. In warm milk they multiply and turn the milk into yoghurt."}),
        q("s5-ba-roles-tt2", "s5-bacteria", 2,
          {"vi":"Một hũ dưa cải muối đặt nơi thoáng ấm đang lên men nhờ vi khuẩn có ích. Khi dưa đã vừa ăn, nếu cất cả hũ vào ngăn mát tủ lạnh thì chuyện gì xảy ra?","en":"A jar of pickled greens in a warm spot is fermenting with helpful bacteria. Once it tastes ready, if the jar is moved into the fridge, what happens?"},
          {"vi":"Vi khuẩn tăng chậm lại nên dưa không bị chua gắt nhanh","en":"Bacteria slow down so the pickles do not turn too sour fast"},
          [{"vi":"Toàn bộ vi khuẩn có ích chết hết và dưa mất hẳn vị chua","en":"All helpful bacteria die and the pickles lose their sourness","loi":{"vi":"Tủ lạnh không diệt hết vi khuẩn mà chỉ làm chúng hoạt động và sinh sôi chậm đi. Vị chua đã tạo ra vẫn còn.","en":"A fridge does not kill all bacteria; it only slows them down. The sour taste already made remains."}},
            {"vi":"Vi khuẩn có ích biến đổi thành vi khuẩn gây đau bụng","en":"Helpful bacteria turn into harmful tummy-ache bacteria","loi":{"vi":"Nhiệt độ lạnh không biến đổi loài vi khuẩn có ích thành loài có hại, mà chỉ thay đổi tốc độ sinh sôi.","en":"Cold temperatures do not turn helpful bacteria into harmful ones; they only change growth speed."}},
            {"vi":"Vi khuẩn sinh sôi nhanh gấp đôi vì trong tủ lạnh tối","en":"Bacteria multiply twice as fast because the fridge is dark","loi":{"vi":"Vi khuẩn sinh sôi nhanh ở nơi ấm áp, còn nhiệt độ lạnh trong tủ làm tốc độ sinh sôi chậm hẳn lại.","en":"Bacteria multiply fast in warm places, whereas cold fridge air slows their growth right down."}}],
          {"vi":"Trước khi cất tủ lạnh: nơi ấm làm vi khuẩn lên men nhanh. Sau khi cất tủ lạnh: nhiệt độ mát làm vi khuẩn tăng chậm lại, giữ dưa ngon lâu hơn.","en":"Before chilling: warmth speeds fermentation. After chilling: cool air slows bacteria down, keeping the pickles tasty longer."}),
        q("s5-ba-hygiene-de1", "s5-bacteria", 2,
          {"vi":"Bốn món ăn đã nấu chín để ngoài bàn một lúc rồi được cất như bảng. Món nào được giữ an toàn nhất?","en":"Four cooked dishes sat out on the table for a while and were then kept as shown. Which dish was kept most safely?"},
          {"vi":"Món A","en":"Dish A"},
          [{"vi":"Món B","en":"Dish B","loi":{"vi":"Trước khi vào tủ lạnh, món này để ngoài mấy giờ? Tủ lạnh có diệt hết vi khuẩn đã sinh sôi không?","en":"How long was this dish out before the fridge? Does a fridge kill the bacteria that have already grown?"}},
            {"vi":"Món C","en":"Dish C","loi":{"vi":"Con đếm số giờ món này ở chỗ ấm rồi so với mức 2 giờ.","en":"Count the hours this dish was in a warm place and compare with 2 hours."}},
            {"vi":"Món D","en":"Dish D","loi":{"vi":"Để ngoài lâu, vi khuẩn có thể để lại chất độc mà đun lại không hết. Con xem món này để ngoài mấy giờ.","en":"After a long time out, bacteria can leave poisons that heating does not remove. Check how long this dish was out."}}],
          {"vi":"Món đã nấu không nên để ở chỗ ấm quá 2 giờ. Chỉ Món A được cất lạnh sớm. Cất lạnh hay đun lại sau đó không làm món để lâu an toàn trở lại.","en":"Cooked food should not stay in a warm place for more than 2 hours. Only Dish A was chilled early. Chilling or heating later does not make old food safe again."},
          {"loai":"bang","cot":[{"vi":"Món","en":"Dish"},{"vi":"Để ngoài","en":"Left out"},{"vi":"Sau đó","en":"Then"}],"hang":[[{"vi":"Món A","en":"Dish A"},{"vi":"1 giờ","en":"1 hour"},{"vi":"Tủ lạnh","en":"Fridge"}],[{"vi":"Món B","en":"Dish B"},{"vi":"5 giờ","en":"5 hours"},{"vi":"Tủ lạnh","en":"Fridge"}],[{"vi":"Món C","en":"Dish C"},{"vi":"4 giờ","en":"4 hours"},{"vi":"Để tiếp","en":"Still out"}],[{"vi":"Món D","en":"Dish D"},{"vi":"6 giờ","en":"6 hours"},{"vi":"Đun lại","en":"Reheated"}]],"alt":{"vi":"Bảng bốn món đã nấu: Món A để ngoài 1 giờ rồi vào tủ lạnh; Món B để ngoài 5 giờ rồi vào tủ lạnh; Món C để ngoài 4 giờ và vẫn để tiếp; Món D để ngoài 6 giờ rồi đun lại","en":"Table of four cooked dishes: Dish A left out 1 hour, then the fridge; Dish B left out 5 hours, then the fridge; Dish C left out 4 hours and still out; Dish D left out 6 hours, then reheated"}}),
        q("s5-ba-hygiene-de2", "s5-bacteria", 0,
          {"vi":"Khang phụ người lớn chuẩn bị bữa tối theo ba bước dưới đây. Chọn nhận xét đúng về cách làm của Khang.","en":"Khang helped an adult prepare dinner using the three steps below. Choose the right comment on Khang's routine."},
          {"vi":"Sai từ bước một vì chưa rửa tay bằng xà phòng đủ 20 giây","en":"Wrong from step one as soap was not used for 20 seconds"},
          [{"vi":"Cách làm của Khang hoàn toàn đúng và đảm bảo vệ sinh","en":"Khang's routine is completely right and hygienic","loi":{"vi":"Con so từng bước với những việc giúp phòng vi khuẩn trong bài.","en":"Compare each step with the ways to keep bacteria away in the lesson."}},
            {"vi":"Sai từ bước hai vì không cần nấu nồi canh sôi chín kỹ","en":"Wrong from step two because soup need not boil thoroughly","loi":{"vi":"Nấu chín kỹ giúp diệt nhiều vi khuẩn. Con xem các bước còn lại.","en":"Cooking food well kills many bacteria. Look at the other steps."}},
            {"vi":"Sai từ bước ba vì không nên đậy kín canh khi cất tủ lạnh","en":"Wrong from step three because soup should stay uncovered","loi":{"vi":"Đậy kín giúp vi khuẩn từ món khác không rơi vào canh. Con xem các bước còn lại.","en":"A lid keeps bacteria from other food out of the soup. Look at the other steps."}}],
          {"vi":"Bước hai (nấu chín kỹ) và bước ba (đậy kín cất tủ lạnh) đều đúng, nhưng bước một chỉ tráng nước 5 giây là chưa đủ; cần rửa tay bằng xà phòng ít nhất 20 giây.","en":"Steps two and three are right, but rinsing in plain water for 5 seconds is not enough; hands need soap for at least 20 seconds."},
          {"loai":"day","o":[{"vi":"Tráng nhanh tay dưới nước 5 giây","en":"Rinse hands in water for 5 s"},{"vi":"Nấu nồi canh sôi chín kỹ","en":"Boil the soup until fully cooked"},{"vi":"Đậy kín canh nguội cất tủ lạnh","en":"Cover cooled soup in the fridge"}],"alt":{"vi":"Sơ đồ ba bước của Khang: Tráng nhanh tay dưới nước 5 giây; sau đó Nấu nồi canh sôi chín kỹ; cuối cùng Đậy kín canh nguội cất tủ lạnh","en":"Three steps by Khang: Rinse hands in water for 5 s; then Boil the soup until fully cooked; finally Cover cooled soup in the fridge"}}),
        q("s5-ba-hygiene-tt1", "s5-bacteria", 3,
          {"vi":"Trong tủ lạnh có đĩa đậu phụ đã rán chín và hộp cá tươi sống mới mua về. Để tránh vi khuẩn từ đồ sống lây sang đồ chín, nên cất hai món thế nào?","en":"A fridge holds fried cooked tofu and freshly bought raw fish. To stop bacteria from raw food reaching cooked food, how should both be stored?"},
          {"vi":"Đậy kín riêng hai hộp, đặt đậu chín trên và cá sống dưới","en":"Cover both boxes separately, putting cooked tofu above raw fish"},
          [{"vi":"Xếp chung cá sống và đậu rán vào một hộp cho gọn tủ","en":"Pack raw fish and fried tofu together in one large box","loi":{"vi":"Nước từ cá sống chảy ra thì sẽ dính vào đâu trong hộp này?","en":"If juice runs out of the raw fish, what will it touch in this box?"}},
            {"vi":"Mở nắp cả hai hộp để hơi lạnh thổi thẳng vào thức ăn","en":"Leave both boxes uncovered so cold air blows on the food","loi":{"vi":"Mở nắp thì vi khuẩn từ cá sống có dễ sang món bên cạnh hơn không?","en":"With no lids, is it easier for bacteria from the fish to reach the food next to it?"}},
            {"vi":"Đặt cá sống ngăn trên, ngay phía trên đĩa đậu rán không nắp","en":"Put raw fish on the top shelf above uncovered fried tofu","loi":{"vi":"Nếu nước từ cá sống nhỏ giọt thì rơi vào đâu?","en":"If the raw fish drips, where do the drops fall?"}}],
          {"vi":"Đồ sống có thể mang vi khuẩn có hại, nên cần đậy kín từng hộp riêng và đặt đồ chín ở ngăn trên, cá sống ở ngăn dưới để không nhỏ giọt vào đồ chín.","en":"Raw fish may carry harmful bacteria, so cover both separately and keep cooked tofu above raw fish to prevent drips."}),
        q("s5-ba-hygiene-tt2", "s5-bacteria", 1,
          {"vi":"Nồi cháo thịt nấu xong lúc 12 giờ trưa, 6 giờ tối mới ăn tiếp (xem đồng hồ). Nếu để nồi cháo trên bàn bếp ấm suốt thời gian đó thay vì cất tủ lạnh sớm, điều nào đúng?","en":"Meat porridge was cooked at 12 noon and will be eaten at 6 in the evening (see the clocks). If it stays on a warm kitchen table all that time instead of going into the fridge early, what is true?"},
          {"vi":"Vi khuẩn sinh sôi nhiều, ăn vào dễ đau bụng","en":"Many bacteria grow and it can cause tummy ache"},
          [{"vi":"Cháo vẫn an toàn hoàn toàn vì buổi trưa đã nấu sôi kỹ","en":"The porridge stays completely safe as it boiled at noon","loi":{"vi":"Lúc trưa cháo sôi, nhưng mấy giờ sau cháo còn nóng như thế không? Vi khuẩn mới có thể rơi vào không?","en":"It boiled at noon, but is it still that hot hours later? Can new bacteria get in?"}},
            {"vi":"Nếu mở nắp thấy không có mùi chua thì chắc chắn ăn được","en":"If it has no sour smell when opened, it is surely safe","loi":{"vi":"Có vi khuẩn gây hại mà thức ăn chưa đổi mùi. Con đừng ngửi hay nếm để thử; hãy đếm số giờ.","en":"Some harmful bacteria do not change the smell. Never sniff or taste to test food; count the hours."}},
            {"vi":"Cháo chỉ bị nguội đi chứ lượng vi khuẩn không hề thay đổi","en":"The porridge only cools down while bacteria count stays flat","loi":{"vi":"Cháo vừa ấm, vừa ẩm, vừa có thức ăn. Con nghĩ xem vi khuẩn gặp chỗ như thế thì sao.","en":"The porridge is warm, moist and full of food. Think what bacteria do in a place like that."}}],
          {"vi":"Từ 12 giờ trưa tới 6 giờ tối là 6 giờ, vượt xa mức 2 giờ ở chỗ ấm. Vi khuẩn sinh sôi nhanh làm cháo ôi thiu và dễ gây đau bụng.","en":"From 12 noon to 6 in the evening is 6 hours, far past the 2-hour warm limit. Bacteria multiply fast and can cause tummy ache."},
          {"loai":"dong-ho","mat":[{"gio":12,"phut":0,"nhan":{"vi":"12 giờ trưa","en":"12 noon"}},{"gio":6,"phut":0,"nhan":{"vi":"6 giờ tối","en":"6 evening"}}],"alt":{"vi":"Hai đồng hồ kim: đồng hồ trái chỉ 12 giờ trưa lúc nấu xong, đồng hồ phải chỉ 6 giờ tối lúc ăn tiếp","en":"Two analogue clocks: left clock shows 12 noon when cooked, right clock shows 6 in the evening when eaten"}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { khoahoc5: KL.khoahoc5BaiMoi2Drills };
})(typeof window === 'undefined' ? globalThis : window);
