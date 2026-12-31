/* Bộ luyện Khoa học 5 cho các bài mới, phần 7: 2 kĩ năng, mỗi kĩ năng 4 câu (de1, de2 hiểu và dùng; tt1, tt2 đời thực, đổi một điều).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s5-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop45-bai-moi-5.test.js.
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

  KL.khoahoc5BaiMoi6Drills = [
    {
      id: "khoahoc5-bm-vong-doi", title: {"vi":"Khoa học 5 · Vòng đời","en":"Science 5 · Life cycles"}, goal: GOAL,
      levels: [
        lv("s5-lc-order", "Thứ tự các giai đoạn", "Order of the stages"),
        lv("s5-lc-use", "Dùng vòng đời vào việc thật", "Use life cycles in real life")
      ],
      questions: [
        q("s5-lc-order-de1", "s5-life-cycles", 1,
          {"vi":"Bảng ghi các giai đoạn của bốn loài. Loài nào có trứng mà không có nhộng?","en":"The table shows stages for four animals. Which have an egg but no pupa?"},
          {"vi":"Gà và ếch","en":"Chicken and frog"},
          [{"vi":"Bướm và bọ rùa","en":"Butterfly and ladybird","loi":{"vi":"Con đọc lại cột nhộng của hai loài này.","en":"Read the pupa column for these two again."}},
            {"vi":"Chỉ có gà","en":"Only chicken","loi":{"vi":"Gà thì đúng. Con xem hết cả bốn hàng chưa?","en":"Chicken is right. Have you checked all four rows?"}},
            {"vi":"Cả bốn loài","en":"All four animals","loi":{"vi":"Cột nhộng có ô nào ghi “Có” không?","en":"Does any box in the pupa column say “Yes”?"}}],
          {"vi":"Cả bốn loài đều có trứng. Bướm và bọ rùa có thêm giai đoạn nhộng, còn gà và ếch thì không.","en":"All four have eggs. The butterfly and the ladybird also have a pupa stage; the chicken and the frog do not."},
          {"loai":"bang","cot":[{"vi":"Loài","en":"Animal"},{"vi":"Có trứng","en":"Has egg"},{"vi":"Có nhộng","en":"Has pupa"}],"hang":[[{"vi":"Bướm","en":"Butterfly"},{"vi":"Có","en":"Yes"},{"vi":"Có","en":"Yes"}],[{"vi":"Gà","en":"Chicken"},{"vi":"Có","en":"Yes"},{"vi":"Không","en":"No"}],[{"vi":"Ếch","en":"Frog"},{"vi":"Có","en":"Yes"},{"vi":"Không","en":"No"}],[{"vi":"Bọ rùa","en":"Ladybird"},{"vi":"Có","en":"Yes"},{"vi":"Có","en":"Yes"}]],"alt":{"vi":"Bảng bốn loài đều có trứng: Bướm và Bọ rùa có nhộng; Gà và Ếch không có nhộng.","en":"Table of four egg-laying animals: Butterfly and Ladybird have a pupa; Chicken and Frog do not."}}),
        q("s5-lc-order-de2", "s5-life-cycles", 3,
          {"vi":"Tùng vẽ vòng đời của ếch như trong sơ đồ. Phải sửa thế nào cho đúng?","en":"Tung draws the life cycle of a frog as shown. How should it be fixed?"},
          {"vi":"Đổi chỗ ô 2 và ô 3","en":"Swap boxes 2 and 3"},
          [{"vi":"Đổi chỗ ô 1 và ô 2","en":"Swap boxes 1 and 2","loi":{"vi":"Ếch bắt đầu từ trứng hay từ ếch con?","en":"Does a frog begin as an egg or as a young frog?"}},
            {"vi":"Đổi chỗ ô 3 và ô 4","en":"Swap boxes 3 and 4","loi":{"vi":"Ếch lớn có quay lại thành nòng nọc không?","en":"Does an adult frog turn back into a tadpole?"}},
            {"vi":"Không cần sửa gì","en":"No change is needed","loi":{"vi":"Con nào mới nở ra từ trứng: con chưa có chân hay con có chân rồi?","en":"What hatches from the egg: one with no legs, or one with legs?"}}],
          {"vi":"Trứng nở ra nòng nọc chưa có chân. Nòng nọc mọc chân, thành ếch con còn đuôi, rồi rụng đuôi thành ếch lớn.","en":"A tadpole with no legs hatches from the egg. It grows legs and becomes a young frog with a tail, then loses the tail and becomes an adult."},
          {"loai":"day","o":[{"vi":"1. Trứng","en":"1. Egg"},{"vi":"2. Ếch con còn đuôi","en":"2. Young frog with a tail"},{"vi":"3. Nòng nọc chưa có chân","en":"3. Tadpole with no legs"},{"vi":"4. Ếch lớn","en":"4. Adult frog"}],"alt":{"vi":"Sơ đồ Tùng vẽ: 1. Trứng; 2. Ếch con còn đuôi; 3. Nòng nọc chưa có chân; 4. Ếch lớn.","en":"Tung’s chain: 1. Egg; 2. Young frog with a tail; 3. Tadpole with no legs; 4. Adult frog."}}),
        q("s5-lc-order-tt1", "s5-life-cycles", 0,
          {"vi":"Tổ 2 trồng đậu xanh và vẽ sơ đồ vòng đời còn thiếu một ô. Ô dấu hỏi là giai đoạn nào?","en":"Group 2 grows green beans and draws the life cycle with one box missing. Which stage is the question mark?"},
          {"vi":"Cây con mọc thêm lá","en":"Young plant growing leaves"},
          [{"vi":"Hạt khô mới thu hoạch","en":"Freshly harvested dry seeds","loi":{"vi":"Muốn có hạt mới thì cây phải ra gì trước đã?","en":"What must the plant grow first before there are new seeds?"}},
            {"vi":"Cây già, lá đã khô","en":"Old plant with dry leaves","loi":{"vi":"Cây già có trước hay sau khi ra hoa, kết quả?","en":"Is the plant old before or after it flowers and makes pods?"}},
            {"vi":"Quả đậu già tự tách vỏ","en":"Ripe bean pod splitting open","loi":{"vi":"Quả đậu mọc ra từ hoa. Hoa nằm ở ô nào?","en":"Pods grow from flowers. Which box has the flowers?"}}],
          {"vi":"Vòng đời cây đậu xanh đi theo thứ tự: hạt → cây mầm → cây con mọc thêm lá → cây trưởng thành ra hoa, kết quả tạo hạt mới.","en":"A bean plant's life cycle runs: seed → sprout → young plant growing leaves → adult plant flowering and fruiting."},
          {"loai":"day","o":[{"vi":"Hạt đậu xanh","en":"Bean seed"},{"vi":"Cây mầm nhú lên","en":"Sprout emerging"},{"vi":"?","en":"?"},{"vi":"Cây ra hoa, kết quả","en":"Flowers and pods"}],"alt":{"vi":"Sơ đồ bốn ô vòng đời cây đậu: Hạt đậu xanh, Cây mầm nhú lên, dấu hỏi, Cây ra hoa, kết quả.","en":"Four-step bean cycle: Bean seed, Sprout emerging, question mark, Flowers and pods."}}),
        q("s5-lc-order-tt2", "s5-life-cycles", 2,
          {"vi":"Hai bạn vẽ vòng đời khép kín của bướm, mũi tên đi cùng chiều. Bảng ghi ô mỗi bạn vẽ đầu tiên. Hai hình thế nào với nhau?","en":"Two pupils draw the butterfly’s closed life cycle, with the arrows going the same way. The table shows the box each drew first. How do the drawings compare?"},
          {"vi":"Cùng một vòng đời","en":"They show the same cycle"},
          [{"vi":"Hai vòng đời khác nhau","en":"They show two different cycles","loi":{"vi":"Con đi theo mũi tên từ nhộng, một vòng. Thứ tự các giai đoạn có đổi không?","en":"Follow the arrows from the pupa all the way round. Does the order change?"}},
            {"vi":"Hình B sai chỗ bắt đầu","en":"Drawing B starts in the wrong place","loi":{"vi":"Trên một vòng tròn khép kín có chỗ nào là đầu không?","en":"Does a closed circle have a beginning?"}},
            {"vi":"Hình B thiếu giai đoạn sâu","en":"Drawing B has no caterpillar","loi":{"vi":"Từ bướm lớn, con đi tiếp theo mũi tên. Có gặp sâu không?","en":"From the adult butterfly, keep following the arrows. Do you meet the caterpillar?"}}],
          {"vi":"Vì vòng đời nối khép kín thành vòng tròn theo đúng thứ tự trứng → sâu → nhộng → bướm, nên bắt đầu ghi từ ô nào theo cùng chiều vẫn là một vòng đời như nhau.","en":"Because a life cycle forms a closed loop (egg → larva → pupa → adult), starting at a different stage in the same direction shows the exact same cycle."},
          {"loai":"bang","cot":[{"vi":"Hình vẽ","en":"Diagram"},{"vi":"Ô bắt đầu","en":"Start box"}],"hang":[[{"vi":"Hình A","en":"Chart A"},{"vi":"Trứng bướm","en":"Egg"}],[{"vi":"Hình B","en":"Chart B"},{"vi":"Nhộng bướm","en":"Pupa"}]],"alt":{"vi":"Bảng điểm bắt đầu hai sơ đồ vòng đời bướm: Hình A bắt đầu từ Trứng bướm, Hình B bắt đầu từ Nhộng bướm.","en":"Table of starting stages for two butterfly cycle charts: Chart A starts at Egg, Chart B starts at Pupa."}}),
        q("s5-lc-use-de1", "s5-life-cycles", 2,
          {"vi":"Bảng ghi chỗ sống của con non và con lớn. Lớn lên, loài nào chuyển từ nước lên cạn?","en":"The table shows where the young and the adults live. Which one moves from water to land as it grows?"},
          {"vi":"Ếch","en":"Frog"},
          [{"vi":"Gà","en":"Chicken","loi":{"vi":"Con đọc hàng của gà: hai ô có khác nhau không?","en":"Read the chicken row. Are the two boxes different?"}},
            {"vi":"Bướm","en":"Butterfly","loi":{"vi":"Sâu bướm sống ở đâu? Chỗ ấy có phải dưới nước không?","en":"Where does the caterpillar live? Is that in water?"}},
            {"vi":"Cả ba loài","en":"All three animals","loi":{"vi":"Con đọc riêng cột con non. Có mấy loài ở dưới nước?","en":"Read only the column for the young. How many live in water?"}}],
          {"vi":"Nòng nọc (con non của ếch) sống dưới nước, sau khi mọc chân và rụng đuôi thành ếch lớn thì lên sống trên cạn.","en":"Tadpoles (young frogs) live in water, then grow legs and move onto land as adult frogs."},
          {"loai":"bang","cot":[{"vi":"Loài","en":"Animal"},{"vi":"Con non","en":"Young"},{"vi":"Con lớn","en":"Adult"}],"hang":[[{"vi":"Gà","en":"Chicken"},{"vi":"Trên cạn","en":"On land"},{"vi":"Trên cạn","en":"On land"}],[{"vi":"Ếch","en":"Frog"},{"vi":"Dưới nước","en":"In water"},{"vi":"Lên bờ","en":"On land"}],[{"vi":"Bướm","en":"Butterfly"},{"vi":"Trên lá","en":"On leaf"},{"vi":"Bay lượn","en":"Flying"}]],"alt":{"vi":"Bảng nơi sống: Gà con và gà lớn trên cạn; Ếch non dưới nước, ếch lớn lên bờ; Sâu bướm trên lá, bướm bay lượn.","en":"Habitat table: Chicken young and adult on land; Frog young in water, adult on land; Butterfly young on leaf, adult flying."}}),
        q("s5-lc-use-de2", "s5-life-cycles", 0,
          {"vi":"Bác Sáu trồng đậu xanh và muốn có hạt giống cho vụ sau. Cây vừa nở hoa, bác định nhổ hết. Điều gì sẽ xảy ra?","en":"Uncle Sau grows green beans and wants seeds for next season. The plants have just flowered and Uncle Sau plans to pull them all up. What will happen?"},
          {"vi":"Chưa có hạt mới để gieo","en":"There are no new seeds to sow"},
          [{"vi":"Có hạt, vì cây đã lớn","en":"There are seeds, as the plants are big","loi":{"vi":"Hạt đậu nằm trong bộ phận nào? Bộ phận ấy đã có chưa?","en":"Which part holds the bean seeds? Has it grown yet?"}},
            {"vi":"Phơi khô hoa để làm hạt giống","en":"Dried flowers can be sown as seeds","loi":{"vi":"Từ hoa phải thành gì nữa rồi mới có hạt?","en":"What must the flower turn into before there are seeds?"}},
            {"vi":"Có hạt, vì cây mọc từ hạt","en":"There are seeds, as plants grow from seeds","loi":{"vi":"Hạt cũ đã nảy thành cây rồi. Hạt mới lấy ở đâu ra?","en":"The old seed has become the plant. Where would new seeds come from?"}}],
          {"vi":"Ở cây đậu, hoa phải đậu quả rồi quả chín mới cho hạt giống mới. Nhổ cây ngay lúc mới ra hoa sẽ cắt vòng đời trước khi có hạt cho vụ sau.","en":"In bean plants, flowers must form pods and ripen to produce new seeds. Pulling the plants at flowering cuts the cycle before seeds form."}),
        q("s5-lc-use-tt1", "s5-life-cycles", 3,
          {"vi":"Bướm trắng đẻ trứng dưới lá cải, vài ngày sau nở ra sâu ăn lá. Bác Tư không muốn phun thuốc. Cách nào ngăn được trước khi lá bị ăn?","en":"White butterflies lay eggs under cabbage leaves. Days later, caterpillars hatch and eat the leaves. Uncle Tu does not want to spray. What stops them before the leaves are eaten?"},
          {"vi":"Lật lá, gỡ bỏ ổ trứng","en":"Turn the leaves and remove eggs"},
          [{"vi":"Chờ sâu lớn rồi bắt","en":"Wait and catch big caterpillars","loi":{"vi":"Trong lúc chờ sâu lớn, sâu ăn gì?","en":"While you wait for them to grow, what do they eat?"}},
            {"vi":"Tìm nhộng quanh luống rau","en":"Look for pupae near the plants","loi":{"vi":"Khi đã thành nhộng thì trước đó nó đã ăn lá chưa?","en":"Before it became a pupa, had it already eaten leaves?"}},
            {"vi":"Che lưới khi lá đã có sâu","en":"Net the plants once they have caterpillars","loi":{"vi":"Lưới ngăn được bướm bay vào. Còn sâu ở sẵn trên lá thì sao?","en":"A net keeps butterflies out. What about the caterpillars already on the leaves?"}}],
          {"vi":"Trứng có trước, sâu nở ra sau rồi mới ăn lá. Gỡ trứng là ngắt vòng đời trước lúc có sâu.","en":"The eggs come first; the caterpillars hatch later and eat the leaves. Removing the eggs breaks the cycle before there are any caterpillars."}),
        q("s5-lc-use-tt2", "s5-life-cycles", 1,
          {"vi":"Giả sử từ trứng muỗi tới muỗi bay được phải mất 8 ngày trong nước. Bảng ghi cách làm trước đây và bây giờ. Bây giờ khay nước thế nào?","en":"Suppose it takes 8 days in water for a mosquito egg to become a flying adult. The table shows the old habit and the new one. What happens in the tray now?"},
          {"vi":"Không con nào kịp thành muỗi","en":"None has time to become an adult"},
          [{"vi":"Muỗi vẫn bay ra như trước","en":"Mosquitoes fly out as before","loi":{"vi":"Con so 3 ngày với 8 ngày. Có đủ thời gian không?","en":"Compare 3 days with 8 days. Is there enough time?"}},
            {"vi":"Muỗi bay ra sớm hơn, sau 3 ngày","en":"Mosquitoes fly out sooner, after 3 days","loi":{"vi":"Đổ nước đi có làm muỗi lớn nhanh hơn không?","en":"Does pouring the water away make them grow faster?"}},
            {"vi":"Muỗi bay ra chậm hơn vài ngày","en":"Mosquitoes fly out a few days later","loi":{"vi":"Mỗi lần đổ nước, trứng và bọ gậy trong khay đi đâu?","en":"Each time the tray is emptied, where do the eggs and larvae go?"}}],
          {"vi":"Trước đây nước đọng 10 ngày, lâu hơn 8 ngày, nên muỗi kịp lớn. Bây giờ cứ 3 ngày nước lại bị đổ hết, vòng đời bị ngắt giữa chừng.","en":"Before, water stood for 10 days, more than 8, so mosquitoes could grow up. Now the water goes every 3 days, so the cycle is broken partway."},
          {"loai":"bang","cot":[{"vi":"Cách làm","en":"Habit"},{"vi":"Nước đọng","en":"Standing"}],"hang":[[{"vi":"Trước đây","en":"Before"},{"vi":"10 ngày","en":"10 days"}],[{"vi":"Bây giờ","en":"Now"},{"vi":"Đổ mỗi 3 ngày","en":"Empty 3 days"}]],"alt":{"vi":"Bảng lịch đổ khay nước: Trước đây nước đọng 10 ngày, Bây giờ người lớn đổ cạn mỗi 3 ngày.","en":"Tray emptying table: Before water stood 10 days, Now an adult empties it every 3 days."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { khoahoc5: KL.khoahoc5BaiMoi6Drills };
})(typeof window === 'undefined' ? globalThis : window);
