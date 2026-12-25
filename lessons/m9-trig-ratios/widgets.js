/* m9-trig-ratios widget "scale-triangle" (Toán 9, Chương IV Bài 11). Two games, guess first, then the picture shows the result:
 *   "Đổi cỡ hình": what happens to an angle, a side or a ratio when the whole triangle, or only one side, is stretched.
 *   "Tìm góc": two sides are known; is the angle 30°, 45° or 60°?
 * Only the first answer of each case counts. Every picture has ONE scale for both axes, so each angle is drawn exactly.
 * All cases, numbers and drawings are self-written. Pure data: KL.widgets['m9-trig-ratios/scale-triangle'].model (no DOM).
 */
(function (root) {
  'use strict';
  var KL = root.KL, RAD = Math.PI / 180;

  function r2(v) { return Math.round(v * 100) / 100; }
  function r4(v) { return Math.round(v * 10000) / 10000; }
  /** Trigonometric ratios of an acute angle in degrees (0 < deg < 90). */
  function ratios(angleDeg) {
    var d = Number(angleDeg);
    if (!(d > 0 && d < 90)) throw new Error('angleDeg must be in (0, 90)');
    var t = Math.tan(d * RAD);
    return { deg: d, sin: r4(Math.sin(d * RAD)), cos: r4(Math.cos(d * RAD)), tan: r4(t), cot: r4(1 / t) };
  }
  /** Pixel corners of a right triangle at A with angle B = angleDeg and hypotenuse 140 * scale. */
  function triangleCoords(angleDeg, scale) {
    var hyp = 140 * scale, adj = hyp * Math.cos(angleDeg * RAD), opp = hyp * Math.sin(angleDeg * RAD), ax = 56, ay = 186;
    return { A: { x: ax, y: ay }, B: { x: r2(ax + adj), y: ay }, C: { x: ax, y: r2(ay - opp) }, adj: r2(adj), opp: r2(opp), hyp: r2(hyp) };
  }
  function tasksDone(state) {
    var s = state || {};
    return { scaled: !!s.changedScale, changedAngle: !!s.changedAngle };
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

  var SAME = { vi: 'Giữ nguyên', en: 'Stays the same' }, TWICE = { vi: 'Gấp 2', en: 'Doubles' }, HALF = { vi: 'Còn một nửa', en: 'Halves' };
  /* Game 1. Every case starts from the triangle opp 3, adj 4, hyp 5. mo / ma: the opposite / adjacent leg is multiplied by this.
   * ask: 'opp/hyp', 'opp/adj', 'hyp' or 'angle'; answer = place of the right option. */
  var BASE = { opp: 3, adj: 4 };
  var STRETCH = [
    { id: 'big', mo: 2, ma: 2, ask: 'opp/hyp', options: [TWICE, SAME, HALF], answer: 1,
      q: { vi: 'Phóng to cả hình gấp 2. Tỉ số cạnh đối / cạnh huyền sẽ thế nào?', en: 'Make the whole shape 2 times as big. What happens to the ratio opposite / hypotenuse?' },
      why: { vi: 'Cả hai cạnh cùng gấp 2 nên 3/5 thành 6/10, vẫn là một số.', en: 'Both sides double, so 3/5 becomes 6/10, which is the same number.' } },
    { id: 'steeper', mo: 2, ma: 1, ask: 'angle', options: [SAME, TWICE, { vi: 'Lớn hơn, chưa tới gấp 2', en: 'Grows, but does not double' }], answer: 2,
      q: { vi: 'Chỉ kéo cạnh đối dài gấp 2, cạnh kề để nguyên. Góc α sẽ thế nào?', en: 'Stretch only the opposite side to 2 times its length. What happens to angle α?' },
      why: { vi: 'Góc từ khoảng 37° lên khoảng 56°. Cạnh gấp đôi không làm góc gấp đôi.', en: 'The angle goes from about 37° to about 56°. Doubling a side does not double the angle.' } },
    { id: 'small', mo: 0.5, ma: 0.5, ask: 'hyp', options: [HALF, SAME, TWICE], answer: 0,
      q: { vi: 'Thu nhỏ cả hình còn một nửa. Cạnh huyền sẽ thế nào?', en: 'Shrink the whole shape to half its size. What happens to the hypotenuse?' },
      why: { vi: 'Thu nhỏ hình thì cạnh nào cũng ngắn lại, cạnh huyền từ 5 còn 2,5.', en: 'Every side gets shorter, so the hypotenuse goes from 5 to 2.5.' } },
    { id: 'wide', mo: 1, ma: 2, ask: 'opp/adj', options: [TWICE, SAME, HALF], answer: 2,
      q: { vi: 'Chỉ kéo cạnh kề dài gấp 2, cạnh đối để nguyên. Tỉ số cạnh đối / cạnh kề sẽ thế nào?', en: 'Stretch only the adjacent side to 2 times its length. What happens to the ratio opposite / adjacent?' },
      why: { vi: 'Tỉ số từ 3/4 thành 3/8. Lần này góc α cũng nhỏ đi.', en: 'The ratio goes from 3/4 to 3/8. This time angle α gets smaller too.' } },
    { id: 'mid', mo: 1.5, ma: 1.5, ask: 'angle', options: [SAME, { vi: 'Gấp 1,5', en: 'Grows 1.5 times' }, { vi: 'Nhỏ đi', en: 'Gets smaller' }], answer: 0,
      q: { vi: 'Phóng to cả hình gấp 1,5. Góc α sẽ thế nào?', en: 'Make the whole shape 1.5 times as big. What happens to angle α?' },
      why: { vi: 'Hình mới đồng dạng với hình cũ nên góc không đổi.', en: 'The new shape is similar to the old one, so the angle does not change.' } },
    { id: 'tall', mo: 2, ma: 1, ask: 'opp/adj', options: [SAME, TWICE, HALF], answer: 1,
      q: { vi: 'Chỉ kéo cạnh đối dài gấp 2, cạnh kề để nguyên. Tỉ số cạnh đối / cạnh kề sẽ thế nào?', en: 'Stretch only the opposite side to 2 times its length. What happens to the ratio opposite / adjacent?' },
      why: { vi: 'Tỉ số từ 3/4 thành 6/4. Lần này góc α cũng lớn lên.', en: 'The ratio goes from 3/4 to 6/4. This time angle α grows too.' } }
  ];
  function stretched(c) {
    function all(o, a) { return { opp: o, adj: a, hyp: Math.hypot(o, a), angle: Math.atan2(o, a) / RAD }; }
    return { from: all(BASE.opp, BASE.adj), to: all(BASE.opp * c.mo, BASE.adj * c.ma) };
  }

  /* Game 2. show: the two known sides, as printed; flip: the angle sits on the right. */
  var ANGLES = [
    { id: 'iso', angle: 45, hyp: 5 * Math.SQRT2, show: { opp: '5', adj: '5' }, flip: false, options: [30, 60, 45] },
    { id: 'half', angle: 30, hyp: 8, show: { opp: '4', hyp: '8' }, flip: true, options: [30, 45, 60] },
    { id: 'steep', angle: 60, hyp: 6, show: { adj: '3', hyp: '6' }, flip: false, options: [45, 60, 30] },
    { id: 'iso2', angle: 45, hyp: 6 * Math.SQRT2, show: { opp: '6', hyp: '≈ 8,5' }, flip: true, options: [60, 45, 30] },
    { id: 'steep2', angle: 60, hyp: 10, show: { opp: '≈ 8,7', hyp: '10' }, flip: true, options: [30, 45, 60] },
    { id: 'half2', angle: 30, hyp: 12, show: { adj: '≈ 10,4', hyp: '12' }, flip: false, options: [30, 60, 45] }
  ];
  function sidesOf(c) { return { hyp: c.hyp, opp: c.hyp * Math.sin(c.angle * RAD), adj: c.hyp * Math.cos(c.angle * RAD) }; }
  var NEED = 4;
  var model = { ratios: ratios, triangleCoords: triangleCoords, tasksDone: tasksDone, marks: marks, STRETCH: STRETCH, stretched: stretched, ANGLES: ANGLES, sidesOf: sidesOf, NEED: NEED };

  var NAME = { opp: { vi: 'Cạnh đối góc α', en: 'The side opposite α' }, adj: { vi: 'cạnh kề góc α', en: 'the side next to α' }, hyp: { vi: 'cạnh huyền', en: 'the hypotenuse' } };
  var WHY = {
    45: { vi: 'Hai cạnh góc vuông bằng nhau, nên hai góc nhọn cũng bằng nhau. Góc α = 45°.', en: 'The two legs are equal, so the two acute angles are equal. α = 45°.' },
    30: { vi: 'Ghép thêm một hình y hệt qua cạnh kề thì được tam giác đều. Góc α là nửa của 60°, tức 30°.', en: 'Add a mirror copy across the adjacent side and you get an equilateral triangle. α is half of 60°, so 30°.' },
    60: { vi: 'Ghép thêm một hình y hệt qua cạnh đối thì được tam giác đều. Góc α là góc của nó, tức 60°.', en: 'Add a mirror copy across the opposite side and you get an equilateral triangle. α is one of its angles, so 60°.' }
  };
  function both(s) { return { vi: s, en: s.replace(/(\d),(\d)/g, '$1.$2') }; }
  function join(a, b) { return b ? { vi: a.vi + ' ' + b.vi, en: a.en + ' ' + b.en } : a; }
  var AGAIN = { vi: 'Con làm đúng một câu mới rồi quay lại câu này nhé.', en: 'Get a new one right, then come back to this one.' };
  var REOPEN = { vi: 'Các câu còn lại đã mở lại, con thử lại nhé.', en: 'The remaining ones are open again. Have another go.' };
  var FREED = { vi: 'Câu làm sai lúc trước đã mở lại.', en: 'The ones you missed are open again.' };
  var RIGHT = { vi: 'Đúng.', en: 'Right.' }, WRONG = { vi: 'Chưa đúng.', en: 'Not yet.' };

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi, clear = ui.clear, S = KL.svg;
    ui.addStyle('m9-trig-ratios-w', '.m9tr .kl-svg{max-width:460px;display:block;margin:.6rem auto}.m9tr .wk-seg button{min-height:46px;min-width:48px}.m9tr .wk-group{margin-top:.6rem}');
    var LIST = { size: STRETCH, angle: ANGLES }, TASK = { size: 'scale-same', angle: 'pick-angle' }, KINDS = ['size', 'angle'];
    function idOf(c) { return c.id; }
    var book = { size: marks(STRETCH.map(idOf)), angle: marks(ANGLES.map(idOf)) };
    var st = { mode: 'size', at: { size: 0, angle: 0 }, note: {}, seen: {}, pressed: {} };   // seen: the case whose result is on show
    var wrap = h('div.m9tr'), redraw = [], asked = {}, ask = {}, msg = {}, pic = {}, panel = {};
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
    function cur(kind) { return LIST[kind][st.at[kind]]; }
    function answer(kind) { var c = cur(kind); return kind === 'size' ? c.answer : c.options.indexOf(c.angle); }
    function guess(kind, i) {
      var id = cur(kind).id, b = book[kind];
      if (b.ok[id]) { st.note[kind] = { vi: 'Câu này con làm đúng rồi. Con chọn câu khác nhé.', en: 'You already have this one. Pick another.' }; return; }
      if (b.lock[id]) { st.note[kind] = join({ vi: 'Câu này đang để sau.', en: 'This one is waiting.' }, AGAIN); return; }
      var right = i === answer(kind), res = b.guess(id, right), c = cur(kind);
      st.pressed[kind] = i; st.seen[kind] = id;
      st.note[kind] = join(join(right ? RIGHT : WRONG, kind === 'size' ? c.why : WHY[c.angle]), right ? (res.freed ? FREED : null) : res.reopened ? REOPEN : AGAIN);
      if (b.count() >= NEED) ctx.done(TASK[kind]);
    }

    wrap.appendChild(seg('mode', { vi: 'Con chọn trò nào?', en: 'Which game?' }, KINDS, function (v) {
      return { pressed: st.mode === v, label: v === 'size' ? { vi: 'Đổi cỡ hình', en: 'Change the size' } : { vi: 'Tìm góc', en: 'Find the angle' } };
    }, function (v) { st.mode = v; }));
    var ALT = {
      size: { vi: 'Tam giác vuông có cạnh 3, 4, 5 và góc α; đoán xong hình mới hiện ra', en: 'A right triangle with sides 3, 4, 5 and angle α; the new shape appears after the guess' },
      angle: { vi: 'Tam giác vuông biết hai cạnh, góc α cần tìm, vẽ đúng tỉ lệ', en: 'A right triangle with two known sides and an unknown angle α, drawn to scale' }
    };
    KINDS.forEach(function (kind) {
      ask[kind] = h('div.wk-readout', { 'data-role': 'ask-' + kind });
      msg[kind] = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg-' + kind });
      pic[kind] = S.create(400, 262, { alt: ALT[kind] }); pic[kind].setAttribute('data-role', 'picture');
      panel[kind] = h('div', { 'data-role': 'panel-' + kind }, [
        seg(kind + '-case', { vi: 'Con chọn câu', en: 'Pick a question' }, LIST[kind].map(function (_, i) { return i; }), function (i) {
          var id = LIST[kind][i].id, m = book[kind].ok[id] ? 'ok' : book[kind].lock[id] ? 'lock' : '', t = (i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
          return { pressed: st.at[kind] === i, mark: m, label: { vi: t, en: t } };
        }, function (i) {
          if (book[kind].lock[LIST[kind][i].id]) { st.note[kind] = join({ vi: 'Câu ' + (i + 1) + ' đang để sau.', en: 'Question ' + (i + 1) + ' is waiting.' }, AGAIN); return; }
          st.at[kind] = i; st.note[kind] = null; st.seen[kind] = null; st.pressed[kind] = null;
        }),
        ask[kind], pic[kind],
        seg(kind + '-pick', { vi: 'Con đoán', en: 'Your guess' }, [0, 1, 2], function (i) {
          var o = cur(kind).options[i];
          return { pressed: st.pressed[kind] === i, label: kind === 'size' ? o : both(o + '°') };
        }, function (i) { guess(kind, i); }),
        msg[kind]]);
      wrap.appendChild(panel[kind]);
    });

    /* ---------- pictures ---------- */
    var INK = '#0f172a', BLUE = '#1e3a8a', RED = '#b91c1c', GREEN = '#166534', AMBER = '#92400e', BG = '<rect width="400" height="262" rx="16" fill="#f8fafc"/>';
    function lab(x, y, t, fill, anchor) { return S.t(r2(x), r2(y), t.vi, t.en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
    /** Right triangle: angle α at (x, y), the other end of the base at x ± run, height up. */
    function tri(x, y, run, up, flip, cls, ghost) {
      var d = flip ? -1 : 1, X = x + d * run, a = Math.atan2(up, run) / RAD;
      return '<polygon class="' + cls + '" points="' + [[x, y], [X, y], [X, y - up]].map(function (p) { return r2(p[0]) + ',' + r2(p[1]); }).join(' ') + '" fill="' + (ghost ? 'none' : '#dbeafe') + '" stroke="' + (ghost ? '#64748b' : '#1d4ed8') + '" stroke-width="' + (ghost ? 2 : 3) + '"' + (ghost ? ' stroke-dasharray="6 5"' : '') + ' stroke-linejoin="round"/>' +
        (ghost ? '' : '<path d="M' + r2(X - d * 12) + ',' + y + ' v-12 h' + d * 12 + '" fill="none" stroke="' + INK + '" stroke-width="2"/><path d="' + S.arcPath(x, y, 24, flip ? 180 - a : 0, flip ? 180 : a) + '" fill="none" stroke="' + AMBER + '" stroke-width="3"/>');
    }
    /** How far a label above the slanted side is lifted: two languages need room for two lines. */
    function lift(t) { return t.vi === t.en ? 12 : 36; }
    function dec(v) { return both(String(r2(v)).replace('.', ',')); }
    function drawSize() {
      var c = cur('size'), s = stretched(c), seen = st.seen.size === c.id, t = seen ? s.to : s.from, U = 27, x = 72, y = 214, run = t.adj * U, up = t.opp * U;
      pic.size.innerHTML = BG + tri(x, y, run, up, false, 'tri') + (seen ? tri(x, y, s.from.adj * U, s.from.opp * U, false, 'old', true) : '') +
        lab(x - 14, y + 6, both('α'), AMBER, 'end') + lab(x + run / 2, y + 28, dec(t.adj), GREEN) + (seen && c.ma < 1 ? '' : lab(x + run + 14, y - up / 2 + 8, dec(t.opp), RED, 'start')) +   // the old shape is there
        (c.mo === c.ma || !seen ? lab(x + run / 2 - 14, y - up / 2 - lift(dec(t.hyp)), dec(t.hyp), BLUE, 'end') : '');
    }
    function drawAngle() {
      var c = cur('angle'), L = sidesOf(c), U = 168 / Math.max(L.opp, L.adj * 0.85), y = 198, run = L.adj * U, up = L.opp * U, d = c.flip ? -1 : 1, x = 200 - d * run / 2, s = BG + tri(x, y, run, up, c.flip, 'tri');
      s += st.seen.angle === c.id ? lab(x - d * 14, y + 6, both(c.angle + '°'), AMBER, c.flip ? 'start' : 'end') : lab(x - d * 14, y + 6, both('α'), AMBER, c.flip ? 'start' : 'end');
      if (c.show.adj) s += lab(200, y + 30, both(c.show.adj), GREEN);
      if (c.show.opp) s += lab(x + d * (run + 14), y - up / 2 + 8, both(c.show.opp), RED, c.flip ? 'end' : 'start');
      if (c.show.hyp) s += lab(200 - d * 16, y - up / 2 - lift(both(c.show.hyp)), both(c.show.hyp), BLUE, c.flip ? 'start' : 'end');
      pic.angle.innerHTML = s;
    }
    function spoken(s) { var t = both(s); return { vi: t.vi.replace('≈', 'khoảng'), en: t.en.replace('≈', 'about') }; }
    function question(kind) {
      var c = cur(kind);
      if (kind === 'size') return c.q;
      var k = Object.keys(c.show), a = spoken(c.show[k[0]]), b = spoken(c.show[k[1]]), first = NAME[k[0]];
      return { vi: first.vi.charAt(0).toUpperCase() + first.vi.slice(1) + ' dài ' + a.vi + ', ' + NAME[k[1]].vi + ' dài ' + b.vi + '. Góc α bằng bao nhiêu?',
        en: first.en.charAt(0).toUpperCase() + first.en.slice(1) + ' is ' + a.en + ' long and ' + NAME[k[1]].en + ' is ' + b.en + '. How big is α?' };
    }
    function start(kind) {
      var n = book[kind].count();
      return kind === 'size' ? { vi: 'Con bấm một câu trả lời, hình mới sẽ hiện ra. Đã đúng ' + n + ' câu.', en: 'Press an answer and the new shape appears. Right so far: ' + n + '.' }
        : { vi: 'Con so hai cạnh rồi bấm một góc. Đã đúng ' + n + ' câu.', en: 'Compare the two sides, then press an angle. Right so far: ' + n + '.' };
    }
    function render() {
      KINDS.forEach(function (k) {
        panel[k].hidden = st.mode !== k;
        if (asked[k] !== cur(k).id) { clear(ask[k]).appendChild(bi(question(k))); asked[k] = cur(k).id; }
        clear(msg[k]).appendChild(bi(st.note[k] || start(k)));
      });
      redraw.forEach(function (f) { f(); });
      drawSize(); drawAngle();
    }
    render();
    return { destroy: function () { clear(host); } };
  }

  mount.model = model;
  KL.registerWidget('m9-trig-ratios/scale-triangle', mount);
})(typeof window !== 'undefined' ? window : globalThis);
