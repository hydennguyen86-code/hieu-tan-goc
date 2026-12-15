/* [Opus] m2-add-sub-100 widgets (grade 2, docs/LOP1-LOP2.md §3.4).
 * "blocks": a place-value mat with two columns, chục (tens: rods of ten) and đơn vị (ones: single cubes).
 *   Cộng (add): both numbers are laid out, the second in blue. When there are 10 or more cubes, "Đổi 10 khối lấy 1 thanh"
 *   lights up; each tap swaps ten cubes for one rod. With fewer than 10 cubes left the sum is written in columns, with
 *   the small carried 1, and read out.
 *   Trừ (take away): only the first number is laid out. "Bớt" takes away the second number: the cubes first; if there are
 *   not enough cubes the widget says so and "Đổi 1 thanh lấy 10 khối" lights up. Then the rods. The result is read out.
 *   "Phép khác" gives the next sum of the list.
 * The pure model is KL.widgets['m2-add-sub-100/blocks'].model (tests/m2-add-sub-100.test.js).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var model = {
    W: 400, H: 250, MID: 200, ROD_DX: 19, CUBE: 22, COLS: 6,
    ADD: [[38, 25], [47, 36], [56, 27], [29, 14]],
    SUB: [[52, 17], [63, 28], [40, 13], [71, 45]],
    toBlocks: function (n) { return { tens: Math.floor(n / 10), ones: n % 10 }; },
    /** column addition: ones digit written, carry (0/1), tens digit of the sum, sum */
    addColumns: function (a, b) {
      var o = a % 10 + b % 10, carry = o >= 10 ? 1 : 0, sum = a + b;
      return { ones: o % 10, carry: carry, tens: Math.floor(a / 10) + Math.floor(b / 10) + carry, sum: sum };
    },
    /** column subtraction: borrow (0/1: one ten changed into ten ones), ones and tens digits of the difference */
    subColumns: function (a, b) {
      var borrow = a % 10 < b % 10 ? 1 : 0;
      return { borrow: borrow, ones: a % 10 + 10 * borrow - b % 10, tens: Math.floor(a / 10) - borrow - Math.floor(b / 10), diff: a - b };
    },
    /** position of cube i (0-based) in the ones column */
    cubeAt: function (i) { return { x: model.MID + 16 + (i % model.COLS) * (model.CUBE + 4), y: 54 + Math.floor(i / model.COLS) * (model.CUBE + 4) }; },
    rodAt: function (i) { return { x: 14 + i * model.ROD_DX, y: 52 }; }
  };

  function blocks(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, S = KL.svg;
    KL.ui.addStyle('m2-add-sub-100', '.ab{display:flex;flex-direction:column;gap:.7rem}.ab svg{width:100%;height:auto;display:block}' +
      '.ab-row{display:flex;flex-wrap:wrap;gap:.5rem;justify-content:center;align-items:center}.ab .wk-btn{min-height:56px;font-size:1.05rem;font-weight:800;min-width:3.5rem}' +
      '.ab .wk-btn[aria-pressed="true"]{background:var(--primary);color:#fff;border-color:var(--primary)}' +
      '.ab-q{font-size:2rem;font-weight:900;text-align:center}.ab-col{display:grid;grid-template-columns:repeat(3,2.2rem);justify-content:center;font-size:2rem;font-weight:900;line-height:1.15;text-align:center;font-variant-numeric:tabular-nums}' +
      '.ab-col .ab-carry{font-size:1.1rem;color:#dc2626;line-height:1}.ab-col .ab-line{grid-column:1/4;border-top:3px solid currentColor;height:0;margin:.15rem 0}');
    var st = { mode: 'add', k: 0, rods: 0, cubes: 0, blue: { rods: 0, cubes: 0 }, swapped: 0, taken: false, done: false, borrowed: false }, solved = {};
    var wrap = h('div.ab'), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'ab-msg' });
    var qBox = h('div.ab-q', { 'data-role': 'ab-q' }), written = h('div.ab-col', { 'data-role': 'ab-written' });
    function say(x) { KL.ui.clear(msg).appendChild(bi(x)); if (KL.speak) KL.speak.say(x); }
    var svg = S.create(model.W, model.H, { alt: { vi: 'Bảng chục và đơn vị với thanh chục và khối đơn vị', en: 'A tens and ones mat with rods and cubes' } });
    svg.setAttribute('data-role', 'ab-board');
    function btn(text, role, onClick) {
      var b = h('button.wk-btn', { type: 'button', 'data-role': role }, typeof text === 'string' ? h('span', { text: text }) : bi(text));
      b.addEventListener('click', onClick);
      return b;
    }
    var mAdd = btn({ vi: 'Cộng', en: 'Add' }, 'mode-add', function () { st.mode = 'add'; load(0); });
    var mSub = btn({ vi: 'Trừ', en: 'Take away' }, 'mode-sub', function () { st.mode = 'sub'; load(0); });
    var swapBtn = btn({ vi: 'Đổi 10 khối lấy 1 thanh', en: 'Swap 10 cubes for 1 rod' }, 'swap', swapTen);
    var breakBtn = btn({ vi: 'Đổi 1 thanh lấy 10 khối', en: 'Swap 1 rod for 10 cubes' }, 'break', breakRod);
    var takeBtn = btn({ vi: 'Bớt', en: 'Take away' }, 'take', takeAway);
    var nextBtn = btn({ vi: 'Phép khác', en: 'Next sum' }, 'next-sum', function () { load((st.k + 1) % list().length); });

    function list() { return st.mode === 'add' ? model.ADD : model.SUB; }
    function pair() { return list()[st.k]; }
    function load(k) {
      st.k = k; var p = pair(), A = model.toBlocks(p[0]), B = model.toBlocks(p[1]);
      st.rods = A.tens; st.cubes = A.ones; st.blue = st.mode === 'add' ? { rods: B.tens, cubes: B.ones } : { rods: 0, cubes: 0 };
      st.swapped = 0; st.taken = false; st.done = false; st.borrowed = false; st.goneRods = 0; st.goneCubes = 0;
      KL.ui.clear(msg);
      draw();
    }
    function totalCubes() { return st.cubes + st.blue.cubes; }
    function swapTen() {
      if (st.mode !== 'add' || totalCubes() < 10) return;
      // take the ten cubes from the blue ones first, then the orange ones
      var fromBlue = Math.min(10, st.blue.cubes); st.blue.cubes -= fromBlue; st.cubes -= 10 - fromBlue;
      st.rods += 1; st.swapped++;
      finishAdd();
    }
    function finishAdd() {
      var p = pair(), c = model.addColumns(p[0], p[1]);
      if (totalCubes() >= 10) { draw(); say({ vi: 'Vẫn còn từ 10 khối trở lên, đổi tiếp nhé.', en: 'Still 10 cubes or more: swap again.' }); return; }
      st.done = true;
      draw();
      var o1 = p[0] % 10, o2 = p[1] % 10, t1 = Math.floor(p[0] / 10), t2 = Math.floor(p[1] / 10);
      var vi = c.carry ? o1 + ' + ' + o2 + ' = ' + (o1 + o2) + ', viết ' + c.ones + ' nhớ 1. ' + t1 + ' + ' + t2 + ' = ' + (t1 + t2) + ', thêm 1 là ' + c.tens + ', viết ' + c.tens + '. '
        : o1 + ' + ' + o2 + ' = ' + c.ones + ', viết ' + c.ones + '. ' + t1 + ' + ' + t2 + ' = ' + c.tens + ', viết ' + c.tens + '. ';
      var en = c.carry ? o1 + ' + ' + o2 + ' = ' + (o1 + o2) + ': write ' + c.ones + ', carry 1. ' + t1 + ' + ' + t2 + ' = ' + (t1 + t2) + ', plus 1 makes ' + c.tens + '. '
        : o1 + ' + ' + o2 + ' = ' + c.ones + '. ' + t1 + ' + ' + t2 + ' = ' + c.tens + '. ';
      say({ vi: vi + 'Vậy ' + p[0] + ' + ' + p[1] + ' = ' + c.sum + '.', en: en + 'So ' + p[0] + ' + ' + p[1] + ' = ' + c.sum + '.' });
      if (c.carry) ctx.done('carry');
      solved['+' + p.join()] = true; more();
    }
    function more() { if (Object.keys(solved).length >= 3) ctx.done('three'); }
    function breakRod() {
      if (st.mode !== 'sub' || st.done || st.rods < 1) return;
      st.rods -= 1; st.cubes += 10; st.borrowed = true;
      draw();
      say({ vi: 'Đổi 1 thanh lấy 10 khối. Giờ có ' + st.cubes + ' khối, đủ để bớt.', en: 'One rod became 10 cubes. Now there are ' + st.cubes + ' cubes: enough.' });
    }
    function takeAway() {
      if (st.mode !== 'sub' || st.done) return;
      var p = pair(), B = model.toBlocks(p[1]);
      if (st.cubes < B.ones) {
        say({ vi: 'Có ' + st.cubes + ' khối, không đủ bớt ' + B.ones + '. Con đổi 1 thanh lấy 10 khối.', en: st.cubes + ' cubes are not enough to take ' + B.ones + '. Swap 1 rod for 10 cubes.' });
        draw(true);
        return;
      }
      st.goneCubes = B.ones; st.goneRods = B.tens; st.done = true;
      draw();
      var c = model.subColumns(p[0], p[1]);
      var vi = (c.borrow ? (p[0] % 10 + 10) + ' − ' + B.ones + ' = ' + c.ones + '. Còn ' + (Math.floor(p[0] / 10) - 1) + ' chục, bớt ' + B.tens + ' chục, còn ' + c.tens + ' chục. '
        : p[0] % 10 + ' − ' + B.ones + ' = ' + c.ones + '. ' + Math.floor(p[0] / 10) + ' − ' + B.tens + ' = ' + c.tens + '. ');
      var en = (c.borrow ? (p[0] % 10 + 10) + ' − ' + B.ones + ' = ' + c.ones + '. ' + (Math.floor(p[0] / 10) - 1) + ' tens take away ' + B.tens + ' leaves ' + c.tens + '. '
        : p[0] % 10 + ' − ' + B.ones + ' = ' + c.ones + '. ' + Math.floor(p[0] / 10) + ' − ' + B.tens + ' = ' + c.tens + '. ');
      say({ vi: vi + 'Vậy ' + p[0] + ' − ' + p[1] + ' = ' + c.diff + '. Thử lại: ' + c.diff + ' + ' + p[1] + ' = ' + p[0] + '.',
        en: en + 'So ' + p[0] + ' − ' + p[1] + ' = ' + c.diff + '. Check: ' + c.diff + ' + ' + p[1] + ' = ' + p[0] + '.' });
      if (c.borrow && st.borrowed) ctx.done('borrow');
      solved['-' + p.join()] = true; more();
    }

    function rod(x, y, cls, gone) {
      var s = '<g class="ab-rod ' + cls + (gone ? ' ab-gone' : '') + '"' + (gone ? ' opacity=".3"' : '') + '>';
      for (var j = 0; j < 10; j++) s += '<rect x="' + x + '" y="' + (y + j * 15) + '" width="14" height="15" fill="' + (cls === 'ab-blue' ? '#93c5fd' : '#fdba74') + '" stroke="#1e293b" stroke-width="1.2"/>';
      if (gone) s += '<path d="M' + (x - 3) + ',' + (y + 20) + ' L' + (x + 17) + ',' + (y + 130) + '" stroke="#0f172a" stroke-width="4"/>';
      return s + '</g>';
    }
    function cube(i, cls, gone) {
      var p = model.cubeAt(i), s = '<rect class="ab-cube ' + cls + (gone ? ' ab-gone' : '') + '" x="' + p.x + '" y="' + p.y + '" width="' + model.CUBE + '" height="' + model.CUBE + '" fill="' + (cls === 'ab-blue' ? '#93c5fd' : '#fdba74') + '" stroke="#1e293b" stroke-width="1.5"' + (gone ? ' opacity=".3"' : '') + '/>';
      if (gone) s += '<path d="M' + (p.x + 2) + ',' + (p.y + 2) + ' L' + (p.x + model.CUBE - 2) + ',' + (p.y + model.CUBE - 2) + ' M' + (p.x + model.CUBE - 2) + ',' + (p.y + 2) + ' L' + (p.x + 2) + ',' + (p.y + model.CUBE - 2) + '" stroke="#0f172a" stroke-width="3"/>';
      return s;
    }
    function draw(short) {
      var out = '<rect width="400" height="250" rx="16" fill="#f8fafc"/><rect x="6" y="40" width="388" height="200" fill="#fff" stroke="#475569" stroke-width="2"/><line x1="200" y1="6" x2="200" y2="240" stroke="#475569" stroke-width="3"/>' +
        '<g class="bi-svg"><text class="vi" x="100" y="30" text-anchor="middle" font-size="26" font-weight="800" fill="#1e293b">chục</text><text class="en en-swap" x="100" y="30" text-anchor="middle" font-size="26" font-weight="800" fill="#1e293b">tens</text></g>' +
        '<g class="bi-svg"><text class="vi" x="300" y="30" text-anchor="middle" font-size="26" font-weight="800" fill="#1e293b">đơn vị</text><text class="en en-swap" x="300" y="30" text-anchor="middle" font-size="26" font-weight="800" fill="#1e293b">ones</text></g>', i, n = 0;
      var rodsTotal = st.rods + st.blue.rods;
      for (i = 0; i < st.rods; i++) out += rod(model.rodAt(n).x, model.rodAt(n++).y, 'ab-orange', i >= st.rods - st.goneRods);
      for (i = 0; i < st.blue.rods; i++) out += rod(model.rodAt(n).x, model.rodAt(n++).y, 'ab-blue');
      n = 0;
      for (i = 0; i < st.cubes; i++) out += cube(n++, 'ab-orange', i >= st.cubes - st.goneCubes);
      for (i = 0; i < st.blue.cubes; i++) out += cube(n++, 'ab-blue');
      if (short) for (i = st.cubes; i < model.toBlocks(pair()[1]).ones; i++) out += '<rect class="ab-missing" x="' + model.cubeAt(i).x + '" y="' + model.cubeAt(i).y + '" width="' + model.CUBE + '" height="' + model.CUBE + '" fill="none" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="4 3"/>';
      svg.innerHTML = out;
      svg.setAttribute('data-rods', String(rodsTotal - st.goneRods)); svg.setAttribute('data-cubes', String(totalCubes() - st.goneCubes));
      var p = pair(), sign = st.mode === 'add' ? '+' : '−', res = st.mode === 'add' ? model.addColumns(p[0], p[1]) : model.subColumns(p[0], p[1]);
      var r = st.mode === 'add' ? res.sum : res.diff;
      qBox.textContent = p[0] + ' ' + sign + ' ' + p[1] + ' = ' + (st.done ? r : '?');
      svg.setAttribute('data-expr', qBox.textContent);
      KL.ui.clear(written);
      var top = String(p[0]), bot = String(p[1]), ans = st.done ? String(r) : '';
      function cell(t, cls) { return h('span' + (cls ? '.' + cls : ''), { text: t }); }
      written.appendChild(cell('')); written.appendChild(cell(st.mode === 'add' && st.done && res.carry ? '1' : '', 'ab-carry')); written.appendChild(cell(''));
      written.appendChild(cell('')); written.appendChild(cell(top[0])); written.appendChild(cell(top[1]));
      written.appendChild(cell(sign)); written.appendChild(cell(bot.length > 1 ? bot[0] : '')); written.appendChild(cell(bot[bot.length - 1]));
      written.appendChild(h('span.ab-line'));
      written.appendChild(cell('')); written.appendChild(cell(ans.length > 1 ? ans[0] : '')); written.appendChild(cell(ans ? ans[ans.length - 1] : ''));
      mAdd.setAttribute('aria-pressed', st.mode === 'add' ? 'true' : 'false'); mSub.setAttribute('aria-pressed', st.mode === 'sub' ? 'true' : 'false');
      swapBtn.hidden = st.mode !== 'add'; breakBtn.hidden = takeBtn.hidden = st.mode !== 'sub';
      swapBtn.disabled = st.done || totalCubes() < 10;
      breakBtn.disabled = st.done || st.borrowed || st.cubes >= model.toBlocks(p[1]).ones;
      takeBtn.disabled = st.done;
    }

    wrap.appendChild(h('div.ab-row', null, [mAdd, mSub, nextBtn]));
    wrap.appendChild(qBox);
    wrap.appendChild(svg);
    wrap.appendChild(h('div.ab-row', null, [swapBtn, breakBtn, takeBtn]));
    wrap.appendChild(written);
    wrap.appendChild(msg);
    host.appendChild(wrap);
    load(0);
    return { destroy: function () {} };
  }
  blocks.model = model;
  KL.registerWidget('m2-add-sub-100/blocks', blocks);
})(typeof window !== 'undefined' ? window : globalThis);
