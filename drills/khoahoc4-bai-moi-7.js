/* Bộ luyện Khoa học 4 cho các bài mới, phần 10: 2 kĩ năng, mỗi kĩ năng 4 câu thêm (de3, de4 hiểu và dùng; tt3, tt4 đời thực, đổi một điều), tiếp theo các phần trước.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s4-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop45-bai-moi-8.test.js.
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

  KL.khoahoc4BaiMoi7Drills = [
    {
      id: "khoahoc4-bm-anh-sang-2", title: {"vi":"Khoa học 4 · Ánh sáng (thêm)","en":"Science 4 · Light (more)"}, goal: GOAL,
      levels: [
        lv("s4-li-seeing", "Vì sao ta nhìn thấy vật", "Why we see things"),
        lv("s4-li-shadows", "Bóng của vật", "Shadows")
      ],
      questions: [
        q("s4-li-seeing-de3", "s4-light", 1,
          {"vi":"Phòng kín, không có cửa sổ. Bảng ghi bốn lần thử nhìn một chiếc ô tô đồ chơi, tấm bìa đặt giữa ô tô và mắt. Lần nào nhìn thấy ô tô?","en":"A closed room has no windows. The table shows four tries at looking at a toy car, with a card between the car and your eyes. In which try can you see the car?"},
          {"vi":"Lần 3","en":"Try 3"},
          [{"vi":"Lần 1","en":"Try 1","loi":{"vi":"Ô tô được chiếu sáng. Nhưng ánh sáng từ ô tô có tới được mắt không?","en":"The car is lit. But can light from the car reach your eyes?"}},
            {"vi":"Lần 2","en":"Try 2","loi":{"vi":"Không có gì che mắt. Nhưng ô tô có tự phát sáng không?","en":"Nothing is in the way. But does the car make its own light?"}},
            {"vi":"Lần 4","en":"Try 4","loi":{"vi":"Con xét từng thứ: có ánh sáng chưa, có gì chắn không?","en":"Check each thing: is there light, and is anything in the way?"}}],
          {"vi":"Muốn thấy ô tô thì phải có ánh sáng chiếu vào nó, và ánh sáng từ ô tô phải tới được mắt. Chỉ lần 3 có đủ cả hai.","en":"To see the car, light must shine on it, and light from the car must reach your eyes. Only try 3 has both."},
          {"loai":"bang","cot":[{"vi":"Lần","en":"Try"},{"vi":"Đèn","en":"Lamp"},{"vi":"Tấm bìa","en":"Card"}],"hang":[[{"vi":"Lần 1","en":"Try 1"},{"vi":"Bật","en":"On"},{"vi":"Che kín","en":"In the way"}],[{"vi":"Lần 2","en":"Try 2"},{"vi":"Tắt","en":"Off"},{"vi":"Bỏ ra","en":"Taken away"}],[{"vi":"Lần 3","en":"Try 3"},{"vi":"Bật","en":"On"},{"vi":"Bỏ ra","en":"Taken away"}],[{"vi":"Lần 4","en":"Try 4"},{"vi":"Tắt","en":"Off"},{"vi":"Che kín","en":"In the way"}]],"alt":{"vi":"Bảng bốn lần thử: lần 1 đèn bật, tấm bìa che kín; lần 2 đèn tắt, bỏ tấm bìa ra; lần 3 đèn bật, bỏ tấm bìa ra; lần 4 đèn tắt, tấm bìa che kín.","en":"Table of four tries: try 1 lamp on, card in the way; try 2 lamp off, card taken away; try 3 lamp on, card taken away; try 4 lamp off, card in the way."}}),
        q("s4-li-seeing-de4", "s4-light", 3,
          {"vi":"Bảng ghi bốn vật trong phòng lúc đèn trần đã tắt. Những vật nào tự phát sáng?","en":"The table shows four things in a room when the ceiling lamp is off. Which ones make their own light?"},
          {"vi":"Đèn pin và ti vi","en":"The torch and the TV"},
          [{"vi":"Đèn pin và cốc inox","en":"The torch and the cup","loi":{"vi":"Cất cốc vào tủ kín thì cốc còn sáng bóng không?","en":"Put the cup in a closed cupboard. Is it still bright?"}},
            {"vi":"Đèn pin, ti vi và tờ giấy","en":"The torch, the TV and the paper","loi":{"vi":"Trong phòng tối đen, tờ giấy trắng có tự hiện ra không?","en":"In a pitch-dark room, does white paper show up by itself?"}},
            {"vi":"Chỉ có đèn pin","en":"Only the torch","loi":{"vi":"Tắt đèn pin đi, phòng còn chút sáng nào không? Từ đâu ra?","en":"Turn off the torch. Is there still some light in the room? Where from?"}}],
          {"vi":"Đèn pin đang bật và màn hình ti vi đang mở tự phát sáng. Cốc bóng và giấy trắng chỉ sáng khi có ánh sáng khác chiếu vào.","en":"A torch and a TV screen that are on make their own light. The shiny cup and white paper look bright only when other light shines on them."},
          {"loai":"bang","cot":[{"vi":"Vật","en":"Thing"},{"vi":"Lúc này","en":"Now"}],"hang":[[{"vi":"Đèn pin","en":"Torch"},{"vi":"Đang bật","en":"Turned on"}],[{"vi":"Cốc inox","en":"Steel cup"},{"vi":"Sáng bóng","en":"Very shiny"}],[{"vi":"Ti vi","en":"TV"},{"vi":"Đang mở","en":"Turned on"}],[{"vi":"Tờ giấy","en":"Paper"},{"vi":"Trắng tinh","en":"Bright white"}]],"alt":{"vi":"Bảng bốn vật: đèn pin đang bật, cốc inox sáng bóng, ti vi đang mở, tờ giấy trắng tinh.","en":"Table of four things: torch turned on, steel cup very shiny, TV turned on, paper bright white."}}),
        q("s4-li-seeing-tt3", "s4-light", 0,
          {"vi":"Buổi tối, phòng khách chỉ bật một đèn trần. Tấm gương trên tường trông rất sáng. Vì sao nói gương không phải là vật tự phát sáng?","en":"In the evening only the ceiling lamp is on. The mirror on the wall looks very bright. Why do we say the mirror does not make its own light?"},
          {"vi":"Gương chỉ hắt lại ánh sáng của đèn","en":"The mirror only sends back the lamp’s light"},
          [{"vi":"Gương phát sáng, nhưng yếu hơn đèn","en":"The mirror makes light, but less than the lamp","loi":{"vi":"Con thử nghĩ: tắt đèn trần đi thì gương còn sáng không?","en":"Think: if the ceiling lamp goes off, is the mirror still bright?"}},
            {"vi":"Gương chỉ phát sáng khi có người nhìn","en":"The mirror makes light only when someone looks","loi":{"vi":"Mọi người ra khỏi phòng thì đèn có làm gương sáng nữa không?","en":"If everyone leaves the room, does the lamp still light up the mirror?"}},
            {"vi":"Gương giữ nắng ban ngày, tối toả ra","en":"The mirror keeps daylight and gives it out at night","loi":{"vi":"Nếu thế thì gương treo trong tủ tối cả tối cũng phải sáng. Có đúng vậy không?","en":"Then a mirror in a dark cupboard would shine all evening. Does it?"}}],
          {"vi":"Ánh sáng của đèn chiếu vào gương rồi hắt tới mắt ta. Tắt đèn thì gương cũng tối.","en":"Light from the lamp hits the mirror and bounces to our eyes. When the lamp is off, the mirror is dark too."}),
        q("s4-li-seeing-tt4", "s4-light", 2,
          {"vi":"Trong rạp chiếu phim, đèn bật thì ta thấy rõ hàng ghế phía trước. Nếu tắt hết đèn, máy chiếu chưa chạy, rạp tối đen, ngồi đợi thật lâu có thấy hàng ghế không?","en":"In a cinema with the lights on, we see the seats in front. If every light is off, the projector is not running and it is completely dark, will we see the seats after waiting a long time?"},
          {"vi":"Không, vì không có ánh sáng tới mắt","en":"No, no light reaches our eyes"},
          [{"vi":"Có, vì mắt phát ra tia sáng yếu","en":"Yes, our eyes send out weak light","loi":{"vi":"Nếu mắt phát ra ánh sáng thì ban đêm có cần đèn không?","en":"If eyes sent out light, would we need lamps at night?"}},
            {"vi":"Có, vì mắt quen dần với bóng tối","en":"Yes, our eyes get used to the dark","loi":{"vi":"Mắt quen dần khi vẫn còn chút ánh sáng. Ở đây còn chút nào không?","en":"Eyes get used to the dark when there is a little light. Is there any here?"}},
            {"vi":"Chỉ thấy những ghế màu trắng","en":"We see only the white seats","loi":{"vi":"Màu trắng có tự phát ra ánh sáng không?","en":"Does the colour white make its own light?"}}],
          {"vi":"Ta thấy hàng ghế khi ánh sáng từ ghế tới mắt. Rạp tối đen thì không có ánh sáng nào, đợi bao lâu cũng không thấy.","en":"We see the seats when light from them reaches our eyes. In complete darkness there is no light, however long we wait."}),
        q("s4-li-shadows-de3", "s4-light", 2,
          {"vi":"Đèn pin và tường đứng yên. Hà dời khối gỗ ra xa đèn dần rồi đo bóng trên tường. Bảng ghi kết quả. Ở lần 4, bóng rộng khoảng bao nhiêu?","en":"The torch and the wall stay still. Ha moves a wooden block away from the torch and measures its shadow on the wall. The table shows the results. About how wide is the shadow in try 4?"},
          {"vi":"7 cm","en":"7 cm"},
          [{"vi":"11 cm","en":"11 cm","loi":{"vi":"Từ lần 1 đến lần 3, bóng to dần hay nhỏ dần?","en":"From try 1 to try 3, does the shadow grow or shrink?"}},
            {"vi":"9 cm","en":"9 cm","loi":{"vi":"Khối gỗ lại dời đi nữa. Bóng có đứng yên như lần 3 không?","en":"The block moves again. Does the shadow stay as it was in try 3?"}},
            {"vi":"22 cm","en":"22 cm","loi":{"vi":"Bóng to như thế khi khối gỗ ở gần đèn hay xa đèn?","en":"Is a shadow that big made near the torch or far from it?"}}],
          {"vi":"Càng xa đèn, bóng càng nhỏ: 18, 12, rồi 9 cm. Lần 4 xa đèn nhất nên bóng phải nhỏ hơn 9 cm. Chỉ có 7 cm hợp.","en":"The farther from the torch, the smaller the shadow: 18, 12, then 9 cm. Try 4 is farthest, so the shadow must be under 9 cm. Only 7 cm fits."},
          {"loai":"bang","cot":[{"vi":"Lần","en":"Try"},{"vi":"Cách đèn","en":"To torch"},{"vi":"Bóng rộng","en":"Shadow"}],"hang":[[{"vi":"Lần 1","en":"Try 1"},"20 cm","18 cm"],[{"vi":"Lần 2","en":"Try 2"},"30 cm","12 cm"],[{"vi":"Lần 3","en":"Try 3"},"40 cm","9 cm"],[{"vi":"Lần 4","en":"Try 4"},"50 cm","?"]],"alt":{"vi":"Bảng khoảng cách từ khối gỗ tới đèn và bề rộng bóng: 20 cm, bóng 18 cm; 30 cm, bóng 12 cm; 40 cm, bóng 9 cm; 50 cm, chưa biết.","en":"Table of distance from block to torch and shadow width: 20 cm, shadow 18 cm; 30 cm, 12 cm; 40 cm, 9 cm; 50 cm, unknown."}}),
        q("s4-li-shadows-de4", "s4-light", 0,
          {"vi":"Cửa sổ nhà tắm cần cho ánh sáng vào phòng, mà người ngoài không nhìn rõ bên trong. Bảng ghi kết quả thử bốn tấm. Nên chọn tấm nào?","en":"A bathroom window should let light in, but people outside should not see in clearly. The table shows tests of four sheets. Which one is best?"},
          {"vi":"Tấm B","en":"Sheet B"},
          [{"vi":"Tấm A","en":"Sheet A","loi":{"vi":"Phòng rất sáng. Còn người bên ngoài thì nhìn thấy gì?","en":"The room is bright. But what can people outside see?"}},
            {"vi":"Tấm C","en":"Sheet C","loi":{"vi":"Không ai nhìn vào được. Nhưng ban ngày phòng có sáng không?","en":"Nobody can see in. But is the room bright in the daytime?"}},
            {"vi":"Tấm D","en":"Sheet D","loi":{"vi":"Con so cột ánh sáng của tấm này với những tấm khác. Phòng có đủ sáng không?","en":"Compare this sheet’s light with the others. Is the room bright enough?"}}],
          {"vi":"Tấm B cho bớt ánh sáng qua nên phòng vẫn sáng, mà nhìn qua thì mờ. Tấm A nhìn rõ bên trong, tấm C và D làm phòng tối.","en":"Sheet B lets some light in, so the room is bright, and the view is blurry. Sheet A shows the inside clearly; C and D make the room dark."},
          {"loai":"bang","cot":[{"vi":"Tấm","en":"Sheet"},{"vi":"Ánh sáng","en":"Light"},{"vi":"Nhìn qua","en":"Look through"}],"hang":[[{"vi":"Tấm A","en":"Sheet A"},{"vi":"Qua hết","en":"All in"},{"vi":"Rõ nét","en":"Clear"}],[{"vi":"Tấm B","en":"Sheet B"},{"vi":"Qua bớt","en":"Some in"},{"vi":"Mờ","en":"Blurry"}],[{"vi":"Tấm C","en":"Sheet C"},{"vi":"Bị chặn","en":"None"},{"vi":"Không thấy","en":"Nothing"}],[{"vi":"Tấm D","en":"Sheet D"},{"vi":"Qua rất ít","en":"Very little"},{"vi":"Không thấy","en":"Nothing"}]],"alt":{"vi":"Bảng thử bốn tấm: tấm A ánh sáng qua hết, nhìn rõ nét; tấm B ánh sáng qua bớt, nhìn mờ; tấm C ánh sáng bị chặn, không thấy gì; tấm D ánh sáng qua rất ít, không thấy gì.","en":"Test of four sheets: sheet A all light in, clear; sheet B some light in, blurry; sheet C no light, nothing seen; sheet D very little light, nothing seen."}}),
        q("s4-li-shadows-tt3", "s4-light", 3,
          {"vi":"Buổi tối, sân chỉ có một ngọn đèn. An đứng quay mặt về phía cổng thì bóng của An đổ dài ra sau lưng. Ngọn đèn ở phía nào của An?","en":"In the evening the yard has only one lamp. An faces the gate and An’s shadow stretches out behind. Where is the lamp?"},
          {"vi":"Phía trước mặt An","en":"In front of An"},
          [{"vi":"Phía sau lưng An","en":"Behind An","loi":{"vi":"Con cầm đèn pin chiếu vào hộp bút. Bóng nằm cùng phía với đèn hay phía bên kia?","en":"Shine a torch on a pencil case. Is the shadow on the torch’s side or the other side?"}},
            {"vi":"Ngay trên đầu An","en":"Right above An","loi":{"vi":"Đèn ở ngay trên đầu thì bóng dài hay thu lại dưới chân?","en":"With a lamp right overhead, is the shadow long, or small around the feet?"}},
            {"vi":"Bên tay trái An","en":"On An’s left","loi":{"vi":"Nếu thế, thân An chắn ánh sáng ở bên nào?","en":"In that case, on which side would An’s body block the light?"}}],
          {"vi":"Ánh sáng đi thẳng, bị thân người chắn lại, nên bóng ở phía bên kia so với đèn. Bóng ở sau lưng thì đèn ở phía trước mặt.","en":"Light goes straight and the body blocks it, so the shadow falls on the side away from the lamp. A shadow behind means a lamp in front."}),
        q("s4-li-shadows-tt4", "s4-light", 1,
          {"vi":"Khối gỗ sơn đỏ đặt trước tường trắng. Đèn pin chiếu vào thì trên tường có một cái bóng. Nếu thay bằng khối gỗ sơn vàng cùng cỡ, đặt đúng chỗ cũ, thì cái bóng thế nào?","en":"A red wooden block stands in front of a white wall. A torch makes its shadow on the wall. If a yellow block of the same size is put in the same place, what is the shadow like?"},
          {"vi":"Vẫn tối và to như cũ","en":"Still dark, and the same size"},
          [{"vi":"Thành màu vàng, to như cũ","en":"Yellow, and the same size","loi":{"vi":"Chỗ có bóng là chỗ ánh sáng tới được hay không tới được?","en":"Is a shadow a place that light reaches, or does not reach?"}},
            {"vi":"Vẫn tối, nhưng to hơn","en":"Still dark, but bigger","loi":{"vi":"Bóng to nhỏ là do cỡ của vật và chỗ đặt. Hai điều ấy có đổi không?","en":"A shadow’s size depends on the size and place of the thing. Did those change?"}},
            {"vi":"Mờ đi, gần như mất hẳn","en":"Faint, almost gone","loi":{"vi":"Gỗ sơn vàng có cho ánh sáng đi qua không?","en":"Does light go through wood painted yellow?"}}],
          {"vi":"Bóng là chỗ bị khối gỗ chắn hết ánh sáng nên luôn tối, sơn màu gì cũng vậy. Cỡ và chỗ đặt không đổi nên bóng vẫn to như cũ.","en":"A shadow is where the block stops the light, so it is dark whatever the paint. The size and place are the same, so the shadow is the same size."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { khoahoc4: KL.khoahoc4BaiMoi7Drills };
})(typeof window === 'undefined' ? globalThis : window);
