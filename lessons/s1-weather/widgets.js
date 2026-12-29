/* [Gemini] s1-weather widgets (grade 1, Tự nhiên và Xã hội).
 * "watch": a window overlooking a yard with a tree, small bunting flags, clouds, sun and puddles.
 * Learners tap Morning / Noon / Afternoon across 2 days to watch weather change, then match each part
 * with the right weather picture card (sunny, rainy, windy). Includes a "Predict" tab where dark clouds
 * and strong wind hint at upcoming rain ("this time it rains", never "always rains").
 * Pure model: KL.widgets['s1-weather/watch'].model (s1-weather.test.js).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var DAYS = ['day1', 'day2'];
  var PARTS = ['morning', 'noon', 'afternoon'];
  var CARDS = ['sunny', 'rainy', 'windy'];

  var SCHEDULE = {
    day1: { morning: 'sunny', noon: 'windy', afternoon: 'rainy' },
    day2: { morning: 'rainy', noon: 'sunny', afternoon: 'windy' }
  };

  var DAY_LABEL = {
    day1: { vi: 'Ngày 1', en: 'Day 1' },
    day2: { vi: 'Ngày 2', en: 'Day 2' }
  };
  var PART_LABEL = {
    morning: { vi: 'Buổi sáng', en: 'Morning' },
    noon: { vi: 'Buổi trưa', en: 'Noon' },
    afternoon: { vi: 'Buổi chiều', en: 'Afternoon' }
  };
  var CARD_LABEL = {
    sunny: { vi: 'Trời nắng', en: 'Sunny' },
    rainy: { vi: 'Trời mưa', en: 'Rainy' },
    windy: { vi: 'Có gió', en: 'Windy' }
  };

  var model = {
    DAYS: DAYS,
    PARTS: PARTS,
    CARDS: CARDS,
    /** Pure lookup: weather ('sunny' | 'rainy' | 'windy') for a given day and part of day. */
    weatherAt: function (day, part) {
      return SCHEDULE[day] && SCHEDULE[day][part] ? SCHEDULE[day][part] : null;
    },
    /** Pure check: does the chosen card match the weather at (day, part)? */
    match: function (day, part, card) {
      var actual = model.weatherAt(day, part);
      return !!actual && card === actual;
    },
    /** Pure outcome for the Predict tab: dark clouds + strong wind -> this time it rains. */
    predictOutcome: function () { return 'rainy'; }
  };

  /* ---------- SVG drawing helpers ---------- */
  function sunSvg(cx, cy, r) {
    var s = '';
    for (var i = 0; i < 8; i++) {
      var a = i * Math.PI / 4;
      s += '<line x1="' + (cx + Math.cos(a) * (r + 5)).toFixed(1) + '" y1="' + (cy + Math.sin(a) * (r + 5)).toFixed(1) + '" x2="' + (cx + Math.cos(a) * (r + 13)).toFixed(1) + '" y2="' + (cy + Math.sin(a) * (r + 13)).toFixed(1) + '" stroke="#f59e0b" stroke-width="4" stroke-linecap="round"/>';
    }
    return s + '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#fbbf24" stroke="#f59e0b" stroke-width="3"/>';
  }
  function cloudSvg(cx, cy, s, fill) {
    var c = fill || '#ffffff', st = fill === '#64748b' ? '#475569' : '#94a3b8';
    return '<g transform="translate(' + cx + ' ' + cy + ') scale(' + s + ')">' +
      '<path d="M-36,14 H36 Q48,14 48,2 Q48,-10 34,-10 Q32,-28 12,-28 Q-2,-28 -10,-16 Q-26,-20 -34,-6 Q-46,-4 -46,6 Q-46,14 -36,14 Z" fill="' + c + '" stroke="' + st + '" stroke-width="3" stroke-linejoin="round"/></g>';
  }
  function windLines(x, y) {
    return '<path d="M' + x + ',' + y + ' H' + (x + 56) + ' Q' + (x + 68) + ',' + y + ' ' + (x + 68) + ',' + (y - 9) + ' Q' + (x + 68) + ',' + (y - 16) + ' ' + (x + 58) + ',' + (y - 16) + '" fill="none" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M' + (x + 12) + ',' + (y + 18) + ' H' + (x + 74) + ' Q' + (x + 86) + ',' + (y + 18) + ' ' + (x + 86) + ',' + (y + 27) + ' Q' + (x + 86) + ',' + (y + 34) + ' ' + (x + 76) + ',' + (y + 34) + '" fill="none" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>';
  }
  function rainDrops(xs, y0) {
    return xs.map(function (x, i) {
      var y = y0 + (i % 2) * 18;
      return '<line x1="' + x + '" y1="' + y + '" x2="' + (x - 6) + '" y2="' + (y + 18) + '" stroke="#2563eb" stroke-width="4" stroke-linecap="round"/>';
    }).join('');
  }
  function yardTree(x, gy, bent) {
    if (bent) {
      return '<path d="M' + x + ',' + gy + ' Q' + (x + 6) + ',' + (gy - 32) + ' ' + (x + 16) + ',' + (gy - 58) + '" fill="none" stroke="#92400e" stroke-width="11" stroke-linecap="round"/>' +
        '<ellipse cx="' + (x + 26) + '" cy="' + (gy - 72) + '" rx="34" ry="26" fill="#22c55e" stroke="#15803d" stroke-width="3"/>' +
        '<ellipse cx="' + (x + 56) + '" cy="' + (gy - 82) + '" rx="7" ry="4" fill="#16a34a" transform="rotate(-18 ' + (x + 56) + ' ' + (gy - 82) + ')"/>' +
        '<ellipse cx="' + (x + 68) + '" cy="' + (gy - 60) + '" rx="6" ry="3.5" fill="#16a34a" transform="rotate(14 ' + (x + 68) + ' ' + (gy - 60) + ')"/>';
    }
    return '<rect x="' + (x - 6) + '" y="' + (gy - 58) + '" width="12" height="58" rx="3" fill="#92400e"/>' +
      '<circle cx="' + x + '" cy="' + (gy - 76) + '" r="30" fill="#22c55e" stroke="#15803d" stroke-width="3"/>';
  }
  function bunting(flying) {
    var s = '<line x1="210" y1="126" x2="210" y2="196" stroke="#78350f" stroke-width="4"/><line x1="354" y1="126" x2="354" y2="196" stroke="#78350f" stroke-width="4"/>';
    if (flying) {
      s += '<path d="M210,132 Q282,124 354,132" fill="none" stroke="#475569" stroke-width="2.5"/>';
      var cols = ['#ef4444', '#facc15', '#3b82f6'];
      [234, 276, 318].forEach(function (fx, i) {
        s += '<polygon points="' + fx + ',130 ' + (fx + 24) + ',124 ' + (fx + 18) + ',144" fill="' + cols[i] + '" stroke="#1e293b" stroke-width="1.5"/>';
      });
    } else {
      s += '<path d="M210,132 Q282,148 354,132" fill="none" stroke="#475569" stroke-width="2.5"/>';
      var cols2 = ['#ef4444', '#facc15', '#3b82f6'];
      [236, 276, 316].forEach(function (fx, i) {
        s += '<polygon points="' + fx + ',138 ' + (fx + 16) + ',138 ' + (fx + 8) + ',158" fill="' + cols2[i] + '" stroke="#1e293b" stroke-width="1.5"/>';
      });
    }
    return s;
  }

  function windowScene(weather, matchedCard) {
    var sky = weather === 'rainy' ? '#cbd5e1' : (weather === 'windy' ? '#dbeafe' : '#bae6fd');
    var out = '<rect width="400" height="236" rx="16" fill="#fef3c7"/>';
    /* Window pane */
    out += '<rect x="24" y="18" width="352" height="196" rx="10" fill="' + sky + '"/>';
    /* Ground */
    out += '<rect x="24" y="168" width="352" height="46" fill="#86efac"/>';
    if (weather === 'sunny') {
      out += sunSvg(312, 64, 22) + cloudSvg(116, 62, 0.72, '#ffffff');
      out += yardTree(112, 188, false) + bunting(false);
    } else if (weather === 'windy') {
      out += cloudSvg(110, 56, 0.75, '#f1f5f9') + cloudSvg(294, 52, 0.7, '#f1f5f9') + windLines(198, 76);
      out += yardTree(106, 188, true) + bunting(true);
    } else if (weather === 'rainy') {
      out += cloudSvg(124, 54, 0.85, '#64748b') + cloudSvg(274, 58, 0.85, '#64748b');
      out += rainDrops([92, 134, 178, 224, 266, 312], 82) + rainDrops([112, 156, 202, 246, 290], 114);
      out += '<ellipse cx="186" cy="196" rx="34" ry="8" fill="#60a5fa" stroke="#2563eb" stroke-width="2"/>';
      out += '<ellipse cx="302" cy="198" rx="28" ry="7" fill="#60a5fa" stroke="#2563eb" stroke-width="2"/>';
      out += yardTree(92, 188, false) + bunting(false);
    }
    /* Window frame overlay */
    out += '<rect x="24" y="18" width="352" height="196" rx="10" fill="none" stroke="#92400e" stroke-width="10"/>';
    out += '<line x1="200" y1="18" x2="200" y2="214" stroke="#92400e" stroke-width="5"/>';
    if (matchedCard) {
      out += '<circle cx="352" cy="42" r="15" fill="#16a34a" stroke="#fff" stroke-width="3"/>';
      out += '<path d="M344,42 L350,48 L361,35" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>';
    }
    return out;
  }

  function predictScene(revealed) {
    var out = '<rect width="400" height="220" rx="16" fill="#cbd5e1"/>';
    out += '<rect x="0" y="160" width="400" height="60" fill="#86efac"/>';
    out += cloudSvg(120, 56, 0.95, '#64748b') + cloudSvg(276, 54, 0.95, '#64748b');
    out += yardTree(104, 182, true) + bunting(true);
    if (!revealed) {
      out += windLines(174, 92);
    } else {
      out += rainDrops([80, 126, 174, 222, 268, 316], 82) + rainDrops([104, 150, 198, 246, 294], 116);
      out += '<ellipse cx="212" cy="196" rx="44" ry="10" fill="#60a5fa" stroke="#2563eb" stroke-width="2"/>';
    }
    return out;
  }

  function wrongHint(actual) {
    if (actual === 'windy') return { vi: 'Con nhìn dây cờ xem đang rủ hay đang bay nhé.', en: 'Look at the bunting: is it still or flying?' };
    if (actual === 'rainy') return { vi: 'Con nhìn sân xem có giọt rơi và vũng nước không nhé.', en: 'Look at the yard: are drops falling with puddles?' };
    return { vi: 'Con nhìn bầu trời xem có nắng vàng và sân khô không nhé.', en: 'Look at the sky: is the bright sun out with a dry yard?' };
  }

  function watchWidget(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, S = KL.svg;
    KL.ui.addStyle('s1-weather',
      '.wt{display:flex;flex-direction:column;gap:.7rem}' +
      '.wt-tabs,.wt-days,.wt-row{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:.6rem}' +
      '.wt-parts,.wt-cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.55rem}' +
      '.wt .wk-btn{min-height:56px;font-size:1.05rem;font-weight:800}' +
      '.wt .wk-btn[aria-pressed="true"]{background:var(--primary);color:#fff;border-color:var(--primary)}' +
      '.wt .wk-btn[aria-pressed="true"] *{color:#fff !important}' +
      '.wt .wk-btn.wt-ok{background:#dcfce7;border-color:#16a34a;color:#14532d}' +
      '.wt svg{width:100%;height:auto;display:block}' +
      '.wt-pane[hidden]{display:none}'
    );

    var st = { tab: 'watch', day: 'day1', part: 'morning', matched: { day1: {}, day2: {} }, guess: null, revealed: false };
    var wrap = h('div.wt');
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'wt-msg' });

    function showMsg(b, speakNow) {
      KL.ui.clear(msg).appendChild(bi(b));
      if (speakNow && KL.speak) KL.speak.say(b);
    }

    var tabWatch = h('button.wk-btn', { type: 'button', 'data-role': 'tab-watch', onclick: function () {
      st.tab = 'watch';
      render(false);
      showMsg({ vi: 'Con chọn buổi trong ngày rồi gắn thẻ thời tiết đúng với cửa sổ nhé.', en: 'Pick a part of the day and match the weather card to the window.' }, true);
    } }, bi({ vi: 'Cửa sổ', en: 'Window' }));

    var tabPred = h('button.wk-btn', { type: 'button', 'data-role': 'tab-predict', onclick: function () {
      st.tab = 'predict';
      render(false);
      showMsg({ vi: 'Mây đen kéo tới, lá cây lay mạnh. Con đoán lát nữa trời thế nào rồi bấm Xem thử.', en: 'Dark clouds gather and leaves shake hard. Guess what comes next, then press Check.' }, true);
    } }, bi({ vi: 'Đoán trước', en: 'Predict' }));

    /* ---- Tab 1: Watch window ---- */
    var watchPane = h('div.wt-pane', { 'data-role': 'pane-watch' });
    var watchSvg = S.create(400, 236, { alt: { vi: 'Khung cửa sổ nhìn ra sân có cây xanh, dây cờ nhỏ, bầu trời và mặt sân.', en: 'A window overlooking a yard with a green tree, small bunting flags, sky and ground.' } });
    watchSvg.setAttribute('data-role', 'weather-svg');

    var dayBtns = {};
    var dayBtnList = DAYS.map(function (d) {
      var b = h('button.wk-btn', { type: 'button', 'data-role': 'day-' + d, onclick: function () {
        st.day = d;
        st.part = 'morning';
        render(false);
        showMsg({ vi: 'Đang xem ' + DAY_LABEL[d].vi + ', buổi sáng. Con nhìn ngoài cửa sổ rồi chọn thẻ nhé.', en: 'Viewing ' + DAY_LABEL[d].en + ', morning. Look outside and pick a card.' }, true);
      } }, bi(DAY_LABEL[d]));
      dayBtns[d] = b;
      return b;
    });

    var partBtns = {};
    var partBtnList = PARTS.map(function (p) {
      var b = h('button.wk-btn', { type: 'button', 'data-role': 'part-' + p, onclick: function () {
        st.part = p;
        render(false);
        showMsg({ vi: PART_LABEL[p].vi + ' của ' + DAY_LABEL[st.day].vi + '. Con nhìn sân rồi chọn thẻ hợp nhé.', en: PART_LABEL[p].en + ' of ' + DAY_LABEL[st.day].en + '. Look outside and pick the matching card.' }, true);
      } }, bi(PART_LABEL[p]));
      partBtns[p] = b;
      return b;
    });

    var cardBtns = {};
    var cardBtnList = CARDS.map(function (c) {
      var b = h('button.wk-btn', { type: 'button', 'data-role': 'card-' + c, onclick: function () {
        if (model.match(st.day, st.part, c)) {
          st.matched[st.day][st.part] = c;
          render(false);
          var nDay1 = Object.keys(st.matched.day1).length;
          var nDay2 = Object.keys(st.matched.day2).length;
          if (st.day === 'day1' && nDay1 === 3) {
            showMsg({ vi: 'Đúng rồi! Đủ ba buổi của Ngày 1 rồi. Trong một ngày mà trời đổi mấy lần đấy.', en: 'Right! You matched all three parts of Day 1. Weather changes during the day.' }, true);
            ctx.done('match-day1');
          } else if (st.day === 'day2' && nDay2 >= 1) {
            showMsg({ vi: 'Đúng rồi! Thời tiết Ngày 2 khác Ngày 1, đổi từ ngày này sang ngày khác.', en: 'Right! Day 2 weather differs from Day 1, changing from day to day.' }, true);
            ctx.done('switch-day');
          } else {
            showMsg({ vi: 'Đúng rồi! ' + PART_LABEL[st.part].vi + ' ' + CARD_LABEL[c].vi.toLowerCase() + '. Con xem buổi khác nữa nhé.', en: 'Right! ' + 'It is ' + CARD_LABEL[c].en.toLowerCase() + '. Try another part of the day.' }, true);
          }
        } else {
          showMsg(wrongHint(model.weatherAt(st.day, st.part)), true);
        }
      } }, bi(CARD_LABEL[c]));
      cardBtns[c] = b;
      return b;
    });

    watchPane.appendChild(h('div.wt-days', null, dayBtnList));
    watchPane.appendChild(watchSvg);
    watchPane.appendChild(h('div.wt-parts', null, partBtnList));
    watchPane.appendChild(h('div.wt-cards', null, cardBtnList));

    /* ---- Tab 2: Predict ---- */
    var predPane = h('div.wt-pane', { 'data-role': 'pane-predict' });
    var predSvg = S.create(400, 220, { alt: { vi: 'Bầu trời có mây đen kéo tới và cành cây lay mạnh trong gió.', en: 'Dark clouds moving in and tree branches bending hard in the wind.' } });
    predSvg.setAttribute('data-role', 'pred-svg');

    var guessRain = h('button.wk-btn', { type: 'button', 'data-role': 'guess-rainy', onclick: function () {
      st.guess = 'rainy';
      st.revealed = false;
      render(false);
      showMsg({ vi: 'Con đoán lát nữa trời mưa. Bấm Xem thử nhé.', en: 'You guessed rain is coming. Press Check to see.' }, true);
    } }, bi({ vi: 'Lát nữa mưa', en: 'Rain coming' }));

    var guessSun = h('button.wk-btn', { type: 'button', 'data-role': 'guess-sunny', onclick: function () {
      st.guess = 'sunny';
      st.revealed = false;
      render(false);
      showMsg({ vi: 'Con đoán lát nữa nắng to. Bấm Xem thử nhé.', en: 'You guessed bright sun is coming. Press Check to see.' }, true);
    } }, bi({ vi: 'Lát nữa nắng', en: 'Sun coming' }));

    var checkBtn = h('button.wk-btn', { type: 'button', 'data-role': 'pred-check', onclick: function () {
      if (!st.guess) {
        showMsg({ vi: 'Con chọn một dự đoán trước khi bấm Xem thử nhé.', en: 'Pick a guess before pressing Check.' }, true);
        return;
      }
      st.revealed = true;
      render(false);
      if (st.guess === model.predictOutcome()) {
        showMsg({ vi: 'Lần này trời mưa. Mây đen và gió mạnh giúp con đoán trước được một phần.', en: 'This time it rains. Dark clouds and strong wind give a helpful clue.' }, true);
      } else {
        showMsg({ vi: 'Lần này trời mưa rồi! Mây đen kéo tới và lá lay mạnh thường báo sắp mưa.', en: 'This time it rains! Dark clouds and shaking leaves often hint at rain.' }, true);
      }
      ctx.done('predict');
    } }, bi({ vi: 'Xem thử', en: 'Check' }));

    predPane.appendChild(predSvg);
    predPane.appendChild(h('div.wt-row', null, [guessRain, guessSun]));
    predPane.appendChild(checkBtn);

    function render(initial) {
      watchPane.hidden = st.tab !== 'watch';
      predPane.hidden = st.tab !== 'predict';
      tabWatch.setAttribute('aria-pressed', st.tab === 'watch' ? 'true' : 'false');
      tabPred.setAttribute('aria-pressed', st.tab === 'predict' ? 'true' : 'false');

      var curWeather = model.weatherAt(st.day, st.part);
      var matchedCard = st.matched[st.day][st.part] || null;
      watchSvg.innerHTML = windowScene(curWeather, matchedCard);
      watchSvg.setAttribute('data-day', st.day);
      watchSvg.setAttribute('data-part', st.part);
      watchSvg.setAttribute('data-matched', String(Object.keys(st.matched.day1).length + Object.keys(st.matched.day2).length));

      DAYS.forEach(function (d) { dayBtns[d].setAttribute('aria-pressed', st.day === d ? 'true' : 'false'); });
      PARTS.forEach(function (p) {
        partBtns[p].setAttribute('aria-pressed', st.part === p ? 'true' : 'false');
      });
      CARDS.forEach(function (c) {
        cardBtns[c].setAttribute('aria-pressed', matchedCard === c ? 'true' : 'false');
      });

      predSvg.innerHTML = predictScene(st.revealed);
      predSvg.setAttribute('data-revealed', st.revealed ? '1' : '0');
      guessRain.setAttribute('aria-pressed', st.guess === 'rainy' ? 'true' : 'false');
      guessSun.setAttribute('aria-pressed', st.guess === 'sunny' ? 'true' : 'false');
      checkBtn.disabled = !st.guess;

      if (initial) {
        showMsg({ vi: 'Con nhìn ra cửa sổ, chạm từng buổi rồi gắn thẻ thời tiết hợp nhé.', en: 'Look out the window, tap each part of the day and match the right weather card.' }, false);
      }
    }

    wrap.appendChild(h('div.wt-tabs', null, [tabWatch, tabPred]));
    wrap.appendChild(watchPane);
    wrap.appendChild(predPane);
    wrap.appendChild(msg);
    host.appendChild(wrap);
    render(true);
    return { destroy: function () {} };
  }

  watchWidget.model = model;
  KL.registerWidget('s1-weather/watch', watchWidget);
})(typeof window !== 'undefined' ? window : globalThis);
