/* Bộ luyện Khoa học 5 cho các bài mới, phần 14: 2 kĩ năng, mỗi kĩ năng 4 câu thêm (de3, de4 hiểu và dùng; tt3, tt4 đời thực, đổi một điều), tiếp theo các phần trước.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s5-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop45-bai-moi-12.test.js.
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

  KL.khoahoc5BaiMoi11Drills = [
    {
      id: "khoahoc5-bm-moi-truong-2", title: {"vi":"Khoa học 5 · Người và môi trường (thêm)","en":"Science 5 · People and nature (more)"}, goal: GOAL,
      levels: [
        lv("s5-en-impact", "Việc làm và hậu quả", "Actions and effects"),
        lv("s5-en-action", "Chọn việc ít gây hại", "Choose what harms least")
      ],
      questions: [
        q("s5-en-impact-de3", "s5-environment", 1,
          {"vi":"Bảng ghi vài đồ dùng và thứ lấy từ môi trường để làm ra chúng. Nếu cháy rừng làm thiếu gỗ thì đồ nào khó làm hơn?","en":"The table shows some things and what is taken from the environment to make them. If forest fires cause a shortage of wood, which will be harder to make?"},
          {"vi":"Vở và bàn học","en":"Notebooks and desks"},
          [{"vi":"Chỉ bàn học","en":"Only desks","loi":{"vi":"Bàn học làm bằng gỗ thì đúng rồi. Bột gỗ trong bảng lấy từ đâu?","en":"Desks are made of wood, yes. Where does the wood pulp in the table come from?"}},
            {"vi":"Vở và áo","en":"Notebooks and shirts","loi":{"vi":"Áo trong bảng làm từ cây bông. Cây bông có phải cây lấy gỗ không?","en":"The shirt is made from cotton plants. Are they grown for wood?"}},
            {"vi":"Cả bốn đồ dùng","en":"All four things","loi":{"vi":"Con đọc lại từng dòng. Lon nước có cần gỗ không?","en":"Read each row again. Does a drinks can need wood?"}}],
          {"vi":"Bàn học làm từ gỗ, vở làm từ bột gỗ, nên cả hai đều cần rừng. Áo cần cây bông, lon nước cần quặng.","en":"Desks are made of wood and notebooks of wood pulp, so both need forests. Shirts need cotton plants and cans need ore."},
          {"loai":"bang","cot":[{"vi":"Đồ dùng","en":"Thing"},{"vi":"Lấy từ","en":"Made from"}],"hang":[[{"vi":"Vở","en":"Notebook"},{"vi":"Bột gỗ","en":"Wood pulp"}],[{"vi":"Lon nước","en":"Drinks can"},{"vi":"Quặng nhôm","en":"Metal ore"}],[{"vi":"Bàn học","en":"Desk"},{"vi":"Gỗ","en":"Wood"}],[{"vi":"Áo","en":"Shirt"},{"vi":"Cây bông","en":"Cotton plant"}]],"alt":{"vi":"Bảng: vở làm từ bột gỗ; lon nước từ quặng nhôm; bàn học từ gỗ; áo từ cây bông.","en":"Table: notebook from wood pulp; drinks can from metal ore; desk from wood; shirt from cotton plants."}}),
        q("s5-en-impact-de4", "s5-environment", 3,
          {"vi":"Một phố cấm xe máy vào thứ Bảy và Chủ nhật. Biểu đồ minh hoạ lượng bụi khói trong bốn ngày. Điều nào đúng?","en":"A street bans motorbikes on Saturday and Sunday. The chart gives an example of the smoke and dust on four days. Which is true?"},
          {"vi":"Ngày cấm xe, bụi khói bớt nhiều nhưng vẫn còn","en":"On ban days it drops a lot, but some is left"},
          [{"vi":"Ngày cấm xe, phố hết hẳn bụi khói","en":"On ban days there is none at all","loi":{"vi":"Con nhìn hai cột cuối. Chúng có xuống tới 0 không?","en":"Look at the last two bars. Do they go down to 0?"}},
            {"vi":"Mỗi ngày bụi khói bớt đi một ít, đều nhau","en":"It drops a little each day by the same amount","loi":{"vi":"Từ thứ Năm sang thứ Sáu, hai cột thay đổi thế nào?","en":"How do the bars change from Thursday to Friday?"}},
            {"vi":"Ngày cấm xe, bụi khói bớt chưa tới một nửa","en":"On ban days it drops by less than half","loi":{"vi":"Một nửa của 45 là bao nhiêu? Con so với số bụi khói còn lại.","en":"What is half of 45? Compare it with what is left."}}],
          {"vi":"Bụi khói từ 45 xuống 20, bớt hơn một nửa, nên xe máy góp phần lớn. Nó không về 0 vì bụi khói còn từ bếp, công trường, phố khác bay tới.","en":"It falls from 45 to 20, more than half, so motorbikes cause much of it. It does not reach 0 because smoke and dust also come from kitchens, building sites and other streets."},
          {"loai":"cot","donVi":{"vi":"phần bụi khói","en":"parts of smoke"},"vach":5,"cot":[{"so":45,"nhan":{"vi":"T.5","en":"Thu"}},{"so":45,"nhan":{"vi":"T.6","en":"Fri"}},{"so":20,"nhan":{"vi":"T.7","en":"Sat"}},{"so":20,"nhan":{"vi":"CN","en":"Sun"}}],"alt":{"vi":"Biểu đồ cột lượng bụi khói: thứ Năm 45 phần, thứ Sáu 45 phần, thứ Bảy 20 phần, Chủ nhật 20 phần.","en":"Bar chart of smoke and dust: Thursday 45 parts, Friday 45, Saturday 20, Sunday 20."}}),
        q("s5-en-impact-tt3", "s5-environment", 0,
          {"vi":"Ở một khúc sông, người ta dùng lưới mắt rất nhỏ, bắt cả cá con, suốt nhiều tháng. Năm sau, điều gì dễ xảy ra?","en":"On one stretch of river, people use nets with very small holes for many months and catch even the baby fish. What is likely the next year?"},
          {"vi":"Ít cá hơn, vì ít con kịp lớn để đẻ","en":"Fewer fish, as few grew up to lay eggs"},
          [{"vi":"Nhiều cá hơn, vì cá đẻ bù","en":"More fish, as they breed to make up for it","loi":{"vi":"Muốn đẻ thì cá phải lớn. Cá con còn lại bao nhiêu?","en":"Fish must grow up before they breed. How many young ones are left?"}},
            {"vi":"Như cũ, vì sông vẫn đủ nước","en":"The same, as there is still enough water","loi":{"vi":"Nước vẫn đủ. Nhưng đàn cá năm sau lớn lên từ đâu?","en":"There is enough water. But where do next year’s fish come from?"}},
            {"vi":"Chỉ thiếu cá lớn, cá con vẫn đông","en":"Only big fish are few, with plenty of young","loi":{"vi":"Lưới mắt rất nhỏ thì cá con có lọt ra được không?","en":"Can baby fish slip through very small holes?"}}],
          {"vi":"Cá con bị bắt thì không lớn lên và không đẻ trứng được. Vì vậy mỗi năm cá lại ít đi. Lưới mắt to hơn để cá con thoát ra.","en":"Baby fish that are caught never grow up to lay eggs, so there are fewer fish each year. Nets with bigger holes let the young ones escape."}),
        q("s5-en-impact-tt4", "s5-environment", 2,
          {"vi":"Giàn bầu ra nhiều quả nhờ ong tới thụ phấn. Nếu đúng lúc hoa nở mà phun thuốc trừ sâu làm chết nhiều ong thì giàn bầu dễ thế nào?","en":"A gourd vine bears many fruits because bees pollinate it. If it is sprayed with insect poison just as it flowers, and many bees die, what is likely?"},
          {"vi":"Ít quả hơn, vì ít hoa được thụ phấn","en":"Fewer fruits, as fewer flowers are pollinated"},
          [{"vi":"Nhiều quả hơn, vì hết sâu ăn lá","en":"More fruits, as no caterpillars eat the leaves","loi":{"vi":"Lá tốt hơn thật. Nhưng hoa muốn thành quả thì cần gì?","en":"The leaves may do better. But what does a flower need to become a fruit?"}},
            {"vi":"Như cũ, vì thuốc chỉ hại sâu","en":"The same, as the poison only harms caterpillars","loi":{"vi":"Con đọc lại đề. Ngoài sâu, thuốc còn làm chết con gì?","en":"Read the question again. What else does the poison kill?"}},
            {"vi":"Như cũ, vì hoa vẫn nở đủ","en":"The same, as there are just as many flowers","loi":{"vi":"Hoa vẫn nở. Nhưng ai đưa phấn hoa đi?","en":"The flowers still open. But what carries the pollen?"}}],
          {"vi":"Một việc có thể kéo theo việc khác: thuốc làm chết ong, ít ong thì ít hoa được thụ phấn, và ít hoa thành quả.","en":"One thing can lead to another: the poison kills bees, fewer bees pollinate fewer flowers, and fewer flowers become fruits."}),
        q("s5-en-action-de3", "s5-environment", 2,
          {"vi":"Có 40 bạn cùng đi tham quan. Bảng ghi lượng khói mỗi xe thải ra và số bạn mỗi xe chở được (số minh hoạ). Đi bằng xe nào thì cả nhóm thải ít khói nhất?","en":"40 children are going on a trip. The table gives the smoke from each vehicle and the children it carries (example numbers). Which makes the least smoke for the whole group?"},
          {"vi":"Xe buýt","en":"Buses"},
          [{"vi":"Xe máy","en":"Motorbikes","loi":{"vi":"Một xe máy ít khói nhất. Nhưng 40 bạn thì cần mấy xe?","en":"One motorbike makes the least smoke. But how many are needed for 40 children?"}},
            {"vi":"Ô tô con","en":"Cars","loi":{"vi":"40 bạn cần 10 ô tô. Con nhân ra rồi so với các xe khác.","en":"40 children need 10 cars. Multiply, then compare with the others."}},
            {"vi":"Xe nào cũng như nhau","en":"They are all the same","loi":{"vi":"Con tính tổng lượng khói cho 40 bạn với từng loại xe.","en":"Work out the total smoke for 40 children with each kind."}}],
          {"vi":"Xe máy: 40 × 2 = 80 phần. Ô tô con: 10 × 5 = 50 phần. Xe buýt: 1 × 20 = 20 phần, ít nhất vì một xe chở được nhiều bạn.","en":"Motorbikes: 40 × 2 = 80 parts. Cars: 10 × 5 = 50 parts. Buses: 1 × 20 = 20 parts, the least, because one bus carries many children."},
          {"loai":"bang","cot":[{"vi":"Xe","en":"Vehicle"},{"vi":"Khói","en":"Smoke"},{"vi":"Chở","en":"Carries"}],"hang":[[{"vi":"Xe máy","en":"Motorbike"},{"vi":"2 phần","en":"2 parts"},{"vi":"1 bạn","en":"1 child"}],[{"vi":"Ô tô con","en":"Car"},{"vi":"5 phần","en":"5 parts"},{"vi":"4 bạn","en":"4"}],[{"vi":"Xe buýt","en":"Bus"},{"vi":"20 phần","en":"20 parts"},{"vi":"40 bạn","en":"40"}]],"alt":{"vi":"Bảng: mỗi xe máy thải 2 phần khói, chở 1 bạn; mỗi ô tô con 5 phần, chở 4 bạn; mỗi xe buýt 20 phần, chở 40 bạn.","en":"Table: each motorbike makes 2 parts of smoke and carries 1 child; each car 5 parts, 4 children; each bus 20 parts, 40 children."}}),
        q("s5-en-action-de4", "s5-environment", 0,
          {"vi":"Trường có bốn vòi nước bị rò, ghi trong bảng. Hôm nay thợ chỉ kịp sửa một vòi. Sửa vòi nào thì đỡ phí nước nhất?","en":"Four taps at a school are leaking, as in the table. The plumber can fix only one today. Fixing which one saves the most water?"},
          {"vi":"Vòi B","en":"Tap B"},
          [{"vi":"Vòi A","en":"Tap A","loi":{"vi":"15 lớn hơn 1. Nhưng một ngày có bao nhiêu giờ?","en":"15 is more than 1. But how many hours are in a day?"}},
            {"vi":"Vòi C","en":"Tap C","loi":{"vi":"Vòi này rò 5 lít trong cả ngày. Có vòi nào rò nhiều hơn không?","en":"This one leaks 5 litres in a whole day. Does any tap leak more?"}},
            {"vi":"Vòi D","en":"Tap D","loi":{"vi":"90 là số to nhất. Nhưng đó là nước rò trong mấy ngày?","en":"90 is the biggest number. But over how many days is that?"}}],
          {"vi":"Đổi ra cùng một ngày: vòi B rò 24 lít, vòi A 15 lít, vòi D chưa tới 13 lít, vòi C 5 lít. Vòi B phí nước nhất.","en":"In one day, Tap B leaks 24 litres, Tap A 15 litres, Tap D less than 13 litres and Tap C 5 litres. Tap B wastes the most."},
          {"loai":"bang","cot":[{"vi":"Vòi","en":"Tap"},{"vi":"Nước rò","en":"Leak"}],"hang":[["A",{"vi":"15 lít một ngày","en":"15 litres a day"}],["B",{"vi":"1 lít một giờ","en":"1 litre an hour"}],["C",{"vi":"5 lít một ngày","en":"5 litres a day"}],["D",{"vi":"90 lít một tuần","en":"90 litres a week"}]],"alt":{"vi":"Bảng nước rò: vòi A 15 lít một ngày; vòi B 1 lít một giờ; vòi C 5 lít một ngày; vòi D 90 lít một tuần.","en":"Leak table: Tap A 15 litres a day; Tap B 1 litre an hour; Tap C 5 litres a day; Tap D 90 litres a week."}}),
        q("s5-en-action-tt3", "s5-environment", 3,
          {"vi":"Lớp có 30 bạn, mỗi bạn được một phần bánh quy. Mua và chia bánh cách nào thì ít rác nhất?","en":"A class of 30 will each get a share of biscuits. Which way of buying and sharing makes the least rubbish?"},
          {"vi":"Mua một túi to, chia ra đĩa rửa được","en":"Buy one big bag and share onto washable plates"},
          [{"vi":"Mua 30 gói nhỏ bọc giấy, vì giấy không hại","en":"Buy 30 small paper packs, as paper does no harm","loi":{"vi":"Làm giấy cũng cần cây và nước. Ăn xong còn lại bao nhiêu vỏ?","en":"Making paper takes trees and water too. How many wrappers are left at the end?"}},
            {"vi":"Mua 30 gói nhỏ rồi gom vỏ vào một bao","en":"Buy 30 small packs and put the wrappers in one bag","loi":{"vi":"Gom lại thì gọn hơn. Số vỏ có ít đi không?","en":"One bag is tidier. But are there fewer wrappers?"}},
            {"vi":"Mua một túi to, chia vào 30 túi ni-lông","en":"Buy one big bag and share into 30 plastic bags","loi":{"vi":"Bước chia bánh tạo thêm thứ gì phải bỏ đi?","en":"What extra rubbish does the sharing make?"}}],
          {"vi":"Một túi to chỉ có một vỏ, còn đĩa thì rửa rồi dùng lại. Các cách kia đều để lại chừng 30 vỏ hoặc túi.","en":"One big bag leaves one wrapper, and plates can be washed and used again. The other ways all leave about 30 wrappers or bags."}),
        q("s5-en-action-tt4", "s5-environment", 1,
          {"vi":"Pin cũ còn khô ráo thì con gom vào hộp riêng, chờ người lớn đem nộp. Nếu thấy một viên pin đã chảy nước ra ngoài thì con nên làm gì?","en":"You collect dry old batteries in a special box for an adult to hand in. What should you do if you find one that has leaked?"},
          {"vi":"Không chạm vào và gọi người lớn","en":"Do not touch it, and call an adult"},
          [{"vi":"Bọc giấy rồi bỏ vào hộp như mọi viên","en":"Wrap it in paper and put it in the box as usual","loi":{"vi":"Lúc bọc giấy thì tay con có thể dính thứ gì?","en":"What might get on your hands while you wrap it?"}},
            {"vi":"Rửa dưới vòi nước rồi bỏ vào hộp","en":"Rinse it under the tap, then put it in the box","loi":{"vi":"Chất trong pin sẽ theo nước đi đâu?","en":"Where will the stuff inside go with the water?"}},
            {"vi":"Bỏ vào thùng rác nhà bếp cho nhanh","en":"Drop it in the kitchen bin to be quick","loi":{"vi":"Rác nhà bếp được đem đi đâu? Chất trong pin có ngấm ra đất không?","en":"Where does kitchen rubbish go? Could the stuff inside soak into the soil?"}}],
          {"vi":"Nước chảy ra từ pin làm hại da và mắt. Con đứng xa, gọi người lớn mang găng, bọc kín rồi đem nộp ở điểm thu gom.","en":"What leaks from a battery can hurt your skin and eyes. Keep away and call an adult, who can put on gloves, seal it up and take it to a collection point."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { khoahoc5: KL.khoahoc5BaiMoi11Drills };
})(typeof window === 'undefined' ? globalThis : window);
