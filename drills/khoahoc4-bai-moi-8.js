/* Bộ luyện Khoa học 4 cho các bài mới, phần 11: 2 kĩ năng, mỗi kĩ năng 4 câu thêm (de3, de4 hiểu và dùng; tt3, tt4 đời thực, đổi một điều), tiếp theo các phần trước.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s4-* của app.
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
    'day': function (h) {
      var s = '', y = 14;
      h.o.forEach(function (c, i) {
        var m = rows(c, 32), H = 20 + m * 23;
        if (i) { s += ln(200, y, 200, y + 14, INK, 3) + poly([[193, y + 12], [207, y + 12], [200, y + 22]], INK); y += 24; }
        s += box(20, y, 360, H, '#f0f9ff', '#0369a1', 10, ' data-part="step"') + label(200, y + 28, c, 32); y += H;
      });
      return [y + 14, s];
    },
    'nhiet-ke': function (h) {
      var n = h.cot.length, s = '', most = 1;
      h.cot.forEach(function (c, i) {
        var cx = 200 + (i - (n - 1) / 2) * 124 + 12, Y = function (d) { return 226 - d * 4; }, d;
        s += box(cx - 9, 16, 18, 222, '#ffffff', INK, 9) + box(cx - 5, Y(c.do), 10, 238 - Y(c.do), RED, RED, 0, ' data-part="level"') + dot(cx, 244, 14, RED);
        for (d = 0; d <= 50; d += 2) s += ln(cx - (d % 10 ? 18 : 24), Y(d), cx - 11, Y(d), INK, d % 10 ? 1.5 : 2.5, ' data-deg="' + d + '"');
        for (d = 0; d <= 50; d += 10) s += tx(cx - 29, Y(d) + 7, String(d), 'end');
        s += tx(cx + 14, 34, '°C', 'start') + label(cx - 8, 286, c.nhan, 11); most = Math.max(most, rows(c.nhan, 11));
      });
      return [278 + most * 23, s];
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

  KL.khoahoc4BaiMoi8Drills = [
    {
      id: "khoahoc4-bm-giu-nhiet-2", title: {"vi":"Khoa học 4 · Giữ nóng, giữ lạnh (thêm)","en":"Science 4 · Keeping heat in or out (more)"}, goal: GOAL,
      levels: [
        lv("s4-kh-conduct", "Dẫn nhiệt tốt và kém", "Good and poor conductors"),
        lv("s4-kh-insulate", "Giữ nóng, giữ lạnh", "Keeping heat in or out")
      ],
      questions: [
        q("s4-kh-conduct-de3", "s4-keep-heat", 1,
          {"vi":"Một cốc nhôm, một cốc sứ, một cốc xốp dày như nhau, cùng rót nước ấm 50 °C. Một phút sau đo mặt ngoài từng cốc như trong hình. Cốc nào là cốc xốp?","en":"An aluminium cup, a china cup and a foam cup are equally thick and filled with warm water at 50 °C. After one minute the outside of each is measured, as shown. Which one is foam?"},
          {"vi":"Cốc B","en":"Cup B"},
          [{"vi":"Cốc A","en":"Cup A","loi":{"vi":"Cốc này ở giữa hai cốc kia. Xốp dẫn nhiệt vừa vừa, hay kém nhất?","en":"This cup is between the other two. Does foam conduct heat fairly well, or worst of all?"}},
            {"vi":"Cốc C","en":"Cup C","loi":{"vi":"Nhiệt từ nước ra tới mặt ngoài cốc này rất nhanh. Vật liệu nào làm được thế?","en":"Heat got to the outside of this cup very quickly. Which material does that?"}},
            {"vi":"Không biết, vì nước nóng như nhau","en":"Cannot tell, the water was equally hot","loi":{"vi":"Nước như nhau, nhưng mặt ngoài ba cốc có như nhau không?","en":"The water was the same. Were the outsides the same?"}}],
          {"vi":"Xốp dẫn nhiệt kém nhất nên nhiệt ra mặt ngoài chậm nhất: cốc B chỉ 28 °C. Cốc C nóng nhất là cốc nhôm.","en":"Foam conducts heat worst, so heat reaches the outside most slowly: Cup B is only 28 °C. Cup C is the hottest, so it is the aluminium one."},
          {"loai":"nhiet-ke","cot":[{"do":36,"nhan":{"vi":"Cốc A","en":"Cup A"}},{"do":28,"nhan":{"vi":"Cốc B","en":"Cup B"}},{"do":46,"nhan":{"vi":"Cốc C","en":"Cup C"}}],"alt":{"vi":"Ba nhiệt kế đo mặt ngoài cốc: cốc A 36 °C, cốc B 28 °C, cốc C 46 °C.","en":"Three thermometers for the outside of each cup: Cup A 36 °C, Cup B 28 °C, Cup C 46 °C."}}),
        q("s4-kh-conduct-de4", "s4-keep-heat", 3,
          {"vi":"Các bạn muốn thử xem đồng hay nhựa dẫn nhiệt tốt hơn. Bảng ghi hai thanh định dùng, to bằng nhau. Cần đổi điều gì để so sánh cho công bằng?","en":"Some pupils want to test whether copper or plastic conducts heat better. The table shows the two rods they plan to use, equally thick. What must change to make it fair?"},
          {"vi":"Cho hai thanh dài bằng nhau","en":"Make both rods the same length"},
          [{"vi":"Cho hai thanh cùng bằng đồng","en":"Make both rods copper","loi":{"vi":"Nếu hai thanh cùng một chất thì các bạn biết thêm gì về nhựa?","en":"If both are the same material, what do they learn about plastic?"}},
            {"vi":"Sơn hai thanh cùng một màu","en":"Paint both rods one colour","loi":{"vi":"Con đọc lại bảng. Hai thanh khác nhau ở những điều gì?","en":"Read the table again. In what ways do the rods differ?"}},
            {"vi":"Không cần đổi gì cả","en":"Nothing needs to change","loi":{"vi":"Nhiệt phải đi hết thanh. Đường đi của nhiệt ở hai thanh có như nhau không?","en":"Heat must travel along the rod. Is the path the same in both?"}}],
          {"vi":"Muốn so chất liệu thì chỉ để chất liệu khác nhau, còn độ dài và độ to phải như nhau. Nếu không, ta không biết nhiệt tới chậm vì chất liệu hay vì thanh dài.","en":"To compare materials, only the material should differ. Length and thickness must match. If not, we cannot tell whether the heat is slow because of the material or the length."},
          {"loai":"bang","cot":[{"vi":"Thanh","en":"Rod"},{"vi":"Vật liệu","en":"Material"},{"vi":"Chiều dài","en":"Length"}],"hang":[[{"vi":"Thanh X","en":"Rod X"},{"vi":"Đồng","en":"Copper"},"20 cm"],[{"vi":"Thanh Y","en":"Rod Y"},{"vi":"Nhựa","en":"Plastic"},"10 cm"]],"alt":{"vi":"Bảng thí nghiệm: Thanh X bằng đồng dài 20 cm; Thanh Y bằng nhựa dài 10 cm.","en":"Experiment table: Rod X is copper, 20 cm long; Rod Y is plastic, 10 cm long."}}),
        q("s4-kh-conduct-tt3", "s4-keep-heat", 0,
          {"vi":"Đèn LED sáng lâu thì nóng lên, dễ hỏng. Nhà máy gắn sau bóng đèn một tấm nhôm. Tấm nhôm giúp gì?","en":"An LED lamp gets hot when it is on for a long time, and this can damage it. The factory fixes an aluminium plate behind it. How does the plate help?"},
          {"vi":"Đưa nhiệt từ bóng ra ngoài nhanh hơn","en":"It carries heat away from the lamp faster"},
          [{"vi":"Giữ nhiệt lại cho bóng ấm lâu","en":"It keeps heat in so the lamp stays warm","loi":{"vi":"Bóng đèn đang cần nóng thêm hay cần nguội bớt?","en":"Does the lamp need to get hotter or cooler?"}},
            {"vi":"Chặn không cho nhiệt ra khỏi bóng","en":"It stops heat from leaving the lamp","loi":{"vi":"Nhôm có phải là vật cản nhiệt tốt như xốp không?","en":"Does aluminium block heat well, as foam does?"}},
            {"vi":"Tự làm ra hơi lạnh cho bóng","en":"It makes cold air for the lamp","loi":{"vi":"Một tấm nhôm để trên bàn có tự lạnh hơn cả phòng không?","en":"Does an aluminium plate on a table get colder than the room by itself?"}}],
          {"vi":"Nhôm dẫn nhiệt tốt nên nhiệt đi nhanh từ bóng sang tấm nhôm rồi ra không khí. Bóng đỡ nóng. Con không chạm vào đèn đang sáng.","en":"Aluminium conducts heat well, so heat moves quickly from the lamp to the plate and then into the air. The lamp stays cooler. Do not touch a lamp that is on."}),
        q("s4-kh-conduct-tt4", "s4-keep-heat", 2,
          {"vi":"Người lớn đặt nồi canh nóng lên miếng lót gỗ dày để mặt bàn khỏi nóng. Nếu thay miếng gỗ bằng một tấm đồng mỏng thì mặt bàn thế nào?","en":"An adult puts a hot pot of soup on a thick wooden mat so the table does not get hot. If the wood is swapped for a thin copper plate, what happens to the table?"},
          {"vi":"Nóng lên nhanh hơn","en":"It heats up faster"},
          [{"vi":"Nóng lên chậm hơn","en":"It heats up more slowly","loi":{"vi":"Đồng và gỗ, vật nào cho nhiệt đi qua dễ hơn?","en":"Which lets heat through more easily, copper or wood?"}},
            {"vi":"Vẫn như khi lót gỗ","en":"Just as it was with wood","loi":{"vi":"Nồi vẫn thế. Nhưng thứ nằm giữa nồi và bàn đã khác đi rồi.","en":"The pot is the same. But what lies between the pot and the table has changed."}},
            {"vi":"Không nóng, vì nhiệt chỉ đi lên","en":"It stays cool, heat only goes up","loi":{"vi":"Nếu thế thì ngay từ đầu có cần miếng lót không?","en":"Then would a mat be needed at all?"}}],
          {"vi":"Đồng dẫn nhiệt tốt, tấm đồng lại mỏng, nên nhiệt từ đáy nồi xuống bàn nhanh hơn. Gỗ dày dẫn nhiệt kém nên che được mặt bàn.","en":"Copper conducts heat well and the plate is thin, so heat gets from the pot to the table faster. Thick wood conducts heat poorly, so it protects the table."}),
        q("s4-kh-insulate-de3", "s4-keep-heat", 2,
          {"vi":"Hai chai nước lạnh giống nhau, bọc hai loại vỏ, đặt trong phòng 28 °C. Bảng ghi nhiệt độ nước. Vỏ nào giữ lạnh tốt hơn, vì sao?","en":"Two identical bottles of cold water in different covers stand in a 28 °C room. The table shows the water temperature. Which cover keeps the water cold better, and why?"},
          {"vi":"Vỏ A, vì nước ấm lên chậm hơn","en":"Cover A, the water warms more slowly"},
          [{"vi":"Vỏ B, vì sau 30 phút số độ cao hơn","en":"Cover B, it reads higher after 30 min","loi":{"vi":"Nước đang cần giữ lạnh. Số độ cao hơn là lạnh hơn hay ấm hơn?","en":"The water should stay cold. Does a higher reading mean colder or warmer?"}},
            {"vi":"Như nhau, vì lúc đầu đều 10 °C","en":"The same, both began at 10 °C","loi":{"vi":"Lúc đầu giống nhau. Con xem những lần đo sau có còn giống không?","en":"They began the same. Are the later readings still the same?"}},
            {"vi":"Không vỏ nào, vì cả hai đều ấm lên","en":"Neither, both got warmer","loi":{"vi":"Vỏ bọc làm nhiệt đi chậm lại, hay chặn được hẳn?","en":"Does a cover slow heat down, or stop it completely?"}}],
          {"vi":"Sau 30 phút, nước ở vỏ A tăng 6 °C, ở vỏ B tăng 14 °C. Vỏ A làm nhiệt từ phòng vào chậm hơn nên giữ lạnh tốt hơn.","en":"In 30 minutes the water warmed by 6 °C in Cover A and by 14 °C in Cover B. Cover A lets heat from the room in more slowly, so it keeps the water cold better."},
          {"loai":"bang","cot":[{"vi":"Vỏ bọc","en":"Sleeve"},{"vi":"0 phút","en":"0 min"},{"vi":"15 phút","en":"15 min"},{"vi":"30 phút","en":"30 min"}],"hang":[[{"vi":"Vỏ A","en":"Cover A"},"10 °C","13 °C","16 °C"],[{"vi":"Vỏ B","en":"Cover B"},"10 °C","18 °C","24 °C"]],"alt":{"vi":"Bảng nhiệt độ nước sau 0, 15, 30 phút: Vỏ A là 10, 13, 16 °C; Vỏ B là 10, 18, 24 °C.","en":"Water temperatures at 0, 15, 30 min: Cover A 10, 13, 16 °C; Cover B 10, 18, 24 °C."}}),
        q("s4-kh-insulate-de4", "s4-keep-heat", 0,
          {"vi":"An giải thích vì sao mặc hai áo mỏng thấy ấm, như trong sơ đồ. Bài làm của An đúng chưa? Nếu chưa thì sai từ bước nào?","en":"An explains why wearing two thin shirts feels warm, as shown. Is An’s work right? If not, which step goes wrong first?"},
          {"vi":"Sai từ bước 2","en":"It goes wrong at step 2"},
          [{"vi":"Đúng cả ba bước","en":"All three steps are right","loi":{"vi":"Nếu ý nào cũng đúng thì nhiệt của người có ở lại lâu được không?","en":"If every idea were right, would body heat really stay for long?"}},
            {"vi":"Sai từ bước 1","en":"It goes wrong at step 1","loi":{"vi":"Hai áo chồng lên nhau có dính liền thành một tấm không?","en":"Do two shirts, one over the other, stick together as one sheet?"}},
            {"vi":"Sai từ bước 3","en":"It goes wrong at step 3","loi":{"vi":"Con nhớ lại lúc mặc thêm một áo. Người có thấy lâu lạnh hơn không?","en":"Think of when you put on one more shirt. Do you stay warm for longer?"}}],
          {"vi":"Giữa hai áo có không khí, nhưng không khí đứng yên dẫn nhiệt kém. Nhờ vậy nhiệt của người thoát ra chậm.","en":"There is air between the shirts, but still air conducts heat poorly. That is why body heat leaves slowly."},
          {"loai":"day","o":[{"vi":"Giữa hai áo có không khí","en":"Air sits between the shirts"},{"vi":"Không khí dẫn nhiệt tốt","en":"Air conducts heat well"},{"vi":"Người mất nhiệt chậm hơn","en":"The body loses heat slowly"}],"alt":{"vi":"Sơ đồ ba bước làm của An: Giữa hai áo có không khí; tiếp theo Không khí dẫn nhiệt tốt; tiếp theo Người mất nhiệt chậm hơn.","en":"Three-step chain of An’s work: Air sits between the shirts; then Air conducts heat well; then The body loses heat slowly."}}),
        q("s4-kh-insulate-tt3", "s4-keep-heat", 3,
          {"vi":"Một chiếc túi lót xốp dày: buổi trưa dùng để giữ canh nóng, buổi chiều dùng để giữ sữa chua lạnh. Vì sao một chiếc túi làm được cả hai việc?","en":"A bag has a thick foam lining. At noon it keeps soup hot, and in the afternoon it keeps yoghurt cold. How can one bag do both?"},
          {"vi":"Xốp làm nhiệt đi chậm, cả ra lẫn vào","en":"Foam slows heat both out and in"},
          [{"vi":"Túi toả nóng buổi trưa, toả lạnh buổi chiều","en":"The bag gives off heat at noon, cold later","loi":{"vi":"Để túi rỗng trên bàn, túi có tự nóng lên hay lạnh đi không?","en":"Leave the bag empty on a table. Does it get hot or cold by itself?"}},
            {"vi":"Xốp dẫn nhiệt tốt buổi trưa, kém buổi chiều","en":"Foam conducts well at noon, badly later","loi":{"vi":"Xốp vẫn là xốp. Buổi trưa hay buổi chiều có làm nó đổi tính chất không?","en":"Foam is still foam. Does the time of day change what it does?"}},
            {"vi":"Túi kín nên nhiệt đứng yên hẳn","en":"The bag is shut, so heat stops moving","loi":{"vi":"Để canh trong túi tới tối thì canh còn nóng y như buổi trưa không?","en":"If soup stays in the bag till night, is it still as hot as at noon?"}}],
          {"vi":"Xốp dẫn nhiệt kém. Nhiệt từ canh nóng ra ngoài chậm, nhiệt từ ngoài vào sữa chua lạnh cũng chậm.","en":"Foam conducts heat poorly. Heat leaves the hot soup slowly, and heat from outside gets to the cold yoghurt slowly too."}),
        q("s4-kh-insulate-tt4", "s4-keep-heat", 1,
          {"vi":"Chai nước ấm để trong thùng xốp đậy kín. Sau một giờ, nước vẫn khá ấm. Nếu để hai ngày trong căn phòng như trong hình thì nước còn khoảng bao nhiêu độ?","en":"A bottle of warm water is shut in a foam box. After an hour it is still quite warm. If it stays for two days in the room shown, about how warm is the water?"},
          {"vi":"Khoảng 26 °C","en":"About 26 °C"},
          [{"vi":"Vẫn 48 °C","en":"Still 48 °C","loi":{"vi":"Thùng xốp làm nhiệt ra chậm, hay chặn được hẳn?","en":"Does the foam box slow heat down, or stop it completely?"}},
            {"vi":"Khoảng 37 °C","en":"About 37 °C","loi":{"vi":"Số này ở giữa hai nhiệt kế. Lúc ấy nước còn ấm hơn phòng, nhiệt có ngừng ra không?","en":"This is halfway between the two. The water is still warmer than the room, so does heat stop leaving?"}},
            {"vi":"Khoảng 10 °C","en":"About 10 °C","loi":{"vi":"Nước có thể tự lạnh hơn cả căn phòng không?","en":"Can the water get colder than the room by itself?"}}],
          {"vi":"Thùng xốp chỉ làm nhiệt ra chậm. Để thật lâu thì nước nguội dần tới bằng nhiệt độ phòng, 26 °C.","en":"A foam box only slows heat down. After a very long time the water cools to room temperature, 26 °C."},
          {"loai":"nhiet-ke","cot":[{"do":26,"nhan":{"vi":"Phòng","en":"Room"}},{"do":48,"nhan":{"vi":"Nước","en":"Water"}}],"alt":{"vi":"Hai nhiệt kế: phòng 26 °C, nước lúc đầu 48 °C.","en":"Two thermometers: room 26 °C, water at first 48 °C."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { khoahoc4: KL.khoahoc4BaiMoi8Drills };
})(typeof window === 'undefined' ? globalThis : window);
