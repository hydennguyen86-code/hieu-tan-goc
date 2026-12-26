/* Widget for c8-wastewater: guess first, then see. Game 1: add something, filter: where is the metal now?
 * Game 2: read the pH and the dissolved metal: what does this tank need next? Only the first guess of each case counts. */
(function (root) {
  'use strict';
  var KL = root.KL;
  var NEED = 4;
  /** the rule of game 2, made up and said so in the intro */
  var RULE = { low: 6, high: 9, metal: 1 };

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

  /* ---------- game 1: solid = how many of the 6 metal dots stay on the paper ---------- */
  var PLACE = {
    paper: { vi: 'Ở lại trên giấy', en: 'It stays on the paper' },
    split: { vi: 'Mỗi nơi một phần', en: 'Some in each place' },
    water: { vi: 'Theo nước xuống cốc', en: 'It goes into the cup' }
  };
  var FILTERS = [
    { id: 'iron', name: { vi: 'Sắt + NaOH', en: 'Iron + NaOH' }, kind: { vi: 'Nước có FeCl₃ đã tan. Cô cho NaOH vừa đủ. Fe(OH)₃ không tan.', en: 'The water has dissolved FeCl₃. The teacher adds just enough NaOH. Fe(OH)₃ is insoluble.' }, metal: { vi: 'sắt', en: 'iron' }, result: 'paper', solid: 6, order: ['water', 'paper', 'split'],
      why: { vi: 'Sắt đã thành hạt rắn Fe(OH)₃, to hơn lỗ giấy.', en: 'The iron is now in solid Fe(OH)₃ grains, bigger than the holes in the paper.' } },
    { id: 'salt', name: { vi: 'Đồng + KCl', en: 'Copper + KCl' }, kind: { vi: 'Nước có CuSO₄ đã tan. Cô cho thêm KCl. CuCl₂ và K₂SO₄ đều tan.', en: 'The water has dissolved CuSO₄. The teacher adds KCl. CuCl₂ and K₂SO₄ are both soluble.' }, metal: { vi: 'đồng', en: 'copper' }, result: 'water', solid: 0, order: ['paper', 'water', 'split'],
      why: { vi: 'Không có chất nào không tan, nên giấy chẳng giữ được gì.', en: 'Nothing insoluble forms, so the paper has nothing to hold.' } },
    { id: 'layers', name: { vi: 'Ba lớp giấy', en: 'Three papers' }, kind: { vi: 'Nước có NiSO₄ đã tan. Cô không thêm gì, chỉ lọc qua ba lớp giấy.', en: 'The water has dissolved NiSO₄. The teacher adds nothing and filters it through three sheets of paper.' }, metal: { vi: 'nickel', en: 'nickel' }, result: 'water', solid: 0, order: ['water', 'split', 'paper'],
      why: { vi: 'Ion nickel nhỏ hơn lỗ giấy rất nhiều. Thêm lớp giấy cũng vậy.', en: 'Nickel ions are far smaller than the holes. More sheets change nothing.' } },
    { id: 'half', name: { vi: 'Thiếu NaOH', en: 'Too little NaOH' }, kind: { vi: 'Nước có CuCl₂ đã tan. Cô cho NaOH chỉ đủ phản ứng với một nửa.', en: 'The water has dissolved CuCl₂. The teacher adds only enough NaOH for half of it.' }, metal: { vi: 'đồng', en: 'copper' }, result: 'split', solid: 3, order: ['split', 'paper', 'water'],
      why: { vi: 'Một nửa đồng thành hạt rắn. Nửa kia vẫn tan nên lọt qua giấy.', en: 'Half the copper becomes solid. The other half stays dissolved and passes through.' } },
    { id: 'cloudy', name: { vi: 'Nước đục', en: 'Cloudy water' }, kind: { vi: 'Nước vừa có hạt Cu(OH)₂ lơ lửng, vừa có CuSO₄ đã tan. Cô lọc luôn.', en: 'The water has floating grains of Cu(OH)₂ and also dissolved CuSO₄. The teacher filters it right away.' }, metal: { vi: 'đồng', en: 'copper' }, result: 'split', solid: 3, order: ['paper', 'water', 'split'],
      why: { vi: 'Giấy giữ hạt lơ lửng, còn phần đã tan thì chảy qua.', en: 'The paper holds the floating grains. The dissolved part runs through.' } },
    { id: 'sulfate', name: { vi: 'Chì + Na₂SO₄', en: 'Lead + Na₂SO₄' }, kind: { vi: 'Nước có Pb(NO₃)₂ đã tan. Cô cho Na₂SO₄ vừa đủ. PbSO₄ không tan.', en: 'The water has dissolved Pb(NO₃)₂. The teacher adds just enough Na₂SO₄. PbSO₄ is insoluble.' }, metal: { vi: 'chì', en: 'lead' }, result: 'paper', solid: 6, order: ['split', 'water', 'paper'],
      why: { vi: 'Không cứ phải là hydroxide. Muối không tan cũng bị giấy giữ lại.', en: 'It need not be a hydroxide. The paper holds an insoluble salt too.' } }
  ];

  /* ---------- game 2: ph and metal (mg/L, dissolved) of a filtered tank ---------- */
  var NEXT = {
    base: { vi: 'Thêm base, rồi lọc', en: 'Add base, then filter' },
    acid: { vi: 'Thêm ít acid', en: 'Add a little acid' },
    go: { vi: 'Xả được rồi', en: 'It can go' }
  };
  function num(v) { return { vi: String(v).replace('.', ','), en: String(v) }; }
  var TANKS = [
    { id: 'rinse', name: { vi: 'Bể 1', en: 'Tank 1' }, ph: 3, metal: 8, kind: { vi: 'Nước rửa vừa ra khỏi xưởng mạ.', en: 'Rinse water straight from the plating shop.' }, result: 'base', order: ['acid', 'go', 'base'],
      why: { vi: 'Nước còn chua và còn nhiều kim loại tan. Base khử acid và tách kim loại ra.', en: 'It is acidic and full of dissolved metal. Base removes the acid and brings the metal out.' } },
    { id: 'strong', name: { vi: 'Bể 2', en: 'Tank 2' }, ph: 11, metal: 0.4, kind: { vi: 'Nước đã lọc hết hạt rắn.', en: 'All the solid has been filtered out.' }, result: 'acid', order: ['acid', 'base', 'go'],
      why: { vi: 'Kim loại đã đạt, nhưng nước còn nhiều base, hại sinh vật dưới sông.', en: 'The metal is low enough, but there is too much base, which harms river life.' } },
    { id: 'fine', name: { vi: 'Bể 3', en: 'Tank 3' }, ph: 7.5, metal: 0.2, kind: { vi: 'Nước đã lọc và đã trung hoà.', en: 'Filtered and neutralised.' }, result: 'go', order: ['go', 'acid', 'base'],
      why: { vi: 'Cả hai số đều đạt mức của trò chơi.', en: 'Both readings meet the rule of the game.' } },
    { id: 'seven', name: { vi: 'Bể 4', en: 'Tank 4' }, ph: 7, metal: 6, kind: { vi: 'Nước trong veo, không màu.', en: 'Clear, colourless water.' }, result: 'base', order: ['go', 'base', 'acid'],
      why: { vi: 'pH đẹp và nước trong không nói gì về kim loại đã tan. Số đo kim loại còn cao.', en: 'A nice pH and clear water say nothing about dissolved metal. That reading is still high.' } },
    { id: 'edge', name: { vi: 'Bể 5', en: 'Tank 5' }, ph: 8.5, metal: 0.8, kind: { vi: 'Nước đã lọc, hơi có màu vàng của lá cây rụng.', en: 'Filtered, slightly yellow from fallen leaves.' }, result: 'go', order: ['acid', 'go', 'base'],
      why: { vi: 'Hai số đều nằm trong mức. Ở đây ta xét theo số đo, không theo màu.', en: 'Both readings are within the rule. Here we judge by the readings, not the colour.' } },
    { id: 'lime', name: { vi: 'Bể 6', en: 'Tank 6' }, ph: 10.5, metal: 0.6, kind: { vi: 'Nước đã lọc, công nhân lỡ tay cho dư vôi tôi.', en: 'Filtered, but a worker put in too much slaked lime.' }, result: 'acid', order: ['base', 'go', 'acid'],
      why: { vi: 'Chỉ có pH vượt mức. Một ít acid sẽ trung hoà phần base dư.', en: 'Only the pH is over. A little acid neutralises the extra base.' } }
  ];
  /** what the two readings call for */
  function verdict(ph, metal) { return metal > RULE.metal ? 'base' : ph > RULE.high ? 'acid' : ph < RULE.low ? 'base' : 'go'; }

  function reached(list, ok) {
    var got = list.filter(function (c) { return ok[c.id]; }), kinds = {};
    got.forEach(function (c) { kinds[c.result] = true; });
    return [got.length >= NEED, got.length >= NEED && Object.keys(kinds).length === 3];
  }

  /* ---------- pictures ---------- */
  var INK = '#0f172a', BACK = '<rect width="400" height="240" rx="16" fill="#e8edf4"/>';
  function text(x, y, vi, en, size, fill, anchor) { return KL.svg.t(x, y, vi, en, { size: size || 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function dot(x, y, cls) { return '<circle class="' + cls + '" cx="' + x + '" cy="' + y + '" r="7" fill="#b45309" stroke="#0f172a" stroke-width="1.5"/>'; }
  var ON_PAPER = [[112, 72], [128, 72], [120, 58], [104, 57], [136, 57], [120, 87]], IN_CUP = [[88, 200], [112, 208], [136, 198], [152, 210], [98, 217], [126, 218]];
  function drawFilter(c, open) {
    var s = BACK + '<path d="M56,24 L112,104 V126 h16 V104 L184,24 Z" fill="#ffffff" stroke="#475569" stroke-width="4" stroke-linejoin="round"/>' +
      '<rect x="70" y="182" width="100" height="44" fill="#bfdbfe"/><path d="M68,144 V228 H172 V144" fill="none" stroke="#475569" stroke-width="4" stroke-linejoin="round"/>' +
      text(212, 62, 'Trên giấy', 'On the paper', 22, INK, 'start') + text(212, 190, 'Trong cốc', 'In the cup', 22, INK, 'start');
    if (!open) return s + text(120, 78, '?', '?', 30) + text(120, 213, '?', '?', 30);
    ON_PAPER.slice(0, c.solid).forEach(function (p) { s += dot(p[0], p[1], 'solid'); });
    IN_CUP.slice(0, 6 - c.solid).forEach(function (p) { s += dot(p[0], p[1], 'ion'); });
    return s;
  }
  /** two scales: pH 2 to 12 (x = 50 + 30 a unit), metal 0 to 10 mg/L (x = 50 + 30 a unit); green = allowed in this game */
  function phX(v) { return 50 + (v - 2) * 30; }
  function mX(v) { return 50 + v * 30; }
  function row(y, x, from, to, ends) {
    return '<rect class="fine" x="' + from + '" y="' + y + '" width="' + (to - from) + '" height="18" fill="#86efac"/><path d="M50,' + (y + 18) + ' H350" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>' +
      '<path class="now" data-x="' + x + '" d="M' + x + ',' + (y - 18) + ' V' + (y + 12) + ' m-7,-9 l7,9 l7,-9" fill="none" stroke="#b91c1c" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' + ends.map(function (e) { return text(e[0], y + 44, e[1], e[1]); }).join('');
  }
  function drawTank(c, open) {
    var p = num(c.ph), m = num(c.metal);
    var s = BACK.replace('240', '284') + text(24, 32, 'pH: ' + p.vi, 'pH: ' + p.en, 22, INK, 'start') +
      row(88, phX(c.ph), phX(RULE.low), phX(RULE.high), [[phX(2), '2'], [phX(6), '6'], [phX(9), '9'], [phX(12), '12']]) +
      text(24, 168, 'Kim loại: ' + m.vi + ' mg/L', 'Metal: ' + m.en + ' mg/L', 22, INK, 'start') + row(226, mX(c.metal), mX(0), mX(RULE.metal), [[mX(0), '0'], [mX(1), '1'], [mX(5), '5'], [mX(10), '10']]);
    return open ? s + '<g class="verdict" data-k="' + c.result + '"><circle cx="366" cy="28" r="17" fill="' + (c.result === 'go' ? '#15803d' : '#b45309') + '"/><path d="' + (c.result === 'go' ? 'M358,28 l6,7 l11,-13' : 'M366,18 v11 M366,36 v1') + '" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>' : s;
  }

  var GAMES = {
    filter: { tasks: ['filter-four', 'filter-all'], list: FILTERS, height: 240, tab: { vi: 'Lọc thử', en: 'Filter it' }, pickCase: { vi: 'Cô làm thế nào?', en: 'What does the teacher do?' }, labels: PLACE,
      ask: function (c) { return { vi: c.kind.vi + ' Lọc xong, ' + c.metal.vi + ' ở đâu?', en: c.kind.en + ' After filtering, where is the ' + c.metal.en + '?' }; }, draw: drawFilter,
      alt: { vi: 'Phễu lót giấy lọc và cốc hứng bên dưới; đoán xong mới hiện các chấm kim loại', en: 'A funnel with filter paper and a cup below; the metal dots show only after the guess' } },
    tank: { tasks: ['tank-four', 'tank-all'], list: TANKS, height: 284, tab: { vi: 'Đọc số đo', en: 'Read the meters' }, pickCase: { vi: 'Xem bể nào?', en: 'Which tank?' }, labels: NEXT,
      ask: function (c) { return { vi: c.kind.vi + ' Con xem hai số đo. Việc tiếp theo là gì?', en: c.kind.en + ' Look at the two readings. What comes next?' }; }, draw: drawTank,
      alt: { vi: 'Hai thang đo của bể nước: pH và kim loại đã tan. Phần xanh lá là mức cho phép của trò chơi', en: 'Two scales for the tank: pH and dissolved metal. Green is what the game allows' } }
  };

  function waterLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg;
    KL.ui.addStyle('c8-wastewater-w', '.c8ww .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8ww .wk-seg{flex-wrap:wrap}.c8ww .wk-seg button{min-height:46px;min-width:48px}.c8ww .wk-group{margin-top:.6rem}');
    var wrap = h('div.c8ww'), redraw = [], mode = 'filter';
    host.appendChild(wrap);

    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v);
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== o.label.vi) { clear(b.el).appendChild(bi(o.label)); b.was = o.label.vi; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))]);
    }

    wrap.appendChild(seg('mode', { vi: 'Con chơi trò nào?', en: 'Which game?' }, ['filter', 'tank'], function (v) { return { pressed: mode === v, label: GAMES[v].tab }; }, function (v) { mode = v; }));

    Object.keys(GAMES).forEach(function (key) {
      var g = GAMES[key], st = { at: 0, pick: null, seen: null, note: null }, b = marks(g.list.map(function (c) { return c.id; }));
      function now() { return g.list[st.at]; }
      function full(c) { return { vi: g.labels[c.result].vi + '. ' + c.why.vi, en: g.labels[c.result].en + '. ' + c.why.en }; }
      var WAIT = { vi: 'Câu này đang để sau. Con đoán đúng một câu mới đã.', en: 'This one is waiting. Get a new one right first.' };
      var pic = S.create(400, g.height, { alt: g.alt });
      pic.setAttribute('data-role', 'picture');
      var ask = h('div.wk-readout', { 'data-role': 'ask-' + key }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg-' + key });
      var panel = h('div', { 'data-role': 'panel-' + key }, [
        seg(key + '-case', g.pickCase, g.list.map(function (_, i) { return i; }), function (i) {
          var c = g.list[i], m = b.ok[c.id] ? 'ok' : b.lock[c.id] ? 'lock' : '', t = m === 'ok' ? ' ✓' : m ? ' ✗' : '';
          return { pressed: st.at === i, mark: m, label: { vi: c.name.vi + t, en: c.name.en + t } };
        }, function (i) {
          st.at = i; st.pick = null; st.note = null; st.seen = null;
          if (b.ok[now().id]) { st.seen = now().id; st.note = full(now()); }
          if (b.lock[now().id]) st.note = WAIT;
        }),
        ask, pic,
        seg(key + '-pick', { vi: 'Con đoán', en: 'Your guess' }, [0, 1, 2], function (i) { return { pressed: st.pick === i, label: g.labels[now().order[i]] }; }, function (i) {
          var c = now(), right = c.order[i] === c.result, res, f = full(c), tail;
          if (b.lock[c.id]) { st.note = WAIT; return; }
          if (b.ok[c.id]) { st.note = { vi: 'Câu này con đã đoán đúng. Con chọn câu khác nhé.', en: 'You already have this one. Pick another.' }; return; }
          res = b.guess(c.id, right); st.pick = i; st.seen = c.id;
          tail = right ? (res.freed ? { vi: ' Câu sai lúc trước đã mở lại.', en: ' The one you missed is open again.' } : { vi: '', en: '' })
            : res.reopened ? { vi: ' Con được thử lại các câu còn lại.', en: ' You can try the remaining ones again.' } : { vi: ' Con đoán đúng một câu mới rồi quay lại câu này.', en: ' Get a new one right, then come back to this one.' };
          st.note = { vi: (right ? 'Đúng. ' : 'Chưa đúng. ') + f.vi + tail.vi, en: (right ? 'Right. ' : 'Not yet. ') + f.en + tail.en };
          reached(g.list, b.ok).forEach(function (yes, k) { if (yes) ctx.done(g.tasks[k]); });
        }),
        msg]);
      wrap.appendChild(panel);
      var was = '';
      redraw.push(function () {
        var c = now();
        panel.hidden = mode !== key;
        pic.innerHTML = g.draw(c, st.seen === c.id);
        if (was !== c.id) { clear(ask).appendChild(bi(g.ask(c))); was = c.id; }
        clear(msg).appendChild(bi(st.note || { vi: 'Đoán trước, rồi mới thấy kết quả. Đã đúng ' + b.count() + ' câu.', en: 'Guess first, then see the result. Right so far: ' + b.count() + '.' }));
      });
    });
    function render() { redraw.forEach(function (f) { f(); }); }
    render();
    return { destroy: function () {} };
  }

  waterLab.model = { marks: marks, FILTERS: FILTERS, TANKS: TANKS, NEED: NEED, RULE: RULE, verdict: verdict, reached: reached };
  KL.registerWidget('c8-wastewater/water-lab', waterLab);
})(typeof window !== 'undefined' ? window : globalThis);
