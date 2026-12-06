/* [Qoder-dot9] m3-roman widgets — "numeral-desk": hai bàn.
 *  1) bàn "Xếp dấu": bấm các dấu I V X (lớp 3: số đến 20) để xếp ra số La Mã của một số cho trước, rồi bấm Kiểm tra
 *  2) bàn "Đồng hồ": mặt đồng hồ ghi số La Mã, đọc giờ mà kim ngắn đang chỉ
 * Pure model: KL.widgets['m3-roman/numeral-desk'].model — các số đều đúng thật, không phải số minh hoạ.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', PURPLE = '#7c3aed', ORANGE = '#c2410c', MUTED = '#64748b';

  /* Lớp 3 (Toán 3 KNTT Bài 47): chỉ I, V, X và các số 1–20. L, C, D, M là nội dung lớp 6. */
  var VALUE = { I: 1, V: 5, X: 10 };
  var ROMAN = [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
  var MAX_N = 20;

  var model = {
    VALUE: VALUE,
    SYMBOLS: ['I', 'V', 'X'],   /* lớp 3 chỉ dùng I, V, X (Toán 3 KNTT Bài 47) */
    TARGETS: [4, 9, 14, 19],
    HOURS: [7, 11, 2, 4],
    MAX_ROW: 6,
    /** Hàng dấu -> số. Hàng rỗng là 0. Dấu lạ (L, C, D, M…) thì báo lỗi, vì lớp 3 chỉ học I V X. */
    toNumber: function (row) {
      var s = String(row == null ? '' : row).toUpperCase(), n = 0, i, ch, next;
      for (i = 0; i < s.length; i++) {
        ch = s.charAt(i);
        if (!VALUE[ch]) throw new Error('chữ số La Mã không có trong bài: ' + ch);
        next = VALUE[s.charAt(i + 1)] || 0;
        n += next > VALUE[ch] ? -VALUE[ch] : VALUE[ch];
      }
      return n;
    },
    /** Số 1–20 -> cách viết thường dùng nhất */
    toRoman: function (n) {
      if (typeof n !== 'number' || !isFinite(n) || Math.floor(n) !== n || n < 1 || n > MAX_N) throw new Error('số ngoài 1–20: ' + n);
      var s = '', i;
      for (i = 0; i < ROMAN.length; i++) while (n >= ROMAN[i][0]) { s += ROMAN[i][1]; n -= ROMAN[i][0]; }
      return s;
    },
    /** Mặt đồng hồ ghi số 4 là IIII (thói quen của thợ đồng hồ); các số khác ghi như thường. */
    faceLabel: function (h) {
      if (typeof h !== 'number' || !isFinite(h) || Math.floor(h) !== h || h < 1 || h > 12) throw new Error('giờ ngoài 1–12: ' + h);
      return h === 4 ? 'IIII' : model.toRoman(h);
    },
    /** Hàng dấu có đúng là cách viết thường dùng của n không */
    isStandard: function (n, row) { return String(row).toUpperCase() === model.toRoman(n); },
    /** Chấm hàng dấu so với số cần được: ok | other | low | high */
    judge: function (n, row) {
      var v = model.toNumber(row);
      if (model.isStandard(n, row)) return { ok: true, kind: 'ok', value: v };
      if (v === n) return { ok: false, kind: 'other', value: v };
      return { ok: false, kind: v < n ? 'low' : 'high', value: v };
    },
    /** So hai hàng dấu: -1 | 0 | 1 */
    compare: function (a, b) {
      var x = model.toNumber(a), y = model.toNumber(b);
      return x < y ? -1 : x > y ? 1 : 0;
    },
    /** Giờ tiếp theo trên bàn đồng hồ */
    nextHour: function (h) { return model.HOURS[(model.HOURS.indexOf(h) + 1) % model.HOURS.length]; },
    /** Ba phương án giờ: số đúng + hai số hay đọc nhầm (lệch một vạch kề bên) */
    hourOptions: function (h) {
      var set = [h, h === 1 ? 12 : h - 1, (h % 12) + 1];
      var r = ((h % 3) + 3) % 3;
      return set.slice(r).concat(set.slice(0, r));
    }
  };

  /** A wide drawing frame for the widget benches (the lesson cards use KL.svg.card = 400 wide). */
  function frame(w, hgt, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + hgt + '" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="' + w + '" height="' + hgt + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>';
  }

  function numeralDesk(host, ctx) {
    var S = KL.svg, h = KL.ui.h, bi = KL.ui.bi;
    KL.ui.addStyle('m3-roman',
      '.mr-lab .wk-seg button{min-height:46px}.mr-pane[hidden]{display:none}.mr-row{display:flex;flex-wrap:wrap;gap:.5rem .8rem;margin-top:.6rem;align-items:center}' +
      '.mr-row button{min-height:46px;min-width:52px;font-weight:800}.mr-note{margin:.3rem 0 0;font-size:.9rem}');
    var wrap = h('div.mr-lab');
    host.appendChild(wrap);
    var panes = {}, tabs = {};
    var tabBox = h('div.wk-seg', { role: 'group', 'data-role': 'tabs' });
    var TABS = [{ id: 'desk', vi: 'Xếp dấu', en: 'Build' }, { id: 'clock', vi: 'Đồng hồ', en: 'Clock' }];
    function showTab(id) {
      TABS.forEach(function (t) { panes[t.id].hidden = t.id !== id; tabs[t.id].setAttribute('aria-pressed', t.id === id ? 'true' : 'false'); });
    }
    TABS.forEach(function (t) {
      tabs[t.id] = h('button', { type: 'button', 'data-role': 'tab-' + t.id, 'aria-pressed': 'false', onclick: function () { showTab(t.id); } }, bi({ vi: t.vi, en: t.en }));
      tabBox.appendChild(tabs[t.id]);
      panes[t.id] = h('div.mr-pane', { 'data-role': 'pane-' + t.id });
    });
    wrap.appendChild(h('div.wk-controls', null, [h('div.wk-group', null, [bi({ vi: 'Bàn số La Mã', en: 'Roman numeral desk' }, 'span', 'wk-label'), tabBox])]));
    TABS.forEach(function (t) { wrap.appendChild(panes[t.id]); });

    function btn(role, label, fn, extra) {
      var attrs = { type: 'button', 'data-role': role, onclick: fn };
      Object.keys(extra || {}).forEach(function (k) { attrs[k] = extra[k]; });
      return h('button.wk-btn', attrs, typeof label === 'string' ? label : bi(label));
    }

    /* ---------------- 1) XẾP DẤU ---------------- */
    (function () {
      var pane = panes.desk, st = { target: 4, row: '', solved: {} };
      var art = h('div');
      var rowBox = h('span.wk-value', { 'data-role': 'row' });
      var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'desk-msg' });
      var targetSeg = h('div.wk-seg', { role: 'group', 'data-role': 'target' });
      var targetBtns = [];
      model.TARGETS.forEach(function (n) {
        var b = btn('target', String(n), function () { st.target = n; st.row = ''; setMsg(null); draw(); }, { 'data-value': String(n) });
        targetBtns.push(b); targetSeg.appendChild(b);
      });
      pane.appendChild(h('div.wk-controls', null, [h('div.wk-group', null, [bi({ vi: 'Số cần được', en: 'Make this number' }, 'span', 'wk-label'), targetSeg])]));
      pane.appendChild(art);
      var syms = h('div.mr-row', { 'data-role': 'symbols' });
      model.SYMBOLS.forEach(function (s) {
        syms.appendChild(btn('sym', s, function () {
          if (st.row.length >= model.MAX_ROW) { setMsg({ vi: 'Hàng đã đầy ' + model.MAX_ROW + ' dấu. Bấm “Bỏ dấu cuối”.', en: 'The row is full (' + model.MAX_ROW + ' signs). Press “Erase last”.' }); return; }
          st.row += s; setMsg(null); draw();
        }, { 'data-value': s }));
      });
      syms.appendChild(btn('undo', { vi: 'Bỏ dấu cuối', en: 'Erase last' }, function () { st.row = st.row.slice(0, -1); setMsg(null); draw(); }));
      syms.appendChild(btn('clear', { vi: 'Xoá hết', en: 'Clear' }, function () { st.row = ''; setMsg(null); draw(); }));
      syms.appendChild(btn('desk-check', { vi: 'Kiểm tra', en: 'Check' }, function () { check(); }));
      pane.appendChild(syms);
      pane.appendChild(h('div.mr-row', null, [bi({ vi: 'Con đang xếp:', en: 'Your row:' }, 'span', 'wk-label'), rowBox]));
      pane.appendChild(msg);
      function setMsg(m) { KL.ui.clear(msg); if (m) msg.appendChild(bi(m)); }
      function renderTargets() {
        targetBtns.forEach(function (b) { b.setAttribute('aria-pressed', Number(b.getAttribute('data-value')) === st.target ? 'true' : 'false'); });
      }
      function draw() {
        var s = '<rect x="40" y="80" width="130" height="92" rx="16" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="3"/>' +
          '<text x="105" y="146" text-anchor="middle" font-size="54" font-weight="800" fill="' + INK + '">' + st.target + '</text>' +
          S.t(105, 44, 'số cần được', 'make this number', { size: 30, weight: 800, fill: PURPLE }) +
          S.arrow(196, 126, 244, 126, MUTED) +
          '<rect x="262" y="80" width="338" height="92" rx="16" fill="#ffffff" stroke="' + MUTED + '" stroke-width="3" stroke-dasharray="10 8"/>' +
          '<text x="431" y="148" text-anchor="middle" font-size="52" font-weight="800" fill="' + PURPLE + '">' + (st.row || '—') + '</text>' +
          S.t(431, 44, 'dấu con xếp', 'signs you placed', { size: 30, weight: 800, fill: INK });
        art.innerHTML = frame(640, 200, s);
        rowBox.textContent = st.row || '—';
        renderTargets();
      }
      function check() {
        if (!st.row) { setMsg({ vi: 'Con chưa xếp dấu nào. Hãy bấm I, V hoặc X.', en: 'No signs yet. Press I, V or X.' }); return; }
        var r = model.judge(st.target, st.row), std = model.toRoman(st.target);
        if (r.ok) {
          setMsg({ vi: 'Đúng! ' + st.row + ' là số ' + st.target + '.', en: 'Yes! ' + st.row + ' is ' + st.target + '.' });
          st.solved[st.target] = true;
          if (st.target === 4) ctx.done('four');
          if (st.target === 9) ctx.done('nine');
          if (st.target === 14) ctx.done('fourteen');
          if (st.target === 19) ctx.done('nineteen');
        } else if (r.kind === 'other') {
          setMsg({ vi: st.row + ' cũng bằng ' + st.target + ', nhưng người ta viết ' + std + ' cho gọn.\nMẹo: đặt dấu nhỏ **trước** dấu to là trừ đi.', en: st.row + ' does make ' + st.target + ', but ' + std + ' is the usual way.\nTip: a small sign **before** a big one means subtract.' });
        } else if (r.kind === 'low') {
          setMsg({ vi: 'Hàng của con mới là ' + r.value + ', còn thiếu so với ' + st.target + '. Thêm dấu nữa đi.', en: 'Your row is only ' + r.value + ', less than ' + st.target + '. Add a sign.' });
        } else {
          setMsg({ vi: 'Hàng của con là ' + r.value + ', lớn hơn ' + st.target + '. Bỏ bớt dấu, hoặc đổi chỗ dấu nhỏ.', en: 'Your row is ' + r.value + ', more than ' + st.target + '. Erase a sign, or move the small one in front.' });
        }
      }
      draw();
      setMsg({ vi: 'Chọn một số, bấm các dấu, rồi bấm “Kiểm tra”.', en: 'Pick a number, press the signs, then press “Check”.' });
    })();

    /* ---------------- 2) MẶT ĐỒNG HỒ ---------------- */
    (function () {
      var pane = panes.clock, st = { hour: 7, ok: {} };
      var art = h('div');
      var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'clock-msg' });
      var optBox = h('div.mr-row', { 'data-role': 'clock-opt' });
      pane.appendChild(art);
      pane.appendChild(h('div.mr-row', null, [bi({ vi: 'Kim ngắn chỉ mấy giờ?', en: 'What hour does the short hand show?' }, 'span', 'wk-label')]));
      pane.appendChild(optBox);
      optBox.appendChild(btn('clock-next', { vi: 'Giờ sau', en: 'Next hour' }, function () { st.hour = model.nextHour(st.hour); draw(); }));
      pane.appendChild(msg);
      pane.appendChild(h('p.mr-note', null, bi({ vi: 'Mặt đồng hồ thật hay ghi IIII thay cho IV.', en: 'Real clock faces often write IIII instead of IV.' })));
      function draw() {
        var cx = 200, cy = 200, R = 150, s = '', i, p, q;
        s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (R + 10) + '" fill="#f1f5f9" stroke="' + MUTED + '" stroke-width="3"/>';
        s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="#ffffff" stroke="' + INK + '" stroke-width="4"/>';
        for (i = 1; i <= 12; i++) {
          p = S.onCircle(cx, cy, R - 4, i * 30); q = S.onCircle(cx, cy, R - 22, i * 30);
          s += '<line x1="' + p.x + '" y1="' + p.y + '" x2="' + q.x + '" y2="' + q.y + '" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>';
          p = S.onCircle(cx, cy, R - 48, i * 30);
          s += '<text x="' + p.x + '" y="' + (p.y + 10) + '" text-anchor="middle" font-size="30" font-weight="800" fill="' + INK + '">' + model.faceLabel(i) + '</text>';
        }
        p = S.onCircle(cx, cy, R * 0.55, st.hour * 30);
        s += '<line x1="' + cx + '" y1="' + cy + '" x2="' + p.x + '" y2="' + p.y + '" stroke="' + ORANGE + '" stroke-width="10" stroke-linecap="round"/>';
        s += '<circle cx="' + cx + '" cy="' + cy + '" r="9" fill="' + INK + '"/>';
        s += S.t(490, 140, 'Kim ngắn chỉ', 'The short hand', { size: 30, weight: 800, fill: ORANGE }) +
          '<text x="490" y="230" text-anchor="middle" font-size="56" font-weight="800" fill="' + PURPLE + '">' + model.faceLabel(st.hour) + '</text>' +
          S.t(490, 290, 'là mấy giờ?', 'shows what hour?', { size: 30, weight: 800, fill: INK });
        art.innerHTML = frame(640, 400, s);
        KL.ui.clear(optBox);
        optBox.appendChild(btn('clock-next', { vi: 'Giờ sau', en: 'Next hour' }, function () { st.hour = model.nextHour(st.hour); draw(); }));
        model.hourOptions(st.hour).forEach(function (o) {
          optBox.appendChild(btn('clock-opt', String(o), function () { answer(o); }, { 'data-value': String(o) }));
        });
      }
      function answer(o) {
        if (o === st.hour) {
          st.ok[st.hour] = true;
          KL.ui.clear(msg).appendChild(bi({ vi: 'Đúng! ' + model.faceLabel(st.hour) + ' là ' + st.hour + ' giờ.', en: 'Yes! ' + model.faceLabel(st.hour) + ' is ' + st.hour + ' o’clock.' }));
          if (Object.keys(st.ok).length >= 2) ctx.done('clock');
        } else {
          KL.ui.clear(msg).appendChild(bi({ vi: 'Chưa đúng. Đọc các dấu chỗ kim ngắn: I là 1, V là 5, X là 10.', en: 'Not yet. Read the signs where the short hand points: I is 1, V is 5, X is 10.' }));
        }
      }
      draw();
      KL.ui.clear(msg).appendChild(bi({ vi: 'Nhìn kim ngắn, rồi chọn số giờ.', en: 'Look at the short hand, then choose the hour.' }));
    })();

    showTab('desk');
    return { destroy: function () {} };
  }
  numeralDesk.model = model;

  KL.registerWidget('m3-roman/numeral-desk', numeralDesk);
})(typeof window !== 'undefined' ? window : globalThis);

