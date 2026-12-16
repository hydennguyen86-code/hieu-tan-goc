/* [Gemini] p8-charges/friction-lab — Mô phỏng nhiễm điện do cọ xát và tương tác điện tích */
(function (root) {
  'use strict';
  var KL = root.KL;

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

  function pairs() {
    return PAIRS.map(function (p) { return { id: p.id, a: p.a, b: p.b, dir: p.dir }; });
  }

  function charge(obj) {
    return obj.protons - obj.electrons;
  }

  function rub(pairId, times) {
    var pair = PAIRS.find(function (p) { return p.id === pairId; }) || PAIRS[0];
    var t = Math.max(0, Math.min(3, Math.round(times || 0)));
    var base = 4;
    var eA = base - pair.dir * t;
    var eB = base + pair.dir * t;
    var objA = { protons: base, electrons: eA, q: base - eA };
    var objB = { protons: base, electrons: eB, q: base - eB };
    return { pairId: pair.id, a: objA, b: objB, transferred: t };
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

  function frictionLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, svg = KL.svg, el = svg.el;
    var state = {
      mode: 'rub',
      pairId: 'plastic-wool',
      times: 0,
      testPair: 'same', /* 'same' (- and -) or 'diff' (- and +) */
      rubbedPlastic: false,
      rubbedGlass: false,
      testedRepel: false,
      testedAttract: false
    };

    var board = svg.create(400, 230, {
      alt: {
        vi: 'Mô phỏng đếm số điện tích dương và âm khi cọ xát hai vật hoặc đưa hai vật nhiễm điện lại gần nhau',
        en: 'Simulation counting positive and negative charges when rubbing two objects or bringing charged rods near each other'
      }
    });
    var readout = h('p.wk-readout', { 'aria-live': 'polite' });
    var note = h('p.wk-msg', { 'aria-live': 'polite' });

    function checkTasks() {
      var done = tasksDone(state);
      Object.keys(done).forEach(function (id) { if (done[id]) ctx.done(id); });
    }

    function drawChargeRow(x0, y0, count, sign, color) {
      for (var i = 0; i < count; i++) {
        var cx = x0 + (i % 4) * 32;
        var cy = y0 + Math.floor(i / 4) * 28;
        board.appendChild(el('circle', { cx: cx, cy: cy, r: 11, fill: color }));
        board.appendChild(svg.biText(cx, cy + 6, sign, { size: 18, weight: 800, fill: '#ffffff' }));
      }
    }

    function drawRub() {
      var res = rub(state.pairId, state.times);
      var pair = PAIRS.find(function (p) { return p.id === state.pairId; });

      /* Object A box */
      board.appendChild(el('rect', { x: 18, y: 26, width: 164, height: 146, rx: 12, fill: '#eff6ff', stroke: '#1d4ed8', 'stroke-width': 2.5 }));
      drawChargeRow(48, 56, res.a.protons, '+', '#dc2626');
      drawChargeRow(48, 102, res.a.electrons, '−', '#2563eb');
      board.appendChild(svg.biText(100, 200, pair.a, { size: 18, weight: 700, fill: '#1e3a8a' }));

      /* Object B box */
      board.appendChild(el('rect', { x: 218, y: 26, width: 164, height: 146, rx: 12, fill: '#fff7ed', stroke: '#c2410c', 'stroke-width': 2.5 }));
      drawChargeRow(248, 56, res.b.protons, '+', '#dc2626');
      drawChargeRow(248, 102, res.b.electrons, '−', '#2563eb');
      board.appendChild(svg.biText(300, 200, pair.b, { size: 18, weight: 700, fill: '#9a3412' }));

      KL.ui.clear(readout);
      readout.appendChild(bi({
        vi: pair.a.vi + ': ' + res.a.protons + '+, ' + res.a.electrons + '− (tổng ' + (res.a.q > 0 ? '+' : '') + res.a.q + ') | ' +
          pair.b.vi + ': ' + res.b.protons + '+, ' + res.b.electrons + '− (tổng ' + (res.b.q > 0 ? '+' : '') + res.b.q + ')',
        en: pair.a.en + ': ' + res.a.protons + '+, ' + res.a.electrons + '− (net ' + (res.a.q > 0 ? '+' : '') + res.a.q + ') | ' +
          pair.b.en + ': ' + res.b.protons + '+, ' + res.b.electrons + '− (net ' + (res.b.q > 0 ? '+' : '') + res.b.q + ')'
      }));

      KL.ui.clear(note);
      if (state.times === 0) {
        note.appendChild(bi({
          vi: 'Trước khi cọ xát, hai vật đều trung hoà điện (số + bằng số −). Bấm Cọ xát để quan sát electron dịch chuyển.',
          en: 'Before rubbing, both objects are neutral (+ equals −). Click Rub to watch electrons transfer.'
        }));
      } else {
        note.appendChild(bi({
          vi: 'Đã chuyển ' + state.times + ' electron. Tổng điện tích hai vật vẫn bằng 0; proton (+) không dịch chuyển.',
          en: 'Transferred ' + state.times + ' electron(s). Total charge stays 0; protons (+) stay in place.'
        }));
      }
    }

    function drawTest() {
      var q1 = -2, q2 = state.testPair === 'same' ? -2 : 2;
      var act = interaction(q1, q2);
      var x1 = act === 'repel' ? 116 : 164;
      var x2 = act === 'repel' ? 284 : 236;

      board.appendChild(el('line', { x1: 150, y1: 18, x2: x1, y2: 112, stroke: '#64748b', 'stroke-width': 2.5 }));
      board.appendChild(el('line', { x1: 250, y1: 18, x2: x2, y2: 112, stroke: '#64748b', 'stroke-width': 2.5 }));
      board.appendChild(el('circle', { cx: x1, cy: 118, r: 26, fill: '#2563eb' }));
      board.appendChild(svg.biText(x1, 126, '−', { size: 24, weight: 800, fill: '#ffffff' }));
      board.appendChild(el('circle', { cx: x2, cy: 118, r: 26, fill: q2 < 0 ? '#2563eb' : '#dc2626' }));
      board.appendChild(svg.biText(x2, 126, q2 < 0 ? '−' : '+', { size: 24, weight: 800, fill: '#ffffff' }));

      board.appendChild(svg.biText(200, 196,
        act === 'repel' ? { vi: 'Cùng dấu ⇒ Đẩy nhau', en: 'Like charges ⇒ Repel' } : { vi: 'Khác dấu ⇒ Hút nhau', en: 'Opposite charges ⇒ Attract' },
        { size: 19, weight: 700, fill: act === 'repel' ? '#c2410c' : '#15803d' }
      ));

      KL.ui.clear(readout);
      readout.appendChild(bi(act === 'repel'
        ? { vi: 'Hai quả cầu cùng nhiễm điện âm (− và −): đẩy nhau ra xa.', en: 'Two negatively charged spheres (− and −) repel each other.' }
        : { vi: 'Hai quả cầu nhiễm điện khác dấu (− và +): hút nhau lại gần.', en: 'Oppositely charged spheres (− and +) attract each other.' }
      ));

      KL.ui.clear(note);
      note.appendChild(bi({
        vi: 'Quy ước: đũa thuỷ tinh cọ lụa tích điện dương (+); đũa nhựa cọ len tích điện âm (−).',
        en: 'Convention: glass rubbed with silk is positive (+); plastic rubbed with wool is negative (−).'
      }));
    }

    function draw() {
      KL.ui.clear(board);
      board.appendChild(el('rect', { width: 400, height: 230, rx: 14, fill: '#f8fafc' }));
      if (state.mode === 'rub') drawRub(); else drawTest();
    }

    var pairBtns = PAIRS.map(function (p) {
      return h('button.wk-btn', {
        type: 'button',
        onclick: function () {
          state.mode = 'rub';
          state.pairId = p.id;
          state.times = 0;
          draw();
        }
      }, [bi({ vi: p.a.vi + ' + ' + p.b.vi, en: p.a.en + ' + ' + p.b.en })]);
    });

    var rubBtn = h('button.wk-btn', {
      type: 'button',
      onclick: function () {
        state.mode = 'rub';
        state.times = state.times < 3 ? state.times + 1 : 0;
        if (state.times > 0 && state.pairId === 'plastic-wool') state.rubbedPlastic = true;
        if (state.times > 0 && state.pairId === 'glass-silk') state.rubbedGlass = true;
        draw();
        checkTasks();
      }
    }, [bi({ vi: 'Cọ xát (+1 lần)', en: 'Rub (+1 time)' })]);

    var testBtns = [
      { id: 'same', vi: 'Thử cùng dấu (− và −)', en: 'Test like (− and −)' },
      { id: 'diff', vi: 'Thử khác dấu (− và +)', en: 'Test opposite (− and +)' }
    ].map(function (t) {
      return h('button.wk-btn', {
        type: 'button',
        onclick: function () {
          state.mode = 'test';
          state.testPair = t.id;
          if (t.id === 'same') state.testedRepel = true;
          if (t.id === 'diff') state.testedAttract = true;
          draw();
          checkTasks();
        }
      }, [bi({ vi: t.vi, en: t.en })]);
    });

    host.appendChild(board);
    host.appendChild(h('div.wk-controls', null, pairBtns.concat([rubBtn])));
    host.appendChild(h('div.wk-controls', null, testBtns));
    host.appendChild(readout);
    host.appendChild(note);
    draw();
  }

  frictionLab.model = {
    pairs: pairs,
    charge: charge,
    rub: rub,
    interaction: interaction,
    tasksDone: tasksDone
  };

  KL.registerWidget('p8-charges/friction-lab', frictionLab);
})(typeof window === 'undefined' ? globalThis : window);
