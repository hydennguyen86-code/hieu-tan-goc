/* [Gemini] s2-home-safety widgets (grade 2, TN&XH 2 · Nhà sạch và phòng tránh ngộ độc).
 * "s2-home-safety/sort": two tabs (mỗi màn một việc):
 *   1. Xếp đồ (Sort items): child places 6 household items (medicine box, floor cleaner,
 *      bug spray, rice, apple, milk) into either "Tủ cao có khoá" (locked) or "Chỗ để đồ ăn" (food).
 *      Wrong placement asks whether that item is safe to eat/drink and does not accept it.
 *      Completing all 6 correctly calls ctx.done('sort-home').
 *   2. Đoán trước (Predict): an unlabelled old soft-drink bottle with yellow liquid inside.
 *      Child picks "Biết chắc" or "Chưa biết chắc", then taps "Hỏi bà xem"
 *      -> Grandma explains it is dishwashing liquid poured into an old bottle -> ctx.done('predict-bottle').
 *      Changing guess hides previous reveal.
 * Pure model exposed at KL.widgets['s2-home-safety/sort'].model:
 *   ITEMS, place(item), safeShelf(list).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var ITEMS = [
    { id: 'medicine', group: 'locked', vi: 'Hộp thuốc', en: 'Medicine box' },
    { id: 'cleaner', group: 'locked', vi: 'Nước lau nhà', en: 'Floor cleaner' },
    { id: 'rice', group: 'food', vi: 'Túi gạo', en: 'Bag of rice' },
    { id: 'spray', group: 'locked', vi: 'Bình xịt muỗi', en: 'Bug spray' },
    { id: 'apple', group: 'food', vi: 'Quả táo', en: 'Apple' },
    { id: 'milk', group: 'food', vi: 'Hộp sữa', en: 'Milk carton' }
  ];

  var GROUP_MAP = {};
  for (var i = 0; i < ITEMS.length; i++) GROUP_MAP[ITEMS[i].id] = ITEMS[i].group;

  var model = {
    W: 400,
    H: 330,
    ITEMS: ITEMS.map(function (it) { return it.id; }),
    place: function (item) {
      var key = typeof item === 'string' ? item : (item && item.id);
      return GROUP_MAP[key] || null;
    },
    safeShelf: function (list) {
      if (!Array.isArray(list)) return false;
      for (var k = 0; k < list.length; k++) {
        if (model.place(list[k]) !== 'food') return false;
      }
      return true;
    }
  };

  /* Simple, recognisable, non-brand item icons centered at (x, y) */
  function itemArt(id, x, y, sc, opts) {
    var s = sc || 1;
    var o = opts || {};
    var cls = o.cls === false ? '' : ' class="obj-item"';
    var inner = '';
    if (id === 'medicine') {
      inner = '<rect x="-24" y="-16" width="48" height="32" rx="6" fill="#ffffff" stroke="#1e293b" stroke-width="2.2"/>' +
        '<rect x="-4" y="-10" width="8" height="20" rx="1.5" fill="#15803d"/>' +
        '<rect x="-10" y="-4" width="20" height="8" rx="1.5" fill="#15803d"/>';
    } else if (id === 'cleaner') {
      inner = '<rect x="-16" y="-14" width="32" height="36" rx="7" fill="#bae6fd" stroke="#0369a1" stroke-width="2.2"/>' +
        '<rect x="-7" y="-24" width="14" height="10" rx="3" fill="#0369a1"/>' +
        '<path d="M16,-6 Q25,-6 25,6 Q25,14 16,14" fill="none" stroke="#0369a1" stroke-width="3"/>' +
        '<rect x="-10" y="-4" width="20" height="14" rx="3" fill="#ffffff" stroke="#0369a1" stroke-width="1.4"/>';
    } else if (id === 'spray') {
      inner = '<rect x="-13" y="-14" width="26" height="36" rx="5" fill="#fed7aa" stroke="#c2410c" stroke-width="2.2"/>' +
        '<rect x="-7" y="-24" width="14" height="10" rx="2" fill="#475569"/>' +
        '<line x1="7" y1="-20" x2="15" y2="-20" stroke="#475569" stroke-width="2.5" stroke-linecap="round"/>' +
        '<circle cx="0" cy="4" r="6" fill="#ffffff" stroke="#c2410c" stroke-width="1.6"/>';
    } else if (id === 'rice') {
      inner = '<path d="M-18,-10 Q-20,20 -14,22 L14,22 Q20,20 18,-10 L11,-20 L-11,-20 Z" fill="#fef3c7" stroke="#b45309" stroke-width="2.2"/>' +
        '<line x1="-11" y1="-12" x2="11" y2="-12" stroke="#b45309" stroke-width="2.2"/>' +
        '<circle cx="-5" cy="4" r="2.2" fill="#d97706"/><circle cx="0" cy="8" r="2.2" fill="#d97706"/><circle cx="5" cy="3" r="2.2" fill="#d97706"/>';
    } else if (id === 'apple') {
      inner = '<circle cx="-5" cy="3" r="14" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>' +
        '<circle cx="5" cy="3" r="14" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>' +
        '<circle cx="0" cy="4" r="12" fill="#ef4444"/>' +
        '<path d="M0,-10 Q1,-18 4,-20" fill="none" stroke="#78350f" stroke-width="2.6" stroke-linecap="round"/>' +
        '<ellipse cx="8" cy="-16" rx="7" ry="4" transform="rotate(-25 8 -16)" fill="#22c55e" stroke="#15803d" stroke-width="1.5"/>';
    } else if (id === 'milk') {
      inner = '<rect x="-15" y="-10" width="30" height="32" rx="4" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.2"/>' +
        '<polygon points="-15,-10 0,-22 15,-10" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="2.2"/>' +
        '<rect x="-9" y="0" width="18" height="10" rx="2" fill="#3b82f6"/>';
    } else if (id === 'yellow-bottle') {
      inner = '<rect x="-14" y="-8" width="28" height="36" rx="7" fill="#fef08a" stroke="#ca8a04" stroke-width="2.4"/>' +
        '<path d="M-14,-4 Q-14,-16 -6,-18 L6,-18 Q14,-16 14,-4 Z" fill="#fef9c3" stroke="#ca8a04" stroke-width="2.2"/>' +
        '<rect x="-7" y="-25" width="14" height="7" rx="2" fill="#475569"/>' +
        '<rect x="-11" y="2" width="22" height="14" rx="2" fill="#ffffff" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="3 2"/>';
    }
    return '<g' + cls + ' transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + inner + '</g>';
  }

  function personArt(x, y, s, opts) {
    var sc = s || 1;
    var o = opts || {};
    var shirt = o.shirt || '#2563eb';
    var hair = o.hair || '#1e293b';
    var skin = o.skin || '#fde68a';
    var pants = o.pants || '#334155';
    var extra = o.longHair
      ? '<path d="M-15,-22 Q-18,-6 -13,2 L13,2 Q18,-6 15,-22 Z" fill="' + hair + '"/>'
      : '';
    var bun = o.bun ? '<circle cx="0" cy="-35" r="6" fill="' + hair + '"/>' : '';
    var cls = o.cls ? ' class="' + o.cls + '"' : '';
    return '<g' + cls + ' transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      bun + extra +
      '<rect x="-9" y="20" width="7" height="16" rx="3" fill="' + pants + '"/>' +
      '<rect x="2" y="20" width="7" height="16" rx="3" fill="' + pants + '"/>' +
      '<path d="M-13,-2 L-22,12" stroke="' + shirt + '" stroke-width="5.5" stroke-linecap="round"/>' +
      '<path d="M13,-2 L22,12" stroke="' + shirt + '" stroke-width="5.5" stroke-linecap="round"/>' +
      '<circle cx="-22" cy="13" r="3.5" fill="' + skin + '"/>' +
      '<circle cx="22" cy="13" r="3.5" fill="' + skin + '"/>' +
      '<rect x="-14" y="-5" width="28" height="28" rx="8" fill="' + shirt + '" stroke="#1e293b" stroke-width="1.8"/>' +
      '<circle cx="0" cy="-19" r="14" fill="' + skin + '" stroke="#1e293b" stroke-width="1.8"/>' +
      '<path d="M-14,-21 A14,14 0 0,1 14,-21 Q7,-29 0,-27 Q-7,-29 -14,-21 Z" fill="' + hair + '"/>' +
      '<circle cx="-5" cy="-19" r="1.9" fill="#1e293b"/>' +
      '<circle cx="5" cy="-19" r="1.9" fill="#1e293b"/>' +
      '<path d="M-4.5,-13 Q0,-9.5 4.5,-13" fill="none" stroke="#1e293b" stroke-width="1.8" stroke-linecap="round"/>' +
      '</g>';
  }

  function renderBoardSvg(st) {
    var T = KL.svg.t;
    var out = '<rect width="400" height="330" rx="14" fill="#f8fafc"/>';
    if (st.tab === 'sort') {
      // Top: High locked cabinet & Food shelf
      out += '<rect x="14" y="14" width="180" height="154" rx="12" fill="#fff7ed" stroke="#c2410c" stroke-width="2.4"/>';
      out += T(104, 38, 'Tủ cao có khoá', 'Locked cabinet', { size: 22, weight: 800, fill: '#9a3412' });
      // Padlock icon
      out += '<g transform="translate(0 56)"><rect x="168" y="22" width="16" height="14" rx="3" fill="#c2410c"/>' +
        '<path d="M171,22 V17 A5,5 0 0,1 181,17 V22" fill="none" stroke="#9a3412" stroke-width="2.2"/></g>';

      out += '<rect x="206" y="14" width="180" height="154" rx="12" fill="#f0fdf4" stroke="#15803d" stroke-width="2.4"/>';
      out += T(296, 38, 'Chỗ để đồ ăn', 'Food shelf', { size: 22, weight: 800, fill: '#166534' });

      // Placed items inside cabinets
      for (var i = 0; i < st.locked.length; i++) {
        out += itemArt(st.locked[i], 48 + i * 56, 118, 0.85, { cls: false });
      }
      for (var j = 0; j < st.food.length; j++) {
        out += itemArt(st.food[j], 240 + j * 56, 118, 0.85, { cls: false });
      }

      // Bottom card: current item to sort or done banner
      out += '<rect x="14" y="180" width="372" height="136" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.4"/>';
      if (st.idx < ITEMS.length) {
        var cur = ITEMS[st.idx];
        out += itemArt(cur.id, 92, 248, 1.35);
        out += T(248, 226, cur.vi, cur.en, { size: 26, weight: 800, fill: '#1e293b' });
        out += T(248, 282, 'Món ' + (st.idx + 1) + ' / ' + ITEMS.length, 'Item ' + (st.idx + 1) + ' / ' + ITEMS.length, { size: 22, weight: 700, fill: '#475569' });
      } else {
        out += T(200, 222, 'Đã xếp xong cả 6 món!', 'All 6 items sorted!', { size: 26, weight: 800, fill: '#15803d' });
        out += T(200, 284, 'Thuốc riêng, đồ ăn riêng', 'Safe and separate', { size: 22, weight: 700, fill: '#334155' });
      }
    } else {
      // Predict tab: old unlabelled soft-drink bottle with yellow liquid + Grandma
      out += '<rect x="16" y="16" width="368" height="218" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2.4"/>';
      out += '<rect x="34" y="182" width="332" height="14" rx="5" fill="#cbd5e1"/>';
      out += itemArt('yellow-bottle', 132, 146, 1.55);
      out += personArt(276, 146, 1.1, { shirt: '#0d9488', hair: '#94a3b8', bun: true });
      out += T(132, 54, 'Chai cũ mất nhãn', 'Unlabelled bottle', { size: 22, weight: 800, fill: '#1e293b' });
      if (!st.predictShown) {
        out += T(200, 276, 'Biết chắc bên trong là gì không?', 'Sure what is inside?', { size: 24, weight: 800, fill: '#1e293b' });
      } else {
        out += T(200, 276, 'Bà nói: nước rửa bát!', 'Grandma: washing-up liquid!', { size: 24, weight: 800, fill: '#b45309' });
      }
    }
    return out;
  }

  function sortWidget(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, S = KL.svg;
    KL.ui.addStyle('s2-home-safety',
      '.hs{display:flex;flex-direction:column;gap:.65rem}.hs svg{width:100%;height:auto;display:block}' +
      '.hs-row{display:flex;flex-wrap:wrap;gap:.45rem;justify-content:center;align-items:center}' +
      '.hs .wk-btn{min-height:56px;min-width:56px;font-size:1rem;font-weight:800;padding:.4rem .8rem}' +
      '.hs .wk-btn[aria-pressed="true"]{background:var(--primary);color:#fff;border-color:var(--primary)}');

    var st = {
      tab: 'sort',
      idx: 0,
      locked: [],
      food: [],
      predictGuess: null,
      predictShown: false
    };

    var wrap = h('div', { 'class': 'hs' }, []);
    var msg = h('div', { 'class': 'wk-msg', 'aria-live': 'polite', 'data-role': 'hs-msg' }, []);

    function showMsg(x, shouldSpeak) {
      KL.ui.clear(msg).appendChild(bi(x));
      if (shouldSpeak && KL.speak && KL.speak.say) KL.speak.say(x);
    }

    var svg = S.create(model.W, model.H, {
      alt: { vi: 'Bảng xếp 6 món đồ trong nhà vào tủ cao có khoá hoặc chỗ để đồ ăn', en: 'Board for sorting 6 household items into a locked cabinet or food shelf' }
    });
    svg.setAttribute('data-role', 'hs-board');

    function makeBtn(label, attrs, onClick) {
      var a = Object.assign({ type: 'button', 'class': 'wk-btn', onclick: onClick }, attrs || {});
      return h('button', a, [bi(label)]);
    }

    var tabSort = makeBtn({ vi: 'Xếp đồ', en: 'Sort items' }, { 'data-role': 'tab-sort' }, function () {
      st.tab = 'sort';
      draw();
      if (st.idx < ITEMS.length) {
        var cur = ITEMS[st.idx];
        showMsg({ vi: 'Món đang hiện là ' + cur.vi + '. Con chọn tủ cao có khoá hay chỗ để đồ ăn nhé.', en: 'Current item: ' + cur.en + '. Choose locked cabinet or food shelf.' }, true);
      } else {
        showMsg({ vi: 'Con đã xếp xong cả 6 món an toàn rồi. Bấm Xếp lại nếu muốn thử lại nhé.', en: 'All 6 items are safely sorted. Tap Reset to practise again.' }, true);
      }
    });

    var tabPredict = makeBtn({ vi: 'Đoán trước', en: 'Predict' }, { 'data-role': 'tab-predict' }, function () {
      st.tab = 'predict';
      draw();
      showMsg({ vi: 'Chai nước ngọt cũ mất nhãn đựng nước màu vàng. Con đoán xem mình biết chắc bên trong là gì không nhé.', en: 'An old unlabelled bottle holds yellow liquid. Guess whether you know for sure what is inside.' }, true);
    });

    function placeCurrent(target) {
      if (st.idx >= ITEMS.length) {
        showMsg({ vi: 'Đã xếp xong cả 6 món rồi. Con bấm Xếp lại nếu muốn chơi thêm nhé.', en: 'All 6 items are placed. Tap Reset to play again.' }, true);
        return;
      }
      var cur = ITEMS[st.idx];
      var expected = model.place(cur.id);
      if (target !== expected) {
        if (expected === 'locked') {
          showMsg({ vi: cur.vi + ' có phải thứ ăn uống được không? Nếu để chung đồ ăn sẽ dễ bị nhầm đấy.', en: 'Is ' + cur.en.toLowerCase() + ' safe to eat or drink? Keeping it near food risks a mix-up.' }, true);
        } else {
          showMsg({ vi: cur.vi + ' là thức ăn sạch, có cần cất vào tủ thuốc và chất tẩy rửa không nhỉ?', en: cur.en + ' is food. Does it belong with medicine and cleaners?' }, true);
        }
        return;
      }
      if (target === 'locked') st.locked.push(cur.id);
      else st.food.push(cur.id);
      st.idx++;
      draw();
      if (st.idx === ITEMS.length) {
        showMsg({ vi: 'Giỏi lắm! Cả 6 món đã ở đúng chỗ: thuốc và chất tẩy rửa để riêng trên cao có khoá, tách khỏi thức ăn.', en: 'Well done! All 6 items are placed safely: medicines and cleaners locked high away from food.' }, true);
        ctx.done('sort-home');
      } else {
        var nxt = ITEMS[st.idx];
        showMsg({ vi: 'Đúng rồi! Món tiếp theo là ' + nxt.vi + '. Con xếp vào đâu?', en: 'Right! Next is ' + nxt.en.toLowerCase() + '. Where should it go?' }, true);
      }
    }

    var btnLocked = makeBtn({ vi: 'Tủ cao có khoá', en: 'Locked cabinet' }, { 'data-role': 'put-locked' }, function () { placeCurrent('locked'); });
    var btnFood = makeBtn({ vi: 'Chỗ để đồ ăn', en: 'Food shelf' }, { 'data-role': 'put-food' }, function () { placeCurrent('food'); });
    var btnReset = makeBtn({ vi: 'Xếp lại', en: 'Reset' }, { 'data-role': 'reset-sort' }, function () {
      st.idx = 0;
      st.locked = [];
      st.food = [];
      draw();
      showMsg({ vi: 'Đã làm mới. Con xếp ' + ITEMS[0].vi + ' vào đúng chỗ nhé.', en: 'Reset done. Place the ' + ITEMS[0].en.toLowerCase() + ' in the right spot.' }, true);
    });

    var guessSure = makeBtn({ vi: 'Biết chắc', en: 'Sure' }, { 'data-role': 'guess-sure' }, function () {
      st.predictGuess = 'sure';
      st.predictShown = false;
      draw();
      showMsg({ vi: 'Con chọn Biết chắc. Con bấm Hỏi bà xem bên trong thật sự là gì nhé.', en: 'You picked Sure. Tap Ask Grandma to check what is really inside.' }, true);
    });

    var guessUnsure = makeBtn({ vi: 'Chưa biết chắc', en: 'Not sure' }, { 'data-role': 'guess-unsure' }, function () {
      st.predictGuess = 'unsure';
      st.predictShown = false;
      draw();
      showMsg({ vi: 'Con chọn Chưa biết chắc. Con bấm Hỏi bà xem bên trong là gì nhé.', en: 'You picked Not sure. Tap Ask Grandma to check what is inside.' }, true);
    });

    var askBtn = makeBtn({ vi: 'Hỏi bà xem', en: 'Ask Grandma' }, { 'data-role': 'ask-grandma' }, function () {
      if (!st.predictGuess) {
        showMsg({ vi: 'Con chọn Biết chắc hoặc Chưa biết chắc trước rồi hãy bấm Hỏi bà xem nhé.', en: 'Choose Sure or Not sure first, then tap Ask Grandma.' }, true);
        return;
      }
      st.predictShown = true;
      draw();
      if (st.predictGuess === 'unsure') {
        showMsg({ vi: 'Đúng rồi! Bà bảo đó là nước rửa bát rót vào chai cũ, không phải nước ngọt. Không rõ thì luôn hỏi người lớn.', en: 'Right! Grandma says it is washing-up liquid in an old bottle, not juice. Always ask adults.' }, true);
      } else {
        showMsg({ vi: 'Bất ngờ chưa! Bà bảo đó là nước rửa bát rót sang chai cũ, không phải nước ngọt. Vỏ chai cũ không nói chắc thứ bên trong.', en: 'Surprise! Grandma says it is washing-up liquid, not a drink. An old bottle never proves what is inside.' }, true);
      }
      ctx.done('predict-bottle');
    });

    var tabRow = h('div', { 'class': 'hs-row' }, [tabSort, tabPredict]);
    var sortRow = h('div', { 'class': 'hs-row' }, [btnLocked, btnFood, btnReset]);
    var predictRow = h('div', { 'class': 'hs-row' }, [guessSure, guessUnsure, askBtn]);

    function draw() {
      svg.innerHTML = renderBoardSvg(st);
      svg.setAttribute('data-sorted', String(st.idx));
      svg.setAttribute('data-predict-shown', st.predictShown ? '1' : '0');
      tabSort.setAttribute('aria-pressed', st.tab === 'sort' ? 'true' : 'false');
      tabPredict.setAttribute('aria-pressed', st.tab === 'predict' ? 'true' : 'false');
      guessSure.setAttribute('aria-pressed', st.predictGuess === 'sure' ? 'true' : 'false');
      guessUnsure.setAttribute('aria-pressed', st.predictGuess === 'unsure' ? 'true' : 'false');
      sortRow.hidden = st.tab !== 'sort';
      predictRow.hidden = st.tab !== 'predict';
    }

    wrap.appendChild(tabRow);
    wrap.appendChild(svg);
    wrap.appendChild(sortRow);
    wrap.appendChild(predictRow);
    wrap.appendChild(msg);
    host.appendChild(wrap);
    draw();
    showMsg({ vi: 'Con xem món đang hiện (' + ITEMS[0].vi + ') rồi chọn Tủ cao có khoá hoặc Chỗ để đồ ăn nhé.', en: 'Look at the item (' + ITEMS[0].en + ') and tap Locked cabinet or Food shelf.' }, false);

    return { destroy: function () {} };
  }

  sortWidget.model = model;
  sortWidget.art = { itemArt: itemArt, personArt: personArt };
  KL.registerWidget('s2-home-safety/sort', sortWidget);
})(typeof window !== 'undefined' ? window : globalThis);
