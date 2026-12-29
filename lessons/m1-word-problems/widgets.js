/* [Gemini] m1-word-problems widgets (grade 1, Toán 1 · Bài toán có lời văn).
 * CHỜ ĐỐI CHIẾU SGK: Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT).
 * "story": 4 interactive short stories (non-alternating ops: +, -, -, +) + predict-before-watching tab
 * (5 birds on tree, 2 fly in -> guess + or - then tap Watch story).
 * Exports KL.widgets['m1-word-problems/story'].model (pure: op, answer, isAnswer) and .art.
 * All drawings and code are original.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  function bird(x, y, flip, cls) {
    var tr = flip ? ' transform="translate(' + (x * 2) + ' 0) scale(-1 1)"' : '';
    return '<g class="obj-bird' + (cls ? ' obj-' + cls : '') + '"' + tr + '>' +
      '<ellipse cx="' + x + '" cy="' + y + '" rx="14" ry="10" fill="#38bdf8" stroke="#0c4a6e" stroke-width="2"/>' +
      '<circle cx="' + (x + 11) + '" cy="' + (y - 7) + '" r="7" fill="#38bdf8" stroke="#0c4a6e" stroke-width="2"/>' +
      '<polygon points="' + (x + 17) + ',' + (y - 8) + ' ' + (x + 24) + ',' + (y - 6) + ' ' + (x + 17) + ',' + (y - 4) + '" fill="#f97316"/>' +
      '<circle cx="' + (x + 13) + '" cy="' + (y - 9) + '" r="1.7" fill="#0f172a"/>' +
      '<path d="M' + (x - 13) + ',' + y + ' l-9,-5 l3,9 z" fill="#0284c7" stroke="#0c4a6e" stroke-width="1.5"/>' +
      '<path d="M' + (x - 4) + ',' + (y - 2) + ' q6,-10 12,-2" fill="#bae6fd" stroke="#0c4a6e" stroke-width="1.5"/></g>';
  }

  function butterfly(x, y, cls) {
    return '<g class="obj-butterfly' + (cls ? ' obj-' + cls : '') + '">' +
      '<ellipse cx="' + (x - 8) + '" cy="' + (y - 5) + '" rx="8" ry="6" fill="#f472b6" stroke="#9d174d" stroke-width="1.8"/>' +
      '<ellipse cx="' + (x + 8) + '" cy="' + (y - 5) + '" rx="8" ry="6" fill="#f472b6" stroke="#9d174d" stroke-width="1.8"/>' +
      '<ellipse cx="' + (x - 6) + '" cy="' + (y + 5) + '" rx="6" ry="5" fill="#fbcfe8" stroke="#9d174d" stroke-width="1.6"/>' +
      '<ellipse cx="' + (x + 6) + '" cy="' + (y + 5) + '" rx="6" ry="5" fill="#fbcfe8" stroke="#9d174d" stroke-width="1.6"/>' +
      '<rect x="' + (x - 2) + '" y="' + (y - 9) + '" width="4" height="18" rx="2" fill="#475569"/></g>';
  }

  function frog(x, y, cls) {
    return '<g class="obj-frog' + (cls ? ' obj-' + cls : '') + '">' +
      '<ellipse cx="' + x + '" cy="' + y + '" rx="14" ry="10" fill="#4ade80" stroke="#15803d" stroke-width="2"/>' +
      '<circle cx="' + (x - 6) + '" cy="' + (y - 9) + '" r="5" fill="#ffffff" stroke="#15803d" stroke-width="1.8"/>' +
      '<circle cx="' + (x + 6) + '" cy="' + (y - 9) + '" r="5" fill="#ffffff" stroke="#15803d" stroke-width="1.8"/>' +
      '<circle cx="' + (x - 6) + '" cy="' + (y - 9) + '" r="2" fill="#0f172a"/>' +
      '<circle cx="' + (x + 6) + '" cy="' + (y - 9) + '" r="2" fill="#0f172a"/></g>';
  }

  function star(x, y, cls) {
    return '<g class="obj-star' + (cls ? ' obj-' + cls : '') + '">' +
      '<polygon points="' + x + ',' + (y - 13) + ' ' + (x + 4) + ',' + (y - 4) + ' ' + (x + 13) + ',' + (y - 3) + ' ' +
      (x + 6) + ',' + (y + 3) + ' ' + (x + 8) + ',' + (y + 12) + ' ' + x + ',' + (y + 7) + ' ' +
      (x - 8) + ',' + (y + 12) + ' ' + (x - 6) + ',' + (y + 3) + ' ' + (x - 13) + ',' + (y - 3) + ' ' + (x - 4) + ',' + (y - 4) +
      '" fill="#facc15" stroke="#a16207" stroke-width="1.8" stroke-linejoin="round"/></g>';
  }

  function duck(x, y, cls) {
    return '<g class="obj-duck' + (cls ? ' obj-' + cls : '') + '">' +
      '<ellipse cx="' + x + '" cy="' + y + '" rx="13" ry="9" fill="#fde047" stroke="#a16207" stroke-width="2"/>' +
      '<circle cx="' + (x + 10) + '" cy="' + (y - 9) + '" r="6.5" fill="#fde047" stroke="#a16207" stroke-width="2"/>' +
      '<polygon points="' + (x + 16) + ',' + (y - 10) + ' ' + (x + 22) + ',' + (y - 8) + ' ' + (x + 16) + ',' + (y - 6) + '" fill="#f97316"/>' +
      '<circle cx="' + (x + 12) + '" cy="' + (y - 11) + '" r="1.5" fill="#0f172a"/></g>';
  }

  var model = {
    /** Four stories with non-alternating operations: +, -, -, +; distinct number pairs from all lesson questions */
    STORIES: [
      {
        id: 's1', action: 'add', a: 4, b: 2, item: 'butterfly',
        unit: { vi: 'con bướm', en: 'butterflies' }, cap: { vi: '4 bướm, 2 con bay tới', en: '4 here, 2 fly in' },
        text: { vi: 'Có 4 con bướm, 2 con nữa bay tới. Có tất cả mấy con?', en: '4 butterflies, 2 more fly in. How many altogether?' }
      },
      {
        id: 's2', action: 'sub', a: 7, b: 2, item: 'frog',
        unit: { vi: 'con ếch', en: 'frogs' }, cap: { vi: '7 ếch, 2 con nhảy đi', en: '7 frogs, 2 hop away' },
        text: { vi: 'Có 7 con ếch trên lá, 2 con nhảy đi. Còn mấy con ếch?', en: '7 frogs on a leaf, 2 hop away. How many frogs left?' }
      },
      {
        id: 's3', action: 'sub', a: 10, b: 4, item: 'star',
        unit: { vi: 'ngôi sao', en: 'stars' }, cap: { vi: '10 sao, tặng bạn 4', en: '10 stars, 4 given away' },
        text: { vi: 'Có 10 ngôi sao giấy, tặng bạn 4 ngôi. Còn mấy ngôi sao?', en: '10 paper stars, 4 given away. How many stars left?' }
      },
      {
        id: 's4', action: 'add', a: 4, b: 5, item: 'duck',
        unit: { vi: 'con vịt', en: 'ducks' }, cap: { vi: '4 vịt, 5 con bơi tới', en: '4 ducks, 5 swim in' },
        text: { vi: 'Ao có 4 con vịt, 5 con nữa bơi tới. Có tất cả mấy con?', en: '4 ducks on a pond, 5 more swim in. How many altogether?' }
      }
    ],
    PREDICT: {
      id: 'pred', action: 'add', a: 5, b: 2, item: 'bird',
      unit: { vi: 'con chim', en: 'birds' },
      text: { vi: 'Cây có 5 con chim, thêm 2 con bay tới. Cộng hay trừ?', en: '5 birds on a tree, 2 more fly in. Add or subtract?' }
    },
    op: function (story) {
      if (!story) return null;
      if (story.action === 'add') return '+';
      if (story.action === 'sub') return '-';
      return null;
    },
    answer: function (story) {
      var o = model.op(story);
      if (!o || typeof story.a !== 'number' || typeof story.b !== 'number') return null;
      var res = o === '+' ? story.a + story.b : story.a - story.b;
      if (res < 0 || res > 20) return null;
      return res;
    },
    isAnswer: function (story, n) {
      var ans = model.answer(story);
      return ans !== null && typeof n === 'number' && n === ans;
    }
  };

  function setBi(el, obj) {
    KL.ui.clear(el).appendChild(KL.ui.bi(obj));
  }

  function drawItem(kind, x, y, flip) {
    if (kind === 'bird') return bird(x, y, flip);
    if (kind === 'butterfly') return butterfly(x, y);
    if (kind === 'frog') return frog(x, y);
    if (kind === 'star') return star(x, y);
    return flip ? '<g transform="translate(' + (x * 2) + ' 0) scale(-1 1)">' + duck(x, y) + '</g>' : duck(x, y);
  }

  function storyWidget(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, S = KL.svg, T = KL.svg.t, arrow = KL.svg.arrow;
    KL.ui.addStyle('m1-word-problems',
      '.wp{display:flex;flex-direction:column;gap:.65rem}' +
      '.wp svg{width:100%;height:auto;display:block;touch-action:manipulation}' +
      '.wp-row{display:flex;flex-wrap:wrap;gap:.55rem;justify-content:center;align-items:center}' +
      '.wp .wk-btn{min-height:56px;min-width:6rem;font-size:1.05rem;font-weight:800;padding:.45rem .85rem}' +
      '.wp .wk-btn.is-on{outline:3px solid #2563eb;background:#dbeafe;color:#1e3a8a}' +
      '.wp-story{font-size:1.05rem;font-weight:800;text-align:center;color:#1e293b}'
    );

    var st = {
      tab: 'story',
      idx: 0,
      moved: false,
      opDone: false,
      solved: {},
      predGuess: null,
      predWatched: false
    };

    var wrap = h('div.wp');
    var storyBox = h('div.wp-story', { 'data-role': 'wp-story' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'wp-msg' });
    var svg = S.create(400, 210, { alt: { vi: 'Hình minh hoạ chuyện toán học', en: 'Illustration for the maths story' } });
    svg.setAttribute('data-role', 'wp-board');

    var tabStory = h('button.wk-btn', { type: 'button', 'data-role': 'tab-story', onclick: function () { switchTab('story'); } }, bi({ vi: '4 chuyện', en: '4 stories' }));
    var tabPred = h('button.wk-btn', { type: 'button', 'data-role': 'tab-predict', onclick: function () { switchTab('predict'); } }, bi({ vi: 'Đoán trước', en: 'Predict' }));

    var btnAnim = h('button.wk-btn', { type: 'button', 'data-role': 'btn-animate', onclick: function () { doAnim(); } }, bi({ vi: 'Xem chuyển động', en: 'Watch move' }));
    var btnPlus = h('button.wk-btn', { type: 'button', 'data-role': 'pick-plus', onclick: function () { pickOp('+'); } }, bi({ vi: 'Phép cộng', en: 'Add' }));
    var btnMinus = h('button.wk-btn', { type: 'button', 'data-role': 'pick-minus', onclick: function () { pickOp('-'); } }, bi({ vi: 'Phép trừ', en: 'Subtract' }));
    var btnAnsA = h('button.wk-btn', { type: 'button', 'data-role': 'ans-0', onclick: function () { pickAns(0); } });
    var btnAnsB = h('button.wk-btn', { type: 'button', 'data-role': 'ans-1', onclick: function () { pickAns(1); } });
    var btnNext = h('button.wk-btn', { type: 'button', 'data-role': 'btn-next', onclick: function () { doNext(); } }, bi({ vi: 'Chuyện tiếp', en: 'Next story' }));

    var opRow = h('div.wp-row', { 'data-role': 'op-controls' }, [btnAnim, btnPlus, btnMinus]);
    var ansRow = h('div.wp-row', { 'data-role': 'ans-controls', hidden: true }, [btnAnsA, btnAnsB, btnNext]);

    var predPlus = h('button.wk-btn', { type: 'button', 'data-role': 'pred-plus', onclick: function () { pickPred('+'); } }, bi({ vi: 'Phép cộng', en: 'Add' }));
    var predMinus = h('button.wk-btn', { type: 'button', 'data-role': 'pred-minus', onclick: function () { pickPred('-'); } }, bi({ vi: 'Phép trừ', en: 'Subtract' }));
    var btnWatch = h('button.wk-btn', { type: 'button', 'data-role': 'btn-watch', onclick: function () { doWatch(); } }, bi({ vi: 'Xem chuyện', en: 'Watch story' }));
    var btnResetPred = h('button.wk-btn', { type: 'button', 'data-role': 'btn-reset-pred', onclick: function () { resetPred(); } }, bi({ vi: 'Thử lại', en: 'Try again' }));
    var predRow = h('div.wp-row', { 'data-role': 'pred-controls', hidden: true }, [predPlus, predMinus, btnWatch, btnResetPred]);

    function curStory() { return model.STORIES[st.idx]; }
    function solvedCount() { return Object.keys(st.solved).length; }

    function showMsg(obj, speakNow) {
      setBi(msg, obj);
      if (speakNow && KL.speak) KL.speak.say(obj);
    }

    function ansChoices(s) {
      var ans = model.answer(s);
      var wrong = s.action === 'add' ? Math.max(1, s.a - s.b) : s.a + s.b;
      var rightOpt = { ok: true, label: { vi: ans + ' ' + s.unit.vi, en: ans + ' ' + s.unit.en } };
      var wrongOpt = { ok: false, label: { vi: wrong + ' ' + s.unit.vi, en: wrong + ' ' + s.unit.en } };
      return st.idx < 2 ? [wrongOpt, rightOpt] : [rightOpt, wrongOpt];   // never left, right, left, right
    }

    function drawScene(s, moved, labelVi, labelEn) {
      var out = '<rect width="400" height="210" rx="16" fill="#f8fafc"/>';
      // Soft stage panel
      out += '<rect x="16" y="18" width="224" height="122" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>';
      if (s.item === 'bird') out += '<path d="M26,24 V130 M26,70 H226 M26,118 H226" fill="none" stroke="#78350f" stroke-width="6" stroke-linecap="round"/>';
      var stay = s.action === 'sub' ? (s.a - s.b) : s.a;
      for (var i = 0; i < stay; i++) {
        var r = Math.floor(i / 4), c = i % 4;
        out += drawItem(s.item, 48 + c * 50, 56 + r * 48, false);
      }
      // Second group (arriving or leaving)
      var shift = moved ? (s.action === 'add' ? -22 : 18) : 0;
      for (var j = 0; j < s.b; j++) {
        var per = s.b > 4 ? 3 : 2, rr = Math.floor(j / per), cc = j % per;
        out += drawItem(s.item, (per === 3 ? 296 : 292) + shift + cc * (per === 3 ? 38 : 48), 56 + rr * 48, s.action === 'add');
      }
      if (s.action === 'add') {
        out += arrow(274, 80, 244, 80, '#15803d', 4);
      } else {
        out += arrow(244, 80, 274, 80, '#dc2626', 4);
      }
      out += T(200, 174, labelVi, labelEn, { size: 26, weight: 800, fill: '#1e293b' });
      return out;
    }

    function draw() {
      tabStory.className = 'wk-btn' + (st.tab === 'story' ? ' is-on' : '');
      tabPred.className = 'wk-btn' + (st.tab === 'predict' ? ' is-on' : '');
      opRow.hidden = st.tab !== 'story';
      ansRow.hidden = st.tab !== 'story' || !st.opDone;
      predRow.hidden = st.tab !== 'predict';

      if (st.tab === 'story') {
        var s = curStory();
        setBi(storyBox, { vi: 'Chuyện ' + (st.idx + 1) + ' / 4: ' + s.text.vi, en: 'Story ' + (st.idx + 1) + ' / 4: ' + s.text.en });
        svg.innerHTML = drawScene(s, st.moved, s.cap.vi, s.cap.en);
        svg.setAttribute('data-story', s.id);
        svg.setAttribute('data-op-done', st.opDone ? '1' : '0');
        var ch = ansChoices(s);
        setBi(btnAnsA, ch[0].label);
        setBi(btnAnsB, ch[1].label);
      } else {
        var p = model.PREDICT;
        setBi(storyBox, p.text);
        var pVi = st.predWatched ? 'Thêm vào: dùng phép cộng' : '5 chim trên cây, 2 bay tới';
        var pEn = st.predWatched ? 'Adding more: use addition' : '5 birds on tree, 2 fly in';
        svg.innerHTML = drawScene(p, st.predWatched, pVi, pEn);
        svg.setAttribute('data-watched', st.predWatched ? '1' : '0');
        predPlus.className = 'wk-btn' + (st.predGuess === '+' ? ' is-on' : '');
        predMinus.className = 'wk-btn' + (st.predGuess === '-' ? ' is-on' : '');
        btnWatch.disabled = !st.predGuess || st.predWatched;
      }
    }

    function switchTab(tab) {
      st.tab = tab;
      draw();
      if (tab === 'story') {
        showMsg({ vi: 'Con nghe chuyện, chọn Phép cộng hay Phép trừ rồi chọn câu trả lời nhé.', en: 'Listen to the story, pick Add or Subtract, then pick the answer.' }, true);
      } else {
        showMsg({ vi: '5 con chim trên cây, thêm 2 con bay tới. Con đoán phép tính rồi bấm Xem chuyện.', en: '5 birds on a tree and 2 more fly in. Guess the operation, then tap Watch story.' }, true);
      }
    }

    function doAnim() {
      st.moved = !st.moved;
      draw();
      var s = curStory();
      var txt = s.action === 'add'
        ? { vi: 'Nhìn kìa, có thêm ' + s.b + ' ' + s.unit.vi + ' tới gần. Con chọn phép tính nào?', en: 'Look, ' + s.b + ' more ' + s.unit.en + ' arrive. Which operation?' }
        : { vi: 'Nhìn kìa, ' + s.b + ' ' + s.unit.vi + ' đang rời đi. Con chọn phép tính nào?', en: 'Look, ' + s.b + ' ' + s.unit.en + ' leave. Which operation?' };
      showMsg(txt, true);
    }

    function pickOp(chosen) {
      var s = curStory();
      if (chosen === model.op(s)) {
        st.opDone = true;
        st.moved = true;
        draw();
        var opName = chosen === '+' ? { vi: 'phép cộng', en: 'addition' } : { vi: 'phép trừ', en: 'subtraction' };
        showMsg({ vi: 'Đúng rồi, dùng ' + opName.vi + '! Giờ con chọn câu trả lời bên dưới nhé.', en: 'Right, use ' + opName.en + '! Now pick the answer below.' }, true);
      } else {
        showMsg({ vi: 'Chưa đúng. Con xem mũi tên là thêm vào hay rời đi nhé.', en: 'Not quite. Check whether the arrow shows more arriving or leaving.' }, true);
      }
    }

    function pickAns(slot) {
      var s = curStory();
      if (!st.opDone) return;
      var ch = ansChoices(s)[slot];
      if (ch.ok) {
        st.solved[s.id] = true;
        var n = solvedCount();
        if (n >= 1) ctx.done('solve-one');
        if (n >= 4) ctx.done('solve-all');
        st.idx = (st.idx + 1) % model.STORIES.length;
        st.opDone = false;
        st.moved = false;
        draw();
        showMsg({ vi: 'Đúng rồi: ' + ch.label.vi + '! Con đã làm xong ' + n + ' trên 4 chuyện.', en: 'Right: ' + ch.label.en + '! You finished ' + n + ' of 4 stories.' }, true);
      } else {
        showMsg({ vi: 'Chưa đúng. Con đếm lại theo phép tính vừa chọn nhé.', en: 'Not quite. Count again using the operation you picked.' }, true);
      }
    }

    function doNext() {
      st.idx = (st.idx + 1) % model.STORIES.length;
      st.opDone = false;
      st.moved = false;
      draw();
      showMsg({ vi: 'Chuyện mới rồi. Con chọn Phép cộng hay Phép trừ nhé.', en: 'New story ready. Pick Add or Subtract.' }, true);
    }

    function pickPred(g) {
      if (st.predWatched) return;
      st.predGuess = g;
      draw();
      var txt = g === '+'
        ? { vi: 'Con đoán phép cộng. Giờ bấm Xem chuyện nhé.', en: 'You guessed add. Now tap Watch story.' }
        : { vi: 'Con đoán phép trừ. Giờ bấm Xem chuyện nhé.', en: 'You guessed subtract. Now tap Watch story.' };
      showMsg(txt, true);
    }

    function doWatch() {
      if (!st.predGuess || st.predWatched) return;
      st.predWatched = true;
      draw();
      ctx.done('predict-birds');   // guessing first is the task; a wrong guess still counts
      if (st.predGuess === model.op(model.PREDICT)) {
        showMsg({ vi: 'Đoán đúng rồi! Chim bay tới thêm nên ta dùng phép cộng.', en: 'Spot on! More birds fly in, so we add.' }, true);
      } else {
        showMsg({ vi: 'Con xem này, chim bay tới nên trên cây nhiều thêm. Chuyện này dùng phép cộng.', en: 'Look, birds fly in, so there are more on the tree. This story uses addition.' }, true);
      }
    }

    function resetPred() {
      st.predGuess = null;
      st.predWatched = false;
      draw();
      showMsg({ vi: 'Con đoán lại xem chim bay tới thì cộng hay trừ, rồi bấm Xem chuyện nhé.', en: 'Guess whether arriving birds means add or subtract, then tap Watch story.' }, true);
    }

    wrap.appendChild(h('div.wp-row', null, [tabStory, tabPred]));
    wrap.appendChild(storyBox);
    wrap.appendChild(svg);
    wrap.appendChild(opRow);
    wrap.appendChild(ansRow);
    wrap.appendChild(predRow);
    wrap.appendChild(msg);
    host.appendChild(wrap);

    draw();
    showMsg({ vi: 'Con xem hình, bấm Xem chuyển động rồi chọn Phép cộng hay Phép trừ nhé.', en: 'Look at the picture, tap Watch move, then pick Add or Subtract.' }, false);

    return { destroy: function () {} };
  }

  storyWidget.model = model;
  storyWidget.art = { bird: bird, butterfly: butterfly, frog: frog, star: star, duck: duck };

  KL.registerWidget('m1-word-problems/story', storyWidget);
})(typeof window !== 'undefined' ? window : globalThis);
