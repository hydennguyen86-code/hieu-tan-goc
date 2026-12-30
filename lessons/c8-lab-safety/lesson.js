/* Lesson: c8-lab-safety — Sử dụng một số hoá chất, thiết bị cơ bản trong phòng thí nghiệm (KHTN 8 KNTT · Bài 1). */
/* Bản 3 (26/12/2026): hình mở bài là cảnh rót, ba trò đoán trước, phần Vì sao tách từng ý. Nguồn, đọc ngày 26/12/2026:
 * - Nhãn, cách lấy hoá chất rắn và lỏng, không đổ lại lọ, kẹp ống nghiệm ở 1/3, ống hút nhỏ giọt, biến áp nguồn, thang đo, joulemeter,
 *   LED: SGK KHTN 8, tr. 6-10 (đối chiếu, không chép câu).
 * - Không dùng đồ thuỷ tinh nứt, buộc tóc, không ăn uống, không đổ hoá chất thừa về lọ: Manitoba Education, Science Safety, Appendix B,
 *   https://www.edu.gov.mb.ca/k12/docs/support/scisafe/appendixb.pdf ; rót nước vào acid thì nóng mạnh và bắn: Appendix F, cùng thư mục,
 *   và University of Illinois, Mineral Acids, https://www.drs.illinois.edu/Page/SafetyLibrary/MineralAcids
 * - Chất tẩy rửa, thông cống có thể mang kí hiệu ăn mòn; dầu đèn, acetone có kí hiệu dễ cháy: Swedish Chemicals Agency (KEMI), Labelling and hazard symbols,
 *   https://kemi.se/en/chemicals-in-our-everyday-lives/advice-on-chemicals-in-your-home/labelling-and-hazard-symbols
 * - Hơ đều để chất lỏng không sôi bùng và thuỷ tinh không nứt, miệng ống không hướng vào ai: University of Wisconsin-Madison, Heating a Test Tube,
 *   https://www2.chem.wisc.edu/deptfiles/genchem/lab/labdocs/modules/bunsbur/burnheattube.htm
 * - Không đun đồ thuỷ tinh đã nứt, vết xước có thể lớn thành vết nứt: University of Vermont, Safe Handling of Glassware,
 *   https://www.uvm.edu/safety/safe-handling-glassware
 * - Thiết bị hỏng, dây sờn phải ngừng dùng tới khi sửa xong: University of Vermont, https://www.uvm.edu/safety/laboratory-equipment-safety
 * - Hơi chất lỏng dễ cháy lan tới nguồn lửa ở cách một quãng: University of Illinois, Flammable Liquids, https://drs.illinois.edu/SafetyLibrary/FlammableLiquids/
 * - Vạch trên cốc chỉ để ước lượng: Wikipedia, Beaker (laboratory equipment). HCl tinh khiết là chất khí ở nhiệt độ phòng: Wikipedia, Hydrogen chloride.
 * - Sơ cứu (giữ nguyên lời bản 2): MedlinePlus, Chemical burn or reaction, https://medlineplus.gov/ency/article/000059.htm
 *   (da và mắt: ít nhất 15 phút, không tự trung hoà). NHS, Acid and chemical burns, khuyên xả nước lâu hơn, khoảng 1 giờ,
 *   https://www.nhs.uk/conditions/acid-and-chemical-burns/
 * Các số đo trong trò chơi và trong hình đồng hồ là số giả sử. */
