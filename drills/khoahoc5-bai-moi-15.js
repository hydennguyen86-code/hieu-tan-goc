/* Bộ luyện Khoa học 5 cho các bài mới, phần 18: 2 kĩ năng, mỗi kĩ năng 4 câu thêm (de3, de4 hiểu và dùng; tt3, tt4 đời thực, đổi một điều), tiếp theo các phần trước.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s5-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop45-bai-moi-16.test.js.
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

  KL.khoahoc5BaiMoi15Drills = [
    {
      id: "khoahoc5-bm-vi-khuan-2", title: {"vi":"Khoa học 5 · Vi khuẩn (thêm)","en":"Science 5 · Bacteria (more)"}, goal: GOAL,
      levels: [
        lv("s5-ba-roles", "Có ích và có hại", "Helpful and harmful"),
        lv("s5-ba-hygiene", "Phòng vi khuẩn có hại", "Keeping harmful bacteria away")
      ],
      questions: [
        q("s5-ba-roles-de3", "s5-bacteria", 1,
          {"vi":"Bốn cặp hũ thức ăn giống nhau được đặt như bảng này. Muốn biết riêng độ ấm có làm vi khuẩn sinh sôi nhanh hơn không, nên so hai hũ của cặp nào?","en":"Pairs of jars with the same food are kept as shown in the table. You want to test only whether warmth makes bacteria grow faster. Which pair should you compare?"},
          {"vi":"Cặp 1","en":"Pair 1"},
          [{"vi":"Cặp 2","en":"Pair 2","loi":{"vi":"Hai hũ này khác nhau mấy điều? Nếu khác hai điều thì biết điều nào gây ra?","en":"How many things differ here? If two things differ, how do you know which one did it?"}},
            {"vi":"Cặp 3","en":"Pair 3","loi":{"vi":"Hai hũ cùng ấm. Vậy cặp này đang thử điều gì?","en":"Both jars are warm. So what does this pair test?"}},
            {"vi":"Cặp 4","en":"Pair 4","loi":{"vi":"Hai hũ cùng lạnh. Con có thấy được độ ấm làm gì không?","en":"Both jars are cold. Can you see what warmth does?"}}],
          {"vi":"Thử điều gì thì chỉ đổi điều đó. Cặp 1 cùng ẩm, chỉ khác ấm và lạnh, nên kết quả khác nhau là do độ ấm.","en":"Change only the thing you test. In Pair 1 both are damp and only warm or cold differs, so any difference comes from the warmth."},
          {"loai":"bang","cot":[{"vi":"Cặp","en":"Pair"},{"vi":"Hũ A","en":"Jar A"},{"vi":"Hũ B","en":"Jar B"}],"hang":[["1",{"vi":"Ấm, ẩm","en":"Warm, damp"},{"vi":"Lạnh, ẩm","en":"Cold, damp"}],["2",{"vi":"Ấm, ẩm","en":"Warm, damp"},{"vi":"Lạnh, khô","en":"Cold, dry"}],["3",{"vi":"Ấm, khô","en":"Warm, dry"},{"vi":"Ấm, ẩm","en":"Warm, damp"}],["4",{"vi":"Lạnh, khô","en":"Cold, dry"},{"vi":"Lạnh, ẩm","en":"Cold, damp"}]],"alt":{"vi":"Bảng: cặp 1 ấm ẩm và lạnh ẩm; cặp 2 ấm ẩm và lạnh khô; cặp 3 ấm khô và ấm ẩm; cặp 4 lạnh khô và lạnh ẩm.","en":"Table: pair 1 warm damp and cold damp; pair 2 warm damp and cold dry; pair 3 warm dry and warm damp; pair 4 cold dry and cold damp."}}),
        q("s5-ba-roles-de4", "s5-bacteria", 3,
          {"vi":"Ba hũ sữa giống nhau để cùng một đêm. Bảng ghi cách làm và kết quả. Từ ba hũ này rút ra được điều gì?","en":"Three jars of the same milk are left for the same night. The table shows what was done and the result. What do the three jars tell us?"},
          {"vi":"Cần cả sữa chua trộn vào lẫn chỗ ấm","en":"Both added yoghurt and warmth are needed"},
          [{"vi":"Chỉ cần chỗ ấm, không cần trộn gì","en":"Warmth is enough, with nothing added","loi":{"vi":"Con nhìn hũ 2: chỗ ấm mà sữa thế nào?","en":"Look at jar 2: it was warm, but how was the milk?"}},
            {"vi":"Chỉ cần trộn sữa chua, để đâu cũng được","en":"Added yoghurt is enough, in any place","loi":{"vi":"Con nhìn hũ 3: có trộn sữa chua mà sữa thế nào?","en":"Look at jar 3: yoghurt was added, but how was the milk?"}},
            {"vi":"Chỗ lạnh giúp sữa mau thành sữa chua","en":"A cold place turns milk to yoghurt faster","loi":{"vi":"Hũ nào để lạnh? Kết quả của hũ ấy ghi gì?","en":"Which jar was cold? What result does it show?"}}],
          {"vi":"Sữa chua trộn vào mang theo vi khuẩn có ích. Chỗ ấm giúp chúng sinh sôi và làm sữa đặc lại. Thiếu một trong hai thì sữa vẫn lỏng.","en":"The added yoghurt brings helpful bacteria. Warmth helps them grow and thicken the milk. If one is missing, the milk stays runny."},
          {"loai":"bang","cot":[{"vi":"Hũ","en":"Jar"},{"vi":"Sữa chua","en":"Yoghurt"},{"vi":"Chỗ để","en":"Place"},{"vi":"Kết quả","en":"Result"}],"hang":[["1",{"vi":"Có","en":"Added"},{"vi":"Ấm","en":"Warm"},{"vi":"Đặc","en":"Thick"}],["2",{"vi":"Không","en":"None"},{"vi":"Ấm","en":"Warm"},{"vi":"Lỏng","en":"Runny"}],["3",{"vi":"Có","en":"Added"},{"vi":"Lạnh","en":"Cold"},{"vi":"Lỏng","en":"Runny"}]],"alt":{"vi":"Bảng: hũ 1 có trộn sữa chua, để ấm, kết quả đặc; hũ 2 không trộn, để ấm, kết quả lỏng; hũ 3 có trộn sữa chua, để lạnh, kết quả lỏng.","en":"Table: jar 1 yoghurt added, warm, thick; jar 2 none added, warm, runny; jar 3 yoghurt added, cold, runny."}}),
        q("s5-ba-roles-tt3", "s5-bacteria", 0,
          {"vi":"Trường ủ lá rụng làm phân trong hai thùng như nhau. Thùng A được tưới cho ẩm, thùng B để khô cong. Vài tháng sau, lá thùng A mục nhiều hơn hẳn. Vì sao?","en":"A school turns fallen leaves into compost in two equal bins. Bin A is kept damp and bin B is bone dry. Months later the leaves in bin A have rotted much more. Why?"},
          {"vi":"Đủ ẩm nên vi khuẩn phân huỷ lá nhanh hơn","en":"Damp helps bacteria break leaves down faster"},
          [{"vi":"Nước làm lá tan ra như đường tan","en":"Water makes leaves dissolve like sugar","loi":{"vi":"Con thử nghĩ: lá ngâm trong chậu nước một lát có tan mất không?","en":"Think: if a leaf sits in water for a while, does it dissolve?"}},
            {"vi":"Lá thùng B không có con vi khuẩn nào","en":"The leaves in bin B have no bacteria at all","loi":{"vi":"Vi khuẩn có ở khắp nơi. Thiếu nước thì chúng biến mất hay chỉ hoạt động chậm?","en":"Bacteria are everywhere. Without water, do they vanish or just work slowly?"}},
            {"vi":"Vi khuẩn có hại đã giữ cho lá thùng B tươi","en":"Harmful bacteria kept the leaves in bin B fresh","loi":{"vi":"Lá khô cong có phải là lá tươi không? Thùng B thiếu thứ gì?","en":"Are bone-dry leaves fresh? What is missing in bin B?"}}],
          {"vi":"Vi khuẩn cần nước. Ở nơi ẩm, vi khuẩn có ích cùng nấm nhỏ hoạt động mạnh, làm lá mục thành phân cho cây.","en":"Bacteria need water. In a damp place helpful bacteria and tiny fungi work well and turn leaves into food for plants."}),
        q("s5-ba-roles-tt4", "s5-bacteria", 2,
          {"vi":"Giả sử ở chỗ ấm, cứ 20 phút số vi khuẩn trong bát canh lại gấp đôi, như sơ đồ. Nếu để tới 1 giờ thì có khoảng bao nhiêu con?","en":"Suppose that in a warm place the bacteria in a bowl of soup double every 20 minutes, as the diagram shows. If it stands for 1 hour, about how many are there?"},
          {"vi":"800 con","en":"800 bacteria"},
          [{"vi":"600 con","en":"600 bacteria","loi":{"vi":"Con cộng thêm 200. Gấp đôi 400 thì được mấy?","en":"You added 200. What is double 400?"}},
            {"vi":"500 con","en":"500 bacteria","loi":{"vi":"Con cộng thêm 100 như lần đầu. Lần này có nhiều con hơn để gấp đôi.","en":"You added 100, like the first time. Now there are more of them to double."}},
            {"vi":"300 con","en":"300 bacteria","loi":{"vi":"Con thêm 100 cho mỗi 20 phút. Sau 40 phút sơ đồ ghi mấy con?","en":"You added 100 for each 20 minutes. How many does the picture show after 40 minutes?"}}],
          {"vi":"1 giờ là 60 phút, thêm một lần 20 phút nữa: 400 × 2 = 800 con. Càng để lâu càng tăng nhanh, nên cất đồ ăn sớm.","en":"1 hour is 60 minutes, one more step of 20 minutes: 400 × 2 = 800. The longer it stands, the faster they grow, so put food away early."},
          {"loai":"day","o":[{"vi":"Lúc đầu: 100 con","en":"At first: 100"},{"vi":"Sau 20 phút: 200 con","en":"After 20 min: 200"},{"vi":"Sau 40 phút: 400 con","en":"After 40 min: 400"},{"vi":"Sau 1 giờ: ?","en":"After 1 hour: ?"}],"alt":{"vi":"Sơ đồ: lúc đầu 100 con; sau 20 phút 200 con; sau 40 phút 400 con; sau 1 giờ chưa biết.","en":"Diagram: at first 100; after 20 minutes 200; after 40 minutes 400; after 1 hour not known."}}),
        q("s5-ba-hygiene-de3", "s5-bacteria", 2,
          {"vi":"Quy tắc bếp: đồ ăn chín để ngoài không quá 2 giờ, trời rất nóng thì không quá 1 giờ. Canh nấu xong lúc như đồng hồ trong hình, trời đang rất nóng. Phải cất muộn nhất lúc mấy giờ?","en":"Kitchen rule: cooked food stays out no more than 2 hours, or 1 hour on a very hot day. Soup is ready at the time on the clock. It is very hot. What is the latest time to put it away?"},
          {"vi":"12 giờ 30 phút trưa","en":"12:30 pm"},
          [{"vi":"1 giờ 30 phút chiều","en":"1:30 pm","loi":{"vi":"Con dùng mức 2 giờ. Hôm nay trời thế nào?","en":"You used 2 hours. What is the weather like today?"}},
            {"vi":"12 giờ trưa","en":"12:00 noon","loi":{"vi":"Như thế mới được nửa giờ. Quy tắc cho để bao lâu khi trời rất nóng?","en":"That is only half an hour. How long does the rule allow on a very hot day?"}},
            {"vi":"11 giờ 30 phút trưa","en":"11:30 am","loi":{"vi":"Đó là lúc nấu xong. Từ lúc ấy còn được để bao lâu?","en":"That is when the soup is ready. How long may it stay out from then?"}}],
          {"vi":"Trời rất nóng thì chỉ được 1 giờ, vì chỗ nóng vi khuẩn sinh sôi rất nhanh. 11 giờ 30 phút thêm 1 giờ. Cất sớm hơn càng tốt.","en":"On a very hot day the limit is 1 hour, because bacteria grow very fast in the heat. Count 1 hour on from 11:30. Sooner is even better."},
          {"loai":"dong-ho","mat":[{"gio":11,"phut":30,"nhan":{"vi":"Nấu xong (trưa)","en":"Soup is ready"}}],"alt":{"vi":"Đồng hồ kim chỉ 11 giờ 30 phút trưa, lúc nấu xong canh.","en":"A clock shows 11:30 in the morning, when the soup is ready."}}),
        q("s5-ba-hygiene-de4", "s5-bacteria", 0,
          {"vi":"Người lớn chỉ có một chiếc thớt để thái dưa chuột ăn sống và thịt gà sống. Thứ tự nào giữ cho dưa chuột sạch nhất?","en":"A grown-up has only one chopping board for cucumber to eat raw and for raw chicken. Which order keeps the cucumber cleanest?"},
          {"vi":"Thái dưa, thái gà, rồi rửa thớt","en":"Cut cucumber, cut chicken, then wash the board"},
          [{"vi":"Thái gà, thái dưa, rồi rửa thớt","en":"Cut chicken, cut cucumber, then wash the board","loi":{"vi":"Lúc thái dưa, trên thớt đã có gì từ thịt gà sống?","en":"When the cucumber is cut, what is already on the board from the raw chicken?"}},
            {"vi":"Thái gà, lau khăn khô, rồi thái dưa","en":"Cut chicken, wipe with a dry cloth, cut cucumber","loi":{"vi":"Lau khô có lấy hết vi khuẩn như rửa bằng nước rửa bát không?","en":"Does a dry wipe take bacteria away as well as washing with soap?"}},
            {"vi":"Rửa thớt, thái gà, rồi thái dưa","en":"Wash the board, cut chicken, then cut cucumber","loi":{"vi":"Thớt sạch lúc đầu. Sau khi thái gà thì sao?","en":"The board is clean at first. What about after the chicken?"}}],
          {"vi":"Dưa ăn sống nên thái trước, lúc thớt còn sạch. Gà sẽ được nấu chín kĩ. Tốt nhất là có hai thớt riêng, và nhớ rửa cả dao.","en":"Cucumber is eaten raw, so it goes first on the clean board. The chicken will be cooked well. Two boards are best, and the knife needs washing too."}),
        q("s5-ba-hygiene-tt3", "s5-bacteria", 3,
          {"vi":"Minh rửa tay bằng xà phòng trước bữa cơm. Sau đó Minh mở nắp thùng rác để bỏ giấy, rồi ngồi vào bàn. Minh nên làm gì trước khi cầm đồ ăn?","en":"Minh washes with soap before dinner. Then Minh opens the bin lid to throw away some paper and sits at the table. What should Minh do before touching food?"},
          {"vi":"Rửa lại tay bằng xà phòng","en":"Wash with soap again"},
          [{"vi":"Ăn luôn, vì vừa rửa tay xong","en":"Eat now, the washing is done","loi":{"vi":"Sau khi rửa, tay còn chạm vào đâu nữa?","en":"After washing, what else did those hands touch?"}},
            {"vi":"Lau tay vào khăn lau bàn","en":"Wipe hands on the table cloth","loi":{"vi":"Khăn lau bàn đã lau những gì? Nó có làm tay sạch không?","en":"What has that cloth wiped? Will it make hands clean?"}},
            {"vi":"Nhúng tay qua bát nước","en":"Dip hands in a bowl of water","loi":{"vi":"Nhúng nhanh không có xà phòng thì vi khuẩn có trôi đi nhiều không?","en":"Does a quick dip with no soap wash many bacteria away?"}}],
          {"vi":"Nắp thùng rác có nhiều vi khuẩn, chạm vào là tay lại bẩn. Cần xoa xà phòng ít nhất 20 giây rồi xả nước.","en":"A bin lid has many bacteria, so the hands are dirty again. Rub with soap for at least 20 seconds, then rinse."}),
        q("s5-ba-hygiene-tt4", "s5-bacteria", 1,
          {"vi":"Nhà An có nồi thịt kho đủ ăn ba bữa, cất trong ngăn mát. Trước đây bữa nào cũng hâm cả nồi. Nếu đổi sang chỉ múc đủ một bữa ra hâm nóng kĩ thì có lợi gì?","en":"An’s family has a pot of stew for three meals, kept in the fridge. They used to reheat the whole pot each time. If they now take out and reheat well only one meal’s worth, how does it help?"},
          {"vi":"Phần còn lại vẫn lạnh nên vi khuẩn tăng chậm","en":"The rest stays cold, so bacteria grow slowly"},
          [{"vi":"Phần còn lại hết sạch vi khuẩn nhờ tủ lạnh","en":"The fridge removes all bacteria from the rest","loi":{"vi":"Tủ lạnh diệt vi khuẩn hay chỉ làm chúng chậm lại?","en":"Does a fridge kill bacteria or only slow them down?"}},
            {"vi":"Phần còn lại để bao lâu cũng không hỏng","en":"The rest will never go bad, however long","loi":{"vi":"Trong ngăn mát vi khuẩn có ngừng hẳn không?","en":"Do bacteria stop completely in the fridge?"}},
            {"vi":"Phần múc ra không cần hâm nóng kĩ nữa","en":"The part taken out needs no proper heating","loi":{"vi":"Phần múc ra vẫn là đồ ăn cũ. Trước khi ăn cần làm gì?","en":"That part is still leftover food. What does it need before eating?"}}],
          {"vi":"Hâm cả nồi nhiều lần thì thịt cứ ấm lên rồi nguội xuống, vi khuẩn có thêm lúc ấm để sinh sôi. Múc đủ ăn thì phần kia luôn ở chỗ lạnh.","en":"Reheating the whole pot warms and cools the stew again and again, which gives bacteria more warm time to grow. Taking one meal keeps the rest cold."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { khoahoc5: KL.khoahoc5BaiMoi15Drills };
})(typeof window === 'undefined' ? globalThis : window);
