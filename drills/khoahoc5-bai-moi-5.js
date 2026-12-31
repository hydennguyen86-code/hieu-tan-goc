/* Bộ luyện Khoa học 5 cho các bài mới, phần 6: 4 kĩ năng, mỗi kĩ năng 4 câu (de1, de2 hiểu và dùng; tt1, tt2 đời thực, đổi một điều).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s5-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop45-bai-moi-4.test.js.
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

  KL.khoahoc5BaiMoi5Drills = [
    {
      id: "khoahoc5-bm-moi-truong", title: {"vi":"Khoa học 5 · Người và môi trường","en":"Science 5 · People and nature"}, goal: GOAL,
      levels: [
        lv("s5-en-impact", "Việc làm và hậu quả", "Actions and effects"),
        lv("s5-en-action", "Chọn việc ít gây hại", "Choose what harms least")
      ],
      questions: [
        q("s5-en-impact-de1", "s5-environment", 1,
          {"vi":"Giả sử một nhóm đếm số loài cá ở ba đoạn suối gần một xưởng có ống xả, như trong bảng. Số liệu gợi ý điều gì?","en":"Suppose a group counts the kinds of fish in three parts of a stream near a workshop with a waste pipe, as in the table. What do the numbers suggest?"},
          {"vi":"Nước thải có thể làm bớt loài cá","en":"Waste water may mean fewer kinds of fish"},
          [{"vi":"Suối càng xuôi xuống thì càng ít loài cá","en":"The further down, the fewer kinds of fish","loi":{"vi":"Con so đoạn cạnh ống xả với đoạn xuôi 2 km. Số loài giảm hay tăng?","en":"Compare the part by the pipe with the part 2 km down. Does the number fall or rise?"}},
            {"vi":"Chỉ đoạn cạnh ống xả bị ảnh hưởng","en":"Only the part by the pipe is affected","loi":{"vi":"Xuôi 2 km có bao nhiêu loài? Đã bằng đoạn phía trên xưởng chưa?","en":"How many kinds are there 2 km down? Is it back to the number above the workshop?"}},
            {"vi":"Nước thải giúp suối thêm loài cá","en":"Waste water brings more kinds of fish","loi":{"vi":"Con so đoạn phía trên xưởng với đoạn cạnh ống xả.","en":"Compare the part above the workshop with the part by the pipe."}}],
          {"vi":"Trên xưởng có 12 loài, cạnh ống xả còn 3, xuôi 2 km mới có 5. Nước thải có thể là nguyên nhân, nhưng muốn chắc phải đo thêm chất lượng nước.","en":"There are 12 kinds above the workshop, 3 by the pipe and only 5 at 2 km down. The waste water may be the cause, but to be sure we must test the water too."},
          {"loai":"bang","cot":[{"vi":"Đoạn suối","en":"Part of stream"},{"vi":"Số loài cá","en":"Kinds of fish"}],"hang":[[{"vi":"Phía trên xưởng","en":"Above workshop"},"12"],[{"vi":"Cạnh ống xả","en":"By waste pipe"},"3"],[{"vi":"Xuôi 2 km","en":"2 km down"},"5"]],"alt":{"vi":"Bảng số loài cá giả sử ở ba đoạn suối: Phía trên xưởng 12, Cạnh ống xả 3, Xuôi 2 km 5.","en":"Table of made-up counts of kinds of fish: Above workshop 12, By waste pipe 3, 2 km down 5."}}),
        q("s5-en-impact-de2", "s5-environment", 3,
          {"vi":"Sơ đồ cho thấy rác nhựa đi từ bờ sông tới hạ lưu. Ô có dấu hỏi là gì?","en":"The diagram shows how plastic gets from the river bank to places downstream. What goes in the box with the question mark?"},
          {"vi":"Mưa và dòng nước cuốn túi đi","en":"Rain and the river carry the bags"},
          [{"vi":"Túi nhựa tan hết trong nước","en":"The bags dissolve in the water","loi":{"vi":"Nếu túi tan hết thì ở ô cuối còn gì để dồn đống?","en":"If they dissolved, what would be left to pile up in the last box?"}},
            {"vi":"Đất ở bờ sông vùi lấp hết túi","en":"Soil on the bank buries all the bags","loi":{"vi":"Nếu túi nằm yên dưới đất thì có tới được hạ lưu không?","en":"If the bags stayed under the soil, could they get downstream?"}},
            {"vi":"Gió thổi túi ngược lên đầu nguồn","en":"Wind blows the bags upstream","loi":{"vi":"Con xem ô cuối: rác tới đầu nguồn hay hạ lưu?","en":"Look at the last box: does the rubbish end up upstream or downstream?"}}],
          {"vi":"Mưa và dòng nước cuốn túi nhựa trôi theo sông. Vứt ở một chỗ mà nơi xa cũng chịu ảnh hưởng.","en":"Rain and the river carry the bags along. Litter left in one place can harm places far away."},
          {"loai":"day","o":[{"vi":"Vứt túi nhựa ở bờ sông","en":"Plastic bags left on the bank"},{"vi":"?","en":"?"},{"vi":"Rác dồn đống ở hạ lưu","en":"Rubbish piles up downstream"}],"alt":{"vi":"Sơ đồ ba ô nối mũi tên: Vứt túi nhựa ở bờ sông, tiếp theo ô dấu hỏi, tiếp theo Rác dồn đống ở hạ lưu.","en":"Three-box chain: Plastic bags left on the bank, then a question mark, then Rubbish piles up downstream."}}),
        q("s5-en-impact-tt1", "s5-environment", 0,
          {"vi":"Ruộng rau ven hồ vừa bón quá nhiều phân thì có mưa to. Vài tuần sau, hồ dễ thay đổi thế nào?","en":"A field beside a lake gets far too much fertiliser, then heavy rain falls. How is the lake likely to change over the next weeks?"},
          {"vi":"Tảo mọc dày, nước xanh đục","en":"Algae grow thick and the water turns green"},
          [{"vi":"Cá lớn nhanh vì có thêm phân để ăn","en":"Fish grow fast as they eat the fertiliser","loi":{"vi":"Phân bón nuôi cây cối. Ở dưới hồ, thứ gì giống cây sẽ mọc nhanh?","en":"Fertiliser feeds plants. What plant-like things in the lake would grow fast?"}},
            {"vi":"Không đổi, vì hồ rộng nên loãng hết","en":"Nothing, as a big lake thins it out","loi":{"vi":"Phân có trôi xuống hồ không? Chỉ một ít cũng nuôi được thứ gì trong nước?","en":"Does fertiliser reach the lake? What could even a little of it feed?"}},
            {"vi":"Nước trong hơn vì phân tốt cho cây","en":"The water clears, as fertiliser is good","loi":{"vi":"Tốt cho rau trên ruộng thì có tốt khi quá nhiều dưới hồ không?","en":"It is good for crops. Is too much of it good in a lake?"}}],
          {"vi":"Mưa cuốn phân thừa xuống hồ và nuôi tảo mọc dày. Khi nhiều tảo chết và thối, nước thiếu ô-xi, cá có thể chết.","en":"Rain washes extra fertiliser into the lake, where it feeds algae. When lots of algae die and rot, the water runs short of oxygen and fish may die."}),
        q("s5-en-impact-tt2", "s5-environment", 2,
          {"vi":"Một khu phố lát xi măng kín các bãi cỏ. Nếu trời mưa to như mọi năm thì điều gì dễ xảy ra hơn trước?","en":"A neighbourhood covers all its grass with concrete. If heavy rain falls as in other years, what is more likely than before?"},
          {"vi":"Đường ngập, vì nước khó ngấm","en":"Streets flood, as water cannot soak in"},
          [{"vi":"Mưa ít đi, vì không còn bãi cỏ","en":"Less rain, as the grass is gone","loi":{"vi":"Đề cho biết mưa vẫn to như mọi năm. Nước rơi xuống rồi đi đâu?","en":"The question says the rain is the same. Where does the water go when it lands?"}},
            {"vi":"Nước ngầm nhiều lên, vì nền cứng hơn","en":"More water underground, as the ground is hard","loi":{"vi":"Nước xuống lòng đất bằng cách nào? Xi măng có cho nước ngấm qua dễ không?","en":"How does water get underground? Can it soak through concrete easily?"}},
            {"vi":"Đường khô nhanh, vì nền phẳng","en":"Streets dry fast, as the ground is flat","loi":{"vi":"Mưa to mà nước không ngấm được thì dồn về đâu?","en":"In heavy rain, where does water go if it cannot soak in?"}}],
          {"vi":"Đất có cỏ cho nước mưa ngấm xuống. Lát kín xi măng thì nước chảy tràn và dồn về chỗ thấp, dễ gây ngập.","en":"Grassy soil lets rain soak in. Over concrete, water runs off and gathers in low places, so floods are more likely."}),
        q("s5-en-action-de1", "s5-environment", 2,
          {"vi":"Giả sử biểu đồ ghi số túi ni-lông ba nhà dùng trong một tuần. Nhà mang túi vải dùng ít hơn nhà lấy túi mới mấy túi?","en":"Suppose the chart shows the plastic bags three families use in a week. How many fewer does the cloth bag family use than the new bag family?"},
          {"vi":"10 túi","en":"10 bags"},
          [{"vi":"5 túi","en":"5 bags","loi":{"vi":"Đây là số hình nhiều hơn. Mỗi hình là mấy túi?","en":"This is how many more pictures. How many bags is each one?"}},
            {"vi":"7 túi","en":"7 bags","loi":{"vi":"Con dò lại tên hai nhà mà đề hỏi.","en":"Check the names of the two families in the question."}},
            {"vi":"14 túi","en":"14 bags","loi":{"vi":"Đề hỏi ít hơn mấy túi, không hỏi cả hai nhà dùng bao nhiêu.","en":"The question asks how many fewer, not how many both use."}}],
          {"vi":"Mỗi hình là 2 túi. Nhà lấy túi mới dùng 6 × 2 = 12 túi, nhà mang túi vải dùng 1 × 2 = 2 túi. Ít hơn 12 − 2 = 10 túi.","en":"Each picture is 2 bags. New bags: 6 × 2 = 12. Cloth bag: 1 × 2 = 2. That is 12 − 2 = 10 fewer."},
          {"loai":"tranh","moiHinh":2,"vat":{"vi":"túi","en":"bags"},"hang":[{"soHinh":1,"nhan":{"vi":"Mang túi vải","en":"Cloth bag"}},{"soHinh":2.5,"nhan":{"vi":"Dùng lại túi","en":"Reuse bags"}},{"soHinh":6,"nhan":{"vi":"Lấy túi mới","en":"New bags"}}],"alt":{"vi":"Biểu đồ tranh, mỗi hình ứng với 2 túi: Mang túi vải 1 hình, Dùng lại túi 2,5 hình, Lấy túi mới 6 hình.","en":"Pictograph, each picture is 2 bags: Cloth bag 1 picture, Reuse bags 2.5 pictures, New bags 6 pictures."}}),
        q("s5-en-action-de2", "s5-environment", 0,
          {"vi":"Bảng ghi ba cách làm với sách giáo khoa cũ còn sạch đẹp. Cách nào giúp bớt phải làm thêm đồ mới nhiều nhất?","en":"The table shows three things to do with old schoolbooks that are still clean. Which one saves making the most new things?"},
          {"vi":"Cách 1","en":"Way 1"},
          [{"vi":"Cách 2","en":"Way 2","loi":{"vi":"Tái chế tốt hơn vứt đi, nhưng nhà máy vẫn phải làm gì để có giấy mới?","en":"Recycling beats throwing away, but what must a factory still do to make new paper?"}},
            {"vi":"Cách 3","en":"Way 3","loi":{"vi":"Sách nằm trong tủ thì các em lớp dưới lấy sách ở đâu để học?","en":"If the books sit in a cupboard, where do younger pupils get theirs?"}},
            {"vi":"Cả ba như nhau","en":"All three are the same","loi":{"vi":"Con nghĩ xem năm sau có phải in thêm sách mới không, trong từng cách.","en":"For each way, think: must new books be printed next year?"}}],
          {"vi":"Sách được dùng tiếp ngay thì đỡ phải in cuốn mới. Tái chế vẫn tốn điện và nước để làm giấy, nên để dành cho sách đã hỏng.","en":"If a book is used again right away, no new one needs printing. Recycling still uses power and water, so keep it for books that are worn out."},
          {"loai":"bang","cot":[{"vi":"Cách","en":"Way"},{"vi":"Việc làm","en":"What to do"}],"hang":[[{"vi":"Cách 1","en":"Way 1"},{"vi":"Tặng lớp dưới","en":"Give to juniors"}],[{"vi":"Cách 2","en":"Way 2"},{"vi":"Đem tái chế","en":"Recycle"}],[{"vi":"Cách 3","en":"Way 3"},{"vi":"Cất trong tủ","en":"Keep in cupboard"}]],"alt":{"vi":"Bảng ba cách làm với sách cũ: Cách 1 Tặng lớp dưới, Cách 2 Đem tái chế, Cách 3 Cất trong tủ.","en":"Table of three ways: Way 1 Give to juniors, Way 2 Recycle, Way 3 Keep in cupboard."}}),
        q("s5-en-action-tt1", "s5-environment", 3,
          {"vi":"Đi dạo công viên, con thấy mấy mảnh thuỷ tinh vỡ cạnh bãi cỏ. Con nên làm gì?","en":"On a walk in the park, you see broken glass beside the grass. What should you do?"},
          {"vi":"Đứng xa ra và gọi người lớn","en":"Stay back and call an adult"},
          [{"vi":"Nhặt thật khẽ rồi bỏ vào thùng rác","en":"Pick it up gently and put it in a bin","loi":{"vi":"Muốn dọn sạch là tốt. Nhưng mảnh vỡ làm gì được tay con?","en":"Wanting to clean up is good. But what could the glass do to your hand?"}},
            {"vi":"Lấy lá khô phủ kín lên","en":"Cover it with dry leaves","loi":{"vi":"Che đi rồi thì người đi sau có biết mà tránh không?","en":"Once it is hidden, will the next person know to keep away?"}},
            {"vi":"Lấy chân gạt vào trong bãi cỏ","en":"Push it into the grass with your foot","loi":{"vi":"Mảnh vỡ nằm trong cỏ thì ai hay ngồi, hay chạy ở đó?","en":"If it is in the grass, who might sit or run there?"}}],
          {"vi":"Mảnh vỡ rất sắc nên con không chạm vào. Người lớn sẽ đeo găng dày, gom lại và gói kín để không ai bị đứt tay.","en":"Broken glass is very sharp, so do not touch it. An adult can wear thick gloves, collect it and wrap it up so nobody gets cut."}),
        q("s5-en-action-tt2", "s5-environment", 1,
          {"vi":"Hoa muốn sống xanh nên định mua một bình nước mới, dù bình cũ còn dùng tốt. Cách nào ít gây rác nhất?","en":"Hoa wants to live green and plans to buy a new water bottle, though the old one still works. Which way makes the least waste?"},
          {"vi":"Dùng bình cũ tới khi hỏng","en":"Use the old one until it breaks"},
          [{"vi":"Mua bình mới có in hình chiếc lá","en":"Buy a new one with a leaf on it","loi":{"vi":"Hình chiếc lá có làm cho bình bớt tốn vật liệu không?","en":"Does a picture of a leaf mean less material was used?"}},
            {"vi":"Mua ba bình để thay nhau dùng","en":"Buy three and take turns with them","loi":{"vi":"Hoa cần mấy bình để uống nước? Làm thêm bình thì tốn gì?","en":"How many bottles does Hoa need? What does it take to make more?"}},
            {"vi":"Bỏ bình cũ, chuyển sang li giấy","en":"Drop the old one and use paper cups","loi":{"vi":"Mỗi li giấy dùng được mấy lần? Một tuần có bao nhiêu li bị bỏ?","en":"How many times is a paper cup used? How many are thrown away in a week?"}}],
          {"vi":"Làm bình mới nào cũng tốn vật liệu và năng lượng. Dùng tiếp thứ đang có là cách ít rác nhất.","en":"Making any new bottle takes materials and energy. Using what you already have makes the least waste."})
      ]
    },
    {
      id: "khoahoc5-bm-chat-dot", title: {"vi":"Khoa học 5 · Chất đốt","en":"Science 5 · Fuels"}, goal: GOAL,
      levels: [
        lv("s5-fu-types", "Các loại chất đốt", "Kinds of fuel"),
        lv("s5-fu-save", "Đun nấu đỡ tốn chất đốt", "Cook with less fuel")
      ],
      questions: [
        q("s5-fu-types-de1", "s5-fuels", 1,
          {"vi":"Bảng ghi thể và nguồn của ba chất đốt A, B, C. Theo thứ tự ấy, chúng có thể là gì?","en":"The table shows the state and source of three fuels A, B and C. In that order, what could they be?"},
          {"vi":"Dầu hoả, khí sinh học, củi","en":"Paraffin, biogas, firewood"},
          [{"vi":"Than đá, khí sinh học, củi","en":"Coal, biogas, firewood","loi":{"vi":"Con xem hàng A: chất ấy rót được. Than đá có rót được không?","en":"Look at row A: that fuel can be poured. Can coal be poured?"}},
            {"vi":"Dầu hoả, khí sinh học, than đá","en":"Paraffin, biogas, coal","loi":{"vi":"Con xem hàng C: than đá lấy từ đâu?","en":"Look at row C: where does coal come from?"}},
            {"vi":"Khí sinh học, dầu hoả, củi","en":"Biogas, paraffin, firewood","loi":{"vi":"Con đối chiếu thể của A và B với từng hàng trong bảng.","en":"Check the states of A and B against the rows of the table."}}],
          {"vi":"A lỏng, từ lòng đất: dầu hoả. B là khí, từ chất thải ủ kín: khí sinh học. C rắn, từ cây: củi.","en":"A is a liquid from underground: paraffin. B is a gas from waste in a sealed tank: biogas. C is a solid from trees: firewood."},
          {"loai":"bang","cot":[{"vi":"Chất","en":"Fuel"},{"vi":"Thể","en":"State"},{"vi":"Nguồn","en":"Source"}],"hang":[["A",{"vi":"Lỏng","en":"Liquid"},{"vi":"Lòng đất","en":"Underground"}],["B",{"vi":"Khí","en":"Gas"},{"vi":"Ủ chất thải","en":"Rotting waste"}],["C",{"vi":"Rắn","en":"Solid"},{"vi":"Cây","en":"Trees"}]],"alt":{"vi":"Bảng ba chất đốt: A thể lỏng, từ lòng đất; B thể khí, từ ủ chất thải; C thể rắn, từ cây.","en":"Table of three fuels: A is a liquid from underground; B is a gas from rotting waste; C is a solid from trees."}}),
        q("s5-fu-types-de2", "s5-fuels", 3,
          {"vi":"Hùng tìm hiểu về than củi như trong sơ đồ. Bài làm của Hùng đúng chưa? Nếu chưa thì sai từ bước nào?","en":"Hung finds out about charcoal, as shown. Is Hung’s work right? If not, which step goes wrong first?"},
          {"vi":"Sai từ bước 3","en":"It goes wrong at step 3"},
          [{"vi":"Đúng cả ba bước","en":"All three steps are right","loi":{"vi":"Than củi và than đá có cùng nguồn không? Con đọc lại từng bước.","en":"Do charcoal and coal come from the same place? Read each step again."}},
            {"vi":"Sai từ bước 1","en":"It goes wrong at step 1","loi":{"vi":"Tên gọi có chữ “củi”. Than này làm từ thứ gì?","en":"People make this fuel by heating something. What do they heat?"}},
            {"vi":"Sai từ bước 2","en":"It goes wrong at step 2","loi":{"vi":"Gỗ lấy từ đâu? Bước này có gì chưa đúng không?","en":"Where does wood come from? Is anything wrong in this step?"}}],
          {"vi":"Than củi làm từ gỗ, gỗ lấy từ cây, nên than củi có nguồn từ cây. Thứ đào từ mỏ là than đá. Hai loại chỉ giống nhau ở màu đen.","en":"Charcoal is made from wood, and wood comes from trees, so charcoal comes from trees. Coal is the one dug from mines. They look alike because both are black."},
          {"loai":"day","o":[{"vi":"Than củi làm từ gỗ","en":"Charcoal is made from wood"},{"vi":"Gỗ lấy từ cây","en":"Wood comes from trees"},{"vi":"Vậy than củi đào từ mỏ","en":"So charcoal is dug from mines"}],"alt":{"vi":"Sơ đồ ba bước làm của Hùng: Than củi làm từ gỗ; tiếp theo Gỗ lấy từ cây; tiếp theo Vậy than củi đào từ mỏ.","en":"Three-step chain of Hung’s work: Charcoal is made from wood; then Wood comes from trees; then So charcoal is dug from mines."}}),
        q("s5-fu-types-tt1", "s5-fuels", 0,
          {"vi":"Xe máy chạy vài ngày thì phải đổ thêm xăng. Phần lớn xăng trong bình đã đi đâu?","en":"A motorbike needs more petrol after a few days of riding. Where did most of the petrol go?"},
          {"vi":"Cháy trong máy để xe chạy","en":"It burned in the engine to move the bike"},
          [{"vi":"Bay hết qua nắp bình xăng","en":"It escaped through the fuel cap","loi":{"vi":"Nắp bình đậy kín. Nếu xe đỗ yên cả tuần thì xăng có vơi nhanh thế không?","en":"The cap is tight. If the bike stood still all week, would the petrol drop so fast?"}},
            {"vi":"Biến thành nước để làm mát máy","en":"It turned into water to cool the engine","loi":{"vi":"Xăng là chất đốt. Chất đốt dùng để làm gì?","en":"Petrol is a fuel. What are fuels for?"}},
            {"vi":"Vẫn ở trong máy nhưng loãng đi","en":"It is still in the engine, but thinner","loi":{"vi":"Nếu xăng còn trong máy thì vì sao phải đổ thêm?","en":"If it were still there, why would the bike need more?"}}],
          {"vi":"Xăng cháy trong máy, toả nhiệt và làm máy quay. Cháy xong, xăng thành khí thải bay ra ngoài nên phải đổ thêm.","en":"Petrol burns in the engine and gives out heat, which makes the engine turn. It leaves as exhaust gases, so more petrol is needed."}),
        q("s5-fu-types-tt2", "s5-fuels", 2,
          {"vi":"Bếp than đặt ngoài sân có một cửa gió nhỏ ở đáy. Nếu người lớn khép bớt cửa gió thì than cháy thế nào?","en":"A coal stove in the yard has a small air door at the bottom. If an adult closes it part way, how does the coal burn?"},
          {"vi":"Yếu đi, vì ít không khí vào","en":"More weakly, as less air gets in"},
          [{"vi":"Mạnh hơn, vì giữ được nhiệt","en":"More strongly, as heat stays in","loi":{"vi":"Than muốn cháy cần nhiệt và cần thêm khí gì?","en":"To burn, coal needs heat. What gas does it need too?"}},
            {"vi":"Như cũ, vì số than không đổi","en":"The same, as the coal is the same","loi":{"vi":"Số than không đổi, nhưng thứ gì đi vào qua cửa gió đã ít đi?","en":"The coal is the same, but what comes in through the air door?"}},
            {"vi":"Tắt ngay, vì hết chất đốt","en":"It goes out at once, with no fuel left","loi":{"vi":"Than trong bếp vẫn còn. Và cửa gió đã đóng kín hẳn chưa?","en":"There is still coal in the stove. And is the air door fully shut?"}}],
          {"vi":"Than cần khí ô-xi trong không khí để cháy. Khép bớt cửa gió thì ít ô-xi vào, than cháy yếu và lâu hết hơn. Khói bếp than độc nên bếp phải đặt ngoài trời.","en":"Coal needs oxygen from the air to burn. With the door part closed, less gets in, so it burns weakly and lasts longer. Its fumes are poisonous, so the stove must stay outdoors."}),
        q("s5-fu-save-de1", "s5-fuels", 2,
          {"vi":"Bảng ghi lượng ga giả sử khi đun sôi cùng một nồi nước. Muốn biết riêng việc đậy nắp giúp bớt bao nhiêu ga thì so hai cách nào?","en":"The table shows made-up amounts of gas used to boil the same pot of water. To see how much gas the lid alone saves, which two ways should you compare?"},
          {"vi":"Cách 1 và Cách 3","en":"Way 1 and Way 3"},
          [{"vi":"Cách 1 và Cách 2","en":"Way 1 and Way 2","loi":{"vi":"Hai cách này đều đậy nắp. Khác nhau ở điều gì?","en":"Both of these have the lid on. What is different?"}},
            {"vi":"Cách 2 và Cách 3","en":"Way 2 and Way 3","loi":{"vi":"Hai cách này khác nhau mấy điều? Biết do nắp hay do lửa?","en":"How many things differ here? Is it the lid or the flame?"}},
            {"vi":"Cặp nào cũng được","en":"Any pair will do","loi":{"vi":"Nếu cả lửa lẫn nắp đều khác thì con biết nhờ cái nào không?","en":"If both flame and lid differ, can you tell which one helped?"}}],
          {"vi":"Cách 1 và Cách 3 cùng để lửa vừa, chỉ khác cái nắp. Vậy bớt được 8 − 4 = 4 vạch là nhờ đậy nắp.","en":"Ways 1 and 3 both use a medium flame. Only the lid differs, so the 8 − 4 = 4 units saved are thanks to the lid."},
          {"loai":"bang","cot":[{"vi":"Cách","en":"Way"},{"vi":"Lửa","en":"Flame"},{"vi":"Nắp","en":"Lid"},{"vi":"Ga (vạch)","en":"Gas (units)"}],"hang":[["1",{"vi":"Vừa","en":"Medium"},{"vi":"Đậy","en":"On"},"4"],["2",{"vi":"To","en":"High"},{"vi":"Đậy","en":"On"},"7"],["3",{"vi":"Vừa","en":"Medium"},{"vi":"Mở","en":"Off"},"8"]],"alt":{"vi":"Bảng lượng ga giả sử: Cách 1 lửa vừa, đậy nắp, 4 vạch; Cách 2 lửa to, đậy nắp, 7 vạch; Cách 3 lửa vừa, mở nắp, 8 vạch.","en":"Table of made-up gas amounts: Way 1 medium flame, lid on, 4 units; Way 2 high flame, lid on, 7 units; Way 3 medium flame, lid off, 8 units."}}),
        q("s5-fu-save-de2", "s5-fuels", 0,
          {"vi":"Biểu đồ ghi số phút hấp chín từng món. Giả sử hấp chung trong nồi ba tầng thì mỗi món vẫn cần chừng ấy phút. So với hấp lần lượt, bếp bớt cháy mấy phút?","en":"The chart shows the minutes each food takes to steam. Suppose each still takes the same time in a three-level steamer. Compared with steaming one by one, how many fewer minutes does the stove burn?"},
          {"vi":"25 phút","en":"25 minutes"},
          [{"vi":"20 phút","en":"20 minutes","loi":{"vi":"Đây là thời gian bếp cháy khi hấp chung. Đề hỏi bớt được mấy phút.","en":"This is how long it burns for all three together. The question asks how many fewer."}},
            {"vi":"45 phút","en":"45 minutes","loi":{"vi":"Đây là thời gian khi hấp lần lượt. Hấp chung thì bếp có phải cháy không?","en":"This is the time one by one. Does the stove still burn when they steam together?"}},
            {"vi":"5 phút","en":"5 minutes","loi":{"vi":"Con lấy hai cột trừ nhau. Hấp lần lượt thì bếp cháy tất cả mấy phút?","en":"This is one bar minus another. One by one, how long does the stove burn in all?"}}],
          {"vi":"Hấp lần lượt: 20 + 10 + 15 = 45 phút. Hấp chung thì chờ món lâu nhất: 20 phút. Bớt được 45 − 20 = 25 phút.","en":"One by one: 20 + 10 + 15 = 45 minutes. Together, wait for the slowest: 20 minutes. That saves 45 − 20 = 25 minutes."},
          {"loai":"cot","donVi":{"vi":"phút","en":"minutes"},"vach":5,"cot":[{"so":20,"nhan":{"vi":"Cá","en":"Fish"}},{"so":10,"nhan":{"vi":"Rau","en":"Greens"}},{"so":15,"nhan":{"vi":"Khoai","en":"Potato"}}],"alt":{"vi":"Biểu đồ cột số phút hấp: Cá 20 phút, Rau 10 phút, Khoai 15 phút.","en":"Bar chart of steaming time: Fish 20 minutes, Greens 10 minutes, Potato 15 minutes."}}),
        q("s5-fu-save-tt1", "s5-fuels", 3,
          {"vi":"Người lớn chỉ pha hai tách trà. Vì sao đun vừa đủ hai tách nước lại đỡ tốn chất đốt hơn đun cả ấm đầy?","en":"An adult is making just two cups of tea. Why does heating two cups of water use less fuel than heating a full kettle?"},
          {"vi":"Ít nước thì cần ít nhiệt hơn để sôi","en":"Less water needs less heat to boil"},
          [{"vi":"Ít nước thì sôi khi chưa nóng tới 100 °C","en":"Less water boils before it reaches 100 °C","loi":{"vi":"Nồi to hay nồi nhỏ, nước sôi ở cùng một độ nóng. Vậy khác nhau ở đâu?","en":"In a big or small pot, water boils at the same heat level. So what is different?"}},
            {"vi":"Ít nước thì ngọn lửa nóng hơn","en":"Less water makes the flame hotter","loi":{"vi":"Ngọn lửa có biết trong ấm nhiều hay ít nước không? Con nghĩ tới phần nước phải làm nóng.","en":"Does the flame change with the water? Think about how much water must get hot."}},
            {"vi":"Ấm đầy thì nước không sôi được","en":"A full kettle cannot boil","loi":{"vi":"Ấm đầy vẫn sôi. Nhưng phải chờ lâu hơn hay mau hơn?","en":"A full kettle does boil. But do you wait longer or less?"}}],
          {"vi":"Càng nhiều nước thì càng cần nhiều nhiệt để làm nóng hết. Phần nước thừa đun xong lại nguội đi, thế là phí chất đốt.","en":"The more water there is, the more heat it takes. The extra water just cools down again, so that fuel is wasted."}),
        q("s5-fu-save-tt2", "s5-fuels", 1,
          {"vi":"Người lớn nấu bếp củi ngoài sân, gió thổi lửa tạt hẳn sang một bên. Nếu xếp mấy viên gạch chắn phía có gió thì nồi nước thế nào?","en":"An adult cooks on a wood fire in the yard, and wind blows the flames to one side. If bricks are set up on the windy side, what happens to the pot of water?"},
          {"vi":"Mau sôi hơn, vì lửa chạm đáy nồi","en":"It boils sooner, as flames reach the pot"},
          [{"vi":"Lâu sôi hơn, vì lửa bị thiếu gió","en":"It boils later, as the fire lacks wind","loi":{"vi":"Gạch chỉ chắn một phía. Không khí còn vào được từ phía khác không?","en":"The bricks block only one side. Can air still come in from the others?"}},
            {"vi":"Như cũ, vì số củi không đổi","en":"No change, as the wood is the same","loi":{"vi":"Củi vẫn thế, nhưng nhiệt đi vào nồi hay bay ra ngoài?","en":"The wood is the same, but does the heat go into the pot or blow away?"}},
            {"vi":"Nước sôi nóng hơn, vì không còn gió","en":"The boiling water gets hotter, with no wind","loi":{"vi":"Nước đã sôi thì có nóng thêm lên nữa không?","en":"Once water is boiling, does it keep getting hotter?"}}],
          {"vi":"Khi lửa tạt ra ngoài, nhiều nhiệt bay mất. Chắn gió thì nhiệt vào nồi nhiều hơn, nước mau sôi và đỡ tốn củi.","en":"When flames blow aside, much of the heat is lost. With the wind blocked, more heat goes into the pot, so it boils sooner and saves wood."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { khoahoc5: KL.khoahoc5BaiMoi5Drills };
})(typeof window === 'undefined' ? globalThis : window);
