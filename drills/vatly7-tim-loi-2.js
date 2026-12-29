/* Bộ luyện Vật lý 7 tìm chỗ nhầm và đổi một dữ kiện, phần 2: 8 kĩ năng, mỗi kĩ năng 2 câu (tt9: bài làm của bạn đúng chưa, nhầm ở đâu; tt10: đổi một dữ kiện thì điều gì đổi theo).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài p7-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-vatly7-tim-loi.test.js.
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
    'cot': function (h) {
      var n = h.cot.length, top = Math.ceil(Math.max.apply(null, h.cot.map(function (c) { return c.so; })) / h.vach), g = 26, y0 = 44 + top * g, x0 = top * h.vach > 999 ? 78 : 62, w = (388 - x0) / n, s = label(12, 28, h.donVi, 30, 'start'), k, most = 1, fit = Math.floor((w - 6) / 11);
      for (k = 0; k <= top; k++) s += ln(x0, y0 - k * g, 388, y0 - k * g, k ? '#cbd5e1' : INK, k ? 1.5 : 2.5) + tx(x0 - 8, y0 - k * g + 7, String(k * h.vach).replace(/\B(?=(\d{3})+$)/g, ' '), 'end');
      h.cot.forEach(function (c, i) {
        s += box(x0 + (i + 0.5) * w - 20, y0 - c.so / h.vach * g, 40, c.so / h.vach * g, '#7dd3fc', '#0369a1', 0, ' data-part="bar"') + label(x0 + (i + 0.5) * w, y0 + 26, c.nhan, fit);
        most = Math.max(most, rows(c.nhan, fit));
      });
      return [y0 + 16 + most * 23, s];
    },
    'tam-giac': function (h) {
      var c = h.canh[0], a = h.canh[1], b = h.canh[2], px = (a * a + c * c - b * b) / (2 * a), py = Math.sqrt(c * c - px * px), lo = Math.min(0, px), wide = Math.max(a, px) - lo, f = Math.min(230 / wide, 150 / py), x = 200 - wide * f / 2 - lo * f, y = 40 + py * f;
      var P = [[x + px * f, 40], [x, y], [x + a * f, y]], g = [(P[0][0] + P[1][0] + P[2][0]) / 3, (P[0][1] + P[1][1] + P[2][1]) / 3], s = poly(P, '#e0f2fe', ' data-part="triangle"');
      P.forEach(function (p, i) { s += tx(p[0] + (i ? (i === 1 ? -14 : 14) : 0), i ? p[1] + 16 : 28, h.dinh[i]); });
      h.chu.forEach(function (v, i) {
        var p = P[i], q = P[(i + 1) % 3], mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, nx = q[1] - p[1], ny = p[0] - q[0], L = Math.sqrt(nx * nx + ny * ny), k = nx * (mx - g[0]) + ny * (my - g[1]) > 0 ? 1 : -1;
        nx *= k / L; ny *= k / L; if (long(v)) s += sw(mx + nx * 12, my + ny * 18 + 7, v, nx > 0.3 ? 'start' : nx < -0.3 ? 'end' : MID);
      });
      return [y + 42, s];
    },
    'goc-giao': function (h) { return [190, cross(h, 200, 95, h.goc, 0, 80)]; },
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
    var x = { id: id, type: 'mcq', kind: /-tt9$/.test(id) ? 'find-error' : 'what-if', level: id.replace(/-tt\d+$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 2 }; }
  var GOAL = { vi: 'Con xem bạn làm đúng chưa, rồi nghĩ xem đổi một điều thì kết quả đổi thế nào.', en: 'Check if a friend’s work is right, then think about what happens when one thing changes.' };

  KL.vatly7TimLoi2Drills = [
    {
      id: "vatly7-tl-nam-cham-la-ban", title: {"vi":"Vật lý 7 · Tìm chỗ nhầm, thử đổi: nam châm và la bàn","en":"Physics 7 · Spot the slip, try a change: magnets and compasses"}, goal: GOAL,
      levels: [
        lv("p7-magnet-poles", "Hai cực của nam châm", "The two poles of a magnet"),
        lv("p7-magnet-field", "Từ trường và đường sức từ", "Magnetic fields and field lines"),
        lv("p7-em-design", "Làm nam châm điện mạnh hơn", "Making an electromagnet stronger"),
        lv("p7-em-poles", "Cực của nam châm điện", "The poles of an electromagnet"),
        lv("p7-et-ratio", "Số vòng dây và số ghim hút được", "Coil turns and clips held"),
        lv("p7-et-limits", "Khi nào tỉ lệ thuận dừng lại", "Where the proportion stops"),
        lv("p7-cw-compass", "Đọc la bàn cho đúng", "Reading a compass correctly"),
        lv("p7-cw-triangle", "Ba chặng đường và tam giác", "Three legs of a route and triangles")
      ],
      questions: [
        q("p7-magnet-poles-tt9", "p7-magnet", 1,
          {"vi":"Hùng đưa thanh nam châm lại gần 3 vật nhỏ rồi ghi dự đoán vật nào bị hút vào bảng. Con đồng ý với nhận xét nào?","en":"Hung brings a bar magnet near 3 small objects and records which ones are attracted in the table. Which comment do you agree with?"},
          {"vi":"Sai dòng 2, vì đồng không phải vật liệu từ nên không bị hút","en":"Wrong in row 2, because copper is not magnetic and is not attracted"},
          [{"vi":"Đúng hết, không dòng nào sai","en":"All correct, no row is wrong","loi":{"vi":"Kiểm tra lại từng kim loại trong bảng: có phải mọi kim loại đều bị nam châm hút hay chỉ một số vật liệu từ?","en":"Check each metal in the table: are all metals attracted by magnets, or only magnetic materials?"}},
            {"vi":"Sai dòng 1, vì nam châm chỉ hút nam châm khác, không hút đinh sắt","en":"Wrong in row 1, because magnets only attract other magnets, not iron nails","loi":{"vi":"Thử nhớ lại thí nghiệm đưa thanh nam châm lại gần đinh sắt hoặc mạt sắt: sắt có bị hút không?","en":"Recall bringing a bar magnet near iron nails or iron filings: is iron attracted?"}},
            {"vi":"Sai dòng 3, vì ghim thép không chứa sắt nên không bị nam châm hút","en":"Wrong in row 3, because steel clips contain no iron so they are not attracted","loi":{"vi":"Thép được chế tạo chủ yếu từ sắt pha thêm carbon; vậy ghim bằng thép có bị nam châm hút không?","en":"Steel is made mostly of iron with carbon; is a steel paperclip attracted by a magnet?"}}],
          {"vi":"Nam châm hút các vật liệu từ như sắt, thép, nickel, cobalt nhưng không hút đồng hay nhôm. Do đó dòng 2 ghi nhẫn đồng bị hút là sai.","en":"Magnets attract magnetic materials such as iron, steel, nickel and cobalt, but not copper or aluminium. So row 2 listing the copper ring as attracted is wrong."},
          {"loai":"bang","cot":[{"vi":"Vật thử","en":"Object"},{"vi":"Kết quả","en":"Result"}],"hang":[[{"vi":"Đinh sắt","en":"Iron nail"},{"vi":"Bị hút","en":"Attracted"}],[{"vi":"Nhẫn đồng","en":"Copper ring"},{"vi":"Bị hút","en":"Attracted"}],[{"vi":"Ghim thép","en":"Steel clip"},{"vi":"Bị hút","en":"Attracted"}]],"alt":{"vi":"Bảng 2 cột gồm 3 hàng: Đinh sắt — Bị hút; Nhẫn đồng — Bị hút; Ghim thép — Bị hút.","en":"A 2-column table with 3 rows: Iron nail ;  Attracted; Copper ring ;  Attracted; Steel clip ;  Attracted."}}),
        q("p7-magnet-poles-tt10", "p7-magnet", 3,
          {"vi":"Hai thanh nam châm đặt thẳng hàng trên mặt bàn nhẵn sao cho cực N của thanh 1 đối diện cực S của thanh 2 nên chúng hút nhau. Nếu giữ nguyên thanh 1 và quay ngược thanh 2 lại 180°, tương tác giữa hai thanh đổi thế nào?","en":"Two bar magnets lie in a line on a smooth table with magnet 1's N pole facing magnet 2's S pole, so they attract. Keeping magnet 1 fixed and turning magnet 2 by 180°, how does their interaction change?"},
          {"vi":"Đổi từ hút sang đẩy nhau vì hai cực N cùng tên đối diện","en":"Changes from attracting to repelling as two N poles face each other"},
          [{"vi":"Vẫn hút nhau như cũ vì hai thanh nam châm luôn hút nhau","en":"Still attract because two bar magnets always attract each other","loi":{"vi":"Sau khi quay ngược thanh 2, cực nào của thanh 2 đang đối diện với cực N của thanh 1? Hai cực cùng tên tương tác thế nào?","en":"After flipping magnet 2, which pole now faces magnet 1's N pole? How do like poles interact?"}},
            {"vi":"Không còn lực từ nào tác dụng giữa hai thanh nam châm nữa","en":"No magnetic force acts between the two bar magnets any more","loi":{"vi":"Quay ngược một thanh nam châm có làm mất từ tính của nó không, hay chỉ đổi vị trí hai cực N và S?","en":"Does turning a magnet around erase its magnetism, or only swap the positions of its N and S poles?"}},
            {"vi":"Hút nhau mạnh hơn vì hai cực giống nhau","en":"Attract more strongly because the poles match","loi":{"vi":"Nhớ lại quy tắc tương tác cực từ: hai cực khác tên thì hút hay đẩy, còn hai cực cùng tên thì hút hay đẩy?","en":"Recall the pole rule: do unlike poles attract or repel, and what do like poles do?"}}],
          {"vi":"Khi quay ngược thanh 2 đi 180°, cực N của thanh 2 đối diện với cực N của thanh 1. Hai cực từ cùng tên đẩy nhau nên tương tác đổi từ hút sang đẩy.","en":"Turning magnet 2 by 180° brings its N pole opposite magnet 1's N pole. Like poles repel, so the interaction changes from attraction to repulsion."}),
        q("p7-magnet-field-tt9", "p7-magnet", 0,
          {"vi":"Chi ghi 3 đặc điểm của đường sức từ bên ngoài một thanh nam châm thẳng như hình. Con kiểm tra lại, thấy thế nào?","en":"Chi writes 3 features of magnetic field lines outside a bar magnet as shown. Check it again. What do you find?"},
          {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong"},
          [{"vi":"Sai bước 1, vì bên ngoài thanh nam châm đường sức đi ra từ cực S","en":"Wrong at step 1, because outside a magnet field lines leave the S pole","loi":{"vi":"Kiểm tra lại quy ước chiều đường sức từ bên ngoài thanh nam châm: mũi tên đi ra từ cực Bắc (N) hay cực Nam (S)?","en":"Check the convention for field lines outside a bar magnet: do arrows leave the N pole or the S pole?"}},
            {"vi":"Sai bước 2, vì đường sức từ cắt nhau dày đặc ở chính giữa thanh","en":"Wrong at step 2, because field lines cross each other near the middle","loi":{"vi":"Quan sát hình ảnh từ phổ mạt sắt quanh thanh nam châm: các đường cong mạt sắt có cắt chéo nhau không?","en":"Picture the iron-filing pattern around a bar magnet: do the curved lines ever cross each other?"}},
            {"vi":"Sai bước 3, vì từ trường mạnh nhất ở chính giữa thanh, yếu ở hai cực","en":"Wrong at step 3, because the field is strongest in the middle and weak at poles","loi":{"vi":"Khi nhúng thanh nam châm vào hộp ghim sắt, ghim bám dày nhất ở giữa thanh hay ở hai đầu cực?","en":"When dipping a bar magnet into paperclips, do most clips cling to the middle or to the two ends?"}}],
          {"vi":"Cả ba nhận xét đều đúng: bên ngoài thanh nam châm, đường sức từ là các đường cong không cắt nhau, đi ra từ cực N, đi vào cực S và dày nhất ở gần hai cực nơi từ trường mạnh nhất.","en":"All three steps are right: outside a bar magnet, field lines are non-crossing curves leaving the N pole, entering the S pole, and packed closest near the poles where the field is strongest."},
          {"loai":"day","o":[{"vi":"Ngoài nam châm: đi ra cực N","en":"Outside magnet: leave the N pole"},{"vi":"Cong đều, không cắt nhau, vào S","en":"Smooth curves, never cross, enter S"},{"vi":"Dày nhất ở gần hai đầu cực","en":"Closest together near both poles"}],"alt":{"vi":"Ba ô nối tiếp: Ngoài nam châm: đi ra cực N; Cong đều, không cắt nhau, vào S; Dày nhất ở gần hai đầu cực.","en":"Three linked boxes: Outside magnet: leave the N pole; Smooth curves, never cross, enter S; Closest together near both poles."}}),
        q("p7-magnet-field-tt10", "p7-magnet", 2,
          {"vi":"Đặt một kim la bàn nhỏ gần sát cực Bắc (N) của thanh nam châm nằm trên bàn, đầu N của kim chỉ hướng ra xa cực N. Nếu nhấc la bàn sang đặt gần sát cực Nam (S) của thanh nam châm đó, đầu N của kim la bàn đổi hướng thế nào?","en":"A small compass near the N pole of a bar magnet has its N tip pointing away from the N pole. If moved near the magnet's S pole, how does the compass needle's N tip turn?"},
          {"vi":"Xoay lại hướng thẳng về phía cực Nam (S) của thanh nam châm","en":"Turns to point straight towards the magnet's S pole"},
          [{"vi":"Vẫn chỉ hướng ra xa cực Nam (S) giống như ở đầu cực Bắc","en":"Still points away from the S pole just as it did at the N pole","loi":{"vi":"Đầu N của kim la bàn và cực S của thanh nam châm là hai cực cùng tên hay khác tên? Chúng hút hay đẩy nhau?","en":"Are the compass's N tip and the magnet's S pole like or unlike poles? Do they attract or repel?"}},
            {"vi":"Chỉ đúng hướng Bắc địa lí và không bị thanh nam châm ảnh hưởng","en":"Points true geographic north, unaffected by the bar magnet","loi":{"vi":"Khi đặt ngay sát một thanh nam châm mạnh, từ trường nào chi phối kim la bàn mạnh hơn?","en":"Right next to a strong bar magnet, which magnetic field dominates the compass needle?"}},
            {"vi":"Đứng vuông góc với trục thanh nam châm ở ngay sát cực S","en":"Stands perpendicular to the magnet's axis right beside the S pole","loi":{"vi":"Kim la bàn luôn nằm dọc theo chiều đường sức từ; ở đầu cực S đường sức đi vào theo phương nào?","en":"A compass needle aligns along the field lines; which way do field lines enter the S pole?"}}],
          {"vi":"Đầu N của kim la bàn là cực Bắc nên bị cực Nam (S) của thanh nam châm hút, đồng thời chỉ đúng theo chiều đường sức từ đi vào cực S.","en":"The compass's N tip is a north pole, so it is attracted by the magnet's S pole and aligns with field lines entering the S pole."}),
        q("p7-em-design-tt9", "p7-electromagnet", 2,
          {"vi":"Thảo so sánh 3 loại lõi đặt vào cùng ống dây 30 vòng nối 1 pin 1,5 V rồi ghi kết quả vào bảng. Nhận xét nào đúng?","en":"Thao compares 3 core materials inside the same 30-turn coil with one 1.5 V cell and records the results in the table. Which comment is right?"},
          {"vi":"Sai dòng 3, vì thép cứng giữ từ tính nên không nhả ngay","en":"Wrong in row 3, because hard steel keeps magnetism"},
          [{"vi":"Đúng hết, không dòng nào sai","en":"All correct, no row is wrong","loi":{"vi":"Với mỗi loại lõi, con hỏi hai điều: có nhiễm từ mạnh không, và ngắt điện rồi thì từ tính còn không?","en":"For each core, ask two things: does it magnetise strongly, and does the magnetism stay after switch-off?"}},
            {"vi":"Sai dòng 1, vì lõi sắt non bị mất từ tính chậm hơn thép cứng","en":"Wrong in row 1, because soft iron loses magnetism slower than hard steel","loi":{"vi":"Vì sao cần cẩu nam châm điện lại chọn lõi sắt non chứ không chọn lõi thép cứng?","en":"Why do scrapyard electromagnet cranes use soft iron cores instead of hard steel?"}},
            {"vi":"Sai dòng 2, vì lõi gỗ khô giúp nam châm điện hút mạnh như lõi sắt","en":"Wrong in row 2, because a dry wood core makes the magnet as strong as iron","loi":{"vi":"Gỗ có phải là vật liệu từ bị nhiễm từ mạnh trong từ trường ống dây hay không?","en":"Is dry wood a magnetic material that magnetises strongly inside a coil?"}}],
          {"vi":"Sắt non tăng mạnh lực từ và mất từ tính ngay khi ngắt điện, gỗ không nhiễm từ nên hút rất yếu, còn thép cứng giữ từ tính lâu sau khi ngắt mạch nên dòng 3 ghi 'Ngắt rơi ngay' là sai.","en":"Soft iron boosts magnetism and loses it once switched off, wood does not magnetise, and hard steel stays magnetised after switch-off, so row 3 is wrong."},
          {"loai":"bang","cot":[{"vi":"Loại lõi","en":"Core"},{"vi":"Khi thử","en":"Result"}],"hang":[[{"vi":"Sắt non","en":"Soft iron"},{"vi":"Ngắt rơi ngay","en":"Drops on off"}],[{"vi":"Gỗ khô","en":"Dry wood"},{"vi":"Hút rất yếu","en":"Very weak"}],[{"vi":"Thép cứng","en":"Hard steel"},{"vi":"Ngắt rơi ngay","en":"Drops on off"}]],"alt":{"vi":"Bảng 2 cột gồm 3 hàng: Sắt non — Ngắt rơi ngay; Gỗ khô — Hút rất yếu; Thép cứng — Ngắt rơi ngay.","en":"A 2-column table with 3 rows: Soft iron ;  Drops on off; Dry wood ;  Very weak; Hard steel ;  Drops on off."}}),
        q("p7-em-design-tt10", "p7-electromagnet", 0,
          {"vi":"Một nam châm điện gồm ống dây 40 vòng quấn quanh lõi sắt non, nối 1 pin 1,5 V đang hút được 6 kẹp giấy (giả sử). Nếu rút lõi sắt non ra khỏi ống dây nhưng giữ nguyên pin và mạch kín, lực hút đổi thế nào?","en":"An electromagnet with a 40-turn coil, soft iron core and one 1.5 V cell lifts 6 paperclips (made-up data). If the soft iron core is pulled out while the circuit stays closed, how does the attraction change?"},
          {"vi":"Lực hút giảm mạnh, nhưng vẫn còn từ trường yếu","en":"Attraction drops sharply, though the coil keeps a weak magnetic field"},
          [{"vi":"Lực hút giữ nguyên 6 kẹp vì dòng điện qua 40 vòng dây không đổi","en":"Attraction stays at 6 clips because current in the 40 turns is unchanged","loi":{"vi":"Vai trò của lõi sắt non đặt trong ống dây là gì? Khi thiếu lõi sắt non, từ trường mạnh bằng hay yếu hơn nhiều?","en":"What is the role of the soft iron core inside a coil? Without it, is the field equally strong or much weaker?"}},
            {"vi":"Lực hút tăng lên vì bên trong ống dây không còn bị lõi sắt cản trở","en":"Attraction increases because the iron core no longer blocks the coil","loi":{"vi":"Lõi sắt non bị nhiễm từ trong lòng ống dây làm tăng thêm từ trường hay làm cản trở từ trường?","en":"Does a magnetised soft iron core strengthen the coil's magnetic field or block it?"}},
            {"vi":"Từ trường mất hẳn về 0 dù mạch vẫn có dòng điện","en":"The magnetic field drops to zero despite current flowing","loi":{"vi":"Bản thân ống dây có dòng điện chạy qua (không có lõi sắt) có tạo ra từ trường yếu không?","en":"Does a current-carrying coil with no iron core still produce a weak magnetic field?"}}],
          {"vi":"Lõi sắt non khi bị nhiễm từ làm tăng lực từ của nam châm điện lên nhiều lần. Khi rút lõi sắt ra, ống dây có dòng điện vẫn tạo từ trường nhưng yếu hơn hẳn nên hút ít kẹp hơn rất nhiều.","en":"A magnetised soft iron core multiplies the electromagnet's strength. Removing it leaves only the coil's much weaker magnetic field, so far fewer clips are lifted."}),
        q("p7-em-poles-tt9", "p7-electromagnet", 3,
          {"vi":"Đầu phải một nam châm điện (nối 1 pin 1,5 V) đang hút cực S của kim nam châm treo gần đó. Bình đảo ngược hai cực pin rồi suy luận như hình. Bài làm này đúng hay sai ở đâu?","en":"The right end of an electromagnet (one 1.5 V cell) attracts the S pole of a nearby hanging magnet. Binh reverses the cell's terminals and reasons as shown. Is this right, or where does it go wrong?"},
          {"vi":"Sai bước 3, vì đầu phải thành cực S nên đẩy cực S","en":"Wrong at step 3, because the right end becomes S and repels S"},
          [{"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Xác định cực từ của đầu phải trước và sau khi đảo pin, rồi kiểm tra tương tác với cực S của kim nam châm.","en":"Find the right end's pole before and after reversing the cell, then check how it interacts with the needle's S pole."}},
            {"vi":"Sai bước 1, vì đảo hai cực pin không làm đổi chiều dòng điện trong dây","en":"Wrong at step 1, because reversing the cell does not reverse the current","loi":{"vi":"Dòng điện đi từ cực dương sang cực âm của pin; khi xoay ngược viên pin thì chiều chạy qua ống dây có đảo lại không?","en":"Current flows from the positive to negative terminal; flipping the cell reverses or keeps the current direction?"}},
            {"vi":"Sai bước 2, vì cực từ nam châm điện chỉ phụ thuộc chiều quấn dây","en":"Wrong at step 2, because electromagnet poles depend only on winding direction","loi":{"vi":"Khi giữ nguyên ống dây nhưng đổi chiều dòng điện, hai cực N và S của nam châm điện có đổi chỗ cho nhau không?","en":"Keeping the coil fixed while reversing the current: do the electromagnet's N and S poles swap?"}}],
          {"vi":"Ban đầu đầu phải hút cực S nên đầu phải là cực N. Đảo hai cực pin làm dòng điện đổi chiều, đầu phải đổi thành cực S, cùng tên với cực S của kim nên phải đẩy nhau chứ không hút.","en":"Initially the right end attracts S, so it is an N pole. Reversing the cell reverses the current and turns the right end into an S pole, which repels the needle's S pole."},
          {"loai":"day","o":[{"vi":"Đảo pin: dòng điện đổi chiều","en":"Flip cell: current reverses"},{"vi":"Hai cực N và S đổi chỗ","en":"N and S poles swap"},{"vi":"Đầu phải vẫn hút cực S","en":"Right end still attracts S"}],"alt":{"vi":"Ba ô nối tiếp: Đảo pin: dòng điện đổi chiều; Hai cực N và S đổi chỗ; Đầu phải vẫn hút cực S.","en":"Three linked boxes: Flip cell: current reverses; N and S poles swap; Right end still attracts S."}}),
        q("p7-em-poles-tt10", "p7-electromagnet", 1,
          {"vi":"Đầu phải một nam châm điện (1 pin 1,5 V) đang là cực N và hút giữ 5 chiếc đinh ghim sắt. Nếu ngắt mạch, đảo ngược hai cực pin rồi đóng mạch lại, cực từ ở đầu phải và việc hút đinh ghim sắt đổi thế nào?","en":"The right end of an electromagnet (one 1.5 V cell) is an N pole holding 5 iron pins. If the circuit opens, the cell is reversed and closed again, how do the right end's pole and its pull on the iron pins change?"},
          {"vi":"Đầu phải đổi thành cực S, nhưng vẫn hút các đinh ghim sắt","en":"The right end becomes an S pole, yet still attracts the iron pins"},
          [{"vi":"Đầu phải đổi thành cực S nên đẩy văng các đinh ghim sắt ra xa","en":"The right end becomes an S pole and pushes the iron pins away","loi":{"vi":"Thử nhớ lại thanh nam châm thường: cực Nam (S) của nam châm hút đinh sắt hay đẩy đinh sắt?","en":"Recall a regular bar magnet: does the S pole attract iron pins or repel them?"}},
            {"vi":"Cả cực từ ở đầu phải lẫn lực hút đinh ghim đều không đổi","en":"Both the right end's pole and its pull on the pins stay unchanged","loi":{"vi":"Đảo ngược hai cực pin làm đổi chiều dòng điện; điều này có làm đổi tên cực N và S ở hai đầu ống dây không?","en":"Reversing the cell reverses the current; does that swap the N and S poles at the coil ends?"}},
            {"vi":"Đầu phải đổi thành cực S và lực hút đinh ghim tăng gấp đôi","en":"The right end becomes an S pole and the pull on the pins doubles","loi":{"vi":"Ta chỉ xoay ngược chiều cùng 1 viên pin 1,5 V chứ không lắp thêm pin; độ mạnh dòng điện có tăng không?","en":"Only the direction of the same 1.5 V cell changed, with no extra cell added; did the current strength increase?"}}],
          {"vi":"Đảo cực pin làm chiều dòng điện đảo ngược nên đầu phải đổi từ cực N sang cực S. Tuy nhiên, đinh ghim bằng sắt (vật liệu từ chưa hoá nam châm vĩnh cửu) bị cả cực N lẫn cực S hút như nhau.","en":"Reversing the cell reverses the current, turning the right end from N to S. However, iron pins are attracted equally by both N and S poles."}),
        q("p7-et-ratio-tt9", "p7-electromagnet-turns", 1,
          {"vi":"Trong khoảng tỉ lệ thuận với 1 pin 1,5 V và lõi sắt non (giả sử), 15 vòng dây hút được 3 ghim. Khoa tính số ghim hút được khi quấn 45 vòng như hình. Con đồng ý với nhận xét nào?","en":"In the proportional range with one 1.5 V cell and a soft iron core (made-up data), 15 turns lift 3 pins. Khoa calculates how many pins 45 turns lift as shown. Which comment do you agree with?"},
          {"vi":"Sai bước 2, vì gấp 3 lần nên là 3 · 3 = 9 ghim","en":"Wrong at step 2, because 3 times means 3 · 3 = 9 pins"},
          [{"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Tính số vòng dây cần để hút 1 ghim (15 : 3) rồi chia 45 vòng cho số đó để tự kiểm tra từng bước.","en":"Find how many turns lift 1 pin (15 ÷ 3), then divide 45 turns by that number to check each step."}},
            {"vi":"Sai bước 1, vì 45 vòng chỉ nhiều hơn 15 vòng đúng 2 lần","en":"Wrong at step 1, because 45 turns is only 2 times 15 turns","loi":{"vi":"Thử nhân ngược 15 · 2 và 15 · 3 xem phép nhân nào cho ra đúng 45 vòng.","en":"Multiply back 15 · 2 and 15 · 3 to see which gives 45 turns."}},
            {"vi":"Sai bước 3, vì 3 cộng 3 bằng 9 ghim chứ không phải 6 ghim","en":"Wrong at step 3, because 3 plus 3 equals 9 pins, not 6 pins","loi":{"vi":"Kiểm tra lại phép tính 3 + 3 có đúng bằng 6 không, rồi xem ở bước trước nên cộng hay nhân theo tỉ lệ thuận.","en":"Check whether 3 + 3 equals 6, then check if proportional scaling uses addition or multiplication."}}],
          {"vi":"45 vòng gấp 45 : 15 = 3 lần so với 15 vòng. Do tỉ lệ thuận, số ghim cũng tăng gấp 3 lần thành 3 · 3 = 9 ghim, không phải cộng thêm 3.","en":"45 turns is 45 ÷ 15 = 3 times 15 turns. By direct proportion, pins also triple to 3 · 3 = 9 pins, not 3 + 3."},
          {"loai":"day","o":[{"vi":"45 : 15 = 3 lần","en":"45 ÷ 15 = 3 times"},{"vi":"Ghim: 3 + 3 = 6 ghim","en":"Pins: 3 + 3 = 6 pins"},{"vi":"Kết luận hút được 6 ghim","en":"Conclude 6 pins are lifted"}],"alt":{"vi":"Ba ô nối tiếp: Tỉ số: 45 : 15 = 3 lần; Ghim: 3 + 3 = 6 ghim; Kết luận hút được 6 ghim.","en":"Three linked boxes: Ratio: 45 ÷ 15 = 3 times; Pins: 3 + 3 = 6 pins; Conclude 6 pins are lifted."}}),
        q("p7-et-ratio-tt10", "p7-electromagnet-turns", 3,
          {"vi":"Biểu đồ cột ghi số ghim hút được của một nam châm điện (1 pin 1,5 V, lõi sắt non) ở 10, 20 và 30 vòng dây (giả sử). Nếu quấn tăng từ 30 vòng lên 45 vòng và vẫn trong vùng tỉ lệ thuận, số ghim hút được và tỉ số ghim/vòng đổi thế nào?","en":"The bar chart shows pins lifted by an electromagnet (one 1.5 V cell, soft iron core) at 10, 20 and 30 turns (made-up data). Increasing from 30 to 45 turns within the proportional range, how do the pins lifted and pins-per-turn ratio change?"},
          {"vi":"Số ghim tăng lên 9 ghim, còn tỉ số vẫn là 0,2 ghim/vòng","en":"Pins lifted rise to 9, while the ratio stays at 0.2 pins/turn"},
          [{"vi":"Số ghim tăng lên 12 ghim, còn tỉ số tăng lên 0,4 ghim/vòng","en":"Pins rise to 12, while the ratio increases to 0.4 pins per turn","loi":{"vi":"Từ biểu đồ, cứ 10 vòng dây hút được 2 ghim (5 vòng hút 1 ghim). Thử chia 45 vòng cho 5 xem ra mấy ghim.","en":"From the chart, 10 turns lift 2 pins (5 turns per pin). Divide 45 turns by 5 to find the pin count."}},
            {"vi":"Số ghim tăng thêm 15 thành 21 ghim vì thêm 15 vòng dây","en":"Pins increase by 15 to 21 because 15 turns were added","loi":{"vi":"Nhìn biểu đồ xem cứ thêm 10 vòng dây thì số ghim tăng thêm 10 ghim hay tăng thêm 2 ghim.","en":"Look at the chart: does adding 10 turns add 10 pins or 2 pins?"}},
            {"vi":"Số ghim tăng lên 9 ghim, đồng thời tỉ số ghim/vòng tăng gấp rưỡi","en":"Pins rise to 9, and the pins-per-turn ratio also rises by half","loi":{"vi":"Trong quan hệ tỉ lệ thuận, hệ số tỉ lệ k = số ghim : số vòng có đổi không? Thử tính 9 : 45 so với 6 : 30.","en":"In direct proportion, does the constant k = pins ÷ turns change? Compare 9 ÷ 45 with 6 ÷ 30."}}],
          {"vi":"Từ biểu đồ, hệ số tỉ lệ là 2 : 10 = 0,2 ghim/vòng (hay 5 vòng hút 1 ghim) và không đổi trong vùng tỉ lệ thuận. Với 45 vòng, số ghim hút được là 45 · 0,2 = 9 ghim.","en":"From the chart, the constant ratio is 2 ÷ 10 = 0.2 pins/turn (5 turns per pin) and stays constant in the proportional range. At 45 turns, pins = 45 · 0.2 = 9."},
          {"loai":"cot","donVi":{"vi":"ghim","en":"pins"},"vach":2,"cot":[{"so":2,"nhan":{"vi":"10 vòng","en":"10 turns"}},{"so":4,"nhan":{"vi":"20 vòng","en":"20 turns"}},{"so":6,"nhan":{"vi":"30 vòng","en":"30 turns"}}],"alt":{"vi":"Biểu đồ cột số ghim hút được: 10 vòng hút 2 ghim, 20 vòng hút 4 ghim, 30 vòng hút 6 ghim.","en":"Bar chart of pins lifted: 10 turns lift 2 pins, 20 turns lift 4 pins, 30 turns lift 6 pins."}}),
        q("p7-et-limits-tt9", "p7-electromagnet-turns", 0,
          {"vi":"Trước giờ thực hành chế tạo nam châm điện trên lớp, nhóm Lan lập bảng 3 quy tắc an toàn như hình. Con kiểm tra lại, thấy thế nào?","en":"Before a class electromagnet lab, Lan's group lists 3 safety rules in the table. Check it again. What do you find?"},
          {"vi":"Đúng hết, không dòng nào sai","en":"All correct, no row is wrong"},
          [{"vi":"Sai dòng 1, vì 1–2 pin thì không tạo được từ trường","en":"Wrong in row 1, because 1–2 cells cannot make a magnetic field","loi":{"vi":"Có dòng điện chạy qua cuộn dây thì quanh cuộn dây có gì?","en":"When current flows through a coil, what appears around it?"}},
            {"vi":"Sai dòng 2, vì đóng mạch lâu thì pin và dây mới bền","en":"Wrong in row 2, because leaving it on makes the cell and wire last longer","loi":{"vi":"Khi đóng mạch nam châm điện quá lâu với dây ngắn, dây đồng và viên pin sẽ bị gì?","en":"If an electromagnet circuit stays closed too long on a short wire, what happens to the wire and cell?"}},
            {"vi":"Sai dòng 3, vì dây trần quấn sát nhau vẫn dẫn đủ mọi vòng","en":"Wrong in row 3, because bare wire wound tightly still sends current round every turn","loi":{"vi":"Nếu quấn dây đồng trần chạm sát nhau trên đinh sắt, dòng điện có đi đều qua từng vòng dây hay bị nối tắt?","en":"If bare copper wire loops touch on an iron nail, does current travel around every turn or short-circuit?"}}],
          {"vi":"Cả ba quy tắc đều đúng và an toàn: chỉ dùng nguồn pin nhỏ 1,5 V (tuyệt đối không dùng điện nhà), mở công tắc ngay sau khi đo để dây khỏi nóng, và dùng dây có vỏ/sơn cách điện.","en":"All three rules are right and safe: use only small 1.5 V cells (never mains), open the switch right after measuring so the wire does not overheat, and use insulated wire."},
          {"loai":"bang","cot":[{"vi":"Hạng mục","en":"Item"},{"vi":"Quy tắc","en":"Rule"}],"hang":[[{"vi":"Nguồn điện","en":"Power"},{"vi":"1–2 pin 1,5 V","en":"1–2 1.5V cells"}],[{"vi":"Công tắc","en":"Switch"},{"vi":"Mở sau khi đo","en":"Open after use"}],[{"vi":"Dây quấn","en":"Wire"},{"vi":"Bọc cách điện","en":"Insulated wire"}]],"alt":{"vi":"Bảng 2 cột gồm 3 hàng: Nguồn điện — 1–2 pin 1,5 V; Công tắc — Mở sau khi đo; Dây quấn — Bọc cách điện.","en":"A 2-column table with 3 rows: Power ;  1–2 1.5V cells; Switch ;  Open after use; Wire ;  Insulated wire."}}),
        q("p7-et-limits-tt10", "p7-electromagnet-turns", 2,
          {"vi":"Với cùng một đinh sắt nhỏ và 1 pin 1,5 V (giả sử), từ 20 đến 60 vòng cứ thêm 20 vòng thì hút thêm 4 ghim. Nếu lõi đinh đã gần bão hoà ở 180 vòng và ta quấn thêm 40 vòng nữa lên 220 vòng, số ghim hút được đổi thế nào?","en":"With the same small iron nail and one 1.5 V cell (made-up data), from 20 to 60 turns every 20 turns adds 4 pins. If the nail is nearly saturated at 180 turns and 40 more turns are added to 220, how does the pin count change?"},
          {"vi":"Tăng rất ít hoặc không tăng, dưới mức thêm 8 ghim","en":"Rises very little, well below adding 8 pins"},
          [{"vi":"Chắc chắn tăng thêm đúng 8 ghim vì tỉ lệ thuận đúng ở mọi số vòng","en":"Certainly adds exactly 8 pins because proportionality holds at all turns","loi":{"vi":"Một chiếc đinh sắt nhỏ và 1 viên pin 1,5 V có thể nhiễm từ mạnh mãi mãi không, hay sẽ gặp giới hạn bão hoà và điện trở dây tăng?","en":"Can a small iron nail and one 1.5 V cell keep magnetising forever, or do saturation and wire resistance limit it?"}},
            {"vi":"Giảm ngay về 0 ghim vì quấn quá 180 vòng thì mất hết từ trường","en":"Drops immediately to 0 pins because over 180 turns erases the field","loi":{"vi":"Lõi sắt đạt gần mức bão hoà nghĩa là lực hút không tăng nhanh được nữa, hay là nam châm bị tắt hẳn?","en":"Does near-saturation mean the pull stops rising fast, or that the magnet turns completely off?"}},
            {"vi":"Tăng vọt gấp đôi số ghim ở mốc 180 vòng vì dây quấn dày hơn","en":"Jumps to double the 180-turn pin count because the coil is thicker","loi":{"vi":"Khi dây dài thêm nhiều và lõi đã gần bão hoà, hiệu quả mỗi vòng dây mới tăng mạnh lên hay giảm dần?","en":"As wire gets much longer and the core nears saturation, does each extra turn help more or less?"}}],
          {"vi":"Quy luật tỉ lệ thuận chỉ đúng gần đúng trong khoảng số vòng nhỏ. Khi lõi đinh sắt nhỏ đã gần bão hoà từ (và dây dài làm tăng điện trở, giảm dòng điện), thêm 40 vòng chỉ hút thêm rất ít hoặc hầu như không đổi.","en":"Direct proportionality holds only at smaller turn counts. Once the small iron core nears magnetic saturation (and longer wire raises resistance, lowering current), 40 more turns add very few or almost no extra pins."}),
        q("p7-cw-compass-tt9", "p7-compass-walk", 2,
          {"vi":"Nhóm bạn thử chọn 3 vị trí trên sân trường để đặt la bàn tìm hướng Bắc và ghi đánh giá vào bảng. Nhận xét nào đúng?","en":"A group tests 3 spots in the schoolyard to place a compass for finding north and rates them in the table. Which comment is right?"},
          {"vi":"Sai dòng 1, vì hàng rào sắt làm lệch kim la bàn","en":"Wrong in row 1, because the iron fence deflects the needle"},
          [{"vi":"Đúng hết, không dòng nào sai","en":"All correct, no row is wrong","loi":{"vi":"Kiểm tra vật liệu xung quanh từng vị trí trong bảng xem nơi nào có sắt thép hoặc nam châm ở gần la bàn.","en":"Check the material at each spot in the table to see where iron, steel or magnets sit near the compass."}},
            {"vi":"Sai dòng 2, vì cỏ xanh hút kim nam châm làm la bàn không quay được","en":"Wrong in row 2, because green grass attracts the compass needle","loi":{"vi":"Cỏ và đất giữa sân trống có phải là vật liệu từ gây lệch kim la bàn hay không?","en":"Are grass and soil in an open field magnetic materials that deflect a compass needle?"}},
            {"vi":"Sai dòng 3, vì bàn gỗ khô chắn mất từ trường Trái Đất","en":"Wrong in row 3, because a dry wooden table blocks Earth's magnetic field","loi":{"vi":"Gỗ có phải là vật liệu từ không? Từ trường Trái Đất có đi xuyên qua mặt bàn gỗ được không?","en":"Is wood a magnetic material? Does Earth's magnetic field pass through a wooden table?"}}],
          {"vi":"Sắt là vật liệu từ nên đứng sát hàng rào sắt sẽ làm kim la bàn bị hút lệch, không chỉ đúng hướng Bắc. Giữa bãi cỏ trống và trên mặt bàn gỗ (xa đồ sắt) đều đọc hướng chuẩn.","en":"Iron is magnetic, so standing beside an iron fence deflects the compass needle away from true north. An open lawn and a wooden table away from iron both give accurate readings."},
          {"loai":"bang","cot":[{"vi":"Vị trí","en":"Location"},{"vi":"Đọc hướng","en":"Reading"}],"hang":[[{"vi":"Cạnh rào sắt","en":"Iron fence"},{"vi":"Chuẩn","en":"Accurate"}],[{"vi":"Giữa bãi cỏ","en":"Open lawn"},{"vi":"Chuẩn","en":"Accurate"}],[{"vi":"Trên bàn gỗ","en":"Wood table"},{"vi":"Chuẩn","en":"Accurate"}]],"alt":{"vi":"Bảng 2 cột gồm 3 hàng: Cạnh rào sắt — Chuẩn; Giữa bãi cỏ — Chuẩn; Trên bàn gỗ — Chuẩn.","en":"A 2-column table with 3 rows: Iron fence ;  Accurate; Open lawn ;  Accurate; Wood table ;  Accurate."}}),
        q("p7-cw-compass-tt10", "p7-compass-walk", 0,
          {"vi":"Đặt la bàn nằm ngang trên mặt bàn gỗ giữa sân cỏ, kim đã đứng yên chỉ đúng hướng Bắc. Nếu đặt một chiếc kéo bằng thép sát ngay cạnh vỏ la bàn, hướng kim la bàn và hướng Bắc thật của sân trường đổi thế nào?","en":"A compass sits flat on a wooden table on an open lawn, with its needle steady on north. If steel scissors are placed right beside the compass case, how do the needle's direction and true north change?"},
          {"vi":"Kim la bàn bị lệch hướng, còn hướng Bắc thật của sân không đổi","en":"The compass needle deflects, while true north of the yard stays unchanged"},
          [{"vi":"Kim la bàn đứng yên không đổi vì chiếc kéo không phải nam châm","en":"The needle stays still because the scissors are not a magnet","loi":{"vi":"Thép có phải là vật liệu từ không? Kim nam châm trong la bàn có hút về phía miếng thép đặt sát bên không?","en":"Is steel a magnetic material? Does the magnetised compass needle pull towards steel placed right next to it?"}},
            {"vi":"Cả kim la bàn lẫn hướng Bắc thật của sân trường đều quay lệch theo kéo","en":"Both the needle and true geographic north turn with the scissors","loi":{"vi":"Đặt chiếc kéo nhỏ cạnh la bàn làm nhiễu chiếc kim nhỏ hay làm đổi hướng địa lí của cả Trái Đất?","en":"Do small scissors next to a compass disturb the tiny needle, or shift Earth's geographic directions?"}},
            {"vi":"Kim la bàn quay tròn mãi không dừng vì bị kéo chặn từ trường","en":"The needle spins endlessly because the scissors block the field","loi":{"vi":"Khi bị hút về phía vật bằng thép đặt đứng yên cạnh bên, kim sẽ lệch sang một hướng sai rồi dừng hay quay mãi?","en":"When pulled by stationary steel beside it, does the needle settle at a wrong angle or spin forever?"}}],
          {"vi":"Thép là vật liệu từ nên đặt kéo thép sát la bàn sẽ hút làm kim bị lệch sang hướng sai (nhiễu từ). Trong khi đó hướng Bắc thật của sân trường hoàn toàn không đổi.","en":"Steel is magnetic, so steel scissors right beside a compass pull the needle off course (magnetic interference). True geographic north of the yard does not change."}),
        q("p7-cw-triangle-tt9", "p7-compass-walk", 3,
          {"vi":"Trên sơ đồ dã ngoại (giả sử), ba chặng giữa ba điểm A, B, C đo được AB = 220 m, BC = 350 m và CA = 480 m. Nam kiểm tra xem ba điểm có tạo thành tam giác không như hình. Bài làm này đúng hay sai ở đâu?","en":"On a field-trip map (made-up data), three segments between A, B and C measure AB = 220 m, BC = 350 m and CA = 480 m. Nam checks if they form a triangle as shown. Is this right, or where does it go wrong?"},
          {"vi":"Sai bước 2, vì 570 m lớn hơn 480 m nên tạo tam giác","en":"Wrong at step 2, because 570 m exceeds 480 m so it forms a triangle"},
          [{"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Tự cộng hai cạnh ngắn nhất rồi so sánh trực tiếp tổng đó với cạnh dài nhất để kiểm tra từng bước.","en":"Add the two shortest sides yourself and compare their sum directly with the longest side to check every step."}},
            {"vi":"Sai bước 1, vì 220 + 350 bằng 470 m chứ không phải 570 m","en":"Wrong at step 1, because 220 + 350 equals 470 m, not 570 m","loi":{"vi":"Thử trừ ngược 570 − 350 xem có ra đúng 220 hay không.","en":"Subtract 570 − 350 back to verify whether it equals 220."}},
            {"vi":"Sai bước 3, vì tổng hai cạnh ngắn phải bằng cạnh dài","en":"Wrong at step 3, because the two shorter sides must equal the longest","loi":{"vi":"Nếu AB + BC = CA thì ba điểm A, B, C tạo thành tam giác hay nằm thẳng hàng trên một đoạn thẳng?","en":"If AB + BC = CA, do A, B and C form a triangle or lie in a straight line?"}}],
          {"vi":"Tổng hai cạnh ngắn là 220 + 350 = 570 m, lớn hơn 480 m nên thoả mãn bất đẳng thức tam giác và lập được tam giác ABC. Bước 2 so sánh ngược.","en":"The two shorter sides sum to 220 + 350 = 570 m, which is greater than 480 m, so ABC forms a triangle. Step 2 reversed the comparison."},
          {"loai":"day","o":[{"vi":"220 + 350 = 570 m","en":"220 + 350 = 570 m"},{"vi":"570 m nhỏ hơn 480 m","en":"570 m is under 480 m"},{"vi":"Kết luận không tạo tam giác","en":"Conclude no triangle forms"}],"alt":{"vi":"Ba ô nối tiếp: 220 + 350 = 570 m; 570 m nhỏ hơn 480 m; Kết luận không tạo tam giác.","en":"Three linked boxes: 220 + 350 = 570 m; 570 m is under 480 m; Conclude no triangle forms."}}),
        q("p7-cw-triangle-tt10", "p7-compass-walk", 1,
          {"vi":"Ba điểm A, B, C có khoảng cách như hình (giả sử). Nếu C dời tới chỗ khác, vẫn cách B 400 m nhưng cách A đúng 700 m, thì ba điểm nằm thế nào?","en":"Points A, B and C are as far apart as shown (made-up data). If C moves so it is still 400 m from B but exactly 700 m from A, how do the three points lie?"},
          {"vi":"Thẳng hàng, B nằm giữa A và C","en":"In a straight line, with B between A and C"},
          [{"vi":"Vẫn tạo tam giác, chỉ dẹt hơn trước","en":"Still a triangle, only flatter","loi":{"vi":"So sánh AB + BC với AC mới. Để có tam giác, tổng ấy phải thế nào?","en":"Compare AB + BC with the new AC. What must that sum be for a triangle?"}},
            {"vi":"Thẳng hàng, A nằm giữa B và C","en":"In a straight line, with A between B and C","loi":{"vi":"Nếu A nằm giữa thì BC bằng tổng hai đoạn nào? Có ra 400 m không?","en":"If A is in the middle, BC is the sum of which two parts? Does it give 400 m?"}},
            {"vi":"Không thể có ba điểm như vậy","en":"Three such points cannot exist","loi":{"vi":"Thử vẽ đoạn AB dài 3 cm rồi vẽ tiếp BC dài 4 cm. AC dài nhất có thể là bao nhiêu?","en":"Draw AB 3 cm long, then BC 4 cm. What is the longest AC can be?"}}],
          {"vi":"Lúc này AB + BC = 300 + 400 = 700 m, đúng bằng AC. Tổng hai cạnh không còn lớn hơn cạnh thứ ba nên không còn tam giác: B nằm trên đoạn AC.","en":"Now AB + BC = 300 + 400 = 700 m, exactly AC. The sum of two sides is no longer greater than the third, so there is no triangle: B lies on segment AC."},
          {"loai":"tam-giac","dinh":["A","B","C"],"canh":[3,4,5],"chu":["300 m","400 m","500 m"],"alt":{"vi":"Tam giác ABC có ba cạnh AB = 300 m, BC = 400 m và CA = 500 m.","en":"Triangle ABC with sides AB = 300 m, BC = 400 m and CA = 500 m."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { vatly7: KL.vatly7TimLoi2Drills };
})(typeof window === 'undefined' ? globalThis : window);
