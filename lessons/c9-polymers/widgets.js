/* Widget for c9-polymers: predict (1) how small molecules join into chains, (2) how plastic and rubber things change.
 * Only the first guess of each case counts. */
(function (root) {
  'use strict';
  var KL = root.KL;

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

  /* chain cases: pic = which drawing; the second row appears only after the check */
  var CHAIN = [
    { id: 'c1', pic: 'ethylene', n: 3, answer: 0,
      options: [b('Toàn liên kết đơn', 'All single bonds'), b('Toàn liên kết đôi', 'All double bonds'), b('Đơn và đôi xen kẽ', 'Single and double in turn')],
      ask: b('Ba phân tử CH₂=CH₂ ghép thành một đoạn mạch. Các carbon trong đoạn mạch nối với nhau bằng liên kết gì?', 'Three CH₂=CH₂ molecules join into a piece of chain. What bonds hold the carbons together in the chain?'),
      why: b('Mỗi nối đôi mở ra một liên kết. Phần vừa mở dùng để nối sang phân tử bên cạnh, nên trong mạch chỉ còn liên kết đơn.', 'One bond of each double bond opens and is used to join the next molecule. So only single bonds are left in the chain.') },
    { id: 'c2', pic: 'ethylene', n: 4, answer: 2,
      options: [f('4'), f('2'), f('8')],
      ask: b('Bốn phân tử CH₂=CH₂ ghép lại. Đoạn mạch dài mấy carbon?', 'Four CH₂=CH₂ molecules join up. How many carbons long is the piece of chain?'),
      why: b('Mỗi phân tử góp cả hai carbon vào mạch. Không nguyên tử nào bị bỏ ra ngoài.', 'Each molecule gives both of its carbons to the chain. No atom is left out.') },
    { id: 'c3', pic: 'propylene', n: 3, answer: 2,
      options: [f('9'), f('3'), f('6')],
      ask: b('Ba phân tử CH₂=CH–CH₃ ghép lại. Mạch chính, tính theo hàng carbon nối liền từ đầu đến cuối, dài mấy carbon?', 'Three CH₂=CH–CH₃ molecules join up. How many carbons are in the main chain, the row that runs from one end to the other?'),
      why: b('Chỉ hai carbon ở nối đôi vào mạch chính. Nhóm CH₃ treo ở bên cạnh.', 'Only the two carbons of the double bond enter the main chain. The CH₃ group hangs at the side.') },
    { id: 'c4', pic: 'ethane', n: 2, answer: 1,
      options: [b('Có, giống hệt mạch PE', 'Yes, just like PE'), b('Không ghép được', 'No, they cannot join'), b('Có, nhưng mạch ngắn hơn', 'Yes, but the chain is shorter')],
      ask: b('Thay ethylene bằng ethane CH₃–CH₃. Các phân tử ethane có ghép thành mạch theo cách ấy không?', 'Swap ethylene for ethane, CH₃–CH₃. Can ethane molecules join into a chain in that way?'),
      why: b('Mỗi carbon của ethane đã dùng đủ bốn liên kết đơn. Không có nối đôi nào để mở ra.', 'Each carbon in ethane already uses its four single bonds. There is no double bond to open.') },
    { id: 'c5', pic: 'two', n: 0, answer: 1,
      options: [b('Mạch dài có mắt xích nặng hơn', 'The long chain has heavier units'), b('Hai loại mắt xích giống hệt nhau', 'The units are exactly the same'), b('Mạch ngắn có mắt xích nặng hơn', 'The short chain has heavier units')],
      ask: b('Đây là hai mạch PE, một mạch ngắn và một mạch dài. Con so một mắt xích của mạch này với một mắt xích của mạch kia.', 'Here are two PE chains, a short one and a long one. Compare one repeat unit of each.'),
      why: b('Mắt xích nào của PE cũng là –CH₂–CH₂–. Hai mạch chỉ khác nhau ở số mắt xích.', 'Every PE unit is –CH₂–CH₂–. The two chains differ only in how many units they have.') },
    { id: 'c6', pic: 'glucose', n: 3, answer: 0,
      options: [b('Nhẹ hơn', 'Lighter'), b('Bằng nhau', 'The same'), b('Nặng hơn', 'Heavier')],
      ask: b('Khi cây ghép glucose thành tinh bột, cứ mỗi chỗ nối lại nhả ra một phân tử nước. Một mắt xích tinh bột so với một phân tử glucose thì thế nào?', 'When a plant joins glucose into starch, each new link lets go of one water molecule. How does one starch unit compare with one glucose molecule?'),
      why: b('Glucose C₆H₁₂O₆ nặng 180 amu. Bớt một H₂O thì mắt xích C₆H₁₀O₅ còn 162 amu. Mắt xích không phải lúc nào cũng nặng bằng monomer.', 'Glucose C₆H₁₂O₆ weighs 180 amu. Take away one H₂O and the unit C₆H₁₀O₅ weighs 162 amu. A repeat unit does not always weigh the same as its monomer.') }
  ];
  /* things: sign, add = names in the picture; seen = the label drawn after the check */
  var THINGS = [
    { id: 't1', pic: 'strip', sign: b('Dải ni lông', 'Plastic strip'), add: b('Kéo rồi thả', 'Pull, let go'), seen: b('Vẫn dài ra', 'Stays long'), answer: 1,
      options: [b('Co lại như cũ', 'It springs back'), b('Vẫn dài ra, không co hết', 'It stays longer'), b('Vỡ vụn như bột', 'It crumbles to powder')],
      ask: b('Con cắt một dải túi ni lông, kéo từ từ cho giãn ra rồi thả tay. Dải ni lông sẽ thế nào?', 'You cut a strip from a plastic bag, pull it slowly until it stretches, then let go. What does the strip do?'),
      why: b('Các mạch PE đã trượt sang chỗ mới và nằm lại đó. Vật liệu giữ hình mới như vậy gọi là có tính dẻo. Dây chun thì co lại vì có tính đàn hồi.', 'The PE chains have slid to new places and stay there. A material that keeps its new shape is called plastic. A rubber band springs back because it is elastic.') },
    { id: 't2', pic: 'band', sign: b('Dây chun', 'Rubber band'), add: b('Phơi nắng lâu', 'Months of sun'), seen: b('Khô, dễ đứt', 'Dry, snaps'), answer: 0,
      options: [b('Khô giòn, kéo là đứt', 'Dry, and it snaps'), b('Dai hơn, co giãn tốt hơn', 'Tougher and stretchier'), b('Vẫn như lúc mới mua', 'Just like new')],
      ask: b('Dây chun để quên trên bậu cửa sổ đầy nắng suốt mấy tháng. Con cầm lên kéo thì sao?', 'A rubber band has been left on a sunny window sill for months. What happens when you pull it?'),
      why: b('Ánh nắng và oxygen trong không khí làm các mạch cao su bị cắt và nối lung tung. Người ta gọi là cao su bị lão hoá.', 'Sunlight and oxygen from the air cut the rubber chains and join them in the wrong places. We say the rubber has aged.') },
    { id: 't3', pic: 'water', sign: b('Nắp và vỏ chai', 'Cap and bottle'), add: b('Thả vào nước', 'Drop in water'), seen: b('Nắp nổi', 'The cap floats'), answer: 0,
      options: [b('Nắp nổi, mảnh vỏ chìm', 'Cap floats, piece sinks'), b('Cả hai cùng nổi', 'Both float'), b('Nắp chìm, mảnh vỏ nổi', 'Cap sinks, piece floats')],
      ask: b('Nắp chai nước làm từ PE hoặc PP, vỏ chai làm từ PET. Thả cái nắp và một mảnh vỏ chai vào chậu nước, nhấn cho ướt hết. Con sẽ thấy gì?', 'A water bottle cap is PE or PP and the bottle is PET. You push the cap and a piece of the bottle under water in a bowl. What will you see?'),
      why: b('PE và PP nhẹ hơn nước, PET thì nặng hơn nước. Xưởng tái chế dùng bể nước để tách hai loại nhựa này.', 'PE and PP are less dense than water, and PET is denser. Recycling plants use water tanks to separate them.') },
    { id: 't4', pic: 'ring', sign: b('Vòng cao su', 'Rubber ring'), add: b('Ngâm dầu máy', 'In engine oil'), seen: b('Phồng, yếu đi', 'Swollen, weak'), answer: 2,
      options: [b('Co nhỏ và cứng như đá', 'Small and hard as stone'), b('Không có gì thay đổi', 'Nothing changes'), b('Phồng lên và yếu đi', 'Swollen and weaker')],
      ask: b('Trong xưởng, một vòng đệm cao su thiên nhiên rơi vào khay dầu máy và nằm đó nhiều ngày. Vòng đệm sẽ thế nào?', 'In a workshop a natural rubber ring falls into a tray of engine oil and lies there for days. What happens to it?'),
      why: b('Dầu len vào giữa các mạch cao su, đẩy chúng xa nhau ra. Vì thế đồ cao su nên tránh dầu mỡ và xăng.', 'Oil creeps in between the rubber chains and pushes them apart. That is why rubber should be kept away from oil, grease and fuel.') },
    { id: 't5', pic: 'bag', sign: b('Túi ni lông', 'Plastic bag'), add: b('Nắng, gió', 'Sun, wind'), seen: b('Mảnh nhựa nhỏ', 'Plastic bits'), answer: 2,
      options: [b('Tan hết vào nước mưa', 'It dissolves in the rain'), b('Biến thành đất mùn', 'It turns into soil'), b('Rách thành mảnh nhựa nhỏ', 'It tears into plastic bits')],
      ask: b('Một chiếc túi PE mắc trên hàng rào, phơi nắng gió rất lâu. Chiếc túi dần dần ra sao?', 'A PE bag is caught on a fence, out in the sun and wind for a very long time. What slowly happens to it?'),
      why: b('Nắng làm nhựa giòn, gió xé nhựa ra. Mảnh nhỏ thì khó thấy hơn, nhưng vẫn là nhựa.', 'Sun makes the plastic brittle and wind tears it. Small bits are harder to see, but they are still plastic.') },
    { id: 't6', pic: 'cup', sign: b('Cốc PET mỏng', 'Thin PET cup'), add: b('Rót nước sôi', 'Boiling water'), seen: b('Mềm, co rúm', 'Soft, shrivelled'), answer: 1,
      options: [b('Vẫn giữ nguyên hình', 'It keeps its shape'), b('Mềm ra và co rúm lại', 'It softens and shrivels'), b('Bốc cháy ngay lập tức', 'It catches fire at once')],
      ask: b('Cốc nhựa trong, mỏng, đựng nước lạnh ở quán. Nếu có người rót nước vừa sôi vào thì cốc sẽ thế nào?', 'This is a thin, clear plastic cup for cold drinks. What if someone pours in water that has just boiled?'),
      why: b('PET mỏng đã mềm ở nhiệt độ thấp hơn nước sôi. Nước nóng đổ ra dễ gây bỏng, nên con đừng làm thử.', 'Thin PET softens well below the temperature of boiling water. Hot water can spill and burn you, so do not try this.') }
  ];

  var NEED = { chain: 4, things: 4 };
  var model = {
    chain: function (n) {
      var k = Math.max(2, Math.min(6, Math.round(Number(n) || 2)));
      return { n: k, monomer: 'CH₂=CH₂', unit: '–CH₂–CH₂–', carbons: 2 * k, hydrogens: 4 * k, formula: '(–CH₂–CH₂–)' + k };
    },
    marks: marks, CHAIN: CHAIN, THINGS: THINGS, NEED: NEED
  };

  var AGAIN = b(' Con làm đúng một câu mới rồi quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = b(' Con được thử lại các câu còn lại.', ' You can try the remaining ones again.');
  var FREED = b(' Câu làm sai lúc trước đã mở lại.', ' The one you missed is open again.');
  function join(x, y) { return y ? b(x.vi + y.vi, x.en + y.en) : x; }

  function mount(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg;
    KL.ui.addStyle('c9-polymers-w', '.c9po .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c9po .wk-seg button,.c9po .wk-btn{min-height:46px;min-width:48px}.c9po .wk-group{margin-top:.6rem}');
    var SET = {
      chain: { list: CHAIN, task: 'c9po-t1' },
      things: { list: THINGS, task: 'c9po-t2' }
    };
    var mode = 'chain', redraw = [], wrap = h('div.c9po', null, []);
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

    wrap.appendChild(seg('mode', b('Con thử phần nào?', 'Which part?'), ['chain', 'things'], function (v) {
      return { pressed: mode === v, label: v === 'chain' ? b('Ghép mạch', 'Build chains') : b('Thử đồ vật', 'Test things') };
    }, function (v) { mode = v; }));
    ['chain', 'things'].forEach(function (kind) { SET[kind].panel = panel(kind); wrap.appendChild(SET[kind].panel); });

    function panel(kind) {
      var set = SET[kind], list = set.list, book = marks(list.map(function (c) { return c.id; }));
      var st = { at: 0, pick: null, seen: false, note: null }, asked = '';
      var pic = S.create(400, kind === 'chain' ? 256 : 210, { alt: b('Hình trước khi thử. Con đoán rồi bấm nút thì hiện kết quả.', 'The picture before the test. Guess and press the button to see the result.') });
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
      var box = h('div', { 'data-role': 'panel-' + kind }, [
        seg(kind + '-case', b('Chọn câu', 'Pick a case'), list.map(function (_, i) { return i; }), function (i) {
          var id = list[i].id, m = book.ok[id] ? 'ok' : book.lock[id] ? 'lock' : '', t = m === 'ok' ? ' ✓' : m ? ' ✗' : '', n = f(String(i + 1));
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
        h('div.wk-controls', null, [h('button.wk-btn', { type: 'button', 'data-role': kind + '-go', onclick: function () { go(); render(); } }, [bi(b('Làm thử và xem', 'Try it and see'))])]),
        msg]);
      redraw.push(function () {
        var c = cur();
        if (asked !== c.id) { asked = c.id; clear(ask).appendChild(bi(c.ask)); }
        pic.innerHTML = (kind === 'chain' ? drawChain : drawThing)(c, st.seen);
        clear(msg).appendChild(bi(st.note || (st.seen ? c.why : b('Đoán rồi bấm nút. Đã đúng ' + book.count() + ' câu, cần ' + NEED[kind] + ' câu.', 'Guess, then press the button. Right so far: ' + book.count() + ', you need ' + NEED[kind] + '.'))));
      });
      return box;
    }

    /* ---------- pictures ---------- */
    var INK = '#0f172a', GREY = '#475569', RED = '#b91c1c';
    function lab(x, y, t, fill, anchor) { return S.t(x, y, t.vi, t.en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor || 'start' }); }
    function path(d, fill, line, w, cls) { return '<path' + (cls ? ' class="' + cls + '"' : '') + ' d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (line || '#334155') + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
    /* structural formulas: carbons 44 apart, y = baseline of the letters */
    function bond(x1, y1, x2, y2, link) { return '<line class="' + (link ? 'bond link' : 'bond') + '" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (link ? '#dc2626' : '#334155') + '" stroke-width="' + (link ? 5 : 3) + '"/>'; }
    function letter(x, y, s, fill) { return S.t(x, y, s, s, { size: 21, weight: 700, fill: fill || INK }); }
    function unit(x, y, side, twice) {
      var m = y - 7;
      return (twice ? bond(x + 14, m - 4, x + 30, m - 4) + bond(x + 14, m + 4, x + 30, m + 4) : bond(x + 14, m, x + 30, m)) +
        [x, x + 44].map(function (c, i) {
          var low = i ? side : 'H';
          return letter(c, y, 'C') + bond(c, y - 20, c, y - 38) + letter(c, y - 44, 'H', GREY) + bond(c, y + 6, c, y + 25) + letter(c + (low === 'H' ? 0 : 10), y + 44, low, low === 'H' ? GREY : '#7e22ce');
        }).join('');
    }
    function loose(n, y, side) { var gap = n > 3 ? 58 : 62, x0 = 200 - (n * 44 + (n - 1) * gap) / 2, s = ''; for (var i = 0; i < n; i++) s += unit(x0 + (44 + gap) * i, y, side, true); return s; }
    function joined(n, y, side) {
      var x0 = 200 - (2 * n - 1) * 22, s = '';
      for (var i = 0; i < n; i++) s += unit(x0 + 88 * i, y, side) + bond(x0 + 88 * i - 14, y - 7, x0 + 88 * i - 30, y - 7, true);
      return s + bond(x0 + 88 * n - 30, y - 7, x0 + 88 * n - 14, y - 7, true);
    }
    function ethane(x, y) { return unit(x, y, 'H') + bond(x - 14, y - 7, x - 30, y - 7) + letter(x - 44, y, 'H', GREY) + bond(x + 58, y - 7, x + 74, y - 7) + letter(x + 88, y, 'H', GREY); }
    function beads(x0, y, n) {
      var s = path('M' + x0 + ',' + y + ' H' + (x0 + 32 * (n - 1)), '', '#0f766e');
      for (var i = 0; i < n; i++) s += '<circle class="bead" cx="' + (x0 + 32 * i) + '" cy="' + y + '" r="10" fill="#5eead4" stroke="#0f766e" stroke-width="3"/>';
      return s;
    }
    function hex(cx, cy, r) { return '<polygon class="glu" points="' + [0, 60, 120, 180, 240, 300].map(function (d) { var a = d * Math.PI / 180; return (cx + r * Math.cos(a)).toFixed(1) + ',' + (cy + r * Math.sin(a)).toFixed(1); }).join(' ') + '" fill="#fde047" stroke="#854d0e" stroke-width="3"/>'; }
    function drawChain(c, done) {
      var out = '<rect width="400" height="256" rx="16" fill="#f8fafc"/>', side = c.pic === 'propylene' ? 'CH₃' : 'H', X = [44, 114, 184];
      if (c.pic === 'ethylene' || c.pic === 'propylene') out += loose(c.n, 70, side) + (done ? '<g class="after">' + joined(c.n, 196, side) + '</g>' : '');
      else if (c.pic === 'ethane') out += ethane(76, 70) + ethane(280, 70) + (done ? '<g class="after">' + lab(200, 180, b('Vẫn rời nhau', 'Still separate'), RED, 'middle') + '</g>' : '');
      else if (c.pic === 'two') out += beads(56, 44, 3) + beads(56, 100, 10) + (done ? '<g class="after">' + letter(100, 180, '–CH₂–CH₂–') + letter(200, 180, '=', RED) + letter(300, 180, '–CH₂–CH₂–') + '</g>' : '');
      else out += X.map(function (x) { return hex(x, 62, 24); }).join('') + lab(226, 54, b('Glucose rời', 'Free glucose'), '#854d0e') + (done ? '<g class="after">' + lab(226, 104, b('nặng 180 amu', '180 amu each'), '#854d0e') + path('M8,166 H220', '', '#dc2626', 5) + X.map(function (x) { return hex(x, 166, 24) + path('M' + x + ',202 Q' + (x + 11) + ',218 ' + x + ',224 Q' + (x - 11) + ',218 ' + x + ',202 Z', '#7dd3fc', '#0369a1', 2.5, 'drop'); }).join('') + lab(230, 174, b('còn 162 amu', '162 amu left'), '#854d0e') + '</g>' : '');
      return out + (done ? '' : S.t(200, 200, '?', '?', { size: 34, weight: 700, fill: RED }));
    }
    var BAG = 'M66,90 V52 H82 V82 H112 V52 H128 V90 L134,164 H60 Z';
    var THING = {
      strip: [path('M56,92 H136 V122 H56 Z', '#bae6fd', '#0369a1'), path('M20,100 Q50,92 80,101 Q116,112 156,100 V116 Q116,128 80,117 Q50,108 20,116 Z', '#bae6fd', '#0369a1', 3, 'after')],
      band: [path('M34,106 A62,62 0 0 0 158,106 A62,62 0 0 0 34,106 Z', '', '#b45309', 8), path('M44,74 Q92,44 118,70 M150,96 Q156,150 96,152 Q40,150 36,104', '', '#78350f', 7, 'after') + path('M70,56 V66 M60,140 L54,150 M112,146 L116,156', '', '#fef3c7', 4)],
      water: [path('M24,60 V170 H164 V60', '#ffffff') + '<rect x="26" y="96" width="136" height="72" fill="#bae6fd"/>' + path('M44,34 H76 V54 H44 Z', '#dc2626', '#7f1d1d') + path('M112,30 L146,36 L138,56 L108,50 Z', '#e0f2fe', '#0369a1'), path('M24,60 V170 H164 V60', '#ffffff') + '<rect x="26" y="96" width="136" height="72" fill="#bae6fd"/>' + path('M44,84 H76 V104 H44 Z', '#dc2626', '#7f1d1d', 3, 'after float') + path('M106,148 L142,152 L136,166 L102,164 Z', '#e0f2fe', '#0369a1', 3, 'after sink')],
      ring: ['<circle cx="94" cy="106" r="34" fill="none" stroke="#1f2937" stroke-width="12"/>', path('M18,60 V160 H170 V60', '#ffffff') + '<rect x="20" y="70" width="148" height="88" fill="#fcd34d"/><circle class="after" cx="94" cy="114" r="33" fill="none" stroke="#1f2937" stroke-width="20"/>'],
      bag: [path('M14,170 H160 M30,170 V130 M146,170 V130', '', '#92400e', 6) + path(BAG, '#bae6fd', '#0369a1'), path('M14,170 H160 M30,170 V130 M146,170 V130', '', '#92400e', 6) + [[58, 60], [92, 48], [128, 70], [70, 96], [106, 90], [140, 112], [88, 128], [118, 142], [52, 126]].map(function (p) { return path('M' + (p[0] - 9) + ',' + (p[1] - 5) + ' L' + (p[0] + 8) + ',' + (p[1] - 8) + ' L' + (p[0] + 7) + ',' + (p[1] + 7) + ' L' + (p[0] - 6) + ',' + (p[1] + 6) + ' Z', '#bae6fd', '#0369a1', 2.5, 'after bit'); }).join('')],
      cup: [path('M50,46 H142 L130,170 H62 Z', '#e0f2fe', '#0369a1'), path('M44,104 Q64,84 80,98 Q104,82 118,100 Q140,92 150,110 Q136,132 144,150 Q130,176 100,168 Q72,178 56,166 Q62,140 44,104 Z', '#e0f2fe', '#0369a1', 3, 'after') + path('M76,120 Q90,132 80,150 M112,118 Q104,136 118,150', '', '#0369a1')]
    };
    function drawThing(c, done) {
      return '<rect width="400" height="210" rx="16" fill="#f8fafc"/>' + THING[c.pic][done ? 1 : 0] + lab(182, 46, c.sign) + lab(182, 100, b('+ ' + c.add.vi, '+ ' + c.add.en), '#0369a1') + (done ? lab(182, 158, c.seen, RED) : lab(182, 158, f('?'), RED));
    }

    function render() {
      ['chain', 'things'].forEach(function (k) { SET[k].panel.hidden = mode !== k; });
      redraw.forEach(function (fn) { fn(); });
    }
    render();
  }

  mount.model = model;
  KL.registerWidget('c9-polymers/pe-chain', mount);
})(typeof window !== 'undefined' ? window : globalThis);
