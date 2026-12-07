/* [Claude] s3-use-wisely widgets (TNXH 3, Thực vật và động vật, Bài 16 Sử dụng hợp lí thực vật và động vật).
 * "forest": a forest picture with a stream and four big picture buttons (no dragging):
 *   Chặt cây quá nhiều / Trồng cây non / Vứt rác xuống suối / Nhặt rác ở suối.
 * The picture answers at once: trees turn into stumps, the soil dries, birds fly away; young trees fill the stumps
 * and the birds come back; litter makes the stream murky and the fish leave; picking litter brings the fish back.
 * Button set follows RA-SOAT-claude.md (s3-use-wisely, Bước 2): every button changes the forest or the stream.
 * Tasks (ticked by the widget through ctx.done): cut (too many trees cut, the birds are gone), plant (after cutting,
 * plant until the forest is full again, birds back), clean (after littering, the stream is clean again, fish back).
 * Pure model: KL.widgets['s3-use-wisely/forest'].model (tests/s3-use-wisely.test.js).
 * Drawing kit (draw) is shared with lesson.js so the lesson pictures and the widget look the same.
 * Picture classes (tests count them): "tree", "young", "stump", "bird", "fish", "trash".
 * All text and drawings are original.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  function q(vi, en) { return { vi: vi, en: en }; }

  /* ---------- pure model ---------- */
  var SLOTS = 6, CUT = 4, MAX_TRASH = 3;
  var ACTIONS = ['cut', 'plant', 'litter', 'clean'];
  var TASKS = ['cut', 'plant', 'clean'];
  var LABEL = {
    cut: q('Chặt cây quá nhiều', 'Cut too many trees'),
    plant: q('Trồng cây non', 'Plant young trees'),
    litter: q('Vứt rác xuống suối', 'Throw litter in the stream'),
    clean: q('Nhặt rác ở suối', 'Pick litter from the stream')
  };
  var MSG = {
    cut: q('Rừng thưa hẳn. Chim bay đi hết, đất khô cằn.', 'The forest is thin. The birds fly away and the soil dries.'),
    'cut-none': q('Không còn cây nào để chặt.', 'There are no trees left to cut.'),
    plant: q('Con trồng một cây non. Cây non cần nhiều năm mới lớn.', 'You plant a young tree. Young trees take years to grow.'),
    'plant-full': q('Rừng đủ cây rồi. Chim quay lại làm tổ.', 'The forest is full again. The birds come back to nest.'),
    'plant-none': q('Rừng đang đủ cây. Con hãy giữ gìn rừng.', 'The forest has all its trees. Take care of it.'),
    litter: q('Nước suối bẩn. Cá bơi đi mất.', 'The stream gets dirty. The fish swim away.'),
    'litter-max': q('Suối đầy rác rồi!', 'The stream is full of litter!'),
    clean: q('Con nhặt được một mẩu rác. Còn rác nữa đấy.', 'You picked up one piece. There is more litter.'),
    'clean-done': q('Suối sạch rồi. Cá quay về.', 'The stream is clean. The fish come back.'),
    'clean-none': q('Suối đang sạch, không có rác.', 'The stream is clean, there is no litter.')
  };

  function start() { return { slots: ['tree', 'tree', 'tree', 'tree', 'tree', 'tree'], trash: 0, cut: false, littered: false }; }
  function copy(s) { return { slots: s.slots.slice(), trash: s.trash, cut: s.cut, littered: s.littered }; }
  function standing(s) { return s.slots.filter(function (x) { return x !== 'stump'; }).length; }
  function birds(s) { var n = standing(s); return n >= SLOTS ? 3 : n >= 4 ? 1 : 0; }
  function fish(s) { return [3, 1, 0, 0][Math.max(0, Math.min(MAX_TRASH, s.trash))]; }
  function dry(s) { return standing(s) < 4; }
  /** One button press. Returns { state, msg } and never changes the state passed in. */
  function act(s, action) {
    var n = copy(s), key = action;
    if (action === 'cut') {
      var left = CUT;
      for (var i = 0; i < SLOTS && left > 0; i++) if (n.slots[i] !== 'stump') { n.slots[i] = 'stump'; left--; }
      if (left === CUT) key = 'cut-none'; else n.cut = true;
    } else if (action === 'plant') {
      var k = n.slots.indexOf('stump');
      if (k < 0) key = 'plant-none';
      else { n.slots[k] = 'young'; if (standing(n) === SLOTS) key = 'plant-full'; }
    } else if (action === 'litter') {
      if (n.trash >= MAX_TRASH) key = 'litter-max'; else { n.trash++; n.littered = true; }
    } else if (action === 'clean') {
      if (n.trash <= 0) key = 'clean-none'; else { n.trash--; if (n.trash === 0) key = 'clean-done'; }
    } else return { state: n, msg: null };
    return { state: n, msg: key };
  }
  /** Explore tasks this state completes. */
  function tasks(s) {
    var out = [];
    if (s.cut && birds(s) === 0) out.push('cut');
    if (s.cut && standing(s) === SLOTS && birds(s) === 3) out.push('plant');
    if (s.littered && s.trash === 0 && fish(s) === 3) out.push('clean');
    return out;
  }
  var model = { SLOTS: SLOTS, CUT: CUT, MAX_TRASH: MAX_TRASH, ACTIONS: ACTIONS, TASKS: TASKS, LABEL: LABEL, MSG: MSG,
    start: start, act: act, standing: standing, birds: birds, fish: fish, dry: dry, tasks: tasks };

  /* ---------- drawing kit (strings; local coords, base of the thing at 0,0) ---------- */
  function g(x, y, s, inner, cls) { return '<g' + (cls ? ' class="' + cls + '"' : '') + ' transform="translate(' + x + ',' + y + ')' + (s !== 1 ? ' scale(' + s + ')' : '') + '">' + inner + '</g>'; }
  var TREE = '<rect x="-7" y="-44" width="14" height="44" fill="#92400e"/><circle cy="-66" r="26" fill="#15803d"/>' +
    '<circle cx="-16" cy="-52" r="17" fill="#22c55e"/><circle cx="16" cy="-52" r="17" fill="#22c55e"/>';
  var YOUNG = '<rect x="-2.5" y="-30" width="5" height="30" fill="#a16207"/>' +
    '<ellipse cx="-9" cy="-30" rx="11" ry="6" fill="#4ade80" transform="rotate(-25 -9 -30)"/>' +
    '<ellipse cx="9" cy="-36" rx="11" ry="6" fill="#4ade80" transform="rotate(25 9 -36)"/><circle cy="-40" r="7" fill="#22c55e"/>';
  var STUMP = '<rect x="-12" y="-14" width="24" height="14" fill="#92400e"/><ellipse cy="-14" rx="12" ry="5" fill="#fcd34d" stroke="#92400e" stroke-width="2"/>';
  var BIRD = '<path d="M-15 0 Q-7 -11 0 0 Q7 -11 15 0" fill="none" stroke="#1e293b" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>';
  var FISH = '<ellipse rx="16" ry="9" fill="#f97316"/><path d="M13 0 L26 -9 L26 9Z" fill="#f97316"/><circle cx="-8" cy="-2" r="2.2" fill="#1e293b"/>';
  var TRASH = [
    '<g transform="rotate(35)"><rect x="-6" y="-14" width="12" height="26" rx="4" fill="#e2e8f0" stroke="#475569" stroke-width="2"/><rect x="-3" y="-20" width="6" height="7" fill="#475569"/></g>',
    '<path d="M-13 10 L-10 -7 H10 L13 10Z" fill="#f8fafc" stroke="#475569" stroke-width="2"/><path d="M-6 -7 Q0 -17 6 -7" fill="none" stroke="#475569" stroke-width="2"/>',
    '<rect x="-8" y="-10" width="16" height="21" rx="3" fill="#94a3b8" stroke="#475569" stroke-width="2"/><path d="M-8 -3 H8" stroke="#475569" stroke-width="2"/>'
  ];
  var DEER = '<path d="M-26 -30 Q-28 -46 -6 -46 H18 Q30 -46 28 -32 Q26 -24 16 -24 H-16 Q-26 -24 -26 -30Z" fill="#b45309"/>' +
    '<path d="M-18 -26 V0 M-10 -26 V0 M12 -26 V0 M20 -26 V0" stroke="#92400e" stroke-width="5" stroke-linecap="round"/>' +
    '<path d="M22 -42 L32 -62" stroke="#b45309" stroke-width="9" stroke-linecap="round"/><ellipse cx="38" cy="-64" rx="11" ry="7" fill="#b45309"/>' +
    '<circle cx="41" cy="-66" r="1.8" fill="#1e293b"/><path d="M32 -70 L28 -84 M28 -84 L22 -90 M28 -84 L32 -92 M38 -70 L42 -84 M42 -84 L38 -92 M42 -84 L48 -90" stroke="#78350f" stroke-width="3" stroke-linecap="round" fill="none"/>' +
    '<circle cx="-12" cy="-38" r="3" fill="#fde68a"/><circle cx="4" cy="-36" r="3" fill="#fde68a"/>';
  function kid(shirt) {
    return '<rect x="-7" y="-22" width="6" height="22" rx="3" fill="#1e3a8a"/><rect x="1" y="-22" width="6" height="22" rx="3" fill="#1e3a8a"/>' +
      '<rect x="-13" y="-56" width="26" height="36" rx="9" fill="' + (shirt || '#f472b6') + '"/>' +
      '<circle cy="-70" r="13" fill="#fcd9b6"/><path d="M-13 -72 Q-12 -86 0 -86 Q12 -86 13 -72 Q6 -79 -13 -72Z" fill="#1e293b"/>' +
      '<circle cx="-4" cy="-70" r="1.6" fill="#1e293b"/><circle cx="5" cy="-70" r="1.6" fill="#1e293b"/><path d="M-4 -64 Q0 -61 4 -64" stroke="#1e293b" stroke-width="1.6" fill="none"/>';
  }
  var CAN = '<path d="M-14 -22 H14 V0 H-14Z" fill="#0ea5e9"/><path d="M14 -16 L32 -30" stroke="#0ea5e9" stroke-width="5" stroke-linecap="round"/>' +
    '<path d="M-14 -16 Q-26 -12 -14 -4" stroke="#0369a1" stroke-width="3" fill="none"/><path d="M34 -26 l6 6 M36 -30 l8 2 M33 -22 l2 8" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round"/>';

  var TREE_X = [40, 100, 160, 220, 280, 340], BASE_Y = 192;
  var BIRD_AT = [[80, 46], [170, 30], [254, 54]];
  var FISH_AT = [[92, 232], [204, 240], [318, 230]];
  var TRASH_AT = [[150, 228], [258, 236], [56, 238]];
  var WATER = ['#7dd3fc', '#9fb8a8', '#a8a29e', '#8d7f6e'];

  /** The forest scene (400×260 inner markup) for a state; opts.deer adds two deer. */
  function scene(s, opts) {
    opts = opts || {};
    var out = '<rect width="400" height="260" rx="16" fill="#e0f2fe"/><circle cx="362" cy="36" r="20" fill="#fde047"/>' +
      '<path d="M0 142 Q100 122 200 140 T400 134 V208 H0Z" fill="' + (dry(s) ? '#e7d3a1' : '#bbf7d0') + '" class="ground"/>';
    if (dry(s)) out += '<path d="M60 170 l10 8 l-6 8 M300 160 l-8 10 l8 6 M190 176 l12 -4 l4 10" stroke="#a16207" stroke-width="2" fill="none"/>';
    s.slots.forEach(function (k, i) { out += g(TREE_X[i], BASE_Y, 1, k === 'tree' ? TREE : k === 'young' ? YOUNG : STUMP, k); });
    if (opts.deer) out += g(128, 200, 0.8, DEER, 'deer') + g(250, 204, 0.7, DEER, 'deer');
    for (var b = 0; b < birds(s); b++) out += g(BIRD_AT[b][0], BIRD_AT[b][1], 1, BIRD, 'bird');
    out += '<path d="M0 204 Q100 192 200 204 T400 200 V244 Q400 260 384 260 H16 Q0 260 0 244Z" fill="' + WATER[Math.min(s.trash, MAX_TRASH)] + '" class="stream"/>' +
      '<path d="M30 216 q10 -5 20 0 M240 220 q10 -5 20 0 M340 246 q10 -5 20 0" stroke="#f8fafc" stroke-width="2" fill="none" opacity=".7"/>';
    for (var f = 0; f < fish(s); f++) out += g(FISH_AT[f][0], FISH_AT[f][1], 1, FISH, 'fish');
    for (var t = 0; t < s.trash; t++) out += g(TRASH_AT[t][0], TRASH_AT[t][1], 1, TRASH[t], 'trash');
    return out;
  }
  function svg(inner, h, w) { return '<svg viewBox="0 0 ' + (w || 400) + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>'; }

  /* button icons (48×48) */
  var ICON = {
    cut: '<rect x="22" y="8" width="5" height="34" rx="2" fill="#92400e" transform="rotate(30 24 25)"/><path d="M10 12 Q16 4 26 10 L22 22 Q14 22 10 12Z" fill="#64748b" transform="rotate(30 24 25)"/>',
    plant: '<path d="M10 36 H38 L34 46 H14Z" fill="#b45309"/><path d="M24 36 V20" stroke="#a16207" stroke-width="3"/><ellipse cx="17" cy="20" rx="8" ry="4.5" fill="#22c55e" transform="rotate(-25 17 20)"/><ellipse cx="31" cy="16" rx="8" ry="4.5" fill="#22c55e" transform="rotate(25 31 16)"/>',
    litter: '<path d="M4 38 Q24 30 44 38 V46 H4Z" fill="#9fb8a8"/>' + g(24, 22, 0.9, TRASH[0]) + '<path d="M36 10 v10 M31 16 l5 5 l5 -5" stroke="#dc2626" stroke-width="3" fill="none" stroke-linecap="round"/>',
    clean: '<path d="M4 38 Q24 30 44 38 V46 H4Z" fill="#7dd3fc"/>' + g(18, 24, 0.8, TRASH[1]) + '<path d="M36 22 v-12 M31 15 l5 -5 l5 5" stroke="#15803d" stroke-width="3" fill="none" stroke-linecap="round"/>'
  };

  /* ---------- the widget ---------- */
  function forest(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi;
    KL.ui.addStyle('s3-use-wisely', '.uw{display:flex;flex-direction:column;gap:.6rem}' +
      '.uw-pic svg{display:block;width:100%;max-width:520px;height:auto;margin:auto}' +
      '.uw-acts{display:grid;grid-template-columns:repeat(2,1fr);gap:.5rem}' +
      '.uw-acts button{display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:.2rem;min-height:56px;padding:.4rem .3rem;border:3px solid var(--line);border-radius:14px;background:#fff;cursor:pointer;font-weight:800;font-size:1rem;line-height:1.2;text-align:center}' +
      '.uw-acts button svg{flex:0 0 auto;width:44px;height:44px}' +
      '.uw .wk-btn{min-height:48px}');
    var st = start(), ticked = {};
    var wrap = h('div.uw', { 'data-role': 'uw-board' });
    var pic = h('div.uw-pic', { 'data-role': 'scene' });
    var count = h('div.wk-value', { 'aria-live': 'polite', 'data-role': 'count' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var acts = h('div.uw-acts', { role: 'group', 'data-role': 'acts' }, ACTIONS.map(function (a) {
      var b = h('button', { type: 'button', 'data-value': a });
      b.innerHTML = svg(ICON[a], 48, 48).replace('<svg ', '<svg aria-hidden="true" ');
      b.appendChild(bi(LABEL[a]));
      b.addEventListener('click', function () { press(a); });
      return b;
    }));
    var reset = h('button.wk-btn', { type: 'button', 'data-role': 'reset' }, bi(q('Làm lại', 'Start again')));
    reset.addEventListener('click', function () { st = start(); KL.ui.clear(msg); draw(); });

    function say(b) { KL.ui.clear(msg).appendChild(bi(b)); if (KL.speak && KL.speak.say) KL.speak.say(b); }
    function draw() {
      pic.innerHTML = svg(scene(st), 260);
      pic.firstElementChild.setAttribute('role', 'img');
      pic.firstElementChild.setAttribute('aria-label', 'Rừng ' + standing(st) + ' cây, ' + birds(st) + ' chim, suối ' + fish(st) + ' cá');
      wrap.setAttribute('data-trees', String(standing(st)));
      wrap.setAttribute('data-birds', String(birds(st)));
      wrap.setAttribute('data-fish', String(fish(st)));
      wrap.setAttribute('data-trash', String(st.trash));
      KL.ui.clear(count).appendChild(bi(q('Cây: ' + standing(st) + ' · Chim: ' + birds(st) + ' · Cá: ' + fish(st),
        'Trees: ' + standing(st) + ' · Birds: ' + birds(st) + ' · Fish: ' + fish(st))));
    }
    function press(a) {
      var r = act(st, a);
      st = r.state;
      draw();
      if (r.msg) say(MSG[r.msg]);
      tasks(st).forEach(function (id) { if (!ticked[id]) { ticked[id] = true; ctx.done(id); } });
    }

    wrap.appendChild(pic); wrap.appendChild(count); wrap.appendChild(acts); wrap.appendChild(msg); wrap.appendChild(reset);
    host.appendChild(wrap);
    draw();
    say(q('Con chạm vào một nút rồi xem rừng và suối thay đổi.', 'Tap a button and watch the forest and stream change.'));
    return { destroy: function () {} };
  }
  forest.model = model;
  forest.draw = { g: g, scene: scene, svg: svg, kid: kid, TREE: TREE, YOUNG: YOUNG, STUMP: STUMP, BIRD: BIRD, FISH: FISH, TRASH: TRASH, DEER: DEER, CAN: CAN };
  KL.registerWidget('s3-use-wisely/forest', forest);
})(typeof window !== 'undefined' ? window : globalThis);
