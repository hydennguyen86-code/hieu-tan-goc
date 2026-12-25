/* Widget for c9-extraction-alloys: guess how to extract a metal, then guess how a material behaves. Only the first guess of each case counts. */
(function (root) {
  'use strict';
  var KL = root.KL;

  var EQ = { Al: '2Al₂O₃ → 4Al + 3O₂', Mg: 'MgCl₂ → Mg + Cl₂', Ca: 'CaCl₂ → Ca + Cl₂', Na: '2NaCl → 2Na + Cl₂', Fe: 'Fe₂O₃ + 3CO → 2Fe + 3CO₂', Zn: 'ZnO + C → Zn + CO' };
  function method(metal) {
    var m = (metal || 'Al').trim();
    if (m === 'Na' || m === 'Ca' || m === 'Mg' || m === 'Al' || m === 'K') {
      return { metal: m, methodId: 'electrolysis', group: { vi: 'Hoạt động mạnh', en: 'Highly reactive' }, methodName: { vi: 'Điện phân nóng chảy', en: 'Molten electrolysis' }, eq: EQ[m] || '' };
    }
    if (m === 'Fe' || m === 'Zn') {
      return { metal: m, methodId: 'pyrometallurgy', group: { vi: 'Hoạt động trung bình', en: 'Moderately reactive' }, methodName: { vi: 'Nung với C hoặc CO', en: 'Heat with C or CO' }, eq: EQ[m] };
    }
    return { metal: m, methodId: 'hydrometallurgy', group: { vi: 'Hoạt động yếu', en: 'Not very reactive' }, methodName: { vi: 'Hoà tan rồi đẩy ra', en: 'Dissolve, then displace' }, eq: '' };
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

  var SERIES = ['Na', 'Ca', 'Mg', 'Al', 'Zn', 'Fe', 'Ag', 'Au'];
  var ELEC = { vi: 'Điện phân nóng chảy', en: 'Molten electrolysis' }, HEAT = { vi: 'Nung với C hoặc CO', en: 'Heat with C or CO' }, WET = { vi: 'Hoà tan rồi đẩy ra', en: 'Dissolve, then displace' };
  /* Extraction cases: the right method comes from method(id). */
  var METALS = [
    { id: 'Mg', ask: { vi: 'Mg có trong MgCl₂, lấy từ nước biển. Tách Mg bằng cách nào?', en: 'Mg is found in MgCl₂ from sea water. How is Mg extracted?' }, options: [ELEC, HEAT, WET], answer: 0,
      why: { vi: 'Mg hoạt động mạnh, than không tách nổi. Phải dùng dòng điện trên MgCl₂ nóng chảy.', en: 'Mg is highly reactive, so carbon cannot free it. It takes a current through molten MgCl₂.' } },
    { id: 'Ag', ask: { vi: 'Hợp chất của Ag lẫn trong quặng, chỉ có rất ít. Tách Ag bằng cách nào?', en: 'The ore holds only a little of a silver compound. How is Ag extracted?' }, options: [HEAT, ELEC, WET], answer: 2,
      why: { vi: 'Ag hoạt động yếu. Hoà thành muối tan rồi thả kim loại mạnh hơn vào là Ag tách ra.', en: 'Ag is not very reactive. Dissolve it as a salt, add a more reactive metal, and Ag comes out.' } },
    { id: 'Fe', ask: { vi: 'Fe có trong Fe₂O₃ của quặng hematite. Tách Fe bằng cách nào?', en: 'Fe is found in Fe₂O₃ in hematite ore. How is Fe extracted?' }, options: [ELEC, WET, HEAT], answer: 2,
      why: { vi: 'Fe hoạt động vừa phải nên CO lấy được oxygen của nó. Cách này rẻ hơn dùng điện.', en: 'Fe is moderately reactive, so CO can take its oxygen. This costs less than using electricity.' } },
    { id: 'Ca', ask: { vi: 'Ca có trong CaCl₂. Tách Ca bằng cách nào?', en: 'Ca is found in CaCl₂. How is Ca extracted?' }, options: [WET, ELEC, HEAT], answer: 1,
      why: { vi: 'Ca hoạt động rất mạnh, lại phản ứng với nước. Phải điện phân CaCl₂ nóng chảy.', en: 'Ca is very reactive and also reacts with water. It takes electrolysis of molten CaCl₂.' } },
    { id: 'Au', ask: { vi: 'Au nằm thành hạt li ti trong đá. Tách Au bằng cách nào?', en: 'Au sits as tiny grains inside rock. How is Au extracted?' }, options: [ELEC, WET, HEAT], answer: 1,
      why: { vi: 'Au hoạt động rất yếu. Hoà các hạt nhỏ vào dung dịch đặc biệt rồi dùng kim loại khác đẩy ra.', en: 'Au is hardly reactive. The tiny grains are dissolved in a special solution, then another metal pushes Au out.' } },
    { id: 'Zn', ask: { vi: 'Quặng kẽm đã được đốt thành ZnO. Tách Zn bằng cách nào?', en: 'Zinc ore has already been roasted into ZnO. How is Zn extracted?' }, options: [HEAT, ELEC, WET], answer: 0,
      why: { vi: 'Zn hoạt động vừa phải nên C lấy được oxygen của ZnO.', en: 'Zn is moderately reactive, so C can take the oxygen from ZnO.' } }
  ];
  /* Material tests: pic says what is drawn before and after the guess. */
  var TESTS = [
    { id: 'cast', name: { vi: 'Gang', en: 'Cast iron' }, ask: { vi: 'Đập búa mạnh vào giữa một thanh gang. Thanh gang thế nào?', en: 'Hit the middle of a cast iron bar hard with a hammer. What happens?' },
      options: [{ vi: 'Cong xuống', en: 'It bends' }, { vi: 'Gãy đôi', en: 'It snaps' }, { vi: 'Móp một chỗ', en: 'It gets a dent' }], answer: 1,
      why: { vi: 'Gang cứng nhưng giòn, đập mạnh thì gãy chứ không cong.', en: 'Cast iron is hard but brittle: a strong blow breaks it instead of bending it.' } },
    { id: 'rain', name: { vi: 'Thép', en: 'Steel' }, ask: { vi: 'Để thanh thép thường không sơn ngoài mưa một tháng. Thanh thép thế nào?', en: 'Leave an unpainted plain steel bar in the rain for a month. What happens?' },
      options: [{ vi: 'Bị gỉ', en: 'It rusts' }, { vi: 'Vẫn sáng', en: 'It stays shiny' }, { vi: 'Bị tan dần', en: 'It dissolves' }], answer: 0,
      why: { vi: 'Thép vẫn là sắt là chính nên gặp nước và oxygen thì gỉ.', en: 'Steel is still mostly iron, so water and oxygen make it rust.' } },
    { id: 'inox', name: { vi: 'Inox', en: 'Stainless' }, ask: { vi: 'Lấy giấy ráp chà xước thìa inox rồi để ngoài mưa. Chỗ xước thế nào?', en: 'Scratch a stainless steel spoon with sandpaper and leave it in the rain. What about the scratch?' },
      options: [{ vi: 'Vẫn khó gỉ', en: 'It still resists rust' }, { vi: 'Gỉ rất nhanh', en: 'It rusts fast' }, { vi: 'Gỉ rồi lan ra', en: 'Rust spreads out' }], answer: 0,
      why: { vi: 'Cr có ở khắp khối kim loại. Chỗ xước gặp oxygen lại có ngay lớp che mới.', en: 'Cr is all through the metal. The scratch meets oxygen and a new thin shield forms at once.' } },
    { id: 'load', name: { vi: 'Treo nặng', en: 'Heavy load' }, ask: { vi: 'Treo cùng một vật nặng lên thanh nhôm nguyên chất và thanh đuy-ra to bằng nhau, rồi bỏ vật ra. Thanh nào còn bị cong?', en: 'Hang the same heavy load on a pure aluminium bar and a duralumin bar of equal size, then take it off. Which bar stays bent?' },
      options: [{ vi: 'Không thanh nào', en: 'Neither' }, { vi: 'Thanh đuy-ra', en: 'Duralumin' }, { vi: 'Thanh nhôm', en: 'Aluminium' }], answer: 2,
      why: { vi: 'Nhôm nguyên chất mềm nên cong hẳn. Đuy-ra có thêm Cu, Mg, Mn nên bền hơn nhiều.', en: 'Pure aluminium is soft, so it stays bent. Duralumin has Cu, Mg and Mn added and is much stronger.' } },
    { id: 'scale', name: { vi: 'Cân thử', en: 'Weigh' }, ask: { vi: 'Đặt hai khối to bằng nhau lên cân: bên trái là đuy-ra, bên phải là thép. Cân lệch thế nào?', en: 'Put two blocks of equal size on a balance: duralumin on the left, steel on the right. Which way does it tip?' },
      options: [{ vi: 'Đuy-ra nặng hơn', en: 'Duralumin is heavier' }, { vi: 'Hai bên bằng nhau', en: 'Both weigh the same' }, { vi: 'Thép nặng hơn', en: 'Steel is heavier' }], answer: 2,
      why: { vi: 'Đuy-ra làm từ nhôm là chính nên nhẹ gần như nhôm. Khối thép nặng gấp gần 3 lần.', en: 'Duralumin is mostly aluminium, so it is about as light. The steel block is nearly 3 times as heavy.' } },
    { id: 'bend', name: { vi: 'Uốn thép', en: 'Bend steel' }, ask: { vi: 'Đập búa vào giữa một thanh thép xây dựng to bằng thanh gang lúc nãy. Thanh thép thế nào?', en: 'Hit a building-steel bar of the same size as the cast iron bar. What happens?' },
      options: [{ vi: 'Gãy đôi', en: 'It snaps' }, { vi: 'Cong mà không gãy', en: 'It bends, no break' }, { vi: 'Vỡ vụn', en: 'It shatters' }], answer: 1,
      why: { vi: 'Thép ít carbon hơn gang nên không giòn: bị đập thì cong.', en: 'Steel has less carbon than cast iron, so it is not brittle: a blow bends it.' } }
  ];
  var NEED = 4;

  var AGAIN = { vi: ' Con làm đúng một câu mới rồi mới quay lại câu này.', en: ' Get a new one right before coming back to this one.' };
  var REOPEN = { vi: ' Con được thử lại tất cả các câu còn lại.', en: ' You can try all the remaining ones again.' };
  var FREED = { vi: ' Câu làm sai lúc trước đã mở lại.', en: ' The one you missed is open again.' };
  function join(a, b) { return b ? { vi: a.vi + b.vi, en: a.en + b.en } : a; }

  function widget(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg;
    KL.ui.addStyle('c9-extraction-alloys-w', '.c9ea .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c9ea .wk-seg button{min-height:46px;min-width:48px}.c9ea .wk-group{margin-top:.6rem}.c9ea .wk-seg{flex-wrap:wrap}');
    var GAMES = { metal: { cases: METALS, task: 'c9ea-t1' }, test: { cases: TESTS, task: 'c9ea-t2' } };
    Object.keys(GAMES).forEach(function (k) { var g = GAMES[k]; g.book = marks(g.cases.map(function (c) { return c.id; })); g.at = 0; g.pick = null; g.seen = false; g.note = null; });
    var mode = 'metal';
    function game() { return GAMES[mode]; }
    function now() { return game().cases[game().at]; }

    var wrap = h('div.c9ea'), redraw = [];
    container.appendChild(wrap);
    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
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
    wrap.appendChild(seg('mode', { vi: 'Con chơi phần nào?', en: 'Which part?' }, ['metal', 'test'], function (v) {
      return { pressed: mode === v, label: v === 'metal' ? { vi: 'Tách kim loại', en: 'Extract a metal' } : { vi: 'Thử vật liệu', en: 'Test a material' } };
    }, function (v) { mode = v; }));
    wrap.appendChild(seg('case', { vi: 'Con chọn một câu', en: 'Pick one' }, [0, 1, 2, 3, 4, 5], function (i) {
      var g = game(), c = g.cases[i], m = g.book.ok[c.id] ? 'ok' : g.book.lock[c.id] ? 'lock' : '', t = m === 'ok' ? ' ✓' : m ? ' ✗' : '', n = c.name || { vi: c.id, en: c.id };
      return { pressed: g.at === i, mark: m, label: { vi: n.vi + t, en: n.en + t } };
    }, function (i) {
      var g = game();
      if (g.book.lock[g.cases[i].id] && g.at !== i) { g.note = { vi: 'Câu này đang để sau. Con làm đúng một câu mới đã.', en: 'This one is waiting. Get a new one right first.' }; return; }
      if (g.at === i && g.seen && (g.book.ok[g.cases[i].id] || g.book.lock[g.cases[i].id])) return;
      g.at = i; g.pick = null; g.seen = false; g.note = null;
    }));
    var pic = S.create(400, 216, { alt: { vi: 'Hình của câu đang chọn; đoán xong hình mới đổi', en: 'Picture of the chosen case; it changes after the guess' } });
    pic.setAttribute('data-role', 'picture');
    var ask = h('div.wk-readout', { 'data-role': 'ask' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' }), asked = '';
    wrap.appendChild(pic); wrap.appendChild(ask);
    wrap.appendChild(seg('pick', { vi: 'Con đoán', en: 'Your guess' }, [0, 1, 2], function (i) { return { pressed: game().pick === i, label: now().options[i] }; }, guess));
    wrap.appendChild(msg);

    function guess(i) {
      var g = game(), c = now(), b = g.book;
      if (b.ok[c.id]) { g.note = { vi: 'Câu này con làm đúng rồi. Chọn câu khác nhé.', en: 'You already have this one. Pick another.' }; return; }
      if (b.lock[c.id]) { g.note = join({ vi: 'Câu này đang để sau.', en: 'This one is waiting.' }, AGAIN); return; }
      var right = i === c.answer, res = b.guess(c.id, right);
      g.pick = i; g.seen = true;
      g.note = join(join({ vi: right ? 'Đúng. ' : 'Chưa đúng. ', en: right ? 'Right. ' : 'Not yet. ' }, c.why), right ? (res.freed ? FREED : null) : res.reopened ? REOPEN : AGAIN);
      if (b.count() >= NEED) ctx.done(g.task);
    }

    /* ---------- pictures ---------- */
    var INK = '#0f172a', LINE = '#475569', BG = '<rect width="400" height="216" rx="16" fill="#f8fafc"/>';
    function lab(x, y, vi, en, fill, size) { return S.t(x, y, vi, en, { size: size || 22, weight: 700, fill: fill || INK }); }
    function same(x, y, s, fill, size) { return lab(x, y, s, s, fill, size); }
    function box(x, y, w, hh, fill, line, rx) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + hh + '" rx="' + (rx || 0) + '" fill="' + fill + '" stroke="' + line + '" stroke-width="2.5"/>'; }
    function poly(p, fill) { return '<polygon points="' + p + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>'; }
    function path(d, line, w, fill) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + line + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
    function drawMetal() {
      var g = GAMES.metal, c = g.cases[g.at], out = BG, m = method(c.id);
      SERIES.forEach(function (s, i) {
        var x = 32 + 48 * i, on = s === c.id;
        out += '<rect class="' + (on ? 'here' : 'cell') + '" x="' + (x - 22) + '" y="16" width="44" height="42" rx="8" fill="' + (on ? '#fde047' : '#ffffff') + '" stroke="' + (on ? '#a16207' : '#94a3b8') + '" stroke-width="' + (on ? 4 : 2) + '"/>' + same(x, 45, s, INK, 21);
      });
      out += S.arrow(40, 78, 360, 78, '#94a3b8', 4) + lab(200, 106, 'Hoạt động giảm dần', 'Less and less reactive', '#334155');
      if (!g.seen) return out + same(200, 190, '?', '#b91c1c', 44);
      out += box(20, 142, 360, 62, m.methodId === 'electrolysis' ? '#dbeafe' : m.methodId === 'pyrometallurgy' ? '#fef3c7' : '#d1fae5', LINE, 12);
      return out + (m.eq ? same(200, 181, m.eq) : lab(200, 168, 'Muối tan → ' + c.id, 'Soluble salt → ' + c.id));
    }
    var SUPPORT = poly('96,176 112,142 128,176', '#94a3b8') + poly('272,176 288,142 304,176', '#94a3b8');
    function hammer(y) { return path('M200,' + (y - 20) + ' V' + (y - 62), '#a16207', 8) + box(174, y - 24, 52, 24, '#475569', INK, 4); }
    function rain() { var s = ''; for (var i = 0; i < 8; i++) s += path('M' + (52 + 42 * i) + ',' + (24 + (i % 2) * 22) + ' l-6,20', '#0284c7', 3); return s; }
    function beam(x, bent, fill, load, vi, en) {
      var y = 60, d = bent ? 40 : 0;
      return path('M' + (x - 70) + ',' + y + ' Q' + x + ',' + (y + d) + ' ' + (x + 70) + ',' + y, fill, 10) + poly((x - 82) + ',90 ' + (x - 70) + ',66 ' + (x - 58) + ',90', '#94a3b8') + poly((x + 58) + ',90 ' + (x + 70) + ',66 ' + (x + 82) + ',90', '#94a3b8') +
        (load ? path('M' + x + ',66 V94', INK, 3) + box(x - 22, 94, 44, 34, '#64748b', INK, 4) : '') + lab(x, 164, vi, en);
    }
    var DRAW = {
      cast: function (open) { return SUPPORT + (open ? poly('70,128 184,150 194,166 186,172 68,142', '#64748b') + poly('330,142 214,172 208,160 216,148 330,128', '#64748b') + hammer(112) : box(70, 128, 260, 14, '#64748b', INK) + hammer(100)); },
      bend: function (open) { return SUPPORT + (open ? path('M72,130 Q200,184 328,130', '#64748b', 14) + hammer(149) : box(70, 128, 260, 14, '#64748b', INK) + hammer(100)); },
      rain: function (open) { var s = rain() + box(60, 116, 280, 40, open ? '#c2410c' : '#cbd5e1', INK, 4); if (open) [84, 130, 170, 222, 268, 312].forEach(function (x, i) { s += '<circle class="rust" cx="' + x + '" cy="' + (128 + (i % 3) * 8) + '" r="' + (6 + i % 3) + '" fill="#7c2d12"/>'; }); return s; },
      inox: function (open) { return rain() + '<ellipse cx="120" cy="140" rx="56" ry="34" fill="#e2e8f0" stroke="#475569" stroke-width="2.5"/>' + path('M178,140 H340', '#94a3b8', 14) + path('M96,130 l40,14 M100,144 l34,12', open ? '#cbd5e1' : '#475569', 2.5) + (open ? path('M226,186 l12,12 l24,-26', '#166534', 6) : ''); },
      load: function (open) { return beam(104, open, '#94a3b8', !open, 'Nhôm', 'Aluminium') + beam(296, false, '#475569', !open, 'Đuy-ra', 'Duralumin'); },
      scale: function (open) {
        var d = open ? 18 : 0;
        return path('M200,50 V150 M160,150 H240', LINE, 7) + path('M100,' + (50 - d) + ' L300,' + (50 + d), LINE, 7) + path('M100,' + (50 - d) + ' V' + (104 - d) + ' M300,' + (50 + d) + ' V' + (104 + d) + ' M62,' + (104 - d) + ' H138 M262,' + (104 + d) + ' H338', LINE, 4) +
          box(80, 64 - d, 40, 38, '#bfdbfe', INK) + box(280, 64 + d, 40, 38, '#64748b', INK) + lab(92, 178, 'Đuy-ra', 'Duralumin') + lab(308, 178, 'Thép', 'Steel');
      }
    };
    function drawTest() { var g = GAMES.test; return BG + DRAW[g.cases[g.at].id](g.seen); }

    function say(el, note) { clear(el).appendChild(bi(note)); }
    function render() {
      var g = game(), c = now();
      redraw.forEach(function (f) { f(); });
      pic.innerHTML = mode === 'metal' ? drawMetal() : drawTest();
      if (asked !== mode + c.id) { say(ask, c.ask); asked = mode + c.id; }
      say(msg, g.note || { vi: 'Con chọn một ý ở trên. Đã đúng ' + g.book.count() + ' câu, cần ' + NEED + ' câu.', en: 'Choose one of the answers above. Right so far: ' + g.book.count() + ', you need ' + NEED + '.' });
    }
    render();
  }

  widget.model = { method: method, marks: marks, METALS: METALS, TESTS: TESTS, SERIES: SERIES, NEED: NEED };
  KL.registerWidget('c9-extraction-alloys/metal-extractor', widget);
})(typeof window !== 'undefined' ? window : globalThis);
