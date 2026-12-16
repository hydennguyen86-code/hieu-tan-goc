/* [Gemini] p8-current-effects/device-lab — Khám phá tác dụng của dòng điện trên các thiết bị quen thuộc */
(function (root) {
  'use strict';
  var KL = root.KL;

  var EFFECTS = ['thermal', 'light', 'chemical', 'physiological'];

  var DEVICES = [
    {
      id: 'kettle',
      name: { vi: 'Ấm đun siêu tốc', en: 'Electric kettle' },
      main: 'thermal',
      useful: ['thermal'],
      harmful: [],
      desc: {
        vi: 'Dây đốt nóng lên khi có dòng điện chạy qua, làm sôi nước nhanh chóng.',
        en: 'The heating coil warms up when current flows, boiling water quickly.'
      }
    },
    {
      id: 'led',
      name: { vi: 'Đèn LED', en: 'LED bulb' },
      main: 'light',
      useful: ['light'],
      harmful: ['thermal'],
      desc: {
        vi: 'Phát sáng mạnh theo một chiều dòng điện, rất ít toả nhiệt nên tiết kiệm điện.',
        en: 'Glows brightly for one current direction, wasting very little energy as heat.'
      }
    },
    {
      id: 'plating',
      name: { vi: 'Bể mạ đồng CuSO4', en: 'CuSO4 plating bath' },
      main: 'chemical',
      useful: ['chemical'],
      harmful: ['thermal'],
      desc: {
        vi: 'Dòng điện tách đồng khỏi dung dịch muối đồng, bám lớp đồng mỏng lên vật nối cực âm.',
        en: 'Current separates copper from solution and plates a thin layer onto the negative electrode.'
      }
    },
    {
      id: 'defib',
      name: { vi: 'Máy sốc điện tim', en: 'Medical defibrillator' },
      main: 'physiological',
      useful: ['physiological'],
      harmful: [],
      desc: {
        vi: 'Bác sĩ dùng xung điện kiểm soát cực ngắn (0,03 s – 0,1 s) để khôi phục nhịp tim.',
        en: 'Doctors use a brief controlled pulse (0.03 s – 0.1 s) to restore a normal heartbeat.'
      }
    }
  ];

  var EFFECT_LABEL = {
    thermal: { vi: 'Tác dụng nhiệt', en: 'Thermal effect', color: '#dc2626', bg: '#fef2f2' },
    light: { vi: 'Tác dụng phát sáng', en: 'Light effect', color: '#d97706', bg: '#fffbeb' },
    chemical: { vi: 'Tác dụng hoá học', en: 'Chemical effect', color: '#0284c7', bg: '#f0f9ff' },
    physiological: { vi: 'Tác dụng sinh lí', en: 'Physiological effect', color: '#7c3aed', bg: '#f5f3ff' }
  };

  function devices() {
    return DEVICES.map(function (d) {
      return { id: d.id, name: d.name, main: d.main, useful: d.useful.slice() };
    });
  }

  function mainEffect(deviceId) {
    var d = DEVICES.find(function (x) { return x.id === deviceId; });
    return d ? d.main : null;
  }

  function isUseful(deviceId, effect) {
    var d = DEVICES.find(function (x) { return x.id === deviceId; });
    if (!d) return false;
    return d.useful.indexOf(effect) !== -1;
  }

  function tasksDone(state) {
    var out = {};
    if (state.tested && state.tested.kettle) out['t-thermal'] = true;
    if (state.tested && state.tested.led) out['t-light'] = true;
    if (state.tested && state.tested.plating) out['t-chemical'] = true;
    if (state.tested && state.tested.defib) out['t-physio'] = true;
    return out;
  }

  function deviceLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, svg = KL.svg, el = svg.el;
    var state = {
      deviceId: 'kettle',
      powerOn: false,
      tested: {}
    };

    var board = svg.create(400, 224, {
      alt: {
        vi: 'Mô phỏng bật công tắc dòng điện qua ấm đun, đèn LED, bể mạ đồng và máy sốc điện tim để quan sát bốn tác dụng của dòng điện',
        en: 'Simulation switching current through a kettle, LED, copper plating bath, and defibrillator to observe four effects of electric current'
      }
    });
    var readout = h('p.wk-readout', { 'aria-live': 'polite' });
    var note = h('p.wk-msg', { 'aria-live': 'polite' });

    function checkTasks() {
      var done = tasksDone(state);
      Object.keys(done).forEach(function (id) { if (done[id]) ctx.done(id); });
    }

    function drawDevice(dev, on) {
      var eff = EFFECT_LABEL[dev.main];
      /* Circuit wires + battery on left */
      board.appendChild(el('rect', { x: 24, y: 58, width: 32, height: 76, rx: 6, fill: '#fef3c7', stroke: '#b45309', 'stroke-width': 2.5 }));
      board.appendChild(svg.biText(40, 86, '+', { size: 19, weight: 800, fill: '#dc2626' }));
      board.appendChild(svg.biText(40, 122, '−', { size: 19, weight: 800, fill: '#2563eb' }));
      board.appendChild(el('path', {
        d: 'M56,74 H142 M56,118 H142',
        fill: 'none',
        stroke: on ? eff.color : '#94a3b8',
        'stroke-width': on ? 3.5 : 2.5
      }));

      /* Device box on right */
      board.appendChild(el('rect', {
        x: 142, y: 26, width: 234, height: 138, rx: 14,
        fill: on ? eff.bg : '#f8fafc',
        stroke: on ? eff.color : '#cbd5e1',
        'stroke-width': 2.5
      }));

      if (dev.id === 'kettle') {
        /* Heating coil + rising steam when ON */
        board.appendChild(el('path', {
          d: 'M180,118 Q195,88 210,118 Q225,88 240,118 Q255,88 270,118 Q285,88 300,118 Q315,88 330,118',
          fill: 'none',
          stroke: on ? '#dc2626' : '#64748b',
          'stroke-width': 5,
          'stroke-linecap': 'round'
        }));
        if (on) {
          board.appendChild(el('path', { d: 'M210,74 Q216,58 210,44 M255,74 Q261,58 255,44 M300,74 Q306,58 300,44', fill: 'none', stroke: '#ef4444', 'stroke-width': 3, 'stroke-linecap': 'round' }));
        }
      } else if (dev.id === 'led') {
        /* LED dome + rays when ON */
        board.appendChild(el('circle', { cx: 259, cy: 95, r: 30, fill: on ? '#fde047' : '#e2e8f0', stroke: on ? '#d97706' : '#64748b', 'stroke-width': 3 }));
        if (on) {
          var rays = [[259, 44, 259, 58], [212, 62, 224, 72], [306, 62, 294, 72], [204, 95, 220, 95], [298, 95, 314, 95]];
          rays.forEach(function (r) {
            board.appendChild(el('line', { x1: r[0], y1: r[1], x2: r[2], y2: r[3], stroke: '#f59e0b', 'stroke-width': 3.5, 'stroke-linecap': 'round' }));
          });
        }
      } else if (dev.id === 'plating') {
        /* CuSO4 bath + 2 carbon rods; copper deposit on negative rod when ON */
        board.appendChild(el('rect', { x: 184, y: 66, width: 150, height: 82, rx: 8, fill: '#bae6fd', stroke: '#0284c7', 'stroke-width': 2.5 }));
        board.appendChild(el('rect', { x: 214, y: 44, width: 16, height: 82, rx: 3, fill: '#334155' }));
        board.appendChild(el('rect', { x: 288, y: 44, width: 16, height: 82, rx: 3, fill: on ? '#c2410c' : '#334155' }));
        board.appendChild(svg.biText(222, 40, '+', { size: 18, weight: 800, fill: '#dc2626' }));
        board.appendChild(svg.biText(296, 40, '−', { size: 18, weight: 800, fill: '#2563eb' }));
      } else {
        /* ECG heartbeat trace */
        var dPath = on
          ? 'M166,100 H208 L220,66 L232,132 L244,100 H282 L294,66 L306,132 L318,100 H352'
          : 'M166,100 H352';
        board.appendChild(el('path', { d: dPath, fill: 'none', stroke: on ? '#7c3aed' : '#94a3b8', 'stroke-width': 3.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
      }

      board.appendChild(svg.biText(259, 198,
        on ? eff : { vi: 'Công tắc đang mở (chưa có dòng)', en: 'Switch open (no current)' },
        { size: 18, weight: 700, fill: on ? eff.color : '#475569' }
      ));
    }

    function draw() {
      var dev = DEVICES.find(function (d) { return d.id === state.deviceId; }) || DEVICES[0];
      KL.ui.clear(board);
      board.appendChild(el('rect', { width: 400, height: 224, rx: 14, fill: '#ffffff' }));
      drawDevice(dev, state.powerOn);

      KL.ui.clear(readout);
      var eff = EFFECT_LABEL[dev.main];
      readout.appendChild(bi(state.powerOn
        ? { vi: dev.name.vi + ' (ĐANG BẬT) → Tác dụng chính: ' + eff.vi, en: dev.name.en + ' (ON) → Main effect: ' + eff.en }
        : { vi: dev.name.vi + ' (ĐANG TẮT) — Bấm Đóng công tắc để quan sát.', en: dev.name.en + ' (OFF) — Click Close switch to observe.' }
      ));

      KL.ui.clear(note);
      note.appendChild(bi(dev.desc));
    }

    var devBtns = DEVICES.map(function (d) {
      return h('button.wk-btn', {
        type: 'button',
        onclick: function () {
          state.deviceId = d.id;
          state.powerOn = false;
          draw();
        }
      }, [bi(d.name)]);
    });

    var powerBtn = h('button.wk-btn', {
      type: 'button',
      onclick: function () {
        state.powerOn = !state.powerOn;
        if (state.powerOn) {
          state.tested[state.deviceId] = true;
          checkTasks();
        }
        draw();
      }
    }, [bi({ vi: 'Đóng / Mở công tắc', en: 'Toggle switch' })]);

    host.appendChild(board);
    host.appendChild(h('div.wk-controls', null, devBtns));
    host.appendChild(h('div.wk-controls', null, [powerBtn]));
    host.appendChild(readout);
    host.appendChild(note);
    draw();
  }

  deviceLab.model = {
    EFFECTS: EFFECTS,
    devices: devices,
    mainEffect: mainEffect,
    isUseful: isUseful,
    tasksDone: tasksDone
  };

  KL.registerWidget('p8-current-effects/device-lab', deviceLab);
})(typeof window === 'undefined' ? globalThis : window);
