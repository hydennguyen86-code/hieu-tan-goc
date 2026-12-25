/* b6-organisms/level-order: five picture cards from one plant, to be put in order from the smallest part to the whole plant.
 * - Nothing is judged before "Check". Tapping a chosen card again takes it back.
 * - The first wrong Check closes that set. It opens again after ANOTHER set is ordered fully right; when every set left was missed,
 *   they all open again as soon as the child moves on, so nobody gets stuck. "Start again" opens nothing.
 * - The names of the five levels appear only when a set is right. All sets are plants.
 * Pure model: KL.widgets['b6-organisms/level-order'].model (no DOM). Drawings and texts are self-made, not to scale.
 */
(function (root) {
  'use strict';
  var KL = root.KL, INK = '#1e293b', GREEN = '#15803d';
  function w(vi, en) { return { vi: vi, en: en }; }

  var LEVELS = [
    { id: 'cell', vi: 'Tế bào', en: 'Cell' }, { id: 'tissue', vi: 'Mô', en: 'Tissue' }, { id: 'organ', vi: 'Cơ quan', en: 'Organ' },
    { id: 'system', vi: 'Hệ cơ quan', en: 'Organ system' }, { id: 'organism', vi: 'Cơ thể', en: 'Organism' }
  ];
  var SETS = [
    { id: 'rose', name: w('Cây hoa hồng', 'Rose plant'), show: ['organ', 'cell', 'organism', 'tissue', 'system'],
      cards: { cell: w('Một ô trong thịt lá', 'One box inside a leaf'), tissue: w('Lớp thịt lá', 'Green layer in a leaf'), organ: w('Chiếc lá', 'A leaf'), system: w('Thân, lá và hoa', 'Stem, leaves and flower'), organism: w('Cả cây hồng', 'The whole rose plant') } },
    { id: 'rice', name: w('Cây lúa', 'Rice plant'), show: ['system', 'organ', 'tissue', 'organism', 'cell'],
      cards: { cell: w('Một ô có lông hút', 'One box with a root hair'), tissue: w('Lớp vỏ ngoài của rễ', 'Outer layer of a root'), organ: w('Một chiếc rễ', 'One root'), system: w('Cả bộ rễ', 'All the roots together'), organism: w('Cả cây lúa', 'The whole rice plant') } },
    { id: 'daisy', name: w('Cây hoa cúc', 'Daisy plant'), show: ['tissue', 'organism', 'system', 'cell', 'organ'],
      cards: { cell: w('Một ô trên cánh hoa', 'One box on a petal'), tissue: w('Lớp vỏ cánh hoa', 'Skin of a petal'), organ: w('Bông hoa', 'A flower'), system: w('Thân, lá và hoa', 'Stem, leaves and flower'), organism: w('Cả cây cúc', 'The whole daisy plant') } },
    { id: 'tomato', name: w('Cây cà chua', 'Tomato plant'), show: ['organism', 'tissue', 'organ', 'cell', 'system'],
      cards: { cell: w('Một ô trên vỏ thân', 'One box on the stem skin'), tissue: w('Lớp vỏ thân', 'Skin of the stem'), organ: w('Thân cây', 'The stem'), system: w('Thân, lá và quả', 'Stem, leaves and fruit'), organism: w('Cả cây cà chua', 'The whole tomato plant') } }
  ];

  function levelOrder() { return LEVELS.map(function (l) { return l.id; }); }
  function prefixOk(seq) { var o = levelOrder(); return seq.every(function (id, i) { return id === o[i]; }); }
  function checkOrder(seq) { return Array.isArray(seq) && seq.length === LEVELS.length && prefixOk(seq); }

  /* ---------- state ---------- */
  function createState() { return { at: 0, picks: {}, ok: {}, lock: {}, again: false, note: '' }; }
  function setOf(s) { return SETS[s.at]; }
  function picksOf(s) { return s.picks[setOf(s).id] || []; }
  function closed(s) { var id = setOf(s).id; return !!(s.ok[id] || s.lock[id]); }
  function reopen(s) { Object.keys(s.lock).forEach(function (k) { delete s.picks[k]; }); s.lock = {}; s.again = false; }
  function toggle(s, id) {
    if (closed(s)) return false;
    var p = picksOf(s), i = p.indexOf(id);
    s.picks[setOf(s).id] = i < 0 ? p.concat([id]) : p.filter(function (x) { return x !== id; });
    s.note = ''; return true;
  }
  function restart(s) { if (!closed(s)) { s.picks[setOf(s).id] = []; s.note = ''; } }
  function next(s) {
    if (s.again) reopen(s);
    var n = SETS.length, to = (s.at + 1) % n;
    for (var k = 1; k < n; k++) { var id = SETS[(s.at + k) % n].id; if (!s.ok[id] && !s.lock[id]) { to = (s.at + k) % n; break; } }
    s.at = to; s.note = '';
  }
  /** Judges the cards on the table; returns the tasks earned by this press. */
  function check(s) {
    if (closed(s)) return [];
    var p = picksOf(s), id = setOf(s).id, tasks = [];
    if (p.length < 2) { s.note = 'few'; return tasks; }
    if (prefixOk(p.slice(0, 2))) tasks.push('start-order');
    if (!prefixOk(p)) { s.lock[id] = true; s.note = ''; s.again = SETS.every(function (x) { return s.ok[x.id] || s.lock[x.id]; }); return tasks; }
    if (p.length < 5) { s.note = 'sofar'; return tasks; }
    s.ok[id] = true; reopen(s); s.note = ''; tasks.push('full-order'); return tasks;
  }

  /* ---------- pictures: each card is drawn in the box -50..50 by -38..38 ---------- */
  function P(d, fill, edge, sw) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (edge || 'none') + '" stroke-width="' + (sw || 2.5) + '" stroke-linejoin="round" stroke-linecap="round"/>'; }
  function C(x, y, r, fill, edge) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + (edge || 'none') + '" stroke-width="2"/>'; }
  function R(x, y, a, b, fill, edge) { return '<rect x="' + x + '" y="' + y + '" width="' + a + '" height="' + b + '" rx="4" fill="' + fill + '" stroke="' + edge + '" stroke-width="2.5"/>'; }
  function at(x, y, k, inner) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + inner + '</g>'; }
  var LOOK = { rose: ['#86efac', GREEN], rice: ['#fef3c7', '#a16207'], daisy: ['#fdf4ff', '#a21caf'], tomato: ['#d9f99d', '#4d7c0f'] };
  function cellAt(set, x, y, a, b) {
    var c = LOOK[set];
    if (set === 'rice') return P('M' + x + ',' + y + ' h' + a + ' v' + (b * 0.35) + ' h' + (a * 0.9) + ' v' + (b * 0.3) + ' h' + (-a * 0.9) + ' v' + (b * 0.35) + ' h' + (-a) + ' Z', c[0], c[1]) + C(x + a / 2, y + b / 2, Math.min(a, b) / 6, c[1]);
    var dots = set === 'rose' ? [[0.22, 0.25], [0.78, 0.25], [0.22, 0.75], [0.78, 0.75]].map(function (d) { return C(x + a * d[0], y + b * d[1], Math.min(a, b) / 11, GREEN); }).join('') : '';
    return R(x, y, a, b, c[0], c[1]) + dots + C(x + a / 2, y + b / 2, Math.min(a, b) / 7, c[1]);
  }
  function leaf(x, y, k, flip) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + (flip ? -k : k) + ' ' + k + ')">' + P('M0,0 Q8,-18 30,-16 Q26,6 0,0 Z M0,0 Q14,-6 24,-11', '#4ade80', GREEN) + '</g>'; }
  function bloom(set) {
    var c = set === 'rose' ? ['#fb7185', '#9f1239'] : ['#ffffff', '#a21caf'], s = '';
    for (var i = 0; i < 8; i++) s += '<g transform="rotate(' + i * 45 + ')"><ellipse cx="0" cy="-19" rx="7" ry="13" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="2"/></g>';
    return s + C(0, 0, 9, '#facc15', '#a16207');
  }
  function shoot(set) {   // stands on y = 0
    if (set === 'rice') return P('M0,0 Q-4,-22 -22,-34 M0,0 Q-2,-26 -8,-42 M0,0 Q4,-24 22,-32', null, GREEN, 4) + P('M0,0 Q4,-34 14,-44 Q22,-46 26,-38', null, '#a16207', 3) + [[14, -44], [20, -45], [25, -41], [27, -35]].map(function (d) { return C(d[0], d[1], 3, '#facc15', '#a16207'); }).join('');
    var top = set === 'tomato' ? C(-13, -38, 7, '#ef4444', '#991b1b') + C(12, -42, 7, '#ef4444', '#991b1b') + P('M0,-44 L-10,-44 M0,-48 L10,-48', null, GREEN) : at(0, -46, 0.42, bloom(set));
    return P('M0,0 L0,-48', null, GREEN, 4) + leaf(0, -8, 0.9) + leaf(0, -16, 0.9, true) + top;
  }
  function roots() { return P('M0,0 L0,24 M0,4 L-14,18 M0,4 L14,18 M-8,12 L-20,14 M8,12 L20,14 M0,14 L-7,25 M0,14 L7,25', null, '#92400e', 3); }
  function art(set, level) {
    var i, j, s = '';
    if (level === 'cell') return set === 'rice' ? cellAt(set, -26, -22, 28, 44) : cellAt(set, -23, -19, 46, 38);
    if (level === 'tissue') {
      if (set === 'rice') { for (i = 0; i < 4; i++) s += cellAt(set, -18, -35 + i * 17.5, 20, 17.5); return s; }
      for (i = 0; i < 4; i++) for (j = 0; j < 3; j++) s += cellAt(set, -42 + i * 21, -30 + j * 20, 21, 20);
      return s;
    }
    if (level === 'organ') {
      if (set === 'rose') return at(-32, 20, 2.1, leaf(0, 0, 1));
      if (set === 'rice') return P('M-7,-34 Q-8,10 0,34 Q8,10 7,-34 Z', '#fde68a', '#92400e') + P('M-8,-12 L-19,-7 M-7,2 L-18,7 M-5,14 L-15,19 M8,-12 L19,-7 M7,2 L18,7 M5,14 L15,19', null, '#92400e', 2);
      if (set === 'daisy') return bloom(set);
      return P('M-8,34 L-6,-34 L6,-34 L8,34 Z', '#86efac', GREEN) + P('M-1,24 L0,-24', null, GREEN, 2);
    }
    if (level === 'system') return set === 'rice' ? at(0, -30, 2.3, roots()) : at(0, 34, 1.22, shoot(set));
    return P('M-44,10 L44,10', null, '#a8a29e', 3) + at(0, 10, 0.86, shoot(set)) + at(0, 10, 0.95, roots());
  }
  function mini(set, level) { return '<svg viewBox="-50 -38 100 76" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' + art(set, level) + '</svg>'; }
  function label(x, y, l) {
    return '<g class="bi-svg"><text class="vi" x="' + x + '" y="' + y + '" text-anchor="middle" font-size="23" font-weight="800" fill="' + INK + '">' + l.vi + '</text><text class="en" x="' + x + '" y="' + (y + 24) + '" text-anchor="middle" font-size="18" font-weight="700" fill="#475569">' + l.en + '</text></g>';
  }
  function renderSvg(picks, setIdx, state) {   // state: 'ok' shows the level names, 'miss' and '' do not
    var set = (SETS[setIdx] || SETS[0]).id, edge = state === 'ok' ? GREEN : state === 'miss' ? '#b45309' : '#94a3b8';
    var s = '<svg viewBox="0 0 400 288" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="400" height="288" rx="12" fill="#f8fafc"/>';
    LEVELS.forEach(function (l, i) {
      var a = i < 3 ? 124 : 180, x = i < 3 ? 8 + i * 130 : 14 + (i - 3) * 192, y = i < 3 ? 8 : 148, mid = x + a / 2;
      s += '<rect class="slot" data-card="' + (picks[i] || '') + '" x="' + x + '" y="' + y + '" width="' + a + '" height="132" rx="12" fill="#ffffff" stroke="' + edge + '" stroke-width="' + (picks[i] ? 3 : 2) + '"' + (picks[i] ? '' : ' stroke-dasharray="6 6"') + '/>';
      if (picks[i]) s += at(mid, y + 43, 0.95, art(set, picks[i]));
      if (state === 'ok') s += label(mid, y + 101, l);
      else s += '<text x="' + mid + '" y="' + (y + 112) + '" text-anchor="middle" font-size="25" font-weight="800" fill="#475569">' + (i + 1) + '</text>';
    });
    return s + '</svg>';
  }

  /* ---------- words, always worked out from the state ---------- */
  function message(s) {
    var id = setOf(s).id, n = picksOf(s).length;
    if (s.ok[id]) return { tone: 'ok', vi: 'Đúng cả năm thẻ. Con xem tên từng cấp trong hình.', en: 'All five are right. See the name of each level in the picture.' };
    if (s.lock[id]) return { tone: 'warn', vi: 'Có thẻ chưa đúng chỗ. Phần nhỏ phải đứng trước phần chứa nó. ' + (s.again ? 'Các bộ làm sai sẽ mở lại khi con bấm Cây khác.' : 'Bộ này tạm đóng, con xếp đúng một cây khác rồi quay lại.'), en: 'Some card is out of place. A small part comes before the part that holds it. ' + (s.again ? 'The missed sets open again when you tap Another plant.' : 'This set is closed for now: order another plant, then come back.') };
    if (s.note === 'few') return { tone: '', vi: 'Con đặt ít nhất hai thẻ rồi hãy bấm Kiểm tra.', en: 'Place at least two cards before you tap Check.' };
    if (s.note === 'sofar') return { tone: 'ok', vi: 'Các thẻ này đã đúng chỗ. Con đặt tiếp cho đủ năm thẻ.', en: 'These cards are in place. Go on until all five are placed.' };
    return n ? { tone: '', vi: 'Đã đặt ' + n + ' thẻ. Bấm lại vào thẻ nào thì bỏ thẻ ấy ra.', en: 'Cards placed: ' + n + '. Tap a card again to take it back.' } : { tone: '', vi: 'Con bấm thẻ nhỏ nhất trước.', en: 'Tap the smallest part first.' };
  }

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi, clear = ui.clear, state = createState();
    ui.addStyle('b6-or-order',
      '.b6or-wrap [data-role="picture"] svg{display:block;width:100%;max-width:440px;margin:8px auto;border:1px solid #cbd5e1;border-radius:12px}' +
      '.b6or-wrap .wk-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:8px 0}.b6or-wrap .wk-label{display:block;margin-top:8px}.b6or-wrap .wk-seg button,.b6or-wrap .wk-btn{min-height:44px;min-width:44px}' +
      '.b6or-wrap .wk-seg button[aria-pressed="true"]{background:#dbeafe;color:#1e3a8a;border-color:#1d4ed8}' +
      '.b6or-wrap .wk-seg button[aria-pressed="true"] .en{color:#334155}' +
      '.b6or-wrap .wk-seg button:disabled{cursor:default;opacity:.6}.b6or-wrap .wk-seg button[aria-pressed="true"]:disabled{opacity:1}' +
      '.b6or-wrap .wk-seg button.hit{background:#dcfce7;color:#14532d;border-color:#15803d}' +
      '.b6or-wrap [data-role="msg"].ok{background:#dcfce7;color:#14532d}.b6or-wrap [data-role="msg"].warn{background:#fef3c7;color:#713f12}' +
      '.b6or-wrap [data-role="msg"] .en{color:#334155}');
    ui.addStyle('b6-or-cards', '.b6or-wrap [data-role="cards"]{display:grid;grid-template-columns:repeat(auto-fit,minmax(132px,1fr));gap:8px;margin:8px 0}.b6or-wrap [data-role="cards"] button{display:flex;flex-direction:column;align-items:center;gap:4px;white-space:normal}.b6or-wrap [data-role="cards"] svg{width:84px;height:64px;display:block}');
    var name = h('div.wk-value', { 'data-role': 'plant' }), pic = h('div', { 'data-role': 'picture' });
    var cards = h('div.wk-seg', { role: 'group', 'data-role': 'cards' });
    var msg = h('div.wk-msg', { 'data-role': 'msg', role: 'status', 'aria-live': 'polite' });
    function btn(role, text, act) { return h('button.wk-btn', { type: 'button', 'data-role': role, onclick: act }, bi(text)); }
    var checkBtn = btn('check', w('Kiểm tra', 'Check'), function () {
      check(state).forEach(function (t) { if (ctx && ctx.done) ctx.done(t); });
      render();
    });
    var again = btn('reset', w('Xếp lại', 'Start again'), function () { restart(state); render(); });
    var nextBtn = btn('next', w('Cây khác', 'Another plant'), function () { next(state); deal(); render(); });
    host.appendChild(h('div.b6or-wrap', null, [name, pic, h('div.wk-label', null, bi(w('Bấm các thẻ theo thứ tự từ nhỏ đến lớn.', 'Tap the cards from the smallest to the largest.'))), cards, h('div.wk-row', null, [checkBtn, again, nextBtn]), msg]));

    function deal() {   // five new cards; the buttons stay the same nodes until the next plant, so the keyboard keeps its place
      var set = setOf(state); clear(cards);
      set.show.forEach(function (id) {
        var art1 = h('span'); art1.innerHTML = mini(set.id, id);
        cards.appendChild(h('button', { type: 'button', 'data-role': 'lv-' + id, onclick: function () { if (toggle(state, id)) render(); } }, [art1, bi(set.cards[id])]));
      });
    }
    function render() {
      var set = setOf(state), p = picksOf(state), t = message(state);
      clear(name).appendChild(bi({ vi: set.name.vi + (state.ok[set.id] ? ' ✓' : ''), en: set.name.en + (state.ok[set.id] ? ' ✓' : '') }));
      pic.innerHTML = renderSvg(p, state.at, state.ok[set.id] ? 'ok' : state.lock[set.id] ? 'miss' : '');
      Array.prototype.forEach.call(cards.children, function (b, i) { b.setAttribute('aria-pressed', String(p.indexOf(set.show[i]) >= 0)); b.setAttribute('aria-disabled', String(closed(state))); });
      msg.setAttribute('class', 'wk-msg' + (t.tone ? ' ' + t.tone : ''));
      clear(msg).appendChild(bi({ vi: t.vi, en: t.en }));
    }
    deal(); render();
    return { destroy: function () { clear(host); } };
  }

  mount.model = { LEVELS: LEVELS, SETS: SETS, levelOrder: levelOrder, checkOrder: checkOrder, createState: createState, toggle: toggle, restart: restart, next: next, check: check, picksOf: picksOf, message: message, renderSvg: renderSvg, art: art };
  KL.registerWidget('b6-organisms/level-order', mount);
})(typeof window !== 'undefined' ? window : globalThis);
