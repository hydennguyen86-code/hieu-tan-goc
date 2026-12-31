/* Bộ luyện Toán 4 cho các bài mới, phần 11: 2 kĩ năng, mỗi kĩ năng 4 câu thêm (de3, de4 hiểu và dùng; tt3, tt4 đời thực, đổi một điều), tiếp theo các phần trước.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m4-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop45-bai-moi-9.test.js.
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
    'dong-ho': function (h) {
      var n = h.mat.length, R = 80, s = '', most = 1;
      h.mat.forEach(function (m, i) {
        var cx = n === 1 ? 200 : 103 + i * 194, cy = 96, k, at = function (r, t) { t *= Math.PI / 30; return [cx + r * Math.sin(t), cy - r * Math.cos(t)]; }, p, e;
        s += dot(cx, cy, R, '#ffffff', ' data-face="' + i + '"');
        for (k = 0; k < 60; k += 1) { p = at(R - 2, k); e = at(R - (k % 5 ? 6 : 11), k); s += ln(p[0], p[1], e[0], e[1], k % 5 ? LINE : INK, k % 5 ? 1 : 3); }
        for (k = 1; k <= 12; k++) { p = at(R - 24, k * 5); s += tx(p[0], p[1] + 7, String(k)); }
        p = at(28, (m.gio % 12) * 5 + m.phut / 12); s += ln(cx, cy, p[0], p[1], INK, 7, ' data-hand="hour"');
        p = at(44, m.phut); s += ln(cx, cy, p[0], p[1], BLUE, 4, ' data-hand="minute"') + '<circle cx="' + cx + '" cy="' + cy + '" r="5" fill="' + INK + '"/>';
        s += label(cx, 204, m.nhan, n === 1 ? 34 : 17); most = Math.max(most, rows(m.nhan, n === 1 ? 34 : 17));
      });
      return [198 + most * 23, s];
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

  KL.toan4BaiMoi11Drills = [
    {
      id: "toan4-bm-song-song-2", title: {"vi":"Toán 4 · Đường thẳng song song (thêm)","en":"Maths 4 · Parallel lines (more)"}, goal: GOAL,
      levels: [
        lv("m4-pl-lines", "Hai đường thẳng", "Two lines"),
        lv("m4-pl-quads", "Hình bình hành, hình thoi", "Parallelograms and rhombuses")
      ],
      questions: [
        q("m4-pl-lines-de3", "m4-parallel-lines", 1,
          {"vi":"Hai đồng hồ trong hình chỉ đúng 3 giờ và 5 giờ. Đồng hồ nào có kim giờ và kim phút vuông góc với nhau?","en":"The two clocks in the picture show exactly 3:00 and 5:00. On which clock are the hour hand and minute hand perpendicular?"},
          {"vi":"Chỉ đồng hồ A","en":"Only Clock A"},
          [{"vi":"Chỉ đồng hồ B","en":"Only Clock B","loi":{"vi":"Con áp góc quyển vở vào giữa hai kim. Góc này vừa khít hay còn rộng hơn?","en":"Put the corner of a notebook between the hands. Does it fit, or is the angle wider?"}},
            {"vi":"Cả hai đồng hồ","en":"Both clocks","loi":{"vi":"Hai kim nào cũng gặp nhau ở giữa. Nhưng gặp nhau thì đã chắc có góc vuông chưa?","en":"The hands always meet in the middle. But does meeting always make a right angle?"}},
            {"vi":"Không đồng hồ nào","en":"Neither clock","loi":{"vi":"Hai kim dài ngắn khác nhau. Độ dài có làm góc giữa chúng đổi không?","en":"The hands have different lengths. Does length change the angle between them?"}}],
          {"vi":"Lúc 3 giờ, kim phút chỉ 12 và kim giờ chỉ 3, tạo thành góc vuông. Lúc 5 giờ, góc giữa hai kim lớn hơn góc vuông.","en":"At 3:00 the minute hand points to 12 and the hour hand to 3, making a right angle. At 5:00 the angle is bigger than a right angle."},
          {"loai":"dong-ho","mat":[{"gio":3,"phut":0,"nhan":{"vi":"Đồng hồ A","en":"Clock A"}},{"gio":5,"phut":0,"nhan":{"vi":"Đồng hồ B","en":"Clock B"}}],"alt":{"vi":"Hai đồng hồ kim: đồng hồ A chỉ 3 giờ đúng, đồng hồ B chỉ 5 giờ đúng.","en":"Two clocks with hands: Clock A shows 3:00, Clock B shows 5:00."}}),
        q("m4-pl-lines-de4", "m4-parallel-lines", 3,
          {"vi":"Mỗi cặp là hai vạch thẳng. Bảng ghi khoảng cách giữa hai vạch ở bên trái, ở giữa và bên phải. Kéo dài mãi thì cặp nào gặp nhau ở phía bên trái?","en":"Each pair is two straight lines. The table shows the distance between them on the left, in the middle and on the right. If they go on for ever, which pair meets on the left?"},
          {"vi":"Cặp 3","en":"Pair 3"},
          [{"vi":"Cặp 1","en":"Pair 1","loi":{"vi":"Con xem ba số của cặp này. Hai vạch có lại gần nhau chút nào không?","en":"Look at this pair’s three numbers. Do the lines get any closer?"}},
            {"vi":"Cặp 2","en":"Pair 2","loi":{"vi":"Con vẽ thử cặp này. Hai vạch chụm lại ở đầu nào?","en":"Sketch this pair. At which end do the lines come together?"}},
            {"vi":"Cặp 2 và cặp 3","en":"Pair 2 and Pair 3","loi":{"vi":"Cả hai cặp đều không song song. Nhưng chúng có chụm lại cùng một phía không?","en":"Neither pair is parallel. But do they come together on the same side?"}}],
          {"vi":"Cặp 3 cách nhau 13 cm ở bên phải, 11 cm ở giữa, 9 cm ở bên trái. Càng sang trái càng gần nên sẽ gặp nhau ở phía trái. Cặp 2 gặp nhau ở phía phải, cặp 1 song song.","en":"Pair 3 is 13 cm apart on the right, 11 cm in the middle and 9 cm on the left. It gets closer to the left, so it meets there. Pair 2 meets on the right, and Pair 1 is parallel."},
          {"loai":"bang","cot":[{"vi":"Cặp","en":"Pair"},{"vi":"Trái","en":"Left"},{"vi":"Giữa","en":"Mid"},{"vi":"Phải","en":"Right"}],"hang":[[{"vi":"Cặp 1","en":"Pair 1"},"12 cm","12 cm","12 cm"],[{"vi":"Cặp 2","en":"Pair 2"},"12 cm","10 cm","8 cm"],[{"vi":"Cặp 3","en":"Pair 3"},"9 cm","11 cm","13 cm"]],"alt":{"vi":"Bảng khoảng cách ba cặp vạch từ trái sang phải: Cặp 1 là 12, 12, 12 cm; Cặp 2 là 12, 10, 8 cm; Cặp 3 là 9, 11, 13 cm.","en":"Table of distances left to right: Pair 1 is 12, 12, 12 cm; Pair 2 is 12, 10, 8 cm; Pair 3 is 9, 11, 13 cm."}}),
        q("m4-pl-lines-tt3", "m4-parallel-lines", 0,
          {"vi":"Trên một tờ giấy phẳng có ba nếp gấp thẳng a, b, c khác nhau. Nếp a vuông góc với b, nếp c cũng vuông góc với b. Hai nếp a và c thế nào với nhau?","en":"A flat sheet has three different straight folds, a, b and c. Fold a is perpendicular to b, and c is perpendicular to b too. How are a and c related?"},
          {"vi":"Song song với nhau","en":"They are parallel"},
          [{"vi":"Vuông góc với nhau","en":"They are perpendicular","loi":{"vi":"Con vẽ nếp b nằm ngang, rồi vẽ hai nếp kia. Chúng có tạo góc vuông với nhau không?","en":"Draw b going across, then draw the other two. Do they make a right angle with each other?"}},
            {"vi":"Cắt nhau ở mép giấy","en":"They cross at the edge","loi":{"vi":"Con vẽ ra giấy rồi đo khoảng cách giữa hai nếp ở hai đầu xem.","en":"Draw them, then measure the distance between the two folds at both ends."}},
            {"vi":"Chưa biết, phải đo độ dài","en":"Not known until we measure","loi":{"vi":"Nếu nếp gấp ngắn đi một chút thì hướng của nó có đổi không?","en":"If a fold were a little shorter, would its direction change?"}}],
          {"vi":"Hai nếp a và c cùng đi thẳng ra từ nếp b với góc vuông nên luôn cách đều nhau. Chúng song song.","en":"Both a and c leave b at right angles, so they stay the same distance apart. They are parallel."}),
        q("m4-pl-lines-tt4", "m4-parallel-lines", 2,
          {"vi":"Cái ê ke có hai cạnh vuông góc, một cạnh đang nằm ngang trên bàn. Nếu xoay ê ke cho cả hai cạnh đều nghiêng thì hai cạnh ấy thế nào với nhau?","en":"A set square has two perpendicular edges, and one lies straight across the desk. If it is turned so that both edges slant, how are the two edges related?"},
          {"vi":"Vẫn vuông góc với nhau","en":"Still perpendicular"},
          [{"vi":"Không còn vuông góc nữa","en":"No longer perpendicular","loi":{"vi":"Con xoay quyển vở một chút rồi nhìn góc của nó. Góc ấy có mở rộng ra không?","en":"Turn a notebook a little and look at its corner. Does the corner open wider?"}},
            {"vi":"Trở thành song song","en":"Now parallel","loi":{"vi":"Hai cạnh của ê ke còn chạm nhau ở một góc không?","en":"Do the two edges still touch at a corner?"}},
            {"vi":"Tuỳ xoay nhiều hay ít","en":"It depends on how far it turns","loi":{"vi":"Con thử xoay ê ke mấy lần, lần nào cũng áp góc quyển vở vào xem.","en":"Turn it a few times and check with a notebook corner each time."}}],
          {"vi":"Xoay ê ke không làm góc của nó thay đổi. Hai cạnh vuông góc vì chúng tạo góc vuông, chứ không vì một cạnh nằm ngang.","en":"Turning a set square does not change its corner. The edges are perpendicular because they make a right angle, not because one is level."}),
        q("m4-pl-quads-de3", "m4-parallel-lines", 2,
          {"vi":"Bảng ghi độ dài bốn que thẳng trong mỗi bộ. Bộ nào xếp được hình bình hành nhưng không xếp được hình thoi?","en":"The table shows the lengths of four straight sticks in each set. Which set can make a parallelogram but not a rhombus?"},
          {"vi":"Bộ B","en":"Set B"},
          [{"vi":"Bộ A","en":"Set A","loi":{"vi":"Bốn que này bằng nhau. Con xếp thử xem có ra hình thoi không.","en":"These four sticks are equal. Try them: can they make a rhombus?"}},
            {"vi":"Bộ C","en":"Set C","loi":{"vi":"Bộ này có hai que bằng nhau. Hai que còn lại thì sao?","en":"Two sticks in this set are equal. What about the other two?"}},
            {"vi":"Bộ D","en":"Set D","loi":{"vi":"Hai cạnh đối của hình bình hành phải thế nào với nhau?","en":"What must be true of opposite sides in a parallelogram?"}}],
          {"vi":"Hình bình hành có hai cặp cạnh đối bằng nhau. Bộ B có hai que 6 cm và hai que 4 cm. Bốn que không bằng nhau hết nên không thành hình thoi.","en":"A parallelogram has two pairs of equal opposite sides. Set B has two 6 cm sticks and two 4 cm sticks. They are not all equal, so they cannot make a rhombus."},
          {"loai":"bang","cot":[{"vi":"Bộ que","en":"Stick set"},{"vi":"Độ dài (cm)","en":"Lengths (cm)"}],"hang":[[{"vi":"Bộ A","en":"Set A"},"5; 5; 5; 5"],[{"vi":"Bộ B","en":"Set B"},"6; 6; 4; 4"],[{"vi":"Bộ C","en":"Set C"},"7; 5; 4; 4"],[{"vi":"Bộ D","en":"Set D"},"8; 6; 5; 3"]],"alt":{"vi":"Bảng 4 bộ que tính theo cm: Bộ A là 5, 5, 5, 5; Bộ B là 6, 6, 4, 4; Bộ C là 7, 5, 4, 4; Bộ D là 8, 6, 5, 3.","en":"Table of 4 stick sets in cm: Set A 5, 5, 5, 5; Set B 6, 6, 4, 4; Set C 7, 5, 4, 4; Set D 8, 6, 5, 3."}}),
        q("m4-pl-quads-de4", "m4-parallel-lines", 0,
          {"vi":"Một sợi dây thép uốn vừa đủ thành hình thoi cạnh 8 cm. Duỗi dây ra rồi uốn vừa đủ thành hình bình hành có một cạnh 11 cm. Cạnh kề với nó dài bao nhiêu?","en":"A wire is just long enough for a rhombus with 8 cm sides. It is straightened and bent into a parallelogram with one side of 11 cm. How long is the side next to it?"},
          {"vi":"5 cm","en":"5 cm"},
          [{"vi":"8 cm","en":"8 cm","loi":{"vi":"Nếu cạnh kề là số này thì sợi dây có đủ không? Con cộng cả bốn cạnh xem.","en":"With this side, is the wire long enough? Add up all four sides."}},
            {"vi":"10 cm","en":"10 cm","loi":{"vi":"Đây là phần dây còn lại sau khi uốn hai cạnh 11 cm. Phần ấy uốn mấy cạnh?","en":"This is the wire left after the two 11 cm sides. How many sides must it make?"}},
            {"vi":"21 cm","en":"21 cm","loi":{"vi":"Cách này bớt đi một cạnh 11 cm. Hình bình hành có mấy cạnh dài như thế?","en":"This takes away one 11 cm side. How many sides that long does a parallelogram have?"}}],
          {"vi":"Dây dài 8 × 4 = 32 cm. Hai cạnh 11 cm hết 22 cm, còn 10 cm cho hai cạnh kia, mỗi cạnh 10 : 2 = 5 cm.","en":"The wire is 8 × 4 = 32 cm. Two 11 cm sides use 22 cm, so 10 cm is left for the other two sides: 10 ÷ 2 = 5 cm each."}),
        q("m4-pl-quads-tt3", "m4-parallel-lines", 3,
          {"vi":"Hai viên gạch hình thoi giống nhau, cạnh 6 cm, đặt sát nhau cho khít một cạnh. Dán băng dính quanh mép ngoài của cả hình thì cần bao nhiêu xăng-ti-mét?","en":"Two identical rhombus tiles with 6 cm sides are pushed together along one full side. How many centimetres of tape go around the outside of the whole shape?"},
          {"vi":"36 cm","en":"36 cm"},
          [{"vi":"48 cm","en":"48 cm","loi":{"vi":"Con vẽ hai viên gạch ra. Chỗ hai viên áp vào nhau có dán băng dính không?","en":"Draw the two tiles. Does the tape go where they touch?"}},
            {"vi":"42 cm","en":"42 cm","loi":{"vi":"Chỗ áp vào nhau là một cạnh của viên này và mấy cạnh của viên kia?","en":"Where they touch, there is one side of this tile and how many of the other?"}},
            {"vi":"24 cm","en":"24 cm","loi":{"vi":"Số này đủ cho một viên. Cả hình có mấy viên?","en":"This is enough for one tile. How many tiles are in the shape?"}}],
          {"vi":"Mỗi viên có 4 cạnh, một cạnh áp vào trong nên còn 3 cạnh ở ngoài. Cả hình có 6 cạnh ngoài: 6 × 6 = 36 cm.","en":"Each tile has 4 sides, and one is hidden inside, so 3 are outside. The whole shape has 6 outside sides: 6 × 6 = 36 cm."}),
        q("m4-pl-quads-tt4", "m4-parallel-lines", 1,
          {"vi":"Bốn thanh nhựa dài 7 cm nối với nhau bằng khớp xoay, đang tạo thành hình vuông. Nếu đẩy cạnh trên sang phải cho khung nghiêng đi thì được hình gì?","en":"Four 7 cm plastic bars are joined with hinges and make a square. If the top bar is pushed to the right so the frame leans, what shape is it?"},
          {"vi":"Hình thoi không có góc vuông","en":"A rhombus with no right angles"},
          [{"vi":"Vẫn là hình vuông","en":"Still a square","loi":{"vi":"Bốn cạnh vẫn bằng nhau. Con áp góc quyển vở vào góc khung xem còn khít không?","en":"The four sides are still equal. Does a notebook corner still fit the frame’s corners?"}},
            {"vi":"Hình chữ nhật dài hơn rộng","en":"A rectangle, longer than wide","loi":{"vi":"Các thanh nhựa có dài ra hay ngắn đi khi con đẩy không?","en":"Do the bars get longer or shorter when you push?"}},
            {"vi":"Hình có hai cạnh dài, hai cạnh ngắn","en":"A shape with two long, two short sides","loi":{"vi":"Con đo từng thanh trước và sau khi đẩy. Có thanh nào đổi không?","en":"Measure each bar before and after the push. Does any bar change?"}}],
          {"vi":"Bốn thanh vẫn dài 7 cm và hai cặp cạnh đối vẫn song song nên là hình thoi. Chỉ có các góc không còn vuông.","en":"The four bars are still 7 cm and opposite sides are still parallel, so it is a rhombus. Only the right angles are gone."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan4: KL.toan4BaiMoi11Drills };
})(typeof window === 'undefined' ? globalThis : window);
