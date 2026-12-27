/* Widget for m9-system-problems: from words to equations. Guess first, then see the row of the table.
 * Game 1 (row): one sentence -> one equation. Game 2 (pair): one story -> two equations, checked together.
 * Only the first guess of each case counts. All stories and numbers are made up; sol = the solution, checked in the test. */
(function (root) {
  'use strict';
  var KL = root.KL;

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

  function q(vi, en) { return { vi: vi, en: en }; }
  /** a formula: the decimal comma of Vietnamese becomes a point in English */
  function f(s) { return { vi: s, en: s.replace(/(\d),(\d)/g, '$1.$2') }; }
  var X = q('Tốc độ', 'Speed'), H = q('Số giờ', 'Hours'), KM = q('Số km', 'Distance'), BOTH = q('Cả hai', 'Both');

  /* ---------- game 1: which equation says this sentence? right = index in eqs ---------- */
  var ROWS = [
    { id: 'trees', name: q('Trồng cây', 'Trees'), right: 1, sol: [100, 300],
      story: q('x, y là số cây hai xóm trồng năm ngoái. Năm nay xóm Trên trồng thêm 30%, xóm Dưới trồng ít đi 20%, cả hai được 370 cây.',
        'x and y are the trees two hamlets planted last year. This year Upper plants 30% more, Lower 20% fewer, 370 trees in all.'),
      eqs: ['0,3x + 0,2y = 370', '1,3x + 0,8y = 370', '1,3x + 1,2y = 370'],
      row: { heads: [q('Xóm Trên', 'Upper'), q('Xóm Dưới', 'Lower'), BOTH], cells: ['1,3x', '0,8y', '370'] },
      why: q('Thêm 30% thì có 130% của x. Ít đi 20% thì còn 80% của y.', '30% more makes 130% of x. 20% fewer leaves 80% of y.') },
    { id: 'print', name: q('Máy in', 'Printers'), right: 0, sol: [8, 6],
      story: q('Máy A in một mình thì xong sau x giờ, máy B sau y giờ. Hôm nay máy A chạy 4 giờ, máy B chạy 3 giờ thì in xong.',
        'Alone, printer A finishes in x hours and printer B in y hours. Today A runs 4 hours, B runs 3 hours, and the job is done.'),
      eqs: ['4/x + 3/y = 1', 'x/4 + y/3 = 1', '4x + 3y = 1'],
      row: { heads: [q('Máy A', 'Printer A'), q('Máy B', 'Printer B'), BOTH], cells: ['4/x', '3/y', '1'] },
      why: q('Mỗi giờ máy A in được 1/x công việc, nên 4 giờ được 4/x. Cả công việc là 1.', 'Each hour A does 1/x of the job, so 4 hours do 4/x. The whole job is 1.') },
    { id: 'swap', name: q('Đổi chữ số', 'Digits'), right: 0, sol: [2, 7],
      story: q('Một số có chữ số hàng chục là x, hàng đơn vị là y. Đổi chỗ hai chữ số thì được số mới lớn hơn số cũ 45.',
        'A number has tens digit x and units digit y. Swapping the digits gives a new number 45 more than the old one.'),
      eqs: ['(10y + x) − (10x + y) = 45', 'yx − xy = 45', '(10x + y) − (10y + x) = 45'],
      row: { heads: [q('Số mới', 'New'), q('Số cũ', 'Old'), q('Hơn', 'More by')], cells: ['10y + x', '10x + y', '45'] },
      why: q('Số mới có y chục và x đơn vị. Số mới lớn hơn nên nó đứng trước dấu trừ.', 'The new number has y tens and x units. It is the larger one, so it comes before the minus sign.') },
    { id: 'boat', name: q('Ngược dòng', 'Upstream'), right: 2, sol: [16, 2],
      story: q('Khi nước lặng, ca nô chạy x km/h. Nước chảy y km/h. Ca nô chạy ngược dòng 3 giờ được 42 km.',
        'In still water a motorboat does x km/h. The current is y km/h. Going upstream for 3 hours, it covers 42 km.'),
      eqs: ['3(x + y) = 42', '3x − y = 42', '3(x − y) = 42'],
      row: { heads: [X, H, KM], cells: ['x − y', '3', '42'] },
      why: q('Giờ nào nước cũng cản y km, không phải chỉ một lần. Tốc độ là x − y, nhân với 3 giờ.', 'The current takes away y km every hour, not just once. The speed is x − y, times 3 hours.') },
    { id: 'hill', name: q('Leo dốc', 'Hill'), right: 2, sol: [6, 9],
      story: q('Đường đến trường có x km lên dốc và y km xuống dốc. Con đạp xe lên dốc 4 km/h, xuống dốc 6 km/h, hết 3 giờ.',
        'A bike route has x km uphill and y km downhill. You ride 4 km/h uphill and 6 km/h downhill, 3 hours in all.'),
      eqs: ['4x + 6y = 3', '(x + y)/10 = 3', 'x/4 + y/6 = 3'],
      row: { heads: [q('Lên dốc', 'Uphill'), q('Xuống', 'Downhill'), H], cells: ['x/4', 'y/6', '3'] },
      why: q('Số giờ bằng số km chia cho tốc độ. Mỗi đoạn một tốc độ nên phải tính riêng rồi cộng.', 'Hours are km divided by speed. Each part has its own speed, so work them out separately and add.') },
    { id: 'marble', name: q('Cho bi', 'Marbles'), right: 1, sol: [50, 30],
      story: q('Hoa có x viên bi, Tú có y viên. Hoa cho Tú 10 viên thì hai bạn có số bi bằng nhau.',
        'Hoa has x marbles and Tu has y. When Hoa gives Tu 10 marbles, they have the same number.'),
      eqs: ['x − 10 = y', 'x − 10 = y + 10', 'x = y + 10'],
      row: { heads: [q('Bạn Hoa', 'Hoa'), q('Bạn Tú', 'Tu'), q('So sánh', 'Compare')], cells: ['x − 10', 'y + 10', q('bằng', 'equal')] },
      why: q('Hoa bớt đi 10 viên, còn Tú nhận thêm đúng 10 viên ấy. Cả hai bên cùng đổi.', 'Hoa loses 10 marbles and Tu receives those same 10. Both sides change.') }
  ];

  /* ---------- game 2: pick both equations, then check ---------- */
  var PAIRS = [
    { id: 'chairs', name: q('Đóng ghế', 'Chairs'), right: [2, 0], sol: [500, 300],
      story: q('Quý trước hai xưởng đóng được 800 ghế. Quý này xưởng A tăng 15%, xưởng B tăng 5%, cả hai được 890 ghế. Gọi x, y là số ghế quý trước.',
        'Last quarter two workshops made 800 chairs. This quarter A makes 15% more, B 5% more, 890 in all. Let x, y be last quarter’s chairs.'),
      eqs: [['x + y = 890', '1,15x + y = 800', 'x + y = 800'], ['1,15x + 1,05y = 890', '0,15x + 0,05y = 890', '1,2(x + y) = 890']],
      rows: [{ heads: [q('Xưởng A', 'Shop A'), q('Xưởng B', 'Shop B'), BOTH], cells: ['x', 'y', '800'] }, { heads: [q('Xưởng A', 'Shop A'), q('Xưởng B', 'Shop B'), BOTH], cells: ['1,15x', '1,05y', '890'] }],
      why: q('x, y là số quý trước nên cộng lại được 800. Quý này là 115% của x và 105% của y.', 'x and y are last quarter’s, so they add up to 800. This quarter is 115% of x and 105% of y.') },
    { id: 'pumps', name: q('Bơm hồ', 'Pumps'), right: [1, 2], sol: [12, 24],
      story: q('Hai máy cùng bơm thì 8 giờ đầy hồ. Nếu máy A bơm 3 giờ, máy B bơm 6 giờ thì được 1/2 hồ. Bơm một mình, máy A hết x giờ, máy B hết y giờ.',
        'Two pumps together fill a pond in 8 hours. If A runs 3 hours and B runs 6 hours, 1/2 of it is filled. Alone, A needs x hours and B needs y hours.'),
      eqs: [['x + y = 8', '1/x + 1/y = 1/8', '1/x + 1/y = 8'], ['3x + 6y = 1/2', 'x/3 + y/6 = 1/2', '3/x + 6/y = 1/2']],
      rows: [{ heads: [q('Máy A', 'Pump A'), q('Máy B', 'Pump B'), BOTH], cells: ['1/x', '1/y', '1/8'] }, { heads: [q('Máy A', 'Pump A'), q('Máy B', 'Pump B'), BOTH], cells: ['3/x', '6/y', '1/2'] }],
      why: q('Dòng một nói về một giờ, hai máy được 1/8 hồ. Dòng hai cộng phần của 3 giờ và 6 giờ.', 'Row one is about one hour: 1/8 of the pond. Row two adds the parts done in 3 hours and 6 hours.') },
    { id: 'digits', name: q('Tìm số', 'Number'), right: [0, 2], sol: [7, 4],
      story: q('Một số có hai chữ số x (chục) và y (đơn vị). Hai chữ số cộng lại được 11. Đổi chỗ chúng thì số mới nhỏ hơn số cũ 27.',
        'A number has the digits x (tens) and y (units). The digits add up to 11. Swapping them makes the new number 27 less than the old one.'),
      eqs: [['x + y = 11', '10x + y = 11', 'xy = 11'], ['(10y + x) − (10x + y) = 27', 'x − y = 27', '(10x + y) − (10y + x) = 27']],
      rows: [{ heads: [q('Chục', 'Tens'), q('Đơn vị', 'Units'), q('Tổng', 'Sum')], cells: ['x', 'y', '11'] }, { heads: [q('Số cũ', 'Old'), q('Số mới', 'New'), q('Hơn', 'More by')], cells: ['10x + y', '10y + x', '27'] }],
      why: q('Câu đầu cộng hai chữ số. Câu sau so hai số, mỗi số gồm phần chục và phần đơn vị.', 'The first sentence adds two digits. The second compares two numbers, each made of tens and units.') },
    { id: 'river', name: q('Đi sông', 'River'), right: [0, 1], sol: [22, 4],
      story: q('Tàu đi xuôi dòng 2 giờ được 52 km, đi ngược dòng 3 giờ được 54 km. Khi nước lặng tàu chạy x km/h, nước chảy y km/h.',
        'A boat covers 52 km downstream in 2 hours and 54 km upstream in 3 hours. It does x km/h in still water; the current is y km/h.'),
      eqs: [['2(x + y) = 52', '2x + y = 52', '2(x − y) = 52'], ['3(x + y) = 54', '3(x − y) = 54', '3x − y = 54']],
      rows: [{ heads: [X, H, KM], cells: ['x + y', '2', '52'] }, { heads: [X, H, KM], cells: ['x − y', '3', '54'] }],
      why: q('Mỗi dòng là tốc độ nhân số giờ. Xuôi thì nước đẩy, ngược thì nước cản.', 'Each row is speed times hours. The current helps one way and holds the boat back the other way.') },
    { id: 'yard', name: q('Sân chơi', 'Yard'), right: [0, 1], sol: [14, 8],
      story: q('Sân hình chữ nhật dài x mét, rộng y mét, chu vi 44 m. Hai lần chiều dài hơn ba lần chiều rộng 4 m.',
        'A rectangular yard is x metres long and y metres wide. Its perimeter is 44 m. Twice the length is 4 m more than three times the width.'),
      eqs: [['2(x + y) = 44', 'x + y = 44', 'xy = 44'], ['2x + 4 = 3y', '2x − 3y = 4', '3x − 2y = 4']],
      rows: [{ heads: [q('2 · dài', '2 lengths'), q('2 · rộng', '2 widths'), q('Chu vi', 'Around')], cells: ['2x', '2y', '44'] }, { heads: [q('2 · dài', '2 lengths'), q('3 · rộng', '3 widths'), q('Hơn', 'More by')], cells: ['2x', '3y', '4'] }],
      why: q('Đi hết một vòng là hai chiều dài và hai chiều rộng. Số lớn trừ số bé thì được phần hơn.', 'Once around is two lengths and two widths. Larger minus smaller gives how much more.') }
  ];
  var NEED = { row: 4, pair: 3 };

  /* ---------- pictures ---------- */
  var INK = '#1e293b', BLUE = '#1d4ed8', RED = '#b91c1c', W = 126;
  function text(x, y, b, size, fill) { return KL.svg.t(x, y, b.vi, b.en, { size: size || 22, weight: 700, fill: fill || INK }); }
  /** a number the story itself gives is no secret; everything else stays "?" until the guess */
  function given(c, story) { return typeof c === 'string' && /^[\d/]+$/.test(c) && story.vi.split(/[^\d/]+/).indexOf(c) >= 0; }
  /** one row of the table with its heads */
  function strip(y, r, open, story) {
    return r.heads.map(function (head, i) {
      var x = 7 + i * 130, c = r.cells[i], shown = open || given(c, story), v = !shown ? f('?') : typeof c === 'string' ? f(c) : c;
      return '<rect x="' + x + '" y="' + y + '" width="' + W + '" height="56" rx="8" fill="#dbeafe" stroke="#64748b" stroke-width="2"/>' + text(x + W / 2, y + 24, head) +
        '<rect class="cell" x="' + x + '" y="' + (y + 60) + '" width="' + W + '" height="58" rx="8" fill="#ffffff" stroke="#64748b" stroke-width="2"/>' + text(x + W / 2, y + 86, v, 23, shown ? BLUE : RED);
    }).join('');
  }
  function drawRow(c, open) { return '<rect width="400" height="134" rx="16" fill="#f8fafc"/>' + strip(8, c.row, open, c.story); }
  function drawPair(c, open) { return '<rect width="400" height="264" rx="16" fill="#f8fafc"/>' + strip(8, c.rows[0], open, c.story) + strip(138, c.rows[1], open, c.story); }

  var GAMES = {
    row: { task: 'row', list: ROWS, height: 134, tab: q('Một câu, một phương trình', 'One sentence, one equation'), draw: drawRow, eqs: function (c) { return [c.eqs]; }, right: function (c) { return [c.right]; },
      slots: [q('Phương trình nào nói đúng câu này?', 'Which equation says this?')],
      alt: q('Một dòng bảng ba ô. Hai ô còn dấu hỏi, đoán xong mới hiện.', 'One table row with three cells. Two show a question mark until you guess.') },
    pair: { task: 'pair', list: PAIRS, height: 264, tab: q('Ghép đủ hệ', 'Build the system'), draw: drawPair, eqs: function (c) { return c.eqs; }, right: function (c) { return c.right; },
      slots: [q('Phương trình thứ nhất', 'First equation'), q('Phương trình thứ hai', 'Second equation')],
      alt: q('Hai dòng bảng, mỗi dòng ba ô. Các ô còn dấu hỏi, kiểm tra xong mới hiện.', 'Two table rows of three cells. Some show a question mark until you check.') }
  };

  function wordsLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg;
    KL.ui.addStyle('m9-system-problems-w', '.m9sy .kl-svg{max-width:460px;display:block;margin:.6rem auto}.m9sy .wk-seg{flex-wrap:wrap}.m9sy .wk-seg button,.m9sy .go{min-height:46px;min-width:48px}.m9sy .wk-group{margin-top:.6rem}');
    var wrap = h('div.m9sy'), redraw = [], mode = 'row';
    host.appendChild(wrap);

    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v);
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== o.label.vi) { clear(b.el).appendChild(bi(o.label)); b.was = o.label.vi; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))]);
    }

    wrap.appendChild(seg('mode', q('Con chơi trò nào?', 'Which game?'), ['row', 'pair'], function (v) { return { pressed: mode === v, label: GAMES[v].tab }; }, function (v) { mode = v; }));

    Object.keys(GAMES).forEach(function (key) {
      var g = GAMES[key], two = g.slots.length > 1, st = { at: 0, picks: [], seen: null, note: null }, b = marks(g.list.map(function (c) { return c.id; }));
      function now() { return g.list[st.at]; }
      var WAIT = q('Chuyện này đang để sau. Con làm đúng một chuyện mới đã.', 'This one is waiting. Get a new one right first.');
      function answer(c) {
        var e = g.eqs(c).map(function (list, i) { return f(list[g.right(c)[i]]); }), s = q(' Giải ra x = ' + c.sol[0] + ', y = ' + c.sol[1] + '.', ' The solution is x = ' + c.sol[0] + ', y = ' + c.sol[1] + '.');
        return q(e.map(function (v) { return v.vi; }).join(' và ') + '. ' + c.why.vi + (two ? s.vi : ''), e.map(function (v) { return v.en; }).join(' and ') + '. ' + c.why.en + (two ? s.en : ''));
      }
      function submit() {
        var c = now(), right = g.right(c), good, res, a, tail;
        if (b.lock[c.id]) { st.note = WAIT; return; }
        if (b.ok[c.id]) { st.note = q('Chuyện này con đã làm đúng. Con chọn chuyện khác nhé.', 'You already have this one. Pick another.'); return; }
        if (st.picks.filter(function (v) { return v != null; }).length < right.length) { st.note = q('Con chọn đủ cả hai phương trình rồi mới kiểm tra.', 'Pick both equations before you check.'); return; }
        good = right.every(function (v, i) { return st.picks[i] === v; });
        res = b.guess(c.id, good); st.seen = c.id; a = answer(c);
        tail = good ? (res.freed ? q(' Chuyện sai lúc trước đã mở lại.', ' The one you missed is open again.') : q('', ''))
          : res.reopened ? q(' Con được thử lại các chuyện còn lại.', ' You can try the remaining ones again.') : q(' Con làm đúng một chuyện mới rồi quay lại chuyện này.', ' Get a new one right, then come back to this one.');
        st.note = q((good ? 'Đúng. ' : 'Chưa đúng. ') + a.vi + tail.vi, (good ? 'Right. ' : 'Not yet. ') + a.en + tail.en);
        if (b.count() >= NEED[key]) ctx.done(g.task);
      }
      var pic = S.create(400, g.height, { alt: g.alt });
      pic.setAttribute('data-role', 'picture');
      var ask = h('div.wk-readout', { 'data-role': 'ask-' + key }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg-' + key });
      var kids = [
        seg(key + '-case', q('Con chọn chuyện', 'Pick a story'), g.list.map(function (_, i) { return i; }), function (i) {
          var id = g.list[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '', t = m === 'ok' ? ' ✓' : m ? ' ✗' : '', n = g.list[i].name;
          return { pressed: st.at === i, mark: m, label: q(n.vi + t, n.en + t) };
        }, function (i) {
          st.at = i; st.picks = []; st.note = null; st.seen = null;
          if (b.ok[now().id]) { st.seen = now().id; st.picks = g.right(now()).slice(); st.note = answer(now()); }
          if (b.lock[now().id]) st.note = WAIT;
        }), ask, pic];
      g.slots.forEach(function (label, s) {
        kids.push(seg(key + '-pick' + (two ? s + 1 : ''), label, [0, 1, 2], function (i) { return { pressed: st.picks[s] === i, label: f(g.eqs(now())[s][i]) }; }, function (i) {
          if (st.seen === now().id) { st.note = b.ok[now().id] ? q('Chuyện này con đã làm đúng. Con chọn chuyện khác nhé.', 'You already have this one. Pick another.') : b.lock[now().id] ? WAIT : q('Con bấm lại vào tên chuyện để thử lại từ đầu.', 'Press the story name again to start it afresh.'); return; }
          if (b.lock[now().id]) { st.note = WAIT; return; }
          st.picks[s] = i; if (!two) submit();
        }));
      });
      if (two) kids.push(h('div.wk-group', { 'data-role': key + '-go' }, [h('button.btn.go', { type: 'button', 'data-value': 'go', onclick: function () { if (st.seen !== now().id) submit(); render(); } }, [bi(q('Kiểm tra', 'Check'))])]));
      kids.push(msg);
      var panel = h('div', { 'data-role': 'panel-' + key }, kids);
      wrap.appendChild(panel);
      var was = '';
      redraw.push(function () {
        var c = now();
        panel.hidden = mode !== key;
        pic.innerHTML = g.draw(c, st.seen === c.id);
        if (was !== c.id) { clear(ask).appendChild(bi(c.story)); was = c.id; }
        clear(msg).appendChild(bi(st.note || q('Chọn trước, rồi bảng mới hiện. Đã đúng ' + b.count() + ' chuyện.', 'Choose first, then the table fills in. Right so far: ' + b.count() + '.')));
      });
    });
    function render() { redraw.forEach(function (r) { r(); }); }
    render();
    return { destroy: function () {} };
  }

  wordsLab.model = { marks: marks, ROWS: ROWS, PAIRS: PAIRS, NEED: NEED, f: f };
  KL.registerWidget('m9-system-problems/words-lab', wordsLab);
})(typeof window !== 'undefined' ? window : globalThis);
