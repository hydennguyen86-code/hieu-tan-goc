/* Bộ luyện Tự nhiên và Xã hội 3 hai bước, phần 2: 33 kĩ năng, mỗi kĩ năng 2 câu (nghĩ ngược; chọn phương án hợp điều kiện hoặc tìm chỗ sai).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s3-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-tnxh3-hai-buoc-2.test.js.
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
    },
    'thuoc': function (h) {
      var u = 344 / h.dai, x0 = 28, s = label((x0 + h.tu * u + x0 + h.den * u) / 2 < 130 ? x0 : (x0 * 2 + (h.tu + h.den) * u) / 2, 32, h.nhan, 30, (x0 * 2 + (h.tu + h.den) * u) / 2 < 130 ? 'start' : MID), i;
      s += box(x0 + h.tu * u, 44, (h.den - h.tu) * u, 22, '#86efac', '#15803d', 3, ' data-part="object"') + box(x0 - 14, 72, h.dai * u + 28, 58, '#fef3c7', '#b45309', 4);
      for (i = 0; i <= h.dai * 10; i++) s += ln(x0 + i * u / 10, 73, x0 + i * u / 10, 73 + (i % 10 === 0 ? 20 : i % 5 === 0 ? 14 : 8), INK, i % 10 ? 1 : 2, i % 10 ? '' : ' data-cm="' + i / 10 + '"');
      for (i = 0; i <= h.dai; i++) s += tx(x0 + i * u, 116, String(i));
      s += ln(x0 + h.den * u, 42, x0 + h.den * u, 82, RED, 2, ' data-part="end"');
      return [146, s];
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
    'luoi': function (h) {
      var c = Math.min(36, Math.floor(360 / h.dong[0].length)), x0 = 200 - h.dong[0].length * c / 2, s = '';
      h.dong.forEach(function (d, r) { d.split('').forEach(function (ch, k) {
        var x = x0 + k * c, y = 14 + r * c;
        s += box(x, y, c, c, ch === '#' ? '#86efac' : '#ffffff', LINE, 0, ' data-cell="' + ch + '"');
        if (ch === 'n') s += poly([[x, y + c], [x + c, y + c], [x + c, y]], '#86efac');
      }); });
      return [28 + h.dong.length * c, s];
    },
    'duong': function (h) {
      var len = function (c) { var t = two(c).vi, v = Number(t.replace(/[^\d,]/g, '').replace(',', '.')); return /km/.test(t) ? v * 1000 : v; }, s = '', y = 32;
      var sum = h.duong.map(function (d) { return d.chang.reduce(function (a, c) { return a + len(c); }, 0); }), full = Math.max.apply(null, sum), best = h.duong.length > 1 ? 330 : 350;
      h.duong.forEach(function (d, i) {
        var x = 24, w = best * sum[i] / full, low = 78, free = d.chang.reduce(function (a, c) { return a + Math.max(0, len(c) - 0); }, 0);
        var px = d.chang.map(function (c) { return Math.max(low, len(c) / free * w); }), over = px.reduce(function (a, b) { return a + b; }, 0) - w;
        if (over > 0) px = px.map(function (p) { return p === Math.max.apply(null, px) ? p - over : p; });
        s += sw(16, y, d.ten, 'start');
        d.chang.forEach(function (c, k) { s += ln(x, y + 48, x + px[k], y + 48, i ? '#d97706' : '#16a34a', 6, ' data-part="leg"') + sw(x + px[k] / 2, y + 36, c); x += px[k]; });
        x = 24; s += dot(x, y + 48, 8, '#ffffff'); px.forEach(function (p, k) { x += p; s += dot(x, y + 48, k === px.length - 1 ? 9 : 6, k === px.length - 1 ? RED : '#ffffff'); });
        y += 92;
      });
      return [y - 12, s];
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

  KL.tnxh3HaiBuoc2Drills = [
    {
      id: "tnxh3-hb-song-an-toan", title: {"vi":"TNXH 3 · Hai bước: sống an toàn, dùng tiết kiệm","en":"Science 3 · Two steps: staying safe and using things wisely"}, goal: GOAL,
      levels: [
        lv("s3-uw-use", "Nhận ra đồ dùng, thức ăn lấy từ thực vật và động vật", "Spotting things and food that come from plants and animals"),
        lv("s3-uw-save", "Tìm chỗ sai khi dùng phí hay săn bắt bừa bãi", "Finding wasteful use and careless hunting"),
        lv("s3-uw-apply", "Dùng tiết kiệm giấy, thức ăn, không mua chim hoang dã", "Saving paper and food, not buying wild birds"),
        lv("s3-hf-fit", "Chọn cỡ mũ và cài quai", "Choosing a helmet size and buckling up"),
        lv("s3-hf-protect", "Lớp xốp và mũ đạt chuẩn", "Helmet foam and safety standards"),
        lv("s3-hm-know", "Nhận biết chất và hoạt động có hại cho thần kinh", "Recognising things that harm the nervous system"),
        lv("s3-hm-say-no", "Từ chối thuốc lá, rượu bia, chất kích thích và lo sợ kéo dài", "Saying no to smoke, alcohol, stimulants and lasting worry"),
        lv("s3-hm-apply", "Chọn cách sống lành mạnh ở nhà, ở hàng quán", "Choosing healthy habits at home and when eating out"),
        lv("s3-sr-length", "Độ dài đường đến trường", "Length of the way to school"),
        lv("s3-sr-safe", "Chọn đường đi an toàn", "Choosing a safe route")
      ],
      questions: [
        q("s3-uw-use-tt3", "s3-use-wisely", 1,
          {"vi":"Trong giỏ đi chợ có chai mật ong, bó rau cải, khăn vải bông và hộp trứng gà. Có mấy món lấy từ thực vật và đó là những món nào?","en":"A market basket holds honey, mustard greens, a cotton towel, and eggs. How many items come from plants, and which ones are they?"},
          {"vi":"2 món là bó rau cải và chiếc khăn vải bông","en":"2 items: the mustard greens and the cotton towel"},
          [{"vi":"1 món là bó rau cải, còn ba món kia từ động vật","en":"1 item: mustard greens, while the other three are from animals","loi":{"vi":"Cách này bỏ sót một đồ dùng dệt từ sợi cây. Thử kiểm tra nguồn gốc của từng món trong giỏ.","en":"This misses an item woven from plant fibre. Check where each basket item comes from."}},
            {"vi":"3 món là rau cải, khăn vải bông và chai mật ong","en":"3 items: mustard greens, cotton towel, and honey","loi":{"vi":"Nhóm này ghép nhầm một món do con ong tạo ra. Tách riêng đồ từ cây và đồ từ vật nuôi.","en":"This mixes in a food made by bees. Separate items made by plants from those made by animals."}},
            {"vi":"2 món là bó rau cải và chai mật ong rừng","en":"2 items: the mustard greens and the jar of honey","loi":{"vi":"Thử đặt khăn vải bông và mật ong cạnh nhau rồi tìm xem thứ nào làm từ sợi quả bông.","en":"Compare the cotton towel and honey to see which one comes from cotton plants."}}],
          {"vi":"Rau cải là cây trồng, còn khăn vải bông dệt từ sợi quả cây bông nên có 2 món từ thực vật. Mật ong và trứng gà lấy từ động vật.","en":"Mustard greens are plants and cotton towels are woven from cotton plants, making 2 plant items. Honey and eggs come from animals."}),
        q("s3-uw-use-tt4", "s3-use-wisely", 3,
          {"vi":"Thấy chiếc áo len ấm không phải thức ăn như trứng hay sữa, bạn Nam bảo áo len lấy từ cây bông chứ không phải từ động vật. Nhận xét nào đúng?","en":"Since a warm wool sweater is not food like eggs or milk, Nam says wool comes from cotton plants rather than animals. Which comment is right?"},
          {"vi":"Nam sai vì len lấy từ động vật, vải bông mới từ cây","en":"Nam is wrong; wool comes from animals while cotton comes from plants"},
          [{"vi":"Nam đúng vì động vật chỉ cho thức ăn, không cho đồ mặc","en":"Nam is right because animals only give food, not clothing","loi":{"vi":"Thử liệt kê các đồ dùng mặc trên người làm từ lông hay sợi của con vật.","en":"List everyday clothing items made from animal wool or fibre."}},
            {"vi":"Nam sai vì cả áo len lẫn khăn bông đều lấy từ động vật","en":"Nam is wrong because both wool and cotton come from animals","loi":{"vi":"Phân biệt rõ hai loại sợi: sợi bông lấy từ quả cây hay từ lông động vật.","en":"Tell apart the two fibres: cotton from plant bolls and wool from animals."}},
            {"vi":"Nam đúng vì áo len được làm từ gỗ cây giống giấy vở","en":"Nam is right because wool is made from tree wood like paper","loi":{"vi":"Đối chiếu bảng nguồn gốc thực vật và động vật giữa giấy vở, khăn bông và áo len.","en":"Compare the plant and animal sources of paper, cotton towels, and wool sweaters."}}],
          {"vi":"Động vật không chỉ cho thức ăn (trứng, sữa, mật ong) mà còn cho đồ dùng như áo len. Còn vải bông mới lấy từ sợi quả cây bông.","en":"Animals give both food (eggs, milk, honey) and goods like wool sweaters. Cotton cloth comes from cotton plants."}),
        q("s3-uw-save-tt3", "s3-use-wisely", 0,
          {"vi":"Nhìn sơ đồ bốn sự việc ở con suối gần rừng bị xếp sai trình tự. Cần sắp xếp lại thế nào để đúng nguyên nhân và kết quả?","en":"The four stream events are out of order. How should you reorder them to match cause and effect?"},
          {"vi":"Đưa bước cá quay lại suối ra sau bước nhặt sạch rác","en":"Move fish returning to after cleaning up the rubbish"},
          [{"vi":"Đưa bước nhặt sạch rác lên trước bước vứt rác xuống suối","en":"Move cleaning rubbish to before throwing rubbish in the stream","loi":{"vi":"Lần theo từng mũi tên và nghĩ xem khi nào nước suối bẩn, khi nào nước sạch trở lại.","en":"Follow each arrow and think when the stream turns dirty and when it becomes clean."}},
            {"vi":"Giữ nguyên vì cá vẫn quay lại ngay khi mới vứt rác","en":"Keep the order because fish return right after rubbish is dumped","loi":{"vi":"Thử đọc nối tiếp hai sự việc liền nhau xem cá sống được ở nước bẩn hay nước sạch.","en":"Read two linked events in order to see if fish return to dirty or clean water."}},
            {"vi":"Bỏ bước nhặt sạch rác vì nước suối tự trong lại ngay","en":"Remove cleaning rubbish because stream water clears by itself","loi":{"vi":"Suy nghĩ xem điều gì giúp nơi sống của cá sạch trở lại để cá quay về.","en":"Think what action makes the stream clean again so fish can return."}}],
          {"vi":"Vứt rác làm nước suối bẩn nên cá bỏ đi. Chỉ sau khi nhặt sạch rác để suối trong trở lại thì cá mới quay về.","en":"Dumping rubbish dirties the stream so fish leave. Only after cleaning up the rubbish do fish return to the clean stream."},
          {"loai":"day","o":[{"vi":"Vứt rác xuống suối","en":"Rubbish in stream"},{"vi":"Cá quay lại suối","en":"Fish return"},{"vi":"Nước suối bị bẩn","en":"Water gets dirty"},{"vi":"Nhặt sạch rác suối","en":"Clean up rubbish"}],"alt":{"vi":"Sơ đồ bốn bước: Vứt rác xuống suối, Cá quay lại suối, Nước suối bị bẩn, Nhặt sạch rác suối.","en":"Four-step flow: Rubbish in stream, Fish return, Water gets dirty, Clean up rubbish."}}),
        q("s3-uw-save-tt4", "s3-use-wisely", 2,
          {"vi":"Chơi trò trồng cây trên máy thấy rừng mọc xanh ngay, bạn Khoa bảo ngoài đời chặt nhiều cây rồi trồng lại là vài tuần có rừng mới. Khoa hiểu chưa đúng ở đâu?","en":"In a game, planted saplings grow into a forest instantly, so Khoa thinks real forests grow back in a few weeks after heavy cutting. What did Khoa miss?"},
          {"vi":"Ngoài đời cây non cần nhiều năm mới lớn thành rừng","en":"In real life saplings take many years to grow into a forest"},
          [{"vi":"Ngoài đời cây non trồng xuống sẽ không bao giờ lớn được","en":"In real life planted saplings can never grow into trees","loi":{"vi":"Phân biệt giữa việc cây không lớn được với việc cây cần bao lâu để lớn thành rừng.","en":"Distinguish between trees never growing and how long they take to grow."}},
            {"vi":"Khoa đúng vì chỉ cần tưới nước là rừng mọc trong vài tuần","en":"Khoa is right because watering makes a forest in a few weeks","loi":{"vi":"So sánh thời gian một cây xanh lớn ngoài đời thật với tốc độ bấm nút trong trò chơi.","en":"Compare how long a real tree takes to grow with pressing a button in a game."}},
            {"vi":"Rừng bị chặt hết sẽ tự mọc lại cây to ngay hôm sau","en":"Cut forests regrow big trees by themselves the next day","loi":{"vi":"Nghĩ tới một cây phượng hay cây xoài ngoài sân mất mấy năm mới cao to.","en":"Think how many years a real shade tree takes to grow tall."}}],
          {"vi":"Trò chơi tua nhanh cho dễ xem, còn ngoài đời cây non cần rất nhiều năm mới lớn thành rừng. Vì vậy phải khai thác hợp lí và tiết kiệm gỗ, giấy.","en":"Games speed up growth, but real saplings need many years to become a forest. That is why we must use wood and paper wisely."}),
        q("s3-uw-apply-tt3", "s3-use-wisely", 2,
          {"vi":"Mẹ thấy rổ rau cải mua hôm trước bắt đầu hơi héo vì lỡ mua nhiều. Để dùng hợp lí thực vật và tránh lặp lại, nhà bé nên làm hai việc nào?","en":"Mum notices yesterday's mustard greens starting to wilt because too much was bought. What two actions use plants wisely and prevent future waste?"},
          {"vi":"Nấu phần rau còn tươi hôm nay và lần sau mua vừa đủ","en":"Cook the fresh parts today and buy just enough next time"},
          [{"vi":"Vứt hết rổ rau đi rồi ra chợ mua bó rau mới thật to","en":"Throw the whole basket away and buy a huge fresh bunch","loi":{"vi":"Cách này vẫn bỏ phí phần rau còn dùng được. Tìm cách tận dụng rau và điều chỉnh lượng mua.","en":"This wastes usable vegetables. Find a way to use what is still fresh and buy less next time."}},
            {"vi":"Cất nguyên rổ rau héo thêm tuần nữa rồi mới đem nấu","en":"Keep the wilting greens another week before cooking them","loi":{"vi":"Nghĩ xem để thêm một tuần nữa thì rổ rau đó có còn tươi và ăn được không.","en":"Think whether those greens would still be fresh or edible a week later."}},
            {"vi":"Nấu hết hôm nay nhưng lần sau vẫn mua dư nhiều để sẵn","en":"Cook them today but keep buying extra next time just in case","loi":{"vi":"Đọc lại cả hai yêu cầu của đề: xử lí rổ rau hiện tại và cách tránh lặp lại lần sau.","en":"Check both parts of the question: using today's greens and avoiding waste next time."}}],
          {"vi":"Nấu phần rau còn tươi ngay hôm nay (phần già có thể cho gà ăn hoặc ủ phân) giúp không lãng phí, còn lần sau mua vừa đủ ăn.","en":"Cooking the fresh greens today avoids waste, and buying just enough next time prevents leftovers from wilting."}),
        q("s3-uw-apply-tt4", "s3-use-wisely", 0,
          {"vi":"Biểu đồ ghi số tờ giấy vở bị xé bỏ phí của lớp trong ba tuần (giả sử). Tuần 3 giảm được bao nhiêu tờ so với Tuần 1 và việc đó giúp ích gì?","en":"The chart shows wasted notebook sheets in class over three weeks. How many fewer sheets were wasted in Week 3 than Week 1, and how does this help?"},
          {"vi":"Giảm 8 tờ, giúp tiết kiệm giấy làm từ gỗ và bớt chặt cây","en":"8 fewer sheets, saving wood-based paper and cutting fewer trees"},
          [{"vi":"Giảm 4 tờ, giúp tiết kiệm giấy làm từ gỗ và bớt chặt cây","en":"4 fewer sheets, saving wood-based paper and cutting fewer trees","loi":{"vi":"Số này là chênh lệch của hai tuần sát nhau. Đọc lại chiều cao cột Tuần 1 và cột Tuần 3.","en":"That is the gap between two neighbouring weeks. Compare Week 1 and Week 3 bars."}},
            {"vi":"Giảm 16 tờ, giúp tiết kiệm giấy làm từ gỗ và bớt chặt cây","en":"16 fewer sheets, saving wood-based paper and cutting fewer trees","loi":{"vi":"Số này lớn hơn cả số tờ của Tuần 1. Thử lấy cột cao hơn so với cột thấp hơn.","en":"That number is bigger than Week 1 alone. Compare the taller bar with the shorter bar."}},
            {"vi":"Giảm 8 tờ, nhưng giấy làm từ nhựa nên không liên quan cây","en":"8 fewer sheets, though paper is made of plastic, not trees","loi":{"vi":"Số tờ giảm đã khớp, hãy kiểm tra lại vật liệu tự nhiên dùng để làm giấy vở.","en":"The sheet count matches, so check which natural resource is used to make paper."}}],
          {"vi":"Tuần 1 bỏ phí 12 tờ, Tuần 3 còn 4 tờ, giảm 12 − 4 = 8 tờ. Giấy vở làm từ gỗ cây nên tiết kiệm giấy giúp bớt chặt cây xanh.","en":"Week 1 wasted 12 sheets and Week 3 wasted 4, a drop of 12 − 4 = 8 sheets. Paper comes from tree wood, so saving paper saves trees."},
          {"loai":"cot","donVi":{"vi":"tờ giấy","en":"sheets"},"vach":2,"cot":[{"nhan":{"vi":"Tuần 1","en":"Week 1"},"so":12},{"nhan":{"vi":"Tuần 2","en":"Week 2"},"so":8},{"nhan":{"vi":"Tuần 3","en":"Week 3"},"so":4}],"alt":{"vi":"Biểu đồ số tờ giấy vở bị xé bỏ phí của lớp: Tuần 1 là 12 tờ, Tuần 2 là 8 tờ, Tuần 3 là 4 tờ.","en":"Bar chart of wasted notebook sheets: Week 1 is 12, Week 2 is 8, Week 3 is 4."}}),
        q("s3-hf-fit-tt3", "s3-helmet-fit", 3,
          {"vi":"Bảng ghi kết quả kiểm tra mũ bảo hiểm của ba bạn trước khi lên xe máy. Bạn nào đội đúng quy tắc và mũ của Bình dễ gây nguy hiểm gì?","en":"The table shows helmet checks for three kids before riding a motorbike. Who wore the helmet right, and what risk does Binh's fit create?"},
          {"vi":"An đội đúng; mũ Bình ngửa cao làm hở trán khi ngã","en":"An is right; Binh's high brim leaves the forehead exposed"},
          [{"vi":"Chi đội đúng; mũ Bình quá chặt nên gây đau cằm","en":"Chi is right; Binh's helmet is too tight on the chin","loi":{"vi":"Đối chiếu cả hai cột khe trán và khe cằm với quy tắc 2 ngón – 1 ngón.","en":"Match both the brow gap and chin gap columns against the 2-finger, 1-finger rule."}},
            {"vi":"Bình đội đúng; mũ Chi quá cao làm hở phần trán","en":"Binh is right; Chi's helmet sits too high on the forehead","loi":{"vi":"Đọc từng hàng trong bảng xem số ngón tay ở trán và dưới cằm của mỗi bạn là mấy.","en":"Read each row to check how many fingers fit above the brow and under the chin."}},
            {"vi":"An đội đúng; mũ Bình tụt xuống che kín hai mắt","en":"An is right; Binh's helmet drops down over both eyes","loi":{"vi":"Thử đặt 4 ngón tay lên trên chân mày để thấy vành mũ đang ngửa lên hay tụt xuống.","en":"Place 4 fingers above your eyebrows to see if the brim tilts high or low."}}],
          {"vi":"Quy tắc đúng là vành mũ cách chân mày 2 ngón tay và quai cằm vừa 1 ngón tay (An). Mũ Bình cách trán tới 4 ngón là bị ngửa cao, làm hở trán.","en":"The right fit is 2 fingers above the brow and 1 finger under the chin (An). Binh's 4-finger gap tilts the helmet back, exposing the forehead."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Kid"},{"vi":"Khe trán","en":"Brow gap"},{"vi":"Khe cằm","en":"Chin gap"}],"hang":[[{"vi":"An","en":"An"},{"vi":"2 ngón","en":"2 fingers"},{"vi":"1 ngón","en":"1 finger"}],[{"vi":"Bình","en":"Binh"},{"vi":"4 ngón","en":"4 fingers"},{"vi":"1 ngón","en":"1 finger"}],[{"vi":"Chi","en":"Chi"},{"vi":"2 ngón","en":"2 fingers"},{"vi":"3 ngón","en":"3 fingers"}]],"alt":{"vi":"Bảng kiểm tra đội mũ bảo hiểm: An khe trán 2 ngón, khe cằm 1 ngón; Bình 4 ngón và 1 ngón; Chi 2 ngón và 3 ngón.","en":"Helmet fit table: An 2-finger brow and 1-finger chin; Binh 4 and 1; Chi 2 and 3."}}),
        q("s3-hf-fit-tt4", "s3-helmet-fit", 1,
          {"vi":"Sơ đồ bốn bước đội mũ bảo hiểm có hai bước xếp chưa thuận. Nếu sửa lại cho đúng trình tự, việc nào phải làm ngay trước khi cài quai cằm?","en":"Two steps in this helmet routine are swapped. To fix the order, which step must come right before buckling the chin strap?"},
          {"vi":"Chỉnh vành mũ nằm ngang che trán vừa 2 ngón tay","en":"Level the brim across the forehead two fingers above brows"},
          [{"vi":"Lên xe ngồi trước rồi nhờ người lái chỉnh mũ sau","en":"Get on the bike first and adjust the helmet later","loi":{"vi":"Nghĩ xem khi xe đã chạy thì việc chỉnh mũ và cài quai có an toàn không.","en":"Think if adjusting a helmet and strap is safe after getting on the bike."}},
            {"vi":"Giữ nguyên thứ tự vì cài quai xong vẫn chỉnh vành dễ","en":"Keep the order since the brim moves easily after buckling","loi":{"vi":"Thử hình dung khi quai cằm đã siết gọn 1 ngón tay thì chỉnh vành mũ có còn khớp không.","en":"Imagine adjusting the brim after the chin strap is already snug to 1 finger."}},
            {"vi":"Chọn mũ rộng hơn một cỡ để khỏi cần chỉnh vành","en":"Pick one size larger so you do not need to adjust","loi":{"vi":"Đối chiếu lại hai điều kiện: cỡ mũ phải vừa đầu và trình tự chỉnh vành, cài quai.","en":"Check both rules: helmet size must fit snugly and brim comes before buckling."}}],
          {"vi":"Sau khi chọn mũ vừa vòng đầu, cần đặt vành mũ nằm ngang cách chân mày 2 ngón tay trước, rồi mới cài và siết quai cằm vừa 1 ngón tay.","en":"After picking the right size, level the brim 2 fingers above the eyebrows first, then buckle the chin strap to 1 finger."},
          {"loai":"day","o":[{"vi":"Chọn mũ vừa đầu","en":"Pick right size"},{"vi":"Cài quai dưới cằm","en":"Buckle chin strap"},{"vi":"Chỉnh vành ngang trán","en":"Level brow brim"},{"vi":"Lên xe ngồi gọn","en":"Get on bike"}],"alt":{"vi":"Sơ đồ bốn bước đội mũ: Chọn mũ vừa đầu, Cài quai dưới cằm, Chỉnh vành ngang trán, Lên xe ngồi gọn.","en":"Four-step helmet flow: Pick right size, Buckle chin strap, Level brow brim, Get on bike."}}),
        q("s3-hf-protect-tt3", "s3-helmet-fit", 1,
          {"vi":"Mũ bảo hiểm của Lâm có tem CR, mua chưa lâu, chưa rơi lần nào. Vậy mà vỏ nhựa đã giòn và bạc màu. Lâm nên sửa thói quen nào?","en":"Lam's helmet has a CR stamp, is not old and has never been dropped. Yet its plastic shell is already brittle and faded. Which habit should Lam change?"},
          {"vi":"Hay để mũ ngoài ban công nắng gắt","en":"Leaving the helmet on a balcony in strong sun"},
          [{"vi":"Hay cài quai cằm vừa khít một ngón tay","en":"Buckling the chin strap with room for one finger","loi":{"vi":"Thử nghĩ: cài quai có chạm gì tới vỏ nhựa bên ngoài không?","en":"Think: does buckling the strap do anything to the plastic shell?"}},
            {"vi":"Hay cất mũ trên kệ trong nhà, chỗ mát","en":"Keeping the helmet on a cool shelf indoors","loi":{"vi":"So một chiếc rổ nhựa để trong bếp với một chiếc để ngoài sân lâu ngày.","en":"Compare a plastic basket kept in the kitchen with one left in the yard for a long time."}},
            {"vi":"Hay chỉnh vành mũ trước khi cài quai","en":"Setting the brim before buckling the strap","loi":{"vi":"Việc này chỉ mất vài giây. Điều gì tác động lên vỏ mũ suốt nhiều giờ?","en":"That takes only a few seconds. What acts on the shell for many hours?"}}],
          {"vi":"Nắng gắt lâu ngày làm nhựa giòn và bạc màu. Mũ chưa rơi lần nào nên không phải do va đập. Lâm nên cất mũ ở chỗ mát trong nhà.","en":"Strong sun over many days makes plastic brittle and faded. The helmet was never dropped, so it is not from a knock. Lam should keep it in a cool place indoors."}),
        q("s3-hf-protect-tt4", "s3-helmet-fit", 3,
          {"vi":"Hãng mũ khuyên thay mũ sau 5 năm kể từ năm sản xuất. Chiếc mũ của Minh có hạn thay là năm 2028, dù bố mới mua năm 2025 (giả sử). Mũ sản xuất năm nào?","en":"The maker advises replacing a helmet 5 years after its manufacture year. Minh's helmet expires in 2028, though Dad bought it in 2025. What year was it made?"},
          {"vi":"Năm 2023","en":"Year 2023"},
          [{"vi":"Năm 2020","en":"Year 2020","loi":{"vi":"Số này tính ngược từ năm mua thay vì từ năm hạn thay. Thử cộng thêm 5 năm từ năm đó xem có ra 2028 không.","en":"This counts back from the buying year instead of the expiry year. Add 5 years to check if you reach 2028."}},
            {"vi":"Năm 2025","en":"Year 2025","loi":{"vi":"Đây là năm bố mua mũ. Thử cộng 5 năm vào 2025 xem có khớp hạn thay năm 2028 không.","en":"That is the year Dad bought it. Add 5 years to 2025 to see if it matches 2028."}},
            {"vi":"Năm 2033","en":"Year 2033","loi":{"vi":"Năm sản xuất phải có trước năm hết hạn. Thử kiểm tra xem năm này đứng trước hay sau 2028.","en":"The manufacture year must come before expiry. Check if this year is before or after 2028."}}],
          {"vi":"Hạn thay tính 5 năm từ năm sản xuất (không tính từ năm mua). Vì hạn thay là 2028 nên năm sản xuất là 2028 − 5 = 2023.","en":"Replacement is 5 years after the manufacture year, not the purchase year. Since expiry is 2028, it was made in 2028 − 5 = 2023."}),
        q("s3-hm-know-tt3", "s3-harmful", 0,
          {"vi":"Ở lớp, Bo hay hồi hộp và khó ngủ vào những ngày trong bảng có dấu X. Bo nên bỏ thứ nào trước để thử xem có ngủ ngon lại không?","en":"Bo feels jittery and cannot sleep on the days marked X in the table. Which thing should Bo stop first, to see if sleep gets better?"},
          {"vi":"Nước tăng lực uống buổi chiều","en":"The energy drink in the afternoon"},
          [{"vi":"Sữa ấm uống sau bữa tối","en":"The warm milk after dinner","loi":{"vi":"Tìm một ngày Bo uống sữa ấm và xem đêm đó Bo ngủ thế nào.","en":"Find a day when Bo drank warm milk. How did Bo sleep that night?"}},
            {"vi":"Nước cam uống lúc ăn sáng","en":"The orange juice at breakfast","loi":{"vi":"Che cột cuối lại, rồi đoán đêm khó ngủ chỉ bằng thứ đã uống. Đoán có trúng cả bốn ngày không?","en":"Cover the last column and guess the bad nights from the drinks. Are you right for all four days?"}},
            {"vi":"Cả ba thứ, vì thức uống nào cũng gây khó ngủ","en":"All three, because every drink keeps you awake","loi":{"vi":"Có ngày nào Bo vẫn uống mà ngủ ngon không?","en":"Is there a day when Bo had a drink and still slept well?"}}],
          {"vi":"Hai đêm khó ngủ đều là ngày Bo uống nước tăng lực. Những ngày uống sữa hay nước cam, Bo vẫn ngủ ngon. Nước tăng lực có chất kích thích, không hợp với trẻ em.","en":"Both bad nights came on days with an energy drink. On the days with milk or orange juice, Bo slept well. Energy drinks contain stimulants and are not for children."},
          {"loai":"bang","cot":[{"vi":"Ngày","en":"Day"},{"vi":"Đã uống","en":"Drank"},{"vi":"Khó ngủ","en":"Awake"}],"hang":[[{"vi":"Thứ 2","en":"Mon"},{"vi":"Sữa ấm","en":"Milk"},{"vi":"Không","en":"No"}],[{"vi":"Thứ 3","en":"Tue"},{"vi":"Tăng lực","en":"Energy"},{"vi":"X","en":"X"}],[{"vi":"Thứ 4","en":"Wed"},{"vi":"Nước cam","en":"Juice"},{"vi":"Không","en":"No"}],[{"vi":"Thứ 5","en":"Thu"},{"vi":"Tăng lực","en":"Energy"},{"vi":"X","en":"X"}]],"alt":{"vi":"Bảng bốn ngày của Bo: thứ 2 sữa ấm, không khó ngủ; thứ 3 nước tăng lực, dấu X; thứ 4 nước cam, không khó ngủ; thứ 5 nước tăng lực, dấu X.","en":"Bo's four days: Monday milk, slept well; Tuesday energy drink, X; Wednesday orange juice, slept well; Thursday energy drink, X."}}),
        q("s3-hm-know-tt4", "s3-harmful", 2,
          {"vi":"Thấy chai rượu trái cây có mùi thơm và vị ngọt như nước ép, bạn Minh bảo trẻ em uống thử một ngụm nhỏ sẽ không hại thần kinh. Nhận xét nào đúng?","en":"Seeing a sweet-smelling fruit wine bottle, Minh says a tiny sip will not harm a child's nervous system because it tastes sweet. Which comment is right?"},
          {"vi":"Minh sai vì rượu có hại cho thần kinh dù có vị ngọt","en":"Minh is wrong; alcohol harms the nervous system even if sweet"},
          [{"vi":"Minh đúng vì rượu có vị ngọt giống hệt nước cam ép","en":"Minh is right because sweet wine is just like orange juice","loi":{"vi":"Kiểm tra thành phần bên trong thay vì chỉ dựa vào mùi thơm hay vị ngọt của đồ uống.","en":"Check what is inside the drink instead of judging only by sweet taste."}},
            {"vi":"Minh đúng vì uống một ngụm nhỏ thì cơ thể trẻ không sao","en":"Minh is right because one tiny sip does not affect kids","loi":{"vi":"Đọc kĩ lời khuyên dành cho cơ thể trẻ em đang lớn trước rượu và bia.","en":"Check the rule for growing children regarding any amount of alcohol."}},
            {"vi":"Minh sai vì chỉ khi uống vào buổi tối rượu mới có hại","en":"Minh is wrong because alcohol is only harmful at night","loi":{"vi":"Suy nghĩ xem chất có hại cho thần kinh có phụ thuộc vào giờ uống sáng hay tối không.","en":"Think if a substance harmful to nerves depends on morning or evening."}}],
          {"vi":"Rượu, bia đều có hại cho cơ quan thần kinh của trẻ đang lớn, dù có vị ngọt trái cây hay chỉ uống một ngụm nhỏ cũng cần tránh hẳn.","en":"Alcohol harms a growing child's nervous system even when sweet-flavoured or in a tiny sip, so kids should avoid it completely."}),
        q("s3-hm-say-no-tt3", "s3-harmful", 2,
          {"vi":"Sơ đồ ba bước ứng xử khi gặp người lạ mời đồ uống ngoài cổng trường bị đảo hai bước đầu. Con cần thực hiện bước nào trước tiên?","en":"The first two steps for handling a stranger offering a drink outside school are swapped. Which step should you do first?"},
          {"vi":"Nói \"Không\" dứt khoát, không nhận đồ rồi mới đi ra xa","en":"Say No clearly without taking it, then move away"},
          [{"vi":"Cầm lấy lon nước cho lịch sự rồi chạy ra chỗ đông người","en":"Take the drink politely and then run to a crowded spot","loi":{"vi":"Kiểm tra xem có nên nhận đồ lạ vào tay trước khi rời đi không.","en":"Check whether you should ever accept an unfamiliar item in your hand."}},
            {"vi":"Giữ nguyên sơ đồ vì đi ra chỗ đông người xong mới nói không","en":"Keep the order because you say No after walking away","loi":{"vi":"Thử diễn lại tình huống: ngay lúc người đó chìa đồ ra, phản ứng đầu tiên là gì.","en":"Act out the moment the item is offered to see what must happen first."}},
            {"vi":"Chỉ cần lùi lại, không cần báo cho bố mẹ hay thầy cô","en":"Just step back and skip telling parents or teachers","loi":{"vi":"Đếm đủ ba bước an toàn để không bỏ sót việc báo người lớn tin cậy.","en":"Count all three safety steps so telling a trusted adult is not skipped."}}],
          {"vi":"Ba bước vàng đúng thứ tự là: nói \"Không\" dứt khoát và không nhận đồ, đi ngay ra chỗ đông người, rồi báo cho bố mẹ hoặc thầy cô.","en":"The right order is: say No firmly without taking the item, move to a crowded place, and tell a trusted adult."},
          {"loai":"day","o":[{"vi":"Đi ra chỗ đông người","en":"Move to crowd"},{"vi":"Nói \"Không\" dứt khoát","en":"Say No clearly"},{"vi":"Báo người lớn tin cậy","en":"Tell trusted adult"}],"alt":{"vi":"Sơ đồ ba bước ứng xử khi gặp người mời đồ lạ: Đi ra chỗ đông người, Nói Không dứt khoát, Báo người lớn tin cậy.","en":"Three-step safety flow: Move to crowd, Say No clearly, Tell trusted adult."}}),
        q("s3-hm-say-no-tt4", "s3-harmful", 0,
          {"vi":"Một anh lớp trên đưa cho Tí điếu thuốc lá điện tử, bảo: \"Thử đi, không thử là nhát!\" Câu nào vừa từ chối rõ vừa giúp Tí được an toàn?","en":"An older student holds out an e-cigarette and says, \"Try it, or you are a coward!\" Which reply clearly says no and also keeps Ti safe?"},
          {"vi":"\"Em không thử đâu!\", rồi đi tìm thầy cô","en":"\"No, I won't!\", then go and find a teacher"},
          [{"vi":"\"Để mai em thử nhé!\", rồi đi về lớp","en":"\"Maybe tomorrow!\", then go back to class","loi":{"vi":"Nghe câu này, ngày mai anh ấy sẽ làm gì?","en":"After hearing that, what will the older student do tomorrow?"}},
            {"vi":"\"Em không thử đâu!\", rồi giữ kín chuyện này","en":"\"No, I won't!\", then keep it a secret","loi":{"vi":"Từ chối rồi, nhưng nếu lần sau anh ấy lại mời bạn khác thì ai giúp?","en":"That says no. But who will help if this happens again to another child?"}},
            {"vi":"\"Em thử một hơi thôi!\", cho anh khỏi chê","en":"\"Just one puff!\", so nobody calls you names","loi":{"vi":"Một hơi thì khói có đi vào phổi không? Bị chê và bị hại, điều nào đáng lo hơn?","en":"Does one puff still go into your lungs? Which is worse: being teased or being harmed?"}}],
          {"vi":"Từ chối phải dứt khoát, rồi đi ra chỗ có người lớn và kể lại. Nói không với thứ có hại là dũng cảm, không phải nhát.","en":"Say no firmly, then go to a trusted adult and tell them. Saying no to something harmful is brave, not cowardly."}),
        q("s3-hm-apply-tt3", "s3-harmful", 3,
          {"vi":"Hai đồng hồ ghi giờ học tối liền mạch của bạn Hải nhiều đêm liền. Hải bảo học bài là việc tốt nên thức tới 11 giờ đêm vẫn tốt cho não. Nhận xét nào đúng?","en":"The clocks show Hai studying nonstop until 11:00 at night for many nights. Hai says studying is good, so staying up till 11:00 helps the brain. Which comment is right?"},
          {"vi":"Chưa đúng vì học bài cũng cần dừng đúng giờ để não nghỉ","en":"Not right; even studying must stop on time so the brain rests"},
          [{"vi":"Đúng vì chỉ chơi điện tử khuya mới hại thần kinh","en":"Right because only late gaming harms the nervous system","loi":{"vi":"Đếm số giờ Hải học liên tục và kiểm tra xem thức khuya tới 11 giờ có làm não mệt không.","en":"Count how many hours Hai studied nonstop and check if staying up till 11 tires the brain."}},
            {"vi":"Chưa đúng vì học sinh lớp 3 không nên học buổi tối","en":"Not right because third graders should never study at night","loi":{"vi":"Phân biệt giữa việc học buổi tối đúng giờ với việc thức quá khuya nhiều đêm liền.","en":"Tell apart studying at a reasonable evening hour from staying up too late."}},
            {"vi":"Đúng vì học liền 4 giờ giúp não quen làm việc không nghỉ","en":"Right because 4 nonstop hours train the brain never to rest","loi":{"vi":"So sánh thói quen học tới khuya với nhu cầu nghỉ ngơi của cơ quan thần kinh.","en":"Compare late nonstop study with the nervous system's need for rest."}}],
          {"vi":"Dù học bài là việc tốt, thức khuya tới 11 giờ đêm nhiều đêm liền làm não không được nghỉ đủ giấc, gây mệt mỏi và hại thần kinh.","en":"Even though studying is good, staying up until 11:00 at night for many nights keeps the brain from resting and harms the nervous system."},
          {"loai":"dong-ho","mat":[{"gio":7,"phut":0,"nhan":{"vi":"Bắt đầu (tối)","en":"Start (eve)"}},{"gio":11,"phut":0,"nhan":{"vi":"Vẫn học (đêm)","en":"Still study"}}],"alt":{"vi":"Hai đồng hồ buổi tối: Bắt đầu học lúc 7 giờ tối, vẫn ngồi học lúc 11 giờ đêm.","en":"Two evening clocks: Started studying at 7:00 evening, still studying at 11:00 night."}}),
        q("s3-hm-apply-tt4", "s3-harmful", 1,
          {"vi":"Tối nay Na còn một bài toán, muốn xem hoạt hình và cần ngủ lúc 9 giờ. Bây giờ là 7 giờ. Cách xếp nào giúp não được nghỉ tốt nhất?","en":"Tonight Na has one maths task left, wants to watch a cartoon and must sleep at 9:00. It is 7:00 now. Which plan gives the brain the best rest?"},
          {"vi":"Làm bài, xem một tập phim, tắt máy lúc 8 giờ","en":"Do the task, watch one episode, screen off at 8:00"},
          [{"vi":"Xem phim trước, để 9 giờ mới làm bài toán","en":"Watch first and start the maths at 9:00","loi":{"vi":"Ghi giờ ra giấy: theo cách này, mấy giờ Na mới được ngủ?","en":"Write the times down. With this plan, when does Na get to sleep?"}},
            {"vi":"Làm bài xong thì xem phim tới đúng 9 giờ","en":"Do the task, then watch until exactly 9:00","loi":{"vi":"Vừa tắt màn hình thì mắt và não đã sẵn sàng ngủ ngay chưa?","en":"Right after the screen goes off, are your eyes and brain ready to sleep?"}},
            {"vi":"Vừa xem phim vừa làm bài cho xong sớm","en":"Watch and do the maths together to finish early","loi":{"vi":"Thử vừa nghe kể chuyện vừa tính nhẩm. Con có làm đúng cả hai không?","en":"Try listening to a story while doing sums. Can you do both well?"}}],
          {"vi":"Làm việc cần tập trung trước, xem phim có giới hạn, rồi tắt màn hình sớm. Từ 8 giờ tới 9 giờ não dịu lại nên Na dễ ngủ đúng giờ.","en":"Do the thinking task first, keep the cartoon short, then turn the screen off early. From 8:00 to 9:00 the brain calms down, so Na falls asleep on time."}),
        q("s3-sr-length-tt3", "s3-school-route", 1,
          {"vi":"Hai đường từ nhà tới sân bóng dài bằng nhau (giả sử). Theo bảng, chặng còn thiếu của Đường dưới dài bao nhiêu mét?","en":"Both paths from home to the field have the same total length. Using the table, how long is the missing part of the Lower path?"},
          {"vi":"380 m","en":"380 m"},
          [{"vi":"280 m","en":"280 m","loi":{"vi":"Thử cộng số này với 350 m rồi so tổng vừa tìm với chiều dài Đường trên.","en":"Add this number to 350 m and compare the total with the Upper path."}},
            {"vi":"480 m","en":"480 m","loi":{"vi":"Đặt tính lại bước trừ có nhớ khi so tổng hai chặng Đường trên với 350 m.","en":"Recheck the borrowing step when comparing the Upper path total with 350 m."}},
            {"vi":"730 m","en":"730 m","loi":{"vi":"Đây mới là chiều dài cả Đường trên, chưa bỏ đi chặng đầu của Đường dưới.","en":"This is the whole Upper path, not just the missing part of the Lower path."}}],
          {"vi":"Đường trên dài 270 + 460 = 730 m. Vì hai đường bằng nhau nên chặng còn thiếu của Đường dưới dài 730 − 350 = 380 m.","en":"The Upper path is 270 + 460 = 730 m. Since both paths match, the missing part is 730 − 350 = 380 m."},
          {"loai":"bang","cot":[{"vi":"Đường","en":"Path"},{"vi":"Chặng 1","en":"Part 1"},{"vi":"Chặng 2","en":"Part 2"}],"hang":[[{"vi":"Trên","en":"Upper"},{"vi":"270 m","en":"270 m"},{"vi":"460 m","en":"460 m"}],[{"vi":"Dưới","en":"Lower"},{"vi":"350 m","en":"350 m"},{"vi":"? m","en":"? m"}]],"alt":{"vi":"Bảng hai đường: Đường trên có chặng 1 dài 270 m, chặng 2 dài 460 m; Đường dưới có chặng 1 dài 350 m, chặng 2 chưa biết.","en":"Two paths: Upper path, part 1 is 270 m and part 2 is 460 m; Lower path, part 1 is 350 m and part 2 is unknown."}}),
        q("s3-sr-length-tt4", "s3-school-route", 3,
          {"vi":"Đường từ nhà tới nhà sách gồm hai chặng như hình (giả sử). Bạn Minh bảo đường đó ngắn hơn 1 km. Nhận xét nào đúng?","en":"The path to the bookstore has two parts as shown. Minh says the path is shorter than 1 km. Which comment is right?"},
          {"vi":"Minh sai vì đường này dài hơn 1 km là 130 m","en":"Minh is wrong because the path is 130 m longer than 1 km"},
          [{"vi":"Minh đúng vì đường này ngắn hơn 1 km là 130 m","en":"Minh is right because the path is 130 m shorter than 1 km","loi":{"vi":"Đổi 1 km ra mét rồi đặt cạnh tổng hai chặng trên hình xem số nào lớn hơn.","en":"Convert 1 km to metres and compare it with the sum of the two parts."}},
            {"vi":"Minh sai vì đường này dài hơn 1 km là 30 m","en":"Minh is wrong because the path is 30 m longer than 1 km","loi":{"vi":"Đặt tính cộng hàng chục của 450 và 680 rồi kiểm tra phần nhớ sang hàng trăm.","en":"Check the carry from the tens place when adding 450 and 680."}},
            {"vi":"Minh sai vì đường này dài hơn 1 km là 230 m","en":"Minh is wrong because the path is 230 m longer than 1 km","loi":{"vi":"Thử lấy 1 000 m cộng với phần chênh lệch này rồi so lại với 450 m và 680 m.","en":"Add this difference to 1 000 m and check if it matches 450 m plus 680 m."}}],
          {"vi":"Tổng đường đi là 450 + 680 = 1 130 m. Đổi 1 km = 1 000 m, nên đường này dài hơn 1 km là 1 130 − 1 000 = 130 m.","en":"The total path is 450 + 680 = 1 130 m. Since 1 km = 1 000 m, it is 1 130 − 1 000 = 130 m longer."},
          {"loai":"duong","duong":[{"ten":{"vi":"Qua bưu điện","en":"Via post office"},"chang":[{"vi":"450 m","en":"450 m"},{"vi":"680 m","en":"680 m"}]}],"alt":{"vi":"Đường qua bưu điện tới nhà sách gồm hai chặng nối tiếp nhau: 450 m và 680 m.","en":"Path via the post office to the bookstore has two parts: 450 m and 680 m."}}),
        q("s3-sr-safe-tt3", "s3-school-route", 0,
          {"vi":"Lối B ngắn hơn nhưng chưa an toàn bằng Lối A. Theo bảng, cần làm thêm hai thứ nào thì Lối B mới có đủ như Lối A?","en":"Path B is shorter but not as safe as Path A. From the table, which two things must be added so that Path B has everything Path A has?"},
          {"vi":"Vỉa hè và đèn tín hiệu","en":"A pavement and traffic lights"},
          [{"vi":"Vỉa hè và vạch qua đường","en":"A pavement and a crossing","loi":{"vi":"Đặt tay lên cột Lối B rồi đọc từ trên xuống. Thứ nào Lối B có sẵn rồi?","en":"Read down the Path B column. Which thing does Path B already have?"}},
            {"vi":"Vạch qua đường và đèn tín hiệu","en":"A crossing and traffic lights","loi":{"vi":"Nếu chỉ làm hai thứ này, bé đi dọc Lối B sẽ đi ở chỗ nào?","en":"If only these two were added, where would you walk along Path B?"}},
            {"vi":"Chỉ cần thêm vỉa hè là đủ","en":"Only a pavement is needed","loi":{"vi":"Làm xong rồi so lại từng hàng của hai lối. Đã giống nhau hết chưa?","en":"After adding it, compare the two paths row by row. Are they all the same now?"}}],
          {"vi":"Lối A có cả ba thứ. Lối B mới có vạch qua đường, nên cần thêm vỉa hè để đi bộ và đèn tín hiệu để qua đường.","en":"Path A has all three things. Path B only has a crossing, so it needs a pavement to walk on and lights for crossing."},
          {"loai":"bang","cot":[{"vi":"Thứ cần có","en":"Feature"},{"vi":"Lối A","en":"Path A"},{"vi":"Lối B","en":"Path B"}],"hang":[[{"vi":"Vỉa hè","en":"Pavement"},{"vi":"Có","en":"Yes"},{"vi":"Không","en":"No"}],[{"vi":"Vạch kẻ","en":"Crossing"},{"vi":"Có","en":"Yes"},{"vi":"Có","en":"Yes"}],[{"vi":"Đèn","en":"Lights"},{"vi":"Có","en":"Yes"},{"vi":"Không","en":"No"}]],"alt":{"vi":"Bảng hai lối đi. Lối A: có vỉa hè, có vạch kẻ, có đèn. Lối B: không vỉa hè, có vạch kẻ, không đèn.","en":"Two paths. Path A: pavement, crossing and lights. Path B: no pavement, a crossing, no lights."}}),
        q("s3-sr-safe-tt4", "s3-school-route", 2,
          {"vi":"Bé cần chọn lối đi bộ ra thư viện vừa có vỉa hè vừa dài không quá 900 m (giả sử). Dựa vào bảng, bé chọn lối nào?","en":"You need a walking path to the library that has a pavement and is no longer than 900 m. Which path fits both?"},
          {"vi":"Lối 2 vì có vỉa hè và dài 840 m","en":"Path 2 because it has a pavement and is 840 m"},
          [{"vi":"Lối 4 vì dài 690 m là ngắn nhất trong bảng","en":"Path 4 because 690 m is the shortest in the table","loi":{"vi":"Kiểm tra lại cả hai điều kiện của đề: độ dài không quá 900 m và có vỉa hè.","en":"Check both rules in the question: no longer than 900 m and having a pavement."}},
            {"vi":"Lối 3 vì có vỉa hè rộng để đi bộ an toàn","en":"Path 3 because it has a pavement for safe walking","loi":{"vi":"So chiều dài của lối này với mức 900 m mà đề yêu cầu.","en":"Compare this path's length with the 900 m limit in the question."}},
            {"vi":"Lối 1 vì dài 750 m nằm dưới mức 900 m","en":"Path 1 because 750 m is under the 900 m limit","loi":{"vi":"Độ dài đã thoả mãn, hãy nhìn sang cột bên cạnh xem lối này có vỉa hè không.","en":"The length fits, so check the next column to see if it has a pavement."}}],
          {"vi":"Lối 1 và Lối 4 không có vỉa hè. Lối 3 có vỉa hè nhưng dài 980 m, quá 900 m. Chỉ có Lối 2 (840 m, có vỉa hè) đạt cả hai điều kiện.","en":"Paths 1 and 4 lack pavements. Path 3 is 980 m, over 900 m. Only Path 2 (840 m, with pavement) meets both rules."},
          {"loai":"bang","cot":[{"vi":"Lối","en":"Path"},{"vi":"Dài","en":"Len"},{"vi":"Vỉa hè","en":"Walk"}],"hang":[[{"vi":"Lối 1","en":"Path 1"},{"vi":"750 m","en":"750 m"},{"vi":"Không","en":"No"}],[{"vi":"Lối 2","en":"Path 2"},{"vi":"840 m","en":"840 m"},{"vi":"Có","en":"Yes"}],[{"vi":"Lối 3","en":"Path 3"},{"vi":"980 m","en":"980 m"},{"vi":"Có","en":"Yes"}],[{"vi":"Lối 4","en":"Path 4"},{"vi":"690 m","en":"690 m"},{"vi":"Không","en":"No"}]],"alt":{"vi":"Bảng bốn lối ra thư viện: Lối 1 dài 750 m không vỉa hè; Lối 2 dài 840 m có vỉa hè; Lối 3 dài 980 m có vỉa hè; Lối 4 dài 690 m không vỉa hè.","en":"Table of four library paths: Path 1 is 750 m no pavement; Path 2 is 840 m pavement; Path 3 is 980 m pavement; Path 4 is 690 m no pavement."}})
      ]
    },
    {
      id: "tnxh3-hb-phuong-huong-bong-nang", title: {"vi":"TNXH 3 · Hai bước: phương hướng, bóng nắng và ban ngày","en":"Science 3 · Two steps: directions, shadows and daylight"}, goal: GOAL,
      levels: [
        lv("s3-dr-four", "Bốn phương chính và phương Mặt Trời mọc, lặn", "The four directions and where the Sun rises and sets"),
        lv("s3-dr-map", "Xác định phương trên sơ đồ và bằng la bàn", "Finding directions on a map and with a compass"),
        lv("s3-dr-apply", "Dùng Mặt Trời và sơ đồ để chỉ phương ngoài đời", "Using the Sun and maps to point directions outdoors"),
        lv("s3-ss-shadow", "Hướng của bóng nắng", "Which way shadows point"),
        lv("s3-ss-clock", "Giờ và độ dài bóng", "Time and shadow length"),
        lv("s3-dl-time", "Độ dài ban ngày", "How long daytime lasts"),
        lv("s3-dl-season", "Ngày dài, ngày ngắn theo mùa", "Long and short days by season")
      ],
      questions: [
        q("s3-dr-four-tt3", "s3-directions", 2,
          {"vi":"Bé đang nhìn về phương bắc. Bé quay sang phải một lần, rồi quay sang phải thêm một lần nữa. Mỗi lần quay đúng một góc vuông. Giờ bé nhìn về phương nào?","en":"You are facing north. You turn right once, then turn right once more. Each turn is exactly one right angle. Which direction are you facing now?"},
          {"vi":"Phương nam","en":"South"},
          [{"vi":"Phương đông","en":"East","loi":{"vi":"Đứng lên làm thử. Phương này là sau lần quay thứ mấy?","en":"Stand up and try it. After which turn do you face this way?"}},
            {"vi":"Phương tây","en":"West","loi":{"vi":"Vẽ dấu cộng, ghi bắc ở trên. Quay sang phải thì đi theo chiều kim đồng hồ hay ngược lại?","en":"Draw a cross with north at the top. Does turning right go clockwise or the other way?"}},
            {"vi":"Phương bắc","en":"North","loi":{"vi":"Muốn nhìn lại đúng hướng cũ thì phải quay mấy góc vuông?","en":"How many right angles do you need to face the same way again?"}}],
          {"vi":"Đang nhìn bắc, quay phải một góc vuông thì nhìn đông. Quay phải thêm một góc vuông nữa thì nhìn nam, tức là ngược hẳn với lúc đầu.","en":"From north, one right turn makes you face east. One more right turn makes you face south, the opposite of where you started."}),
        q("s3-dr-four-tt4", "s3-directions", 0,
          {"vi":"Đứng ngoài sân buổi sáng, bạn Tùng quay lưng về phía Mặt Trời mọc rồi bảo bên tay phải mình là phương đông. Nhận xét nào đúng?","en":"Standing outside in the morning, Tung stands with the rising Sun behind and says, \"My right hand points east\". Which comment is right?"},
          {"vi":"Tùng sai vì quay lưng về đông thì tay phải là phương bắc","en":"Tung is wrong; with east behind, the right hand is north"},
          [{"vi":"Tùng đúng vì lúc nào tay phải cũng luôn chỉ phương đông","en":"Tung is right because the right hand always points east","loi":{"vi":"Đứng quay mặt về tây (lưng về đông) rồi kiểm tra xem hai tay lúc đó chỉ hai phương nào.","en":"Face west with east behind you and check which directions your two hands point."}},
            {"vi":"Tùng sai vì quay lưng về đông thì tay phải là phương nam","en":"Tung is wrong; with east behind, the right hand is south","loi":{"vi":"Vẽ dấu cộng 4 phương Bắc–Nam–Đông–Tây lên giấy, xoay giấy theo hướng mặt Tùng nhìn về tây.","en":"Draw a compass cross and turn it so you face west to check your right side."}},
            {"vi":"Tùng sai vì buổi sáng Mặt Trời mọc ở phía bắc","en":"Tung is wrong because the Sun rises in the north","loi":{"vi":"Kiểm tra lại buổi sáng Mặt Trời mọc ở phương nào trong bốn phương chính.","en":"Check which of the four main directions the Sun rises in each morning."}}],
          {"vi":"Mặt Trời mọc ở phương đông. Tùng quay lưng về đông tức đang nhìn về tây; khi nhìn về tây thì tay phải là phương bắc, tay trái là phương nam.","en":"The Sun rises in the east. With east behind him, Tung faces west, so his right hand points north and his left points south."}),
        q("s3-dr-map-tt3", "s3-directions", 3,
          {"vi":"Sơ đồ sân trường đặt phía bắc ở trên. Bé đang đứng ở phòng Y tế và đi thẳng về phía tây sang Nhà xe, bé sẽ đi ngang qua đâu ở giữa?","en":"This school map has north at the top. Standing at the Clinic and walking straight west to Bikes, what place do you pass in the middle?"},
          {"vi":"Sân cờ vì đi từ phải sang trái sơ đồ là về phía tây","en":"The Yard because moving right to left on the map goes west"},
          [{"vi":"Thư viện vì đi lên phía trên sơ đồ là về phía tây","en":"The Library because moving up on the map goes west","loi":{"vi":"Đặt ngón tay ở phòng Y tế trên sơ đồ rồi đối chiếu bốn phương trên–dưới–trái–phải.","en":"Put your finger on the Clinic and match north, south, east, and west on the map."}},
            {"vi":"Cổng trường vì đi xuống phía dưới là về phía tây","en":"The Gate because moving down on the map goes west","loi":{"vi":"Nhớ trên sơ đồ Bắc ở trên thì bên nào là Đông, bên nào là Tây rồi lần theo hàng ngang.","en":"With north at the top, check which side is west and trace across the map."}},
            {"vi":"Lớp học vì từ Y tế đi lên trên sẽ tới Nhà xe","en":"Class because going up from Clinic leads to Bikes","loi":{"vi":"Tìm ô Y tế và ô Nhà xe trên sơ đồ rồi xem ô nào nằm chính giữa hai ô đó.","en":"Locate Clinic and Bikes on the grid and see which square lies between them."}}],
          {"vi":"Trên sơ đồ có Bắc ở trên thì Tây ở bên trái. Từ phòng Y tế (bên phải) đi sang Nhà xe (bên trái) theo hàng giữa sẽ đi ngang qua Sân cờ.","en":"With north at the top, west is to the left. Walking left from Clinic to Bikes along the middle row passes through the Yard."},
          {"loai":"bang","cot":[{"vi":"Trái","en":"Left"},{"vi":"Giữa","en":"Centre"},{"vi":"Phải","en":"Right"}],"hang":[[{"vi":"Vườn","en":"Garden"},{"vi":"Thư viện","en":"Library"},{"vi":"Lớp học","en":"Class"}],[{"vi":"Nhà xe","en":"Bikes"},{"vi":"Sân cờ","en":"Yard"},{"vi":"Y tế","en":"Clinic"}],[{"vi":"Bồn hoa","en":"Flowers"},{"vi":"Cổng","en":"Gate"},{"vi":"Nhà ăn","en":"Canteen"}]],"alt":{"vi":"Sơ đồ trường (Bắc ở trên): hàng trên Vườn, Thư viện, Lớp học; hàng giữa Nhà xe, Sân cờ, Y tế; hàng dưới Bồn hoa, Cổng, Nhà ăn.","en":"School map (North up): top row Garden, Library, Class; middle Bikes, Yard, Clinic; bottom Flowers, Gate, Canteen."}}),
        q("s3-dr-map-tt4", "s3-directions", 1,
          {"vi":"Sáng sớm trời nhiều mây mù che kín bầu trời nên không thấy Mặt Trời. Cách nào giúp bé tìm đúng phương đông ngoài sân lúc đó?","en":"Thick morning clouds hide the Sun completely. Which method lets you find east outdoors right then?"},
          {"vi":"Đặt la bàn ngang, quay mặt theo kim đỏ rồi nhìn tay phải","en":"Hold a compass flat, face the red needle, and look right"},
          [{"vi":"Đặt la bàn ngang, quay mặt theo kim đỏ rồi nhìn tay trái","en":"Hold a compass flat, face the red needle, and look left","loi":{"vi":"Khi mặt quay về phương bắc theo đầu kim đỏ, thử giơ tay xem bên nào là đông, bên nào là tây.","en":"Facing north along the red needle, check which hand points east and which points west."}},
            {"vi":"Nhìn đồng hồ đeo tay rồi xoay mặt về phía cổng sân","en":"Check a wristwatch and face toward the yard gate","loi":{"vi":"Thử nghĩ xem đồng hồ đeo tay hay cổng sân có chỉ cố định một phương không.","en":"Think whether a watch or a yard gate always points to one fixed direction."}},
            {"vi":"Đặt la bàn ngang, đầu kim đỏ chỉ đâu thì đó là phương đông","en":"Hold a compass flat; wherever the red needle points is east","loi":{"vi":"Kiểm tra lại đầu kim màu đỏ của la bàn luôn chỉ phương nào trong bốn phương chính.","en":"Check which of the four main directions the red compass needle always points to."}}],
          {"vi":"Trời nhiều mây không thấy Mặt Trời thì dùng la bàn. Đầu kim đỏ chỉ phương bắc; quay mặt về bắc thì bên tay phải chính là phương đông.","en":"When clouds hide the Sun, use a compass. The red needle points north; facing north puts east on your right."}),
        q("s3-dr-apply-tt3", "s3-directions", 1,
          {"vi":"Cửa chính một ngôi nhà quay về phương nam. Sáng sớm, bé bước ra cửa và nhìn thẳng ra sân trước. Mặt Trời mọc nằm ở bên tay nào của bé?","en":"A house's front door faces south. Early in the morning, you step out looking straight ahead into the yard. Which side is the rising Sun on?"},
          {"vi":"Bên tay trái vì nhìn về nam thì tay trái là phương đông","en":"Your left side because facing south puts east on your left"},
          [{"vi":"Bên tay phải vì buổi sáng Mặt Trời luôn ở bên tay phải","en":"Your right side because the morning Sun is always on the right","loi":{"vi":"Thử đứng quay mặt về bắc rồi quay ngược lại về nam xem tay nào chỉ đông.","en":"Face north and then turn around to face south to see which hand points east."}},
            {"vi":"Ngay trước mặt vì Mặt Trời mọc ở phương nam","en":"Straight ahead because the Sun rises in the south","loi":{"vi":"Kiểm tra lại phương Mặt Trời mọc buổi sáng là đông hay nam.","en":"Check whether the morning Sun rises in the east or the south."}},
            {"vi":"Ngay sau lưng vì sau lưng khi nhìn về nam là phương đông","en":"Right behind you because behind south is east","loi":{"vi":"Đối chiếu cặp phương đối diện nhau: đối diện với phương nam là phương nào.","en":"Match opposite directions: check which direction is directly opposite south."}}],
          {"vi":"Khi nhìn về phương nam thì sau lưng là bắc, tay phải là tây và tay trái là đông. Vì Mặt Trời mọc ở phương đông nên nó nằm bên tay trái bé.","en":"Facing south puts north behind you, west on your right, and east on your left. Since the Sun rises in the east, it is on your left."}),
        q("s3-dr-apply-tt4", "s3-directions", 3,
          {"vi":"Sơ đồ bốn bước dùng la bàn tìm phương tây có một bước làm sai khiến kim bị kẹt. Cần sửa lại thế nào cho đúng?","en":"One step in this four-step compass guide sticks the needle. How should it be fixed?"},
          {"vi":"Đặt la bàn nằm ngang phẳng để kim quay tự do","en":"Hold the compass flat and level so the needle spins freely"},
          [{"vi":"Đọc ngay khi kim đang lắc cho nhanh, không cần chờ","en":"Read while the needle is still swinging to save time","loi":{"vi":"Nghĩ xem khi kim la bàn chưa đứng yên thì có đọc chính xác phương bắc được không.","en":"Think whether a swinging needle can point accurately to north."}},
            {"vi":"Nhìn sang tay phải để tìm phương tây khi mặt hướng Bắc","en":"Look to your right to find west while facing north","loi":{"vi":"Đứng quay mặt về bắc rồi kiểm tra tay trái và tay phải chỉ hai phương nào.","en":"Face north and check which side is west and which side is east."}},
            {"vi":"Xoay vỏ la bàn tới khi kim đỏ chỉ về phương tây","en":"Turn the case until the red needle points west","loi":{"vi":"Kiểm tra lại đầu kim màu đỏ của la bàn có tự quay sang chỉ phương tây không.","en":"Check whether the red compass needle ever points west on its own."}}],
          {"vi":"Phải giữ la bàn nằm ngang phẳng để kim quay tự do không bị cạ kẹt, chờ kim đứng yên chỉ Bắc, quay mặt về Bắc rồi nhìn sang tay trái là Tây.","en":"Keep the compass flat so the needle moves freely, wait for it to settle on north, face north, and look left for west."},
          {"loai":"day","o":[{"vi":"Nghiêng la bàn sang trái","en":"Tilt compass left"},{"vi":"Chờ kim đứng yên","en":"Wait for needle"},{"vi":"Xoay mặt về Bắc","en":"Face north"},{"vi":"Nhìn tay trái tìm Tây","en":"Look left for west"}],"alt":{"vi":"Sơ đồ bốn bước dùng la bàn tìm phương tây: Nghiêng la bàn sang trái, Chờ kim đứng yên, Xoay mặt về Bắc, Nhìn tay trái tìm Tây.","en":"Four-step compass flow: Tilt compass left, Wait for needle, Face north, Look left for west."}}),
        q("s3-ss-shadow-tt3", "s3-sun-shadow", 0,
          {"vi":"Lúc 9 giờ sáng như đồng hồ, bé đứng giữa sân nắng và thấy bóng mình đổ về phía tay trái. Lúc đó mặt bé quay về hướng nào?","en":"At 9:00 in the morning as shown, you stand in a sunny yard and your shadow falls to your left. Which direction are you facing?"},
          {"vi":"Hướng bắc","en":"North"},
          [{"vi":"Hướng nam","en":"South","loi":{"vi":"Thử dang hai tay tưởng tượng mặt quay về hướng đó xem phía đông ở tay nào.","en":"Imagine facing that direction and check which hand points east."}},
            {"vi":"Hướng đông","en":"East","loi":{"vi":"Nếu mặt quay về phía mặt trời mọc buổi sáng thì bóng sẽ đổ ở phía sau hay bên trái?","en":"If you face the morning sun, would your shadow fall behind you or to your left?"}},
            {"vi":"Hướng tây","en":"West","loi":{"vi":"Buổi sáng bóng đổ về hướng tây. Nếu mặt quay hướng tây thì bóng nằm ngay trước mặt.","en":"Morning shadows point west. Facing west puts your shadow right in front of you."}}],
          {"vi":"Lúc 9 giờ sáng mặt trời ở hướng đông nên bóng đổ về hướng tây. Khi mặt quay hướng bắc thì tay phải là hướng đông, tay trái là hướng tây.","en":"At 9:00 AM the Sun is east, so shadows point west. Facing north puts east on your right and west on your left."},
          {"loai":"dong-ho","mat":[{"gio":9,"phut":0,"nhan":{"vi":"Buổi sáng","en":"Morning"}}],"alt":{"vi":"Đồng hồ chỉ 9 giờ sáng.","en":"Clock showing 9:00 in the morning."}}),
        q("s3-ss-shadow-tt4", "s3-sun-shadow", 2,
          {"vi":"Muốn biết bóng thay đổi dài ngắn ra sao từ sáng đến trưa, Thảo đo bóng cột cờ cao 4 m lúc 8 giờ, rồi đo bóng ghế đá cao 1 m lúc 12 giờ. Cách làm sai ở đâu?","en":"To see how shadows change from morning to noon, Thao measures a 4 m flagpole's shadow at 8:00 AM and a 1 m bench's shadow at noon. What is wrong?"},
          {"vi":"Đổi sang vật khác cao không bằng nhau nên không so sánh được","en":"Switching to a different-height object makes the test unfair"},
          [{"vi":"Đo lúc 8 giờ sáng và 12 giờ trưa là hai mốc quá gần","en":"Measuring at 8:00 AM and noon is too close in time","loi":{"vi":"Kiểm tra xem ngoài thời điểm đo, Thảo còn thay đổi thứ gì nữa giữa hai lần đo.","en":"Check what else Thao changed between the two measurements besides the time."}},
            {"vi":"Phải đo hai lần ở hai sân khác nhau thì mới so được","en":"The two shadows must be measured in two different yards","loi":{"vi":"Đổi thêm sân thì có thêm một điều khác nhau nữa. So như vậy dễ hơn hay khó hơn?","en":"A new yard adds one more difference. Does that make comparing easier or harder?"}},
            {"vi":"Phải đo bằng bước chân thay cho thước thì mới đúng","en":"The shadow must be measured in steps, not with a ruler","loi":{"vi":"Thử đo một cái bàn bằng gang tay rồi bằng thước. Cách nào cho số rõ hơn?","en":"Measure a table with your hand, then with a ruler. Which gives a clearer number?"}}],
          {"vi":"Muốn so độ dài bóng theo giờ trong ngày, phải đo bóng của cùng một vật cố định (chỉ đo cột cờ). Đổi sang ghế đá thấp hơn làm phép thử không công bằng.","en":"To compare shadow length over time, measure the same fixed object. Switching to a shorter bench makes the comparison unfair."}),
        q("s3-ss-clock-tt3", "s3-sun-shadow", 2,
          {"vi":"Biểu đồ ghi độ dài bóng một cái cọc lúc 8 giờ, 12 giờ và 15 giờ cùng ngày (giả sử) nhưng quên ghi giờ. Lúc B là mấy giờ và ngắn hơn Lúc C mấy cm?","en":"The chart shows a stick's shadow at 8:00 AM, noon, and 3:00 PM, without hour labels. What time is Time B, and how much shorter is it than Time C?"},
          {"vi":"12 giờ trưa, ngắn hơn 60 cm","en":"12:00 noon, 60 cm shorter"},
          [{"vi":"12 giờ trưa, ngắn hơn 90 cm","en":"12:00 noon, 90 cm shorter","loi":{"vi":"Giờ đã khớp bóng ngắn nhất, hãy đọc lại đúng hai cột Lúc B và Lúc C rồi so sánh.","en":"The hour matches the shortest shadow, so recheck the heights of Time B and Time C."}},
            {"vi":"8 giờ sáng, ngắn hơn 60 cm","en":"8:00 AM, 60 cm shorter","loi":{"vi":"Chênh lệch cm đã khớp, hãy kiểm tra xem buổi nào trong ngày bóng cọc ngắn nhất.","en":"The cm difference matches, so check which time of day gives the shortest shadow."}},
            {"vi":"15 giờ chiều, ngắn hơn 60 cm","en":"3:00 PM, 60 cm shorter","loi":{"vi":"Lúc mặt trời lên cao nhất trên đầu thì bóng dài hay ngắn nhất? Thử ghép lại ba giờ.","en":"When the Sun is highest overhead, is the shadow longest or shortest? Match the three times."}}],
          {"vi":"Giữa trưa (12 giờ) mặt trời lên cao nhất nên bóng ngắn nhất, ứng với Lúc B (30 cm). Lúc B ngắn hơn Lúc C là 90 − 30 = 60 cm.","en":"At noon the Sun is highest so the shadow is shortest, matching Time B (30 cm). Time B is 90 − 30 = 60 cm shorter than Time C."},
          {"loai":"cot","donVi":{"vi":"cm","en":"cm"},"vach":15,"cot":[{"nhan":{"vi":"Lúc A","en":"Time A"},"so":120},{"nhan":{"vi":"Lúc B","en":"Time B"},"so":30},{"nhan":{"vi":"Lúc C","en":"Time C"},"so":90}],"alt":{"vi":"Biểu đồ độ dài bóng cái cọc: Lúc A là 120 cm, Lúc B là 30 cm, Lúc C là 90 cm.","en":"Bar chart of stick shadow lengths: Time A is 120 cm, Time B is 30 cm, Time C is 90 cm."}}),
        q("s3-ss-clock-tt4", "s3-sun-shadow", 0,
          {"vi":"Lúc 15 giờ chiều, bóng cột cờ đổ về hướng đông dài 85 cm (giả sử). Châu bảo tới 16 giờ chiều bóng vẫn hướng đông nhưng dài hơn 85 cm. Nhận xét nào đúng?","en":"At 3:00 PM, a flagpole's shadow points east and is 85 cm long. Chau says at 4:00 PM it will still point east and be longer than 85 cm. Which comment is right?"},
          {"vi":"Châu đúng vì chiều muộn mặt trời xuống thấp hơn nên bóng dài ra","en":"Chau is right because the Sun gets lower in late afternoon"},
          [{"vi":"Châu sai vì tới 16 giờ chiều bóng cột cờ đổi sang hướng tây","en":"Chau is wrong because at 4:00 PM the shadow switches to west","loi":{"vi":"Buổi chiều mặt trời ở phía nào? Bóng luôn đổ về phía ngược lại với mặt trời.","en":"Which side is the Sun on in the afternoon? Shadows point to the opposite side."}},
            {"vi":"Châu sai vì từ 15 giờ sang 16 giờ bóng sẽ ngắn đi","en":"Chau is wrong because from 3:00 PM to 4:00 PM the shadow gets shorter","loi":{"vi":"Từ trưa tới chiều muộn, mặt trời lên cao hơn hay xuống thấp dần về phía tây?","en":"From noon to late afternoon, does the Sun rise higher or move lower toward the west?"}},
            {"vi":"Châu sai vì cả buổi chiều bóng cột cờ luôn giữ nguyên 85 cm","en":"Chau is wrong because the shadow stays at 85 cm all afternoon","loi":{"vi":"Mặt trời có đứng yên một chỗ từ 15 giờ tới 16 giờ không? Hãy liên hệ với độ dài bóng.","en":"Does the Sun stay in one spot from 3:00 PM to 4:00 PM? Link that to shadow length."}}],
          {"vi":"Buổi chiều mặt trời ở hướng tây và xuống thấp dần, nên bóng vẫn đổ về hướng đông và từ 15 giờ sang 16 giờ sẽ dài hơn 85 cm.","en":"In the afternoon the Sun moves lower in the west, so the shadow keeps pointing east and grows longer than 85 cm by 4:00 PM."}),
        q("s3-dl-time-tt3", "s3-day-length", 3,
          {"vi":"Một ngày mùa hè ở miền Bắc, Mặt Trời mọc lúc giờ trên đồng hồ (buổi sáng) và ban ngày kéo dài 13 giờ 10 phút (giả sử). Hôm đó Mặt Trời lặn lúc mấy giờ?","en":"On a summer day in northern Vietnam, the Sun rises at the morning time shown and daylight lasts 13 hours 10 minutes. What time does the Sun set?"},
          {"vi":"18 giờ 40 phút","en":"18:40 (6:40 PM)"},
          [{"vi":"18 giờ 20 phút","en":"18:20 (6:20 PM)","loi":{"vi":"Phần giờ đã khớp, hãy cộng lại phần phút của 5 giờ 30 phút với 10 phút.","en":"The hour matches; add the minutes of 5:30 and 10 minutes again."}},
            {"vi":"17 giờ 40 phút","en":"17:40 (5:40 PM)","loi":{"vi":"Thử đếm từ 5 giờ 30 phút tới giờ này xem đã đủ 13 giờ 10 phút chưa.","en":"Count from 5:30 AM to this time to check if it equals 13 hours 10 minutes."}},
            {"vi":"19 giờ 40 phút","en":"19:40 (7:40 PM)","loi":{"vi":"Nhảy thêm đúng 13 giờ tròn từ 5 giờ 30 phút trước, rồi mới cộng tiếp 10 phút.","en":"Jump forward 13 full hours from 5:30 first, then add 10 minutes."}}],
          {"vi":"Từ 5 giờ 30 phút nhảy thêm 13 giờ là 18 giờ 30 phút. Cộng thêm 10 phút nữa được 18 giờ 40 phút.","en":"Jumping 13 hours from 5:30 reaches 18:30. Adding 10 more minutes gives 18:40."},
          {"loai":"dong-ho","mat":[{"gio":5,"phut":30,"nhan":{"vi":"Mặt Trời mọc (sáng)","en":"Sunrise (AM)"}}],"alt":{"vi":"Đồng hồ chỉ 5 giờ 30 phút sáng lúc Mặt Trời mọc.","en":"Clock showing 5:30 AM at sunrise."}}),
        q("s3-dl-time-tt4", "s3-day-length", 1,
          {"vi":"Một ngày mùa hè ở Hà Nội có ban ngày dài 13 giờ 20 phút (giả sử). Quân lấy 24 giờ trừ 13 giờ rồi giữ nguyên 20 phút và nói ban đêm dài 11 giờ 20 phút. Nhận xét nào đúng?","en":"A summer day in Hanoi has 13 hours 20 minutes of daylight. Quan subtracts 13 from 24 and keeps the 20 minutes, claiming night is 11 hours 20 minutes. Which comment is right?"},
          {"vi":"Quân sai vì ban đêm chỉ dài 10 giờ 40 phút","en":"Quan is wrong because night is 10 hours 40 minutes long"},
          [{"vi":"Quân đúng vì 24 trừ 13 bằng 11 và còn 20 phút","en":"Quan is right because 24 minus 13 is 11 with 20 minutes left","loi":{"vi":"Thử cộng 13 giờ 20 phút với 11 giờ 20 phút xem có ra đúng 24 giờ không.","en":"Add 13 hours 20 minutes and 11 hours 20 minutes to see if they total 24 hours."}},
            {"vi":"Quân sai vì ban đêm dài 11 giờ 40 phút","en":"Quan is wrong because night is 11 hours 40 minutes long","loi":{"vi":"Khi đổi 1 giờ thành 60 phút để trừ 20 phút, phần giờ còn lại là 23 giờ chứ không phải 24 giờ.","en":"When borrowing 1 hour as 60 minutes, the remaining hours become 23, not 24."}},
            {"vi":"Quân sai vì ban đêm dài 10 giờ 20 phút","en":"Quan is wrong because night is 10 hours 20 minutes long","loi":{"vi":"Thử cộng số giờ đêm này với 13 giờ 20 phút ban ngày xem tổng có tròn 24 giờ không.","en":"Add this night length to 13 hours 20 minutes of daylight to see if it totals 24 hours."}}],
          {"vi":"Cả ngày lẫn đêm dài 24 giờ = 23 giờ 60 phút. Vậy ban đêm dài 23 giờ 60 phút − 13 giờ 20 phút = 10 giờ 40 phút.","en":"Day plus night equals 24 hours, or 23 hours 60 minutes. Subtracting 13 hours 20 minutes gives 10 hours 40 minutes."}),
        q("s3-dl-season-tt3", "s3-day-length", 1,
          {"vi":"Bảng ghi giờ Mặt Trời mọc và lặn ở miền Bắc vào hai ngày khác mùa (giả sử). Ngày 1 dài hơn Ngày 2 bao nhiêu và Ngày 2 thuộc mùa nào?","en":"The table shows sunrise and sunset in northern Vietnam on two days in different seasons. How much longer is Day 1 than Day 2, and which season is Day 2?"},
          {"vi":"Dài hơn 2 giờ 30 phút, Ngày 2 là mùa đông","en":"2 hours 30 minutes longer; Day 2 is winter"},
          [{"vi":"Dài hơn 2 giờ 30 phút, Ngày 2 là mùa hè","en":"2 hours 30 minutes longer; Day 2 is summer","loi":{"vi":"Chênh lệch thời gian đã khớp, hãy kiểm tra ở miền Bắc mùa nào ban ngày ngắn hơn 12 giờ.","en":"The time gap matches; check which season in northern Vietnam has under 12 hours of daylight."}},
            {"vi":"Dài hơn 3 giờ 30 phút, Ngày 2 là mùa đông","en":"3 hours 30 minutes longer; Day 2 is winter","loi":{"vi":"Tính lại độ dài từng ngày bằng cách nhảy giờ tròn trước rồi cộng phút, sau đó mới so.","en":"Recalculate each day by jumping full hours first, adding minutes, then comparing."}},
            {"vi":"Dài hơn 2 giờ 10 phút, Ngày 2 là mùa đông","en":"2 hours 10 minutes longer; Day 2 is winter","loi":{"vi":"Thử cộng 2 giờ 10 phút vào độ dài Ngày 2 (10 giờ 50 phút) xem có bằng Ngày 1 không.","en":"Add 2 hours 10 minutes to Day 2's 10 hours 50 minutes to see if it equals Day 1."}}],
          {"vi":"Ngày 1 dài 13 giờ 20 phút, Ngày 2 dài 10 giờ 50 phút (mùa đông). Ngày 1 dài hơn Ngày 2 là 13 giờ 20 phút − 10 giờ 50 phút = 2 giờ 30 phút.","en":"Day 1 is 13 hours 20 minutes and Day 2 is 10 hours 50 minutes (under 12 hours, so winter). Day 1 is 2 hours 30 minutes longer."},
          {"loai":"bang","cot":[{"vi":"Ngày","en":"Day"},{"vi":"Mọc","en":"Rise"},{"vi":"Lặn","en":"Set"}],"hang":[[{"vi":"Ngày 1","en":"Day 1"},{"vi":"5:15","en":"5:15"},{"vi":"18:35","en":"18:35"}],[{"vi":"Ngày 2","en":"Day 2"},{"vi":"6:25","en":"6:25"},{"vi":"17:15","en":"17:15"}]],"alt":{"vi":"Bảng giờ Mặt Trời mọc và lặn ở miền Bắc: Ngày 1 từ 5:15 đến 18:35; Ngày 2 từ 6:25 đến 17:15.","en":"Sunrise and sunset table in northern Vietnam: Day 1 from 5:15 to 18:35; Day 2 from 6:25 to 17:15."}}),
        q("s3-dl-season-tt4", "s3-day-length", 3,
          {"vi":"Bảng ghi độ dài ban ngày ở Hà Nội, làm tròn tới giờ. Từ tháng 6 tới tháng 12, ban đêm dài thêm hay ngắn đi mấy giờ?","en":"The table shows the length of daylight in Hanoi, rounded to the hour. From June to December, does the night get longer or shorter, and by how many hours?"},
          {"vi":"Dài thêm 2 giờ","en":"2 hours longer"},
          [{"vi":"Ngắn đi 2 giờ","en":"2 hours shorter","loi":{"vi":"Bảng ghi ban ngày. Khi phần ban ngày bớt đi thì phần còn lại của 24 giờ thế nào?","en":"The table shows daylight. When daylight shrinks, what happens to the rest of the 24 hours?"}},
            {"vi":"Dài thêm 1 giờ","en":"1 hour longer","loi":{"vi":"Đọc lại hai hàng đề hỏi, tháng 6 và tháng 12, rồi tính ban đêm của từng tháng.","en":"Read the two rows you need, June and December, then work out the night for each."}},
            {"vi":"Dài thêm 13 giờ","en":"13 hours longer","loi":{"vi":"Số này là độ dài ban đêm của một tháng. Đề hỏi hai đêm chênh nhau bao nhiêu.","en":"That is the whole night in one month. The question asks for the difference between two nights."}}],
          {"vi":"Cả ngày lẫn đêm là 24 giờ. Ban đêm tháng 6 dài 24 − 13 = 11 giờ, tháng 12 dài 24 − 11 = 13 giờ. Vậy ban đêm dài thêm 13 − 11 = 2 giờ.","en":"Day and night make 24 hours. The June night is 24 − 13 = 11 hours and the December night is 24 − 11 = 13 hours. So the night is 13 − 11 = 2 hours longer."},
          {"loai":"bang","cot":[{"vi":"Tháng","en":"Month"},{"vi":"Ban ngày","en":"Daylight"}],"hang":[[{"vi":"Tháng 3","en":"March"},{"vi":"12 giờ","en":"12 hours"}],[{"vi":"Tháng 6","en":"June"},{"vi":"13 giờ","en":"13 hours"}],[{"vi":"Tháng 9","en":"September"},{"vi":"12 giờ","en":"12 hours"}],[{"vi":"Tháng 12","en":"December"},{"vi":"11 giờ","en":"11 hours"}]],"alt":{"vi":"Bảng độ dài ban ngày ở Hà Nội: tháng 3 là 12 giờ, tháng 6 là 13 giờ, tháng 9 là 12 giờ, tháng 12 là 11 giờ.","en":"Daylight in Hanoi: March 12 hours, June 13 hours, September 12 hours, December 11 hours."}})
      ]
    },
    {
      id: "tnxh3-hb-do-co-the", title: {"vi":"TNXH 3 · Hai bước: đo cơ thể con","en":"Science 3 · Two steps: measuring your body"}, goal: GOAL,
      levels: [
        lv("s3-pc-count", "Đếm mạch 15 giây", "Counting a pulse for 15 seconds"),
        lv("s3-pc-table", "Đọc bảng nhịp tim", "Reading a heart rate table"),
        lv("s3-sh-hours", "Tính giờ ngủ qua nửa đêm", "Sleep hours across midnight"),
        lv("s3-sh-enough", "Ngủ đủ giấc", "Getting enough sleep"),
        lv("s3-rc-read", "Đọc thước, đổi ra mm", "Reading a ruler in mm"),
        lv("s3-rc-react", "Mắt, não và tay phản ứng", "Eyes, brain and hand reacting"),
        lv("s3-bb-money", "Tiền bữa sáng và tiền thừa", "Breakfast cost and change"),
        lv("s3-bb-groups", "Bữa sáng đủ nhóm chất", "A balanced breakfast")
      ],
      questions: [
        q("s3-pc-count-tt3", "s3-pulse-count", 0,
          {"vi":"Khi ngồi nghỉ yên, nhịp tim của bé là 84 lần mỗi phút (giả sử). Nếu chỉ đếm mạch ở cổ tay trong đúng 15 giây lúc đó, bé sẽ đếm được mấy nhịp?","en":"While sitting quietly, your heart rate is 84 beats per minute. If you count your wrist pulse for just 15 seconds then, how many beats will you count?"},
          {"vi":"21 nhịp","en":"21 beats"},
          [{"vi":"80 nhịp","en":"80 beats","loi":{"vi":"Thử nhân số này với 4 xem có ra đúng 84 lần mỗi phút không.","en":"Multiply this number by 4 to see if you get 84 beats per minute."}},
            {"vi":"24 nhịp","en":"24 beats","loi":{"vi":"Thử lấy số nhịp 15 giây này nhân lại với 4 để kiểm tra có khớp 84 không.","en":"Multiply this 15-second count by 4 to check whether it equals 84."}},
            {"vi":"19 nhịp","en":"19 beats","loi":{"vi":"Một phút có bốn khoảng 15 giây. Thử nhân số này với 4 rồi so với 84.","en":"One minute has four 15-second parts. Multiply this number by 4 and compare with 84."}}],
          {"vi":"1 phút = 60 giây, gồm 4 khoảng 15 giây. Vì đếm 15 giây rồi nhân 4 ra nhịp mỗi phút, nên trong 15 giây bé đếm được 84 : 4 = 21 nhịp.","en":"One minute has four 15-second intervals. Since 15-second beats times 4 equals beats per minute, in 15 seconds you count 84 ÷ 4 = 21 beats."}),
        q("s3-pc-count-tt4", "s3-pulse-count", 2,
          {"vi":"Muốn biết chạy bộ làm tim đập nhanh thêm bao nhiêu, Quân đếm mạch lúc nghỉ trong 15 giây, còn sau khi chạy lại đếm trong 30 giây rồi lấy hai số trừ nhau. Quân cần sửa gì?","en":"To see how much running speeds up the heart, Quan counts the resting pulse for 15 seconds and the after-run pulse for 30 seconds, then subtracts. What should Quan fix?"},
          {"vi":"Đếm cùng 15 giây cho cả hai lần rồi nhân 4 ra mỗi phút","en":"Count for 15 seconds both times and multiply by 4 for beats per minute"},
          [{"vi":"Cộng hai số vừa đếm lại thay vì trừ cho nhau","en":"Add the two counted numbers together instead of subtracting","loi":{"vi":"Kiểm tra xem hai lần đếm của Quân có dùng cùng một khoảng thời gian không.","en":"Check whether Quan counted for the same amount of time in both tests."}},
            {"vi":"Đếm lúc nghỉ trong 30 giây và giữ nguyên không cần đổi ra phút","en":"Count at rest for 30 seconds and skip converting to one minute","loi":{"vi":"Nhịp tim thường tính theo đơn vị lần mỗi phút. Tìm cách đo chuẩn và công bằng.","en":"Heart rate is measured in beats per minute. Find the fair standard method."}},
            {"vi":"Chạy thêm vòng nữa rồi đếm 60 giây và bỏ lần đo nghỉ","en":"Run another lap and count for 60 seconds without measuring at rest","loi":{"vi":"Nếu bỏ lần đo lúc nghỉ thì có biết tim đập nhanh thêm bao nhiêu không?","en":"If you skip the resting count, can you tell how much faster the heart beats?"}}],
          {"vi":"Đếm hai khoảng thời gian khác nhau (15 giây và 30 giây) không thể trừ thẳng cho nhau. Cần đếm cùng 15 giây ở cả hai lúc rồi nhân 4 để ra nhịp mỗi phút.","en":"Counts from 15 seconds and 30 seconds cannot be directly subtracted. Count for 15 seconds both times, then multiply by 4."}),
        q("s3-pc-table-tt3", "s3-pulse-count", 2,
          {"vi":"Biểu đồ ghi nhịp tim một bạn ở ba lúc: ngồi yên, vừa chạy xong và nghỉ 5 phút sau chạy (giả sử), nhưng chưa ghi tên lúc đo. Lần 2 là lúc nào và cao hơn Lần 3 mấy lần/phút?","en":"The chart shows one student's heart rate while resting, right after running, and after 5 minutes of rest, unlabelled. Which moment is Test 2, and how much higher is it than Test 3?"},
          {"vi":"Vừa chạy xong, cao hơn 45 lần/phút","en":"Right after running, 45 bpm higher"},
          [{"vi":"Vừa chạy xong, cao hơn 60 lần/phút","en":"Right after running, 60 bpm higher","loi":{"vi":"Số này là chênh lệch giữa Lần 2 với Lần 1. Đọc lại số trên cột Lần 3.","en":"That is the gap between Test 2 and Test 1. Recheck the Test 3 bar."}},
            {"vi":"Nghỉ 5 phút sau chạy, cao hơn 45 lần/phút","en":"After 5 minutes of rest, 45 bpm higher","loi":{"vi":"Mức chênh đã khớp, hãy xem trong ba lúc đó lúc nào tim đập nhanh nhất.","en":"The difference matches, so check which of the three moments has the fastest heart rate."}},
            {"vi":"Vừa chạy xong, cao hơn 35 lần/phút","en":"Right after running, 35 bpm higher","loi":{"vi":"Thử cộng số này với mức của Lần 3 xem có ra đúng 135 không.","en":"Add this number to Test 3's value to see if it reaches 135."}}],
          {"vi":"Vừa chạy xong tim đập nhanh nhất để đưa thêm ô-xi cho cơ nên ứng với Lần 2 (135 lần/phút). Lần 2 cao hơn Lần 3 là 135 − 90 = 45 lần/phút.","en":"The heart beats fastest right after running, matching Test 2 (135 bpm). Test 2 is 135 − 90 = 45 bpm higher than Test 3."},
          {"loai":"cot","donVi":{"vi":"lần/phút","en":"bpm"},"vach":15,"cot":[{"nhan":{"vi":"Lần 1","en":"Test 1"},"so":75},{"nhan":{"vi":"Lần 2","en":"Test 2"},"so":135},{"nhan":{"vi":"Lần 3","en":"Test 3"},"so":90}],"alt":{"vi":"Biểu đồ nhịp tim ba lần đo: Lần 1 là 75 lần/phút, Lần 2 là 135 lần/phút, Lần 3 là 90 lần/phút.","en":"Bar chart of heart rate across three tests: Test 1 is 75 bpm, Test 2 is 135 bpm, Test 3 is 90 bpm."}}),
        q("s3-pc-table-tt4", "s3-pulse-count", 0,
          {"vi":"Bảng ghi nhịp tim (lần/phút) của ba bạn (giả sử). Đức bảo: \"Chạy xong tim Chi đập nhanh nhất, nên Chi lâu trở lại như lúc nghỉ nhất.\" Bảng cho thấy điều gì?","en":"The table shows the heart rates (beats per minute) of three children. Duc says, \"Chi's heart was the fastest after running, so Chi takes longest to get back to resting.\" What does the table show?"},
          {"vi":"Đức sai, sau 5 phút Chi gần với lúc nghỉ nhất","en":"Duc is wrong: after 5 minutes Chi is closest to resting"},
          [{"vi":"Đức đúng, vì số 138 lớn nhất trong cả bảng","en":"Duc is right, because 138 is the biggest number","loi":{"vi":"Số đó đo lúc nào? Muốn biết tim đã dịu lại chưa thì so hai cột nào?","en":"When was that measured? Which two columns tell you if the heart has calmed down?"}},
            {"vi":"Đức sai, sau 5 phút An gần với lúc nghỉ nhất","en":"Duc is wrong: after 5 minutes An is closest to resting","loi":{"vi":"Tính xem mỗi bạn còn cao hơn lúc nghỉ bao nhiêu nhịp, rồi xếp ba số đó.","en":"Work out how many beats each child is still above resting, then put the three numbers in order."}},
            {"vi":"Đức đúng, vì Chi có nhịp lúc nghỉ thấp nhất","en":"Duc is right, because Chi has the lowest resting rate","loi":{"vi":"Đọc lại cả cột Nghỉ. Số nhỏ nhất là của bạn nào?","en":"Read the whole Rest column. Whose number is the smallest?"}}],
          {"vi":"Sau 5 phút, An còn cao hơn lúc nghỉ 96 − 78 = 18, Chi 84 − 82 = 2, Đức 108 − 90 = 18. Chi gần với lúc nghỉ nhất, dù lúc chạy tim đập nhanh nhất.","en":"After 5 minutes, An is still 96 − 78 = 18 above resting, Chi 84 − 82 = 2 and Duc 108 − 90 = 18. Chi is the closest, even though Chi's heart was fastest after running."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Name"},{"vi":"Nghỉ","en":"Rest"},{"vi":"Chạy","en":"Run"},{"vi":"5 phút","en":"5 min"}],"hang":[[{"vi":"An","en":"An"},{"vi":"78","en":"78"},{"vi":"126","en":"126"},{"vi":"96","en":"96"}],[{"vi":"Chi","en":"Chi"},{"vi":"82","en":"82"},{"vi":"138","en":"138"},{"vi":"84","en":"84"}],[{"vi":"Đức","en":"Duc"},{"vi":"90","en":"90"},{"vi":"132","en":"132"},{"vi":"108","en":"108"}]],"alt":{"vi":"Bảng nhịp tim lúc nghỉ, vừa chạy xong và sau 5 phút ngồi nghỉ: An 78, 126, 96; Chi 82, 138, 84; Đức 90, 132, 108.","en":"Heart rate at rest, right after running and after 5 minutes of sitting: An 78, 126, 96; Chi 82, 138, 84; Duc 90, 132, 108."}}),
        q("s3-sh-hours-tt3", "s3-sleep-hours", 3,
          {"vi":"Bé thức dậy đúng giờ trên đồng hồ (buổi sáng) sau khi ngủ liền một mạch 10 giờ (giả sử). Tối hôm trước bé đã đi ngủ lúc mấy giờ?","en":"You wake up at the morning time shown after sleeping 10 straight hours. What time did you go to bed the night before?"},
          {"vi":"21 giờ (9 giờ tối)","en":"21:00 (9:00 PM)"},
          [{"vi":"22 giờ (10 giờ tối)","en":"22:00 (10:00 PM)","loi":{"vi":"Thử đếm từ giờ này tới nửa đêm rồi cộng thêm 7 giờ buổi sáng xem có đủ 10 giờ không.","en":"Count from this hour to midnight and add the 7 morning hours to see if it totals 10."}},
            {"vi":"20 giờ (8 giờ tối)","en":"20:00 (8:00 PM)","loi":{"vi":"Tính ngược lại: từ 20 giờ đến 24 giờ là mấy giờ, cộng thêm 7 giờ sáng ra mấy giờ?","en":"Check backward: how many hours from 20:00 to midnight, plus 7 morning hours?"}},
            {"vi":"17 giờ (5 giờ chiều)","en":"17:00 (5:00 PM)","loi":{"vi":"Cần tách tổng 10 giờ ngủ thành phần sau nửa đêm và phần trước nửa đêm.","en":"Split the 10 hours of sleep into the part before midnight and the part after midnight."}}],
          {"vi":"Từ nửa đêm (0 giờ) tới 7 giờ sáng là 7 giờ. Vậy trước nửa đêm bé đã ngủ 10 − 7 = 3 giờ, tức là đi ngủ lúc 24 − 3 = 21 giờ.","en":"From midnight to 7:00 AM is 7 hours, so you slept 10 − 7 = 3 hours before midnight, going to bed at 24 − 3 = 21:00."},
          {"loai":"dong-ho","mat":[{"gio":7,"phut":0,"nhan":{"vi":"Thức dậy (sáng)","en":"Wake up (AM)"}}],"alt":{"vi":"Đồng hồ chỉ 7 giờ sáng lúc thức dậy.","en":"Clock showing 7:00 AM wake-up time."}}),
        q("s3-sh-hours-tt4", "s3-sleep-hours", 1,
          {"vi":"Hai đồng hồ ghi giờ ngủ thường ngày của Bảo (giả sử). Nếu tối mai Bảo đi ngủ muộn hơn 2 giờ nhưng vẫn dậy lúc 7 giờ sáng, Bảo ngủ mấy giờ và có đủ giấc không?","en":"The clocks show Bao's usual sleep times. If tomorrow Bao goes to bed 2 hours later but still wakes at 7:00 AM, how long will Bao sleep, and is it enough?"},
          {"vi":"Ngủ 9 giờ và vẫn vừa đủ giấc","en":"9 hours, which is still enough sleep"},
          [{"vi":"Ngủ 9 giờ nhưng không đủ giấc","en":"9 hours, which is not enough sleep","loi":{"vi":"Số giờ ngủ đã khớp, hãy đối chiếu lại khung giờ ngủ đủ của trẻ 6 đến 12 tuổi.","en":"The sleep hours match, so recheck the recommended sleep range for ages 6 to 12."}},
            {"vi":"Ngủ 8 giờ nên không đủ giấc","en":"8 hours, so it is not enough sleep","loi":{"vi":"Tính giờ đi ngủ mới sau khi lùi 2 giờ, rồi đếm qua mốc 24 giờ tới 7 giờ sáng.","en":"Find the new bedtime 2 hours later, then count across midnight to 7:00 AM."}},
            {"vi":"Ngủ 11 giờ và vẫn đủ giấc","en":"11 hours, which is still enough sleep","loi":{"vi":"Đây là số giờ ngủ cũ trên đồng hồ, chưa trừ đi 2 giờ đi ngủ muộn hơn.","en":"This is the original sleep time on the clocks before going to bed 2 hours later."}}],
          {"vi":"Ngủ muộn thêm 2 giờ là 22 giờ. Từ 22 giờ tới 24 giờ là 2 giờ, cộng 7 giờ sáng thành 9 giờ. Trẻ 6 đến 12 tuổi cần 9 đến 12 giờ nên vẫn đủ.","en":"Bedtime becomes 20 + 2 = 22:00. From 22:00 to midnight is 2 hours, plus 7 hours equals 9 hours. Ages 6 to 12 need 9 to 12 hours, so 9 hours is enough."},
          {"loai":"dong-ho","mat":[{"gio":20,"phut":0,"nhan":{"vi":"Đi ngủ (tối)","en":"Bedtime (PM)"}},{"gio":7,"phut":0,"nhan":{"vi":"Thức dậy (sáng)","en":"Wake up (AM)"}}],"alt":{"vi":"Hai đồng hồ: đi ngủ lúc 20 giờ tối và thức dậy lúc 7 giờ sáng.","en":"Two clocks: bedtime at 8:00 PM and wake up at 7:00 AM."}}),
        q("s3-sh-enough-tt3", "s3-sleep-hours", 1,
          {"vi":"Để ngủ đủ giấc (ít nhất 9 giờ mỗi đêm) và dễ vào giấc, học sinh cần tắt màn hình sớm. Nhìn bảng (giả sử), bạn nào làm đúng cả hai điều?","en":"Third graders need 9 to 12 hours of sleep and screens off early before bed. Based on the table, who follows both?"},
          {"vi":"Khôi vì ngủ 10 giờ và tắt ti vi sớm","en":"Khoi, with 10 hours of sleep and TV off early"},
          [{"vi":"Hà vì tắt ti vi sớm trước khi đi ngủ","en":"Ha, because the TV goes off early","loi":{"vi":"Kiểm tra lại cả hai cột: thói quen xem ti vi và số giờ ngủ có đủ 9 đến 12 giờ chưa.","en":"Check both columns: the TV habit and whether sleep reaches 9 to 12 hours."}},
            {"vi":"Mai vì ngủ đủ 10 giờ mỗi đêm","en":"Mai, because 10 hours is enough sleep","loi":{"vi":"Số giờ ngủ đã đạt, hãy nhìn sang cột bên cạnh xem Mai tắt ti vi lúc nào.","en":"The sleep hours fit, so check the next column for when Mai turns off the TV."}},
            {"vi":"Tâm vì chỉ cần ngủ 7 giờ là đủ tỉnh táo","en":"Tam, because 7 hours is enough to feel awake","loi":{"vi":"So cả hai cột của Tâm với mức 9 đến 12 giờ và thói quen tắt màn hình sớm.","en":"Compare both of Tam's columns with 9 to 12 hours and turning screens off early."}}],
          {"vi":"Hà và Tâm ngủ dưới 9 giờ nên chưa đủ giấc. Mai ngủ 10 giờ nhưng xem ti vi sát giờ ngủ. Chỉ có Khôi đạt cả hai yêu cầu.","en":"Ha and Tam sleep under 9 hours. Mai sleeps 10 hours but watches TV right up to bedtime. Only Khoi meets both."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Kid"},{"vi":"Ngủ","en":"Sleep"},{"vi":"Xem TV","en":"TV"}],"hang":[[{"vi":"Hà","en":"Ha"},{"vi":"8 giờ","en":"8 hr"},{"vi":"Tắt sớm","en":"Off early"}],[{"vi":"Khôi","en":"Khoi"},{"vi":"10 giờ","en":"10 hr"},{"vi":"Tắt sớm","en":"Off early"}],[{"vi":"Mai","en":"Mai"},{"vi":"10 giờ","en":"10 hr"},{"vi":"Sát giờ","en":"At bed"}],[{"vi":"Tâm","en":"Tam"},{"vi":"7 giờ","en":"7 hr"},{"vi":"Sát giờ","en":"At bed"}]],"alt":{"vi":"Bảng thói quen ngủ: Hà 8 giờ tắt sớm; Khôi 10 giờ tắt sớm; Mai 10 giờ sát giờ ngủ; Tâm 7 giờ sát giờ ngủ.","en":"Sleep table: Ha 8 hr TV off early; Khoi 10 hr off early; Mai 10 hr at bedtime; Tam 7 hr at bedtime."}}),
        q("s3-sh-enough-tt4", "s3-sleep-hours", 3,
          {"vi":"Biểu đồ ghi số giờ ngủ bốn đêm của Bảo (giả sử). Để đêm nào cũng ngủ ít nhất 9 giờ, Bảo phải ngủ thêm tất cả mấy giờ nữa?","en":"The chart shows how long Bao slept on four nights. To get at least 9 hours every night, how many more hours in total did Bao need?"},
          {"vi":"3 giờ","en":"3 hours"},
          [{"vi":"2 giờ","en":"2 hours","loi":{"vi":"Mới tính cho đêm thiếu nhiều nhất. Kẻ một đường ngang ở mức 9 rồi xem mấy cột nằm dưới.","en":"This counts only the shortest night. Draw a line at 9. How many bars are below it?"}},
            {"vi":"1 giờ","en":"1 hour","loi":{"vi":"Kẻ một đường ngang ở mức 9 rồi đếm phần còn trống dưới đường đó ở từng cột.","en":"Draw a line at 9, then count the empty part under the line for each bar."}},
            {"vi":"4 giờ","en":"4 hours","loi":{"vi":"Đêm nào ngủ đủ rồi thì có cần cộng thêm không? Xem lại từng cột.","en":"Does a night with enough sleep need any more? Check each bar."}}],
          {"vi":"Đêm thứ 3 ngủ 8 giờ, thiếu 1 giờ. Đêm thứ 5 ngủ 7 giờ, thiếu 2 giờ. Cộng lại là 1 + 2 = 3 giờ. Hai đêm kia đã đủ.","en":"On Tuesday Bao slept 8 hours, 1 hour short. On Thursday it was 7 hours, 2 hours short. That is 1 + 2 = 3 hours. The other nights were enough."},
          {"loai":"cot","donVi":{"vi":"giờ","en":"hours"},"vach":1,"cot":[{"nhan":{"vi":"Thứ 2","en":"Mon"},"so":10},{"nhan":{"vi":"Thứ 3","en":"Tue"},"so":8},{"nhan":{"vi":"Thứ 4","en":"Wed"},"so":9},{"nhan":{"vi":"Thứ 5","en":"Thu"},"so":7}],"alt":{"vi":"Biểu đồ số giờ ngủ của Bảo: thứ 2 là 10 giờ, thứ 3 là 8 giờ, thứ 4 là 9 giờ, thứ 5 là 7 giờ.","en":"Bao's hours of sleep: Monday 10, Tuesday 8, Wednesday 9, Thursday 7."}}),
        q("s3-rc-read-tt3", "s3-ruler-catch", 0,
          {"vi":"Ở Lần 1, Hà bắt được thước ở vạch 8 cm như hình. Ở Lần 2 tập trung hơn, Hà bắt nhanh hơn Lần 1 là 15 mm (giả sử). Vậy Lần 2 Hà bắt được ở mức bao nhiêu mi-li-mét?","en":"On Try 1, Ha caught the ruler at 8 cm as shown. On Try 2, more focused, Ha reacted 15 mm faster than Try 1. At how many millimetres did Ha catch it on Try 2?"},
          {"vi":"65 mm","en":"65 mm"},
          [{"vi":"95 mm","en":"95 mm","loi":{"vi":"Trong trò bắt thước, phản xạ nhanh hơn thì thước rơi đoạn ngắn hơn hay dài hơn?","en":"In the ruler catch game, does a faster reaction mean a shorter or longer drop?"}},
            {"vi":"75 mm","en":"75 mm","loi":{"vi":"Thử cộng số này với 15 mm xem có ra đúng 80 mm của Lần 1 không.","en":"Add this number to 15 mm to see if it equals 80 mm from Try 1."}},
            {"vi":"7 mm","en":"7 mm","loi":{"vi":"Nhớ đổi 8 cm trên thước sang mi-li-mét (1 cm = 10 mm) trước khi tính.","en":"Convert 8 cm to millimetres (1 cm = 10 mm) before calculating."}}],
          {"vi":"Đổi 8 cm = 80 mm. Bắt nhanh hơn nghĩa là thước rơi ngắn hơn 15 mm, nên Lần 2 Hà bắt được ở 80 − 15 = 65 mm.","en":"8 cm = 80 mm. Reacting faster means a 15 mm shorter drop, so on Try 2 Ha caught it at 80 − 15 = 65 mm."},
          {"loai":"thuoc","dai":12,"tu":0,"den":8,"nhan":{"vi":"Lần 1","en":"Try 1"},"alt":{"vi":"Thước đo 12 cm đánh dấu đoạn rơi Lần 1 từ vạch 0 cm đến vạch 8 cm.","en":"A 12 cm ruler marking Try 1 drop length from 0 cm to 8 cm."}}),
        q("s3-rc-read-tt4", "s3-ruler-catch", 2,
          {"vi":"Lúc mới ngủ dậy, Long bắt thước ở vạch 10 cm như hình; còn lúc tỉnh táo bắt được ở 78 mm (giả sử). Long bảo lúc mới ngủ dậy mình phản xạ nhanh hơn 22 mm. Nhận xét nào đúng?","en":"Right after waking, Long caught the ruler at 10 cm as shown; when fully awake it was 78 mm. Long says, \"I reacted 22 mm faster after waking.\" Which comment is right?"},
          {"vi":"Long sai vì lúc mới ngủ dậy phản xạ chậm hơn 22 mm","en":"Long is wrong because the catch was 22 mm slower after waking"},
          [{"vi":"Long đúng vì 100 mm lớn hơn 78 mm đúng 22 mm","en":"Long is right because 100 mm is 22 mm bigger than 78 mm","loi":{"vi":"Chênh lệch 22 mm đúng, nhưng số đo lớn hơn cho thấy tay bắt sớm hơn hay muộn hơn?","en":"The 22 mm gap is right, but does a bigger number mean catching sooner or later?"}},
            {"vi":"Long sai vì lúc mới ngủ dậy phản xạ chậm hơn 32 mm","en":"Long is wrong because the catch was 32 mm slower after waking","loi":{"vi":"Thử cộng 32 mm với 78 mm xem có bằng 100 mm không.","en":"Add 32 mm to 78 mm to see whether it equals 100 mm."}},
            {"vi":"Long sai vì lúc mới ngủ dậy phản xạ nhanh hơn 12 mm","en":"Long is wrong because the catch was 12 mm faster after waking","loi":{"vi":"Đổi 10 cm ra mm rồi kiểm tra cả phần chênh lệch lẫn nghĩa của số đo lớn hơn.","en":"Convert 10 cm to mm, then check both the gap and what a bigger drop means."}}],
          {"vi":"Đổi 10 cm = 100 mm. Số đo càng lớn thì thước rơi càng lâu, tức phản xạ càng chậm. Lúc mới ngủ dậy Long phản xạ chậm hơn 100 − 78 = 22 mm.","en":"10 cm = 100 mm. A bigger drop means a slower reaction. Right after waking, Long reacted 100 − 78 = 22 mm slower."},
          {"loai":"thuoc","dai":12,"tu":0,"den":10,"nhan":{"vi":"Mới ngủ dậy","en":"Just woke up"},"alt":{"vi":"Thước đo 12 cm đánh dấu đoạn rơi lúc mới ngủ dậy từ 0 cm đến 10 cm.","en":"A 12 cm ruler marking the drop length right after waking up from 0 cm to 10 cm."}}),
        q("s3-rc-react-tt3", "s3-ruler-catch", 2,
          {"vi":"Một bạn bắt thước ba lần: sáng tỉnh táo, trưa hơi mỏi, khuya buồn ngủ (giả sử). Bảng quên ghi buổi. Lượt B nhiều khả năng là lúc nào, vì sao?","en":"One child plays the ruler game three times: wide awake in the morning, a bit tired at noon and sleepy late at night. The table does not say when. When was Trial B most likely done, and why?"},
          {"vi":"Khuya, vì não chậm ra lệnh nên thước rơi dài","en":"Late night, because a slow brain lets the ruler fall further"},
          [{"vi":"Sáng, vì số lớn nhất là bắt nhanh nhất","en":"Morning, because the biggest number is the fastest catch","loi":{"vi":"Tự thử: bắt muộn hơn một chút thì thước rơi thêm hay rơi bớt?","en":"Try it: if you catch a bit later, does the ruler fall more or less?"}},
            {"vi":"Trưa, vì số của Lượt B nằm giữa hai số kia","en":"Noon, because its number is between the other two","loi":{"vi":"Xếp ba số trong bảng từ bé tới lớn rồi xem số nào ở giữa.","en":"Put the three numbers in order. Which one is in the middle?"}},
            {"vi":"Khuya, vì buổi tối thước rơi nhanh hơn ban ngày","en":"Late night, because rulers fall faster at night","loi":{"vi":"Thả một cục tẩy lúc sáng và lúc tối: nó rơi có khác nhau không?","en":"Drop a rubber in the morning and at night. Does it fall any differently?"}}],
          {"vi":"Lượt B có số lớn nhất, 165 mm, nên bắt chậm nhất. Lúc buồn ngủ, não nhận tin và ra lệnh chậm hơn, thước kịp rơi dài hơn.","en":"Trial B has the biggest number, 165 mm, so it was the slowest catch. When you are sleepy, your brain takes in news and sends orders more slowly, so the ruler falls further."},
          {"loai":"bang","cot":[{"vi":"Lượt thử","en":"Trial"},{"vi":"Mức bắt","en":"Catch"}],"hang":[[{"vi":"Lượt A","en":"Trial A"},{"vi":"105 mm","en":"105 mm"}],[{"vi":"Lượt B","en":"Trial B"},{"vi":"165 mm","en":"165 mm"}],[{"vi":"Lượt C","en":"Trial C"},{"vi":"85 mm","en":"85 mm"}]],"alt":{"vi":"Bảng mức bắt thước ba lượt: Lượt A là 105 mm, Lượt B là 165 mm, Lượt C là 85 mm.","en":"Ruler catch table: Trial A is 105 mm, Trial B is 165 mm, Trial C is 85 mm."}}),
        q("s3-rc-react-tt4", "s3-ruler-catch", 0,
          {"vi":"An bắt thước buổi sáng, sau khi ngủ đủ. Bình bắt thước lúc 10 giờ đêm, đang buồn ngủ. An được 90 mm, Bình được 150 mm. An bảo: \"Tớ luôn nhanh hơn cậu.\" Cần làm gì để biết chắc?","en":"An catches the ruler in the morning after a good sleep. Binh does it at 10 at night, feeling sleepy. An gets 90 mm and Binh 150 mm. An says, \"I am always faster than you.\" How can they find out for sure?"},
          {"vi":"Cho cả hai bắt lại vào cùng buổi, đều tỉnh táo","en":"Let both try again at the same time of day, both wide awake"},
          [{"vi":"Không cần làm gì, vì 90 mm nhỏ hơn 150 mm","en":"Nothing, because 90 mm is less than 150 mm","loi":{"vi":"Liệt kê những điều khác nhau giữa hai lần bắt. Chỉ khác mỗi người bắt thôi sao?","en":"List what was different between the two catches. Was it only the person?"}},
            {"vi":"Cho Bình bắt lại lúc 10 giờ đêm thêm ba lần","en":"Let Binh try three more times at 10 at night","loi":{"vi":"Thử thêm nhiều lần lúc buồn ngủ thì đã so được với An lúc tỉnh táo chưa?","en":"Would more sleepy tries be a fair match for An when wide awake?"}},
            {"vi":"Cho An dùng thước dài, Bình dùng thước ngắn","en":"Give An a long ruler and Binh a short one","loi":{"vi":"Đổi thêm cây thước thì hai lần bắt giống nhau hơn hay khác nhau hơn?","en":"Does changing the ruler make the two tries more alike or more different?"}}],
          {"vi":"Hai lần bắt khác cả người lẫn buổi, nên chưa biết ai nhanh hơn. Khi cả hai cùng tỉnh táo, cùng cách thả, chỉ còn khác người bắt thì so mới công bằng.","en":"The two tries differ in both the person and the time of day, so we cannot tell yet. When both are awake and the ruler is dropped the same way, only the person differs, and that is fair."}),
        q("s3-bb-money-tt3", "s3-breakfast-budget", 3,
          {"vi":"Bé mua đủ cả ba món trong bảng hết đúng 29 000 đồng (giả sử). Hỏi quả táo có giá bao nhiêu tiền?","en":"Buying all three items in the table costs 29 000 d in total. How much does the apple cost?"},
          {"vi":"6 000 đồng","en":"6 000 d"},
          [{"vi":"5 000 đồng","en":"5 000 d","loi":{"vi":"Thử cộng giá xôi đậu, sữa tươi và số tiền này xem có ra đúng 29 000 đồng không.","en":"Add sticky rice, milk, and this price to check if the total is 29 000 d."}},
            {"vi":"15 000 đồng","en":"15 000 d","loi":{"vi":"Số này mới trừ giá xôi đậu khỏi 29 000 đồng, chưa trừ tiếp giá hộp sữa tươi.","en":"This only subtracts sticky rice from 29 000 d and leaves out the milk."}},
            {"vi":"23 000 đồng","en":"23 000 d","loi":{"vi":"Đây là tổng tiền xôi đậu và sữa tươi, chưa tìm phần tiền còn lại của quả táo.","en":"This is the sum of sticky rice and milk, not the price of the apple."}}],
          {"vi":"Tiền xôi đậu và sữa tươi là 14 000 + 9 000 = 23 000 đồng. Vậy quả táo có giá 29 000 − 23 000 = 6 000 đồng.","en":"Sticky rice and milk cost 14 000 + 9 000 = 23 000 d. The apple costs 29 000 − 23 000 = 6 000 d."},
          {"loai":"bang","cot":[{"vi":"Món sáng","en":"Item"},{"vi":"Giá tiền","en":"Price"}],"hang":[[{"vi":"Xôi đậu","en":"Sticky rice"},{"vi":"14 000 đ","en":"14 000 d"}],[{"vi":"Sữa tươi","en":"Plain milk"},{"vi":"9 000 đ","en":"9 000 d"}],[{"vi":"Quả táo","en":"Apple"},{"vi":"? đ","en":"? d"}]],"alt":{"vi":"Bảng giá bữa sáng: Xôi đậu 14 000 đồng, Sữa tươi 9 000 đồng, Quả táo chưa rõ giá.","en":"Breakfast price table: Sticky rice 14 000 d, Plain milk 9 000 d, Apple price unknown."}}),
        q("s3-bb-money-tt4", "s3-breakfast-budget", 1,
          {"vi":"Bữa sáng gồm phở gà 22 000 đồng, sữa không đường 8 000 đồng và ổi 4 000 đồng (giả sử). Bé đưa tờ 50 000 đồng, Kiên bảo cô bán hàng trả lại 26 000 đồng. Nhận xét nào đúng?","en":"Breakfast costs 22 000 d for noodle soup, 8 000 d for plain milk, and 4 000 d for guava. You pay 50 000 d, and Kien says the change is 26 000 d. Which comment is right?"},
          {"vi":"Kiên sai vì tổng hết 34 000 đồng, trả lại 16 000 đồng","en":"Kien is wrong; the total is 34 000 d, so change is 16 000 d"},
          [{"vi":"Kiên đúng vì 50 000 đồng trừ 34 000 đồng còn 26 000 đồng","en":"Kien is right because 50 000 d minus 34 000 d is 26 000 d","loi":{"vi":"Thử cộng 34 000 đồng với 26 000 đồng xem có bằng đúng 50 000 đồng không.","en":"Add 34 000 d and 26 000 d to see if they equal 50 000 d."}},
            {"vi":"Kiên sai vì tổng hết 30 000 đồng, trả lại 20 000 đồng","en":"Kien is wrong; the total is 30 000 d, so change is 20 000 d","loi":{"vi":"Đếm lại xem trong bữa sáng có mấy món, tránh bỏ sót tiền quả ổi.","en":"Count all items in the breakfast so you do not miss the guava."}},
            {"vi":"Kiên sai vì tổng hết 34 000 đồng, trả lại 14 000 đồng","en":"Kien is wrong; the total is 34 000 d, so change is 14 000 d","loi":{"vi":"Thử cộng 34 000 đồng với 14 000 đồng xem có tròn 50 000 đồng không.","en":"Add 34 000 d and 14 000 d to check whether they add up to 50 000 d."}}],
          {"vi":"Tổng tiền ba món là 22 000 + 8 000 + 4 000 = 34 000 đồng. Tiền trả lại là 50 000 − 34 000 = 16 000 đồng, nên Kiên tính sai.","en":"The three items total 22 000 + 8 000 + 4 000 = 34 000 d. Change is 50 000 − 34 000 = 16 000 d, so Kien is wrong."}),
        q("s3-bb-groups-tt3", "s3-breakfast-budget", 1,
          {"vi":"Bé có 30 000 đồng, đã chọn xôi 12 000 đồng và sữa 9 000 đồng. Bé cần thêm nhóm rau quả và muốn còn lại ít nhất 2 000 đồng (giả sử). Chọn món nào trong bảng?","en":"You have 30 000 d and already chose sticky rice for 12 000 d and milk for 9 000 d. You still need the fruit and vegetable group, and want at least 2 000 d left. Which item in the table fits?"},
          {"vi":"Quả chuối","en":"The banana"},
          [{"vi":"Quả cam","en":"The orange","loi":{"vi":"Đúng nhóm rồi. Tính thử xem mua xong còn lại bao nhiêu tiền.","en":"Right group. Now work out how much money would be left."}},
            {"vi":"Bánh quy","en":"The biscuits","loi":{"vi":"Món này rẻ thật. Nó thuộc nhóm nào trong ba nhóm chất?","en":"It is cheap. Which of the three food groups is it in?"}},
            {"vi":"Nước ngọt vị cam","en":"The orange soda","loi":{"vi":"Có vị cam thì đã là quả cam chưa? Đọc xem trong lon chủ yếu là gì.","en":"Does tasting of orange make it a fruit? Think what is mostly in the can."}}],
          {"vi":"Xôi và sữa hết 12 000 + 9 000 = 21 000 đồng, còn 9 000 đồng. Muốn giữ lại 2 000 đồng thì chỉ mua món tới 7 000 đồng. Chuối 5 000 đồng, lại đúng nhóm rau quả.","en":"Rice and milk cost 12 000 + 9 000 = 21 000 d, so 9 000 d is left. To keep 2 000 d, the item can cost up to 7 000 d. The banana is 5 000 d and belongs to the fruit group."},
          {"loai":"bang","cot":[{"vi":"Món","en":"Item"},{"vi":"Giá tiền","en":"Price"}],"hang":[[{"vi":"Quả cam","en":"Orange"},{"vi":"8 000 đ","en":"8 000 d"}],[{"vi":"Bánh quy","en":"Biscuits"},{"vi":"3 000 đ","en":"3 000 d"}],[{"vi":"Quả chuối","en":"Banana"},{"vi":"5 000 đ","en":"5 000 d"}],[{"vi":"Nước ngọt","en":"Orange soda"},{"vi":"6 000 đ","en":"6 000 d"}]],"alt":{"vi":"Bảng giá: quả cam 8 000 đồng; bánh quy 3 000 đồng; quả chuối 5 000 đồng; nước ngọt vị cam 6 000 đồng.","en":"Prices: orange 8 000 d; biscuits 3 000 d; banana 5 000 d; orange soda 6 000 d."}}),
        q("s3-bb-groups-tt4", "s3-breakfast-budget", 3,
          {"vi":"Vy ăn sáng bằng một bát xôi thịt và uống một lon nước ngọt có ga, rồi bảo mình đã ăn đủ 3 nhóm chất gồm bột đường, đạm và nước uống. Nhận xét nào đúng?","en":"Vy eats sticky rice with meat and drinks a can of soda, then says, \"I had all 3 food groups: carbs, protein and a drink.\" Which comment is right?"},
          {"vi":"Vy thiếu rau quả, nước ngọt nhiều đường không thay được quả","en":"Vy lacks fruit or vegetables, and sugary soda cannot replace fruit or milk"},
          [{"vi":"Vy đủ 3 nhóm vì nước ngọt có ga tính là rau quả","en":"Vy got all 3 groups because soda counts as the fruit and vegetable group","loi":{"vi":"Kiểm tra lại ba nhóm chất của bữa sáng cân bằng: nước ngọt có thuộc nhóm rau quả không?","en":"Check the three balanced food groups: does sugary soda belong in fruit and vegetables?"}},
            {"vi":"Vy đã có đủ đạm và rau quả, chỉ còn thiếu nhóm bột đường","en":"Vy has protein and fruit, and only misses the carb group","loi":{"vi":"Xôi gạo nếp cung cấp nhóm chất nào? Đối chiếu từng món của Vy với 3 nhóm chất.","en":"Which food group does sticky rice provide? Match each item Vy ate to the 3 groups."}},
            {"vi":"Vy uống thêm một lon nước ngọt vị cam là đủ vitamin","en":"Vy only needs another can of orange soda to get fruit vitamins","loi":{"vi":"So sánh nước ngọt đóng lon nhiều đường với trái cây tươi hoặc sữa không đường.","en":"Compare sugary canned soda with fresh fruit or plain milk."}}],
          {"vi":"Xôi cung cấp bột đường, thịt cung cấp đạm, nhưng bữa ăn thiếu hẳn rau hoặc quả tươi. Nước ngọt có ga nhiều đường không thay thế được trái cây hay sữa.","en":"Sticky rice gives carbs and meat gives protein, but the meal lacks fresh fruit or vegetables. Sugary soda cannot replace fruit or plain milk."})
      ]
    },
    {
      id: "tnxh3-hb-do-thien-nhien", title: {"vi":"TNXH 3 · Hai bước: đo thiên nhiên","en":"Science 3 · Two steps: measuring nature"}, goal: GOAL,
      levels: [
        lv("s3-ct-read", "Đọc nhiệt kế", "Reading a thermometer"),
        lv("s3-ct-zones", "Ba đới khí hậu", "Three climate zones"),
        lv("s3-la-count", "Đếm ô để biết diện tích lá", "Counting squares for leaf area"),
        lv("s3-la-shade", "Lá râm, lá nắng, lá dài", "Shade, sun and long leaves"),
        lv("s3-wc-tally", "Kiểm đếm ngày nắng, mưa", "Tallying sunny and rainy days"),
        lv("s3-wc-chance", "Chắc chắn, có thể, không thể", "Certain, possible, impossible"),
        lv("s3-rg-measure", "Đo lượng mưa", "Measuring rainfall"),
        lv("s3-rg-data", "Bảng và biểu đồ lượng mưa", "Rainfall tables and charts")
      ],
      questions: [
        q("s3-ct-read-tt3", "s3-climate-temps", 0,
          {"vi":"Trên một chiếc nhiệt kế mà mỗi vạch nhỏ ứng với 2 °C, cột màu đang chỉ đúng nhiệt độ như hình (giả sử). Cột màu cao hơn vạch 20 °C bao nhiêu vạch nhỏ?","en":"On a thermometer where each small tick stands for 2 °C, the column shows the temperature pictured. How many small ticks above the 20 °C mark is it?"},
          {"vi":"4 vạch nhỏ","en":"4 small ticks"},
          [{"vi":"8 vạch nhỏ","en":"8 small ticks","loi":{"vi":"Đọc kĩ xem mỗi vạch nhỏ ứng với 1 °C hay 2 °C rồi đếm lại từ vạch 20 °C.","en":"Check whether each small tick is 1 °C or 2 °C, then count from 20 °C."}},
            {"vi":"6 vạch nhỏ","en":"6 small ticks","loi":{"vi":"Thử đếm thêm từng bước 2 °C từ 20 °C theo số vạch này xem có dừng đúng ở 28 °C không.","en":"Skip-count by 2 °C from 20 °C for this many ticks to see if you land on 28 °C."}},
            {"vi":"3 vạch nhỏ","en":"3 small ticks","loi":{"vi":"Tính lại xem từ 20 °C lên 28 °C tăng mấy độ, rồi chia theo độ lớn mỗi vạch.","en":"Find how many degrees separate 20 °C and 28 °C, then group them by 2 °C."}}],
          {"vi":"Nhiệt kế chỉ 28 °C, cao hơn vạch 20 °C là 28 − 20 = 8 °C. Vì mỗi vạch nhỏ là 2 °C nên số vạch nhỏ là 8 : 2 = 4 vạch.","en":"The thermometer shows 28 °C, which is 28 − 20 = 8 °C above 20 °C. At 2 °C per tick, that is 8 ÷ 2 = 4 small ticks."},
          {"loai":"nhiet-ke","cot":[{"do":28,"nhan":{"vi":"Sân trường","en":"Schoolyard"}}],"alt":{"vi":"Nhiệt kế ngoài sân trường chỉ mức 28 °C.","en":"Thermometer in the schoolyard showing 28 °C."}}),
        q("s3-ct-read-tt4", "s3-climate-temps", 2,
          {"vi":"Hai nhiệt kế ghi nhiệt độ một ngày ở thành phố A (giả sử). Bạn Khang bảo buổi trưa nóng hơn sáng sớm đúng 22 °C. Nhận xét nào đúng?","en":"The two thermometers show one day's temperatures in City A. Khang says noon is 22 °C hotter than early morning. Which comment is right?"},
          {"vi":"Khang sai vì buổi trưa chỉ nóng hơn sáng sớm 18 °C","en":"Khang is wrong because noon is 18 °C hotter than morning"},
          [{"vi":"Khang đúng vì buổi trưa nóng hơn sáng sớm 22 °C","en":"Khang is right because noon is 22 °C hotter than morning","loi":{"vi":"Thử lấy nhiệt độ sáng sớm cộng với 22 °C xem có ra đúng 34 °C không.","en":"Add 22 °C to the morning reading to see if it reaches 34 °C."}},
            {"vi":"Khang sai vì buổi trưa nóng hơn sáng sớm 28 °C","en":"Khang is wrong because noon is 28 °C hotter than morning","loi":{"vi":"Đặt tính lại bước trừ có nhớ khi so 34 °C với 16 °C.","en":"Recheck the borrowing step when comparing 34 °C with 16 °C."}},
            {"vi":"Khang sai vì buổi trưa nóng hơn sáng sớm 50 °C","en":"Khang is wrong because noon is 50 °C hotter than morning","loi":{"vi":"Số này lớn hơn cả mức buổi trưa. Cần tìm phần chênh lệch giữa hai nhiệt kế.","en":"This number is higher than noon itself. Find the gap between the two readings."}}],
          {"vi":"Sáng sớm là 16 °C, buổi trưa là 34 °C. Buổi trưa nóng hơn sáng sớm 34 − 16 = 18 °C, nên Khang nói 22 °C là sai.","en":"Early morning is 16 °C and noon is 34 °C. Noon is 34 − 16 = 18 °C hotter, so Khang's 22 °C is wrong."},
          {"loai":"nhiet-ke","cot":[{"do":16,"nhan":{"vi":"Sáng sớm","en":"Early AM"}},{"do":34,"nhan":{"vi":"Buổi trưa","en":"Noon"}}],"alt":{"vi":"Hai nhiệt kế: sáng sớm chỉ 16 °C, buổi trưa chỉ 34 °C.","en":"Two thermometers: early morning shows 16 °C, noon shows 34 °C."}}),
        q("s3-ct-zones-tt3", "s3-climate-temps", 2,
          {"vi":"Ba nhiệt kế ghi nhiệt độ một ngày mùa hè của ba nơi thuộc đới nóng, đới ôn hoà và đới lạnh (giả sử). Nơi nào ở gần Xích đạo nhất và nơi nào ở gần cực nhất?","en":"The thermometers show summer temperatures for three places in the hot, temperate, and cold zones. Which is closest to the equator, and which is closest to a pole?"},
          {"vi":"Nơi Q gần Xích đạo nhất, Nơi P gần cực nhất","en":"Place Q is closest to the equator; Place P is closest to a pole"},
          [{"vi":"Nơi P gần Xích đạo nhất, Nơi Q gần cực nhất","en":"Place P is closest to the equator; Place Q is closest to a pole","loi":{"vi":"Càng gần Xích đạo thì trời càng nóng hay càng lạnh? Đối chiếu lại chiều cao ba cột nhiệt kế.","en":"Is it hotter or colder near the equator? Match that with the three thermometer levels."}},
            {"vi":"Nơi Q gần Xích đạo nhất, Nơi R gần cực nhất","en":"Place Q is closest to the equator; Place R is closest to a pole","loi":{"vi":"So lại nhiệt độ của Nơi P và Nơi R xem nơi nào thấp nhất.","en":"Compare Place P and Place R to see which one has the lowest temperature."}},
            {"vi":"Nơi R gần Xích đạo nhất, Nơi P gần cực nhất","en":"Place R is closest to the equator; Place P is closest to a pole","loi":{"vi":"Nơi P thấp nhất đã khớp gần cực. Tìm nhiệt kế có mức cao nhất để ghép với gần Xích đạo.","en":"Place P matches near the pole. Find the highest reading for near the equator."}}],
          {"vi":"Gần Xích đạo là đới nóng nên nhiệt độ cao nhất (Nơi Q, 30 °C). Càng gần cực càng lạnh nên thấp nhất là đới lạnh (Nơi P, 4 °C).","en":"Near the equator is the hot zone with the highest temperature (Place Q, 30 °C). Near the poles is the cold zone with the lowest (Place P, 4 °C)."},
          {"loai":"nhiet-ke","cot":[{"do":4,"nhan":{"vi":"Nơi P","en":"Place P"}},{"do":30,"nhan":{"vi":"Nơi Q","en":"Place Q"}},{"do":16,"nhan":{"vi":"Nơi R","en":"Place R"}}],"alt":{"vi":"Ba nhiệt kế mùa hè: Nơi P chỉ 4 °C, Nơi Q chỉ 30 °C, Nơi R chỉ 16 °C.","en":"Three summer thermometers: Place P shows 4 °C, Place Q shows 30 °C, Place R shows 16 °C."}}),
        q("s3-ct-zones-tt4", "s3-climate-temps", 0,
          {"vi":"Gia đình bé muốn đến nơi có đủ 4 mùa rõ rệt và nhiệt độ lúc đi mát mẻ khoảng 18 đến 22 °C (giả sử). Theo bảng, nơi nào phù hợp và thuộc đới nào?","en":"Your family wants to visit a place with 4 clear seasons and cool weather around 18 to 22 °C. Which site fits, and what climate zone is it?"},
          {"vi":"Nơi 2, thuộc đới ôn hoà","en":"Site 2, in the temperate zone"},
          [{"vi":"Nơi 2, thuộc đới nóng","en":"Site 2, in the hot zone","loi":{"vi":"Nơi 2 đã khớp cả hai điều kiện, hãy nhớ lại tên đới khí hậu có đủ 4 mùa rõ rệt.","en":"Site 2 fits both clues; recall which climate zone has 4 clear seasons."}},
            {"vi":"Nơi 1, thuộc đới ôn hoà","en":"Site 1, in the temperate zone","loi":{"vi":"So lại nhiệt độ và cột khí hậu của Nơi 1 với hai yêu cầu trong đề.","en":"Check Site 1's temperature and climate column against both requirements."}},
            {"vi":"Nơi 3, thuộc đới lạnh","en":"Site 3, in the cold zone","loi":{"vi":"6 °C rất lạnh, không nằm trong khoảng mát mẻ 18 đến 22 °C và không có 4 mùa rõ rệt.","en":"6 °C is very cold, outside 18 to 22 °C and without 4 mild seasons."}}],
          {"vi":"Nơi 2 có nhiệt độ 19 °C (trong khoảng 18 đến 22 °C) và có đủ 4 mùa xuân, hạ, thu, đông rõ rệt. Đó là đặc điểm của đới ôn hoà.","en":"Site 2 is 19 °C (within 18 to 22 °C) and has 4 distinct seasons, which defines the temperate zone."},
          {"loai":"bang","cot":[{"vi":"Nơi","en":"Site"},{"vi":"Nhiệt độ","en":"Temp"},{"vi":"Khí hậu","en":"Climate"}],"hang":[[{"vi":"Nơi 1","en":"Site 1"},{"vi":"33 °C","en":"33 °C"},{"vi":"Nóng","en":"Hot"}],[{"vi":"Nơi 2","en":"Site 2"},{"vi":"19 °C","en":"19 °C"},{"vi":"4 mùa","en":"4 seasons"}],[{"vi":"Nơi 3","en":"Site 3"},{"vi":"6 °C","en":"6 °C"},{"vi":"Rất lạnh","en":"Very cold"}]],"alt":{"vi":"Bảng ba nơi: Nơi 1 là 33 °C nóng; Nơi 2 là 19 °C có 4 mùa; Nơi 3 là 6 °C rất lạnh.","en":"Table of three sites: Site 1 is 33 °C hot; Site 2 is 19 °C with 4 seasons; Site 3 is 6 °C very cold."}}),
        q("s3-la-count-tt3", "s3-leaf-area", 3,
          {"vi":"Chiếc lá trên lưới ô vuông cạnh 1 cm có các ô phủ kín và các ô phủ hơn nửa. Nếu lá bị sâu ăn mất 3 ô nguyên vẹn bên trong, diện tích lá còn lại khoảng mấy cm²?","en":"The leaf on the 1 cm grid covers full squares and more-than-half squares. If a caterpillar eats 3 full squares inside it, about how many cm² remain?"},
          {"vi":"21 cm²","en":"21 cm²"},
          [{"vi":"24 cm²","en":"24 cm²","loi":{"vi":"Đây là diện tích cả chiếc lá lúc nguyên vẹn, chưa bớt phần 3 ô bị sâu ăn.","en":"This is the whole leaf area before removing the 3 eaten squares."}},
            {"vi":"15 cm²","en":"15 cm²","loi":{"vi":"Cách đếm này mới tính các ô phủ kín, chưa cộng thêm các ô phủ hơn nửa.","en":"This only counts full squares and leaves out the more-than-half squares."}},
            {"vi":"27 cm²","en":"27 cm²","loi":{"vi":"Lá bị sâu ăn mất 3 ô thì diện tích còn lại phải nhỏ hơn hay lớn hơn lúc đầu?","en":"If 3 squares are eaten away, should the remaining area be smaller or larger?"}}],
          {"vi":"Chiếc lá gồm 18 ô kín và 6 ô hơn nửa nên diện tích ban đầu khoảng 18 + 6 = 24 cm². Bị sâu ăn 3 ô thì còn lại 24 − 3 = 21 cm².","en":"The leaf has 18 full squares and 6 more-than-half squares, totalling about 18 + 6 = 24 cm². Minus 3 eaten squares leaves 24 − 3 = 21 cm²."},
          {"loai":"luoi","dong":[".#####.","n#####n","n#####n",".n###n."],"alt":{"vi":"Lưới ô vuông cạnh 1 cm vẽ một chiếc lá gồm 18 ô phủ kín và 6 ô phủ hơn nửa.","en":"A 1 cm square grid showing a leaf covering 18 full squares and 6 more-than-half squares."}}),
        q("s3-la-count-tt4", "s3-leaf-area", 1,
          {"vi":"Lá M dài 8 cm nhưng hẹp, diện tích chỉ 10 cm² (giả sử). Lá N dài 4 cm đặt trên lưới 1 cm như hình. Hải bảo lá M dài gấp đôi nên diện tích lớn hơn. Hải đúng hay sai?","en":"Leaf M is 8 cm long but narrow, with an area of 10 cm². Leaf N is 4 cm long and shown on the 1 cm grid. Hai says Leaf M has a larger area because it is twice as long. Is Hai right?"},
          {"vi":"Hải sai vì lá N diện tích khoảng 12 cm², lớn hơn lá M","en":"Hai is wrong because Leaf N is about 12 cm², larger than Leaf M"},
          [{"vi":"Hải đúng vì lá nào dài hơn thì diện tích chắc chắn lớn hơn","en":"Hai is right because a longer leaf always has a larger area","loi":{"vi":"Đếm tổng số ô kín và ô hơn nửa của lá N trên hình rồi so với 10 cm².","en":"Count Leaf N's full and more-than-half squares on the grid and compare with 10 cm²."}},
            {"vi":"Hải đúng vì lá N chỉ có 8 ô kín, nhỏ hơn 10 cm²","en":"Hai is right because Leaf N has only 8 full squares, under 10 cm²","loi":{"vi":"Khi ước lượng diện tích lá trên lưới, ngoài ô kín còn phải tính thêm loại ô nào?","en":"When estimating leaf area on a grid, which other squares are counted besides full ones?"}},
            {"vi":"Hải sai vì lá N diện tích khoảng 16 cm², lớn hơn lá M","en":"Hai is wrong because Leaf N is about 16 cm², larger than Leaf M","loi":{"vi":"Đếm lại từng hàng ô kín và ô hơn nửa của lá N trên lưới, không đếm ô trống.","en":"Recount each row of full and more-than-half squares on Leaf N without empty squares."}}],
          {"vi":"Lá N có 8 ô kín và 4 ô hơn nửa nên diện tích khoảng 8 + 4 = 12 cm², lớn hơn lá M (10 cm²). Lá dài hơn không phải lúc nào cũng có diện tích lớn hơn.","en":"Leaf N has 8 full and 4 more-than-half squares, about 12 cm², which is larger than Leaf M (10 cm²). Longer does not always mean larger area."},
          {"loai":"luoi","dong":[".##.","n##n","n##n",".##."],"alt":{"vi":"Lưới ô vuông cạnh 1 cm vẽ lá N gồm 8 ô phủ kín và 4 ô phủ hơn nửa.","en":"A 1 cm square grid showing Leaf N with 8 full squares and 4 more-than-half squares."}}),
        q("s3-la-shade-tt3", "s3-leaf-area", 1,
          {"vi":"Hai cây cùng loài được trồng ở hai chỗ (giả sử): một cây ngoài nắng, một cây trong bóng râm. Nhìn biểu đồ tranh, cây nào trồng trong bóng râm và diện tích lá lớn gấp mấy lần cây kia?","en":"Two plants of the same species grow in different spots: one in sunlight, one in shade. From the pictograph, which grows in shade, and how many times larger is its leaf area?"},
          {"vi":"Cây Y trong bóng râm, diện tích lá lớn gấp 2 lần","en":"Plant Y in the shade, with leaf area 2 times larger"},
          [{"vi":"Cây X trong bóng râm, diện tích lá lớn gấp 2 lần","en":"Plant X in the shade, with leaf area 2 times larger","loi":{"vi":"Cây trong bóng râm thường có lá bản rộng hơn để hứng thêm ánh sáng. Xem lại hai hàng hình.","en":"Shade leaves are usually wider to catch more light. Recheck the two rows."}},
            {"vi":"Cây Y trong bóng râm, diện tích lá lớn gấp 3 lần","en":"Plant Y in the shade, with leaf area 3 times larger","loi":{"vi":"Thử lấy số hình của Cây X nhân với 3 xem có bằng số hình của Cây Y không.","en":"Multiply Plant X's icons by 3 to see if it equals Plant Y's icons."}},
            {"vi":"Cây Y trong bóng râm, diện tích lá lớn gấp 5 lần","en":"Plant Y in the shade, with leaf area 5 times larger","loi":{"vi":"5 cm² là giá trị của mỗi hình, không phải số lần lớn hơn giữa hai cây.","en":"5 cm² is the value of one icon, not how many times larger one plant is."}}],
          {"vi":"Cây X có 3 × 5 = 15 cm², Cây Y có 6 × 5 = 30 cm². Cây Y lá rộng gấp 30 : 15 = 2 lần để hứng thêm sáng nên trồng trong bóng râm.","en":"Plant X is 3 × 5 = 15 cm² and Plant Y is 6 × 5 = 30 cm². Plant Y's leaves are 30 ÷ 15 = 2 times larger to catch more light in the shade."},
          {"loai":"tranh","moiHinh":5,"vat":{"vi":"cm²","en":"cm²"},"hang":[{"nhan":{"vi":"Cây X","en":"Plant X"},"soHinh":3},{"nhan":{"vi":"Cây Y","en":"Plant Y"},"soHinh":6}],"alt":{"vi":"Biểu đồ tranh diện tích lá (mỗi hình là 5 cm²): Cây X có 3 hình, Cây Y có 6 hình.","en":"Pictograph of leaf area (each icon is 5 cm²): Plant X has 3 icons, Plant Y has 6 icons."}}),
        q("s3-la-shade-tt4", "s3-leaf-area", 3,
          {"vi":"Muốn kiểm tra xem lá mọc trong bóng râm có rộng hơn lá ngoài nắng không, Ly hái một chiếc lá bàng trong sân râm rồi so diện tích với một chiếc lá khế ngoài nắng. Cách thử sai ở đâu?","en":"To test if shade leaves are wider than sun leaves, Ly compares a tropical almond leaf from the shade with a starfruit leaf from the sun. What makes this test unfair?"},
          {"vi":"So hai loài cây khác nhau thay vì cùng một loài cây","en":"Comparing two different plant species instead of the same species"},
          [{"vi":"Phải tưới nước cho cả hai cây ngay trước khi đo lá","en":"Both trees must be watered just before measuring","loi":{"vi":"Tưới xong thì lá bàng và lá khế có bằng cỡ nhau không? Tìm điều khác hẳn giữa hai chiếc lá.","en":"After watering, would the two leaves be the same size? Look for the big difference between them."}},
            {"vi":"Không dùng lưới ô vuông đo lá bàng được vì lá quá to","en":"You cannot use a square grid to measure a big almond leaf","loi":{"vi":"Lưới ô vuông đo được mọi chiếc lá. Hãy xem Ly đã chọn hai chiếc lá từ những cây nào.","en":"A square grid works for any leaf. Check which trees Ly picked the two leaves from."}},
            {"vi":"Phải hái hai chiếc lá dài bằng nhau rồi mới so diện tích","en":"She must pick two leaves of the same length before comparing","loi":{"vi":"Nếu cố ý chọn lá giống cỡ nhau thì còn thấy được nắng và râm khác nhau thế nào không?","en":"If you choose leaves of the same size on purpose, can you still see what sun and shade do?"}}],
          {"vi":"Lá bàng vốn to hơn lá khế sẵn rồi nên so như vậy không chứng minh được tác động của bóng râm. Cần so lá của cùng một loài cây mọc ở hai chỗ nắng và râm.","en":"Almond leaves are naturally larger than starfruit leaves, so comparing them proves nothing about shade. Compare leaves from the same plant species."}),
        q("s3-wc-tally-tt3", "s3-weather-chance", 0,
          {"vi":"Biểu đồ tranh ghi thời tiết một tháng 30 ngày (giả sử, mỗi hình ứng với 4 ngày, nửa hình là 2 ngày). Số ngày nắng nhiều hơn tổng số ngày nhiều mây và mưa mấy ngày?","en":"The pictograph shows weather in a 30-day month (each icon is 4 days, half is 2 days). How many more sunny days are there than cloudy and rainy days combined?"},
          {"vi":"6 ngày","en":"6 days"},
          [{"vi":"10 ngày","en":"10 days","loi":{"vi":"Đọc kĩ yêu cầu: cần so số ngày nắng với tổng của cả hai hàng nhiều mây và mưa.","en":"Check the wording: compare sunny days with cloudy and rainy days together."}},
            {"vi":"4 ngày","en":"4 days","loi":{"vi":"Kiểm tra lại nửa hình ở hàng Nắng ứng với mấy ngày rồi tính lại tổng từng bên.","en":"Check how many days the half icon in Sunny stands for, then recheck both totals."}},
            {"vi":"12 ngày","en":"12 days","loi":{"vi":"Đây mới là tổng số ngày nhiều mây và mưa, chưa so với số ngày nắng.","en":"This is only the total of cloudy and rainy days, not the difference with sunny days."}}],
          {"vi":"Ngày nắng có 4 × 4 + 2 = 18 ngày. Tổng ngày nhiều mây và mưa là (2 + 1) × 4 = 12 ngày. Vậy ngày nắng nhiều hơn 18 − 12 = 6 ngày.","en":"Sunny days are 4 × 4 + 2 = 18. Cloudy plus rainy days are (2 + 1) × 4 = 12. Sunny days exceed them by 18 − 12 = 6 days."},
          {"loai":"tranh","moiHinh":4,"vat":{"vi":"ngày","en":"days"},"hang":[{"nhan":{"vi":"Nắng","en":"Sunny"},"soHinh":4.5},{"nhan":{"vi":"Nhiều mây","en":"Cloudy"},"soHinh":2},{"nhan":{"vi":"Mưa","en":"Rainy"},"soHinh":1}],"alt":{"vi":"Biểu đồ tranh thời tiết tháng 30 ngày (mỗi hình 4 ngày): Nắng bốn hình rưỡi, Nhiều mây 2 hình, Mưa 1 hình.","en":"Weather pictograph for 30 days (each icon is 4 days): Sunny four and a half icons, Cloudy 2 icons, Rainy 1 icon."}}),
        q("s3-wc-tally-tt4", "s3-weather-chance", 2,
          {"vi":"Trong sổ thời tiết tháng 10 có 31 ngày (giả sử), tổ trực nhật gạch 3 bó năm vạch và 2 vạch lẻ cho ngày nắng, ghi 6 ngày nhiều mây, còn lại là ngày mưa. Tháng đó có mấy ngày mưa?","en":"In a 31-day October weather log, sunny days have 3 tally bundles of five plus 2 single marks, cloudy days are 6, and the rest are rainy. How many rainy days were there?"},
          {"vi":"8 ngày mưa","en":"8 rainy days"},
          [{"vi":"17 ngày mưa","en":"17 rainy days","loi":{"vi":"Đây là số ngày nắng vừa đếm từ các bó vạch, chưa trừ tiếp để tìm ngày mưa.","en":"This is the sunny day count from the tallies, not the remaining rainy days."}},
            {"vi":"20 ngày mưa","en":"20 rainy days","loi":{"vi":"Mỗi bó vạch biểu diễn 5 ngày chứ không phải 1 ngày. Đếm lại số ngày nắng trước.","en":"Each tally bundle stands for 5 days, not 1 day. Recount the sunny days first."}},
            {"vi":"14 ngày mưa","en":"14 rainy days","loi":{"vi":"Thử cộng số ngày nắng, ngày nhiều mây và số này xem có ra đúng 31 ngày không.","en":"Add sunny days, cloudy days, and this number to see if they total 31 days."}}],
          {"vi":"Số ngày nắng là 3 × 5 + 2 = 17 ngày. Tổng ngày nắng và nhiều mây là 17 + 6 = 23 ngày. Vậy số ngày mưa là 31 − 23 = 8 ngày.","en":"Sunny days are 3 × 5 + 2 = 17. Sunny plus cloudy is 17 + 6 = 23 days. Rainy days are 31 − 23 = 8 days."}),
        q("s3-wc-chance-tt3", "s3-weather-chance", 2,
          {"vi":"Bé muốn chọn một hộp kín để rút nhắm mắt 1 thẻ sao cho việc rút ra thẻ Mưa ở mức có thể (không phải chắc chắn, cũng không phải không thể). Nhìn bảng, bé chọn hộp nào?","en":"You want a closed box where drawing 1 Rain card blindly is possible (neither certain nor impossible). Which box should you choose?"},
          {"vi":"Hộp 2 vì bên trong có cả thẻ Mưa lẫn thẻ Nắng","en":"Box 2 because it holds both Rain and Sun cards"},
          [{"vi":"Hộp 3 vì toàn là thẻ Mưa nên dễ rút ra nhất","en":"Box 3 because it has only Rain cards so it is easiest","loi":{"vi":"Nếu hộp chỉ có toàn thẻ Mưa thì việc rút ra thẻ Mưa thuộc mức chắc chắn hay có thể?","en":"If a box has only Rain cards, is drawing a Rain card certain or just possible?"}},
            {"vi":"Hộp 1 vì có 5 thẻ giống nhau trong hộp kín","en":"Box 1 because it has 5 matching cards inside","loi":{"vi":"Kiểm tra xem trong Hộp 1 có mấy thẻ Mưa để biết có rút ra được không.","en":"Check how many Rain cards are in Box 1 to see if drawing one can happen."}},
            {"vi":"Cả Hộp 2 và Hộp 3 vì cả hai đều có thẻ Mưa","en":"Both Box 2 and Box 3 because both contain Rain cards","loi":{"vi":"Đọc lại yêu cầu trong ngoặc của đề: không phải chắc chắn và không phải không thể.","en":"Reread the rule in brackets: neither certain nor impossible."}}],
          {"vi":"Ở Hộp 1 rút thẻ Mưa là không thể; ở Hộp 3 là chắc chắn. Chỉ Hộp 2 có cả hai loại thẻ nên rút thẻ Mưa là có thể.","en":"In Box 1 a Rain card is impossible; in Box 3 it is certain. Only Box 2 has both card types, making Rain possible."},
          {"loai":"bang","cot":[{"vi":"Hộp","en":"Box"},{"vi":"Nắng","en":"Sun"},{"vi":"Mưa","en":"Rain"}],"hang":[[{"vi":"Hộp 1","en":"Box 1"},{"vi":"5 thẻ","en":"5 cards"},{"vi":"0 thẻ","en":"0 cards"}],[{"vi":"Hộp 2","en":"Box 2"},{"vi":"3 thẻ","en":"3 cards"},{"vi":"2 thẻ","en":"2 cards"}],[{"vi":"Hộp 3","en":"Box 3"},{"vi":"0 thẻ","en":"0 cards"},{"vi":"5 thẻ","en":"5 cards"}]],"alt":{"vi":"Bảng số thẻ trong ba hộp: Hộp 1 có 5 thẻ Nắng; Hộp 2 có 3 thẻ Nắng và 2 thẻ Mưa; Hộp 3 có 5 thẻ Mưa.","en":"Table of cards in three boxes: Box 1 has 5 Sun; Box 2 has 3 Sun and 2 Rain; Box 3 has 5 Rain."}}),
        q("s3-wc-chance-tt4", "s3-weather-chance", 0,
          {"vi":"Trong hộp kín có 9 thẻ Nắng và 1 thẻ Mưa (giả sử). Dũng bảo vì thẻ Nắng nhiều gấp 9 lần nên rút nhắm mắt 1 thẻ chắc chắn sẽ ra thẻ Nắng. Nhận xét nào đúng?","en":"A closed box has 9 Sun cards and 1 Rain card. Dung says because there are 9 times as many Sun cards, drawing 1 blindly is certain to be Sun. Which comment is right?"},
          {"vi":"Dũng sai vì còn 1 thẻ Mưa nên rút Nắng chỉ là có thể","en":"Dung is wrong because 1 Rain card remains, so Sun is only possible"},
          [{"vi":"Dũng đúng vì 9 thẻ Nắng quá nhiều so với 1 thẻ Mưa","en":"Dung is right because 9 Sun cards far outnumber 1 Rain card","loi":{"vi":"Phân biệt giữa việc rất dễ xảy ra với việc chắc chắn luôn luôn xảy ra.","en":"Tell apart something very likely from something certain to happen every time."}},
            {"vi":"Dũng sai vì rút nhắm mắt 1 thẻ không thể nào ra thẻ Nắng","en":"Dung is wrong because drawing a Sun card blindly is impossible","loi":{"vi":"Trong hộp có tới 9 thẻ Nắng thì việc rút ra thẻ Nắng có xảy ra được không?","en":"With 9 Sun cards in the box, can drawing a Sun card happen?"}},
            {"vi":"Dũng đúng vì 1 thẻ Mưa quá ít nên không bao giờ rút trúng","en":"Dung is right because 1 Rain card is too few to ever be drawn","loi":{"vi":"Dù chỉ có 1 thẻ Mưa trong hộp, tay bé vẫn có thể chạm trúng thẻ đó không?","en":"Even with just 1 Rain card inside, could your hand still pick that card?"}}],
          {"vi":"Chỉ dùng từ chắc chắn khi mọi lần đều xảy ra. Vì hộp vẫn còn 1 thẻ Mưa nên rút thẻ Nắng rất dễ xảy ra nhưng chỉ là có thể.","en":"Something is certain only when no other outcome exists. With 1 Rain card still in the box, drawing Sun is only possible."}),
        q("s3-rg-measure-tt3", "s3-rain-gauge", 3,
          {"vi":"Sơ đồ ghi bốn bước đo lượng mưa của nhóm Lan. Một bước bị sai làm mực nước đo được luôn cao hơn lượng mưa thật. Cần sửa bước đó thế nào?","en":"The diagram shows Lan's four steps to measure rainfall. One wrong step always makes the reading higher than the real rainfall. How should it be fixed?"},
          {"vi":"Đổi sang dùng ca có thành thẳng đứng từ đáy lên miệng","en":"Switch to a container with straight vertical sides"},
          [{"vi":"Chuyển ca vào dưới tán cây để nước bớt dâng","en":"Move the jar under a tree so that the water rises less","loi":{"vi":"Tán cây giữ lại bao nhiêu nước thì con có biết chắc không?","en":"Can you know for sure how much rain the leaves hold back?"}},
            {"vi":"Giữ lại nước mưa trong ca cho ngày hôm sau đỡ phải đo lại","en":"Keep the rainwater in the jar for the next day","loi":{"vi":"Kiểm tra lại tác dụng của từng bước đối với độ chính xác của mực nước mưa.","en":"Check how each step affects the accuracy of the rainfall measurement."}},
            {"vi":"Nhìn từ trên cao xuống thay vì ngang mực nước","en":"Look down from above instead of at water level","loi":{"vi":"Thử đọc vạch một cốc nước từ trên xuống rồi từ ngang. Số nào rõ hơn?","en":"Read the mark on a glass of water from above, then from the side. Which is clearer?"}}],
          {"vi":"Ca miệng loe hứng nước trên diện tích rộng hơn đáy rồi dồn xuống đáy nhỏ, làm mực nước dâng cao giả. Cần dùng ca thành thẳng đứng.","en":"A flared jar catches rain over a wider mouth and funnels it into a narrow base, inflating the height. Use a straight-sided jar."},
          {"loai":"day","o":[{"vi":"Chọn ca miệng loe","en":"Pick flared jar"},{"vi":"Đặt nơi thoáng sân","en":"Put in open yard"},{"vi":"Mắt ngang mực nước","en":"Eye at water level"},{"vi":"Đổ hết nước sau đo","en":"Empty after reading"}],"alt":{"vi":"Sơ đồ bốn bước đo mưa: Chọn ca miệng loe, Đặt nơi thoáng sân, Mắt ngang mực nước, Đổ hết nước sau đo.","en":"Four rain-gauge steps: Pick flared jar, Put in open yard, Eye at water level, Empty after reading."}}),
        q("s3-rg-measure-tt4", "s3-rain-gauge", 1,
          {"vi":"Cùng một trận mưa, bé đặt ba ống đo giống hệt nhau ở ba chỗ (giả sử). Bi bảo: \"Số lớn nhất là đúng nhất vì hứng được nhiều mưa nhất.\" Nhận xét nào đúng?","en":"In the same rain, you put three identical gauges in three places. Bi says, \"The biggest number is the best, because it caught the most rain.\" Which comment is right?"},
          {"vi":"Bi sai, nên tin ống đặt ở sân trống","en":"Bi is wrong; trust the gauge in the open yard"},
          [{"vi":"Bi đúng, nên tin ống đặt sát mái hiên","en":"Bi is right; trust the gauge by the roof edge","loi":{"vi":"Ngoài mưa rơi thẳng xuống, chỗ này còn nhận nước từ đâu chảy tới?","en":"Besides rain falling straight down, where else does water come from there?"}},
            {"vi":"Bi sai, nên tin ống dưới cây vì số nhỏ nhất","en":"Bi is wrong; trust the one under the tree, as it is smallest","loi":{"vi":"Đứng dưới tán cây lúc mưa, con ướt ít hay nhiều hơn ngoài sân?","en":"Under a tree in the rain, do you get less wet or more wet than in the open?"}},
            {"vi":"Bi sai, phải cộng cả ba số mới ra lượng mưa","en":"Bi is wrong; add all three numbers to get the rainfall","loi":{"vi":"Cả ba ống cùng đo một trận mưa. Ba người cùng đo một cái bàn thì có cộng lại không?","en":"All three measured the same rain. If three people measure one table, do you add the numbers?"}}],
          {"vi":"Ống sát mái hiên nhận thêm nước từ mái chảy xuống nên số quá lớn. Tán cây giữ bớt nước nên số quá nhỏ. Sân trống không bị cả hai, nên 21 mm đáng tin nhất.","en":"The gauge by the roof edge also gets water running off the roof, so its number is too big. Leaves hold back some rain, so that number is too small. The open yard has neither problem, so 21 mm is the one to trust."},
          {"loai":"bang","cot":[{"vi":"Chỗ đặt","en":"Place"},{"vi":"Số đo","en":"Reading"}],"hang":[[{"vi":"Dưới tán cây","en":"Under a tree"},{"vi":"9 mm","en":"9 mm"}],[{"vi":"Sát mái hiên","en":"By the roof"},{"vi":"45 mm","en":"45 mm"}],[{"vi":"Sân trống","en":"Open yard"},{"vi":"21 mm","en":"21 mm"}]],"alt":{"vi":"Bảng ba ống đo cùng trận mưa: dưới tán cây 9 mm; sát mái hiên 45 mm; sân trống 21 mm.","en":"Three gauges in the same rain: under a tree 9 mm; by the roof edge 45 mm; open yard 21 mm."}}),
        q("s3-rg-data-tt3", "s3-rain-gauge", 1,
          {"vi":"Biểu đồ ghi lượng mưa ba ngày đầu tuần (giả sử). Biết tổng lượng mưa cả bốn ngày từ thứ 2 đến thứ 5 là 70 mm, lượng mưa ngày thứ 5 là bao nhiêu mi-li-mét?","en":"The chart shows rainfall for the first three days of the week. If total rainfall for all four days (Mon to Thu) is 70 mm, how many millimetres fell on Thursday?"},
          {"vi":"20 mm","en":"20 mm"},
          [{"vi":"50 mm","en":"50 mm","loi":{"vi":"Đây mới là tổng lượng mưa của ba ngày trên biểu đồ, chưa tìm phần của ngày thứ 5.","en":"This is the sum of the first three days, not Thursday's rainfall alone."}},
            {"vi":"30 mm","en":"30 mm","loi":{"vi":"Thử cộng số này với cả ba cột trên biểu đồ xem tổng có ra đúng 70 mm không.","en":"Add this number to all three bars in the chart to see if the total is 70 mm."}},
            {"vi":"15 mm","en":"15 mm","loi":{"vi":"Cộng lại chính xác chiều cao ba cột Thứ 2, Thứ 3 và Thứ 4 rồi so với 70 mm.","en":"Recalculate the sum of Mon, Tue, and Wed bars, then compare with 70 mm."}}],
          {"vi":"Tổng lượng mưa 3 ngày đầu là 15 + 25 + 10 = 50 mm. Vậy lượng mưa ngày thứ 5 là 70 − 50 = 20 mm.","en":"The first three days total 15 + 25 + 10 = 50 mm. Thursday's rainfall is 70 − 50 = 20 mm."},
          {"loai":"cot","donVi":{"vi":"mm","en":"mm"},"vach":5,"cot":[{"nhan":{"vi":"Thứ 2","en":"Mon"},"so":15},{"nhan":{"vi":"Thứ 3","en":"Tue"},"so":25},{"nhan":{"vi":"Thứ 4","en":"Wed"},"so":10}],"alt":{"vi":"Biểu đồ lượng mưa ba ngày: Thứ 2 là 15 mm, Thứ 3 là 25 mm, Thứ 4 là 10 mm.","en":"Rainfall bar chart for three days: Mon 15 mm, Tue 25 mm, Wed 10 mm."}}),
        q("s3-rg-data-tt4", "s3-rain-gauge", 3,
          {"vi":"Tháng 9, trường bé đo được tổng lượng mưa 80 mm, nhiều gấp đôi tổng lượng mưa tháng 8 (giả sử). Hùng bảo vậy tổng lượng mưa cả hai tháng là 160 mm. Nhận xét nào đúng?","en":"In September, the school measured 80 mm of rain, twice as much as in August. Hung says the two-month total is 160 mm. Which comment is right?"},
          {"vi":"Hùng sai vì tháng 8 có 40 mm nên hai tháng là 120 mm","en":"Hung is wrong; August had 40 mm, so both months total 120 mm"},
          [{"vi":"Hùng đúng vì 80 mm gấp đôi lên thành 160 mm","en":"Hung is right because doubling 80 mm gives 160 mm","loi":{"vi":"Đọc kĩ xem tháng 8 nhiều hơn hay ít hơn tháng 9 rồi tính lại tổng hai tháng.","en":"Check whether August had more or less rain than September, then add both months."}},
            {"vi":"Hùng sai vì tháng 8 là 160 mm nên hai tháng là 240 mm","en":"Hung is wrong; August had 160 mm, so both months total 240 mm","loi":{"vi":"Tháng 9 gấp đôi tháng 8 nghĩa là tháng 9 lớn hơn. Tìm lượng mưa tháng 8 trước.","en":"September is twice August, so September is larger. Find August's rainfall first."}},
            {"vi":"Hùng sai vì tổng lượng mưa cả hai tháng chỉ là 40 mm","en":"Hung is wrong because both months together total only 40 mm","loi":{"vi":"40 mm mới là lượng mưa riêng tháng 8, cần cộng thêm lượng mưa tháng 9 nữa.","en":"40 mm is only August's rainfall; add September's rainfall too."}}],
          {"vi":"Tháng 9 (80 mm) gấp đôi tháng 8 nên tháng 8 có 80 : 2 = 40 mm. Tổng lượng mưa cả hai tháng là 80 + 40 = 120 mm.","en":"Since September (80 mm) is twice August, August had 80 ÷ 2 = 40 mm. Both months total 80 + 40 = 120 mm."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { tnxh3: KL.tnxh3HaiBuoc2Drills };
})(typeof window === 'undefined' ? globalThis : window);
