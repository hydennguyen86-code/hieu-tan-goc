/* Widget for p8-cold-box: (1) two boxes that differ in one thing: which keeps more ice after 3 hours, (2) a thermometer in ice or water: up, down or unchanged.
 * Every guess comes before its result; only the first guess of a case counts. All amounts and temperatures are made up; their order follows the physics
 * (thin wall, sun, open lid, metal let in more heat; melting ice stays at 0 °C while any ice is left).
 * The drawing functions are pure (SVG strings) and are used by lesson.js too, so pictures and game match. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function q(vi, en) { return { vi: vi.replace(/(\d) (kg|°C|kJ)/g, '$1\u00a0$2'), en: en.replace(/(\d) (kg|°C|kJ)/g, '$1\u00a0$2') }; }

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
  var LINE = '#334155', INK = '#0f172a', RED = '#dc2626', FOAM = '#f8fafc', AIR = '#e0f2fe', ICE = '#bae6fd', WATER = '#7dd3fc';
  function r1(n) { return Math.round(n * 10) / 10; }
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>'; }
  function shape(d, fill, stroke, w) { return '<path d="' + d + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (w || 2.5) + '"/>'; }
  function box(x, y, w, h, fill, rx, sw) { return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" rx="' + (rx || 2) + '" fill="' + fill + '" stroke="' + LINE + '" stroke-width="' + (sw || 2.5) + '"/>'; }
  function dot(x, y, r, fill, stroke) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="2"/>'; }
  function cube(x, y, s) { return '<rect class="ice" x="' + r1(x) + '" y="' + r1(y) + '" width="' + s + '" height="' + s + '" rx="3" fill="' + ICE + '" stroke="#0284c7" stroke-width="2"/>' + path('M' + r1(x + 4) + ',' + r1(y + s * 0.45) + ' L' + r1(x + s * 0.45) + ',' + r1(y + 4), '#ffffff', 2); }
  /** n ice cubes stacked from the bottom row up, inside a space x..x+w standing on y. */
  function cubes(n, x, y, w, s) { var per = Math.floor(w / (s + 1)), out = '', i, gap = (w - per * s) / per; for (i = 0; i < n; i++) out += cube(x + gap / 2 + (i % per) * (s + gap), y - (Math.floor(i / per) + 1) * (s + 1), s); return out; }
  /** A box cut open. x, y = outer top left without the lid. o: t wall, wall/lid colour, ajar (lid lifted), noLid, inside colour */
  function chest(x, y, w, h, o) {
    o = o || {}; var t = o.t || 14, c = o.wall || FOAM, s = box(x, y, w, h, c, 4) + '<rect x="' + (x + t) + '" y="' + y + '" width="' + (w - 2 * t) + '" height="' + (h - t) + '" fill="' + (o.inside || AIR) + '" stroke="' + LINE + '" stroke-width="2"/>';
    if (o.noLid) return s;
    var lid = box(x - 5, y - t, w + 10, t, o.lid || c, 4);
    return s + (o.ajar ? '<g transform="rotate(-24 ' + (x - 5) + ' ' + y + ')">' + lid + '</g>' : lid);
  }
  /** The same box closed, seen from outside. */
  function shut(x, y, w, h, o) {
    o = o || {}; var t = o.t || 14, c = o.wall || FOAM, lid = box(x - 5, y - t, w + 10, t, o.lid || c, 4);
    return box(x, y, w, h, c, 4) + (o.ajar ? '<g transform="rotate(-24 ' + (x - 5) + ' ' + y + ')">' + lid + '</g>' : lid);
  }
  function sun(x, y, r) { var s = '', i, a; for (i = 0; i < 8; i++) { a = i * Math.PI / 4; s += path('M' + r1(x + (r + 5) * Math.cos(a)) + ',' + r1(y + (r + 5) * Math.sin(a)) + ' L' + r1(x + (r + 13) * Math.cos(a)) + ',' + r1(y + (r + 13) * Math.sin(a)), '#d97706', 4); } return s + dot(x, y, r, '#fbbf24', '#b45309'); }
  /** Thermometer with its bulb at x, y; f from 0 to 1 is how high the red column stands. */
  function thermo(x, y, h, f) { return box(x - 6, y - h, 12, h, '#ffffff', 6, 2) + '<rect class="column" x="' + (x - 2.5) + '" y="' + r1(y - 6 - f * (h - 16)) + '" width="5" height="' + r1(6 + f * (h - 16)) + '" fill="' + RED + '"/>' + dot(x, y + 3, 9, RED, LINE); }
  function fish(x, y, k) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + shape('M0,0 Q26,-22 58,0 L76,-14 V14 L58,0 Q26,22 0,0 Z', '#94a3b8') + dot(13, -3, 3, INK, INK) + path('M22,-9 Q28,0 22,9', LINE, 2) + '</g>'; }
  function can(x, y, c, h) { h = h || 40; return box(x, y - h, 24, h, c || '#f87171', 4) + path('M' + (x + 3) + ',' + (y - h + 7) + ' h18', '#ffffff', 3); }

  /* ---------- cases ---------- */
  var START = 5;   // kg of ice in each box at the start; `melt` = kg gone after 3 hours
  var PICK = { A: q('Thùng A', 'Box A'), B: q('Thùng B', 'Box B'), same: q('Hai thùng như nhau', 'Both the same') };
  function pair(id, a, b, melt, opts, answer, ask, why) { return { id: id, a: a, b: b, melt: melt, cause: melt[0] === melt[1] ? 'same' : melt[0] < melt[1] ? 'A' : 'B', keys: opts, opts: opts.map(function (k) { return PICK[k]; }), answer: answer, ask: ask, why: why }; }
  var PAIRS = [
    pair('r1', { t: 7 }, { t: 22 }, [2.7, 0.9], ['B', 'A', 'same'], 0, q('Thùng A xốp mỏng, thùng B xốp dày. Hai thùng cùng để trong râm.', 'Box A has thin foam, box B has thick foam. Both stand in the shade.'), q('Nhiệt phải đi qua lớp xốp dày hơn nên vào thùng B chậm hơn.', 'Heat has to cross a thicker layer of foam, so it enters box B more slowly.')),
    pair('r2', {}, { sun: true }, [1.2, 2.2], ['same', 'B', 'A'], 2, q('Hai thùng giống hệt nhau. Thùng A để trong râm, thùng B phơi nắng.', 'Two identical boxes. Box A is in the shade, box B is in the sun.'), q('Nắng làm vỏ thùng B nóng hơn không khí xung quanh, nên nhiệt vào nhanh hơn.', 'The sun makes the shell of box B hotter than the air around it, so heat enters faster.')),
    pair('r3', { wall: '#ffffff' }, { wall: '#475569' }, [1.2, 1.2], ['A', 'B', 'same'], 2, q('Thùng A sơn trắng, thùng B sơn đen. Cả hai để trong nhà, không có nắng chiếu tới.', 'Box A is painted white, box B black. Both are indoors, with no sunlight on them.'), q('Không có nắng thì màu sơn gần như không làm khác gì. Mang ra nắng, thùng đen mới nóng hơn.', 'Without sunlight the colour makes almost no difference. Out in the sun, the black one would get hotter.')),
    pair('r4', {}, { ajar: true }, [1.2, 2.5], ['B', 'A', 'same'], 1, q('Hai thùng giống hệt nhau. Thùng A đậy kín, thùng B nắp bị hở một khe.', 'Two identical boxes. Box A is shut tight, the lid of box B leaves a gap.'), q('Không khí ấm cứ lọt qua khe vào thùng B, mang nhiệt theo.', 'Warm air keeps slipping through the gap into box B and brings heat with it.')),
    pair('r5', { price: 1 }, { price: 3 }, [1.2, 1.2], ['A', 'same', 'B'], 1, q('Thùng B đắt gấp ba vì có in hình ngôi sao. Hai thùng cùng loại xốp, cùng cỡ, cùng dày, cùng đậy kín.', 'Box B costs three times as much because of its star. Same foam, same size, same thickness, both shut tight.'), q('Nhiệt chỉ “biết” thành thùng làm bằng gì, dày bao nhiêu, có kín không. Giá tiền không cản được nhiệt.', 'What matters is the material, the thickness and a tight lid. The price does not stop heat.')),
    pair('r6', { wall: '#94a3b8' }, {}, [4.4, 1.2], ['B', 'same', 'A'], 0, q('Thùng A bằng sắt, thùng B bằng xốp. Thành hai thùng dày bằng nhau, cùng để trong râm.', 'Box A is iron, box B is foam. Their walls are equally thick and both are in the shade.'), q('Sờ sắt thấy mát tay, nhưng sắt dẫn nhiệt tốt nên nhiệt vào thùng A rất nhanh.', 'Iron feels cool to the hand, but it conducts heat well, so heat enters box A very fast.'))
  ];
  var MOVE = { up: q('Tăng lên', 'Goes up'), down: q('Giảm xuống', 'Goes down'), same: q('Vẫn như cũ', 'Stays the same') };
  function temp(id, scene, from, to, opts, answer, ask, why) { return { id: id, scene: scene, from: from, to: to, cause: from === to ? 'same' : from < to ? 'up' : 'down', keys: opts, opts: opts.map(function (k) { return MOVE[k]; }), answer: answer, ask: ask, why: why }; }
  var TEMPS = [
    temp('s1', 'melt', 0, 0, ['up', 'same', 'down'], 1, q('Nhiệt kế cắm trong thau đá đang tan. Con bê thau từ phòng mát ra hiên nóng.', 'The thermometer stands in melting ice. You carry the basin from a cool room to a hot porch.'), q('Ngoài hiên đá tan nhanh hơn. Nhưng còn đá đang tan thì nhiệt kế vẫn chỉ 0 °C.', 'On the porch the ice melts faster. But while ice is still melting, the thermometer stays at 0 °C.')),
    temp('s2', 'water', 0, 5, ['up', 'down', 'same'], 0, q('Viên đá cuối cùng vừa tan hết, nước ở 0 °C. Thau vẫn để ngoài hiên nóng.', 'The last piece of ice has just melted and the water is at 0 °C. The basin is still on the hot porch.'), q('Hết đá rồi. Nhiệt vào thêm bao nhiêu đều làm nước nóng dần lên.', 'The ice is gone. From now on, all the heat that comes in warms the water.')),
    temp('s3', 'drop', 12, 5, ['down', 'same', 'up'], 0, q('Thau nước mát 12 °C. Con thả thêm mấy viên đá vào rồi khuấy đều.', 'A basin of cool water at 12 °C. You drop in some ice and stir.'), q('Đá lấy nhiệt của nước để tan, nên nước lạnh đi.', 'The ice takes heat from the water to melt, so the water gets colder.')),
    temp('s4', 'frozen', -15, -6, ['same', 'down', 'up'], 2, q('Khay đá vừa lấy ra khỏi tủ đông, nhiệt kế chỉ −15 °C. Con để khay trên bàn.', 'A tray of ice has just left the freezer at −15 °C. You put it on the table.'), q('Đá này còn lạnh hơn 0 °C. Nó phải ấm dần tới 0 °C rồi mới bắt đầu tan.', 'This ice is colder than 0 °C. It has to warm up to 0 °C before it starts to melt.')),
    temp('s5', 'bottle', 25, 17, ['same', 'up', 'down'], 2, q('Nhiệt kế cắm trong chai nước 25 °C. Con vùi chai vào giữa đá đang tan.', 'The thermometer is inside a bottle of water at 25 °C. You bury the bottle in melting ice.'), q('Nhiệt đi từ nước trong chai sang đá. Nước lạnh dần, còn đá tan bớt.', 'Heat goes from the water in the bottle to the ice. The water cools and some ice melts.')),
    temp('s6', 'more', 0, 0, ['down', 'same', 'up'], 1, q('Nhiệt kế cắm trong thau đá đang tan. Con đổ thêm một thau đá cũng đang tan vào.', 'The thermometer stands in melting ice. You add another basin of melting ice.'), q('Thêm đá đang tan thì giữ lạnh được lâu hơn, chứ không lạnh hơn 0 °C.', 'More melting ice keeps things cold for longer, but not colder than 0 °C.'))
  ];
  var GAMES = [
    { id: 'pairs', task: 'p8cb-t1', name: q('Thùng nào còn nhiều đá?', 'Which box keeps more ice?'), rule: q('Lúc đầu mỗi thùng có 5 kg đá đang tan. Ba giờ sau, thùng nào còn nhiều đá hơn?', 'Each box starts with 5 kg of melting ice. Three hours later, which one has more ice left?'), cases: PAIRS },
    { id: 'temps', task: 'p8cb-t2', name: q('Nhiệt kế chạy đi đâu?', 'Where does the thermometer go?'), rule: q('Trời đang nóng. Mười phút sau, số trên nhiệt kế thay đổi thế nào?', 'It is a hot day. Ten minutes later, how has the reading changed?'), cases: TEMPS }
  ];
  var NEED = 4;

  function big(x, y, s) { return KL.svg.t(x, y, s, s, { size: 44, weight: 800, fill: '#b45309' }); }
  function label(x, y, vi, en) { return KL.svg.t(x, y, vi, en, { size: 23, weight: 800, fill: INK }); }
  function star(x, y) { var s = 'M', i, a, r; for (i = 0; i < 10; i++) { a = -Math.PI / 2 + i * Math.PI / 5; r = i % 2 ? 7 : 17; s += (i ? ' L' : '') + r1(x + r * Math.cos(a)) + ',' + r1(y + r * Math.sin(a)); } return shape(s + ' Z', '#fbbf24', '#b45309'); }
  function one(x, o, name, left, open) {
    var t = o.t || 14, s = open ? chest(x, 84, 140, 90, o) + cubes(Math.round(left * 4), x + t + 2, 84 + 88 - t, 136 - 2 * t, 15) : shut(x, 84, 140, 90, o);
    if (!open && t !== 14) s += path('M' + (x + t) + ',88 V' + (174 - t) + ' H' + (x + 140 - t) + ' V88', '#64748b', 2.5, ' stroke-dasharray="6 5"');
    if (o.price === 3) s += open ? star(x + 108, 106) : star(x + 70, 128);
    if (o.sun) s += sun(x + 112, 34, 14);
    return s + label(x + 14, 38, name, name);
  }
  function kg(n) { var s = n.toFixed(1); return [s.replace('.', ',') + '\u00a0kg', s + '\u00a0kg']; }
  function drawPair(c, open) {
    var l = [START - c.melt[0], START - c.melt[1]], s = path('M200,20 V196', '#cbd5e1', 2) + one(32, c.a, 'A', l[0], open) + one(228, c.b, 'B', l[1], open);
    if (!open) return s + big(102, 220, '?') + big(298, 220, '?');
    return s + '<g class="found" data-cause="' + c.cause + '">' + label(102, 204, kg(l[0])[0], kg(l[0])[1]) + label(298, 204, kg(l[1])[0], kg(l[1])[1]) + '</g>';
  }
  function deg(n) { return (n < 0 ? '−' + -n : n) + '\u00a0°C'; }
  function level(n) { return (n + 20) / 50; }
  function basin(x, y, w, h, water) { return shape('M' + x + ',' + y + ' L' + (x + 16) + ',' + (y + h) + ' H' + (x + w - 16) + ' L' + (x + w) + ',' + y + ' Z', '#fef3c7') + (water ? shape('M' + (x + 5) + ',' + (y + h * 0.3) + ' L' + (x + 17) + ',' + (y + h - 3) + ' H' + (x + w - 17) + ' L' + (x + w - 5) + ',' + (y + h * 0.3) + ' Z', water, '#0284c7', 1.5) : ''); }
  function drawTemp(c, open) {
    var s = '', now = open ? c.to : c.from, k = c.scene, x = 130;
    if (k === 'frozen') s += box(50, 150, 160, 34, '#cbd5e1', 6) + [0, 1, 2, 3].map(function (i) { return cube(58 + 37 * i, 130, 32); }).join('');
    else s += basin(30, 104, 200, 86, WATER) + (k === 'melt' ? [[50, 127], [78, 128], [150, 128], [178, 127], [64, 103], [164, 103]] : k === 'more' ? [[50, 135], [78, 136], [150, 136], [178, 135], [44, 111], [72, 112], [156, 112], [184, 111], [58, 87], [170, 87]] : k === 'drop' ? (open ? [[64, 127], [152, 128], [180, 127]] : [[70, 40], [152, 34], [182, 62]]) : k === 'bottle' ? [[48, 127], [76, 128], [158, 128], [186, 127]] : []).map(function (p) { return cube(p[0], p[1], 24); }).join('');
    if (k === 'bottle') s += shape('M108,178 V104 Q108,92 120,88 V72 H140 V88 Q152,92 152,104 V178 Z', '#ecfeff');
    s += thermo(x, k === 'frozen' ? 152 : 162, 136, level(now));
    s += label(314, 62, deg(c.from), deg(c.from));
    if (!open) return s + big(314, 160, '?');
    return s + '<g class="found" data-cause="' + c.cause + '">' + path(c.cause === 'same' ? 'M294,100 H334 M294,112 H334' : c.cause === 'up' ? 'M314,124 V88 M302,100 L314,88 326,100' : 'M314,88 V124 M302,112 L314,124 326,112', '#b45309', 6) + label(314, 166, deg(c.to), deg(c.to)) + '</g>';
  }
  function draw(c, open) { return '<rect width="400" height="236" rx="16" fill="#f1f5f9"/>' + (c.id.charAt(0) === 'r' ? drawPair(c, open) : drawTemp(c, open)); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p8-cold-box-w', '.p8cb .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8cb .wk-seg{flex-wrap:wrap}.p8cb .wk-seg button{min-height:46px;min-width:48px}.p8cb .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8cb'), redraw = [];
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
    var pic = KL.svg.create(400, 236, { alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.') });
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

  mount.model = { marks: marks, PICK: PICK, MOVE: MOVE, PAIRS: PAIRS, TEMPS: TEMPS, GAMES: GAMES, NEED: NEED, START: START, level: level,
    draw: { path: path, shape: shape, box: box, dot: dot, cube: cube, cubes: cubes, chest: chest, shut: shut, sun: sun, thermo: thermo, fish: fish, can: can, basin: basin } };
  KL.registerWidget('p8-cold-box/ice-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
