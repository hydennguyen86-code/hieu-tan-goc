/* [Opus] m1-add-sub-10 widgets (grade 1, docs/LOP1-LOP2.md §3.3).
 * "number-line": a frog on a number line 0…10. The child sets the first number, + or −, the second number (big
 * buttons), then presses "Nhảy": one arc per hop appears (all at once), the frog sits on the result and the numbers
 * it lands on are read out. A subtraction that would go below 0 is refused with a picture: the dots there are, and dashed empty
 * circles for the ones that are missing ("không đủ để bớt"). A sum above 10 is refused too (the line stops at 10).
 * Second view: a ten frame; + adds red dots after the blue ones, − crosses out dots from the end; a refused
 * subtraction shows the missing dots as dashed circles there too.
 * The pure model is KL.widgets['m1-add-sub-10/number-line'].model (tests/m1-add-sub-10.test.js).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var WORDS_VI = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín', 'mười'];
  var WORDS_EN = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];

  var model = {
    MAX: 10, W: 400, H: 210, X0: 25, DX: 35, Y: 150,
    wordVi: function (n) { return WORDS_VI[n]; },
    wordEn: function (n) { return WORDS_EN[n]; },
    /** a + b, or null when it goes past 10 (the number line stops there) */
    add: function (a, b) { return a + b > model.MAX ? null : a + b; },
    /** a − b, or null when there is not enough to take away (grade 1 has no numbers below 0) */
    sub: function (a, b) { return a - b < 0 ? null : a - b; },
    /** the numbers the frog lands on, one per hop, starting next to `start`; null when a hop would leave 0…10 */
    hops: function (start, delta) {
      var out = [], d = delta < 0 ? -1 : 1;
      for (var i = 1; i <= Math.abs(delta); i++) out.push(start + i * d);
      return out.some(function (n) { return n < 0 || n > model.MAX; }) ? null : out;
    },
    /** the sums made from the parts a and b: 3, 4 -> 3 + 4 = 7, 4 + 3 = 7, 7 − 3 = 4, 7 − 4 = 3 (no repeats when a = b) */
    factFamily: function (a, b) {
      var w = a + b, all = [a + ' + ' + b + ' = ' + w, b + ' + ' + a + ' = ' + w, w + ' − ' + a + ' = ' + b, w + ' − ' + b + ' = ' + a];
      return all.filter(function (f, i) { return all.indexOf(f) === i; });
    },
    x: function (n) { return model.X0 + n * model.DX; }
  };

  function frog(x, y) {
    return '<g class="nl-frog"><ellipse cx="' + x + '" cy="' + y + '" rx="17" ry="12" fill="#4ade80" stroke="#15803d" stroke-width="2.5"/>' +
      '<circle cx="' + (x - 7) + '" cy="' + (y - 11) + '" r="6" fill="#fff" stroke="#15803d" stroke-width="2"/><circle cx="' + (x + 7) + '" cy="' + (y - 11) + '" r="6" fill="#fff" stroke="#15803d" stroke-width="2"/>' +
      '<circle cx="' + (x - 7) + '" cy="' + (y - 11) + '" r="2.4" fill="#0f172a"/><circle cx="' + (x + 7) + '" cy="' + (y - 11) + '" r="2.4" fill="#0f172a"/></g>';
  }

  function numberLine(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, S = KL.svg;
    KL.ui.addStyle('m1-add-sub-10', '.nl{display:flex;flex-direction:column;gap:.7rem}.nl svg{width:100%;height:auto;display:block}' +
      '.nl-row{display:flex;flex-wrap:wrap;gap:.5rem;justify-content:center;align-items:center}.nl .wk-btn{min-height:56px;font-size:1.1rem;font-weight:800;min-width:3.5rem}' +
      '.nl-views .wk-btn[aria-pressed="true"],.nl-ops .wk-btn[aria-pressed="true"]{background:var(--primary);color:#fff;border-color:var(--primary)}' +
      '.nl-n{font-size:2.2rem;font-weight:900;min-width:2.4rem;text-align:center}.nl-sum{font-size:2.4rem;font-weight:900;text-align:center;line-height:1.1}.nl-go{min-width:8rem!important}');
    var st = { view: 'line', a: 4, op: '+', b: 3, result: null, refused: null };
    var wrap = h('div.nl'), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'nl-msg' });
    function say(x) { KL.ui.clear(msg).appendChild(bi(x)); if (KL.speak) KL.speak.say(x); }
    var svg = S.create(model.W, model.H, { alt: { vi: 'Tia số từ 0 đến 10 và con ếch', en: 'A number line from 0 to 10 and a frog' } });
    svg.setAttribute('data-role', 'nl-board');

    function btn(text, role, label, onClick) {
      var b = h('button.wk-btn', { type: 'button', 'data-role': role, 'aria-label': label ? KL.i18n.plain(label) : null }, typeof text === 'string' ? h('span', { text: text }) : bi(text));
      b.addEventListener('click', onClick);
      return b;
    }
    var vLine = btn({ vi: 'Tia số', en: 'Number line' }, 'view-line', null, function () { st.view = 'line'; draw(); });
    var vFrame = btn({ vi: 'Khung mười ô', en: 'Ten frame' }, 'view-frame', null, function () { st.view = 'frame'; draw(); });
    var aMinus = btn('− 1', 'a-minus', { vi: 'Số đầu bớt 1', en: 'First number down' }, function () { set('a', st.a - 1); });
    var aPlus = btn('+ 1', 'a-plus', { vi: 'Số đầu thêm 1', en: 'First number up' }, function () { set('a', st.a + 1); });
    var bMinus = btn('− 1', 'b-minus', { vi: 'Số sau bớt 1', en: 'Second number down' }, function () { set('b', st.b - 1); });
    var bPlus = btn('+ 1', 'b-plus', { vi: 'Số sau thêm 1', en: 'Second number up' }, function () { set('b', st.b + 1); });
    var opAdd = btn({ vi: 'Cộng +', en: 'Add +' }, 'op-add', null, function () { st.op = '+'; clear(); });
    var opSub = btn({ vi: 'Trừ −', en: 'Take away −' }, 'op-sub', null, function () { st.op = '−'; clear(); });
    var go = btn({ vi: 'Nhảy', en: 'Hop' }, 'go', null, run);
    go.classList.add('nl-go');
    var aBox = h('div.nl-n', { 'data-role': 'nl-a' }), bBox = h('div.nl-n', { 'data-role': 'nl-b' });
    var sum = h('div.nl-sum', { 'data-role': 'nl-sum' });

    function set(k, v) { st[k] = Math.max(0, Math.min(model.MAX, v)); clear(); }
    function clear() { st.result = null; st.refused = null; draw(); }
    function expr() { return st.a + ' ' + st.op + ' ' + st.b + ' = ' + (st.result == null ? '?' : st.result); }

    function drawLine() {
      var out = '<rect width="400" height="210" rx="16" fill="#f8fafc"/>', y = model.Y, i;
      out += '<line x1="13" y1="' + y + '" x2="' + (model.x(10) + 18) + '" y2="' + y + '" stroke="#1e293b" stroke-width="3"/>';
      for (i = 0; i <= 10; i++) out += '<line x1="' + model.x(i) + '" y1="' + (y - 8) + '" x2="' + model.x(i) + '" y2="' + (y + 8) + '" stroke="#1e293b" stroke-width="3"/>' +
        '<text x="' + model.x(i) + '" y="' + (y + 40) + '" text-anchor="middle" font-size="26" font-weight="800" fill="#1e293b">' + i + '</text>';
      var at = st.a;
      if (st.result != null) {
        var path = model.hops(st.a, st.op === '+' ? st.b : -st.b) || [];
        var from = st.a;
        path.forEach(function (n) {
          var xa = model.x(from), xb = model.x(n), xm = (xa + xb) / 2;
          out += '<path class="nl-hop" d="M' + xa + ',' + (y - 10) + ' Q' + xm + ',' + (y - 50) + ' ' + xb + ',' + (y - 12) + '" fill="none" stroke="#2563eb" stroke-width="3.5"/>' +
            '<circle cx="' + xb + '" cy="' + (y + 31) + '" r="17" fill="none" stroke="#dc2626" stroke-width="3"/>';
          from = n;
        });
        at = st.result;
      }
      if (st.refused) {   // not enough to take away: the dots there are, and empty dashed circles for the missing ones
        for (i = 0; i < st.b; i++) {
          var cx = 200 - (st.b - 1) * 17 + i * 34;
          out += i < st.a ? '<circle class="nl-have" cx="' + cx + '" cy="40" r="13" fill="#2563eb"/>'
            : '<circle class="nl-missing" cx="' + cx + '" cy="40" r="13" fill="#fff" stroke="#dc2626" stroke-width="3" stroke-dasharray="5 4"/>';
        }
      }
      out += frog(model.x(at), y - (st.result != null ? 60 : 24));
      svg.setAttribute('viewBox', '0 0 400 210');
      svg.innerHTML = out;
    }
    function drawFrame() {
      var out = '<rect width="400" height="210" rx="16" fill="#f8fafc"/>', c = 64, x0 = 40, y0 = 40;
      var plus = st.op === '+' && st.result != null ? st.b : 0, minus = st.op === '−' && st.result != null ? st.b : 0;
      for (var i = 0; i < 10; i++) {
        var x = x0 + (i % 5) * c, y = y0 + Math.floor(i / 5) * c;
        out += '<rect x="' + x + '" y="' + y + '" width="' + c + '" height="' + c + '" fill="#fff" stroke="#475569" stroke-width="3"/>';
        if (i < st.a) out += '<circle class="nl-dot" cx="' + (x + c / 2) + '" cy="' + (y + c / 2) + '" r="22" fill="#2563eb"/>';
        else if (i < st.a + plus) out += '<circle class="nl-dot nl-new" cx="' + (x + c / 2) + '" cy="' + (y + c / 2) + '" r="22" fill="#ef4444"/>';
        else if (st.refused && i < st.b) out += '<circle class="nl-missing" cx="' + (x + c / 2) + '" cy="' + (y + c / 2) + '" r="22" fill="#fff" stroke="#dc2626" stroke-width="3" stroke-dasharray="6 5"/>';
        if (i < st.a && i >= st.a - minus) out += '<path class="nl-cross" d="M' + (x + 14) + ',' + (y + 14) + ' L' + (x + c - 14) + ',' + (y + c - 14) + ' M' + (x + c - 14) + ',' + (y + 14) + ' L' + (x + 14) + ',' + (y + c - 14) + '" stroke="#0f172a" stroke-width="6" stroke-linecap="round"/>';
      }
      svg.innerHTML = out;
    }
    function draw() {
      if (st.view === 'line') drawLine(); else drawFrame();
      svg.setAttribute('data-expr', expr());
      vLine.setAttribute('aria-pressed', st.view === 'line' ? 'true' : 'false');
      vFrame.setAttribute('aria-pressed', st.view === 'frame' ? 'true' : 'false');
      opAdd.setAttribute('aria-pressed', st.op === '+' ? 'true' : 'false');
      opSub.setAttribute('aria-pressed', st.op === '−' ? 'true' : 'false');
      aBox.textContent = String(st.a); bBox.textContent = String(st.b);
      sum.textContent = expr();
      aMinus.disabled = st.a <= 0; aPlus.disabled = st.a >= 10; bMinus.disabled = st.b <= 0; bPlus.disabled = st.b >= 10;
    }
    function run() {
      var r = st.op === '+' ? model.add(st.a, st.b) : model.sub(st.a, st.b);
      if (r == null) {
        st.result = null; st.refused = st.op === '−'; draw();
        if (st.op === '−') {
          say({ vi: 'Có ' + st.a + ' thì không bớt được ' + st.b + ', không đủ để bớt.', en: 'With ' + st.a + ' you cannot take away ' + st.b + ': there are not enough.' });
          ctx.done('too-big');
        } else say(st.view === 'frame' ? { vi: 'Quá 10 rồi, khung chỉ có 10 ô.', en: 'That is more than 10: the frame has only 10 cells.' } : { vi: 'Quá 10 rồi, tia số chỉ đến 10.', en: 'That is more than 10: the line stops at 10.' });
        return;
      }
      st.result = r; st.refused = null; draw();
      var path = model.hops(st.a, st.op === '+' ? st.b : -st.b) || [];
      // digits on screen, the voice reads them as words (KL.speak.textFor); ONE sentence, so a tap that cuts the
      // reading never lands in the gap between two sentences (see js/speak.js)
      var sign = st.op === '+' ? '+' : '−', sumTxt = st.a + ' ' + sign + ' ' + st.b + ' = ' + r;
      var vi = (path.length ? st.a + ', ' + path.join(', ') + ', vậy ' : '') + sumTxt;
      var en = (path.length ? st.a + ', ' + path.join(', ') + ', so ' : '') + sumTxt;
      if (st.op === '−') { vi += ', thử lại: ' + r + ' + ' + st.b + ' = ' + st.a; en += '; check: ' + r + ' + ' + st.b + ' = ' + st.a; }
      vi += '.'; en += '.';
      say({ vi: vi, en: en });
      ctx.done(st.op === '+' ? 'add' : 'sub');
      if (st.b === 0) ctx.done('zero');
      if (st.view === 'frame') ctx.done('frame');
    }

    wrap.appendChild(h('div.nl-row.nl-views', null, [vLine, vFrame]));
    wrap.appendChild(svg);
    wrap.appendChild(h('div.nl-row', null, [aMinus, aBox, aPlus]));
    wrap.appendChild(h('div.nl-row.nl-ops', null, [opAdd, opSub]));
    wrap.appendChild(h('div.nl-row', null, [bMinus, bBox, bPlus]));
    wrap.appendChild(sum);
    wrap.appendChild(h('div.nl-row', null, [go]));
    wrap.appendChild(msg);
    host.appendChild(wrap);
    draw();
    return { destroy: function () {} };
  }
  numberLine.model = model;
  KL.registerWidget('m1-add-sub-10/number-line', numberLine);
})(typeof window !== 'undefined' ? window : globalThis);
