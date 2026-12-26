/* [Gemini] Lô LO-2 — KHTN 8 KNTT, Chương V Bài 23 (Tác dụng của dòng điện). Tự soạn 100%.
 * Version 3 (26/12/2026): two guess-first games, six short why lines with one picture each. Sources opened 2026-12-26:
 *  - Current through the body: sustained muscle contraction, "can't let go" (finger-closing muscles are stronger), breathing and heart may stop: OpenStax, College Physics 2e, 20.6,
 *    https://openstax.org/books/college-physics-2e/pages/20-6-electric-hazards-and-the-human-body
 *  - Nerves carry electric signals to muscles: OpenStax, 20.7, https://openstax.org/books/college-physics-2e/pages/20-7-nerve-conduction-electrocardiograms
 *  - Electric pulses used in rehabilitation make muscles contract: Neuromuscular electrical stimulation, review, https://pmc.ncbi.nlm.nih.gov/articles/PMC5683854/
 *  - P = I²R in a resistor, so the sign of the current does not matter: OpenStax, 20.4, https://openstax.org/books/college-physics-2e/pages/20-4-electric-power-and-energy
 *  - Electrons pass energy to the body of the conductor; the whole conductor warms, heating elements most: Wikipedia, https://en.wikipedia.org/wiki/Joule_heating
 *  - Filament glows because it is hot; vacuum or inert gas keeps it from oxidising: Wikipedia, https://en.wikipedia.org/wiki/Incandescent_light_bulb
 *  - LED: current through a microchip gives light: ENERGY STAR, https://www.energystar.gov/products/learn-about-led-lighting ; no current and no light in reverse:
 *    Wikipedia, https://en.wikipedia.org/wiki/Light-emitting_diode
 *  - Rear window heater: thin conducting lines heat up and evaporate condensation: Wikipedia, https://en.wikipedia.org/wiki/Defogger
 *  - Plating: the object is the cathode, a copper anode dissolves, use against corrosion and for looks: Wikipedia, https://en.wikipedia.org/wiki/Electroplating ;
 *    charge = current x time sets the amount deposited: OpenStax, Chemistry 2e, 17.7, https://openstax.org/books/chemistry-2e/pages/17-7-electrolysis
 *  - Copper(II) sulfate with carbon electrodes: copper on the negative one: Chemguide, https://www.chemguide.co.uk/inorganic/electrolysis/solutions.html
 *  - Public defibrillators may be used by anyone, so "only medical staff" was taken out: healthdirect (Australian Government),
 *    https://www.healthdirect.gov.au/treatments-and-self-care/first-aid/defibrillators */
