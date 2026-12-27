/* Widget for b11-breathing: (1) skin, air tubes or gills; (2) area, difference and thickness set the rate.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (cm|Hz|ATP|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }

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

  /* ---------- drawings ---------- */
  var INK = '#0f172a', BLUE = '#1d4ed8', RED = '#dc2626', ORANGE = '#b45309', GREEN = '#15803d';
  function r1(n) { return Math.round(n * 10) / 10; }
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>'; }
  function dot(x, y, r, fill, stroke) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || INK) + '" stroke-width="2"/>'; }
  function same(x, y, s, fill) { return KL.svg.t(x, y, s, s, { size: 21, weight: 700, fill: fill || INK }); }
  function minus(n) { return String(n).replace('-', '−'); }

  /* ---------- cases ---------- */
  function dec(n) { return { vi: String(n).replace('.', ',').replace('-', '−'), en: String(n).replace('-', '−') }; }
  function num(x, y, n, unit, fill, size) { var d = dec(n); return KL.svg.t(x, y, d.vi + '\u00a0' + unit, d.en + '\u00a0' + unit, { size: size || 22, weight: 800, fill: fill || INK }); }
  function lab(x, y, vi, en, fill) { return KL.svg.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK }); }
  function opts(keys, unit) { return keys.map(function (n) { if (typeof n !== 'number') return n; var d = dec(n); return q(d.vi + ' ' + unit, d.en + ' ' + unit); }); }
  /** Rate = area x difference / thickness; the starting surface has rate 2. */
  function rate(c) { return c.area * c.diff / c.thick; }
  function found(c) {
    if (c.game === 'organ') return c.tubes ? 1 : c.gills ? 2 : 0;
    return rate(c) > 2 ? 0 : rate(c) < 2 ? 2 : 1;
  }
  var ORGAN = [q('Qua da', 'Through the skin'), q('Ống khí', 'Air tubes'), q('Mang', 'Gills')];
  function organ(id, tubes, gills, answer, ask, why) { return { id: id, game: 'organ', tubes: tubes, gills: gills, opts: ORGAN, answer: answer, ask: ask, why: why }; }
  var ORGANS = [
    organ('a1', 0, 0, 0, q('Giun đất da trơn ướt, có mạch máu ngay dưới da. Nó thở bằng gì?', 'An earthworm has wet skin with blood vessels just beneath. How does it breathe?'), q('Oxygen tan vào lớp nhầy rồi thấm vào máu.', 'Oxygen dissolves in the slime, then seeps into blood.')),
    organ('a2', 0, 1, 2, q('Cá chép há miệng, nước đi qua khe sau đầu. Nó thở bằng gì?', 'A carp opens its mouth and water leaves by slits behind its head. How does it breathe?'), q('Miệng và nắp mang phối hợp để nước chảy một chiều.', 'Mouth and gill covers work together so water flows one way.')),
    organ('a3', 0, 1, 2, q('Tôm giấu các phiến lông mềm dưới vỏ đầu ngực. Nó thở bằng gì?', 'A shrimp hides soft feathery plates under its shell. How does it breathe?'), q('Chân nhỏ gần miệng quạt nước liên tục qua đó.', 'Small limbs near the mouth keep fanning water over them.')),
    organ('a4', 1, 0, 1, q('Châu chấu có hàng lỗ nhỏ dọc bụng. Nó thở bằng gì?', 'A grasshopper has a row of small holes along its belly. How does it breathe?'), q('Bụng phập phồng để đẩy khí ra vào.', 'Its belly pumps to push air in and out.')),
    organ('a5', 1, 0, 1, q('Ong bay rất tốn sức mà máu không chở oxygen. Nó thở bằng gì?', 'Bees fly hard, yet their blood carries no oxygen. How do they breathe?'), q('Khí tới thẳng từng tế bào cơ cánh.', 'Air goes straight to each wing muscle cell.')),
    organ('a6', 0, 0, 0, q('Thuỷ tức chỉ dày hai lớp tế bào. Nó thở bằng gì?', 'A hydra is only two cell layers thick. How does it breathe?'), q('Tế bào nào cũng gần nước, không cần cơ quan riêng.', 'Every cell is near water, so no special organ is needed.'))
  ];
  var SPEED = [q('Nhanh hơn', 'Faster'), q('Như cũ', 'The same'), q('Chậm hơn', 'Slower')];
  function speed(id, area, diff, thick, answer, ask, why) { return { id: id, game: 'speed', area: area, diff: diff, thick: thick, opts: SPEED, answer: answer, ask: ask, why: why }; }
  var SPEEDS = [
    speed('b1', 2, 2, 4, 2, q('Viêm phổi, dịch làm lớp ngăn dày gấp đôi. Oxygen vào máu thế nào?', 'Pneumonia: fluid makes the barrier twice as thick. How does oxygen enter?'), q('Vì thế người bệnh thở gấp mà vẫn thiếu oxygen.', 'That is why patients pant and still run short.')),
    speed('b2', 6, 2, 2, 0, q('Mang xoè trong nước, mặt tiếp xúc rộng gấp ba. Oxygen vào máu thế nào?', 'Gills fan out in water, tripling the surface. How does oxygen enter?'), q('Nhiều cửa hơn thì nhiều khí qua cùng lúc hơn.', 'More doors let more gas through at once.')),
    speed('b3', 2, 8, 2, 0, q('Bệnh nhân thở khí có oxygen đậm hơn, chênh lệch gấp bốn. Oxygen vào máu thế nào?', 'A patient gets richer oxygen, making the difference four times as big. How does it enter?'), q('Chênh lệch là thứ đẩy khí đi.', 'The difference is what drives the gas.')),
    speed('b4', 4, 2, 4, 1, q('Mặt trao đổi rộng gấp đôi nhưng cũng dày gấp đôi. Oxygen vào thế nào?', 'The surface is twice as wide but also twice as thick. How does oxygen enter?'), q('Được bên này, mất bên kia, vừa bằng nhau.', 'One gain cancels one loss exactly.')),
    speed('b5', 1, 4, 2, 1, q('Diện tích còn một nửa, chênh lệch tăng gấp đôi. Oxygen vào thế nào?', 'The area is halved but the difference doubles. How does oxygen enter?'), q('Đây là lí do bình oxygen giúp được người phổi yếu.', 'This is why an oxygen bottle helps people with weak lungs.')),
    speed('b6', 1, 2, 2, 2, q('Hút thuốc lâu năm, vách phế nang vỡ, diện tích còn một nửa. Oxygen vào thế nào?', 'Years of smoking burst the air sacs, halving the area. How does oxygen enter?'), q('Vách đã vỡ không mọc lại.', 'Burst walls do not grow back.'))
  ];
  var GAMES = [
    { id: 'organ', task: 'b11br-t1', name: q('Thở bằng gì', 'How it breathes'), rule: q('Hỏi: có lỗ thở dọc thân không? Có phiến mang không?', 'Ask: are there breathing holes along the body? Are there gill plates?'), cases: ORGANS },
    { id: 'speed', task: 'b11br-t2', name: q('Nhanh hay chậm', 'Fast or slow'), rule: q('Rộng và chênh lệch lớn thì nhanh. Dày thì chậm.', 'Wide with a big difference is fast. Thick is slow.'), cases: SPEEDS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), i;
    if (c.game === 'organ') {
      if (!done) return s + big(200, 158, '?', RED, 72);
      s += '<g class="found" data-n="' + n + '">' + '<ellipse cx="200" cy="140" rx="130" ry="60" fill="' + ['#fda4af', '#bef264', '#7dd3fc'][n] + '" stroke="' + INK + '" stroke-width="5"/>';
      if (n === 0) return s + [120, 200, 280].map(function (x) { return path('M' + x + ',40 V72 M' + (x - 10) + ',62 L' + x + ',72 L' + (x + 10) + ',62 M' + x + ',240 V208 M' + (x - 10) + ',218 L' + x + ',208 L' + (x + 10) + ',218', BLUE, 6); }).join('') + '</g>';
      if (n === 1) return s + [130, 200, 270].map(function (x) { return dot(x, 184, 8, INK) + path('M' + x + ',184 V140 M' + x + ',150 L' + (x - 24) + ',116 M' + x + ',150 L' + (x + 24) + ',116', '#fff', 6); }).join('') + '</g>';
      for (i = 0; i < 4; i += 1) s += path('M' + (150 + 26 * i) + ',104 Q' + (170 + 26 * i) + ',140 ' + (150 + 26 * i) + ',176', '#dc2626', 8);
      return s + path('M12,140 H62 M48,126 L62,140 L48,154 M338,140 H388 M374,126 L388,140 L374,154', BLUE, 7) + '</g>';
    }
    s += path('M40,216 H360', INK, 5) + '<rect x="90" y="' + (214 - 40) + '" width="70" height="40" fill="#94a3b8" stroke="' + INK + '" stroke-width="4"/>' + big(125, 160, '2', INK, 32) + big(125, 256, 'O₂', INK, 30);
    if (!done) return s + big(275, 176, '?', RED, 64);
    return s + '<g class="found" data-n="' + n + '">' + '<rect x="240" y="' + (214 - 20 * rate(c)) + '" width="70" height="' + 20 * rate(c) + '" fill="' + ['#4ade80', '#94a3b8', '#f87171'][n] + '" stroke="' + INK + '" stroke-width="4"/>' + big(275, 200 - 20 * rate(c), String(rate(c)), INK, 32) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b11-breathing-w', '.b11br .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11br .wk-seg{flex-wrap:wrap}.b11br .wk-seg button{min-height:46px;min-width:48px}.b11br .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11br'), redraw = [];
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
    var pic = KL.svg.create(400, 274, { alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.') });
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
      return { pressed: !!s && s.pick === i, label: now().opts[i] };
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, ORGANS: ORGANS, SPEEDS: SPEEDS, rate: rate, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-breathing/gas-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
