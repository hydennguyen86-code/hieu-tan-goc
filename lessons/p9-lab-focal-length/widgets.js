/* Widget for p9-lab-focal-length: (1) predict where the image forms on a bench with equal distances, (2) measure the focal
 * length of an unmarked lens, (3) check a table of three trials. Every image place, size, ray and blur is worked out from
 * 1/f = 1/d + 1/d'. Only the first guess of each case counts. */
(function (root) {
  'use strict';
  var KL = root.KL;
  var TRUE_F = 100;   // mm, the sample lens of the first version (kept for focal())

  function focal(d, d2) {
    var dNum = Number(d), d2Num = Number(d2);
    if (!(dNum > 0) || !(d2Num > 0)) return { f: 0, symF: 0, sharpD2: Infinity, blur: 1, isSharp: false, isSymmetrical: false, magnification: 0 };
    var sharpD2 = dNum > TRUE_F ? (dNum * TRUE_F) / (dNum - TRUE_F) : Infinity;
    var diff = isFinite(sharpD2) ? Math.abs(d2Num - sharpD2) : 999, isSharp = diff <= 6;
    return {
      f: Math.round(dNum * d2Num / (dNum + d2Num) * 10) / 10,
      symF: Math.round((dNum + d2Num) / 4 * 10) / 10,
      sharpD2: isFinite(sharpD2) ? Math.round(sharpD2 * 10) / 10 : Infinity,
      blur: Math.round(Math.min(1, diff / 45) * 100) / 100,
      isSharp: isSharp,
      isSymmetrical: isSharp && Math.abs(dNum - d2Num) <= 10,
      magnification: isFinite(sharpD2) ? Math.round(sharpD2 / dNum * 100) / 100 : 0
    };
  }
  function meanFocal(trials) {
    if (!trials || !trials.length) return { count: 0, meanD: 0, meanD2: 0, meanF: 0 };
    var a = 0, b = 0, n = trials.length;
    trials.forEach(function (t) { a += Number(t.d); b += Number(t.d2); });
    return { count: n, meanD: Math.round(a / n * 10) / 10, meanD2: Math.round(b / n * 10) / 10, meanF: Math.round((a / n + b / n) / 4 * 10) / 10 };
  }
  /** Distance from the lens to the real image, 1/f = 1/d + 1/d'. */
  function imageAt(d, f) { return d * f / (d - f); }
  /** How far the light of one object point is spread on a screen at distance s, as a part of the lens radius. */
  function spread(d, f, s) { return Math.abs(1 - s * (1 / f - 1 / d)); }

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

  /* Part 1: object and screen both d mm from the lens. B = in front of the screen, O = on it, A = behind it. */
  var MEET = [
    { id: 'm1', f: 60, d: 150, order: 'OBA' }, { id: 'm2', f: 72, d: 120, order: 'OBA' }, { id: 'm3', f: 70, d: 140, order: 'BAO' },
    { id: 'm4', f: 60, d: 90, order: 'ABO' }, { id: 'm5', f: 50, d: 100, order: 'OAB' }, { id: 'm6', f: 40, d: 140, order: 'ABO' }
  ];
  var PLACE = { B: { vi: 'Trước màn', en: 'In front of the screen' }, O: { vi: 'Đúng trên màn', en: 'Right on the screen' }, A: { vi: 'Sau màn', en: 'Behind the screen' } };
  function placeOf(c) { var s = imageAt(c.d, c.f); return Math.abs(s - c.d) < 1e-6 ? 'O' : s < c.d ? 'B' : 'A'; }
  MEET.forEach(function (c) { c.image = imageAt(c.d, c.f); c.answer = c.order.indexOf(placeOf(c)); });
  /* Part 2: four lenses without a label; both distances move together. */
  var LENSES = [{ id: 'A', f: 45 }, { id: 'B', f: 65 }, { id: 'C', f: 85 }, { id: 'D', f: 55 }], FROM = 60, STEP = 5, STEPS = 25, H = 30;
  /* Part 3: tables of three trials, all in mm. answer = the trial to repeat (0, 1, 2) or 3 for none. */
  var TABLES = [
    { id: 't1', f: 60, rows: [[121, 119, 20, 20], [90, 180, 20, 40], [119, 121, 20, 20]], answer: 1,
      why: { vi: 'Lần 2 có ảnh cao 40 mm, gấp đôi vật. Ảnh nét nhưng chưa ở vị trí đối xứng.', en: 'In trial 2 the image is 40 mm high, twice the object. It is sharp, but not the symmetrical position.' } },
    { id: 't2', f: 70, rows: [[141, 139, 20, 20], [140, 142, 20, 20], [139, 139, 20, 20]], answer: 3,
      why: { vi: 'Các số chỉ lệch nhau vài milimét và lần nào ảnh cũng cao bằng vật. Lệch ít như vậy là bình thường.', en: 'The numbers differ by a few millimetres only, and the image always matches the object. Such small differences are normal.' } },
    { id: 't3', f: 40, rows: [[108, 80, 20, 20], [81, 79, 20, 20], [80, 82, 20, 20]], answer: 0,
      why: { vi: 'Ảnh cao bằng vật thì hai khoảng cách phải bằng nhau. Lần 1 lại ghi 108 và 80, chắc là đọc nhầm thước.', en: 'If the image matches the object, the two distances must be equal. Trial 1 says 108 and 80, so the ruler was probably misread.' } },
    { id: 't4', f: 90, rows: [[179, 181, 21, 21], [182, 180, 21, 21], [225, 150, 21, 14]], answer: 2,
      why: { vi: 'Lần 3 có ảnh cao 14 mm, thấp hơn vật 21 mm. Ảnh nét nhưng chưa ở vị trí đối xứng.', en: 'In trial 3 the image is 14 mm high, shorter than the 21 mm object. It is sharp, but not the symmetrical position.' } }
  ];
  var ROWS = [{ vi: 'Lần 1', en: 'Trial 1' }, { vi: 'Lần 2', en: 'Trial 2' }, { vi: 'Lần 3', en: 'Trial 3' }, { vi: 'Không lần nào', en: 'None of them' }];
  var NEED = { meet: 4, bench: 2, table: 3 };
  var MODES = [{ id: 'meet', name: { vi: 'Ảnh ở đâu', en: 'Where is the image' } }, { id: 'bench', name: { vi: 'Đo tiêu cự', en: 'Measure f' } }, { id: 'table', name: { vi: 'Soát bảng đo', en: 'Check a table' } }];

  var AGAIN = { vi: ' Con làm đúng một ca mới rồi mới quay lại ca này.', en: ' Get a new one right before coming back to this one.' };
  var REOPEN = { vi: ' Con được thử lại tất cả các ca còn lại.', en: ' You can try all the remaining ones again.' };
  var FREED = { vi: ' Ca làm sai lúc trước đã mở lại.', en: ' The one you missed is open again.' };
  var LOCKED = { vi: 'Ca này đang để sau. Con làm đúng một ca mới đã.', en: 'This one is waiting. Get a new one right first.' };
  var USED = { vi: 'Ca này đã có kết quả rồi. Con chọn ca khác nhé.', en: 'This one already has its result. Pick another one.' };
  function join(a, b) { return b ? { vi: a.vi + b.vi, en: a.en + b.en } : a; }

  /* ---------- drawing, in units of the picture ---------- */
  var INK = '#0f172a', AMBER = '#b45309', GREEN = '#15803d', RED = '#b91c1c', BLUE = '#0369a1', GREY = '#64748b';
  function n2(v) { return Math.round(v * 100) / 100; }
  function line(x1, y1, x2, y2, color, w, cls, dash) {
    return '<line' + (cls ? ' class="' + cls + '"' : '') + ' x1="' + n2(x1) + '" y1="' + n2(y1) + '" x2="' + n2(x2) + '" y2="' + n2(y2) + '" stroke="' + color + '" stroke-width="' + w + '"' + (dash ? ' stroke-dasharray="6 5"' : '') + '/>';
  }
  function upright(x, y, h, color, cls, dash) {   // an arrow standing on the axis; h < 0 hangs down
    var s = h > 0 ? 1 : -1;
    return line(x, y, x, y - h + s * 6, color, 4, cls + '-shaft', dash) + '<polygon class="' + cls + '" points="' + [[x, y - h], [x - 6, y - h + s * 10], [x + 6, y - h + s * 10]].map(function (p) { return n2(p[0]) + ',' + n2(p[1]); }).join(' ') + '" fill="' + color + '"/>';
  }
  function lens(x, y, half, sag) {
    var r = n2((half * half + sag * sag) / (2 * sag));
    return '<path class="lens" d="M' + x + ',' + (y - half) + ' A' + r + ',' + r + ' 0 0 1 ' + x + ',' + (y + half) + ' A' + r + ',' + r + ' 0 0 1 ' + x + ',' + (y - half) + '" fill="#bae6fd" stroke="#0284c7" stroke-width="2.5"/>';
  }
  /** Letter F with its foot at (x, y), H high; s = 1 upright, s = -1 turned by 180 degrees. */
  /** `frame` [left, top, right, bottom]: the part outside the screen is cut off (all edges are level or upright, so moving the points is exact). */
  function letter(x, y, high, s, color, cls, extra, frame) {
    var b = frame || [-1e9, -1e9, 1e9, 1e9];
    return '<polygon class="' + cls + '" points="' + [[0, 0], [0.2, 0], [0.2, 0.42], [0.5, 0.42], [0.5, 0.6], [0.2, 0.6], [0.2, 0.82], [0.6, 0.82], [0.6, 1], [0, 1]].map(function (p) {
      return n2(Math.min(b[2], Math.max(b[0], x + s * (p[0] - 0.3) * high))) + ',' + n2(Math.min(b[3], Math.max(b[1], y - s * p[1] * high)));
    }).join(' ') + '" fill="' + color + '"' + (extra || '') + '/>';
  }
  function label(S, x, y, s, color, anchor) { return S.t(x, y, s, s, { size: 23, weight: 700, fill: color, anchor: anchor }); }
  function bg(h) { return '<rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>'; }

  var MX = 180, MY = 84;   // part 1: 1 unit for 1 mm
  function drawMeet(S, c, open) {
    var x0 = MX - c.d, xs = MX + c.d, xi = MX + c.image, hi = H * c.image / c.d, out = bg(206);
    out += line(14, MY, 386, MY, '#94a3b8', 1.5) + lens(MX, MY, 46, 7) + upright(x0, MY, H, AMBER, 'object') + line(xs, MY - 62, xs, MY + 68, INK, 5, 'screen');
    out += line(x0, MY - H, MX, MY - H, RED, 2.5, 'ray') + line(x0, MY - H, MX, MY, BLUE, 2.5, 'ray');
    [[MX - c.f, 'F'], [MX, 'O'], [MX + c.f, 'F\'']].forEach(function (p) {
      out += '<circle class="mark" cx="' + p[0] + '" cy="' + MY + '" r="4" fill="' + INK + '"/>' + line(p[0], 160, p[0], 172, INK, 2.5) + label(S, p[0], 194, p[1], INK);
    });
    out += line(14, 166, 386, 166, GREY, 2);
    if (!open) return out;
    var p1 = MY - H + H / c.f * c.d, p2 = MY + H;   // where the two rays reach the screen
    out += line(MX, MY - H, xs, p1, RED, 2.5, 'out') + line(MX, MY, xs, p2, BLUE, 2.5, 'out');
    if (c.image > c.d + 0.01) out += line(xs, p1, xi, MY + hi, RED, 2, 'beyond', true) + line(xs, p2, xi, MY + hi, BLUE, 2, 'beyond', true);
    if (Math.abs(p1 - p2) > 0.01) out += line(xs, Math.min(p1, p2), xs, Math.max(p1, p2), '#f59e0b', 9, 'patch');
    return out + upright(xi, MY, -hi, GREEN, 'image');
  }

  var BX = 200, BY = 52, LU = 2, LR = 24, DOTS = 48;   // part 2: bench 1 unit for 1 mm; the two frames 2 units for 1 mm; lens radius 24 mm
  function drawBench(S, l, s, open) {
    var out = bg(300), r = spread(s, l.f, s) * LR * LU, i, k;
    out += line(10, 92, 390, 92, GREY, 6) + line(14, BY, 386, BY, '#94a3b8', 1.5) + lens(BX, BY, 34, 6) + upright(BX - s, BY, H, AMBER, 'object') + line(BX + s, BY - 36, BX + s, BY + 36, INK, 5, 'screen');
    if (open && r < 0.01) out += line(BX - s, BY - H, BX, BY - H, RED, 2.5, 'ray') + line(BX, BY - H, BX + s, BY + H, RED, 2.5, 'ray') + line(BX - s, BY - H, BX + s, BY + H, BLUE, 2.5, 'ray');
    out += '<rect x="24" y="108" width="160" height="136" rx="6" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/><rect x="216" y="108" width="160" height="136" rx="6" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>';
    out += letter(104, 206, H * LU, 1, AMBER, 'object-face');
    var img = '';
    if (r < 0.01) img = letter(296, 146, H * LU, -1, GREEN, 'image-face');
    else for (i = 0; i < DOTS; i++) {   // the light of each point is spread evenly over a disc of radius r
      k = i * 2.39996;
      img += letter(296 + r * Math.sqrt((i + 0.5) / DOTS) * Math.cos(k), 146 + r * Math.sqrt((i + 0.5) / DOTS) * Math.sin(k), H * LU, -1, GREEN, 'image-face', ' fill-opacity="0.05"', [218, 110, 374, 242]);
    }
    out += img;
    return out + S.t(104, 268, 'Vật', 'Object', { size: 23, weight: 700, fill: AMBER }) + S.t(296, 268, 'Màn', 'Screen', { size: 23, weight: 700, fill: GREEN });
  }

  var TX = 228, TU = 0.8;   // part 3: 0.8 unit for 1 mm in every direction
  function drawTable(S, t, open) {
    var out = bg(222);
    t.rows.forEach(function (r, i) {
      var y = 30 + 66 * i, bad = open && t.answer === i;
      if (bad) out += '<rect class="bad" x="6" y="' + (y - 25) + '" width="388" height="62" rx="10" fill="#fee2e2" stroke="#b91c1c" stroke-width="2.5" stroke-dasharray="7 5"/>';
      out += label(S, 22, y + 8, String(i + 1), INK) + line(TX - r[0] * TU, y, TX + r[1] * TU, y, '#94a3b8', 1.5) + lens(TX, y, 20, 4) +
        upright(TX - r[0] * TU, y, r[2] * TU, AMBER, 'object') + line(TX + r[1] * TU + 4, y - 20, TX + r[1] * TU + 4, y + 34, INK, 4, 'screen') + upright(TX + r[1] * TU, y, -r[3] * TU, GREEN, 'image');
    });
    return out;
  }

  function widget(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg;
    KL.ui.addStyle('p9-lab-focal-length-w', '.p9lf .kl-svg{max-width:480px;display:block;margin:.6rem auto}.p9lf .wk-seg button,.p9lf .wk-btn{min-height:46px;min-width:48px}.p9lf .wk-group{margin-top:.6rem}' +
      '.p9lf input[type=range]{width:100%;max-width:480px;min-height:46px}.p9lf input[type=number]{width:6rem;min-height:46px;font-size:1.25rem;text-align:center;border:2px solid #94a3b8;border-radius:12px}' +
      '.p9lf .wk-controls{align-items:center;gap:.6rem}.p9lf .p9lf-ask{margin-top:.6rem;font-weight:700}.p9lf table{border-collapse:collapse;margin:.5rem auto;font-weight:700}.p9lf th,.p9lf td{border:1.5px solid #94a3b8;padding:.35rem .7rem;text-align:center}');
    function idsOf(list) { return list.map(function (c) { return c.id; }); }
    var data = { meet: MEET, bench: LENSES, table: TABLES };
    var book = { meet: marks(idsOf(MEET)), bench: marks(idsOf(LENSES)), table: marks(idsOf(TABLES)) };
    var st = { mode: 'meet', at: { meet: 0, bench: 0, table: 0 }, pick: { meet: null, table: null }, open: { meet: false, bench: false, table: false }, note: {}, step: 0 };
    var wrap = h('div.p9lf'), redraw = [];
    container.appendChild(wrap);

    /** A labelled group of buttons, made once; look(value) is read again after each press. */
    function seg(role, text, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v);
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== o.label.vi) { clear(b.el).appendChild(bi(o.label)); b.was = o.label.vi; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(text)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))]);
    }
    function words(cls, role, live) { return h('div.' + cls, live ? { 'aria-live': 'polite', 'data-role': role } : { 'data-role': role }); }
    var said = {};
    function say(box, key, text) { if (said[key] !== text.vi) { clear(box).appendChild(bi(text)); said[key] = text.vi; } }
    function picture(height, alt) { var p = S.create(400, height, { alt: alt }); p.setAttribute('data-role', 'picture'); return p; }
    function current(kind) { return data[kind][st.at[kind]]; }
    function fresh(kind) { var id = current(kind).id; return !book[kind].ok[id] && !book[kind].lock[id]; }
    function cases(kind, text, name) {
      return seg(kind + '-case', text, data[kind].map(function (_, i) { return i; }), function (i) {
        var id = data[kind][i].id, m = book[kind].ok[id] ? 'ok' : book[kind].lock[id] ? 'lock' : '', t = m === 'ok' ? ' ✓' : m ? ' ✗' : '';
        return { pressed: st.at[kind] === i, mark: m, label: { vi: name(i) + t, en: name(i) + t } };
      }, function (i) {
        if (book[kind].lock[data[kind][i].id]) { st.note[kind] = LOCKED; return; }
        st.at[kind] = i; st.pick[kind] = null; st.open[kind] = false; st.note[kind] = null;
        if (kind === 'bench') { st.step = 0; slider.value = '0'; answer.value = ''; }
      });
    }
    /** One guess; why = the result in words, shown right or wrong. */
    function settle(kind, right, why, task) {
      var res = book[kind].guess(current(kind).id, right);
      st.open[kind] = true;
      st.note[kind] = right ? join(join({ vi: 'Đúng. ', en: 'Right. ' }, why), res.freed ? FREED : null) : join(join({ vi: 'Chưa đúng. ', en: 'Not yet. ' }, why), res.reopened ? REOPEN : AGAIN);
      if (book[kind].count() >= NEED[kind]) ctx.done(task);
    }
    function choose(kind, i) {
      if (st.open[kind] && fresh(kind)) { st.open[kind] = false; }   // opened again: a new guess starts it afresh
      if (st.open[kind] || !fresh(kind)) { st.note[kind] = USED; return; }
      st.pick[kind] = i; st.note[kind] = null;
    }
    function check(kind, why, task) {
      if (st.open[kind] || !fresh(kind)) { st.note[kind] = USED; return; }
      if (st.pick[kind] === null) { st.note[kind] = { vi: 'Con chọn một ý trước rồi hãy kiểm tra.', en: 'Pick an answer first, then check.' }; return; }
      settle(kind, st.pick[kind] === current(kind).answer, why, task);
    }
    function go(kind, text, press) { return h('div.wk-controls', null, [h('button.wk-btn', { type: 'button', 'data-role': kind + '-go', onclick: function () { press(); render(); } }, [bi(text)])]); }

    wrap.appendChild(seg('mode', { vi: 'Con làm phần nào?', en: 'Which part?' }, MODES.map(function (m) { return m.id; }), function (v) {
      return { pressed: st.mode === v, label: MODES.filter(function (m) { return m.id === v; })[0].name };
    }, function (v) { st.mode = v; }));

    /* ---------- part 1 ---------- */
    var picM = picture(206, { vi: 'Vật, thấu kính và màn. Vật và màn cách đều thấu kính. Kiểm tra xong mới vẽ tia ló và ảnh.', en: 'Object, lens and screen, with equal distances. The rays after the lens and the image appear after the check.' });
    var askM = words('p9lf-ask', 'meet-ask'), msgM = words('wk-msg', 'meet-msg', true);
    function whyMeet() {
      var c = current('meet'), k = placeOf(c), gap = Math.abs(c.image - c.d);
      if (k === 'O') return { vi: 'Ảnh cách thấu kính ' + c.image + ' mm, rơi đúng trên màn và cao bằng vật. Ở đây d bằng 2 lần f.', en: 'The image is ' + c.image + ' mm from the lens, right on the screen and as high as the object. Here d is 2 times f.' };
      return k === 'B' ? { vi: 'Ảnh cách thấu kính ' + c.image + ' mm, ở trước màn ' + gap + ' mm nên màn chỉ có vệt nhoè. Muốn có ảnh nét thì hai bên phải ngắn lại.', en: 'The image is ' + c.image + ' mm from the lens, ' + gap + ' mm in front of the screen, so the screen only shows a blur. For a sharp image both sides must be shorter.' }
        : { vi: 'Tia sáng tới màn mà chưa gặp nhau. Ảnh phải cách thấu kính ' + c.image + ' mm, sau màn ' + gap + ' mm. Muốn có ảnh nét thì hai bên phải dài thêm.', en: 'The rays reach the screen before they meet. The image would be ' + c.image + ' mm from the lens, ' + gap + ' mm behind the screen. For a sharp image both sides must be longer.' };
    }
    var panelM = h('div', { 'data-role': 'panel-meet' }, [
      cases('meet', { vi: 'Con chọn một ca', en: 'Pick a case' }, function (i) { return String(i + 1); }), picM, askM,
      seg('meet-pick', { vi: 'Con đoán ảnh nét hiện ở đâu?', en: 'Where will the sharp image form?' }, [0, 1, 2], function (i) { return { pressed: st.pick.meet === i, label: PLACE[current('meet').order.charAt(i)] }; }, function (i) { choose('meet', i); }),
      go('meet', { vi: 'Kiểm tra', en: 'Check' }, function () { check('meet', whyMeet(), 'p9lf-t1'); }), msgM]);

    /* ---------- part 2 ---------- */
    var picB = picture(300, { vi: 'Giá quang học nhìn từ bên cạnh; bên dưới là chữ F và ảnh của chữ F trên màn, đều nhìn từ phía đèn.', en: 'The bench seen from the side; below it, the letter F and its image on the screen, both seen from the lamp side.' });
    var askB = words('p9lf-ask', 'bench-ask'), msgB = words('wk-msg', 'bench-msg', true);
    var slider = h('input', { type: 'range', min: 0, max: STEPS - 1, step: 1, value: 0, 'data-role': 'bench-slide', 'aria-label': 'Dịch vật và màn / Move object and screen',
      oninput: function () { st.step = Number(slider.value); if (!st.open.bench) st.note.bench = null; render(); } });
    var answer = h('input', { type: 'number', inputmode: 'decimal', min: 1, max: 999, 'data-role': 'bench-input', 'aria-label': 'Tiêu cự f, mm / Focal length f, mm',
      onkeydown: function (e) { if (e.key === 'Enter') { checkBench(); render(); } } });
    function distance() { return FROM + STEP * st.step; }
    function checkBench() {
      var l = current('bench'), s = distance(), g = Number(answer.value);
      if (st.open.bench && fresh('bench')) st.open.bench = false;
      if (!fresh('bench')) { st.note.bench = USED; return; }
      if (s !== 2 * l.f) { st.note.bench = { vi: 'Chữ F trên màn còn nhoè. Con kéo tới khi nét hẳn rồi mới tính.', en: 'The F on the screen is still blurred. Drag until it is really sharp, then work out f.' }; return; }
      if (!String(answer.value).trim() || !(g > 0)) { st.note.bench = { vi: 'Con gõ tiêu cự vào ô trước đã.', en: 'Type the focal length in the box first.' }; return; }
      var slip = g === s ? { vi: 'Số ' + g + ' là khoảng cách từ vật tới thấu kính. ', en: 'The number ' + g + ' is the distance from the object to the lens. ' }
        : g === 2 * s ? { vi: 'Số ' + g + ' là cả đoạn từ vật tới màn. ', en: 'The number ' + g + ' is the whole length from object to screen. ' } : null;
      var full = { vi: 'd + d\' = ' + s + ' + ' + s + ' = ' + 2 * s + ' mm, dài bằng 4 lần f, nên f = ' + l.f + ' mm.', en: 'd + d\' = ' + s + ' + ' + s + ' = ' + 2 * s + ' mm, which is 4 times f, so f = ' + l.f + ' mm.' };
      settle('bench', g === l.f, slip && g !== l.f ? join(slip, full) : full, 'p9lf-t2');
    }
    var panelB = h('div', { 'data-role': 'panel-bench' }, [
      cases('bench', { vi: 'Con chọn một thấu kính mất nhãn', en: 'Pick a lens without a label' }, function (i) { return LENSES[i].id; }), picB,
      h('div.wk-group', null, [h('span.wk-label', null, [bi({ vi: 'Kéo để dịch vật và màn ra xa đều nhau', en: 'Drag to move the object and the screen away equally' })]), slider]), askB,
      h('div.wk-controls', null, [h('span.wk-label', null, [bi({ vi: 'Tiêu cự f (mm)', en: 'Focal length f (mm)' })]), answer,
        h('button.wk-btn', { type: 'button', 'data-role': 'bench-go', onclick: function () { checkBench(); render(); } }, [bi({ vi: 'Kiểm tra', en: 'Check' })])]), msgB]);

    /* ---------- part 3 ---------- */
    var picT = picture(222, { vi: 'Ba lần đo vẽ lại đúng tỉ lệ theo số đã ghi: vật bên trái, thấu kính ở giữa, ảnh và màn bên phải.', en: 'The three trials drawn to scale from the numbers written down: object on the left, lens in the middle, image and screen on the right.' });
    var msgT = words('wk-msg', 'table-msg', true), cells = [];
    var grid = h('table', { 'data-role': 'table' }, [h('thead', null, [h('tr', null, [h('th', null, [bi({ vi: 'Lần', en: 'Trial' })])].concat(['d', 'd\'', 'h', 'h\''].map(function (s) { return h('th', null, [s]); })))]),
      h('tbody', null, [0, 1, 2].map(function (i) {
        cells[i] = [0, 1, 2, 3].map(function () { return h('td'); });
        return h('tr', null, [h('th', null, [String(i + 1)])].concat(cells[i]));
      }))]);
    var panelT = h('div', { 'data-role': 'panel-table' }, [
      cases('table', { vi: 'Con chọn một bảng (số đo tính bằng mm)', en: 'Pick a table (all numbers in mm)' }, function (i) { return String(i + 1); }), grid, picT,
      seg('table-pick', { vi: 'Lần nào phải đo lại?', en: 'Which trial must be repeated?' }, [0, 1, 2, 3], function (i) { return { pressed: st.pick.table === i, label: ROWS[i] }; }, function (i) { choose('table', i); }),
      go('table', { vi: 'Kiểm tra', en: 'Check' }, function () { check('table', current('table').why, 'p9lf-t3'); }), msgT]);

    wrap.appendChild(panelM); wrap.appendChild(panelB); wrap.appendChild(panelT);

    function count(kind) { return { vi: ' Đã đúng ' + book[kind].count() + ' ca.', en: ' Right so far: ' + book[kind].count() + '.' }; }
    function render() {
      panelM.hidden = st.mode !== 'meet'; panelB.hidden = st.mode !== 'bench'; panelT.hidden = st.mode !== 'table';
      redraw.forEach(function (f) { f(); });
      var c = current('meet'), s = distance(), t = current('table');
      picM.innerHTML = drawMeet(S, c, st.open.meet); picB.innerHTML = drawBench(S, current('bench'), s, st.open.bench); picT.innerHTML = drawTable(S, t, st.open.table);
      t.rows.forEach(function (r, i) { r.forEach(function (v, j) { cells[i][j].textContent = String(v); }); });
      say(askM, 'askM', { vi: 'Tiêu cự f = ' + c.f + ' mm. Vật và màn đều cách thấu kính ' + c.d + ' mm.', en: 'Focal length f = ' + c.f + ' mm. The object and the screen are both ' + c.d + ' mm from the lens.' });
      say(askB, 'askB', { vi: 'd = ' + s + ' mm, d\' = ' + s + ' mm. Khi chữ F nét và cao bằng vật thì d = d\' = 2f.', en: 'd = ' + s + ' mm, d\' = ' + s + ' mm. When the F is sharp and as high as the object, d = d\' = 2f.' });
      say(msgM, 'msgM', st.note.meet || join({ vi: 'Con chọn chỗ ảnh hiện ra rồi bấm Kiểm tra.', en: 'Pick where the image forms, then press Check.' }, count('meet')));
      say(msgB, 'msgB', st.note.bench || join({ vi: 'Kéo tới khi ảnh nét, gõ tiêu cự rồi bấm Kiểm tra.', en: 'Drag until the image is sharp, type f, then press Check.' }, count('bench')));
      say(msgT, 'msgT', st.note.table || join({ vi: 'So các số trong bảng với hình rồi chọn.', en: 'Compare the numbers with the picture, then choose.' }, count('table')));
    }
    render();
  }

  widget.model = { TRUE_F: TRUE_F, focal: focal, meanFocal: meanFocal, imageAt: imageAt, spread: spread, marks: marks, placeOf: placeOf, MEET: MEET, LENSES: LENSES, TABLES: TABLES, NEED: NEED, FROM: FROM, STEP: STEP, STEPS: STEPS, H: H };
  KL.registerWidget('p9-lab-focal-length/optical-bench', widget);
})(typeof window === 'undefined' ? globalThis : window);
