/* Widget: p8-bus-wheel/lab — hai trò đoán trước cho bài Vô lăng xe buýt.
 * Trò 1: Tay phải đẩy mấy niutơn? (mẫu giả sử: đẩy ở vành vô lăng 40 N là xoay được).
 * Trò 2: Phần nào làm việc này? (A = vành vô lăng, B = trục lái, C = bộ trợ lực).
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#15803d', BROWN = '#92400e',
    RED = '#dc2626', AMBER = '#d97706', SLATE = '#64748b', LINE = '#334155',
    ORANGE = '#f97316';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (N\.m|N|cm|m|độ|lần|cái|câu)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (N\.m|N|cm|m|deg|degrees?|times?|cases?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function path(d, stroke, sw, fill, extra) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (sw || 2) + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>';
  }
  function rect(x, y, w, hh, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + hh + '" rx="' + (rx || 6) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' + (extra || '') + '/>';
  }
  function dot(x, y, r, fill, stroke, sw) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (sw || 0) + '"/>';
  }

  /* Vô lăng: vòng tròn xám đậm có ba nan và chấm đen trục lái ở tâm */
  function wheel(cx, cy, r, rimCol) {
    var c = rimCol || LINE;
    var r2 = r - 3;
    var s1 = 'M' + cx + ',' + cy + ' L' + cx + ',' + (cy + r2);
    var dx = Math.round(r2 * 0.86), dy = Math.round(r2 * 0.45);
    var s2 = 'M' + cx + ',' + cy + ' L' + (cx - dx) + ',' + (cy - dy);
    var s3 = 'M' + cx + ',' + cy + ' L' + (cx + dx) + ',' + (cy - dy);
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + c + '" stroke-width="6"/>' +
      path(s1 + ' ' + s2 + ' ' + s3, LINE, 3.5) +
      dot(cx, cy, 5.5, INK);
  }
  /* Đoạn xanh dương khoảng cách từ tâm ra điểm đặt lực */
  function arm(x1, y1, x2, y2) {
    return path('M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2, BLUE, 3.2);
  }
  /* Cung mũi tên cam chỉ chiều quay */
  function turnArc(cx, cy, r) {
    var x1 = cx - Math.round(r * 0.7), y1 = cy - Math.round(r * 0.7);
    var x2 = cx + Math.round(r * 0.7), y2 = cy - Math.round(r * 0.7);
    return path('M' + x1 + ',' + y1 + ' A' + r + ',' + r + ' 0 0 1 ' + x2 + ',' + y2, ORANGE, 3) +
      path('M' + (x2 - 8) + ',' + (y2 - 2) + ' L' + x2 + ',' + y2 + ' L' + (x2 - 3) + ',' + (y2 - 9), ORANGE, 3);
  }
  /* Bánh trước nhìn từ trên xuống: hai hình bầu đen */
  function frontWheels(cx, cy, tilt) {
    var a = tilt || 0;
    return '<ellipse cx="' + (cx - 28) + '" cy="' + cy + '" rx="9" ry="20" fill="' + INK + '" transform="rotate(' + a + ' ' + (cx - 28) + ' ' + cy + ')"/>' +
      '<ellipse cx="' + (cx + 28) + '" cy="' + cy + '" rx="9" ry="20" fill="' + INK + '" transform="rotate(' + a + ' ' + (cx + 28) + ' ' + cy + ')"/>' +
      path('M' + (cx - 20) + ',' + cy + ' H' + (cx + 20), SLATE, 3);
  }
  /* Hộp bộ trợ lực điện/dầu */
  function assistBox(x, y, w, hh) {
    return rect(x, y, w, hh, '#dcfce7', GREEN, 2.2, 8) +
      path('M' + (x + 12) + ',' + (y + hh / 2) + ' H' + (x + w - 12), GREEN, 3) +
      dot(x + w / 2, y + hh / 2, 6, '#ffffff', GREEN, 2);
  }

  function frame(left, right, capVi, capEn, col) {
    return card(
      rect(10, 16, 210, 148, '#f8fafc', LINE, 2, 10) + left +
      right +
      lab(200, 198, capVi, capEn, col || BLUE),
      238
    );
  }
  function mystery() {
    return rect(228, 32, 168, 116, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
      same(312, 104, '?', RED, 40);
  }
  function resultBox(vi, en, col, fill) {
    return rect(228, 48, 168, 84, fill || '#eff6ff', col || BLUE, 2.5, 12, ' class="found"') +
      lab(312, 82, vi, en, col || BLUE);
  }

  var NEED = 4;
  var GAMES = [
    {
      name: q('Tay phải đẩy mấy niutơn?', 'How many newtons to turn?'),
      picks: [
        q('Ít hơn 40 N', 'Less than 40 N'),
        q('Gần như vẫn thế', 'About the same'),
        q('Nhiều hơn 40 N', 'More than 40 N')
      ],
      cases: [
        {
          label: q('Đổi màu vỏ bọc', 'New rim cover'),
          answer: 1,
          why: q('Vẫn cỡ 40 N: màu vỏ bọc không đổi bán kính vành hay moment cần xoay.', 'Still about 40 N: cover colour does not change rim radius or needed moment.'),
          before: frame(
            wheel(72, 92, 34, LINE) + S.arrow(114, 92, 134, 92, BLUE, 3) + wheel(174, 92, 34, BLUE),
            mystery(), 'đổi màu vỏ bọc ngoài vành', 'only the rim cover colour', BLUE
          ),
          after: frame(
            wheel(72, 92, 34, LINE) + S.arrow(114, 92, 134, 92, BLUE, 3) + wheel(174, 92, 34, BLUE),
            resultBox('cỡ 40 N', 'about 40 N', BLUE, '#eff6ff'), 'màu vỏ không đổi lực tay', 'cover colour keeps force', BLUE
          )
        },
        {
          label: q('Vô lăng bán kính lớn', 'Larger radius'),
          answer: 0,
          why: q('Ít hơn 40 N (giả sử cỡ 30 N): vành xa trục hơn nên cùng moment cần lực tay nhỏ hơn.', 'Less than 40 N (suppose 30 N): a wider rim needs less hand force for the same moment.'),
          before: frame(
            wheel(66, 94, 28) + S.arrow(102, 94, 118, 94, GREEN, 3) + wheel(166, 94, 42) + arm(166, 94, 208, 94),
            mystery(), 'thay vành bán kính lớn', 'swap in a wider rim', GREEN
          ),
          after: frame(
            wheel(66, 94, 28) + S.arrow(102, 94, 118, 94, GREEN, 3) + wheel(166, 94, 42) + arm(166, 94, 208, 94),
            resultBox('cỡ 30 N', 'about 30 N', GREEN, '#f0fdf4'), 'vành xa trục thì đỡ lực', 'wider rim eases force', GREEN
          )
        },
        {
          label: q('Trợ lực đẩy mạnh hơn', 'Stronger assist'),
          answer: 0,
          why: q('Ít hơn 40 N (giả sử cỡ 25 N): bộ trợ lực gánh thêm phần việc nên tay đẩy nhẹ hơn.', 'Less than 40 N (suppose 25 N): stronger power assist shares more of the turn.'),
          before: frame(
            wheel(80, 92, 34) + assistBox(132, 68, 72, 48) + S.arrow(128, 92, 116, 92, GREEN, 3.5),
            mystery(), 'bộ trợ lực đẩy mạnh hơn', 'power assist pushes harder', GREEN
          ),
          after: frame(
            wheel(80, 92, 34) + assistBox(132, 68, 72, 48) + S.arrow(128, 92, 116, 92, GREEN, 3.5),
            resultBox('cỡ 25 N', 'about 25 N', GREEN, '#f0fdf4'), 'được đẩy phụ nên nhẹ tay', 'extra assist lowers force', GREEN
          )
        },
        {
          label: q('Vô lăng bán kính nhỏ', 'Smaller radius'),
          answer: 2,
          why: q('Nhiều hơn 40 N (giả sử cỡ 55 N): vành gần trục hơn nên phải đẩy mạnh hơn mới đủ moment.', 'More than 40 N (suppose 55 N): a smaller rim needs more hand force for the same moment.'),
          before: frame(
            wheel(72, 94, 40) + S.arrow(118, 94, 136, 94, RED, 3) + wheel(176, 94, 24) + arm(176, 94, 200, 94),
            mystery(), 'thay vành bán kính nhỏ', 'swap in a smaller rim', RED
          ),
          after: frame(
            wheel(72, 94, 40) + S.arrow(118, 94, 136, 94, RED, 3) + wheel(176, 94, 24) + arm(176, 94, 200, 94),
            resultBox('cỡ 55 N', 'about 55 N', RED, '#fef2f2'), 'vành nhỏ cần lực lớn hơn', 'smaller rim needs more', RED
          )
        },
        {
          label: q('Nắm nan gần trục', 'Grip near hub'),
          answer: 2,
          why: q('Nhiều hơn 40 N (giả sử cỡ 70 N): đặt tay gần trục làm khoảng cách ngắn lại nên tốn lực hơn.', 'More than 40 N (suppose 70 N): gripping near the hub shortens the distance so it takes more force.'),
          before: frame(
            wheel(115, 92, 46) + arm(115, 92, 135, 92) + S.arrow(135, 92, 135, 58, RED, 3.5),
            mystery(), 'nắm nan gần tâm quay', 'push on spoke near hub', RED
          ),
          after: frame(
            wheel(115, 92, 46) + arm(115, 92, 135, 92) + S.arrow(135, 92, 135, 58, RED, 3.5),
            resultBox('cỡ 70 N', 'about 70 N', RED, '#fef2f2'), 'gần trục nên cần lực lớn', 'closer grip needs more', RED
          )
        },
        {
          label: q('Đổi tiếng còi xe', 'Change horn'),
          answer: 1,
          why: q('Vẫn cỡ 40 N: tiếng còi xe không liên quan tới lực hay khoảng cách quay vô lăng.', 'Still about 40 N: horn sound does not affect steering force or radius.'),
          before: frame(
            wheel(76, 92, 34) +
            rect(136, 78, 30, 28, '#fef3c7', AMBER, 2, 4) +
            path('M166,80 L194,68 V116 L166,104 Z', AMBER, 2, '#fde68a'),
            mystery(), 'chỉ đổi tiếng còi xe', 'only the horn tone changed', BLUE
          ),
          after: frame(
            wheel(76, 92, 34) +
            rect(136, 78, 30, 28, '#fef3c7', AMBER, 2, 4) +
            path('M166,80 L194,68 V116 L166,104 Z', AMBER, 2, '#fde68a'),
            resultBox('cỡ 40 N', 'about 40 N', BLUE, '#eff6ff'), 'còi xe không đổi lực xoay', 'horn tone changes nothing', BLUE
          )
        }
      ]
    },
    {
      name: q('Phần nào làm việc này?', 'Which part does this job?'),
      picks: [
        q('A · Vành vô lăng', 'A · Wheel rim'),
        q('B · Trục lái', 'B · Steering shaft'),
        q('C · Bộ trợ lực', 'C · Power assist')
      ],
      cases: [
        {
          label: q('Chỗ tay đặt lực', 'Where hands push'),
          answer: 0,
          why: q('Vành vô lăng là chỗ tay đặt lực, nằm xa tâm quay nhất.', 'The wheel rim is where hands push, farthest from the axis.'),
          before: frame(
            wheel(115, 92, 46, BLUE) + arm(115, 92, 161, 92) + S.arrow(161, 92, 161, 52, RED, 3.5),
            mystery(), 'chỗ tay đẩy, xa tâm quay', 'hand push far from axis', BLUE
          ),
          after: frame(
            wheel(115, 92, 46, BLUE) + arm(115, 92, 161, 92) + S.arrow(161, 92, 161, 52, RED, 3.5),
            resultBox('A · Vành', 'A · Rim', BLUE, '#eff6ff'), 'vành nằm ngoài xa tâm', 'outer rim sits farthest', BLUE
          )
        },
        {
          label: q('Điện hay dầu đẩy phụ', 'Motor/oil assist'),
          answer: 2,
          why: q('Bộ trợ lực dùng động cơ điện hay dầu ép để đẩy phụ với tay bác tài.', 'Power assist uses an electric motor or pressurized oil to push with the driver.'),
          before: frame(
            wheel(76, 92, 32) + assistBox(130, 68, 72, 48) + S.arrow(128, 92, 112, 92, GREEN, 3.5),
            mystery(), 'dùng điện hay dầu đẩy phụ', 'motor or oil pushes along', GREEN
          ),
          after: frame(
            wheel(76, 92, 32) + assistBox(130, 68, 72, 48) + S.arrow(128, 92, 112, 92, GREEN, 3.5),
            resultBox('C: Trợ lực', 'C: Assist', GREEN, '#f0fdf4'), 'điện hay dầu đẩy phụ', 'electric or oil assist', GREEN
          )
        },
        {
          label: q('Đẩy thêm lúc chạy chậm', 'More help slow'),
          answer: 2,
          why: q('Bộ trợ lực đẩy thêm nhiều hơn khi xe chạy chậm để dễ xoay đầu xe.', 'Power assist adds more help at low speeds so turning stays light.'),
          before: frame(
            assistBox(42, 68, 66, 48) + S.arrow(114, 92, 146, 92, GREEN, 4) + frontWheels(178, 92, 18),
            mystery(), 'đẩy thêm lúc xe chậm', 'helps extra at low speed', GREEN
          ),
          after: frame(
            assistBox(42, 68, 66, 48) + S.arrow(114, 92, 146, 92, GREEN, 4) + frontWheels(178, 92, 18),
            resultBox('C: Trợ lực', 'C: Assist', GREEN, '#f0fdf4'), 'xe chậm càng cần đẩy phụ', 'stronger assist when slow', GREEN
          )
        },
        {
          label: q('Nằm ngay tâm quay', 'Sits at centre'),
          answer: 1,
          why: q('Trục lái nằm ngay tâm, mọi điểm khác trên vô lăng đều quay quanh nó.', 'The steering shaft sits at the centre; every other point turns around it.'),
          before: frame(
            wheel(115, 92, 44) + dot(115, 92, 9, RED, INK, 2) + turnArc(115, 92, 54),
            mystery(), 'nằm ngay tâm vòng quay', 'at centre, rim turns round', AMBER
          ),
          after: frame(
            wheel(115, 92, 44) + dot(115, 92, 9, RED, INK, 2) + turnArc(115, 92, 54),
            resultBox('B · Trục', 'B · Shaft', AMBER, '#fff7ed'), 'trục lái ở tâm vòng quay', 'shaft is the turning axis', AMBER
          )
        },
        {
          label: q('Đưa quay xuống bánh răng', 'Drives lower gear'),
          answer: 1,
          why: q('Trục lái nối vô lăng xuống dưới để đưa chuyển động quay tới bánh răng.', 'The steering shaft carries the wheel’s rotation down to the gears below.'),
          before: frame(
            path('M76,42 H154', LINE, 5) + path('M115,42 V120', SLATE, 6) +
            dot(115, 134, 16, '#e2e8f0', LINE, 2.5) + S.arrow(136, 62, 136, 108, ORANGE, 3),
            mystery(), 'truyền quay xuống hộp lái', 'carries spin to lower gear', AMBER
          ),
          after: frame(
            path('M76,42 H154', LINE, 5) + path('M115,42 V120', SLATE, 6) +
            dot(115, 134, 16, '#e2e8f0', LINE, 2.5) + S.arrow(136, 62, 136, 108, ORANGE, 3),
            resultBox('B · Trục', 'B · Shaft', AMBER, '#fff7ed'), 'trục nối xuống hộp lái', 'shaft links wheel to gears', AMBER
          )
        },
        {
          label: q('Càng rộng càng nhẹ tay', 'Wider means easier'),
          answer: 0,
          why: q('Vành vô lăng làm càng rộng thì tay đặt càng xa trục, càng đỡ tốn lực.', 'A wider wheel rim places the hands farther from the axis, cutting needed force.'),
          before: frame(
            wheel(70, 94, 26) + wheel(158, 94, 42, BLUE) + arm(158, 94, 200, 94),
            mystery(), 'làm càng rộng càng đỡ lực', 'wider makes turning lighter', BLUE
          ),
          after: frame(
            wheel(70, 94, 26) + wheel(158, 94, 42, BLUE) + arm(158, 94, 200, 94),
            resultBox('A · Vành', 'A · Rim', BLUE, '#eff6ff'), 'vành rộng tăng khoảng d', 'wider rim boosts distance d', BLUE
          )
        }
      ]
    }
  ];

  function marks(done, lock, n) {
    var out = [];
    for (var i = 0; i < n; i++) out.push(done[i] ? 'done' : lock[i] ? 'lock' : 'open');
    return out;
  }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    var st = {
      mode: 0, idx: [0, 0], seen: [{}, {}], done: [{}, {}], lock: [{}, {}],
      note: [null, null], taskDone: [false, false]
    };
    var TASK_IDS = ['p8lv-t1', 'p8lv-t2'];

    var modeRow = h('div.wk-seg', { 'data-role': 'mode' });
    var caseRow = h('div.wk-seg', { 'data-role': 'case' });
    var pickRow = h('div.wk-seg', { 'data-role': 'pick' });
    var pic = h('div', { 'data-role': 'picture' });
    var msg = h('p.wk-msg', { 'data-role': 'msg' });

    var modeBtns = GAMES.map(function (g, i) {
      var b = h('button', { type: 'button', 'data-value': String(i) },
        [h('span.vi', null, [g.name.vi]), h('span.en', null, [g.name.en])]);
      b.addEventListener('click', function () { st.mode = i; render(); });
      modeRow.appendChild(b);
      return b;
    });

    var caseBtns = GAMES[0].cases.map(function (_, i) {
      var b = h('button', { type: 'button', 'data-value': String(i) },
        [h('span.vi', null, ['']), h('span.en', null, [''])]);
      b.addEventListener('click', function () {
        st.idx[st.mode] = i;
        st.note[st.mode] = null;
        render();
      });
      caseRow.appendChild(b);
      return b;
    });

    var pickBtns = GAMES[0].picks.map(function (_, i) {
      var b = h('button', { type: 'button', 'data-value': String(i) },
        [h('span.vi', null, ['']), h('span.en', null, [''])]);
      b.addEventListener('click', function () { onPick(i); });
      pickRow.appendChild(b);
      return b;
    });

    function onPick(p) {
      var m = st.mode, g = GAMES[m], id = st.idx[m], c = g.cases[id];
      var done = st.done[m], lock = st.lock[m], seen = st.seen[m];
      if (done[id]) {
        st.note[m] = q('Câu này đã tính xong. Con chọn câu khác.', 'This case is already counted. Pick another case.');
        render();
        return;
      }
      if (lock[id]) {
        st.note[m] = q('Câu này đã hiện kết quả nên đang khoá; con làm một câu khác rồi quay lại.', 'This case already showed the result and is locked; try another case first.');
        render();
        return;
      }
      seen[id] = true;
      var unlocked = false;
      if (p === c.answer) {
        Object.keys(lock).forEach(function (k) {
          if (String(k) !== String(id) && lock[k]) {
            delete lock[k];
            delete seen[k];
            unlocked = true;
          }
        });
        done[id] = true;
        var cnt = Object.keys(done).length;
        if (cnt >= NEED && !st.taskDone[m]) {
          st.taskDone[m] = true;
          if (ctx && ctx.done) ctx.done(TASK_IDS[m]);
          else if (ctx && ctx.completeTask) ctx.completeTask(TASK_IDS[m]);
        }
        st.note[m] = q(
          'Khớp ngay lần đầu (' + cnt + '/' + NEED + '): ' + c.why.vi + (unlocked ? ' Câu khoá trước đã mở lại.' : ''),
          'First-try match (' + cnt + '/' + NEED + '): ' + c.why.en + (unlocked ? ' Earlier locked case reopened.' : '')
        );
      } else {
        lock[id] = true;
        var openCount = g.cases.filter(function (_, k) { return !done[k] && !lock[k]; }).length;
        if (openCount === 0) {
          g.cases.forEach(function (_, k) { if (lock[k]) { delete lock[k]; delete seen[k]; } });
          seen[id] = true;
          st.note[m] = q(
            'Chưa khớp: ' + c.why.vi + ' Các câu khoá đã mở lại, con bấm thử tiếp.',
            'Not a match: ' + c.why.en + ' Locked cases reopened—try again.'
          );
        } else {
          st.note[m] = q(
            'Chưa khớp: ' + c.why.vi + ' Câu này tạm khoá; làm câu khác rồi quay lại.',
            'Not a match: ' + c.why.en + ' Case locked; try another then return.'
          );
        }
      }
      render();
    }

    function render() {
      var m = st.mode, g = GAMES[m], id = st.idx[m], c = g.cases[id];
      var mk = marks(st.done[m], st.lock[m], g.cases.length);
      modeBtns.forEach(function (b, i) { b.setAttribute('aria-pressed', i === m ? 'true' : 'false'); });
      caseBtns.forEach(function (b, i) {
        b.children[0].textContent = (i + 1) + '. ' + g.cases[i].label.vi;
        b.children[1].textContent = (i + 1) + '. ' + g.cases[i].label.en;
        b.setAttribute('aria-pressed', i === id ? 'true' : 'false');
        b.setAttribute('data-mark', mk[i]);
      });
      pickBtns.forEach(function (b, i) {
        b.children[0].textContent = g.picks[i].vi;
        b.children[1].textContent = g.picks[i].en;
      });
      var showAfter = !!st.seen[m][id];
      pic.innerHTML = showAfter ? c.after : c.before;
      var note = st.note[m] || q('Đoán trước bằng 1 trong 3 nút bên dưới rồi mới thấy kết quả.', 'Guess using one of the 3 buttons below to reveal the result.');
      clear(msg).appendChild(bi(note));
    }

    container.appendChild(modeRow);
    container.appendChild(caseRow);
    container.appendChild(pic);
    container.appendChild(pickRow);
    container.appendChild(msg);
    render();
  }

  mount.model = {
    marks: marks,
    GAMES: GAMES,
    NEED: NEED,
    draw: { path: path, rect: rect, dot: dot, wheel: wheel, arm: arm, turnArc: turnArc, frontWheels: frontWheels, assistBox: assistBox }
  };
  KL.registerWidget('p8-bus-wheel/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
