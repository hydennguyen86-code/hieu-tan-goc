/* [Gemini] s2-bones-muscles widgets (grade 2, TN&XH 2 · Con người và sức khoẻ).
 * "s2-bones-muscles/arm": two tabs (one task per screen, buttons built once so focus is preserved).
 *   1. Gập tay (Bend arm): tap "Gập tay" / "Duỗi tay" to flex/extend elbow in steps; upper arm and forearm bone lengths
 *      stay constant, bending only at the elbow joint while the front muscle shortens and bulges -> completes 'bend-arm'.
 *   2. Đoán khớp (Joint guess): predict whether a stiff arm without an elbow joint can bring cake to the mouth
 *      (no pre-selected guess), then tap "Xem thử" -> completes 'guess-joint'.
 * Opens with an instruction visible in the aria-live region (no auto-speech on load); every click calls KL.speak.say.
 * Resilient to any click order, including extra clicks after tasks finish.
 * Pure model exposed at KL.widgets['s2-bones-muscles/arm'].model.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var model = {
    W: 400,
    H: 224,
    SHOULDER: { x: 86, y: 146 },
    L1: 96,
    L2: 88,
    STEPS: [0, 35, 70, 105],
    elbow: function (angle) {
      void angle;
      return { x: model.SHOULDER.x + model.L1, y: model.SHOULDER.y };
    },
    hand: function (angle) {
      var e = model.elbow(angle);
      var rad = (Number(angle) || 0) * Math.PI / 180;
      return {
        x: Number((e.x + model.L2 * Math.cos(rad)).toFixed(2)),
        y: Number((e.y - model.L2 * Math.sin(rad)).toFixed(2))
      };
    },
    muscle: function (angle) {
      var a = Math.max(0, Math.min(105, Number(angle) || 0));
      var t = a / 105;
      return {
        thick: Number((16 + t * 28).toFixed(2)),
        len: Number((76 - t * 18).toFixed(2))
      };
    },
    canReachMouth: function (hasJoint) {
      return Boolean(hasJoint);
    }
  };

  function armSvg(angle) {
    var T = KL.svg.t;
    var sh = model.SHOULDER, el = model.elbow(angle), hd = model.hand(angle), mu = model.muscle(angle);
    var mx = (sh.x + el.x) / 2, my = sh.y - 22;
    var halfLen = mu.len / 2;
    var out = '<rect width="400" height="224" rx="14" fill="#f8fafc"/>';
    // Simple neutral shoulder torso edge
    out += '<rect x="18" y="88" width="66" height="122" rx="16" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="2.5"/>';
    // Front muscle (biceps) lens above upper arm bone
    var mPath = 'M' + (mx - halfLen).toFixed(1) + ',' + my +
      ' Q' + mx.toFixed(1) + ',' + (my - mu.thick).toFixed(1) + ' ' + (mx + halfLen).toFixed(1) + ',' + my +
      ' Q' + mx.toFixed(1) + ',' + (my + mu.thick * 0.55).toFixed(1) + ' ' + (mx - halfLen).toFixed(1) + ',' + my + ' Z';
    out += '<g class="obj-muscle" data-thick="' + mu.thick + '" data-len="' + mu.len + '">' +
      '<path d="' + mPath + '" fill="#fb7185" stroke="#9f1239" stroke-width="2.5"/></g>';
    // Upper arm bone (constant L1)
    out += '<g class="obj-bone-1"><line x1="' + sh.x + '" y1="' + sh.y + '" x2="' + el.x + '" y2="' + el.y + '" stroke="#cbd5e1" stroke-width="18" stroke-linecap="round"/>' +
      '<line x1="' + sh.x + '" y1="' + sh.y + '" x2="' + el.x + '" y2="' + el.y + '" stroke="#475569" stroke-width="3" stroke-linecap="round"/></g>';
    // Forearm bone (constant L2)
    out += '<g class="obj-bone-2"><line x1="' + el.x + '" y1="' + el.y + '" x2="' + hd.x + '" y2="' + hd.y + '" stroke="#cbd5e1" stroke-width="16" stroke-linecap="round"/>' +
      '<line x1="' + el.x + '" y1="' + el.y + '" x2="' + hd.x + '" y2="' + hd.y + '" stroke="#475569" stroke-width="3" stroke-linecap="round"/></g>';
    // Tendons: the muscle is tied to the shoulder and to the forearm just past the elbow, so it can pull
    var ang = angle * Math.PI / 180, tx = el.x + 24 * Math.cos(ang), ty = el.y - 24 * Math.sin(ang);
    out += '<path class="obj-tendon" d="M' + sh.x + ',' + (sh.y - 8) + ' L' + (mx - halfLen).toFixed(1) + ',' + my + ' M' + (mx + halfLen).toFixed(1) + ',' + my + ' L' + tx.toFixed(1) + ',' + ty.toFixed(1) + '" fill="none" stroke="#9f1239" stroke-width="4" stroke-linecap="round"/>';
    // Shoulder & Elbow joints
    out += '<circle cx="' + sh.x + '" cy="' + sh.y + '" r="10" fill="#fde68a" stroke="#b45309" stroke-width="2.5"/>';
    out += '<g class="obj-joint"><circle cx="' + el.x + '" cy="' + el.y + '" r="12" fill="#f59e0b" stroke="#78350f" stroke-width="3"/></g>';
    // Hand
    out += '<circle class="obj-hand" cx="' + hd.x + '" cy="' + hd.y + '" r="11" fill="#fed7aa" stroke="#9a3412" stroke-width="2.5"/>';
    // Labels (>= 24pt, clear vertical room for bilingual stacked lines)
    out += T(96, 48, 'Cơ', 'Muscle', { size: 24, weight: 800, fill: '#9f1239' });
    out += T(206, 188, 'Khớp khuỷu', 'Elbow joint', { size: 24, weight: 800, fill: '#78350f' });
    return out;
  }

  function guessSvg(tested) {
    var T = KL.svg.t;
    var out = '<rect width="400" height="224" rx="14" fill="#f8fafc"/>';
    // Neutral child head & shirt on left
    out += '<circle cx="88" cy="108" r="24" fill="#fed7aa" stroke="#9a3412" stroke-width="2.5"/>';
    out += '<path d="M82,85 Q58,88 65,116 Q70,98 98,87 Z" fill="#1e293b"/>';
    out += '<circle cx="96" cy="104" r="3" fill="#1e293b"/><path d="M98,116 Q104,119 109,116" stroke="#9a3412" stroke-width="2.5" fill="none"/>';
    out += '<rect x="58" y="134" width="60" height="76" rx="14" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="2.5"/>';
    // Stiff straight arm (no elbow joint) holding a piece of cake far away
    out += '<line x1="114" y1="158" x2="294" y2="158" stroke="#cbd5e1" stroke-width="18" stroke-linecap="round"/>';
    out += '<line x1="114" y1="158" x2="294" y2="158" stroke="#475569" stroke-width="3" stroke-linecap="round"/>';
    out += '<circle cx="300" cy="158" r="11" fill="#fed7aa" stroke="#9a3412" stroke-width="2.5"/>';
    // Small cake in hand
    out += '<rect x="310" y="142" width="32" height="22" rx="4" fill="#fde047" stroke="#a16207" stroke-width="2.5"/>';
    out += '<circle cx="326" cy="138" r="5" fill="#ef4444"/>';
    if (tested) {
      out += '<path d="M294,132 Q210,82 128,108" fill="none" stroke="#b91c1c" stroke-width="3.5" stroke-dasharray="6 5"/>';
      out += T(200, 32, 'Không khớp: không gập được', 'No joint: cannot bend', { size: 24, weight: 800, fill: '#b91c1c' });
    } else {
      out += T(200, 32, 'Tay thẳng không có khớp', 'Straight arm, no joint', { size: 24, weight: 800, fill: '#1e293b' });
    }
    return out;
  }

  function armWidget(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, S = KL.svg;
    KL.ui.addStyle('s2-bones-muscles', '.bm{display:flex;flex-direction:column;gap:.7rem}.bm svg{width:100%;height:auto;display:block}' +
      '.bm-row{display:flex;flex-wrap:wrap;gap:.5rem;justify-content:center;align-items:center}.bm .wk-btn{min-height:56px;min-width:56px;font-size:1.05rem;font-weight:800;padding:.5rem .9rem}' +
      '.bm .wk-btn[aria-pressed="true"]{background:var(--primary);color:#fff;border-color:var(--primary)}');

    var st = { tab: 'arm', step: 0, guess: null, tested: false };
    var wrap = h('div.bm');
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'bm-msg' });
    function show(x, speakNow) {
      KL.ui.clear(msg).appendChild(bi(x));
      if (speakNow && KL.speak && KL.speak.say) KL.speak.say(x);
    }

    var svg = S.create(model.W, model.H, { alt: { vi: 'Mô phỏng xương, khớp khuỷu và cơ cánh tay', en: 'Arm bones, elbow joint and muscle model' } });
    svg.setAttribute('data-role', 'bm-board');

    function btn(label, role, fn) {
      var b = h('button.wk-btn', { type: 'button', 'data-role': role, onclick: fn }, bi(label));
      return b;
    }

    var tabArm = btn({ vi: 'Gập tay', en: 'Bend arm' }, 'tab-arm', function () {
      st.tab = 'arm'; draw();
      show({ vi: 'Con bấm Gập tay và Duỗi tay để xem xương, khớp và cơ thay đổi nhé.', en: 'Tap Bend arm and Straighten to watch the bones, joint and muscle.' }, true);
    });
    var tabGuess = btn({ vi: 'Đoán khớp', en: 'Joint guess' }, 'tab-guess', function () {
      st.tab = 'guess'; draw();
      show({ vi: 'Đoán xem không có khớp khuỷu thì tay có đưa được bánh tới miệng không, rồi bấm Xem thử.', en: 'Guess if a stiff arm without an elbow joint can bring cake to the mouth, then tap Check.' }, true);
    });

    var bendBtn = btn({ vi: 'Gập tay', en: 'Bend arm' }, 'bend-arm', function () {
      if (st.step >= model.STEPS.length - 1) {
        draw();
        show({ vi: 'Cánh tay đã gập hết cỡ rồi. Xương giữ nguyên độ dài, còn cơ phồng to lên.', en: 'The arm is fully bent. The bones kept their length while the muscle bulged.' }, true);
        return;
      }
      st.step++;
      draw();
      if (st.step === model.STEPS.length - 1) {
        show({ vi: 'Hay lắm! Tay gập ở khớp khuỷu, xương không ngắn đi, còn cơ trước phồng lên.', en: 'Well done! The arm bends at the elbow; bones stay the same length and the muscle bulges.' }, true);
        ctx.done('bend-arm');
      } else {
        show({ vi: 'Cánh tay gập thêm một nấc ở khớp khuỷu, cơ bắt đầu phồng lên.', en: 'The arm bends another step at the elbow and the muscle starts to bulge.' }, true);
      }
    });
    var straightBtn = btn({ vi: 'Duỗi tay', en: 'Straighten' }, 'straight-arm', function () {
      if (st.step <= 0) {
        draw();
        show({ vi: 'Cánh tay đã duỗi thẳng rồi. Con bấm Gập tay để xem cơ co lại nhé.', en: 'The arm is already straight. Tap Bend arm to see the muscle shorten.' }, true);
        return;
      }
      st.step--;
      draw();
      show({ vi: 'Cánh tay duỗi ra, cơ trước dài ra và xẹp xuống.', en: 'The arm straightens and the front muscle stretches flat again.' }, true);
    });

    var guessYes = btn({ vi: 'Đưa được', en: 'Yes, it can' }, 'guess-yes', function () {
      st.guess = 'yes'; st.tested = false; draw();
      show({ vi: 'Con đoán là đưa được. Bấm Xem thử để kiểm tra nhé.', en: 'You guessed yes. Tap Check to test it.' }, true);
    });
    var guessNo = btn({ vi: 'Không được', en: 'No, it cannot' }, 'guess-no', function () {
      st.guess = 'no'; st.tested = false; draw();
      show({ vi: 'Con đoán là không được. Bấm Xem thử để kiểm tra nhé.', en: 'You guessed no. Tap Check to test it.' }, true);
    });
    var testBtn = btn({ vi: 'Xem thử', en: 'Check' }, 'test-joint', function () {
      if (!st.guess) {
        show({ vi: 'Con chọn Đưa được hoặc Không được trước rồi mới bấm Xem thử nhé.', en: 'Pick Yes or No first, then tap Check.' }, true);
        return;
      }
      st.tested = true; draw();
      if (st.guess === 'no') {
        show({ vi: 'Đúng rồi! Không có khớp khuỷu thì cánh tay cứng thẳng, không đưa bánh tới miệng được.', en: 'Right! Without an elbow joint the stiff arm cannot bend to reach the mouth.' }, true);
      } else {
        show({ vi: 'Xem hình nhé: xương cứng nên không có khớp khuỷu thì tay không gập lại để đưa bánh tới miệng được.', en: 'Look: bones are hard, so without an elbow joint the arm cannot bend to reach the mouth.' }, true);
      }
      ctx.done('guess-joint');
    });

    var armRow = h('div.bm-row', null, [bendBtn, straightBtn]);
    var guessRow = h('div.bm-row', null, [guessYes, guessNo, testBtn]);

    function draw() {
      if (st.tab === 'arm') {
        var angle = model.STEPS[st.step];
        svg.innerHTML = armSvg(angle);
        svg.setAttribute('data-angle', String(angle));
      } else {
        svg.innerHTML = guessSvg(st.tested);
        svg.setAttribute('data-tested', st.tested ? '1' : '0');
      }
      tabArm.setAttribute('aria-pressed', st.tab === 'arm' ? 'true' : 'false');
      tabGuess.setAttribute('aria-pressed', st.tab === 'guess' ? 'true' : 'false');
      guessYes.setAttribute('aria-pressed', st.guess === 'yes' ? 'true' : 'false');
      guessNo.setAttribute('aria-pressed', st.guess === 'no' ? 'true' : 'false');
      armRow.hidden = st.tab !== 'arm';
      guessRow.hidden = st.tab !== 'guess';
    }

    wrap.appendChild(h('div.bm-row', null, [tabArm, tabGuess]));
    wrap.appendChild(svg);
    wrap.appendChild(armRow);
    wrap.appendChild(guessRow);
    wrap.appendChild(msg);
    host.appendChild(wrap);
    draw();
    show({ vi: 'Con bấm Gập tay và Duỗi tay để xem xương, khớp và cơ thay đổi nhé.', en: 'Tap Bend arm and Straighten to watch the bones, joint and muscle.' }, false);
    return { destroy: function () {} };
  }

  armWidget.model = model;
  KL.registerWidget('s2-bones-muscles/arm', armWidget);
})(typeof window !== 'undefined' ? window : globalThis);
