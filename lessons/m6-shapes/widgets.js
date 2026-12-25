/* Widget for m6-shapes: predict the area, then see the squares. Only the first check of each shape counts. */
(function (root) {
  'use strict';
  var KL = root.KL;

  function area(shape, dims) {
    if (!dims) return 0;
    if (shape === 'rectangle') return dims.a * dims.b;
    if (shape === 'square') return dims.a * dims.a;
    if (shape === 'parallelogram') return dims.a * dims.h;
    if (shape === 'rhombus') return 0.5 * dims.d1 * dims.d2;
    if (shape === 'trapezoid') return 0.5 * (dims.a + dims.b) * dims.h;
    return 0;
  }
  function perimeter(shape, dims) {
    if (!dims) return 0;
    if (shape === 'rectangle' || shape === 'parallelogram') return 2 * (dims.a + dims.b);
    if (shape === 'square' || shape === 'rhombus') return 4 * dims.a;
    if (shape === 'trapezoid') return dims.a + dims.b + 2 * dims.c;
    return 0;
  }
  function tasksDone(state) {
    var done = [];
    if (!state) return done;
    if (state.resizedRect) done.push('resize-rect');
    if (state.sawPara) done.push('switch-para');
    if (state.didCutMove) done.push('cut-move');
    return done;
  }

  /** First tries of a group of cases. A miss locks the case until a NEW case is right the first time;
   *  when every case left is locked, all of them open again. */
  function marks(ids) {
    var ok = {}, lock = {};
    return {
      ok: ok, lock: lock,
      count: function () { return Object.keys(ok).length; },
      guess: function (id, right) {
        var out = { reopened: false, freed: false };
        if (ok[id] || lock[id]) return out;
        if (right) {
          ok[id] = true; out.freed = Object.keys(lock).length > 0;
          Object.keys(lock).forEach(function (k) { delete lock[k]; });
        } else {
          lock[id] = true;
          if (ids.every(function (k) { return ok[k] || lock[k]; })) {
            out.reopened = true;
            Object.keys(lock).forEach(function (k) { delete lock[k]; });
          }
        }
        return out;
      }
    };
  }

  var RECT_A = [5, 7, 9, 11], RECT_B = [2, 3, 4, 5], PARA_A = [5, 7, 9], SIDE = 5;
  /* The slanted side stays 5: upright, then moved 3 (height 4), then moved 4 (height 3). */
  var TILT = [{ shift: 0, h: 5 }, { shift: 3, h: 4 }, { shift: 4, h: 3 }];
  /* Cut-and-move questions about the parallelogram with base 9, side 5 and height 4. */
  var CUT = { a: 9, side: 5, h: 4, shift: 3 };
  var CUTS = [
    { id: 'area', name: { vi: 'Diện tích', en: 'Area' },
      ask: { vi: 'Cắt mẩu tam giác bên trái, ghép sang bên phải. Diện tích sẽ thế nào?', en: 'Cut the triangle on the left and join it on the right. What happens to the area?' },
      options: [{ vi: 'Nhỏ đi', en: 'Smaller' }, { vi: 'Không đổi', en: 'The same' }, { vi: 'Lớn lên', en: 'Larger' }], answer: 1,
      why: { vi: 'Không thêm, không bớt mẩu nào nên diện tích không đổi.', en: 'No piece is added or lost, so the area stays the same.' } },
    { id: 'sides', name: { vi: 'Hai cạnh', en: 'Sides' },
      ask: { vi: 'Ghép xong được hình chữ nhật. Hai cạnh của nó dài bao nhiêu?', en: 'The result is a rectangle. How long are its two sides?' },
      options: [{ vi: '9 cm và 4 cm', en: '9 cm and 4 cm' }, { vi: '9 cm và 5 cm', en: '9 cm and 5 cm' }, { vi: '5 cm và 4 cm', en: '5 cm and 4 cm' }], answer: 0,
      why: { vi: 'Một cạnh là cạnh đáy 9 cm, cạnh kia là chiều cao 4 cm. Cạnh nghiêng 5 cm nằm lại bên trong.', en: 'One side is the 9 cm base, the other is the 4 cm height. The slanted 5 cm side ends up inside.' } },
    { id: 'around', name: { vi: 'Chu vi', en: 'Perimeter' },
      ask: { vi: 'So với hình bình hành, chu vi hình chữ nhật mới thế nào?', en: 'Compared with the parallelogram, what is the perimeter of the new rectangle?' },
      options: [{ vi: 'Vẫn bằng', en: 'The same' }, { vi: 'Lớn hơn', en: 'Larger' }, { vi: 'Nhỏ hơn', en: 'Smaller' }], answer: 2,
      why: { vi: 'Cạnh nghiêng 5 cm được thay bằng chiều cao 4 cm, nên chu vi từ 28 cm còn 26 cm.', en: 'The slanted 5 cm sides give way to the 4 cm height, so the perimeter goes from 28 cm to 26 cm.' } }
  ];
  var NEED = 2;
  var model = { area: area, perimeter: perimeter, tasksDone: tasksDone, marks: marks, RECT_A: RECT_A, RECT_B: RECT_B, PARA_A: PARA_A, SIDE: SIDE, TILT: TILT, CUT: CUT, CUTS: CUTS, NEED: NEED };

  var AGAIN = { vi: ' Con làm đúng một hình mới rồi mới quay lại hình này.', en: ' Get a new one right before coming back to this one.' };
  var REOPEN = { vi: ' Con được thử lại tất cả các hình còn lại.', en: ' You can try all the remaining ones again.' };
  var FREED = { vi: ' Hình làm sai lúc trước đã mở lại.', en: ' The one you missed is open again.' };
  function join(a, b) { return b ? { vi: a.vi + b.vi, en: a.en + b.en } : a; }

  function widget(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg;
    KL.ui.addStyle('m6-shapes-w', '.m6sh .kl-svg{max-width:460px;display:block;margin:.6rem auto}.m6sh .wk-seg button,.m6sh .wk-btn{min-height:46px;min-width:48px}' +
      '.m6sh .wk-group{margin-top:.6rem}.m6sh input[type=range]{width:100%;max-width:340px;min-height:44px}' +
      '.m6sh input[type=number]{width:6rem;min-height:46px;font-size:1.25rem;text-align:center;border:2px solid #94a3b8;border-radius:12px}.m6sh .wk-controls{align-items:center;gap:.6rem}');
    var ids = { rect: [], para: [], cut: CUTS.map(function (c) { return c.id; }) };
    RECT_A.forEach(function (a) { RECT_B.forEach(function (b) { ids.rect.push(a + 'x' + b); }); });
    PARA_A.forEach(function (a) { [1, 2].forEach(function (t) { ids.para.push(a + 't' + t); }); });
    var book = { rect: marks(ids.rect), para: marks(ids.para), cut: marks(ids.cut) };
    var st = { mode: 'rect', a: 1, b: 1, pa: 1, tilt: 0, cut: 0, pick: null, note: {}, seen: {} };   // seen: the case whose squares are on show

    var wrap = h('div.m6sh');
    container.appendChild(wrap);
    var redraw = [];
    /** A labelled group of buttons, made once; look(value) is read again after each press. */
    function seg(role, label, values, look, press) {
      var lab = h('span.wk-label'), was = '';
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        var l = typeof label === 'function' ? label() : label;
        if (was !== l.vi) { clear(lab).appendChild(bi(l)); was = l.vi; }
        btns.forEach(function (b) {
          var o = look(b.v);
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== o.label.vi) { clear(b.el).appendChild(bi(o.label)); b.was = o.label.vi; }
        });
      });
      return h('div.wk-group', null, [lab, h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))]);
    }
    /** A slider, made once. values are the steps; the number beside the label is what the picture shows. */
    function slider(role, label, count, at, move) {
      var input = h('input', { type: 'range', min: 0, max: count - 1, step: 1, value: at(), 'data-role': role, 'aria-label': KL.i18n && KL.i18n.plain ? KL.i18n.plain(label) : label.vi,
        oninput: function () { move(Number(input.value)); render(); } });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), input]);
    }
    function answerRow(role, check) {
      var input = h('input', { type: 'number', inputmode: 'numeric', min: 1, max: 99, 'data-role': role + '-input', 'aria-label': 'Diện tích, cm² / Area, cm²',
        onkeydown: function (e) { if (e.key === 'Enter') { check(); render(); } } });
      var row = h('div.wk-controls', null, [h('span.wk-label', null, [bi({ vi: 'Diện tích (cm²)', en: 'Area (cm²)' })]), input,
        h('button.wk-btn', { type: 'button', 'data-role': role + '-check', onclick: function () { check(); render(); } }, [bi({ vi: 'Kiểm tra', en: 'Check' })])]);
      return { input: input, row: row };
    }
    function picture(alt) { var p = S.create(400, 232, { alt: alt }); p.setAttribute('data-role', 'picture'); return p; }
    function msgBox(role) { return h('div.wk-msg', { 'aria-live': 'polite', 'data-role': role }); }

    wrap.appendChild(seg('mode', { vi: 'Con chọn hình nào?', en: 'Which shape?' }, ['rect', 'para', 'cut'], function (v) {
      return { pressed: st.mode === v, label: v === 'rect' ? { vi: 'Hình chữ nhật', en: 'Rectangle' } : v === 'para' ? { vi: 'Hình bình hành', en: 'Parallelogram' } : { vi: 'Cắt ghép', en: 'Cut and move' } };
    }, function (v) { st.mode = v; }));

    function rectId() { return RECT_A[st.a] + 'x' + RECT_B[st.b]; }
    function paraId() { return PARA_A[st.pa] + 't' + st.tilt; }
    function moved(kind, input) { st.note[kind] = null; st.seen[kind] = null; input.value = ''; }

    /* ---------- rectangle ---------- */
    var picR = picture({ vi: 'Hình chữ nhật có ghi hai cạnh; kiểm tra xong mới hiện ô vuông', en: 'A rectangle with its two sides labelled; the squares show after the check' }), msgR = msgBox('msg-rect');
    var ansR = answerRow('rect', function () {
      var a = RECT_A[st.a], b = RECT_B[st.b];
      check('rect', rectId(), ansR.input, a * b, function (g) {
        if (g === 2 * (a + b)) return { vi: 'Số ' + g + ' là chu vi.', en: 'The number ' + g + ' is the perimeter.' };
        return { vi: 'Con đếm lại số ô trong hình.', en: 'Count the squares in the picture.' };
      }, { vi: b + ' hàng, mỗi hàng ' + a + ' ô: ' + a * b + ' cm².', en: b + ' rows of ' + a + ' squares: ' + a * b + ' cm².' }, 'resize-rect');
    });
    var panelR = h('div', { 'data-role': 'panel-rect' }, [
      slider('rect-a', { vi: 'Kéo đổi cạnh dưới', en: 'Drag to change the bottom side' }, RECT_A.length, function () { return st.a; }, function (v) { st.a = v; moved('rect', ansR.input); }),
      slider('rect-b', { vi: 'Kéo đổi cạnh bên', en: 'Drag to change the other side' }, RECT_B.length, function () { return st.b; }, function (v) { st.b = v; moved('rect', ansR.input); }),
      picR, ansR.row, msgR]);

    /* ---------- parallelogram ---------- */
    var picP = picture({ vi: 'Hình bình hành có ghi cạnh đáy, cạnh bên và chiều cao', en: 'A parallelogram with its base, slanted side and height labelled' }), msgP = msgBox('msg-para');
    var ansP = answerRow('para', function () {
      var a = PARA_A[st.pa], t = TILT[st.tilt];
      if (!st.tilt) { st.note.para = { vi: 'Hình này đang đứng thẳng. Con kéo cho nó nghiêng đi đã.', en: 'This one is still upright. Drag to tilt it first.' }; return; }
      check('para', paraId(), ansP.input, a * t.h, function (g) {
        if (g === a * SIDE) return { vi: 'Con đã nhân với cạnh nghiêng ' + SIDE + ' cm.', en: 'You multiplied by the slanted side, ' + SIDE + ' cm.' };
        if (g === 2 * (a + SIDE)) return { vi: 'Số ' + g + ' là chu vi.', en: 'The number ' + g + ' is the perimeter.' };
        return { vi: 'Con đếm lại số ô trong khung nét đứt.', en: 'Count the squares in the dashed frame.' };
      }, { vi: 'Dời mẩu tam giác sang thì đủ ' + t.h + ' hàng, mỗi hàng ' + a + ' ô: ' + a * t.h + ' cm².', en: 'Move the triangle across and there are ' + t.h + ' rows of ' + a + ' squares: ' + a * t.h + ' cm².' }, 'switch-para');
    });
    var panelP = h('div', { 'data-role': 'panel-para' }, [
      slider('para-a', { vi: 'Kéo đổi cạnh đáy', en: 'Drag to change the base' }, PARA_A.length, function () { return st.pa; }, function (v) { st.pa = v; moved('para', ansP.input); }),
      slider('para-tilt', { vi: 'Kéo cho hình nghiêng đi', en: 'Drag to tilt the shape' }, TILT.length, function () { return st.tilt; }, function (v) { st.tilt = v; moved('para', ansP.input); }),
      picP, ansP.row, msgP]);

    /** One check of a typed area. hint(guess) says what a wrong number was; full is shown only after the check. */
    function check(kind, id, input, right, hint, full, task) {
      var g = Number(input.value), b = book[kind];
      if (b.lock[id]) { st.note[kind] = { vi: 'Hình này đang để sau.' + AGAIN.vi, en: 'This one is waiting.' + AGAIN.en }; return; }
      if (b.ok[id]) { st.note[kind] = { vi: 'Hình này con làm đúng rồi. Kéo sang hình khác nhé.', en: 'You already have this one. Drag to a new one.' }; return; }
      if (!String(input.value).trim() || !(g > 0)) { st.note[kind] = { vi: 'Con gõ diện tích vào ô trước đã.', en: 'Type the area in the box first.' }; return; }
      var res = b.guess(id, g === right);
      st.seen[kind] = id;
      st.note[kind] = g === right ? join(join({ vi: 'Đúng. ', en: 'Right. ' }, full), res.freed ? FREED : null)
        : join(join(join({ vi: 'Chưa đúng. ', en: 'Not yet. ' }, hint(g)), { vi: ' ' + full.vi, en: ' ' + full.en }), res.reopened ? REOPEN : AGAIN);
      if (b.count() >= NEED) ctx.done(task);
    }

    /* ---------- cut and move ---------- */
    var picC = picture({ vi: 'Hình bình hành cạnh đáy 9 cm, cạnh bên 5 cm, chiều cao 4 cm; đoán xong mới cắt ghép', en: 'A parallelogram with base 9 cm, side 5 cm and height 4 cm; it is cut after the guess' }), msgC = msgBox('msg-cut');
    var ask = h('div.wk-readout', { 'data-role': 'ask' }), asked = '';
    var panelC = h('div', { 'data-role': 'panel-cut' }, [
      seg('cut-case', { vi: 'Con đoán về điều gì?', en: 'What will you predict?' }, [0, 1, 2], function (i) {
        var id = CUTS[i].id, m = book.cut.ok[id] ? 'ok' : book.cut.lock[id] ? 'lock' : '', t = m === 'ok' ? ' ✓' : m ? ' ✗' : '';
        return { pressed: st.cut === i, mark: m, label: { vi: CUTS[i].name.vi + t, en: CUTS[i].name.en + t } };
      }, function (i) {
        if (book.cut.lock[CUTS[i].id]) { st.note.cut = { vi: 'Câu này đang để sau. Con làm đúng một câu mới đã.', en: 'This one is waiting. Get a new one right first.' }; return; }
        st.cut = i; st.note.cut = null; st.pick = null; st.seen.cut = null;
      }),
      picC, ask,
      seg('cut-pick', { vi: 'Con đoán', en: 'Your guess' }, [0, 1, 2], function (i) { return { pressed: st.pick === i, label: CUTS[st.cut].options[i] }; }, function (i) {
        if (st.seen.cut && fresh(CUTS[st.cut].id)) st.seen.cut = null;   // opened again: a new guess starts it afresh
        if (st.seen.cut) { st.note.cut = { vi: 'Câu này đã cắt ghép rồi. Con chọn câu khác nhé.', en: 'This one has been cut already. Pick another question.' }; return; }
        st.pick = i; st.note.cut = null;
      }),
      h('div.wk-controls', null, [h('button.wk-btn', { type: 'button', 'data-role': 'cut-go', onclick: function () { cutNow(); render(); } }, [bi({ vi: 'Cắt và ghép', en: 'Cut and move' })])]),
      msgC]);
    function fresh(id) { return !book.cut.ok[id] && !book.cut.lock[id]; }
    function cutNow() {
      var c = CUTS[st.cut], b = book.cut;
      if (st.seen.cut) { st.note.cut = { vi: 'Câu này đã cắt ghép rồi. Con chọn câu khác nhé.', en: 'This one has been cut already. Pick another question.' }; return; }
      if (st.pick === null) { st.note.cut = { vi: 'Con đoán trước rồi hãy cắt.', en: 'Make a guess before you cut.' }; return; }
      var right = st.pick === c.answer, res = b.guess(c.id, right);
      st.seen.cut = c.id;
      st.note.cut = join(join({ vi: right ? 'Đúng. ' : 'Chưa đúng. ', en: right ? 'Right. ' : 'Not yet. ' }, c.why), right ? null : res.reopened ? { vi: ' Con được thử lại các câu còn lại.', en: ' You can try the remaining ones again.' } : { vi: ' Con làm đúng một câu mới rồi quay lại câu này.', en: ' Get a new one right, then come back to this one.' });
      if (b.count() === CUTS.length) ctx.done('cut-move');
    }

    wrap.appendChild(panelR); wrap.appendChild(panelP); wrap.appendChild(panelC);

    /* ---------- pictures: 28 units for 1 cm, base line at y = 184 ---------- */
    var U = 28, Y = 184, INK = '#0f172a', BLUE = '#1e3a8a', RED = '#b91c1c', GREEN = '#166534';
    var BG = '<rect width="400" height="232" rx="16" fill="#f8fafc"/>';
    function lab(x, y, s, fill, anchor) { return S.t(x, y, s, s, { size: 23, weight: 700, fill: fill || INK, anchor: anchor }); }
    function poly(p, fill, line, extra) { return '<polygon points="' + p.map(function (q) { return q.join(','); }).join(' ') + '" fill="' + fill + '" stroke="' + line + '" stroke-width="3" stroke-linejoin="round"' + (extra || '') + '/>'; }
    function cells(x, a, b) {
      var s = '';
      for (var j = 0; j < b; j++) for (var i = 0; i < a; i++) s += '<rect class="cell" x="' + (x + i * U) + '" y="' + (Y - (j + 1) * U) + '" width="' + U + '" height="' + U + '" fill="none" stroke="#64748b" stroke-width="1.2"/>';
      return s;
    }
    function drawRect() {
      var a = RECT_A[st.a], b = RECT_B[st.b], x = 230 - a * U / 2, top = Y - b * U;
      picR.innerHTML = BG + '<rect class="shape" x="' + x + '" y="' + top + '" width="' + a * U + '" height="' + b * U + '" fill="#dbeafe" stroke="#1d4ed8" stroke-width="3"/>' +
        (st.seen.rect === rectId() ? cells(x, a, b) : '') + lab(x + a * U / 2, Y + 32, a + ' cm', BLUE) + lab(x - 10, (Y + top) / 2 + 8, b + ' cm', BLUE, 'end');
    }
    function drawPara() {
      var a = PARA_A[st.pa], t = TILT[st.tilt], s = t.shift * U, w = a * U, x = 212 - (w + s) / 2, top = Y - t.h * U, open = st.seen.para === paraId();
      var out = BG + poly([[x, Y], [x + w, Y], [x + w + s, top], [x + s, top]], '#dbeafe', '#1d4ed8', ' class="shape"');
      if (open) out += poly([[x, Y], [x + s, Y], [x + s, top]], '#fed7aa', '#c2410c') + poly([[x + w, Y], [x + w + s, Y], [x + w + s, top]], '#fed7aa', '#c2410c', ' stroke-dasharray="7 5"') + cells(x + s, a, t.h);
      else if (s) out += '<path class="height" d="M' + (x + s) + ',' + top + ' V' + Y + ' M' + (x + s + 12) + ',' + Y + ' v-12 h-12" fill="none" stroke="#b91c1c" stroke-width="2.5" stroke-dasharray="7 5"/>' + lab(x + s + 9, (Y + top) / 2 + 1, t.h + ' cm', RED, 'start');
      picP.innerHTML = out + lab(x + (open ? s : 0) + w / 2, Y + 32, a + ' cm', BLUE) + lab(x + s / 2 - 18, (Y + top) / 2 + 2, SIDE + ' cm', GREEN, 'end');
    }
    function drawCut() {
      var c = CUT, s = c.shift * U, w = c.a * U, x = 40, top = Y - c.h * U, done = st.seen.cut, id = CUTS[st.cut].id;
      var tri = [[x, Y], [x + s, Y], [x + s, top]], out = BG;
      if (!done) {
        out += poly([[x, Y], [x + w, Y], [x + w + s, top], [x + s, top]], '#dbeafe', '#1d4ed8', ' class="shape"') + poly(tri, '#fed7aa', '#c2410c', ' stroke-dasharray="7 5"') +
          lab(x + w / 2, Y + 32, c.a + ' cm', BLUE) + lab(x + s + 12, (Y + top) / 2 + 8, c.h + ' cm', RED, 'start') + lab(x + s / 2 - 17, (Y + top) / 2 + 2, c.side + ' cm', GREEN, 'end');
      } else {
        out += poly(tri, 'none', '#94a3b8', ' stroke-dasharray="7 5"') + poly([[x + s, Y], [x + w, Y], [x + w + s, top], [x + s, top]], '#dbeafe', '#1d4ed8') +
          poly([[x + w, Y], [x + w + s, Y], [x + w + s, top]], '#fed7aa', '#c2410c', ' class="moved"');
        if (id !== 'area') out += lab(x + s + w / 2, Y + 32, c.a + ' cm', BLUE) + lab(x + s + 12, (Y + top) / 2 + 8, c.h + ' cm', RED, 'start');
      }
      picC.innerHTML = out;
    }

    function say(box, note) { clear(box).appendChild(bi(note)); }
    function count(kind) { return { vi: ' Mỗi ô nhỏ là 1 cm². Đã đúng ' + book[kind].count() + ' hình.', en: ' Each small square is 1 cm². Right so far: ' + book[kind].count() + '.' }; }
    function render() {
      panelR.hidden = st.mode !== 'rect'; panelP.hidden = st.mode !== 'para'; panelC.hidden = st.mode !== 'cut';
      redraw.forEach(function (f) { f(); });
      drawRect(); drawPara(); drawCut();
      if (asked !== CUTS[st.cut].id) { say(ask, CUTS[st.cut].ask); asked = CUTS[st.cut].id; }
      say(msgR, st.note.rect || join({ vi: 'Gõ diện tích rồi bấm Kiểm tra.', en: 'Type the area, then press Check.' }, count('rect')));
      say(msgP, st.note.para || join({ vi: 'Kéo nghiêng, gõ diện tích rồi bấm Kiểm tra.', en: 'Tilt it, type the area, then press Check.' }, count('para')));
      say(msgC, st.note.cut || { vi: 'Đoán trước rồi bấm Cắt và ghép. Đã đúng ' + book.cut.count() + ' câu.', en: 'Guess first, then press Cut and move. Right so far: ' + book.cut.count() + '.' });
    }
    render();
  }

  widget.model = model;
  KL.registerWidget('m6-shapes/tiling-lab', widget);
})(typeof window === 'undefined' ? globalThis : window);
