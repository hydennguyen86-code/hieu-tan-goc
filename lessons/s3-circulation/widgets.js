(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;
  var arrows = [
    [112, 102, 112, 30], [288, 30, 288, 102],
    [288, 142, 288, 193], [112, 193, 112, 142]
  ];
  var stages = [
    { vi: 'Tim đưa máu lên phổi.', en: 'The heart sends blood to the lungs.' },
    { vi: 'Máu từ phổi trở về tim.', en: 'Blood returns from the lungs to the heart.' },
    { vi: 'Tim đưa máu đi khắp cơ thể.', en: 'The heart sends blood around the body.' },
    { vi: 'Máu từ cơ thể trở về tim.', en: 'Blood returns from the body to the heart.' }
  ];

  var model = {
    nextStage: function (stage) { return (stage + 1) % stages.length; },
    pulseCount: function (mode, seconds) {
      var beatsPerMinute = mode === 'run' ? 108 : 72;
      var elapsed = Math.min(10, Math.max(0, seconds));
      return Math.floor(elapsed * beatsPerMinute / 60);
    }
  };

  function pulseLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi;
    var stage = -1, trips = 0, mode = 'rest', elapsed = 0;
    var measured = { rest: false, run: false };
    var art = h('div');
    var route = h('div.wk-msg', { 'aria-live': 'polite' });
    var readout = h('div.wk-value', { 'aria-live': 'polite' });
    var hint = h('div.wk-msg');
    var pulseArt = h('div');
    var controls = h('div.wk-controls');
    var pulseControls = h('div.wk-controls');
    KL.ui.addStyle('s3-circulation', '.s3-pulse .wk-btn{min-height:48px}.s3-pulse .wk-controls{display:flex;flex-wrap:wrap;gap:.5rem;margin:.5rem 0}.s3-pulse svg{display:block;width:100%;max-width:400px;margin:auto}');
    var lab = h('div.s3-pulse');
    host.appendChild(lab);

    function button(label, handler) {
      return h('button.wk-btn', { type: 'button', onclick: handler }, bi(label));
    }

    var step = button({ vi: 'Theo dấu máu', en: 'Follow the blood' }, function () {
      stage = model.nextStage(stage);
      trips += 1;
      drawRoute();
      if (trips >= stages.length) ctx.done('loop');
    });
    controls.appendChild(step);
    var rest = button({ vi: 'Ngồi yên', en: 'Sitting still' }, function () { choose('rest'); });
    var run = button({ vi: 'Sau khi chạy', en: 'After running' }, function () { choose('run'); });
    var count = button({ vi: 'Đếm 10 giây', en: 'Count 10 seconds' }, function () {
      elapsed = 10;
      measured[mode] = true;
      drawPulse();
      ctx.done(mode);
      if (measured.rest && measured.run) ctx.done('compare');
    });
    pulseControls.appendChild(rest);
    pulseControls.appendChild(run);
    pulseControls.appendChild(count);
    lab.append(art, controls, route, bi({ vi: 'Nhịp mạch mô phỏng', en: 'Sample pulse counts' }, 'p', 'wk-label'), pulseControls, pulseArt, readout, hint);

    function choose(next) {
      mode = next;
      elapsed = 0;
      drawPulse();
    }

    function drawRoute() {
      var drawing = '';
      arrows.forEach(function (points, index) {
        drawing += S.arrow(points[0], points[1], points[2], points[3], index === stage ? '#be123c' : '#64748b', index === stage ? 8 : 3);
      });
      drawing += '<path d="M200 142 C137 100 164 70 200 92 C236 70 263 100 200 142Z" fill="#e11d48"/>' +
        S.t(200, 168, 'Tim', 'Heart', { size: 22, fill: '#be123c', weight: 800 }) +
        S.t(200, 29, 'Phổi', 'Lungs', { size: 22, fill: '#1e293b', weight: 800 }) +
        S.t(200, 222, 'Cơ thể', 'Body', { size: 22, fill: '#1e293b', weight: 800 });
      art.innerHTML = S.card(drawing, 256);
      var svg = art.firstElementChild;
      svg.setAttribute('aria-hidden', 'true');
      KL.ui.clear(route);
      route.appendChild(bi(stages[stage] || { vi: 'Bấm để xem máu đi đâu.', en: 'Press to see where blood goes.' }));
    }

    function drawPulse() {
      rest.setAttribute('aria-pressed', String(mode === 'rest'));
      run.setAttribute('aria-pressed', String(mode === 'run'));
      KL.ui.clear(readout);
      KL.ui.clear(hint);
      var total = model.pulseCount(mode, elapsed);
      KL.ui.clear(pulseArt);
      if (elapsed) {
        var dots = '';
        for (var i = 0; i < total; i++) {
          dots += '<circle cx="' + (38 + i * 19) + '" cy="28" r="6" fill="#be123c"/>';
        }
        pulseArt.innerHTML = S.card(dots, 56);
        pulseArt.firstElementChild.setAttribute('aria-hidden', 'true');
      }
      readout.appendChild(bi(elapsed ? {
        vi: total + ' nhịp trong 10 giây',
        en: total + ' beats in 10 seconds'
      } : {
        vi: 'Bấm đếm để xem kết quả.',
        en: 'Press count to see the result.'
      }));
      if (measured.rest && measured.run) {
        hint.appendChild(bi({
          vi: 'Ngồi yên: ' + model.pulseCount('rest', 10) + ' nhịp. Sau khi chạy: ' + model.pulseCount('run', 10) + ' nhịp. Hai lần đều đếm 10 giây.',
          en: 'Sitting: ' + model.pulseCount('rest', 10) + ' beats. After running: ' + model.pulseCount('run', 10) + ' beats. Both counts last 10 seconds.'
        }));
      }
    }

    drawRoute();
    drawPulse();
  }

  pulseLab.model = model;
  KL.registerWidget('s3-circulation/pulse-lab', pulseLab);
})(typeof window !== 'undefined' ? window : globalThis);
