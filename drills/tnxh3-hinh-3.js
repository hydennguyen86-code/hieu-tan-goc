/* Hình bộ ôn tập TNXH 3 · nhóm 3: bài s3-digestion, s3-nervous, s3-harmful (drills/tnxh3-on-tap.js đọc KL.tnxh3Art). */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {}, T = KL.svg.t, card = KL.svg.card, onCircle = KL.svg.onCircle;
  var A = KL.tnxh3Art = KL.tnxh3Art || {};
  function small(inner) { return '<svg viewBox="0 0 200 140" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="140" rx="14" fill="#f8fafc"/>' + inner + '</svg>'; }

  var LN = '#334155', SK = '#fcd7b0', SKL = '#fde7d3';
  var L22 = { size: 22, weight: 800, fill: '#1e293b' };
  function lab(x, y, vi, en, fill) { return T(x, y, vi, en, { size: 22, weight: 800, fill: fill || '#1e293b' }); }
  function bg(c, h) { return '<rect width="400" height="' + (h || 220) + '" rx="16" fill="' + c + '"/>'; }
  function at(x, y, s, inner) { return '<g transform="translate(' + x + ',' + y + ')' + (s && s !== 1 ? ' scale(' + s + ')' : '') + '">' + inner + '</g>'; }
  function flipAt(x, y, s, inner) { return '<g transform="translate(' + x + ',' + y + ') scale(' + (-s) + ',' + s + ')">' + inner + '</g>'; }
  function q(x, y, size, fill) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + (size || 60) + '" font-weight="900" fill="' + (fill || '#f97316') + '" stroke="#fff" stroke-width="3" paint-order="stroke">?</text>'; }
  function line(x1, y1, x2, y2, c, w, extra) { return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" fill="none"' + (extra || '') + '/>'; }
  function limb(x1, y1, x2, y2, c, w) { return line(x1, y1, x2, y2, LN, w + 3) + line(x1, y1, x2, y2, c, w); }
  function limb3(p, c, w) { var d = 'M' + p[0] + ',' + p[1] + ' L' + p[2] + ',' + p[3] + ' L' + p[4] + ',' + p[5]; return '<path d="' + d + '" stroke="' + LN + '" stroke-width="' + (w + 3) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" stroke="' + c + '" stroke-width="' + w + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function arrowR(x1, y1, x2, y2, c, w, dash) {
    var a = Math.atan2(y2 - y1, x2 - x1), L = 13;
    var hx = (x2 - L * Math.cos(a - 0.5)).toFixed(1), hy = (y2 - L * Math.sin(a - 0.5)).toFixed(1), kx = (x2 - L * Math.cos(a + 0.5)).toFixed(1), ky = (y2 - L * Math.sin(a + 0.5)).toFixed(1);
    return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" stroke="' + c + '" stroke-width="' + w + '" fill="none" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>' +
      '<path d="M' + hx + ',' + hy + ' L' + x2 + ',' + y2 + ' L' + kx + ',' + ky + '" stroke="' + c + '" stroke-width="' + w + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
  }

  /* ---------- Bạn nhỏ: gốc toạ độ ở giữa hai bàn chân, cao 102 ---------- */
  function faceOf(mood, cy) {
    var s = '', y = cy;
    var cheeks = '<circle cx="-11" cy="' + (y + 5) + '" r="3.5" fill="#fda4af" opacity=".8"/><circle cx="11" cy="' + (y + 5) + '" r="3.5" fill="#fda4af" opacity=".8"/>';
    var dots = '<circle cx="-7" cy="' + (y - 2) + '" r="2.6" fill="' + LN + '"/><circle cx="7" cy="' + (y - 2) + '" r="2.6" fill="' + LN + '"/>';
    var happyEyes = '<path d="M-10,' + (y - 1) + ' q3,-5 6,0 M4,' + (y - 1) + ' q3,-5 6,0" stroke="' + LN + '" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
    var smile = '<path d="M-6,' + (y + 7) + ' q6,6 12,0" stroke="' + LN + '" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
    if (mood === 'happy') s = happyEyes + smile + cheeks;
    else if (mood === 'tired') s = '<path d="M-10,' + (y - 2) + ' h6 M4,' + (y - 2) + ' h6" stroke="' + LN + '" stroke-width="2.4" stroke-linecap="round"/><path d="M-10,' + (y + 2) + ' q3,2 6,0 M4,' + (y + 2) + ' q3,2 6,0" stroke="#8b5cf6" stroke-width="2.2" fill="none"/><path d="M-5,' + (y + 9) + ' q2.5,-2 5,0 q2.5,2 5,0" stroke="' + LN + '" stroke-width="2" fill="none"/>';
    else if (mood === 'worried') s = dots + '<path d="M-11,' + (y - 8) + ' l6,2 M11,' + (y - 8) + ' l-6,2" stroke="' + LN + '" stroke-width="2" stroke-linecap="round"/><path d="M-6,' + (y + 9) + ' q3,-3 6,0 q3,3 6,0" stroke="' + LN + '" stroke-width="2" fill="none"/>' + cheeks;
    else if (mood === 'chew') s = happyEyes + '<circle cx="-10" cy="' + (y + 6) + '" r="5" fill="#fda4af" opacity=".9"/><circle cx="10" cy="' + (y + 6) + '" r="5" fill="#fda4af" opacity=".9"/><path d="M-4,' + (y + 8) + ' q4,3 8,0" stroke="' + LN + '" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
    else if (mood === 'gulp') s = '<circle cx="-7" cy="' + (y - 3) + '" r="4" fill="#fff" stroke="' + LN + '" stroke-width="1.6"/><circle cx="7" cy="' + (y - 3) + '" r="4" fill="#fff" stroke="' + LN + '" stroke-width="1.6"/><circle cx="-7" cy="' + (y - 3) + '" r="1.8" fill="' + LN + '"/><circle cx="7" cy="' + (y - 3) + '" r="1.8" fill="' + LN + '"/><ellipse cx="0" cy="' + (y + 8) + '" rx="7" ry="6" fill="#7f1d1d"/>';
    else if (mood === 'ooh') s = dots + '<ellipse cx="0" cy="' + (y + 8) + '" rx="3.5" ry="4" fill="#7f1d1d"/>' + cheeks;
    else if (mood === 'calm') s = '<path d="M-10,' + (y + 1) + ' q3,3 6,0 M4,' + (y + 1) + ' q3,3 6,0" stroke="' + LN + '" stroke-width="2.2" fill="none" stroke-linecap="round"/>' + smile + cheeks;
    else s = dots + smile + cheeks;
    return s;
  }
  function kid(x, y, s, o) {
    o = o || {};
    var shirt = o.shirt || '#38bdf8', pants = o.pants || '#1e40af', hair = o.hair || '#3f2a1d', skin = o.skin || SK;
    var l = o.l || [-21, -36], r = o.r || [21, -36], out = '';
    // chân
    if (o.sit) {
      out += limb3([-6, -30, 14, -30, 14, -3], pants, 9) + limb3([6, -30, 22, -30, 22, -3], pants, 9);
      out += '<ellipse cx="17" cy="0" rx="7" ry="4" fill="' + LN + '"/><ellipse cx="25" cy="0" rx="7" ry="4" fill="' + LN + '"/>';
    } else if (o.run) {
      out += limb3([-6, -32, -14, -16, -26, -8], pants, 9) + limb3([6, -32, 18, -20, 20, -2], pants, 9);
      out += '<ellipse cx="-28" cy="-7" rx="6" ry="4" fill="' + LN + '"/><ellipse cx="24" cy="0" rx="7" ry="4" fill="' + LN + '"/>';
    } else if (!o.noLegs) {
      out += limb(-7, -32, -8, -3, pants, 9) + limb(7, -32, 8, -3, pants, 9);
      out += '<ellipse cx="-10" cy="0" rx="7" ry="4" fill="' + LN + '"/><ellipse cx="10" cy="0" rx="7" ry="4" fill="' + LN + '"/>';
    }
    // thân
    if (o.belly) out += '<ellipse cx="0" cy="-47" rx="21" ry="20" fill="' + shirt + '" stroke="' + LN + '" stroke-width="2.5"/>';
    else out += '<path d="M-15,-60 Q-15,-68 -7,-68 L7,-68 Q15,-68 15,-60 L16,-29 L-16,-29 Z" fill="' + shirt + '" stroke="' + LN + '" stroke-width="2.5" stroke-linejoin="round"/>';
    // tay
    function arm(sx, p) {
      var o2 = p.length > 2 ? limb3([sx, -63, p[0], p[1], p[2], p[3]], skin, 6) : limb(sx, -63, p[0], p[1], skin, 6);
      var hx = p.length > 2 ? p[2] : p[0], hy = p.length > 2 ? p[3] : p[1];
      return o2 + '<circle cx="' + hx + '" cy="' + hy + '" r="5" fill="' + skin + '" stroke="' + LN + '" stroke-width="1.8"/>';
    }
    var arms = arm(-13, l) + arm(13, r);
    if (!o.armsFront) out += arms;
    // đầu
    out += '<circle cx="0" cy="-84" r="19" fill="' + skin + '" stroke="' + LN + '" stroke-width="2.5"/>';
    if (o.girl) out += '<circle cx="-20" cy="-92" r="7" fill="' + hair + '" stroke="' + LN + '" stroke-width="2"/><circle cx="20" cy="-92" r="7" fill="' + hair + '" stroke="' + LN + '" stroke-width="2"/>';
    if (o.cap) out += '<path d="M-19,-88 Q-19,-106 0,-106 Q19,-106 19,-88 Z" fill="' + o.cap + '" stroke="' + LN + '" stroke-width="2.2"/><path d="M14,-90 L32,-88 L30,-84 L14,-86 Z" fill="' + o.cap + '" stroke="' + LN + '" stroke-width="2"/>';
    else out += '<path d="M-19,-86 Q-20,-105 0,-105 Q20,-105 19,-86 Q12,-95 3,-92 Q-6,-97 -19,-86 Z" fill="' + hair + '" stroke="' + LN + '" stroke-width="2.2" stroke-linejoin="round"/>';
    if (o.beard) out += '<path d="M-6,-72 q6,3 12,0" stroke="' + LN + '" stroke-width="3" fill="none"/>';
    out += faceOf(o.mood, -82);
    if (o.armsFront) out += arms;
    return at(x, y, s, out);
  }

  /* ---------- Đồ vật ---------- */
  function clock(cx, cy, r, h, m, dark) {
    var s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#fff" stroke="' + (dark ? '#fbbf24' : LN) + '" stroke-width="4"/>';
    for (var i = 0; i < 12; i++) { var p1 = onCircle(cx, cy, r * 0.82, i * 30), p2 = onCircle(cx, cy, r * 0.94, i * 30); s += line(p1.x, p1.y, p2.x, p2.y, LN, i % 3 ? 2 : 3.5); }
    var hp = onCircle(cx, cy, r * 0.5, (h % 12) * 30 + m * 0.5), mp = onCircle(cx, cy, r * 0.76, m * 6);
    s += line(cx, cy, hp.x, hp.y, '#1e293b', 5) + line(cx, cy, mp.x, mp.y, '#ef4444', 3.5) + '<circle cx="' + cx + '" cy="' + cy + '" r="4" fill="#1e293b"/>';
    return s;
  }
  function sun(cx, cy, r) {
    var s = '';
    for (var i = 0; i < 8; i++) { var a = onCircle(cx, cy, r + 5, i * 45), b = onCircle(cx, cy, r + 14, i * 45); s += line(a.x, a.y, b.x, b.y, '#f59e0b', 3.5); }
    return s + '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#fde047" stroke="#f59e0b" stroke-width="3"/>' +
      '<circle cx="' + (cx - r * 0.3) + '" cy="' + (cy - r * 0.1) + '" r="2" fill="' + LN + '"/><circle cx="' + (cx + r * 0.3) + '" cy="' + (cy - r * 0.1) + '" r="2" fill="' + LN + '"/><path d="M' + (cx - r * 0.3) + ',' + (cy + r * 0.25) + ' q' + (r * 0.3) + ',' + (r * 0.3) + ' ' + (r * 0.6) + ',0" stroke="' + LN + '" stroke-width="2" fill="none"/>';
  }
  function tree(x, y, s) { return at(x, y, s, '<rect x="-6" y="-40" width="12" height="40" rx="3" fill="#a16207" stroke="' + LN + '" stroke-width="2.5"/><circle cx="0" cy="-62" r="28" fill="#4ade80" stroke="#15803d" stroke-width="3"/><circle cx="-14" cy="-50" r="16" fill="#4ade80" stroke="#15803d" stroke-width="3"/><circle cx="14" cy="-50" r="16" fill="#4ade80" stroke="#15803d" stroke-width="3"/><circle cx="0" cy="-58" r="20" fill="#4ade80"/>'); }
  function orangeTree(x, y, s) { return tree(x, y, s) + at(x, y, s, '<circle cx="-10" cy="-66" r="6" fill="#fb923c" stroke="#c2410c" stroke-width="2"/><circle cx="12" cy="-58" r="6" fill="#fb923c" stroke="#c2410c" stroke-width="2"/><circle cx="-4" cy="-46" r="6" fill="#fb923c" stroke="#c2410c" stroke-width="2"/><circle cx="16" cy="-74" r="6" fill="#fb923c" stroke="#c2410c" stroke-width="2"/>'); }
  function cloud(x, y, s) { return at(x, y, s, '<path d="M-26,8 Q-34,8 -34,0 Q-34,-10 -22,-10 Q-20,-22 -6,-22 Q8,-24 12,-12 Q26,-14 28,-2 Q34,8 22,8 Z" fill="#fff" stroke="#94a3b8" stroke-width="2.5"/>'); }
  function fly(x, y, s) { return at(x, y, s || 1, '<ellipse cx="-5" cy="-6" rx="6" ry="4" fill="#e0f2fe" stroke="' + LN + '" stroke-width="1.5" transform="rotate(-30 -5 -6)"/><ellipse cx="5" cy="-6" rx="6" ry="4" fill="#e0f2fe" stroke="' + LN + '" stroke-width="1.5" transform="rotate(30 5 -6)"/><ellipse cx="0" cy="0" rx="5" ry="7" fill="#1e293b"/><circle cx="-2" cy="-5" r="1.6" fill="#ef4444"/><circle cx="2" cy="-5" r="1.6" fill="#ef4444"/>'); }
  function bowl(cx, cy, s, rice) {
    return at(cx, cy, s, (rice ? '<ellipse cx="0" cy="-2" rx="26" ry="14" fill="#fff" stroke="' + LN + '" stroke-width="2"/>' : '') +
      '<path d="M-32,0 L32,0 Q30,28 0,30 Q-30,28 -32,0 Z" fill="#60a5fa" stroke="' + LN + '" stroke-width="2.5"/><ellipse cx="0" cy="0" rx="32" ry="6" fill="' + (rice ? '#fff' : '#e0f2fe') + '" stroke="' + LN + '" stroke-width="2.5"/><path d="M-18,12 q6,-5 12,0 q6,5 12,0" stroke="#fff" stroke-width="2.5" fill="none"/><rect x="-10" y="28" width="20" height="5" rx="2" fill="#3b82f6" stroke="' + LN + '" stroke-width="2"/>');
  }
  function chopsticks(x1, y1, x2, y2) { return line(x1, y1, x2, y2, '#b45309', 4) + line(x1 + 6, y1 + 4, x2 + 6, y2 + 4, '#b45309', 4); }
  function table(x1, x2, y, legH) { return '<rect x="' + x1 + '" y="' + y + '" width="' + (x2 - x1) + '" height="10" rx="4" fill="#d97706" stroke="' + LN + '" stroke-width="2.5"/>' + '<rect x="' + (x1 + 14) + '" y="' + (y + 10) + '" width="9" height="' + legH + '" fill="#b45309" stroke="' + LN + '" stroke-width="2"/><rect x="' + (x2 - 23) + '" y="' + (y + 10) + '" width="9" height="' + legH + '" fill="#b45309" stroke="' + LN + '" stroke-width="2"/>'; }
  function num(x, y, n) { return '<circle cx="' + x + '" cy="' + y + '" r="16" fill="#fde047" stroke="' + LN + '" stroke-width="2.5"/>' + T(x, y + 8, String(n), String(n), L22); }
  function bubble(x, y, w, h, tx, ty, inner, fill) {
    var cx = x + w / 2;
    return '<path d="M' + (cx - 14) + ',' + (y + h - 2) + ' L' + tx + ',' + ty + ' L' + (cx + 8) + ',' + (y + h - 2) + '" fill="' + (fill || '#fff') + '" stroke="' + LN + '" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="16" fill="' + (fill || '#fff') + '" stroke="' + LN + '" stroke-width="2.5"/>' +
      '<rect x="' + (cx - 13) + '" y="' + (y + h - 4) + '" width="20" height="6" fill="' + (fill || '#fff') + '"/>' + inner;
  }
  function grass(y, w, h) { return '<rect x="0" y="' + y + '" width="' + (w || 400) + '" height="' + (h || 30) + '" fill="#86efac"/><path d="M0,' + y + ' H' + (w || 400) + '" stroke="#16a34a" stroke-width="3"/>'; }
  function glassWater(x, y, s) { return at(x, y, s, '<path d="M-18,-50 L18,-50 L14,0 L-14,0 Z" fill="#e0f2fe" stroke="' + LN + '" stroke-width="2.5" stroke-linejoin="round"/><path d="M-16.5,-38 L16.5,-38 L14,-2 L-14,-2 Z" fill="#7dd3fc" opacity=".8"/><path d="M-10,-32 L-8,-8" stroke="#fff" stroke-width="3" stroke-linecap="round"/>'); }
  function milkBox(x, y, s) { return at(x, y, s, '<path d="M-16,-46 L-16,0 L16,0 L16,-46 L8,-58 L-8,-58 Z" fill="#fff" stroke="' + LN + '" stroke-width="2.5" stroke-linejoin="round"/><path d="M-16,-46 L16,-46" stroke="' + LN + '" stroke-width="2"/><rect x="-16" y="-30" width="32" height="18" fill="#60a5fa"/><path d="M-8,-30 q8,-8 16,0" fill="#fff" stroke="none"/><circle cx="-4" cy="-22" r="2" fill="#fff"/><circle cx="4" cy="-22" r="2" fill="#fff"/><path d="M4,-58 L10,-74" stroke="#f472b6" stroke-width="4" stroke-linecap="round"/>'); }
  function beerMug(x, y, s) { return at(x, y, s, '<path d="M18,-38 h8 q8,0 8,10 v8 q0,10 -8,10 h-8" fill="none" stroke="' + LN + '" stroke-width="4"/><rect x="-18" y="-48" width="36" height="48" rx="4" fill="#fbbf24" stroke="' + LN + '" stroke-width="2.5"/><path d="M-20,-46 q-4,-10 6,-12 q4,-8 12,-4 q6,-6 12,0 q10,-2 8,10 q0,6 -6,6 h-28 q-6,0 -4,0 Z" fill="#fff" stroke="' + LN + '" stroke-width="2.2"/><circle cx="-6" cy="-24" r="2.5" fill="#fef3c7"/><circle cx="6" cy="-14" r="2" fill="#fef3c7"/><circle cx="0" cy="-34" r="2" fill="#fef3c7"/>'); }
  function coffee(x, y, s) { return at(x, y, s, '<path d="M-14,-34 q-6,-8 0,-16 q6,-8 0,-16 M2,-34 q-6,-8 0,-16 q6,-8 0,-16" stroke="#94a3b8" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="0" cy="0" rx="34" ry="7" fill="#fff" stroke="' + LN + '" stroke-width="2.5"/><path d="M20,-24 q14,0 12,10 q-2,8 -14,6" fill="none" stroke="' + LN + '" stroke-width="4"/><path d="M-22,-28 L22,-28 Q22,-2 0,-2 Q-22,-2 -22,-28 Z" fill="#fff" stroke="' + LN + '" stroke-width="2.5"/><ellipse cx="0" cy="-28" rx="22" ry="5" fill="#78350f" stroke="' + LN + '" stroke-width="2.5"/>'); }
  function cigarette(x, y, s, smoke) { return at(x, y, s, '<rect x="-20" y="-3" width="34" height="6" rx="2" fill="#fff" stroke="' + LN + '" stroke-width="1.8"/><rect x="-20" y="-3" width="10" height="6" rx="2" fill="#fb923c" stroke="' + LN + '" stroke-width="1.8"/><circle cx="15" cy="0" r="3" fill="#ef4444"/>' + (smoke ? '<path d="M16,-6 q-6,-8 2,-14 q8,-6 0,-14 q-6,-6 2,-12" stroke="#94a3b8" stroke-width="3" fill="none" stroke-linecap="round"/>' : '')); }
  function smokeCloud(x, y, s) { return at(x, y, s, '<path d="M-30,6 q-10,-10 2,-18 q2,-14 18,-10 q10,-12 24,-2 q16,0 12,14 q8,12 -6,16 q-12,8 -24,0 q-14,8 -26,0 Z" fill="#cbd5e1" stroke="#94a3b8" stroke-width="2.5" opacity=".95"/>'); }
  function noSmoke(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fff" stroke="#dc2626" stroke-width="' + (r / 6) + '"/>' + at(x, y, r / 26, '<rect x="-17" y="-3.5" width="28" height="7" fill="#64748b"/><rect x="13" y="-3.5" width="5" height="7" fill="#64748b"/><path d="M15,-8 q-4,-6 2,-10" stroke="#64748b" stroke-width="2.5" fill="none"/>') + line(x - r * 0.68, y - r * 0.68, x + r * 0.68, y + r * 0.68, '#dc2626', r / 6); }
  function phone(x, y, s, glow) { return at(x, y, s, (glow ? '<circle cx="0" cy="0" r="22" fill="#a5f3fc" opacity=".45"/>' : '') + '<rect x="-8" y="-13" width="16" height="26" rx="3" fill="#1e293b" stroke="' + LN + '" stroke-width="1.5"/><rect x="-6" y="-10" width="12" height="18" rx="1" fill="#67e8f9"/>'); }
  function book(x, y, s, c) { return at(x, y, s, '<path d="M0,-4 Q-12,-12 -26,-8 L-26,12 Q-12,8 0,16 Q12,8 26,12 L26,-8 Q12,-12 0,-4 Z" fill="' + (c || '#fef3c7') + '" stroke="' + LN + '" stroke-width="2.5" stroke-linejoin="round"/><path d="M0,-4 V16" stroke="' + LN + '" stroke-width="2"/><path d="M-20,-2 q8,-3 16,1 M-20,4 q8,-3 16,1 M4,-1 q8,-4 16,-1 M4,5 q8,-4 16,-1" stroke="#94a3b8" stroke-width="1.5" fill="none"/>'); }
  function rose(x, y, s, thorn) { return at(x, y, s, '<path d="M0,0 V-80" stroke="#16a34a" stroke-width="5"/><path d="M0,-40 q14,-14 26,-6 q-12,12 -26,6 Z" fill="#4ade80" stroke="#15803d" stroke-width="2"/>' + (thorn !== false ? '<path d="M2,-58 L16,-62 L2,-66 Z M-2,-22 L-14,-26 L-2,-30 Z" fill="#15803d" stroke="#14532d" stroke-width="1.5" stroke-linejoin="round"/>' : '') + '<circle cx="0" cy="-92" r="15" fill="#f43f5e" stroke="#9f1239" stroke-width="2.5"/><path d="M-7,-94 q7,-8 14,0 q-7,8 -14,0 M-10,-88 q10,6 20,0" stroke="#9f1239" stroke-width="2" fill="none"/>'); }
  function helmet(x, y, s) { return at(x, y, s, '<path d="M-40,8 Q-42,-38 0,-40 Q42,-38 40,8 Z" fill="#ef4444" stroke="' + LN + '" stroke-width="3" stroke-linejoin="round"/><path d="M-40,8 H44 Q48,8 46,2 L40,2" fill="#dc2626" stroke="' + LN + '" stroke-width="3" stroke-linejoin="round"/><path d="M-22,-30 Q0,-40 22,-30" stroke="#fecaca" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-30,6 Q-26,30 0,32 Q26,30 30,6" stroke="' + LN + '" stroke-width="3" fill="none"/><rect x="-6" y="27" width="12" height="9" rx="2" fill="#1e293b"/><path d="M-36,-6 H36" stroke="#fff" stroke-width="3"/>'); }
  function capHat(x, y, s) { return at(x, y, s, '<path d="M-34,6 Q-36,-36 0,-36 Q36,-36 34,6 Z" fill="#7dd3fc" stroke="' + LN + '" stroke-width="3" stroke-linejoin="round"/><path d="M28,2 Q60,0 66,10 Q40,16 26,10 Z" fill="#38bdf8" stroke="' + LN + '" stroke-width="3" stroke-linejoin="round"/><circle cx="0" cy="-36" r="4" fill="#0284c7" stroke="' + LN + '" stroke-width="2"/><path d="M0,-34 V4 M-18,-30 Q-22,-10 -18,6" stroke="#0ea5e9" stroke-width="2" fill="none"/>'); }
  function strawHat(x, y, s) { return at(x, y, s, '<ellipse cx="0" cy="4" rx="70" ry="16" fill="#fde68a" stroke="' + LN + '" stroke-width="3"/><path d="M-30,2 Q-32,-34 0,-34 Q32,-34 30,2 Z" fill="#fcd34d" stroke="' + LN + '" stroke-width="3"/><path d="M-30,-6 Q0,2 30,-6 L30,2 Q0,10 -30,2 Z" fill="#f472b6" stroke="' + LN + '" stroke-width="2"/><path d="M-50,8 q4,-3 8,0 M-30,12 q4,-3 8,0 M24,12 q4,-3 8,0 M44,8 q4,-3 8,0 M-14,-22 q4,-3 8,0 M8,-18 q4,-3 8,0" stroke="#d97706" stroke-width="2" fill="none"/>'); }
  function motorbike(x, y, s) { return at(x, y, s, '<circle cx="-44" cy="-16" r="16" fill="#1e293b"/><circle cx="-44" cy="-16" r="6" fill="#cbd5e1"/><circle cx="46" cy="-16" r="16" fill="#1e293b"/><circle cx="46" cy="-16" r="6" fill="#cbd5e1"/><path d="M-44,-16 L-20,-30 L24,-30 L46,-16" stroke="' + LN + '" stroke-width="4" fill="none"/><path d="M-30,-34 Q-10,-56 20,-44 L30,-30 L-30,-30 Z" fill="#f43f5e" stroke="' + LN + '" stroke-width="2.5" stroke-linejoin="round"/><rect x="-36" y="-50" width="40" height="9" rx="4" fill="#1e293b"/><path d="M28,-36 L36,-62 M30,-62 L46,-62" stroke="' + LN + '" stroke-width="4" stroke-linecap="round"/><circle cx="44" cy="-48" r="6" fill="#fde047" stroke="' + LN + '" stroke-width="2"/>'); }
  function bike(x, y, s, c) { return at(x, y, s, '<circle cx="-24" cy="-14" r="14" fill="none" stroke="' + LN + '" stroke-width="3"/><circle cx="24" cy="-14" r="14" fill="none" stroke="' + LN + '" stroke-width="3"/><path d="M-24,-14 L-6,-14 L-12,-34 M-6,-14 L16,-32 L24,-14 M-12,-34 L16,-32 M16,-32 L14,-40 L20,-42" stroke="' + (c || '#f97316') + '" stroke-width="3.5" fill="none" stroke-linejoin="round" stroke-linecap="round"/><rect x="-19" y="-38" width="14" height="5" rx="2" fill="#1e293b"/>'); }
  function hourglass(x, y, s) { return at(x, y, s, '<rect x="-22" y="-62" width="44" height="6" rx="3" fill="#b45309" stroke="' + LN + '" stroke-width="2"/><rect x="-22" y="-6" width="44" height="6" rx="3" fill="#b45309" stroke="' + LN + '" stroke-width="2"/><path d="M-16,-56 L16,-56 L2,-31 L16,-6 L-16,-6 L-2,-31 Z" fill="#e0f2fe" stroke="' + LN + '" stroke-width="2.5" stroke-linejoin="round"/><path d="M-4,-52 L4,-52 L1,-34 L-1,-34 Z" fill="#fbbf24"/><path d="M0,-31 V-12" stroke="#fbbf24" stroke-width="2"/><path d="M-13,-8 L13,-8 L5,-20 L-5,-20 Z" fill="#fbbf24"/>'); }

  /* ---------- Cơ thể và cơ quan ---------- */
  function stomachShape(c) { return '<path d="M-14,-26 C-8,-26 -6,-20 -4,-14 C0,-6 10,-8 16,-12 C26,-16 32,0 26,12 C20,24 0,28 -12,20 L-20,22 C-24,20 -24,14 -20,12 C-12,8 -16,-2 -18,-10 C-20,-18 -20,-26 -14,-26 Z" fill="' + (c || '#fda4af') + '" stroke="#be123c" stroke-width="2.5" stroke-linejoin="round"/>'; }
  function heartShape(c) { return '<path d="M0,12 C-18,0 -20,-14 -11,-19 C-5,-22 -1,-18 0,-14 C1,-18 5,-22 11,-19 C20,-14 18,0 0,12 Z" fill="' + (c || '#ef4444') + '" stroke="#991b1b" stroke-width="2.5" stroke-linejoin="round"/>'; }
  function intestShape() { return '<rect x="-30" y="-24" width="60" height="48" rx="18" fill="#fdba74" stroke="#c2410c" stroke-width="2.5"/><path d="M-18,-12 q6,-8 12,0 q6,8 12,0 q6,-8 12,0 M-18,2 q6,8 12,0 q6,-8 12,0 q6,8 12,0 M-18,14 q6,-6 12,0 q6,6 12,0 q6,-6 12,0" stroke="#c2410c" stroke-width="2.5" fill="none" stroke-linecap="round"/>'; }
  function brainShape(c, plain) { return '<path d="M-26,6 C-34,2 -32,-12 -24,-14 C-24,-24 -12,-28 -4,-22 C2,-30 16,-28 18,-18 C28,-18 32,-6 26,2 C30,12 20,20 12,16 C6,22 -6,22 -10,16 C-20,20 -30,14 -26,6 Z" fill="' + (c || '#f9a8d4') + '" stroke="#be185d" stroke-width="2.5" stroke-linejoin="round"/>' + (plain ? '<path d="M-18,-6 q6,-4 10,2 M10,-12 q6,2 6,8" stroke="#be185d" stroke-width="2" fill="none" stroke-linecap="round"/>' : '<path d="M0,-20 C-4,-10 4,-2 0,10 M-18,-6 q6,-4 10,2 M10,-12 q6,2 6,8 M-14,8 q4,-4 8,0 M8,6 q6,0 8,-4" stroke="#be185d" stroke-width="2" fill="none" stroke-linecap="round"/>'); }
  function cuteFace(y, s) { return at(0, y, s || 1, '<circle cx="-6" cy="0" r="2.4" fill="' + LN + '"/><circle cx="6" cy="0" r="2.4" fill="' + LN + '"/><path d="M-4,5 q4,4 8,0" stroke="' + LN + '" stroke-width="2" fill="none" stroke-linecap="round"/>'); }
  // Nửa thân trên nhìn thẳng (đầu + mình), gốc ở đỉnh đầu, cao ~200
  function torso(o) {
    o = o || {};
    var s = '<rect x="-9" y="56" width="18" height="16" fill="' + SKL + '" stroke="' + LN + '" stroke-width="2.5"/>' +
      '<path d="M-44,82 Q-44,68 -28,68 L28,68 Q44,68 44,82 L40,200 L-40,200 Z" fill="' + SKL + '" stroke="' + LN + '" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<circle cx="0" cy="30" r="28" fill="' + SKL + '" stroke="' + LN + '" stroke-width="2.5"/><path d="M-27,24 Q-28,-2 0,-2 Q28,-2 27,24 Q16,10 4,13 Q-10,8 -27,24 Z" fill="#3f2a1d" stroke="' + LN + '" stroke-width="2"/>' +
      '<circle cx="-10" cy="30" r="2.8" fill="' + LN + '"/><circle cx="10" cy="30" r="2.8" fill="' + LN + '"/><circle cx="-16" cy="38" r="4" fill="#fda4af" opacity=".8"/><circle cx="16" cy="38" r="4" fill="#fda4af" opacity=".8"/>';
    if (o.mouth) s += '<ellipse cx="0" cy="44" rx="9" ry="5" fill="#f87171" stroke="#991b1b" stroke-width="2"/>';
    else s += '<path d="M-6,42 q6,6 12,0" stroke="' + LN + '" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
    if (o.eso) s += '<path d="M0,49 L0,104 Q1,110 8,112" stroke="' + (o.esoC || '#fb923c') + '" stroke-width="' + (o.esoW || 7) + '" fill="none" stroke-linecap="round"/>';
    if (o.heart) s += at(-12, 92, 0.8, heartShape());
    if (o.stomach) s += at(12, 124, 0.95, stomachShape());
    if (o.intest) s += at(0, 170, 0.9, intestShape());
    return s;
  }
  // Cả người nhìn thẳng (cho thần kinh), gốc ở đỉnh đầu, cao ~200
  function fullBody(o) {
    o = o || {};
    var Y = '#f59e0b', s = '';
    s += limb(-28, 66, -50, 126, SKL, 14) + limb(28, 66, 50, 126, SKL, 14) + limb(-13, 126, -17, 196, SKL, 16) + limb(13, 126, 17, 196, SKL, 16);
    s += '<path d="M-28,60 Q-30,56 -22,56 L22,56 Q30,56 28,60 L26,130 L-26,130 Z" fill="' + SKL + '" stroke="' + LN + '" stroke-width="2.5" stroke-linejoin="round"/>';
    s += '<rect x="-8" y="48" width="16" height="10" fill="' + SKL + '"/>';
    s += '<circle cx="0" cy="26" r="26" fill="' + SKL + '" stroke="' + LN + '" stroke-width="2.5"/>';
    if (o.nerves) s += '<path d="M0,64 L-26,66 L-48,122 M0,64 L26,66 L48,122 M0,124 L-14,128 L-17,192 M0,124 L14,128 L17,192 M-36,92 L-44,96 M36,92 L44,96 M-15,160 L-22,164 M15,160 L22,164" stroke="' + Y + '" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
    if (o.spine) s += line(0, 46, 0, 126, Y, 7);
    if (o.brain) s += at(0, 22, 0.62, brainShape());
    if (o.face) s += cuteFace(36, 0.9);
    return s;
  }

  /* ======================= BÀI s3-digestion ======================= */
  A['s3-dg-path-de1'] = {
    svg: card(
      '<circle cx="52" cy="70" r="18" fill="#ef4444" stroke="#991b1b" stroke-width="2.5"/><path d="M52,52 q2,-8 8,-10" stroke="#15803d" stroke-width="3" fill="none"/><path d="M54,48 q10,-8 14,2 q-10,4 -14,-2 Z" fill="#4ade80" stroke="#15803d" stroke-width="1.5"/>' +
      arrowR(76, 68, 128, 54, '#64748b', 3.5, '7 6') +
      at(170, 10, 1, torso({ mouth: true, eso: true, stomach: true, intest: true })) +
      line(184, 54, 262, 54, '#64748b', 2.5, ' stroke-dasharray="4 4"') + num(280, 54, 1) +
      line(206, 126, 262, 114, '#64748b', 2.5, ' stroke-dasharray="4 4"') + num(280, 114, 2) +
      line(198, 180, 262, 174, '#64748b', 2.5, ' stroke-dasharray="4 4"') + num(280, 174, 3) +
      q(350, 130, 64), 220),
    vi: 'Sơ đồ người với miệng, dạ dày, ruột được đánh số 1, 2, 3.',
    en: 'Body diagram with mouth, stomach and intestines numbered 1, 2, 3.'
  };
  A['s3-dg-path-de2'] = {
    svg: card(
      at(150, 10, 1, torso({ heart: true, stomach: true, mouth: true })) +
      '<path d="M86,62 L134,54" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/><ellipse cx="134" cy="54" rx="9" ry="5" fill="#fff" stroke="' + LN + '" stroke-width="2"/>' +
      '<path d="M144,58 Q112,74 132,96" stroke="#7c3aed" stroke-width="3.5" fill="none" stroke-dasharray="6 5"/>' + q(108, 92, 30, '#7c3aed') +
      '<path d="M156,58 Q196,84 168,122" stroke="#7c3aed" stroke-width="3.5" fill="none" stroke-dasharray="6 5"/>' + q(206, 104, 30, '#7c3aed') +
      line(126, 104, 92, 136, '#64748b', 2) + '<circle cx="126" cy="104" r="3" fill="#64748b"/>' + lab(56, 160, 'Tim', 'Heart') +
      line(176, 138, 248, 150, '#64748b', 2) + '<circle cx="176" cy="138" r="3" fill="#64748b"/>' + lab(312, 150, 'Dạ dày', 'Stomach'), 220),
    vi: 'Bạn nhỏ ăn cơm, mũi tên chấm hỏi từ miệng tới tim và dạ dày.',
    en: 'A child eats rice; dotted arrows with question marks go to heart and stomach.'
  };
  A['s3-dg-care-de1'] = {
    svg: card(
      clock(96, 82, 52, 12, 0) + lab(96, 168, '12 giờ trưa', '12 noon') +
      bowl(236, 128, 1.3, false) + chopsticks(200, 124, 284, 104) +
      q(340, 130, 80), 220),
    vi: 'Đồng hồ chỉ 12 giờ trưa, bát cơm đã ăn xong và dấu hỏi.',
    en: 'A clock at 12 noon, an empty rice bowl and a question mark.'
  };
  A['s3-dg-care-de2'] = {
    svg: card(
      '<rect x="0" y="170" width="400" height="50" fill="#86efac"/><path d="M0,170 H400" stroke="#16a34a" stroke-width="3"/>' +
      sun(40, 40, 16) +
      bowl(50, 178, 0.8, false) +
      kid(130, 200, 1.45, { belly: true, shirt: '#fb923c', mood: 'dot', l: [-24, -46], r: [24, -50] }) +
      arrowR(200, 120, 280, 120, '#f97316', 5) + lab(300, 40, 'Vừa ăn no', 'Just ate a lot') +
      q(320, 150, 70), 220),
    vi: 'Bạn nhỏ bụng no căng đứng trên sân cỏ, mũi tên tới dấu hỏi.',
    en: 'A child with a full tummy on the grass, an arrow to a question mark.'
  };
  A['s3-dg-habit-de1'] = {
    svg: card(
      '<rect x="0" y="0" width="400" height="220" rx="16" fill="#fffbeb"/>' +
      '<rect x="40" y="30" width="80" height="60" rx="6" fill="#bae6fd" stroke="' + LN + '" stroke-width="2.5"/><path d="M80,30 V90 M40,60 H120" stroke="' + LN + '" stroke-width="2"/>' + sun(100, 50, 8) +
      table(50, 350, 150, 60) +
      '<ellipse cx="200" cy="146" rx="50" ry="9" fill="#fff" stroke="' + LN + '" stroke-width="2.5"/>' +
      line(268, 142, 320, 128, '#b45309', 4) + line(270, 148, 324, 136, '#b45309', 4) +
      q(200, 120, 80), 220),
    vi: 'Bàn ăn trưa sáng sủa có đĩa trống, đôi đũa và dấu hỏi.',
    en: 'A bright lunch table with an empty plate, chopsticks and a question mark.'
  };
  A['s3-dg-habit-de2'] = {
    svg: card(
      '<rect x="10" y="150" width="160" height="56" rx="10" fill="#a16207" stroke="' + LN + '" stroke-width="2.5"/>' +
      orangeTree(130, 152, 1.15) +
      at(40, 152, 1, '<path d="M-6,0 L0,34 L6,0 Z" fill="#fb923c" stroke="#c2410c" stroke-width="2" transform="translate(0,-4)"/><path d="M0,-4 q-8,-14 -4,-20 M0,-4 q0,-16 4,-22 M0,-4 q8,-12 10,-18" stroke="#16a34a" stroke-width="3" fill="none"/>') +
      at(74, 152, 1, '<path d="M-6,0 L0,34 L6,0 Z" fill="#fb923c" stroke="#c2410c" stroke-width="2" transform="translate(0,-4)"/><path d="M0,-4 q-8,-14 -4,-20 M0,-4 q0,-16 4,-22 M0,-4 q8,-12 10,-18" stroke="#16a34a" stroke-width="3" fill="none"/>') +
      arrowR(178, 120, 228, 120, '#16a34a', 5) +
      table(236, 392, 160, 46) +
      '<ellipse cx="314" cy="154" rx="62" ry="12" fill="#fff" stroke="' + LN + '" stroke-width="2.5"/>' +
      '<circle cx="292" cy="140" r="13" fill="#fb923c" stroke="#c2410c" stroke-width="2.5"/><path d="M292,127 l2,-5" stroke="#15803d" stroke-width="3"/>' +
      '<path d="M310,150 q-6,-24 14,-26 q20,2 12,26 Z" fill="#4ade80" stroke="#15803d" stroke-width="2.5"/><path d="M322,148 v-20" stroke="#15803d" stroke-width="2"/>' +
      '<path d="M340,152 L356,132 L350,152 Z" fill="#fb923c" stroke="#c2410c" stroke-width="2"/>' +
      lab(314, 40, 'Rau, quả', 'Veggies, fruit') + '<path d="M314,70 V108" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 4"/>', 220),
    vi: 'Vườn cà rốt và cây cam, mũi tên sang đĩa rau quả trên bàn ăn.',
    en: 'A carrot garden and orange tree, an arrow to a plate of veggies and fruit.'
  };
  // Hình đáp án
  A['s3-dg-care-de1:A'] = {
    svg: small(grass(116, 200, 24) + bowl(24, 106, 0.45, false) +
      kid(92, 124, 1.05, { belly: true, run: true, shirt: '#fb923c', mood: 'ooh', l: [-30, -70], r: [28, -46] }) +
      '<circle cx="146" cy="110" r="12" fill="#fff" stroke="' + LN + '" stroke-width="2.5"/><path d="M146,98 l-5,8 l5,4 l5,-4 Z M134,110 l7,0 M158,110 l-7,0" fill="' + LN + '" stroke="' + LN + '" stroke-width="2"/>' +
      '<path d="M168,40 h20 M164,52 h24 M170,64 h18" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>'),
    vi: 'Bạn nhỏ bụng no đang chạy đá bóng.', en: 'A child with a full tummy runs and kicks a ball.'
  };
  A['s3-dg-care-de1:B'] = {
    svg: small(table(30, 170, 112, 26) + bowl(150, 98, 0.5, true) +
      kid(86, 132, 1.0, { shirt: '#a78bfa', mood: 'gulp', noLegs: true, armsFront: true, l: [-4, -54], r: [24, -40] }) +
      '<circle cx="88" cy="62" r="11" fill="#fff" stroke="' + LN + '" stroke-width="2"/><circle cx="84" cy="59" r="1.5" fill="#cbd5e1"/><circle cx="92" cy="64" r="1.5" fill="#cbd5e1"/>' +
      '<path d="M120,36 l14,-6 M122,48 l16,0 M120,60 l14,6" stroke="#ef4444" stroke-width="3" stroke-linecap="round"/>'),
    vi: 'Bạn nhỏ nhét miếng cơm thật to vào miệng.', en: 'A child stuffs a very big bite into the mouth.'
  };
  A['s3-dg-care-de1:C'] = {
    svg: small('<rect x="40" y="70" width="70" height="44" rx="10" fill="#93c5fd" stroke="' + LN + '" stroke-width="2.5"/><rect x="30" y="54" width="14" height="66" rx="6" fill="#60a5fa" stroke="' + LN + '" stroke-width="2.5"/>' +
      kid(66, 128, 1.0, { sit: true, shirt: '#4ade80', mood: 'calm', armsFront: true, l: [8, -50], r: [30, -48] }) +
      at(92, 76, 0.75, book(0, 0, 1, '#fde68a')) +
      '<path d="M150,50 q8,-8 16,0 M154,66 q8,-8 16,0" stroke="#f472b6" stroke-width="3" fill="none"/>'),
    vi: 'Bạn nhỏ ngồi ghế đọc sách thư thái.', en: 'A child sits on a sofa reading calmly.'
  };
  A['s3-dg-habit-de1:A'] = {
    svg: small('<ellipse cx="100" cy="108" rx="64" ry="14" fill="#fff" stroke="' + LN + '" stroke-width="2.5"/>' +
      '<path d="M60,104 q8,-26 26,-24 q10,-14 24,-2 q18,-4 24,22 Z" fill="#a16207" stroke="' + LN + '" stroke-width="2.5"/><circle cx="82" cy="94" r="4" fill="#facc15"/><circle cx="114" cy="90" r="4" fill="#84cc16"/>' +
      fly(62, 46, 1.4) + fly(140, 36, 1.4) + fly(108, 84, 1.0) +
      '<path d="M40,40 q6,8 0,14 M154,58 q8,4 6,12" stroke="#94a3b8" stroke-width="2" fill="none" stroke-dasharray="3 3"/>'),
    vi: 'Đĩa thức ăn để hở có ruồi bay quanh.', en: 'An uncovered plate of food with flies around it.'
  };
  A['s3-dg-habit-de1:B'] = {
    svg: small('<rect x="18" y="64" width="164" height="56" rx="12" fill="#e2e8f0" stroke="' + LN + '" stroke-width="2.5"/>' +
      '<ellipse cx="56" cy="86" rx="26" ry="14" fill="#fff" stroke="' + LN + '" stroke-width="2"/><circle cx="48" cy="84" r="3" fill="#f1f5f9"/><circle cx="62" cy="88" r="3" fill="#f1f5f9"/>' +
      '<ellipse cx="114" cy="88" rx="24" ry="11" fill="#fdba74" stroke="#c2410c" stroke-width="2"/><path d="M138,88 l10,-8 v16 Z" fill="#fdba74" stroke="#c2410c" stroke-width="2"/><circle cx="100" cy="86" r="2" fill="' + LN + '"/>' +
      '<path d="M70,112 q14,-14 30,-4 q16,-12 30,2 Z" fill="#4ade80" stroke="#15803d" stroke-width="2"/><path d="M86,108 l4,-8 M110,108 l2,-9" stroke="#15803d" stroke-width="2"/>' +
      '<path d="M46,58 q-6,-10 0,-18 q6,-8 0,-16 M66,58 q-6,-10 0,-18 q6,-8 0,-16" stroke="#94a3b8" stroke-width="3" fill="none" stroke-linecap="round"/>'),
    vi: 'Khay cơm nóng có cá và rau xanh sạch sẽ.', en: 'A tray of hot rice with fish and fresh greens.'
  };
  A['s3-dg-habit-de1:C'] = {
    svg: small('<ellipse cx="80" cy="112" rx="62" ry="13" fill="#fff" stroke="' + LN + '" stroke-width="2.5"/>' +
      '<path d="M50,96 l-8,-6 v12 Z M74,96 l8,-6 v12 Z" fill="#f472b6" stroke="' + LN + '" stroke-width="1.5"/><ellipse cx="62" cy="96" rx="12" ry="8" fill="#f472b6" stroke="' + LN + '" stroke-width="2"/>' +
      '<path d="M92,104 l-8,-6 v12 Z M116,104 l8,-6 v12 Z" fill="#facc15" stroke="' + LN + '" stroke-width="1.5"/><ellipse cx="104" cy="104" rx="12" ry="8" fill="#facc15" stroke="' + LN + '" stroke-width="2"/>' +
      '<circle cx="62" cy="76" r="12" fill="#a78bfa" stroke="' + LN + '" stroke-width="2"/><path d="M62,64 v-4 M54,70 l14,12" stroke="#fff" stroke-width="2"/><path d="M62,88 v18" stroke="' + LN + '" stroke-width="3"/>' +
      '<circle cx="96" cy="84" r="9" fill="#38bdf8" stroke="' + LN + '" stroke-width="2"/><circle cx="118" cy="92" r="7" fill="#f87171" stroke="' + LN + '" stroke-width="2"/>' +
      '<rect x="146" y="44" width="30" height="74" rx="8" fill="#ef4444" stroke="' + LN + '" stroke-width="2.5"/><rect x="152" y="36" width="18" height="10" rx="2" fill="#94a3b8" stroke="' + LN + '" stroke-width="2"/><path d="M146,70 h30 M146,88 h30" stroke="#fff" stroke-width="4"/><circle cx="158" cy="104" r="2" fill="#fff"/><circle cx="166" cy="98" r="1.6" fill="#fff"/>'),
    vi: 'Đĩa đầy kẹo ngọt bên chai nước ngọt.', en: 'A plate full of candy next to a soda bottle.'
  };

  /* ======================= BÀI s3-nervous ======================= */
  A['s3-nv-parts-de1'] = {
    svg: card(
      at(150, 10, 1, fullBody({ brain: true, spine: true, nerves: true })) +
      line(162, 28, 262, 40, '#64748b', 2.5, ' stroke-dasharray="4 4"') + num(280, 40, 1) +
      line(152, 100, 262, 108, '#64748b', 2.5, ' stroke-dasharray="4 4"') + num(280, 108, 2) +
      line(194, 120, 262, 176, '#64748b', 2.5, ' stroke-dasharray="4 4"') + '<circle cx="194" cy="120" r="3.5" fill="#64748b"/>' + num(280, 176, 3), 220),
    vi: 'Hình người có ba bộ phận được đánh số 1, 2, 3.',
    en: 'A body outline with three parts numbered 1, 2, 3.'
  };
  A['s3-nv-parts-de2'] = {
    svg: card(
      '<rect x="0" y="0" width="400" height="220" rx="16" fill="#fff7ed"/>' + grass(200, 400, 20) +
      rose(130, 206, 1.4) +
      kid(300, 206, 1.15, { shirt: '#60a5fa', mood: 'happy', l: [-56, -70, -120, -68], r: [22, -38] }) +
      '<path d="M148,118 l-6,-10 M152,128 l10,-8 M150,136 l12,4" stroke="#ef4444" stroke-width="3" stroke-linecap="round"/>' +
      bubble(196, 8, 196, 60, 300, 90, lab(294, 33, 'Không cần dây!', 'No nerves needed!')) +
      lab(56, 36, 'Gai nhọn', 'Sharp thorn') + arrowR(64, 64, 132, 116, '#64748b', 3),
    220),
    vi: 'Nam chạm ngón tay vào gai hoa hồng và nói không cần dây thần kinh.',
    en: 'Nam touches a rose thorn and says nerves are not needed.'
  };
  A['s3-nv-protect-de1'] = {
    svg: card(
      '<rect x="0" y="0" width="400" height="220" rx="16" fill="#f0f9ff"/>' +
      '<rect x="16" y="70" width="14" height="130" fill="#cbd5e1" stroke="' + LN + '" stroke-width="2.5"/><path d="M30,100 H80 M30,130 H80 M30,160 H80 M44,90 V200 M64,90 V200" stroke="#64748b" stroke-width="3"/>' +
      '<rect x="0" y="200" width="400" height="20" fill="#cbd5e1"/>' +
      motorbike(150, 204, 1.15) +
      kid(262, 202, 1.05, { shirt: '#f472b6', girl: true, mood: 'dot' }) +
      kid(328, 202, 1.15, { shirt: '#22c55e', mood: 'dot' }) +
      q(296, 70, 56) +
      lab(140, 36, 'Đi xe máy', 'Motorbike ride'), 220),
    vi: 'Hai bạn nhỏ đứng cạnh xe máy trước cổng, trên đầu có dấu hỏi.',
    en: 'Two children by a motorbike at the gate, a question mark above them.'
  };
  A['s3-nv-protect-de2'] = {
    svg: card(
      '<rect x="0" y="0" width="400" height="220" rx="16" fill="#1e293b"/>' +
      '<rect x="20" y="14" width="80" height="62" rx="6" fill="#0f172a" stroke="#64748b" stroke-width="3"/><path d="M60,14 V76 M20,45 H100" stroke="#64748b" stroke-width="2.5"/><path d="M78,26 a12,12 0 1 0 8,18 a9,9 0 1 1 -8,-18 Z" fill="#fde047"/><circle cx="34" cy="28" r="2" fill="#fff"/><circle cx="46" cy="62" r="1.6" fill="#fff"/>' +
      clock(62, 128, 34, 11, 0, true) + lab(62, 188, '11 giờ đêm', '11 PM', '#fde68a') +
      '<rect x="180" y="150" width="150" height="40" rx="10" fill="#6366f1" stroke="#a5b4fc" stroke-width="2.5"/><rect x="180" y="190" width="10" height="22" fill="#475569"/><rect x="320" y="190" width="10" height="22" fill="#475569"/><rect x="314" y="120" width="22" height="70" rx="8" fill="#818cf8" stroke="#a5b4fc" stroke-width="2.5"/>' +
      kid(222, 186, 1.05, { sit: true, girl: true, shirt: '#f472b6', mood: 'tired', armsFront: true, l: [12, -54], r: [26, -52] }) +
      phone(244, 134, 1.0, true) +
      bubble(176, 10, 214, 58, 230, 82, lab(283, 34, 'Ngủ 5 tiếng đủ!', '5 hours is enough!')), 220),
    vi: 'Đêm khuya, đồng hồ chỉ 11 giờ, bé Hà mắt thâm vẫn chơi điện thoại.',
    en: 'Late at night, the clock shows 11; tired Ha still plays on a phone.'
  };
  A['s3-nv-apply-de1'] = {
    svg: card(
      '<rect x="0" y="0" width="400" height="220" rx="16" fill="#eef2ff"/>' +
      '<rect x="24" y="20" width="76" height="60" rx="6" fill="#1e3a8a" stroke="' + LN + '" stroke-width="2.5"/><path d="M62,20 V80 M24,50 H100" stroke="' + LN + '" stroke-width="2"/><path d="M80,30 a10,10 0 1 0 8,14 a8,8 0 1 1 -8,-14 Z" fill="#fde047"/><circle cx="38" cy="34" r="1.8" fill="#fff"/>' +
      clock(62, 132, 32, 9, 0) + lab(62, 190, '9 giờ tối', '9 PM') +
      '<rect x="130" y="130" width="196" height="50" rx="10" fill="#c4b5fd" stroke="' + LN + '" stroke-width="2.5"/><rect x="130" y="98" width="20" height="90" rx="6" fill="#a78bfa" stroke="' + LN + '" stroke-width="2.5"/><rect x="136" y="180" width="8" height="22" fill="#7c3aed"/><rect x="312" y="180" width="8" height="22" fill="#7c3aed"/>' +
      '<rect x="156" y="114" width="48" height="22" rx="10" fill="#fff" stroke="' + LN + '" stroke-width="2.5"/><path d="M200,128 Q260,112 324,128 L324,150 L200,150 Z" fill="#fbcfe8" stroke="' + LN + '" stroke-width="2.5"/>' +
      '<circle cx="362" cy="96" r="32" fill="#fde047" opacity=".35"/><path d="M346,100 L378,100 L370,76 L354,76 Z" fill="#fcd34d" stroke="' + LN + '" stroke-width="2.5"/><rect x="358" y="100" width="8" height="36" fill="#a16207"/><rect x="344" y="136" width="36" height="66" rx="4" fill="#d97706" stroke="' + LN + '" stroke-width="2.5"/>' +
      q(240, 92, 70), 220),
    vi: 'Phòng ngủ buổi tối có đèn ngủ vàng, đồng hồ 9 giờ và dấu hỏi.',
    en: 'A bedroom at night with a warm lamp, a clock at 9 and a question mark.'
  };
  A['s3-nv-apply-de2'] = {
    svg: card(
      '<rect x="0" y="0" width="400" height="220" rx="16" fill="#fefce8"/>' +
      '<rect x="20" y="16" width="110" height="86" rx="6" fill="#bae6fd" stroke="' + LN + '" stroke-width="2.5"/>' + tree(75, 100, 0.85) + '<path d="M75,16 V102 M20,59 H130" stroke="' + LN + '" stroke-width="2"/>' +
      table(190, 390, 150, 60) +
      book(250, 144, 1.0) + hourglass(340, 148, 0.75) +
      '<rect x="134" y="104" width="12" height="104" rx="4" fill="#a16207" stroke="' + LN + '" stroke-width="2.5"/><rect x="134" y="162" width="56" height="10" rx="4" fill="#ca8a04" stroke="' + LN + '" stroke-width="2.5"/><path d="M182,172 V208" stroke="' + LN + '" stroke-width="4"/>' +
      kid(160, 168, 1.05, { sit: true, shirt: '#fb923c', mood: 'tired', armsFront: true, l: [44, -26], r: [30, -24, 10, -62] }) +
      lab(300, 34, 'Học gần 1 giờ', 'Almost 1 hour'), 220),
    vi: 'Bạn nhỏ ngồi bàn học, chống cằm mỏi mệt, cạnh cửa sổ có cây.',
    en: 'A child at a desk rests chin on hand, tired, near a window with a tree.'
  };
  // Hình đáp án
  A['s3-nv-parts-de1:A'] = {
    svg: small(at(100, 72, 1.9, brainShape(null, true)) + at(100, 72, 1.3, cuteFace(6))),
    vi: 'Một bộ não màu hồng mặt cười.', en: 'A smiling pink brain.'
  };
  A['s3-nv-parts-de1:B'] = {
    svg: small(at(100, 74, 2.6, heartShape()) + at(100, 68, 1.2, cuteFace(0))),
    vi: 'Một trái tim màu đỏ mặt cười.', en: 'A smiling red heart.'
  };
  A['s3-nv-parts-de1:C'] = {
    svg: small(at(96, 72, 2.1, stomachShape()) + at(110, 76, 1.1, cuteFace(0))),
    vi: 'Một dạ dày màu hồng cam mặt cười.', en: 'A smiling pink-orange stomach.'
  };
  A['s3-nv-protect-de1:A'] = { svg: small(capHat(86, 90, 1.25)), vi: 'Chiếc mũ lưỡi trai bằng vải màu xanh nhạt.', en: 'A light blue cloth cap.' };
  A['s3-nv-protect-de1:B'] = { svg: small(strawHat(100, 92, 1.3)), vi: 'Chiếc mũ cói vành rộng màu vàng rơm.', en: 'A wide yellow straw hat.' };
  A['s3-nv-protect-de1:C'] = { svg: small(helmet(100, 74, 1.35)), vi: 'Chiếc mũ bảo hiểm trẻ em màu đỏ có quai cài.', en: 'A red child helmet with a chin strap.' };

  /* ======================= BÀI s3-harmful ======================= */
  A['s3-hm-know-de1'] = {
    svg: card(
      '<rect x="20" y="132" width="360" height="12" rx="5" fill="#d97706" stroke="' + LN + '" stroke-width="2.5"/>' +
      glassWater(80, 132, 1.4) + milkBox(200, 132, 1.3) + beerMug(312, 132, 1.3) +
      lab(80, 176, 'Nước lọc', 'Water') + lab(200, 176, 'Sữa tươi', 'Milk') + lab(312, 176, 'Bia', 'Beer'), 220),
    vi: 'Trên bàn có ly nước lọc, hộp sữa tươi và cốc bia.',
    en: 'A table with a glass of water, a milk carton and a beer mug.'
  };
  A['s3-hm-know-de2'] = {
    svg: card(
      '<rect x="0" y="0" width="400" height="220" rx="16" fill="#fff7ed"/>' +
      '<rect x="20" y="14" width="72" height="56" rx="6" fill="#1e3a8a" stroke="' + LN + '" stroke-width="2.5"/><path d="M56,14 V70 M20,42 H92" stroke="' + LN + '" stroke-width="2"/><path d="M74,22 a10,10 0 1 0 8,14 a8,8 0 1 1 -8,-14 Z" fill="#fde047"/>' +
      clock(56, 122, 32, 8, 0) + lab(56, 180, '8 giờ tối', '8 PM') +
      table(120, 300, 150, 60) + coffee(190, 146, 1.2) +
      kid(330, 206, 1.25, { shirt: '#facc15', mood: 'happy', l: [-30, -60, -48, -74], r: [22, -38] }) +
      lab(220, 38, 'Cà phê', 'Coffee') + '<path d="M210,64 L196,94" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 4"/>', 220),
    vi: 'Buổi tối 8 giờ, bé Bi chỉ tay vào tách cà phê nóng trên bàn.',
    en: 'At 8 PM, Bi points at a hot cup of coffee on the table.'
  };
  A['s3-hm-say-no-de1'] = {
    svg: card(
      '<rect x="0" y="0" width="400" height="220" rx="16" fill="#f1f5f9"/>' +
      '<rect x="0" y="200" width="400" height="20" fill="#cbd5e1"/>' +
      '<rect x="16" y="44" width="20" height="160" fill="#fca5a5" stroke="' + LN + '" stroke-width="2.5"/><rect x="148" y="44" width="20" height="160" fill="#fca5a5" stroke="' + LN + '" stroke-width="2.5"/><rect x="8" y="26" width="168" height="30" rx="8" fill="#ef4444" stroke="' + LN + '" stroke-width="2.5"/>' + at(92, 41, 0.5, book(0, 0, 1, '#fff')) +
      '<path d="M36,120 H148 M36,160 H148 M56,56 V200 M78,56 V200 M100,56 V200 M122,56 V200" stroke="#64748b" stroke-width="3"/>' +
      kid(228, 206, 1.1, { shirt: '#38bdf8', mood: 'worried', l: [-22, -40], r: [22, -40] }) + '<rect x="208" y="136" width="10" height="32" rx="4" fill="#f97316" stroke="' + LN + '" stroke-width="2"/>' +
      kid(350, 206, 1.32, { shirt: '#475569', pants: '#1e293b', cap: '#78716c', beard: true, mood: 'dot', l: [-50, -70], r: [22, -36] }) +
      cigarette(270, 114, 1.1, true) +
      lab(290, 34, 'Người lạ mời', 'A stranger offers'), 220),
    vi: 'Ngoài cổng trường, người lạ giơ điếu thuốc lá mời bạn nhỏ.',
    en: 'Outside the school gate, a stranger holds out a cigarette to a child.'
  };
  A['s3-hm-say-no-de2'] = {
    svg: card(
      '<rect x="0" y="0" width="400" height="220" rx="16" fill="#fefce8"/>' +
      '<path d="M0,10 Q110,36 220,10" stroke="#f472b6" stroke-width="3" fill="none"/><path d="M40,18 l8,14 l8,-12 Z M100,24 l8,14 l8,-14 Z M160,22 l8,14 l8,-12 Z" fill="#facc15" stroke="' + LN + '" stroke-width="1.5"/>' +
      kid(88, 200, 1.5, { shirt: '#16a34a', pants: '#334155', mood: 'happy', beard: true, l: [-22, -40], r: [40, -62] }) +
      '<g transform="translate(160,112) rotate(22) scale(0.7)">' + beerMug(0, 0, 1) + '</g>' +
      table(150, 390, 162, 38) + '<ellipse cx="350" cy="158" rx="26" ry="6" fill="#fff" stroke="' + LN + '" stroke-width="2"/><circle cx="342" cy="152" r="6" fill="#ef4444"/><circle cx="356" cy="152" r="6" fill="#facc15"/>' +
      kid(262, 200, 1.1, { shirt: '#f97316', mood: 'worried', l: [-22, -38], r: [24, -78, 14, -98] }) +
      q(222, 108, 34, '#7c3aed') +
      lab(308, 40, 'Mời nếm bia', 'Offered some beer'), 220),
    vi: 'Ở bữa tiệc, người lớn đưa cốc bia mời Nam; Nam gãi đầu phân vân.',
    en: 'At a party, an adult offers Nam beer; Nam scratches his head, unsure.'
  };
  A['s3-hm-apply-de1'] = {
    svg: card(
      '<rect x="40" y="90" width="320" height="120" fill="#fef3c7" stroke="' + LN + '" stroke-width="2.5"/>' +
      '<path d="M30,90 L370,90 L360,62 L40,62 Z" fill="#fff" stroke="' + LN + '" stroke-width="2.5"/>' +
      '<path d="M40,62 L80,62 L76,90 L30,90 Z M120,62 L160,62 L159,90 L118,90 Z M200,62 L240,62 L241,90 L200,90 Z M280,62 L320,62 L324,90 L282,90 Z" fill="#f87171" stroke="' + LN + '" stroke-width="2"/>' +
      '<rect x="170" y="116" width="60" height="94" rx="4" fill="#b45309" stroke="' + LN + '" stroke-width="2.5"/><circle cx="220" cy="164" r="3.5" fill="#fde047"/>' +
      '<rect x="60" y="110" width="80" height="50" rx="4" fill="#bae6fd" stroke="' + LN + '" stroke-width="2.5"/><rect x="260" y="110" width="80" height="50" rx="4" fill="#bae6fd" stroke="' + LN + '" stroke-width="2.5"/>' +
      lab(200, 30, 'Quán ăn', 'Restaurant') +
      kid(70, 214, 1.4, { shirt: '#a855f7', pants: '#334155', girl: true, hair: '#1f2937', mood: 'dot' }) + kid(122, 214, 1.0, { shirt: '#22c55e', mood: 'dot' }) +
      q(300, 200, 56), 220),
    vi: 'Mẹ và bé đứng trước một quán ăn, bên cạnh có dấu hỏi.',
    en: 'A mother and child stand outside a restaurant beside a question mark.'
  };
  A['s3-hm-apply-de2'] = {
    svg: card(
      '<rect x="0" y="0" width="400" height="220" rx="16" fill="#e0f2fe"/>' + sun(352, 44, 20) + cloud(250, 40, 0.9) +
      '<path d="M0,150 Q200,120 400,150 V220 H0 Z" fill="#86efac" stroke="#16a34a" stroke-width="3"/>' +
      '<path d="M150,220 Q190,170 230,138 L262,138 Q240,170 250,220 Z" fill="#fde68a" stroke="#ca8a04" stroke-width="2"/>' +
      tree(46, 162, 1.1) + tree(330, 160, 0.9) +
      '<circle cx="110" cy="176" r="6" fill="#f472b6"/><circle cx="124" cy="184" r="6" fill="#facc15"/><circle cx="300" cy="190" r="6" fill="#f472b6"/>' +
      q(200, 120, 72) +
      lab(120, 36, 'Cuối tuần', 'Weekend'), 220),
    vi: 'Công viên xanh ngày nắng đẹp cuối tuần, giữa có dấu hỏi.',
    en: 'A green park on a sunny weekend with a question mark in the middle.'
  };
  // Hình đáp án
  A['s3-hm-know-de1:A'] = { svg: small(beerMug(92, 128, 1.6)), vi: 'Một cốc bia vàng có bọt trắng.', en: 'A yellow mug of beer with white foam.' };
  A['s3-hm-know-de1:B'] = { svg: small(glassWater(100, 120, 1.9)), vi: 'Một ly nước lọc trong veo.', en: 'A glass of clear water.' };
  A['s3-hm-know-de1:C'] = { svg: small(milkBox(100, 128, 1.75)), vi: 'Một hộp sữa tươi có ống hút.', en: 'A carton of fresh milk with a straw.' };
  A['s3-hm-apply-de1:A'] = {
    svg: small(table(30, 170, 96, 34) + '<ellipse cx="74" cy="92" rx="22" ry="5" fill="#fff" stroke="' + LN + '" stroke-width="2"/><ellipse cx="126" cy="92" rx="22" ry="5" fill="#fff" stroke="' + LN + '" stroke-width="2"/>' +
      smokeCloud(60, 40, 1.0) + smokeCloud(146, 32, 0.9) + smokeCloud(104, 62, 0.7) + cigarette(150, 84, 0.8, false)),
    vi: 'Bàn ăn bị khói thuốc xám bao quanh.', en: 'A dining table surrounded by grey cigarette smoke.'
  };
  A['s3-hm-apply-de1:B'] = {
    svg: small(table(30, 170, 96, 34) + '<ellipse cx="74" cy="92" rx="22" ry="5" fill="#fff" stroke="' + LN + '" stroke-width="2"/><path d="M60,90 q14,-16 28,0" fill="#fb923c" stroke="' + LN + '" stroke-width="2"/><ellipse cx="128" cy="92" rx="22" ry="5" fill="#fff" stroke="' + LN + '" stroke-width="2"/><circle cx="122" cy="86" r="5" fill="#4ade80"/><circle cx="134" cy="86" r="5" fill="#ef4444"/>' +
      noSmoke(100, 40, 26) + sun(170, 26, 9)),
    vi: 'Bàn ăn sạch sẽ, có biển cấm hút thuốc phía trên.', en: 'A clean dining table under a no-smoking sign.'
  };
  A['s3-hm-apply-de1:C'] = {
    svg: small('<rect x="30" y="50" width="12" height="80" rx="4" fill="#a16207" stroke="' + LN + '" stroke-width="2.5"/><rect x="30" y="94" width="56" height="10" rx="4" fill="#ca8a04" stroke="' + LN + '" stroke-width="2.5"/><path d="M38,104 V130 M80,104 V130" stroke="' + LN + '" stroke-width="4"/>' +
      '<rect x="100" y="104" width="76" height="8" rx="3" fill="#94a3b8" stroke="' + LN + '" stroke-width="2"/><path d="M138,112 V130 M122,130 H154" stroke="' + LN + '" stroke-width="4"/>' +
      '<ellipse cx="138" cy="96" rx="32" ry="10" fill="#64748b" stroke="' + LN + '" stroke-width="2.5"/><ellipse cx="138" cy="93" rx="22" ry="5" fill="#334155"/>' +
      cigarette(142, 88, 1.3, true) + smokeCloud(150, 40, 0.8) + smokeCloud(100, 28, 0.55)),
    vi: 'Chiếc ghế đặt sát gạt tàn có điếu thuốc đang bốc khói.', en: 'A chair right beside an ashtray with a smoking cigarette.'
  };
  A['s3-hm-apply-de2:A'] = {
    svg: small('<rect x="134" y="30" width="58" height="44" rx="4" fill="#1e293b" stroke="' + LN + '" stroke-width="2.5"/><rect x="139" y="35" width="48" height="34" fill="#38bdf8"/><path d="M156,74 L152,88 M170,74 L174,88 M144,88 H182" stroke="' + LN + '" stroke-width="3"/>' +
      '<rect x="10" y="88" width="118" height="30" rx="12" fill="#f97316" stroke="' + LN + '" stroke-width="2.5"/><rect x="6" y="66" width="18" height="52" rx="8" fill="#ea580c" stroke="' + LN + '" stroke-width="2.5"/><path d="M20,118 V132 M116,118 V132" stroke="' + LN + '" stroke-width="4"/>' +
      '<g transform="translate(118,80) scale(0.68) rotate(-90)">' + kid(0, 0, 1, { shirt: '#a78bfa', mood: 'dot', l: [-20, -40], r: [20, -40] }) + '</g>' +
      '<rect x="24" y="58" width="20" height="16" rx="6" fill="#fff" stroke="' + LN + '" stroke-width="2"/>'),
    vi: 'Bạn nhỏ nằm dài trên ghế xem ti vi.', en: 'A child lies on a sofa watching TV.'
  };
  A['s3-hm-apply-de2:B'] = {
    svg: small('<rect x="0" y="0" width="200" height="140" rx="14" fill="#312e81"/>' +
      '<circle cx="146" cy="62" r="44" fill="#67e8f9" opacity=".18"/><rect x="122" y="34" width="60" height="44" rx="4" fill="#0f172a" stroke="#94a3b8" stroke-width="2.5"/><rect x="127" y="39" width="50" height="34" fill="#22d3ee"/><path d="M138,62 l8,-12 l8,12 Z" fill="#f472b6"/><circle cx="164" cy="52" r="4" fill="#facc15"/><path d="M152,78 V96 M136,96 H168" stroke="#94a3b8" stroke-width="3"/>' +
      '<rect x="50" y="102" width="50" height="12" rx="4" fill="#64748b" stroke="#94a3b8" stroke-width="2"/><path d="M60,114 V136 M92,114 V136" stroke="#94a3b8" stroke-width="4"/>' +
      kid(62, 136, 1.0, { sit: true, shirt: '#ef4444', mood: 'ooh', armsFront: true, l: [22, -44], r: [34, -44] }) +
      '<rect x="80" y="80" width="28" height="12" rx="6" fill="#1e293b" stroke="#94a3b8" stroke-width="1.5"/>'),
    vi: 'Bạn nhỏ ngồi trong phòng tối chơi trò chơi điện tử.', en: 'A child sits in a dark room playing video games.'
  };
  A['s3-hm-apply-de2:C'] = {
    svg: small('<rect x="0" y="0" width="200" height="140" rx="14" fill="#e0f2fe"/>' + tree(26, 110, 0.7) + tree(176, 110, 0.6) +
      '<rect x="0" y="108" width="200" height="32" fill="#86efac"/><path d="M0,108 H200" stroke="#16a34a" stroke-width="2.5"/>' +
      bike(70, 126, 1.25, '#f97316') + kid(64, 98, 0.62, { shirt: '#6366f1', pants: '#334155', mood: 'happy', noLegs: true, l: [24, -54], r: [30, -52] }) + limb3([62, 78, 70, 98, 64, 108], '#334155', 5) +
      bike(144, 126, 0.95, '#22c55e') + kid(140, 104, 0.5, { shirt: '#f472b6', girl: true, mood: 'happy', noLegs: true, l: [26, -54], r: [32, -52] }) + limb3([138, 88, 146, 104, 140, 112], '#1e40af', 4) +
      sun(180, 20, 9)),
    vi: 'Bố và bé vui vẻ đạp xe dưới hàng cây công viên.', en: 'A parent and child happily bike under park trees.'
  };

  /* ======================= TRÒ CHƠI ======================= */
  // s3-dg-habit-game1 (phân loại)
  A['s3-dg-habit-game1:1'] = {
    svg: small(table(20, 180, 112, 24) + bowl(140, 98, 0.5, true) + chopsticks(150, 82, 178, 60) +
      kid(70, 132, 1.0, { shirt: '#4ade80', mood: 'chew', noLegs: true }) +
      '<path d="M100,44 q6,-4 10,0 M100,56 q6,-4 10,0" stroke="#94a3b8" stroke-width="2.5" fill="none" stroke-linecap="round"/>'),
    vi: 'Bé ngồi ăn cơm, nhai chậm rãi vui vẻ.', en: 'A child eats rice, chewing slowly and happily.'
  };
  A['s3-dg-habit-game1:2'] = {
    svg: small(kid(90, 132, 1.15, { shirt: '#38bdf8', girl: true, mood: 'calm', l: [-22, -36], r: [20, -64, 14, -84] }) +
      at(104, 52, 0.55, '<path d="M-18,-50 L18,-50 L14,0 L-14,0 Z" fill="#e0f2fe" stroke="' + LN + '" stroke-width="3.5"/><path d="M-16.5,-38 L16.5,-38 L14,-2 L-14,-2 Z" fill="#7dd3fc"/>') +
      '<circle cx="160" cy="40" r="6" fill="#7dd3fc" stroke="#0284c7" stroke-width="2"/><circle cx="172" cy="60" r="4" fill="#7dd3fc" stroke="#0284c7" stroke-width="2"/>'),
    vi: 'Bé đang uống một cốc nước lọc sạch.', en: 'A child drinks a glass of clean water.'
  };
  A['s3-dg-habit-game1:3'] = {
    svg: small(grass(118, 200, 22) + bowl(28, 110, 0.45, false) +
      kid(104, 126, 1.05, { belly: true, run: true, shirt: '#fb923c', mood: 'ooh', l: [-30, -70], r: [28, -46] }) +
      '<path d="M156,46 h22 M150,60 h28 M158,74 h20" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>'),
    vi: 'Bé bụng no đang chạy nhảy mạnh.', en: 'A child with a full tummy runs hard.'
  };
  A['s3-dg-habit-game1:4'] = { svg: A['s3-dg-habit-de1:A'].svg.replace('fill="#facc15"', 'fill="#f472b6"'), vi: 'Đĩa thức ăn có ruồi bay quanh.', en: 'A plate of food with flies around it.' };
  // s3-dg-path-game2 (xếp thứ tự): mỗi thẻ là nửa thân người, tô sáng một cơ quan
  function organCard(o) { return small(at(100, 6, 0.64, torso(o))); }
  A['s3-dg-path-game2:1'] = {
    svg: small('<circle cx="100" cy="66" r="50" fill="' + SKL + '" stroke="' + LN + '" stroke-width="3"/><path d="M52,56 Q50,12 100,14 Q150,12 148,56 Q130,34 104,38 Q76,30 52,56 Z" fill="#3f2a1d" stroke="' + LN + '" stroke-width="2.5"/>' +
      '<path d="M76,60 q6,-7 12,0 M112,60 q6,-7 12,0" stroke="' + LN + '" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="70" cy="80" r="8" fill="#fda4af" opacity=".8"/><circle cx="130" cy="80" r="8" fill="#fda4af" opacity=".8"/>' +
      '<ellipse cx="100" cy="92" rx="18" ry="12" fill="#991b1b" stroke="' + LN + '" stroke-width="2.5"/><path d="M86,86 h28" stroke="#fff" stroke-width="5"/><ellipse cx="100" cy="98" rx="9" ry="4" fill="#fb7185"/>' +
      '<ellipse cx="160" cy="112" rx="13" ry="10" fill="#fff" stroke="' + LN + '" stroke-width="2.5"/><circle cx="156" cy="110" r="1.8" fill="#cbd5e1"/><circle cx="164" cy="114" r="1.8" fill="#cbd5e1"/>' + arrowR(146, 106, 124, 98, '#94a3b8', 3)),
    vi: 'Khuôn mặt bé đang há miệng, viên cơm sắp đưa vào.', en: 'A child opens the mouth as a rice ball comes in.'
  };
  A['s3-dg-path-game2:2'] = { svg: organCard({ eso: true, esoW: 9 }), vi: 'Thân người, ống từ cổ xuống ngực được tô cam.', en: 'A body with the tube from neck to chest in orange.' };
  A['s3-dg-path-game2:3'] = { svg: organCard({ stomach: true }), vi: 'Thân người, dạ dày được tô hồng.', en: 'A body with the stomach in pink.' };
  A['s3-dg-path-game2:4'] = { svg: organCard({ intest: true }), vi: 'Thân người, ruột cuộn ở bụng dưới được tô cam.', en: 'A body with the coiled intestines in orange.' };
  // s3-nv-parts-game2 (xếp thứ tự): đường đi của tin khi chạm gai
  A['s3-nv-parts-game2:1'] = {
    svg: small(rose(84, 136, 1.1) +
      '<path d="M200,98 L152,98 Q140,98 140,90 L104,74" stroke="' + LN + '" stroke-width="15" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M200,98 L152,98 Q140,98 140,90 L104,74" stroke="' + SK + '" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M96,64 l-4,-8 M100,62 l6,-7 M104,66 l9,-2" stroke="#ef4444" stroke-width="2.5" stroke-linecap="round"/>'),
    vi: 'Đầu ngón tay chạm vào gai hoa hồng.', en: 'A fingertip touches a rose thorn.'
  };
  A['s3-nv-parts-game2:2'] = {
    svg: small(at(100, 4, 0.66, fullBody({ spine: true, face: true })) +
      at(100, 4, 0.66, '<path d="M50,124 L28,66 L0,64" stroke="#facc15" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="10 7"/>') +
      arrowR(126, 60, 112, 47, '#ca8a04', 3.5) + '<path d="M128,86 l6,-4 l-2,8 l8,-2" stroke="#ef4444" stroke-width="2.5" fill="none"/><circle cx="133" cy="88" r="6" fill="#fde047" stroke="#ca8a04" stroke-width="2"/>'),
    vi: 'Tia tín hiệu vàng chạy dọc cánh tay lên lưng.', en: 'A yellow signal runs up the arm to the back.'
  };
  A['s3-nv-parts-game2:3'] = {
    svg: small(at(100, 6, 0.62, fullBody({ spine: true, brain: true, face: true })) +
      '<circle cx="100" cy="20" r="22" fill="#fde047" opacity=".35"/><circle cx="100" cy="56" r="20" fill="#fde047" opacity=".3"/>' +
      at(100, 6, 0.62, '<path d="M0,64 L28,66 L50,124" stroke="#22c55e" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="10 7"/>') +
      arrowR(124, 66, 131, 82, '#16a34a', 3.5) +
      '<path d="M66,18 l-10,-4 M64,30 l-12,0 M134,18 l10,-4 M136,30 l12,0" stroke="#f59e0b" stroke-width="3" stroke-linecap="round"/>'),
    vi: 'Tuỷ sống và não sáng lên, gửi tín hiệu xanh xuống cánh tay.', en: 'Spine and brain light up and send a green signal down the arm.'
  };
  A['s3-nv-parts-game2:4'] = {
    svg: small(rose(60, 136, 1.1) +
      '<path d="M200,104 L170,104 Q158,104 156,96 L136,80" stroke="' + LN + '" stroke-width="15" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M200,104 L170,104 Q158,104 156,96 L136,80" stroke="' + SK + '" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
      arrowR(124, 54, 156, 54, '#16a34a', 4) + '<path d="M106,70 h12 M104,82 h14 M108,94 h10" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>'),
    vi: 'Bàn tay rụt nhanh ra xa bông hoa hồng.', en: 'The hand pulls quickly away from the rose.'
  };
})(typeof window === 'undefined' ? globalThis : window);
