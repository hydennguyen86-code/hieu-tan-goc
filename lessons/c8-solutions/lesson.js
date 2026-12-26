/* [Gemini] Lô LO-4 — KHTN 8 KNTT, Chương I Bài 4 (Dung dịch và nồng độ). Tự soạn 100%. */
/* Bản 3 (26/12/2026): trò đoán trước, phần Vì sao tách từng ý, mở bài mới. Nguồn, đọc ngày 26/12/2026:
 * - Đường saccharose tan 203,9 g trong 100 g nước ở 20 °C: Experimental Cookery, The Solubility of the Sugars (Table 5),
 *   https://chestofbooks.com/food/science/Experimental-Cookery/The-Solubility-Of-The-Sugars.html
 * - Độ tan ở 20 °C (g/100 mL nước, coi 100 mL nước là 100 g): KNO₃ 31,6 (50 °C: 85,5), KCl 34,2, NaHCO₃ 9,6 - Wikipedia, Solubility table,
 *   https://en.wikipedia.org/wiki/Solubility_table . Trong bài làm tròn 32, 85, 34 và ghi là số làm tròn.
 * - Khí tan ít hơn khi ấm, nhiều hơn khi áp suất cao; đa số chất rắn tan nhiều hơn khi nóng: OpenStax Chemistry 2e, 11.3 Solubility,
 *   https://openstax.org/books/chemistry-2e/pages/11-3-solubility
 * - Bão hoà: hạt tan ra và hạt bám lại nhanh như nhau: LibreTexts, Chemistry - The Central Science, 13.2 Saturated Solutions and Solubility. */
