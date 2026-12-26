/* Widget for p8-ice-salt: (1) two bags of ice that differ in one thing: which one is colder, (2) three tubs at three temperatures: which one does the job with the least salt.
 * Every guess comes before its result; only the first guess of a case counts. All temperatures are made up; their order follows the physics
 * (plain melting ice stays at 0 °C however much there is or however it is shaken; salt needs ice to melt, contact and enough of it).
 * The drawing functions are pure (SVG strings) and are used by lesson.js too, so pictures and game match. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function q(vi, en) { return { vi: vi.replace(/(\d) (°C|kg|g)(?![a-zà-ỹ])/g, '$1\u00a0$2'), en: en.replace(/(\d) (°C|kg|g)(?![a-z])/g, '$1\u00a0$2') }; }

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
  var LINE = '#334155', INK = '#0f172a', RED = '#dc2626', ICE = '#e0f2fe', EDGE = '#0284c7', WATER = '#7dd3fc';
  function r1(n) { return Math.round(n * 10) / 10; }
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '" stroke-linecap="round"' + (more || '') + '/>'; }
  function shape(d, fill, stroke, w) { return '<path d="' + d + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (w || 2.5) + '" stroke-linejoin="round"/>'; }
  function box(x, y, w, h, fill, rx, sw, stroke) { return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" rx="' + (rx || 2) + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (sw || 2.5) + '"/>'; }
  function dot(x, y, r, fill, stroke, w) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (w || 2) + '"/>'; }
  function at(x, y, k, s) { return '<g transform="translate(' + r1(x) + ' ' + r1(y) + ') scale(' + (k || 1) + ')">' + s + '</g>'; }
  /** One ice cube with its top left corner at x, y. */
  function cube(x, y, a) { return '<rect class="ice" x="' + r1(x) + '" y="' + r1(y) + '" width="' + a + '" height="' + a + '" rx="' + r1(a / 6) + '" fill="' + ICE + '" stroke="' + EDGE + '" stroke-width="2"/>' + path('M' + r1(x + a * 0.25) + ',' + r1(y + a * 0.6) + ' L' + r1(x + a * 0.55) + ',' + r1(y + a * 0.25), '#ffffff', 2.5); }
  function cubes(list, a) { return list.map(function (p) { return cube(p[0], p[1], a); }).join(''); }
  /** Salt grains: small white squares with a dark edge. */
  function salt(list) { return list.map(function (p) { return '<rect class="salt" x="' + p[0] + '" y="' + p[1] + '" width="6" height="6" fill="#ffffff" stroke="#78350f" stroke-width="1.6"/>'; }).join(''); }
  /** A tied plastic bag, 150 wide and 128 high at k = 1, with its bottom in the middle of x, y. */
  function bag(x, y, inside, water) { return at(x, y, 1, shape('M-66,-92 Q-82,-10 -60,0 H60 Q82,-10 66,-92 Q30,-100 10,-112 H-10 Q-30,-100 -66,-92 Z', '#f8fafc', '#64748b') + (water ? shape('M-73,-' + water + ' Q-74,-8 -58,-2 H58 Q74,-8 73,-' + water + ' Z', WATER, WATER, 1) : '') + inside + path('M-12,-112 L-20,-126 M12,-112 L20,-126 M-12,-112 H12', '#64748b', 4)); }
  /** Thermometer with its bulb at x, y; f from 0 to 1 is how high the red column stands. */
  function thermo(x, y, h, f) { return box(x - 6, y - h, 12, h, '#ffffff', 6, 2) + '<rect class="column" x="' + (x - 2.5) + '" y="' + r1(y - 6 - f * (h - 16)) + '" width="5" height="' + r1(6 + f * (h - 16)) + '" fill="' + RED + '"/>' + dot(x, y + 3, 9, RED, LINE); }
  /** An open tub, w wide, bottom left at x, y; water is the depth of the liquid, the wall always stands higher. */
  function tub(x, y, w, inside, water, wall) { var H = Math.max(74, water + 12); return shape('M' + (x + 3) + ',' + (y - water) + ' H' + (x + w - 3) + ' L' + (x + w - 9) + ',' + (y - 3) + ' H' + (x + 9) + ' Z', WATER, WATER, 1) + inside + path('M' + x + ',' + (y - H) + ' L' + (x + 8) + ',' + y + ' H' + (x + w - 8) + ' L' + (x + w) + ',' + (y - H), wall || '#0f766e', 6); }

  /* ---------- cases ---------- */
  var PICK = { A: q('Túi A', 'Bag A'), B: q('Túi B', 'Bag B'), same: q('Hai túi như nhau', 'Both the same') };
  /** a, b: what lies in each bag; temp: the readings after a few minutes. */
  function pair(id, a, b, temp, opts, answer, ask, why) { return { id: id, a: a, b: b, temp: temp, cause: temp[0] === temp[1] ? 'same' : temp[0] < temp[1] ? 'A' : 'B', keys: opts, opts: opts.map(function (k) { return PICK[k]; }), answer: answer, ask: ask, why: why }; }
  var BAGS = [
    pair('s1', { ice: 6, salt: 1 }, { ice: 6, salt: 4 }, [-3, -12], ['A', 'B', 'same'], 1, q('Đá như nhau, đều trộn kĩ. Túi A có một nhúm muối, túi B có bốn thìa muối.', 'The same ice, both mixed well. Bag A has a pinch of salt, bag B has four spoons.'), q('Một nhúm muối tan ra là nhạt ngay. Túi B đủ muối nên đá còn tan được khi lạnh hơn.', 'A pinch of salt is soon too weak. Bag B has enough salt, so its ice can go on melting at a colder temperature.')),
    pair('s2', { ice: 3 }, { ice: 6 }, [0, 0], ['B', 'A', 'same'], 2, q('Cả hai túi chỉ có đá thường đang tan trong nước. Túi B nhiều đá gấp đôi.', 'Both bags hold only plain ice melting in water. Bag B has twice as much ice.'), q('Đá thường đang tan thì ở 0 °C, ít hay nhiều cũng vậy. Nhiều đá hơn thì lâu hết hơn.', 'Plain melting ice is at 0 °C, a little or a lot. More ice just lasts longer.')),
    pair('s3', { ice: 6, salt: 4 }, { ice: 0, salt: 4 }, [-12, -1], ['same', 'B', 'A'], 2, q('Hai túi đang cùng 0 °C. Trộn bốn thìa muối vào mỗi túi. Túi A có đá, túi B chỉ có nước, đá đã tan hết.', 'Both bags are at 0 °C. Four spoons of salt go into each. Bag A has ice, bag B has only water, its ice is gone.'), q('Đá trong túi A tan và lấy nhiệt. Túi B không còn gì để tan, nên chỉ mát thêm chút ít.', 'The ice in bag A melts and takes in heat. Bag B has nothing left to melt, so it cools only a little.')),
    pair('s4', { ice: 6, packet: true }, { ice: 6, salt: 4 }, [0, -12], ['B', 'same', 'A'], 0, q('Đá như nhau, muối nhiều như nhau. Muối ở túi A còn nằm trong gói kín. Muối ở túi B đã trộn vào đá.', 'The same ice and the same amount of salt. In bag A the salt is still in a sealed packet. In bag B it is mixed with the ice.'), q('Muối phải chạm vào đá và nước quanh đá thì mới có tác dụng. Nằm trong gói thì cũng như không có.', 'Salt must touch the ice and the water around it. Sealed in a packet, it might as well not be there.')),
    pair('s5', { ice: 6, shake: true }, { ice: 6 }, [0, 0], ['same', 'A', 'B'], 0, q('Cả hai túi chỉ có đá thường đang tan trong nước. Túi A được lắc liên tục, túi B để yên.', 'Both bags hold only plain ice melting in water. Bag A is shaken all the time, bag B is left still.'), q('Lắc không làm đá thường lạnh dưới 0 °C được. Lắc chỉ giúp nhiệt truyền nhanh hơn.', 'Shaking cannot take plain ice below 0 °C. It only helps heat move faster.')),
    pair('s6', { ice: 12, salt: 4 }, { ice: 1, salt: 4 }, [-12, -4], ['B', 'A', 'same'], 1, q('Hai túi cùng khối lượng đá, cùng bốn thìa muối, mới trộn được vài phút. Đá túi A đập nhỏ, đá túi B là một cục to.', 'The same mass of ice and four spoons of salt each, mixed a few minutes ago. The ice in A is crushed, in B it is one big block.'), q('Đá đập nhỏ có nhiều mặt chạm muối hơn, nên tan và lấy nhiệt nhanh hơn.', 'Crushed ice has more surface touching the salt, so it melts and takes in heat faster.'))
  ];
  var TUBS = { zero: { t: 0, salt: 0, name: q('Chậu 0 °C', 'Tub at 0 °C') }, mid: { t: -6, salt: 1, name: q('Chậu −6 °C', 'Tub at −6 °C') }, deep: { t: -14, salt: 4, name: q('Chậu −14 °C', 'Tub at −14 °C') } };
  /** hard: must it freeze? fp: where it starts to freeze (made up). The right tub is the least salty one that does the job. */
  function job(id, thing, fp, hard, opts, answer, ask, why) {
    var fit = ['zero', 'mid', 'deep'].filter(function (k) { return hard ? TUBS[k].t < fp : TUBS[k].t >= fp; });
    return { id: id, thing: thing, fp: fp, hard: hard, cause: fit[0], keys: opts, opts: opts.map(function (k) { return TUBS[k].name; }), answer: answer, ask: ask, why: why };
  }
  var JOBS = [
    job('j1', 'milk', -2, true, ['zero', 'deep', 'mid'], 2, q('Túi sữa pha đường này bắt đầu đông ở −2 °C. Con muốn sữa đông thành kem.', 'This bag of sweet milk starts to freeze at −2 °C. You want it to turn into ice cream.'), q('Chậu phải lạnh hơn −2 °C thì sữa mới đông. Chậu −6 °C đủ lạnh mà ít muối hơn.', 'The tub must be colder than −2 °C for the milk to freeze. The −6 °C tub is cold enough and uses less salt.')),
    job('j2', 'juice', -2, false, ['zero', 'mid', 'deep'], 0, q('Hộp nước cam này bắt đầu đông ở −2 °C. Con muốn nước thật lạnh mà vẫn lỏng để uống.', 'This box of orange juice starts to freeze at −2 °C. You want it very cold but still liquid to drink.'), q('Ở 0 °C, nước cam lạnh mà chưa đông. Hai chậu kia lạnh quá mức ấy.', 'At 0 °C the juice is cold but not frozen. The other two tubs are too cold for that.')),
    job('j3', 'syrup', -9, true, ['deep', 'zero', 'mid'], 0, q('Cốc siro này rất ngọt, bắt đầu đông ở −9 °C. Con muốn siro đông lại.', 'This cup of syrup is very sweet and starts to freeze at −9 °C. You want it to freeze.'), q('Chậu −6 °C lạnh dưới 0 °C nhưng vẫn ấm hơn −9 °C, nên siro còn lỏng.', 'The −6 °C tub is below 0 °C but still warmer than −9 °C, so the syrup stays liquid.')),
    job('j4', 'yoghurt', -1, false, ['mid', 'zero', 'deep'], 1, q('Hộp sữa chua này bắt đầu đông ở −1 °C. Con muốn sữa chua mát mà không bị đông.', 'This pot of yoghurt starts to freeze at −1 °C. You want it cool but not frozen.'), q('Chậu nào lạnh hơn −1 °C cũng có thể làm sữa chua đông. Đá thường là vừa.', 'Any tub colder than −1 °C can freeze the yoghurt. Plain ice is just right.')),
    job('j5', 'fruit', -8, true, ['mid', 'deep', 'zero'], 1, q('Túi mứt dâu xay này bắt đầu đông ở −8 °C. Con muốn làm món đá bào dâu.', 'This bag of strawberry jam purée starts to freeze at −8 °C. You want to make a frozen strawberry treat.'), q('Con so hai số với nhau. Chậu phải lạnh hơn −8 °C, tức là nằm thấp hơn trên nhiệt kế.', 'Compare the two numbers. The tub must be colder than −8 °C, which means lower on the thermometer.')),
    job('j6', 'water', 0, true, ['deep', 'zero', 'mid'], 2, q('Túi nước lọc này đông ở 0 °C. Con muốn nước đông thành đá.', 'This bag of plain water freezes at 0 °C. You want it to turn into ice.'), q('Chậu 0 °C chỉ lạnh bằng nước sắp đông, không lấy thêm được nhiệt. Phải lạnh hơn 0 °C.', 'The 0 °C tub is only as cold as water about to freeze, so it takes no more heat. It must be colder than 0 °C.'))
  ];
  var GAMES = [
    { id: 'bags', task: 'p8is-t1', name: q('Túi nào lạnh hơn?', 'Which bag is colder?'), rule: q('Hai túi đá để cạnh nhau vài phút. Con đoán xem nhiệt kế ở túi nào chỉ thấp hơn.', 'Two bags of ice stand side by side for a few minutes. Guess in which one the thermometer reads lower.'), cases: BAGS },
    { id: 'jobs', task: 'p8is-t2', name: q('Chọn chậu nào?', 'Which tub?'), rule: q('Có ba chậu đá. Chậu càng lạnh thì càng tốn muối. Con chọn chậu làm được việc mà tốn ít muối nhất.', 'There are three tubs of ice. The colder the tub, the more salt it takes. Pick the one that does the job with the least salt.'), cases: JOBS }
  ];
  var NEED = 4;

  function big(x, y, s) { return KL.svg.t(x, y, s, s, { size: 44, weight: 800, fill: '#b45309' }); }
  function label(x, y, vi, en, fill) { return KL.svg.t(x, y, vi, en, { size: 23, weight: 800, fill: fill || INK }); }
  function deg(n) { return (n < 0 ? '−' + -n : n) + '\u00a0°C'; }
  var SIX = [[-52, -34], [-18, -30], [16, -34], [-38, -64], [-4, -62], [28, -66]], GRAIN = [[-24, -40], [10, -42], [-44, -72], [44, -46], [-8, -72], [36, -76], [-58, -44], [20, -74]];
  function filling(o) {
    var s = '';
    if (o.ice === 12) SIX.concat([[-60, -54], [48, -34], [-22, -84], [12, -86], [46, -58], [-46, -84]]).forEach(function (p) { s += cube(p[0], p[1], 17); });
    else if (o.ice === 1) s = cube(-34, -76, 68);
    else s = cubes(SIX.slice(0, o.ice), 27);
    if (o.salt) s += salt(o.salt === 1 ? GRAIN.slice(0, 2) : o.ice === 1 ? [[-48, -40], [40, -52], [-46, -64], [42, -30], [-50, -20], [44, -72], [-6, -84], [14, -84]] : o.ice ? GRAIN : [[-40, -12], [-22, -10], [-4, -13], [14, -10], [32, -12], [-30, -20], [4, -21], [24, -20]]);
    if (o.packet) s += box(-20, -52, 40, 32, '#fde68a', 4, 2.5, '#92400e') + salt([[-13, -44], [0, -46], [8, -36], [-8, -34]]);
    return s;
  }
  function drawPair(c, open) {
    var s = bag(92, 158, filling(c.a), c.a.ice ? 26 : 70) + bag(308, 158, filling(c.b), c.b.ice ? 26 : 70);
    if (c.a.shake) s += path('M12,70 q-8,20 0,40 M172,70 q8,20 0,40', '#b45309', 4);
    s += label(40, 200, 'A', 'A') + label(256, 200, 'B', 'B');
    if (!open) return s + big(104, 204, '?') + big(320, 204, '?');
    return s + '<g class="found" data-cause="' + c.cause + '">' + label(112, 200, deg(c.temp[0]), deg(c.temp[0])) + label(328, 200, deg(c.temp[1]), deg(c.temp[1])) + '</g>';
  }
  var FILL = { milk: '#fef3c7', juice: '#fdba74', syrup: '#fda4af', yoghurt: '#ffffff', fruit: '#fb7185', water: '#bae6fd' };
  function pot(x, y, c) { return shape('M' + (x - 20) + ',' + (y - 44) + ' L' + (x - 15) + ',' + y + ' H' + (x + 15) + ' L' + (x + 20) + ',' + (y - 44) + ' Z', FILL[c.thing], LINE, 2.5); }
  /** The three tubs always stand in the same order, 0, −6, −14, so only the buttons change place. */
  function drawJob(c, open) {
    var X = [14, 144, 274], K = ['zero', 'mid', 'deep'], s = '';
    K.forEach(function (k, i) {
      var x = X[i], here = open && k === c.cause;
      s += tub(x, 164, 112, cubes([[x + 16, 128], [x + 70, 130], [x + 14, 100], [x + 74, 102]], 23) + (TUBS[k].salt ? salt([[x + 42, 146], [x + 64, 148]].concat(TUBS[k].salt > 1 ? [[x + 50, 136], [x + 60, 126], [x + 44, 118], [x + 96, 122], [x + 30, 124], [x + 54, 150]] : [])) : ''), 60);
      if (here) s += '<g class="found" data-cause="' + k + '">' + box(x - 6, 82, 124, 90, 'none', 10, 5, '#15803d') + pot(x + 56, 148, c) + (c.hard ? path('M' + (x + 46) + ',116 l20,20 M' + (x + 66) + ',116 l-20,20 M' + (x + 56) + ',112 v28', EDGE, 3) : path('M' + (x + 42) + ',118 q7,-7 14,0 q7,7 14,0', LINE, 3)) + '</g>';
      s += label(x + 56, 200, deg(TUBS[k].t), deg(TUBS[k].t));
    });
    s += pot(50, 62, c) + label(232, 42, 'bắt đầu đông ở ' + deg(c.fp), 'starts to freeze at ' + deg(c.fp));
    return s;
  }
  function draw(c, open) { return '<rect width="400" height="222" rx="16" fill="#f1f5f9"/>' + (c.id.charAt(0) === 's' ? drawPair(c, open) : drawJob(c, open)); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p8-ice-salt-w', '.p8is .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8is .wk-seg{flex-wrap:wrap}.p8is .wk-seg button{min-height:46px;min-width:48px}.p8is .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8is'), redraw = [];
    container.appendChild(wrap);

    /** A labelled group of buttons, made once; look(value) is read again after each press. */
    function seg(role, name, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v), key = o.label.vi + '|' + o.label.en;
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== key) { clear(b.el).appendChild(bi(o.label)); b.was = key; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(name)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))]);
    }
    var pic = KL.svg.create(400, 222, { alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.') });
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

  mount.model = { marks: marks, PICK: PICK, TUBS: TUBS, BAGS: BAGS, JOBS: JOBS, GAMES: GAMES, NEED: NEED,
    draw: { path: path, shape: shape, box: box, dot: dot, at: at, cube: cube, cubes: cubes, salt: salt, bag: bag, thermo: thermo, tub: tub } };
  KL.registerWidget('p8-ice-salt/cold-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
