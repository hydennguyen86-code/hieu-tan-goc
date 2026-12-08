/* Hình bộ ôn tập TNXH 3 · nhóm 4: bài s3-materials, s3-states, s3-heat, s3-static (drills/tnxh3-on-tap.js đọc KL.tnxh3Art). */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {}, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var A = KL.tnxh3Art = KL.tnxh3Art || {};
  var SK = '#334155', INK = '#1e293b';
  function small(inner, bg) { return '<svg viewBox="0 0 200 140" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="140" rx="14" fill="' + (bg || '#f8fafc') + '"/>' + inner + '</svg>'; }
  function bg(fill) { return '<rect width="400" height="220" rx="16" fill="' + fill + '"/>'; }
  function tr(x, y, s, inner, rot) { return '<g transform="translate(' + x + ',' + y + ')' + (rot ? ' rotate(' + rot + ')' : '') + (s && s !== 1 ? ' scale(' + s + ')' : '') + '">' + inner + '</g>'; }
  function L(label) { return { size: 22, weight: 800, fill: label || INK }; }
  function lab(x, y, vi, en, fill) { return T(x, y, vi, en, L(fill)); }

  /* ---------- small parts ---------- */
  function face(x, y, s, mouth) {
    var m = mouth === 'o' ? '<circle cx="0" cy="8" r="3" fill="#7f1d1d"/>' : '<path d="M-5,6 Q0,11 5,6" stroke="' + INK + '" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
    return tr(x, y, s, '<circle cx="-14" cy="6" r="3.5" fill="#fda4af" opacity=".85"/><circle cx="14" cy="6" r="3.5" fill="#fda4af" opacity=".85"/>' +
      '<circle cx="-8" cy="0" r="3" fill="' + INK + '"/><circle cx="8" cy="0" r="3" fill="' + INK + '"/><circle cx="-7" cy="-1" r="1" fill="#fff"/><circle cx="9" cy="-1" r="1" fill="#fff"/>' + m);
  }
  function qm(x, y, size, fill) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + size + '" font-weight="900" fill="' + (fill || '#8b5cf6') + '" stroke="#fff" stroke-width="2" paint-order="stroke">?</text>'; }
  function bubble(x, y, w, h, tx, ty, vi, en) {
    var cx = x + w / 2;
    return '<path d="M' + (cx - 14) + ',' + (y + h - 2) + ' L' + tx + ',' + ty + ' L' + (cx + 10) + ',' + (y + h - 2) + ' Z" fill="#fff" stroke="' + SK + '" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="16" fill="#fff" stroke="' + SK + '" stroke-width="2.5"/>' +
      '<rect x="' + (cx - 13) + '" y="' + (y + h - 4) + '" width="22" height="5" fill="#fff"/>' +
      lab(cx, y + 25, vi, en);
  }
  function wave(x, y, w, c) { return '<path d="M' + x + ',' + y + ' q' + (w / 4) + ',-6 ' + (w / 2) + ',0 t' + (w / 2) + ',0" stroke="' + (c || '#fff') + '" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".8"/>'; }
  function steam(x, y, h, c, lean) {
    var l = lean || 0, q = h / 4;
    return '<path d="M' + x + ',' + y + ' q-7,' + (-q) + ' ' + (l / 2) + ',' + (-2 * q) + ' t' + (l / 2) + ',' + (-2 * q) + '" stroke="' + (c || '#94a3b8') + '" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".75"/>';
  }
  function drop(x, y, s, fill) { return tr(x, y, s || 1, '<path d="M0,-8 Q7,2 0,7 Q-7,2 0,-8Z" fill="' + (fill || '#93c5fd') + '" stroke="#2563eb" stroke-width="1.8"/><circle cx="-2" cy="1" r="1.4" fill="#fff"/>'); }

  /* ---------- people ---------- */
  function kid(x, y, s, o) {
    o = o || {};
    var skin = o.skin || '#fcd9b6', shirt = o.shirt || '#38bdf8', pants = o.pants || '#1d4ed8', hair = o.hair || '#3f2a1d';
    var aL = o.armL || [-22, -40], aR = o.armR || [22, -40], m = '';
    if (o.run) {
      m += '<path d="M-4,-36 L-18,-6" stroke="' + SK + '" stroke-width="11" stroke-linecap="round"/><path d="M-4,-36 L-18,-6" stroke="' + pants + '" stroke-width="7" stroke-linecap="round"/>' +
        '<path d="M4,-36 L16,-3" stroke="' + SK + '" stroke-width="11" stroke-linecap="round"/><path d="M4,-36 L16,-3" stroke="' + pants + '" stroke-width="7" stroke-linecap="round"/>' +
        '<ellipse cx="-22" cy="-4" rx="7" ry="4" fill="' + SK + '"/><ellipse cx="20" cy="-1" rx="7" ry="4" fill="' + SK + '"/>';
    } else {
      m += '<rect x="-11" y="-38" width="9" height="35" rx="3" fill="' + pants + '" stroke="' + SK + '" stroke-width="2"/><rect x="2" y="-38" width="9" height="35" rx="3" fill="' + pants + '" stroke="' + SK + '" stroke-width="2"/>' +
        '<ellipse cx="-8" cy="-2" rx="8" ry="4" fill="' + SK + '"/><ellipse cx="8" cy="-2" rx="8" ry="4" fill="' + SK + '"/>';
    }
    if (o.mom) m += '<path d="M-14,-64 L-24,-28 L24,-28 L14,-64 Z" fill="' + shirt + '" stroke="' + SK + '" stroke-width="2.2" stroke-linejoin="round"/>';
    if (o.mom || o.girl) m += '<path d="M-21,-96 C-27,-66 -18,-66 -12,-70 L12,-70 C18,-66 27,-66 21,-96 Z" fill="' + hair + '"/>';
    m += '<path d="M-14,-36 L-13,-70 Q0,-77 13,-70 L14,-36 Z" fill="' + shirt + '" stroke="' + SK + '" stroke-width="2.2" stroke-linejoin="round"/>';
    if (o.apron) m += '<path d="M-8,-64 L8,-64 L10,-32 L-10,-32 Z" fill="#fff" stroke="' + SK + '" stroke-width="1.5"/>';
    m += '<path d="M-11,-67 L' + aL[0] + ',' + aL[1] + '" stroke="' + SK + '" stroke-width="9" stroke-linecap="round"/><path d="M-11,-67 L' + aL[0] + ',' + aL[1] + '" stroke="' + shirt + '" stroke-width="5.5" stroke-linecap="round"/>' +
      '<path d="M11,-67 L' + aR[0] + ',' + aR[1] + '" stroke="' + SK + '" stroke-width="9" stroke-linecap="round"/><path d="M11,-67 L' + aR[0] + ',' + aR[1] + '" stroke="' + shirt + '" stroke-width="5.5" stroke-linecap="round"/>' +
      '<circle cx="' + aL[0] + '" cy="' + aL[1] + '" r="5" fill="' + skin + '" stroke="' + SK + '" stroke-width="1.8"/><circle cx="' + aR[0] + '" cy="' + aR[1] + '" r="5" fill="' + skin + '" stroke="' + SK + '" stroke-width="1.8"/>';
    if (o.girl) m += '<circle cx="-23" cy="-104" r="7" fill="' + hair + '"/><circle cx="23" cy="-104" r="7" fill="' + hair + '"/><circle cx="-20" cy="-111" r="3.5" fill="#f472b6"/><circle cx="20" cy="-111" r="3.5" fill="#f472b6"/>';
    if (o.mom) m += '<circle cx="0" cy="-119" r="9" fill="' + hair + '"/>';
    if (!o.noHead) {
      m += '<circle cx="0" cy="-96" r="20" fill="' + skin + '" stroke="' + SK + '" stroke-width="2.2"/>' +
        '<path d="M-21,-94 C-24,-123 24,-123 21,-94 C14,-107 -6,-111 -21,-94 Z" fill="' + hair + '"/>' +
        '<circle cx="-12" cy="-89" r="3.5" fill="#fda4af" opacity=".85"/><circle cx="12" cy="-89" r="3.5" fill="#fda4af" opacity=".85"/>' +
        '<circle cx="-7" cy="-96" r="2.6" fill="' + INK + '"/><circle cx="7" cy="-96" r="2.6" fill="' + INK + '"/>';
      var mo = o.mouth;
      if (mo === 'o') m += '<ellipse cx="0" cy="-86" rx="3" ry="3.8" fill="#7f1d1d"/>';
      else if (mo === 'flat') m += '<path d="M-5,-86 Q0,-88 5,-86" stroke="' + INK + '" stroke-width="2" fill="none" stroke-linecap="round"/>';
      else if (mo === 'grin') m += '<path d="M-7,-89 Q0,-78 7,-89 Z" fill="#7f1d1d" stroke="' + INK + '" stroke-width="1.5" stroke-linejoin="round"/>';
      else m += '<path d="M-6,-88 Q0,-82 6,-88" stroke="' + INK + '" stroke-width="2" fill="none" stroke-linecap="round"/>';
      if (o.shake) m += '<path d="M-30,-104 q-6,8 0,16 M-36,-106 q-7,10 0,20 M30,-104 q6,8 0,16 M36,-106 q7,10 0,20" stroke="' + SK + '" stroke-width="2" fill="none" stroke-linecap="round"/>';
    }
    return tr(x, y, s, m, o.rot);
  }

  /* ---------- nature ---------- */
  function sun(x, y, r) {
    var rays = '', i, a;
    for (i = 0; i < 8; i++) { a = i * Math.PI / 4; rays += '<path d="M' + (x + Math.cos(a) * (r + 5)).toFixed(1) + ',' + (y + Math.sin(a) * (r + 5)).toFixed(1) + ' L' + (x + Math.cos(a) * (r + 14)).toFixed(1) + ',' + (y + Math.sin(a) * (r + 14)).toFixed(1) + '" stroke="#f59e0b" stroke-width="4" stroke-linecap="round"/>'; }
    return rays + '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fde047" stroke="#f59e0b" stroke-width="3"/>' + face(x, y - r * 0.1, r / 26);
  }
  function cloud(x, y, s, fill, stroke, happy) {
    return tr(x, y, s, '<path d="M-42,12 C-62,12 -60,-16 -36,-12 C-34,-36 -4,-40 4,-20 C14,-38 42,-30 38,-8 C58,-8 58,12 40,12 Z" fill="' + (fill || '#fff') + '" stroke="' + (stroke || '#94a3b8') + '" stroke-width="3" stroke-linejoin="round"/>' + (happy ? face(0, -2, 0.8) : ''));
  }
  function bolt(x, y, s) { return tr(x, y, s, '<path d="M0,0 L-14,30 L-2,30 L-12,60 L18,20 L5,20 L14,0 Z" fill="#facc15" stroke="#ca8a04" stroke-width="2.5" stroke-linejoin="round"/>'); }
  function rain(x, y, w, n) { var s = '', i; for (i = 0; i < n; i++) s += '<path d="M' + (x + i * w / n) + ',' + (y + (i % 2) * 8) + ' l-5,12" stroke="#3b82f6" stroke-width="3" stroke-linecap="round"/>'; return s; }
  function wind(x, y, w) {
    return '<path d="M' + x + ',' + y + ' h' + w + ' c14,0 14,-18 0,-18" stroke="#64748b" stroke-width="3.5" fill="none" stroke-linecap="round"/>' +
      '<path d="M' + (x + 14) + ',' + (y + 16) + ' h' + (w * 0.8) + ' c12,0 12,16 0,16" stroke="#64748b" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
  }
  function tree(x, y, h) {
    var cy = y - h * 0.68, rx = h * 0.26, ry = h * 0.3;
    return '<rect x="' + (x - 8) + '" y="' + (y - h * 0.45) + '" width="16" height="' + (h * 0.45) + '" rx="3" fill="#92400e" stroke="#78350f" stroke-width="2.5"/>' +
      '<ellipse cx="' + x + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="#22c55e" stroke="#15803d" stroke-width="3"/>' +
      '<ellipse cx="' + (x - rx * 0.35) + '" cy="' + (cy - ry * 0.35) + '" rx="' + (rx * 0.35) + '" ry="' + (ry * 0.25) + '" fill="#4ade80"/>';
  }
  function house(x, y, s, o) {
    o = o || {};
    var m = '<rect x="-50" y="-60" width="100" height="60" fill="#fef3c7" stroke="' + SK + '" stroke-width="2.5"/>' +
      '<path d="M-62,-58 L0,-100 L62,-58 Z" fill="#ea580c" stroke="#9a3412" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M-44,-70 L44,-70 M-28,-82 L28,-82 M-12,-94 L12,-94" stroke="#9a3412" stroke-width="2"/>' +
      '<rect x="-38" y="-46" width="28" height="24" fill="#93c5fd" stroke="' + SK + '" stroke-width="2.2"/>' +
      (o.shut ? '<rect x="-38" y="-46" width="14" height="24" fill="#a16207" stroke="' + SK + '" stroke-width="2"/><rect x="-24" y="-46" width="14" height="24" fill="#a16207" stroke="' + SK + '" stroke-width="2"/>' : '<path d="M-24,-46 V-22 M-38,-34 H-10" stroke="' + SK + '" stroke-width="2"/>');
    m += o.openDoor ? '<rect x="8" y="-42" width="26" height="42" fill="#451a03" stroke="' + SK + '" stroke-width="2.2"/><path d="M34,-42 L42,-38 L42,2 L34,0 Z" fill="#b45309" stroke="' + SK + '" stroke-width="2"/>'
      : '<rect x="8" y="-42" width="26" height="42" fill="#b45309" stroke="' + SK + '" stroke-width="2.2"/><circle cx="28" cy="-20" r="2.5" fill="#fde047"/>';
    return tr(x, y, s, m);
  }

  /* ---------- objects ---------- */
  function pebble(x, y, s) { return tr(x, y, s, '<ellipse cx="0" cy="0" rx="40" ry="27" fill="#9ca3af" stroke="' + SK + '" stroke-width="3"/><ellipse cx="-14" cy="-12" rx="13" ry="5" fill="#e5e7eb" opacity=".9"/><circle cx="18" cy="14" r="3" fill="#6b7280"/><circle cx="-22" cy="12" r="2.5" fill="#6b7280"/>' + face(0, 2, 0.9)); }
  function foam(x, y, s) {
    return tr(x, y, s, '<rect x="-44" y="-27" width="88" height="54" rx="10" fill="#fde68a" stroke="#d97706" stroke-width="3"/>' +
      '<circle cx="-30" cy="-14" r="4" fill="#fbbf24"/><circle cx="30" cy="-16" r="3.5" fill="#fbbf24"/><circle cx="-32" cy="14" r="3" fill="#fbbf24"/><circle cx="32" cy="12" r="4.5" fill="#fbbf24"/><circle cx="-18" cy="18" r="2.5" fill="#fbbf24"/><circle cx="20" cy="-2" r="2.5" fill="#fbbf24"/><circle cx="0" cy="-19" r="2.5" fill="#fbbf24"/>' + face(-2, 0, 0.9));
  }
  function key(x, y, s, hole) {
    return tr(x, y, s, '<rect x="-14" y="-6" width="64" height="12" rx="3" fill="#cbd5e1" stroke="' + SK + '" stroke-width="2.5"/>' +
      '<path d="M30,6 v12 h7 v-8 h6 v10 h7 v-14" fill="#cbd5e1" stroke="' + SK + '" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<circle cx="-30" cy="0" r="20" fill="#cbd5e1" stroke="' + SK + '" stroke-width="3"/><circle cx="-34" cy="0" r="7" fill="' + (hole || '#fff') + '" stroke="' + SK + '" stroke-width="2.5"/>' +
      '<path d="M-38,-12 q8,-6 16,-2 M-4,-2 h40" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/>');
  }
  function iceCube(x, y, s, happy) {
    return tr(x, y, s, '<path d="M-28,-18 L-14,-32 L30,-32 L16,-18 Z" fill="#e0f2fe" stroke="#3b82f6" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M16,-18 L30,-32 L30,12 L16,26 Z" fill="#93c5fd" stroke="#3b82f6" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<rect x="-28" y="-18" width="44" height="44" fill="#bfdbfe" stroke="#3b82f6" stroke-width="2.5"/><path d="M-22,-12 v14 M-22,8 v3" stroke="#fff" stroke-width="3" stroke-linecap="round"/>' +
      (happy === false ? '' : face(-6, 4, 0.75)));
  }
  function glass(x, y, w, h, liquid, lvl, inner) {
    var b = w * 0.4, t = w / 2, ly = y - h * lvl, lw = b + (t - b) * lvl, m = '';
    if (liquid) m += '<path d="M' + (x - b) + ',' + (y - 2) + ' L' + (x - lw) + ',' + ly + ' L' + (x + lw) + ',' + ly + ' L' + (x + b) + ',' + (y - 2) + ' Z" fill="' + liquid + '"/>';
    m += inner || '';
    m += '<path d="M' + (x - t) + ',' + (y - h) + ' L' + (x - b) + ',' + y + ' L' + (x + b) + ',' + y + ' L' + (x + t) + ',' + (y - h) + '" fill="#e0f2fe" fill-opacity=".35" stroke="#3b82f6" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>' +
      '<path d="M' + (x - t + 8) + ',' + (y - h + 10) + ' L' + (x - b + 6) + ',' + (y - 14) + '" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".9"/>';
    return m;
  }
  function balloon(x, y, s, c, dark) {
    return tr(x, y, s, '<path d="M0,6 q-8,14 2,26 t-2,26" stroke="' + SK + '" stroke-width="2" fill="none"/>' +
      '<path d="M-5,8 L5,8 L0,0 Z" fill="' + dark + '" stroke="' + SK + '" stroke-width="1.5"/>' +
      '<ellipse cx="0" cy="-30" rx="27" ry="33" fill="' + c + '" stroke="' + dark + '" stroke-width="3"/><ellipse cx="-11" cy="-46" rx="6" ry="10" fill="#fff" opacity=".6" transform="rotate(25 -11 -46)"/>' + face(0, -28, 0.8));
  }
  function spoonFlat(x, y, s, rot, c, dark, grain) {
    var m = '<rect x="-5" y="14" width="10" height="80" rx="5" fill="' + c + '" stroke="' + dark + '" stroke-width="2.5"/>' +
      '<ellipse cx="0" cy="0" rx="17" ry="24" fill="' + c + '" stroke="' + dark + '" stroke-width="3"/><ellipse cx="0" cy="0" rx="10" ry="16" fill="#000" opacity=".08"/>';
    if (grain) m += '<path d="M-2,30 q3,14 0,28 t0,26 M-8,-10 q4,10 0,20" stroke="' + dark + '" stroke-width="1.5" fill="none" opacity=".7"/>';
    else m += '<path d="M-7,-12 q-3,8 0,16 M-1,24 v56" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".85"/>';
    return tr(x, y, s, m, rot);
  }
  function ladle(x, y, s, bowl, handle, wood) {
    var m = '<path d="M14,-4 L78,-78" stroke="' + SK + '" stroke-width="12" stroke-linecap="round"/><path d="M14,-4 L78,-78" stroke="' + bowl + '" stroke-width="7" stroke-linecap="round"/>';
    if (wood) m += '<path d="M42,-36 L80,-80" stroke="' + SK + '" stroke-width="16" stroke-linecap="round"/><path d="M42,-36 L80,-80" stroke="' + handle + '" stroke-width="11" stroke-linecap="round"/><path d="M50,-42 L74,-70" stroke="#78350f" stroke-width="1.6" stroke-dasharray="6 4"/>';
    m += '<path d="M-32,-6 A32,30 0 0 0 32,-6 Z" fill="' + bowl + '" stroke="' + SK + '" stroke-width="3" stroke-linejoin="round"/><path d="M-22,4 q6,10 18,14" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>';
    return tr(x, y, s, m);
  }
  function stove(x, y, w, flame, bottom) {
    var m = '<rect x="' + (x - w / 2) + '" y="' + y + '" width="' + w + '" height="' + ((bottom || 220) - y) + '" rx="6" fill="#64748b" stroke="' + SK + '" stroke-width="2.5"/>' +
      '<rect x="' + (x - w / 2 - 4) + '" y="' + y + '" width="' + (w + 8) + '" height="9" rx="3" fill="#475569" stroke="' + SK + '" stroke-width="2"/>' +
      '<circle cx="' + (x - w / 4) + '" cy="' + (y + 26) + '" r="5" fill="#e2e8f0" stroke="' + SK + '" stroke-width="1.5"/><circle cx="' + (x + w / 4) + '" cy="' + (y + 26) + '" r="5" fill="#e2e8f0" stroke="' + SK + '" stroke-width="1.5"/>';
    if (flame !== false) m += '<path d="M' + (x - 18) + ',' + y + ' q4,-12 8,-2 q4,-14 10,0 q6,-12 10,2" fill="#f97316" stroke="#ea580c" stroke-width="1.5"/>';
    return m;
  }
  function pot(x, y, w, h, handle, soup) {
    var m = '<rect x="' + (x - w / 2 - 30) + '" y="' + (y - h + 10) + '" width="34" height="15" rx="7" fill="' + handle + '" stroke="' + SK + '" stroke-width="2.5"/>' +
      '<rect x="' + (x + w / 2 - 4) + '" y="' + (y - h + 10) + '" width="34" height="15" rx="7" fill="' + handle + '" stroke="' + SK + '" stroke-width="2.5"/>' +
      '<rect x="' + (x - w / 2) + '" y="' + (y - h) + '" width="' + w + '" height="' + h + '" rx="8" fill="#cbd5e1" stroke="' + SK + '" stroke-width="3"/>' +
      '<rect x="' + (x - w / 2 + 10) + '" y="' + (y - h + 12) + '" width="8" height="' + (h - 24) + '" rx="4" fill="#fff" opacity=".8"/>';
    if (soup) m += '<ellipse cx="' + x + '" cy="' + (y - h) + '" rx="' + (w / 2) + '" ry="7" fill="' + soup + '" stroke="' + SK + '" stroke-width="2.5"/>';
    return m;
  }
  function kettle(x, y, s, c) {
    return tr(x, y, s, '<path d="M28,-20 L50,-46 L56,-42 L36,-10 Z" fill="' + c + '" stroke="' + SK + '" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M-36,0 C-44,-40 -24,-58 0,-58 C24,-58 44,-40 36,0 Z" fill="' + c + '" stroke="' + SK + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M-22,-56 C-22,-84 22,-84 22,-56" stroke="' + SK + '" stroke-width="7" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="0" cy="-58" rx="14" ry="4" fill="#e2e8f0" stroke="' + SK + '" stroke-width="2"/><circle cx="0" cy="-63" r="4" fill="' + SK + '"/>' +
      '<path d="M-24,-34 q-4,14 0,26" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/>');
  }
  function fan(x, y, s, blade) {
    var b = blade || '#60a5fa';
    return tr(x, y, s, '<rect x="-6" y="0" width="12" height="72" fill="#94a3b8" stroke="' + SK + '" stroke-width="2.5"/><ellipse cx="0" cy="74" rx="34" ry="9" fill="#64748b" stroke="' + SK + '" stroke-width="2.5"/>' +
      '<circle cx="0" cy="0" r="46" fill="#f8fafc" stroke="' + SK + '" stroke-width="3"/>' +
      '<ellipse cx="0" cy="-22" rx="11" ry="21" fill="' + b + '" stroke="#1d4ed8" stroke-width="2.5"/>' +
      '<ellipse cx="0" cy="-22" rx="11" ry="21" fill="' + b + '" stroke="#1d4ed8" stroke-width="2.5" transform="rotate(120)"/>' +
      '<ellipse cx="0" cy="-22" rx="11" ry="21" fill="' + b + '" stroke="#1d4ed8" stroke-width="2.5" transform="rotate(240)"/>' +
      '<circle cx="0" cy="0" r="8" fill="#1e40af"/><path d="M-46,0 H46 M0,-46 V46 M-32,-32 L32,32 M32,-32 L-32,32" stroke="' + SK + '" stroke-width="1" opacity=".35"/>');
  }
  function ruler(x, y, w, h, c, dark) {
    var m = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3" fill="' + c + '" stroke="' + dark + '" stroke-width="2.5"/>', i;
    for (i = 10; i < w - 4; i += 10) m += '<path d="M' + (x + i) + ',' + y + ' v' + (i % 50 === 0 ? h * 0.55 : h * 0.32) + '" stroke="' + dark + '" stroke-width="1.8"/>';
    return m;
  }
  function sweater(x, y, s, c) {
    return tr(x, y, s, '<path d="M-18,-30 L-44,-18 L-52,16 L-38,20 L-30,-4 L-28,30 L28,30 L30,-4 L38,20 L52,16 L44,-18 L18,-30 Q0,-18 -18,-30 Z" fill="' + c + '" stroke="' + SK + '" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M-28,24 H28 M-22,-6 l6,6 l6,-6 l6,6 l6,-6 l6,6 l6,-6" stroke="#fff" stroke-width="2.2" fill="none" opacity=".8"/>');
  }
  function beachBall(x, y, r) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fde047"/>' +
      '<path d="M' + x + ',' + (y - r) + ' A' + r + ',' + r + ' 0 0 0 ' + (x - r * 0.87) + ',' + (y + r * 0.5) + ' Q' + (x - r * 0.2) + ',' + y + ' ' + x + ',' + (y - r) + ' Z" fill="#ef4444"/>' +
      '<path d="M' + x + ',' + (y - r) + ' A' + r + ',' + r + ' 0 0 1 ' + (x + r * 0.87) + ',' + (y + r * 0.5) + ' Q' + (x + r * 0.2) + ',' + y + ' ' + x + ',' + (y - r) + ' Z" fill="#3b82f6"/>' +
      '<path d="M' + (x - r * 0.87) + ',' + (y + r * 0.5) + ' A' + r + ',' + r + ' 0 0 0 ' + (x + r * 0.87) + ',' + (y + r * 0.5) + ' Q' + x + ',' + (y + r * 0.2) + ' ' + (x - r * 0.87) + ',' + (y + r * 0.5) + ' Z" fill="#22c55e"/>' +
      '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="' + SK + '" stroke-width="3"/><circle cx="' + x + '" cy="' + y + '" r="' + (r * 0.18) + '" fill="#fff" stroke="' + SK + '" stroke-width="1.5"/>' +
      '<ellipse cx="' + (x - r * 0.45) + '" cy="' + (y - r * 0.5) + '" rx="' + (r * 0.18) + '" ry="' + (r * 0.1) + '" fill="#fff" opacity=".7"/>';
  }
  function football(x, y, r) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fff" stroke="' + SK + '" stroke-width="2.5"/>' +
      '<path d="M' + x + ',' + (y - r * 0.35) + ' l' + (r * 0.33) + ',' + (r * 0.24) + ' l' + (-r * 0.13) + ',' + (r * 0.4) + ' h' + (-r * 0.4) + ' l' + (-r * 0.13) + ',' + (-r * 0.4) + ' Z" fill="' + SK + '"/>';
  }
  function plate(x, y, rx) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + (rx * 0.18) + '" fill="#fff" stroke="' + SK + '" stroke-width="2.5"/><ellipse cx="' + x + '" cy="' + (y - 1) + '" rx="' + (rx * 0.65) + '" ry="' + (rx * 0.1) + '" fill="none" stroke="#cbd5e1" stroke-width="2"/>'; }
  function puddle(x, y, rx, ry) {
    return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="#60a5fa" stroke="#2563eb" stroke-width="2.5"/>' +
      '<path d="M' + (x - rx * 0.5) + ',' + (y - ry * 0.2) + ' q' + (rx * 0.15) + ',-4 ' + (rx * 0.3) + ',0 M' + (x + rx * 0.1) + ',' + (y + ry * 0.3) + ' q' + (rx * 0.15) + ',-4 ' + (rx * 0.3) + ',0" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/>';
  }
  function sky(fill, groundY, ground) { return '<rect width="400" height="220" rx="16" fill="' + fill + '"/><path d="M0,' + groundY + ' H400 V204 Q400,220 384,220 H16 Q0,220 0,204 Z" fill="' + ground + '"/>'; }
  function skyS(fill, groundY, ground) { return '<rect width="200" height="140" rx="14" fill="' + fill + '"/><path d="M0,' + groundY + ' H200 V126 Q200,140 186,140 H14 Q0,140 0,126 Z" fill="' + ground + '"/>'; }
  function fabric(x, y, c, dark) {
    return '<path d="M' + (x - 32) + ',' + y + ' L' + (x - 24) + ',' + (y - 18) + ' L' + (x + 32) + ',' + (y - 18) + ' L' + (x + 26) + ',' + y + ' Z" fill="' + c + '" stroke="' + dark + '" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M' + (x - 24) + ',' + (y - 4) + ' L' + (x - 19) + ',' + (y - 14) + ' L' + (x + 26) + ',' + (y - 14) + ' L' + (x + 22) + ',' + (y - 4) + ' Z" fill="none" stroke="#fff" stroke-width="1.6" stroke-dasharray="4 3"/>';
  }
  function glassPane(x, y) {
    return '<rect x="' + (x - 62) + '" y="' + (y - 50) + '" width="124" height="100" rx="4" fill="#bae6fd" fill-opacity=".7" stroke="#0284c7" stroke-width="3"/>' +
      '<path d="M' + (x - 44) + ',' + (y + 30) + ' L' + (x - 8) + ',' + (y - 34) + ' M' + (x - 26) + ',' + (y + 36) + ' L' + (x + 8) + ',' + (y - 24) + '" stroke="#fff" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M' + (x + 40) + ',' + (y - 36) + ' l4,-8 l4,8 l-4,8 Z" fill="#fff"/>';
  }
  function cardboard(x, y) {
    var m = '<path d="M' + (x - 66) + ',' + (y - 44) + ' L' + (x + 54) + ',' + (y - 44) + ' L' + (x + 66) + ',' + (y - 32) + ' L' + (x + 66) + ',' + (y + 48) + ' L' + (x - 54) + ',' + (y + 48) + ' L' + (x - 66) + ',' + (y + 36) + ' Z" fill="#a16207" stroke="#713f12" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<rect x="' + (x - 66) + '" y="' + (y - 44) + '" width="120" height="80" fill="#c08a4a" stroke="#713f12" stroke-width="2.5"/>', i;
    for (i = 0; i < 6; i++) m += '<path d="M' + (x - 54 + i * 20) + ',' + (y + 38) + ' q5,-6 10,0 q5,6 10,0" stroke="#713f12" stroke-width="1.6" fill="none"/>';
    return m + '<path d="M' + (x - 50) + ',' + (y - 20) + ' h50 M' + (x - 50) + ',' + (y - 6) + ' h34" stroke="#8b5a2b" stroke-width="2" stroke-linecap="round" opacity=".6"/>';
  }
  function plank(x, y) {
    return '<rect x="' + (x - 75) + '" y="' + (y - 30) + '" width="150" height="60" rx="5" fill="#78350f" stroke="#451a03" stroke-width="3"/>' +
      '<path d="M' + (x - 66) + ',' + (y - 14) + ' q40,-8 80,0 t50,0 M' + (x - 66) + ',' + (y + 4) + ' q30,8 70,0 t60,0 M' + (x - 60) + ',' + (y + 18) + ' q40,-6 120,2" stroke="#a16207" stroke-width="2.2" fill="none"/>' +
      '<ellipse cx="' + (x + 30) + '" cy="' + (y + 6) + '" rx="8" ry="4" fill="none" stroke="#a16207" stroke-width="2"/><circle cx="' + (x - 62) + '" cy="' + (y - 20) + '" r="3" fill="#cbd5e1"/><circle cx="' + (x + 62) + '" cy="' + (y + 20) + '" r="3" fill="#cbd5e1"/>';
  }
  function milkGlass(x, y, w, h) {
    return glass(x, y, w, h, '#fffbeb', 0.78, '<path d="M' + (x - w * 0.46) + ',' + (y - h * 0.78) + ' q' + (w * 0.12) + ',-5 ' + (w * 0.23) + ',0 t' + (w * 0.23) + ',0 t' + (w * 0.23) + ',0 t' + (w * 0.23) + ',0" stroke="#fde68a" stroke-width="2.5" fill="none"/>');
  }

  /* ===================== s3-materials ===================== */
  A['s3-mt-props-de1'] = { svg: card(
    lab(80, 28, 'Sỏi', 'Pebble') + lab(200, 28, 'Xốp', 'Foam') + lab(320, 28, 'Chìa khoá', 'Key') +
    pebble(80, 84, 0.62) + foam(200, 84, 0.62) + key(326, 84, 0.68) +
    arrow(80, 110, 80, 134, '#64748b', 4) + arrow(200, 110, 200, 134, '#64748b', 4) + arrow(320, 110, 320, 134, '#64748b', 4) +
    '<path d="M28,142 L372,142 L350,208 L50,208 Z" fill="#e2e8f0" stroke="' + SK + '" stroke-width="3" stroke-linejoin="round"/>' +
    '<path d="M36,152 L364,152 L346,202 L54,202 Z" fill="#7dd3fc"/>' + wave(70, 166, 60) + wave(180, 176, 60) + wave(280, 164, 50) +
    '<rect x="22" y="138" width="356" height="9" rx="4" fill="#cbd5e1" stroke="' + SK + '" stroke-width="2.5"/>', 220),
    vi: 'Chậu nước; phía trên là viên sỏi, miếng xốp, chìa khoá sắp thả xuống.', en: 'A water tub; a pebble, foam and a key above, about to drop in.' };
  A['s3-mt-props-de1:A'] = { svg: small(pebble(100, 72, 1.3), '#fff7ed'), vi: 'Viên sỏi xám tròn nhẵn.', en: 'A smooth grey pebble.' };
  A['s3-mt-props-de1:B'] = { svg: small(foam(100, 72, 1.3), '#f0fdf4'), vi: 'Miếng xốp vàng có lỗ khí nhỏ.', en: 'A yellow foam block with tiny air holes.' };
  A['s3-mt-props-de1:C'] = { svg: small(key(108, 68, 1.25, '#eff6ff'), '#eff6ff'), vi: 'Chiếc chìa khoá kim loại màu bạc.', en: 'A silver metal key.' };

  A['s3-mt-props-de2'] = { svg: card(bg('#fefce8') +
    '<path d="M132,134 L132,146 L240,180 L240,98 Z" fill="#fde047" opacity=".55"/>' +
    '<path d="M268,104 L392,92 L392,206 L268,198 Z" fill="#64748b" opacity=".14"/>' +
    '<path d="M322,198 C302,198 300,160 314,146 L318,128 L342,128 L346,146 C360,160 358,198 338,198 Z" fill="#a78bfa" stroke="' + SK + '" stroke-width="2.5"/>' +
    '<path d="M330,128 L318,96 M330,128 L330,90 M330,128 L344,98" stroke="#16a34a" stroke-width="3"/>' +
    '<circle cx="318" cy="92" r="9" fill="#f472b6" stroke="' + SK + '" stroke-width="2"/><circle cx="330" cy="84" r="9" fill="#fb923c" stroke="' + SK + '" stroke-width="2"/><circle cx="345" cy="94" r="9" fill="#facc15" stroke="' + SK + '" stroke-width="2"/>' +
    '<path d="M240,78 L268,92 L268,210 L240,196 Z" fill="#b7793e" stroke="#713f12" stroke-width="3" stroke-linejoin="round"/><path d="M246,90 v96 M254,94 v98 M262,97 v100" stroke="#8b5a2b" stroke-width="1.5" opacity=".7"/>' +
    kid(62, 210, 1.0, { armR: [34, -70], shirt: '#22c55e', pants: '#1e3a8a' }) +
    '<rect x="94" y="133" width="30" height="13" rx="4" fill="#f97316" stroke="' + SK + '" stroke-width="2.2"/><path d="M124,131 L134,128 L134,151 L124,148 Z" fill="#fde047" stroke="' + SK + '" stroke-width="2.2" stroke-linejoin="round"/>' +
    bubble(10, 8, 170, 58, 66, 88, 'Trong suốt!', 'See-through!') + lab(262, 42, 'Bìa giấy', 'Cardboard'), 220),
    vi: 'Bi chiếu đèn pin vào tấm bìa nâu che bình hoa, nói “Trong suốt!”.', en: 'Bi shines a torch at brown cardboard before a vase, saying “See-through!”.' };

  A['s3-mt-test-de1'] = { svg: card(bg('#fff7ed') +
    lab(92, 28, 'Gỗ', 'Wood') + lab(200, 28, 'Nhựa', 'Plastic') + lab(312, 28, 'Kim loại', 'Metal') +
    '<path d="M60,140 Q60,212 200,212 Q340,212 340,140 Z" fill="#fff" stroke="' + SK + '" stroke-width="3" stroke-linejoin="round"/>' +
    '<path d="M74,168 Q200,186 326,168" stroke="#3b82f6" stroke-width="5" fill="none"/>' +
    '<ellipse cx="200" cy="140" rx="140" ry="16" fill="#fdba74" stroke="' + SK + '" stroke-width="3"/>' +
    '<circle cx="150" cy="140" r="5" fill="#22c55e"/><circle cx="246" cy="143" r="5" fill="#22c55e"/><circle cx="180" cy="145" r="4" fill="#ef4444"/>' +
    '<path d="M140,140 L98,70" stroke="#78350f" stroke-width="13" stroke-linecap="round"/><path d="M140,140 L98,70" stroke="#b45309" stroke-width="8" stroke-linecap="round"/><path d="M128,124 L110,94" stroke="#78350f" stroke-width="1.5"/>' +
    '<path d="M200,138 L200,64" stroke="#1d4ed8" stroke-width="13" stroke-linecap="round"/><path d="M200,138 L200,64" stroke="#60a5fa" stroke-width="8" stroke-linecap="round"/>' +
    '<path d="M260,140 L302,70" stroke="' + SK + '" stroke-width="13" stroke-linecap="round"/><path d="M260,140 L302,70" stroke="#cbd5e1" stroke-width="8" stroke-linecap="round"/><path d="M268,122 L290,86" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>' +
    steam(166, 124, 40) + steam(234, 124, 40) + '<ellipse cx="200" cy="140" rx="140" ry="16" fill="none" stroke="' + SK + '" stroke-width="3"/>', 220),
    vi: 'Bát canh nóng cắm ba chiếc thìa: gỗ, nhựa, kim loại.', en: 'A bowl of hot soup with three spoons: wood, plastic, metal.' };
  A['s3-mt-test-de1:A'] = { svg: small(spoonFlat(62, 44, 1, -50, '#c2410c', '#7c2d12', true), '#fefce8'), vi: 'Chiếc thìa gỗ nâu có vân gỗ.', en: 'A brown wooden spoon with wood grain.' };
  A['s3-mt-test-de1:B'] = { svg: small(spoonFlat(62, 44, 1, -50, '#60a5fa', '#1d4ed8', false), '#eff6ff'), vi: 'Chiếc thìa nhựa xanh dương.', en: 'A bright blue plastic spoon.' };
  A['s3-mt-test-de1:C'] = { svg: small(spoonFlat(62, 44, 1, -50, '#e2e8f0', '#475569', false), '#f0fdf4'), vi: 'Chiếc thìa kim loại màu bạc sáng.', en: 'A shiny silver metal spoon.' };

  A['s3-mt-test-de2'] = { svg: card(bg('#f0f9ff') +
    cloud(210, 40, 0.6, '#e2e8f0', '#64748b') + rain(190, 54, 40, 4) +
    tr(300, 40, 0.8, '<path d="M-14,-26 Q0,-36 14,-26 L30,-18 L40,20 L28,22 L24,0 L26,34 L-26,34 L-24,0 L-28,22 L-40,20 L-30,-18 Z" fill="#facc15" stroke="#a16207" stroke-width="3" stroke-linejoin="round"/><path d="M0,-28 V34" stroke="#a16207" stroke-width="2"/><circle cx="-6" cy="0" r="2.5" fill="#a16207"/><circle cx="-6" cy="14" r="2.5" fill="#a16207"/>') +
    qm(360, 64, 40) +
    lab(160, 100, 'Vải 1', 'Cloth 1') + lab(245, 100, 'Vải 2', 'Cloth 2') + lab(330, 100, 'Vải 3', 'Cloth 3') +
    fabric(160, 148, '#fde047', '#a16207') + fabric(245, 148, '#4ade80', '#15803d') + fabric(330, 148, '#f9a8d4', '#be185d') +
    '<rect x="112" y="148" width="276" height="11" rx="3" fill="#d97706" stroke="#92400e" stroke-width="2.5"/><rect x="126" y="159" width="10" height="50" fill="#b45309" stroke="#92400e" stroke-width="2"/><rect x="364" y="159" width="10" height="50" fill="#b45309" stroke="#92400e" stroke-width="2"/>' +
    kid(58, 208, 1.12, { girl: true, shirt: '#f472b6', pants: '#7c3aed', armR: [16, -82], mouth: 'flat' }), 220),
    vi: 'Bạn nhỏ suy nghĩ trước ba mảnh vải vàng, xanh, hồng; bên trên có áo mưa.', en: 'A child thinks beside yellow, green, pink cloth; a raincoat above.' };

  A['s3-mt-apply-de1'] = { svg: card(bg('#fde68a') +
    '<rect x="130" y="66" width="160" height="140" fill="#bae6fd"/>' + sun(178, 104, 17) + cloud(250, 112, 0.6, '#cbd5e1', '#64748b') + rain(228, 128, 46, 4) +
    '<rect x="130" y="66" width="160" height="140" fill="none" stroke="#92400e" stroke-width="9"/><rect x="120" y="204" width="180" height="10" rx="3" fill="#b45309" stroke="#78350f" stroke-width="2"/>' +
    qm(210, 192, 44) +
    '<rect x="318" y="84" width="70" height="54" rx="4" fill="#166534" stroke="#78350f" stroke-width="5"/><path d="M328,100 h40 M328,112 h28 M328,124 h46" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>' +
    kid(62, 210, 1.05, { shirt: '#f97316', pants: '#1e3a8a', armR: [30, -82] }) + lab(210, 32, 'Cửa sổ lớp', 'Class window'), 220),
    vi: 'Khung cửa sổ lớp còn trống; ngoài trời có nắng và mây mưa.', en: 'An empty classroom window frame; outside are sun and a rain cloud.' };
  A['s3-mt-apply-de1:A'] = { svg: small(glassPane(100, 70), '#f0f9ff'), vi: 'Tấm kính trong xanh nhạt, lấp lánh.', en: 'A clear, light blue sheet of glass.' };
  A['s3-mt-apply-de1:B'] = { svg: small(cardboard(100, 68), '#fefce8'), vi: 'Tấm bìa các-tông nâu dày.', en: 'A thick brown cardboard sheet.' };
  A['s3-mt-apply-de1:C'] = { svg: small(plank(100, 70), '#fff7ed'), vi: 'Tấm ván gỗ nâu sẫm dày.', en: 'A thick dark brown wooden board.' };

  A['s3-mt-apply-de2'] = { svg: card(bg('#fff1f2') +
    '<path d="M0,196 H400 V204 Q400,220 384,220 H16 Q0,220 0,204 Z" fill="#e2e8f0"/><path d="M60,196 V220 M140,196 V220 M220,196 V220 M300,196 V220 M380,196 V220" stroke="#cbd5e1" stroke-width="2"/>' +
    '<path d="M118,196 L132,120 M222,196 L208,120" stroke="#a16207" stroke-width="8" stroke-linecap="round"/><rect x="124" y="70" width="92" height="58" rx="10" fill="#fbbf24" stroke="#a16207" stroke-width="3"/>' +
    kid(170, 178, 0.82, { shirt: '#fde047', pants: '#fde047', hair: '#78350f', armL: [-26, -50], armR: [40, -66], mouth: 'o' }) +
    '<rect x="132" y="140" width="76" height="40" rx="6" fill="#fbbf24" stroke="#a16207" stroke-width="3"/><rect x="112" y="134" width="120" height="12" rx="5" fill="#fb923c" stroke="#a16207" stroke-width="3"/>' +
    tr(216, 116, 1, glass(0, 0, 26, 32, '#bfdbfe', 0.6), 35) +
    arrow(306, 76, 248, 102, '#e11d48', 4) + lab(310, 42, 'Cốc thuỷ tinh', 'Glass cup'), 220),
    vi: 'Em bé ngồi ghế ăn cầm cốc thuỷ tinh mỏng, cốc nghiêng sắp tuột.', en: 'A toddler in a high chair holds a thin glass cup, tipping over.' };

  /* ===================== s3-states ===================== */
  A['s3-st-three-de1'] = { svg: card(
    '<rect x="20" y="160" width="360" height="8" rx="4" fill="#cbd5e1"/>' +
    iceCube(88, 128, 1.05) + glass(200, 162, 64, 86, '#7dd3fc', 0.7) + balloon(315, 92, 1.0, '#ef4444', '#991b1b') +
    lab(88, 192, 'Viên đá', 'Ice cube') + lab(200, 192, 'Cốc nước', 'Water') + lab(315, 192, 'Bóng bay', 'Balloon'), 220),
    vi: 'Ba vật cạnh nhau: viên đá lạnh, cốc nước, quả bóng bay đỏ.', en: 'Three things side by side: an ice cube, a glass of water, a red balloon.' };
  A['s3-st-three-de1:A'] = { svg: small(iceCube(96, 76, 1.5), '#eff6ff'), vi: 'Viên đá lạnh hình khối xanh nhạt.', en: 'A light blue ice cube.' };
  A['s3-st-three-de1:B'] = { svg: small(glass(100, 128, 76, 104, '#7dd3fc', 0.72) + wave(78, 56, 44), '#f0f9ff'), vi: 'Cốc nước trong màu xanh.', en: 'A glass of clear blue water.' };
  A['s3-st-three-de1:C'] = { svg: small(balloon(100, 78, 1.05, '#ef4444', '#991b1b'), '#fef2f2'), vi: 'Quả bóng bay đỏ căng tròn có dây.', en: 'A round red balloon on a string.' };

  A['s3-st-three-de2'] = { svg: card(bg('#fefce8') +
    tr(222, 66, 1, '<path d="M-22,-24 L0,-44 L22,-24 Z" fill="#e0f2fe" stroke="' + SK + '" stroke-width="2.5" stroke-linejoin="round"/><rect x="-6" y="-52" width="12" height="12" fill="#e0f2fe" stroke="' + SK + '" stroke-width="2.2"/><rect x="-22" y="-24" width="44" height="62" fill="#fff" stroke="' + SK + '" stroke-width="2.5"/><rect x="-22" y="0" width="44" height="18" fill="#3b82f6"/><circle cx="0" cy="-10" r="6" fill="#bfdbfe"/>', 140) +
    '<path d="M258,108 Q266,130 266,176" stroke="#f8fafc" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M258,108 Q266,130 266,176" stroke="#e2e8f0" stroke-width="2" fill="none"/>' +
    '<rect x="200" y="200" width="160" height="7" rx="3" fill="#d6b48a"/>' + milkGlass(266, 200, 66, 82) +
    kid(64, 210, 1.05, { shirt: '#0ea5e9', pants: '#334155', armR: [36, -66] }) +
    bubble(10, 8, 160, 58, 68, 86, 'Chất rắn!', 'A solid!') + lab(345, 100, 'Sữa tươi', 'Milk'), 220),
    vi: 'Hộp sữa rót vào cốc, sữa theo dáng cốc; Nam nói “Chất rắn!”.', en: 'Milk pours into a glass and fits its shape; Nam says “A solid!”.' };

  A['s3-st-change-de1'] = { svg: card(bg('#fff7ed') +
    sun(345, 56, 26) + lab(260, 42, 'Nắng', 'Sun') +
    lab(95, 92, 'Viên đá', 'Ice cube') + plate(95, 186, 62) + iceCube(95, 158, 0.9) +
    arrow(172, 160, 236, 160, '#f97316', 5) + qm(290, 186, 64), 220),
    vi: 'Viên đá lạnh trên đĩa dưới nắng; mũi tên chỉ sang dấu hỏi.', en: 'An ice cube on a plate in the sun; an arrow points to a question mark.' };

  A['s3-st-change-de2'] = { svg: card(bg('#f0f9ff') +
    sun(305, 34, 17) +
    '<path d="M236,74 V210 M384,74 V210" stroke="#92400e" stroke-width="7" stroke-linecap="round"/><path d="M236,80 Q310,96 384,80" stroke="' + SK + '" stroke-width="2.5" fill="none"/>' +
    '<path d="M262,86 Q306,96 352,86 L350,152 L264,152 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="3" stroke-linejoin="round"/><path d="M266,138 H348 M266,144 H348" stroke="#fff" stroke-width="3"/>' +
    '<rect x="270" y="82" width="7" height="14" rx="2" fill="#f43f5e"/><rect x="336" y="82" width="7" height="14" rx="2" fill="#f43f5e"/>' +
    kid(60, 210, 1.05, { girl: true, shirt: '#a78bfa', pants: '#f472b6', armR: [36, -70] }) +
    bubble(6, 8, 196, 58, 64, 86, 'Nóng chảy rồi!', 'It melted!') + lab(306, 182, 'Khăn phơi', 'Towel'), 220),
    vi: 'Khăn xanh phơi trên dây dưới nắng; Lan nói “Nóng chảy rồi!”.', en: 'A blue towel hangs in the sun; Lan says “It melted!”.' };

  var dropsOut = drop(108, 104, 1) + drop(103, 138, 1.1) + drop(110, 166, 0.9) + drop(192, 96, 1) + drop(198, 128, 1.1) + drop(191, 160, 1) + drop(104, 82, 0.8) + drop(196, 74, 0.8);
  A['s3-st-apply-de1'] = { svg: card(bg('#f0f9ff') +
    '<rect x="40" y="194" width="220" height="8" rx="4" fill="#cbd5e1"/>' +
    glass(150, 196, 110, 140, '#bae6fd', 0.78, iceCube(130, 98, 0.45, false) + iceCube(168, 92, 0.42, false) + iceCube(148, 130, 0.42, false)) + dropsOut +
    arrow(290, 112, 214, 128, '#7c3aed', 4) + lab(316, 80, 'Giọt nước?', 'Water drops?'), 220),
    vi: 'Cốc nước đá; bên ngoài thành cốc có giọt nước nhỏ đọng lại.', en: 'A glass of ice water with tiny drops on its outside.' };

  A['s3-st-apply-de2'] = { svg: card(sky('#e0f2fe', 122, '#e7e5e4') +
    '<path d="M0,122 H400" stroke="#a8a29e" stroke-width="2"/>' +
    sun(70, 56, 24) + lab(150, 50, 'Nắng', 'Sun') +
    wind(240, 92, 80) + lab(330, 34, 'Gió', 'Wind') +
    puddle(160, 172, 100, 24) + lab(332, 160, 'Vũng nước', 'Puddle'), 220),
    vi: 'Sân trường có vũng nước; trên trời có nắng và gió thổi.', en: 'A schoolyard puddle under the sun, with wind blowing.' };

  /* ===================== s3-heat ===================== */
  A['s3-ht-flow-de1'] = { svg: card(
    '<path d="M28,112 L372,112 L346,206 L54,206 Z" fill="#e2e8f0" stroke="' + SK + '" stroke-width="3" stroke-linejoin="round"/>' +
    '<path d="M36,126 L364,126 L344,200 L56,200 Z" fill="#93c5fd"/>' + wave(70, 146, 50) + wave(280, 150, 50) +
    glass(200, 196, 72, 104, '#fb923c', 0.8) + steam(188, 86, 40, '#f87171') + steam(212, 86, 40, '#f87171') +
    '<rect x="22" y="108" width="356" height="9" rx="4" fill="#cbd5e1" stroke="' + SK + '" stroke-width="2.5"/>' +
    lab(88, 40, 'Nước nóng', 'Hot water', '#dc2626') + arrow(112, 74, 158, 130, '#dc2626', 4) +
    lab(318, 40, 'Nước mát', 'Cool water', '#2563eb') + arrow(318, 74, 306, 150, '#2563eb', 4), 220),
    vi: 'Cốc nước nóng bốc khói đặt giữa chậu nước mát.', en: 'A steaming cup of hot water stands in a tub of cool water.' };

  A['s3-ht-flow-de2'] = { svg: card(bg('#fff1f2') +
    '<rect x="248" y="112" width="18" height="12" rx="4" fill="#cbd5e1" stroke="' + SK + '" stroke-width="2.5"/>' +
    '<rect x="24" y="88" width="230" height="64" rx="32" fill="#e0f2fe" stroke="#0284c7" stroke-width="3"/>' +
    '<rect x="62" y="98" width="150" height="44" rx="8" fill="#fff7ed" stroke="' + SK + '" stroke-width="2.5"/>' +
    '<circle cx="42" cy="120" r="7" fill="#22c55e" stroke="' + SK + '" stroke-width="2"/>' +
    T(137, 131, '38,5°C', '38,5°C', { size: 32, weight: 900, fill: '#ea580c' }) +
    kid(330, 210, 1.05, { shirt: '#22c55e', pants: '#1e3a8a', shake: true, mouth: 'flat' }) +
    bubble(262, 6, 130, 58, 330, 80, 'Chưa sốt!', 'No fever!'), 220),
    vi: 'Nhiệt kế hiện 38,5°C; Minh lắc đầu nói “Chưa sốt!”.', en: 'A thermometer shows 38.5°C; Minh shakes his head: “No fever!”.' };

  A['s3-ht-safe-de1'] = { svg: card(bg('#fff7ed') +
    stove(200, 170, 230) + pot(200, 168, 160, 70, '#111827', '#fdba74') +
    steam(172, 92, 32) + steam(200, 92, 32) + steam(228, 92, 32) +
    lab(200, 30, 'Quai bọc nhựa', 'Plastic handles') + arrow(118, 64, 104, 104, '#e11d48', 4) + arrow(282, 64, 296, 104, '#e11d48', 4), 220),
    vi: 'Nồi canh sôi trên bếp; hai quai nồi bọc nhựa đen dày.', en: 'A soup pot on the stove with thick black plastic handles.' };

  A['s3-ht-safe-de2'] = { svg: card(bg('#fefce8') +
    '<path d="M0,0 H400 V120 H0 Z" fill="#fef9c3" opacity=".6"/><path d="M180,40 h30 v30 h-30 Z M214,40 h30 v30 h-30 Z M248,40 h30 v30 h-30 Z M282,40 h30 v30 h-30 Z M316,40 h30 v30 h-30 Z M350,40 h30 v30 h-30 Z" fill="none"/>' +
    stove(262, 154, 150) + kettle(262, 152, 1.0, '#ef4444') +
    steam(312, 98, 30) + steam(326, 96, 34) + steam(262, 82, 24) +
    kid(110, 210, 1.38, { mom: true, apron: true, shirt: '#f472b6', pants: '#7c2d12', hair: '#1f2937', armR: [30, -48] }) +
    lab(268, 32, 'Ấm nước sôi', 'Boiling kettle'), 220),
    vi: 'Căn bếp: ấm nước đang sôi bốc hơi, mẹ đứng cạnh trông bếp.', en: 'A kitchen: a kettle boils and steams; Mum stands by the stove.' };
  A['s3-ht-safe-de2:A'] = { svg: small('<rect x="104" y="118" width="80" height="22" fill="#64748b"/>' + kettle(146, 118, 0.95, '#ef4444') + steam(186, 70, 28) + steam(196, 66, 28) +
    '<path d="M-4,92 L86,52" stroke="' + SK + '" stroke-width="22" stroke-linecap="round"/><path d="M-4,92 L86,52" stroke="#38bdf8" stroke-width="17" stroke-linecap="round"/>' +
    '<circle cx="100" cy="46" r="12" fill="#fcd9b6" stroke="' + SK + '" stroke-width="2.2"/><path d="M104,36 l12,-6 M108,42 l13,-4 M109,49 l12,-1" stroke="' + SK + '" stroke-width="7" stroke-linecap="round"/><path d="M104,36 l12,-6 M108,42 l13,-4 M109,49 l12,-1" stroke="#fcd9b6" stroke-width="4" stroke-linecap="round"/>', '#fef2f2'),
    vi: 'Bàn tay nhỏ với tới quai ấm nước đang bốc khói.', en: 'A small hand reaches for a steaming kettle handle.' };
  A['s3-ht-safe-de2:B'] = { svg: small(stove(148, 94, 64, true, 140) + pot(148, 92, 40, 30, '#111827', '#fdba74') + steam(140, 54, 22) + steam(156, 54, 22) +
    football(102, 128, 9) + kid(58, 136, 0.8, { run: true, shirt: '#f97316', pants: '#1e3a8a', armL: [-26, -58], armR: [28, -56], mouth: 'grin' }) +
    '<path d="M10,80 h14 M6,96 h18 M10,112 h14" stroke="' + SK + '" stroke-width="2.5" stroke-linecap="round" opacity=".6"/>', '#fff7ed'),
    vi: 'Bạn nhỏ chạy đuổi bóng sát bên bếp đang nấu.', en: 'A child chases a ball right next to a hot stove.' };
  A['s3-ht-safe-de2:C'] = { svg: small(stove(160, 94, 56, true, 140) + kettle(158, 92, 0.55, '#ef4444') + steam(180, 66, 18) +
    kid(112, 136, 0.95, { mom: true, apron: true, shirt: '#f472b6', pants: '#7c2d12', hair: '#1f2937', armR: [24, -50] }) +
    kid(34, 136, 0.75, { shirt: '#22c55e', pants: '#1e3a8a', mouth: 'grin' }), '#f0fdf4'),
    vi: 'Bạn nhỏ đứng xa bếp mỉm cười, mẹ trông ấm nước.', en: 'A child stands far from the stove smiling while Mum minds the kettle.' };

  A['s3-ht-apply-de1'] = { svg: card(bg('#fff7ed') +
    stove(285, 166, 170) + pot(285, 164, 120, 60, '#475569', '#fdba74') + steam(262, 96, 26) + steam(296, 96, 26) +
    kid(100, 210, 1.38, { mom: true, apron: true, shirt: '#fb7185', pants: '#7c2d12', hair: '#1f2937', armR: [44, -62] }) +
    qm(196, 96, 56) + lab(318, 36, 'Canh nóng', 'Hot soup'), 220),
    vi: 'Mẹ đứng bên nồi canh bốc hơi, tay chờ chọn chiếc muôi.', en: 'Mum stands by a steaming soup pot, ready to pick a ladle.' };
  A['s3-ht-apply-de1:A'] = { svg: small(ladle(62, 104, 1, '#cbd5e1', '#b45309', true), '#f0fdf4'), vi: 'Chiếc muôi có cán gỗ nâu.', en: 'A ladle with a brown wooden handle.' };
  A['s3-ht-apply-de1:B'] = { svg: small(ladle(62, 104, 1, '#94a3b8', '#94a3b8', false), '#eff6ff'), vi: 'Chiếc muôi toàn bằng sắt màu bạc.', en: 'An all-iron silver ladle.' };
  A['s3-ht-apply-de1:C'] = { svg: small(ladle(62, 104, 1, '#f59e0b', '#f59e0b', false), '#fefce8'), vi: 'Chiếc muôi toàn bằng đồng màu vàng cam.', en: 'An all-copper orange-gold ladle.' };

  A['s3-ht-apply-de2'] = { svg: card(bg('#f0f9ff') +
    fan(92, 112, 0.92) + wind(160, 104, 70) +
    '<rect x="230" y="196" width="140" height="7" rx="3" fill="#cbd5e1"/>' + milkGlass(296, 198, 66, 78) +
    steam(286, 116, 36, '#94a3b8', 30) + steam(304, 116, 36, '#94a3b8', 34) +
    lab(92, 28, 'Quạt gió', 'Fan') + lab(298, 44, 'Sữa mở nắp', 'Open milk'), 220),
    vi: 'Quạt bàn thổi vào cốc sữa ấm không đậy nắp.', en: 'A desk fan blows at an uncovered cup of warm milk.' };

  /* ===================== s3-static ===================== */
  var bits = '';
  (function () {
    var cs = ['#ef4444', '#f59e0b', '#22c55e', '#3b82f6', '#a855f7', '#ec4899'], i;
    for (i = 0; i < 14; i++) bits += '<rect x="' + (150 + (i * 37) % 130) + '" y="' + (176 + (i * 7) % 12) + '" width="10" height="7" fill="' + cs[i % 6] + '" stroke="' + SK + '" stroke-width="1.2" transform="rotate(' + ((i * 47) % 90 - 45) + ' ' + (155 + (i * 37) % 130) + ' ' + (180 + (i * 7) % 12) + ')"/>';
  })();
  A['s3-sc-rub-de1'] = { svg: card(bg('#fefce8') +
    '<rect x="20" y="192" width="360" height="12" rx="4" fill="#d97706" stroke="#92400e" stroke-width="2"/>' + bits +
    sweater(52, 62, 0.62, '#ef4444') + '<path d="M84,46 l6,-6 M88,60 h8 M84,74 l6,6" stroke="#f59e0b" stroke-width="3" stroke-linecap="round"/>' +
    ruler(120, 80, 190, 22, '#60a5fa', '#1d4ed8') +
    '<rect x="330" y="72" width="76" height="36" rx="8" fill="#22c55e" stroke="' + SK + '" stroke-width="2.5"/><circle cx="318" cy="91" r="16" fill="#fcd9b6" stroke="' + SK + '" stroke-width="2.5"/>' +
    qm(214, 156, 46) +
    lab(214, 40, 'Thước nhựa', 'Plastic ruler') + lab(72, 142, 'Vụn giấy', 'Paper bits'), 220),
    vi: 'Tay cầm thước nhựa đưa sát trên vụn giấy màu; bên cạnh là áo len.', en: 'A hand holds a plastic ruler above coloured paper bits; a sweater nearby.' };

  A['s3-sc-rub-de2'] = { svg: card(bg('#fff1f2') +
    '<path d="M126,90 C112,150 120,176 132,186 L188,186 C200,176 208,150 194,90 Z" fill="#78350f"/>' +
    kid(160, 212, 1.32, { girl: false, shirt: '#f472b6', pants: '#7c3aed', hair: '#78350f', armR: [44, -118] }) +
    '<path d="M134,96 C132,72 188,72 186,96" fill="none" stroke="#78350f" stroke-width="6"/>' +
    tr(226, 66, 1, '<rect x="-7" y="-36" width="14" height="72" rx="5" fill="#f472b6" stroke="#be185d" stroke-width="2.5"/><path d="M-7,-30 h-12 M-7,-20 h-12 M-7,-10 h-12 M-7,0 h-12 M-7,10 h-12 M-7,20 h-12 M-7,30 h-12" stroke="#be185d" stroke-width="3" stroke-linecap="round"/>') +
    qm(300, 150, 52) + lab(318, 40, 'Lược nhựa', 'Plastic comb'), 220),
    vi: 'Bé gái tóc khô cầm lược nhựa hồng đưa gần mái tóc.', en: 'A girl with dry hair holds a pink plastic comb near her hair.' };

  A['s3-sc-storm-de1'] = { svg: card(sky('#94a3b8', 140, '#86efac') +
    cloud(110, 44, 1.2, '#475569', '#1e293b') + cloud(280, 38, 1.3, '#64748b', '#1e293b') + bolt(198, 56, 1.1) +
    '<path d="M30,200 L92,124 L104,124 L104,200 M92,124 L44,200" stroke="#f97316" stroke-width="5" fill="none" stroke-linejoin="round"/><path d="M98,140 V200" stroke="' + SK + '" stroke-width="3"/>' +
    '<path d="M300,200 L314,128 L366,128 L380,200" stroke="#2563eb" stroke-width="6" fill="none" stroke-linejoin="round"/><path d="M332,128 V168 M348,128 V168" stroke="' + SK + '" stroke-width="2"/><rect x="326" y="166" width="28" height="6" rx="2" fill="#ef4444"/>' +
    '<rect x="112" y="152" width="176" height="60" rx="14" fill="#fff" opacity=".9"/>' + lab(200, 178, 'Có dông sét!', 'Thunderstorm!', '#b91c1c'), 220),
    vi: 'Trời mây đen, tia chớp vàng phía trên sân chơi vắng.', en: 'Dark clouds and a yellow lightning flash over an empty playground.' };
  A['s3-sc-storm-de1:A'] = { svg: small(skyS('#94a3b8', 112, '#86efac') + cloud(46, 26, 0.6, '#475569', '#1e293b') + bolt(54, 34, 0.55) +
    tree(120, 128, 124) + kid(98, 132, 0.62, { shirt: '#f97316', pants: '#1e3a8a', mouth: 'o' }), '#fef2f2'),
    vi: 'Bạn nhỏ đứng dưới một cây cao lẻ loi, trời mây đen.', en: 'A child stands under a lone tall tree beneath dark clouds.' };
  A['s3-sc-storm-de1:B'] = { svg: small(skyS('#94a3b8', 116, '#86efac') + cloud(160, 24, 0.55, '#475569', '#1e293b') + rain(140, 40, 50, 4) +
    house(90, 126, 1.0, { openDoor: true, shut: true }) + kid(111, 126, 0.42, { shirt: '#22c55e', pants: '#1e3a8a', armR: [30, -40] }), '#f0fdf4'),
    vi: 'Bạn nhỏ bước vào ngôi nhà mái ngói, cửa sổ đã đóng.', en: 'A child steps into a tiled-roof house with shutters closed.' };
  A['s3-sc-storm-de1:C'] = { svg: small(skyS('#94a3b8', 104, '#86efac') + cloud(60, 28, 0.6, '#475569', '#1e293b') + cloud(150, 22, 0.5, '#64748b', '#1e293b') +
    kid(100, 130, 0.72, { shirt: '#f97316', pants: '#1e3a8a', mouth: 'o', armL: [-30, -60], armR: [30, -60] }) +
    '<path d="M20,122 l4,-8 l4,8 M170,118 l4,-8 l4,8 M40,108 l3,-6 l3,6" stroke="#16a34a" stroke-width="2" fill="none"/>', '#fff7ed'),
    vi: 'Bạn nhỏ đứng một mình giữa bãi cỏ rộng trống trải.', en: 'A child stands alone in a wide, empty field.' };

  A['s3-sc-storm-de2'] = { svg: card(sky('#94a3b8', 150, '#86efac') +
    cloud(60, 52, 0.85, '#64748b', '#1e293b') + cloud(150, 36, 1.05, '#475569', '#1e293b') + bolt(128, 54, 1.0) +
    tree(322, 206, 196) +
    kid(64, 208, 1.0, { girl: true, shirt: '#facc15', pants: '#2563eb', armR: [40, -76], mouth: 'grin' }) +
    lab(220, 92, 'Dông sét', 'Storm') + lab(230, 176, 'Cây cao', 'Tall tree'), 220),
    vi: 'An chỉ tay về cây cao đứng lẻ loi, trời mây đen có tia chớp.', en: 'An points to a lone tall tree under dark clouds and lightning.' };

  var dust = '';
  (function () {
    var i, t, x, y, r;
    for (i = 0; i < 26; i++) {
      t = i / 25;
      if (i % 2) { x = 306 + 30 * t + 12 * Math.sin(t * 3); y = 34 + 136 * t; } else { x = 306 - 70 * t + 22 * Math.sin(t * 3); y = 34 + 136 * t; }
      r = 2.5 + (i * 7) % 3;
      dust += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + r + '" fill="#6b7280" opacity=".85"/>';
    }
  })();
  A['s3-sc-apply-de1'] = { svg: card(
    fan(96, 100, 1.0) + '<circle cx="96" cy="58" r="9" fill="none" stroke="#7c3aed" stroke-width="3"/>' +
    '<path d="M104,52 L226,40 M104,64 L226,140" stroke="#7c3aed" stroke-width="2" stroke-dasharray="6 5"/>' +
    '<clipPath id="g4zoom"><circle cx="286" cy="92" r="62"/></clipPath><circle cx="286" cy="92" r="64" fill="#fff"/>' +
    '<g clip-path="url(#g4zoom)"><path d="M236,170 C232,100 262,52 306,34 C336,60 346,120 336,170 Z" fill="#60a5fa" stroke="#1d4ed8" stroke-width="3"/>' + dust + '</g>' +
    '<circle cx="286" cy="92" r="64" fill="none" stroke="#7c3aed" stroke-width="5"/>' +
    lab(286, 186, 'Bụi bám mép', 'Dusty edges'), 220),
    vi: 'Quạt điện đứng yên; hình phóng to mép cánh quạt có bụi xám bám.', en: 'A still electric fan; a zoom shows grey dust along a blade edge.' };

  A['s3-sc-apply-de2'] = { svg: card(bg('#1e293b') +
    '<rect x="296" y="26" width="80" height="70" rx="4" fill="#0f172a" stroke="#94a3b8" stroke-width="4"/><path d="M336,26 V96 M296,61 H376" stroke="#94a3b8" stroke-width="3"/><circle cx="356" cy="44" r="10" fill="#fde68a"/><circle cx="361" cy="41" r="9" fill="#0f172a"/>' +
    kid(200, 212, 1.3, { noHead: true, shirt: '#fff', pants: '#2563eb', armL: [-22, -132], armR: [22, -132] }) +
    '<path d="M160,96 C150,60 168,26 188,24 L212,24 C232,26 250,60 240,96 C230,108 170,108 160,96 Z" fill="#f97316" stroke="#fdba74" stroke-width="3" stroke-linejoin="round"/>' +
    '<path d="M174,40 l8,8 l8,-8 l8,8 l8,-8 l8,8 l8,-8 M168,90 H232" stroke="#fed7aa" stroke-width="2.5" fill="none"/>' +
    qm(110, 120, 46, '#facc15') + qm(292, 150, 46, '#facc15') +
    lab(92, 42, 'Cởi áo len', 'Sweater off', '#fef3c7'), 220),
    vi: 'Phòng tối, bạn nhỏ kéo áo len đỏ cam qua đầu; quanh có dấu hỏi.', en: 'In a dark room a child pulls an orange sweater over the head.' };

  /* ===================== games ===================== */
  A['s3-mt-props-game1:1'] = { svg: small(foam(100, 72, 1.3), '#f0fdf4'), vi: 'Miếng xốp vàng nhiều lỗ khí.', en: 'A yellow foam block with air holes.' };
  A['s3-mt-props-game1:2'] = { svg: small(pebble(100, 72, 1.3), '#fff7ed'), vi: 'Viên sỏi xám tròn nhẵn.', en: 'A smooth grey pebble.' };
  A['s3-mt-props-game1:3'] = { svg: small(beachBall(100, 70, 46), '#f0f9ff'), vi: 'Quả bóng nhựa rỗng nhiều màu.', en: 'A hollow colourful plastic ball.' };
  A['s3-mt-props-game1:4'] = { svg: small(key(108, 68, 1.25, '#f1f5f9'), '#f1f5f9'), vi: 'Chiếc chìa khoá kim loại màu bạc.', en: 'A silver metal key.' };

  A['s3-st-three-game1:1'] = { svg: small(iceCube(96, 76, 1.5), '#eff6ff'), vi: 'Khối nước đá trong xanh.', en: 'A clear blue ice cube.' };
  A['s3-st-three-game1:2'] = { svg: small(milkGlass(100, 128, 76, 104), '#fefce8'), vi: 'Ly sữa trắng đầy.', en: 'A full glass of white milk.' };
  A['s3-st-three-game1:3'] = { svg: small(balloon(100, 78, 1.05, '#ef4444', '#991b1b'), '#fef2f2'), vi: 'Quả bóng bay đỏ căng tròn.', en: 'A round red balloon.' };
  A['s3-st-three-game1:4'] = { svg: small(ruler(14, 52, 172, 36, '#c68642', '#78350f') + '<path d="M20,80 q40,-4 80,0 t80,0 M24,72 q50,4 100,0" stroke="#8b5a2b" stroke-width="1.5" fill="none"/>', '#fff7ed'), vi: 'Chiếc thước gỗ nâu thẳng.', en: 'A straight brown wooden ruler.' };

  A['s3-st-change-game2:1'] = { svg: small(plate(100, 116, 64) + iceCube(98, 84, 1.05), '#eff6ff'), vi: 'Viên đá lạnh vuông trên đĩa.', en: 'A square ice cube on a plate.' };
  A['s3-st-change-game2:2'] = { svg: small(sun(166, 32, 16) + plate(92, 112, 74) + '<ellipse cx="92" cy="106" rx="44" ry="9" fill="#60a5fa" stroke="#2563eb" stroke-width="2.5"/><path d="M70,104 q8,-3 16,0" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/>', '#f0f9ff'), vi: 'Vũng nước trên đĩa dưới nắng.', en: 'A pool of water on a plate in the sun.' };
  A['s3-st-change-game2:3'] = { svg: small(sun(166, 32, 16) + plate(92, 118, 74) + '<ellipse cx="92" cy="113" rx="20" ry="4" fill="#93c5fd"/>' +
    steam(72, 100, 60, '#60a5fa') + steam(92, 98, 66, '#60a5fa') + steam(112, 100, 60, '#60a5fa'), '#fefce8'), vi: 'Làn hơi nước mảnh bay lên dưới nắng.', en: 'Thin wisps of water vapour rise in the sun.' };
  A['s3-st-change-game2:4'] = { svg: small('<rect x="44" y="84" width="112" height="46" rx="8" fill="#cbd5e1" stroke="' + SK + '" stroke-width="3"/>' + steam(84, 80, 26, '#93c5fd') + steam(116, 80, 26, '#93c5fd') +
    '<path d="M36,44 Q100,22 164,44 Z" fill="#bfdbfe" stroke="' + SK + '" stroke-width="3" stroke-linejoin="round"/><rect x="92" y="22" width="16" height="9" rx="3" fill="' + SK + '"/>' +
    '<path d="M150,34 l6,-6 M158,40 l8,-3" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round"/>' +
    drop(58, 52, 0.85) + drop(80, 54, 0.85) + drop(102, 55, 0.85) + drop(124, 54, 0.85) + drop(144, 51, 0.85), '#f0fdf4'),
    vi: 'Hơi nước gặp nắp nồi lạnh đọng thành giọt nhỏ.', en: 'Steam meets a cold lid and forms little drops.' };

  A['s3-sc-storm-game2:1'] = { svg: small(skyS('#94a3b8', 112, '#86efac') + cloud(60, 40, 0.75, '#475569', '#1e293b') + cloud(140, 30, 0.7, '#64748b', '#1e293b') +
    '<path d="M40,80 h70 c12,0 12,-14 0,-14 M70,96 h80 c12,0 12,14 0,14" stroke="#e2e8f0" stroke-width="3.5" fill="none" stroke-linecap="round"/>' +
    '<path d="M24,126 q6,-10 12,-12 M44,128 q6,-10 12,-12 M160,126 q6,-10 12,-12" stroke="#16a34a" stroke-width="3" fill="none" stroke-linecap="round"/>', '#f1f5f9'),
    vi: 'Bầu trời kéo mây đen xám, gió nổi lên.', en: 'Dark grey clouds roll in and the wind picks up.' };
  A['s3-sc-storm-game2:2'] = { svg: small(skyS('#cbd5e1', 104, '#86efac') + cloud(160, 26, 0.5, '#64748b', '#1e293b') +
    '<path d="M150,128 V96 H186 V128" stroke="#fff" stroke-width="4" fill="none"/>' +
    kid(86, 132, 0.85, { shirt: '#f97316', pants: '#1e3a8a', armR: [24, -46], armL: [-22, -40] }) + football(108, 88, 11), '#fff7ed'),
    vi: 'Bạn nhỏ dừng đá bóng, ôm bóng trong tay.', en: 'A child stops playing football and holds the ball.' };
  A['s3-sc-storm-game2:3'] = { svg: small(skyS('#94a3b8', 112, '#86efac') + cloud(150, 24, 0.5, '#475569', '#1e293b') +
    tree(40, 128, 120) + kid(120, 132, 0.8, { run: true, shirt: '#22c55e', pants: '#1e3a8a', armL: [-26, -56], armR: [28, -54] }) +
    arrow(150, 76, 186, 76, '#16a34a', 5), '#fef2f2'),
    vi: 'Bạn nhỏ đi nhanh rời xa gốc cây cao.', en: 'A child hurries away from a tall tree.' };
  A['s3-sc-storm-game2:4'] = { svg: small(skyS('#94a3b8', 118, '#86efac') + cloud(164, 22, 0.5, '#475569', '#1e293b') + rain(146, 38, 50, 4) +
    house(96, 128, 1.05, { shut: false }) + '<clipPath id="g4win"><rect x="48" y="74" width="42" height="36"/></clipPath><rect x="48" y="74" width="42" height="36" fill="#bae6fd"/>' + '<g clip-path="url(#g4win)">' + kid(69, 148, 0.55, { shirt: '#22c55e', mouth: 'grin' }) + '</g><path d="M69,74 V110 M48,92 H90" stroke="' + SK + '" stroke-width="2" opacity=".5"/><rect x="48" y="74" width="42" height="36" fill="none" stroke="' + SK + '" stroke-width="3"/>', '#f0fdf4'),
    vi: 'Bạn nhỏ ở trong nhà mái ngói, cửa đóng kín.', en: 'A child safe inside a tiled-roof house, door shut.' };
})(typeof window === 'undefined' ? globalThis : window);
