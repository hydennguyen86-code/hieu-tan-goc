/* [Gemini] s1-healthy-body widgets (grade 1, Tự nhiên và Xã hội).
 * "wash": five-step handwashing sequence (wet -> soap -> rub -> rinse -> dry) with pure model
 * and a "Predict" tab comparing rinsing with water only vs washing with soap on paint-stained hands.
 * Pure model: KL.widgets['s1-healthy-body/wash'].model (s1-healthy-body.test.js).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var STEPS = [
    { id: 'wet', vi: 'Làm ướt tay', en: 'Wet hands' },
    { id: 'soap', vi: 'Lấy xà phòng', en: 'Get soap' },
    { id: 'rub', vi: 'Xoa đều tay', en: 'Rub well' },
    { id: 'rinse', vi: 'Xả nước sạch', en: 'Rinse off' },
    { id: 'dry', vi: 'Lau khô tay', en: 'Dry hands' }
  ];

  var ORDER = STEPS.map(function (s) { return s.id; });

  /** Hint for a step tapped too early, true for the state the hands are in. */
  function early(sid, done) {
    var foam = done.indexOf('soap') >= 0;
    if (sid === 'soap') return { vi: 'Tay còn khô thì xà phòng có ra bọt không?', en: 'If hands are dry, will soap foam well?' };
    if (sid === 'rub') return { vi: 'Trên tay chưa có xà phòng. Xoa thế này có sạch không?', en: 'No soap on your hands yet. Will rubbing get them clean?' };
    if (sid === 'rinse') return foam
      ? { vi: 'Bọt đã phủ khắp các ngón tay chưa?', en: 'Has the foam covered every finger yet?' }
      : { vi: 'Xả nước là để trôi bọt. Trên tay đã có bọt chưa?', en: 'Rinsing washes foam away. Is there any foam yet?' };
    return foam
      ? { vi: 'Tay còn bọt xà phòng. Lau khăn ngay có được không?', en: 'Your hands still have foam. Can you dry them yet?' }
      : { vi: 'Tay chưa rửa. Lau khăn có sạch vết màu không?', en: 'Your hands are not washed yet. Will a towel clean them?' };
  }

  var model = {
    early: early,
    STEPS: STEPS,
    ORDER: ORDER,
    /** Returns the next required step id given the completed list, or null when all 5 are done. */
    next: function (done) {
      var arr = Array.isArray(done) ? done : [];
      for (var i = 0; i < ORDER.length; i++) {
        if (arr[i] !== ORDER[i]) return ORDER[i];
      }
      return null;
    },
    /** Pure check of a step sequence: returns { ok, complete, next, badAt }. */
    check: function (list) {
      var arr = Array.isArray(list) ? list : [];
      for (var i = 0; i < arr.length; i++) {
        if (i >= ORDER.length || arr[i] !== ORDER[i]) {
          return { ok: false, complete: false, next: ORDER[i] || null, badAt: i };
        }
      }
      var complete = arr.length === ORDER.length;
      return { ok: true, complete: complete, next: complete ? null : ORDER[arr.length], badAt: -1 };
    },
    /** Pure outcome for the Predict tab: soap washes paint off much better than water alone. */
    predictWinner: function () { return 'soap'; }
  };

  function handSvg(cx, cy, s, opts) {
    opts = opts || {};
    var skin = '#fcd9b6', line = '#9a3412';
    var inner = '<rect x="-24" y="-8" width="48" height="40" rx="12" fill="' + skin + '" stroke="' + line + '" stroke-width="3"/>' +
      [-17, -6, 5, 16].map(function (fx, i) {
        var len = [26, 32, 30, 22][i];
        return '<rect x="' + (fx - 5) + '" y="' + (-8 - len) + '" width="10" height="' + (len + 6) + '" rx="5" fill="' + skin + '" stroke="' + line + '" stroke-width="3"/>';
      }).join('') +
      '<rect x="-40" y="2" width="24" height="10" rx="5" fill="' + skin + '" stroke="' + line + '" stroke-width="3" transform="rotate(-30 -24 7)"/>';
    if (opts.paint) {
      var op = opts.paint === 'faint' ? '0.55' : '0.9';
      inner += '<g opacity="' + op + '"><circle cx="-8" cy="6" r="9" fill="#9333ea"/><circle cx="10" cy="14" r="8" fill="#ea580c"/><circle cx="4" cy="-16" r="5" fill="#9333ea"/><circle cx="-12" cy="-10" r="4" fill="#ea580c"/></g>';
    }
    if (opts.drops) {
      inner += '<circle cx="-14" cy="24" r="4" fill="#38bdf8"/><circle cx="14" cy="20" r="4" fill="#38bdf8"/><circle cx="0" cy="-22" r="3.5" fill="#38bdf8"/>';
    }
    if (opts.foam) {
      inner += '<circle cx="-16" cy="4" r="8" fill="#fff" stroke="#38bdf8" stroke-width="2"/><circle cx="12" cy="-4" r="9" fill="#fff" stroke="#38bdf8" stroke-width="2"/><circle cx="0" cy="16" r="10" fill="#fff" stroke="#38bdf8" stroke-width="2"/><circle cx="14" cy="14" r="7" fill="#fff" stroke="#38bdf8" stroke-width="2"/>';
    }
    if (opts.sparkle) {
      inner += '<path d="M-36,-22 L-32,-32 L-28,-22 L-18,-18 L-28,-14 L-32,-4 L-36,-14 L-46,-18 Z" fill="#facc15"/>' +
        '<path d="M30,-20 L33,-28 L36,-20 L44,-17 L36,-14 L33,-6 L30,-14 L22,-17 Z" fill="#facc15"/>';
    }
    return '<g transform="translate(' + cx + ' ' + cy + ') scale(' + s + ')">' + inner + '</g>';
  }

  function washScene(done) {
    var n = done.length;
    var out = '<rect width="400" height="230" rx="16" fill="#eff6ff"/>';
    /* Sink basin and tap */
    out += '<path d="M168,26 L216,26 Q230,26 230,42 L230,54 L216,54 L216,40 L168,40 Z" fill="#94a3b8" stroke="#475569" stroke-width="3"/>';
    out += '<rect x="150" y="18" width="22" height="28" rx="6" fill="#64748b"/>';
    if (n === 1 || n === 4) {
      out += '<path d="M219,54 Q216,96 223,134 M227,54 Q230,96 224,134" stroke="#38bdf8" stroke-width="5" fill="none" stroke-linecap="round"/>';
    }
    /* Soap bottle on left */
    out += '<rect x="38" y="114" width="38" height="54" rx="8" fill="#38bdf8" stroke="#0369a1" stroke-width="3"/>';
    out += '<rect x="52" y="98" width="10" height="16" fill="#0369a1"/><path d="M46,98 L72,98" stroke="#0369a1" stroke-width="5" stroke-linecap="round"/>';
    /* Towel on right */
    out += '<rect x="316" y="88" width="48" height="78" rx="8" fill="#fef08a" stroke="#ca8a04" stroke-width="3"/>';
    out += '<line x1="316" y1="146" x2="364" y2="146" stroke="#ca8a04" stroke-width="3"/>';
    /* Basin */
    out += '<path d="M110,180 Q200,218 290,180 L282,168 L118,168 Z" fill="#fff" stroke="#64748b" stroke-width="3"/>';
    /* Hands state */
    var opts = {};
    if (n === 0) opts = { paint: 'full' };
    else if (n === 1) opts = { paint: 'full', drops: true };
    else if (n === 2) opts = { paint: 'full', foam: true };
    else if (n === 3) opts = { paint: 'faint', foam: true };
    else if (n === 4) opts = { drops: true };
    else opts = { sparkle: true };
    out += handSvg(200, 128, 1.15, opts);
    /* Step progress dots (5 dots at bottom) */
    for (var i = 0; i < 5; i++) {
      var fill = i < n ? '#16a34a' : '#cbd5e1';
      out += '<circle cx="' + (120 + i * 40) + '" cy="212" r="8" fill="' + fill + '" stroke="#475569" stroke-width="2"/>';
    }
    return out;
  }

  function predictScene(revealed) {
    var out = '<rect width="400" height="220" rx="16" fill="#f8fafc"/>';
    out += '<rect x="16" y="16" width="176" height="188" rx="14" fill="#fff" stroke="#cbd5e1" stroke-width="3"/>';
    out += '<rect x="208" y="16" width="176" height="188" rx="14" fill="#fff" stroke="#cbd5e1" stroke-width="3"/>';
    if (!revealed) {
      out += handSvg(104, 102, 1.0, { paint: 'full', drops: true });
      out += handSvg(296, 102, 1.0, { paint: 'full', foam: true });
    } else {
      out += handSvg(104, 102, 1.0, { paint: 'faint', drops: true });
      out += handSvg(296, 102, 1.0, { sparkle: true });
    }
    out += KL.svg.t(104, 168, 'Chỉ nước', 'Water only', { size: 22, weight: 800, fill: '#1e293b' });
    out += KL.svg.t(296, 168, 'Có xà phòng', 'With soap', { size: 22, weight: 800, fill: '#1e293b' });
    return out;
  }

  function washWidget(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, S = KL.svg;
    KL.ui.addStyle('s1-healthy-body',
      '.hb{display:flex;flex-direction:column;gap:.7rem}' +
      '.hb-tabs,.hb-row{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:.6rem}' +
      '.hb-steps{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:.55rem}' +
      '.hb .wk-btn{min-height:56px;font-size:1.05rem;font-weight:800}' +
      '.hb .wk-btn[aria-pressed="true"]{background:var(--primary);color:#fff;border-color:var(--primary)}' +
      '.hb .wk-btn[aria-pressed="true"] *{color:#fff !important}' +
      '.hb .wk-btn.hb-done{background:#dcfce7;border-color:#16a34a;color:#14532d}' +
      '.hb svg{width:100%;height:auto;display:block}' +
      '.hb-pane{display:grid;gap:.6rem}' +
      '.hb-pane[hidden]{display:none}'
    );

    var st = { tab: 'wash', done: [], guess: null, revealed: false };
    var wrap = h('div.hb');
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'hb-msg' });

    function showMsg(b, speakNow) {
      KL.ui.clear(msg).appendChild(bi(b));
      if (speakNow && KL.speak) KL.speak.say(b);
    }

    var tabWash = h('button.wk-btn', { type: 'button', 'data-role': 'tab-wash', onclick: function () {
      st.tab = 'wash';
      render(false);
      showMsg({ vi: 'Con chạm từng bước rửa tay theo đúng thứ tự nhé.', en: 'Tap each handwashing step in the right order.' }, true);
    } }, bi({ vi: 'Rửa tay', en: 'Wash hands' }));

    var tabPred = h('button.wk-btn', { type: 'button', 'data-role': 'tab-predict', onclick: function () {
      st.tab = 'predict';
      render(false);
      showMsg({ vi: 'Hai tay đều dính màu. Con đoán tay nào sạch hơn rồi bấm Xem thử.', en: 'Both hands have paint. Guess which is cleaner, then press Check.' }, true);
    } }, bi({ vi: 'Đoán trước', en: 'Predict' }));

    /* ---- Tab 1: Wash sequence ---- */
    var washPane = h('div.hb-pane', { 'data-role': 'pane-wash' });
    var washSvg = S.create(400, 230, { alt: { vi: 'Bồn rửa tay có vòi nước, chai xà phòng, khăn lau và bàn tay năm ngón.', en: 'A sink with a tap, soap bottle, towel and a five-fingered hand.' } });
    washSvg.setAttribute('data-role', 'wash-svg');

    /* Display buttons in a mixed order so the child chooses thoughtfully instead of tapping left-to-right blindly */
    var DISPLAY_ORDER = ['soap', 'wet', 'rinse', 'rub', 'dry'];
    var stepBtns = {};
    var stepBtnList = DISPLAY_ORDER.map(function (sid) {
      var meta = STEPS.filter(function (x) { return x.id === sid; })[0];
      var b = h('button.wk-btn', { type: 'button', 'data-role': 'step-' + sid, onclick: function () {
        if (st.done.length >= ORDER.length) {
          showMsg({ vi: 'Tay sạch bong rồi! Con có thể bấm Rửa lại nếu muốn tập thêm.', en: 'Hands are sparkling clean! Press Wash again to practise more.' }, true);
          return;
        }
        var expected = model.next(st.done);
        if (sid === expected) {
          st.done.push(sid);
          render(false);
          if (sid === 'wet') showMsg({ vi: 'Tay đã ướt nước. Tiếp theo lấy gì nào?', en: 'Hands are wet. What comes next?' }, true);
          else if (sid === 'soap') {
            showMsg({ vi: 'Đã lấy xà phòng. Làm gì để bọt phủ khắp tay?', en: 'Got soap. What do we do next to spread the foam?' }, true);
            ctx.done('step-soap');
          } else if (sid === 'rub') showMsg({ vi: 'Xoa đều các ngón tay có nhiều bọt trắng. Tiếp theo làm gì?', en: 'Nice white foam on every finger. What comes next?' }, true);
          else if (sid === 'rinse') showMsg({ vi: 'Đã xả sạch hết bọt. Bước cuối cùng là gì nhỉ?', en: 'All foam rinsed away. What is the last step?' }, true);
          else if (sid === 'dry') {
            showMsg({ vi: 'Giỏi lắm! Đủ năm bước, tay con sạch bong rồi.', en: 'Well done! All five steps done and your hands are clean.' }, true);
            ctx.done('wash-all');
          }
        } else if (st.done.indexOf(sid) >= 0) {
          showMsg({ vi: 'Bước này xong rồi. Con chọn bước tiếp theo nhé.', en: 'That step is already done. Pick the next step.' }, true);
        } else {
          showMsg(early(sid, st.done), true);
        }
      } }, bi({ vi: meta.vi, en: meta.en }));
      stepBtns[sid] = b;
      return b;
    });

    var resetBtn = h('button.wk-btn', { type: 'button', 'data-role': 'wash-reset', onclick: function () {
      st.done = [];
      render(false);
      showMsg({ vi: 'Bắt đầu lại từ bước đầu tiên nhé.', en: 'Let us start again from the first step.' }, true);
    } }, bi({ vi: 'Rửa lại', en: 'Wash again' }));

    washPane.appendChild(washSvg);
    washPane.appendChild(h('div.hb-steps', null, stepBtnList.concat([resetBtn])));

    /* ---- Tab 2: Predict ---- */
    var predPane = h('div.hb-pane', { 'data-role': 'pane-predict' });
    var predSvg = S.create(400, 220, { alt: { vi: 'Hai bàn tay cùng dính màu: một bên chỉ xả nước, một bên rửa xà phòng.', en: 'Two hands with paint: one rinsed with water only, one washed with soap.' } });
    predSvg.setAttribute('data-role', 'pred-svg');

    var guessWater = h('button.wk-btn', { type: 'button', 'data-role': 'guess-water', onclick: function () {
      st.guess = 'water';
      st.revealed = false;
      render(false);
      showMsg({ vi: 'Con đoán tay chỉ xả nước sạch hơn. Bấm Xem thử nhé.', en: 'You guessed water only is cleaner. Press Check to see.' }, true);
    } }, bi({ vi: 'Tay chỉ xả nước', en: 'Water only hand' }));

    var guessSoap = h('button.wk-btn', { type: 'button', 'data-role': 'guess-soap', onclick: function () {
      st.guess = 'soap';
      st.revealed = false;
      render(false);
      showMsg({ vi: 'Con đoán tay có xà phòng sạch hơn. Bấm Xem thử nhé.', en: 'You guessed the soap hand is cleaner. Press Check to see.' }, true);
    } }, bi({ vi: 'Tay có xà phòng', en: 'Soap hand' }));

    var checkBtn = h('button.wk-btn', { type: 'button', 'data-role': 'pred-check', onclick: function () {
      if (!st.guess) {
        showMsg({ vi: 'Con chọn một bên để đoán trước đã nhé.', en: 'Choose a hand to guess first.' }, true);
        return;
      }
      st.revealed = true;
      render(false);
      if (st.guess === model.predictWinner()) {
        showMsg({ vi: 'Đúng rồi! Tay rửa với xà phòng sạch hết vết màu, tay chỉ xả nước vẫn còn màu.', en: 'Right! Soap washes all the paint away, while water alone leaves paint behind.' }, true);
      } else {
        showMsg({ vi: 'Nhìn kìa! Tay chỉ xả nước vẫn còn vết màu, còn tay có xà phòng sạch hẳn.', en: 'Look! Water alone still leaves paint, while the soap hand is completely clean.' }, true);
      }
      ctx.done('predict');
    } }, bi({ vi: 'Xem thử', en: 'Check' }));

    predPane.appendChild(predSvg);
    predPane.appendChild(h('div.hb-row', null, [guessWater, guessSoap]));
    predPane.appendChild(checkBtn);

    function render(initial) {
      washPane.hidden = st.tab !== 'wash';
      predPane.hidden = st.tab !== 'predict';
      tabWash.setAttribute('aria-pressed', st.tab === 'wash' ? 'true' : 'false');
      tabPred.setAttribute('aria-pressed', st.tab === 'predict' ? 'true' : 'false');
      washSvg.innerHTML = washScene(st.done);
      washSvg.setAttribute('data-steps', st.done.join(','));
      ORDER.forEach(function (sid) {
        var isDone = st.done.indexOf(sid) >= 0;
        stepBtns[sid].setAttribute('aria-pressed', isDone ? 'true' : 'false');
      });
      predSvg.innerHTML = predictScene(st.revealed);
      predSvg.setAttribute('data-revealed', st.revealed ? '1' : '0');
      guessWater.setAttribute('aria-pressed', st.guess === 'water' ? 'true' : 'false');
      guessSoap.setAttribute('aria-pressed', st.guess === 'soap' ? 'true' : 'false');
      checkBtn.disabled = !st.guess;
      if (initial) {
        showMsg({ vi: 'Con chạm từng bước rửa tay theo đúng thứ tự nhé.', en: 'Tap each handwashing step in the right order.' }, false);
      }
    }

    wrap.appendChild(h('div.hb-tabs', null, [tabWash, tabPred]));
    wrap.appendChild(washPane);
    wrap.appendChild(predPane);
    wrap.appendChild(msg);
    host.appendChild(wrap);
    render(true);
    return { destroy: function () {} };
  }

  washWidget.model = model;
  KL.registerWidget('s1-healthy-body/wash', washWidget);
})(typeof window !== 'undefined' ? window : globalThis);
