/* Bộ luyện Khoa học 4 tìm chỗ nhầm và đổi một dữ kiện, phần 2: 8 kĩ năng, mỗi kĩ năng 4 câu (tt5, tt7: bài làm của bạn đúng chưa, nhầm ở đâu; tt6, tt8: đổi một điều thì điều gì đổi theo).
 * Gemini soạn dữ liệu, Claude đọc và làm lại từng câu, viết lại lời và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s4-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-khoahoc4-tim-loi-2.test.js.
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
    'nhiet-ke': function (h) {
      var n = h.cot.length, s = '', most = 1;
      h.cot.forEach(function (c, i) {
        var cx = 200 + (i - (n - 1) / 2) * 124 + 12, Y = function (d) { return 226 - d * 4; }, d;
        s += box(cx - 9, 16, 18, 222, '#ffffff', INK, 9) + box(cx - 5, Y(c.do), 10, 238 - Y(c.do), RED, RED, 0, ' data-part="level"') + dot(cx, 244, 14, RED);
        for (d = 0; d <= 50; d += 2) s += ln(cx - (d % 10 ? 18 : 24), Y(d), cx - 11, Y(d), INK, d % 10 ? 1.5 : 2.5, ' data-deg="' + d + '"');
        for (d = 0; d <= 50; d += 10) s += tx(cx - 29, Y(d) + 7, String(d), 'end');
        s += tx(cx + 14, 34, '°C', 'start') + label(cx - 8, 286, c.nhan, 11); most = Math.max(most, rows(c.nhan, 11));
      });
      return [278 + most * 23, s];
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
    var x = { id: id, type: 'mcq', kind: /-tt[57]$/.test(id) ? 'find-error' : 'what-if', level: id.replace(/-tt\d+$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 4 }; }
  var GOAL = { vi: 'Con xem bạn làm đúng chưa, rồi nghĩ xem đổi một điều thì kết quả đổi thế nào.', en: 'Check if a friend’s work is right, then think about what happens when one thing changes.' };

  KL.khoahoc4TimLoi2Drills = [
    {
      id: "khoahoc4-tl-am-thanh", title: {"vi":"Khoa học 4 · Tìm chỗ nhầm, thử đổi: âm thanh","en":"Science 4 · Spot the slip, try a change: sound"}, goal: GOAL,
      levels: [
        lv("s4-so-vibrate", "Vật rung thì có tiếng", "Things that vibrate make sound"),
        lv("s4-so-travel", "Âm thanh truyền đi", "How sound travels")
      ],
      questions: [
        q("s4-so-vibrate-tt5", "s4-sound", 0,
          {"vi":"An muốn biết gõ mạnh hơn thì tiếng có to hơn không. An làm như sơ đồ. An làm đúng hết chưa, hay sai ở đâu?","en":"An wants to know if a harder tap makes a louder sound. An does what the chart shows. Is it all correct, or where does An go wrong?"},
          {"vi":"Sai bước 1, vì hai lần phải gõ cùng một vật","en":"Wrong at step 1, because both taps must be on the same thing"},
          [{"vi":"Sai bước 2, vì mỗi lần phải nghe từ một chỗ khác","en":"Wrong at step 2, because each time An must listen from a new place","loi":{"vi":"Đổi cả chỗ nghe thì biết tiếng to do gõ mạnh hay do đứng gần?","en":"If the place changes too, is it louder from the tap or from being near?"}},
            {"vi":"Sai bước 3, vì phải so tiếng nào kéo dài hơn","en":"Wrong at step 3, because An must compare which sound lasts longer","loi":{"vi":"An muốn biết điều gì: to nhỏ hay lâu mau?","en":"What does An want to know: how loud or how long?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con đếm xem giữa hai lần gõ có mấy điều khác nhau.","en":"Count how many things differ between the two taps."}}],
          {"vi":"Trống và chiếc xoong vốn kêu khác nhau. Muốn biết gõ mạnh có to hơn không, chỉ đổi sức gõ, còn vật và chỗ nghe giữ nguyên.","en":"A drum and a pan sound different anyway. To test a harder tap, change only how hard you tap. Keep the object and the place the same."},
          {"loai":"day","o":[{"vi":"Gõ nhẹ trống, gõ mạnh xoong","en":"Tap drum softly, pan hard"},{"vi":"Đứng nghe ở cùng một chỗ","en":"Listen from the same place"},{"vi":"So xem lần nào to hơn","en":"Compare which is louder"}],"alt":{"vi":"Dãy 3 bước: Gõ nhẹ trống, gõ mạnh xoong; Đứng nghe ở cùng một chỗ; So xem lần nào to hơn.","en":"Three steps: Tap drum softly, pan hard; Listen from the same place; Compare which is louder."}}),
        q("s4-so-vibrate-tt6", "s4-sound", 1,
          {"vi":"Thổi ngang miệng một chai nhựa rỗng, không khí trong chai rung và kêu «u u». Nếu nhét khăn đầy chai tới tận miệng rồi thổi như cũ thì sao?","en":"Blow across the top of an empty plastic bottle and the air inside vibrates with a deep hum. If the bottle is stuffed with cloth right up to the top and you blow the same way, what happens?"},
          {"vi":"Gần như không còn tiếng «u u»","en":"The hum is almost gone"},
          [{"vi":"Vẫn «u u» to như lúc trước","en":"It hums as loudly as before","loi":{"vi":"Lúc nãy thứ gì rung để tạo ra tiếng?","en":"What was vibrating to make the sound?"}},
            {"vi":"Kêu to hơn, vì khăn rung thêm","en":"It is louder, as the cloth vibrates too","loi":{"vi":"Khăn mềm bị nhét chặt có rung mạnh được không?","en":"Can soft cloth vibrate much when packed tight?"}},
            {"vi":"Kêu nhỏ hơn nhưng ngân lâu hơn","en":"It is quieter but lasts longer","loi":{"vi":"Thứ gì phải tiếp tục rung thì tiếng mới ngân lâu?","en":"What must keep vibrating for a sound to last?"}}],
          {"vi":"Tiếng «u u» là do không khí trong chai rung. Khăn chiếm chỗ, không khí hầu như không rung được nữa. Không khí cũng là thứ rung được như mặt trống.","en":"The hum comes from air vibrating in the bottle. Cloth takes up the space, so the air can hardly vibrate. Air can vibrate just as a drum skin does."}),
        q("s4-so-vibrate-tt7", "s4-sound", 2,
          {"vi":"Điện thoại để chế độ rung, đặt trên bàn gỗ thì kêu ù ù, đặt trên gối thì kêu rất khẽ. Mai giải thích như sơ đồ. Con xem từng bước rồi cho biết: bài này đúng chưa?","en":"A phone set to vibrate buzzes on a wooden table but is very quiet on a pillow. Mai explains it as the chart shows. Check each step: is this work right?"},
          {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong"},
          [{"vi":"Sai bước 1, vì mặt bàn cứng thì không rung được","en":"Wrong at step 1, because a hard table top cannot vibrate","loi":{"vi":"Con thử đặt tay lên mặt bàn khi có người gõ nhẹ. Tay thấy gì?","en":"Put a hand on a table while someone taps it. What do you feel?"}},
            {"vi":"Sai bước 2, vì gối mềm rung mạnh hơn mặt bàn","en":"Wrong at step 2, because a soft pillow vibrates more than a table","loi":{"vi":"Nếu gối rung mạnh hơn thì tiếng phải to lên hay nhỏ đi?","en":"If the pillow vibrated more, would it be louder or quieter?"}},
            {"vi":"Sai bước 3, vì máy rung như nhau thì tiếng như nhau","en":"Wrong at step 3, because the same phone makes the same sound","loi":{"vi":"Ngoài chiếc máy, còn thứ gì rung theo và kêu cùng?","en":"Besides the phone, what else vibrates and makes sound?"}}],
          {"vi":"Máy làm mặt bàn rộng rung theo nên tiếng to thêm. Gối mềm rung rất ít nên chỉ còn tiếng khẽ của máy.","en":"The phone makes the wide table top vibrate, so the sound is louder. A soft pillow vibrates very little, so only the faint buzz of the phone is left."},
          {"loai":"day","o":[{"vi":"Máy làm mặt bàn rung theo","en":"The table vibrates too"},{"vi":"Gối mềm chỉ rung rất ít","en":"A pillow vibrates little"},{"vi":"Nên trên gối tiếng nhỏ hơn","en":"So the pillow is quieter"}],"alt":{"vi":"Dãy 3 bước: Máy làm mặt bàn rung theo; Gối mềm chỉ rung rất ít; Nên trên gối tiếng nhỏ hơn.","en":"Three steps: The table vibrates too; A pillow vibrates little; So the pillow is quieter."}}),
        q("s4-so-vibrate-tt8", "s4-sound", 3,
          {"vi":"Con muỗi bay nghe «vo ve» vì đôi cánh đập rất nhanh. Khi muỗi đậu yên trên tường ngay gần tai ta thì tiếng «vo ve» thế nào?","en":"A flying mosquito whines because its wings beat very fast. When it rests still on a wall close to our ear, what happens to the whine?"},
          {"vi":"Hết hẳn, vì cánh đã ngừng đập","en":"It stops, as the wings are still"},
          [{"vi":"Vẫn còn, vì muỗi kêu bằng miệng","en":"It goes on, as it comes from the mouth","loi":{"vi":"Đề nói tiếng «vo ve» do bộ phận nào tạo ra?","en":"Which part makes the whine, says the question?"}},
            {"vi":"To hơn, vì muỗi đang ở gần tai","en":"It is louder, as it is near the ear","loi":{"vi":"Ở gần nghe to hơn, nhưng lúc này có vật nào đang rung không?","en":"Near things sound louder, but is anything vibrating now?"}},
            {"vi":"Nhỏ hơn, vì tường chặn bớt tiếng","en":"It is quieter, as the wall blocks it","loi":{"vi":"Muỗi đậu ở mặt tường phía ta. Tường có nằm giữa không?","en":"The mosquito is on our side. Is the wall in between?"}}],
          {"vi":"Vật rung mới có tiếng. Muỗi đậu yên, cánh không đập nên không còn tiếng «vo ve». Vì thế muỗi đốt lúc đậu ta thường không nghe thấy.","en":"There is sound only when something vibrates. At rest, the wings do not beat, so there is no whine. That is why we rarely hear a mosquito while it bites."}),
        q("s4-so-travel-tt5", "s4-sound", 1,
          {"vi":"Bác đi câu dặn cả nhóm đừng gõ vào thuyền kẻo cá bơi đi mất. Dũng không tin và nghĩ như sơ đồ. Theo con, bài của Dũng thế nào?","en":"A fisher tells the group not to knock on the boat, or the fish will swim away. Dung does not believe it and thinks as the chart shows. What do you think of Dung’s work?"},
          {"vi":"Sai bước 2, vì nước cũng truyền được âm thanh","en":"Wrong at step 2, because water carries sound too"},
          [{"vi":"Sai bước 1, vì thuyền nặng nên gõ không rung","en":"Wrong at step 1, because a heavy boat does not vibrate when hit","loi":{"vi":"Gõ thuyền nghe «cộc cộc». Có tiếng thì vật ấy đang thế nào?","en":"A knock on the boat makes a sound. What is the boat doing then?"}},
            {"vi":"Sai bước 3, vì cá bơi đi vì ngửi thấy mùi gỗ","en":"Wrong at step 3, because fish leave because they smell the wood","loi":{"vi":"Bác dặn đừng gõ hay dặn đừng đem gỗ theo?","en":"Did the fisher say no knocking or no wood?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Hai người cùng lặn dưới nước gõ đá, người kia có nghe không?","en":"Two divers are under water and one taps stones. Can the other hear?"}}],
          {"vi":"Âm thanh truyền qua không khí, nước và vật rắn. Thuyền rung làm nước rung theo, tiếng gõ tới được chỗ cá.","en":"Sound travels through air, water and solids. The boat makes the water vibrate, so the knock reaches the fish."},
          {"loai":"day","o":[{"vi":"Gõ vào thuyền, thuyền rung","en":"A knock makes it vibrate"},{"vi":"Nước không truyền tiếng gõ","en":"Water carries no sound"},{"vi":"Cá ở dưới không nghe gì","en":"The fish hear nothing"}],"alt":{"vi":"Dãy 3 bước: Gõ vào thuyền, thuyền rung; Nước không truyền tiếng gõ; Cá ở dưới không nghe gì.","en":"Three steps: A knock makes it vibrate; Water carries no sound; The fish hear nothing."}}),
        q("s4-so-travel-tt6", "s4-sound", 2,
          {"vi":"Biểu đồ ghi khoảng cách từ sân khấu tới bốn hàng ghế. Chiếc loa tròn phát đều mọi phía đang ở sân khấu. Nếu dời loa xuống đúng hàng B thì hàng nào nghe to như hàng C?","en":"The chart shows how far four rows are from the stage. A round speaker that sounds the same on all sides is on the stage. If it is moved to row B, which row hears it as loudly as row C?"},
          {"vi":"Hàng A","en":"Row A"},
          [{"vi":"Hàng B","en":"Row B","loi":{"vi":"Loa đang ở ngay hàng B. Hàng C cách loa mấy mét?","en":"The speaker is at row B. How far is row C from it?"}},
            {"vi":"Hàng D","en":"Row D","loi":{"vi":"Con tính lại từ chỗ mới của loa: hàng D cách bao xa, hàng C cách bao xa?","en":"Work it out from the new place: how far are rows D and C?"}},
            {"vi":"Không có hàng nào","en":"No row","loi":{"vi":"Con thử tính khoảng cách từ loa tới từng hàng, cả phía trước lẫn phía sau.","en":"Find how far each row is from the speaker, in front and behind."}}],
          {"vi":"Loa ở mốc 8 m. Hàng C cách loa 12 − 8 = 4 m, hàng A cách loa 8 − 4 = 4 m. Cách đều nhau nên nghe to như nhau.","en":"The speaker is at 8 m. Row C is 12 − 8 = 4 m away and row A is 8 − 4 = 4 m away. They are equally far, so it is equally loud."},
          {"loai":"cot","donVi":{"vi":"m","en":"m"},"vach":4,"cot":[{"so":4,"nhan":{"vi":"Hàng A","en":"Row A"}},{"so":8,"nhan":{"vi":"Hàng B","en":"Row B"}},{"so":12,"nhan":{"vi":"Hàng C","en":"Row C"}},{"so":16,"nhan":{"vi":"Hàng D","en":"Row D"}}],"alt":{"vi":"Biểu đồ cột, đơn vị m, mỗi vạch 4: Hàng A 4, Hàng B 8, Hàng C 12, Hàng D 16.","en":"Bar chart in m, 4 per mark: Row A 4, Row B 8, Row C 12, Row D 16."}}),
        q("s4-so-travel-tt7", "s4-sound", 3,
          {"vi":"Bạn trực gõ chuông đều tay. Nga đi từ gần chuông ra cổng trường và thấy tiếng nhỏ dần. Nga nghĩ như sơ đồ. Nhận xét nào về bài của Nga là đúng?","en":"A pupil rings the bell with steady taps. Nga walks from the bell to the school gate and the sound gets quieter. Nga thinks as the chart shows. Which comment on Nga’s work is right?"},
          {"vi":"Sai bước 3, vì chuông vẫn rung mạnh như cũ","en":"Wrong at step 3, because the bell vibrates as strongly as before"},
          [{"vi":"Sai bước 1, vì ra xa thì nghe vẫn to như lúc gần","en":"Wrong at step 1, because it sounds just as loud from far away","loi":{"vi":"Con nhớ lại tiếng trống trường khi đứng ở sân và khi ra tới ngoài đường.","en":"Think of the school drum heard in the yard and out on the road."}},
            {"vi":"Sai bước 2, vì tiếng nhỏ là do gõ yếu tay dần","en":"Wrong at step 2, because it is quieter because the taps get weaker","loi":{"vi":"Đề nói bạn trực gõ thế nào?","en":"How does the question say the pupil taps?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Một bạn khác vẫn đứng cạnh chuông thì có nghe nhỏ dần không?","en":"Would someone who stays beside the bell hear it get quieter?"}}],
          {"vi":"Chuông rung mạnh hay yếu là do gõ, không do Nga đứng đâu. Âm thanh nhỏ dần trên đường đi xa, nên người đứng cạnh chuông vẫn nghe to.","en":"How strongly the bell vibrates depends on the tap, not on where Nga stands. Sound fades as it travels, so someone beside the bell still hears it loudly."},
          {"loai":"day","o":[{"vi":"Ra xa thì nghe nhỏ hơn","en":"Farther away is quieter"},{"vi":"Tay gõ vẫn đều như cũ","en":"The taps stay the same"},{"vi":"Vậy chuông rung yếu dần","en":"So the bell vibrates less"}],"alt":{"vi":"Dãy 3 bước: Ra xa thì nghe nhỏ hơn; Tay gõ vẫn đều như cũ; Vậy chuông rung yếu dần.","en":"Three steps: Farther away is quieter; The taps stay the same; So the bell vibrates less."}}),
        q("s4-so-travel-tt8", "s4-sound", 0,
          {"vi":"Nam cuộn tờ bìa thành cái loa, hướng về phía Lan đứng cuối sân rồi nói. Lan nghe to hơn lúc nói không có loa. Nếu Nam quay loa sang hướng khác và nói như cũ, Lan nghe thế nào?","en":"Nam rolls card into a cone, points it at Lan across the yard and talks. Lan hears it louder than without the cone. If Nam turns the cone another way and talks as before, how does Lan hear it?"},
          {"vi":"Nhỏ hơn, nhưng vẫn nghe thấy","en":"Quieter, but still heard"},
          [{"vi":"To như cũ, vì nói mạnh như cũ","en":"As loud, as the voice is the same","loi":{"vi":"Lúc nãy tiếng to hơn nhờ loa hướng về đâu?","en":"Where was the cone pointing when it was louder?"}},
            {"vi":"To hơn, vì loa vẫn còn đó","en":"Louder, as the cone is still there","loi":{"vi":"Loa bìa dồn tiếng về phía nào?","en":"Which way does the cone send most of the sound?"}},
            {"vi":"Không nghe gì, vì tiếng đi hướng khác","en":"Nothing, as the sound goes elsewhere","loi":{"vi":"Nói chuyện quay lưng lại, người phía sau có nghe không?","en":"If you talk facing away, can people behind you hear?"}}],
          {"vi":"Loa bìa dồn phần lớn tiếng về phía trước. Quay đi thì Lan nhận ít tiếng hơn, nhưng âm thanh vẫn lan ra mọi phía. Đừng nói to qua loa sát tai bạn.","en":"The cone sends most of the sound forward. Turned away, less reaches Lan, but sound still spreads all around. Never shout through a cone close to an ear."})
      ]
    },
    {
      id: "khoahoc4-tl-anh-sang", title: {"vi":"Khoa học 4 · Tìm chỗ nhầm, thử đổi: ánh sáng và bóng","en":"Science 4 · Spot the slip, try a change: light and shadows"}, goal: GOAL,
      levels: [
        lv("s4-li-seeing", "Vì sao ta nhìn thấy", "Why we see things"),
        lv("s4-li-shadows", "Bóng tối sau vật chắn", "Shadows behind things")
      ],
      questions: [
        q("s4-li-seeing-tt5", "s4-light", 2,
          {"vi":"Buổi tối, đèn xe chiếu tới lề đường, đôi mắt một con mèo sáng lên. Hoa nghĩ như sơ đồ. Con xem từng bước rồi cho biết: bài này đúng chưa?","en":"At night, car lights shine on the roadside and a cat’s eyes light up. Hoa thinks as the chart shows. Check each step: is this work right?"},
          {"vi":"Sai bước 2, vì mắt mèo chỉ hắt lại ánh đèn","en":"Wrong at step 2, because the eyes only send back the car light"},
          [{"vi":"Sai bước 1, vì đèn xe không chiếu tới mắt mèo","en":"Wrong at step 1, because the car light does not reach the eyes","loi":{"vi":"Đề nói mắt mèo sáng lên vào lúc nào?","en":"When do the cat’s eyes light up in the question?"}},
            {"vi":"Sai bước 3, vì phải đợi mắt mình quen với bóng tối","en":"Wrong at step 3, because we must first get used to the dark","loi":{"vi":"Tối đen hẳn thì có ánh sáng nào đi tới mắt mình không?","en":"In full darkness, does any light reach our eyes?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Xe đi qua rồi thì con còn thấy đôi mắt ấy sáng không?","en":"Once the car has gone, do the eyes still shine?"}}],
          {"vi":"Mắt mèo hắt lại ánh đèn xe rất tốt nên trông rất sáng. Không có đèn chiếu tới thì chúng không sáng, vì vậy không phải vật tự phát sáng.","en":"A cat’s eyes send back light very well, so they look bright. With no light on them they do not shine, so they do not give out their own light."},
          {"loai":"day","o":[{"vi":"Đèn chiếu, mắt mèo sáng lên","en":"Car light: the eyes shine"},{"vi":"Mắt mèo tự phát sáng","en":"They make their own light"},{"vi":"Tối đen vẫn thấy mắt mèo","en":"We see them in full dark"}],"alt":{"vi":"Dãy 3 bước: Đèn chiếu, mắt mèo sáng lên; Mắt mèo tự phát sáng; Tối đen vẫn thấy mắt mèo.","en":"Three steps: Car light: the eyes shine; They make their own light; We see them in full dark."}}),
        q("s4-li-seeing-tt6", "s4-light", 3,
          {"vi":"Đêm tối đen, Lan đứng dưới ngọn đèn nhỏ ở đầu sân, Quân đứng cuối sân, nơi ánh đèn không tới. Quân thấy Lan, Lan không thấy Quân. Nếu tắt đèn chỗ Lan và bật một đèn như thế chỗ Quân thì sao?","en":"On a pitch-dark night, Lan stands under a small lamp at one end of the yard. Quan is at the other end, where its light does not reach. Quan sees Lan, but Lan cannot see Quan. If Lan’s lamp goes off and one like it goes on by Quan, what happens?"},
          {"vi":"Lan thấy Quân, Quân không thấy Lan","en":"Lan sees Quan, Quan cannot see Lan"},
          [{"vi":"Quân thấy Lan, Lan không thấy Quân","en":"Quan sees Lan, Lan cannot see Quan","loi":{"vi":"Lúc này ai được đèn chiếu sáng?","en":"Who is lit by the lamp now?"}},
            {"vi":"Hai bạn đều nhìn thấy nhau","en":"They can both see each other","loi":{"vi":"Chỗ Lan đang tối đen. Có ánh sáng nào từ Lan tới mắt Quân không?","en":"It is dark by Lan. Does any light go from Lan to Quan’s eyes?"}},
            {"vi":"Hai bạn đều không thấy nhau","en":"Neither can see the other","loi":{"vi":"Ánh đèn chiếu vào Quân rồi có thể đi tiếp tới đâu?","en":"The lamp lights Quan. Where can that light go next?"}}],
          {"vi":"Ta thấy người được chiếu sáng, vì ánh sáng từ người đó tới mắt ta. Mình đứng chỗ tối vẫn nhìn được chỗ sáng. Vì vậy đi bộ buổi tối nên mặc áo sáng màu.","en":"We see a person who is lit, because light goes from that person to our eyes. From a dark place we can still see a bright one. So wear light colours when walking at night."}),
        q("s4-li-seeing-tt7", "s4-light", 1,
          {"vi":"Phúc thử trong phòng kín tối đen, chỉ có một chiếc đồng hồ điện tử đang chạy. Phúc nghĩ như sơ đồ. Theo con, bài của Phúc thế nào?","en":"Phuc is in a closed, pitch-dark room with only a digital clock switched on. Phuc thinks as the chart shows. What do you think of Phuc’s work?"},
          {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong"},
          [{"vi":"Sai bước 1, vì tối đen thì không thấy được số nào","en":"Wrong at step 1, because no numbers can be seen in the dark","loi":{"vi":"Nếu chính những con số phát ra ánh sáng thì sao?","en":"What if the numbers themselves give out light?"}},
            {"vi":"Sai bước 2, vì số sáng vì được đèn khác chiếu vào","en":"Wrong at step 2, because the numbers are lit by another lamp","loi":{"vi":"Trong phòng còn nguồn sáng nào khác không?","en":"Is there any other light in the room?"}},
            {"vi":"Sai bước 3, vì mắt quen tối thì vẫn thấy đồng hồ","en":"Wrong at step 3, because eyes used to the dark still see it","loi":{"vi":"Rút điện rồi thì ánh sáng ở đâu đi tới mắt?","en":"Once unplugged, where would light come from?"}}],
          {"vi":"Không có nguồn sáng nào khác mà vẫn thấy số, vậy số tự phát sáng. Rút điện thì phòng không còn ánh sáng, chờ bao lâu cũng không thấy.","en":"With no other light, the numbers can still be seen, so they give out their own light. Unplugged, the room has no light at all, and waiting does not help."},
          {"loai":"day","o":[{"vi":"Tối đen vẫn thấy các số","en":"Numbers show in the dark"},{"vi":"Vậy các số tự phát sáng","en":"So they give out light"},{"vi":"Rút điện là không thấy nữa","en":"Unplugged, they are gone"}],"alt":{"vi":"Dãy 3 bước: Tối đen vẫn thấy các số; Vậy các số tự phát sáng; Rút điện là không thấy nữa.","en":"Three steps: Numbers show in the dark; So they give out light; Unplugged, they are gone."}}),
        q("s4-li-seeing-tt8", "s4-light", 0,
          {"vi":"Ban ngày trời nắng, phòng không bật đèn mà vẫn thấy rõ bàn ghế nhờ ánh sáng qua cửa sổ. Nếu mây kéo tới che kín Mặt Trời thì trong phòng thế nào?","en":"On a sunny day, with no lamp on, we see the tables and chairs clearly by light from the window. If clouds cover the Sun completely, how is the room?"},
          {"vi":"Vẫn thấy bàn ghế, nhưng tối hơn","en":"We still see them, but it is dimmer"},
          [{"vi":"Không thấy gì, vì hết ánh sáng","en":"We see nothing, as the light is gone","loi":{"vi":"Ngày nhiều mây, ngoài sân có tối đen như ban đêm không?","en":"On a cloudy day, is it as dark as night outside?"}},
            {"vi":"Vẫn thấy rõ và sáng như lúc nắng","en":"It is as clear and bright as before","loi":{"vi":"Ngày âm u con có hay phải bật đèn khi học không?","en":"On a dull day, do you often need a lamp to study?"}},
            {"vi":"Chỉ còn thấy những vật màu trắng","en":"We see only the white things","loi":{"vi":"Vật màu khác có còn hắt ánh sáng tới mắt không?","en":"Do things of other colours still send light to our eyes?"}}],
          {"vi":"Mây chỉ chặn bớt, một phần ánh sáng Mặt Trời vẫn lọt qua và vào phòng. Nếu đọc sách thấy mờ thì bật thêm đèn.","en":"Clouds block only some of the sunlight. Part of it still gets through and into the room. If the page looks dim, turn on a lamp."}),
        q("s4-li-shadows-tt5", "s4-light", 3,
          {"vi":"Tuấn xem bóng của cột cờ trên sân vào một ngày nắng rồi ghi như sơ đồ. Nhận xét nào về bài của Tuấn là đúng?","en":"On a sunny day, Tuan looks at the shadow of the flagpole in the yard and writes what the chart shows. Which comment on Tuan’s work is right?"},
          {"vi":"Sai bước 3, vì Mặt Trời lên cao thì bóng ngắn lại","en":"Wrong at step 3, because a higher Sun makes a shorter shadow"},
          [{"vi":"Sai bước 1, vì sáng sớm Mặt Trời ở trên đỉnh đầu","en":"Wrong at step 1, because the early Sun is right above us","loi":{"vi":"Lúc mới mọc, Mặt Trời ở gần chân trời hay trên đỉnh đầu?","en":"When it has just risen, is the Sun near the horizon or above us?"}},
            {"vi":"Sai bước 2, vì sáng sớm bóng cột cờ phải ngắn","en":"Wrong at step 2, because the early shadow must be short","loi":{"vi":"Đèn chiếu từ dưới thấp thì bóng đổ dài hay ngắn?","en":"When light comes from low down, is the shadow long or short?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con nhớ lại bóng của mình trên sân lúc sáng sớm và lúc gần trưa.","en":"Think of your own shadow early in the day and near noon."}}],
          {"vi":"Bóng dài ngắn là do hướng ánh sáng, không do nắng gắt hay nhẹ. Gần trưa nắng chiếu từ trên cao xuống nên bóng ngắn. Con chỉ xem bóng, không nhìn Mặt Trời.","en":"The length depends on where the light comes from, not on how strong it is. Near noon it comes from high up, so the shadow is short. Look only at the shadow, never at the Sun."},
          {"loai":"day","o":[{"vi":"Sáng sớm Mặt Trời ở thấp","en":"Early, the Sun is low"},{"vi":"Bóng cột cờ đổ rất dài","en":"The shadow is very long"},{"vi":"Gần trưa nắng gắt, bóng dài thêm","en":"Near noon it grows longer"}],"alt":{"vi":"Dãy 3 bước: Sáng sớm Mặt Trời ở thấp; Bóng cột cờ đổ rất dài; Gần trưa nắng gắt, bóng dài thêm.","en":"Three steps: Early, the Sun is low; The shadow is very long; Near noon it grows longer."}}),
        q("s4-li-shadows-tt6", "s4-light", 1,
          {"vi":"Chiếc bút dựng trước bức tường trắng. Bật đèn pin ở phía trái, trên tường có một bóng bút. Nếu bật thêm một đèn pin nữa ở phía phải thì trên tường thế nào?","en":"A pen stands in front of a white wall. A torch on the left makes one shadow of the pen on the wall. If a second torch on the right is turned on too, what is on the wall?"},
          {"vi":"Hai bóng, ở hai chỗ khác nhau","en":"Two shadows, in two places"},
          [{"vi":"Một bóng, đậm hơn lúc trước","en":"One shadow, darker than before","loi":{"vi":"Đèn bên phải bị bút chặn ở đúng chỗ cũ hay ở chỗ khác?","en":"Does the pen block the right torch in the same place or a new one?"}},
            {"vi":"Một bóng, to gấp đôi lúc trước","en":"One shadow, twice as big","loi":{"vi":"Bóng cũ do đèn trái tạo ra. Đèn đó có dời chỗ không?","en":"The left torch made the first shadow. Has it moved?"}},
            {"vi":"Không còn bóng nào trên tường","en":"No shadow on the wall at all","loi":{"vi":"Cây bút còn chặn ánh sáng của từng đèn không?","en":"Does the pen still block light from each torch?"}}],
          {"vi":"Ánh sáng đi thẳng. Mỗi đèn chiếu từ một phía nên bút chặn ở hai chỗ khác nhau, tạo hai bóng. Dưới nhiều đèn đường, con cũng có nhiều bóng.","en":"Light goes straight. Each torch shines from its own side, so the pen blocks light in two places and makes two shadows. Under several street lamps you have several shadows too."}),
        q("s4-li-shadows-tt7", "s4-light", 0,
          {"vi":"Trưa nắng, Bi định ngồi trong bóng râm của cây bàng để đọc truyện nhưng rồi lại thôi. Bi nghĩ như sơ đồ. Bi làm đúng hết chưa, hay sai ở đâu?","en":"At noon on a sunny day, Bi plans to read in the shade of a big tree, then changes plans. Bi thinks as the chart shows. Is it all correct, or where does Bi go wrong?"},
          {"vi":"Sai bước 1, vì vẫn có ánh sáng hắt vào từ chung quanh","en":"Wrong at step 1, because light still comes in from all around"},
          [{"vi":"Sai bước 2, vì không có ánh sáng thì vẫn đọc được","en":"Wrong at step 2, because we can read with no light at all","loi":{"vi":"Trong phòng kín tối đen, con có đọc được chữ không?","en":"Can you read in a closed, pitch-dark room?"}},
            {"vi":"Sai bước 3, vì phải chờ mắt quen rồi mới đọc","en":"Wrong at step 3, because Bi must wait for the eyes to adjust","loi":{"vi":"Mắt có quen tới đâu mà không có ánh sáng thì có thấy không?","en":"However used to it, can eyes see with no light?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con nhớ lại lúc đứng dưới gốc cây giờ ra chơi. Có nhìn thấy bạn không?","en":"Think of standing under a tree at break. Could you see your friends?"}}],
          {"vi":"Lá cây chặn nắng chiếu thẳng, nhưng ánh sáng từ bầu trời và mặt sân vẫn hắt vào. Bóng râm tối hơn chỗ nắng chứ không tối đen, đọc sách ở đó còn đỡ chói.","en":"Leaves block direct sunlight, but light from the sky and the ground still comes in. Shade is dimmer, not pitch dark, and reading there is easier on the eyes."},
          {"loai":"day","o":[{"vi":"Bóng râm không có ánh sáng","en":"Shade has no light at all"},{"vi":"Không ánh sáng, không thấy chữ","en":"No light, no words seen"},{"vi":"Vậy không đọc truyện ở đó được","en":"So Bi cannot read there"}],"alt":{"vi":"Dãy 3 bước: Bóng râm không có ánh sáng; Không ánh sáng, không thấy chữ; Vậy không đọc truyện ở đó được.","en":"Three steps: Shade has no light at all; No light, no words seen; So Bi cannot read there."}}),
        q("s4-li-shadows-tt8", "s4-light", 2,
          {"vi":"Tấm bìa cứng có khoét một lỗ tròn ở giữa. Chiếu đèn pin, trên tường hiện bóng tấm bìa với một vệt sáng tròn. Nếu dán kín lỗ bằng miếng nhựa trong suốt thì sao?","en":"A piece of card has a round hole in the middle. In torchlight, the wall shows the shadow of the card with a bright round spot. If the hole is covered with clear plastic, what happens?"},
          {"vi":"Vệt sáng tròn vẫn còn trên tường","en":"The bright spot is still on the wall"},
          [{"vi":"Vệt sáng mất, vì lỗ đã bị bịt","en":"The spot goes, as the hole is shut","loi":{"vi":"Bịt bằng nhựa trong suốt thì ánh sáng có đi qua được không?","en":"Can light pass through clear plastic?"}},
            {"vi":"Vệt sáng thành chỗ tối nhất","en":"The spot becomes the darkest part","loi":{"vi":"Chỗ tối nhất nằm sau phần bìa hay sau miếng nhựa trong?","en":"Is the darkest part behind the card or behind the clear plastic?"}},
            {"vi":"Cả bóng tấm bìa cũng mất theo","en":"The shadow of the card goes too","loi":{"vi":"Phần bìa chung quanh lỗ có thay đổi gì không?","en":"Has the card around the hole changed?"}}],
          {"vi":"Bịt lỗ chưa chắc đã chặn sáng. Nhựa trong suốt cho gần hết ánh sáng đi qua nên vệt sáng vẫn còn, chỉ có thể kém sáng một chút.","en":"Covering a hole does not always block light. Clear plastic lets nearly all of it through, so the spot stays, perhaps a little dimmer."})
      ]
    },
    {
      id: "khoahoc4-tl-giu-nhiet", title: {"vi":"Khoa học 4 · Tìm chỗ nhầm, thử đổi: giữ nóng, giữ lạnh","en":"Science 4 · Spot the slip, try a change: keeping hot and cold"}, goal: GOAL,
      levels: [
        lv("s4-kh-conduct", "Dẫn nhiệt tốt, dẫn nhiệt kém", "Good and poor conductors"),
        lv("s4-kh-insulate", "Cách giữ nóng và giữ lạnh", "Ways to keep hot or cold")
      ],
      questions: [
        q("s4-kh-conduct-tt5", "s4-keep-heat", 3,
          {"vi":"Cửa sổ nhà Vy có hai lớp kính, ở giữa là một lớp không khí được giữ kín. Vy nghĩ như sơ đồ. Nhận xét nào về bài của Vy là đúng?","en":"The windows in Vy’s home have two panes of glass with a layer of trapped air between them. Vy thinks as the chart shows. Which comment on Vy’s work is right?"},
          {"vi":"Sai bước 2, vì không khí đứng yên dẫn nhiệt kém","en":"Wrong at step 2, because still air is a poor conductor"},
          [{"vi":"Sai bước 1, vì không khí ở giữa thổi qua thổi lại","en":"Wrong at step 1, because the air in between keeps blowing about","loi":{"vi":"Lớp không khí ấy bị giữ kín giữa hai tấm kính. Gió có vào được không?","en":"That air is sealed between the panes. Can wind get in?"}},
            {"vi":"Sai bước 3, vì dẫn nhiệt tốt thì nhiệt vào chậm","en":"Wrong at step 3, because a good conductor lets heat in slowly","loi":{"vi":"Nồi nhôm dẫn nhiệt tốt thì nóng nhanh hay chậm?","en":"Aluminium conducts well. Does an aluminium pan heat fast or slowly?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Vì sao áo bông xốp, có nhiều không khí bên trong, lại giữ ấm?","en":"Why does a puffy coat, full of air, keep us warm?"}}],
          {"vi":"Không khí đứng yên dẫn nhiệt kém nên nhiệt đi qua cửa chậm hơn. Mùa nóng phòng lâu nóng, mùa lạnh phòng lâu lạnh.","en":"Still air is a poor conductor, so heat goes through the window more slowly. The room stays cool longer in summer and warm longer in winter."},
          {"loai":"day","o":[{"vi":"Giữa hai lớp kính: khí yên","en":"Still air between the panes"},{"vi":"Khí yên dẫn nhiệt tốt","en":"Still air conducts well"},{"vi":"Nên nhiệt vào phòng nhanh","en":"So heat comes in fast"}],"alt":{"vi":"Dãy 3 bước: Giữa hai lớp kính: khí yên; Khí yên dẫn nhiệt tốt; Nên nhiệt vào phòng nhanh.","en":"Three steps: Still air between the panes; Still air conducts well; So heat comes in fast."}}),
        q("s4-kh-conduct-tt6", "s4-keep-heat", 0,
          {"vi":"Thìa đồng và thìa nhựa cùng cỡ, cắm vào cháo ấm thì cán thìa đồng ấm lên nhanh hơn. Nếu cắm hai thìa đang ở nhiệt độ trong phòng vào cốc nước mát như hình thì sao?","en":"A copper spoon and a plastic spoon of the same size stand in warm porridge. The copper handle warms up faster. If both spoons, at room temperature, stand in a cup of cool water as shown, what happens?"},
          {"vi":"Cán đồng mát đi nhanh hơn","en":"The copper handle cools faster"},
          [{"vi":"Cán nhựa mát đi nhanh hơn","en":"The plastic handle cools faster","loi":{"vi":"Nhiệt muốn từ cán xuống nước thì phải đi dọc theo thìa. Thìa nào cho đi nhanh?","en":"Heat must go along the spoon to the water. Which spoon lets it go fast?"}},
            {"vi":"Hai cán mát đi nhanh như nhau","en":"Both handles cool equally fast","loi":{"vi":"Hai thìa làm bằng hai chất dẫn nhiệt có giống nhau không?","en":"Do the two materials conduct heat equally well?"}},
            {"vi":"Cán đồng giữ nguyên nhiệt độ","en":"The copper handle stays the same","loi":{"vi":"Thìa 24 °C, nước 10 °C. Nhiệt sẽ đi từ đâu sang đâu?","en":"The spoon is at 24 °C and the water at 10 °C. Which way does heat go?"}}],
          {"vi":"Đồng dẫn nhiệt tốt nên nhiệt đi nhanh theo cả hai chiều: gặp cháo ấm thì mau ấm, gặp nước mát thì mau mát.","en":"Copper conducts well, so heat moves fast both ways: it warms fast in porridge and cools fast in cool water."},
          {"loai":"nhiet-ke","cot":[{"do":24,"nhan":{"vi":"Hai thìa","en":"Spoons"}},{"do":10,"nhan":{"vi":"Nước mát","en":"Cool water"}}],"alt":{"vi":"Hai nhiệt kế: thìa lúc đầu 24 °C, nước mát 10 °C.","en":"Two thermometers: spoons at first 24 °C, cool water 10 °C."}}),
        q("s4-kh-conduct-tt7", "s4-keep-heat", 1,
          {"vi":"Nhà Hải có nồi đất dày và nồi nhôm mỏng cùng cỡ. Bố nấu canh bằng nồi đất, Hải ngồi xem và nghĩ như sơ đồ. Theo con, bài của Hải thế nào?","en":"Hai’s home has a thick clay pot and a thin aluminium pot of the same size. Dad cooks soup in the clay pot. Hai watches and thinks as the chart shows. What do you think of Hai’s work?"},
          {"vi":"Sai bước 3, vì nhiệt thoát ra qua nồi đất cũng chậm","en":"Wrong at step 3, because heat gets out through clay slowly too"},
          [{"vi":"Sai bước 1, vì đất nung dẫn nhiệt tốt hơn nhôm","en":"Wrong at step 1, because clay conducts heat better than aluminium","loi":{"vi":"Nhôm là kim loại. Kim loại dẫn nhiệt thế nào?","en":"Aluminium is a metal. How do metals conduct heat?"}},
            {"vi":"Sai bước 2, vì nhiệt vào chậm thì canh sôi sớm hơn","en":"Wrong at step 2, because slow heat makes the soup boil sooner","loi":{"vi":"Canh nhận nhiệt chậm thì cần nhiều hay ít thời gian để sôi?","en":"If soup takes in heat slowly, does it need more or less time to boil?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Quán ăn hay múc món kho ra nồi đất để làm gì?","en":"Why do food stalls often serve stews in clay pots?"}}],
          {"vi":"Dẫn nhiệt kém thì nhiệt vào chậm mà ra cũng chậm. Canh trong nồi đất lâu sôi nhưng cũng lâu nguội, nên hợp với món cần giữ nóng.","en":"A poor conductor lets heat in slowly and out slowly. Soup in a clay pot boils late but stays hot longer, which suits dishes that should stay hot."},
          {"loai":"day","o":[{"vi":"Nhiệt qua nồi đất chậm hơn","en":"Heat passes clay slowly"},{"vi":"Nên canh lâu sôi hơn","en":"So the soup boils later"},{"vi":"Tắt bếp canh mau nguội hơn","en":"Off the heat it cools fast"}],"alt":{"vi":"Dãy 3 bước: Nhiệt qua nồi đất chậm hơn; Nên canh lâu sôi hơn; Tắt bếp canh mau nguội hơn.","en":"Three steps: Heat passes clay slowly; So the soup boils later; Off the heat it cools fast."}}),
        q("s4-kh-conduct-tt8", "s4-keep-heat", 2,
          {"vi":"Trong phòng 24 °C, gạch men và thảm len cùng 24 °C, nhưng chân trần chạm gạch thấy mát hơn chạm thảm. Nếu trưa hè cả hai cùng lên 40 °C, nóng hơn bàn chân, thì chạm vào thấy thế nào?","en":"In a room at 24 °C, a tiled floor and a wool rug are both at 24 °C, but bare feet find the tiles cooler. If on a hot day both reach 40 °C, hotter than your feet, how do they feel?"},
          {"vi":"Gạch thấy nóng hơn thảm","en":"The tiles feel hotter"},
          [{"vi":"Gạch vẫn thấy mát hơn thảm","en":"The tiles still feel cooler","loi":{"vi":"Lúc này nhiệt đi từ chân ra hay từ gạch vào chân?","en":"Does heat now leave your feet or go into them?"}},
            {"vi":"Gạch và thảm nóng như nhau","en":"They feel equally hot","loi":{"vi":"Lúc 24 °C hai thứ cũng bằng nhau mà chân thấy có khác không?","en":"At 24 °C they were equal too. Did they feel the same?"}},
            {"vi":"Cả hai đều thấy mát chân","en":"They both feel cool","loi":{"vi":"Gạch và thảm 40 °C, bàn chân thì mát hơn. Nhiệt đi về đâu?","en":"They are at 40 °C and feet are cooler. Which way does heat go?"}}],
          {"vi":"Gạch dẫn nhiệt tốt hơn len. Khi mát, gạch lấy nhiệt của chân nhanh; khi nóng, gạch đưa nhiệt vào chân nhanh. Vì vậy trưa hè nên đi dép.","en":"Tiles conduct heat better than wool. When cool they take heat from your feet fast, and when hot they give heat fast. So wear sandals on a hot floor."}),
        q("s4-kh-insulate-tt5", "s4-keep-heat", 0,
          {"vi":"Yến cầm chai nước mát 12 °C một lúc thì thấy tay mát đi. Yến giải thích như sơ đồ. Yến làm đúng hết chưa, hay sai ở đâu?","en":"Yen holds a bottle of cool water at 12 °C and after a while the hand feels cool. Yen explains it as the chart shows. Is it all correct, or where does Yen go wrong?"},
          {"vi":"Sai bước 1, vì nhiệt đi từ tay sang chai nước","en":"Wrong at step 1, because heat goes from the hand to the bottle"},
          [{"vi":"Sai bước 2, vì cầm chai mát thì tay ấm dần lên","en":"Wrong at step 2, because holding a cool bottle warms the hand","loi":{"vi":"Đề nói Yến thấy tay thế nào?","en":"How does the hand feel, says the question?"}},
            {"vi":"Sai bước 3, vì nước trong chai sẽ mát thêm nữa","en":"Wrong at step 3, because the water gets even cooler","loi":{"vi":"Cầm chai nước mát trong tay thật lâu thì nước ra sao?","en":"What happens to cool water held in the hand for long?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Nhiệt luôn truyền từ nơi nào sang nơi nào?","en":"From where to where does heat always go?"}}],
          {"vi":"Không có «hơi lạnh» chạy sang tay. Tay nóng hơn nên nhiệt đi từ tay sang chai: tay mất nhiệt thì mát, nước nhận nhiệt thì ấm lên.","en":"No “cold” flows into the hand. The hand is warmer, so heat goes from it to the bottle. The hand loses heat and cools, and the water gains heat and warms."},
          {"loai":"day","o":[{"vi":"Cái lạnh đi từ chai sang tay","en":"Cold goes to the hand"},{"vi":"Vì thế tay mát đi","en":"So the hand gets cooler"},{"vi":"Nước trong chai ấm dần lên","en":"The water slowly warms"}],"alt":{"vi":"Dãy 3 bước: Cái lạnh đi từ chai sang tay; Vì thế tay mát đi; Nước trong chai ấm dần lên.","en":"Three steps: Cold goes to the hand; So the hand gets cooler; The water slowly warms."}}),
        q("s4-kh-insulate-tt6", "s4-keep-heat", 3,
          {"vi":"Bình nước mát 10 °C bọc vỏ nỉ đang để ở phòng A. Nếu đem cả bình lẫn vỏ sang phòng B để rất lâu thì nước ấm lên thế nào so với khi ở phòng A?","en":"A bottle of water at 10 °C with a felt cover is in room A. If the bottle and cover are moved to room B for a very long time, how does the water warm up compared with room A?"},
          {"vi":"Nhanh hơn, tới gần 34 °C","en":"Faster, to about 34 °C"},
          [{"vi":"Nhanh hơn, tới gần 20 °C","en":"Faster, to about 20 °C","loi":{"vi":"Nhiệt ngừng truyền khi nước nóng bằng căn phòng nào?","en":"Heat stops moving when the water matches which room?"}},
            {"vi":"Chậm như cũ, tới gần 20 °C","en":"As slowly, to about 20 °C","loi":{"vi":"Bình đang ở phòng nào? Con đọc lại nhiệt kế của phòng đó.","en":"Which room is the bottle in? Read that thermometer again."}},
            {"vi":"Không ấm lên, vì có vỏ nỉ","en":"Not at all, thanks to the cover","loi":{"vi":"Vỏ nỉ chặn hết nhiệt hay chỉ làm nhiệt đi chậm lại?","en":"Does felt stop all heat or only slow it down?"}}],
          {"vi":"Vỏ nỉ chỉ làm nhiệt vào chậm lại. Phòng càng nóng thì nhiệt vào càng nhanh, và nước ấm dần tới khi bằng phòng B là 34 °C.","en":"Felt only slows heat down. The hotter the room, the faster heat gets in, and the water warms until it matches room B at 34 °C."},
          {"loai":"nhiet-ke","cot":[{"do":20,"nhan":{"vi":"Phòng A","en":"Room A"}},{"do":34,"nhan":{"vi":"Phòng B","en":"Room B"}}],"alt":{"vi":"Hai nhiệt kế: phòng A 20 °C, phòng B 34 °C.","en":"Two thermometers: room A 20 °C, room B 34 °C."}}),
        q("s4-kh-insulate-tt7", "s4-keep-heat", 2,
          {"vi":"Trưa hè ngoài trời 36 °C, trong phòng bật máy lạnh 26 °C. Khang kéo rèm dày, đóng kín cửa và nghĩ như sơ đồ. Con xem từng bước rồi cho biết: bài này đúng chưa?","en":"On a hot day it is 36 °C outside. In the room the air conditioner is set to 26 °C. Khang closes the thick curtains and the door and thinks as the chart shows. Check each step: is this work right?"},
          {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong"},
          [{"vi":"Sai bước 1, vì nhiệt đi từ trong phòng ra ngoài trời","en":"Wrong at step 1, because heat goes from the room to the outside","loi":{"vi":"Bên nào đang nóng hơn: ngoài trời hay trong phòng?","en":"Which is hotter now: outside or the room?"}},
            {"vi":"Sai bước 2, vì rèm dày chỉ giữ nóng, không giữ mát","en":"Wrong at step 2, because thick curtains keep heat, not coolness","loi":{"vi":"Hộp xốp giữ được cả canh nóng và nước đá. Vì sao?","en":"A foam box keeps soup hot and ice cold. Why?"}},
            {"vi":"Sai bước 3, vì nhiệt vào chậm thì máy chạy nhiều hơn","en":"Wrong at step 3, because with slow heat it must work harder","loi":{"vi":"Máy lạnh phải đưa nhiệt ra ngoài. Nhiệt vào ít thì việc nhiều hay ít?","en":"The machine takes heat out. If less gets in, is there more work or less?"}}],
          {"vi":"Nhiệt đi từ nơi nóng hơn vào nơi mát hơn. Rèm dày, cửa kín làm nhiệt vào chậm, nên máy chạy ít hơn và đỡ tốn điện.","en":"Heat goes from the hotter place to the cooler one. Thick curtains and a shut door slow it down, so the machine works less and uses less electricity."},
          {"loai":"day","o":[{"vi":"Nhiệt đi từ ngoài vào phòng","en":"Heat comes in from outside"},{"vi":"Rèm, cửa làm nhiệt vào chậm","en":"Curtains and door slow it"},{"vi":"Máy lạnh phải chạy ít hơn","en":"The machine works less"}],"alt":{"vi":"Dãy 3 bước: Nhiệt đi từ ngoài vào phòng; Rèm, cửa làm nhiệt vào chậm; Máy lạnh phải chạy ít hơn.","en":"Three steps: Heat comes in from outside; Curtains and door slow it; The machine works less."}}),
        q("s4-kh-insulate-tt8", "s4-keep-heat", 1,
          {"vi":"Chai nước ấm quấn một chiếc khăn bông khô thì lâu nguội. Nếu khăn bị ướt sũng nước mát rồi vẫn quấn như cũ thì chai nước thế nào?","en":"A bottle of warm water wrapped in a dry towel stays warm for a long time. If the towel is soaked with cool water and wrapped the same way, what happens to the bottle?"},
          {"vi":"Nguội nhanh hơn lúc khăn khô","en":"It cools faster than when dry"},
          [{"vi":"Nguội chậm hơn, vì khăn dày thêm","en":"It cools more slowly, as it is thicker","loi":{"vi":"Trong khăn khô, giữa các sợi bông có gì? Khi ướt thì sao?","en":"What is between the threads of a dry towel? And a wet one?"}},
            {"vi":"Nguội chậm như lúc khăn khô","en":"It cools as slowly as before","loi":{"vi":"Mặc áo ướt và mặc áo khô, con thấy có như nhau không?","en":"Do you feel the same in wet clothes and dry ones?"}},
            {"vi":"Không nguội, vì vẫn còn khăn","en":"It does not cool, thanks to the towel","loi":{"vi":"Khăn khô cũng chỉ làm nguội chậm lại. Có giữ ấm mãi được không?","en":"Even a dry towel only slows cooling. Can it keep heat for ever?"}}],
          {"vi":"Khăn khô giữ ấm nhờ không khí nằm yên giữa các sợi. Khi ướt, nước chiếm chỗ không khí và lấy nhiệt đi nhanh hơn. Vì vậy bị ướt mưa nên thay đồ khô ngay.","en":"A dry towel keeps heat in thanks to still air between its threads. When wet, water takes the place of the air and carries heat away faster. So change into dry clothes after getting wet."})
      ]
    },
    {
      id: "khoahoc4-tl-chuoi-thuc-an", title: {"vi":"Khoa học 4 · Tìm chỗ nhầm, thử đổi: chuỗi thức ăn","en":"Science 4 · Spot the slip, try a change: food chains"}, goal: GOAL,
      levels: [
        lv("s4-fc-read", "Đọc chuỗi thức ăn", "Reading a food chain"),
        lv("s4-fc-balance", "Khi một mắt xích thay đổi", "When one link changes")
      ],
      questions: [
        q("s4-fc-read-tt5", "s4-food-chains", 1,
          {"vi":"Sơn vẽ một chuỗi thức ăn ở ruộng lúa và giải thích như sơ đồ. Theo con, bài của Sơn thế nào?","en":"Son draws a food chain for a rice field and explains it as the chart shows. What do you think of Son’s work?"},
          {"vi":"Sai bước 1, vì lá lúa tự làm ra thức ăn","en":"Wrong at step 1, because rice leaves make their own food"},
          [{"vi":"Sai bước 2, vì thứ nuôi cây phải đứng cuối chuỗi","en":"Wrong at step 2, because what feeds the plant must come last","loi":{"vi":"Mũi tên đi từ thức ăn tới con ăn hay ngược lại?","en":"Do arrows go from food to eater or the other way?"}},
            {"vi":"Sai bước 3, vì phải viết Chuột → Lúa → Đất","en":"Wrong at step 3, because it should be Rat → Rice → Soil","loi":{"vi":"Chuột ăn lúa thì mũi tên giữa hai thứ chỉ về đâu?","en":"Rats eat rice. Which way does that arrow point?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Lá cây cần những gì để làm ra thức ăn?","en":"What do leaves need to make food?"}}],
          {"vi":"Đất chỉ cho cây nước và muối khoáng. Lá lúa làm ra thức ăn nhờ ánh sáng, nước và khí các-bô-níc, nên chuỗi bắt đầu từ lúa: Lúa → Chuột.","en":"Soil gives a plant only water and minerals. Rice leaves make food with light, water and carbon dioxide, so the chain starts with rice: Rice → Rat."},
          {"loai":"day","o":[{"vi":"Lúa lấy thức ăn có sẵn từ đất","en":"Rice gets food from soil"},{"vi":"Nên đất đứng đầu chuỗi","en":"So soil comes first"},{"vi":"Đất → Lúa → Chuột","en":"Soil → Rice → Rat"}],"alt":{"vi":"Dãy 3 bước: Lúa lấy thức ăn có sẵn từ đất; Nên đất đứng đầu chuỗi; Đất → Lúa → Chuột.","en":"Three steps: Rice gets food from soil; So soil comes first; Soil → Rice → Rat."}}),
        q("s4-fc-read-tt6", "s4-food-chains", 2,
          {"vi":"Bảng ghi thức ăn của ba con vật ở một trang trại. Nếu trang trại không còn châu chấu nữa thì vẫn vẽ được chuỗi thức ăn nào tới diều hâu?","en":"The table shows what three animals on a farm eat. If there are no more grasshoppers, which food chain to the hawk can still be drawn?"},
          {"vi":"Lúa → Gà → Diều hâu","en":"Rice → Hen → Hawk"},
          [{"vi":"Cỏ → Gà → Diều hâu","en":"Grass → Hen → Hawk","loi":{"vi":"Theo bảng, gà ăn những gì?","en":"What does the hen eat in the table?"}},
            {"vi":"Gà → Lúa → Diều hâu","en":"Hen → Rice → Hawk","loi":{"vi":"Mũi tên đi từ thức ăn tới con ăn. Lúa có ăn gà không?","en":"Arrows go from food to eater. Does rice eat hens?"}},
            {"vi":"Lúa → Diều hâu → Gà","en":"Rice → Hawk → Hen","loi":{"vi":"Giữa gà và diều hâu, con nào ăn con nào?","en":"Which one eats the other, the hen or the hawk?"}}],
          {"vi":"Gà có hai thứ để ăn: châu chấu và lúa. Mất châu chấu thì vẫn còn đường Lúa → Gà → Diều hâu.","en":"The hen has two foods: grasshoppers and rice. Without grasshoppers there is still Rice → Hen → Hawk."},
          {"loai":"bang","cot":[{"vi":"Con vật","en":"Animal"},{"vi":"Thức ăn","en":"Food"}],"hang":[[{"vi":"Châu chấu","en":"Grasshopper"},{"vi":"Cỏ","en":"Grass"}],[{"vi":"Gà","en":"Hen"},{"vi":"Châu chấu, lúa","en":"Hoppers, rice"}],[{"vi":"Diều hâu","en":"Hawk"},{"vi":"Gà","en":"Hen"}]],"alt":{"vi":"Bảng. Con vật: Châu chấu, Thức ăn: Cỏ; Con vật: Gà, Thức ăn: Châu chấu, lúa; Con vật: Diều hâu, Thức ăn: Gà.","en":"Table. Animal: Grasshopper, Food: Grass; Animal: Hen, Food: Hoppers, rice; Animal: Hawk, Food: Hen."}}),
        q("s4-fc-read-tt7", "s4-food-chains", 3,
          {"vi":"Hiếu đọc chuỗi thức ăn Lá dâu → Ốc sên → Gà → Cáo và nói ba ý như sơ đồ. Nhận xét nào về bài của Hiếu là đúng?","en":"Hieu reads the food chain Mulberry leaf → Snail → Hen → Fox and says the three things in the chart. Which comment on Hieu’s work is right?"},
          {"vi":"Sai ý 2, vì chỉ có ốc sên ăn lá dâu","en":"Wrong at point 2, because only the snail eats the leaf"},
          [{"vi":"Sai ý 1, vì lá dâu lấy thức ăn từ ốc sên","en":"Wrong at point 1, because the leaf gets its food from the snail","loi":{"vi":"Mũi tên đầu tiên đi từ lá dâu hay đi tới lá dâu?","en":"Does the first arrow leave the leaf or point to it?"}},
            {"vi":"Sai ý 3, vì mũi tên ấy cho biết gà ăn cáo","en":"Wrong at point 3, because that arrow means the hen eats the fox","loi":{"vi":"Mũi tên chỉ vào con ăn hay con bị ăn?","en":"Does an arrow point to the eater or to the food?"}},
            {"vi":"Đúng hết, không ý nào sai","en":"All correct, no point is wrong","loi":{"vi":"Con chỉ vào từng mũi tên và đọc: thứ này là thức ăn của con nào?","en":"Point at each arrow and say which animal eats that food."}}],
          {"vi":"Mỗi mũi tên chỉ nối thức ăn với con ăn nó ngay sau đó. Trong chuỗi này ốc sên ăn lá dâu, gà ăn ốc sên, cáo ăn gà.","en":"Each arrow links a food only to the animal right after it. In this chain the snail eats the leaf, the hen eats the snail and the fox eats the hen."},
          {"loai":"day","o":[{"vi":"Lá dâu tự làm ra thức ăn","en":"The leaf makes its food"},{"vi":"Cả ba con vật ăn lá dâu","en":"All three eat the leaf"},{"vi":"Mũi tên cuối: cáo ăn gà","en":"Last arrow: fox eats hen"}],"alt":{"vi":"Dãy 3 bước: Lá dâu tự làm ra thức ăn; Cả ba con vật ăn lá dâu; Mũi tên cuối: cáo ăn gà.","en":"Three steps: The leaf makes its food; All three eat the leaf; Last arrow: fox eats hen."}}),
        q("s4-fc-read-tt8", "s4-food-chains", 0,
          {"vi":"Chim sẻ ăn hạt hướng dương nên có chuỗi Hướng dương → Chim sẻ → Diều hâu. Chim sẻ còn ăn châu chấu, châu chấu ăn lá hướng dương. Nếu vẽ chuỗi có cả bốn sinh vật thì chim sẻ là mắt xích thứ mấy?","en":"Sparrows eat sunflower seeds, so there is a chain Sunflower → Sparrow → Hawk. Sparrows also eat grasshoppers, which eat sunflower leaves. In a chain with all four living things, which link is the sparrow?"},
          {"vi":"Thứ ba","en":"The third"},
          [{"vi":"Thứ nhất","en":"The first","loi":{"vi":"Sinh vật nào tự làm ra thức ăn và đứng đầu chuỗi?","en":"Which one makes its own food and comes first?"}},
            {"vi":"Thứ hai","en":"The second","loi":{"vi":"Châu chấu ăn lá hướng dương thì phải đứng ở đâu?","en":"Grasshoppers eat the leaves. Where must they go?"}},
            {"vi":"Thứ tư","en":"The fourth","loi":{"vi":"Con nào ăn chim sẻ và phải đứng sau chim sẻ?","en":"What eats the sparrow and must come after it?"}}],
          {"vi":"Chuỗi đủ bốn là Hướng dương → Châu chấu → Chim sẻ → Diều hâu. Một con vật có thể đứng ở chỗ khác nhau trong các chuỗi khác nhau.","en":"The full chain is Sunflower → Grasshopper → Sparrow → Hawk. An animal can have a different place in different chains."}),
        q("s4-fc-balance-tt5", "s4-food-chains", 2,
          {"vi":"Vườn có chuỗi Lá rau → Sâu → Chim sâu. Người ta phun một loại thuốc chỉ diệt sâu. Thảo đoán chuyện lúc đầu như sơ đồ. Con xem từng bước rồi cho biết: bài này đúng chưa?","en":"A garden has the chain Leaves → Caterpillar → Warbler. A spray that kills only caterpillars is used. Thao guesses what happens at first, as the chart shows. Check each step: is this work right?"},
          {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong"},
          [{"vi":"Sai bước 1, vì chim sâu ít đi trước, rồi mới tới sâu","en":"Wrong at step 1, because the birds go first, then the caterpillars","loi":{"vi":"Loại thuốc trong đề tác động tới con nào trước?","en":"Which animal does this spray affect first?"}},
            {"vi":"Sai bước 2, vì sâu ít đi thì lá rau cũng ít đi","en":"Wrong at step 2, because fewer caterpillars means fewer leaves","loi":{"vi":"Sâu ăn gì? Bớt sâu thì thứ đó thế nào?","en":"What do caterpillars eat? With fewer of them, what happens to it?"}},
            {"vi":"Sai bước 3, vì chim không ăn rau nên vẫn đông","en":"Wrong at step 3, because birds do not eat leaves, so they all stay","loi":{"vi":"Chim sâu ăn gì để sống?","en":"What does the warbler live on?"}}],
          {"vi":"Sâu ít đi thì lá rau bớt bị ăn, còn chim sâu thiếu mồi. Diệt hết sâu có lợi cho rau lúc đầu, nhưng cũng làm vườn vắng chim bắt sâu.","en":"With fewer caterpillars, fewer leaves are eaten, but the birds lack food. Killing them all helps the leaves at first, but the garden also loses the birds that eat caterpillars."},
          {"loai":"day","o":[{"vi":"Sâu ít đi rất nhanh","en":"Caterpillars drop fast"},{"vi":"Lá rau ít bị ăn hơn","en":"Fewer leaves are eaten"},{"vi":"Chim thiếu mồi, bay đi bớt","en":"Birds lack food, some leave"}],"alt":{"vi":"Dãy 3 bước: Sâu ít đi rất nhanh; Lá rau ít bị ăn hơn; Chim thiếu mồi, bay đi bớt.","en":"Three steps: Caterpillars drop fast; Fewer leaves are eaten; Birds lack food, some leave."}}),
        q("s4-fc-balance-tt6", "s4-food-chains", 1,
          {"vi":"Ruộng có chuỗi Lúa → Chuột → Rắn. Biểu đồ ghi số chuột trong ba tháng người ta bắt bớt rắn. Nếu sang tháng 4 không ai bắt rắn nữa và rắn về đông lại thì lúc đầu số chuột dễ thế nào?","en":"A field has the chain Rice → Rat → Snake. The chart shows the number of rats in three months when people were catching snakes. If in April nobody catches snakes and many come back, what is likely at first?"},
          {"vi":"Giảm dần, xuống dưới 60 con","en":"It slowly falls below 60"},
          [{"vi":"Tăng tiếp, lên chừng 80 con","en":"It keeps rising to about 80","loi":{"vi":"Vì sao ba tháng qua chuột tăng? Điều đó còn đúng ở tháng 4 không?","en":"Why did rats rise before? Is that still true in April?"}},
            {"vi":"Giữ nguyên, đúng 60 con","en":"It stays at exactly 60","loi":{"vi":"Rắn nhiều hơn thì mỗi ngày chuột bị bắt nhiều hay ít hơn?","en":"With more snakes, are more or fewer rats caught each day?"}},
            {"vi":"Hết sạch chuột ngay hôm đầu","en":"All rats are gone on day one","loi":{"vi":"Rắn có ăn hết 60 con chuột trong một ngày được không?","en":"Could the snakes eat 60 rats in one day?"}}],
          {"vi":"Chuột tăng vì thiếu rắn, không phải lúc nào cũng tăng. Rắn về thì chuột bị bắt nhiều hơn nên giảm dần. Gặp rắn con phải tránh xa và báo người lớn.","en":"Rats rose because there were few snakes, not by habit. When snakes return, more rats are caught and the number falls. If you see a snake, keep away and tell an adult."},
          {"loai":"cot","donVi":{"vi":"con chuột","en":"rats"},"vach":20,"cot":[{"so":20,"nhan":{"vi":"Tháng 1","en":"January"}},{"so":40,"nhan":{"vi":"Tháng 2","en":"February"}},{"so":60,"nhan":{"vi":"Tháng 3","en":"March"}}],"alt":{"vi":"Biểu đồ cột, đơn vị con chuột, mỗi vạch 20: Tháng 1 20, Tháng 2 40, Tháng 3 60.","en":"Bar chart in rats, 20 per mark: January 20, February 40, March 60."}}),
        q("s4-fc-balance-tt7", "s4-food-chains", 0,
          {"vi":"Đầm nước có chuỗi Tảo → Tép → Cá nhỏ → Cò. Cò bay đi hết. Uyên đoán chuyện lúc đầu như sơ đồ. Uyên làm đúng hết chưa, hay sai ở đâu?","en":"A pond has the chain Algae → Shrimp → Small fish → Stork. All the storks fly away. Uyen guesses what happens at first, as the chart shows. Is it all correct, or where does Uyen go wrong?"},
          {"vi":"Sai bước 3, vì bớt tép ăn thì tảo nhiều lên","en":"Wrong at step 3, because with fewer shrimp, algae increase"},
          [{"vi":"Sai bước 1, vì mất cò thì cá nhỏ cũng ít đi","en":"Wrong at step 1, because without storks, small fish drop too","loi":{"vi":"Cò ăn cá nhỏ. Cò đi rồi thì cá nhỏ bị bắt nhiều hay ít?","en":"Storks eat small fish. With none left, are more or fewer caught?"}},
            {"vi":"Sai bước 2, vì nhiều cá nhỏ thì tép cũng nhiều lên","en":"Wrong at step 2, because more small fish means more shrimp","loi":{"vi":"Cá nhỏ ăn gì trong chuỗi này?","en":"What do small fish eat in this chain?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Với mỗi con, con tự hỏi: thứ ăn nó nhiều lên hay ít đi?","en":"For each one ask: are there more or fewer things eating it?"}}],
          {"vi":"Đi từng mắt xích: mất cò thì cá nhỏ nhiều lên, tép bị ăn nhiều nên ít đi, tảo bớt bị ăn nên nhiều lên. Mất một loài, cả chuỗi thay đổi theo.","en":"Go link by link: no storks, more small fish; more fish, fewer shrimp; fewer shrimp, more algae. Losing one kind changes the whole chain."},
          {"loai":"day","o":[{"vi":"Cá nhỏ nhiều lên","en":"Small fish increase"},{"vi":"Tép bị ăn nhiều nên ít đi","en":"Shrimp eaten more: they drop"},{"vi":"Tép ít đi nên tảo ít đi","en":"Fewer shrimp: algae drop"}],"alt":{"vi":"Dãy 3 bước: Cá nhỏ nhiều lên; Tép bị ăn nhiều nên ít đi; Tép ít đi nên tảo ít đi.","en":"Three steps: Small fish increase; Shrimp eaten more: they drop; Fewer shrimp: algae drop."}}),
        q("s4-fc-balance-tt8", "s4-food-chains", 3,
          {"vi":"Hồ có chuỗi thức ăn như sơ đồ. Khi bồ nông bay đi, cá quả nhiều lên. Nếu bồ nông vẫn ở lại, nhưng rong bị vớt gần hết thì cá quả dễ thế nào?","en":"A lake has the food chain in the chart. When the pelicans leave, snakeheads increase. If the pelicans stay but nearly all the waterweed is taken out, what is likely for the snakeheads?"},
          {"vi":"Ít đi, vì cá nhỏ cũng ít đi","en":"They drop, as small fish drop"},
          [{"vi":"Nhiều lên, như lúc bồ nông đi","en":"They increase, as before","loi":{"vi":"Lúc bồ nông đi, cá quả bớt bị ăn. Lần này có thế không?","en":"When pelicans left, fewer snakeheads were eaten. Is that so now?"}},
            {"vi":"Như cũ, vì cá quả không ăn rong","en":"No change, as they do not eat weed","loi":{"vi":"Cá quả ăn cá nhỏ. Cá nhỏ sống nhờ thứ gì?","en":"Snakeheads eat small fish. What do small fish live on?"}},
            {"vi":"Nhiều lên, vì hồ thoáng hơn","en":"They increase, with more open water","loi":{"vi":"Hồ thoáng hơn, nhưng thức ăn của cá quả còn nhiều không?","en":"There is more open water, but is there still plenty to eat?"}}],
          {"vi":"Hết rong thì cá nhỏ thiếu thức ăn và ít đi, cá quả thiếu mồi nên ít đi theo. Con vật không ăn cây vẫn cần tới cây.","en":"Without weed, small fish lack food and drop, so snakeheads lack food and drop too. Animals that never eat plants still depend on them."},
          {"loai":"day","o":[{"vi":"Rong","en":"Waterweed"},{"vi":"Cá nhỏ","en":"Small fish"},{"vi":"Cá quả","en":"Snakehead"},{"vi":"Bồ nông","en":"Pelican"}],"alt":{"vi":"Dãy 3 bước: Rong; Cá nhỏ; Cá quả; Bồ nông.","en":"Three steps: Waterweed; Small fish; Snakehead; Pelican."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { khoahoc4: KL.khoahoc4TimLoi2Drills };
})(typeof window === 'undefined' ? globalThis : window);
