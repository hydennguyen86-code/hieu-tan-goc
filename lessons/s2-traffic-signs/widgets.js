/* [Gemini] s2-traffic-signs widgets (grade 2, Tự nhiên và Xã hội 2 · Biển báo và đi xe an toàn).
 * "s2-traffic-signs/sort": two tabs (mỗi màn một việc):
 *   1. Phân loại (Sort signs): child views 4 Vietnamese road signs one at a time and sorts each into
 *      Prohibition (Biển cấm), Warning (Nguy hiểm), or Guide (Chỉ dẫn) by shape and colour.
 *      Completing all 4 signs -> ctx.done('sort-signs').
 *   2. Đoán trước (Predict): an unfamiliar yellow triangle sign with red border has its inner picture hidden.
 *      Child guesses its type (no pre-selection), then taps "Mở biển" (Reveal sign) to uncover a winding-road symbol
 *      -> completes ctx.done('predict-unknown'). Re-guessing hides the revealed picture again.
 * Pure model exposed at KL.widgets['s2-traffic-signs/sort'].model:
 *   kind(sign), sort(signs). kind(sign) uses ONLY { shape, border, fill } and never sign.name.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var KIND_LABELS = {
    prohibit: { vi: 'Biển cấm', en: 'Prohibition' },
    warning: { vi: 'Biển nguy hiểm', en: 'Warning' },
    guide: { vi: 'Biển chỉ dẫn', en: 'Guide' }
  };

  var model = {
    W: 400,
    H: 288,
    kind: function (sign) {
      if (!sign || typeof sign !== 'object') return 'other';
      var shape = sign.shape;
      var border = sign.border;
      var fill = sign.fill;
      if (shape === 'circle' && border === 'red' && fill === 'white') return 'prohibit';
      if (shape === 'triangle' && border === 'red' && fill === 'yellow') return 'warning';
      if ((shape === 'square' || shape === 'rect') && fill === 'blue') return 'guide';
      return 'other';
    },
    sort: function (signs) {
      var groups = { prohibit: [], warning: [], guide: [], other: [] };
      if (!Array.isArray(signs)) return groups;
      for (var i = 0; i < signs.length; i++) {
        var k = model.kind(signs[i]);
        groups[k].push(signs[i]);
      }
      return groups;
    }
  };

  /* Accurate Vietnamese road sign SVG primitives (centred at x, y, radius/half-size ~36 at scale 1) */
  function signNoPed(x, y, s, cls) {
    var sc = s || 1;
    var c = cls ? ' class="' + cls + '"' : '';
    return '<g' + c + ' transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<circle cx="0" cy="0" r="36" fill="#ffffff" stroke="#dc2626" stroke-width="8"/>' +
      // Black walking person
      '<circle cx="0" cy="-16" r="5" fill="#111827"/>' +
      '<path d="M0,-10 L0,4 M0,-5 L-9,3 M0,-5 L10,1 M0,4 L-8,18 M0,4 L9,18" stroke="#111827" stroke-width="4" stroke-linecap="round"/>' +
      // Red diagonal slash
      '<line x1="-22" y1="-22" x2="22" y2="22" stroke="#dc2626" stroke-width="6.5" stroke-linecap="round"/>' +
      '</g>';
  }

  function signNoBike(x, y, s, cls) {
    var sc = s || 1;
    var c = cls ? ' class="' + cls + '"' : '';
    return '<g' + c + ' transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<circle cx="0" cy="0" r="36" fill="#ffffff" stroke="#dc2626" stroke-width="8"/>' +
      '<circle cx="-12" cy="8" r="8" fill="none" stroke="#111827" stroke-width="3"/>' +
      '<circle cx="12" cy="8" r="8" fill="none" stroke="#111827" stroke-width="3"/>' +
      '<path d="M-12,8 L-2,-6 L10,-6 L12,8 M-2,-6 L2,8 M6,-11 L13,-11" fill="none" stroke="#111827" stroke-width="3" stroke-linecap="round"/>' +
      '<line x1="-22" y1="-22" x2="22" y2="22" stroke="#dc2626" stroke-width="6.5" stroke-linecap="round"/>' +
      '</g>';
  }

  function signNoHorn(x, y, s, cls) {
    var sc = s || 1;
    var c = cls ? ' class="' + cls + '"' : '';
    return '<g' + c + ' transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<circle cx="0" cy="0" r="36" fill="#ffffff" stroke="#dc2626" stroke-width="8"/>' +
      '<g transform="rotate(-40)"><circle cx="-18" cy="0" r="7" fill="#111827"/><rect x="-14" y="-3" width="20" height="6" fill="#111827"/><polygon points="3,-4 20,-13 20,13 3,4" fill="#111827"/></g>' +
      '<line x1="-22" y1="-22" x2="22" y2="22" stroke="#dc2626" stroke-width="6.5" stroke-linecap="round"/>' +
      '</g>';
  }

  function signUnknownProhibit(x, y, s, cls) {
    var sc = s || 1;
    var c = cls ? ' class="' + cls + '"' : '';
    return '<g' + c + ' transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<circle cx="0" cy="0" r="36" fill="#ffffff" stroke="#dc2626" stroke-width="8"/>' +
      '<text x="0" y="12" text-anchor="middle" font-size="34" font-weight="800" fill="#111827">?</text>' +
      '</g>';
  }

  function signChildren(x, y, s, cls) {
    var sc = s || 1;
    var c = cls ? ' class="' + cls + '"' : '';
    return '<g' + c + ' transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<polygon points="0,-36 38,30 -38,30" fill="#facc15" stroke="#dc2626" stroke-width="7" stroke-linejoin="round"/>' +
      // Two black children silhouettes
      '<circle cx="-9" cy="-4" r="4.2" fill="#111827"/>' +
      '<path d="M-9,1 L-9,13 M-9,4 L-15,10 M-9,4 L-2,8 M-9,13 L-14,22 M-9,13 L-5,22" stroke="#111827" stroke-width="3.2" stroke-linecap="round"/>' +
      '<circle cx="9" cy="-1" r="3.8" fill="#111827"/>' +
      '<path d="M9,4 L9,14 M9,6 L2,8 M9,6 L15,11 M9,14 L5,22 M9,14 L13,22" stroke="#111827" stroke-width="3" stroke-linecap="round"/>' +
      '</g>';
  }

  function signRoadWorks(x, y, s, cls) {
    var sc = s || 1;
    var c = cls ? ' class="' + cls + '"' : '';
    return '<g' + c + ' transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<polygon points="0,-36 38,30 -38,30" fill="#facc15" stroke="#dc2626" stroke-width="7" stroke-linejoin="round"/>' +
      '<circle cx="-6" cy="-4" r="4.2" fill="#111827"/>' +
      '<path d="M-6,1 L-4,14 M-5,5 L6,12 M-4,14 L-10,22 M-4,14 L2,22" stroke="#111827" stroke-width="3.2" stroke-linecap="round"/>' +
      '<polygon points="4,22 14,10 22,22" fill="#111827"/>' +
      '</g>';
  }

  function signWinding(x, y, s, revealed, cls) {
    var sc = s || 1;
    var c = cls ? ' class="' + cls + '"' : '';
    var inner = revealed
      ? '<path d="M-6,22 C-6,10 10,10 10,0 C10,-8 -6,-8 -6,-16" fill="none" stroke="#111827" stroke-width="5" stroke-linecap="round"/>' +
        '<polygon points="-6,-22 -12,-12 0,-12" fill="#111827"/>'
      : '<rect x="-15" y="-12" width="30" height="32" rx="5" fill="#94a3b8" stroke="#334155" stroke-width="2"/>' +
        '<text x="0" y="13" text-anchor="middle" font-size="24" font-weight="800" fill="#ffffff">?</text>';
    return '<g' + c + ' transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<polygon points="0,-36 38,30 -38,30" fill="#facc15" stroke="#dc2626" stroke-width="7" stroke-linejoin="round"/>' +
      inner +
      '</g>';
  }

  function signCrosswalk(x, y, s, cls) {
    var sc = s || 1;
    var c = cls ? ' class="' + cls + '"' : '';
    return '<g' + c + ' transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<rect x="-34" y="-34" width="68" height="68" rx="6" fill="#2563eb" stroke="#1e3a8a" stroke-width="3"/>' +
      '<polygon points="0,-24 26,22 -26,22" fill="#ffffff"/>' +
      '<circle cx="0" cy="-7" r="3.8" fill="#111827"/>' +
      '<path d="M0,-2 L0,8 M0,1 L-6,6 M0,1 L6,5 M0,8 L-6,17 M0,8 L6,17" stroke="#111827" stroke-width="3" stroke-linecap="round"/>' +
      '</g>';
  }

  function signHospital(x, y, s, cls) {
    var sc = s || 1;
    var c = cls ? ' class="' + cls + '"' : '';
    return '<g' + c + ' transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<rect x="-30" y="-36" width="60" height="72" rx="6" fill="#2563eb" stroke="#1e3a8a" stroke-width="3"/>' +
      '<rect x="-20" y="-22" width="40" height="44" rx="3" fill="#ffffff"/>' +
      '<rect x="-5" y="-14" width="10" height="28" fill="#dc2626"/>' +
      '<rect x="-14" y="-5" width="28" height="10" fill="#dc2626"/>' +
      '</g>';
  }

  function signParking(x, y, s, cls) {
    var sc = s || 1;
    var c = cls ? ' class="' + cls + '"' : '';
    return '<g' + c + ' transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<rect x="-34" y="-34" width="68" height="68" rx="6" fill="#2563eb" stroke="#1e3a8a" stroke-width="3"/>' +
      '<text x="0" y="16" text-anchor="middle" font-size="44" font-weight="800" fill="#ffffff">P</text>' +
      '</g>';
  }

  var SORT_SIGNS = [
    { id: 'no-bike', shape: 'circle', border: 'red', fill: 'white', draw: signNoBike },
    { id: 'road-works', shape: 'triangle', border: 'red', fill: 'yellow', draw: signRoadWorks },
    { id: 'parking', shape: 'square', border: 'blue', fill: 'blue', draw: signParking },
    { id: 'no-horn', shape: 'circle', border: 'red', fill: 'white', draw: signNoHorn }
  ];

  function renderSortSvg(sorted, curSign, isPredict, predictRevealed) {
    var T = KL.svg.t;
    var out = '<rect width="400" height="288" rx="14" fill="#f8fafc"/>';
    if (isPredict) {
      out += '<rect x="24" y="16" width="352" height="186" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.4"/>';
      out += signWinding(200, 108, 1.8, predictRevealed, 'obj-sign');
      if (predictRevealed) {
        out += T(200, 238, 'Biển báo nguy hiểm!', 'Warning sign!', { size: 26, weight: 800, fill: '#b45309' });
      } else {
        out += T(200, 238, 'Biển lạ: loại nào?', 'New sign: which kind?', { size: 26, weight: 800, fill: '#1e293b' });
      }
      return out;
    }

    // Top preview box for the active sign
    out += '<rect x="18" y="12" width="364" height="114" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.2"/>';
    if (curSign) {
      out += curSign.draw(112, 69, 1.15, 'obj-sign');
      out += T(266, 66, 'Biển loại nào?', 'Which kind?', { size: 24, weight: 800, fill: '#1e293b' });
    } else {
      out += T(200, 68, 'Đã xếp đủ 4 biển!', 'All 4 signs sorted!', { size: 26, weight: 800, fill: '#15803d' });
    }

    // Three columns below
    var cols = [
      { key: 'prohibit', x: 14, vi: 'Cấm', en: 'No', bg: '#fef2f2', bd: '#fca5a5', tx: '#b91c1c' },
      { key: 'warning', x: 141, vi: 'Nguy hiểm', en: 'Warn', bg: '#fefce8', bd: '#fde047', tx: '#a16207' },
      { key: 'guide', x: 268, vi: 'Chỉ dẫn', en: 'Guide', bg: '#eff6ff', bd: '#93c5fd', tx: '#1d4ed8' }
    ];
    for (var i = 0; i < cols.length; i++) {
      var c = cols[i];
      out += '<rect x="' + c.x + '" y="138" width="118" height="138" rx="12" fill="' + c.bg + '" stroke="' + c.bd + '" stroke-width="2.2"/>';
      out += T(c.x + 59, 166, c.vi, c.en, { size: 22, weight: 800, fill: c.tx });
      var list = sorted[c.key] || [];
      for (var j = 0; j < list.length && j < 2; j++) {
        var sx = list.length === 1 ? c.x + 59 : c.x + 34 + j * 50;
        out += list[j].draw(sx, 232, 0.56);
      }
    }
    return out;
  }

  function sortWidget(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, S = KL.svg;
    KL.ui.addStyle('s2-traffic-signs',
      '.ts{display:flex;flex-direction:column;gap:.7rem}.ts svg{width:100%;height:auto;display:block}' +
      '.ts-row{display:flex;flex-wrap:wrap;gap:.5rem;justify-content:center;align-items:center}' +
      '.ts .wk-btn{min-height:56px;min-width:56px;font-size:1rem;font-weight:800;padding:.45rem .85rem}' +
      '.ts .wk-btn[aria-pressed="true"]{background:var(--primary);color:#fff;border-color:var(--primary)}');

    var st = {
      tab: 'sort',
      idx: 0,
      placed: [],
      predictGuess: null,
      predictRevealed: false
    };

    var wrap = h('div', { 'class': 'ts' }, []);
    var msg = h('div', { 'class': 'wk-msg', 'aria-live': 'polite', 'data-role': 'ts-msg' }, []);

    function showMsg(x, shouldSpeak) {
      KL.ui.clear(msg).appendChild(bi(x));
      if (shouldSpeak && KL.speak && KL.speak.say) KL.speak.say(x);
    }

    var svg = S.create(model.W, model.H, {
      alt: { vi: 'Bảng phân loại biển báo theo hình dạng và màu sắc', en: 'Board for sorting road signs by shape and colour' }
    });
    svg.setAttribute('data-role', 'ts-board');

    function makeBtn(label, attrs, onClick) {
      var a = Object.assign({ type: 'button', 'class': 'wk-btn', onclick: onClick }, attrs || {});
      return h('button', a, [bi(label)]);
    }

    var tabSort = makeBtn({ vi: 'Phân loại', en: 'Sort signs' }, { 'data-role': 'tab-sort' }, function () {
      st.tab = 'sort';
      draw();
      if (st.idx < SORT_SIGNS.length) {
        showMsg({ vi: 'Nhìn hình dạng và màu nền của biển rồi chọn đúng loại nhé.', en: 'Look at the sign\'s shape and colour, then pick its type.' }, true);
      } else {
        showMsg({ vi: 'Con đã xếp xong cả 4 biển báo. Bấm Làm lại nếu muốn xếp nữa nhé.', en: 'You sorted all 4 signs. Tap Reset to play again.' }, true);
      }
    });

    var tabPredict = makeBtn({ vi: 'Đoán trước', en: 'Predict' }, { 'data-role': 'tab-predict' }, function () {
      st.tab = 'predict';
      draw();
      showMsg({ vi: 'Biển lạ này bị che hình bên trong. Dựa vào hình dạng và màu, con đoán loại nào rồi bấm Mở biển.', en: 'This new sign\'s picture is hidden. Guess its type from shape and colour, then tap Reveal sign.' }, true);
    });

    function chooseSort(kindKey) {
      var cur = SORT_SIGNS[st.idx];
      if (!cur) {
        showMsg({ vi: 'Cả 4 biển đã về đúng cột rồi. Con bấm Làm lại nếu muốn thử lại nhé.', en: 'All 4 signs are already sorted. Tap Reset to try again.' }, true);
        return;
      }
      var rightKind = model.kind(cur);
      if (kindKey === rightKind) {
        st.placed = st.placed.concat([cur]);
        st.idx += 1;
        draw();
        if (st.idx >= SORT_SIGNS.length) {
          showMsg({
            vi: 'Đúng rồi! Con đã phân loại đủ 4 biển báo dựa vào hình dạng và màu sắc.',
            en: 'Right! You sorted all 4 signs by their shape and colour.'
          }, true);
          ctx.done('sort-signs');
        } else {
          showMsg({
            vi: 'Đúng rồi, đó là ' + KIND_LABELS[rightKind].vi.toLowerCase() + '! Xem tiếp biển mới nhé.',
            en: 'Right, that is a ' + KIND_LABELS[rightKind].en.toLowerCase() + ' sign! Try the next one.'
          }, true);
        }
      } else {
        showMsg({
          vi: 'Con nhìn kĩ hình dạng và màu nền của biển này xem nó giống nhóm nào nhé.',
          en: 'Look closely at the sign\'s shape and colour. Which group matches it?'
        }, true);
      }
    }

    var keys = ['prohibit', 'warning', 'guide'];
    var sortBtns = keys.map(function (k) {
      return makeBtn(KIND_LABELS[k], { 'data-role': 'sort-' + k }, function () { chooseSort(k); });
    });
    var resetBtn = makeBtn({ vi: 'Làm lại', en: 'Reset' }, { 'data-role': 'reset-sort' }, function () {
      st.idx = 0;
      st.placed = [];
      draw();
      showMsg({ vi: 'Bắt đầu lại: nhìn hình dạng và màu của biển đầu tiên rồi chọn loại nhé.', en: 'Starting again: check the first sign\'s shape and colour and pick its type.' }, true);
    });

    var predBtns = keys.map(function (k) {
      return makeBtn(KIND_LABELS[k], { 'data-role': 'pred-' + k, 'data-pred': k }, function () {
        st.predictGuess = k;
        st.predictRevealed = false;
        draw();
        showMsg({
          vi: 'Con đoán đây là ' + KIND_LABELS[k].vi.toLowerCase() + '. Bấm Mở biển để xem nhé.',
          en: 'You guessed ' + KIND_LABELS[k].en.toLowerCase() + '. Tap Reveal sign to check.'
        }, true);
      });
    });

    var revealBtn = makeBtn({ vi: 'Mở biển', en: 'Reveal sign' }, { 'data-role': 'reveal-sign' }, function () {
      if (!st.predictGuess) {
        showMsg({ vi: 'Con chọn một loại dự đoán trước rồi bấm Mở biển nhé.', en: 'Pick a prediction first, then tap Reveal sign.' }, true);
        return;
      }
      st.predictRevealed = true;
      draw();
      if (st.predictGuess === 'warning') {
        showMsg({
          vi: 'Đúng rồi! Dù chưa thấy hình bên trong, tam giác vàng viền đỏ luôn là biển báo nguy hiểm.',
          en: 'Right! Even before seeing inside, a yellow triangle with a red border is a warning sign.'
        }, true);
      } else {
        showMsg({
          vi: 'Mở ra thấy biển đường ngoằn ngoèo! Hình tam giác vàng viền đỏ là biển báo nguy hiểm nhé.',
          en: 'It is a winding-road sign! A yellow triangle with a red border is a warning sign.'
        }, true);
      }
      ctx.done('predict-unknown');
    });

    var tabRow = h('div', { 'class': 'ts-row' }, [tabSort, tabPredict]);
    var sortRow = h('div', { 'class': 'ts-row' }, sortBtns.concat([resetBtn]));
    var predRow = h('div', { 'class': 'ts-row' }, predBtns.concat([revealBtn]));

    function draw() {
      var groups = model.sort(st.placed);
      if (st.tab === 'sort') {
        svg.innerHTML = renderSortSvg(groups, SORT_SIGNS[st.idx] || null, false, false);
        svg.setAttribute('data-sorted', String(st.placed.length));
      } else {
        svg.innerHTML = renderSortSvg(groups, null, true, st.predictRevealed);
        svg.setAttribute('data-revealed', st.predictRevealed ? '1' : '0');
      }
      tabSort.setAttribute('aria-pressed', st.tab === 'sort' ? 'true' : 'false');
      tabPredict.setAttribute('aria-pressed', st.tab === 'predict' ? 'true' : 'false');
      predBtns.forEach(function (b) {
        b.setAttribute('aria-pressed', b.getAttribute('data-pred') === st.predictGuess ? 'true' : 'false');
      });
      sortRow.hidden = st.tab !== 'sort';
      predRow.hidden = st.tab !== 'predict';
    }

    wrap.appendChild(tabRow);
    wrap.appendChild(svg);
    wrap.appendChild(sortRow);
    wrap.appendChild(predRow);
    wrap.appendChild(msg);
    host.appendChild(wrap);
    draw();
    // Initial visible instruction without speaking aloud
    showMsg({ vi: 'Nhìn hình dạng và màu nền của biển báo rồi chọn đúng loại nhé.', en: 'Look at the sign\'s shape and colour, then pick its type.' }, false);

    return { destroy: function () {} };
  }

  sortWidget.model = model;
  sortWidget.art = {
    signNoPed: signNoPed,
    signNoBike: signNoBike,
    signNoHorn: signNoHorn,
    signUnknownProhibit: signUnknownProhibit,
    signChildren: signChildren,
    signRoadWorks: signRoadWorks,
    signWinding: signWinding,
    signCrosswalk: signCrosswalk,
    signHospital: signHospital,
    signParking: signParking
  };
  KL.registerWidget('s2-traffic-signs/sort', sortWidget);
})(typeof window !== 'undefined' ? window : globalThis);
