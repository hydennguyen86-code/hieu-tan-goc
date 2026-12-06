/* [Opus] s1-senses widgets (grade 1, docs/LOP1-LOP2.md §3.5).
 * "dark-room": a room with a light switch and a torch. Light off: nothing can be seen. The torch lights a circle;
 * only what is inside the circle shows. Second view: a drum with rice grains; a soft tap makes them hop a little,
 * a strong tap makes them jump high: the drum skin shakes (vibrates) and that makes the sound.
 * Idea from CK-12 1st Grade for Utah SEEd, 1.3.1 Sound Vibrations and 1.3.2 Effects of Light (CC BY-NC; ideas only).
 * Pure model: KL.widgets['s1-senses/dark-room'].model (tests/s1-senses.test.js).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var model = {
    W: 400, H: 260, TORCH_R: 62,
    OBJECTS: [
      { id: 'bear', x: 90, y: 170, r: 36, vi: 'con gấu bông', en: 'the teddy bear' },
      { id: 'book', x: 205, y: 196, r: 26, vi: 'quyển sách', en: 'the book' },
      { id: 'ball', x: 320, y: 176, r: 28, vi: 'quả bóng', en: 'the ball' }
    ],
    AIMS: { left: 90, mid: 205, right: 320 },
    /** Which objects can be seen: all with the light on; in the dark only those whose centre is inside the torch circle. */
    visible: function (lightOn, torch) {
      return model.OBJECTS.filter(function (o) {
        if (lightOn) return true;
        if (!torch) return false;
        var dx = o.x - torch.x, dy = o.y - torch.y;
        return Math.sqrt(dx * dx + dy * dy) <= model.TORCH_R;
      }).map(function (o) { return o.id; });
    },
    /** Height (px) the rice grains jump: no tap 0, soft tap small, strong tap high. A harder tap shakes the skin more. */
    bounce: function (strength) { return strength === 'strong' ? 40 : strength === 'soft' ? 10 : 0; },
    /** Sound only while the skin shakes: no shaking, no sound. */
    sound: function (strength) { return strength === 'strong' ? 'loud' : strength === 'soft' ? 'quiet' : 'none' }
  };

  function bear(o) {
    var x = o.x, y = o.y;
    return '<g class="dr-obj" data-obj="bear"><circle cx="' + (x - 22) + '" cy="' + (y - 34) + '" r="12" fill="#b45309"/><circle cx="' + (x + 22) + '" cy="' + (y - 34) + '" r="12" fill="#b45309"/>' +
      '<circle cx="' + x + '" cy="' + (y - 14) + '" r="26" fill="#d97706" stroke="#78350f" stroke-width="3"/><ellipse cx="' + x + '" cy="' + (y + 26) + '" rx="30" ry="26" fill="#d97706" stroke="#78350f" stroke-width="3"/>' +
      '<circle cx="' + (x - 9) + '" cy="' + (y - 20) + '" r="3.5" fill="#1e293b"/><circle cx="' + (x + 9) + '" cy="' + (y - 20) + '" r="3.5" fill="#1e293b"/><ellipse cx="' + x + '" cy="' + (y - 7) + '" rx="8" ry="6" fill="#fde68a"/></g>';
  }
  function book(o) {
    return '<g class="dr-obj" data-obj="book"><rect x="' + (o.x - 30) + '" y="' + (o.y - 22) + '" width="60" height="44" rx="4" fill="#2563eb" stroke="#1e3a8a" stroke-width="3"/>' +
      '<rect x="' + (o.x - 24) + '" y="' + (o.y - 15) + '" width="48" height="8" rx="2" fill="#bfdbfe"/></g>';
  }
  function ball(o) {
    return '<g class="dr-obj" data-obj="ball"><circle cx="' + o.x + '" cy="' + o.y + '" r="' + o.r + '" fill="#ef4444" stroke="#7f1d1d" stroke-width="3"/>' +
      '<path d="M' + (o.x - o.r) + ',' + o.y + ' Q' + o.x + ',' + (o.y - 18) + ' ' + (o.x + o.r) + ',' + o.y + '" stroke="#fff" stroke-width="5" fill="none"/></g>';
  }
  var DRAW = { bear: bear, book: book, ball: ball };

  function darkRoom(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, S = KL.svg;
    KL.ui.addStyle('s1-senses', '.dr{display:flex;flex-direction:column;gap:.7rem}.dr-views,.dr-row{display:grid;grid-template-columns:1fr 1fr;gap:.6rem}' +
      '.dr-aims{display:grid;grid-template-columns:1fr 1fr 1fr;gap:.6rem}.dr .wk-btn{min-height:56px;font-size:1.05rem;font-weight:800}' +
      '.dr .wk-btn[aria-pressed="true"]{background:var(--primary);color:#fff;border-color:var(--primary)}.dr svg{width:100%;height:auto;display:block;touch-action:manipulation}' +
      '.dr-pane[hidden],.dr-aims[hidden]{display:none}');
    var st = { view: 'room', light: true, torch: null, hits: 0 };
    var wrap = h('div.dr'), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'dr-msg' });
    function say(b) { KL.ui.clear(msg).appendChild(bi(b)); if (KL.speak) KL.speak.say(b); }

    var vRoom = h('button.wk-btn', { type: 'button', 'data-role': 'view-room' }, bi({ vi: 'Phòng tối', en: 'Dark room' }));
    var vDrum = h('button.wk-btn', { type: 'button', 'data-role': 'view-drum' }, bi({ vi: 'Cái trống', en: 'The drum' }));
    vRoom.addEventListener('click', function () { st.view = 'room'; show(); });
    vDrum.addEventListener('click', function () { st.view = 'drum'; show(); });

    /* ----- room ----- */
    var roomPane = h('div.dr-pane');
    var svg = S.create(model.W, model.H, { alt: { vi: 'Căn phòng có gấu bông, quyển sách và quả bóng', en: 'A room with a teddy bear, a book and a ball' } });
    svg.setAttribute('data-role', 'dr-room');
    var lightBtn = h('button.wk-btn', { type: 'button', 'data-role': 'light' });
    var torchBtn = h('button.wk-btn', { type: 'button', 'data-role': 'torch' }, bi({ vi: 'Đèn pin', en: 'Torch' }));
    var aims = h('div.dr-aims', null, ['left', 'mid', 'right'].map(function (k) {
      var lab = { left: { vi: 'Soi trái', en: 'Shine left' }, mid: { vi: 'Soi giữa', en: 'Shine middle' }, right: { vi: 'Soi phải', en: 'Shine right' } }[k];
      var b = h('button.wk-btn', { type: 'button', 'data-role': 'aim-' + k }, bi(lab));
      b.addEventListener('click', function () { aim(model.AIMS[k], 180); });
      return b;
    }));
    roomPane.appendChild(svg);
    roomPane.appendChild(h('div.dr-row', null, [lightBtn, torchBtn]));
    roomPane.appendChild(aims);

    function drawRoom() {
      var seen = model.visible(st.light, st.torch), out = '';
      out += '<rect width="400" height="260" rx="16" fill="' + (st.light ? '#fef3c7' : '#0b1120') + '"/>';
      if (st.light) out += '<rect x="0" y="214" width="400" height="46" fill="#d6a77a"/><circle cx="200" cy="34" r="16" fill="#fde047" stroke="#a16207" stroke-width="3"/><line x1="200" y1="0" x2="200" y2="18" stroke="#475569" stroke-width="3"/>';
      if (!st.light && st.torch) out += '<circle data-role="beam" cx="' + st.torch.x + '" cy="' + st.torch.y + '" r="' + model.TORCH_R + '" fill="#fef9c3"/>';
      model.OBJECTS.forEach(function (o) { if (seen.indexOf(o.id) >= 0) out += DRAW[o.id](o); });
      svg.innerHTML = out;
      svg.setAttribute('data-seen', seen.join(','));
      KL.ui.clear(lightBtn).appendChild(bi(st.light ? { vi: 'Tắt đèn', en: 'Light off' } : { vi: 'Bật đèn', en: 'Light on' }));
      torchBtn.disabled = st.light;
      torchBtn.setAttribute('aria-pressed', st.torch ? 'true' : 'false');
      aims.hidden = st.light || !st.torch;
    }
    function aim(x, y) {
      if (st.light) return;
      st.torch = { x: Math.round(x), y: Math.round(y) };
      drawRoom();
      var seen = model.visible(false, st.torch);
      if (!seen.length) { say({ vi: 'Chỗ này không có gì.', en: 'Nothing here.' }); return; }
      var o = model.OBJECTS.filter(function (x0) { return x0.id === seen[0]; })[0];
      say({ vi: 'Đèn chiếu vào, con thấy ' + o.vi + '.', en: 'The light shines on it: you can see ' + o.en + '.' });
      if (seen.indexOf('ball') >= 0) ctx.done('torch');
    }
    lightBtn.addEventListener('click', function () {
      st.light = !st.light; st.torch = null;
      drawRoom();
      if (st.light) say({ vi: 'Bật đèn. Con thấy hết đồ vật.', en: 'Light on. You can see everything.' });
      else { say({ vi: 'Tối om. Con có thấy quả bóng không?', en: 'Pitch dark. Can you see the ball?' }); ctx.done('dark'); }
    });
    torchBtn.addEventListener('click', function () { if (!st.light) aim(model.AIMS.mid, 180); });
    svg.addEventListener('click', function (e) {
      if (st.light) return;
      var p = S.point(svg, e);
      aim(p.x, p.y);
    });

    /* ----- drum ----- */
    var drumPane = h('div.dr-pane');
    var dsvg = S.create(400, 260, { alt: { vi: 'Cái trống, trên mặt trống có hạt gạo', en: 'A drum with rice grains on its skin' } });
    dsvg.setAttribute('data-role', 'dr-drum');
    var soft = h('button.wk-btn', { type: 'button', 'data-role': 'hit-soft' }, bi({ vi: 'Gõ nhẹ', en: 'Tap softly' }));
    var strong = h('button.wk-btn', { type: 'button', 'data-role': 'hit-strong' }, bi({ vi: 'Gõ mạnh', en: 'Hit hard' }));
    drumPane.appendChild(dsvg);
    drumPane.appendChild(h('div.dr-row', null, [soft, strong]));
    var GRAINS = [150, 180, 205, 230, 255];
    function drawDrum(lift, shake) {
      var out = '<rect width="400" height="260" rx="16" fill="#f8fafc"/>' +
        '<path d="M110,120 L110,210 Q200,248 290,210 L290,120" fill="#dc2626" stroke="#7f1d1d" stroke-width="4"/>' +
        '<path d="M110,150 L290,190 M110,190 L290,150" stroke="#fde68a" stroke-width="4"/>' +
        '<ellipse data-role="skin" cx="200" cy="120" rx="90" ry="' + (24 + (shake || 0)) + '" fill="#fef3c7" stroke="#7f1d1d" stroke-width="4"/>';
      GRAINS.forEach(function (x, i) { out += '<ellipse class="dr-grain" cx="' + x + '" cy="' + (118 - (lift || 0) * (i % 2 ? 0.8 : 1)) + '" rx="6" ry="3.5" fill="#fff" stroke="#64748b" stroke-width="1.5"/>'; });
      if (shake) for (var k = 0; k < 3; k++) out += '<path d="M' + (304 + k * 16) + ',96 q10,24 0,48" stroke="#94a3b8" stroke-width="4" fill="none" stroke-linecap="round"/>';
      dsvg.innerHTML = out;
    }
    var stopAnim = null;
    function thump(loud) {
      if (!KL.store || !KL.store.soundOn(KL.store.active())) return;
      try {
        var AC = root.AudioContext || root.webkitAudioContext; if (!AC) return;
        var ac = thump.ac || (thump.ac = new AC()), o = ac.createOscillator(), g = ac.createGain(), t0 = ac.currentTime;
        o.frequency.setValueAtTime(110, t0); o.frequency.exponentialRampToValueAtTime(55, t0 + 0.25);
        g.gain.setValueAtTime(loud ? 0.5 : 0.12, t0); g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.3);
        o.connect(g); g.connect(ac.destination); o.start(t0); o.stop(t0 + 0.32);
      } catch (e) { /* no sound: the picture still shows it */ }
    }
    function hit(strength) {
      var top = model.bounce(strength);
      thump(strength === 'strong');
      dsvg.setAttribute('data-last', strength);
      if (stopAnim) stopAnim();
      if (S.reducedMotion()) { drawDrum(top, 4); root.setTimeout(function () { drawDrum(0, 0); }, 600); }
      else {
        var time = 0;
        stopAnim = S.animate(dsvg, function (dt) {
          time += dt;
          var k = Math.min(1, time / 0.6), lift = top * Math.sin(Math.PI * k), shake = (strength === 'strong' ? 6 : 2) * Math.sin(time * 60) * (1 - k);
          drawDrum(lift, Math.round(shake));
          if (k >= 1 && stopAnim) { stopAnim(); stopAnim = null; drawDrum(0, 0); }
        });
      }
      if (strength === 'strong') { say({ vi: 'Gõ mạnh thì mặt trống rung mạnh, hạt gạo nảy cao, tiếng kêu to.', en: 'Hit hard: the skin shakes a lot, the rice jumps high, the sound is loud.' }); ctx.done('drum'); }
      else say({ vi: 'Gõ nhẹ thì mặt trống rung ít, hạt gạo nảy thấp, tiếng kêu nhỏ.', en: 'Tap softly: the skin shakes a little, the rice hops low, the sound is quiet.' });
    }
    soft.addEventListener('click', function () { hit('soft'); });
    strong.addEventListener('click', function () { hit('strong'); });

    function show() {
      roomPane.hidden = st.view !== 'room'; drumPane.hidden = st.view !== 'drum';
      vRoom.setAttribute('aria-pressed', st.view === 'room' ? 'true' : 'false');
      vDrum.setAttribute('aria-pressed', st.view === 'drum' ? 'true' : 'false');
      KL.ui.clear(msg);
    }
    wrap.appendChild(h('div.dr-views', null, [vRoom, vDrum]));
    wrap.appendChild(roomPane); wrap.appendChild(drumPane); wrap.appendChild(msg);
    host.appendChild(wrap);
    drawRoom(); drawDrum(0, 0); show();
    return { destroy: function () { if (stopAnim) stopAnim(); } };
  }
  darkRoom.model = model;
  KL.registerWidget('s1-senses/dark-room', darkRoom);
})(typeof window !== 'undefined' ? window : globalThis);
