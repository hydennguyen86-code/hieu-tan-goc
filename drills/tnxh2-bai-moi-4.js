/* Bộ luyện Tự nhiên và Xã hội 2 cho các bài mới, phần 4: 4 kĩ năng, mỗi kĩ năng 4 câu (de1 hiểu, de2 dùng, tt1 đời thực, tt2 xem lại lời bạn hoặc đổi một điều).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s2-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop2-bai-moi.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};
  /* ---------- Hình vẽ từ dữ liệu: chữ ≥ 20, nhãn một dòng nằm giữa ô ở cả ba chế độ (js không tự đo chữ, nên bề rộng ước theo số kí tự) ---------- */
  var INK = '#0f172a', LINE = '#94a3b8', RED = '#dc2626', BLUE = '#2563eb', MID = 'middle';
  function r1(v) { return Math.round(v * 10) / 10; }
  function two(v) { return v && typeof v === 'object' ? v : { vi: String(v), en: String(v) }; }
  function long(v) { v = two(v); return Math.max(v.vi.length, v.en.length); }
  function tx(x, y, s, a, cls) { return '<text' + (cls ? ' class="' + cls + '"' : '') + ' x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (a || MID) + '" font-size="24" font-weight="700" fill="' + INK + '">' + s + '</text>'; }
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
      var need = h.cot.map(function (c, i) { return Math.max.apply(null, [long(c)].concat(h.hang.map(function (r) { return long(r[i]); }))) * 13 + 16; });
      var sum = need.reduce(function (a, b) { return a + b; }, 0), W = Math.min(376, Math.max(280, sum)), x0 = 200 - W / 2, edge = [x0], s, H = 42;
      need.forEach(function (w, i) { edge.push(edge[i] + w * W / sum); });
      s = box(x0, 14, W, H, '#e0f2fe', LINE, 0, ' data-part="head"');
      h.hang.forEach(function (r, k) { s += box(x0, 14 + (k + 1) * H, W, H, '#ffffff', LINE, 0, ' data-part="row"'); });
      [h.cot].concat(h.hang).forEach(function (r, k) { r.forEach(function (c, i) { s += sw((edge[i] + edge[i + 1]) / 2, 14 + k * H + 28, c); }); });
      edge.slice(1, -1).forEach(function (x) { s += ln(x, 14, x, 14 + (h.hang.length + 1) * H, LINE); });
      return [28 + (h.hang.length + 1) * H, s];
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

  var KIND = { de1: 'explain', de2: 'compute', tt1: 'real-world', tt2: 'what-if' };
  /** at: chỗ của đáp án đúng (0–2); hình là dữ liệu cho DRAW. */
  function q(id, review, at, prompt, right, wrong, explain, hinh) {
    var list = wrong.map(function (w) { return { text: { vi: w.vi, en: w.en }, feedback: w.loi }; });
    list.splice(at, 0, { text: right, correct: true, feedback: { vi: 'Con chọn đúng rồi.', en: 'You chose correctly.' } });
    var x = { id: id, type: 'mcq', kind: KIND[id.slice(-3)], level: id.replace(/-(de|tt)\d$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 4 }; }
  var GOAL = { vi: 'Mỗi kĩ năng 4 câu: hiểu, dùng, gặp ngoài đời và xem lại lời một bạn.', en: 'Four questions per skill: understand, use, real life, and check a friend’s idea.' };

  KL.tnxh2BaiMoi4Drills = [
    {
      id: "tnxh2-bm-nuoc-tieu", title: {"vi":"Tự nhiên và Xã hội 2 · Luyện: cơ thể thải nước tiểu","en":"Nature and Society 2 · Practise: how the body makes urine"}, goal: GOAL,
      levels: [
        lv("s2-ur-organs", "Biết các bộ phận tạo ra và đưa nước tiểu ra ngoài", "Knowing the organs that make and carry urine"),
        lv("s2-ur-care", "Giữ sạch, uống đủ nước và không nhịn tiểu", "Staying clean, drinking enough and not holding on")
      ],
      questions: [
        q("s2-ur-organs-de1", "s2-urinary", 1,
          {"vi":"Đây là đường đi của nước tiểu. Ô trống là bộ phận nào?","en":"This is the path urine takes. Which part goes in the blank box?"},
          {"vi":"Bóng đái","en":"Bladder"},
          [{"vi":"Dạ dày","en":"Stomach","loi":{"vi":"Dạ dày dùng để tiêu hoá thức ăn. Bộ phận nào giữ nước tiểu trước khi ra ngoài?","en":"The stomach digests food. Which organ holds urine before it leaves?"}},
            {"vi":"Lá phổi","en":"Lungs","loi":{"vi":"Phổi giúp ta thở không khí. Nước tiểu từ hai ống dẫn chảy xuống nơi nào chứa?","en":"Lungs help us breathe. Where does urine flow from the two ureters?"}}],
          {"vi":"Nước tiểu theo hai ống dẫn chảy xuống bóng đái để chứa rồi ra ngoài qua ống đái.","en":"Urine flows down the two ureters into the bladder, then leaves through the urethra."},
          {"loai":"day","o":[{"vi":"Hai quả thận","en":"Two kidneys"},{"vi":"Hai ống dẫn","en":"Two ureters"},{"vi":"…","en":"…"},{"vi":"Ống đái","en":"Urethra"}],"alt":{"vi":"Dãy bốn ô nối mũi tên: Hai quả thận, Hai ống dẫn, ô trống ba chấm, Ống đái.","en":"Four-step sequence: Two kidneys, Two ureters, blank box, Urethra."}}),
        q("s2-ur-organs-de2", "s2-urinary", 0,
          {"vi":"Bảng ghi việc của ba bộ phận. Ô trống là việc nào?","en":"The table shows the job of three parts. Which job is missing?"},
          {"vi":"Chứa nước tiểu","en":"Holds urine"},
          [{"vi":"Làm ra nước tiểu","en":"Makes urine","loi":{"vi":"Bộ phận nào lọc máu? Việc ấy có làm ra nước tiểu luôn không?","en":"Which part cleans the blood? Does that also make the urine?"}},
            {"vi":"Nghiền nhỏ thức ăn","en":"Mashes up food","loi":{"vi":"Thức ăn đi xuống dạ dày. Còn bóng đái nhận thứ gì từ hai ống dẫn?","en":"Food goes to the stomach. What comes down the two tubes into the bladder?"}}],
          {"vi":"Thận lọc máu làm ra nước tiểu, bóng đái chứa nước tiểu, ống đái đưa ra ngoài.","en":"Kidneys clean the blood and make urine, the bladder holds it, and the urethra lets it out."},
          {"loai":"bang","cot":[{"vi":"Bộ phận","en":"Part"},{"vi":"Việc","en":"Job"}],"hang":[[{"vi":"Hai thận","en":"Kidneys"},{"vi":"Lọc máu","en":"Clean blood"}],[{"vi":"Bóng đái","en":"Bladder"},{"vi":"…","en":"…"}],[{"vi":"Ống đái","en":"Urethra"},{"vi":"Đưa ra ngoài","en":"Let it out"}]],"alt":{"vi":"Bảng việc của ba bộ phận: hai thận lọc máu, bóng đái để trống, ống đái đưa ra ngoài.","en":"Table of jobs: kidneys clean blood, bladder is blank, urethra lets it out."}}),
        q("s2-ur-organs-tt1", "s2-urinary", 2,
          {"vi":"Sau giờ thể dục, An uống nước. Nước đi vào đâu trước khi tới thận?","en":"After PE, An drinks water. Where does the water go before the kidneys?"},
          {"vi":"Vào máu trước","en":"Into the blood first"},
          [{"vi":"Xuống thẳng bóng đái","en":"Straight to the bladder","loi":{"vi":"Nước uống có chảy thẳng xuống bóng đái hay cần thận lọc từ đâu trước nhỉ?","en":"Does drinking water go straight to the bladder, or does a kidney filter something first?"}},
            {"vi":"Đi qua ống đái trước","en":"Through the urethra first","loi":{"vi":"Ống đái là lối ra cuối cùng hay là nơi dẫn nước mới uống vào cơ thể?","en":"Is the urethra the final exit or the path for newly drunk water?"}}],
          {"vi":"Nước uống được cơ thể hấp thụ vào máu trước, rồi máu chảy qua hai quả thận để lọc.","en":"Water enters the blood first, and then the blood passes through the two kidneys to be filtered."},
          {"loai":"day","o":[{"vi":"Uống nước","en":"Drink water"},{"vi":"…","en":"…"},{"vi":"Hai quả thận","en":"Two kidneys"}],"alt":{"vi":"Dãy ba ô nối mũi tên: Uống nước, ô trống ba chấm, Hai quả thận.","en":"Three-step sequence: Drink water, blank box, Two kidneys."}}),
        q("s2-ur-organs-tt2", "s2-urinary", 2,
          {"vi":"Mai xếp đường đi của nước tiểu như hình. Mai xếp đúng chưa?","en":"Mai put the path of urine in this order. Is Mai right?"},
          {"vi":"Đúng, thứ tự đã đủ","en":"Yes, the order is complete"},
          [{"vi":"Sai, bóng đái phải đứng đầu","en":"No, the bladder comes first","loi":{"vi":"Bộ phận nào lọc máu tạo ra nước tiểu trước khi chứa lại con nhỉ?","en":"Which organ filters blood to make urine before storing it?"}},
            {"vi":"Sai, còn thiếu dạ dày","en":"No, the stomach is missing","loi":{"vi":"Dạ dày thuộc cơ quan tiêu hoá thức ăn hay thuộc đường đi của nước tiểu?","en":"Does the stomach belong to food digestion or to the urine pathway?"}}],
          {"vi":"Mai vẽ đúng thứ tự: hai quả thận lọc máu, qua hai ống dẫn xuống bóng đái rồi ra ống đái.","en":"Mai is right: two kidneys, two ureters, bladder, then urethra."},
          {"loai":"day","o":[{"vi":"Hai quả thận","en":"Two kidneys"},{"vi":"Hai ống dẫn","en":"Two ureters"},{"vi":"Bóng đái","en":"Bladder"},{"vi":"Ống đái","en":"Urethra"}],"alt":{"vi":"Dãy bốn ô nối mũi tên: Hai quả thận, Hai ống dẫn, Bóng đái, Ống đái.","en":"Four-step sequence: Two kidneys, Two ureters, Bladder, Urethra."}}),
        q("s2-ur-care-de1", "s2-urinary", 0,
          {"vi":"Bảng ghi ba thói quen. Cách nào tốt cho thận và bóng đái?","en":"The table shows three habits. Which one is good for the kidneys and bladder?"},
          {"vi":"Cách 1","en":"Habit 1"},
          [{"vi":"Cách 2","en":"Habit 2","loi":{"vi":"Nhịn tiểu lâu có tốt cho bóng đái và thận của con không nhỉ?","en":"Is holding urine for a long time good for your bladder and kidneys?"}},
            {"vi":"Cách 3","en":"Habit 3","loi":{"vi":"Rửa tay bằng xà phòng sau khi đi vệ sinh để làm gì nhỉ?","en":"Why do we wash our hands with soap after using the toilet?"}}],
          {"vi":"Uống nước đều trong ngày giúp thận làm việc tốt. Nhịn tiểu lâu và không rửa tay đều hại.","en":"Drinking water through the day helps the kidneys. Holding on and skipping handwashing are both bad habits."},
          {"loai":"bang","cot":[{"vi":"Thói quen","en":"Habit"},{"vi":"Việc hằng ngày","en":"Every day"}],"hang":[[{"vi":"Cách 1","en":"Habit 1"},{"vi":"Uống nước đều","en":"Drink water"}],[{"vi":"Cách 2","en":"Habit 2"},{"vi":"Nhịn tiểu lâu","en":"Hold it in"}],[{"vi":"Cách 3","en":"Habit 3"},{"vi":"Không rửa tay","en":"Skip handwash"}]],"alt":{"vi":"Bảng ba thói quen: Cách 1 uống nước đều, Cách 2 nhịn tiểu lâu, Cách 3 không rửa tay.","en":"Table of three habits: Habit 1 drink water, Habit 2 hold urine, Habit 3 skip handwash."}}),
        q("s2-ur-care-de2", "s2-urinary", 1,
          {"vi":"Trước khi lên giường đi ngủ buổi tối, con nên làm gì cho tốt?","en":"What is a healthy habit right before going to sleep at night?"},
          {"vi":"Đi tiểu trước khi ngủ","en":"Use the toilet before bed"},
          [{"vi":"Uống thật nhiều nước trước ngủ","en":"Drink lots right before bed","loi":{"vi":"Bóng đái đầy thì nửa đêm con có ngủ yên được không?","en":"With a full bladder, can you sleep well through the night?"}},
            {"vi":"Nhịn tiểu để sáng mai đi","en":"Hold urine until morning","loi":{"vi":"Buồn đi tiểu mà nhịn qua cả đêm có tốt cho bóng đái không con nhỉ?","en":"Is holding urine all night good for your bladder?"}}],
          {"vi":"Đi tiểu trước khi ngủ giúp bóng đái trống, ngủ ngon và không phải nhịn tiểu ban đêm.","en":"Using the toilet before bed keeps your bladder comfortable so you sleep well."}),
        q("s2-ur-care-tt1", "s2-urinary", 1,
          {"vi":"Giờ ra chơi của Tí như trong bảng. Tí nên làm gì?","en":"The table shows Ti at playtime. What should Ti do?"},
          {"vi":"Uống thêm nước lọc","en":"Drink some more water"},
          [{"vi":"Chờ thật khát mới uống","en":"Wait until very thirsty","loi":{"vi":"Khi ra nhiều mồ hôi mà chưa thấy khát, cơ thể đã mất nước chưa nhỉ?","en":"When you sweat a lot without feeling thirsty, has your body lost water?"}},
            {"vi":"Không uống để khỏi đi tiểu","en":"Skip water to avoid toilet","loi":{"vi":"Nếu không bù nước khi trời nắng, hai quả thận có dễ làm việc không con?","en":"Without replacing lost water in the heat, can your kidneys work well?"}}],
          {"vi":"Trời nắng ra nhiều mồ hôi làm cơ thể mất nước, nên uống thêm nước lọc dù chưa thật khát.","en":"Sweating in hot weather loses water, so drink clean water even before feeling very thirsty."},
          {"loai":"bang","cot":[{"vi":"Giờ ra chơi","en":"Playtime"},{"vi":"Tình trạng","en":"Sign"}],"hang":[[{"vi":"Trời","en":"Weather"},{"vi":"Nắng nóng","en":"Hot sun"}],[{"vi":"Mồ hôi","en":"Sweat"},{"vi":"Ra rất nhiều","en":"Sweating lots"}],[{"vi":"Cảm giác","en":"Feeling"},{"vi":"Chưa khát lắm","en":"Not thirsty"}]],"alt":{"vi":"Bảng giờ ra chơi: Thời tiết nắng nóng, mồ hôi ra rất nhiều, cảm giác chưa khát lắm.","en":"Playtime table: Hot sunny weather, sweating lots, not feeling thirsty yet."}}),
        q("s2-ur-care-tt2", "s2-urinary", 0,
          {"vi":"Lan nói: Đi vệ sinh xong, tay trông vẫn sạch cũng phải rửa. Lan nói đúng không?","en":"Lan says: After the toilet, wash your hands even if they look clean. Is Lan right?"},
          {"vi":"Đúng, mầm bệnh rất nhỏ","en":"Yes, germs are tiny"},
          [{"vi":"Sai, tay sạch khỏi rửa","en":"No, clean hands are fine","loi":{"vi":"Mắt con có nhìn thấy mầm bệnh trên tay không?","en":"Can your eyes see germs on your hands?"}},
            {"vi":"Sai, chỉ cần lau khô","en":"No, just dry them","loi":{"vi":"Lau khô thì mầm bệnh có trôi đi như khi rửa xà phòng không?","en":"Does drying wash germs away the way soap does?"}}],
          {"vi":"Mầm bệnh nhỏ quá, mắt không thấy được. Rửa tay bằng xà phòng mới trôi đi.","en":"Germs are too small to see. Washing with soap takes them away."})
      ]
    },
    {
      id: "tnxh2-bm-mua-ban", title: {"vi":"Tự nhiên và Xã hội 2 · Luyện: mua bán và chọn hàng","en":"Nature and Society 2 · Practise: shopping and choosing goods"}, goal: GOAL,
      levels: [
        lv("s2-sh-order", "Mua bán đúng thứ tự và chọn đồ cần trước", "Buying in the right order and putting needs first"),
        lv("s2-sh-select", "Xem hạn dùng, bao bì và giá trước khi mua", "Checking date, pack and price before buying")
      ],
      questions: [
        q("s2-sh-order-de1", "s2-shopping", 2,
          {"vi":"Đây là các bước khi cùng mẹ đi mua đồ. Ô trống đầu tiên là bước nào?","en":"These are the steps when shopping with Mum. Which step goes in the first box?"},
          {"vi":"Ghi món đang cần","en":"List what you need"},
          [{"vi":"Nhận hoá đơn","en":"Get the receipt","loi":{"vi":"Người bán đưa hoá đơn khi nào, trước hay sau khi trả tiền?","en":"When does the seller give a receipt, before or after you pay?"}},
            {"vi":"Xếp đồ vào túi","en":"Pack the bag","loi":{"vi":"Lúc ấy đã có món nào để xếp vào túi chưa?","en":"Is there anything to pack at that moment?"}}],
          {"vi":"Ghi món đang cần trước thì đi mua không quên và không mua thừa.","en":"If you list what you need first, you do not forget things or buy too much."},
          {"loai":"day","o":[{"vi":"…","en":"…"},{"vi":"Chọn hàng","en":"Pick items"},{"vi":"Trả tiền","en":"Pay"},{"vi":"Mang về","en":"Take home"}],"alt":{"vi":"Dãy bốn ô nối mũi tên: ô trống, Chọn hàng, Trả tiền, Mang về.","en":"Four steps: a blank box, Pick items, Pay, Take home."}}),
        q("s2-sh-order-de2", "s2-shopping", 2,
          {"vi":"Đi siêu thị cùng mẹ, Bi thấy hai món như bảng. Nên mua món nào trước?","en":"At the supermarket with Mum, Bi sees two items. Which should they buy first?"},
          {"vi":"Áo mưa vì đang cần","en":"Raincoat as it is needed"},
          [{"vi":"Bóng bay vì nhìn đẹp","en":"Balloon as it looks nice","loi":{"vi":"Giữa món đang cần dùng và món chỉ thích vì đẹp, ta ưu tiên món nào trước?","en":"Between something you need and something you just like, which comes first?"}},
            {"vi":"Mua cả hai cho đủ","en":"Buy both to be sure","loi":{"vi":"Món nào không mua hôm nay cũng chẳng sao? Con xem cột lí do nhé.","en":"Which item could wait for another day? Look at the reasons."}}],
          {"vi":"Đang mùa mưa nên áo mưa là đồ cần dùng; luôn ưu tiên món cần trước món chỉ thích.","en":"It is rainy season so the raincoat is needed; always choose needs before wants."},
          {"loai":"bang","cot":[{"vi":"Món đồ","en":"Item"},{"vi":"Lí do","en":"Reason"}],"hang":[[{"vi":"Áo mưa","en":"Raincoat"},{"vi":"Mùa mưa","en":"Rainy season"}],[{"vi":"Bóng bay","en":"Balloon"},{"vi":"Nhìn đẹp mắt","en":"Looks pretty"}]],"alt":{"vi":"Bảng hai món: Áo mưa, đang mùa mưa; Bóng bay, nhìn đẹp mắt.","en":"Table of two items: Raincoat for rainy season; Balloon because it looks pretty."}}),
        q("s2-sh-order-tt1", "s2-shopping", 0,
          {"vi":"Cùng bố vào nhà sách, Na xem bảng đồ ở nhà. Nên mua món nào?","en":"At the bookshop with Dad, Na checks the things at home. Which should they buy?"},
          {"vi":"Thước kẻ để dùng học","en":"A ruler for school"},
          [{"vi":"Hình dán vì rất thích","en":"Stickers, for fun","loi":{"vi":"Món nào không có thì ngày mai đi học sẽ khó? Con nghĩ thử nhé.","en":"Without which item would school be harder tomorrow?"}},
            {"vi":"Món nào rẻ hơn","en":"Whichever is cheaper","loi":{"vi":"Rẻ mà chưa cần dùng thì có nên mua trước không?","en":"If it is cheap but not needed, should you buy it first?"}}],
          {"vi":"Thước kẻ đã gãy nên là đồ cần cho việc học; hình dán đã có nhiều nên chưa cần mua.","en":"The ruler is broken so it is needed for school; you already have plenty of stickers."},
          {"loai":"bang","cot":[{"vi":"Món đồ","en":"Item"},{"vi":"Tình trạng","en":"Status"}],"hang":[[{"vi":"Thước kẻ","en":"Ruler"},{"vi":"Đã bị gãy","en":"Broken now"}],[{"vi":"Hình dán","en":"Stickers"},{"vi":"Đã có nhiều","en":"Have plenty"}]],"alt":{"vi":"Bảng hai món: Thước kẻ đã bị gãy; Hình dán đã có nhiều.","en":"Table of two items: Ruler is broken now; Stickers already have plenty."}}),
        q("s2-sh-order-tt2", "s2-shopping", 1,
          {"vi":"Nam xếp các bước mua đồ như hình. Nam xếp đúng chưa?","en":"Nam put the shopping steps in this order. Is Nam right?"},
          {"vi":"Sai, trả tiền rồi mới ra","en":"No, pay before going out"},
          [{"vi":"Đúng, trả tiền sau cũng được","en":"Yes, paying later is fine","loi":{"vi":"Mình có được mang hàng ra khỏi cửa siêu thị khi chưa trả tiền không con?","en":"May you carry items out of the supermarket before paying for them?"}},
            {"vi":"Sai, trả tiền rồi mới chọn","en":"No, pay before picking","loi":{"vi":"Chưa chọn món nào thì người bán tính tiền thế nào?","en":"If nothing is picked, how can the seller work out the price?"}}],
          {"vi":"Nam xếp sai: phải chọn hàng, trả tiền xong rồi mới mang hàng ra cửa.","en":"Nam is wrong: you must choose items and pay before taking them out the door."},
          {"loai":"day","o":[{"vi":"Chọn hàng","en":"Pick items"},{"vi":"Mang ra cửa","en":"Take outside"},{"vi":"Trả tiền","en":"Pay"}],"alt":{"vi":"Dãy ba ô nối mũi tên: Chọn hàng, Mang ra cửa, Trả tiền.","en":"Three-step sequence: Pick items, Take outside, Pay money."}}),
        q("s2-sh-select-de1", "s2-shopping", 1,
          {"vi":"Bây giờ là tháng 9. Hai hộp sữa cùng giá như bảng. Nên chọn hộp nào?","en":"It is September. Two milk cartons cost the same. Which one should you pick?"},
          {"vi":"Hộp B","en":"Box B"},
          [{"vi":"Hộp A","en":"Box A","loi":{"vi":"Bây giờ là tháng 9 thì mốc tháng 7 đã qua chưa con nhỉ?","en":"If it is now September, has July already passed?"}},
            {"vi":"Hộp nào cũng được","en":"Either box is fine","loi":{"vi":"Con so lại hạn dùng của cả hai hộp với tháng hiện tại xem có hộp nào quá hạn không nhé.","en":"Compare both expiry months with September: is one already past its date?"}}],
          {"vi":"Đang tháng 9 nên Hộp A (hết tháng 7) đã quá hạn; chọn Hộp B còn hạn tới tháng 11.","en":"In September, Box A (July) is expired; choose Box B, valid until November."},
          {"loai":"bang","cot":[{"vi":"Hộp sữa","en":"Milk"},{"vi":"Hạn dùng","en":"Expiry"},{"vi":"Bao bì","en":"Pack"}],"hang":[[{"vi":"Hộp A","en":"Box A"},{"vi":"Tháng 7","en":"July"},{"vi":"Nguyên","en":"Intact"}],[{"vi":"Hộp B","en":"Box B"},{"vi":"Tháng 11","en":"Nov."},{"vi":"Nguyên","en":"Intact"}]],"alt":{"vi":"Bảng hai hộp sữa vỏ nguyên: Hộp A hạn tháng 7, Hộp B hạn tháng 11.","en":"Table of two intact milk boxes: Box A expires July, Box B expires November."}}),
        q("s2-sh-select-de2", "s2-shopping", 0,
          {"vi":"Đang tháng 4. Hai gói bánh giống nhau, vỏ còn nguyên. Nên chọn gói nào?","en":"It is April. Two biscuit packs are the same and unopened. Which should you pick?"},
          {"vi":"Gói N","en":"Pack N"},
          [{"vi":"Gói M","en":"Pack M","loi":{"vi":"Bánh giống nhau, hạn giống nhau. Vậy còn khác nhau ở điều gì?","en":"Same biscuits, same date. So what is different?"}},
            {"vi":"Không chọn gói nào","en":"Pick neither pack","loi":{"vi":"Bây giờ là tháng 4 thì hạn dùng tháng 10 đã hết hạn chưa con nhỉ?","en":"If it is April, has an October expiry date passed yet?"}}],
          {"vi":"Hai gói đều còn hạn và giống nhau, nên chọn Gói N giá 18 nghìn đồng, rẻ hơn.","en":"Both packs are in date and the same, so pick Pack N at 18 000 dong. It is cheaper."},
          {"loai":"bang","cot":[{"vi":"Gói bánh","en":"Pack"},{"vi":"Hạn dùng","en":"Expiry"},{"vi":"Giá","en":"Price"}],"hang":[[{"vi":"Gói M","en":"Pack M"},{"vi":"Tháng 10","en":"Oct."},{"vi":"24 nghìn","en":"24 000"}],[{"vi":"Gói N","en":"Pack N"},{"vi":"Tháng 10","en":"Oct."},{"vi":"18 nghìn","en":"18 000"}]],"alt":{"vi":"Bảng hai gói bánh đều hạn tháng 10: Gói M giá 24 nghìn, Gói N giá 18 nghìn.","en":"Table of two biscuit packs, both dated October: Pack M costs 24 000 dong, Pack N costs 18 000 dong."}}),
        q("s2-sh-select-tt1", "s2-shopping", 2,
          {"vi":"Đang tháng 8. Hai hộp nước cam như bảng. Nên chọn hộp nào?","en":"It is August. The table shows two cartons of orange juice. Which should you pick?"},
          {"vi":"Không chọn hộp nào","en":"Neither carton"},
          [{"vi":"Chọn Hộp P","en":"Pick Box P","loi":{"vi":"Hạn dùng ổn rồi. Còn cột bao bì của hộp này ghi gì?","en":"The date is fine. What does the pack column say for this box?"}},
            {"vi":"Chọn Hộp Q","en":"Pick Box Q","loi":{"vi":"Vỏ hộp ổn rồi. Bây giờ là tháng 8, con xem lại hạn dùng nhé.","en":"The pack is fine. It is August now, so check the date again."}}],
          {"vi":"Hộp P bị hở nắp, Hộp Q hết hạn từ tháng 6. Cả hai đều không nên mua.","en":"Box P has an open lid and Box Q ran out in June. Do not buy either one."},
          {"loai":"bang","cot":[{"vi":"Hộp nước","en":"Juice"},{"vi":"Hạn dùng","en":"Expiry"},{"vi":"Bao bì","en":"Pack"}],"hang":[[{"vi":"Hộp P","en":"Box P"},{"vi":"Tháng 12","en":"Dec."},{"vi":"Hở nắp","en":"Open lid"}],[{"vi":"Hộp Q","en":"Box Q"},{"vi":"Tháng 6","en":"June"},{"vi":"Nguyên","en":"Intact"}]],"alt":{"vi":"Bảng hai hộp nước cam: Hộp P hạn tháng 12, hở nắp; Hộp Q hạn tháng 6, còn nguyên.","en":"Two juice cartons: Box P is dated December with an open lid; Box Q is dated June and intact."}}),
        q("s2-sh-select-tt2", "s2-shopping", 2,
          {"vi":"Vy chọn hộp bút chì trong bảng dù không thấy hạn dùng. Vy chọn được không?","en":"Vy picks the pencils in the table although there is no expiry date. Is that all right?"},
          {"vi":"Được, bút chì không ôi hỏng","en":"Yes, pencils do not go off"},
          [{"vi":"Không, thiếu hạn là hỏng","en":"No, no date means spoiled","loi":{"vi":"Bút chì hay thước kẻ có bị ôi thiu như sữa và bánh không con nhỉ?","en":"Do pencils or rulers spoil like milk and biscuits?"}},
            {"vi":"Không, món nào cũng cần hạn","en":"No, everything needs a date","loi":{"vi":"Con nhớ xem đồ ăn uống hay đồ dùng học tập mới cần ghi hạn dùng?","en":"Does food and drink need an expiry date, or school stationery too?"}}],
          {"vi":"Hạn dùng ghi trên đồ ăn, thức uống. Bút chì chỉ cần xem còn nguyên và giá hợp lí.","en":"Food and drink carry expiry dates. For pencils, just check the pack and the price."},
          {"loai":"bang","cot":[{"vi":"Hộp bút chì","en":"Pencil set"},{"vi":"Thông tin","en":"Details"}],"hang":[[{"vi":"Hạn dùng","en":"Expiry"},{"vi":"Không ghi","en":"None"}],[{"vi":"Bao bì","en":"Pack"},{"vi":"Còn nguyên","en":"Intact"}],[{"vi":"Giá bán","en":"Price"},{"vi":"15 nghìn","en":"15 000"}]],"alt":{"vi":"Bảng thông tin hộp bút chì: Hạn dùng không ghi, bao bì còn nguyên, giá bán 15 nghìn.","en":"Pencil set: no expiry date, pack intact, price 15 000 dong."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { tnxh2: KL.tnxh2BaiMoi4Drills };
})(typeof window === 'undefined' ? globalThis : window);
