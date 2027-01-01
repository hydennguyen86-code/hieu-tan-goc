/* b7-sting-insects - A wasp nearby, a rove beetle on your arm: why not swat? (Science 7, Lessons 33-34).
 * Original Vietnamese & English text, scenarios, and SVG diagrams.
 * Grounded in National Hospital of Dermatology (27/07/2026), Vietnam MOH / CDC Hung Yen (09/09/2025),
 * American Red Cross Scientific Advisory Council (stinger removal), Wager & Breed (2000), and Decree 200/2025/ND-CP.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', GREEN = '#15803d', RED = '#b91c1c', AMBER = '#b45309', BLUE = '#1d4ed8';

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function T(x, y, vi, en, o) {
    o = o || {};
    var fs = o.size || 21;
    var efs = Math.max(18, Math.round(fs * 0.86));
    var gap = Math.ceil(fs * 1.15);
    var anchor = o.anchor || 'middle';
    var weight = o.weight ? ' font-weight="' + o.weight + '"' : '';
    var fill = o.fill ? ' fill="' + o.fill + '"' : '';
    var enFill = o.enFill || '#475569';
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + x + '" y="' + y + '" text-anchor="' + anchor + '" font-size="' + fs + '"' + weight + fill + '>' + esc(vi) + '</text>' +
      '<text class="en" x="' + x + '" y="' + (y + gap) + '" text-anchor="' + anchor + '" font-size="' + efs + '" fill="' + enFill + '">' + esc(en) + '</text>' +
      '</g>';
  }
  function q(vi, en) { return { vi: vi, en: en }; }
  function search(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function pic(inner, h) {
    h = h || 210;
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>';
  }

  /* ---- Drawing parts (no text inside, so they may be scaled or turned) ---- */
  function at(x, y, s, inner, role, turn) {
    return '<g' + (role ? ' data-role="' + role + '"' : '') + ' transform="translate(' + x + ' ' + y + ')' + (turn ? ' rotate(' + turn + ')' : '') + ' scale(' + (s || 1) + ')">' + inner + '</g>';
  }
  function legs(d, col) { return '<path data-legs="6" d="' + d + '" fill="none" stroke="' + col + '" stroke-width="1.6" stroke-linecap="round"/>'; }

  /* Rove beetle seen from above, head on the right: 6 legs, 2 antennae, black–orange bands. line = outline on dark ground. */
  function miniBeetle(x, y, s, o) {
    o = o || {};
    var K = '#1e293b', O = '#ea580c', col = o.line || K, st = o.line ? ' stroke="' + o.line + '" stroke-width="1.2"' : '';
    return at(x, y, s, legs('M10 -4 L14 -11 M3 -5 L3 -12 M-4 -5 L-10 -11 M10 4 L14 11 M3 5 L3 12 M-4 5 L-10 11', col) +
      '<path d="M20 -2 Q25 -4 27 -8 M20 2 Q25 4 27 8" fill="none" stroke="' + col + '" stroke-width="1.2"/>' +
      '<ellipse cx="-20" cy="0" rx="5" ry="3.2" fill="' + K + '"' + st + '/>' +
      '<ellipse cx="-11" cy="0" rx="9" ry="4.4" fill="' + O + '"' + st + '/>' +
      '<rect x="-5" y="-5" width="13" height="10" rx="3" fill="' + K + '"' + st + '/>' +
      '<ellipse cx="11" cy="0" rx="5" ry="4.2" fill="' + O + '"' + st + '/>' +
      '<circle cx="18" cy="0" r="4" fill="' + K + '"' + st + '/>', 'beetle', o.turn);
  }

  /* The same beetle after a swat: body in two pieces, fluid (pederin) spreading. */
  function crushedBeetle(x, y, s) {
    return at(x, y, s, '<path d="M-30 4 Q-34 -12 -16 -11 Q-6 -20 6 -12 Q26 -16 28 0 Q34 12 16 12 Q4 20 -8 13 Q-24 18 -30 4 Z" fill="#fde047" stroke="#ca8a04" stroke-width="1.4" data-role="fluid"/>' +
      '<circle cx="-38" cy="-8" r="3" fill="#fde047" stroke="#ca8a04"/><circle cx="38" cy="12" r="3.4" fill="#fde047" stroke="#ca8a04"/><circle cx="30" cy="-16" r="2.6" fill="#fde047" stroke="#ca8a04"/>' +
      '<path d="M6 -4 L10 -11 M13 5 L18 10 M-8 5 L-13 11 M-14 -5 L-19 -10 M0 6 L0 12 M-4 -6 L-5 -12" stroke="#1e293b" stroke-width="1.6" stroke-linecap="round"/>' +
      '<ellipse cx="-20" cy="3" rx="5" ry="3" fill="#1e293b"/><ellipse cx="-12" cy="1" rx="8" ry="4" fill="#ea580c"/>' +
      '<rect x="1" y="-6" width="11" height="8" rx="3" fill="#1e293b"/><ellipse cx="15" cy="0" rx="4.6" ry="4" fill="#ea580c"/><circle cx="21" cy="3" r="3.8" fill="#1e293b"/>', 'crushed');
  }

  /* Wasp in flight, head on the right (dir = -1: on the left): 6 legs, narrow waist, striped pointed abdomen. */
  function miniWasp(x, y, s, dir) {
    s = s || 1;
    var K = '#1e293b';
    return '<g data-role="wasp" transform="translate(' + x + ' ' + y + ') scale(' + (dir || 1) * s + ' ' + s + ')">' +
      legs('M9 4 L12 10 M7 4 L8 11 M5 4 L4 11 M10 4 L14 9 M6 4 L6 10 M4 4 L1 10', K) +
      '<path d="M-19 1 Q-13 -7 -4 -6 Q2 -5 2 0 Q2 5 -4 6 Q-13 7 -19 1 Z" fill="#facc15" stroke="' + K + '" stroke-width="1.6"/>' +
      '<path d="M-11 -5 L-11 5.6 M-6 -6 L-6 6 M-1 -5.5 L-1 5.5" stroke="' + K + '" stroke-width="2.4"/>' +
      '<ellipse cx="-3" cy="-10" rx="4" ry="9" transform="rotate(-38 -3 -10)" fill="#e0f2fe" fill-opacity="0.9" stroke="#64748b"/>' +
      '<ellipse cx="4" cy="-11" rx="4" ry="9" transform="rotate(-14 4 -11)" fill="#e0f2fe" fill-opacity="0.9" stroke="#64748b"/>' +
      '<ellipse cx="7" cy="0" rx="5.4" ry="5" fill="#78350f" stroke="' + K + '"/>' +
      '<circle cx="15" cy="0" r="4.4" fill="#facc15" stroke="' + K + '" stroke-width="1.4"/><circle cx="16.4" cy="-1" r="1.3" fill="' + K + '"/>' +
      '<path d="M17 -4 Q20 -8 23 -8" fill="none" stroke="' + K + '" stroke-width="1.3"/></g>';
  }

  /* Person standing, (x, y) = between the feet; about 100 units tall. arm = 'up' points to the right. */
  function person(x, y, s, shirt, o) {
    o = o || {};
    return at(x, y, s, '<path d="M-6 -36 L-7 -2 M6 -36 L7 -2" stroke="#334155" stroke-width="9" stroke-linecap="round"/>' +
      '<path d="M-11 -62 L-19 -38" stroke="#fcd9b6" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M11 -62 L' + (o.arm === 'up' ? '30 -74' : '19 -38') + '" stroke="#fcd9b6" stroke-width="6" stroke-linecap="round"/>' +
      '<rect x="-13" y="-69" width="26" height="36" rx="8" fill="' + shirt + '"/>' +
      '<circle cx="0" cy="-83" r="13" fill="#fcd9b6" stroke="#b45309" stroke-width="1.4"/>' +
      '<path d="M-13 -84 Q-12 -99 0 -98 Q12 -99 13 -84 Q6 -91 -13 -84 Z" fill="' + (o.hair || '#3f2412') + '"/>' +
      '<circle cx="-4" cy="-82" r="1.5" fill="#1e293b"/><circle cx="4" cy="-82" r="1.5" fill="#1e293b"/><path d="M-4 -76 Q0 -73 4 -76" fill="none" stroke="#1e293b" stroke-width="1.4"/>', o.role || 'person');
  }

  /* Wasp nest hanging from (x, y). */
  function nest(x, y, s) {
    return at(x, y, s, '<path d="M0 0 L0 8" stroke="#78350f" stroke-width="5"/>' +
      '<path d="M-6 8 Q-28 14 -27 32 Q-26 52 0 56 Q26 52 27 32 Q28 14 6 8 Z" fill="#d6a35c" stroke="#78350f" stroke-width="2"/>' +
      '<path d="M-22 20 Q0 28 22 20 M-27 32 Q0 41 27 32 M-23 44 Q0 52 23 44" fill="none" stroke="#a16207" stroke-width="2"/>' +
      '<ellipse cx="8" cy="46" rx="5" ry="4" fill="#3f2412"/>', 'nest');
  }
  /* Hanging lamp bulb with rays, centre (x, y). */
  function bulb(x, y, r) {
    var s = '<circle cx="' + x + '" cy="' + y + '" r="' + r * 1.9 + '" fill="#fde047" fill-opacity="0.28"/><circle data-role="bulb" cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fde047" stroke="#ca8a04" stroke-width="2"/>';
    return s + '<rect x="' + (x - r * 0.45) + '" y="' + (y - r - 8) + '" width="' + r * 0.9 + '" height="9" rx="2" fill="#94a3b8"/>';
  }
  function band(fill, stroke, vi, en, col) {
    return '<rect x="12" y="12" width="376" height="58" rx="10" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>' + T(200, 36, vi, en, { size: 21, weight: 700, fill: col });
  }
  /* Picture cell 182 wide: picture on top, one bilingual label below. */
  function cell(x, y, fill, stroke, art, vi, en, col) {
    return '<rect x="' + x + '" y="' + y + '" width="182" height="126" rx="12" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>' + art + T(x + 91, y + 90, vi, en, { size: 21, weight: 700, fill: col || INK });
  }
  function windowPane(x, y, w, h) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3" fill="#1e3a8a" stroke="#78350f" stroke-width="4"/><circle cx="' + (x + w - 13) + '" cy="' + (y + 13) + '" r="6" fill="#fef9c3"/>';
  }

  /* ---- Hook SVG: rove beetle on a forearm under a desk lamp ---- */
  var picHook = pic(
    band('#fef3c7', '#d97706', 'Kiến ba khoang dưới đèn bàn', 'Rove beetle by desk lamp', AMBER) +
    '<polygon points="268,116 316,116 262,196 96,196" fill="#fde047" fill-opacity="0.3"/>' +
    '<rect x="12" y="194" width="376" height="12" rx="4" fill="#b08968"/>' +
    '<path d="M356 188 L364 126 L306 96" fill="none" stroke="#475569" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><rect x="326" y="186" width="58" height="10" rx="4" fill="#475569"/>' +
    '<polygon points="288,84 320,96 316,120 264,112" fill="#2563eb"/><ellipse cx="290" cy="117" rx="16" ry="6" fill="#fef08a"/>' +
    '<path d="M96 154 L206 160 Q222 158 236 164 L250 168 Q258 172 250 177 L226 182 L96 188 Z" fill="#fcd9b6" stroke="#d6a077" stroke-width="2"/>' +
    '<rect x="22" y="146" width="84" height="48" rx="12" fill="#2563eb"/>' +
    miniBeetle(160, 166, 1.25) +
    '<circle cx="52" cy="108" r="21" fill="#ffedd5" stroke="#ea580c" stroke-width="2.5"/>' +
    '<text x="52" y="116" text-anchor="middle" font-size="24" font-weight="800" fill="#ea580c">?</text>', 214);

  /* ---- Why Chain 1: Rove beetle ---- */
  var picBeetleLight = pic(
    band('#fef3c7', '#d97706', 'Bay về phía ánh đèn đêm', 'Flies toward night lamps', '#92400e') +
    '<rect x="12" y="78" width="376" height="120" rx="12" fill="#0f172a"/>' +
    bulb(322, 140, 22) +
    miniBeetle(76, 106, 1.1, { line: '#fde68a', turn: 7 }) + miniBeetle(120, 172, 1.1, { line: '#fde68a', turn: -9 }) + miniBeetle(212, 124, 1.1, { line: '#fde68a', turn: 9 }) +
    '<path d="M112 111 L176 119 M156 166 L262 149" stroke="#fde68a" stroke-width="3" stroke-dasharray="6 5"/>' +
    '<polygon points="272,147 261,143 263,154" fill="#fde68a"/>', 210);

  var picPederin = pic(
    '<rect x="12" y="14" width="182" height="190" rx="12" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>' +
    T(103, 40, 'Đập, miết', 'Swat, crush', { size: 21, weight: 700, fill: RED }) +
    crushedBeetle(103, 104, 1.2) +
    '<rect x="21" y="134" width="164" height="60" rx="8" fill="#ffffff" stroke="#dc2626" stroke-width="1.5"/>' +
    T(103, 159, 'Dính pederin', 'Pederin leaks', { size: 21, weight: 700, fill: RED }) +
    '<rect x="206" y="14" width="182" height="190" rx="12" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>' +
    T(297, 40, 'Thổi, gạt nhẹ', 'Blow, brush', { size: 21, weight: 700, fill: GREEN }) +
    '<polygon points="222,112 246,86 372,96 366,124" fill="#ffffff" stroke="#94a3b8" stroke-width="1.6"/>' +
    miniBeetle(302, 106, 1.1, { turn: 5 }) +
    '<rect x="215" y="134" width="164" height="60" rx="8" fill="#ffffff" stroke="#15803d" stroke-width="1.5"/>' +
    T(297, 159, 'Giữ nguyên', 'Body intact', { size: 21, weight: 700, fill: GREEN }), 218);

  var picScreenPrevent = (function () {
    var mesh = '';
    for (var i = 1; i < 8; i++) mesh += 'M' + (62 + i * 10) + ' 88 V142 ';
    for (var j = 1; j < 6; j++) mesh += 'M62 ' + (88 + j * 9) + ' H142 ';
    return pic(
      band('#e0f2fe', '#0284c7', 'Ngăn kiến ba khoang vào phòng', 'Keep rove beetles outside', BLUE) +
      cell(12, 80, '#dcfce7', '#15803d', windowPane(62, 88, 80, 54) + '<path data-role="mesh" d="' + mesh + '" stroke="#e2e8f0" stroke-width="1.3" fill="none"/>', 'Đóng cửa lưới', 'Close screen', GREEN) +
      cell(206, 80, '#dcfce7', '#15803d', windowPane(258, 90, 78, 50) + '<rect x="248" y="84" width="98" height="5" rx="2" fill="#78350f"/>' +
        '<path d="M252 88 H292 Q288 116 294 146 H252 Z M342 88 H302 Q306 116 300 146 H342 Z" fill="#818cf8" stroke="#4338ca" stroke-width="1.6"/><path d="M264 90 V145 M277 90 V145 M317 90 V145 M330 90 V145" stroke="#4338ca" stroke-width="1.2"/>', 'Kéo rèm cửa', 'Pull curtain', GREEN) +
      cell(12, 216, '#fef3c7', '#d97706', '<path d="M66 240 Q103 230 140 240 Q148 254 140 270 Q103 280 66 270 Q58 254 66 240 Z" fill="#ffffff" stroke="#64748b" stroke-width="2"/><path d="M78 252 Q103 246 128 252" fill="none" stroke="#cbd5e1" stroke-width="2"/>' +
        '<path d="M50 238 Q42 254 50 272 M40 242 Q34 254 40 268 M156 238 Q164 254 156 272 M166 242 Q172 254 166 268" fill="none" stroke="#b45309" stroke-width="2.4" stroke-linecap="round"/>', 'Giũ chăn gối', 'Shake bedding', AMBER) +
      cell(206, 216, '#fef3c7', '#d97706', '<path d="M246 230 H280 Q290 230 290 240 V244" fill="none" stroke="#64748b" stroke-width="8"/><path d="M290 250 V270" stroke="#0ea5e9" stroke-width="5" stroke-dasharray="7 4"/>' +
        '<rect x="308" y="256" width="46" height="22" rx="8" fill="#f9a8d4" stroke="#be185d" stroke-width="2"/><circle cx="314" cy="246" r="6" fill="#ffffff" stroke="#0ea5e9" stroke-width="1.6"/><circle cx="330" cy="240" r="8" fill="#ffffff" stroke="#0ea5e9" stroke-width="1.6"/><circle cx="345" cy="247" r="5" fill="#ffffff" stroke="#0ea5e9" stroke-width="1.6"/>', 'Rửa xà phòng', 'Wash with soap', AMBER), 354);
  })();

  /* ---- Why Chain 2: Wasps & bees (Rule 52 neutral emergency graphic) ---- */
  var picPheromone = pic(
    band('#fee2e2', '#dc2626', 'Mùi báo động quanh tổ ong', 'Alarm scent near the nest', RED) +
    '<path d="M286 84 H388" stroke="#78350f" stroke-width="8" stroke-linecap="round"/>' + nest(338, 86, 1) +
    '<circle data-role="wave" cx="116" cy="142" r="34" fill="none" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="6 4"/>' +
    '<circle data-role="wave" cx="116" cy="142" r="54" fill="none" stroke="#ef4444" stroke-width="2" stroke-dasharray="6 4"/>' +
    miniWasp(116, 144, 1.15) + miniWasp(258, 116, 1, -1) + miniWasp(222, 150, 1, -1) + miniWasp(272, 176, 1, -1), 210);

  var picWaspCalm = pic(
    '<rect x="12" y="14" width="182" height="200" rx="12" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>' +
    T(103, 40, 'Đứng yên', 'Stand still', { size: 21, weight: 700, fill: GREEN }) +
    miniWasp(162, 98, 0.85, -1) + person(108, 156, 0.76, '#2563eb') +
    '<path d="M78 148 H42" stroke="#15803d" stroke-width="4" stroke-dasharray="8 5"/><polygon points="26,148 42,140 42,156" fill="#15803d"/>' +
    T(103, 181, 'Đi chậm ra xa', 'Walk slowly', { size: 21, weight: 700, fill: INK }) +
    '<rect x="206" y="14" width="182" height="200" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
    T(297, 40, 'Thấy tổ ong', 'See a nest', { size: 21, weight: 700, fill: AMBER }) +
    '<path d="M318 80 H380" stroke="#78350f" stroke-width="6" stroke-linecap="round"/>' + nest(350, 82, 0.8) +
    person(232, 156, 0.8, '#7c3aed', { hair: '#111827', role: 'adult' }) + person(274, 156, 0.6, '#2563eb', { arm: 'up' }) +
    T(297, 181, 'Báo người lớn', 'Tell an adult', { size: 21, weight: 700, fill: INK }), 228);

  var picEmergency115 = pic(
    band('#fee2e2', '#dc2626', 'Theo dõi sau khi bị ong đốt', 'Watch closely after a sting', RED) +
    cell(12, 80, '#ffffff', '#dc2626', '<path d="M34 128 Q103 112 172 128 V146 H34 Z" fill="#fcd9b6" stroke="#d6a077" stroke-width="2"/><ellipse cx="96" cy="124" rx="18" ry="5" fill="#f87171"/>' +
      '<path d="M96 126 L98 108" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/><ellipse cx="99" cy="104" rx="5" ry="6" fill="#a16207"/>' +
      '<path d="M118 114 Q128 96 146 94" fill="none" stroke="#1d4ed8" stroke-width="3"/><polygon points="156,93 144,87 145,101" fill="#1d4ed8"/>', 'Lấy ngòi sớm', 'Stinger out fast', BLUE) +
    cell(206, 80, '#ffffff', '#dc2626', '<path d="M232 94 H262 Q272 94 272 104 V108" fill="none" stroke="#64748b" stroke-width="8"/><path d="M272 114 V142" stroke="#0ea5e9" stroke-width="5" stroke-dasharray="7 4"/>' +
      '<rect x="300" y="98" width="62" height="42" rx="10" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/><path d="M331 106 V132 M320 112 L342 126 M342 112 L320 126" stroke="#0369a1" stroke-width="2.6" stroke-linecap="round"/>', 'Rửa và chườm', 'Wash and cool') +
    cell(12, 216, '#ffffff', '#dc2626', '<circle cx="103" cy="251" r="27" fill="#fcd9b6" stroke="#b45309" stroke-width="2"/><path d="M76 248 Q78 222 103 223 Q128 222 130 248 Q112 232 76 248 Z" fill="#3f2412"/>' +
      '<path d="M88 249 l7 5 M95 249 l-7 5 M111 249 l7 5 M118 249 l-7 5" stroke="#1e293b" stroke-width="2"/><ellipse cx="103" cy="266" rx="11" ry="6" fill="#ef4444" stroke="#b91c1c" stroke-width="1.6"/><path d="M93 266 H113" stroke="#7f1d1d" stroke-width="1.6"/>' +
      '<path d="M144 238 q6 6 0 12 q-6 6 0 12 M156 238 q6 6 0 12 q-6 6 0 12" fill="none" stroke="#dc2626" stroke-width="2.4"/>', 'Dấu hiệu nặng', 'Severe signs', RED) +
    cell(206, 216, '#ffffff', '#dc2626', '<rect x="248" y="236" width="60" height="34" rx="5" fill="#f8fafc" stroke="#475569" stroke-width="2"/><path d="M308 246 H326 L338 258 V270 H308 Z" fill="#f8fafc" stroke="#475569" stroke-width="2"/><polygon points="313,250 324,250 332,258 313,258" fill="#bae6fd"/>' +
      '<rect x="248" y="255" width="60" height="6" fill="#dc2626"/><rect x="290" y="229" width="14" height="7" rx="3" fill="#2563eb"/><circle cx="264" cy="271" r="7" fill="#1e293b"/><circle cx="322" cy="271" r="7" fill="#1e293b"/>' +
      '<path d="M284 226 l-5 -4 M297 224 v-3 M310 226 l5 -4" stroke="#2563eb" stroke-width="2.4" stroke-linecap="round"/>', 'Cấp cứu y tế', 'Urgent care'), 354);

  /* ---- Summary figure: 2-row horizontal split, Rule 91 clean (text box x=104..380, w=276) ---- */
  var picSummary = pic(
    '<rect x="12" y="12" width="376" height="128" rx="12" fill="#fef9c3" stroke="#ca8a04" stroke-width="2.5"/>' +
    miniWasp(58, 78, 1.5) +
    '<rect x="104" y="18" width="276" height="116" rx="8" fill="#fefce8"/>' +
    T(242, 42, 'Ong: giữ tổ, báo động', 'Wasps: guard nest', { size: 21, weight: 700, fill: AMBER }) +
    T(242, 98, 'Bình tĩnh, tránh xa', 'Stay calm, step back', { size: 21, weight: 700, fill: INK }) +
    '<rect x="12" y="148" width="376" height="128" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>' +
    miniBeetle(56, 212, 1.4) +
    '<rect x="104" y="154" width="276" height="116" rx="8" fill="#f0f9ff"/>' +
    T(242, 178, 'Kiến: hướng ánh đèn', 'Beetles: seek light', { size: 21, weight: 700, fill: BLUE }) +
    T(242, 234, 'Thổi nhẹ, không đập', 'Blow off, do not swat', { size: 21, weight: 700, fill: INK }), 288);

  /* ---- Connect figure for b7si-a1: the field trap is shown working, the porch only asks where the lamp goes ---- */
  var picConnect = pic(
    band('#ede9fe', '#7c3aed', 'Cùng tập tính hướng ánh đèn', 'Same light-seeking habit', '#6d28d9') +
    '<rect x="12" y="80" width="182" height="222" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
    T(103, 106, 'Ngoài đồng', 'In the field', { size: 21, weight: 700, fill: AMBER }) +
    '<rect x="20" y="142" width="166" height="96" rx="6" fill="#0f172a"/>' +
    '<path d="M20 238 V228 L28 214 L34 230 L42 212 L48 230 L56 214 L62 230 L70 212 L76 230 L84 214 L88 230 H122 L128 214 L134 230 L142 212 L148 230 L156 214 L162 230 L170 212 L178 230 L186 216 V238 Z" fill="#4d7c0f"/>' +
    '<path d="M105 180 V234" stroke="#94a3b8" stroke-width="4"/><path d="M86 200 H124 L116 212 H94 Z" fill="#38bdf8" stroke="#e2e8f0" stroke-width="1.6"/>' + bulb(105, 172, 11) +
    miniBeetle(46, 160, 0.72, { line: '#fde68a', turn: 14 }) + miniBeetle(48, 194, 0.72, { line: '#fde68a', turn: -18 }) + miniBeetle(160, 164, 0.72, { line: '#fde68a', turn: 172 }) +
    T(103, 264, 'Đèn bẫy hút', 'Trap attracts', { size: 21, weight: 700, fill: INK }) +
    '<rect x="206" y="80" width="182" height="222" rx="12" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>' +
    T(297, 106, 'Ngoài hiên', 'On the porch', { size: 21, weight: 700, fill: GREEN }) +
    '<rect x="214" y="142" width="166" height="96" rx="6" fill="#0f172a"/><rect x="214" y="142" width="166" height="8" fill="#b91c1c"/><path d="M220 150 V238 M374 150 V238" stroke="#92400e" stroke-width="6"/><rect x="214" y="232" width="166" height="6" fill="#a8a29e"/>' +
    '<path d="M262 206 V232 M332 206 V232" stroke="#d6a35c" stroke-width="5"/><rect x="250" y="200" width="94" height="8" rx="3" fill="#d6a35c"/><path d="M284 188 H310 Q308 200 297 200 Q286 200 284 188 Z" fill="#ffffff"/><ellipse cx="297" cy="188" rx="13" ry="4" fill="#fef9c3"/><ellipse cx="264" cy="198" rx="9" ry="3" fill="#86efac"/><ellipse cx="330" cy="198" rx="9" ry="3" fill="#fdba74"/>' +
    T(297, 264, 'Đèn đặt ở đâu?', 'Lamp: where?', { size: 21, weight: 700, fill: INK }), 314);

  /* ---- a2: laundry left out on a balcony in the rainy season; no beetle is drawn (it would give the answer away) ---- */
  var picLaundry = pic(
    band('#e0f2fe', '#0284c7', 'Mùa mưa: đồ phơi tới tối', 'Rainy season: laundry left out', '#075985') +
    '<rect x="12" y="78" width="376" height="140" rx="12" fill="#1e293b"/>' +
    '<path d="M36 112 Q36 98 52 100 Q58 86 74 92 Q90 88 92 102 Q104 104 100 114 Z" fill="#94a3b8"/><path d="M46 120 l-4 10 M62 120 l-4 10 M78 120 l-4 10 M92 120 l-4 10" stroke="#7dd3fc" stroke-width="2.6" stroke-linecap="round"/>' +
    '<rect x="318" y="100" width="58" height="104" fill="#fde68a" stroke="#92400e" stroke-width="4"/><path d="M347 102 V202" stroke="#92400e" stroke-width="3"/>' + bulb(296, 104, 9) +
    '<path data-role="line" d="M112 118 H280" stroke="#e2e8f0" stroke-width="2.4"/>' +
    '<path data-role="cloth" d="M128 118 H164 L176 130 L168 138 L162 134 V166 H130 V134 L124 138 L116 130 Z" fill="#f472b6" stroke="#9d174d" stroke-width="1.6"/>' +
    '<path data-role="cloth" d="M188 118 H220 L222 172 H208 L204 136 L200 172 H186 Z" fill="#60a5fa" stroke="#1e40af" stroke-width="1.6"/>' +
    '<path data-role="cloth" d="M234 118 H270 V160 H234 Z" fill="#fef9c3" stroke="#a16207" stroke-width="1.6"/><path d="M234 150 H270" stroke="#a16207" stroke-width="2"/>' +
    '<path d="M12 206 H388 M12 182 H312" stroke="#cbd5e1" stroke-width="4"/><path d="M24 182 V206 M56 182 V206 M88 182 V206 M120 182 V206 M152 182 V206 M184 182 V206 M216 182 V206 M248 182 V206 M280 182 V206 M308 182 V206" stroke="#cbd5e1" stroke-width="3"/>', 230);

  KL.registerLesson({
    id: 'b7-sting-insects',
    version: 2,
    minutes: 30,
    summary: q(
      'Vì sao đập một con ong gần tổ có thể gọi cả đàn tới, còn đập kiến ba khoang trên tay lại dễ làm bỏng rát da?',
      'Why can swatting a wasp near its nest draw a swarm, and why does crushing a rove beetle burn your skin?'
    ),

    terms: [
      { vi: 'pheromone báo động', en: 'alarm pheromone', note: q('chất mùi ong mật, ong vò vẽ tiết ra khi bị đe doạ để gọi đàn bảo vệ tổ', 'chemical scent released by honeybees or wasps under threat to recruit defenders') },
      { vi: 'tập tính bảo vệ tổ', en: 'nest-defence behaviour', note: q('phản ứng tấn công kẻ xâm nhập quanh tổ ở các loài ong sống thành đàn', 'defensive response against intruders near the nest in social bees and wasps') },
      { vi: 'kiến ba khoang', en: 'rove beetle (Paederus)', note: q('côn trùng thân đen–cam bay về phía ánh đèn đêm, không cắn nhưng chứa pederin', 'black-and-orange beetle drawn to night lamps; does not bite but carries pederin') },
      { vi: 'pederin', en: 'pederin', note: q('độc tố trong dịch cơ thể kiến ba khoang gây viêm da khi thân bị dập nát', 'toxin inside rove beetle body fluid causing skin inflammation if crushed') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Bệnh viện Đại học Y dược TP.HCM', verified: '2026-12-21',
        title: q('Mối nguy hiểm từ kiến ba khoang (BV ĐH Y Dược TP.HCM)', 'The danger of rove beetles (UMC Hospital HCMC, Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=TYs5Ugss_CE' },
      { kind: 'video', lang: 'vi', source: 'VTV5', verified: '2026-12-21',
        title: q('Đừng tự đắp lá khi bị kiến ba khoang (VTV5)', 'Rove beetle burns: don\'t self-treat with folk remedies (VTV5, Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=0p39dxQiLq0' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Pheromone báo động ở ong (tiếng Anh)', 'Bee and wasp alarm pheromone explained'), url: search('honeybee wasp alarm pheromone defense explained students') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Kiến ba khoang Paederus và pederin (tiếng Anh)', 'Paederus rove beetle dermatitis explained'), url: search('Paederus rove beetle pederin why not crush') }
    ],

    steps: {
      /* 1. HOOK ----------------------------------------------------------- */
      hook: {
        scenario: q(
          'Buổi tối mùa mưa, con đang học bài dưới đèn bàn cạnh cửa sổ mở. Một con kiến ba khoang thân đen–cam bất ngờ bò lên cánh tay con.',
          'On a rainy evening, you study under a desk lamp by an open window. A black-and-orange rove beetle crawls onto your forearm.'
        ),
        figure: {
          svg: picHook,
          alt: q('Con kiến ba khoang thân đen–cam bò trên cẳng tay dưới ánh đèn bàn, bên cạnh có dấu hỏi.', 'A black-and-orange rove beetle on a forearm under a desk lamp, with a question mark.')
        },
        prompt: q('Phản xạ nào giúp da con an toàn nhất lúc này?', 'Which reaction keeps your skin safest right now?'),
        options: [
          { text: q('Đập thật mạnh ngay tại chỗ để nó chết, khỏi kịp cắn con', 'Swat it hard on your arm so it cannot bite your skin') },
          { text: q('Giữ bình tĩnh, thổi nhẹ hoặc dùng tờ giấy gạt nó ra xa', 'Stay calm and blow it off or brush it off with paper') },
          { text: q('Miết chặt bằng ngón tay rồi lau khô lại bằng khăn giấy', 'Squash it firmly with a finger, then wipe with tissue') },
          { text: q('Bật thêm đèn phòng thật sáng để nó sợ ánh sáng bay đi', 'Turn on brighter room lights so it gets scared away') }
        ],
        answer: 1,
        reveal: q(
          'Kiến ba khoang không cắn và không đốt. Đập hoặc miết làm vỡ thân khiến độc tố pederin dính lên da; thổi hoặc dùng giấy gạt nhẹ giúp nó rời đi an toàn.',
          'Rove beetles do not bite or sting. Crushing releases pederin toxin onto skin; blowing or brushing with paper removes it safely.'
        )
      },

      /* 2. EXPLORE -------------------------------------------------------- */
      explore: {
        intro: q(
          'Trò có hai màn. Màn 1: đóng mở cửa lưới, rèm và đèn cửa sổ để xem số kiến ba khoang bay vào (số giả sử). Màn 2: chọn cách ứng xử khi ong bay gần tổ.',
          'There are two tabs. Tab 1: toggle the screen, curtain and window lamp to see how many rove beetles enter (model count). Tab 2: choose how to react when a wasp flies near its nest.'
        ),
        widget: 'b7-sting-insects/insect-guard',
        tasks: [
          {
            id: 'task-room-zero',
            auto: true,
            text: q('Ở màn **Phòng học ban đêm**, điều chỉnh cửa lưới, rèm hoặc đèn để số kiến ba khoang bay vào bằng 0.', 'In **Night study room**, adjust the screen, curtain or lamp until 0 rove beetles enter.')
          },
          {
            id: 'task-wasp-calm',
            auto: true,
            text: q('Chuyển sang màn **Ong gần tổ** và chọn cách không kích hoạt mùi báo động.', 'Switch to **Wasp near nest** and pick the action that avoids alarm scent.')
          }
        ]
      },

      /* 3. WHY ------------------------------------------------------------ */
      why: {
        blocks: [
          {
            type: 'text',
            text: q(
              'Kiến ba khoang và ong gây hại theo hai cơ chế sinh học khác hẳn nhau, nhưng cả hai đều an toàn hơn khi con không đập.',
              'Rove beetles and wasps harm us through two different biological mechanisms, yet both are safer when you do not swat.'
            )
          },
          {
            type: 'chain',
            title: q('Kiến ba khoang: hướng ánh đèn và độc tố pederin', 'Rove beetles: drawn to light and pederin toxin'),
            items: [
              {
                svg: picBeetleLight,
                alt: q('Ban đêm, các con kiến ba khoang bay theo mũi tên về phía bóng đèn sáng.', 'At night, rove beetles fly along an arrow toward a bright lamp.'),
                text: q('Kiến ba khoang có tập tính bay về phía ánh đèn ban đêm, nhất là vào mùa mưa ẩm và mùa thu hoạch lúa.', 'Rove beetles fly toward night lamps, especially during humid rainy months and rice harvest.')
              },
              {
                svg: picPederin,
                alt: q('Trái: kiến bị đập, miết nát, dịch chứa pederin loang ra. Phải: kiến được gạt sang tờ giấy, thân còn nguyên.', 'Left: a swatted beetle, crushed, with pederin fluid spreading. Right: a beetle brushed onto paper, body intact.'),
                text: q('Kiến ba khoang không cắn; khi bị đập nát, dịch trong thân chứa pederin gây viêm rát da.', 'Rove beetles do not bite; when crushed, their body fluid carries pederin, which burns the skin.')
              },
              {
                svg: picScreenPrevent,
                alt: q('Bốn hình: đóng cửa lưới, kéo rèm cửa, giũ chăn gối và rửa bằng xà phòng.', 'Four pictures: close the window screen, pull the curtain, shake bedding and wash with soap.'),
                text: q('Phòng tránh: đóng cửa lưới, kéo rèm, giũ chăn gối; lỡ chạm thì rửa ngay bằng nước sạch và xà phòng.', 'Prevention: close screens, pull curtains, shake bedding; if touched, wash at once with soap and clean water.')
              }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'b7si-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: q('Kiến ba khoang để lại vệt đỏ rát ở mặt trong cẳng tay Hoa. Hôm sau, chỗ bắp tay áp vào vệt đó khi gập tay cũng đỏ rát. Vì sao?', 'A rove beetle left a burning red streak on Hoa’s inner forearm. The next day, the spot on the upper arm that presses on it when the elbow bends burns too. Why?'),
              options: [
                { text: q('Độc tố còn sót trên da dính sang chỗ da áp vào', 'Leftover toxin on the skin rubbed onto that spot'), correct: true,
                  feedback: q('Đúng! Dịch còn sót trên da có thể dính sang chỗ khác. Vì vậy phải rửa sớm bằng xà phòng.', 'Right! Leftover fluid can pass to another spot. That is why washing early with soap matters.') },
                { text: q('Con kiến ở lại cắn thêm chỗ thứ hai ban đêm', 'The beetle stayed and bit a second spot at night'),
                  feedback: q('Kiến ba khoang không cắn. Hai chỗ đỏ nằm đúng nơi da chạm vào nhau.', 'Rove beetles do not bite. The two marks sit exactly where skin meets skin.') },
                { text: q('Vết đỏ là bệnh lây, tự lan dần khắp cánh tay', 'It is an infection creeping along the whole arm'),
                  feedback: q('Nếu tự lan thì vết phải nối liền nhau, không nhảy sang đúng chỗ da áp vào.', 'A creeping mark would be joined up. It would not jump to the exact spot that touches.') }
              ],
              explain: q('Độc tố gây rát ở chỗ nào nó dính vào. Rửa sớm và không gãi giúp độc tố không dính sang vùng da khác, nhất là mắt.', 'The toxin burns wherever it touches. Washing early and not scratching keep it off other skin, above all the eyes.')
            }
          },
          {
            type: 'chain',
            title: q('Ong mật, ong vò vẽ: bảo vệ tổ và xử trí khi bị đốt', 'Honeybees and wasps: nest defence and sting care'),
            items: [
              {
                svg: picPheromone,
                alt: q('Một con ong gần tổ, quanh nó có vòng nét đứt là mùi báo động; ba con ong khác từ tổ bay tới.', 'One wasp near its nest with dashed rings of alarm scent around it; three nestmates fly over from the nest.'),
                text: q('Khi bị đập hoặc đốt gần tổ, ong mật và ong vò vẽ tiết pheromone báo động gọi đàn từ tổ lao tới.', 'When swatted or stinging near a nest, honeybees and wasps release alarm pheromones recruiting nestmates.')
              },
              {
                svg: picWaspCalm,
                alt: q('Trái: đứng yên và đi chậm ra xa khi ong bay quanh. Phải: thấy tổ ong thì báo người lớn.', 'Left: stand still and walk away slowly when a wasp nears. Right: report nests to an adult.'),
                text: q('Vài con bay quanh: đi chậm ra xa. Cả đàn lao ra đốt: che đầu mặt, chạy nhanh vào nhà, đóng cửa.', 'A few flying nearby: walk slowly away. A whole swarm attacking: shield your head and face, run indoors and shut the door.')
              },
              {
                svg: picEmergency115,
                alt: q('Bốn hình: lấy ngòi sớm; rửa và chườm mát; dấu hiệu nặng như môi sưng, chóng mặt; xe cấp cứu y tế.', 'Four pictures: take the stinger out fast; wash and cool; severe signs such as swollen lips and dizziness; an ambulance for urgent care.'),
                text: q('Còn ngòi ong: nhờ người lớn lấy ra càng nhanh càng tốt bằng cách thuận tiện; theo dõi dấu hiệu nặng.', 'If a honeybee stinger stays in the skin, ask an adult to remove it as fast as possible by any easy method; watch for systemic reactions needing emergency care.')
              }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'b7si-c2',
              type: 'mcq',
              kind: 'explain',
              prompt: q('An vừa bị ong vò vẽ đốt ngay cạnh tổ. Một bạn bảo đứng lại đó soi vết đốt cho kỹ. Vì sao nên rời xa tổ trước đã?', 'A wasp has just stung An right beside its nest. A friend says to stop there and look closely at the sting. Why move away from the nest first?'),
              options: [
                { text: q('Nọc ở vết đốt mới mang mùi báo động, gọi thêm ong', 'Venom from the fresh sting has alarm scent that calls more'), correct: true,
                  feedback: q('Đúng! Nọc vừa tiết ra có mùi báo động. Còn ở cạnh tổ thì dễ bị đốt thêm.', 'Right! Freshly released venom carries alarm scent. Staying beside the nest risks more stings.') },
                { text: q('Nọc chỉ ngấm vào da khi người bị đốt đứng yên', 'Venom soaks into the skin only while you stand still'),
                  feedback: q('Nọc vào da ngay lúc bị đốt, đứng hay đi đều vậy. Điều cần tránh là ở gần tổ.', 'Venom goes in at the moment of the sting, standing or walking. The thing to avoid is staying near the nest.') },
                { text: q('Ong chỉ đốt người đứng yên, không đốt người đang đi', 'Wasps sting people standing still, never people walking'),
                  feedback: q('Ong đốt vì thấy tổ bị đe doạ, dù người đó đứng hay đi. Khoảng cách tới tổ mới quan trọng.', 'Wasps sting because the nest seems threatened, whether you stand or walk. Distance from the nest is what matters.') }
              ],
              explain: q('Mùi báo động bật tập tính bảo vệ tổ ở những con ong gần đó. Đi xa tổ trước, rồi mới báo người lớn về tổ ong và vết đốt. Cả đàn đuổi theo thì chạy vào nhà, đừng nhảy xuống nước.', 'Alarm scent switches on nest defence in wasps nearby. Move away first, then tell an adult about the nest and the sting. If the swarm chases you, run indoors; do not jump into water.')
            }
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q(
              '**Ngộ nhận:** "Kiến ba khoang cắn rất đau nên phải đập chết ngay." Thực tế, kiến ba khoang không cắn và không đốt; chính việc đập nát làm pederin dính ra da.',
              '**Myth:** "Rove beetles bite hard so you must crush them." In fact, they do not bite or sting; crushing releases pederin onto skin.'
            )
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q(
              'Bị ong đốt hay dính kiến: **báo người lớn ngay**, không gãi, không dụi mắt. **Khó thở, sưng môi hoặc mặt, chóng mặt, ngất** hoặc bị nhiều vết đốt là dấu hiệu nặng: báo người lớn và gọi **115** ngay.',
              'Stung, or touched a rove beetle: **tell an adult right away**; do not scratch or rub your eyes. **Trouble breathing, swollen lips or face, dizziness, fainting** or many stings are severe signs: tell an adult and call **115** at once.'
            )
          }
        ]
      },

      /* 4. SUMMARY -------------------------------------------------------- */
      summary: {
        figure: {
          svg: picSummary,
          alt: q('Hai hàng ngang: trên là ong giữ tổ và báo động nên bình tĩnh tránh xa; dưới là kiến ba khoang hướng ánh đèn nên thổi nhẹ, không đập.', 'Two horizontal rows: top row for wasps (guard nest, stay calm, step back); bottom row for rove beetles (seek light, blow off, do not swat).'),
          caption: q('Hai tập tính cần nhớ để tránh bị đốt và viêm da.', 'Two insect behaviours to remember for safety.')
        },
        keyPoints: [
          { svg: picBeetleLight, alt: q('Kiến ba khoang bay về phía đèn đêm.', 'Rove beetles flying toward a night lamp.'), text: q('Kiến ba khoang có tập tính bay về phía ánh đèn vào ban đêm.', 'Rove beetles tend to fly toward light sources at night.') },
          { svg: picPederin, alt: q('So sánh đập miết và thổi gạt nhẹ.', 'Comparing crushing against blowing off.'), text: q('Độc tố pederin nằm trong thân kiến ba khoang, không phải từ vết cắn.', 'Pederin sits inside the beetle\'s body rather than coming from a bite.') },
          { svg: picPheromone, alt: q('Ong gần tổ phát mùi báo động gọi đàn.', 'Wasp near nest emitting alarm pheromone.'), text: q('Đập ong gần tổ dễ phát mùi báo động gọi thêm ong tới.', 'Swatting near a nest can release alarm scent drawing nestmates.') },
          { svg: picWaspCalm, alt: q('Đứng yên đi chậm và báo người lớn khi thấy tổ.', 'Stand still, walk slowly and report nests.'), text: q('Vài con ong: đi chậm ra xa. Cả đàn đuổi: chạy nhanh vào nhà.', 'A few wasps: walk slowly away. A whole swarm chasing: run indoors.') },
          { svg: picEmergency115, alt: q('Lấy ngòi sớm và theo dõi dấu hiệu nặng sau ong đốt.', 'Prompt stinger removal and watching for severe signs.'), text: q('Sau ong đốt, cần lấy ngòi sớm và theo dõi dấu hiệu bất thường.', 'After a sting, remove any stinger fast and watch for unusual signs.') }
        ],
        links: [
          {
            lesson: 'b7-responses',
            note: q('Bài trước dạy côn trùng bay về phía ánh đèn (đèn bẫy ngoài đồng); bài này dùng đúng tập tính đó ở trong nhà, cộng thêm tập tính bảo vệ tổ của ong.', 'The earlier lesson showed insects flying to field light traps; this lesson applies the same habit indoors alongside wasp nest defence.')
          },
          {
            lesson: 'b7-reproduction',
            note: q('Ong mật giúp cây trồng thụ phấn rất có ích, nên ta chỉ giữ khoảng cách chứ không tự ý phá tổ ong.', 'Honeybees play a vital role pollinating crops, so we keep our distance instead of destroying nests.')
          },
          {
            lesson: 'b6-animals',
            note: q('Ôn lại nhóm Chân khớp và vai trò đa dạng của côn trùng trong tự nhiên.', 'Review arthropods and the diverse roles of insects in nature.')
          }
        ]
      },

      /* 5. PRACTICE ------------------------------------------------------- */
      practice: {
        questions: [
          {
            id: 'b7si-p1',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Minh bị đốt ở tay, nhìn kỹ không thấy ngòi nên nói: “Không có ngòi thì không phải ong, khỏi cần theo dõi.” Minh sai ở đâu?', 'Minh is stung on the hand, sees no stinger and says: “No stinger means it was not a bee or wasp, so no need to watch it.” Where is Minh wrong?'),
            options: [
              { text: q('Ong vò vẽ thường không để lại ngòi trên da', 'Wasps usually leave no stinger in the skin'), correct: true,
                feedback: q('Đúng! Không thấy ngòi vẫn có thể là ong vò vẽ. Vẫn phải báo người lớn và theo dõi.', 'Right! With no stinger it may still be a wasp. Tell an adult and keep watching.') },
              { text: q('Ngòi ong nào cũng tự tan hết sau vài giây', 'Every stinger melts away in a few seconds'),
                feedback: q('Ngòi không tan. Ngòi ong mật có ngạnh nên thường mắc lại trên da.', 'Stingers do not melt. A honeybee’s is barbed, so it usually stays in the skin.') },
              { text: q('Không có ngòi thì nọc cũng chưa vào da được', 'With no stinger, no venom can enter the skin'),
                feedback: q('Nọc vào da ngay lúc đốt, dù ngòi có ở lại hay không.', 'Venom goes in at the moment of the sting, whether or not the stinger stays.') }
            ],
            explain: q('Ong mật thường để lại ngòi, ong vò vẽ thường thì không. Dù có ngòi hay không, vẫn cần theo dõi dấu hiệu nặng.', 'Honeybees usually leave a stinger; wasps usually do not. Either way, watch for severe signs.')
          },
          {
            id: 'b7si-p2',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Quả bóng lăn tới ngay dưới tổ ong vò vẽ ở mái hiên. Con định rón rén vào nhặt, không chạm vào tổ. Điều nào đúng?', 'The ball rolls right under a wasp nest on the eaves. You plan to tiptoe in and pick it up without touching the nest. Which is true?'),
            options: [
              { text: q('Ong canh tổ vẫn có thể lao ra khi con tới sát tổ', 'Guard wasps may still rush out when you come that close'), correct: true,
                feedback: q('Đúng! Chỉ cần có người tới sát tổ là ong đã có thể bảo vệ tổ. Bỏ bóng lại, nhờ người lớn.', 'Right! Someone close to the nest can be enough to set off its defence. Leave the ball and ask an adult.') },
              { text: q('Ong chỉ lao ra khi tổ bị đập hay bị bóng va trúng', 'Wasps come out only if a hand or the ball hits the nest'),
                feedback: q('Va vào tổ làm ong dễ đốt hơn, nhưng tới sát tổ cũng đủ làm chúng lao ra.', 'Hitting the nest makes stings likelier, but coming close can also bring them out.') },
              { text: q('Ban ngày cả đàn đi kiếm ăn nên trong tổ không còn ong', 'By day the whole colony is out feeding, so nobody is home'),
                feedback: q('Ban ngày tổ vẫn có ong. Nhiều con ra vào suốt ngày.', 'There are wasps at the nest by day too. Many come and go all day.') }
            ],
            explain: q('Ong bảo vệ cả vùng quanh tổ, không chỉ bảo vệ mình. Giữ khoảng cách là cách an toàn nhất.', 'Wasps defend the area round the nest, not only themselves. Keeping your distance is safest.')
          },
          {
            id: 'b7si-p3',
            type: 'order',
            kind: 'real-world',
            prompt: q('Xếp đúng thứ tự 4 bước theo thời gian khi thấy kiến ba khoang đậu trên cổ tay con.', 'Put these 4 steps in chronological order when you spot a rove beetle on your wrist.'),
            items: [
              { text: q('Thổi nhẹ hoặc dùng tờ giấy gạt kiến ba khoang rơi khỏi cổ tay mà không đập', 'Gently blow or brush the rove beetle off your wrist with paper without crushing it') },
              { text: q('Rửa sạch ngay vùng da vừa tiếp xúc bằng nước sạch và xà phòng', 'Wash the contacted skin right away with clean water and soap') },
              { text: q('Theo dõi vùng da trong vài giờ xem có đỏ rát hay nổi mụn nước không', 'Watch the skin over the next few hours for redness, burning or blisters') },
              { text: q('Đi khám bác sĩ nếu da đỏ rát nhiều, lan rộng hoặc ở gần vùng mắt', 'See a doctor if the skin grows painful, spreads or is near the eyes') }
            ],
            wrongFeedback: q('Nghĩ xem: việc nào phải làm khi con kiến còn trên da, việc nào phải chờ vài giờ mới biết.', 'Think: which step comes while the beetle is still on your skin, and which one takes hours to show?'),
            explain: q('Gạt kiến không làm dập thân rồi rửa sớm bằng xà phòng giúp loại bỏ pederin và hạn chế viêm da.', 'Removing the beetle intact and washing promptly with soap removes pederin and limits irritation.')
          },
          {
            id: 'b7si-p4',
            type: 'classify',
            kind: 'real-world',
            prompt: q('Xếp mỗi hành động sau vào nhóm Nên làm hay Tránh làm.', 'Sort each action into Do or Avoid.'),
            buckets: [
              { id: 'do', label: q('Nên làm', 'Do') },
              { id: 'avoid', label: q('Tránh làm', 'Avoid') }
            ],
            items: [
              { text: q('Dùng giấy nhặt xác kiến ba khoang rồi rửa tay kỹ', 'Pick up a dead rove beetle with paper, then wash your hands well'), bucket: 'do', feedback: q('Thân kiến giập ra là độc tố dính vào tay, nên dùng giấy thay vì tay trần.', 'A crushed body leaves toxin on your fingers, so use paper instead of bare hands.') },
              { text: q('Khua tay mạnh đập con ong đang bay gần bàn ăn ngoài sân', 'Wave your arms and swat a wasp flying near an outdoor table'), bucket: 'avoid', feedback: q('Khua tay đập dễ kích thích ong đốt; nếu ở gần tổ, mùi báo động còn có thể gọi thêm ong tới.', 'Swatting can provoke a sting; near a nest, alarm scent may also recruit nestmates.') },
              { text: q('Báo người lớn ngay khi phát hiện tổ ong vò vẽ dưới mái hiên', 'Tell an adult right away on spotting a wasp nest under the eaves'), bucket: 'do', feedback: q('Người lớn sẽ liên hệ đơn vị chuyên môn xử lí an toàn.', 'Adults can arrange safe removal by trained responders.') },
              { text: q('Tự giã lá cây hoặc bôi kem đánh răng lên vệt rát do kiến', 'Apply crushed folk leaves or toothpaste onto a rove beetle rash'), bucket: 'avoid', feedback: q('Tự đắp lá hay bôi kem đánh răng không trị được pederin mà còn dễ làm vết viêm nặng hơn.', 'Folk leaves or toothpaste cannot neutralise pederin and can worsen skin irritation or infection.') },
              { text: q('Chọc gậy vào tổ ong trên cây cho tổ rơi xuống đất', 'Poke a tree wasp nest with a stick to knock it down'), bucket: 'avoid', feedback: q('Chọc phá tổ kích hoạt tập tính bảo vệ tổ cực kỳ nguy hiểm.', 'Poking a nest provokes a dangerous colony defence.') },
              { text: q('Đậy kín cốc nước ngọt khi ngồi ăn ngoài sân', 'Keep sweet drinks covered when eating outdoors'), bucket: 'do', feedback: q('Nước ngọt hút ong tới, và ong có thể chui vào cốc.', 'Sweet drinks attract bees and wasps, and one may crawl into the cup.') }
            ],
            explain: q('Không chạm tay trần vào kiến ba khoang, đừng thu hút hay chọc giận ong, thấy tổ thì báo người lớn, và không tự bôi lá hay kem.', 'Do not touch rove beetles with bare hands, do not attract or provoke wasps, tell an adult about nests, and never put on leaves or creams yourself.')
          },
          {
            id: 'b7si-p5',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Một bạn bị ong đốt ở cổ, bắt đầu chóng mặt và sưng môi nhưng chưa rõ loài ong nào. Con cần làm gì ngay?', 'A friend is stung on the neck and gets dizzy with swollen lips, species unknown. What should you do right away?'),
            options: [
              { text: q('Báo người lớn và gọi cấp cứu 115 ngay lúc đó', 'Tell an adult and call 115 straight away'), correct: true,
                feedback: q('Đúng. Dù chưa biết loài ong, sưng môi và chóng mặt là dấu hiệu nặng, cần cấp cứu ngay.', 'Right. Even without knowing the species, swollen lips and dizziness are severe signs and need emergency care now.') },
              { text: q('Cho bạn nằm nghỉ một giờ rồi mới xem lại sau', 'Let your friend rest an hour, then check'),
                feedback: q('Sưng môi và chóng mặt là dấu hiệu phản ứng nặng có thể diễn tiến rất nhanh, không được chờ.', 'Swollen lips and dizziness signal a serious reaction that can worsen rapidly; never wait.') },
              { text: q('Tìm con ong để biết đúng loài rồi mới báo sau', 'Find the insect to name it, then tell someone'),
                feedback: q('Cấp cứu dựa vào triệu chứng của người bị đốt, không phí thời gian đuổi bắt ong.', 'Emergency care goes by the symptoms; never waste time or risk more stings chasing the insect.') }
            ],
            explain: q('Khi chưa rõ loài ong nhưng đã có dấu hiệu nặng (khó thở, sưng môi mặt, chóng mặt, ngất), luôn báo người lớn và gọi 115 ngay.', 'Even when the species is unknown, severe signs (trouble breathing, swollen lips or face, dizziness, fainting) always mean telling an adult and calling 115 at once.')
          }
        ]
      },

      /* 6. APPLY ---------------------------------------------------------- */
      apply: {
        intro: q('Vận dụng tập tính côn trùng vào bữa tối ngoài hiên, quần áo phơi mùa mưa và cách xử lí khi da bị rát.', 'Apply insect behaviour to porch dinners, rainy-season laundry and care for burning skin.'),
        questions: [
          {
            id: 'b7si-a1',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: picConnect,
              alt: q('Hai cảnh ban đêm. Trái: ngoài đồng, côn trùng bay về đèn bẫy. Phải: bàn ăn ngoài hiên, kèm câu hỏi đèn đặt ở đâu.', 'Two night scenes. Left: in the field, insects fly to a light trap. Right: a dinner table on the porch, with the question where the lamp goes.')
            },
            prompt: q('Ngoài đồng, đèn bẫy hút côn trùng tới. Tối mùa mưa ăn cơm ngoài hiên, nhà con đặt đèn thế nào để ít côn trùng bay vào bàn?', 'In the field, a light trap draws insects in. On a rainy-season evening, how should your family place lamps on the porch so fewer insects reach the table?'),
            options: [
              { text: q('Tắt đèn sát bàn, chỉ để đèn sáng ở góc xa', 'Turn off lamps by the table, light a far corner'), correct: true,
                feedback: q('Đúng! Côn trùng bay về phía sáng hơn, nên chỗ sáng phải ở xa chỗ ngồi.', 'Right! Insects fly to the brighter place, so keep that place away from the seats.') },
              { text: q('Bật đèn thật sáng ngay trên bàn để xua chúng', 'Shine a very bright lamp on the table to repel them'),
                feedback: q('Ánh sáng mạnh hút côn trùng, bàn ăn sẽ thành đèn bẫy.', 'Strong light attracts them, so the table turns into a light trap.') },
              { text: q('Giữ nguyên đèn, chỉ cần dọn sạch đồ ăn thừa', 'Keep the lamps as they are and just clear leftovers'),
                feedback: q('Dọn đồ ăn thừa là tốt, nhưng thứ hút kiến ba khoang là ánh đèn.', 'Clearing leftovers is good, but lamp light is what draws rove beetles.') }
            ],
            explain: q('Cùng một tập tính: muốn bắt thì đặt đèn ở chỗ bẫy, muốn tránh thì đưa chỗ sáng ra xa người.', 'It is the same behaviour: to catch insects, put the lamp at the trap; to avoid them, move the bright spot away from people.')
          },
          {
            id: 'b7si-a2',
            type: 'mcq',
            kind: 'real-world',
            figure: {
              svg: picLaundry,
              alt: q('Buổi tối mùa mưa, áo, quần và khăn còn phơi trên dây ngoài ban công, gần ngọn đèn cạnh cửa.', 'A rainy-season evening: a shirt, trousers and a towel still hang on the balcony line, near the lamp by the door.')
            },
            prompt: q('Mùa mưa, quần áo phơi ngoài ban công tới tối mới thu vào. Vì sao cần giũ kỹ trước khi mặc?', 'In the rainy season, laundry hangs on the balcony until after dark. Why should you shake it well before wearing it?'),
            options: [
              { text: q('Kiến có thể nấp trong nếp vải, mặc vào dễ dập', 'A beetle may be hiding in a fold and get crushed'), correct: true,
                feedback: q('Đúng! Vải ép sát da, con kiến kẹt trong nếp dễ bị dập làm độc tố dính vào người.', 'Right! Cloth presses on skin, so a beetle caught in a fold can be crushed and leave its toxin.') },
              { text: q('Giũ cho bay mùi nước xả, thứ hút kiến tới áo', 'Shaking removes the softener smell that lures it'),
                feedback: q('Thứ hút kiến ba khoang là ánh đèn ban đêm, không phải mùi nước xả.', 'Night lamps attract rove beetles, not the smell of softener.') },
              { text: q('Kiến đậu lâu trên vải sẽ cắn thủng áo rồi cắn da', 'A beetle left there bites through cloth and skin'),
                feedback: q('Kiến ba khoang không cắn, cũng không cắn thủng vải.', 'Rove beetles do not bite, and they do not bite through cloth.') }
            ],
            explain: q('Đồ phơi ngoài trời lúc tối, gần ánh đèn, có thể có kiến ba khoang nấp. Giũ mạnh ở ngoài rồi mới mặc.', 'Laundry left out after dark near lamps may hide a rove beetle. Shake it hard outdoors before wearing it.')
          },
          {
            id: 'b7si-a3',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Sáng dậy, tay con có vệt đỏ rát và vài mụn nước nhỏ, nghi do kiến ba khoang. Nên làm gì trước khi đi khám?', 'You wake up with a burning red streak and a few tiny blisters on your arm, probably from a rove beetle. What should you do before seeing a doctor?'),
            options: [
              { text: q('Rửa nhẹ bằng xà phòng, để yên các mụn nước', 'Wash gently with soap, leave the blisters alone'), correct: true,
                feedback: q('Đúng! Rửa để hết độc tố còn sót, không chọc mụn nước. Báo người lớn đưa đi khám.', 'Right! Wash off leftover toxin and do not pop blisters. Tell an adult, who can take you to a doctor.') },
              { text: q('Kiêng nước, băng thật kín chờ vệt đỏ khô', 'Keep it dry, bandage it tightly until it dries'),
                feedback: q('Không rửa thì độc tố còn sót vẫn nằm trên da, băng kín càng giữ nó lại.', 'Without washing, leftover toxin stays on the skin, and a tight bandage holds it there.') },
              { text: q('Bôi thử tuýp kem có sẵn ở nhà, đỡ thì thôi', 'Try any cream at home and stop if it eases'),
                feedback: q('Kem không rõ loại có thể làm da rát thêm. Thuốc bôi phải do bác sĩ chỉ.', 'An unknown cream can irritate the skin more. A doctor should choose the medicine.') }
            ],
            explain: q('Rửa nhẹ, không gãi, không chọc mụn nước, không tự bôi thuốc. Báo người lớn đưa đi khám.', 'Wash gently, do not scratch, do not pop blisters, do not self-medicate. Tell an adult, who can take you to a doctor.')
          }
        ],
        mission: q(
          '**Cùng bố mẹ kiểm tra phòng tối nay:** kiểm tra cửa lưới cửa sổ phòng học, kéo rèm khi bật đèn bàn vào mùa mưa, tập thói quen giũ gối trước khi ngủ và ghi nhớ số cấp cứu **115**.',
          '**Evening home check with a parent:** inspect your study-room window screen, pull curtains when the desk lamp is on in rainy months, practise shaking pillows before bed, and memorise the emergency number **115**.'
        )
      },

      /* 7. REVIEW --------------------------------------------------------- */
      review: {
        cards: [
          {
            id: 'r-pederin',
            front: q('Kiến ba khoang gây viêm rát da bằng cách cắn hay bằng cách nào?', 'Do rove beetles irritate skin by biting, or how?'),
            back: q('Chúng không cắn; khi bị đập hoặc miết nát, dịch chứa độc tố pederin trong thân dính lên da gây viêm.', 'They do not bite; when crushed or rubbed, body fluid containing pederin touches skin and causes inflammation.')
          },
          {
            id: 'r-brush',
            front: q('Thấy kiến ba khoang bò trên tay, con nên xử lí thế nào?', 'If a rove beetle crawls on your arm, what should you do?'),
            back: q('Giữ bình tĩnh, thổi nhẹ hoặc dùng tờ giấy gạt ra; nếu lỡ chạm thì rửa ngay bằng nước sạch và xà phòng, không dụi mắt.', 'Stay calm and blow or brush it off with paper; if touched, wash at once with soap and water and do not rub eyes.')
          },
          {
            id: 'r-pheromone',
            front: q('Vì sao không nên đập con ong mật hay ong vò vẽ gần tổ?', 'Why should you not swat a honeybee or wasp near its nest?'),
            back: q('Ong bị đập hoặc đốt gần tổ có thể tiết pheromone báo động gọi các con khác lao tới bảo vệ tổ.', 'A swatted or stinging bee or wasp near its nest can release alarm pheromone drawing nestmates to defend.')
          },
          {
            id: 'r-stinger',
            front: q('Nếu bị ong mật đốt và còn ngòi cắm trên da, cần xử trí thế nào?', 'If a honeybee stings you and leaves its stinger in the skin, what should be done?'),
            back: q('Báo người lớn lấy ngòi ra càng nhanh càng tốt bằng cách thuận tiện nhất, rồi rửa sạch và chườm mát.', 'Tell an adult to remove the stinger as quickly as possible by any convenient method, then wash and apply a cool compress.')
          },
          {
            id: 'r-115',
            front: q('Sau khi bị ong đốt, những dấu hiệu nào cần gọi cấp cứu 115 ngay?', 'After a bee or wasp sting, which warning signs require calling 115 right away?'),
            back: q('Khó thở, sưng môi hoặc mặt, chóng mặt, ngất, nổi mề đay toàn thân, hoặc bị đốt nhiều vết.', 'Trouble breathing, swollen lips or face, dizziness, fainting, widespread hives, or many stings.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
