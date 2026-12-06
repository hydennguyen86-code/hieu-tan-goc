/* [Opus] m1-compare widgets (grade 1, docs/LOP1-LOP2.md §3.3).
 * "match": cups on top, spoons below. Each tap on "Nối" (or on any cup or spoon) joins the next cup to the next spoon.
 * When no pair is left the extra things light up and the two numbers appear; the child picks >, < or = with big
 * buttons. "Dàn ra / Dồn lại" spreads the top row out or packs it in: the pairs and the numbers stay the same.
 * "Đổi số" gives two new rows (the list has equal rows too).
 * The pure model is KL.widgets['m1-compare/match'].model (tests/m1-compare.test.js).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var WORDS_VI = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín', 'mười'];
  var WORDS_EN = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];

  var model = {
    W: 400, H: 240, MAX: 10, TIGHT: 36, LEFT: 26, RIGHT: 374,
    /** rows offered by "Đổi số", in turn: [cups, spoons]. Two of them are equal. */
    SETS: [[5, 4], [6, 6], [3, 7], [8, 5], [4, 4], [2, 6], [9, 7], [7, 10]],
    wordVi: function (n) { return WORDS_VI[n]; },
    wordEn: function (n) { return WORDS_EN[n]; },
    /** '>' when a is greater, '<' when a is less, '=' when they are equal */
    compare: function (a, b) { return a > b ? '>' : a < b ? '<' : '='; },
    /** pairing two rows one to one: how many pairs, how many left over and on which side ('top', 'bottom' or null) */
    pairUp: function (a, b) { return { pairs: Math.min(a, b), leftover: Math.abs(a - b), side: a > b ? 'top' : a < b ? 'bottom' : null }; },
    /** x-positions of n things: packed (TIGHT apart, from the left edge) or spread over the whole width */
    layout: function (n, spread) {
      var out = [], i;
      if (n <= 0) return out;
      if (spread && n > 1) { var dx = (model.RIGHT - model.LEFT) / (n - 1); for (i = 0; i < n; i++) out.push(Math.round(model.LEFT + i * dx)); return out; }
      if (spread) return [Math.round((model.LEFT + model.RIGHT) / 2)];
      for (i = 0; i < n; i++) out.push(model.LEFT + i * model.TIGHT);
      return out;
    },
    /** how a relation is read out: { vi, en } */
    sentence: function (a, b) {
      var s = model.compare(a, b);
      if (s === '>') return { vi: WORDS_VI[a] + ' lớn hơn ' + WORDS_VI[b], en: WORDS_EN[a] + ' is greater than ' + WORDS_EN[b] };
      if (s === '<') return { vi: WORDS_VI[a] + ' bé hơn ' + WORDS_VI[b], en: WORDS_EN[a] + ' is less than ' + WORDS_EN[b] };
      return { vi: WORDS_VI[a] + ' bằng ' + WORDS_VI[b], en: WORDS_EN[a] + ' equals ' + WORDS_EN[b] };
    }
  };

  function cup(x, y, extra) {
    return '<g class="mc-thing mc-cup' + (extra ? ' mc-extra' : '') + '">' + (extra ? '<circle cx="' + x + '" cy="' + y + '" r="24" fill="#fef08a" stroke="#ca8a04" stroke-width="3"/>' : '') +
      '<path d="M' + (x - 13) + ',' + (y - 15) + ' h26 l-4,30 h-18 z" fill="#93c5fd" stroke="#1d4ed8" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M' + (x + 12) + ',' + (y - 8) + ' q11,2 8,12 q-2,5 -10,5" fill="none" stroke="#1d4ed8" stroke-width="3"/></g>';
  }
  function spoon(x, y, extra) {
    return '<g class="mc-thing mc-spoon' + (extra ? ' mc-extra' : '') + '">' + (extra ? '<circle cx="' + x + '" cy="' + (y - 4) + '" r="24" fill="#fef08a" stroke="#ca8a04" stroke-width="3"/>' : '') +
      '<ellipse cx="' + x + '" cy="' + (y - 14) + '" rx="8" ry="11" fill="#cbd5e1" stroke="#475569" stroke-width="3"/>' +
      '<rect x="' + (x - 3) + '" y="' + (y - 4) + '" width="6" height="24" rx="3" fill="#94a3b8" stroke="#475569" stroke-width="2"/></g>';
  }

  function match(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, S = KL.svg;
    KL.ui.addStyle('m1-compare', '.mc{display:flex;flex-direction:column;gap:.7rem}.mc svg{width:100%;height:auto;display:block;touch-action:manipulation}' +
      '.mc-row{display:flex;flex-wrap:wrap;gap:.6rem;justify-content:center}.mc .wk-btn{min-height:56px;font-size:1.05rem;font-weight:800;min-width:5.5rem}' +
      '.mc-thing{cursor:pointer}.mc-signs .wk-btn{font-size:2rem;min-width:4.5rem}.mc-sum{font-size:2.6rem;font-weight:900;text-align:center;line-height:1.1;min-height:1.1em}' +
      '.mc-signs[hidden],.mc-sum[hidden]{display:none}');
    var st = { set: 0, a: 5, b: 4, paired: 0, spread: false, answered: false };   // starts packed: the task says "Dàn ra", the button says "Dàn ra"
    var wrap = h('div.mc'), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'mc-msg' });
    function say(x) { KL.ui.clear(msg).appendChild(bi(x)); if (KL.speak) KL.speak.say(x); }

    var svg = S.create(model.W, model.H, { alt: { vi: 'Hàng cốc ở trên, hàng thìa ở dưới', en: 'A row of cups on top, a row of spoons below' } });
    svg.setAttribute('data-role', 'mc-board');
    var pairBtn = h('button.wk-btn', { type: 'button', 'data-role': 'pair' }, bi({ vi: 'Nối', en: 'Pair' }));
    var spreadBtn = h('button.wk-btn', { type: 'button', 'data-role': 'spread' }, bi({ vi: 'Dồn lại', en: 'Pack in' }));
    var newBtn = h('button.wk-btn', { type: 'button', 'data-role': 'new-set' }, bi({ vi: 'Đổi số', en: 'New rows' }));
    var sum = h('div.mc-sum', { 'data-role': 'mc-sum', hidden: true });
    var signs = h('div.mc-row.mc-signs', { 'data-role': 'mc-signs', hidden: true });
    ['>', '<', '='].forEach(function (s) {
      var b = h('button.wk-btn', { type: 'button', 'data-sign': s, 'aria-label': KL.i18n.plain(s === '>' ? { vi: 'dấu lớn hơn', en: 'greater than' } : s === '<' ? { vi: 'dấu bé hơn', en: 'less than' } : { vi: 'dấu bằng', en: 'equals' }) }, h('span', { text: s }));
      b.addEventListener('click', function () { pick(s); });
      signs.appendChild(b);
    });

    function done() { return st.paired >= Math.min(st.a, st.b); }
    function draw() {
      var top = model.layout(st.a, st.spread), bottom = model.layout(st.b, false), finished = done();
      var out = '<rect width="400" height="240" rx="16" fill="#f8fafc"/>';
      for (var i = 0; i < st.paired; i++) out += '<line x1="' + top[i] + '" y1="76" x2="' + bottom[i] + '" y2="160" stroke="#64748b" stroke-width="3" stroke-dasharray="6 5"/>';
      top.forEach(function (x, i) { out += cup(x, 56, finished && i >= st.paired); });
      bottom.forEach(function (x, i) { out += spoon(x, 186, finished && i >= st.paired); });
      svg.innerHTML = out;
      svg.setAttribute('data-paired', String(st.paired));
      svg.querySelectorAll('.mc-thing').forEach(function (g) {
        g.setAttribute('role', 'button'); g.setAttribute('tabindex', '0');
        g.setAttribute('aria-label', KL.i18n.plain({ vi: 'Nối một cặp', en: 'Join a pair' }));
        g.addEventListener('click', function (e) { e.preventDefault(); pairOne(); });
        g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pairOne(); } });
      });
      pairBtn.disabled = finished;
      spreadBtn.textContent = '';
      spreadBtn.appendChild(bi(st.spread ? { vi: 'Dồn lại', en: 'Pack in' } : { vi: 'Dàn ra', en: 'Spread out' }));
      sum.hidden = !finished; signs.hidden = !finished;
      sum.textContent = finished ? st.a + (st.answered ? ' ' + model.compare(st.a, st.b) + ' ' : ' ? ') + st.b : '';
    }
    function pairOne() {
      if (done()) return;
      st.paired++;
      draw();
      if (!done()) { KL.ui.clear(msg).appendChild(bi({ vi: String(st.paired), en: String(st.paired) })); if (KL.speak) KL.speak.say({ vi: st.paired + ' cặp.', en: st.paired + (st.paired === 1 ? ' pair.' : ' pairs.') }); return; }
      ctx.done('pair');
      var p = model.pairUp(st.a, st.b);
      // one sentence per message: a tap that cuts a reading never lands between two sentences (see js/speak.js)
      if (!p.side) say({ vi: 'Vừa đủ cặp, cốc và thìa bằng nhau, con chọn dấu nhé.', en: 'Every cup has a spoon, so they are the same; now pick the sign.' });
      else if (p.side === 'top') say({ vi: 'Thừa ' + p.leftover + ' cái cốc, cốc nhiều hơn, con chọn dấu nhé.', en: p.leftover + ' cup' + (p.leftover > 1 ? 's' : '') + ' left over, so more cups; now pick the sign.' });
      else say({ vi: 'Thừa ' + p.leftover + ' cái thìa, thìa nhiều hơn, con chọn dấu nhé.', en: p.leftover + ' spoon' + (p.leftover > 1 ? 's' : '') + ' left over, so more spoons; now pick the sign.' });
    }
    function pick(s) {
      var right = model.compare(st.a, st.b), line = model.sentence(st.a, st.b);
      if (s === right) {
        st.answered = true; draw();
        say({ vi: 'Đúng rồi, ' + line.vi + '.', en: 'Yes, ' + line.en + '.' });
        ctx.done('sign');
        if (right === '=') ctx.done('equal');
        return;
      }
      say(right === '='
        ? { vi: 'Chưa đúng, hai hàng vừa đủ cặp nên dùng dấu bằng.', en: 'Not yet: every one has a partner, so use equals.' }
        : s === '='
          ? { vi: 'Chưa đúng, còn thừa nên không bằng nhau.', en: 'Not yet: some are left over, so they are not the same.' }
          : { vi: 'Chưa đúng, miệng dấu mở về phía số lớn hơn.', en: 'Not yet: the mouth opens towards the bigger number.' });
    }
    pairBtn.addEventListener('click', pairOne);
    spreadBtn.addEventListener('click', function () {
      st.spread = !st.spread; draw();
      if (done()) { say({ vi: 'Dàn ra hay dồn lại, số cặp vẫn vậy.', en: 'Spread out or packed in, the pairs stay the same.' }); ctx.done('spread'); }
      else say(st.spread ? { vi: 'Hàng cốc dàn ra.', en: 'The cups are spread out.' } : { vi: 'Hàng cốc dồn lại.', en: 'The cups are packed in.' });
    });
    newBtn.addEventListener('click', function () {
      st.set = (st.set + 1) % model.SETS.length; st.a = model.SETS[st.set][0]; st.b = model.SETS[st.set][1];
      st.paired = 0; st.answered = false; draw();
      say({ vi: 'Hàng mới, con bấm Nối nhé.', en: 'New rows: press Pair.' });
    });

    wrap.appendChild(svg);
    wrap.appendChild(h('div.mc-row', null, [pairBtn, spreadBtn, newBtn]));
    wrap.appendChild(sum); wrap.appendChild(signs); wrap.appendChild(msg);
    host.appendChild(wrap);
    draw();
    return { destroy: function () {} };
  }
  match.model = model;
  KL.registerWidget('m1-compare/match', match);
})(typeof window !== 'undefined' ? window : globalThis);
