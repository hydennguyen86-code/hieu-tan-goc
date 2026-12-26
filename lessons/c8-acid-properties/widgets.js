/* Widget for c8-acid-properties: guess first, then see. Game 1: what a metal and a dilute acid give. Game 2: read the salt left behind, name the acid.
 * Only the first guess of each case counts. The particle picture is a simple model: 4 H⁺ in the beaker. */
(function (root) {
  'use strict';
  var KL = root.KL, NEED = 4;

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

  /* ---------- game 1: h2 = salt + hydrogen, water = salt + water (never right here), none = no reaction ---------- */
  var METALS = [
    { id: 'Mg', metal: 'Mg', acid: 'HCl', salt: 'MgCl₂', result: 'h2', order: ['h2', 'none', 'water'],
      why: b('Mg thay chỗ H trong acid: Mg + 2HCl → MgCl₂ + H₂.', 'Mg takes the place of H in the acid: Mg + 2HCl → MgCl₂ + H₂.') },
    { id: 'Ag', metal: 'Ag', acid: 'H₂SO₄', salt: 'Ag₂SO₄', result: 'none', order: ['h2', 'water', 'none'],
      why: b('Bạc cũng như đồng, không thay được chỗ của H trong acid loãng.', 'Silver is like copper: it cannot take the place of H in a dilute acid.') },
    { id: 'Fe', metal: 'Fe', acid: 'H₂SO₄', salt: 'FeSO₄', result: 'h2', order: ['water', 'none', 'h2'],
      why: b('Acid khác, cách phản ứng vẫn vậy: Fe + H₂SO₄ → FeSO₄ + H₂.', 'Another acid, the same kind of reaction: Fe + H₂SO₄ → FeSO₄ + H₂.') },
    { id: 'Cu', metal: 'Cu', acid: 'CH₃COOH', salt: '(CH₃COO)₂Cu', result: 'none', order: ['water', 'none', 'h2'],
      why: b('Đổi sang acid trong giấm, đồng vẫn không đẩy được H ra.', 'Even with the acid in vinegar, copper cannot push H out.') },
    { id: 'Zn', metal: 'Zn', acid: 'CH₃COOH', salt: '(CH₃COO)₂Zn', result: 'h2', order: ['none', 'h2', 'water'],
      why: b('Acid này yếu nên bọt lên chậm, nhưng vẫn phản ứng: Zn + 2CH₃COOH → (CH₃COO)₂Zn + H₂.', 'This acid is weak, so bubbles come slowly, but it still reacts: Zn + 2CH₃COOH → (CH₃COO)₂Zn + H₂.') },
    { id: 'Au', metal: 'Au', acid: 'HCl', salt: 'AuCl₃', result: 'none', order: ['none', 'water', 'h2'],
      why: b('Vàng rất khó phản ứng. HCl loãng không làm gì được vàng.', 'Gold hardly ever reacts. Dilute HCl does nothing to it.') }
  ];
  function metalLabel(c, k) {
    return k === 'none' ? b('Không phản ứng', 'No reaction') : k === 'h2' ? b(c.salt + ' và khí H₂', c.salt + ' and H₂ gas') : b(c.salt + ' và nước', c.salt + ' and water');
  }

  /* ---------- game 2: the salt keeps the acid's own part ---------- */
  var ACIDS = { HCl: 'Cl', 'H₂SO₄': 'SO₄', 'CH₃COOH': 'CH₃COO' };
  var JOBS = [
    { id: 'battery', salt: 'PbSO₄', result: 'H₂SO₄', order: ['HCl', 'H₂SO₄', 'CH₃COOH'], name: b('Ắc quy', 'Battery'),
      say: b('Ắc quy xe máy hết điện. Trên các bản chì có thêm chất rắn PbSO₄.', 'A motorbike battery has run down. Its lead plates now carry solid PbSO₄.'),
      why: b('Ắc quy chì chứa dung dịch H₂SO₄. Dung dịch này ăn da, chỉ thợ mới mở.', 'Lead batteries hold H₂SO₄ solution. It burns skin, so only a mechanic opens one.') },
    { id: 'steel', salt: 'FeCl₂', result: 'HCl', order: ['HCl', 'CH₃COOH', 'H₂SO₄'], name: b('Tấm thép', 'Steel sheet'),
      say: b('Nhà máy nhúng thép vào bể acid cho sạch bề mặt. Trong bể có thêm muối FeCl₂.', 'A factory dips steel in an acid bath to clean it. The bath now holds the salt FeCl₂.'),
      why: b('Nhiều nhà máy thép làm sạch bề mặt bằng HCl.', 'Many steel plants clean the surface with HCl.') },
    { id: 'kettle', salt: '(CH₃COO)₂Ca', result: 'CH₃COOH', order: ['CH₃COOH', 'H₂SO₄', 'HCl'], name: b('Ấm nước', 'Kettle'),
      say: b('Người lớn ngâm ấm cho tan cặn trắng. Nước ngâm có muối (CH₃COO)₂Ca.', 'An adult soaks a kettle to remove white scale. The water now holds (CH₃COO)₂Ca.'),
      why: b('Đó là acid trong giấm ăn.', 'That is the acid in vinegar.') },
    { id: 'stomach', salt: 'CaCl₂', result: 'HCl', order: ['H₂SO₄', 'CH₃COOH', 'HCl'], name: b('Dạ dày', 'Stomach'),
      say: b('Viên thuốc chứa CaCO₃ xuống tới dạ dày thì gặp acid ở đó, tạo muối CaCl₂.', 'A tablet of CaCO₃ reaches the stomach, meets the acid there and forms CaCl₂.'),
      why: b('Dạ dày tự tiết ra HCl để giúp tiêu hoá và diệt bớt vi khuẩn.', 'The stomach makes its own HCl to help digestion and kill many germs.') },
    { id: 'fert', salt: 'CaSO₄', result: 'H₂SO₄', order: ['CH₃COOH', 'HCl', 'H₂SO₄'], name: b('Phân lân', 'Fertilizer'),
      say: b('Nhà máy trộn quặng phosphate với một acid để làm phân superphosphate. Trong bao phân có cả CaSO₄.', 'A factory mixes phosphate rock with an acid to make superphosphate. The bag also contains CaSO₄.'),
      why: b('Làm phân bón là việc dùng nhiều H₂SO₄ nhất.', 'Making fertilizer uses more H₂SO₄ than any other job.') },
    { id: 'nail', salt: '(CH₃COO)₂Zn', result: 'CH₃COOH', order: ['HCl', 'CH₃COOH', 'H₂SO₄'], name: b('Đinh kẽm', 'Zinc nail'),
      say: b('Một đinh mạ kẽm rơi vào hũ dưa ngâm giấm. Nước trong hũ có thêm muối (CH₃COO)₂Zn.', 'A zinc-coated nail falls into a jar of vinegar pickles. The liquid now holds (CH₃COO)₂Zn.'),
      why: b('Đây là acid của giấm. Hũ dưa này phải bỏ đi.', 'This is the acid of vinegar. The jar must be thrown away.') }
  ];
  function jobWhy(c) {
    var part = ACIDS[c.result];
    return b(c.salt + ' có gốc ' + part + ', nên acid là ' + c.result + '. ' + c.why.vi, c.salt + ' contains the ' + part + ' part, so the acid is ' + c.result + '. ' + c.why.en);
  }

  /* ---------- pictures ---------- */
  var BG = '<rect width="400" height="230" rx="16" fill="#f8fafc"/>', INK = '#0f172a', GLASS = '#475569', RED = '#b91c1c', BLUE = '#1d4ed8';
  var COLOR = { Mg: '#cbd5e1', Ag: '#e2e8f0', Fe: '#64748b', Cu: '#c2410c', Zn: '#94a3b8', Au: '#eab308' };
  var IONS = [[126, 96], [126, 140], [274, 96], [274, 140]];
  function text(x, y, vi, en, fill, size) { return KL.svg.t(x, y, vi, en, { size: size || 22, weight: 700, fill: fill || INK }); }
  function line(d, c, w) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function plus(p) {
    var x = p[0], y = p[1];
    return '<circle class="h-ion" cx="' + x + '" cy="' + y + '" r="10" fill="#fecaca" stroke="' + RED + '" stroke-width="2"/>' + line('M' + (x - 5) + ',' + y + ' H' + (x + 5) + ' M' + x + ',' + (y - 5) + ' V' + (y + 5), RED, 2);
  }
  function h2(x, y) { return '<g class="h2">' + [-7, 7].map(function (d) { return '<circle cx="' + (x + d) + '" cy="' + y + '" r="9" fill="#ffffff" stroke="' + BLUE + '" stroke-width="2.5"/>'; }).join('') + '</g>'; }
  function atom(x, y, c, cls) { return '<circle class="' + cls + '" cx="' + x + '" cy="' + y + '" r="12" fill="' + c + '" stroke="' + INK + '" stroke-width="2"/>'; }
  function drawMetal(c, open) {
    var col = COLOR[c.metal], go = open && c.result === 'h2', lump = [[164, 172], [188, 172], [212, 172], [236, 172]].concat(go ? [] : [[188, 150], [212, 150]]);
    var s = BG + '<rect x="103" y="76" width="194" height="110" fill="#e0f2fe"/>' + line('M100,40 V188 H300 V40', GLASS, 4) + text(50, 160, c.metal, c.metal) + text(200, 216, c.acid, c.acid);
    s += lump.map(function (p) { return atom(p[0], p[1], col, 'solid'); }).join('');
    if (go) return s + atom(128, 120, col, 'gone') + atom(272, 120, col, 'gone') + h2(170, 96) + h2(230, 58) + text(350, 66, 'H₂', 'H₂', BLUE);
    return s + IONS.map(plus).join('') + (open ? '' : text(350, 122, '?', '?', INK, 30)) + text(50, 104, 'H⁺', 'H⁺', RED);
  }
  function icon(id) {   // about 130 wide, centred on x = 95
    if (id === 'battery') return '<rect x="35" y="70" width="120" height="78" rx="6" fill="#334155" stroke="' + INK + '" stroke-width="2"/><rect x="50" y="56" width="22" height="14" fill="#b91c1c"/><rect x="118" y="56" width="22" height="14" fill="#1d4ed8"/>' + line('M52,92 H70 M61,83 V101 M120,92 H138', '#ffffff', 4);
    if (id === 'steel') return '<path d="M35,130 L70,72 H155 L120,130 Z" fill="#94a3b8" stroke="' + INK + '" stroke-width="2"/>' + line('M66,116 L88,84 M98,116 L118,84', '#e2e8f0', 5);
    if (id === 'kettle') return '<path d="M55,148 L62,80 H128 L135,148 Z" fill="#cbd5e1" stroke="' + INK + '" stroke-width="2"/>' + line('M62,92 L36,78 M130,90 Q168,96 136,136 M84,70 H106', INK, 5);
    if (id === 'stomach') return '<path d="M82,50 V82 Q58,92 58,118 Q60,152 98,152 Q140,150 140,104 Q138,72 106,78 V50 Z" fill="#fda4af" stroke="#9f1239" stroke-width="3"/>';
    if (id === 'fert') return '<path d="M50,62 Q95,74 140,62 L146,150 H44 Z" fill="#fef3c7" stroke="#92400e" stroke-width="3"/>' + line('M95,136 V104 M95,116 Q76,114 74,98 M95,112 Q114,110 116,94', '#15803d', 5);
    return '<path d="M52,74 H138 V140 Q138,150 128,150 H62 Q52,150 52,140 Z" fill="#ecfccb" stroke="' + INK + '" stroke-width="2"/><rect x="58" y="60" width="74" height="14" fill="#a16207"/>' + line('M80,96 L112,134 M74,102 L86,90', '#64748b', 6);
  }
  function drawJob(c, open) {
    var s = BG + icon(c.id) + text(280, 62, c.salt, c.salt, BLUE) + KL.svg.arrow(280, 84, 280, 124, '#0f766e') + '<rect x="200" y="134" width="160" height="56" rx="10" fill="#ffffff" stroke="' + INK + '" stroke-width="2"/>';
    return s + (open ? text(280, 170, c.result, c.result, RED) : text(280, 172, '?', '?', INK, 30));
  }

  var GAMES = [
    { task: 'c8ac-t1', list: METALS, name: b('Kim loại gặp acid', 'Metal meets acid'), caseLabel: b('Con chọn cặp', 'Pick a pair'),
      chip: function (c) { return b(c.metal + ' + ' + c.acid, c.metal + ' + ' + c.acid); },
      ask: function (c) { return b('Thả ' + c.metal + ' vào ' + c.acid + ' loãng. Con đoán được gì?', 'Drop ' + c.metal + ' into dilute ' + c.acid + '. What do you get?'); },
      label: metalLabel, why: function (c) { var k = metalLabel(c, c.result); return b(k.vi + '. ' + c.why.vi, k.en + '. ' + c.why.en); }, draw: drawMetal,
      alt: b('Cốc acid có bốn ion H⁺ và một mẩu kim loại; đoán xong mới hiện kết quả', 'A beaker of acid with four H⁺ ions and a piece of metal; the result shows only after the guess') },
    { task: 'c8ac-t2', list: JOBS, name: b('Tìm acid qua muối', 'Find the acid from its salt'), caseLabel: b('Con chọn nơi', 'Pick a place'),
      chip: function (c) { return c.name; }, ask: function (c) { return b(c.say.vi + ' Acid nào đã ở đó?', c.say.en + ' Which acid was there?'); },
      label: function (c, k) { return b(k, k); }, why: jobWhy, draw: drawJob,
      alt: b('Đồ vật, công thức muối và ô trống ghi tên acid; đoán xong mới hiện', 'The object, the formula of the salt and an empty box for the acid, filled only after the guess') }
  ];

  function acidBench(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg, redraw = [], mode = 0;
    KL.ui.addStyle('c8-acid-properties-w', '.c8ac .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8ac .wk-seg{flex-wrap:wrap}.c8ac .wk-seg button{min-height:46px;min-width:48px}.c8ac .wk-group{margin-top:.6rem}');
    var wrap = h('div.c8ac');
    host.appendChild(wrap);
    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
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
    wrap.appendChild(seg('mode', b('Con chơi trò nào?', 'Which game?'), [0, 1], function (v) { return { pressed: mode === v, label: GAMES[v].name }; }, function (v) { mode = v; }));

    GAMES.forEach(function (g, key) {
      var st = { at: 0, pick: null, seen: null, note: null }, m = marks(g.list.map(function (c) { return c.id; }));
      var WAIT = b('Câu này đang để sau. Con đoán đúng một câu mới đã.', 'This one is waiting. Get a new one right first.');
      function now() { return g.list[st.at]; }
      var pic = S.create(400, 230, { alt: g.alt }), ask = h('div.wk-readout', { 'data-role': 'ask-' + key }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg-' + key }), was = '';
      pic.setAttribute('data-role', 'picture');
      var panel = h('div', { 'data-role': 'panel-' + key }, [
        seg('case-' + key, g.caseLabel, g.list.map(function (_, i) { return i; }), function (i) {
          var id = g.list[i].id, k = m.ok[id] ? 'ok' : m.lock[id] ? 'lock' : '', t = k === 'ok' ? ' ✓' : k ? ' ✗' : '', n = g.chip(g.list[i]);
          return { pressed: st.at === i, mark: k, label: b(n.vi + t, n.en + t) };
        }, function (i) {
          st.at = i; st.pick = null; st.note = null; st.seen = null;
          if (m.ok[now().id]) { st.seen = now().id; st.note = g.why(now()); }
          if (m.lock[now().id]) st.note = WAIT;
        }),
        ask, pic,
        seg('pick-' + key, b('Con đoán', 'Your guess'), [0, 1, 2], function (i) { return { pressed: st.pick === i, label: g.label(now(), now().order[i]) }; }, function (i) {
          var c = now(), right = c.order[i] === c.result, f = g.why(c), res, tail;
          if (m.lock[c.id]) { st.note = WAIT; return; }
          if (m.ok[c.id]) { st.note = b('Câu này con đã đoán đúng. Con chọn câu khác nhé.', 'You already have this one. Pick another.'); return; }
          res = m.guess(c.id, right); st.pick = i; st.seen = c.id;
          tail = right ? (res.freed ? b(' Câu sai lúc trước đã mở lại.', ' The one you missed is open again.') : b('', ''))
            : res.reopened ? b(' Con được thử lại các câu còn lại.', ' You can try the remaining ones again.') : b(' Con đoán đúng một câu mới rồi quay lại câu này.', ' Get a new one right, then come back to this one.');
          st.note = b((right ? 'Đúng. ' : 'Chưa đúng. ') + f.vi + tail.vi, (right ? 'Right. ' : 'Not yet. ') + f.en + tail.en);
          if (m.count() >= NEED) ctx.done(g.task);
        }),
        msg]);
      wrap.appendChild(panel);
      redraw.push(function () {
        var c = now();
        panel.hidden = mode !== key;
        pic.innerHTML = g.draw(c, st.seen === c.id);
        if (was !== c.id) { clear(ask).appendChild(bi(g.ask(c))); was = c.id; }
        clear(msg).appendChild(bi(st.note || b('Đoán trước, rồi mới thấy kết quả. Đã đúng ' + m.count() + ' câu.', 'Guess first, then see the result. Right so far: ' + m.count() + '.')));
      });
    });
    function render() { redraw.forEach(function (f) { f(); }); }
    render();
    return { destroy: function () {} };
  }
  acidBench.model = { NEED: NEED, METALS: METALS, JOBS: JOBS, ACIDS: ACIDS, GAMES: GAMES, metalLabel: metalLabel, marks: marks };
  KL.registerWidget('c8-acid-properties/acid-bench', acidBench);
})(typeof window !== 'undefined' ? window : globalThis);
