/* Bộ luyện Khoa học 4 cho các bài mới, phần 8: 2 kĩ năng, mỗi kĩ năng 4 câu thêm (de3, de4 hiểu và dùng; tt3, tt4 đời thực, đổi một điều), tiếp theo phần 1.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s4-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop45-bai-moi-6.test.js.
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

  KL.khoahoc4BaiMoi6Drills = [
    {
      id: "khoahoc4-bm-am-thanh-2", title: {"vi":"Khoa học 4 · Âm thanh (thêm)","en":"Science 4 · Sound (more)"}, goal: GOAL,
      levels: [
        lv("s4-so-vibrate", "Vật rung thì phát ra tiếng", "Shaking things make sound"),
        lv("s4-so-travel", "Âm thanh đi tới tai", "How sound reaches your ears")
      ],
      questions: [
        q("s4-so-vibrate-de3", "s4-sound", 1,
          {"vi":"Bảng ghi ba lần gõ mặt trống có rắc hạt đậu. Lần thứ tư, đậu nảy cao hơn lần gõ vừa nhưng thấp hơn lần gõ mạnh. Tiếng trống lần thứ tư thế nào?","en":"The table records three taps on a drum sprinkled with beans. On the fourth tap, the beans hop higher than for the medium tap but lower than for the hard tap. How does the fourth tap sound?"},
          {"vi":"To hơn gõ vừa, nhỏ hơn gõ mạnh","en":"Louder than medium, softer than hard"},
          [{"vi":"To hơn cả lần gõ mạnh","en":"Louder than the hard tap","loi":{"vi":"Đậu nảy lần này có cao bằng lần gõ mạnh không?","en":"Did the beans hop as high as for the hard tap?"}},
            {"vi":"Nhỏ hơn lần gõ vừa, to hơn gõ nhẹ","en":"Softer than medium, louder than light","loi":{"vi":"Con xem hai cột trong bảng cùng tăng hay ngược chiều nhau.","en":"Do the two columns in the table rise together or go opposite ways?"}},
            {"vi":"Vẫn to như lần gõ vừa","en":"Just as loud as the medium tap","loi":{"vi":"Đậu nảy khác nhau cho biết mặt trống rung khác nhau. Vậy tiếng thì sao?","en":"A different hop means the drum shook differently. So what about the sound?"}}],
          {"vi":"Đậu nảy càng cao là mặt trống rung càng mạnh, tiếng càng to. Độ nảy nằm giữa hai lần thì độ to cũng nằm giữa.","en":"The higher the beans hop, the harder the drum shakes and the louder it sounds. The hop is in between, so the loudness is too."},
          {"loai":"bang","cot":[{"vi":"Cách gõ","en":"Tap"},{"vi":"Hạt đậu","en":"Beans"},{"vi":"Tiếng","en":"Sound"}],"hang":[[{"vi":"Nhẹ","en":"Light"},{"vi":"Nảy thấp","en":"Low hop"},{"vi":"Nhỏ","en":"Soft"}],[{"vi":"Vừa","en":"Medium"},{"vi":"Nảy vừa","en":"Mid hop"},{"vi":"Vừa","en":"Medium"}],[{"vi":"Mạnh","en":"Hard"},{"vi":"Nảy cao","en":"High hop"},{"vi":"To","en":"Loud"}]],"alt":{"vi":"Bảng thí nghiệm gõ trống: gõ nhẹ hạt đậu nảy thấp tiếng nhỏ; gõ vừa nảy vừa tiếng vừa; gõ mạnh nảy cao tiếng to.","en":"Drum experiment table: light tap gives low hop and soft sound; medium gives mid hop and medium sound; hard gives high hop and loud sound."}}),
        q("s4-so-vibrate-de4", "s4-sound", 3,
          {"vi":"Chiếc cốc sứ vừa được gõ nhẹ, đang ngân khẽ mà mắt không thấy nó nhúc nhích. Bảng ghi bốn cách thử. Cách nào cho biết thành cốc có rung hay không?","en":"A china cup has just been tapped. It rings softly but does not seem to move. The table lists four tests. Which one shows whether the cup is shaking?"},
          {"vi":"Cách 1","en":"Way 1"},
          [{"vi":"Cách 2","en":"Way 2","loi":{"vi":"Lùi ra xa thì tiếng nghe nhỏ đi. Có biết thêm gì về thành cốc không?","en":"Farther away it sounds softer. Do you learn anything about the side of the cup?"}},
            {"vi":"Cách 3","en":"Way 3","loi":{"vi":"Mắt vẫn khó thấy những rung động rất nhỏ. Con còn giác quan nào khác?","en":"Tiny shaking is still hard to see. Which other sense could help?"}},
            {"vi":"Cách 4","en":"Way 4","loi":{"vi":"Cốc đang rung và cốc đứng yên có nặng khác nhau không?","en":"Does a shaking cup weigh more or less than a still one?"}}],
          {"vi":"Chạm nhẹ đầu ngón tay thì thấy thành cốc rung, dù mắt không nhìn ra.","en":"A light fingertip touch lets you feel the side of the cup shaking, even if you cannot see it."},
          {"loai":"bang","cot":[{"vi":"Cách thử","en":"Test"},{"vi":"Việc làm","en":"Action"}],"hang":[[{"vi":"Cách 1","en":"Way 1"},{"vi":"Chạm nhẹ tay","en":"Touch lightly"}],[{"vi":"Cách 2","en":"Way 2"},{"vi":"Lùi ra xa 3 m","en":"Step back 3 m"}],[{"vi":"Cách 3","en":"Way 3"},{"vi":"Soi đèn pin","en":"Shine a torch"}],[{"vi":"Cách 4","en":"Way 4"},{"vi":"Đặt lên cân","en":"Weigh the cup"}]],"alt":{"vi":"Bảng bốn cách thử: cách 1 chạm nhẹ tay, cách 2 lùi ra xa 3 m, cách 3 soi đèn pin, cách 4 đặt lên cân.","en":"Table of four tests: way 1 touch lightly, way 2 step back 3 m, way 3 shine a torch, way 4 weigh the cup."}}),
        q("s4-so-vibrate-tt3", "s4-sound", 0,
          {"vi":"Trong giờ âm nhạc, chiếc chiêng vừa được đánh vẫn còn ngân. Muốn tiếng tắt ngay thì làm thế nào?","en":"In a music lesson, a gong has just been struck and is still ringing. How can you stop the sound at once?"},
          {"vi":"Áp bàn tay giữ mặt chiêng","en":"Hold the gong with a flat hand"},
          [{"vi":"Cất dùi đánh chiêng ra xa","en":"Put the mallet far away","loi":{"vi":"Lúc này dùi đã rời chiêng rồi mà tiếng vẫn còn. Cái gì đang rung?","en":"The mallet has already left, yet the sound goes on. What is shaking?"}},
            {"vi":"Treo chiêng lên cao hơn","en":"Hang the gong higher up","loi":{"vi":"Lên cao thì mặt chiêng có ngừng rung không?","en":"Does the gong stop shaking when it hangs higher?"}},
            {"vi":"Gõ thêm một tiếng thật nhẹ","en":"Give it one very light tap","loi":{"vi":"Gõ thêm thì mặt chiêng rung tiếp hay dừng lại?","en":"Does another tap make the gong go on shaking or stop?"}}],
          {"vi":"Tiếng còn là vì mặt chiêng còn rung. Áp tay giữ thì mặt chiêng ngừng rung và tiếng tắt.","en":"It still rings because it is still shaking. Holding it stops the shaking, so the sound stops."}),
        q("s4-so-vibrate-tt4", "s4-sound", 2,
          {"vi":"Mặt trống để trần, gõ một cái thì kêu to. Nếu phủ chiếc khăn dày lên mặt trống rồi gõ mạnh y như cũ, tiếng trống đổi thế nào?","en":"A bare drum gives a loud sound when tapped. If a thick towel is laid on the drum and it is tapped just as hard, how does the sound change?"},
          {"vi":"Nhỏ hơn, vì mặt trống rung ít đi","en":"Softer, as the drum shakes less"},
          [{"vi":"To hơn, vì có thêm chiếc khăn rung","en":"Louder, as the towel shakes too","loi":{"vi":"Khăn mềm và nặng nằm trên mặt trống. Mặt trống dễ rung hơn hay khó rung hơn?","en":"A soft, heavy towel lies on the drum. Is it easier or harder for the drum to shake?"}},
            {"vi":"Như cũ, vì vẫn gõ mạnh như thế","en":"The same, as the tap is just as hard","loi":{"vi":"Tiếng to hay nhỏ còn tuỳ mặt trống rung được bao nhiêu. Khăn có cản nó không?","en":"Loudness depends on how much the drum can shake. Does the towel get in the way?"}},
            {"vi":"Vẫn to như cũ nhưng đi chậm hơn","en":"As loud as before, but slower","loi":{"vi":"Con nghĩ tới mặt trống trước: khi bị khăn đè, nó rung mạnh như cũ không?","en":"Think of the drum first: with a towel on it, does it shake as hard as before?"}}],
          {"vi":"Khăn đè lên làm mặt trống rung yếu đi, nên tiếng nhỏ hơn dù gõ mạnh như cũ.","en":"The towel weighs on the drum so it shakes less. The sound is softer even though the tap is just as hard."}),
        q("s4-so-travel-de3", "s4-sound", 2,
          {"vi":"Biểu đồ ghi chỗ ngồi của ba bạn cách cô giáo bao xa. Cô nói không dùng loa. Mai nghe tiếng cô nhỏ hơn Hà nghe nhưng to hơn Tuấn nghe. Mai có thể ngồi cách cô bao xa?","en":"The bar chart shows how far three pupils sit from the teacher, who speaks without a microphone. Mai hears a softer voice than Ha does, but a louder one than Tuan does. How far away could Mai be?"},
          {"vi":"9 m","en":"9 m"},
          [{"vi":"3 m","en":"3 m","loi":{"vi":"Chỗ này gần cô hơn Hà. Vậy nghe to hơn hay nhỏ hơn Hà?","en":"This is nearer than Ha. Would it sound louder or softer than for Ha?"}},
            {"vi":"13 m","en":"13 m","loi":{"vi":"Con so chỗ này với chỗ của Tuấn: gần cô hơn hay xa hơn?","en":"Compare this with Tuan’s seat: nearer to the teacher or farther?"}},
            {"vi":"18 m","en":"18 m","loi":{"vi":"Con tìm cột của Hà và cột của Tuấn. Chỗ của Mai nằm đâu so với hai cột đó?","en":"Find the bars for Ha and Tuan. Where does Mai’s seat fit next to those two?"}}],
          {"vi":"Càng xa nghe càng nhỏ. Mai xa hơn Hà (6 m) nhưng gần hơn Tuấn (12 m), nên chỉ 9 m là hợp.","en":"The farther away, the softer the voice. Mai is farther than Ha (6 m) but nearer than Tuan (12 m), so only 9 m fits."},
          {"loai":"cot","donVi":{"vi":"m","en":"m"},"vach":3,"cot":[{"so":12,"nhan":{"vi":"Tuấn","en":"Tuan"}},{"so":6,"nhan":{"vi":"Hà","en":"Ha"}},{"so":15,"nhan":{"vi":"Nam","en":"Nam"}}],"alt":{"vi":"Biểu đồ cột khoảng cách tới cô giáo: Tuấn 12 m, Hà 6 m, Nam 15 m.","en":"Bar chart of distance to the teacher: Tuan 12 m, Ha 6 m, Nam 15 m."}}),
        q("s4-so-travel-de4", "s4-sound", 0,
          {"vi":"Nhóm bạn muốn biết đứng gần hay đứng xa thì nghe chuông to hơn. Bảng ghi bốn cách thử, mỗi cách gõ chuông hai lần. Cách nào so sánh công bằng?","en":"A group wants to know if a bell sounds louder near or far. The table shows four tests, each with two taps. Which is a fair test?"},
          {"vi":"Cách A","en":"Test A"},
          [{"vi":"Cách B","en":"Test B","loi":{"vi":"Nếu hai lần nghe khác nhau, con có chắc là do chỗ đứng không?","en":"If the two taps sound different, can you be sure it is because of the distance?"}},
            {"vi":"Cách C","en":"Test C","loi":{"vi":"Nhóm muốn so gần với xa. Ở đây có chỗ gần và chỗ xa chưa?","en":"The group wants to compare near and far. Are there a near and a far place here?"}},
            {"vi":"Cách D","en":"Test D","loi":{"vi":"Ở đây điều gì thay đổi giữa hai lần? Có phải điều nhóm muốn biết không?","en":"What changes between the two taps here? Is it what the group wants to know?"}}],
          {"vi":"Muốn biết ảnh hưởng của chỗ đứng thì chỉ đổi chỗ đứng (2 m, 8 m), còn gõ mạnh như nhau. Đó là cách A.","en":"To see what distance does, change only the distance (2 m, 8 m) and keep the tap the same. That is test A."},
          {"loai":"bang","cot":[{"vi":"Cách","en":"Test"},{"vi":"Lực gõ","en":"Tap"},{"vi":"Chỗ đứng","en":"Distance"}],"hang":[["A",{"vi":"Như nhau","en":"Same"},"2 m, 8 m"],["B",{"vi":"Khác nhau","en":"Different"},"2 m, 8 m"],["C",{"vi":"Như nhau","en":"Same"},"2 m, 2 m"],["D",{"vi":"Khác nhau","en":"Different"},"2 m, 2 m"]],"alt":{"vi":"Bảng bốn cách thử: A gõ như nhau, đứng 2 m và 8 m; B gõ khác nhau, đứng 2 m và 8 m; C gõ như nhau, đều đứng 2 m; D gõ khác nhau, đều đứng 2 m.","en":"Table of four tests: A same tap, at 2 m and 8 m; B different taps, at 2 m and 8 m; C same tap, both at 2 m; D different taps, both at 2 m."}}),
        q("s4-so-travel-tt3", "s4-sound", 3,
          {"vi":"Ngoài đường có tiếng máy khoan ồn trong lúc con đang học. Cách nào làm phòng bớt ồn mà vẫn tốt cho tai?","en":"A noisy drill is working in the street while you study. What makes the room quieter and is good for your ears?"},
          {"vi":"Đóng cửa sổ và kéo rèm dày","en":"Shut the window and draw thick curtains"},
          [{"vi":"Mở nhạc to hơn tiếng khoan","en":"Play music louder than the drill","loi":{"vi":"Bây giờ tai phải nghe mấy tiếng to cùng lúc?","en":"How many loud sounds do your ears have to hear now?"}},
            {"vi":"Mở rộng cửa sổ cho tiếng ồn thoát ra","en":"Open the window wide to let the noise out","loi":{"vi":"Tiếng ồn từ đâu tới? Mở rộng cửa thì đường đi của nó dễ hơn hay khó hơn?","en":"Where does the noise come from? Is it easier or harder for it to get in now?"}},
            {"vi":"Kê bàn học sát cửa sổ hơn","en":"Move the desk closer to the window","loi":{"vi":"Gần nguồn âm hơn thì nghe to hơn hay nhỏ hơn?","en":"Nearer to the source, does it sound louder or softer?"}}],
          {"vi":"Cửa kính và rèm dày cản bớt tiếng từ ngoài vào, nên trong phòng nghe nhỏ hơn.","en":"Window glass and thick curtains hold back some of the sound from outside, so the room is quieter."}),
        q("s4-so-travel-tt4", "s4-sound", 1,
          {"vi":"Hai bạn nói chuyện qua hai cốc giấy nối bằng sợi dây kéo căng, nghe rất rõ. Nếu một bạn thứ ba nắm chặt giữa sợi dây thì tiếng nghe trong cốc đổi thế nào?","en":"Two friends talk through paper cups joined by a tight string and hear well. If a third friend grips the middle of the string firmly, how does the sound in the cup change?"},
          {"vi":"Nhỏ hẳn đi, vì tay cản sự rung","en":"Much softer, as the hand stops the shaking"},
          [{"vi":"To hơn, vì dây được giữ chắc hơn","en":"Louder, as the string is held firmly","loi":{"vi":"Con nhớ lại: đặt tay lên mặt trống đang kêu thì tiếng thế nào?","en":"Remember: what happens to a ringing drum when you put your hand on it?"}},
            {"vi":"Như cũ, vì dây vẫn còn căng","en":"The same, as the string is still tight","loi":{"vi":"Dây căng, nhưng sự rung có đi qua được chỗ bàn tay nắm không?","en":"The string is tight, but can the shaking get past the hand?"}},
            {"vi":"To hơn, vì tiếng đi đoạn ngắn hơn","en":"Louder, as the sound goes a shorter way","loi":{"vi":"Tiếng cần đi từ cốc này tới tận cốc kia. Quãng ấy có ngắn lại không?","en":"The sound must go all the way from cup to cup. Has that way become shorter?"}}],
          {"vi":"Tiếng đi theo dây nhờ dây rung. Bàn tay nắm chặt cản sự rung ở giữa đường, nên cốc bên kia nghe nhỏ hẳn.","en":"The sound travels because the string shakes. The gripping hand stops most of the shaking halfway, so the other cup gets much less sound."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { khoahoc4: KL.khoahoc4BaiMoi6Drills };
})(typeof window === 'undefined' ? globalThis : window);
