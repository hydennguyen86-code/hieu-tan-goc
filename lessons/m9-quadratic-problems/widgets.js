/* Widget for m9-quadratic-problems: five stories. First choose the equation, then sort its roots. Only the first check of each story counts. */
(function (root) {
  'use strict';
  var KL = root.KL;
  var DIFF = 4, TARGET = 60, NEED = { setup: 4, roots: 3 };

  function round2(n) { return Math.round(n * 100) / 100; }
  function area(x, diff) {
    var d = typeof diff === 'number' ? diff : DIFF;
    if (x <= 0) return 0;
    return round2(x * (x + d));
  }
  function solveGarden(target, diff) {
    var t = typeof target === 'number' ? target : TARGET, d = typeof diff === 'number' ? diff : DIFF, r = Math.sqrt(d * d + 4 * t);
    var x1 = round2((-d + r) / 2);
    return { valid: x1, rejected: round2((-d - r) / 2), length: round2(x1 + d) };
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

  function same(s) { return { vi: s, en: s }; }
  function only(vi, en) { return { vi: 'Chỉ nhận ' + vi, en: 'Keep only ' + (en || vi) }; }
  var BOTH = { vi: 'Nhận cả hai', en: 'Keep both' }, NONE = { vi: 'Loại cả hai', en: 'Drop both' };

  /* std: a, b, c of ax² + bx + c = 0; roots: larger positive ones first; keep: the roots that fit the story. */
  var CASES = [
    { id: 'garden', name: { vi: 'Mảnh vườn', en: 'Garden' }, std: [1, 4, -60], roots: [6, -10], keep: [6],
      story: { vi: 'Vườn chữ nhật có chiều dài hơn chiều rộng 4 m, diện tích 60 m². Gọi x (m) là chiều rộng.', en: 'A rectangular garden is 4 m longer than it is wide. Its area is 60 m². Let x (m) be the width.' },
      eqs: [same('x + (x + 4) = 60'), same('4x = 60'), same('x(x + 4) = 60')], eq: 2,
      why: { vi: 'Chiều dài là x + 4. Diện tích là dài nhân rộng nên x(x + 4) = 60.', en: 'The length is x + 4. Area is length times width, so x(x + 4) = 60.' },
      picks: [BOTH, only('−10'), only('6'), NONE], pick: 2,
      sort: { vi: 'Chiều rộng không thể âm nên loại −10. Với x = 6 thì dài 10 m, 6 · 10 = 60.', en: 'A width cannot be negative, so drop −10. With x = 6 the length is 10 m, and 6 · 10 = 60.' } },
    { id: 'cross', name: { vi: 'Lối đi chữ thập', en: 'Crossing paths' }, std: [1, -26, 48], roots: [24, 2], keep: [2],
      story: { vi: 'Vườn 16 m × 10 m có hai lối đi cắt nhau thành chữ thập, đều rộng x (m). Phần đất trồng còn 112 m².', en: 'A 16 m × 10 m garden has two paths that cross, both x (m) wide. The planted ground left is 112 m².' },
      eqs: [same('(16 − 2x)(10 − 2x) = 112'), same('160 − 16x − 10x = 112'), same('(16 − x)(10 − x) = 112')], eq: 2,
      why: { vi: 'Dồn bốn mảnh đất lại thì được hình chữ nhật có hai cạnh 16 − x và 10 − x.', en: 'Push the four pieces together and you get a rectangle with sides 16 − x and 10 − x.' },
      picks: [only('24'), only('2'), BOTH, NONE], pick: 1,
      sort: { vi: 'Vườn chỉ rộng 10 m nên không thể có lối đi 24 m. Với x = 2 thì 14 · 8 = 112.', en: 'The garden is only 10 m wide, so a 24 m path cannot fit. With x = 2, 14 · 8 = 112.' } },
    { id: 'fence', name: { vi: 'Rào sát tường', en: 'Fence by a wall' }, std: [2, -14, 20], roots: [5, 2], keep: [5, 2],
      story: { vi: 'Có 14 m lưới để rào ba phía của một luống rau, phía còn lại là bức tường. Luống có diện tích 20 m². Gọi x (m) là cạnh vuông góc với tường.', en: 'You have 14 m of netting for three sides of a bed; a wall is the fourth side. The bed covers 20 m². Let x (m) be the side at right angles to the wall.' },
      eqs: [same('x(14 − 2x) = 20'), same('x(14 − x) = 20'), same('x(7 − x) = 20')], eq: 0,
      why: { vi: 'Hai cạnh x lấy mất 2x mét lưới. Cạnh song song với tường còn 14 − 2x.', en: 'The two x sides use 2x metres of netting. The side along the wall gets 14 − 2x.' },
      picks: [only('2'), NONE, only('5'), BOTH], pick: 3,
      sort: { vi: 'Với x = 2 thì cạnh kia 10 m. Với x = 5 thì cạnh kia 4 m. Cả hai luống đều rào được và có diện tích 20 m².', en: 'With x = 2 the other side is 10 m. With x = 5 it is 4 m. Both beds can be fenced and cover 20 m².' } },
    { id: 'seats', name: { vi: 'Xếp ghế', en: 'Rows of chairs' }, std: [2, 1, -45], roots: [4.5, -5], keep: [],
      story: { vi: 'Muốn xếp 45 ghế thành x dãy đều nhau. Số ghế mỗi dãy nhiều hơn hai lần số dãy là 1.', en: 'You want to put 45 chairs in x equal rows. The number in each row is 1 more than twice the number of rows.' },
      eqs: [same('x + 2x + 1 = 45'), same('x(2x + 1) = 45'), same('x · 2(x + 1) = 45')], eq: 1,
      why: { vi: 'Mỗi dãy có 2x + 1 ghế, có x dãy nên tổng là x(2x + 1).', en: 'Each row has 2x + 1 chairs and there are x rows, so the total is x(2x + 1).' },
      picks: [only('4,5', '4.5'), only('−5'), NONE, BOTH], pick: 2,
      sort: { vi: 'Số dãy phải là số nguyên dương, mà không nghiệm nào như vậy. Trả lời: 45 ghế không xếp kiểu này được.', en: 'The number of rows must be a positive whole number, and neither root is. Answer: 45 chairs cannot be arranged this way.' } },
    { id: 'sheet', name: { vi: 'Cắt tấm bìa', en: 'Cut a card' }, std: [1, -11, 10], roots: [10, 1], keep: [10],
      story: { vi: 'Bìa hình vuông cạnh x (cm). Cắt bỏ một dải rộng 3 cm ở bên phải và một dải rộng 8 cm ở bên dưới, còn lại 14 cm².', en: 'A square card has side x (cm). Cut off a strip 3 cm wide on the right and a strip 8 cm wide at the bottom; 14 cm² is left.' },
      eqs: [same('(x − 3)(x − 8) = 14'), same('(x + 3)(x + 8) = 14'), same('x² − 3 − 8 = 14')], eq: 0,
      why: { vi: 'Phần còn lại là hình chữ nhật có hai cạnh x − 3 và x − 8.', en: 'What is left is a rectangle with sides x − 3 and x − 8.' },
      picks: [only('10'), only('1'), NONE, BOTH], pick: 0,
      sort: { vi: 'Bìa cạnh 1 cm thì lấy đâu ra dải 8 cm mà cắt, nên loại 1. Với x = 10 thì 7 · 2 = 14.', en: 'You cannot cut an 8 cm strip from a 1 cm card, so drop 1. With x = 10, 7 · 2 = 14.' } }
  ];
  var model = { area: area, solveGarden: solveGarden, marks: marks, CASES: CASES, NEED: NEED };

  function join(a, b) { return b ? { vi: a.vi + ' ' + b.vi, en: a.en + ' ' + b.en } : a; }
  var AGAIN = { vi: 'Con làm đúng một chuyện mới rồi quay lại chuyện này.', en: 'Get a new story right, then come back to this one.' };
  var REOPEN = { vi: 'Con được thử lại các chuyện còn lại.', en: 'You can try the remaining stories again.' };
  var FREED = { vi: 'Chuyện làm sai lúc trước đã mở lại.', en: 'The story you missed is open again.' };

  function widget(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg;
    KL.ui.addStyle('m9-quadratic-problems-w', '.m9qp .kl-svg{max-width:460px;display:block;margin:.6rem auto}.m9qp .wk-seg button,.m9qp .wk-btn{min-height:46px;min-width:48px}.m9qp .wk-group{margin-top:.6rem}.m9qp button[hidden]{display:none}');
    var ids = CASES.map(function (c) { return c.id; });
    var book = { setup: marks(ids), roots: marks(ids) }, task = { setup: 'try-overshoot', roots: 'match-target' };
    var st = { mode: 'setup', at: { setup: 0, roots: 0 }, pick: { setup: null, roots: null }, seen: { setup: null, roots: null }, note: { setup: null, roots: null } };
    function now() { return CASES[st.at[st.mode]]; }
    function options(c) { return st.mode === 'setup' ? c.eqs : c.picks; }

    var wrap = h('div.m9qp'), redraw = [];
    container.appendChild(wrap);
    /** A labelled group of buttons, made once; look(value) is read again after each press. */
    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v);
          b.el.hidden = !o;
          if (!o) return;
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== o.label.vi) { clear(b.el).appendChild(bi(o.label)); b.was = o.label.vi; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))]);
    }
    var story = h('div.wk-readout', { 'data-role': 'story' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' }), told = '';
    var pic = S.create(400, 232, { alt: { vi: 'Hình vẽ của chuyện đang chọn', en: 'Picture of the chosen story' } });
    pic.setAttribute('data-role', 'picture');

    wrap.appendChild(seg('mode', { vi: 'Con làm phần nào?', en: 'Which part?' }, ['setup', 'roots'], function (v) {
      return { pressed: st.mode === v, label: v === 'setup' ? { vi: 'Lập phương trình', en: 'Set up' } : { vi: 'Lọc nghiệm', en: 'Sort the roots' } };
    }, function (v) { st.mode = v; }));
    wrap.appendChild(seg('case', { vi: 'Chọn một chuyện', en: 'Pick a story' }, [0, 1, 2, 3, 4], function (i) {
      var b = book[st.mode], id = CASES[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '', t = m === 'ok' ? ' ✓' : m ? ' ✗' : '';
      return { pressed: st.at[st.mode] === i, mark: m, label: { vi: CASES[i].name.vi + t, en: CASES[i].name.en + t } };
    }, function (i) {
      var m = st.mode;
      if (book[m].lock[CASES[i].id]) { st.note[m] = join({ vi: 'Chuyện này đang để sau.', en: 'This story is waiting.' }, AGAIN); return; }
      st.at[m] = i; st.pick[m] = null; st.seen[m] = null; st.note[m] = null;
    }));
    wrap.appendChild(story);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', { vi: 'Con chọn', en: 'Your choice' }, [0, 1, 2, 3], function (i) {
      var o = options(now())[i];
      return o ? { pressed: st.pick[st.mode] === i, label: o } : null;
    }, function (i) {
      var m = st.mode, id = now().id;
      if (st.seen[m] && !book[m].ok[id] && !book[m].lock[id]) st.seen[m] = null;   // opened again: a new guess starts it afresh
      if (st.seen[m]) { st.note[m] = { vi: 'Chuyện này kiểm tra rồi. Con chọn chuyện khác nhé.', en: 'This story has been checked. Pick another one.' }; return; }
      st.pick[m] = i; st.note[m] = null;
    }));
    wrap.appendChild(h('div.wk-controls', null, [h('button.wk-btn', { type: 'button', 'data-role': 'check', onclick: function () { check(); render(); } }, [bi({ vi: 'Kiểm tra', en: 'Check' })])]));
    wrap.appendChild(msg);

    function check() {
      var m = st.mode, c = now(), b = book[m];
      if (st.seen[m] || b.ok[c.id] || b.lock[c.id]) { st.note[m] = { vi: 'Chuyện này kiểm tra rồi. Con chọn chuyện khác nhé.', en: 'This story has been checked. Pick another one.' }; return; }
      if (st.pick[m] === null) { st.note[m] = { vi: 'Con chọn một ô trước rồi hãy kiểm tra.', en: 'Choose an answer before you check.' }; return; }
      var right = st.pick[m] === (m === 'setup' ? c.eq : c.pick), res = b.guess(c.id, right);
      st.seen[m] = c.id;
      st.note[m] = join(join(right ? { vi: 'Đúng.', en: 'Right.' } : { vi: 'Chưa đúng.', en: 'Not yet.' }, m === 'setup' ? c.why : c.sort), right ? (res.freed ? FREED : null) : res.reopened ? REOPEN : AGAIN);
      if (b.count() >= NEED[m]) ctx.done(task[m]);
    }

    /* ---------- pictures: u units for 1 m (or 1 cm); before the check x is only a sketch, never a root ---------- */
    var INK = '#0f172a', BLUE = '#1e3a8a', RED = '#b91c1c', GREEN = '#166534';
    function lab(x, y, s, fill, anchor) { return S.t(x, y, s, s, { size: 23, weight: 700, fill: fill || INK, anchor: anchor }); }
    function rect(cls, x, y, w, k, fill, line, more) { return '<rect class="' + cls + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + k + '" fill="' + fill + '" stroke="' + line + '" stroke-width="3"' + (more || '') + '/>'; }
    var DASH = ' stroke-dasharray="7 5"';
    function line(d, color, w) { return '<path d="' + d + '" fill="none" stroke="' + (color || INK) + '" stroke-width="' + (w || 2.5) + '"/>'; }
    function bed(x, y, w, k) { return rect('bed', x, y, w, k, '#bbf7d0', GREEN); }
    /* open: '' before the check, 'setup' or 'roots' after it */
    var DRAW = {
      garden: function (open) {
        var x = open === 'roots' ? 6 : 5, u = 18, w = (x + 4) * u, k = x * u, l = 212 - w / 2, t = 110 - k / 2;
        return bed(l, t, w, k) + lab(l - 12, t + k / 2 + 8, open === 'roots' ? '6 m' : 'x', RED, 'end') + lab(l + w / 2, t + k + 30, open === 'roots' ? '10 m' : open ? 'x + 4' : '?', BLUE);
      },
      cross: function (open) {
        var x = open === 'roots' ? 2 : 3, u = 14, l = 108, t = 38, W = 16 * u, H = 10 * u, p = x * u, a = (W - p) / 2, b = (H - p) / 2;
        if (open === 'setup') return rect('plot', l, t, W, H, 'none', '#94a3b8', DASH) + [[0, 0], [a, 0], [0, b], [a, b]].map(function (q) { return bed(l + q[0], t + q[1], a, b); }).join('') + lab(l + a, t + 2 * b + 28, '16 − x', BLUE) + lab(l - 12, t + b + 8, '10 − x', BLUE, 'end');
        return rect('plot', l, t, W, H, '#e7d8b8', '#92400e') + [[0, 0], [a + p, 0], [0, b + p], [a + p, b + p]].map(function (q) { return bed(l + q[0], t + q[1], a, b); }).join('') +
          lab(l + W / 2, t - 12, '16 m') + lab(l - 12, t + H / 2 + 8, '10 m', INK, 'end') +
          line('M' + (l + a) + ',188 V200 M' + (l + a + p) + ',188 V200 M' + (l + a) + ',194 H' + (l + a + p), RED) + lab(l + W / 2, 223, open ? '2 m' : 'x', RED);
      },
      fence: function (open) {
        function plot(l, x, u, side, base) {
          var w = (14 - 2 * x) * u, k = x * u;
          return bed(l, 52, w, k) + lab(l - 10, 52 + k / 2 + 8, side, RED, 'end') + lab(l + w / 2, 52 + k + 30, base, BLUE);
        }
        var wall = '<rect class="wall" x="14" y="30" width="372" height="20" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>';
        return wall + (open === 'roots' ? plot(64, 2, 16, '2 m', '10 m') + plot(296, 5, 16, '5 m', '4 m') : plot(104, 3, 24, 'x', open ? '14 − 2x' : '?') + lab(308, 96, 'x', RED, 'start'));
      },
      seats: function (open) {
        var n = open === 'roots' ? 4 : 3, m = open === 'roots' ? 10 : 7, s = '', i, j;
        for (j = 0; j < n; j++) for (i = 0; i < m; i++) s += '<rect class="seat" x="' + (106 + 26 * i) + '" y="' + (34 + 30 * j) + '" width="18" height="18" rx="4" fill="#fdba74" stroke="#92400e" stroke-width="2"/>';
        if (open === 'roots') {
          for (i = 0; i < 10; i++) s += '<rect class="' + (i < 5 ? 'seat' : 'gap') + '" x="' + (106 + 26 * i) + '" y="154" width="18" height="18" rx="4" fill="' + (i < 5 ? '#fdba74' : 'none') + '" stroke="' + (i < 5 ? '#92400e' : RED) + '" stroke-width="2"' + (i < 5 ? '' : ' stroke-dasharray="4 3"') + '/>';
          return s + line('M52,150 L78,176 M78,150 L52,176', RED, 5);
        }
        return s + line('M92,34 V112 M86,34 H98 M86,112 H98', RED) + lab(76, 81, 'x', RED, 'end') + line('M106,130 H280 M106,124 V136 M280,124 V136', BLUE) + lab(193, 166, open ? '2x + 1' : '?', BLUE);
      },
      sheet: function (open) {
        var x = open === 'roots' ? 10 : 12, u = open === 'roots' ? 15 : 12, l = 136, t = 38, W = x * u, w = (x - 3) * u, k = (x - 8) * u;
        return rect('card', l, t, W, W, '#fee2e2', RED, DASH) + bed(l, t, w, k) + (open ? lab(l + w / 2, t - 12, open === 'roots' ? '7 cm' : 'x − 3', BLUE) + lab(l - 12, t + k / 2 + 8, open === 'roots' ? '2 cm' : 'x − 8', BLUE, 'end') : lab(l + W / 2, t - 12, 'x', BLUE) + lab(l - 12, t + W / 2 + 8, 'x', BLUE, 'end')) +
          line('M' + (l + w) + ',' + (t + W + 10) + ' H' + (l + W) + ' M' + (l + w) + ',' + (t + W + 4) + ' v12 M' + (l + W) + ',' + (t + W + 4) + ' v12') + lab(l + W + 12, t + W + 20, '3 cm', INK, 'start') +
          line('M' + (l + W + 12) + ',' + (t + k) + ' V' + (t + W - 4) + ' M' + (l + W + 6) + ',' + (t + k) + ' h12 M' + (l + W + 6) + ',' + (t + W - 4) + ' h12') + lab(l + W + 28, t + (k + W) / 2 + 6, '8 cm', INK, 'start');
      }
    };

    function render() {
      var m = st.mode, c = now(), root2 = { vi: '', en: '' };
      redraw.forEach(function (f) { f(); });
      if (m === 'roots') root2 = { vi: 'Phương trình có hai nghiệm: ' + c.roots.map(fmt).join(' và ') + '.', en: 'The equation has two roots: ' + c.roots.map(fmtEn).join(' and ') + '.' };
      if (told !== m + c.id) { clear(story).appendChild(bi(m === 'roots' ? join(c.story, root2) : c.story)); told = m + c.id; }
      pic.innerHTML = '<rect width="400" height="232" rx="16" fill="#f8fafc"/>' + DRAW[c.id](st.seen[m] === c.id ? m : '');
      clear(msg).appendChild(bi(st.note[m] || { vi: 'Con chọn rồi bấm Kiểm tra. Đã đúng ' + book[m].count() + ' chuyện.', en: 'Choose, then press Check. Right so far: ' + book[m].count() + '.' }));
    }
    function fmtEn(n) { return String(n).replace('-', '−'); }
    function fmt(n) { return fmtEn(n).replace('.', ','); }
    render();
  }

  widget.model = model;
  KL.registerWidget('m9-quadratic-problems/garden', widget);
})(typeof window !== 'undefined' ? window : globalThis);
