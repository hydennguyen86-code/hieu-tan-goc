/* c8-acids-bases/ph-lab. Bản 10: ba trò đoán trước rồi mới thấy kết quả (nhúng quỳ, thang pH, tìm ion).
 * Chỉ tính lần đoán đầu của mỗi câu. Số pH là gần đúng ở 25 °C, nguồn ghi ở đầu lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL, NEED = 4;
  function q(v, e) { return { vi: v, en: e }; }
  function same(s) { return q(s, s); }

  function classify(ph) {
    if (!Number.isFinite(ph)) return null;
    return ph < 7 ? 'acid' : ph > 7 ? 'base' : 'neutral';
  }
  /** Litmus changes colour between pH 4.5 and 8.3. */
  function litmus(ph) {
    if (!Number.isFinite(ph)) return null;
    if (ph < 4.5) return 'red';
    if (ph > 8.3) return 'blue';
    return 'purple';
  }
  function num(ph) { return q(String(ph).replace('.', ','), String(ph)); }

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

  /* ---------- game 1: what colour is the wet end of the litmus? ---------- */
  var COLOUR = {
    red: { label: q('Đỏ', 'Red'), fill: '#dc2626', ink: '#b91c1c', say: q('Quỳ hoá đỏ', 'Litmus turns red') },
    purple: { label: q('Vẫn tím', 'Still purple'), fill: '#7c3aed', ink: '#6d28d9', say: q('Quỳ vẫn tím', 'Litmus stays purple') },
    blue: { label: q('Xanh', 'Blue'), fill: '#2563eb', ink: '#1d4ed8', say: q('Quỳ hoá xanh', 'Litmus turns blue') }
  };
  var KIND = { acid: q('nhỏ hơn 7 nên là dung dịch acid', 'below 7, so it is acidic'), neutral: q('nên là trung tính', 'so it is neutral'), base: q('lớn hơn 7 nên là dung dịch base', 'above 7, so it is basic') };
  var DIP = [
    { id: 'orange', ph: 3.8, name: q('Nước cam', 'Orange juice'), hint: q('Cốc nước cam, thứ nước quả có vị chua.', 'A glass of orange juice, a sour fruit drink.'), order: ['red', 'blue', 'purple'] },
    { id: 'soap', ph: 9.5, name: q('Nước xà phòng', 'Soapy water'), hint: q('Cốc nước hoà xà phòng bánh, sờ thấy trơn.', 'Bar soap dissolved in water. It feels slippery.'), order: ['purple', 'red', 'blue'] },
    { id: 'water', ph: 7, name: q('Nước tinh khiết', 'Pure water'), hint: q('Cốc nước tinh khiết, không có gì tan trong đó.', 'Pure water with nothing dissolved in it.'), order: ['red', 'blue', 'purple'] },
    { id: 'cola', ph: 2.4, name: q('Nước cola', 'Cola'), hint: q('Cốc nước cola, uống thấy ngọt vì có nhiều đường.', 'A glass of cola. It tastes sweet because it has lots of sugar.'), order: ['purple', 'red', 'blue'],
      more: q(' Vị ngọt của đường che bớt vị chua.', ' The sweet sugar hides the sour taste.') },
    { id: 'sugar', ph: 7, name: q('Nước đường', 'Sugar water'), hint: q('Đường hoà tan trong nước tinh khiết.', 'Sugar dissolved in pure water.'), order: ['blue', 'purple', 'red'],
      more: q(' Đường không làm nước thành acid hay base.', ' Sugar does not make water acidic or basic.') },
    { id: 'ammonia', ph: 11, name: q('Nước ammonia', 'Ammonia water'), hint: q('Dung dịch ammonia loãng, dùng để lau kính.', 'Dilute ammonia solution, used to clean glass.'), order: ['blue', 'purple', 'red'] }
  ];
  DIP.forEach(function (c) {
    var k = KIND[classify(c.ph)], n = num(c.ph), more = c.more || q('', ''), lead = c.ph === 7 ? q(' pH bằng ', ' Its pH is ') : q(' pH khoảng ', ' Its pH is about ');
    c.result = litmus(c.ph);
    c.say = q(c.hint.vi + ' Thầy cô nhúng quỳ tím vào. Phần giấy ướt có màu gì?', c.hint.en + ' A teacher dips purple litmus in. What colour is the wet end?');
    c.why = q(COLOUR[c.result].say.vi + '.' + lead.vi + n.vi + ', ' + k.vi + '.' + more.vi, COLOUR[c.result].say.en + '.' + lead.en + n.en + ', ' + k.en + '.' + more.en);
  });

  /* ---------- game 2: three cups with their pH; which one is the most acidic / most basic / closest to neutral? ---------- */
  var CUP = {
    orange: q('Nước cam', 'Orange juice'), cola: q('Nước cola', 'Cola'), coffee: q('Cà phê đen', 'Black coffee'), milk: q('Sữa tươi', 'Milk'),
    sea: q('Nước biển', 'Sea water'), soap: q('Nước xà phòng', 'Soapy water'), ammonia: q('Nước ammonia', 'Ammonia water')
  };
  var PH = { orange: 3.8, cola: 2.4, coffee: 5, milk: 6.6, sea: 8.1, soap: 9.5, ammonia: 11 };
  var WANT = {
    acid: { say: q('Cốc nào có tính acid mạnh nhất?', 'Which cup is the most acidic?') },
    base: { say: q('Cốc nào có tính base mạnh nhất?', 'Which cup is the most basic?') },
    neutral: { say: q('Cốc nào gần trung tính nhất?', 'Which cup is the closest to neutral?') }
  };
  var SCALE = [
    { want: 'acid', order: ['coffee', 'orange', 'sea'] },
    { want: 'neutral', order: ['milk', 'ammonia', 'cola'] },
    { want: 'base', order: ['ammonia', 'sea', 'milk'] },
    { want: 'neutral', order: ['coffee', 'soap', 'sea'] },
    { want: 'acid', order: ['soap', 'orange', 'cola'] },
    { want: 'base', order: ['milk', 'soap', 'coffee'] }
  ];
  function pickCup(want, cups) {
    var score = { acid: function (k) { return PH[k]; }, base: function (k) { return -PH[k]; }, neutral: function (k) { return Math.abs(PH[k] - 7); } }[want];
    return cups.slice().sort(function (a, b) { return score(a) - score(b); })[0];
  }
  SCALE.forEach(function (c, i) {
    var w = WANT[c.want], n;
    c.id = 's' + i; c.result = pickCup(c.want, c.order); n = num(PH[c.result]);
    c.name = q('Bộ ' + (i + 1), 'Set ' + (i + 1)); c.say = w.say;
    var who = q('Đó là cốc ' + 'ABC'[c.order.indexOf(c.result)] + '. ', 'It is cup ' + 'ABC'[c.order.indexOf(c.result)] + '. '), gap = num(Math.round(Math.abs(PH[c.result] - 7) * 10) / 10);
    c.why = c.want === 'acid' ? q(who.vi + 'pH càng thấp thì tính acid càng mạnh, và ' + n.vi + ' là số thấp nhất.', who.en + 'The lower the pH, the more acidic, and ' + n.en + ' is the lowest.')
      : c.want === 'base' ? q(who.vi + 'pH càng cao thì tính base càng mạnh, và ' + n.vi + ' là số cao nhất.', who.en + 'The higher the pH, the more basic, and ' + n.en + ' is the highest.')
      : q(who.vi + 'Trung tính là 7. Số ' + n.vi + ' chỉ cách 7 có ' + gap.vi + '.', who.en + 'Neutral is 7, and ' + n.en + ' is only ' + gap.en + ' away.');
  });

  /* ---------- game 3: which ion does the water gain? ions = [symbol, how many, plus?] drawn after the guess ---------- */
  var ION = { H: q('Thêm H⁺', 'More H⁺'), OH: q('Thêm OH⁻', 'More OH⁻'), none: q('Không thêm hai ion này', 'Neither of these ions') };
  var IONS = [
    { id: 'HCl', f: 'HCl', result: 'H', order: ['none', 'OH', 'H'], ions: [['H⁺', 3, true], ['Cl⁻', 3, false]],
      about: q('Hydrochloric acid HCl tan trong nước.', 'Hydrochloric acid, HCl, dissolves in water.'),
      why: q('HCl tách thành H⁺ và Cl⁻. Acid nào tan trong nước cũng cho H⁺.', 'HCl splits into H⁺ and Cl⁻. Every acid that dissolves in water gives H⁺.') },
    { id: 'FeOH3', f: 'Fe(OH)₃', result: 'none', order: ['H', 'none', 'OH'], solid: true,
      about: q('Iron(III) hydroxide Fe(OH)₃ là một base, chất rắn màu nâu, không tan trong nước.', 'Iron(III) hydroxide, Fe(OH)₃, is a base. It is a brown solid that does not dissolve in water.'),
      why: q('Fe(OH)₃ nằm yên dưới đáy. Base phải tan thì nước mới có thêm OH⁻.', 'Fe(OH)₃ stays at the bottom. A base must dissolve before the water gains OH⁻.') },
    { id: 'KOH', f: 'KOH', result: 'OH', order: ['none', 'OH', 'H'], ions: [['K⁺', 3, true], ['OH⁻', 3, false]],
      about: q('Potassium hydroxide KOH tan tốt trong nước. K là kim loại gắn với nhóm OH.', 'Potassium hydroxide, KOH, dissolves well in water. K is a metal joined to an OH group.'),
      why: q('KOH tách thành K⁺ và OH⁻. Base tan trong nước cho ion OH⁻.', 'KOH splits into K⁺ and OH⁻. A base that dissolves gives OH⁻ ions.') },
    { id: 'ethanol', f: 'C₂H₅OH', result: 'none', order: ['none', 'H', 'OH'], whole: 3,
      about: q('Ethanol C₂H₅OH, tức là cồn, tan trong nước. Nhóm OH ở đây gắn với carbon, không gắn với kim loại.', 'Ethanol, C₂H₅OH, is an alcohol that dissolves in water. Its OH group is joined to carbon, not to a metal.'),
      why: q('Phân tử ethanol vẫn nguyên vẹn trong nước. Có chữ OH trong công thức chưa chắc là base.', 'Ethanol molecules stay whole in water. OH in a formula does not always mean a base.') },
    { id: 'LiOH', f: 'LiOH', result: 'OH', order: ['OH', 'none', 'H'], ions: [['Li⁺', 3, true], ['OH⁻', 3, false]],
      about: q('Lithium hydroxide LiOH tan trong nước. Li là kim loại gắn với nhóm OH.', 'Lithium hydroxide, LiOH, dissolves in water. Li is a metal joined to an OH group.'),
      why: q('LiOH tách thành Li⁺ và OH⁻, giống như KOH.', 'LiOH splits into Li⁺ and OH⁻, just as KOH does.') },
    { id: 'HBr', f: 'HBr', result: 'H', order: ['OH', 'none', 'H'], ions: [['H⁺', 3, true], ['Br⁻', 3, false]],
      about: q('Hydrobromic acid HBr tan trong nước.', 'Hydrobromic acid, HBr, dissolves in water.'),
      why: q('HBr tách thành H⁺ và Br⁻. Tên gốc acid khác, nhưng vẫn là ion H⁺.', 'HBr splits into H⁺ and Br⁻. The acid radical is different, but the ion H⁺ is the same.') }
  ];
  IONS.forEach(function (c) { c.name = same(c.f); c.say = q(c.about.vi + ' Nước có thêm nhiều ion nào?', c.about.en + ' Which ion does the water gain a lot of?'); });

  /* ---------- pictures ---------- */
  function text(x, y, v, e, size, color) { return KL.svg.t(x, y, v, e, { size: size || 23, weight: 700, fill: color || '#0f172a' }); }
  function back(h) { return '<rect width="400" height="' + h + '" rx="16" fill="#f1f5f9"/>'; }
  function glass(x, top, w, base, water, level) {
    return '<rect x="' + x + '" y="' + level + '" width="' + w + '" height="' + (base - level) + '" fill="' + water + '"/>' +
      '<path d="M' + x + ',' + top + ' V' + base + ' H' + (x + w) + ' V' + top + '" fill="none" stroke="#475569" stroke-width="3" stroke-linejoin="round"/>';
  }
  function at(ph) { return Math.round((32 + 24 * ph) * 10) / 10; }
  function ruler(y) {
    for (var i = 0, s = ''; i <= 14; i++) s += '<rect x="' + (20 + 24 * i) + '" y="' + y + '" width="24" height="22" fill="' + COLOUR[{ acid: 'red', neutral: 'purple', base: 'blue' }[classify(i)]].fill + '"/>';
    return s + [0, 7, 14].map(function (n) { return text(at(n), y + 48, String(n), String(n), 22); }).join('');
  }
  function drawDip(c, open) {
    var x = COLOUR[c.result], s = back(258) + glass(140, 46, 120, 140, '#dbeafe', 74);
    if (!open) return s + '<rect x="192" y="8" width="16" height="56" rx="2" fill="#7c3aed"/>' + text(200, 118, '?', '?', 32, '#b45309') + ruler(186);
    s += '<rect x="192" y="18" width="16" height="56" fill="#7c3aed"/><rect class="wet" x="192" y="74" width="16" height="50" fill="' + x.fill + '" stroke="#0f172a" stroke-width="1.5"/>' + text(328, 96, c.result === 'purple' ? 'Tím' : x.label.vi, c.result === 'purple' ? 'Purple' : x.label.en, 23, x.ink);
    return s + ruler(186) + '<path class="pointer" d="M' + (at(c.ph) - 9) + ',162 H' + (at(c.ph) + 9) + ' L' + at(c.ph) + ',180 Z" fill="#0f172a"/>';
  }
  function tile(x, y, letter, best) { return '<rect class="' + (best ? 'best' : 'pin') + '" x="' + (Math.round((x - 15) * 10) / 10) + '" y="' + y + '" width="30" height="32" rx="7" fill="' + (best ? '#fde047' : '#ffffff') + '" stroke="#0f172a" stroke-width="' + (best ? 3.5 : 1.5) + '"/>' + text(x, y + 24, letter, letter, 21); }
  function drawScale(c, open) {
    var s = back(238) + c.order.map(function (k, i) { var x = 24 + 126 * i; return glass(x, 14, 100, 84, '#dbeafe', 32) + text(x + 50, 66, 'ABC'[i], 'ABC'[i], 24); }).join('') + ruler(166);
    if (!open) return s + text(200, 136, '?', '?', 32, '#b45309');
    return s + c.order.map(function (k, i) { var x = at(PH[k]); return '<path d="M' + x + ',148 V164" stroke="#0f172a" stroke-width="3" fill="none"/>' + tile(x, 114, 'ABC'[i], k === c.result); }).join('');
  }
  var SPOT = [[74, 92], [200, 88], [326, 94], [136, 146], [264, 146], [74, 160], [326, 160]];
  function drawIon(c, open) {
    var s = back(238) + glass(28, 20, 344, 200, '#dbeafe', 48), list = [];
    if (!open) return s + text(200, 136, '?', '?', 34, '#b45309');
    if (c.solid) return s + '<path class="solid" d="M110,198 Q200,118 290,198 Z" fill="#b45309" stroke="#7c2d12" stroke-width="2"/>' + text(200, 116, c.f, c.f, 23, '#7c2d12');
    if (c.whole) return s + [[110, 84], [286, 100], [180, 160]].map(function (p) { return '<rect class="whole" x="' + (p[0] - 56) + '" y="' + (p[1] - 21) + '" width="112" height="42" rx="20" fill="#ffffff" stroke="#475569" stroke-width="2"/>' + text(p[0], p[1] + 8, c.f, c.f, 22); }).join('');
    c.ions.forEach(function (g, j) { for (var i = 0; i < g[1]; i++) list.push([2 * i + j, g]); });
    return s + list.sort(function (a, b) { return a[0] - b[0]; }).map(function (e, i) {
      var p = SPOT[i], plus = e[1][2];
      return '<circle class="' + (plus ? 'plus' : 'minus') + '" cx="' + p[0] + '" cy="' + p[1] + '" r="29" fill="' + (plus ? '#fef3c7' : '#ffffff') + '" stroke="' + (plus ? '#b45309' : '#1d4ed8') + '" stroke-width="2.5"/>' + text(p[0], p[1] + 7, e[1][0], e[1][0], 21);
    }).join('');
  }

  var GAMES = {
    dip: { task: 'acid', list: DIP, draw: drawDip, height: 258, tab: q('Nhúng quỳ', 'Dip the litmus'), pickCase: q('Cốc nào?', 'Which cup?'),
      label: function (c, k) { return COLOUR[k].label; }, alt: q('Cốc nước, giấy quỳ tím và thang pH; đoán xong mới hiện màu giấy và số pH', 'A cup, purple litmus and the pH scale; the paper’s colour and the pH show only after the guess') },
    scale: { task: 'neutral', list: SCALE, draw: drawScale, height: 238, tab: q('Thang pH', 'pH scale'), pickCase: q('Bộ ba cốc nào?', 'Which set of three cups?'),
      label: function (c, k) { var a = 'ABC'[c.order.indexOf(k)], n = num(PH[k]); return q(a + '. ' + CUP[k].vi + ', pH ' + n.vi, a + '. ' + CUP[k].en + ', pH ' + n.en); },
      alt: q('Ba cốc A, B, C và thang pH; đoán xong mới hiện chỗ của từng cốc trên thang', 'Three cups A, B and C and the pH scale; their places on the scale show only after the guess') },
    ion: { task: 'base', list: IONS, draw: drawIon, height: 238, tab: q('Tìm ion', 'Find the ion'), pickCase: q('Chất nào?', 'Which substance?'),
      label: function (c, k) { return ION[k]; }, alt: q('Chậu nước; đoán xong mới hiện các ion, phân tử hoặc chất rắn', 'A tank of water; the ions, molecules or solid show only after the guess') }
  };

  function phLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg;
    KL.ui.addStyle('c8-acids-bases-w', '.c8ab .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8ab .wk-seg{flex-wrap:wrap}.c8ab .wk-seg button{min-height:46px;min-width:48px}.c8ab .wk-group{margin-top:.6rem}');
    var wrap = h('div.c8ab'), redraw = [], mode = 'dip';
    host.appendChild(wrap);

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
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role, 'aria-label': KL.i18n.plain(label) }, btns.map(function (b) { return b.el; }))]);
    }

    wrap.appendChild(seg('mode', q('Con chơi trò nào?', 'Which game?'), Object.keys(GAMES), function (v) { return { pressed: mode === v, label: GAMES[v].tab }; }, function (v) { mode = v; }));

    Object.keys(GAMES).forEach(function (key) {
      var g = GAMES[key], st = { at: 0, pick: null, seen: null, note: null }, b = marks(g.list.map(function (c) { return c.id; }));
      function now() { return g.list[st.at]; }
      function full(c) { return c.why; }
      var WAIT = q('Câu này đang để sau. Con đoán đúng một câu mới đã.', 'This one is waiting. Get a new one right first.');
      var pic = S.create(400, g.height, { alt: g.alt });
      pic.setAttribute('data-role', 'picture');
      var ask = h('div.wk-readout', { 'data-role': 'ask-' + key }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg-' + key });
      var panel = h('div', { 'data-role': 'panel-' + key }, [
        seg(key + '-case', g.pickCase, g.list.map(function (_, i) { return i; }), function (i) {
          var c = g.list[i], m = b.ok[c.id] ? 'ok' : b.lock[c.id] ? 'lock' : '', t = m === 'ok' ? ' ✓' : m ? ' ✗' : '';
          return { pressed: st.at === i, mark: m, label: q(c.name.vi + t, c.name.en + t) };
        }, function (i) {
          st.at = i; st.pick = null; st.note = null; st.seen = null;
          if (b.ok[now().id]) { st.seen = now().id; st.note = full(now()); }
          if (b.lock[now().id]) st.note = WAIT;
        }),
        ask, pic,
        seg(key + '-pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) { return { pressed: st.pick === i, label: g.label(now(), now().order[i]) }; }, function (i) {
          var c = now(), right = c.order[i] === c.result, res, f = full(c), tail;
          if (b.lock[c.id]) { st.note = WAIT; return; }
          if (b.ok[c.id]) { st.note = q('Câu này con đã đoán đúng. Con chọn câu khác nhé.', 'You already have this one. Pick another.'); return; }
          res = b.guess(c.id, right); st.pick = i; st.seen = c.id;
          tail = right ? (res.freed ? q(' Câu sai lúc trước đã mở lại.', ' The one you missed is open again.') : q('', ''))
            : res.reopened ? q(' Con được thử lại các câu còn lại.', ' You can try the remaining ones again.') : q(' Con đoán đúng một câu mới rồi quay lại câu này.', ' Get a new one right, then come back to this one.');
          st.note = q((right ? 'Đúng. ' : 'Chưa đúng. ') + f.vi + tail.vi, (right ? 'Right. ' : 'Not yet. ') + f.en + tail.en);
          if (b.count() >= NEED) ctx.done(g.task);
        }),
        msg]);
      wrap.appendChild(panel);
      var was = '';
      redraw.push(function () {
        var c = now();
        panel.hidden = mode !== key;
        pic.innerHTML = g.draw(c, st.seen === c.id);
        if (was !== c.id) { clear(ask).appendChild(bi(c.say)); was = c.id; }
        clear(msg).appendChild(bi(st.note || q('Đoán trước, rồi mới thấy kết quả. Đã đúng ' + b.count() + ' câu.', 'Guess first, then see the result. Right so far: ' + b.count() + '.')));
      });
    });
    function render() { redraw.forEach(function (f) { f(); }); }
    render();
    return { destroy: function () {} };
  }

  phLab.model = { classify: classify, litmus: litmus, marks: marks, DIP: DIP, SCALE: SCALE, IONS: IONS, PH: PH, NEED: NEED };
  KL.registerWidget('c8-acids-bases/ph-lab', phLab);
})(typeof window !== 'undefined' ? window : globalThis);
