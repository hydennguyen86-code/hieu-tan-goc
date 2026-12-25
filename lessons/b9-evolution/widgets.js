/* Widget for b9-evolution: guess first, then see. Three games about light and dark moths; only the first guess of each question counts. */
(function (root) {
  'use strict';
  var KL = root.KL;

  /** Kept from the first version: which form hides better on a bark, and which one ends up common there. */
  function survive(barkColor, mothColor) {
    var bark = barkColor === 'dark' ? 'dark' : 'light', moth = mothColor === 'dark' ? 'dark' : 'light', hidden = bark === moth;
    return { barkColor: bark, mothColor: moth, camouflaged: hidden, outcome: hidden ? 'higher' : 'lower', dominantAfterGenerations: bark };
  }
  /** Dark moths in 10 after some generations. Assumed: a hidden moth leaves twice as many young as one that stands out,
   *  young look like their parent. Without birds both leave the same number. */
  function after(dark, bark, birds, generations) {
    var d = dark, l = 10 - dark, i;
    for (i = 0; i < generations; i++) if (birds) { if (bark === 'dark') d *= 2; else l *= 2; }
    return Math.round(10 * d / (d + l));
  }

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

  function b(vi, en) { return { vi: vi, en: en }; }
  var LIGHT = b('Con cánh sáng', 'The light one'), DARK = b('Con cánh sẫm', 'The dark one'), EVEN = b('Hai con như nhau', 'Both alike');
  var MORE = b('Nhiều lên', 'More'), LESS = b('Ít đi', 'Fewer'), SAME = b('Vẫn thế', 'The same');
  var GENS = 3;
  var GAMES = [
    { id: 'hunt', task: 'b9ev-t1', name: b('Đi săn', 'The hunt'), cases: [
      { id: 'clean', scene: 'light', caught: 'dark', ask: b('Ban ngày, chim tìm bướm trên thân bạch dương trắng. Con nào dễ bị bắt hơn?', 'By day, a bird looks for moths on a white birch trunk. Which one is easier to catch?'),
        options: [LIGHT, EVEN, DARK], answer: 2, why: b('Cánh sẫm nổi bật trên vỏ trắng, chim thấy ngay.', 'Dark wings stand out on white bark, so the bird sees them at once.') },
      { id: 'soot', scene: 'dark', caught: 'light', ask: b('Ban ngày, khói than đã phủ đen vỏ cây. Con nào dễ bị bắt hơn?', 'By day, coal smoke has blackened the bark. Which one is easier to catch?'),
        options: [DARK, LIGHT, EVEN], answer: 1, why: b('Trên vỏ đen, cánh sáng lại thành ra nổi bật.', 'On black bark, it is the light wings that stand out.') },
      { id: 'night', scene: 'night', caught: 'both', ask: b('Đêm tối, dơi săn bướm bằng tiếng vọng. Con nào dễ bị bắt hơn?', 'In the dark, a bat hunts moths by echo. Which one is easier to catch?'),
        options: [DARK, EVEN, LIGHT], answer: 1, why: b('Dơi dò bằng âm thanh nên màu cánh không giúp gì.', 'The bat finds them by sound, so wing colour does not help.') },
      { id: 'lichen', scene: 'lichen', caught: 'dark', ask: b('Ban ngày, cành cây phủ địa y xám nhạt lốm đốm. Con nào dễ bị bắt hơn?', 'By day, a branch is covered in pale, speckled lichen. Which one is easier to catch?'),
        options: [DARK, LIGHT, EVEN], answer: 0, why: b('Cánh sáng lốm đốm lẫn vào địa y, cánh sẫm thì lộ rõ.', 'Speckled light wings blend into the lichen, dark ones show up.') }
    ] },
    { id: 'herd', task: 'b9ev-t2', name: b('Cả đàn', 'The population'), cases: [
      { id: 'up', bark: 'dark', birds: true, dark: 2, ask: b('Rừng ám khói, có chim ăn bướm. Sau 3 đời, số bướm sẫm trong 10 con sẽ thế nào?', 'A sooty wood with birds. After 3 generations, how many moths in 10 will be dark?'),
        options: [MORE, SAME, LESS], answer: 0, why: b('Con sẫm được vỏ cây che nên sống sót và đẻ nhiều hơn.', 'Dark ones are hidden by the bark, so they survive and breed more.') },
      { id: 'none', bark: 'dark', birds: true, dark: 0, ask: b('Rừng ám khói, có chim, nhưng cả đàn không con nào mang allele cánh sẫm và không có đột biến mới. Sau 3 đời, số bướm sẫm sẽ thế nào?', 'A sooty wood with birds, but no moth carries the dark allele and no new mutation occurs. After 3 generations, how many dark moths will there be?'),
        options: [MORE, SAME, LESS], answer: 1, why: b('Rất cần cánh sẫm cũng không tự có. Chọn lọc chỉ giữ được thứ đã có sẵn.', 'Dark wings would help, but need does not create them. Selection only keeps what is already there.') },
      { id: 'down', bark: 'light', birds: true, dark: 8, ask: b('Rừng sạch, vỏ cây trắng, có chim. Sau 3 đời, số bướm sẫm trong 10 con sẽ thế nào?', 'A clean wood with white bark and birds. After 3 generations, how many moths in 10 will be dark?'),
        options: [MORE, LESS, SAME], answer: 1, why: b('Nơi này con sẫm dễ bị thấy nên để lại ít con hơn.', 'Here dark ones are easy to see, so they leave fewer young.') },
      { id: 'free', bark: 'dark', birds: false, dark: 5, ask: b('Rừng ám khói nhưng không có chim, và hai dạng đẻ nhiều như nhau. Sau 3 đời, số bướm sẫm trong 10 con sẽ thế nào?', 'A sooty wood without birds, and both forms breed equally. After 3 generations, how many moths in 10 will be dark?'),
        options: [MORE, LESS, SAME], answer: 2, why: b('Không ai bắt theo màu thì màu nào cũng để lại số con như nhau.', 'If nothing hunts by colour, both colours leave equal numbers of young.') }
    ] },
    { id: 'one', task: 'b9ev-t3', name: b('Một con', 'One moth'), cases: [
      { id: 'stay', scene: 'dark', from: 'light', to: 'light', ask: b('Một con bướm cánh sáng sống ở rừng ám khói tới già. Cánh của nó sẽ thế nào?', 'A light moth lives in a sooty wood all its life. What happens to its wings?'),
        options: [b('Sẫm dần cho dễ trốn', 'Darken to hide better'), b('Sẫm khi thấy chim', 'Darken when birds come'), b('Vẫn sáng như cũ', 'Stay light')], answer: 2, why: b('Màu cánh do gene. Một con không tiến hoá, chỉ quần thể mới tiến hoá.', 'Wing colour comes from genes. A single moth does not evolve; populations do.') },
      { id: 'paint', scene: 'light', from: 'paint', to: 'light', ask: b('Người ta tô đen cánh một con bướm sáng, rồi cho nó ghép đôi với một con sáng khác. Con của chúng có cánh màu gì?', 'Someone paints a light moth black, and it mates with another light moth. What wings will their young have?'),
        options: [b('Cánh sẫm', 'Dark wings'), b('Cánh sáng', 'Light wings'), b('Nửa sáng, nửa sẫm', 'Half light, half dark')], answer: 1, why: b('Lớp màu tô không nằm trong gene nên không truyền cho con.', 'Paint is not in the genes, so it is not passed on.') },
      { id: 'where', scene: 'two', from: null, to: 'dark', ask: b('Đột biến làm cánh sẫm có thể xảy ra ở rừng nào?', 'In which wood can the dark-wing mutation happen?'),
        options: [b('Chỉ ở rừng ám khói', 'Only in the sooty one'), b('Ở cả hai rừng', 'In both woods'), b('Chỉ ở rừng sạch', 'Only in the clean one')], answer: 1, why: b('Đột biến ngẫu nhiên, không chờ lúc cần mới có. Chọn lọc mới tuỳ nơi sống.', 'Mutation is random and does not wait until it is needed. Only selection depends on the place.') },
      { id: 'pass', scene: 'dark', from: 'dark', to: 'dark', ask: b('Một con bướm sẫm sống sót nhờ vỏ cây đen. Nó truyền cho con thứ gì giúp con cũng khó bị thấy?', 'A dark moth survives thanks to black bark. What does it pass on that makes its young hard to see too?'),
        options: [b('Allele cánh sẫm', 'The dark-wing allele'), b('Lớp muội trên cánh', 'The soot on its wings'), b('Kinh nghiệm trốn chim', 'Its skill at hiding')], answer: 0, why: b('Con nhận gene từ bố mẹ, không nhận muội than hay kinh nghiệm.', 'The young receive genes from their parents, not soot or experience.') }
    ] }
  ];
  var NEED = 3;
  var model = { BARKS: ['light', 'dark'], MOTHS: ['light', 'dark'], survive: survive, after: after, marks: marks, GAMES: GAMES, NEED: NEED, GENS: GENS };

  function join(a, c) { return c ? { vi: a.vi + c.vi, en: a.en + c.en } : a; }

  /* ---------- pictures: words stay in the page, the picture has none ---------- */
  function moth(x, y, k, dark, extra) {
    var fill = dark ? '#1f2937' : '#f8fafc', line = dark ? '#cbd5e1' : '#334155', spot = dark ? '#4b5563' : '#475569';
    function wing(s) {
      return '<path d="M0,-10 L' + 34 * s + ',4 Q' + 36 * s + ',18 ' + 20 * s + ',20 Q' + 8 * s + ',20 0,10 Z" fill="' + fill + '" stroke="' + line + '" stroke-width="1.8" stroke-linejoin="round"/>' +
        [[10, 3], [19, 6], [27, 9], [14, 13], [23, 15]].map(function (p) { return '<circle cx="' + p[0] * s + '" cy="' + p[1] + '" r="1.9" fill="' + spot + '"/>'; }).join('');
    }
    return '<g class="moth ' + (dark ? 'dark' : 'light') + '" transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + wing(1) + wing(-1) +
      '<ellipse cx="0" cy="2" rx="4.5" ry="13" fill="' + fill + '" stroke="' + line + '" stroke-width="1.8"/><path d="M-2,-11 Q-7,-20 -13,-22 M2,-11 Q7,-20 13,-22" fill="none" stroke="' + line + '" stroke-width="1.8"/>' + (extra || '') + '</g>';
  }
  function bark(x, y, w, h, kind) {
    var fill = { light: '#f1f5f9', dark: '#27272a', lichen: '#dfe7df', night: '#0b1120' }[kind], line = { light: '#64748b', dark: '#52525b', lichen: '#7c8f80', night: '#1e293b' }[kind], s = '', i, px, py;
    for (i = 0; i < Math.round(w * h / 2300); i++) {
      px = x + 10 + (i * 97) % (w - 40); py = y + 10 + (i * 61) % (h - 18);
      s += kind === 'lichen' ? '<circle cx="' + (px + 8) + '" cy="' + py + '" r="' + (3 + i % 4) + '" fill="#b6c8b8" stroke="' + line + '" stroke-width="1.5"/>' :
        kind === 'night' ? '<circle cx="' + px + '" cy="' + py + '" r="1.5" fill="#cbd5e1"/>' : '<path d="M' + px + ',' + py + ' h' + (12 + i % 3 * 6) + '" stroke="' + line + '" stroke-width="' + (kind === 'light' ? 3 : 2.5) + '" fill="none"/>';
    }
    return '<rect class="bark ' + kind + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '"/>' + s;
  }
  function bird(x, y) {
    return '<g class="bird" transform="translate(' + x + ' ' + y + ')"><path d="M-30,4 L-52,12 L-30,14 Q-10,24 12,12 Q26,2 22,-8 Q14,-18 2,-10 Q-14,-10 -30,4 Z" fill="#b45309" stroke="#fef3c7" stroke-width="2"/><path d="M21,-8 L36,-3 L21,1 Z" fill="#facc15" stroke="#78350f" stroke-width="1.5"/><circle cx="12" cy="-7" r="2.6" fill="#0f172a"/></g>';
  }
  function bat(x, y) {
    return '<g class="bat" transform="translate(' + x + ' ' + y + ')"><path d="M0,-8 L-6,-18 L-8,-6 Q-28,-22 -50,-4 Q-38,-4 -34,8 Q-24,0 -16,10 Q-8,4 0,16 Q8,4 16,10 Q24,0 34,8 Q38,-4 50,-4 Q28,-22 8,-6 L6,-18 Z" fill="#a78bfa" stroke="#ede9fe" stroke-width="2"/></g>' +
      '<path d="M' + (x - 16) + ',' + (y + 26) + ' Q' + x + ',' + (y + 36) + ' ' + (x + 16) + ',' + (y + 26) + ' M' + (x - 26) + ',' + (y + 38) + ' Q' + x + ',' + (y + 54) + ' ' + (x + 26) + ',' + (y + 38) + '" fill="none" stroke="#ede9fe" stroke-width="2.5"/>';
  }
  /** A ring with a cross-hair: the moth that is caught. */
  function ring(x, y) { return '<g class="caught"><circle cx="' + x + '" cy="' + y + '" r="50" fill="none" stroke="#ef4444" stroke-width="5"/><path d="M' + x + ',' + (y - 60) + ' v18 M' + x + ',' + (y + 42) + ' v18 M' + (x - 60) + ',' + y + ' h18 M' + (x + 42) + ',' + y + ' h18" stroke="#ef4444" stroke-width="5" fill="none"/></g>'; }
  function hidden(x, y) { return '<g class="hidden"><rect x="' + (x - 34) + '" y="' + (y - 30) + '" width="68" height="60" rx="10" fill="#fef9c3" stroke="#a16207" stroke-width="2.5" stroke-dasharray="7 5"/><path d="M' + (x - 9) + ',' + (y - 9) + ' Q' + (x - 8) + ',' + (y - 19) + ' ' + (x + 1) + ',' + (y - 19) + ' Q' + (x + 11) + ',' + (y - 18) + ' ' + (x + 10) + ',' + (y - 8) + ' Q' + (x + 8) + ',' + (y - 1) + ' ' + x + ',' + (y + 2) + ' V' + (y + 8) + '" fill="none" stroke="#a16207" stroke-width="4.5" stroke-linecap="round"/><circle cx="' + x + '" cy="' + (y + 17) + '" r="3" fill="#a16207"/></g>'; }
  function arrow(x1, y1, x2, y2) { return KL.svg.arrow(x1, y1, x2, y2, '#f59e0b', 5); }

  function drawHunt(c, open) {
    var night = c.scene === 'night';
    return bark(0, 0, 400, 210, c.scene) + moth(110, 138, 1.25, false) + moth(290, 138, 1.25, true) + (night ? bat(200, 44) : bird(200, 44)) +
      (open ? (c.caught !== 'dark' ? ring(110, 142) : '') + (c.caught !== 'light' ? ring(290, 142) : '') : '');
  }
  function drawRow(y, dark, row) { var s = '', i; for (i = 0; i < 10; i++) s += moth(32 + 37.3 * i, y, 0.48, i < dark); return '<g class="' + row + '">' + s + '</g>'; }
  function drawHerd(c, open) {
    var low = '';
    if (open) low = drawRow(168, after(c.dark, c.bark, c.birds, GENS), 'later');
    else low = hidden(200, 166);
    return bark(0, 0, 400, 210, c.bark) + drawRow(44, c.dark, 'now') + arrow(200, 78, 200, 118) + (c.birds ? bird(320, 100) : '') + low;
  }
  function drawOne(c, open) {
    if (c.scene === 'two') return bark(0, 0, 196, 210, 'light') + bark(204, 0, 196, 210, 'dark') + moth(98, 52, 1, false) + moth(302, 52, 1, false) + arrow(98, 88, 98, 112) + arrow(302, 88, 302, 112) +
      (open ? moth(98, 158, 1, true) + moth(302, 158, 1, true) : hidden(98, 158) + hidden(302, 158));
    var paint = '<path class="paint" d="M4,-8 L33,5 Q35,17 20,19 Q9,19 4,10 Z M-4,-8 L-33,5 Q-35,17 -20,19 Q-9,19 -4,10 Z" fill="#111827"/>';
    var left = c.from === 'paint' ? moth(92, 58, 1.15, false, paint) + moth(92, 152, 1.15, false) : moth(92, 104, 1.5, c.from === 'dark');
    var right = !open ? hidden(306, 104) : c.id === 'stay' ? moth(306, 104, 1.5, false) : moth(270, 72, 0.9, c.to === 'dark') + moth(344, 72, 0.9, c.to === 'dark') + moth(306, 144, 0.9, c.to === 'dark');
    return bark(0, 0, 400, 210, c.scene) + left + arrow(168, 104, 222, 104) + right;
  }
  model.draw = function (game, c, open) { return (game === 'hunt' ? drawHunt : game === 'herd' ? drawHerd : drawOne)(c, open); };

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b9-evolution-w', '.b9ev .kl-svg{max-width:460px;display:block;margin:.6rem auto;border-radius:14px}.b9ev .wk-seg button{min-height:46px;min-width:48px}.b9ev .wk-group{margin-top:.6rem}');
    var book = {}, st = { game: 0, at: {}, open: {}, pick: {}, note: {} };
    GAMES.forEach(function (g) { book[g.id] = marks(g.cases.map(function (c) { return c.id; })); st.at[g.id] = 0; });
    function game() { return GAMES[st.game]; }
    function now() { return game().cases[st.at[game().id]]; }
    var redraw = [];
    /** A labelled group of buttons, made once; look(value) is read again after each press. */
    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (x) {
          var o = look(x.v);
          x.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          x.el.setAttribute('data-mark', o.mark || '');
          if (x.was !== o.label.vi) { clear(x.el).appendChild(bi(o.label)); x.was = o.label.vi; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (x) { return x.el; }))]);
    }
    var pic = KL.svg.create(400, 210, { alt: b('Bướm cánh sáng và bướm cánh sẫm trên vỏ cây; đoán xong hình mới hiện kết quả', 'Light and dark moths on bark; the result shows after your guess') });
    pic.setAttribute('data-role', 'picture');
    var ask = h('div.wk-readout', { 'data-role': 'ask' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    function forget() { var g = game().id; st.open[g] = null; st.pick[g] = null; st.note[g] = null; }

    function guess(i) {
      var g = game(), c = now(), m = book[g.id], right = i === c.answer, res, note;
      if (m.ok[c.id]) { st.note[g.id] = b('Câu này con đúng rồi. Con chọn câu khác nhé.', 'You already have this one. Pick another question.'); return; }
      if (m.lock[c.id]) { st.note[g.id] = b('Câu này đang để sau. Con làm đúng một câu mới đã.', 'This one is waiting. Get a new one right first.'); return; }
      res = m.guess(c.id, right);
      st.open[g.id] = c.id; st.pick[g.id] = i;
      note = join(right ? b('Đúng. ', 'Right. ') : b('Chưa đúng. ', 'Not yet. '), c.why);
      if (g.id === 'herd') note = join(note, b(' Bướm sẫm: từ ' + c.dark + ' thành ' + after(c.dark, c.bark, c.birds, GENS) + ' trong 10 con.', ' Dark moths: from ' + c.dark + ' to ' + after(c.dark, c.bark, c.birds, GENS) + ' in 10.'));
      if (res.reopened) note = join(note, b(' Con được thử lại các câu còn lại.', ' You can try the remaining ones again.'));
      else if (!right) note = join(note, b(' Con làm đúng một câu mới rồi quay lại câu này.', ' Get a new one right, then come back to this one.'));
      else if (res.freed) note = join(note, b(' Câu làm sai lúc trước đã mở lại.', ' The one you missed is open again.'));
      st.note[g.id] = note;
      if (m.count() >= NEED) ctx.done(g.task);
    }

    container.appendChild(h('div.b9ev', null, [
      seg('mode', b('Con chọn trò', 'Pick a game'), [0, 1, 2], function (i) { return { pressed: st.game === i, label: GAMES[i].name }; }, function (i) { st.game = i; }),
      seg('case', b('Câu số', 'Question'), [0, 1, 2, 3], function (i) {
        var g = game(), m = book[g.id], id = g.cases[i].id, k = m.ok[id] ? 'ok' : m.lock[id] ? 'lock' : '', t = String(i + 1) + (k === 'ok' ? ' ✓' : k ? ' ✗' : '');
        return { pressed: st.at[g.id] === i, mark: k, label: b(t, t) };
      }, function (i) { st.at[game().id] = i; forget(); }),
      ask, pic,
      seg('pick', b('Con đoán', 'Your guess'), [0, 1, 2], function (i) { return { pressed: st.pick[game().id] === i, label: now().options[i] }; }, function (i) { guess(i); }),
      msg]));

    var asked = '';
    function render() {
      var g = game(), c = now();
      redraw.forEach(function (f) { f(); });
      if (asked !== g.id + c.id) { clear(ask).appendChild(bi(c.ask)); asked = g.id + c.id; }
      pic.innerHTML = model.draw(g.id, c, st.open[g.id] === c.id);
      clear(msg).appendChild(bi(st.note[g.id] || b('Con đoán rồi mới xem kết quả. Đã đúng ' + book[g.id].count() + ' câu, cần ' + NEED + '.', 'Guess first, then see. Right so far: ' + book[g.id].count() + ' of ' + NEED + ' needed.')));
    }
    render();
  }

  mount.model = model;
  KL.registerWidget('b9-evolution/moth-bark', mount);
})(typeof window !== 'undefined' ? window : globalThis);
