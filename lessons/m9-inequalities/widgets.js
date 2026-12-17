/* m9-inequalities widgets (Toán 9 tập một, Chương II Bài 5–6, Kết nối tri thức).
 * "ineq-ray": interactive linear inequality solver & number-line ray plotter.
 * Pure model: KL.widgets['m9-inequalities/ineq-ray'].model (no DOM).
 * All examples are self-written (not copied from SGK).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var INK = '#1e293b', MUTED = '#64748b', LINE = '#64748b', PAPER = '#f8fafc';
  var BLUE = '#2563eb', GREEN = '#16a34a', RED = '#dc2626', ORANGE = '#ea580c';

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function r2(v) { return Math.round(v * 100) / 100; }

  var FLIP = { '<': '>', '<=': '>=', '>': '<', '>=': '<=' };
  var SYM = { '<': '<', '<=': '≤', '>': '>', '>=': '≥' };

  /** Pure function: solve a*x + b <sign> 0 (a != 0).
   * Returns { a, b, sign, outSign, flipped, bound, strict, dir }. */
  function solveLinearIneq(a, b, sign) {
    if (!a || !isFinite(a)) throw new Error('a must be non-zero');
    var s = (sign === '≤') ? '<=' : (sign === '≥' ? '>=' : sign);
    if (!FLIP[s]) throw new Error('invalid sign: ' + sign);
    var flipped = a < 0;
    var outSign = flipped ? FLIP[s] : s;
    var raw = -b / a;
    var bound = Math.abs(raw) < 1e-9 ? 0 : Math.round(raw * 1000) / 1000;
    var strict = (outSign === '<' || outSign === '>');
    var dir = (outSign === '>' || outSign === '>=') ? 'right' : 'left';
    return {
      a: a,
      b: b,
      sign: s,
      outSign: outSign,
      flipped: flipped,
      bound: bound,
      strict: strict,
      dir: dir
    };
  }

  function fmtNum(v) {
    var s = String(Math.round(v * 100) / 100);
    return s.replace('.', ',').replace('-', '−');
  }

  function formatIneq(a, b, sign) {
    var aStr = a === 1 ? 'x' : (a === -1 ? '−x' : (fmtNum(a) + 'x'));
    var bStr = b === 0 ? '' : (b > 0 ? (' + ' + fmtNum(b)) : (' − ' + fmtNum(-b)));
    return aStr + bStr + ' ' + SYM[sign] + ' 0';
  }

  function tasksDone(state) {
    var s = state || {};
    return {
      triedNeg: !!s.sawNeg,
      pickedInt: s.intPick === 3
    };
  }

  function biText(x, y, vi, en, o) {
    o = o || {};
    var sz = o.size || 16;
    var enSz = Math.max(15, Math.round(sz * 0.9));
    var anc = o.anchor || 'middle';
    var fill = o.fill || INK;
    var w = o.weight || 700;
    if (!en || en === vi) {
      return '<text x="' + r2(x) + '" y="' + r2(y) + '" text-anchor="' + anc + '" font-size="' + sz + '" font-weight="' + w + '" fill="' + fill + '">' + esc(vi) + '</text>';
    }
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + r2(x) + '" y="' + r2(y) + '" text-anchor="' + anc + '" font-size="' + sz + '" font-weight="' + w + '" fill="' + fill + '">' + esc(vi) + '</text>' +
      '<text class="en" x="' + r2(x) + '" y="' + r2(y + Math.round(sz * 1.05)) + '" text-anchor="' + anc + '" font-size="' + enSz + '" font-weight="600" fill="' + MUTED + '">' + esc(en) + '</text>' +
      '</g>';
  }

  function renderSvg(a, b, sign) {
    var sol = solveLinearIneq(a, b, sign);
    var col = sol.flipped ? RED : BLUE;
    var minX = -6, maxX = 6, x0 = 28, x1 = 332, yAxis = 152;
    function mapX(v) {
      var cl = Math.max(minX, Math.min(maxX, v));
      return r2(x0 + (cl - minX) / (maxX - minX) * (x1 - x0));
    }
    var bx = mapX(sol.bound);

    var s = '<svg viewBox="0 0 360 218" xmlns="http://www.w3.org/2000/svg">';
    s += '<rect width="360" height="218" rx="14" fill="' + PAPER + '"/>';
    s += '<text x="180" y="28" text-anchor="middle" font-size="18" font-weight="800" fill="' + INK + '">' + esc(formatIneq(a, b, sol.sign)) + '</text>';
    s += '<text x="180" y="54" text-anchor="middle" font-size="18" font-weight="800" fill="' + col + '">⇒  x ' + SYM[sol.outSign] + ' ' + fmtNum(sol.bound) + '</text>';

    if (sol.flipped) {
      s += biText(180, 82, 'Chia cho a = ' + fmtNum(a) + ' < 0 → ĐỔI CHIỀU!', 'Dividing by a = ' + fmtNum(a) + ' < 0 → FLIP SIGN!', { size: 15, fill: RED });
    } else {
      s += biText(180, 82, 'Chia cho a = ' + fmtNum(a) + ' > 0 → giữ nguyên chiều', 'Dividing by a = ' + fmtNum(a) + ' > 0 → keep sign', { size: 15, fill: GREEN });
    }

    /* Base number line */
    s += '<line x1="' + x0 + '" y1="' + yAxis + '" x2="' + x1 + '" y2="' + yAxis + '" stroke="' + LINE + '" stroke-width="2.5"/>';
    s += '<path d="M' + (x1 - 7) + ',' + (yAxis - 5) + ' L' + x1 + ',' + yAxis + ' L' + (x1 - 7) + ',' + (yAxis + 5) + '" fill="none" stroke="' + LINE + '" stroke-width="2.5"/>';

    /* Shaded ray */
    if (sol.dir === 'right') {
      s += '<line class="ray" x1="' + bx + '" y1="' + yAxis + '" x2="' + x1 + '" y2="' + yAxis + '" stroke="' + col + '" stroke-width="6" stroke-linecap="round"/>';
    } else {
      s += '<line class="ray" x1="' + x0 + '" y1="' + yAxis + '" x2="' + bx + '" y2="' + yAxis + '" stroke="' + col + '" stroke-width="6" stroke-linecap="round"/>';
    }

    /* Ticks at even integers */
    [-6, -4, -2, 0, 2, 4, 6].forEach(function (t) {
      var tx = mapX(t);
      s += '<line x1="' + tx + '" y1="' + (yAxis - 6) + '" x2="' + tx + '" y2="' + (yAxis + 6) + '" stroke="' + LINE + '" stroke-width="2"/>';
      s += '<text x="' + tx + '" y="' + (yAxis + 26) + '" text-anchor="middle" font-size="16" font-weight="700" fill="' + MUTED + '">' + (t < 0 ? ('−' + (-t)) : String(t)) + '</text>';
    });

    /* Endpoint dot (open for strict, filled for non-strict) */
    s += '<circle cx="' + bx + '" cy="' + yAxis + '" r="7" fill="' + (sol.strict ? '#ffffff' : col) + '" stroke="' + col + '" stroke-width="3"/>';
    s += '<text x="' + bx + '" y="' + (yAxis - 14) + '" text-anchor="middle" font-size="16" font-weight="800" fill="' + col + '">' + fmtNum(sol.bound) + '</text>';
    s += '</svg>';
    return s;
  }

  var model = {
    solveLinearIneq: solveLinearIneq,
    formatIneq: formatIneq,
    tasksDone: tasksDone,
    renderSvg: renderSvg
  };

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    ui.addStyle('m9-ineq-ray',
      '.m9ir-wrap{display:flex;flex-direction:column;gap:.55rem}' +
      '.m9ir-svg svg{display:block;width:100%;max-width:380px}'
    );

    var state = { a: 2, b: -4, sign: '<', sawNeg: false, intPick: null };
    var wrap = h('div.m9ir-wrap');
    var svgHost = h('div.m9ir-svg', { 'data-role': 'ray' });
    var aRow = h('div.wk-seg');
    var sRow = h('div.wk-seg');
    var qRow = h('div.wk-seg');
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    function say(t) { ui.clear(msg).appendChild(bi(t)); }

    function setA(val) {
      state.a = val;
      if (val < 0) state.sawNeg = true;
      var done = tasksDone(state);
      if (done.triedNeg && ctx && ctx.done) ctx.done('flip-neg');
      draw();
      var sol = solveLinearIneq(state.a, state.b, state.sign);
      if (sol.flipped) {
        say({
          vi: 'Vì a = ' + val + ' < 0, chia hai vế cho số âm làm chiều bất đẳng thức đổi từ ' + SYM[sol.sign] + ' sang ' + SYM[sol.outSign] + '!',
          en: 'Since a = ' + val + ' < 0, dividing by a negative flips the sign from ' + SYM[sol.sign] + ' to ' + SYM[sol.outSign] + '!'
        });
      } else {
        say({
          vi: 'Vì a = ' + val + ' > 0, chia hai vế cho số dương giữ nguyên chiều ' + SYM[sol.outSign] + '.',
          en: 'Since a = ' + val + ' > 0, dividing by a positive keeps the sign ' + SYM[sol.outSign] + '.'
        });
      }
    }

    function setSign(sg) {
      state.sign = sg;
      draw();
    }

    function pickInt(v) {
      state.intPick = v;
      var done = tasksDone(state);
      draw();
      if (done.pickedInt) {
        if (ctx && ctx.done) ctx.done('max-int');
        say({
          vi: 'Đúng! 2x − 7 < 0 ⇔ x < 3,5 nên số nguyên lớn nhất thỏa mãn là 3 (dấu < không lấy 3,5 và 4 > 3,5).',
          en: 'Right! 2x − 7 < 0 ⇔ x < 3.5, so the largest integer solution is 3.'
        });
      } else {
        say({
          vi: 'Thử lại: giải 2x − 7 < 0 được x < 3,5. Tìm số nguyên lớn nhất nhỏ hơn 3,5.',
          en: 'Try again: 2x − 7 < 0 gives x < 3.5. Find the largest integer strictly less than 3.5.'
        });
      }
    }

    function draw() {
      svgHost.innerHTML = renderSvg(state.a, state.b, state.sign);
      ui.clear(aRow);
      [-4, -2, -1, 1, 2, 4].forEach(function (v) {
        aRow.appendChild(h('button', {
          type: 'button',
          'data-role': 'a-' + v,
          'aria-pressed': String(state.a === v),
          onclick: function () { setA(v); }
        }, 'a = ' + (v < 0 ? ('−' + (-v)) : v)));
      });
      ui.clear(sRow);
      ['<', '<=', '>', '>='].forEach(function (sg) {
        sRow.appendChild(h('button', {
          type: 'button',
          'data-role': 'sign-' + sg,
          'aria-pressed': String(state.sign === sg),
          onclick: function () { setSign(sg); }
        }, SYM[sg]));
      });
      ui.clear(qRow);
      [2, 3, 4, 5].forEach(function (v) {
        qRow.appendChild(h('button', {
          type: 'button',
          'data-role': 'int-' + v,
          'aria-pressed': String(state.intPick === v),
          onclick: function () { pickInt(v); }
        }, String(v)));
      });
    }

    wrap.appendChild(h('div.wk-label', null, bi({
      vi: '1. Đổi hệ số a (âm hoặc dương) và dấu BĐT để xem trục nghiệm:',
      en: '1. Change coefficient a (negative or positive) and the sign to watch the ray:'
    })));
    wrap.appendChild(svgHost);
    wrap.appendChild(aRow);
    wrap.appendChild(sRow);
    wrap.appendChild(h('div.wk-label', null, bi({
      vi: '2. Số nguyên lớn nhất thỏa mãn 2x − 7 < 0 là số nào?',
      en: '2. What is the largest integer satisfying 2x − 7 < 0?'
    })));
    wrap.appendChild(qRow);
    wrap.appendChild(msg);
    host.appendChild(wrap);

    draw();
    say({
      vi: 'Thử bấm a = −2 hoặc a = −1 để thấy chiều bất đẳng thức đảo ngược trên trục số.',
      en: 'Press a = −2 or a = −1 to watch the inequality direction flip on the number line.'
    });
    return { destroy: function () { ui.clear(host); } };
  }

  mount.model = model;
  KL.registerWidget('m9-inequalities/ineq-ray', mount);
})(typeof window !== 'undefined' ? window : globalThis);
