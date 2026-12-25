/* Widget for p9-lenses: predict the path of a ray, predict the image, then slide the object freely.
 * Every ray keeps its true slope up to the edge of the frame; the image tip is worked out from 1/f = 1/d + 1/d'. */
(function (root) {
  'use strict';
  var KL = root.KL;

  function imageOf(d, f, type) {
    if (type === 'diverging') {
      var g = -Math.abs(f), p = (d * g) / (d - g);
      return { kind: 'virtual', orientation: 'upright', size: 'smaller', dPrime: p, scale: Math.abs(p / d) };
    }
    if (Math.abs(d - f) < 1e-6) return { kind: 'infinity', orientation: 'none', size: 'none', dPrime: Infinity, scale: Infinity };
    var dPrime = (d * f) / (d - f), scale = Math.abs(dPrime / d);
    if (d > f) return { kind: 'real', orientation: 'inverted', size: Math.abs(scale - 1) < 0.03 ? 'equal' : (scale > 1 ? 'larger' : 'smaller'), dPrime: dPrime, scale: scale };
    return { kind: 'virtual', orientation: 'upright', size: 'larger', dPrime: dPrime, scale: scale };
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

  /* The frame: 6 units for 1 cm, optical centre at (200, 110), f = 10 cm, object 5 cm high. */
  var OX = 200, AY = 110, U = 6, F = 10, OBJ = 5, TOP = 8, BOTTOM = 212;
  var CONV = { vi: 'Thấu kính hội tụ', en: 'Converging lens' }, DIV = { vi: 'Thấu kính phân kì', en: 'Diverging lens' };

  /* Ray cases: from = where the ray starts, at = height where it meets the lens (above the axis is positive, in units),
   * paths = slopes after the lens (down is positive), named A, B, C from top to bottom. */
  var H1 = 24, S1 = H1 / (F * U);
  var PAR = { vi: 'Tia tới song song với trục chính.', en: 'The ray comes in parallel to the axis.' }, CEN = { vi: 'Tia tới đi vào đúng quang tâm O.', en: 'The ray goes straight to the centre O.' };
  var THROUGH = { vi: 'Thấu kính hội tụ bẻ tia song song về phía trục, đi qua tiêu điểm F\'.', en: 'A converging lens bends a parallel ray towards the axis, through the focus F\'.' };
  var SPREAD = { vi: 'Thấu kính phân kì làm tia song song loe ra. Kéo dài ngược lại (nét đứt) thì gặp F.', en: 'A diverging lens spreads a parallel ray away. Traced back (dashed), it meets F.' };
  var STRAIGHT = { vi: 'Tia tới O đi thẳng, thấu kính nào cũng vậy.', en: 'A ray to O goes straight on, whatever the lens.' };
  var RAYS = [
    { id: 'r1', type: 'converging', at: H1, paths: [-S1, 0, S1], answer: 2, ask: PAR, why: THROUGH },
    { id: 'r2', type: 'diverging', at: 0, paths: [-0.4, 0.4, 0.64], answer: 1, ask: CEN, why: STRAIGHT },
    { id: 'r5', type: 'converging', at: 0, paths: [-0.4, 0.4, 0.64], answer: 1, ask: CEN, why: STRAIGHT },
    { id: 'r3', type: 'diverging', at: H1, paths: [-S1, 0, S1], answer: 0, ask: PAR, why: SPREAD },
    { id: 'r4', type: 'converging', at: -H1, paths: [-S1, 0, S1], answer: 0, ask: PAR, why: THROUGH },
    { id: 'r6', type: 'diverging', at: -H1, paths: [-S1, 0, S1], answer: 2, ask: PAR, why: SPREAD }
  ];
  var KIND = {
    R: { vi: 'Ngược chiều, hứng được trên màn', en: 'Upside down, can be caught on a screen' },
    L: { vi: 'Cùng chiều, lớn hơn vật', en: 'Upright, larger than the object' },
    S: { vi: 'Cùng chiều, nhỏ hơn vật', en: 'Upright, smaller than the object' }
  };
  var NEAR = { vi: 'Vật nằm giữa F và thấu kính nên hai tia ló loe ra. Kéo dài ngược lại, chúng gặp nhau ở cùng phía với vật, cao hơn vật.', en: 'The object is between F and the lens, so the two rays spread out. Traced back, they meet on the object\'s side, higher than the object.' };
  var AWAY = { vi: 'Tia ló loe ra như đi từ F. Kéo dài ngược lại, hai tia gặp nhau ở gần thấu kính, thấp hơn vật.', en: 'The rays spread as if from F. Traced back, they meet close to the lens, lower than the object.' };
  var IMAGES = [
    { id: 'i1', type: 'converging', d: 30, order: 'RLS', why: { vi: 'Vật ở xa hơn F. Hai tia ló gặp nhau thật ở bên phải nên hứng được ảnh. Lần này ảnh nhỏ hơn vật.', en: 'The object is beyond F. The two rays really meet on the right, so a screen can catch the image. This time it is smaller than the object.' } },
    { id: 'i2', type: 'diverging', d: 7, order: 'LRS', why: AWAY },
    { id: 'i3', type: 'converging', d: 4, order: 'RSL', why: NEAR },
    { id: 'i4', type: 'converging', d: 15, order: 'SRL', why: { vi: 'Vật vẫn ở xa hơn F nên hai tia ló gặp nhau thật ở bên phải. Lần này ảnh lớn hơn vật.', en: 'The object is still beyond F, so the two rays really meet on the right. This time the image is larger than the object.' } },
    { id: 'i5', type: 'diverging', d: 20, order: 'LSR', why: AWAY },
    { id: 'i6', type: 'converging', d: 6, order: 'LRS', why: NEAR }
  ];
  function kindOf(c) { var r = imageOf(c.d, F, c.type); return r.kind === 'real' ? 'R' : r.size === 'larger' ? 'L' : 'S'; }
  IMAGES.forEach(function (c) { c.answer = c.order.indexOf(kindOf(c)); });
  var FREE = [4, 6, 8, 9, 10, 11, 13, 15, 18, 22, 26, 30], NEED = 4;

  var model = {
    imageOf: imageOf,
    magnifierG: function (fCm) { return 25 / fCm; },
    silbermannF: function (d, dPrime) { return (d + dPrime) / 4; },
    marks: marks, RAYS: RAYS, IMAGES: IMAGES, KIND: KIND, FREE: FREE, NEED: NEED, FRAME: { OX: OX, AY: AY, U: U, F: F, OBJ: OBJ }
  };

  /* ---------- drawing ---------- */
  var INK = '#0f172a', AMBER = '#b45309', GREEN = '#15803d', RED = '#dc2626', GREY = '#64748b';
  function n1(v) { return Math.round(v * 100) / 100; }
  function line(x1, y1, x2, y2, color, w, cls, dash) {
    return '<line' + (cls ? ' class="' + cls + '"' : '') + ' x1="' + n1(x1) + '" y1="' + n1(y1) + '" x2="' + n1(x2) + '" y2="' + n1(y2) + '" stroke="' + color + '" stroke-width="' + w + '"' + (dash ? ' stroke-dasharray="7 5"' : '') + '/>';
  }
  /** A ray from (x, y) with its slope kept, to x = toX or to the top or bottom edge of the frame if that comes first. */
  function ray(x, y, slope, toX, color, cls, dash, w) {
    var y2 = y + slope * (toX - x);
    if (y2 < TOP || y2 > BOTTOM) { y2 = y2 < TOP ? TOP : BOTTOM; toX = x + (y2 - y) / slope; }
    return line(x, y, toX, y2, color, w || 3, cls, dash);
  }
  function arrowUp(x, tip, color, cls, dash) {
    var s = tip < AY ? 1 : -1, k = Math.min(9, Math.abs(AY - tip) * 0.6);
    return line(x, AY, x, tip, color, 5, cls, dash) + '<polyline points="' + n1(x - 7) + ',' + n1(tip + s * k) + ' ' + n1(x) + ',' + n1(tip) + ' ' + n1(x + 7) + ',' + n1(tip + s * k) + '" fill="none" stroke="' + color + '" stroke-width="4"/>';
  }
  function lab(x, y, s, fill) { return KL.svg.t(x, y, s, s, { size: 23, weight: 700, fill: fill || INK }); }
  function base(type) {
    var a = type === 'converging' ? 12 : -12, y1 = 24, y2 = 196;
    return '<rect width="400" height="220" rx="16" fill="#f8fafc"/>' + line(14, AY, 386, AY, GREY, 2, 'axis') + line(OX, y1, OX, y2, '#1d4ed8', 4, 'lens') +
      '<path d="M' + (OX - 11) + ',' + (y1 + a) + ' L' + OX + ',' + y1 + ' L' + (OX + 11) + ',' + (y1 + a) + ' M' + (OX - 11) + ',' + (y2 - a) + ' L' + OX + ',' + y2 + ' L' + (OX + 11) + ',' + (y2 - a) + '" fill="none" stroke="#1d4ed8" stroke-width="4"/>' +
      [OX - F * U, OX, OX + F * U].map(function (x) { return '<circle cx="' + x + '" cy="' + AY + '" r="4.5" fill="' + (x === OX ? '#1d4ed8' : RED) + '"/>'; }).join('');
  }
  function drawRay(c, open) {
    var up = c.at >= 0, ly = up ? AY + 24 : AY - 10, y0 = AY - c.at, s = base(c.type) + lab(OX - F * U, ly, 'F', RED) + lab(OX - 16, ly, 'O', '#1e3a8a');
    if (c.at) s += lab(OX + F * U - 12, ly, 'F\'', RED);
    s += c.at ? line(40, y0, OX, y0, AMBER, 4, 'in') : line(OX - 150, AY - 150 * 0.4, OX, AY, AMBER, 4, 'in');
    c.paths.forEach(function (m, i) {
      if (open && i !== c.answer) return;
      s += ray(OX, y0, m, 342, open ? GREEN : GREY, open ? 'out right' : 'out', !open);
      s += lab(366, y0 + m * 142 + 8, 'ABC'[i], open ? GREEN : INK);
    });
    if (open && c.at && c.type === 'diverging') s += line(OX - F * U, AY, OX, y0, GREEN, 2.5, 'back', true);
    return s;
  }
  function drawImage(type, d, open) {
    var x = OX - d * U, h = OBJ * U, tip = AY - h, r = imageOf(d, F, type), off = false;
    var s = base(type) + lab(OX - F * U, AY + 24, 'F', RED) + lab(OX - 16, AY + 24, 'O', '#1e3a8a') + lab(OX + F * U + 16, AY - 10, 'F\'', RED);
    if (open) {
      var m1 = (type === 'converging' ? h : -h) / (F * U), m2 = h / (d * U), ix = OX + r.dPrime * U, iy = AY + h * r.dPrime / d;
      off = r.kind === 'infinity' || ix < 14 || ix > 386 || iy < TOP || iy > BOTTOM;
      var end = r.kind === 'real' && !off ? ix : 386;
      s += line(x, tip, OX, tip, AMBER, 3, 'in') + ray(OX, tip, m1, end, AMBER, 'ray1') + ray(x, tip, m2, end, GREEN, 'ray2');
      if (r.kind === 'virtual') s += ray(OX, tip, m1, Math.max(ix, 14), AMBER, 'back1', true, 2.5) + (type === 'converging' ? ray(x, tip, m2, Math.max(ix, 14), GREEN, 'back2', true, 2.5) : '');
      if (!off) s += arrowUp(ix, iy, RED, 'image', r.kind === 'virtual');
    }
    return { svg: s + arrowUp(x, tip, INK, 'object'), off: off };
  }

  var AGAIN = { vi: ' Con đoán đúng một hình mới rồi mới quay lại hình này.', en: ' Get a new picture right before coming back to this one.' };
  var REOPEN = { vi: ' Con được đoán lại các hình còn lại.', en: ' You can guess the remaining pictures again.' };
  var FREED = { vi: ' Hình đoán sai lúc trước đã mở lại.', en: ' The one you missed is open again.' };
  function join() { return Array.prototype.reduce.call(arguments, function (a, b) { return b ? { vi: a.vi + b.vi, en: a.en + b.en } : a; }, { vi: '', en: '' }); }

  function widget(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p9-lenses-w', '.p9ln .kl-svg{max-width:520px;display:block;margin:.6rem auto}.p9ln .wk-seg button{min-height:46px;min-width:46px}.p9ln .wk-group{margin-top:.6rem}.p9ln input[type=range]{width:100%;max-width:520px;min-height:46px}');
    var SETS = { rays: RAYS, images: IMAGES }, TASK = { rays: 'p9ln-t1', images: 'p9ln-t2' }, book = {};
    Object.keys(SETS).forEach(function (k) { book[k] = marks(SETS[k].map(function (c) { return c.id; })); });
    var st = { mode: 'rays', at: { rays: 0, images: 0 }, seen: { rays: null, images: null }, pick: { rays: null, images: null }, note: { rays: null, images: null }, free: 11 };
    var redraw = [], wrap = h('div.p9ln');
    container.appendChild(wrap);

    /** A labelled group of buttons, made once; look(value) is read again after each press. */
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
    function picture(alt) { var p = KL.svg.create(400, 220, { alt: alt }); p.setAttribute('data-role', 'picture'); return p; }
    function box(role) { return h('div.wk-msg', { 'aria-live': 'polite', 'data-role': role }); }
    function say(el, note) { clear(el).appendChild(bi(note)); }

    wrap.appendChild(seg('mode', { vi: 'Con chọn phần nào?', en: 'Which part?' }, ['rays', 'images', 'free'], function (v) {
      return { pressed: st.mode === v, label: v === 'rays' ? { vi: 'Tia sáng', en: 'Rays' } : v === 'images' ? { vi: 'Ảnh', en: 'Image' } : { vi: 'Kéo thử', en: 'Free slide' } };
    }, function (v) { st.mode = v; }));

    function guessPanel(kind, alt, option) {
      var set = SETS[kind], pic = picture(alt), ask = h('div.wk-readout', { 'data-role': 'ask-' + kind }), msg = box('msg-' + kind);
      function cur() { return set[st.at[kind]]; }
      var panel = h('div', { 'data-role': 'panel-' + kind }, [
        seg(kind + '-case', { vi: 'Hình số', en: 'Picture' }, set.map(function (_, i) { return i; }), function (i) {
          var id = set[i].id, m = book[kind].ok[id] ? 'ok' : book[kind].lock[id] ? 'lock' : '', t = i + 1 + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
          return { pressed: st.at[kind] === i, mark: m, label: { vi: t, en: t } };
        }, function (i) {
          var id = set[i].id;
          st.at[kind] = i; st.pick[kind] = null;
          st.seen[kind] = book[kind].ok[id] || book[kind].lock[id] ? id : null;
          st.note[kind] = book[kind].lock[id] ? join(set[i].why, AGAIN) : book[kind].ok[id] ? set[i].why : null;
        }),
        ask, pic,
        seg(kind + '-pick', { vi: 'Con đoán', en: 'Your guess' }, [0, 1, 2], function (i) { return { pressed: st.pick[kind] === i, label: option(cur(), i) }; }, function (i) {
          var c = cur(), b = book[kind];
          if (b.ok[c.id]) { st.note[kind] = { vi: 'Hình này con đoán đúng rồi. Con chọn hình khác nhé.', en: 'You already have this one. Pick another picture.' }; return; }
          if (b.lock[c.id]) { st.note[kind] = join({ vi: 'Hình này đang để sau.', en: 'This one is waiting.' }, AGAIN); return; }
          var right = i === c.answer, res = b.guess(c.id, right);
          st.pick[kind] = i; st.seen[kind] = c.id;
          st.note[kind] = join({ vi: right ? 'Đúng. ' : 'Chưa đúng. ', en: right ? 'Right. ' : 'Not yet. ' }, c.why, right ? (res.freed ? FREED : null) : res.reopened ? REOPEN : AGAIN);
          if (b.count() >= NEED) ctx.done(TASK[kind]);
        }), msg]);
      redraw.push(function () {
        var c = cur(), open = st.seen[kind] === c.id;
        say(ask, kind === 'rays' ? join(c.type === 'converging' ? CONV : DIV, { vi: '. ', en: '. ' }, c.ask, { vi: ' Tia ló đi theo đường nào?', en: ' Which way does it leave?' })
          : join(c.type === 'converging' ? CONV : DIV, { vi: ', tiêu cự ' + F + ' cm. Vật (mũi tên đen) cách thấu kính ' + c.d + ' cm. Ảnh sẽ thế nào?', en: ', focal length ' + F + ' cm. The object (black arrow) is ' + c.d + ' cm from the lens. What is the image like?' }));
        pic.innerHTML = kind === 'rays' ? drawRay(c, open) : drawImage(c.type, c.d, open).svg;
        say(msg, st.note[kind] || { vi: 'Con đoán trước, rồi hình mới vẽ tiếp. Đã đúng ' + book[kind].count() + ' hình.', en: 'Guess first, then the picture is completed. Right so far: ' + book[kind].count() + '.' });
      });
      return panel;
    }
    var panels = {
      rays: guessPanel('rays', { vi: 'Một tia sáng tới thấu kính và ba đường ló A, B, C', en: 'A ray reaches a lens; three ways out, A, B and C' }, function (c, i) { return { vi: 'ABC'[i], en: 'ABC'[i] }; }),
      images: guessPanel('images', { vi: 'Vật đặt trước thấu kính; đoán xong mới hiện tia sáng và ảnh', en: 'An object in front of a lens; the rays and the image appear after the guess' }, function (c, i) { return KIND[c.order[i]]; })
    };

    /* ---------- free slide: opens after the image task, so it gives nothing away ---------- */
    var picF = picture({ vi: 'Kéo vật ra xa hoặc lại gần thấu kính hội tụ', en: 'Slide the object away from or towards a converging lens' }), msgF = box('msg-free'), dBox = h('div.wk-readout', { 'data-role': 'd-free' });
    var slide = h('input', { type: 'range', min: 0, max: FREE.length - 1, step: 1, value: st.free, 'data-role': 'free-d', 'aria-label': 'Khoảng cách từ vật đến thấu kính / Distance from object to lens',
      oninput: function () { st.free = Number(slide.value); render(); } });
    var bodyF = h('div', null, [dBox, slide, picF]);
    panels.free = h('div', { 'data-role': 'panel-free' }, [bodyF, msgF]);
    redraw.push(function () {
      var open = book.images.count() >= NEED, d = FREE[st.free], r = imageOf(d, F, 'converging'), out = drawImage('converging', d, true);
      bodyF.hidden = !open;
      if (!open) { say(msgF, { vi: 'Phần này mở ra khi con đoán đúng ' + NEED + ' hình ở phần Ảnh.', en: 'This part opens when you have ' + NEED + ' right guesses in Image.' }); return; }
      say(dBox, { vi: 'Vật cách thấu kính hội tụ ' + d + ' cm (tiêu cự ' + F + ' cm)', en: 'The object is ' + d + ' cm from the converging lens (focal length ' + F + ' cm)' });
      picF.innerHTML = out.svg;
      say(msgF, join(r.kind === 'infinity' ? { vi: 'Vật ở đúng F: hai tia ló song song, không gặp nhau.', en: 'The object is exactly at F: the two rays leave parallel and never meet.' }
        : r.kind === 'real' ? { vi: 'Ảnh thật, ngược chiều.', en: 'A real image, upside down.' } : { vi: 'Ảnh ảo, cùng chiều, lớn hơn vật.', en: 'A virtual image, upright and larger.' },
      out.off && r.kind !== 'infinity' ? { vi: ' Ảnh nằm ngoài khung hình.', en: ' The image lies outside the frame.' } : null));
    });
    ['rays', 'images', 'free'].forEach(function (k) { wrap.appendChild(panels[k]); });

    function render() {
      Object.keys(panels).forEach(function (k) { panels[k].hidden = st.mode !== k; });
      redraw.forEach(function (f) { f(); });
    }
    render();
  }
  widget.model = model;
  KL.registerWidget('p9-lenses/drag-object', widget);
})(typeof window !== 'undefined' ? window : globalThis);
