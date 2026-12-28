/* [Gemini] m2-times-2-5 widgets (grade 2, Toán).
 * "plates": three child-friendly modes on one table:
 *   1. Đặt đĩa (Multiply): pick group size (2 or 5 fruits per plate), tap +1 đĩa / -1 đĩa (1..10 plates).
 *      Shows the repeated addition (2 + 2 + ...) and the multiplication (2 × n = total).
 *      Task "make-mul": set 5 per plate and place 4 plates.
 *   2. Đoán trước (Predict): shows 6 plates of 2 fruits with "?" total. Child must pick a prediction
 *      before tapping "Xem" (Reveal). Only a right guess + reveal finishes task "predict".
 *   3. Chia đều (Share): 10 fruits in a basket and 2 plates. Child taps a plate to put 1 fruit on it
 *      until the basket is empty. Task "share" finishes only when all 10 are dealt equally (5 each).
 * Pure model exposed at KL.widgets['m2-times-2-5/plates'].model.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var model = {
    W: 400, H: 240,
    SIZES: [2, 5],
    MIN_PLATES: 1, MAX_PLATES: 10,
    PREDICT: { size: 2, plates: 6, choices: [8, 12, 15] },
    SHARE: { total: 10, plates: 2 },
    /** Repeated addition string and total for `size` taken `n` times. */
    groups: function (size, n) {
      var k = Math.max(0, Math.floor(Number(n) || 0));
      var s = Math.max(0, Math.floor(Number(size) || 0));
      var parts = [];
      for (var i = 0; i < k; i++) parts.push(String(s));
      return { sum: parts.join(' + '), total: s * k };
    },
    /** Fair share of `total` items into `plates` equal plates. */
    share: function (total, plates) {
      var t = Math.max(0, Math.floor(Number(total) || 0));
      var p = Math.max(1, Math.floor(Number(plates) || 1));
      var each = Math.floor(t / p);
      return { each: each, left: t - each * p };
    },
    /** Skip-counting sequence of length `n` by `size`. */
    skip: function (size, n) {
      var k = Math.max(0, Math.floor(Number(n) || 0));
      var s = Math.max(0, Math.floor(Number(size) || 0));
      var out = [];
      for (var i = 1; i <= k; i++) out.push(s * i);
      return out;
    }
  };

  function drawApple(cx, cy, r, isOrange) {
    var fill = isOrange ? '#fb923c' : '#ef4444';
    var stroke = isOrange ? '#9a3412' : '#991b1b';
    return '<g class="obj-fruit"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>' +
      '<path d="M' + cx + ',' + (cy - r) + ' l3,-5" stroke="#15803d" stroke-width="2.5" stroke-linecap="round"/></g>';
  }

  function drawPlateWith(cx, cy, count, isOrange, rx, ry) {
    rx = rx || 30; ry = ry || 16;
    var s = '<g class="obj-plate"><ellipse cx="' + cx + '" cy="' + (cy + 10) + '" rx="' + rx + '" ry="' + ry + '" fill="#e2e8f0" stroke="#475569" stroke-width="2.5"/>' +
      '<ellipse cx="' + cx + '" cy="' + (cy + 8) + '" rx="' + (rx - 6) + '" ry="' + (ry - 5) + '" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>';
    var r = count >= 5 ? 6.5 : 8;
    var pts = count === 0 ? [] :
      count === 1 ? [[0, 0]] :
      count === 2 ? [[-11, 2], [11, 2]] :
      count === 3 ? [[-12, 4], [0, -4], [12, 4]] :
      count === 4 ? [[-12, -3], [12, -3], [-12, 9], [12, 9]] :
      [[-14, -4], [0, -6], [14, -4], [-8, 8], [8, 8]];
    for (var i = 0; i < count && i < pts.length; i++) {
      s += drawApple(cx + pts[i][0], cy + pts[i][1], r, isOrange);
    }
    if (count > 5) {
      for (var j = 5; j < count; j++) {
        var dx = ((j - 5) - (count - 6) / 2) * 12;
        s += drawApple(cx + dx, cy - 14, 5.5, isOrange);
      }
    }
    return s + '</g>';
  }

  function plates(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, S = KL.svg;
    KL.ui.addStyle('m2-times-2-5',
      '.pl{display:flex;flex-direction:column;gap:.7rem}.pl svg{width:100%;height:auto;display:block}' +
      '.pl-row{display:flex;flex-wrap:wrap;gap:.5rem;justify-content:center;align-items:center}' +
      '.pl .wk-btn{min-height:56px;font-size:1.05rem;font-weight:800;min-width:3.6rem}' +
      '.pl .wk-btn[aria-pressed="true"]{background:var(--primary);color:#fff;border-color:var(--primary)}' +
      '.pl-note{font-size:.95rem;text-align:center;opacity:.85}');

    var st = {
      view: 'mul',
      size: 2,
      plates: 1,
      guess: null,
      revealed: false,
      counts: [0, 0]
    };

    var wrap = h('div.pl');
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'pl-msg' });
    var note = h('div.pl-note', { 'data-role': 'pl-note' });
    var svg = S.create(model.W, model.H, { alt: { vi: 'Bàn xếp đĩa hoa quả', en: 'Table with plates of fruit' } });
    svg.setAttribute('data-role', 'pl-board');

    function say(x) {
      KL.ui.clear(msg).appendChild(bi(x));
      if (KL.speak) KL.speak.say(x);
    }

    function btn(text, role, handler, extra) {
      var attrs = Object.assign({ type: 'button', 'data-role': role, onclick: handler }, extra || {});
      return h('button.wk-btn', attrs, [typeof text === 'string' ? h('span', { text: text }) : bi(text)]);
    }

    var vMul = btn({ vi: 'Đặt đĩa', en: 'Plates' }, 'view-mul', function () { st.view = 'mul'; KL.ui.clear(msg); draw(); });
    var vPre = btn({ vi: 'Đoán trước', en: 'Predict' }, 'view-predict', function () { st.view = 'predict'; KL.ui.clear(msg); draw(); });
    var vSha = btn({ vi: 'Chia đều', en: 'Share' }, 'view-share', function () { st.view = 'share'; KL.ui.clear(msg); draw(); });

    var sizeBtns = model.SIZES.map(function (sz) {
      return btn({ vi: sz + ' quả/đĩa', en: sz + ' per plate' }, 'size-' + sz, function () {
        st.size = sz;
        st.plates = 1;
        KL.ui.clear(msg);
        draw();
      }, { 'data-size': String(sz) });
    });

    var addPlateBtn = btn({ vi: '+ 1 đĩa', en: '+ 1 plate' }, 'add-plate', function () {
      if (st.plates >= model.MAX_PLATES) return;
      st.plates++;
      draw();
      var g = model.groups(st.size, st.plates);
      say({ vi: st.size + ' được lấy ' + st.plates + ' lần, bằng ' + g.total + '.', en: st.size + ' taken ' + st.plates + ' times equals ' + g.total + '.' });
      if (st.size === 5 && st.plates === 4) ctx.done('make-mul');
    });

    var subPlateBtn = btn({ vi: '− 1 đĩa', en: '− 1 plate' }, 'sub-plate', function () {
      if (st.plates <= model.MIN_PLATES) return;
      st.plates--;
      draw();
      var g = model.groups(st.size, st.plates);
      say({ vi: st.size + ' được lấy ' + st.plates + ' lần, bằng ' + g.total + '.', en: st.size + ' taken ' + st.plates + ' times equals ' + g.total + '.' });
      if (st.size === 5 && st.plates === 4) ctx.done('make-mul');
    });

    var guessBtns = model.PREDICT.choices.map(function (val) {
      return btn(String(val), 'guess-' + val, function () {
        st.guess = val;
        st.revealed = false;
        draw();
        say({ vi: 'Con đoán ' + val + ' quả. Bấm Xem để kiểm tra.', en: 'You guessed ' + val + '. Tap Check to see.' });
      }, { 'data-guess': String(val) });
    });

    var revealBtn = btn({ vi: 'Xem', en: 'Check' }, 'reveal', function () {
      if (st.guess == null) {
        say({ vi: 'Con chọn một số đoán trước đã nhé.', en: 'Pick a guess first.' });
        return;
      }
      var ans = model.groups(model.PREDICT.size, model.PREDICT.plates).total;
      if (st.guess === ans) {
        st.revealed = true;
        draw();
        say({ vi: 'Đúng rồi! 2 được lấy 6 lần bằng 12 quả.', en: 'Right! 2 taken 6 times equals 12.' });
        ctx.done('predict');
      } else {
        st.revealed = false;
        draw();
        say({ vi: 'Chưa đúng. Con đếm thêm 2 trên từng đĩa rồi đoán lại.', en: 'Not yet. Count on by 2s on each plate and try again.' });
      }
    });

    var shareBtns = [0, 1].map(function (idx) {
      return btn({ vi: '+ 1 vào đĩa ' + (idx + 1), en: '+ 1 to plate ' + (idx + 1) }, 'deal-' + idx, function () {
        var used = st.counts[0] + st.counts[1];
        if (used >= model.SHARE.total) return;
        st.counts[idx]++;
        draw();
        var left = model.SHARE.total - (st.counts[0] + st.counts[1]);
        if (left === 0) {
          var target = model.share(model.SHARE.total, model.SHARE.plates).each;
          if (st.counts[0] === target && st.counts[1] === target) {
            say({
              vi: 'Đều rồi! 10 chia 2 bằng 5 quả mỗi đĩa.',
              en: 'Equal! 10 divided by 2 equals 5 on each plate.'
            });
            ctx.done('share');
          } else {
            say({
              vi: 'Hai đĩa chưa đều nhau. Con bấm Chia lại nhé.',
              en: 'The two plates are not equal. Tap Reset to try again.'
            });
          }
        } else {
          say({ vi: 'Còn ' + left + ' quả trong giỏ.', en: left + ' left in the basket.' });
        }
      });
    });

    var resetShareBtn = btn({ vi: 'Chia lại', en: 'Reset' }, 'reset-share', function () {
      st.counts = [0, 0];
      KL.ui.clear(msg);
      draw();
    });

    var mulRows = h('div', null, [
      h('div.pl-row', null, sizeBtns),
      h('div.pl-row', null, [subPlateBtn, addPlateBtn])
    ]);
    var preRows = h('div', null, [
      h('div.pl-row', null, guessBtns.concat([revealBtn]))
    ]);
    var shaRows = h('div', null, [
      h('div.pl-row', null, shareBtns.concat([resetShareBtn]))
    ]);

    function drawMul() {
      var g = model.groups(st.size, st.plates);
      var out = '<rect width="400" height="240" rx="14" fill="#f8fafc"/>';
      var perRow = st.plates <= 5 ? st.plates : Math.ceil(st.plates / 2);
      var rows = st.plates <= 5 ? 1 : 2;
      for (var i = 0; i < st.plates; i++) {
        var r = Math.floor(i / perRow);
        var c = i % perRow;
        var inThisRow = r === 0 ? perRow : (st.plates - perRow);
        var cx = 200 + (c - (inThisRow - 1) / 2) * 74;
        var cy = rows === 1 ? 82 : (r === 0 ? 54 : 114);
        out += drawPlateWith(cx, cy, st.size, st.size === 5, 29, 14);
      }
      var sumStr = st.plates <= 6 ? g.sum : (st.size + ' + ' + st.size + ' + … (' + st.plates + ')');
      out += '<text x="200" y="176" text-anchor="middle" font-size="22" font-weight="700" fill="#475569">' + sumStr + '</text>';
      out += '<text x="200" y="218" text-anchor="middle" font-size="34" font-weight="800" fill="#1e293b">' + st.size + ' × ' + st.plates + ' = ' + g.total + '</text>';
      svg.innerHTML = out;
      svg.setAttribute('data-view', 'mul');
      svg.setAttribute('data-size', String(st.size));
      svg.setAttribute('data-plates', String(st.plates));
      svg.setAttribute('data-total', String(g.total));
    }

    function drawPredict() {
      var p = model.PREDICT;
      var ans = model.groups(p.size, p.plates).total;
      var out = '<rect width="400" height="240" rx="14" fill="#f8fafc"/>';
      for (var i = 0; i < p.plates; i++) {
        var r = Math.floor(i / 3), c = i % 3;
        out += drawPlateWith(92 + c * 108, 56 + r * 62, p.size, false, 32, 15);
      }
      var eqText = st.revealed ? (p.size + ' × ' + p.plates + ' = ' + ans) : (p.size + ' × ' + p.plates + ' = ?');
      out += '<text x="200" y="206" text-anchor="middle" font-size="34" font-weight="800" fill="' + (st.revealed ? '#15803d' : '#2563eb') + '">' + eqText + '</text>';
      svg.innerHTML = out;
      svg.setAttribute('data-view', 'predict');
      svg.setAttribute('data-revealed', st.revealed ? '1' : '0');
    }

    function drawShare() {
      var left = model.SHARE.total - (st.counts[0] + st.counts[1]);
      var out = '<rect width="400" height="240" rx="14" fill="#f8fafc"/>';
      out += '<rect x="115" y="14" width="170" height="62" rx="14" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>';
      for (var i = 0; i < left; i++) {
        var r = Math.floor(i / 5), c = i % 5;
        out += drawApple(146 + c * 27, 36 + r * 22, 8, true);
      }
      out += '<text x="340" y="54" text-anchor="middle" font-size="24" font-weight="800" fill="#9a3412">' + left + '</text>';
      out += drawPlateWith(112, 152, st.counts[0], true, 56, 22);
      out += drawPlateWith(288, 152, st.counts[1], true, 56, 22);
      out += '<text x="112" y="218" text-anchor="middle" font-size="28" font-weight="800" fill="#1e293b">' + st.counts[0] + '</text>';
      out += '<text x="288" y="218" text-anchor="middle" font-size="28" font-weight="800" fill="#1e293b">' + st.counts[1] + '</text>';
      svg.innerHTML = out;
      svg.setAttribute('data-view', 'share');
      svg.setAttribute('data-left', String(left));
      svg.setAttribute('data-p0', String(st.counts[0]));
      svg.setAttribute('data-p1', String(st.counts[1]));
    }

    function draw() {
      if (st.view === 'mul') drawMul();
      else if (st.view === 'predict') drawPredict();
      else drawShare();

      vMul.setAttribute('aria-pressed', st.view === 'mul' ? 'true' : 'false');
      vPre.setAttribute('aria-pressed', st.view === 'predict' ? 'true' : 'false');
      vSha.setAttribute('aria-pressed', st.view === 'share' ? 'true' : 'false');

      sizeBtns.forEach(function (b) {
        b.setAttribute('aria-pressed', Number(b.getAttribute('data-size')) === st.size ? 'true' : 'false');
      });
      guessBtns.forEach(function (b) {
        b.setAttribute('aria-pressed', Number(b.getAttribute('data-guess')) === st.guess ? 'true' : 'false');
      });

      mulRows.hidden = st.view !== 'mul';
      preRows.hidden = st.view !== 'predict';
      shaRows.hidden = st.view !== 'share';
      addPlateBtn.disabled = st.plates >= model.MAX_PLATES;
      subPlateBtn.disabled = st.plates <= model.MIN_PLATES;

      var noteBi = st.view === 'mul'
        ? { vi: 'Số quả mỗi đĩa đứng trước, số đĩa đứng sau.', en: 'Items per plate first, number of plates second.' }
        : st.view === 'predict'
          ? { vi: 'Con đoán tổng trước rồi bấm Xem.', en: 'Guess the total first, then tap Check.' }
          : { vi: 'Rải hết 10 quả sao cho hai đĩa bằng nhau.', en: 'Deal all 10 fruits so both plates are equal.' };
      KL.ui.clear(note).appendChild(bi(noteBi));
    }

    wrap.appendChild(h('div.pl-row', null, [vMul, vPre, vSha]));
    wrap.appendChild(svg);
    wrap.appendChild(mulRows);
    wrap.appendChild(preRows);
    wrap.appendChild(shaRows);
    wrap.appendChild(msg);
    wrap.appendChild(note);
    host.appendChild(wrap);
    draw();

    return { destroy: function () {} };
  }

  plates.model = model;
  KL.registerWidget('m2-times-2-5/plates', plates);
})(typeof window !== 'undefined' ? window : globalThis);
