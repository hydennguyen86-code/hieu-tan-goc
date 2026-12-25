/* Widget for b9-sex-linkage: predict what the gametes give, then see the chromosomes. Only the first guess of each case counts. */
(function (root) {
  'use strict';
  var KL = root.KL;

  /* kept from the first version: all egg x sperm pairs of a human couple */
  function cross(fatherGamete, motherGamete) {
    var F = ['X', 'Y'], M = ['X', 'X'], pairs = [], xx = 0, xy = 0, selected = null;
    F.forEach(function (f) {
      M.forEach(function (m) {
        var z = f === 'Y' ? 'XY' : 'XX';
        if (z === 'XX') xx++; else xy++;
        pairs.push({ father: f, mother: m, zygote: z, sex: z === 'XX' ? 'female' : 'male' });
      });
    });
    if (fatherGamete && motherGamete) {
      var y = fatherGamete === 'Y';
      selected = { father: y ? 'Y' : 'X', mother: 'X', zygote: y ? 'XY' : 'XX', karyotype: y ? '44A + XY' : '44A + XX', sex: y ? 'male' : 'female' };
    }
    return { pairs: pairs, xxCount: xx, xyCount: xy, ratioXX: xx / pairs.length, ratioXY: xy / pairs.length, ratioLabel: '1 : 1', selected: selected };
  }

  /** Kinds of sperm of a male fruit fly (no crossing over). cell = list of pairs, a pair = [rod, rod], a rod = its alleles. */
  function gametes(cell) {
    var out = [''];
    cell.forEach(function (pair) {
      var next = [];
      out.forEach(function (g) { pair.forEach(function (rod) { next.push(g ? g + '|' + rod : rod); }); });
      out = next;
    });
    return out.filter(function (g, i) { return out.indexOf(g) === i; });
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

  function same(s) { return { vi: s, en: s }; }
  function kinds(n) { return { vi: n + ' loại', en: n + (n === 1 ? ' kind' : ' kinds') }; }
  var FLY = { vi: 'Đây là tế bào sinh tinh của một ruồi giấm đực. Chỉ xét hai cặp gene này, nó tạo mấy loại tinh trùng?', en: 'This is a sperm-making cell of a male fruit fly. Looking only at these two gene pairs, how many kinds of sperm does it make?' };
  var HOPPER = { vi: 'Châu chấu cái có hai NST X, châu chấu đực chỉ có một X. ', en: 'A female grasshopper has two X chromosomes, a male has only one X. ' };
  var BEE = { vi: 'Ong cái nở từ trứng đã thụ tinh, có hai bộ NST. Ong đực chỉ có một bộ. ', en: 'Female bees hatch from fertilised eggs and have two sets of chromosomes. Males have only one set. ' };
  function add(a, vi, en) { return { vi: a.vi + vi, en: a.en + en }; }

  var GROUPS = [
    { id: 'human', task: 'b9sl-t1', name: { vi: 'Người', en: 'Humans' }, cases: [
      { id: 'h1', sperm: 'X', ask: { vi: 'Tinh trùng mang X gặp trứng. Hợp tử có bộ NST nào?', en: 'A sperm with an X meets the egg. Which chromosome set does the zygote have?' },
        options: [same('44A + XY'), same('44A + XX'), same('22A + XX')], answer: 1,
        why: { vi: '22 NST thường từ mỗi bên cộng lại thành 44, thêm X và X.', en: '22 autosomes from each side make 44, plus X and X.' } },
      { id: 'h2', sperm: 'Y', ask: { vi: 'Tinh trùng mang Y gặp trứng. Hợp tử có bộ NST nào?', en: 'A sperm with a Y meets the egg. Which chromosome set does the zygote have?' },
        options: [same('22A + XY'), same('44A + XX'), same('44A + XY')], answer: 2,
        why: { vi: 'Trứng góp 22 NST thường và X, tinh trùng góp 22 NST thường và Y.', en: 'The egg gives 22 autosomes and X, the sperm gives 22 autosomes and Y.' } },
      { id: 'h3', child: 'Y', ask: { vi: 'Hợp tử là 44A + XY. Tinh trùng đã mang gì?', en: 'The zygote is 44A + XY. What did the sperm carry?' },
        options: [same('22A + Y'), same('22A + X'), same('44A + Y')], answer: 0,
        why: { vi: 'Giao tử chỉ có một nửa bộ NST, và trứng không có Y để góp.', en: 'A gamete has half of the set, and the egg has no Y to give.' } },
      { id: 'h4', child: 'X', ask: { vi: 'Hợp tử là 44A + XX. Tinh trùng đã mang gì?', en: 'The zygote is 44A + XX. What did the sperm carry?' },
        options: [same('22A + Y'), same('44A + X'), same('22A + X')], answer: 2,
        why: { vi: 'Hợp tử không có Y, nên tinh trùng này phải là loại mang X.', en: 'The zygote has no Y, so this sperm must be the X kind.' } }
    ] },
    { id: 'animal', task: 'b9sl-t2', name: { vi: 'Loài khác', en: 'Other animals' }, cases: [
      { id: 'g1', ask: add(HOPPER, 'Tinh trùng không mang X gặp trứng mang X. Con non là gì?', 'A sperm without an X meets an egg with an X. What is the young one?'),
        options: [{ vi: 'Con cái', en: 'Female' }, { vi: 'Con đực', en: 'Male' }, { vi: 'Cả hai đều có thể', en: 'It could be either' }], answer: 1,
        why: { vi: 'Hợp tử chỉ có một X, giống châu chấu bố.', en: 'The zygote has one X only, like the father.' } },
      { id: 'g2', ask: add(HOPPER, 'Xét NST X, châu chấu đực tạo mấy loại tinh trùng?', 'Looking at the X, how many kinds of sperm does the male make?'),
        options: [kinds(1), kinds(4), kinds(2)], answer: 2,
        why: { vi: 'X chỉ đi về một bên, nên có tinh trùng mang X và có tinh trùng không mang X.', en: 'The X goes to one side only, so some sperm carry an X and some do not.' } },
      { id: 'b1', ask: add(BEE, 'Ong chúa đẻ một trứng không được thụ tinh. Trứng nở ra gì?', 'The queen lays an egg that is not fertilised. What hatches?'),
        options: [{ vi: 'Ong đực', en: 'A male bee' }, { vi: 'Ong cái', en: 'A female bee' }, { vi: 'Không nở được', en: 'Nothing hatches' }], answer: 0,
        why: { vi: 'Trứng chỉ có một bộ NST, và một bộ là đủ để thành ong đực.', en: 'The egg has one set of chromosomes, and one set is enough for a male bee.' } },
      { id: 'b2', ask: add(BEE, 'Vậy một con ong đực có bố mẹ thế nào?', 'So which parents does a male bee have?'),
        options: [{ vi: 'Chỉ có bố', en: 'Only a father' }, { vi: 'Có cả bố và mẹ', en: 'Both a father and a mother' }, { vi: 'Chỉ có mẹ', en: 'Only a mother' }], answer: 2,
        why: { vi: 'Không có tinh trùng nào góp NST cho nó. Nó nhận tất cả từ ong chúa.', en: 'No sperm gave it any chromosomes. It got them all from the queen.' } }
    ] },
    { id: 'gene', task: 'b9sl-t3', name: { vi: 'Hai cặp gene', en: 'Two gene pairs' }, cases: [
      { id: 'n1', cell: [['BV', 'bv']], ask: FLY, options: [kinds(4), kinds(2), kinds(1)], answer: 1,
        why: { vi: 'Hai allele trên cùng một chiếc NST đi chung, nên mỗi chiếc cho một loại.', en: 'Two alleles on one chromosome travel together, so each chromosome gives one kind.' } },
      { id: 'n2', cell: [['B', 'b'], ['V', 'v']], ask: FLY, options: [kinds(1), kinds(2), kinds(4)], answer: 2,
        why: { vi: 'Hai cặp NST tách độc lập: B hoặc b, ghép với V hoặc v.', en: 'The two chromosome pairs separate independently: B or b, with V or v.' } },
      { id: 'n3', cell: [['BV', 'BV']], ask: FLY, options: [kinds(1), kinds(4), kinds(2)], answer: 0,
        why: { vi: 'Hai chiếc NST giống hệt nhau, nên tinh trùng nào cũng như nhau.', en: 'The two chromosomes are the same, so every sperm is the same.' } },
      { id: 'n4', cell: [['BV', 'bV']], ask: FLY, options: [kinds(4), kinds(1), kinds(2)], answer: 2,
        why: { vi: 'Hai chiếc chỉ khác nhau ở B và b, chiếc nào cũng mang V.', en: 'The two differ only in B and b; both carry V.' } }
    ] }
  ];
  var NEED = 3;

  /* ---------- pictures ---------- */
  var COL = { X: ['#fed7aa', '#c2410c'], Y: ['#99f6e4', '#0f766e'], n: ['#fde68a', '#92400e'], B: ['#bfdbfe', '#1d4ed8'], b: ['#e9d5ff', '#7e22ce'] };
  function letter(x, y, s) { return KL.svg.t(x, y, s, s, { size: 23, weight: 700, fill: '#0f172a' }); }
  /** one chromosome with its letters, centre (x, y) */
  function rod(x, y, letters) {
    var c = COL[letters[0]] || (letters[0] === 'V' ? COL.B : COL.b), h = letters.length > 1 ? 78 : letters === 'Y' ? 32 : 46, out = '<rect class="chr" data-g="' + letters + '" x="' + (x - 15) + '" y="' + (y - h / 2) + '" width="30" height="' + h + '" rx="13" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="2.5"/>';
    return out + letters.split('').map(function (s, i) { return letter(x, y + 8 + (letters.length > 1 ? (i ? 19 : -19) : 0), s); }).join('');
  }
  function rods(x, y, list) { return list.map(function (r, i) { return rod(x + (i - (list.length - 1) / 2) * 34, y, r); }).join(''); }
  function round(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#ffffff" stroke="#64748b" stroke-width="3"/>'; }
  function sperm(x, y, list, big) {
    var rx = 26 + (list.length > 1 ? 17 : 0), ry = big ? 52 : 38;
    return '<path d="M' + x + ',' + (y + ry) + ' q 12,8 0,16 q -12,8 0,16" fill="none" stroke="#64748b" stroke-width="3"/><ellipse class="sperm" cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="#ffffff" stroke="#64748b" stroke-width="3"/>' + rods(x, y, list);
  }
  function ask(x, y) { return letter(x, y + 8, '?'); }
  function arrow(x1, x2, y) { return KL.svg.arrow(x1, y, x2, y, '#64748b', 4); }
  function draw(c, open) {
    var bg = '<rect width="400" height="232" rx="16" fill="#f8fafc"/>', o = '';
    if (c.sperm || c.child) {
      o = sperm(56, 96, c.sperm ? [c.sperm] : open ? [c.child] : []) + (c.child && !open ? ask(56, 96) : '') + letter(112, 104, '+') + round(172, 96, 42) + rods(172, 96, ['X']) + arrow(226, 262, 96) + round(326, 96, 50) +
        (c.child ? rods(326, 96, ['X', c.child]) : open ? rods(326, 96, ['X', c.sperm]) : ask(326, 96));
    } else if (c.id === 'g1') {
      o = sperm(56, 96, []) + letter(112, 104, '+') + round(172, 96, 42) + rods(172, 96, ['X']) + arrow(226, 262, 96) + round(326, 96, 50) + (open ? rods(326, 96, ['X']) : ask(326, 96));
    } else if (c.id === 'g2') {
      o = round(84, 96, 50) + rods(84, 96, ['X']) + arrow(150, 194, 96) + (open ? sperm(250, 96, ['X']) + sperm(334, 96, []) : ask(290, 96));
    } else if (c.id === 'b1') {
      o = round(84, 96, 50) + rods(84, 96, ['n']) + arrow(150, 194, 96) + (open ? bee(290, 100) : ask(290, 96));
    } else if (c.id === 'b2') {
      o = (open ? round(62, 96, 42) + rods(62, 96, ['n']) + sperm(188, 96, []) + '<path class="none" d="M156,56 L220,136 M220,56 L156,136" stroke="#b91c1c" stroke-width="5" stroke-linecap="round"/>' : ask(62, 96) + ask(188, 96)) + letter(133, 104, '+') + arrow(236, 266, 96) + bee(326, 100);
    } else {
      var list = c.cell.reduce(function (a, p) { return a.concat(p); }, []), g = gametes(c.cell);
      o = round(82, 100, list.length > 2 ? 74 : 58) + rods(82, 100, list) + arrow(164, 196, 100);
      if (!open) o += ask(290, 100);
      else if (g.length > 2) o += g.map(function (s, i) { return sperm(248 + 100 * (i % 2), 48 + 114 * Math.floor(i / 2), s.split('|')); }).join('');
      else o += g.map(function (s, i) { return sperm(g.length > 1 ? 250 + 82 * i : 290, 92, s.split('|'), true); }).join('');
    }
    return bg + o;
  }
  function bee(x, y) {
    return '<ellipse cx="' + (x - 14) + '" cy="' + (y - 28) + '" rx="13" ry="22" fill="#e0f2fe" stroke="#64748b" stroke-width="2"/><ellipse cx="' + (x + 12) + '" cy="' + (y - 28) + '" rx="13" ry="22" fill="#e0f2fe" stroke="#64748b" stroke-width="2"/><ellipse class="bee" cx="' + x + '" cy="' + y + '" rx="42" ry="23" fill="#fbbf24" stroke="#1c1917" stroke-width="3"/>' +
      '<path d="M' + (x - 10) + ',' + (y - 21) + ' v42 M' + (x + 6) + ',' + (y - 22) + ' v44 M' + (x + 22) + ',' + (y - 18) + ' v36" stroke="#1c1917" stroke-width="6"/><circle cx="' + (x - 28) + '" cy="' + (y - 4) + '" r="4" fill="#1c1917"/>';
  }

  var AGAIN = { vi: ' Con làm đúng một câu mới rồi quay lại câu này.', en: ' Get a new one right, then come back to this one.' };
  var REOPEN = { vi: ' Con được thử lại các câu còn lại.', en: ' You can try the remaining ones again.' };
  var FREED = { vi: ' Câu làm sai lúc trước đã mở lại.', en: ' The one you missed is open again.' };
  function join(a, b) { return b ? { vi: a.vi + b.vi, en: a.en + b.en } : a; }

  function widget(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b9-sex-linkage-w', '.b9sl .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b9sl .wk-seg button{min-height:46px;min-width:48px}.b9sl .wk-group{margin-top:.6rem}');
    var st = { g: 0, at: [0, 0, 0], note: [null, null, null], seen: [null, null, null], pick: [null, null, null] };
    var book = GROUPS.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    var redraw = [], wrap = h('div.b9sl');
    container.appendChild(wrap);
    function group() { return GROUPS[st.g]; }
    function now() { return group().cases[st.at[st.g]]; }
    function seg(role, label, n, look, press) {
      var btns = [];
      for (var i = 0; i < n; i++) (function (v) { btns.push({ was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }); })(i);
      redraw.push(function () {
        btns.forEach(function (b, v) {
          var o = look(v), key = o.label.vi + '/' + o.label.en;
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false'); b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== key) { clear(b.el).appendChild(bi(o.label)); b.was = key; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))]);
    }
    wrap.appendChild(seg('mode', { vi: 'Con chọn nhóm nào?', en: 'Which group?' }, 3, function (v) { return { pressed: st.g === v, label: GROUPS[v].name }; }, function (v) { st.g = v; }));
    wrap.appendChild(seg('case', { vi: 'Câu số', en: 'Case' }, 4, function (v) {
      var id = group().cases[v].id, m = book[st.g].ok[id] ? 'ok' : book[st.g].lock[id] ? 'lock' : '';
      return { pressed: st.at[st.g] === v, mark: m, label: same(v + 1 + (m === 'ok' ? ' ✓' : m ? ' ✗' : '')) };
    }, function (v) {
      if (book[st.g].lock[group().cases[v].id]) { st.note[st.g] = { vi: 'Câu này đang để sau. Con làm đúng một câu mới đã.', en: 'This one is waiting. Get a new one right first.' }; return; }
      st.at[st.g] = v; st.note[st.g] = st.seen[st.g] = st.pick[st.g] = null;
    }));
    var pic = KL.svg.create(400, 232, { alt: { vi: 'Giao tử và nhiễm sắc thể của câu đang chọn; đoán xong mới hiện kết quả', en: 'Gametes and chromosomes of the chosen case; the result shows after the guess' } });
    pic.setAttribute('data-role', 'picture');
    var question = h('div.wk-readout', { 'data-role': 'ask' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    wrap.appendChild(question); wrap.appendChild(pic);
    wrap.appendChild(seg('pick', { vi: 'Con đoán', en: 'Your guess' }, 3, function (v) { return { pressed: st.pick[st.g] === v, label: now().options[v] }; }, function (v) {
      var g = st.g, c = now(), b = book[g];
      if (b.ok[c.id]) { st.note[g] = { vi: 'Câu này con làm đúng rồi. Con chọn câu khác nhé.', en: 'You already have this one. Pick another case.' }; return; }
      if (b.lock[c.id]) { st.note[g] = join({ vi: 'Câu này đang để sau.', en: 'This one is waiting.' }, AGAIN); return; }
      var right = v === c.answer, res = b.guess(c.id, right);
      st.pick[g] = v; st.seen[g] = c.id;
      st.note[g] = join(join({ vi: right ? 'Đúng. ' : 'Chưa đúng. ', en: right ? 'Right. ' : 'Not yet. ' }, c.why), right ? (res.freed ? FREED : null) : res.reopened ? REOPEN : AGAIN);
      if (b.count() >= NEED) ctx.done(GROUPS[g].task);
    }));
    wrap.appendChild(msg);
    function render() {
      redraw.forEach(function (f) { f(); });
      clear(question).appendChild(bi(now().ask));
      pic.innerHTML = draw(now(), st.seen[st.g] === now().id);
      clear(msg).appendChild(bi(st.note[st.g] || { vi: 'Bấm một lựa chọn để đoán. Đã đúng ' + book[st.g].count() + ' trên 4 câu.', en: 'Press an option to guess. Right so far: ' + book[st.g].count() + ' of 4.' }));
    }
    render();
  }

  widget.model = { GAMETES_FATHER: ['X', 'Y'], GAMETES_MOTHER: ['X', 'X'], cross: cross, gametes: gametes, marks: marks, GROUPS: GROUPS, NEED: NEED };
  KL.registerWidget('b9-sex-linkage/sex-determiner', widget);
})(typeof window !== 'undefined' ? window : globalThis);
