/* Widget for c9-organic-alkanes: guess first, then see. Game 1: how many H atoms a skeleton needs so that every atom has all its bonds.
 * Game 2: alkane, another organic compound, or inorganic. Only the first guess of each case counts. */
(function (root) {
  'use strict';
  var KL = root.KL;
  var NAMES = { 1: 'Methane', 2: 'Ethane', 3: 'Propane', 4: 'Butane' };
  function sub(num) { return String(num).replace(/\d/g, function (c) { return '₀₁₂₃₄₅₆₇₈₉'.charAt(+c); }); }

  function formula(n) {
    var k = Math.max(1, Math.min(10, Math.round(Number(n) || 1))), h = 2 * k + 2;
    var f = (k === 1 ? 'CH' : 'C' + sub(k) + 'H') + sub(h);
    var condensed = k === 1 ? 'CH₄' : k <= 4 ? 'CH₃' + new Array(k - 1).join('–CH₂') + '–CH₃' : f;
    return { n: k, h: h, formula: f, ascii: (k === 1 ? 'CH' : 'C' + k + 'H') + h, name: NAMES[k] || ('C' + k + ' alkane'), condensed: condensed, singleBonds: 3 * k + 1 };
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

  var NEED = 4;
  function b2(s) { return { vi: s, en: s }; }

  /* ---------- game 1: fill in the H atoms. atoms [symbol, x, y], bonds [from, to, order], hs [atom, dx, dy] ---------- */
  var VALENCE = { C: 4, O: 2, Cl: 1, H: 1 };
  var U = [0, -50], D = [0, 50], L = [-50, 0], R = [50, 0];
  function around(list) { var out = []; list.forEach(function (v, i) { v.forEach(function (d) { out.push([i, d[0], d[1]]); }); }); return out; }
  var BUILD = [
    { id: 'm1', name: 'C–C–C', f: 'C₃H₈', picks: [6, 12, 8], atoms: [['C', 130, 115], ['C', 200, 115], ['C', 270, 115]], bonds: [[0, 1, 1], [1, 2, 1]], hs: around([[L, U, D], [U, D], [R, U, D]]),
      why: { vi: 'C ở giữa đã nối với hai C nên chỉ còn chỗ cho 2 H. Mỗi C ở đầu còn chỗ cho 3 H.', en: 'The middle C is already joined to two C, so it has room for 2 H. Each end C has room for 3 H.' } },
    { id: 'm2', name: 'C–C–O', f: 'C₂H₆O', picks: [6, 5, 7], atoms: [['C', 130, 115], ['C', 200, 115], ['O', 270, 115]], bonds: [[0, 1, 1], [1, 2, 1]], hs: around([[L, U, D], [U, D], [R]]),
      why: { vi: 'O có hoá trị II, đã nối với C nên còn đúng một chỗ cho H. Hai C nhận 3 H và 2 H.', en: 'O has valence II. One bond goes to C, so one place is left for H. The two C atoms take 3 H and 2 H.' } },
    { id: 'm3', name: 'C–C–Cl', f: 'C₂H₅Cl', picks: [5, 6, 8], atoms: [['C', 130, 115], ['C', 200, 115], ['Cl', 270, 115]], bonds: [[0, 1, 1], [1, 2, 1]], hs: around([[L, U, D], [U, D], []]),
      why: { vi: 'Cl có hoá trị I, nối với C rồi thì hết chỗ. Hai C nhận 3 H và 2 H.', en: 'Cl has valence I. Once joined to C it is full. The two C atoms take 3 H and 2 H.' } },
    { id: 'm4', name: { vi: 'Mạch nhánh', en: 'Branched' }, f: 'C₄H₁₀', picks: [9, 10, 8], atoms: [['C', 120, 85], ['C', 200, 85], ['C', 280, 85], ['C', 200, 150]], bonds: [[0, 1, 1], [1, 2, 1], [1, 3, 1]], hs: around([[L, U, D], [U], [R, U, D], [L, R, D]]),
      why: { vi: 'C ở giữa đã nối với ba C nhưng vẫn còn một chỗ cho H. Ba C ở ngoài, mỗi C nhận 3 H.', en: 'The middle C is joined to three C and still has one place for H. Each of the three outer C takes 3 H.' } },
    { id: 'm5', name: 'C=C–C', f: 'C₃H₆', picks: [8, 6, 7], atoms: [['C', 130, 115], ['C', 200, 115], ['C', 270, 115]], bonds: [[0, 1, 2], [1, 2, 1]], hs: around([[[-38, -36], [-38, 36]], [U], [R, U, D]]),
      why: { vi: 'Liên kết đôi dùng hết hai hoá trị của mỗi C. Vì thế từ trái sang, ba C nhận 2 H, 1 H và 3 H.', en: 'A double bond uses two valences of each C. So from the left the three C atoms take 2 H, 1 H and 3 H.' } },
    { id: 'm6', name: { vi: 'Mạch vòng', en: 'Ring' }, f: 'C₃H₆', picks: [8, 4, 6], atoms: [['C', 200, 76], ['C', 152, 158], ['C', 248, 158]], bonds: [[0, 1, 1], [1, 2, 1], [0, 2, 1]], hs: around([[[-46, -28], [46, -28]], [L, [-14, 48]], [R, [14, 48]]]),
      why: { vi: 'Trong vòng, C nào cũng nối với hai C khác. Mỗi C còn chỗ cho 2 H, không có đầu mạch để thêm H.', en: 'In a ring every C is joined to two others. Each has room for 2 H, and there are no chain ends to take more.' } }
  ];
  BUILD.forEach(function (c) {
    c.count = c.hs.length; c.options = c.picks.map(function (n) { return b2(n + ' H'); }); c.answer = c.picks.indexOf(c.count);
    c.ask = { vi: 'Khung này còn thiếu các nguyên tử H. Phải gắn thêm mấy H thì nguyên tử nào cũng đủ hoá trị?', en: 'The H atoms are missing from this skeleton. How many H must be added so that every atom has its full valence?' };
    c.full = { vi: c.count + ' H, công thức phân tử ' + c.f + '. ' + c.why.vi, en: c.count + ' H, molecular formula ' + c.f + '. ' + c.why.en };
  });

  /* ---------- game 2: which group ---------- */
  var GROUP = { alk: { vi: 'Alkane', en: 'Alkane' }, org: { vi: 'Hữu cơ, không phải alkane', en: 'Organic, not an alkane' }, ino: { vi: 'Vô cơ', en: 'Inorganic' } };
  var SORT = [
    { id: 's1', f: 'CH₃–CH₃', out: 'alk', picks: ['alk', 'org', 'ino'], vi: 'Ethane, có một ít trong khí thiên nhiên', en: 'Ethane, a small part of natural gas',
      why: { vi: 'Chỉ có C và H, mạch hở, liên kết nào cũng là liên kết đơn.', en: 'Only C and H, an open chain, and every bond is single.' } },
    { id: 's2', f: 'NaHCO₃', out: 'ino', picks: ['org', 'ino', 'alk'], vi: 'Baking soda trong bếp', en: 'Baking soda in the kitchen',
      why: { vi: 'Có cả C và H, nhưng đây là muối hydrogencarbonate, cùng họ với muối carbonate nên xếp vào vô cơ.', en: 'It has both C and H, but it is a hydrogencarbonate salt, a relative of the carbonates, so it counts as inorganic.' } },
    { id: 's3', f: 'CO(NH₂)₂', out: 'org', picks: ['ino', 'org', 'alk'], vi: 'Phân đạm urea bón ruộng', en: 'Urea, a fertiliser for fields',
      why: { vi: 'Trông như muối, nhưng urea là hợp chất của carbon và không phải muối carbonate. Có O và N nên không phải alkane.', en: 'It looks like a salt, yet urea is a carbon compound and not a carbonate. It has O and N, so it is not an alkane.' } },
    { id: 's4', f: 'CH₃–CH(CH₃)–CH₃', out: 'alk', picks: ['org', 'ino', 'alk'], vi: 'Isobutane, chất làm lạnh trong nhiều tủ lạnh', en: 'Isobutane, the coolant in many fridges',
      why: { vi: 'Mạch có nhánh vẫn là mạch hở. Chất này chỉ có C, H và liên kết đơn.', en: 'A branched chain is still an open chain. This one has only C, H and single bonds.' } },
    { id: 's5', f: 'CH₂=CH₂', out: 'org', picks: ['alk', 'ino', 'org'], vi: 'Ethylene, khí do quả chín toả ra', en: 'Ethylene, a gas given off by ripe fruit',
      why: { vi: 'Đúng là chỉ có C và H, nhưng giữa hai C là liên kết đôi.', en: 'It does have only C and H, but the bond between the two C atoms is double.' } },
    { id: 's6', f: 'CaCO₃', out: 'ino', picks: ['ino', 'alk', 'org'], vi: 'Chất chính trong vỏ trứng', en: 'The main substance in eggshell',
      why: { vi: 'Do con gà tạo ra nhưng đây là muối carbonate, thuộc nhóm ngoại lệ.', en: 'A hen makes it, but it is a carbonate salt, one of the exceptions.' } }
  ];
  SORT.forEach(function (c) {
    c.name = c.f; c.options = c.picks.map(function (k) { return GROUP[k]; }); c.answer = c.picks.indexOf(c.out);
    c.ask = { vi: c.vi + '. Con xếp chất này vào nhóm nào?', en: c.en + '. Which group does it belong to?' };
    c.full = { vi: GROUP[c.out].vi + '. ' + c.why.vi, en: GROUP[c.out].en + '. ' + c.why.en };
  });

  /* ---------- pictures ---------- */
  var INK = '#0f172a', GREY = '#334155', BLUE = '#1d4ed8', AMBER = '#92400e';
  function text(x, y, vi, en, fill, size) { return KL.svg.t(x, y, vi, en, { size: size || 22, weight: 700, fill: fill || INK }); }
  function bond(a, b, order, cls, color) {
    var dx = b[1] - a[1], dy = b[2] - a[2], d = Math.hypot(dx, dy), p = a[0].length > 1 ? 23 : 17, q = b[0].length > 1 ? 23 : 17, s = '', off = order === 2 ? [-4, 4] : [0];
    off.forEach(function (o) {
      var nx = -dy / d * o, ny = dx / d * o;
      s += '<line class="' + cls + '" x1="' + (a[1] + dx / d * p + nx).toFixed(1) + '" y1="' + (a[2] + dy / d * p + ny).toFixed(1) + '" x2="' + (b[1] - dx / d * q + nx).toFixed(1) + '" y2="' + (b[2] - dy / d * q + ny).toFixed(1) + '" stroke="' + color + '" stroke-width="3"/>';
    });
    return s;
  }
  function drawBuild(c, open) {
    var s = '<rect width="400" height="232" rx="16" fill="#f8fafc"/>';
    c.bonds.forEach(function (b) { s += bond(c.atoms[b[0]], c.atoms[b[1]], b[2], 'bd', INK); });
    c.atoms.forEach(function (a) { s += text(a[1], a[2] + 8, a[0], a[0]); });
    if (!open) return s + text(352, 44, '? H', '? H', AMBER, 26);
    c.hs.forEach(function (h) { var a = c.atoms[h[0]], b = ['H', a[1] + h[1], a[2] + h[2]]; s += bond(a, b, 1, 'bh', BLUE) + text(b[1], b[2] + 8, 'H', 'H', BLUE); });
    return s + text(350, 214, c.f, c.f);
  }
  function drawSort(c, open) {
    function zone(k, x, y, w, h, fill) { var hit = open && c.out === k; return '<rect class="zone ' + k + (hit ? ' hit' : '') + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="' + (hit ? '#fde68a' : fill) + '" stroke="' + (hit ? AMBER : GREY) + '" stroke-width="' + (hit ? 5 : 2) + '"/>'; }
    var s = '<rect width="400" height="260" rx="16" fill="#f8fafc"/>' + text(200, 40, c.f, c.f, INK, 24) +
      zone('org', 10, 62, 246, 186, '#ecfdf5') + zone('alk', 26, 152, 160, 84, '#d1fae5') + zone('ino', 266, 62, 124, 186, '#f1f5f9') +
      text(90, 98, 'Hữu cơ', 'Organic') + text(106, 182, 'Alkane', 'Alkanes') + text(328, 98, 'Vô cơ', 'Inorganic');
    if (!open) return s + text(360, 42, '?', '?', AMBER, 28);
    var at = { alk: [106, 222], org: [218, 142], ino: [328, 170] }[c.out];
    return s + '<circle class="mark" cx="' + at[0] + '" cy="' + at[1] + '" r="9" fill="#b91c1c" stroke="' + INK + '" stroke-width="2"/>';
  }

  var GAMES = {
    build: { task: 'c9oa-t1', list: BUILD, height: 232, draw: drawBuild, tab: { vi: 'Gắn H', en: 'Add the H' },
      rule: { vi: 'Số gạch nối của mỗi nguyên tử: C có 4, O có 2, H có 1, Cl có 1. Liên kết đôi tính là 2 gạch.', en: 'Bonds for each atom: C has 4, O has 2, H has 1, Cl has 1. A double bond counts as 2.' },
      alt: { vi: 'Khung phân tử chưa có H; đoán xong các nguyên tử H mới hiện ra', en: 'A molecule skeleton without H; the H atoms appear after the guess' } },
    sort: { task: 'c9oa-t2', list: SORT, height: 260, draw: drawSort, tab: { vi: 'Xếp nhóm', en: 'Sort' },
      rule: { vi: 'Hữu cơ là hợp chất của carbon, trừ CO, CO₂, muối carbonate… Alkane chỉ gồm C và H, mạch hở, toàn liên kết đơn.', en: 'Organic means a compound of carbon, except CO, CO₂, carbonate salts… Alkanes have only C and H, an open chain and single bonds only.' },
      alt: { vi: 'Ba vùng: vô cơ, hữu cơ, và alkane nằm trong hữu cơ; đoán xong mới hiện chỗ của chất', en: 'Three areas: inorganic, organic, and alkanes inside organic; the place of the substance shows after the guess' } }
  };
  var model = { formula: formula, marks: marks, NEED: NEED, VALENCE: VALENCE, BUILD: BUILD, SORT: SORT };

  function mount(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg;
    KL.ui.addStyle('c9-organic-alkanes-w', '.c9oa .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c9oa .wk-seg button{min-height:46px;min-width:48px}.c9oa .wk-group{margin-top:.6rem}');
    var wrap = h('div.c9oa', null, []), redraw = [], mode = 'build';
    host.appendChild(wrap);

    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }, []) }; });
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
    wrap.appendChild(seg('mode', { vi: 'Con chơi trò nào?', en: 'Which game?' }, ['build', 'sort'], function (v) { return { pressed: mode === v, label: GAMES[v].tab }; }, function (v) { mode = v; }));

    Object.keys(GAMES).forEach(function (key) {
      var g = GAMES[key], st = { at: 0, pick: null, seen: false, note: null }, book = marks(g.list.map(function (c) { return c.id; })), was = '';
      var WAIT = { vi: 'Câu này đang để sau. Con đoán đúng một câu mới đã.', en: 'This one is waiting. Get a new one right first.' };
      function now() { return g.list[st.at]; }
      var pic = S.create(400, g.height, { alt: g.alt });
      pic.setAttribute('data-role', 'picture');
      var ask = h('div.wk-readout', { 'data-role': key + '-ask' }, []), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': key + '-msg' }, []);
      g.panel = h('div', { 'data-role': 'panel-' + key }, [
        h('p', { 'data-role': key + '-rule' }, [bi(g.rule)]),
        seg(key + '-case', { vi: 'Chọn câu', en: 'Pick a case' }, g.list.map(function (_, i) { return i; }), function (i) {
          var c = g.list[i], m = book.ok[c.id] ? 'ok' : book.lock[c.id] ? 'lock' : '', t = m === 'ok' ? ' ✓' : m ? ' ✗' : '', n = c.name.vi ? c.name : b2(c.name);
          return { pressed: st.at === i, mark: m, label: { vi: n.vi + t, en: n.en + t } };
        }, function (i) {
          st.at = i; st.pick = null; st.note = null; st.seen = false;
          if (book.ok[now().id]) { st.seen = true; st.note = now().full; }
          if (book.lock[now().id]) st.note = WAIT;
        }),
        ask, pic,
        seg(key + '-pick', { vi: 'Con đoán', en: 'Your guess' }, [0, 1, 2], function (i) { return { pressed: st.pick === i, label: now().options[i] }; }, function (i) {
          var c = now(), right = i === c.answer, res, tail;
          if (book.lock[c.id]) { st.note = WAIT; return; }
          if (book.ok[c.id]) { st.note = { vi: 'Câu này con đã đoán đúng. Con chọn câu khác nhé.', en: 'You already have this one. Pick another.' }; return; }
          res = book.guess(c.id, right); st.pick = i; st.seen = true;
          tail = right ? (res.freed ? { vi: ' Câu sai lúc trước đã mở lại.', en: ' The one you missed is open again.' } : { vi: '', en: '' })
            : res.reopened ? { vi: ' Con được thử lại các câu còn lại.', en: ' You can try the remaining ones again.' } : { vi: ' Con đoán đúng một câu mới rồi quay lại câu này.', en: ' Get a new one right, then come back to this one.' };
          st.note = { vi: (right ? 'Đúng. ' : 'Chưa đúng. ') + c.full.vi + tail.vi, en: (right ? 'Right. ' : 'Not yet. ') + c.full.en + tail.en };
          if (book.count() >= NEED) ctx.done(g.task);
        }),
        msg]);
      wrap.appendChild(g.panel);
      redraw.push(function () {
        var c = now();
        g.panel.hidden = mode !== key;
        if (was !== c.id) { was = c.id; clear(ask).appendChild(bi(c.ask)); }
        pic.innerHTML = g.draw(c, st.seen);
        clear(msg).appendChild(bi(st.note || { vi: 'Con chọn một ô để đoán. Đã đúng ' + book.count() + ' câu, cần ' + NEED + ' câu.', en: 'Press a box to guess. Right so far: ' + book.count() + ', you need ' + NEED + '.' }));
      });
    });
    function render() { redraw.forEach(function (f) { f(); }); }
    render();
  }

  mount.model = model;
  KL.registerWidget('c9-organic-alkanes/alkane-builder', mount);
})(typeof window !== 'undefined' ? window : globalThis);
