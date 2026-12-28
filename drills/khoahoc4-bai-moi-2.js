/* Bộ luyện Khoa học 4 cho các bài mới, phần 2: 2 kĩ năng, mỗi kĩ năng 4 câu (de1, de2 hiểu và dùng; tt1, tt2 đời thực, đổi một điều).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s4-* của app.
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
    var kind = /nhận xét đúng/.test(prompt.vi) ? 'find-error' : /Nếu /.test(prompt.vi) ? 'what-if' : /-tt\d$/.test(id) ? 'real-world' : /\d/.test(right.vi) ? 'compute' : 'explain';
    var x = { id: id, type: 'mcq', kind: kind, level: id.replace(/-(de|tt)\d$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 4 }; }
  var GOAL = { vi: 'Mỗi kĩ năng 4 câu: hiểu, dùng, gặp ngoài đời và đổi một điều.', en: 'Four questions per skill: understand, use, real life, and change one thing.' };

  KL.khoahoc4BaiMoi2Drills = [
    {
      id: "khoahoc4-bm-anh-sang", title: {"vi":"Khoa học 4 · Ánh sáng","en":"Science 4 · Light"}, goal: GOAL,
      levels: [
        lv("s4-li-seeing", "Vì sao ta nhìn thấy vật", "Why we see things"),
        lv("s4-li-shadows", "Bóng của vật", "Shadows")
      ],
      questions: [
        q("s4-li-seeing-de1", "s4-light", 1,
          {"vi":"Khoa đặt bốn vật ở hai nơi: ngoài sân tối có đèn đường và trong tủ gỗ đóng kín tối đen. Dựa vào bảng quan sát, vật nào là vật tự phát sáng?","en":"Khoa tested four objects in two places: a street-lit yard at night and a pitch-dark closed wooden cupboard. From the table, which object makes its own light?"},
          {"vi":"Đom đóm","en":"Firefly"},
          [{"vi":"Biển báo","en":"Road sign","loi":{"vi":"Vật này chỉ sáng khi có đèn chiếu, còn trong tủ tối thì không. Vật tự phát sáng vẫn sáng dù không có đèn khác.","en":"This only shines under a lamp and goes dark in the cupboard. A light source glows even without another light."}},
            {"vi":"Gương nhỏ","en":"Mirror","loi":{"vi":"Gương phản chiếu ánh sáng rất rõ nhưng không tự tạo ra ánh sáng. Hãy kiểm tra xem vật nào vẫn sáng khi không có đèn chiếu vào.","en":"A mirror reflects light brightly but does not make light itself. Check which object still glows with no outside light."}},
            {"vi":"Áo trắng","en":"White top","loi":{"vi":"Màu trắng dễ nhìn thấy dưới ánh đèn nhưng vẫn là vật được chiếu sáng. Hãy so sánh hai trường hợp trong bảng.","en":"White looks bright under a lamp but still needs outside light. Compare both situations in the table."}}],
          {"vi":"Chỉ có đom đóm vẫn phát sáng ngay cả trong tủ đóng kín không có đèn chiếu vào, nên đom đóm là vật tự phát sáng.","en":"Only the firefly still glows inside a closed dark cupboard with no lamp shining on it, so it makes its own light."},
          {"loai":"bang","cot":[{"vi":"Vật","en":"Object"},{"vi":"Có đèn","en":"With lamp"},{"vi":"Trong tủ","en":"Cupboard"}],"hang":[[{"vi":"Biển báo","en":"Road sign"},{"vi":"Sáng","en":"Bright"},{"vi":"Tối","en":"Dark"}],[{"vi":"Đom đóm","en":"Firefly"},{"vi":"Sáng","en":"Bright"},{"vi":"Sáng","en":"Bright"}],[{"vi":"Gương","en":"Mirror"},{"vi":"Sáng","en":"Bright"},{"vi":"Tối","en":"Dark"}],[{"vi":"Áo trắng","en":"White top"},{"vi":"Sáng","en":"Bright"},{"vi":"Tối","en":"Dark"}]],"alt":{"vi":"Bảng quan sát 4 vật khi có đèn đường và trong tủ kín: Biển báo sáng rồi tối; Đom đóm sáng ở cả hai nơi; Gương nhỏ sáng rồi tối; Áo trắng sáng rồi tối","en":"Table of 4 objects under street light and in a closed cupboard: Road sign bright then dark; Firefly bright in both; Mirror bright then dark; White top bright then dark"}}),
        q("s4-li-seeing-de2", "s4-light", 3,
          {"vi":"Trời tối dần khi Lan đang đọc sách bên cửa sổ. Lan nên làm gì để nhìn rõ chữ và mắt đỡ mỏi?","en":"It is getting dark while Lan reads by the window. What should Lan do to see the words clearly with less tired eyes?"},
          {"vi":"Bật đèn chiếu xuống trang sách","en":"Turn on a lamp that lights the page"},
          [{"vi":"Đưa trang sách lại sát mắt để đọc","en":"Hold the page very close to read","loi":{"vi":"Để sát mắt thì trang sách có nhận thêm ánh sáng không? Con thử che tay lên sách xem.","en":"Does the page get more light when it is very close? Try shading a book with your hand."}},
            {"vi":"Bật đèn rọi thẳng vào mắt mình","en":"Turn on a lamp that shines in the eyes","loi":{"vi":"Đèn rọi vào mắt thì chói. Con nghĩ xem ánh sáng cần tới chỗ nào trước.","en":"A lamp shining in your eyes dazzles you. Think where the light needs to go first."}},
            {"vi":"Chờ mắt quen với chỗ tối rồi đọc","en":"Wait for the eyes to get used to it","loi":{"vi":"Chờ thêm thì trời sáng lên hay tối đi? Con nghĩ xem trang sách nhận ánh sáng từ đâu.","en":"Will it get lighter or darker as you wait? Think where the page gets its light."}}],
          {"vi":"Đèn chiếu vào trang sách, ánh sáng từ trang sách tới mắt nên chữ hiện rõ. Đèn chiếu thẳng vào mắt thì chói và khó đọc.","en":"The lamp lights the page, and light from the page reaches the eyes, so the words are clear. A lamp shining in the eyes dazzles you."}),
        q("s4-li-seeing-tt1", "s4-light", 0,
          {"vi":"Buổi tối đạp xe trên đoạn đường tối, phía sau xe có gắn miếng phản quang đỏ. Khi đèn xe phía sau chiếu tới, người đi sau nhìn thấy miếng phản quang sáng rõ vì sao?","en":"Cycling on a dark road at night, a bike has a red reflector at the back. When a headlamp shines on it, why does the person behind see it clearly?"},
          {"vi":"Ánh sáng đèn chiếu vào miếng phản quang rồi tới mắt","en":"Light from the headlamp hits the reflector and reaches the eyes"},
          [{"vi":"Miếng phản quang tự phát ra ánh sáng đỏ như bóng đèn","en":"The reflector makes its own red light like a small bulb","loi":{"vi":"Miếng phản quang không có pin hay nguồn điện để tự phát sáng. Thử nghĩ xem chuyện gì xảy ra nếu tắt hết đèn xe phía sau.","en":"A reflector has no battery or power to make light itself. Think about what happens if the headlamp switches off."}},
            {"vi":"Mắt người đi sau phát ra tia sáng rọi lên miếng đỏ","en":"The person's eyes send out light beams onto the reflector","loi":{"vi":"Mắt người không phát ra ánh sáng mà chỉ nhận ánh sáng truyền tới. Hãy theo dõi đường đi của ánh sáng từ nguồn sáng.","en":"Human eyes do not emit light; they receive light coming to them. Trace the light path from the light source."}},
            {"vi":"Màu đỏ của miếng phản quang tự sáng lên khi trời tối","en":"The red colour of the reflector glows on its own at night","loi":{"vi":"Trời tối hẳn, tắt hết đèn thì con có thấy màu đỏ ấy không?","en":"If it is fully dark and every lamp is off, can you see that red?"}}],
          {"vi":"Miếng phản quang là vật được chiếu sáng. Ánh sáng từ đèn xe chiếu vào nó rồi truyền tới mắt người đi sau giúp nhìn rõ.","en":"A reflector is an illuminated object. Light from the headlamp hits it and travels to the eyes of the person behind."}),
        q("s4-li-seeing-tt2", "s4-light", 2,
          {"vi":"Trong phòng đóng kín có một ngọn nến đang cháy đặt cạnh chiếc đĩa sứ trắng, nên ta nhìn rõ cả hai. Nếu thổi tắt nến và không còn nguồn sáng nào khác, điều gì xảy ra?","en":"In a closed room, a burning candle sits beside a white ceramic plate so both are clearly seen. If the candle is blown out with no other light source, what happens?"},
          {"vi":"Không còn nhìn thấy cả cây nến lẫn chiếc đĩa sứ","en":"Neither the candle nor the white plate can be seen"},
          [{"vi":"Vẫn thấy chiếc đĩa sứ vì màu trắng luôn tự phát sáng","en":"The plate stays visible because white makes its own light","loi":{"vi":"Chiếc đĩa màu trắng chỉ được chiếu sáng chứ không tự phát sáng. Khi mất nguồn sáng, không có ánh sáng từ đĩa tới mắt.","en":"A white plate only reflects light and does not make its own. Without a light source, no light reaches the eyes."}},
            {"vi":"Chỉ thấy chiếc đĩa sứ còn cây nến đã tắt thì tối đen","en":"Only the white plate shows while the unlit candle vanishes","loi":{"vi":"Cả cây nến đã tắt lẫn chiếc đĩa đều không tự phát sáng. Không có ánh sáng chiếu vào thì mắt không thấy vật nào.","en":"Neither an unlit candle nor a plate makes light. With no light shining on them, neither can be seen."}},
            {"vi":"Đợi vài phút cho mắt quen thì sẽ thấy rõ lại cả hai","en":"Waiting a few minutes lets eyes adjust and see both clearly","loi":{"vi":"Khi phòng hoàn toàn không có chút ánh sáng nào, mắt đợi bao lâu cũng không có ánh sáng truyền tới để nhìn thấy vật.","en":"In total darkness with zero light, waiting cannot bring light to the eyes so nothing becomes visible."}}],
          {"vi":"Trước khi tắt nến, ngọn nến chiếu sáng chiếc đĩa. Khi tắt nến trong phòng kín không còn nguồn sáng, không có ánh sáng tới mắt nên không thấy vật nào.","en":"Before blowing it out, the candle lit the plate. Once out in a sealed dark room, no light reaches the eyes so neither object is visible."}),
        q("s4-li-shadows-de1", "s4-light", 2,
          {"vi":"Nhóm bạn chiếu cùng một đèn pin qua bốn tấm rồi ghi bóng hiện trên tường. Mái vườn ươm cần nhiều ánh sáng nhất thì nên dùng tấm nào?","en":"Students shone the same torch at four sheets and noted the shadow on the wall. A plant house roof needs the most light. Which sheet should they use?"},
          {"vi":"Tấm 3","en":"Sheet 3"},
          [{"vi":"Tấm 1","en":"Sheet 1","loi":{"vi":"Bóng rất đậm cho biết ánh sáng đi qua được nhiều hay ít?","en":"A very dark shadow: did a lot of light get through, or only a little?"}},
            {"vi":"Tấm 2","en":"Sheet 2","loi":{"vi":"Tấm này có cho ánh sáng qua. Con so bóng của nó với các tấm khác xem.","en":"This sheet does let light through. Compare its shadow with the others."}},
            {"vi":"Tấm 4","en":"Sheet 4","loi":{"vi":"Con nghĩ xem vì sao sau tấm này tường lại tối.","en":"Think why the wall behind this sheet is dark."}}],
          {"vi":"Bóng hiện ở nơi ánh sáng bị chặn. Tấm 3 gần như không có bóng, nên ánh sáng đi qua tấm này nhiều nhất.","en":"A shadow forms where light is blocked. Sheet 3 has almost no shadow, so it lets the most light through."},
          {"loai":"bang","cot":[{"vi":"Tấm","en":"Sheet"},{"vi":"Bóng trên tường","en":"Shadow"}],"hang":[[{"vi":"Tấm 1","en":"Sheet 1"},{"vi":"Rất đậm","en":"Very dark"}],[{"vi":"Tấm 2","en":"Sheet 2"},{"vi":"Mờ","en":"Faint"}],[{"vi":"Tấm 3","en":"Sheet 3"},{"vi":"Gần như không","en":"Almost none"}],[{"vi":"Tấm 4","en":"Sheet 4"},{"vi":"Đậm","en":"Dark"}]],"alt":{"vi":"Bảng bóng trên tường của bốn tấm: Tấm 1 rất đậm; Tấm 2 mờ; Tấm 3 gần như không có bóng; Tấm 4 đậm","en":"Table of wall shadows for four sheets: Sheet 1 very dark; Sheet 2 faint; Sheet 3 almost none; Sheet 4 dark"}}),
        q("s4-li-shadows-de2", "s4-light", 0,
          {"vi":"Tú chiếu đèn pin vào một chiếc cốc gỗ đặt trước tường trắng, nhưng bóng cốc đang quá to. Giữ nguyên vị trí chiếc cốc, Tú nên dời đèn pin thế nào để bóng nhỏ lại?","en":"Tu shines a torch at a wooden cup in front of a white wall, but its shadow is too big. Keeping the cup still, how should Tu move the torch to make the shadow smaller?"},
          {"vi":"Đưa đèn pin lùi ra xa chiếc cốc hơn","en":"Move the torch further away from the cup"},
          [{"vi":"Đưa đèn pin tiến lại gần chiếc cốc hơn","en":"Move the torch closer to the cup","loi":{"vi":"Đèn càng gần thì cốc che mất nhiều hay ít ánh sáng hơn? Con vẽ hai tia sáng sát mép cốc xem.","en":"If the torch is closer, does the cup block more light or less? Draw two rays past the edges of the cup."}},
            {"vi":"Giữ nguyên khoảng cách và chỉ xoay nhẹ chiếc cốc","en":"Keep the same distance and only turn the cup slightly","loi":{"vi":"Chiếc cốc tròn xoay đi vẫn rộng như cũ. Con thử cách khác xem bóng có đổi không.","en":"A round cup is just as wide when you turn it. Try another way and see if the shadow changes."}},
            {"vi":"Bọc thêm một lớp giấy bóng mờ lên mặt đèn pin","en":"Wrap a layer of tracing paper over the torch lens","loi":{"vi":"Giấy mờ làm ánh sáng yếu đi. Cái bóng có hẹp lại không?","en":"Tracing paper makes the light weaker. Does the shadow get narrower?"}}],
          {"vi":"Đèn ở xa thì hai tia sáng sát mép cốc loe ra ít hơn, nên bóng trên tường nhỏ lại.","en":"When the torch is far away, the rays past the edges of the cup spread less, so the shadow on the wall is smaller."}),
        q("s4-li-shadows-tt1", "s4-light", 3,
          {"vi":"Lon sữa hình trụ được giơ trước tường, một mặt đáy quay thẳng về phía đèn pin. Bóng của lon trên tường có hình gì?","en":"A can shaped like a cylinder is held in front of a wall, with one round end facing the torch. What shape is its shadow on the wall?"},
          {"vi":"Một hình tròn to hơn đáy lon","en":"A circle bigger than the can end"},
          [{"vi":"Một hình chữ nhật cao như lon","en":"A rectangle as tall as the can","loi":{"vi":"Đó là bóng khi đèn chiếu từ bên thân lon. Ở đây đèn chiếu vào phía nào?","en":"That is the shadow when the torch shines from the side. Which part faces the torch here?"}},
            {"vi":"Một hình tròn nhỏ hơn đáy lon","en":"A circle smaller than the can end","loi":{"vi":"Ánh sáng từ đèn pin loe dần ra. Con vẽ hai tia sáng sát mép lon rồi kéo tới tường xem.","en":"Light from a torch spreads out. Draw two rays past the edge of the can and on to the wall."}},
            {"vi":"Hình cái lon có cả chữ và màu","en":"The can with its words and colours","loi":{"vi":"Bóng là chỗ thiếu ánh sáng. Chỗ ấy có hiện chữ và màu không?","en":"A shadow is where light is missing. Can words and colours show there?"}}],
          {"vi":"Ánh sáng đi thẳng và bị đáy lon chặn lại, nên bóng là hình tròn. Tia sáng loe ra trên đường tới tường nên bóng to hơn đáy lon.","en":"Light travels straight and the round end blocks it, so the shadow is a circle. The rays spread on the way to the wall, so it is bigger than the end."}),
        q("s4-li-shadows-tt2", "s4-light", 1,
          {"vi":"Một hộp sữa bằng bìa đặt trước tường trắng tạo ra bóng tối đậm khi đèn pin chiếu vào. Nếu thay hộp bìa bằng chiếc cốc thuỷ tinh trong suốt ở đúng vị trí đó (đèn giữ nguyên), bóng trên tường đổi thế nào?","en":"A cardboard milk carton in front of a white wall casts a dark shadow under a torch. If a clear glass cup replaces the carton in the same spot (torch unchanged), how does the shadow change?"},
          {"vi":"Bóng mờ nhạt đi rất nhiều vì phần lớn ánh sáng đi qua","en":"The shadow becomes very faint as most light passes through"},
          [{"vi":"Bóng tối đậm hơn nữa vì thuỷ tinh chặn hết ánh sáng","en":"The shadow turns darker because glass blocks all light","loi":{"vi":"Thuỷ tinh trong suốt là vật cho ánh sáng đi qua, không chặn sáng như bìa cứng. Hãy nghĩ xem tường phía sau nhận nhiều hay ít sáng hơn.","en":"Clear glass lets light pass through rather than blocking it like cardboard. Think if the wall gets more or less light."}},
            {"vi":"Bóng vẫn tối đậm y hệt như khi đặt hộp sữa bằng bìa","en":"The shadow stays just as dark as with the cardboard carton","loi":{"vi":"Hai chất liệu khác nhau cho lượng ánh sáng đi qua khác hẳn nhau, nên độ đậm của bóng cũng thay đổi.","en":"The two materials let very different amounts of light through, so shadow darkness changes too."}},
            {"vi":"Bóng to gấp đôi dù vị trí đèn và vật không hề đổi","en":"The shadow doubles in size even though nothing moved","loi":{"vi":"Độ to của bóng phụ thuộc khoảng cách giữa đèn, vật và tường. Đổi sang thuỷ tinh trong suốt làm đổi độ đậm nhạt của bóng.","en":"Shadow size depends on distances between torch, object, and wall. Switching to clear glass changes how dark the shadow is."}}],
          {"vi":"Trước khi đổi: bìa cứng cản sáng tạo bóng đậm. Sau khi đổi: thuỷ tinh trong suốt cho phần lớn ánh sáng đi qua nên bóng mờ nhạt đi rất nhiều.","en":"Before: cardboard blocked light to form a dark shadow. After: clear glass lets most light pass, making the shadow very faint."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { khoahoc4: KL.khoahoc4BaiMoi2Drills };
})(typeof window === 'undefined' ? globalThis : window);
