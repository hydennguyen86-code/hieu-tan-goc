/* p6-weight-gravity/spring-scale: guess the pointer of a spring scale, or the mass of a mystery box, from one sample box.
 * - The pointer (for the mystery box: the mass) stays hidden until the child has guessed. One guess for each object.
 * - A missed object is closed. It opens again after ANOTHER object is guessed right; when every object left was missed, they all open
 *   again, so nobody gets stuck. Choosing the same object again opens nothing.
 * - The rule "10 times" is not printed here; the learning step gives it.
 * Pure model: weight(massKg) gives the rough weight in newtons on Earth (10 for each kilogram), or null. Masses are made up.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', MUTED = '#64748b', BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#c2410c', RED = '#b91c1c';
  function P(d, fill, edge, sw) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (edge || 'none') + '" stroke-width="' + (sw || 3) + '" stroke-linejoin="round" stroke-linecap="round"/>'; }
  function C(x, y, r, fill, edge, sw) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (fill || 'none') + '" stroke="' + (edge || 'none') + '" stroke-width="' + (sw || 3) + '"/>'; }
  function R(x, y, w, h, fill, edge, r, cls) { return '<rect' + (cls ? ' class="' + cls + '"' : '') + ' x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 0) + '" fill="' + fill + '" stroke="' + (edge || 'none') + '" stroke-width="3"/>'; }
  function T(x, y, vi, en, fill, gap) {   // gap = distance from the VI line down to the EN line
    function one(cls, dy, size, text, col) { return '<text' + cls + ' x="' + x + '" y="' + (y + dy) + '" text-anchor="middle" font-size="' + size + '" font-weight="800" fill="' + col + '">' + text + '</text>'; }
    if (!en) return one('', 0, 23, vi, fill || INK);
    return '<g class="bi-svg">' + one(' class="vi"', 0, 23, vi, fill || INK) + one(' class="en"', gap || 25, 18, en, MUTED) + '</g>';
  }
  /* A spring scale hanging from (x, y): max newtons, k px for each newton, lab = numbers written on it.
   * N = reading (null: the window is covered). The hook comes out as far as the pointer goes down. Gives the drawing and the hook height. */
  function spring(x, y, N, max, k, lab) {
    var zero = y + 34, low = zero + max * k + 18, hook = low + 14 + (N || 0) * k, s = C(x, y + 8, 7, 'none', '#475569', 3), i;
    s += P('M' + x + ',' + low + ' L' + x + ',' + hook, null, '#475569', 4) + R(x - 38, y + 16, 76, low - y - 16, '#ffffff', BLUE, 10);
    if (N === null) return { s: s + T(x, zero + max * k / 2 + 8, '?'), hook: hook };
    for (i = 0; i <= max; i++) s += '<path class="tick" d="M' + (x + (i % 5 ? 18 : 10)) + ',' + (zero + i * k) + ' L' + (x + 28) + ',' + (zero + i * k) + '" stroke="#475569" stroke-width="' + (i % 5 ? 1.5 : 2.5) + '"/>';
    lab.forEach(function (v) { s += T(x - 16, zero + v * k + 8, String(v)); });
    s += '<path class="pointer" data-newton="' + N + '" d="M' + (x + 8) + ',' + (zero + N * k) + ' L' + (x + 34) + ',' + (zero + N * k) + '" stroke="' + RED + '" stroke-width="4.5"/>';
    return { s: s, hook: hook };
  }
  function w(vi, en) { return { vi: vi, en: en }; }
  function num(n) { return w(String(n).replace('.', ','), String(n)); }
  function withUnit(n, u) { var t = num(n); return w(t.vi + ' ' + u, t.en + ' ' + u); }

  /* ok = place of the right choice */
  var ITEMS = [
    { id: 'apple', massKg: 0.2, reverse: false, name: w('Quả táo', 'Apple'), choices: [0.2, 2, 20, 200], ok: 1 },
    { id: 'book', massKg: 0.4, reverse: false, name: w('Quyển sách', 'Book'), choices: [0.4, 1, 2, 4], ok: 3 },
    { id: 'bag', massKg: 0.8, reverse: false, name: w('Túi cam', 'Bag of oranges'), choices: [8, 18, 40, 80], ok: 0 },
    { id: 'mystery', massKg: 1.2, reverse: true, name: w('Hộp bí mật', 'Mystery box'), choices: [0.12, 0.6, 1.2, 12], ok: 2 }
  ];
  var SAMPLE = 0.5;

  function weight(massKg) {
    if (typeof massKg !== 'number' || !isFinite(massKg) || massKg < 0) return null;
    return Math.round(massKg * 10 * 100) / 100;
  }

  /* ---------- state ---------- */
  function createState() { return { at: 0, ok: {}, lock: {}, seen: {}, last: '' }; }
  function item(s) { return ITEMS[s.at]; }
  function closed(s) { return !!(s.ok[item(s).id] || s.lock[item(s).id]); }
  function pick(s, id) {
    ITEMS.forEach(function (it, i) { if (it.id === id) s.at = i; });
    if (s.last === 'all') { s.lock = {}; s.seen = {}; }
    s.last = '';
  }
  /** One guess; returns the tasks earned by it. */
  function guess(s, i) {
    var it = item(s), n, tasks = [];
    if (closed(s) || !(i in it.choices)) return tasks;
    s.seen[it.id] = i;
    if (i !== it.ok) {
      s.lock[it.id] = true;
      s.last = ITEMS.every(function (x) { return s.ok[x.id] || s.lock[x.id]; }) ? 'all' : 'miss';
      return tasks;
    }
    s.ok[it.id] = true; s.last = 'hit';
    Object.keys(s.lock).forEach(function (k) { delete s.seen[k]; }); s.lock = {};
    n = Object.keys(s.ok).length;
    if (n >= 2) tasks.push('try-two');
    if (n === ITEMS.length) tasks.push('try-all');
    return tasks;
  }

  /* ---------- picture: the sample on the left, the chosen object on the right ---------- */
  function parcel(fill, edge) { return P('M0,0 L0,12 M-50,12 L50,12 L50,80 L-50,80 Z', fill, edge); }
  var ART = {
    apple: P('M0,0 L0,14', null, '#78350f', 4) + P('M0,16 Q-22,4 -24,26 Q-22,50 -8,50 Q0,46 8,50 Q22,50 24,26 Q22,4 0,16 Z', '#ef4444', '#991b1b') + P('M2,10 Q12,-2 22,4 Q14,14 2,10 Z', '#4ade80', GREEN, 2),
    book: P('M0,0 L0,12 M-24,12 L24,12 L24,62 L-24,62 Z M-16,12 L-16,62', '#93c5fd', BLUE) + P('M-6,26 L14,26 M-6,36 L14,36', null, BLUE),
    bag: P('M0,0 L-22,24 M0,0 L22,24', null, '#a16207') + [[-15, 26], [15, 26], [0, 22], [-24, 42], [0, 42], [24, 42]].map(function (d) { return C(d[0], d[1], 12, '#fb923c', '#c2410c', 2.5); }).join('') + P('M-40,30 L40,30 L32,66 L-32,66 Z', 'none', '#a16207'),
    mystery: ''
  };
  function kilo(x, y, text) { return text === '?' ? T(x, y, '? kg') : T(x, y, text.vi + ' kg', text.en + ' kg', INK, 23); }
  function renderSvg(it, open) {
    var shown = open || it.reverse, a = spring(104, 2, weight(SAMPLE), 15, 7, [0, 5, 10]), b = spring(296, 2, shown ? weight(it.massKg) : null, 15, 7, [0, 5, 10]);
    var s = '<svg viewBox="0 0 400 356" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="400" height="356" rx="12" fill="#f8fafc"/>' + a.s + b.s;
    s += '<g transform="translate(104 ' + a.hook + ')">' + parcel('#fef3c7', '#a16207') + '</g>' + kilo(104, a.hook + 41, num(SAMPLE));
    s += '<g transform="translate(296 ' + b.hook + ')">' + (it.reverse ? parcel('#ddd6fe', '#6d28d9') : ART[it.id]) + '</g>';
    s += kilo(296, it.reverse ? b.hook + 41 : b.hook + 90, it.reverse && !open ? '?' : num(it.massKg));
    return s + '</svg>';
  }

  /* ---------- words, always worked out from the state ---------- */
  function message(s) {
    var it = item(s), id = it.id, r = withUnit(it.reverse ? it.massKg : weight(it.massKg), it.reverse ? 'kg' : 'N'), left = ITEMS.length - Object.keys(s.ok).length;
    var it2 = it.reverse ? w('Trong hộp là ' + r.vi + '.', 'The box holds ' + r.en + '.') : w('Kim chỉ gần ' + r.vi + '.', 'The pointer shows nearly ' + r.en + '.');
    if (s.ok[id]) return { tone: 'ok', vi: 'Đúng rồi. ' + it2.vi + (left ? ' Con chọn vật khác.' : ' Con đã đoán đúng cả 4 vật.'), en: 'Right. ' + it2.en + (left ? ' Pick another object.' : ' You got all 4 objects.') };
    if (s.lock[id]) return { tone: 'warn', vi: 'Chưa khớp. ' + it2.vi + (s.last === 'all' ? ' Con chọn một vật bất kì, các vật đoán sai sẽ mở lại.' : ' Con so với hộp mẫu, rồi đoán vật khác.'), en: 'Not a match. ' + it2.en + (s.last === 'all' ? ' Pick any object: the missed ones open again.' : ' Compare with the sample box, then guess another object.') };
    return it.reverse ? { tone: '', vi: 'Kim đã chỉ sẵn. Con đoán hộp này bao nhiêu kilôgam?', en: 'The pointer is there already. How many kilograms is this box?' } : { tone: '', vi: 'Mặt số đang bị che. Con đoán kim chỉ bao nhiêu niutơn?', en: 'The window is covered. How many newtons will the pointer show?' };
  }

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi, clear = ui.clear, state = createState();
    ui.addStyle('p6-wg-scale2',
      '.p6wg-wrap [data-role="picture"] svg{display:block;width:100%;max-width:440px;margin:8px auto;border:1px solid #cbd5e1;border-radius:12px}' +
      '.p6wg-wrap .wk-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:8px 0}.p6wg-wrap .wk-label{display:block;margin-top:8px}.p6wg-wrap .wk-seg button,.p6wg-wrap .wk-btn{min-height:44px;min-width:44px}' +
      '.p6wg-wrap .wk-seg button[aria-pressed="true"]{background:#dbeafe;color:#1e3a8a;border-color:#1d4ed8}' +
      '.p6wg-wrap .wk-seg button[aria-pressed="true"] .en{color:#334155}' +
      '.p6wg-wrap .wk-seg button:disabled{cursor:default;opacity:.6}.p6wg-wrap .wk-seg button[aria-pressed="true"]:disabled{opacity:1}' +
      '.p6wg-wrap .wk-seg button.hit{background:#dcfce7;color:#14532d;border-color:#15803d}' +
      '.p6wg-wrap [data-role="msg"].ok{background:#dcfce7;color:#14532d}.p6wg-wrap [data-role="msg"].warn{background:#fef3c7;color:#713f12}' +
      '.p6wg-wrap [data-role="msg"] .en{color:#334155}');
    var pic = h('div', { 'data-role': 'picture' }), names = {}, choices = [];
    var items = h('div.wk-seg', { role: 'group', 'data-role': 'items' }), row = h('div.wk-seg', { role: 'group', 'data-role': 'guess-row' });
    var msg = h('div.wk-msg', { 'data-role': 'msg', role: 'status', 'aria-live': 'polite' });
    ITEMS.forEach(function (it) { names[it.id] = h('button', { type: 'button', 'data-role': 'item-' + it.id, onclick: function () { pick(state, it.id); render(); } }); items.appendChild(names[it.id]); });
    [0, 1, 2, 3].forEach(function (i) {
      choices[i] = h('button', { type: 'button', 'data-role': 'guess-' + i, onclick: function () { guess(state, i).forEach(function (t) { if (ctx && ctx.done) ctx.done(t); }); render(); } });
      row.appendChild(choices[i]);
    });
    host.appendChild(h('div.p6wg-wrap', null, [h('div.wk-label', null, bi(w('Con chọn vật để treo:', 'Pick an object to hang:'))), items, pic, h('div.wk-label', null, bi(w('Con đoán:', 'Your guess:'))), row, msg]));

    function render() {   // the buttons stay the same nodes, so the keyboard keeps its place
      var it = item(state), t = message(state), shut = closed(state);
      ITEMS.forEach(function (x) {
        var mark = state.ok[x.id] ? ' ✓' : state.lock[x.id] ? ' ↺' : '';
        clear(names[x.id]).appendChild(bi(w(x.name.vi + mark, x.name.en + mark)));
        names[x.id].setAttribute('aria-pressed', String(x === it));
      });
      pic.innerHTML = renderSvg(it, shut);
      choices.forEach(function (b, i) {
        clear(b).appendChild(bi(withUnit(it.choices[i], it.reverse ? 'kg' : 'N')));
        b.setAttribute('aria-pressed', String(state.seen[it.id] === i));
        b.setAttribute('aria-disabled', String(shut));
      });
      msg.setAttribute('class', 'wk-msg' + (t.tone ? ' ' + t.tone : ''));
      clear(msg).appendChild(bi(w(t.vi, t.en)));
    }
    render();
    return { destroy: function () { clear(host); } };
  }

  mount.model = { weight: weight, ITEMS: ITEMS, SAMPLE: SAMPLE, createState: createState, pick: pick, guess: guess, message: message, renderSvg: renderSvg };
  KL.registerWidget('p6-weight-gravity/spring-scale', mount);
})(typeof window !== 'undefined' ? window : globalThis);
