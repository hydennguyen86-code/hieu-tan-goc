/* Bộ luyện Tự nhiên và Xã hội 3 trong đời thực, phần 3: 20 kĩ năng, mỗi kĩ năng 2 câu ứng dụng.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s3-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-tnxh3-ung-dung.test.js.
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
  var GOAL = { vi: 'Mỗi kĩ năng 2 câu: dùng khoa học vào việc thật hằng ngày.', en: 'Two questions per skill: using science in everyday life.' };

  KL.tnxh3UngDung3Drills = [
    {
      id: "tnxh3-ud-phuong-huong", title: {"vi":"TNXH 3 · Phương hướng, bóng nắng và khí hậu trong đời thực","en":"Science 3 · Directions, shadows and climate in real life"}, goal: GOAL,
      levels: [
        lv("s3-dr-four", "Bốn phương chính và phương Mặt Trời mọc, lặn", "The four directions and where the Sun rises and sets"),
        lv("s3-dr-map", "Xác định phương trên sơ đồ và bằng la bàn", "Finding directions on a map and with a compass"),
        lv("s3-dr-apply", "Dùng Mặt Trời và sơ đồ để chỉ phương ngoài đời", "Using the Sun and maps to point directions outdoors"),
        lv("s3-ss-shadow", "Hướng của bóng nắng", "Which way shadows point"),
        lv("s3-ss-clock", "Giờ và độ dài bóng", "Time and shadow length"),
        lv("s3-ct-read", "Đọc nhiệt kế", "Reading a thermometer"),
        lv("s3-ct-zones", "Ba đới khí hậu", "Three climate zones"),
        lv("s3-dl-time", "Độ dài ban ngày", "How long daytime lasts"),
        lv("s3-dl-season", "Ngày dài, ngày ngắn theo mùa", "Long and short days by season")
      ],
      questions: [
        q("s3-dr-four-tt1", "s3-directions", 1,
          {"vi":"Ban công nhà bé đón ánh nắng Mặt Trời mọc mỗi sáng sớm. Bé đứng quay mặt về phía đó, mắt nhìn xuống sân chứ không nhìn Mặt Trời. Sau lưng bé là phương nào?","en":"A balcony catches the rising sun every morning. Standing there facing the sunrise direction (without staring at the Sun), which direction is behind the child?"},
          {"vi":"Phương tây vì phía trước là đông nên sau lưng là tây","en":"West because facing east puts west directly behind"},
          [{"vi":"Phương nam vì sau lưng lúc nào cũng luôn là phương nam","en":"South because the direction behind you is always south","loi":{"vi":"Sau lưng chỉ là nam khi con quay mặt về bắc; sáng nhìn về phía Mặt Trời mọc là đang quay mặt về đông.","en":"South is behind you only when facing north; facing sunrise means looking east."}},
            {"vi":"Phương bắc vì hai phương đông và bắc nằm đối diện nhau","en":"North because east and north sit opposite each other","loi":{"vi":"Phương bắc đối diện với phương nam, không đối diện phương đông; con tìm cặp đối diện còn lại nhé.","en":"North is opposite south, not east; find the other pair of opposite directions."}},
            {"vi":"Phương đông vì ban công nằm trọn ở phía đông ngôi nhà","en":"East because the whole balcony faces the eastern side","loi":{"vi":"Phía trước mặt đang nhìn về phương đông rồi; con tìm phương ngược lại ở ngay sau lưng nhé.","en":"You are already facing east; find the opposite direction directly behind your back."}}],
          {"vi":"Buổi sáng Mặt Trời mọc ở phương đông nên đứng nhìn về phía Mặt Trời mọc là nhìn phương đông; phương đối diện ngay sau lưng là phương tây.","en":"The Sun rises in the east, so facing sunrise means facing east, which puts the opposite direction—west—behind you."}),
        q("s3-dr-four-tt2", "s3-directions", 3,
          {"vi":"Chiều đi chợ về, bạn Hào quay mặt về phía cổng chợ rồi bảo: \"Phía trước mặt tớ lúc này là phương bắc, quay sang trái là phương tây.\" Bạn Hào hiểu sai ở đâu?","en":"Facing the market gate in the afternoon, Hao says, 'In front of me is north, and to my left is west.' Where is Hao wrong?"},
          {"vi":"Bốn phương cố định, không tự quay theo hướng mặt người đứng","en":"The four directions stay fixed and never turn with your face"},
          [{"vi":"Hào nói đúng vì cổng chợ nào cũng xây quay về phương bắc","en":"Hao is right because every market gate always faces north","loi":{"vi":"Cổng chợ có thể quay về bất kì hướng nào; muốn biết phương bắc phải dựa vào Mặt Trời hoặc la bàn.","en":"A market gate can face any direction; use the Sun or a compass to find north."}},
            {"vi":"Khi quay mặt về bắc thì bên tay trái phải là phương đông","en":"When facing north, your left hand must point toward east","loi":{"vi":"Nếu thực sự quay mặt về bắc thì tay trái đúng là tây; chỗ Hào sai là tưởng hướng nào trước mặt cũng là bắc.","en":"Facing north really does put west on the left; Hao's mistake is assuming any forward view is north."}},
            {"vi":"Bốn phương chính gồm trên, dưới, trái và phải nên Hào gọi nhầm","en":"The four main directions are up, down, left, and right","loi":{"vi":"Bốn phương chính cố định là đông, tây, nam, bắc chứ không phải trên, dưới, trái, phải.","en":"The four fixed cardinal directions are east, west, south, and north, not up, down, left, and right."}}],
          {"vi":"Bốn phương đông, tây, nam, bắc là cố định ngoài trời, không quay theo hướng mặt người đứng. Chỉ khi quay đúng về phương bắc thì trước mặt mới là bắc.","en":"East, west, south, and north are fixed directions and do not turn with you. Forward is north only when you actually face north."}),
        q("s3-dr-map-tt1", "s3-directions", 0,
          {"vi":"Sơ đồ sở thú đặt phía bắc ở trên, chia thành bảng vị trí quanh Sân giữa. Muốn từ Sân giữa đi sang Khu hươu, gia đình cần đi về phía nào?","en":"A zoo map with north at the top shows spots around the Centre Square. From Centre Square, which direction leads to the Giraffes?"},
          {"vi":"Phương đông vì trên sơ đồ bên phải là phía đông","en":"East because the right side of the map is east"},
          [{"vi":"Phương tây vì Khu hươu nằm ở bên tay phải sơ đồ","en":"West because Giraffes sit on the right side of the map","loi":{"vi":"Trên sơ đồ có bắc ở trên thì phương tây ở bên trái (Khu voi); con xem bên phải là phương nào.","en":"With north at the top, west is on the left (elephants); check which direction is on the right."}},
            {"vi":"Phương nam vì đi ngang sang phải là đi về phía nam","en":"South because moving right across the map means south","loi":{"vi":"Phía nam nằm ở phía dưới sơ đồ (Cổng vào); từ Sân giữa sang Khu hươu là đi sang bên phải.","en":"South is at the bottom (entrance); going from the centre to the deer goes to the right."}},
            {"vi":"Phương bắc vì Khu hươu nằm ngay cạnh Hồ vịt phía trên","en":"North because Giraffes are near the Duck pond above","loi":{"vi":"Phía trên mới là phương bắc (Hồ vịt); từ Sân giữa sang Khu hươu là đi sang bên phải.","en":"North is upward toward the Duck pond; going from Square to Giraffes moves to the right."}}],
          {"vi":"Trên sơ đồ đặt phía bắc ở trên thì nam ở dưới, đông bên phải và tây bên trái. Khu hươu nằm bên phải Sân giữa nên ở phương đông.","en":"On a map with north at the top, south is down, west is left, and east is right. Giraffes are to the right, so go east."},
          {"loai":"bang","cot":[{"vi":"Trái","en":"Left"},{"vi":"Giữa","en":"Centre"},{"vi":"Phải","en":"Right"}],"hang":[["-",{"vi":"Hồ vịt","en":"Duck pond"},"-"],[{"vi":"Khu voi","en":"Elephants"},{"vi":"Sân giữa","en":"Square"},{"vi":"Khu hươu","en":"Giraffes"}],["-",{"vi":"Cổng vào","en":"Main gate"},"-"]],"alt":{"vi":"Bảng sơ đồ sở thú với bắc ở trên: Hồ vịt ở trên, Cổng vào ở dưới, Khu voi bên trái, Khu hươu bên phải Sân giữa","en":"Zoo map table with north at top: Duck pond top, Main gate bottom, Elephants left, Giraffes right of Square"}}),
        q("s3-dr-map-tt2", "s3-directions", 2,
          {"vi":"Một tấm sơ đồ khu vui chơi vẽ Cổng chính ở phía dưới, Nhà bóng ở góc trên bên phải nhưng lại quên vẽ mũi tên chỉ hướng. Còn thiếu điều gì mới biết chắc Nhà bóng ở phía đông bắc hay không?","en":"A playground map puts the Main Gate at the bottom and Ball Pit at top-right, with no direction arrow. What is missing to know the true directions?"},
          {"vi":"Mũi tên chỉ phương bắc trên sơ đồ hoặc đối chiếu la bàn","en":"A north arrow on the map or checking with a compass"},
          [{"vi":"Màu sơn của Cổng chính và số quả bóng trong Nhà bóng","en":"The gate's paint colour and how many balls are inside","loi":{"vi":"Màu sơn hay số bóng không cho biết phương hướng; con xem sơ đồ đang thiếu kí hiệu gì để đọc hướng.","en":"Paint colour or ball count cannot show directions; see what symbol the map is missing."}},
            {"vi":"Không thiếu gì vì đặt sơ đồ lên bàn thì trên là bắc","en":"Nothing is missing since the top of any drawing is north","loi":{"vi":"Nếu người vẽ xoay tờ giấy khác quy ước mà không ghi mũi tên phương bắc thì ta chưa thể chắc hướng thật.","en":"Without a north arrow showing how the map is oriented, you cannot be sure which edge is north."}},
            {"vi":"Cần thêm chiếc thước kẻ đo độ dài từ Cổng tới Nhà bóng","en":"A ruler to measure how far the Ball Pit is from the gate","loi":{"vi":"Thước kẻ chỉ đo khoảng cách dài ngắn, không xác định được đông tây nam bắc trên sơ đồ.","en":"A ruler measures distance only, not which direction is north, south, east, or west."}}],
          {"vi":"Muốn đọc chắc phương hướng trên một sơ đồ chưa ghi chú, còn thiếu mũi tên chỉ phương bắc (hoặc dùng la bàn đối chiếu ngoài thực tế).","en":"To know directions for sure on an unmarked map, you need a north arrow on the map or a real compass check."}),
        q("s3-dr-apply-tt1", "s3-directions", 2,
          {"vi":"Sơ đồ bốn bước dùng la bàn ngoài sân (trời nhiều mây) để tìm phương tây có hai bước bị đảo chỗ. Con cần đổi chỗ hai ô nào?","en":"This four-step plan to find west outside on a cloudy day with a compass has two steps swapped. Which two boxes should swap?"},
          {"vi":"Đổi chỗ ô 2 và ô 3 để chờ kim đứng yên trước","en":"Swap box 2 and box 3 so the needle stops first"},
          [{"vi":"Đổi chỗ ô 1 và ô 4 để nhìn sang tay trái trước tiên","en":"Swap box 1 and box 4 to look left before holding flat","loi":{"vi":"Bước đầu tiên luôn là đặt la bàn nằm ngang phẳng để kim quay tự do; con xem các ô còn lại nhé.","en":"Holding the compass flat must come first so the needle moves freely; check the other boxes."}},
            {"vi":"Sửa ô 4 thành nhìn sang tay phải là phương tây","en":"Change box 4 to look right to find west instead","loi":{"vi":"Khi đã quay mặt về phương bắc thì bên tay trái đúng là tây (tay phải là đông); con kiểm tra thứ tự kim đứng yên.","en":"Facing north correctly puts west on your left (east is right); check when the needle settles."}},
            {"vi":"Giữ nguyên vì kim đang lắc vẫn chỉ đúng ngay phương bắc","en":"Keep it because a swinging needle already shows north accurately","loi":{"vi":"Nếu kim chưa đứng yên thì đầu đỏ vẫn rung lắc dễ nhìn lệch; phải chờ kim đứng yên rồi mới quay mặt theo.","en":"A moving needle wobbles and gives a wrong reading; wait until it settles before facing it."}}],
          {"vi":"Đặt la bàn phẳng (ô 1), chờ kim đứng yên để đầu đỏ chỉ đúng phương bắc (ô 3 lên trước), quay mặt về bắc (ô 2), rồi nhìn bên tay trái là phương tây (ô 4).","en":"Hold it flat, wait for the red needle to settle on north, face north, then look left for west. Swap box 2 and box 3."},
          {"loai":"day","o":[{"vi":"Đặt la bàn nằm ngang phẳng","en":"Hold compass flat and level"},{"vi":"Quay mặt theo đầu kim đỏ","en":"Face where red needle points"},{"vi":"Chờ kim la bàn đứng yên","en":"Wait for needle to stop"},{"vi":"Nhìn sang tay trái là tây","en":"Look left to find west"}],"alt":{"vi":"Sơ đồ 4 bước dùng la bàn: đặt la bàn nằm ngang phẳng, quay mặt theo đầu kim đỏ, chờ kim la bàn đứng yên, nhìn sang tay trái là tây","en":"Four-step compass chain: hold flat, face red needle, wait for needle to stop, look left for west"}}),
        q("s3-dr-apply-tt2", "s3-directions", 0,
          {"vi":"Cầm la bàn đi dạo cùng bố mẹ về phía tây trong công viên, bạn Minh nhìn la bàn rồi bảo: \"Mình đi hướng tây nên đầu kim đỏ sẽ quay sang chỉ hướng tây.\" Minh hiểu sai ở đâu?","en":"Walking west in a park with a compass, Minh says, 'Since we walk west, the red needle will turn to point west.' Where is Minh wrong?"},
          {"vi":"Đi hướng nào thì đầu kim đỏ la bàn vẫn luôn chỉ phương bắc","en":"No matter where you walk, the red needle always points north"},
          [{"vi":"Minh nói đúng vì đầu kim đỏ luôn chỉ thẳng về phía trước mặt","en":"Minh is right because the red needle always points ahead","loi":{"vi":"Đầu kim đỏ la bàn không tự quay theo hướng bước đi của người cầm; con nhớ lại nó luôn chỉ đâu.","en":"The red compass tip does not follow your walking direction; recall where it always points."}},
            {"vi":"Khi đi về phương tây thì đầu kim đỏ quay sang chỉ phương đông","en":"When walking west, the red needle turns to point east","loi":{"vi":"Kim la bàn không đổi ngược sang hướng khác khi con di chuyển; nó chỉ cố định một phương nào?","en":"The needle does not flip to another direction as you walk; which fixed direction does it show?"}},
            {"vi":"La bàn chỉ dùng được buổi sáng khi thấy rõ Mặt Trời mọc","en":"A compass only works in the morning when sunrise is visible","loi":{"vi":"La bàn dùng được cả khi trời nhiều mây hay buổi chiều; con kiểm tra lại xem đầu kim đỏ chỉ hướng nào.","en":"A compass works even when cloudy or in the afternoon; check where the red tip always points."}}],
          {"vi":"Dù con quay người hay đi về hướng nào, đầu kim màu đỏ của la bàn vẫn luôn chỉ về phương bắc. Từ phương bắc con xác định được đông, tây và nam.","en":"Whichever way you turn or walk, the red tip of the compass needle always points north, letting you find all four directions."}),
        q("s3-ss-shadow-tt1", "s3-sun-shadow", 3,
          {"vi":"Biểu đồ đo bóng một chậu cây ở sân trường trong ngày nắng (giả sử). Lúc 8 giờ sáng bóng chậu cây đổ về phía nào, và lúc mấy giờ bóng ngắn nhất?","en":"The chart shows a potted plant's shadow in the schoolyard on a sunny day (sample). Which way does the shadow fall at 8 a.m., and when is it shortest?"},
          {"vi":"Phía tây vì bóng ngược Mặt Trời; ngắn nhất lúc 12 giờ","en":"West since shadows face away; shortest at 12 noon"},
          [{"vi":"Phía đông vì bóng cùng hướng Mặt Trời; ngắn nhất lúc 12 giờ","en":"East since shadows face the Sun; shortest at 12 noon","loi":{"vi":"Bóng ngắn nhất lúc 12 giờ là đúng, nhưng con kiểm tra lại xem bóng đổ cùng phía hay ngược phía với Mặt Trời nhé.","en":"Shortest at 12 o'clock is right, but check whether a shadow falls on the same side or the opposite side of the Sun."}},
            {"vi":"Phía tây vì bóng ngược Mặt Trời; ngắn nhất lúc 16 giờ","en":"West since shadows face away; shortest at 16:00","loi":{"vi":"Hướng bóng buổi sáng đúng rồi, nhưng con so lại chiều cao của cả ba cột trên biểu đồ xem giờ nào thấp nhất nhé.","en":"The morning shadow direction is right, but compare all three bars on the chart to see which hour is lowest."}},
            {"vi":"Phía đông vì nắng sáng yếu; ngắn nhất lúc 8 giờ sáng","en":"East since morning sun is weak; shortest at 8:00","loi":{"vi":"Lúc 8 giờ cột bóng cao nhất (105 cm) chứ không ngắn nhất, và con xem lại hướng bóng buổi sáng nhé.","en":"At 8 o'clock the shadow bar is tallest (105 cm), not shortest, and check the morning shadow direction again."}}],
          {"vi":"Lúc 8 giờ sáng Mặt Trời ở phía đông nên bóng đổ ngược lại về phía tây. Nhìn biểu đồ, khoảng giữa trưa 12 giờ bóng ngắn nhất (15 cm).","en":"At 8 a.m. the Sun is east so the shadow falls west. On the chart, noon (12 p.m.) has the shortest shadow at 15 cm."},
          {"loai":"cot","donVi":{"vi":"cm","en":"cm"},"vach":15,"cot":[{"nhan":{"vi":"8 giờ","en":"8 a.m."},"so":105},{"nhan":{"vi":"12 giờ","en":"12 p.m."},"so":15},{"nhan":{"vi":"16 giờ","en":"4 p.m."},"so":90}],"alt":{"vi":"Biểu đồ cột bóng chậu cây: 8 giờ là 105 cm, 12 giờ là 15 cm, 16 giờ là 90 cm","en":"Bar chart of the potted plant shadow: 8 a.m. is 105 cm, 12 p.m. is 15 cm, 4 p.m. is 90 cm"}}),
        q("s3-ss-shadow-tt2", "s3-sun-shadow", 1,
          {"vi":"Lúc 4 giờ chiều nắng gắt, bạn Tú nheo mắt nhìn thẳng lên Mặt Trời để tìm phía tây rồi bảo bóng sân phơi cũng đổ về phía tây. Bạn Tú làm sai ở đâu?","en":"In bright 4 p.m. sun, Tu squints straight at the Sun to find west and says the yard's shadow also points west. Where is Tu wrong?"},
          {"vi":"Không nhìn thẳng Mặt Trời; bóng chiều đổ ngược về phía đông","en":"Never stare at the Sun; afternoon shadows point opposite to east"},
          [{"vi":"Nheo mắt nhìn thẳng Mặt Trời thì an toàn, chỉ nhầm hướng bóng","en":"Squinting at the Sun is safe; only the shadow side is wrong","loi":{"vi":"Dù nheo mắt vẫn tuyệt đối không nhìn thẳng vào Mặt Trời vì hại mắt; chỉ nhìn bóng trên đất để tìm hướng.","en":"Even squinting at the Sun harms your eyes; never look directly at it—watch shadows on the ground instead."}},
            {"vi":"Không nhìn thẳng Mặt Trời, còn bóng buổi chiều đúng là về tây","en":"Never stare at the Sun, yet afternoon shadows do point west","loi":{"vi":"Tránh nhìn Mặt Trời là đúng, nhưng buổi chiều Mặt Trời ở phía tây thì bóng đổ về phía nào? Kiểm tra lại nhé.","en":"Avoiding looking at the Sun is right, but with the afternoon Sun in the west, which way does the shadow fall? Check again."}},
            {"vi":"4 giờ chiều Mặt Trời ở đông nên bóng đổ về tây","en":"At 4 p.m. the Sun sits east so shadows point toward west","loi":{"vi":"Buổi chiều Mặt Trời không ở phía đông đâu. Con nhớ lại Mặt Trời ở đâu buổi chiều và quy tắc an toàn cho mắt nhé.","en":"The afternoon Sun is not in the east. Recall where the Sun is in the afternoon and the eye safety rule."}}],
          {"vi":"Để bảo vệ mắt, tuyệt đối không nhìn thẳng vào Mặt Trời dù có nheo mắt. Buổi chiều Mặt Trời ở phía tây nên bóng đổ ngược lại về phía đông.","en":"Never look directly at the Sun, even squinting, to protect your eyes. Afternoon sun is in the west, so shadows point east."}),
        q("s3-ss-clock-tt1", "s3-sun-shadow", 1,
          {"vi":"Hai đồng hồ ghi hai lần bé cùng bố đo bóng cái cọc ngoài sân nắng (giả sử): lần 1 dài 110 cm, lần 2 dài 25 cm. Hai lần đo cách mấy giờ và bóng ngắn đi mấy cm?","en":"Two clocks show two shadow measurements with Dad (sample): first is 110 cm, second is 25 cm. How many hours apart are they, and how many cm shorter did the shadow get?"},
          {"vi":"Cách 4 giờ và bóng ngắn đi 85 cm","en":"4 hours apart and 85 cm shorter"},
          [{"vi":"Cách 4 giờ và bóng ngắn đi 95 cm","en":"4 hours apart and 95 cm shorter","loi":{"vi":"Đúng khoảng thời gian 12 − 8, nhưng 110 − 25 phải mượn 1 chục ở hàng chục nên còn 8 chục; con đặt tính lại nhé.","en":"12 − 8 hours is right, but 110 − 25 needs regrouping from the tens place; recheck the subtraction."}},
            {"vi":"Cách 3 giờ và bóng ngắn đi 85 cm","en":"3 hours apart and 85 cm shorter","loi":{"vi":"Tính đúng độ dài bóng ngắn đi, nhưng đồng hồ chỉ từ 8 giờ sáng đến 12 giờ trưa; con trừ 12 cho 8 nhé.","en":"The shadow change is right, but check the clocks from 8 a.m. to 12 noon using 12 − 8."}},
            {"vi":"Cách 4 giờ và bóng dài thêm 135 cm","en":"4 hours apart and 135 cm longer","loi":{"vi":"Số 110 + 25 đã cộng thay vì trừ; gần giữa trưa Mặt Trời lên cao nên bóng ngắn dần đi.","en":"110 + 25 adds instead of subtracting; shadows grow shorter toward noon as the Sun rises higher."}}],
          {"vi":"Từ 8 giờ sáng đến 12 giờ trưa cách nhau 12 − 8 = 4 giờ. Từ sáng đến trưa bóng ngắn dần từ 110 cm xuống 25 cm, ngắn đi 110 − 25 = 85 cm.","en":"From 8 a.m. to 12 noon is 12 − 8 = 4 hours. Toward noon the shadow shrinks by 110 − 25 = 85 cm."},
          {"loai":"dong-ho","mat":[{"gio":8,"phut":0,"nhan":{"vi":"Lần 1 (sáng)","en":"1st (a.m.)"}},{"gio":12,"phut":0,"nhan":{"vi":"Lần 2 (trưa)","en":"2nd (noon)"}}],"alt":{"vi":"Hai đồng hồ kim: lần 1 chỉ 8 giờ sáng, lần 2 chỉ 12 giờ trưa","en":"Two analogue clocks: 1st shows 8:00 a.m., 2nd shows 12:00 noon"}}),
        q("s3-ss-clock-tt2", "s3-sun-shadow", 3,
          {"vi":"Bé xem một bức ảnh chụp cái cọc ngoài sân có bóng dài 95 cm (giả sử) nhưng trên ảnh không ghi giờ và không đánh dấu đông tây. Còn thiếu điều gì mới biết được ảnh chụp buổi sáng hay buổi chiều?","en":"A photo shows a stake's shadow measuring 95 cm (sample) with no time or east-west labels. What is missing to tell if it was morning or afternoon?"},
          {"vi":"Hướng bóng đổ về tây hay đông, hoặc giờ trên đồng hồ","en":"Whether the shadow points west or east, or the clock time"},
          [{"vi":"Màu sơn của cái cọc và chiều cao của hàng rào quanh sân","en":"The stake's paint colour and the height of the yard fence","loi":{"vi":"Màu cọc hay hàng rào không cho biết buổi nào; buổi sáng bóng về tây, buổi chiều bóng về đông.","en":"Colour and fence height cannot tell the time of day; morning shadows point west and afternoon shadows east."}},
            {"vi":"Không thiếu gì vì cứ bóng dài 95 cm là chắc chắn buổi sáng","en":"Nothing is missing since a 95 cm shadow is always morning","loi":{"vi":"Cả buổi sáng lẫn buổi chiều bóng đều có lúc dài 95 cm nên chưa đoán được buổi nào. Con nghĩ xem cần thêm thông tin gì.","en":"Shadows can be 95 cm long in both morning and afternoon, so length alone is not enough. Think what extra clue is needed."}},
            {"vi":"Chỉ cần biết nhiệt độ không khí lúc đó là biết ngay buổi nào","en":"Knowing the air temperature alone tells you morning or afternoon","loi":{"vi":"Nhiệt độ thay đổi theo thời tiết từng ngày nên không giúp phân biệt chắc chắn sáng hay chiều. Xem lại dấu hiệu khác nhé.","en":"Temperature changes with daily weather, so it cannot reliably tell morning from afternoon. Check another clue."}}],
          {"vi":"Cả sáng và chiều bóng đều có thể dài 95 cm. Muốn biết buổi nào còn thiếu hướng bóng đổ (sáng về tây, chiều về đông) hoặc giờ đo trên đồng hồ.","en":"A shadow can be 95 cm in either morning or afternoon. You need its direction (west for morning, east for afternoon) or the clock time."}),
        q("s3-ct-read-tt1", "s3-climate-temps", 0,
          {"vi":"Hai nhiệt kế ghi nhiệt độ dự báo khi gia đình bay từ Đà Lạt sang thành phố biển, trong va-li có 2 chiếc mũ (giả sử). Thành phố biển nóng hơn Đà Lạt bao nhiêu °C?","en":"Two thermometers show forecast temperatures for a family trip from Da Lat to a coastal city, with 2 hats packed (sample). How many °C warmer is the coastal city?"},
          {"vi":"Nóng hơn 20 °C","en":"20 °C warmer"},
          [{"vi":"Nóng hơn 10 °C","en":"10 °C warmer","loi":{"vi":"Mỗi vạch nhỏ trên nhiệt kế ứng với 2 °C nên 10 vạch chênh nhau gấp đôi 10 °C; con đọc lại hai số độ nhé.","en":"Each small mark equals 2 °C, so 10 marks equal twice 10 °C; re-read both temperatures."}},
            {"vi":"Nóng hơn 52 °C","en":"52 °C warmer","loi":{"vi":"Số 36 + 16 là phép cộng; muốn biết nơi nóng hơn cao hơn bao nhiêu °C phải lấy số lớn trừ số bé.","en":"36 + 16 adds them; to find how much warmer one place is, subtract the lower reading from the higher."}},
            {"vi":"Nóng hơn 22 °C","en":"22 °C warmer","loi":{"vi":"Số 2 chiếc mũ là dữ kiện thừa không phải độ C; con chỉ lấy nhiệt độ thành phố biển trừ Đà Lạt thôi.","en":"The 2 hats are extra data, not degrees; subtract Da Lat's temperature from the coastal city's."}}],
          {"vi":"Thành phố biển 36 °C, Đà Lạt 16 °C (2 chiếc mũ là dữ kiện thừa). Chênh lệch nhiệt độ là 36 − 16 = 20 °C.","en":"The coastal city is 36 °C and Da Lat is 16 °C (2 hats are extra). The difference is 36 − 16 = 20 °C."},
          {"loai":"nhiet-ke","cot":[{"do":16,"nhan":{"vi":"Đà Lạt","en":"Da Lat"}},{"do":36,"nhan":{"vi":"Thành phố biển","en":"Coastal city"}}],"alt":{"vi":"Hai nhiệt kế: Đà Lạt 16 độ C, Thành phố biển 36 độ C","en":"Two thermometers: Da Lat 16 degrees C, Coastal city 36 degrees C"}}),
        q("s3-ct-read-tt2", "s3-climate-temps", 2,
          {"vi":"Nhìn một nhiệt kế treo ngoài hành lang thấy cột đỏ cao hơn vạch 10 °C đúng 3 vạch nhỏ, nhưng chưa thấy số chia ở giữa. Còn thiếu điều gì mới đọc đúng nhiệt độ?","en":"A hallway thermometer's red bar sits 3 small marks above 10 °C, with no scale numbers shown between tens. What is missing to read the exact temperature?"},
          {"vi":"Biết mỗi vạch nhỏ trên nhiệt kế ứng với 1 °C hay 2 °C","en":"Knowing whether each small mark stands for 1 °C or 2 °C"},
          [{"vi":"Biết màu vỏ nhựa bên ngoài của chiếc nhiệt kế đó","en":"Knowing the plastic colour of the thermometer frame","loi":{"vi":"Màu vỏ không làm đổi số đo; trước khi đọc nhiệt kế cần kiểm tra xem mỗi vạch nhỏ ứng với mấy °C.","en":"Frame colour does not change the reading; always check how many °C each small mark represents."}},
            {"vi":"Không thiếu gì vì nhiệt kế nào cũng chia đúng 1 °C một vạch","en":"Nothing is missing since every thermometer uses 1 °C per mark","loi":{"vi":"Nhiều nhiệt kế chia 2 °C mỗi vạch nhỏ nên 3 vạch là 6 °C, còn chia 1 °C thì 3 vạch là 3 °C.","en":"Many thermometers use 2 °C per mark (making 3 marks equal 6 °C), while others use 1 °C per mark."}},
            {"vi":"Biết chiều dài cả chiếc nhiệt kế đo bằng thước cm","en":"Knowing the thermometer's total length measured in cm","loi":{"vi":"Chiều dài cm không cho biết số độ C; con cần biết quy ước giá trị của từng vạch chia trên nhiệt kế.","en":"Length in cm does not show degrees; you need to know what value each small scale mark stands for."}}],
          {"vi":"Trước khi đọc nhiệt kế phải kiểm tra mỗi vạch nhỏ ứng với 1 °C hay 2 °C: nếu 1 °C thì là 13 °C, còn nếu 2 °C thì là 16 °C.","en":"Always check the scale per mark first: 3 marks above 10 °C mean 13 °C if 1 °C/mark, or 16 °C if 2 °C/mark."}),
        q("s3-ct-zones-tt1", "s3-climate-temps", 2,
          {"vi":"Ba nhiệt kế đo cùng một ngày mùa hè ở ba vùng thuộc ba đới khí hậu khác nhau (giả sử). Thứ tự ba vùng từ đới nóng → đới ôn hoà → đới lạnh là nào?","en":"Three thermometers measure three different climate zones on the same summer day (sample). What is the order from tropical to temperate to polar zone?"},
          {"vi":"Vùng B (nóng) → Vùng C (ôn hoà) → Vùng A (lạnh)","en":"Zone B (hot) → Zone C (temperate) → Zone A (cold)"},
          [{"vi":"Vùng A (nóng) → Vùng C (ôn hoà) → Vùng B (lạnh)","en":"Zone A (hot) → Zone C (temperate) → Zone B (cold)","loi":{"vi":"Cách xếp này bị ngược từ lạnh đến nóng rồi; con hãy xếp ba cột nhiệt kế từ cao nhất xuống thấp nhất nhé.","en":"This order goes from coldest to hottest; try ordering the three thermometers from highest to lowest."}},
            {"vi":"Vùng B (nóng) → Vùng A (ôn hoà) → Vùng C (lạnh)","en":"Zone B (hot) → Zone A (temperate) → Zone C (cold)","loi":{"vi":"Đới ôn hoà có nhiệt độ nằm ở khoảng giữa, còn đới lạnh thấp nhất; con đổi lại vị trí hai vùng cuối nhé.","en":"The temperate zone is in the middle and the cold zone is lowest; swap the last two regions."}},
            {"vi":"Vùng C (nóng) → Vùng B (ôn hoà) → Vùng A (lạnh)","en":"Zone C (hot) → Zone B (temperate) → Zone A (cold)","loi":{"vi":"Vùng B đạt 38 °C cao hơn hẳn Vùng C (16 °C); đới nóng luôn có nhiệt độ cao nhất trong ba đới.","en":"Zone B at 38 °C is much hotter than Zone C (16 °C); the hot zone has the highest temperature."}}],
          {"vi":"Đới nóng nhiệt độ cao nhất (Vùng B: 38 °C), đới ôn hoà ở giữa (Vùng C: 16 °C) và đới lạnh gần cực thấp nhất (Vùng A: 4 °C).","en":"The hot zone is warmest (Zone B: 38 °C), temperate is in the middle (Zone C: 16 °C), and polar is coldest (Zone A: 4 °C)."},
          {"loai":"nhiet-ke","cot":[{"do":4,"nhan":{"vi":"Vùng A","en":"Zone A"}},{"do":38,"nhan":{"vi":"Vùng B","en":"Zone B"}},{"do":16,"nhan":{"vi":"Vùng C","en":"Zone C"}}],"alt":{"vi":"Ba nhiệt kế ngày mùa hè: Vùng A 4 độ C, Vùng B 38 độ C, Vùng C 16 độ C","en":"Three summer thermometers: Zone A 4 °C, Zone B 38 °C, Zone C 16 °C"}}),
        q("s3-ct-zones-tt2", "s3-climate-temps", 0,
          {"vi":"Bảng ghi đặc điểm 3 điểm đến cho chuyến du lịch mùa đông. Nếu cả nhà chọn Nơi 3, vùng đó thuộc đới khí hậu nào và nên chuẩn bị quần áo thế nào?","en":"The table lists 3 winter travel spots. If the family visits Spot 3, which climate zone is it in and what clothes should they pack?"},
          {"vi":"Đới lạnh rất rét; mang áo khoác dày, mũ len, găng tay","en":"Cold polar zone; pack thick coats, wool hats, and gloves"},
          [{"vi":"Đới nóng quanh năm; chỉ cần áo phông mỏng và quần cộc","en":"Hot tropical zone; pack only thin shirts and shorts","loi":{"vi":"Gần xích đạo (Nơi 1) mới thuộc đới nóng; càng đi gần hai cực (Nơi 3) thì trời càng lạnh, mùa đông dưới 0 °C.","en":"Near the equator (Spot 1) is the hot zone; closer to the poles (Spot 3) is freezing in winter."}},
            {"vi":"Đới ôn hoà mát mẻ; chỉ cần mang thêm một chiếc mũ che nắng","en":"Mild temperate zone; only bring a sun hat for daytime","loi":{"vi":"Nơi 2 có bốn mùa rõ rệt mới là đới ôn hoà; Nơi 3 gần cực có tuyết là đới lạnh rất rét vào mùa đông.","en":"Spot 2 with four seasons is temperate; Spot 3 near the pole is the polar zone and needs warm gear."}},
            {"vi":"Đới lạnh nhưng mùa đông vẫn ấm như mùa hè nên mặc áo mỏng","en":"Polar zone yet winter stays warm, so thin clothes work","loi":{"vi":"Mùa đông ở đới lạnh rất rét, nhiệt độ dưới 0 °C và có băng tuyết; mặc áo mỏng sẽ bị lạnh cóng.","en":"Polar winters drop below 0 °C with snow and ice; thin clothes will not keep you warm."}}],
          {"vi":"Càng gần hai cực trời càng lạnh nên Nơi 3 thuộc đới lạnh. Mùa đông đới lạnh dưới 0 °C, nhiều băng tuyết nên cần áo khoác dày, mũ len, khăn và găng tay.","en":"Closer to the poles is colder, so Spot 3 is in the polar zone. Below-0 °C winters require thick coats, wool hats, and gloves."},
          {"loai":"bang","cot":[{"vi":"Điểm đến","en":"Spot"},{"vi":"Đặc điểm","en":"Climate"}],"hang":[[{"vi":"Nơi 1","en":"Spot 1"},{"vi":"Gần xích đạo","en":"Near equator"}],[{"vi":"Nơi 2","en":"Spot 2"},{"vi":"Bốn mùa rõ rệt","en":"Four seasons"}],[{"vi":"Nơi 3","en":"Spot 3"},{"vi":"Gần cực, tuyết","en":"Near pole"}]],"alt":{"vi":"Bảng 3 nơi: Nơi 1 gần xích đạo, Nơi 2 bốn mùa rõ rệt, Nơi 3 gần cực có tuyết","en":"Table of 3 spots: Spot 1 near equator, Spot 2 four seasons, Spot 3 near pole with snow"}}),
        q("s3-dl-time-tt1", "s3-day-length", 3,
          {"vi":"Hai đồng hồ ghi giờ Mặt Trời mọc buổi sáng và lặn buổi chiều một ngày nắng 29 °C (giả sử). Ban ngày hôm đó dài bao nhiêu?","en":"Two clocks show morning sunrise and evening sunset on a 29 °C sunny day (sample). How long is daytime that day?"},
          {"vi":"12 giờ 45 phút","en":"12 hours 45 minutes"},
          [{"vi":"13 giờ 15 phút","en":"13 hours 15 minutes","loi":{"vi":"Vì 15 phút nhỏ hơn 30 phút nên không trừ ngược 30 − 15; hãy mượn 1 giờ = 60 phút để tính 17:75 − 5:30.","en":"Since 15 is less than 30, do not subtract 30 − 15; borrow 1 hour = 60 minutes to compute 17:75 − 5:30."}},
            {"vi":"13 giờ 45 phút","en":"13 hours 45 minutes","loi":{"vi":"Khi mượn 1 giờ từ 18 giờ để đổi ra 60 phút thì 18 giờ chỉ còn 17 giờ; con lấy 17 − 5 lại nhé.","en":"Borrowing 1 hour from 18:00 leaves 17 hours, not 18; recompute 17 − 5 hours."}},
            {"vi":"12 giờ 15 phút","en":"12 hours 15 minutes","loi":{"vi":"Từ 17 giờ 30 phút đến 18 giờ đã là 30 phút, cộng thêm 15 phút tới 18 giờ 15 phút nữa nhé.","en":"From 17:30 to 18:00 is already 30 minutes, plus 15 more minutes to reach 18:15."}}],
          {"vi":"Nhảy giờ tròn từ 5:30 đến 17:30 là 12 giờ, cộng thêm 45 phút tới 18:15 thành 12 giờ 45 phút (29 °C là dữ kiện thừa).","en":"Jumping from 5:30 to 17:30 is 12 hours, plus 45 minutes to 18:15 equals 12 hours 45 minutes (29 °C is extra)."},
          {"loai":"dong-ho","mat":[{"gio":5,"phut":30,"nhan":{"vi":"Mọc (5:30 sáng)","en":"Sunrise (5:30 a.m.)"}},{"gio":6,"phut":15,"nhan":{"vi":"Lặn (18:15 chiều)","en":"Sunset (6:15 p.m.)"}}],"alt":{"vi":"Hai đồng hồ kim: đồng hồ trái chỉ 5 giờ 30 sáng, đồng hồ phải chỉ 6 giờ 15 chiều (18 giờ 15)","en":"Two analogue clocks: left shows 5:30 a.m. sunrise, right shows 6:15 p.m. (18:15) sunset"}}),
        q("s3-dl-time-tt2", "s3-day-length", 1,
          {"vi":"Về quê miền Bắc một ngày mùa đông, Mặt Trời mọc lúc 6 giờ 50 phút và lặn lúc 17 giờ 20 phút (giả sử). Ban ngày dài bao nhiêu và so với ban đêm thì thế nào?","en":"On a northern winter day, the Sun rises at 6:50 a.m. and sets at 5:20 p.m. (sample). How long is daytime, and how does it compare with nighttime?"},
          {"vi":"10 giờ 30 phút, ngắn hơn ban đêm trong ngày 24 giờ","en":"10 hours 30 minutes, shorter than nighttime in a 24-hour day"},
          [{"vi":"11 giờ 30 phút, ngắn hơn ban đêm trong ngày 24 giờ","en":"11 hours 30 minutes, shorter than nighttime in a 24-hour day","loi":{"vi":"Phép trừ ngược 50 − 20 đã quên mượn 1 giờ từ 17 giờ; đổi 17:20 thành 16 giờ 80 phút rồi trừ 6 giờ 50 phút nhé.","en":"Subtracting 50 − 20 forgets to borrow 1 hour from 17:00; rewrite 17:20 as 16:80 before subtracting 6:50."}},
            {"vi":"10 giờ 30 phút, dài hơn ban đêm trong ngày 24 giờ","en":"10 hours 30 minutes, longer than nighttime in a 24-hour day","loi":{"vi":"Tính đúng độ dài ban ngày, nhưng một ngày đêm có 24 giờ nên ban đêm dài tới 13 giờ 30 phút, dài hơn ban ngày.","en":"Daytime length is right, yet in a 24-hour day nighttime lasts 13 hours 30 minutes, longer than daytime."}},
            {"vi":"10 giờ 70 phút, ngắn hơn ban đêm trong ngày 24 giờ","en":"10 hours 70 minutes, shorter than nighttime in a 24-hour day","loi":{"vi":"Cách tính này đã đổi nhầm 1 giờ thành 100 phút; 1 giờ chỉ bằng 60 phút, con tính lại 16:80 − 6:50 nhé.","en":"This wrongly changed 1 hour into 100 minutes; 1 hour is 60 minutes, so recalculate 16:80 minus 6:50."}}],
          {"vi":"Đổi 17 giờ 20 phút thành 16 giờ 80 phút rồi trừ 6 giờ 50 phút được 10 giờ 30 phút. Trong ngày 24 giờ, ban đêm dài 13 giờ 30 phút nên ban ngày ngắn hơn.","en":"Rewrite 17:20 as 16:80 and subtract 6:50 to get 10 hours 30 minutes. In a 24-hour day, nighttime is 13 hours 30 minutes, so daytime is shorter."}),
        q("s3-dl-season-tt1", "s3-day-length", 1,
          {"vi":"Bảng ghi giờ Mặt Trời mọc và lặn giả sử của hai ngày ở Hà Nội. Ngày nào thuộc mùa đông, và lúc tan học 17 giờ 20 phút ngày đó bé cần làm gì cho an toàn?","en":"The table lists sample sunrise and sunset times for two Hanoi days. Which day is winter, and what keeps a child safe heading home at 5:20 p.m.?"},
          {"vi":"Ngày Y là mùa đông; bật đèn xe, mặc áo sáng màu","en":"Day Y is winter; use bike lights and wear bright clothes"},
          [{"vi":"Ngày X là mùa đông; bật đèn xe, mặc áo sáng màu","en":"Day X is winter; use bike lights and wear bright clothes","loi":{"vi":"Ngày X mọc sớm 5:15 và lặn muộn 18:35 (ngày dài) là mùa hè; ngày mùa đông mọc muộn và lặn sớm hơn.","en":"Day X rises early at 5:15 and sets late at 18:35 (summer); winter rises later and sets earlier."}},
            {"vi":"Ngày Y là mùa đông; tắt đèn vì 17 giờ 20 vẫn ban ngày","en":"Day Y is winter; turn off lights since 5:20 p.m. is daytime","loi":{"vi":"Chọn đúng Ngày Y là mùa đông, nhưng Mặt Trời đã lặn lúc 17:15 nên 17:20 trời tối dần; con chọn cách đi đường an toàn nhé.","en":"Day Y is right for winter, but sunset was at 17:15 so it is getting dark at 17:20; choose the safer travel option."}},
            {"vi":"Cả hai ngày đều mùa đông vì Hà Nội lúc nào cũng lặn sớm","en":"Both days are winter since Hanoi always has early sunsets","loi":{"vi":"Giờ mọc và lặn ở Hà Nội đổi theo mùa: Ngày X lặn tới 18:35 là mùa hè, còn Ngày Y lặn 17:15 là mùa đông.","en":"Sunrise and sunset shift by season in Hanoi: 18:35 sunset is summer, while 17:15 sunset is winter."}}],
          {"vi":"Ở Hà Nội, mùa đông Mặt Trời mọc muộn (6:25) và lặn sớm (17:15) ứng với Ngày Y. Lúc 17:20 trời tối dần nên cần bật đèn xe và mặc áo sáng màu khi đi về cùng người lớn.","en":"In Hanoi, winter has late sunrise (6:25) and early sunset (17:15), matching Day Y. At 5:20 p.m. it is already dark, so use lights and wear bright colours."},
          {"loai":"bang","cot":[{"vi":"Ngày","en":"Day"},{"vi":"Mọc","en":"Rise"},{"vi":"Lặn","en":"Set"}],"hang":[[{"vi":"Ngày X","en":"Day X"},"5:15","18:35"],[{"vi":"Ngày Y","en":"Day Y"},"6:25","17:15"]],"alt":{"vi":"Bảng giờ mọc lặn ở Hà Nội: Ngày X mọc 5:15 lặn 18:35, Ngày Y mọc 6:25 lặn 17:15","en":"Hanoi sunrise-sunset table: Day X rises 5:15 sets 18:35, Day Y rises 6:25 sets 17:15"}}),
        q("s3-dl-season-tt2", "s3-day-length", 3,
          {"vi":"Về thăm ông bà ở miền Bắc dịp tháng 12, bạn Lâm bảo ngày nào trong năm cũng sáng đúng 12 giờ nên 18 giờ chiều đi chơi vẫn sáng rõ như tháng 6. Bạn Lâm hiểu sai ở đâu?","en":"Visiting northern grandparents in December, Lam says every day has exactly 12 hours of light, so 6 p.m. is as bright as in June. Where is Lam wrong?"},
          {"vi":"Mùa đông miền Bắc Mặt Trời lặn sớm, ngày ngắn hơn 12 giờ","en":"Winter sunsets come early, so days stay under 12 hours"},
          [{"vi":"Lâm nói đúng vì Trái Đất quay 24 giờ nên ngày luôn 12 giờ","en":"Lam is right since a 24-hour spin always gives 12 hours of light","loi":{"vi":"Ngày đêm cộng lại đúng 24 giờ nhưng độ dài ban ngày đổi theo mùa: mùa hè dài hơn 12 giờ, mùa đông ngắn hơn 12 giờ.","en":"Day and night total 24 hours, yet daytime changes by season: over 12 hours in summer and under 12 in winter."}},
            {"vi":"Mùa đông miền Bắc ngày dài hơn hè nên 18 giờ vẫn sáng","en":"Northern winter days are longer than summer, so 6 p.m. stays bright","loi":{"vi":"Ngược lại nhé: ở miền Bắc, mùa hè Mặt Trời mọc sớm lặn muộn nên ngày dài, còn mùa đông ngày ngắn và tối sớm.","en":"It is the opposite: northern summers have long days, while winter days are shorter and get dark early."}},
            {"vi":"Chỉ ban đêm đổi theo mùa, còn ban ngày luôn cố định","en":"Only nighttime changes by season while daytime stays fixed","loi":{"vi":"Một ngày đêm luôn là 24 giờ nên khi ban đêm dài ra vào mùa đông thì ban ngày phải ngắn lại tương ứng.","en":"Since day plus night always equals 24 hours, longer winter nights mean shorter winter days."}}],
          {"vi":"Ở miền Bắc, giờ Mặt Trời mọc và lặn đổi theo mùa. Tháng 12 (mùa đông) Mặt Trời mọc muộn và lặn sớm nên ban ngày ngắn hơn 12 giờ, đến 18 giờ trời đã tối.","en":"In northern Vietnam, sunrise and sunset shift with seasons. December winter days last under 12 hours with early sunsets, so 6 p.m. is already dark."})
      ]
    },
    {
      id: "tnxh3-ud-song-khoe", title: {"vi":"TNXH 3 · Đi học an toàn, sống khoẻ trong đời thực","en":"Science 3 · Safe routes and healthy habits in real life"}, goal: GOAL,
      levels: [
        lv("s3-sr-length", "Độ dài đường đến trường", "Length of the way to school"),
        lv("s3-sr-safe", "Chọn đường đi an toàn", "Choosing a safe route"),
        lv("s3-hm-know", "Nhận biết chất và hoạt động có hại cho thần kinh", "Recognising things that harm the nervous system"),
        lv("s3-hm-say-no", "Từ chối thuốc lá, rượu bia, chất kích thích và lo sợ kéo dài", "Saying no to smoke, alcohol, stimulants and lasting worry"),
        lv("s3-hm-apply", "Chọn cách sống lành mạnh ở nhà, ở hàng quán", "Choosing healthy habits at home and when eating out"),
        lv("s3-pc-count", "Đếm mạch 15 giây", "Counting a pulse for 15 seconds"),
        lv("s3-pc-table", "Đọc bảng nhịp tim", "Reading a heart rate table"),
        lv("s3-sh-hours", "Tính giờ ngủ qua nửa đêm", "Sleep hours across midnight"),
        lv("s3-sh-enough", "Ngủ đủ giấc", "Getting enough sleep"),
        lv("s3-la-count", "Đếm ô để biết diện tích lá", "Counting squares for leaf area"),
        lv("s3-la-shade", "Lá râm, lá nắng, lá dài", "Shade, sun and long leaves")
      ],
      questions: [
        q("s3-sr-length-tt1", "s3-school-route", 0,
          {"vi":"Sơ đồ vẽ hai lối có vỉa hè đi bộ cùng bố mẹ tới trường; lối Qua vườn hoa có 4 hàng ghế đá (giả sử). Lối Qua vườn hoa dài hơn lối Qua nhà sách mấy mét?","en":"Two pavement routes to school with parents are shown; the Garden route has 4 stone benches (sample). How many metres longer is the Garden route than the Bookstore route?"},
          {"vi":"Dài hơn 50 m","en":"50 m longer"},
          [{"vi":"Dài hơn 150 m","en":"150 m longer","loi":{"vi":"Số này ra 700 m cho lối Qua nhà sách vì quên nhớ 1 trăm khi cộng 490 + 310; con cộng lại cả hai lối nhé.","en":"This gets 700 m for Bookstore by forgetting to carry 100 in 490 + 310; re-add both routes."}},
            {"vi":"Ngắn hơn 160 m","en":"160 m shorter","loi":{"vi":"Số 280 + 360 = 640 m đã bỏ quên chặng cuối 210 m của lối Qua vườn hoa; con cộng đủ cả ba chặng nhé.","en":"280 + 360 = 640 m skips the last 210 m segment of the Garden route; add all three segments."}},
            {"vi":"Dài hơn 54 m","en":"54 m longer","loi":{"vi":"Số 4 hàng ghế đá là dữ kiện thừa không phải độ dài mét; chỉ cộng các chặng mét rồi lấy tuyến dài trừ tuyến ngắn.","en":"The 4 stone benches are extra data, not metres; add only the metre segments and subtract."}}],
          {"vi":"Qua vườn hoa dài 280 + 360 + 210 = 850 m; Qua nhà sách dài 490 + 310 = 800 m (4 hàng ghế đá là dữ kiện thừa). Hơn nhau 850 − 800 = 50 m.","en":"Garden is 280 + 360 + 210 = 850 m; Bookstore is 490 + 310 = 800 m (4 benches are extra). The difference is 850 − 800 = 50 m."},
          {"loai":"duong","duong":[{"ten":{"vi":"Qua vườn hoa","en":"Via Garden"},"chang":[{"vi":"280 m","en":"280 m"},{"vi":"360 m","en":"360 m"},{"vi":"210 m","en":"210 m"}]},{"ten":{"vi":"Qua nhà sách","en":"Via Bookstore"},"chang":[{"vi":"490 m","en":"490 m"},{"vi":"310 m","en":"310 m"}]}],"alt":{"vi":"Hai lối đi: Qua vườn hoa gồm 280 m, 360 m, 210 m; Qua nhà sách gồm 490 m và 310 m","en":"Two routes: Via Garden has 280 m, 360 m, 210 m; Via Bookstore has 490 m and 310 m"}}),
        q("s3-sr-length-tt2", "s3-school-route", 2,
          {"vi":"Lối cũ có vỉa hè đi bộ tới trường dài 870 m đang sửa ống nước, nên bố dẫn bé đi lối vòng an toàn dài 1 km 120 m (giả sử). Hôm nay hai bố con đi xa hơn bao nhiêu mét?","en":"The usual 870 m pavement route is under repair, so Dad takes a safe 1 km 120 m detour (sample). How many metres farther do they walk today?"},
          {"vi":"250 m","en":"250 m"},
          [{"vi":"350 m","en":"350 m","loi":{"vi":"Khi trừ 1 120 − 870, hàng chục phải mượn 1 trăm nên 10 trăm trừ 8 trăm còn 2 trăm; con đặt tính lại nhé.","en":"In 1120 − 870, borrowing 1 hundred leaves 10 − 8 = 2 hundreds; check your subtraction again."}},
            {"vi":"750 m","en":"750 m","loi":{"vi":"Số 870 − 120 đã bỏ mất 1 km; muốn so hai tuyến đường phải đổi cùng đơn vị mét (1 km = 1 000 m) trước.","en":"870 − 120 drops the 1 km; convert 1 km = 1000 m first so both routes share metres."}},
            {"vi":"1 990 m","en":"1990 m","loi":{"vi":"Số 1 120 + 870 là tổng hai lối; muốn biết lối vòng xa hơn bao nhiêu mét thì lấy tuyến dài trừ tuyến ngắn.","en":"1120 + 870 adds both routes; to find how much farther, subtract the shorter from the longer."}}],
          {"vi":"Đổi cùng đơn vị mét trước khi so: 1 km 120 m = 1 120 m. Lối vòng xa hơn lối cũ là 1 120 − 870 = 250 m.","en":"Convert to metres first: 1 km 120 m = 1120 m. The detour is 1120 − 870 = 250 m farther."}),
        q("s3-sr-safe-tt1", "s3-school-route", 2,
          {"vi":"Sơ đồ hai lối đi bộ cùng mẹ tới trường (giả sử). Lối Chợ sáng đông xe chở hàng, không vỉa hè; Lối Công viên có vỉa hè rộng và đèn tín hiệu. Nên chọn lối nào và vì sao?","en":"Two walking routes to school with Mum (sample): Morning Market is busy with no pavement; Park has wide pavements and traffic lights. Which route is best and why?"},
          {"vi":"Lối Công viên dài hơn 140 m nhưng có vỉa hè an toàn","en":"Park route is 140 m longer yet has safe pavements"},
          [{"vi":"Lối Chợ sáng vì ngắn hơn 140 m giúp đến trường nhanh nhất","en":"Market route because 140 m shorter gets to school fastest","loi":{"vi":"Đường ngắn nhất không phải lúc nào cũng tốt nhất; đi lối không có vỉa hè giữa xe chở hàng rất nguy hiểm.","en":"The shortest route is not always best; walking without pavements near delivery trucks is unsafe."}},
            {"vi":"Lối Công viên vì thực ra nó ngắn hơn Lối Chợ sáng 140 m","en":"Park route because it is actually 140 m shorter","loi":{"vi":"Chọn Lối Công viên là đúng, nhưng con tính lại tổng từng lối xem lối nào dài hơn nhé.","en":"Choosing Park Route is right, but recalculate the total of each route to see which one is longer."}},
            {"vi":"Hai lối như nhau vì đi cùng mẹ thì không cần vỉa hè","en":"Both are equal since walking with Mum needs no pavement","loi":{"vi":"Dù đi cùng người lớn, chọn đường có vỉa hè và đèn tín hiệu vẫn an toàn hơn hẳn đường đông xe không vỉa hè.","en":"Even with an adult, routes with pavements and traffic lights are far safer than busy roads."}}],
          {"vi":"Lối Chợ sáng dài 330 + 290 = 620 m, Lối Công viên dài 410 + 350 = 760 m (dài hơn 140 m). Chọn Lối Công viên vì an toàn quan trọng hơn vài phút đi bộ.","en":"Market is 620 m and Park is 760 m (140 m longer). Choose Park because pavements and signals matter more than a shorter walk."},
          {"loai":"duong","duong":[{"ten":{"vi":"Lối Chợ sáng","en":"Market route"},"chang":[{"vi":"330 m","en":"330 m"},{"vi":"290 m","en":"290 m"}]},{"ten":{"vi":"Lối Công viên","en":"Park route"},"chang":[{"vi":"410 m","en":"410 m"},{"vi":"350 m","en":"350 m"}]}],"alt":{"vi":"Hai lối đi: Lối Chợ sáng gồm 330 m và 290 m; Lối Công viên gồm 410 m và 350 m","en":"Two routes: Market route has 330 m and 290 m; Park route has 410 m and 350 m"}}),
        q("s3-sr-safe-tt2", "s3-school-route", 0,
          {"vi":"Đi bộ cùng bố gần tới cổng trường, thấy vạch qua đường cách phía trước 15 m, bạn Đạt định kéo bố chạy băng ngang ngay giữa đường cho ngắn bớt 15 m. Bạn Đạt làm sai ở đâu?","en":"Walking with Dad near school, seeing a crosswalk 15 m ahead, Dat tries to dash straight across mid-road to save 15 m. Where is Dat wrong?"},
          {"vi":"Phải đi tới vạch qua đường, chờ đèn xanh và đợi xe dừng","en":"Walk to the crosswalk, wait for green, and let vehicles stop"},
          [{"vi":"Đạt làm đúng vì đi tắt 15 m giúp tiết kiệm thời gian","en":"Dat is right because cutting 15 m saves walking time","loi":{"vi":"Chạy băng ngang giữa đường ngoài vạch rất nguy hiểm vì xe không kịp dừng; phải đi thêm 15 m tới vạch qua đường.","en":"Crossing mid-road outside a crosswalk is dangerous because drivers may not stop in time."}},
            {"vi":"Chỉ cần giơ tay vẫy xin đường là sang ngay giữa đường được","en":"Just wave a hand to cross safely in the middle of the road","loi":{"vi":"Giơ tay giữa đường không bảo đảm xe dừng lại; luôn sang ở vạch qua đường cùng người lớn và đợi xe dừng hẳn.","en":"Waving mid-road does not make cars stop; always use the crosswalk with an adult until vehicles stop."}},
            {"vi":"Bé nên chạy nhanh sang trước bố một mình để kiểm tra xe","en":"The child should run ahead alone first to check for cars","loi":{"vi":"Tuyệt đối không tự chạy qua đường lớn một mình; luôn nắm tay người lớn, sang tại vạch và quan sát hai bên.","en":"Never run across a road alone; stay holding an adult's hand at the crosswalk and look both ways."}}],
          {"vi":"Khi sang đường phải đi cùng người lớn tới đúng vạch qua đường, chờ đèn cho người đi bộ, nhìn hai bên và đợi xe dừng hẳn mới bước sang.","en":"Always walk with an adult to the crosswalk, wait for the pedestrian signal, look both ways, and cross only after vehicles stop."}),
        q("s3-hm-know-tt1", "s3-harmful", 3,
          {"vi":"Bảng ghi 4 đồ uống bày trên bàn tiệc gia đình. Hai đồ uống nào có hại hoặc không hợp với thần kinh của trẻ em?","en":"The table lists 4 drinks at a family party. Which two are harmful or unsuitable for a child's nervous system?"},
          {"vi":"Rượu trái cây và nước tăng lực vì đều gây hại thần kinh","en":"Fruit wine and energy drink because both harm nerves"},
          [{"vi":"Nước dừa tươi và nước tăng lực vì đều có vị ngọt","en":"Coconut water and energy drink since both taste sweet","loi":{"vi":"Nước dừa tươi lành mạnh với trẻ em; con xem lại bảng xem đồ uống có vị ngọt nào khác chứa chất hại thần kinh.","en":"Fresh coconut water is healthy for children; check which other sweet drink harms the nervous system."}},
            {"vi":"Rượu trái cây và sữa tươi ấm vì uống tối dễ mệt","en":"Fruit wine and warm milk since drinking at night tires you","loi":{"vi":"Sữa tươi ấm rất tốt cho trẻ em; con xem lại trong bảng còn đồ uống nào chứa chất kích thích không.","en":"Warm milk is great for children; check which other drink in the table contains stimulants."}},
            {"vi":"Chỉ nước tăng lực vì rượu trái cây ngọt không có hại","en":"Only energy drink because sweet fruit wine is completely safe","loi":{"vi":"Rượu có vị trái cây ngọt vẫn là rượu gây hại cơ quan thần kinh của trẻ em; cần tránh cả hai món.","en":"Sweet fruit wine still contains alcohol that harms a growing brain; avoid both drinks."}}],
          {"vi":"Rượu (dù là rượu trái cây ngọt) có hại cho thần kinh, còn nước tăng lực chứa chất kích thích gây khó ngủ, không hợp với trẻ em.","en":"Alcohol (even sweet fruit wine) harms the nervous system, and energy drinks contain stimulants unsuitable for children."},
          {"loai":"bang","cot":[{"vi":"Số","en":"No."},{"vi":"Đồ uống","en":"Drink"}],"hang":[["1",{"vi":"Nước dừa tươi","en":"Coconut water"}],["2",{"vi":"Rượu trái cây","en":"Fruit wine"}],["3",{"vi":"Nước tăng lực","en":"Energy drink"}],["4",{"vi":"Sữa tươi ấm","en":"Warm milk"}]],"alt":{"vi":"Bảng 4 đồ uống: 1 nước dừa tươi, 2 rượu trái cây, 3 nước tăng lực, 4 sữa tươi ấm","en":"Table of 4 drinks: 1 coconut water, 2 fruit wine, 3 energy drink, 4 warm milk"}}),
        q("s3-hm-know-tt2", "s3-harmful", 1,
          {"vi":"Đi đám cưới ngồi gần bàn có người hút thuốc, bạn Kiên bảo chỉ cần nín thở vài giây rồi ngồi lại đó là không hại não. Bạn Kiên hiểu sai ở đâu?","en":"At a wedding near someone smoking, Kien says holding his breath for a few seconds keeps his brain safe there. Where is Kien wrong?"},
          {"vi":"Khói thuốc vẫn còn quanh đó và theo máu hại cả phổi lẫn não","en":"Smoke lingers nearby and enters blood harming lungs and brain"},
          [{"vi":"Kiên nói đúng vì chỉ người cầm điếu thuốc mới bị hại","en":"Kien is right because only the smoker gets harmed by it","loi":{"vi":"Hít phải khói thuốc của người khác vẫn đưa chất độc vào cơ thể; cần cùng người lớn chuyển sang chỗ thoáng khí.","en":"Breathing others' tobacco smoke still harms your body; move with an adult to a smoke-free spot."}},
            {"vi":"Khói thuốc chỉ hại phổi chứ hộp sọ che kín cho não rồi","en":"Smoke harms only lungs since the skull shields the brain","loi":{"vi":"Chất độc trong khói thuốc đi theo dòng máu lên tới não nên hại cả phổi lẫn cơ quan thần kinh.","en":"Toxins from smoke travel through blood to the brain, harming both lungs and the nervous system."}},
            {"vi":"Chỉ cần quay lưng lại là khói thuốc tự tan hết ngay lập tức","en":"Turning your back makes tobacco smoke vanish right away","loi":{"vi":"Quay lưng không chặn được khói bay trong không khí; cách an toàn là đi ra xa sang khu vực không khói thuốc.","en":"Turning away cannot block smoke in the air; move to a fresh, smoke-free area instead."}}],
          {"vi":"Không thể nín thở mãi khi khói thuốc vẫn lơ lửng quanh đó. Chất độc trong khói thuốc theo máu lên tới não nên cần đi xa sang chỗ thoáng khí.","en":"Holding your breath does not stop lingering smoke. Toxins travel in blood to the brain, so move away to fresh air."}),
        q("s3-hm-say-no-tt1", "s3-harmful", 1,
          {"vi":"Sơ đồ ba bước xử lí khi một người lạ ở lễ hội mời bé lon nước lạ có một bước làm sai. Bước nào sai và cần sửa thế nào?","en":"This three-step plan when a stranger at a festival offers an unknown drink has one wrong step. Which step is wrong and how to fix it?"},
          {"vi":"Ô 2 sai, không nhận đồ mà đi ra xa chỗ đông người","en":"Box 2 is wrong; refuse it and walk to a crowded spot"},
          [{"vi":"Ô 1 sai, nên im lặng gật đầu để đỡ ngại với người mời","en":"Box 1 is wrong; nod quietly to avoid feeling shy","loi":{"vi":"An toàn là quan trọng nhất; cần nói không thật rõ ràng và dứt khoát khi gặp đồ lạ.","en":"Safety comes first; say no clearly and firmly whenever offered unknown items."}},
            {"vi":"Ô 3 sai, tự giữ bí mật không cần kể cho bố mẹ nghe","en":"Box 3 is wrong; keep it secret without telling parents","loi":{"vi":"Báo ngay cho bố mẹ hoặc người lớn tin cậy giúp con được bảo vệ kịp thời; con xem các ô còn lại nhé.","en":"Telling parents or a trusted adult right away keeps you safe; check the other boxes."}},
            {"vi":"Không có ô nào sai vì giấu vào cặp chứ đâu có uống","en":"No box is wrong because hiding it means not drinking it","loi":{"vi":"Không nhận cầm đồ lạ ngay từ đầu để tránh bị ép hay giữ chất có hại; con cần đi ra xa ngay.","en":"Never accept unknown drinks at all; refuse, step away to a safe area, and tell an adult."}}],
          {"vi":"Ba bước an toàn là: nói \"Không\" dứt khoát, đi ra xa tới chỗ đông người và báo ngay người lớn tin cậy. Cần sửa ô 2 thành không nhận đồ và đi ra xa.","en":"The three safe steps are say no firmly, walk away to a crowded area, and tell a trusted adult. Fix box 2 by refusing and stepping away."},
          {"loai":"day","o":[{"vi":"Nói không thật rõ ràng","en":"Say no very clearly"},{"vi":"Nhận cầm rồi giấu vào cặp","en":"Take and hide it in bag"},{"vi":"Báo ngay người lớn tin cậy","en":"Tell a trusted adult fast"}],"alt":{"vi":"Sơ đồ 3 bước: nói không thật rõ ràng, nhận cầm rồi giấu vào cặp, báo ngay người lớn tin cậy","en":"Three-step chain: say no clearly, take and hide it in bag, tell a trusted adult fast"}}),
        q("s3-hm-say-no-tt2", "s3-harmful", 3,
          {"vi":"Mấy tối liền bạn Thảo cứ lo lắng chuyện sắp thi hát ở trường nên trằn trọc không ngủ được. Cách làm nào giúp bảo vệ cơ quan thần kinh của Thảo tốt nhất?","en":"For several nights, Thao worries about a school singing contest and cannot sleep well. What best protects Thao's nervous system?"},
          {"vi":"Kể nỗi lo với bố mẹ hoặc thầy cô để được giúp đỡ","en":"Share her worries with parents or teachers for helpful support"},
          [{"vi":"Giấu kín trong lòng rồi thức khuya tập hát tới 11 giờ đêm","en":"Hide her feelings and practise singing until 11 at night","loi":{"vi":"Lo sợ kéo dài cộng thêm thức khuya càng làm thần kinh mệt mỏi hơn; hãy chia sẻ với người lớn tin cậy.","en":"Ongoing worry plus staying up late tires the brain further; talk to a trusted adult instead."}},
            {"vi":"Xin uống nửa lon nước tăng lực buổi tối để thấy tự tin hơn","en":"Drink half an energy drink at night to feel braver","loi":{"vi":"Nước tăng lực có chất kích thích làm trẻ hồi hộp, khó ngủ thêm; trẻ em cần tránh hẳn đồ uống này.","en":"Energy drinks contain stimulants that worsen restlessness and poor sleep; children should avoid them."}},
            {"vi":"Chơi trò chơi điện tử suốt buổi tối để tạm quên nỗi lo","en":"Play video games all evening to forget about the contest","loi":{"vi":"Chơi điện tử lâu trước giờ ngủ làm não căng thẳng và khó ngủ sâu hơn; chia sẻ với người lớn sẽ nhẹ lòng.","en":"Long gaming before bed strains the brain and worsens sleep; sharing with an adult helps."}}],
          {"vi":"Lo sợ kéo dài làm cơ quan thần kinh mệt và khó ngủ. Kể sớm với bố mẹ, ông bà hoặc thầy cô giúp con bớt lo lắng và ngủ ngon hơn.","en":"Ongoing worry tires the nervous system and disrupts sleep. Sharing early with parents or teachers helps ease worry and restore rest."}),
        q("s3-hm-apply-tt1", "s3-harmful", 0,
          {"vi":"Đi sinh nhật ở nhà hàng, một người quen vui vẻ rót cho bé một chút bia và nói nhấp môi lấy may. Cách ứng xử nào vừa lễ phép vừa bảo vệ sức khoẻ?","en":"At a restaurant birthday party, an acquaintance pours a tiny bit of beer for a child to sip. Which response is both polite and safe?"},
          {"vi":"Lễ phép từ chối, xin uống nước lọc rồi về chỗ bố mẹ","en":"Politely say no, ask for water, and return to parents"},
          [{"vi":"Nhấp một giọt nhỏ cho người lớn vui rồi đặt cốc xuống bàn","en":"Take one tiny sip to please them, then set the cup down","loi":{"vi":"Cơ thể trẻ em đang lớn rất nhạy cảm nên cần tránh hẳn rượu bia, không thử dù chỉ một ngụm nhỏ.","en":"A child's growing body is very sensitive to alcohol; avoid beer completely, even a single sip."}},
            {"vi":"Đổ thêm thật nhiều đá lạnh vào cốc bia cho nhạt đi rồi uống","en":"Add lots of ice to dilute the beer before drinking it","loi":{"vi":"Pha thêm đá không làm mất cồn trong bia; trẻ em tuyệt đối không uống bia mà nên chọn nước lọc hay nước quả.","en":"Ice does not remove alcohol from beer; children should never drink beer and should choose water or juice."}},
            {"vi":"Hét to chê bai người mời ngay giữa bữa tiệc cho mọi người nghe","en":"Shout loudly and scold the person in front of everyone","loi":{"vi":"Con chỉ cần nói không thật rõ ràng, lễ phép rồi đi ra chỗ bố mẹ; không cần quát mắng hay chê bai ai.","en":"Simply refuse politely and clearly, then return to your parents without shouting or blaming anyone."}}],
          {"vi":"Trẻ em không uống rượu bia dù chỉ nhấp môi. Con lễ phép nói lời từ chối, chọn nước lọc hoặc nước trái cây và ra chỗ bố mẹ nếu vẫn bị mời.","en":"Children must avoid alcohol completely, even a sip. Politely say no, choose water or fruit juice, and go to your parents."}),
        q("s3-hm-apply-tt2", "s3-harmful", 2,
          {"vi":"Tối thứ Sáu làm xong bài sớm, bé muốn thư giãn một lúc trước khi đi ngủ. Lựa chọn nào giúp cơ quan thần kinh khoẻ mạnh nhất?","en":"Finishing homework early on Friday evening, a child wants to relax before bedtime. Which choice keeps the nervous system healthiest?"},
          {"vi":"Đọc truyện tranh mười lăm phút, uống nước lọc rồi ngủ đúng giờ","en":"Read a comic for fifteen minutes, drink water, and sleep on time"},
          [{"vi":"Uống một cốc trà đặc cho tỉnh rồi xem phim tới tận nửa đêm","en":"Drink strong tea to stay awake and watch movies till midnight","loi":{"vi":"Trà đặc và thức khuya đều gây khó ngủ, làm cơ quan thần kinh mệt mỏi vào sáng hôm sau.","en":"Strong tea and staying up late disrupt sleep and leave the nervous system tired next morning."}},
            {"vi":"Tắt hết đèn tối om rồi trùm chăn chơi điện tử hai tiếng liền","en":"Turn off lights and play games under blankets for two hours","loi":{"vi":"Chơi điện tử lâu trong phòng tối vừa hại mắt vừa làm não căng thẳng, rất khó đi vào giấc ngủ.","en":"Long gaming in the dark strains eyes and overstimulates the brain, making sleep much harder."}},
            {"vi":"Ngồi học thêm bài mới tới khuya không nghỉ để mai rảnh chơi","en":"Keep studying new lessons late at night without taking a break","loi":{"vi":"Ngay cả việc tốt như học bài cũng cần dừng đúng giờ để bộ não được nghỉ ngơi đủ giấc.","en":"Even good activities like studying must stop on time so the brain gets proper rest."}}],
          {"vi":"Đọc truyện ngắn, uống nước lọc và đi ngủ đúng giờ giúp não thư giãn nhẹ nhàng, tránh được chất kích thích và thức khuya có hại cho thần kinh.","en":"Reading briefly, drinking water, and sleeping on time lets the brain relax naturally without stimulants or late nights."}),
        q("s3-pc-count-tt1", "s3-pulse-count", 2,
          {"vi":"Sau khi đi bộ nhanh tại chỗ 1 phút, bé Linh đặt 2 ngón tay lên cổ tay đếm được 26 nhịp trong 15 giây (giả sử). Nhịp tim của Linh trong 1 phút là bao nhiêu?","en":"After briskly marching in place for 1 minute, Linh places 2 fingers on her wrist and counts 26 beats in 15 seconds (sample). What is her heart rate per minute?"},
          {"vi":"104 lần/phút","en":"104 beats/min"},
          [{"vi":"26 lần/phút","en":"26 beats/min","loi":{"vi":"Số 26 mới là số nhịp trong 15 giây; 1 phút có 60 giây nên con cần nhân số nhịp đó với 4 nhé.","en":"26 is only the count for 15 seconds; multiply by 4 to find beats in a full 60-second minute."}},
            {"vi":"30 lần/phút","en":"30 beats/min","loi":{"vi":"Số 26 + 4 đã cộng thay vì nhân; 1 phút gấp 4 lần 15 giây nên con lấy 26 nhân với 4 nhé.","en":"26 + 4 adds instead of multiplying; because 1 minute is 4 times 15 seconds, multiply 26 by 4."}},
            {"vi":"78 lần/phút","en":"78 beats/min","loi":{"vi":"Số 26 × 3 mới tính cho 45 giây; 60 giây gồm 4 khoảng 15 giây nên con nhân với 4 nhé.","en":"26 × 3 only covers 45 seconds; 60 seconds holds four 15-second periods, so multiply by 4."}}],
          {"vi":"Một phút có 60 giây, gấp 4 lần 15 giây (2 ngón tay và 1 phút đi bộ là dữ kiện thừa). Nhịp tim của Linh là 26 × 4 = 104 lần/phút.","en":"One minute is 60 seconds, or 4 times 15 seconds (2 fingers and 1 minute are extra). Linh's heart rate is 26 × 4 = 104 beats/min."}),
        q("s3-pc-count-tt2", "s3-pulse-count", 0,
          {"vi":"Sơ đồ bốn bước tự đếm nhịp tim lúc ngồi nghỉ của bạn Khoa có một bước làm sai. Bước nào sai và cần sửa thế nào?","en":"Khoa's four-step plan to measure his resting heart rate has one wrong step. Which step is wrong and how to fix it?"},
          {"vi":"Ô 3 sai, phải nhân số nhịp đếm được với 4","en":"Box 3 is wrong; multiply the counted beats by 4"},
          [{"vi":"Ô 1 sai, phải đặt cả bàn tay lên trán để đếm","en":"Box 1 is wrong; place a whole palm on the forehead","loi":{"vi":"Đặt 2 ngón tay nhẹ lên cổ tay để cảm nhận mạch đập là đúng cách; con xem các ô còn lại nhé.","en":"Placing 2 fingers lightly on the wrist is right; check the other boxes."}},
            {"vi":"Ô 2 sai, chỉ cần đếm mạch trong 1 giây là đủ","en":"Box 2 is wrong; counting for just 1 second is enough","loi":{"vi":"Đếm 15 giây là bước chuẩn để dễ tính sang 1 phút; con xem các ô còn lại nhé.","en":"Counting 15 seconds is the standard step; check the other boxes."}},
            {"vi":"Ô 3 sai, phải chia số nhịp đếm được cho 4","en":"Box 3 is wrong; divide the counted beats by 4","loi":{"vi":"Một phút dài gấp 4 lần 15 giây nên số nhịp trong 1 phút phải nhiều hơn. Kiểm tra lại xem cần chọn phép tính nào.","en":"One minute is four times 15 seconds, so the beats per minute must be larger. Check which operation you should use."}}],
          {"vi":"Số nhịp đếm trong 15 giây mới bằng một phần tư của 1 phút. Cần sửa ô 3 thành nhân số nhịp đếm được với 4 rồi mới ghi vào bảng.","en":"Beats counted in 15 seconds cover only a quarter of a minute. Fix box 3 by multiplying the count by 4 before recording."},
          {"loai":"day","o":[{"vi":"Đặt hai ngón tay lên cổ tay","en":"Place two fingers on wrist"},{"vi":"Đếm nhịp mạch trong 15 giây","en":"Count pulse for 15 seconds"},{"vi":"Giữ nguyên số làm nhịp 1 phút","en":"Keep count as 1-minute rate"},{"vi":"Ghi kết quả vào bảng theo dõi","en":"Write result in tracking table"}],"alt":{"vi":"Sơ đồ 4 bước đếm mạch: đặt hai ngón tay lên cổ tay, đếm nhịp mạch trong 15 giây, giữ nguyên số làm nhịp 1 phút, ghi kết quả vào bảng","en":"Four-step pulse chain: two fingers on wrist, count for 15 seconds, keep count as 1-minute rate, write in table"}}),
        q("s3-pc-table-tt1", "s3-pulse-count", 3,
          {"vi":"Biểu đồ ghi nhịp tim giả sử (lần/phút) của bé Nga trong giờ thể dục. Sau khi chạy nhẹ, nhịp tim Nga tăng thêm bao nhiêu lần/phút và vì sao?","en":"The chart shows Nga's sample heart rate (beats/min) in P.E. class. After light jogging, by how much did her rate rise and why?"},
          {"vi":"Tăng 60 lần/phút vì cơ bắp cần thêm ô-xi khi chạy","en":"Up 60 beats/min because muscles need more oxygen while running"},
          [{"vi":"Tăng 45 lần/phút vì cơ bắp cần thêm ô-xi khi chạy","en":"Up 45 beats/min because muscles need more oxygen while running","loi":{"vi":"Số 135 − 90 là phần giảm khi nghỉ lại; muốn biết sau chạy tăng thêm bao nhiêu con lấy Sau chạy trừ Ngồi nghỉ.","en":"135 − 90 is the drop after resting; subtract Resting from After run to find the increase."}},
            {"vi":"Tăng 15 lần/phút vì cơ bắp cần thêm ô-xi khi chạy","en":"Up 15 beats/min because muscles need more oxygen while running","loi":{"vi":"Số 90 − 75 mới so hai lúc nghỉ; con đọc cột Sau chạy (135) trừ cột Ngồi nghỉ (75) nhé.","en":"90 − 75 compares the two resting bars; subtract Resting (75) from After run (135)."}},
            {"vi":"Tăng 60 lần/phút, chứng tỏ tim Nga đang bị yếu đi","en":"Up 60 beats/min, showing Nga's heart is getting weak","loi":{"vi":"Số 60 lần/phút đúng rồi, nhưng khi chạy tim đập nhanh hơn không phải là tim yếu. Nhớ lại vì sao tim cần bơm máu nhanh hơn.","en":"60 beats per minute is right, but a faster heartbeat when running does not mean a weak heart. Recall why the heart pumps faster."}}],
          {"vi":"Nhịp tim Nga tăng từ 75 lên 135 lần/phút, tăng thêm 135 − 75 = 60 lần/phút. Đây là bình thường vì khi chạy cơ bắp cần thêm ô-xi nên tim bơm máu nhanh hơn.","en":"Nga's heart rate rose from 75 to 135 beats/min, up 135 − 75 = 60 beats/min, which is normal since active muscles need extra oxygen."},
          {"loai":"cot","donVi":{"vi":"nhịp","en":"bpm"},"vach":15,"cot":[{"nhan":{"vi":"Ngồi nghỉ","en":"Resting"},"so":75},{"nhan":{"vi":"Sau chạy","en":"After run"},"so":135},{"nhan":{"vi":"Nghỉ lại","en":"Rested"},"so":90}],"alt":{"vi":"Biểu đồ cột nhịp tim Nga: Ngồi nghỉ 75, Sau chạy 135, Nghỉ lại 90 lần/phút","en":"Bar chart of Nga's heart rate: Resting 75, After run 135, Rested 90 bpm"}}),
        q("s3-pc-table-tt2", "s3-pulse-count", 1,
          {"vi":"Bảng ghi nhịp tim giả sử (lần/phút) của 3 bạn lớp 3. Bạn nào tăng nhiều nhất sau chạy nhẹ, và nếu đang chạy mà thấy chóng mặt, khó thở thì cần làm gì ngay?","en":"The table lists sample heart rates (bpm) for 3 third-graders. Whose rate rose the most, and what should a child do if feeling dizzy or short of breath?"},
          {"vi":"Diệp tăng 48; khi chóng mặt cần dừng nghỉ và báo thầy cô","en":"Diep rose 48; if dizzy, stop to rest and tell the teacher"},
          [{"vi":"Cường tăng 36; khi chóng mặt cần cố chạy hết 1 phút","en":"Cuong rose 36; if dizzy, push on to finish 1 minute","loi":{"vi":"Diệp tăng nhiều hơn Cường (48 nhiều hơn 36), và khi mệt, chóng mặt hay khó thở phải dừng nghỉ ngay.","en":"Diep rose more than Cuong (48 is more than 36), and feeling dizzy means stopping immediately."}},
            {"vi":"Diệp tăng 48; khi chóng mặt nên uống thật nhiều nước đá","en":"Diep rose 48; if dizzy, quickly drink lots of ice water","loi":{"vi":"Tính đúng phần tăng của Diệp, nhưng lúc mệt, khó thở cần dừng lại ngồi nghỉ và báo ngay thầy cô hoặc bố mẹ.","en":"Diep's increase is right, yet feeling dizzy or breathless requires resting right away and telling an adult."}},
            {"vi":"Giang tăng 36; khi chóng mặt nên nhịn thở cho tim chậm lại","en":"Giang rose 36; if dizzy, hold breath to slow the heart","loi":{"vi":"Giang tăng 36 ít hơn Diệp, và tuyệt đối không nhịn thở lúc khó thở; hãy dừng nghỉ ngay và báo người lớn.","en":"Giang's 36 rise is smaller than Diep's, and never hold your breath when tired; stop and tell an adult."}}],
          {"vi":"Cường tăng 118 − 82 = 36, Giang tăng 114 − 78 = 36, Diệp tăng 134 − 86 = 48 (nhiều nhất). Nếu thấy mệt, chóng mặt hay khó thở phải dừng nghỉ ngay và báo thầy cô.","en":"Cuong rose 36, Giang rose 36, and Diep rose 134 − 86 = 48 (most). Anyone feeling dizzy or breathless must stop, rest, and tell an adult."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Name"},{"vi":"Nghỉ","en":"Rest"},{"vi":"Chạy","en":"Run"}],"hang":[["Cường","82","118"],["Diệp","86","134"],["Giang","78","114"]],"alt":{"vi":"Bảng nhịp tim: Cường nghỉ 82 chạy 118, Diệp nghỉ 86 chạy 134, Giang nghỉ 78 chạy 114 lần/phút","en":"Heart rate table: Cuong 82 to 118, Diep 86 to 134, Giang 78 to 114 bpm"}}),
        q("s3-sh-hours-tt1", "s3-sleep-hours", 1,
          {"vi":"Hai đồng hồ ghi giờ đi ngủ tối thứ Sáu và giờ thức dậy sáng thứ Bảy của bé Trúc trong phòng có 2 chiếc gối (giả sử). Bé Trúc đã ngủ mấy giờ?","en":"Two clocks show Truc's Friday bedtime and Saturday wake-up time in a room with 2 pillows (sample). How many hours did Truc sleep?"},
          {"vi":"11 giờ","en":"11 hours"},
          [{"vi":"13 giờ","en":"13 hours","loi":{"vi":"Số 21 − 8 đã trừ thẳng mà quên qua mốc nửa đêm 24 giờ; con đếm từ 21 giờ tới 24 giờ rồi cộng thêm 8 giờ sáng.","en":"21 − 8 subtracts directly across midnight; count from 21:00 to 24:00 first, then add 8 morning hours."}},
            {"vi":"1 giờ","en":"1 hour","loi":{"vi":"Số 9 − 8 quên mất 9 giờ là buổi tối còn 8 giờ là sáng hôm sau; con tách qua mốc 24 giờ để cộng nhé.","en":"9 − 8 ignores that 9 is at night and 8 is next morning; split across midnight and add."}},
            {"vi":"10 giờ","en":"10 hours","loi":{"vi":"Từ 21 giờ tới 24 giờ là 24 − 21 = 3 giờ chứ không phải 2 giờ; con cộng lại với 8 giờ sáng nhé.","en":"24 − 21 equals 3 hours before midnight, not 2; add that 3 to 8 morning hours."}}],
          {"vi":"Tách qua mốc 24 giờ: từ 21 giờ đến 24 giờ là 24 − 21 = 3 giờ, cộng thêm 8 giờ sáng thành 3 + 8 = 11 giờ (2 chiếc gối là dữ kiện thừa).","en":"Split across midnight: 24 − 21 = 3 hours before midnight, plus 8 morning hours equals 11 hours (2 pillows is extra)."},
          {"loai":"dong-ho","mat":[{"gio":9,"phut":0,"nhan":{"vi":"Đi ngủ (21 giờ)","en":"Bedtime (9 p.m.)"}},{"gio":8,"phut":0,"nhan":{"vi":"Thức dậy (8 giờ)","en":"Wake up (8 a.m.)"}}],"alt":{"vi":"Hai đồng hồ kim: đồng hồ trái chỉ 9 giờ tối (21 giờ) đi ngủ, đồng hồ phải chỉ 8 giờ sáng thức dậy","en":"Two analogue clocks: left shows 9 p.m. bedtime, right shows 8 a.m. wake-up"}}),
        q("s3-sh-hours-tt2", "s3-sleep-hours", 3,
          {"vi":"Tối nay đi ngủ lúc 20 giờ và dậy lúc 5 giờ sáng hôm sau để kịp về quê (giả sử), bạn Phong nhẩm 20 − 5 = 15 giờ rồi tưởng mình ngủ 15 giờ. Bạn Phong sai ở đâu?","en":"Sleeping from 20:00 (8 p.m.) to 5:00 a.m. for a trip (sample), Phong calculates 20 − 5 = 15 hours. Where is Phong wrong?"},
          {"vi":"Quên tách qua mốc 24 giờ; thật ra chỉ ngủ 9 giờ","en":"Forgot to split across midnight; he actually slept 9 hours"},
          [{"vi":"Tính sai phép trừ 20 − 5 chứ cách trừ thẳng đã đúng","en":"Subtracted 20 − 5 wrongly while direct subtraction is right","loi":{"vi":"Phép trừ 20 − 5 = 15 không sai tính nhẩm, nhưng 5 giờ là sáng hôm sau (qua nửa đêm 24 giờ) nên không được trừ thẳng.","en":"20 − 5 = 15 is arithmetic-correct, yet 5 a.m. is next morning past midnight so direct subtraction fails."}},
            {"vi":"Phải lấy 20 giờ cộng thêm 5 giờ sáng thành 25 giờ ngủ","en":"Should add 20 and 5 to get 25 hours of sleep","loi":{"vi":"Một ngày đêm chỉ có 24 giờ; con tính số giờ từ 20 giờ tới 24 giờ rồi mới cộng thêm 5 giờ sáng nhé.","en":"A whole day has only 24 hours; find hours from 20:00 to 24:00 first, then add 5."}},
            {"vi":"Phong không sai vì cứ lấy số giờ lớn trừ số giờ bé","en":"Phong is right since subtracting smaller from larger always works","loi":{"vi":"Cách lấy số lớn trừ số bé chỉ dùng trong cùng một buổi; khi ngủ qua nửa đêm phải đếm tới 24 giờ rồi cộng giờ sáng.","en":"Subtracting larger minus smaller fails across midnight; count to 24:00 first, then add morning hours."}}],
          {"vi":"Giấc ngủ đi qua nửa đêm (24 giờ) nên không trừ thẳng 20 − 5. Tính đúng là (24 − 20) + 5 = 4 + 5 = 9 giờ.","en":"Sleep crosses midnight (24:00), so do not subtract 20 − 5. Count (24 − 20) + 5 = 4 + 5 = 9 hours."}),
        q("s3-sh-enough-tt1", "s3-sleep-hours", 0,
          {"vi":"Hai đồng hồ ghi giờ ngủ của bé Vy tối qua vì mải xem phim (giả sử): đi ngủ lúc 23 giờ đêm, thức dậy lúc 7 giờ sáng. Vy ngủ mấy giờ và đã đủ giấc cho não chưa?","en":"Two clocks show Vy's sleep last night after watching late movies (sample): bedtime 11 p.m., wake-up 7 a.m. How many hours did she sleep, and is it enough?"},
          {"vi":"8 giờ, chưa đủ mức 9–12 giờ mỗi đêm cho não","en":"8 hours, below the 9–12 hours needed each night"},
          [{"vi":"8 giờ, đã đủ giấc vì trẻ lớp 3 chỉ cần 7 giờ","en":"8 hours, enough since third-graders only need 7 hours","loi":{"vi":"Tính đúng số giờ ngủ (1 + 7), nhưng 7 giờ không phải mức ngủ đủ của trẻ tiểu học. Xem lại mốc giờ ngủ cần thiết nhé.","en":"Your sleep total (1 + 7) is right, but 7 hours is not enough for primary children. Check the recommended sleep range."}},
            {"vi":"16 giờ, đã thừa giấc nên sáng hôm sau rất tỉnh táo","en":"16 hours, more than enough to feel alert next morning","loi":{"vi":"Số 23 − 7 đã trừ thẳng mà quên mốc 24 giờ; từ 23 giờ đến 24 giờ chỉ có 1 giờ cộng 7 giờ sáng thôi.","en":"23 − 7 subtracts straight across midnight; count 1 hour to midnight plus 7 morning hours."}},
            {"vi":"4 giờ, thiếu ngủ rất nhiều nên hôm sau buồn ngủ","en":"4 hours, far too little sleep causing daytime sleepiness","loi":{"vi":"Số 11 − 7 lấy nhầm hai số trên mặt đồng hồ kim; hãy tách qua mốc 24 giờ rồi cộng giờ sáng nhé.","en":"11 − 7 subtracts the clock digits directly; split across 24:00 and add the 7 morning hours."}}],
          {"vi":"Từ 23 giờ đến 24 giờ là 1 giờ, cộng thêm 7 giờ sáng được 1 + 7 = 8 giờ. Mức 8 giờ nhỏ hơn 9–12 giờ nên Vy chưa ngủ đủ giấc cho não.","en":"From 23:00 to 24:00 is 1 hour, plus 7 morning hours gives 8 hours, which is under the recommended 9–12 hours."},
          {"loai":"dong-ho","mat":[{"gio":11,"phut":0,"nhan":{"vi":"Đi ngủ (23 giờ)","en":"Bedtime (11 p.m.)"}},{"gio":7,"phut":0,"nhan":{"vi":"Thức dậy (7 giờ)","en":"Wake up (7 a.m.)"}}],"alt":{"vi":"Hai đồng hồ kim: đồng hồ trái chỉ 11 giờ đêm (23 giờ) đi ngủ, đồng hồ phải chỉ 7 giờ sáng thức dậy","en":"Two analogue clocks: left shows 11 p.m. bedtime, right shows 7 a.m. wake-up"}}),
        q("s3-sh-enough-tt2", "s3-sleep-hours", 2,
          {"vi":"Sáng mai bé Ngân cần dậy lúc 6 giờ để kịp đi học, và Ngân muốn ngủ đủ 10 giờ cho não tỉnh táo (giả sử). Chậm nhất mấy giờ tối Ngân nên đi ngủ và trước đó nên làm gì?","en":"Tomorrow Ngan wakes at 6 a.m. for school and wants 10 hours of sleep for an alert brain (sample). By what time should she sleep, and what should she do beforehand?"},
          {"vi":"20 giờ tối và tắt điện thoại, ti-vi sớm trước khi ngủ","en":"8 p.m. and turn off phones and TV early before bed"},
          [{"vi":"22 giờ tối và tắt điện thoại, ti-vi sớm trước khi ngủ","en":"10 p.m. and turn off phones and TV early before bed","loi":{"vi":"Tắt màn hình sớm rất tốt, nhưng từ 22 giờ đến 6 giờ sáng chỉ được 2 + 6 = 8 giờ, chưa đủ 10 giờ.","en":"Turning screens off is great, but 10 p.m. to 6 a.m. is only 2 + 6 = 8 hours, short of 10."}},
            {"vi":"20 giờ tối và mang điện thoại lên giường xem tới lúc ngủ","en":"8 p.m. and watch a phone in bed until falling asleep","loi":{"vi":"Chọn giờ 20 giờ là đúng (4 + 6 = 10 giờ), nhưng xem điện thoại trên giường làm não khó ngủ sâu.","en":"8 p.m. gives 4 + 6 = 10 hours, yet watching screens in bed makes it harder for the brain to sleep."}},
            {"vi":"16 giờ chiều và tắt điện thoại, ti-vi sớm trước khi ngủ","en":"4 p.m. and turn off phones and TV early before bed","loi":{"vi":"Số 10 + 6 = 16 không đúng chiều đếm ngược qua nửa đêm; cần 4 giờ trước 24 giờ (24 − 4) cộng 6 giờ sáng.","en":"10 + 6 = 16 counts the wrong way; count 4 hours before midnight (24 − 4) plus 6 morning hours."}}],
          {"vi":"Để ngủ đủ 10 giờ trước 6 giờ sáng, cần thêm 10 − 6 = 4 giờ trước nửa đêm: 24 − 4 = 20 giờ tối. Trước khi ngủ nên tắt điện thoại, ti-vi sớm để não dễ nghỉ.","en":"Needing 10 hours by 6 a.m. requires 10 − 6 = 4 hours before midnight: 24 − 4 = 20:00 (8 p.m.). Turn off screens early so the brain rests well."}),
        q("s3-la-count-tt1", "s3-leaf-area", 2,
          {"vi":"Hình lưới 1 cm² đo một chiếc lá trong vườn (mỗi ô tô kín là 1 cm², giả sử). Diện tích chiếc lá là bao nhiêu và cần phủ thêm mấy cm² nữa để kín chậu đất rộng 25 cm²?","en":"The 1 cm² grid measures a garden leaf (each shaded square is 1 cm², sample). What is its area, and how many more cm² are needed to cover a 25 cm² pot?"},
          {"vi":"17 cm², cần phủ thêm 8 cm² nữa thì kín chậu","en":"17 cm², needing 8 cm² more to cover the pot"},
          [{"vi":"16 cm², cần phủ thêm 9 cm² nữa thì kín chậu","en":"16 cm², needing 9 cm² more to cover the pot","loi":{"vi":"Cách đếm 3 + 5 + 5 + 3 bỏ sót 1 ô cuối hàng năm; con cộng đủ năm hàng rồi lấy 25 trừ đi nhé.","en":"3 + 5 + 5 + 3 skips the bottom square in row 5; count all five rows before subtracting from 25."}},
            {"vi":"17 cm², cần phủ thêm 42 cm² nữa thì kín chậu","en":"17 cm², needing 42 cm² more to cover the pot","loi":{"vi":"Đếm đúng 17 ô nhưng 25 + 17 đã cộng thay vì trừ; muốn tìm phần đất chưa che phải lấy diện tích chậu trừ diện tích lá.","en":"Counting 17 squares is right, but 25 + 17 adds instead of subtracting; take pot area minus leaf area."}},
            {"vi":"18 cm², cần phủ thêm 7 cm² nữa thì kín chậu","en":"18 cm², needing 7 cm² more to cover the pot","loi":{"vi":"Cách đếm bị dư 1 ô trên lưới; con đếm lại từng hàng 3, 5, 5, 3 và 1 ô rồi cộng lại nhé.","en":"This overcounts by 1 square on the grid; recount each row (3, 5, 5, 3, and 1) carefully."}}],
          {"vi":"Số ô kín trên lưới là 3 + 5 + 5 + 3 + 1 = 17 ô, nên lá rộng 17 cm². Phần đất còn trống trong chậu là 25 − 17 = 8 cm².","en":"Shaded squares total 3 + 5 + 5 + 3 + 1 = 17 cm². The remaining uncovered soil in the pot is 25 − 17 = 8 cm²."},
          {"loai":"luoi","dong":["..###..",".#####.",".#####.","..###..","...#..."],"alt":{"vi":"Lưới ô vuông 1 cm vuông có chiếc lá tô kín gồm 5 hàng theo thứ tự 3, 5, 5, 3 và 1 ô","en":"A 1 cm² grid showing a shaded leaf with 5 rows of 3, 5, 5, 3, and 1 squares"}}),
        q("s3-la-count-tt2", "s3-leaf-area", 0,
          {"vi":"Đặt chiếc lá chanh cong lên giấy kẻ ô 1 cm², bạn Hà mới ghi được lá có 13 ô trọn và 5 ô dưới nửa (giả sử). Còn thiếu thông tin nào mới ước lượng được diện tích lá?","en":"Placing a curved lime leaf on a 1 cm² grid, Ha recorded 13 full squares and 5 less-than-half squares (sample). What is still missing to estimate its area?"},
          {"vi":"Số ô bị lá che quá nửa để cộng với 13 ô trọn","en":"The number of more-than-half squares to add to 13 full ones"},
          [{"vi":"Chỉ cần cộng 13 ô trọn với 5 ô dưới nửa là xong","en":"Nothing is missing; just add 13 full and 5 under-half squares","loi":{"vi":"Theo quy tắc ước lượng, ta bỏ qua các ô dưới nửa; con xem trên lưới còn loại ô viền nào chưa đếm nhé.","en":"By the estimation rule, squares less than half covered are ignored; check which border squares are missing."}},
            {"vi":"Độ dài cuống lá đo bằng thước cm để nhân với 13 ô","en":"The stem length in cm to multiply by the 13 squares","loi":{"vi":"Ước lượng diện tích trên lưới không nhân với độ dài cuống; con xem bạn Hà còn thiếu nhóm ô nào trên lưới.","en":"Grid area estimates do not multiply by stem length; check which group of grid squares is still missing."}},
            {"vi":"Màu xanh đậm hay nhạt của chiếc lá chanh ngoài vườn","en":"Whether the garden lime leaf is dark or light green","loi":{"vi":"Màu sắc không đổi diện tích bề mặt lá; con xem quy tắc ước lượng cần thêm thông tin gì trên lưới 1 cm².","en":"Leaf colour does not change surface area; check what grid information the estimation rule still needs."}}],
          {"vi":"Quy tắc ước lượng diện tích lá trên lưới 1 cm² là: ô trọn + ô quá nửa (bỏ ô dưới nửa). Vì vậy còn thiếu số ô bị lá che quá nửa.","en":"The grid rule counts full squares plus more-than-half squares (ignoring under-half squares), so the count of more-than-half squares is missing."}),
        q("s3-la-shade-tt1", "s3-leaf-area", 3,
          {"vi":"Hình lưới 1 cm² đo một chiếc lá sả dài 7 cm (mỗi ô tô kín là 1 cm², giả sử). So với một chiếc lá bàng nhỏ chỉ dài 5 cm nhưng rộng 18 cm², lá nào hứng nhiều ánh sáng hơn?","en":"The 1 cm² grid shows a 7 cm long lemongrass leaf (each shaded square is 1 cm², sample). Compared with a 5 cm long almond leaf covering 18 cm², which catches more light?"},
          {"vi":"Lá bàng vì phủ 18 cm², nhiều hơn lá sả 6 cm²","en":"Almond leaf because 18 cm² covers 6 cm² more than lemongrass"},
          [{"vi":"Lá sả vì lá dài 7 cm lớn hơn chiều dài 5 cm","en":"Lemongrass because 7 cm long beats 5 cm in length","loi":{"vi":"Lá dài hơn chưa chắc đã có diện tích lớn hơn; lá sả hẹp chỉ phủ 7 + 5 = 12 ô, ít hơn 18 ô của lá bàng.","en":"Longer does not always mean larger area; the narrow leaf covers only 7 + 5 = 12 squares versus 18."}},
            {"vi":"Lá bàng vì phủ 18 cm², nhiều hơn lá sả 11 cm²","en":"Almond leaf because 18 cm² is 11 cm² more than 7 cm","loi":{"vi":"Chọn lá bàng là đúng, nhưng 18 − 7 đã trừ nhầm chiều dài cm thay vì diện tích 12 cm² trên lưới.","en":"Picking the almond leaf is right, yet 18 − 7 subtracts length (cm) instead of the grid area (12 cm²)."}},
            {"vi":"Hai lá hứng ánh sáng bằng nhau vì đều có màu xanh","en":"Both catch equal light since both leaves are green","loi":{"vi":"Bề mặt phủ càng nhiều ô cm² thì hứng được nhiều ánh sáng hơn; con so 18 cm² với tổng ô trên lưới nhé.","en":"A larger surface area catches more sunlight; compare 18 cm² with the total shaded squares on the grid."}}],
          {"vi":"Lá sả dài 7 cm nhưng hẹp nên chỉ phủ 7 + 5 = 12 cm². Lá bàng rộng 18 cm² (hơn 18 − 12 = 6 cm²) nên hứng nhiều ánh sáng hơn.","en":"Though 7 cm long, the narrow lemongrass leaf covers only 7 + 5 = 12 cm². The 18 cm² almond leaf covers 6 cm² more, catching more light."},
          {"loai":"luoi","dong":[".#######.","..#####.."],"alt":{"vi":"Lưới ô vuông 1 cm vuông có chiếc lá dài hẹp gồm hàng trên 7 ô và hàng dưới 5 ô tô kín","en":"A 1 cm² grid showing a long narrow leaf with 7 shaded squares on top and 5 below"}}),
        q("s3-la-shade-tt2", "s3-leaf-area", 1,
          {"vi":"Thăm vườn cây, thấy cây mọc dưới tán râm có phiến lá to mỏng hơn cây cùng loại ngoài nắng gắt. Dũng bảo lá râm to để đựng nước mưa và định hái lá lạ nếm thử. Dũng sai ở đâu?","en":"In a garden, a shaded plant has wider, thinner leaves than one in bright sun. Dung says shade leaves are wide to hold rain and wants to taste an unknown leaf. Where is Dung wrong?"},
          {"vi":"Lá râm to để hứng sáng; không tự hái lá lạ nếm thử","en":"Shade leaves widen to catch light; never taste unknown leaves"},
          [{"vi":"Lá râm to để đựng nước mưa, chỉ sai chỗ định nếm lá lạ","en":"Shade leaves do hold rain; only tasting unknown leaves is wrong","loi":{"vi":"Tránh hái nếm lá lạ là đúng, nhưng lá râm không to để đựng nước mưa; con nhớ lại lá cần gì để làm thức ăn.","en":"Avoiding unknown leaves is right, but shade leaves are not for holding rain; recall what leaves need."}},
            {"vi":"Lá râm to để hứng sáng, còn lá lạ nếm thử không sao","en":"Shade leaves catch light, while tasting garden leaves is fine","loi":{"vi":"Giải thích hứng sáng đúng rồi, nhưng tuyệt đối không tự hái lá lạ để ngửi hay nếm vì có thể gây ngộ độc.","en":"Catching light is right, but never pick, sniff, or taste unknown leaves because some can be harmful."}},
            {"vi":"Lá mọc dưới bóng râm luôn nhỏ hơn lá ngoài nắng vì thiếu nước","en":"Shade leaves are always smaller than sun leaves due to less water","loi":{"vi":"Nhiều cây dưới bóng râm có phiến lá to và mỏng hơn để tăng diện tích đón ánh sáng chế tạo thức ăn.","en":"Many shaded plants grow wider, thinner leaves to spread out and capture more sunlight for food."}}],
          {"vi":"Nhiều cây dưới tán râm có lá to, mỏng để hứng nhiều ánh sáng làm thức ăn. Khi thăm vườn, bé tuyệt đối không tự hái lá lạ để ngửi hay nếm.","en":"Many shaded plants grow wide, thin leaves to capture enough light for food. Never pick, smell, or taste unknown leaves."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { tnxh3: KL.tnxh3UngDung3Drills };
})(typeof window === 'undefined' ? globalThis : window);
