/* [Claude] s3-harmful widgets (TNXH 3 · Bài 24, Chất và hoạt động có hại cho cơ quan thần kinh): "s3-harmful/shield".
 * "Chiếc khiên chọn thói quen": six picture cards (ngủ sớm đủ giấc, chơi điện tử suốt tối, uống nước lọc,
 * uống nước tăng lực, đọc sách và chơi thể thao, ngồi gần khói thuốc) and two baskets:
 * "Giúp thần kinh khoẻ" and "Có hại, cần tránh". The child taps a card, then a basket (tap-then-tap, no dragging).
 * Right: the card moves into the basket and a short reason shows. Wrong: a gentle hint, the card stays to try again.
 * Tasks ticked by the widget (ctx.done): energy, games, sleep-water (both cards), all (all six cards).
 * Pure model: KL.widgets['s3-harmful/shield'].model (tests/s3-harmful.test.js).
 * The drawings (draw.*) are shared with lesson.js so the lesson pictures and the widget look the same.
 * Pictures show no needles and no way of using anything: only a beer mug, a cigarette and an unknown packet, crossed out.
 * Draft text by Gemini (gemini-4-bai.md, s3-harmful), fixed per RA-SOAT-claude.md. All text and drawings are original.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;
  var INK = '#1e293b', SKIN = '#fcd9b6', LINE = '#9a3412', HAIR = '#3f2a1d';

  function q(vi, en) { return { vi: vi, en: en }; }

  /* ---------- pure model ---------- */
  var ITEMS = [
    { id: 'sleep', basket: 'good', label: q('Ngủ sớm đủ giấc', 'Sleep early'),
      right: q('Đúng rồi. Ngủ đủ giấc giúp não được nghỉ.', 'Yes. Enough sleep lets your brain rest.'),
      hint: q('Ngủ sớm rất tốt cho cơ thể con. Con xếp vào giỏ “Giúp thần kinh khoẻ”.', 'Sleeping early is very good for you. Put it in “Keeps nerves healthy”.') },
    { id: 'games', basket: 'bad', label: q('Chơi điện tử suốt tối', 'Video games all evening'),
      right: q('Đúng rồi. Chơi điện tử quá lâu làm não mệt và dễ thức khuya.', 'Yes. Gaming too long tires the brain and keeps you up late.'),
      hint: q('Ngồi trước màn hình quá lâu không tốt cho thần kinh. Con xếp vào giỏ cần tránh.', 'Too long in front of a screen is bad for your nerves. Put it in the avoid basket.') },
    { id: 'water', basket: 'good', label: q('Uống nước lọc', 'Drink plain water'),
      right: q('Đúng rồi. Nước lọc giúp não bộ luôn tươi tỉnh.', 'Yes. Plain water keeps your brain fresh.'),
      hint: q('Nước lọc rất tốt cho cơ thể con. Con xếp vào giỏ “Giúp thần kinh khoẻ”.', 'Plain water is very good for you. Put it in “Keeps nerves healthy”.') },
    { id: 'energy', basket: 'bad', label: q('Uống nước tăng lực', 'Energy drink'),
      right: q('Đúng rồi. Nước tăng lực và cà phê không hợp với trẻ em.', 'Yes. Energy drinks and coffee are not for children.'),
      hint: q('Nước tăng lực dễ làm trẻ em khó ngủ và hồi hộp. Con đặt vào giỏ cần tránh.', 'Energy drinks can make kids jittery and unable to sleep. Put it in the avoid basket.') },
    { id: 'readsport', basket: 'good', label: q('Đọc sách, chơi thể thao', 'Read and play sports'),
      right: q('Đúng rồi. Đọc sách vừa phải và vận động giúp con vui, ngủ ngon.', 'Yes. Some reading and exercise make you happy and help you sleep.'),
      hint: q('Đọc sách và chơi thể thao rất tốt. Con xếp vào giỏ “Giúp thần kinh khoẻ”.', 'Reading and sports are very good. Put it in “Keeps nerves healthy”.') },
    { id: 'smoke', basket: 'bad', label: q('Ngồi gần khói thuốc', 'Sitting near smoke'),
      right: q('Đúng rồi. Hít khói thuốc lá có hại cho thần kinh và phổi.', 'Yes. Breathing cigarette smoke harms your nerves and lungs.'),
      hint: q('Khói thuốc bay vào người khi con thở. Con xếp vào giỏ cần tránh.', 'Smoke gets into your body when you breathe. Put it in the avoid basket.') }
  ];
  var BY = {};
  ITEMS.forEach(function (it) { BY[it.id] = it; });

  var TASK_ITEMS = { energy: ['energy'], games: ['games'], 'sleep-water': ['sleep', 'water'], all: ITEMS.map(function (it) { return it.id; }) };

  var model = {
    ITEMS: ITEMS,
    BASKETS: ['good', 'bad'],
    BASKET_LABEL: { good: q('Giúp thần kinh khoẻ', 'Keeps nerves healthy'), bad: q('Có hại, cần tránh', 'Harmful, avoid it') },
    /** explore task id -> the cards that must all be in their right basket */
    TASK_ITEMS: TASK_ITEMS,
    TASKS: Object.keys(TASK_ITEMS),
    /** 'good' | 'bad' (null for an unknown id) */
    basketOf: function (id) { return BY[id] ? BY[id].basket : null; },
    /** true only for the one right basket */
    check: function (id, basket) { return !!BY[id] && model.BASKETS.indexOf(basket) >= 0 && BY[id].basket === basket; },
    rightOf: function (id) { return BY[id] ? BY[id].right : null; },
    hintOf: function (id) { return BY[id] ? BY[id].hint : null; },
    /** placed: { id: basket } (only right placements are kept) -> the task ids now complete, in TASKS order */
    tasksDone: function (placed) {
      placed = placed || {};
      return model.TASKS.filter(function (t) {
        return TASK_ITEMS[t].every(function (id) { return model.check(id, placed[id]); });
      });
    }
  };

  /* ---------- drawing kit (strings). Things are centred on (0,0), about 120 × 90 at scale 1 ---------- */
  function g(x, y, s, inner, cls) { return '<g' + (cls ? ' class="' + cls + '"' : '') + ' transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')">' + inner + '</g>'; }

  /** a child, head centre (0,-4), body down to y 60. mood: happy | yawn | sad | no | awake */
  function kid(mood, shirt) {
    var face;
    if (mood === 'yawn') face = '<path d="M-12,-8 q4,3 8,0 M4,-8 q4,3 8,0" stroke="' + INK + '" stroke-width="2.5" fill="none" stroke-linecap="round"/><ellipse cx="0" cy="8" rx="6" ry="8" fill="#7f1d1d"/>';
    else if (mood === 'sad') face = '<circle cx="-8" cy="-7" r="3" fill="' + INK + '"/><circle cx="8" cy="-7" r="3" fill="' + INK + '"/><path d="M-8,10 Q0,3 8,10" stroke="' + INK + '" stroke-width="2.5" fill="none" stroke-linecap="round"/>';
    else if (mood === 'no') face = '<circle cx="-8" cy="-7" r="3" fill="' + INK + '"/><circle cx="8" cy="-7" r="3" fill="' + INK + '"/><path d="M-7,8 L7,8" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M-34,-16 q-8,12 0,24 M-42,-20 q-10,16 0,32 M34,-16 q8,12 0,24 M42,-20 q10,16 0,32" stroke="#64748b" stroke-width="2.5" fill="none" stroke-linecap="round"/>';
    else if (mood === 'awake') face = '<circle cx="-8" cy="-7" r="4" fill="#fff" stroke="' + INK + '" stroke-width="2"/><circle cx="8" cy="-7" r="4" fill="#fff" stroke="' + INK + '" stroke-width="2"/><circle cx="-8" cy="-7" r="1.8" fill="' + INK + '"/><circle cx="8" cy="-7" r="1.8" fill="' + INK + '"/><path d="M-6,9 L6,9" stroke="' + INK + '" stroke-width="2.5" stroke-linecap="round"/>';
    else face = '<circle cx="-8" cy="-7" r="3" fill="' + INK + '"/><circle cx="8" cy="-7" r="3" fill="' + INK + '"/><path d="M-9,5 Q0,14 9,5" stroke="' + INK + '" stroke-width="2.5" fill="none" stroke-linecap="round"/>';
    return '<path d="M-22,60 Q-22,22 0,22 Q22,22 22,60 Z" fill="' + (shirt || '#60a5fa') + '" stroke="' + INK + '" stroke-width="3"/>' +
      '<circle cx="0" cy="-4" r="24" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="3"/>' +
      '<path d="M-24,-8 Q-24,-30 0,-30 Q24,-30 24,-8 Q14,-20 0,-20 Q-12,-20 -24,-8 Z" fill="' + HAIR + '"/>' + face;
  }
  /** a grown-up: taller body, short grey-brown hair */
  function adult(shirt, smile) {
    return '<path d="M-28,80 Q-28,28 0,28 Q28,28 28,80 Z" fill="' + (shirt || '#a78bfa') + '" stroke="' + INK + '" stroke-width="3"/>' +
      '<circle cx="0" cy="0" r="24" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="3"/>' +
      '<path d="M-24,-4 Q-26,-28 0,-27 Q26,-28 24,-4 Q20,-18 0,-17 Q-20,-18 -24,-4 Z" fill="#57534e"/>' +
      '<circle cx="-8" cy="-2" r="3" fill="' + INK + '"/><circle cx="8" cy="-2" r="3" fill="' + INK + '"/>' +
      (smile === false ? '<path d="M-7,11 L7,11" stroke="' + INK + '" stroke-width="2.5" stroke-linecap="round"/>' : '<path d="M-9,9 Q0,17 9,9" stroke="' + INK + '" stroke-width="2.5" fill="none" stroke-linecap="round"/>');
  }
  function waterGlass() {
    return '<path d="M-18.5,-10 L18.5,-10 L16,34 L-16,34 Z" fill="#7dd3fc"/>' +
      '<path d="M-20,-34 L20,-34 L16,34 L-16,34 Z" fill="none" stroke="#0369a1" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M-10,0 L-8,24" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>';
  }
  function milk() {
    return '<path d="M-18,-20 L-10,-38 L10,-38 L18,-20 L18,38 L-18,38 Z" fill="#fff" stroke="#475569" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M-18,-20 L18,-20" stroke="#475569" stroke-width="3"/><rect x="-16.5" y="2" width="33" height="20" fill="#93c5fd"/>' +
      '<path d="M0,-12 q-7,9 0,13 q7,-4 0,-13 Z" fill="#60a5fa"/>';
  }
  function coffee() {
    return '<path d="M-14,-26 q-6,-8 0,-15 q6,-7 0,-14 M2,-26 q-6,-8 0,-15 q6,-7 0,-14" stroke="#94a3b8" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '<path d="M14,-4 q18,0 18,12 q0,12 -18,12" fill="none" stroke="#57534e" stroke-width="5"/>' +
      '<rect x="-26" y="-18" width="42" height="50" rx="7" fill="#f5f5f4" stroke="#57534e" stroke-width="3"/>' +
      '<ellipse cx="-5" cy="-12" rx="17" ry="4" fill="#78350f"/>';
  }
  function energyCan() {
    return '<rect x="-14" y="-42" width="28" height="7" rx="2" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/>' +
      '<rect x="-18" y="-37" width="36" height="76" rx="7" fill="#f97316" stroke="#9a3412" stroke-width="3"/>' +
      '<path d="M4,-24 L-10,4 L0,4 L-4,26 L12,-6 L2,-6 Z" fill="#fde047" stroke="#a16207" stroke-width="2" stroke-linejoin="round"/>';
  }
  function beer() {
    return '<path d="M14,-10 q20,0 20,15 q0,15 -20,15" fill="none" stroke="#a16207" stroke-width="5"/>' +
      '<rect x="-26" y="-22" width="42" height="58" rx="6" fill="#fcd34d" stroke="#a16207" stroke-width="3"/>' +
      '<circle cx="-12" cy="10" r="2.5" fill="#fff" opacity=".8"/><circle cx="2" cy="20" r="2" fill="#fff" opacity=".8"/><circle cx="-4" cy="0" r="2" fill="#fff" opacity=".8"/>' +
      '<path d="M-30,-18 q-2,-14 12,-12 q4,-10 14,-4 q10,-8 16,4 q10,0 6,12 Z" fill="#fff" stroke="#a16207" stroke-width="2.5" stroke-linejoin="round"/>';
  }
  function cigarette() {
    return '<g transform="rotate(-10)"><rect x="-40" y="-6" width="66" height="12" rx="3" fill="#fff" stroke="#64748b" stroke-width="2.5"/>' +
      '<rect x="-40" y="-6" width="20" height="12" rx="3" fill="#fdba74" stroke="#64748b" stroke-width="2.5"/><rect x="24" y="-5" width="6" height="10" fill="#ef4444"/></g>' +
      '<path d="M32,-16 q-10,-12 0,-22 q10,-10 0,-20 M42,-14 q-8,-10 2,-20" stroke="#94a3b8" stroke-width="4" fill="none" stroke-linecap="round"/>';
  }
  function packet() {
    return '<path d="M-26,-30 L26,-30 L24,36 L-24,36 Z" fill="#ddd6fe" stroke="#6d28d9" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M-26,-20 L26,-20" stroke="#6d28d9" stroke-width="3"/>' +
      '<text x="0" y="24" text-anchor="middle" font-size="40" font-weight="800" fill="#6d28d9">?</text>';
  }
  function moon(x, y, r) {
    return '<path d="M' + x + ',' + (y - r) + ' A' + r + ',' + r + ' 0 1,0 ' + (x + r * 0.9) + ',' + (y + r * 0.45) + ' A' + (r * 0.8) + ',' + (r * 0.8) + ' 0 1,1 ' + x + ',' + (y - r) + ' Z" fill="#fde68a" stroke="#ca8a04" stroke-width="2"/>';
  }
  function bed(mood) {
    return '<rect x="-60" y="8" width="120" height="20" rx="4" fill="#a16207" stroke="#78350f" stroke-width="2.5"/>' +
      '<path d="M-56,28 v10 M56,28 v10" stroke="#78350f" stroke-width="5" stroke-linecap="round"/>' +
      '<rect x="-62" y="-20" width="10" height="48" rx="3" fill="#a16207" stroke="#78350f" stroke-width="2.5"/>' +
      '<ellipse cx="-36" cy="2" rx="17" ry="8" fill="#fff" stroke="#94a3b8" stroke-width="2"/>' +
      g(-34, -6, 0.5, '<circle cx="0" cy="-4" r="24" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="5"/><path d="M-24,-8 Q-24,-30 0,-30 Q24,-30 24,-8 Q14,-20 0,-20 Q-12,-20 -24,-8 Z" fill="' + HAIR + '"/>' +
        (mood === 'awake' ? '<circle cx="-8" cy="-6" r="5" fill="#fff" stroke="' + INK + '" stroke-width="3"/><circle cx="8" cy="-6" r="5" fill="#fff" stroke="' + INK + '" stroke-width="3"/><circle cx="-8" cy="-6" r="2.4" fill="' + INK + '"/><circle cx="8" cy="-6" r="2.4" fill="' + INK + '"/>'
          : '<path d="M-14,-6 q6,5 12,0 M2,-6 q6,5 12,0" stroke="' + INK + '" stroke-width="3.5" fill="none" stroke-linecap="round"/>')) +
      '<path d="M-22,-4 Q20,-18 60,-4 L60,10 L-22,10 Z" fill="#93c5fd" stroke="#1d4ed8" stroke-width="3" stroke-linejoin="round"/>';
  }
  function sleepIcon() {
    return bed('sleep') + moon(40, -34, 12) +
      '<path d="M0,-40 h12 l-12,14 h12 M16,-52 h9 l-9,10 h9" stroke="#6366f1" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function gamepad() {
    return '<path d="M-46,-14 Q-46,-26 -32,-26 L32,-26 Q46,-26 46,-14 L52,18 Q54,32 40,30 L26,14 L-26,14 L-40,30 Q-54,32 -52,18 Z" fill="#475569" stroke="#1e293b" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M-30,-14 v18 M-39,-5 h18" stroke="#e2e8f0" stroke-width="5" stroke-linecap="round"/>' +
      '<circle cx="26" cy="-10" r="5" fill="#f87171"/><circle cx="36" cy="0" r="5" fill="#60a5fa"/>';
  }
  function gamesIcon() { return g(0, 10, 0.9, gamepad()) + moon(44, -32, 11); }
  function bookBall() {
    return '<path d="M-58,-16 Q-40,-24 -22,-16 L-22,26 Q-40,18 -58,26 Z M-22,-16 Q-4,-24 14,-16 L14,26 Q-4,18 -22,26 Z" fill="#fff" stroke="#1d4ed8" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M-52,-6 h22 M-52,4 h22 M-14,-6 h22 M-14,4 h22" stroke="#93c5fd" stroke-width="2.5"/>' +
      '<circle cx="38" cy="12" r="20" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' +
      '<path d="M38,4 L45.6,9.5 L42.7,18.5 L33.3,18.5 L30.4,9.5 Z" fill="' + INK + '"/>';
  }
  /** cigarette on an ash tray at the left, smoke drifting right to a child's face */
  function smokeIcon() {
    return '<ellipse cx="-34" cy="26" rx="22" ry="6" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/>' + g(-34, 18, 0.55, cigarette()) +
      '<path d="M-14,0 q14,-14 28,-4 q12,8 22,-2" stroke="#94a3b8" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      g(38, 4, 0.6, kid('sad', '#fca5a5'));
  }
  /** analogue clock face; hands drawn with KL.svg.onCircle (degrees clockwise from 12) */
  function clock(h, m, r) {
    r = r || 26;
    var hp = S.onCircle(0, 0, r * 0.5, (h % 12) * 30 + m * 0.5), mp = S.onCircle(0, 0, r * 0.78, m * 6), ticks = '';
    for (var k = 0; k < 12; k++) { var a = S.onCircle(0, 0, r * 0.86, k * 30), b = S.onCircle(0, 0, r * 0.98, k * 30); ticks += 'M' + a.x + ',' + a.y + ' L' + b.x + ',' + b.y + ' '; }
    return '<g class="clock" data-time="' + h + ':' + (m < 10 ? '0' : '') + m + '"><circle r="' + r + '" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' +
      '<path d="' + ticks + '" stroke="' + INK + '" stroke-width="2"/>' +
      '<path d="M0,0 L' + hp.x + ',' + hp.y + '" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M0,0 L' + mp.x + ',' + mp.y + '" stroke="#dc2626" stroke-width="2.5" stroke-linecap="round"/><circle r="3" fill="' + INK + '"/></g>';
  }
  function tablet(glow) {
    return '<rect x="-34" y="-46" width="68" height="92" rx="8" fill="#1e293b"/><rect x="-28" y="-38" width="56" height="74" rx="3" fill="' + (glow ? '#e0f2fe' : '#bae6fd') + '"/>' +
      '<circle cx="-8" cy="-10" r="8" fill="#f472b6"/><rect x="2" y="2" width="16" height="16" rx="3" fill="#facc15"/>' +
      (glow ? '<path d="M-44,-30 l-10,-6 M-46,0 h-12 M44,-30 l10,-6 M46,0 h12" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>' : '');
  }
  /** soft red "no" ring with a slash, centre (x,y), radius r (class "no-mark": tests count these) */
  function noMark(x, y, r) {
    var d = (r * 0.7).toFixed(1);
    return '<g class="no-mark" opacity=".85"><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="#ef4444" stroke-width="6"/>' +
      '<path d="M' + (x - d) + ',' + (y - d) + ' L' + (x + +d) + ',' + (y + +d) + '" stroke="#ef4444" stroke-width="6" stroke-linecap="round"/></g>';
  }
  /** green tick badge (class "ok-mark") */
  function tick(x, y) {
    return '<g class="ok-mark"><circle cx="' + x + '" cy="' + y + '" r="15" fill="#16a34a"/><path d="M' + (x - 7) + ',' + y + ' l5,6 l10,-12" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>';
  }
  function shield() {
    return '<path d="M0,-42 L36,-30 L32,10 Q24,34 0,44 Q-24,34 -32,10 L-36,-30 Z" fill="#bbf7d0" stroke="#15803d" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M-14,0 l10,12 l20,-24" stroke="#15803d" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  var ICON = { sleep: sleepIcon, games: gamesIcon, water: waterGlass, energy: energyCan, readsport: bookBall, smoke: smokeIcon };
  /** one card picture at (x,y), scale s, wrapped in a group with class "card-<id>" */
  function icon(id, x, y, s) { return g(x, y, s, ICON[id](), 'card-' + id); }

  /* ---------- the widget ---------- */
  var BASKET_BG = {
    good: '<rect width="200" height="110" rx="14" fill="#f0fdf4"/>' + g(30, 32, 0.5, shield()),
    bad: '<rect width="200" height="110" rx="14" fill="#fef2f2"/>' + noMark(30, 30, 18)
  };
  var SLOTS = [[80, 34], [140, 34], [50, 82], [110, 82], [170, 82], [170, 34]];

  function shieldWidget(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi;
    KL.ui.addStyle('s3-harmful', '.hm{display:flex;flex-direction:column;gap:.7rem}' +
      '.hm-baskets{display:grid;grid-template-columns:1fr 1fr;gap:.5rem}' +
      '.hm-basket{display:flex;flex-direction:column;align-items:stretch;gap:.25rem;padding:.3rem;min-height:56px;border:3px solid var(--line);border-radius:14px;background:#fff;cursor:pointer;font-weight:800;font-size:1.05rem;line-height:1.25}' +
      '.hm-basket svg,.hm-card svg{width:100%;height:auto;display:block}' +
      '.hm.picking .hm-basket{border-color:var(--primary)}' +
      '.hm-cards{display:grid;grid-template-columns:repeat(3,1fr);gap:.45rem}' +
      '.hm-card{display:flex;flex-direction:column;align-items:center;gap:.15rem;padding:.25rem;min-height:56px;border:3px solid var(--line);border-radius:12px;background:#fff;cursor:pointer;font-weight:800;font-size:1rem;line-height:1.25}' +
      '.hm-card[aria-pressed="true"]{border-color:var(--primary);background:var(--info-soft)}' +
      '.hm-card[data-placed]{display:none}' +
      '.hm .wk-btn{min-height:52px;font-size:1.05rem}' +
      '.hm-note{display:flex;gap:.5rem;align-items:center;padding:.5rem .6rem;border-radius:12px;background:#fef9c3;font-weight:700}' +
      '.hm-note svg{flex:0 0 44px;width:44px;height:44px}');
    var st = { sel: null, placed: {} };
    var wrap = h('div.hm', { 'data-role': 'hm-board', 'data-placed': '', 'data-selected': '' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'hm-msg' });
    function say(b) { KL.ui.clear(msg).appendChild(bi(b)); if (KL.speak && KL.speak.say) KL.speak.say(b); }

    var basketBtns = {}, basketSvgs = {};
    var baskets = h('div.hm-baskets', { 'data-role': 'hm-baskets' }, model.BASKETS.map(function (b) {
      var btn = h('button.hm-basket', { type: 'button', 'data-role': 'basket-' + b, 'data-basket': b });
      var pic = h('div'); btn.appendChild(pic); btn.appendChild(bi(model.BASKET_LABEL[b]));
      basketSvgs[b] = pic; basketBtns[b] = btn;
      btn.addEventListener('click', function () { drop(b); });
      return btn;
    }));
    var cards = {};
    var items = h('div.hm-cards', { 'data-role': 'hm-cards' }, ITEMS.map(function (it) {
      var b = h('button.hm-card', { type: 'button', 'data-role': 'card-' + it.id, 'data-card': it.id, 'aria-pressed': 'false' });
      b.innerHTML = '<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' + icon(it.id, 80, 62, 1) + '</svg>';
      b.appendChild(bi(it.label));
      b.addEventListener('click', function () { pick(it.id); });
      cards[it.id] = b;
      return b;
    }));
    var note = h('div.hm-note', { 'data-role': 'hm-note' });
    note.innerHTML = '<svg viewBox="-50 -50 100 100" aria-hidden="true">' + shield() + '</svg>';
    note.appendChild(bi(q('Nếu ai mời rượu, bia, thuốc lá hay chất lạ, con nói “không”, đi xa và báo ngay cho bố mẹ.',
      'If anyone offers alcohol, tobacco or strange things, say no, walk away and tell your parents.')));
    var reset = h('button.wk-btn', { type: 'button', 'data-role': 'reset' }, bi(q('Làm lại', 'Start again')));
    reset.addEventListener('click', function () { st.sel = null; st.placed = {}; KL.ui.clear(msg); draw(); });

    function draw() {
      model.BASKETS.forEach(function (b) {
        var here = ITEMS.filter(function (it) { return st.placed[it.id] === b; }), s = BASKET_BG[b];
        here.forEach(function (it, i) { var p = SLOTS[i % SLOTS.length]; s += icon(it.id, p[0], p[1], 0.36); });
        basketSvgs[b].innerHTML = '<svg viewBox="0 0 200 110" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' + s + '</svg>';
        basketBtns[b].setAttribute('data-count', String(here.length));
      });
      ITEMS.forEach(function (it) {
        var c = cards[it.id];
        if (st.placed[it.id]) { c.setAttribute('data-placed', st.placed[it.id]); c.disabled = true; } else { c.removeAttribute('data-placed'); c.disabled = false; }
        c.setAttribute('aria-pressed', st.sel === it.id ? 'true' : 'false');
      });
      wrap.setAttribute('data-placed', ITEMS.filter(function (it) { return st.placed[it.id]; }).map(function (it) { return it.id + ':' + st.placed[it.id]; }).join(','));
      wrap.setAttribute('data-selected', st.sel || '');
      wrap.classList.toggle('picking', !!st.sel);
    }
    function pick(id) {
      if (st.placed[id]) return;
      st.sel = id; draw();
      say(q('Thẻ “' + BY[id].label.vi + '” vào giỏ nào? Con chạm vào một giỏ ở trên.', 'Which basket for “' + BY[id].label.en + '”? Tap a basket above.'));
    }
    function drop(b) {
      if (!st.sel) { say(q('Con chạm chọn một thẻ ở dưới trước nhé.', 'First tap a card below.')); return; }
      var id = st.sel;
      if (!model.check(id, b)) { wrap.setAttribute('data-last', 'wrong'); say(model.hintOf(id)); return; }
      st.placed[id] = b; st.sel = null;
      wrap.setAttribute('data-last', 'right');
      draw();
      var done = model.tasksDone(st.placed);
      if (done.indexOf('all') >= 0) say(q('Xong cả 6 thẻ! Con đã chọn đúng thói quen bảo vệ thần kinh.', 'All 6 cards done! You picked the habits that protect your nerves.'));
      else if (done.indexOf('sleep-water') >= 0 && (id === 'sleep' || id === 'water')) say(q('Tuyệt vời. Nước lọc và giấc ngủ đủ giúp não bộ luôn tươi tỉnh.', 'Great. Plain water and enough sleep keep your brain fresh.'));
      else say(model.rightOf(id));
      done.forEach(function (t) { ctx.done(t); });
      if (done.indexOf('all') >= 0) wrap.setAttribute('data-all', 'true');
    }

    wrap.appendChild(baskets); wrap.appendChild(items); wrap.appendChild(msg); wrap.appendChild(note); wrap.appendChild(reset);
    host.appendChild(wrap);
    draw();
    return { destroy: function () {} };
  }
  shieldWidget.model = model;
  shieldWidget.draw = { g: g, kid: kid, adult: adult, waterGlass: waterGlass, milk: milk, coffee: coffee, energyCan: energyCan, beer: beer,
    cigarette: cigarette, packet: packet, moon: moon, bed: bed, gamepad: gamepad, bookBall: bookBall, clock: clock, tablet: tablet,
    noMark: noMark, tick: tick, shield: shield, icon: icon };
  KL.registerWidget('s3-harmful/shield', shieldWidget);
})(typeof window !== 'undefined' ? window : globalThis);
