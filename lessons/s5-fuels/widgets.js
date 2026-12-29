/* CHỜ ĐỐI CHIẾU SGK
 * s5-fuels/kitchen — Widget tương tác cho bài "Bếp nhà ta đốt gì để nấu?" (Khoa học 5).
 * Tự thiết kế mới 100%, không sao chép hay chuyển thể mô phỏng từ nguồn ngoài.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  var CARDS = [
    { id: 'xang',    vi: 'Xăng',         en: 'Petrol',      state: 'liquid' },
    { id: 'khi-ga',  vi: 'Khí ga',       en: 'Cooking gas', state: 'gas' },
    { id: 'cui',     vi: 'Củi',          en: 'Firewood',    state: 'solid' },
    { id: 'biogas',  vi: 'Khí sinh học', en: 'Biogas',      state: 'gas' },
    { id: 'dau-hoa', vi: 'Dầu hoả',      en: 'Paraffin',    state: 'liquid' },
    { id: 'than-da', vi: 'Than đá',      en: 'Coal',        state: 'solid' }
  ];

  var STATES = [
    { id: 'solid',  vi: 'Rắn',  en: 'Solid' },
    { id: 'liquid', vi: 'Lỏng', en: 'Liquid' },
    { id: 'gas',    vi: 'Khí',  en: 'Gas' }
  ];

  function boil(state) {
    if (!state || state.window === 'closed') {
      return { minutes: 0, fuel: 0, ok: false };
    }
    var fit = state.flame === 'fit';
    var lid = state.lid === 'on';
    if (fit && lid)  return { minutes: 6,  fuel: 4,  ok: true };
    if (!fit && lid) return { minutes: 5,  fuel: 7,  ok: true };
    if (fit && !lid) return { minutes: 10, fuel: 8,  ok: true };
    return { minutes: 9, fuel: 12, ok: true };
  }

  function stateOf(fuel) {
    var key = String(fuel || '').trim().toLowerCase();
    for (var i = 0; i < CARDS.length; i++) {
      var c = CARDS[i];
      if (c.id === key || c.vi.toLowerCase() === key || c.en.toLowerCase() === key) {
        return c.state;
      }
    }
    return null;
  }

  var model = {
    CARDS: CARDS,
    STATES: STATES,
    boil: boil,
    stateOf: stateOf
  };

  function biHtml(vi, en, whiteEn) {
    var enStyle = whiteEn
      ? 'display:block;font-size:12px;font-weight:500;color:#ffffff;'
      : 'display:block;font-size:12px;font-weight:500;color:#475569;';
    return '<span class="bi" style="display:inline-flex;flex-direction:column;line-height:1.25;">'
      + '<span class="vi" style="' + (whiteEn ? 'color:#ffffff;' : '') + '">' + vi + '</span>'
      + '<span class="en" style="' + enStyle + '">' + en + '</span>'
      + '</span>';
  }

  var BTN_BASE = 'min-height:44px;padding:8px 14px;border-radius:10px;border:2px solid #cbd5e1;background:#f8fafc;color:#0f172a;font-size:15px;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;text-align:center;';
  var BTN_DARK = 'min-height:44px;padding:8px 14px;border-radius:10px;border:2px solid #1e40af;background:#1d4ed8;color:#ffffff;font-size:15px;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;text-align:center;';

  function styleBtn(btn, vi, en, active) {
    btn.setAttribute('style', active ? BTN_DARK : BTN_BASE);
    btn.innerHTML = biHtml(vi, en, active);
  }

  function makeBtn(role, vi, en, active) {
    var b = document.createElement('button');
    b.setAttribute('type', 'button');
    b.setAttribute('data-role', role);
    styleBtn(b, vi, en, !!active);
    return b;
  }

  function renderKitchenSvg(svgHost, state, result, hasBoiled) {
    svgHost.innerHTML = '';
    var svg = KL.svg.create(400, 250, { role: 'img' });
    svg.setAttribute('aria-label', 'Bếp nhìn ngang có nồi nước và cửa sổ');

    svg.appendChild(KL.svg.el('rect', { x: 0, y: 0, width: 400, height: 185, fill: '#f1f5f9' }, []));
    svg.appendChild(KL.svg.el('rect', { x: 0, y: 185, width: 400, height: 65, fill: '#cbd5e1' }, []));

    var winOpen = state.window === 'open';
    svg.appendChild(KL.svg.el('rect', {
      x: 278, y: 16, width: 102, height: 78, rx: 6,
      fill: winOpen ? '#bae6fd' : '#94a3b8',
      stroke: '#334155', 'stroke-width': 2.5
    }, []));
    if (winOpen) {
      svg.appendChild(KL.svg.el('path', { d: 'M292 44 L364 44', stroke: '#0284c7', 'stroke-width': 3 }, []));
      svg.appendChild(KL.svg.el('path', { d: 'M302 64 L354 64', stroke: '#0284c7', 'stroke-width': 3 }, []));
    } else {
      svg.appendChild(KL.svg.el('line', { x1: 329, y1: 16, x2: 329, y2: 94, stroke: '#334155', 'stroke-width': 2 }, []));
      svg.appendChild(KL.svg.el('line', { x1: 278, y1: 55, x2: 380, y2: 55, stroke: '#334155', 'stroke-width': 2 }, []));
    }
    svg.appendChild(KL.svg.biText(329, 118,
      winOpen ? { vi: 'Cửa mở', en: 'Open' } : { vi: 'Cửa đóng', en: 'Closed' },
      { size: 20, weight: '700', fill: winOpen ? '#0369a1' : '#b91c1c' }
    ));

    svg.appendChild(KL.svg.el('rect', { x: 56, y: 156, width: 164, height: 30, rx: 6, fill: '#475569' }, []));
    svg.appendChild(KL.svg.el('rect', { x: 86, y: 148, width: 104, height: 8, rx: 3, fill: '#1e293b' }, []));

    if (winOpen) {
      var wide = state.flame === 'wide';
      var fx = wide ? [74, 102, 138, 174, 202] : [102, 138, 174];
      for (var i = 0; i < fx.length; i++) {
        var cx = fx[i];
        var h = wide ? 24 : 18;
        svg.appendChild(KL.svg.el('path', {
          d: 'M' + (cx - 10) + ' 148 Q' + cx + ' ' + (148 - h - 8) + ' ' + (cx + 10) + ' 148 Z',
          fill: wide ? '#f97316' : '#3b82f6'
        }, []));
      }
    }

    svg.appendChild(KL.svg.el('rect', { x: 84, y: 76, width: 108, height: 64, rx: 8, fill: '#64748b', stroke: '#1e293b', 'stroke-width': 2 }, []));
    svg.appendChild(KL.svg.el('rect', { x: 90, y: 96, width: 96, height: 38, rx: 4, fill: '#38bdf8' }, []));
    svg.appendChild(KL.svg.el('rect', { x: 70, y: 90, width: 14, height: 10, rx: 4, fill: '#334155' }, []));
    svg.appendChild(KL.svg.el('rect', { x: 192, y: 90, width: 14, height: 10, rx: 4, fill: '#334155' }, []));

    if (state.lid === 'on') {
      svg.appendChild(KL.svg.el('rect', { x: 80, y: 68, width: 116, height: 10, rx: 4, fill: '#334155' }, []));
      svg.appendChild(KL.svg.el('rect', { x: 126, y: 58, width: 24, height: 10, rx: 4, fill: '#1e293b' }, []));
    }

    if (hasBoiled && result && result.ok) {
      var steamPaths = state.lid === 'on'
        ? ['M114 52 Q118 40 114 28', 'M162 52 Q166 40 162 28']
        : ['M104 66 Q110 46 104 26', 'M138 66 Q144 46 138 26', 'M172 66 Q178 46 172 26'];
      for (var s = 0; s < steamPaths.length; s++) {
        svg.appendChild(KL.svg.el('path', {
          d: steamPaths[s], fill: 'none', stroke: '#64748b', 'stroke-width': 3, 'stroke-linecap': 'round'
        }, []));
      }
    }

    if (hasBoiled && result && result.ok) {
      var barW = Math.round((result.fuel / 12) * 124);
      svg.appendChild(KL.svg.el('rect', { x: 18, y: 204, width: 124, height: 14, rx: 5, fill: '#e2e8f0', stroke: '#475569' }, []));
      svg.appendChild(KL.svg.el('rect', { x: 18, y: 204, width: barW, height: 14, rx: 5, fill: '#ea580c' }, []));
      svg.appendChild(KL.svg.biText(276, 212, {
        vi: result.minutes + ' phút · ' + result.fuel + ' vạch',
        en: result.minutes + ' min · ' + result.fuel + ' units'
      }, { size: 20, weight: '700', fill: '#0f172a' }));
    } else if (hasBoiled && result && !result.ok) {
      svg.appendChild(KL.svg.biText(200, 212, {
        vi: 'Không đun khi đóng cửa',
        en: 'Do not boil with window shut'
      }, { size: 20, weight: '700', fill: '#b91c1c' }));
    } else {
      svg.appendChild(KL.svg.biText(200, 212, {
        vi: 'Chọn xong rồi bấm Đun thử',
        en: 'Choose settings then tap Test boil'
      }, { size: 20, weight: '600', fill: '#334155' }));
    }

    svgHost.appendChild(svg);
  }

  function renderPredictSvg(svgHost, revealed) {
    svgHost.innerHTML = '';
    var svg = KL.svg.create(400, 236, { role: 'img' });
    svg.setAttribute('aria-label', 'Hai nồi nước đang sôi: nồi A lửa to, nồi B lửa nhỏ');
    svg.appendChild(KL.svg.el('rect', { x: 0, y: 0, width: 400, height: 236, fill: '#f8fafc' }, []));
    [{ x: 40, fires: [58, 82, 106, 130], h: 30, col: '#f97316', vi: 'Nồi A: lửa to', en: 'Pot A: large flame' },
      { x: 240, fires: [282, 306], h: 18, col: '#3b82f6', vi: 'Nồi B: lửa nhỏ', en: 'Pot B: small flame' }].forEach(function (p) {
      svg.appendChild(KL.svg.el('rect', { x: p.x, y: 66, width: 108, height: 64, rx: 8, fill: '#64748b', stroke: '#1e293b', 'stroke-width': 2 }, []));
      svg.appendChild(KL.svg.el('rect', { x: p.x + 6, y: 82, width: 96, height: 42, rx: 4, fill: '#38bdf8' }, []));
      [[20, 112], [42, 98], [64, 114], [84, 96]].forEach(function (b) {
        svg.appendChild(KL.svg.el('circle', { cx: p.x + b[0], cy: b[1], r: 5, fill: '#e0f2fe', stroke: '#0284c7', 'stroke-width': 1.5 }, []));
      });
      p.fires.forEach(function (x) {
        svg.appendChild(KL.svg.el('path', { d: 'M' + (x - 10) + ' 166 Q' + x + ' ' + (166 - p.h * 2) + ' ' + (x + 10) + ' 166 Z', fill: p.col }, []));
      });
      svg.appendChild(KL.svg.el('rect', { x: p.x - 4, y: 166, width: 116, height: 10, rx: 4, fill: '#475569' }, []));
      svg.appendChild(KL.svg.biText(p.x + 54, 202, { vi: p.vi, en: p.en }, { size: 20, weight: '700', fill: '#0f172a' }));
      svg.appendChild(KL.svg.el('rect', { x: p.x + 118, y: 30, width: 10, height: 84, rx: 5, fill: '#ffffff', stroke: '#475569', 'stroke-width': 2 }, []));
      if (revealed) svg.appendChild(KL.svg.el('rect', { x: p.x + 121, y: 42, width: 4, height: 74, fill: '#dc2626' }, []));
      svg.appendChild(KL.svg.el('circle', { cx: p.x + 123, cy: 118, r: 9, fill: revealed ? '#dc2626' : '#ffffff', stroke: '#475569', 'stroke-width': 2 }, []));
      svg.appendChild(KL.svg.biText(p.x + 58, 40, revealed ? { vi: '100 °C', en: '100 °C' } : { vi: '? °C', en: '? °C' }, { size: 24, weight: '800', fill: '#b91c1c' }));
    });
    svgHost.appendChild(svg);
  }

  function kitchenWidget(el, ctx) {
    el.innerHTML = '';

    var wrap = document.createElement('div');
    wrap.setAttribute('style', 'display:flex;flex-direction:column;gap:12px;');

    var tabs = document.createElement('div');
    tabs.setAttribute('style', 'display:flex;flex-wrap:wrap;gap:8px;');
    var tCook = makeBtn('tab-cook', 'Đun thử', 'Test boil', true);
    var tSort = makeBtn('tab-sort', 'Xếp 6 chất đốt', 'Sort 6 fuels', false);
    var tPred = makeBtn('tab-predict', 'Đoán trước', 'Predict', false);
    tabs.appendChild(tCook);
    tabs.appendChild(tSort);
    tabs.appendChild(tPred);
    wrap.appendChild(tabs);

    var body = document.createElement('div');
    body.setAttribute('style', 'background:#fff;border:1.5px solid #e2e8f0;border-radius:14px;padding:12px;display:flex;flex-direction:column;gap:10px;');
    wrap.appendChild(body);
    el.appendChild(wrap);

    var state = { flame: 'wide', lid: 'off', window: 'open' };
    var hasBoiled = false;
    var lastRes = null;
    var tried = {};
    var cookMsgHtml = '';
    var cookMsgStyle = 'padding:10px 12px;border-radius:10px;background:#f1f5f9;color:#0f172a;font-size:14px;';

    var picks = {};
    var sortMsgHtml = '';
    var sortMsgStyle = 'padding:10px 12px;border-radius:10px;background:#f1f5f9;color:#0f172a;font-size:14px;';

    var predChoice = null;
    var predShown = false;
    var predMsgHtml = '';
    var predMsgStyle = 'padding:10px 12px;border-radius:10px;background:#f1f5f9;color:#0f172a;font-size:14px;';

    var currentTab = 'cook';

    function renderCookTab() {
      body.innerHTML = '';

      var note = document.createElement('p');
      note.setAttribute('style', 'font-size:13px;color:#475569;margin:0;');
      note.innerHTML = biHtml(
        'Người lớn chỉnh bếp trong tranh. Số phút và vạch chất đốt là số minh hoạ.',
        'Adults adjust the stove in the picture. Minutes and fuel units are illustrative.',
        false
      );
      body.appendChild(note);

      var svgBox = document.createElement('div');
      body.appendChild(svgBox);
      renderKitchenSvg(svgBox, state, lastRes, hasBoiled);

      function addRow(vi, en, b1, b2) {
        var r = document.createElement('div');
        r.setAttribute('style', 'display:flex;flex-wrap:wrap;align-items:center;gap:8px;');
        var lbl = document.createElement('span');
        lbl.setAttribute('style', 'font-weight:700;font-size:14px;color:#1e293b;min-width:90px;');
        lbl.innerHTML = biHtml(vi, en, false);
        r.appendChild(lbl);
        r.appendChild(b1);
        r.appendChild(b2);
        body.appendChild(r);
      }

      var bFlameFit  = makeBtn('flame-fit',  'Lửa nhỏ', 'Small flame',  state.flame === 'fit');
      var bFlameWide = makeBtn('flame-wide', 'Lửa to', 'Large flame',  state.flame === 'wide');
      var bLidOn     = makeBtn('lid-on',     'Đậy nắp',        'Lid on',      state.lid === 'on');
      var bLidOff    = makeBtn('lid-off',    'Mở nắp',         'Lid off',     state.lid === 'off');
      var bWinOpen   = makeBtn('win-open',   'Mở cửa sổ',      'Window open', state.window === 'open');
      var bWinClosed = makeBtn('win-closed', 'Đóng cửa sổ',    'Window shut', state.window === 'closed');
      var bBoil      = makeBtn('boil-btn',   'Đun thử',        'Test boil',   true);

      bFlameFit.addEventListener('click', function () { state.flame = 'fit'; hasBoiled = false; renderCookTab(); });
      bFlameWide.addEventListener('click', function () { state.flame = 'wide'; hasBoiled = false; renderCookTab(); });
      bLidOn.addEventListener('click', function () { state.lid = 'on'; hasBoiled = false; renderCookTab(); });
      bLidOff.addEventListener('click', function () { state.lid = 'off'; hasBoiled = false; renderCookTab(); });
      bWinOpen.addEventListener('click', function () { state.window = 'open'; hasBoiled = false; renderCookTab(); });
      bWinClosed.addEventListener('click', function () { state.window = 'closed'; hasBoiled = false; renderCookTab(); });

      bBoil.addEventListener('click', function () {
        hasBoiled = true;
        lastRes = boil(state);
        if (lastRes.ok) tried[state.flame + '-' + state.lid] = lastRes;
        if (!lastRes.ok) {
          cookMsgStyle = 'padding:10px 12px;border-radius:10px;background:#fef2f2;color:#991b1b;border:1px solid #fca5a5;font-size:14px;';
          cookMsgHtml = biHtml(
            'Không đun khi đóng kín cửa. Đốt trong phòng kín thì khí độc tích lại.',
            'Do not cook with the window shut. Toxic gas can build up in a closed room.',
            false
          );
        } else if (state.flame === 'fit' && state.lid === 'on') {
          cookMsgStyle = 'padding:10px 12px;border-radius:10px;background:#dcfce7;color:#14532d;border:1px solid #86efac;font-size:14px;';
          cookMsgHtml = biHtml(
            Object.keys(tried).length < 2 ? 'Hết 4 vạch. Con đun thêm một cách khác để so sánh.' : 'Cách này hết ít nhất: 4 vạch. Lửa to đậy nắp sôi sớm hơn một chút nhưng tốn hơn.',
            Object.keys(tried).length < 2 ? 'It used 4 units. Boil another way to compare.' : 'This way uses the least: 4 units. A large flame with a lid is a little faster but uses more.',
            false
          );
          if (Object.keys(tried).length >= 2 && ctx && typeof ctx.done === 'function') ctx.done('t-save');
        } else {
          cookMsgStyle = 'padding:10px 12px;border-radius:10px;background:#f1f5f9;color:#0f172a;font-size:14px;';
          cookMsgHtml = biHtml(
            'Nước sôi sau ' + lastRes.minutes + ' phút, hết ' + lastRes.fuel + ' vạch. Con đổi một điều rồi đun lại để so.',
            'Water boiled in ' + lastRes.minutes + ' min using ' + lastRes.fuel + ' units. Change one thing and boil again to compare.',
            false
          );
        }
        renderCookTab();
      });

      addRow('Cỡ lửa:', 'Flame:', bFlameWide, bFlameFit);
      addRow('Nắp nồi:', 'Lid:', bLidOff, bLidOn);
      addRow('Cửa sổ:', 'Window:', bWinOpen, bWinClosed);

      var actRow = document.createElement('div');
      actRow.setAttribute('style', 'display:flex;gap:8px;');
      actRow.appendChild(bBoil);
      body.appendChild(actRow);

      var msg = document.createElement('div');
      msg.setAttribute('data-role', 'cook-msg');
      msg.setAttribute('style', cookMsgStyle);
      msg.innerHTML = cookMsgHtml;
      if (hasBoiled && cookMsgHtml) body.appendChild(msg);
      var keys = Object.keys(tried);
      if (keys.length) {
        var log = document.createElement('div');
        log.setAttribute('data-role', 'cook-log');
        log.setAttribute('style', 'display:flex;flex-direction:column;gap:6px;font-size:14px;font-weight:600;color:#1e293b;');
        log.innerHTML = keys.map(function (k) {
          var wide = k.indexOf('wide') === 0, on = k.indexOf('-on') > 0, r = tried[k];
          return biHtml((wide ? 'Lửa to' : 'Lửa nhỏ') + (on ? ', đậy nắp: ' : ', mở nắp: ') + r.minutes + ' phút, ' + r.fuel + ' vạch',
            (wide ? 'Large flame' : 'Small flame') + (on ? ', lid on: ' : ', lid off: ') + r.minutes + ' min, ' + r.fuel + ' units', false);
        }).join('');
        body.appendChild(log);
      }
    }

    function renderSortTab() {
      body.innerHTML = '';

      var grid = document.createElement('div');
      grid.setAttribute('style', 'display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;');

      for (var ci = 0; ci < CARDS.length; ci++) {
        (function (card) {
          var box = document.createElement('div');
          box.setAttribute('style', 'border:1.5px solid #cbd5e1;border-radius:10px;padding:10px;background:#f8fafc;display:flex;flex-direction:column;gap:8px;');
          var title = document.createElement('div');
          title.setAttribute('style', 'font-weight:700;font-size:15px;color:#0f172a;');
          title.innerHTML = biHtml(card.vi, card.en, false);
          box.appendChild(title);

          var row = document.createElement('div');
          row.setAttribute('style', 'display:flex;gap:6px;flex-wrap:wrap;');
          for (var si = 0; si < STATES.length; si++) {
            (function (st) {
              var sb = makeBtn('sort-' + card.id + '-' + st.id, st.vi, st.en, picks[card.id] === st.id);
              sb.addEventListener('click', function () {
                picks[card.id] = st.id;
                sortMsgHtml = '';
                renderSortTab();
              });
              row.appendChild(sb);
            })(STATES[si]);
          }
          box.appendChild(row);
          grid.appendChild(box);
        })(CARDS[ci]);
      }
      body.appendChild(grid);

      var bCheck = makeBtn('check-sort', 'Kiểm tra', 'Check', true);
      bCheck.addEventListener('click', function () {
        var wrong = 0;
        for (var i = 0; i < CARDS.length; i++) {
          if (picks[CARDS[i].id] !== CARDS[i].state) wrong++;
        }
        if (wrong === 0) {
          sortMsgStyle = 'padding:10px 12px;border-radius:10px;background:#dcfce7;color:#14532d;border:1px solid #86efac;font-size:14px;';
          sortMsgHtml = biHtml(
            'Đúng cả 6 thẻ! Con đã phân biệt được chất đốt rắn, lỏng, khí.',
            'All 6 cards right! You sorted solid, liquid, and gas fuels.',
            false
          );
          if (ctx && typeof ctx.done === 'function') ctx.done('t-sort');
        } else {
          sortMsgStyle = 'padding:10px 12px;border-radius:10px;background:#fef2f2;color:#991b1b;border:1px solid #fca5a5;font-size:14px;';
          sortMsgHtml = biHtml(
            'Còn ' + wrong + ' thẻ chưa đúng hoặc chưa chọn. Chất nào rót được, chất nào giữ nguyên hình?',
            wrong + ' not right or not chosen yet. Which can you pour? Which keep their shape?',
            false
          );
        }
        renderSortTab();
      });

      var actRow = document.createElement('div');
      actRow.setAttribute('style', 'display:flex;gap:8px;');
      actRow.appendChild(bCheck);
      body.appendChild(actRow);

      var msg = document.createElement('div');
      msg.setAttribute('data-role', 'sort-msg');
      msg.setAttribute('style', sortMsgStyle);
      msg.innerHTML = sortMsgHtml;
      if (sortMsgHtml) body.appendChild(msg);
    }

    function renderPredTab() {
      body.innerHTML = '';

      var svgBox = document.createElement('div');
      var ask = document.createElement('p');
      ask.setAttribute('style', 'margin:0;font-size:15px;font-weight:700;color:#0f172a;');
      ask.innerHTML = biHtml('Hai nồi nước đều đang sôi. Nước trong nồi nào nóng hơn?', 'Both pots of water are boiling. Which water is hotter?', false);
      body.appendChild(ask);
      body.appendChild(svgBox);
      renderPredictSvg(svgBox, predShown);

      var bPredA = makeBtn('pred-a', 'Nồi A nóng hơn', 'Pot A is hotter', predChoice === 'a');
      var bPredB = makeBtn('pred-b', 'Nồi B nóng hơn', 'Pot B is hotter', predChoice === 'b');
      var bPredSame = makeBtn('pred-same', 'Nóng như nhau', 'Both the same', predChoice === 'same');
      var bReveal = makeBtn('pred-reveal', 'Xem kết quả', 'See result', true);

      bPredA.addEventListener('click', function () { if (predShown) return; predChoice = 'a'; predMsgHtml = ''; renderPredTab(); });
      bPredB.addEventListener('click', function () { if (predShown) return; predChoice = 'b'; predMsgHtml = ''; renderPredTab(); });
      bPredSame.addEventListener('click', function () { if (predShown) return; predChoice = 'same'; predMsgHtml = ''; renderPredTab(); });
      bReveal.addEventListener('click', function () {
        if (!predChoice) {
          predMsgStyle = 'padding:10px 12px;border-radius:10px;background:#fef2f2;color:#991b1b;border:1px solid #fca5a5;font-size:14px;';
          predMsgHtml = biHtml(
            'Con chọn một ý đoán trước đã.',
            'Pick a prediction before viewing the result.',
            false
          );
        } else {
          predShown = true;
          predMsgStyle = 'padding:10px 12px;border-radius:10px;background:#dcfce7;color:#14532d;border:1px solid #86efac;font-size:14px;';
          predMsgHtml = biHtml(
            (predChoice === 'same' ? 'Đúng như con đoán. ' : 'Khác điều con đoán. ') + 'Nước đã sôi thì giữ ở khoảng 100 °C, lửa to chỉ làm nước cạn nhanh hơn. Vặn nhỏ lửa sẽ đỡ tốn chất đốt.',
            (predChoice === 'same' ? 'Just as you guessed. ' : 'Not what you guessed. ') + 'Boiling water stays at about 100 °C. A large flame only dries it up faster. Turning it down saves fuel.',
            false
          );
          if (ctx && typeof ctx.done === 'function') ctx.done('t-predict');
        }
        renderPredTab();
      });

      var r1 = document.createElement('div');
      r1.setAttribute('style', 'display:flex;flex-wrap:wrap;gap:8px;');
      r1.appendChild(bPredA);
      r1.appendChild(bPredB);
      r1.appendChild(bPredSame);
      body.appendChild(r1);

      var r2 = document.createElement('div');
      r2.setAttribute('style', 'display:flex;gap:8px;');
      r2.appendChild(bReveal);
      body.appendChild(r2);

      var msg = document.createElement('div');
      msg.setAttribute('data-role', 'pred-msg');
      msg.setAttribute('style', predMsgStyle);
      msg.innerHTML = predMsgHtml;
      if (predMsgHtml) body.appendChild(msg);
    }

    function switchTab(which) {
      currentTab = which;
      styleBtn(tCook, 'Đun thử', 'Test boil', which === 'cook');
      styleBtn(tSort, 'Xếp 6 chất đốt', 'Sort 6 fuels', which === 'sort');
      styleBtn(tPred, 'Đoán trước', 'Predict', which === 'predict');
      if (which === 'cook') renderCookTab();
      else if (which === 'sort') renderSortTab();
      else renderPredTab();
    }

    tCook.addEventListener('click', function () { switchTab('cook'); });
    tSort.addEventListener('click', function () { switchTab('sort'); });
    tPred.addEventListener('click', function () { switchTab('predict'); });

    switchTab(currentTab);
  }

  kitchenWidget.model = model;
  KL.registerWidget('s5-fuels/kitchen', kitchenWidget);
})(typeof window !== 'undefined' ? window : globalThis);
