/* Widget for c8-soil-ph: guess first, then see. Game 1: does this way of testing read too high, right or too low?
 * Game 2: what does each thing do to the pH of a pot of acid soil? Only the first guess of each case counts. */
(function (root) {
  'use strict';
  var KL = root.KL;
  var NEED = 4;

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

  /* ---------- game 1: test the soil. The true pH is 5; read = what this way of testing would show (made up, only the direction matters) ---------- */
  var READ = {
    high: { vi: 'Số đo cao hơn thật', en: 'It reads too high' },
    right: { vi: 'Số đo sát với thật', en: 'It reads about right' },
    low: { vi: 'Số đo thấp hơn thật', en: 'It reads too low' }
  };
  var TESTS = [
    { id: 'well', name: { vi: 'Nước giếng', en: 'Well water' }, kind: { vi: 'Bạn pha đất với nước giếng. Nước giếng này có pH 8.', en: 'Your friend mixes the soil with well water. This well water has pH 8.' }, result: 'high', read: 5.9, order: ['low', 'high', 'right'],
      why: { vi: 'Nước này hơi base nên trung hoà bớt acid của đất.', en: 'This water is slightly basic, so it neutralises some of the acid.' } },
    { id: 'ten', name: { vi: 'Mười chỗ', en: 'Ten spots' }, kind: { vi: 'Bạn lấy đất ở mười chỗ, trộn đều, rồi pha với nước cất.', en: 'Your friend takes soil from ten spots, mixes it well and adds distilled water.' }, result: 'right', read: 5, order: ['high', 'right', 'low'],
      why: { vi: 'Mẫu có đất của khắp vườn, và nước cất gần như không thêm gì vào.', en: 'The sample stands for the whole garden, and distilled water adds almost nothing.' } },
    { id: 'lemon', name: { vi: 'Bút dính chanh', en: 'Lemon on the tip' }, kind: { vi: 'Bút vừa đo nước chanh. Bạn nhúng luôn vào cốc nước đất, chưa tráng.', en: 'The meter has just been in lemon juice. Your friend dips it into the soil cup without rinsing.' }, result: 'low', read: 4.3, order: ['low', 'right', 'high'],
      why: { vi: 'Nước chanh còn dính trên đầu bút là acid, kéo số đo xuống.', en: 'The lemon juice still on the tip is an acid and pulls the reading down.' } },
    { id: 'vinegar', name: { vi: 'Cốc dính giấm', en: 'Vinegar cup' }, kind: { vi: 'Cốc vừa đựng giấm, chưa rửa. Bạn cho đất và nước cất vào.', en: 'The cup has just held vinegar and is not washed. Your friend puts in soil and distilled water.' }, result: 'low', read: 4.1, order: ['low', 'high', 'right'],
      why: { vi: 'Giấm sót lại thêm acid vào mẫu. Đất không chua đến thế.', en: 'The leftover vinegar adds acid. The soil is not that acidic.' } },
    { id: 'double', name: { vi: 'Cốc to gấp đôi', en: 'Cup twice as big' }, kind: { vi: 'Bạn dùng cốc sạch to gấp đôi, lấy đất gấp đôi và nước cất cũng gấp đôi.', en: 'Your friend uses a clean cup twice as big, with twice the soil and twice the distilled water.' }, result: 'right', read: 5, order: ['high', 'low', 'right'],
      why: { vi: 'Đất và nước tăng như nhau nên độ chua của nước đất vẫn thế.', en: 'Soil and water grow by the same amount, so the liquid is just as acidic.' } },
    { id: 'flood', name: { vi: 'Cả xô nước cất', en: 'A bucket of water' }, kind: { vi: 'Bạn chỉ cho một thìa đất vào cả một xô nước cất.', en: 'Your friend puts just one spoon of soil into a whole bucket of distilled water.' }, result: 'high', read: 5.8, order: ['right', 'low', 'high'],
      why: { vi: 'Quá nhiều nước làm acid loãng ra, nên nước đất có vẻ ít chua hơn.', en: 'Too much water dilutes the acid, so the liquid seems less acidic.' } }
  ];

  /* ---------- game 2: mix it in. Pot of damp soil at pH 5, six months later ---------- */
  var MOVE = {
    up: { vi: 'pH tăng', en: 'The pH goes up' },
    same: { vi: 'pH gần như không đổi', en: 'The pH hardly changes' },
    down: { vi: 'pH giảm', en: 'The pH goes down' }
  };
  var MIXES = [
    { id: 'shell', name: { vi: 'Vỏ sò nghiền', en: 'Ground shells' }, kind: { vi: 'bột vỏ sò nghiền mịn, thành phần chính là CaCO₃', en: 'finely ground seashells, mostly CaCO₃' }, result: 'up', read: 6.1, order: ['same', 'down', 'up'],
      why: { vi: 'Muối carbonate này phản ứng với acid trong đất, acid bớt đi.', en: 'This carbonate reacts with acid in the soil, so there is less acid.' } },
    { id: 'sand', name: { vi: 'Cát sạch', en: 'Clean sand' }, kind: { vi: 'một nắm cát sạch, thành phần chính là SiO₂', en: 'a handful of clean sand, mostly SiO₂' }, result: 'same', read: 5, order: ['same', 'up', 'down'],
      why: { vi: 'Cát hầu như không tan và không phản ứng với acid trong đất.', en: 'Sand hardly dissolves and does not react with the acid in soil.' } },
    { id: 'sulfur', name: { vi: 'Bột sulfur', en: 'Sulfur powder' }, kind: { vi: 'bột sulfur S màu vàng', en: 'yellow sulfur powder, S' }, result: 'down', read: 4.2, order: ['down', 'same', 'up'],
      why: { vi: 'Vi khuẩn trong đất biến sulfur thành sulfuric acid.', en: 'Soil bacteria turn sulfur into sulfuric acid.' } },
    { id: 'gypsum', name: { vi: 'Thạch cao', en: 'Gypsum' }, kind: { vi: 'bột thạch cao, là muối CaSO₄', en: 'gypsum powder, the salt CaSO₄' }, result: 'same', read: 5, order: ['up', 'same', 'down'],
      why: { vi: 'Có calcium chưa đủ. Gốc sulfate không lấy bớt acid như gốc carbonate.', en: 'Calcium alone is not enough. Sulfate does not take up acid the way carbonate does.' } },
    { id: 'dolomite', name: { vi: 'Bột dolomite', en: 'Dolomite powder' }, kind: { vi: 'bột đá dolomite, là CaMg(CO₃)₂', en: 'ground dolomite rock, CaMg(CO₃)₂' }, result: 'up', read: 5.9, order: ['down', 'up', 'same'],
      why: { vi: 'Đây cũng là muối carbonate nên khử bớt acid, lại thêm magnesium cho cây.', en: 'It is a carbonate too, so it removes acid, and it gives plants magnesium.' } },
    { id: 'ammonium', name: { vi: 'Đạm ammonium', en: 'Ammonium' }, kind: { vi: 'phân đạm ammonium, bón đều đặn nhiều lần', en: 'ammonium fertiliser, added again and again' }, result: 'down', read: 4.5, order: ['same', 'up', 'down'],
      why: { vi: 'Vi khuẩn đất biến ammonium thành nitrate, đồng thời sinh ra ion H⁺.', en: 'Soil bacteria turn ammonium into nitrate and release H⁺ ions.' } }
  ];

  function reached(list, ok) {
    var got = list.filter(function (c) { return ok[c.id]; }), kinds = {};
    got.forEach(function (c) { kinds[c.result] = true; });
    return [got.length >= NEED, got.length >= NEED && Object.keys(kinds).length === 3];
  }

  /* ---------- pictures: a pH line; pH 3 at x = 50, 1 unit = 60 ---------- */
  var INK = '#0f172a';
  function px(v) { return 50 + (v - 3) * 60; }
  function text(x, y, vi, en, size, fill) { return KL.svg.t(x, y, vi, en, { size: size || 22, weight: 700, fill: fill || INK }); }
  function cup() { return '<rect x="312" y="30" width="56" height="16" fill="#bfdbfe"/><rect x="312" y="46" width="56" height="26" fill="#b98a5e"/><path d="M308,14 V74 H372 V14" fill="none" stroke="#475569" stroke-width="4" stroke-linejoin="round"/>'; }
  function pot() { return '<rect x="306" y="16" width="68" height="14" rx="4" fill="#9a3412"/><path d="M312,30 h56 l-8,46 h-40 Z" fill="#c2410c"/>'; }
  /** top arrow: the soil as it is; bottom arrow: the reading, or the pH later. Shown only after the guess. */
  function scale(c, open, icon, top, low) {
    var s = '<rect width="400" height="240" rx="16" fill="#e8edf4"/>' + icon + text(px(5), 34, top.vi, top.en, 22, '#15803d'), x = px(c.read), v;
    s += '<path class="true" data-x="' + px(5) + '" d="M' + px(5) + ',64 V92 m-8,-10 l8,10 l8,-10" fill="none" stroke="#15803d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>';
    s += '<path d="M' + px(3) + ',100 H' + px(8) + '" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>';
    for (v = 3; v <= 8; v++) s += '<path d="M' + px(v) + ',100 v10" stroke="#0f172a" stroke-width="3"/>' + text(px(v), 136, String(v), String(v));
    if (!open) return s + text(200, 200, '?', '?', 34);
    return s + '<path class="seen" data-x="' + x + '" d="M' + x + ',180 V150 m-8,10 l8,-10 l8,10" fill="none" stroke="#1d4ed8" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' + text(x, 206, low.vi, low.en, 22, '#1d4ed8');
  }
  function drawTest(c, open) { return scale(c, open, cup(), { vi: 'pH thật', en: 'True pH' }, { vi: 'Đo được', en: 'Reading' }); }
  function drawMix(c, open) { return scale(c, open, pot(), { vi: 'Lúc đầu', en: 'At first' }, { vi: 'Về sau', en: 'Later' }); }

  var GAMES = {
    test: { tasks: ['test-four', 'test-all'], list: TESTS, height: 240, tab: { vi: 'Đo đất', en: 'Test the soil' }, pickCase: { vi: 'Bạn con đo thế nào?', en: 'How is it tested?' }, labels: READ,
      ask: function (c) { return { vi: 'Đất vườn có pH thật là 5. ' + c.kind.vi + ' Số đo sẽ thế nào?', en: 'The true pH of the garden soil is 5. ' + c.kind.en + ' What will the reading be like?' }; }, draw: drawTest,
      alt: { vi: 'Trục pH từ 3 đến 8, pH thật của đất ở số 5; đoán xong mới hiện số đo được', en: 'A pH line from 3 to 8 with the true soil pH at 5; the reading shows only after the guess' } },
    mix: { tasks: ['mix-four', 'mix-all'], list: MIXES, height: 240, tab: { vi: 'Trộn vào đất', en: 'Mix it in' }, pickCase: { vi: 'Trộn thứ gì?', en: 'What goes in?' }, labels: MOVE,
      ask: function (c) { return { vi: 'Chậu đất ẩm có pH 5. Người lớn trộn vào ' + c.kind.vi + '. Sáu tháng sau, pH thế nào?', en: 'A pot of damp soil has pH 5. An adult mixes in ' + c.kind.en + '. What is the pH like six months later?' }; }, draw: drawMix,
      alt: { vi: 'Trục pH từ 3 đến 8, lúc đầu đất ở số 5; đoán xong mới hiện pH về sau', en: 'A pH line from 3 to 8 with the soil at 5 at first; the later pH shows only after the guess' } }
  };

  function soilLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg;
    KL.ui.addStyle('c8-soil-ph-w', '.c8sp .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8sp .wk-seg{flex-wrap:wrap}.c8sp .wk-seg button{min-height:46px;min-width:48px}.c8sp .wk-group{margin-top:.6rem}');
    var wrap = h('div.c8sp'), redraw = [], mode = 'test';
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

    wrap.appendChild(seg('mode', { vi: 'Con chơi trò nào?', en: 'Which game?' }, ['test', 'mix'], function (v) { return { pressed: mode === v, label: GAMES[v].tab }; }, function (v) { mode = v; }));

    Object.keys(GAMES).forEach(function (key) {
      var g = GAMES[key], st = { at: 0, pick: null, seen: null, note: null }, b = marks(g.list.map(function (c) { return c.id; }));
      function now() { return g.list[st.at]; }
      function full(c) { return { vi: g.labels[c.result].vi + '. ' + c.why.vi, en: g.labels[c.result].en + '. ' + c.why.en }; }
      var WAIT = { vi: 'Câu này đang để sau. Con đoán đúng một câu mới đã.', en: 'This one is waiting. Get a new one right first.' };
      var pic = S.create(400, g.height, { alt: g.alt });
      pic.setAttribute('data-role', 'picture');
      var ask = h('div.wk-readout', { 'data-role': 'ask-' + key }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg-' + key });
      var panel = h('div', { 'data-role': 'panel-' + key }, [
        seg(key + '-case', g.pickCase, g.list.map(function (_, i) { return i; }), function (i) {
          var c = g.list[i], m = b.ok[c.id] ? 'ok' : b.lock[c.id] ? 'lock' : '', t = m === 'ok' ? ' ✓' : m ? ' ✗' : '';
          return { pressed: st.at === i, mark: m, label: { vi: c.name.vi + t, en: c.name.en + t } };
        }, function (i) {
          st.at = i; st.pick = null; st.note = null; st.seen = null;
          if (b.ok[now().id]) { st.seen = now().id; st.note = full(now()); }
          if (b.lock[now().id]) st.note = WAIT;
        }),
        ask, pic,
        seg(key + '-pick', { vi: 'Con đoán', en: 'Your guess' }, [0, 1, 2], function (i) { return { pressed: st.pick === i, label: g.labels[now().order[i]] }; }, function (i) {
          var c = now(), right = c.order[i] === c.result, res, f = full(c), tail;
          if (b.lock[c.id]) { st.note = WAIT; return; }
          if (b.ok[c.id]) { st.note = { vi: 'Câu này con đã đoán đúng. Con chọn câu khác nhé.', en: 'You already have this one. Pick another.' }; return; }
          res = b.guess(c.id, right); st.pick = i; st.seen = c.id;
          tail = right ? (res.freed ? { vi: ' Câu sai lúc trước đã mở lại.', en: ' The one you missed is open again.' } : { vi: '', en: '' })
            : res.reopened ? { vi: ' Con được thử lại các câu còn lại.', en: ' You can try the remaining ones again.' } : { vi: ' Con đoán đúng một câu mới rồi quay lại câu này.', en: ' Get a new one right, then come back to this one.' };
          st.note = { vi: (right ? 'Đúng. ' : 'Chưa đúng. ') + f.vi + tail.vi, en: (right ? 'Right. ' : 'Not yet. ') + f.en + tail.en };
          reached(g.list, b.ok).forEach(function (yes, k) { if (yes) ctx.done(g.tasks[k]); });
        }),
        msg]);
      wrap.appendChild(panel);
      var was = '';
      redraw.push(function () {
        var c = now();
        panel.hidden = mode !== key;
        pic.innerHTML = g.draw(c, st.seen === c.id);
        if (was !== c.id) { clear(ask).appendChild(bi(g.ask(c))); was = c.id; }
        clear(msg).appendChild(bi(st.note || { vi: 'Đoán trước, rồi mới thấy kết quả. Đã đúng ' + b.count() + ' câu.', en: 'Guess first, then see the result. Right so far: ' + b.count() + '.' }));
      });
    });
    function render() { redraw.forEach(function (f) { f(); }); }
    render();
    return { destroy: function () {} };
  }

  soilLab.model = { marks: marks, TESTS: TESTS, MIXES: MIXES, NEED: NEED, reached: reached };
  KL.registerWidget('c8-soil-ph/soil-lab', soilLab);
})(typeof window !== 'undefined' ? window : globalThis);
