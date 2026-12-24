(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;

  function translate(x, y, scale, svg) {
    return '<g transform="translate(' + x + ',' + y + ') scale(' + scale + ')">' + svg + '</g>';
  }

  function flower(x, y, scale, opts) {
    opts = opts || {};
    var markup = '<path d="M0 36 V81 M0 67 Q13 45 33 51 Q24 69 0 71" fill="#65a30d" stroke="#3f6212" stroke-width="5"/>' +
      '<path d="M-20 40 Q-10 30 0 42 Q10 30 20 40 Q8 46 0 44 Q-8 46 -20 40Z" fill="#65a30d" stroke="#3f6212" stroke-width="2"/>' +
      '<g fill="#f9a8d4" stroke="#be185d" stroke-width="2">' +
      '<ellipse cx="-31" cy="2" rx="33" ry="17" transform="rotate(24 -31 2)"/><ellipse cx="31" cy="2" rx="33" ry="17" transform="rotate(-24 31 2)"/>' +
      '<ellipse cx="0" cy="-6" rx="29" ry="43"/></g>';
    if (opts.kind !== 'female') {
      markup += '<path d="M-24 -13 Q-17 6 -10 23 M24 -13 Q17 6 10 23" fill="none" stroke="#a16207" stroke-width="3"/>' +
        '<ellipse data-part="anther" cx="-25" cy="-15" rx="9" ry="5" fill="#fbbf24" stroke="#a16207" stroke-width="2"/>' +
        '<ellipse data-part="anther" cx="25" cy="-15" rx="9" ry="5" fill="#fbbf24" stroke="#a16207" stroke-width="2"/>';
    }
    if (opts.kind !== 'male') {
      markup += '<path d="M0 -30 V22" stroke="#3f6212" stroke-width="7"/>' +
        '<ellipse data-part="stigma" cy="-32" rx="11" ry="5" fill="#65a30d" stroke="#3f6212" stroke-width="2"/>' +
        '<ellipse data-part="ovary" cy="26" rx="17" ry="16" fill="#d9f99d" stroke="#3f6212" stroke-width="2"/>' +
        [-8, 0, 8].map(function (cx) {
          return '<circle data-part="ovule" cx="' + cx + '" cy="26" r="3" fill="#15803d"/>';
        }).join('');
    }
    if (opts.stage === 'stigma' || opts.stage === 'fertilised') {
      markup += '<circle data-part="pollen" cx="-3" cy="-38" r="4" fill="#f59e0b" stroke="#92400e" stroke-width="1.5"/>';
    }
    if (opts.stage === 'fertilised') {
      markup += '<path data-part="tube" d="M-3 -34 Q3 -26 1 -15 Q-1 -4 0 26" fill="none" stroke="#ea580c" stroke-width="2.5"/>';
    }
    return translate(x, y, scale, markup);
  }

  function bee(x, y, scale, loaded) {
    return translate(x, y, scale,
      '<ellipse cx="-11" cy="-17" rx="14" ry="9" transform="rotate(30 -11 -17)" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/>' +
      '<ellipse cx="2" cy="-18" rx="15" ry="9" transform="rotate(14 2 -18)" fill="#bae6fd" stroke="#0369a1" stroke-width="2"/>' +
      '<path d="M-34 2 L-28 -2 L-28 6 Z" fill="#854d0e"/>' +
      '<ellipse rx="30" ry="17" fill="#facc15" stroke="#854d0e" stroke-width="2"/>' +
      '<path d="M-12 -14 L-6 15 M2 -16 L9 15" stroke="#854d0e" stroke-width="5"/>' +
      '<path d="M26 -11 Q34 -22 39 -18 M28 -6 Q36 -14 40 -9" fill="none" stroke="#854d0e" stroke-width="2" stroke-linecap="round"/>' +
      '<circle cx="21" cy="-4" r="3" fill="#1e293b"/>' +
      (loaded ? '<circle data-part="pollen" cx="-13" cy="13" r="5" fill="#ea580c" stroke="#92400e" stroke-width="1.5"/>' : ''));
  }

  function fruit(x, y, scale) {
    return translate(x, y, scale,
      '<path d="M0 -35 Q-2 -55 22 -58" fill="none" stroke="#3f6212" stroke-width="5"/>' +
      '<path data-part="fruit" d="M0 -37 Q49 -49 55 0 Q54 42 0 48 Q-52 42 -55 0 Q-52 -48 0 -37Z" fill="#fde68a" stroke="#ea580c" stroke-width="4"/>' +
      [-24, 0, 24].map(function (cx) {
        return '<ellipse data-part="seed" cx="' + cx + '" cy="9" rx="6" ry="10" fill="#92400e"/>';
      }).join(''));
  }

  /** A pumpkin flower cut open; (x, y) is where the petals meet. Male: thin stalk, one thick anther in the middle.
   *  Female: a round ovary with ovules under the petals, a style and a three-lobed stigma (whole: the ovary is not cut). */
  function pumpkinFlower(x, y, scale, opts) {
    opts = opts || {};
    var side = 'C56 -8 60 -52 44 -62 C26 -52 14 -34 0 0Z', female = opts.kind === 'female';
    var body = female ? '<path d="M0 56 V88" stroke="#3f6212" stroke-width="9" stroke-linecap="round"/>' : '<path d="M0 0 V88" stroke="#3f6212" stroke-width="6" stroke-linecap="round"/>';
    body += '<g fill="#facc15" stroke="#a16207" stroke-width="2.5" stroke-linejoin="round"><path d="M0 0 C-56 -8 -60 -52 -44 -62 C-26 -52 -14 -34 0 0Z"/><path d="M0 0 ' + side + '"/>' +
      '<path d="M0 0 C-32 -30 -22 -76 0 -82 C22 -76 32 -30 0 0Z" fill="#fde047"/></g>';
    if (!female) {
      return translate(x, y, scale, body + '<path d="M0 -4 V-34" stroke="#a16207" stroke-width="5"/>' +
        '<rect data-part="anther" x="-7" y="-62" width="14" height="32" rx="7" fill="#f59e0b" stroke="#92400e" stroke-width="2"/>');
    }
    body += '<path d="M0 4 V-34" stroke="#4d7c0f" stroke-width="6"/>' +
      '<g data-part="stigma" fill="#a3e635" stroke="#3f6212" stroke-width="2"><circle cx="-9" cy="-39" r="8"/><circle cx="9" cy="-39" r="8"/><circle cx="0" cy="-45" r="8"/></g>' +
      '<ellipse data-part="ovary" cx="0" cy="30" rx="27" ry="30" fill="#d9f99d" stroke="#3f6212" stroke-width="3"/>' +
      (opts.whole ? '<path d="M-13 5 Q-19 30 -13 55 M13 5 Q19 30 13 55" fill="none" stroke="#4d7c0f" stroke-width="2"/>' :
        [[-12, 20], [12, 20], [-12, 40], [12, 40], [0, 30]].map(function (o) { return '<circle data-part="ovule" cx="' + o[0] + '" cy="' + o[1] + '" r="4" fill="#15803d"/>'; }).join(''));
    if (opts.stage) body += '<circle data-part="pollen" cx="0" cy="-54" r="5" fill="#f59e0b" stroke="#92400e" stroke-width="1.5"/>';
    if (opts.stage === 'fertilised') body += '<path data-part="tube" d="M0 -50 Q4 -30 0 -10 Q-4 10 0 30" fill="none" stroke="#ea580c" stroke-width="3"/>';
    return translate(x, y, scale, body);
  }

  /** A ripe pumpkin cut open: stalk on top, seeds inside */
  function pumpkinFruit(x, y, scale) {
    return translate(x, y, scale,
      '<path d="M0 -50 Q-2 -68 16 -74" fill="none" stroke="#3f6212" stroke-width="9" stroke-linecap="round"/>' +
      '<path data-part="fruit" d="M0 -50 C30 -64 86 -52 86 2 C86 52 34 62 0 54 C-34 62 -86 52 -86 2 C-86 -52 -30 -64 0 -50Z" fill="#fb923c" stroke="#9a3412" stroke-width="4" stroke-linejoin="round"/>' +
      '<ellipse cx="0" cy="4" rx="56" ry="36" fill="#fed7aa" stroke="#c2410c" stroke-width="2"/>' +
      [[-34, 0], [-18, 16], [-12, -10], [4, 6], [14, -14], [22, 16], [36, 0]].map(function (o) {
        return '<ellipse data-part="seed" cx="' + o[0] + '" cy="' + o[1] + '" rx="5" ry="8" fill="#fef9c3" stroke="#92400e" stroke-width="2"/>';
      }).join(''));
  }

  function q(vi, en) { return { vi: vi, en: en }; }
  function lab(x, y, vi, en, color) { return S.t(x, y, vi, en, { size: 23, weight: 800, fill: color }); }

  var LEGS = ['bee', 'stigma', 'fertilised', 'fruit'];
  var TRIPS = [
    q('Chuyến 1: hoa có cả nhị và nhuỵ', 'Trip 1: a flower with stamens and pistil'),
    q('Chuyến 2: hoa bí đực và hoa bí cái', 'Trip 2: male and female pumpkin flowers')
  ];
  var BEE_CARE = q(' Ngoài vườn con đừng chọc ong; người dị ứng ong cần tránh xa.', ' Outdoors, never poke bees; anyone allergic should stay away.');

  /** One case = one leg of one trip. The first option pressed is the prediction; `answer` stands at a different place from case to case. */
  var CASES = [
    { trip: 0, leg: 0, answer: 'stamen', ask: q('Ong đến lấy mật. Ong chạm vào đâu thì hạt phấn bám vào thân?', 'A bee comes for nectar. Which part puts pollen on its body?'),
      show: q('Hạt phấn nằm trong bao phấn ở đầu nhị, nên bám được vào thân ong.', 'Pollen sits in the anthers at the top of the stamens, so it sticks to the bee.'),
      options: [
        { id: 'stamen', label: q('Nhị hoa', 'Stamen') },
        { id: 'petal', label: q('Cánh hoa', 'Petal'), why: q('Cánh hoa có màu để thu hút ong, không có hạt phấn.', 'Petals have colour to attract bees, but no pollen.') },
        { id: 'pistil', label: q('Nhuỵ hoa', 'Pistil'), why: q('Nhuỵ không phải nơi có sẵn hạt phấn.', 'The pistil has no pollen of its own.') }] },
    { trip: 0, leg: 1, answer: 'stigma', ask: q('Ong mang hạt phấn sang hoa cùng loài. Hạt phấn cần rơi lên đâu để hoa thụ phấn?', 'The bee takes pollen to a flower of the same kind. Where must it land for pollination?'),
      show: q('Hạt phấn đậu lên đầu nhuỵ, thế là hoa đã thụ phấn.', 'Pollen lands on the stigma, so the flower is pollinated.'),
      options: [
        { id: 'petal', label: q('Cánh hoa', 'Petal'), why: q('Từ cánh hoa, hạt phấn không đi vào trong được.', 'From a petal, pollen cannot get inside.') },
        { id: 'stigma', label: q('Đầu nhuỵ', 'Stigma') },
        { id: 'anther', label: q('Bao phấn', 'Anther'), why: q('Bao phấn là nơi phấn rời đi, không phải nơi phấn đến.', 'Pollen leaves from the anther; it does not need to arrive there.') }] },
    { trip: 0, leg: 2, answer: 'ovule', ask: q('Từ hạt phấn mọc ra một ống phấn. Ống này đưa tế bào đực tới đâu để thụ tinh?', 'A tube grows from the pollen. Where does it take the male cell for fertilisation?'),
      show: q('Ống phấn vào tới noãn. Tế bào đực gặp tế bào trứng trong noãn: đó là thụ tinh.', 'The tube reaches an ovule. The male cell meets the egg cell there: that is fertilisation.'),
      options: [
        { id: 'style', label: q('Tới giữa vòi nhuỵ', 'Halfway down the style'), why: q('Vòi nhuỵ chỉ là đường đi, ở đó không có tế bào trứng.', 'The style is only the way down; there is no egg cell there.') },
        { id: 'anther', label: q('Về lại bao phấn', 'Back to an anther'), why: q('Trong bao phấn không có tế bào trứng.', 'There is no egg cell in an anther.') },
        { id: 'ovule', label: q('Vào trong noãn', 'Into an ovule') }] },
    { trip: 0, leg: 3, answer: 'fruit-seed', ask: q('Thụ tinh xong, bầu nhuỵ và noãn lớn thành gì?', 'After fertilisation, what do the ovary and ovules grow into?'),
      show: q('Bầu nhuỵ lớn thành quả, noãn đã thụ tinh lớn thành hạt.', 'The ovary grows into a fruit, and fertilised ovules into seeds.'), care: true,
      options: [
        { id: 'fruit-seed', label: q('Bầu thành quả, noãn thành hạt', 'Ovary to fruit, ovules to seeds') },
        { id: 'seed-fruit', label: q('Bầu thành hạt, noãn thành quả', 'Ovary to seed, ovules to fruit'), why: q('Noãn nằm bên trong bầu nhuỵ, giống như hạt nằm bên trong quả.', 'Ovules lie inside the ovary, just as seeds lie inside a fruit.') },
        { id: 'petal', label: q('Cả hai thành cánh hoa mới', 'Both into new petals'), why: q('Hoa đã thụ tinh thì cánh hoa héo dần.', 'Once a flower is fertilised its petals wilt.') }] },
    { trip: 1, leg: 0, answer: 'male', ask: q('Cây bí có hoa đực và hoa cái riêng. Ong lấy được hạt phấn ở hoa nào?', 'A pumpkin plant has separate male and female flowers. Which one gives the bee pollen?'),
      show: q('Nhị nằm trong hoa bí đực, nên hạt phấn ở đó.', 'The stamens are in the male flower, so the pollen is there.'),
      options: [
        { id: 'female', label: q('Hoa cái', 'Female flower'), why: q('Giữa hoa bí cái là nhuỵ, không có nhị.', 'In the middle of the female flower is a pistil, not stamens.') },
        { id: 'male', label: q('Hoa đực', 'Male flower') },
        { id: 'both', label: q('Hoa nào cũng có', 'Either flower'), why: q('Con nhìn giữa hai hoa: chỉ một hoa có nhị.', 'Look at the middle of both flowers: only one has stamens.') }] },
    { trip: 1, leg: 1, answer: 'stigma', ask: q('Ong bay sang hoa bí cái. Hạt phấn cần đậu vào đâu?', 'The bee flies to the female pumpkin flower. Where must the pollen land?'),
      show: q('Hạt phấn đậu lên đầu nhuỵ của hoa bí cái, thế là hoa đã thụ phấn.', 'Pollen lands on the stigma of the female flower, so it is pollinated.'),
      options: [
        { id: 'ovary', label: q('Bầu nhuỵ', 'Ovary'), why: q('Bầu nhuỵ kín và nằm dưới cánh hoa, phấn không rơi thẳng vào đó.', 'The ovary is closed and sits under the petals; pollen cannot drop straight in.') },
        { id: 'petal', label: q('Cánh hoa', 'Petal'), why: q('Cánh hoa bí không dẫn hạt phấn vào trong.', 'Pumpkin petals do not lead pollen inside.') },
        { id: 'stigma', label: q('Đầu nhuỵ', 'Stigma') }] },
    { trip: 1, leg: 2, answer: 'ovule', ask: q('Hoa bí cái đã nhận phấn. Ống phấn phải mọc tới đâu thì mới thụ tinh?', 'The female flower has its pollen. How far must the tube grow for fertilisation?'),
      show: q('Ống phấn mọc tới một noãn trong bầu nhuỵ. Thụ tinh xảy ra trong noãn.', 'The tube grows to an ovule in the ovary. Fertilisation happens inside the ovule.'),
      options: [
        { id: 'ovule', label: q('Vào trong noãn', 'Into an ovule') },
        { id: 'petal', label: q('Ra tới cánh hoa', 'Out to a petal'), why: q('Trong cánh hoa không có tế bào trứng.', 'There is no egg cell in a petal.') },
        { id: 'stalk', label: q('Xuống tới cuống hoa', 'Down to the stalk'), why: q('Trong cuống hoa không có tế bào trứng.', 'There is no egg cell in the stalk.') }] },
    { trip: 1, leg: 3, answer: 'ovary', ask: q('Phần nào của hoa bí cái lớn lên thành quả bí?', 'Which part of the female flower grows into a pumpkin?'),
      show: q('Bầu nhuỵ lớn thành quả bí, noãn đã thụ tinh lớn thành hạt bí.', 'The ovary grows into the pumpkin, and fertilised ovules into its seeds.'), care: true,
      options: [
        { id: 'petal', label: q('Cánh hoa', 'Petals'), why: q('Cánh hoa bí héo dần khi quả lớn.', 'The petals wilt while the fruit grows.') },
        { id: 'ovary', label: q('Bầu nhuỵ', 'Ovary') },
        { id: 'stigma', label: q('Đầu nhuỵ', 'Stigma'), why: q('Nhận phấn xong, đầu nhuỵ héo dần.', 'After taking in pollen, the stigma wilts.') }] }
  ];

  /** The picture of a case: before the prediction it shows only what is known so far; after it, the result. */
  function scene(i, seen) {
    var c = CASES[i], step = c.leg + (seen ? 1 : 0), grey = '#64748b';
    if (c.trip === 0) {
      if (step === 0) return { svg: S.card(flower(236, 100, 1.1) + bee(96, 62, 0.95, false)), alt: q('Con ong chưa có hạt phấn bay cạnh một bông hoa có nhị và nhuỵ.', 'A bee without pollen beside a flower with stamens and a pistil.') };
      if (step === 1) return { svg: S.card(flower(296, 104, 1.05) + bee(96, 74, 0.95, true) + S.arrow(142, 78, 212, 84, grey)), alt: q('Con ong mang hạt phấn bay tới một bông hoa cùng loài.', 'A bee with pollen flying to a flower of the same kind.') };
      if (step === 2) return { svg: S.card(flower(200, 103, 1.35, { stage: 'stigma' })), alt: q('Hạt phấn nằm trên đầu nhuỵ của bông hoa.', 'Pollen on the stigma of the flower.') };
      if (step === 3) return { svg: S.card(flower(200, 103, 1.35, { stage: 'fertilised' })), alt: q('Ống phấn mọc từ đầu nhuỵ xuống một noãn trong bầu nhuỵ.', 'A pollen tube from the stigma down to an ovule in the ovary.') };
      return { svg: S.card(fruit(200, 117, 1.48)), alt: q('Quả bổ đôi, bên trong có ba hạt.', 'A fruit cut open with three seeds inside.') };
    }
    if (step <= 1) {
      return { svg: S.card(pumpkinFlower(78, 98, 1, { kind: 'male' }) + pumpkinFlower(322, 98, 1, { kind: 'female' }) + bee(step ? 176 : 200, step ? 60 : 52, 0.8, step === 1) + (step ? S.arrow(214, 66, 258, 66, grey) : '') +
        lab(78, 212, 'Hoa đực', 'Male flower', '#92400e') + lab(322, 212, 'Hoa cái', 'Female flower', '#3f6212'), 252),
      alt: step ? q('Con ong mang hạt phấn rời hoa bí đực, bay về phía hoa bí cái.', 'A bee with pollen leaves the male pumpkin flower and heads for the female one.')
        : q('Con ong chưa có hạt phấn ở giữa hoa bí đực và hoa bí cái.', 'A bee without pollen between a male and a female pumpkin flower.') };
    }
    if (step === 2) return { svg: S.card(pumpkinFlower(200, 114, 1.2, { kind: 'female', stage: 'stigma' }), 236), alt: q('Hạt phấn nằm trên đầu nhuỵ của hoa bí cái.', 'Pollen on the stigma of the female pumpkin flower.') };
    if (step === 3) return { svg: S.card(pumpkinFlower(200, 114, 1.2, { kind: 'female', stage: 'fertilised' }), 236), alt: q('Ống phấn mọc từ đầu nhuỵ hoa bí cái xuống một noãn.', 'A pollen tube from the stigma of the female pumpkin flower down to an ovule.') };
    return { svg: S.card(pumpkinFruit(200, 124, 1.25), 220), alt: q('Quả bí bổ đôi, bên trong có nhiều hạt.', 'A pumpkin cut open with many seeds inside.') };
  }

  function join() {
    var parts = Array.prototype.slice.call(arguments).filter(Boolean);
    return q(parts.map(function (p) { return p.vi; }).join(' ').replace(/ {2,}/g, ' '), parts.map(function (p) { return p.en; }).join(' ').replace(/ {2,}/g, ' '));
  }

  /** Rules of the game without any screen. Only the first prediction of a case counts. After a wrong one the case is locked
   *  and opens again once ANOTHER case is right at its first prediction. */
  function newGame() {
    var state = CASES.map(function () { return null; }), seen = CASES.map(function () { return false; });   // null = open, else { pick, ok }
    function reachable(i) { return CASES[i].leg === 0 || seen[i - 1]; }
    return {
      get: function (i) { return state[i]; },
      reachable: reachable,
      /** true = right, false = wrong, null = not counted */
      guess: function (i, id) {
        if (state[i] || !reachable(i)) return null;
        var ok = CASES[i].answer === id;
        if (ok) state.forEach(function (s, k) { if (s && !s.ok) state[k] = null; });
        state[i] = { pick: id, ok: ok };
        seen[i] = true;
        return ok;
      },
      /** the next case still open, looking on from case i; -1 when there is none */
      nextOpen: function (i) {
        for (var k = 1; k <= CASES.length; k++) { var j = (i + k) % CASES.length; if (!state[j] && reachable(j)) return j; }
        return -1;
      },
      reset: function () { state.forEach(function (_, k) { state[k] = null; seen[k] = false; }); }
    };
  }

  function pollenLab(host, ctx) {
    var h = KL.ui.h, game = newGame(), at = 0, told = {};
    KL.ui.addStyle('s5-flowers', '.s5-pollen .wk-seg{margin:.5rem 0}.s5-pollen .wk-seg button,.s5-pollen .wk-btn{min-height:48px;min-width:48px}' +
      '.s5-pollen svg{display:block;width:100%;max-width:400px;margin:auto}.s5-pollen button[aria-disabled="true"]:not([aria-pressed="true"]){opacity:.55;cursor:default}' +
      '.s5-pollen button.is-ok{border-color:#16a34a;background:#f0fdf4}.s5-pollen button.is-off{border-color:#d97706;background:#fffbeb}');
    function setBi(el, text) { KL.ui.clear(el); el.appendChild(KL.ui.bi(text)); }
    function button(spec, attrs, label, press) {
      attrs.type = 'button'; attrs.onclick = press;
      var b = h(spec, attrs);
      if (label) setBi(b, label);
      return b;
    }

    /* The buttons are made once and only repainted, so the keyboard focus stays where the child is. */
    var trips = TRIPS.map(function (t, i) { return button('button', { 'data-trip': i }, t, function () { at = i * 4; paint(); }); });
    var legs = LEGS.map(function (_, i) { return button('button', { 'data-leg': i }, null, function () { var j = CASES[at].trip * 4 + i; if (game.reachable(j)) { at = j; paint(); } }); });
    var choices = [0, 1, 2].map(function (i) { return button('button', { 'data-choice': i }, null, function () { choose(CASES[at].options[i].id); }); });
    var picture = h('div', { 'data-role': 'picture', role: 'img' });
    var ask = h('div.wk-readout', { 'data-role': 'ask' });
    var note = h('div.wk-msg', { 'data-role': 'msg', 'aria-live': 'polite' });
    var next = button('button.wk-btn', { 'data-role': 'next' }, q('Chặng tiếp theo', 'Next leg'), function () { var j = game.nextOpen(at); if (j >= 0) at = j; paint(); choices[0].focus(); });
    var again = button('button.wk-btn', { 'data-role': 'again' }, q('Chơi lại từ đầu', 'Start again'), function () { game.reset(); at = 0; paint(); choices[0].focus(); });
    host.appendChild(h('div.s5-pollen', null, [
      h('div.wk-seg', { 'data-role': 'trips', role: 'group' }, trips),
      h('div.wk-seg', { 'data-role': 'legs', role: 'group' }, legs),
      picture, ask, h('div.wk-seg', { 'data-role': 'choices', role: 'group' }, choices), note, h('div.wk-controls', null, [next, again])
    ]));

    function choose(id) {
      var ok = game.guess(at, id);
      if (ok === null) return;
      var task = LEGS[CASES[at].leg];
      if (ok && !told[task]) { told[task] = true; ctx.done(task); }
      paint();
    }

    function paint() {
      var c = CASES[at], s = game.get(at), pic = scene(at, Boolean(s));
      trips.forEach(function (b, i) { b.setAttribute('aria-pressed', String(i === c.trip)); });
      legs.forEach(function (b, i) {
        var j = c.trip * 4 + i, x = game.get(j), mark = x ? (x.ok ? q(' ✓', ' ✓') : q(' (khoá)', ' (locked)')) : q('', '');
        b.setAttribute('aria-pressed', String(j === at));
        b.setAttribute('aria-disabled', String(!game.reachable(j)));
        b.className = x ? (x.ok ? 'is-ok' : 'is-off') : '';
        setBi(b, q('Chặng ' + (i + 1) + mark.vi, 'Leg ' + (i + 1) + mark.en));
      });
      picture.innerHTML = pic.svg;
      picture.setAttribute('aria-label', KL.i18n.plain(pic.alt));
      setBi(ask, c.ask);
      choices.forEach(function (b, i) {
        var o = c.options[i], mine = Boolean(s && s.pick === o.id);
        setBi(b, o.label);
        b.setAttribute('aria-pressed', String(mine));
        b.setAttribute('aria-disabled', String(Boolean(s)));
        b.className = mine ? (s.ok ? 'is-ok' : 'is-off') : '';
      });
      if (!s) setBi(note, q('Con bấm một ô để đoán. Chỉ lần đoán đầu của mỗi chặng được tính.', 'Press a box to predict. Only the first prediction of each leg counts.'));
      else if (s.ok) setBi(note, join(q('Đúng rồi!', 'Right!'), c.show, c.care ? BEE_CARE : null));
      else {
        setBi(note, join(q('Khác với dự đoán.', 'Not what you predicted.'), c.options.filter(function (o) { return o.id === s.pick; })[0].why, c.show,
          q('Chặng này tạm khoá, tới khi con đoán đúng ngay lần đầu ở một chặng khác.', 'This leg is locked until you get another leg right at the first try.'), c.care ? BEE_CARE : null));
      }
      var open = game.nextOpen(at);
      next.hidden = !(s && open >= 0);
      again.hidden = open >= 0 || !s;
    }
    paint();
  }

  pollenLab.model = {
    CASES: CASES, LEGS: LEGS, newGame: newGame, scene: scene,
    draw: { flower: flower, bee: bee, fruit: fruit, pumpkinFlower: pumpkinFlower, pumpkinFruit: pumpkinFruit }
  };
  KL.registerWidget('s5-flowers/pollen-lab', pollenLab);
})(typeof window !== 'undefined' ? window : globalThis);
