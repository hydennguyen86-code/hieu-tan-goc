/* m5-difference-ratio widgets: "bar-ratio" = two-bar diagram for difference & ratio problems.
 * Top bar = smaller number (1..6 equal parts); bottom bar = larger number (1..6 equal parts); the extra parts are orange.
 * The child predicts the value of 1 part first; only the first guess of a diagram counts. After a wrong one the diagram shows its
 * result and stays closed until another diagram is right at its first guess.
 * Pure model: KL.widgets['m5-difference-ratio/bar-ratio'].model (no DOM). */
(function (root) {
  'use strict';
  var KL = root.KL;

  var MIN_PARTS = 1;
  var MAX_PARTS = 6;
  var PART_PX = 44;
  var BAR_X0 = 110;
  var DIFF_PRESETS = [15, 30, 42];

  function clampParts(n) {
    if (n < MIN_PARTS) return MIN_PARTS;
    if (n > MAX_PARTS) return MAX_PARTS;
    return Math.round(n);
  }

  /** Solve difference-ratio problem for given (smallParts, bigParts, diff). */
  function solve(smallParts, bigParts, diff) {
    var diffParts = bigParts - smallParts;
    if (diffParts <= 0) {
      return { valid: false, reason: 'order', diffParts: diffParts, unit: null, small: null, big: null };
    }
    if (diff % diffParts !== 0) {
      return { valid: false, reason: 'indivisible', diffParts: diffParts, unit: null, small: null, big: null };
    }
    var unit = diff / diffParts;
    var small = unit * smallParts;
    var big = unit * bigParts;
    return { valid: true, reason: 'ok', diffParts: diffParts, unit: unit, small: small, big: big };
  }

  /** Three guesses for 1 part: the right one and two real slips (dividing by all parts, by the parts of one number, or taking
   *  a number of parts for its value). The place of the right one changes with the gap and the ratio. */
  function guessChoices(smallParts, bigParts, diff) {
    var res = solve(smallParts, bigParts, diff);
    if (!res.valid) return [];
    var sum = smallParts + bigParts, two = [];
    [diff / bigParts, diff / smallParts, diff / sum, sum, bigParts, res.unit + 1, res.unit + 2].forEach(function (v) {
      if (two.length < 2 && v % 1 === 0 && v !== res.unit && two.indexOf(v) < 0) two.push(v);
    });
    two.sort(function (x, y) { return x - y; });
    two.splice((sum + 1 + 3 - DIFF_PRESETS.indexOf(diff)) % 3, 0, res.unit);
    return two;
  }

  /** Verify whether a pair (small, big) satisfies both difference and ratio (a : b). */
  function verifyPair(small, big, diff, a, b) {
    return (big - small === diff) && (small * b === big * a);
  }

  /** Pixel length for k equal parts. */
  function barPx(parts) {
    return parts * PART_PX;
  }

  var model = {
    MIN_PARTS: MIN_PARTS,
    MAX_PARTS: MAX_PARTS,
    PART_PX: PART_PX,
    BAR_X0: BAR_X0,
    DIFF_PRESETS: DIFF_PRESETS,
    clampParts: clampParts,
    solve: solve,
    guessChoices: guessChoices,
    verifyPair: verifyPair,
    barPx: barPx
  };

  function setBi(el, bi) {
    el.textContent = '';
    el.appendChild(KL.i18n.node(bi));
  }

  function barRatio(host, ctx) {
    var S = KL.svg, h = KL.ui.h, bi = KL.ui.bi;
    // Opens with 1 : 4 and gap 15. Tasks: 2 : 5 with gap 30, then with gap 42
    var st = { smallParts: 1, bigParts: 4, diff: 15 };
    var log = {};        // diagram key -> { g: the guess, open: may be guessed again }
    var finished = {};

    KL.ui.addStyle('m5-difference-ratio',
      '.dr5-lab .wk-btn{min-height:46px;font-size:.95rem;font-weight:700}' +
      '.dr5-lab .dr5-row2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.4rem;margin:.45rem 0}' +
      '.dr5-lab .dr5-row3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.35rem;margin:.45rem 0}' +
      '.dr5-lab .dr5-grp{display:grid;grid-template-columns:1fr 1fr 1fr;gap:.35rem;align-items:center;background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px;padding:.35rem .45rem}' +
      '.dr5-lab .dr5-grp .wk-label{grid-column:1/-1;text-align:center}' +
      '.dr5-lab .dr5-num{text-align:center;font-size:1.2rem;font-weight:800}' +
      '.dr5-lab [hidden]{display:none!important}' +
      '.dr5-lab .wk-btn[aria-pressed="true"]{background:#6d28d9;color:#fff;border-color:#6d28d9}' +
      '.dr5-lab .wk-btn[aria-pressed="true"] .en{color:#fff}' +
      '.dr5-lab .wk-btn[aria-disabled="true"]:not([aria-pressed="true"]){opacity:.45;cursor:default}' +
      '.dr5-lab .dr5-guess .wk-btn{border-color:#c2410c}' +
      '.dr5-lab .wk-value.big{font-size:1.12rem;font-weight:800}'
    );

    function key() { return st.smallParts + ':' + st.bigParts + '|' + st.diff; }
    function taskOf(k) { return k === '2:5|30' ? 't-build-2-5' : k === '2:5|42' ? 't-change-diff' : null; }

    /* The buttons are built once and only repainted, so the keyboard focus stays where the child is. */
    function btn(attrs, label, go) {
      attrs.type = 'button';
      attrs.onclick = function (e) { if (e.currentTarget.getAttribute('aria-disabled') !== 'true') go(); };
      return h('button.wk-btn', attrs, label ? [bi(label)] : null);
    }
    var steppers = [
      { id: 'small', prop: 'smallParts', vi: 'Số phần của số bé', en: 'Parts of the small number' },
      { id: 'big', prop: 'bigParts', vi: 'Số phần của số lớn', en: 'Parts of the large number' }
    ].map(function (p) {
      function change(d) { return function () { st[p.prop] = clampParts(st[p.prop] + d); paint(); }; }
      var minus = btn({ 'data-act': p.id + '-minus' }, '−', change(-1)), plus = btn({ 'data-act': p.id + '-plus' }, '+', change(1));
      minus.setAttribute('aria-label', KL.i18n.plain({ vi: 'Bớt một phần: ' + p.vi, en: 'One part fewer: ' + p.en }));
      plus.setAttribute('aria-label', KL.i18n.plain({ vi: 'Thêm một phần: ' + p.vi, en: 'One part more: ' + p.en }));
      var num = h('span.dr5-num', { 'data-role': p.id + '-parts' });
      return { prop: p.prop, minus: minus, plus: plus, num: num, el: h('div', { class: 'wk-seg dr5-grp', role: 'group' }, [bi(p, 'span', 'wk-label'), minus, num, plus]) };
    });
    var diffs = DIFF_PRESETS.map(function (d) { return { v: d, el: btn({ 'data-diff': String(d) }, { vi: 'Hiệu = ' + d, en: 'Gap = ' + d }, function () { st.diff = d; paint(); }) }; });
    var picks = [0, 1, 2].map(function (i) { return btn({}, null, function () { guess(i); }); });

    var svg = S.create(400, 256, {});
    svg.setAttribute('data-role', 'diagram');
    var guessRow = h('div', { class: 'wk-seg dr5-row3 dr5-guess', role: 'group', 'data-role': 'guess-unit' }, picks);
    var readout = h('div.wk-readout', { 'data-role': 'readout' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    host.appendChild(h('div.dr5-lab', null, [
      h('div', { class: 'dr5-row2', 'data-role': 'steppers' }, steppers.map(function (x) { return x.el; })),
      h('div', { class: 'wk-seg dr5-row3', role: 'group', 'data-role': 'diffs' }, diffs.map(function (x) { return x.el; })),
      svg, guessRow, readout, msg
    ]));

    function guess(i) {
      var res = solve(st.smallParts, st.bigParts, st.diff), k = key(), old = log[k];
      if (!res.valid || old && !old.open) return;
      var v = guessChoices(st.smallParts, st.bigParts, st.diff)[i], right = v === res.unit, task = taskOf(k);
      log[k] = { g: v, open: false };
      /* a diagram that is right at its first guess lets the child go back to the missed ones */
      if (right && !old) Object.keys(log).forEach(function (o) { if (o !== k && log[o].miss) log[o].open = true; });
      if (!right) log[k].miss = true;
      if (right && task && !finished[task]) { finished[task] = true; ctx.done(task); }
      paint();
    }

    function drawing() {
      var s = '<rect width="400" height="256" rx="16" fill="#f8fafc"/>', i;
      var a = st.smallParts, b = st.bigParts;
      s += S.t(200, 30, 'Tỉ số ' + a + ' : ' + b + ' · Hiệu ' + st.diff, 'Ratio ' + a + ' : ' + b + ' · Gap ' + st.diff, { size: 23, weight: 800, fill: '#1e293b' });
      s += S.t(56, 92, 'Số bé', 'Small', { size: 23, weight: 800, fill: '#1d4ed8' });
      for (i = 0; i < a; i++) s += '<rect class="part-small" x="' + (BAR_X0 + i * PART_PX) + '" y="70" width="' + PART_PX + '" height="42" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.5"/>';
      s += S.t(56, 152, 'Số lớn', 'Large', { size: 23, weight: 800, fill: '#6d28d9' });
      for (i = 0; i < b; i++) {
        var extra = i >= a;
        s += '<rect class="part-big' + (extra ? ' part-extra' : '') + '" x="' + (BAR_X0 + i * PART_PX) + '" y="130" width="' + PART_PX + '" height="42" fill="' +
          (extra ? '#fed7aa' : '#ede9fe') + '" stroke="' + (extra ? '#c2410c' : '#6d28d9') + '" stroke-width="2.5"/>';
      }
      if (b > a) {
        var x1 = BAR_X0 + a * PART_PX, x2 = BAR_X0 + b * PART_PX;
        s += '<line class="gap-guide" x1="' + x1 + '" y1="70" x2="' + x1 + '" y2="178" stroke="#c2410c" stroke-width="2" stroke-dasharray="5 4"/>';
        s += '<path class="gap-bracket" d="M' + x1 + ',178 V188 H' + x2 + ' V178" fill="none" stroke="#c2410c" stroke-width="3"/>';
        s += '<text x="' + (x1 + x2) / 2 + '" y="218" text-anchor="middle" font-size="23" font-weight="800" fill="#c2410c">' + st.diff + '</text>';
      } else s += S.t(200, 214, 'Chưa có phần chênh', 'No extra parts yet', { size: 23, weight: 800, fill: '#b91c1c' });
      return s;
    }

    /** What to change so that 1 part becomes a whole number: only gaps that really work are named. */
    function hint(res) {
      var good = DIFF_PRESETS.filter(function (d) { return d % res.diffParts === 0; });
      var start = { vi: 'Sơ đồ vẽ đúng. Nhưng ' + st.diff + ' : ' + res.diffParts + ' không ra số tự nhiên. ', en: 'The diagram is fine. But ' + st.diff + ' ÷ ' + res.diffParts + ' is not a whole number. ' };
      return good.length
        ? { vi: start.vi + 'Con đổi hiệu sang ' + good.join(' hoặc ') + ' nhé.', en: start.en + 'Change the gap to ' + good.join(' or ') + '.' }
        : { vi: start.vi + 'Hiệu nào ở đây cũng vậy, nên con đổi số phần nhé.', en: start.en + 'No gap here works, so change the number of parts.' };
    }

    function say(res, now) {
      if (res.reason === 'order') return { vi: 'Số lớn phải có nhiều phần hơn số bé. Con thêm phần cho số lớn hoặc bớt phần của số bé.', en: 'The large number needs more parts than the small one. Add parts to it, or take parts from the small one.' };
      if (!res.valid) return hint(res);
      if (!now) return { vi: 'Con nhìn sơ đồ, tính giá trị 1 phần rồi chọn một số.', en: 'Look at the diagram, work out 1 part, then pick a number.' };
      if (now.open) return { vi: 'Con đã đoán đúng một sơ đồ khác. Giờ đoán lại sơ đồ này nhé.', en: 'You got another diagram right. Now guess this one again.' };
      var n = res.diffParts, why = { vi: 'Phần chênh có ' + st.bigParts + ' − ' + st.smallParts + ' = ' + n + ' phần, nên 1 phần là ' + st.diff + ' : ' + n + ' = ' + res.unit + '.',
        en: 'There ' + (n === 1 ? 'is ' : 'are ') + st.bigParts + ' − ' + st.smallParts + ' = ' + n + (n === 1 ? ' extra part' : ' extra parts') + ', so 1 part is ' + st.diff + ' ÷ ' + n + ' = ' + res.unit + '.' };
      if (now.g === res.unit) return { vi: 'Đúng rồi! ' + why.vi, en: 'Right! ' + why.en };
      return { vi: 'Chưa khớp, con đoán ' + now.g + '. ' + why.vi + ' Con đoán đúng một sơ đồ khác rồi quay lại đây.', en: 'Not a match, you said ' + now.g + '. ' + why.en + ' Get another diagram right, then come back.' };
    }

    function paint() {
      var res = solve(st.smallParts, st.bigParts, st.diff), now = res.valid ? log[key()] : null, seen = !!now && !now.open;
      steppers.forEach(function (p) {
        p.num.textContent = String(st[p.prop]);
        p.minus.setAttribute('aria-disabled', st[p.prop] <= MIN_PARTS ? 'true' : 'false');
        p.plus.setAttribute('aria-disabled', st[p.prop] >= MAX_PARTS ? 'true' : 'false');
      });
      diffs.forEach(function (d) { d.el.setAttribute('aria-pressed', d.v === st.diff ? 'true' : 'false'); });
      guessRow.hidden = !res.valid;
      if (res.valid) guessChoices(st.smallParts, st.bigParts, st.diff).forEach(function (v, i) {
        setBi(picks[i], { vi: '1 phần = ' + v, en: '1 part = ' + v });
        picks[i].setAttribute('data-guess', String(v));
        picks[i].setAttribute('aria-pressed', seen && now.g === v ? 'true' : 'false');
        picks[i].setAttribute('aria-disabled', seen ? 'true' : 'false');
      });

      svg.innerHTML = drawing();
      svg.setAttribute('aria-label', KL.i18n.plain({ vi: 'Sơ đồ đoạn thẳng: số bé ' + st.smallParts + ' phần, số lớn ' + st.bigParts + ' phần, hiệu ' + st.diff, en: 'Bar diagram: small number ' + st.smallParts + ' parts, large number ' + st.bigParts + ' parts, gap ' + st.diff }));
      KL.ui.clear(readout);
      readout.appendChild(bi(res.reason === 'order' ? { vi: 'Chưa có phần chênh', en: 'No extra parts yet' }
        : !res.valid ? { vi: st.diff + ' : ' + res.diffParts + ' không ra số tự nhiên', en: st.diff + ' ÷ ' + res.diffParts + ' is not whole' }
        : seen ? { vi: '1 phần = ' + res.unit + ' · Số bé = ' + res.small + ' · Số lớn = ' + res.big, en: '1 part = ' + res.unit + ' · Small = ' + res.small + ' · Large = ' + res.big }
          : { vi: '1 phần = ?', en: '1 part = ?' }, 'span', 'wk-value big'));
      setBi(msg, say(res, now));
    }

    paint();
    return { destroy: function () {} };
  }

  barRatio.model = model;
  KL.registerWidget('m5-difference-ratio/bar-ratio', barRatio);
})(typeof window !== 'undefined' ? window : globalThis);
