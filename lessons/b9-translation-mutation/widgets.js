/* Widget for b9-translation-mutation: swap, add or lose one mRNA letter and predict the new amino acid chain with a codon table.
 * Every guess comes before its result; only the first guess of a piece counts. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function q(vi, en) { return { vi: vi, en: en }; }

  var DEFAULT_SEQ = 'AUGCCCGAA';
  var VALID = { A: true, U: true, G: true, C: true };
  var SUB_MAP = { A: 'G', U: 'C', C: 'A', G: 'U' };

  function cleanSeq(seq) {
    var s = String(seq || DEFAULT_SEQ).toUpperCase().replace(/[^AUGC]/g, '');
    return s.length >= 3 ? s : DEFAULT_SEQ;
  }

  function splitCodons(seq) {
    var out = [];
    for (var i = 0; i + 3 <= seq.length; i += 3) {
      out.push(seq.slice(i, i + 3));
    }
    return out;
  }

  function mutate(seq, kind, pos, base) {
    var orig = cleanSeq(seq);
    var k = (kind === 'sub' || kind === 'ins' || kind === 'del') ? kind : 'none';
    var idx = Number(pos);
    if (!isFinite(idx) || idx < 0) idx = 0;
    if (idx >= orig.length) idx = orig.length - 1;
    idx = Math.floor(idx);

    var mutated = orig;
    if (k === 'sub') {
      var replacement = (base && VALID[String(base).toUpperCase()] && String(base).toUpperCase() !== orig[idx])
        ? String(base).toUpperCase()
        : (SUB_MAP[orig[idx]] || 'G');
      mutated = orig.slice(0, idx) + replacement + orig.slice(idx + 1);
    } else if (k === 'ins') {
      var insBase = (base && VALID[String(base).toUpperCase()]) ? String(base).toUpperCase() : 'U';
      mutated = orig.slice(0, idx) + insBase + orig.slice(idx);
    } else if (k === 'del') {
      mutated = orig.slice(0, idx) + orig.slice(idx + 1);
    }

    var origCodons = splitCodons(orig);
    var mutCodons = splitCodons(mutated);
    var affected = [];
    var maxLen = Math.max(origCodons.length, mutCodons.length);
    for (var c = 0; c < maxLen; c++) {
      if (origCodons[c] !== mutCodons[c]) affected.push(c);
    }
    var leftover = mutated.length % 3;
    var frameshift = (k === 'ins' || k === 'del');

    return {
      original: orig,
      mutated: mutated,
      kind: k,
      pos: idx,
      origCodons: origCodons,
      mutCodons: mutCodons,
      leftover: leftover,
      affectedCodonIndices: affected,
      affectedCount: affected.length,
      frameshift: frameshift
    };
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

  /* The part of the codon table that the cases need ('' = stop). */
  var TABLE = {
    AUG: 'Met', CCU: 'Pro', CCA: 'Pro', AAA: 'Lys', GUC: 'Val', UAA: '', UAC: 'Tyr', UAG: '', GGA: 'Gly', CUU: 'Leu', UGA: '', GAU: 'Asp', UUC: 'Phe', UCC: 'Ser', ACA: 'Thr',
    CUG: 'Leu', AAG: 'Lys', GCU: 'Ala', CAU: 'His', ACG: 'Thr', UUA: 'Leu', GUA: 'Val', UCA: 'Ser', CGU: 'Arg', GAA: 'Glu', CUC: 'Leu', AGU: 'Ser', AAC: 'Asn', CUA: 'Leu', GGC: 'Gly', AAU: 'Asn',
    AGG: 'Arg', CAA: 'Gln', GUU: 'Val', CAC: 'His', ACU: 'Thr', GCA: 'Ala', UUU: 'Phe', CGA: 'Arg', AUC: 'Ile'
  };
  /** Amino acids from the first letter up to a stop codon; letters left over at the end are not read. */
  function translate(seq) {
    var out = [], c = splitCodons(seq);
    for (var i = 0; i < c.length; i++) { if (!TABLE[c[i]]) break; out.push(TABLE[c[i]]); }
    return out;
  }

  var KINDS = { same: q('Chuỗi vẫn như cũ', 'Same chain as before'), change: q('Đổi một amino acid', 'One amino acid changes'), stop: q('Chuỗi dừng sớm', 'The chain stops early') };
  /* pos: place of the letter, from 0; base: the new letter. */
  var SWAPS = [
    { id: 's1', kind: 'sub', seq: 'AUGCCUAAAGUCUAA', pos: 5, base: 'A', options: ['stop', 'same', 'change'], answer: 1, why: q('CCU và CCA đều ứng với Pro.', 'CCU and CCA both stand for Pro.') },
    { id: 's2', kind: 'sub', seq: 'AUGUACGGACUUUGA', pos: 5, base: 'G', options: ['change', 'stop', 'same'], answer: 1, why: q('UAG báo dừng, nên ribosome bỏ cả phần phía sau.', 'UAG says stop, so the ribosome leaves out all the rest.') },
    { id: 's3', kind: 'sub', seq: 'AUGGAUUUCACAUAG', pos: 7, base: 'C', options: ['change', 'same', 'stop'], answer: 0, why: q('UUC ứng với Phe, UCC ứng với Ser. Các codon khác không đổi.', 'UUC stands for Phe, UCC for Ser. The other codons do not change.') },
    { id: 's4', kind: 'sub', seq: 'AUGCUGAAGGCUUAA', pos: 6, base: 'U', options: ['stop', 'change', 'same'], answer: 0, why: q('AAG thành UAG, một codon báo dừng.', 'AAG becomes UAG, a stop codon.') },
    { id: 's5', kind: 'sub', seq: 'AUGCAUACGUUAUGA', pos: 8, base: 'A', options: ['change', 'stop', 'same'], answer: 2, why: q('ACG và ACA đều ứng với Thr.', 'ACG and ACA both stand for Thr.') },
    { id: 's6', kind: 'sub', seq: 'AUGGUAUCACGUUAG', pos: 10, base: 'A', options: ['stop', 'same', 'change'], answer: 2, why: q('CGU ứng với Arg, CAU ứng với His.', 'CGU stands for Arg, CAU for His.') }
  ];
  var SHIFTS = [
    { id: 'f1', kind: 'del', seq: 'AUGGAACUCAGU', pos: 3, options: ['Met – Leu – Ser', 'Met – Asn – Leu – Ser', 'Met – Asn – Ser'], answer: 2, why: q('Các chữ sau dồn lên, đọc thành AAC rồi UCA.', 'The letters after it move up and read AAC, then UCA.') },
    { id: 'f2', kind: 'ins', seq: 'AUGCUAGGCAAU', pos: 3, base: 'G', options: ['Met – Ala – Arg – Gln', 'Met – Ala – Gly – Asn', 'Met – Ala – Leu – Gly – Asn'], answer: 0, why: q('Các chữ sau bị đẩy lùi, đọc thành GCU, AGG, CAA.', 'The letters after it are pushed back and read GCU, AGG, CAA.') },
    { id: 'f3', kind: 'del', seq: 'AUGCCAGUUCAC', pos: 6, options: ['Met – Pro – Phe', 'Met – Pro – Phe – His', 'Met – Pro – His'], answer: 0, why: q('Sau CCA, các chữ dồn thành UUC. Hai chữ cuối không đủ một codon.', 'After CCA the letters now read UUC. The last two are not a full codon.') },
    { id: 'f4', kind: 'del', seq: 'AUGGUAACUGUC', pos: 3, options: ['Met – Thr – Val', 'Met', 'Met – Val – Thr – Val'], answer: 1, why: q('Ngay sau AUG các chữ dồn thành UAA, một codon báo dừng.', 'Right after AUG the letters now read UAA, a stop codon.') },
    { id: 'f5', kind: 'ins', seq: 'AUGCAUAAGGCA', pos: 3, base: 'U', options: ['Met – Ser – Lys – Ala', 'Met – Ser', 'Met – Ser – His – Lys – Ala'], answer: 1, why: q('Codon thứ hai là UCA, codon tiếp theo là UAA nên chuỗi dừng.', 'The second codon is UCA; the next one is UAA, so the chain stops.') },
    { id: 'f6', kind: 'ins', seq: 'AUGUUUCGAUCC', pos: 6, base: 'A', options: ['Met – Phe – Thr – Ser', 'Met – Phe – Thr – Arg – Ser', 'Met – Phe – Thr – Ile'], answer: 2, why: q('Từ chỗ thêm trở đi, các chữ đọc thành ACG rồi AUC.', 'From the new letter on, the letters read ACG, then AUC.') }
  ];
  var GAMES = [
    { id: 'swap', task: 'b9tm-t1', name: q('Thay một chữ', 'Swap a letter'), cases: SWAPS },
    { id: 'shift', task: 'b9tm-t2', name: q('Thêm hoặc mất', 'Add or lose'), cases: SHIFTS }
  ];
  var NEED = 4;
  function after(c) { return mutate(c.seq, c.kind, c.pos, c.base).mutated; }
  /** Codons met before and after the change, in alphabetical order so that the list gives nothing away. */
  function tableFor(c) {
    var seen = {};
    splitCodons(c.seq).concat(splitCodons(after(c))).forEach(function (x) { seen[x] = true; });
    return Object.keys(seen).sort();
  }
  function ask(c) {
    var n = c.pos + 1, was = c.seq[c.pos];
    if (c.kind === 'sub') return q('Chữ thứ ' + n + ' đổi từ ' + was + ' thành ' + c.base + '. Chuỗi amino acid sẽ thế nào?', 'Letter ' + n + ' changes from ' + was + ' to ' + c.base + '. What happens to the amino acid chain?');
    if (c.kind === 'del') return q('Chữ thứ ' + n + ' (chữ ' + was + ') bị mất. Chuỗi mới là gì?', 'Letter ' + n + ' (' + was + ') is lost. What is the new chain?');
    return q('Thêm một chữ ' + c.base + ' ngay trước chữ thứ ' + n + '. Chuỗi mới là gì?', 'One letter ' + c.base + ' is added just before letter ' + n + '. What is the new chain?');
  }

  var INK = '#0f172a', RED = '#b91c1c', LINE = '#334155';
  function text(x, y, s, fill) { return KL.svg.t(x, y, s, s, { size: 22, weight: 700, fill: fill || INK }); }
  function octagon(cx, cy) {
    var p = [];
    for (var i = 0; i < 8; i++) { var a = Math.PI / 8 + i * Math.PI / 4; p.push((cx + 18 * Math.cos(a)).toFixed(1) + ',' + (cy + 18 * Math.sin(a)).toFixed(1)); }
    return '<polygon class="stop" points="' + p.join(' ') + '" fill="#dc2626" stroke="#7f1d1d" stroke-width="2.5"/><path d="M' + (cx - 9) + ',' + cy + ' h18" stroke="#ffffff" stroke-width="5"/>';
  }
  /** One mRNA cut into codons, with its amino acids below. hot(codon index) frames a changed codon. */
  function row(seq, y, x0, hot, tone) {
    var s = '', stopped = false;
    for (var i = 0; i * 3 < seq.length; i++) {
      var c = seq.slice(3 * i, 3 * i + 3), x = x0 + 75 * i, h = hot && hot(i), w = c.length === 3 ? 70 : 21 * c.length + 7;
      s += '<rect class="codon' + (h ? ' hot' : '') + '" data-c="' + c + '" x="' + x + '" y="' + y + '" width="' + w + '" height="38" rx="8" fill="' + (h ? '#fecaca' : tone) + '" stroke="' + (h ? RED : LINE) + '" stroke-width="' + (h ? 4 : 2) + '"/>';
      for (var j = 0; j < c.length; j++) s += text(x + 14 + 21 * j, y + 26, c[j]);
      if (stopped || c.length < 3) continue;
      if (TABLE[c]) s += '<rect class="bead" data-a="' + TABLE[c] + '" x="' + x + '" y="' + (y + 44) + '" width="70" height="36" rx="18" fill="#fde68a" stroke="#92400e" stroke-width="2"/>' + text(x + 35, y + 70, TABLE[c]);
      else { s += octagon(x + 35, y + 62); stopped = true; }
    }
    return s;
  }

  var AGAIN = q(' Con đoán đúng một đoạn mới rồi hãy quay lại đoạn này.', ' Get a new piece right, then come back to this one.');
  var REOPEN = q(' Các đoạn còn lại đã mở lại, con bấm vào một đoạn để thử tiếp.', ' The remaining pieces are open again. Press one to go on.');
  var FREED = q(' Đoạn đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b9-transl-w', '.b9tm .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b9tm .wk-seg{flex-wrap:wrap}.b9tm .wk-seg button{min-height:46px;min-width:48px}.b9tm .wk-group{margin-top:.6rem}' +
      '.b9tm .b9tm-table{display:flex;flex-wrap:wrap;gap:.35rem .5rem;justify-content:center;list-style:none;margin:.5rem 0;padding:0}.b9tm .b9tm-table li{border:1.5px solid #94a3b8;border-radius:10px;padding:.2rem .6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b9tm'), redraw = [];
    container.appendChild(wrap);

    /** A labelled group of buttons, made once; look(value) is read again after each press. */
    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v), key = o.label.vi + '|' + o.label.en;
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== key) { clear(b.el).appendChild(bi(o.label)); b.was = key; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))]);
    }
    var pic = KL.svg.create(400, 226, { alt: q('Đoạn mRNA ban đầu chia thành codon và chuỗi amino acid của đoạn đó; đoán xong mới hiện đoạn mới', 'The original mRNA in codons with its amino acids; the new one shows after the guess') });
    pic.setAttribute('data-role', 'picture');
    var say = h('div.wk-readout', { 'data-role': 'ask' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var table = h('ul.b9tm-table', { 'data-role': 'table' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1], function (i) { return { pressed: st.game === i, label: GAMES[i].name }; }, function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Đoạn số', 'Piece'), [0, 1, 2, 3, 4, 5], function (i) {
      var b = book[st.game], id = GAMES[st.game].cases[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '', t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
      return { pressed: st.at[st.game] === i, mark: m, label: q(t, t) };
    }, function (i) {
      var g = st.game, id = GAMES[g].cases[i].id;
      st.at[g] = i;
      st.shown[g] = book[g].ok[id] || book[g].lock[id] ? { id: id, old: true } : null;
    }));
    wrap.appendChild(say);
    wrap.appendChild(pic);
    wrap.appendChild(h('div.wk-group', null, [h('span.wk-label', null, [bi(q('Bảng codon cho đoạn này', 'Codon table for this piece'))]), table]));
    wrap.appendChild(seg('pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) {
      var o = now().options[i], s = st.shown[st.game];
      return { pressed: !!s && s.pick === i, label: KINDS[o] || q(o, o) };
    }, function (i) {
      var g = st.game, c = now();
      if (st.shown[g]) { st.shown[g].late = true; return; }   // a result is on screen: choose a piece first
      var right = i === c.answer;
      st.shown[g] = { id: c.id, pick: i, right: right, res: book[g].guess(c.id, right) };
      if (book[g].count() >= NEED) ctx.done(GAMES[g].task);
    }));
    wrap.appendChild(msg);

    function draw() {
      var c = now(), open = !!st.shown[st.game], next = after(c), n = Math.ceil(Math.max(c.seq.length, next.length) / 3), x0 = Math.max(14, (400 - 75 * n + 5) / 2);
      var a = splitCodons(c.seq), b = splitCodons(next), k = Math.floor(c.pos / 3), mx = x0 + 75 * k + 14 + 21 * (c.pos % 3);
      if (c.kind === 'ins') mx -= c.pos % 3 ? 10 : 16;   // the new letter goes between two letters
      pic.innerHTML = '<rect width="400" height="226" rx="16" fill="#f8fafc"/><path class="mark" d="M' + mx + ',20 l-8,-13 h16 z" fill="' + RED + '"/>' + row(c.seq, 24, x0, null, '#dbeafe') +
        (open ? KL.svg.arrow(200, 108, 200, 130) + row(next, 138, x0, function (i) { return a[i] !== (b[i] || next.slice(3 * i)); }, '#dbeafe')
          : KL.svg.arrow(200, 112, 200, 142) + '<rect class="blank" x="60" y="156" width="280" height="44" rx="8" fill="none" stroke="#64748b" stroke-width="2.5" stroke-dasharray="7 5"/>');
    }
    function note() {
      var g = st.game, s = st.shown[g], n = book[g].count(), c = now();
      if (!s) return q('Tam giác đỏ chỉ chỗ đột biến. Đã đúng ' + n + ' trên ' + NEED + ' đoạn cần có.', 'The red triangle marks the mutation. Right so far: ' + n + ' of the ' + NEED + ' you need.');
      if (s.late) return q('Đoạn này đã hiện kết quả. Con chọn một đoạn khác nhé.', 'This one already shows its result. Pick another piece.');
      if (s.old) return book[g].ok[s.id] ? join(q('Đoạn này con đã đoán đúng. ', 'You got this one right. '), c.why) : join(c.why, AGAIN);
      return join(join(s.right ? q('Đúng. ', 'Right. ') : q('Chưa đúng. ', 'Not yet. '), c.why), s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
    }
    var listed = '';
    function render() {
      redraw.forEach(function (f) { f(); });
      clear(say).appendChild(bi(ask(now())));
      if (listed !== now().id) {
        clear(table);
        tableFor(now()).forEach(function (c) { table.appendChild(h('li', null, [bi(TABLE[c] ? q(c + ' là ' + TABLE[c], c + ' is ' + TABLE[c]) : q(c + ' báo dừng', c + ' says stop'))])); });
        listed = now().id;
      }
      draw();
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = { mutate: mutate, splitCodons: splitCodons, translate: translate, marks: marks, TABLE: TABLE, KINDS: KINDS, SWAPS: SWAPS, SHIFTS: SHIFTS, GAMES: GAMES, NEED: NEED, tableFor: tableFor, after: after, ask: ask };
  KL.registerWidget('b9-translation-mutation/point-mutation', mount);
})(typeof window !== 'undefined' ? window : globalThis);
