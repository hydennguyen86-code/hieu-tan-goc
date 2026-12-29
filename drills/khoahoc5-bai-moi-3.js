/* Bộ luyện Khoa học 5 cho các bài mới, phần 4: 4 kĩ năng, mỗi kĩ năng 4 câu (de1, de2 hiểu và dùng; tt1, tt2 đời thực, đổi một điều).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s5-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop45-bai-moi-3.test.js.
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
    var kind = /Nhận xét nào đúng/.test(prompt.vi) ? 'find-error' : /Nếu /.test(prompt.vi) ? 'what-if' : /-tt\d$/.test(id) ? 'real-world' : /\d/.test(right.vi) ? 'compute' : 'explain';
    var x = { id: id, type: 'mcq', kind: kind, level: id.replace(/-(de|tt)\d$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 4 }; }
  var GOAL = { vi: 'Mỗi kĩ năng 4 câu: hiểu, dùng, gặp ngoài đời và đổi một điều.', en: 'Four questions per skill: understand, use, real life, and change one thing.' };

  KL.khoahoc5BaiMoi3Drills = [
    {
      id: "khoahoc5-bm-chat-moi", title: {"vi":"Khoa học 5 · Chất cũ hay chất mới","en":"Science 5 · Same or new substance"}, goal: GOAL,
      levels: [
        lv("s5-ns-distinguish", "Chất cũ hay chất mới", "Same or new substance"),
        lv("s5-ns-protect", "Giữ đồ vật lâu hỏng", "Making things last")
      ],
      questions: [
        q("s5-ns-distinguish-de1", "s5-new-substance", 1,
          {"vi":"Quan sát bảng ghi bốn sự việc ở nhà. Trường hợp nào tạo ra chất mới?","en":"Look at the table of four changes at home. Which case produces a new substance?"},
          {"vi":"Đậu phụ để nóng bị nhớt, mùi chua","en":"Tofu left warm turns slimy and sour"},
          [{"vi":"Đường khuấy tan đều trong nước lọc","en":"Sugar stirred until clear in water","loi":{"vi":"Hạt đường chỉ tách nhỏ ra và hoà vào nước chứ không biến thành chất khác. Hãy tự hỏi chất ban đầu còn không.","en":"Sugar only breaks into tiny dissolved parts without turning into a new substance. Ask whether the original substance remains."}},
            {"vi":"Sáp màu bị bẻ gãy thành hai khúc","en":"A wax crayon snapped into two bits","loi":{"vi":"Bẻ gãy chỉ làm thay đổi kích thước và hình dạng, còn chất liệu của từng khúc vẫn giữ nguyên như cũ.","en":"Snapping only changes size and shape, while the material of each piece stays the same."}},
            {"vi":"Nước mía đặt ngăn đá đông cứng lại","en":"Cane juice frozen hard in a freezer","loi":{"vi":"Đông đá chỉ là sự chuyển từ thể lỏng sang thể rắn. Khi để ra ngoài tan chảy, chất vẫn quay lại như cũ.","en":"Freezing only changes liquid into solid. When thawed again, the original liquid returns unchanged."}}],
          {"vi":"Đậu phụ bị hỏng xuất hiện lớp nhớt và mùi chua khác hẳn ban đầu nên đã tạo ra chất mới. Ba trường hợp kia chỉ tan, gãy hoặc đổi thể.","en":"Spoiled tofu develops slime and a sour smell unlike the original, showing a new substance. The other three only dissolve, break or freeze."},
          {"loai":"bang","cot":[{"vi":"Vật","en":"Item"},{"vi":"Tác động","en":"Action"},{"vi":"Kết quả","en":"Outcome"}],"hang":[[{"vi":"Đường","en":"Sugar"},{"vi":"Pha nước","en":"In water"},{"vi":"Tan trong","en":"Dissolved"}],[{"vi":"Sáp màu","en":"Crayon"},{"vi":"Bẻ đôi","en":"Snap"},{"vi":"Hai khúc","en":"Two bits"}],[{"vi":"Đậu phụ","en":"Tofu"},{"vi":"Để nóng","en":"Left warm"},{"vi":"Nhớt chua","en":"Slimy"}],[{"vi":"Nước mía","en":"Juice"},{"vi":"Đông đá","en":"Freeze"},{"vi":"Cứng lạnh","en":"Frozen"}]],"alt":{"vi":"Bảng bốn trường hợp: Đường pha nước tan trong; Sáp màu bẻ đôi thành hai khúc; Đậu phụ để nóng bị nhớt chua; Nước mía đông đá thành cứng lạnh.","en":"Table of four cases: Sugar in water dissolved; Crayon snapped into two bits; Tofu left warm turns slimy; Juice frozen turns solid."}}),
        q("s5-ns-distinguish-de2", "s5-new-substance", 3,
          {"vi":"Thảo xét xem bánh quy bị bóp vụn có tạo ra chất mới không qua ba bước dưới đây. Nhận xét nào đúng về bài làm của Thảo?","en":"Thao checks whether crumbling a biscuit creates a new substance in the three steps below. Which statement about Thao's work is right?"},
          {"vi":"Đúng hết, lập luận và kết luận khớp nhau","en":"All right: reasons and conclusion match"},
          [{"vi":"Sai từ bước đầu vì bánh không đổi hình","en":"Wrong in step one: shape did not change","loi":{"vi":"Khi bị bóp vụn, miếng bánh nguyên đã tách thành nhiều mảnh nhỏ, rõ ràng hình dạng và kích thước đã thay đổi.","en":"When crumbled, a whole biscuit breaks into small pieces, so its shape and size clearly changed."}},
            {"vi":"Sai ở bước hai vì màu bánh đã khác hẳn","en":"Wrong in step two: the colour changed","loi":{"vi":"Bóp nhỏ bằng tay không làm đổi màu hay sinh mùi lạ cho bánh quy. Mỗi mảnh vụn vẫn giữ màu sắc như miếng bánh ban đầu.","en":"Crumbling by hand does not create a new colour or smell. Each crumb keeps the same colour as the whole biscuit."}},
            {"vi":"Sai ở bước cuối vì vụn không ghép lại được","en":"Wrong at the end: crumbs cannot rejoin","loi":{"vi":"Không ghép lại nguyên vẹn không có nghĩa là tạo chất mới. Hãy nhớ câu hỏi cốt lõi: chất bánh ban đầu còn hay không.","en":"Not being able to glue pieces back does not mean a new substance formed. Ask whether the biscuit material is still there."}}],
          {"vi":"Thảo làm đúng cả ba bước: bánh quy bóp vụn chỉ đổi kích thước, tính chất vẫn giữ nguyên nên vẫn là chất cũ.","en":"All three steps are right: crumbling only changes piece size while keeping the biscuit's properties, so it is the same substance."},
          {"loai":"day","o":[{"vi":"Bánh vỡ thành nhiều vụn nhỏ","en":"Biscuit breaks into tiny crumbs"},{"vi":"Màu, mùi, tính chất vẫn như cũ","en":"Colour and smell stay the same"},{"vi":"Kết luận: vẫn là chất cũ","en":"So: still the same substance"}],"alt":{"vi":"Ba ô nối tiếp nhau: Bánh vỡ thành nhiều vụn nhỏ; Màu, mùi, tính chất vẫn như cũ; Kết luận vẫn là chất cũ.","en":"Three linked boxes: Biscuit breaks into tiny crumbs; Colour and smell stay the same; Result still the same substance."}}),
        q("s5-ns-distinguish-tt1", "s5-new-substance", 0,
          {"vi":"Pha một thìa muối hạt vào chậu nước ấm rồi khuấy đều đến khi không còn thấy hạt muối. Muối đã thành chất mới chưa?","en":"A spoon of coarse salt is stirred into warm water until no grains can be seen. Has the salt become a new substance?"},
          {"vi":"Chưa, muối chỉ tan vào nước","en":"No, the salt only dissolved in the water"},
          [{"vi":"Rồi, vì hạt muối đã biến mất hẳn","en":"Yes, because the salt grains vanished","loi":{"vi":"Con chấm thử nước muối trong bếp bao giờ chưa? Vị mặn ấy từ đâu ra?","en":"Have you ever tasted salty soup? Where does the salty taste come from?"}},
            {"vi":"Rồi, vì không nhặt lại từng hạt được","en":"Yes, since grains cannot be picked out","loi":{"vi":"Khó nhặt lại chưa nói được là chất mới. Con nghĩ xem nước khô hết thì trong chậu còn gì.","en":"Being hard to pick out does not prove it is new. Think what is left when all the water dries up."}},
            {"vi":"Chưa, vì nước ấm không thể đổi chất","en":"No, because warm water never changes things","loi":{"vi":"Xi măng gặp nước thì sao? Con xem lại câu “không thể” trong lí do này.","en":"What happens when cement meets water? Look again at the word “never” in this reason."}}],
          {"vi":"Muối chỉ tan thành các phần rất nhỏ hoà trong nước, vẫn là chất muối ban đầu chứ chưa tạo ra chất mới.","en":"Salt only separates into tiny dissolved particles in water and remains salt, not a new substance."}),
        q("s5-ns-distinguish-tt2", "s5-new-substance", 2,
          {"vi":"Mẹ luộc một quả trứng. Lòng trắng trong và lỏng thành trắng đục và cứng. Nếu để quả trứng chín vào tủ lạnh cho nguội hẳn thì lòng trắng thế nào?","en":"Mum boils an egg. The clear, runny egg white turns solid and white. If the cooked egg cools in the fridge, what happens to the egg white?"},
          {"vi":"Vẫn đục và cứng, vì đã thành chất mới","en":"It stays solid: it is a new substance"},
          [{"vi":"Lỏng và trong lại, vì chỉ đổi thể","en":"It turns runny again: only its state changed","loi":{"vi":"Con nhớ lại quả trứng luộc để nguội. Lòng trắng lúc ấy ra sao?","en":"Have you ever peeled a cold boiled egg? What was the white like?"}},
            {"vi":"Vẫn cứng, vì tủ lạnh làm nó đông lại","en":"It stays solid: the fridge froze it","loi":{"vi":"Lòng trắng cứng lại lúc nào: khi luộc nóng hay khi vào tủ lạnh?","en":"When did the white turn solid: in the hot water or in the fridge?"}},
            {"vi":"Lỏng và trong lại, vì nước đã ngấm vào","en":"It turns runny again: water soaked in","loi":{"vi":"Luộc trong nước có làm quả trứng lỏng hơn không? Con so trứng sống với trứng chín.","en":"Does boiling in water make an egg runnier? Compare a raw egg with a cooked one."}}],
          {"vi":"Nước đá chảy ra rồi đông lại được vì chỉ đổi thể. Lòng trắng đã chín thì nguội đi cũng không trở lại như cũ: nó đã biến đổi thành chất mới.","en":"Ice can melt and freeze again because only its state changes. Cooked egg white does not go back when it cools: it has changed into something new."}),
        q("s5-ns-protect-de1", "s5-new-substance", 2,
          {"vi":"Bảng ghi cách cất giữ bốn chiếc kéo sắt ở xưởng may trong mùa ẩm. Chiếc kéo nào bền nhất, ít bị gỉ nhất?","en":"The table shows how four iron scissors are stored in a damp season at a sewing shop. Which pair stays rust-free longest?"},
          {"vi":"Kéo 1","en":"Pair 1"},
          [{"vi":"Kéo 2","en":"Pair 2","loi":{"vi":"Kéo này còn nước và để nơi ẩm. Con nhớ lại sắt cần gặp những gì thì gỉ.","en":"This pair is wet and in a damp place. Recall what iron must meet before it rusts."}},
            {"vi":"Kéo 3","en":"Pair 3","loi":{"vi":"Lau khô là tốt. Nhưng để ở sân ẩm thì vài hôm sau mặt kéo còn khô không?","en":"Drying is good. But after a few days in a damp yard, is the metal still dry?"}},
            {"vi":"Kéo 4","en":"Pair 4","loi":{"vi":"Hộp thì kín, nhưng nước còn trên mặt kéo sẽ đi đâu?","en":"The box is closed, but where does the water on the metal go?"}}],
          {"vi":"Kéo 1 được lau khô, bôi dầu mỏng ngăn không khí và cất trong hộp khô nên tránh được cả nước lẫn hơi ẩm.","en":"Pair 1 is dried, lightly oiled to block air and kept in a dry box, protecting it best from rust."},
          {"loai":"bang","cot":[{"vi":"Kéo","en":"Pair"},{"vi":"Bề mặt","en":"Surface"},{"vi":"Nơi cất","en":"Place"}],"hang":[[{"vi":"Kéo 1","en":"Pair 1"},{"vi":"Lau, dầu","en":"Oiled"},{"vi":"Hộp khô","en":"Dry box"}],[{"vi":"Kéo 2","en":"Pair 2"},{"vi":"Còn ướt","en":"Wet"},{"vi":"Sân ẩm","en":"Damp"}],[{"vi":"Kéo 3","en":"Pair 3"},{"vi":"Lau khô","en":"Dried"},{"vi":"Sân ẩm","en":"Damp"}],[{"vi":"Kéo 4","en":"Pair 4"},{"vi":"Còn ướt","en":"Wet"},{"vi":"Hộp kín","en":"Boxed"}]],"alt":{"vi":"Bảng bốn chiếc kéo sắt: Kéo 1 lau bôi dầu để hộp khô; Kéo 2 còn ướt để sân ẩm; Kéo 3 lau khô để sân ẩm; Kéo 4 còn ướt để hộp kín.","en":"Table of four iron scissors: Pair 1 oiled in dry box; Pair 2 wet in damp yard; Pair 3 dried in damp yard; Pair 4 wet in closed box."}}),
        q("s5-ns-protect-de2", "s5-new-substance", 0,
          {"vi":"Hai việc sau trông khác nhau: đậy kín hộp bánh quy giòn và sơn kín cổng sắt ngoài trời. Điểm giống nhau giữa hai cách này là gì?","en":"Sealing a jar of crisp biscuits and painting an outdoor iron gate look different. What do both actions have in common?"},
          {"vi":"Đều ngăn đồ vật tiếp xúc với ẩm, khí","en":"Both block moisture and air contact"},
          [{"vi":"Đều làm đồ vật lạnh đi để dừng hỏng","en":"Both cool objects down to stop change","loi":{"vi":"Con sờ nắp hộp bánh và cổng sắt đã sơn: chúng có lạnh hơn đồ vật xung quanh không?","en":"Feel the biscuit jar and the painted gate. Are they colder than the things around them?"}},
            {"vi":"Đều hút hết hơi ẩm có sẵn bên trong","en":"Both soak up all the damp inside","loi":{"vi":"Nắp hộp và lớp sơn có hút được nước không? Con nghĩ xem chúng nằm ở phía nào của đồ vật.","en":"Can a lid or a coat of paint soak up water? Think which side of the object they are on."}},
            {"vi":"Đều giữ đồ vật bền mãi không bao giờ hỏng","en":"Both keep objects fresh forever","loi":{"vi":"Che chắn giúp bảo quản lâu hơn nhưng không giữ được vĩnh viễn: bánh để quá lâu vẫn hỏng, sơn bong ra cổng vẫn gỉ.","en":"Shielding slows down damage but cannot stop it forever: old biscuits still spoil and chipped paint still rusts."}}],
          {"vi":"Nắp đậy kín và lớp sơn đều tạo vách ngăn hạn chế hơi ẩm và không khí tiếp xúc, giúp đồ vật lâu bị biến đổi.","en":"Both a tight lid and a layer of paint form a barrier against air and moisture, slowing unwanted changes."}),
        q("s5-ns-protect-tt1", "s5-new-substance", 3,
          {"vi":"Cổng sắt sơn xanh dựng ngoài trời đã lâu. Sơn ở chân cổng bong một mảng, chỗ khác còn kín. Bác bảo vệ nên làm gì để cổng lâu hỏng nhất?","en":"A blue painted iron gate has stood outdoors for years. Some paint at the bottom has come off, but the rest is whole. What should the caretaker do so the gate lasts longest?"},
          {"vi":"Làm sạch gỉ, để khô rồi sơn lại chỗ bong","en":"Clean off rust, let it dry, then repaint there"},
          [{"vi":"Sơn đè luôn lên chỗ gỉ còn ướt","en":"Paint straight over the wet rust","loi":{"vi":"Nước và gỉ còn nằm dưới lớp sơn mới thì sắt có được yên không?","en":"If water and rust stay under the new paint, is the iron safe?"}},
            {"vi":"Xịt nước rửa chân cổng mỗi ngày","en":"Hose the bottom of the gate every day","loi":{"vi":"Chỗ bong sơn gặp nước mỗi ngày thì sắt ở đó sẽ ra sao?","en":"What happens to bare iron that gets wet every day?"}},
            {"vi":"Để nguyên, vì phần lớn cổng còn sơn","en":"Leave it, as most of the gate is painted","loi":{"vi":"Con nhìn chỗ không còn sơn: ở đó sắt chạm vào những gì?","en":"Look at the bare part. What is the iron there touching?"}}],
          {"vi":"Chỗ bong sơn, sắt chạm vào hơi ẩm và không khí nên gỉ. Làm sạch, để khô rồi sơn lại thì sắt được che kín như trước.","en":"Where the paint is gone, iron touches damp and air, so it rusts. Cleaning, drying and repainting covers the iron again."}),
        q("s5-ns-protect-tt2", "s5-new-substance", 1,
          {"vi":"Cất nồi canh rau vào ngăn mát tủ lạnh giúp giữ lâu hơn so với để ngoài bàn. Nếu để nguyên nồi canh đó trong ngăn mát suốt hai tuần thì sao?","en":"Putting vegetable soup in the fridge keeps it longer than leaving it on the table. What happens if it stays in the fridge for two weeks?"},
          {"vi":"Canh vẫn có thể hỏng vì lạnh chỉ làm chậm","en":"Soup can still spoil; cold only slows it"},
          [{"vi":"Canh vẫn ngon nguyên vì tủ lạnh chặn hẳn","en":"Soup stays fresh; a fridge stops spoiling","loi":{"vi":"Con có thấy rau quả để lâu trong tủ lạnh bị úng chưa? Vậy tủ lạnh có chặn hẳn được không?","en":"Have you seen vegetables go bad in the fridge? So does a fridge stop spoiling altogether?"}},
            {"vi":"Canh chỉ nhạt đi chứ không hỏng","en":"Soup only loses flavour; it does not spoil","loi":{"vi":"Vi khuẩn và mốc ở chỗ lạnh có ngừng hẳn không? Con nhớ lại hoa quả để lâu trong tủ lạnh.","en":"Do bacteria and mould stop completely in the cold? Recall fruit left in the fridge for a long time."}},
            {"vi":"Canh chỉ bay hơi nước chứ không đổi chất","en":"Soup only dries out without changing","loi":{"vi":"Canh để rất lâu có mùi khác lúc mới nấu không? Đồ ăn nghi hỏng thì không nếm.","en":"Does very old soup smell the same as fresh soup? Never taste food that may be spoiled."}}],
          {"vi":"Ngăn mát tủ lạnh chỉ làm chậm quá trình biến đổi chứ không chặn hẳn. Để hai tuần quá lâu, canh vẫn có thể bị hỏng.","en":"A fridge only slows down spoilage rather than stopping it completely, so after two weeks the soup can still spoil."})
      ]
    },
    {
      id: "khoahoc5-bm-nang-gio-nuoc", title: {"vi":"Khoa học 5 · Nắng, gió, nước chảy","en":"Science 5 · Sun, wind and flowing water"}, goal: GOAL,
      levels: [
        lv("s5-ce-uses", "Dùng thẳng hay làm ra điện", "Direct use or making electricity"),
        lv("s5-ce-limits", "Lúc mạnh, lúc yếu", "Strong times and weak times")
      ],
      questions: [
        q("s5-ce-uses-de1", "s5-clean-energy", 1,
          {"vi":"Nhìn bảng bốn cách dùng năng lượng tự nhiên. Việc nào biến nguồn tự nhiên thành điện chứ không dùng trực tiếp?","en":"The table shows four uses of natural energy. Which one turns natural energy into electricity rather than using it directly?"},
          {"vi":"Đập nước làm quay tua-bin","en":"A river dam spinning a turbine"},
          [{"vi":"Phơi nước biển để lấy hạt muối","en":"Drying sea water to make salt","loi":{"vi":"Phơi muối dùng trực tiếp sức nắng và gió để nước bay hơi, không hề tạo ra dòng điện.","en":"Salt pans use sun and wind directly to evaporate water, without making electricity."}},
            {"vi":"Thả bè tre trôi theo dòng sông","en":"Floating bamboo rafts down a river","loi":{"vi":"Dòng nước chảy đẩy trực tiếp bè tre đi xuôi dòng mà không qua bước phát điện.","en":"Flowing water pushes the raft directly downstream without producing electricity."}},
            {"vi":"Dùng nắng làm nóng bình nước","en":"Using a solar heater for hot water","loi":{"vi":"Bình này cho ra thứ gì: nước nóng hay điện?","en":"What comes out of this heater: hot water or electricity?"}}],
          {"vi":"Nước chảy làm quay tua-bin, tua-bin kéo máy phát làm ra điện. Ba việc còn lại dùng thẳng nắng, gió hoặc nước chảy.","en":"Flowing water spins the turbine, and the turbine drives a generator that makes electricity. The other three use sun, wind or water directly."},
          {"loai":"bang","cot":[{"vi":"Việc","en":"Use"},{"vi":"Nguồn","en":"Source"},{"vi":"Kết quả","en":"Output"}],"hang":[[{"vi":"Phơi muối","en":"Salt pan"},{"vi":"Nắng gió","en":"Sun, wind"},{"vi":"Hạt muối","en":"Dry salt"}],[{"vi":"Bè tre","en":"Bamboo"},{"vi":"Sông","en":"River"},{"vi":"Trôi xuôi","en":"Floats"}],[{"vi":"Đập nước","en":"Hydro dam"},{"vi":"Sông","en":"River"},{"vi":"Quay tua-bin","en":"Spins turbine"}],[{"vi":"Bình nóng","en":"Heater"},{"vi":"Ánh nắng","en":"Sunlight"},{"vi":"Nước nóng","en":"Hot water"}]],"alt":{"vi":"Bảng bốn việc: phơi muối nhờ nắng gió, được hạt muối; bè tre nhờ sông, trôi xuôi; đập nước nhờ sông, quay tua-bin; bình nóng nhờ ánh nắng, có nước nóng","en":"Table of four uses: a salt pan uses sun and wind and gives dry salt; a bamboo raft uses a river and floats along; a hydro dam uses a river and spins a turbine; a heater uses sunlight and gives hot water"}}),
        q("s5-ce-uses-de2", "s5-clean-energy", 3,
          {"vi":"Trạm y tế trên núi chưa có điện lưới. Trạm muốn dùng nắng để vừa có nước ấm rửa tay, vừa có điện cho đèn. Trạm nên lắp gì trên mái?","en":"A mountain clinic has no grid power. It wants to use the Sun for warm water to wash hands and for electric light. What should go on the roof?"},
          {"vi":"Một bình nước nóng mặt trời và một tấm pin","en":"A solar water heater and a solar panel"},
          [{"vi":"Hai bình nước nóng mặt trời loại to","en":"Two large solar water heaters","loi":{"vi":"Trạm sẽ có nhiều nước ấm. Thế còn đèn lấy gì để sáng?","en":"The clinic will have plenty of warm water. But what will light the lamps?"}},
            {"vi":"Một bình nước nóng nối dây vào đèn","en":"A solar water heater wired to the lamps","loi":{"vi":"Nối dây rồi, nhưng bình nước có làm ra điện để chạy trong dây không?","en":"The wire is there, but does the tank make any electricity to flow in it?"}},
            {"vi":"Một tấm pin và một bể nước có mái che","en":"A solar panel and a covered water tank","loi":{"vi":"Đèn có điện rồi. Nắng có làm ấm được nước trong bể có mái che không?","en":"The lamps have power now. Can the Sun warm water in a covered tank?"}}],
          {"vi":"Bình nước nóng dùng nắng để làm ấm nước. Tấm pin dùng ánh sáng để làm ra điện. Hai việc khác nhau nên cần hai thiết bị.","en":"A solar water heater uses sunshine to warm water. A solar panel uses light to make electricity. These are two jobs, so two devices are needed."}),
        q("s5-ce-uses-tt1", "s5-clean-energy", 0,
          {"vi":"Nhà An chỉ lắp bình nước nóng mặt trời trên mái. Tối bị mất điện lưới, An cắm quạt vào ổ điện nhưng quạt không quay. Vì sao?","en":"An's home only has a solar water heater on the roof. During an evening power cut, a plugged-in fan will not spin. Why?"},
          {"vi":"Bình đó chỉ làm nóng nước, không tạo điện","en":"It only heats water; it makes no power"},
          [{"vi":"Bình đó chỉ cấp điện cho đèn trong nhà","en":"It only sends power to indoor lamps","loi":{"vi":"Bình cho ra thứ gì khi con mở vòi? Thứ ấy có đi theo dây tới đèn được không?","en":"What comes out when you turn on the tap? Can that travel along a wire to a lamp?"}},
            {"vi":"Buổi tối nước nóng trong bình đã nguội hết","en":"The hot water inside cooled by evening","loi":{"vi":"Giả sử nước trong bình vẫn rất nóng, chiếc quạt cắm ở ổ điện có quay không?","en":"Suppose the water were still very hot. Would the plugged-in fan spin?"}},
            {"vi":"Quạt cần nhiều điện hơn số điện bình làm ra","en":"The fan needs more power than the tank makes","loi":{"vi":"Bình này có làm ra chút điện nào không? Con nghĩ xem trong bình chứa gì.","en":"Does this tank make any electricity at all? Think what is inside it."}}],
          {"vi":"Bình nước nóng mặt trời chỉ dùng nắng làm nóng nước, không tạo ra điện như tấm pin mặt trời nên quạt không chạy.","en":"A solar water heater only uses sunlight to warm water and makes no electricity like a solar panel, so the fan stays off."}),
        q("s5-ce-uses-tt2", "s5-clean-energy", 2,
          {"vi":"Xe đồ chơi gắn tấm pin mặt trời, không có pin trữ điện, đang chạy ngoài sân nắng. Nếu che kín hoàn toàn mặt tấm pin bằng bìa cứng, điều gì thay đổi?","en":"A toy car with a solar panel and no battery runs in a sunny yard. If cardboard completely covers the panel, what changes?"},
          {"vi":"Tấm pin ngừng tạo điện nên xe dừng lại","en":"The panel makes no power, so the car stops"},
          [{"vi":"Xe chỉ chạy chậm hơn vì tấm pin vẫn còn nóng","en":"The car slows down but the warm panel still works","loi":{"vi":"Con nhớ lại tấm pin cần ánh sáng hay cần nóng. Dưới tấm bìa còn thứ ấy không?","en":"Recall whether a solar panel needs light or heat. Is there any of it under the cardboard?"}},
            {"vi":"Xe vẫn chạy đều vì mạch điện vẫn đang kín","en":"The car keeps going as the circuit is closed","loi":{"vi":"Mạch kín rồi, nhưng có gì đẩy điện vào mạch không?","en":"The circuit is closed, but is anything pushing electricity into it?"}},
            {"vi":"Xe vẫn chạy tiếp vì tấm pin đã trữ đủ nắng","en":"The car keeps going as the panel stored sunshine","loi":{"vi":"Đề cho biết xe không có chỗ trữ điện. Vậy điện phải được làm ra lúc nào?","en":"The car has nowhere to store electricity. So when must the electricity be made?"}}],
          {"vi":"Lúc đầu nắng chiếu vào tấm pin tạo điện làm xe chạy. Khi che kín ánh sáng, tấm pin ngừng tạo điện nên xe dừng lại.","en":"At first sunlight makes the panel power the car. Covering all light stops electricity generation, so the car stops."}),
        q("s5-ce-limits-de1", "s5-clean-energy", 2,
          {"vi":"Bảng ghi số phần điện minh hoạ (không phải số đo thật) của hai nguồn trong một ngày. Buổi nào hai nguồn cộng lại nhiều điện nhất?","en":"The table shows illustrative electricity parts (not real measurements) from two sources in one day. When is their combined total highest?"},
          {"vi":"Trưa nắng","en":"Sunny noon"},
          [{"vi":"Chiều mây","en":"Cloudy afternoon","loi":{"vi":"Buổi này gió mạnh nhất. Con cộng thêm cột Mặt trời rồi so với các hàng khác.","en":"Wind is strongest here. Add the solar column, then compare with the other rows."}},
            {"vi":"Sáng sớm","en":"Early morning","loi":{"vi":"Con cộng hai số ở hàng này, rồi làm như thế với từng hàng còn lại.","en":"Add the two numbers in this row, then do the same for each other row."}},
            {"vi":"Ban đêm","en":"Night time","loi":{"vi":"Con nhìn cột Mặt trời ở hàng này. Tổng của hàng còn lại mấy phần?","en":"Look at the solar column in this row. How many parts are there in total?"}}],
          {"vi":"Cộng hai nguồn (số minh hoạ): Sáng sớm 2 + 3 = 5, Trưa nắng 5 + 2 = 7, Chiều mây 1 + 4 = 5, Ban đêm 0 + 3 = 3. Trưa nắng nhiều nhất.","en":"Adding both (illustrative): Morning 2 + 3 = 5, Noon 5 + 2 = 7, Cloudy 1 + 4 = 5, Night 0 + 3 = 3. Noon is highest."},
          {"loai":"bang","cot":[{"vi":"Buổi","en":"Time"},{"vi":"Mặt trời","en":"Solar"},{"vi":"Gió","en":"Wind"}],"hang":[[{"vi":"Sáng sớm","en":"Morning"},{"vi":"2 phần","en":"2 parts"},{"vi":"3 phần","en":"3 parts"}],[{"vi":"Trưa nắng","en":"Noon sun"},{"vi":"5 phần","en":"5 parts"},{"vi":"2 phần","en":"2 parts"}],[{"vi":"Chiều mây","en":"Cloudy"},{"vi":"1 phần","en":"1 part"},{"vi":"4 phần","en":"4 parts"}],[{"vi":"Ban đêm","en":"Night"},{"vi":"0 phần","en":"0 parts"},{"vi":"3 phần","en":"3 parts"}]],"alt":{"vi":"Bảng số phần điện minh hoạ theo buổi: Sáng sớm mặt trời 2, gió 3; Trưa nắng mặt trời 5, gió 2; Chiều mây mặt trời 1, gió 4; Ban đêm mặt trời 0, gió 3.","en":"Illustrative electricity parts table: Morning solar 2, wind 3; Noon sun solar 5, wind 2; Cloudy solar 1, wind 4; Night solar 0, wind 3."}}),
        q("s5-ce-limits-de2", "s5-clean-energy", 0,
          {"vi":"Trường học mới lắp thêm nguồn điện mặt trời trên mái nên có bạn nghĩ giờ ra chơi cứ để nguyên quạt, đèn chạy trong lớp trống. Con trả lời bạn thế nào?","en":"A school added rooftop solar panels, so someone suggests leaving fans and lights on in empty classrooms at break. How would you answer?"},
          {"vi":"Vẫn cần tắt vì nguồn sạch có lúc yếu","en":"Still switch off: clean power can run low"},
          [{"vi":"Cứ bật thoải mái vì nắng là nguồn sạch","en":"Leave them on since sunlight is clean","loi":{"vi":"Nguồn sạch thì không có khói. Nhưng chiều nhiều mây thì tấm pin còn cho nhiều điện không?","en":"Clean power makes no smoke. But does the panel still give a lot of electricity on a cloudy afternoon?"}},
            {"vi":"Chỉ cần tắt ban đêm, ban ngày bật hết","en":"Only switch off at night, keep on by day","loi":{"vi":"Lớp trống vào ban ngày thì quạt quay cho ai mát?","en":"In an empty classroom by day, who is the fan cooling?"}},
            {"vi":"Bật nhiều đèn giúp tấm pin tạo thêm điện","en":"More lights make the panel produce more","loi":{"vi":"Tấm pin nhận ánh sáng từ đâu: từ Mặt Trời trên mái hay từ đèn trong lớp?","en":"Where does the panel get its light: from the Sun on the roof or from lamps in the room?"}}],
          {"vi":"Dù dùng điện từ nguồn sạch, ta vẫn luôn cần tắt đèn quạt khi ra khỏi lớp vì nguồn sạch có lúc yếu và làm công trình vẫn ảnh hưởng môi trường.","en":"Even with clean energy, switching off lights and fans in empty rooms matters because supply varies and building plants still uses land and materials."}),
        q("s5-ce-limits-tt1", "s5-clean-energy", 3,
          {"vi":"Một buổi chiều trời nhiều mây nhưng vẫn còn ánh sáng dịu, không có nắng gắt. Chiếc máy tính bỏ túi dùng tấm pin mặt trời đặt cạnh cửa sổ sẽ ra sao?","en":"On a cloudy afternoon there is soft daylight but no bright sun. What happens to a solar-powered pocket calculator by the window?"},
          {"vi":"Vẫn có điện nhưng ít hơn lúc nắng to","en":"Gets some power, but less than in bright sun"},
          [{"vi":"Tắt hẳn ngay vì không có nắng làm nóng","en":"Shuts off at once, as no sun warms it","loi":{"vi":"Tấm pin cần nóng hay cần ánh sáng? Con xem lúc này bên cửa sổ có thứ nào.","en":"Does the panel need heat or light? Check which one there is at the window now."}},
            {"vi":"Có nhiều điện như lúc trời nắng to","en":"Gets as much power as in bright sun","loi":{"vi":"Con so ánh sáng bên cửa sổ lúc nhiều mây với lúc nắng to.","en":"Compare the light at the window on a cloudy day and on a sunny day."}},
            {"vi":"Không có điện, vì kính cửa sổ chặn hết ánh sáng","en":"Gets none: window glass blocks all light","loi":{"vi":"Đứng trong phòng, con có nhìn thấy cảnh ngoài cửa sổ không? Vậy ánh sáng có qua kính được không?","en":"Can you see outside through the window? So does light pass through the glass?"}}],
          {"vi":"Tấm pin mặt trời cần ánh sáng, không cần nóng. Trời nhiều mây vẫn còn ánh sáng dịu nên pin vẫn tạo được ít điện, yếu hơn lúc nắng to.","en":"Solar panels need light, not heat. Cloudy daylight still provides enough light for a small amount of electricity, though less than bright sun."}),
        q("s5-ce-limits-tt2", "s5-clean-energy", 1,
          {"vi":"Một nhà có tấm pin mặt trời và tua-bin gió nhỏ, không có pin trữ. Ban ngày lặng gió, tấm pin làm ra 6 phần điện. Nếu đến đêm gió nổi lên, tua-bin làm ra 4 phần mà nhà cần 5 phần thì có đủ không?","en":"A home has a solar panel and a small wind turbine, but no battery. On a windless day the panel makes 6 parts of electricity. At night the wind rises: the turbine makes 4 parts and the home needs 5. Is that enough?"},
          {"vi":"Thiếu 1 phần, vì đêm chỉ có tua-bin làm ra điện","en":"1 part short: only the turbine works at night"},
          [{"vi":"Đủ, vì cộng thêm 6 phần của tấm pin","en":"Enough: add the 6 parts from the panel","loi":{"vi":"6 phần ấy được làm ra lúc nào? Nhà có chỗ để dành điện không?","en":"When were those 6 parts made? Does the home have anywhere to save them?"}},
            {"vi":"Thiếu 5 phần, vì ban đêm hai nguồn đều nghỉ","en":"5 parts short: both sources rest at night","loi":{"vi":"Tua-bin cần gì để quay? Con đọc lại xem đêm ấy có thứ đó không.","en":"What does a turbine need to spin? Read again: is there any of it that night?"}},
            {"vi":"Đủ, vì gió ban đêm mạnh hơn nắng ban ngày","en":"Enough: night wind beats daytime sun","loi":{"vi":"Con so số phần tua-bin làm ra với số phần nhà cần.","en":"Compare the parts the turbine makes with the parts the home needs."}}],
          {"vi":"Đêm không có nắng nên tấm pin làm ra 0 phần. Tua-bin làm ra 4 phần, nhà cần 5 phần nên thiếu 5 − 4 = 1 phần. Cần thêm pin trữ hoặc điện lưới.","en":"There is no sunshine at night, so the panel makes 0 parts. The turbine makes 4 and the home needs 5, so it is 5 − 4 = 1 part short. It needs a battery or grid power."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { khoahoc5: KL.khoahoc5BaiMoi3Drills };
})(typeof window === 'undefined' ? globalThis : window);
