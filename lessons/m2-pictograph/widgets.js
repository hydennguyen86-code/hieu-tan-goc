/* [Gemini] m2-pictograph widgets (grade 2, Toán 2 · Kiểm đếm và biểu đồ tranh).
 * "m2-pictograph/build": two tabs (mỗi màn một việc):
 *   1. Đoán trước (Predict): 10 jumbled school supplies (3 pencils, 5 erasers, 2 rulers) in a clear tray.
 *      Child guesses which type has the most (no pre-selection), then taps "Xếp để xem" (Sort to check)
 *      to align them into a pictograph with tally marks (showing a 5-bundle) -> completes 'predict-most'.
 *      Changing the guess hides the previous revealed result.
 *   2. Tự xếp (Sort): child taps each jumbled item button to move it into its pictograph row and add 1 tally mark.
 *      Tapping an already-sorted item does not double-count. Sorting all 10 items -> completes 'sort-all'.
 *      Includes a Reset button so every state has a path forward.
 * Pure model exposed at KL.widgets['m2-pictograph/build'].model:
 *   tally(items), most(counts), diff(counts, a, b), marks(n).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var TYPES = [
    { key: 'pencil', vi: 'Bút chì', en: 'Pencil', color: '#f59e0b', stroke: '#92400e' },
    { key: 'eraser', vi: 'Cục tẩy', en: 'Eraser', color: '#ec4899', stroke: '#9d174d' },
    { key: 'ruler', vi: 'Thước kẻ', en: 'Ruler', color: '#38bdf8', stroke: '#0369a1' }
  ];

  // 10 jumbled items: 3 pencils, 5 erasers, 2 rulers (distinct from all lesson questions)
  var ITEMS = [
    { id: 0, type: 'eraser', x: 52, y: 48 },
    { id: 1, type: 'pencil', x: 132, y: 46 },
    { id: 2, type: 'ruler', x: 222, y: 48 },
    { id: 3, type: 'eraser', x: 312, y: 46 },
    { id: 4, type: 'pencil', x: 88, y: 102 },
    { id: 5, type: 'eraser', x: 176, y: 104 },
    { id: 6, type: 'eraser', x: 266, y: 102 },
    { id: 7, type: 'ruler', x: 348, y: 104 },
    { id: 8, type: 'pencil', x: 130, y: 158 },
    { id: 9, type: 'eraser', x: 256, y: 158 }
  ];

  var model = {
    W: 400,
    H: 230,
    TYPES: TYPES,
    ITEMS: ITEMS,
    tally: function (items) {
      var counts = {};
      if (!Array.isArray(items)) return counts;
      for (var i = 0; i < items.length; i++) {
        var it = items[i];
        var k = (it && typeof it === 'object') ? it.type : it;
        if (k !== undefined && k !== null && k !== '') {
          counts[k] = (counts[k] || 0) + 1;
        }
      }
      return counts;
    },
    most: function (counts) {
      if (!counts || typeof counts !== 'object') return [];
      var keys = Object.keys(counts);
      var max = -1;
      for (var i = 0; i < keys.length; i++) {
        var v = Number(counts[keys[i]]) || 0;
        if (v > max) max = v;
      }
      if (max <= 0) return [];
      var out = [];
      for (var j = 0; j < keys.length; j++) {
        if ((Number(counts[keys[j]]) || 0) === max) out.push(keys[j]);
      }
      return out;
    },
    diff: function (counts, a, b) {
      var va = (counts && counts[a]) ? Number(counts[a]) : 0;
      var vb = (counts && counts[b]) ? Number(counts[b]) : 0;
      return Math.abs(va - vb);
    },
    marks: function (n) {
      var v = Math.max(0, Math.floor(Number(n) || 0));
      return { fives: Math.floor(v / 5), ones: v % 5 };
    }
  };

  function drawMiniIcon(type, cx, cy) {
    if (type === 'pencil') {
      return '<g class="obj-pencil">' +
        '<rect x="' + (cx - 14) + '" y="' + (cy - 6) + '" width="22" height="12" rx="2" fill="#f59e0b" stroke="#92400e" stroke-width="2"/>' +
        '<polygon points="' + (cx + 8) + ',' + (cy - 6) + ' ' + (cx + 16) + ',' + cy + ' ' + (cx + 8) + ',' + (cy + 6) + '" fill="#fde68a" stroke="#92400e" stroke-width="2"/>' +
        '</g>';
    }
    if (type === 'eraser') {
      return '<g class="obj-eraser">' +
        '<rect x="' + (cx - 12) + '" y="' + (cy - 8) + '" width="24" height="16" rx="4" fill="#f472b6" stroke="#9d174d" stroke-width="2"/>' +
        '<rect x="' + (cx - 12) + '" y="' + (cy - 8) + '" width="9" height="16" rx="3" fill="#fbcfe8" stroke="#9d174d" stroke-width="1.5"/>' +
        '</g>';
    }
    return '<g class="obj-ruler">' +
      '<rect x="' + (cx - 14) + '" y="' + (cy - 7) + '" width="28" height="14" rx="3" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>' +
      '<line x1="' + (cx - 8) + '" y1="' + (cy - 7) + '" x2="' + (cx - 8) + '" y2="' + (cy - 1) + '" stroke="#0369a1" stroke-width="1.8"/>' +
      '<line x1="' + cx + '" y1="' + (cy - 7) + '" x2="' + cx + '" y2="' + (cy - 1) + '" stroke="#0369a1" stroke-width="1.8"/>' +
      '<line x1="' + (cx + 8) + '" y1="' + (cy - 7) + '" x2="' + (cx + 8) + '" y2="' + (cy - 1) + '" stroke="#0369a1" stroke-width="1.8"/>' +
      '</g>';
  }

  function drawTallyMarks(x, y, n) {
    var m = model.marks(n);
    var out = '';
    var curX = x;
    for (var f = 0; f < m.fives; f++) {
      for (var k = 0; k < 4; k++) {
        out += '<g class="obj-tally"><line x1="' + (curX + k * 7) + '" y1="' + (y - 12) + '" x2="' + (curX + k * 7) + '" y2="' + (y + 12) + '" stroke="#1e293b" stroke-width="2.6" stroke-linecap="round"/></g>';
      }
      out += '<g class="obj-tally"><line x1="' + (curX - 3) + '" y1="' + (y + 10) + '" x2="' + (curX + 24) + '" y2="' + (y - 10) + '" stroke="#b91c1c" stroke-width="2.8" stroke-linecap="round"/></g>';
      curX += 34;
    }
    for (var o = 0; o < m.ones; o++) {
      out += '<g class="obj-tally"><line x1="' + (curX + o * 7) + '" y1="' + (y - 12) + '" x2="' + (curX + o * 7) + '" y2="' + (y + 12) + '" stroke="#1e293b" stroke-width="2.6" stroke-linecap="round"/></g>';
    }
    return out;
  }

  function renderPredictSvg(revealed) {
    var out = '<rect width="400" height="230" rx="14" fill="#f8fafc"/>';
    if (!revealed) {
      out += '<rect x="14" y="14" width="372" height="202" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
      for (var i = 0; i < ITEMS.length; i++) {
        out += drawMiniIcon(ITEMS[i].type, ITEMS[i].x, ITEMS[i].y);
      }
      return out;
    }
    return renderChartSvg(model.tally(ITEMS));
  }

  function renderChartSvg(counts) {
    var out = '<rect width="400" height="230" rx="14" fill="#f8fafc"/>';
    out += '<line x1="118" y1="14" x2="118" y2="216" stroke="#94a3b8" stroke-width="2"/>';
    out += '<line x1="294" y1="14" x2="294" y2="216" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4 4"/>';
    for (var r = 0; r < TYPES.length; r++) {
      var tp = TYPES[r];
      var ry = 50 + r * 66;
      var cnt = counts[tp.key] || 0;
      if (r > 0) {
        out += '<line x1="14" y1="' + (ry - 33) + '" x2="386" y2="' + (ry - 33) + '" stroke="#e2e8f0" stroke-width="1.5"/>';
      }
      out += KL.svg.t(56, ry - 1, tp.vi, tp.en, { size: 22, weight: 800, fill: '#1e293b' });
      for (var c = 0; c < cnt; c++) {
        out += drawMiniIcon(tp.key, 139 + c * 34, ry);
      }
      out += drawTallyMarks(306, ry, cnt);
      out += '<text x="366" y="' + (ry + 9) + '" text-anchor="middle" font-size="26" font-weight="800" fill="#1d4ed8">' + cnt + '</text>';
    }
    return out;
  }

  function typeLabel(key) {
    for (var i = 0; i < TYPES.length; i++) {
      if (TYPES[i].key === key) return TYPES[i];
    }
    return TYPES[0];
  }

  function buildWidget(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, S = KL.svg;
    KL.ui.addStyle('m2-pictograph',
      '.pg{display:flex;flex-direction:column;gap:.7rem}.pg svg{width:100%;height:auto;display:block}' +
      '.pg-row{display:flex;flex-wrap:wrap;gap:.5rem;justify-content:center;align-items:center}' +
      '.pg .wk-btn{min-height:56px;min-width:56px;font-size:1rem;font-weight:800;padding:.45rem .8rem}' +
      '.pg .wk-btn[aria-pressed="true"]{background:var(--primary);color:#fff;border-color:var(--primary)}' +
      '.pg .wk-btn .pg-mini{width:44px;margin:0 auto}' +
      '.pg .wk-btn[data-sorted="1"]{opacity:.55;border-style:dashed}');

    var st = {
      tab: 'predict',
      guess: null,
      revealed: false,
      sortedIds: {}
    };

    var wrap = h('div', { 'class': 'pg' }, []);
    var msg = h('div', { 'class': 'wk-msg', 'aria-live': 'polite', 'data-role': 'pg-msg' }, []);

    function showMsg(x, shouldSpeak) {
      KL.ui.clear(msg).appendChild(bi(x));
      if (shouldSpeak && KL.speak && KL.speak.say) KL.speak.say(x);
    }

    var svg = S.create(model.W, model.H, {
      alt: { vi: 'Khay đồ dùng học tập và biểu đồ tranh kèm vạch kiểm đếm', en: 'Tray of school supplies and pictograph with tally marks' }
    });
    svg.setAttribute('data-role', 'pg-board');

    function makeBtn(label, attrs, onClick, icon) {
      var a = Object.assign({ type: 'button', 'class': 'wk-btn', onclick: onClick }, attrs || {});
      return h('button', a, icon ? [icon, bi(label)] : [bi(label)]);
    }

    var tabPredict = makeBtn({ vi: 'Đoán trước', en: 'Predict' }, { 'data-role': 'tab-predict' }, function () {
      st.tab = 'predict';
      draw();
      showMsg({ vi: 'Nhìn khay đồ lẫn lộn rồi đoán xem loại nào nhiều nhất nhé.', en: 'Look at the jumbled tray and guess which type has the most.' }, true);
    });

    var tabSort = makeBtn({ vi: 'Tự xếp', en: 'Sort items' }, { 'data-role': 'tab-sort' }, function () {
      st.tab = 'sort';
      draw();
      showMsg({ vi: 'Chạm từng món bên dưới để xếp vào hàng và ghi vạch kiểm đếm.', en: 'Tap each item below to move it to its row and add a tally mark.' }, true);
    });

    var guessBtns = TYPES.map(function (tp) {
      return makeBtn({ vi: tp.vi, en: tp.en }, { 'data-role': 'guess-' + tp.key, 'data-guess': tp.key }, function () {
        st.guess = tp.key;
        st.revealed = false;
        draw();
        showMsg({
          vi: 'Con đoán ' + tp.vi.toLowerCase() + ' nhiều nhất. Bấm Xếp để xem kết quả nhé.',
          en: 'You guessed ' + tp.en.toLowerCase() + '. Tap Sort to check.'
        }, true);
      });
    });

    var checkBtn = makeBtn({ vi: 'Xếp để xem', en: 'Sort to check' }, { 'data-role': 'check-predict' }, function () {
      if (!st.guess) {
        showMsg({ vi: 'Con chọn một loại dự đoán trước rồi bấm Xếp để xem nhé.', en: 'Pick a guess first, then tap Sort to check.' }, true);
        return;
      }
      st.revealed = true;
      draw();
      var fullCounts = model.tally(ITEMS);
      var winners = model.most(fullCounts);
      var winLabel = typeLabel(winners[0]);
      if (st.guess === winners[0]) {
        showMsg({
          vi: 'Đúng rồi! ' + winLabel.vi + ' nhiều nhất: 5 cái, đủ một bó năm vạch.',
          en: 'Right! ' + winLabel.en + ' has the most with 5, a full bundle of five.'
        }, true);
      } else {
        showMsg({
          vi: 'Xếp thẳng hàng sẽ thấy ' + winLabel.vi.toLowerCase() + ' nhiều nhất với 5 cái.',
          en: 'Lined up, ' + winLabel.en.toLowerCase() + ' has the most with 5.'
        }, true);
      }
      ctx.done('predict-most');
    });

    function currentSortedItems() {
      var list = [];
      for (var i = 0; i < ITEMS.length; i++) {
        if (st.sortedIds[ITEMS[i].id]) list.push(ITEMS[i]);
      }
      return list;
    }

    var itemBtns = ITEMS.map(function (item) {
      var tp = typeLabel(item.type);
      var icon = S.create(44, 28, { alt: { vi: tp.vi, en: tp.en } });
      icon.setAttribute('class', 'pg-mini');
      icon.setAttribute('aria-hidden', 'true');
      icon.innerHTML = drawMiniIcon(item.type, 21, 14);
      return makeBtn({ vi: tp.vi, en: tp.en }, { 'data-role': 'item-' + item.id, 'data-item-id': String(item.id) }, function () {
        if (st.sortedIds[item.id]) {
          showMsg({
            vi: 'Món này đã xếp rồi, không đếm thêm nữa nhé.',
            en: 'This item is already sorted, so we do not count it twice.'
          }, true);
          return;
        }
        st.sortedIds[item.id] = true;
        var sortedList = currentSortedItems();
        var cnts = model.tally(sortedList);
        var c = cnts[item.type] || 0;
        draw();
        if (sortedList.length === ITEMS.length) {
          showMsg({
            vi: 'Xếp xong cả 10 món! Bút chì 3, cục tẩy 5, thước kẻ 2.',
            en: 'All 10 items sorted! 3 pencils, 5 erasers, 2 rulers.'
          }, true);
          ctx.done('sort-all');
        } else {
          showMsg({
            vi: 'Đã xếp thêm một ' + tp.vi.toLowerCase() + '. Hàng này có ' + c + ' món.',
            en: 'Sorted one ' + tp.en.toLowerCase() + '. That row now has ' + c + '.'
          }, true);
        }
      }, icon);
    });

    var resetBtn = makeBtn({ vi: 'Xếp lại', en: 'Reset' }, { 'data-role': 'reset-sort' }, function () {
      st.sortedIds = {};
      draw();
      showMsg({ vi: 'Đã đưa đồ về khay. Con chạm từng món để xếp lại nhé.', en: 'Items are back in the tray. Tap each item to sort again.' }, true);
    });

    var tabRow = h('div', { 'class': 'pg-row' }, [tabPredict, tabSort]);
    var predictRow = h('div', { 'class': 'pg-row' }, guessBtns.concat([checkBtn]));
    var sortRow = h('div', { 'class': 'pg-row' }, itemBtns.concat([resetBtn]));

    function draw() {
      var sortedList = currentSortedItems();
      var cnts = model.tally(sortedList);
      if (st.tab === 'predict') {
        svg.innerHTML = renderPredictSvg(st.revealed);
        svg.setAttribute('data-revealed', st.revealed ? '1' : '0');
      } else {
        svg.innerHTML = renderChartSvg(cnts);
        svg.setAttribute('data-sorted-count', String(sortedList.length));
      }
      tabPredict.setAttribute('aria-pressed', st.tab === 'predict' ? 'true' : 'false');
      tabSort.setAttribute('aria-pressed', st.tab === 'sort' ? 'true' : 'false');
      guessBtns.forEach(function (b) {
        b.setAttribute('aria-pressed', b.getAttribute('data-guess') === st.guess ? 'true' : 'false');
      });
      itemBtns.forEach(function (b) {
        var id = Number(b.getAttribute('data-item-id'));
        var isSorted = !!st.sortedIds[id];
        b.setAttribute('data-sorted', isSorted ? '1' : '0');
        b.setAttribute('aria-pressed', isSorted ? 'true' : 'false');
      });
      predictRow.hidden = st.tab !== 'predict';
      sortRow.hidden = st.tab !== 'sort';
    }

    wrap.appendChild(tabRow);
    wrap.appendChild(svg);
    wrap.appendChild(predictRow);
    wrap.appendChild(sortRow);
    wrap.appendChild(msg);
    host.appendChild(wrap);
    draw();
    // Initial visible instruction without speaking aloud
    showMsg({ vi: 'Nhìn khay đồ lẫn lộn, đoán loại nào nhiều nhất rồi bấm Xếp để xem.', en: 'Look at the jumbled tray, guess which type has the most, then tap Sort to check.' }, false);

    return { destroy: function () {} };
  }

  buildWidget.model = model;
  KL.registerWidget('m2-pictograph/build', buildWidget);
})(typeof window !== 'undefined' ? window : globalThis);
