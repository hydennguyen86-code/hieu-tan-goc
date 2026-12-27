/* Bộ luyện Hoá học 7 hai bước, phần 1: 24 kĩ năng, mỗi kĩ năng 2 câu (nghĩ ngược; chọn phương án hợp điều kiện hoặc tìm chỗ sai).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài c7-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-khtn7-hai-buoc.test.js.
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
    'quat': function (h) {
      var C = ['#7dd3fc', '#fcd34d', '#86efac', '#fda4af', '#ddd6fe'], cx = 106, R = 88, H = Math.max(204, 28 + h.phan.reduce(function (a, p) { return a + rows(p.nhan, 14) * 23 + 14; }, 0)), cy = H / 2, a = -Math.PI / 2, s = '', y = H / 2 - (H - 28) / 2 + (H - 28 - h.phan.reduce(function (t, p) { return t + rows(p.nhan, 14) * 23 + 14; }, 0)) / 2;
      h.phan.forEach(function (p, i) {
        var b = a + p.so * Math.PI / 50, m = (a + b) / 2, at = function (r, t) { return r1(cx + r * Math.cos(t)) + ' ' + r1(cy + r * Math.sin(t)); }, r = p.so < 12 ? 0.76 : 0.62;
        s += '<path d="M' + cx + ' ' + r1(cy) + ' L' + at(R, a) + ' A' + R + ' ' + R + ' 0 ' + (p.so > 50 ? 1 : 0) + ' 1 ' + at(R, b) + ' Z" fill="' + C[i] + '" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round" data-part="slice" data-so="' + p.so + '"/>';
        s += sw(cx + R * r * Math.cos(m), cy + R * r * Math.sin(m) + 7, { vi: String(p.so).replace('.', ',') + '%', en: p.so + '%' });
        s += box(212, y + 5, 20, 20, C[i], INK, 3) + label(240, y + 22, p.nhan, 14, 'start'); y += rows(p.nhan, 14) * 23 + 14; a = b;
      });
      return [H, s];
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
  var GOAL = { vi: 'Mỗi kĩ năng 2 câu cần nghĩ hai bước: nghĩ ngược từ kết quả, hoặc chọn cách hợp mọi điều kiện.', en: 'Two questions per skill that take two steps: think backwards, or pick what meets every condition.' };

  KL.hoahoc7HaiBuoc1Drills = [
    {
      id: "hoahoc7-hb-nguyen-tu-nguyen-to", title: {"vi":"Hoá học 7 · Hai bước: nguyên tử, nguyên tố, phân bón","en":"Chemistry 7 · Two steps: atoms, elements, fertiliser"}, goal: GOAL,
      levels: [
        lv("c7-atom-parts", "Đếm proton, neutron, electron; vì sao nguyên tử trung hoà điện", "Counting particles and explaining neutral atoms"),
        lv("c7-atom-mass", "Khối lượng nguyên tử (amu), mô hình nguyên tử", "Atomic mass and models"),
        lv("c7-element-id", "Nhận ra nguyên tố từ số proton và kí hiệu", "Identifying elements by protons and symbols"),
        lv("c7-element-table", "Đọc thông tin một ô nguyên tố", "Reading element information in the periodic table"),
        lv("c7-npk-element", "Đọc chữ N, P, K trên nhãn phân bón", "Reading N, P and K on a fertiliser label"),
        lv("c7-npk-mass", "Tính số kg chất từ phần trăm trên nhãn", "Working out kilograms from label percentages"),
        lv("c7-table-layout", "Ô, nhóm, chu kì; kim loại, phi kim, khí hiếm", "Reading element cells, groups and periods")
      ],
      questions: [
        q("c7-atom-parts-tt3", "c7-atom", 1,
          {"vi":"Một nguyên tử trung hoà có tổng cộng 34 hạt gồm proton, neutron và electron. Số neutron nhiều hơn số proton đúng 1 hạt. Vỏ nguyên tử đó có mấy electron?","en":"A neutral atom has 34 particles in total: protons, neutrons and electrons. It has exactly 1 more neutron than protons. How many electrons are in its shells?"},
          {"vi":"11 electron","en":"11 electrons"},
          [{"vi":"12 electron","en":"12 electrons","loi":{"vi":"Hãy thử ghi số proton, số neutron, số electron ứng với đáp số này rồi xét lại từng điều đề cho.","en":"Write the proton, neutron and electron counts for this answer, then check each fact in the question."}},
            {"vi":"17 electron","en":"17 electrons","loi":{"vi":"Số này là một nửa của 34. Trong nguyên tử có mấy loại hạt cần chia phần?","en":"This is half of 34. How many kinds of particle have to share the total?"}},
            {"vi":"10 electron","en":"10 electrons","loi":{"vi":"Hãy cộng thử ba loại hạt ứng với đáp số này xem có ra đủ 34 không.","en":"Add up the three kinds of particle for this answer. Do you get 34?"}}],
          {"vi":"Nguyên tử trung hoà có số electron bằng số proton. Bớt đi 1 neutron dư thì ba loại hạt bằng nhau: (34 − 1) : 3 = 11. Vậy có 11 proton, 12 neutron và 11 electron.","en":"A neutral atom has as many electrons as protons. Take away the 1 extra neutron and the three kinds are equal: (34 − 1) ÷ 3 = 11. So there are 11 protons, 12 neutrons and 11 electrons."}),
        q("c7-atom-parts-tt4", "c7-atom", 3,
          {"vi":"Một hạt có 12 proton, 12 neutron và 10 electron. An kiểm tra xem hạt đó có trung hoà điện không theo ba bước như hình nhưng làm sai một bước. Sửa lại cho đúng thì kết luận thế nào?","en":"A particle has 12 protons, 12 neutrons, and 10 electrons. An checks if it is electrically neutral in three steps as shown, but makes one mistake. What is the correct conclusion?"},
          {"vi":"Hạt mang điện dương (+2) vì có 12 proton nhưng chỉ có 10 electron","en":"Positively charged (+2) with 12 protons and only 10 electrons"},
          [{"vi":"Hạt mang điện âm (−2) vì thiếu 2 electron so với 12 neutron","en":"Negatively charged (−2) with 2 fewer electrons than 12 neutrons","loi":{"vi":"Hãy xem lại loại hạt nào mang điện dương, loại hạt nào mang điện âm và loại nào không mang điện.","en":"Review which particles carry positive charge, negative charge, or no charge."}},
            {"vi":"Hạt vẫn trung hoà điện vì có 12 proton và 12 neutron bằng nhau","en":"Still neutral because it has 12 protons and 12 neutrons","loi":{"vi":"Hãy thử vẽ nhanh điện tích của từng loại hạt ra giấy rồi cộng tổng điện tích lại.","en":"Try sketching the charges of each particle type on paper and summing the total charge."}},
            {"vi":"Hạt mang điện dương (+14) vì cộng cả 12 proton và 12 neutron rồi trừ 10","en":"Positively charged (+14) from adding 12 protons and 12 neutrons minus 10","loi":{"vi":"Hãy kiểm tra lại xem trong ba loại hạt của nguyên tử, hai loại nào bù trừ điện tích cho nhau.","en":"Recheck which two of the three atomic particle types cancel each other's charges."}}],
          {"vi":"Neutron không mang điện nên không quyết định tính trung hoà. So sánh 12 proton (+12) với 10 electron (−10), hạt dư 2 đơn vị điện dương nên mang điện tích +2.","en":"Neutrons have no charge, so they do not affect neutrality. Comparing 12 protons (+12) with 10 electrons (−10) leaves a net charge of +2."},
          {"loai":"day","o":[{"vi":"Đếm 12 proton, 12 neutron","en":"Count 12p and 12n"},{"vi":"Thấy p = n nên trung hoà","en":"p = n so neutral"},{"vi":"Ghi hạt không mang điện","en":"Mark uncharged"}],"alt":{"vi":"Sơ đồ ba bước kiểm tra tính trung hoà điện của hạt có 12 proton, 12 neutron và 10 electron","en":"Three-step diagram checking neutrality of a particle with 12 protons, 12 neutrons, and 10 electrons"}}),
        q("c7-atom-mass-tt3", "c7-atom", 0,
          {"vi":"Biểu đồ cột ghi khối lượng nguyên tử (amu) của ba nguyên tố carbon (C), oxygen (O) và sulfur (S). Một phân tử khí gồm 1 nguyên tử S và một số nguyên tử O có khối lượng phân tử bằng 80 amu. Phân tử đó chứa mấy nguyên tử O?","en":"The bar chart shows atomic masses (amu) of carbon (C), oxygen (O), and sulfur (S). A gas molecule with 1 S atom and some O atoms has a molecular mass of 80 amu. How many O atoms are in it?"},
          {"vi":"3 nguyên tử O","en":"3 O atoms"},
          [{"vi":"5 nguyên tử O","en":"5 O atoms","loi":{"vi":"Hãy tính khối lượng của 1 nguyên tử S cùng 5 nguyên tử O rồi so với 80 amu.","en":"Find the mass of 1 S atom together with 5 O atoms, then compare it with 80 amu."}},
            {"vi":"2 nguyên tử O","en":"2 O atoms","loi":{"vi":"Hãy thử cộng khối lượng của 1 nguyên tử S và 2 nguyên tử O xem có đủ 80 amu không.","en":"Try adding the mass of 1 S atom and 2 O atoms to see if it reaches 80 amu."}},
            {"vi":"4 nguyên tử O","en":"4 O atoms","loi":{"vi":"Hãy kiểm tra lại tổng khối lượng của 1 nguyên tử S với 4 nguyên tử O so với 80 amu.","en":"Check the total mass of 1 S atom plus 4 O atoms against 80 amu."}}],
          {"vi":"Khối lượng của các nguyên tử O trong phân tử là 80 − 32 = 48 amu. Vì mỗi nguyên tử O nặng 16 amu nên số nguyên tử O là 48 : 16 = 3 nguyên tử.","en":"The oxygen atoms together weigh 80 − 32 = 48 amu. At 16 amu per O atom, there are 48 ÷ 16 = 3 oxygen atoms."},
          {"loai":"cot","donVi":{"vi":"amu","en":"amu"},"vach":4,"cot":[{"nhan":{"vi":"C","en":"C"},"so":12},{"nhan":{"vi":"O","en":"O"},"so":16},{"nhan":{"vi":"S","en":"S"},"so":32}],"alt":{"vi":"Biểu đồ cột khối lượng nguyên tử: C là 12 amu, O là 16 amu, S là 32 amu","en":"Bar chart of atomic masses: C is 12 amu, O is 16 amu, S is 32 amu"}}),
        q("c7-atom-mass-tt4", "c7-atom", 2,
          {"vi":"Bảng ghi số proton và số neutron của bốn nguyên tử trung hoà. Cặp nguyên tử nào vừa thuộc cùng một nguyên tố hoá học, vừa có khối lượng chênh nhau đúng 2 amu?","en":"The table lists proton and neutron counts of four neutral atoms. Which pair belongs to the same chemical element and differs in mass by 2 amu?"},
          {"vi":"Mẫu 1 và Mẫu 2","en":"Atom 1 and Atom 2"},
          [{"vi":"Mẫu 2 và Mẫu 3","en":"Atom 2 and Atom 3","loi":{"vi":"Hai mẫu này có cùng khối lượng 14 amu, nhưng hạt nào mới quyết định tên nguyên tố?","en":"Both have mass 14 amu, but which particle actually determines the element?"}},
            {"vi":"Mẫu 3 và Mẫu 4","en":"Atom 3 and Atom 4","loi":{"vi":"Khối lượng chênh nhau 2 amu nhưng hãy kiểm tra xem số proton của hai mẫu có giống nhau không.","en":"Their masses differ by 2 amu, but check whether their proton counts are the same."}},
            {"vi":"Mẫu 1 và Mẫu 3","en":"Atom 1 and Atom 3","loi":{"vi":"Hãy kiểm tra đồng thời cả điều kiện cùng số proton lẫn hiệu khối lượng 2 amu.","en":"Check both conditions together: same proton count and a 2 amu mass difference."}}],
          {"vi":"Cùng nguyên tố phải có cùng số proton, chỉ Mẫu 1 và Mẫu 2 đều có 6 proton (carbon). Khối lượng của chúng lần lượt là 6 + 6 = 12 amu và 6 + 8 = 14 amu, chênh nhau 2 amu.","en":"Atoms of the same element share the same proton count: only Atom 1 and Atom 2 both have 6 protons (carbon). Their masses are 12 amu and 14 amu, differing by 2 amu."},
          {"loai":"bang","cot":[{"vi":"Mẫu","en":"Atom"},{"vi":"Proton","en":"Protons"},{"vi":"Neutron","en":"Neutrons"}],"hang":[[{"vi":"Mẫu 1","en":"Atom 1"},"6","6"],[{"vi":"Mẫu 2","en":"Atom 2"},"6","8"],[{"vi":"Mẫu 3","en":"Atom 3"},"7","7"],[{"vi":"Mẫu 4","en":"Atom 4"},"8","8"]],"alt":{"vi":"Bảng số proton và neutron của bốn mẫu: Mẫu 1 (6; 6), Mẫu 2 (6; 8), Mẫu 3 (7; 7), Mẫu 4 (8; 8)","en":"Table of protons and neutrons for four atoms: Atom 1 (6; 6), Atom 2 (6; 8), Atom 3 (7; 7), Atom 4 (8; 8)"}}),
        q("c7-element-id-tt3", "c7-elements", 2,
          {"vi":"Bốn thẻ học nguyên tử trong lớp bị xoá mất tên, chỉ còn ghi số proton và số neutron như bảng. Hai thẻ nào thuộc cùng một nguyên tố hoá học, và kí hiệu của nguyên tố đó là gì?","en":"Four element flashcards in class had their names erased, leaving only proton and neutron counts as shown. Which two cards belong to the same element, and what is its symbol?"},
          {"vi":"Thẻ 1 và Thẻ 3, kí hiệu Na","en":"Card 1 and Card 3, symbol Na"},
          [{"vi":"Thẻ 1 và Thẻ 2, kí hiệu Mg","en":"Card 1 and Card 2, symbol Mg","loi":{"vi":"Thẻ 1 và Thẻ 2 chỉ giống số neutron, còn hạt quyết định tên nguyên tố lại khác nhau.","en":"Cards 1 and 2 only share neutron counts, while the particle that defines the element differs."}},
            {"vi":"Thẻ 2 và Thẻ 3, kí hiệu Mg","en":"Card 2 and Card 3, symbol Mg","loi":{"vi":"Hai thẻ này có cùng tổng 24 hạt nhân, nhưng số proton của chúng có bằng nhau không?","en":"Both cards sum to 24 nuclear particles, but do they have the same number of protons?"}},
            {"vi":"Thẻ 1 và Thẻ 3, kí hiệu S","en":"Card 1 and Card 3, symbol S","loi":{"vi":"Đúng cặp thẻ rồi, nhưng hãy kiểm tra lại kí hiệu hoá học của nguyên tố có 11 proton (sodium).","en":"Right pair of cards, but recheck the chemical symbol for the 11-proton element sodium."}}],
          {"vi":"Hai nguyên tử cùng nguyên tố phải có cùng số proton. Thẻ 1 và Thẻ 3 đều có 11 proton nên đều là nguyên tố sodium, kí hiệu hoá học là Na.","en":"Atoms of the same element must share the same proton count. Cards 1 and 3 both have 11 protons, which is sodium with symbol Na."},
          {"loai":"bang","cot":[{"vi":"Thẻ","en":"Card"},{"vi":"Proton","en":"Protons"},{"vi":"Neutron","en":"Neutrons"}],"hang":[[{"vi":"Thẻ 1","en":"Card 1"},"11","12"],[{"vi":"Thẻ 2","en":"Card 2"},"12","12"],[{"vi":"Thẻ 3","en":"Card 3"},"11","13"],[{"vi":"Thẻ 4","en":"Card 4"},"13","14"]],"alt":{"vi":"Bảng số proton và neutron trên bốn thẻ: Thẻ 1 (11; 12), Thẻ 2 (12; 12), Thẻ 3 (11; 13), Thẻ 4 (13; 14)","en":"Table of protons and neutrons on four cards: Card 1 (11; 12), Card 2 (12; 12), Card 3 (11; 13), Card 4 (13; 14)"}}),
        q("c7-element-id-tt4", "c7-elements", 0,
          {"vi":"Gói bột nở ghi công thức NaHCO₃. Mai đếm các chữ N, a, H, C, O rồi nói chất này có 5 nguyên tố. Đếm lại cho đúng thì có mấy nguyên tố?","en":"A packet of baking soda shows the formula NaHCO₃. Mai counts the letters N, a, H, C, O and says it has 5 elements. How many elements does it really have?"},
          {"vi":"4 nguyên tố: Na, H, C, O","en":"4 elements: Na, H, C, O"},
          [{"vi":"3 nguyên tố: Na, H, CO","en":"3 elements: Na, H, CO","loi":{"vi":"Hãy tách công thức ở mỗi chữ cái viết hoa rồi đếm lại các phần.","en":"Split the formula at each capital letter, then count the parts again."}},
            {"vi":"2 nguyên tố: Na, HCO","en":"2 elements: Na, HCO","loi":{"vi":"Kí hiệu của một nguyên tố có nhiều nhất mấy chữ cái, và mấy chữ viết hoa?","en":"How many letters can an element symbol have, and how many of them are capitals?"}},
            {"vi":"6 nguyên tố, vì có 6 nguyên tử","en":"6 elements, as there are 6 atoms","loi":{"vi":"Ba nguyên tử giống hệt nhau thì thuộc về mấy nguyên tố?","en":"If three atoms are all the same kind, how many elements do they belong to?"}}],
          {"vi":"Mỗi kí hiệu nguyên tố bắt đầu bằng một chữ hoa, chữ thường đi kèm thuộc cùng kí hiệu đó. NaHCO₃ có bốn chữ hoa nên có bốn nguyên tố: Na, H, C và O. Số 3 chỉ cho biết có 3 nguyên tử O.","en":"Each element symbol starts with a capital letter, and a small letter after it belongs to the same symbol. NaHCO₃ has four capitals, so it has four elements: Na, H, C and O. The 3 only tells you there are 3 O atoms."}),
        q("c7-element-table-tt3", "c7-elements", 3,
          {"vi":"Biểu đồ cột ghi số hiệu nguyên tử (số proton) của bốn nguyên tố. Nguyên tố X nằm liền bên trái ô sulfur (S) trên bảng tuần hoàn và có khối lượng nguyên tử bằng 31 amu. Hạt nhân nguyên tử X có bao nhiêu neutron?","en":"The bar chart shows the atomic numbers (protons) of four elements. Element X sits immediately to the left of sulfur (S) on the periodic table and has an atomic mass of 31 amu. How many neutrons are in an atom of X?"},
          {"vi":"16 neutron","en":"16 neutrons"},
          [{"vi":"15 neutron","en":"15 neutrons","loi":{"vi":"Đó là số proton của nguyên tố X; đề hỏi số neutron trong hạt nhân nguyên tử X.","en":"That is element X's proton count; the question asks for the number of neutrons."}},
            {"vi":"14 neutron","en":"14 neutrons","loi":{"vi":"Ô nằm liền bên trái ô S có số proton nhỏ hơn hay lớn hơn S là 1 đơn vị?","en":"Does the cell immediately to the left of S have 1 fewer or 1 more proton than S?"}},
            {"vi":"19 neutron","en":"19 neutrons","loi":{"vi":"Hãy kiểm tra lại nguyên tố nào nằm liền bên trái ô S (16 proton) trên bảng tuần hoàn.","en":"Recheck which atomic number sits directly to the left of S (16 protons)."}}],
          {"vi":"Bảng tuần hoàn xếp theo chiều tăng dần số proton, nên ô liền bên trái S (16 proton) có 16 − 1 = 15 proton (phosphorus). Số neutron là 31 − 15 = 16 neutron.","en":"The periodic table is ordered by increasing protons, so the cell left of S (16 protons) has 16 − 1 = 15 protons (phosphorus). Its neutrons equal 31 − 15 = 16."},
          {"loai":"cot","donVi":{"vi":"proton","en":"protons"},"vach":2,"cot":[{"nhan":{"vi":"C","en":"C"},"so":6},{"nhan":{"vi":"O","en":"O"},"so":8},{"nhan":{"vi":"Mg","en":"Mg"},"so":12},{"nhan":{"vi":"S","en":"S"},"so":16}],"alt":{"vi":"Biểu đồ cột số proton của bốn nguyên tố: C là 6, O là 8, Mg là 12, S là 16","en":"Bar chart of proton counts: C is 6, O is 8, Mg is 12, S is 16"}}),
        q("c7-element-table-tt4", "c7-elements", 1,
          {"vi":"Bảng trích thông tin bốn ô từ bảng tuần hoàn treo tường ở lớp. Nguyên tố nào vừa là kim loại, vừa có số neutron nhiều hơn số proton trong hạt nhân?","en":"The table excerpts four cells from the classroom periodic table. Which element is a metal and has more neutrons than protons in its nucleus?"},
          {"vi":"Na (sodium)","en":"Na (sodium)"},
          [{"vi":"Mg (magnesium)","en":"Mg (magnesium)","loi":{"vi":"Mg đúng là kim loại, nhưng hãy tính số neutron của Mg rồi so sánh với 12 proton.","en":"Mg is a metal, but compute its neutrons and compare that number with 12 protons."}},
            {"vi":"Ne (neon)","en":"Ne (neon)","loi":{"vi":"Hãy kiểm tra cả hai yêu cầu trong bảng: loại nguyên tố và số neutron so với số proton.","en":"Check both table requirements: element type and whether neutrons exceed protons."}},
            {"vi":"Cả Na và Mg","en":"Both Na and Mg","loi":{"vi":"Cả hai đều là kim loại, nhưng chỉ một nguyên tố có số neutron lớn hơn hẳn số proton.","en":"Both are metals, yet only one has strictly more neutrons than protons."}}],
          {"vi":"Hai kim loại trong bảng là Na và Mg. Mg có 24 − 12 = 12 neutron (bằng số proton), còn Na có 23 − 11 = 12 neutron, nhiều hơn 11 proton.","en":"The two metals are Na and Mg. Mg has 24 − 12 = 12 neutrons (equal to protons), whereas Na has 23 − 11 = 12 neutrons, more than its 11 protons."},
          {"loai":"bang","cot":[{"vi":"Kí hiệu","en":"Symbol"},{"vi":"Số p","en":"Protons"},{"vi":"KL amu","en":"Mass"},{"vi":"Loại","en":"Type"}],"hang":[["He","2","4",{"vi":"Khí","en":"Gas"}],["Ne","10","20",{"vi":"Khí","en":"Gas"}],["Na","11","23",{"vi":"K.loại","en":"Metal"}],["Mg","12","24",{"vi":"K.loại","en":"Metal"}]],"alt":{"vi":"Bảng bốn ô nguyên tố: He (2; 4; khí hiếm), Ne (10; 20; khí hiếm), Na (11; 23; kim loại), Mg (12; 24; kim loại)","en":"Table of four element cells: He (2; 4; gas), Ne (10; 20; gas), Na (11; 23; metal), Mg (12; 24; metal)"}}),
        q("c7-npk-element-tt3", "c7-npk-label", 1,
          {"vi":"Người lớn muốn chọn một loại phân bón cho luống rau ăn lá cần nhiều đạm (N) nhất, đồng thời hàm lượng kali quy đổi (K₂O) phải lớn hơn lân quy đổi (P₂O₅). Theo bảng nhãn phân bón (giả sử), nên chọn bao nào?","en":"An adult wants a fertiliser for leafy greens needing the highest nitrogen (N), while having more potassium oxide equivalent (K₂O) than phosphorus oxide equivalent (P₂O₅). From the label table, which bag fits?"},
          {"vi":"Bao B","en":"Bag B"},
          [{"vi":"Bao D","en":"Bag D","loi":{"vi":"Bao D có mức N cao nhất, nhưng hãy so sánh lại hai cột P₂O₅ và K₂O của bao này.","en":"Bag D has the highest N, but compare its P₂O₅ and K₂O columns again."}},
            {"vi":"Bao C","en":"Bag C","loi":{"vi":"Bao C có K₂O lớn hơn P₂O₅, nhưng lượng đạm N cho rau ăn lá có cao nhất không?","en":"Bag C has more K₂O than P₂O₅, but is its nitrogen N the highest for leafy greens?"}},
            {"vi":"Bao A","en":"Bag A","loi":{"vi":"Hãy kiểm tra lại cả hai điều kiện trong bảng: cột N lớn nhất và cột K₂O lớn hơn cột P₂O₅.","en":"Check both table conditions again: highest N column and K₂O greater than P₂O₅."}}],
          {"vi":"Cột N cao nhất là 25% ở Bao B và Bao D. Xét điều kiện K₂O lớn hơn P₂O₅: Bao D có 10% nhỏ hơn 15% nên loại; chỉ Bao B (10% lớn hơn 5%) đạt cả hai yêu cầu.","en":"The highest N is 25% in Bag B and Bag D. Checking K₂O greater than P₂O₅ rules out Bag D (10% vs 15%); only Bag B (10% vs 5%) meets both needs."},
          {"loai":"bang","cot":[{"vi":"Bao","en":"Bag"},{"vi":"N","en":"N"},{"vi":"P₂O₅","en":"P₂O₅"},{"vi":"K₂O","en":"K₂O"}],"hang":[[{"vi":"Bao A","en":"Bag A"},"20%","20%","15%"],[{"vi":"Bao B","en":"Bag B"},"25%","5%","10%"],[{"vi":"Bao C","en":"Bag C"},"10%","10%","20%"],[{"vi":"Bao D","en":"Bag D"},"25%","15%","10%"]],"alt":{"vi":"Bảng nhãn bốn bao phân NPK: Bao A (20-20-15), Bao B (25-5-10), Bao C (10-10-20), Bao D (25-15-10)","en":"Table of four NPK bag labels: Bag A (20-20-15), Bag B (25-5-10), Bag C (10-10-20), Bag D (25-15-10)"}}),
        q("c7-npk-element-tt4", "c7-npk-label", 3,
          {"vi":"Biểu đồ quạt ghi thành phần trên nhãn một bao phân bón người lớn mua cho vườn cây (giả sử). Trên nhãn này, những thành phần nào được ghi dưới dạng hợp chất oxide quy đổi, và phần 20% giúp cây phát triển mạnh bộ phận nào nhất?","en":"The pie chart shows the label breakdown of a garden fertiliser bag bought by an adult. Which components are listed as oxide equivalents, and which plant part does the 20% component mainly support?"},
          {"vi":"P₂O₅ và K₂O là dạng quy đổi; 20% N giúp cây phát triển thân lá","en":"P₂O₅ and K₂O are oxide equivalents; 20% N supports leafy growth"},
          [{"vi":"N, P₂O₅, K₂O đều là nguyên tố tinh khiết; 20% N giúp ra hoa","en":"N, P₂O₅, and K₂O are all pure elements; 20% N drives flowering","loi":{"vi":"Hãy nhìn công thức của lân và kali trên nhãn xem có chứa thêm nguyên tố oxygen không.","en":"Look at the formulas for phosphorus and potassium on the label to see if they include oxygen."}},
            {"vi":"Chỉ có N là dạng quy đổi; 20% N giúp cây nuôi củ và quả ngọt","en":"Only N is an oxide equivalent; 20% N mainly fills roots and sweet fruit","loi":{"vi":"Hãy đối chiếu lại công thức từng thành phần trên biểu đồ và vai trò của nguyên tố N.","en":"Recheck each formula on the chart and the main role of nitrogen for plants."}},
            {"vi":"P₂O₅ và K₂O là dạng quy đổi; 20% N chủ yếu giúp ra rễ, hoa","en":"P₂O₅ and K₂O are oxide equivalents; 20% N mainly grows roots and flowers","loi":{"vi":"Đúng hai thành phần quy đổi rồi, nhưng hãy nhớ lại vai trò chính của đạm (N) khác lân (P) ở điểm nào.","en":"Right oxide equivalents, but recall how nitrogen's main role differs from phosphorus."}}],
          {"vi":"Trên nhãn NPK, đạm ghi theo nguyên tố N, còn lân và kali ghi theo dạng oxide quy đổi là P₂O₅ và K₂O. Phần 20% là đạm (N), giúp cây ra nhiều lá và phát triển thân lá xanh tốt.","en":"On NPK labels, nitrogen is listed as element N, while phosphorus and potassium are listed as oxide equivalents P₂O₅ and K₂O. The 20% N mainly supports leafy green growth."},
          {"loai":"quat","phan":[{"nhan":{"vi":"Đạm (N)","en":"N"},"so":20},{"nhan":{"vi":"Lân (P₂O₅)","en":"P₂O₅"},"so":15},{"nhan":{"vi":"Kali (K₂O)","en":"K₂O"},"so":10},{"nhan":{"vi":"Thành phần khác","en":"Other"},"so":55}],"alt":{"vi":"Biểu đồ quạt nhãn phân bón: đạm N 20%, lân P₂O₅ 15%, kali K₂O 10%, thành phần khác 55%","en":"Pie chart of fertiliser label: N 20%, P₂O₅ 15%, K₂O 10%, other components 55%"}}),
        q("c7-npk-mass-tt3", "c7-npk-label", 0,
          {"vi":"Bác nông dân cần bón đúng 9 kg đạm (N) cho một ruộng rau. Nếu bác chọn loại phân ghi nhãn NPK 15-10-10 (giả sử), bác cần mua bao nhiêu ki-lô-gam phân bón loại này?","en":"A farmer needs 9 kg of nitrogen (N) for a vegetable field. Using fertiliser labelled NPK 15-10-10, how many kilograms of this fertiliser should the farmer buy?"},
          {"vi":"60 kg","en":"60 kg"},
          [{"vi":"90 kg","en":"90 kg","loi":{"vi":"Hãy thử tính lượng đạm có trong 90 kg phân này rồi so với 9 kg.","en":"Work out the nitrogen in 90 kg of this fertiliser, then compare it with 9 kg."}},
            {"vi":"1,35 kg","en":"1.35 kg","loi":{"vi":"9 kg là lượng đạm N cần có chứ không phải khối lượng cả bao phân; hãy thử tính ngược lại.","en":"9 kg is the nitrogen needed, not the total bag mass; try working backward."}},
            {"vi":"45 kg","en":"45 kg","loi":{"vi":"Hãy thử tính 15% của 45 kg xem lượng đạm thu được có đủ 9 kg không.","en":"Try finding 15% of 45 kg to check whether it supplies a full 9 kg of nitrogen."}}],
          {"vi":"Nhãn NPK 15-10-10 cho biết đạm (N) chiếm 15% khối lượng phân. Để có 9 kg N thì khối lượng phân cần mua là 9 : 0,15 = 60 kg.","en":"NPK 15-10-10 means nitrogen (N) makes up 15% of the mass. To supply 9 kg of N, the required mass is 9 ÷ 0.15 = 60 kg."}),
        q("c7-npk-mass-tt4", "c7-npk-label", 2,
          {"vi":"Bảng ghi khối lượng và nhãn của hai bao phân bón người lớn đang so sánh ở cửa hàng (giả sử). Bao nào chứa nhiều ki-lô-gam đạm (N) hơn và nhiều hơn mấy ki-lô-gam?","en":"The table shows the mass and label of two fertiliser bags an adult compares at a shop. Which bag contains more kilograms of nitrogen (N), and by how many kilograms?"},
          {"vi":"Bao 2 nhiều hơn 1 kg","en":"Bag 2 has 1 kg more"},
          [{"vi":"Bao 1 nhiều hơn 5 kg","en":"Bag 1 has 5 kg more","loi":{"vi":"5% là độ chênh tỉ lệ trên nhãn, chưa nhân với khối lượng khác nhau của từng bao.","en":"5% is the difference in label percentage before accounting for each bag's different mass."}},
            {"vi":"Bao 2 nhiều hơn 15 kg","en":"Bag 2 has 15 kg more","loi":{"vi":"15 kg là hiệu tổng khối lượng hai bao phân, không phải hiệu lượng đạm N bên trong.","en":"15 kg is the difference in total bag mass, not the difference in nitrogen inside."}},
            {"vi":"Hai bao có lượng đạm bằng nhau","en":"Both bags have equal nitrogen","loi":{"vi":"Hãy tính riêng số ki-lô-gam N của từng bao từ khối lượng và số đầu tiên trên nhãn.","en":"Calculate the kilograms of N in each bag separately from its mass and first label number."}}],
          {"vi":"Bao 1 chứa 25 · 0,2 = 5 kg N. Bao 2 chứa 40 · 0,15 = 6 kg N. Vậy Bao 2 có nhiều đạm hơn Bao 1 là 6 − 5 = 1 kg.","en":"Bag 1 contains 25 · 0.2 = 5 kg of N. Bag 2 contains 40 · 0.15 = 6 kg of N. Thus Bag 2 has 6 − 5 = 1 kg more nitrogen."},
          {"loai":"bang","cot":[{"vi":"Bao","en":"Bag"},{"vi":"Nặng","en":"Mass"},{"vi":"Nhãn NPK","en":"NPK label"}],"hang":[[{"vi":"Bao 1","en":"Bag 1"},"25 kg","20-10-10"],[{"vi":"Bao 2","en":"Bag 2"},"40 kg","15-10-15"]],"alt":{"vi":"Bảng so sánh hai bao phân: Bao 1 nặng 25 kg nhãn 20-10-10, Bao 2 nặng 40 kg nhãn 15-10-15","en":"Table comparing two fertiliser bags: Bag 1 is 25 kg of 20-10-10, Bag 2 is 40 kg of 15-10-15"}}),
        q("c7-table-layout-tt3", "c7-periodic-table", 2,
          {"vi":"Nguyên tố X nằm ở chu kì 3, nhóm IIA của bảng tuần hoàn. Vỏ nguyên tử X có các lớp electron xếp thế nào và hạt nhân nguyên tử X có bao nhiêu proton?","en":"Element X sits in Period 3, Group IIA of the periodic table. How are the electrons arranged in shells in an atom of X, and how many protons are in its nucleus?"},
          {"vi":"Các lớp 2, 8, 2 và có 12 proton","en":"Shells 2, 8, 2 and 12 protons"},
          [{"vi":"Các lớp 2, 3 và có 5 proton","en":"Shells 2, 3 and 5 protons","loi":{"vi":"Hãy kiểm tra lại xem chu kì cho biết số lớp electron hay số electron ở lớp ngoài cùng.","en":"Recheck whether the period tells you the number of electron shells or outer-shell electrons."}},
            {"vi":"Các lớp 2, 8, 3 và có 13 proton","en":"Shells 2, 8, 3 and 13 protons","loi":{"vi":"Số electron lớp ngoài cùng trùng với số thứ tự nhóm A nào trên đề bài?","en":"Which Group A number in the prompt matches the outer-shell electron count?"}},
            {"vi":"Các lớp 2, 2 và có 4 proton","en":"Shells 2, 2 and 4 protons","loi":{"vi":"Cách xếp này mới có 2 lớp electron; nguyên tố ở chu kì 3 phải có mấy lớp?","en":"This arrangement has only 2 shells; how many shells must a Period 3 element have?"}}],
          {"vi":"Ở chu kì 3 nên nguyên tử X có 3 lớp electron; ở nhóm IIA nên lớp ngoài cùng có 2 electron. Các lớp trong xếp đầy 2 và 8, nên cấu hình là 2, 8, 2 với tổng 12 electron và 12 proton (Mg).","en":"Period 3 means 3 electron shells, and Group IIA means 2 outer electrons. Filling inner shells gives 2, 8, 2, totalling 12 electrons and 12 protons (Mg)."}),
        q("c7-table-layout-tt4", "c7-periodic-table", 0,
          {"vi":"Bảng trích vị trí chu kì và nhóm của bốn nguyên tố trên bảng tuần hoàn. Cặp nguyên tố nào vừa có cùng số electron lớp ngoài cùng, vừa đều thuộc nhóm kim loại?","en":"The table lists the period and group of four elements on the periodic table. Which pair shares the same number of outer-shell electrons and consists only of metals?"},
          {"vi":"Li và Na","en":"Li and Na"},
          [{"vi":"C và Si","en":"C and Si","loi":{"vi":"C và Si có cùng số electron lớp ngoài cùng, nhưng carbon có phải kim loại không?","en":"C and Si have the same outer-shell electrons, but is carbon a metal?"}},
            {"vi":"Li và C","en":"Li and C","loi":{"vi":"Cùng một hàng ngang (chu kì 2) cho biết cùng số lớp electron hay cùng số electron lớp ngoài cùng?","en":"Does sharing a row (Period 2) mean the same number of shells or the same outer electrons?"}},
            {"vi":"Na và Si","en":"Na and Si","loi":{"vi":"Hai nguyên tố này cùng chu kì 3 nhưng khác nhóm, nên số electron lớp ngoài cùng khác nhau.","en":"These two share Period 3 but sit in different groups, so their outer electrons differ."}}],
          {"vi":"Các nguyên tố cùng nhóm A có cùng số electron lớp ngoài cùng. Li và Na đều ở nhóm IA (1 electron lớp ngoài cùng) và đều là kim loại; còn C ở nhóm IVA là phi kim.","en":"Elements in the same Group A share outer-shell electron counts. Li and Na are both in Group IA (1 outer electron) and both are metals, whereas C in Group IVA is a nonmetal."},
          {"loai":"bang","cot":[{"vi":"Kí hiệu","en":"Symbol"},{"vi":"Chu kì","en":"Period"},{"vi":"Nhóm","en":"Group"}],"hang":[["Li","2","IA"],["C","2","IVA"],["Na","3","IA"],["Si","3","IVA"]],"alt":{"vi":"Bảng vị trí bốn nguyên tố: Li (chu kì 2, nhóm IA), C (chu kì 2, nhóm IVA), Na (chu kì 3, nhóm IA), Si (chu kì 3, nhóm IVA)","en":"Table of four elements: Li (Period 2, Group IA), C (Period 2, Group IVA), Na (Period 3, Group IA), Si (Period 3, Group IVA)"}})
      ]
    },
    {
      id: "hoahoc7-hb-phan-tu-lien-ket", title: {"vi":"Hoá học 7 · Hai bước: phân tử và liên kết","en":"Chemistry 7 · Two steps: molecules and bonds"}, goal: GOAL,
      levels: [
        lv("c7-substance", "Đơn chất, hợp chất; đọc công thức phân tử", "Classifying substances and interpreting molecular formulas"),
        lv("c7-bond-model", "Cho nhận electron hay dùng chung electron", "Distinguishing transfer and sharing of electrons"),
        lv("c7-substance-properties", "Liên kết và tính chất (tan, dẫn điện, nhiệt độ sôi)", "Relating bonding to electrical conduction"),
        lv("c7-bond-ion", "Sự tạo ion, liên kết ion", "Explaining ion formation and ionic bonding"),
        lv("c7-bond-share", "Đọc mô hình liên kết cộng hoá trị", "Interpreting covalent bond models")
      ],
      questions: [
        q("c7-substance-tt3", "c7-molecules", 3,
          {"vi":"Một hợp chất khí tạo bởi carbon và hydrogen có công thức dạng C₂Hₓ và khối lượng phân tử bằng 30 amu. Dựa vào bảng khối lượng nguyên tử, mỗi phân tử chất này có bao nhiêu nguyên tử hydrogen?","en":"A gas compound of carbon and hydrogen has the formula C₂Hₓ and a molecular mass of 30 amu. Using the atomic mass table, how many hydrogen atoms are in one molecule?"},
          {"vi":"6 nguyên tử H","en":"6 H atoms"},
          [{"vi":"18 nguyên tử H","en":"18 H atoms","loi":{"vi":"Hãy tính khối lượng của phân tử có 2 nguyên tử C và 18 nguyên tử H rồi so với 30 amu.","en":"Find the mass of a molecule with 2 C atoms and 18 H atoms, then compare it with 30 amu."}},
            {"vi":"4 nguyên tử H","en":"4 H atoms","loi":{"vi":"Hãy thử cộng khối lượng của 2 nguyên tử C với 4 nguyên tử H xem có đủ 30 amu không.","en":"Try adding the mass of 2 C atoms and 4 H atoms to check if it reaches 30 amu."}},
            {"vi":"8 nguyên tử H","en":"8 H atoms","loi":{"vi":"Hãy tính lại tổng khối lượng của C₂H₈ rồi so sánh với con số 30 amu của đề bài.","en":"Recalculate the total mass of C₂H₈ and compare it with 30 amu."}}],
          {"vi":"Hai nguyên tử C nặng 2 · 12 = 24 amu. Phần khối lượng của các nguyên tử H là 30 − 24 = 6 amu. Vì mỗi nguyên tử H nặng 1 amu nên phân tử có 6 nguyên tử H (C₂H₆).","en":"Two C atoms weigh 2 · 12 = 24 amu. The remaining mass for H atoms is 30 − 24 = 6 amu. At 1 amu per H atom, there are 6 H atoms (C₂H₆)."},
          {"loai":"bang","cot":[{"vi":"Nguyên tố","en":"Element"},{"vi":"KL nguyên tử","en":"Atomic mass"}],"hang":[[{"vi":"Carbon (C)","en":"Carbon (C)"},"12 amu"],[{"vi":"Hydrogen (H)","en":"Hydrogen (H)"},"1 amu"]],"alt":{"vi":"Bảng khối lượng nguyên tử: Carbon (C) là 12 amu, Hydrogen (H) là 1 amu","en":"Table of atomic masses: Carbon (C) is 12 amu, Hydrogen (H) is 1 amu"}}),
        q("c7-substance-tt4", "c7-molecules", 1,
          {"vi":"Biết không khí gồm nhiều khí như N₂, O₂, Ar, CO₂ trộn lẫn với nhau, còn nước tinh khiết chỉ gồm các phân tử H₂O. Minh nói: \"Không khí là hợp chất vì chứa nhiều nguyên tố khác nhau.\" Nhận xét nào đúng?","en":"Air contains gases such as N₂, O₂, Ar, and CO₂ mixed together, while pure water consists only of H₂O molecules. Minh says: \"Air is a compound because it contains several elements.\" Which comment is right?"},
          {"vi":"Minh sai vì không khí là hỗn hợp nhiều chất, không phải một hợp chất","en":"Minh is wrong because air is a mixture of substances, not one compound"},
          [{"vi":"Minh đúng vì hễ có từ hai nguyên tố trở lên thì gọi là hợp chất","en":"Minh is right because having two or more elements makes a compound","loi":{"vi":"Các chất khí trong không khí có liên kết hoá học thành một loại phân tử duy nhất hay chỉ trộn lẫn?","en":"Are the gases in air chemically bonded into one type of molecule, or simply mixed together?"}},
            {"vi":"Minh sai vì không khí là đơn chất do hầu hết các khí đều không màu","en":"Minh is wrong because air is a simple substance since its gases are colourless","loi":{"vi":"Đơn chất chỉ gồm một nguyên tố; còn hỗn hợp gồm nhiều chất trộn lẫn không liên kết thành một chất mới.","en":"An element contains one kind of atom; a mixture blends separate substances without forming one compound."}},
            {"vi":"Minh đúng vì trong không khí có sẵn khí CO₂ là một hợp chất","en":"Minh is right because air already contains the compound CO₂","loi":{"vi":"Riêng CO₂ là hợp chất, nhưng khi CO₂ trộn chung với N₂, O₂ và Ar thì cả không khí thuộc loại nào?","en":"CO₂ alone is a compound, but when mixed with N₂, O₂, and Ar, what is air as a whole?"}}],
          {"vi":"Hợp chất là một chất tinh khiết tạo từ hai nguyên tố trở lên liên kết hoá học với nhau (như H₂O). Không khí gồm nhiều đơn chất và hợp chất trộn lẫn nên là hỗn hợp, không phải hợp chất.","en":"A compound is a pure substance of two or more chemically bonded elements (like H₂O). Air blends several separate elements and compounds together, so it is a mixture."}),
        q("c7-bond-model-tt3", "c7-molecules", 1,
          {"vi":"Bảng ghi số electron lớp ngoài cùng và loại nguyên tố của potassium (K) và oxygen (O). Khi tạo hợp chất potassium oxide (K₂O), các nguyên tử K và O trao đổi electron thế nào?","en":"The table lists outer-shell electrons and element types for potassium (K) and oxygen (O). When forming potassium oxide (K₂O), how do K and O atoms exchange electrons to bond?"},
          {"vi":"Hai nguyên tử K mỗi nguyên tử nhường 1 electron cho 1 nguyên tử O","en":"Two K atoms each transfer 1 electron to 1 O atom"},
          [{"vi":"Một nguyên tử K nhường cả 2 electron cho 1 nguyên tử O","en":"One K atom transfers 2 electrons to 1 O atom","loi":{"vi":"Hãy xem lại bảng: mỗi nguyên tử K chỉ có mấy electron ở lớp ngoài cùng để nhường?","en":"Check the table: how many outer-shell electrons does each K atom have to transfer?"}},
            {"vi":"Hai nguyên tử K và 1 nguyên tử O góp chung 2 cặp electron","en":"Two K atoms and 1 O atom share 2 pairs of electrons","loi":{"vi":"Giữa kim loại điển hình (K) và phi kim (O) hình thành liên kết cho nhận hay dùng chung electron?","en":"Between a typical metal (K) and a nonmetal (O), do electrons transfer or share?"}},
            {"vi":"Một nguyên tử O nhường 2 electron cho hai nguyên tử K","en":"One O atom transfers 2 electrons to two K atoms","loi":{"vi":"Nguyên tử O có 6 electron lớp ngoài cùng nên xu hướng bền là nhận thêm 2 electron hay nhường đi?","en":"With 6 outer electrons, does O become stable by gaining 2 electrons or losing them?"}}],
          {"vi":"Mỗi nguyên tử kim loại K có 1 electron lớp ngoài cùng nên nhường 1 electron, còn phi kim O có 6 electron nên cần nhận 2 electron để đủ 8. Vì thế 2 nguyên tử K nhường 2 electron cho 1 nguyên tử O tạo liên kết ion.","en":"Each metal K atom has 1 outer electron to give away, while nonmetal O has 6 and needs 2 more to reach 8. Thus 2 K atoms each transfer 1 electron to 1 O atom, forming an ionic bond."},
          {"loai":"bang","cot":[{"vi":"Kí hiệu","en":"Symbol"},{"vi":"Ngoài","en":"Outer e"},{"vi":"Loại","en":"Type"}],"hang":[["K","1",{"vi":"K.loại","en":"Metal"}],["O","6",{"vi":"Phi kim","en":"Nonmetal"}]],"alt":{"vi":"Bảng số electron lớp ngoài cùng: K có 1 electron là kim loại, O có 6 electron là phi kim","en":"Table of outer-shell electrons: K has 1 (metal), O has 6 (nonmetal)"}}),
        q("c7-bond-model-tt4", "c7-molecules", 3,
          {"vi":"Lan giải thích loại liên kết trong phân tử carbon dioxide (CO₂) theo ba bước như hình nhưng có chỗ sai. Sửa lại cho đúng thì liên kết trong CO₂ là gì?","en":"Lan explains the bonding in carbon dioxide (CO₂) in three steps as shown, but something is wrong. When corrected, how do atoms bond in CO₂?"},
          {"vi":"C và O dùng chung các cặp electron, tạo liên kết cộng hoá trị","en":"C and O share electron pairs to form covalent bonds"},
          [{"vi":"Hai nguyên tử O nhường electron cho C để tạo liên kết ion","en":"Two O atoms transfer electrons to C to form ionic bonds","loi":{"vi":"Hãy đọc lại từ đầu sơ đồ và đối chiếu với cách liên kết giữa hai nguyên tố phi kim.","en":"Reread the diagram from the start and compare it with how two nonmetals bond."}},
            {"vi":"C là kim loại nên mới nhường 4 electron cho O","en":"C is a metal, which is why it gives 4 electrons to O","loi":{"vi":"Hãy kiểm tra lại phân loại nguyên tố và cách hình thành liên kết hoá học đã học trong bài.","en":"Recheck element classification and how chemical bonds form as taught in the lesson."}},
            {"vi":"C và O không trao đổi hay dùng chung electron nào cả","en":"C and O neither transfer nor share any electrons","loi":{"vi":"Hãy rà lại từng ô trong sơ đồ và nhớ lại hai kiểu liên kết hoá học chính đã học.","en":"Review each box in the diagram and recall the two main types of chemical bonds."}}],
          {"vi":"Cả carbon và oxygen đều là phi kim nên không nhường nhận hẳn electron tạo ion mà góp chung các cặp electron để lớp vỏ ngoài cùng đạt 8 electron, tạo liên kết cộng hoá trị.","en":"Both carbon and oxygen are nonmetals, so instead of transferring electrons to make ions, they share electron pairs to reach 8 outer electrons, forming covalent bonds."},
          {"loai":"day","o":[{"vi":"C và O đều là phi kim","en":"Both C and O are nonmetals"},{"vi":"C nhường 4 electron cho 2 O","en":"C gives 4 electrons to 2 O"},{"vi":"Tạo liên kết ion hút nhau","en":"Form an ionic bond"}],"alt":{"vi":"Sơ đồ ba bước giải thích liên kết trong phân tử CO₂ từ loại nguyên tố đến loại liên kết","en":"Three-step diagram explaining bonding in CO₂ from element types to bond type"}}),
        q("c7-substance-properties-tt3", "c7-molecules", 0,
          {"vi":"Bảng ghi tính chất của bốn chất rắn: nhiệt độ nóng chảy, có tan trong nước không, dung dịch có dẫn điện không. Chất nào có đủ đặc điểm điển hình của một hợp chất ion?","en":"The table shows four solids: melting point, whether they dissolve in water, and whether the solution conducts. Which substance shows the typical properties of an ionic compound?"},
          {"vi":"Chất B","en":"Solid B"},
          [{"vi":"Chất C","en":"Solid C","loi":{"vi":"Chất C tan trong nước nhưng hãy kiểm tra nhiệt độ nóng chảy và tính dẫn điện của dung dịch.","en":"Solid C dissolves in water, but check its melting point and whether its solution conducts."}},
            {"vi":"Chất A","en":"Solid A","loi":{"vi":"Chất ion thường có nhiệt độ nóng chảy rất cao và dung dịch dẫn điện; hãy đối chiếu lại bảng.","en":"Ionic compounds typically have very high melting points and conducting solutions; recheck the table."}},
            {"vi":"Chất D","en":"Solid D","loi":{"vi":"Nhiệt độ nóng chảy 44 °C rất thấp và không dẫn điện là dấu hiệu của loại chất nào?","en":"A very low 44 °C melting point with no conductivity points to which type of compound?"}}],
          {"vi":"Hợp chất ion có lực hút giữa các ion trái dấu rất mạnh nên nhiệt độ nóng chảy cao (770 °C), tan trong nước tách thành các ion mang điện di chuyển được nên dung dịch dẫn điện. Chỉ Chất B đạt cả hai.","en":"Ionic compounds have strong attraction between opposite ions, giving a high melting point (770 °C) and conducting solutions when dissolved. Only Solid B matches both."},
          {"loai":"bang","cot":[{"vi":"Chất","en":"Solid"},{"vi":"Chảy ở","en":"Melts"},{"vi":"Tan","en":"Soluble"},{"vi":"D.điện","en":"Conduct"}],"hang":[[{"vi":"Chất A","en":"Solid A"},"114 °C",{"vi":"Ít","en":"Low"},{"vi":"Không","en":"No"}],[{"vi":"Chất B","en":"Solid B"},"770 °C",{"vi":"Có","en":"Yes"},{"vi":"Có","en":"Yes"}],[{"vi":"Chất C","en":"Solid C"},"186 °C",{"vi":"Có","en":"Yes"},{"vi":"Không","en":"No"}],[{"vi":"Chất D","en":"Solid D"},"44 °C",{"vi":"Không","en":"No"},{"vi":"Không","en":"No"}]],"alt":{"vi":"Bảng nhiệt độ nóng chảy, tính tan và tính dẫn điện dung dịch của bốn chất rắn A, B, C, D","en":"Table of melting point, solubility, and solution conductivity for four solids A, B, C, D"}}),
        q("c7-substance-properties-tt4", "c7-molecules", 2,
          {"vi":"Biết muối ăn (NaCl) tạo từ các ion Na⁺ và Cl⁻ mang điện, Huy suy luận: \"Hạt muối ăn khô ở thể rắn chắc chắn dẫn điện tốt vì bên trong đã có sẵn ion mang điện.\" Vì sao Huy suy luận chưa đúng?","en":"Knowing table salt (NaCl) contains charged Na⁺ and Cl⁻ ions, Huy reasons: \"Dry solid salt must conduct electricity well because it already has charged ions.\" Why is Huy wrong?"},
          {"vi":"Ở thể rắn các ion bị hút chặt nên không di chuyển tự do được","en":"In solid form the ions are held tightly in place and cannot move freely"},
          [{"vi":"Ở thể rắn muối ăn chỉ gồm các phân tử trung hoà chưa tạo thành ion","en":"In solid form salt consists only of neutral molecules without ions","loi":{"vi":"Hạt muối ăn ở thể rắn vẫn gồm các ion Na⁺ và Cl⁻; điều khác biệt khi hoà tan vào nước là gì?","en":"Solid salt still contains Na⁺ and Cl⁻ ions; what changes when it dissolves in water?"}},
            {"vi":"Ion Na⁺ và Cl⁻ chỉ mang điện khi gặp nước chứ lúc khô không mang điện","en":"Na⁺ and Cl⁻ ions only carry charge in water and are uncharged when dry","loi":{"vi":"Điện tích của ion có tự mất đi khi khô không, hay chúng bị cản trở khả năng nào trong tinh thể rắn?","en":"Do ions lose their charge when dry, or is their movement restricted in the solid crystal?"}},
            {"vi":"Nước cất mới dẫn điện, còn muối ăn không tham gia dẫn điện","en":"Pure distilled water conducts electricity while salt plays no part","loi":{"vi":"Hãy nhớ lại thí nghiệm trong bài: nước cất hay dung dịch nước đường có dẫn điện không?","en":"Recall the lesson experiment: does pure distilled water or sugar water conduct electricity?"}}],
          {"vi":"Để dẫn được điện, các hạt mang điện phải di chuyển được. Trong muối ăn rắn, các ion Na⁺ và Cl⁻ hút chặt nhau ở vị trí cố định nên không dẫn điện; chỉ khi tan trong nước hoặc nóng chảy chúng mới di chuyển tự do.","en":"Electrical conduction requires mobile charged particles. In solid salt, Na⁺ and Cl⁻ ions are locked in fixed positions; only when dissolved in water or melted can they move freely."}),
        q("c7-bond-ion-tt3", "c7-bonds", 2,
          {"vi":"Sau khi nhường 2 electron để tạo liên kết ion, ion dương X²⁺ có hai lớp electron là 2, 8. Hạt nhân nguyên tử X có bao nhiêu proton và X là nguyên tố nào?","en":"After losing 2 electrons to form an ionic bond, the positive ion X²⁺ has electron shells 2, 8. How many protons are in the nucleus of atom X, and which element is X?"},
          {"vi":"12 proton, nguyên tố magnesium (Mg)","en":"12 protons, magnesium (Mg)"},
          [{"vi":"10 proton, nguyên tố neon (Ne)","en":"10 protons, neon (Ne)","loi":{"vi":"10 là số electron còn lại của ion X²⁺ sau khi đã nhường đi 2 electron; lúc đầu nguyên tử X có mấy electron?","en":"10 is the electrons left in X²⁺ after losing 2 electrons; how many electrons did neutral X start with?"}},
            {"vi":"8 proton, nguyên tố oxygen (O)","en":"8 protons, oxygen (O)","loi":{"vi":"Nguyên tử X đã nhường bớt 2 electron mới còn 10 electron, vậy ban đầu nó nhiều hơn hay ít hơn 10?","en":"Atom X lost 2 electrons to end up with 10, so did it start with more or fewer than 10?"}},
            {"vi":"11 proton, nguyên tố sodium (Na)","en":"11 protons, sodium (Na)","loi":{"vi":"Nếu là 11 proton thì nhường 2 electron sẽ còn mấy electron ở lớp vỏ?","en":"If an atom had 11 protons and lost 2 electrons, how many electrons would remain?"}}],
          {"vi":"Ion X²⁺ có 2 + 8 = 10 electron sau khi đã mất 2 electron. Vậy nguyên tử X trung hoà lúc đầu có 10 + 2 = 12 electron, suy ra có 12 proton (nguyên tố magnesium, Mg).","en":"Ion X²⁺ has 2 + 8 = 10 electrons after losing 2. Therefore neutral atom X started with 10 + 2 = 12 electrons, meaning 12 protons (magnesium, Mg)."}),
        q("c7-bond-ion-tt4", "c7-bonds", 0,
          {"vi":"Nguyên tử Al (2, 8, 3) liên kết với các nguyên tử F (2, 7) tạo hợp chất ion AlF₃. Hùng tóm tắt quá trình theo ba bước như hình nhưng ghi sai một bước. Kết quả ion đúng là gì?","en":"An Al atom (2, 8, 3) bonds with F atoms (2, 7) to form the ionic compound AlF₃. Hung summarises the process in three steps as shown, but one step is wrong. What are the correct ions?"},
          {"vi":"Ion dương Al³⁺ và ba ion âm F⁻","en":"Positive ion Al³⁺ and three negative ions F⁻"},
          [{"vi":"Ion dương Al⁺ và ba ion âm F³⁻","en":"Positive ion Al⁺ and three negative ions F³⁻","loi":{"vi":"Hãy đếm lại số electron mỗi nguyên tử cho và nhận rồi tính dấu điện tích của từng hạt.","en":"Recount how many electrons each atom gives or gains, then check each particle's charge."}},
            {"vi":"Ion âm Al³⁻ và một ion dương F³⁺","en":"Negative ion Al³⁻ and one positive ion F³⁺","loi":{"vi":"Hãy thử lấy số proton trừ số electron của từng hạt sau khi trao đổi electron.","en":"Try subtracting electrons from protons for each atom after the electron transfer."}},
            {"vi":"Cả Al và F đều giữ nguyên trung hoà không mang điện","en":"Both Al and F stay neutral with zero charge","loi":{"vi":"Hãy kiểm tra lại điều gì xảy ra với điện tích của một nguyên tử khi nó mất hoặc nhận thêm electron.","en":"Recheck what happens to an atom's charge when it loses or gains electrons."}}],
          {"vi":"Electron mang điện âm (−1). Al nhường 3 electron nên dư 3 điện dương thành ion Al³⁺; mỗi nguyên tử F nhận thêm 1 electron nên dư 1 điện âm thành ion F⁻.","en":"Electrons carry a −1 charge. Losing 3 electrons leaves Al with a +3 charge (Al³⁺), while gaining 1 electron gives each F a −1 charge (F⁻)."},
          {"loai":"day","o":[{"vi":"Al nhường 3 electron cho 3 F","en":"Al gives 3e to 3 F"},{"vi":"Mỗi F nhận 1 electron đủ 8e","en":"Each F gains 1e to reach 8"},{"vi":"Tạo ion Al³⁻ và ba ion F⁺","en":"Form Al³⁻ and three F⁺"}],"alt":{"vi":"Sơ đồ ba bước tạo liên kết ion trong AlF₃ từ nhường nhận electron đến tạo ion","en":"Three-step diagram of ionic bonding in AlF₃ from electron transfer to ion formation"}}),
        q("c7-bond-share-tt3", "c7-bonds", 3,
          {"vi":"Biểu đồ cột ghi số electron lớp ngoài cùng của ba nguyên tố phi kim H, C và Cl. Trong một phân tử carbon tetrachloride (CCl₄), có tổng cộng mấy cặp electron dùng chung và quanh mỗi nguyên tử Cl có mấy electron lớp ngoài cùng?","en":"The bar chart shows outer-shell electrons for nonmetals H, C, and Cl. In one carbon tetrachloride molecule (CCl₄), how many shared electron pairs exist in total, and how many outer electrons surround each Cl atom?"},
          {"vi":"4 cặp dùng chung; quanh mỗi Cl có 8 electron","en":"4 shared pairs; 8 outer electrons around each Cl"},
          [{"vi":"4 cặp dùng chung; quanh mỗi Cl có 7 electron","en":"4 shared pairs; 7 outer electrons around each Cl","loi":{"vi":"7 là số electron của Cl trước khi liên kết; sau khi góp chung 1 cặp với C thì quanh mỗi Cl có mấy electron?","en":"7 is Cl's electrons before bonding; how many surround each Cl after sharing 1 pair with C?"}},
            {"vi":"1 cặp dùng chung; quanh mỗi Cl có 8 electron","en":"1 shared pair; 8 outer electrons around each Cl","loi":{"vi":"Mỗi liên kết C–Cl là 1 cặp dùng chung, vậy cả phân tử CCl₄ có tới 4 nguyên tử Cl thì có mấy cặp?","en":"Each C–Cl bond is 1 shared pair, so how many pairs are in the whole CCl₄ molecule?"}},
            {"vi":"8 cặp dùng chung; quanh mỗi Cl có 8 electron","en":"8 shared pairs; 8 outer electrons around each Cl","loi":{"vi":"Hãy vẽ C ở giữa, bốn Cl xung quanh rồi khoanh từng cặp dùng chung để đếm.","en":"Draw C in the middle with four Cl around it, then circle each shared pair and count."}}],
          {"vi":"Nguyên tử C có 4 electron lớp ngoài cùng nên góp chung với 4 nguyên tử Cl tạo 4 cặp electron dùng chung. Quanh mỗi Cl gồm 6 electron riêng và 2 electron trong cặp chung, tổng cộng 8 electron.","en":"Carbon has 4 outer electrons and shares with 4 Cl atoms to make 4 shared pairs. Each Cl has 6 unshared plus 2 shared electrons, totalling 8."},
          {"loai":"cot","donVi":{"vi":"e ngoài","en":"outer e"},"vach":1,"cot":[{"nhan":{"vi":"H","en":"H"},"so":1},{"nhan":{"vi":"C","en":"C"},"so":4},{"nhan":{"vi":"Cl","en":"Cl"},"so":7}],"alt":{"vi":"Biểu đồ cột số electron lớp ngoài cùng: H là 1, C là 4, Cl là 7","en":"Bar chart of outer-shell electrons: H is 1, C is 4, Cl is 7"}}),
        q("c7-bond-share-tt4", "c7-bonds", 1,
          {"vi":"Trong phân tử H₂O₂, bốn nguyên tử nối nhau theo thứ tự H – O – O – H. Mỗi O có 6 electron lớp ngoài cùng, mỗi H có 1. Cả phân tử có mấy cặp electron dùng chung?","en":"In an H₂O₂ molecule, the four atoms join in the order H – O – O – H. Each O has 6 outer electrons and each H has 1. How many shared electron pairs are in the whole molecule?"},
          {"vi":"3 cặp","en":"3 pairs"},
          [{"vi":"2 cặp","en":"2 pairs","loi":{"vi":"Hãy vẽ sơ đồ theo thứ tự đã cho rồi đếm electron quanh mỗi O xem đủ 8 chưa.","en":"Draw the atoms in the given order, then count the electrons around each O. Is it 8?"}},
            {"vi":"4 cặp","en":"4 pairs","loi":{"vi":"Hãy vẽ từng cặp chung vào sơ đồ rồi đếm electron quanh mỗi nguyên tử, xem có chỗ nào thừa không.","en":"Draw each shared pair, then count the electrons around every atom. Are there too many anywhere?"}},
            {"vi":"6 cặp","en":"6 pairs","loi":{"vi":"Một cặp gồm mấy electron? Hãy xem số 6 đang đếm cặp hay đếm electron.","en":"How many electrons make one pair? Check whether 6 counts pairs or electrons."}}],
          {"vi":"Mỗi H góp chung 1 cặp với một O, còn hai O góp chung với nhau 1 cặp: tất cả 3 cặp. Khi đó quanh mỗi O có 4 electron riêng và 2 cặp chung là đủ 8, quanh mỗi H đủ 2.","en":"Each H shares 1 pair with an O, and the two O atoms share 1 pair with each other, so there are 3 pairs. Each O then has 4 of its own electrons plus 2 shared pairs, which makes 8. Each H has 2."})
      ]
    },
    {
      id: "hoahoc7-hb-hoa-tri-cong-thuc", title: {"vi":"Hoá học 7 · Hai bước: hoá trị và công thức","en":"Chemistry 7 · Two steps: valence and formulas"}, goal: GOAL,
      levels: [
        lv("c7-valence-read", "Hoá trị đọc từ công thức", "Finding valency from a formula"),
        lv("c7-formula-build", "Lập công thức theo hoá trị", "Writing and checking formulas using valency"),
        lv("c7-mass-percent", "Khối lượng phân tử, phần trăm khối lượng nguyên tố", "Reading composition and calculating mass percentages"),
        lv("c7-valence-from-formula", "Tìm hoá trị chưa biết từ công thức", "Finding valency from a formula"),
        lv("c7-formula-write-ratio", "Chọn tỉ lệ chỉ số rồi viết công thức", "Choosing subscripts and writing a formula"),
        lv("c7-formula-check-error", "Kiểm tra và sửa công thức sai", "Checking and fixing formula errors")
      ],
      questions: [
        q("c7-valence-read-tt3", "c7-valence", 1,
          {"vi":"Bảng ghi công thức hai hợp chất của nguyên tố sulfur (S) kèm hoá trị đã biết của nguyên tố kia. Hoá trị của S trong SO₂ và trong SF₆ lần lượt là bao nhiêu?","en":"The table lists two compounds of sulfur (S) with the known valence of the partner element. What are the valences of S in SO₂ and SF₆ respectively?"},
          {"vi":"IV và VI","en":"IV and VI"},
          [{"vi":"II và VI","en":"II and VI","loi":{"vi":"Hãy thử thay hoá trị này vào SO₂ rồi so tích hoá trị và chỉ số ở hai bên.","en":"Put this valence into SO₂, then compare valence times subscript on both sides."}},
            {"vi":"IV và I","en":"IV and I","loi":{"vi":"Hãy thử thay hoá trị này vào SF₆ rồi so tích hoá trị và chỉ số ở hai bên.","en":"Put this valence into SF₆, then compare valence times subscript on both sides."}},
            {"vi":"II và I","en":"II and I","loi":{"vi":"Hai số đó là hoá trị của O và F, chưa phải hoá trị của S trong từng công thức.","en":"Those are the valences of O and F, not the valence of S in each formula."}}],
          {"vi":"Theo quy tắc hoá trị: trong SO₂, 1 · a = 2 · II nên a = IV; trong SF₆, 1 · b = 6 · I nên b = VI. Vậy S có hoá trị lần lượt là IV và VI.","en":"By the valence rule: in SO₂, 1 · a = 2 · II so a = IV; in SF₆, 1 · b = 6 · I so b = VI. Thus S has valences IV and VI."},
          {"loai":"bang","cot":[{"vi":"Hợp chất","en":"Formula"},{"vi":"Hoá trị biết","en":"Known valence"}],"hang":[["SO₂",{"vi":"O hoá trị II","en":"O is II"}],["SF₆",{"vi":"F hoá trị I","en":"F is I"}]],"alt":{"vi":"Bảng hai hợp chất của sulfur: SO₂ (O hoá trị II) và SF₆ (F hoá trị I)","en":"Table of two sulfur compounds: SO₂ (O valence II) and SF₆ (F valence I)"}}),
        q("c7-valence-read-tt4", "c7-valence", 3,
          {"vi":"Biết oxygen (O) có hoá trị II. Nhìn công thức N₂O₃, Bình nói: \"Trong chất này nitrogen có hoá trị II vì có chỉ số 2, còn oxygen có hoá trị III.\" Bình nhầm ở đâu?","en":"Given oxygen (O) has valence II, Binh looks at N₂O₃ and says: \"Nitrogen has valence II because its subscript is 2, and oxygen has valence III.\" Where is Binh wrong?"},
          {"vi":"Nhầm chỉ số nguyên tử với hoá trị; đúng là N(III) và O(II)","en":"Confused atom subscripts with valences; N is actually III and O stays II"},
          [{"vi":"Đổi ngược hai chỉ số nhưng hoá trị của N vẫn phải bằng II","en":"Swapped the subscripts, yet N's valence should still be II","loi":{"vi":"Hãy thử kiểm tra tích hoá trị và chỉ số hai bên trong N₂O₃ nếu N có hoá trị II và O có hoá trị II.","en":"Check the products of valence and subscript on both sides of N₂O₃ if both N and O were II."}},
            {"vi":"N có hoá trị VI vì nhân hai chỉ số 2 và 3 với nhau","en":"N has valence VI from multiplying the two subscripts 2 and 3","loi":{"vi":"Tổng tích bên O là 3 · II = 6, chia đều cho 2 nguyên tử N thì mỗi N có hoá trị mấy?","en":"The oxygen side totals 3 · II = 6; shared across 2 N atoms, what is each N's valence?"}},
            {"vi":"O có thể đổi thành hoá trị III khi ghép với nitrogen trong N₂O₃","en":"O can change to valence III when bonding with nitrogen in N₂O₃","loi":{"vi":"Đề đã cho biết rõ O có hoá trị II; hãy dùng quy tắc hoá trị để tìm hoá trị của N.","en":"The prompt states O has valence II; use the valence rule to find N's valence."}}],
          {"vi":"Chỉ số 2 và 3 chỉ số lượng nguyên tử N và O, không phải hoá trị. Theo quy tắc hoá trị, 2 · a = 3 · II = 6 nên nitrogen có hoá trị III, còn oxygen vẫn có hoá trị II.","en":"Subscripts 2 and 3 count N and O atoms rather than giving valence. By the valence rule, 2 · a = 3 · II = 6, so nitrogen has valence III while oxygen keeps valence II."}),
        q("c7-formula-build-tt3", "c7-valence", 0,
          {"vi":"Cát trắng chứa nhiều silicon dioxide tạo bởi Si (hoá trị IV) và O (hoá trị II). Mai lập công thức theo ba bước như hình nhưng sai một bước. Công thức hoá học đúng là gì?","en":"White sand contains silicon dioxide made from Si (valence IV) and O (valence II). Mai builds the formula in three steps as shown, but makes a mistake. What is the correct formula?"},
          {"vi":"SiO₂","en":"SiO₂"},
          [{"vi":"Si₂O₄","en":"Si₂O₄","loi":{"vi":"Hãy kiểm tra lại xem tỉ lệ chỉ số nguyên tử trong công thức đã viết ở dạng tối giản chưa.","en":"Recheck whether the atom subscript ratio in the formula is reduced to lowest terms."}},
            {"vi":"SiO","en":"SiO","loi":{"vi":"Hãy thử nhân chỉ số với hoá trị của từng nguyên tố trong công thức vừa chọn xem hai bên có bằng nhau không.","en":"Try multiplying subscript by valence on both sides of your chosen formula to see if they match."}},
            {"vi":"Si₄O₂","en":"Si₄O₂","loi":{"vi":"Hãy thử kiểm tra lại tích hoá trị và chỉ số hai bên bằng quy tắc hoá trị.","en":"Recheck the product of valence and subscript on both sides using the valence rule."}}],
          {"vi":"Theo quy tắc hoá trị, x · IV = y · II nên x : y = II : IV = 1 : 2. Do đó công thức hoá học đúng là SiO₂ (1 · IV = 2 · II = 4).","en":"By the valence rule, x · IV = y · II, so x : y = II : IV = 1 : 2. Thus the correct formula is SiO₂ (1 · IV = 2 · II = 4)."},
          {"loai":"day","o":[{"vi":"Đặt công thức SiₓOᵧ","en":"Write form SiₓOᵧ"},{"vi":"Rút gọn 4:2 thành 2:1","en":"Reduce 4:2 to 2:1"},{"vi":"Ghi kết quả là Si₂O","en":"Write result Si₂O"}],"alt":{"vi":"Sơ đồ ba bước lập công thức hợp chất của Si (hoá trị IV) và O (hoá trị II)","en":"Three-step diagram building the formula for Si (valence IV) and O (valence II)"}}),
        q("c7-formula-build-tt4", "c7-valence", 2,
          {"vi":"Biết Fe có hoá trị III, O có hoá trị II và khối lượng nguyên tử Fe = 56 amu, O = 16 amu. Bảng ghi bốn thẻ công thức kèm khối lượng phân tử. Thẻ nào vừa đúng quy tắc hoá trị cho iron(III) oxide, vừa ghi đúng khối lượng phân tử?","en":"Given Fe has valence III, O has valence II, Fe = 56 amu, and O = 16 amu, the table shows four formula cards with molecular masses. Which card matches both the valence rule for iron(III) oxide and the exact molecular mass?"},
          {"vi":"Thẻ 2","en":"Card 2"},
          [{"vi":"Thẻ 3","en":"Card 3","loi":{"vi":"Thẻ 3 ghi đúng công thức Fe₂O₃ nhưng hãy tính lại tổng khối lượng của 2 nguyên tử Fe và 3 nguyên tử O.","en":"Card 3 has the right formula Fe₂O₃, but recalculate the total mass of 2 Fe and 3 O atoms."}},
            {"vi":"Thẻ 1","en":"Card 1","loi":{"vi":"Khối lượng 72 amu đúng với FeO, nhưng trong FeO thì sắt có hoá trị mấy?","en":"72 amu matches FeO, but what is iron's valence in FeO?"}},
            {"vi":"Thẻ 4","en":"Card 4","loi":{"vi":"Hãy kiểm tra tích hoá trị và chỉ số hai bên của Fe₃O₂ với Fe(III) và O(II).","en":"Check the product of valence and subscript on both sides of Fe₃O₂ with Fe(III) and O(II)."}}],
          {"vi":"Với Fe(III) và O(II), công thức đúng là Fe₂O₃ (2 · III = 3 · II). Khối lượng phân tử bằng 2 · 56 + 3 · 16 = 112 + 48 = 160 amu, khớp với Thẻ 2.","en":"With Fe(III) and O(II), the correct formula is Fe₂O₃ (2 · III = 3 · II). Its molecular mass is 2 · 56 + 3 · 16 = 112 + 48 = 160 amu, matching Card 2."},
          {"loai":"bang","cot":[{"vi":"Thẻ","en":"Card"},{"vi":"Công thức","en":"Formula"},{"vi":"KL amu","en":"Mass"}],"hang":[[{"vi":"Thẻ 1","en":"Card 1"},"FeO","72"],[{"vi":"Thẻ 2","en":"Card 2"},"Fe₂O₃","160"],[{"vi":"Thẻ 3","en":"Card 3"},"Fe₂O₃","144"],[{"vi":"Thẻ 4","en":"Card 4"},"Fe₃O₂","200"]],"alt":{"vi":"Bảng bốn thẻ công thức và khối lượng phân tử: FeO (72), Fe₂O₃ (160), Fe₂O₃ (144), Fe₃O₂ (200)","en":"Table of four formula cards and molecular masses: FeO (72), Fe₂O₃ (160), Fe₂O₃ (144), Fe₃O₂ (200)"}}),
        q("c7-mass-percent-tt3", "c7-valence", 2,
          {"vi":"Biểu đồ quạt biểu diễn phần trăm khối lượng hai nguyên tố trong hợp chất SO₃ (S = 32 amu, O = 16 amu). Một mẫu SO₃ tinh khiết chứa đúng 12 g nguyên tố sulfur (S). Cả mẫu SO₃ đó nặng bao nhiêu gam?","en":"The pie chart shows the mass percentages of the two elements in SO₃ (S = 32 amu, O = 16 amu). A pure sample of SO₃ contains 12 g of sulfur (S). What is the total mass of the SO₃ sample?"},
          {"vi":"30 g","en":"30 g"},
          [{"vi":"18 g","en":"18 g","loi":{"vi":"Đó mới là khối lượng phần oxygen trong mẫu; đề hỏi khối lượng của cả mẫu SO₃.","en":"That is only the mass of oxygen in the sample; the question asks for the whole SO₃ sample."}},
            {"vi":"20 g","en":"20 g","loi":{"vi":"Hãy thử tính 40% của 20 g xem có ra đúng 12 g sulfur không.","en":"Find 40% of 20 g. Does it give 12 g of sulfur?"}},
            {"vi":"4,8 g","en":"4.8 g","loi":{"vi":"Cả mẫu có thể nhẹ hơn phần sulfur nằm trong nó không?","en":"Can the whole sample be lighter than the sulfur inside it?"}}],
          {"vi":"Trong SO₃, sulfur chiếm 40% khối lượng và nặng 12 g. Do đó khối lượng cả mẫu SO₃ là 12 : 0,4 = 30 g (gồm 12 g S và 18 g O).","en":"In SO₃, sulfur makes up 40% of the mass and weighs 12 g. The whole SO₃ sample therefore weighs 12 ÷ 0.4 = 30 g (12 g S and 18 g O)."},
          {"loai":"quat","phan":[{"nhan":{"vi":"Sulfur (S)","en":"Sulfur (S)"},"so":40},{"nhan":{"vi":"Oxygen (O)","en":"Oxygen (O)"},"so":60}],"alt":{"vi":"Biểu đồ quạt phần trăm khối lượng trong SO₃: Sulfur 40%, Oxygen 60%","en":"Pie chart of mass percentages in SO₃: Sulfur 40%, Oxygen 60%"}}),
        q("c7-mass-percent-tt4", "c7-valence", 0,
          {"vi":"Biểu đồ quạt biểu diễn phần trăm khối lượng của đồng (Cu) và oxygen (O) trong bột đồng(II) oxide CuO (Cu = 64 amu, O = 16 amu). Một mẫu CuO tinh khiết chứa 9 g nguyên tố oxygen. Trong mẫu đó có bao nhiêu gam đồng?","en":"The pie chart shows mass percentages of copper (Cu) and oxygen (O) in copper(II) oxide CuO (Cu = 64 amu, O = 16 amu). A pure CuO sample contains 9 g of oxygen. How many grams of copper are in the sample?"},
          {"vi":"36 g","en":"36 g"},
          [{"vi":"45 g","en":"45 g","loi":{"vi":"Đó là khối lượng cả mẫu CuO; đề hỏi riêng khối lượng nguyên tố đồng bên trong mẫu.","en":"That is the mass of the whole CuO sample; the question asks only for copper."}},
            {"vi":"7,2 g","en":"7.2 g","loi":{"vi":"Hãy so số này với 9 g oxygen, rồi nhìn hai phần của biểu đồ xem phần nào nặng hơn.","en":"Compare this with the 9 g of oxygen, then look at the two parts of the chart. Which one is heavier?"}},
            {"vi":"18 g","en":"18 g","loi":{"vi":"Hãy so sánh 80% của đồng với 20% của oxygen xem khối lượng đồng gấp mấy lần khối lượng oxygen.","en":"Compare 80% copper with 20% oxygen to see how many times heavier copper is than oxygen."}}],
          {"vi":"Oxygen chiếm 20% và nặng 9 g nên cả mẫu CuO nặng 9 : 0,2 = 45 g. Khối lượng đồng chiếm 80%, bằng 45 − 9 = 36 g (gấp 4 lần khối lượng oxygen).","en":"Oxygen is 20% and weighs 9 g, so the whole CuO sample weighs 9 ÷ 0.2 = 45 g. Copper is 80%, equal to 45 − 9 = 36 g (4 times the oxygen mass)."},
          {"loai":"quat","phan":[{"nhan":{"vi":"Đồng (Cu)","en":"Copper (Cu)"},"so":80},{"nhan":{"vi":"Oxygen (O)","en":"Oxygen (O)"},"so":20}],"alt":{"vi":"Biểu đồ quạt phần trăm khối lượng trong CuO: Đồng 80%, Oxygen 20%","en":"Pie chart of mass percentages in CuO: Copper 80%, Oxygen 20%"}}),
        q("c7-valence-from-formula-tt3", "c7-valence-read", 3,
          {"vi":"Một nguyên tố X tạo với oxygen (hoá trị II) hợp chất có công thức XO₂. Nếu X giữ nguyên hoá trị đó khi liên kết với chlorine (hoá trị I), công thức hợp chất mới sẽ là gì?","en":"An element X forms the compound XO₂ with oxygen (valence II). If X keeps that same valence when bonding with chlorine (valence I), what is the formula of the new compound?"},
          {"vi":"XCl₄","en":"XCl₄"},
          [{"vi":"XCl₂","en":"XCl₂","loi":{"vi":"Số 2 trong XO₂ là số nguyên tử O hoá trị II, không phải hoá trị của X; hãy tìm đúng hoá trị của X trước.","en":"The 2 in XO₂ counts O atoms of valence II, not X's valence; find X's true valence first."}},
            {"vi":"X₄Cl","en":"X₄Cl","loi":{"vi":"Đúng hoá trị IV của X rồi, nhưng hãy kiểm tra lại xem chỉ số 4 phải đặt sau X hay sau Cl.","en":"You found valence IV for X, but recheck whether subscript 4 goes on X or on Cl."}},
            {"vi":"XCl","en":"XCl","loi":{"vi":"Hãy kiểm tra lại tích hoá trị và chỉ số hai bên của XCl với X vừa tìm được từ XO₂.","en":"Check the product of valence and subscript on both sides of XCl using X's valence from XO₂."}}],
          {"vi":"Từ XO₂ với O hoá trị II, ta có 1 · a = 2 · II nên X có hoá trị IV. Ghép X(IV) với Cl(I) cho tỉ lệ x : y = I : IV = 1 : 4, tức công thức XCl₄.","en":"From XO₂ with O(II), 1 · a = 2 · II gives X valence IV. Pairing X(IV) with Cl(I) gives ratio 1 : 4, so the formula is XCl₄."}),
        q("c7-valence-from-formula-tt4", "c7-valence-read", 1,
          {"vi":"Bảng ghi bốn công thức hợp chất quen thuộc kèm hoá trị đã biết. Cặp chất nào có nguyên tố đứng trước (Fe, Al, S, N) đều mang đúng hoá trị III?","en":"The table lists four familiar compounds with known partner valences. In which pair does the first element (Fe, Al, S, N) have valence III in both formulas?"},
          {"vi":"Al₂O₃ và NH₃","en":"Al₂O₃ and NH₃"},
          [{"vi":"FeO và NH₃","en":"FeO and NH₃","loi":{"vi":"Hãy dùng quy tắc hoá trị kiểm tra lại hoá trị của Fe trong FeO (với O hoá trị II).","en":"Use the valence rule to recheck iron's valence in FeO with O(II)."}},
            {"vi":"Al₂O₃ và SO₂","en":"Al₂O₃ and SO₂","loi":{"vi":"Trong SO₂ có 2 nguyên tử O đều hoá trị II, vậy S có hoá trị mấy?","en":"In SO₂ there are 2 O atoms of valence II, so what is sulfur's valence?"}},
            {"vi":"FeO và SO₂","en":"FeO and SO₂","loi":{"vi":"Hãy tính hoá trị của từng nguyên tố đứng trước theo quy tắc hoá trị ở cả bốn dòng bảng.","en":"Calculate the valence of the first element in each of the four rows using the valence rule."}}],
          {"vi":"Tính từng chất: FeO cho Fe(II), Al₂O₃ cho Al(III) vì 2 · III = 3 · II, SO₂ cho S(IV) và NH₃ cho N(III) vì 1 · III = 3 · I. Vậy cặp có hoá trị III là Al₂O₃ và NH₃.","en":"Checking each: FeO gives Fe(II), Al₂O₃ gives Al(III) since 2 · III = 3 · II, SO₂ gives S(IV), and NH₃ gives N(III) since 1 · III = 3 · I. Thus Al₂O₃ and NH₃ both have valence III."},
          {"loai":"bang","cot":[{"vi":"Công thức","en":"Formula"},{"vi":"Đã biết","en":"Known"},{"vi":"Cần tìm","en":"Find"}],"hang":[["FeO",{"vi":"O: II","en":"O: II"},"Fe"],["Al₂O₃",{"vi":"O: II","en":"O: II"},"Al"],["SO₂",{"vi":"O: II","en":"O: II"},"S"],["NH₃",{"vi":"H: I","en":"H: I"},"N"]],"alt":{"vi":"Bảng bốn công thức: FeO (O: II), Al₂O₃ (O: II), SO₂ (O: II), NH₃ (H: I)","en":"Table of four formulas: FeO (O: II), Al₂O₃ (O: II), SO₂ (O: II), NH₃ (H: I)"}}),
        q("c7-formula-write-ratio-tt3", "c7-formula-write", 1,
          {"vi":"Hợp chất calcium nitride tạo bởi calcium (Ca, hoá trị II) và nitrogen (N, hoá trị III). Một mẫu tinh khiết của hợp chất này chứa 120 nguyên tử nitrogen (giả sử). Mẫu đó chứa bao nhiêu nguyên tử calcium và có công thức là gì?","en":"Calcium nitride is formed from calcium (Ca, valence II) and nitrogen (N, valence III). A pure sample of this compound contains 120 nitrogen atoms. How many calcium atoms are in the sample, and what is its formula?"},
          {"vi":"180 nguyên tử Ca, công thức Ca₃N₂","en":"180 Ca atoms, formula Ca₃N₂"},
          [{"vi":"80 nguyên tử Ca, công thức Ca₂N₃","en":"80 Ca atoms, formula Ca₂N₃","loi":{"vi":"Hãy thử nhân hoá trị với chỉ số ở hai bên của Ca₂N₃ xem có bằng nhau không.","en":"Multiply valence by subscript on both sides of Ca₂N₃. Are they equal?"}},
            {"vi":"120 nguyên tử Ca, công thức CaN","en":"120 Ca atoms, formula CaN","loi":{"vi":"Calcium có hoá trị II còn nitrogen có hoá trị III nên số nguyên tử hai nguyên tố không bằng nhau.","en":"Calcium has valence II while nitrogen has valence III, so their atom counts are not equal."}},
            {"vi":"360 nguyên tử Ca, công thức Ca₃N₂","en":"360 Ca atoms, formula Ca₃N₂","loi":{"vi":"Đúng công thức rồi. Hãy viết một nhóm Ca₃N₂ ra giấy, đếm số Ca và số N, rồi nghĩ tới nhiều nhóm như vậy.","en":"The formula is right. Write out one Ca₃N₂ group, count its Ca and N atoms, then think of many such groups."}}],
          {"vi":"Với Ca(II) và N(III), tỉ lệ chỉ số x : y = III : II = 3 : 2 nên công thức là Ca₃N₂. Vì có 120 nguyên tử N, số nhóm Ca₃N₂ là 120 : 2 = 60, nên số nguyên tử Ca là 60 · 3 = 180.","en":"With Ca(II) and N(III), the subscript ratio is 3 : 2, giving Ca₃N₂. For 120 N atoms, there are 120 ÷ 2 = 60 units, so there are 60 · 3 = 180 Ca atoms."}),
        q("c7-formula-write-ratio-tt4", "c7-formula-write", 3,
          {"vi":"Lập công thức hợp chất tạo bởi phosphorus (P, hoá trị III) và oxygen (O, hoá trị II), Đức làm theo bốn bước như hình nhưng bị sai. Công thức hoá học đúng là gì?","en":"To build the formula for phosphorus (P, valence III) with oxygen (O, valence II), Duc follows four steps as shown, but makes an error. What is the correct formula?"},
          {"vi":"P₂O₃","en":"P₂O₃"},
          [{"vi":"PO₃","en":"PO₃","loi":{"vi":"Hãy thử nhân chỉ số với hoá trị của từng nguyên tố trong công thức vừa chọn xem hai bên có bằng nhau không.","en":"Try multiplying subscript by valence on each side of your chosen formula to see if they match."}},
            {"vi":"P₂O₅","en":"P₂O₅","loi":{"vi":"Hãy đọc lại hoá trị của phosphorus đã cho trong đề bài rồi kiểm tra tích hai bên.","en":"Reread the given valence of phosphorus in the prompt and check both products."}},
            {"vi":"P₃O₃","en":"P₃O₃","loi":{"vi":"Hãy thử kiểm tra lại tích hoá trị nhân chỉ số của P và của O trên giấy nháp.","en":"Check the product of valence and subscript for both P and O on scratch paper."}}],
          {"vi":"Theo quy tắc hoá trị, x · III = y · II nên tỉ lệ chỉ số phải là x : y = II : III = 2 : 3. Công thức đúng là P₂O₃ (vì 2 · III = 3 · II = 6).","en":"By the valence rule, x · III = y · II, so x : y = II : III = 2 : 3. The correct formula is P₂O₃ (since 2 · III = 3 · II = 6)."},
          {"loai":"day","o":[{"vi":"Đặt công thức PₓOᵧ","en":"Write form PₓOᵧ"},{"vi":"Lập tỉ lệ x:y = 3:2","en":"Set ratio x:y = 3:2"},{"vi":"Chọn x=3 và y=2","en":"Pick x=3 and y=2"},{"vi":"Viết công thức P₃O₂","en":"Write formula P₃O₂"}],"alt":{"vi":"Sơ đồ bốn bước lập công thức hợp chất của P (hoá trị III) và O (hoá trị II)","en":"Four-step diagram building the formula for P (valence III) and O (valence II)"}}),
        q("c7-formula-check-error-tt3", "c7-formula-check", 0,
          {"vi":"Biết Na(I), Mg(II), Al(III), Cl(I) và O(II). Bảng ghi bốn thẻ công thức hoá học. Thẻ nào tuy có hai tích hoá trị nhân chỉ số bằng nhau nhưng vẫn viết chưa đúng chuẩn, và phải sửa thành gì?","en":"Given Na(I), Mg(II), Al(III), Cl(I), and O(II), the table shows four formula cards. Which card has equal valence-subscript products on both sides yet is still not in standard form, and how should it be fixed?"},
          {"vi":"Thẻ B chưa rút gọn, sửa thành MgO","en":"Card B is not reduced; fix to MgO"},
          [{"vi":"Thẻ C viết ngược chỉ số, sửa thành Al₃Cl","en":"Card C reversed subscripts; fix to Al₃Cl","loi":{"vi":"Hãy kiểm tra tích hoá trị và chỉ số của AlCl₃ với Al(III) và Cl(I): 1 · III có bằng 3 · I không?","en":"Check AlCl₃ with Al(III) and Cl(I): does 1 · III already equal 3 · I?"}},
            {"vi":"Thẻ D sai tỉ lệ, sửa thành NaO₂","en":"Card D has the wrong ratio; fix to NaO₂","loi":{"vi":"Với Na(I) và O(II), hãy nhân thử chỉ số với hoá trị hai bên của Na₂O xem đã bằng nhau chưa.","en":"With Na(I) and O(II), multiply subscript by valence on both sides of Na₂O to check."}},
            {"vi":"Thẻ B sai hoá trị, sửa thành MgO₂","en":"Card B has wrong valences; fix to MgO₂","loi":{"vi":"Mg và O đều có hoá trị II nên tỉ lệ 2 : 2 rút gọn về tỉ lệ tối giản nào?","en":"Both Mg and O have valence II, so what lowest ratio does 2 : 2 reduce to?"}}],
          {"vi":"Các thẻ A, C, D đều đúng quy tắc hoá trị và đã tối giản. Riêng Thẻ B (Mg₂O₂) có 2 · II = 2 · II nhưng tỉ lệ 2 : 2 chưa rút gọn, cần sửa thành MgO.","en":"Cards A, C, and D all satisfy the valence rule in lowest terms. Card B (Mg₂O₂) has equal products 2 · II = 2 · II, but the 2 : 2 ratio must be reduced to MgO."},
          {"loai":"bang","cot":[{"vi":"Thẻ","en":"Card"},{"vi":"Công thức","en":"Formula"}],"hang":[[{"vi":"Thẻ A","en":"Card A"},"NaCl"],[{"vi":"Thẻ B","en":"Card B"},"Mg₂O₂"],[{"vi":"Thẻ C","en":"Card C"},"AlCl₃"],[{"vi":"Thẻ D","en":"Card D"},"Na₂O"]],"alt":{"vi":"Bảng bốn thẻ công thức hoá học: Thẻ A là NaCl, Thẻ B là Mg₂O₂, Thẻ C là AlCl₃, Thẻ D là Na₂O","en":"Table of four formula cards: Card A NaCl, Card B Mg₂O₂, Card C AlCl₃, Card D Na₂O"}}),
        q("c7-formula-check-error-tt4", "c7-formula-check", 2,
          {"vi":"Biết Al(III), Na(I), Mg(II), Zn(II), O(II) và Cl(I). Hà sửa bốn thẻ ghi nhầm công thức như bảng. Thẻ nào sửa rồi mà vẫn sai, và phải viết thế nào?","en":"Given Al(III), Na(I), Mg(II), Zn(II), O(II) and Cl(I), Ha fixed four cards with wrong formulas as shown. Which card is still wrong after fixing, and what should it say?"},
          {"vi":"Thẻ 3, phải là MgCl₂","en":"Card 3, it should be MgCl₂"},
          [{"vi":"Thẻ 1, phải là Al₃O₂","en":"Card 1, it should be Al₃O₂","loi":{"vi":"Hãy thử nhân hoá trị với chỉ số ở hai bên của Al₂O₃, rồi của Al₃O₂.","en":"Multiply valence by subscript on both sides of Al₂O₃, then of Al₃O₂."}},
            {"vi":"Thẻ 2, phải là NaO₂","en":"Card 2, it should be NaO₂","loi":{"vi":"Na hoá trị I, O hoá trị II. Hãy thử tích hai bên của Na₂O, rồi của NaO₂.","en":"Na is I and O is II. Check both products for Na₂O, then for NaO₂."}},
            {"vi":"Thẻ 4, phải là Zn₂O","en":"Card 4, it should be Zn₂O","loi":{"vi":"Zn và O có cùng hoá trị II. Hãy thử tích hai bên của ZnO, rồi của Zn₂O.","en":"Zn and O are both II. Check both products for ZnO, then for Zn₂O."}}],
          {"vi":"Với Mg₂Cl: 2 · II = 4 còn 1 · I = 1, hai bên chưa bằng nhau. Viết MgCl₂ thì 1 · II = 2 · I. Ba thẻ còn lại đều đúng: 2 · III = 3 · II, 2 · I = 1 · II và 1 · II = 1 · II.","en":"For Mg₂Cl, 2 · II = 4 but 1 · I = 1, so the two sides are not equal. For MgCl₂, 1 · II = 2 · I. The other three cards are right: 2 · III = 3 · II, 2 · I = 1 · II and 1 · II = 1 · II."},
          {"loai":"bang","cot":[{"vi":"Thẻ","en":"Card"},{"vi":"Ghi nhầm","en":"Wrong"},{"vi":"Sửa thành","en":"Fixed to"}],"hang":[[{"vi":"Thẻ 1","en":"Card 1"},{"vi":"AlO","en":"AlO"},{"vi":"Al₂O₃","en":"Al₂O₃"}],[{"vi":"Thẻ 2","en":"Card 2"},{"vi":"NaO","en":"NaO"},{"vi":"Na₂O","en":"Na₂O"}],[{"vi":"Thẻ 3","en":"Card 3"},{"vi":"MgCl","en":"MgCl"},{"vi":"Mg₂Cl","en":"Mg₂Cl"}],[{"vi":"Thẻ 4","en":"Card 4"},{"vi":"ZnO₂","en":"ZnO₂"},{"vi":"ZnO","en":"ZnO"}]],"alt":{"vi":"Bảng sửa công thức: thẻ 1 từ AlO thành Al₂O₃; thẻ 2 từ NaO thành Na₂O; thẻ 3 từ MgCl thành Mg₂Cl; thẻ 4 từ ZnO₂ thành ZnO.","en":"Fixed formulas: card 1 from AlO to Al₂O₃; card 2 from NaO to Na₂O; card 3 from MgCl to Mg₂Cl; card 4 from ZnO₂ to ZnO."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { hoahoc7: KL.hoahoc7HaiBuoc1Drills };
})(typeof window === 'undefined' ? globalThis : window);
