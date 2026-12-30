/* Bộ luyện Toán 8 trong đời thực, phần 4: 18 kĩ năng, mỗi kĩ năng 2 câu ứng dụng.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m8-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-toan8-ung-dung.test.js.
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
    'thuoc': function (h) {
      var u = 344 / h.dai, x0 = 28, s = label((x0 + h.tu * u + x0 + h.den * u) / 2 < 130 ? x0 : (x0 * 2 + (h.tu + h.den) * u) / 2, 32, h.nhan, 30, (x0 * 2 + (h.tu + h.den) * u) / 2 < 130 ? 'start' : MID), i;
      s += box(x0 + h.tu * u, 44, (h.den - h.tu) * u, 22, '#86efac', '#15803d', 3, ' data-part="object"') + box(x0 - 14, 72, h.dai * u + 28, 58, '#fef3c7', '#b45309', 4);
      for (i = 0; i <= h.dai * 10; i++) s += ln(x0 + i * u / 10, 73, x0 + i * u / 10, 73 + (i % 10 === 0 ? 20 : i % 5 === 0 ? 14 : 8), INK, i % 10 ? 1 : 2, i % 10 ? '' : ' data-cm="' + i / 10 + '"');
      for (i = 0; i <= h.dai; i++) s += tx(x0 + i * u, 116, String(i));
      s += ln(x0 + h.den * u, 42, x0 + h.den * u, 82, RED, 2, ' data-part="end"');
      return [146, s];
    },
    'luoi': function (h) {
      var c = Math.min(36, Math.floor(360 / h.dong[0].length)), x0 = 200 - h.dong[0].length * c / 2, s = '';
      h.dong.forEach(function (d, r) { d.split('').forEach(function (ch, k) {
        var x = x0 + k * c, y = 14 + r * c;
        s += box(x, y, c, c, ch === '#' ? '#86efac' : '#ffffff', LINE, 0, ' data-cell="' + ch + '"');
        if (ch === 'n') s += poly([[x, y + c], [x + c, y + c], [x + c, y]], '#86efac');
      }); });
      return [28 + h.dong.length * c, s];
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

  /** at: chỗ của đáp án đúng (0–3); hình là dữ liệu cho DRAW. */
  function q(id, review, at, prompt, right, wrong, explain, hinh) {
    var list = wrong.map(function (w) { return { text: { vi: w.vi, en: w.en }, feedback: w.loi }; });
    list.splice(at, 0, { text: right, correct: true, feedback: { vi: 'Con chọn đúng rồi.', en: 'You chose correctly.' } });
    var x = { id: id, type: 'mcq', kind: /sai ở/.test(prompt.vi) ? 'find-error' : 'real-world', level: id.replace(/-tt\d$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 2 }; }
  var GOAL = { vi: 'Mỗi kĩ năng 2 câu: dùng toán vào việc thật hằng ngày.', en: 'Two questions per skill: using maths in everyday life.' };

  KL.toan8UngDung4Drills = [
    {
      id: "toan8-ud-dong-dang", title: {"vi":"Toán 8 · Thalès và tam giác đồng dạng trong đời thực","en":"Maths 8 · Thales and similar triangles in real life"}, goal: GOAL,
      levels: [
        lv("m8-th-direct", "Tính độ dài bằng định lí Thalès", "Finding lengths with Thales’ theorem"),
        lv("m8-th-converse", "Dùng định lí Thalès đảo", "Using the converse of Thales’ theorem"),
        lv("m8-ml-props", "Hiểu tính chất đường trung bình", "Understanding the midline of a triangle"),
        lv("m8-ml-use", "Dùng đường trung bình để giải bài toán", "Solving problems with midlines"),
        lv("m8-ab-ratio", "Tính toán với đường phân giác", "Calculating with an angle bisector"),
        lv("m8-ab-reason", "Lập luận với đường phân giác", "Reasoning with an angle bisector"),
        lv("m8-sm-cases", "Nhận ra hai tam giác đồng dạng", "Recognising similar triangles"),
        lv("m8-sm-ratio", "Dùng tỉ số đồng dạng để tính độ dài", "Using the similarity ratio to find lengths"),
        lv("m8-sr-right", "Nhận ra và dùng tam giác vuông đồng dạng", "Recognising and using similar right triangles"),
        lv("m8-sr-figures", "Nhận ra hình đồng dạng, phóng to không méo", "Similar figures and enlarging without distortion")
      ],
      questions: [
        q("m8-th-direct-tt1", "m8-thales", 1,
          {"vi":"Tờ giấy có các dòng kẻ song song, cách đều nhau. Đặt chéo một dải giấy dài 14 cm sao cho một đầu chạm dòng 1, đầu kia chạm dòng 8. Các dòng kẻ chia dải giấy thế nào?","en":"A sheet has parallel, evenly spaced lines. A 14 cm paper strip is laid across it at a slant, one end on line 1 and the other on line 8. How do the lines divide the strip?"},
          {"vi":"7 đoạn, mỗi đoạn 2 cm","en":"7 parts, 2 cm each"},
          [{"vi":"8 đoạn, mỗi đoạn 1,75 cm","en":"8 parts, 1.75 cm each","loi":{"vi":"Con vẽ vài dòng kẻ rồi đếm số khoảng giữa dòng 1 và dòng 8.","en":"Draw some lines and count the gaps between line 1 and line 8."}},
            {"vi":"7 đoạn dài ngắn khác nhau","en":"7 parts of different lengths","loi":{"vi":"Con đặt một dải giấy chéo trên vở kẻ dòng rồi đo thử từng đoạn.","en":"Lay a strip at a slant on lined paper and measure each part."}},
            {"vi":"Chưa biết vì thiếu khoảng cách dòng","en":"Unknown: the line spacing is missing","loi":{"vi":"Con thử trên hai quyển vở có dòng thưa và dòng dày, đầu dải vẫn chạm dòng 1 và dòng 8.","en":"Try two notebooks with wide and narrow lines, the ends still on lines 1 and 8."}}],
          {"vi":"Từ dòng 1 đến dòng 8 có 7 khoảng bằng nhau. Theo định lí Thalès, dải giấy được chia thành 7 đoạn bằng nhau: 14 : 7 = 2 cm. Đây là mẹo chia đều dải giấy.","en":"There are 7 equal gaps from line 1 to line 8. By Thales’ theorem, evenly spaced parallel lines cut the strip into 7 equal parts: 14 : 7 = 2 cm. It is a handy way to divide a strip."}),
        q("m8-th-direct-tt2", "m8-thales", 3,
          {"vi":"Mảnh đất tam giác ABC có mương thẳng DE song song cạnh BC (D thuộc AB, E thuộc AC), biết AD = 12 m, DB = 18 m, AE = 16 m. Tâm tính đoạn EC như sơ đồ. Tâm sai ở đâu?","en":"Triangular plot ABC has ditch DE parallel to side BC (D on AB, E on AC), with AD = 12 m, DB = 18 m, and AE = 16 m. Tam found EC below. Where is Tam wrong?"},
          {"vi":"Ghép đoạn trên chia cả cạnh với đoạn trên chia đoạn dưới","en":"Paired top-over-whole with top-over-bottom"},
          [{"vi":"Cộng nhầm AB = 12 + 18 thành 30 m","en":"Added AB = 12 + 18 wrongly as 30 m","loi":{"vi":"12 + 18 đúng bằng 30. Với EC = 40 m, điểm D và điểm E có chia hai cạnh theo cùng tỉ số không?","en":"12 + 18 is indeed 30. With EC = 40 m, do D and E divide their sides in the same ratio?"}},
            {"vi":"Phải nhân 16 với 12 rồi chia 30 để ra EC","en":"Should multiply 16 by 12 and divide by 30 for EC","loi":{"vi":"Cách đó cho EC = 6,4 m, ngắn hơn AE. Với EC = 40 m, điểm D và điểm E có chia hai cạnh theo cùng tỉ số không?","en":"That gives EC = 6.4 m, shorter than AE. With EC = 40 m, do D and E divide their sides in the same ratio?"}},
            {"vi":"Cần biết thêm độ dài BC mới tính được EC","en":"Must also know length BC to calculate EC","loi":{"vi":"Không cần BC vẫn tính được. Với EC = 40 m, điểm D và điểm E có chia hai cạnh theo cùng tỉ số không?","en":"BC is not needed. With EC = 40 m, do D and E divide their sides in the same ratio?"}}],
          {"vi":"Tỉ số 12/30 là AD/AB (đoạn trên trên cả cạnh) nên phải bằng AE/AC, tức AC = 40 m. Khi đó EC = 40 − 16 = 24 m.","en":"12/30 is AD/AB (top over whole), which equals AE/AC, giving AC = 40 m. Therefore EC = 40 − 16 = 24 m."},
          {"loai":"day","o":[{"vi":"AB = 12 + 18 = 30","en":"AB = 12 + 18 = 30"},{"vi":"Viết 12/30 = 16/EC","en":"Write 12/30 = 16/EC"},{"vi":"Suy ra EC = 40 m","en":"So EC = 40 m"}],"alt":{"vi":"Sơ đồ tính EC: AB = 12 + 18 = 30 → Viết 12/30 = 16/EC → Suy ra EC = 40 m","en":"Flow: AB = 12 + 18 = 30 → Write 12/30 = 16/EC → So EC = 40 m"}}),
        q("m8-th-converse-tt1", "m8-thales", 0,
          {"vi":"Bốn khung giá sách tam giác ABC đều có thanh ngang DE (D thuộc AB, E thuộc AC) với số đo (cm) ghi trong bảng. Khung nào có thanh DE song song với đáy BC?","en":"Four triangular shelf frames ABC each have a crossbar DE (D on AB, E on AC) with lengths (cm) in the table. Which frame has DE parallel to base BC?"},
          {"vi":"Khung 1","en":"Frame No. 1"},
          [{"vi":"Khung 2","en":"Frame No. 2","loi":{"vi":"Hiệu 18 − 12 và 20 − 14 cùng bằng 6 cm nhưng hai tỉ số đoạn thẳng khác nhau; hãy rút gọn từng phân số rồi so sánh.","en":"Both differences equal 6 cm, yet the segment ratios differ; simplify each fraction and compare."}},
            {"vi":"Khung 3","en":"Frame No. 3","loi":{"vi":"Hai tỉ số ở khung này bị ngược chiều nhau (nhỏ chia lớn và lớn chia nhỏ); hãy so sánh AD : DB với AE : EC.","en":"The two ratios here are flipped (small-to-large vs. large-to-small); compare AD : DB with AE : EC."}},
            {"vi":"Khung 4","en":"Frame No. 4","loi":{"vi":"Hai đoạn trên cùng bằng 12 cm nhưng hai đoạn dưới khác nhau nên thanh DE bị nghiêng; hãy tính hai tỉ số để kiểm tra.","en":"The top segments both equal 12 cm while the lower segments differ, tilting DE; compute both ratios."}}],
          {"vi":"Ở khung 1, AD : DB = 12 : 18 = 2/3 và AE : EC = 14 : 21 = 2/3. Hai tỉ số bằng nhau nên DE song song BC theo định lí Thalès đảo.","en":"In Frame No. 1, AD : DB = 12 : 18 = 2/3 and AE : EC = 14 : 21 = 2/3. Equal ratios give DE parallel to BC by the converse of Thales' theorem."},
          {"loai":"bang","cot":[{"vi":"Khung","en":"Frame"},{"vi":"AD; DB","en":"AD; DB"},{"vi":"AE; EC","en":"AE; EC"}],"hang":[[{"vi":"Khung 1","en":"No. 1"},"12; 18","14; 21"],[{"vi":"Khung 2","en":"No. 2"},"12; 18","14; 20"],[{"vi":"Khung 3","en":"No. 3"},"12; 18","21; 14"],[{"vi":"Khung 4","en":"No. 4"},"12; 18","12; 16"]],"alt":{"vi":"Bảng số đo (cm): Khung 1 AD=12 DB=18 AE=14 EC=21; Khung 2 12; 18 và 14; 20; Khung 3 12; 18 và 21; 14; Khung 4 12; 18 và 12; 16","en":"Table (cm): No. 1 AD=12 DB=18 AE=14 EC=21; No. 2 12; 18 and 14; 20; No. 3 12; 18 and 21; 14; No. 4 12; 18 and 12; 16"}}),
        q("m8-th-converse-tt2", "m8-thales", 2,
          {"vi":"Trên khung tam giác ABC (đáy BC trên sàn), thợ gắn thanh PQ (P thuộc AB, Q thuộc AC) có AP = 60 cm, PB = 90 cm. Cần đo thêm cặp đoạn nào để kiểm PQ song song BC?","en":"On triangular wooden frame ABC (base BC on the floor), a builder fits bar PQ (P on AB, Q on AC) with AP = 60 cm and PB = 90 cm. Which pair must be measured next to test if PQ is parallel to BC?"},
          {"vi":"Đo thêm AQ và QC","en":"Measure AQ and QC"},
          [{"vi":"Đo thêm PQ và BC","en":"Measure PQ and BC","loi":{"vi":"Ngay cả khi PQ : BC bằng AP : AB, thanh PQ vẫn có thể đặt lệch không song song BC; hãy kiểm tỉ số trên cạnh AC.","en":"Even if PQ : BC equals AP : AB, bar PQ can still tilt without being parallel; check ratios on side AC."}},
            {"vi":"Chỉ cần đo thêm AQ","en":"Measure only AQ","loi":{"vi":"Biết riêng AQ mà chưa biết QC hay AC thì chưa lập được tỉ số chia trên cạnh AC để so sánh với bên AB.","en":"Knowing AQ alone without QC or AC is not enough to form a ratio on side AC to compare with AB."}},
            {"vi":"Đo thêm cạnh BC và góc A","en":"Measure base BC and angle A","loi":{"vi":"Biết BC và góc A không cho biết vị trí điểm Q trên cạnh AC nằm cao hay thấp; hãy chọn hai đoạn xác định vị trí của Q.","en":"BC and angle A do not show where Q sits on AC; pick segments that fix Q's position along AC."}}],
          {"vi":"Đã có AP : PB = 60 : 90 = 2/3. Đo thêm AQ và QC để xem AQ : QC có bằng 2/3 không; nếu bằng thì PQ song song BC theo định lí Thalès đảo.","en":"We have AP : PB = 60 : 90 = 2/3. Measuring AQ and QC lets us check whether AQ : QC = 2/3 for parallel bars."}),
        q("m8-ml-props-tt1", "m8-midline", 2,
          {"vi":"Một kệ góc tường có khung tam giác ABC với các kích thước ghi trong bảng. Bác thợ gắn thanh ngang MN nối trung điểm M của AB với trung điểm N của AC. Thanh MN dài bao nhiêu?","en":"A corner shelf has a triangular frame ABC with lengths in the table. A horizontal bar MN joins midpoint M of AB to midpoint N of AC. How long is bar MN?"},
          {"vi":"55 cm","en":"55 cm"},
          [{"vi":"110 cm","en":"110 cm","loi":{"vi":"Đoạn nối trung điểm hai cạnh ngắn hơn cạnh thứ ba; hãy so sánh độ dài đường trung bình với cạnh đáy BC.","en":"The segment joining two midpoints is shorter than the third side; compare the midsegment with base BC."}},
            {"vi":"40 cm","en":"40 cm","loi":{"vi":"40 cm là nửa cạnh AB; hãy kiểm tra xem thanh MN song song với cạnh nào của khung tam giác.","en":"40 cm is half of AB; check which side of the triangular frame bar MN is parallel to."}},
            {"vi":"45 cm","en":"45 cm","loi":{"vi":"45 cm là nửa cạnh AC; đường trung bình MN ứng với cạnh đối diện hai trung điểm M và N.","en":"45 cm is half of AC; midsegment MN corresponds to the side opposite midpoints M and N."}}],
          {"vi":"M và N là trung điểm AB, AC nên MN là đường trung bình ứng với đáy BC: MN = 110 : 2 = 55 cm. Số đo AB, AC là thông tin thừa.","en":"M and N are midpoints of AB and AC, so MN is the midsegment for BC: MN = 110 : 2 = 55 cm. Sides AB and AC are extra."},
          {"loai":"bang","cot":[{"vi":"Cạnh khung","en":"Frame side"},{"vi":"Độ dài","en":"Length"}],"hang":[[{"vi":"Cạnh AB","en":"Side AB"},"80 cm"],[{"vi":"Cạnh AC","en":"Side AC"},"90 cm"],[{"vi":"Đáy BC","en":"Base BC"},"110 cm"]],"alt":{"vi":"Bảng cạnh khung tam giác ABC: AB 80 cm, AC 90 cm, đáy BC 110 cm","en":"Triangular frame ABC table: AB 80 cm, AC 90 cm, base BC 110 cm"}}),
        q("m8-ml-props-tt2", "m8-midline", 0,
          {"vi":"Vườn tam giác ABC có AB = 28 m, AC = 32 m, BC = 36 m. Cọc D trên AB cách A 10 m, cọc E trên AC cách A 16 m. Hà tính DE như sơ đồ. Hà sai ở đâu?","en":"Triangular garden ABC has AB = 28 m, AC = 32 m, and BC = 36 m. Stake D is on AB 10 m from A, and E is on AC 16 m from A. Ha found DE below. Where is Ha wrong?"},
          {"vi":"D không là trung điểm AB nên DE không là đường trung bình","en":"D is not the midpoint of AB, so DE is not a midsegment"},
          [{"vi":"Chia nhầm 36 cho 2 thành 18 m thay vì 16 m","en":"Divided 36 by 2 wrongly as 18 m instead of 16 m","loi":{"vi":"36 : 2 đúng bằng 18. Con vẽ tam giác theo tỉ lệ, đánh dấu D, E rồi đo thử DE.","en":"36 : 2 is indeed 18. Draw the triangle to scale, mark D and E, then measure DE."}},
            {"vi":"Đường trung bình phải bằng cả cạnh BC là 36 m","en":"A midsegment must equal the full side BC of 36 m","loi":{"vi":"Đường trung bình bằng nửa cạnh thứ ba. Con vẽ tam giác theo tỉ lệ, đánh dấu D, E rồi đo thử DE.","en":"A midsegment is half the third side. Draw the triangle to scale, mark D and E, then measure DE."}},
            {"vi":"E không phải trung điểm của cạnh AC","en":"E is not the midpoint of side AC","loi":{"vi":"AE = 16 m, đúng nửa của 32 m. Con vẽ tam giác theo tỉ lệ, đánh dấu D, E rồi đo thử DE.","en":"AE = 16 m is exactly half of 32 m. Draw the triangle to scale, mark D and E, then measure DE."}}],
          {"vi":"Nửa cạnh AB là 28 : 2 = 14 m, trong khi AD = 10 m nên D không phải trung điểm AB. Do đó DE không phải đường trung bình và chưa suy ra được DE = 18 m.","en":"Half of AB is 14 m, while AD = 10 m, so D is not the midpoint of AB. Thus DE is not a midsegment and need not equal 18 m."},
          {"loai":"day","o":[{"vi":"E là trung điểm AC","en":"E is midpoint of AC"},{"vi":"DE là đường trung bình","en":"DE is a midsegment"},{"vi":"Suy ra DE = 18 m","en":"So DE = 18 m"}],"alt":{"vi":"Sơ đồ tính DE: E là trung điểm AC → DE là đường trung bình → Suy ra DE = 18 m","en":"Flow: E is midpoint of AC → DE is a midsegment → So DE = 18 m"}}),
        q("m8-ml-use-tt1", "m8-midline", 3,
          {"vi":"Hai cột B, C ở hai bên hồ nước. Chọn điểm A trên bờ khô, đánh dấu trung điểm D của AB và điểm E trên AC rồi đo DE = 19 m. Cần biết thêm điều nào để chắc chắn BC = 38 m?","en":"Posts B and C stand across a pond. From A on dry land, mark midpoint D of AB and point E on AC, measuring DE = 19 m. What else guarantees BC = 38 m?"},
          {"vi":"E là trung điểm AC hoặc DE song song BC","en":"E is the midpoint of AC or DE is parallel to BC"},
          [{"vi":"Đoạn AD dài bằng đúng đoạn AE","en":"Segment AD equals segment AE","loi":{"vi":"Con vẽ một tam giác có AB khác AC mà đúng điều này, chọn một điểm E rồi đo BC và DE.","en":"Draw a triangle with AB not equal to AC where this is true, pick a point E, then measure BC and DE."}},
            {"vi":"Tam giác ABC phải vuông tại đỉnh A","en":"Triangle ABC must have a right angle at A","loi":{"vi":"Con vẽ một tam giác có AB khác AC mà đúng điều này, chọn một điểm E rồi đo BC và DE.","en":"Draw a triangle with AB not equal to AC where this is true, pick a point E, then measure BC and DE."}},
            {"vi":"Góc A của tam giác bằng đúng 60°","en":"Angle A of the triangle equals 60°","loi":{"vi":"Con vẽ một tam giác có AB khác AC mà đúng điều này, chọn một điểm E rồi đo BC và DE.","en":"Draw a triangle with AB not equal to AC where this is true, pick a point E, then measure BC and DE."}}],
          {"vi":"Nếu E là trung điểm AC thì DE là đường trung bình nên BC = 2 · 19 = 38 m. Nếu DE song song BC qua trung điểm D thì E cũng là trung điểm AC.","en":"If E is the midpoint of AC, DE is a midsegment so BC = 38 m. If DE is parallel to BC through midpoint D, E is also AC's midpoint."}),
        q("m8-ml-use-tt2", "m8-midline", 1,
          {"vi":"Bồn hoa tứ giác lồi ABCD có số đo như bảng. Nhà trường trồng viền hoa nối lần lượt bốn trung điểm M, N, P, Q của bốn cạnh, cứ mỗi mét trồng 2 bụi hoa. Cần tất cả bao nhiêu bụi hoa?","en":"Convex flowerbed ABCD has measurements below. A border joins the four side midpoints M, N, P, Q in order, with 2 bushes planted per metre. How many bushes are needed?"},
          {"vi":"64 bụi","en":"64 bushes"},
          [{"vi":"32 bụi","en":"32 bushes","loi":{"vi":"32 là chu vi tính theo mét của viền MNPQ; hãy đọc lại số bụi hoa trồng trên mỗi mét.","en":"32 is the perimeter of MNPQ in metres; re-read how many bushes are planted per metre."}},
            {"vi":"128 bụi","en":"128 bushes","loi":{"vi":"Mỗi cạnh của MNPQ chỉ bằng một nửa đường chéo tương ứng, không bằng cả đường chéo; hãy tính lại chu vi MNPQ.","en":"Each side of MNPQ is half its matching diagonal, not the full diagonal; recalculate MNPQ's perimeter."}},
            {"vi":"44 bụi","en":"44 bushes","loi":{"vi":"Cạnh AB không tham gia tính chu vi tứ giác trung điểm MNPQ; hãy tìm từng cạnh của MNPQ theo hai đường chéo.","en":"Side AB is not needed for midpoint perimeter MNPQ; find each side of MNPQ from the diagonals."}}],
          {"vi":"Các cạnh MNPQ bằng nửa AC và BD, nên MN = PQ = 7 m, NP = QM = 9 m. Chu vi 32 m, cần 32 · 2 = 64 bụi. Cạnh AB thừa.","en":"Sides of MNPQ are midsegments for AC and BD, giving 7 m and 9 m pairs. Perimeter is 32 m, needing 32 · 2 = 64 bushes. Side AB is extra."},
          {"loai":"bang","cot":[{"vi":"Đoạn đo","en":"Segment"},{"vi":"Độ dài","en":"Length"}],"hang":[[{"vi":"Đường chéo AC","en":"Diagonal AC"},"14 m"],[{"vi":"Đường chéo BD","en":"Diagonal BD"},"18 m"],[{"vi":"Cạnh AB","en":"Side AB"},"12 m"]],"alt":{"vi":"Bảng số đo bồn hoa ABCD: Đường chéo AC 14 m, Đường chéo BD 18 m, Cạnh AB 12 m","en":"Flowerbed ABCD table: Diagonal AC 14 m, Diagonal BD 18 m, Side AB 12 m"}}),
        q("m8-ab-ratio-tt1", "m8-angle-bisector", 1,
          {"vi":"Một miếng bánh hình tam giác ABC có ba cạnh đo được như bảng. Lan cắt một nhát thẳng AD chia đôi góc A (D nằm trên cạnh BC). Đoạn viền DC dài bao nhiêu xăng-ti-mét?","en":"A triangular pastry slice ABC has side lengths in the table. Lan makes a straight cut AD bisecting angle A (D on side BC). How long is edge segment DC?"},
          {"vi":"25 cm","en":"25 cm"},
          [{"vi":"15 cm","en":"15 cm","loi":{"vi":"15 cm là độ dài đoạn DB nằm kề cạnh ngắn AB; hãy kiểm tra xem đoạn DC nằm kề cạnh nào.","en":"15 cm is segment DB next to shorter side AB; check which side segment DC sits next to."}},
            {"vi":"20 cm","en":"20 cm","loi":{"vi":"Đường phân giác chỉ đi qua trung điểm BC khi hai cạnh AB và AC bằng nhau; hãy chia BC theo tỉ số hai cạnh kề.","en":"An angle bisector hits the midpoint of BC only when AB = AC; split BC in the ratio of AB to AC."}},
            {"vi":"24 cm","en":"24 cm","loi":{"vi":"Tỉ số 3/5 là tỉ số giữa hai phần DB và DC chứ không phải giữa một phần với cả cạnh BC; hãy tính tổng số phần bằng nhau.","en":"3/5 is the ratio of DB to DC, not one part to full side BC; count the total number of equal parts."}}],
          {"vi":"Vì DB : DC = 21 : 35 = 3 : 5 nên BC gồm 8 phần bằng nhau, mỗi phần 40 : 8 = 5 cm. Do đó DC = 5 · 5 = 25 cm.","en":"DB : DC = AB : AC = 21 : 35 = 3 : 5, so BC has 8 equal parts of 5 cm each. Thus DC = 5 · 5 = 25 cm."},
          {"loai":"bang","cot":[{"vi":"Cạnh bánh","en":"Slice side"},{"vi":"Độ dài","en":"Length"}],"hang":[[{"vi":"Cạnh AB","en":"Side AB"},"21 cm"],[{"vi":"Cạnh AC","en":"Side AC"},"35 cm"],[{"vi":"Cạnh BC","en":"Side BC"},"40 cm"]],"alt":{"vi":"Bảng cạnh miếng bánh tam giác ABC: AB 21 cm, AC 35 cm, BC 40 cm","en":"Triangular slice ABC table: AB 21 cm, AC 35 cm, BC 40 cm"}}),
        q("m8-ab-ratio-tt2", "m8-angle-bisector", 3,
          {"vi":"Tấm bìa tam giác ABC đã cắt sẵn. Hà không có thước đo góc, muốn chấm điểm D trên cạnh BC để đường AD chia đôi góc A. Chỉ dùng thước thẳng có chia vạch, Hà cần đo những gì?","en":"A cardboard triangle ABC is already cut. Ha has no protractor and wants to mark D on side BC so that AD bisects angle A. Using only a ruler, what must Ha measure?"},
          {"vi":"Ba cạnh AB, AC và BC","en":"The three sides AB, AC and BC"},
          [{"vi":"Chỉ cạnh BC, rồi lấy điểm giữa","en":"Only BC, then take its midpoint","loi":{"vi":"Con vẽ tam giác có AB rất ngắn, AC rất dài, nối A với điểm giữa BC rồi đo hai góc.","en":"Draw a triangle with AB very short and AC very long, join A to the middle of BC and measure both angles."}},
            {"vi":"Chỉ hai cạnh AB và AC","en":"Only the two sides AB and AC","loi":{"vi":"Con thử với AB = 4 cm, AC = 6 cm. Đã biết D cách B mấy xăng-ti-mét chưa?","en":"Try AB = 4 cm and AC = 6 cm. Do you know yet how far D is from B?"}},
            {"vi":"Cạnh BC và chiều cao kẻ từ A","en":"BC and the height from A","loi":{"vi":"Con vẽ hai tam giác cùng đáy, cùng chiều cao, đỉnh A lệch nhau. Đường chia đôi góc A có tới cùng một điểm không?","en":"Draw two triangles with the same base and height but A shifted. Do the bisectors meet BC at the same point?"}}],
          {"vi":"AD chia đôi góc A khi DB : DC = AB : AC. Đo AB, AC để biết tỉ số, đo BC để chia đoạn này theo tỉ số đó, từ đó biết chỗ chấm D.","en":"AD bisects angle A when DB : DC = AB : AC. AB and AC give the ratio, and BC is the length to divide in that ratio. That shows where to mark D."}),
        q("m8-ab-reason-tt1", "m8-angle-bisector", 0,
          {"vi":"Mảnh vườn tam giác ABC có AB = 18 m, AC = 27 m, BC = 30 m. Lối đi AD chia đôi góc A (D thuộc BC). Phong tính đoạn DB như sơ đồ. Phong sai ở đâu?","en":"Triangular garden ABC has AB = 18 m, AC = 27 m, and BC = 30 m. Path AD bisects angle A (D on BC). Phong found DB below. Where is Phong wrong?"},
          {"vi":"Đảo ngược tỉ số hai đoạn trên cạnh đối diện","en":"Flipped the ratio of the two opposite-side segments"},
          [{"vi":"Rút gọn nhầm phân số 18/27 thành 2/3","en":"Simplified 18/27 wrongly as 2/3","loi":{"vi":"18/27 đúng bằng 2/3. Con vẽ tam giác theo tỉ lệ, dùng thước đo góc chia đôi góc A rồi đo DB.","en":"18/27 is indeed 2/3. Draw the triangle to scale, halve angle A with a protractor, then measure DB."}},
            {"vi":"Phải chia đôi BC để lấy DB bằng 15 m","en":"Should halve BC to get DB = 15 m","loi":{"vi":"Con vẽ tam giác theo tỉ lệ, dùng thước đo góc chia đôi góc A rồi đo DB.","en":"Draw the triangle to scale, halve angle A with a protractor, then measure DB."}},
            {"vi":"Cần biết thêm số đo góc A mới tính được DB","en":"Must also know angle A to calculate DB","loi":{"vi":"Biết ba cạnh là đã đủ. Con vẽ tam giác theo tỉ lệ, dùng thước đo góc chia đôi góc A rồi đo DB.","en":"The three sides are enough. Draw the triangle to scale, halve angle A with a protractor, then measure DB."}}],
          {"vi":"DB kề AB và DC kề AC nên phải có DB : DC = AB : AC = 2 : 3, tức DB ngắn hơn DC. Đúng ra DB = 30 · 2 : 5 = 12 m.","en":"DB is next to AB and DC next to AC, so DB : DC = 2 : 3 (DB is shorter). The right length is DB = 30 · 2 : 5 = 12 m."},
          {"loai":"day","o":[{"vi":"Tỉ số AB/AC = 2/3","en":"Ratio AB/AC = 2/3"},{"vi":"Viết DB/DC = 3/2","en":"Write DB/DC = 3/2"},{"vi":"Tính DB = 18 m","en":"Get DB = 18 m"}],"alt":{"vi":"Sơ đồ tính DB: Tỉ số AB/AC = 2/3 → Viết DB/DC = 3/2 → Tính DB = 18 m","en":"Flow: Ratio AB/AC = 2/3 → Write DB/DC = 3/2 → Get DB = 18 m"}}),
        q("m8-ab-reason-tt2", "m8-angle-bisector", 2,
          {"vi":"Tấm bìa tam giác ABC có AB = 16 cm, AC = 20 cm, BC = 27 cm. Thợ chấm điểm D nằm giữa B và C theo các cách trong bảng (cm). Cách nào làm đường nối AD chia đôi đúng góc A?","en":"Triangular cardboard ABC has AB = 16 cm, AC = 20 cm, and BC = 27 cm. A maker marks point D between B and C using the table (cm). Which option makes AD bisect angle A?"},
          {"vi":"Cách 1","en":"Option No. 1"},
          [{"vi":"Cách 2","en":"Option No. 2","loi":{"vi":"Cách này cho DB dài hơn DC trong khi AB ngắn hơn AC; hãy kiểm tra chiều tỉ số giữa hai đoạn trên BC.","en":"Here DB is longer than DC even though AB is shorter than AC; check the direction of the ratio."}},
            {"vi":"Cách 3","en":"Option No. 3","loi":{"vi":"Chấm vào trung điểm BC chỉ chia đôi góc A khi AB = AC; hãy tính tỉ số AB : AC rồi đối chiếu từng cách.","en":"Marking BC's midpoint bisects angle A only when AB = AC; compare AB : AC with each option."}},
            {"vi":"Cách 4","en":"Option No. 4","loi":{"vi":"Tỉ số 11 : 16 không bằng tỉ số hai cạnh kề 16 : 20; hãy rút gọn 16 : 20 rồi tìm cặp số có cùng tỉ số.","en":"11 : 16 does not equal 16 : 20; simplify 16 : 20 and find the pair with the same ratio."}}],
          {"vi":"Ta có AB : AC = 16 : 20 = 4 : 5. Ở cách 1, DB + DC = 27 cm và 12 : 15 = 4 : 5, nên AD chia đôi góc A.","en":"AB : AC = 16 : 20 = 4 : 5. In Option No. 1, DB + DC = 27 cm and DB : DC = 12 : 15 = 4 : 5, so AD bisects angle A."},
          {"loai":"bang","cot":[{"vi":"Cách","en":"Option"},{"vi":"DB (cm)","en":"DB (cm)"},{"vi":"DC (cm)","en":"DC (cm)"}],"hang":[[{"vi":"Cách 1","en":"No. 1"},"12","15"],[{"vi":"Cách 2","en":"No. 2"},"15","12"],[{"vi":"Cách 3","en":"No. 3"},{"vi":"13,5","en":"13.5"},{"vi":"13,5","en":"13.5"}],[{"vi":"Cách 4","en":"No. 4"},"11","16"]],"alt":{"vi":"Bảng vị trí điểm D trên BC (cm): Cách 1 DB=12 DC=15; Cách 2 DB=15 DC=12; Cách 3 DB=13,5 DC=13,5; Cách 4 DB=11 DC=16","en":"Table of D on BC (cm): No. 1 DB=12 DC=15; No. 2 DB=15 DC=12; No. 3 DB=13.5 DC=13.5; No. 4 DB=11 DC=16"}}),
        q("m8-sm-cases-tt1", "m8-similar", 2,
          {"vi":"Xưởng may cờ lưu niệm cần chọn miếng vải tam giác đồng dạng với mẫu chuẩn trong bảng (số đo tính bằng cm). Miếng vải nào đạt yêu cầu?","en":"A pennant workshop needs a triangular fabric piece similar to the standard model in the table (measurements in cm). Which piece fits?"},
          {"vi":"Chỉ miếng số 1","en":"Only piece No. 1"},
          [{"vi":"Chỉ miếng số 2","en":"Only piece No. 2","loi":{"vi":"Cộng thêm cùng một số vào mỗi cạnh không giữ nguyên tỉ số; hãy lập tỉ số từng cặp cạnh tương ứng với mẫu chuẩn.","en":"Adding the same number to each side does not keep ratios equal; compare ratios of matching sides to the model."}},
            {"vi":"Chỉ miếng số 3","en":"Only piece No. 3","loi":{"vi":"Tăng mỗi cạnh thêm 5 cm làm lệch tỉ số giữa các cặp cạnh; hãy chia từng cạnh cho cạnh tương ứng của mẫu chuẩn.","en":"Adding 5 cm to every side changes the side ratios; divide each side by the matching side of the model."}},
            {"vi":"Cả số 1 và số 3","en":"Both No. 1 and No. 3","loi":{"vi":"Chỉ một trong hai miếng có ba tỉ số cạnh bằng nhau; hãy tính tỉ số cạnh ngắn nhất và cạnh dài nhất của từng miếng.","en":"Only one of the two pieces has three equal side ratios; check the shortest and longest side ratios for each."}}],
          {"vi":"Miếng số 1 có 18 : 15 = 24 : 20 = 30 : 25 = 6/5 nên đồng dạng mẫu chuẩn (c.c.c). Miếng số 2 và số 3 chỉ cộng thêm số nên lệch tỉ số.","en":"Piece No. 1 has 18 : 15 = 24 : 20 = 30 : 25 = 6/5, so it is similar (SSS). Pieces No. 2 and No. 3 only added constants."},
          {"loai":"bang","cot":[{"vi":"Mẫu","en":"Piece"},{"vi":"Cạnh a","en":"Side a"},{"vi":"Cạnh b","en":"Side b"},{"vi":"Cạnh c","en":"Side c"}],"hang":[[{"vi":"Chuẩn","en":"Model"},"15","20","25"],[{"vi":"Số 1","en":"No. 1"},"18","24","30"],[{"vi":"Số 2","en":"No. 2"},"18","23","28"],[{"vi":"Số 3","en":"No. 3"},"20","25","30"]],"alt":{"vi":"Bảng ba cạnh (cm): Chuẩn 15, 20, 25; Số 1 là 18, 24, 30; Số 2 là 18, 23, 28; Số 3 là 20, 25, 30","en":"Table of sides (cm): Model 15, 20, 25; No. 1 is 18, 24, 30; No. 2 is 18, 23, 28; No. 3 is 20, 25, 30"}}),
        q("m8-sm-cases-tt2", "m8-similar", 0,
          {"vi":"Hai biển báo hình tam giác ABC và MNP có AB = 30 cm, AC = 45 cm, MN = 20 cm, MP = 30 cm. Biết thêm điều nào thì chắc chắn hai biển báo đồng dạng?","en":"Two triangular signs ABC and MNP have AB = 30 cm, AC = 45 cm, MN = 20 cm and MP = 30 cm. Which extra fact guarantees that they are similar?"},
          {"vi":"Góc A bằng góc M","en":"Angle A equals angle M"},
          [{"vi":"Góc C bằng góc P","en":"Angle C equals angle P","loi":{"vi":"Con vẽ góc C, lấy CA = 4,5 cm rồi dùng compa mở 3 cm từ A. Có mấy tam giác vẽ được?","en":"Draw angle C, mark CA = 4.5 cm, then swing a 3 cm arc from A. How many triangles can you get?"}},
            {"vi":"BC dài hơn NP 10 cm","en":"BC is 10 cm longer than NP","loi":{"vi":"Con thử NP = 15 cm rồi NP = 20 cm. Hai lần đó, tỉ số BC : NP có như nhau không?","en":"Try NP = 15 cm, then NP = 20 cm. Is the ratio BC : NP the same both times?"}},
            {"vi":"Không cần biết thêm gì","en":"Nothing more is needed","loi":{"vi":"Con ghim hai que ở một đầu rồi mở rộng, khép hẹp. Dáng tam giác có đổi không?","en":"Pin two sticks at one end, then open and close them. Does the triangle change shape?"}}],
          {"vi":"AB : MN = 30 : 20 = 3/2 và AC : MP = 45 : 30 = 3/2. Góc A, góc M xen giữa các cạnh này; chúng bằng nhau thì hai tam giác đồng dạng (c.g.c).","en":"AB : MN = 30 : 20 = 3/2 and AC : MP = 45 : 30 = 3/2. Angles A and M lie between these proportional sides, so if they are equal the triangles are similar (SAS)."}),
        q("m8-sm-ratio-tt1", "m8-similar", 3,
          {"vi":"Bản vẽ tam giác DEF đồng dạng với khu sân tam giác ABC. Cạnh BC thật dài 36 m ứng với EF = 9 cm trên bản vẽ; cạnh DE đo bằng thước như hình. Cạnh AB thật dài bao nhiêu?","en":"Map triangle DEF is similar to yard triangle ABC. Real side BC is 36 m matching EF = 9 cm on the map; DE is measured below. How long is real side AB?"},
          {"vi":"24 m","en":"24 m"},
          [{"vi":"28 m","en":"28 m","loi":{"vi":"Đầu đoạn DE không đặt ở vạch 0 của thước; hãy đọc lại cả hai đầu mút rồi tính độ dài thật trên bản vẽ.","en":"One end of DE is not at the 0 mark; read both endpoints on the ruler to find its drawn length."}},
            {"vi":"33 m","en":"33 m","loi":{"vi":"Cách này trừ đi hiệu độ dài trên bản vẽ thay vì giữ nguyên tỉ lệ phóng to; hãy tính 1 cm bản vẽ ứng với bao nhiêu mét.","en":"This subtracted the map difference instead of keeping the scale ratio; find how many metres 1 cm represents."}},
            {"vi":"32 m","en":"32 m","loi":{"vi":"Hãy kiểm tra lại độ dài đoạn DE nằm giữa hai vạch trên thước trước khi nhân theo tỉ lệ của bản vẽ.","en":"Recheck the length of DE between the two marks on the ruler before scaling up."}}],
          {"vi":"Trên thước, DE = 7 − 1 = 6 cm. Mỗi 1 cm bản vẽ ứng với 36 : 9 = 4 m thật. Do đó AB = 6 · 4 = 24 m.","en":"On the ruler, DE = 7 − 1 = 6 cm. Each 1 cm represents 36 : 9 = 4 m. Thus AB = 6 · 4 = 24 m."},
          {"loai":"thuoc","dai":10,"tu":1,"den":7,"nhan":{"vi":"Đoạn DE (cm)","en":"Segment DE (cm)"},"alt":{"vi":"Thước cm từ 0 đến 10: đoạn DE nằm từ vạch 1 cm đến vạch 7 cm","en":"Centimetre ruler from 0 to 10: segment DE spans from 1 cm to 7 cm"}}),
        q("m8-sm-ratio-tt2", "m8-similar", 1,
          {"vi":"Khung kệ tam giác nhỏ có ba cạnh 16 cm, 20 cm, 28 cm. Bác thợ đóng khung lớn đồng dạng có cạnh ngắn nhất 24 cm. Khoa tính cạnh dài nhất của khung lớn như sơ đồ. Khoa sai ở đâu?","en":"A small triangular shelf frame has sides 16 cm, 20 cm, and 28 cm. A similar larger frame has shortest side 24 cm. Khoa found its longest side below. Where is Khoa wrong?"},
          {"vi":"Cộng thêm cùng một số thay vì nhân cùng tỉ số","en":"Added the same constant instead of multiplying by one ratio"},
          [{"vi":"Trừ nhầm 24 − 16 thành 8 thay vì 6","en":"Subtracted 24 − 16 wrongly as 8 instead of 6","loi":{"vi":"24 − 16 đúng bằng 8. Con thử làm khung to gấp đôi: cạnh ngắn nhất 32 cm. Cạnh dài nhất phải là bao nhiêu?","en":"24 − 16 is indeed 8. Try a frame twice as big, shortest side 32 cm. How long must its longest side be?"}},
            {"vi":"Cộng nhầm 28 + 8 thành 36 thay vì 38","en":"Added 28 + 8 wrongly as 36 instead of 38","loi":{"vi":"28 + 8 đúng bằng 36. Con thử làm khung to gấp đôi: cạnh ngắn nhất 32 cm. Cạnh dài nhất phải là bao nhiêu?","en":"28 + 8 is indeed 36. Try a frame twice as big, shortest side 32 cm. How long must its longest side be?"}},
            {"vi":"Phải ghép cạnh 24 cm với cạnh 28 cm","en":"Must pair the 24 cm side with 28 cm","loi":{"vi":"Con thử làm khung to gấp đôi: cạnh ngắn nhất 32 cm. Cạnh dài nhất phải là bao nhiêu?","en":"Try a frame twice as big, shortest side 32 cm. How long must its longest side be?"}}],
          {"vi":"Hai tam giác đồng dạng phải nhân mọi cạnh với cùng tỉ số k = 24 : 16 = 1,5. Cạnh dài nhất đúng là 28 · 1,5 = 42 cm, không phải cộng thêm 8 cm.","en":"Similar triangles scale every side by the same ratio k = 24 : 16 = 1.5. The longest side is 28 · 1.5 = 42 cm, not 28 + 8."},
          {"loai":"day","o":[{"vi":"Tăng: 24 − 16 = 8","en":"Gain: 24 − 16 = 8"},{"vi":"Cạnh dài tăng thêm 8","en":"Long side adds 8"},{"vi":"Tính: 28 + 8 = 36","en":"New: 28 + 8 = 36"}],"alt":{"vi":"Sơ đồ tính cạnh: Tăng 24 − 16 = 8 → Cạnh dài tăng thêm 8 → Tính 28 + 8 = 36","en":"Flow: Gain 24 − 16 = 8 → Long side adds 8 → New 28 + 8 = 36"}}),
        q("m8-sr-right-tt1", "m8-similar-right", 1,
          {"vi":"Giả sử dốc cho xe lăn phải thoải: cứ lên cao 1 m thì đi ngang 12 m. Thềm trạm y tế cao 0,45 m. Làm dốc đúng độ thoải đó thì chân dốc cách thềm bao nhiêu mét?","en":"Suppose a wheelchair ramp must be gentle: 12 m across for each 1 m up. A clinic’s step is 0.45 m high. With exactly that slope, how far from the step does the ramp start?"},
          {"vi":"5,4 m","en":"5.4 m"},
          [{"vi":"3,75 m","en":"3.75 m","loi":{"vi":"Con thử với thềm cao 0,5 m, bằng nửa của 1 m. Chân dốc phải cách bao xa?","en":"Try a step 0.5 m high, half of 1 m. How far away must the ramp start?"}},
            {"vi":"11,45 m","en":"11.45 m","loi":{"vi":"Con thử với thềm cao 0,5 m, bằng nửa của 1 m. Chân dốc phải cách bao xa?","en":"Try a step 0.5 m high, half of 1 m. How far away must the ramp start?"}},
            {"vi":"12 m","en":"12 m","loi":{"vi":"Khoảng 12 m dành cho độ cao nào? Con so độ cao đó với thềm này.","en":"Which height does 12 m go with? Compare it with this step."}}],
          {"vi":"Hai mặt cắt dốc là hai tam giác vuông đồng dạng: 0,45 : 1 = x : 12, nên x = 12 · 0,45 = 5,4 m.","en":"The two ramp profiles are similar right triangles: 0.45 : 1 = x : 12, so x = 12 · 0.45 = 5.4 m."}),
        q("m8-sr-right-tt2", "m8-similar-right", 3,
          {"vi":"Hai cầu trượt thẳng tạo với mặt đất và cột đứng hai tam giác vuông có số đo như bảng. Khoảng đáy ngang của cầu B dài bao nhiêu mét?","en":"Two straight slides form right triangles with the flat ground and vertical posts as listed. How long is the horizontal base of Slide B?"},
          {"vi":"6 m","en":"6 m"},
          [{"vi":"6,5 m","en":"6.5 m","loi":{"vi":"Cách này cộng thêm độ chênh của máng trượt vào đáy ngang; hãy kiểm tra tỉ số giữa các cặp cạnh tương ứng của hai cầu.","en":"This added the ramp difference to the base; check the ratio between matching sides of the two slides."}},
            {"vi":"5,5 m","en":"5.5 m","loi":{"vi":"Cộng thêm phần cao hơn vào đáy ngang làm lệch tỉ số; hãy so sánh tỉ số độ cao và tỉ số máng trượt của hai cầu.","en":"Adding the height difference to the base breaks proportionality; compare the height ratio and ramp ratio."}},
            {"vi":"10 m","en":"10 m","loi":{"vi":"Đáy ngang của cầu B không thể dài hơn chính máng trượt 7,5 m; hãy kiểm tra lại cặp cạnh ghép tỉ số.","en":"Slide B's base cannot be longer than its 7.5 m ramp; recheck which sides you paired."}}],
          {"vi":"Hai tam giác vuông có 7,5 : 5 = 4,5 : 3 = 1,5 nên đồng dạng (huyền–cạnh góc vuông). Đáy ngang cầu B dài 4 · 1,5 = 6 m.","en":"Both right triangles satisfy 7.5 : 5 = 4.5 : 3 = 1.5, so they are similar (HL). Slide B's base is 4 · 1.5 = 6 m."},
          {"loai":"bang","cot":[{"vi":"Đoạn (m)","en":"Part (m)"},{"vi":"Cầu A","en":"Slide A"},{"vi":"Cầu B","en":"Slide B"}],"hang":[[{"vi":"Máng","en":"Ramp"},"5",{"vi":"7,5","en":"7.5"}],[{"vi":"Độ cao","en":"Height"},"3",{"vi":"4,5","en":"4.5"}],[{"vi":"Đáy ngang","en":"Base"},"4","?"]],"alt":{"vi":"Bảng số đo hai cầu trượt (m): Cầu A máng 5, cao 3, đáy 4; Cầu B máng 7,5, cao 4,5, đáy chưa biết","en":"Slide table (m): Slide A ramp 5, height 3, base 4; Slide B ramp 7.5, height 4.5, base unknown"}}),
        q("m8-sr-figures-tt1", "m8-similar-right", 0,
          {"vi":"Trên lưới ô vuông (mỗi cạnh ô ứng với 1 cm), phần tô đậm là mẫu chữ L nhỏ. Nếu phóng to đồng dạng mẫu này theo tỉ số 2,5 để in nhãn, chiều cao và chiều rộng mới là bao nhiêu?","en":"On the grid (each square is 1 cm), the shaded shape is a small L logo. If enlarged similarly by a scale factor of 2.5, what are its new height and width?"},
          {"vi":"Cao 7,5 cm, rộng 5 cm","en":"7.5 cm tall, 5 cm wide"},
          [{"vi":"Cao 5,5 cm, rộng 4,5 cm","en":"5.5 cm tall, 4.5 cm wide","loi":{"vi":"Phóng to đồng dạng không cộng thêm tỉ số vào mỗi kích thước; hãy đếm số ô cao, rộng rồi phóng gấp đúng số lần.","en":"Similar enlargement does not add the factor to dimensions; count the grid units and scale them proportionally."}},
            {"vi":"Cao 7,5 cm, rộng 4,5 cm","en":"7.5 cm tall, 4.5 cm wide","loi":{"vi":"Chiều cao và chiều rộng đều phải phóng cùng một tỉ số để chữ không bị méo; hãy kiểm tra lại chiều rộng mới.","en":"Both height and width must scale by the same factor to avoid distortion; recheck the new width."}},
            {"vi":"Cao 6 cm, rộng 4 cm","en":"6 cm tall, 4 cm wide","loi":{"vi":"Kích thước này mới phóng gấp 2 lần; hãy đọc lại đúng tỉ số phóng to trong đề.","en":"These dimensions only doubled the logo; recheck the scale factor given in the prompt."}}],
          {"vi":"Mẫu gốc cao 3 cm, rộng 2 cm. Phóng to theo tỉ số 2,5 cho chiều cao 3 · 2,5 = 7,5 cm và chiều rộng 2 · 2,5 = 5 cm.","en":"The original is 3 cm tall and 2 cm wide. Scaling by 2.5 gives height 3 · 2.5 = 7.5 cm and width 2 · 2.5 = 5 cm."},
          {"loai":"luoi","dong":["#...","#...","##..","...."],"alt":{"vi":"Lưới 4×4 ô vuông, phần tô đậm là chữ L cao 3 ô, rộng 2 ô ở góc dưới trái","en":"4×4 grid with a shaded L-shape 3 squares tall and 2 squares wide"}}),
        q("m8-sr-figures-tt2", "m8-similar-right", 2,
          {"vi":"Một màn hình điện thoại hình chữ nhật cỡ 6 cm × 12 cm và một tấm bảng cỡ 12 cm × 18 cm. Bình kết luận hai hình chữ nhật đồng dạng như sơ đồ. Bình sai ở đâu?","en":"A phone screen is 6 cm × 12 cm and a board is 12 cm × 18 cm. Binh concluded the two rectangles are similar below. Where is Binh wrong?"},
          {"vi":"Chưa kiểm tra tỉ số giữa chiều rộng và chiều dài","en":"Did not check the width-to-length ratios"},
          [{"vi":"Bốn góc của hình chữ nhật không bằng 90°","en":"Rectangle angles are not equal to 90°","loi":{"vi":"Hình chữ nhật nào cũng có bốn góc 90°. Con phóng màn hình to gấp đôi rồi so với tấm bảng. Hai hình có trùng khít không?","en":"Every rectangle has four 90° angles. Make the screen twice as big and compare it with the board. Do they match?"}},
            {"vi":"Chưa so sánh chu vi của hai hình chữ nhật","en":"Did not compare the perimeters of the rectangles","loi":{"vi":"Hai hình đồng dạng có thể khác chu vi. Con phóng màn hình to gấp đôi rồi so với tấm bảng. Hai hình có trùng khít không?","en":"Similar shapes can have different perimeters. Make the screen twice as big and compare it with the board. Do they match?"}},
            {"vi":"Hai hình phải có cùng diện tích mới đồng dạng","en":"Both shapes must have equal areas to be similar","loi":{"vi":"Hai hình đồng dạng có thể khác diện tích. Con phóng màn hình to gấp đôi rồi so với tấm bảng. Hai hình có trùng khít không?","en":"Similar shapes can have different areas. Make the screen twice as big and compare it with the board. Do they match?"}}],
          {"vi":"Hai hình chữ nhật chỉ đồng dạng khi tỉ số rộng trên dài bằng nhau. Ở đây 6 : 12 = 1/2 còn 12 : 18 = 2/3, khác nhau nên không đồng dạng.","en":"Two rectangles are similar only when width-to-length ratios match. Here 6 : 12 = 1/2 while 12 : 18 = 2/3, so they are not similar."},
          {"loai":"day","o":[{"vi":"Cả hai đều là hình chữ nhật","en":"Both are rectangles"},{"vi":"Bốn góc đều bằng 90°","en":"All four angles are 90°"},{"vi":"Suy ra hai hình đồng dạng","en":"So both are similar"}],"alt":{"vi":"Sơ đồ lập luận: Cả hai đều là hình chữ nhật → Bốn góc đều bằng 90° → Suy ra hai hình đồng dạng","en":"Reasoning flow: Both are rectangles → All four angles are 90° → So both are similar"}})
      ]
    },
    {
      id: "toan8-ud-tu-giac", title: {"vi":"Toán 8 · Tứ giác và trung tuyến trong đời thực","en":"Maths 8 · Quadrilaterals and medians in real life"}, goal: GOAL,
      levels: [
        lv("m8-qu-angles", "Dùng tổng các góc của tứ giác", "Using the angle sum of a quadrilateral"),
        lv("m8-qu-isotrap", "Dùng tính chất hình thang cân", "Using properties of an isosceles trapezoid"),
        lv("m8-pa-props", "Dùng tính chất hình bình hành", "Using properties of a parallelogram"),
        lv("m8-pa-signs", "Nhận biết hình bình hành", "Recognising a parallelogram"),
        lv("m8-rr-rect", "Nhận biết và dùng hình chữ nhật", "Recognising and using rectangles"),
        lv("m8-rr-rhsq", "Nhận biết và dùng hình thoi, hình vuông", "Recognising and using rhombuses and squares"),
        lv("m8-hm-forward", "Dùng trung tuyến ứng với cạnh huyền để tính", "Using the median to the hypotenuse to calculate"),
        lv("m8-hm-converse", "Nhận ra góc vuông từ trung tuyến và dữ kiện còn thiếu", "Spotting a right angle from the median, and missing facts")
      ],
      questions: [
        q("m8-qu-angles-tt1", "m8-quadrilaterals", 2,
          {"vi":"Robot hút bụi đi sát tường quanh một căn phòng hình tứ giác lồi ABCD, ba góc phòng như bảng. Tới góc D, robot phải xoay bao nhiêu độ để đi thẳng dọc bức tường tiếp theo?","en":"A robot vacuum follows the walls of a room shaped like a convex quadrilateral ABCD, with three angles shown. At corner D, how many degrees must it turn to go along the next wall?"},
          {"vi":"95°","en":"95°"},
          [{"vi":"85°","en":"85°","loi":{"vi":"Con đi thử tới một góc phòng rồi rẽ. Góc con xoay người có phải là góc giữa hai bức tường không?","en":"Walk to a corner and turn. Is the angle you turn the same as the angle between the walls?"}},
            {"vi":"90°","en":"90°","loi":{"vi":"Con xem ba góc trong bảng. Căn phòng này có phải hình chữ nhật không?","en":"Look at the three angles in the table. Is this room a rectangle?"}},
            {"vi":"105°","en":"105°","loi":{"vi":"Con cộng lại ba góc trong bảng rồi tìm góc D một lần nữa.","en":"Add the three angles in the table again, then find angle D once more."}}],
          {"vi":"Góc D = 360° − (85° + 112° + 78°) = 85°. Robot đang đi thẳng, muốn quẹo theo tường kế tiếp phải xoay 180° − 85° = 95°.","en":"Angle D = 360° − (85° + 112° + 78°) = 85°. The robot is going straight, so to follow the next wall it must turn 180° − 85° = 95°."},
          {"loai":"bang","cot":[{"vi":"Góc","en":"Angle"},{"vi":"Số đo","en":"Measure"}],"hang":[[{"vi":"Góc A","en":"Angle A"},"85°"],[{"vi":"Góc B","en":"Angle B"},"112°"],[{"vi":"Góc C","en":"Angle C"},"78°"]],"alt":{"vi":"Bảng số đo ba góc của tấm kính tứ giác ABCD: Góc A 85°, Góc B 112°, Góc C 78°","en":"Table of three angles of quadrilateral ABCD: Angle A 85°, Angle B 112°, Angle C 78°"}}),
        q("m8-qu-angles-tt2", "m8-quadrilaterals", 0,
          {"vi":"Một cánh diều phẳng hình tứ giác lồi có hai góc hai bên đều bằng 100° và góc đầu bằng 85°. Mai tính góc đuôi của cánh diều như sơ đồ. Mai sai ở đâu?","en":"A flat convex quadrilateral kite has two side angles of 100° each and a nose angle of 85°. Mai computed the tail angle below. Where is Mai wrong?"},
          {"vi":"Mới cộng một góc bên nên thiếu góc bên còn lại","en":"Counted only one side angle and missed the other"},
          [{"vi":"Trừ nhầm 360° − 185° thành 175° thay vì 165°","en":"Subtracted 360° − 185° wrongly as 175° instead of 165°","loi":{"vi":"360 − 185 đúng bằng 175. Con cộng đủ bốn góc của cánh diều, dùng góc đuôi của Mai, xem được bao nhiêu độ.","en":"360 − 185 is indeed 175. Add all four angles of the kite, using Mai’s tail angle. What total do you get?"}},
            {"vi":"Phải lấy 180° trừ đi tổng các góc đã biết","en":"Should subtract the known angles from 180°","loi":{"vi":"Con cộng đủ bốn góc của cánh diều, dùng góc đuôi của Mai, xem được bao nhiêu độ.","en":"Add all four angles of the kite, using Mai’s tail angle. What total do you get?"}},
            {"vi":"Cộng nhầm 100° + 85° thành 185° thay vì 195°","en":"Added 100° + 85° wrongly as 185° instead of 195°","loi":{"vi":"100 + 85 đúng bằng 185. Con cộng đủ bốn góc của cánh diều, dùng góc đuôi của Mai, xem được bao nhiêu độ.","en":"100 + 85 is indeed 185. Add all four angles of the kite, using Mai’s tail angle. What total do you get?"}}],
          {"vi":"Cánh diều có hai góc bên đều bằng 100° nên tổng ba góc đã biết là 100° + 100° + 85° = 285°. Góc đuôi đúng là 360° − 285° = 75°.","en":"The kite has two 100° side angles, so three angles sum to 285°. The tail angle is 360° − 285° = 75°."},
          {"loai":"day","o":[{"vi":"Góc bên 100°, góc đầu 85°","en":"Side 100°, nose 85°"},{"vi":"Cộng 100° + 85° = 185°","en":"Add 100° + 85° = 185°"},{"vi":"Đuôi: 360° − 185° = 175°","en":"Tail: 360° − 185° = 175°"}],"alt":{"vi":"Sơ đồ tính góc đuôi: Góc bên 100°, góc đầu 85° → Cộng 100° + 85° = 185° → Đuôi 360° − 185° = 175°","en":"Flow: Side 100°, nose 85° → Add 100° + 85° = 185° → Tail 360° − 185° = 175°"}}),
        q("m8-qu-isotrap-tt1", "m8-quadrilaterals", 3,
          {"vi":"Mặt bàn học nhóm là hình thang cân: hai đáy dài 60 cm và 120 cm, cạnh bên 60 cm. Ghép hai bàn như vậy, đáy lớn áp sát nhau. Viền ngoài của bàn ghép dài bao nhiêu?","en":"A group table top is an isosceles trapezoid: bases 60 cm and 120 cm, legs 60 cm. Two such tables are joined along their long bases. How long is the outer edge of the joined table?"},
          {"vi":"360 cm","en":"360 cm"},
          [{"vi":"600 cm","en":"600 cm","loi":{"vi":"Con vẽ bàn ghép rồi tô bút màu theo viền ngoài. Cạnh nào không được tô?","en":"Draw the joined table and colour its outer edge. Which sides are not coloured?"}},
            {"vi":"480 cm","en":"480 cm","loi":{"vi":"Con vẽ bàn ghép rồi tô bút màu theo viền ngoài. Con tô được mấy cạnh?","en":"Draw the joined table and colour its outer edge. How many sides do you colour?"}},
            {"vi":"240 cm","en":"240 cm","loi":{"vi":"Con đếm lại số cạnh nằm ở viền ngoài. Mỗi bàn có mấy cạnh bên?","en":"Count the sides on the outer edge again. How many legs does each table have?"}}],
          {"vi":"Hình thang cân có hai cạnh bên bằng nhau. Mỗi bàn còn đáy nhỏ và hai cạnh bên ở viền: 3 · 60 = 180 cm. Hai bàn là 360 cm, tạo thành hình sáu cạnh.","en":"An isosceles trapezoid has two equal legs. Each table leaves its short base and two legs on the edge: 3 · 60 = 180 cm. Two tables make 360 cm, a six-sided shape."}),
        q("m8-qu-isotrap-tt2", "m8-quadrilaterals", 1,
          {"vi":"Mặt trước một khung giá gỗ có dạng hình thang cân ABCD (đáy trên AB song song đáy dưới CD trên sàn) với các kích thước như bảng. Đáy trên AB cách sàn bao nhiêu xăng-ti-mét?","en":"The front of a wooden stand is an isosceles trapezoid ABCD (top AB parallel to floor base CD) with dimensions below. How many centimetres above the floor is AB?"},
          {"vi":"40 cm","en":"40 cm"},
          [{"vi":"50 cm","en":"50 cm","loi":{"vi":"Cạnh bên AD đặt nghiêng nên dài hơn chiều cao thẳng đứng từ AB xuống sàn; hãy xét tam giác vuông ở góc đáy.","en":"Leg AD is slanted and longer than the vertical height to the floor; examine the right triangle at the base."}},
            {"vi":"30 cm","en":"30 cm","loi":{"vi":"30 cm là phần đáy dưới nhô ra ở mỗi bên, chưa phải chiều cao thẳng đứng; hãy dùng đoạn này cùng cạnh bên 50 cm.","en":"30 cm is the horizontal overhang on each side, not the vertical height; pair it with the 50 cm leg."}},
            {"vi":"20 cm","en":"20 cm","loi":{"vi":"Trong tam giác vuông không trừ thẳng hai cạnh để tìm cạnh còn lại; hãy kiểm tra lại quan hệ bình phương các cạnh.","en":"In a right triangle, do not subtract side lengths directly; recheck the squared relationship of the sides."}}],
          {"vi":"Hình thang cân có phần đáy dưới nhô ra mỗi bên là (100 − 40) : 2 = 30 cm. Chiều cao h thoả h² = 50² − 30² = 1 600, nên h = 40 cm.","en":"Each bottom overhang is (100 − 40) : 2 = 30 cm. The vertical height h satisfies h² = 50² − 30² = 1 600, so h = 40 cm."},
          {"loai":"bang","cot":[{"vi":"Cạnh","en":"Edge"},{"vi":"Độ dài","en":"Length"}],"hang":[[{"vi":"Đáy trên AB","en":"Top base AB"},"40 cm"],[{"vi":"Đáy dưới CD","en":"Bottom CD"},"100 cm"],[{"vi":"Cạnh bên AD","en":"Leg AD"},"50 cm"]],"alt":{"vi":"Bảng kích thước hình thang cân ABCD: Đáy trên AB 40 cm, Đáy dưới CD 100 cm, Cạnh bên AD 50 cm","en":"Isosceles trapezoid ABCD table: Top base AB 40 cm, Bottom CD 100 cm, Leg AD 50 cm"}}),
        q("m8-pa-props-tt1", "m8-parallelogram", 1,
          {"vi":"Bãi xe có 5 ô đỗ chéo hình bình hành bằng nhau, nằm sát nhau dọc lề. Mỗi ô có cạnh dọc lề 3 m, vạch chéo 5 m. Sơn hết các vạch, trừ cạnh sát lề. Tổng độ dài vạch là bao nhiêu?","en":"A car park has 5 equal slanted bays, parallelograms side by side along the kerb. Each has a 3 m side along the kerb and 5 m slanted lines. All lines but the kerb side are painted. What is the total length?"},
          {"vi":"45 m","en":"45 m"},
          [{"vi":"40 m","en":"40 m","loi":{"vi":"Con vẽ 5 ô sát nhau rồi đếm lại các vạch chéo, kể cả hai đầu dãy.","en":"Draw 5 bays side by side and recount the slanted lines, including both ends."}},
            {"vi":"60 m","en":"60 m","loi":{"vi":"Con đọc lại đề xem cạnh nào không sơn.","en":"Read again which side is not painted."}},
            {"vi":"65 m","en":"65 m","loi":{"vi":"Con vẽ 5 ô sát nhau. Hai ô cạnh nhau có mấy vạch chéo ở giữa?","en":"Draw 5 bays side by side. How many slanted lines are between two neighbours?"}}],
          {"vi":"5 ô sát nhau có 6 vạch chéo: 6 · 5 = 30 m. Cạnh phía ngoài của mỗi ô bằng cạnh dọc lề, 3 m: 5 · 3 = 15 m. Tổng là 45 m.","en":"5 bays side by side have 6 slanted lines: 6 · 5 = 30 m. The outer side of each bay equals its kerb side, 3 m: 5 · 3 = 15 m. The total is 45 m."}),
        q("m8-pa-props-tt2", "m8-parallelogram", 3,
          {"vi":"Khung bàn gấp có hai thanh chéo AC, BD cắt nhau tại O tạo hình bình hành ABCD. Tổng AC + BD bằng 140 cm, OA dài hơn OB đúng 10 cm. Thanh chéo dài hơn dài bao nhiêu?","en":"A folding table frame has crossed bars AC and BD bolted at O forming parallelogram ABCD. The sum AC + BD is 140 cm, and OA is 10 cm longer than OB. How long is the longer bar?"},
          {"vi":"80 cm","en":"80 cm"},
          [{"vi":"75 cm","en":"75 cm","loi":{"vi":"10 cm là hiệu của hai nửa thanh chéo OA và OB, không phải hiệu của cả hai thanh AC và BD; hãy tính hiệu cả hai thanh trước.","en":"10 cm is the difference between half-bars OA and OB, not full bars AC and BD; compare the full bars."}},
            {"vi":"40 cm","en":"40 cm","loi":{"vi":"40 cm mới là độ dài nửa thanh chéo OA; đề hỏi chiều dài cả thanh chéo dài hơn.","en":"40 cm is only half-bar OA; the question asks for the full length of the longer bar."}},
            {"vi":"60 cm","en":"60 cm","loi":{"vi":"60 cm là độ dài thanh chéo ngắn hơn; hãy đọc lại câu hỏi xem cần tìm thanh dài hơn hay ngắn hơn.","en":"60 cm is the shorter bar; re-read whether the question asks for the longer or shorter bar."}}],
          {"vi":"O là trung điểm AC, BD nên OA + OB = 70 cm. Vì OA − OB = 10 cm nên OA = 40 cm, suy ra AC = 2 · 40 = 80 cm.","en":"O is the midpoint of AC and BD, so OA + OB = 70 cm. Since OA − OB = 10 cm, OA = 40 cm and the longer bar AC = 80 cm."}),
        q("m8-pa-signs-tt1", "m8-parallelogram", 0,
          {"vi":"Bốn mẫu khung tứ giác lồi ABCD có độ dài các cạnh (cm) ghi trong bảng. Mẫu nào chắc chắn là hình bình hành mà không cần đo góc?","en":"Four convex quadrilateral frames ABCD have side lengths (cm) listed in the table. Which frame is guaranteed to be a parallelogram without measuring angles?"},
          {"vi":"Mẫu 1","en":"Frame No. 1"},
          [{"vi":"Mẫu 2","en":"Frame No. 2","loi":{"vi":"Ở mẫu này hai cặp cạnh bằng nhau lại nằm kề nhau (AB = BC, CD = DA) như hình cánh diều; cần kiểm tra các cặp cạnh đối.","en":"Here the equal sides are adjacent (AB = BC, CD = DA) like a kite; check opposite pairs instead."}},
            {"vi":"Mẫu 3","en":"Frame No. 3","loi":{"vi":"Mẫu này mới có một cặp cạnh đối bằng nhau, còn AB khác CD nên không thể là hình bình hành.","en":"Only one opposite pair is equal while AB differs from CD, so it cannot be a parallelogram."}},
            {"vi":"Mẫu 4","en":"Frame No. 4","loi":{"vi":"Cặp cạnh đối BC và DA có độ dài khác nhau nên không thoả điều kiện của hình bình hành.","en":"Opposite sides BC and DA have different lengths, so it fails the parallelogram condition."}}],
          {"vi":"Mẫu 1 có cả hai cặp cạnh đối bằng nhau (AB = CD = 12 cm và BC = DA = 8 cm), nên chắc chắn là hình bình hành.","en":"Frame No. 1 has both pairs of opposite sides equal (AB = CD = 12 cm and BC = DA = 8 cm), guaranteeing a parallelogram."},
          {"loai":"bang","cot":[{"vi":"Mẫu","en":"Frame"},{"vi":"AB; CD","en":"AB; CD"},{"vi":"BC; DA","en":"BC; DA"}],"hang":[[{"vi":"Mẫu 1","en":"No. 1"},"12; 12","8; 8"],[{"vi":"Mẫu 2","en":"No. 2"},"12; 8","12; 8"],[{"vi":"Mẫu 3","en":"No. 3"},"12; 15","8; 8"],[{"vi":"Mẫu 4","en":"No. 4"},"12; 12","8; 10"]],"alt":{"vi":"Bảng cạnh (cm) của 4 mẫu tứ giác ABCD: Mẫu 1 AB=12 CD=12 BC=8 DA=8; Mẫu 2 AB=12 CD=8 BC=12 DA=8; Mẫu 3 AB=12 CD=15 BC=8 DA=8; Mẫu 4 AB=12 CD=12 BC=8 DA=10","en":"Side table (cm) of 4 frames ABCD: No. 1 AB=12 CD=12 BC=8 DA=8; No. 2 AB=12 CD=8 BC=12 DA=8; No. 3 AB=12 CD=15 BC=8 DA=8; No. 4 AB=12 CD=12 BC=8 DA=10"}}),
        q("m8-pa-signs-tt2", "m8-parallelogram", 2,
          {"vi":"Giá phơi đồ có hai thanh dài 80 cm và 120 cm, bắt ốc với nhau tại trung điểm của mỗi thanh nên mở rộng, khép hẹp được. Dù mở thế nào, bốn đầu thanh luôn là bốn đỉnh của hình gì?","en":"A drying rack has two bars, 80 cm and 120 cm, bolted together at the midpoint of each, so it can open and close. However it opens, the four bar ends are always the corners of which shape?"},
          {"vi":"Hình bình hành","en":"A parallelogram"},
          [{"vi":"Hình chữ nhật","en":"A rectangle","loi":{"vi":"Con đặt hai cây bút dài ngắn khác nhau bắt chéo ở giữa rồi nối bốn đầu. Các góc có vuông không?","en":"Cross two pens of different lengths at their middles and join the ends. Are the corners right angles?"}},
            {"vi":"Hình thoi","en":"A rhombus","loi":{"vi":"Con khép hai thanh lại thật hẹp. Bốn cạnh nối các đầu thanh có còn bằng nhau không?","en":"Close the bars until they are nearly together. Are the four sides still equal?"}},
            {"vi":"Hình thang cân","en":"An isosceles trapezoid","loi":{"vi":"Con đặt hai cây bút dài ngắn khác nhau bắt chéo ở giữa, nối bốn đầu rồi đo các góc.","en":"Cross two pens of different lengths at their middles, join the ends and measure the angles."}}],
          {"vi":"Hai thanh là hai đường chéo cắt nhau tại trung điểm mỗi đường nên bốn đầu tạo hình bình hành. Hai thanh dài khác nhau nên không thể là hình chữ nhật.","en":"The bars are diagonals that cross at their midpoints, so the ends form a parallelogram. The bars differ in length, so it can never be a rectangle."}),
        q("m8-rr-rect-tt1", "m8-rect-rhombus-square", 2,
          {"vi":"Sân hình chữ nhật dài 24 m, rộng 10 m. Vòi phun đặt ở giao điểm hai đường chéo, tưới đều mọi hướng. Vòi phải phun xa ít nhất bao nhiêu mét để nước tới cả bốn góc sân?","en":"A rectangular yard is 24 m by 10 m. A sprinkler stands where the diagonals cross and sprays equally in all directions. How far must it spray, at least, to reach all four corners?"},
          {"vi":"13 m","en":"13 m"},
          [{"vi":"12 m","en":"12 m","loi":{"vi":"Con vẽ sân theo tỉ lệ, dùng compa quay vòng 12 m từ tâm. Vòng này có tới góc sân không?","en":"Draw the yard to scale and swing a 12 m circle from the centre. Does it reach a corner?"}},
            {"vi":"26 m","en":"26 m","loi":{"vi":"Con đo từ chỗ đặt vòi, không đo từ góc này sang góc kia.","en":"Measure from the sprinkler, not from one corner to the other."}},
            {"vi":"17 m","en":"17 m","loi":{"vi":"Con vẽ sân theo tỉ lệ rồi đo thẳng từ tâm ra một góc sân.","en":"Draw the yard to scale and measure straight from the centre to a corner."}}],
          {"vi":"Hai đường chéo hình chữ nhật bằng nhau và cắt nhau tại trung điểm nên tâm cách đều bốn góc. Đường chéo dài √(24² + 10²) = 26 m, một nửa là 13 m.","en":"A rectangle’s diagonals are equal and cross at their midpoints, so the centre is equally far from all corners. A diagonal is √(24² + 10²) = 26 m; half is 13 m."}),
        q("m8-rr-rect-tt2", "m8-rect-rhombus-square", 0,
          {"vi":"Một khung ảnh gỗ hình chữ nhật ABCD có các số đo ghi trong bảng. Bỏ qua phần ghép góc, cần bao nhiêu xăng-ti-mét nẹp để viền kín chu vi mặt trước khung ảnh?","en":"A rectangular wooden photo frame ABCD has the measurements listed below. Ignoring corners, how many centimetres of trim cover the front perimeter?"},
          {"vi":"70 cm","en":"70 cm"},
          [{"vi":"80 cm","en":"80 cm","loi":{"vi":"25 cm là đường chéo AC, không phải chiều dài BC của khung ảnh; hãy tìm cạnh BC trước khi tính chu vi.","en":"25 cm is diagonal AC, not length BC; find side BC before computing the perimeter."}},
            {"vi":"35 cm","en":"35 cm","loi":{"vi":"35 cm mới là tổng một chiều dài và một chiều rộng; chu vi mặt trước gồm đủ cả bốn cạnh khung.","en":"35 cm is only half the perimeter; the front border wraps around all four sides."}},
            {"vi":"50 cm","en":"50 cm","loi":{"vi":"Trong tam giác vuông ABC, không trừ thẳng đường chéo cho chiều rộng để tìm chiều dài; hãy kiểm tra lại độ dài BC.","en":"In right triangle ABC, do not subtract width from diagonal directly to get length; recheck BC."}}],
          {"vi":"Tam giác ABC vuông tại B nên BC² = 25² − 15² = 400, suy ra BC = 20 cm. Chu vi là 2 · (15 + 20) = 70 cm. Độ dày 2 cm là thông tin thừa.","en":"In right triangle ABC, BC² = 25² − 15² = 400, so BC = 20 cm. Perimeter is 2 · (15 + 20) = 70 cm. Thickness 2 cm is extra."},
          {"loai":"bang","cot":[{"vi":"Số đo","en":"Measure"},{"vi":"Giá trị","en":"Value"}],"hang":[[{"vi":"Chiều rộng AB","en":"Width AB"},"15 cm"],[{"vi":"Đường chéo AC","en":"Diagonal AC"},"25 cm"],[{"vi":"Độ dày khung","en":"Thickness"},"2 cm"]],"alt":{"vi":"Bảng số đo khung ảnh chữ nhật ABCD: Chiều rộng AB 15 cm, Đường chéo AC 25 cm, Độ dày khung 2 cm","en":"Photo frame ABCD table: Width AB 15 cm, Diagonal AC 25 cm, Thickness 2 cm"}}),
        q("m8-rr-rhsq-tt1", "m8-rect-rhombus-square", 3,
          {"vi":"Kiểm tra một viên gạch tứ giác ABCD, Dũng đo thấy hai đường chéo AC và BD vuông góc nhau rồi kết luận như sơ đồ. Dũng sai ở đâu?","en":"Inspecting a quadrilateral tile ABCD, Dung finds diagonals AC and BD perpendicular and concludes below. Where is Dung wrong?"},
          {"vi":"Chưa kiểm tra hai đường chéo có cắt nhau tại trung điểm không","en":"Did not check whether the diagonals bisect each other"},
          [{"vi":"Cần thêm hai đường chéo bằng nhau mới là hình thoi","en":"Must also have equal diagonals to be a rhombus","loi":{"vi":"Hình thoi thường có hai đường chéo dài khác nhau. Con vẽ một cánh diều có hai đường chéo vuông góc rồi đo bốn cạnh.","en":"A rhombus usually has unequal diagonals. Draw a kite whose diagonals are perpendicular and measure its four sides."}},
            {"vi":"Cần thêm bốn góc bằng 90° mới là hình thoi","en":"Must also have four 90° angles to be a rhombus","loi":{"vi":"Hình thoi không cần góc vuông. Con vẽ một cánh diều có hai đường chéo vuông góc rồi đo bốn cạnh.","en":"A rhombus needs no right angles. Draw a kite whose diagonals are perpendicular and measure its four sides."}},
            {"vi":"Hai đường chéo hình thoi không vuông góc với nhau","en":"Rhombus diagonals are not perpendicular to each other","loi":{"vi":"Hai đường chéo hình thoi luôn vuông góc. Con vẽ một cánh diều có hai đường chéo vuông góc rồi đo bốn cạnh.","en":"A rhombus always has perpendicular diagonals. Draw a kite whose diagonals are perpendicular and measure its four sides."}}],
          {"vi":"Chỉ có hai đường chéo vuông góc thì tứ giác có thể là hình cánh diều. Cần kiểm tra thêm chúng cắt nhau tại trung điểm mỗi đường (hình bình hành) mới chắc là hình thoi.","en":"Perpendicular diagonals alone can form a kite. Checking that they also bisect each other (making a parallelogram) is required for a rhombus."},
          {"loai":"day","o":[{"vi":"Đo thấy AC vuông góc BD","en":"AC is perpendicular to BD"},{"vi":"Hai đường chéo vuông góc nhau","en":"Diagonals meet at 90°"},{"vi":"Suy ra ABCD là hình thoi","en":"So ABCD is a rhombus"}],"alt":{"vi":"Sơ đồ kết luận: Đo thấy AC vuông góc BD → Hai đường chéo vuông góc nhau → Suy ra ABCD là hình thoi","en":"Flow: AC is perpendicular to BD → Diagonals meet at 90° → So ABCD is a rhombus"}}),
        q("m8-rr-rhsq-tt2", "m8-rect-rhombus-square", 1,
          {"vi":"Một khung trang trí hình thoi ABCD có chu vi 68 cm và đường chéo ngắn AC = 16 cm. Người thợ cần cắt một thanh chống đặt dọc theo đường chéo BD. Thanh BD dài bao nhiêu?","en":"A rhombus decorative frame ABCD has perimeter 68 cm and short diagonal AC = 16 cm. A wooden brace runs along diagonal BD. How long must brace BD be?"},
          {"vi":"30 cm","en":"30 cm"},
          [{"vi":"15 cm","en":"15 cm","loi":{"vi":"15 cm mới là khoảng cách từ giao điểm O đến đỉnh B; đề hỏi độ dài cả đường chéo BD.","en":"15 cm is only the distance from centre O to vertex B; the question asks for full diagonal BD."}},
            {"vi":"18 cm","en":"18 cm","loi":{"vi":"Trong tam giác vuông tạo bởi nửa hai đường chéo và cạnh hình thoi, không trừ thẳng độ dài hai cạnh.","en":"In the right triangle formed by half-diagonals and a side, do not subtract lengths directly."}},
            {"vi":"34 cm","en":"34 cm","loi":{"vi":"Đường chéo hình thoi không tự bằng gấp đôi cạnh; hãy xét tam giác vuông tại giao điểm hai đường chéo.","en":"A rhombus diagonal is not automatically twice the side; examine the right triangle at the centre."}}],
          {"vi":"Cạnh hình thoi là 68 : 4 = 17 cm, OA = 8 cm. Do AC vuông góc BD tại O nên OB² = 17² − 8² = 225, OB = 15 cm, BD = 30 cm.","en":"Each side is 68 : 4 = 17 cm and OA = 8 cm. Since AC is perpendicular to BD at O, OB² = 17² − 8² = 225, so OB = 15 cm and BD = 30 cm."}),
        q("m8-hm-forward-tt1", "m8-hypotenuse-median", 1,
          {"vi":"Mặt trước một lều cắm trại là tam giác ABC vuông tại A có các kích thước như bảng. Người thợ căng dây thẳng AM nối đỉnh A với điểm giữa M của đáy BC. Dây AM dài bao nhiêu?","en":"The front of a tent is triangle ABC with a right angle at A and sizes in the table. A cord AM connects peak A to midpoint M of base BC. How long is cord AM?"},
          {"vi":"100 cm","en":"100 cm"},
          [{"vi":"200 cm","en":"200 cm","loi":{"vi":"200 cm là độ dài cả cạnh huyền BC; dây AM nối đỉnh góc vuông đến điểm giữa M của cạnh huyền.","en":"200 cm is the full hypotenuse BC; cord AM connects the right-angle peak to midpoint M of BC."}},
            {"vi":"140 cm","en":"140 cm","loi":{"vi":"Trung tuyến ứng với cạnh huyền không phải trung bình cộng hai cạnh góc vuông; hãy tính cạnh huyền BC trước.","en":"The median to the hypotenuse is not the average of the two legs; find hypotenuse BC first."}},
            {"vi":"80 cm","en":"80 cm","loi":{"vi":"80 cm là nửa cạnh góc vuông AC, không phải nửa cạnh huyền BC; hãy tìm độ dài BC trước.","en":"80 cm is half of leg AC, not half of hypotenuse BC; find the length of BC first."}}],
          {"vi":"Tam giác vuông tại A nên BC² = 120² + 160² = 40 000, BC = 200 cm. Trung tuyến AM = 200 : 2 = 100 cm. Chiều dài lều 250 cm thừa.","en":"Right triangle ABC has BC² = 120² + 160² = 40 000, so BC = 200 cm. The hypotenuse median AM = 200 : 2 = 100 cm. Tent length 250 cm is extra."},
          {"loai":"bang","cot":[{"vi":"Số đo","en":"Measure"},{"vi":"Giá trị","en":"Value"}],"hang":[[{"vi":"Cạnh AB","en":"Side AB"},"120 cm"],[{"vi":"Cạnh AC","en":"Side AC"},"160 cm"],[{"vi":"Chiều dài lều","en":"Tent length"},"250 cm"]],"alt":{"vi":"Bảng số đo lều cắm trại: cạnh AB 120 cm, cạnh AC 160 cm, chiều dài lều 250 cm","en":"Tent measurements table: side AB 120 cm, side AC 160 cm, tent length 250 cm"}}),
        q("m8-hm-forward-tt2", "m8-hypotenuse-median", 3,
          {"vi":"Một giá đỡ gắn góc tường là tam giác ABC vuông tại A, có góc B bằng 34° và thanh giằng AM nối A với trung điểm M của cạnh huyền BC. Góc MAC bằng bao nhiêu độ?","en":"A wall bracket is triangle ABC with a right angle at A, angle B = 34°, and brace AM from A to midpoint M of hypotenuse BC. How many degrees is angle MAC?"},
          {"vi":"56°","en":"56°"},
          [{"vi":"34°","en":"34°","loi":{"vi":"34° là số đo góc MAB tạo bởi thanh AM với cạnh AB; đề hỏi góc MAC ở phía cạnh AC.","en":"34° is angle MAB between brace AM and side AB; the question asks for angle MAC on side AC."}},
            {"vi":"45°","en":"45°","loi":{"vi":"Trung tuyến AM chỉ chia đôi góc vuông 90° khi hai cạnh góc vuông bằng nhau; hãy xét tam giác cân tạo bởi M.","en":"Median AM splits 90° into 45° only when the two legs are equal; check the isosceles triangle formed at M."}},
            {"vi":"68°","en":"68°","loi":{"vi":"68° là góc AMC kẹp giữa thanh AM và cạnh huyền; hãy so sánh hai cạnh MA và MC của tam giác MAC.","en":"68° is angle AMC along the hypotenuse; compare sides MA and MC of triangle MAC."}}],
          {"vi":"Vì tam giác ABC vuông tại A nên góc C = 90° − 34° = 56°. Do MA = MC nên tam giác MAC cân tại M, suy ra góc MAC = góc C = 56°.","en":"In right triangle ABC, angle C = 90° − 34° = 56°. Since MA = MC, triangle MAC is isosceles at M, so angle MAC = 56°."}),
        q("m8-hm-converse-tt1", "m8-hypotenuse-median", 0,
          {"vi":"Khung thành mini BC rộng 6 m, M là điểm giữa vạch khung thành. Bốn bạn đứng trên sân, cách M như bảng. Bạn nào nhìn hai chân cột B và C dưới một góc đúng 90°?","en":"A mini goal BC is 6 m wide and M is the middle of its line. Four children stand on the pitch at the distances from M shown. Who sees the two post bases B and C at an angle of exactly 90°?"},
          {"vi":"Bình","en":"Binh"},
          [{"vi":"An","en":"An","loi":{"vi":"Con vẽ BC dài 6 cm, M ở giữa, đặt An cách M đúng 2 cm rồi đo góc.","en":"Draw BC 6 cm long with M in the middle, put An 2 cm from M and measure the angle."}},
            {"vi":"Chi","en":"Chi","loi":{"vi":"Con vẽ BC dài 6 cm, M ở giữa, đặt Chi cách M đúng 4 cm rồi đo góc.","en":"Draw BC 6 cm long with M in the middle, put Chi 4 cm from M and measure the angle."}},
            {"vi":"Dũng","en":"Dung","loi":{"vi":"Con vẽ BC dài 6 cm, M ở giữa, đặt Dũng cách M đúng 6 cm rồi đo góc.","en":"Draw BC 6 cm long with M in the middle, put Dung 6 cm from M and measure the angle."}}],
          {"vi":"Bình đứng ở A có AM = 3 m = BC : 2. Trung tuyến bằng nửa cạnh BC nên tam giác ABC vuông tại A. Đứng gần hơn thì góc lớn hơn 90°, xa hơn thì nhỏ hơn.","en":"Binh stands at A with AM = 3 m = BC : 2. The median is half of BC, so triangle ABC has a right angle at A. Closer in, the angle is over 90°; farther out, it is under 90°."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Child"},{"vi":"Cách M (m)","en":"From M (m)"}],"hang":[[{"vi":"An","en":"An"},{"vi":"2","en":"2"}],[{"vi":"Bình","en":"Binh"},{"vi":"3","en":"3"}],[{"vi":"Chi","en":"Chi"},{"vi":"4","en":"4"}],[{"vi":"Dũng","en":"Dung"},{"vi":"6","en":"6"}]],"alt":{"vi":"Bảng hai cột, khoảng cách tới M: An 2 m; Bình 3 m; Chi 4 m; Dũng 6 m.","en":"Two-column table, distance from M: An 2 m; Binh 3 m; Chi 4 m; Dung 6 m."}}),
        q("m8-hm-converse-tt2", "m8-hypotenuse-median", 2,
          {"vi":"Không có ê ke, bác thợ mộc kiểm tra góc P của giá gỗ tam giác PQR bằng thước dây. Bác đánh dấu trung điểm I của cạnh QR = 120 cm. Cần đo thêm gì để chắc chắn góc P vuông?","en":"Without a set square, a carpenter tests angle P of triangular bracket PQR with a tape measure. After marking midpoint I of QR = 120 cm, what measurement confirms angle P is 90°?"},
          {"vi":"Đo đoạn PI thấy đúng bằng 60 cm","en":"Measure segment PI and find it equals 60 cm"},
          [{"vi":"Đo cạnh PQ thấy đúng bằng 60 cm","en":"Measure side PQ and find it equals 60 cm","loi":{"vi":"Biết cạnh PQ bằng nửa QR chưa đủ để khoá góc P là 90°; hãy xem đoạn nào nối từ đỉnh P đến trung điểm I.","en":"Having PQ equal half of QR does not lock angle P at 90°; check the segment from P to midpoint I."}},
            {"vi":"Đo đoạn PI thấy đúng bằng 120 cm","en":"Measure segment PI and find it equals 120 cm","loi":{"vi":"Nếu trung tuyến PI dài bằng cả cạnh QR thì góc P sẽ nhọn chứ không vuông; hãy nhớ tỉ lệ giữa trung tuyến và cạnh huyền.","en":"If median PI equals all of QR, angle P is acute rather than 90°; recall the median-to-hypotenuse ratio."}},
            {"vi":"Đo hai cạnh PQ và PR thấy chúng bằng nhau","en":"Measure sides PQ and PR and find them equal","loi":{"vi":"Hai cạnh PQ = PR chỉ cho biết tam giác cân tại P, góc P vẫn có thể nhọn hoặc tù.","en":"Equal sides PQ and PR only show an isosceles triangle at P; angle P can still be acute or obtuse."}}],
          {"vi":"I là trung điểm QR = 120 cm nên IQ = IR = 60 cm. Nếu đo được PI = 60 cm (bằng nửa QR) thì theo chiều đảo, góc P chắc chắn vuông.","en":"Since I is the midpoint of QR = 120 cm, IQ = IR = 60 cm. Measuring PI = 60 cm (half of QR) confirms angle P is 90°."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan8: KL.toan8UngDung4Drills };
})(typeof window === 'undefined' ? globalThis : window);
