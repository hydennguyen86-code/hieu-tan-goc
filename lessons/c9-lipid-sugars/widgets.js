/* Widget for c9-lipid-sugars: predict what happens (1) to glucose and saccharose, (2) to fats and look-alikes.
 * Only the first guess of each case counts. */
(function (root) {
  'use strict';
  var KL = root.KL;

  var EQ = {
    'glucose|agno3-nh3': 'C₆H₁₂O₆ + Ag₂O → C₆H₁₂O₇ + 2Ag',
    'glucose|yeast': 'C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂',
    'saccharose|yeast': 'C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ + C₆H₁₂O₆',   // cut by the yeast's own enzyme, then fermented
    'saccharose|acid-h2o': 'C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ + C₆H₁₂O₆'
  };
  function test(sugar, reagent) {
    var eq = EQ[String(sugar).toLowerCase() + '|' + String(reagent).toLowerCase()] || '';
    return { reacts: !!eq, eq: eq };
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

  /* sign, with: the two things in the tube; seen: the label drawn after the check; look: which picture. */
  var GLU = b('Đường glucose', 'Glucose'), SAC = b('Saccharose', 'Sucrose'), AG = f('AgNO₃, NH₃'), MEN = b('Nấm men', 'Yeast'), ACID = b('Nước, acid', 'Water, acid');
  var SUGAR = [
    { id: 's1', sugar: 'glucose', reagent: 'agno3-nh3', sign: GLU, add: AG, look: 'silver', seen: b('Lớp bạc sáng', 'Shiny silver'), answer: 1,
      options: [b('Không có gì đổi', 'Nothing changes'), b('Có lớp bạc sáng', 'Shiny silver forms'), b('Hoá xanh lam', 'It turns blue')],
      ask: b('Cô cho dung dịch glucose vào ống có AgNO₃ trong dung dịch NH₃, rồi đặt ống vào cốc nước nóng. Thành ống sẽ thế nào?', 'The teacher adds glucose solution to a tube of AgNO₃ in NH₃ solution and stands it in hot water. What happens on the glass?'),
      why: b('Glucose lấy oxygen của Ag₂O, bạc tách ra bám vào thành ống: ' + EQ['glucose|agno3-nh3'] + '.', 'Glucose takes the oxygen from Ag₂O, and the silver left coats the glass: ' + EQ['glucose|agno3-nh3'] + '.') },
    { id: 's2', sugar: 'saccharose', reagent: 'agno3-nh3', sign: SAC, add: AG, look: 'same', seen: b('Không có bạc', 'No silver'), answer: 0,
      options: [b('Không có lớp bạc', 'No silver forms'), b('Có lớp bạc sáng', 'Shiny silver forms'), b('Sủi khí CO₂', 'CO₂ bubbles')],
      ask: b('Cô cho dung dịch saccharose (đường mía) vào ống có AgNO₃ trong dung dịch NH₃, rồi đặt ống vào nước nóng. Con sẽ thấy gì?', 'The teacher adds sucrose (cane sugar) solution to a tube of AgNO₃ in NH₃ solution and stands it in hot water. What will you see?'),
      why: b('Saccharose cũng ngọt, cũng tan tốt, nhưng không phản ứng với AgNO₃ trong dung dịch NH₃.', 'Sucrose is sweet and dissolves well too, but it does not react with AgNO₃ in NH₃ solution.') },
    { id: 's3', sugar: 'glucose', reagent: 'yeast', sign: GLU, add: MEN, look: 'gas', seen: f('CO₂↑'), answer: 0,
      options: [b('Sủi khí CO₂', 'CO₂ bubbles'), b('Sủi khí O₂', 'O₂ bubbles'), b('Không có khí', 'No gas')],
      ask: b('Cô trộn nấm men vào dung dịch glucose, để nơi ấm và không cho không khí vào. Con sẽ thấy gì?', 'The teacher mixes yeast into glucose solution and keeps it warm, with no air getting in. What will you see?'),
      why: b('Nấm men biến glucose thành ethylic alcohol và khí CO₂: ' + EQ['glucose|yeast'] + '.', 'Yeast turns glucose into ethanol and CO₂ gas: ' + EQ['glucose|yeast'] + '.') },
    { id: 's4', sugar: 'saccharose', reagent: 'yeast', sign: SAC, add: MEN, look: 'gas', seen: f('CO₂↑'), answer: 2,
      options: [b('Không có khí', 'No gas'), b('Có lớp bạc sáng', 'Shiny silver forms'), b('Sủi khí CO₂', 'CO₂ bubbles')],
      ask: b('Cô trộn nấm men vào dung dịch saccharose rồi để nơi ấm vài giờ. Con sẽ thấy gì?', 'The teacher mixes yeast into sucrose solution and keeps it warm for a few hours. What will you see?'),
      why: b('Enzyme của nấm men cắt saccharose thành glucose và fructose trước, rồi nấm men mới lên men hai đường ấy.', 'An enzyme from the yeast first cuts sucrose into glucose and fructose. Then the yeast ferments these two sugars.') },
    { id: 's5', sugar: 'saccharose', reagent: 'acid-h2o', sign: SAC, add: ACID, look: 'split', seen: b('Hai loại đường', 'Two sugars'), answer: 2,
      options: [b('Vẫn chỉ có saccharose', 'Still only sucrose'), b('Chỉ có glucose', 'Only glucose'), b('Glucose và fructose', 'Glucose and fructose')],
      ask: b('Cô đun nóng dung dịch saccharose có thêm một ít acid cho đến khi phản ứng xong. Trong ống có đường nào?', 'The teacher heats sucrose solution with a little acid until the reaction finishes. Which sugars are in the tube?'),
      why: b('Nước cắt mỗi phân tử saccharose thành hai đường nhỏ hơn. Acid chỉ giúp phản ứng nhanh hơn.', 'Water cuts each sucrose molecule into two smaller sugars. The acid only speeds this up.') },
    { id: 's6', sugar: 'glucose', reagent: 'acid-h2o', sign: GLU, add: ACID, look: 'one', seen: b('Vẫn là glucose', 'Still glucose'), answer: 1,
      options: [b('Tách thành hai đường nhỏ', 'Splits into two small sugars'), b('Vẫn là glucose', 'It is still glucose'), b('Ghép thành saccharose', 'Joins into sucrose')],
      ask: b('Cô đun nóng dung dịch glucose có thêm một ít acid. Glucose sẽ thế nào?', 'The teacher heats glucose solution with a little acid. What happens to the glucose?'),
      why: b('Glucose là đường đơn, không còn chỗ nối nào để nước cắt.', 'Glucose is a simple sugar. It has no link left for water to cut.') }
  ];
  var OIL = b('Dầu lạc', 'Peanut oil'), WATER = b('Nước', 'Water'), BASE = b('NaOH, đun', 'NaOH, heat');
  var FAT = [
    { id: 'f1', sign: OIL, add: WATER, look: 'float', seen: b('Dầu nổi lên', 'Oil floats'), answer: 0,
      options: [b('Dầu nổi lên trên', 'The oil floats on top'), b('Dầu chìm xuống đáy', 'The oil sinks'), b('Dầu tan vào nước', 'The oil dissolves')],
      ask: b('Cô lắc thật mạnh dầu lạc với nước, rồi để yên mười phút. Con sẽ thấy gì?', 'The teacher shakes peanut oil hard with water, then lets it stand for ten minutes. What will you see?'),
      why: b('Lắc chỉ làm dầu vỡ thành giọt nhỏ. Chất béo không tan trong nước và nhẹ hơn nước nên lại gom lên trên.', 'Shaking only breaks the oil into small drops. Fat does not dissolve in water and is lighter, so it gathers on top again.') },
    { id: 'f2', sign: OIL, add: b('Xăng', 'Petrol'), look: 'mix', seen: b('Tan vào nhau', 'They mix'), answer: 2,
      options: [b('Hai lớp, dầu ở trên', 'Two layers, oil on top'), b('Hai lớp, xăng ở trên', 'Two layers, petrol on top'), b('Tan vào nhau, một lớp', 'They mix into one layer')],
      ask: b('Trong phòng thí nghiệm, xa lửa, cô lắc dầu lạc với xăng thay cho nước. Con sẽ thấy gì?', 'In the lab, far from flames, the teacher shakes peanut oil with petrol in place of water. What will you see?'),
      why: b('Phân tử chất béo có đuôi C–H dài, giống phân tử xăng, nên hai chất tan vào nhau.', 'Fat molecules have long C–H tails, much like petrol molecules, so the two mix.') },
    { id: 'f3', sign: OIL, add: BASE, look: 'foam', seen: b('Có nhiều bọt', 'Lots of foam'), answer: 2,
      options: [b('Dầu vẫn nổi như cũ', 'The oil still floats'), b('Sủi khí H₂', 'H₂ bubbles'), b('Hết lớp dầu, lắc có bọt', 'No oil layer, it foams')],
      ask: b('Cô đun lâu dầu lạc với dung dịch NaOH dư. Để nguội, cô thêm nước ấm rồi lắc. Con sẽ thấy gì?', 'The teacher heats peanut oil with excess NaOH solution for a long time, lets it cool, adds warm water and shakes. What will you see?'),
      why: b('NaOH đã cắt chất béo thành xà phòng và glycerol. Cả hai tan được trong nước ấm.', 'NaOH has cut the fat into soap and glycerol. Both dissolve in warm water.') },
    { id: 'f4', sign: b('Dầu nhờn máy', 'Engine oil'), add: BASE, look: 'float', seen: b('Dầu vẫn nổi', 'It still floats'), answer: 1,
      options: [b('Hết lớp dầu, lắc có bọt', 'No oil layer, it foams'), b('Dầu vẫn nổi như cũ', 'The oil still floats'), b('Sủi khí CO₂', 'CO₂ bubbles')],
      ask: b('Dầu nhờn máy gồm các hydrocarbon lấy từ dầu mỏ. Cô đun lâu dầu này với dung dịch NaOH dư, để nguội, thêm nước ấm rồi lắc. Con sẽ thấy gì?', 'Engine oil is a mix of hydrocarbons from petroleum. The teacher heats it with excess NaOH solution for a long time, lets it cool, adds warm water and shakes. What will you see?'),
      why: b('Dầu nhờn chỉ có C và H, không có nhóm –COO– cho NaOH cắt. Tên có chữ dầu nhưng đây không phải chất béo.', 'This oil has only C and H, with no –COO– group for NaOH to cut. It is called oil, but it is not a fat.') },
    { id: 'f5', sign: b('Lá có lớp sáp', 'Waxy leaf'), add: WATER, look: 'leaf', seen: b('Giọt lăn đi', 'Drops roll off'), answer: 1,
      options: [b('Nước thấm vào lá', 'Water soaks in'), b('Nước vo giọt, lăn đi', 'Drops form and roll off'), b('Nước hoà tan lớp sáp', 'Water dissolves the wax')],
      ask: b('Mặt lá sen có một lớp sáp mỏng. Mưa rơi lên lá thì sao?', 'A lotus leaf has a thin layer of wax on it. What happens when rain falls on the leaf?'),
      why: b('Sáp cũng là lipid, không tan trong nước và đẩy nước ra. Nhờ vậy lá không bị ướt sũng.', 'Wax is a lipid too. It does not dissolve in water and keeps water off, so the leaf does not get soaked.') },
    { id: 'f6', sign: b('Miếng mỡ lợn', 'Piece of lard'), add: b('Nước nóng', 'Hot water'), look: 'float', seen: b('Mỡ lỏng, nổi', 'Melts, floats'), answer: 0,
      options: [b('Chảy lỏng, nổi lên trên', 'It melts and floats'), b('Tan hết vào nước nóng', 'It dissolves completely'), b('Chìm xuống, vẫn rắn', 'It sinks, still solid')],
      ask: b('Cô thả một miếng mỡ lợn rắn vào ống nước nóng 80 °C. Con sẽ thấy gì?', 'The teacher drops a solid piece of lard into a tube of water at 80 °C. What will you see?'),
      why: b('Nóng làm mỡ chảy ra chứ không làm mỡ tan trong nước. Để nguội, lớp mỡ lại đông trên mặt nước.', 'Heat melts the lard but does not make it dissolve in water. When it cools, the fat sets again on top.') }
  ];

  var NEED = { sugar: 4, fat: 4 };
  var model = { test: test, marks: marks, SUGAR: SUGAR, FAT: FAT, NEED: NEED };

  var AGAIN = b(' Con làm đúng một câu mới rồi quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = b(' Con được thử lại các câu còn lại.', ' You can try the remaining ones again.');
  var FREED = b(' Câu làm sai lúc trước đã mở lại.', ' The one you missed is open again.');
  function join(x, y) { return y ? b(x.vi + y.vi, x.en + y.en) : x; }

  function mount(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg;
    KL.ui.addStyle('c9-lipid-sugars-w', '.c9ls .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c9ls .wk-seg button,.c9ls .wk-btn{min-height:46px;min-width:48px}.c9ls .wk-group{margin-top:.6rem}');
    var SET = {
      sugar: { list: SUGAR, task: 'c9ls-t1', go: b('Làm thử và xem', 'Try it and see') },
      fat: { list: FAT, task: 'c9ls-t2', go: b('Làm thử và xem', 'Try it and see') }
    };
    var mode = 'sugar', redraw = [], wrap = h('div.c9ls', null, []);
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

    wrap.appendChild(seg('mode', b('Con thử phần nào?', 'Which part?'), ['sugar', 'fat'], function (v) {
      return { pressed: mode === v, label: v === 'sugar' ? b('Thử đường', 'Test sugars') : b('Thử chất béo', 'Test fats') };
    }, function (v) { mode = v; }));
    ['sugar', 'fat'].forEach(function (kind) { SET[kind].panel = panel(kind); wrap.appendChild(SET[kind].panel); });

    function panel(kind) {
      var set = SET[kind], list = set.list, book = marks(list.map(function (c) { return c.id; }));
      var st = { at: 0, pick: null, seen: false, note: null }, asked = '';
      var pic = S.create(400, 210, { alt: b('Ống nghiệm và tên các chất đem thử; bấm nút rồi mới thấy kết quả', 'A test tube and the names of the substances; the result shows after you press the button') });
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
        var right = st.pick === c.answer, res = book.guess(c.id, right);
        st.seen = true;
        st.note = join(join(b(right ? 'Đúng. ' : 'Chưa đúng. ', right ? 'Right. ' : 'Not yet. '), c.why), right ? (res.freed ? FREED : null) : res.reopened ? REOPEN : AGAIN);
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
        seg(kind + '-pick', b('Con đoán', 'Your guess'), [0, 1, 2], function (i) { return { pressed: st.pick === i, label: cur().options[i] }; }, function (i) {
          if (st.seen && open(cur().id)) st.seen = false;   // opened again: a new guess starts it afresh
          if (st.seen) { st.note = SEEN; return; }
          st.pick = i; st.note = null;
        }),
        h('div.wk-controls', null, [h('button.wk-btn', { type: 'button', 'data-role': kind + '-go', onclick: function () { go(); render(); } }, [bi(set.go)])]),
        msg]);
      redraw.push(function () {
        var c = cur();
        if (asked !== c.id) { asked = c.id; clear(ask).appendChild(bi(c.ask)); }
        pic.innerHTML = draw(c, st.seen);
        clear(msg).appendChild(bi(st.note || (st.seen ? c.why : b('Đoán rồi bấm nút. Đã đúng ' + book.count() + ' câu, cần ' + NEED[kind] + ' câu.', 'Guess, then press the button. Right so far: ' + book.count() + ', you need ' + NEED[kind] + '.'))));
      });
      return box;
    }

    /* ---------- pictures ---------- */
    var INK = '#0f172a';
    function lab(x, y, t, fill, anchor) { return S.t(x, y, t.vi, t.en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
    /* liquid in the tube from height y down to the bottom */
    function fill(y, colour, cls) { return '<path class="' + cls + '" d="M80,' + y + ' V154 A30,30 0 0 0 140,154 V' + y + ' Z" fill="' + colour + '"/>'; }
    function rings(list, cls, line) { return list.map(function (p) { return '<circle class="' + cls + '" cx="' + p[0] + '" cy="' + p[1] + '" r="' + p[2] + '" fill="#ffffff" stroke="' + line + '" stroke-width="2"/>'; }).join(''); }
    function sugarDots(list) { return list.map(function (p) { return p[2] === 'g' ? '<rect class="glu" x="' + (p[0] - 6) + '" y="' + (p[1] - 6) + '" width="12" height="12" fill="#fde047" stroke="#854d0e" stroke-width="2"/>' : '<circle class="fru" cx="' + p[0] + '" cy="' + p[1] + '" r="6" fill="#86efac" stroke="#166534" stroke-width="2"/>'; }).join(''); }
    function draw(c, done) {
      var out = '<rect width="400" height="210" rx="16" fill="#f8fafc"/>';
      if (c.look === 'leaf') {
        out += '<path d="M16,150 Q90,96 154,150 Q90,186 16,150 Z" fill="#4ade80" stroke="#166534" stroke-width="3"/>';
        out += done ? rings([[60, 122, 9], [96, 116, 11], [152, 166, 8]], 'after', '#0369a1') : rings([[60, 40, 7], [96, 60, 7], [122, 34, 7]], 'before', '#0369a1');
      } else {
        out += '<path d="M78,24 V154 A32,32 0 0 0 142,154 V24" fill="#ffffff" stroke="#334155" stroke-width="3"/>';
        if (!done) out += fill(100, '#e2e8f0', 'before');
        else if (c.look === 'float') out += fill(80, '#fbbf24', 'after') + fill(116, '#bae6fd', 'after') + '<line x1="80" y1="116" x2="140" y2="116" stroke="#92400e" stroke-width="2"/>';
        else if (c.look === 'mix') out += fill(80, '#fde68a', 'after');
        else if (c.look === 'foam') out += fill(96, '#e0f2fe', 'after') + rings([[92, 88, 9], [110, 86, 10], [128, 88, 9], [100, 70, 8], [120, 70, 9], [110, 54, 7]], 'foam', '#64748b');
        else if (c.look === 'silver') out += fill(80, '#94a3b8', 'after') + '<path d="M88,84 V152" stroke="#ffffff" stroke-width="7" stroke-linecap="round"/><path d="M132,84 V130" stroke="#e2e8f0" stroke-width="4" stroke-linecap="round"/>';
        else out += fill(80, '#e0f2fe', 'after');
        if (done && c.look === 'gas') out += rings([[96, 150, 5], [118, 136, 6], [102, 116, 7], [124, 98, 7], [106, 66, 8], [122, 46, 9]], 'bubble', '#0369a1');
        if (done && c.look === 'split') out += sugarDots([[94, 104, 'g'], [122, 112, 'f'], [104, 134, 'f'], [124, 142, 'g'], [96, 158, 'g'], [114, 170, 'f']]);
        if (done && c.look === 'one') out += sugarDots([[94, 104, 'g'], [122, 112, 'g'], [104, 134, 'g'], [124, 142, 'g'], [96, 158, 'g'], [114, 170, 'g']]);
      }
      out += lab(172, 52, c.sign, INK, 'start') + lab(172, 102, b('+ ' + c.add.vi, '+ ' + c.add.en), '#0369a1', 'start');
      return out + (done ? lab(172, 160, c.seen, '#b91c1c', 'start') : lab(172, 160, f('?'), '#b91c1c', 'start'));
    }

    function render() {
      ['sugar', 'fat'].forEach(function (k) { SET[k].panel.hidden = mode !== k; });
      redraw.forEach(function (fn) { fn(); });
    }
    render();
  }

  mount.model = model;
  KL.registerWidget('c9-lipid-sugars/sugar-test', mount);
})(typeof window !== 'undefined' ? window : globalThis);
