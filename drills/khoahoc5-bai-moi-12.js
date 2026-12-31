/* Bộ luyện Khoa học 5 cho các bài mới, phần 15: 2 kĩ năng, mỗi kĩ năng 4 câu thêm (de3, de4 hiểu và dùng; tt3, tt4 đời thực, đổi một điều), tiếp theo các phần trước.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s5-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop45-bai-moi-13.test.js.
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

  KL.khoahoc5BaiMoi12Drills = [
    {
      id: "khoahoc5-bm-vong-doi-2", title: {"vi":"Khoa học 5 · Vòng đời (thêm)","en":"Science 5 · Life cycles (more)"}, goal: GOAL,
      levels: [
        lv("s5-lc-order", "Thứ tự các giai đoạn", "Order of the stages"),
        lv("s5-lc-use", "Dùng vòng đời vào việc thật", "Use life cycles in real life")
      ],
      questions: [
        q("s5-lc-order-de3", "s5-life-cycles", 1,
          {"vi":"Bảng ghi số ngày của từng giai đoạn ở một loài bướm (số minh hoạ). Bướm đẻ trứng, trứng tính từ ngày 1. Vào ngày 18, con vật đang ở giai đoạn nào?","en":"The table gives the days in each stage for one kind of butterfly (example numbers). The egg is laid on day 1. Which stage is it in on day 18?"},
          {"vi":"Nhộng","en":"Pupa"},
          [{"vi":"Trứng","en":"Egg","loi":{"vi":"Giai đoạn trứng kéo dài mấy ngày?","en":"How many days does the egg stage last?"}},
            {"vi":"Sâu","en":"Caterpillar","loi":{"vi":"Con cộng số ngày của trứng và sâu xem hết ngày thứ mấy.","en":"Add the days for the egg and the caterpillar. On which day do they end?"}},
            {"vi":"Bướm","en":"Butterfly","loi":{"vi":"Con cộng cả ba số trong bảng. Ngày 18 đã qua hết chưa?","en":"Add all three numbers in the table. Is day 18 past the end?"}}],
          {"vi":"Trứng từ ngày 1 tới ngày 4. Sâu thêm 12 ngày, tới hết ngày 16. Nhộng từ ngày 17 tới ngày 26, nên ngày 18 là nhộng.","en":"It is an egg from day 1 to day 4. The caterpillar stage adds 12 days, up to day 16. The pupa stage runs from day 17 to day 26, so day 18 is a pupa."},
          {"loai":"bang","cot":[{"vi":"Giai đoạn","en":"Stage"},{"vi":"Số ngày","en":"Days"}],"hang":[[{"vi":"Trứng","en":"Egg"},"4"],[{"vi":"Sâu","en":"Caterpillar"},"12"],[{"vi":"Nhộng","en":"Pupa"},"10"]],"alt":{"vi":"Bảng số ngày: trứng 4 ngày, sâu 12 ngày, nhộng 10 ngày.","en":"Table of days: egg 4, caterpillar 12, pupa 10."}}),
        q("s5-lc-order-de4", "s5-life-cycles", 3,
          {"vi":"Bảng ghi ba lần quan sát một loài côn trùng trong hộp kín có lưới. Suốt thời gian đó không lần nào thấy nhộng. Đó là con gì?","en":"The table shows three looks at one kind of insect kept in a covered box. No pupa was ever seen. Which insect is it?"},
          {"vi":"Gián","en":"Cockroach"},
          [{"vi":"Muỗi","en":"Mosquito","loi":{"vi":"Muỗi con sống ở đâu? Nó có giống muỗi lớn không?","en":"Where do young mosquitoes live? Do they look like the adult?"}},
            {"vi":"Bướm","en":"Butterfly","loi":{"vi":"Từ trứng bướm nở ra con gì?","en":"What hatches from a butterfly’s egg?"}},
            {"vi":"Bọ rùa","en":"Ladybird","loi":{"vi":"Bọ rùa có vòng đời bốn giai đoạn như bướm. Loài trong hộp có mấy giai đoạn?","en":"A ladybird has four stages, like a butterfly. How many does the insect in the box have?"}}],
          {"vi":"Gián có ba giai đoạn như châu chấu: trứng, con non gần giống con lớn, con lớn. Muỗi, bướm và bọ rùa đều qua giai đoạn nhộng.","en":"A cockroach has three stages, like a grasshopper: egg, young that look much like the adult, and adult. Mosquitoes, butterflies and ladybirds all have a pupa stage."},
          {"loai":"bang","cot":[{"vi":"Lần","en":"Look"},{"vi":"Thấy gì","en":"What was seen"}],"hang":[["1",{"vi":"Ổ trứng","en":"A case of eggs"}],["2",{"vi":"Con non, chưa có cánh","en":"Young, no wings"}],["3",{"vi":"Con lớn, có cánh","en":"Adult, with wings"}]],"alt":{"vi":"Bảng quan sát: lần 1 thấy ổ trứng; lần 2 thấy con non chưa có cánh; lần 3 thấy con lớn có cánh.","en":"Table: look 1, a case of eggs; look 2, young with no wings; look 3, adults with wings."}}),
        q("s5-lc-order-tt3", "s5-life-cycles", 0,
          {"vi":"Tổ 3 bắt đầu theo dõi cây cà chua đúng lúc cây nở hoa. Hai giai đoạn tiếp theo trong vòng đời là gì?","en":"Group 3 starts watching a tomato plant just as it flowers. What are the next two stages of its life cycle?"},
          {"vi":"Có quả chứa hạt, rồi hạt nảy mầm","en":"Fruit with seeds, then seeds sprout"},
          [{"vi":"Hạt nảy mầm, rồi có quả chứa hạt","en":"Seeds sprout, then fruit with seeds","loi":{"vi":"Hạt mới nằm ở đâu? Phải có gì trước?","en":"Where are the new seeds found? What must come first?"}},
            {"vi":"Cây ra thêm lá, rồi thành cây mầm","en":"More leaves, then it becomes a seedling","loi":{"vi":"Cây đã lớn có trở lại thành cây mầm được không?","en":"Can a grown plant turn back into a seedling?"}},
            {"vi":"Hoa rụng, rồi vòng đời dừng lại","en":"The flowers fall, then the cycle stops","loi":{"vi":"Hoa được thụ phấn thì để lại thứ gì trên cây?","en":"What does a pollinated flower leave on the plant?"}}],
          {"vi":"Hoa được thụ phấn thì thành quả, trong quả có hạt. Hạt nảy mầm thành cây mới, và vòng đời lại bắt đầu.","en":"A pollinated flower becomes a fruit with seeds inside. The seeds sprout into new plants, and the cycle starts again."}),
        q("s5-lc-order-tt4", "s5-life-cycles", 2,
          {"vi":"Cùng người lớn ra ao, Mai thấy nòng nọc đã mọc hai chân sau, đuôi còn dài. Nếu trở lại vài tuần sau, Mai dễ thấy chúng thế nào?","en":"At a pond with an adult, Mai sees tadpoles with two back legs and still a long tail. What is Mai likely to see a few weeks later?"},
          {"vi":"Có thêm hai chân trước, đuôi ngắn lại","en":"Two front legs as well, and a shorter tail"},
          [{"vi":"Nằm yên trong nhộng để thành ếch","en":"Lying still as a pupa to become a frog","loi":{"vi":"Loài nào có giai đoạn nhộng? Ếch có không?","en":"Which animals have a pupa stage? Do frogs?"}},
            {"vi":"Đuôi dài thêm, hai chân sau rụng đi","en":"A longer tail, with the back legs gone","loi":{"vi":"Ếch lớn có chân hay có đuôi?","en":"Does a grown frog have legs or a tail?"}},
            {"vi":"Vẫn y như vậy, vì đã lớn hết cỡ","en":"Just the same, as they are fully grown","loi":{"vi":"Ếch lớn trông có giống con vật Mai đang thấy không?","en":"Does a grown frog look like what Mai sees now?"}}],
          {"vi":"Nòng nọc mọc chân sau trước, rồi mọc chân trước. Đuôi ngắn dần, thành ếch con rồi ếch lớn sống được trên bờ.","en":"Tadpoles grow back legs first, then front legs. The tail gets shorter until they are froglets, then frogs that can live on land."}),
        q("s5-lc-use-de3", "s5-life-cycles", 2,
          {"vi":"Biểu đồ ghi số bọ gậy trong một khay hứng nước (số minh hoạ). Cuối tuần 2, người lớn đổ nước và cọ khay một lần, sau đó để mặc. Vì sao tuần 4 bọ gậy lại nhiều?","en":"The chart gives the mosquito larvae in a tray that collects water (example numbers). At the end of week 2 an adult empties and scrubs it once, then leaves it. Why are there many again in week 4?"},
          {"vi":"Khay lại đọng nước, muỗi lại đến đẻ","en":"The tray filled again and mosquitoes laid eggs"},
          [{"vi":"Bọ gậy bị đổ đi bò trở lại khay","en":"The larvae thrown out crawled back in","loi":{"vi":"Bọ gậy sống trong nước. Đổ lên đất khô thì nó sống được không?","en":"Larvae live in water. Can they live on dry ground?"}},
            {"vi":"Muỗi lớn trong khay biến lại thành bọ gậy","en":"Adult mosquitoes turned back into larvae","loi":{"vi":"Vòng đời có đi ngược từ con lớn về con non không?","en":"Does a life cycle run backwards from adult to young?"}},
            {"vi":"Nước sạch tự sinh ra bọ gậy","en":"Clean water makes larvae by itself","loi":{"vi":"Bọ gậy nở ra từ đâu?","en":"What do larvae hatch from?"}}],
          {"vi":"Đổ nước một lần chỉ cắt vòng đời của lứa ấy. Nước đọng lại thì muỗi từ chỗ khác tới đẻ, nên người lớn phải đổ và cọ khay hằng tuần.","en":"Emptying it once only breaks the cycle for that batch. When water collects again, mosquitoes come from elsewhere to lay eggs, so an adult should empty and scrub it every week."},
          {"loai":"cot","donVi":{"vi":"con","en":"larvae"},"vach":5,"cot":[{"so":30,"nhan":{"vi":"Tuần 1","en":"Week 1"}},{"so":30,"nhan":{"vi":"Tuần 2","en":"Week 2"}},{"so":5,"nhan":{"vi":"Tuần 3","en":"Week 3"}},{"so":25,"nhan":{"vi":"Tuần 4","en":"Week 4"}}],"alt":{"vi":"Biểu đồ cột số bọ gậy: tuần 1 có 30 con, tuần 2 có 30 con, tuần 3 có 5 con, tuần 4 có 25 con.","en":"Bar chart of larvae: week 1 has 30, week 2 has 30, week 3 has 5, week 4 has 25."}}),
        q("s5-lc-use-de4", "s5-life-cycles", 0,
          {"vi":"Một nhà kính chỉ trồng cây hoa có nhiều mật, không có cây nào mà sâu bướm ăn được lá. Người ta thả bướm vào. Lứa bướm sau sẽ thế nào?","en":"A glasshouse has only flowers rich in nectar, and no plant whose leaves the caterpillars can eat. Butterflies are let in. What about the next lot of butterflies?"},
          {"vi":"Rất ít, vì sâu nở ra không có lá ăn","en":"Very few, as the caterpillars have no leaves to eat"},
          [{"vi":"Vẫn nhiều, vì sâu cũng hút mật hoa","en":"Many, as caterpillars drink nectar too","loi":{"vi":"Miệng sâu dùng để gặm hay để hút?","en":"Is a caterpillar’s mouth for chewing or for drinking?"}},
            {"vi":"Vẫn nhiều, vì trứng nở ngay ra bướm","en":"Many, as butterflies hatch straight from eggs","loi":{"vi":"Từ trứng tới bướm còn những giai đoạn nào?","en":"Which stages lie between the egg and the butterfly?"}},
            {"vi":"Rất ít, vì bướm lớn không có gì ăn","en":"Very few, as the adults have nothing to eat","loi":{"vi":"Trong nhà kính có nhiều hoa. Bướm lớn ăn gì?","en":"There are many flowers in there. What do adult butterflies feed on?"}}],
          {"vi":"Con lớn hút mật, nhưng sâu phải ăn lá mới lớn thành nhộng. Muốn nuôi được bướm thì phải trồng cả cây cho sâu ăn.","en":"Adults drink nectar, but caterpillars must eat leaves to grow and become pupae. To keep butterflies going, you must also grow plants for the caterpillars."}),
        q("s5-lc-use-tt3", "s5-life-cycles", 3,
          {"vi":"Bác Năm nuôi tằm lấy tơ. Khi kéo tơ, bác luộc kén lúc nhộng còn ở bên trong. Muốn có trứng để nuôi lứa sau, bác phải làm gì?","en":"Mr Nam raises silkworms for silk. To get the silk, the cocoons are boiled with the pupae still inside. What must Mr Nam do to have eggs for the next lot?"},
          {"vi":"Để dành vài kén cho ngài chui ra","en":"Keep some cocoons so moths can come out"},
          [{"vi":"Cho tằm ăn thêm lá để tằm đẻ trứng","en":"Feed the silkworms more so they lay eggs","loi":{"vi":"Tằm là con non. Giai đoạn nào trong vòng đời mới đẻ trứng?","en":"A silkworm is the young stage. Which stage lays eggs?"}},
            {"vi":"Luộc kén xong đem ủ ấm cho nở","en":"Boil the cocoons, then keep them warm to hatch","loi":{"vi":"Nhộng đã bị luộc thì có sống tiếp được không?","en":"Can a pupa go on living after it is boiled?"}},
            {"vi":"Ngăn vài con tằm không cho làm kén","en":"Stop some silkworms from making cocoons","loi":{"vi":"Không qua giai đoạn nhộng thì tằm có thành con lớn được không?","en":"Can a silkworm become an adult without the pupa stage?"}}],
          {"vi":"Chỉ con lớn là ngài mới đẻ trứng. Nếu luộc hết kén thì không có ngài, vòng đời bị cắt và không có lứa sau.","en":"Only the adult, the moth, lays eggs. If every cocoon is boiled there are no moths, the cycle is broken, and there is no next lot."}),
        q("s5-lc-use-tt4", "s5-life-cycles", 1,
          {"vi":"Một cái ao có nhiều nòng nọc. Người ta xây lại bờ ao dựng đứng và trơn, nước vẫn sạch và đầy. Lứa nòng nọc ấy dễ gặp khó khăn lúc nào?","en":"A pond is full of tadpoles. Its banks are rebuilt steep and smooth, but the water is still clean and deep. When are these tadpoles likely to have trouble?"},
          {"vi":"Lúc thành ếch con cần lên bờ","en":"When they are froglets and need to get out"},
          [{"vi":"Ngay lúc này, vì nòng nọc phải lên bờ thở","en":"Right now, as tadpoles must go on land to breathe","loi":{"vi":"Nòng nọc sống dưới nước hay trên bờ?","en":"Do tadpoles live in water or on land?"}},
            {"vi":"Lúc hoá nhộng vì không có chỗ bám","en":"When they become pupae with nothing to hold","loi":{"vi":"Vòng đời của ếch có giai đoạn nhộng không?","en":"Is there a pupa stage in a frog’s life cycle?"}},
            {"vi":"Không lúc nào, vì nước vẫn sạch và đầy","en":"Never, as the water is still clean and deep","loi":{"vi":"Khi lớn lên, ếch có ở dưới nước suốt không?","en":"Does a grown frog stay in the water all the time?"}}],
          {"vi":"Nòng nọc vẫn sống được trong nước. Nhưng ếch con cần lên bờ, bờ trơn dựng đứng thì khó trèo. Đặt một chỗ thoai thoải là giúp được chúng.","en":"Tadpoles can still live in the water. But froglets need to get onto land, and a steep, smooth bank is hard to climb. A gentle slope would help them."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { khoahoc5: KL.khoahoc5BaiMoi12Drills };
})(typeof window === 'undefined' ? globalThis : window);
