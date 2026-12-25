/* Widget for b9-dna-gene: build the partner strand letter by letter. The child reads the pairing rule off a sample piece.
 * Two games: copy DNA (A–T, G–C) and make RNA (A–U, T–A, G–C, C–G). Only the first check of each piece counts. */
(function (root) {
  'use strict';
  var KL = root.KL;

  var DNA_MAP = { A: 'T', T: 'A', G: 'C', C: 'G' };
  var RNA_MAP = { A: 'U', T: 'A', G: 'C', C: 'G' };
  function cleanSeq(seq) { return String(seq || '').toUpperCase().replace(/[^ATGC]/g, '').slice(0, 9); }
  function mapped(seq, map) { return cleanSeq(seq).split('').map(function (c) { return map[c]; }).join(''); }
  function complement(seq) { return mapped(seq, DNA_MAP); }
  function transcribe(seq) { return mapped(seq, RNA_MAP); }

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
  var GAMES = {
    dna: { task: 'b9dg-t1', name: b('Chép DNA', 'Copy DNA'), make: complement, cases: ['CATGA', 'TTCAG', 'GGATC', 'ACGTT'], line: '#c2410c',
      after: b(' Mạch xanh là mạch cũ, mạch cam là mạch mới.', ' The blue strand is old, the orange one is new.') },
    rna: { task: 'b9dg-t2', name: b('Làm RNA', 'Make RNA'), make: transcribe, cases: ['TACGA', 'GTTAC', 'CAATG', 'AGCTA'], line: '#7e22ce',
      after: b(' RNA màu tím sẽ rời ra, còn mạch khuôn DNA vẫn nguyên.', ' The purple RNA will leave; the DNA template stays whole.') }
  };
  var SAMPLE = 'ATGC', LETTERS = ['A', 'T', 'G', 'C', 'U'], N = 5, NEED = 2, H = 256;

  /* ---------- picture: tiles 34 wide, 48 apart, two bonds for A–T / A–U and three for G–C ---------- */
  var FILL = { A: '#bbf7d0', T: '#fecaca', G: '#fde68a', C: '#bfdbfe', U: '#e9d5ff' }, BLUE = '#1d4ed8', INK = '#0f172a';
  function tile(x, y, c, strand, wrong) {
    var empty = !c;
    return '<rect class="base" data-s="' + strand + '" data-b="' + (c || '') + '" x="' + x + '" y="' + y + '" width="34" height="34" rx="7" fill="' + (empty ? '#ffffff' : FILL[c]) + '" stroke="' + (wrong ? '#b91c1c' : '#475569') + '" stroke-width="' + (wrong ? 5 : 2) + '"' + (empty ? ' stroke-dasharray="5 4"' : '') + '/>' +
      KL.svg.t(x + 17, y + 25, c || '?', c || '?', { size: 22, weight: 700, fill: empty ? '#475569' : INK });
  }
  function rail(y, n, color) { return '<line class="rail" x1="120" y1="' + y + '" x2="' + (124 + 48 * (n - 1) + 38) + '" y2="' + y + '" stroke="' + color + '" stroke-width="6" stroke-linecap="round"/>'; }
  /** Two rows of letters. bottom may hold empty places; bonds are drawn only when open. */
  function piece(y, top, bottom, name, line, open, wrong) {
    var out = rail(y - 6, top.length, BLUE) + rail(y + 92, top.length, line);
    top.split('').forEach(function (c, i) {
      var x = 124 + 48 * i, d = bottom[i];
      out += tile(x, y, c, name + '-top') + tile(x, y + 52, d, name + '-bottom', wrong && wrong[i]);
      if (open) (c === 'G' || c === 'C' ? [-9, 0, 9] : [-5, 5]).forEach(function (dx) { out += '<line class="bond" x1="' + (x + 17 + dx) + '" y1="' + (y + 36) + '" x2="' + (x + 17 + dx) + '" y2="' + (y + 50) + '" stroke="#334155" stroke-width="3"/>'; });
    });
    return out;
  }
  /** typed = letters so far; open = already checked: then the right strand shows, places the child missed have a thick red frame. */
  function picture(game, i, typed, open) {
    var g = GAMES[game], top = g.cases[i], right = g.make(top), t = KL.svg.t, S = { size: 22, weight: 700, fill: INK, anchor: 'start' };
    var wrong = open ? right.split('').map(function (c, k) { return typed[k] !== c; }) : null;
    return '<rect width="400" height="' + H + '" rx="16" fill="#f8fafc"/>' +
      t(14, 36, 'Mẫu', 'Sample', S) + piece(20, SAMPLE, g.make(SAMPLE).split(''), 'sample', g.line, true) +
      t(14, 162, 'Khuôn', 'Template', S) + t(14, 214, 'Con ráp', 'Yours', S) +
      piece(146, top, open ? right.split('') : Array.from({ length: N }, function (_, k) { return typed[k]; }), 'work', g.line, open, wrong);
  }

  var AGAIN = b(' Con ráp đúng một đoạn mới rồi mới quay lại đoạn này.', ' Get a new piece right before coming back to this one.');
  var REOPEN = b(' Con được thử lại các đoạn còn lại.', ' You can try the remaining pieces again.');
  var FREED = b(' Đoạn ráp sai lúc trước đã mở lại.', ' The piece you missed is open again.');
  function join() {
    return Array.prototype.reduce.call(arguments, function (a, c) { return c ? { vi: a.vi + c.vi, en: a.en + c.en } : a; }, b('', ''));
  }
  /** What went wrong, said for the first kind of slip found. */
  function slip(game, top, typed) {
    var right = GAMES[game].make(top);
    if (typed === top) return b('Con đã chép y hệt mạch khuôn.', 'You repeated the template itself.');
    if (game === 'dna' && typed.indexOf('U') >= 0) return b('Mạch DNA không có chữ U.', 'A DNA strand has no U.');
    if (game === 'rna' && typed.indexOf('T') >= 0) return b('Mạch RNA không có chữ T.', 'An RNA strand has no T.');
    for (var i = 0; i < N; i++) if (typed[i] !== right[i]) return b('Ô ' + (i + 1) + ': chữ ' + top[i] + ' trên khuôn ghép với ' + right[i] + '.', 'Place ' + (i + 1) + ': template ' + top[i] + ' pairs with ' + right[i] + '.');
    return b('', '');
  }

  function widget(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b9-dna-gene-w', '.b9dgw .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b9dgw .wk-seg button,.b9dgw .wk-btn{min-height:46px;min-width:48px}.b9dgw .wk-group{margin-top:.6rem}');
    var names = Object.keys(GAMES), st = { game: 'dna' }, book = {}, at = {}, redraw = [];
    names.forEach(function (g) { book[g] = marks(GAMES[g].cases); at[g] = { i: 0, typed: '', seen: false, note: null }; });
    var wrap = h('div.b9dgw');
    container.appendChild(wrap);
    function now() { return GAMES[st.game].cases[at[st.game].i]; }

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

    wrap.appendChild(seg('mode', b('Con ráp mạch nào?', 'Which strand will you build?'), names, function (g) { return { pressed: st.game === g, label: GAMES[g].name }; }, function (g) { st.game = g; }));
    wrap.appendChild(seg('case', b('Con chọn đoạn nào?', 'Which piece?'), [0, 1, 2, 3], function (i) {
      var id = GAMES[st.game].cases[i], m = book[st.game].ok[id] ? 'ok' : book[st.game].lock[id] ? 'lock' : '', s = (i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
      return { pressed: at[st.game].i === i, mark: m, label: b(s, s) };
    }, function (i) {
      var a = at[st.game];
      if (book[st.game].lock[GAMES[st.game].cases[i]]) { a.note = b('Đoạn này đang để sau. Con ráp đúng một đoạn mới đã.', 'This piece is waiting. Get a new one right first.'); return; }
      a.i = i; a.typed = ''; a.seen = false; a.note = null;
    }));
    var pic = KL.svg.create(400, H, { alt: b('Phía trên là đoạn mẫu đã ghép xong. Phía dưới là mạch khuôn và năm ô trống.', 'Above, a finished sample piece. Below, a template strand and five empty places.') });
    pic.setAttribute('data-role', 'picture');
    wrap.appendChild(pic);
    wrap.appendChild(seg('letter', b('Con đặt chữ từ trái sang phải', 'Place letters from left to right'), LETTERS, function (c) { return { pressed: false, label: b(c, c) }; }, function (c) {
      if (!ready()) return;
      var a = at[st.game];
      if (a.typed.length < N) { a.typed += c; a.note = null; }
      else a.note = b('Đủ năm chữ rồi. Con bấm Kiểm tra hoặc Xoá.', 'All five places are full. Press Check or Undo.');
    }));
    wrap.appendChild(h('div.wk-controls', null, [
      h('button.wk-btn', { type: 'button', 'data-role': 'undo', onclick: function () { if (ready()) { var a = at[st.game]; a.typed = a.typed.slice(0, -1); a.note = null; } render(); } }, [bi(b('Xoá một chữ', 'Undo'))]),
      h('button.wk-btn', { type: 'button', 'data-role': 'check', onclick: function () { check(); render(); } }, [bi(b('Kiểm tra', 'Check'))])]));
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    wrap.appendChild(msg);

    /** false when this piece has been checked. A piece that opened again starts afresh. */
    function ready() {
      var a = at[st.game], m = book[st.game], id = now();
      if (a.seen && !m.ok[id] && !m.lock[id]) { a.seen = false; a.typed = ''; }
      if (!a.seen && !m.ok[id]) return true;
      a.note = b('Đoạn này đã kiểm tra rồi. Con chọn đoạn khác nhé.', 'This piece has been checked. Pick another one.');
      return false;
    }
    function check() {
      var g = st.game, G = GAMES[g], a = at[g], top = now();
      if (!ready()) return;
      if (a.typed.length < N) { a.note = b('Con đặt đủ năm chữ rồi hãy kiểm tra.', 'Fill all five places before you check.'); return; }
      var right = a.typed === G.make(top), res = book[g].guess(top, right);
      a.seen = true;
      a.note = right ? join(b('Đúng.', 'Right.'), G.after, res.freed ? FREED : null)
        : join(b('Chưa đúng. ', 'Not yet. '), slip(g, top, a.typed), b(' Hình đang hiện mạch đúng, ô viền đỏ là chỗ con lệch.', ' The picture shows the right strand; red frames mark your slips.'), res.reopened ? REOPEN : AGAIN);
      if (book[g].count() >= NEED) ctx.done(G.task);
    }
    function render() {
      var a = at[st.game], n = book[st.game].count();
      redraw.forEach(function (f) { f(); });
      pic.innerHTML = picture(st.game, a.i, a.typed, a.seen);
      clear(msg).appendChild(bi(a.note || b('Con nhìn mẫu xem chữ nào ghép với chữ nào. Đã đúng ' + n + ' đoạn.', 'Look at the sample: which letter pairs with which? Right so far: ' + n + '.')));
    }
    render();
  }

  widget.model = { presets: ['ATGCTA', 'GCTACG', 'TACGGC'], clean: cleanSeq, complement: complement, transcribe: transcribe, marks: marks, GAMES: GAMES, SAMPLE: SAMPLE, NEED: NEED };
  KL.registerWidget('b9-dna-gene/strand-builder', widget);
})(typeof window !== 'undefined' ? window : globalThis);
