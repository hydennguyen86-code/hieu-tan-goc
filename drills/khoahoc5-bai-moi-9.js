/* Bộ luyện Khoa học 5 cho các bài mới, phần 12: 2 kĩ năng, mỗi kĩ năng 4 câu thêm (de3, de4 hiểu và dùng; tt3, tt4 đời thực, đổi một điều), tiếp theo các phần trước.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s5-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop45-bai-moi-10.test.js.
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

  KL.khoahoc5BaiMoi9Drills = [
    {
      id: "khoahoc5-bm-dong-vat-sinh-con-2", title: {"vi":"Khoa học 5 · Đẻ trứng, đẻ con (thêm)","en":"Science 5 · Eggs or live young (more)"}, goal: GOAL,
      levels: [
        lv("s5-ay-classify", "Loài nào đẻ trứng, đẻ con", "Which lay eggs, which give birth"),
        lv("s5-ay-care", "Con non lớn lên và cách ứng xử", "Growing up, and how to act")
      ],
      questions: [
        q("s5-ay-classify-de3", "s5-animal-young", 1,
          {"vi":"Bảng ghi thời gian con non lớn lên trước khi ra đời, tính từ lúc bắt đầu ấp hoặc mang thai. Câu nào đúng với bảng?","en":"The table shows how long the young grow before they are born or hatch, from the start of incubation or pregnancy. Which sentence fits the table?"},
          {"vi":"Cả bốn loài đều cần nhiều ngày để con non lớn","en":"In all four, the young need many days to grow"},
          [{"vi":"Loài đẻ trứng cần nhiều ngày hơn loài đẻ con","en":"Egg-layers need more days than live-bearers","loi":{"vi":"Con so hai loài lớn trong trứng với hai loài lớn trong bụng mẹ xem.","en":"Compare the two that grow in eggs with the two that grow inside the mother."}},
            {"vi":"Vịt con lớn trong bụng mẹ suốt 28 ngày","en":"Ducklings grow inside the mother for 28 days","loi":{"vi":"Con xem cột giữa: vịt con lớn ở đâu?","en":"Look at the middle column: where do ducklings grow?"}},
            {"vi":"Thỏ và gà cùng thuộc nhóm đẻ trứng","en":"Rabbits and hens are both egg-layers","loi":{"vi":"Trước khi ra đời, thỏ con lớn ở đâu?","en":"Where do baby rabbits grow before birth?"}}],
          {"vi":"Gà và vịt lớn trong trứng, thỏ và mèo lớn trong bụng mẹ. Ở đâu thì con non cũng cần nhiều ngày mới đủ lớn để ra đời.","en":"Chicks and ducklings grow in eggs; rabbits and kittens grow inside the mother. Either way, the young need many days before they are ready."},
          {"loai":"bang","cot":[{"vi":"Loài","en":"Animal"},{"vi":"Lớn ở đâu","en":"Grows in"},{"vi":"Khoảng","en":"About"}],"hang":[[{"vi":"Gà","en":"Hen"},{"vi":"Trong trứng","en":"The egg"},{"vi":"21 ngày","en":"21 days"}],[{"vi":"Vịt","en":"Duck"},{"vi":"Trong trứng","en":"The egg"},{"vi":"28 ngày","en":"28 days"}],[{"vi":"Thỏ","en":"Rabbit"},{"vi":"Bụng mẹ","en":"The mother"},{"vi":"31 ngày","en":"31 days"}],[{"vi":"Mèo","en":"Cat"},{"vi":"Bụng mẹ","en":"The mother"},{"vi":"64 ngày","en":"64 days"}]],"alt":{"vi":"Bảng: gà lớn trong trứng khoảng 21 ngày; vịt trong trứng khoảng 28 ngày; thỏ trong bụng mẹ khoảng 31 ngày; mèo trong bụng mẹ khoảng 64 ngày.","en":"Table: hen, in the egg about 21 days; duck, in the egg about 28 days; rabbit, inside the mother about 31 days; cat, inside the mother about 64 days."}}),
        q("s5-ay-classify-de4", "s5-animal-young", 3,
          {"vi":"Hà mã ngâm mình dưới nước gần cả ngày. Bình xếp hà mã vào nhóm đẻ con và giải thích như trong sơ đồ. Suy luận của Bình đúng chưa? Nếu chưa thì sai từ bước nào?","en":"Hippos stay in the water most of the day. Binh puts them in the live-bearing group and explains why, as shown. Is Binh’s thinking right? If not, which step goes wrong first?"},
          {"vi":"Đúng cả ba bước","en":"All three steps are right"},
          [{"vi":"Sai từ bước 1","en":"It goes wrong at step 1","loi":{"vi":"Muốn xếp nhóm thì xem nơi sống, hay xem con non lớn ở đâu?","en":"To sort animals, do we look at where they live or where the young grow?"}},
            {"vi":"Sai từ bước 2","en":"It goes wrong at step 2","loi":{"vi":"Hà mã là thú. Thú mẹ nuôi con mới sinh bằng gì?","en":"Hippos are mammals. What do mammal mothers feed their newborns?"}},
            {"vi":"Sai từ bước 3","en":"It goes wrong at step 3","loi":{"vi":"Con non lớn trong bụng mẹ rồi mới ra đời. Đó là dấu hiệu của nhóm nào?","en":"The young grows inside the mother before birth. Which group is that a sign of?"}}],
          {"vi":"Hà mã con lớn trong bụng mẹ, ra đời rồi bú sữa. Đó là loài đẻ con, dù sống nhiều dưới nước.","en":"A baby hippo grows inside its mother, and after birth it drinks milk. So hippos are live-bearing, even though they spend much time in water."},
          {"loai":"day","o":[{"vi":"Con non lớn trong bụng mẹ","en":"The young grows in its mother"},{"vi":"Sinh ra thì bú sữa mẹ","en":"After birth it drinks milk"},{"vi":"Nên hà mã là loài đẻ con","en":"So hippos are live-bearing"}],"alt":{"vi":"Sơ đồ ba bước làm của Bình: Con non lớn trong bụng mẹ; tiếp theo Sinh ra thì bú sữa mẹ; tiếp theo Nên hà mã là loài đẻ con.","en":"Three-step chain of Binh’s work: The young grows in its mother; then After birth it drinks milk; then So hippos are live-bearing."}}),
        q("s5-ay-classify-tt3", "s5-animal-young", 0,
          {"vi":"Hai quả trứng gà được ấp ấm cùng một lúc. Sau 7 ngày bác Tư soi đèn: quả A có nhiều đường máu đỏ, quả B vẫn trong như lúc đầu. Điều nào hợp lí nhất về quả B?","en":"Two hen’s eggs were kept warm from the same day. After 7 days Mr Tu shines a light through them: Egg A shows many red blood lines, but Egg B is as clear as at the start. What is most likely true of Egg B?"},
          {"vi":"Có thể nó chưa được thụ tinh","en":"It may not have been fertilised"},
          [{"vi":"Nó sắp nở sớm hơn quả A","en":"It will hatch earlier than Egg A","loi":{"vi":"Trong quả B có thấy con non đang lớn không?","en":"Can you see any young growing in Egg B?"}},
            {"vi":"Nó cần thêm vài ngày để có máu","en":"It needs a few more days to show blood","loi":{"vi":"Hai quả ấp cùng một lúc, ấm như nhau. Vậy lúc đầu chúng khác nhau ở điều gì?","en":"Both were warmed for the same time. So what was different at the start?"}},
            {"vi":"Con non trong đó đã ăn hết lòng đỏ","en":"The young inside ate all the yolk","loi":{"vi":"Nếu có con non đang lớn thì soi đèn phải thấy gì?","en":"If a young one were growing, what would the light show?"}}],
          {"vi":"Trứng chưa thụ tinh thì không có phôi, ấp bao lâu cũng vẫn trong. Cũng có khi phôi ngừng lớn từ rất sớm. Quả A có mạch máu vì phôi đang lớn.","en":"An egg that was not fertilised has no embryo, so it stays clear however long it is kept warm. Sometimes an embryo stops growing very early. Egg A has blood lines because its embryo is growing."}),
        q("s5-ay-classify-tt4", "s5-animal-young", 2,
          {"vi":"Nhà Tí chỉ nuôi gà mái nên trứng ấp mãi không nở. Nếu nhà Tí nuôi thêm một con gà trống chung đàn thì những quả trứng đẻ về sau, khi được ấp ấm, sẽ thế nào?","en":"Ti’s family keeps only hens, so their eggs never hatch. If they add a rooster to the flock, what may happen to eggs laid later, when they are kept warm?"},
          {"vi":"Có quả nở được, vì có thể đã thụ tinh","en":"Some can hatch, as they may be fertilised"},
          [{"vi":"Vẫn không nở, vì gà trống không đẻ trứng","en":"None hatch, as roosters lay no eggs","loi":{"vi":"Gà trống không đẻ. Nhưng tinh trùng để thụ tinh do con nào có?","en":"Roosters do not lay. But which one has the sperm for fertilisation?"}},
            {"vi":"Quả nào cũng chắc chắn nở thành gà con","en":"Every one is sure to hatch into a chick","loi":{"vi":"Có gà trống thì quả nào cũng chắc chắn gặp tinh trùng và luôn đủ ấm không?","en":"With a rooster, is every egg sure to be fertilised and always warm enough?"}},
            {"vi":"Nở được mà không cần ấp ấm nữa","en":"They hatch without being kept warm","loi":{"vi":"Phôi còn cần điều gì để lớn lên trong trứng?","en":"What else does the embryo need to grow in the egg?"}}],
          {"vi":"Có gà trống thì trứng có thể được thụ tinh và có phôi. Nhưng không phải quả nào cũng thụ tinh, và trứng vẫn cần được ấp đủ ấm.","en":"With a rooster, eggs may be fertilised and have an embryo. But not every egg is, and eggs still need to be kept warm."}),
        q("s5-ay-care-de3", "s5-animal-young", 2,
          {"vi":"Bảng ghi số trứng hoặc số con mỗi lứa và cách chăm con của ba loài. Câu nào đúng với bảng?","en":"The table shows the number of eggs or young each time, and the care given, for three animals. Which sentence fits the table?"},
          {"vi":"Loài chăm con lâu hơn thì mỗi lứa ít con hơn","en":"Animals that care longer have fewer young each time"},
          [{"vi":"Loài nhiều trứng thì con nào cũng sống tới lớn","en":"With many eggs, every young one grows up","loi":{"vi":"Bảng có ghi bao nhiêu con sống tới lớn không? Trứng không ai trông thì dễ gặp chuyện gì?","en":"Does the table say how many grow up? What may happen to eggs no one guards?"}},
            {"vi":"Loài nào cũng chăm con lâu như nhau","en":"All of them care for the same length of time","loi":{"vi":"Con so cột cuối của cá chép với cột cuối của voi.","en":"Compare the last column for the carp and the elephant."}},
            {"vi":"Loài to hơn thì mỗi lứa nhiều con hơn","en":"Bigger animals have more young each time","loi":{"vi":"Voi to nhất. Mỗi lứa voi sinh mấy con?","en":"The elephant is the biggest. How many does it have each time?"}}],
          {"vi":"Cá chép đẻ rất nhiều trứng rồi bỏ đi, gà ấp khoảng 10 trứng và dẫn con vài tuần, voi thường sinh 1 con và nuôi vài năm.","en":"Carp lay a great many eggs and leave. Hens sit on about 10 and lead the chicks for weeks. Elephants usually have 1 calf and raise it for years."},
          {"loai":"bang","cot":[{"vi":"Loài","en":"Animal"},{"vi":"Mỗi lứa","en":"Each time"},{"vi":"Chăm","en":"Care"}],"hang":[[{"vi":"Cá chép","en":"Carp"},{"vi":"Hàng vạn trứng","en":"Very many eggs"},{"vi":"Không","en":"None"}],[{"vi":"Gà","en":"Hen"},{"vi":"Khoảng 10 trứng","en":"About 10 eggs"},{"vi":"Vài tuần","en":"Weeks"}],[{"vi":"Voi","en":"Elephant"},{"vi":"Thường 1 con","en":"Usually 1 calf"},{"vi":"Vài năm","en":"Years"}]],"alt":{"vi":"Bảng: cá chép đẻ hàng vạn trứng, không chăm con; gà khoảng 10 trứng, chăm vài tuần; voi thường 1 con, chăm vài năm.","en":"Table: carp, very many eggs, no care; hen, about 10 eggs, care for weeks; elephant, usually 1 calf, care for years."}}),
        q("s5-ay-care-de4", "s5-animal-young", 0,
          {"vi":"Bảng ghi bốn con non trong ngày đầu tiên. Con nào cần bố mẹ ủ ấm và mớm mồi tận miệng?","en":"The table describes four young animals on their first day. Which one needs its parents to keep it warm and put food in its mouth?"},
          {"vi":"Chim sẻ con","en":"The sparrow chick"},
          [{"vi":"Gà con","en":"The hen’s chick","loi":{"vi":"Con xem cột cuối: con này tự ăn được chưa?","en":"Look at the last column: can this one feed itself yet?"}},
            {"vi":"Vịt con","en":"The duckling","loi":{"vi":"Con này có lông tơ giữ ấm và biết đi theo mẹ. Còn con nào chưa có gì?","en":"This one has warm down and follows its mother. Which one has neither?"}},
            {"vi":"Bê con","en":"The calf","loi":{"vi":"Con này đứng dậy được để bú mẹ. Có con nào còn yếu hơn không?","en":"This one can stand up to drink milk. Is there a weaker one?"}}],
          {"vi":"Chim sẻ con mới nở trụi lông, chưa đứng được, nên bố mẹ phải ủ ấm và mớm mồi. Mỗi loài lúc mới ra đời khoẻ yếu khác nhau.","en":"A newly hatched sparrow has no feathers and cannot stand, so its parents keep it warm and feed it. Animals are strong or weak in different ways when they are born."},
          {"loai":"bang","cot":[{"vi":"Con của","en":"Young of"},{"vi":"Bộ lông","en":"Covering"},{"vi":"Làm được","en":"It can"}],"hang":[[{"vi":"Gà","en":"Hen"},{"vi":"Lông tơ","en":"Down"},{"vi":"Tự mổ ăn","en":"Peck food"}],[{"vi":"Chim sẻ","en":"Sparrow"},{"vi":"Trụi lông","en":"Bare skin"},{"vi":"Há miệng","en":"Open its beak"}],[{"vi":"Vịt","en":"Duck"},{"vi":"Lông tơ","en":"Down"},{"vi":"Đi theo mẹ","en":"Follow mum"}],[{"vi":"Bò","en":"Cow"},{"vi":"Có lông","en":"Hair"},{"vi":"Đứng bú","en":"Stand, feed"}]],"alt":{"vi":"Bảng: gà con có lông tơ, tự mổ ăn; chim sẻ con trụi lông, chỉ há miệng; vịt con có lông tơ, đi theo mẹ; bê con có lông, đứng bú.","en":"Table: chick, down, pecks food; sparrow, bare skin, opens its beak; duckling, down, follows its mother; calf, hair, stands and feeds."}}),
        q("s5-ay-care-tt3", "s5-animal-young", 3,
          {"vi":"Buổi tối trên bãi biển, con và bố thấy một đàn rùa con vừa nở đang bò ra biển. Nên làm gì?","en":"One evening on a beach, you and Dad see baby turtles that have just hatched crawling to the sea. What should you do?"},
          {"vi":"Đứng xa, tắt đèn, để chúng tự bò ra biển","en":"Stand back, lights off, and let them crawl to the sea"},
          [{"vi":"Soi đèn pin cho chúng thấy đường","en":"Shine a torch to show them the way","loi":{"vi":"Rùa con thường bò về phía sáng. Đèn của mình ở phía nào?","en":"Baby turtles often crawl towards light. Which side is your torch on?"}},
            {"vi":"Nhặt từng con thả xuống nước cho nhanh","en":"Pick each one up and put it in the water","loi":{"vi":"Rùa con có tự bò được không? Tay mình chạm vào có thể làm gì chúng?","en":"Can they crawl by themselves? What might our hands do to them?"}},
            {"vi":"Mang vài con về nhà nuôi cho an toàn","en":"Take a few home to keep them safe","loi":{"vi":"Rùa biển cần sống ở đâu? Ở nhà có nơi như thế không?","en":"Where do sea turtles need to live? Is there a place like that at home?"}}],
          {"vi":"Rùa con tự biết bò ra biển. Ánh đèn dễ làm chúng lạc hướng, còn bắt lên có thể làm chúng bị thương. Mình đứng xa nhìn là tốt nhất.","en":"Baby turtles know how to reach the sea. Lights can send them the wrong way, and picking them up may hurt them. Watching from a distance is best."}),
        q("s5-ay-care-tt4", "s5-animal-young", 1,
          {"vi":"Trên cây có tổ chim non mới nở. Con đứng xa nhìn thì chim mẹ vẫn về mớm mồi đều đều. Nếu con đứng sát tổ cả buổi thì chim non dễ bị làm sao?","en":"There is a nest of newly hatched chicks in a tree. When you watch from far away, the mother keeps coming back with food. If you stand right by the nest all morning, what may happen to the chicks?"},
          {"vi":"Bị đói và lạnh, vì chim mẹ sợ, không về","en":"They get hungry and cold, as the mother is afraid to return"},
          [{"vi":"Lớn nhanh hơn, vì có người trông giúp","en":"They grow faster, as someone is guarding them","loi":{"vi":"Người đứng đó có mớm mồi hay ủ ấm được cho chim non không?","en":"Can a person standing there feed the chicks or keep them warm?"}},
            {"vi":"Không sao, vì chim non không biết sợ","en":"Nothing, as chicks do not know fear","loi":{"vi":"Chim non có thể chưa biết sợ. Còn chim mẹ thì sao?","en":"The chicks may not be afraid yet. What about the mother?"}},
            {"vi":"Bay sang cây khác để làm tổ mới","en":"They fly to another tree and build a new nest","loi":{"vi":"Chim mới nở bay được chưa?","en":"Can newly hatched chicks fly yet?"}}],
          {"vi":"Chim mẹ thấy người đứng gần thường không dám về tổ. Chim non chưa tự ăn, chưa giữ ấm được nên rất cần mẹ. Mình chỉ nên nhìn từ xa.","en":"A mother bird often will not return when people are close. The chicks cannot feed themselves or keep warm, so they need their mother. Watch only from far away."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { khoahoc5: KL.khoahoc5BaiMoi9Drills };
})(typeof window === 'undefined' ? globalThis : window);
