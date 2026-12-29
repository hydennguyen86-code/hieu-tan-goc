/* [Gemini] s2-breathing widgets (grade 2, TN&XH 2 · Con người và sức khoẻ).
 * "s2-breathing/lungs": two tabs (one task per screen, buttons built once so focus is preserved).
 *   1. Hít thở (Breathe): tap "Hít vào" and "Thở ra" at your own pace (no timer, no breath-holding, no forced pacing)
 *      to watch air travel nose <-> windpipe <-> two lungs while lungs expand and shrink -> completes 'watch-breath'.
 *   2. Đoán nhịp (Guess pace): predict whether friend Na breathes faster or slower after running compared to sitting
 *      (no pre-selected guess), then tap "Xem kết quả" -> completes 'guess-pace'.
 * Opens with an instruction visible in the aria-live region (no auto-speech on load); every click calls KL.speak.say.
 * Resilient to any click order, including extra clicks after tasks finish.
 * Pure model exposed at KL.widgets['s2-breathing/lungs'].model.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var model = {
    W: 400,
    H: 236,
    chest: function (state) {
      if (state === 'in') return { lungRx: 34, lungRy: 46, chestW: 166 };
      if (state === 'out') return { lungRx: 23, lungRy: 34, chestW: 124 };
      return { lungRx: 28, lungRy: 40, chestW: 144 };
    },
    path: function (state) {
      if (state === 'in') return ['nose', 'windpipe', 'lungs'];
      if (state === 'out') return ['lungs', 'windpipe', 'nose'];
      return [];
    },
    breaths: function (activity) {
      // Example counts for friend Na in this lesson (not a medical standard)
      if (activity === 'run') return 34;
      return 20;
    }
  };

  function lungsSvg(state) {
    var T = KL.svg.t;
    var c = model.chest(state);
    var out = '<rect width="400" height="236" rx="14" fill="#f8fafc"/>';
    // Simple neutral clothed torso & head
    out += '<circle cx="150" cy="46" r="22" fill="#fed7aa" stroke="#9a3412" stroke-width="2.5"/>';
    out += '<path d="M128,43 Q150,8 172,43 Q154,27 128,43 Z" fill="#1e293b"/><circle cx="142" cy="44" r="2.4" fill="#1e293b"/><circle cx="158" cy="44" r="2.4" fill="#1e293b"/><path d="M145,59 q5,3 10,0" fill="none" stroke="#9a3412" stroke-width="2"/>';
    out += '<circle cx="150" cy="50" r="3" fill="#9a3412"/>';
    out += '<rect class="obj-chest" x="' + (150 - c.chestW / 2) + '" y="74" width="' + c.chestW + '" height="142" rx="28" fill="#dbeafe" stroke="#1d4ed8" stroke-width="3"/>';
    // Windpipe
    out += '<rect x="144" y="62" width="12" height="58" rx="5" fill="#93c5fd" stroke="#1e40af" stroke-width="2"/>';
    // Two lungs inside chest
    out += '<g class="obj-lung"><ellipse cx="' + (145 - c.lungRx) + '" cy="144" rx="' + c.lungRx + '" ry="' + c.lungRy + '" fill="#fda4af" stroke="#be123c" stroke-width="3"/></g>';
    out += '<g class="obj-lung"><ellipse cx="' + (155 + c.lungRx) + '" cy="144" rx="' + c.lungRx + '" ry="' + c.lungRy + '" fill="#fda4af" stroke="#be123c" stroke-width="3"/></g>';
    // The windpipe splits in two, one branch into each lung
    [['#1e40af', 12], ['#93c5fd', 8]].forEach(function (p) {
      out += '<path d="M150,112 L' + (150 - c.lungRx * 0.9).toFixed(1) + ',140 M150,112 L' + (150 + c.lungRx * 0.9).toFixed(1) + ',140 M150,76 V112" fill="none" stroke="' + p[0] + '" stroke-width="' + p[1] + '" stroke-linecap="round"/>';
    });
    // Air direction arrows
    if (state === 'in') {
      out += '<path d="M150,70 V106" stroke="#15803d" stroke-width="5" stroke-linecap="round"/><polygon points="150,114 142,102 158,102" fill="#15803d"/>';
      out += T(310, 96, 'Hít vào', 'Breathe in', { size: 24, weight: 800, fill: '#15803d' });
      out += T(310, 162, 'Phổi nở ra', 'Lungs grow', { size: 24, weight: 800, fill: '#1e293b' });
    } else if (state === 'out') {
      out += '<path d="M150,110 V74" stroke="#b45309" stroke-width="5" stroke-linecap="round"/><polygon points="150,66 142,78 158,78" fill="#b45309"/>';
      out += T(310, 96, 'Thở ra', 'Breathe out', { size: 24, weight: 800, fill: '#b45309' });
      out += T(310, 162, 'Phổi nhỏ lại', 'Lungs shrink', { size: 24, weight: 800, fill: '#1e293b' });
    } else {
      out += T(310, 118, 'Hai lá phổi', 'Two lungs', { size: 24, weight: 800, fill: '#1e293b' });
    }
    return out;
  }

  function paceSvg(tested) {
    var T = KL.svg.t;
    var sit = model.breaths('sit'), run = model.breaths('run');
    var out = '<rect width="400" height="236" rx="14" fill="#f8fafc"/>';
    // Sitting bar & label
    out += T(106, 28, 'Ngồi yên', 'Sitting', { size: 24, weight: 800, fill: '#1e293b' });
    out += '<rect x="56" y="108" width="100" height="60" rx="10" fill="#93c5fd" stroke="#1d4ed8" stroke-width="3"/>';
    out += '<text x="106" y="146" text-anchor="middle" font-size="28" font-weight="800" fill="#1e3a8a">' + (tested ? sit : '?') + '</text>';
    // Running bar & label
    out += T(294, 28, 'Vừa chạy', 'After run', { size: 24, weight: 800, fill: '#1e293b' });
    if (tested) {
      out += '<rect x="244" y="66" width="100" height="102" rx="10" fill="#86efac" stroke="#15803d" stroke-width="3"/>';
      out += '<text x="294" y="128" text-anchor="middle" font-size="28" font-weight="800" fill="#14532d">' + run + '</text>';
    } else {
      out += '<rect x="244" y="108" width="100" height="60" rx="10" fill="#e2e8f0" stroke="#64748b" stroke-width="3" stroke-dasharray="6 4"/>';
      out += '<text x="294" y="146" text-anchor="middle" font-size="28" font-weight="800" fill="#475569">?</text>';
    }
    out += T(200, 200, 'Số nhịp thở mỗi phút', 'Breaths in one minute', { size: 24, weight: 700, fill: '#334155' });
    return out;
  }

  function lungsWidget(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, S = KL.svg;
    KL.ui.addStyle('s2-breathing', '.br{display:flex;flex-direction:column;gap:.7rem}.br svg{width:100%;height:auto;display:block}' +
      '.br-row{display:flex;flex-wrap:wrap;gap:.5rem;justify-content:center;align-items:center}.br .wk-btn{min-height:56px;min-width:56px;font-size:1.05rem;font-weight:800;padding:.5rem .9rem}' +
      '.br .wk-btn[aria-pressed="true"]{background:var(--primary);color:#fff;border-color:var(--primary)}');

    var st = { tab: 'lungs', phase: 'rest', didIn: false, didOut: false, guess: null, tested: false };
    var wrap = h('div.br');
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'br-msg' });
    function show(x, speakNow) {
      KL.ui.clear(msg).appendChild(bi(x));
      if (speakNow && KL.speak && KL.speak.say) KL.speak.say(x);
    }

    var svg = S.create(model.W, model.H, { alt: { vi: 'Mô phỏng đường đi của không khí và hai lá phổi', en: 'Air pathway and two lungs model' } });
    svg.setAttribute('data-role', 'br-board');

    function btn(label, role, fn) {
      return h('button.wk-btn', { type: 'button', 'data-role': role, onclick: fn }, bi(label));
    }

    var tabLungs = btn({ vi: 'Hít thở', en: 'Breathe' }, 'tab-lungs', function () {
      st.tab = 'lungs'; draw();
      show({ vi: 'Con bấm Hít vào và Thở ra để xem đường đi của không khí và hai lá phổi nhé.', en: 'Tap Breathe in and Breathe out to watch the air path and the two lungs.' }, true);
    });
    var tabPace = btn({ vi: 'Đoán nhịp', en: 'Guess pace' }, 'tab-pace', function () {
      st.tab = 'pace'; draw();
      show({ vi: 'Đoán xem sau khi chạy bạn Na thở nhanh hơn hay chậm hơn lúc ngồi, rồi bấm Xem kết quả.', en: 'Guess if Na breathes faster or slower after running than sitting, then tap Check.' }, true);
    });

    var inBtn = btn({ vi: 'Hít vào', en: 'Breathe in' }, 'btn-in', function () {
      st.phase = 'in'; st.didIn = true; draw();
      show({ vi: 'Hít vào: không khí qua mũi, khí quản vào hai lá phổi, lồng ngực phồng lên.', en: 'Breathe in: air goes through the nose and windpipe to both lungs as the chest expands.' }, true);
      if (st.didIn && st.didOut) ctx.done('watch-breath');
    });
    var outBtn = btn({ vi: 'Thở ra', en: 'Breathe out' }, 'btn-out', function () {
      st.phase = 'out'; st.didOut = true; draw();
      show({ vi: 'Thở ra: hai lá phổi nhỏ lại, không khí đi ngược qua khí quản ra mũi.', en: 'Breathe out: both lungs shrink and air flows back up the windpipe out of the nose.' }, true);
      if (st.didIn && st.didOut) ctx.done('watch-breath');
    });

    var guessFast = btn({ vi: 'Nhanh hơn', en: 'Faster' }, 'guess-faster', function () {
      st.guess = 'faster'; st.tested = false; draw();
      show({ vi: 'Con đoán bạn Na thở nhanh hơn. Bấm Xem kết quả để kiểm tra nhé.', en: 'You guessed faster. Tap Check to see the result.' }, true);
    });
    var guessSlow = btn({ vi: 'Chậm hơn', en: 'Slower' }, 'guess-slower', function () {
      st.guess = 'slower'; st.tested = false; draw();
      show({ vi: 'Con đoán bạn Na thở chậm hơn. Bấm Xem kết quả để kiểm tra nhé.', en: 'You guessed slower. Tap Check to see the result.' }, true);
    });
    var testPace = btn({ vi: 'Xem kết quả', en: 'Check' }, 'test-pace', function () {
      if (!st.guess) {
        show({ vi: 'Con chọn Nhanh hơn hoặc Chậm hơn trước rồi bấm Xem kết quả nhé.', en: 'Pick Faster or Slower first, then tap Check.' }, true);
        return;
      }
      st.tested = true; draw();
      if (st.guess === 'faster') {
        show({ vi: 'Đúng rồi! Mỗi phút, Na ngồi yên thở 20 nhịp, vừa chạy xong thở 34 nhịp.', en: 'Right! In one minute Na takes 20 breaths sitting still and 34 just after running.' }, true);
      } else {
        show({ vi: 'Xem hình nhé: mỗi phút Na ngồi yên thở 20 nhịp, vừa chạy xong thở 34 nhịp, tức là nhanh hơn.', en: 'Look: in one minute Na takes 20 breaths sitting still and 34 just after running, so faster.' }, true);
      }
      ctx.done('guess-pace');
    });

    var lungsRow = h('div.br-row', null, [inBtn, outBtn]);
    var paceRow = h('div.br-row', null, [guessFast, guessSlow, testPace]);

    function draw() {
      if (st.tab === 'lungs') {
        svg.innerHTML = lungsSvg(st.phase);
        svg.setAttribute('data-phase', st.phase);
      } else {
        svg.innerHTML = paceSvg(st.tested);
        svg.setAttribute('data-tested', st.tested ? '1' : '0');
      }
      tabLungs.setAttribute('aria-pressed', st.tab === 'lungs' ? 'true' : 'false');
      tabPace.setAttribute('aria-pressed', st.tab === 'pace' ? 'true' : 'false');
      inBtn.setAttribute('aria-pressed', st.phase === 'in' ? 'true' : 'false');
      outBtn.setAttribute('aria-pressed', st.phase === 'out' ? 'true' : 'false');
      guessFast.setAttribute('aria-pressed', st.guess === 'faster' ? 'true' : 'false');
      guessSlow.setAttribute('aria-pressed', st.guess === 'slower' ? 'true' : 'false');
      lungsRow.hidden = st.tab !== 'lungs';
      paceRow.hidden = st.tab !== 'pace';
    }

    wrap.appendChild(h('div.br-row', null, [tabLungs, tabPace]));
    wrap.appendChild(svg);
    wrap.appendChild(lungsRow);
    wrap.appendChild(paceRow);
    wrap.appendChild(msg);
    host.appendChild(wrap);
    draw();
    show({ vi: 'Con bấm Hít vào và Thở ra để xem đường đi của không khí và hai lá phổi nhé.', en: 'Tap Breathe in and Breathe out to watch the air path and the two lungs.' }, false);
    return { destroy: function () {} };
  }

  lungsWidget.model = model;
  KL.registerWidget('s2-breathing/lungs', lungsWidget);
})(typeof window !== 'undefined' ? window : globalThis);
