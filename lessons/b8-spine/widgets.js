/* Widget for b8-spine: (1) does bone get denser or more porous when so much is built and so much removed, (2) what can a study tell us.
 * Every guess comes before its result; only the first guess of a case counts. All studies here are made up. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function q(vi, en) { return { vi: vi, en: en }; }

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

  var LABELS = {
    up: q('Đặc lên', 'Denser'), same: q('Như cũ', 'The same'), down: q('Xốp đi', 'More porous'),
    yes: q('Nghiêng về có', 'Points to yes'), no: q('Nghiêng về không', 'Points to no'), cant: q('Không trả lời được', 'Cannot tell')
  };
  /* build, remove: parts of bone in one year */
  var BUILD = [
    { id: 'b1', build: 14, remove: 9, opts: ['up', 'same', 'down'], answer: 0, ask: q('Một bạn đang lớn: mỗi năm đắp 14 phần, lấy đi 9 phần. Xương thế nào?', 'A growing child: each year 14 parts are built and 9 removed. What happens to the bone?'), why: q('Đắp nhiều hơn lấy nên xương dày thêm.', 'More is built than removed, so the bone gets thicker.') },
    { id: 'b2', build: 9, remove: 9, opts: ['up', 'down', 'same'], answer: 2, ask: q('Một người lớn khoẻ mạnh: mỗi năm đắp 9 phần, lấy đi 9 phần. Xương thế nào?', 'A healthy adult: each year 9 parts are built and 9 removed. What happens to the bone?'), why: q('Lượng xương không đổi, nhưng xương vẫn được thay mới đều đều.', 'The amount stays equal, yet the bone is still being renewed.') },
    { id: 'b3', build: 6, remove: 8, opts: ['same', 'up', 'down'], answer: 2, ask: q('Một cụ già: mỗi năm vẫn đắp được 6 phần, lấy đi 8 phần. Xương thế nào?', 'An old person: each year 6 parts are still built and 8 removed. What happens to the bone?'), why: q('Vẫn có đắp, nhưng không bù kịp phần bị lấy đi.', 'Building goes on, but it cannot make up for what is removed.') },
    { id: 'b4', build: 8, remove: 11, opts: ['same', 'down', 'up'], answer: 1, ask: q('Trước đây một người đắp 8 phần, lấy 8 phần. Nay vẫn đắp 8 phần nhưng lấy tới 11 phần. Xương thế nào?', 'A person used to build 8 parts and remove 8. Now 8 are still built but 11 are removed. What happens to the bone?'), why: q('Đắp không giảm mà xương vẫn mất, vì phần lấy đi tăng lên.', 'Building has not dropped, but bone is lost because more is removed.') },
    { id: 'b5', build: 5, remove: 3, opts: ['down', 'up', 'same'], answer: 1, ask: q('Một người đắp và lấy đều chậm: mỗi năm đắp 5 phần, lấy đi 3 phần. Xương thế nào?', 'In this person both jobs are slow: each year 5 parts are built and 3 removed. What happens to the bone?'), why: q('Chậm hay nhanh không quan trọng. Phần đắp vẫn nhiều hơn phần lấy.', 'Fast or slow does not matter. More is still built than removed.') },
    { id: 'b6', build: 13, remove: 13, opts: ['same', 'down', 'up'], answer: 0, ask: q('Một người đắp và lấy đều nhanh: mỗi năm đắp 13 phần, lấy đi 13 phần. Xương thế nào?', 'In this person both jobs are fast: each year 13 parts are built and 13 removed. What happens to the bone?'), why: q('Đắp nhiều nhưng lấy cũng nhiều đúng bằng thế.', 'A lot is built, but exactly as much is removed.') }
  ];
  /* about: what the question asks, 'curve' or 'sore'; what: the thing that was counted. No made-up case may point to bags curving spines.
   * heavy, light: how many of each 1 000 pupils (null = that group was not studied) */
  var STUDY = [
    { id: 's1', what: 'curve', about: 'curve', heavy: 31, light: 30, opts: ['yes', 'no', 'cant'], answer: 1, ask: q('Câu hỏi: cặp nặng có làm cột sống cong lâu dài không? Hai nhóm, mỗi nhóm 1 000 bạn lưng còn thẳng. Sau ba năm, nhóm cặp nặng có 31 bạn cong, nhóm cặp nhẹ có 30 bạn. Nghiên cứu nghiêng về đâu?', 'Question: do heavy bags curve the spine for good? Two groups of 1,000 pupils start with straight backs. Three years later, 31 with heavy bags and 30 with light bags have a curve. Which way does the study point?'), why: q('Hai nhóm gần như bằng nhau. Mang nặng không làm thêm bạn bị cong.', 'The groups are almost equal. Heavy bags did not add more curves.') },
    { id: 's2', what: 'sore', about: 'sore', heavy: 360, light: 120, opts: ['yes', 'no', 'cant'], answer: 0, ask: q('Câu hỏi: cặp nặng có làm nhiều bạn ê vai hơn không? Hai nhóm giống nhau, mỗi nhóm 1 000 bạn vai chưa ê, được hỏi mỗi tuần trong ba tháng. Nhóm cặp nặng có 360 bạn ê vai, nhóm cặp nhẹ có 120 bạn. Nghiên cứu nghiêng về đâu?', 'Question: do heavy bags give more pupils sore shoulders? Two similar groups of 1,000 pupils, none sore at first, were asked every week for three months. 360 with heavy bags and 120 with light bags got sore shoulders. Which way does the study point?'), why: q('Hai nhóm giống nhau, được hỏi như nhau. Nhóm cặp nặng có nhiều bạn ê vai hơn hẳn.', 'The groups were alike and were asked the same way. Far more pupils with heavy bags got sore.') },
    { id: 's3', what: 'curve', about: 'curve', heavy: 30, light: null, opts: ['cant', 'yes', 'no'], answer: 0, ask: q('Câu hỏi: cặp nặng có làm cột sống cong lâu dài không? Người ta chỉ khám 1 000 bạn đeo cặp nặng và thấy 30 bạn bị cong. Không ai khám các bạn đeo cặp nhẹ. Nghiên cứu nghiêng về đâu?', 'Question: do heavy bags curve the spine for good? Only 1,000 pupils with heavy bags were checked, and 30 had a curve. Nobody checked pupils with light bags. Which way does the study point?'), why: q('Không có nhóm để so sánh. Biết đâu nhóm cặp nhẹ cũng có chừng ấy bạn.', 'There is no group to compare with. Light bags might give just as many.') },
    { id: 's4', what: 'sore', about: 'curve', heavy: 400, light: 150, opts: ['no', 'yes', 'cant'], answer: 2, ask: q('Câu hỏi: cặp nặng có làm cột sống cong lâu dài không? Hai nhóm, mỗi nhóm 1 000 bạn, chỉ được hỏi vai có ê không. Nhóm cặp nặng có 400 bạn ê vai, nhóm cặp nhẹ có 150 bạn. Nghiên cứu nghiêng về đâu?', 'Question: do heavy bags curve the spine for good? Two groups of 1,000 pupils were asked only about sore shoulders: 400 with heavy bags and 150 with light bags had them. Which way does the study point?'), why: q('Nghiên cứu này đo chuyện ê vai. Không ai xem cột sống có cong không.', 'This study measured sore shoulders. Nobody looked for curves.') },
    { id: 's5', what: 'curve', about: 'curve', heavy: 40, light: 40, opts: ['yes', 'cant', 'no'], answer: 2, ask: q('Câu hỏi: cặp nặng có làm cột sống cong lâu dài không? Theo dõi lâu hơn, năm năm liền, mỗi nhóm 1 000 bạn lưng còn thẳng. Nhóm nào cũng có 40 bạn bị cong. Nghiên cứu nghiêng về đâu?', 'Question: do heavy bags curve the spine for good? A longer study: five years, two groups of 1,000 pupils with straight backs. Each group ends with 40 curves. Which way does the study point?'), why: q('Cặp nặng hay nhẹ thì số bạn bị cong vẫn như nhau.', 'Heavy or light, the number of curves is equal.') },
    { id: 's6', what: 'sore', about: 'sore', heavy: 280, light: 70, opts: ['no', 'yes', 'cant'], answer: 1, ask: q('Câu hỏi: đổi sang cặp nhẹ có bớt ê vai không? Chỉ một nhóm 1 000 bạn. Ai cũng đeo cặp nặng một tháng, cặp nhẹ một tháng, một nửa đeo cặp nhẹ trước. Tháng cặp nặng có 280 bạn ê vai, tháng cặp nhẹ có 70 bạn. Nghiên cứu nghiêng về đâu?', 'Question: does changing to a light bag mean fewer sore shoulders? There is just one group of 1,000 pupils. Each has a heavy bag for one month and a light bag for another; half start with the light one. 280 with heavy bags and 70 with light bags had sore shoulders. Which way does the study point?'), why: q('Chỉ có một nhóm mà vẫn so sánh được, vì mỗi bạn được so với chính mình. Tháng cặp nhẹ ít bạn ê vai hơn hẳn.', 'One group is enough here, because each pupil is compared with themselves. Far fewer were sore in the light-bag month.') }
  ];
  var GAMES = [
    { id: 'build', task: 'b8sp-t1', name: q('Đắp và lấy', 'Build and remove'), rule: q('Mỗi viên gạch là một phần xương trong một năm. Con so số gạch đắp vào với số gạch lấy đi. Số ở đây là giả sử.', 'Each brick is one part of bone in one year. Compare bricks built with bricks removed. The numbers are made up.'), cases: BUILD },
    { id: 'study', task: 'b8sp-t2', name: q('Đọc nghiên cứu', 'Read a study'), rule: q('Có câu hỏi về cột sống cong, có câu hỏi về ê vai. Con đọc kĩ câu hỏi trước. Các nghiên cứu này đều do app tưởng tượng ra để con tập đọc số liệu.', 'Some questions are about curved spines, some about sore shoulders. Read the question first. All these studies are made up so you can practise reading data.'), cases: STUDY }
  ];
  var NEED = 4;

  var INK = '#0f172a', LINE = '#334155', RED = '#b91c1c', GREEN = '#166534', EDGE = '#92400e';
  function lab(x, y, vi, en, fill, anchor) { return KL.svg.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function n1(v) { return +v.toFixed(1); }
  function sample(x, y, size, w) {
    var s = '<rect class="bone" data-w="' + w + '" x="' + x + '" y="' + y + '" width="' + size + '" height="' + size + '" rx="9" fill="#fde9c8" stroke="' + EDGE + '" stroke-width="3"/>', c = size / 4;
    for (var i = 0; i < 4; i++) for (var j = 0; j < 4; j++) s += '<rect x="' + n1(x + i * c + w / 2) + '" y="' + n1(y + j * c + w / 2) + '" width="' + n1(c - w) + '" height="' + n1(c - w) + '" rx="3" fill="#7c2d12"/>';
    return s;
  }
  function bricks(x, y, n, fill, cls) { var s = ''; for (var i = 0; i < n; i++) s += '<rect class="' + cls + '" x="' + (x + 23 * (i % 7)) + '" y="' + (y + 18 * Math.floor(i / 7)) + '" width="19" height="13" rx="2" fill="' + fill + '" stroke="' + LINE + '" stroke-width="1.5"/>'; return s; }
  /** Wall thickness of the bone after some years: 8 at first, one step for each part gained or lost. */
  function wall(c) { return 8 + 1.2 * (c.build - c.remove); }
  function drawBuild(c, open) {
    var s = lab(98, 32, 'đắp vào', 'built', GREEN) + bricks(18, 62, c.build, '#86efac', 'in') + lab(98, 136, 'lấy đi', 'removed', RED) + bricks(18, 166, c.remove, '#fecaca', 'out') + '<path d="M187,20 V204" stroke="#cbd5e1" stroke-width="2"/>';
    s += sample(210, 48, 78, 8) + lab(249, 154, 'lúc đầu', 'at first');
    if (open) s += sample(308, 48, 78, n1(wall(c))); else s += '<rect x="308" y="48" width="78" height="78" rx="9" fill="#ffffff" stroke="#94a3b8" stroke-width="3" stroke-dasharray="7 5"/>' + lab(347, 95, '?', '?', '#64748b');
    return s + lab(347, 154, 'về sau', 'later');
  }
  function bag(x, y, k) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')"><path d="M14,8 Q14,-10 28,-10 Q42,-10 42,8" fill="none" stroke="' + EDGE + '" stroke-width="5"/><rect x="0" y="6" width="56" height="62" rx="10" fill="#f59e0b" stroke="' + EDGE + '" stroke-width="3"/><rect x="10" y="36" width="36" height="22" rx="5" fill="#fde68a" stroke="' + EDGE + '" stroke-width="2.5"/></g>'; }
  function drawStudy(c, open) {
    var max = Math.max(c.heavy, c.light || 0), s = '';
    [['heavy', 30, 1, 'cặp nặng', 'heavy'], ['light', 130, 0.6, 'cặp nhẹ', 'light']].forEach(function (g) {
      var v = c[g[0]], y = g[1], len = 210 * (v || 0) / max;
      s += bag(g[2] === 1 ? 32 : 44, y - 6 + (g[2] === 1 ? 0 : 14), g[2] === 1 ? 0.72 : 0.5) + lab(64, y + 64 + (g[2] === 1 ? 0 : -4), g[3], g[4]);
      if (v === null) s += '<rect x="124" y="' + y + '" width="210" height="34" rx="5" fill="#ffffff" stroke="#94a3b8" stroke-width="2.5" stroke-dasharray="7 5"/>' + lab(229, y + 25, 'không khám', 'not checked', '#475569').replace(/<text class="en"[^>]*>/, function (m) { return m.replace(/ y="[^"]*"/, ' y="' + (y + 56) + '"'); });
      else if (open) s += '<rect class="bar" data-v="' + v + '" x="124" y="' + y + '" width="' + n1(len) + '" height="34" rx="4" fill="' + (c.what === 'sore' ? '#fdba74' : '#c4b5fd') + '" stroke="' + LINE + '" stroke-width="2"/>' + lab(n1(124 + len + 12), y + 25, String(v), String(v), INK, 'start');
      else s += '<rect x="124" y="' + y + '" width="210" height="34" rx="5" fill="#ffffff" stroke="#94a3b8" stroke-width="2.5" stroke-dasharray="7 5"/>' + lab(229, y + 25, '?', '?', '#64748b');
    });
    return s;
  }
  function draw(c, open) { return '<rect width="400" height="230" rx="16" fill="#f8fafc"/>' + (c.build ? drawBuild(c, open) : drawStudy(c, open)); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-spine-w', '.b8sp .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8sp .wk-seg{flex-wrap:wrap}.b8sp .wk-seg button{min-height:46px;min-width:48px}.b8sp .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8sp'), redraw = [];
    container.appendChild(wrap);

    /** A labelled group of buttons, made once; look(value) is read again after each press. */
    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v), key = o.label.vi + '|' + o.label.en;
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== key) { clear(b.el).appendChild(bi(o.label)); b.was = key; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))]);
    }
    var pic = KL.svg.create(400, 230, { alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.') });
    pic.setAttribute('data-role', 'picture');
    var rule = h('div.wk-readout', { 'data-role': 'rule' });
    var say = h('div.wk-readout', { 'data-role': 'ask' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1], function (i) { return { pressed: st.game === i, label: GAMES[i].name }; }, function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Câu số', 'Case'), [0, 1, 2, 3, 4, 5], function (i) {
      var b = book[st.game], id = GAMES[st.game].cases[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '', t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
      return { pressed: st.at[st.game] === i, mark: m, label: q(t, t) };
    }, function (i) {
      var g = st.game, id = GAMES[g].cases[i].id;
      st.at[g] = i;
      st.shown[g] = book[g].ok[id] || book[g].lock[id] ? { id: id, old: true } : null;
    }));
    wrap.appendChild(rule);
    wrap.appendChild(say);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) {
      var s = st.shown[st.game];
      return { pressed: !!s && s.pick === i, label: LABELS[now().opts[i]] };
    }, function (i) {
      var g = st.game, c = now();
      if (st.shown[g]) { st.shown[g].late = true; return; }   // a result is on screen: choose a case first
      var right = i === c.answer;
      st.shown[g] = { id: c.id, pick: i, right: right, res: book[g].guess(c.id, right) };
      if (book[g].count() >= NEED) ctx.done(GAMES[g].task);
    }));
    wrap.appendChild(msg);

    function note() {
      var g = st.game, s = st.shown[g], n = book[g].count(), c = now();
      if (!s) return q('Đã đúng ' + n + ' trên ' + NEED + ' câu cần có.', 'Right so far: ' + n + ' of the ' + NEED + ' you need.');
      if (s.late) return q('Câu này đã hiện kết quả. Con chọn một câu khác nhé.', 'This one already shows its result. Pick another one.');
      if (s.old) return book[g].ok[s.id] ? join(q('Câu này con đã đoán đúng. ', 'You got this one right. '), c.why) : join(c.why, AGAIN);
      return join(join(s.right ? q('Đúng. ', 'Right. ') : q('Chưa đúng. ', 'Not yet. '), c.why), s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
    }
    function render() {
      redraw.forEach(function (f) { f(); });
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(now().ask));
      pic.innerHTML = draw(now(), !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = { marks: marks, LABELS: LABELS, BUILD: BUILD, STUDY: STUDY, GAMES: GAMES, NEED: NEED, wall: wall };
  KL.registerWidget('b8-spine/bone-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
