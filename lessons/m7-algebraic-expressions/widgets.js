/* [Claude] m7-algebraic-expressions widgets: "expr-lab" = from a situation to an algebraic expression
 * (Toán 7 tập hai, Chương VII Bài 24 "Biểu thức đại số", Kết nối tri thức: dùng chữ thay cho số, lập biểu thức).
 * Predict → manipulate → explain: the child first CHOOSES an expression for the situation (predict), then changes the
 * numbers with + / − buttons (manipulate); the widget works the situation out directly (counting the fence, adding the
 * tickets, following the words step by step) and puts the same numbers into the chosen expression, so a wrong expression
 * shows itself (explain). Prices are illustrative, written by the author.
 * Pure model: KL.widgets['m7-algebraic-expressions/expr-lab'].model. Worded text lives in HTML; the SVG carries numbers and
 * short labels, size ≥ 30 in the 640-wide frame.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var MINUS = '−';

  /** 50000 -> "50 000" (vi) / "50,000" (en) */
  function money(v, lang) {
    var s = String(Math.abs(v)).replace(/\B(?=(\d{3})+(?!\d))/g, lang === 'en' ? ',' : ' ');
    return (v < 0 ? MINUS : '') + s;
  }

  var PRICE = { adult: 50000, child: 30000 };

  var SCENES = [
    { id: 'rect', task: 'perim',
      vars: [{ id: 'a', min: 1, max: 6, start: 4 }, { id: 'b', min: 1, max: 4, start: 2 }],
      /* the fence is counted edge by edge, as a walk around the rectangle */
      truth: function (v) { return v.a + v.b + v.a + v.b; },
      cands: [
        { text: '2(a + b)', f: function (v) { return 2 * (v.a + v.b); }, sub: function (v) { return '2 · (' + v.a + ' + ' + v.b + ')'; }, ok: true },
        { text: 'a · b', f: function (v) { return v.a * v.b; }, sub: function (v) { return v.a + ' · ' + v.b; } },
        { text: 'a + b', f: function (v) { return v.a + v.b; }, sub: function (v) { return v.a + ' + ' + v.b; } },
        { text: '2a + b', f: function (v) { return 2 * v.a + v.b; }, sub: function (v) { return '2 · ' + v.a + ' + ' + v.b; } }
      ] },
    { id: 'tickets', task: 'tickets', trapTask: 'trap', trap: 1,
      vars: [{ id: 'x', min: 0, max: 5, start: 2 }, { id: 'y', min: 0, max: 5, start: 1 }],
      truth: function (v) { var s = 0, i; for (i = 0; i < v.x; i++) s += PRICE.adult; for (i = 0; i < v.y; i++) s += PRICE.child; return s; },
      cands: [
        { text: '50 000x + 30 000y', f: function (v) { return PRICE.adult * v.x + PRICE.child * v.y; }, sub: function (v, l) { return money(PRICE.adult, l) + ' · ' + v.x + ' + ' + money(PRICE.child, l) + ' · ' + v.y; }, ok: true },
        { text: '80 000(x + y)', f: function (v) { return (PRICE.adult + PRICE.child) * (v.x + v.y); }, sub: function (v, l) { return money(PRICE.adult + PRICE.child, l) + ' · (' + v.x + ' + ' + v.y + ')'; } },
        { text: '50 000y + 30 000x', f: function (v) { return PRICE.adult * v.y + PRICE.child * v.x; }, sub: function (v, l) { return money(PRICE.adult, l) + ' · ' + v.y + ' + ' + money(PRICE.child, l) + ' · ' + v.x; } }
      ] },
    { id: 'words', task: 'words',
      /* "bình phương của tổng x và y": first the sum, then square it */
      vars: [{ id: 'x', min: 0, max: 4, start: 2 }, { id: 'y', min: 0, max: 4, start: 1 }],
      truth: function (v) { var sum = v.x + v.y; return sum * sum; },
      cands: [
        { text: 'x + y²', f: function (v) { return v.x + v.y * v.y; }, sub: function (v) { return v.x + ' + ' + v.y + '²'; } },
        { text: '(x + y)²', f: function (v) { return (v.x + v.y) * (v.x + v.y); }, sub: function (v) { return '(' + v.x + ' + ' + v.y + ')²'; }, ok: true },
        { text: 'x² + y²', f: function (v) { return v.x * v.x + v.y * v.y; }, sub: function (v) { return v.x + '² + ' + v.y + '²'; } }
      ] }
  ];

  var model = {
    PRICE: PRICE, SCENES: SCENES, money: money,
    scene: function (id) { return SCENES.filter(function (s) { return s.id === id; })[0]; },
    /** everything the widget shows for one scene, one candidate, one choice of numbers */
    evaluate: function (sceneId, candIndex, v) {
      var s = model.scene(sceneId), c = s.cands[candIndex], t = s.truth(v), e = c.f(v);
      return { truth: t, value: e, match: t === e, ok: !!c.ok };
    },
    /** values where a candidate agrees with the situation (from a small grid): a wrong one may agree by luck */
    luckyPoints: function (sceneId, candIndex) {
      var s = model.scene(sceneId), out = [], a = s.vars[0], b = s.vars[1];
      for (var i = a.min; i <= a.max; i++) for (var j = b.min; j <= b.max; j++) {
        var v = {}; v[a.id] = i; v[b.id] = j;
        if (model.evaluate(sceneId, candIndex, v).match) out.push(v);
      }
      return out;
    }
  };

  /* -------------------------------------------------------------- the widget -------------------------------------------------------------- */
  function exprLab(host, ctx) {
    var S = KL.svg, h = KL.ui.h, bi = KL.ui.bi;
    var W = 640, INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', ORANGE = '#c2410c';
    var st = { scene: 'rect', cand: null, vals: {}, seen: {} };
    SCENES.forEach(function (s) { st.vals[s.id] = {}; s.vars.forEach(function (v) { st.vals[s.id][v.id] = v.start; }); st.seen[s.id] = {}; });

    KL.ui.addStyle('m7-algebraic-expressions', '.ae7 .wk-seg button,.ae7 .wk-btn{min-height:48px;min-width:52px;font-size:1.1rem}' +
      '.ae7-row{display:flex;flex-wrap:wrap;gap:.6rem 1rem;margin-top:.6rem;align-items:flex-end}' +
      '.ae7-svg{background:#fff;border:2px dashed #cbd5e1;border-radius:14px}' +
      '.ae7-step{display:flex;align-items:center;gap:.4rem}.ae7-step b{font-size:1.25rem;min-width:4.2rem;text-align:center}' +
      '.ae7-cands{display:flex;flex-wrap:wrap;gap:.5rem}' +
      '.ae7-cands button{min-height:52px;font-size:1.15rem;font-weight:800;border-radius:12px;border:2px solid #a78bfa;background:#f5f3ff;color:#4c1d95;padding:0 .8rem;cursor:pointer}' +
      '.ae7-cands button[aria-pressed="true"]{background:#4c1d95;color:#fff}');

    var wrap = h('div.ae7');
    host.appendChild(wrap);
    var svg = S.create(W, 320, { class: 'ae7-svg', alt: { vi: 'Tình huống vẽ bằng hình: hình chữ nhật kẻ ô, những tấm vé, hoặc các bước đọc lời văn.', en: 'The situation as a picture: a squared rectangle, tickets, or the steps of reading the words.' } });
    wrap.appendChild(svg);

    var SCENE_LABEL = {
      rect: { vi: 'Hàng rào quanh vườn', en: 'Fence around a garden' },
      tickets: { vi: 'Vé sở thú', en: 'Zoo tickets' },
      words: { vi: 'Lời văn', en: 'Words' }
    };
    var PROMPT = {
      rect: { vi: 'Vườn hình chữ nhật dài a, rộng b (m). Biểu thức nào cho độ dài hàng rào quanh vườn?', en: 'A rectangular garden is a by b (m). Which expression gives the length of fence around it?' },
      tickets: { vi: 'Vé người lớn 50 000 đồng, vé trẻ em 30 000 đồng. Biểu thức nào cho số tiền mua x vé người lớn và y vé trẻ em?', en: 'Adult tickets cost 50,000 dong, child tickets 30,000 dong. Which expression gives the cost of x adult and y child tickets?' },
      words: { vi: 'Biểu thức nào là “bình phương của tổng x và y”?', en: 'Which expression is “the square of the sum of x and y”?' }
    };
    var VAR_LABEL = {
      rect: { a: { vi: 'Chiều dài a', en: 'Length a' }, b: { vi: 'Chiều rộng b', en: 'Width b' } },
      tickets: { x: { vi: 'Vé người lớn x', en: 'Adult tickets x' }, y: { vi: 'Vé trẻ em y', en: 'Child tickets y' } },
      words: { x: { vi: 'Số x', en: 'Number x' }, y: { vi: 'Số y', en: 'Number y' } }
    };

    var sceneBox = h('div.wk-seg', { role: 'group', 'data-role': 'scene' });
    var promptBox = h('div.wk-label', { 'data-role': 'prompt' });
    var cands = h('div.ae7-cands', { 'data-role': 'cands' });
    var steppers = h('div.ae7-row', { 'data-role': 'vars' });
    var out = h('div.wk-readout', { 'data-role': 'readout' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    wrap.appendChild(h('div.ae7-row', null, [h('div.wk-group', null, [bi({ vi: 'Tình huống', en: 'Situation' }, 'span', 'wk-label'), sceneBox])]));
    wrap.appendChild(h('div.ae7-row', null, [h('div.wk-group', null, [promptBox, cands])]));
    wrap.appendChild(steppers);
    wrap.appendChild(out); wrap.appendChild(msg);

    function sc() { return model.scene(st.scene); }
    function V() { return st.vals[st.scene]; }
    function F(x, y, s, size, fill, anchor) { return S.t(x, y, s, s, { size: size || 32, weight: 800, fill: fill || INK, anchor: anchor || 'middle' }); }

    function picture() {
      var v = V(), s = '', H = 320;
      if (st.scene === 'rect') {
        var u = 52, x0 = (W - v.a * u) / 2, y0 = 70, i, j;
        for (i = 0; i < v.a; i++) for (j = 0; j < v.b; j++) s += '<rect x="' + (x0 + i * u) + '" y="' + (y0 + j * u) + '" width="' + u + '" height="' + u + '" fill="#dcfce7" stroke="#86efac" stroke-width="2"/>';
        s += '<rect class="fence" x="' + x0 + '" y="' + y0 + '" width="' + v.a * u + '" height="' + v.b * u + '" fill="none" stroke="' + ORANGE + '" stroke-width="7"/>';
        s += F(W / 2, 52, 'a = ' + v.a, 32, ORANGE) + F(x0 - 16, y0 + v.b * u / 2 + 11, 'b = ' + v.b, 32, ORANGE, 'end');
        H = y0 + 4 * u + 30;
      } else if (st.scene === 'tickets') {
        var tw = 84, th = 54, k;
        s += F(24, 72, '50 000', 30, '#92400e', 'start') + F(24, 172, '30 000', 30, '#166534', 'start');
        for (k = 0; k < v.x; k++) s += '<rect class="ticket adult" x="' + (150 + k * (tw + 8)) + '" y="' + 36 + '" width="' + tw + '" height="' + th + '" rx="10" fill="#fde68a" stroke="#b45309" stroke-width="3"/>';
        for (k = 0; k < v.y; k++) s += '<rect class="ticket child" x="' + (150 + k * (tw + 8)) + '" y="' + 136 + '" width="' + tw + '" height="' + th + '" rx="10" fill="#bbf7d0" stroke="#15803d" stroke-width="3"/>';
        if (!v.x) s += F(330, 74, '0', 30, MUTED);
        if (!v.y) s += F(330, 174, '0', 30, MUTED);
        s += F(W / 2, 262, '= ' + money(sc().truth(v), 'vi'), 34, BLUE);
        H = 290;
      } else {
        var sum = v.x + v.y;
        s += '<rect x="40" y="30" width="150" height="70" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="3"/>' + F(115, 76, 'x = ' + v.x, 32, BLUE);
        s += '<rect x="40" y="120" width="150" height="70" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="3"/>' + F(115, 166, 'y = ' + v.y, 32, BLUE);
        s += S.arrow(196, 110, 250, 110, MUTED, 4);
        s += '<rect x="256" y="72" width="170" height="76" rx="12" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="3"/>' + F(341, 122, v.x + ' + ' + v.y + ' = ' + sum, 30, ORANGE);
        s += S.arrow(432, 110, 486, 110, MUTED, 4);
        s += '<rect x="492" y="72" width="132" height="76" rx="12" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="3"/>' + F(558, 122, sum + '² = ' + sum * sum, 30, GREEN);
        s += F(341, 194, '1', 30, MUTED) + F(558, 194, '2', 30, MUTED);
        H = 220;
      }
      return { svg: s, H: H };
    }

    function step(v) {
      var box = h('div.wk-group', null, [bi(VAR_LABEL[st.scene][v.id], 'span', 'wk-label')]);
      var val = V()[v.id];
      box.appendChild(h('div.ae7-step', null, [
        h('button.wk-btn', { type: 'button', 'data-role': 'dec', 'data-var': v.id, 'aria-label': KL.i18n.plain({ vi: 'Bớt 1', en: 'Minus 1' }), disabled: val <= v.min, onclick: function () { change(v, -1); } }, [MINUS]),
        h('b', { 'data-role': 'val-' + v.id, text: String(val) }),
        h('button.wk-btn', { type: 'button', 'data-role': 'inc', 'data-var': v.id, 'aria-label': KL.i18n.plain({ vi: 'Thêm 1', en: 'Plus 1' }), disabled: val >= v.max, onclick: function () { change(v, 1); } }, ['+'])
      ]));
      return box;
    }
    function change(v, d) {
      var cur = V()[v.id] + d;
      if (cur < v.min || cur > v.max) return;
      V()[v.id] = cur;
      record(); draw();
    }
    function record() {
      if (st.cand === null) return;
      var s = sc(), v = V(), r = model.evaluate(st.scene, st.cand, v);
      if (r.ok && r.match) {
        st.seen[st.scene][JSON.stringify(v)] = true;
        if (Object.keys(st.seen[st.scene]).length >= 2) ctx.done(s.task);
      }
      if (s.trapTask && st.cand === s.trap && !r.match) ctx.done(s.trapTask);
    }

    function draw() {
      var s = sc(), v = V();
      KL.ui.clear(sceneBox);
      SCENES.forEach(function (x) {
        sceneBox.appendChild(h('button', { type: 'button', 'data-value': x.id, 'aria-pressed': st.scene === x.id ? 'true' : 'false',
          onclick: function () { st.scene = x.id; st.cand = null; draw(); } }, bi(SCENE_LABEL[x.id])));
      });
      KL.ui.clear(promptBox).appendChild(bi(PROMPT[st.scene]));
      KL.ui.clear(cands);
      s.cands.forEach(function (c, i) {
        cands.appendChild(h('button', { type: 'button', 'data-role': 'cand', 'data-value': String(i), 'aria-pressed': st.cand === i ? 'true' : 'false',
          onclick: function () { st.cand = i; record(); draw(); } }, [c.text]));
      });
      KL.ui.clear(steppers);
      s.vars.forEach(function (x) { steppers.appendChild(step(x)); });

      var pic = picture();
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + pic.H);
      svg.innerHTML = pic.svg;

      KL.ui.clear(out);
      var t = s.truth(v), tVi = st.scene === 'tickets' ? money(t, 'vi') : String(t), tEn = st.scene === 'tickets' ? money(t, 'en') : String(t);
      var real = st.scene === 'rect' ? { vi: 'Đi quanh vườn đếm được: ' + tVi + ' m', en: 'Walking round the garden: ' + tEn + ' m' }
        : st.scene === 'tickets' ? { vi: 'Cộng từng vé: ' + tVi + ' đồng', en: 'Adding ticket by ticket: ' + tEn + ' dong' }
          : { vi: 'Làm theo lời: cộng trước, bình phương sau: ' + tVi, en: 'Following the words: add first, then square: ' + tEn };
      out.appendChild(bi(real, 'span', 'wk-value'));
      var m;
      if (st.cand === null) {
        m = { vi: 'Đoán trước: con chọn một biểu thức. Sau đó đổi các số bằng nút + và − để kiểm tra.', en: 'Predict first: choose an expression. Then change the numbers with + and − to test it.' };
      } else {
        var c = s.cands[st.cand], r = model.evaluate(st.scene, st.cand, v);
        var vVi = st.scene === 'tickets' ? money(r.value, 'vi') : String(r.value), vEn = st.scene === 'tickets' ? money(r.value, 'en') : String(r.value);
        out.appendChild(bi({ vi: c.text + ' = ' + c.sub(v, 'vi') + ' = ' + vVi, en: c.text + ' = ' + c.sub(v, 'en') + ' = ' + vEn }, 'span', 'wk-value'));
        var n = Object.keys(st.seen[st.scene]).length;
        if (r.match && r.ok) m = { vi: 'Khớp với tình huống (' + n + ' lần thử). Đổi số thêm: một biểu thức đúng phải khớp với MỌI giá trị.', en: 'It matches the situation (' + n + ' tries). Change the numbers again: a right expression matches EVERY value.' };
        else if (r.match) m = { vi: 'Lần này khớp do tình cờ. Đổi số khác thử xem, biểu thức sai sẽ lộ ra.', en: 'It matches here by luck. Try other numbers and a wrong expression shows itself.' };
        else m = { vi: 'Không khớp: tình huống ra ' + tVi + ', biểu thức ra ' + vVi + '. Biểu thức này không mô tả đúng tình huống.', en: 'No match: the situation gives ' + tEn + ', the expression gives ' + vEn + '. This expression does not describe the situation.' };
      }
      KL.ui.clear(msg).appendChild(bi(m));
    }

    draw();
    return { destroy: function () {} };
  }
  exprLab.model = model;
  KL.registerWidget('m7-algebraic-expressions/expr-lab', exprLab);
})(typeof window !== 'undefined' ? window : globalThis);
