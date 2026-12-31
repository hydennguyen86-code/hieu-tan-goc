/* Bộ luyện Khoa học 5 cho các bài mới, phần 5: 4 kĩ năng, mỗi kĩ năng 4 câu (de1, de2 hiểu và dùng; tt1, tt2 đời thực, đổi một điều).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s5-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop5-bai-moi-5.test.js.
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
    var kind = /Nhận xét nào đúng/.test(prompt.vi) ? 'find-error' : /Nếu /.test(prompt.vi) ? 'what-if' : /-tt\d$/.test(id) ? 'real-world' : /\d/.test(right.vi) ? 'compute' : 'explain';
    var x = { id: id, type: 'mcq', kind: kind, level: id.replace(/-(de|tt)\d$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 4 }; }
  var GOAL = { vi: 'Mỗi kĩ năng 4 câu: hiểu, dùng, gặp ngoài đời và đổi một điều.', en: 'Four questions per skill: understand, use, real life, and change one thing.' };

  KL.khoahoc5BaiMoi4Drills = [
    {
      id: "khoahoc5-bm-dong-vat-sinh-con", title: {"vi":"Khoa học 5 · Đẻ trứng, đẻ con","en":"Science 5 · Eggs or live young"}, goal: GOAL,
      levels: [
        lv("s5-ay-classify", "Loài nào đẻ trứng, đẻ con", "Which lay eggs, which give birth"),
        lv("s5-ay-care", "Con non lớn lên và cách ứng xử", "Growing up, and how to act")
      ],
      questions: [
        q("s5-ay-classify-de1", "s5-animal-young", 1,
          {"vi":"Nhìn bảng đặc điểm bốn loài vật dưới đây. Hai loài nào cùng thuộc nhóm động vật đẻ con?","en":"Look at the table of four animals below. Which two belong to the group that gives birth to live young?"},
          {"vi":"Dơi và sóc","en":"Bat and squirrel"},
          [{"vi":"Dơi và ếch","en":"Bat and frog","loi":{"vi":"Con dò cột Con non: hai loài này có giống nhau không?","en":"Check the Young column. Are these two the same there?"}},
            {"vi":"Ếch và thằn lằn","en":"Frog and lizard","loi":{"vi":"Hai loài này cùng một nhóm, nhưng nhóm ấy sinh con bằng cách nào?","en":"These two are in the same group, but how does that group have young?"}},
            {"vi":"Sóc và thằn lằn","en":"Squirrel and lizard","loi":{"vi":"Con dò cột Con non chứ không phải cột Nơi sống.","en":"Check the Young column, not the Habitat column."}}],
          {"vi":"Dơi tuy biết bay nhưng vẫn đẻ con và nuôi con bằng sữa, giống như sóc. Ếch và thằn lằn đều đẻ trứng.","en":"Bats can fly yet still give birth to live young and nurse them with milk, just like squirrels. Frogs and lizards lay eggs."},
          {"loai":"bang","cot":[{"vi":"Loài","en":"Animal"},{"vi":"Nơi sống","en":"Habitat"},{"vi":"Con non","en":"Young"}],"hang":[[{"vi":"Dơi","en":"Bat"},{"vi":"Hang","en":"Cave"},{"vi":"Bú sữa","en":"Milk"}],[{"vi":"Ếch","en":"Frog"},{"vi":"Nước","en":"Water"},{"vi":"Nở trứng","en":"Egg"}],[{"vi":"Sóc","en":"Squirrel"},{"vi":"Cây","en":"Tree"},{"vi":"Bú sữa","en":"Milk"}],[{"vi":"Thằn lằn","en":"Lizard"},{"vi":"Đất","en":"Land"},{"vi":"Nở trứng","en":"Egg"}]],"alt":{"vi":"Bảng 4 loài: Dơi ở hang, bú sữa; Ếch ở nước, nở trứng; Sóc ở cây, bú sữa; Thằn lằn ở đất, nở trứng.","en":"Table of 4 animals: bat, cave, milk; frog, water, egg; squirrel, tree, milk; lizard, land, egg."}}),
        q("s5-ay-classify-de2", "s5-animal-young", 3,
          {"vi":"Bảng dưới đây chia sáu loài vật quen thuộc thành hai nhóm. Cơ sở phân loại đúng của bảng này là gì?","en":"The table splits six familiar animals into two groups. What is the correct sorting rule used in this table?"},
          {"vi":"Nhóm A đẻ con, nhóm B đẻ trứng","en":"Group A gives live birth; B lays eggs"},
          [{"vi":"Nhóm A sống cạn, nhóm B biết bay","en":"Group A lives on land; B can fly","loi":{"vi":"Con thử rùa cạn và ong mật: cả hai có biết bay không?","en":"Test the tortoise and the honeybee. Can both of them fly?"}},
            {"vi":"Nhóm A ăn cỏ, nhóm B sống dưới nước","en":"Group A eats grass; B lives in water","loi":{"vi":"Con thử hải cẩu: nó ăn cỏ hay ăn cá?","en":"Test the seal. Does it eat grass or fish?"}},
            {"vi":"Nhóm A cỡ lớn, nhóm B đều rất nhỏ","en":"Group A is large; B is always tiny","loi":{"vi":"Con thử so vịt trời với ong mật. Cả hai có đều rất nhỏ không?","en":"Compare the wild duck with the honeybee. Are both very small?"}}],
          {"vi":"Hải cẩu, ngựa và dê đều đẻ con, nuôi con bằng sữa. Vịt trời, rùa cạn và ong mật đều thuộc nhóm đẻ trứng.","en":"Seals, horses, and goats all give birth to live young and nurse them. Wild ducks, tortoises, and honeybees all lay eggs."},
          {"loai":"bang","cot":[{"vi":"Nhóm A","en":"Group A"},{"vi":"Nhóm B","en":"Group B"}],"hang":[[{"vi":"Hải cẩu","en":"Seal"},{"vi":"Vịt trời","en":"Wild duck"}],[{"vi":"Ngựa","en":"Horse"},{"vi":"Rùa cạn","en":"Tortoise"}],[{"vi":"Dê","en":"Goat"},{"vi":"Ong mật","en":"Honeybee"}]],"alt":{"vi":"Bảng 2 cột: Nhóm A gồm Hải cẩu, Ngựa, Dê; Nhóm B gồm Vịt trời, Rùa cạn, Ong mật.","en":"2-column table: Group A has Seal, Horse, Goat; Group B has Wild duck, Tortoise, Honeybee."}}),
        q("s5-ay-classify-tt1", "s5-animal-young", 0,
          {"vi":"Ở trang trại, chim bồ câu đang ấp ổ còn mèo mẹ đang cho đàn con bú sữa. Điều nào bắt buộc phải xảy ra trước ở cả hai loài để có con non?","en":"On a farm, a pigeon is incubating eggs while a mother cat is nursing kittens. What must happen first in both animals to produce young?"},
          {"vi":"Trứng phải thụ tinh với tinh trùng","en":"An egg must be fertilised by sperm"},
          [{"vi":"Cả hai loài đều phải ấp trứng vài tuần","en":"Both must sit on eggs for weeks","loi":{"vi":"Mèo mẹ có ấp trứng không? Con tìm điều xảy ra ở cả hai loài.","en":"Does a mother cat sit on eggs? Look for something that happens in both."}},
            {"vi":"Con non cả hai loài đều bú sữa mẹ","en":"Young of both animals drink milk","loi":{"vi":"Bú sữa là lúc con non đã ra đời. Đề hỏi điều xảy ra trước đó.","en":"Drinking milk comes after birth. The question asks what happens before."}},
            {"vi":"Cả hai loài đều đẻ trứng có vỏ cứng","en":"Both animals lay hard-shelled eggs","loi":{"vi":"Có con mèo nào đẻ trứng không? Con tìm điều chung của cả hai loài.","en":"Do any cats lay eggs? Look for what both animals share."}}],
          {"vi":"Dù là loài đẻ trứng như bồ câu hay đẻ con như mèo, trứng đều cần kết hợp với tinh trùng (thụ tinh) thì mới phát triển thành con non.","en":"Whether an animal lays eggs like a pigeon or gives live birth like a cat, fertilisation of an egg by sperm must happen first."}),
        q("s5-ay-classify-tt2", "s5-animal-young", 2,
          {"vi":"An nói: “Loài nào nuôi con bằng sữa thì loài đó đẻ con.” Loài nào trong bảng cho thấy An nói chưa đúng hẳn?","en":"An says, “Any animal that feeds its young milk gives birth to live young.” Which animal in the table shows this is not always true?"},
          {"vi":"Thú mỏ vịt","en":"Platypus"},
          [{"vi":"Thỏ","en":"Rabbit","loi":{"vi":"Thỏ đẻ con và cho con bú. Vậy thỏ làm câu của An đúng hay sai?","en":"Rabbits give birth and feed their young milk. Does that fit what An says?"}},
            {"vi":"Gà","en":"Hen","loi":{"vi":"Câu của An chỉ nói về loài cho con bú sữa. Gà con ăn gì?","en":"An is only talking about animals that feed their young milk. What do chicks eat?"}},
            {"vi":"Không loài nào","en":"None of them","loi":{"vi":"Con dò từng hàng: loài nào có “Sữa” ở cột cuối? Rồi xem cột ở giữa.","en":"Go row by row. Which animals have “Milk” in the last column? Then check the middle one."}}],
          {"vi":"Thú mỏ vịt ở nước Úc đẻ trứng, nhưng khi con nở ra thì mẹ nuôi bằng sữa. Loài như vậy rất hiếm, phần lớn loài cho con bú đều đẻ con.","en":"The platypus of Australia lays eggs, but the mother feeds the hatched young with milk. Such animals are very rare; most animals that give milk have live young."},
          {"loai":"bang","cot":[{"vi":"Loài","en":"Animal"},{"vi":"Cách sinh","en":"Birth"},{"vi":"Con ăn","en":"Food"}],"hang":[[{"vi":"Thỏ","en":"Rabbit"},{"vi":"Đẻ con","en":"Live"},{"vi":"Sữa","en":"Milk"}],[{"vi":"Gà","en":"Hen"},{"vi":"Đẻ trứng","en":"Eggs"},{"vi":"Thóc","en":"Grain"}],[{"vi":"Mỏ vịt","en":"Platypus"},{"vi":"Đẻ trứng","en":"Eggs"},{"vi":"Sữa","en":"Milk"}]],"alt":{"vi":"Bảng 3 loài: Thỏ đẻ con, con ăn sữa; Gà đẻ trứng, con ăn thóc; Thú mỏ vịt đẻ trứng, con ăn sữa.","en":"Table of 3 animals: rabbit, live birth, milk; hen, eggs, grain; platypus, eggs, milk."}}),
        q("s5-ay-care-de1", "s5-animal-young", 2,
          {"vi":"Nhìn bảng so sánh hình dạng lúc mới sinh và lúc trưởng thành. Loài nào có con non gần giống bố mẹ ngay từ đầu?","en":"Look at the table comparing young and adult forms. Which animal’s young looks much like its parents from the start?"},
          {"vi":"Con bò, vì bê con có dáng giống bò lớn","en":"Cow, as a calf looks like a grown cow"},
          [{"vi":"Con bướm, vì cả hai lúc đều ở trên cây","en":"Butterfly, as both forms live on plants","loi":{"vi":"Con so hình dáng, không so nơi ở: sâu non có cánh không?","en":"Compare shape, not home. Does a larva have wings?"}},
            {"vi":"Con ếch, vì cả hai lúc đều bơi được","en":"Frog, as both forms can swim","loi":{"vi":"Con so hình dáng: nòng nọc mới nở có mấy chân?","en":"Compare shape. How many legs does a new tadpole have?"}},
            {"vi":"Không loài nào, vì con non đều bé hơn","en":"None, as all young are smaller","loi":{"vi":"Bé hơn là khác về cỡ. Đề hỏi về hình dáng.","en":"Smaller means a different size. The question is about shape."}}],
          {"vi":"Bê con mới sinh đã có dáng bốn chân giống bò lớn, chỉ nhỏ hơn. Còn bướm và ếch đổi hẳn hình dạng từ sâu non và nòng nọc.","en":"A newborn calf already looks like a smaller cow, whereas butterflies and frogs change form dramatically from larvae and tadpoles."},
          {"loai":"bang","cot":[{"vi":"Loài","en":"Animal"},{"vi":"Mới sinh","en":"Young"},{"vi":"Trưởng thành","en":"Adult"}],"hang":[[{"vi":"Bướm","en":"Butterfly"},{"vi":"Sâu non","en":"Larva"},{"vi":"Có cánh","en":"Winged"}],[{"vi":"Ếch","en":"Frog"},{"vi":"Nòng nọc","en":"Tadpole"},{"vi":"4 chân","en":"4 legs"}],[{"vi":"Bò","en":"Cow"},{"vi":"Bê con","en":"Calf"},{"vi":"Bò lớn","en":"Big cow"}]],"alt":{"vi":"Bảng 3 cột: Bướm mới sinh là sâu non, trưởng thành có cánh; Ếch là nòng nọc rồi có 4 chân; Bò là bê con rồi thành bò lớn.","en":"3-column table: Butterfly larva to winged; Frog tadpole to 4 legs; Cow calf to big cow."}}),
        q("s5-ay-care-de2", "s5-animal-young", 0,
          {"vi":"Mai vừa chơi với mèo xong. Tay Mai trông vẫn sạch. Mai sắp ăn bánh thì nên làm gì?","en":"Mai has just played with a cat. Mai’s hands still look clean. What should Mai do before eating a cake?"},
          {"vi":"Rửa tay bằng xà phòng rồi mới ăn","en":"Wash hands with soap, then eat"},
          [{"vi":"Ăn luôn, vì tay không dính bẩn","en":"Eat now, as the hands are not dirty","loi":{"vi":"Vi khuẩn rất nhỏ. Mắt con có nhìn thấy chúng trên tay không?","en":"Bacteria are tiny. Can you see them on your hands?"}},
            {"vi":"Lau tay vào khăn khô rồi ăn","en":"Wipe hands on a dry towel, then eat","loi":{"vi":"Lau khô có cuốn trôi được vi khuẩn bám trên da không?","en":"Does a dry wipe carry away the bacteria on the skin?"}},
            {"vi":"Ăn trước rồi rửa tay kĩ sau","en":"Eat first, then wash hands well","loi":{"vi":"Lúc cầm bánh, thứ dính trên tay sẽ đi đâu?","en":"When Mai holds the cake, where does whatever is on the hands go?"}}],
          {"vi":"Lông mèo có thể mang vi khuẩn mắt không thấy được. Rửa tay bằng xà phòng trước khi ăn giúp vi khuẩn không theo bánh vào miệng.","en":"Cat fur can carry bacteria you cannot see. Washing with soap before eating keeps them from getting into the mouth with the cake."}),
        q("s5-ay-care-tt1", "s5-animal-young", 3,
          {"vi":"Chó nhà bác hàng xóm mới đẻ, nằm với đàn con trong góc sân. Bé Na muốn xem chó con. Na nên làm gì?","en":"The neighbour’s dog has just had puppies and lies with them in a corner of the yard. Na wants to see the puppies. What should Na do?"},
          {"vi":"Đứng xa nhìn, không lại gần ổ","en":"Watch from far away, not near the nest"},
          [{"vi":"Chờ chó mẹ đi ăn rồi vào bế chó con","en":"Wait until the mother eats, then pick one up","loi":{"vi":"Chó mẹ quay lại thấy có người bế con mình thì sẽ làm gì?","en":"What might the mother do if it comes back and sees you holding a puppy?"}},
            {"vi":"Mang đồ ăn tới sát ổ để làm quen","en":"Bring food right up to the nest to make friends","loi":{"vi":"Na thấy mình đang làm quen. Còn chó mẹ thấy gì khi có người tới sát con?","en":"Na feels friendly. But what does the mother see when someone comes so close?"}},
            {"vi":"Ngồi cạnh ổ, nhưng giữ im lặng","en":"Sit beside the nest but stay silent","loi":{"vi":"Im lặng thì tốt. Nhưng ngồi cạnh ổ có còn đủ xa không?","en":"Being quiet is good. But is beside the nest far enough?"}}],
          {"vi":"Chó mẹ mới đẻ rất cảnh giác và có thể cắn người tới gần, kể cả người quen. Đứng xa nhìn thì cả Na và chó đều yên.","en":"A dog with new puppies is on guard and may bite anyone who comes near, even someone it knows. Watching from afar keeps both Na and the dog safe."}),
        q("s5-ay-care-tt2", "s5-animal-young", 1,
          {"vi":"Rùa biển đẻ trứng xong là bỏ đi, chim sẻ thì ở lại nuôi con. Nếu mỗi lứa rùa biển chỉ đẻ 4 trứng như chim sẻ thì điều gì dễ xảy ra?","en":"Sea turtles leave after laying their eggs, while sparrows stay and raise their young. If a sea turtle laid only 4 eggs each time, like a sparrow, what would be likely?"},
          {"vi":"Có thể không con nào sống tới lớn","en":"Perhaps none would live to grow up"},
          [{"vi":"Vẫn như cũ, vì chim sẻ cũng chỉ cần 4","en":"No change, as 4 is enough for sparrows","loi":{"vi":"Chim sẻ con có bố mẹ mớm mồi. Rùa con có ai chăm không?","en":"Baby sparrows are fed by their parents. Who looks after baby turtles?"}},
            {"vi":"Rùa mẹ sẽ ở lại chăm vì có ít con","en":"The mother would stay, having so few","loi":{"vi":"Việc bỏ đi sau khi đẻ là tập tính của rùa biển. Ít trứng hơn có làm nó đổi không?","en":"Leaving after laying is how sea turtles behave. Would fewer eggs change that?"}},
            {"vi":"Rùa con khoẻ hơn vì ít con phải chia mồi","en":"Babies would be stronger, sharing less food","loi":{"vi":"Rùa con mới nở có được mẹ chia mồi không, hay tự đi kiếm?","en":"Does the mother share food with the babies, or do they find their own?"}}],
          {"vi":"Rùa con không được chăm nên rất nhiều con chết sớm. Đẻ khoảng 100 trứng thì mới có vài con sống sót; chỉ 4 trứng thì dễ mất hết.","en":"Baby turtles have no parents to help, so very many die early. With about 100 eggs a few may survive; with only 4, all could easily be lost."},
          {"loai":"bang","cot":[{"vi":"Loài","en":"Animal"},{"vi":"Số trứng","en":"Eggs"}],"hang":[[{"vi":"Rùa biển","en":"Sea turtle"},"100"],[{"vi":"Chim sẻ","en":"Sparrow"},"4"]],"alt":{"vi":"Bảng 2 cột: Rùa biển khoảng 100 trứng; Chim sẻ khoảng 4 trứng.","en":"2-column table: Sea turtle about 100 eggs; Sparrow about 4 eggs."}})
      ]
    },
    {
      id: "khoahoc5-bm-cay-con", title: {"vi":"Khoa học 5 · Cây con mọc từ đâu","en":"Science 5 · Where new plants come from"}, goal: GOAL,
      levels: [
        lv("s5-np-seed", "Từ hạt", "From seeds"),
        lv("s5-np-parts", "Từ thân, củ, lá", "From stems, tubers and leaves")
      ],
      questions: [
        q("s5-np-seed-de1", "s5-new-plants", 1,
          {"vi":"Hai khay hạt ngô ẩm và thoáng như nhau, chỉ khác nhiệt độ như hình. Sau 5 ngày, chỉ khay B nảy mầm. Muốn hạt khay A nảy mầm thì nên làm gì?","en":"Two trays of maize seeds are equally damp and airy. Only the temperature differs, as shown. After 5 days, only Tray B has sprouted. What will help Tray A sprout?"},
          {"vi":"Chuyển khay A tới chỗ khay B","en":"Move Tray A next to Tray B"},
          [{"vi":"Tưới khay A nhiều gấp đôi khay B","en":"Water Tray A twice as much as Tray B","loi":{"vi":"Hai khay đã ẩm như nhau. Con xem hình: hai khay khác nhau điều gì?","en":"Both trays are equally damp. Look at the picture. What differs?"}},
            {"vi":"Rải thêm phân bón vào khay A","en":"Add fertiliser to Tray A","loi":{"vi":"Hạt có sẵn chất dự trữ để nảy mầm. Con xem khay A đang thiếu điều kiện nào.","en":"A seed has its own stored food. Which condition is Tray A missing?"}},
            {"vi":"Bọc kín khay A cho hạt khỏi khô","en":"Wrap Tray A tightly so it cannot dry","loi":{"vi":"Bọc kín thì hạt có còn đủ không khí không?","en":"Would the seeds still get enough air if tightly wrapped?"}}],
          {"vi":"Khay A ở 10 °C, lạnh quá nên hạt ngô chưa nảy mầm. Đưa tới chỗ 28 °C thì hạt có đủ nước, không khí và độ ấm.","en":"Tray A is at 10 °C, too cold for maize to sprout. At 28 °C the seeds have water, air and warmth."},
          {"loai":"nhiet-ke","cot":[{"do":10,"nhan":{"vi":"Khay A","en":"Tray A"}},{"do":28,"nhan":{"vi":"Khay B","en":"Tray B"}}],"alt":{"vi":"Hai nhiệt kế: Khay A chỉ 10 °C; Khay B chỉ 28 °C.","en":"Two thermometers: Tray A reads 10 °C; Tray B reads 28 °C."}}),
        q("s5-np-seed-de2", "s5-new-plants", 3,
          {"vi":"Khoa muốn cho hạt đậu nảy mầm và làm theo sơ đồ dưới đây. Nhận xét nào đúng về cách làm của Khoa?","en":"Khoa wants to sprout some beans and follows the steps below. Which comment is right?"},
          {"vi":"Sai ở bước 1, vì hạt rang không nảy mầm","en":"Wrong at step 1: roasted beans cannot sprout"},
          [{"vi":"Cách làm của Khoa đúng cả ba bước","en":"All three of Khoa’s steps are right","loi":{"vi":"Con xem lại từng ô: phôi trong hạt có còn sống không?","en":"Check each box. Is the embryo in the seed still alive?"}},
            {"vi":"Sai ở bước 2, vì nước phải ngập hạt","en":"Wrong at step 2: water must cover the beans","loi":{"vi":"Nước ngập hết thì hạt lấy không khí ở đâu?","en":"If water covers the beans, where will they get air?"}},
            {"vi":"Sai ở bước 3, vì hạt phải để ngoài nắng gắt","en":"Wrong at step 3: beans need strong sunshine","loi":{"vi":"Hạt vùi dưới đất có thấy nắng không mà vẫn nảy mầm?","en":"Seeds buried in soil get no sunshine. Do they still sprout?"}}],
          {"vi":"Rang nóng làm phôi trong hạt chết, nên có đủ nước, không khí và độ ấm hạt cũng không nảy mầm được.","en":"Roasting kills the embryo in the seed, so even with water, air and warmth it cannot sprout."},
          {"loai":"day","o":[{"vi":"Lấy đậu đã rang, đặt lên bông","en":"Put roasted beans on cotton"},{"vi":"Tưới cho bông vừa đủ ẩm","en":"Water until the cotton is damp"},{"vi":"Để đĩa ở chỗ ấm, thoáng","en":"Keep the dish warm and airy"}],"alt":{"vi":"Sơ đồ 3 ô nối tiếp: lấy đậu đã rang đặt lên bông; tưới cho bông vừa đủ ẩm; để đĩa ở chỗ ấm, thoáng.","en":"3 linked boxes: put roasted beans on cotton; water until the cotton is damp; keep the dish warm and airy."}}),
        q("s5-np-seed-tt1", "s5-new-plants", 0,
          {"vi":"Ba cốc hạt đậu xanh đặt trong cùng phòng ấm. Muốn biết hạt có cần không khí để nảy mầm không thì so hai cốc nào?","en":"Three cups of mung beans stand in the same warm room. To find out whether seeds need air to sprout, which two cups should you compare?"},
          {"vi":"Cốc 1 và cốc 2","en":"Cup 1 and Cup 2"},
          [{"vi":"Cốc 2 và cốc 3","en":"Cup 2 and Cup 3","loi":{"vi":"Con đếm xem hai cốc này khác nhau mấy điều.","en":"Count how many things differ between these two cups."}},
            {"vi":"Cốc 1 và cốc 3","en":"Cup 1 and Cup 3","loi":{"vi":"Hai cốc này khác nhau ở cột nào? Đó có phải điều con muốn tìm hiểu không?","en":"Which column differs here? Is that what you want to find out?"}},
            {"vi":"Chỉ cần xem cốc 2","en":"Cup 2 on its own","loi":{"vi":"Nếu cốc 2 không nảy mầm, làm sao biết không phải do hạt hỏng?","en":"If Cup 2 does not sprout, how do you know the seeds were not bad?"}}],
          {"vi":"Cốc 1 và cốc 2 đều ẩm, đều ấm, chỉ khác không khí. Nếu hai cốc ra kết quả khác nhau thì đó là do không khí.","en":"Cups 1 and 2 are both damp and warm; only the air differs. If they turn out differently, air is the reason."},
          {"loai":"bang","cot":[{"vi":"Cốc","en":"Cup"},{"vi":"Hạt","en":"Seeds"},{"vi":"Không khí","en":"Air"}],"hang":[[{"vi":"Cốc 1","en":"Cup 1"},{"vi":"Ẩm","en":"Damp"},{"vi":"Có","en":"Yes"}],[{"vi":"Cốc 2","en":"Cup 2"},{"vi":"Ẩm","en":"Damp"},{"vi":"Không","en":"No"}],[{"vi":"Cốc 3","en":"Cup 3"},{"vi":"Khô","en":"Dry"},{"vi":"Có","en":"Yes"}]],"alt":{"vi":"Bảng 3 cốc: Cốc 1 hạt ẩm, có không khí; Cốc 2 hạt ẩm, không có không khí; Cốc 3 hạt khô, có không khí.","en":"Table of 3 cups: Cup 1 damp seeds, air; Cup 2 damp seeds, no air; Cup 3 dry seeds, air."}}),
        q("s5-np-seed-tt2", "s5-new-plants", 2,
          {"vi":"Một bông hoa cái của cây bầu bị bọc túi vải kín từ lúc còn nụ, phấn không tới được nhuỵ. Bông hoa ấy sẽ thế nào?","en":"A female flower on a gourd plant has been covered with a cloth bag since it was a bud, so no pollen can reach it. What will happen to the flower?"},
          {"vi":"Héo rồi rụng, không thành quả","en":"It wilts and falls without fruit"},
          [{"vi":"Vẫn thành quả, vì cây đủ nước và nắng","en":"It still makes a fruit, as the plant has water and sun","loi":{"vi":"Nước và nắng nuôi cây. Nhưng hoa cần nhận thêm gì để thành quả?","en":"Water and sun feed the plant. But what else must the flower receive?"}},
            {"vi":"Vẫn thành quả, chỉ chậm vài ngày","en":"It still makes a fruit, a few days later","loi":{"vi":"Chờ thêm vài ngày thì phấn có vào được trong túi không?","en":"After a few more days, could pollen get into the bag?"}},
            {"vi":"Vẫn thành quả, vì túi vải che nắng cho hoa","en":"It still makes a fruit, as the bag gives shade","loi":{"vi":"Túi vải che nắng, nhưng nó còn chặn thứ gì nữa?","en":"The bag gives shade, but what else does it keep out?"}}],
          {"vi":"Hoa cái phải nhận phấn, được thụ tinh rồi mới thành quả có hạt. Người trồng bầu hay lấy phấn chấm vào nhuỵ giúp hoa.","en":"A female flower must receive pollen and be fertilised before it makes a fruit with seeds. Gourd growers often dab pollen on by hand."}),
        q("s5-np-parts-de1", "s5-new-plants", 2,
          {"vi":"Nhìn bảng cách trồng ba loại cây quen thuộc. Nếu muốn trồng thêm rau muống bằng cách cùng nhóm với cây mía, ta dùng bộ phận nào?","en":"Look at the table for growing three familiar plants. To grow water spinach in the same way as sugarcane, which plant part is used?"},
          {"vi":"Đoạn rau muống có mắt lá","en":"A piece of water spinach with nodes"},
          [{"vi":"Một lá rau muống tách rời","en":"One loose water spinach leaf","loi":{"vi":"Cách này giống cây nào trong bảng? Con so với hàng cây mía.","en":"Which plant in the table is this like? Compare with the sugarcane row."}},
            {"vi":"Bộ rễ rau muống đã cắt hết thân","en":"Water spinach roots with the stem cut off","loi":{"vi":"Con đọc cột Bộ phận ở hàng cây mía. Có phải rễ không?","en":"Read the Part column in the sugarcane row. Is it the roots?"}},
            {"vi":"Hạt rau muống phơi khô","en":"Dried water spinach seeds","loi":{"vi":"Gieo hạt cũng ra cây. Nhưng cây mía trong bảng có trồng bằng hạt không?","en":"Seeds would grow too. But is the sugarcane in the table grown from seeds?"}}],
          {"vi":"Mía trồng bằng đoạn thân. Rau muống cũng vậy: cắm đoạn thân có mắt lá xuống đất ẩm thì chỗ mắt ra rễ và chồi mới.","en":"Sugarcane is grown from pieces of stem. So is water spinach: put a piece of stem with nodes in damp soil, and roots and shoots grow from the nodes."},
          {"loai":"bang","cot":[{"vi":"Cây","en":"Plant"},{"vi":"Bộ phận","en":"Part"},{"vi":"Cách làm","en":"Method"}],"hang":[[{"vi":"Mía","en":"Sugarcane"},{"vi":"Thân","en":"Stem"},{"vi":"Đặt đất","en":"In soil"}],[{"vi":"Gừng","en":"Ginger"},{"vi":"Củ","en":"Rhizome"},{"vi":"Vùi ẩm","en":"Bury"}],[{"vi":"Sen đá","en":"Succulent"},{"vi":"Lá","en":"Leaf"},{"vi":"Đặt ẩm","en":"On soil"}]],"alt":{"vi":"Bảng 3 cây: Mía dùng thân, đặt đất; Gừng dùng củ, vùi ẩm; Sen đá dùng lá, đặt ẩm.","en":"Table of 3 plants: sugarcane, stem, in soil; ginger, rhizome, bury; succulent, leaf, on soil."}}),
        q("s5-np-parts-de2", "s5-new-plants", 0,
          {"vi":"Ba khay đất ẩm đặt cùng chỗ thoáng mát để trồng gừng như bảng. Sau vài tuần, khay nào mọc lên cây gừng con?","en":"Three damp soil trays are placed in the same cool, airy spot to grow ginger as shown. After a few weeks, which tray grows a new ginger plant?"},
          {"vi":"Khay 2 vì miếng gừng có chồi mắt","en":"Tray 2 because the piece has a bud"},
          [{"vi":"Khay 1 vì lát ruột nào cũng mọc mầm","en":"Tray 1 as any inner slice can sprout","loi":{"vi":"Con nhìn củ gừng để lâu: mầm nhú ra từ chỗ nào trên củ?","en":"Look at old ginger. Where on it do the shoots come out?"}},
            {"vi":"Khay 3 vì vỏ khô hút nước rất nhanh","en":"Tray 3 as dry peel absorbs water fast","loi":{"vi":"Hút nước nhanh thì ẩm. Nhưng trên miếng vỏ có chỗ nào mọc ra mầm không?","en":"It may soak up water. But is there anywhere on the peel for a shoot to grow?"}},
            {"vi":"Cả ba khay đều mọc đều như nhau","en":"All three trays sprout equally well","loi":{"vi":"Ba miếng trong bảng khác nhau ở điểm nào? Con đọc lại cột bên phải.","en":"How do the three pieces differ? Read the right-hand column again."}}],
          {"vi":"Cây gừng con mọc lên từ chồi mắt trên củ nhờ chất dự trữ trong miếng củ đó. Lát ruột trơn và vỏ khô không có chồi mắt nên không mọc được.","en":"A new ginger plant sprouts from a bud using the piece’s stored food. Plain slices and dry peels have no buds and cannot sprout."},
          {"loai":"bang","cot":[{"vi":"Khay","en":"Tray"},{"vi":"Phần đem trồng","en":"Planted part"}],"hang":[[{"vi":"Khay 1","en":"Tray 1"},{"vi":"Lát gừng trơn","en":"Plain slice"}],[{"vi":"Khay 2","en":"Tray 2"},{"vi":"Củ có chồi mắt","en":"Budded piece"}],[{"vi":"Khay 3","en":"Tray 3"},{"vi":"Vỏ gừng khô","en":"Dry peel"}]],"alt":{"vi":"Bảng 2 cột: Khay 1 lát gừng trơn; Khay 2 củ có chồi mắt; Khay 3 vỏ gừng khô.","en":"2-column table: Tray 1 plain slice; Tray 2 budded piece; Tray 3 dry peel."}}),
        q("s5-np-parts-tt1", "s5-new-plants", 3,
          {"vi":"Củ khoai lang để quên ở góc bếp mấy tuần. Mầm mọc dài ra, còn củ thì teo lại. Mầm đã lấy chất nuôi từ đâu?","en":"A sweet potato is forgotten in a kitchen corner for some weeks. Shoots grow long while the potato shrinks. Where did the shoots get their food?"},
          {"vi":"Từ chất dự trữ trong củ","en":"From food stored in the potato"},
          [{"vi":"Từ chất khoáng trong không khí","en":"From minerals in the air","loi":{"vi":"Chất khoáng có ở đất và nước. Con xem thứ gì đang teo nhỏ dần.","en":"Minerals are in soil and water. Look at what is shrinking."}},
            {"vi":"Từ bụi đất còn dính ngoài vỏ","en":"From the soil left on the skin","loi":{"vi":"Chút bụi đất có đủ nuôi mầm dài ra mấy tuần không? Vì sao củ lại teo?","en":"Is a little soil enough to feed shoots for weeks? And why did the potato shrink?"}},
            {"vi":"Từ hơi nước trong nhà bếp","en":"From steam in the kitchen","loi":{"vi":"Hơi nước chỉ cho nước. Con xem điều gì xảy ra với củ khoai.","en":"Steam only gives water. Look at what happens to the potato."}}],
          {"vi":"Củ khoai lang chứa nhiều chất dự trữ. Mầm mọc ra từ mắt trên củ và dùng dần chất ấy, nên củ teo lại.","en":"A sweet potato is full of stored food. Shoots grow from the eyes and use it up bit by bit, so the potato shrinks."}),
        q("s5-np-parts-tt2", "s5-new-plants", 1,
          {"vi":"Khoai lang thường trồng bằng đoạn dây có mắt lá. Nếu chỉ đặt một chiếc lá khoai lang rời, không có mắt, lên đất ẩm thì sao?","en":"Sweet potatoes are usually grown from pieces of stem with nodes. What if you lay just one loose leaf, with no node, on damp soil?"},
          {"vi":"Lá không mọc thành cây mới","en":"The leaf does not grow into a plant"},
          [{"vi":"Lá mọc thành cây, vì lá cũng xanh như dây","en":"It grows into a plant, as it is green like the stem","loi":{"vi":"Màu xanh có cho biết chồi mọc ra từ đâu không?","en":"Does being green tell you where shoots come from?"}},
            {"vi":"Mép lá mọc ra nhiều cây con như lá bỏng","en":"Many baby plants grow on its edge, like a life plant","loi":{"vi":"Lá bỏng có chồi ở mép lá. Mép lá khoai lang có chồi như thế không?","en":"A life plant has buds on its leaf edge. Does a sweet potato leaf have buds like that?"}},
            {"vi":"Lá mọc thành cây, nhưng chậm hơn dây","en":"It grows into a plant, but slower than a stem","loi":{"vi":"Đoạn dây có mắt lá để mọc chồi. Chiếc lá rời này thì sao?","en":"A piece of stem has nodes where shoots grow. What about this loose leaf?"}}],
          {"vi":"Chồi khoai lang mọc từ mắt trên dây hoặc trên củ. Lá rời không có mắt thì có thể ra ít rễ nhưng không thành cây. Mỗi loài cây chỉ mọc từ bộ phận hợp với nó.","en":"Sweet potato shoots grow from nodes on the stem or eyes on the potato. A loose leaf without a node may grow a few roots but not a plant. Each plant grows only from parts that suit it."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { khoahoc5: KL.khoahoc5BaiMoi4Drills };
})(typeof window === 'undefined' ? globalThis : window);
