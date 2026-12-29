/* Widget for b8-blood-groups: predict where red cells clump, first in a blood-group test (anti-A, anti-B), then in a red-cell transfusion.
 * Every guess comes before its result; only the first guess of a case counts. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function q(vi, en) { return { vi: vi, en: en }; }

  var ANTIGENS = { A: ['A'], B: ['B'], AB: ['A', 'B'], O: [] };
  function antibodies(group) { return ['A', 'B'].filter(function (k) { return ANTIGENS[group].indexOf(k) < 0; }); }
  /** Antigens of the donor's red cells that meet an antibody of the patient; [] = no clumping. */
  function meets(patient, donor) { return antibodies(patient).filter(function (k) { return ANTIGENS[donor].indexOf(k) >= 0; }); }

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

  var DROPS = { A: q('Chỉ giọt anti-A dính', 'Only the anti-A drop'), B: q('Chỉ giọt anti-B dính', 'Only the anti-B drop'), AB: q('Cả hai giọt dính', 'Both drops'), O: q('Không giọt nào dính', 'Neither drop') };
  var GIVES = { none: q('Không dính', 'No clumping'), A: q('Dính, vì anti-A gặp A', 'Clumps: anti-A meets A'), B: q('Dính, vì anti-B gặp B', 'Clumps: anti-B meets B') };
  var TESTS = [
    { id: 'd1', cells: 'B', options: ['AB', 'A', 'B', 'O'], answer: 2, why: q('Hồng cầu này chỉ có B, nên chỉ anti-B bám được. Đây là nhóm B.', 'These cells carry only B, so only anti-B can stick. This is group B.') },
    { id: 'd2', cells: 'O', options: ['O', 'B', 'AB', 'A'], answer: 0, why: q('Hồng cầu này trơn, kháng thể không có chỗ bám. Đây là nhóm O.', 'These cells are bare, so the antibodies have nothing to stick to. This is group O.') },
    { id: 'd3', cells: 'A', options: ['B', 'AB', 'O', 'A'], answer: 3, why: q('Hồng cầu này chỉ có A, nên chỉ anti-A bám được. Đây là nhóm A.', 'These cells carry only A, so only anti-A can stick. This is group A.') },
    { id: 'd4', cells: 'AB', options: ['A', 'AB', 'O', 'B'], answer: 1, why: q('Hồng cầu này có cả A và B, nên kháng thể nào cũng bám được. Đây là nhóm AB.', 'These cells carry both A and B, so each antibody can stick. This is group AB.') }
  ];
  var GIFTS = [
    { id: 'g1', patient: 'A', donor: 'B', options: ['B', 'none', 'A'], answer: 0, why: q('Người bệnh có anti-B, hồng cầu trong túi có B.', 'The patient has anti-B, and the cells in the bag carry B.') },
    { id: 'g2', patient: 'B', donor: 'O', options: ['A', 'B', 'none'], answer: 2, why: q('Người bệnh có anti-A, nhưng hồng cầu trong túi không có A.', 'The patient has anti-A, but the cells in the bag carry no A.') },
    { id: 'g3', patient: 'O', donor: 'A', options: ['none', 'B', 'A'], answer: 2, why: q('Người bệnh có cả hai loại kháng thể, anti-A bám vào A của túi máu.', 'The patient has both antibodies, and anti-A sticks to the A in the bag.') },
    { id: 'g4', patient: 'AB', donor: 'B', options: ['B', 'none', 'A'], answer: 1, why: q('Người bệnh không có anti-A, anti-B nên không gì bám vào hồng cầu lạ.', 'The patient has neither anti-A nor anti-B, so nothing sticks to the new cells.') },
    { id: 'g5', patient: 'B', donor: 'AB', options: ['none', 'A', 'B'], answer: 1, why: q('Hồng cầu trong túi cũng có B, nhưng còn có A cho anti-A bám vào.', 'The cells in the bag carry B too, but they also carry A, and anti-A sticks to it.') },
    { id: 'g6', patient: 'O', donor: 'B', options: ['B', 'A', 'none'], answer: 0, why: q('Người bệnh có cả hai loại kháng thể, anti-B bám vào B của túi máu.', 'The patient has both antibodies, and anti-B sticks to the B in the bag.') }
  ];
  var GAMES = [
    { id: 'test', task: 'b8bg-t1', need: 3, name: q('Thử nhóm máu', 'Test the group'), names: DROPS, cases: TESTS },
    { id: 'give', task: 'b8bg-t2', need: 4, name: q('Truyền hồng cầu', 'Give red cells'), names: GIVES, cases: GIFTS }
  ];
  function ask(c) {
    return c.cells ? q('Nhỏ mẫu máu này vào anti-A và anti-B. Giọt nào sẽ dính cụm?', 'This blood goes into anti-A and anti-B. Which drop will clump?')
      : q('Người bệnh nhóm ' + c.patient + ' được truyền hồng cầu nhóm ' + c.donor + '. Hồng cầu trong túi có bị dính không?', 'A group ' + c.patient + ' patient is given group ' + c.donor + ' red cells. Will the cells from the bag clump?');
  }

  var INK = '#0f172a', RED = '#b91c1c', DARK = '#7f1d1d', BLUE = '#2563eb', BROWN = '#b45309';
  function lab(x, y, vi, en, fill) { return KL.svg.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK }); }
  function mark(x, y, k, s) {
    if (k === 'B') return '<circle class="ag" data-k="B" cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + (s * 0.85).toFixed(1) + '" fill="' + BLUE + '" stroke="#ffffff" stroke-width="1.5"/>';
    return '<polygon class="ag" data-k="A" points="' + x.toFixed(1) + ',' + (y - s).toFixed(1) + ' ' + (x + s).toFixed(1) + ',' + (y + s * 0.8).toFixed(1) + ' ' + (x - s).toFixed(1) + ',' + (y + s * 0.8).toFixed(1) + '" fill="#f59e0b" stroke="' + INK + '" stroke-width="1.5"/>';
  }
  function cell(cx, cy, r, g) {
    var kinds = ANTIGENS[g], n = kinds.length > 1 ? 8 : 6, s = '<g class="cell" data-g="' + g + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#ef4444" stroke="' + DARK + '" stroke-width="2.5"/><circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.42).toFixed(1) + '" fill="#f87171"/>';
    if (kinds.length) for (var i = 0; i < n; i++) { var a = i * 2 * Math.PI / n - Math.PI / 2; s += mark(cx + r * Math.cos(a), cy + r * Math.sin(a), kinds[i % kinds.length], Math.max(5, r * 0.27)); }
    return s + '</g>';
  }
  function anti(x, y, k, deg) {
    function tip(tx) { return k === 'B' ? '<circle cx="' + tx + '" cy="-15" r="5" fill="#ffffff" stroke="' + BLUE + '" stroke-width="3"/>' : '<polygon points="' + tx + ',-21 ' + (tx + 6) + ',-10 ' + (tx - 6) + ',-10" fill="#ffffff" stroke="' + BROWN + '" stroke-width="3"/>'; }
    return '<g class="anti" data-k="' + k + '" transform="translate(' + x + ' ' + y + ') rotate(' + (deg || 0) + ')"><path d="M0,16 V0 L-10,-10 M0,0 L10,-10" fill="none" stroke="' + (k === 'B' ? BLUE : BROWN) + '" stroke-width="4" stroke-linecap="round"/>' + tip(-11) + tip(11) + '</g>';
  }
  function clump(cx, cy, g, k) {
    return '<g class="clump">' + [[0, 0], [-41, -8], [40, -14], [-23, 36], [24, 35], [-2, -42]].map(function (p) { return cell(cx + p[0], cy + p[1], 15, g); }).join('') + anti(cx - 23, cy - 24, k, 315) + anti(cx + 22, cy - 26, k, 45) + anti(cx + 1, cy + 28, k, 0) + '</g>';
  }
  function drop(cx, cy, r, state) {   // state: null = not known yet, true = clumps, false = even
    var s = '<g class="drop" data-s="' + (state === null ? 'ask' : state ? 'clump' : 'smooth') + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + (state === null ? '#ffffff' : state ? '#fee2e2' : '#f87171') + '" stroke="' + DARK + '" stroke-width="2.5"' + (state === null ? ' stroke-dasharray="7 5"' : '') + '/>', i, a;
    if (state) [[-0.4, -0.35], [0.38, -0.42], [0.45, 0.3], [-0.3, 0.45], [0.02, -0.02]].forEach(function (p) {
      for (i = 0; i < 5; i++) { a = i * 1.26 + p[0]; s += '<circle cx="' + (cx + r * p[0] + r * 0.11 * Math.cos(a)).toFixed(1) + '" cy="' + (cy + r * p[1] + r * 0.11 * Math.sin(a)).toFixed(1) + '" r="' + (r * 0.12).toFixed(1) + '" fill="#991b1b"/>'; }
    });
    return s + '</g>' + (state === null ? KL.svg.t(cx, cy + 8, '?', '?', { size: 24, weight: 700, fill: RED }) : '');
  }
  function drawTest(c, open) {
    var A = ANTIGENS[c.cells];
    return cell(68, 108, 42, c.cells) + lab(68, 192, 'mẫu máu', 'sample') + KL.svg.arrow(124, 108, 158, 108) +
      KL.svg.t(220, 40, 'anti-A', 'anti-A', { size: 22, weight: 700, fill: INK }) + KL.svg.t(334, 40, 'anti-B', 'anti-B', { size: 22, weight: 700, fill: INK }) +
      drop(220, 108, 46, open ? A.indexOf('A') >= 0 : null) + drop(334, 108, 46, open ? A.indexOf('B') >= 0 : null) +
      (open ? ['A', 'B'].map(function (k, i) { var x = i ? 334 : 220; return A.indexOf(k) >= 0 ? lab(x, 192, 'dính', 'clumps', RED) : lab(x, 192, 'không', 'none', '#166534'); }).join('') : '');
  }
  function drawGift(c, open) {
    var ab = antibodies(c.patient), hit = meets(c.patient, c.donor), s = '';
    s += lab(62, 32, 'túi máu', 'blood bag') + '<rect x="16" y="66" width="92" height="104" rx="14" fill="#fecaca" stroke="' + DARK + '" stroke-width="3"/>' + cell(62, 118, 28, c.donor);
    s += lab(322, 32, 'người bệnh', 'patient') + '<rect class="plasma" x="276" y="66" width="92" height="104" rx="14" fill="#fef9c3" stroke="#a16207" stroke-width="3"/>' +
      (ab.length ? [[301, 104], [342, 104], [301, 148], [342, 148]].map(function (p, i) { return anti(p[0], p[1], ab[i % ab.length]); }).join('') : '');
    s += KL.svg.arrow(114, 118, 130, 118) + KL.svg.arrow(270, 118, 254, 118);
    if (!open) return s + '<circle class="ask" cx="192" cy="118" r="54" fill="#ffffff" stroke="#64748b" stroke-width="2.5" stroke-dasharray="7 5"/>' + KL.svg.t(192, 126, '?', '?', { size: 24, weight: 700, fill: RED });
    if (hit.length) return s + clump(192, 118, c.donor, hit[0]) + lab(192, 206, 'dính cụm', 'clumps', RED);
    return s + '<g class="free">' + [[166, 82], [220, 92], [162, 142], [216, 152]].map(function (p) { return cell(p[0], p[1], 15, c.donor); }).join('') + '</g>' + lab(192, 206, 'không dính', 'no clumps', '#166534');
  }

  var AGAIN = q(' Con đoán đúng một ca mới rồi hãy quay lại ca này.', ' Get a new case right, then come back to this one.');
  var REOPEN = q(' Các ca còn lại đã mở lại, con bấm vào một ca để thử tiếp.', ' The remaining cases are open again. Press one to go on.');
  var FREED = q(' Ca đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-blood-groups-w', '.b8bg .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8bg .wk-seg{flex-wrap:wrap}.b8bg .wk-seg button{min-height:46px;min-width:48px}.b8bg .wk-seg button[hidden]{display:none}.b8bg .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8bg'), redraw = [];
    container.appendChild(wrap);

    /** A labelled group of buttons, made once; look(value) is read again after each press, null = not used in this game. */
    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v);
          b.el.hidden = !o;
          if (!o) return;
          var key = o.label.vi + '|' + o.label.en;
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== key) { clear(b.el).appendChild(bi(o.label)); b.was = key; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))]);
    }
    var pic = KL.svg.create(400, 240, { alt: q('Hồng cầu và kháng thể của ca đang chọn; đoán xong mới hiện chỗ dính cụm', 'Red cells and antibodies of this case; clumping shows only after the guess') });
    pic.setAttribute('data-role', 'picture');
    var say = h('div.wk-readout', { 'data-role': 'ask' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1], function (i) { return { pressed: st.game === i, label: GAMES[i].name }; }, function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Ca số', 'Case'), [0, 1, 2, 3, 4, 5], function (i) {
      var c = GAMES[st.game].cases[i];
      if (!c) return null;
      var b = book[st.game], m = b.ok[c.id] ? 'ok' : b.lock[c.id] ? 'lock' : '', t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
      return { pressed: st.at[st.game] === i, mark: m, label: q(t, t) };
    }, function (i) {
      var g = st.game, id = GAMES[g].cases[i].id;
      st.at[g] = i;
      st.shown[g] = book[g].ok[id] || book[g].lock[id] ? { id: id, old: true } : null;
    }));
    wrap.appendChild(say);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', q('Con đoán', 'Your guess'), [0, 1, 2, 3], function (i) {
      var o = now().options[i], s = st.shown[st.game];
      return o ? { pressed: !!s && s.pick === i, label: GAMES[st.game].names[o] } : null;
    }, function (i) {
      var g = st.game, c = now();
      if (st.shown[g]) { st.shown[g].late = true; return; }   // a result is on screen: choose a case first
      var right = i === c.answer;
      st.shown[g] = { id: c.id, pick: i, right: right, res: book[g].guess(c.id, right) };
      if (book[g].count() >= GAMES[g].need) ctx.done(GAMES[g].task);
    }));
    wrap.appendChild(msg);

    function note() {
      var g = st.game, s = st.shown[g], n = book[g].count(), c = now(), need = GAMES[g].need;
      if (!s) return q('Đã đúng ' + n + ' trên ' + need + ' ca cần có.', 'Right so far: ' + n + ' of the ' + need + ' you need.');
      if (s.late) return q('Ca này đã hiện kết quả. Con chọn một ca khác nhé.', 'This one already shows its result. Pick another case.');
      if (s.old) return book[g].ok[s.id] ? join(q('Ca này con đã đoán đúng. ', 'You got this one right. '), c.why) : join(c.why, AGAIN);
      return join(join(s.right ? q('Đúng. ', 'Right. ') : q('Chưa đúng. ', 'Not yet. '), c.why), s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
    }
    function render() {
      var c = now(), open = !!st.shown[st.game];
      redraw.forEach(function (f) { f(); });
      clear(say).appendChild(bi(ask(c)));
      pic.innerHTML = '<rect width="400" height="240" rx="16" fill="#f8fafc"/>' + (c.cells ? drawTest(c, open) : drawGift(c, open));
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = { ANTIGENS: ANTIGENS, antibodies: antibodies, meets: meets, marks: marks, TESTS: TESTS, GIFTS: GIFTS, GAMES: GAMES, ask: ask };
  KL.registerWidget('b8-blood-groups/clump-test', mount);
})(typeof window !== 'undefined' ? window : globalThis);