(function (root) {
  'use strict';
  var T = root.KL.svg.t, card = root.KL.svg.card;

  function L(x, y, vi, en, fill) { return T(x, y, vi, en, { size: 23, weight: 700, fill: fill || '#1e293b' }); }
  /** open glass: outer left x, top y, width w, height h, water from level (0..1 of the height) */
  function glass(x, y, w, h, level, water) {
    var top = y + h * (1 - level);
    return '<rect x="' + x + '" y="' + top + '" width="' + w + '" height="' + (h * level) + '" fill="' + (water || '#e0f2fe') + '"/>' +
      '<path d="M' + x + ',' + y + ' V' + (y + h) + ' H' + (x + w) + ' V' + y + '" fill="none" stroke="#0284c7" stroke-width="3" stroke-linejoin="round"/>';
  }
  function dots(list, cls, r, fill) { return list.map(function (p) { return '<circle class="' + cls + '" cx="' + p[0] + '" cy="' + p[1] + '" r="' + r + '" fill="' + fill + '"/>'; }).join(''); }
  function strip(y, vi, en) { return '<rect x="12" y="' + y + '" width="376" height="70" rx="12" fill="#fff" stroke="#0f766e" stroke-width="2"/>' + T(200, y + 32, vi, en, { size: 23, weight: 800, fill: '#0f766e' }); }

  /* 1. Hook figure: a glass with 100 g of water and a sugar heap of unknown mass */
  var picHook = card(
    glass(40, 40, 120, 120, 0.7) + L(100, 200, '100 g nước', '100 g water', '#0369a1') +
    '<path d="M224,160 Q296,40 368,160 Z" fill="#fef3c7" stroke="#d97706" stroke-width="3"/>' +
    '<text x="296" y="142" text-anchor="middle" fill="#b45309" font-size="34" font-weight="800">?</text>' +
    L(296, 200, '? g đường', '? g sugar', '#b45309'), 236);

  /* 1b. The same everywhere: two magnified drops, top and bottom, hold the same number of salt particles */
  function lens(cy) { return '<circle cx="300" cy="' + cy + '" r="38" fill="#fff" stroke="#475569" stroke-width="3"/>' + dots([[284, cy - 12], [316, cy - 6], [298, cy + 18]], 'salt', 7, '#0369a1'); }
  var picEven = card(
    glass(40, 30, 130, 180, 0.85) + '<path d="M130,76 H258 M130,176 H258" stroke="#475569" stroke-width="3"/>' + lens(76) + lens(176) +
    L(105, 246, 'Nước muối', 'Salt water', '#0369a1') + L(290, 246, 'Đều như nhau', 'The same', '#0f766e'), 282);

  /* 2. Why chain 1: Unsaturated (4 dissolved) vs Saturated (6 dissolved + 4 crystals settled) */
  var picSat = card(
    /* Left beaker: Unsaturated */
    '<path d="M30,44 H170 L164,154 H36 Z" fill="#e0f2fe"/>' +
    '<path d="M26,24 L36,154 H164 L174,24" fill="none" stroke="#0284c7" stroke-width="2.5" stroke-linejoin="round"/>' +
    '<circle class="solute" cx="62" cy="68" r="6" fill="#0284c7"/>' +
    '<circle class="solute" cx="122" cy="62" r="6" fill="#0284c7"/>' +
    '<circle class="solute" cx="84" cy="110" r="6" fill="#0284c7"/>' +
    '<circle class="solute" cx="142" cy="116" r="6" fill="#0284c7"/>' +
    T(100, 182, 'Chưa bão hoà', 'Unsaturated', { size: 23, weight: 700, fill: '#0369a1' }) +
    /* Right beaker: Saturated with 4 settled crystals */
    '<path d="M230,44 H370 L364,154 H236 Z" fill="#bae6fd"/>' +
    '<path d="M226,24 L236,154 H364 L374,24" fill="none" stroke="#0284c7" stroke-width="2.5" stroke-linejoin="round"/>' +
    '<circle class="solute" cx="256" cy="58" r="6" fill="#0369a1"/>' +
    '<circle class="solute" cx="300" cy="54" r="6" fill="#0369a1"/>' +
    '<circle class="solute" cx="344" cy="60" r="6" fill="#0369a1"/>' +
    '<circle class="solute" cx="270" cy="98" r="6" fill="#0369a1"/>' +
    '<circle class="solute" cx="312" cy="94" r="6" fill="#0369a1"/>' +
    '<circle class="solute" cx="350" cy="102" r="6" fill="#0369a1"/>' +
    '<rect class="crystal" x="252" y="138" width="16" height="12" rx="2" fill="#f59e0b" stroke="#b45309" stroke-width="1.5"/>' +
    '<rect class="crystal" x="278" y="138" width="16" height="12" rx="2" fill="#f59e0b" stroke="#b45309" stroke-width="1.5"/>' +
    '<rect class="crystal" x="304" y="138" width="16" height="12" rx="2" fill="#f59e0b" stroke="#b45309" stroke-width="1.5"/>' +
    '<rect class="crystal" x="330" y="138" width="16" height="12" rx="2" fill="#f59e0b" stroke="#b45309" stroke-width="1.5"/>' +
    T(300, 182, 'Bão hoà', 'Saturated', { size: 23, weight: 700, fill: '#b91c1c' }),
    220
  );

  /* 3. Why chain 2: Salt heap + water beaker -> solution beaker on scale (0.9 g + 99.1 g = 100 g -> 0.9%, the label of saline) */
  var picMass = card(
    /* Salt heap */
    '<path d="M22,94 Q68,36 114,94 Z" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>' +
    T(68, 122, '0,9 g', '0.9 g', { size: 23, weight: 800, fill: '#b45309' }) +
    T(68, 172, 'muối', 'salt', { size: 23, weight: 700, fill: '#b45309' }) +
    '<text x="136" y="78" text-anchor="middle" fill="#334155" font-size="26" font-weight="800">+</text>' +
    /* Water beaker */
    '<path d="M162,48 H234 L228,94 H168 Z" fill="#e0f2fe"/>' +
    '<path d="M158,34 L168,94 H228 L238,34" fill="none" stroke="#0284c7" stroke-width="2.5" stroke-linejoin="round"/>' +
    T(198, 122, '99,1 g', '99.1 g', { size: 23, weight: 800, fill: '#0369a1' }) +
    T(198, 172, 'nước', 'water', { size: 23, weight: 700, fill: '#0369a1' }) +
    '<text x="262" y="78" text-anchor="middle" fill="#334155" font-size="26" font-weight="800">=</text>' +
    /* Solution beaker */
    '<path d="M290,44 H370 L364,94 H296 Z" fill="#dcfce7"/>' +
    '<path d="M286,30 L296,94 H364 L374,30" fill="none" stroke="#15803d" stroke-width="2.5" stroke-linejoin="round"/>' +
    '<text x="330" y="122" text-anchor="middle" fill="#15803d" font-size="23" font-weight="800">100 g</text>' +
    T(318, 172, 'dung dịch', 'solution', { size: 23, weight: 700, fill: '#15803d' }) +
    /* Formula strip */
    strip(206, '(0,9 / 100) × 100% = 0,9%', '(0.9 / 100) × 100% = 0.9%'),
    288
  );

  /* 3b. Saturated: particles leave the crystal and come back equally fast */
  var picDyn = card(
    glass(30, 24, 150, 170, 0.85) + dots([[60, 74], [104, 62], [150, 78], [60, 122], [150, 126]], 'solute', 7, '#0369a1') +
    '<rect class="crystal" x="70" y="156" width="70" height="34" rx="4" fill="#f59e0b" stroke="#b45309" stroke-width="2"/>' +
    '<path class="out" d="M90,150 V96 m-9,12 l9,-12 l9,12" fill="none" stroke="#b91c1c" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path class="back" d="M120,96 V150 m-9,-12 l9,12 l9,-12" fill="none" stroke="#1d4ed8" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' +
    L(292, 54, 'Hạt tan ra', 'Leaving', '#b91c1c') + L(292, 106, 'nhanh bằng', 'as fast as', '#334155') + L(292, 158, 'hạt bám lại', 'coming back', '#1d4ed8'), 216);

  /* 3c. Solubility of potassium nitrate at 20 °C */
  var picS = card(
    '<path d="M36,110 Q92,30 148,110 Z" fill="#f1f5f9" stroke="#475569" stroke-width="3"/>' +
    '<text x="92" y="144" text-anchor="middle" fill="#1e293b" font-size="23" font-weight="800">32 g</text>' +
    '<path d="M172,76 H222 m-12,-9 l12,9 l-12,9" fill="none" stroke="#64748b" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
    glass(250, 26, 110, 86, 0.75) + L(305, 144, '100 g nước', '100 g water', '#0369a1') +
    strip(182, '20 °C: vừa bão hoà', '20 °C: just saturated'), 264);

  /* 3d. The same 100 g of water, 32 g at 20 °C and 85 g at 50 °C: bar height 1.6 px per gram */
  function bar(x, g, fill) { return '<rect class="most" data-g="' + g + '" x="' + x + '" y="' + (190 - 1.6 * g) + '" width="70" height="' + (1.6 * g) + '" fill="' + fill + '"/>'; }
  var picHot = card(
    '<path d="M40,190 H360" stroke="#334155" stroke-width="3"/>' + bar(80, 32, '#38bdf8') + bar(250, 85, '#f97316') +
    '<text x="115" y="124" text-anchor="middle" fill="#0369a1" font-size="23" font-weight="800">32 g</text><text x="285" y="40" text-anchor="middle" fill="#c2410c" font-size="23" font-weight="800">85 g</text>' +
    '<text x="115" y="222" text-anchor="middle" fill="#0369a1" font-size="23" font-weight="700">20 °C</text><text x="285" y="222" text-anchor="middle" fill="#c2410c" font-size="23" font-weight="700">50 °C</text>', 240);

  /* 3e. Gas: bubbles on the wall of a glass that warms up; a piston that pushes gas into water */
  var picGas = card(
    glass(36, 30, 120, 140, 0.85) + '<g fill="#fff" stroke="#0284c7" stroke-width="2.5"><circle cx="47" cy="80" r="6"/><circle cx="47" cy="112" r="6"/><circle cx="47" cy="146" r="6"/><circle cx="145" cy="92" r="6"/><circle cx="145" cy="130" r="6"/><circle cx="92" cy="104" r="6"/><circle cx="112" cy="68" r="6"/></g>' +
    L(96, 206, 'Để ấm dần', 'Warming up', '#c2410c') +
    glass(240, 30, 120, 140, 0.5) + '<rect x="243" y="66" width="114" height="12" fill="#475569"/>' +
    '<path d="M300,16 V60 m-10,-12 l10,12 l10,-12" fill="none" stroke="#b91c1c" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>' +
    dots([[262, 90], [300, 92], [338, 88]], 'gas', 5, '#7c3aed') + dots([[258, 114], [280, 134], [300, 118], [322, 142], [342, 120], [262, 154], [302, 154]], 'gas', 5, '#7c3aed') +
    L(300, 206, 'Ép khí', 'Pressing gas', '#b91c1c'), 242);

  /* 4. Summary map: 3 formulas S, C%, C_M */
  var picSummary = card(
    '<rect x="10" y="10" width="380" height="68" rx="12" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>' +
    T(200, 38, 'Độ tan S: g / 100 g nước', 'Solubility S: g / 100 g water', { size: 23, weight: 800, fill: '#b45309' }) +
    '<rect x="10" y="88" width="380" height="68" rx="12" fill="#f0fdf4" stroke="#15803d" stroke-width="2"/>' +
    T(200, 116, 'C% = chất tan / dung dịch', 'C% = solute / solution', { size: 23, weight: 800, fill: '#15803d' }) +
    '<rect x="10" y="166" width="380" height="68" rx="12" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2"/>' +
    T(200, 194, 'Nồng độ mol = n / V (lít)', 'Molarity = n / V (litres)', { size: 23, weight: 800, fill: '#6d28d9' }),
    244
  );

  /* 5. Connect figure for c8so-p1: glucose on scale -> volumetric flask (does NOT print the answer 1.5 M) */
  function flask(cx) {
    return '<rect x="' + (cx - 12) + '" y="20" width="24" height="42" rx="4" fill="#fff" stroke="#0284c7" stroke-width="2.5"/>' +
      '<path d="M' + (cx - 12) + ',62 L' + (cx - 44) + ',128 Q' + (cx - 48) + ',138 ' + (cx - 36) + ',138 H' + (cx + 36) + ' Q' + (cx + 48) + ',138 ' + (cx + 44) + ',128 L' + (cx + 12) + ',62 Z" fill="#bae6fd" stroke="#0284c7" stroke-width="2.5"/>' +
      '<line x1="' + (cx - 18) + '" y1="42" x2="' + (cx + 18) + '" y2="42" stroke="#dc2626" stroke-width="2.5"/>';
  }
  var ARROW = '<path d="M168,96 H222 M210,88 L222,96 L210,104" fill="none" stroke="#64748b" stroke-width="3.5" stroke-linecap="round"/>';
  var picConnect = card(
    /* Left: glucose heap on scale (54 g) */
    '<path d="M44,98 Q92,46 140,98 Z" fill="#fef3c7" stroke="#b45309" stroke-width="2.5"/>' +
    '<rect x="36" y="100" width="112" height="38" rx="6" fill="#1e293b"/>' +
    '<text x="92" y="127" text-anchor="middle" fill="#4ade80" font-size="23" font-weight="800">54 g</text>' +
    '<text x="92" y="168" text-anchor="middle" fill="#6d28d9" font-size="23" font-weight="700">M = 180</text>' +
    '<text x="92" y="222" text-anchor="middle" fill="#334155" font-size="23" font-weight="800">n = ?</text>' +
    ARROW +
    /* Right: volumetric flask (0.2 L) */
    flask(300) +
    T(300, 168, '0,2 L', '0.2 L', { size: 23, weight: 700, fill: '#0369a1' }) +
    T(300, 222, 'Nồng độ = ?', 'Molarity = ?', { size: 23, weight: 800, fill: '#0f766e' }),
    258
  );

  /* 6. Key point 3: the same two steps without any number, so the data of c8so-p1 is not seen before the question */
  var picMolar = card(
    '<path d="M44,98 Q92,46 140,98 Z" fill="#fef3c7" stroke="#b45309" stroke-width="2.5"/>' +
    '<text x="92" y="136" text-anchor="middle" fill="#334155" font-size="23" font-weight="800">n = m / M</text>' +
    ARROW +
    flask(300) +
    T(300, 168, 'V (lít)', 'V (litres)', { size: 23, weight: 700, fill: '#0369a1' }) +
    '<rect x="30" y="206" width="340" height="68" rx="12" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2"/>' +
    T(200, 234, 'Nồng độ mol = n / V', 'Molarity = n / V', { size: 23, weight: 800, fill: '#6d28d9' }),
    286
  );

  /* 7. Molar concentration: 0.5 mol in 2 L of solution */
  var picCm = card(
    flask(110) + '<text x="110" y="168" text-anchor="middle" fill="#0369a1" font-size="23" font-weight="700">2 L</text>' +
    dots([[84, 112], [104, 96], [116, 120], [138, 112]], 'solute', 6, '#6d28d9') +
    L(292, 62, 'Chất tan', 'Solute', '#6d28d9') + L(292, 114, '0,5 mol', '0.5 mol', '#6d28d9') +
    strip(188, '0,5 mol / 2 L = 0,25 M', '0.5 mol / 2 L = 0.25 M'), 270);

  root.KL.registerLesson({
    id: 'c8-solutions',
    version: 3,
    minutes: 30,
    summary: {
      vi: 'Vì sao nhãn nước muối sinh lí ghi 0,9%, và khuấy mãi thì muối có tan hết trong một cốc nước nhỏ không?',
      en: 'Why does a saline label say 0.9%, and can salt keep dissolving forever in one small glass of water?'
    },
    terms: [
      { vi: 'dung dịch', en: 'solution' },
      { vi: 'độ tan (S)', en: 'solubility (S)' },
      { vi: 'nồng độ phần trăm (C%)', en: 'mass percent concentration (C%)' },
      { vi: 'nồng độ mol (C_M)', en: 'molar concentration (C_M)' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'KHOA HỌC TỰ NHIÊN - KẾT NỐI TRI THỨC', verified: '2026-12-17', title: { vi: 'Dung dịch, độ tan và nồng độ', en: 'Solutions, solubility and concentration' }, url: 'https://www.youtube.com/watch?v=wZMB0scCcY0' },
      { kind: 'video', lang: 'vi', source: 'CÔ HIẾU (SINH HỌC - HÓA HỌC - KHOA HỌC TỰ NHIÊN)', verified: '2026-12-17', title: { vi: 'Tính nồng độ phần trăm và nồng độ mol', en: 'Percent and molar concentration' }, url: 'https://www.youtube.com/watch?v=S5vgT5Mzg2o' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Bài giảng dung dịch và nồng độ', en: 'Lesson on solutions and concentration' }, url: 'https://www.youtube.com/watch?v=HFvjd0KzOGI' },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Dung dịch bão hoà và độ tan là gì', en: 'Saturated vs unsaturated solutions explained' },
        url: 'https://www.youtube.com/results?search_query=saturated+unsaturated+solutions+solubility+middle+school+chemistry'
      },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Cách tính nồng độ mol của dung dịch', en: 'Molarity concentration calculations chemistry' },
        url: 'https://www.youtube.com/results?search_query=molarity+concentration+calculations+chemistry+basics'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Một cốc có 100 g nước ở 20 °C. Con thả đường vào, khuấy tan hết rồi lại thả thêm. Đến một lúc, đường nằm lại ở đáy, khuấy mãi cũng không tan nữa.',
          en: 'A glass holds 100 g of water at 20 °C. You add sugar, stir until it is gone, then add more. At some point sugar stays at the bottom however long you stir.'
        },
        prompt: {
          vi: 'Con đoán xem, 100 g nước ấy hoà tan được nhiều nhất chừng bao nhiêu đường?',
          en: 'Take a guess: about how much sugar can that 100 g of water dissolve at most?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'Cốc có 100 g nước, bên cạnh là một đống đường chưa biết bao nhiêu gam.',
            en: 'A glass with 100 g of water; next to it a heap of sugar of unknown mass.'
          }
        },
        options: [
          { text: { vi: 'Khoảng 200 g, nặng gấp đôi nước', en: 'About 200 g, twice as heavy as the water' } },
          { text: { vi: 'Khoảng 100 g, nặng bằng nước', en: 'About 100 g, as heavy as the water' } },
          { text: { vi: 'Khoảng 10 g, chừng hai thìa nhỏ', en: 'About 10 g, some two teaspoons' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Khoảng 204 g, nhiều hơn hầu hết mọi người nghĩ. Mỗi chất có một mức tan nhiều nhất của riêng nó. Nhưng nhìn một cốc nước trong, làm sao biết nó đặc hay loãng? Số 0,9% trên nhãn nước muối sinh lí trả lời câu đó.',
          en: 'About 204 g, more than most people think. Each substance has its own limit. But how do you know if a clear liquid is strong or weak? The 0.9% on a saline label answers that.'
        }
      },
      explore: {
        intro: {
          vi: 'Có ba trò. **Đặc hay loãng**: so hai cốc. **Tan hết không**: đoán xem đáy cốc còn gì. **So với 1 M**: đoán nồng độ mol. Con chọn một câu, đoán, rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu tiên.',
          en: 'There are three games. **Strong or weak**: compare two cups. **All dissolved?**: guess what is left at the bottom. **Against 1 M**: guess the molarity. Pick a case, guess, then see the result. Only the first guess of each case counts.'
        },
        widget: 'c8-solutions/mix-lab',
        tasks: [
          { id: 't-percent', text: { vi: 'Đặc hay loãng: đoán đúng ngay lần đầu 4 câu.', en: 'Strong or weak: get 4 cases right on the first guess.' }, auto: true },
          { id: 't-saturated', text: { vi: 'Tan hết không: đoán đúng ngay lần đầu 4 câu.', en: 'All dissolved?: get 4 cases right on the first guess.' }, auto: true },
          { id: 't-molar', text: { vi: 'So với 1 M: đoán đúng ngay lần đầu 4 câu.', en: 'Against 1 M: get 4 cases right on the first guess.' }, auto: true }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              {
                text: { vi: 'Dung dịch là hỗn hợp đồng nhất của chất tan và dung môi. Nước muối chỗ nào trong cốc cũng mặn như nhau.', en: 'A solution is a homogeneous mixture of solute and solvent. Salt water from the top or the bottom is equally salty.' },
                alt: { vi: 'Cốc nước muối. Hai kính phóng to, một ở trên, một ở dưới, đều có 3 hạt muối.', en: 'A glass of salt water. Two magnified drops, one from the top and one from the bottom, each hold 3 salt particles.' },
                svg: picEven
              },
              {
                text: { vi: 'C% = (m_ct / m_dd) × 100%, m_ct: chất tan, m_dd: cả dung dịch. Nhãn 0,9%: 100 g dung dịch có 0,9 g muối.', en: 'C% = (m_solute / m_sol) × 100%, m_sol: whole solution. A 0.9% label: 100 g of solution has 0.9 g of salt.' },
                alt: { vi: 'Đống 0,9 g muối cộng cốc 99,1 g nước bằng 100 g dung dịch, nên C% là 0,9%.', en: 'A 0.9 g salt heap plus 99.1 g of water makes 100 g of solution, so C% is 0.9%.' },
                svg: picMass
              },
              {
                text: { vi: 'C_M = n / V, với V là số lít dung dịch. Phòng thí nghiệm hay dùng, vì chất phản ứng theo số hạt.', en: 'C_M = n / V, with V in litres of solution. Substances react by number of particles, so laboratories often use C_M.' },
                alt: { vi: 'Bình có 2 L dung dịch chứa 0,5 mol chất tan, nồng độ 0,25 M.', en: 'A flask with 2 L of solution holding 0.5 mol of solute; the molarity is 0.25 M.' },
                svg: picCm
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              vi: '**An toàn:** Acid, muối đồng chỉ thầy cô pha. Nước muối tự pha không vô trùng, không dùng rửa mũi, nhỏ mắt hay truyền.',
              en: '**Safety:** Only teachers handle acids or copper salts. Homemade salt water is not sterile: never use it for nasal rinses, eye drops or IV.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'c8so-chk1',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Hoà tan hoàn toàn 20 g đường vào 80 g nước. Nồng độ phần trăm C% của dung dịch đường thu được là bao nhiêu?',
                en: 'Dissolving 20 g of sugar completely in 80 g of water gives what mass percent concentration C%?'
              },
              explain: {
                vi: 'Khối lượng dung dịch là m_dd = 20 + 80 = 100 g, nên C% = (20 / 100) × 100% = 20%.',
                en: 'Solution mass is m_sol = 20 + 80 = 100 g, so C% = (20 / 100) × 100% = 20%.'
              },
              options: [
                {
                  text: { vi: '20%', en: '20%' },
                  feedback: { vi: 'Cả dung dịch m_dd = 20 + 80 = 100 g nên C% = 20%.', en: 'The whole solution m_sol = 20 + 80 = 100 g, so C% = 20%.' },
                  correct: true
                },
                {
                  text: { vi: '25%', en: '25%' },
                  feedback: { vi: 'Con đã chia cho 80 g nước. C% phải chia cho khối lượng cả dung dịch: 20 + 80 = 100 g.', en: 'You divided by the 80 g of water. C% divides by the mass of the whole solution: 20 + 80 = 100 g.' }
                },
                {
                  text: { vi: '80%', en: '80%' },
                  feedback: { vi: 'C% tính theo khối lượng chất tan (đường 20 g), không phải dung môi.', en: 'C% uses the mass of solute (20 g sugar), not solvent.' }
                }
              ]
            }
          },
          {
            type: 'chain',
            items: [
              {
                text: { vi: 'Dung dịch bão hoà không nhận thêm chất tan đó nữa. Cứ bao nhiêu hạt tan ra thì bấy nhiêu hạt bám lại.', en: 'A saturated solution takes no more of that solute. For every particle that dissolves, another one settles back.' },
                alt: { vi: 'Tinh thể ở đáy cốc: mũi tên hạt tan ra và mũi tên hạt bám lại dài bằng nhau.', en: 'A crystal at the bottom: the arrow of leaving particles and the arrow of returning ones are equally long.' },
                svg: picDyn
              },
              {
                text: { vi: 'Độ tan S = (m_ct / m_nước) × 100, tính lúc vừa bão hoà. Ở 20 °C, S của potassium nitrate khoảng 32 g.', en: 'Solubility S = (m_solute / m_water) × 100, when just saturated. Potassium nitrate at 20 °C: S is about 32 g/100 g water.' },
                alt: { vi: 'Cho 32 g potassium nitrate vào 100 g nước ở 20 °C thì dung dịch vừa bão hoà.', en: 'Adding 32 g of potassium nitrate to 100 g of water at 20 °C gives a just saturated solution.' },
                svg: picS
              },
              {
                text: { vi: 'Nước nóng hoà tan đa số chất rắn nhiều hơn. Để nguội, phần thừa kết tinh lại. Nhờ vậy làm sạch được hoá chất.', en: 'Hot water dissolves more of most solids. On cooling, the extra crystallises. Chemicals are purified this way.' },
                alt: { vi: 'Hai cột: 100 g nước hoà tan 32 g potassium nitrate ở 20 °C, 85 g ở 50 °C.', en: 'Two bars: 100 g of water dissolves 32 g of potassium nitrate at 20 °C and 85 g at 50 °C.' },
                svg: picHot
              },
              {
                text: { vi: 'Chất khí thì khác. Cốc nước lạnh ấm dần, bọt khí bám thành cốc. Ép khí mạnh hơn thì khí tan nhiều hơn.', en: 'Gases differ. As cold tap water warms, gas bubbles appear on the glass. Pressing a gas harder makes more of it dissolve.' },
                alt: { vi: 'Cốc nước để ấm dần có bọt khí bám thành. Bên cạnh, pít-tông ép khí vào nước, nhiều hạt khí tan.', en: 'A warming glass of water with bubbles on its wall. Next to it a piston presses gas onto water and many gas particles dissolve.' },
                svg: picGas
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: {
              vi: '**“Cứ khuấy mạnh và lâu thì muối tan mãi.”** Sai. Khuấy chỉ giúp tan nhanh hơn. Đã bão hoà thì muối dư vẫn lắng ở đáy.',
              en: '**“Stir hard and long enough and salt keeps dissolving.”** Wrong. Stirring only speeds it up. Once saturated, extra salt stays at the bottom.'
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: picSummary,
          alt: {
            vi: 'Sơ đồ tổng kết ba công thức: độ tan S (g/100 g nước ở nhiệt độ xác định), nồng độ phần trăm C% = chất tan / dung dịch (theo khối lượng), nồng độ mol = n / V (lít).',
            en: 'Summary map of three formulas: solubility S (g/100 g water at a given temperature), C% = solute / solution (by mass), molarity = n / V (litres).'
          }
        },
        keyPoints: [
          { text: { vi: 'Độ tan S gắn với một nhiệt độ; đạt S là bão hoà.', en: 'Solubility S depends on temperature; reaching S means saturated.' }, svg: picSat, alt: { vi: 'Cốc chưa bão hoà và cốc bão hoà có tinh thể lắng đáy.', en: 'Unsaturated beaker vs saturated beaker with settled crystals.' } },
          { text: { vi: 'Tính C% nhớ cộng đủ: m_dd = m_ct + m_nước.', en: 'For C%, always use m_sol = m_solute + m_water.' }, svg: picMass, alt: { vi: '0,9 g muối cộng 99,1 g nước bằng 100 g dung dịch.', en: '0.9 g of salt plus 99.1 g of water makes 100 g of solution.' } },
          { text: { vi: 'Nồng độ mol C_M = n / V, luôn đổi V sang lít.', en: 'Molarity C_M = n / V always uses litres (L).' }, svg: picMolar, alt: { vi: 'Từ đống chất tan tính n = m / M, rồi pha vào bình V lít để có nồng độ mol n / V.', en: 'From the heap of solute find n = m / M, then a flask of V litres gives the molarity n / V.' } }
        ],
        links: [
          {
            lesson: 'c8-mole',
            note: {
              vi: 'Ở bài Mol con đã học đổi khối lượng ra số mol n = m / M. Khi hoà tan chất đó vào nước, chia số mol n cho thể tích dung dịch V (lít) sẽ ra ngay nồng độ mol C_M.',
              en: 'From the Mole lesson you learned n = m / M. Dividing those moles n by the solution volume V (in litres) gives molarity C_M.'
            }
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'c8so-p1',
            type: 'mcq',
            kind: 'connect',
            prompt: {
              vi: 'Nối với bài Mol (n = m / M): hoà tan hoàn toàn 54 g đường glucose C₆H₁₂O₆ (M = 180 g/mol) vào nước thu được 0,2 L dung dịch. Nồng độ mol C_M là bao nhiêu?',
              en: 'Connecting to Moles (n = m / M): dissolving 54 g of glucose, C₆H₁₂O₆ (M = 180 g/mol), in water to make 0.2 L of solution gives what molarity C_M?'
            },
            figure: {
              svg: picConnect,
              alt: {
                vi: 'Hai bước: 54 g glucose (180 g/mol) trên cân để tìm số mol n, rồi bình 0,2 L để tìm nồng độ mol.',
                en: 'Two steps: 54 g of glucose (180 g/mol) on a scale to find the moles n, then a 0.2 L flask to find the molarity.'
              }
            },
            explain: {
              vi: 'Bước 1: n = 54 / 180 = 0,3 mol. Bước 2: C_M = n / V = 0,3 / 0,2 = 1,5 mol/L (1,5 M).',
              en: 'Step 1: n = 54 / 180 = 0.3 mol. Step 2: C_M = n / V = 0.3 / 0.2 = 1.5 mol/L (1.5 M).'
            },
            options: [
              {
                text: { vi: '1,5 M', en: '1.5 M' },
                feedback: { vi: 'n = 54 / 180 = 0,3 mol, chia cho 0,2 L ra 1,5 mol/L.', en: 'n = 54 / 180 = 0.3 mol, divided by 0.2 L gives 1.5 mol/L.' },
                correct: true
              },
              {
                text: { vi: '0,06 M', en: '0.06 M' },
                feedback: { vi: 'C_M = n / V (chia cho thể tích), không phải nhân với thể tích.', en: 'Molarity is n divided by V, not multiplied by V.' }
              },
              {
                text: { vi: '270 M', en: '270 M' },
                feedback: { vi: 'Con quên đổi gam sang mol trước: phải chia 54 cho M = 180 để lấy n = 0,3 mol.', en: 'Convert grams to moles first: n = 54 / 180 = 0.3 mol.' }
              }
            ]
          },
          {
            id: 'c8so-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Ở 20 °C, 100 g nước hoà tan tối đa 36 g muối. Lan cho 25 g muối vào 50 g nước, nói: "25 nhỏ hơn 36 nên tan hết." Lan sai ở đâu?',
              en: 'At 20 °C, 100 g of water dissolves at most 36 g of salt. Lan puts 25 g into 50 g of water: "25 is less than 36, so it all dissolves." Where is Lan wrong?'
            },
            explain: {
              vi: 'Độ tan tính cho 100 g nước. Với 50 g nước ở 20 °C, lượng muối tan nhiều nhất là 36 / 2 = 18 g, nhỏ hơn 25 g.',
              en: 'Solubility is given per 100 g of water. For 50 g of water at 20 °C the most that dissolves is 36 / 2 = 18 g, less than 25 g.'
            },
            options: [
              {
                text: { vi: '36 g ứng với 100 g nước, không phải 50 g', en: 'The 36 g is for 100 g of water, not 50 g' },
                feedback: { vi: '50 g nước chỉ hoà tan được 18 g, nên còn 7 g muối nằm ở đáy.', en: '50 g of water dissolves only 18 g, so 7 g of salt stays at the bottom.' },
                correct: true
              },
              {
                text: { vi: 'Phải khuấy thật mạnh thì 25 g mới tan hết', en: 'She must stir hard to dissolve all 25 g' },
                feedback: { vi: 'Khuấy chỉ làm tan nhanh hơn, không làm nước chứa được nhiều muối hơn.', en: 'Stirring only makes it faster. It does not let the water hold more salt.' }
              },
              {
                text: { vi: 'Phải so 25 g với 36% khối lượng dung dịch', en: 'She must compare 25 g with 36% of the solution' },
                feedback: { vi: '36 g tính theo 100 g nước, không phải phần trăm của dung dịch.', en: 'The 36 g is per 100 g of water, not a percentage of the solution.' }
              }
            ]
          },
          {
            id: 'c8so-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Trưa hè, nước ao ấm lên, cá thường ngoi lên gần mặt nước. Một nguyên nhân liên quan đến độ tan là gì?',
              en: 'On a hot summer afternoon the pond warms up and fish often come near the surface. What is one reason linked to solubility?'
            },
            explain: {
              vi: 'Độ tan của khí oxygen giảm khi nước ấm lên. Đây chỉ là một nguyên nhân: tảo hoặc chất thải cũng có thể làm nước thiếu oxygen.',
              en: 'Oxygen dissolves less as water warms. This is only one cause: algae or waste can also leave the water short of oxygen.'
            },
            options: [
              {
                text: { vi: 'Nước ấm hoà tan được ít khí oxygen hơn', en: 'Warm water holds less dissolved oxygen' },
                feedback: { vi: 'Nước càng ấm, khí oxygen tan càng ít, nên cá có thể thiếu oxygen.', en: 'The warmer the water, the less oxygen dissolves, so fish may run short of it.' },
                correct: true
              },
              {
                text: { vi: 'Nước ấm hoà tan được nhiều khí oxygen hơn', en: 'Warm water holds more dissolved oxygen' },
                feedback: { vi: 'Nhiều chất rắn tan tốt hơn khi nóng, nhưng chất khí thì ngược lại.', en: 'Many solids dissolve better when hot, but gases do the opposite.' }
              },
              {
                text: { vi: 'Độ tan khí không phụ thuộc nhiệt độ', en: 'Temperature does not change gas solubility' },
                feedback: { vi: 'Có phụ thuộc: đun nước, con thấy bọt khí nhỏ thoát ra trước khi nước sôi.', en: 'It does: heat water and small gas bubbles leave it well before it boils.' }
              }
            ]
          },
          {
            id: 'c8so-p4',
            type: 'mcq',
            kind: 'compute',
            prompt: {
              vi: 'Hoà tan 0,2 mol chất tan vào nước thu được 250 mL dung dịch. Nồng độ mol C_M của dung dịch là bao nhiêu?',
              en: 'Dissolving 0.2 mol of solute in water to make 250 mL of solution gives what molarity C_M?'
            },
            explain: {
              vi: 'Đổi đơn vị: 250 mL = 0,25 L. Khi đó C_M = n / V = 0,2 / 0,25 = 0,8 mol/L (0,8 M).',
              en: 'Convert volume: 250 mL = 0.25 L. Then C_M = n / V = 0.2 / 0.25 = 0.8 mol/L (0.8 M).'
            },
            options: [
              {
                text: { vi: '0,8 M', en: '0.8 M' },
                feedback: { vi: '250 mL = 0,25 L và 0,2 / 0,25 = 0,8 M.', en: '250 mL = 0.25 L and 0.2 / 0.25 = 0.8 M.' },
                correct: true
              },
              {
                text: { vi: '0,0008 M', en: '0.0008 M' },
                feedback: { vi: 'Con quên đổi 250 mL sang lít (0,25 L) trước khi chia.', en: 'You forgot to convert 250 mL into litres (0.25 L) first.' }
              },
              {
                text: { vi: '0,05 M', en: '0.05 M' },
                feedback: { vi: 'Nồng độ mol là n chia V chứ không phải n nhân V.', en: 'Molarity is n divided by V, not multiplied by V.' }
              }
            ]
          }
        ]
      },
      apply: {
        intro: {
          vi: 'Áp dụng công thức độ tan và nồng độ để pha loãng dung dịch, giải thích nước ngọt có gas và nhận biết dung dịch bão hoà.',
          en: 'Apply solubility and concentration formulas to diluting a solution, fizzy drinks, and identifying saturation.'
        },
        questions: [
          {
            id: 'c8so-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Con có 140 g nước đường 15% và muốn pha loãng còn 12%. Cần thêm bao nhiêu gam nước?',
              en: 'You have 140 g of 15% sugar water and want to dilute it to 12%. How many grams of water must you add?'
            },
            explain: {
              vi: 'Pha loãng thì lượng đường không đổi: 140 × 15% = 21 g. Dung dịch 12% chứa 21 g đường phải nặng 175 g, tức là thêm 35 g nước.',
              en: 'Diluting does not change the sugar: 140 × 15% = 21 g. A 12% solution with 21 g of sugar must weigh 175 g, so add 35 g of water.'
            },
            options: [
              {
                text: { vi: '35 g', en: '35 g' },
                feedback: { vi: 'Đường vẫn là 21 g. 21 / 0,12 = 175 g dung dịch, nên thêm 175 − 140 = 35 g nước.', en: 'The sugar stays 21 g. 21 / 0.12 = 175 g of solution, so add 175 − 140 = 35 g of water.' },
                correct: true
              },
              {
                text: { vi: '175 g', en: '175 g' },
                feedback: { vi: '175 g là khối lượng cả dung dịch sau khi pha. Thêm 175 g nước thì chỉ còn khoảng 6,7%.', en: '175 g is the mass of the whole final solution. Adding 175 g of water leaves only about 6.7%.' }
              },
              {
                text: { vi: '21 g', en: '21 g' },
                feedback: { vi: '21 g là lượng đường trong dung dịch. Thêm 21 g nước thì vẫn còn khoảng 13%.', en: '21 g is the mass of sugar in the solution. Adding 21 g of water still leaves about 13%.' }
              }
            ]
          },
          {
            id: 'c8so-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Chai nước ngọt có gas để ở 5 °C. Vừa mở nắp, nước vẫn ở 5 °C mà bọt CO₂ đã sủi lên. Điều gì làm bọt thoát ra?',
              en: 'A bottle of fizzy drink is kept at 5 °C. Right after opening, the drink is still at 5 °C, yet CO₂ bubbles rush up. What makes them come out?'
            },
            explain: {
              vi: 'Độ tan của chất khí phụ thuộc cả nhiệt độ và áp suất. Ở đây nhiệt độ giữ nguyên, chỉ áp suất giảm.',
              en: 'How much gas dissolves depends on both temperature and pressure. Here the temperature stays the same and only the pressure falls.'
            },
            options: [
              {
                text: { vi: 'Áp suất trong chai giảm đột ngột', en: 'The pressure in the bottle drops' },
                feedback: { vi: 'Mở nắp thì áp suất giảm, CO₂ tan được ít hơn nên phần thừa thoát ra thành bọt.', en: 'Opening it lowers the pressure, so less CO₂ stays dissolved and the extra leaves as bubbles.' },
                correct: true
              },
              {
                text: { vi: 'Nhiệt độ của nước ngọt tăng lên', en: 'The temperature of the drink rises' },
                feedback: { vi: 'Đề cho biết nước vẫn ở 5 °C, nên nhiệt độ chưa đổi.', en: 'The question says the drink is still at 5 °C, so the temperature has not changed.' }
              },
              {
                text: { vi: 'Một phản ứng mới sinh ra khí CO₂', en: 'A new reaction makes the CO₂ gas' },
                feedback: { vi: 'CO₂ đã được nén và hoà tan từ nhà máy, không phải mới sinh ra khi mở nắp.', en: 'The CO₂ was pressed in and dissolved at the factory. It is not newly made on opening.' }
              }
            ]
          },
          {
            id: 'c8so-a3',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Làm thế nào để biết một cốc nước muối ở nhiệt độ phòng đã bão hoà hay chưa? Nếu còn muối ở đáy, làm cách nào cho tan hết mà không đun nóng?',
              en: 'How can you tell whether a glass of salt water at room temperature is saturated? If salt is left at the bottom, how can you dissolve it all without heating?'
            },
            explain: {
              vi: 'Phép thử là thêm muối ở cùng nhiệt độ. Độ tan tính cho 100 g nước, nên thêm nước thì tổng lượng muối tan được tăng theo. Nước muối này chỉ để quan sát, không dùng rửa mũi hay nhỏ mắt.',
              en: 'The test is to add salt at the same temperature. Solubility is per 100 g of water, so more water dissolves more salt in total. This salt water is only for observing, never for the nose or eyes.'
            },
            model: {
              vi: 'Cho thêm một chút muối rồi khuấy. Nếu muối đó không tan thì dung dịch đã bão hoà. Muốn tan hết mà không đun, ta thêm nước, vì nhiều nước hơn thì hoà tan được nhiều muối hơn.',
              en: 'Add a little more salt and stir. If it does not dissolve, the solution is saturated. To dissolve it all without heating, add water: more water can dissolve more salt.'
            },
            points: [
              { vi: 'Thêm ít muối, khuấy ở cùng nhiệt độ và xem còn tan không', en: 'Adds a little salt, stirs at the same temperature and sees if it dissolves' },
              { vi: 'Thêm nước để hoà tan phần muối còn lại', en: 'Adds water to dissolve the salt that is left' }
            ]
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'c8so-r1',
            front: { vi: 'Dung dịch là gì? Phân biệt dung dịch chưa bão hoà và bão hoà.', en: 'What is a solution? Contrast unsaturated and saturated solutions.' },
            back: { vi: 'Là hỗn hợp đồng nhất của chất tan và dung môi. Bão hoà là không thể hoà tan thêm chất tan ở nhiệt độ đó.', en: 'A homogeneous mixture of solute and solvent. Saturated means no more solute can dissolve at that temperature.' }
          },
          {
            id: 'c8so-r2',
            front: { vi: 'Viết công thức tính độ tan S của một chất trong nước.', en: 'Write the formula for solubility S in water.' },
            back: { vi: 'Với dung dịch bão hoà ở một nhiệt độ xác định: S = (m_ct / m_nước) × 100 (đơn vị: g/100 g nước).', en: 'For a saturated solution at a given temperature: S = (m_solute / m_water) × 100 (unit: g/100 g water).' }
          },
          {
            id: 'c8so-r3',
            front: { vi: 'Viết công thức tính nồng độ phần trăm C% và cách tính m_dd.', en: 'Write the formula for mass percent C% and solution mass m_sol.' },
            back: { vi: 'C% = (m_ct / m_dd) × 100%, trong đó m_dd = m_ct + m_dung môi.', en: 'C% = (m_solute / m_sol) × 100%, where m_sol = m_solute + m_solvent.' }
          },
          {
            id: 'c8so-r4',
            front: { vi: 'Viết công thức tính nồng độ mol C_M và đơn vị của V.', en: 'Write the molarity formula C_M and the required unit for V.' },
            back: { vi: 'C_M = n_ct / V_dd (đơn vị mol/L hay M), với V_dd bắt buộc tính bằng lít (L).', en: 'C_M = n_solute / V_sol (unit mol/L or M), with V_sol always in litres (L).' }
          },
          {
            id: 'c8so-r5',
            front: { vi: 'Độ tan của chất khí trong nước thay đổi thế nào khi tăng nhiệt độ hoặc giảm áp suất?', en: 'How does gas solubility in water change when temperature rises or pressure drops?' },
            back: { vi: 'Độ tan của hầu hết chất khí đều giảm khi nhiệt độ tăng hoặc áp suất giảm.', en: 'Solubility of most gases decreases when temperature increases or pressure decreases.' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
