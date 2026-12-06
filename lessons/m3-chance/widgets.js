/* [Opus] m3-chance widgets: "marble-box" = hộp bi cho bài "Chắc chắn, có thể, không thể" (Toán 3 KNTT, khả năng xảy ra của một sự kiện;
 * số bài theo exams/toan3-t5.js là Bài 74, chờ đối chiếu SGK).
 * Two views:
 *   "Đoán rồi bốc": pick a box (A: 5 đỏ, B: 3 đỏ 2 xanh, C: 4 đỏ 1 xanh) and a colour, PREDICT chắc chắn / có thể / không thể
 *     (a wrong guess is named: "ít hơn vẫn có thể", "nhiều hơn chưa phải chắc chắn", "không có màu đó"...), then "Bốc thử" draws
 *     one marble at random (put back each time) and the draws are tallied.
 *   "Con tự xếp hộp": three jobs (bi xanh chắc chắn, bi vàng không thể, bi đỏ có thể); the child fills the box with steppers and
 *     presses "Kiểm tra"; a wrong box is named.
 * The pure model is KL.widgets['m3-chance/marble-box'].model (no DOM), also used by the lesson pictures:
 *   kind(box, colour) -> 'certain' | 'possible' | 'impossible' (null for an empty box);
 *   diagnose(box, colour, guess) -> null when right, else { kind, vi, en } (the usual mistakes, named);
 *   checkJob(box, job) -> null when the box does the job, else { kind, vi, en };
 *   boxSvg(box, o), spinnerSvg(sectors, o), cardsSvg(nums, o) -> SVG STRINGS.
 * Counted marks (for tests): <circle class="marble" data-color>, <path class="sector" data-color>, <g class="ncard" data-value>.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626';

  var COLORS = {
    red: { vi: 'đỏ', en: 'red', fill: '#ef4444', ink: '#991b1b' },
    blue: { vi: 'xanh', en: 'blue', fill: '#3b82f6', ink: '#1e3a8a' },
    yellow: { vi: 'vàng', en: 'yellow', fill: '#facc15', ink: '#a16207' }
  };
  var ORDER = ['red', 'blue', 'yellow'];
  var KINDS = {
    certain: { vi: 'Chắc chắn', en: 'Certain' },
    possible: { vi: 'Có thể', en: 'Possible' },
    impossible: { vi: 'Không thể', en: 'Impossible' }
  };
  var MAX = 10;   // marbles a box holds (two rows of five)

  function fail(msg) { throw new Error('m3-chance: ' + msg); }
  function count(box, c) { return box.filter(function (x) { return x === c; }).length; }
  /** { red: 3, blue: 2 } -> ['red', 'red', 'red', 'blue', 'blue'] (always in the order red, blue, yellow) */
  function make(counts) {
    var out = [];
    ORDER.forEach(function (c) { for (var i = 0; i < (counts[c] || 0); i++) out.push(c); });
    if (out.length > MAX) fail('a box holds at most ' + MAX + ' marbles');
    return out;
  }
  function kind(box, c) {
    if (!COLORS[c]) fail('unknown colour ' + c);
    if (!box.length) return null;
    var n = count(box, c);
    return n === 0 ? 'impossible' : n === box.length ? 'certain' : 'possible';
  }
  /** How the box looks in words: "3 bi đỏ và 2 bi xanh". */
  function describe(box) {
    var parts = ORDER.filter(function (c) { return count(box, c); });
    function join(arr) { return arr.length < 2 ? arr.join('') : arr.slice(0, -1).join(', ') + (arr.length > 2 ? ',' : '') + ' và ' + arr[arr.length - 1]; }
    function joinEn(arr) { return arr.length < 2 ? arr.join('') : arr.slice(0, -1).join(', ') + ' and ' + arr[arr.length - 1]; }
    return { vi: join(parts.map(function (c) { return count(box, c) + ' bi ' + COLORS[c].vi; })),
      en: joinEn(parts.map(function (c) { return count(box, c) + ' ' + COLORS[c].en; })) };
  }

  /** null when the guess is right; otherwise the mistake, named, and what to look at. */
  function diagnose(box, c, guess) {
    var truth = kind(box, c), n = count(box, c), others = box.length - n, C = COLORS[c];
    if (!truth || guess === truth) return null;
    if (truth === 'impossible') {
      return guess === 'possible'
        ? { kind: 'not-there', vi: 'Hộp không có bi ' + C.vi + ' nào. Bốc kiểu gì cũng không ra màu không có trong hộp, nên là không thể.', en: 'There is no ' + C.en + ' marble in the box. You cannot pull out a colour that is not there, so it is impossible.' }
        : { kind: 'not-there', vi: 'Hộp không có bi ' + C.vi + ' nào, nên không bao giờ lấy được. Đó là không thể.', en: 'There is no ' + C.en + ' marble, so it never happens. That is impossible.' };
    }
    if (truth === 'certain') {
      return guess === 'possible'
        ? { kind: 'only', vi: 'Hộp chỉ có bi ' + C.vi + '. Lần nào cũng ra bi ' + C.vi + ', nên là chắc chắn chứ không chỉ có thể.', en: 'The box has only ' + C.en + ' marbles. Every pick is ' + C.en + ', so it is certain, not just possible.' }
        : { kind: 'only', vi: 'Hộp toàn bi ' + C.vi + ', viên nào lấy ra cũng màu ' + C.vi + '. Đó là chắc chắn.', en: 'The box is all ' + C.en + ', so any marble you take is ' + C.en + '. That is certain.' };
    }
    if (guess === 'impossible') {
      return n < others
        ? { kind: 'few', vi: 'Bi ' + C.vi + ' ít hơn nhưng vẫn có ' + n + ' viên. Ít hơn không có nghĩa là không thể. Con vẫn có thể bốc trúng.', en: 'There are fewer ' + C.en + ' marbles, but still ' + n + '. Fewer does not mean impossible. You may still pick one.' }
        : { kind: 'there', vi: 'Hộp có ' + n + ' bi ' + C.vi + ', nên có thể lấy được.', en: 'The box has ' + n + ' ' + C.en + ', so you may get one.' };
    }
    return n > others
      ? { kind: 'many', vi: 'Bi ' + C.vi + ' nhiều hơn nhưng hộp còn bi màu khác. Nhiều hơn chưa phải là chắc chắn, chỉ là có thể.', en: 'There are more ' + C.en + ' marbles, but other colours are there too. More is not certain, only possible.' }
      : { kind: 'other', vi: 'Hộp còn bi màu khác, có lúc lấy ra màu khác. Nên chỉ là có thể.', en: 'Other colours are in the box, so sometimes you get another colour. Only possible.' };
  }
  /** Why the outcome is what it is (shown after a right guess). */
  function reason(box, c) {
    var k = kind(box, c), C = COLORS[c];
    if (k === 'impossible') return { vi: 'Đúng rồi! Hộp không có bi ' + C.vi + ' nên không thể.', en: 'Right! No ' + C.en + ' marbles, so it is impossible.' };
    if (k === 'certain') return { vi: 'Đúng rồi! Hộp chỉ có bi ' + C.vi + ' nên chắc chắn.', en: 'Right! Only ' + C.en + ' marbles, so it is certain.' };
    return { vi: 'Đúng rồi! Có bi ' + C.vi + ' và còn màu khác, nên có thể.', en: 'Right! There are ' + C.en + ' marbles and other colours too, so it is possible.' };
  }

  /* ---------- "Con tự xếp hộp": three jobs ---------- */
  /* each job starts from a box that does NOT do the job yet, so the child must change it */
  var JOBS = [
    { color: 'blue', want: 'certain', start: { red: 2, blue: 1, yellow: 0 } },
    { color: 'yellow', want: 'impossible', start: { red: 2, blue: 1, yellow: 1 } },
    { color: 'red', want: 'possible', start: { red: 3, blue: 0, yellow: 0 } }
  ];
  function jobLabel(job) {
    var C = COLORS[job.color], K = KINDS[job.want];
    return { vi: 'Lấy được bi ' + C.vi + ' là ' + K.vi.toLowerCase(), en: 'Getting ' + C.en + ' is ' + K.en.toLowerCase() };
  }
  function checkJob(box, job) {
    var C = COLORS[job.color], n = count(box, job.color);
    if (!box.length) return { kind: 'empty', vi: 'Hộp đang trống. Bỏ bi vào hộp trước đã.', en: 'The box is empty. Put some marbles in first.' };
    if (job.want === 'certain') {
      if (!n) return { kind: 'none', vi: 'Hộp chưa có bi ' + C.vi + ' nào thì không thể lấy được bi ' + C.vi + '.', en: 'No ' + C.en + ' marbles yet, so getting ' + C.en + ' is impossible.' };
      if (n < box.length) return { kind: 'others', vi: 'Hộp còn bi màu khác. Lấy trúng viên đó thì không ra bi ' + C.vi + '. Bỏ hết bi màu khác ra.', en: 'Other colours are still in the box. Picking one of them is not ' + C.en + '. Take all the other colours out.' };
      return null;
    }
    if (job.want === 'impossible') {
      if (n) return { kind: 'has', vi: 'Còn ' + n + ' bi ' + C.vi + ' trong hộp thì vẫn có thể lấy được. Bỏ hết bi ' + C.vi + ' ra.', en: 'There ' + (n === 1 ? 'is' : 'are') + ' still ' + n + ' ' + C.en + ' in the box, so you may get one. Take all the ' + C.en + ' out.' };
      return null;
    }
    if (!n) return { kind: 'none', vi: 'Hộp chưa có bi ' + C.vi + ' nào thì là không thể. Thêm bi ' + C.vi + ' vào.', en: 'With no ' + C.en + ' marbles it is impossible. Put some ' + C.en + ' in.' };
    if (n === box.length) return { kind: 'only', vi: 'Hộp toàn bi ' + C.vi + ' thì là chắc chắn. Thêm một viên màu khác.', en: 'All ' + C.en + ' is certain. Add a marble of another colour.' };
    return null;
  }

  /** A random marble from the box (put back after each draw). rnd() in [0, 1), Math.random by default. */
  function draw(box, rnd) { if (!box.length) return null; return box[Math.floor((rnd || Math.random)() * box.length) % box.length]; }

  /* ---------- pictures (SVG strings) ---------- */
  function marble(x, y, c, r) {
    var C = COLORS[c]; r = r || 20;
    return '<circle class="marble" data-color="' + c + '" cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + C.fill + '" stroke="' + C.ink + '" stroke-width="2.5"/>' +
      '<circle cx="' + (x - r * 0.3) + '" cy="' + (y - r * 0.3) + '" r="' + Math.round(r * 0.25) + '" fill="#fff" opacity="0.7"/>';
  }
  /** An open box seen from the front, marbles in rows of five from the bottom. o.cx: centre of the box (200);
   *  o.drawn: a colour drawn out, shown to the right of the box with an arrow; o.ring: a colour whose marbles get a ring;
   *  o.cross: a colour shown as a dashed "missing" marble with a red cross beside the box. */
  function boxSvg(box, o) {
    o = o || {};
    if (box.length > MAX) fail('a box holds at most ' + MAX + ' marbles');
    var cx = o.cx == null ? 200 : o.cx, w = 240, x0 = cx - w / 2, top = o.top == null ? 54 : o.top, bottom = top + 124;
    var s = '<path d="M' + x0 + ',' + top + ' V' + bottom + ' H' + (x0 + w) + ' V' + top + '" fill="#fef3c7" stroke="#92400e" stroke-width="5" stroke-linejoin="round"/>';
    box.forEach(function (c, i) {
      var x = x0 + 32 + (i % 5) * 44, y = bottom - 26 - Math.floor(i / 5) * 46;
      s += marble(x, y, c);
      if (o.ring === c) s += '<circle class="ring" cx="' + x + '" cy="' + y + '" r="26" fill="none" stroke="' + INK + '" stroke-width="3.5"/>';
    });
    if (o.cross) {
      var mx = x0 + w + 42, my = top + 70, C = COLORS[o.cross];
      s += '<circle class="missing" data-color="' + o.cross + '" cx="' + mx + '" cy="' + my + '" r="20" fill="' + C.fill + '" opacity="0.45" stroke="' + C.ink + '" stroke-width="2.5" stroke-dasharray="5 4"/>' +
        '<path d="M' + (mx - 24) + ',' + (my - 24) + ' L' + (mx + 24) + ',' + (my + 24) + ' M' + (mx + 24) + ',' + (my - 24) + ' L' + (mx - 24) + ',' + (my + 24) + '" stroke="' + RED + '" stroke-width="6" stroke-linecap="round"/>';
    }
    if (o.drawn) {
      var dx = x0 + w + 46, dy = top + 40;
      s += KL.svg.arrow(x0 + w - 20, top + 40, dx - 28, dy, MUTED) + '<g class="drawn">' + marble(dx, dy, o.drawn, 22) + '</g>';
    }
    return s;
  }
  /** A spinner of equal parts (one colour each), with the pointer at the top, in the middle of the first part (never on a border). Sector angles from KL.svg.onCircle. */
  function spinnerSvg(sectors, o) {
    o = o || {};
    var cx = o.cx == null ? 200 : o.cx, cy = o.cy == null ? 118 : o.cy, r = o.r || 84, n = sectors.length, s = '';
    sectors.forEach(function (c, i) {
      var a0 = (i - 0.5) * 360 / n, a1 = (i + 0.5) * 360 / n,   // the first part is centred under the pointer
      p0 = KL.svg.onCircle(cx, cy, r, a0), p1 = KL.svg.onCircle(cx, cy, r, a1);
      var d = n === 1 ? 'M' + (cx - r) + ',' + cy + ' a' + r + ',' + r + ' 0 1,0 ' + (2 * r) + ',0 a' + r + ',' + r + ' 0 1,0 ' + (-2 * r) + ',0 Z'
        : 'M' + cx + ',' + cy + ' L' + p0.x.toFixed(1) + ',' + p0.y.toFixed(1) + ' A' + r + ',' + r + ' 0 ' + (a1 - a0 > 180 ? 1 : 0) + ',1 ' + p1.x.toFixed(1) + ',' + p1.y.toFixed(1) + ' Z';
      s += '<path class="sector" data-color="' + c + '" d="' + d + '" fill="' + COLORS[c].fill + '" stroke="#fff" stroke-width="3"/>';
    });
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + INK + '" stroke-width="3"/>';
    // the pointer: a dark arrow from the centre to the top
    s += '<path d="M' + cx + ',' + (cy - r + 14) + ' L' + (cx - 10) + ',' + (cy - r + 34) + ' L' + (cx - 4) + ',' + (cy - r + 34) + ' L' + (cx - 4) + ',' + (cy + 8) + ' L' + (cx + 4) + ',' + (cy + 8) + ' L' + (cx + 4) + ',' + (cy - r + 34) + ' L' + (cx + 10) + ',' + (cy - r + 34) + ' Z" fill="' + INK + '"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="9" fill="#fff" stroke="' + INK + '" stroke-width="3"/>';
    return s;
  }
  /** A row of number cards. */
  function cardsSvg(nums, o) {
    o = o || {};
    var w = 66, gap = 16, total = nums.length * w + (nums.length - 1) * gap, x0 = (o.cx == null ? 200 : o.cx) - total / 2, y = o.y == null ? 60 : o.y;
    return nums.map(function (v, i) {
      var x = x0 + i * (w + gap);
      return '<g class="ncard" data-value="' + v + '"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="90" rx="10" fill="#fff" stroke="#7c3aed" stroke-width="4"/>' +
        '<text x="' + (x + w / 2) + '" y="' + (y + 60) + '" text-anchor="middle" font-size="40" font-weight="800" fill="' + INK + '">' + v + '</text></g>';
    }).join('');
  }

  /* ---------- the widget ---------- */
  var BOXES = [
    { id: 'A', box: make({ red: 5 }) },
    { id: 'B', box: make({ red: 3, blue: 2 }) },
    { id: 'C', box: make({ red: 4, blue: 1 }) }
  ];
  var DRAWS_FOR_TASK = 6;

  function marbleBox(host, ctx) {
    var S = KL.svg, h = KL.ui.h, bi = KL.ui.bi;
    KL.ui.addStyle('m3-chance', '.ch-lab .wk-seg{flex-wrap:wrap}.ch-pane[hidden]{display:none}.ch-svg{max-width:440px;margin:0 auto;display:block}' +
      '.ch-row{display:flex;flex-wrap:wrap;gap:.6rem;margin-top:.6rem}.ch-row .wk-btn{min-height:48px;font-size:1rem;flex:1 1 7rem}' +
      '.ch-step{display:flex;align-items:center;gap:.4rem;flex:1 1 9rem}.ch-step .wk-btn{min-width:48px;min-height:48px;font-size:1.3rem;font-weight:800;flex:0 0 auto}' +
      '.ch-step .ch-n{min-width:2rem;text-align:center;font-size:1.3rem;font-weight:800}.ch-dot{display:inline-block;width:1.1rem;height:1.1rem;border-radius:50%;border:2px solid #334155;vertical-align:middle}' +
      '.ch-tally{font-weight:700}');
    var st = { view: 'guess', boxId: 'B', color: 'blue', guess: null, oops: null, guessed: false, draws: [], job: 0, mine: startOf(0), jobsDone: {}, jobMsg: null };
    function startOf(i) { var s0 = JOBS[i].start; return { red: s0.red || 0, blue: s0.blue || 0, yellow: s0.yellow || 0 }; }
    var wrap = h('div.ch-lab');
    host.appendChild(wrap);

    function seg(label, role, options, get, set) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role });
      function draw() {
        KL.ui.clear(box);
        options().forEach(function (o) {
          box.appendChild(h('button', { type: 'button', 'aria-pressed': get() === o.value ? 'true' : 'false', 'data-value': String(o.value),
            onclick: function () { set(o.value); draw(); } }, bi(o.label)));
        });
      }
      draw();
      return { node: h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]), draw: draw };
    }
    function curBox() { return BOXES.filter(function (b) { return b.id === st.boxId; })[0].box; }
    function picture(markup, alt) {
      var svg = S.create(400, 220, { class: 'ch-svg', alt: alt });
      svg.innerHTML = '<rect width="400" height="220" rx="16" fill="#f8fafc"/>' + markup;
      return svg;
    }

    var viewSeg = seg({ vi: 'Chọn chế độ', en: 'Choose a view' }, 'view', function () {
      return [{ value: 'guess', label: { vi: 'Đoán rồi bốc', en: 'Guess, then pick' } }, { value: 'self', label: { vi: 'Con tự xếp hộp', en: 'Fill the box yourself' } }];
    }, function () { return st.view; }, function (v) { st.view = v; show(); });
    wrap.appendChild(h('div.wk-controls', null, [viewSeg.node]));

    /* ---------- "Đoán rồi bốc" ---------- */
    var gPane = h('div.ch-pane', { 'data-role': 'guess-pane' });
    wrap.appendChild(gPane);
    var boxSeg = seg({ vi: 'Hộp', en: 'Box' }, 'box', function () {
      return BOXES.map(function (b) { var d = describe(b.box); return { value: b.id, label: { vi: b.id + ' (' + d.vi + ')', en: b.id + ' (' + d.en + ')' } }; });
    }, function () { return st.boxId; }, function (v) { st.boxId = v; st.guess = null; st.oops = null; st.guessed = false; st.draws = []; drawGuess(); });
    var colorSeg = seg({ vi: 'Không nhìn, lấy 1 viên. Chọn sự kiện', en: 'Without looking, take 1. Choose the event' }, 'color', function () {
      return ORDER.map(function (c) { return { value: c, label: { vi: 'Lấy được bi ' + COLORS[c].vi, en: 'Getting ' + COLORS[c].en } }; });
    }, function () { return st.color; }, function (v) { st.color = v; st.guess = null; st.oops = null; st.guessed = false; st.draws = []; drawGuess(); });
    gPane.appendChild(h('div.wk-controls', null, [boxSeg.node, colorSeg.node]));
    var gSvg = h('div', { 'data-role': 'box-pic' });
    gPane.appendChild(gSvg);
    var guessSeg = seg({ vi: 'Con đoán khả năng này là…', en: 'Your guess: this event is…' }, 'guess', function () {
      return ['certain', 'possible', 'impossible'].map(function (k) { return { value: k, label: KINDS[k] }; });
    }, function () { return st.guess; }, function (v) { pick(v); });
    gPane.appendChild(h('div.wk-controls', null, [guessSeg.node]));
    var gMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    gPane.appendChild(gMsg);
    var drawBtn = h('button.wk-btn', { type: 'button', 'data-role': 'draw', onclick: function () { drawOne(); } }, bi({ vi: 'Bốc thử 1 viên', en: 'Pick one to test' }));
    var clearBtn = h('button.wk-btn', { type: 'button', 'data-role': 'draw-reset', onclick: function () { st.draws = []; drawGuess(); } }, bi({ vi: 'Xoá kết quả bốc', en: 'Clear the picks' }));
    gPane.appendChild(h('div.ch-row', null, [drawBtn, clearBtn]));
    var tally = h('div.wk-readout', { 'data-role': 'tally', 'aria-live': 'polite' });
    gPane.appendChild(tally);

    function pick(g) {
      var box = curBox();
      st.guess = g;
      st.oops = diagnose(box, st.color, g);
      st.guessed = true;   // predict first: the draws count for the task only after a guess on this box
      var k = kind(box, st.color), n = count(box, st.color);
      // task ids 'certain', 'impossible', 'possible'; 'possible' is the "fewer is still possible" case the task asks about
      if (!st.oops && (k !== 'possible' || n < box.length - n)) ctx.done(k);
      drawGuess();
    }
    function drawOne() {
      if (!st.guessed) return;   // predict first, then test
      var box = curBox(), c = draw(box);
      st.draws.push(c);
      drawGuess();
      var colours = ORDER.filter(function (x) { return count(box, x); });
      if (st.guessed && colours.length > 1 && st.draws.length >= DRAWS_FOR_TASK) ctx.done('draw');
    }
    function drawGuess() {
      var box = curBox(), d = describe(box), last = st.draws.length ? st.draws[st.draws.length - 1] : null;
      KL.ui.clear(gSvg).appendChild(picture(boxSvg(box, { cx: 160, drawn: last }), { vi: 'Hộp ' + st.boxId + ' có ' + d.vi + '.', en: 'Box ' + st.boxId + ' holds ' + d.en + ' marbles.' }));
      guessSeg.draw(); boxSeg.draw(); colorSeg.draw();
      KL.ui.clear(gMsg);
      var m = st.guess == null ? { vi: 'Nhìn hộp, đoán trước rồi mới bốc thử.', en: 'Look at the box. Guess first, then test by picking.' }
        : st.oops ? { vi: 'Chưa đúng. ' + st.oops.vi, en: 'Not yet. ' + st.oops.en } : reason(box, st.color);
      gMsg.appendChild(h('div', { 'data-oops': st.oops ? st.oops.kind : null, 'data-right': st.guess && !st.oops ? '1' : null }, bi(m)));
      KL.ui.clear(tally);
      drawBtn.disabled = !st.guessed;
      if (!st.guessed && !st.draws.length) { tally.appendChild(bi({ vi: 'Con đoán trước đã. Đoán xong mới bốc thử được.', en: 'Guess first. Then you can test by picking.' }, 'span')); return; }
      if (!st.draws.length) { tally.appendChild(bi({ vi: 'Chưa bốc lần nào. Mỗi lần bốc xong bỏ viên bi lại vào hộp.', en: 'No picks yet. Each marble goes back in after a pick.' }, 'span')); return; }
      var parts = ORDER.filter(function (c) { return count(box, c) || count(st.draws, c); });
      tally.appendChild(h('div.ch-tally', null, parts.map(function (c) {
        return h('span', { 'data-color': c, style: 'margin-right:1rem' }, [h('span.ch-dot', { style: 'background:' + COLORS[c].fill }), ' ', bi({ vi: COLORS[c].vi + ' ' + count(st.draws, c) + ' lần', en: COLORS[c].en + ' ' + count(st.draws, c) })]);
      })));
      var n = st.draws.length, k = kind(box, st.color), C = COLORS[st.color], hit = count(st.draws, st.color);
      var say = k === 'certain' ? { vi: 'Bốc ' + n + ' lần, lần nào cũng ra bi ' + C.vi + '. Hộp chỉ có màu đó.', en: n + ' picks, ' + C.en + ' every time. The box has only that colour.' }
        : k === 'impossible' ? { vi: 'Bốc ' + n + ' lần, chưa lần nào ra bi ' + C.vi + ', và sẽ không bao giờ ra.', en: n + ' picks and never ' + C.en + '. It will never come out.' }
        : hit && hit < n ? { vi: 'Bốc ' + n + ' lần, có ' + hit + ' lần ra bi ' + C.vi + ', các lần khác ra màu khác. Lúc có, lúc không, nên là có thể.', en: n + ' picks, ' + C.en + ' ' + (hit === 1 ? 'once' : hit + ' times') + ', another colour the other times. Sometimes yes, sometimes no, so it is possible.' }
        : { vi: 'Bốc ' + n + ' lần, ' + (hit ? 'lần nào cũng ra bi ' + C.vi : 'chưa ra bi ' + C.vi) + '. Nhưng hộp vẫn có cả màu khác và bi ' + C.vi + ', nên vẫn chỉ là có thể. Bốc thêm xem.', en: n + ' picks, ' + (hit ? C.en + ' every time' : 'no ' + C.en + ' yet') + '. But the box still holds ' + C.en + ' and other colours, so it is only possible. Pick some more.' };
      tally.appendChild(bi(say, 'p'));
    }

    /* ---------- "Con tự xếp hộp" ---------- */
    var sPane = h('div.ch-pane', { 'data-role': 'self-pane' });
    wrap.appendChild(sPane);
    var jobSeg = seg({ vi: 'Yêu cầu', en: 'Job' }, 'job', function () {
      return JOBS.map(function (j, i) { var l = jobLabel(j); return { value: i, label: { vi: (st.jobsDone[i] ? '✓ ' : '') + l.vi, en: (st.jobsDone[i] ? '✓ ' : '') + l.en } }; });
    }, function () { return st.job; }, function (v) { st.job = v; st.mine = startOf(v); st.jobMsg = null; drawSelf(); });
    sPane.appendChild(h('div.wk-controls', null, [jobSeg.node]));
    var sSvg = h('div', { 'data-role': 'my-box' });
    sPane.appendChild(sSvg);
    var steppers = h('div.ch-row', { 'data-role': 'steppers' });
    sPane.appendChild(steppers);
    var checkBtn = h('button.wk-btn', { type: 'button', 'data-role': 'check-box', onclick: function () { checkMine(); } }, bi({ vi: 'Kiểm tra', en: 'Check' }));
    var emptyBtn = h('button.wk-btn', { type: 'button', 'data-role': 'empty-box', onclick: function () { st.mine = { red: 0, blue: 0, yellow: 0 }; st.jobMsg = null; drawSelf(); } }, bi({ vi: 'Đổ hết bi ra', en: 'Empty the box' }));
    sPane.appendChild(h('div.ch-row', null, [checkBtn, emptyBtn]));
    var sMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'self-msg' });
    sPane.appendChild(sMsg);

    function total() { return st.mine.red + st.mine.blue + st.mine.yellow; }
    function bump(c, d) {
      var v = st.mine[c] + d;
      if (v < 0 || (d > 0 && total() >= MAX)) return;
      st.mine[c] = v; st.jobMsg = null; drawSelf();
    }
    function checkMine() {
      var box = make(st.mine), why = checkJob(box, JOBS[st.job]);
      if (!why) {
        st.jobsDone[st.job] = true;
        var l = jobLabel(JOBS[st.job]);
        st.jobMsg = { ok: true, vi: 'Đúng rồi! ' + l.vi + '.', en: 'Right! ' + l.en + '.' };
        if (JOBS.every(function (j, i) { return st.jobsDone[i]; })) ctx.done('self');
      } else st.jobMsg = { ok: false, kind: why.kind, vi: 'Chưa đúng. ' + why.vi, en: 'Not yet. ' + why.en };
      drawSelf();
    }
    function drawSelf() {
      var box = make(st.mine), d = describe(box);
      KL.ui.clear(sSvg).appendChild(picture(boxSvg(box), box.length ? { vi: 'Hộp của con có ' + d.vi + '.', en: 'Your box holds ' + d.en + ' marbles.' } : { vi: 'Hộp của con đang trống.', en: 'Your box is empty.' }));
      KL.ui.clear(steppers);
      ORDER.forEach(function (c) {
        steppers.appendChild(h('div.ch-step', { 'data-color': c }, [
          h('button.wk-btn', { type: 'button', 'data-role': 'less', 'data-color': c, disabled: st.mine[c] === 0 ? true : null, 'aria-label': KL.i18n.plain({ vi: 'Bớt 1 bi ' + COLORS[c].vi, en: 'One less ' + COLORS[c].en }), onclick: function () { bump(c, -1); } }, '−'),
          h('span.ch-dot', { style: 'background:' + COLORS[c].fill }),
          h('span.ch-n', { 'data-role': 'n', 'data-color': c }, String(st.mine[c])),
          h('button.wk-btn', { type: 'button', 'data-role': 'more', 'data-color': c, disabled: total() >= MAX ? true : null, 'aria-label': KL.i18n.plain({ vi: 'Thêm 1 bi ' + COLORS[c].vi, en: 'One more ' + COLORS[c].en }), onclick: function () { bump(c, 1); } }, '+')
        ]));
      });
      jobSeg.draw();
      KL.ui.clear(sMsg);
      var m = st.jobMsg || { vi: 'Bấm + và − để xếp hộp, rồi bấm “Kiểm tra”.', en: 'Use + and − to fill the box, then press “Check”.' };
      sMsg.appendChild(h('div', { 'data-oops': st.jobMsg && !st.jobMsg.ok ? st.jobMsg.kind : null, 'data-right': st.jobMsg && st.jobMsg.ok ? '1' : null }, bi(m)));
    }

    function show() { gPane.hidden = st.view !== 'guess'; sPane.hidden = st.view !== 'self'; }
    drawGuess(); drawSelf(); show();
    ctx.onLang(function () { drawGuess(); drawSelf(); });
  }

  marbleBox.model = { COLORS: COLORS, ORDER: ORDER, KINDS: KINDS, MAX: MAX, BOXES: BOXES, JOBS: JOBS, DRAWS_FOR_TASK: DRAWS_FOR_TASK,
    count: count, make: make, kind: kind, describe: describe, diagnose: diagnose, reason: reason, jobLabel: jobLabel, checkJob: checkJob, draw: draw,
    boxSvg: boxSvg, spinnerSvg: spinnerSvg, cardsSvg: cardsSvg };
  KL.registerWidget('m3-chance/marble-box', marbleBox);
})(typeof window !== 'undefined' ? window : globalThis);
