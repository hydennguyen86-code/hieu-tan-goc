/* Widget for p9-lab-report: (1) which section of the report does a sentence belong to, (2) check a draft made from a table of
 * measurements. Both use one made-up experiment (giả sử): square paper parachutes dropped by hand, timed to 0.1 s.
 * Every mean and every point in the pictures is worked out from the numbers in DRAFTS. Only the first guess of each case counts. */
(function (root) {
  'use strict';

  var KL = root.KL;

  var SECTIONS = [
    { id: 'title',    vi: 'Tiêu đề',            en: 'Title',        hintVi: 'Tên gọn, rõ vấn đề nghiên cứu',       hintEn: 'Short, clear topic name' },
    { id: 'abstract', vi: 'Tóm tắt',            en: 'Abstract',     hintVi: 'Tóm gọn mục tiêu và kết quả chính',   hintEn: 'Brief goal and main findings' },
    { id: 'intro',    vi: 'Giới thiệu',         en: 'Introduction', hintVi: 'Lí do chọn đề tài và mục tiêu',       hintEn: 'Background and research goal' },
    { id: 'methods',  vi: 'Phương pháp',        en: 'Methods',      hintVi: 'Dụng cụ, hoá chất và cách đo đạc',    hintEn: 'Tools, chemicals, and procedure' },
    { id: 'results',  vi: 'Kết quả',            en: 'Results',      hintVi: 'Bảng số liệu, biểu đồ, đồ thị',       hintEn: 'Data tables, charts, and graphs' },
    { id: 'discuss',  vi: 'Thảo luận',          en: 'Discussion',   hintVi: 'Phân tích số liệu và so sánh',        hintEn: 'Analyze data and compare' },
    { id: 'conclude', vi: 'Kết luận',           en: 'Conclusion',   hintVi: 'Khẳng định phát hiện và kiến nghị',   hintEn: 'State findings and suggestions' },
    { id: 'refs',     vi: 'Tài liệu tham khảo', en: 'References',   hintVi: 'Liệt kê nguồn sách, bài báo đã dùng', hintEn: 'List books and sources cited' }
  ];

  var DEFAULT_SHUFFLED = ['intro', 'title', 'methods', 'abstract', 'discuss', 'results', 'refs', 'conclude'];

  function reportOrder() {
    return SECTIONS.map(function (s, idx) {
      return { index: idx + 1, id: s.id, vi: s.vi, en: s.en };
    });
  }

  function evaluateOrder(orderIds) {
    var expected = SECTIONS.map(function (s) { return s.id; });
    var matches = [];
    var correctCount = 0;
    for (var i = 0; i < expected.length; i++) {
      var ok = orderIds[i] === expected[i];
      matches.push(ok);
      if (ok) correctCount++;
    }
    return {
      total: expected.length,
      correctCount: correctCount,
      allCorrect: correctCount === expected.length,
      matches: matches
    };
  }

  function swapOrder(orderIds, i, j) {
    var copy = orderIds.slice();
    if (i < 0 || j < 0 || i >= copy.length || j >= copy.length) return copy;
    var tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
    return copy;
  }

  function mean(list) { return list.reduce(function (a, b) { return a + b; }, 0) / list.length; }
  function round1(v) { return Math.round(v * 10) / 10; }

  /** First tries of a group of cases. A miss locks the case until a NEW case is right the first time;
   *  when every case left is locked, all of them open again. */
  function marks(ids) {
    var ok = {}, lock = {};
    return {
      ok: ok, lock: lock,
      count: function () { return Object.keys(ok).length; },
      guess: function (id, right) {
        var out = { reopened: false, freed: false };
        if (ok[id] || lock[id]) return out;
        if (right) {
          ok[id] = true; out.freed = Object.keys(lock).length > 0;
          Object.keys(lock).forEach(function (k) { delete lock[k]; });
        } else {
          lock[id] = true;
          if (ids.every(function (k) { return ok[k] || lock[k]; })) {
            out.reopened = true;
            Object.keys(lock).forEach(function (k) { delete lock[k]; });
          }
        }
        return out;
      }
    };
  }

  /* Part 1: options are ids of SECTIONS; answer = place of the right one. */
  var LINES = [
    { id: 's1', opts: ['methods', 'results', 'intro'], answer: 0,
      text: { vi: '“Thả mỗi chiếc dù 3 lần từ độ cao 2 m, bấm giờ bằng điện thoại.”', en: '“We dropped each parachute 3 times from a height of 2 m and timed it with a phone.”' },
      why: { vi: 'Câu này kể nhóm đã làm thế nào, nên nằm ở Phương pháp. Chưa có số đo nào cả.', en: 'This tells how the group did it, so it goes in Methods. There is no measurement yet.' } },
    { id: 's2', opts: ['discuss', 'conclude', 'results'], answer: 2,
      text: { vi: '“Dù cạnh 30 cm rơi trung bình hết 1,8 giây.”', en: '“The 30 cm parachute took 1.8 seconds on average.”' },
      why: { vi: 'Đây là số lấy từ bảng đo, chưa giải thích và chưa trả lời câu hỏi, nên nằm ở Kết quả.', en: 'This number comes from the table. It explains nothing and does not answer the question yet, so it goes in Results.' } },
    { id: 's3', opts: ['results', 'methods', 'discuss'], answer: 2,
      text: { vi: '“Dù to rơi lâu hơn có thể vì bị không khí cản nhiều hơn.”', en: '“The big one may take longer because the air holds it back more.”' },
      why: { vi: 'Có chữ “có thể vì” là nhóm đang tìm lí do cho số đo, nên nằm ở Thảo luận.', en: '“May … because” shows the group is looking for a reason behind the numbers, so it goes in Discussion.' } },
    { id: 's4', opts: ['conclude', 'intro', 'methods'], answer: 1,
      text: { vi: '“Cỡ dù có làm thời gian rơi thay đổi không? Nhóm đoán là có.”', en: '“Does the size of a parachute change its falling time? We guess it does.”' },
      why: { vi: 'Câu đầu là câu hỏi, câu sau là giả thuyết. Cả hai có từ trước khi đo, nên nằm ở Giới thiệu.', en: 'First comes the question, then the hypothesis. Both exist before measuring, so they go in the Introduction.' } },
    { id: 's5', opts: ['discuss', 'conclude', 'intro'], answer: 1,
      text: { vi: '“Vậy với dù cạnh 20 đến 40 cm, dù to hơn thì rơi lâu hơn.”', en: '“So for parachutes 20 to 40 cm wide, a bigger one takes longer to fall.”' },
      why: { vi: 'Câu này trả lời thẳng câu hỏi lúc đầu và nói rõ cỡ dù đã đo, nên nằm ở Kết luận.', en: 'This answers the first question directly and names the sizes that were tested, so it goes in the Conclusion.' } },
    { id: 's6', opts: ['refs', 'intro', 'methods'], answer: 0,
      text: { vi: '“Trang web Bảo tàng Hàng không, bài Dù hoạt động thế nào, đọc ngày 12/10.”', en: '“Aviation Museum website, How parachutes work, read on 12 October.”' },
      why: { vi: 'Đây là nơi nhóm lấy thông tin. Ghi ở Tài liệu tham khảo để người đọc tự tìm lại được.', en: 'This is where the group found information. It goes in References so that readers can find it again.' } }
  ];

  /* Part 2. rows: side of the square canopy in cm, height of the drop in m, three times in s. pts: points as the pupils drew them. */
  function q(vi, en) { return { vi: vi, en: en || vi }; }
  var DRAFTS = [
    { id: 'd1', answer: 1, rows: [{ side: 20, high: 2, t: [1.2, 1.3, 1.3] }],
      ask: q('Đồng hồ đọc tới 0,1 giây. Nhóm nên ghi trung bình là bao nhiêu?', 'The timer reads to 0.1 s. What mean should the group write?'),
      opts: [q('1,2667 giây', '1.2667 s'), q('1,3 giây', '1.3 s'), q('1,2 giây', '1.2 s')],
      why: q('Tổng là 3,8 giây, chia 3 được 1,2667. Đồng hồ không đo nổi tới phần nghìn, nên làm tròn tới phần mười là 1,3 giây.', 'The sum is 3.8 s, and dividing by 3 gives 1.2667. The timer cannot measure thousandths, so round to tenths: 1.3 s.') },
    { id: 'd2', answer: 0, odd: 2, rows: [{ side: 40, high: 2, t: [2.4, 2.3, 0.6] }],
      ask: q('Lần 3 dù bị cuộn lại, không bung ra. Nhóm làm gì với số 0,6?', 'In trial 3 the parachute stayed rolled up. What should the group do with the 0.6?'),
      opts: [q('Giữ số đó, ghi lí do, thả lại', 'Keep it, note why, drop again'), q('Xoá đi, coi như chưa thả', 'Erase it, as if never dropped'), q('Lấy trung bình cả ba số', 'Take the mean of all three')],
      why: q('Số 0,6 đo một chiếc dù không bung, nên không tính chung. Nhưng phải ghi lại kèm lí do, để người đọc biết vì sao có thêm lần thả.', 'The 0.6 belongs to a parachute that never opened, so it is left out of the mean. It still has to be written down with the reason, so readers know why there is an extra drop.') },
    { id: 'd3', answer: 0, rows: [{ side: 20, high: 1, t: [0.7, 0.6, 0.7] }, { side: 40, high: 2, t: [2.4, 2.3, 2.5] }],
      ask: q('Nhìn bảng này, đã nói được là dù to thì rơi lâu hơn chưa?', 'From this table, can we already say that a bigger parachute takes longer?'),
      opts: [q('Chưa, vì độ cao cũng khác', 'No, the height differs too'), q('Được, vì số lệch rất rõ', 'Yes, the gap is very clear'), q('Được, vì đã đo đủ ba lần', 'Yes, there are three trials')],
      why: q('Dù to còn được thả từ chỗ cao hơn. Hai thứ cùng đổi thì không biết thứ nào làm dù rơi lâu. Phải thả lại từ cùng một độ cao.', 'The big one was also dropped from higher up. When two things change, you cannot tell which one made it take longer. Drop both again from the same height.') },
    { id: 'd4', answer: 2, pts: [[20, 1.3], [30, 1.8], [40, 2.0]], rows: [{ side: 20, mean: 1.3 }, { side: 30, mean: 1.8 }, { side: 40, mean: 2.4 }],
      ask: q('Nhóm chép bảng lên đồ thị. Điểm nào vẽ sai chỗ?', 'The group copied the table onto a graph. Which point is in the wrong place?'),
      opts: [q('Điểm của dù 20 cm', 'The 20 cm point'), q('Điểm của dù 30 cm', 'The 30 cm point'), q('Điểm của dù 40 cm', 'The 40 cm point')],
      why: q('Bảng ghi 2,4 giây mà điểm lại nằm ngang mức 2. Vòng tròn đứt là chỗ đúng.', 'The table says 2.4 s, but the point is level with 2. The dashed circle shows the right place.') },
    { id: 'd5', answer: 2, rows: [{ side: 30, high: 2, t: [1.8, 1.7, 1.9] }, { side: 31, high: 2, t: [1.9, 1.8, 1.8] }],
      ask: q('Hai chiếc dù chỉ hơn nhau 1 cm. Nhóm viết được câu nào?', 'The two parachutes differ by only 1 cm. Which sentence can the group write?'),
      opts: [q('Dù 31 cm rơi lâu hơn', 'The 31 cm one takes longer'), q('Dù 30 cm rơi lâu hơn', 'The 30 cm one takes longer'), q('Chưa thấy khác nhau', 'No difference seen yet')],
      why: q('Trung bình đều là 1,8 giây sau khi làm tròn. Cùng một chiếc dù mà các lần đã lệch nhau tới 0,2 giây, nên chưa tách được hai chiếc.', 'Both means round to 1.8 s. Even one parachute varies by up to 0.2 s between drops, so the two cannot be told apart yet.') },
    { id: 'd6', answer: 1, guess: 3, rows: [{ side: 40, high: 2, t: [2.4, 2.3, 2.5] }],
      ask: q('Trước khi thả, nhóm đoán dù này rơi lâu hơn 3 giây (vạch đứt). Giờ viết báo cáo thế nào?', 'Before the drop, the group guessed more than 3 s (dashed line). What should the report say?'),
      opts: [q('Sửa điều đã đoán thành 2,4 giây', 'Change the guess to 2.4 s'), q('Ghi 2,4 giây và nói đã đoán sai', 'Write 2.4 s and say the guess was wrong'), q('Thả tiếp tới khi được hơn 3 giây', 'Keep dropping until it is over 3 s')],
      why: q('Số đo nói sao thì ghi vậy. Đoán sai mà ghi thật vẫn là một kết quả tốt, vì người đọc biết thêm một điều.', 'Write what the measurements say. A wrong guess, honestly reported, is still a good result: readers learn something from it.') }
  ];
  var NEED = 4;
  var GAMES = [
    { id: 'lines', task: 'p9lr-t1', name: { vi: 'Câu này ở mục nào', en: 'Which section' }, list: LINES },
    { id: 'drafts', task: 'p9lr-t2', name: { vi: 'Soát bản nháp', en: 'Check the draft' }, list: DRAFTS }
  ];

  /* ---------- drawing ---------- */
  var INK = '#0f172a', GREEN = '#15803d', RED = '#b91c1c', BLUE = '#0369a1', GREY = '#64748b', AMBER = '#b45309';
  function n2(v) { return Math.round(v * 100) / 100; }
  function line(x1, y1, x2, y2, color, w, cls, dash) {
    return '<line' + (cls ? ' class="' + cls + '"' : '') + ' x1="' + n2(x1) + '" y1="' + n2(y1) + '" x2="' + n2(x2) + '" y2="' + n2(y2) + '" stroke="' + color + '" stroke-width="' + w + '"' + (dash ? ' stroke-dasharray="6 5"' : '') + '/>';
  }
  function bg(h) { return '<rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>'; }
  /** A parachute seen from the side, 2 units for 1 cm of canopy. */
  function chute(x, y, side) {
    var r = n2(side * 1.2);
    return line(x - side, y, x, y + 30, GREY, 1.5) + line(x + side, y, x, y + 30, GREY, 1.5) + line(x, y, x, y + 30, GREY, 1.5) +
      '<path class="canopy" d="M' + (x - side) + ',' + y + ' A' + r + ',' + r + ' 0 0 1 ' + (x + side) + ',' + y + ' Z" fill="#fdba74" stroke="#b45309" stroke-width="2.5"/><circle cx="' + x + '" cy="' + (y + 34) + '" r="5" fill="#334155"/>';
  }
  /** The report as a page with eight numbered places; the right one lights up after the guess. */
  function drawPage(S, id) {
    var short = { refs: { vi: 'Tài liệu', en: 'References' } }, out = bg(264);
    SECTIONS.forEach(function (s, i) {
      var x = 8 + 196 * Math.floor(i / 4), y = 8 + 63 * (i % 4), on = s.id === id, n = short[s.id] || s;
      out += '<rect class="' + (on ? 'here' : 'slot') + '" x="' + x + '" y="' + y + '" width="188" height="57" rx="8" fill="' + (on ? '#bbf7d0' : '#ffffff') + '" stroke="' + (on ? GREEN : '#94a3b8') + '" stroke-width="' + (on ? 5 : 1.5) + '"/>' +
        S.t(x + 16, y + 27, String(i + 1), String(i + 1), { size: 22, weight: 700, fill: on ? '#14532d' : GREY }) +
        S.t(x + 30, y + 27, n.vi, n.en, { size: 22, weight: 700, fill: on ? '#14532d' : INK, anchor: 'start' });
    });
    return out;
  }
  var X0 = 124, SEC = 78;   // part 2: time axis, 78 units for 1 s
  function drawRows(S, d, open) {
    var h = 90 * d.rows.length + 66, base = 90 * d.rows.length + 8, out = bg(h), i;
    d.rows.forEach(function (r, k) {
      var y = 90 * k + 48, m = mean(r.t);
      out += chute(56, y, r.side) + line(X0, y, X0 + 3.4 * SEC, y, '#cbd5e1', 2);
      if (open && d.odd === undefined) out += line(X0 + m * SEC, y - 26, X0 + m * SEC, y + 26, GREEN, 4, 'mean');
      r.t.forEach(function (t, j) {
        var same = r.t.slice(0, j).filter(function (v) { return v === t; }).length;
        out += '<circle class="drop" cx="' + n2(X0 + t * SEC) + '" cy="' + (y - 14 * same) + '" r="6" fill="' + BLUE + '"/>';
        if (open && d.odd === j) out += '<circle class="odd" cx="' + n2(X0 + t * SEC) + '" cy="' + y + '" r="16" fill="none" stroke="' + RED + '" stroke-width="3.5"/>';
      });
      if (d.guess) out += line(X0 + d.guess * SEC, y - 34, X0 + d.guess * SEC, y + 34, AMBER, 4, 'guess', true);
    });
    out += line(X0, base, X0 + 3.4 * SEC, base, INK, 2.5);
    for (i = 0; i <= 3; i++) out += line(X0 + i * SEC, base - 5, X0 + i * SEC, base + 5, INK, 2.5) + S.t(X0 + i * SEC, base + 29, String(i), String(i), { size: 22, weight: 700, fill: INK });
    return { svg: out + S.t(58, base + 27, 'giây', 'seconds', { size: 22, weight: 700, fill: INK }), h: h };
  }
  /** Graph: 8 units for 1 cm across, 66 units for 1 s up. */
  function gx(c) { return 60 + (c - 10) * 8; }
  function gy(s) { return 214 - s * 66; }
  function drawGraph(S, d, open) {
    var out = bg(300), i;
    for (i = 0; i <= 3; i++) out += line(60, gy(i), 340, gy(i), '#cbd5e1', 1.5) + S.t(38, gy(i) + 8, String(i), String(i), { size: 22, weight: 700, fill: INK });
    out += line(60, gy(3), 60, gy(0), INK, 2.5) + line(60, gy(0), 340, gy(0), INK, 2.5);
    d.pts.forEach(function (p) {
      out += line(gx(p[0]), gy(0) - 5, gx(p[0]), gy(0) + 5, INK, 2.5) + S.t(gx(p[0]), gy(0) + 29, String(p[0]), String(p[0]), { size: 22, weight: 700, fill: INK }) + '<circle class="point" cx="' + gx(p[0]) + '" cy="' + n2(gy(p[1])) + '" r="7" fill="' + BLUE + '"/>';
    });
    if (open) d.rows.forEach(function (r, k) { if (r.mean !== d.pts[k][1]) out += '<circle class="true" cx="' + gx(r.side) + '" cy="' + n2(gy(r.mean)) + '" r="9" fill="none" stroke="' + RED + '" stroke-width="3.5" stroke-dasharray="5 4"/>'; });
    return { svg: out + S.t(94, 268, 'dọc: giây', 'up: seconds', { size: 22, weight: 700, fill: GREY }) + S.t(290, 268, 'ngang: cm', 'across: cm', { size: 22, weight: 700, fill: GREY }), h: 300 };
  }
  function drawDraft(S, d, open) { return d.pts ? drawGraph(S, d, open) : drawRows(S, d, open); }

  var AGAIN = { vi: ' Con làm đúng một câu mới rồi mới quay lại câu này.', en: ' Get a new one right before coming back to this one.' };
  var REOPEN = { vi: ' Các câu còn lại đã mở lại, con được thử lần nữa.', en: ' All the remaining ones are open again for another try.' };
  var FREED = { vi: ' Câu làm sai lúc trước đã mở lại.', en: ' The one you missed is open again.' };
  var LOCKED = { vi: 'Câu này đang để sau. Con làm đúng một câu mới đã.', en: 'This one is waiting. Get a new one right first.' };
  var USED = { vi: 'Câu này đã hiện kết quả rồi. Con chọn câu khác nhé.', en: 'This one already shows its result. Pick another one.' };
  function join(a, b) { return b ? { vi: a.vi + b.vi, en: a.en + b.en } : a; }
  function dec(v) { var s = v.toFixed(1); return { vi: s.replace('.', ','), en: s }; }

  function reportOrderWidget(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg;
    KL.ui.addStyle('p9-lab-report-w', '.p9lr .kl-svg{max-width:480px;display:block;margin:.6rem auto}.p9lr .wk-seg button{min-height:46px;min-width:46px}.p9lr .wk-group{margin-top:.6rem}.p9lr .p9lr-ask{margin-top:.6rem;font-weight:700}' +
      '.p9lr table{border-collapse:collapse;margin:.5rem auto}.p9lr th,.p9lr td{border:1.5px solid #94a3b8;padding:.35rem .55rem;text-align:center}');
    var st = GAMES.map(function (g) { return { at: 0, pick: null, open: false, note: null, book: marks(g.list.map(function (c) { return c.id; })) }; }), mode = 0;
    var redraw = [], said = {}, wrap = h('div.p9lr');
    container.appendChild(wrap);
    function now() { return st[mode]; }
    function item() { return GAMES[mode].list[now().at]; }
    function say(box, key, text) { if (said[key] !== text.vi) { clear(box).appendChild(bi(text)); said[key] = text.vi; } }
    /** A labelled group of buttons, made once; look(value) is read again after each press. */
    function seg(role, text, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v);
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== o.label.vi) { clear(b.el).appendChild(bi(o.label)); b.was = o.label.vi; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(text)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))]);
    }
    function guess(i) {
      var s = now(), c = item(), right = i === c.answer, res;
      if (s.book.ok[c.id] || s.book.lock[c.id]) { s.note = USED; return; }
      res = s.book.guess(c.id, right);
      s.pick = i; s.open = true;
      s.note = right ? join(join({ vi: 'Đúng. ', en: 'Right. ' }, c.why), res.freed ? FREED : null) : join(join({ vi: 'Chưa đúng. ', en: 'Not yet. ' }, c.why), res.reopened ? REOPEN : AGAIN);
      if (s.book.count() >= NEED) ctx.done(GAMES[mode].task);
    }
    function label(i) { var c = item(); return mode === 0 ? byId(c.opts[i]) : c.opts[i]; }

    var ask = h('div.p9lr-ask', { 'data-role': 'ask' }), msg = h('div.wk-msg', { 'data-role': 'msg', 'aria-live': 'polite' }), grid = h('div', { 'data-role': 'grid' });
    var pic = S.create(400, 264, { alt: { vi: 'Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', en: 'Picture of the chosen case. The result appears only after your guess.' } });
    pic.setAttribute('data-role', 'picture');
    wrap.appendChild(seg('mode', { vi: 'Con làm phần nào?', en: 'Which part?' }, [0, 1], function (v) { return { pressed: mode === v, label: GAMES[v].name }; }, function (v) { mode = v; }));
    wrap.appendChild(seg('case', { vi: 'Con chọn một câu', en: 'Pick a case' }, [0, 1, 2, 3, 4, 5], function (i) {
      var id = GAMES[mode].list[i].id, b = now().book, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '', t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
      return { pressed: now().at === i, mark: m, label: { vi: t, en: t } };
    }, function (i) {
      var s = now();
      if (s.book.lock[GAMES[mode].list[i].id]) { s.note = LOCKED; return; }
      s.at = i; s.pick = null; s.open = false; s.note = null;
    }));
    wrap.appendChild(ask); wrap.appendChild(grid); wrap.appendChild(pic);
    wrap.appendChild(seg('pick', { vi: 'Con đoán rồi bấm một ô', en: 'Make your guess and press one' }, [0, 1, 2], function (i) { return { pressed: now().pick === i, label: label(i) }; }, guess));
    wrap.appendChild(msg);

    function cell(tag, text) { return h(tag, null, [bi(text)]); }
    function table(d) {
      var head = d.pts ? [q('Cạnh dù', 'Width'), q('Trung bình', 'Mean')] : [q('Cạnh dù', 'Width'), q('Thả từ', 'Height'), q('Lần 1', 'Trial 1'), q('Lần 2', 'Trial 2'), q('Lần 3', 'Trial 3')];
      return h('table', null, [h('thead', null, [h('tr', null, head.map(function (t) { return cell('th', t); }))]), h('tbody', null, d.rows.map(function (r) {
        return h('tr', null, (d.pts ? [q(r.side + ' cm'), dec(r.mean)] : [q(r.side + ' cm'), q(r.high + ' m')].concat(r.t.map(dec))).map(function (t) { return cell('td', t); }));
      }))]);
    }
    var shown = '';
    function render() {
      var c = item(), s = now(), key = mode + c.id, d;
      redraw.forEach(function (f) { f(); });
      grid.hidden = mode === 0;
      if (shown !== key) { clear(grid); if (mode === 1) grid.appendChild(table(c)); shown = key; }
      if (mode === 0) { pic.setAttribute('viewBox', '0 0 400 264'); pic.innerHTML = drawPage(S, s.open ? SECTIONS.filter(function (x) { return x.id === c.opts[c.answer]; })[0].id : ''); }
      else { d = drawDraft(S, c, s.open); pic.setAttribute('viewBox', '0 0 400 ' + d.h); pic.innerHTML = d.svg; }
      say(ask, 'ask', mode === 0 ? c.text : c.ask);
      say(msg, 'msg', s.note || { vi: 'Đã đúng ' + s.book.count() + ' câu. Kết quả hiện ra sau khi con đoán.', en: 'Right so far: ' + s.book.count() + '. The result appears after your guess.' });
    }
    render();
  }

  function byId(id) { return SECTIONS.filter(function (s) { return s.id === id; })[0]; }

  reportOrderWidget.model = {
    reportOrder: reportOrder, evaluateOrder: evaluateOrder, swapOrder: swapOrder, DEFAULT_SHUFFLED: DEFAULT_SHUFFLED.slice(),
    mean: mean, round1: round1, marks: marks, LINES: LINES, DRAFTS: DRAFTS, GAMES: GAMES, NEED: NEED
  };

  KL.registerWidget('p9-lab-report/report-order', reportOrderWidget);
})(typeof window === 'undefined' ? globalThis : window);
