/* Bộ luyện Khoa học 5 cho các bài mới, phần 11: 2 kĩ năng, mỗi kĩ năng 4 câu thêm (de3, de4 hiểu và dùng; tt3, tt4 đời thực, đổi một điều), tiếp theo các phần trước.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s5-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop45-bai-moi-9.test.js.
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
    var kind = /đúng chưa/.test(prompt.vi) ? 'find-error' : /Nếu /.test(prompt.vi) ? 'what-if' : /-tt\d$/.test(id) ? 'real-world' : /\d/.test(right.vi) ? 'compute' : 'explain';
    var x = { id: id, type: 'mcq', kind: kind, level: id.replace(/-(de|tt)\d$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 4 }; }
  var GOAL = { vi: 'Mỗi kĩ năng 4 câu: hiểu, dùng, gặp ngoài đời và đổi một điều.', en: 'Four questions per skill: understand, use, real life, and change one thing.' };

  KL.khoahoc5BaiMoi8Drills = [
    {
      id: "khoahoc5-bm-nang-gio-nuoc-2", title: {"vi":"Khoa học 5 · Nắng, gió, nước chảy (thêm)","en":"Science 5 · Sun, wind and water (more)"}, goal: GOAL,
      levels: [
        lv("s5-ce-uses", "Dùng thẳng hay làm ra điện", "Direct use or making electricity"),
        lv("s5-ce-limits", "Lúc mạnh, lúc yếu", "Strong times and weak times")
      ],
      questions: [
        q("s5-ce-uses-de3", "s5-clean-energy", 1,
          {"vi":"Bảng ghi mỗi nơi sẵn có gì và đang cần gì. Những nơi nào chỉ cần dùng thẳng nguồn có sẵn, không phải làm ra điện?","en":"The table shows what each place has and what it needs. Which places can use their source directly, without making electricity?"},
          {"vi":"Nơi A và nơi D","en":"Place A and Place D"},
          [{"vi":"Nơi A và nơi B","en":"Place A and Place B","loi":{"vi":"Hai nơi cùng có nắng. Nhưng ánh nắng có làm bóng đèn sáng thẳng được không?","en":"Both have sun. But can sunshine light a lamp directly?"}},
            {"vi":"Nơi B và nơi C","en":"Place B and Place C","loi":{"vi":"Đèn và tủ lạnh chạy nhờ thứ gì?","en":"What do a lamp and a fridge run on?"}},
            {"vi":"Chỉ có nơi A","en":"Only Place A","loi":{"vi":"Con nghĩ tới cối xay đặt bên suối. Cối quay nhờ gì?","en":"Think of a mill beside a stream. What turns it?"}}],
          {"vi":"Nắng làm nóng nước trong bình, nước suối đẩy cối xay quay: nơi A và D dùng thẳng. Đèn và tủ lạnh phải có điện.","en":"Sunshine heats water in a tank, and a stream turns a mill, so A and D use the source directly. A lamp and a fridge need electricity."},
          {"loai":"bang","cot":[{"vi":"Nơi","en":"Place"},{"vi":"Có sẵn","en":"Has"},{"vi":"Đang cần","en":"Needs"}],"hang":[[{"vi":"Nơi A","en":"Place A"},{"vi":"Nắng","en":"Sun"},{"vi":"Nước ấm","en":"Hot water"}],[{"vi":"Nơi B","en":"Place B"},{"vi":"Nắng","en":"Sun"},{"vi":"Đèn điện","en":"Lamps"}],[{"vi":"Nơi C","en":"Place C"},{"vi":"Gió","en":"Wind"},{"vi":"Tủ lạnh","en":"Fridge"}],[{"vi":"Nơi D","en":"Place D"},{"vi":"Suối","en":"Stream"},{"vi":"Xay thóc","en":"Milling"}]],"alt":{"vi":"Bảng bốn nơi: nơi A có nắng, cần nước ấm; nơi B có nắng, cần đèn điện; nơi C có gió, cần tủ lạnh; nơi D có suối, cần xay thóc.","en":"Table of four places: A has sun, needs hot water; B has sun, needs lamps; C has wind, needs a fridge; D has a stream, needs to mill rice."}}),
        q("s5-ce-uses-de4", "s5-clean-energy", 3,
          {"vi":"Sơ đồ ghi cách một cối xay gió làm việc. Muốn dùng ngọn gió ấy để thắp đèn thì phải đổi gì?","en":"The diagram shows how a windmill works. What must change so that the same wind can light a lamp?"},
          {"vi":"Thay cối đá bằng máy phát điện","en":"Swap the millstone for a generator"},
          [{"vi":"Thay gió bằng ánh nắng","en":"Swap the wind for sunshine","loi":{"vi":"Đề muốn vẫn dùng ngọn gió ấy. Gió làm cánh quay được rồi mà.","en":"The question wants to keep using the wind. It already turns the sails."}},
            {"vi":"Thay cánh quạt bằng tấm pin mặt trời","en":"Swap the sails for a solar panel","loi":{"vi":"Gió thổi vào tấm pin mặt trời thì tấm pin có làm ra điện không?","en":"If wind blows on a solar panel, does it make electricity?"}},
            {"vi":"Không đổi gì, nối dây đèn vào cối","en":"Nothing, just wire the lamp to the stone","loi":{"vi":"Cối đá quay thì làm được việc gì? Có làm ra điện không?","en":"What does a turning millstone do? Does it make electricity?"}}],
          {"vi":"Cánh quạt đã quay nhờ gió. Nối cánh với máy phát điện thay cho cối đá thì có điện thắp đèn. Đó là cách tua-bin gió làm việc.","en":"The wind already turns the sails. Join them to a generator instead of the millstone and there is electricity for the lamp. That is how a wind turbine works."},
          {"loai":"day","o":[{"vi":"Gió thổi","en":"Wind blows"},{"vi":"Cánh quạt quay","en":"Sails turn"},{"vi":"Cối đá quay, xay bột","en":"Millstone turns, grinds flour"}],"alt":{"vi":"Sơ đồ ba bước: gió thổi; cánh quạt quay; cối đá quay, xay bột.","en":"Three-step chain: wind blows; sails turn; millstone turns and grinds flour."}}),
        q("s5-ce-uses-tt3", "s5-clean-energy", 0,
          {"vi":"Ngoài biển có chiếc thuyền buồm đang chạy. Trên bờ có trạm điện gió thắp đèn cho làng. Hai nơi dùng gió khác nhau thế nào?","en":"A sailing boat moves along at sea. On the shore, a wind station lights the village. How do they use the wind differently?"},
          {"vi":"Thuyền dùng thẳng, trạm đổi gió thành điện","en":"The boat uses it directly, the station makes electricity"},
          [{"vi":"Thuyền đổi gió thành điện, trạm dùng thẳng","en":"The boat makes electricity, the station uses it directly","loi":{"vi":"Cánh buồm căng lên thì thuyền chạy. Có cần dây điện nào không?","en":"The sail fills and the boat moves. Does it need any wires?"}},
            {"vi":"Cả hai đều dùng thẳng sức gió","en":"Both use the wind directly","loi":{"vi":"Gió có thổi thẳng vào bóng đèn cho đèn sáng không?","en":"Does the wind blow on the bulbs to light them?"}},
            {"vi":"Cả hai đều đổi gió thành điện","en":"Both turn the wind into electricity","loi":{"vi":"Gió đẩy vào đâu làm chiếc thuyền chạy?","en":"What does the wind push to move the boat?"}}],
          {"vi":"Gió đẩy cánh buồm làm thuyền chạy ngay. Ở trạm, gió quay tua-bin làm ra điện, rồi điện mới thắp đèn.","en":"The wind pushes the sail and the boat moves at once. At the station the wind turns a turbine to make electricity, and that lights the lamps."}),
        q("s5-ce-uses-tt4", "s5-clean-energy", 2,
          {"vi":"Một tấm pin mặt trời làm ra nhiều điện vào ngày đông nắng to, trời lạnh 16 °C. Nếu là ngày hè nóng 34 °C nhưng mây đen kín trời thì điện ít hơn hẳn. Tấm pin cần gì?","en":"A solar panel makes plenty of electricity on a cold 16 °C winter day with bright sun. On a hot 34 °C summer day under thick dark clouds it makes far less. What does the panel need?"},
          {"vi":"Nắng sáng, không cần trời nóng","en":"Bright sun, not hot weather"},
          [{"vi":"Trời nóng, không cần nắng sáng","en":"Hot weather, not bright sun","loi":{"vi":"Ngày nào nóng hơn? Ngày ấy có nhiều điện hơn không?","en":"Which day was hotter? Did it give more electricity?"}},
            {"vi":"Trời lạnh, không cần nắng sáng","en":"Cold weather, not bright sun","loi":{"vi":"Ban đêm mùa đông cũng lạnh. Lúc ấy tấm pin có làm ra điện không?","en":"Winter nights are cold too. Does the panel make electricity then?"}},
            {"vi":"Vừa nắng sáng vừa trời nóng","en":"Both bright sun and hot weather","loi":{"vi":"Ngày có nhiều điện trong đề là ngày nóng hay ngày lạnh?","en":"In the question, was the day with more electricity hot or cold?"}}],
          {"vi":"Ngày lạnh mà nắng to vẫn nhiều điện, ngày nóng mà nhiều mây thì ít. Tấm pin đổi ánh sáng thành điện, không cần trời nóng.","en":"The cold sunny day gave plenty and the hot cloudy day gave little. A panel turns light into electricity. It does not need heat."}),
        q("s5-ce-limits-de3", "s5-clean-energy", 2,
          {"vi":"Biểu đồ ghi số phần điện (số minh hoạ) một tấm pin mặt trời làm ra trong ngày. Nhà cần 4 phần mỗi buổi. Phần dư buổi trưa trữ hết cho buổi tối. Buổi tối đủ hay thiếu?","en":"The pictogram shows made-up units of electricity from a solar panel in one day. The home needs 4 units each time. All the extra from midday is stored for the evening. Is there enough in the evening?"},
          {"vi":"Thiếu 2 phần","en":"2 units short"},
          [{"vi":"Thiếu 4 phần","en":"4 units short","loi":{"vi":"Buổi tối tấm pin nghỉ. Nhưng trong pin trữ có chút điện nào không?","en":"The panel rests in the evening. But is there anything in the battery?"}},
            {"vi":"Thừa 2 phần","en":"2 units extra","loi":{"vi":"Buổi trưa thừa chừng ấy. Đem sang buổi tối thì có đủ dùng không?","en":"That is the extra at midday. Is it enough for the whole evening?"}},
            {"vi":"Vừa đủ","en":"Just enough","loi":{"vi":"Buổi trưa nhà cũng dùng điện. Trừ phần ấy đi rồi còn dư bao nhiêu?","en":"The home uses electricity at midday too. After that, how much is extra?"}}],
          {"vi":"Buổi trưa làm ra 6 phần, dùng 4 phần, dư 2 phần. Buổi tối cần 4 phần mà chỉ có 2 phần trữ lại nên thiếu 2 phần.","en":"Midday makes 6 units and uses 4, so 2 are extra. The evening needs 4 but has only the 2 stored units, so it is 2 short."},
          {"loai":"tranh","moiHinh":1,"vat":{"vi":"phần điện","en":"unit"},"hang":[{"soHinh":3,"nhan":{"vi":"Sáng","en":"Morning"}},{"soHinh":6,"nhan":{"vi":"Trưa","en":"Midday"}},{"soHinh":4,"nhan":{"vi":"Chiều","en":"Afternoon"}},{"soHinh":0,"nhan":{"vi":"Tối","en":"Evening"}}],"alt":{"vi":"Biểu đồ tranh số phần điện minh hoạ (mỗi hình 1 phần): Sáng 3, Trưa 6, Chiều 4, Tối 0.","en":"Pictograph of illustrative electricity units (1 unit per icon): Morning 3, Midday 6, Afternoon 4, Evening 0."}}),
        q("s5-ce-limits-de4", "s5-clean-energy", 0,
          {"vi":"Một nhà cần 5 phần điện mỗi buổi và không có pin trữ. Bảng ghi số phần điện (số minh hoạ) làm ra theo hai cách lắp. Nên chọn cách nào?","en":"A home needs 5 units of electricity each time and has no storage battery. The table shows made-up units from two set-ups. Which one is better?"},
          {"vi":"Cách 2, vì buổi nào cũng đủ","en":"Set-up 2, there is always enough"},
          [{"vi":"Cách 1, vì buổi trưa nhiều nhất","en":"Set-up 1, it makes the most at midday","loi":{"vi":"Điện dư buổi trưa có để dành tới tối được không, khi không có pin trữ?","en":"Can the extra from midday be kept till evening without a battery?"}},
            {"vi":"Cách nào cũng được, vì tổng bằng nhau","en":"Either, the totals are equal","loi":{"vi":"Tổng cả ngày bằng nhau. Nhưng từng buổi thì sao?","en":"The totals for the day are equal. What about each time of day?"}},
            {"vi":"Không cách nào đủ cho buổi tối","en":"Neither is enough for the evening","loi":{"vi":"Con so từng số ở cột buổi tối với số phần nhà cần.","en":"Compare each number in the evening column with what the home needs."}}],
          {"vi":"Cả hai cách đều làm ra 16 phần một ngày. Nhưng cách 1 buổi tối không có điện. Cách 2 buổi nào cũng có từ 5 phần trở lên.","en":"Both set-ups make 16 units a day. But Set-up 1 has none in the evening. Set-up 2 has at least 5 every time."},
          {"loai":"bang","cot":[{"vi":"Cách","en":"Set-up"},{"vi":"Sáng","en":"Morning"},{"vi":"Trưa","en":"Midday"},{"vi":"Tối","en":"Evening"}],"hang":[[{"vi":"Cách 1","en":"No. 1"},"6","10","0"],[{"vi":"Cách 2","en":"No. 2"},"5","6","5"]],"alt":{"vi":"Bảng số phần điện: cách 1 sáng 6, trưa 10, tối 0; cách 2 sáng 5, trưa 6, tối 5.","en":"Table of units: Set-up 1 morning 6, midday 10, evening 0; Set-up 2 morning 5, midday 6, evening 5."}}),
        q("s5-ce-limits-tt3", "s5-clean-energy", 3,
          {"vi":"Nhà Vy có tấm pin mặt trời trên mái, không có pin trữ. Hôm nay nắng to. Người lớn nên bật máy giặt lúc nào để dùng được nhiều điện mặt trời nhất?","en":"Vy’s home has solar panels on the roof and no storage battery. Today is very sunny. When should an adult run the washing machine to use the most solar electricity?"},
          {"vi":"Giữa trưa, khi nắng to nhất","en":"At midday, when the sun is strongest"},
          [{"vi":"Buổi tối, khi cả nhà đã về","en":"In the evening, when everyone is home","loi":{"vi":"Buổi tối tấm pin có còn ánh nắng để làm ra điện không?","en":"Is there still sunlight for the panels in the evening?"}},
            {"vi":"Sáng sớm, khi trời còn mát","en":"Early morning, while it is cool","loi":{"vi":"Lúc mặt trời mới mọc, nắng mạnh hay yếu?","en":"When the sun has just come up, is the sunlight strong or weak?"}},
            {"vi":"Lúc nào cũng được, vì nắng miễn phí","en":"Any time, because sunshine is free","loi":{"vi":"Nắng miễn phí, nhưng có phải lúc nào cũng có như nhau không?","en":"Sunshine is free, but is there the same amount all day?"}}],
          {"vi":"Không có pin trữ thì điện làm ra lúc nào phải dùng lúc ấy. Giữa trưa nắng mạnh nhất nên tấm pin làm ra nhiều điện nhất.","en":"Without a battery, electricity must be used when it is made. At midday the sun is strongest, so the panels make the most."}),
        q("s5-ce-limits-tt4", "s5-clean-energy", 1,
          {"vi":"Đèn sân có tấm pin mặt trời và pin trữ, tối nào cũng sáng tới khuya. Nếu mây đen che kín trời suốt mấy ngày liền thì buổi tối đèn dễ thế nào?","en":"A garden lamp has a solar panel and a storage battery. It stays on until late every night. If thick dark clouds cover the sky for several days, what is likely to happen in the evening?"},
          {"vi":"Tắt sớm hơn mọi khi","en":"It goes out earlier than usual"},
          [{"vi":"Vẫn sáng tới khuya như cũ","en":"It stays on until late as before","loi":{"vi":"Pin trữ được nạp nhờ đâu? Mấy ngày ấy có nạp được như trước không?","en":"What charges the battery? Does it get as much on those days?"}},
            {"vi":"Sáng lâu hơn, vì trời mát","en":"It stays on longer, as it is cooler","loi":{"vi":"Trời mát hơn, nhưng tấm pin có nhận thêm ánh sáng không?","en":"It is cooler, but does the panel get more light?"}},
            {"vi":"Sáng bằng ánh trăng thay cho nắng","en":"It uses moonlight instead of sun","loi":{"vi":"Trời đầy mây thì ánh trăng có tới được tấm pin không?","en":"With thick clouds, can moonlight reach the panel?"}}],
          {"vi":"Pin trữ chỉ chứa điện mà tấm pin đã làm ra. Mấy ngày ít nắng thì nạp được ít nên đèn hết điện sớm hơn.","en":"The battery holds only what the panel has made. With little sun for days it gets little charge, so the lamp runs out earlier."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { khoahoc5: KL.khoahoc5BaiMoi8Drills };
})(typeof window === 'undefined' ? globalThis : window);
