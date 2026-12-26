/* Widget for c9-fish-sauce-grade (all numbers assumed; volumes are taken to add up):
 * part 1 predicts the grade after mixing, part 2 picks how much to pour for a wanted grade. Only the first guess of each case counts. */
(function (root) {
  'use strict';
  var KL = root.KL;

  var HIGH_N = 40, LOW_N = 15, TOTAL_L = 1, TARGET_PREDICT_N = 30, TARGET_SLIDER_N = 25;
  function round1(x) { return Number(x.toFixed(1)); }
  /** Grade of va litres of a (g N per litre) mixed with vb litres of b. */
  function grade(a, va, b, vb) { return round1((a * va + b * vb) / (va + vb)); }
  function blendedGrade(volHighL) {
    var vh = Math.max(0, Math.min(TOTAL_L, Number(volHighL)));
    return grade(HIGH_N, vh, LOW_N, TOTAL_L - vh);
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

  function b(vi, en) { return { vi: vi, en: en }; }
  function f(s) { return { vi: s, en: s }; }

  /* Part 1: va litres of a°N + vb litres of c°N (c = 0 is plain water). options: grades in °N. */
  var MIX = [
    { id: 'm1', a: 40, va: 1, c: 10, vb: 1, options: [25, 30, 50], answer: 0,
      why: b('40 g và 10 g gộp lại là 50 g, nhưng nằm trong 2 L nên mỗi lít có 25 g.', '40 g and 10 g make 50 g, but in 2 L, so each litre holds 25 g.') },
    { id: 'm2', a: 40, va: 1, c: 12, vb: 3, options: [26, 52, 19], answer: 2,
      why: b('40 g và 36 g gộp lại là 76 g trong 4 L, nên mỗi lít có 19 g. Loại nhạt nhiều hơn nên kéo độ đạm xuống gần 12.', '40 g and 36 g make 76 g in 4 L, so each litre holds 19 g. There is more of the weak sauce, so it pulls the grade towards 12.') },
    { id: 'm3', a: 27, va: 1, c: 0, vb: 2, options: [27, 13.5, 9], answer: 2,
      why: b('Nước lọc không có nitrogen. Vẫn 27 g ấy nhưng nằm trong 3 L, nên mỗi lít chỉ còn 9 g.', 'Water has no nitrogen. The same 27 g now sits in 3 L, so each litre holds only 9 g.') },
    { id: 'm4', a: 18, va: 2, c: 18, vb: 1, options: [36, 18, 54], answer: 1,
      why: b('Mỗi lít rót vào đều có 18 g, nên mỗi lít trong bình vẫn có 18 g. Độ đạm không cộng dồn.', 'Every litre poured in holds 18 g, so every litre in the jug still holds 18 g. Grades do not add up.') },
    { id: 'm5', a: 16, va: 3, c: 0, vb: 1, options: [8, 12, 16], answer: 1,
      why: b('3 L loại này có 48 g nitrogen. Thêm nước thành 4 L thì mỗi lít còn 12 g.', '3 L of this sauce hold 48 g of nitrogen. With water it becomes 4 L, so each litre holds 12 g.') },
    { id: 'm6', a: 28, va: 3, c: 8, vb: 1, options: [23, 18, 36], answer: 0,
      why: b('84 g và 8 g gộp lại là 92 g trong 4 L, nên mỗi lít có 23 g. Loại đậm nhiều hơn nên kết quả gần 28.', '84 g and 8 g make 92 g in 4 L, so each litre holds 23 g. There is more of the strong sauce, so the result is near 28.') }
  ];
  /* Part 2: make 1 L of the wanted grade from a°N and c°N (or water). options: mL of the a°N sauce. */
  var POUR = [
    { id: 'r1', a: 36, c: 6, want: 18, options: [200, 400, 500], answer: 1,
      why: b('400 mL loại 36°N có 14,4 g, 600 mL loại 6°N có 3,6 g, cộng lại vừa 18 g.', '400 mL of 36°N holds 14.4 g, 600 mL of 6°N holds 3.6 g, and together they make 18 g.') },
    { id: 'r2', a: 30, c: 20, want: 28, options: [800, 500, 200], answer: 0,
      why: b('28 gần 30 hơn 20 nên phải rót nhiều loại 30°N. 800 mL có 24 g, 200 mL loại kia có 4 g, vừa đủ 28 g.', '28 is nearer to 30 than to 20, so pour more of the 30°N. 800 mL holds 24 g, 200 mL of the other holds 4 g: 28 g in all.') },
    { id: 'r3', a: 40, c: 0, want: 8, options: [200, 400, 800], answer: 0,
      why: b('Cả lít chỉ cần 8 g. Nước không góp gam nào, nên lấy 8 : 40 = 0,2 L loại 40°N.', 'The whole litre needs only 8 g. Water gives none, so take 8 ÷ 40 = 0.2 L of the 40°N.') },
    { id: 'r4', a: 26, c: 16, want: 21, options: [200, 400, 500], answer: 2,
      why: b('21 nằm đúng giữa 16 và 26, nên hai loại rót bằng nhau.', '21 is exactly halfway between 16 and 26, so pour equal amounts.') },
    { id: 'r5', a: 20, c: 0, want: 12, options: [800, 400, 600], answer: 2,
      why: b('Cần 12 g mà mỗi lít loại này có 20 g, nên lấy 12 : 20 = 0,6 L, còn lại là nước.', 'You need 12 g and each litre of this sauce holds 20 g, so take 12 ÷ 20 = 0.6 L. The rest is water.') },
    { id: 'r6', a: 38, c: 8, want: 11, options: [500, 100, 200], answer: 1,
      why: b('11 chỉ hơn 8 một chút nên cần rất ít loại đậm. 100 mL có 3,8 g, 900 mL loại 8°N có 7,2 g, cộng lại là 11 g.', '11 is just above 8, so you need very little strong sauce. 100 mL holds 3.8 g, 900 mL of 8°N holds 7.2 g: 11 g in all.') }
  ];
  function dec(n) { return b(String(n).replace('.', ','), String(n)); }
  function name(n) { return n ? f(n + '°N') : b('nước lọc', 'plain water'); }
  MIX.forEach(function (c) {
    var y = name(c.c);
    c.ask = b('Rót ' + c.va + ' L loại ' + c.a + '°N và ' + c.vb + ' L ' + (c.c ? 'loại ' : '') + y.vi + ' vào một bình rồi khuấy đều. Trong bình là bao nhiêu °N?',
      'Pour ' + c.va + ' L of ' + c.a + '°N sauce and ' + c.vb + ' L of ' + y.en + (c.c ? ' sauce' : '') + ' into one jug and stir. What °N is in the jug?');
    c.labels = c.options.map(function (o) { var d = dec(o); return b(d.vi + '°N', d.en + '°N'); });
  });
  POUR.forEach(function (c) {
    var y = name(c.c);
    c.ask = b('Cần đúng 1 L nước mắm ' + c.want + '°N, pha từ loại ' + c.a + '°N và ' + (c.c ? 'loại ' : '') + y.vi + '. Rót bao nhiêu loại ' + c.a + '°N?',
      'You need exactly 1 L of ' + c.want + '°N sauce, made from ' + c.a + '°N sauce and ' + y.en + (c.c ? ' sauce' : '') + '. How much of the ' + c.a + '°N do you pour?');
    c.labels = c.options.map(function (o) { return f(o + ' mL'); });
  });

  var NEED = { mix: 4, pour: 4 };
  var model = {
    HIGH_N: HIGH_N, LOW_N: LOW_N, TOTAL_L: TOTAL_L, TARGET_PREDICT_N: TARGET_PREDICT_N, TARGET_SLIDER_N: TARGET_SLIDER_N,
    blendedGrade: blendedGrade, totalNitrogenG: blendedGrade,
    checkPredict: function (v) { return blendedGrade(v) === TARGET_PREDICT_N; },
    grade: grade, marks: marks, MIX: MIX, POUR: POUR, NEED: NEED
  };

  var AGAIN = b(' Con làm đúng một câu mới rồi quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = b(' Con được thử lại các câu còn lại.', ' You can try the remaining ones again.');
  var FREED = b(' Câu làm sai lúc trước đã mở lại.', ' The one you missed is open again.');
  function join(x, y) { return y ? b(x.vi + y.vi, x.en + y.en) : x; }

  function mount(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg;
    KL.ui.addStyle('c9-fish-sauce-grade-w', '.c9fs .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c9fs .wk-seg button,.c9fs .wk-btn{min-height:46px;min-width:48px}.c9fs .wk-group{margin-top:.6rem}');
    var SET = {
      mix: { list: MIX, task: 'predict-blend' },
      pour: { list: POUR, task: 'pour-target' }
    };
    var mode = 'mix', redraw = [], wrap = h('div.c9fs', null, []);
    host.appendChild(wrap);

    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }, []) }; });
      redraw.push(function () {
        btns.forEach(function (x) {
          var o = look(x.v);
          x.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          x.el.setAttribute('data-mark', o.mark || '');
          if (x.was !== o.label.vi) { clear(x.el).appendChild(bi(o.label)); x.was = o.label.vi; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (x) { return x.el; }))]);
    }

    wrap.appendChild(seg('mode', b('Con thử phần nào?', 'Which part?'), ['mix', 'pour'], function (v) {
      return { pressed: mode === v, label: v === 'mix' ? b('Đoán độ đạm', 'Guess the grade') : b('Chọn lượng rót', 'Choose the pour') };
    }, function (v) { mode = v; }));
    ['mix', 'pour'].forEach(function (kind) { SET[kind].panel = panel(kind); wrap.appendChild(SET[kind].panel); });

    function panel(kind) {
      var set = SET[kind], list = set.list, book = marks(list.map(function (c) { return c.id; }));
      var st = { at: 0, pick: null, seen: false, note: null }, asked = '';
      var pic = S.create(400, 236, { alt: b('Hai bình rót chung vào một bình; bấm nút rồi mới thấy kết quả', 'Two jugs poured into one; the result shows after you press the button') });
      pic.setAttribute('data-role', 'picture');
      var ask = h('div.wk-readout', { 'data-role': kind + '-ask' }, []), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': kind + '-msg' }, []);
      var WAIT = b('Câu này đang để sau. Con làm đúng một câu mới đã.', 'This one is waiting. Get a new one right first.');
      var SEEN = b('Câu này con thử rồi. Chọn câu khác nhé.', 'You have tried this one. Pick another.');
      function cur() { return list[st.at]; }
      function open(id) { return !book.ok[id] && !book.lock[id]; }
      function go() {
        var c = cur();
        if (st.seen) { st.note = SEEN; return; }
        if (st.pick === null) { st.note = b('Con đoán trước đã.', 'Make a guess first.'); return; }
        var right = st.pick === c.answer, res = book.guess(c.id, right), got = right || kind === 'mix' ? null : poured(c, st.pick);
        st.seen = true;
        st.note = join(join(join(b(right ? 'Đúng. ' : 'Chưa đúng. ', right ? 'Right. ' : 'Not yet. '), got), c.why), right ? (res.freed ? FREED : null) : res.reopened ? REOPEN : AGAIN);
        if (book.count() >= NEED[kind]) ctx.done(set.task);
      }
      var box = h('div', { 'data-role': 'panel-' + kind }, [
        seg(kind + '-case', b('Chọn câu', 'Pick a case'), list.map(function (_, i) { return i; }), function (i) {
          var id = list[i].id, m = book.ok[id] ? 'ok' : book.lock[id] ? 'lock' : '', t = m === 'ok' ? ' ✓' : m ? ' ✗' : '', n = f(String(i + 1));
          return { pressed: st.at === i, mark: m, label: b(n.vi + t, n.en + t) };
        }, function (i) {
          if (st.at === i && st.seen) return;
          if (book.lock[list[i].id]) { st.note = WAIT; return; }
          st.at = i; st.pick = null; st.note = null; st.seen = !open(list[i].id);
        }),
        ask, pic,
        seg(kind + '-pick', b('Con đoán', 'Your guess'), [0, 1, 2], function (i) { return { pressed: st.pick === i, label: cur().labels[i] }; }, function (i) {
          if (st.seen && open(cur().id)) st.seen = false;   // opened again: a new guess starts it afresh
          if (st.seen) { st.note = SEEN; return; }
          st.pick = i; st.note = null;
        }),
        h('div.wk-controls', null, [h('button.wk-btn', { type: 'button', 'data-role': kind + '-go', onclick: function () { go(); render(); } }, [bi(b('Rót thử và xem', 'Pour and see'))])]),
        msg]);
      redraw.push(function () {
        var c = cur();
        if (asked !== c.id) { asked = c.id; clear(ask).appendChild(bi(c.ask)); }
        pic.innerHTML = draw(kind, c, st.seen, st.pick === null ? c.answer : st.pick);
        clear(msg).appendChild(bi(st.note || (st.seen ? c.why : b('Đoán rồi bấm nút. Đã đúng ' + book.count() + ' câu, cần ' + NEED[kind] + ' câu.', 'Guess, then press the button. Right so far: ' + book.count() + ', you need ' + NEED[kind] + '.'))));
      });
      return box;
    }

    function poured(c, i) {
      var v = c.options[i], g = dec(grade(c.a, v, c.c, 1000 - v)), low = grade(c.a, v, c.c, 1000 - v) < c.want;
      return b('Rót ' + v + ' mL thì được ' + g.vi + '°N, ' + (low ? 'nhạt quá. ' : 'đậm quá. '), 'With ' + v + ' mL you get ' + g.en + '°N, ' + (low ? 'too weak. ' : 'too strong. '));
    }

    /* ---------- pictures: liquid height is drawn to scale ---------- */
    var INK = '#0f172a', TOP = 64, FLOOR = 190;
    function lab(x, y, t, fill) { return S.t(x, y, t.vi, t.en, { size: 22, weight: 700, fill: fill || INK }); }
    /** Water is blue; sauce goes from pale yellow (0) to dark brown (40°N). */
    function tint(g) {
      if (!g) return '#bae6fd';
      var k = Math.min(1, g / 40), from = [254, 240, 190], to = [146, 64, 14];
      return 'rgb(' + from.map(function (v, i) { return Math.round(v + (to[i] - v) * k); }).join(',') + ')';
    }
    function jug(cx, high, colour, cls) {
      return (high ? '<rect class="' + cls + '" x="' + (cx - 34) + '" y="' + (FLOOR - high) + '" width="68" height="' + high + '" fill="' + colour + '"/>' : '') +
        '<path d="M' + (cx - 36) + ',' + TOP + ' V' + FLOOR + ' H' + (cx + 36) + ' V' + TOP + '" fill="none" stroke="#334155" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
    }
    function draw(kind, c, done, pick) {
      var mix = kind === 'mix', px = mix ? 30 : 0.12, va = mix ? c.va : c.options[pick], vb = mix ? c.vb : 1000 - va, u = mix ? ' L' : ' mL';
      var show = mix || done, all = grade(c.a, va, c.c, vb), g = dec(all), N = b(g.vi + '°N', g.en + '°N');
      return '<rect width="400" height="236" rx="16" fill="#f8fafc"/>' +
        jug(62, show ? va * px : 0, tint(c.a), 'part-a') + jug(192, show ? vb * px : 0, tint(c.c), 'part-b') +
        '<path d="M118,127 H136 M127,118 V136" stroke="#334155" stroke-width="4" stroke-linecap="round"/>' +
        '<path d="M244,127 H274 M264,117 L274,127 L264,137" fill="none" stroke="#334155" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
        jug(330, done ? (va + vb) * px : 0, tint(all), 'after') +
        lab(62, 26, f(c.a + '°N')) + lab(192, 26, c.c ? f(c.c + '°N') : b('Nước lọc', 'Water')) + lab(330, 26, done ? N : f('?'), '#b91c1c') +
        lab(62, 220, f(show ? va + u : '?')) + lab(192, 220, f(show ? vb + u : '?')) + lab(330, 220, f(mix ? va + vb + ' L' : '1 L'));
    }

    function render() {
      ['mix', 'pour'].forEach(function (k) { SET[k].panel.hidden = mode !== k; });
      redraw.forEach(function (fn) { fn(); });
    }
    render();
  }

  mount.model = model;
  KL.registerWidget('c9-fish-sauce-grade/blend-grade-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
