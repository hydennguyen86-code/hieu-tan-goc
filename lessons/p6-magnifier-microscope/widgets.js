(function (root) {
  'use strict';
  var KL = root.KL;

  var STEPS = [
    {
      id: 'select-lens',
      vi: 'Chọn vật kính thích hợp (10x, 40x hoặc 100x)',
      en: 'Select a suitable objective lens (10x, 40x, or 100x)'
    },
    {
      id: 'turn-light',
      vi: 'Bật công tắc đèn và chỉnh độ sáng phù hợp',
      en: 'Turn on the lamp and adjust brightness'
    },
    {
      id: 'place-lower',
      vi: 'Đặt tiêu bản, kẹp giữ và vặn ốc to hạ vật kính gần sát (không chạm)',
      en: 'Clip the slide and use the coarse knob to lower the lens close (no touch)'
    },
    {
      id: 'raise-coarse',
      vi: 'Nhìn thị kính, vặn ốc to ngược lại đưa vật kính lên từ từ tới khi thấy mẫu',
      en: 'Look through eyepiece, turn coarse knob slowly upward until sample appears'
    },
    {
      id: 'fine-focus',
      vi: 'Vặn ốc nhỏ thật chậm tới khi nhìn thấy mẫu thật rõ nét',
      en: 'Turn the fine focus knob slowly until the image is sharp'
    }
  ];

  var STEP_MAP = {};
  STEPS.forEach(function (s) { STEP_MAP[s.id] = s; });

  var INITIAL_SHUFFLE = ['place-lower', 'select-lens', 'fine-focus', 'turn-light', 'raise-coarse'];

  var model = {
    stepsOrder: function () {
      return STEPS.map(function (s) { return s.id; });
    },
    stepInfo: function (id) {
      return STEP_MAP[id] || null;
    },
    checkOrder: function (ids) {
      var expected = model.stepsOrder();
      if (!Array.isArray(ids) || ids.length !== expected.length) {
        return { ok: false, firstWrong: 0 };
      }
      for (var i = 0; i < expected.length; i++) {
        if (ids[i] !== expected[i]) {
          return { ok: false, firstWrong: i };
        }
      }
      return { ok: true, firstWrong: -1 };
    }
  };

  function microscopeSteps(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    var S = KL.svg, el = S.el;
    var chosen = [];
    var status = 'idle';

    var wrap = h('div.wk-wrap');
    var svg = S.create(640, 120, { alt: { vi: 'Tiến trình 5 bước dùng kính hiển vi', en: '5-step microscope sequence progress' } });
    var chosenBox = h('div.wk-msg', { style: 'margin-top:8px;margin-bottom:8px;' });
    var poolBox = h('div.wk-controls', { style: 'display:flex;flex-direction:column;gap:8px;' });
    var actionBar = h('div.wk-controls', { style: 'display:flex;gap:8px;justify-content:center;margin-top:10px;' });
    var msgBox = h('div.wk-label', { style: 'margin-top:8px;text-align:center;' });

    var checkBtn = h('button.wk-btn', {
      type: 'button',
      onclick: function () {
        var res = model.checkOrder(chosen);
        status = res.ok ? 'ok' : 'wrong';
        if (ctx && ctx.done) {
          if (chosen.length === STEPS.length) ctx.done('p6mm-t1');
          if (res.ok) ctx.done('p6mm-t2');
        }
        render();
      }
    }, bi({ vi: 'Kiểm tra thứ tự', en: 'Check order' }, 'span'));

    var resetBtn = h('button.wk-btn', {
      type: 'button',
      onclick: function () {
        chosen = [];
        status = 'idle';
        render();
      }
    }, bi({ vi: 'Xếp lại', en: 'Reset' }, 'span'));

    actionBar.appendChild(checkBtn);
    actionBar.appendChild(resetBtn);

    wrap.appendChild(svg);
    wrap.appendChild(chosenBox);
    wrap.appendChild(poolBox);
    wrap.appendChild(actionBar);
    wrap.appendChild(msgBox);
    host.appendChild(wrap);

    function drawProgressSvg() {
      S.clear(svg);
      var expected = model.stepsOrder();
      for (var i = 0; i < 5; i++) {
        var cx = 74 + i * 123;
        var filled = i < chosen.length;
        var isRight = status === 'ok' || (status === 'wrong' && chosen[i] === expected[i]);
        var fill = !filled ? '#f1f5f9' : (status === 'idle' ? '#dbeafe' : (isRight ? '#dcfce7' : '#fee2e2'));
        var stroke = !filled ? '#94a3b8' : (status === 'idle' ? '#2563eb' : (isRight ? '#16a34a' : '#dc2626'));
        if (i < 4) {
          svg.appendChild(el('line', {
            x1: cx + 32, y1: 60, x2: cx + 91, y2: 60,
            stroke: '#cbd5e1', 'stroke-width': 6
          }));
        }
        svg.appendChild(el('circle', {
          cx: cx, cy: 60, r: 32, fill: fill, stroke: stroke, 'stroke-width': 5
        }));
        svg.appendChild(el('text', {
          x: cx, y: 71, 'text-anchor': 'middle',
          'font-size': 32, 'font-weight': 700, fill: '#0f172a',
          text: String(i + 1)
        }));
      }
    }

    function render() {
      drawProgressSvg();

      ui.clear(chosenBox);
      chosenBox.appendChild(h('div.wk-value', { style: 'font-weight:700;margin-bottom:6px;' }, bi({
        vi: 'Thứ tự con đã chọn (' + chosen.length + '/5):',
        en: 'Your selected order (' + chosen.length + '/5):'
      }, 'span')));

      if (chosen.length === 0) {
        chosenBox.appendChild(h('div.wk-label', null, bi({
          vi: 'Bấm lần lượt 5 thao tác bên dưới từ bước 1 đến bước 5.',
          en: 'Click the 5 actions below in order from step 1 to step 5.'
        }, 'span')));
      } else {
        chosen.forEach(function (id, idx) {
          var s = STEP_MAP[id];
          chosenBox.appendChild(h('div.wk-label', { style: 'margin-bottom:4px;' }, bi({
            vi: (idx + 1) + '. ' + s.vi,
            en: (idx + 1) + '. ' + s.en
          }, 'span')));
        });
      }

      ui.clear(poolBox);
      INITIAL_SHUFFLE.forEach(function (id) {
        var s = STEP_MAP[id];
        var used = chosen.indexOf(id) !== -1;
        var b = h('button.wk-btn', {
          type: 'button',
          'aria-pressed': used ? 'true' : 'false',
          style: 'text-align:left;',
          onclick: function () {
            if (chosen.indexOf(id) === -1) {
              chosen.push(id);
              status = 'idle';
              render();
            }
          }
        }, bi({ vi: s.vi, en: s.en }, 'span'));
        b.disabled = used;
        poolBox.appendChild(b);
      });

      ui.clear(msgBox);
      if (status === 'ok') {
        msgBox.appendChild(bi({
          vi: 'Chính xác! Đúng 5 bước dùng kính hiển vi quang học an toàn và rõ nét.',
          en: 'Correct! All 5 light microscope steps are in the safe, proper order.'
        }, 'span'));
      } else if (status === 'wrong') {
        var res = model.checkOrder(chosen);
        msgBox.appendChild(bi({
          vi: chosen.length < 5
            ? 'Con hãy chọn đủ cả 5 bước rồi kiểm tra lại nhé.'
            : 'Chưa khớp ở bước ' + (res.firstWrong + 1) + '. Bấm Xếp lại và nhớ: chọn vật kính -> bật đèn -> đặt tiêu bản -> vặn ốc to nâng lên -> chỉnh ốc nhỏ.',
          en: chosen.length < 5
            ? 'Please select all 5 steps before checking.'
            : 'Mismatch at step ' + (res.firstWrong + 1) + '. Reset and remember: select lens -> light -> clip & lower -> raise with coarse -> fine focus.'
        }, 'span'));
      }
    }

    render();
    return { destroy: function () {} };
  }
  microscopeSteps.model = model;

  KL.registerWidget('p6-magnifier-microscope/microscope-steps', microscopeSteps);
})(typeof window !== 'undefined' ? window : globalThis);
