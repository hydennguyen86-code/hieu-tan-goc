/* [Gemini] p8-thermal-energy/heat-lab — Mô phỏng chuyển động nhiệt phân tử và đo năng lượng nhiệt bằng joulemeter */
(function (root) {
  'use strict';
  var KL = root.KL;

  /* Relative thermal motion speed index (px arrow length or relative units) as temperature increases */
  function speedAt(tempC) {
    var t = Math.max(0, Math.min(100, tempC));
    return Math.round((8 + t * 0.24) * 10) / 10;
  }

  /* Thermal energy supplied in Joules: power (W = J/s) * minutes * 60 */
  function heat(minutes, power) {
    var m = Math.max(0, minutes || 0);
    var p = Math.max(0, power || 0);
    return Math.round(m * 60 * p);
  }

  /* Temperature rise (°C) for water of mass (g) receiving energy (J), using ~4.2 J/(g·°C) */
  function tempRise(energy, mass) {
    if (!mass || mass <= 0) return 0;
    return Math.round((energy / (mass * 4.2)) * 10) / 10;
  }

  function tasksDone(state) {
    var out = {};
    if (state.heatedOnce) out['t-heat'] = true;
    if (state.heatedMax) out['t-hot'] = true;
    if (state.comparedDoubleMass) out['t-mass'] = true;
    return out;
  }

  function fmtVi(num) {
    return String(num).replace('.', ',');
  }

  function fmtSpace(n) {
    return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  }

  function heatLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, svg = KL.svg, el = svg.el;
    var state = {
      minutes: 0,
      mass: 100, /* 100 g or 200 g */
      power: 21, /* 21 W heating coil -> 1 260 J/min -> +3 °C/min for 100 g water */
      heatedOnce: false,
      heatedMax: false,
      comparedDoubleMass: false
    };

    var board = svg.create(400, 232, {
      alt: {
        vi: 'Mô phỏng bình nước có 6 phân tử chuyển động nhanh dần khi đun nóng cùng đồng hồ joulemeter đo năng lượng nhiệt theo đơn vị jun',
        en: 'Water beaker with 6 molecules moving faster as heated alongside a joulemeter reading thermal energy in joules'
      }
    });
    var readout = h('p.wk-readout', { 'aria-live': 'polite' });
    var note = h('p.wk-msg', { 'aria-live': 'polite' });

    function checkTasks() {
      var done = tasksDone(state);
      Object.keys(done).forEach(function (id) { if (done[id]) ctx.done(id); });
    }

    var MOL_POS = [
      { x: 64, y: 74, dx: 1, dy: -0.5 },
      { x: 118, y: 68, dx: -0.7, dy: 0.7 },
      { x: 162, y: 84, dx: 0.6, dy: 0.8 },
      { x: 76, y: 124, dx: 0.9, dy: 0.4 },
      { x: 126, y: 118, dx: -0.9, dy: -0.4 },
      { x: 164, y: 132, dx: -0.5, dy: -0.8 }
    ];

    function draw() {
      KL.ui.clear(board);
      board.appendChild(el('rect', { width: 400, height: 232, rx: 14, fill: '#f8fafc' }));

      var E = heat(state.minutes, state.power);
      var dT = tempRise(E, state.mass);
      var tempC = Math.round((25 + dT) * 10) / 10;
      var spd = speedAt(tempC);
      var arrowLen = Math.round(spd * 0.9);

      /* Left: Beaker with 6 molecules (equal count at all temperatures) */
      var waterH = state.mass === 200 ? 116 : 96;
      var waterY = 166 - waterH;
      board.appendChild(el('rect', { x: 34, y: waterY, width: 162, height: waterH, rx: 6, fill: tempC > 30 ? '#fed7aa' : '#bae6fd' }));
      board.appendChild(el('path', { d: 'M34,34 V166 H196 V34', fill: 'none', stroke: '#334155', 'stroke-width': 3 }));

      MOL_POS.forEach(function (p) {
        var len = Math.sqrt(p.dx * p.dx + p.dy * p.dy);
        var ux = p.dx / len, uy = p.dy / len;
        var x2 = p.x + ux * arrowLen;
        var y2 = p.y + uy * arrowLen;
        board.appendChild(el('line', {
          x1: p.x, y1: p.y, x2: x2.toFixed(1), y2: y2.toFixed(1),
          stroke: '#dc2626', 'stroke-width': 2.5, 'stroke-linecap': 'round'
        }));
        board.appendChild(el('circle', { cx: p.x, cy: p.y, r: 7, fill: '#1d4ed8' }));
      });

      board.appendChild(svg.biText(115, 198,
        { vi: state.mass + ' g nước | ' + fmtVi(tempC) + ' °C', en: state.mass + ' g water | ' + tempC + ' °C' },
        { size: 18, weight: 700, fill: '#1e293b' }
      ));

      /* Right: Joulemeter display */
      board.appendChild(el('rect', { x: 220, y: 28, width: 162, height: 138, rx: 12, fill: '#ffffff', stroke: '#0284c7', 'stroke-width': 2.5 }));
      board.appendChild(svg.biText(301, 58, 'Joulemeter', { size: 18, weight: 800, fill: '#0369a1' }));
      board.appendChild(svg.biText(301, 102, fmtSpace(E) + ' J', { size: 22, weight: 800, fill: '#0f172a' }));
      board.appendChild(svg.biText(301, 144,
        { vi: 'Tăng +' + fmtVi(dT) + ' °C', en: 'Rise +' + dT + ' °C' },
        { size: 18, weight: 700, fill: '#c2410c' }
      ));

      KL.ui.clear(readout);
      readout.appendChild(bi({
        vi: 'Đun ' + state.minutes + ' phút: năng lượng nhiệt ' + fmtSpace(E) + ' J → nước ' + state.mass + ' g tăng thêm ' + fmtVi(dT) + ' °C.',
        en: 'Heated ' + state.minutes + ' min: thermal energy ' + fmtSpace(E) + ' J → ' + state.mass + ' g water rises by ' + dT + ' °C.'
      }));

      KL.ui.clear(note);
      note.appendChild(bi({
        vi: 'Nhiệt độ tăng làm các phân tử chuyển động hỗn loạn nhanh hơn (mũi tên dài hơn) và nội năng của nước tăng lên.',
        en: 'Higher temperature makes molecules move faster (longer arrows) and increases the water’s internal energy.'
      }));
    }

    var timeBtns = [0, 1, 2, 3].map(function (m) {
      return h('button.wk-btn', {
        type: 'button',
        onclick: function () {
          state.minutes = m;
          if (m >= 1) state.heatedOnce = true;
          if (m >= 3) state.heatedMax = true;
          if (state.mass === 200 && m >= 1) state.comparedDoubleMass = true;
          checkTasks();
          draw();
        }
      }, [bi({ vi: m === 0 ? 'Chưa đun (0 phút)' : 'Đun ' + m + ' phút', en: m === 0 ? 'Reset (0 min)' : 'Heat ' + m + ' min' })]);
    });

    var massBtns = [100, 200].map(function (g) {
      return h('button.wk-btn', {
        type: 'button',
        onclick: function () {
          state.mass = g;
          if (g === 200 && state.minutes >= 1) state.comparedDoubleMass = true;
          checkTasks();
          draw();
        }
      }, [bi({ vi: g + ' g nước', en: g + ' g water' })]);
    });

    host.appendChild(board);
    host.appendChild(h('div.wk-controls', null, timeBtns));
    host.appendChild(h('div.wk-controls', null, massBtns));
    host.appendChild(readout);
    host.appendChild(note);
    draw();
  }

  heatLab.model = {
    speedAt: speedAt,
    heat: heat,
    tempRise: tempRise,
    tasksDone: tasksDone
  };

  KL.registerWidget('p8-thermal-energy/heat-lab', heatLab);
})(typeof window === 'undefined' ? globalThis : window);
