/* Widget for m9-sphere: cut a ball or enlarge it. Guess first, then see the result; only the first guess of each case counts. */
(function (root) {
  'use strict';
  var KL = root.KL;

  function r2(v) { return Math.round(v * 100) / 100; }
  function sphere(R) {
    var area = 4 * Math.PI * R * R, vol = (4 / 3) * Math.PI * R * R * R;
    return { R: R, area: r2(area), vol: r2(vol), areaPi: r2(4 * R * R), volPi: r2((4 * R * R * R) / 3), greatCircleAreaPi: r2(R * R) };
  }
  function scaleRatio(k) { return { k: k, areaFactor: r2(k * k), volFactor: r2(k * k * k) }; }
  /** Radius of the cut at distance d from the centre; null when the plane misses the ball. */
  function cutRadius(R, d) { return d > R ? null : Math.sqrt(R * R - d * d); }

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

  function b(vi, en) { return { vi: vi, en: en }; }
  function cm(n) { return b(n + ' cm', n + ' cm'); }
  function disc(n) { return b('Hình tròn bán kính ' + n + ' cm', 'A circle of radius ' + n + ' cm'); }
  function times(n) { var s = String(n).replace(/^(\d)(\d{3})$/, '$1 $2'); return b('Gấp ' + s + ' lần', s + ' times'); }
  var BALL = 10;
  /* d: distance from the centre (cm); tilt in degrees; twin: a second cut on the other side */
  var CUTS = [
    { d: 0, tilt: 0, answer: 1, options: [disc(5), disc(10), disc(20)], ask: b('Cắt ngang quả cầu, đúng qua tâm. Mặt cắt là hình gì?', 'Cut straight across, exactly through the centre. What shape is the cut face?'),
      why: b('Cắt qua tâm thì mặt cắt có bán kính bằng bán kính quả cầu, 10 cm.', 'A cut through the centre has the same radius as the ball, 10 cm.') },
    { d: 6, tilt: 0, answer: 0, options: [cm(8), cm(4), cm(10)], ask: b('Cắt ngang, cách tâm 6 cm. Mặt cắt có bán kính bao nhiêu?', 'Cut straight across, 6 cm from the centre. What is the radius of the cut face?'),
      why: b('Tam giác vuông trên hình có cạnh huyền 10 cm, một cạnh 6 cm. Cạnh kia là √(10² − 6²) = 8 cm.', 'The right triangle has hypotenuse 10 cm and one leg 6 cm. The other leg is √(10² − 6²) = 8 cm.') },
    { d: 0, tilt: 30, answer: 0, options: [disc(10), b('Hình elip', 'An ellipse'), disc(5)], ask: b('Cắt xiên nhưng vẫn qua tâm. Mặt cắt là hình gì?', 'The cut is slanted but still goes through the centre. What shape is the cut face?'),
      why: b('Quả cầu xoay kiểu nào cũng như nhau, nên cắt xiên qua tâm vẫn được hình tròn bán kính 10 cm.', 'A ball looks the same however you turn it, so a slanted cut through the centre is still a circle of radius 10 cm.') },
    { d: 8, tilt: 30, answer: 2, options: [cm(2), cm(8), cm(6)], ask: b('Cắt xiên, cách tâm 8 cm. Mặt cắt có bán kính bao nhiêu?', 'A slanted cut, 8 cm from the centre. What is the radius of the cut face?'),
      why: b('Cạnh huyền 10 cm, một cạnh 8 cm, nên bán kính mặt cắt là √(10² − 8²) = 6 cm. Cắt xiên không làm hình bị méo.', 'The hypotenuse is 10 cm and one leg is 8 cm, so the radius is √(10² − 8²) = 6 cm. The slant does not distort the shape.') },
    { d: 12, tilt: 0, answer: 2, options: [b('Hình tròn bán kính 2 cm', 'A circle of radius 2 cm'), b('Một điểm', 'A single point'), b('Không có mặt cắt', 'There is no cut face')], ask: b('Lưỡi cắt đi ngang, cách tâm 12 cm. Mặt cắt là hình gì?', 'The blade passes 12 cm from the centre. What is the cut face?'),
      why: b('Từ tâm ra đến vỏ chỉ có 10 cm, lưỡi cắt ở xa hơn nên không chạm quả cầu.', 'The surface is only 10 cm from the centre. The blade is farther away, so it misses the ball.') },
    { d: 5, tilt: 0, twin: true, answer: 1, options: [b('Mặt cắt trên to hơn', 'The upper one is larger'), b('Hai mặt cắt bằng nhau', 'The two are equal'), b('Mặt cắt dưới to hơn', 'The lower one is larger')], ask: b('Hai nhát cắt ngang ở hai phía, cùng cách tâm 5 cm. Mặt cắt nào to hơn?', 'Two level cuts, one on each side, both 5 cm from the centre. Which face is larger?'),
      why: b('Cùng cách tâm 5 cm thì hai tam giác vuông giống hệt nhau, nên hai hình tròn chồng khít.', 'At the same distance from the centre the two right triangles are identical, so the circles match exactly.') }
  ];
  var SCALES = [
    { k: 4, of: 'S', answer: 2, options: [8, 64, 16] },
    { k: 5, of: 'V', answer: 0, options: [125, 25, 15] },
    { k: 10, of: 'S', answer: 0, options: [100, 1000, 20] },
    { k: 4, of: 'V', answer: 1, options: [16, 64, 12] },
    { k: 10, of: 'V', answer: 1, options: [30, 1000, 100] },
    { k: 5, of: 'S', answer: 2, options: [10, 125, 25] }
  ].map(function (c) {
    var k = c.k, r = times(c.options[c.answer]);
    c.values = c.options; c.options = c.options.map(times);
    c.ask = c.of === 'S' ? b('Bán kính gấp ' + k + ' lần. Diện tích lớp vỏ gấp mấy lần?', 'The radius is ' + k + ' times as long. How many times as large is the area of the skin?')
      : b('Bán kính gấp ' + k + ' lần. Thể tích gấp mấy lần?', 'The radius is ' + k + ' times as long. How many times as large is the volume?');
    c.why = c.of === 'S' ? b('Mỗi mẩu vỏ dài gấp ' + k + ' và rộng gấp ' + k + ', như ô vuông trên hình. ' + k + ' · ' + k + ', tức là g' + r.vi.slice(1) + '.', 'Each bit of skin becomes ' + k + ' times as long and ' + k + ' times as wide, like the square shown. ' + k + ' · ' + k + ' makes ' + r.en + '.')
      : b('Mỗi mẩu ruột dài, rộng và cao đều gấp ' + k + ', như khối lập phương trên hình. ' + k + ' · ' + k + ' · ' + k + ', tức là g' + r.vi.slice(1) + '.', 'Each bit inside becomes ' + k + ' times as long, wide and tall, like the cube shown. ' + k + ' · ' + k + ' · ' + k + ' makes ' + r.en + '.');
    return c;
  });
  var NEED = 4;
  var GAMES = { cut: { cases: CUTS, task: 'drag-r' }, scale: { cases: SCALES, task: 'hit-double' } };

  var AGAIN = b(' Con làm đúng một câu mới rồi mới quay lại câu này.', ' Get a new case right before coming back to this one.');
  var REOPEN = b(' Con được thử lại các câu còn lại.', ' You can try the remaining cases again.');
  var FREED = b(' Câu làm sai lúc trước đã mở lại.', ' The case you missed is open again.');
  function join() { return Array.prototype.reduce.call(arguments, function (a, c) { return c ? b(a.vi + c.vi, a.en + c.en) : a; }, b('', '')); }

  function mount(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg;
    KL.ui.addStyle('m9-sphere-w', '.m9sp .kl-svg{max-width:460px;display:block;margin:.6rem auto}.m9sp .wk-seg button{min-height:46px;min-width:48px}.m9sp .wk-group{margin-top:.6rem}');
    var st = { mode: 'cut', at: { cut: 0, scale: 0 }, seen: {}, pick: {}, note: {} }, book = {};
    ['cut', 'scale'].forEach(function (g) { book[g] = marks(GAMES[g].cases.map(function (_, i) { return String(i); })); });
    var redraw = [], wrap = h('div.m9sp');
    host.appendChild(wrap);

    /** A labelled group of buttons, made once; look(value) is read again after each press. */
    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (x) {
          var o = look(x.v);
          x.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          x.el.setAttribute('data-mark', o.mark || '');
          if (x.was !== o.label.vi) { clear(x.el).appendChild(bi(o.label)); x.was = o.label.vi; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (x) { return x.el; }))]);
    }

    wrap.appendChild(seg('mode', b('Con chọn trò nào?', 'Which game?'), ['cut', 'scale'], function (v) {
      return { pressed: st.mode === v, label: v === 'cut' ? b('Cắt quả cầu', 'Cut the ball') : b('Phóng to', 'Enlarge') };
    }, function (v) { st.mode = v; }));
    wrap.appendChild(seg('case', b('Chọn một câu', 'Pick a case'), [0, 1, 2, 3, 4, 5], function (i) {
      var B = book[st.mode], m = B.ok[i] ? 'ok' : B.lock[i] ? 'lock' : '', t = m === 'ok' ? ' ✓' : m ? ' ✗' : '';
      return { pressed: st.at[st.mode] === i, mark: m, label: b('Câu ' + (i + 1) + t, 'Case ' + (i + 1) + t) };
    }, function (i) {
      var g = st.mode;
      if (st.at[g] === i) return;
      st.at[g] = i; st.seen[g] = false; st.pick[g] = null;
      st.note[g] = book[g].lock[i] ? join(b('Câu này đang để sau.', 'This case is waiting.'), AGAIN) : null;
    }));
    var pic = S.create(400, 232, { alt: b('Hình minh hoạ cho câu đang chọn; đoán xong hình mới cho biết kết quả', 'A picture of the chosen case; it shows the result after the guess') });
    pic.setAttribute('data-role', 'picture');
    var ask = h('div.wk-readout', { 'data-role': 'ask' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    wrap.appendChild(pic); wrap.appendChild(ask);
    wrap.appendChild(seg('pick', b('Con đoán', 'Your guess'), [0, 1, 2], function (i) {
      return { pressed: st.pick[st.mode] === i, label: now().options[i] };
    }, guess));
    wrap.appendChild(msg);

    function now() { return GAMES[st.mode].cases[st.at[st.mode]]; }
    function guess(i) {
      var g = st.mode, id = st.at[g], B = book[g], c = now(), right = i === c.answer;
      if (B.lock[id]) { st.note[g] = join(b('Câu này đang để sau.', 'This case is waiting.'), AGAIN); return; }
      if (B.ok[id]) { st.note[g] = b('Câu này con làm đúng rồi. Con chọn câu khác nhé.', 'You already have this case. Pick another one.'); return; }
      var res = B.guess(String(id), right);
      st.pick[g] = i; st.seen[g] = true;
      st.note[g] = join(right ? b('Đúng. ', 'Right. ') : b('Chưa đúng. ', 'Not yet. '), c.why, right ? (res.freed ? FREED : null) : res.reopened ? REOPEN : AGAIN);
      if (B.count() >= NEED) ctx.done(GAMES[g].task);
    }

    /* ---------- pictures ---------- */
    var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#166534', RED = '#b91c1c', BG = '<rect width="400" height="232" rx="16" fill="#f8fafc"/>';
    function f(v) { return Math.round(v * 100) / 100; }
    function lab(x, y, s, fill, anchor) { return S.t(f(x), f(y), s, s, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
    function line(p, q, color, w, extra) { return '<line x1="' + f(p[0]) + '" y1="' + f(p[1]) + '" x2="' + f(q[0]) + '" y2="' + f(q[1]) + '" stroke="' + color + '" stroke-width="' + w + '"' + (extra || '') + '/>'; }
    function ball(cx, cy, r, fill, stroke, extra) { return '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3"' + (extra || '') + '/>'; }
    /** Side view of the ball, 9 units for 1 cm; the cut face is drawn face on, to the same scale, after the guess. */
    function drawCut() {
      var U = 9, O = [112, 120], c = CUTS[st.at.cut], open = st.seen.cut, a = c.tilt * Math.PI / 180, r = cutRadius(BALL, c.d);
      var along = [Math.cos(a), -Math.sin(a)], up = [-Math.sin(a), -Math.cos(a)];
      function at(s, t) { return [O[0] + U * (s * along[0] + t * up[0]), O[1] + U * (s * along[1] + t * up[1])]; }
      var out = BG + ball(O[0], O[1], BALL * U, '#dbeafe', BLUE, ' class="ball"');
      (c.twin ? [1, -1] : [1]).forEach(function (s) {
        var foot = at(0, s * c.d), end = at(r === null ? 0 : -r, s * c.d);
        out += line(at(-10.6, s * c.d), at(10.6, s * c.d), RED, 3, ' class="blade" stroke-dasharray="9 6"');
        if (c.d) out += line(O, foot, INK, 2.5, ' class="dist"') + (s > 0 ? lab(O[0] + 8, O[1] - (c.twin ? 12 : 14), c.d + ' cm', INK, 'start') : lab(O[0] - 9, O[1] + 28, c.d + ' cm', INK, 'end'));
        if (open && r) out += (c.d && s > 0 ? line(O, end, '#c2410c', 3) : '') + line(foot, end, GREEN, 5, ' class="half"');
      });
      out += line(O, [O[0] + BALL * U, O[1]], '#c2410c', 3) + '<circle cx="' + O[0] + '" cy="' + O[1] + '" r="4.5" fill="' + INK + '"/>' + lab(O[0] + 42, O[1] + 25, BALL + ' cm', '#9a3412');
      if (open && r === null) out += '<path d="M282,100 L318,136 M318,100 L282,136" stroke="' + RED + '" stroke-width="6" fill="none"/>';
      else if (open) {
        out += c.twin ? ball(305, 120, r * U, '#bbf7d0', GREEN, ' class="face"') + ball(297, 120, r * U, 'none', GREEN, ' class="face" stroke-dasharray="8 6"')
          : ball(302, 120, r * U, '#bbf7d0', GREEN, ' class="face"') + line([302, 120], [302 + r * U, 120], GREEN, 3) + lab(302, 146, Math.round(r) + ' cm', GREEN);
      }
      return out;
    }
    /** Two balls with radii 1 : k; after the guess, one small square (or cube) and the enlarged one cut into small ones. */
    function drawScale() {
      var c = SCALES[st.at.scale], k = c.k, i, G = 206;
      if (!st.seen.scale) {
        var s = 84 / k;
        return BG + line([24, G], [376, G], '#94a3b8', 2.5) + ball(80, G - s, s, '#fed7aa', '#c2410c', ' class="small"') + ball(278, G - 84, 84, '#fed7aa', '#c2410c', ' class="big"') +
          line([278, G - 84], [362, G - 84], INK, 2.5) + '<circle cx="278" cy="' + (G - 84) + '" r="4.5" fill="' + INK + '"/>' + lab(80, G - 2 * s - 16, 'R') + lab(320, G - 96, k + 'R');
      }
      function square(x, u, n) {
        var w = u * n, y = G - w, d = '';
        for (i = 1; i < n; i++) d += ' M' + f(x + u * i) + ',' + f(y) + ' V' + G + ' M' + x + ',' + f(y + u * i) + ' H' + f(x + w);
        return '<rect class="patch" x="' + x + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(w) + '" fill="#fde68a" stroke="#92400e" stroke-width="2.5"/>' + (d ? '<path class="grid" d="' + d.trim() + '" fill="none" stroke="#92400e" stroke-width="1.4"/>' : '');
      }
      function cube(x, u, n) {
        var w = u * n, e = 0.4 * u, z = e * n, y = G - w, d = '';
        function face(p, fill) { return '<polygon points="' + p.map(function (q) { return f(q[0]) + ',' + f(q[1]); }).join(' ') + '" fill="' + fill + '" stroke="' + BLUE + '" stroke-width="2.5" stroke-linejoin="round"/>'; }
        for (i = 1; i < n; i++) d += ' M' + f(x + u * i) + ',' + G + ' V' + f(y) + ' L' + f(x + u * i + z) + ',' + f(y - z) + ' M' + x + ',' + f(y + u * i) + ' H' + f(x + w) + ' L' + f(x + w + z) + ',' + f(y + u * i - z) +
          ' M' + f(x + e * i) + ',' + f(y - e * i) + ' H' + f(x + w + e * i) + ' V' + f(G - e * i);
        return '<rect class="patch" x="' + x + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(w) + '" fill="#bfdbfe" stroke="' + BLUE + '" stroke-width="2.5"/>' +
          face([[x, y], [x + w, y], [x + w + z, y - z], [x + z, y - z]], '#dbeafe') + face([[x + w, y], [x + w + z, y - z], [x + w + z, G - z], [x + w, G]], '#93c5fd') + (d ? '<path class="grid" d="' + d.trim() + '" fill="none" stroke="' + BLUE + '" stroke-width="1.4"/>' : '');
      }
      var draw = c.of === 'S' ? square : cube, u = (c.of === 'S' ? 180 : 130) / k;
      return BG + draw(60, u, 1) + S.arrow(122, G - 20, 158, G - 20) + draw(180, u, k);
    }

    function render() {
      var g = st.mode, B = book[g];
      redraw.forEach(function (fn) { fn(); });
      pic.innerHTML = g === 'cut' ? drawCut() : drawScale();
      clear(ask).appendChild(bi(join(g === 'cut' ? b('Quả cầu xốp bán kính 10 cm. ', 'A foam ball has radius 10 cm. ') : null, now().ask)));
      clear(msg).appendChild(bi(st.note[g] || b('Con đoán đi rồi hình sẽ cho biết. Đã đúng ' + B.count() + ' câu.', 'Make a guess and the picture will show you. Right so far: ' + B.count() + '.')));
    }
    render();
  }

  mount.model = { sphere: sphere, scaleRatio: scaleRatio, cutRadius: cutRadius, marks: marks, BALL: BALL, CUTS: CUTS, SCALES: SCALES, NEED: NEED };
  KL.registerWidget('m9-sphere/inflate-ball', mount);
})(typeof window !== 'undefined' ? window : globalThis);
