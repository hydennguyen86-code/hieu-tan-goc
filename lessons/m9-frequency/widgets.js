/* m9-frequency widget "group-data" (Toán 9, Chương VII). Two games, answer first, then the picture shows the result:
 *   "Đếm vào nhóm": type how many of the 20 values are in one group [a; b), groups 4 minutes wide.
 *   "Đoán biểu đồ": say what the grouped chart looks like when the groups or the sample change.
 * Only the first answer of each case counts. Dots and columns are drawn from the data. All data are invented.
 * Pure data: KL.widgets['m9-frequency/group-data'].model (no DOM).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  /* Game 1: 20 homework times in minutes. Game 2: 20 waiting times in minutes. */
  var SAMPLE_DATA = [10, 12, 13, 14, 15, 15, 16, 17, 18, 19, 20, 20, 21, 22, 23, 24, 25, 26, 27, 29];
  var WAIT_DATA = [3, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 10, 11, 12, 12, 14, 15, 16, 17, 19];

  function round1(n) { return Math.round(n * 10) / 10; }
  function groupCounts(data, start, width) {
    if (!data || !data.length || width <= 0) return [];
    var maxVal = Math.max.apply(null, data), bins = [];
    for (var cur = start; cur <= maxVal; cur += width) {
      var end = cur + width, count = data.filter(function (v) { return v >= cur && v < end; }).length;
      bins.push({ start: cur, end: end, label: '[' + cur + '; ' + end + ')', count: count, relFreq: round1((count * 100) / data.length) });
    }
    return bins;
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

  /* before / after: what the picture shows. width = group width, show = which columns carry a label ('m' count, 'f' percentage), times = sample size factor. */
  var CASES = [
    { id: 'cao', name: { vi: 'Chiều cao', en: 'Height' },
      ask: { vi: 'Số trên mỗi cột là số người. Cột của nhóm [10; 15) ứng với bao nhiêu phần trăm?', en: 'The number on each column is a count. What percentage does the column of [10; 15) stand for?' },
      options: [{ vi: '5%', en: '5%' }, { vi: '33%', en: '33%' }, { vi: '25%', en: '25%' }], answer: 2,
      before: { width: 5, show: 'm', only: [0, 1, 2, 3], lit: [2] }, after: { width: 5, show: 'f', only: [2], lit: [2] },
      why: { vi: 'Nhóm này có 5 người, cả mẫu có 20 người: 5 : 20 · 100% = 25%.', en: 'This group has 5 people and the whole sample has 20: 5 : 20 · 100% = 25%.' } },
    { id: 'gop', name: { vi: 'Gộp nhóm', en: 'Joining' },
      ask: { vi: 'Gộp hai nhóm [0; 5) và [5; 10) thành [0; 10). Cột mới ứng với bao nhiêu phần trăm?', en: 'Join [0; 5) and [5; 10) into [0; 10). What percentage does the new column stand for?' },
      options: [{ vi: '27,5%', en: '27.5%' }, { vi: '55%', en: '55%' }, { vi: '45%', en: '45%' }], answer: 1,
      before: { width: 5, show: 'f', only: [0, 1], lit: [0, 1] }, after: { width: 10, show: 'f', only: [0], lit: [0] },
      why: { vi: 'Không ai thuộc cả hai nhóm, nên số người cộng lại, phần trăm cũng cộng lại: 10% + 45% = 55%.', en: 'Nobody is in both groups, so the people add up and so do the percentages: 10% + 45% = 55%.' } },
    { id: 'tong', name: { vi: 'Tổng', en: 'Total' },
      ask: { vi: 'Đổi từ nhóm rộng 5 phút sang nhóm rộng 10 phút. Tổng phần trăm của các cột sẽ thế nào?', en: 'Change from groups 5 minutes wide to groups 10 minutes wide. What happens to the total percentage of all columns?' },
      options: [{ vi: 'Tăng gấp đôi', en: 'It doubles' }, { vi: 'Không đổi', en: 'No change' }, { vi: 'Còn một nửa', en: 'It halves' }], answer: 1,
      before: { width: 5, only: [], lit: [] }, after: { width: 10, only: [], lit: [] },
      why: { vi: 'Ít cột hơn nhưng cột cao hơn. Vẫn đủ 20 người, mỗi người ở đúng một nhóm, nên tổng vẫn là 100%.', en: 'There are fewer columns, but they are higher. The same 20 people are there, each in one group, so the total is still 100%.' } },
    { id: 'mot', name: { vi: 'Nhóm rộng 20', en: 'Width 20' },
      ask: { vi: 'Nếu chỉ dùng một độ rộng là 20 phút, biểu đồ sẽ ra sao?', en: 'If the groups are 20 minutes wide, what does the chart look like?' },
      options: [{ vi: 'Một cột 100%', en: 'One column, 100%' }, { vi: 'Hai cột bằng nhau', en: 'Two equal columns' }, { vi: 'Bốn cột như cũ', en: 'Four columns as before' }], answer: 0,
      before: { width: 5, only: [], lit: [] }, after: { width: 20, show: 'f', only: [0], lit: [0] },
      why: { vi: 'Mọi người dồn hết vào nhóm [0; 20). Nhóm rộng quá thì biểu đồ chẳng cho biết gì thêm.', en: 'Everyone falls into [0; 20). When a group is too wide, the chart tells you nothing new.' } },
    { id: 'doi', name: { vi: 'Hỏi thêm người', en: 'More people' },
      ask: { vi: 'Hỏi thêm 20 người nữa. Số người ở nhóm nào cũng tăng gấp đôi. Các cột phần trăm sẽ thế nào?', en: 'Ask 20 more people. The count in every group doubles. What happens to the percentage columns?' },
      options: [{ vi: 'Cao gấp đôi', en: 'Twice as high' }, { vi: 'Thấp còn một nửa', en: 'Half as high' }, { vi: 'Vẫn cao như cũ', en: 'As high as before' }], answer: 2,
      before: { width: 5, only: [], lit: [] }, after: { width: 5, show: 'm', only: [0, 1, 2, 3], lit: [], times: 2 },
      why: { vi: 'Số người mỗi nhóm gấp đôi, cỡ mẫu cũng gấp đôi, nên tỉ lệ giữ nguyên.', en: 'Each count doubles and the sample size doubles too, so the shares stay the same.' } }
  ];
  var COUNT_WIDTH = 4, NEED = { count: 3, chart: 4 };
  var model = { SAMPLE_DATA: SAMPLE_DATA, WAIT_DATA: WAIT_DATA, groupCounts: groupCounts, marks: marks, CASES: CASES, COUNT_WIDTH: COUNT_WIDTH, NEED: NEED };

  var AGAIN = { vi: 'Con làm đúng một câu mới rồi quay lại câu này nhé.', en: 'Get a new one right, then come back to this one.' };
  var REOPEN = { vi: 'Các câu còn lại đã mở lại, con thử lại nhé.', en: 'The remaining ones are open again. Have another go.' };
  var FREED = { vi: 'Câu làm sai lúc trước đã mở lại.', en: 'The ones you missed are open again.' };
  var WAITING = { vi: 'Câu này đang để sau. Con làm đúng một câu mới đã.', en: 'This one is waiting. Get a new one right first.' };
  var DONE = { vi: 'Câu này con làm đúng rồi. Con chọn câu khác nhé.', en: 'You already have this one. Pick another.' };
  function join(a, b) { return b ? { vi: a.vi + ' ' + b.vi, en: a.en + ' ' + b.en } : a; }

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi, clear = ui.clear, S = KL.svg;
    ui.addStyle('m9-frequency-w', '.m9fq .kl-svg{max-width:460px;display:block;margin:.6rem auto}.m9fq .wk-seg button,.m9fq .wk-btn{min-height:46px;min-width:48px}' +
      '.m9fq .wk-group{margin-top:.6rem}.m9fq input{width:6rem;min-height:46px;font-size:1.25rem;text-align:center;border:2px solid #94a3b8;border-radius:12px}.m9fq .wk-controls{align-items:center;gap:.6rem}');
    var BINS = groupCounts(SAMPLE_DATA, 10, COUNT_WIDTH);
    var book = { count: marks(BINS.map(function (b) { return b.label; })), chart: marks(CASES.map(function (c) { return c.id; })) };
    var st = { mode: 'count', at: { count: 0, chart: 0 }, note: {}, seen: {}, pressed: null };   // seen: the case whose result is on show
    var redraw = [], wrap = h('div.m9fq');
    host.appendChild(wrap);

    function idOf(kind) { return kind === 'count' ? BINS[st.at.count].label : CASES[st.at.chart].id; }
    function say(box, note) { clear(box).appendChild(bi(note)); }
    /** A labelled group of buttons, made once; look(value) is read again after each press. */
    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v), key = o.label.vi + o.label.en;
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== key) { clear(b.el).appendChild(bi(o.label)); b.was = key; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))]);
    }
    function caseSeg(kind, role, label, names) {
      return seg(role, label, names.map(function (_, i) { return i; }), function (i) {
        var id = kind === 'count' ? BINS[i].label : CASES[i].id, m = book[kind].ok[id] ? 'ok' : book[kind].lock[id] ? 'lock' : '', t = m === 'ok' ? ' ✓' : m ? ' ✗' : '';
        return { pressed: st.at[kind] === i, mark: m, label: { vi: names[i].vi + t, en: names[i].en + t } };
      }, function (i) {
        st.at[kind] = i; st.note[kind] = null; st.seen[kind] = null; st.pressed = null;
        if (kind === 'count') input.value = '';
      });
    }
    /** The first answer to the case on show. */
    function answer(kind, right, text, task) {
      var id = idOf(kind), b = book[kind], res = b.guess(id, right);
      st.seen[kind] = id;
      st.note[kind] = join(join(right ? { vi: 'Đúng.', en: 'Right.' } : { vi: 'Chưa đúng.', en: 'Not yet.' }, text), right ? (res.freed ? FREED : null) : res.reopened ? REOPEN : AGAIN);
      if (b.count() >= NEED[kind]) ctx.done(task);
    }
    /** True when the case on show cannot be answered now. */
    function closed(kind) {
      var id = idOf(kind), b = book[kind];
      if (b.ok[id]) { st.note[kind] = DONE; return true; }
      if (b.lock[id]) { st.note[kind] = WAITING; return true; }
      return false;
    }
    function picture(alt) { var p = S.create(400, 232, { alt: alt }); p.setAttribute('data-role', 'picture'); return p; }

    wrap.appendChild(seg('mode', { vi: 'Con chọn trò nào?', en: 'Which game?' }, ['count', 'chart'], function (v) {
      return { pressed: st.mode === v, label: v === 'count' ? { vi: 'Đếm vào nhóm', en: 'Count into groups' } : { vi: 'Đoán biểu đồ', en: 'Predict the chart' } };
    }, function (v) { st.mode = v; }));

    /* ---------- game 1 ---------- */
    var input = h('input', { type: 'number', inputmode: 'numeric', min: 0, max: 20, 'data-role': 'count-input', 'aria-label': 'Số lượng trong nhóm / How many in the group',
      onkeydown: function (e) { if (e.key === 'Enter') { checkCount(); render(); } } });
    function checkCount() {
      if (closed('count')) return;
      var s = String(input.value).trim(), g = Number(s), b = BINS[st.at.count];
      if (!s || !(g >= 0)) { st.note.count = { vi: 'Con gõ số lượng vào ô trước đã.', en: 'Type how many in the box first.' }; return; }
      var list = SAMPLE_DATA.filter(function (v) { return v >= b.start && v < b.end; }).join('; ');
      var text = { vi: 'Nhóm ' + b.label + ' gồm ' + list + ', tức là ' + b.count + ' số.', en: b.label + ' holds ' + list + ': ' + b.count + ' values.' };
      if (SAMPLE_DATA.indexOf(b.end) >= 0) text = join(text, { vi: 'Số ' + b.end + ' sang nhóm sau.', en: b.end + ' goes to the next group.' });
      answer('count', g === b.count, text, 'try-width-4');
    }
    var pic1 = picture({ vi: 'Trục số từ 10 đến 30, mỗi chấm là một số liệu; nhóm đang hỏi được tô nền', en: 'A number line from 10 to 30 with one dot for each value; the group in question is shaded' });
    var ask1 = h('div.wk-readout', { 'data-role': 'ask-count' }), msg1 = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg-count' });
    var panel1 = h('div', { 'data-role': 'panel-count' }, [
      h('p', null, [bi({ vi: 'Giả sử 20 bạn làm bài hết số phút như sau: ' + SAMPLE_DATA.join('; ') + '.', en: 'Suppose 20 students need these times for homework, in minutes: ' + SAMPLE_DATA.join('; ') + '.' })]),
      caseSeg('count', 'count-case', { vi: 'Nhóm', en: 'Group' }, BINS.map(function (b) { return { vi: b.label, en: b.label }; })),
      pic1, ask1,
      h('div.wk-controls', null, [h('span.wk-label', null, [bi({ vi: 'Có bao nhiêu số?', en: 'How many values?' })]), input,
        h('button.wk-btn', { type: 'button', 'data-role': 'count-check', onclick: function () { checkCount(); render(); } }, [bi({ vi: 'Kiểm tra', en: 'Check' })])]),
      msg1]);

    /* ---------- game 2 ---------- */
    var pic2 = picture({ vi: 'Biểu đồ cột ghép nhóm của thời gian chờ xe, trục ngang từ 0 đến 20 phút', en: 'Grouped columns of waiting times; the horizontal axis runs from 0 to 20 minutes' });
    var ask2 = h('div.wk-readout', { 'data-role': 'ask-chart' }), msg2 = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg-chart' });
    var panel2 = h('div', { 'data-role': 'panel-chart' }, [
      h('p', null, [bi({ vi: 'Giả sử hỏi 20 người đã chờ xe buýt bao nhiêu phút.', en: 'Suppose 20 people say how many minutes they waited for a bus.' })]),
      caseSeg('chart', 'chart-case', { vi: 'Câu hỏi', en: 'Question' }, CASES.map(function (c) { return c.name; })),
      pic2, ask2,
      seg('chart-pick', { vi: 'Con đoán', en: 'Your guess' }, [0, 1, 2], function (i) { return { pressed: st.pressed === i, label: CASES[st.at.chart].options[i] }; }, function (i) {
        if (closed('chart')) return;
        st.pressed = i;
        answer('chart', i === CASES[st.at.chart].answer, CASES[st.at.chart].why, 'try-width-10');
      }),
      msg2]);
    wrap.appendChild(panel1); wrap.appendChild(panel2);

    /* ---------- pictures ---------- */
    var INK = '#0f172a', BG = '<rect width="400" height="232" rx="16" fill="#f8fafc"/>';
    function lab(x, y, s, fill) { return typeof s === 'string' ? S.t(x, y, s, s, { size: 22, weight: 700, fill: fill || INK }) : S.t(x, y, s.vi, s.en, { size: 22, weight: 700, fill: fill || INK }); }
    /* number line: 17 units for 1 minute, 10 at x = 30 */
    function drawLine() {
      var b = BINS[st.at.count], open = st.seen.count === b.label, Y = 170, seen = {}, out = BG;
      function X(v) { return 30 + 17 * (v - 10); }
      out += '<rect class="band" x="' + X(b.start) + '" y="70" width="' + 17 * COUNT_WIDTH + '" height="' + (Y - 70) + '" fill="#fef3c7" stroke="#b45309" stroke-width="2.5"/>';
      out += '<path d="M20,' + Y + ' H380" stroke="#0f172a" stroke-width="2.5"/>';
      for (var v = 10; v <= 30; v++) out += '<path d="M' + X(v) + ',' + Y + ' v' + ((v - 10) % COUNT_WIDTH ? 6 : 12) + '" stroke="#0f172a" stroke-width="2"/>';
      SAMPLE_DATA.forEach(function (d) {
        seen[d] = (seen[d] || 0) + 1;
        var inside = open && d >= b.start && d < b.end;
        out += '<circle class="' + (inside ? 'dot in' : 'dot') + '" cx="' + X(d) + '" cy="' + (Y + 6 - 18 * seen[d]) + '" r="' + (inside ? 8 : 6) + '" fill="' + (inside ? '#15803d' : '#94a3b8') + '" stroke="#334155" stroke-width="1.5"/>';
      });
      for (v = 10; v <= 30; v += COUNT_WIDTH) out += lab(X(v), Y + 38, String(v));
      if (open) out += lab(X(b.start) + 34, 56, 'm = ' + b.count, '#166534');
      pic1.innerHTML = out;
    }
    /* columns: 16 units for 1 minute, 1.4 units for 1%, always the same scale */
    function drawChart() {
      var c = CASES[st.at.chart], open = st.seen.chart === c.id, p = open ? c.after : c.before, Y = 188, out = BG;
      var bins = groupCounts(WAIT_DATA, 0, p.width);
      bins.forEach(function (b, i) {
        var top = Y - 1.4 * b.relFreq, lit = p.lit.indexOf(i) >= 0, x = 40 + 16 * b.start;
        out += '<rect class="bar" x="' + x + '" y="' + Math.round(top * 100) / 100 + '" width="' + 16 * p.width + '" height="' + Math.round(140 * b.relFreq) / 100 + '" fill="' + (lit ? '#fed7aa' : '#bfdbfe') + '" stroke="' + (lit ? '#c2410c' : '#1d4ed8') + '" stroke-width="' + (lit ? 4 : 2.5) + '"/>';
        if (p.show && p.only.indexOf(i) >= 0) out += lab(x + 8 * p.width, Math.round((top - 10) * 100) / 100, p.show === 'm' ? String(b.count * (p.times || 1)) : b.relFreq + '%', lit ? '#92400e' : '#1e3a8a');
      });
      out += '<path d="M28,' + Y + ' H376" stroke="#0f172a" stroke-width="2.5"/>';
      for (var v = 0; v <= 20; v += p.width) out += lab(40 + 16 * v, Y + 30, String(v));
      pic2.innerHTML = out;
    }
    function score(kind, vi, en) { return { vi: vi + ' Đã đúng ' + book[kind].count() + ' câu.', en: en + ' Right so far: ' + book[kind].count() + '.' }; }
    function render() {
      panel1.hidden = st.mode !== 'count'; panel2.hidden = st.mode !== 'chart';
      redraw.forEach(function (f) { f(); });
      drawLine(); drawChart();
      var b = BINS[st.at.count];
      say(ask1, { vi: 'Bao nhiêu số liệu thuộc nhóm ' + b.label + '?', en: 'How many values are in the group ' + b.label + '?' });
      say(ask2, CASES[st.at.chart].ask);
      say(msg1, st.note.count || score('count', 'Gõ số lượng rồi bấm Kiểm tra.', 'Type how many, then press Check.'));
      say(msg2, st.note.chart || score('chart', 'Con đoán rồi hình mới đổi.', 'Guess first, then the picture changes.'));
    }
    render();
  }

  mount.model = model;
  KL.registerWidget('m9-frequency/group-data', mount);
})(typeof window !== 'undefined' ? window : globalThis);
