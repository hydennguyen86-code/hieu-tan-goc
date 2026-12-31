/* Bộ luyện Khoa học 5 cho các bài mới, phần 10: 2 kĩ năng, mỗi kĩ năng 4 câu thêm (de3, de4 hiểu và dùng; tt3, tt4 đời thực, đổi một điều), tiếp theo các phần trước.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s5-* của app.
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

  KL.khoahoc5BaiMoi7Drills = [
    {
      id: "khoahoc5-bm-mach-dien-2", title: {"vi":"Khoa học 5 · Mạch điện (thêm)","en":"Science 5 · Circuits (more)"}, goal: GOAL,
      levels: [
        lv("s5-ec-loop", "Mạch kín, mạch hở", "Closed and open circuits"),
        lv("s5-ec-materials-safety", "Vật dẫn điện và an toàn", "Conductors and safety")
      ],
      questions: [
        q("s5-ec-loop-de3", "s5-circuit", 1,
          {"vi":"Bốn mạch dùng pin nhỏ 1,5 V đều chưa sáng, bóng đèn còn tốt. Bảng ghi tình trạng từng mạch. Mạch nào chỉ cần sửa một chỗ là đèn sáng?","en":"Four circuits with small 1.5 V batteries are not lit. The bulbs are fine. The table shows each circuit. Which one needs only one fix to light up?"},
          {"vi":"Mạch 3","en":"Circuit 3"},
          [{"vi":"Mạch 1","en":"Circuit 1","loi":{"vi":"Đóng công tắc rồi, vòng dây còn chỗ hở nào không?","en":"After closing the switch, is there still a gap in the loop?"}},
            {"vi":"Mạch 2","en":"Circuit 2","loi":{"vi":"Đóng công tắc rồi, pin ấy còn thắp được đèn không?","en":"After closing the switch, can that battery still light the bulb?"}},
            {"vi":"Mạch 4","en":"Circuit 4","loi":{"vi":"Công tắc đã đóng. Con đếm xem còn mấy thứ chưa ổn.","en":"The switch is closed. Count how many things are still wrong."}}],
          {"vi":"Mạch 3 có pin mới, dây chặt, chỉ cần đóng công tắc. Ba mạch kia đều có hai chỗ phải sửa.","en":"Circuit 3 has a new battery and tight wires, so only the switch must be closed. The other three each need two fixes."},
          {"loai":"bang","cot":[{"vi":"Mạch","en":"No."},{"vi":"Pin","en":"Battery"},{"vi":"Công tắc","en":"Switch"},{"vi":"Dây","en":"Wire"}],"hang":[["1",{"vi":"Mới","en":"New"},{"vi":"Ngắt","en":"Open"},{"vi":"Tuột","en":"Loose"}],["2",{"vi":"Hết","en":"Flat"},{"vi":"Ngắt","en":"Open"},{"vi":"Chặt","en":"Tight"}],["3",{"vi":"Mới","en":"New"},{"vi":"Ngắt","en":"Open"},{"vi":"Chặt","en":"Tight"}],["4",{"vi":"Hết","en":"Flat"},{"vi":"Đóng","en":"Closed"},{"vi":"Tuột","en":"Loose"}]],"alt":{"vi":"Bảng bốn mạch: mạch 1 pin mới, công tắc ngắt, dây tuột; mạch 2 pin hết, công tắc ngắt, dây chặt; mạch 3 pin mới, công tắc ngắt, dây chặt; mạch 4 pin hết, công tắc đóng, dây tuột.","en":"Table of four circuits: 1 new battery, switch open, wire loose; 2 flat battery, switch open, wire tight; 3 new battery, switch open, wire tight; 4 flat battery, switch closed, wire loose."}}),
        q("s5-ec-loop-de4", "s5-circuit", 3,
          {"vi":"Đèn trong mạch pin 1,5 V không sáng. Bảng ghi ba lần thử, mỗi lần chỉ thay một thứ, thử xong lắp lại thứ cũ. Lúc đầu thứ nào bị hỏng?","en":"The bulb in a 1.5 V battery circuit does not light. The table shows three tries. Each time one part is changed, then the old one is put back. Which part was bad?"},
          {"vi":"Dây nối","en":"The wire"},
          [{"vi":"Pin","en":"The battery","loi":{"vi":"Thay pin mới mà đèn có sáng không? Vậy pin cũ có phải là chỗ hỏng không?","en":"Did the bulb light with a new battery? So was the old battery the problem?"}},
            {"vi":"Bóng đèn","en":"The bulb","loi":{"vi":"Nếu bóng đèn cũ hỏng thì ở lần 3, lúc đã lắp lại bóng cũ, đèn có sáng được không?","en":"If the old bulb were bad, could it light in try 3, when it was back in place?"}},
            {"vi":"Cả pin và bóng đèn","en":"Both the battery and the bulb","loi":{"vi":"Ở lần 3, mạch đang dùng pin cũ hay mới, bóng cũ hay mới?","en":"In try 3, are the battery and the bulb the old ones or new ones?"}}],
          {"vi":"Chỉ khi thay dây thì đèn mới sáng. Lúc ấy pin và bóng đèn đều là đồ cũ, nên chúng vẫn tốt. Dây cũ bị đứt bên trong làm mạch hở.","en":"The bulb lights only when the wire is changed. The battery and bulb are the old ones then, so they are fine. The old wire is broken inside and leaves a gap."},
          {"loai":"bang","cot":[{"vi":"Lần thử","en":"Try"},{"vi":"Thay","en":"Changed"},{"vi":"Đèn","en":"Bulb"}],"hang":[[{"vi":"Lần 1","en":"Try 1"},{"vi":"Pin mới","en":"Battery"},{"vi":"Tắt","en":"Off"}],[{"vi":"Lần 2","en":"Try 2"},{"vi":"Bóng mới","en":"Bulb"},{"vi":"Tắt","en":"Off"}],[{"vi":"Lần 3","en":"Try 3"},{"vi":"Dây mới","en":"Wire"},{"vi":"Sáng","en":"On"}]],"alt":{"vi":"Bảng ba lần thử: lần 1 thay pin mới, đèn tắt; lần 2 thay bóng mới, đèn tắt; lần 3 thay dây mới, đèn sáng.","en":"Table of three tries: try 1 new battery, bulb off; try 2 new bulb, bulb off; try 3 new wire, bulb on."}}),
        q("s5-ec-loop-tt3", "s5-circuit", 0,
          {"vi":"Nam lắp một mạch với pin 1,5 V. Công tắc đã đóng, dây nối chặt mà đèn vẫn tắt. Nam muốn biết hỏng do pin hay do bóng đèn. Nam nên làm thế nào?","en":"Nam builds a circuit with a 1.5 V battery. The switch is closed and the wires are tight, but the bulb is off. Nam wants to know if the battery or the bulb is bad. What should Nam do?"},
          {"vi":"Thay pin mới, xem đèn, rồi mới thử bóng","en":"Change the battery, look, then try the bulb"},
          [{"vi":"Thay cả pin và bóng đèn cùng một lúc","en":"Change the battery and the bulb together","loi":{"vi":"Đèn sáng lên rồi, Nam có biết lúc trước thứ nào hỏng không?","en":"The bulb lights up. Does Nam know which one was bad?"}},
            {"vi":"Ngắt rồi đóng công tắc thật nhiều lần","en":"Open and close the switch many times","loi":{"vi":"Công tắc và dây đang tốt rồi. Làm thế có biết thêm gì về pin không?","en":"The switch and wires are fine. Does this tell us anything about the battery?"}},
            {"vi":"Đổi sợi dây khác ngắn hơn","en":"Use a shorter wire","loi":{"vi":"Dây đang nối chặt. Dây ngắn đi thì có biết pin còn hay hết không?","en":"The wire is tight already. Does a shorter one show if the battery is flat?"}}],
          {"vi":"Mỗi lần chỉ thay một thứ. Thay pin mà đèn sáng thì pin cũ hết. Vẫn tắt thì thử tiếp bóng đèn.","en":"Change one thing at a time. If a new battery lights the bulb, the old one was flat. If not, try the bulb next."}),
        q("s5-ec-loop-tt4", "s5-circuit", 2,
          {"vi":"Đèn trong mạch một vòng dây, pin 1,5 V, đang sáng. Tháo đầu dây ở cực dương của pin thì đèn tắt. Nếu nối lại như cũ, rồi tháo đầu dây ở cực âm thì đèn thế nào?","en":"The bulb in a one-loop circuit with a 1.5 V battery is lit. Taking the wire off the plus end puts the bulb out. If that wire goes back and the wire at the minus end is taken off instead, what happens?"},
          {"vi":"Đèn cũng tắt ngay","en":"It goes out at once too"},
          [{"vi":"Đèn vẫn sáng như cũ","en":"It stays just as bright","loi":{"vi":"Con lần theo vòng dây từ cực dương. Có về được tới cực âm không?","en":"Follow the loop from the plus end. Can you get back to the minus end?"}},
            {"vi":"Đèn sáng yếu đi một nửa","en":"It glows half as bright","loi":{"vi":"Vòng dây đang hở. Mạch hở thì đèn có sáng được chút nào không?","en":"The loop has a gap. Can the bulb glow at all with a gap?"}},
            {"vi":"Đèn sáng một lúc rồi mới tắt","en":"It glows for a while, then goes out","loi":{"vi":"Lúc tháo dây ở cực dương, đèn có đợi một lúc rồi mới tắt không?","en":"When the plus wire came off, did the bulb wait before going out?"}}],
          {"vi":"Mạch chỉ có một vòng. Hở ở chỗ nào thì cũng là mạch hở, nên đèn tắt ngay.","en":"There is only one loop. A gap anywhere makes an open circuit, so the bulb goes out at once."}),
        q("s5-ec-materials-safety-de3", "s5-circuit", 2,
          {"vi":"Bốn mẫu khô bị rơi mất nhãn: thanh đồng, thanh nhôm, ống nhựa, miếng cao su. Bảng ghi kết quả khi nối từng mẫu vào mạch pin 1,5 V. Hai mẫu nào là ống nhựa và miếng cao su?","en":"Four dry samples have lost their labels: a copper rod, an aluminium rod, a plastic tube and a rubber pad. The table shows what happens when each is put in a 1.5 V battery circuit. Which two are the plastic tube and the rubber pad?"},
          {"vi":"Mẫu 2 và Mẫu 4","en":"Sample 2 and Sample 4"},
          [{"vi":"Mẫu 1 và Mẫu 3","en":"Sample 1 and Sample 3","loi":{"vi":"Hai mẫu này cho điện đi qua. Nhựa và cao su có cho điện đi qua không?","en":"These two let electricity through. Do plastic and rubber do that?"}},
            {"vi":"Mẫu 1 và Mẫu 2","en":"Sample 1 and Sample 2","loi":{"vi":"Một mẫu làm đèn sáng, một mẫu thì không. Nhựa và cao su có khác nhau như thế không?","en":"One lights the bulb and one does not. Are plastic and rubber different in that way?"}},
            {"vi":"Mẫu 3 và Mẫu 4","en":"Sample 3 and Sample 4","loi":{"vi":"Con xem lại kết quả của từng mẫu trong cặp này. Có giống nhau không?","en":"Look at the result for each sample in this pair. Are they the same?"}}],
          {"vi":"Nhựa và cao su là vật cách điện nên đèn tắt: mẫu 2 và mẫu 4. Đồng và nhôm dẫn điện nên đèn sáng.","en":"Plastic and rubber are insulators, so the bulb is off: samples 2 and 4. Copper and aluminium conduct, so the bulb lights."},
          {"loai":"bang","cot":[{"vi":"Mẫu vật","en":"Sample"},{"vi":"Bóng đèn","en":"Bulb"}],"hang":[[{"vi":"Mẫu 1","en":"Sample 1"},{"vi":"Sáng","en":"Lit"}],[{"vi":"Mẫu 2","en":"Sample 2"},{"vi":"Tắt","en":"Off"}],[{"vi":"Mẫu 3","en":"Sample 3"},{"vi":"Sáng","en":"Lit"}],[{"vi":"Mẫu 4","en":"Sample 4"},{"vi":"Tắt","en":"Off"}]],"alt":{"vi":"Bảng kết quả thử 4 mẫu vật: Mẫu 1 đèn sáng, Mẫu 2 đèn tắt, Mẫu 3 đèn sáng, Mẫu 4 đèn tắt.","en":"Test table of 4 samples: Sample 1 bulb lit, Sample 2 off, Sample 3 lit, Sample 4 off."}}),
        q("s5-ec-materials-safety-de4", "s5-circuit", 0,
          {"vi":"Bốn đồ dùng trong nhà bị hỏng. Bảng ghi mỗi thứ dùng loại điện nào. Những thứ nào con không được chạm vào, phải gọi người lớn ngay?","en":"Four things at home are broken. The table shows the power each one uses. Which ones must you not touch, but call an adult at once?"},
          {"vi":"Ổ cắm và đèn bàn","en":"The socket and the desk lamp"},
          [{"vi":"Chỉ có ổ cắm","en":"Only the socket","loi":{"vi":"Con xem cột thứ hai. Còn thứ nào dùng cùng loại điện với ổ cắm không?","en":"Look at the second column. Does anything else use the same power as the socket?"}},
            {"vi":"Đèn pin và ô tô đồ chơi","en":"The torch and the toy car","loi":{"vi":"Pin nhỏ 1,5 V và điện nhà, thứ nào nguy hiểm hơn?","en":"Which is more dangerous, a small 1.5 V battery or mains power?"}},
            {"vi":"Đèn pin và đèn bàn","en":"The torch and the desk lamp","loi":{"vi":"Hai thứ đều là đèn. Nhưng chúng có dùng cùng loại điện không?","en":"Both are lamps. But do they use the same power?"}}],
          {"vi":"Ổ cắm và đèn bàn dùng điện nhà, rất nguy hiểm khi bị hỏng. Con đứng xa và gọi người lớn ngay.","en":"The socket and the desk lamp use mains power, which is very dangerous when they are broken. Stay away and call an adult at once."},
          {"loai":"bang","cot":[{"vi":"Đồ dùng","en":"Thing"},{"vi":"Dùng điện","en":"Power"}],"hang":[[{"vi":"Đèn pin","en":"Torch"},{"vi":"Pin 1,5 V","en":"1.5 V battery"}],[{"vi":"Ổ cắm","en":"Socket"},{"vi":"Điện nhà","en":"Mains"}],[{"vi":"Ô tô đồ chơi","en":"Toy car"},{"vi":"Pin 1,5 V","en":"1.5 V battery"}],[{"vi":"Đèn bàn","en":"Desk lamp"},{"vi":"Điện nhà","en":"Mains"}]],"alt":{"vi":"Bảng bốn đồ dùng: đèn pin dùng pin 1,5 V; ổ cắm dùng điện nhà; ô tô đồ chơi dùng pin 1,5 V; đèn bàn dùng điện nhà.","en":"Table of four things: torch uses a 1.5 V battery; socket uses mains; toy car uses a 1.5 V battery; desk lamp uses mains."}}),
        q("s5-ec-materials-safety-tt3", "s5-circuit", 3,
          {"vi":"Phích cắm có hai chân kim loại và phần tay cầm bằng nhựa. Vì sao phải dùng hai loại vật liệu?","en":"A plug has two metal pins and a plastic grip. Why does it need two materials?"},
          {"vi":"Chân dẫn điện, nhựa cách điện cho tay","en":"Pins conduct, plastic protects the hand"},
          [{"vi":"Chân cho cứng, nhựa dẫn điện nhanh hơn","en":"Pins are for strength, plastic conducts faster","loi":{"vi":"Con nhớ lại lúc thử ống hút nhựa trong mạch pin. Đèn có sáng không?","en":"Remember the plastic straw in the battery circuit. Did the bulb light?"}},
            {"vi":"Cả hai đều dẫn điện, nhựa thì nhẹ hơn","en":"Both conduct, but plastic is lighter","loi":{"vi":"Nếu tay cầm cũng dẫn điện thì người lớn cắm phích có an toàn không?","en":"If the grip conducted too, would an adult be safe holding the plug?"}},
            {"vi":"Cả hai đều cách điện, chân thì bền hơn","en":"Both insulate, but pins last longer","loi":{"vi":"Nếu chân cũng cách điện thì điện đi vào đồ dùng bằng đường nào?","en":"If the pins insulated too, how would electricity get into the appliance?"}}],
          {"vi":"Chân kim loại cho điện từ ổ đi vào đồ dùng. Nhựa cách điện nên người lớn cầm vào phích được an toàn. Con không tự cắm hay rút phích.","en":"The metal pins let electricity in from the socket. Plastic insulates, so an adult can hold the plug safely. Do not plug in or unplug things yourself."}),
        q("s5-ec-materials-safety-tt4", "s5-circuit", 1,
          {"vi":"Thanh gỗ khô nối vào mạch pin 1,5 V thì đèn tắt, vì gỗ khô cách điện. Nếu thanh gỗ bị ướt sũng thì có nên tin là nó vẫn cách điện, an toàn khi ở gần điện nhà không?","en":"A dry wooden stick in a 1.5 V battery circuit leaves the bulb off, because dry wood insulates. If the stick is soaking wet, should we trust it to insulate and be safe near mains power?"},
          {"vi":"Không, vì nước trong gỗ có thể dẫn điện","en":"No, the water in the wood can conduct"},
          [{"vi":"Có, vì gỗ lúc nào cũng cách điện","en":"Yes, wood always insulates","loi":{"vi":"Thanh gỗ đã khác lúc thử ở chỗ nào?","en":"How is the stick different from when it was tested?"}},
            {"vi":"Có, vì lúc thử với pin đèn đã tắt","en":"Yes, the bulb was off in the battery test","loi":{"vi":"Lúc thử, thanh gỗ khô hay ướt? Điện nhà có giống pin nhỏ không?","en":"Was the stick dry or wet in the test? Is mains power like a small battery?"}},
            {"vi":"Không, vì mọi loại gỗ đều dẫn điện","en":"No, every kind of wood conducts","loi":{"vi":"Nếu thế thì lúc thử thanh gỗ khô, đèn có tắt không?","en":"Then would the bulb stay off with the dry stick?"}}],
          {"vi":"Gỗ khô cách điện, nhưng gỗ ướt có nước, mà nước thường có thể dẫn điện. Điện nhà lại mạnh hơn pin nhỏ rất nhiều. Con luôn giữ đồ ướt tránh xa điện nhà.","en":"Dry wood insulates, but wet wood holds water, and ordinary water can conduct. Mains power is also far stronger than a small battery. Always keep wet things away from mains power."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { khoahoc5: KL.khoahoc5BaiMoi7Drills };
})(typeof window === 'undefined' ? globalThis : window);
