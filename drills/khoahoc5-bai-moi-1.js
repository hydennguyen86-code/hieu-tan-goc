/* Bộ luyện Khoa học 5 cho các bài lớp 5 mới: 2 kĩ năng, mỗi kĩ năng 4 câu (de1, de2 hiểu và dùng; tt1, tt2 đời thực, đổi một điều).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s5-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop5-bai-moi-2.test.js.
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

  KL.khoahoc5BaiMoi1Drills = [
    {
      id: "khoahoc5-bm-mach-dien", title: {"vi":"Khoa học 5 · Mạch điện","en":"Science 5 · Circuits"}, goal: GOAL,
      levels: [
        lv("s5-ec-loop", "Mạch kín, mạch hở", "Closed and open circuits"),
        lv("s5-ec-materials-safety", "Vật dẫn điện và an toàn", "Conductors and safety")
      ],
      questions: [
        q("s5-ec-loop-de1", "s5-circuit", 1,
          {"vi":"Bảng ghi tình trạng các chỗ nối của bốn mạch điện nhỏ (mỗi mạch có 1 pin mới, 1 bóng đèn tốt và 1 công tắc). Mạch nào làm bóng đèn sáng?","en":"The table lists the connections of four small circuits (each has 1 fresh cell, 1 working bulb, and 1 switch). Which circuit lights the bulb?"},
          {"vi":"Mạch 3","en":"Loop 3"},
          [{"vi":"Mạch 1","en":"Loop 1","loi":{"vi":"Công tắc đã đóng nhưng vòng mạch vẫn còn một chỗ hở. Bóng đèn chỉ sáng khi toàn bộ đường nối giữa hai cực pin đều liền.","en":"The switch is closed, yet one connection is still open. A bulb only lights when the entire loop between both poles is unbroken."}},
            {"vi":"Mạch 2","en":"Loop 2","loi":{"vi":"Hai đầu pin đã nối liền nhưng công tắc đang tạo khe hở trong mạch. Hãy kiểm tra lại trạng thái của công tắc.","en":"Both cell poles are joined, yet the switch leaves a gap in the loop. Check the state of the switch."}},
            {"vi":"Mạch 4","en":"Loop 4","loi":{"vi":"Công tắc đã đóng nhưng một đầu pin chưa nối liền vào vòng mạch. Chỉ một chỗ hở cũng làm mạch ngừng dẫn.","en":"The switch is closed, yet one pole of the cell is not joined. Even a single gap breaks the circuit."}}],
          {"vi":"Chỉ Mạch 3 có cả cực dương, cực âm nối liền và công tắc đang đóng nên tạo thành mạch kín làm bóng đèn sáng.","en":"Only Loop 3 has both poles joined and the switch closed, forming a complete closed circuit that lights the bulb."},
          {"loai":"bang","cot":[{"vi":"Mạch","en":"Loop"},{"vi":"Cực +","en":"+ end"},{"vi":"Cực −","en":"− end"},{"vi":"Công tắc","en":"Switch"}],"hang":[[{"vi":"Mạch 1","en":"Loop 1"},{"vi":"Liền","en":"Joined"},{"vi":"Hở","en":"Open"},{"vi":"Đóng","en":"Closed"}],[{"vi":"Mạch 2","en":"Loop 2"},{"vi":"Liền","en":"Joined"},{"vi":"Liền","en":"Joined"},{"vi":"Ngắt","en":"Open"}],[{"vi":"Mạch 3","en":"Loop 3"},{"vi":"Liền","en":"Joined"},{"vi":"Liền","en":"Joined"},{"vi":"Đóng","en":"Closed"}],[{"vi":"Mạch 4","en":"Loop 4"},{"vi":"Hở","en":"Open"},{"vi":"Liền","en":"Joined"},{"vi":"Đóng","en":"Closed"}]],"alt":{"vi":"Bảng 4 mạch: Mạch 1 cực + liền, cực − hở, công tắc đóng; Mạch 2 liền, liền, ngắt; Mạch 3 liền, liền, đóng; Mạch 4 hở, liền, đóng.","en":"Table of 4 loops: Loop 1 + joined, − open, closed; Loop 2 joined, joined, open; Loop 3 joined, joined, closed; Loop 4 open, joined, closed."}}),
        q("s5-ec-loop-de2", "s5-circuit", 3,
          {"vi":"Bóng đèn trong mạch pin 1,5 V đang sáng. Muốn tắt đèn mà không tháo pin, con làm thế nào?","en":"The bulb in a 1.5 V cell circuit is on. How can you turn it off without taking the cell out?"},
          {"vi":"Ngắt công tắc để tạo mạch hở","en":"Open the switch to break the loop"},
          [{"vi":"Đóng công tắc để tạo mạch kín","en":"Close the switch to join the loop","loi":{"vi":"Cách này nối liền hai đầu dây lại với nhau. Hãy nhớ trạng thái mạch kín làm bóng đèn sáng hay tắt.","en":"This joins the two wire ends together. Remember whether a closed circuit turns the bulb on or off."}},
            {"vi":"Đặt bóng đèn ra xa viên pin hơn","en":"Move the bulb away from the cell","loi":{"vi":"Đặt xa hơn mà dây vẫn nối thì vòng mạch có hở ra không? Con lần theo đường dây xem.","en":"If the bulb is further away but still wired up, is there a gap? Trace the wires and see."}},
            {"vi":"Đổi sang dây đồng ngắn hơn nữa","en":"Swap in a shorter copper wire","loi":{"vi":"Dây đồng ngắn hơn vẫn là vật dẫn điện nối kín mạch. Muốn đèn tắt phải tạo ra một khoảng hở trong mạch.","en":"A shorter copper wire still conducts and keeps the circuit closed. Turning the bulb off requires a gap in the loop."}}],
          {"vi":"Ngắt công tắc tạo ra khe hở trong đường dây nối, biến mạch kín thành mạch hở nên bóng đèn tắt ngay.","en":"Opening the switch creates a gap in the loop, turning the closed circuit into an open circuit so the bulb goes off."}),
        q("s5-ec-loop-tt1", "s5-circuit", 0,
          {"vi":"Trong chiếc đèn đồ chơi dùng 1 pin nhỏ 1,5 V, dây nối từ cực dương đã chạm bóng đèn, nhưng sợi dây nối từ bóng đèn về cực âm bị tuột ra. Lúc đó bóng đèn thế nào?","en":"In a toy lamp with one 1.5 V cell, the wire from the positive end touches the bulb, but the wire returning to the negative end comes loose. What happens to the bulb?"},
          {"vi":"Không sáng vì mạch bị hở","en":"Stays off, circuit is open"},
          [{"vi":"Sáng yếu vì còn một cực nối","en":"Glows dimly from one pole","loi":{"vi":"Nhận xét này tưởng nối một cực cũng đủ tạo chút ánh sáng. Thử lần theo vòng dây từ cực dương qua đèn xem có về được cực âm không.","en":"This assumes one connected pole gives dim light. Trace the path from the positive end through the bulb to see if it reaches the negative end."}},
            {"vi":"Sáng bình thường rồi mới tắt","en":"Lights up then fades out","loi":{"vi":"Bóng đèn không giữ sẵn điện để tự sáng khi vòng mạch đã đứt. Mạch hở thì đèn tắt ngay lập tức.","en":"A bulb does not store electricity to stay lit once the loop breaks. An open circuit stops the light immediately."}},
            {"vi":"Sáng mạnh vì dòng điện dồn lại","en":"Glows brightly as charge builds","loi":{"vi":"Khi mạch bị hở, không có dòng điện chạy qua bóng đèn chứ không phải dòng điện dồn lại làm đèn sáng hơn.","en":"When a circuit is open, electricity cannot flow through the bulb at all rather than building up."}}],
          {"vi":"Sợi dây về cực âm bị tuột làm mạch điện bị hở. Không có vòng kín nối đủ hai cực pin nên bóng đèn không sáng.","en":"The loose wire to the negative pole breaks the loop. Without a closed circuit connecting both poles of the cell, the bulb stays off."}),
        q("s5-ec-loop-tt2", "s5-circuit", 2,
          {"vi":"Mạch chỉ có một vòng dây, một pin, một bóng đèn và hai công tắc. An đóng công tắc thứ nhất, công tắc thứ hai vẫn ngắt. Bóng đèn thế nào?","en":"A circuit is one single loop with a cell, a bulb and two switches. An closes the first switch; the second stays open. What does the bulb do?"},
          {"vi":"Không sáng, mạch còn chỗ hở","en":"Stays off, there is still a gap"},
          [{"vi":"Sáng, vì có công tắc đã đóng","en":"Lights up, one switch is closed","loi":{"vi":"Con lần theo vòng dây từ cực này sang cực kia của pin. Đường đi có liền hết không?","en":"Trace the loop from one end of the cell to the other. Is it joined all the way?"}},
            {"vi":"Sáng yếu bằng một nửa","en":"Lights up half as bright","loi":{"vi":"Hai công tắc không chia đôi ánh sáng. Con xem chỗ công tắc thứ hai, dây có liền không?","en":"Two switches do not halve the light. Look at the second switch: is the wire joined there?"}},
            {"vi":"Sáng, nếu công tắc hở ở sau đèn","en":"Lights up if the gap is after the bulb","loi":{"vi":"Chỗ hở nằm trước hay sau bóng đèn thì vòng dây có còn liền không?","en":"Whether the gap is before or after the bulb, is the loop still joined?"}}],
          {"vi":"Đèn chỉ sáng khi cả vòng dây liền. Công tắc thứ hai còn ngắt nên mạch hở, bóng đèn không sáng.","en":"The bulb lights only when the whole loop is joined. The second switch is still open, so the bulb stays off."}),
        q("s5-ec-materials-safety-de1", "s5-circuit", 2,
          {"vi":"Trong thí nghiệm pin nhỏ 1,5 V có công tắc đã đóng, đặt phần ghi trong bảng của từng vật nối qua khoảng thử. Vật nào làm bóng đèn sáng?","en":"In a 1.5 V cell circuit with a closed switch, the listed part of each item is placed across the test gap. Which item lights the bulb?"},
          {"vi":"Chìa khóa (thân đồng)","en":"House key (brass blade)"},
          [{"vi":"Bút bi (vỏ nhựa)","en":"Ball pen (plastic case)","loi":{"vi":"Cách này tưởng có vật nối qua khoảng thử là đèn sáng. Hãy nhớ nhựa là vật dẫn điện hay vật cách điện.","en":"This assumes any object bridging the gap lights the bulb. Recall whether plastic conducts or insulates electricity."}},
            {"vi":"Dép đi nhà (đế cao su)","en":"Slipper (rubber sole)","loi":{"vi":"Cao su là chất liệu thường dùng bọc tay cầm dụng cụ điện vì nó ngăn dòng điện đi qua.","en":"Rubber is commonly used to coat tool handles because it stops electricity from passing through."}},
            {"vi":"Thìa bếp (cán gỗ khô)","en":"Spoon (dry wood)","loi":{"vi":"Gỗ khô tuy cứng nhưng không phải kim loại nên không cho dòng điện chạy qua trong mạch pin 1,5 V.","en":"Dry wood is hard, yet it is not a metal and does not let electricity flow in a 1.5 V circuit."}}],
          {"vi":"Thân chìa khóa làm bằng đồng (kim loại) là vật dẫn điện nên nối kín mạch làm đèn sáng. Nhựa, cao su và gỗ khô đều cách điện.","en":"The brass blade of the key is metal, a conductor that closes the circuit and lights the bulb. Plastic, rubber, and dry wood insulate."},
          {"loai":"bang","cot":[{"vi":"Vật","en":"Item"},{"vi":"Phần chạm","en":"Part"}],"hang":[[{"vi":"Bút bi","en":"Ball pen"},{"vi":"Vỏ nhựa","en":"Plastic case"}],[{"vi":"Dép đi nhà","en":"Slipper"},{"vi":"Đế cao su","en":"Rubber sole"}],[{"vi":"Chìa khóa","en":"House key"},{"vi":"Thân đồng","en":"Brass blade"}],[{"vi":"Thìa bếp","en":"Spoon"},{"vi":"Cán gỗ khô","en":"Dry wood"}]],"alt":{"vi":"Bảng 4 vật và phần chạm vào khoảng thử: Bút bi (vỏ nhựa), Dép đi nhà (đế cao su), Chìa khóa (thân đồng), Thìa bếp (cán gỗ khô).","en":"Table of 4 items and contact parts: Ball pen (plastic case), Slipper (rubber sole), House key (brass blade), Spoon (dry wood)."}}),
        q("s5-ec-materials-safety-de2", "s5-circuit", 0,
          {"vi":"Trong thí nghiệm pin nhỏ 1,5 V, mỗi nhóm gồm hai vật khô như bảng. Nhóm nào mà cả hai vật đều là vật dẫn điện?","en":"In a 1.5 V cell experiment, each group has two dry items as shown. In which group are both items conductors?"},
          {"vi":"Nhóm A","en":"Group A"},
          [{"vi":"Nhóm B","en":"Group B","loi":{"vi":"Nhóm này có một vật bằng kim loại và một vật bằng gỗ khô. Hãy kiểm tra lại xem gỗ khô có dẫn điện không.","en":"This group has one metal item and one dry wooden item. Check whether dry wood conducts electricity."}},
            {"vi":"Nhóm C","en":"Group C","loi":{"vi":"Cả hai vật trong nhóm này đều cứng hoặc sáng bóng nhưng không phải kim loại. Hãy nhớ lại nhóm vật cách điện.","en":"Both items here are hard or shiny, yet neither is metal. Recall which materials are insulators."}},
            {"vi":"Nhóm D","en":"Group D","loi":{"vi":"Nhóm này chỉ có một vật bằng kim loại, còn vật kia làm bằng nhựa. Cần tìm nhóm mà cả hai vật đều dẫn điện.","en":"Only one item in this group is metal while the other is plastic. Find the group where both items conduct."}}],
          {"vi":"Nhóm A gồm kẹp sắt và giấy bạc (nhôm), cả hai đều là kim loại nên đều là vật dẫn điện.","en":"Group A has a metal paperclip and aluminium foil; both are metals, so both are electrical conductors."},
          {"loai":"bang","cot":[{"vi":"Nhóm","en":"Group"},{"vi":"Vật 1","en":"Item 1"},{"vi":"Vật 2","en":"Item 2"}],"hang":[[{"vi":"Nhóm A","en":"Group A"},{"vi":"Kẹp sắt","en":"Paperclip"},{"vi":"Giấy bạc","en":"Foil"}],[{"vi":"Nhóm B","en":"Group B"},{"vi":"Thìa gỗ","en":"Wood"},{"vi":"Kẹp sắt","en":"Paperclip"}],[{"vi":"Nhóm C","en":"Group C"},{"vi":"Cốc kính","en":"Glass cup"},{"vi":"Bút nhựa","en":"Pen"}],[{"vi":"Nhóm D","en":"Group D"},{"vi":"Giấy bạc","en":"Foil"},{"vi":"Dép nhựa","en":"Slipper"}]],"alt":{"vi":"Bảng 4 nhóm vật khô: Nhóm A kẹp sắt và giấy bạc; Nhóm B thìa gỗ và kẹp sắt; Nhóm C cốc kính và bút nhựa; Nhóm D giấy bạc và dép nhựa.","en":"Table of 4 dry pairs: Group A paperclip and foil; Group B wood and paperclip; Group C glass cup and pen; Group D foil and slipper."}}),
        q("s5-ec-materials-safety-tt1", "s5-circuit", 3,
          {"vi":"Nước mưa tạt ướt ổ cắm điện trong nhà. Vì sao con phải đứng xa và báo ngay người lớn?","en":"Rain has splashed onto a wall socket indoors. Why must you stay away and tell an adult at once?"},
          {"vi":"Nước mưa có thể dẫn điện tới người","en":"Rainwater can carry electricity to you"},
          [{"vi":"Nước làm ổ cắm hết điện","en":"Water uses up the electricity","loi":{"vi":"Ổ cắm vẫn nối với đường dây điện của nhà. Nước có làm mất nguồn điện ấy không?","en":"The socket is still joined to the house wiring. Can water take that supply away?"}},
            {"vi":"Nước làm nhựa của ổ cắm mềm ra","en":"Water makes the plastic go soft","loi":{"vi":"Con nghĩ tới chiếc cốc nhựa đựng nước: nhựa có mềm ra không? Nguy hiểm nằm ở chỗ khác.","en":"Think of a plastic cup full of water: does it go soft? The danger is something else."}},
            {"vi":"Nước mưa tự sinh ra điện","en":"Rainwater makes its own electricity","loi":{"vi":"Nước mưa trong xô có làm đèn sáng được không? Con nghĩ xem điện ở đây từ đâu tới.","en":"Can rainwater in a bucket light a bulb? Think where the electricity here comes from."}}],
          {"vi":"Nước mưa và nước máy có thể dẫn điện. Chạm vào ổ cắm ướt có thể bị điện giật, nên con đứng xa và gọi người lớn ngắt điện.","en":"Rainwater and tap water can conduct electricity. Touching a wet socket can give an electric shock, so stay away and ask an adult to switch the power off."}),
        q("s5-ec-materials-safety-tt2", "s5-circuit", 1,
          {"vi":"Trong mạch pin nhỏ 1,5 V có công tắc đóng, đặt mẩu giấy bạc nối qua khoảng thử thì đèn sáng. Nếu thay giấy bạc bằng cốc thuỷ tinh khô thì đèn thế nào?","en":"In a 1.5 V cell circuit with a closed switch, foil across the gap lights the bulb. If dry glass replaces the foil, what happens?"},
          {"vi":"Đèn tắt vì thuỷ tinh cách điện","en":"Goes off, glass is an insulator"},
          [{"vi":"Đèn vẫn sáng vì cốc sáng bóng","en":"Stays on, glass is shiny","loi":{"vi":"Bề mặt sáng bóng không có nghĩa là dẫn điện. Hãy nhớ nhóm chất dẫn điện chủ yếu là các kim loại.","en":"A shiny surface does not mean a material conducts electricity. Remember that conductors are mainly metals."}},
            {"vi":"Đèn sáng hơn vì thuỷ tinh trong","en":"Glows brighter, glass is clear","loi":{"vi":"Thuỷ tinh cho ánh sáng đi qua nhưng không cho dòng điện chạy qua. Hai tính chất này khác nhau hoàn toàn.","en":"Glass lets light pass through, yet it does not let electricity flow. Those are two different properties."}},
            {"vi":"Đèn vẫn sáng vì đã nối kín khe","en":"Stays on, gap is bridged","loi":{"vi":"Đặt vật vào khoảng thử chỉ nối kín mạch điện khi vật đó dẫn điện; vật cách điện vẫn làm mạch bị hở.","en":"Placing an object in the gap only completes the circuit if it conducts; an insulator still leaves the circuit open."}}],
          {"vi":"Lúc đầu giấy bạc (nhôm) dẫn điện nên đèn sáng. Khi thay bằng thuỷ tinh là vật cách điện, mạch bị hở nên đèn tắt.","en":"At first aluminium foil conducts so the bulb lights. Replacing it with glass, an insulator, opens the circuit so the bulb goes off."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { khoahoc5: KL.khoahoc5BaiMoi1Drills };
})(typeof window === 'undefined' ? globalThis : window);
