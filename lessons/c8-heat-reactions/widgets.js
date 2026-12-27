/* Widget for c8-heat-reactions. Game 1: two thermometer readings and what is in the cup, which kind is it? Game 2: a hand warmer that stays warm; one thing changes,
 * does it get hotter or cooler? Every guess comes before its result; only the first guess of a case counts. Drawings are shared with lesson.js through .model.draw. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  var S = KL.svg, INK = '#334155', RED = '#b91c1c', BLUE = '#0369a1', GREY = '#64748b', ORANGE = '#c2410c';
  /** A no-break space between a number and its unit, so a phone never splits them. */
  function nb(s) { return s.replace(/(\d) (?=(?:°C|mL|lít|phút|giờ|minutes|hours|litre)(?![a-zà-ỹ]))/g, '$1\u00a0'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }

  /* ---------- drawing ---------- */
  function line(d, color, w, extra) { return '<path d="' + d + '" fill="none" stroke="' + (color || INK) + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>'; }
  function rect(x, y, w, h, fill, stroke, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r == null ? 6 : r) + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || INK) + '" stroke-width="2.5"/>'; }
  function dot(x, y, r, fill, stroke) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || INK) + '" stroke-width="2"/>'; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, nb(vi), nb(en), { size: 22, weight: 700, fill: fill || '#0f172a', anchor: anchor }); }
  function arrow(x1, y1, x2, y2, color) { return S.arrow(x1, y1, x2, y2, color, 5); }
  /** A thermometer 100 high; the column shows t between -20 and 100 °C. */
  function level(t) { return Math.round((t + 20) * 0.75 * 10) / 10; }
  function thermo(x, y, t, color) {
    var h = level(t);
    return '<g class="thermo" data-t="' + t + '">' + rect(x - 7, y, 14, 100, '#ffffff', GREY, 7) + '<rect class="column" x="' + (x - 3) + '" y="' + (y + 98 - h) + '" width="6" height="' + h + '" fill="' + (color || RED) + '"/>' + dot(x, y + 106, 11, color || RED, GREY) + '</g>';
  }
  /** An open cup, w wide at the top; liquid colour; what: bubbles, grains or nothing. */
  function cup(x, y, w, h, fill, what) {
    var s = '<path d="M' + (x - w / 2 + 3) + ',' + (y + h * 0.3) + ' H' + (x + w / 2 - 3) + ' L' + (x + w / 2 - 9) + ',' + (y + h - 2) + ' H' + (x - w / 2 + 9) + ' Z" fill="' + fill + '"/>' +
      line('M' + (x - w / 2) + ',' + y + ' L' + (x - w / 2 + 8) + ',' + (y + h) + ' H' + (x + w / 2 - 8) + ' L' + (x + w / 2) + ',' + y, INK, 3);
    if (what === 'bubbles') s += [[-20, 0.78], [-6, 0.6], [10, 0.8], [20, 0.5], [-14, 0.42], [4, 0.36]].map(function (b) { return dot(x + b[0] * w / 80, y + h * b[1], 4.5, '#ffffff', BLUE); }).join('');
    if (what === 'grains') s += [-22, -14, -6, 2, 10, 18, -18, -9, 0, 9].map(function (g, i) { return dot(x + g * w / 80, y + h - (i > 5 ? 15 : 7), 4, '#d6b271', '#92703a'); }).join('');
    if (what === 'solids') s += [-20, -8, 5, 17, -14, 0, 12].map(function (g, i) { return rect(x + g * w / 80 - 5, y + h - (i > 3 ? 25 : 13), 10, 9, '#f8fafc', GREY, 2); }).join('');
    return s;
  }
  function steam(xs, y) { return xs.map(function (x) { return line('M' + x + ',' + y + ' q-8,-8 0,-16 q8,-8 0,-16', '#94a3b8', 3.5); }).join(''); }
  /** Heat arrows round a cup: out (+1), in (-1). */
  function heat(x, y, dir) {
    return [[-1, 0], [1, 0], [-1, 1], [1, 1]].map(function (a) {
      var near = [x + a[0] * 48, y + a[1] * 34], far = [x + a[0] * 88, y + a[1] * 34];
      return dir > 0 ? arrow(near[0], near[1], far[0], far[1], RED) : arrow(far[0], far[1], near[0], near[1], BLUE);
    }).join('');
  }
  /** The iron-powder hand warmer, 110 x 76. */
  function pack(x, y) {
    return rect(x - 55, y - 38, 110, 76, '#ffedd5', ORANGE, 14) + line('M' + (x - 45) + ',' + (y - 28) + ' H' + (x + 45) + ' M' + (x - 45) + ',' + (y + 28) + ' H' + (x + 45), ORANGE, 2, ' stroke-dasharray="4 5"') +
      [-30, -18, -6, 6, 18, 30, -24, -12, 0, 12, 24].map(function (g, i) { return dot(x + g, y + (i > 5 ? 10 : -4) + (i % 2 ? 4 : 0), 4, '#475569', '#1e293b'); }).join('');
  }

  /* ---------- cases ---------- */
  var KINDS = { exo: q('Phản ứng toả nhiệt', 'It gives out heat'), endo: q('Phản ứng thu nhiệt', 'It takes in heat'), none: q('Không có phản ứng', 'No reaction') };
  /** New substance first, then the direction of the reading. */
  function kind(c) { return !c.fresh ? 'none' : c.to > c.from ? 'exo' : 'endo'; }
  var CUPS = [
    { id: 'k1', from: 26, to: 43, fresh: true, what: 'bubbles', fill: '#dbeafe', order: ['none', 'endo', 'exo'],
      ask: q('Cô thả dây magnesium vào hydrochloric acid loãng. Dây tan dần, có khí mới bay lên.', 'The teacher drops magnesium ribbon into dilute hydrochloric acid. The ribbon disappears and a new gas rises.'), why: q('Có chất mới và cốc nóng lên.', 'There is a new substance and the cup warms up.') },
    { id: 'k2', from: 26, to: 26, fresh: false, what: 'grains', fill: '#dbeafe', order: ['none', 'exo', 'endo'],
      ask: q('Cô đổ cát khô vào nước rồi khuấy. Cát lắng xuống đáy.', 'The teacher stirs dry sand into water. The sand settles.'), why: q('Cát vẫn là cát, nước vẫn là nước, số đo đứng yên.', 'Sand is still sand, water is still water, and the reading stays put.') },
    { id: 'k3', from: 26, to: 17, fresh: true, what: 'bubbles', fill: '#fef9c3', order: ['endo', 'exo', 'none'],
      ask: q('Cô rắc muối nở vào dung dịch citric acid. Khí carbon dioxide sủi lên.', 'The teacher sprinkles baking soda into citric acid solution. Carbon dioxide fizzes up.'), why: q('Có khí mới sinh ra và cốc lạnh đi.', 'A new gas forms and the cup gets colder.') },
    { id: 'k4', from: 20, to: 40, fresh: false, what: '', fill: '#dbeafe', order: ['exo', 'none', 'endo'],
      ask: q('Cô rót nước nóng vào cốc nước mát.', 'The teacher pours hot water into a cup of cool water.'), why: q('Cốc ấm lên do nước nóng đưa nhiệt sang. Trong cốc vẫn chỉ có nước.', 'The hot water brought the heat. There is still only water in the cup.') },
    { id: 'k5', from: 26, to: 92, fresh: true, what: 'solids', fill: '#e2e8f0', order: ['endo', 'exo', 'none'],
      ask: q('Cô mang kính, cho một mẩu vôi sống vào ít nước. Vôi sống rã ra thành vôi tôi.', 'Wearing goggles, the teacher puts a lump of quicklime in a little water. It crumbles into slaked lime.'), why: q('Vôi tôi là chất mới, còn nước thì gần sôi dù không ai đun.', 'Slaked lime is a new substance, and the water nearly boils with nobody heating it.') },
    { id: 'k6', from: 26, to: -10, fresh: true, what: 'solids', fill: '#f1f5f9', order: ['none', 'exo', 'endo'],
      ask: q('Trong tủ hút, cô trộn hai chất rắn. Hỗn hợp ướt dần và bốc mùi khai của ammonia.', 'In a fume cupboard the teacher mixes two solids. The mixture turns wet and smells of ammonia.'), why: q('Ammonia là chất mới. Cốc lạnh tới mức nước dưới đáy đóng băng.', 'Ammonia is new. The cup gets so cold that water under it freezes.') }
  ];
  var TREND = { up: q('Nóng thêm', 'It gets hotter'), down: q('Nguội đi', 'It cools down'), same: q('Vẫn như cũ', 'No change') };
  /* made / lost: parts of heat each minute after the change; before it both are 5 */
  function trend(c) { return c.made > c.lost ? 'up' : c.made < c.lost ? 'down' : 'same'; }
  var PACKS = [
    { id: 'n1', made: 5, lost: 3, order: ['up', 'down', 'same'], ask: q('Con phủ thêm một chiếc khăn len dày. Không khí vẫn lọt vào được.', 'You lay a thick wool scarf on it. Air can still get in.'), why: q('Khăn giữ nhiệt lại, còn phản ứng vẫn chạy.', 'The scarf holds the heat in while the reaction keeps going.') },
    { id: 'n2', made: 0, lost: 5, order: ['same', 'down', 'up'], ask: q('Con cất nó vào túi ni lông, ép hết không khí ra rồi khoá kín.', 'You put it in a plastic bag, press out the air and seal it.'), why: q('Hết oxygen thì sắt ngừng phản ứng, không còn nhiệt mới.', 'Without oxygen the iron stops reacting, so no new heat is made.') },
    { id: 'n3', made: 5, lost: 5, order: ['up', 'same', 'down'], ask: q('Con tắt đèn trong phòng.', 'You turn off the light in the room.'), why: q('Phản ứng này không cần ánh sáng, cũng không dùng điện.', 'This reaction needs neither light nor electricity.') },
    { id: 'n4', made: 5, lost: 8, order: ['up', 'same', 'down'], ask: q('Con để nó trước luồng gió lạnh.', 'You leave it in a cold wind.'), why: q('Gió mang nhiệt đi nhanh hơn lúc trước.', 'The wind carries heat away faster than before.') },
    { id: 'n5', made: 7, lost: 5, order: ['down', 'same', 'up'], ask: q('Bột bên trong bị vón cục. Con lắc cho bột tơi ra.', 'The powder inside has clumped. You shake it loose.'), why: q('Nhiều hạt sắt gặp oxygen hơn nên phản ứng nhanh hơn.', 'More iron grains meet oxygen, so the reaction is faster.') },
    { id: 'n6', made: 5, lost: 5, order: ['same', 'up', 'down'], ask: q('Con dán một nhãn tên nhỏ xíu lên vỏ.', 'You stick a tiny name label on it.'), why: q('Nhãn nhỏ không chặn không khí, cũng không giữ thêm nhiệt.', 'A tiny label blocks no air and holds in no extra heat.') }
  ];
  var NEED = 4;

  function deg(t) { return (t < 0 ? '−' + -t : t) + ' °C'; }
  function drawCup(c, open) {
    var k = kind(c), s = '<rect width="400" height="236" rx="16" fill="#f8fafc"/>';
    s += cup(120, 66, 84, 96, c.fill, c.what) + (c.id === 'k5' && open ? steam([100, 122, 144], 58) : '');
    s += open ? (k === 'none' ? '' : heat(120, 98, k === 'exo' ? 1 : -1)) : '';
    s += lab(120, 196, open ? (c.fresh ? 'Có chất mới' : 'Chất vẫn cũ') : 'Trong cốc', open ? (c.fresh ? 'New substance' : 'Nothing new') : 'In the cup', INK);
    s += thermo(256, 20, c.from, GREY) + thermo(348, 20, c.to, c.to > c.from ? RED : c.to < c.from ? BLUE : GREY) + S.arrow(276, 72, 328, 72, INK, 3);
    return s + lab(256, 166, deg(c.from), deg(c.from)) + lab(348, 166, deg(c.to), deg(c.to)) + lab(256, 196, 'Trước', 'Before', GREY) + lab(348, 196, 'Sau', 'After', GREY);
  }
  function drawPack(c, open) {
    var m = open ? c.made : 5, l = open ? c.lost : 5, s = '<rect width="400" height="246" rx="16" fill="#f8fafc"/>' + pack(200, 58);
    if (open && trend(c) !== 'same') s += trend(c) === 'up' ? arrow(300, 88, 300, 32, RED) : arrow(300, 32, 300, 88, BLUE);
    [['Sinh ra', 'Made', m, ORANGE], ['Thoát ra', 'Lost', l, BLUE]].forEach(function (b, i) {
      var y = 140 + 56 * i;
      s += lab(14, y, b[0], b[1], INK, 'start') + '<rect class="bar" x="142" y="' + (y - 17) + '" width="' + 28 * b[2] + '" height="28" fill="' + b[3] + '"/>';
    });
    return s;
  }

  var GAMES = [
    { task: 'c8er-t1', name: q('Nhiệt kế', 'Thermometer'), item: q('Cốc', 'Cup'), list: CUPS, labels: KINDS, end: kind, h: 236, draw: drawCup,
      ask: function (c) { return q(c.ask.vi + ' Đây là gì?', c.ask.en + ' What is this?'); },
      alt: q('Một cốc thí nghiệm và hai nhiệt kế đo trước, sau; đoán xong mới hiện nhiệt đi ra hay đi vào', 'A test cup and two thermometers, before and after; whether heat goes out or in shows after the guess') },
    { task: 'c8er-t2', name: q('Túi sưởi', 'Hand warmer'), item: q('Lần', 'Try'), list: PACKS, labels: TREND, end: trend, h: 246, draw: drawPack,
      ask: function (c) { return q('Túi sưởi đang ấm đều. ' + c.ask.vi + ' Vài phút sau túi thế nào?', 'The warmer is steadily warm. ' + c.ask.en + ' How is it a few minutes later?'); },
      alt: q('Túi sưởi bột sắt và hai thanh so nhiệt sinh ra với nhiệt thoát ra mỗi phút; đoán xong thanh mới đổi', 'An iron-powder hand warmer and two bars, heat made and heat lost each minute; the bars change after the guess') }
  ];

  /** First tries of a group of cases. A miss locks the case until a NEW case is right the first time;
   *  when every case left is locked, all of them open again. */
  function marks(ids) {
    var ok = {}, lock = {};
    function free() { Object.keys(lock).forEach(function (k) { delete lock[k]; }); }
    return {
      ok: ok, lock: lock, count: function () { return Object.keys(ok).length; },
      guess: function (id, right) {
        var out = { reopened: false, freed: false };
        if (ok[id] || lock[id]) return out;
        if (right) { ok[id] = true; out.freed = Object.keys(lock).length > 0; free(); return out; }
        lock[id] = true;
        if (ids.every(function (k) { return ok[k] || lock[k]; })) { out.reopened = true; free(); }
        return out;
      }
    };
  }

  function mount(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, mode = 0, redraw = [];
    KL.ui.addStyle('c8-heat-reactions-w', '.c8er .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8er .wk-seg{flex-wrap:wrap}.c8er .wk-seg button{min-height:46px;min-width:48px}.c8er .wk-group{margin-top:.6rem}');
    var wrap = h('div.c8er');
    host.appendChild(wrap);
    /** A labelled group of buttons, made once; look(value) is read again after each press. */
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
    wrap.appendChild(seg('mode', q('Con chơi trò nào?', 'Which game?'), [0, 1], function (v) { return { pressed: mode === v, label: GAMES[v].name }; }, function (v) { mode = v; }));
    GAMES.forEach(function (g, gi) {
      var st = { at: 0, pick: null, seen: null, note: null }, b = marks(g.list.map(function (c) { return c.id; })), was = '';
      function now() { return g.list[st.at]; }
      function full(c) { var e = g.labels[g.end(c)]; return q(e.vi + '. ' + c.why.vi, e.en + '. ' + c.why.en); }
      var WAIT = q('Câu này đang để sau. Con đoán đúng một câu mới đã.', 'This one is waiting. Get a new one right first.');
      var pic = S.create(400, g.h, { alt: g.alt });
      pic.setAttribute('data-role', 'picture');
      var ask = h('div.wk-readout', { 'data-role': 'ask' + gi }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' + gi });
      var panel = h('div', { 'data-role': 'panel' + gi }, [
        seg('case' + gi, q('Con chọn câu', 'Pick one'), g.list.map(function (_, i) { return i; }), function (i) {
          var id = g.list[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '', t = ' ' + (i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
          return { pressed: st.at === i, mark: m, label: q(g.item.vi + t, g.item.en + t) };
        }, function (i) {
          st.at = i; st.pick = null; st.note = null; st.seen = null;
          if (b.ok[now().id]) { st.seen = now().id; st.note = full(now()); }
          if (b.lock[now().id]) st.note = WAIT;
        }),
        ask, pic,
        seg('pick' + gi, q('Con đoán', 'Your guess'), [0, 1, 2], function (i) { return { pressed: st.pick === i, label: g.labels[now().order[i]] }; }, function (i) {
          var c = now(), right = c.order[i] === g.end(c), f = full(c), res, tail;
          if (b.lock[c.id]) { st.note = WAIT; return; }
          if (b.ok[c.id]) { st.note = q('Câu này con đã đoán đúng. Con chọn câu khác nhé.', 'You already have this one. Pick another.'); return; }
          res = b.guess(c.id, right); st.pick = i; st.seen = c.id;
          tail = right ? (res.freed ? q(' Câu sai lúc trước đã mở lại.', ' The one you missed is open again.') : q('', ''))
            : res.reopened ? q(' Con được thử lại các câu còn lại.', ' You can try the remaining ones again.') : q(' Con đoán đúng một câu mới rồi quay lại câu này.', ' Get a new one right, then come back to this one.');
          st.note = q((right ? 'Đúng. ' : 'Chưa đúng. ') + f.vi + tail.vi, (right ? 'Right. ' : 'Not yet. ') + f.en + tail.en);
          if (b.count() >= NEED) ctx.done(g.task);
        }),
        msg]);
      wrap.appendChild(panel);
      redraw.push(function () {
        var c = now();
        panel.hidden = mode !== gi;
        pic.innerHTML = g.draw(c, st.seen === c.id);
        if (was !== c.id) { clear(ask).appendChild(bi(g.ask(c))); was = c.id; }
        clear(msg).appendChild(bi(st.note || q('Con đoán trước, rồi mới thấy kết quả. Đã đúng ' + b.count() + ' câu.', 'Guess first, then see the result. Right so far: ' + b.count() + '.')));
      });
    });
    function render() { redraw.forEach(function (f) { f(); }); }
    render();
    return { destroy: function () {} };
  }

  mount.model = { kind: kind, trend: trend, level: level, marks: marks, GAMES: GAMES, CUPS: CUPS, PACKS: PACKS, NEED: NEED, q: q,
    draw: { line: line, rect: rect, dot: dot, lab: lab, arrow: arrow, thermo: thermo, cup: cup, steam: steam, heat: heat, pack: pack } };
  KL.registerWidget('c8-heat-reactions/heat-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
