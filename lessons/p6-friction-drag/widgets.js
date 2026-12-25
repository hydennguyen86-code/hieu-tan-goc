/* p6-friction-drag/push-box: three guesses about pushing crates, each judged only by "Check".
 * - rank: tap three floors from the smallest push to the largest. load: compare a light and a heavy crate on one floor.
 *   grip: choose the crate that is hardest to push when both the floor and the load differ.
 * - The push arrows appear only after Check. A missed challenge closes and opens again after ANOTHER one is right; when every one left
 *   was missed, they all open again, so nobody gets stuck. Changing the challenge opens nothing.
 * Pure model: roughness(surface) gives a rank and a level, or null. No numbers are claimed; arrow lengths only show smaller and larger.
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
  function w(vi, en) { return { vi: vi, en: en }; }

  var SURFACES = {
    ice: { id: 'ice', level: 'low', rank: 1, name: w('Băng trơn', 'Smooth ice') },
    wood: { id: 'wood', level: 'medium', rank: 2, name: w('Sàn gỗ', 'Wooden floor') },
    carpet: { id: 'carpet', level: 'high', rank: 3, name: w('Thảm nhám', 'Rough carpet') }
  };
  function roughness(surface) { return typeof surface === 'string' && Object.prototype.hasOwnProperty.call(SURFACES, surface) ? SURFACES[surface] : null; }

  /* rows: what is drawn from top to bottom; n = crates on top of each other */
  var CHALLENGES = [
    { id: 'rank', tab: w('Ba mặt sàn', 'Three floors'), ask: w('Bấm ba mặt sàn theo lực đẩy cần dùng, từ nhỏ đến lớn.', 'Tap the three floors by the push needed, from small to large.'),
      rows: [{ on: 'ice', n: 1 }, { on: 'carpet', n: 1 }, { on: 'wood', n: 1 }],
      options: [{ id: 'ice', t: SURFACES.ice.name }, { id: 'carpet', t: SURFACES.carpet.name }, { id: 'wood', t: SURFACES.wood.name }], answer: ['ice', 'wood', 'carpet'],
      hint: w('Mũi tên cho thấy: mặt càng nhám thì phải đẩy càng mạnh.', 'The arrows show it: the rougher the floor, the harder the push.') },
    { id: 'load', tab: w('Một thùng, ba thùng', 'One crate, three crates'), ask: w('Cùng sàn gỗ. Đẩy ba thùng chồng nhau, so với một thùng, cần lực thế nào?', 'The same wooden floor. Compared with one crate, what push do three stacked crates need?'),
      rows: [{ on: 'wood', n: 1 }, { on: 'wood', n: 3 }],
      options: [{ id: 'less', t: w('Nhỏ hơn', 'Smaller') }, { id: 'same', t: w('Như nhau', 'The same') }, { id: 'more', t: w('Lớn hơn', 'Larger') }], answer: ['more'],
      hint: w('Mũi tên cho thấy: thùng nặng ép xuống sàn mạnh hơn nên khó đẩy hơn.', 'The arrows show it: a heavy load presses harder on the floor, so it is harder to push.') },
    { id: 'grip', tab: w('Khó đẩy nhất', 'Hardest to push'), ask: w('Chỗ nào phải đẩy mạnh nhất?', 'Which one needs the hardest push?'),
      rows: [{ on: 'ice', n: 1 }, { on: 'ice', n: 2 }, { on: 'carpet', n: 1 }, { on: 'carpet', n: 2 }],
      options: [{ id: 'one-ice', t: w('1 thùng, băng', '1 crate, ice') }, { id: 'two-ice', t: w('2 thùng, băng', '2 crates, ice') }, { id: 'one-carpet', t: w('1 thùng, thảm', '1 crate, carpet') }, { id: 'two-carpet', t: w('2 thùng, thảm', '2 crates, carpet') }], answer: ['two-carpet'],
      hint: w('Con phải xem cả hai thứ: mặt sàn và số thùng.', 'Look at both things: the floor and the number of crates.') }
  ];

  /* ---------- state ---------- */
  function createState() { return { at: 0, picks: {}, ok: {}, lock: {}, last: '' }; }
  function now(s) { return CHALLENGES[s.at]; }
  function picksOf(s) { return s.picks[now(s).id] || []; }
  function closed(s) { return !!(s.ok[now(s).id] || s.lock[now(s).id]); }
  function reopen(s) { Object.keys(s.lock).forEach(function (k) { delete s.picks[k]; }); s.lock = {}; }
  function go(s, id) {
    CHALLENGES.forEach(function (c, i) { if (c.id === id) s.at = i; });
    if (s.last === 'all') reopen(s);
    s.last = '';
  }
  function pick(s, id) {
    var c = now(s), p = picksOf(s), i = p.indexOf(id);
    if (closed(s) || !c.options.some(function (x) { return x.id === id; })) return;
    s.picks[c.id] = i >= 0 ? p.filter(function (x) { return x !== id; }) : c.answer.length === 1 ? [id] : p.concat([id]);
    s.last = '';
  }
  /** Judges the choice; returns the tasks earned by this press. */
  function check(s) {
    var c = now(s), p = picksOf(s), n, tasks = [];
    if (closed(s)) return tasks;
    if (p.length < c.answer.length) { s.last = 'few'; return tasks; }
    if (p.join() !== c.answer.join()) {
      s.lock[c.id] = true;
      s.last = CHALLENGES.every(function (x) { return s.ok[x.id] || s.lock[x.id]; }) ? 'all' : 'miss';
      return tasks;
    }
    s.ok[c.id] = true; s.last = 'hit'; reopen(s);
    n = Object.keys(s.ok).length;
    if (n >= 2) tasks.push('try-two');
    if (n === CHALLENGES.length) tasks.push('try-all');
    return tasks;
  }

  /* ---------- picture ---------- */
  function push(row) { return 18 + 12 * roughness(row.on).rank * (0.4 + 0.6 * row.n); }   // px; only longer or shorter counts
  function ground(on, y) {
    var i, s;
    if (on === 'ice') return R(8, y, 384, 16, '#e0f2fe', '#7dd3fc') + P('M60,' + (y + 9) + ' L110,' + (y + 5) + ' M240,' + (y + 10) + ' L300,' + (y + 5), null, '#ffffff', 3);
    if (on === 'wood') return R(8, y, 384, 16, '#fcd34d', '#a16207') + P('M104,' + y + ' v16 M200,' + y + ' v16 M296,' + y + ' v16', null, '#a16207', 2);
    s = 'M10,' + y; for (i = 0; i < 47; i++) s += ' l4,-6 l4,6';
    return R(8, y, 384, 16, '#c4b5fd', '#6d28d9') + P(s, null, '#6d28d9', 2.5);
  }
  function box(x, y) { return P('M' + x + ',' + y + ' h56 v-32 h-56 Z', '#fdba74', '#9a3412') + P('M' + (x + 10) + ',' + y + ' v-32 M' + (x + 46) + ',' + y + ' v-32', null, '#9a3412', 2); }
  function renderSvg(c, open) {
    var y = 6, s = '';
    c.rows.forEach(function (r) {
      var i, len = push(r), foot, mid;
      y += r.n * 32 + 10; foot = y - (r.on === 'carpet' ? 5 : 1);
      s += ground(r.on, y);
      for (i = 0; i < r.n; i++) s += box(172, foot - i * 32);
      mid = foot - 16;
      if (open) s += '<path class="push" data-on="' + r.on + '" data-n="' + r.n + '" d="M' + Math.round(164 - len) + ',' + mid + ' L164,' + mid + ' M153,' + (mid - 8) + ' L164,' + mid + ' L153,' + (mid + 8) + '" fill="none" stroke="' + RED + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>';
      else s += T(136, mid + 8, '?');
      y += 18;
    });
    y += 6;
    return '<svg viewBox="0 0 400 ' + y + '" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="400" height="' + y + '" rx="12" fill="#f8fafc"/>' + s + '</svg>';
  }

  /* ---------- words, always worked out from the state ---------- */
  function message(s) {
    var c = now(s), n = picksOf(s).length, left = CHALLENGES.length - Object.keys(s.ok).length;
    if (s.ok[c.id]) return { tone: 'ok', vi: 'Đúng rồi. ' + c.hint.vi + (left ? ' Con mở thử thách khác.' : ''), en: 'Right. ' + c.hint.en + (left ? ' Open another challenge.' : '') };
    if (s.lock[c.id]) return { tone: 'warn', vi: 'Chưa khớp. ' + c.hint.vi + (s.last === 'all' ? ' Con chọn thử thách bất kì, các bài làm sai sẽ mở lại.' : ' Con làm thử thách khác rồi quay lại.'), en: 'Not a match. ' + c.hint.en + (s.last === 'all' ? ' Pick any challenge: the missed ones open again.' : ' Try another challenge, then come back.') };
    if (s.last === 'few') return c.answer.length > 1 ? { tone: '', vi: 'Con bấm đủ ba mặt sàn rồi hãy kiểm tra.', en: 'Tap all three floors before you check.' } : { tone: '', vi: 'Con chọn một ô rồi hãy kiểm tra.', en: 'Choose one before you check.' };
    if (c.answer.length > 1 && n) return { tone: '', vi: 'Đã xếp ' + n + ' mặt sàn. Bấm lại thì bỏ ra.', en: 'Floors placed: ' + n + '. Tap one again to take it back.' };
    return { tone: '', vi: 'Dấu hỏi là lực đẩy chưa biết. Con đoán trước nhé.', en: 'The question marks are pushes we do not know yet. Guess first.' };
  }

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi, clear = ui.clear, state = createState(), tabs = {};
    ui.addStyle('p6-fd-box2',
      '.p6fd-wrap [data-role="picture"] svg{display:block;width:100%;max-width:440px;margin:8px auto;border:1px solid #cbd5e1;border-radius:12px}' +
      '.p6fd-wrap .wk-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:8px 0}.p6fd-wrap .wk-label{display:block;margin-top:8px}.p6fd-wrap .wk-seg button,.p6fd-wrap .wk-btn{min-height:44px;min-width:44px}' +
      '.p6fd-wrap .wk-seg button[aria-pressed="true"]{background:#dbeafe;color:#1e3a8a;border-color:#1d4ed8}' +
      '.p6fd-wrap .wk-seg button[aria-pressed="true"] .en{color:#334155}' +
      '.p6fd-wrap .wk-seg button:disabled{cursor:default;opacity:.6}.p6fd-wrap .wk-seg button[aria-pressed="true"]:disabled{opacity:1}' +
      '.p6fd-wrap .wk-seg button.hit{background:#dcfce7;color:#14532d;border-color:#15803d}' +
      '.p6fd-wrap [data-role="msg"].ok{background:#dcfce7;color:#14532d}.p6fd-wrap [data-role="msg"].warn{background:#fef3c7;color:#713f12}' +
      '.p6fd-wrap [data-role="msg"] .en{color:#334155}');
    var tabRow = h('div.wk-seg', { role: 'group', 'data-role': 'tabs' }), pic = h('div', { 'data-role': 'picture' }), ask = h('div.wk-label', { 'data-role': 'prompt' });
    var opts = h('div.wk-seg', { role: 'group', 'data-role': 'options' });
    var msg = h('div.wk-msg', { 'data-role': 'msg', role: 'status', 'aria-live': 'polite' });
    var checkBtn = h('button.wk-btn', { type: 'button', 'data-role': 'check', onclick: function () { check(state).forEach(function (t) { if (ctx && ctx.done) ctx.done(t); }); render(); } }, bi(w('Kiểm tra', 'Check')));
    CHALLENGES.forEach(function (c) { tabs[c.id] = h('button', { type: 'button', 'data-role': 'case-' + c.id, onclick: function () { go(state, c.id); deal(); render(); } }); tabRow.appendChild(tabs[c.id]); });
    host.appendChild(h('div.p6fd-wrap', null, [tabRow, pic, ask, opts, h('div.wk-row', null, [checkBtn]), msg]));

    function deal() {
      var c = now(state); clear(opts); clear(ask).appendChild(bi(c.ask));
      c.options.forEach(function (x) { opts.appendChild(h('button', { type: 'button', 'data-role': 'opt-' + x.id, onclick: function () { pick(state, x.id); render(); } })); });
    }
    function render() {   // the buttons stay the same nodes, so the keyboard keeps its place
      var c = now(state), p = picksOf(state), t = message(state), shut = closed(state);
      CHALLENGES.forEach(function (x) { var m = state.ok[x.id] ? ' ✓' : state.lock[x.id] ? ' ↺' : ''; clear(tabs[x.id]).appendChild(bi(w(x.tab.vi + m, x.tab.en + m))); tabs[x.id].setAttribute('aria-pressed', String(x === c)); });
      pic.innerHTML = renderSvg(c, shut);
      Array.prototype.forEach.call(opts.children, function (b, i) {
        var x = c.options[i], at = p.indexOf(x.id), no = c.answer.length > 1 && at >= 0 ? (at + 1) + '. ' : '';
        clear(b).appendChild(bi(w(no + x.t.vi, no + x.t.en))); b.setAttribute('aria-pressed', String(at >= 0)); b.setAttribute('aria-disabled', String(shut));
      });
      checkBtn.setAttribute('aria-disabled', String(shut));
      msg.setAttribute('class', 'wk-msg' + (t.tone ? ' ' + t.tone : ''));
      clear(msg).appendChild(bi(w(t.vi, t.en)));
    }
    deal(); render();
    return { destroy: function () { clear(host); } };
  }

  mount.model = { roughness: roughness, SURFACES: SURFACES, CHALLENGES: CHALLENGES, createState: createState, go: go, pick: pick, check: check, push: push, message: message, renderSvg: renderSvg };
  KL.registerWidget('p6-friction-drag/push-box', mount);
})(typeof window !== 'undefined' ? window : globalThis);
