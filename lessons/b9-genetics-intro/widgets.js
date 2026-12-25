/* Widget for b9-genetics-intro: read a pair of alleles, read a cross. Every case needs two choices, then a check.
 * Only the first check of a case counts; a game is finished by NEED right first checks. */
(function (root) {
  'use strict';
  var KL = root.KL;
  function b(vi, en) { return { vi: vi, en: en }; }

  /* kept from the first version */
  var OLD = {
    AA: { trait: 'purple', pure: true, phenotype: b('Hoa tím (tính trạng trội)', 'Purple flower (dominant trait)'), pureLabel: b('Thuần chủng (đồng hợp trội)', 'Purebred (homozygous dominant)') },
    Aa: { trait: 'purple', pure: false, phenotype: b('Hoa tím (tính trạng trội)', 'Purple flower (dominant trait)'), pureLabel: b('Không thuần chủng (dị hợp)', 'Hybrid (heterozygous)') },
    aa: { trait: 'white', pure: true, phenotype: b('Hoa trắng (tính trạng lặn)', 'White flower (recessive trait)'), pureLabel: b('Thuần chủng (đồng hợp lặn)', 'Purebred (homozygous recessive)') }
  };
  function phenotype(g) {
    var k = String(g || '').trim(), c = Object.prototype.hasOwnProperty.call(OLD, k) ? OLD[k] : null;
    return c ? { genotype: k, trait: c.trait, dominant: c.trait === 'purple', pure: c.pure, phenotype: c.phenotype, pureLabel: c.pureLabel } : null;
  }

  /** First checks of a group of cases. A miss locks its case until a NEW case is right;
   *  when every case left is locked, they all open again. Right ones stay right. */
  function marks(ids) {
    var ok = {}, lock = {};
    function wipe(o) { Object.keys(o).forEach(function (k) { delete o[k]; }); }
    return {
      ok: ok, lock: lock,
      count: function () { return Object.keys(ok).length; },
      guess: function (id, right) {
        var out = { reopened: false, freed: false };
        if (ok[id] || lock[id]) return out;
        if (right) { ok[id] = true; out.freed = Object.keys(lock).length > 0; wipe(lock); }
        else {
          lock[id] = true;
          if (ids.every(function (k) { return ok[k] || lock[k]; })) { out.reopened = true; wipe(lock); }
        }
        return out;
      }
    };
  }

  /* The five pea traits used here, each as Mendel reported it: first form dominant. L = the letter. */
  var TRAITS = {
    flower: { L: 'A', dom: b('Tím', 'Purple'), rec: b('Trắng', 'White'), mid: b('Tím nhạt', 'Pale purple'), what: b('Hoa', 'Flower') },
    pod: { L: 'B', dom: b('Xanh', 'Green'), rec: b('Vàng', 'Yellow'), mid: b('Xanh pha vàng', 'Yellow-green'), what: b('Quả', 'Pod') },
    shape: { L: 'D', dom: b('Căng', 'Full'), rec: b('Thắt', 'Pinched') },
    stem: { L: 'T', dom: b('Cao', 'Tall'), rec: b('Thấp', 'Short') },
    place: { L: 'E', dom: b('Dọc thân', 'Along'), rec: b('Ở ngọn', 'At top') }
  };
  function pair(L, kind) { var s = L.toLowerCase(); return kind === 'dom' ? L + L : kind === 'rec' ? s + s : L + s; }

  var GAMES = {
    read: { task: 'b9gi-t1', name: b('Đọc kiểu gene', 'Read a genotype'), cases: [
      { id: 'r1', trait: 'flower', kind: 'mix' }, { id: 'r2', trait: 'pod', kind: 'rec' }, { id: 'r3', trait: 'flower', kind: 'dom' },
      { id: 'r4', trait: 'pod', kind: 'mix' }, { id: 'r5', trait: 'flower', kind: 'rec' }, { id: 'r6', trait: 'pod', kind: 'dom' }] },
    /* left form x right form; hide = the plant with "?" (0 left, 1 right, 2 F1) */
    cross: { task: 'b9gi-t2', name: b('Đọc phép lai', 'Read a cross'), cases: [
      { id: 'c1', trait: 'shape', left: 'dom', hide: 2 }, { id: 'c2', trait: 'stem', left: 'rec', hide: 0 }, { id: 'c3', trait: 'place', left: 'rec', hide: 1 },
      { id: 'c4', trait: 'pod', left: 'dom', hide: 1 }, { id: 'c5', trait: 'stem', left: 'dom', hide: 2 }, { id: 'c6', trait: 'shape', left: 'rec', hide: 1 }] }
  };
  /* places found by a search: no pressing pattern in tests/b9-genetics-intro.test.js reaches NEED */
  var AT = { read: '012101001020', cross: '121001110200' };
  Object.keys(GAMES).forEach(function (g) { GAMES[g].cases.forEach(function (c, i) { c.at = [+AT[g][2 * i], +AT[g][2 * i + 1]]; }); });
  var NEED = 4;

  function kinds(c) { var r = c.left === 'dom' ? 'rec' : 'dom'; return [c.left, r, 'mix']; }   // the two parents and F1
  function put(right, others, at) { var o = others.slice(); o.splice(at, 0, right); return o; }
  function same(s) { return b(s, s); }
  /** Two rows of options; the right one of row r is at case.at[r]. */
  function rows(game, c) {
    var T = TRAITS[c.trait], PURE = b('Thuần chủng', 'Purebred'), MIX = b('Dị hợp', 'Hybrid');
    if (game === 'read') {
      var hit = c.kind === 'rec' ? T.rec : T.dom, miss = c.kind === 'rec' ? T.dom : T.rec;
      return [put(hit, [T.mid, miss], c.at[0]), put(c.kind === 'mix' ? MIX : PURE, [c.kind === 'mix' ? PURE : MIX], c.at[1])];
    }
    var k = kinds(c)[c.hide], all = ['dom', 'mix', 'rec'].filter(function (x) { return x !== k; }).map(function (x) { return same(pair(T.L, x)); });
    return [put(T.dom, [T.rec], c.at[0]), put(same(pair(T.L, k)), all, c.at[1])];
  }
  function low(s) { return s.charAt(0).toLowerCase() + s.slice(1); }
  function ask(game, c) {
    var T = TRAITS[c.trait], A = T.L, a = A.toLowerCase();
    if (game === 'read') return b('Mỗi cây mang một cặp allele. ' + A + ' cho ' + low(T.what.vi) + ' ' + low(T.dom.vi) + ', ' + a + ' cho ' + low(T.what.vi) + ' ' + low(T.rec.vi) + '. Hai allele giống nhau là thuần chủng, khác nhau là dị hợp.',
      'Each plant carries a pair of alleles. ' + A + ' gives a ' + low(T.dom.en) + ' ' + low(T.what.en) + ', ' + a + ' gives a ' + low(T.rec.en) + ' one. Two alike means purebred, two different means hybrid.');
    return b('Hai cây bố mẹ đều thuần chủng. Đời con F₁ đều như hình bên phải. Chữ hoa là allele trội, chữ thường là allele lặn.',
      'Both parents are purebred. All their offspring, F₁, look like the plant on the right. A capital letter is the dominant allele, a small letter the recessive one.');
  }
  function why(game, c) {
    var T = TRAITS[c.trait], A = T.L, a = A.toLowerCase();
    if (game === 'read') {
      var p = pair(A, c.kind), w = T.what;
      if (c.kind === 'mix') return b(p + ' có hai allele khác nhau. Chỉ cần một ' + A + ' là ' + low(w.vi) + ' đã ' + low(T.dom.vi) + ', còn ' + a + ' bị che đi.', p + ' has two different alleles. One ' + A + ' is enough for ' + low(T.dom.en) + '; ' + a + ' stays hidden.');
      return c.kind === 'dom' ? b(p + ' có hai allele giống nhau, đều cho ' + low(w.vi) + ' ' + low(T.dom.vi) + '.', p + ' has two alleles alike, and both give ' + low(T.dom.en) + '.')
        : b(p + ' có hai allele giống nhau. Không có ' + A + ' nào che nên ' + low(w.vi) + ' ' + low(T.rec.vi) + '.', p + ' has two alleles alike. No ' + A + ' hides them, so the ' + low(w.en) + ' is ' + low(T.rec.en) + '.');
    }
    var lead = b('Dạng lộ ra ở F₁ là dạng trội. ', 'The form that shows in F₁ is dominant. ');
    if (c.hide === 2) return b(lead.vi + 'F₁ nhận một ' + A + ' và một ' + a + ' từ hai cây bố mẹ.', lead.en + 'F₁ gets one ' + A + ' and one ' + a + ' from its two parents.');
    return b(lead.vi + 'Cây có dấu ? thuần chủng nên mang hai chữ giống nhau.', lead.en + 'The plant marked ? is purebred, so its two letters are the same.');
  }

  /* ---------- pictures ---------- */
  function txt(x, y, l, fill) { return KL.svg.t(x, y, l.vi, l.en, { size: 22, weight: 700, fill: fill || '#0f172a' }); }
  function flower(x, y, k, form) {
    var c = form === 'rec' ? ['#ffffff', '#f1f5f9', '#64748b'] : ['#a855f7', '#7e22ce', '#4c1d95'];
    return '<g class="flower" data-form="' + form + '" transform="translate(' + x + ',' + y + ') scale(' + k + ')" stroke="' + c[2] + '" stroke-width="2"><path d="M0,14 Q2,34 -6,46" fill="none" stroke="#15803d" stroke-width="5"/><ellipse cx="-13" cy="-10" rx="20" ry="22" fill="' + c[0] + '"/><ellipse cx="13" cy="-10" rx="20" ry="22" fill="' + c[0] + '"/>' +
      '<ellipse cx="-8" cy="8" rx="10" ry="14" fill="' + c[1] + '"/><ellipse cx="8" cy="8" rx="10" ry="14" fill="' + c[1] + '"/><ellipse cx="0" cy="12" rx="5" ry="9" fill="#fef9c3"/></g>';
  }
  function pod(x, y, k, color, form) {
    var f = color === 'rec' ? ['#fde047', '#a16207'] : ['#4ade80', '#166534'];
    var d = form === 'rec' ? 'M-44,0 Q-34,-20 -23,-5 Q-12,-22 -1,-5 Q10,-22 21,-5 Q32,-20 44,0 Q32,20 21,5 Q10,22 -1,5 Q-12,22 -23,5 Q-34,20 -44,0 Z' : 'M-44,0 Q-34,-19 0,-18 Q34,-19 44,0 Q34,19 0,18 Q-34,19 -44,0 Z';
    return '<g class="pod" data-form="' + (form || color) + '" transform="translate(' + x + ',' + y + ') scale(' + k + ')"><path d="M-44,0 L-58,-8" fill="none" stroke="#15803d" stroke-width="5"/><path d="' + d + '" fill="' + f[0] + '" stroke="' + f[1] + '" stroke-width="3"/></g>';
  }
  function plant(x, form, place) {
    var h = place ? 104 : form === 'rec' ? 44 : 104, top = 136 - h, out = '<path class="stem" data-h="' + h + '" d="M' + x + ',136 V' + top + '" stroke="#15803d" stroke-width="5" fill="none"/>', i;
    for (i = 0; i < Math.round(h / 22); i++) out += '<ellipse cx="' + (x + (i % 2 ? 13 : -13)) + '" cy="' + (128 - i * 22) + '" rx="12" ry="6" fill="#86efac" stroke="#15803d" stroke-width="2"/>';
    if (place) (form === 'rec' ? [[-10, 30], [10, 30], [0, 18]] : [[14, 100], [-14, 78], [14, 56]]).forEach(function (q) { out += '<circle class="bud" cx="' + (x + q[0]) + '" cy="' + q[1] + '" r="9" fill="#c084fc" stroke="#6b21a8" stroke-width="2"/>'; });
    return '<g class="plant" data-form="' + form + '">' + out + '</g>';
  }
  function body(trait, x, form) {
    if (trait === 'flower') return flower(x, 78, 1.1, form);
    if (trait === 'pod') return pod(x + 5, 84, 0.85, form);
    if (trait === 'shape') return pod(x + 5, 84, 0.85, 'dom', form);
    return plant(x, form, trait === 'place');
  }
  function show(k) { return k === 'rec' ? 'rec' : 'dom'; }
  function allele(x, y, s) {
    var big = s === s.toUpperCase();
    return '<rect class="allele" data-a="' + s + '" x="' + (x - 20) + '" y="' + (y - 30) + '" width="40" height="60" rx="16" fill="' + (big ? '#bfdbfe' : '#fef3c7') + '" stroke="' + (big ? '#1d4ed8' : '#b45309') + '" stroke-width="3"/>' + txt(x, y + 8, same(s));
  }
  function picture(game, c, open) {
    var T = TRAITS[c.trait], out = '<rect width="400" height="240" rx="16" fill="#f8fafc"/>', P;
    if (game === 'read') {
      P = pair(T.L, c.kind);
      out += '<circle cx="100" cy="88" r="66" fill="#ffffff" stroke="#64748b" stroke-width="3"/>' + allele(74, 88, P[0]) + allele(126, 88, P[1]) + KL.svg.arrow(186, 88, 232, 88, '#64748b', 4);
      if (!open) return out + '<circle cx="306" cy="88" r="46" fill="#ffffff" stroke="#64748b" stroke-width="3" stroke-dasharray="7 6"/>' + txt(306, 96, same('?'));
      return out + (c.trait === 'flower' ? flower(306, 78, 1.5, show(c.kind)) : pod(312, 88, 1.2, show(c.kind))) + txt(100, 190, c.kind === 'mix' ? b('Dị hợp', 'Hybrid') : b('Thuần chủng', 'Purebred')) + txt(306, 190, c.kind === 'rec' ? T.rec : T.dom);
    }
    var X = [66, 194, 330];
    out += txt(130, 92, same('×')) + KL.svg.arrow(246, 84, 276, 84, '#64748b', 4);
    kinds(c).forEach(function (k, i) {
      out += body(c.trait, X[i], show(k)) + txt(X[i], 166, k === 'rec' ? T.rec : T.dom);
      if (open) out += txt(X[i], 222, same(pair(T.L, k)), '#1e3a8a'); else if (i === c.hide) out += txt(X[i], 222, same('?'), '#b91c1c');
    });
    return out;
  }

  var AGAIN = b(' Câu này để sau, con làm đúng một câu mới đã.', ' This one waits; get a new one right first.');
  var REOPEN = b(' Các câu còn lại đã mở lại, con chọn một câu để thử.', ' The remaining cases are open again. Pick one to try.');
  var FREED = b(' Câu làm sai lúc trước đã mở lại.', ' The one you missed is open again.');
  function join() { return Array.prototype.reduce.call(arguments, function (a, c) { return c ? { vi: a.vi + c.vi, en: a.en + c.en } : a; }, b('', '')); }

  function widget(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, names = Object.keys(GAMES);
    KL.ui.addStyle('b9-genetics-intro-w', '.b9giw .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b9giw .wk-seg button,.b9giw .wk-btn{min-height:46px;min-width:48px}.b9giw .wk-group{margin-top:.6rem}');
    var st = { game: 'read' }, at = {}, book = {}, redraw = [], wrap = h('div.b9giw');
    names.forEach(function (g) { at[g] = { i: 0, pick: [null, null], seen: false, note: null }; book[g] = marks(GAMES[g].cases.map(function (c) { return c.id; })); });
    container.appendChild(wrap);
    function me() { return at[st.game]; }
    function now() { return GAMES[st.game].cases[me().i]; }
    /** A row of n buttons, made once; look(v) returns null when the button is not needed. */
    function seg(role, label, values, look, press) {
      var lab = h('span.wk-label'), was = '';
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        var l = label();
        if (was !== l.vi) { clear(lab).appendChild(bi(l)); was = l.vi; }
        btns.forEach(function (x) {
          var o = look(x.v), key;
          x.el.hidden = !o;
          if (!o) return;
          key = o.label.vi + '/' + o.label.en;
          x.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false'); x.el.setAttribute('data-mark', o.mark || '');
          if (x.was !== key) { clear(x.el).appendChild(bi(o.label)); x.was = key; }
        });
      });
      return h('div.wk-group', null, [lab, h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (x) { return x.el; }))]);
    }
    wrap.appendChild(seg('mode', function () { return b('Con chọn trò nào?', 'Which game?'); }, names, function (g) { return { pressed: st.game === g, label: GAMES[g].name }; }, function (g) { st.game = g; }));
    wrap.appendChild(seg('case', function () { return b('Câu số', 'Case'); }, [0, 1, 2, 3, 4, 5], function (i) {
      var id = GAMES[st.game].cases[i].id, m = book[st.game].ok[id] ? 'ok' : book[st.game].lock[id] ? 'lock' : '';
      return { pressed: me().i === i, mark: m, label: same(i + 1 + (m === 'ok' ? ' ✓' : m ? ' ✗' : '')) };
    }, function (i) {
      var a = me(), id = GAMES[st.game].cases[i].id;
      if (book[st.game].lock[id]) { a.note = b('Câu này đang để sau. Con làm đúng một câu mới đã.', 'This one is waiting. Get a new one right first.'); return; }
      a.i = i; a.pick = [null, null]; a.seen = false; a.note = null;
    }));
    var question = h('div.wk-readout', { 'data-role': 'ask' });
    var pic = KL.svg.create(400, 240, { alt: b('Cây đậu của câu đang chọn; kiểm tra xong mới hiện kết quả', 'The pea plants of the chosen case; the result shows after the check') });
    pic.setAttribute('data-role', 'picture');
    wrap.appendChild(question); wrap.appendChild(pic);
    [0, 1].forEach(function (r) {
      wrap.appendChild(seg(r ? 'second' : 'first', function () {
        if (st.game === 'read') return r ? b('Cây này thuần chủng hay dị hợp?', 'Purebred or hybrid?') : now().trait === 'pod' ? b('Quả màu gì?', 'Which pod colour?') : b('Hoa màu gì?', 'Which flower colour?');
        return r ? b('Cây có dấu ? mang kiểu gene nào?', 'Which genotype does the plant marked ? have?') : b('Dạng nào là trội?', 'Which form is dominant?');
      }, [0, 1, 2], function (v) {
        var o = rows(st.game, now())[r][v];
        return o ? { pressed: me().pick[r] === v, label: o } : null;
      }, function (v) { if (ready()) { me().pick[r] = v; me().note = null; } }));
    });
    wrap.appendChild(h('div.wk-controls', null, [h('button.wk-btn', { type: 'button', 'data-role': 'check', onclick: function () { check(); render(); } }, [bi(b('Kiểm tra', 'Check'))])]));
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    wrap.appendChild(msg);

    /** false when this case was checked. A case that opened again starts afresh. */
    function ready() {
      var a = me(), m = book[st.game], id = now().id;
      if (a.seen && !m.ok[id] && !m.lock[id]) { a.seen = false; a.pick = [null, null]; }
      if (!a.seen && !m.ok[id]) return true;
      a.note = b('Câu này đã kiểm tra rồi. Con chọn câu khác nhé.', 'This one has been checked. Pick another case.');
      return false;
    }
    function check() {
      var g = st.game, a = me(), c = now();
      if (!ready()) return;
      if (a.pick[0] === null || a.pick[1] === null) { a.note = b('Con chọn đủ hai dòng rồi hãy kiểm tra.', 'Choose in both rows before you check.'); return; }
      var hit = [0, 1].map(function (r) { return a.pick[r] === c.at[r]; }), right = hit[0] && hit[1], res = book[g].guess(c.id, right), n = book[g].count();
      a.seen = true;
      a.note = right ? join(b('Đúng. ', 'Right. '), why(g, c), b(' Đã đúng ' + n + ' câu.', ' Right so far: ' + n + '.'), res.reopened ? REOPEN : res.freed ? FREED : null)
        : join(hit[0] ? b('Dòng dưới chưa đúng. ', 'The lower row is not right. ') : hit[1] ? b('Dòng trên chưa đúng. ', 'The upper row is not right. ') : b('Cả hai dòng chưa đúng. ', 'Neither row is right. '), why(g, c), res.reopened ? REOPEN : AGAIN);
      if (n >= NEED) ctx.done(GAMES[g].task);
    }
    function render() {
      redraw.forEach(function (f) { f(); });
      clear(question).appendChild(bi(ask(st.game, now())));
      pic.innerHTML = picture(st.game, now(), me().seen);
      clear(msg).appendChild(bi(me().note || b('Chọn ở cả hai dòng rồi bấm Kiểm tra. Đã đúng ' + book[st.game].count() + ' câu, cần ' + NEED + '.', 'Choose in both rows, then press Check. Right so far: ' + book[st.game].count() + ' of ' + NEED + '.')));
    }
    render();
  }

  widget.model = { genotypes: ['AA', 'Aa', 'aa'], phenotype: phenotype, marks: marks, GAMES: GAMES, TRAITS: TRAITS, NEED: NEED, rows: rows, kinds: kinds, pair: pair };
  KL.registerWidget('b9-genetics-intro/genotype-reader', widget);
})(typeof window !== 'undefined' ? window : globalThis);
