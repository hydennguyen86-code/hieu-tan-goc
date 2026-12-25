/* Widget for c9-acetic-acid: (1) predict what is seen when acetic acid meets a substance; (2) predict the ester.
 * Only the first check of each case counts. */
(function (root) {
  'use strict';
  var KL = root.KL;

  var TESTS = [
    { id: 'litmus', eq: 'CH₃COOH ⇌ CH₃COO⁻ + H⁺' },
    { id: 'mg', eq: '2CH₃COOH + Mg → (CH₃COO)₂Mg + H₂' },
    { id: 'cuo', eq: '2CH₃COOH + CuO → (CH₃COO)₂Cu + H₂O' },
    { id: 'naoh', eq: 'CH₃COOH + NaOH → CH₃COONa + H₂O' },
    { id: 'caco3', eq: '2CH₃COOH + CaCO₃ → (CH₃COO)₂Ca + CO₂ + H₂O' }
  ];
  function react(substance) {
    var key = String(substance || '').toLowerCase();
    return TESTS.filter(function (t) { return t.id === key; })[0] || TESTS[0];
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

  function b(vi, en) { return { vi: vi, en: en }; }
  function f(s) { return { vi: s, en: s }; }

  /* liquid / liquid2: colour of the tube before and after; seen: the short label drawn after the check. */
  var DROP = [
    { id: 'litmus', name: b('Quỳ tím', 'Litmus'), sign: b('Quỳ tím', 'Litmus'), answer: 0,
      options: [b('Giấy hoá đỏ', 'It turns red'), b('Giấy hoá xanh', 'It turns blue'), b('Giấy vẫn tím', 'It stays purple')], seen: b('Giấy hoá đỏ', 'Paper is red'),
      ask: b('Cô nhúng mẩu quỳ tím vào dung dịch acetic acid. Giấy sẽ thế nào?', 'The teacher dips purple litmus paper into acetic acid solution. What happens to the paper?'),
      why: b('Trong nước, một phần acetic acid tách ra ion H⁺. Có H⁺ là quỳ tím hoá đỏ.', 'In water, part of the acetic acid gives off H⁺ ions. H⁺ turns litmus red.') },
    { id: 'mg', name: f('Mg'), sign: f('Mg'), answer: 2, gas: 'H₂',
      options: [b('Sủi khí CO₂', 'CO₂ bubbles'), b('Mg vẫn nguyên', 'Mg stays the same'), b('Sủi khí H₂', 'H₂ bubbles')],
      ask: b('Cô thả một mảnh magnesium vào dung dịch acetic acid. Con sẽ thấy gì?', 'The teacher drops a strip of magnesium into acetic acid solution. What will you see?'),
      why: b('Mg đẩy hydrogen ra khỏi acid: ', 'Mg pushes hydrogen out of the acid: ') },
    { id: 'cuo', name: f('CuO'), sign: b('Bột CuO', 'CuO powder'), answer: 2, liquid2: '#7dd3fc', seen: b('Dung dịch xanh', 'Blue solution'),
      options: [b('Sủi khí H₂', 'H₂ bubbles'), b('Bột đen vẫn nguyên', 'The black powder stays'), b('Bột tan, nước hoá xanh', 'It dissolves, liquid turns blue')],
      ask: b('Cô cho dung dịch acetic acid vào bột CuO màu đen rồi đun nhẹ. Con sẽ thấy gì?', 'The teacher adds acetic acid solution to black CuO powder and warms it gently. What will you see?'),
      why: b('Oxide kim loại gặp acid thành muối và nước, không có khí: ', 'A metal oxide and an acid give a salt and water, with no gas: ') },
    { id: 'naoh', name: f('NaOH'), sign: f('NaOH'), answer: 1, liquid: '#f9a8d4', liquid2: '#e0f2fe', seen: b('Hết màu hồng', 'Pink is gone'),
      options: [b('Màu hồng đậm hơn', 'The pink gets deeper'), b('Màu hồng biến mất', 'The pink disappears'), b('Hoá xanh lam', 'It turns blue')],
      ask: b('Dung dịch NaOH có phenolphthalein đang màu hồng. Cô nhỏ từ từ acetic acid vào cho đến dư. Màu sẽ thế nào?', 'NaOH solution with phenolphthalein is pink. The teacher drips in acetic acid until there is too much. What happens to the colour?'),
      why: b('Acid trung hoà hết NaOH nên phenolphthalein hết màu: ', 'The acid neutralises all the NaOH, so phenolphthalein loses its colour: ') },
    { id: 'caco3', name: f('CaCO₃'), sign: b('Đá vôi', 'Limestone'), answer: 1, gas: 'CO₂',
      options: [b('Sủi khí H₂', 'H₂ bubbles'), b('Sủi khí CO₂', 'CO₂ bubbles'), b('Không có gì xảy ra', 'Nothing happens')],
      ask: b('Cô cho dung dịch acetic acid vào vài viên đá vôi (CaCO₃). Con sẽ thấy gì?', 'The teacher adds acetic acid solution to a few pieces of limestone (CaCO₃). What will you see?'),
      why: b('Muối carbonate gặp acid thì có khí carbon dioxide: ', 'A carbonate and an acid give carbon dioxide gas: ') },
    { id: 'nacl', name: f('NaCl'), sign: b('Muối ăn', 'Table salt'), answer: 0, seen: b('Không đổi', 'No change'),
      options: [b('Không có gì xảy ra', 'Nothing happens'), b('Sủi khí Cl₂', 'Cl₂ bubbles'), b('Sủi khí CO₂', 'CO₂ bubbles')],
      ask: b('Cô rót dung dịch acetic acid vào dung dịch muối ăn NaCl. Con sẽ thấy gì?', 'The teacher pours acetic acid solution into table salt (NaCl) solution. What will you see?'),
      why: b('Không tạo ra khí, chất rắn hay nước nên hai chất không phản ứng. Vì thế dưa góp vẫn vừa chua vừa mặn.', 'No gas, solid or water can form, so the two do not react. That is why pickles stay both sour and salty.') }
  ];
  DROP.forEach(function (c) {
    if (c.id === 'litmus' || c.id === 'nacl') return;
    var eq = react(c.id).eq;
    c.why = b(c.why.vi + eq + '.', c.why.en + eq + '.');
  });

  /* a, o: the acid without –OH and the alcohol without H; the ester is a + o. */
  function meet(a, o) { return b('Đun ' + a + ' với ' + o + '. Ester tạo thành là chất nào?', 'Heat ' + a + ' with ' + o + '. Which ester forms?'); }
  var ESTER = [
    { id: 'e1', acid: 'CH₃COOH', alcohol: 'CH₃OH', a: 'CH₃CO', o: 'OCH₃', answer: 1,
      options: [f('CH₃COCH₃'), f('CH₃COOCH₃'), f('CH₃COOOCH₃')],
      why: b('Nước lấy đi một nguyên tử O. Hai phần còn lại là CH₃CO và OCH₃.', 'Water takes one O atom away. The two parts left are CH₃CO and OCH₃.') },
    { id: 'e2', acid: 'HCOOH', alcohol: 'C₂H₅OH', a: 'HCO', o: 'OC₂H₅', answer: 0,
      options: [f('HCOOC₂H₅'), f('CH₃COOC₂H₅'), f('HCOC₂H₅')],
      why: b('Acid này chỉ có một nguyên tử C, nên phần còn lại của acid là HCO.', 'This acid has only one C atom, so the part left from it is HCO.') },
    { id: 'e3', acid: 'C₂H₅COOH', alcohol: 'CH₃OH', a: 'C₂H₅CO', o: 'OCH₃', answer: 0,
      options: [f('C₂H₅COOCH₃'), f('CH₃COOC₂H₅'), f('C₂H₅OCH₃')],
      why: b('C₂H₅ đến từ acid nên đứng cạnh CO. CH₃ đến từ alcohol nên đứng sau O.', 'C₂H₅ comes from the acid, so it sits next to CO. CH₃ comes from the alcohol, so it follows O.') },
    { id: 'e4', acid: 'CH₃COOH', alcohol: 'C₄H₉OH', a: 'CH₃CO', o: 'OC₄H₉', answer: 2, back: true,
      options: [b('C₄H₉COOH và CH₃OH', 'C₄H₉COOH and CH₃OH'), b('CH₃COOH và C₂H₅OH', 'CH₃COOH and C₂H₅OH'), b('CH₃COOH và C₄H₉OH', 'CH₃COOH and C₄H₉OH')],
      ask: b('Đi ngược lại nhé. Ester CH₃COOC₄H₉ được làm từ hai chất nào?', 'Now go backwards. Which two substances make the ester CH₃COOC₄H₉?'),
      why: b('Cắt ester ở giữa CO và O. Trả –OH cho phần CH₃CO, trả H cho phần OC₄H₉.', 'Cut the ester between CO and O. Give –OH back to CH₃CO and H back to OC₄H₉.') },
    { id: 'e5', acid: 'CH₃COOH', alcohol: 'CH₃–CH₃', none: true, answer: 2,
      options: [f('CH₃COOC₂H₅'), f('CH₃COOCH₃'), b('Không có ester nào', 'No ester forms')],
      ask: b('Lần này đun CH₃COOH với ethane CH₃–CH₃. Ester nào tạo thành?', 'This time heat CH₃COOH with ethane CH₃–CH₃. Which ester forms?'),
      why: b('Ethane không có nhóm –OH nên không góp được phần O để nối vào acid.', 'Ethane has no –OH group, so it has no O part to join to the acid.') },
    { id: 'e6', acid: 'CH₃COOH', alcohol: 'C₂H₅OH', a: 'CH₃CO', o: 'OC₂H₅', long: true, answer: 1,
      options: [b('Chỉ có ester và nước', 'Only ester and water'), b('Có cả bốn chất', 'All four substances'), b('Chỉ có acid và alcohol', 'Only acid and alcohol')],
      ask: b('Trộn CH₃COOH với C₂H₅OH, đun thật lâu sao cho không chất nào bay đi mất. Cuối cùng trong ống còn những chất nào (không kể H₂SO₄)?', 'Mix CH₃COOH with C₂H₅OH and heat for a very long time so that nothing escapes. What is in the tube at the end (apart from H₂SO₄)?'),
      why: b('Ester và nước cũng phản ứng ngược lại thành acid và alcohol, nên không bên nào hết hẳn.', 'Ester and water also react back into acid and alcohol, so neither side ever runs out.') }
  ];
  ESTER.forEach(function (c) { if (!c.ask) c.ask = meet(c.acid, c.alcohol); });

  var NEED = { drop: 4, ester: 4 };
  var model = { tests: TESTS, react: react, marks: marks, DROP: DROP, ESTER: ESTER, NEED: NEED };

  var AGAIN = b(' Con làm đúng một câu mới rồi quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = b(' Con được thử lại các câu còn lại.', ' You can try the remaining ones again.');
  var FREED = b(' Câu làm sai lúc trước đã mở lại.', ' The one you missed is open again.');
  function join(x, y) { return y ? b(x.vi + y.vi, x.en + y.en) : x; }

  function mount(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg;
    KL.ui.addStyle('c9-acetic-acid-w', '.c9aa .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c9aa .wk-seg button,.c9aa .wk-btn{min-height:46px;min-width:48px}.c9aa .wk-group{margin-top:.6rem}');
    var SET = {
      drop: { list: DROP, task: 'c9aa-t1', go: b('Nhỏ acid và xem', 'Add the acid and see') },
      ester: { list: ESTER, task: 'c9aa-t2', go: b('Đun và xem', 'Heat and see') }
    };
    var mode = 'drop', redraw = [], wrap = h('div.c9aa', null, []);
    host.appendChild(wrap);

    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }, []) }; });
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

    wrap.appendChild(seg('mode', b('Con thử phần nào?', 'Which part?'), ['drop', 'ester'], function (v) {
      return { pressed: mode === v, label: v === 'drop' ? b('Thử tính acid', 'Test the acid') : b('Ghép ester', 'Build an ester') };
    }, function (v) { mode = v; }));
    ['drop', 'ester'].forEach(function (kind) { SET[kind].panel = panel(kind); wrap.appendChild(SET[kind].panel); });

    function panel(kind) {
      var set = SET[kind], list = set.list, book = marks(list.map(function (c) { return c.id; }));
      var st = { at: 0, pick: null, seen: false, note: null }, asked = '';
      var pic = S.create(400, kind === 'drop' ? 210 : 190, { alt: kind === 'drop' ? b('Ống nghiệm đựng chất đang thử; bấm nút rồi mới thấy hiện tượng', 'A test tube with the chosen substance; the result shows after you press the button') : b('Hai chất đem đun, phần tách ra có viền đứt; bấm nút rồi mới thấy kết quả', 'The two substances heated, the parts that leave have a dashed outline; the result shows after you press the button') });
      pic.setAttribute('data-role', 'picture');
      var ask = h('div.wk-readout', { 'data-role': kind + '-ask' }, []), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': kind + '-msg' }, []);
      var WAIT = b('Câu này đang để sau. Con làm đúng một câu mới đã.', 'This one is waiting. Get a new one right first.');
      var SEEN = b('Câu này con thử rồi. Chọn câu khác nhé.', 'You have tried this one. Pick another.');
      function cur() { return list[st.at]; }
      function open(id) { return !book.ok[id] && !book.lock[id]; }
      function go() {
        var c = cur();
        if (st.seen) { st.note = SEEN; return; }
        if (st.pick === null) { st.note = b('Con đoán trước đã.', 'Make a guess first.'); return; }
        var right = st.pick === c.answer, res = book.guess(c.id, right);
        st.seen = true;
        st.note = join(join(b(right ? 'Đúng. ' : 'Chưa đúng. ', right ? 'Right. ' : 'Not yet. '), c.why), right ? (res.freed ? FREED : null) : res.reopened ? REOPEN : AGAIN);
        if (book.count() >= NEED[kind]) ctx.done(set.task);
      }
      var rule = kind === 'ester' ? h('p.wk-label', null, [bi(b('Cô đun acid với alcohol, có H₂SO₄ đặc. Nhóm –OH của acid và nguyên tử H trong nhóm –OH của alcohol tách ra thành nước. Hai phần còn lại nối với nhau thành ester.', 'The teacher heats an acid with an alcohol and concentrated H₂SO₄. The –OH of the acid and the H from the –OH of the alcohol leave as water. The two parts left join into an ester.'))]) : null;
      var box = h('div', { 'data-role': 'panel-' + kind }, [
        rule,
        seg(kind + '-case', kind === 'drop' ? b('Chọn chất', 'Pick a substance') : b('Chọn câu', 'Pick a case'), list.map(function (_, i) { return i; }), function (i) {
          var id = list[i].id, m = book.ok[id] ? 'ok' : book.lock[id] ? 'lock' : '', t = m === 'ok' ? ' ✓' : m ? ' ✗' : '', n = list[i].name || f(String(i + 1));
          return { pressed: st.at === i, mark: m, label: b(n.vi + t, n.en + t) };
        }, function (i) {
          if (st.at === i && st.seen) return;
          if (book.lock[list[i].id]) { st.note = WAIT; return; }
          st.at = i; st.pick = null; st.note = null; st.seen = !open(list[i].id);
        }),
        ask, pic,
        seg(kind + '-pick', b('Con đoán', 'Your guess'), [0, 1, 2], function (i) { return { pressed: st.pick === i, label: cur().options[i] }; }, function (i) {
          if (st.seen && open(cur().id)) st.seen = false;   // opened again: a new guess starts it afresh
          if (st.seen) { st.note = SEEN; return; }
          st.pick = i; st.note = null;
        }),
        h('div.wk-controls', null, [h('button.wk-btn', { type: 'button', 'data-role': kind + '-go', onclick: function () { go(); render(); } }, [bi(set.go)])]),
        msg].filter(Boolean));
      redraw.push(function () {
        var c = cur();
        if (asked !== c.id) { asked = c.id; clear(ask).appendChild(bi(c.ask)); }
        pic.innerHTML = kind === 'drop' ? drawDrop(c, st.seen) : drawEster(c, st.seen);
        clear(msg).appendChild(bi(st.note || (st.seen ? c.why : b('Đoán rồi bấm nút. Đã đúng ' + book.count() + ' câu, cần ' + NEED[kind] + ' câu.', 'Guess, then press the button. Right so far: ' + book.count() + ', you need ' + NEED[kind] + '.'))));
      });
      return box;
    }

    /* ---------- pictures ---------- */
    var INK = '#0f172a';
    function lab(x, y, t, fill, anchor) { return S.t(x, y, t.vi, t.en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
    function same(x, y, s, fill, anchor) { return lab(x, y, f(s), fill, anchor); }
    function solid(c, done) {
      if (c.id === 'litmus') return '<rect class="paper" x="100" y="70" width="20" height="96" fill="' + (done ? '#ef4444' : '#a78bfa') + '" stroke="#334155" stroke-width="2"/>';
      if (c.id === 'mg') return '<rect class="piece" x="' + (done ? 100 : 94) + '" y="162" width="' + (done ? 20 : 34) + '" height="12" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>';
      if (c.id === 'cuo' && !done) return '<path class="piece" d="M84,166 Q110,146 136,166 Q128,182 110,183 Q92,182 84,166 Z" fill="#1e293b"/>';
      if (c.id === 'caco3') return [[96, 168], [120, 166], [109, 152]].map(function (p) { return '<circle class="piece" cx="' + p[0] + '" cy="' + p[1] + '" r="' + (done ? 6 : 10) + '" fill="#e7e5e4" stroke="#78716c" stroke-width="2"/>'; }).join('');
      return '';
    }
    function drawDrop(c, done) {
      var out = '<rect width="400" height="210" rx="16" fill="#f8fafc"/>', dry = c.id === 'mg' || c.id === 'cuo' || c.id === 'caco3', full = done || !dry;
      out += '<path d="M78,24 V154 A32,32 0 0 0 142,154 V24" fill="#ffffff" stroke="#334155" stroke-width="3"/>';
      if (full) out += '<path class="' + (done ? 'after' : 'before') + '" d="M80,' + (done ? 88 : 108) + ' V154 A30,30 0 0 0 140,154 V' + (done ? 88 : 108) + ' Z" fill="' + (done ? c.liquid2 || '#e0f2fe' : c.liquid || '#e0f2fe') + '"/>';
      out += solid(c, done);
      if (done && c.gas) out += [[96, 136, 5], [118, 126, 6], [102, 108, 7], [122, 96, 7], [106, 66, 9], [120, 44, 9]].map(function (p) { return '<circle class="bubble" cx="' + p[0] + '" cy="' + p[1] + '" r="' + p[2] + '" fill="#ffffff" stroke="#0369a1" stroke-width="2"/>'; }).join('');
      out += lab(176, 60, c.sign, INK, 'start');
      if (!done) return out + same(176, 140, '?', '#b91c1c', 'start');
      return out + (c.gas ? same(176, 140, c.gas + '↑', '#0369a1', 'start') : lab(176, 140, c.seen, '#b91c1c', 'start'));
    }
    function piece(cx, y, s, cls, fill, line) {
      var w = Math.round(s.length * 14 + 22);
      return { w: w, svg: '<rect class="' + cls + '" x="' + (cx - w / 2) + '" y="' + y + '" width="' + w + '" height="46" rx="8" fill="' + fill + '" stroke="' + line + '" stroke-width="2.5"' + (cls === 'leave' ? ' stroke-dasharray="6 5"' : '') + '/>' + same(cx, y + 31, s) };
    }
    /* boxes side by side, touching, centred at cx */
    function row(cx, y, parts) {
      var ws = parts.map(function (p) { return Math.round(p[0].length * 14 + 22); }), x = cx - ws.reduce(function (s, w) { return s + w; }, 0) / 2, out = '';
      parts.forEach(function (p, i) { out += piece(x + ws[i] / 2, y, p[0], p[1], { acid: '#fecaca', alc: '#ddd6fe', leave: '#ffffff' }[p[1]], { acid: '#b91c1c', alc: '#6d28d9', leave: '#475569' }[p[1]]).svg; x += ws[i]; });
      return out;
    }
    function drawEster(c, done) {
      var out = '<rect width="400" height="190" rx="16" fill="#f8fafc"/>';
      var start = c.none ? row(106, 22, [['CH₃CO', 'acid'], ['OH', 'leave']]) + same(208, 53, '+') + row(306, 22, [['CH₃–CH₃', 'alc']])
        : row(106, 22, [[c.a, 'acid'], ['OH', 'leave']]) + same(208, 53, '+') + row(306, 22, [['H', 'leave'], [c.o, 'alc']]);
      var end = c.none ? '' : row(136, 122, [[c.a, 'acid'], [c.o, 'alc']]) + same(262, 153, '+') + row(326, 122, [['H₂O', 'leave']]);
      if (c.back) return out + (done ? start : same(200, 53, '?', '#b91c1c')) + S.arrow(200, 114, 200, 80, '#64748b') + end;
      out += start + S.arrow(c.long && done ? 190 : 200, 78, c.long && done ? 190 : 200, 112, '#64748b') + (c.long && done ? S.arrow(220, 112, 220, 78, '#64748b') : '');
      if (!done) return out + same(200, 153, '?', '#b91c1c');
      return out + (c.none ? lab(200, 144, b('Không có ester', 'No ester'), '#b91c1c') : end);
    }

    function render() {
      SET.drop.panel.hidden = mode !== 'drop'; SET.ester.panel.hidden = mode !== 'ester';
      redraw.forEach(function (fn) { fn(); });
    }
    render();
  }

  mount.model = model;
  KL.registerWidget('c9-acetic-acid/vinegar-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