(function (root) {
  'use strict';
  var T = root.KL.svg.t;
  var card = root.KL.svg.card;

  /** GHS corrosion symbol, black: two tilted tubes, drops eating a metal bar (left) and a hand (right). Drawn around (0,0), about 60 wide. */
  function corrosive(cx, cy, k) {
    return '<g data-sign="corrosive" transform="translate(' + cx + ' ' + cy + ') scale(' + k + ')" fill="#0f172a">' +
      '<polygon points="-4,-31 -1,-24 -18,-15 -21,-22"/><polygon points="4,-31 1,-24 18,-15 21,-22"/>' +
      '<circle cx="-21" cy="-9" r="2.4"/><circle cx="-21" cy="-1" r="2.4"/><circle cx="21" cy="-9" r="2.4"/><circle cx="21" cy="-1" r="2.4"/>' +
      '<polygon data-part="bar" points="-35,6 -26,6 -23,11 -20,8 -17,11 -15,6 -6,6 -6,14 -35,14"/>' +
      '<path data-part="hand" d="M36 4 H26 L22 9 L18 5 L14 7 L3 7 V10 H13 L1 12 V15 H13 L3 18 V21 H14 L7 24 V27 H18 Q26 25 28 14 H36 Z"/></g>';
  }
  var picLabel = card([
    /* Bottle silhouette on the left */
    '<rect x="37" y="24" width="40" height="16" rx="4" fill="#475569"/>',
    '<rect x="43" y="40" width="28" height="16" fill="#e2e8f0" stroke="#475569" stroke-width="1.5"/>',
    '<rect x="14" y="56" width="86" height="184" rx="12" fill="#f8fafc" stroke="#475569" stroke-width="1.8"/>',

    /* Self-drawn label on bottle */
    '<rect x="20" y="72" width="74" height="152" rx="6" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>',
    '<rect x="20" y="72" width="74" height="34" rx="6" fill="#dbeafe"/>',
    '<text x="57" y="96" text-anchor="middle" font-size="23" font-weight="700" fill="#1e3a8a">HCl</text>',
    '<text x="57" y="132" text-anchor="middle" font-size="23" font-weight="700" fill="#0f172a">37%</text>',

    /* Red diamond with the corrosion symbol: concentrated HCl is corrosive */
    '<polygon data-hazard="corrosive" points="57,143 93,179 57,215 21,179" fill="#ffffff" stroke="#dc2626" stroke-width="3"/>',
    corrosive(57, 181, 0.64),

    /* 4 callouts on the right */
    '<line x1="100" y1="88" x2="122" y2="46" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="3 2"/>',
    '<rect x="122" y="12" width="266" height="64" rx="7" fill="#eff6ff" stroke="#2563eb"/>',
    T(255, 38, 'Tên, công thức, %', 'Name, formula, %', { size: 22, weight: 700, fill: '#1d4ed8' }),

    '<line x1="100" y1="124" x2="122" y2="118" stroke="#0f766e" stroke-width="1.5" stroke-dasharray="3 2"/>',
    '<rect x="122" y="84" width="266" height="64" rx="7" fill="#f0fdfa" stroke="#0f766e"/>',
    T(255, 110, 'Lượng, tinh khiết', 'Amount & purity', { size: 22, weight: 700, fill: '#115e59' }),

    '<line x1="100" y1="168" x2="122" y2="190" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="3 2"/>',
    '<rect x="122" y="156" width="266" height="64" rx="7" fill="#fef2f2" stroke="#dc2626"/>',
    T(255, 182, 'Kí hiệu cảnh báo', 'Hazard symbols', { size: 22, weight: 700, fill: '#b91c1c' }),

    '<line x1="100" y1="208" x2="122" y2="262" stroke="#475569" stroke-width="1.5" stroke-dasharray="3 2"/>',
    '<rect x="122" y="228" width="266" height="64" rx="7" fill="#f8fafc" stroke="#64748b"/>',
    T(255, 254, 'Bảo quản & hạn', 'Storage & expiry', { size: 22, weight: 700, fill: '#334155' })
  ].join(''), 306);

  var picHazards = card([
    /* 3 countable GHS pictograms: red diamond frame, white field, black symbol */
    '<rect x="8" y="8" width="384" height="108" rx="10" fill="#fff7ed" stroke="#ea580c" stroke-width="1.4"/>',
    '<polygon data-hazard="flammable" points="60,14 108,62 60,110 12,62" fill="#ffffff" stroke="#dc2626" stroke-width="4"/>',
    '<path data-sign="flame" d="M61 30 Q66 42 73 48 Q82 58 76 70 Q70 78 60 78 Q48 78 44 69 Q40 58 50 48 Q52 54 55 54 Q58 42 61 30 Z" fill="#0f172a"/><rect x="42" y="82" width="36" height="5" fill="#0f172a"/>',
    T(118, 56, 'Dễ cháy: để xa lửa', 'Flammable: no flames', { size: 22, weight: 700, fill: '#9a3412', anchor: 'start' }),

    '<rect x="8" y="124" width="384" height="108" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="1.4"/>',
    '<polygon data-hazard="corrosive" points="60,130 108,178 60,226 12,178" fill="#ffffff" stroke="#dc2626" stroke-width="4"/>',
    corrosive(60, 181, 0.88),
    T(118, 172, 'Ăn mòn: hỏng da', 'Corrosive: burns skin', { size: 22, weight: 700, fill: '#991b1b', anchor: 'start' }),

    '<rect x="8" y="240" width="384" height="108" rx="10" fill="#fefce8" stroke="#ca8a04" stroke-width="1.4"/>',
    '<polygon data-hazard="toxic" points="60,246 108,294 60,342 12,294" fill="#ffffff" stroke="#dc2626" stroke-width="4"/>',
    '<g data-sign="skull" transform="translate(60 294)"><path d="M-22 6 L22 24 M22 6 L-22 24" fill="none" stroke="#0f172a" stroke-width="5" stroke-linecap="round"/><path d="M0 -32 Q-16 -32 -17 -17 Q-17 -9 -10 -5 V5 H10 V-5 Q17 -9 17 -17 Q16 -32 0 -32 Z" fill="#0f172a"/><circle cx="-7" cy="-15" r="4.5" fill="#ffffff"/><circle cx="7" cy="-15" r="4.5" fill="#ffffff"/><path d="M0 -10 L-3 -5 H3 Z" fill="#ffffff"/></g>',
    T(116, 288, 'Độc: đừng nếm, ngửi', 'Toxic: no taste or sniff', { size: 22, weight: 700, fill: '#854d0e', anchor: 'start' })
  ].join(''), 356);

  var picBench = card([
    /* 2x2 grid of 4 core lab tools */
    '<rect x="8" y="12" width="182" height="132" rx="9" fill="#f8fafc" stroke="#cbd5e1"/>',
    '<g data-tool="test-tube">',
    '<rect x="93" y="20" width="20" height="58" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>',
    '<line x1="89" y1="20" x2="117" y2="20" stroke="#0284c7" stroke-width="2.2"/>',
    '<rect x="95" y="50" width="16" height="26" rx="8" fill="#7dd3fc"/>',
    '</g>',
    T(103, 104, 'Ống nghiệm', 'Test tube', { size: 22, weight: 700, fill: '#0369a1' }),

    '<rect x="195" y="12" width="201" height="132" rx="9" fill="#f8fafc" stroke="#cbd5e1"/>',
    '<g data-tool="beaker">',
    '<rect x="273" y="24" width="48" height="54" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>',
    '<line x1="269" y1="24" x2="325" y2="24" stroke="#d97706" stroke-width="2.2"/>',
    '<line x1="281" y1="40" x2="293" y2="40" stroke="#b45309" stroke-width="1.2"/>',
    '<line x1="281" y1="54" x2="293" y2="54" stroke="#b45309" stroke-width="1.2"/>',
    '<line x1="281" y1="68" x2="293" y2="68" stroke="#b45309" stroke-width="1.2"/>',
    '</g>',
    T(295.5, 104, 'Cốc thuỷ tinh', 'Beaker', { size: 22, weight: 700, fill: '#b45309' }),

    '<rect x="8" y="154" width="182" height="132" rx="9" fill="#f8fafc" stroke="#cbd5e1"/>',
    '<g data-tool="cylinder">',
    '<rect x="93" y="162" width="20" height="56" rx="2" fill="#dcfce7" stroke="#15803d" stroke-width="1.8"/>',
    '<rect x="83" y="216" width="40" height="6" rx="2" fill="#15803d"/>',
    '<line x1="97" y1="176" x2="109" y2="176" stroke="#166534" stroke-width="1.2"/>',
    '<line x1="97" y1="190" x2="109" y2="190" stroke="#166534" stroke-width="1.2"/>',
    '<line x1="97" y1="204" x2="109" y2="204" stroke="#166534" stroke-width="1.2"/>',
    '</g>',
    T(103, 246, 'Ống đong', 'Cylinder', { size: 22, weight: 700, fill: '#166534' }),

    '<rect x="195" y="154" width="201" height="132" rx="9" fill="#f8fafc" stroke="#cbd5e1"/>',
    '<g data-tool="dropper">',
    '<ellipse cx="297" cy="172" rx="10" ry="12" fill="#dc2626"/>',
    '<polygon points="292,183 302,183 299,214 295,214" fill="#f8fafc" stroke="#475569" stroke-width="1.6"/>',
    '<circle cx="297" cy="219" r="2.5" fill="#2563eb"/>',
    '</g>',
    T(295.5, 246, 'Ống hút', 'Dropper', { size: 22, weight: 700, fill: '#991b1b' })
  ].join(''), 298);

  var picCircuit = card([
    /* Complete DC 6 V circuit: 4x1.5 V DC supply (red +, black -), fuse, switch, ammeter, series resistor + LED */
    '<rect x="56" y="88" width="298" height="132" rx="6" fill="none" stroke="#334155" stroke-width="2.4"/>',

    /* DC Power supply on left side */
    '<rect x="8" y="98" width="96" height="112" rx="8" fill="#f1f5f9" stroke="#1e293b" stroke-width="1.8"/>',
    '<circle cx="56" cy="118" r="15" fill="#dc2626"/><path data-pole="plus" d="M48,118H64M56,110V126" fill="none" stroke="#ffffff" stroke-width="4"/>',
    '<circle cx="56" cy="190" r="15" fill="#0f172a"/><path data-pole="minus" d="M48,190H64" fill="none" stroke="#ffffff" stroke-width="4"/>',
    '<text x="56" y="162" text-anchor="middle" font-size="21" font-weight="800" fill="#1e293b">DC 6 V</text>',

    /* Conventional current arrow from + along top wire */
    '<line x1="78" y1="88" x2="96" y2="88" stroke="#dc2626" stroke-width="2.8"/>',
    '<polygon points="94,83 102,88 94,93" fill="#dc2626"/>',

    /* Fuse on top wire */
    '<rect x="108" y="78" width="44" height="20" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>',
    '<line x1="108" y1="88" x2="152" y2="88" stroke="#d97706" stroke-width="1.4"/>',
    T(114, 32, 'Cầu chì', 'Fuse', { size: 22, weight: 700, fill: '#b45309' }),

    /* Switch on top wire */
    '<rect x="204" y="80" width="44" height="16" fill="#f8fafc"/>',
    '<circle cx="210" cy="88" r="3.5" fill="#1e293b"/>',
    '<circle cx="242" cy="88" r="3.5" fill="#1e293b"/>',
    '<line x1="210" y1="88" x2="242" y2="88" stroke="#1e293b" stroke-width="2.2"/>',
    T(226, 32, 'Công tắc', 'Switch', { size: 22, weight: 700, fill: '#334155' }),

    /* Ammeter on top-right */
    '<circle cx="318" cy="88" r="24" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>',
    '<rect x="303" y="71" width="30" height="34" fill="#dbeafe"/>',
    '<text x="318" y="96" text-anchor="middle" font-size="22" font-weight="700" fill="#1d4ed8">A</text>',
    T(336, 32, 'Ampe kế', 'Ammeter', { size: 22, weight: 700, fill: '#1d4ed8' }),

    /* Protective resistor on bottom wire (in series with LED) */
    '<rect x="120" y="210" width="54" height="20" rx="4" fill="#dcfce7" stroke="#15803d" stroke-width="1.8"/>',
    T(146, 262, 'Điện trở', 'Resistor', { size: 23, weight: 700, fill: '#166534' }),

    /* LED on bottom wire */
    '<circle cx="294" cy="220" r="18" fill="#fef08a" stroke="#ca8a04" stroke-width="1.8"/>',
    '<polygon points="300,213 300,227 288,220" fill="#ca8a04"/>',
    '<line x1="287" y1="213" x2="287" y2="227" stroke="#ca8a04" stroke-width="2"/>',
    T(294, 262, 'Đèn LED', 'LED (+/–)', { size: 23, weight: 700, fill: '#854d0e' })
  ].join(''), 306);

  var picSummary = card([
    '<rect x="12" y="12" width="376" height="118" rx="9" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/>',
    T(200, 40, 'Hoá chất: đọc kĩ nhãn', 'Chemicals: read label', { size: 23, weight: 700, fill: '#991b1b' }),
    T(200, 94, 'Không đổ thừa lại lọ', 'Never return leftovers', { size: 23, fill: '#1e293b' }),

    '<rect x="12" y="138" width="376" height="118" rx="9" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>',
    T(200, 166, 'Dụng cụ: kẹp 1/3 ống', 'Tools: clamp 1/3 tube', { size: 23, weight: 700, fill: '#075985' }),
    T(200, 220, 'Thìa khô · Ống hút giọt', 'Dry spatula · Dropper', { size: 23, fill: '#1e293b' }),

    '<rect x="12" y="264" width="376" height="118" rx="9" fill="#dcfce7" stroke="#15803d" stroke-width="1.5"/>',
    T(200, 292, 'Điện DC: đỏ (+), đen (–)', 'DC: red (+), black (–)', { size: 23, weight: 700, fill: '#166534' }),
    T(200, 346, 'Tay khô · Đúng thang đo', 'Dry hands · Safe scale', { size: 23, fill: '#1e293b' })
  ].join(''), 394);

  function same(x, y, s, fill, size) { return T(x, y, s, s, { size: size || 23, weight: 800, fill: fill || '#334155' }); }
  function lab(x, y, v, e, fill) { return T(x, y, v, e, { size: 23, weight: 800, fill: fill || '#334155' }); }
  function stroke(d, color, w, extra) { return '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>'; }
  /** maps points of a tilted thing (u along it, n across it) to the picture */
  function turned(ox, oy, deg) {
    var a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
    return function (list) { return list.map(function (p) { return (ox + p[0] * c - p[1] * s).toFixed(1) + ',' + (oy + p[0] * s + p[1] * c).toFixed(1); }).join(' '); };
  }

  /* Hook: the bottle is being tilted, label on the upper side, nothing has run down the glass yet; the picture does not say why */
  var tilt = turned(120, 92, 24);
  var picHook = card(
    '<path data-part="stream" d="M215 138 Q232 146 234 206" fill="none" stroke="#38bdf8" stroke-width="7"/>' +
    '<polygon points="' + tilt([[-76, -42], [40, -42], [66, -14], [104, -14], [104, 14], [66, 14], [40, 42], [-76, 42]]) + '" fill="#e0f2fe" stroke="#475569" stroke-width="3.5"/>' +
    '<polygon data-part="label" points="' + tilt([[-64, -50], [32, -50], [32, -41], [-64, -41]]) + '" fill="#2563eb"/>' +
    '<rect x="188" y="206" width="104" height="34" fill="#bae6fd"/><path d="M186 160 V242 H294 V160" fill="none" stroke="#475569" stroke-width="4"/>' +
    lab(300, 44, 'Mặt có nhãn', 'Label side', '#1d4ed8') + stroke('M206 40 L146 56', '#1d4ed8', 3) + same(346, 210, '?', '#be123c', 44), 260);

  /* Leftovers: one stray drop (orange) in the beaker, the arrow back to the bottle is crossed out */
  var picLeftover = card(
    '<rect x="38" y="122" width="96" height="56" fill="#bae6fd"/><path d="M36 84 V180 H136 V84" fill="none" stroke="#475569" stroke-width="4"/>' +
    [[62, 146], [92, 160], [112, 140]].map(function (p) { return '<circle data-part="stray" cx="' + p[0] + '" cy="' + p[1] + '" r="6" fill="#ea580c"/>'; }).join('') +
    root.KL.svg.arrow(156, 116, 252, 116, '#64748b', 5) + '<g data-part="no">' + stroke('M184 92 L224 140 M224 92 L184 140', '#dc2626', 7) + '</g>' +
    '<rect x="306" y="34" width="28" height="16" rx="4" fill="#475569"/><rect x="310" y="50" width="20" height="16" fill="#e2e8f0" stroke="#475569" stroke-width="3"/><rect x="274" y="66" width="92" height="114" rx="12" fill="#bae6fd" stroke="#475569" stroke-width="4"/>' +
    lab(86, 210, 'Còn thừa', 'Leftover') + lab(308, 210, 'Lọ còn sạch', 'Still pure'), 246);

  /* Heating: tube 180 units long, clamp centre 60 units (1/3) from the mouth, whole bottom moved to and fro through the flame */
  var tube = turned(104, 134, -32);
  var picHeat = card(
    '<path data-part="flame" d="M112 98 Q150 176 116 200 Q82 176 112 98 Z" fill="#fb923c" stroke="#c2410c" stroke-width="2"/><rect x="109" y="200" width="14" height="10" fill="#475569"/><rect x="78" y="210" width="76" height="36" rx="9" fill="#e9d5ff" stroke="#475569" stroke-width="3"/>' +
    '<polygon points="' + tube([[62, 15], [9, 15], [0, 8], [0, -8], [9, -15], [14, -15]]) + '" fill="#7dd3fc"/>' +
    '<polyline data-part="tube" points="' + tube([[180, -15], [9, -15], [0, -8], [0, 8], [9, 15], [180, 15]]) + '" fill="none" stroke="#475569" stroke-width="4"/>' +
    '<polygon data-part="clamp" points="' + tube([[114, -23], [126, -23], [126, 23], [114, 23]]) + '" fill="#92400e"/>' +
    root.KL.svg.arrow(56, 168, 24, 188, '#c2410c', 4) + root.KL.svg.arrow(24, 188, 56, 168, '#c2410c', 4) +
    lab(286, 144, 'Kẹp ở 1/3', 'Clamp at 1/3', '#92400e') + lab(326, 40, 'Chỗ trống', 'Empty', '#166534') + lab(272, 214, 'Hơ đều đáy ống', 'Warm evenly', '#c2410c'), 262);

  /* Dropper: bulb pressed flat and air leaving; bulb round again and liquid inside */
  function dropper(x, pressed) {
    return '<path d="M' + (x - 13) + ',92H' + (x + 13) + 'V150L' + (x + 5) + ',190H' + (x - 5) + 'L' + (x - 13) + ',150Z" fill="#ffffff" stroke="#475569" stroke-width="3"/>' +
      (pressed ? '' : '<path data-part="liquid" d="M' + (x - 11) + ',126H' + (x + 11) + 'V150L' + (x + 4) + ',188H' + (x - 4) + 'L' + (x - 11) + ',150Z" fill="#38bdf8"/>') +
      '<ellipse data-part="bulb" cx="' + x + '" cy="62" rx="' + (pressed ? 11 : 24) + '" ry="31" fill="#dc2626" stroke="#7f1d1d" stroke-width="3"/>';
  }
  var picDropper = card(
    dropper(104, true) + root.KL.svg.arrow(52, 62, 86, 62, '#334155', 5) + root.KL.svg.arrow(156, 62, 122, 62, '#334155', 5) + root.KL.svg.arrow(82, 176, 66, 204, '#0f766e', 4) + root.KL.svg.arrow(126, 176, 142, 204, '#0f766e', 4) +
    dropper(296, false) + root.KL.svg.arrow(340, 180, 340, 124, '#0284c7', 5) + '<path d="M200 24 V210" stroke="#cbd5e1" stroke-width="2"/>' +
    lab(104, 236, 'Bóp: khí ra', 'Press: air out', '#0f766e') + lab(296, 236, 'Thả: hút lên', 'Let go: liquid up', '#0369a1'), 272);

  /* Supply: mains in, small DC out, red + and black - */
  var picSupply = card(
    '<rect x="14" y="62" width="76" height="76" rx="10" fill="#ffffff" stroke="#475569" stroke-width="3"/><circle cx="38" cy="100" r="6" fill="#334155"/><circle cx="66" cy="100" r="6" fill="#334155"/>' + same(56, 172, '220 V', '#b91c1c') +
    root.KL.svg.arrow(96, 100, 136, 100, '#b91c1c', 5) + '<rect x="144" y="30" width="238" height="162" rx="14" fill="#f1f5f9" stroke="#1e293b" stroke-width="3"/>' + same(263, 62, 'DC 3–24 V', '#1e293b') +
    '<circle data-pole="plus" cx="212" cy="104" r="22" fill="#dc2626"/><circle data-pole="minus" cx="314" cy="104" r="22" fill="#0f172a"/>' + same(212, 112, '+', '#ffffff', 26) + same(314, 112, '–', '#ffffff', 26) +
    lab(212, 150, 'Đỏ', 'Red', '#b91c1c') + lab(314, 150, 'Đen', 'Black', '#0f172a') + lab(263, 220, 'Biến áp nguồn', 'Power supply'), 256);

  /* Two scales for one current of 0.8 A: past the end of 0.6 A, and well inside 3 A. Dial from -60 to 60 degrees */
  function dial(cx, max, v) {
    function at(rr, a) { var p = root.KL.svg.onCircle(cx, 174, rr, a); return p.x + ',' + p.y; }
    var ticks = ''; for (var i = 0; i <= 6; i++) ticks += 'M' + at(80, -60 + 20 * i) + 'L' + at(92, -60 + 20 * i);
    return '<rect x="' + (cx - 90) + '" y="62" width="180" height="134" rx="12" fill="#ffffff" stroke="' + (v > max ? '#dc2626' : '#16a34a') + '" stroke-width="4"/>' + stroke(ticks, '#334155', 3) +
      '<path data-part="needle" data-max="' + max + '" d="M' + cx + ',174L' + at(74, v > max ? 72 : -60 + 120 * v / max) + '" stroke="#dc2626" stroke-width="5" fill="none"/><circle cx="' + cx + '" cy="174" r="8" fill="#1e293b"/>';
  }
  var picScale = card(lab(200, 28, 'Khoảng 0,8 A', 'About 0.8 A', '#0f172a') + dial(104, 0.6, 0.8) + dial(296, 3, 0.8) +
    lab(104, 226, '0,6 A: vượt', '0.6 A: too far', '#b91c1c') + lab(296, 226, '3 A: còn chỗ', '3 A: has room', '#166534'), 262);

  root.KL.registerLesson({
    id: 'c8-lab-safety',
    version: 3,
    minutes: 30,
    summary: {
      vi: 'Đọc nhãn hoá chất, cầm ống nghiệm và mắc biến áp nguồn thế nào để thí nghiệm KHTN 8 vừa chuẩn vừa an toàn?',
      en: 'How do you read chemical labels, heat test tubes, and wire DC power supplies safely in a Grade 8 science lab?'
    },
    terms: [
      { vi: 'nhãn hoá chất và kí hiệu cảnh báo', en: 'chemical label and hazard symbols' },
      { vi: 'ống nghiệm và ống hút nhỏ giọt', en: 'test tube and dropper' },
      { vi: 'biến áp nguồn một chiều (DC)', en: 'DC power supply' },
      { vi: 'ampe kế, vôn kế và joulemeter', en: 'ammeter, voltmeter, and joulemeter' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-17', title: { vi: 'Dùng hoá chất và thiết bị an toàn', en: 'Using chemicals and equipment safely' }, url: 'https://www.youtube.com/watch?v=ZDJu-qL4iRU' },
      { kind: 'video', lang: 'vi', source: 'Hiếu Học TV | Toán Lý Hóa', verified: '2026-12-17', title: { vi: 'Dụng cụ và thiết bị điện KHTN 8', en: 'Lab tools and electrical equipment' }, url: 'https://www.youtube.com/watch?v=gnETrrocK44' },
      { kind: 'video', lang: 'vi', source: 'thầy Hiếu', verified: '2026-12-17', title: { vi: 'Bài giảng an toàn phòng thí nghiệm', en: 'Lesson on lab safety' }, url: 'https://www.youtube.com/watch?v=cfd4IkTlFeo' },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Chemistry lab safety rules for middle school', en: 'Chemistry lab safety rules for middle school' },
        url: 'https://www.youtube.com/results?search_query=chemistry+lab+safety+rules+middle+school'
      },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'How to use a DC power supply, ammeter, and voltmeter', en: 'How to use a DC power supply, ammeter, and voltmeter' },
        url: 'https://www.youtube.com/results?search_query=how+to+use+DC+power+supply+ammeter+voltmeter+school+lab'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Trong giờ thực hành, cô giáo rót dung dịch hydrochloric acid (HCl) từ lọ thuỷ tinh vào cốc. Trước khi rót, cô xoay cho mặt nhãn hướng lên trên.',
          en: 'In a lab lesson, the teacher pours hydrochloric acid (HCl) from a glass bottle into a beaker. Before pouring, the teacher turns the bottle so the label faces up.'
        },
        prompt: {
          vi: 'Vì sao khi rót hoá chất lỏng từ lọ phải hướng nhãn lên phía trên?',
          en: 'Why should you keep the chemical label facing upward when pouring liquid from a bottle?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'Lọ hoá chất đang nghiêng để rót vào cốc, mặt có nhãn quay lên trên',
            en: 'A chemical bottle tilted to pour into a beaker, its label side turned up'
          }
        },
        options: [
          { text: { vi: 'Tránh giọt hoá chất chảy dọc cổ lọ làm ướt, mờ nhãn', en: 'Keep stray drips down the neck from ruining the label' } },
          { text: { vi: 'Giúp cô thấy rõ mực chất lỏng còn lại trong lọ', en: 'Let the teacher see how much liquid is left' } },
          { text: { vi: 'Giúp chất lỏng chảy ra nhanh hơn mà không cần dùng phễu', en: 'Make the liquid pour faster without needing a funnel' } },
          { text: { vi: 'Tránh ánh sáng chiếu vào làm hỏng hoá chất', en: 'Stop light from reaching and spoiling the chemical' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Lúc ngừng rót, vài giọt hay chảy xuống theo mặt dưới của lọ. Nhãn ở mặt trên nên không bị ướt. Chữ còn đọc được thì người sau mới biết trong lọ là chất gì.',
          en: 'When the pouring stops, a few drops often run down the lower side of the bottle. The label is on the upper side, so it stays dry. While it can be read, the next person knows what is inside.'
        }
      },
      explore: {
        intro: {
          vi: 'Có ba trò, mỗi trò 6 câu. Con đoán trước, hình mới hiện kết quả. Chỉ tính lần đoán đầu của mỗi câu.',
          en: 'There are three games with 6 cases each. Guess first, then the picture shows the result. Only the first guess of each case counts.'
        },
        widget: 'c8-lab-safety/lab-check',
        tasks: [
          {
            id: 'chemical',
            text: { vi: 'Trò “Lấy hoá chất”: đoán đúng ngay lần đầu 4 câu.', en: 'Game “Take a chemical”: get 4 cases right on the first guess.' },
            auto: true
          },
          {
            id: 'electric',
            text: { vi: 'Trò “Thiết bị điện”: đoán đúng ngay lần đầu 4 câu.', en: 'Game “Electrical gear”: get 4 cases right on the first guess.' },
            auto: true
          },
          {
            id: 'four',
            text: { vi: 'Trò “Quy tắc để làm gì?”: đoán đúng ngay lần đầu 4 câu.', en: 'Game “Why this rule?”: get 4 cases right on the first guess.' },
            auto: true
          }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              { text: { vi: 'Đọc nhãn trước khi dùng để biết tên, nồng độ, cảnh báo. Lọ mất nhãn thì không mở, báo thầy cô.', en: 'Read the label first for the name, concentration and warnings. Never open an unlabeled bottle; tell the teacher.' },
                svg: picLabel, alt: { vi: 'Các thông tin cần đọc trên nhãn lọ hoá chất', en: 'Key details to read on a chemical bottle label' } },
              { text: { vi: 'Vài chai tẩy rửa, thông cống ở nhà cũng có hình cảnh báo. Thấy hình này thì không chạm tay, không nếm, không ngửi.', en: 'Some cleaners and drain openers at home carry warning signs too. When you see one, do not touch, taste or sniff.' },
                svg: picHazards, alt: { vi: 'Ba biển hình thoi viền đỏ: ngọn lửa là dễ cháy; chất lỏng nhỏ từ hai ống xuống thanh kim loại và bàn tay là ăn mòn; đầu lâu xương chéo là độc.', en: 'Three red-bordered diamond signs: a flame for flammable; liquid dripping from two tubes onto a metal bar and a hand for corrosive; a skull and crossbones for toxic.' } },
              { text: { vi: 'Hoá chất thừa không đổ lại lọ. Vài giọt đã lẫn chất khác có thể làm hỏng cả lọ.', en: 'Leftover chemicals never go back into the bottle. A few drops mixed with something else can spoil all of it.' },
                svg: picLeftover, alt: { vi: 'Cốc hoá chất thừa có vài đốm chất lạ, mũi tên quay về lọ bị gạch chéo', en: 'A beaker of leftover chemical with specks of something else; the arrow back to the bottle is crossed out' } }
            ]
          },
          { type: 'callout', kind: 'myth', text: { vi: 'Chỉ ngồi xem thì không cần kính? Vẫn cần. Giọt bắn trúng cả người xem, nên đeo kính bảo hộ suốt buổi.', en: 'Just watching, so no goggles needed? You still need them. Splashes reach watchers too, so keep goggles on for the whole session.' } },
          { type: 'callout', kind: 'warning', text: { vi: 'Không tự làm thí nghiệm với hoá chất, đèn cồn hay điện 220\u00a0V ở nhà. Có gì đổ hay vỡ: lùi ra, báo thầy cô.', en: 'Never experiment at home with chemicals, alcohol lamps, or 220 V mains. If anything spills or breaks: step back and tell the teacher.' } },
          {
            type: 'check',
            question: {
              id: 'c8ls-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Thầy cô cần lấy vài hạt NaOH rắn từ lọ sang cốc thuỷ tinh. NaOH hút ẩm và ăn mòn nhôm. Thầy cô nên dùng dụng cụ nào?',
                en: 'A teacher needs to move a few solid NaOH pellets from a bottle to a beaker. NaOH absorbs moisture and corrodes aluminum. Which tool should the teacher use?'
              },
              explain: {
                vi: 'Dụng cụ phải không bị NaOH ăn mòn và phải khô. Thìa thép không gỉ (hoặc thuỷ tinh) sạch, khô đạt cả hai. NaOH chỉ do thầy cô lấy, có đeo kính và găng.',
                en: 'The tool must resist NaOH and must be dry. A clean, dry stainless-steel (or glass) spoon does both. Only the teacher handles NaOH, wearing goggles and gloves.'
              },
              options: [
                {
                  text: { vi: 'Thìa nhôm sạch, khô', en: 'A clean, dry aluminum spoon' },
                  feedback: { vi: 'Khô là đúng, nhưng NaOH ăn mòn nhôm nên thìa nhôm vẫn không dùng được.', en: 'Dry is right, but NaOH corrodes aluminum, so an aluminum spoon still will not do.' }
                },
                {
                  text: { vi: 'Thìa thép không gỉ sạch, khô', en: 'A clean, dry stainless-steel spoon' },
                  correct: true,
                  feedback: { vi: 'Thép không gỉ không bị ăn mòn như nhôm, lại khô nên hạt không chảy dính.', en: 'It is not attacked the way aluminum is, and being dry it keeps the pellets from going sticky.' }
                },
                {
                  text: { vi: 'Thìa thuỷ tinh vừa rửa, còn ướt', en: 'A freshly washed, wet glass spoon' },
                  feedback: { vi: 'Thuỷ tinh thì được, nhưng thìa ướt làm NaOH chảy dính và toả nhiệt.', en: 'Glass is fine, but a wet spoon makes NaOH go sticky and give off heat.' }
                }
              ]
            }
          },
          {
            type: 'chain',
            items: [
              { text: { vi: 'Ống nghiệm kẹp ở 1/3 tính từ miệng. Hơ đều đáy ống rồi mới đun một chỗ, vì thuỷ tinh nở ra khi nóng.', en: 'Clamp a test tube 1/3 of the way from its mouth. Warm the whole bottom before heating one spot, because glass expands when hot.' },
                svg: picHeat, alt: { vi: 'Ống nghiệm nghiêng, kẹp ở một phần ba tính từ miệng, đáy đưa qua lại trên ngọn lửa, miệng hướng về chỗ không có ai', en: 'A tilted test tube clamped one third from its mouth, its bottom moved to and fro over a flame, its mouth towards an empty space' } },
              { text: { vi: 'Ống hút nhỏ giọt giống ống nhỏ thuốc. Bóp quả cao su là đẩy khí ra, thả tay thì chất lỏng dâng lên.', en: 'A dropper works like a medicine dropper. Squeezing the bulb pushes air out; letting go draws liquid up.' },
                svg: picDropper, alt: { vi: 'Hai ống hút nhỏ giọt: quả cao su bị bóp thì khí đi ra, thả tay thì chất lỏng dâng lên trong ống', en: 'Two droppers: with the bulb squeezed air goes out, with the bulb released liquid rises inside' } },
              { text: { vi: 'Biến áp nguồn đổi điện 220\u00a0V thành 3–24\u00a0V. Ở đầu DC, chốt đỏ là cực dương, chốt đen là cực âm.', en: 'A power supply turns 220 V mains into 3–24 V. On the DC side, red is the positive pole and black is the negative.' },
                svg: picSupply, alt: { vi: 'Ổ điện 220\u00a0V nối vào biến áp nguồn; đầu DC có chốt đỏ là cực dương và chốt đen là cực âm', en: 'A 220 V socket feeding a power supply; the DC side has a red positive and a black negative terminal' } },
              { text: { vi: 'Số to nhất trên thang là mức cao nhất đo được. Ước lượng trước, vì kim vượt thang thì đồng hồ dễ hỏng.', en: 'The largest number on a scale is the most it can measure. Estimate first, because going past the end can damage the meter.' },
                svg: picScale, alt: { vi: 'Cùng dòng điện khoảng 0,8\u00a0A: kim vượt quá thang 0,6\u00a0A nhưng nằm gọn trong thang 3\u00a0A', en: 'The same current of about 0.8 A: the needle goes past the 0.6 A scale but stays well inside the 3 A scale' } }
            ]
          },
          { type: 'callout', kind: 'warning', text: { vi: 'Chỉ thầy cô pha loãng acid: rót từ từ acid vào nước, không ngược lại. Rót nước vào acid đặc thì nước có thể sôi bùng, bắn acid ra.', en: 'Only the teacher dilutes acid: acid slowly into water, never the reverse. Water poured into concentrated acid can boil up and splash acid out.' } },
          { type: 'callout', kind: 'warning', text: { vi: 'Hoá chất dính da: rửa ngay dưới vòi nước chảy nhiều phút. Báo thầy cô ngay, không tự trung hoà.', en: 'Chemical on skin: rinse at once under running water for many minutes. Tell the teacher at once; never neutralize it.' } },
          { type: 'callout', kind: 'warning', text: { vi: 'Hoá chất bắn vào mắt: rửa nước sạch ít nhất 15 phút, giữ mi mắt mở, rồi đi khám. Báo thầy cô ngay.', en: 'Chemical in the eyes: rinse with clean water for at least 15 minutes, keep the eyelids open, then get medical help. Tell the teacher at once.' } }
        ]
      },
      summary: {
        figure: {
          svg: picSummary,
          alt: { vi: 'Tóm tắt ba nhóm quy tắc phòng thí nghiệm KHTN 8: hoá chất, dụng cụ và thiết bị điện', en: 'Summary of three Grade 8 lab groups: chemicals, glassware/meters, and DC electrical equipment' }
        },
        keyPoints: [
          {
            text: { vi: 'Đọc kĩ nhãn; gặp lọ mất nhãn không mở, báo thầy cô.', en: 'Read labels carefully; never open unlabeled bottles.' },
            svg: picLabel,
            alt: { vi: 'Nhãn chai hoá chất có đủ 4 thông tin chính', en: 'Chemical label with 4 key parts' }
          },
          {
            text: { vi: 'Nhận đúng kí hiệu dễ cháy, ăn mòn, độc; không đổ thừa lại.', en: 'Recognize flammable, corrosive, toxic signs; never return leftovers.' },
            svg: picHazards,
            alt: { vi: 'Ba biển hình thoi viền đỏ: ngọn lửa là dễ cháy; chất lỏng nhỏ từ hai ống xuống thanh kim loại và bàn tay là ăn mòn; đầu lâu xương chéo là độc.', en: 'Three red-bordered diamond signs: a flame for flammable; liquid dripping from two tubes onto a metal bar and a hand for corrosive; a skull and crossbones for toxic.' }
          },
          {
            text: { vi: 'Bốn dụng cụ hay gặp; ống nghiệm kẹp ở 1/3 tính từ miệng.', en: 'Four common tools; clamp a test tube 1/3 from its mouth.' },
            svg: picBench,
            alt: { vi: 'Bốn dụng cụ cơ bản trên bàn thí nghiệm', en: 'Four basic lab instruments on a bench' }
          },
          {
            text: { vi: 'Đỏ là cực dương, đen là cực âm. Thang đo phải đủ lớn.', en: 'Red is positive, black is negative. The scale must be large enough.' },
            svg: picSupply,
            alt: { vi: 'Biến áp nguồn có chốt đỏ dương, chốt đen âm ở đầu DC', en: 'A power supply with a red positive and a black negative DC terminal' }
          }
        ],
        links: [
          {
            lesson: 'c8-reactions',
            note: {
              vi: 'Áp dụng ngay quy tắc lấy hoá chất và đun ống nghiệm khi quan sát phản ứng hoá học.',
              en: 'Apply chemical handling and test-tube heating rules directly during chemical reaction labs.'
            }
          },
          {
            lesson: 'p8-circuits',
            note: {
              vi: 'Vận dụng biến áp nguồn DC, công tắc, cầu chì, ampe kế và vôn kế khi lắp mạch điện.',
              en: 'Use DC power supplies, switches, fuses, ammeters, and voltmeters when building circuits.'
            }
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'c8ls-p1',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Nhãn một chai ở tủ của thầy cô ghi "HCl 37%". Con số 37% có nghĩa là gì?',
              en: 'A label on a bottle in the teacher\'s cupboard says "HCl 37%". What does 37% mean?'
            },
            explain: {
              vi: 'Nồng độ phần trăm cho biết số gam chất tan trong 100\u00a0g dung dịch. 37% là acid đặc: chỉ thầy cô được mở và dùng.',
              en: 'Percent concentration is the grams of solute in 100 g of solution. At 37% this is concentrated acid: only the teacher may open and use it.'
            },
            options: [
              {
                text: { vi: 'Cứ 100\u00a0g nước thì có 37\u00a0g HCl', en: '37 g of HCl is in every 100 g of water' },
                feedback: { vi: 'Nếu vậy thì cả lọ là 137\u00a0g, và 37\u00a0g chỉ chiếm khoảng 27%.', en: 'Then everything together would weigh 137 g, and 37 g is only about 27% of that.' }
              },
              {
                text: { vi: 'Cứ 100\u00a0g dung dịch thì có 37\u00a0g HCl', en: '37 g of HCl is in every 100 g of solution' },
                correct: true,
                feedback: { vi: '37\u00a0g là HCl, còn lại 63\u00a0g là nước.', en: '37 g is HCl and the other 63 g is water.' }
              },
              {
                text: { vi: 'Cứ 100\u00a0g HCl thì chỉ 37\u00a0g là tinh khiết', en: 'Only 37 g in every 100 g of HCl is pure' },
                feedback: { vi: 'HCl tinh khiết là chất khí ở nhiệt độ phòng, mà chai này đựng chất lỏng. Vậy trong chai còn có gì nữa?', en: 'Pure HCl is a gas at room temperature, but this bottle holds a liquid. So what else is in it?' }
              }
            ]
          },
          {
            id: 'c8ls-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Minh ghi lại ba việc trong giờ thực hành có thầy cô. Việc nào chưa an toàn, phải sửa?',
              en: 'Minh writes down three things done in a lesson supervised by the teacher. Which one was not safe and needs correcting?'
            },
            explain: {
              vi: 'Acid dính da: rửa ngay dưới vòi nước chảy nhiều phút. Bắn vào mắt: rửa nước sạch ít nhất 15 phút, giữ mi mắt mở, rồi đi khám. Luôn báo thầy cô. Không nhỏ base lên da để trung hoà, vì base cũng làm hỏng da.',
              en: 'Acid on skin: rinse at once under running water for many minutes. In the eyes: rinse with clean water for at least 15 minutes, keep the eyelids open, then get medical help. Always tell the teacher. Never put a base on skin to neutralize it, because bases damage skin too.'
            },
            options: [
              {
                text: { vi: 'Acid loãng dính tay, nhúng tay vào chậu nước một lát', en: 'Dilute acid on a hand: dipped it in a bowl of water briefly' },
                correct: true,
                feedback: { vi: 'Nhúng một lát chưa đủ. Phải rửa ngay dưới vòi nước chảy nhiều phút và báo thầy cô.', en: 'A quick dip is not enough. Rinse at once under running water for many minutes and tell the teacher.' }
              },
              {
                text: { vi: 'Đeo kính và găng trước khi thầy cô mở lọ acid', en: 'Put on goggles and gloves before the teacher opened the acid' },
                feedback: { vi: 'Việc này đúng: kính và găng phải đeo trước khi mở lọ, không phải sau.', en: 'This is safe: goggles and gloves go on before the bottle is opened, not after.' }
              },
              {
                text: { vi: 'Dung dịch thừa để riêng, chờ thầy cô thu gom', en: 'Left spare solution aside for the teacher to collect' },
                feedback: { vi: 'Việc này đúng: không đổ lại lọ gốc, cũng không tự đổ đi.', en: 'This is safe: do not pour it back into the bottle or throw it away yourself.' }
              }
            ]
          },
          {
            id: 'c8ls-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Thầy cô đun một ống nghiệm. Miệng ống đã hướng ra chỗ trống, nhưng nếu đáy ống chạm sát bấc đèn cồn thì dễ xảy ra điều gì?',
              en: 'A teacher heats a test tube. Its mouth already points at an empty space, but what may happen if the bottom touches the wick of the alcohol lamp?'
            },
            explain: {
              vi: 'Hơ đều cả ống rồi mới đun, để đáy ống ở khoảng 2/3 ngọn lửa từ dưới lên, không chạm bấc. Đèn cồn chỉ do thầy cô dùng.',
              en: 'Warm the whole tube first, then keep the bottom about 2/3 of the way up the flame, not touching the wick. Only the teacher uses an alcohol lamp.'
            },
            options: [
              {
                text: { vi: 'Không sao, vì miệng ống đã hướng ra xa', en: 'Nothing, since the mouth points away' },
                feedback: { vi: 'Hướng miệng ống chỉ tránh bị bắn vào người. Đáy ống chạm bấc vẫn là một nguy hiểm khác.', en: 'Pointing the mouth away only stops splashes hitting people. Touching the wick is a separate danger.' }
              },
              {
                text: { vi: 'Ống dễ nứt vỡ, vì đáy nóng không đều', en: 'The glass may crack from uneven heating' },
                correct: true,
                feedback: { vi: 'Chỗ chạm bấc và chỗ xung quanh nóng khác nhau, nở không đều nên thuỷ tinh dễ nứt.', en: 'The spot at the wick and the glass around it are at different temperatures and expand unequally, so it may crack.' }
              },
              {
                text: { vi: 'Sôi nhanh hơn, vì gần bấc là nóng nhất', en: 'It boils sooner, as the wick is hottest' },
                feedback: { vi: 'Sát bấc không phải chỗ nóng nhất. Chỗ nóng nhất ở khoảng 2/3 ngọn lửa từ dưới lên.', en: 'The wick is not the hottest place. That is about 2/3 of the way up the flame.' }
              }
            ]
          },
          {
            id: 'c8ls-p4',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Có thầy cô bên cạnh, nhóm con lấy 5 giọt nước muối loãng từ lọ sang ống nghiệm bằng ống hút nhỏ giọt. Cách nào vừa sạch vừa an toàn?',
              en: 'With the teacher beside you, your group moves 5 drops of dilute salt water from a bottle to a test tube with a dropper. Which way is clean and safe?'
            },
            explain: {
              vi: 'Bóp chặt quả bóp cao su trước khi nhúng vào lọ, thả chậm để hút lên, rồi bóp nhẹ nhỏ từng giọt mà không chạm đầu ống hút vào thành ống nghiệm.',
              en: 'Squeeze the rubber bulb before dipping into the bottle, release slowly to draw liquid, and drip without touching the test-tube wall.'
            },
            options: [
              {
                text: { vi: 'Nhúng đầu ống vào lọ trước rồi mới bóp mạnh quả bóp cao su', en: 'Dip the tip into the bottle first, then squeeze the bulb' },
                feedback: { vi: 'Bóp sau khi nhúng sẽ thổi khí vào lọ gốc, dễ làm bắn hoá chất và khuấy đục dung dịch.', en: 'Squeezing underwater blows bubbles into the stock bottle and can splash chemicals.' }
              },
              {
                text: { vi: 'Bóp quả bóp trước khi nhúng, thả chậm, nhỏ không chạm thành', en: 'Squeeze before dipping, release slowly, avoid tube walls' },
                correct: true,
                feedback: { vi: 'Cách này tránh tạo bọt khí trong lọ gốc và giữ đầu ống hút không bị nhiễm bẩn.', en: 'This avoids bubbling into the stock bottle and keeps the dropper tip clean.' }
              },
              {
                text: { vi: 'Quệt sát đầu ống hút vào thành ống nghiệm cho giọt chảy theo', en: 'Rub the dropper tip on the tube wall so drops slide down' },
                feedback: { vi: 'Chạm đầu ống hút vào thành ống nghiệm sẽ làm nhiễm bẩn hoá chất ở lọ gốc khi hút lần sau.', en: 'Touching the tube wall contaminates the dropper tip and stock bottle.' }
              }
            ]
          },
          {
            id: 'c8ls-p5',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: picCircuit,
              alt: {
                vi: 'Sơ đồ mạch điện DC 6\u00a0V gồm biến áp nguồn có chốt đỏ dương và đen âm, cầu chì, công tắc, ampe kế, đèn LED rồi tới điện trở, tất cả mắc nối tiếp',
                en: 'DC 6 V circuit diagram with red + and black – power supply, fuse, switch, ammeter, LED, then resistor, all in series'
              }
            },
            prompt: {
              vi: 'Trong sơ đồ, dòng điện đi từ cực dương tới đèn LED trước rồi mới tới điện trở. Điện trở có bảo vệ được đèn LED không?',
              en: 'In the diagram, the current leaves the positive pole and reaches the LED before the resistor. Can the resistor still protect the LED?'
            },
            explain: {
              vi: 'Trong mạch nối tiếp, dòng điện ở mọi chỗ bằng nhau. Có điện trở thì cả dòng đó nhỏ đi, nên LED được bảo vệ dù đứng trước hay sau điện trở.',
              en: 'In a series circuit the current is the same everywhere. The resistor makes that current smaller, so the LED is protected whichever comes first.'
            },
            options: [
              {
                text: { vi: 'Có, vì mạch nối tiếp chỉ có một dòng điện', en: 'Yes, the whole series loop has one same current' },
                correct: true,
                feedback: { vi: 'Điện trở làm dòng điện của cả mạch nhỏ lại, đứng trước hay sau LED đều như nhau.', en: 'The resistor lowers the current in the whole circuit, whether it comes before or after the LED.' }
              },
              {
                text: { vi: 'Không, vì LED đã nhận dòng điện lớn trước', en: 'No, the LED already got the large current first' },
                feedback: { vi: 'Con thử nghĩ: đặt ampe kế ngay trước LED rồi dời ra sau điện trở, hai lần số chỉ có khác nhau không?', en: 'Think: put the ammeter just before the LED, then move it to after the resistor. Would the two readings differ?' }
              },
              {
                text: { vi: 'Không, vì điện trở chỉ bảo vệ phần sau nó', en: 'No, a resistor only protects what comes after it' },
                feedback: { vi: 'Con thử nghĩ: tháo điện trở ra và để hở chỗ đó thì LED đứng trước có còn sáng không?', en: 'Think: take the resistor out and leave that gap open. Would the LED in front of it still light?' }
              }
            ]
          },
          {
            id: 'c8ls-p6',
            type: 'mcq',
            kind: 'predict',
            prompt: {
              vi: 'Để lắp nguồn một chiều 6\u00a0V như sơ đồ từ các pin 1,5\u00a0V giống nhau mắc nối tiếp, con cần mấy viên pin và nhấn nút nào đưa joulemeter về 0?',
              en: 'To build the 6 V DC source in the diagram from identical 1.5 V cells in series, how many cells do you need, and which button sets a joulemeter to 0?'
            },
            explain: {
              vi: 'Pin mắc nối tiếp thì cộng số vôn: 6 : 1,5 = 4 viên. Joulemeter đo dòng điện, điện áp, công suất và năng lượng điện; nó có nút Start, nút chọn đại lượng và nút Reset về 0.',
              en: 'Cells in series add their voltages: 6 : 1.5 = 4 cells. A joulemeter measures current, voltage, power and electrical energy; it has a Start button, a button to choose the quantity and a Reset button to return to 0.'
            },
            options: [
              {
                text: { vi: '6 viên pin, nhấn nút Reset', en: '6 cells, press Reset' },
                feedback: { vi: '6 × 1,5\u00a0V = 9\u00a0V, quá 6\u00a0V. Đừng lấy số vôn làm số pin.', en: '6 × 1.5 V = 9 V, more than 6 V. The number of volts is not the number of cells.' }
              },
              {
                text: { vi: '4 viên pin, nhấn nút Reset', en: '4 cells, press Reset' },
                correct: true,
                feedback: { vi: '4 × 1,5\u00a0V = 6\u00a0V, và Reset đưa số đo về 0.', en: '4 × 1.5 V = 6 V, and Reset sets the reading to 0.' }
              },
              {
                text: { vi: '4 viên pin, nhấn nút Start', en: '4 cells, press Start' },
                feedback: { vi: 'Start là nút cho máy bắt đầu chạy. Số cũ vẫn còn trên màn hình thì phải làm gì?', en: 'Start sets the meter going. What if an old number is still on the screen?' }
              }
            ]
          }
        ]
      },
      apply: {
        intro: {
          vi: 'Vận dụng quy tắc an toàn hoá chất và thiết bị điện vào tình huống thực tế ở phòng thí nghiệm.',
          en: 'Apply chemical and electrical safety rules to realistic school lab situations.'
        },
        questions: [
          {
            id: 'c8ls-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Tay con vừa rửa cốc còn ướt. Con cùng thầy cô đo nguồn pin 6\u00a0V bằng vôn kế có hai thang 3\u00a0V và 15\u00a0V. Cách nào đúng?',
              en: 'Your hands are still wet from rinsing a beaker. With the teacher, you measure a 6 V battery pack using a voltmeter with 3 V and 15 V scales. Which way is right?'
            },
            explain: {
              vi: 'Chọn thang lớn hơn giá trị cần đo: 15\u00a0V cho nguồn 6\u00a0V. Nguồn pin 6\u00a0V rất yếu, nhưng luôn lau khô tay để thành thói quen, vì với điện 220\u00a0V tay ướt có thể chết người.',
              en: 'Pick a scale larger than what you measure: 15 V for a 6 V source. A 6 V battery is very weak, but always dry your hands so that it becomes a habit, because with 220 V mains wet hands can be deadly.'
            },
            options: [
              {
                text: { vi: 'Để tay ướt vì 6\u00a0V nhỏ, chọn thang 3\u00a0V', en: 'Leave hands wet as 6 V is low; use the 3 V scale' },
                feedback: { vi: '6\u00a0V quá thang 3\u00a0V nên dễ hỏng vôn kế. Tay ướt cũng phải lau, dù nguồn nhỏ.', en: '6 V is beyond the 3 V scale and may damage the meter. Wet hands must be dried too, even with a small source.' }
              },
              {
                text: { vi: 'Lau khô tay rồi chọn thang đo 15\u00a0V', en: 'Dry your hands, then use the 15 V scale' },
                correct: true,
                feedback: { vi: 'Tay khô là thói quen bắt buộc, và 15\u00a0V lớn hơn 6\u00a0V nên kim không quá thang.', en: 'Dry hands are a must, and 15 V is more than 6 V, so the needle stays on the scale.' }
              },
              {
                text: { vi: 'Lau khô tay rồi chọn thang 3\u00a0V cho dễ đọc', en: 'Dry your hands, then use the 3 V scale to read easily' },
                feedback: { vi: 'Lau tay là đúng, nhưng 6\u00a0V vượt thang 3\u00a0V nên có thể làm hỏng vôn kế.', en: 'Drying your hands is right, but 6 V is beyond the 3 V scale and may damage the meter.' }
              }
            ]
          },
          {
            id: 'c8ls-a2',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Nước đổ lan tới bộ nguồn đang cắm ở ổ 220\u00a0V; trên bàn còn ít dung dịch NaOH thừa. Tú nói: “Rút phích cắm ra rồi lau. NaOH thì đổ vào bồn rửa.” Con nhận xét từng ý.',
              en: 'Spilled water has reached a power supply plugged into a 220 V socket; some spare NaOH solution is on the bench. Tu says: “Pull out the plug, then wipe up. Pour the NaOH down the sink.” Comment on each idea.'
            },
            explain: {
              vi: 'Thấy nước gần điện 220\u00a0V thì lùi ra và gọi thầy cô, không chạm vào gì. Người lớn ngắt điện trước. Hoá chất thừa luôn để thầy cô thu gom.',
              en: 'When water is near 220 V mains, step back and call the teacher; touch nothing. An adult cuts the power first. Leftover chemicals are always collected by the teacher.'
            },
            model: {
              vi: 'Ý đầu sai và nguy hiểm: nước dẫn điện, chạm vào phích cắm hay vũng nước đều có thể bị giật. Con lùi ra, nhắc bạn tránh xa và gọi thầy cô; thầy cô ngắt điện ở cầu dao trước rồi mới lau. Ý sau cũng sai: NaOH ăn mòn, không tự đổ vào bồn rửa hay đổ lại lọ; để thầy cô thu gom.',
              en: 'The first idea is wrong and dangerous: water conducts electricity, so touching the plug or the puddle can give a shock. Step back, keep others away and call the teacher, who switches off the power at the breaker first. The second is wrong too: NaOH is corrosive; do not pour it down the sink or back into the bottle; the teacher collects it.'
            },
            points: [
              { vi: 'Không chạm phích cắm, bộ nguồn hay vũng nước, vì nước dẫn điện nên có thể bị giật.', en: 'Do not touch the plug, the power supply or the puddle: water conducts electricity, so you could get a shock.' },
              { vi: 'Lùi ra, gọi thầy cô; thầy cô ngắt điện ở cầu dao trước rồi mới lau.', en: 'Step back and call the teacher, who switches off the power at the breaker before wiping up.' },
              { vi: 'NaOH thừa: không đổ bồn rửa, không đổ lại lọ; để thầy cô thu gom.', en: 'Spare NaOH: not down the sink, not back in the bottle; the teacher collects it.' }
            ]
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'c8ls-r1',
            front: { vi: 'Nhãn chai hoá chất gồm những thông tin chính nào?', en: 'What key details appear on a chemical bottle label?' },
            back: { vi: 'Tên, công thức hoá học, nồng độ (nếu là dung dịch), khối lượng/thể tích, độ tinh khiết, kí hiệu cảnh báo và cách bảo quản.', en: 'Name, formula, concentration (for solutions), mass/volume, purity, hazard symbols, and storage conditions.' }
          },
          {
            id: 'c8ls-r2',
            front: { vi: 'Gặp lọ mất nhãn hoặc hoá chất còn thừa sau thí nghiệm phải làm gì?', en: 'What should you do with an unlabeled bottle or leftover chemicals?' },
            back: { vi: 'Lọ mất nhãn: không mở, không ngửi, không tự đổ, báo thầy cô. Hoá chất thừa: không đổ lại lọ gốc, xử lí theo thầy cô.', en: 'Unlabeled bottle: never open, sniff, or pour; tell the teacher. Leftovers: never return to stock; follow teacher disposal rules.' }
          },
          {
            id: 'c8ls-r3',
            front: { vi: 'Khi thầy cô đun ống nghiệm trên đèn cồn cần nhớ 3 điểm nào?', en: 'What 3 rules apply when the teacher heats a test tube over an alcohol lamp?' },
            back: { vi: 'Kẹp ở 1/3 từ miệng ống, hướng miệng về phía không có người, hơ đều rồi đun ở 2/3 ngọn lửa từ dưới lên.', en: 'Clamp 1/3 from the rim, point away from people, warm evenly, then heat at 2/3 flame height.' }
          },
          {
            id: 'c8ls-r4',
            front: { vi: 'Chốt đỏ và chốt đen ở đầu ra DC của biến áp nguồn là cực nào?', en: 'Which poles are the red and black DC terminals on a power supply?' },
            back: { vi: 'Chốt màu đỏ là cực dương (+), chốt màu đen là cực âm (–); đầu ra là điện áp DC nhỏ (3–24\u00a0V). Chỉ thầy cô cắm biến áp vào ổ 220\u00a0V.', en: 'Red is positive (+) and black is negative (–); the output is low-voltage DC (3–24 V). Only the teacher plugs the supply into the 220 V socket.' }
          },
          {
            id: 'c8ls-r5',
            front: { vi: 'Làm sao tránh làm hỏng ampe kế, vôn kế và đèn LED?', en: 'How do you protect ammeters, voltmeters, and LEDs?' },
            back: { vi: 'Chọn thang đo lớn hơn giá trị ước lượng cho ampe kế/vôn kế; mắc LED đúng cực (+) (–) và nối tiếp điện trở bảo vệ.', en: 'Pick a meter scale above the estimated value; wire LEDs with matching polarity and a series protective resistor.' }
          },
          {
            id: 'c8ls-r6',
            front: { vi: 'Acid dính da hay bắn vào mắt thì làm gì? Thầy cô pha loãng acid đặc thế nào?', en: 'What do you do if acid gets on skin or in the eyes? How does the teacher dilute concentrated acid?' },
            back: { vi: 'Dính da: rửa ngay dưới vòi nước chảy nhiều phút. Vào mắt: rửa nước sạch ít nhất 15 phút, giữ mi mắt mở, rồi đi khám. Báo thầy cô ngay. Pha loãng: chỉ thầy cô rót từ từ acid vào nước, không bao giờ ngược lại.', en: 'On skin: rinse at once under running water for many minutes. In the eyes: rinse with clean water for at least 15 minutes, eyelids open, then get medical help. Tell the teacher at once. Diluting: only the teacher pours acid slowly into water, never the reverse.' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
