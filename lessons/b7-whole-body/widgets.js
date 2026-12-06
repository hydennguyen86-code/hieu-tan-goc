/* [Qoder-dot10] b7-whole-body widgets: "Đội cơ quan của cơ thể" (the organ team).
 * Hai trò trong một widget:
 *   - "Cơ thể khi vận động": chọn Ngồi nghỉ / Đi bộ / Chạy, xem 4 ô Phổi – Tim – Da – Thận thay đổi theo.
 *   - "Ai báo cho ai": xếp 5 mắt xích nhân quả khi chạy (cơ co duỗi → tế bào cơ cần thêm O₂ → máu nhiều CO₂, ít O₂
 *     là kích thích bên trong → phổi thở nhanh và tim đập nhanh (cùng lúc) → da toát mồ hôi, thận giảm nước tiểu).
 *     Ô trống chỉ ghi số; thẻ nằm theo một thứ tự xáo cố định khác đáp án; phản hồi chỉ báo chỗ sai, không nói thẻ kế tiếp.
 *     Chữ của thẻ nằm ở HTML (nút + danh sách đã xếp), khung SVG chỉ vẽ ô số và mũi tên.
 * Nguồn hiện tượng: KHTN 7 KNTT trang in 99, 100, 120, 132 (PDF k7/100, 101, 121, 133). Xem docs/spec-lop7/b7-whole-body.md.
 * Mọi số nhịp thở / nhịp tim / mL nước tiểu là SỐ MINH HOẠ (SGK lớp 7 không cho số); callout model trong lesson.js nói rõ.
 * Pure model (no DOM) for tests: KL.widgets['b7-whole-body/organ-team'].model
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, Arrow = KL.svg.arrow;

  var INK = '#1e293b', MUTED = '#64748b', BLUE = '#2563eb', RED = '#dc2626', ORANGE = '#c2410c',
    TEAL = '#0f766e', PURPLE = '#7c3aed', SKIN = '#fcd9b6', SKINLINE = '#b45309', GREEN = '#15803d', LINE = '#cbd5e1';

  /* ------------------------------------------------------------------ pure model */
  var LEVELS = ['rest', 'walk', 'run'];
  var LEVEL_LABEL = {
    rest: { vi: 'Ngồi nghỉ', en: 'Sitting still' },
    walk: { vi: 'Đi bộ', en: 'Walking' },
    run: { vi: 'Chạy', en: 'Running' }
  };
  /* `down: true` = cơ quan làm ÍT đi khi cơ thể làm việc nhiều hơn (thận giữ nước). */
  var ORGANS = [
    { id: 'lungs', name: { vi: 'Phổi', en: 'Lungs' }, color: BLUE, unit: { vi: 'lần thở mỗi phút', en: 'breaths a minute' },
      value: { rest: 18, walk: 25, run: 40 }, marks: { rest: 1, walk: 2, run: 3 },
      why: {
        rest: { vi: 'Lúc nghỉ, cơ thể cần ít oxygen nên phổi thở chậm và thở nhẹ.', en: 'At rest the body needs little oxygen, so the lungs breathe slowly and lightly.' },
        walk: { vi: 'Đi bộ cần nhiều oxygen hơn lúc ngồi nên phổi thở nhanh hơn một chút.', en: 'Walking needs more oxygen than sitting, so the lungs breathe a little faster.' },
        run: { vi: 'Tế bào cơ cần rất nhiều oxygen và thải nhiều carbon dioxide, nên phổi thở NHANH và SÂU hơn.', en: 'Muscle cells need a lot of oxygen and release much carbon dioxide, so the lungs breathe FASTER and DEEPER.' }
      } },
    { id: 'heart', name: { vi: 'Tim', en: 'Heart' }, color: RED, unit: { vi: 'nhịp mỗi phút', en: 'beats a minute' },
      value: { rest: 80, walk: 110, run: 160 }, marks: { rest: 1, walk: 2, run: 3 },
      why: {
        rest: { vi: 'Lúc nghỉ, máu chảy chậm cũng đủ nuôi các tế bào.', en: 'At rest, slow blood flow is enough for the cells.' },
        walk: { vi: 'Tim đập nhanh hơn lúc nghỉ một chút để máu tới chân nhiều hơn.', en: 'The heart beats a bit faster than at rest so more blood reaches the legs.' },
        run: { vi: 'Máu là người đưa thư. Tim đập NHANH hơn để chở oxygen và chất dinh dưỡng tới tế bào cơ kịp, chở carbon dioxide về phổi kịp.', en: 'Blood is the messenger. The heart beats FASTER so oxygen and food reach the muscle cells in time and carbon dioxide gets back to the lungs in time.' }
      } },
    { id: 'skin', name: { vi: 'Da', en: 'Skin' }, color: ORANGE, unit: { vi: 'giọt mồ hôi mỗi phút', en: 'sweat drops a minute' },
      value: { rest: 0, walk: 6, run: 14 }, marks: { rest: 0, walk: 3, run: 6 },
      why: {
        rest: { vi: 'Lúc nghỉ, cơ thể ít sinh nhiệt nên da gần như không toát mồ hôi.', en: 'At rest the body makes little heat, so the skin barely sweats.' },
        walk: { vi: 'Đi bộ sinh nhiệt nên da bắt đầu thấm mồ hôi.', en: 'Walking makes heat, so the skin starts to feel damp.' },
        run: { vi: 'Da toát mồ hôi; mồ hôi bay hơi mang nhiệt ra ngoài nên người đỡ nóng. Đây là việc QUAN TRỌNG, không phải đổ nước thừa.', en: 'The skin sweats, and the sweat evaporating carries heat away so the body cools. This is important work, not dumping spare water.' }
      } },
    { id: 'kidney', name: { vi: 'Thận', en: 'Kidneys' }, color: PURPLE, unit: { vi: 'mL nước tiểu mỗi giờ', en: 'mL of urine an hour' },
      value: { rest: 40, walk: 24, run: 8 }, marks: { rest: 5, walk: 3, run: 1 }, cupMl: 8, down: true,
      why: {
        rest: { vi: 'Lúc nghỉ, nước uống vào còn dư nên thận lọc ra nhiều nước tiểu hơn.', en: 'At rest there is spare water, so the kidneys make more urine.' },
        walk: { vi: 'Đi bộ bắt đầu thấm mồ hôi nên lượng nước tiểu giảm bớt.', en: 'Walking starts the sweat, so urine drops a little.' },
        run: { vi: 'Nước mất nhiều qua mồ hôi nên cơ thể giữ nước lại: thận lọc ÍT nước tiểu hơn, nước tiểu ít và sẫm màu hơn.', en: 'Much water leaves with sweat, so the body keeps water in: the kidneys filter LESS urine, which becomes small in amount and darker.' }
      } }
  ];

  /* the chain, in cause -> effect order. Lungs and heart answer AT THE SAME TIME, so they share one card. */
  var STEPS = [
    { id: 'cell', short: { vi: 'Cơ co duỗi', en: 'Muscles work' },
      text: { vi: 'Cơ chân co duỗi liên tục khi con chạy.', en: 'The leg muscles keep contracting as you run.' } },
    { id: 'need', short: { vi: 'Tế bào cơ cần thêm O₂', en: 'Muscle cells need more O₂' },
      text: { vi: 'Tế bào cơ cần thêm oxygen, thải thêm carbon dioxide và nhiệt.', en: 'Muscle cells need more oxygen and give off more carbon dioxide and heat.' } },
    { id: 'blood', short: { vi: 'Máu nhiều CO₂, ít O₂', en: 'Blood: more CO₂, less O₂' },
      text: { vi: 'Máu có nhiều carbon dioxide, ít oxygen hơn: đó là kích thích từ bên trong cơ thể.', en: 'The blood holds more carbon dioxide and less oxygen: a stimulus from inside the body.' } },
    { id: 'answer', short: { vi: 'Phổi thở nhanh, tim đập nhanh', en: 'Faster breathing and heartbeat' },
      text: { vi: 'Phổi thở nhanh, sâu hơn và tim đập nhanh hơn, cùng lúc, để đưa thêm oxygen tới cơ và đưa carbon dioxide ra.', en: 'The lungs breathe faster and deeper and the heart beats faster, together, to bring more oxygen to the muscles and send carbon dioxide out.' } },
    { id: 'cool', short: { vi: 'Da ra mồ hôi, thận giảm nước tiểu', en: 'Skin sweats, kidneys make less urine' },
      text: { vi: 'Da toát mồ hôi để hạ nhiệt; mất nước qua mồ hôi nên thận giảm tạo nước tiểu để giữ nước.', en: 'The skin sweats to lose heat; with water lost as sweat, the kidneys make less urine to save water.' } }
  ];
  /* the card row: a fixed order that is NOT the answer (and not the answer reversed) */
  var POOL = ['blood', 'cool', 'cell', 'answer', 'need'];

  function pick(v, list, def) { return list.indexOf(v) >= 0 ? v : def; }
  function organ(id) { for (var i = 0; i < ORGANS.length; i++) if (ORGANS[i].id === id) return ORGANS[i]; return null; }
  function stepOf(id) { for (var i = 0; i < STEPS.length; i++) if (STEPS[i].id === id) return STEPS[i]; return null; }

  var model = {
    LEVELS: LEVELS.slice(), LEVEL_LABEL: LEVEL_LABEL, ORGANS: ORGANS, STEPS: STEPS,
    /** the card buttons, in a fixed order different from the answer */
    pool: function () { return POOL.slice(); },
    norm: function (st) { st = st || {}; return { level: pick(st.level, LEVELS, 'rest'), step: pick(st.step, ['grow', 'chain'], 'grow') }; },
    /* --- the four numbers (illustrative) --- */
    valueOf: function (level, id) { var o = organ(id); return o ? o.value[pick(level, LEVELS, 'rest')] : 0; },
    marksOf: function (level, id) { var o = organ(id); return o ? o.marks[pick(level, LEVELS, 'rest')] : 0; },
    breaths: function (l) { return this.valueOf(l, 'lungs'); },
    heart: function (l) { return this.valueOf(l, 'heart'); },
    sweatDrops: function (l) { return this.valueOf(l, 'skin'); },
    urine: function (l) { return this.valueOf(l, 'kidney'); },
    cups: function (l) { return this.marksOf(l, 'kidney'); },
    cupMl: function () { return organ('kidney').cupMl; },
    /* sweat drops actually drawn on the child (the tile shows marks instead) */
    drawnDrops: function (l) { return Math.min(model.sweatDrops(l), 10); },
    heat: function (l) { return { rest: 0, walk: 2, run: 5 }[pick(l, LEVELS, 'rest')]; },
    rising: function (level, id) { var o = organ(id); return o ? !o.down : false; },
    changedFromRest: function (level) {
      level = pick(level, LEVELS, 'rest'); if (level === 'rest') return 0;
      var n = 0; ORGANS.forEach(function (o) { if (o.value[level] !== o.value.rest) n++; }); return n;
    },
    why: function (level, id) { var o = organ(id); return o ? o.why[pick(level, LEVELS, 'rest')] : null; },
    levelLabel: function (l) { return LEVEL_LABEL[pick(l, LEVELS, 'rest')]; },
    /* --- the chain game: feedback names only the place that is wrong, never the card that belongs there --- */
    checkOrder: function (ids) {
      ids = Array.isArray(ids) ? ids : [];
      for (var i = 0; i < ids.length; i++) {
        if (ids[i] !== STEPS[i].id) {
          return { ok: false, wrongIndex: i, accepted: i,
            text: { vi: 'Ô số ' + (i + 1) + ' chưa đúng. Hỏi: thẻ này cần chuyện gì xảy ra trước nó?',
              en: 'Box ' + (i + 1) + ' is not right yet. Ask: what has to happen before this card?' } };
        }
      }
      if (ids.length < STEPS.length) {
        return { ok: false, wrongIndex: ids.length, accepted: ids.length,
          text: { vi: 'Đúng ' + ids.length + '/' + STEPS.length + ' mắt xích đầu.',
            en: 'The first ' + ids.length + '/' + STEPS.length + ' links are right.' } };
      }
      return { ok: true, wrongIndex: -1, accepted: STEPS.length,
        text: { vi: 'Đủ ' + STEPS.length + ' mắt xích: cơ làm việc, tế bào cơ cần thêm oxygen, máu đổi, phổi và tim cùng đáp lại, rồi da và thận giữ cân bằng.',
          en: 'All ' + STEPS.length + ' links: the muscles work, the muscle cells need more oxygen, the blood changes, lungs and heart answer together, then skin and kidneys keep the balance.' } };
    },
    stepAt: function (i) { return STEPS[i] || null; },
    draw: {}
  };

  /* ------------------------------------------------------------------ drawings (640-wide frames) */
  function at(x, y, s, inner) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + inner + '</g>'; }

  /** a child: pose 'rest' (sitting on a stool), 'walk', 'run' */
  model.draw.person = function (x, y, s, pose) {
    var lean = pose === 'run' ? -12 : pose === 'walk' ? -4 : 0;
    var head = '<circle cx="' + lean * 0.4 + '" cy="-58" r="15" fill="' + SKIN + '" stroke="' + SKINLINE + '" stroke-width="3"/>';
    var body = '<path d="M' + lean * 0.4 + ',-44 L0,4" stroke="' + BLUE + '" stroke-width="13" stroke-linecap="round"/>';
    var arms, legs;
    if (pose === 'rest') {
      arms = '<path d="M-2,-32 L18,-18 M2,-32 L22,-14" stroke="' + SKINLINE + '" stroke-width="8" stroke-linecap="round" fill="none"/>';
      legs = '<path d="M0,4 L24,6 L26,30" stroke="' + INK + '" stroke-width="10" stroke-linecap="round" fill="none"/>';
    } else if (pose === 'walk') {
      arms = '<path d="M-1,-30 L-18,-14 M1,-30 L18,-20" stroke="' + SKINLINE + '" stroke-width="8" stroke-linecap="round" fill="none"/>';
      legs = '<path d="M0,4 L-14,34 M0,4 L16,32" stroke="' + INK + '" stroke-width="10" stroke-linecap="round" fill="none"/>';
    } else {
      arms = '<path d="M-1,-32 L-22,-24 M1,-30 L22,-38" stroke="' + SKINLINE + '" stroke-width="8" stroke-linecap="round" fill="none"/>';
      legs = '<path d="M0,4 L-20,22 L-30,12 M0,4 L20,20 L30,28" stroke="' + INK + '" stroke-width="10" stroke-linecap="round" fill="none"/>';
    }
    var seat = pose === 'rest' ? '<path d="M-6,4 L30,4 L30,28" stroke="' + MUTED + '" stroke-width="6" fill="none" stroke-linecap="round"/>' : '';
    var ground = pose === 'rest' ? '' : '<path d="M-46,36 L46,36" stroke="' + LINE + '" stroke-width="4" stroke-linecap="round"/>';
    return at(x, y, s, ground + seat + body + arms + legs + head);
  };

  /** exactly k heat waves rising from (x, y) */
  model.draw.heat = function (x, y, k) {
    var s = '';
    for (var i = 0; i < k; i++) {
      var dx = (i - (k - 1) / 2) * 24;
      s += '<path d="M' + (x + dx) + ',' + y + ' q-9,-14 0,-26 q9,-12 0,-24" fill="none" stroke="' + ORANGE +
        '" stroke-width="5" stroke-linecap="round" opacity="0.9"/>';
    }
    return s;
  };

  /** exactly k sweat drops spread over a band of width w starting at (x, y) */
  model.draw.dropHeap = function (x, y, w, k) {
    var s = '', cols = 5;
    for (var i = 0; i < k; i++) {
      var r = Math.floor(i / cols), c = i % cols, step = w / cols;
      var px = x + step * (c + 0.5), py = y + r * 22;
      s += '<path d="M' + px + ',' + (py - 8) + ' q7,10 0,15 q-7,-5 0,-15 Z" fill="' + BLUE + '" stroke="#1d4ed8" stroke-width="1.5"/>';
    }
    return s;
  };

  /** lungs at (0,0): k = number of air streams (1..3); each stream is one arrow in (blue) and one out (teal) */
  model.draw.lungs = function (k) {
    var one = '<path d="M0,-22 L0,6 M0,-4 C-9,-4 -22,0 -22,14 C-22,25 -11,27 -3,24 L0,16 M0,-4 C9,-4 22,0 22,14 C22,25 11,27 3,24 L0,16" fill="none" stroke="' + BLUE + '" stroke-width="4"/>';
    var air = '';
    for (var i = 0; i < k; i++) {
      var y = -30 - i * 10;
      air += Arrow(-46, y, -10, y, BLUE, 4);
      air += Arrow(10, y + 5, 46, y + 5, TEAL, 4);
    }
    return at(0, 0, 1, one + air);
  };

  /** heart at (0,0) with k beat rings */
  model.draw.heart = function (k) {
    var shape = '<path d="M0,16 C-19,3 -17,-15 -6,-15 C-2,-15 0,-11 0,-9 C0,-11 2,-15 6,-15 C17,-15 19,3 0,16 Z" fill="' + RED + '"/>';
    var r = '';
    for (var i = 1; i <= k; i++) r += '<circle cx="0" cy="0" r="' + (20 + i * 8) + '" fill="none" stroke="' + RED + '" stroke-width="3" opacity="' + (0.75 - i * 0.16) + '"/>';
    return at(0, 0, 1, r + shape);
  };

  /** skin patch at (0,0) with exactly k drops */
  model.draw.skin = function (k) {
    var base = '<rect x="-26" y="-8" width="52" height="24" rx="8" fill="' + SKIN + '" stroke="' + SKINLINE + '" stroke-width="3"/>' +
      '<circle cx="0" cy="4" r="3.5" fill="' + SKINLINE + '"/>';
    var d = '';
    for (var i = 0; i < k; i++) {
      var a = (i - (k - 1) / 2) * 11, dy = 24 + (i % 3) * 10;
      d += '<path d="M' + a + ',' + dy + ' q5,8 0,12 q-5,-4 0,-12 Z" fill="' + BLUE + '"/>';
    }
    return at(0, 0, 1, base + d);
  };

  /** kidney at (0,0) with exactly k urine cups (each cup = cupMl mL) */
  model.draw.kidney = function (k) {
    var bean = '<path d="M4,-18 C22,-18 25,12 4,18 C-12,18 -14,4 -4,1 C-13,-3 -10,-18 4,-18 Z" fill="' + PURPLE + '" opacity="0.85"/>';
    var c = '';
    for (var i = 0; i < k; i++) {
      var px = 26 + (i % 3) * 20, py = -12 + Math.floor(i / 3) * 20;
      c += '<path d="M' + px + ',' + py + ' L' + (px + 14) + ',' + py + ' L' + (px + 11) + ',' + (py + 14) + ' L' + (px + 3) + ',' + (py + 14) + ' Z" fill="none" stroke="' + PURPLE + '" stroke-width="2.5"/>' +
        '<path d="M' + (px + 3) + ',' + (py + 7) + ' L' + (px + 11) + ',' + (py + 7) + ' L' + (px + 10) + ',' + (py + 13) + ' L' + (px + 4) + ',' + (py + 13) + ' Z" fill="' + PURPLE + '" opacity="0.5"/>';
    }
    return at(0, 0, 1, bean + c);
  };

  var ICON = {
    lungs: model.draw.lungs, heart: model.draw.heart, skin: model.draw.skin, kidney: model.draw.kidney
  };

  /** one organ tile, 150 x 162 at (x, y): icon, name, number, unit */
  function tile(o, x, y, level, active) {
    var s = '<rect x="' + x + '" y="' + y + '" width="150" height="162" rx="18" fill="#ffffff" stroke="' +
      (active ? o.color : LINE) + '" stroke-width="' + (active ? 6 : 2.5) + '"/>';
    s += at(x + 75, y + 40, 0.72, ICON[o.id](model.marksOf(level, o.id)));
    /* name (+ English line in VI+EN mode) above, number below: the English line ends near y+128, the number starts below it */
    s += T(x + 75, y + 92, o.name.vi, o.name.en, { size: 30, weight: 800, fill: INK });
    s += '<text x="' + (x + 75) + '" y="' + (y + 156) + '" text-anchor="middle" font-size="32" font-weight="800" fill="' + o.color + '">' +
      model.valueOf(level, o.id) + '</text>';
    return s;
  }

  /* ------------------------------------------------------------------ the widget */
  function team(host, ctx) {
    var S = KL.svg, h = KL.ui.h, bi = KL.ui.bi;
    var props = ctx.props || {};
    var n = model.norm({ level: props.level, step: props.step });
    var st = { level: props.level === 'rest' ? 'rest' : n.level, step: n.step, picked: [], focus: null, solved: false };

    KL.ui.addStyle('b7-whole-body', '.b7w .wk-btn{min-height:48px}' +
      '.b7w-grid{display:flex;flex-wrap:wrap;gap:.5rem;margin:.5rem 0}' +
      '.b7w-pane[hidden]{display:none}' +
      '.b7w-chips{display:flex;flex-wrap:wrap;gap:.45rem;margin-top:.5rem}' +
      '.b7w-order{margin:.4rem 0 0;padding-left:1.3rem}' +
      '.b7w-order li{margin:.25rem 0}');

    var wrap = h('div.b7w');
    host.appendChild(wrap);

    var modeSeg = h('div.wk-seg', { role: 'group', 'data-role': 'mode' });
    wrap.appendChild(h('div.wk-controls', null, [bi({ vi: 'Chọn trò chơi', en: 'Choose a game' }, 'span', 'wk-label'), modeSeg]));

    /* ---------- GAME 1 ---------- */
    var growPane = h('div.b7w-pane', { 'data-role': 'grow' });
    var gSvg = S.create(640, 360, { alt: { vi: 'Một bạn nhỏ đang vận động, bên cạnh là 4 ô: Phổi, Tim, Da, Thận, mỗi ô có một con số', en: 'A child exercising, beside four tiles: lungs, heart, skin and kidneys, each with a number' } });
    var gG = S.el('g'); gSvg.appendChild(gG);
    var lvlVal = h('div.wk-value', { 'data-role': 'level' });
    var gMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var grid = h('div.wk-controls.b7w-grid', { 'data-role': 'levels' });
    growPane.appendChild(gSvg);
    growPane.appendChild(lvlVal);
    growPane.appendChild(grid);
    growPane.appendChild(gMsg);
    growPane.appendChild(bi({
      vi: 'Các con số là số MINH HOẠ để so sánh lúc nghỉ với lúc chạy, không phải số đo của bạn nào.',
      en: 'The numbers are ILLUSTRATIVE, to compare resting with running; they are not measurements of a real child.'
    }, 'p', 'wk-msg'));
    wrap.appendChild(growPane);

    function growScene() {
      var pose = st.level === 'rest' ? 'rest' : st.level === 'walk' ? 'walk' : 'run';
      var s = '<rect x="0" y="0" width="640" height="360" rx="18" fill="#f8fafc"/>';
      s += T(140, 42, LEVEL_LABEL[st.level].vi, LEVEL_LABEL[st.level].en, { size: 30, weight: 800, fill: MUTED });
      s += model.draw.person(130, 205, 1.85, pose);
      s += model.draw.heat(130, 128, model.heat(st.level));
      var drops = model.drawnDrops(st.level);
      if (drops) s += model.draw.dropHeap(62, 250, 160, drops);
      s += T(140, 316, 'Cơ làm việc', 'Muscles at work', { size: 30, weight: 700, fill: GREEN });
      ORGANS.forEach(function (o, i) {
        var col = i % 2, row = Math.floor(i / 2);
        var x = 250 + col * 195, y = 34 + row * 162;
        s += tile(o, x, y, st.level, st.focus === o.id);
        s += Arrow(216 + col * 26, 200 + row * 30, x - 8, y + 75, st.focus === o.id ? o.color : LINE, 5);
      });
      return s;
    }

    function buttons() {
      KL.ui.clear(grid);
      LEVELS.forEach(function (lv) {
        grid.appendChild(h('button.wk-btn', { type: 'button', 'data-role': 'level-' + lv, 'aria-pressed': String(st.level === lv),
          onclick: function () { st.level = lv; st.focus = null; render(); ctx.done('watch-levels'); } }, bi(LEVEL_LABEL[lv])));
      });
      ORGANS.forEach(function (o) {
        grid.appendChild(h('button.wk-btn', { type: 'button', 'data-role': 'organ-' + o.id, 'aria-pressed': String(st.focus === o.id),
          onclick: function () { st.focus = o.id; render(); if (o.id === 'kidney') ctx.done('kidney-why'); } },
          [bi(o.name), h('span', {}, [' ' + model.valueOf(st.level, o.id)])]));
      });
    }

    function render() {
      gG.innerHTML = growScene();
      lvlVal.innerHTML = '';
      var vi = LEVEL_LABEL[st.level].vi + ' → ' + ORGANS.map(function (o) {
        return o.name.vi + ' ' + model.valueOf(st.level, o.id) + ' ' + o.unit.vi;
      }).join(' · ');
      var en = LEVEL_LABEL[st.level].en + ' → ' + ORGANS.map(function (o) {
        return o.name.en + ' ' + model.valueOf(st.level, o.id) + ' ' + o.unit.en;
      }).join(' · ');
      lvlVal.appendChild(bi({ vi: vi, en: en }));
      var note = st.focus ? model.why(st.level, st.focus) : {
        vi: 'Có ' + model.changedFromRest(st.level) + ' ô đổi so với lúc ngồi nghỉ. Bấm vào một ô để nghe ô đó làm gì.',
        en: model.changedFromRest(st.level) + ' tiles differ from the resting numbers. Tap a tile to hear what it does.' };
      gMsg.innerHTML = ''; gMsg.appendChild(bi(note));
      buttons();
    }

    /* ---------- GAME 2 ---------- */
    var chainPane = h('div.b7w-pane', { 'data-role': 'chain' });
    var cSvg = S.create(640, 170, { alt: { vi: 'Năm ô đánh số 1 đến 5 xếp một hàng. Ô nào đã xếp đúng thẻ thì tô xanh và nối với ô trước bằng mũi tên một chiều; chữ của thẻ hiện trong danh sách bên dưới.', en: 'Five boxes numbered 1 to 5 in a row. A box with the right card turns green and is joined to the box before it by a one-way arrow; the card words appear in the list below.' } });
    var cG = S.el('g'); cSvg.appendChild(cG);
    var cMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'chain-msg' });
    var cVal = h('div.wk-value', { 'data-role': 'chain-count' });
    var chips = h('div.b7w-chips', { 'data-role': 'chain-pool' });
    var orderList = h('ol.b7w-order', { 'data-role': 'chain-list' });
    chainPane.appendChild(cSvg);
    chainPane.appendChild(cVal);
    chainPane.appendChild(chips);
    chainPane.appendChild(cMsg);
    chainPane.appendChild(h('div.wk-controls', null, [
      h('button.wk-btn', { type: 'button', 'data-role': 'chain-undo', onclick: undo }, bi({ vi: 'Bỏ bước vừa chọn', en: 'Undo the last step' })),
      h('button.wk-btn', { type: 'button', 'data-role': 'chain-reset', onclick: resetChain }, bi({ vi: 'Xếp lại từ đầu', en: 'Start over' }))
    ]));
    chainPane.appendChild(orderList);
    wrap.appendChild(chainPane);

    /* five numbered boxes in one row; the card words live in HTML (buttons + the ordered list), never in the frame */
    var SLOT_W = 100, SLOT_GAP = 30;
    function slotXY(i) { return { x: 10 + i * (SLOT_W + SLOT_GAP), y: 30 }; }
    function chainScene() {
      var s = '<rect x="0" y="0" width="640" height="170" rx="18" fill="#f8fafc"/>';
      for (var i = 0; i < STEPS.length; i++) {
        var p = slotXY(i), on = i < st.picked.length;
        s += '<rect x="' + p.x + '" y="' + p.y + '" width="' + SLOT_W + '" height="110" rx="16" fill="' + (on ? GREEN : '#ffffff') +
          '" stroke="' + (on ? GREEN : LINE) + '" stroke-width="' + (on ? 5 : 2.5) + '"' + (on ? '' : ' stroke-dasharray="9 7"') + '/>';
        s += '<text x="' + (p.x + SLOT_W / 2) + '" y="' + (p.y + 72) + '" text-anchor="middle" font-size="44" font-weight="800" fill="' + (on ? '#ffffff' : '#94a3b8') + '">' + (i + 1) + '</text>';
        if (on && i + 1 < st.picked.length) {
          var q = slotXY(i + 1);
          s += Arrow(p.x + SLOT_W + 3, p.y + 55, q.x - 4, q.y + 55, GREEN, 5);
        }
      }
      return s;
    }
    function drawList() {
      KL.ui.clear(orderList);
      st.picked.forEach(function (id) {
        var sp = stepOf(id); if (!sp) return;
        orderList.appendChild(h('li', {}, [bi(sp.text)]));
      });
    }
    function drawChips() {
      KL.ui.clear(chips);
      var left = model.pool().filter(function (id) { return st.picked.indexOf(id) < 0; });
      if (!left.length) { chips.appendChild(bi({ vi: 'Đã xếp xong cả ' + STEPS.length + ' thẻ.', en: 'All ' + STEPS.length + ' cards are placed.' }, 'span', 'wk-label')); return; }
      left.forEach(function (id) {
        var sp = stepOf(id);
        chips.appendChild(h('button.wk-btn', { type: 'button', 'data-role': 'card-' + sp.id, onclick: function () { pick2(sp.id); } }, bi(sp.short)));
      });
    }
    function say(node, b) { node.innerHTML = ''; node.appendChild(bi(b)); }
    function pick2(id) {
      var want = STEPS[st.picked.length];
      if (!want) return;
      if (id !== want.id) {
        say(cMsg, { vi: 'Ô số ' + (st.picked.length + 1) + ' chưa phải thẻ đó. Hỏi: “Chuyện gì vừa xảy ra, nó gây ra điều gì tiếp?”',
          en: 'Box ' + (st.picked.length + 1) + ' is not that card yet. Ask: “What just happened, and what does it cause next?”' });
        return;
      }
      st.picked.push(id);
      var chk = model.checkOrder(st.picked);
      say(cMsg, chk.text);
      if (chk.ok) { st.solved = true; ctx.done('chain'); }
      refresh();
    }
    function undo() { if (st.picked.length) { st.picked.pop(); st.solved = false; refresh(); } }
    function resetChain() { st.picked = []; st.solved = false; say(cMsg, intro()); refresh(); }
    function intro() {
      return { vi: 'Bấm ' + STEPS.length + ' thẻ theo thứ tự nguyên nhân → kết quả khi con chạy. Mỗi thẻ đúng tô xanh một ô và nối thêm một mũi tên.',
        en: 'Tap the ' + STEPS.length + ' cards in cause → effect order for a run. Each right card fills one box and adds one more arrow.' };
    }
    function refresh() {
      cG.innerHTML = chainScene();
      cVal.innerHTML = '';
      cVal.appendChild(bi({ vi: 'Đã xếp: ' + st.picked.length + '/' + STEPS.length + ' mắt xích', en: 'Placed: ' + st.picked.length + '/' + STEPS.length + ' links' }));
      drawChips(); drawList();
    }

    render();
    say(cMsg, intro());
    refresh();
    function show() { growPane.hidden = st.step !== 'grow'; chainPane.hidden = st.step !== 'chain'; }
    modeSeg.appendChild(h('button', { type: 'button', 'data-value': 'grow', 'aria-pressed': String(st.step === 'grow'),
      onclick: function () { st.step = 'grow'; modeButtons(); show(); } }, bi({ vi: 'Cơ thể khi vận động', en: 'Body in action' })));
    modeSeg.appendChild(h('button', { type: 'button', 'data-value': 'chain', 'aria-pressed': String(st.step === 'chain'),
      onclick: function () { st.step = 'chain'; modeButtons(); show(); } }, bi({ vi: 'Ai báo cho ai', en: 'Who tells whom' })));
    function modeButtons() {
      var b = modeSeg.querySelectorAll('button');
      for (var i = 0; i < b.length; i++) b[i].setAttribute('aria-pressed', String(b[i].getAttribute('data-value') === st.step));
    }
    show();
    return { destroy: function () {} };
  }
  team.model = model;

  KL.registerWidget('b7-whole-body/organ-team', team);
})(typeof window !== 'undefined' ? window : globalThis);
