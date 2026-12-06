/* [Opus] m2-kg-litre widgets (grade 2, docs/LOP1-LOP2.md §3.4).
 * "balance": two views.
 *   Cân (balance): one thing on the left pan (bông, sắt, dưa hấu, gạo), kilogram weights (1 kg, 2 kg, 5 kg) put on the
 *   right pan with big buttons. The beam tilts towards the heavier side (angle from model.tilt, capped), and is level
 *   when both sides weigh the same; then the mass of the thing is read out. The masses of the things are ILLUSTRATIVE
 *   numbers (said on screen): 1 kg of cotton is a big bag, 1 kg of iron a small block.
 *   Lít (litres): a 1-litre jug and two containers, a tall narrow vase (3 l) and a low wide basin (5 l). Each tap pours
 *   one jug; the water rises by area (the drawn container areas are proportional to their capacity). When it is full the
 *   number of jugs is read out: the taller one holds less.
 * The pure model is KL.widgets['m2-kg-litre/balance'].model (tests/m2-kg-litre.test.js).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var model = {
    W: 400, H: 240, PX: 200, PY: 78, ARM: 130, HANG: 56, DEG_PER_KG: 4, MAX_DEG: 14, MAX_KG: 12, MAX_WEIGHTS: 6,
    WEIGHTS: [1, 2, 5],
    /** illustrative masses, kg */
    THINGS: [
      { id: 'cotton', kg: 1, vi: 'túi bông', en: 'bag of cotton' },
      { id: 'iron', kg: 1, vi: 'cục sắt', en: 'iron block' },
      { id: 'melon', kg: 3, vi: 'quả dưa hấu', en: 'watermelon' },
      { id: 'rice', kg: 5, vi: 'túi gạo', en: 'bag of rice' }
    ],
    /** containers: width x height drawn so that area is proportional to capacity (litres) */
    CONTAINERS: [
      { id: 'tall', litres: 3, x: 250, w: 50, h: 150, vi: 'bình cao', en: 'tall vase' },
      { id: 'wide', litres: 5, x: 180, w: 200, h: 62.5, vi: 'chậu thấp', en: 'low basin' }
    ],
    FLOOR: 214,
    total: function (weights) { return (weights || []).reduce(function (s, w) { return s + w; }, 0); },
    /** which side goes down: -1 left, 0 level, 1 right; angle in degrees (positive = right side down), capped */
    tilt: function (left, right) {
      var d = right - left, dir = d > 0 ? 1 : d < 0 ? -1 : 0;
      return { dir: dir, angle: dir * Math.min(model.MAX_DEG, Math.abs(d) * model.DEG_PER_KG) };
    },
    /** ends of the beam for an angle: { left: {x,y}, right: {x,y} } */
    ends: function (angle) {
      var a = angle * Math.PI / 180, c = Math.cos(a) * model.ARM, s = Math.sin(a) * model.ARM;
      return { left: { x: model.PX - c, y: model.PY - s }, right: { x: model.PX + c, y: model.PY + s } };
    },
    /** pouring `cups` 1-litre jugs into a container holding `capacity` litres */
    pour: function (cups, capacity) { return { litres: Math.min(cups, capacity), overflow: Math.max(0, cups - capacity), full: cups >= capacity }; },
    /** height of `litres` of water in a container */
    level: function (c, litres) { return c.h * Math.min(litres, c.litres) / c.litres; },
    thing: function (id) { return model.THINGS.filter(function (t) { return t.id === id; })[0]; },
    container: function (id) { return model.CONTAINERS.filter(function (c) { return c.id === id; })[0]; }
  };

  function drawThing(id, x, y) {   // y = top of the pan
    if (id === 'cotton') return '<g class="bl-thing"><path d="M' + (x - 38) + ',' + y + ' q-8,-40 14,-52 q24,-14 48,0 q22,12 14,52 z" fill="#fff" stroke="#64748b" stroke-width="3"/><path d="M' + (x - 8) + ',' + (y - 56) + ' l8,-8 l8,8" fill="none" stroke="#64748b" stroke-width="3"/></g>';
    if (id === 'iron') return '<g class="bl-thing"><rect x="' + (x - 14) + '" y="' + (y - 18) + '" width="28" height="18" rx="3" fill="#475569" stroke="#1e293b" stroke-width="2.5"/></g>';
    if (id === 'melon') return '<g class="bl-thing"><ellipse cx="' + x + '" cy="' + (y - 24) + '" rx="34" ry="24" fill="#22c55e" stroke="#14532d" stroke-width="3"/><path d="M' + (x - 22) + ',' + (y - 40) + ' q22,14 44,0 M' + (x - 30) + ',' + (y - 24) + ' q30,14 60,0" fill="none" stroke="#14532d" stroke-width="2"/></g>';
    return '<g class="bl-thing"><path d="M' + (x - 26) + ',' + y + ' l4,-46 q22,-10 44,0 l4,46 z" fill="#fef3c7" stroke="#a16207" stroke-width="3"/><path d="M' + (x - 14) + ',' + (y - 50) + ' l14,-8 l14,8" fill="none" stroke="#a16207" stroke-width="3"/></g>';
  }
  function drawWeight(kg, x, y) {   // a kitchen weight, size by mass; y = bottom
    var w = kg === 5 ? 34 : kg === 2 ? 26 : 20, hh = kg === 5 ? 30 : kg === 2 ? 24 : 18;
    return '<g class="bl-weight" data-kg="' + kg + '"><path d="M' + (x - w / 2) + ',' + y + ' l4,-' + hh + ' h' + (w - 8) + ' l4,' + hh + ' z" fill="#94a3b8" stroke="#1e293b" stroke-width="2"/><circle cx="' + x + '" cy="' + (y - hh - 4) + '" r="4" fill="none" stroke="#1e293b" stroke-width="2"/></g>';
  }

  function balance(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, S = KL.svg;
    KL.ui.addStyle('m2-kg-litre', '.bl{display:flex;flex-direction:column;gap:.7rem}.bl svg{width:100%;height:auto;display:block}' +
      '.bl-row{display:flex;flex-wrap:wrap;gap:.5rem;justify-content:center;align-items:center}.bl .wk-btn{min-height:56px;font-size:1.05rem;font-weight:800;min-width:3.5rem}' +
      '.bl .wk-btn[aria-pressed="true"]{background:var(--primary);color:#fff;border-color:var(--primary)}.bl-note{font-size:.9rem;text-align:center;opacity:.8}');
    var st = { view: 'scale', thing: 'melon', weights: [], cont: 'tall', cups: 0 }, balanced = {}, filled = {};
    var wrap = h('div.bl'), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'bl-msg' });
    function say(x) { KL.ui.clear(msg).appendChild(bi(x)); if (KL.speak) KL.speak.say(x); }
    var svg = S.create(model.W, model.H, { alt: { vi: 'Cân đĩa và quả cân', en: 'A pan balance and weights' } });
    svg.setAttribute('data-role', 'bl-board');
    function btn(text, role, onClick, extra) {
      var b = h('button.wk-btn', Object.assign({ type: 'button', 'data-role': role }, extra || {}), typeof text === 'string' ? h('span', { text: text }) : bi(text));
      b.addEventListener('click', onClick);
      return b;
    }
    var vScale = btn({ vi: 'Cân', en: 'Balance' }, 'view-scale', function () { st.view = 'scale'; KL.ui.clear(msg); draw(); });
    var vLitre = btn({ vi: 'Lít', en: 'Litres' }, 'view-litre', function () { st.view = 'litre'; KL.ui.clear(msg); draw(); });
    var thingBtns = model.THINGS.map(function (t) {
      return btn({ vi: t.vi, en: t.en }, 'thing', function () { st.thing = t.id; st.weights = []; KL.ui.clear(msg); draw(); }, { 'data-thing': t.id });
    });
    var wBtns = model.WEIGHTS.map(function (kg) { return btn('+ ' + kg + ' kg', 'add-' + kg, function () { addWeight(kg); }); });
    var clearW = btn({ vi: 'Bỏ hết quả cân', en: 'Remove weights' }, 'clear-weights', function () { st.weights = []; KL.ui.clear(msg); draw(); });
    var contBtns = model.CONTAINERS.map(function (c) {
      return btn({ vi: c.vi, en: c.en }, 'cont', function () { st.cont = c.id; st.cups = 0; KL.ui.clear(msg); draw(); }, { 'data-cont': c.id });
    });
    var pourBtn = btn({ vi: 'Rót 1 ca', en: 'Pour 1 jug' }, 'pour', pourOne);
    var emptyBtn = btn({ vi: 'Đổ hết', en: 'Empty it' }, 'empty', function () { st.cups = 0; KL.ui.clear(msg); draw(); });
    var note = h('div.bl-note', { 'data-role': 'bl-note' });
    var scaleRows = h('div', null, [h('div.bl-row', null, thingBtns), h('div.bl-row', null, wBtns.concat([clearW]))]);
    var litreRows = h('div', null, [h('div.bl-row', null, contBtns), h('div.bl-row', null, [pourBtn, emptyBtn])]);

    function addWeight(kg) {
      if (st.weights.length >= model.MAX_WEIGHTS || model.total(st.weights) + kg > model.MAX_KG) { say({ vi: 'Đĩa đầy rồi. Con bỏ bớt quả cân nhé.', en: 'The pan is full. Take some weights off.' }); return; }
      st.weights.push(kg);
      draw();
      var t = model.thing(st.thing), r = model.total(st.weights), tl = model.tilt(t.kg, r);
      if (tl.dir === 0) {
        say({ vi: 'Cân thăng bằng. ' + cap(t.vi) + ' nặng ' + t.kg + ' kg.', en: 'The balance is level. The ' + t.en + ' weighs ' + t.kg + ' kg.' });
        balanced[t.id] = true;
        ctx.done('balance');
        if (balanced.cotton && balanced.iron) ctx.done('cotton-iron');
      } else if (tl.dir > 0) say({ vi: 'Bên quả cân nặng hơn, đĩa phải hạ xuống.', en: 'The weights are heavier: the right pan goes down.' });
      else say({ vi: cap(t.vi) + ' nặng hơn ' + r + ' kg, đĩa trái vẫn thấp.', en: 'The ' + t.en + ' is heavier than ' + r + ' kg: the left pan stays down.' });
    }
    function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
    function pourOne() {
      var c = model.container(st.cont);
      if (model.pour(st.cups, c.litres).full) return;
      st.cups++;
      draw();
      var p = model.pour(st.cups, c.litres);
      if (p.full) {
        say({ vi: 'Đầy rồi. Rót ' + st.cups + ' ca, ' + c.vi + ' chứa được ' + c.litres + ' l.', en: 'Full. ' + st.cups + ' jugs: the ' + c.en + ' holds ' + c.litres + ' l.' });
        filled[c.id] = true;
        ctx.done('fill');
        if (filled.tall && filled.wide) ctx.done('compare');
      } else say({ vi: st.cups + ' ca.', en: st.cups + (st.cups === 1 ? ' jug.' : ' jugs.') });
    }

    function drawScale() {
      var t = model.thing(st.thing), r = model.total(st.weights), tl = model.tilt(t.kg, r), e = model.ends(tl.angle), out = '';
      out += '<path d="M170,' + model.FLOOR + ' h60 l-12,-14 h-36 z" fill="#78716c"/><rect x="195" y="' + model.PY + '" width="10" height="' + (model.FLOOR - model.PY - 12) + '" fill="#78716c"/>';
      out += '<line class="bl-beam" x1="' + e.left.x.toFixed(1) + '" y1="' + e.left.y.toFixed(1) + '" x2="' + e.right.x.toFixed(1) + '" y2="' + e.right.y.toFixed(1) + '" stroke="#334155" stroke-width="8" stroke-linecap="round"/>';
      out += '<circle cx="' + model.PX + '" cy="' + model.PY + '" r="8" fill="#f59e0b" stroke="#334155" stroke-width="3"/>';
      [e.left, e.right].forEach(function (p) {
        var py = p.y + model.HANG;
        out += '<line x1="' + (p.x - 44).toFixed(1) + '" y1="' + py.toFixed(1) + '" x2="' + p.x.toFixed(1) + '" y2="' + p.y.toFixed(1) + '" stroke="#64748b" stroke-width="2"/><line x1="' + (p.x + 44).toFixed(1) + '" y1="' + py.toFixed(1) + '" x2="' + p.x.toFixed(1) + '" y2="' + p.y.toFixed(1) + '" stroke="#64748b" stroke-width="2"/>' +
          '<path d="M' + (p.x - 54).toFixed(1) + ',' + py.toFixed(1) + ' q54,22 108,0 z" fill="#cbd5e1" stroke="#334155" stroke-width="3"/>';
      });
      var ly = e.left.y + model.HANG, ry = e.right.y + model.HANG;
      out += drawThing(t.id, e.left.x, ly);
      var n = st.weights.length, x0 = e.right.x - (n - 1) * 16;
      st.weights.forEach(function (kg, i) { out += drawWeight(kg, x0 + i * 32, ry); });
      out += '<text x="70" y="234" text-anchor="middle" font-size="28" font-weight="800" fill="#1e293b">? kg</text>' +
        '<text x="330" y="234" text-anchor="middle" font-size="28" font-weight="800" fill="#1e293b">' + r + ' kg</text>';
      svg.innerHTML = out;
      svg.setAttribute('data-tilt', String(tl.dir)); svg.setAttribute('data-angle', String(tl.angle)); svg.setAttribute('data-right', String(r));
    }
    function drawLitre() {
      var c = model.container(st.cont), p = model.pour(st.cups, c.litres), lv = model.level(c, p.litres), out = '';
      out += '<path d="M40,' + (model.FLOOR - 70) + ' h50 l-4,70 h-42 z" fill="#e0f2fe" stroke="#0369a1" stroke-width="3"/><path d="M90,' + (model.FLOOR - 58) + ' q16,4 0,30" fill="none" stroke="#0369a1" stroke-width="4"/>' +
        '<rect x="44" y="' + (model.FLOOR - 56) + '" width="42" height="54" fill="#60a5fa" opacity=".6"/><text x="65" y="' + (model.FLOOR - 84) + '" text-anchor="middle" font-size="28" font-weight="800" fill="#1e293b">1 l</text>';
      var top = model.FLOOR - c.h;
      out += '<rect class="bl-water" x="' + c.x + '" y="' + (model.FLOOR - lv).toFixed(1) + '" width="' + c.w + '" height="' + lv.toFixed(1) + '" fill="#3b82f6" opacity=".75"/>';
      out += '<path d="M' + c.x + ',' + top + ' V' + model.FLOOR + ' H' + (c.x + c.w) + ' V' + top + '" fill="none" stroke="#0f172a" stroke-width="4"/>';
      for (var i = 1; i < c.litres; i++) { var yy = model.FLOOR - c.h * i / c.litres; out += '<line x1="' + c.x + '" y1="' + yy.toFixed(1) + '" x2="' + (c.x + 12) + '" y2="' + yy.toFixed(1) + '" stroke="#0f172a" stroke-width="2"/>'; }
      out += '<text x="' + (c.x + c.w / 2) + '" y="36" text-anchor="middle" font-size="28" font-weight="800" fill="#1e293b">' + st.cups + ' ca</text>';
      svg.innerHTML = out;
      svg.setAttribute('data-cups', String(st.cups)); svg.setAttribute('data-full', p.full ? '1' : '0');
    }
    function draw() {
      if (st.view === 'scale') drawScale(); else drawLitre();
      vScale.setAttribute('aria-pressed', st.view === 'scale' ? 'true' : 'false');
      vLitre.setAttribute('aria-pressed', st.view === 'litre' ? 'true' : 'false');
      thingBtns.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-thing') === st.thing ? 'true' : 'false'); });
      contBtns.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-cont') === st.cont ? 'true' : 'false'); });
      scaleRows.hidden = st.view !== 'scale'; litreRows.hidden = st.view !== 'litre';
      pourBtn.disabled = st.view === 'litre' && model.pour(st.cups, model.container(st.cont).litres).full;
      KL.ui.clear(note).appendChild(bi(st.view === 'scale' ? { vi: 'Số cân của đồ vật ở đây là số minh hoạ.', en: 'The masses of the things here are made-up examples.' }
        : { vi: 'Mỗi ca chứa 1 lít nước.', en: 'Each jug holds 1 litre.' }));
    }

    wrap.appendChild(h('div.bl-row', null, [vScale, vLitre]));
    wrap.appendChild(svg);
    wrap.appendChild(scaleRows);
    wrap.appendChild(litreRows);
    wrap.appendChild(msg);
    wrap.appendChild(note);
    host.appendChild(wrap);
    draw();
    return { destroy: function () {} };
  }
  balance.model = model;
  KL.registerWidget('m2-kg-litre/balance', balance);
})(typeof window !== 'undefined' ? window : globalThis);
