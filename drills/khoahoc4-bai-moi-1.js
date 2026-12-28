/* Bộ luyện Khoa học 4 cho các bài mới, phần 1: 2 kĩ năng, mỗi kĩ năng 4 câu (de1, de2 hiểu và dùng; tt1, tt2 đời thực, đổi một điều).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s4-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop45-bai-moi-1.test.js.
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
    var kind = /Nhận xét nào đúng|ghi chưa đúng/.test(prompt.vi) ? 'find-error' : /Nếu /.test(prompt.vi) ? 'what-if' : /-tt\d$/.test(id) ? 'real-world' : /\d/.test(right.vi) ? 'compute' : 'explain';
    var x = { id: id, type: 'mcq', kind: kind, level: id.replace(/-(de|tt)\d$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 4 }; }
  var GOAL = { vi: 'Mỗi kĩ năng 4 câu: hiểu, dùng, gặp ngoài đời và đổi một điều.', en: 'Four questions per skill: understand, use, real life, and change one thing.' };

  KL.khoahoc4BaiMoi1Drills = [
    {
      id: "khoahoc4-bm-am-thanh", title: {"vi":"Khoa học 4 · Âm thanh","en":"Science 4 · Sound"}, goal: GOAL,
      levels: [
        lv("s4-so-vibrate", "Vật rung thì phát ra tiếng", "Shaking things make sound"),
        lv("s4-so-travel", "Âm thanh đi tới tai", "How sound reaches your ears")
      ],
      questions: [
        q("s4-so-vibrate-de1", "s4-sound", 1,
          {"vi":"Ba bạn gẩy đầu thước nhựa thò ra ngoài mép bàn rồi ghi lại vào bảng. Xếp tiếng kêu từ to tới nhỏ thế nào?","en":"Three children flick a plastic ruler over a desk edge and fill in the table. Put the sounds in order from loud to soft."},
          {"vi":"Bình, An, Chi","en":"Binh, An, Chi"},
          [{"vi":"An, Bình, Chi","en":"An, Binh, Chi","loi":{"vi":"Con so độ rung trong hàng của An và của Bình. Đầu thước của ai rung mạnh hơn?","en":"Compare the shaking in An’s row and Binh’s row. Whose ruler tip shakes more?"}},
            {"vi":"Chi, An, Bình","en":"Chi, An, Binh","loi":{"vi":"Đây là xếp ngược lại, từ nhỏ tới to. Con đọc lại đề xem cần bắt đầu từ tiếng nào.","en":"This is the other way round, from soft to loud. Check which sound the question starts with."}},
            {"vi":"Bình, Chi, An","en":"Binh, Chi, An","loi":{"vi":"Con so hàng của An với hàng của Chi. Đầu thước nào rung ít hơn?","en":"Compare An’s row with Chi’s row. Which ruler tip shakes less?"}}],
          {"vi":"Vật rung càng mạnh thì tiếng càng to. Thước của Bình rung mạnh nhất, rồi tới An, thước của Chi rung ít nhất.","en":"The more a thing shakes, the louder it is. Binh’s ruler shakes most, then An’s, and Chi’s shakes least."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Child"},{"vi":"Đầu thước rung","en":"Ruler tip shakes"}],"hang":[[{"vi":"An","en":"An"},{"vi":"Rung vừa","en":"Medium"}],[{"vi":"Bình","en":"Binh"},{"vi":"Rung mạnh","en":"A lot"}],[{"vi":"Chi","en":"Chi"},{"vi":"Rung rất ít","en":"Very little"}]],"alt":{"vi":"Bảng độ rung của đầu thước: An rung vừa, Bình rung mạnh, Chi rung rất ít.","en":"Table of how much the ruler tip shakes: An medium, Binh a lot, Chi very little."}}),
        q("s4-so-vibrate-de2", "s4-sound", 3,
          {"vi":"Bảng ghi bốn nguồn âm quen thuộc và bộ phận một bạn cho là rung để tạo ra tiếng. Nguồn âm nào ghi chưa đúng bộ phận rung?","en":"The table lists four sound sources and the part a student thinks vibrates to make sound. Which row lists the wrong vibrating part?"},
          {"vi":"Cái loa","en":"Speaker"},
          [{"vi":"Cái chuông","en":"Bell","loi":{"vi":"Khi gõ chuông, nếu đặt nhẹ ngón tay lên thành chuông ta sẽ cảm thấy rung rõ rệt. Hãy kiểm tra lại các hàng khác trong bảng.","en":"Touching a ringing bell wall lets you feel a clear vibration. Check the other rows in the table."}},
            {"vi":"Kèn lá","en":"Leaf horn","loi":{"vi":"Khi thổi kèn lá, luồng hơi làm mép lá rung nhanh tạo nên tiếng kêu. So sánh lại với bộ phận được ghi ở các nguồn âm khác.","en":"Blowing a leaf horn makes the leaf edge vibrate to produce sound. Compare the parts listed for the other sources."}},
            {"vi":"Cốc gõ thìa","en":"Tapped cup","loi":{"vi":"Gõ nhẹ thìa vào cốc làm thành cốc rung và phát ra tiếng leng keng. Hãy rà xem bộ phận nào trong bảng thực ra đứng yên.","en":"Tapping a cup makes its wall vibrate and chime. Look for the listed part that actually stays still."}}],
          {"vi":"Ở cái loa, bộ phận rung tạo ra âm thanh là màng loa chứ không phải dây cắm điện. Ba nguồn âm còn lại đều ghi đúng bộ phận rung.","en":"In a speaker, the speaker cone vibrates to make sound, not the power cord. The other three rows name the true vibrating part."},
          {"loai":"bang","cot":[{"vi":"Nguồn âm","en":"Sound source"},{"vi":"Bộ phận ghi","en":"Part listed"}],"hang":[[{"vi":"Cái chuông","en":"Bell"},{"vi":"Thành chuông","en":"Bell wall"}],[{"vi":"Cái loa","en":"Speaker"},{"vi":"Dây cắm điện","en":"Power cord"}],[{"vi":"Kèn lá","en":"Leaf horn"},{"vi":"Mép lá thổi","en":"Leaf edge"}],[{"vi":"Cốc gõ thìa","en":"Tapped cup"},{"vi":"Thành cốc","en":"Cup wall"}]],"alt":{"vi":"Bảng bốn nguồn âm và bộ phận ghi: Cái chuông thành chuông; Cái loa dây cắm điện; Kèn lá mép lá thổi; Cốc gõ thìa thành cốc.","en":"Table of four sources and listed parts: Bell bell wall; Speaker power cord; Leaf horn leaf edge; Tapped cup cup wall."}}),
        q("s4-so-vibrate-tt1", "s4-sound", 0,
          {"vi":"Gõ chuông một lần rồi để yên. Tiếng ngân nhỏ dần rồi tắt hẳn, dù không ai chạm vào chuông. Vì sao?","en":"A bell is struck once and left alone. The ringing gets softer, then stops, though no one touches the bell. Why?"},
          {"vi":"Thành chuông rung yếu dần rồi dừng lại","en":"The bell wall shakes less and less, then stops"},
          [{"vi":"Tiếng chuông bay đi xa hết khỏi chuông","en":"All the sound has flown away from the bell","loi":{"vi":"Nếu chuông vẫn rung mạnh thì tiếng mới có tắt không? Con nghĩ về thành chuông.","en":"If the bell were still shaking hard, would the sound stop? Think about the bell wall."}},
            {"vi":"Chuông chỉ rung đúng lúc dùi chạm vào","en":"The bell shakes only while the striker touches it","loi":{"vi":"Dùi rời ra rồi mà chuông vẫn còn ngân một lúc. Lúc ấy thành chuông thế nào?","en":"The bell rings on after the striker has left. What is the bell wall doing then?"}},
            {"vi":"Tai nghe mãi một tiếng nên hết nghe được","en":"Ears stop hearing a sound that goes on","loi":{"vi":"Người vừa mới bước tới cũng không nghe thấy tiếng chuông nữa. Con tìm nguyên nhân ở cái chuông.","en":"Someone who has just arrived cannot hear it either. Look for the cause in the bell."}}],
          {"vi":"Vật rung mạnh thì tiếng to, rung yếu thì tiếng nhỏ. Thành chuông rung yếu dần nên tiếng nhỏ dần, hết rung thì hết tiếng.","en":"Strong shaking is loud and weak shaking is soft. The bell wall shakes less and less, so the ringing fades; no shaking, no sound."}),
        q("s4-so-vibrate-tt2", "s4-sound", 2,
          {"vi":"Bảo gõ nhẹ vào bát thép đang đựng nước. Bát kêu «keng» và mặt nước gợn lăn tăn, dù bát vẫn đứng yên một chỗ. Mặt nước gợn cho biết điều gì?","en":"Bao gently taps a steel bowl of water. The bowl rings and tiny ripples appear, though the bowl stays in place. What do the ripples show?"},
          {"vi":"Thành bát đang rung và làm nước rung theo","en":"The bowl wall is shaking and shakes the water"},
          [{"vi":"Tiếng kêu tạo ra gió thổi vào mặt nước","en":"The ringing makes a wind that blows the water","loi":{"vi":"Tiếng kêu không phải là gió. Con xem nước đang chạm vào vật nào.","en":"A sound is not a wind. Look at what the water is touching."}},
            {"vi":"Nước tự rung trước rồi bát mới kêu theo","en":"The water shook first, then the bowl rang","loi":{"vi":"Bảo gõ vào nước hay gõ vào bát? Con xếp lại việc nào xảy ra trước.","en":"Did Bao tap the water or the bowl? Put the events in order."}},
            {"vi":"Bát đứng yên nên chỉ có nước phát ra tiếng","en":"The bowl is still, so only the water makes sound","loi":{"vi":"Bát không dời chỗ, nhưng chạm nhẹ vào thành bát lúc đang kêu thì tay thấy gì?","en":"The bowl does not move away, but what would a finger feel on its wall while it rings?"}}],
          {"vi":"Vật phát ra tiếng thì đang rung, có khi rung nhỏ tới mức mắt không thấy. Nước chạm vào thành bát nên rung theo và gợn lên.","en":"Anything making a sound is shaking, sometimes too little to see. The water touches the bowl wall, so it shakes too and ripples."}),
        q("s4-so-travel-de1", "s4-sound", 2,
          {"vi":"Biểu đồ cho biết khoảng cách từ bốn bạn đứng ngoài sân tới chiếc chuông đang reo. Bạn nào nghe tiếng chuông to nhất và bạn nào nghe nhỏ nhất?","en":"The chart shows each child’s distance across the yard from a ringing bell. Who hears it loudest and who hears it softest?"},
          {"vi":"An nghe to nhất, Chi nghe nhỏ nhất","en":"An hears loudest, Chi hears softest"},
          [{"vi":"Chi nghe to nhất, An nghe nhỏ nhất","en":"Chi hears loudest, An hears softest","loi":{"vi":"Cách này đảo ngược ảnh hưởng của khoảng cách. Khi đứng càng xa nguồn âm thì con nghe tiếng càng to hay càng nhỏ?","en":"This reverses the effect of distance. As you move further from a sound source, does it sound louder or softer?"}},
            {"vi":"Bình nghe to nhất, Lan nghe nhỏ nhất","en":"Binh hears loudest, Lan hears softest","loi":{"vi":"Hãy đối chiếu chiều cao cả bốn cột trên biểu đồ để tìm người đứng gần chuông nhất và xa chuông nhất.","en":"Compare the heights of all four bars to find the closest and furthest child from the bell."}},
            {"vi":"Cả bốn bạn đều nghe tiếng to như nhau","en":"All four hear the exact same loudness","loi":{"vi":"Âm thanh lan ra xa có giữ nguyên độ to không? Thử nhớ lại lúc con đứng sát sân khấu so với đứng cuối sân trường.","en":"Does sound stay equally loud as it spreads further? Recall standing near a stage versus at the back of the yard."}}],
          {"vi":"Càng gần nguồn âm nghe càng to, càng xa nghe càng nhỏ. An gần nhất (10 m) nên nghe to nhất; Chi xa nhất (50 m) nên nghe nhỏ nhất.","en":"Closer means louder and further means softer. An is closest (10 m) so hears loudest; Chi is furthest (50 m) so hears softest."},
          {"loai":"cot","donVi":{"vi":"m","en":"m"},"vach":10,"cot":[{"so":10,"nhan":{"vi":"An","en":"An"}},{"so":30,"nhan":{"vi":"Bình","en":"Binh"}},{"so":50,"nhan":{"vi":"Chi","en":"Chi"}},{"so":20,"nhan":{"vi":"Lan","en":"Lan"}}],"alt":{"vi":"Biểu đồ cột khoảng cách tới chuông (đơn vị m, mỗi vạch 10 m): An 10 m, Bình 30 m, Chi 50 m, Lan 20 m.","en":"Bar chart of distance to the bell (in m, 10 m per tick): An 10 m, Binh 30 m, Chi 50 m, Lan 20 m."}}),
        q("s4-so-travel-de2", "s4-sound", 0,
          {"vi":"Bảng ghi cách bốn bạn nghe nhạc bằng tai nghe. Bạn nào giữ gìn tai tốt nhất?","en":"The table shows how four children listen to music with earphones. Who takes the best care of their ears?"},
          {"vi":"Bạn Bình","en":"Binh"},
          [{"vi":"Bạn An","en":"An","loi":{"vi":"Tiếng to dễ hại tai, nghe càng lâu càng hại. Con xem lại cả hai cột ở hàng của An.","en":"Loud sound can harm ears, and more so over a long time. Check both columns in An’s row."}},
            {"vi":"Bạn Chi","en":"Chi","loi":{"vi":"Chi nghe ngắn, nhưng con xem lại cột âm lượng ở hàng này.","en":"Chi listens for a short time, but check the volume column in this row."}},
            {"vi":"Bạn Lan","en":"Lan","loi":{"vi":"Lan vặn vừa, nhưng tai cũng cần được nghỉ. Con xem cột thời gian.","en":"Lan keeps the volume medium, but ears need rest too. Check the time column."}}],
          {"vi":"Bình vừa vặn nhỏ, vừa cho tai nghỉ sau 20 phút. Tiếng càng to và nghe càng lâu thì càng dễ hại tai.","en":"Binh keeps the volume low and rests after 20 minutes. The louder the sound and the longer you listen, the more it can harm your ears."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Child"},{"vi":"Âm lượng","en":"Volume"},{"vi":"Thời gian","en":"Time"}],"hang":[[{"vi":"An","en":"An"},{"vi":"To","en":"Loud"},{"vi":"2 giờ liền","en":"2 h, no rest"}],[{"vi":"Bình","en":"Binh"},{"vi":"Nhỏ","en":"Low"},{"vi":"20 phút, nghỉ","en":"20 min, rest"}],[{"vi":"Chi","en":"Chi"},{"vi":"To","en":"Loud"},{"vi":"20 phút, nghỉ","en":"20 min, rest"}],[{"vi":"Lan","en":"Lan"},{"vi":"Vừa","en":"Medium"},{"vi":"2 giờ liền","en":"2 h, no rest"}]],"alt":{"vi":"Bảng nghe nhạc bằng tai nghe: An để to, 2 giờ liền; Bình để nhỏ, 20 phút rồi nghỉ; Chi để to, 20 phút rồi nghỉ; Lan để vừa, 2 giờ liền.","en":"Table of listening with earphones: An loud, 2 hours without rest; Binh low, 20 minutes then rest; Chi loud, 20 minutes then rest; Lan medium, 2 hours without rest."}}),
        q("s4-so-travel-tt1", "s4-sound", 3,
          {"vi":"Trong lớp học đóng kín cửa, không có gió thổi, các bạn vẫn nghe tiếng trống tập ở phòng nhạc bên cạnh vọng sang nho nhỏ. Vì sao vẫn nghe thấy?","en":"Inside a closed classroom with no wind, the children still faintly hear drums from the music room next door. Why can they still hear it?"},
          {"vi":"Âm thanh truyền qua tường, cửa và không khí yên","en":"Sound travels through wall, door, and still air"},
          [{"vi":"Tường chặn hết tiếng, chỉ có gió mang tiếng vào","en":"Walls block all sound; only wind brings it in","loi":{"vi":"Trong phòng đang đóng kín và không có gió, nhưng tiếng trống vẫn tới tai. Hãy nhớ các môi trường âm thanh có thể đi qua.","en":"The room is shut with no wind, yet the drumbeat still arrives. Recall which materials sound can travel through."}},
            {"vi":"Không khí đứng yên không thể truyền âm thanh","en":"Still air cannot carry any sound at all","loi":{"vi":"Trong phòng yên lặng không có quạt hay gió, ta vẫn nói chuyện và nghe rõ nhau. Không khí đứng yên vẫn truyền âm tốt.","en":"In a quiet, windless room, people still talk and hear each other clearly. Still air carries sound well."}},
            {"vi":"Vật rắn như cửa gỗ làm âm thanh tắt hẳn luôn","en":"Solid wood doors make sound vanish completely","loi":{"vi":"Cửa và tường chỉ làm tiếng nhỏ bớt đi chứ không chặn hết hoàn toàn. Thử nghĩ xem âm thanh có đi qua vật rắn được không.","en":"Doors and walls soften sound rather than blocking it completely. Think whether sound can pass through solids."}}],
          {"vi":"Âm thanh truyền được qua không khí đứng yên lẫn vật rắn như tường và cửa gỗ; tường và cửa chỉ làm tiếng nhỏ bớt chứ không chặn hết.","en":"Sound travels through both still air and solids like walls and wood doors; walls and doors soften it without blocking it all."}),
        q("s4-so-travel-tt2", "s4-sound", 1,
          {"vi":"Chiếc loa trong phòng học mở nhạc vừa phải, cửa mở nên Nam đứng ngoài hành lang cách 4 m nghe khá rõ. Nếu Nam đi lùi ra cách 12 m và đóng cửa gỗ lại, tiếng nhạc Nam nghe sẽ đổi thế nào?","en":"A classroom speaker plays moderate music with the door open, so Nam hears it clearly 4 m away. If Nam walks to 12 m away and shuts the wooden door, how does the music sound?"},
          {"vi":"Nhỏ đi rõ rệt nhưng vẫn có thể nghe khẽ","en":"Much softer, yet may still be heard faintly"},
          [{"vi":"Tắt hẳn hoàn toàn vì cửa gỗ chặn hết âm","en":"Stops completely as wood blocks all sound","loi":{"vi":"Cửa gỗ làm âm thanh yếu đi nhưng vật rắn vẫn truyền được một phần âm thanh. Không nên coi cửa gỗ chặn hết mọi tiếng động.","en":"A wooden door weakens sound, yet solids still pass some sound through. Do not assume wood blocks every sound."}},
            {"vi":"To hơn trước vì đi xa âm thanh vang rộng","en":"Louder than before as sound spreads wider","loi":{"vi":"Khi âm thanh lan ra càng xa, độ to ở tai người nghe tăng lên hay giảm xuống? Thử liên hệ lúc đi xa dần chiếc loa.","en":"As sound spreads further out, does it sound louder or softer at your ears? Picture walking away from a speaker."}},
            {"vi":"Giữ nguyên độ to vì loa không vặn nhỏ lại","en":"Stays just as loud as the speaker is unchanged","loi":{"vi":"Loa không đổi nhưng khoảng cách tăng lên và có thêm cửa gỗ chắn bớt. Cả hai điều đó đều ảnh hưởng đến độ to khi nghe.","en":"The speaker stayed the same, yet distance increased and a wooden door is now in between. Both affect loudness."}}],
          {"vi":"Đứng xa hơn (từ 4 m ra 12 m) và đóng cửa gỗ đều làm âm thanh nhỏ đi rõ rệt, nhưng cửa chỉ giảm bớt chứ không chặn hết nên vẫn có thể nghe khẽ.","en":"Moving further (4 m to 12 m) and shutting the wooden door both make the sound much softer, though the door does not block it completely."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { khoahoc4: KL.khoahoc4BaiMoi1Drills };
})(typeof window === 'undefined' ? globalThis : window);
