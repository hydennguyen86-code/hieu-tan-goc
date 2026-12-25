/* Widget for m9-cylinder-cone: spin a flat shape into a solid, or cut a solid open and lay its side flat.
 * Guess first, then see the result; only the first guess of each case counts. All drawings use one unit for r, h and l. */
(function (root) {
  'use strict';
  var KL = root.KL;

  function r2(v) { return Math.round(v * 100) / 100; }
  function cylinder(r, h) {
    var sBase = Math.PI * r * r, sLat = 2 * Math.PI * r * h;
    return { r: r, h: h, l: h, sBase: r2(sBase), sLat: r2(sLat), sTotal: r2(sLat + 2 * sBase), vol: r2(sBase * h), sLatPi: r2(2 * r * h), volPi: r2(r * r * h) };
  }
  function cone(r, h) {
    var l = Math.hypot(r, h), sBase = Math.PI * r * r, sLat = Math.PI * r * l;
    return { r: r, h: h, l: r2(l), sBase: r2(sBase), sLat: r2(sLat), sTotal: r2(sLat + sBase), vol: r2(sBase * h / 3), sLatPi: r2(r * l), volPi: r2(r * r * h / 3) };
  }
  /** Angle (degrees) of the sector you get from the side of a cone: its arc is the base circle, 2πr. */
  function sectorAngle(r, l) { return 360 * r / l; }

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
  function cm(s) { return b(s + ' cm', s + ' cm'); }
  function deg(n) { return b(n + '°', n + '°'); }
  function size(r, h) { return b('r = ' + r + ' cm, h = ' + h + ' cm', 'r = ' + r + ' cm, h = ' + h + ' cm'); }
  /* w, t: width and height of the flat shape as drawn beside the upright axis; r, h: the solid; u: pixels for 1 cm */
  var SPINS = [
    { shape: 'rect', w: 3, t: 5, solid: 'cyl', r: 3, h: 5, u: 24, answer: 2, options: [size(5, 3), size('1,5', 5), size(3, 5)],
      ask: b('Quay hình chữ nhật 3 cm × 5 cm quanh cạnh 5 cm. Con được hình trụ nào?', 'Spin a 3 cm × 5 cm rectangle about its 5 cm side. Which cylinder do you get?'),
      why: b('Cạnh 5 cm đứng yên làm trục nên là chiều cao. Cạnh 3 cm quét thành đáy nên là bán kính.', 'The 5 cm side stays still as the axis, so it is the height. The 3 cm side sweeps out the base, so it is the radius.') },
    { shape: 'rect', w: 5, t: 3, solid: 'cyl', r: 5, h: 3, u: 18, answer: 1, options: [size(3, 5), size(5, 3), size('2,5', 3)],
      ask: b('Vẫn hình chữ nhật đó, giờ quay quanh cạnh 3 cm. Con được hình trụ nào?', 'The same rectangle now spins about its 3 cm side. Which cylinder do you get?'),
      why: b('Trục bây giờ là cạnh 3 cm. Cạnh 5 cm quét thành đáy, nên hình trụ thấp và rộng hơn.', 'The axis is now the 3 cm side. The 5 cm side sweeps out the base, so the cylinder is lower and wider.') },
    { shape: 'mid', w: 8, t: 5, solid: 'cyl', r: 4, h: 5, u: 15, answer: 1, options: [size(8, 5), size(4, 5), size(5, 4)],
      ask: b('Hình chữ nhật 8 cm × 5 cm quay quanh đường thẳng đi chính giữa. Con được hình trụ nào?', 'An 8 cm × 5 cm rectangle spins about the line through its middle. Which cylinder do you get?'),
      why: b('Trục nằm giữa nên từ trục ra mép chỉ có 4 cm. Cả cạnh 8 cm là đường kính đáy.', 'The axis is in the middle, so the edge is only 4 cm from it. The whole 8 cm side is the diameter of the base.') },
    { shape: 'tri', w: 6, t: 3, solid: 'cone', r: 6, h: 3, u: 15, answer: 0, options: [size(6, 3), size(3, 6), size(3, 3)],
      ask: b('Tam giác vuông có hai cạnh góc vuông 6 cm và 3 cm, quay quanh cạnh 3 cm. Con được hình nón nào?', 'A right triangle with legs 6 cm and 3 cm spins about the 3 cm leg. Which cone do you get?'),
      why: b('Cạnh nằm trên trục là chiều cao, 3 cm. Cạnh 6 cm quét thành đáy, nên hình nón dẹt như chiếc nón rộng vành.', 'The leg on the axis is the height, 3 cm. The 6 cm leg sweeps out the base, so the cone is flat like a wide hat.') },
    { shape: 'tri', w: 6, t: 8, solid: 'cone', r: 6, h: 8, u: 14, slant: 10, answer: 0, options: [cm(10), cm(8), cm(14)],
      ask: b('Tam giác vuông này quay quanh cạnh 8 cm. Đường sinh của hình nón dài bao nhiêu?', 'This right triangle spins about the 8 cm leg. How long is the slant height of the cone?'),
      why: b('Cạnh huyền quét ra mặt xung quanh nên là đường sinh, dài √(6² + 8²) = 10 cm.', 'The hypotenuse sweeps out the side, so it is the slant height: √(6² + 8²) = 10 cm.') },
    { shape: 'hyp', w: 2.4, t: 5, solid: 'two', r: 2.4, h: 5, u: 26, answer: 2, options: [b('Một hình nón', 'One cone'), b('Một hình trụ', 'One cylinder'), b('Hai hình nón chung đáy', 'Two cones sharing a base')],
      ask: b('Tam giác vuông quay quanh cạnh huyền thay vì cạnh góc vuông. Con được hình gì?', 'A right triangle spins about its hypotenuse instead of a leg. What do you get?'),
      why: b('Đỉnh góc vuông quét ra một đường tròn. Phía trên và phía dưới đường tròn đó là hai hình nón. Muốn được một hình nón, phải quay quanh cạnh góc vuông.', 'The right-angle corner sweeps out a circle. Above and below that circle there are two cones. To get one cone, spin about a leg.') }
  ];
  var NETS = [
    { kind: 'cyl', r: 2, h: 5, u: 14, answer: 0, options: [cm('4π'), cm('2π'), cm('4')],
      ask: b('Hình trụ có r = 2 cm, h = 5 cm. Rạch dọc mặt xung quanh rồi trải ra. Cạnh còn lại của hình chữ nhật dài bao nhiêu?', 'A cylinder has r = 2 cm, h = 5 cm. Slit its side from top to bottom and lay it flat. How long is the other side of the rectangle?'),
      why: b('Cạnh đó vốn cuộn đúng một vòng quanh đáy, nên bằng chu vi đáy 2π · 2 = 4π cm.', 'That side was wrapped exactly once around the base, so it is the circumference, 2π · 2 = 4π cm.') },
    { kind: 'cone', r: 3, l: 9, u: 11, tag: 'l', answer: 2, options: [cm('3'), b('≈ 8,5 cm', '≈ 8.5 cm'), cm('9')],
      ask: b('Hình nón có r = 3 cm, đường sinh l = 9 cm. Rạch theo một đường sinh rồi trải ra thành hình quạt. Bán kính hình quạt là bao nhiêu?', 'A cone has r = 3 cm and slant height l = 9 cm. Slit it along a slant line and open it into a sector. What is the radius of the sector?'),
      why: b('Hai mép quạt chính là đường vừa rạch, nên bán kính quạt bằng đường sinh, 9 cm.', 'The two straight edges of the sector are the line you slit, so its radius is the slant height, 9 cm.') },
    { kind: 'cone', r: 4, l: 10, u: 10, tag: 'arc', answer: 2, options: [cm('4π'), cm('20π'), cm('8π')],
      ask: b('Hình nón có r = 4 cm, l = 10 cm. Trải ra thành hình quạt thì cung của quạt dài bao nhiêu?', 'A cone has r = 4 cm, l = 10 cm. When it is opened into a sector, how long is the arc?'),
      why: b('Cung của quạt vốn là đường tròn đáy, nên dài 2π · 4 = 8π cm.', 'The arc of the sector used to be the base circle, so it is 2π · 4 = 8π cm long.') },
    { kind: 'cone', r: 2, l: 6, u: 16, tag: 'deg', answer: 1, options: [deg(60), deg(120), deg(180)],
      ask: b('Hình nón có r = 2 cm, l = 6 cm. Trải ra thì góc của hình quạt là bao nhiêu độ?', 'A cone has r = 2 cm, l = 6 cm. When it is opened, what is the angle of the sector?'),
      why: b('Cung quạt dài 2π · 2, cả đường tròn bán kính 6 cm dài 2π · 6. Quạt chiếm 2/6 đường tròn, tức là 360° · 2/6 = 120°.', 'The arc is 2π · 2 long and a full circle of radius 6 cm is 2π · 6. The sector is 2/6 of the circle: 360° · 2/6 = 120°.') },
    { kind: 'roll', r: 6, l: 12, u: 7.5, answer: 1, options: [cm('12'), cm('6'), cm('3')],
      ask: b('Làm ngược lại. Cuộn nửa hình tròn bán kính 12 cm thành hình nón. Bán kính đáy hình nón là bao nhiêu?', 'Now the other way round. Roll a half disc of radius 12 cm into a cone. What is the radius of its base?'),
      why: b('Cung nửa đường tròn dài 12π cm và cuộn thành đường tròn đáy. Từ 2πr = 12π suy ra r = 6 cm.', 'The half circle is 12π cm long and becomes the base circle. From 2πr = 12π we get r = 6 cm.') },
    { kind: 'pair', r: 2, R: 5, l: 10, u: 9, answer: 0, options: [b('Lớn hơn', 'Larger'), b('Nhỏ hơn', 'Smaller'), b('Không đổi', 'The same')],
      ask: b('Hai hình nón có cùng đường sinh 10 cm. Hình bên phải có đáy rộng hơn. Khi trải ra, góc quạt của hình bên phải thế nào so với hình bên trái?', 'Two cones have the same slant height, 10 cm. The right one has a wider base. How does its sector angle compare with the left one’s?'),
      why: b('Góc quạt bằng 360° · r/l. Bên trái là 360° · 2/10 = 72°, bên phải là 360° · 5/10 = 180°.', 'The sector angle is 360° · r/l. On the left it is 360° · 2/10 = 72°, on the right 360° · 5/10 = 180°.') }
  ];
  SPINS[0].options[1].en = 'r = 1.5 cm, h = 5 cm'; SPINS[1].options[2].en = 'r = 2.5 cm, h = 3 cm';
  var NEED = 4;
  var GAMES = { spin: { cases: SPINS, task: 'change-r', name: b('Quay hình', 'Spin it') }, net: { cases: NETS, task: 'change-h', name: b('Trải phẳng', 'Lay it flat') } };

  var AGAIN = b(' Con làm đúng một câu mới rồi mới quay lại câu này.', ' Get a new case right before coming back to this one.');
  var REOPEN = b(' Con được thử lại các câu còn lại.', ' You can try the remaining cases again.');
  var FREED = b(' Câu làm sai lúc trước đã mở lại.', ' The case you missed is open again.');
  function join() { return Array.prototype.reduce.call(arguments, function (a, c) { return c ? b(a.vi + c.vi, a.en + c.en) : a; }, b('', '')); }

  function mount(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg;
    KL.ui.addStyle('m9-cylinder-cone-w', '.m9cc .kl-svg{max-width:460px;display:block;margin:.6rem auto}.m9cc .wk-seg button{min-height:46px;min-width:48px}.m9cc .wk-group{margin-top:.6rem}');
    var st = { mode: 'spin', at: { spin: 0, net: 0 }, seen: {}, pick: {}, note: {} }, book = {};
    ['spin', 'net'].forEach(function (g) { book[g] = marks(GAMES[g].cases.map(function (_, i) { return String(i); })); });
    var redraw = [], wrap = h('div.m9cc');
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

    wrap.appendChild(seg('mode', b('Con chọn trò nào?', 'Which game?'), ['spin', 'net'], function (v) { return { pressed: st.mode === v, label: GAMES[v].name }; }, function (v) { st.mode = v; }));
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
    wrap.appendChild(seg('pick', b('Con đoán', 'Your guess'), [0, 1, 2], function (i) { return { pressed: st.pick[st.mode] === i, label: now().options[i] }; }, guess));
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
    var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#166534', RED = '#b91c1c', BG = '<rect width="400" height="232" rx="16" fill="#f8fafc"/>', FLAT = 0.26;
    function f(v) { return Math.round(v * 100) / 100; }
    function lab(x, y, s, fill, anchor) { return S.t(f(x), f(y), s, s, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
    function line(p, q, color, w, extra) { return '<line x1="' + f(p[0]) + '" y1="' + f(p[1]) + '" x2="' + f(q[0]) + '" y2="' + f(q[1]) + '" stroke="' + color + '" stroke-width="' + w + '"' + (extra || '') + '/>'; }
    function poly(p, cls, fill, stroke) { return '<polygon class="' + cls + '" points="' + p.map(function (a) { return f(a[0]) + ',' + f(a[1]); }).join(' ') + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3" stroke-linejoin="round"/>'; }
    var DASH = ' stroke-dasharray="6 5"';
    function arc(cx, cy, r, s, color) { var p = []; for (var i = 0; i <= 24; i++) p.push(f(cx + r * Math.cos(Math.PI * i / 24)) + ',' + f(cy + s * FLAT * r * Math.sin(Math.PI * i / 24))); return '<polyline points="' + p.join(' ') + '" fill="none" stroke="' + color + '" stroke-width="2.5"' + (s < 0 ? DASH : '') + '/>'; }
    function disc(cx, cy, r, fill, stroke) { return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(r) + '" ry="' + f(FLAT * r) + '" fill="' + fill + '" stroke="' + (stroke || 'none') + '" stroke-width="2.5"/>'; }
    function tube(cx, y, r, H) {
      return disc(cx, y, r, '#dbeafe') + '<rect class="cyl" x="' + f(cx - r) + '" y="' + f(y - H) + '" width="' + f(2 * r) + '" height="' + f(H) + '" fill="#dbeafe"/>' + arc(cx, y, r, 1, BLUE) + arc(cx, y, r, -1, BLUE) +
        line([cx - r, y - H], [cx - r, y], BLUE, 2.5) + line([cx + r, y - H], [cx + r, y], BLUE, 2.5) + disc(cx, y - H, r, '#eff6ff', BLUE);
    }
    /** Cone with top (cx, y − H); s = −1 points down. The outline touches the base ellipse. */
    function horn(cx, y, r, H, s) {
      var ry = FLAT * r, ty = y - s * ry * ry / H, tx = r * Math.sqrt(1 - ry * ry / (H * H)), top = [cx, y - s * H];
      return disc(cx, y, r, '#dcfce7') + '<polygon class="cone" points="' + [top, [cx + r, y], [cx - r, y]].map(function (p) { return f(p[0]) + ',' + f(p[1]); }).join(' ') + '" fill="#dcfce7"/>' +
        arc(cx, y, r, 1, GREEN) + arc(cx, y, r, -1, GREEN) + line(top, [cx - tx, ty], GREEN, 2.5) + line(top, [cx + tx, ty], GREEN, 2.5);
    }
    /** Sector with its corner at (cx, y), opening downwards. */
    function sector(cx, y, l, a) {
      var t = a * Math.PI / 360, x = l * Math.sin(t), d = l * Math.cos(t);
      return '<path class="net" d="M' + f(cx) + ',' + f(y) + ' L' + f(cx - x) + ',' + f(y + d) + ' A' + f(l) + ',' + f(l) + ' 0 ' + (a > 180 ? 1 : 0) + ' 0 ' + f(cx + x) + ',' + f(y + d) + ' Z" fill="#fef3c7" stroke="#92400e" stroke-width="3"/>';
    }
    function drawSpin() {
      var c = SPINS[st.at.spin], u = c.u, w = c.w * u, t = c.t * u, y = 178, x = c.shape === 'mid' ? 76 : 78, top = y - t, out = BG, G = 276, fill = '#fde68a', edge = '#92400e';
      if (c.shape === 'rect') out += poly([[x, y], [x + w, y], [x + w, top], [x, top]], 'flat', fill, edge) + lab(x + w / 2, y + 28, c.w + ' cm') + lab(x - 10, y - t / 2 + 8, c.t + ' cm', INK, 'end');
      if (c.shape === 'mid') out += poly([[x - w / 2, y], [x + w / 2, y], [x + w / 2, top], [x - w / 2, top]], 'flat', fill, edge) + lab(x + 40, y + 28, c.w + ' cm') + lab(x + w / 2 + 10, y - t / 2 + 8, c.t + ' cm', INK, 'start');
      if (c.shape === 'tri') out += poly([[x, y], [x + w, y], [x, top]], 'flat', fill, edge) + '<path d="M' + x + ',' + (y - 12) + ' H' + (x + 12) + ' V' + y + '" fill="none" stroke="' + INK + '" stroke-width="2"/>' + lab(x + w / 2, y + 28, c.w + ' cm') + lab(x - 10, y - t / 2 + 8, c.t + ' cm', INK, 'end');
      if (c.shape === 'hyp') { // legs 3 and 4, hypotenuse 5 on the axis; the corner is 2.4 from it, 1.8 above the foot
        var k = [x + w, y - 1.8 * u];
        out += poly([[x, y], k, [x, top]], 'flat', fill, edge) + '<path d="M' + f(k[0] - 9.6) + ',' + f(k[1] - 7.2) + ' L' + f(k[0] - 16.8) + ',' + f(k[1] + 2.4) + ' L' + f(k[0] - 7.2) + ',' + f(k[1] + 9.6) + '" fill="none" stroke="' + INK + '" stroke-width="2"/>';
      }
      out += line([x, top - 26], [x, y + (c.shape === 'mid' || c.shape === 'hyp' ? 24 : 6)], RED, 3, ' stroke-dasharray="9 6"') + '<path d="M' + (x - 16) + ',' + (top - 20) + ' A17,17 0 0 0 ' + (x + 16) + ',' + (top - 20) + '" fill="none" stroke="' + RED + '" stroke-width="3"/><path d="M' + (x + 7) + ',' + (top - 21) + ' L' + (x + 17) + ',' + (top - 23) + ' L' + (x + 18) + ',' + (top - 12) + '" fill="none" stroke="' + RED + '" stroke-width="3"/>';
      if (!st.seen.spin) return out + lab(G, 128, '?', '#64748b');
      var R = c.r * u, H = c.h * u;
      if (c.solid === 'cyl') out += tube(G, y, R, H);
      if (c.solid === 'cone') out += horn(G, y, R, H, 1);
      if (c.solid === 'two') out += horn(G, y - 1.8 * u, R, 1.8 * u, -1) + horn(G, y - 1.8 * u, R, 3.2 * u, 1);
      if (c.solid !== 'two') out += line([G, y - H], [G, y], INK, 2, DASH) + line([G, y], [G + R, y], INK, 2, DASH) + lab(G, 222, c.slant ? 'l = ' + c.slant + ' cm' : 'r = ' + c.r + ', h = ' + c.h);
      return out;
    }
    function drawNet() {
      var c = NETS[st.at.net], u = c.u, seen = st.seen.net, out = BG, y = 168, H, A;
      if (c.kind === 'cyl') {
        out += tube(80, y, c.r * u, c.h * u) + line([80, y - c.h * u], [80 + c.r * u, y - c.h * u], INK, 2) + lab(80, 214, 'r = ' + c.r + ' cm') + lab(80 - c.r * u - 9, y - c.h * u / 2 + 8, '' + c.h, INK, 'end');
        if (!seen) return out + lab(280, 140, '?', '#64748b');
        var W = 2 * Math.PI * c.r * u;
        return out + '<rect class="net" x="' + f(280 - W / 2) + '" y="' + f(y - c.h * u) + '" width="' + f(W) + '" height="' + f(c.h * u) + '" fill="#fef3c7" stroke="#92400e" stroke-width="3"/>' + lab(280, 214, '4π cm');
      }
      if (c.kind === 'pair') {
        if (seen) return out + sector(96, 60, c.l * u, sectorAngle(c.r, c.l)) + sector(274, 60, c.l * u, sectorAngle(c.R, c.l)) + lab(96, 206, sectorAngle(c.r, c.l) + '°') + lab(274, 206, sectorAngle(c.R, c.l) + '°');
        return out + [[110, c.r], [270, c.R]].map(function (p) { return horn(p[0], y, p[1] * u, Math.sqrt(c.l * c.l - p[1] * p[1]) * u, 1) + lab(p[0], 216, 'r = ' + p[1] + ' cm'); }).join('');
      }
      H = Math.sqrt(c.l * c.l - c.r * c.r) * u; A = sectorAngle(c.r, c.l);
      if (c.kind === 'roll') {
        out += sector(112, 70, c.l * u, A) + lab(112, 54, c.l + ' cm') + line([112, 70], [112 + c.l * u, 70], RED, 4);
        return out + (seen ? S.arrow(214, 110, 248, 110) + horn(318, y, c.r * u, H, 1) + line([318, y], [318 + c.r * u, y], INK, 2.5) + lab(318, 214, 'r = ' + c.r + ' cm') : lab(318, 128, '?', '#64748b'));
      }
      out += horn(70, y, c.r * u, H, 1) + line([70, y], [70 + c.r * u, y], INK, 2, DASH) + lab(70, 214, 'r = ' + c.r + ' cm') + lab(70 + c.r * u / 2 + 14, y - H / 2 - 6, '' + c.l, GREEN, 'start');
      if (!seen) return out + lab(280, 128, '?', '#64748b');
      var top = 40, t = A * Math.PI / 360;
      out += sector(276, top, c.l * u, A);
      if (c.tag === 'l') out += lab(276 - c.l * u * Math.sin(t) / 2 - 14, top + c.l * u * Math.cos(t) / 2 - 2, c.l + '', INK, 'end');
      if (c.tag === 'arc') out += lab(276, top + c.l * u + 32, '8π cm');
      if (c.tag === 'deg') out += lab(276, top + 52, A + '°');
      return out;
    }

    function render() {
      var g = st.mode, B = book[g];
      redraw.forEach(function (fn) { fn(); });
      pic.innerHTML = g === 'spin' ? drawSpin() : drawNet();
      clear(ask).appendChild(bi(now().ask));
      clear(msg).appendChild(bi(st.note[g] || b('Con đoán đi rồi hình sẽ cho biết. Đã đúng ' + B.count() + ' câu.', 'Make a guess and the picture will show you. Right so far: ' + B.count() + '.')));
    }
    render();
  }

  mount.model = { cylinder: cylinder, cone: cone, sectorAngle: sectorAngle, marks: marks, SPINS: SPINS, NETS: NETS, GAMES: GAMES, NEED: NEED };
  KL.registerWidget('m9-cylinder-cone/spin-shape', mount);
})(typeof window !== 'undefined' ? window : globalThis);
