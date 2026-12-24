/* [Gemini] p8-current-effects/device-lab — Khám phá tác dụng của dòng điện trên các thiết bị quen thuộc */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, INK = '#334155', RED = '#b91c1c', BLUE = '#1e3a8a', COPPER = '#b45309';

  var EFFECTS = ['thermal', 'light', 'chemical', 'physiological'];
  var EFFECT_LABEL = {
    thermal: { vi: 'Tác dụng nhiệt', en: 'Thermal effect', color: '#b91c1c' },
    light: { vi: 'Tác dụng phát sáng', en: 'Light effect', color: '#92400e' },
    chemical: { vi: 'Tác dụng hoá học', en: 'Chemical effect', color: '#0369a1' },
    physiological: { vi: 'Tác dụng sinh lí', en: 'Physiological effect', color: '#6d28d9' }
  };
  var DEVICES = [
    {
      id: 'kettle', task: 't-thermal', name: { vi: 'Ấm đun siêu tốc', en: 'Electric kettle' }, main: 'thermal', useful: ['thermal'],
      desc: { vi: 'Dây đốt nóng lên và làm nóng nước.', en: 'The heating wire gets hot and heats the water.' }
    },
    {
      id: 'led', task: 't-light', name: { vi: 'Đèn LED', en: 'LED' }, main: 'light', useful: ['light'],
      desc: { vi: 'Đèn sáng vì dòng điện đi đúng chiều.', en: 'The LED glows because current flows the right way.' }
    },
    {
      id: 'plating', task: 't-chemical', name: { vi: 'Bể mạ copper(II) sulfate', en: 'Copper(II) sulfate bath' }, main: 'chemical', useful: ['chemical'],
      desc: { vi: 'Đồng tách ra từ dung dịch và bám vào thỏi than nối cực âm. Chỉ thầy cô làm thí nghiệm này.', en: 'Copper separates from the solution and settles on the carbon rod joined to the negative pole. Only a teacher does this experiment.' }
    },
    {
      id: 'therapy', task: 't-physio', name: { vi: 'Máy kích thích cơ (y tế)', en: 'Muscle stimulator (medical)' }, main: 'physiological', useful: ['physiological'],
      desc: { vi: 'Dòng điện rất nhỏ làm cơ co lại. Chỉ nhân viên y tế được dùng. Không ai được tự thử dòng điện lên cơ thể.', en: 'A tiny current makes muscles contract. Only medical staff may use it. Nobody may try electric current on the body.' }
    }
  ];
  function find(id) { return DEVICES.find(function (x) { return x.id === id; }) || null; }
  function devices() { return DEVICES.map(function (d) { return { id: d.id, name: d.name, main: d.main, useful: d.useful.slice() }; }); }
  function mainEffect(id) { var d = find(id); return d ? d.main : null; }
  function isUseful(id, effect) { var d = find(id); return !!d && d.useful.indexOf(effect) !== -1; }
  function tasksDone(state) {
    var out = {};
    DEVICES.forEach(function (d) { if (state.tested && state.tested[d.id]) out[d.task] = true; });
    return out;
  }

  /* ---------- drawing (lesson.js holds the same functions for its figures) ---------- */
  function label(x, y, vi, en, fill, size) { return S.t(x, y, vi, en, { size: size || 22, weight: 800, fill: fill || INK }); }
  function sign(x, y, s) { return label(x, y, s, s, s === '+' ? RED : BLUE, 24); }
  function wire(d) { return '<path class="wire" d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function contact(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="4" fill="#fff" stroke="' + INK + '" stroke-width="2"/>'; }
  function lever(x, y, on) {
    return '<path class="switch" d="M' + (x - 19) + ',' + y + ' L' + (x + 19) + ',' + (on ? y : y - 22) + '" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>' + contact(x - 19, y) + contact(x + 19, y);
  }
  /** Low-voltage source with marked poles: + on top, − below; its wires leave at y + 20 and y + 60. */
  function source(x, y) {
    return '<rect class="source" x="' + x + '" y="' + y + '" width="40" height="80" rx="6" fill="#fef3c7" stroke="#b45309" stroke-width="2.5"/>' + sign(x + 20, y + 28, '+') + sign(x + 20, y + 66, '−');
  }
  /** Wall socket with a plug in it: no poles, nothing open. */
  function socket(x, y) {
    return '<rect class="socket" x="' + x + '" y="' + y + '" width="34" height="44" rx="6" fill="#fff" stroke="#64748b" stroke-width="2.5"/><rect x="' + (x + 8) + '" y="' + (y + 12) + '" width="22" height="20" rx="4" fill="' + INK + '"/>';
  }
  /** Kettle standing on its base; origin = left end of the base, 84 wide, 96 high (steam above when on). */
  function kettle(x, y, on, k) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (k || 1) + ')">' +
      '<path d="M18,-66 Q-12,-64 -8,-38 Q-5,-18 10,-20" fill="none" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/>' +
      '<polygon points="60,-58 80,-68 64,-42" fill="#cbd5e1" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<polygon points="18,-72 60,-72 70,-10 8,-10" fill="#e2e8f0" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<rect x="22" y="-80" width="34" height="8" rx="3" fill="#94a3b8"/><rect x="0" y="-9" width="78" height="9" rx="3" fill="' + INK + '"/>' +
      '<path class="coil" d="M18,-22 Q24,-32 30,-22 Q36,-12 42,-22 Q48,-32 54,-22 Q57,-17 60,-22" fill="none" stroke="' + (on ? '#dc2626' : '#94a3b8') + '" stroke-width="4" stroke-linecap="round"/>' +
      '<circle class="light" cx="39" cy="-52" r="5" fill="' + (on ? '#dc2626' : '#94a3b8') + '"/>' +
      (on ? '<path class="steam" d="M84,-74 Q90,-82 84,-90 M94,-70 Q100,-80 94,-88" fill="none" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>' : '') + '</g>';
  }
  /** An LED: (x, y) = middle of its rim; the long leg (left) goes to +, the short leg to −. */
  function led(x, y, on) {
    return '<path class="dome" d="M' + (x - 15) + ',' + y + ' V' + (y - 20) + ' Q' + (x - 15) + ',' + (y - 38) + ' ' + x + ',' + (y - 38) + ' Q' + (x + 15) + ',' + (y - 38) + ' ' + (x + 15) + ',' + (y - 20) + ' V' + y + ' Z" fill="' + (on ? '#fde047' : '#e2e8f0') + '" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<rect x="' + (x - 19) + '" y="' + y + '" width="38" height="6" rx="2" fill="#94a3b8"/>' + wire('M' + (x - 7) + ',' + (y + 6) + ' V' + (y + 44) + ' M' + (x + 7) + ',' + (y + 6) + ' V' + (y + 32)) +
      (on ? '<path class="rays" d="M' + x + ',' + (y - 58) + ' V' + (y - 47) + ' M' + (x - 38) + ',' + (y - 22) + ' H' + (x - 25) + ' M' + (x + 25) + ',' + (y - 22) + ' H' + (x + 38) + ' M' + (x - 29) + ',' + (y - 50) + ' L' + (x - 20) + ',' + (y - 41) + ' M' + (x + 29) + ',' + (y - 50) + ' L' + (x + 20) + ',' + (y - 41) + '" fill="none" stroke="#f59e0b" stroke-width="3.5" stroke-linecap="round"/>' : '');
  }
  /** Carbon rod with its middle at x, from y1 to y2; coat = red-brown copper on the part in the solution (below top). */
  function rod(x, y1, y2, top, coat) {
    return (coat ? '<rect class="copper" x="' + (x - 12) + '" y="' + (top + 4) + '" width="24" height="' + (y2 - top) + '" rx="5" fill="' + COPPER + '"/>' : '') +
      '<rect class="rod" x="' + (x - 7) + '" y="' + y1 + '" width="14" height="' + (y2 - y1) + '" rx="3" fill="#475569"/>';
  }
  function solution(x, y, w, h) { return '<rect class="solution" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="#bae6fd" stroke="#0284c7" stroke-width="2.5"/>'; }
  /** Closed treatment machine on a stand: no cable to anybody. Origin = top left, 96 x 116. */
  function machine(x, y, on) {
    return '<g transform="translate(' + x + ' ' + y + ')"><rect x="0" y="0" width="96" height="100" rx="10" fill="#f5f3ff" stroke="#6d28d9" stroke-width="2.5"/>' +
      '<rect x="10" y="10" width="76" height="44" rx="5" fill="#1e293b"/><path class="pulse" d="' + (on ? 'M16,34 H32 L38,20 L46,48 L52,34 H80' : 'M16,34 H80') + '" fill="none" stroke="' + (on ? '#a7f3d0' : '#64748b') + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M30,66 V88 M19,77 H41" fill="none" stroke="#dc2626" stroke-width="7"/><circle class="light" cx="70" cy="77" r="7" fill="' + (on ? '#22c55e' : '#94a3b8') + '"/>' +
      '<rect x="8" y="100" width="14" height="14" fill="#64748b"/><rect x="74" y="100" width="14" height="14" fill="#64748b"/></g>';
  }
  /** Medical worker in a white coat with one hand on the machine on the right. Origin = middle of the head. */
  function doctor(x, y) {
    return '<g transform="translate(' + x + ' ' + y + ')"><path d="M16,32 L46,46" fill="none" stroke="#94a3b8" stroke-width="11" stroke-linecap="round"/><path d="M16,32 L44,45" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>' +
      '<polygon points="-16,20 16,20 24,96 -24,96" fill="#fff" stroke="#94a3b8" stroke-width="2.5"/><path d="M0,22 V94 M-8,20 Q0,46 8,20" fill="none" stroke="#0369a1" stroke-width="2.5"/>' +
      '<circle cx="0" cy="0" r="16" fill="#fcd9b6" stroke="#92400e" stroke-width="2"/><path d="M-16,-3 Q-14,-19 0,-18 Q14,-19 16,-3 Q0,-13 -16,-3 Z" fill="' + INK + '"/></g>';
  }

  function scene(id, on) {
    var out;
    if (id === 'kettle') out = socket(40, 66) + wire('M70,88 H112 V170 H190') + kettle(190, 176, on, 1.4);
    else if (id === 'led') out = source(24, 40) + wire('M64,60 H120 M158,60 H200 V150 H273 M64,100 H90 V178 H330 V138 H287') + lever(139, 60, on) + led(280, 106, on);
    else if (id === 'plating') out = source(24, 40) + wire('M64,60 H120 M158,60 H230 V80 M64,100 H90 V200 H384 V60 H320 V80') + lever(139, 60, on) +
      solution(196, 104, 160, 84) + rod(230, 80, 172, 104, false) + rod(320, 80, 172, 104, on) + sign(208, 96, '+') + sign(343, 96, '−');
    else out = socket(40, 66) + wire('M70,88 H96 V188 H250 V162') + doctor(176, 62) + machine(222, 60, on);
    var eff = EFFECT_LABEL[find(id).main];
    return S.card(out + (on ? label(200, 232, eff.vi, eff.en, eff.color) : label(200, 232, 'Công tắc mở', 'Switch open', '#475569')), 266).replace('<svg ', '<svg class="kl-svg" ');
  }
  function message(id, on) {
    var d = find(id), eff = EFFECT_LABEL[d.main];
    if (!on) return { vi: d.name.vi + ' đang tắt. Con đoán xem dòng điện sẽ gây ra tác dụng nào?', en: 'The ' + d.name.en.replace(/^[A-Z](?=[a-z])/, function (c) { return c.toLowerCase(); }) + ' is off. Which effect do you think the current will cause?' };
    return { vi: eff.vi + '. ' + d.desc.vi, en: eff.en + '. ' + d.desc.en };
  }
  function altText(id, on) {
    return {
      kettle: { vi: 'Ấm đun cắm vào ổ điện trên tường, ' + (on ? 'dây đốt đỏ và có hơi nước' : 'đang tắt'), en: 'A kettle plugged into a wall socket, ' + (on ? 'its heating wire red, with steam' : 'switched off') },
      led: { vi: 'Mạch điện có nguồn, công tắc ' + (on ? 'đóng' : 'mở') + ' và đèn LED ' + (on ? 'đang sáng' : 'đang tắt') + ', chân dài nối về cực dương', en: 'A circuit with a source, ' + (on ? 'a closed' : 'an open') + ' switch and an LED that is ' + (on ? 'on' : 'off') + ', its long leg toward the positive pole' },
      plating: { vi: 'Hai thỏi than trong dung dịch copper(II) sulfate, công tắc ' + (on ? 'đóng, thỏi nối cực âm có lớp màu đỏ nâu' : 'mở'), en: 'Two carbon rods in copper(II) sulfate solution, ' + (on ? 'switch closed, a red-brown coat on the rod joined to the negative pole' : 'switch open') },
      therapy: { vi: 'Nhân viên y tế đứng cạnh máy kích thích cơ trong phòng khám, máy đang ' + (on ? 'bật' : 'tắt'), en: 'A medical worker beside a muscle stimulator in a clinic, the machine is ' + (on ? 'on' : 'off') }
    }[id];
  }

  function deviceLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi;
    var state = { deviceId: 'kettle', powerOn: false, tested: {} }, reported = {};
    var pic = h('div', { role: 'img', 'data-role': 'scene' });
    var out = h('p.wk-msg', { 'aria-live': 'polite', 'data-role': 'reading' });
    var buttons = DEVICES.map(function (d) {
      return h('button.wk-btn', {
        type: 'button', 'data-value': d.id, 'aria-pressed': 'false',
        onclick: function () {
          if (state.deviceId === d.id) return;
          state.deviceId = d.id; state.powerOn = false; draw();
        }
      }, [bi(d.name)]);
    });
    var switchBtn = h('button.wk-btn', {
      type: 'button', 'data-role': 'switch',
      onclick: function () {
        state.powerOn = !state.powerOn;
        if (state.powerOn) state.tested[state.deviceId] = true;
        draw();
        var done = tasksDone(state);
        Object.keys(done).forEach(function (id) { if (!reported[id]) { reported[id] = true; ctx.done(id); } });
      }
    });
    function draw() {
      pic.innerHTML = scene(state.deviceId, state.powerOn);
      pic.setAttribute('aria-label', KL.i18n.plain(altText(state.deviceId, state.powerOn)));
      buttons.forEach(function (b, i) { b.setAttribute('aria-pressed', DEVICES[i].id === state.deviceId ? 'true' : 'false'); });
      KL.ui.clear(switchBtn);
      switchBtn.appendChild(bi(state.powerOn ? { vi: 'Mở công tắc', en: 'Open switch' } : { vi: 'Đóng công tắc', en: 'Close switch' }));
      KL.ui.clear(out);
      out.appendChild(bi(message(state.deviceId, state.powerOn)));
    }
    host.appendChild(pic);
    host.appendChild(h('div.wk-controls', null, [
      h('div.wk-seg', { role: 'group', 'data-role': 'device', 'aria-label': KL.i18n.plain({ vi: 'Thiết bị', en: 'Device' }) }, buttons), switchBtn
    ]));
    host.appendChild(out);
    host.appendChild(h('p.wk-label', { 'data-role': 'hint' }, [bi({
      vi: 'Đây chỉ là mô phỏng. Con không tháo đồ cắm điện 220 V và không tự dùng máy y tế.',
      en: 'This is only a simulation. Never open mains appliances (220 V) and never use a medical machine yourself.'
    })]));
    draw();
  }

  deviceLab.model = {
    EFFECTS: EFFECTS, devices: devices, mainEffect: mainEffect, isUseful: isUseful, tasksDone: tasksDone, scene: scene, message: message };

  KL.registerWidget('p8-current-effects/device-lab', deviceLab);
})(typeof window === 'undefined' ? globalThis : window);
