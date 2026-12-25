/* m9-two-circles widgets (Toán 9 tập một, Chương V Bài 17, Kết nối tri thức).
 * "drag-center": work out the distance OO′ that makes two circles touch (from outside, from inside), then see them there.
 * Only the first check of each pair counts. After it a slider moves O′ along the line, to see the other positions.
 * Pure model: KL.widgets['m9-two-circles/drag-center'].model (no DOM). Self-written, not copied from a textbook. */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#0f172a', BLUE = '#1d4ed8', ORANGE = '#c2410c', RED = '#b91c1c', GREEN = '#166534';

  function r2(v) { return Math.round(v * 100) / 100; }

  /** Pure function: classify two circles of radii R, r at center distance d = OO′. */
  function twoCircles(d, R, r) {
    var dd = Number(d), rr1 = Number(R), rr2 = Number(r);
    if (!(rr1 > 0) || !(rr2 > 0) || dd < 0 || !isFinite(dd)) return { kind: 'invalid', intersections: 0 };
    var sum = rr1 + rr2, diff = Math.abs(rr1 - rr2), eps = 1e-9;
    if (dd <= eps && diff <= eps) return { kind: 'coincident', intersections: Infinity };
    if (dd > sum + eps) return { kind: 'external-disjoint', intersections: 0 };
    if (Math.abs(dd - sum) <= eps) return { kind: 'external-tangent', intersections: 1 };
    if (dd > diff + eps) return { kind: 'intersecting', intersections: 2 };
    if (diff > eps && Math.abs(dd - diff) <= eps) return { kind: 'internal-tangent', intersections: 1 };
    return { kind: dd <= eps ? 'concentric' : 'containing', intersections: 0 };
  }

  function tasksDone(state) {
    var seen = state && Array.isArray(state.seen) ? state.seen : [];
    return { hitExt: seen.indexOf('external-tangent') >= 0, hitInt: seen.indexOf('internal-tangent') >= 0 };
  }

  /** First tries of a group of cases. A miss locks the case until a NEW case is right the first time;
   *  when every case left is locked, all of them open again. */
  function marks(ids) {
    var ok = {}, lock = {};
    function free() { Object.keys(lock).forEach(function (k) { delete lock[k]; }); }
    return {
      ok: ok, lock: lock,
      count: function () { return Object.keys(ok).length; },
      guess: function (id, right) {
        var out = { reopened: false, freed: false };
        if (ok[id] || lock[id]) return out;
        if (right) { ok[id] = true; out.freed = Object.keys(lock).length > 0; free(); }
        else { lock[id] = true; if (ids.every(function (k) { return ok[k] || lock[k]; })) { out.reopened = true; free(); } }
        return out;
      }
    };
  }

  /* Four pairs for each way of touching: no two answers of a group are equal, so one typed number never gets two of them right. */
  var CASES = {
    ext: [{ R: 6, r: 2 }, { R: 4, r: 3 }, { R: 6, r: 4 }, { R: 5, r: 4 }],
    int: [{ R: 5, r: 3 }, { R: 6, r: 5 }, { R: 5, r: 1 }, { R: 6, r: 3 }]
  };
  var NEED = 2, DMAX = 12;
  var TASK = { ext: 'hit-ext', int: 'hit-int' }, WANT = { ext: 'external-tangent', int: 'internal-tangent' };
  function answer(mode, c) { return mode === 'ext' ? c.R + c.r : c.R - c.r; }

  var NAMES = {
    'external-disjoint': { vi: 'hai đường tròn ngoài nhau, không có điểm chung', en: 'the circles are apart, with no common point' },
    'external-tangent': { vi: 'hai đường tròn tiếp xúc ngoài, 1 điểm chung', en: 'the circles touch from outside, 1 common point' },
    intersecting: { vi: 'hai đường tròn cắt nhau, 2 điểm chung', en: 'the circles cross, 2 common points' },
    'internal-tangent': { vi: 'hai đường tròn tiếp xúc trong, 1 điểm chung', en: 'the circles touch from inside, 1 common point' },
    containing: { vi: 'đường tròn lớn đựng đường tròn nhỏ, không có điểm chung', en: 'the big circle contains the small one, no common point' },
    concentric: { vi: 'hai đường tròn đồng tâm, không có điểm chung', en: 'the circles are concentric, no common point' }
  };

  /** The two circles to scale: O stays, O′ is d to the right. known = false: a starting place far apart, the distance is not told. */
  function renderSvg(d, R, r, known) {
    var k = 372 / (R + DMAX + r), ox = 14 + R * k, cy = 12 + 6 * 18, x2 = ox + d * k, y = 252, S = KL.svg, i = twoCircles(d, R, r).intersections;
    function circle(cls, x, rad, fill, line) { return '<circle class="' + cls + '" cx="' + r2(x) + '" cy="' + cy + '" r="' + r2(rad) + '" fill="' + fill + '" fill-opacity="0.6" stroke="' + line + '" stroke-width="3"/>'; }
    function dot(cls, x, yy, color, size) { return '<circle class="' + cls + '" cx="' + r2(x) + '" cy="' + r2(yy) + '" r="' + size + '" fill="' + color + '"/>'; }
    function lab(x, s, anchor, color, yy) { return S.t(r2(x), yy, s, s, { size: 23, weight: 700, fill: color, anchor: anchor }); }
    var out = '<rect width="400" height="322" rx="16" fill="#f8fafc"/>' + circle('big', ox, R * k, '#dbeafe', BLUE) + circle('small', x2, r * k, '#fed7aa', ORANGE) +
      '<path d="M' + r2(ox) + ',' + cy + ' V' + (y + 8) + ' M' + r2(x2) + ',' + cy + ' V' + (y + 8) + '" fill="none" stroke="#475569" stroke-width="2" stroke-dasharray="5 5"/>' +
      '<path class="dist" d="M' + r2(ox) + ',' + y + ' H' + r2(x2) + '" fill="none" stroke="' + RED + '" stroke-width="5"/>' + dot('center', ox, cy, BLUE, 5) + dot('center', x2, cy, ORANGE, 5) +
      lab(ox + 6, 'O', 'end', BLUE, y + 32) + lab(Math.min(364, x2 + (d < 1 ? 14 : 0)), 'O′', 'start', ORANGE, y + 32) + lab(Math.max(80, (ox + x2) / 2), 'd = ' + (known ? String(d) + ' cm' : '?'), 'middle', RED, y + 58);
    if (known && (i === 1 || i === 2)) {
      var a = (d * d + R * R - r * r) / (2 * d), h = i === 1 ? 0 : Math.sqrt(R * R - a * a);
      out += dot('common', ox + a * k, cy - h * k, GREEN, 7) + (h ? dot('common', ox + a * k, cy + h * k, GREEN, 7) : '');
    }
    return out;
  }

  var AGAIN = { vi: ' Con làm đúng một cặp mới rồi mới quay lại cặp này.', en: ' Get a new pair right before coming back to this one.' };
  var REOPEN = { vi: ' Con được thử lại các cặp còn lại.', en: ' You can try the remaining pairs again.' };
  var FREED = { vi: ' Cặp làm sai lúc trước đã mở lại.', en: ' The pair you missed is open again.' };
  function join(a, b) { return b ? { vi: a.vi + b.vi, en: a.en + b.en } : a; }

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi, clear = ui.clear;
    ui.addStyle('m9-tc-drag', '.m9tc .kl-svg{max-width:460px;display:block;margin:.6rem auto}.m9tc .wk-seg button,.m9tc .wk-btn{min-height:46px;min-width:48px}' +
      '.m9tc .wk-group{margin-top:.6rem}.m9tc input[type=range]{width:100%;max-width:340px;min-height:46px}' +
      '.m9tc input[type=number]{width:6rem;min-height:46px;font-size:1.25rem;text-align:center;border:2px solid #94a3b8;border-radius:12px}.m9tc .wk-controls{align-items:center;gap:.6rem}');
    var book = { ext: marks(['0', '1', '2', '3']), int: marks(['0', '1', '2', '3']) };
    var st = { mode: 'ext', pick: { ext: 0, int: 0 }, shown: null, d: DMAX, note: null };   // shown: the pair whose result is on screen
    function plain(b) { return KL.i18n && KL.i18n.plain ? KL.i18n.plain(b) : b.vi; }
    function now() { return CASES[st.mode][st.pick[st.mode]]; }
    function reset() { st.shown = null; st.d = DMAX; st.note = null; input.value = ''; }

    var redraw = [];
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
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role, 'aria-label': plain(label) }, btns.map(function (b) { return b.el; }))]);
    }

    var input = h('input', { type: 'number', inputmode: 'numeric', min: 0, max: DMAX, 'data-role': 'dist-input', 'aria-label': 'OO′, cm', onkeydown: function (e) { if (e.key === 'Enter') { check(); render(); } } });
    var pic = KL.svg.create(400, 322, { alt: { vi: 'Hai đường tròn tâm O và O′; kiểm tra xong, O′ mới dời đến khoảng cách con gõ', en: 'Two circles with centers O and O′; after the check O′ moves to the distance you typed' } });
    pic.setAttribute('data-role', 'picture');
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var range = h('input', { type: 'range', min: 0, max: DMAX, step: 1, value: DMAX, 'data-role': 'slide', 'aria-label': plain({ vi: 'Dời tâm O′', en: 'Move center O′' }), oninput: function () { st.d = Number(range.value); render(); } });
    var place = h('div.wk-readout', { 'data-role': 'place' });
    var free = h('div.wk-group', { 'data-role': 'free' }, [h('span.wk-label', null, [bi({ vi: 'Giờ con kéo để dời O′, xem các vị trí khác', en: 'Now drag to move O′ and see the other positions' })]), range, place]);

    host.appendChild(h('div.m9tc', null, [
      seg('mode', { vi: 'Con muốn hai đường tròn chạm nhau kiểu nào?', en: 'How should the circles touch?' }, ['ext', 'int'], function (v) {
        return { pressed: st.mode === v, label: v === 'ext' ? { vi: 'Tiếp xúc ngoài', en: 'From outside' } : { vi: 'Tiếp xúc trong', en: 'From inside' } };
      }, function (v) { if (st.mode !== v) { st.mode = v; reset(); } }),
      seg('pair', { vi: 'Con chọn một cặp bán kính (cm)', en: 'Pick a pair of radii (cm)' }, [0, 1, 2, 3], function (i) {
        var c = CASES[st.mode][i], b = book[st.mode], m = b.ok[i] ? 'ok' : b.lock[i] ? 'lock' : '', t = 'R = ' + c.R + ', r = ' + c.r + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
        return { pressed: st.pick[st.mode] === i, mark: m, label: { vi: t, en: t } };
      }, function (i) { st.pick[st.mode] = i; reset(); }),
      pic,
      h('div.wk-controls', null, [h('span.wk-label', null, [bi({ vi: 'OO′ dài bao nhiêu (cm)?', en: 'How long is OO′ (cm)?' })]), input,
        h('button.wk-btn', { type: 'button', 'data-role': 'check', onclick: function () { check(); render(); } }, [bi({ vi: 'Kiểm tra', en: 'Check' })])]),
      msg, free
    ]));

    function check() {
      var c = now(), b = book[st.mode], id = String(st.pick[st.mode]), raw = String(input.value).trim(), g = Number(raw), want = answer(st.mode, c);
      if (b.ok[id]) { st.note = { vi: 'Cặp này con làm đúng rồi. Con chọn cặp khác nhé.', en: 'You already have this pair. Pick another one.' }; return; }
      if (b.lock[id]) { st.note = { vi: 'Cặp này đang để sau.' + AGAIN.vi, en: 'This pair is waiting.' + AGAIN.en }; return; }
      if (!raw || !(g >= 0 && g <= DMAX && Math.floor(g) === g)) { st.note = { vi: 'Con gõ một số nguyên từ 0 đến ' + DMAX + ' vào ô trước đã.', en: 'Type a whole number from 0 to ' + DMAX + ' in the box first.' }; return; }
      var got = twoCircles(g, c.R, c.r).kind, right = got === WANT[st.mode], res = b.guess(id, right), op = st.mode === 'ext' ? ' + ' : ' − ';
      var full = st.mode === 'ext'
        ? { vi: 'Điểm chạm nằm giữa O và O′ nên OO′ = ', en: 'The touching point lies between O and O′, so OO′ = ' }
        : { vi: 'O′ nằm giữa O và điểm chạm nên OO′ = ', en: 'O′ lies between O and the touching point, so OO′ = ' };
      full = join(full, { vi: c.R + op + c.r + ' = ' + want + ' cm.', en: c.R + op + c.r + ' = ' + want + ' cm.' });
      st.shown = id; st.d = g; range.value = String(g);
      var s = String(g);
      st.note = right ? join(join({ vi: 'Đúng. ', en: 'Right. ' }, full), res.freed ? FREED : null)
        : join(join({ vi: 'Chưa đúng. Với d = ' + s + ' cm, ' + NAMES[got].vi + '. ', en: 'Not yet. With d = ' + s + ' cm, ' + NAMES[got].en + '. ' }, full), res.reopened ? REOPEN : AGAIN);
      if (b.count() >= NEED && ctx && ctx.done) ctx.done(TASK[st.mode]);
    }

    function say(box, note) { clear(box).appendChild(bi(note)); }
    function render() {
      var c = now(), n = book[st.mode].count();
      redraw.forEach(function (f) { f(); });
      pic.innerHTML = renderSvg(st.d, c.R, c.r, st.shown !== null);
      free.hidden = st.shown === null;
      say(msg, st.note || { vi: 'Tính OO′, gõ vào ô rồi bấm Kiểm tra. Đã đúng ' + n + ' cặp.', en: 'Work out OO′, type it, then press Check. Right so far: ' + n + '.' });
      if (st.shown === null) clear(place);
      else { var k = NAMES[twoCircles(st.d, c.R, c.r).kind], s = String(st.d); say(place, { vi: 'd = ' + s + ' cm: ' + k.vi + '.', en: 'd = ' + s + ' cm: ' + k.en + '.' }); }
    }
    render();
    return { destroy: function () { clear(host); } };
  }

  mount.model = { twoCircles: twoCircles, tasksDone: tasksDone, renderSvg: renderSvg, marks: marks, CASES: CASES, NEED: NEED, DMAX: DMAX, answer: answer };
  KL.registerWidget('m9-two-circles/drag-center', mount);
})(typeof window !== 'undefined' ? window : globalThis);
