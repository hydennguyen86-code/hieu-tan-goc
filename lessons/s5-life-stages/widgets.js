/* s5-life-stages/family-care — Hai màn: (1) Ống thử đồ nhỏ 31,7 mm; (2) Nhà an toàn cho bà: chỗ nào dễ ngã, chỗ nào không sao.
 * Original code and SVG drawings for Hiểu Tận Gốc (CT GDPT 2018 Khoa học 5).
 * Small-parts cylinder diameter 31.7 mm follows QCVN 3:2019/BKHCN and TCVN 6238-1:2017 (ISO 8124-1).
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;
  var TUBE_MM = 31.7, PX_PER_MM = 2;
  var INK = '#0f172a', GREY = '#475569';

  function q(vi, en) { return { vi: vi, en: en }; }
  function fitsTube(mm) { return mm <= TUBE_MM; }
  function itemWidthPx(mm) { return Math.round(mm * PX_PER_MM); }
  function tubeWidthPx() { return Math.round(TUBE_MM * PX_PER_MM); }

  /* ---------- small drawing helpers (strings) ---------- */
  function rc(x, y, w, h, fill, stroke, r, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r == null ? 12 : r) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (k || 2.5) + '"' : '') + '/>'; }
  function ci(x, y, r, fill, stroke, w) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 2) + '"' : '') + '/>'; }
  function el(x, y, a, b, fill, stroke, w) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 2) + '"' : '') + '/>'; }
  function pa(d, fill, stroke, w) { return '<path d="' + d + '" fill="' + (fill || 'none') + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + w + '" stroke-linejoin="round" stroke-linecap="round"' : '') + '/>'; }
  function at(x, y, k, s) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + s + '</g>'; }

  /** A person standing at (x, y), about 100 x k high. kind: be (toddler), teen, lon (adult), gia (older person) */
  function person(x, y, k, color, kind) {
    var h = kind === 'be' ? 17 : 13, top = kind === 'be' ? -62 : -86, hair = kind === 'gia' ? '#cbd5e1' : '#3f2a1d';
    var s = pa('M-7 -34V-2H-13M7 -34V-2H13', 'none', '#334155', 7) +
      pa('M-15 ' + (top + h + 2) + 'Q0 ' + (top + h - 5) + ' 15 ' + (top + h + 2) + 'L16 -30H-16Z', color) +
      pa('M-14 ' + (top + h + 8) + 'L-22 ' + (top + h + 30) + 'M14 ' + (top + h + 8) + 'L22 ' + (top + h + 30), 'none', color, 7) +
      ci(0, top, h, '#f6c9a0') + pa('M' + (-h) + ' ' + (top - 1) + 'A' + h + ' ' + h + ' 0 0 1 ' + h + ' ' + (top - 1) + 'Q0 ' + (top - 9) + ' ' + (-h) + ' ' + (top - 1) + 'Z', hair) +
      ci(-4.5, top + 2, 1.8, INK) + ci(4.5, top + 2, 1.8, INK) + pa('M-4 ' + (top + 7) + 'Q0 ' + (top + 10) + ' 4 ' + (top + 7), 'none', INK, 1.8);
    if (kind === 'gia') s += ci(-4.5, top + 2, 4.6, 'none', INK, 1.3) + ci(4.5, top + 2, 4.6, 'none', INK, 1.3);
    return at(x, y, k, s);
  }

  /* ---------- tab 1: things and the tube, 2 px for 1 mm ---------- */
  var ITEMS = [
    { id: 'marble', mm: 16, high: 16, name: q('viên bi', 'marble'), label: q('Viên bi (16 mm)', 'Marble (16 mm)') },
    { id: 'block', mm: 45, high: 45, name: q('khối gỗ', 'wood block'), label: q('Khối gỗ (45 mm)', 'Wood block (45 mm)') },
    { id: 'button', mm: 18, high: 18, name: q('cúc áo', 'shirt button'), label: q('Cúc áo (18 mm)', 'Shirt button (18 mm)') },
    { id: 'ball', mm: 60, high: 60, name: q('quả bóng mềm', 'soft ball'), label: q('Bóng mềm (60 mm)', 'Soft ball (60 mm)') },
    { id: 'cap', mm: 30, high: 12, name: q('nắp chai', 'bottle cap'), label: q('Nắp chai (30 mm)', 'Bottle cap (30 mm)') }
  ];
  function findItem(id) { return ITEMS.filter(function (it) { return it.id === id; })[0]; }

  /** One thing drawn as what it is, centred on (x, y) */
  function thing(id, x, y) {
    var it = findItem(id), w = it.mm * PX_PER_MM, r = w / 2, s;
    if (id === 'marble') s = ci(x, y, r, '#7dd3fc', '#0369a1', 2) + pa('M' + (x - 8) + ' ' + (y + 4) + 'Q' + x + ' ' + (y - 12) + ' ' + (x + 8) + ' ' + (y + 2), 'none', '#f97316', 4);
    else if (id === 'button') s = ci(x, y, r, '#f9a8d4', '#9d174d', 2) + ci(x, y, r - 5, 'none', '#be185d', 1.5) + [[-4, -4], [4, -4], [-4, 4], [4, 4]].map(function (p) { return ci(x + p[0], y + p[1], 2.2, '#831843'); }).join('');
    else if (id === 'cap') s = rc(x - r, y - 12, w, 24, '#facc15', '#a16207', 5, 2) + [-20, -12, -4, 4, 12, 20].map(function (d) { return pa('M' + (x + d) + ' ' + (y - 7) + 'V' + (y + 7), 'none', '#a16207', 2); }).join('');
    else if (id === 'block') s = rc(x - r, y - r, w, w, '#d6a26a', '#7c2d12', 4, 2) + pa('M' + (x - 36) + ' ' + (y - 22) + 'q36 12 72 0M' + (x - 36) + ' ' + (y + 4) + 'q36 -12 72 0M' + (x - 36) + ' ' + (y + 26) + 'q36 10 72 0', 'none', '#9a5b2c', 2);
    else s = ci(x, y, r, '#fb923c', '#9a3412', 2) + pa('M' + (x - r) + ' ' + y + 'Q' + x + ' ' + (y + 22) + ' ' + (x + r) + ' ' + y + 'M' + x + ' ' + (y - r) + 'Q' + (x + 22) + ' ' + y + ' ' + x + ' ' + (y + r), 'none', '#fff7ed', 4);
    return '<g data-thing="' + id + '">' + s + '</g>';
  }
  /** Tube standing on (cx, bottom); the inside is exactly 31.7 mm = 63.4 px wide */
  function tube(cx, bottom, h) {
    var r = TUBE_MM * PX_PER_MM / 2;
    return '<rect data-part="tube-inside" x="' + (cx - r) + '" y="' + (bottom - h) + '" width="' + TUBE_MM * PX_PER_MM + '" height="' + h + '" fill="#e0f2fe"/>' +
      pa('M' + (cx - r - 1.5) + ' ' + (bottom - h) + 'V' + (bottom + 1.5) + 'H' + (cx + r + 1.5) + 'V' + (bottom - h), 'none', GREY, 3);
  }
  function renderTubeScene(id, revealed) {
    var it = findItem(id), half = it.high * PX_PER_MM / 2;
    var y = revealed && fitsTube(it.mm) ? 256 - half : (revealed ? 151 : 137) - half;
    return S.card(tube(200, 258, 106) + thing(id, 200, y) +
      S.t(82, 196, 'Ống 31,7 mm', '31.7 mm tube', { size: 23, weight: 800, fill: '#1d4ed8' }) +
      '<text x="330" y="206" text-anchor="middle" font-size="23" font-weight="800" fill="' + INK + '">' + it.mm + ' mm</text>', 272);
  }

  /* ---------- tab 2: Grandma's house in the evening; the numbers only name the spots ---------- */
  var SPOTS = [
    { id: 'lamp', risk: true, see: q('đèn chưa bật, ngoài cửa sổ trời đã tối.', 'the lamp is not on, and it is dark outside the window.'),
      why: q('Tối thì bà khó thấy đường đi. Con bật đèn lên cho bà nhé.', 'In the dark Grandma cannot see the way well. Switch the lamp on.') },
    { id: 'rail', risk: false, see: q('tay vịn gắn chắc dọc cầu thang.', 'a handrail fixed firmly along the stairs.'),
      why: q('Tay vịn chắc để bà bám, đi lên xuống vững hơn.', 'A firm rail gives Grandma something to hold on the stairs.') },
    { id: 'wet', risk: true, see: q('một vũng nước trên sàn nhà.', 'a puddle on the floor.'),
      why: q('Sàn có nước thì trơn. Con lau khô ngay.', 'A floor with water on it is slippery. Wipe it dry at once.') },
    { id: 'cord', risk: true, see: q('sợi dây điện nằm ngang lối đi.', 'an electric cord lying across the walkway.'),
      why: q('Dây dễ vướng vào chân. Con nhờ người lớn dọn dây vào sát tường.', 'A cord can catch a foot. Ask an adult to move it along the wall.') },
    { id: 'mat', risk: false, see: q('tấm thảm cao su nằm phẳng, dính chặt xuống sàn.', 'a rubber mat lying flat and gripping the floor.'),
      why: q('Thảm phẳng và dính chặt nên bước lên không trượt, không vấp.', 'The mat is flat and grips, so feet do not slip or trip on it.') },
    { id: 'toy', risk: true, see: q('đồ chơi nằm trên bậc cầu thang.', 'toys lying on a stair.'),
      why: q('Bà có thể vấp hoặc giẫm phải. Con cất đồ chơi vào hộp.', 'Grandma could trip or step on them. Put the toys in a box.') }
  ];
  var BADGE = { lamp: [246, 36], rail: [276, 124], wet: [146, 280], cord: [216, 214], mat: [268, 280], toy: [380, 186] };

  /** marks = { spot id: 'ok' | 'off' }. A fall risk judged right is shown put right. */
  function renderHomeScene(marks) {
    marks = marks || {};
    function done(id) { return marks[id] === 'ok'; }
    var lit = done('lamp');
    var s = rc(0, 0, 400, 300, lit ? '#fef9c3' : '#94a3b8', null, 14) + pa('M0 220H400V286Q400 300 386 300H14Q0 300 0 286Z', '#d6b98c') +
      rc(24, 26, 74, 66, '#1e3a8a', '#7c2d12', 4, 5) + pa('M66 40a12 12 0 1 0 12 18a10 10 0 0 1 -12 -18Z', '#fde68a') + ci(42, 46, 2, '#fff') + ci(48, 74, 2, '#fff') +
      pa('M200 0V22', 'none', GREY, 3) + pa('M172 46Q200 12 228 46Z', lit ? '#fde047' : '#e2e8f0', GREY, 3) + (lit ? pa('M176 58L166 72M200 58V76M224 58L234 72', 'none', '#eab308', 4) : '') +
      pa('M300 220V190H336V160H372V130H400V220Z', '#b08457', '#78350f', 3) + pa('M296 150L388 74M296 150V188M342 112V156', 'none', '#7c2d12', 6);
    if (!done('toy')) s += '<g data-part="toys">' + rc(344, 143, 15, 15, '#ef4444', INK, 3, 2) + ci(382, 122, 8, '#3b82f6', INK, 2) + '</g>';
    if (!done('wet')) s += '<g data-part="puddle">' + el(76, 262, 52, 16, '#7dd3fc', '#0284c7', 2.5) + pa('M58 258q8 -5 16 0M82 266q8 -5 16 0', 'none', '#fff', 3) + '</g>';
    s += pa('M164 150V170M156 150h16v-14h-16Z', '#fff', INK, 2.5) +
      '<g data-part="cord">' + pa(done('cord') ? 'M164 170V213H112' : 'M164 170C164 240 176 262 204 246C232 230 236 232 262 254', 'none', INK, 4.5) + '</g>' +
      rc(290, 246, 96, 30, '#16a34a', '#14532d', 5, 2.5) + pa('M304 253V269M320 253V269M336 253V269M352 253V269M368 253V269', 'none', '#bbf7d0', 3) + person(76, 232, 1, '#c2410c', 'gia');
    SPOTS.forEach(function (p, i) {
      var m = marks[p.id], b = BADGE[p.id];
      s += rc(b[0] - 15, b[1] - 15, 30, 30, m === 'ok' ? '#bbf7d0' : m === 'off' ? '#fde68a' : '#ffffff', INK, 15, 2.5) +
        '<text x="' + b[0] + '" y="' + (b[1] + 8) + '" text-anchor="middle" font-size="23" font-weight="800" fill="' + INK + '">' + (i + 1) + '</text>';
    });
    return S.card(s, 300);
  }

  /** Rules of both tabs without any screen. Only the first prediction of a case counts. After a wrong one the case is locked and
   *  opens again once ANOTHER case of the tab is right at its first prediction. answers = { case id: right choice } */
  function newGame(answers) {
    var ids = Object.keys(answers), state = {};
    return {
      get: function (id) { return state[id] || null; },
      /** true = right, false = wrong, null = not counted */
      guess: function (id, pick) {
        if (state[id]) return null;
        var ok = answers[id] === pick;
        if (ok) ids.forEach(function (k) { if (state[k] && !state[k].ok) delete state[k]; });
        state[id] = { pick: pick, ok: ok };
        return ok;
      },
      right: function () { return ids.filter(function (k) { return state[k] && state[k].ok; }); },
      nextOpen: function (id) {
        for (var i = 1; i <= ids.length; i++) { var k = ids[(ids.indexOf(id) + i) % ids.length]; if (!state[k]) return k; }
        return null;
      },
      reset: function () { state = {}; }
    };
  }
  var TUBE_ANSWERS = {}, HOME_ANSWERS = {};
  ITEMS.forEach(function (it) { TUBE_ANSWERS[it.id] = fitsTube(it.mm) ? 'fits' : 'nofit'; });
  SPOTS.forEach(function (p) { HOME_ANSWERS[p.id] = p.risk ? 'risk' : 'fine'; });
  /** At least 2 spots with a fall risk and 1 harmless spot judged right */
  function homeDone(right) {
    var risky = right.filter(function (id) { return HOME_ANSWERS[id] === 'risk'; }).length;
    return risky >= 2 && right.length - risky >= 1;
  }

  function mount(host, ctx) {
    var h = KL.ui.h, told = {}, tab = 'tube';
    var T = {
      tube: { game: newGame(TUBE_ANSWERS), at: ITEMS[0].id, choices: [{ id: 'fits', label: q('Lọt ống', 'Fits the tube') }, { id: 'nofit', label: q('Không lọt', 'Does not fit') }] },
      home: { game: newGame(HOME_ANSWERS), at: SPOTS[0].id, choices: [{ id: 'risk', label: q('Dễ ngã', 'Easy to fall') }, { id: 'fine', label: q('Không sao', 'This is fine') }] }
    };
    KL.ui.addStyle('s5-life-stages', '.s5-life .wk-seg{margin:.5rem 0}.s5-life .wk-seg button,.s5-life .wk-btn{min-height:48px;min-width:48px}.s5-life svg{display:block;width:100%;max-width:400px;margin:auto}' +
      '.s5-life button[aria-disabled="true"]:not([aria-pressed="true"]){opacity:.55;cursor:default}.s5-life button.is-ok{border-color:#16a34a;background:#f0fdf4}.s5-life button.is-off{border-color:#d97706;background:#fffbeb}');
    function setBi(node, text) { KL.ui.clear(node); node.appendChild(KL.ui.bi(text)); }
    function button(spec, attrs, label, press) {
      attrs.type = 'button'; attrs.onclick = press;
      var b = h(spec, attrs);
      if (label) setBi(b, label);
      return b;
    }

    /* The buttons are made once and only repainted, so the keyboard focus stays where the child is. */
    var tabs = [['tube', q('1. Ống thử đồ nhỏ', '1. Small-parts tube')], ['home', q('2. Nhà an toàn cho bà', '2. Safe home for Grandma')]].map(function (t) {
      return { id: t[0], el: button('button', { 'data-tab': t[0] }, t[1], function () { tab = t[0]; paint(); }) };
    });
    var items = ITEMS.map(function (it) { return { id: it.id, label: it.label, el: button('button', { 'data-item': it.id }, null, function () { T.tube.at = it.id; paint(); }) }; });
    var spots = SPOTS.map(function (p, i) { return { id: p.id, label: q('Chỗ ' + (i + 1), 'Spot ' + (i + 1)), el: button('button', { 'data-spot': i + 1 }, null, function () { T.home.at = p.id; paint(); }) }; });
    var choices = [0, 1].map(function (i) { return button('button', { 'data-guess': i }, null, function () { choose(T[tab].choices[i].id); }); });
    var picture = h('div', { 'data-role': 'picture', role: 'img' });
    var itemRow = h('div.wk-seg', { 'data-role': 'items', role: 'group' }, items.map(function (x) { return x.el; }));
    var spotRow = h('div.wk-seg', { 'data-role': 'spots', role: 'group' }, spots.map(function (x) { return x.el; }));
    var ask = h('div.wk-readout', { 'data-role': 'ask' });
    var note = h('div.wk-msg', { 'data-role': 'msg', 'aria-live': 'polite' });
    var next = button('button.wk-btn', { 'data-role': 'next' }, null, function () { var t = T[tab]; t.at = t.game.nextOpen(t.at) || t.at; paint(); choices[0].focus(); });
    var again = button('button.wk-btn', { 'data-role': 'again' }, q('Làm lại từ đầu', 'Start again'), function () { var t = T[tab]; t.game.reset(); t.at = tab === 'tube' ? ITEMS[0].id : SPOTS[0].id; paint(); choices[0].focus(); });
    host.appendChild(h('div.s5-life', null, [
      h('div.wk-seg', { 'data-role': 'tabs', role: 'group' }, tabs.map(function (t) { return t.el; })),
      picture, itemRow, spotRow, ask, h('div.wk-seg', { 'data-role': 'choices', role: 'group' }, choices), note, h('div.wk-controls', null, [next, again])
    ]));

    function tell(task) { if (!told[task]) { told[task] = true; ctx.done(task); } }
    function choose(pick) {
      var t = T[tab], ok = t.game.guess(t.at, pick);
      if (ok === null) return;
      if (ok && tab === 'tube') tell(pick === 'fits' ? 'test-small' : 'test-large');
      if (ok && tab === 'home' && homeDone(t.game.right())) tell('fix-home');
      paint();
    }
    function result() {
      if (tab === 'home') return SPOTS.filter(function (p) { return p.id === T.home.at; })[0].why;
      var it = findItem(T.tube.at);
      return fitsTube(it.mm)
        ? q(it.mm + ' mm nhỏ hơn 31,7 mm nên ' + it.name.vi + ' lọt ống. Em nhỏ dễ bị hóc: cất xa tầm tay em.', it.mm + ' mm is less than 31.7 mm, so the ' + it.name.en + ' fits. A small child could choke: keep it out of reach.')
        : q(it.mm + ' mm lớn hơn 31,7 mm nên ' + it.name.vi + ' không lọt. Không lọt chưa có nghĩa là an toàn: người lớn vẫn cần xem mảnh vỡ, dây dài và pin.', it.mm + ' mm is more than 31.7 mm, so the ' + it.name.en + ' does not fit. That alone does not make it safe: an adult still checks for broken bits, long cords and batteries.');
    }
    function repaint(list, t) {
      list.forEach(function (x) {
        var s = t.game.get(x.id), mark = s ? (s.ok ? q(' ✓', ' ✓') : q(' (khoá)', ' (locked)')) : q('', '');
        x.el.setAttribute('aria-pressed', String(t.at === x.id));
        x.el.className = s ? (s.ok ? 'is-ok' : 'is-off') : '';
        setBi(x.el, q(x.label.vi + mark.vi, x.label.en + mark.en));
      });
    }
    function paint() {
      var t = T[tab], s = t.game.get(t.at), home = tab === 'home', it = findItem(T.tube.at), n = SPOTS.map(function (p) { return p.id; }).indexOf(T.home.at);
      tabs.forEach(function (x) { x.el.setAttribute('aria-pressed', String(tab === x.id)); });
      itemRow.hidden = home; spotRow.hidden = !home;
      repaint(items, T.tube); repaint(spots, T.home);
      if (home) {
        var marks = {};
        SPOTS.forEach(function (p) { var g = T.home.game.get(p.id); if (g) marks[p.id] = g.ok ? 'ok' : 'off'; });
        picture.innerHTML = renderHomeScene(marks);
        picture.setAttribute('aria-label', KL.i18n.plain(q('Nhà bà vào buổi tối, có sáu chỗ được đánh số từ 1 đến 6.', 'Grandma’s house in the evening, with six spots numbered 1 to 6.')));
        setBi(ask, q('Chỗ ' + (n + 1) + ': ' + SPOTS[n].see.vi + ' Theo con, chỗ này thế nào?', 'Spot ' + (n + 1) + ': ' + SPOTS[n].see.en + ' What do you think of this spot?'));
      } else {
        picture.innerHTML = renderTubeScene(it.id, Boolean(s));
        picture.setAttribute('aria-label', KL.i18n.plain(q('Ống thử rộng 31,7 mm và ' + it.name.vi + ' rộng ' + it.mm + ' mm.', 'A tube 31.7 mm wide and a ' + it.name.en + ' ' + it.mm + ' mm wide.')));
        setBi(ask, q('Thả ' + it.name.vi + ' rộng ' + it.mm + ' mm vào ống rộng 31,7 mm. Con đoán xem.', 'Drop the ' + it.mm + ' mm ' + it.name.en + ' into the 31.7 mm tube. What is your prediction?'));
      }
      choices.forEach(function (b, i) {
        var c = t.choices[i], mine = Boolean(s && s.pick === c.id);
        setBi(b, c.label);
        b.setAttribute('aria-pressed', String(mine));
        b.setAttribute('aria-disabled', String(Boolean(s)));
        b.className = mine ? (s.ok ? 'is-ok' : 'is-off') : '';
      });
      if (!s) setBi(note, home ? q('Con chọn một ô. Chỉ lần đoán đầu của mỗi chỗ được tính.', 'Pick a box. Only the first prediction of each spot counts.')
        : q('Con chọn một ô. Chỉ lần đoán đầu của mỗi món được tính.', 'Pick a box. Only the first prediction of each item counts.'));
      else {
        var r = result();
        setBi(note, s.ok ? q('Đúng rồi! ' + r.vi, 'Right! ' + r.en) : q('Khác với dự đoán. ' + r.vi + (home ? ' Chỗ này tạm khoá, tới khi con đoán đúng ngay một chỗ khác.' : ' Món này tạm khoá, tới khi con đoán đúng ngay một món khác.'),
          'Not what you predicted. ' + r.en + (home ? ' This spot is locked until you get another spot right at the first try.' : ' This item is locked until you get another item right at the first try.')));
      }
      setBi(next, home ? q('Chỗ tiếp theo', 'Next spot') : q('Món tiếp theo', 'Next item'));
      var open = t.game.nextOpen(t.at);
      next.hidden = !(s && open);
      again.hidden = Boolean(open);
    }
    paint();
  }

  mount.model = {
    TUBE_MM: TUBE_MM, PX_PER_MM: PX_PER_MM, ITEMS: ITEMS, SPOTS: SPOTS, TUBE_ANSWERS: TUBE_ANSWERS, HOME_ANSWERS: HOME_ANSWERS,
    fitsTube: fitsTube, itemWidthPx: itemWidthPx, tubeWidthPx: tubeWidthPx, newGame: newGame, homeDone: homeDone,
    renderTubeScene: renderTubeScene, renderHomeScene: renderHomeScene,
    draw: { rc: rc, ci: ci, el: el, pa: pa, person: person, thing: thing, tube: tube }
  };
  KL.registerWidget('s5-life-stages/family-care', mount);
})(typeof window !== 'undefined' ? window : globalThis);
