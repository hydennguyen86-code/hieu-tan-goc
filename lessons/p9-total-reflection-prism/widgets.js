/* Widget for p9-total-reflection-prism: predict where the light goes, then see the ray. Two games:
 * "tir" (one flat boundary, water / diamond / air) and "prism" (prism, slab, colours). Only the first guess of each case counts.
 * Every ray is traced with n1 sin i = n2 sin r. Indices: air 1, water 1.33, diamond 2.42; prism glass SCHOTT SF10,
 * red (656.3 nm) 1.72085, violet (404.7 nm) 1.77579 (source: see the top of lesson.js). lesson.js draws with this model too.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var DEG = Math.PI / 180;

  function criticalAngle(n1, n2) {
    if (!(n1 > n2) || n1 <= 0 || n2 <= 0) return null;
    return Math.asin(n2 / n1) / DEG;
  }
  function refractAngle(i, n1, n2) {
    var crit = criticalAngle(n1, n2), sinR = (Number(n1) / Number(n2)) * Math.sin(Number(i) * DEG);
    if (sinR >= 1) return { tir: true, r: null, critical: crit };
    return { tir: false, r: Math.asin(sinR) / DEG, critical: crit };
  }

  /* ---------- tracing in the picture plane (y points down) ---------- */
  /** Direction after refraction; d and N are unit vectors, N points back towards the incoming light. null = no refracted ray. */
  function bend(d, N, n1, n2) {
    var c = -(d[0] * N[0] + d[1] * N[1]), k = n1 / n2, s2 = k * k * (1 - c * c);
    if (s2 >= 1) return null;
    var m = k * c - Math.sqrt(1 - s2);
    return [k * d[0] + m * N[0], k * d[1] + m * N[1]];
  }
  /** Where the line p + t d meets the line a-b. */
  function meet(p, d, a, b) {
    var ex = b[0] - a[0], ey = b[1] - a[1], det = d[0] * ey - d[1] * ex;
    var t = ((a[0] - p[0]) * ey - (a[1] - p[1]) * ex) / det;
    return [p[0] + t * d[0], p[1] + t * d[1]];
  }
  function toward(a, b, d) {   // unit normal of a-b that points against d
    var L = Math.hypot(b[0] - a[0], b[1] - a[1]), N = [(b[1] - a[1]) / L, -(b[0] - a[0]) / L];
    return N[0] * d[0] + N[1] * d[1] > 0 ? [-N[0], -N[1]] : N;
  }
  /** Corners of an isosceles prism with apex angle A, height h, axis x = x, centre height y. */
  function prismShape(o) {
    var w = o.h * Math.tan(o.A * DEG / 2), top = o.y - o.h / 2, low = o.y + o.h / 2;
    return o.down ? [[o.x, low], [o.x - w, top], [o.x + w, top]] : [[o.x, top], [o.x - w, low], [o.x + w, low]];
  }
  /** Glass plate with parallel faces, thickness w, turned by tilt degrees. Same corner order as two "faces". */
  function slabShape(o) {
    var c = Math.cos(o.tilt * DEG), s = Math.sin(o.tilt * DEG), w = o.w / 2, h = o.h / 2;
    return [[-w, -h], [-w, h], [w, h], [w, -h]].map(function (p) { return [o.x + p[0] * c - p[1] * s, o.y + p[0] * s + p[1] * c]; });
  }
  /** Path of a ray: start -> first face -> second face -> the vertical line x = X. up = degrees above the horizontal. */
  function trace(o) {
    var P = o.slab ? slabShape(o) : prismShape(o), left = [P[0], P[1]], right = o.slab ? [P[2], P[3]] : [P[0], P[2]];
    var u = (o.up || 0) * DEG, d = [Math.cos(u), -Math.sin(u)], hit = [o.x, o.y + (o.dy || 0)], out = o.nOut || 1;
    var a = meet(hit, d, left[0], left[1]);
    if (o.up) { a = meet([0, o.y + (o.dy || 0)], [1, 0], left[0], left[1]); }   // a slanted ray enters at this height
    var from = [a[0] - d[0] * o.L, a[1] - d[1] * o.L];
    var d2 = bend(d, toward(left[0], left[1], d), out, o.n), b = meet(a, d2, right[0], right[1]);
    var d3 = bend(d2, toward(right[0], right[1], d2), o.n, out);
    if (!d3) return null;
    return { shape: P, pts: [from, a, b, [o.X, b[1] + d3[1] / d3[0] * (o.X - b[0])]], turn: (Math.atan2(d3[1], d3[0]) - Math.atan2(d[1], d[0])) / DEG };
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

  /* ---------- the cases ---------- */
  var N = { air: 1, water: 1.33, diamond: 2.42, red: 1.72085, violet: 1.77579 };
  var NAME = { air: { vi: 'không khí', en: 'air' }, water: { vi: 'nước', en: 'water' }, diamond: { vi: 'kim cương', en: 'diamond' } };
  var WAY = {
    far: { vi: 'Đi sang, lệch xa pháp tuyến', en: 'Goes through, away from the normal' },
    near: { vi: 'Đi sang, lệch gần pháp tuyến', en: 'Goes through, toward the normal' },
    none: { vi: 'Không đi sang, chỉ phản xạ', en: 'Does not go through, only reflects' }
  };
  function wayOf(c) { var r = refractAngle(c.i, N[c.from], N[c.to]); return r.tir ? 'none' : r.r > c.i ? 'far' : 'near'; }
  var TIR = [
    { id: 't1', from: 'water', to: 'air', i: 35, options: ['none', 'far', 'near'] },
    { id: 't2', from: 'water', to: 'air', i: 70, options: ['none', 'far', 'near'] },
    { id: 't3', from: 'water', to: 'air', i: 45, options: ['far', 'none', 'near'] },
    { id: 't4', from: 'water', to: 'air', i: 52, options: ['near', 'far', 'none'] },
    { id: 't5', from: 'diamond', to: 'air', i: 35, options: ['far', 'near', 'none'] },
    { id: 't6', from: 'air', to: 'water', i: 70, options: ['far', 'near', 'none'] }
  ];
  TIR.forEach(function (c) { c.answer = c.options.indexOf(wayOf(c)); });

  var SPOT = [1, 2, 3].map(function (k) { return { vi: 'Gần số ' + k, en: 'Near number ' + k }; });
  var MORE = { vi: 'Lệch nhiều hơn', en: 'It bends more' }, LESS = { vi: 'Lệch ít hơn', en: 'It bends less' }, SAME = { vi: 'Lệch như nhau', en: 'They bend the same' };
  var BASE = { A: 40, h: 130, x: 165, y: 125, n: N.red, L: 120, X: 310 };
  function scene(more) { return Object.assign({}, BASE, more || {}); }
  var PRISM = [
    { id: 'p1', o: scene(), options: SPOT, answer: 2,
      ask: { vi: 'Lăng kính có đáy ở dưới. Tia đỏ chiếu ngang vào. Vệt sáng trên màn rơi gần số nào?', en: 'The base of the prism is at the bottom. A level red ray comes in. Which number is the spot on the screen near?' },
      why: { vi: 'Tia gãy ở hai mặt kính, cả hai lần đều chúc xuống phía đáy.', en: 'The ray bends at both faces, each time down toward the base.' } },
    { id: 'p2', o: scene({ down: true }), options: SPOT, answer: 0,
      ask: { vi: 'Lật ngược lăng kính, đáy ở trên. Tia đỏ vẫn chiếu ngang vào. Vệt sáng rơi gần số nào?', en: 'The prism is upside down, base at the top. The level red ray is the same. Which number is the spot near?' },
      why: { vi: 'Đáy ở trên nên tia ló lệch lên trên.', en: 'The base is at the top, so the ray leaves bent upward.' } },
    { id: 'p3', o: scene({ n: N.violet }), ref: scene(), options: [MORE, LESS, SAME], answer: 0,
      ask: { vi: 'Đáy ở dưới như ở số 1, nhưng đổi tia đỏ thành tia tím. So với tia đỏ, tia tím lệch thế nào?', en: 'Base at the bottom as in case 1, but with a violet ray. Compared with red, how does violet bend?' },
      why: { vi: 'Chiết suất của thuỷ tinh với màu tím lớn hơn với màu đỏ.', en: 'The refractive index of glass is higher for violet than for red.' } },
    { id: 'p4', o: { slab: true, tilt: 20, w: 50, h: 150, x: 165, y: 125, n: N.red, L: 120, X: 310 }, options: SPOT, answer: 1,
      ask: { vi: 'Thay lăng kính bằng tấm kính có hai mặt song song, đặt nghiêng. Vệt đỏ rơi gần số nào?', en: 'The prism is replaced by a tilted glass plate with two parallel faces. Which number is the red spot near?' },
      why: { vi: 'Hai mặt song song nên lần gãy sau bù lại lần gãy trước. Tia ló chỉ xê đi một chút.', en: 'The faces are parallel, so the second bend undoes the first. The ray only shifts a little.' } },
    { id: 'p5', o: scene({ A: 20 }), ref: scene(), options: [SAME, LESS, MORE], answer: 1,
      ask: { vi: 'Đáy ở dưới, tia đỏ, nhưng lăng kính nhọn hơn. Góc ở đỉnh còn một nửa. So với số 1, tia lệch thế nào?', en: 'Base at the bottom, red ray, but a sharper prism: half the angle at the tip. Compared with case 1, how does the ray bend?' },
      why: { vi: 'Hai mặt kính gần song song hơn nên tia đổi hướng ít hơn.', en: 'The two faces are closer to parallel, so the ray turns less.' } },
    { id: 'p6', o: scene({ nOut: N.water }), ref: scene(), wet: true, options: [MORE, SAME, LESS], answer: 2,
      ask: { vi: 'Đặt cả lăng kính ở số 1 vào trong nước. So với lúc ở trong không khí, tia đỏ lệch thế nào?', en: 'The whole prism of case 1 is put in water. Compared with air, how does the red ray bend?' },
      why: { vi: 'Chiết suất của nước gần với thuỷ tinh hơn, nên ở mỗi mặt tia gãy ít đi.', en: 'The index of water is closer to that of glass, so the ray bends less at each face.' } }
  ];
  var NEED = 4;

  var model = { criticalAngle: criticalAngle, refractAngle: refractAngle, trace: trace, prismShape: prismShape, marks: marks, wayOf: wayOf, N: N, TIR: TIR, PRISM: PRISM, NEED: NEED };

  function vi1(v, k) { return v.toFixed(k).replace('.', ','); }
  function join(a, b) { return b ? { vi: a.vi + ' ' + b.vi, en: a.en + ' ' + b.en } : a; }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function tirAsk(c) {
    var a = NAME[c.from], b = NAME[c.to], s = Math.sin(c.i * DEG);
    return { vi: 'Tia sáng đi từ ' + a.vi + ' tới mặt phân cách với ' + b.vi + '. Góc tới i = ' + c.i + '°, sin i ≈ ' + vi1(s, 2) + '. Tia sẽ đi thế nào?',
      en: 'Light travels in ' + a.en + ' to the boundary with ' + b.en + '. Angle of incidence i = ' + c.i + '°, sin i ≈ ' + s.toFixed(2) + '. Where does it go?' };
  }
  function tirWhy(c) {
    var n1 = N[c.from], n2 = N[c.to], s = n1 * Math.sin(c.i * DEG) / n2, r = refractAngle(c.i, n1, n2);
    var how = { vi: 'sin r = ' + vi1(n1, 2) + ' · sin ' + c.i + '° : ' + vi1(n2, 2) + ' ≈ ' + vi1(s, 2) + '.', en: 'sin r = ' + n1.toFixed(2) + ' · sin ' + c.i + '° / ' + n2.toFixed(2) + ' ≈ ' + s.toFixed(2) + '.' };
    if (r.tir) return join(how, { vi: 'Không góc nào có sin lớn hơn 1, nên không có tia khúc xạ. Ánh sáng phản xạ hết.', en: 'No angle has a sine above 1, so there is no refracted ray. All the light reflects.' });
    return join(how, r.r > c.i
      ? { vi: 'Vậy r ≈ ' + Math.round(r.r) + '°, lớn hơn i. Chỉ một phần nhỏ ánh sáng phản xạ.', en: 'So r ≈ ' + Math.round(r.r) + '°, larger than i. Only a small part of the light reflects.' }
      : { vi: 'Vậy r ≈ ' + Math.round(r.r) + '°, nhỏ hơn i. Tia vẫn đi vào ' + NAME[c.to].vi + ' dù chiếu rất xiên.', en: 'So r ≈ ' + Math.round(r.r) + '°, smaller than i. The ray still enters the ' + NAME[c.to].en + ', however slanted it is.' });
  }

  function widget(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg;
    KL.ui.addStyle('p9tr-w', '.p9tr .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p9tr .wk-seg button{min-height:46px;min-width:48px}.p9tr .wk-group{margin-top:.6rem}');
    var GAMES = { tir: { cases: TIR, task: 'p9tr-t1' }, prism: { cases: PRISM, task: 'p9tr-t2' } };
    Object.keys(GAMES).forEach(function (k) { var g = GAMES[k]; g.book = marks(g.cases.map(function (c) { return c.id; })); g.at = 0; g.pick = null; g.note = null; });
    var mode = 'tir', wrap = h('div.p9tr'), redraw = [];
    host.appendChild(wrap);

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
    wrap.appendChild(seg('mode', { vi: 'Con chọn phần nào?', en: 'Which part?' }, ['tir', 'prism'], function (v) {
      return { pressed: mode === v, label: v === 'tir' ? { vi: 'Tia đi đâu?', en: 'Where does it go?' } : { vi: 'Lăng kính', en: 'Prism' } };
    }, function (v) { mode = v; }));

    function guess(k, i) {
      var g = GAMES[k], c = g.cases[g.at], b = g.book;
      if (b.ok[c.id]) { g.note = { vi: 'Trường hợp này con đoán đúng rồi. Chọn số khác nhé.', en: 'You already have this one. Pick another number.' }; return; }
      if (b.lock[c.id]) { g.note = { vi: 'Trường hợp này đang để sau. Con đoán đúng một số mới đã.', en: 'This one is waiting. Get a new number right first.' }; return; }
      var right = i === c.answer, res = b.guess(c.id, right);
      g.pick = i;
      g.note = join(join({ vi: right ? 'Đúng.' : 'Chưa đúng.', en: right ? 'Right.' : 'Not yet.' }, k === 'tir' ? tirWhy(c) : c.why),
        right ? (res.freed ? { vi: 'Số đoán sai lúc trước đã mở lại.', en: 'The number you missed is open again.' } : null)
          : res.reopened ? { vi: 'Con được đoán lại tất cả các số còn lại.', en: 'You can try all the remaining numbers again.' }
            : { vi: 'Con đoán đúng một số mới rồi quay lại số này.', en: 'Get a new number right, then come back to this one.' });
      if (b.count() >= NEED) ctx.done(g.task);
    }
    function panel(k, alt) {
      var g = GAMES[k], pic = S.create(400, 250, { alt: alt }), ask = h('div.wk-readout', { 'data-role': 'ask-' + k }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg-' + k }), asked = -1;
      pic.setAttribute('data-role', 'picture');
      var node = h('div', { 'data-role': 'panel-' + k }, [
        seg(k + '-case', { vi: 'Chọn một trường hợp', en: 'Pick a case' }, g.cases.map(function (_, i) { return i; }), function (i) {
          var id = g.cases[i].id, m = g.book.ok[id] ? 'ok' : g.book.lock[id] ? 'lock' : '', t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
          return { pressed: g.at === i, mark: m, label: { vi: t, en: t } };
        }, function (i) { g.at = i; g.pick = null; g.note = null; }),
        pic, ask,
        seg(k + '-pick', { vi: 'Con đoán', en: 'Your guess' }, [0, 1, 2], function (i) {
          var o = g.cases[g.at].options[i]; return { pressed: g.pick === i, label: k === 'tir' ? WAY[o] : o };
        }, function (i) { guess(k, i); }),
        msg]);
      redraw.push(function () {
        node.hidden = mode !== k;
        var c = g.cases[g.at];
        if (asked !== g.at) { clear(ask).appendChild(bi(k === 'tir' ? tirAsk(c) : c.ask)); asked = g.at; }
        pic.innerHTML = (k === 'tir' ? drawTir : drawPrism)(c, g.pick !== null);
        clear(msg).appendChild(bi(g.note || { vi: 'Con đoán rồi mới thấy tia sáng. Đã đúng ' + g.book.count() + ' số.', en: 'Guess first, then you see the ray. Right so far: ' + g.book.count() + '.' }));
      });
      return node;
    }

    /* ---------- pictures ---------- */
    var BG = '<rect width="400" height="250" rx="16" fill="#f8fafc"/>', FILL = { air: '#f8fafc', water: '#cfe8fc', diamond: '#e0e7ff' };
    function f(v) { return Math.round(v * 100) / 100; }
    function line(a, b, color, w, extra) { return '<line x1="' + f(a[0]) + '" y1="' + f(a[1]) + '" x2="' + f(b[0]) + '" y2="' + f(b[1]) + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round"' + (extra || '') + '/>'; }
    function head(a, b, color) {   // arrow head in the middle of the incoming ray
      var u = Math.atan2(b[1] - a[1], b[0] - a[0]), x = (a[0] + b[0]) / 2, y = (a[1] + b[1]) / 2;
      return '<polygon points="' + [[13, 0], [-7, 10], [-7, -10]].map(function (p) { return f(x + p[0] * Math.cos(u) - p[1] * Math.sin(u)) + ',' + f(y + p[0] * Math.sin(u) + p[1] * Math.cos(u)); }).join(' ') + '" fill="' + color + '"/>';
    }
    function tag(kind) { return ' class="ray" data-kind="' + kind + '"'; }
    function drawTir(c, open) {
      var X = 235, Y = 125, L = 108, up = c.from === 'air' ? -1 : 1, n1 = N[c.from], n2 = N[c.to];   // up = 1: the light comes from below
      function at(side, vert, deg) { return [X + side * L * Math.sin(deg * DEG), Y + vert * up * L * Math.cos(deg * DEG)]; }
      var low = up > 0 ? c.from : c.to, high = up > 0 ? c.to : c.from;
      var s = '<rect width="400" height="250" rx="16" fill="' + FILL[high] + '"/><rect y="' + Y + '" width="400" height="125" fill="' + FILL[low] + '"/>' + line([0, Y], [400, Y], '#334155', 3) +
        line([X, 10], [X, 240], '#475569', 2.5, ' stroke-dasharray="8 7"');
      s += line(at(-1, 1, c.i), [X, Y], '#b91c1c', 6, tag('incident')) + head(at(-1, 1, c.i), [X, Y], '#b91c1c');
      if (open) {
        var r = refractAngle(c.i, n1, n2);
        s += line([X, Y], at(1, 1, c.i), '#b91c1c', r.tir ? 6 : 2.5, tag('reflected') + (r.tir ? '' : ' stroke-dasharray="3 8"'));
        if (!r.tir) s += line([X, Y], at(1, -1, r.r), '#1d4ed8', 6, tag('refracted'));
      }
      function one(y, k, v) { return S.t(16, y, k + ' = ' + String(v).replace('.', ','), k + ' = ' + v, { size: 22, weight: 700, fill: '#0f172a', anchor: 'start' }); }
      return s + one(up > 0 ? 214 : 32, 'n1', n1) + one(up > 0 ? 32 : 214, 'n2', n2);
    }
    function rayLines(t, color, w, kind, dash) {
      var s = '';
      for (var i = 0; i < 3; i++) s += line(t.pts[i], t.pts[i + 1], color, w, ' class="ray" data-kind="' + kind + '" data-part="' + i + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : ''));
      return s;
    }
    function drawPrism(c, open) {
      var t = trace(c.o), violet = c.o.n === N.violet, color = violet ? '#7c3aed' : '#dc2626';
      var s = c.wet ? '<rect width="400" height="250" rx="16" fill="#cfe8fc"/>' : BG;
      s += '<polygon class="glass" points="' + t.shape.map(function (p) { return f(p[0]) + ',' + f(p[1]); }).join(' ') + '" fill="#d5f5ef" stroke="#0f766e" stroke-width="3" stroke-linejoin="round"/>';
      s += line([c.o.X + 4, 14], [c.o.X + 4, 236], '#334155', 7);
      if (c.options === SPOT) [38, 125, 212].forEach(function (y, k) { s += '<path d="M' + (c.o.X + 8) + ',' + y + ' h14" stroke="#334155" stroke-width="3"/>' + S.t(c.o.X + 44, y + 8, String(k + 1), String(k + 1), { size: 24, weight: 800, fill: '#0f172a' }); });
      s += head(t.pts[0], t.pts[1], color);
      if (!open) return s + line(t.pts[0], t.pts[1], color, 5, tag('incident'));
      if (c.ref) s += rayLines(trace(c.ref), violet ? '#dc2626' : '#64748b', 3, 'before', '7 6');
      return s + rayLines(t, color, 5, 'now');
    }

    wrap.appendChild(panel('tir', { vi: 'Mặt phân cách nằm ngang, pháp tuyến nét đứt và tia tới; đoán xong mới hiện các tia còn lại', en: 'A level boundary, the dashed normal and the incident ray; the other rays show after the guess' }));
    wrap.appendChild(panel('prism', { vi: 'Tia sáng chiếu ngang vào khối thuỷ tinh, bên phải là màn; đoán xong mới hiện đường đi của tia', en: 'A level ray reaches a glass block, with a screen on the right; its path shows after the guess' }));
    function render() { redraw.forEach(function (fn) { fn(); }); }
    render();
    return { destroy: function () {} };
  }
  widget.model = model;
  KL.registerWidget('p9-total-reflection-prism/critical-angle', widget);
})(typeof window !== 'undefined' ? window : globalThis);
