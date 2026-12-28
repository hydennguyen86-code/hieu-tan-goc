/* [Gemini] Interactive widget s1-plants-animals/care (grade 1, Tự nhiên và Xã hội).
 * Pure model: plant(water, light) where water in ['none', 'right', 'too-much'] and light in ['sun', 'dark'].
 * Plant is healthy ONLY when water === 'right' && light === 'sun'.
 * Roots are always drawn firmly inside soil (never floating). No exact number of days stated.
 * All code and SVG drawings are original.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var model = {
    plant: function (water, light) {
      if (water === 'right' && light === 'sun') {
        return {
          state: 'healthy',
          code: 'healthy',
          msg: { vi: 'Cây tươi xanh! Tưới vừa đủ và có ánh sáng giúp cây khoẻ.', en: 'Healthy and green! Enough water and sunlight help the plant thrive.' }
        };
      }
      if (water === 'none' && light === 'sun') {
        return {
          state: 'wilted',
          code: 'dry',
          msg: { vi: 'Đất khô, lá rũ xuống vì cây thiếu nước.', en: 'The soil is dry and leaves droop because the plant needs water.' }
        };
      }
      if (water === 'too-much' && light === 'sun') {
        return {
          state: 'wilted',
          code: 'flooded',
          msg: { vi: 'Chậu úng nước làm rễ bị ngợp nên lá vàng héo.', en: 'Too much water floods the roots, turning the leaves yellow and weak.' }
        };
      }
      if (water === 'right' && light === 'dark') {
        return {
          state: 'wilted',
          code: 'pale',
          msg: { vi: 'Tưới đủ nhưng trong tủ tối thiếu ánh sáng, lá nhợt và yếu.', en: 'Watered well, yet the dark cupboard lacks light, so leaves turn pale and weak.' }
        };
      }
      if (water === 'none' && light === 'dark') {
        return {
          state: 'wilted',
          code: 'dry-dark',
          msg: { vi: 'Vừa thiếu nước vừa thiếu ánh sáng nên cây héo yếu.', en: 'Missing both water and light makes the plant droop and weaken.' }
        };
      }
      return {
        state: 'wilted',
        code: 'flooded-dark',
        msg: { vi: 'Vừa úng nước vừa ở trong tủ tối nên cây vàng yếu.', en: 'Flooded roots and no light in the cupboard leave the plant weak.' }
      };
    }
  };

  /* ---------- Reusable SVG art helpers ---------- */
  function sunIcon(cx, cy, r) {
    var s = '';
    for (var i = 0; i < 8; i++) {
      var a = i * Math.PI / 4;
      s += '<line x1="' + (cx + Math.cos(a) * (r + 4)).toFixed(1) + '" y1="' + (cy + Math.sin(a) * (r + 4)).toFixed(1) + '" x2="' + (cx + Math.cos(a) * (r + 11)).toFixed(1) + '" y2="' + (cy + Math.sin(a) * (r + 11)).toFixed(1) + '" stroke="#f59e0b" stroke-width="3.5" stroke-linecap="round"/>';
    }
    return s + '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#fbbf24" stroke="#d97706" stroke-width="2.5"/>';
  }

  function potPlantScene(water, light, settled) {
    var dark = light === 'dark';
    var res = settled ? model.plant(water, light) : { state: 'start', code: 'start' };
    var bg = dark ? '#1e293b' : '#e0f2fe';
    var s = '<rect width="400" height="210" fill="' + bg + '"/>';
    if (!dark) {
      s += sunIcon(338, 44, 18);
    } else {
      // Cupboard walls and shelf lines
      s += '<rect x="18" y="16" width="364" height="178" rx="10" fill="#0f172a" stroke="#475569" stroke-width="4"/>';
    }
    // Table / shelf
    s += '<rect x="0" y="182" width="400" height="28" fill="' + (dark ? '#334155' : '#cbd5e1') + '"/>';

    // Pot with soil cross-section showing roots firmly inside soil
    var soilFill = water === 'none' ? '#c29b70' : (water === 'too-much' ? '#5c3a21' : '#854d0e');
    s += '<polygon points="148,128 252,128 238,184 162,184" fill="#ea580c" stroke="#9a3412" stroke-width="3" stroke-linejoin="round"/>';
    s += '<rect x="142" y="118" width="116" height="14" rx="5" fill="#f97316" stroke="#9a3412" stroke-width="3"/>';
    // Soil window inside pot
    s += '<polygon points="158,134 242,134 232,178 168,178" fill="' + soilFill + '"/>';
    // Pooled water on top if too-much
    if (water === 'too-much') {
      s += '<ellipse cx="200" cy="120" rx="50" ry="7" fill="#38bdf8" opacity="0.85"/>';
    }
    // Roots anchored inside soil (y = 134..172)
    s += '<path d="M200,132 L200,164 M200,142 L182,162 M200,146 L218,166 M200,152 L190,170 M200,156 L212,172" stroke="#fef3c7" stroke-width="3" fill="none" stroke-linecap="round"/>';

    // Stem & leaves depending on settled state
    var leafFill = '#22c55e', leafStroke = '#15803d', droop = false;
    if (settled && res.code === 'healthy') {
      leafFill = '#16a34a'; leafStroke = '#14532d'; droop = false;
    } else if (settled && (res.code === 'pale' || res.code === 'dry-dark')) {
      leafFill = '#d9f99d'; leafStroke = '#65a30d'; droop = true;
    } else if (settled && (res.code === 'flooded' || res.code === 'flooded-dark')) {
      leafFill = '#facc15'; leafStroke = '#a16207'; droop = true;
    } else if (settled && res.code === 'dry') {
      leafFill = '#a3e635'; leafStroke = '#4d7c0f'; droop = true;
    }

    if (droop) {
      s += '<path d="M200,126 Q198,86 218,68" stroke="' + leafStroke + '" stroke-width="6" fill="none" stroke-linecap="round"/>';
      s += '<ellipse cx="180" cy="100" rx="20" ry="10" transform="rotate(28 180 100)" fill="' + leafFill + '" stroke="' + leafStroke + '" stroke-width="2.5"/>';
      s += '<ellipse cx="228" cy="84" rx="20" ry="10" transform="rotate(40 228 84)" fill="' + leafFill + '" stroke="' + leafStroke + '" stroke-width="2.5"/>';
    } else {
      s += '<line x1="200" y1="126" x2="200" y2="54" stroke="' + leafStroke + '" stroke-width="6" stroke-linecap="round"/>';
      s += '<ellipse cx="176" cy="88" rx="22" ry="11" transform="rotate(-24 176 88)" fill="' + leafFill + '" stroke="' + leafStroke + '" stroke-width="2.5"/>';
      s += '<ellipse cx="224" cy="76" rx="22" ry="11" transform="rotate(24 224 76)" fill="' + leafFill + '" stroke="' + leafStroke + '" stroke-width="2.5"/>';
      if (settled && res.code === 'healthy') {
        // Extra bright top flower on healthy plant
        s += '<circle cx="200" cy="48" r="10" fill="#f472b6"/><circle cx="200" cy="48" r="5" fill="#fde047"/>';
      }
    }

    // Water droplets indicator on left
    if (water === 'right') {
      s += '<path d="M90,62 Q82,76 90,82 Q98,76 90,62 Z" fill="#38bdf8" stroke="#0284c7" stroke-width="2"/>';
    } else if (water === 'too-much') {
      s += '<path d="M74,56 Q66,70 74,76 Q82,70 74,56 Z M96,64 Q88,78 96,84 Q104,78 96,64 Z M116,54 Q108,68 116,74 Q124,68 116,54 Z" fill="#38bdf8" stroke="#0284c7" stroke-width="2"/>';
    }
    return '<svg viewBox="0 0 400 210" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
  }

  var art = {
    sunIcon: sunIcon,
    potPlantScene: potPlantScene
  };

  function ensureStyle(ui) {
    ui.addStyle('s1-plants-animals-care', [
      '.pa-wrap{display:flex;flex-direction:column;gap:12px}',
      '.pa-tabs{display:flex;gap:8px}',
      '.pa-tab{flex:1;min-height:56px;border:2px solid #cbd5e1;border-radius:14px;background:#fff;font-weight:700;font-size:17px;cursor:pointer;padding:8px}',
      '.pa-tab.on{background:#15803d;color:#fff;border-color:#14532d}',
      '.pa-stage{background:#f8fafc;border:2px solid #cbd5e1;border-radius:16px;padding:8px}',
      '.pa-stage svg{width:100%;height:auto;display:block;border-radius:10px}',
      '.pa-row{display:flex;gap:8px;flex-wrap:wrap}',
      '.pa-btn{flex:1;min-width:100px;min-height:56px;border:2px solid #94a3b8;border-radius:14px;background:#fff;font-weight:700;font-size:16px;cursor:pointer;padding:8px 10px}',
      '.pa-btn.on{background:#dcfce7;border-color:#15803d;color:#14532d}',
      '.pa-go{width:100%;min-height:60px;border:2px solid #1d4ed8;border-radius:14px;background:#dbeafe;color:#1e3a8a;font-weight:800;font-size:17px;cursor:pointer;padding:8px 12px}',
      '.pa-go:disabled{opacity:.45;cursor:not-allowed}',
      '.pa-msg{padding:12px 14px;border-radius:12px;background:#f1f5f9;font-size:17px;font-weight:600;color:#1e293b;min-height:48px}'
    ].join(''));
  }

  function render(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    ensureStyle(ui);
    var state = {
      tab: 'care',
      // Default on open: no water, sunny
      water: 'none',
      light: 'sun',
      settled: false,
      msg: { vi: 'Con chọn lượng nước và chỗ đặt cây rồi bấm Chờ mấy ngày.', en: 'Pick water and light for the pot, then tap Wait a few days.' },
      // Tab 2 (predict): water = right, light = dark
      guess: null,
      checked: false,
      pMsg: { vi: 'Cây tưới đủ nước nhưng để trong tủ tối. Con đoán cây sẽ thế nào?', en: 'Watered well, yet kept in a dark cupboard. Guess what happens?' }
    };

    var said = state.msg;   // lời mở đầu không tự phát: chỉ đọc sau một cú chạm
    function paint() {
      var at = root.document && root.document.activeElement, role = at && host.contains && host.contains(at) ? at.getAttribute('data-role') : null;
      ui.clear(host);
      var wrap = h('div.pa-wrap');

      wrap.appendChild(h('div.pa-tabs', null, [
        h('button.pa-tab' + (state.tab === 'care' ? '.on' : ''), {
          type: 'button', 'data-role': 'tab-care',
          onclick: function () { state.tab = 'care'; paint(); }
        }, [bi({ vi: 'Chăm cây', en: 'Care' })]),
        h('button.pa-tab' + (state.tab === 'predict' ? '.on' : ''), {
          type: 'button', 'data-role': 'tab-predict',
          onclick: function () { state.tab = 'predict'; paint(); }
        }, [bi({ vi: 'Đoán trước', en: 'Guess first' })])
      ]));

      if (state.tab === 'care') {
        var stage = h('div.pa-stage');
        stage.innerHTML = potPlantScene(state.water, state.light, state.settled);
        wrap.appendChild(stage);

        wrap.appendChild(h('div.pa-row', null, [
          h('button.pa-btn' + (state.water === 'none' ? '.on' : ''), {
            type: 'button', 'data-role': 'water-none',
            onclick: function () { state.water = 'none'; state.settled = false; state.msg = { vi: 'Con không tưới cây. Bấm Chờ mấy ngày để xem nhé.', en: 'You gave no water. Tap Wait a few days to see.' }; paint(); }
          }, [bi({ vi: 'Không tưới', en: 'No water' })]),
          h('button.pa-btn' + (state.water === 'right' ? '.on' : ''), {
            type: 'button', 'data-role': 'water-right',
            onclick: function () { state.water = 'right'; state.settled = false; state.msg = { vi: 'Con tưới vừa đủ. Bấm Chờ mấy ngày để xem nhé.', en: 'You watered just enough. Tap Wait a few days to see.' }; paint(); }
          }, [bi({ vi: 'Tưới vừa đủ', en: 'Just right' })]),
          h('button.pa-btn' + (state.water === 'too-much' ? '.on' : ''), {
            type: 'button', 'data-role': 'water-too-much',
            onclick: function () { state.water = 'too-much'; state.settled = false; state.msg = { vi: 'Con tưới quá nhiều. Bấm Chờ mấy ngày để xem nhé.', en: 'You watered too much. Tap Wait a few days to see.' }; paint(); }
          }, [bi({ vi: 'Tưới quá nhiều', en: 'Too much' })])
        ]));

        wrap.appendChild(h('div.pa-row', null, [
          h('button.pa-btn' + (state.light === 'sun' ? '.on' : ''), {
            type: 'button', 'data-role': 'light-sun',
            onclick: function () { state.light = 'sun'; state.settled = false; state.msg = { vi: 'Cây ở chỗ có nắng. Bấm Chờ mấy ngày để xem nhé.', en: 'The plant is in the sun. Tap Wait a few days to see.' }; paint(); }
          }, [bi({ vi: 'Có nắng', en: 'Sunny' })]),
          h('button.pa-btn' + (state.light === 'dark' ? '.on' : ''), {
            type: 'button', 'data-role': 'light-dark',
            onclick: function () { state.light = 'dark'; state.settled = false; state.msg = { vi: 'Cây ở trong tủ tối. Bấm Chờ mấy ngày để xem nhé.', en: 'The plant is in a dark cupboard. Tap Wait a few days to see.' }; paint(); }
          }, [bi({ vi: 'Trong tủ tối', en: 'Dark cupboard' })])
        ]));

        wrap.appendChild(h('button.pa-go', {
          type: 'button', 'data-role': 'wait-days',
          onclick: function () {
            state.settled = true;
            var r = model.plant(state.water, state.light);
            state.msg = r.msg;
            if (r.state === 'healthy' && ctx && ctx.done) ctx.done('grow-healthy');
            paint();
          }
        }, [bi({ vi: 'Chờ mấy ngày', en: 'Wait a few days' })]));

        wrap.appendChild(h('div.pa-msg', { 'data-role': 'msg-care', 'aria-live': 'polite' }, [bi(state.msg)]));
      } else {
        var pStage = h('div.pa-stage');
        pStage.innerHTML = potPlantScene('right', 'dark', state.checked);
        wrap.appendChild(pStage);

        wrap.appendChild(h('div.pa-row', null, [
          h('button.pa-btn' + (state.guess === 'green' ? '.on' : ''), {
            type: 'button', 'data-role': 'guess-green',
            onclick: function () { state.guess = 'green'; state.checked = false; state.pMsg = { vi: 'Con đoán cây tươi xanh. Bấm Xem kết quả nhé.', en: 'You guessed it stays green. Tap Check.' }; paint(); }
          }, [bi({ vi: 'Đoán: Tươi xanh', en: 'Guess: Stays green' })]),
          h('button.pa-btn' + (state.guess === 'pale' ? '.on' : ''), {
            type: 'button', 'data-role': 'guess-pale',
            onclick: function () { state.guess = 'pale'; state.checked = false; state.pMsg = { vi: 'Con đoán cây nhợt và héo. Bấm Xem kết quả nhé.', en: 'You guessed it turns pale. Tap Check.' }; paint(); }
          }, [bi({ vi: 'Đoán: Nhợt và héo', en: 'Guess: Turns pale' })])
        ]));

        wrap.appendChild(h('button.pa-go', {
          type: 'button', 'data-role': 'check-predict',
          disabled: !state.guess,
          onclick: function () {
            state.checked = true;
            if (state.guess === 'pale') {
              state.pMsg = { vi: 'Đúng rồi! Tưới đủ nhưng thiếu ánh sáng trong tủ tối nên lá nhợt và héo.', en: 'Right! Even with water, no light in the dark cupboard makes leaves pale and weak.' };
              if (ctx && ctx.done) ctx.done('predict-dark');
            } else {
              state.pMsg = { vi: 'Chưa đúng. Cây cần cả nước lẫn ánh sáng; trong tủ tối cây sẽ nhợt và yếu. Con đoán lại nhé.', en: 'Not quite. Plants need both water and light; in the dark it weakens. Try again.' };
            }
            paint();
          }
        }, [bi({ vi: 'Xem kết quả', en: 'Check' })]));

        wrap.appendChild(h('div.pa-msg', { 'data-role': 'msg-predict', 'aria-live': 'polite' }, [bi(state.pMsg)]));
      }

      host.appendChild(wrap);
      if (role) { var back = host.querySelector('[data-role="' + role + '"]'); if (back) back.focus(); }
      var now = state.tab === 'care' ? state.msg : state.pMsg;
      if (now !== said) { said = now; if (KL.speak) KL.speak.say(now); }
    }

    paint();
  }

  render.model = model;
  render.art = art;
  KL.registerWidget('s1-plants-animals/care', render);
})(typeof window !== 'undefined' ? window : globalThis);
