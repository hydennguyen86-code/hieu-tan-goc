/* Bộ luyện Khoa học 5 cho các bài mới, phần 16: 2 kĩ năng, mỗi kĩ năng 4 câu thêm (de3, de4 hiểu và dùng; tt3, tt4 đời thực, đổi một điều), tiếp theo các phần trước.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s5-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop45-bai-moi-14.test.js.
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

  KL.khoahoc5BaiMoi13Drills = [
    {
      id: "khoahoc5-bm-chat-moi-2", title: {"vi":"Khoa học 5 · Chất cũ hay chất mới (thêm)","en":"Science 5 · Same or new substance (more)"}, goal: GOAL,
      levels: [
        lv("s5-ns-distinguish", "Chất cũ hay chất mới", "Same or new substance"),
        lv("s5-ns-protect", "Giữ đồ vật lâu hỏng", "Making things last")
      ],
      questions: [
        q("s5-ns-distinguish-de3", "s5-new-substance", 1,
          {"vi":"Người lớn làm hai việc với đường trắng, kết quả ghi trong bảng. Việc nào tạo ra chất mới?","en":"An adult does two things with white sugar, and the table shows the results. Which one makes a new substance?"},
          {"vi":"Chỉ đun tới cháy","en":"Only heating it until it burns"},
          [{"vi":"Chỉ khuấy vào nước","en":"Only stirring it into water","loi":{"vi":"Nước đường còn ngọt không? Vậy đường có còn đó không?","en":"Is the sugar water still sweet? So is the sugar still there?"}},
            {"vi":"Cả hai việc","en":"Both of them","loi":{"vi":"Con xét từng dòng: tính chất nào còn, tính chất nào mất?","en":"Take each row in turn. Which properties stay and which are lost?"}},
            {"vi":"Không việc nào","en":"Neither of them","loi":{"vi":"Thứ đen và khét có còn giống đường không?","en":"Is the black, burnt-smelling stuff still like sugar?"}}],
          {"vi":"Đường tan thì không nhìn thấy hạt nữa nhưng nước vẫn ngọt: đường còn nguyên. Đun cháy thì màu, mùi đều khác hẳn, đó là chất mới.","en":"When sugar dissolves you cannot see the grains, but the water is sweet, so the sugar is still there. Burnt sugar has a quite different colour and smell: it is a new substance."},
          {"loai":"bang","cot":[{"vi":"Việc làm","en":"Action"},{"vi":"Kết quả","en":"Result"}],"hang":[[{"vi":"Khuấy vào nước","en":"Stir into water"},{"vi":"Trong, vẫn ngọt","en":"Clear, still sweet"}],[{"vi":"Đun tới cháy","en":"Heat until burnt"},{"vi":"Đen, mùi khét","en":"Black, burnt smell"}]],"alt":{"vi":"Bảng: khuấy vào nước thì trong, vẫn ngọt; đun tới cháy thì đen, mùi khét.","en":"Table: stirred into water, clear and still sweet; heated until burnt, black with a burnt smell."}}),
        q("s5-ns-distinguish-de4", "s5-new-substance", 3,
          {"vi":"An trộn màu nước để tô cây, rồi nghĩ như trong sơ đồ. Bài làm của An đúng chưa? Nếu chưa thì sai từ bước nào?","en":"An mixes watercolours to paint a tree, then thinks as shown. Is An’s work right? If not, which step goes wrong first?"},
          {"vi":"Sai từ bước 3","en":"It goes wrong at step 3"},
          [{"vi":"Đúng cả ba bước","en":"All three steps are right","loi":{"vi":"Để khô rồi soi kĩ, hai thứ màu ban đầu có mất đi không?","en":"Have the two first colours really gone, or are they only mixed?"}},
            {"vi":"Sai từ bước 1","en":"It goes wrong at step 1","loi":{"vi":"Bước này chỉ kể việc An đã làm.","en":"This step only says what An did."}},
            {"vi":"Sai từ bước 2","en":"It goes wrong at step 2","loi":{"vi":"Màu xanh dương trộn với màu vàng thì nhìn ra màu gì?","en":"What colour do you see when blue and yellow are mixed?"}}],
          {"vi":"Hai thứ màu chỉ trộn lẫn vào nhau, chất màu vẫn như cũ. Đổi màu là dấu hiệu nên để ý, nhưng một mình nó chưa đủ để nói có chất mới.","en":"The two paints are only mixed, and each is still the same. A colour change is worth noticing, but on its own it does not prove there is a new substance."},
          {"loai":"day","o":[{"vi":"Trộn màu xanh với màu vàng","en":"Mix blue with yellow"},{"vi":"Màu đổi thành xanh lá","en":"The colour turns green"},{"vi":"Đổi màu nên có chất mới","en":"New colour: new substance"}],"alt":{"vi":"Sơ đồ ba bước làm của An: Trộn màu xanh với màu vàng; tiếp theo Màu đổi thành xanh lá; tiếp theo Đổi màu nên có chất mới.","en":"Three-step chain of An’s work: Mix blue with yellow; then The colour turns green; then New colour: new substance."}}),
        q("s5-ns-distinguish-tt3", "s5-new-substance", 0,
          {"vi":"Miếng bơ để trên đĩa ấm thì chảy lỏng ra. Cất vào tủ lạnh, bơ đông lại, vẫn thơm và béo như trước. Bơ có thành chất mới không?","en":"A piece of butter melts on a warm plate. In the fridge it sets again and smells and tastes just as before. Has it become a new substance?"},
          {"vi":"Không, bơ chỉ đổi thể","en":"No, it only changed state"},
          [{"vi":"Có, lúc chảy lỏng ra","en":"Yes, when it melted","loi":{"vi":"Bơ lỏng còn mùi và vị của bơ không?","en":"Does melted butter still smell and taste like butter?"}},
            {"vi":"Có, lúc đông lại","en":"Yes, when it set again","loi":{"vi":"Nước đông thành đá thì có thành chất khác không?","en":"When water freezes, does it become something else?"}},
            {"vi":"Có, vì hình miếng bơ đã khác","en":"Yes, as the piece has a new shape","loi":{"vi":"Cắt miếng bơ ra thì hình cũng khác. Chất bơ có đổi không?","en":"Cutting butter changes its shape too. Does the butter itself change?"}}],
          {"vi":"Rắn thành lỏng rồi lại rắn là đổi thể. Mùi, vị và chất bơ vẫn như cũ nên không có chất mới.","en":"Solid to liquid and back to solid is a change of state. The smell, taste and butter itself stay the same, so there is no new substance."}),
        q("s5-ns-distinguish-tt4", "s5-new-substance", 2,
          {"vi":"Cây nến người lớn thắp trên bánh sinh nhật: sáp chảy xuống rồi đông lại ở chân nến, còn khói bay lên. Điều nào đúng?","en":"An adult lights a candle on a birthday cake. Wax runs down and sets at the bottom, and smoke rises. Which is true?"},
          {"vi":"Sáp đông lại là chất cũ, khói là chất mới","en":"The set wax is the old substance, the smoke is new"},
          [{"vi":"Sáp đông lại là chất mới, khói là chất cũ","en":"The set wax is new, the smoke is the old substance","loi":{"vi":"Sáp ở chân nến còn giống sáp của cây nến không?","en":"Is the wax at the bottom still like the wax of the candle?"}},
            {"vi":"Cả hai đều là chất cũ","en":"Both are the old substance","loi":{"vi":"Trước khi thắp, trong cây nến có khói không?","en":"Was there any smoke in the candle before it was lit?"}},
            {"vi":"Cả hai đều là chất mới","en":"Both are new substances","loi":{"vi":"Sáp chảy rồi đông lại thì khác gì bơ chảy rồi đông lại?","en":"How is wax that melts and sets different from butter that does the same?"}}],
          {"vi":"Một cây nến có cả hai kiểu biến đổi: sáp chảy rồi đông chỉ là đổi thể, còn sáp cháy thì sinh ra khói và khí, là chất mới.","en":"A candle shows both kinds of change. Wax that melts and sets only changes state, but wax that burns gives smoke and gas, which are new substances."}),
        q("s5-ns-protect-de3", "s5-new-substance", 2,
          {"vi":"Biểu đồ ghi số ngày đinh sắt còn sáng, chưa gỉ, ở ba cách để (số minh hoạ). Điều nào rút ra được?","en":"The chart shows how many days an iron nail stays bright, with no rust, kept in three ways (example numbers). What does it tell us?"},
          {"vi":"Bôi dầu thì đinh lâu gỉ hơn","en":"With oil, the nail takes longer to rust"},
          [{"vi":"Bôi dầu thì đinh không bao giờ gỉ","en":"With oil, the nail never rusts","loi":{"vi":"Cột bôi dầu cao tới bao nhiêu? Sau đó thì sao?","en":"How high is the oil bar? What happens after that?"}},
            {"vi":"Chỉ nước muối mới làm đinh gỉ","en":"Only salt water makes the nail rust","loi":{"vi":"Đinh ngâm nước mưa có gỉ không? Con nhìn cột thứ hai.","en":"Did the nail in rainwater rust? Look at the second bar."}},
            {"vi":"Nước mưa làm đinh gỉ nhanh nhất","en":"Rainwater makes the nail rust fastest","loi":{"vi":"Mau gỉ nhất là cột cao nhất hay thấp nhất?","en":"Does the fastest rust have the tallest bar or the shortest?"}}],
          {"vi":"Đinh bôi dầu sáng được 18 ngày, lâu nhất trong ba cách, vì lớp dầu ngăn nước và không khí chạm vào sắt. Dầu trôi đi thì đinh vẫn gỉ.","en":"The oiled nail stays bright for 18 days, the longest of the three, because oil keeps water and air off the iron. Once the oil wears off it can still rust."},
          {"loai":"cot","donVi":{"vi":"ngày","en":"days"},"vach":2,"cot":[{"so":2,"nhan":{"vi":"Nước muối","en":"Salt water"}},{"so":6,"nhan":{"vi":"Nước mưa","en":"Rainwater"}},{"so":18,"nhan":{"vi":"Bôi dầu","en":"With oil"}}],"alt":{"vi":"Biểu đồ cột số ngày đinh chưa gỉ: nước muối 2 ngày, nước mưa 6 ngày, bôi dầu 18 ngày.","en":"Bar chart of days without rust: salt water 2 days, rainwater 6 days, with oil 18 days."}}),
        q("s5-ns-protect-de4", "s5-new-substance", 0,
          {"vi":"Lọ rong biển sấy có một gói hút ẩm nhỏ. Nếu để lọ mở nắp suốt mấy ngày trời ẩm thì rong biển thế nào?","en":"A jar of dried seaweed has a small packet that takes in damp. If the jar is left open for several damp days, what happens to the seaweed?"},
          {"vi":"Bị ỉu, vì hơi ẩm vào liên tục","en":"It goes soft, as damp keeps coming in"},
          [{"vi":"Vẫn giòn, vì gói hút hết hơi ẩm","en":"It stays crisp, as the packet takes in all the damp","loi":{"vi":"Gói nhỏ hút được mãi không? Hơi ẩm trong phòng nhiều tới đâu?","en":"Can a small packet go on for ever? How much damp is there in a room?"}},
            {"vi":"Giòn hơn, vì có thêm không khí","en":"It gets crisper, as there is more air","loi":{"vi":"Không khí ngày ẩm mang theo thứ gì?","en":"What does the air carry on a damp day?"}},
            {"vi":"Vẫn giòn, vì gói làm lạnh cả lọ","en":"It stays crisp, as the packet cools the jar","loi":{"vi":"Gói này làm lạnh hay lấy bớt hơi ẩm?","en":"Does the packet cool things or take in damp?"}}],
          {"vi":"Gói chỉ giữ được khô trong lọ đậy kín. Mở nắp mãi thì gói no ẩm, rong biển ỉu rồi có thể mốc. Gói này không được mở, không được ăn.","en":"The packet only keeps a closed jar dry. If the jar stays open, the packet fills with damp, and the seaweed goes soft and may turn mouldy. Never open or eat the packet."}),
        q("s5-ns-protect-tt3", "s5-new-substance", 3,
          {"vi":"Cô Út rửa dao thép xong, bọc ngay vào túi ni-lông thật kín để dao khỏi ẩm. Hôm sau lưỡi dao có đốm gỉ. Vì sao?","en":"Aunt Ut washes a steel knife and at once seals it tightly in a plastic bag to keep damp away. Next day the blade has spots of rust. Why?"},
          {"vi":"Nước còn đọng bị giữ lại trong túi","en":"Water left on it was trapped in the bag"},
          [{"vi":"Túi ni-lông làm thép gỉ","en":"The plastic makes steel rust","loi":{"vi":"Bọc một con dao đã khô thì có gỉ nhanh như vậy không?","en":"Would a dry knife rust that fast in the same bag?"}},
            {"vi":"Trong túi thiếu không khí","en":"There is too little air in the bag","loi":{"vi":"Sắt thép cần không khí để gỉ hay để khỏi gỉ?","en":"Does steel need air to rust, or to stop rusting?"}},
            {"vi":"Rửa dao làm thép yếu đi","en":"Washing makes the steel weak","loi":{"vi":"Dao rửa hằng ngày rồi lau khô thì có gỉ không?","en":"Does a knife rust if it is washed and dried every day?"}}],
          {"vi":"Dao gỉ khi gặp cả nước lẫn không khí. Bọc lúc còn ướt là giữ nước sát lưỡi dao. Người lớn nên lau thật khô rồi mới cất.","en":"A knife rusts when it meets both water and air. Wrapping it wet keeps the water on the blade. An adult should dry it well before putting it away."}),
        q("s5-ns-protect-tt4", "s5-new-substance", 1,
          {"vi":"Cá tươi để ngoài một ngày đã ươn. Cá phơi thật khô thì để được lâu hơn nhiều. Vì sao?","en":"Fresh fish left out goes bad in a day. Fish that has been dried well keeps much longer. Why?"},
          {"vi":"Trong cá khô còn rất ít nước","en":"There is very little water left in dried fish"},
          [{"vi":"Nắng đã biến cá thành chất không hỏng được","en":"The sun turned it into something that cannot spoil","loi":{"vi":"Cá khô để chỗ ẩm lâu ngày có bị mốc không?","en":"Can dried fish go mouldy if it is left somewhere damp?"}},
            {"vi":"Cá khô không cho không khí lọt vào","en":"Dried fish lets no air in","loi":{"vi":"Con cá khô để ngoài có tiếp xúc với không khí không?","en":"Does dried fish left out touch the air?"}},
            {"vi":"Cá khô lúc nào cũng lạnh hơn cá tươi","en":"Dried fish is always colder than fresh fish","loi":{"vi":"Hai con cá để cùng một chỗ thì có con nào lạnh hơn mãi không?","en":"If both are kept in the same place, does one stay colder?"}}],
          {"vi":"Vi khuẩn và nấm mốc cần nước mới sinh sôi nhanh. Phơi khô lấy bớt nước nên cá biến đổi chậm lại. Cá khô vẫn phải cất chỗ khô, có mốc thì bỏ.","en":"Bacteria and mould need water to grow fast. Drying takes water away, so the fish changes more slowly. Dried fish must still be kept dry, and thrown away if it goes mouldy."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { khoahoc5: KL.khoahoc5BaiMoi13Drills };
})(typeof window === 'undefined' ? globalThis : window);
