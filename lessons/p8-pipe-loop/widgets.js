/* Widget for p8-pipe-loop: (1) change one thing on an assumed 100 m steel pipe warmed from
 * 20 C to 120 C and predict whether it lengthens less, about the same, or more;
 * (2) look at a highlighted pipe part (top-down view) and pick its job A, B, or C.
 * Every guess comes before its result; only the first guess of each case counts.
 * Game 1 answer sequence: [1, 0, 0, 2, 2, 1]. Game 2 answer sequence: [0, 2, 2, 1, 1, 0]. NEED = 4.
 * Pure SVG string drawing helpers are exposed on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mm|cm|m²|m|°C|N|phút|câu|lần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (mm|cm|m²|m|°C|N|min|sentences|times)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }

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

  /* ---------- pure SVG string drawing helpers (top-down pipe style) ---------- */
  var INK = '#0f172a', LINE = '#334155', PIPE = '#cbd5e1',
    BLUE = '#1d4ed8', ROLLER = '#3b82f6', RED = '#dc2626',
    ORANGE = '#ea580c', GREEN = '#15803d', COPPER = '#fdba74', COPPER_EDGE = '#9a3412';

  function r1(n) { return Math.round(n * 10) / 10; }
  function path(d, stroke, w, more) {
    return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>';
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + (extra || '') + '/>';
  }
  function dot(x, y, r, fill, stroke, extra) {
    var sw = extra && extra.indexOf('stroke-width=') >= 0 ? '' : ' stroke-width="2"';
    return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '"' + sw : '') + (extra || '') + '/>';
  }
  function anchor(x, y, h) {
    var hh = h || 38;
    return rect(x, y, 22, hh, '#475569', INK, 2, 4) +
      dot(x + 11, y + 9, 3, '#e2e8f0', null) +
      dot(x + 11, y + hh - 9, 3, '#e2e8f0', null);
  }
  function roller(x, y) {
    return dot(x, y, 9, ROLLER, BLUE, ' stroke-width="2.2"');
  }
  function heat(x, y) {
    return path('M' + r1(x) + ',' + r1(y) + ' Q' + r1(x + 4) + ',' + r1(y - 6) + ' ' + r1(x + 8) + ',' + r1(y) + ' Q' + r1(x + 12) + ',' + r1(y + 6) + ' ' + r1(x + 16) + ',' + r1(y), RED, 2.4, ' stroke-linecap="round"');
  }
  function pipePath(d, fill, edge, w) {
    var ow = w || 20, iw = ow - 6;
    return path(d, edge || LINE, ow, ' stroke-linejoin="round"') +
      path(d, fill || PIPE, iw, ' stroke-linejoin="round"');
  }

  /* ---------- Game 1: Does the pipe lengthen less or more? Answers: [1, 0, 0, 2, 2, 1] ---------- */
  var EXP_OPTS = [
    q('Ít hơn', 'Less'),
    q('Gần như vẫn thế', 'About the same'),
    q('Nhiều hơn', 'More')
  ];
  var EXP_RES = [
    q('dài thêm ít hơn', 'lengthens less'),
    q('gần như vẫn thế', 'about the same'),
    q('dài thêm nhiều hơn', 'lengthens more')
  ];
  var EXPAND = [
    {
      id: 'e1', game: 'expand', kind: 'paint', answer: 1, opts: EXP_OPTS,
      tag: q('sơn lớp bọc màu khác', 'paint jacket another colour'),
      ask: q('So với ống thép mẫu giả sử dài 100 m, lắp ở 20 °C, chạy nước 120 °C: người ta sơn lớp bọc ngoài sang màu khác. Ống dài thêm thế nào?',
        'Compared with an assumed 100 m steel pipe installed at 20 °C running at 120 °C: the outer jacket is painted another colour. How does lengthening change?'),
      why: q('Màu sơn lớp bọc ngoài không làm đổi chất thép hay nhiệt độ nước bên trong, nên ống dài thêm gần như vẫn thế.',
        'Outer jacket colour does not change the steel metal or water temperature inside, so lengthening stays about the same.')
    },
    {
      id: 'e2', game: 'expand', kind: 'short50', answer: 0, opts: EXP_OPTS,
      tag: q('ống chỉ dài 50 m', 'pipe only 50 m long'),
      ask: q('Giữ nguyên ống thép và mức nóng 120 °C như mẫu, nhưng đoạn ống giữa hai chân neo chỉ dài 50 m. Ống dài thêm thế nào?',
        'Keep the same steel pipe and 120 °C warming, but the run between anchors is only 50 m long. How does lengthening change?'),
      why: q('Mỗi mét thép nở như cũ nhưng ống chỉ dài bằng một nửa, nên tổng phần dài thêm giảm một nửa, ít hơn hẳn.',
        'Each metre expands the same, so halving the run to 50 m halves the total lengthening.')
    },
    {
      id: 'e3', game: 'expand', kind: 'warm60', answer: 0, opts: EXP_OPTS,
      tag: q('nước chỉ ấm 60 °C', 'water only at 60 °C'),
      ask: q('Vẫn ống thép dài 100 m lắp ở 20 °C, nhưng nước chạy bên trong chỉ ấm 60 °C thay vì 120 °C. Ống dài thêm thế nào?',
        'Still a 100 m steel pipe installed at 20 °C, but the water inside is only 60 °C instead of 120 °C. How does lengthening change?'),
      why: q('Nhiệt độ chỉ tăng 40 °C thay vì 100 °C nên thành thép nở vì nhiệt ít hơn, ống dài thêm ít hơn.',
        'Temperature rises by only 40 °C instead of 100 °C, so the steel expands less.')
    },
    {
      id: 'e4', game: 'expand', kind: 'steam180', answer: 2, opts: EXP_OPTS,
      tag: q('hơi nóng tới 180 °C', 'hot steam at 180 °C'),
      ask: q('Vẫn ống thép dài 100 m lắp ở 20 °C, nhưng bên trong chạy hơi nóng tới 180 °C. Ống dài thêm thế nào?',
        'Still a 100 m steel pipe installed at 20 °C, now carrying hot steam at 180 °C. How does lengthening change?'),
      why: q('Nhiệt độ tăng tới 160 °C làm thành thép nở mạnh hơn hẳn, nên ống dài thêm nhiều hơn.',
        'A 160 °C temperature rise makes the steel expand further, so the pipe lengthens more.')
    },
    {
      id: 'e5', game: 'expand', kind: 'copper', answer: 2, opts: EXP_OPTS,
      tag: q('đổi sang ống đồng 100 m', 'switch to 100 m copper'),
      ask: q('Thay ống thép mẫu bằng ống đồng dài y vậy (100 m), cùng lắp ở 20 °C và chạy nước 120 °C. Ống dài thêm thế nào?',
        'Replace the steel pipe with an equal 100 m copper pipe, same 20 °C install and 120 °C water. How does lengthening change?'),
      why: q('Cùng chiều dài và mức tăng nhiệt, đồng nở vì nhiệt nhiều hơn thép nên ống đồng dài thêm nhiều hơn.',
        'For the same length and warming, copper expands more than steel, so the copper pipe lengthens more.')
    },
    {
      id: 'e6', game: 'expand', kind: 'label', answer: 1, opts: EXP_OPTS,
      tag: q('dán thêm bảng tên ống', 'stick a name tag on pipe'),
      ask: q('Dán thêm một bảng tên nhỏ bên ngoài lớp bọc của ống thép mẫu, giữ nguyên 100 m và 120 °C. Ống dài thêm thế nào?',
        'Stick a small name label onto the outer jacket of the 100 m steel pipe at 120 °C. How does lengthening change?'),
      why: q('Bảng tên bên ngoài không làm đổi chất liệu hay độ nóng của ống thép, nên phần dài thêm gần như vẫn thế.',
        'An outside label changes neither the pipe metal nor its temperature, so lengthening stays about the same.')
    }
  ];

  /* ---------- Game 2: What job does this part do? Answers: [0, 2, 2, 1, 1, 0] ---------- */
  var PART_OPTS = [
    q('A. Giữ chặt một chỗ', 'A. Hold one spot fixed'),
    q('B. Cho ống trượt', 'B. Let the pipe slide'),
    q('C. Gập thêm để nhận phần dài ra', 'C. Bend to take added length')
  ];
  var PARTS = [
    {
      id: 'p1', game: 'part', kind: 'anchor', answer: 0, opts: PART_OPTS,
      tag: q('chân neo bắt bu lông', 'bolted pipe anchor'),
      resTag: q('A. giữ chặt một chỗ', 'A. holds one spot fixed'),
      ask: q('Nhìn hình từ trên xuống: chân neo bắt bu lông ôm chặt ống thép tại một điểm. Bộ phận này lo việc gì?',
        'Top-down view: a bolted anchor clamps the steel pipe tightly at one spot. What job does it do?'),
      why: q('Chân neo giữ chặt ống tại một chỗ cố định để phần ống dài thêm chỉ đẩy về phía khúc chữ U.',
        'The anchor fixes one spot so the expanding pipe pushes cleanly toward the U-loop.')
    },
    {
      id: 'p2', game: 'part', kind: 'uloop', answer: 2, opts: PART_OPTS,
      tag: q('khúc ống uốn chữ U', 'U-shaped pipe loop'),
      resTag: q('C. gập nhận phần dài ra', 'C. bends for added length'),
      ask: q('Nhìn hình từ trên xuống: đoạn ống đang thẳng bỗng uốn vòng thành khúc chữ U. Bộ phận này lo việc gì?',
        'Top-down view: a straight pipe detours into a U-shaped loop. What job does this part do?'),
      why: q('Khi hai đoạn thẳng dài thêm, hai cẳng chữ U khép sát lại đôi chút để nhận hết phần dài ra.',
        'As straight runs lengthen, the two U-arms close slightly to absorb the extra length.')
    },
    {
      id: 'p3', game: 'part', kind: 'lcorner', answer: 2, opts: PART_OPTS,
      tag: q('góc ống quẹo chữ L', 'L-shaped pipe corner'),
      resTag: q('C. gập nhận phần dài ra', 'C. bends for added length'),
      ask: q('Nhìn hình từ trên xuống: góc ống quẹo hình chữ L có một cẳng dài để trống hai bên. Bộ phận này lo việc gì?',
        'Top-down view: an L-shaped pipe corner has one long leg with open space on both sides. What job does it do?'),
      why: q('Góc quẹo chữ L có cẳng trống hai bên cũng gập nhẹ khi đoạn ống thẳng đẩy tới, nhận phần dài thêm.',
        'An L-corner with open space bends slightly when the straight run pushes in, taking up added length.')
    },
    {
      id: 'p4', game: 'part', kind: 'roller', answer: 1, opts: PART_OPTS,
      tag: q('con lăn tròn dưới bụng ống', 'round roller under pipe'),
      resTag: q('B. đỡ cho ống trượt', 'B. lets the pipe slide'),
      ask: q('Nhìn hình: các con lăn tròn đặt ngay dưới bụng ống thép dọc đoạn thẳng. Bộ phận này lo việc gì?',
        'View: round rollers sit right under the straight steel pipe. What job do they do?'),
      why: q('Con lăn tròn đỡ sức nặng ống mà vẫn để ống trượt nhẹ về phía chữ U khi nóng lên hay nguội đi.',
        'Round rollers support pipe weight while letting the pipe slide smoothly toward the loop.')
    },
    {
      id: 'p5', game: 'part', kind: 'guide', answer: 1, opts: PART_OPTS,
      tag: q('máng thép trơn không bắt vít', 'unbolted smooth steel guide'),
      resTag: q('B. đỡ cho ống trượt', 'B. lets the pipe slide'),
      ask: q('Nhìn hình: ống nằm tựa lên máng thép trơn và không bắt vít giữ chặt. Bộ phận này lo việc gì?',
        'View: the pipe rests on a smooth steel guide with no bolts locking it down. What job does it do?'),
      why: q('Máng trơn không bắt vít giúp ống nằm ngay hàng mà vẫn trượt dọc dễ dàng khi dài ra hay co lại.',
        'An unbolted smooth guide keeps the pipe aligned while letting it slide lengthwise as it heats or cools.')
    },
    {
      id: 'p6', game: 'part', kind: 'concrete', answer: 0, opts: PART_OPTS,
      tag: q('cục bê tông ôm sát lò', 'concrete block by boiler'),
      resTag: q('A. giữ chặt một chỗ', 'A. holds one spot fixed'),
      ask: q('Nhìn hình: cục bê tông lớn đúc ôm chặt lấy đầu ống ngay sát bên lò hơi. Bộ phận này lo việc gì?',
        'View: a solid concrete block clamps the pipe tightly right next to the boiler. What job does it do?'),
      why: q('Cục bê tông giữ cố định đầu ống sát lò để lực đẩy không rung hỏng lò mà hướng về khúc chữ U.',
        'The concrete block fixes the boiler end so expansion pushes safely toward the U-loop.')
    }
  ];

  var GAMES = [
    {
      id: 'expand', task: 'p8vt-t1',
      name: q('Ống dài thêm ít hơn hay nhiều hơn?', 'Does the pipe lengthen less or more?'),
      rule: q('Mỗi ca đổi một điều so với ống thép mẫu giả sử (dài 100 m, lắp ở 20 °C, chạy nước 120 °C). Con đoán ống dài thêm thế nào.',
        'Each case changes one thing from an assumed 100 m steel pipe (installed at 20 °C, running at 120 °C). Predict how lengthening changes.'),
      cases: EXPAND
    },
    {
      id: 'part', task: 'p8vt-t2',
      name: q('Bộ phận này lo việc gì?', 'What job does this part do?'),
      rule: q('Xem bộ phận trên đường ống nước nóng rồi chọn đúng công việc A, B hay C.',
        'Look at the highlighted pipeline part and pick its right job A, B, or C.'),
      cases: PARTS
    }
  ];

  var NEED = 4;

  function expBadge(ans) {
    var col = ans === 0 ? BLUE : ans === 1 ? GREEN : RED;
    var bg = ans === 0 ? '#dbeafe' : ans === 1 ? '#dcfce7' : '#fee2e2';
    var s = rect(326, 82, 60, 58, bg, col, 2.5, 10, ' class="badge" data-ans="' + ans + '"');
    if (ans === 0) s += KL.svg.arrow(356, 94, 356, 128, BLUE, 4.5);
    else if (ans === 1) s += path('M341,106 H371 M341,116 H371', GREEN, 4, ' stroke-linecap="round"');
    else s += KL.svg.arrow(356, 128, 356, 94, RED, 4.5);
    return s;
  }

  function draw(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (c.game === 'expand') {
      /* Top reference bar: 100 m steel at 120 C */
      s += KL.svg.t(200, 24, 'Mẫu 100 m · 120 °C', 'Base 100 m · 120 °C', { size: 22, weight: 700, fill: LINE });
      s += rect(34, 70, 210, 20, PIPE, LINE, 2.4, 4);
      s += anchor(20, 62, 36);
      if (done) s += KL.svg.arrow(248, 80, 294, 80, ORANGE, 4);

      /* Bottom modified pipe */
      var pFill = c.kind === 'copper' ? COPPER : (c.kind === 'paint' ? '#bae6fd' : PIPE);
      var pEdge = c.kind === 'copper' ? COPPER_EDGE : LINE;
      var pW = c.kind === 'short50' ? 105 : 210;
      s += rect(34, 136, pW, 20, pFill, pEdge, 2.4, 4, ' data-len="' + pW + '"');
      s += anchor(20, 128, 36);
      if (c.kind === 'steam180') s += heat(88, 122) + heat(156, 122);
      else if (c.kind === 'warm60') s += heat(118, 122);
      else if (c.kind === 'label') s += rect(108, 138, 56, 16, '#fef08a', '#854d0e', 1.8, 3);

      if (!done) {
        s += KL.svg.t(356, 120, '?', '?', { size: 36, weight: 800, fill: RED });
        s += KL.svg.t(200, 218, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: BLUE });
      } else {
        var arrowLen = c.answer === 0 ? 24 : (c.answer === 2 ? 72 : 46);
        var resCol = c.answer === 0 ? BLUE : c.answer === 1 ? GREEN : RED;
        s += KL.svg.arrow(34 + pW + 4, 146, 34 + pW + 4 + arrowLen, 146, ORANGE, 4.4);
        s += '<g class="found" data-ans="' + c.answer + '">' + expBadge(c.answer) + '</g>';
        s += KL.svg.t(200, 218, EXP_RES[c.answer].vi, EXP_RES[c.answer].en, { size: 22, weight: 800, fill: resCol });
      }
      return s;
    }

    /* Game 2: pipeline part */
    if (c.kind === 'anchor') {
      s += rect(28, 108, 260, 22, PIPE, LINE, 2.4, 4);
      s += rect(132, 86, 52, 66, '#475569', INK, 3, 6);
      s += dot(146, 98, 4.5, '#e2e8f0', null) + dot(170, 98, 4.5, '#e2e8f0', null);
      s += dot(146, 140, 4.5, '#e2e8f0', null) + dot(170, 140, 4.5, '#e2e8f0', null);
    } else if (c.kind === 'uloop') {
      s += pipePath('M28,144 H110 V66 H210 V144 H292', PIPE, LINE, 20);
      if (done) {
        s += KL.svg.arrow(52, 144, 96, 144, ORANGE, 4);
        s += KL.svg.arrow(268, 144, 224, 144, ORANGE, 4);
      }
    } else if (c.kind === 'lcorner') {
      s += pipePath('M34,152 H198 V58', PIPE, LINE, 20);
      s += rect(224, 72, 66, 52, '#ffffff', '#94a3b8', 2, 8, ' stroke-dasharray="5 4"');
      if (done) s += KL.svg.arrow(78, 152, 140, 152, ORANGE, 4);
    } else if (c.kind === 'roller') {
      s += rect(28, 96, 260, 22, PIPE, LINE, 2.4, 4);
      s += roller(114, 130) + roller(204, 130);
      s += path('M64,144 H254', '#64748b', 3.5);
      if (done) s += KL.svg.arrow(120, 78, 198, 78, ORANGE, 4);
    } else if (c.kind === 'guide') {
      s += rect(92, 120, 132, 18, '#93c5fd', BLUE, 2.4, 4);
      s += rect(28, 96, 260, 22, PIPE, LINE, 2.4, 4);
      if (done) s += KL.svg.arrow(120, 78, 198, 78, ORANGE, 4);
    } else {
      /* concrete block by boiler */
      s += rect(22, 72, 74, 88, '#fed7aa', ORANGE, 2.4, 8);
      s += KL.svg.t(59, 124, 'Lò', 'Box', { size: 22, weight: 700, fill: COPPER_EDGE });
      s += rect(96, 106, 194, 22, PIPE, LINE, 2.4, 4);
      s += rect(108, 86, 46, 62, '#64748b', INK, 3, 4);
    }

    if (!done) {
      s += KL.svg.t(351, 122, '?', '?', { size: 36, weight: 800, fill: RED });
      s += KL.svg.t(200, 218, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: BLUE });
    } else {
      var letter = 'ABC'[c.answer];
      s += '<g class="found" data-ans="' + c.answer + '">' +
        rect(316, 80, 70, 66, '#dcfce7', '#16a34a', 3, 12) +
        KL.svg.t(351, 122, letter, letter, { size: 30, weight: 800, fill: GREEN }) +
        '</g>';
      s += KL.svg.t(200, 218, c.resTag.vi, c.resTag.en, { size: 22, weight: 800, fill: GREEN });
    }
    return s;
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p8-pipe-loop-w', '.p8vt .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8vt .wk-seg{flex-wrap:wrap}.p8vt .wk-seg button{min-height:46px;min-width:48px}.p8vt .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8vt'), redraw = [];
    container.appendChild(wrap);

    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) {
        return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) };
      });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v), key = o.label.vi + '|' + o.label.en;
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== key) { clear(b.el).appendChild(bi(o.label)); b.was = key; }
        });
      });
      return h('div.wk-group', null, [
        h('span.wk-label', null, [bi(label)]),
        h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))
      ]);
    }

    var pic = KL.svg.create(400, 256, {
      alt: q('Hình đường ống nước nóng nhìn từ trên xuống cho câu đang chọn. Kết quả chỉ hiện sau khi con đoán.',
        'Top-down hot-water pipe diagram for the chosen case. The result shows only after the guess.')
    });
    pic.setAttribute('data-role', 'picture');
    var rule = h('div.wk-readout', { 'data-role': 'rule' });
    var say = h('div.wk-readout', { 'data-role': 'ask' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1],
      function (i) { return { pressed: st.game === i, label: GAMES[i].name }; },
      function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Câu số', 'Case'), [0, 1, 2, 3, 4, 5], function (i) {
      var b = book[st.game], id = GAMES[st.game].cases[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '';
      var t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
      return { pressed: st.at[st.game] === i, mark: m, label: q(t, t) };
    }, function (i) {
      var g = st.game, id = GAMES[g].cases[i].id;
      st.at[g] = i;
      st.shown[g] = book[g].ok[id] || book[g].lock[id] ? { id: id, old: true } : null;
    }));
    wrap.appendChild(rule);
    wrap.appendChild(say);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) {
      var s = st.shown[st.game];
      return { pressed: !!s && s.pick === i, label: now().opts[i] };
    }, function (i) {
      var g = st.game, c = now();
      if (st.shown[g]) { st.shown[g].late = true; return; }
      var right = i === c.answer;
      st.shown[g] = { id: c.id, pick: i, right: right, res: book[g].guess(c.id, right) };
      if (book[g].count() >= NEED) ctx.done(GAMES[g].task);
    }));
    wrap.appendChild(msg);

    function note() {
      var g = st.game, s = st.shown[g], n = book[g].count(), c = now();
      if (!s) return q('Đã đúng ' + n + ' trên ' + NEED + ' câu cần có.', 'Right so far: ' + n + ' of the ' + NEED + ' you need.');
      if (s.late) return q('Câu này đã hiện kết quả. Con chọn một câu khác nhé.', 'This one already shows its result. Pick another one.');
      if (s.old) return book[g].ok[s.id]
        ? join(q('Câu này con đã đoán đúng. ', 'You got this one right. '), c.why)
        : join(c.why, AGAIN);
      return join(join(s.right ? q('Đúng. ', 'Right. ') : q('Chưa đúng. ', 'Not yet. '), c.why),
        s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
    }

    function render() {
      redraw.forEach(function (f) { f(); });
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(now().ask));
      pic.innerHTML = draw(now(), !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, EXPAND: EXPAND, PARTS: PARTS, GAMES: GAMES, NEED: NEED,
    draw: {
      r1: r1, path: path, rect: rect, dot: dot,
      anchor: anchor, roller: roller, heat: heat, pipePath: pipePath
    }
  };
  KL.registerWidget('p8-pipe-loop/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
