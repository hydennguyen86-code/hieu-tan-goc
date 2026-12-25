/* Widget for c9-ethanol: (1) predict the alcohol degree, then dilute; (2) predict how many H atoms sodium replaces.
 * Only the first check of each case counts. Volumes of ethanol and water do not add up: 50 mL + 50 mL give about 96 mL
 * (Waterhouse, Sacks & Jeffery, Understanding Wine Chemistry, Wiley 2016, §1.3; read 2026-12-25). */
(function (root) {
  'use strict';
  var KL = root.KL;

  function degree(vEthanol, vTotal) {
    var ve = Number(vEthanol), vt = Number(vTotal);
    if (!isFinite(ve) || !isFinite(vt) || vt <= 0 || ve < 0) return 0;
    if (ve > vt) ve = vt;
    return Math.round((ve / vt) * 1000) / 10;
  }
  function isAntiseptic(deg) { return deg >= 60 && deg <= 85; }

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

  function deg(n) { return { vi: n + '°', en: n + '°' }; }
  /* v: mL taken, from: its degree (100 = pure ethanol), total: mL of solution at the end. */
  var MIX = [
    { id: 'm1', v: 25, from: 100, total: 50, options: [deg(50), deg(25), deg(75)], answer: 0,
      ask: { vi: 'Rót 25 mL cồn nguyên chất, thêm nước cho đủ 50 mL dung dịch. Được cồn bao nhiêu độ?', en: 'Take 25 mL of pure ethanol and add water up to 50 mL of solution. What is the alcohol degree?' },
      why: { vi: 'Cồn chiếm 25 mL trong 50 mL, tức là 50 mL trong mỗi 100 mL.', en: 'Ethanol is 25 mL out of 50 mL, which is 50 mL in every 100 mL.' } },
    { id: 'm2', v: 40, from: 100, total: 50, options: [deg(10), deg(40), deg(80)], answer: 2,
      ask: { vi: 'Rót 40 mL cồn nguyên chất, thêm nước cho đủ 50 mL dung dịch. Được cồn bao nhiêu độ?', en: 'Take 40 mL of pure ethanol and add water up to 50 mL of solution. What is the alcohol degree?' },
      why: { vi: 'Có 40 mL trong 50 mL. Nếu lấy gấp đôi thành 100 mL thì có 80 mL cồn.', en: 'There are 40 mL in 50 mL. Double it to 100 mL and there are 80 mL of ethanol.' } },
    { id: 'm3', v: 20, from: 100, total: 80, options: [deg(20), deg(33), deg(25)], answer: 2,
      ask: { vi: 'Rót 20 mL cồn nguyên chất, thêm nước cho đủ 80 mL dung dịch. Được cồn bao nhiêu độ?', en: 'Take 20 mL of pure ethanol and add water up to 80 mL of solution. What is the alcohol degree?' },
      why: { vi: 'So cồn với cả dung dịch, không so với riêng phần nước: 20 : 80 · 100 = 25.', en: 'Compare the ethanol with the whole solution, not with the water alone: 20 : 80 · 100 = 25.' } },
    { id: 'm4', v: 50, from: 90, total: 100, options: [deg(50), deg(45), deg(90)], answer: 1,
      ask: { vi: 'Rót 50 mL cồn 90°, thêm nước cho đủ 100 mL dung dịch. Được cồn bao nhiêu độ?', en: 'Take 50 mL of 90° alcohol and add water up to 100 mL of solution. What is the alcohol degree?' },
      why: { vi: '50 mL cồn 90° chỉ có 45 mL cồn nguyên chất. Thêm nước thì 45 mL ấy vẫn còn nguyên.', en: '50 mL of 90° alcohol holds only 45 mL of pure ethanol. Adding water leaves those 45 mL unchanged.' } },
    { id: 'm5', v: 45, from: 100, total: 60, options: [deg(45), deg(75), deg(15)], answer: 1,
      ask: { vi: 'Rót 45 mL cồn nguyên chất, thêm nước cho đủ 60 mL dung dịch. Được cồn bao nhiêu độ?', en: 'Take 45 mL of pure ethanol and add water up to 60 mL of solution. What is the alcohol degree?' },
      why: { vi: 'Cồn chiếm ba phần tư dung dịch, nên trong 100 mL có 75 mL cồn.', en: 'Ethanol is three quarters of the solution, so 100 mL holds 75 mL of ethanol.' } },
    { id: 'm6', v: 50, from: 100, total: 96, water: 50,
      options: [{ vi: 'Hơn 50° một chút', en: 'A little over 50°' }, { vi: 'Đúng 50°', en: 'Exactly 50°' }, { vi: 'Dưới 50° một chút', en: 'A little under 50°' }], answer: 0,
      ask: { vi: 'Lần này con đong riêng 50 mL cồn nguyên chất và 50 mL nước rồi đổ chung. Được cồn bao nhiêu độ?', en: 'This time measure 50 mL of pure ethanol and 50 mL of water separately, then pour them together. What is the degree?' },
      why: { vi: 'Phân tử cồn và nước xếp sát vào nhau nên chỉ còn khoảng 96 mL. Độ cồn khoảng 52°. Vì thế người ta thêm nước cho đủ vạch.', en: 'Ethanol and water molecules pack closer, so only about 96 mL is left. The degree is about 52°. That is why water is added up to a mark.' } }
  ];
  function nh(n) { return n === 0 ? { vi: 'Không nguyên tử nào', en: 'None' } : { vi: n + ' nguyên tử H', en: n + (n === 1 ? ' H atom' : ' H atoms') }; }
  /* chain: atoms on the main line; every C also carries the H atoms that make four bonds. */
  var OHWHY = { vi: 'Nguyên tử H gắn với O bị natri thay, có khí H₂ bay ra. Các nguyên tử H gắn với C vẫn ở nguyên.', en: 'Sodium replaces the H bonded to O, and H₂ gas comes off. The H atoms bonded to C stay.' };
  var SODIUM = [
    { id: 's1', name: 'CH₃–CH₃', chain: 'HCCH', h: 6, picks: [0, 1, 6], answer: 0,
      why: { vi: 'Cả 6 nguyên tử H đều gắn với C. Natri không thay được, không có bọt khí.', en: 'All 6 H atoms are bonded to C. Sodium cannot replace them, so there are no bubbles.' } },
    { id: 's2', name: 'CH₃–OH', chain: 'HCOH', h: 4, picks: [0, 1, 4], answer: 1, why: OHWHY },
    { id: 's3', name: 'CH₃–CH₂–OH', chain: 'HCCOH', h: 6, picks: [6, 1, 0], answer: 1, why: OHWHY },
    { id: 's4', name: 'CH₃–O–CH₃', chain: 'HCOCH', h: 6, picks: [1, 6, 0], answer: 2,
      why: { vi: 'Chất này có O nhưng O nối với hai C, không gắn H nào. Natri không thay được H, không có bọt khí.', en: 'There is an O here, but it joins two C atoms and holds no H. Sodium replaces nothing, so there are no bubbles.' } },
    { id: 's5', name: 'CH₂=CH₂', chain: 'C=C', h: 4, picks: [4, 1, 0], answer: 2,
      why: { vi: 'Có liên kết đôi, nhưng 4 nguyên tử H vẫn gắn với C. Không có bọt khí.', en: 'There is a double bond, but the 4 H atoms are still bonded to C. There are no bubbles.' } },
    { id: 's6', name: 'CH₃–CH₂–CH₂–OH', chain: 'HCCCOH', h: 8, picks: [1, 0, 8], answer: 0, why: OHWHY }
  ];
  SODIUM.forEach(function (c) { c.options = c.picks.map(nh); });

  /** Atoms and bonds of a molecule, centred at x = 200. on = this H sits on O. */
  function molecule(chain) {
    var atoms = [], bonds = [], Y = 112, STEP = 62, UP = 60;
    function atom(s, x, y) { atoms.push({ s: s, x: x, y: y, on: false }); return atoms.length - 1; }
    function bond(a, b, n) {
      bonds.push({ a: a, b: b, n: n || 1 });
      if (atoms[a].s === 'O' && atoms[b].s === 'H') atoms[b].on = true;
    }
    if (chain === 'C=C') {
      var l = atom('C', 160, Y), r = atom('C', 240, Y);
      bond(l, r, 2);
      [[l, 112, Y - 48], [l, 112, Y + 48], [r, 288, Y - 48], [r, 288, Y + 48]].forEach(function (p) { bond(p[0], atom('H', p[1], p[2])); });
      return { atoms: atoms, bonds: bonds };
    }
    var last = -1;
    chain.split('').forEach(function (s, i) {
      var k = atom(s, 200 + (i - (chain.length - 1) / 2) * STEP, Y);
      if (last >= 0) bond(last, k);
      last = k;
    });
    atoms.slice().forEach(function (a, i) { if (a.s === 'C') { bond(i, atom('H', a.x, Y - UP)); bond(i, atom('H', a.x, Y + UP)); } });
    return { atoms: atoms, bonds: bonds };
  }

  var NEED = { mix: 4, sodium: 4 };
  var model = { degree: degree, isAntiseptic: isAntiseptic, marks: marks, MIX: MIX, SODIUM: SODIUM, molecule: molecule, NEED: NEED };

  var AGAIN = { vi: ' Con làm đúng một câu mới rồi quay lại câu này.', en: ' Get a new one right, then come back to this one.' };
  var REOPEN = { vi: ' Con được thử lại các câu còn lại.', en: ' You can try the remaining ones again.' };
  var FREED = { vi: ' Câu làm sai lúc trước đã mở lại.', en: ' The one you missed is open again.' };
  function join(a, b) { return b ? { vi: a.vi + b.vi, en: a.en + b.en } : a; }

  function mount(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg;
    KL.ui.addStyle('c9-ethanol-w', '.c9et .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c9et .wk-seg button,.c9et .wk-btn{min-height:46px;min-width:48px}.c9et .wk-group{margin-top:.6rem}');
    var SET = {
      mix: { list: MIX, task: 'c9et-t1', go: { vi: 'Pha và xem', en: 'Mix and see' } },
      sodium: { list: SODIUM, task: 'c9et-t2', go: { vi: 'Cho natri vào', en: 'Add sodium' } }
    };
    var mode = 'mix', redraw = [], wrap = h('div.c9et', null, []);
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

    wrap.appendChild(seg('mode', { vi: 'Con thử phần nào?', en: 'Which part?' }, ['mix', 'sodium'], function (v) {
      return { pressed: mode === v, label: v === 'mix' ? { vi: 'Pha cồn', en: 'Dilute alcohol' } : { vi: 'Gặp natri', en: 'Meet sodium' } };
    }, function (v) { mode = v; }));

    ['mix', 'sodium'].forEach(function (kind) { SET[kind].panel = panel(kind); wrap.appendChild(SET[kind].panel); });

    function panel(kind) {
      var set = SET[kind], list = set.list, book = marks(list.map(function (c) { return c.id; }));
      var st = { at: 0, pick: null, seen: false, note: null }, asked = '';
      var pic = S.create(400, 224, { alt: kind === 'mix' ? { vi: 'Ống đong cồn và ống 100 mL để so; pha xong mới hiện độ cồn', en: 'A cylinder of alcohol and a 100 mL one to compare; the degree shows after mixing' } : { vi: 'Công thức cấu tạo của chất đang chọn; cho natri vào mới thấy kết quả', en: 'The structure of the chosen substance; the result shows after sodium is added' } });
      pic.setAttribute('data-role', 'picture');
      var ask = h('div.wk-readout', { 'data-role': kind + '-ask' }, []), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': kind + '-msg' }, []);
      var WAIT = { vi: 'Câu này đang để sau. Con làm đúng một câu mới đã.', en: 'This one is waiting. Get a new one right first.' };
      var SEEN = { vi: 'Câu này con thử rồi. Chọn câu khác nhé.', en: 'You have tried this one. Pick another.' };
      function cur() { return list[st.at]; }
      function open(id) { return !book.ok[id] && !book.lock[id]; }
      function go() {
        var c = cur();
        if (st.seen) { st.note = SEEN; return; }
        if (st.pick === null) { st.note = { vi: 'Con đoán trước đã.', en: 'Make a guess first.' }; return; }
        var right = st.pick === c.answer, res = book.guess(c.id, right);
        st.seen = true;
        st.note = join(join({ vi: right ? 'Đúng. ' : 'Chưa đúng. ', en: right ? 'Right. ' : 'Not yet. ' }, c.why), right ? (res.freed ? FREED : null) : res.reopened ? REOPEN : AGAIN);
        if (book.count() >= NEED[kind]) ctx.done(set.task);
      }
      var box = h('div', { 'data-role': 'panel-' + kind }, [
        seg(kind + '-case', { vi: 'Chọn câu', en: 'Pick a case' }, list.map(function (_, i) { return i; }), function (i) {
          var id = list[i].id, m = book.ok[id] ? 'ok' : book.lock[id] ? 'lock' : '', t = m === 'ok' ? ' ✓' : m ? ' ✗' : '', n = list[i].name || String(i + 1);
          return { pressed: st.at === i, mark: m, label: { vi: n + t, en: n + t } };
        }, function (i) {
          if (st.at === i && st.seen) return;
          if (book.lock[list[i].id]) { st.note = WAIT; return; }
          st.at = i; st.pick = null; st.note = null; st.seen = !open(list[i].id);
        }),
        ask, pic,
        seg(kind + '-pick', { vi: 'Con đoán', en: 'Your guess' }, [0, 1, 2], function (i) { return { pressed: st.pick === i, label: cur().options[i] }; }, function (i) {
          if (st.seen && open(cur().id)) st.seen = false;   // opened again: a new guess starts it afresh
          if (st.seen) { st.note = SEEN; return; }
          st.pick = i; st.note = null;
        }),
        h('div.wk-controls', null, [h('button.wk-btn', { type: 'button', 'data-role': kind + '-go', onclick: function () { go(); render(); } }, [bi(set.go)])]),
        msg]);
      redraw.push(function () {
        var c = cur();
        if (asked !== c.id) {
          asked = c.id;
          clear(ask).appendChild(bi(c.ask || { vi: 'Cho natri tiếp xúc với ' + c.name + '. Mỗi phân tử có mấy nguyên tử H bị natri thay?', en: 'Sodium touches ' + c.name + '. How many H atoms of each molecule does sodium replace?' }));
        }
        pic.innerHTML = kind === 'mix' ? drawMix(c, st.seen) : drawSodium(c, st.seen);
        clear(msg).appendChild(bi(st.note || (st.seen ? c.why : { vi: 'Đoán rồi bấm nút. Đã đúng ' + book.count() + ' câu, cần ' + NEED[kind] + ' câu.', en: 'Guess, then press the button. Right so far: ' + book.count() + ', you need ' + NEED[kind] + '.' })));
      });
      return box;
    }

    /* ---------- pictures ---------- */
    var BG = '<rect width="400" height="224" rx="16" fill="#f8fafc"/>', U = 1.4, FLOOR = 200, INK = '#0f172a';
    function lab(x, y, s, fill, anchor) { return S.t(x, y, s, s, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
    function top(v) { return Math.round((FLOOR - v * U) * 10) / 10; }
    function liquid(x, v, fill, cls) { return '<rect class="' + cls + '" x="' + x + '" y="' + top(v) + '" width="60" height="' + Math.round(v * U * 10) / 10 + '" fill="' + fill + '"/>'; }
    function glass(x) { return '<path d="M' + x + ',52 V200 H' + (x + 60) + ' V52" fill="none" stroke="#334155" stroke-width="3"/>'; }
    function mark(x, v) { return '<path class="mark" d="M' + x + ',' + top(v) + ' h66" fill="none" stroke="#b91c1c" stroke-width="2.5" stroke-dasharray="7 5"/>'; }
    function ticks(x) { var s = ''; for (var v = 10; v <= 100; v += 10) s += '<path d="M' + (x + 60) + ',' + top(v) + ' h-12" stroke="#334155" stroke-width="2"/>'; return s; }
    function drawMix(c, done) {
      var pure = c.v * c.from / 100, d = Math.round(degree(pure, c.total)), out = BG;
      if (!done) {
        out += liquid(90, c.v, '#c4b5fd', 'ethanol') + glass(90) + lab(80, top(c.v / 2) + 8, c.v + ' mL', '#5b21b6', 'end');
        if (c.from < 100) out += lab(120, top(c.v / 2) + 8, c.from + '°');
        if (c.water) return out + lab(200, 164, '+') + liquid(250, c.water, '#bae6fd', 'water') + glass(250) + lab(320, top(c.water / 2) + 8, c.water + ' mL', '#075985', 'start');
        return out + mark(90, c.total) + lab(164, top(c.total) + 8, c.total + ' mL', '#b91c1c', 'start') + glass(270) + ticks(270) + lab(300, 40, '100 mL') + lab(340, 134, '?', '#5b21b6', 'start');
      }
      return out + liquid(90, c.total, '#ddd6fe', 'solution') + glass(90) + mark(90, c.total) + lab(164, top(c.total) + 8, c.total + ' mL', '#b91c1c', 'start') +
        liquid(270, 100, '#bae6fd', 'water') + liquid(270, d, '#c4b5fd', 'share') + glass(270) + ticks(270) + lab(300, 40, '100 mL') + lab(340, top(d / 2) + 8, d + '°', '#5b21b6', 'start');
    }
    function drawSodium(c, done) {
      var m = molecule(c.chain), out = BG, FILL = { C: '#e2e8f0', H: '#ffffff', O: '#fecaca' };
      m.bonds.forEach(function (b) {
        var p = m.atoms[b.a], q = m.atoms[b.b], l = Math.hypot(q.x - p.x, q.y - p.y), ux = (q.x - p.x) / l, uy = (q.y - p.y) / l;
        (b.n === 2 ? [-5, 5] : [0]).forEach(function (o) {
          out += '<line class="bond" x1="' + (p.x + 19 * ux - o * uy).toFixed(1) + '" y1="' + (p.y + 19 * uy + o * ux).toFixed(1) + '" x2="' + (q.x - 19 * ux - o * uy).toFixed(1) + '" y2="' + (q.y - 19 * uy + o * ux).toFixed(1) + '" stroke="#334155" stroke-width="3"/>';
        });
      });
      m.atoms.forEach(function (a) {
        if (done && a.on) {
          out += '<rect class="sodium" x="' + (a.x - 24) + '" y="' + (a.y - 20) + '" width="48" height="40" rx="6" fill="#fde68a" stroke="#92400e" stroke-width="3"/>' + lab(a.x, a.y + 8, 'Na');
          [[-8, 44, 6], [6, 62, 8], [-6, 84, 10]].forEach(function (b) { out += '<circle class="bubble" cx="' + (a.x + b[0]) + '" cy="' + (a.y - b[1]) + '" r="' + b[2] + '" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/>'; });
        } else out += '<circle class="atom" cx="' + a.x + '" cy="' + a.y + '" r="19" fill="' + FILL[a.s] + '" stroke="#334155" stroke-width="2"/>' + lab(a.x, a.y + 8, a.s);
      });
      return out;
    }

    function render() {
      SET.mix.panel.hidden = mode !== 'mix'; SET.sodium.panel.hidden = mode !== 'sodium';
      redraw.forEach(function (f) { f(); });
    }
    render();
  }

  mount.model = model;
  KL.registerWidget('c9-ethanol/alcohol-degree', mount);
})(typeof window !== 'undefined' ? window : globalThis);
