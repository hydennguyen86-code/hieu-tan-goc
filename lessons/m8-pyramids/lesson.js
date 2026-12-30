/* [Gemini] Lô LO-1 — Toán 8 tập hai, Chương X Bài 38–39 (KNTT). Tự soạn 100%. */
(function (root) {
  'use strict';
  var T = root.KL.svg.t, card = root.KL.svg.card;

  /* 1. Hook figure: square prism vs square pyramid of SAME base S and SAME height h (dashed hidden edges). */
  var picHook = card(
    /* Prism left */
    '<rect x="44" y="54" width="94" height="108" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.4"/>' +
    '<polygon points="44,54 72,34 166,34 138,54" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="2.4"/>' +
    '<polygon points="138,54 166,34 166,142 138,162" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2.4"/>' +
    '<line x1="72" y1="34" x2="72" y2="142" stroke="#64748b" stroke-width="1.8" stroke-dasharray="4 3"/>' +
    '<line x1="44" y1="162" x2="72" y2="142" stroke="#64748b" stroke-width="1.8" stroke-dasharray="4 3"/>' +
    '<line x1="72" y1="142" x2="166" y2="142" stroke="#64748b" stroke-width="1.8" stroke-dasharray="4 3"/>' +
    '<text x="104" y="196" text-anchor="middle" font-size="21" font-weight="700" fill="#1e3a8a">(S, h)</text>' +
    /* Pyramid right: same base & same height h = 108 px */
    '<polygon points="234,162 328,162 356,142 262,142" fill="#dcfce7" stroke="none"/>' +
    '<line x1="234" y1="162" x2="262" y2="142" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>' +
    '<line x1="262" y1="142" x2="356" y2="142" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>' +
    '<line x1="295" y1="44" x2="262" y2="142" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>' +
    '<line x1="234" y1="162" x2="328" y2="162" stroke="#15803d" stroke-width="2.4"/>' +
    '<line x1="328" y1="162" x2="356" y2="142" stroke="#15803d" stroke-width="2.4"/>' +
    '<line x1="295" y1="44" x2="234" y2="162" stroke="#15803d" stroke-width="2.4"/>' +
    '<line x1="295" y1="44" x2="328" y2="162" stroke="#15803d" stroke-width="2.4"/>' +
    '<line x1="295" y1="44" x2="356" y2="142" stroke="#15803d" stroke-width="2.4"/>' +
    '<line x1="295" y1="44" x2="295" y2="152" stroke="#059669" stroke-width="2.2" stroke-dasharray="5 3"/>' +
    '<text x="295" y="196" text-anchor="middle" font-size="21" font-weight="700" fill="#14532d">(S, h)</text>',
    218
  );

  /* 2. Why chain 1: Regular triangular & square pyramids with dashed hidden edges, slant height to the midpoint of a base edge */
  var picTypes = card(
    /* Triangular pyramid */
    '<polygon points="34,148 158,148 92,116" fill="#dcfce7" stroke="none"/>' +
    '<line x1="34" y1="148" x2="92" y2="116" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>' +
    '<line x1="158" y1="148" x2="92" y2="116" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>' +
    '<line x1="94" y1="30" x2="92" y2="116" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>' +
    '<line x1="34" y1="148" x2="158" y2="148" stroke="#15803d" stroke-width="2.4"/>' +
    '<line x1="94" y1="30" x2="34" y2="148" stroke="#15803d" stroke-width="2.4"/>' +
    '<line x1="94" y1="30" x2="158" y2="148" stroke="#15803d" stroke-width="2.4"/>' +
    '<line x1="94" y1="30" x2="96" y2="148" stroke="#c2410c" stroke-width="2.4"/>' +
    T(98, 188, 'Chóp tam giác', 'Triangular', { size: 23, weight: 700, fill: '#14532d' }) +
    /* Square pyramid */
    '<polygon points="224,148 334,148 362,122 252,122" fill="#dbeafe" stroke="none"/>' +
    '<line x1="224" y1="148" x2="252" y2="122" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>' +
    '<line x1="252" y1="122" x2="362" y2="122" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>' +
    '<line x1="293" y1="30" x2="252" y2="122" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>' +
    '<line x1="224" y1="148" x2="334" y2="148" stroke="#1d4ed8" stroke-width="2.4"/>' +
    '<line x1="334" y1="148" x2="362" y2="122" stroke="#1d4ed8" stroke-width="2.4"/>' +
    '<line x1="293" y1="30" x2="224" y2="148" stroke="#1d4ed8" stroke-width="2.4"/>' +
    '<line x1="293" y1="30" x2="334" y2="148" stroke="#1d4ed8" stroke-width="2.4"/>' +
    '<line x1="293" y1="30" x2="362" y2="122" stroke="#1d4ed8" stroke-width="2.4"/>' +
    '<line x1="293" y1="30" x2="279" y2="148" stroke="#c2410c" stroke-width="2.4"/>' +
    T(296, 188, 'Chóp tứ giác', 'Square', { size: 23, weight: 700, fill: '#1e3a8a' }),
    234
  );

  /* 3. Why chain 2: Lateral area S_xq = p * d using net & slant height d */
  var picLateral = card(
    '<rect x="166" y="76" width="68" height="68" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.4"/>' +
    '<polygon points="166,76 234,76 200,22" fill="#ffedd5" stroke="#c2410c" stroke-width="2.4"/>' +
    '<polygon points="234,76 234,144 288,110" fill="#ffedd5" stroke="#c2410c" stroke-width="2.4"/>' +
    '<polygon points="166,144 234,144 200,198" fill="#ffedd5" stroke="#c2410c" stroke-width="2.4"/>' +
    '<polygon points="166,76 166,144 112,110" fill="#ffedd5" stroke="#c2410c" stroke-width="2.4"/>' +
    '<line x1="200" y1="22" x2="200" y2="76" stroke="#b91c1c" stroke-width="2.6"/>' +
    '<path d="M200,67 h9 v9" fill="none" stroke="#b91c1c" stroke-width="1.8"/>' +
    '<text x="228" y="48" text-anchor="start" font-size="21" font-weight="800" fill="#b91c1c">d</text>' +
    T(200, 232, 'S_xq = p · d', 'S_lat = p · d', { size: 23, weight: 700, fill: '#9a3412' }),
    268
  );

  /* 4. Why chain 3: three pyramids and one prism with the same base (56 px) and the same height (60 px). */
  var picVolume = card(
    '<polygon points="14,138 70,138 86,126 30,126" fill="#dcfce7" stroke="none"/>' +
    '<line x1="14" y1="138" x2="30" y2="126" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>' +
    '<line x1="30" y1="126" x2="86" y2="126" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>' +
    '<line x1="50" y1="72" x2="30" y2="126" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>' +
    '<line x1="14" y1="138" x2="70" y2="138" stroke="#15803d" stroke-width="2.4"/>' +
    '<line x1="70" y1="138" x2="86" y2="126" stroke="#15803d" stroke-width="2.4"/>' +
    '<line x1="50" y1="72" x2="14" y2="138" stroke="#15803d" stroke-width="2.4"/>' +
    '<line x1="50" y1="72" x2="70" y2="138" stroke="#15803d" stroke-width="2.4"/>' +
    '<line x1="50" y1="72" x2="86" y2="126" stroke="#15803d" stroke-width="2.4"/>' +
    '<polygon points="92,138 148,138 164,126 108,126" fill="#dcfce7" stroke="none"/>' +
    '<line x1="92" y1="138" x2="108" y2="126" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>' +
    '<line x1="108" y1="126" x2="164" y2="126" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>' +
    '<line x1="128" y1="72" x2="108" y2="126" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>' +
    '<line x1="92" y1="138" x2="148" y2="138" stroke="#15803d" stroke-width="2.4"/>' +
    '<line x1="148" y1="138" x2="164" y2="126" stroke="#15803d" stroke-width="2.4"/>' +
    '<line x1="128" y1="72" x2="92" y2="138" stroke="#15803d" stroke-width="2.4"/>' +
    '<line x1="128" y1="72" x2="148" y2="138" stroke="#15803d" stroke-width="2.4"/>' +
    '<line x1="128" y1="72" x2="164" y2="126" stroke="#15803d" stroke-width="2.4"/>' +
    '<polygon points="170,138 226,138 242,126 186,126" fill="#dcfce7" stroke="none"/>' +
    '<line x1="170" y1="138" x2="186" y2="126" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>' +
    '<line x1="186" y1="126" x2="242" y2="126" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>' +
    '<line x1="206" y1="72" x2="186" y2="126" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>' +
    '<line x1="170" y1="138" x2="226" y2="138" stroke="#15803d" stroke-width="2.4"/>' +
    '<line x1="226" y1="138" x2="242" y2="126" stroke="#15803d" stroke-width="2.4"/>' +
    '<line x1="206" y1="72" x2="170" y2="138" stroke="#15803d" stroke-width="2.4"/>' +
    '<line x1="206" y1="72" x2="226" y2="138" stroke="#15803d" stroke-width="2.4"/>' +
    '<line x1="206" y1="72" x2="242" y2="126" stroke="#15803d" stroke-width="2.4"/>' +
    '<text x="260" y="114" text-anchor="middle" font-size="21" font-weight="700" fill="#0f172a">=</text>' +
    '<polygon points="280,138 336,138 352,126 296,126" fill="#dbeafe" stroke="none"/>' +
    '<line x1="280" y1="138" x2="296" y2="126" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>' +
    '<line x1="296" y1="126" x2="352" y2="126" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>' +
    '<line x1="296" y1="126" x2="296" y2="66" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>' +
    '<polygon points="280,78 336,78 352,66 296,66" fill="none" stroke="#1d4ed8" stroke-width="2.4"/>' +
    '<line x1="280" y1="138" x2="280" y2="78" stroke="#1d4ed8" stroke-width="2.4"/>' +
    '<line x1="336" y1="138" x2="336" y2="78" stroke="#1d4ed8" stroke-width="2.4"/>' +
    '<line x1="352" y1="126" x2="352" y2="66" stroke="#1d4ed8" stroke-width="2.4"/>' +
    '<line x1="280" y1="138" x2="336" y2="138" stroke="#1d4ed8" stroke-width="2.4"/>' +
    '<line x1="336" y1="138" x2="352" y2="126" stroke="#1d4ed8" stroke-width="2.4"/>' +
    '<text x="200" y="184" text-anchor="middle" font-size="21" font-weight="700" fill="#065f46">V = (1/3) · S · h</text>',
    208
  );

  /* 5. Check figure (m8py-chk1): clearly distinguishes height SO (h), slant height SM (d), and lateral edge SC */
  var picCheckParts = card(
    '<polygon points="94,162 244,162 290,126 140,126" fill="#dbeafe" stroke="none"/>' +
    '<line x1="94" y1="162" x2="140" y2="126" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>' +
    '<line x1="140" y1="126" x2="290" y2="126" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>' +
    '<line x1="192" y1="30" x2="140" y2="126" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>' +
    '<line x1="94" y1="162" x2="244" y2="162" stroke="#1d4ed8" stroke-width="2.4"/>' +
    '<line x1="244" y1="162" x2="290" y2="126" stroke="#1d4ed8" stroke-width="2.4"/>' +
    '<line x1="192" y1="30" x2="94" y2="162" stroke="#1d4ed8" stroke-width="2.4"/>' +
    '<line x1="192" y1="30" x2="244" y2="162" stroke="#2563eb" stroke-width="3.2"/>' +
    '<line x1="192" y1="30" x2="290" y2="126" stroke="#1d4ed8" stroke-width="2.4"/>' +
    /* Height SO (green dashed) & slant height SM (orange solid) */
    '<line x1="192" y1="30" x2="192" y2="144" stroke="#059669" stroke-width="3" stroke-dasharray="5 3"/>' +
    '<line x1="192" y1="30" x2="169" y2="162" stroke="#c2410c" stroke-width="3.2"/>' +
    '<text x="192" y="22" text-anchor="middle" font-size="21" font-weight="700" fill="#0f172a">S</text>' +
    '<text x="206" y="146" text-anchor="start" font-size="21" font-weight="700" fill="#059669">O</text>' +
    '<text x="169" y="186" text-anchor="middle" font-size="21" font-weight="700" fill="#c2410c">M</text>' +
    '<text x="252" y="184" text-anchor="start" font-size="21" font-weight="700" fill="#2563eb">C</text>' +
    '<text x="80" y="184" text-anchor="middle" font-size="21" font-weight="700" fill="#0f172a">B</text>',
    208
  );

  /* 6. Summary: square pyramid with height h (to the centre of the base) and slant height d (to the midpoint of a base edge). */
  var picSummary = card(
    '<polygon points="102,150 242,150 284,116 144,116" fill="#dbeafe" stroke="none"/>' +
    '<line x1="102" y1="150" x2="144" y2="116" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>' +
    '<line x1="144" y1="116" x2="284" y2="116" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>' +
    '<line x1="193" y1="26" x2="144" y2="116" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>' +
    '<line x1="102" y1="150" x2="242" y2="150" stroke="#1d4ed8" stroke-width="2.4"/>' +
    '<line x1="242" y1="150" x2="284" y2="116" stroke="#1d4ed8" stroke-width="2.4"/>' +
    '<line x1="193" y1="26" x2="102" y2="150" stroke="#1d4ed8" stroke-width="2.4"/>' +
    '<line x1="193" y1="26" x2="242" y2="150" stroke="#1d4ed8" stroke-width="2.4"/>' +
    '<line x1="193" y1="26" x2="284" y2="116" stroke="#1d4ed8" stroke-width="2.4"/>' +
    '<line x1="193" y1="26" x2="193" y2="133" stroke="#059669" stroke-width="3" stroke-dasharray="5 3"/>' +
    '<line x1="193" y1="26" x2="172" y2="150" stroke="#c2410c" stroke-width="3"/>' +
    '<line x1="282" y1="54" x2="193" y2="84" stroke="#059669" stroke-width="1.4"/>' +
    '<circle cx="193" cy="84" r="3.5" fill="#059669"/>' +
    '<line x1="102" y1="54" x2="182.5" y2="88" stroke="#c2410c" stroke-width="1.4"/>' +
    '<circle cx="182.5" cy="88" r="3.5" fill="#c2410c"/>' +
    '<text x="288" y="60" text-anchor="start" font-size="21" font-weight="700" fill="#059669">h</text>' +
    '<text x="96" y="60" text-anchor="end" font-size="21" font-weight="700" fill="#c2410c">d</text>' +
    T(100, 184, 'S_xq = p · d', 'S_lat = p · d', { size: 23, weight: 700, fill: '#c2410c' }) +
    '<text x="300" y="184" text-anchor="middle" font-size="21" font-weight="700" fill="#059669">V = (1/3)·S·h</text>',
    218
  );

  /* 7. Connect figure (m8py-p1): 14 px = 1 cm in the small pyramid (a = 8, h = 3); the triangle S-O-M is drawn again at 24 px = 1 cm. */
  var picConnect = card(
    '<polygon points="20,160 132,160 162,140 50,140" fill="#eff6ff" stroke="none"/>' +
    '<line x1="20" y1="160" x2="50" y2="140" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>' +
    '<line x1="50" y1="140" x2="162" y2="140" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>' +
    '<line x1="91" y1="108" x2="50" y2="140" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>' +
    '<line x1="20" y1="160" x2="132" y2="160" stroke="#64748b" stroke-width="2.4"/>' +
    '<line x1="132" y1="160" x2="162" y2="140" stroke="#64748b" stroke-width="2.4"/>' +
    '<line x1="91" y1="108" x2="20" y2="160" stroke="#64748b" stroke-width="2.4"/>' +
    '<line x1="91" y1="108" x2="132" y2="160" stroke="#64748b" stroke-width="2.4"/>' +
    '<line x1="91" y1="108" x2="162" y2="140" stroke="#64748b" stroke-width="2.4"/>' +
    '<polygon points="91,108 91,150 147,150" fill="#bbf7d0" fill-opacity="0.6" stroke="#059669" stroke-width="2.4"/>' +
    '<line x1="91" y1="108" x2="147" y2="150" stroke="#c2410c" stroke-width="3"/>' +
    '<polygon points="258,88 258,160 354,160" fill="#dcfce7" stroke="#059669" stroke-width="2.8"/>' +
    '<line x1="258" y1="88" x2="354" y2="160" stroke="#c2410c" stroke-width="3.2"/>' +
    '<path d="M258,150 h10 v10" fill="none" stroke="#059669" stroke-width="2"/>' +
    '<text x="250" y="132" text-anchor="end" font-size="21" font-weight="700" fill="#047857">3 cm</text>' +
    '<text x="306" y="186" text-anchor="middle" font-size="21" font-weight="700" fill="#1e3a8a">a/2</text>' +
    '<text x="314" y="112" text-anchor="start" font-size="21" font-weight="700" fill="#c2410c">d = ?</text>',
    206
  );

  /* 8. Practice find-error figure (m8py-p2): 10 px = 1 cm, a = 16 cm, h = 6 cm; slant height 10 cm to the midpoint of the front edge. */
  var picHeightSlant = card(
    '<polygon points="86,164 246,164 292,128 132,128" fill="#dbeafe" stroke="none"/>' +
    '<line x1="86" y1="164" x2="132" y2="128" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>' +
    '<line x1="132" y1="128" x2="292" y2="128" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>' +
    '<line x1="189" y1="86" x2="132" y2="128" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>' +
    '<line x1="86" y1="164" x2="246" y2="164" stroke="#1d4ed8" stroke-width="2.4"/>' +
    '<line x1="246" y1="164" x2="292" y2="128" stroke="#1d4ed8" stroke-width="2.4"/>' +
    '<line x1="189" y1="86" x2="86" y2="164" stroke="#1d4ed8" stroke-width="2.4"/>' +
    '<line x1="189" y1="86" x2="246" y2="164" stroke="#1d4ed8" stroke-width="2.4"/>' +
    '<line x1="189" y1="86" x2="292" y2="128" stroke="#1d4ed8" stroke-width="2.4"/>' +
    '<line x1="189" y1="86" x2="189" y2="146" stroke="#059669" stroke-width="3" stroke-dasharray="5 3"/>' +
    '<line x1="189" y1="86" x2="166" y2="164" stroke="#c2410c" stroke-width="3.2"/>' +
    '<line x1="300" y1="72" x2="189" y2="120" stroke="#059669" stroke-width="1.4"/>' +
    '<circle cx="189" cy="120" r="3.5" fill="#059669"/>' +
    '<line x1="96" y1="72" x2="177.5" y2="125" stroke="#c2410c" stroke-width="1.4"/>' +
    '<circle cx="177.5" cy="125" r="3.5" fill="#c2410c"/>' +
    '<text x="306" y="78" text-anchor="start" font-size="21" font-weight="700" fill="#047857">6 cm</text>' +
    '<text x="90" y="78" text-anchor="end" font-size="21" font-weight="700" fill="#c2410c">10 cm</text>' +
    '<text x="166" y="192" text-anchor="middle" font-size="21" font-weight="700" fill="#1e3a8a">16 cm</text>',
    214
  );

  /* 9. Apply tent figure (m8py-a1): 50 px = 1 m, a = 3 m, h = 2 m; slant height 2.5 m to the midpoint of the front edge. */
  var picTent = card(
    '<line x1="20" y1="166" x2="380" y2="166" stroke="#86efac" stroke-width="3"/>' +
    '<polygon points="104,166 254,166 296,138 146,138" fill="#fef3c7" stroke="none"/>' +
    '<line x1="104" y1="166" x2="146" y2="138" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>' +
    '<line x1="146" y1="138" x2="296" y2="138" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>' +
    '<line x1="200" y1="52" x2="146" y2="138" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>' +
    '<line x1="104" y1="166" x2="254" y2="166" stroke="#c2410c" stroke-width="2.4"/>' +
    '<line x1="254" y1="166" x2="296" y2="138" stroke="#c2410c" stroke-width="2.4"/>' +
    '<line x1="200" y1="52" x2="104" y2="166" stroke="#c2410c" stroke-width="2.4"/>' +
    '<line x1="200" y1="52" x2="254" y2="166" stroke="#c2410c" stroke-width="2.4"/>' +
    '<line x1="200" y1="52" x2="296" y2="138" stroke="#c2410c" stroke-width="2.4"/>' +
    '<polygon points="190,166 228,166 209,118" fill="#7c2d12" fill-opacity="0.3"/>' +
    '<line x1="200" y1="52" x2="200" y2="152" stroke="#059669" stroke-width="2.8" stroke-dasharray="5 3"/>' +
    '<line x1="200" y1="52" x2="179" y2="166" stroke="#b91c1c" stroke-width="3"/>' +
    '<line x1="296" y1="70" x2="200" y2="108" stroke="#059669" stroke-width="1.4"/>' +
    '<circle cx="200" cy="108" r="3.5" fill="#059669"/>' +
    '<line x1="112" y1="70" x2="189.5" y2="109" stroke="#b91c1c" stroke-width="1.4"/>' +
    '<circle cx="189.5" cy="109" r="3.5" fill="#b91c1c"/>' +
    '<text x="302" y="76" text-anchor="start" font-size="21" font-weight="700" fill="#047857">2 m</text>' +
    T(106, 72, '2,5 m', '2.5 m', { size: 23, weight: 700, fill: '#b91c1c', anchor: 'end' }) +
    '<text x="179" y="196" text-anchor="middle" font-size="21" font-weight="700" fill="#9a3412">3 m</text>',
    212
  );

  root.KL.registerLesson({
    id: 'm8-pyramids',
    version: 2,
    minutes: 25,
    summary: {
      vi: 'Cần bao nhiêu giấy để dán kín mặt bên một hình chóp đều, và thể tích của nó bằng mấy phần hình lăng trụ cùng đáy?',
      en: 'How much paper covers a regular pyramid’s faces, and how does its volume compare to a matching prism?'
    },
    terms: [
      { vi: 'hình chóp tam giác đều', en: 'regular triangular pyramid' },
      { vi: 'hình chóp tứ giác đều', en: 'regular square pyramid' },
      { vi: 'trung đoạn', en: 'slant height' },
      { vi: 'diện tích xung quanh', en: 'lateral surface area' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-16', title: { vi: 'Diện tích, thể tích hình chóp tam giác đều', en: 'Area and volume of a triangular pyramid' }, url: 'https://www.youtube.com/watch?v=1fSgBSt-uC8' },
      { kind: 'video', lang: 'vi', source: 'Tech12h - Kênh học tập tốt nhất', verified: '2026-12-16', title: { vi: 'Bài giảng hình chóp tứ giác đều', en: 'Lesson on square pyramids' }, url: 'https://www.youtube.com/watch?v=N8OIuE_ZUhs' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-16', title: { vi: 'Hình chóp tam giác đều', en: 'Regular triangular pyramids' }, url: 'https://www.youtube.com/watch?v=SEExAkZfIls' },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Diện tích xung quanh và thể tích hình chóp đều', en: 'Surface area and volume of a regular pyramid' },
        url: 'https://www.youtube.com/results?search_query=surface+area+and+volume+of+a+regular+pyramid+grade+8'
      },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Thí nghiệm đổ nước chứng minh V = 1/3 Sh', en: 'Why pyramid volume is one third of prism volume' },
        url: 'https://www.youtube.com/results?search_query=pyramid+volume+one+third+prism+water+demonstration'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Giả sử con có hai chiếc cốc rỗng có đúng cùng diện tích đáy hình vuông S và cùng chiều cao h: một cốc dạng hình lăng trụ đứng và một cốc dạng hình chóp tứ giác đều.',
          en: 'Suppose you have two hollow containers with the exact same square base area S and the same height h: one is a prism and the other is a square pyramid.'
        },
        prompt: {
          vi: 'Cần đong đầy nước vào cốc hình chóp rồi đổ sang cốc hình lăng trụ cùng đáy, cùng chiều cao đó mấy lần thì vừa đầy?',
          en: 'How many full pyramids of water does it take to fill that matching prism (same base, same height)?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'Một hình lăng trụ đứng đáy vuông và một hình chóp tứ giác đều có cùng diện tích đáy S và cùng chiều cao h.',
            en: 'A square prism and a square pyramid sharing the exact same base area S and height h.'
          }
        },
        options: [
          { text: { vi: 'Đúng 3 lần', en: 'Exactly 3 times' } },
          { text: { vi: 'Đúng 2 lần', en: 'Exactly 2 times' } },
          { text: { vi: 'Đúng 4 lần', en: 'Exactly 4 times' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Khi hai hình có cùng diện tích đáy và cùng chiều cao, thể tích hình chóp bằng 1/3 thể tích hình lăng trụ: V = (1/3) · S · h.',
          en: 'When the two shapes have the same base area and the same height, the volume of the pyramid is 1/3 of the volume of the prism: V = (1/3) · S · h.'
        }
      },
      explore: {
        intro: {
          vi: 'Đổi giữa chóp tam giác đều và chóp tứ giác đều, chỉnh cạnh đáy a và chiều cao h, rồi mở hình khai triển để quan sát trung đoạn d.',
          en: 'Switch between triangular and square pyramids, adjust base edge a and height h, and unfold the net to see slant height d.'
        },
        widget: 'm8-pyramids/pyramid-builder',
        tasks: [
          { id: 't-switch', text: { vi: 'Đổi sang hình chóp tam giác đều để so sánh số mặt, đỉnh, cạnh.', en: 'Switch to the triangular pyramid to compare faces, vertices, and edges.' }, auto: true },
          { id: 't-edge', text: { vi: 'Thay đổi cạnh đáy a để xem S_xq và V đổi nhanh thế nào.', en: 'Adjust base edge a to see how lateral area and volume respond.' }, auto: true },
          { id: 't-height', text: { vi: 'Tăng chiều cao h và quan sát trung đoạn d luôn lớn hơn h.', en: 'Increase height h and notice slant height d is always greater than h.' }, auto: true },
          { id: 't-net', text: { vi: 'Bấm Đổi 3D / Khai triển để xem các mặt bên tam giác cân.', en: 'Toggle 3D / Net to view the isosceles triangular lateral faces.' }, auto: true }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              {
                text: { vi: 'Mặt bên của hình chóp đều là các tam giác cân bằng nhau: đáy tam giác đều có 3 mặt, đáy vuông có 4.', en: 'The side (lateral) faces of a regular pyramid are congruent isosceles triangles: 3 for an equilateral base, 4 for a square base.' },
                alt: { vi: 'Hình chóp tam giác đều bên trái và hình chóp tứ giác đều bên phải có nét đứt cạnh khuất.', en: 'Regular triangular pyramid on the left and regular square pyramid on the right with dashed hidden edges.' },
                svg: picTypes
              },
              {
                text: { vi: 'Đường cao của mỗi mặt bên gọi là trung đoạn d. S_xq = p · d, với p là nửa chu vi đáy.', en: 'The altitude of each side face is the slant height d. S_lat = p · d, where p is half the base perimeter.' },
                alt: { vi: 'Hình khai triển của chóp tứ giác đều với đường trung đoạn d và công thức S_xq = p · d.', en: 'Net of a square pyramid marking slant height d and S_lat = p · d.' },
                svg: picLateral
              },
              {
                text: { vi: 'Thể tích hình chóp đều bằng 1/3 hình lăng trụ cùng đáy và cùng chiều cao: V = (1/3) · S · h.', en: 'The volume of a regular pyramid is 1/3 of a prism with the same base and height: V = (1/3) · S · h.' },
                alt: { vi: 'Ba hình chóp tứ giác đều có tổng thể tích bằng một hình lăng trụ đứng cùng đáy và cùng chiều cao.', en: 'Three square pyramids with the same total volume as one right prism with the same base and the same height.' },
                svg: picVolume
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: {
              vi: '**Dùng chiều cao h hay cạnh bên để tính S_xq đều được.** Sai. S_xq dùng trung đoạn d (vuông góc cạnh đáy trên mặt bên), còn V dùng chiều cao h vuông góc mặt đáy.',
              en: '**You can use height h or a lateral edge to compute S_lat.** Wrong. Lateral area uses slant height d (perpendicular to the base edge), while volume uses perpendicular height h.'
            }
          },
          {
            type: 'callout',
            kind: 'tip',
            text: {
              vi: 'Trong hình chóp tứ giác đều, chiều cao h và nửa cạnh đáy a/2 là hai cạnh góc vuông, trung đoạn d là cạnh huyền: d² = h² + (a/2)², nên d > h.',
              en: 'In a regular square pyramid, height h and half the base edge a/2 are the legs of a right triangle and slant height d is its hypotenuse: d² = h² + (a/2)², so d > h.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'm8py-chk1',
                type: 'mcq',
                kind: 'explain',
                prompt: {
                  vi: 'Trên hình, O là tâm đáy, M là trung điểm BC. Đoạn nào là trung đoạn dùng để tính diện tích xung quanh?',
                  en: 'In the figure, O is the centre of the base and M is the midpoint of BC. Which segment is the slant height used for the lateral area?'
                },
                figure: {
                  svg: picCheckParts,
                  alt: {
                    vi: 'Hình chóp tứ giác đều đánh dấu ba đoạn từ đỉnh S: SO (xanh lá đứt) vuông góc đáy, SM (cam) tới trung điểm BC, và cạnh bên SC (xanh dương).',
                    en: 'Square pyramid marking three segments from apex S: green dashed SO to base centre, orange SM to midpoint of BC, and blue lateral edge SC.'
                  }
                },
                explain: {
                  vi: 'SM là đường cao của mặt bên SBC nên là trung đoạn. SO là chiều cao của hình chóp, SC là cạnh bên.',
                  en: 'SM is the altitude of lateral face SBC, so it is the slant height. SO is the height of the pyramid and SC is a lateral edge.'
                },
                options: [
                  {
                    text: { vi: 'Đoạn SM', en: 'Segment SM' },
                    feedback: { vi: 'Đúng! △SBC cân tại S, M là trung điểm BC nên SM vuông góc với BC. SM là đường cao của mặt bên.', en: 'Correct! △SBC is isosceles at S and M is the midpoint of BC, so SM is perpendicular to BC. SM is the altitude of a lateral face.' },
                    correct: true
                  },
                  {
                    text: { vi: 'Đoạn SO', en: 'Segment SO' },
                    feedback: { vi: 'SO vuông góc với mặt đáy: đó là chiều cao của hình chóp, dùng để tính thể tích.', en: 'SO is perpendicular to the base: it is the height of the pyramid, used for volume.' }
                  },
                  {
                    text: { vi: 'Đoạn SC', en: 'Segment SC' },
                    feedback: { vi: 'SC là cạnh bên, không vuông góc với BC và dài hơn SM.', en: 'SC is a lateral edge. It is not perpendicular to BC and is longer than SM.' }
                  }
                ]
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: picSummary,
          alt: {
            vi: 'Hình chóp tứ giác đều phân biệt rõ chiều cao h, trung đoạn d cùng hai công thức diện tích xung quanh và thể tích.',
            en: 'Square pyramid clearly distinguishing height h and slant height d with lateral area and volume formulas.'
          }
        },
        keyPoints: [
          { text: { vi: 'Các mặt bên hình chóp đều là những tam giác cân bằng nhau.', en: 'Lateral faces of a regular pyramid are congruent isosceles triangles.' }, svg: picTypes, alt: { vi: 'Hình chóp tam giác đều và hình chóp tứ giác đều.', en: 'Regular triangular and square pyramids.' } },
          { text: { vi: 'S_xq = p · d (p: nửa chu vi đáy, d: trung đoạn).', en: 'S_lat = p · d (p: half base perimeter, d: slant height).' }, svg: picLateral, alt: { vi: 'Hình khai triển chóp tứ giác đều với trung đoạn d.', en: 'Square pyramid net showing slant height d.' } },
          { text: { vi: 'V = (1/3)·S_đáy·h, bằng 1/3 lăng trụ cùng đáy, cùng chiều cao.', en: 'V = (1/3)·S_base·h, 1/3 of a prism with the same base and height.' }, svg: picVolume, alt: { vi: 'Ba hình chóp có tổng thể tích bằng một hình lăng trụ cùng đáy, cùng chiều cao.', en: 'Three pyramids with the total volume of one prism with the same base and height.' } }
        ],
        links: [
          {
            lesson: 'm7-prisms',
            note: {
              vi: 'Ở lớp 7 con đã học V_lăng trụ = S_đáy · h; hình chóp cùng đáy và cùng chiều cao có thể tích bằng đúng một phần ba: V = (1/3) · S_đáy · h.',
              en: 'Grade 7 taught V_prism = S_base · h; a pyramid with the same base and height holds exactly one third: V = (1/3) · S_base · h.'
            }
          },
          {
            lesson: 'm8-pythagoras',
            note: {
              vi: 'Định lí Pythagore giúp tính trung đoạn d từ chiều cao h và cạnh đáy a (d² = h² + (a/2)² với chóp tứ giác đều).',
              en: 'Pythagoras’ theorem links height h and base edge a to slant height d (d² = h² + (a/2)² for a square pyramid).'
            }
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'm8py-p1',
            type: 'mcq',
            kind: 'connect',
            prompt: {
              vi: 'Nối với định lí Pythagore: một hình chóp tứ giác đều có cạnh đáy a = 8 cm và chiều cao h = 3 cm. Trung đoạn d của hình chóp dài bao nhiêu?',
              en: 'Connecting to Pythagoras: a regular square pyramid has base edge a = 8 cm and height h = 3 cm. How long is its slant height d?'
            },
            figure: {
              svg: picConnect,
              alt: {
                vi: 'Bên trong hình chóp tứ giác đều có tam giác vuông với hai cạnh góc vuông h = 3 cm và a/2 = 4 cm; cạnh huyền là trung đoạn d chưa biết',
                en: 'Inside a square pyramid is a right triangle with legs h = 3 cm and a/2 = 4 cm; its hypotenuse is the unknown slant height d'
              }
            },
            explain: {
              vi: 'Nửa cạnh đáy là 8 : 2 = 4 cm. Theo định lí Pythagore, d² = 3² + 4² = 25 nên d = 5 cm.',
              en: 'Half the base edge is 8 : 2 = 4 cm. By Pythagoras’ theorem, d² = 3² + 4² = 25, so d = 5 cm.'
            },
            options: [
              {
                text: { vi: '5 cm', en: '5 cm' },
                feedback: { vi: 'Đúng! d là cạnh huyền của tam giác vuông có hai cạnh góc vuông 3 cm và 4 cm.', en: 'Correct! d is the hypotenuse of a right triangle with legs 3 cm and 4 cm.' },
                correct: true
              },
              {
                text: { vi: '7 cm', en: '7 cm' },
                feedback: { vi: '7 cm là cộng thẳng 3 + 4. Định lí Pythagore cộng các bình phương.', en: '7 cm adds 3 + 4 directly. Pythagoras’ theorem adds the squares.' }
              },
              {
                text: { vi: '√73 cm', en: '√73 cm' },
                feedback: { vi: '√73 = √(3² + 8²) dùng cả cạnh đáy 8 cm. Từ tâm đáy đến trung điểm một cạnh đáy chỉ dài nửa cạnh đáy.', en: '√73 = √(3² + 8²) uses the full 8 cm edge. From the centre of the base to the midpoint of a base edge is only half an edge.' }
              }
            ]
          },
          {
            id: 'm8py-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Hình chóp tứ giác đều có cạnh đáy 16 cm, chiều cao 6 cm, trung đoạn 10 cm. Bình tính diện tích xung quanh: 4 · 16 · 10 = 640 cm². Bình sai ở đâu?',
              en: 'A regular square pyramid has base edge 16 cm, height 6 cm and slant height 10 cm. Binh finds the lateral area: 4 · 16 · 10 = 640 cm². Where is Binh’s mistake?'
            },
            figure: {
              svg: picHeightSlant,
              alt: {
                vi: 'Hình chóp tứ giác đều có cạnh đáy 16 cm, chiều cao 6 cm vẽ nét đứt từ đỉnh tới tâm đáy, trung đoạn 10 cm vẽ từ đỉnh tới trung điểm một cạnh đáy',
                en: 'Square pyramid with base edge 16 cm, height 6 cm dashed from the apex to the centre of the base, and slant height 10 cm from the apex to the midpoint of a base edge'
              }
            },
            explain: {
              vi: 'Mỗi mặt bên là tam giác có đáy 16 cm, đường cao 10 cm, diện tích 16 · 10 : 2 = 80 cm². Bốn mặt bên có 4 · 80 = 320 cm², đúng bằng p · d = 32 · 10.',
              en: 'Each side face is a triangle with base 16 cm and altitude 10 cm, so its area is 16 · 10 : 2 = 80 cm². Four faces give 4 · 80 = 320 cm², the same as p · d = 32 · 10.'
            },
            options: [
              {
                text: { vi: 'Coi mỗi mặt bên là hình chữ nhật', en: 'Treated each side face as a rectangle' },
                feedback: { vi: 'Đúng! 16 · 10 là diện tích hình chữ nhật. Mặt bên là tam giác, diện tích chỉ bằng một nửa: 80 cm².', en: 'Correct! 16 · 10 is the area of a rectangle. A side face is a triangle with half that area: 80 cm².' },
                correct: true
              },
              {
                text: { vi: 'Phải nhân với chiều cao 6 cm', en: 'Should have used the height 6 cm' },
                feedback: { vi: 'Chiều cao 6 cm nằm bên trong hình chóp. Đường cao của mặt bên là trung đoạn 10 cm.', en: 'The 6 cm height is inside the pyramid. The altitude of a side face is the slant height, 10 cm.' }
              },
              {
                text: { vi: 'Quên chia cho 3 như khi tính thể tích', en: 'Forgot to divide by 3, as for volume' },
                feedback: { vi: 'Hệ số 1/3 chỉ có trong công thức thể tích, không có trong công thức diện tích.', en: 'The factor 1/3 belongs only to the volume formula, not to area.' }
              }
            ]
          },
          {
            id: 'm8py-p3',
            type: 'mcq',
            kind: 'compute',
            prompt: {
              vi: 'Tính thể tích hình chóp tứ giác đều có cạnh đáy a = 4 cm và chiều cao h = 9 cm.',
              en: 'Calculate the volume of a regular square pyramid with base edge a = 4 cm and height h = 9 cm.'
            },
            explain: {
              vi: 'Diện tích đáy S = 4² = 16 cm². Thể tích V = (1/3) · 16 · 9 = 48 cm³.',
              en: 'Base area S = 4² = 16 cm². Volume V = (1/3) · 16 · 9 = 48 cm³.'
            },
            options: [
              {
                text: { vi: '48 cm³', en: '48 cm³' },
                feedback: { vi: 'Đúng! V = (1/3) · 16 · 9 = 48 cm³.', en: 'Correct! V = (1/3) · 16 · 9 = 48 cm³.' },
                correct: true
              },
              {
                text: { vi: '144 cm³', en: '144 cm³' },
                feedback: { vi: '144 cm³ là thể tích hình lăng trụ cùng đáy và cùng chiều cao; còn thiếu hệ số 1/3.', en: '144 cm³ is the volume of the prism with the same base and height; the factor 1/3 is missing.' }
              },
              {
                text: { vi: '12 cm³', en: '12 cm³' },
                feedback: { vi: '12 cm³ là (1/3) · 4 · 9. Diện tích đáy phải là 4² = 16 cm², không phải 4.', en: '12 cm³ is (1/3) · 4 · 9. The base area must be 4² = 16 cm², not 4.' }
              }
            ]
          },
          {
            id: 'm8py-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Nếu giữ nguyên chiều cao h của một hình chóp tứ giác đều nhưng tăng cạnh đáy a lên gấp đôi, thể tích V của hình chóp tăng gấp mấy lần?',
              en: 'If you keep height h fixed on a square pyramid and double its base edge a, how many times as large does its volume V become?'
            },
            explain: {
              vi: 'Cạnh đáy gấp đôi làm diện tích đáy S = a² gấp 4 lần. Giữ nguyên h nên V = (1/3) · S · h cũng gấp 4 lần.',
              en: 'Doubling base edge a makes base area S = a² 4 times as large. With h fixed, V = (1/3) · S · h is also 4 times as large.'
            },
            options: [
              {
                text: { vi: 'Gấp 4 lần', en: '4 times as large' },
                feedback: { vi: 'Đúng rồi: diện tích đáy a² gấp 2² = 4 lần nên thể tích cũng gấp 4 lần.', en: 'Right: base area a² scales by 2² = 4, so volume scales by 4.' },
                correct: true
              },
              {
                text: { vi: 'Gấp 2 lần', en: '2 times as large' },
                feedback: { vi: 'Cả hai chiều của đáy vuông đều gấp đôi nên diện tích đáy tăng gấp 4, không phải 2.', en: 'Both dimensions of the square base double, so the base area is 4 times as large, not 2.' }
              },
              {
                text: { vi: 'Gấp 8 lần', en: '8 times as large' },
                feedback: { vi: 'Gấp 8 lần chỉ xảy ra khi cả cạnh đáy a lẫn chiều cao h cùng gấp đôi.', en: '8 times happens only when height h also doubles.' }
              }
            ]
          }
        ]
      },
      apply: {
        intro: {
          vi: 'Vận dụng diện tích xung quanh và thể tích hình chóp đều vào chiếc lều và chiếc bánh.',
          en: 'Apply the lateral area and volume of regular pyramids to a tent and a rice cake.'
        },
        questions: [
          {
            id: 'm8py-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Giả sử một chiếc lều dạng hình chóp tứ giác đều có cạnh đáy 3 m, chiều cao 2 m và trung đoạn 2,5 m. Bỏ qua mép may và cửa lều, cần bao nhiêu mét vuông vải để may 4 mặt bên?',
              en: 'Suppose a tent is a regular square pyramid with base edge 3 m, height 2 m and slant height 2.5 m. Ignoring seams and the door, how much fabric is needed for its 4 side faces?'
            },
            figure: {
              svg: picTent,
              alt: {
                vi: 'Chiếc lều hình chóp tứ giác đều có cạnh đáy 3 m, chiều cao 2 m từ đỉnh tới tâm nền, trung đoạn 2,5 m từ đỉnh tới giữa mép trước',
                en: 'Square-pyramid tent with base edge 3 m, height 2 m from the top to the centre of the floor, and slant height 2.5 m from the top to the middle of the front edge'
              }
            },
            explain: {
              vi: 'Nửa chu vi đáy p = (4 · 3) : 2 = 6 m. Diện tích bốn mặt bên là p · d = 6 · 2,5 = 15 m².',
              en: 'Half the base perimeter is p = (4 · 3) : 2 = 6 m. The area of the four side faces is p · d = 6 · 2.5 = 15 m².'
            },
            options: [
              {
                text: { vi: '15 m²', en: '15 m²' },
                feedback: { vi: 'Đúng! Nửa chu vi đáy 6 m nhân trung đoạn 2,5 m bằng 15 m².', en: 'Correct! Half the base perimeter, 6 m, times the slant height, 2.5 m, is 15 m².' },
                correct: true
              },
              {
                text: { vi: '12 m²', en: '12 m²' },
                feedback: { vi: '12 m² là 6 · 2, dùng chiều cao của lều. Vải nằm trên mặt bên nên phải dùng trung đoạn 2,5 m.', en: '12 m² is 6 · 2, using the height of the tent. The fabric lies on the side faces, so use the slant height, 2.5 m.' }
              },
              {
                text: { vi: '24 m²', en: '24 m²' },
                feedback: { vi: '24 m² là cộng thêm mặt đáy 9 m². Đề chỉ hỏi 4 mặt bên.', en: '24 m² also adds the 9 m² floor. The question asks only for the 4 side faces.' }
              }
            ]
          },
          {
            id: 'm8py-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Giả sử một chiếc bánh ít lá gai được mô hình hoá gần đúng như hình chóp tam giác đều có diện tích đáy 30 cm² và chiều cao 6 cm. Thể tích chiếc bánh ước tính bằng bao nhiêu?',
              en: 'Suppose a pyramid-shaped rice cake is modelled approximately as a regular triangular pyramid with base area 30 cm² and height 6 cm. What is its estimated volume?'
            },
            explain: {
              vi: 'Thể tích hình chóp V = (1/3) · S_đáy · h = (1/3) · 30 · 6 = 60 cm³.',
              en: 'Pyramid volume V = (1/3) · S_base · h = (1/3) · 30 · 6 = 60 cm³.'
            },
            options: [
              {
                text: { vi: '60 cm³', en: '60 cm³' },
                feedback: { vi: 'Tốt lắm: V = (1/3) · 30 · 6 = 60 cm³.', en: 'Well done: V = (1/3) · 30 · 6 = 60 cm³.' },
                correct: true
              },
              {
                text: { vi: '180 cm³', en: '180 cm³' },
                feedback: { vi: '180 cm³ là 30 · 6, chưa nhân với hệ số 1/3 của hình chóp.', en: '180 cm³ is 30 · 6 without the pyramid’s 1/3 factor.' }
              },
              {
                text: { vi: '90 cm³', en: '90 cm³' },
                feedback: { vi: '90 cm³ là chia cho 2 thay vì chia cho 3.', en: '90 cm³ divides by 2 instead of 3.' }
              }
            ]
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'm8py-r1',
            front: { vi: 'Đáy và mặt bên của hình chóp tam giác đều là hình gì?', en: 'What are the base and lateral faces of a regular triangular pyramid?' },
            back: { vi: 'Đáy là tam giác đều; 3 mặt bên là các tam giác cân bằng nhau.', en: 'Base is an equilateral triangle; 3 lateral faces are congruent isosceles triangles.' }
          },
          {
            id: 'm8py-r2',
            front: { vi: 'Đáy và mặt bên của hình chóp tứ giác đều là hình gì?', en: 'What are the base and lateral faces of a regular square pyramid?' },
            back: { vi: 'Đáy là hình vuông; 4 mặt bên là các tam giác cân bằng nhau.', en: 'Base is a square; 4 lateral faces are congruent isosceles triangles.' }
          },
          {
            id: 'm8py-r3',
            front: { vi: 'Trung đoạn của hình chóp đều là gì?', en: 'What is the slant height of a regular pyramid?' },
            back: { vi: 'Là đường cao kẻ từ đỉnh của mỗi mặt bên (tam giác cân), khác với chiều cao h và cạnh bên.', en: 'The altitude drawn from the apex on each isosceles lateral face, distinct from height h and lateral edges.' }
          },
          {
            id: 'm8py-r4',
            front: { vi: 'Công thức diện tích xung quanh hình chóp đều?', en: 'Formula for lateral surface area of a regular pyramid?' },
            back: { vi: 'S_xq = p · d, với p là nửa chu vi đáy và d là trung đoạn.', en: 'S_lat = p · d, where p is half the base perimeter and d is the slant height.' }
          },
          {
            id: 'm8py-r5',
            front: { vi: 'Công thức thể tích hình chóp đều?', en: 'Formula for the volume of a regular pyramid?' },
            back: { vi: 'V = (1/3) · S_đáy · h, bằng 1/3 thể tích hình lăng trụ cùng đáy và cùng chiều cao.', en: 'V = (1/3) · S_base · h, one third of a prism with the same base and height.' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
