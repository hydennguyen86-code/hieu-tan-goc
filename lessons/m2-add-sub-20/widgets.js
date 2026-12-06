/* [Opus] m2-add-sub-20 widgets (grade 2, docs/LOP1-LOP2.md §3.4).
 * "ten-frames": two ten frames side by side.
 *   Cộng (add): red dots in the left frame, blue dots in the right one. Each tap on "Chuyển 1 chấm" moves one blue dot
 *   into the left frame until it is full (10). Then the split appears and is read out: 8 + 5 = 8 + 2 + 3 = 13.
 *   Trừ (take away): 1 full frame (one ten) and the loose dots of a teen number. Each tap on "Bớt 1 chấm" crosses out
 *   one dot, the loose ones first, then dots of the ten: 13 − 5 = 13 − 3 − 2 = 8, with "Thử lại:" read after it.
 * The pure model is KL.widgets['m2-add-sub-20/ten-frames'].model (tests/m2-add-sub-20.test.js).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var model = {
    W: 400, H: 200, CELL: 34, LX: 18, RX: 212, Y: 50,
    /** add: a + b by filling the first ten. fill = dots moved to make 10, rest = what is left over. */
    makeTen: function (a, b) { var fill = Math.max(0, Math.min(10 - a, b)); return { fill: fill, rest: b - fill, sum: a + b }; },
    /** take away b from a teen number a: first the loose ones (back to 10), then the rest from the ten. */
    subThroughTen: function (a, b) { var ones = Math.max(0, a - 10), first = Math.min(ones, b); return { first: first, second: b - first, diff: a - b }; },
    /** 13 -> { tens: 1, ones: 3 } */
    tensOnes: function (n) { return { tens: Math.floor(n / 10), ones: n % 10 }; },
    /** the written split, e.g. '8 + 5 = 8 + 2 + 3 = 13' (no split when the second number fits the first ten) */
    addText: function (a, b) {
      var m = model.makeTen(a, b);
      return m.rest > 0 && m.fill > 0 ? a + ' + ' + b + ' = ' + a + ' + ' + m.fill + ' + ' + m.rest + ' = ' + m.sum : a + ' + ' + b + ' = ' + m.sum;
    },
    /** e.g. '13 − 5 = 13 − 3 − 2 = 8' */
    subText: function (a, b) {
      var m = model.subThroughTen(a, b);
      return m.second > 0 && m.first > 0 ? a + ' − ' + b + ' = ' + a + ' − ' + m.first + ' − ' + m.second + ' = ' + m.diff : a + ' − ' + b + ' = ' + m.diff;
    },
    /** centre of cell i (0–9, two rows of five) of the frame whose left edge is x0 */
    cell: function (x0, i) { return { x: x0 + (i % 5) * model.CELL + model.CELL / 2, y: model.Y + Math.floor(i / 5) * model.CELL + model.CELL / 2 }; }
  };

  function tenFrames(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, S = KL.svg;
    KL.ui.addStyle('m2-add-sub-20', '.tf{display:flex;flex-direction:column;gap:.7rem}.tf svg{width:100%;height:auto;display:block}' +
      '.tf-row{display:flex;flex-wrap:wrap;gap:.5rem;justify-content:center;align-items:center}.tf .wk-btn{min-height:56px;font-size:1.1rem;font-weight:800;min-width:3.5rem}' +
      '.tf-modes .wk-btn[aria-pressed="true"]{background:var(--primary);color:#fff;border-color:var(--primary)}' +
      '.tf-n{font-size:2.2rem;font-weight:900;min-width:2.8rem;text-align:center}.tf-sum{font-size:1.9rem;font-weight:900;text-align:center;line-height:1.2}.tf-go{min-width:10rem!important}');
    var st = { mode: 'add', a: 8, b: 5, moved: 0, taken: 0 }, sums = {};
    var wrap = h('div.tf'), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'tf-msg' });
    function say(x) { KL.ui.clear(msg).appendChild(bi(x)); if (KL.speak) KL.speak.say(x); }
    var svg = S.create(model.W, model.H, { alt: { vi: 'Hai khung mười ô có chấm đỏ và chấm xanh', en: 'Two ten frames with red and blue dots' } });
    svg.setAttribute('data-role', 'tf-board');

    function btn(text, role, label, onClick) {
      var b = h('button.wk-btn', { type: 'button', 'data-role': role, 'aria-label': label ? KL.i18n.plain(label) : null }, typeof text === 'string' ? h('span', { text: text }) : bi(text));
      b.addEventListener('click', onClick);
      return b;
    }
    var mAdd = btn({ vi: 'Cộng', en: 'Add' }, 'mode-add', null, function () { st.mode = 'add'; st.a = 8; st.b = 5; reset(); });
    var mSub = btn({ vi: 'Trừ', en: 'Take away' }, 'mode-sub', null, function () { st.mode = 'sub'; st.a = 13; st.b = 5; reset(); });
    var aMinus = btn('− 1', 'a-minus', { vi: 'Số đầu bớt 1', en: 'First number down' }, function () { setN('a', st.a - 1); });
    var aPlus = btn('+ 1', 'a-plus', { vi: 'Số đầu thêm 1', en: 'First number up' }, function () { setN('a', st.a + 1); });
    var bMinus = btn('− 1', 'b-minus', { vi: 'Số sau bớt 1', en: 'Second number down' }, function () { setN('b', st.b - 1); });
    var bPlus = btn('+ 1', 'b-plus', { vi: 'Số sau thêm 1', en: 'Second number up' }, function () { setN('b', st.b + 1); });
    var go = btn({ vi: 'Chuyển 1 chấm', en: 'Move 1 dot' }, 'move', null, step);
    go.classList.add('tf-go');
    var again = btn({ vi: 'Làm lại', en: 'Start again' }, 'reset', null, reset);
    var aBox = h('div.tf-n', { 'data-role': 'tf-a' }), bBox = h('div.tf-n', { 'data-role': 'tf-b' }), sign = h('div.tf-n', { 'data-role': 'tf-sign' });
    var sum = h('div.tf-sum', { 'data-role': 'tf-sum' });

    function range(k) { return st.mode === 'add' ? [2, 9] : k === 'a' ? [11, 18] : [2, 9]; }
    function setN(k, v) { var r = range(k); st[k] = Math.max(r[0], Math.min(r[1], v)); reset(); }
    function reset() { st.moved = 0; st.taken = 0; KL.ui.clear(msg); draw(); }
    function finished() {
      return st.mode === 'add' ? st.moved >= model.makeTen(st.a, st.b).fill : st.taken >= st.b;
    }

    function dot(x0, i, color, cls, crossed) {
      var c = model.cell(x0, i), s = '<circle class="tf-dot ' + cls + (crossed ? ' tf-gone' : '') + '" cx="' + c.x + '" cy="' + c.y + '" r="12" fill="' + color + '"' + (crossed ? ' opacity=".35"' : '') + '/>';
      if (crossed) s += '<path class="tf-cross" d="M' + (c.x - 11) + ',' + (c.y - 11) + ' L' + (c.x + 11) + ',' + (c.y + 11) + ' M' + (c.x + 11) + ',' + (c.y - 11) + ' L' + (c.x - 11) + ',' + (c.y + 11) + '" stroke="#0f172a" stroke-width="5" stroke-linecap="round"/>';
      return s;
    }
    function frame(x0) {
      var s = '';
      for (var i = 0; i < 10; i++) { var c = model.cell(x0, i); s += '<rect x="' + (c.x - model.CELL / 2) + '" y="' + (c.y - model.CELL / 2) + '" width="' + model.CELL + '" height="' + model.CELL + '" fill="#fff" stroke="#475569" stroke-width="2.5"/>'; }
      return s;
    }
    function draw() {
      var out = '<rect width="400" height="200" rx="16" fill="#f8fafc"/>' + frame(model.LX) + frame(model.RX), i, left = 0, right = 0;
      if (st.mode === 'add') {
        for (i = 0; i < st.a; i++) out += dot(model.LX, i, '#ef4444', 'tf-red');
        for (i = 0; i < st.moved; i++) out += dot(model.LX, st.a + i, '#2563eb', 'tf-blue tf-moved');
        for (i = 0; i < st.b - st.moved; i++) out += dot(model.RX, i, '#2563eb', 'tf-blue');
        left = st.a + st.moved; right = st.b - st.moved;
      } else {
        var ones = st.a - 10, fromOnes = Math.min(st.taken, ones), fromTen = st.taken - fromOnes;
        for (i = 0; i < 10; i++) out += dot(model.LX, i, '#ef4444', 'tf-red', i >= 10 - fromTen);
        for (i = 0; i < ones; i++) out += dot(model.RX, i, '#ef4444', 'tf-red', i >= ones - fromOnes);
        left = 10 - fromTen; right = ones - fromOnes;
      }
      out += '<text x="' + (model.LX + 85) + '" y="170" text-anchor="middle" font-size="30" font-weight="800" fill="#1e293b">' + left + '</text>' +
        '<text x="' + (model.RX + 85) + '" y="170" text-anchor="middle" font-size="30" font-weight="800" fill="#1e293b">' + right + '</text>';
      svg.innerHTML = out;
      svg.setAttribute('data-left', String(left)); svg.setAttribute('data-right', String(right));
      var done = finished(), text = st.mode === 'add' ? model.addText(st.a, st.b) : model.subText(st.a, st.b);
      var shown = done ? text : st.a + (st.mode === 'add' ? ' + ' : ' − ') + st.b + ' = ?';
      svg.setAttribute('data-expr', shown);
      sum.textContent = shown;
      aBox.textContent = String(st.a); bBox.textContent = String(st.b); sign.textContent = st.mode === 'add' ? '+' : '−';
      mAdd.setAttribute('aria-pressed', st.mode === 'add' ? 'true' : 'false');
      mSub.setAttribute('aria-pressed', st.mode === 'sub' ? 'true' : 'false');
      KL.ui.clear(go).appendChild(bi(st.mode === 'add' ? { vi: 'Chuyển 1 chấm', en: 'Move 1 dot' } : { vi: 'Bớt 1 chấm', en: 'Take away 1 dot' }));
      go.setAttribute('data-role', st.mode === 'add' ? 'move' : 'take');
      go.disabled = done;
      var ra = range('a'), rb = range('b');
      aMinus.disabled = st.a <= ra[0]; aPlus.disabled = st.a >= ra[1]; bMinus.disabled = st.b <= rb[0]; bPlus.disabled = st.b >= rb[1];
    }
    function step() {
      if (finished()) return;
      if (st.mode === 'add') {
        st.moved++;
        draw();
        var m = model.makeTen(st.a, st.b);
        if (!finished()) { say({ vi: 'Khung trái có ' + (st.a + st.moved) + ' chấm.', en: 'The left frame has ' + (st.a + st.moved) + ' dots.' }); return; }
        if (m.fill > 0 && m.rest > 0) {
          say({ vi: 'Đủ 10 rồi, còn ' + m.rest + '. 10 và ' + m.rest + ' là ' + m.sum + '. ' + model.addText(st.a, st.b) + '.',
            en: 'That makes 10, with ' + m.rest + ' left. 10 and ' + m.rest + ' make ' + m.sum + '. ' + model.addText(st.a, st.b) + '.' });
          ctx.done('make-ten');
          sums[st.a + '+' + st.b] = true;
          if (Object.keys(sums).length >= 2) ctx.done('two-sums');
        } else say({ vi: model.addText(st.a, st.b) + '. Phép này không qua 10.', en: model.addText(st.a, st.b) + '. This one does not go past 10.' });
        return;
      }
      st.taken++;
      draw();
      var s = model.subThroughTen(st.a, st.b);
      if (!finished()) {
        if (st.taken === s.first && s.second > 0) say({ vi: 'Hết chấm lẻ, còn 10. Bớt tiếp ' + s.second + ' chấm.', en: 'No loose dots left: 10 remain. Take away ' + s.second + ' more.' });
        else say({ vi: 'Đã bớt ' + st.taken + ' chấm.', en: st.taken + ' taken away.' });
        return;
      }
      var check = { vi: 'Thử lại: ' + s.diff + ' + ' + st.b + ' = ' + st.a + '.', en: 'Check: ' + s.diff + ' + ' + st.b + ' = ' + st.a + '.' };
      if (s.second > 0 && s.first > 0) {
        say({ vi: 'Bớt ' + s.first + ' còn 10, bớt tiếp ' + s.second + ' còn ' + s.diff + '. ' + model.subText(st.a, st.b) + '. ' + check.vi,
          en: 'Take ' + s.first + ' to get 10, then ' + s.second + ' more: ' + s.diff + '. ' + model.subText(st.a, st.b) + '. ' + check.en });
        ctx.done('sub');
      } else say({ vi: model.subText(st.a, st.b) + '. ' + check.vi, en: model.subText(st.a, st.b) + '. ' + check.en });
    }

    wrap.appendChild(h('div.tf-row.tf-modes', null, [mAdd, mSub]));
    wrap.appendChild(svg);
    wrap.appendChild(h('div.tf-row', null, [aMinus, aBox, aPlus]));
    wrap.appendChild(h('div.tf-row', null, [bMinus, bBox, bPlus]));
    wrap.appendChild(sum);
    wrap.appendChild(h('div.tf-row', null, [go, again]));
    wrap.appendChild(msg);
    host.appendChild(wrap);
    draw();
    return { destroy: function () {} };
  }
  tenFrames.model = model;
  KL.registerWidget('m2-add-sub-20/ten-frames', tenFrames);
})(typeof window !== 'undefined' ? window : globalThis);
