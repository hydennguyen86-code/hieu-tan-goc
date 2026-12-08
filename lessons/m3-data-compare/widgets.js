/* [Claude] m3-data-compare widget "m3-data-compare/compare-table" (Toán 3 · Nhận xét về số liệu trong bảng).
 * A table of books read by three groups in a month. The child:
 *   1. taps the greatest number (turns green), then the smallest (turns orange)  -> task "max-min";
 *   2. sorts three statement cards into "Suy ra được từ bảng" / "Sai hoặc không biết được" (tap card, then box) -> task "sort";
 *   3. taps "Đổi số liệu" (new numbers), then taps the greatest number again -> task "new-max".
 * Statements are built from the numbers on show, so they stay true or false after "Đổi số liệu" (cards go back to the start).
 * Pure model: KL.widgets['m3-data-compare/compare-table'].model (tests/m3-data-compare.test.js). Draft by Gemini, built by Claude.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  function b(vi, en) { return { vi: vi, en: en }; }

  /* ---------- pure model ---------- */
  var GROUPS = [b('Tổ 1', 'Group 1'), b('Tổ 2', 'Group 2'), b('Tổ 3', 'Group 3')];
  /* books read in one month; each set has one clear greatest and smallest, and the greatest group changes from set to set */
  var SETS = [[12, 17, 9], [15, 11, 18], [20, 14, 16]];
  function maxIndex(d) { var k = 0; d.forEach(function (v, i) { if (v > d[k]) k = i; }); return k; }
  function minIndex(d) { var k = 0; d.forEach(function (v, i) { if (v < d[k]) k = i; }); return k; }
  var BOXES = ['yes', 'no'];
  var BOX_LABEL = { yes: b('Suy ra được từ bảng', 'Follows from the table'), no: b('Sai hoặc không biết được', 'False or cannot tell') };
  /** three statements for data d: one follows from the table, one is false, one is a guess the table cannot show */
  function statements(d) {
    var hi = maxIndex(d), lo = minIndex(d);
    return [
      { id: 'most', box: 'yes', text: b(GROUPS[hi].vi + ' đọc nhiều sách nhất', GROUPS[hi].en + ' read the most books'),
        right: b('Đúng. ' + d[hi] + ' là số lớn nhất trong bảng.', 'Yes. ' + d[hi] + ' is the greatest number in the table.'),
        hint: b('Con so lại các số. ' + d[hi] + ' có phải lớn nhất không?', 'Compare the numbers again. Is ' + d[hi] + ' the greatest?') },
      { id: 'false', box: 'no', text: b(GROUPS[lo].vi + ' đọc nhiều hơn ' + GROUPS[hi].vi, GROUPS[lo].en + ' read more than ' + GROUPS[hi].en),
        right: b('Đúng. ' + d[lo] + ' bé hơn ' + d[hi] + ', nên câu này sai.', 'Yes. ' + d[lo] + ' is less than ' + d[hi] + ', so this is false.'),
        hint: b('So ' + d[lo] + ' với ' + d[hi] + '. Số nào lớn hơn?', 'Compare ' + d[lo] + ' with ' + d[hi] + '. Which is greater?') },
      { id: 'guess', box: 'no', text: b(GROUPS[hi].vi + ' có nhiều bạn nhất', GROUPS[hi].en + ' has the most children'),
        right: b('Đúng. Bảng chỉ ghi số sách, không ghi số bạn.', 'Yes. The table shows books, not how many children.'),
        hint: b('Bảng có ghi số bạn của mỗi tổ không?', 'Does the table show how many children are in each group?') }
    ];
  }
  var model = {
    GROUPS: GROUPS, SETS: SETS, BOXES: BOXES, BOX_LABEL: BOX_LABEL,
    maxIndex: maxIndex, minIndex: minIndex, statements: statements,
    /** the right box of statement id for set s */
    boxOf: function (s, id) { var hit = statements(SETS[s]).filter(function (x) { return x.id === id; })[0]; return hit ? hit.box : null; }
  };

  /* ---------- the widget ---------- */
  function lab(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    ui.addStyle('m3-data-compare', '.dc{display:flex;flex-direction:column;gap:.7rem}' +
      '.dc-table{border-collapse:collapse;width:100%;max-width:420px;table-layout:fixed}' +
      '.dc-table th,.dc-table td{border:1px solid #94a3b8;padding:.3rem;text-align:center;font-size:1.15rem}' +
      '.dc-table th{background:#e0e7ff;color:#172554}' +
      '.dc-table button{width:100%;min-height:48px;font:inherit;font-size:1.35rem;font-weight:800;border:2px solid #64748b;border-radius:.5rem;background:#fff;color:#172554;cursor:pointer}' +
      '.dc-table button[data-mark=max]{background:#bbf7d0;border-color:#15803d}.dc-table button[data-mark=min]{background:#fed7aa;border-color:#c2410c}' +
      '.dc-boxes{display:grid;grid-template-columns:1fr 1fr;gap:.5rem}' +
      '.dc-box{min-height:90px;border:3px dashed #64748b;border-radius:14px;background:#f8fafc;padding:.4rem;font-weight:800;cursor:pointer;display:flex;flex-direction:column;gap:.3rem;text-align:left;font:inherit}' +
      '.dc.picking .dc-box{border-color:var(--primary)}' +
      '.dc-cards{display:flex;flex-direction:column;gap:.4rem}' +
      '.dc-card{min-height:48px;border:3px solid var(--line);border-radius:12px;background:#fff;font:inherit;font-weight:750;cursor:pointer;text-align:left;padding:.4rem .6rem}' +
      '.dc-card[aria-pressed=true]{border-color:var(--primary);background:var(--info-soft)}.dc-card[data-placed]{display:none}' +
      '.dc-in{font-size:.95rem;font-weight:700;background:#fff;border-radius:8px;padding:.2rem .4rem}');
    var st = { set: 0, changed: false, phase: 'max', marks: {}, sel: null, placed: {} };
    var wrap = h('div.dc', { 'data-role': 'dc-board' });
    var ask = h('p.wk-msg', { 'data-role': 'dc-ask' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'dc-msg' });
    function say(t) { ui.clear(msg).appendChild(bi(t)); }
    var tbody = h('tbody');
    var table = h('table.dc-table', null, [
      h('caption', null, bi(b('Số sách mỗi tổ đọc trong tháng', 'Books each group read this month'))),
      h('thead', null, h('tr', null, [h('th', { scope: 'col' }, bi(b('Tổ', 'Group'))), h('th', { scope: 'col' }, bi(b('Số sách', 'Books')))])),
      tbody]);
    var change = h('button.wk-btn', { type: 'button', 'data-role': 'dc-change' }, bi(b('Đổi số liệu', 'Change data')));
    change.addEventListener('click', function () {
      st.set = (st.set + 1) % SETS.length; st.changed = true; st.phase = 'max'; st.marks = {}; st.sel = null; st.placed = {};
      say(b('Bảng đã đổi số. Con tìm lại số lớn nhất nhé.', 'The numbers changed. Find the greatest number again.'));
      draw();
    });
    var boxEls = {};
    var boxes = h('div.dc-boxes', null, BOXES.map(function (k) {
      var el = h('button.dc-box', { type: 'button', 'data-role': 'dc-box', 'data-box': k }, bi(BOX_LABEL[k]));
      el.addEventListener('click', function () { drop(k); });
      boxEls[k] = el;
      return el;
    }));
    var cards = h('div.dc-cards');

    function tapCell(i) {
      var d = SETS[st.set];
      if (st.phase === 'done') return;
      var want = st.phase === 'max' ? maxIndex(d) : minIndex(d);
      if (i !== want) {
        say(st.phase === 'max' ? b('Chưa phải. Con đọc hết các hàng rồi tìm số lớn nhất.', 'Not yet. Read every row, then find the greatest number.')
          : b('Chưa phải. Con đọc hết các hàng rồi tìm số bé nhất.', 'Not yet. Read every row, then find the smallest number.'));
        return;
      }
      st.marks[i] = st.phase;
      if (st.phase === 'max') {
        if (st.changed) { ctx.done('new-max'); say(b('Đúng. Số đổi thì nhận xét cũng phải kiểm lại.', 'Right. When the numbers change, check the conclusion again.')); }
        else say(b('Đúng, ' + d[i] + ' là số lớn nhất. Giờ chạm số bé nhất.', 'Right, ' + d[i] + ' is the greatest. Now tap the smallest.'));
        st.phase = 'min';
      } else {
        st.phase = 'done';
        if (!st.changed) { ctx.done('max-min'); say(b('Con tìm đúng cả số lớn nhất và số bé nhất.', 'You found both the greatest and the smallest.')); }
        else say(b('Đúng, ' + d[i] + ' là số bé nhất.', 'Right, ' + d[i] + ' is the smallest.'));
      }
      draw();
    }
    function pick(id) { if (st.placed[id]) return; st.sel = id; draw(); say(b('Câu này vào hộp nào? Chạm một hộp.', 'Which box for this one? Tap a box.')); }
    function drop(k) {
      if (!st.sel) { say(b('Con chạm một câu nhận xét trước nhé.', 'First tap a statement.')); return; }
      var s = statements(SETS[st.set]).filter(function (x) { return x.id === st.sel; })[0];
      if (s.box !== k) { say(s.hint); return; }
      st.placed[s.id] = k; st.sel = null;
      say(s.right);
      if (Object.keys(st.placed).length === 3) { ctx.done('sort'); say(b('Đúng rồi, chỉ nhận xét dựa trên số có trong bảng.', 'Right. Only conclude what the numbers in the table show.')); }
      draw();
    }
    function draw() {
      var d = SETS[st.set];
      ui.clear(tbody);
      d.forEach(function (v, i) {
        var btn = h('button', { type: 'button', 'data-role': 'dc-cell', 'data-row': String(i) }, String(v));
        if (st.marks[i]) btn.setAttribute('data-mark', st.marks[i]);
        btn.addEventListener('click', function () { tapCell(i); });
        tbody.appendChild(h('tr', null, [h('th', { scope: 'row' }, bi(GROUPS[i])), h('td', null, btn)]));
      });
      ui.clear(ask).appendChild(bi(st.phase === 'max' ? b('Chạm vào số lớn nhất.', 'Tap the greatest number.') : st.phase === 'min' ? b('Chạm vào số bé nhất.', 'Tap the smallest number.')
        : b('Xếp các câu nhận xét vào hai hộp, hoặc bấm Đổi số liệu.', 'Sort the statements into the two boxes, or tap Change data.')));
      ui.clear(cards);
      var list = statements(d);
      list.forEach(function (s) {
        var c = h('button.dc-card', { type: 'button', 'data-role': 'dc-card', 'data-card': s.id, 'aria-pressed': st.sel === s.id ? 'true' : 'false' }, bi(s.text));
        if (st.placed[s.id]) { c.setAttribute('data-placed', st.placed[s.id]); c.disabled = true; }
        c.addEventListener('click', function () { pick(s.id); });
        cards.appendChild(c);
      });
      BOXES.forEach(function (k) {
        var el = boxEls[k];
        Array.prototype.slice.call(el.querySelectorAll('.dc-in')).forEach(function (n) { n.parentNode.removeChild(n); });
        list.forEach(function (s) { if (st.placed[s.id] === k) el.appendChild(h('span.dc-in', null, bi(s.text))); });
      });
      wrap.classList.toggle('picking', !!st.sel);
      wrap.setAttribute('data-set', String(st.set));
    }
    wrap.appendChild(ask); wrap.appendChild(table); wrap.appendChild(change); wrap.appendChild(boxes); wrap.appendChild(cards); wrap.appendChild(msg);
    host.appendChild(wrap);
    draw();
    return { destroy: function () {} };
  }
  lab.model = model;
  KL.registerWidget('m3-data-compare/compare-table', lab);
})(typeof window !== 'undefined' ? window : globalThis);
