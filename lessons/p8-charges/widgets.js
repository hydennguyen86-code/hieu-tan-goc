/* [Gemini] p8-charges/friction-lab — Mô phỏng nhiễm điện do cọ xát và tương tác điện tích */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, RED = '#dc2626', BLUE = '#2563eb', MAX = 3;

  var PAIRS = [
    {
      id: 'plastic-wool',
      a: { vi: 'Đũa nhựa', en: 'Plastic rod' },
      b: { vi: 'Mảnh len', en: 'Wool cloth' },
      dir: -1 /* electrons move from b (wool) to a (plastic) => a becomes negative */
    },
    {
      id: 'glass-silk',
      a: { vi: 'Đũa thuỷ tinh', en: 'Glass rod' },
      b: { vi: 'Mảnh lụa', en: 'Silk cloth' },
      dir: 1 /* electrons move from a (glass) to b (silk) => a becomes positive */
    }
  ];
  function pairOf(id) { return PAIRS.find(function (p) { return p.id === id; }) || PAIRS[0]; }
  function pairs() { return PAIRS.map(function (p) { return { id: p.id, a: p.a, b: p.b, dir: p.dir }; }); }
  function charge(obj) { return obj.protons - obj.electrons; }
  function rub(pairId, times) {
    var pair = pairOf(pairId), t = Math.max(0, Math.min(MAX, Math.round(times || 0))), base = 4;
    var eA = base - pair.dir * t, eB = base + pair.dir * t;
    return { pairId: pair.id, a: { protons: base, electrons: eA, q: base - eA }, b: { protons: base, electrons: eB, q: base - eB }, transferred: t };
  }
  function interaction(q1, q2) {
    if (!q1 || !q2) return 'none';
    return q1 * q2 > 0 ? 'repel' : 'attract';
  }
  function tasksDone(state) {
    var out = {};
    if (state.rubbedPlastic) out['t-plastic'] = true;
    if (state.rubbedGlass) out['t-glass'] = true;
    if (state.testedRepel) out['t-repel'] = true;
    if (state.testedAttract) out['t-attract'] = true;
    return out;
  }
  /** A charge with its sign: +2, −2 or 0. */
  function signed(q) { return q > 0 ? '+' + q : q < 0 ? '−' + -q : '0'; }

  /* ---------- drawing ---------- */
  function label(x, y, vi, en, fill) { return S.t(x, y, vi, en, { size: 22, weight: 800, fill: fill }); }
  /** One charge: a disc with its sign drawn as strokes. */
  function dot(x, y, plus, r, cls) {
    var k = r * 0.55;
    return '<circle class="' + cls + '" cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (plus ? RED : BLUE) + '"/>' +
      '<path d="M' + (x - k).toFixed(1) + ',' + y + ' H' + (x + k).toFixed(1) + (plus ? ' M' + x + ',' + (y - k).toFixed(1) + ' V' + (y + k).toFixed(1) : '') + '" fill="none" stroke="#fff" stroke-width="' + (r > 15 ? 4.5 : 3) + '" stroke-linecap="round"/>';
  }
  function rows(x0, y0, count, plus, cls) {
    var out = '';
    for (var i = 0; i < count; i++) out += dot(x0 + (i % 4) * 32, y0 + Math.floor(i / 4) * 28, plus, 11, cls);
    return out;
  }
  function rubScene(state) {
    var res = rub(state.pairId, state.times), pair = pairOf(state.pairId), glass = pair.id === 'glass-silk';
    var out = '<rect x="18" y="20" width="164" height="150" rx="22" fill="' + (glass ? '#f0f9ff' : '#eff6ff') + '" stroke="' + (glass ? '#0284c7' : '#1d4ed8') + '" stroke-width="2.5"/>' +
      '<path d="M222,26 Q260,18 300,26 Q340,34 378,26 L382,164 Q340,174 300,164 Q260,154 218,164 Z" fill="#fff7ed" stroke="#c2410c" stroke-width="2.5" stroke-linejoin="round"/>' +
      rows(52, 54, res.a.protons, true, 'a-plus') + rows(52, 100, res.a.electrons, false, 'a-minus') + rows(252, 54, res.b.protons, true, 'b-plus') + rows(252, 100, res.b.electrons, false, 'b-minus') +
      label(100, 204, pair.a.vi, pair.a.en, '#1e3a8a') + label(300, 204, pair.b.vi, pair.b.en, '#9a3412');
    if (state.times) out += '<path class="' + (pair.dir < 0 ? 'to-a' : 'to-b') + '" d="' + (pair.dir < 0 ? 'M214,114 H187 M195,107 L186,114 L195,121' : 'M186,114 H213 M205,107 L214,114 L205,121') + '" fill="none" stroke="#1d4ed8" stroke-width="3.5" stroke-linecap="round"/>';
    return out;
  }
  function testScene(state) {
    var same = state.testPair === 'same', x1 = same ? 110 : 168, x2 = same ? 290 : 232;
    return '<path d="M110,18 H290" fill="none" stroke="#475569" stroke-width="5" stroke-linecap="round"/><path class="thread" d="M150,18 L' + x1 + ',94 M250,18 L' + x2 + ',94" fill="none" stroke="#64748b" stroke-width="2.5"/>' +
      dot(x1, 118, false, 26, 'ball') + dot(x2, 118, !same, 26, 'ball') +
      (same ? label(200, 200, 'Cùng dấu: đẩy nhau', 'Like charges repel', '#c2410c') : label(200, 200, 'Khác dấu: hút nhau', 'Unlike charges attract', '#15803d'));
  }
  function picture(state) { return S.card(state.mode === 'rub' ? rubScene(state) : testScene(state), 238).replace('<svg ', '<svg class="kl-svg" '); }

  function frictionLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, reported = {};
    var state = { mode: 'rub', pairId: 'plastic-wool', times: 0, testPair: 'same', rubbedPlastic: false, rubbedGlass: false, testedRepel: false, testedAttract: false };
    var scene = h('div', { role: 'img', 'data-role': 'scene' });
    var totals = h('div.wk-readout', { 'data-role': 'totals' });
    var note = h('p.wk-msg', { 'aria-live': 'polite', 'data-role': 'reading' });

    function words() {
      if (state.mode === 'test') return state.testPair === 'same'
        ? { vi: 'Hai quả cầu cùng nhiễm điện âm (− và −): đẩy nhau ra xa.', en: 'Two negatively charged spheres (− and −) repel each other.' }
        : { vi: 'Hai quả cầu nhiễm điện khác dấu (− và +): hút nhau lại gần.', en: 'Oppositely charged spheres (− and +) attract each other.' };
      if (!state.times) return {
        vi: 'Trước khi cọ xát, hai vật đều trung hoà điện: số dấu + bằng số dấu −.',
        en: 'Before rubbing, both objects are neutral: as many + signs as − signs.'
      };
      return {
        vi: 'Đã chuyển ' + state.times + ' electron. Tổng điện tích hai vật vẫn bằng 0.' + (state.times === MAX ? ' Mô phỏng dừng ở ' + MAX + ' lần cọ; bấm Làm lại để thử từ đầu.' : ''),
        en: state.times + (state.times > 1 ? ' electrons' : ' electron') + ' moved. The total charge of the two objects is still 0.' + (state.times === MAX ? ' The simulator stops at ' + MAX + ' rubs; press Reset to start again.' : '')
      };
    }
    function altText() {
      if (state.mode === 'test') return state.testPair === 'same'
        ? { vi: 'Hai quả cầu treo trên dây cùng mang dấu trừ, lệch ra xa nhau', en: 'Two hanging spheres, both marked minus, swing apart' }
        : { vi: 'Hai quả cầu treo trên dây, một dấu trừ và một dấu cộng, lệch lại gần nhau', en: 'Two hanging spheres, one minus and one plus, swing together' };
      var r = rub(state.pairId, state.times), p = pairOf(state.pairId);
      return {
        vi: p.a.vi + ' có ' + r.a.protons + ' dấu cộng, ' + r.a.electrons + ' dấu trừ; ' + p.b.vi.toLowerCase() + ' có ' + r.b.protons + ' dấu cộng, ' + r.b.electrons + ' dấu trừ',
        en: p.a.en + ' with ' + r.a.protons + ' plus and ' + r.a.electrons + ' minus signs; ' + p.b.en.toLowerCase() + ' with ' + r.b.protons + ' plus and ' + r.b.electrons + ' minus signs'
      };
    }
    function report() {
      var done = tasksDone(state);
      Object.keys(done).forEach(function (id) { if (!reported[id]) { reported[id] = true; ctx.done(id); } });
    }

    var pairBtns = PAIRS.map(function (p) {
      return h('button.wk-btn', {
        type: 'button', 'data-value': p.id, 'aria-pressed': 'false',
        onclick: function () { state.mode = 'rub'; if (state.pairId !== p.id) { state.pairId = p.id; state.times = 0; } draw(); }
      }, [bi({ vi: p.a.vi + ' + ' + p.b.vi.toLowerCase(), en: p.a.en + ' + ' + p.b.en.toLowerCase() })]);
    });
    var rubBtn = h('button.wk-btn', {
      type: 'button', 'data-role': 'rub',
      onclick: function () {
        state.mode = 'rub';
        if (state.times < MAX) state.times++;
        if (state.pairId === 'plastic-wool') state.rubbedPlastic = true; else state.rubbedGlass = true;
        draw(); report();
      }
    }, [bi({ vi: 'Cọ xát (thêm 1 lần)', en: 'Rub (once more)' })]);
    var resetBtn = h('button.wk-btn', {
      type: 'button', 'data-role': 'reset',
      onclick: function () { state.mode = 'rub'; state.times = 0; draw(); }
    }, [bi({ vi: 'Làm lại', en: 'Reset' })]);
    var TESTS = [
      { id: 'same', vi: 'Thử cùng dấu (− và −)', en: 'Test like (− and −)' },
      { id: 'diff', vi: 'Thử khác dấu (− và +)', en: 'Test unlike (− and +)' }
    ];
    var testBtns = TESTS.map(function (t) {
      return h('button.wk-btn', {
        type: 'button', 'data-value': t.id, 'aria-pressed': 'false',
        onclick: function () {
          state.mode = 'test'; state.testPair = t.id;
          if (t.id === 'same') state.testedRepel = true; else state.testedAttract = true;
          draw(); report();
        }
      }, [bi({ vi: t.vi, en: t.en })]);
    });

    function draw() {
      scene.innerHTML = picture(state);
      scene.setAttribute('aria-label', KL.i18n.plain(altText()));
      pairBtns.forEach(function (b, i) { b.setAttribute('aria-pressed', state.mode === 'rub' && PAIRS[i].id === state.pairId ? 'true' : 'false'); });
      testBtns.forEach(function (b, i) { b.setAttribute('aria-pressed', state.mode === 'test' && TESTS[i].id === state.testPair ? 'true' : 'false'); });
      KL.ui.clear(totals);
      if (state.mode === 'rub') {
        var r = rub(state.pairId, state.times), p = pairOf(state.pairId);
        [[p.a, r.a.q], [p.b, r.b.q]].forEach(function (x) {
          totals.appendChild(h('span.wk-value', null, [bi({ vi: x[0].vi + ': tổng ' + signed(x[1]), en: x[0].en + ': net ' + signed(x[1]) })]));
        });
      }
      KL.ui.clear(note);
      note.appendChild(bi(words()));
    }

    host.appendChild(scene);
    host.appendChild(h('div.wk-controls', null, [
      h('div.wk-seg', { role: 'group', 'data-role': 'pair', 'aria-label': KL.i18n.plain({ vi: 'Cặp vật cọ xát', en: 'Pair to rub' }) }, pairBtns), rubBtn, resetBtn
    ]));
    host.appendChild(h('div.wk-controls', null, [
      h('div.wk-seg', { role: 'group', 'data-role': 'test', 'aria-label': KL.i18n.plain({ vi: 'Hai quả cầu nhiễm điện', en: 'Two charged spheres' }) }, testBtns)
    ]));
    host.appendChild(totals);
    host.appendChild(note);
    host.appendChild(h('p.wk-label', { 'data-role': 'hint' }, [bi({
      vi: 'Trong mô phỏng, mỗi lần cọ chỉ chuyển 1 electron cho dễ đếm.',
      en: 'In this simulator each rub moves only 1 electron, to make counting easy.'
    })]));
    draw();
  }

  frictionLab.model = { pairs: pairs, charge: charge, rub: rub, interaction: interaction, tasksDone: tasksDone };

  KL.registerWidget('p8-charges/friction-lab', frictionLab);
})(typeof window === 'undefined' ? globalThis : window);
