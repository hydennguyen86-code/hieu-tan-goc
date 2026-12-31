/* Bộ luyện Khoa học 5 cho các bài mới, phần 17: 2 kĩ năng, mỗi kĩ năng 4 câu thêm (de3, de4 hiểu và dùng; tt3, tt4 đời thực, đổi một điều), tiếp theo các phần trước.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s5-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop45-bai-moi-15.test.js.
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

  KL.khoahoc5BaiMoi14Drills = [
    {
      id: "khoahoc5-bm-chat-dot-2", title: {"vi":"Khoa học 5 · Chất đốt (thêm)","en":"Science 5 · Fuels (more)"}, goal: GOAL,
      levels: [
        lv("s5-fu-types", "Các loại chất đốt", "Kinds of fuel"),
        lv("s5-fu-save", "Đun nấu đỡ tốn chất đốt", "Cook with less fuel")
      ],
      questions: [
        q("s5-fu-types-de3", "s5-fuels", 1,
          {"vi":"Bảng ghi ba bếp củi, bếp nào cũng thiếu một điều nên chưa cháy. Theo thứ tự từ Bếp 1 tới Bếp 3, mỗi bếp thiếu gì?","en":"The table shows three wood stoves. Each lacks one thing, so none is burning. In order from Stove 1 to Stove 3, what does each one lack?"},
          {"vi":"Không khí, củi, lửa mồi","en":"Air, wood, a flame to start"},
          [{"vi":"Củi, không khí, lửa mồi","en":"Wood, air, a flame to start","loi":{"vi":"Bếp nào đã có củi khô rồi? Con soát lại từng dòng.","en":"Which stoves already have dry wood? Check each row."}},
            {"vi":"Lửa mồi, củi, không khí","en":"A flame to start, wood, air","loi":{"vi":"Cửa gió bít kín thì thứ gì không vào được?","en":"If the air hole is blocked, what cannot get in?"}},
            {"vi":"Không khí, lửa mồi, củi","en":"Air, a flame to start, wood","loi":{"vi":"Con xem lại cột ghi củi ở hai bếp sau.","en":"Look again at the wood column for the last two stoves."}}],
          {"vi":"Muốn cháy phải đủ ba điều: có chất đốt, có không khí, và đủ nóng để bắt lửa. Thiếu một điều là không cháy. Việc nhóm bếp là của người lớn.","en":"Burning needs three things: fuel, air, and enough heat to catch fire. If one is missing, nothing burns. Lighting a stove is a job for adults."},
          {"loai":"bang","cot":[{"vi":"Bếp","en":"Stove"},{"vi":"Củi","en":"Wood"},{"vi":"Cửa gió","en":"Air hole"},{"vi":"Mồi lửa","en":"Lit"}],"hang":[["1",{"vi":"Có","en":"Yes"},{"vi":"Bít kín","en":"Shut"},{"vi":"Có","en":"Yes"}],["2",{"vi":"Hết","en":"None"},{"vi":"Mở","en":"Open"},{"vi":"Có","en":"Yes"}],["3",{"vi":"Có","en":"Yes"},{"vi":"Mở","en":"Open"},{"vi":"Chưa","en":"No"}]],"alt":{"vi":"Bảng ba bếp: bếp 1 có củi, cửa gió bít kín, có mồi lửa; bếp 2 hết củi, cửa gió mở, có mồi lửa; bếp 3 có củi, cửa gió mở, chưa mồi lửa.","en":"Table of three stoves: stove 1 has wood, air hole shut, lit; stove 2 has no wood, air hole open, lit; stove 3 has wood, air hole open, not lit."}}),
        q("s5-fu-types-de4", "s5-fuels", 3,
          {"vi":"Hai bó củi cùng loại cây: một bó phơi khô, một bó mới dầm mưa. Người lớn nhóm bếp thì bó ướt mãi không bén lửa. Vì sao?","en":"Two bundles of wood come from the same kind of tree. One is dry, the other has been in the rain. When an adult lights the stove, the wet one will not catch. Why?"},
          {"vi":"Sức nóng mất vào việc làm khô nước","en":"The heat goes into drying the water"},
          [{"vi":"Nước mưa đã biến gỗ thành chất khác","en":"Rain turned the wood into something else","loi":{"vi":"Đem bó củi ấy phơi thật khô thì có cháy được không?","en":"If that bundle is dried well, will it burn?"}},
            {"vi":"Củi ướt không còn là chất đốt rắn","en":"Wet wood is no longer a solid fuel","loi":{"vi":"Củi ngấm nước có chảy ra như dầu không?","en":"Does wet wood flow like oil?"}},
            {"vi":"Không khí không tới được củi ướt","en":"Air cannot reach wet wood","loi":{"vi":"Hai bó xếp như nhau thì không khí quanh hai bó có khác nhau không?","en":"If both are stacked the same way, is the air around them different?"}}],
          {"vi":"Củi phải đủ nóng mới bắt lửa. Ở bó ướt, sức nóng làm nước bay hơi trước, nên củi mãi chưa đủ nóng, lại nhiều khói.","en":"Wood must get hot enough to catch fire. In the wet bundle the heat first turns water into vapour, so the wood stays too cool and gives a lot of smoke."}),
        q("s5-fu-types-tt3", "s5-fuels", 0,
          {"vi":"Cô giáo thắp hai cây nến giống nhau rồi cùng lúc úp kín: một cây dưới cốc to, một cây dưới cốc nhỏ. Cây nào tắt sau?","en":"A teacher lights two candles that are the same, then covers both at the same moment: one with a big glass, one with a small glass. Which goes out later?"},
          {"vi":"Cây dưới cốc to, vì có nhiều không khí hơn","en":"The one in the big glass, as it has more air"},
          [{"vi":"Cây dưới cốc nhỏ, vì hơi nóng ít bay mất hơn","en":"The one in the small glass, as it keeps more heat","loi":{"vi":"Úp kín rồi thì thứ gì không vào thêm được nữa?","en":"Once it is covered, what can no longer get in?"}},
            {"vi":"Hai cây tắt cùng lúc, vì nến giống hệt nhau","en":"Both at once, as the candles are the same","loi":{"vi":"Nến giống nhau, còn hai chiếc cốc thì khác nhau ở đâu?","en":"The candles are the same, but how do the glasses differ?"}},
            {"vi":"Không cây nào tắt, vì sáp vẫn còn nhiều","en":"Neither, as there is still plenty of wax","loi":{"vi":"Có chất đốt thôi đã đủ để cháy chưa?","en":"Is fuel alone enough for burning?"}}],
          {"vi":"Lửa cần không khí mới. Úp kín thì lửa dùng dần phần không khí trong cốc, tới lúc không còn đủ thì tắt. Cốc to chứa nhiều hơn nên cháy lâu hơn.","en":"A flame needs fresh air. When covered, it slowly uses the air in the glass and goes out once there is not enough. The big glass holds more, so it burns longer."}),
        q("s5-fu-types-tt4", "s5-fuels", 2,
          {"vi":"Trong kho của người lớn có bao than, can dầu hoả và bình ga. Nếu cả ba cùng bị thủng một lỗ nhỏ thì thứ nào thoát ra mà mắt khó thấy nhất?","en":"An adult’s store has a sack of coal, a can of paraffin oil and a gas bottle. If each had a small hole, which would escape in a way that is hardest to see?"},
          {"vi":"Ga trong bình","en":"Gas from the bottle"},
          [{"vi":"Than trong bao","en":"Coal from the sack","loi":{"vi":"Than ở thể nào? Rơi ra thì nằm ở đâu?","en":"Is coal solid, liquid or gas? Where would it end up?"}},
            {"vi":"Dầu hoả trong can","en":"Oil from the can","loi":{"vi":"Chất lỏng chảy ra thì có để lại vệt trên sàn không?","en":"Does a liquid leave a trail on the floor?"}},
            {"vi":"Cả ba đều như nhau","en":"All three the same","loi":{"vi":"Chất rắn, chất lỏng, chất khí thoát ra có giống nhau không?","en":"Do solids, liquids and gases escape in the same way?"}}],
          {"vi":"Ga là chất khí, lan khắp phòng mà không nhìn thấy, nên người ta pha thêm mùi để dễ nhận ra. Ngửi thấy mùi ga thì ra ngoài và báo người lớn ngay.","en":"Gas spreads through a room and cannot be seen, so a smell is added to help us notice it. If you smell gas, go outside and tell an adult at once."}),
        q("s5-fu-save-de3", "s5-fuels", 2,
          {"vi":"Người lớn đun một nồi nhỏ trên bếp ga to. Lửa liếm ra ngoài đáy nồi, trùm cả lên thành nồi. Làm gì thì đỡ tốn ga mà nước vẫn sôi tốt?","en":"An adult heats a small pot on a big gas ring. The flame spreads past the base and up the sides. What saves gas and still boils the water well?"},
          {"vi":"Vặn lửa vừa bằng đáy nồi","en":"Turn the flame down to fit the base"},
          [{"vi":"Giữ lửa to cho nước mau sôi","en":"Keep it high so the water boils soon","loi":{"vi":"Phần lửa ở ngoài đáy nồi làm nóng nước hay làm nóng căn bếp?","en":"Does the flame outside the base heat the water or the kitchen?"}},
            {"vi":"Đổ thêm nước cho nồi thật đầy","en":"Add water until the pot is full","loi":{"vi":"Nhiều nước hơn thì cần nhiều nhiệt hơn hay ít hơn?","en":"Does more water need more heat or less?"}},
            {"vi":"Mở nắp để lửa nóng đều hơn","en":"Take off the lid to heat it evenly","loi":{"vi":"Mở nắp thì hơi nóng bay đi đâu?","en":"With the lid off, where does the hot steam go?"}}],
          {"vi":"Chỉ phần lửa ở dưới đáy mới làm nóng nước tốt. Phần lửa trùm ra ngoài toả vào không khí, vừa phí ga vừa dễ làm cháy quai nồi.","en":"Only the flame under the base heats the water well. The rest warms the air, which wastes gas and may burn the handles."}),
        q("s5-fu-save-de4", "s5-fuels", 0,
          {"vi":"Đang ở nhà một mình, bạn nhỏ ngửi thấy mùi ga rất nồng từ bếp. Việc nào nên làm đầu tiên?","en":"A child is home alone and smells a very strong smell of gas from the kitchen. What should be done first?"},
          {"vi":"Ra ngoài chỗ thoáng rồi báo người lớn","en":"Go out into fresh air, then tell an adult"},
          [{"vi":"Bật đèn lên để tìm chỗ ga rò","en":"Turn on a light to look for the leak","loi":{"vi":"Công tắc đèn có thể sinh ra thứ gì rất nhỏ mà nguy hiểm?","en":"What tiny but dangerous thing can a light switch make?"}},
            {"vi":"Ở trong nhà gọi điện cho người lớn","en":"Stay inside and phone an adult","loi":{"vi":"Báo người lớn là đúng, nhưng nên đứng ở đâu mà gọi?","en":"Telling an adult is right, but where should the call be made?"}},
            {"vi":"Vào phòng ngủ, đóng cửa ngồi chờ","en":"Go to the bedroom, shut the door and wait","loi":{"vi":"Ga có thể lan qua khe cửa không?","en":"Can gas get through the gaps round a door?"}}],
          {"vi":"Ra khỏi nhà trước, không chạm vào công tắc nào, rồi gọi người lớn từ bên ngoài. Tìm chỗ rò và khoá ga là việc của người lớn.","en":"Leave the house first, touch no switches, then call an adult from outside. Finding the leak and closing the gas is a job for adults."}),
        q("s5-fu-save-tt3", "s5-fuels", 3,
          {"vi":"Biểu đồ ghi lượng xăng cho cùng một chuyến đi (giả sử). Xe con chở 4 người, xe buýt chở 40 người. Nhận xét nào đúng?","en":"The chart shows the petrol used on the same trip (example numbers). The car carries 4 people and the bus carries 40. Which is true?"},
          {"vi":"Tính cho mỗi người thì xe buýt ít tốn hơn","en":"For each person, the bus uses less"},
          [{"vi":"Xe con đỡ tốn hơn, vì cột thấp hơn","en":"The car saves more, as its bar is lower","loi":{"vi":"Muốn chở 40 người bằng xe con thì cần mấy chiếc?","en":"How many cars would it take to carry 40 people?"}},
            {"vi":"Tính cho mỗi người thì hai xe như nhau","en":"For each person, the two are the same","loi":{"vi":"Con chia số lít cho số người ở từng xe.","en":"Divide the litres by the people for each one."}},
            {"vi":"Xe buýt chỉ chở 4 người vẫn đỡ tốn hơn xe con","en":"The bus saves more even with only 4 people","loi":{"vi":"Lúc ấy 20 l xăng chia cho mấy người?","en":"Then how many people share the 20 l?"}}],
          {"vi":"Xe con: 4 : 4 = 1 l cho mỗi người. Xe buýt: 20 : 40 = 0,5 l cho mỗi người. Đi chung xe đông người thì đỡ tốn chất đốt; xe buýt gần như trống thì không.","en":"Car: 4 ÷ 4 = 1 l for each person. Bus: 20 ÷ 40 = 0.5 l for each person. Sharing a full bus saves fuel; an almost empty bus does not."},
          {"loai":"cot","donVi":{"vi":"lít","en":"litres"},"vach":4,"cot":[{"so":4,"nhan":{"vi":"Xe con","en":"Car"}},{"so":20,"nhan":{"vi":"Xe buýt","en":"Bus"}}],"alt":{"vi":"Biểu đồ cột lượng xăng: xe con 4 lít, xe buýt 20 lít.","en":"Bar chart of petrol: car 4 litres, bus 20 litres."}}),
        q("s5-fu-save-tt4", "s5-fuels", 1,
          {"vi":"Nồi khoai gần chín, người lớn tắt bếp sớm 5 phút và cứ đậy nắp. Khoai vẫn chín tới. Nếu mở nắp ra ngay lúc tắt bếp thì sao?","en":"When the potatoes are nearly done, an adult turns off the stove 5 minutes early and keeps the lid on. They still cook through. What if the lid is taken off as soon as the stove is off?"},
          {"vi":"Nồi mau nguội, khoai có thể còn sượng","en":"The pot cools fast and they may stay hard"},
          [{"vi":"Khoai chín nhanh hơn, vì có thêm không khí","en":"They cook faster, as there is more air","loi":{"vi":"Bếp đã tắt rồi. Lúc này khoai chín nhờ lửa hay nhờ hơi nóng trong nồi?","en":"The stove is off. Is it the flame or the heat in the pot that cooks them now?"}},
            {"vi":"Vẫn như trước, vì bếp đã tắt rồi","en":"No change, as the stove is off anyway","loi":{"vi":"Hơi nóng trong nồi đi đâu khi mở nắp?","en":"Where does the hot steam go when the lid is off?"}},
            {"vi":"Nước sôi mạnh hơn, vì hơi thoát ra","en":"The water boils harder, as steam gets out","loi":{"vi":"Không còn lửa thì nước nóng lên hay nguội đi?","en":"With no flame, does the water heat up or cool down?"}}],
          {"vi":"Tắt bếp rồi, nồi và nước vẫn còn nóng nên khoai chín tiếp mà không tốn thêm chất đốt. Mở nắp là để sức nóng ấy bay mất.","en":"After the stove is off, the pot and water are still hot, so the potatoes go on cooking with no more fuel. Taking the lid off lets that heat escape."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { khoahoc5: KL.khoahoc5BaiMoi14Drills };
})(typeof window === 'undefined' ? globalThis : window);
