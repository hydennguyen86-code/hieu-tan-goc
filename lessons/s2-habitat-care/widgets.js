/* [Gemini] s2-habitat-care/pond widget — Simple pond habitat care simulator (grade 2, TN&XH).
 * Model: apply(state, action), stay(animal, state).
 * Each bar (water, shelter, food) is clamped to 0..4; good actions never decrease any bar.
 * Animals leave when their needs are not met (never drawn dead or injured).
 * All code and SVG drawings are original.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;

  var INIT = { water: 2, shelter: 2, food: 2 };

  var ACTIONS = {
    scoop: {
      vi: 'Vớt rác', en: 'Scoop rubbish',
      delta: { water: 1, shelter: 0, food: 0 },
      good: true,
      msgVi: 'Ao bớt rác, nước trong hơn.',
      msgEn: 'There is less rubbish and the water is clearer.'
    },
    plant: {
      vi: 'Trồng cây ven bờ', en: 'Plant bank trees',
      delta: { water: 0, shelter: 1, food: 1 },
      good: true,
      msgVi: 'Thêm cây xanh ven bờ giúp con vật có thêm chỗ trú và thức ăn.',
      msgEn: 'Bank trees give animals more shelter and food.'
    },
    soap: {
      vi: 'Đổ nước xà phòng', en: 'Pour soapy water',
      delta: { water: -2, shelter: 0, food: -1 },
      good: false,
      msgVi: 'Nước xà phòng làm ao đục, giảm nước sạch và thức ăn.',
      msgEn: 'Soapy water clouds the pond and reduces clean water and food.'
    },
    fill: {
      vi: 'Lấp nửa ao', en: 'Fill half the pond',
      delta: { water: -1, shelter: -2, food: -1 },
      good: false,
      msgVi: 'Lấp nửa ao làm thu hẹp chỗ ở, nước và thức ăn đều giảm.',
      msgEn: 'Filling half the pond shrinks shelter, water and food.'
    }
  };

  function clamp(v) { return Math.max(0, Math.min(4, v)); }

  function apply(state, action) {
    var s = state || INIT;
    if (action === 'reset') return { water: INIT.water, shelter: INIT.shelter, food: INIT.food };
    var a = ACTIONS[action];
    if (!a) return { water: clamp(s.water), shelter: clamp(s.shelter), food: clamp(s.food) };
    return {
      water: clamp(s.water + a.delta.water),
      shelter: clamp(s.shelter + a.delta.shelter),
      food: clamp(s.food + a.delta.food)
    };
  }

  function stay(animal, state) {
    var s = state || INIT;
    if (animal === 'fish') return s.water >= 2 && s.food >= 1;
    if (animal === 'frog') return s.water >= 1 && s.shelter >= 2;
    if (animal === 'dragonfly') return s.shelter >= 2 && s.food >= 2;
    if (animal === 'lotus') return s.water >= 1 && s.shelter >= 1;
    return false;
  }

  function drawPondSvg(state, predictMode, treesCut) {
    var title = '';
    var s = state || INIT;
    var waterFill = s.water >= 3 ? '#7dd3fc' : (s.water === 2 ? '#bae6fd' : (s.water === 1 ? '#cbd5e1' : '#a8a29e'));
    var bankFill = s.shelter >= 2 ? '#bbf7d0' : '#e7e5e4';
    var out = '<rect width="400" height="220" rx="14" fill="#e0f2fe"/>';
    // Ground / bank
    out += '<path d="M0,118 L400,118 L400,220 L0,220 Z" fill="' + bankFill + '"/>';
    // Pond water ellipse (shrinks visually when shelter is 0)
    var rx = s.shelter === 0 ? 110 : (s.shelter === 1 ? 130 : 158);
    out += '<ellipse cx="200" cy="166" rx="' + rx + '" ry="44" fill="' + waterFill + '" stroke="#0369a1" stroke-width="2.5"/>';

    // Bank trees (hidden if treesCut in predict mode, or count depends on shelter)
    var treeCount = predictMode ? (treesCut ? 0 : 3) : Math.min(3, Math.max(0, s.shelter));
    var treeXs = [52, 118, 344];
    for (var i = 0; i < treeCount; i++) {
      var tx = treeXs[i];
      out += '<g class="obj-tree">' +
        '<rect x="' + (tx - 6) + '" y="76" width="12" height="46" rx="3" fill="#92400e"/>' +
        '<circle cx="' + tx + '" cy="64" r="24" fill="#16a34a" stroke="#14532d" stroke-width="2"/>' +
        '</g>';
    }
    if (predictMode && treesCut) {
      // Stumps on bank
      for (var k = 0; k < 3; k++) {
        out += '<rect x="' + (treeXs[k] - 7) + '" y="108" width="14" height="14" rx="2" fill="#92400e" stroke="#78350f" stroke-width="1.5"/>';
      }
    }

    if (predictMode) {
      // Kingfisher perched on tree 0 (flies away if treesCut)
      if (!treesCut) {
        out += '<g class="obj-kingfisher">' +
          '<ellipse cx="70" cy="54" rx="12" ry="8" fill="#0284c7" stroke="#0c4a6e" stroke-width="1.8"/>' +
          '<circle cx="80" cy="48" r="6" fill="#0284c7" stroke="#0c4a6e" stroke-width="1.8"/>' +
          '<polygon points="86,47 97,50 86,52" fill="#f97316"/>' +
          '<circle cx="81" cy="47" r="1.4" fill="#ffffff"/>' +
          '</g>';
      } else {
        // Flying away top right
        out += '<g class="obj-kingfisher">' +
          '<ellipse cx="342" cy="34" rx="11" ry="6" fill="#0284c7" stroke="#0c4a6e" stroke-width="1.8"/>' +
          '<path d="M332,32 Q342,18 354,28" fill="none" stroke="#0c4a6e" stroke-width="2.5"/>' +
          '<polygon points="353,33 363,35 353,37" fill="#f97316"/>' +
          '</g>';
      }
      // Perch fish in water
      out += '<g class="obj-fish">' +
        '<ellipse cx="164" cy="172" rx="18" ry="10" fill="#fb923c" stroke="#9a3412" stroke-width="2"/>' +
        '<polygon points="146,172 136,164 136,180" fill="#fb923c" stroke="#9a3412" stroke-width="1.8"/>' +
        '<circle cx="174" cy="170" r="2" fill="#1e293b"/>' +
        '</g>';
      // Pond snail on pond bottom
      out += '<g class="obj-snail">' +
        '<circle cx="252" cy="186" r="10" fill="#a16207" stroke="#713f12" stroke-width="2"/>' +
        '<circle cx="252" cy="186" r="4" fill="none" stroke="#fef08a" stroke-width="1.6"/>' +
        '<ellipse cx="264" cy="192" rx="8" ry="4" fill="#d97706"/>' +
        '</g>';
      title = T(200, 26, treesCut ? 'Chim bói cá bay đi' : 'Ao có cây ven bờ', treesCut ? 'Kingfisher flew away' : 'Pond with bank trees', { size: 22, weight: 800, fill: '#1e293b' });
    } else {
      // Lotus (left water)
      if (stay('lotus', s)) {
        out += '<g class="obj-lotus">' +
          '<ellipse cx="118" cy="156" rx="22" ry="8" fill="#16a34a" stroke="#14532d" stroke-width="1.8"/>' +
          '<path d="M112,152 Q118,134 124,152 Z" fill="#f472b6" stroke="#be185d" stroke-width="1.6"/>' +
          '</g>';
      } else {
        out += '<g class="obj-lotus"><ellipse cx="118" cy="158" rx="20" ry="6" fill="#a8a29e" stroke="#57534e" stroke-width="1.8"/><path d="M118,156 Q116,144 126,146" fill="none" stroke="#57534e" stroke-width="2.4" stroke-linecap="round"/></g>';
      }
      // Fish (centre water)
      if (stay('fish', s)) {
        out += '<g class="obj-fish">' +
          '<ellipse cx="206" cy="174" rx="18" ry="10" fill="#fb923c" stroke="#9a3412" stroke-width="2"/>' +
          '<polygon points="188,174 178,166 178,182" fill="#fb923c" stroke="#9a3412" stroke-width="1.8"/>' +
          '<circle cx="216" cy="172" r="2" fill="#1e293b"/>' +
          '</g>';
      }
      // Frog (right bank edge)
      if (stay('frog', s)) {
        out += '<g class="obj-frog">' +
          '<ellipse cx="294" cy="136" rx="14" ry="10" fill="#22c55e" stroke="#14532d" stroke-width="2"/>' +
          '<circle cx="288" cy="126" r="4" fill="#ffffff" stroke="#14532d" stroke-width="1.5"/>' +
          '<circle cx="300" cy="126" r="4" fill="#ffffff" stroke="#14532d" stroke-width="1.5"/>' +
          '<circle cx="288" cy="126" r="1.6" fill="#1e293b"/><circle cx="300" cy="126" r="1.6" fill="#1e293b"/>' +
          '</g>';
      }
      // Dragonfly (above water, centre-right)
      if (stay('dragonfly', s)) {
        out += '<g class="obj-dragonfly">' +
          '<line x1="212" y1="86" x2="244" y2="86" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>' +
          '<ellipse cx="222" cy="76" rx="12" ry="4" fill="#bae6fd" stroke="#0369a1" stroke-width="1.4"/>' +
          '<ellipse cx="222" cy="96" rx="12" ry="4" fill="#bae6fd" stroke="#0369a1" stroke-width="1.4"/>' +
          '<circle cx="246" cy="86" r="4" fill="#0369a1"/>' +
          '</g>';
      }
      title = T(200, 26, 'Mô hình ao đơn giản', 'Simple pond model', { size: 22, weight: 800, fill: '#1e293b' });
    }
    return '<svg viewBox="0 0 400 256" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="256" rx="14" fill="#e0f2fe"/><g transform="translate(0 36)">' + out + '</g>' + title + '</svg>';
  }

  function mount(el, ctx) {
    var h = KL.ui.h;
    var state = apply(INIT, 'reset');
    var mode = 'pond'; // 'pond' | 'predict'
    var harmed = false;
    var guess = null;
    var revealed = false;
    var lastFocus = null;
    var msg = {
      vi: 'Đây là mô hình đơn giản. Con bấm từng việc xem ao và các con vật đổi ra sao nhé.',
      en: 'This is a simple model. Tap an action to see how the pond and animals change.'
    };

    function say(vi, en) {
      msg = { vi: vi, en: en };
      if (KL.speak && KL.speak.say) KL.speak.say({ vi: vi, en: en });
    }

    function barRow(vi, en, val) {
      var pips = [];
      for (var i = 0; i < 4; i++) {
        pips.push(h('span', {
          'class': 'pond-pip' + (i < val ? ' on' : ''),
          style: 'display:inline-block;width:22px;height:14px;border-radius:4px;margin-right:4px;background:' + (i < val ? '#16a34a' : '#e2e8f0') + ';'
        }, ''));
      }
      return h('div', { 'class': 'pond-bar', style: 'display:flex;align-items:center;gap:8px;margin:4px 0;' }, [
        h('span', { style: 'min-width:110px;font-weight:700;' }, KL.ui.bi({ vi: vi, en: en })),
        h('span', {}, pips),
        h('span', { style: 'font-weight:700;' }, val + '/4')
      ]);
    }

    function render() {
      el.innerHTML = '';
      var tabPond = h('button', {
        type: 'button',
        'data-k': 'tab-pond',
        'class': 'btn' + (mode === 'pond' ? ' btn-primary' : ''),
        style: 'min-height:56px;min-width:120px;',
        'aria-pressed': String(mode === 'pond'),
        onclick: function () {
          mode = 'pond';
          lastFocus = 'tab-pond';
          say('Con bấm từng việc để xem nước sạch, chỗ ở và thức ăn thay đổi thế nào.', 'Tap each action to see how clean water, shelter and food change.');
          render();
        }
      }, KL.ui.bi({ vi: 'Thử với ao', en: 'Try the pond' }));

      var tabPred = h('button', {
        type: 'button',
        'data-k': 'tab-predict',
        'class': 'btn' + (mode === 'predict' ? ' btn-primary' : ''),
        style: 'min-height:56px;min-width:120px;',
        'aria-pressed': String(mode === 'predict'),
        onclick: function () {
          mode = 'predict';
          lastFocus = 'tab-predict';
          say('Đoán xem: nếu chặt hết cây quanh ao, con vật nào mất chỗ đậu và chỗ trú trước?', 'Predict: if all trees around the pond are cut, which animal loses shelter first?');
          render();
        }
      }, KL.ui.bi({ vi: 'Đoán trước', en: 'Predict' }));

      var svgWrap = h('div', { 'class': 'pond-stage', 'data-role': 'hc-board', 'data-water': state.water, 'data-shown': revealed ? '1' : '0' }, '');
      svgWrap.innerHTML = drawPondSvg(state, mode === 'predict', revealed);

      var controls;
      if (mode === 'pond') {
        var actionOrder = ['scoop', 'soap', 'plant', 'fill'];
        var btns = actionOrder.map(function (key) {
          var a = ACTIONS[key];
          return h('button', {
            type: 'button',
            'data-k': 'act-' + key,
            'class': 'btn',
            style: 'min-height:56px;margin:4px;',
            onclick: function () {
              state = apply(state, key);
              lastFocus = 'act-' + key;
              if (a.good) {
                ctx.done('help-pond');
              } else {
                harmed = true;
              }
              var leftCount = ['fish', 'frog', 'dragonfly'].filter(function (an) { return !stay(an, state); }).length;
              var extraVi = leftCount > 0 ? ' Có con vật đã rời đi.' : ' Các con vật vẫn ở ao.';
              var extraEn = leftCount > 0 ? ' Some animals have left.' : ' The animals are still at the pond.';
              if (!stay('lotus', state)) { extraVi += ' Cây sen không đi được nên héo dần.'; extraEn += ' The lotus cannot move, so it wilts.'; }
              say(a.msgVi + extraVi, a.msgEn + extraEn);
              render();
            }
          }, KL.ui.bi({ vi: a.vi, en: a.en }));
        });
        btns.push(h('button', {
          type: 'button',
          'data-k': 'act-reset',
          'class': 'btn',
          style: 'min-height:56px;margin:4px;',
          onclick: function () {
            state = apply(state, 'reset');
            lastFocus = 'act-reset';
            if (harmed) ctx.done('harm-pond');
            say('Đã đưa ao về trạng thái ban đầu.', 'The pond is back to how it started.');
            render();
          }
        }, KL.ui.bi({ vi: 'Làm lại từ đầu', en: 'Start again' })));

        controls = h('div', { 'class': 'pond-controls' }, [
          h('div', { 'class': 'pond-bars', style: 'margin:8px 0;' }, [
            barRow('Nước sạch', 'Clean water', state.water),
            barRow('Chỗ ở', 'Shelter', state.shelter),
            barRow('Thức ăn', 'Food', state.food)
          ]),
          h('div', { 'class': 'pond-btns', style: 'display:flex;flex-wrap:wrap;gap:6px;' }, btns)
        ]);
      } else {
        var choices = [
          { id: 'kingfisher', vi: 'Chim bói cá', en: 'Kingfisher' },
          { id: 'perch', vi: 'Cá rô', en: 'Perch fish' },
          { id: 'snail', vi: 'Ốc', en: 'Pond snail' }
        ];
        var choiceBtns = choices.map(function (c) {
          return h('button', {
            type: 'button',
            'data-k': 'pred-' + c.id,
            'class': 'btn' + (guess === c.id ? ' btn-primary' : ''),
            style: 'min-height:56px;margin:4px;',
            'aria-pressed': String(guess === c.id),
            onclick: function () {
              guess = c.id;
              revealed = false;
              lastFocus = 'pred-' + c.id;
              say('Con đã chọn ' + c.vi + '. Bấm Xem thử để kiểm tra nhé.', 'You picked ' + c.en + '. Tap Try it to see.');
              render();
            }
          }, KL.ui.bi({ vi: c.vi, en: c.en }));
        });
        var runBtn = h('button', {
          type: 'button',
          'data-k': 'pred-run',
          'class': 'btn btn-primary',
          style: 'min-height:56px;margin:4px;',
          onclick: function () {
            lastFocus = 'pred-run';
            if (!guess) {
              say('Con chọn một con vật để đoán trước rồi mới bấm Xem thử nhé.', 'Pick an animal to guess first before tapping Try it.');
              render();
              return;
            }
            revealed = true;
            ctx.done('predict-cut');
            if (guess === 'kingfisher') {
              say('Đúng rồi! Chặt hết cây quanh ao thì chim bói cá mất chỗ đậu và chỗ trú nên bay đi trước.', 'Right! Cutting bank trees leaves the kingfisher with no perch or shelter, so it flies away first.');
            } else {
              say('Con xem hình nhé: cá rô và ốc vẫn ở dưới nước, còn chim bói cá mất cành cây đậu nên bay đi trước.', 'Look at the picture: the fish and snail stay in water, while the kingfisher loses its perch and flies away first.');
            }
            render();
          }
        }, KL.ui.bi({ vi: 'Xem thử', en: 'Try it' }));

        controls = h('div', { 'class': 'pond-predict' }, [
          h('p', { style: 'font-weight:700;margin:6px 0;' }, KL.ui.bi({
            vi: 'Chặt hết cây quanh ao thì con vật nào mất chỗ đậu và chỗ trú trước?',
            en: 'If all trees around the pond are cut, which animal loses its perch and shelter first?'
          })),
          h('div', { style: 'display:flex;flex-wrap:wrap;gap:6px;' }, choiceBtns.concat([runBtn]))
        ]);
      }

      var msgBox = h('div', { 'class': 'widget-msg', role: 'status', 'aria-live': 'polite', style: 'margin-top:8px;font-weight:600;' },
        KL.ui.bi(msg));

      el.appendChild(h('div', { 'class': 'pond-widget' }, [
        h('div', { 'class': 'pond-tabs', style: 'display:flex;gap:8px;margin-bottom:8px;' }, [tabPond, tabPred]),
        svgWrap,
        controls,
        msgBox
      ]));

      if (lastFocus && el.querySelector) {
        var btn = el.querySelector('[data-k="' + lastFocus + '"]');
        if (btn && btn.focus) btn.focus();
      }
    }

    render();
  }

  mount.model = { apply: apply, stay: stay, INIT: INIT, ACTIONS: ACTIONS };
  KL.registerWidget('s2-habitat-care/pond', mount);
})(typeof window !== 'undefined' ? window : globalThis);
