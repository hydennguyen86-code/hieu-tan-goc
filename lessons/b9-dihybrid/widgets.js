/* Widget for b9-dihybrid: (1) which gametes a plant makes, (2) how many of the 16 boxes give one kind of seed, (3) colour the new kinds in the table.
 * Games 1 and 2: the guess comes before its result; only the first guess of a case counts. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function q(vi, en) { return { vi: vi, en: en }; }

  var PARENTS = ['AABB', 'AaBb', 'Aabb', 'aaBb', 'aabb'];

  function normalizePair(ch1, ch2) {
    if (ch1 === ch1.toUpperCase() && ch2 === ch2.toLowerCase()) return ch1 + ch2;
    if (ch2 === ch2.toUpperCase() && ch1 === ch1.toLowerCase()) return ch2 + ch1;
    return ch1 + ch2;
  }

  function gametes(genotype) {
    var a1 = genotype[0], a2 = genotype[1], b1 = genotype[2], b2 = genotype[3];
    return [a1 + b1, a1 + b2, a2 + b1, a2 + b2];
  }

  function combine(g1, g2) {
    return normalizePair(g1[0], g2[0]) + normalizePair(g1[1], g2[1]);
  }

  function classifyPhenotype(genotype) {
    var yellow = genotype.indexOf('A') !== -1;
    var round = genotype.indexOf('B') !== -1;
    if (yellow && round) return 'YR';
    if (yellow && !round) return 'YW';
    if (!yellow && round) return 'GR';
    return 'GW';
  }

  function gcd(a, b) {
    a = Math.abs(a);
    b = Math.abs(b);
    while (b) {
      var t = a % b;
      a = b;
      b = t;
    }
    return a || 1;
  }

  function punnett(p1, p2) {
    var g1 = gametes(p1);
    var g2 = gametes(p2);
    var counts = { YR: 0, YW: 0, GR: 0, GW: 0 };
    var genotypeSet = {};
    var cells = [];
    for (var r = 0; r < 4; r++) {
      var row = [];
      for (var c = 0; c < 4; c++) {
        var geno = combine(g1[r], g2[c]);
        var pheno = classifyPhenotype(geno);
        counts[pheno]++;
        genotypeSet[geno] = true;
        row.push({ genotype: geno, phenotype: pheno });
      }
      cells.push(row);
    }
    var nonZero = [counts.YR, counts.YW, counts.GR, counts.GW].filter(function (n) { return n > 0; });
    var g = nonZero.reduce(function (acc, n) { return gcd(acc, n); }, nonZero[0] || 1);
    var ratio = {
      YR: counts.YR / g,
      YW: counts.YW / g,
      GR: counts.GR / g,
      GW: counts.GW / g
    };
    return {
      p1: p1,
      p2: p2,
      g1: g1,
      g2: g2,
      cells: cells,
      counts: counts,
      ratio: ratio,
      uniqueGenotypes: Object.keys(genotypeSet).length,
      total: 16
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

  var KIND = { YR: q('vàng, trơn', 'yellow, round'), YW: q('vàng, nhăn', 'yellow, wrinkled'), GR: q('xanh, trơn', 'green, round'), GW: q('xanh, nhăn', 'green, wrinkled') };
  var MAKE = [
    { id: 'm1', plant: 'AaBb', options: ['AB, Ab, aB, ab', 'AB, ab', 'Aa, Bb'], answer: 0, why: q('A đi được với B hoặc b, a cũng vậy.', 'A can go with B or b, and so can a.') },
    { id: 'm2', plant: 'AAbb', options: ['AA, bb', 'A, b', 'Ab'], answer: 2, why: q('Giao tử nhận một allele của mỗi cặp. Ở cây này lần nào cũng là A và b.', 'A gamete takes one allele of each pair. Here that is A and b every time.') },
    { id: 'm3', plant: 'AABb', options: ['AA, Bb', 'AB, Ab, aB, ab', 'AB, Ab'], answer: 2, why: q('Cặp AA chỉ cho A. Cặp Bb cho B hoặc b.', 'Pair AA only gives A. Pair Bb gives B or b.') },
    { id: 'm4', plant: 'aaBb', options: ['AB, aB, ab', 'aB, ab', 'aa, Bb'], answer: 1, why: q('Cây không có A, nên giao tử nào cũng mang a.', 'The plant has no A, so every gamete carries a.') },
    { id: 'm5', plant: 'AaBB', options: ['AB, Ab, aB', 'AB, aB', 'Aa, BB'], answer: 1, why: q('Cặp Aa cho A hoặc a. Cặp BB chỉ cho B.', 'Pair Aa gives A or a. Pair BB only gives B.') },
    { id: 'm6', plant: 'Aabb', options: ['Ab, ab', 'AB, ab', 'Ab, aB'], answer: 0, why: q('Cây không có B, nên giao tử nào cũng mang b.', 'The plant has no B, so every gamete carries b.') }
  ];
  /* ask: the kind of seed to count in the 4 by 4 table of plants p1 and p2 */
  var COUNT = [
    { id: 'n1', p1: 'AaBb', p2: 'aabb', ask: 'GW', options: [1, 4, 8], answer: 1, why: q('Cây aabb góp ab ở cả bốn cột. Chỉ hàng ab cho hạt xanh, nhăn.', 'The aabb plant gives ab in all four columns. Only row ab gives green, wrinkled seeds.') },
    { id: 'n2', p1: 'AaBb', p2: 'AaBb', ask: 'YR', options: [9, 12, 8], answer: 0, why: q('12 ô có A nên vàng. Trong 12 ô đó, 9 ô có thêm B.', '12 boxes have A, so they are yellow. Of these 12, 9 also have B.') },
    { id: 'n3', p1: 'AaBb', p2: 'AABB', ask: 'YW', options: [0, 4, 3], answer: 0, why: q('Cây AABB góp B vào mọi ô, nên không có hạt nhăn.', 'The AABB plant puts B in every box, so no seed is wrinkled.') },
    { id: 'n4', p1: 'AaBb', p2: 'AAbb', ask: 'YR', options: [4, 16, 8], answer: 2, why: q('Ô nào cũng có A. Chỉ hai hàng AB và aB có B.', 'Every box has A. Only rows AB and aB have B.') },
    { id: 'n5', p1: 'AABb', p2: 'aaBb', ask: 'YW', options: [1, 0, 4], answer: 2, why: q('Ô nào cũng có A. Muốn nhăn thì phải nhận b từ cả hai bên.', 'Every box has A. A wrinkled seed needs b from both sides.') },
    { id: 'n6', p1: 'AaBb', p2: 'aaBB', ask: 'GR', options: [4, 8, 9], answer: 1, why: q('Ô nào cũng có B. Hai hàng aB và ab cho hạt xanh.', 'Every box has B. Rows aB and ab give green seeds.') }
  ];
  var GAMES = [
    { id: 'make', task: 'b9dh-t1', name: q('Giao tử', 'Gametes'), cases: MAKE },
    { id: 'count', task: 'b9dh-t2', name: q('Đếm ô', 'Count boxes'), cases: COUNT }
  ];
  var PAINT = { name: q('Tô bảng', 'Colour the table'), kinds: ['YW', 'GR'] };
  var NEED = 4;
  function types(plant) { return gametes(plant).filter(function (g, i, all) { return all.indexOf(g) === i; }); }

  var INK = '#0f172a';
  var TONE = { YR: ['#fef08a', '#a16207'], YW: ['#fed7aa', '#c2410c'], GR: ['#bbf7d0', '#15803d'], GW: ['#bae6fd', '#0369a1'] };
  function text(x, y, s) { return KL.svg.t(x, y, s, s, { size: 22, weight: 700, fill: INK }); }
  /** One chromosome with its allele: gene A/a on the long pair, B/b on the short pair. */
  function rod(x, y, s) {
    var big = s === s.toUpperCase(), h = s.toUpperCase() === 'A' ? 52 : 36;
    return '<rect class="rod" data-a="' + s + '" x="' + (x - 15) + '" y="' + (y - h / 2) + '" width="30" height="' + h + '" rx="11" fill="' + (big ? '#bfdbfe' : '#fef3c7') + '" stroke="' + (big ? '#1d4ed8' : '#b45309') + '" stroke-width="2.5"/>' + text(x, y + 8, s);
  }
  function picMake(c, open) {
    var g = types(c.plant), s = '<rect width="400" height="238" rx="16" fill="#f8fafc"/><rect x="92" y="10" width="216" height="80" rx="34" fill="#ffffff" stroke="#64748b" stroke-width="3"/>' +
      rod(134, 50, c.plant[0]) + rod(168, 50, c.plant[1]) + rod(232, 50, c.plant[2]) + rod(266, 50, c.plant[3]) + KL.svg.arrow(200, 98, 200, 126);
    if (!open) return s + '<rect class="blank" x="40" y="142" width="320" height="78" rx="14" fill="none" stroke="#64748b" stroke-width="2.5" stroke-dasharray="7 5"/>';
    return s + g.map(function (k, i) {
      var x = 200 + (i - (g.length - 1) / 2) * 98;
      return '<g class="gamete" data-g="' + k + '"><circle cx="' + x + '" cy="182" r="45" fill="#ffffff" stroke="#64748b" stroke-width="3"/>' + rod(x - 17, 182, k[0]) + rod(x + 17, 182, k[1]) + '</g>';
    }).join('');
  }
  function picCount(c, open) {
    var r = punnett(c.p1, c.p2), s = '<rect width="400" height="226" rx="16" fill="#f8fafc"/>';
    r.g2.forEach(function (g, j) { s += text(103 + 82 * j, 34, g); });
    r.cells.forEach(function (row, i) {
      s += text(34, 74 + 42 * i, r.g1[i]);
      row.forEach(function (k, j) {
        var hit = open && k.phenotype === c.ask;
        s += '<rect class="box' + (hit ? ' hit' : '') + '" x="' + (62 + 82 * j) + '" y="' + (46 + 42 * i) + '" width="82" height="42" fill="' + (hit ? TONE[c.ask][0] : '#ffffff') + '" stroke="' + (hit ? TONE[c.ask][1] : '#94a3b8') + '" stroke-width="' + (hit ? 3.5 : 1.5) + '"/>' + (open ? text(103 + 82 * j, 74 + 42 * i, k.genotype) : '');
      });
    });
    return s;
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b9-dihybrid-w', '.b9dh .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b9dh .wk-seg{flex-wrap:wrap}.b9dh .wk-seg button{min-height:46px;min-width:48px}.b9dh .wk-group{margin-top:.6rem}' +
      '.b9dh-grid{display:grid;grid-template-columns:2.4rem repeat(4,minmax(0,1fr));gap:4px;max-width:460px;margin:.6rem auto;align-items:center;text-align:center;font-weight:700}' +
      '.b9dh-grid button{min-height:48px;padding:0;border:2px solid #94a3b8;border-radius:8px;background:#fff;color:#0f172a;font:inherit;cursor:pointer}' +
      '.b9dh-grid button[data-mark="YW"]{background:#fed7aa;border:4px solid #c2410c}.b9dh-grid button[data-mark="GR"]{background:#bbf7d0;border:4px dashed #15803d}');
    var st = { game: 0, at: [0, 0], shown: [null, null], brush: 'YW', paint: { YW: {}, GR: {} }, found: {}, note: '' };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    var board = punnett('AaBb', 'AaBb');
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b9dh'), redraw = [];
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
    var pics = [
      KL.svg.create(400, 238, { alt: q('Tế bào của cây có hai cặp nhiễm sắc thể; đoán xong mới hiện các loại giao tử', 'A plant cell with two chromosome pairs; the gamete types show after the guess') }),
      KL.svg.create(400, 226, { alt: q('Bảng 16 ô có giao tử ở hai cạnh; đoán xong mới hiện kiểu gene trong ô', 'A table of 16 boxes with gametes on two sides; the genotypes show after the guess') })
    ];
    pics.forEach(function (p) { p.setAttribute('data-role', 'picture'); });
    var frames = pics.map(function (p) { return h('div', null, [p]); });
    var say = h('div.wk-readout', { 'data-role': 'ask' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1, 2], function (i) { return { pressed: st.game === i, label: i < 2 ? GAMES[i].name : PAINT.name }; }, function (i) { st.game = i; }));
    var cases = seg('case', q('Câu số', 'Question'), [0, 1, 2, 3, 4, 5], function (i) {
      if (st.game > 1) return { pressed: false, label: q(String(i + 1), String(i + 1)) };
      var b = book[st.game], id = GAMES[st.game].cases[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '', t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
      return { pressed: st.at[st.game] === i, mark: m, label: q(t, t) };
    }, function (i) {
      var g = st.game, id = GAMES[g].cases[i].id;
      st.at[g] = i;
      st.shown[g] = book[g].ok[id] || book[g].lock[id] ? { id: id, old: true } : null;
    });
    wrap.appendChild(cases);
    wrap.appendChild(say);
    frames.forEach(function (f) { wrap.appendChild(f); });
    var picks = seg('pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) {
      if (st.game > 1) return { pressed: false, label: q('–', '–') };
      var o = now().options[i], s = st.shown[st.game];
      return { pressed: !!s && s.pick === i, label: st.game ? q(o + ' ô', o + ' boxes') : q(o, o) };
    }, function (i) {
      var g = st.game, c = now();
      if (st.shown[g]) { st.shown[g].late = true; return; }   // a result is on screen: choose a case first
      var right = i === c.answer;
      st.shown[g] = { id: c.id, pick: i, right: right, res: book[g].guess(c.id, right) };
      if (book[g].count() >= NEED) ctx.done(GAMES[g].task);
    });
    wrap.appendChild(picks);

    /* The table to colour: the child checks it, then ticks the third task by hand. */
    var boxes = [], grid = h('div.b9dh-grid', { role: 'group', 'data-role': 'grid' }, [h('span', null, [''])]);
    board.g2.forEach(function (g) { grid.appendChild(h('span', null, [g])); });
    board.cells.forEach(function (row, i) {
      grid.appendChild(h('span', null, [board.g1[i]]));
      row.forEach(function (k, j) {
        var n = 4 * i + j, b = h('button', { type: 'button', 'data-value': String(n), onclick: function () {
          var set = st.paint[st.brush];
          st.note = '';
          if (st.found[st.brush]) st.note = 'kept'; else if (set[n]) delete set[n]; else set[n] = true;
          render();
        } }, [k.genotype]);
        boxes.push({ el: b, kind: k.phenotype });
        grid.appendChild(b);
      });
    });
    var paint = h('div', null, [
      seg('brush', q('Con đang tìm', 'You are looking for'), PAINT.kinds, function (k) { return { pressed: st.brush === k, label: q('Hạt ' + KIND[k].vi + (st.found[k] ? ' ✓' : ''), KIND[k].en.charAt(0).toUpperCase() + KIND[k].en.slice(1) + (st.found[k] ? ' ✓' : '')) }; }, function (k) { st.brush = k; st.note = ''; }),
      grid,
      h('div.wk-seg', { role: 'group', 'data-role': 'check' }, [h('button', { type: 'button', 'data-value': 'check', onclick: function () {
        var set = st.paint[st.brush], wrong = boxes.some(function (b, i) { return set[i] && b.kind !== st.brush; }), miss = boxes.some(function (b, i) { return !set[i] && b.kind === st.brush; });
        st.note = !Object.keys(set).length ? 'empty' : wrong ? 'wrong' : miss ? 'miss' : 'right';
        if (st.note === 'right') st.found[st.brush] = true;
        render();
      } }, [bi(q('Kiểm tra', 'Check'))])])
    ]);
    wrap.appendChild(paint);
    wrap.appendChild(msg);

    function sayPaint() {
      var k = KIND[st.brush], both = st.found.YW && st.found.GR;
      if (both && (st.note === 'right' || st.note === 'kept' || !st.note)) return q('Đủ cả hai kiểu. Mỗi kiểu có 3 ô trong 16 ô. Con đánh dấu việc thứ ba nhé.', 'Both kinds are complete. Each has 3 of the 16 boxes. Now tick the third task.');
      if (st.note === 'right' || st.note === 'kept') return q('Các ô ' + k.vi + ' đã đủ. Con chọn kiểu còn lại.', 'All ' + k.en + ' boxes are found. Choose the other kind.');
      if (st.note === 'wrong') return q('Có ô chọn nhầm. Con xem lại từng ô có A không, có B không.', 'At least one box is wrong. For each box, look for an A and for a B.');
      if (st.note === 'miss') return q('Các ô đã chọn đều đúng, nhưng vẫn còn thiếu.', 'Every box you chose is right, but some are missing.');
      if (st.note === 'empty') return q('Con chưa chọn ô nào.', 'You have not chosen any box yet.');
      return q('Bấm vào ô để chọn, bấm lần nữa để bỏ. Xong thì bấm Kiểm tra.', 'Press a box to choose it, press again to undo. Then press Check.');
    }
    function note() {
      if (st.game > 1) return sayPaint();
      var g = st.game, s = st.shown[g], n = book[g].count(), c = now();
      if (!s) return q('Đã đúng ' + n + ' trên ' + NEED + ' câu cần có.', 'Right so far: ' + n + ' of the ' + NEED + ' you need.');
      if (s.late) return q('Câu này đã hiện kết quả. Con chọn một câu khác nhé.', 'This one already shows its result. Pick another one.');
      if (s.old) return book[g].ok[s.id] ? join(q('Câu này con đã đoán đúng. ', 'You got this one right. '), c.why) : join(c.why, AGAIN);
      return join(join(s.right ? q('Đúng. ', 'Right. ') : q('Chưa đúng. ', 'Not yet. '), c.why), s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
    }
    var KEY = q('A vàng, a xanh, B trơn, b nhăn. ', 'A yellow, a green, B round, b wrinkled. ');
    function ask() {
      if (st.game > 1) return join(KEY, q('Bảng của phép lai AaBb × AaBb. Tìm mọi ô cho hạt ' + KIND[st.brush].vi + '.', 'This is the table of AaBb × AaBb. Find every box that gives ' + KIND[st.brush].en + ' seeds.'));
      var c = now();
      if (!st.game) return q('Cây ' + c.plant + ' tạo những loại giao tử nào? Hai cặp gene nằm trên hai cặp nhiễm sắc thể khác nhau.', 'Which gametes does a plant with ' + c.plant + ' make? The two genes are on two different chromosome pairs.');
      return join(KEY, q('Lai ' + c.p1 + ' × ' + c.p2 + '. Trong 16 ô, mấy ô cho hạt ' + KIND[c.ask].vi + '?', 'Cross ' + c.p1 + ' × ' + c.p2 + '. How many of the 16 boxes give ' + KIND[c.ask].en + ' seeds?'));
    }
    function render() {
      redraw.forEach(function (f) { f(); });
      var g = st.game;
      frames.forEach(function (f, i) { f.hidden = g !== i; });
      cases.hidden = picks.hidden = g > 1; paint.hidden = g < 2;
      if (g < 2) pics[g].innerHTML = (g ? picCount : picMake)(now(), !!st.shown[g]);
      boxes.forEach(function (b, i) {
        var k = st.paint[st.brush][i] ? st.brush : PAINT.kinds.filter(function (x) { return st.found[x] && st.paint[x][i]; })[0] || '';
        b.el.setAttribute('data-mark', k); b.el.setAttribute('aria-pressed', k === st.brush ? 'true' : 'false');
      });
      clear(say).appendChild(bi(ask()));
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = { gametes: gametes, classifyPhenotype: classifyPhenotype, punnett: punnett, PARENTS: PARENTS.slice(), marks: marks, types: types, MAKE: MAKE, COUNT: COUNT, GAMES: GAMES, PAINT: PAINT, NEED: NEED, KIND: KIND };
  KL.registerWidget('b9-dihybrid/punnett-4x4', mount);
})(typeof window === 'undefined' ? globalThis : window);