(function (root) {
  'use strict';
  var S = root.KL.svg, card = S.card, INK = '#334155', RED = '#b91c1c', BLUE = '#1e3a8a', COPPER = '#b45309';

  /* Drawing helpers: the same functions as in widgets.js, so the figures and the widget look alike */
  function label(x, y, vi, en, fill, size) { return S.t(x, y, vi, en, { size: size || 22, weight: 800, fill: fill || INK }); }
  function sign(x, y, s) { return label(x, y, s, s, s === '+' ? RED : BLUE, 24); }
  function line(d, color, width, cls) { return '<path' + (cls ? ' class="' + cls + '"' : '') + ' d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + width + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function wire(d) { return line(d, INK, 3, 'wire'); }
  function solution(x, y, w, h) { return '<rect class="solution" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="#bae6fd" stroke="#0284c7" stroke-width="2.5"/>'; }
  /** Three rising heat waves, 60 wide and 28 high; x = the left one, y = their foot. */
  function heat(x, y) { return line([0, 30, 60].map(function (d) { return 'M' + (x + d) + ',' + y + ' Q' + (x + d + 7) + ',' + (y - 9) + ' ' + (x + d) + ',' + (y - 16) + ' Q' + (x + d - 6) + ',' + (y - 22) + ' ' + (x + d) + ',' + (y - 28); }).join(' '), '#ef4444', 3.5, 'heat'); }
  /** An LED: (x, y) = middle of its rim; the long leg (left) is its + leg. */
  function led(x, y, on) {
    return '<path class="dome" d="M' + (x - 15) + ',' + y + ' V' + (y - 20) + ' Q' + (x - 15) + ',' + (y - 38) + ' ' + x + ',' + (y - 38) + ' Q' + (x + 15) + ',' + (y - 38) + ' ' + (x + 15) + ',' + (y - 20) + ' V' + y + ' Z" fill="' + (on ? '#fde047' : '#e2e8f0') + '" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<rect x="' + (x - 19) + '" y="' + y + '" width="38" height="6" rx="2" fill="#94a3b8"/>' + wire('M' + (x - 7) + ',' + (y + 6) + ' V' + (y + 44) + ' M' + (x + 7) + ',' + (y + 6) + ' V' + (y + 32)) +
      (on ? line('M' + x + ',' + (y - 58) + ' V' + (y - 47) + ' M' + (x - 38) + ',' + (y - 22) + ' H' + (x - 25) + ' M' + (x + 25) + ',' + (y - 22) + ' H' + (x + 38) + ' M' + (x - 29) + ',' + (y - 50) + ' L' + (x - 20) + ',' + (y - 41) + ' M' + (x + 29) + ',' + (y - 50) + ' L' + (x + 20) + ',' + (y - 41), '#f59e0b', 3.5, 'rays') : '');
  }
  /** Filament lamp: (x, y) = middle of the glass, radius 40; its two contacts are at (x - 14, y + 50) and (x + 14, y + 50). */
  function bulb(x, y, on) {
    var rays = [-150, -120, -90, -60, -30].map(function (a) { var c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180); return 'M' + (x + 47 * c).toFixed(1) + ',' + (y + 47 * s).toFixed(1) + ' L' + (x + 57 * c).toFixed(1) + ',' + (y + 57 * s).toFixed(1); }).join(' ');
    return '<circle class="glass" cx="' + x + '" cy="' + y + '" r="40" fill="' + (on ? '#fef9c3' : '#f1f5f9') + '" stroke="' + INK + '" stroke-width="2.5"/>' +
      line('M' + (x - 10) + ',' + (y + 38) + ' L' + (x - 16) + ',' + y + ' L' + (x - 8) + ',' + (y - 10) + ' L' + x + ',' + (y + 2) + ' L' + (x + 8) + ',' + (y - 10) + ' L' + (x + 16) + ',' + y + ' L' + (x + 10) + ',' + (y + 38), on ? '#ea580c' : '#64748b', on ? 5 : 3, 'filament') +
      '<rect x="' + (x - 14) + '" y="' + (y + 37) + '" width="28" height="22" rx="4" fill="#94a3b8" stroke="' + INK + '" stroke-width="2"/>' + (on ? line(rays, '#f59e0b', 3.5, 'rays') : '');
  }
  /** A key hanging by its ring from (x, y), 56 high; coat = width of the copper drawn around it, 0 for none. */
  function key(x, y, coat) {
    var d = 'M' + x + ',' + (y + 20) + ' V' + (y + 54) + ' H' + (x + 9) + ' M' + x + ',' + (y + 42) + ' H' + (x + 8);
    function shape(color, extra) { return '<circle cx="' + x + '" cy="' + (y + 10) + '" r="10" fill="none" stroke="' + color + '" stroke-width="' + (5 + extra) + '"/>' + line(d, color, 5 + extra); }
    return (coat ? '<g class="copper" data-coat="' + coat + '">' + shape(COPPER, 2 * coat) + '</g>' : '') + shape(coat ? '#f59e0b' : '#64748b', 0);
  }
  /** A muscle held at both ends; middle at (x, y). Short and thick when it contracts. */
  function muscle(x, y, tight) {
    var a = tight ? 46 : 64, b = tight ? 56 : 26;
    return line('M' + (x - 74) + ',' + y + ' H' + (x - a) + ' M' + (x + a) + ',' + y + ' H' + (x + 74), '#94a3b8', 6) +
      '<path class="muscle" d="M' + (x - a) + ',' + y + ' Q' + x + ',' + (y - b) + ' ' + (x + a) + ',' + y + ' Q' + x + ',' + (y + b) + ' ' + (x - a) + ',' + y + ' Z" fill="#fca5a5" stroke="#b91c1c" stroke-width="2.5"/>' +
      line('M' + (x - a + 16) + ',' + y + ' H' + (x + a - 16), '#dc2626', 2);
  }
  /** Brain seen from the side, about 76 x 60, middle at (x, y). */
  function brain(x, y) {
    return '<path class="brain" d="M' + (x - 34) + ',' + (y + 10) + ' Q' + (x - 44) + ',' + (y - 16) + ' ' + (x - 18) + ',' + (y - 24) + ' Q' + x + ',' + (y - 38) + ' ' + (x + 20) + ',' + (y - 24) + ' Q' + (x + 44) + ',' + (y - 12) + ' ' + (x + 34) + ',' + (y + 12) + ' Q' + (x + 18) + ',' + (y + 28) + ' ' + x + ',' + (y + 20) + ' Q' + (x - 22) + ',' + (y + 28) + ' ' + (x - 34) + ',' + (y + 10) + ' Z" fill="#fbcfe8" stroke="#9d174d" stroke-width="2.5"/>' +
      line('M' + (x - 18) + ',' + (y - 24) + ' Q' + (x - 6) + ',' + (y - 10) + ' ' + (x - 18) + ',' + (y + 2) + ' M' + (x + 6) + ',' + (y - 30) + ' Q' + (x + 14) + ',' + (y - 10) + ' ' + x + ',' + (y + 4) + ' M' + (x + 34) + ',' + (y - 6) + ' Q' + (x + 20) + ',' + (y - 4) + ' ' + (x + 18) + ',' + (y + 10), '#9d174d', 2);
  }
  /** Small electric signals riding on a nerve at height y. */
  function pulses(list, y) { return line(list.map(function (x) { return 'M' + (x - 10) + ',' + y + ' L' + (x - 4) + ',' + (y - 11) + ' L' + (x + 4) + ',' + (y + 11) + ' L' + (x + 10) + ',' + y; }).join(' '), '#2563eb', 3.5, 'pulses'); }

  /* ---------- only in this file ---------- */
  function contact(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="4" fill="#fff" stroke="' + INK + '" stroke-width="2"/>'; }
  function lever(x, y, on) { return line('M' + (x - 19) + ',' + y + ' L' + (x + 19) + ',' + (on ? y : y - 22), INK, 3, 'switch') + contact(x - 19, y) + contact(x + 19, y); }
  /** Wall socket with a plug in it: no poles, nothing open. */
  function socket(x, y) {
    return '<rect class="socket" x="' + x + '" y="' + y + '" width="34" height="44" rx="6" fill="#fff" stroke="#64748b" stroke-width="2.5"/><rect x="' + (x + 8) + '" y="' + (y + 12) + '" width="22" height="20" rx="4" fill="' + INK + '"/>';
  }
  /** Kettle standing on its base; origin = left end of the base, 84 wide, 96 high (steam above when on). */
  function kettle(x, y, on, k) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (k || 1) + ')">' + line('M18,-66 Q-12,-64 -8,-38 Q-5,-18 10,-20', INK, 6) +
      '<polygon points="60,-58 80,-68 64,-42" fill="#cbd5e1" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<polygon points="18,-72 60,-72 70,-10 8,-10" fill="#e2e8f0" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<rect x="22" y="-80" width="34" height="8" rx="3" fill="#94a3b8"/><rect x="0" y="-9" width="78" height="9" rx="3" fill="' + INK + '"/>' +
      line('M18,-22 Q24,-32 30,-22 Q36,-12 42,-22 Q48,-32 54,-22 Q57,-17 60,-22', on ? '#dc2626' : '#94a3b8', 4, 'coil') +
      '<circle class="light" cx="39" cy="-52" r="5" fill="' + (on ? '#dc2626' : '#94a3b8') + '"/>' + (on ? line('M84,-74 Q90,-82 84,-90 M94,-70 Q100,-80 94,-88', '#94a3b8', 3, 'steam') : '') + '</g>';
  }
  /** Carbon rod with its middle at x, from y1 to y2; coat = red-brown copper on the part in the solution (below top). */
  function rod(x, y1, y2, top, coat) {
    return (coat ? '<rect class="copper" x="' + (x - 12) + '" y="' + (top + 4) + '" width="24" height="' + (y2 - top) + '" rx="5" fill="' + COPPER + '"/>' : '') +
      '<rect class="rod" x="' + (x - 7) + '" y="' + y1 + '" width="14" height="' + (y2 - y1) + '" rx="3" fill="#475569"/>';
  }
  function plate(x, y, h) { return '<rect class="plate" x="' + x + '" y="' + y + '" width="20" height="' + h + '" rx="3" fill="' + COPPER + '"/>'; }
  function panel(x, y, w, h, fill, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>'; }
  /** One charged particle with its sign drawn as strokes. */
  function charge(x, y, plus, cls) {
    return '<circle class="' + cls + '" cx="' + x + '" cy="' + y + '" r="11" fill="' + (plus ? '#c2410c' : '#2563eb') + '"/>' + line('M' + (x - 6) + ',' + y + ' H' + (x + 6) + (plus ? ' M' + x + ',' + (y - 6) + ' V' + (y + 6) : ''), '#fff', 3);
  }
  function move(x1, x2, y, color) { return line('M' + x1 + ',' + y + ' H' + x2 + ' M' + (x2 - 8) + ',' + (y - 7) + ' L' + x2 + ',' + y + ' L' + (x2 - 8) + ',' + (y + 7), color, 3.5); }

  /* 1. Hook: kettle on a wall socket, LED, and a key in a plating bath */
  var picHook = card(
    panel(12, 14, 120, 140, '#fef2f2', '#dc2626') + socket(20, 28) + wire('M50,50 H58 V142 H40 V136') + kettle(40, 138, false, 0.9) + label(72, 182, 'Ấm đun', 'Kettle', '#b91c1c') +
    panel(140, 14, 120, 140, '#fffbeb', '#d97706') + led(200, 92, true) + label(200, 182, 'Đèn LED', 'LED', '#92400e') +
    panel(268, 14, 120, 140, '#f0f9ff', '#0284c7') + solution(284, 62, 88, 80) + wire('M306,28 V46 M348,28 V72') + plate(296, 44, 84) + key(348, 72, 3) + label(328, 182, 'Mạ đồng', 'Plating', '#0369a1'), 216);

  /* 2. Heat: electrons run into the atoms of the wire */
  var picHeat = card(
    heat(170, 54) + '<rect x="16" y="66" width="368" height="74" rx="14" fill="#fee2e2" stroke="#dc2626" stroke-width="3"/>' +
    [[70, 84], [160, 122], [250, 84], [340, 122]].map(function (p) { return '<circle class="atom" cx="' + p[0] + '" cy="' + p[1] + '" r="14" fill="#cbd5e1" stroke="#64748b" stroke-width="2.5"/>'; }).join('') +
    [[100, 122], [190, 84], [280, 122]].map(function (p) { return charge(p[0], p[1], false, 'electron') + move(p[0] + 15, p[0] + 41, p[1], '#2563eb'); }).join('') +
    label(200, 172, 'Electron va vào nguyên tử', 'Electrons hit atoms', '#b91c1c'), 206);

  /* 3. Light: an LED drawn large, with its chip */
  var picLed = card(
    '<g transform="translate(130 112) scale(1.7)">' + led(0, 0, true) + '<rect class="chip" x="-5" y="-14" width="10" height="7" fill="#b91c1c"/></g>' + line('M144,94 H222', '#b91c1c', 2.5) + label(290, 100, 'Chip nhỏ', 'Tiny chip', '#b91c1c') +
    sign(60, 178, '+') + sign(170, 170, '−') + line('M86,184 V140 M79,149 L86,140 L93,149', BLUE, 4) + label(284, 164, 'Dòng điện vào', 'Current goes in', BLUE), 204);

  /* 4. Two effects at once: filament lamp and television */
  var picBoth = card(
    bulb(110, 84, true) + heat(262, 38) + '<rect x="216" y="48" width="152" height="92" rx="8" fill="' + INK + '"/><rect class="screen" x="224" y="56" width="136" height="76" rx="4" fill="#7dd3fc"/><polygon points="224,132 262,88 292,132" fill="#16a34a"/><circle cx="330" cy="78" r="10" fill="#fde047"/>' +
    '<rect x="284" y="140" width="16" height="10" fill="' + INK + '"/><rect x="254" y="149" width="76" height="7" rx="3" fill="' + INK + '"/>' + label(110, 184, 'Dây tóc', 'Filament') + label(292, 184, 'Ti vi', 'TV'), 218);

  /* 5. Plating: positive copper particles go to the key on the − pole */
  var picIons = card(
    solution(28, 52, 344, 116) + wire('M72,16 V40 M312,16 V74') + plate(62, 36, 118) + key(312, 74, 3) + sign(46, 40, '+') + sign(336, 40, '−') +
    [[120, 82], [196, 112], [132, 142], [216, 74]].map(function (p) { return charge(p[0], p[1], true, 'ion') + move(p[0] + 16, p[0] + 46, p[1], '#c2410c'); }).join('') +
    label(200, 200, 'Hạt đồng về cực âm', 'Copper goes to the minus pole', '#9a3412'), 236);

  /* 6. Things that are plated */
  var picUse = card(
    '<g transform="translate(100 24) scale(1.9)">' + key(0, 0, 2) + '</g>' +
    line('M226,84 H300 Q330,84 330,114 V132', '#64748b', 26) + line('M226,84 H300 Q330,84 330,114 V132', '#cbd5e1', 20) + line('M230,80 H298', '#fff', 5) + line('M268,70 V46 M246,42 H290', '#64748b', 10) + '<rect x="206" y="58" width="16" height="52" rx="4" fill="#64748b"/>' +
    label(100, 184, 'Chìa khoá', 'Key') + label(280, 184, 'Vòi nước', 'Tap'), 218);

  /* 7. Body: the brain talks to muscles with tiny signals; a current from outside breaks in */
  var picNerve = card(
    line('M84,112 H232', '#ca8a04', 5, 'nerve') + brain(54, 112) + muscle(302, 112, true) + pulses([108], 112) + '<polygon class="bolt" points="176,58 152,90 166,90 156,112 188,80 174,80" fill="#dc2626"/>' +
    label(170, 26, 'Dòng điện lạ', 'Outside current', '#b91c1c') + label(54, 168, 'Não', 'Brain') + label(302, 168, 'Cơ co giật', 'Muscle jerks', '#b91c1c'), 204);

  /* 8. Summary: one picture for each effect */
  var picSummary = card(
    panel(14, 12, 180, 126, '#fef2f2', '#dc2626') + kettle(76, 82, true, 0.68) + label(104, 106, 'Nhiệt', 'Heat', '#b91c1c') +
    panel(206, 12, 180, 126, '#fffbeb', '#d97706') + '<g transform="translate(296 56) scale(0.62)">' + led(0, 0, true) + '</g>' + label(296, 106, 'Phát sáng', 'Light', '#92400e') +
    panel(14, 150, 180, 126, '#f0f9ff', '#0284c7') + key(104, 160, 3) + label(104, 244, 'Hoá học', 'Chemical', '#0369a1') +
    panel(206, 150, 180, 126, '#f5f3ff', '#7c3aed') + muscle(296, 188, true) + label(296, 244, 'Sinh lí', 'Body', '#6d28d9'), 288);

  /* 9. Practice 1: copper is on rod A, so A must be on the − pole; switch closed */
  var picConnect = card(
    '<rect class="source" x="160" y="22" width="80" height="40" rx="6" fill="#fef3c7" stroke="#b45309" stroke-width="2.5"/>' + sign(180, 50, '−') + sign(220, 50, '+') +
    wire('M160,42 H80 V92 M240,42 H261 M299,42 H320 V92') + lever(280, 42, true) +
    solution(36, 116, 328, 86) + rod(80, 92, 186, 116, true) + rod(320, 92, 186, 116, false) +
    label(54, 104, 'A', 'A', '#0f172a', 24) + label(346, 104, 'B', 'B', '#0f172a', 24) +
    label(200, 230, 'Dung dịch copper(II) sulfate', 'Copper(II) sulfate solution', '#0369a1'),
    266
  );

  root.KL.registerLesson({
    id: 'p8-current-effects',
    version: 3,
    minutes: 25,
    summary: {
      vi: 'Cùng một dòng điện chạy qua dây dẫn, vì sao lại làm sôi nước, bật sáng đèn LED và mạ được kim loại?',
      en: 'How can the same electric current boil water, light up an LED, and plate metal onto a spoon?'
    },
    terms: [
      { vi: 'tác dụng nhiệt', en: 'thermal effect' },
      { vi: 'tác dụng phát sáng', en: 'light effect' },
      { vi: 'tác dụng hoá học', en: 'chemical effect' },
      { vi: 'tác dụng sinh lí', en: 'physiological effect' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'BÀI GIẢNG KHOA HỌC TỰ NHIÊN', verified: '2026-12-17', title: { vi: 'Tác dụng nhiệt, phát sáng, hoá học, sinh lí', en: 'Heating, light, chemical and body effects' }, url: 'https://www.youtube.com/watch?v=ksfqKKLOlHg' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Các tác dụng của dòng điện', en: 'The effects of electric current' }, url: 'https://www.youtube.com/watch?v=vlJRQWlJoe0' },
      { kind: 'video', lang: 'vi', source: 'Tech12h - Kênh học tập tốt nhất', verified: '2026-12-17', title: { vi: 'Bài giảng tác dụng của dòng điện', en: 'Lesson on the effects of current' }, url: 'https://www.youtube.com/watch?v=gclp0Zc_xgA' },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Tác dụng nhiệt và phát sáng của dòng điện', en: 'Heating and lighting effects of electric current' },
        url: 'https://www.youtube.com/results?search_query=heating+and+lighting+effects+of+electric+current+middle+school'
      },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Mạ đồng bằng dòng điện giải thích đơn giản', en: 'Copper electroplating chemical effect of current' },
        url: 'https://www.youtube.com/results?search_query=copper+electroplating+chemical+effect+of+electric+current'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Cùng có dòng điện chạy qua, vậy mà ấm siêu tốc làm sôi nước, đèn LED phát sáng, còn chiếc chìa khoá trong xưởng mạ được phủ một lớp đồng.',
          en: 'Current runs through all three, yet a kettle boils water, an LED lights up, and a key in a plating workshop gets a coat of copper.'
        },
        prompt: {
          vi: 'Vì sao cùng là dòng điện nhưng ở mỗi thiết bị lại tạo ra kết quả khác hẳn nhau?',
          en: 'Why does the same electric current produce such different results in each device?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'Ba thiết bị dùng điện: ấm đun cắm vào ổ điện trên tường, đèn LED đang sáng và bể mạ đồng cho chiếc chìa khoá.',
            en: 'Three uses of electricity: a kettle plugged into a wall socket, a glowing LED, and a bath plating a key with copper.'
          }
        },
        options: [
          { text: { vi: 'Mỗi thiết bị tận dụng một tác dụng khác của dòng điện', en: 'Each device uses a different effect of current' } },
          { text: { vi: 'Trong dây của mỗi thiết bị có một loại hạt khác nhau chạy', en: 'Different particles run in the wires of each device' } },
          { text: { vi: 'Khác nhau chỉ vì dòng điện ở mỗi thiết bị mạnh hay yếu', en: 'Only the strength of the current in each device differs' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Trong dây kim loại của cả ba, hạt chạy đều là electron. Điều quan trọng là dòng điện đi qua vật gì: dây đốt, đèn LED hay dung dịch. Mỗi vật làm rõ một tác dụng.',
          en: 'In the metal wires of all three, the moving particles are electrons. What matters is what the current passes through: a heating wire, an LED or a solution. Each brings out one effect.'
        }
      },
      explore: {
        intro: {
          vi: 'Có hai trò, mỗi trò 6 câu. Mỗi câu chỉ tính lần đoán đầu tiên. Đoán sai thì con đoán đúng một câu mới rồi quay lại. Đúng đủ 4 câu trong một trò thì nhiệm vụ của trò đó mới được tích.',
          en: 'There are two games with 6 questions each. Only your first guess counts. After a miss, get a new one right, then come back. The tasks of a game tick once 4 of its questions are right.'
        },
        widget: 'p8-current-effects/device-lab',
        tasks: [
          { id: 't-thermal', text: { vi: 'Trò 1: đoán đúng 2 câu về nhiệt (Dây đốt, Đảo cực, Kính ô tô).', en: 'Game 1: get 2 questions about heat right (Heating wire, Poles swapped, Car window).' }, auto: true },
          { id: 't-light', text: { vi: 'Trò 1: đoán đúng 2 câu về ánh sáng (LED ngược, Bóng sợi đốt, Hai đèn).', en: 'Game 1: get 2 questions about light right (LED reversed, Filament lamp, Two lamps).' }, auto: true },
          { id: 't-chemical', text: { vi: 'Trò 2: đoán đúng 2 câu về bể mạ (Chìa khoá, Tấm đồng, Mạ lâu hơn).', en: 'Game 2: get 2 questions about plating right (Key, Copper plate, Longer plating).' }, auto: true },
          { id: 't-physio', text: { vi: 'Trò 2: đoán đúng 2 câu về cơ thể (Bắp cơ, Lệnh từ não, Bàn tay).', en: 'Game 2: get 2 questions about the body right (Muscle, Brain order, Hand).' }, auto: true }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              { text: { vi: 'Electron chạy trong dây va vào các nguyên tử kim loại, làm dây nóng lên. Đó là **tác dụng nhiệt**, dùng ở bàn là.', en: 'Electrons moving in a wire hit metal atoms and heat the wire. This is the **thermal effect**. An iron uses it.' },
                alt: { vi: 'Đoạn dây phóng to: các electron chạy sang phải giữa các nguyên tử, phía trên có sóng nhiệt.', en: 'A piece of wire drawn large: electrons run to the right between atoms, with heat waves above.' }, svg: picHeat },
              { text: { vi: 'Đèn LED có một con chip nhỏ. Dòng điện qua chip đúng chiều thì chip phát sáng. Đó là **tác dụng phát sáng**.', en: 'An LED has a tiny chip. When current passes through it the right way, the chip gives off light. This is the **light effect**.' },
                alt: { vi: 'Đèn LED vẽ to đang sáng, bên trong có con chip nhỏ, dòng điện đi vào ở chân cộng.', en: 'A large lit LED with a tiny chip inside; current goes in at the plus leg.' }, svg: picLed },
              { text: { vi: 'Một thiết bị có thể có nhiều tác dụng. Dây tóc vừa nóng vừa sáng. Màn hình ti vi sáng, lưng máy ấm lên.', en: 'One device can show several effects. A filament is both hot and bright. A TV screen lights up and its back gets warm.' },
                alt: { vi: 'Bóng đèn sợi đốt đang sáng và một ti vi đang bật có sóng nhiệt phía trên.', en: 'A lit filament lamp and a TV that is on, with heat waves above it.' }, svg: picBoth },
              { text: { vi: 'Trong dung dịch muối đồng, hạt đồng mang điện dương. Cực âm hút chúng, chúng bám lên vật ở đó thành lớp đồng.', en: 'In a copper salt solution, the copper particles are positive. The negative pole pulls them in, and they coat the object there with copper.' },
                alt: { vi: 'Bể mạ có tấm đồng ở cực cộng, chìa khoá ở cực trừ. Các hạt mang dấu cộng đi về phía chìa khoá.', en: 'A bath with a copper plate on the plus pole and a key on the minus pole. Particles marked plus move toward the key.' }, svg: picIons }
            ]
          },
          {
            type: 'callout', kind: 'myth',
            text: {
              vi: '**Chỉ bàn là, ấm đun mới nóng lên khi có dòng điện.** Sai. Dây đồng thường dùng cũng ấm lên một chút. Máy tính chạy lâu cũng ấm.',
              en: '**Only irons and kettles warm up when current flows.** Wrong. Ordinary copper wires warm up a little too. So does a computer after long use.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'p8ce-chk1',
              type: 'mcq',
              kind: 'explain',
              prompt: { vi: 'Mạch gồm nguồn điện, bóng đèn sợi đốt và hai thỏi than nhúng trong dung dịch copper(II) sulfate. Quan sát nào cho thấy tác dụng hoá học của dòng điện?', en: 'A circuit has a source, a filament lamp and two carbon rods dipped in copper(II) sulfate solution. Which observation shows the chemical effect of the current?' },
              explain: { vi: 'Trong một mạch có thể thấy nhiều tác dụng cùng lúc. Tác dụng hoá học nhận ra nhờ chất tách ra khỏi dung dịch. Thí nghiệm này do thầy cô làm.', en: 'One circuit can show several effects at once. The chemical effect is recognised by a substance separating from the solution. A teacher does this experiment.' },
              options: [
                {
                  text: { vi: 'Một thỏi than dần phủ lớp màu đỏ nâu', en: 'One carbon rod slowly gains a red-brown coat' },
                  feedback: { vi: 'Lớp đỏ nâu là đồng tách ra từ dung dịch. Có chất mới tách ra là tác dụng hoá học.', en: 'The red-brown coat is copper separated from the solution. A substance being separated out is the chemical effect.' },
                  correct: true
                },
                {
                  text: { vi: 'Bóng đèn sáng lên khi đóng công tắc', en: 'The lamp lights when the switch closes' },
                  feedback: { vi: 'Đèn sáng là tác dụng phát sáng của dòng điện.', en: 'A glowing lamp shows the light effect of the current.' }
                },
                {
                  text: { vi: 'Dây tóc của bóng đèn nóng lên rất nhanh', en: 'The filament in the lamp heats up fast' },
                  feedback: { vi: 'Dây tóc nóng lên là tác dụng nhiệt của dòng điện.', en: 'A hot filament shows the thermal effect of the current.' }
                }
              ]
            }
          },
          {
            type: 'chain',
            items: [
              { text: { vi: 'Dòng điện tách được chất ra khỏi dung dịch: **tác dụng hoá học**. Nhờ vậy ta mạ được chìa khoá, vòi nước cho bền.', en: 'Current can separate a substance from a solution: the **chemical effect**. It lets us plate keys and taps so that they last longer.' },
                alt: { vi: 'Một chiếc chìa khoá mạ đồng và một vòi nước sáng bóng.', en: 'A copper-plated key and a shiny tap.' }, svg: picUse },
              { text: { vi: 'Cơ co nhờ tín hiệu điện rất nhỏ. Dòng điện lạ làm cơ co giật, tim có thể ngừng đập: **tác dụng sinh lí**.', en: 'Tiny electric signals make muscles contract. An outside current makes them jerk and can stop the heart: the **physiological effect**.' },
                alt: { vi: 'Não gửi tín hiệu theo dây thần kinh tới bắp cơ. Một tia chớp đỏ đánh vào dây thần kinh, bắp cơ co lại.', en: 'A brain sends a signal along a nerve to a muscle. A red bolt hits the nerve and the muscle contracts.' }, svg: picNerve }
            ]
          },
          {
            type: 'callout', kind: 'warning',
            text: {
              vi: 'Không chạm dây hở, ổ cắm 220 V hay đồ đang cắm điện. Con chỉ thử với pin 1,5 V. Không bao giờ cho dòng điện chạy qua cơ thể.',
              en: 'Never touch bare wires, 220 V sockets or plugged-in devices. Only use 1.5 V batteries for your own tests. Never pass a current through the body.'
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: picSummary,
          alt: {
            vi: 'Bốn tác dụng của dòng điện: nhiệt với ấm đun, phát sáng với đèn LED, hoá học với chìa khoá mạ đồng, sinh lí với bắp cơ co lại.',
            en: 'Four effects of current: heat with a kettle, light with an LED, chemical with a copper-plated key, body with a contracting muscle.'
          }
        },
        keyPoints: [
          { text: { vi: 'Có dòng điện chạy qua, dây dẫn nóng lên: tác dụng nhiệt.', en: 'A wire heats up when current flows: the thermal effect.' }, svg: picHeat, alt: { vi: 'Electron va vào nguyên tử trong dây dẫn.', en: 'Electrons hitting atoms in a wire.' } },
          { text: { vi: 'Đèn LED chỉ sáng khi dòng điện đúng chiều.', en: 'An LED lights only when current flows the right way.' }, svg: picLed, alt: { vi: 'Đèn LED đang sáng, dòng điện vào ở chân cộng.', en: 'A lit LED with current going in at the plus leg.' } },
          { text: { vi: 'Mạ điện dùng tác dụng hoá học: nối vật vào cực âm.', en: 'Electroplating uses chemical effect at the negative pole.' }, svg: picIons, alt: { vi: 'Hạt đồng trong dung dịch đi về phía chìa khoá ở cực trừ.', en: 'Copper particles in the solution moving to the key on the minus pole.' } },
          { text: { vi: 'Dòng điện qua cơ thể làm cơ co giật: tác dụng sinh lí.', en: 'Current through the body makes muscles jerk: the physiological effect.' }, svg: picNerve, alt: { vi: 'Dòng điện lạ làm bắp cơ co giật.', en: 'An outside current makes a muscle jerk.' } }
        ],
        links: [
          {
            lesson: 'p8-circuits',
            note: {
              vi: 'Ở bài Mạch điện con đã biết dòng điện trong mạch kín chạy từ cực dương, qua các thiết bị, về cực âm của nguồn. Đèn LED chỉ sáng khi được nối đúng chiều đó.',
              en: 'From Electric Circuits: in a closed loop, current goes from the positive pole through the devices to the negative pole of the source. An LED lights only when it is connected that way round.'
            }
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'p8ce-p1',
            type: 'mcq',
            kind: 'connect',
            prompt: { vi: 'Nối với bài Mạch điện: trong bể copper(II) sulfate, đồng đang bám lên thỏi than A. Thầy cô đảo hai cực nguồn điện. Đồng mới tách ra bám vào đâu?', en: 'Connecting to Electric Circuits: in a copper(II) sulfate bath, copper is coating carbon rod A. The teacher reverses the source. Where does newly separated copper go?' },
            figure: {
              svg: picConnect,
              alt: {
                vi: 'Hai thỏi than A và B nhúng trong dung dịch copper(II) sulfate. Thỏi A nối cực âm và có lớp màu đỏ nâu, thỏi B nối cực dương, công tắc đóng.',
                en: 'Carbon rods A and B stand in copper(II) sulfate solution. Rod A is joined to the negative pole and has a red-brown coat, rod B to the positive pole, with the switch closed.'
              }
            },
            explain: { vi: 'Đồng bám lên A cho biết A đang nối cực âm. Đảo nguồn thì B nối cực âm, nên đồng mới tách ra bám lên B.', en: 'Copper on A tells you A is on the negative pole. After the swap B is on the negative pole, so new copper goes onto B.' },
            options: [
                {
                  text: { vi: 'Chỉ bám lên thỏi than B', en: 'Only onto carbon rod B' },
                  feedback: { vi: 'Lúc đầu A nối cực âm. Đảo nguồn thì B nối cực âm, nên đồng mới bám lên B.', en: 'At first A was on the negative pole. After the swap B is, so new copper goes onto B.' },
                  correct: true
                },
                {
                  text: { vi: 'Vẫn bám lên thỏi than A', en: 'Still onto carbon rod A' },
                  feedback: { vi: 'Chỗ đồng bám phụ thuộc vào cực của nguồn, không phụ thuộc vào thỏi nào đã có đồng.', en: 'Where copper goes depends on the pole of the source, not on which rod already has copper.' }
                },
                {
                  text: { vi: 'Không bám lên thỏi nào nữa', en: 'No longer onto either rod' },
                  feedback: { vi: 'Đảo cực không làm hở mạch. Dòng điện vẫn chạy qua dung dịch, theo chiều ngược lại.', en: 'Reversing the poles does not open the circuit. Current still passes through the solution, the other way.' }
                }
              ]
          },
          {
            id: 'p8ce-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Nam viết vào vở: "Tác dụng nhiệt của dòng điện lúc nào cũng có ích, còn tác dụng sinh lí lúc nào cũng có hại". Câu này sai ở đâu?',
              en: 'Nam wrote: "The thermal effect is always useful, and the physiological effect is always harmful." Where is the mistake?'
            },
            explain: { vi: 'Hai chữ "lúc nào cũng" làm câu của Nam sai. Mỗi tác dụng có ích hay có hại là tuỳ nơi dùng và cách dùng.', en: 'The word "always" makes Nam’s sentence wrong. Whether an effect helps or harms depends on where and how it is used.' },
            options: [
                {
                  text: { vi: 'Cả hai đều có mặt lợi và hại tuỳ ứng dụng', en: 'Both have useful and harmful sides by use' },
                  feedback: { vi: 'Nhiệt có ích ở nồi cơm điện nhưng làm máy tính nóng quá mức. Tác dụng sinh lí nguy hiểm khi bị điện giật nhưng được dùng để chữa một số bệnh.', en: 'Heat is useful in a rice cooker but can overheat a computer. The physiological effect is dangerous in a shock, yet it is used to treat some illnesses.' },
                  correct: true
                },
                {
                  text: { vi: 'Tác dụng nhiệt luôn chỉ là hao phí chứ không ứng dụng được vào đồ gia dụng', en: 'The thermal effect is always wasted energy and has no useful home uses' },
                  feedback: { vi: 'Ấm đun, bàn là, nồi cơm điện đều khai thác tác dụng nhiệt có ích.', en: 'Kettles, irons, and rice cookers all rely on useful heating.' }
                },
                {
                  text: { vi: 'Dòng điện không có tác dụng sinh lí', en: 'Current has no physiological effect' },
                  feedback: { vi: 'Dòng điện đi qua cơ thể làm cơ co giật và ảnh hưởng tim, nên cần hết sức cẩn thận.', en: 'Current through the body causes muscle spasms and heart hazards, so safety is vital.' }
                }
              ]
          },
          {
            id: 'p8ce-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: { vi: 'Trong xưởng mạ nickel, chiếc thìa đồng đã nối đúng cực âm nhưng thợ quên đóng công tắc. Ngâm thìa trong dung dịch muối nickel thì sao?', en: 'In a nickel-plating workshop, a copper spoon is correctly wired to the negative pole, but the worker forgets to close the switch. What happens to the spoon in the nickel salt solution?' },
            explain: { vi: 'Nối đúng cực là chưa đủ. Phải có dòng điện chạy qua dung dịch thì nickel mới tách ra bám lên thìa. Mạ điện dùng hoá chất, chỉ thợ và thầy cô được làm.', en: 'The right pole is not enough. Current must pass through the solution before nickel separates onto the spoon. Plating uses chemicals, so only workers and teachers do it.' },
            options: [
                {
                  text: { vi: 'Không có lớp nickel nào bám lên thìa', en: 'No nickel layer forms on the spoon' },
                  feedback: { vi: 'Mạch hở nên không có dòng điện qua dung dịch. Không có dòng điện thì không có tác dụng hoá học của dòng điện.', en: 'The circuit is open, so no current passes through the solution. Without current there is no chemical effect of current.' },
                  correct: true
                },
                {
                  text: { vi: 'Lớp nickel vẫn bám, chỉ mỏng hơn', en: 'Nickel still forms, only a thinner layer' },
                  feedback: { vi: 'Công tắc mở thì dòng điện bằng 0, không phải yếu đi.', en: 'With the switch open the current is zero, not just weaker.' }
                },
                {
                  text: { vi: 'Lớp nickel vẫn bám, chỉ lâu hơn', en: 'Nickel still forms, it just takes longer' },
                  feedback: { vi: 'Ngâm lâu cũng không thay được dòng điện.', en: 'A longer soak cannot replace the current.' }
                }
              ]
          },
          {
            id: 'p8ce-p4',
            type: 'mcq',
            kind: 'explain',
            prompt: { vi: 'Giả sử hai đèn sáng như nhau, nhiệt kế đặt cách đều. Sau 10 phút, số chỉ tăng 1 °C cạnh đèn LED, 8 °C cạnh đèn sợi đốt. Kết luận nào đúng?', en: 'Suppose two lamps are equally bright, with thermometers at equal distances. After 10 minutes, the reading rises 1 °C near the LED and 8 °C near the filament lamp. Which conclusion is right?' },
            explain: { vi: 'Hai đèn sáng như nhau nhưng đèn sợi đốt toả nhiều nhiệt hơn, tức là hao phí nhiều hơn. Vì vậy nên thay bằng đèn LED.', en: 'The lamps are equally bright, but the filament lamp gives off more heat, which means more waste. That is a reason to switch to LEDs.' },
            options: [
                {
                  text: { vi: 'Đèn LED toả nhiệt ít hơn đèn sợi đốt', en: 'The LED gives off less heat' },
                  feedback: { vi: 'Cùng độ sáng, cùng khoảng cách và thời gian, chỗ cạnh đèn LED ấm lên ít hơn.', en: 'With equal brightness, distance and time, the spot near the LED warms up less.' },
                  correct: true
                },
                {
                  text: { vi: 'Đèn LED không toả ra chút nhiệt nào', en: 'The LED gives off no heat at all' },
                  feedback: { vi: 'Cạnh đèn LED vẫn tăng 1 °C, nên đèn LED cũng có tác dụng nhiệt.', en: 'It still warmed by 1 °C near the LED, so the LED has a thermal effect too.' }
                },
                {
                  text: { vi: 'Đèn LED toả nhiệt nhiều hơn đèn sợi đốt', en: 'The LED gives off more heat' },
                  feedback: { vi: 'Số chỉ tăng nhiều hơn ở cạnh đèn sợi đốt: 8 °C so với 1 °C.', en: 'The larger rise is near the filament lamp: 8 °C against 1 °C.' }
                }
              ]
          }
        ]
      },
      apply: {
        intro: {
          vi: 'Vận dụng hiểu biết về các tác dụng của dòng điện để giải thích thiết bị gia đình và đảm bảo an toàn.',
          en: 'Apply the effects of electric current to household devices and electrical safety.'
        },
        questions: [
          {
            id: 'p8ce-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: { vi: 'Quạt điện chạy nhiều giờ thì động cơ ấm lên. Đó là biểu hiện của tác dụng nào của dòng điện, và ở quạt thì có ích không?', en: 'After an electric fan runs for hours, its motor becomes warm. Which effect of current is this, and is it useful in a fan?' },
            explain: { vi: 'Dòng điện chạy qua cuộn dây làm động cơ nóng lên: đó là tác dụng nhiệt. Quạt cần quay chứ không cần nóng, nên phần nhiệt này là hao phí. Không chạm vào quạt đang cắm điện; khi cần lau, nhờ người lớn rút điện trước.', en: 'Current in the coils warms the motor: that is the thermal effect. A fan needs to spin, not to heat, so this heat is wasted. Never touch a fan that is plugged in; when it needs cleaning, ask an adult to unplug it first.' },
            options: [
                {
                  text: { vi: 'Tác dụng nhiệt, là phần hao phí không có ích', en: 'Thermal effect, unwanted wasted heat here' },
                  feedback: { vi: 'Dòng điện làm cuộn dây trong động cơ nóng lên. Quạt cần quay chứ không cần nóng.', en: 'Current heats the wire coils in the motor. A fan needs to spin, not to be hot.' },
                  correct: true
                },
                {
                  text: { vi: 'Tác dụng nhiệt có ích vì động cơ cần nóng lên mới quay đủ tốc độ', en: 'Useful thermal effect since the motor must heat up to spin at full speed' },
                  feedback: { vi: 'Quạt vừa bật, động cơ còn nguội mà cánh đã quay nhanh. Con xem lại phần nóng này có giúp gì không.', en: 'A fan spins fast right after it is switched on, while the motor is still cool. Does the warmth help it at all?' }
                },
                {
                  text: { vi: 'Do ma sát cánh quạt, không do dòng điện', en: 'Only blade friction, not electric heat' },
                  feedback: { vi: 'Chỗ ấm lên là vỏ động cơ, không phải cánh quạt. Con nghĩ xem trong động cơ có gì.', en: 'The warm part is the motor, not the blades. Think about what is inside the motor.' }
                }
              ]
          },
          {
            id: 'p8ce-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Trong bệnh viện, chỉ bác sĩ và nhân viên y tế được đào tạo mới vận hành máy sốc điện phát một xung điện rất ngắn qua lồng ngực để cấp cứu bệnh nhân bị rung tim. Đây là ứng dụng của tác dụng nào?',
              en: 'In hospitals, only trained doctors and medical staff operate a defibrillator that sends one very short pulse through the chest to treat a dangerous heart rhythm. Which effect is applied?'
            },
            explain: {
              vi: 'Xung điện tác động lên cơ tim để đưa nhịp đập về bình thường. Đó là một ứng dụng của tác dụng sinh lí trong y học. Con tuyệt đối không tự thử xung điện lên cơ thể.',
              en: 'The pulse acts on the heart muscle to bring back a normal rhythm. This is a medical use of the physiological effect. Never test electric pulses on the body yourself.'
            },
            options: [
              {
                text: { vi: 'Tác dụng sinh lí lên cơ tim người bệnh', en: 'Physiological effect on heart muscle' },
                feedback: { vi: 'Xung điện tác động lên một cơ quan sống, ở đây là tim.', en: 'The pulse acts on a living organ, here the heart.' },
                correct: true
              },
              {
                text: { vi: 'Tác dụng nhiệt làm nóng mạnh lồng ngực để tim đập trở lại', en: 'Thermal effect heating the chest strongly to restart the heart' },
                feedback: { vi: 'Làm nóng lồng ngực không đưa nhịp tim về bình thường. Con xem bác sĩ muốn thay đổi điều gì.', en: 'Heating the chest does not bring back a normal heart rhythm. Think about what the doctors want to change.' }
              },
              {
                text: { vi: 'Tác dụng hoá học trong mạch máu', en: 'Chemical effect inside blood' },
                feedback: { vi: 'Tác dụng hoá học dùng trong mạ điện hay tách kim loại, không dùng để kích nhịp tim.', en: 'Chemical effect is used for electroplating, not restoring heartbeats.' }
              }
            ]
          },
          {
            id: 'p8ce-a3',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Kể tên 2 thiết bị điện trong nhà con dùng tác dụng nhiệt có ích và nêu 1 quy tắc an toàn khi ở gần thiết bị điện tại nơi ẩm ướt (như nhà tắm, bếp).',
              en: 'Name 2 home appliances that use the thermal effect usefully, and state 1 safety rule around electrical devices in damp places like bathrooms or kitchens.'
            },
            explain: {
              vi: 'Nhiều đồ gia dụng khai thác tác dụng nhiệt như ấm đun siêu tốc, bàn là, nồi cơm điện; nước làm tăng nguy cơ bị điện giật, nên để đồ điện xa nước, không chạm vào đồ đang cắm điện và để người lớn cắm, rút điện.',
              en: 'Appliances like kettles, irons, and rice cookers use useful heating; water increases the risk of a shock, so keep appliances away from water, do not touch plugged-in ones, and let adults plug and unplug them.'
            },
            model: {
              vi: 'Hai thiết bị dùng tác dụng nhiệt có ích: ấm đun siêu tốc và nồi cơm điện (hoặc bàn là, lò nướng). Quy tắc an toàn: để đồ điện xa nước, không chạm vào đồ đang cắm điện (tay ướt càng nguy hiểm), và để người lớn cắm, rút điện 220 V.',
              en: 'Two appliances using useful heating: electric kettle and rice cooker (or iron, toaster). Safety rule: keep appliances away from water, do not touch plugged-in ones (wet hands are even more dangerous), and let adults handle 220 V plugs and outlets.'
            },
            points: [
              { vi: 'Nêu đúng 2 thiết bị dùng tác dụng nhiệt (ấm đun, bàn là, nồi cơm...)', en: 'Names 2 appliances using useful heating (kettle, iron, cooker)' },
              { vi: 'Nêu 1 quy tắc an toàn (để xa nước, không chạm đồ đang cắm điện, người lớn rút điện)', en: 'States 1 concrete damp-area safety rule (away from water, no touching plugged-in devices, adults handle outlets)' }
            ]
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'p8ce-r1',
            front: { vi: 'Bốn tác dụng chính của dòng điện trong Bài 23 là gì?', en: 'What are the four main effects of electric current in Lesson 23?' },
            back: { vi: 'Tác dụng nhiệt, tác dụng phát sáng, tác dụng hoá học và tác dụng sinh lí.', en: 'Thermal effect, light effect, chemical effect, and physiological effect.' }
          },
          {
            id: 'p8ce-r2',
            front: { vi: 'Nêu hai ưu điểm nổi bật của đèn LED so với đèn sợi đốt.', en: 'Give two key advantages of LED bulbs over filament bulbs.' },
            back: { vi: 'Tiết kiệm điện (ít toả nhiệt hao phí) và tuổi thọ rất cao so với đèn sợi đốt.', en: 'Energy-saving (very little wasted heat) and much longer lifespan than filament bulbs.' }
          },
          {
            id: 'p8ce-r3',
            front: { vi: 'Khi mạ đồng trong dung dịch copper(II) sulfate, vật cần mạ nối cực nào?', en: 'In copper(II) sulfate electroplating, which terminal connects to the object?' },
            back: { vi: 'Nối với cực âm (−) của nguồn điện.', en: 'Connect it to the negative (−) terminal of the power source.' }
          },
          {
            id: 'p8ce-r4',
            front: { vi: 'Tác dụng nhiệt có phải lúc nào cũng có ích không?', en: 'Is the thermal effect always useful?' },
            back: { vi: 'Không: có ích ở ấm đun, bàn là nhưng là hao phí ở quạt điện, máy tính, dây tải điện.', en: 'No: useful in kettles and irons, but wasted heat in fans, computers, and power lines.' }
          },
          {
            id: 'p8ce-r5',
            front: { vi: 'Vì sao không được chạm vào ổ cắm 220 V hay dây điện hở, nhất là khi tay ướt?', en: 'Why must you never touch a 220 V outlet or bare wire, especially with wet hands?' },
            back: { vi: 'Dòng điện lớn qua cơ thể gây co giật, ngừng thở và nguy hiểm tính mạng; mọi việc với điện lưới đều do người lớn xử lí.', en: 'Large current through the body causes shock, breathing arrest, and fatal injury; adults must handle mains electricity.' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
