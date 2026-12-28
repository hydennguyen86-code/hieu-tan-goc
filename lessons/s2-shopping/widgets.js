/* [Gemini] s2-shopping widgets (grade 2, Tự nhiên và Xã hội 2 · Mua bán và chọn hàng hoá).
 * "s2-shopping/choose": two tabs (mỗi màn một việc):
 *   1. Chọn hàng (Pick goods): shopping list of 3 needed items (Sữa, Bánh mì, Vở viết) in Month 5.
 *      Each item has 2 packs (A and B); one is expired, torn, or identical but pricier.
 *      Child taps "Xem hạn" (Check date), "Xem bao bì" (Check pack), "Xem giá" (Check price)
 *      to inspect both packs, then picks A or B -> completes all 3 -> ctx.done('choose-items').
 *      Wrong pick asks a guiding question without revealing the answer directly.
 *   2. Đoán trước (Predict): a cheaper milk carton (8 nghìn đồng) in Month 5, already expired
 *      (hết tháng 3). Child predicts Buy or Do not buy, then taps "Lật hộp xem" (Flip carton)
 *      -> reveals expiry date and completes ctx.done('predict-milk').
 *      Changing guess hides the previous reveal.
 * Pure model exposed at KL.widgets['s2-shopping/choose'].model:
 *   usable(item, month), better(a, b, month).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var CURRENT_MONTH = 5;

  var model = {
    W: 400,
    H: 320,
    CURRENT_MONTH: CURRENT_MONTH,
    usable: function (item, month) {
      if (!item || typeof item !== 'object') return false;
      if (item.torn === true || item.intact === false) return false;
      if (item.expMonth === null) return true; // notebooks have no expiry date
      if (typeof item.expMonth !== 'number' || typeof month !== 'number') return false;
      return item.expMonth >= month;
    },
    better: function (a, b, month) {
      var ua = model.usable(a, month);
      var ub = model.usable(b, month);
      if (ua && !ub) return a;
      if (!ua && ub) return b;
      if (!ua && !ub) return null;
      var pa = typeof a.price === 'number' ? a.price : Infinity;
      var pb = typeof b.price === 'number' ? b.price : Infinity;
      return pa <= pb ? a : b;
    }
  };

  var ITEMS = [
    {
      id: 'milk',
      vi: 'Hộp sữa',
      en: 'Milk carton',
      kind: 'milk',
      a: { id: 'milk-a', label: 'A', expMonth: 3, intact: true, torn: false, price: 10 },
      b: { id: 'milk-b', label: 'B', expMonth: 8, intact: true, torn: false, price: 12 }
    },
    {
      id: 'bread',
      vi: 'Gói bánh mì',
      en: 'Bread pack',
      kind: 'bread',
      a: { id: 'bread-a', label: 'A', expMonth: 6, intact: true, torn: false, price: 15 },
      b: { id: 'bread-b', label: 'B', expMonth: 6, intact: false, torn: true, price: 12 }
    },
    {
      id: 'book',
      vi: 'Quyển vở',
      en: 'Notebook',
      kind: 'book',
      a: { id: 'book-a', label: 'A', expMonth: null, intact: true, torn: false, price: 10 },
      b: { id: 'book-b', label: 'B', expMonth: null, intact: true, torn: false, price: 15 }
    }
  ];

  function packArt(kind, x, y, s, torn) {
    var sc = s || 1;
    var tear = torn
      ? '<polygon points="10,-28 24,-28 24,-10 15,-16 18,-22" fill="#f8fafc" stroke="#dc2626" stroke-width="2.2"/>' +
        '<path d="M8,-26 L16,-16 L24,-12" fill="none" stroke="#dc2626" stroke-width="2.4"/>'
      : '';
    if (kind === 'milk') {
      return '<g class="obj-pack" transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
        '<polygon points="-20,-22 0,-36 20,-22" fill="#bae6fd" stroke="#0284c7" stroke-width="2.4"/>' +
        '<rect x="-20" y="-22" width="40" height="50" rx="4" fill="#ffffff" stroke="#0284c7" stroke-width="2.6"/>' +
        '<rect x="-20" y="-6" width="40" height="18" fill="#38bdf8"/>' +
        tear +
        '</g>';
    }
    if (kind === 'bread') {
      return '<g class="obj-pack" transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
        '<rect x="-26" y="-26" width="52" height="52" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2.6"/>' +
        '<ellipse cx="0" cy="2" rx="17" ry="13" fill="#f59e0b" stroke="#b45309" stroke-width="2"/>' +
        tear +
        '</g>';
    }
    return '<g class="obj-pack" transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<rect x="-22" y="-28" width="44" height="56" rx="5" fill="#dcfce7" stroke="#15803d" stroke-width="2.6"/>' +
      '<rect x="-22" y="-28" width="9" height="56" rx="3" fill="#16a34a"/>' +
      '<rect x="-6" y="-14" width="22" height="14" rx="2" fill="#ffffff" stroke="#15803d" stroke-width="1.6"/>' +
      tear +
      '</g>';
  }

  function renderChooseSvg(st) {
    var T = KL.svg.t;
    var out = '<rect width="400" height="320" rx="14" fill="#f8fafc"/>';
    if (st.tab === 'choose') {
      var cur = ITEMS[st.idx] || ITEMS[ITEMS.length - 1];
      // Header bar: Month 5 + item progress
      out += '<rect x="14" y="6" width="372" height="52" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="2"/>';
      out += T(200, 28, 'Tháng 5 · ' + cur.vi + ' (' + Math.min(st.idx + 1, 3) + '/3)', 'May · ' + cur.en + ' (' + Math.min(st.idx + 1, 3) + '/3)', { size: 24, weight: 800, fill: '#1e3a8a' });

      var packs = [cur.a, cur.b];
      var xs = [18, 206];
      for (var i = 0; i < 2; i++) {
        var p = packs[i];
        var bx = xs[i];
        var cx = bx + 88;
        out += '<rect x="' + bx + '" y="62" width="176" height="192" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.4"/>';
        out += T(cx, 85, 'Gói ' + p.label, 'Pack ' + p.label, { size: 24, weight: 800, fill: '#1e293b' });
        out += packArt(cur.kind, cx, 154, 0.9, st.seenPack && p.torn);

        // Info badge below pack depending on what was inspected
        var infoVi = 'Bấm nút xem';
        var infoEn = 'Tap to check';
        var infoCol = '#64748b';
        if (st.lastView === 'date' && st.seenDate) {
          infoVi = p.expMonth === null ? 'Không có hạn' : 'Hết tháng ' + p.expMonth;
          infoEn = p.expMonth === null ? 'No date' : 'Exp: M' + p.expMonth;
          infoCol = '#1e293b';
        } else if (st.lastView === 'pack' && st.seenPack) {
          infoVi = p.torn ? 'Vỏ bị rách' : 'Vỏ nguyên';
          infoEn = p.torn ? 'Torn pack' : 'Intact pack';
          infoCol = '#1e293b';
        } else if (st.lastView === 'price' && st.seenPrice) {
          infoVi = p.price + ' nghìn';
          infoEn = p.price + 'k dong';
          infoCol = '#1e293b';
        }
        if (st.idx >= ITEMS.length) { infoVi = 'Xong'; infoEn = 'Done'; }
        out += T(cx, 212, infoVi, infoEn, { size: 24, weight: 800, fill: infoCol });
      }

      if (st.idx >= ITEMS.length) {
        out += T(200, 282, 'Đã chọn đủ 3 món an toàn!', 'All 3 safe items picked!', { size: 24, weight: 800, fill: '#15803d' });
      } else {
        out += T(200, 282, 'Xem kỹ rồi chọn Gói A hay B', 'Check well, pick A or B', { size: 24, weight: 800, fill: '#1e293b' });
      }
    } else {
      // Predict tab: Cheaper milk (8k) in Month 5, expired in Month 3
      out += '<rect x="16" y="14" width="368" height="236" rx="12" fill="#fffbeb" stroke="#fde68a" stroke-width="2.2"/>';
      out += T(200, 44, 'Tháng 5 · Sữa giá 8 nghìn', 'May · Milk 8k dong', { size: 24, weight: 800, fill: '#1e293b' });
      out += packArt('milk', 120, 140, 1.35, false);
      out += '<rect x="206" y="78" width="160" height="128" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.4"/>';
      if (!st.predictShown) {
        out += T(286, 112, 'Giá rẻ hơn', 'Cheaper price', { size: 24, weight: 800, fill: '#2563eb' });
        out += T(286, 166, 'Chưa lật xem', 'Not flipped', { size: 24, weight: 800, fill: '#64748b' });
        out += T(200, 282, 'Có nên mua hộp này không?', 'Should you buy it?', { size: 24, weight: 800, fill: '#1e293b' });
      } else {
        out += T(286, 112, 'Hết tháng 3', 'Exp: Month 3', { size: 24, weight: 800, fill: '#dc2626' });
        out += T(286, 166, 'Đã quá hạn!', 'Expired!', { size: 24, weight: 800, fill: '#dc2626' });
        out += T(200, 282, 'Quá hạn thì không mua!', 'Expired: do not buy!', { size: 24, weight: 800, fill: '#15803d' });
      }
    }
    return out;
  }

  function chooseWidget(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, S = KL.svg;
    KL.ui.addStyle('s2-shopping',
      '.sh{display:flex;flex-direction:column;gap:.65rem}.sh svg{width:100%;height:auto;display:block}' +
      '.sh-row{display:flex;flex-wrap:wrap;gap:.45rem;justify-content:center;align-items:center}' +
      '.sh .wk-btn{min-height:56px;min-width:56px;font-size:1rem;font-weight:800;padding:.4rem .75rem}' +
      '.sh .wk-btn[aria-pressed="true"]{background:var(--primary);color:#fff;border-color:var(--primary)}');

    var st = {
      tab: 'choose',
      idx: 0,
      seenDate: false,
      seenPack: false,
      seenPrice: false,
      lastView: '',
      predictGuess: null,
      predictShown: false
    };

    var wrap = h('div', { 'class': 'sh' }, []);
    var msg = h('div', { 'class': 'wk-msg', 'aria-live': 'polite', 'data-role': 'sh-msg' }, []);

    function showMsg(x, shouldSpeak) {
      KL.ui.clear(msg).appendChild(bi(x));
      if (shouldSpeak && KL.speak && KL.speak.say) KL.speak.say(x);
    }

    var svg = S.create(model.W, model.H, {
      alt: { vi: 'Hai gói hàng đặt cạnh nhau để kiểm tra hạn dùng, bao bì và giá trước khi chọn', en: 'Two packs side by side to check expiry date, packaging and price before choosing' }
    });
    svg.setAttribute('data-role', 'sh-board');

    function makeBtn(label, attrs, onClick) {
      var a = Object.assign({ type: 'button', 'class': 'wk-btn', onclick: onClick }, attrs || {});
      return h('button', a, [bi(label)]);
    }

    var tabChoose = makeBtn({ vi: 'Chọn hàng', en: 'Pick goods' }, { 'data-role': 'tab-choose' }, function () {
      st.tab = 'choose';
      draw();
      if (st.idx < ITEMS.length) {
        showMsg({ vi: 'Đang là tháng 5. Con bấm Xem hạn, Xem bao bì, Xem giá rồi chọn gói tốt hơn nhé.', en: 'It is May. Tap Check date, Check pack and Check price before picking.' }, true);
      } else {
        showMsg({ vi: 'Con đã chọn xong cả 3 món cần mua rồi. Bấm Làm lại nếu muốn thử nữa.', en: 'You picked all 3 needed items safely. Tap Reset to try again.' }, true);
      }
    });

    var tabPredict = makeBtn({ vi: 'Đoán trước', en: 'Predict' }, { 'data-role': 'tab-predict' }, function () {
      st.tab = 'predict';
      draw();
      showMsg({ vi: 'Hộp sữa này rẻ hơn hộp khác. Con đoán có nên mua không, rồi bấm Lật hộp xem.', en: 'This milk is cheaper than the others. Guess whether to buy it, then tap Flip carton.' }, true);
    });

    function inspect(what) {
      if (st.idx >= ITEMS.length) {
        showMsg({ vi: 'Con đã chọn xong 3 món rồi. Bấm Làm lại nếu muốn xem lại từ đầu nhé.', en: 'All 3 items are done. Tap Reset to start again.' }, true);
        return;
      }
      var cur = ITEMS[st.idx];
      st.lastView = what;
      if (what === 'date') {
        st.seenDate = true;
        draw();
        showMsg(cur.a.expMonth === null ? { vi: 'Vở không phải đồ ăn nên không ghi hạn dùng. Con xem tiếp bao bì và giá nhé.', en: 'A notebook is not food, so it has no expiry date. Check the pack and price next.' } : {
          vi: 'Gói A ghi hết tháng ' + cur.a.expMonth + ', gói B ghi hết tháng ' + cur.b.expMonth + '. Hiện đang là tháng 5.',
          en: 'Pack A expires in Month ' + cur.a.expMonth + ', Pack B expires in Month ' + cur.b.expMonth + '. Now is Month 5.'
        }, true);
      } else if (what === 'pack') {
        st.seenPack = true;
        draw();
        showMsg({
          vi: 'Gói A ' + (cur.a.torn ? 'bị rách vỏ' : 'vỏ còn nguyên') + ', gói B ' + (cur.b.torn ? 'bị rách vỏ' : 'vỏ còn nguyên') + '.',
          en: 'Pack A is ' + (cur.a.torn ? 'torn' : 'intact') + ', Pack B is ' + (cur.b.torn ? 'torn' : 'intact') + '.'
        }, true);
      } else {
        st.seenPrice = true;
        draw();
        showMsg({
          vi: 'Gói A giá ' + cur.a.price + ' nghìn đồng, gói B giá ' + cur.b.price + ' nghìn đồng.',
          en: 'Pack A costs ' + cur.a.price + ' thousand dong, Pack B costs ' + cur.b.price + ' thousand dong.'
        }, true);
      }
    }

    function pickPack(which) {
      if (st.idx >= ITEMS.length) {
        showMsg({ vi: 'Con đã chọn xong đủ 3 món rồi. Bấm Làm lại để thực hành lại nhé.', en: 'You finished all 3 items. Tap Reset to play again.' }, true);
        return;
      }
      var cur = ITEMS[st.idx];
      if (!st.seenDate || !st.seenPack || !st.seenPrice) {
        showMsg({ vi: 'Con xem đủ hạn dùng, bao bì và giá của món này rồi hãy chọn nhé.', en: 'Check the date, the pack and the price first, then choose.' }, true);
        return;
      }
      var chosen = which === 'A' ? cur.a : cur.b;
      var best = model.better(cur.a, cur.b, CURRENT_MONTH);
      if (chosen === best) {
        st.idx += 1;
        st.seenDate = false;
        st.seenPack = false;
        st.seenPrice = false;
        st.lastView = '';
        draw();
        if (st.idx >= ITEMS.length) {
          showMsg({
            vi: 'Đúng rồi! Cả 3 món đều dùng tốt, vỏ nguyên và giá hợp lý.',
            en: 'Right! All 3 items are safe to use, intact and fairly priced.'
          }, true);
          ctx.done('choose-items');
        } else {
          var nxt = ITEMS[st.idx];
          showMsg({
            vi: 'Chọn chuẩn lắm! Món tiếp theo là ' + nxt.vi.toLowerCase() + '. Con nhớ bấm xem hạn, bao bì và giá trước khi chọn nhé.',
            en: 'Great choice! Next is the ' + nxt.en.toLowerCase() + '. Check date, pack and price before picking.'
          }, true);
        }
      } else if (!model.usable(chosen, CURRENT_MONTH)) {
        if (chosen.torn) {
          showMsg({
            vi: 'Con bấm Xem bao bì kiểm tra lại vỏ của gói ' + which + ' xem có còn nguyên không nhé.',
            en: 'Tap Check pack to see if Pack ' + which + ' is still intact.'
          }, true);
        } else {
          showMsg({
            vi: 'Hiện đang là tháng 5. Con bấm Xem hạn kiểm tra lại gói ' + which + ' còn dùng được không nhé.',
            en: 'It is Month 5 now. Tap Check date to see if Pack ' + which + ' is still in date.'
          }, true);
        }
      } else {
        showMsg({
          vi: 'Cả hai gói đều còn hạn và nguyên vỏ. Con bấm Xem giá so sánh xem gói nào hợp lý hơn nhé.',
          en: 'Both packs are safe and intact. Tap Check price to compare which costs less.'
        }, true);
      }
    }

    var btnDate = makeBtn({ vi: 'Xem hạn', en: 'Check date' }, { 'data-role': 'check-date' }, function () { inspect('date'); });
    var btnPack = makeBtn({ vi: 'Xem bao bì', en: 'Check pack' }, { 'data-role': 'check-pack' }, function () { inspect('pack'); });
    var btnPrice = makeBtn({ vi: 'Xem giá', en: 'Check price' }, { 'data-role': 'check-price' }, function () { inspect('price'); });
    var btnPickA = makeBtn({ vi: 'Chọn A', en: 'Pick A' }, { 'data-role': 'pick-a' }, function () { pickPack('A'); });
    var btnPickB = makeBtn({ vi: 'Chọn B', en: 'Pick B' }, { 'data-role': 'pick-b' }, function () { pickPack('B'); });
    var btnReset = makeBtn({ vi: 'Làm lại', en: 'Reset' }, { 'data-role': 'reset-choose' }, function () {
      st.idx = 0;
      st.seenDate = false;
      st.seenPack = false;
      st.seenPrice = false;
      st.lastView = '';
      draw();
      showMsg({ vi: 'Bắt đầu lại danh sách 3 món. Con bấm kiểm tra hạn, bao bì và giá rồi chọn nhé.', en: 'Starting the 3-item list again. Check date, pack and price before choosing.' }, true);
    });

    var guessBuyBtn = makeBtn({ vi: 'Nên mua', en: 'Buy it' }, { 'data-role': 'guess-buy' }, function () {
      st.predictGuess = 'buy';
      st.predictShown = false;
      draw();
      showMsg({ vi: 'Con đoán nên mua. Bấm Lật hộp xem để kiểm tra hạn dùng nhé.', en: 'You guessed buy it. Tap Flip carton to check the expiry date.' }, true);
    });

    var guessNoBtn = makeBtn({ vi: 'Không mua', en: 'Do not buy' }, { 'data-role': 'guess-no' }, function () {
      st.predictGuess = 'no';
      st.predictShown = false;
      draw();
      showMsg({ vi: 'Con đoán không mua. Bấm Lật hộp xem để kiểm tra hạn dùng nhé.', en: 'You guessed do not buy. Tap Flip carton to check the expiry date.' }, true);
    });

    var flipBtn = makeBtn({ vi: 'Lật hộp xem', en: 'Flip carton' }, { 'data-role': 'flip-carton' }, function () {
      if (!st.predictGuess) {
        showMsg({ vi: 'Con chọn một ô dự đoán trước rồi bấm Lật hộp xem nhé.', en: 'Pick a prediction first, then tap Flip carton.' }, true);
        return;
      }
      st.predictShown = true;
      draw();
      if (st.predictGuess === 'no') {
        showMsg({
          vi: 'Đúng rồi! Hộp sữa ghi hết tháng 3 mà nay đã tháng 5. Hàng quá hạn thì dù rẻ cũng không mua.',
          en: 'Right! The milk expired in March and now is May. Never buy expired goods, however cheap.'
        }, true);
      } else {
        showMsg({
          vi: 'Nhìn hạn dùng nhé: hộp ghi hết tháng 3, nay đã tháng 5 là quá hạn. Dù rẻ cũng không nên mua.',
          en: 'Look at the date: expired in March while now is May. Never buy expired food, even if cheap.'
        }, true);
      }
      ctx.done('predict-milk');
    });

    var tabRow = h('div', { 'class': 'sh-row' }, [tabChoose, tabPredict]);
    var inspectRow = h('div', { 'class': 'sh-row' }, [btnDate, btnPack, btnPrice]);
    var pickRow = h('div', { 'class': 'sh-row' }, [btnPickA, btnPickB, btnReset]);
    var predictRow = h('div', { 'class': 'sh-row' }, [guessBuyBtn, guessNoBtn, flipBtn]);

    function draw() {
      svg.innerHTML = renderChooseSvg(st);
      svg.setAttribute('data-done-count', String(st.idx));
      svg.setAttribute('data-predict-shown', st.predictShown ? '1' : '0');
      tabChoose.setAttribute('aria-pressed', st.tab === 'choose' ? 'true' : 'false');
      tabPredict.setAttribute('aria-pressed', st.tab === 'predict' ? 'true' : 'false');
      guessBuyBtn.setAttribute('aria-pressed', st.predictGuess === 'buy' ? 'true' : 'false');
      guessNoBtn.setAttribute('aria-pressed', st.predictGuess === 'no' ? 'true' : 'false');
      inspectRow.hidden = st.tab !== 'choose';
      pickRow.hidden = st.tab !== 'choose';
      predictRow.hidden = st.tab !== 'predict';
    }

    wrap.appendChild(tabRow);
    wrap.appendChild(svg);
    wrap.appendChild(inspectRow);
    wrap.appendChild(pickRow);
    wrap.appendChild(predictRow);
    wrap.appendChild(msg);
    host.appendChild(wrap);
    draw();
    showMsg({ vi: 'Đang là tháng 5. Con bấm Xem hạn, Xem bao bì, Xem giá trước khi chọn Gói A hay Gói B nhé.', en: 'It is May. Tap Check date, Check pack and Check price before picking Pack A or B.' }, false);

    return { destroy: function () {} };
  }

  chooseWidget.model = model;
  chooseWidget.art = { packArt: packArt };
  KL.registerWidget('s2-shopping/choose', chooseWidget);
})(typeof window !== 'undefined' ? window : globalThis);
