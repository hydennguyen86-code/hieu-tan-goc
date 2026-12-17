(function (root) {
  'use strict';

  var KL = root.KL;

  function yoghurt(t, h) {
    var temp = Number(t);
    var hours = Number(h);
    if (temp >= 65) {
      return {
        status: 'killed',
        vi: 'Quá nóng (' + temp + ' °C): vi khuẩn lactic bị chết, sữa không đông.',
        en: 'Too hot (' + temp + ' °C): lactic bacteria die, yoghurt fails to set.',
        color: '#dc2626',
        bg: '#fef2f2'
      };
    }
    if (temp < 38) {
      return {
        status: 'cold',
        vi: 'Hơi nguội (' + temp + ' °C): vi khuẩn hoạt động chậm, sữa chưa đông đạt.',
        en: 'Too cool (' + temp + ' °C): bacteria act slowly, yoghurt stays runny.',
        color: '#2563eb',
        bg: '#eff6ff'
      };
    }
    if (hours < 10) {
      return {
        status: 'short',
        vi: 'Ủ chưa đủ lâu (' + hours + ' giờ): sữa mới sệt nhẹ, cần 10–12 giờ.',
        en: 'Too short (' + hours + ' h): barely thickened, needs 10–12 hours.',
        color: '#d97706',
        bg: '#fffbeb'
      };
    }
    if (hours > 14) {
      return {
        status: 'sour',
        vi: 'Ủ quá lâu (' + hours + ' giờ): lên men quá mức, sữa chua gắt, dễ tách nước.',
        en: 'Too long (' + hours + ' h): over-fermented, overly sour and watery.',
        color: '#b45309',
        bg: '#fef3c7'
      };
    }
    return {
      status: 'good',
      vi: 'Đạt chuẩn SGK (' + temp + ' °C, ' + hours + ' giờ): sữa chua đông mịn! Nhớ cất tủ lạnh.',
      en: 'Textbook match (' + temp + ' °C, ' + hours + ' h): smooth set yoghurt! Chill now.',
      color: '#15803d',
      bg: '#f0fdf4'
    };
  }

  function yoghurtLabWidget(container, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi, svgApi = KL.svg, el = svgApi.el;
    var temp = 30;
    var hours = 6;

    var wrap = h('div', { class: 'wk-wrap' });
    var svg = svgApi.create(400, 175, { alt: { vi: 'Mô phỏng lò ủ sữa chua theo nhiệt độ và thời gian', en: 'Yoghurt incubator simulator by temperature and time' } });
    wrap.appendChild(svg);

    var msg = h('div', { class: 'wk-msg', style: 'margin:8px 0;font-weight:700;' });
    wrap.appendChild(msg);

    var controls = h('div', { style: 'display:flex;flex-direction:column;gap:10px;margin-top:8px;' });

    var tVal = h('span', { class: 'wk-value', style: 'font-weight:700;margin-left:6px;' });
    var tInput = h('input', { type: 'range', min: '25', max: '90', step: '5', value: String(temp), style: 'width:100%;' });
    var tRow = h('label', { style: 'display:flex;flex-direction:column;gap:4px;' }, [
      h('div', {}, [bi({ vi: 'Nhiệt độ nước pha (°C):', en: 'Water temperature (°C):' }, 'span'), tVal]),
      tInput
    ]);

    var hVal = h('span', { class: 'wk-value', style: 'font-weight:700;margin-left:6px;' });
    var hInput = h('input', { type: 'range', min: '4', max: '20', step: '1', value: String(hours), style: 'width:100%;' });
    var hRow = h('label', { style: 'display:flex;flex-direction:column;gap:4px;' }, [
      h('div', {}, [bi({ vi: 'Thời gian ủ ấm (giờ):', en: 'Incubation time (hours):' }, 'span'), hVal]),
      hInput
    ]);

    var btnRow = h('div', { style: 'display:flex;gap:8px;flex-wrap:wrap;' });
    var btnHot = h('button', { type: 'button', class: 'btn btn-ghost' }, [bi({ vi: 'Thử nước nóng 80 °C', en: 'Try hot 80 °C' }, 'span')]);
    var btnStd = h('button', { type: 'button', class: 'btn btn-ghost' }, [bi({ vi: 'Mốc SGK (50 °C, 11 giờ)', en: 'Textbook (50 °C, 11 h)' }, 'span')]);
    btnRow.appendChild(btnHot);
    btnRow.appendChild(btnStd);

    controls.appendChild(tRow);
    controls.appendChild(hRow);
    controls.appendChild(btnRow);
    wrap.appendChild(controls);
    container.appendChild(wrap);

    function render() {
      var res = yoghurt(temp, hours);
      tVal.textContent = temp + ' °C';
      hVal.textContent = hours + ' h';

      while (svg.firstChild) svg.removeChild(svg.firstChild);
      svg.appendChild(el('rect', { x: 4, y: 4, width: 392, height: 167, rx: 12, fill: res.bg, stroke: res.color, 'stroke-width': 2 }));
      svg.appendChild(el('rect', { x: 26, y: 24, width: 140, height: 126, rx: 10, fill: '#ffffff', stroke: res.color, 'stroke-width': 2 }));
      svg.appendChild(svgApi.biText(96, 62, { vi: temp + ' °C', en: temp + ' °C' }, { size: 22, weight: 800, fill: res.color }));
      svg.appendChild(svgApi.biText(96, 114, { vi: hours + ' giờ ủ', en: hours + ' h wait' }, { size: 19, weight: 700, fill: '#334155' }));

      var stateLabel = {
        killed: { vi: 'Hỏng: vi khuẩn chết', en: 'Spoiled: dead' },
        cold:   { vi: 'Chưa đông: hơi nguội', en: 'Runny: too cool' },
        short:  { vi: 'Chưa đông: thiếu giờ', en: 'Runny: too short' },
        sour:   { vi: 'Hỏng: quá chua', en: 'Too sour' },
        good:   { vi: 'Đông mịn, đạt chuẩn', en: 'Smooth & ready' }
      }[res.status];

      svg.appendChild(svgApi.biText(282, 66, stateLabel, { size: 19, weight: 800, fill: res.color }));
      svg.appendChild(svgApi.biText(282, 122, { vi: 'SGK: ~50 °C, 10–12h', en: 'Goal: ~50 °C, 10–12h' }, { size: 19, weight: 600, fill: '#475569' }));

      while (msg.firstChild) msg.removeChild(msg.firstChild);
      msg.appendChild(bi({ vi: res.vi, en: res.en }, 'span'));

      if (temp >= 70 && ctx && ctx.done) ctx.done('b6lm-t1');
      if (res.status === 'good' && ctx && ctx.done) ctx.done('b6lm-t2');
    }

    tInput.addEventListener('input', function () { temp = Number(tInput.value); render(); });
    hInput.addEventListener('input', function () { hours = Number(hInput.value); render(); });
    btnHot.addEventListener('click', function () { temp = 80; hours = 10; tInput.value = '80'; hInput.value = '10'; render(); });
    btnStd.addEventListener('click', function () { temp = 50; hours = 11; tInput.value = '50'; hInput.value = '11'; render(); });

    render();
  }

  yoghurtLabWidget.model = {
    yoghurt: yoghurt
  };

  KL.registerWidget('b6-lab-microbes/yoghurt-lab', yoghurtLabWidget);
})(typeof window === 'undefined' ? globalThis : window);
