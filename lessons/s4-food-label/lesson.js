/* s4-food-label · Hộp sữa này còn uống được không? (Khoa học 4, Chương trình GDPT 2018).
 * Original Vietnamese-English lesson, inline SVGs, widget s4-food-label/fridge-check.
 * Grounded in Chương trình GDPT 2018 lớp 4. The day-month-year order and the two kinds of date (HSD, best before) follow
 * Nghị định 37/2026/NĐ-CP, which was only seen through search excerpts (thuvienphapluat.vn), not read in full;
 * so the decree is not named on screen (23/01/2026,
 * Chi cục QLTT An Giang: https://angiang.dms.gov.vn/tin-chi-tiet/-/chi-tiet/quy-dinh-moi-ve-ghi-nhan-hang-hoa-98493-903.html).
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;
  var INK = '#1e293b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#0284c7', AMBER = '#b45309', SLATE = '#475569';

  function b(vi, en) { return { vi: vi, en: en }; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function lbl(x, y, vi, en, o) {
    o = o || {};
    var fs = Math.max(21, o.size || 21);
    var fill = o.fill || INK;
    var weight = o.weight || 800;
    var anchor = o.anchor || 'middle';
    var a = ' x="' + x + '" text-anchor="' + anchor + '" fill="' + fill + '" font-weight="' + weight + '"';
    if (!en || en === vi) {
      return '<text' + a + ' y="' + y + '" font-size="' + fs + '">' + esc(vi) + '</text>';
    }
    var enFs = Math.max(18, Math.round(fs * 0.86));
    var gap = Math.ceil(fs * 1.15);
    return '<g class="bi-svg"><text class="vi"' + a + ' y="' + y + '" font-size="' + fs + '">' + esc(vi) + '</text>' +
      '<text class="en"' + a + ' y="' + (y + gap) + '" font-size="' + enFs + '">' + esc(en) + '</text></g>';
  }
  function search(lang, title, q) {
    return { kind: 'search', source: 'YouTube', lang: lang, title: title,
      url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q) };
  }
  function vid(source, title, id) {
    return { kind: 'video', lang: 'vi', source: source, verified: '2026-12-21', title: title,
      url: 'https://www.youtube.com/watch?v=' + id };
  }
  function opt(vi, en, fbVi, fbEn, ok) {
    var r = { text: b(vi, en), feedback: b(fbVi, fbEn) };
    if (ok) r.correct = true;
    return r;
  }

  /* ---------- small drawings: one outline colour, placed with a translate ---------- */
  var LINE = ' stroke="' + SLATE + '" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>';
  function at(x, y, inner) { return '<g transform="translate(' + x + ' ' + y + ')">' + inner + '</g>'; }
  function shape(d, fill) { return '<path d="' + d + '" fill="' + fill + '"' + LINE; }
  var calendar = shape('M0,6 H36 V46 H0 Z', '#fff') + shape('M0,6 H36 V17 H0 Z', '#93c5fd') + shape('M9,1 V10 M27,1 V10', 'none') +
    '<path d="M7,24 h5 v5 h-5 Z M16,24 h5 v5 h-5 Z M25,24 h5 v5 h-5 Z M7,34 h5 v5 h-5 Z M16,34 h5 v5 h-5 Z" fill="' + SLATE + '"/>';
  var fridge = shape('M2,0 H34 V46 H2 Z', '#fff') + shape('M2,17 H34 M8,6 V11 M8,23 V32', 'none') +
    '<path d="M22,24 V40 M15,28 L29,36 M29,28 L15,36" fill="none" stroke="' + BLUE + '" stroke-width="2.5" stroke-linecap="round"/>';
  var openJar = shape('M4,17 H32 V46 H4 Z', '#fff') + '<path d="M6,29 H30 V44 H6 Z" fill="#fde68a"/>' + shape('M7,9 L33,1 L35,7 L9,15 Z', '#e2e8f0');
  var bulgedCan = shape('M4,9 Q18,-5 32,9 V38 Q18,48 4,38 Z', '#e2e8f0') + shape('M4,9 Q18,17 32,9 M32,17 L24,23 L32,29', 'none');
  function apple(fill) { return shape('M20,14 Q8,6 3,18 Q0,36 14,44 Q20,41 26,44 Q40,36 37,18 Q32,6 20,14 Z', fill) + shape('M20,13 Q20,6 24,2', 'none') + shape('M24,7 Q32,-2 37,5 Q31,12 24,7 Z', '#4ade80'); }
  var yogurtCup = shape('M8,14 H56 L49,62 H15 Z', '#fff') + '<path d="M12,28 H52 L50,46 H14 Z" fill="#bae6fd"/>' + shape('M2,6 H62 V15 H2 Z', '#e2e8f0') + shape('M62,6 H70 Q75,10.5 70,15 H62 Z', '#e2e8f0');
  /* bread bag: tied neck, a loaf behind the film, a white label for the text; same colours for every bag */
  function breadBag(n, x) {
    return '<path class="obj-bag-' + n + '" d="M' + (x + 66) + ',88 H' + (x + 102) + ' L' + (x + 94) + ',104 Q' + (x + 166) + ',108 ' + (x + 166) + ',132 V322 H' + (x + 2) + ' V132 Q' + (x + 2) + ',108 ' + (x + 74) + ',104 Z" fill="#f0f9ff" stroke="#94a3b8" stroke-width="2.5" stroke-linejoin="round"/>' +
      at(x + 24, 118, '<path class="loaf" d="M10,58 V30 Q-4,20 10,8 Q60,-4 110,8 Q124,20 110,30 V58 Z" fill="#fcd34d" stroke="#92400e" stroke-width="2.5" stroke-linejoin="round"/><path d="M34,14 L26,30 M62,12 L54,28 M90,14 L82,30" fill="none" stroke="#92400e" stroke-width="2.5" stroke-linecap="round"/>') +
      '<path d="M' + (x + 72) + ',104 H' + (x + 96) + '" stroke="' + SLATE + '" stroke-width="5" stroke-linecap="round" fill="none"/>' +
      '<rect class="bag-label" x="' + (x + 12) + '" y="190" width="144" height="122" rx="6" fill="#fff" stroke="#94a3b8" stroke-width="2"/>';
  }

  /* ---------- SVG figures (viewBox 400 wide, VI >= 21, EN >= 18, Rule 91 verified) ---------- */
  var figHook = {
    svg: S.card(
      '<rect x="14" y="14" width="372" height="232" rx="14" fill="#fef2f2" stroke="#fca5a5" stroke-width="2.5"/>' +
      '<path class="obj-carton" d="M50,68 Q36,128 50,188 L138,188 Q152,128 138,68 Z" fill="#fff" stroke="' + RED + '" stroke-width="3"/>' +
      '<polygon points="50,68 94,40 138,68" fill="#fee2e2" stroke="' + RED + '" stroke-width="3"/>' +
      lbl(94, 122, 'Phồng', 'Swollen', { size: 21, fill: RED }) +
      '<rect x="166" y="34" width="206" height="194" rx="12" fill="#fff" stroke="#cbd5e1" stroke-width="2.5"/>' +
      lbl(269, 68, 'Hôm nay: 18/10', 'Today: 18 Oct', { size: 21, fill: SLATE }) +
      lbl(269, 130, 'HSD: 25/10', 'Exp: 25 Oct', { size: 21, fill: BLUE }) +
      lbl(269, 192, 'Vỏ phồng căng', 'Bulging carton', { size: 21, fill: RED }), 260),
    alt: b('Hộp sữa bị phồng căng hai bên dù nhãn ghi hạn sử dụng 25/10 và giả sử hôm nay là 18/10.', 'A milk carton bulging at the sides even though the label reads Exp 25 Oct and today is 18 Oct.')
  };

  var figLabelParts = {
    svg: S.card(
      '<rect x="14" y="14" width="372" height="252" rx="14" fill="#f0f9ff" stroke="#38bdf8" stroke-width="2.5"/>' +
      '<rect x="24" y="26" width="352" height="68" rx="10" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>' +
      at(30, 36, calendar) + lbl(219, 56, 'NSX · HSD (ngày/tháng/năm)', 'MFG · EXP (day/month/year)', { size: 21, fill: BLUE }) +
      '<rect x="24" y="106" width="352" height="68" rx="10" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.5"/>' +
      at(30, 117, fridge) + lbl(219, 136, 'Bảo quản: giữ lạnh', 'Storage: keep chilled', { size: 21, fill: GREEN }) +
      '<rect x="24" y="186" width="352" height="68" rx="10" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2.5"/>' +
      at(30, 197, openJar) + lbl(219, 216, 'Mở nắp: dùng sớm', 'Opened: use soon', { size: 21, fill: AMBER }), 280),
    alt: b('Ba dòng chính trên nhãn thực phẩm: NSX và HSD theo ngày/tháng/năm, điều kiện bảo quản, và hạn sau khi mở nắp.', 'Three key lines on a food label: MFG and EXP dates, storage condition, and after-opening limit.')
  };

  var figCanCheck = {
    svg: S.card(
      '<rect x="14" y="14" width="178" height="226" rx="12" fill="#f0fdf4" stroke="#86efac" stroke-width="2.5"/>' +
      '<rect class="obj-can-ok" x="63" y="42" width="80" height="84" rx="10" fill="#e2e8f0" stroke="' + GREEN + '" stroke-width="3"/>' +
      '<ellipse cx="103" cy="42" rx="40" ry="10" fill="#cbd5e1" stroke="' + GREEN + '" stroke-width="2.5"/>' +
      lbl(103, 174, 'Kín, phẳng', 'Sealed, flat', { size: 21, fill: GREEN }) +
      '<rect x="208" y="14" width="178" height="226" rx="12" fill="#fef2f2" stroke="#fca5a5" stroke-width="2.5"/>' +
      '<path class="obj-can-bad" d="M257,46 Q297,24 337,46 L337,126 L257,126 Z" fill="#fee2e2" stroke="' + RED + '" stroke-width="3"/>' +
      '<path d="M257,74 L274,84 L257,96" fill="none" stroke="' + RED + '" stroke-width="3"/>' +
      lbl(297, 174, 'Phồng, móp', 'Bulged, dented', { size: 21, fill: RED }), 254),
    alt: b('So sánh lon đồ hộp bên trái kín phẳng an toàn và lon bên phải bị phồng nắp, móp sâu mép.', 'Comparison of a flat sealed can on the left versus a bulging, deeply dented can on the right.')
  };

  var figFresh = {
    svg: S.card(
      '<rect x="12" y="14" width="376" height="220" rx="14" fill="#f0fdf4" stroke="#86efac" stroke-width="2.5"/>' +
      '<rect x="22" y="30" width="116" height="188" rx="10" fill="#fff" stroke="' + GREEN + '" stroke-width="2.5"/>' +
      at(50, 58, '<g transform="scale(1.5)">' + apple('#f87171') + '</g>') +
      lbl(80, 160, 'Màu tươi', 'Fresh', { size: 21, fill: GREEN }) +
      '<rect x="142" y="30" width="116" height="188" rx="10" fill="#fff" stroke="' + BLUE + '" stroke-width="2.5"/>' +
      at(164, 76, shape('M4,26 Q4,2 32,4 Q70,4 68,30 Q62,50 36,44 Q10,50 4,26 Z', '#fca5a5') + shape('M22,24 Q22,14 34,15 Q44,17 41,26 Q32,33 22,24 Z', '#fff')) +
      '<path d="M184,68 q-6,-7 0,-13 q6,-6 0,-13 M200,68 q-6,-7 0,-13 q6,-6 0,-13 M216,68 q-6,-7 0,-13 q6,-6 0,-13" fill="none" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M174,70 L226,40" stroke="' + RED + '" stroke-width="4" stroke-linecap="round" fill="none"/>' +
      lbl(200, 160, 'Không ôi', 'No odour', { size: 21, fill: BLUE }) +
      '<rect x="262" y="30" width="116" height="188" rx="10" fill="#fff" stroke="' + AMBER + '" stroke-width="2.5"/>' +
      at(286, 60, shape('M34,18 Q66,14 68,42 Q66,68 34,68 Q2,68 0,42 Q2,14 34,18 Z', '#f87171') + shape('M34,18 L22,12 M34,18 L46,12 M34,18 V8', 'none')) +
      at(326, 38, shape('M12,46 Q0,46 2,36 L10,6 Q14,-4 24,2 Q30,6 27,14 L20,40 Q18,46 12,46 Z', '#fcd9b6')) +
      lbl(320, 160, 'Chắc tay', 'Firm', { size: 21, fill: AMBER }), 248),
    alt: b('Ba dấu hiệu chọn thực phẩm tươi không có nhãn: màu sắc tươi tự nhiên, không có mùi ôi, sờ thấy chắc đàn hồi.', 'Three checks for fresh unlabelled food: natural colour, no off smell, and firm texture.')
  };

  var figTwoYogurt = {
    svg: S.card(
      '<rect x="14" y="14" width="372" height="304" rx="14" fill="#f8fafc" stroke="#94a3b8" stroke-width="2.5"/>' +
      lbl(200, 46, 'Hôm nay: 14/03 (giả sử)', 'Today: 14 Mar (assumed)', { size: 21, fill: SLATE }) +
      '<rect class="obj-box-a" x="24" y="96" width="168" height="206" rx="12" fill="#fff" stroke="#94a3b8" stroke-width="2.5"/>' +
      at(74, 106, yogurtCup) +
      lbl(108, 198, 'Hộp A (kín)', 'Cup A (sealed)', { size: 21, fill: INK }) +
      lbl(108, 260, 'HSD: 17/03', 'EXP: 17 Mar', { size: 21, fill: INK }) +
      '<rect class="obj-box-b" x="208" y="96" width="168" height="206" rx="12" fill="#fff" stroke="#94a3b8" stroke-width="2.5"/>' +
      at(258, 106, yogurtCup) +
      lbl(292, 198, 'Hộp B (kín)', 'Cup B (sealed)', { size: 21, fill: INK }) +
      lbl(292, 260, 'HSD: 22/03', 'EXP: 22 Mar', { size: 21, fill: INK }), 332),
    alt: b('Hai hộp sữa chua kín trong tủ mát vào ngày giả sử 14/03: Hộp A có HSD 17/03, Hộp B có HSD 22/03.', 'Two sealed yogurt cups on assumed date 14 Mar: Cup A EXP 17 Mar, Cup B EXP 22 Mar.')
  };

  var figBreadBags = {
    svg: S.card(
      '<rect x="14" y="14" width="372" height="322" rx="14" fill="#fffbeb" stroke="#fbbf24" stroke-width="2.5"/>' +
      lbl(200, 46, 'Mua: 26/09 · Ăn: 30/09', 'Buy: 26 Sep · Eat: 30 Sep', { size: 21, fill: AMBER }) +
      breadBag(1, 24) +
      lbl(108, 218, 'Túi 1', 'Bag 1', { size: 21, fill: INK }) +
      lbl(108, 276, 'HSD: 28/09', 'EXP: 28 Sep', { size: 21, fill: INK }) +
      breadBag(2, 208) +
      lbl(292, 218, 'Túi 2', 'Bag 2', { size: 21, fill: INK }) +
      lbl(292, 276, 'HSD: 02/10', 'EXP: 02 Oct', { size: 21, fill: INK }), 350),
    alt: b('Hai túi bánh mì kín mua ngày giả sử 26/09, dự định ăn sáng 30/09: Túi 1 HSD 28/09, Túi 2 HSD 02/10.', 'Two sealed bread bags bought on assumed date 26 Sep for 30 Sep breakfast: Bag 1 EXP 28 Sep, Bag 2 EXP 02 Oct.')
  };

  var figConnect = {
    svg: S.card(
      '<rect x="14" y="14" width="176" height="226" rx="14" fill="#f8fafc" stroke="' + SLATE + '" stroke-width="2.5"/>' +
      '<path class="obj-pack" d="M48,40 L56,34 L64,40 L72,34 L80,40 L88,34 L96,40 L104,34 L108,46 L102,56 L114,62 L112,74 L126,78 L132,88 L156,86 V158 L148,164 L140,158 L132,164 L124,158 L116,164 L108,158 L100,164 L92,158 L84,164 L76,158 L68,164 L60,158 L48,164 Z" fill="#ddd6fe" stroke="' + SLATE + '" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M48,50 H100 M48,148 H156" stroke="' + SLATE + '" stroke-width="2" stroke-dasharray="4 4" fill="none"/>' +
      '<circle class="plum" cx="126" cy="62" r="9" fill="#7c2d12"/><circle class="plum" cx="146" cy="70" r="8" fill="#7c2d12"/><circle class="plum" cx="140" cy="44" r="8" fill="#7c2d12"/>' +
      lbl(102, 198, 'Không nhãn', 'No label', { size: 21, fill: INK }) +
      '<rect x="210" y="14" width="176" height="226" rx="14" fill="#f8fafc" stroke="' + SLATE + '" stroke-width="2.5"/>' +
      lbl(298, 50, 'Con chọn?', 'Your choice?', { size: 21, fill: SLATE }) +
      lbl(298, 168, '?', '?', { size: 60, fill: SLATE }), 254),
    alt: b('Gói ô mai rách một góc, vỏ không có nhãn; ô bên phải để dấu hỏi.', 'A plum pack with a torn corner and no label; the box on the right shows a question mark.')
  };

  /* Unique summary map layout for s4-food-label: 3 horizontal stacked banners */
  var figSummary = {
    svg: S.card(
      '<rect x="14" y="14" width="372" height="72" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.5"/>' +
      at(24, 26, calendar) + lbl(222, 46, '1. Đọc NSX, HSD, bảo quản', '1. Read MFG, EXP, storage', { size: 21, fill: BLUE }) +
      '<rect x="14" y="98" width="372" height="72" rx="12" fill="#fef2f2" stroke="' + RED + '" stroke-width="2.5"/>' +
      at(24, 112, bulgedCan) + lbl(222, 130, '2. Kín vỏ, bỏ khi phồng móp', '2. Sealed; skip bulged cans', { size: 21, fill: RED }) +
      '<rect x="14" y="182" width="372" height="72" rx="12" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2.5"/>' +
      at(22, 195, apple('#f87171')) + lbl(222, 214, '3. Đồ tươi: màu, mùi, chắc', '3. Fresh: colour, smell, feel', { size: 21, fill: GREEN }), 268),
    alt: b('Sơ đồ 3 băng ngang chọn thực phẩm an toàn: đọc nhãn NSX, HSD và bảo quản; kiểm bao bì kín phẳng; kiểm đồ tươi qua màu, mùi, độ chắc.', 'Three-banner safe food map: read MFG/EXP/storage; check sealed flat packs; check fresh food by colour, smell and feel.')
  };

  KL.registerLesson({
    id: 's4-food-label',
    version: 2,
    minutes: 20,
    summary: b(
      'Hộp sữa còn hạn nhưng vỏ bị phồng có uống được không? Con đọc nhãn thế nào để chọn đồ ăn an toàn?',
      'Is a bulging milk carton safe if it is within date? How do you read labels to pick safe food?'
    ),
    terms: [
      { vi: 'NSX', en: 'MFG date', note: b('Ngày sản xuất (ghi đủ ngày, tháng, năm).', 'Manufacturing date (full day/month/year).') },
      { vi: 'HSD', en: 'EXP date', note: b('Hạn sử dụng; quá mốc này không được dùng nữa.', 'Expiry date; do not consume after this date.') },
      { vi: 'sử dụng tốt nhất trước', en: 'best before', note: b('Mốc đồ ăn còn ngon nhất. Qua ngày này có thể bớt ngon, con hỏi bố mẹ trước khi ăn.', 'The date until which food is at its best. After it, food may be less tasty; ask your parents before eating.') },
      { vi: 'thực phẩm an toàn', en: 'safe food', note: b('Thực phẩm sạch, còn hạn, bao bì nguyên vẹn và rõ nguồn gốc.', 'Clean, in-date food with intact packaging and clear origin.') }
    ],
    videos: [
      vid('Học trực tuyến OLM', b('Khoa học 4: Thực phẩm an toàn (OLM)', 'Grade 4 Science: Safe food (OLM)'), 'nKQhWXpCHMc'),
      vid('Tech12h - Kênh học tập tốt nhất', b('Khoa học 4: Nhận biết thực phẩm an toàn (Tech12h)', 'Grade 4 Science: Recognising safe food (Tech12h)'), 'VXQQpYSOVt0'),
      search('en', b('Cách đọc nhãn hạn sử dụng thực phẩm', 'How to read food expiration dates for kids'), 'food expiration dates best before use by for kids'),
      search('en', b('Năm chìa khoá thực phẩm an toàn của WHO', 'WHO Five Keys to Safer Food'), 'WHO five keys to safer food')
    ],
    steps: {
      hook: {
        scenario: b(
          'Sáng đi học, con mở tủ lạnh thấy hộp sữa tươi ghi HSD 25/10 (giả sử hôm nay là 18/10), nhưng hai bên vỏ hộp bị phồng căng lên.',
          'Before school, you find a milk carton marked EXP 25 Oct (assumed today is 18 Oct), yet both sides of the carton are bulging out.'
        ),
        figure: figHook,
        prompt: b('Con nên quyết định thế nào với hộp sữa bị phồng đó?', 'What should you decide about that bulging milk carton?'),
        options: [
          { text: b('Uống ngay vì còn 7 ngày nữa mới hết hạn', 'Drink it now since 7 days still remain') },
          { text: b('Mở ra ngửi sát, không chua thì uống tiếp', 'Sniff it closely, drink if it is not sour') },
          { text: b('Bỏ đi và báo bố mẹ, không mở nếm hay ngửi', 'Discard and tell parents, never taste or sniff') }
        ],
        answer: 2,
        reveal: b(
          'Hộp phồng báo hiệu bên trong có thể đã hỏng và sinh khí dù chưa tới ngày in trên vỏ. Con không mở nếm hay ngửi sát mà bỏ đi và báo bố mẹ.',
          'A bulging carton warns the milk may have spoiled and built up gas even before the printed date. Never taste or sniff closely—discard it and tell parents.'
        )
      },
      explore: {
        widget: 's4-food-label/fridge-check',
        intro: b(
          'Kiểm tra 4 món trong tủ lạnh (ngày giả sử). Bấm đổi ngày "hôm nay" và xếp từng món vào giỏ phù hợp.',
          'Inspect 4 fridge items (assumed dates). Shift "today" and sort each item into the right basket.'
        ),
        tasks: [
          { id: 'judge-one', auto: true, text: b('Xếp đúng ít nhất 1 món vào giỏ quyết định.', 'Sort at least 1 item into the right basket.') },
          { id: 'shift-day', auto: true, text: b('Bấm nút đổi ngày "hôm nay" để xem hạn còn lại thay đổi.', 'Tap to shift "today" and watch remaining days change.') },
          { id: 'sort-all', auto: true, text: b('Xếp đúng cả 4 món theo ngày đang hiện.', 'Sort all 4 items accurately for the shown date.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: b('Đọc đủ thông tin trên nhãn và vỏ hộp', 'Read the label and inspect the pack'),
            items: [
              { svg: figLabelParts.svg, alt: figLabelParts.alt, text: b('Đọc **NSX**, **HSD**, cách bảo quản và hạn sau khi mở nắp.', 'Read **MFG**, **EXP**, storage rules and after-opening limit.') },
              { svg: figCanCheck.svg, alt: figCanCheck.alt, text: b('Vỏ **phồng**, móp mép, rỉ hay hở nắp: bỏ và báo người lớn.', '**Bulging**, seam-dented, rusty or unsealed packs: discard, tell adults.') },
              { svg: figFresh.svg, alt: figFresh.alt, text: b('Đồ tươi không nhãn: xem màu tươi, không ôi, ấn chắc tay.', 'Fresh unlabelled food: check colour, no foul smell, firm feel.') }
            ]
          },
          {
            type: 'callout',
            kind: 'tip',
            text: b(
              'Nhãn thực phẩm ở Việt Nam ghi theo thứ tự ngày, tháng, năm. “Hạn sử dụng” và “Sử dụng tốt nhất trước” là hai loại mốc khác nhau.',
              'Food labels in Vietnam use day, month, year order. “Expiry date” and “Best before” are two different kinds of date.'
            )
          },
          {
            type: 'check',
            question: {
              id: 's4fl-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: b('Nhãn thực phẩm Việt Nam ghi "HSD: 06/11/2026". Mốc hết hạn là ngày nào?', 'A Vietnamese food label reads "HSD: 06/11/2026". Which expiry date is that?'),
              options: [
                opt('Ngày 11 tháng 6 năm 2026', '11 June 2026', 'Nhãn Việt Nam ghi ngày trước, tháng sau (ngày/tháng/năm), không ghi tháng trước.', 'Vietnamese labels put day before month (day/month/year), not month first.'),
                opt('Ngày 6 tháng 11 năm 2026', '6 November 2026', 'Đúng. Theo thứ tự ngày/tháng/năm, 06/11/2026 là ngày 6 tháng 11 năm 2026.', 'Right. In day/month/year order, 06/11/2026 is 6 November 2026.', true),
                opt('Ngày 20 tháng 11 năm 2026', '20 November 2026', 'Số 20 là phần đầu của năm 2026. Con nhìn lại số đứng đầu tiên chỉ ngày.', '20 is the first part of the year 2026. Look again at the first number for the day.')
              ],
              explain: b('Nhãn hàng hoá Việt Nam ghi ngày trước, tháng sau (ngày/tháng/năm), nên HSD 06/11/2026 là ngày 6 tháng 11 năm 2026.', 'Vietnamese labels use day/month/year order, so HSD 06/11/2026 means 6 November 2026.')
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: b(
              'Không nếm thử và không cúi sát mũi ngửi thực phẩm nghi hỏng hay quá hạn; hãy báo ngay cho bố mẹ kiểm tra.',
              'Never taste or sniff closely any food suspected of spoilage or past its date; ask your parents right away.'
            )
          },
          {
            type: 'check',
            question: {
              id: 's4fl-c2',
              type: 'mcq',
              kind: 'explain',
              prompt: b('Hộp sữa còn hạn 2 tháng nhưng đã mở nắp 4 ngày (nhãn ghi sau mở dùng 2 ngày). Con làm gì?', 'A milk carton has 2 months before EXP but was opened 4 days ago (limit: 2 days). What now?'),
              options: [
                opt('Báo bố mẹ, không uống nữa', 'Tell parents and stop drinking it', 'Đúng. Khi đã mở nắp, không khí lọt vào nên phải tuân theo hạn sau khi mở.', 'Right. Once opened, air enters so the after-opening limit applies.', true),
                opt('Uống tiếp cho tới ngày in trên vỏ', 'Keep drinking until the printed date', 'HSD in trên vỏ chỉ áp dụng khi hộp chưa mở và bảo quản đúng điều kiện.', 'Printed EXP only applies while the carton remains sealed.'),
                opt('Đun sôi lại rồi uống tiếp', 'Boil it again and keep drinking', 'Đun lại không đảm bảo loại bỏ hết độc tố nếu sữa đã hỏng; quá hạn mở thì bỏ.', 'Reheating may not remove spoilage toxins; discard once past the opened limit.')
              ],
              explain: b('Sau khi mở nắp, thực phẩm dễ hỏng nhanh hơn nên luôn làm theo hướng dẫn "sau khi mở" trên nhãn.', 'Once opened, food spoils faster, so always follow the after-opening instruction.')
            }
          }
        ]
      },
      summary: {
        figure: figSummary,
        keyPoints: [
          { svg: figLabelParts.svg, alt: figLabelParts.alt, text: b('Đọc kỹ NSX, HSD và cách bảo quản.', 'Check MFG, EXP and storage rules.') },
          { svg: figCanCheck.svg, alt: figCanCheck.alt, text: b('Bao bì phồng, móp mép thì bỏ.', 'Discard bulging or seam-dented cans.') },
          { svg: figFresh.svg, alt: figFresh.alt, text: b('Đồ tươi: xem màu, mùi, độ chắc.', 'Fresh food: check colour, smell, firmness.') }
        ],
        links: [
          { lesson: 's4-nutrition-diseases', note: b('Bài trước: ăn thiếu hay thừa chất thì sinh bệnh. Bài này: thức ăn còn phải an toàn và còn hạn.', 'Previous lesson: lacking or excess nutrients harms health. Here: food must also be safe and in date.') },
          { lesson: 's3-breakfast-budget', note: b('Bài Bữa sáng đủ chất: chọn đủ nhóm chất cho bữa ăn. Bài này giúp con chọn đúng thực phẩm còn hạn và an toàn.', 'Balanced breakfast: pick nutritious groups. This lesson helps ensure those foods are safe and in date.') },
          { lesson: 's3-harmful', note: b('Bài Phòng tránh chất có hại: từ chối kẹo lạ. Bài này xem kĩ thêm nhãn và vỏ gói.', 'Harmful substances: refuse unknown sweets. This lesson adds checking the label and the pack.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 's4fl-p1',
            type: 'mcq',
            kind: 'find-error',
            prompt: b('Bánh quy ghi “Sử dụng tốt nhất trước 12/03”, sữa chua ghi “HSD 12/03”. Ngày 13/03, Lan vứt cả hai. Lan vứt vội món nào?', 'Biscuits say “Best before 12 Mar”, yogurt says “EXP 12 Mar”. On 13 Mar Lan throws both away. Which one was thrown away too soon?'),
            options: [
              opt('Bánh quy', 'The biscuits', 'Đúng rồi. “Sử dụng tốt nhất trước” nói về lúc bánh ngon nhất. Qua ngày đó bánh có thể bớt ngon, nên hỏi bố mẹ trước khi bỏ hay ăn.', 'Yes. “Best before” is about when the biscuits taste best. After that they may be less tasty, so ask your parents before throwing them away or eating them.', true),
              opt('Sữa chua', 'The yogurt', '“HSD” là hạn sử dụng. Qua ngày đó thì không ăn nữa, bỏ là đúng.', '“EXP” is the expiry date. Past it you do not eat the food, so throwing it away is right.'),
              opt('Cả hai món', 'Both foods', 'Hai dòng chữ trên nhãn không giống nhau. Con đọc lại nhãn sữa chua.', 'The two labels do not say the same thing. Read the yogurt label again.')
            ],
            explain: b('“Hạn sử dụng” là mốc không dùng nữa. “Sử dụng tốt nhất trước” là mốc ngon nhất. Con luôn hỏi bố mẹ khi đã qua ngày ghi trên nhãn.', '“Expiry date” means do not use it after that day. “Best before” means best quality until that day. Always ask your parents once a date has passed.')
          },
          {
            id: 's4fl-p2',
            type: 'mcq',
            kind: 'real-world',
            figure: figTwoYogurt,
            prompt: b('Hôm nay 14/03. Hai hộp sữa chua kín để tủ mát như hình. Con nên ăn hộp nào trước, hộp đó còn mấy ngày?', 'Today is 14 Mar. Two sealed yogurts are in the fridge, as shown. Which do you eat first, and how many days are left on it?'),
            options: [
              opt('Hộp B, còn 8 ngày', 'Cup B, 8 days left', 'Ăn hộp hạn xa trước dễ khiến hộp sắp hết hạn bị quá ngày và lãng phí.', 'Eating the later-expiring cup first risks letting the sooner one expire.'),
              opt('Hộp A, còn 3 ngày', 'Cup A, 3 days left', 'Đúng. 17 − 14 = 3 ngày; ưu tiên dùng món sắp hết hạn trước để tránh lãng phí.', 'Right. 17 − 14 = 3 days left; eat the sooner-expiring item first.', true),
              opt('Hộp A, còn 4 ngày', 'Cup A, 4 days left', 'Hộp A đúng rồi, nhưng con tính lại hiệu 17 − 14 xem còn mấy ngày.', 'Box A is right, but recalculate 17 − 14 to see how many days are left.')
            ],
            explain: b('Cả hai hộp đều còn hạn (14/03 < 17/03 < 22/03). Hộp A chỉ còn 17 − 14 = 3 ngày nên ăn trước.', 'Both are in date; Cup A has 17 − 14 = 3 days left, so eat it first.')
          },
          {
            id: 's4fl-p3',
            type: 'classify',
            kind: 'explain',
            prompt: b('Phân loại các thực phẩm sau vào nhóm Chọn mua / dùng hay Không chọn / bỏ đi.', 'Sort each food item into Safe to buy / use or Do not buy / discard.'),
            buckets: [
              { id: 'ok', label: b('Chọn mua / dùng', 'Safe to buy / use') },
              { id: 'no', label: b('Không chọn / bỏ đi', 'Do not buy / discard') }
            ],
            items: [
              { text: b('Bó rau xanh tươi, không dập nát, mua ở quầy sạch', 'Crisp green vegetables from a clean stall'), bucket: 'ok', feedback: b('Rau tươi, sạch, không héo úa hay mùi lạ là dấu hiệu an toàn.', 'Fresh, crisp vegetables with no spoilage signs are safe choices.') },
              { text: b('Gói bánh quy bị rách mép, kiến bò vào bên trong', 'Biscuit pack with a torn seam and ants inside'), bucket: 'no', feedback: b('Bao bì đã rách hở khiến bụi bẩn và côn trùng lọt vào, không nên ăn.', 'A torn pack lets dirt and insects inside, so do not eat it.') },
              { text: b('Miếng thịt đổi màu xám, sờ vào thấy nhớt dính tay', 'Greyish meat that feels slimy to the touch'), bucket: 'no', feedback: b('Đổi màu và có nhớt là dấu hiệu thịt đã hỏng, báo người lớn bỏ đi.', 'Discolouration and slime show spoilage; tell an adult to discard it.') },
              { text: b('Lọ mứt nắp kín chặt, còn hạn và để nơi khô ráo', 'Tightly sealed jam jar, in date in a dry spot'), bucket: 'ok', feedback: b('Đủ dấu hiệu an toàn: còn hạn, nắp kín chặt và bảo quản đúng.', 'Meets safety checks: in date, sealed tight and stored right.') }
            ],
            explain: b('Thực phẩm an toàn cần nguyên vẹn, tươi sạch, đúng điều kiện bảo quản và rõ nguồn gốc.', 'Safe food is intact, fresh, properly stored and from a reliable source.')
          },
          {
            id: 's4fl-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: b('Hai con cá cùng loại. Cá A nhỏ, mắt trong, mang đỏ. Cá B to, rẻ, mắt đục, mang thâm. Nên chọn con nào?', 'Fish A is small, with clear eyes and red gills. Fish B is big and cheap, with cloudy eyes and dark gills. Which is better?'),
            options: [
              opt('Cá A, dù nhỏ hơn', 'Fish A, though it is smaller', 'Đúng rồi. Mắt trong, mang đỏ là dấu hiệu cá còn tươi.', 'Yes. Clear eyes and red gills are signs of fresh fish.', true),
              opt('Cá B, vì vừa to vừa rẻ', 'Fish B, as it is big and cheap', 'To và rẻ không cho biết cá còn tươi. Mắt đục, mang thâm là cá đã ươn.', 'Big and cheap does not mean fresh. Cloudy eyes and dark gills mean it is going bad.'),
              opt('Con nào cũng được, về nấu chín', 'Either one, it will be cooked', 'Nấu chín không làm cá ươn thành cá tươi. Nên chọn cá tươi từ đầu.', 'Cooking does not make bad fish fresh. Choose fresh fish from the start.')
            ],
            explain: b('Cá tươi có mắt trong, mang đỏ, thịt chắc. Con quan sát rồi hỏi người lớn.', 'Fresh fish has clear eyes, red gills and firm flesh. Look closely and ask an adult.')
          },
          {
            id: 's4fl-p5',
            type: 'mcq',
            kind: 'find-error',
            prompt: b('Hộp pate đã quá HSD 1 ngày. Minh không thấy mùi lạ nên bảo: “Vẫn ăn được.” Minh nhầm ở đâu?', 'A pate can is 1 day past EXP. Minh notices no odd smell and says: “It is still fine to eat.” What is the mistake?'),
            options: [
              opt('Không có mùi lạ chưa chắc đã an toàn', 'No odd smell does not mean it is safe', 'Đúng rồi. Vi khuẩn có thể có sẵn mà không gây mùi. Quá HSD thì báo người lớn bỏ đi.', 'Yes. Germs can be there without any smell. Past EXP, tell an adult and throw it away.', true),
              opt('Phải nếm thử một miếng thì mới biết', 'You must taste a bit to find out', 'Không nếm đồ quá hạn. Một miếng cũng có thể gây đau bụng.', 'Never taste expired food. Even one bite can make you ill.'),
              opt('Hâm nóng lại rồi mới ăn được', 'It is only safe once you reheat it', 'Hâm nóng không chắc làm đồ quá hạn an toàn trở lại.', 'Reheating cannot be trusted to make expired food safe again.')
            ],
            explain: b('Mũi không nhận ra hết vi khuẩn. Đồ quá HSD thì không ăn, dù không có mùi lạ.', 'Your nose cannot detect every germ. Do not eat food past its EXP, even with no odd smell.')
          }
        ]
      },
      apply: {
        intro: b('Vận dụng cách đọc nhãn và kiểm tra thực phẩm vào tình huống đi mua sắm cùng gia đình.', 'Apply label reading and food checks to real family shopping.'),
        questions: [
          {
            id: 's4fl-a1',
            type: 'mcq',
            kind: 'real-world',
            figure: figBreadBags,
            prompt: b('Hôm nay 26/09, nhà con mua bánh mì để ăn sáng 30/09. Con xem nhãn hai túi trên hình rồi chọn thế nào?', 'Today is 26 Sep. Your family is buying bread for breakfast on 30 Sep. Read the two labels in the picture. Which do you choose?'),
            options: [
              opt('Chọn Túi 1', 'Choose Bag 1', 'Túi 1 hết hạn ngày 28/09, tức là đã quá hạn trước bữa sáng 30/09.', 'Bag 1 expires on 28 Sep, before your planned 30 Sep breakfast.'),
              opt('Chọn Túi 2', 'Choose Bag 2', 'Đúng. Tháng 9 có 30 ngày nên Túi 2 (HSD 02/10) còn hạn qua ngày 30/09, còn Túi 1 đã hết hạn từ 28/09.', 'Right. September has 30 days, so Bag 2 (EXP 02 Oct) stays in date past 30 Sep, while Bag 1 expires on 28 Sep.', true),
              opt('Chọn túi nào cũng được', 'Choose either bag', 'Con so ngày 30/09 với HSD của từng túi: có một túi hết hạn trước ngày đó.', 'Compare 30 Sep with each EXP: one bag expires before that day.')
            ],
            explain: b('So HSD với ngày dự định ăn (30/09): Túi 1 hết hạn trước ngày ăn (28/09), Túi 2 còn hạn qua ngày ăn (02/10).', 'Compare EXP with planned eat date (30 Sep): Bag 1 expires before it (28 Sep); Bag 2 lasts past it (02 Oct).')
          },
          {
            id: 's4fl-a2',
            type: 'mcq',
            kind: 'connect',
            figure: figConnect,
            prompt: b('Gói ô mai rách vỏ, không nhãn. Cô bán hàng bảo “mới làm hôm qua”. Con nhớ bài kẹo lạ rồi quyết định thế nào?', 'A torn plum pack has no label. The seller says “made yesterday”. Remember the unknown sweets: what do you do?'),
            options: [
              opt('Cảm ơn cô và không mua gói đó', 'Say thank you and do not buy it', 'Đúng rồi. Lời nói không thay được nhãn. Vỏ rách thì bụi và vi khuẩn dễ lọt vào.', 'Yes. Words do not replace a label. Dust and germs easily get in through a torn pack.', true),
              opt('Mua, vì cô bán hàng nói mới làm', 'Buy it, since the seller says it is new', 'Không có nhãn thì con không kiểm tra được lời cô nói.', 'With no label you cannot check what the seller says.'),
              opt('Mua về rồi cất ngay vào tủ lạnh', 'Buy it and put it in the fridge', 'Tủ lạnh không làm đồ rách vỏ, không rõ nguồn trở nên an toàn.', 'A fridge does not make torn, unlabelled food safe.')
            ],
            explain: b('Không có nhãn thì không biết ngày làm, hạn dùng và nơi làm, nên không mua.', 'With no label you cannot know the dates or the maker, so do not buy it.')
          },
          {
            id: 's4fl-a3',
            type: 'open',
            kind: 'real-world',
            prompt: b('Mẹ mua hộp nước trái cây lớn có dòng "Bảo quản lạnh sau khi mở, dùng trong 3 ngày". Em của con định để trên bàn học đến cuối tuần uống dần. Con giải thích thế nào cho em?', 'Your parent buys a juice carton marked "Keep chilled after opening, use within 3 days". Your sibling wants to leave it on a desk until the weekend. How do you explain?'),
            points: [
              b('Hạn in trên vỏ chỉ đúng khi hộp còn kín; đã mở nắp phải theo hạn sau khi mở.', 'The printed date only applies while sealed; once opened, follow the after-opening rule.'),
              b('Cần cất hộp vào ngăn mát tủ lạnh ngay sau khi rót, không để ngoài bàn học.', 'Keep the carton in the fridge right after pouring, not out on a desk.'),
              b('Chỉ uống trong vòng 3 ngày sau khi mở; quá 3 ngày thì báo bố mẹ bỏ đi, không nếm thử.', 'Drink it within 3 days of opening; past 3 days, tell parents to discard it without tasting.')
            ],
            model: b(
              'Khi đã mở nắp, hạn in trên vỏ không còn đúng nữa. Em cần cất hộp nước vào ngăn mát tủ lạnh ngay sau khi rót và uống hết trong 3 ngày theo nhãn; nếu để trên bàn học tới cuối tuần, nước dễ hỏng và gây đau bụng.',
              'Once opened, the printed expiry no longer applies. Put the juice in the fridge right after pouring and finish it within 3 days as labelled; leaving it on a desk until the weekend can spoil it and cause illness.'
            ),
            explain: b('Luôn tuân theo cả hai dòng trên nhãn sau khi mở: điều kiện bảo quản lạnh và số ngày dùng tối đa.', 'Always follow both opened-pack rules: chilled storage and maximum days to consume.')
          }
        ],
        mission: b(
          'Cùng bố mẹ mở tủ lạnh ở nhà, đọc NSX, HSD của 3 hộp đồ ăn và xếp món sắp hết hạn ra phía trước. Nếu gặp món nghi hỏng, không nếm hay ngửi sát mà báo bố mẹ.',
          'With your parents, read MFG and EXP dates on 3 fridge items and place the soonest-expiring one in front. If anything looks spoiled, tell parents without tasting or sniffing.'
        )
      },
      review: {
        cards: [
          { id: 's4fl-r1', front: b('NSX và HSD trên nhãn thực phẩm Việt Nam ghi theo thứ tự nào?', 'What date order do NSX (MFG) and HSD (EXP) follow on Vietnamese labels?'), back: b('NSX là ngày sản xuất; HSD là hạn sử dụng, ghi theo thứ tự ngày/tháng/năm.', 'NSX is manufacturing date; HSD is expiry date, in day/month/year order.') },
          { id: 's4fl-r2', front: b('"Sử dụng tốt nhất trước" (Best before) khác "Hạn sử dụng" (HSD) chỗ nào?', 'How does "Best before" differ from "Expiry date" (HSD)?'), back: b('Quá HSD thì không dùng nữa. Qua ngày “tốt nhất trước” thì đồ có thể bớt ngon, con hỏi bố mẹ.', 'Past the expiry date, do not use it. Past “best before”, food may be less tasty: ask your parents.') },
          { id: 's4fl-r3', front: b('Hộp còn hạn nhưng bị phồng hoặc móp sâu mép thì làm sao?', 'What if an in-date carton or can is bulging or seam-dented?'), back: b('Bỏ đi và báo người lớn, tuyệt đối không nếm hay cúi sát ngửi.', 'Discard it and tell an adult; never taste or sniff closely.') },
          { id: 's4fl-r4', front: b('Sau khi mở nắp hộp sữa, con xem mốc hạn nào?', 'After opening a milk carton, which limit do you follow?'), back: b('Theo dòng hướng dẫn "sau khi mở" và cách bảo quản trên nhãn.', 'Follow the "after opening" days and storage rule on the label.') },
          { id: 's4fl-r5', front: b('Làm sao chọn thực phẩm tươi khi không có nhãn in?', 'How do you check fresh food that has no printed label?'), back: b('Nhìn màu tự nhiên, không có mùi ôi, ấn thấy chắc tay và chọn nơi bán sạch.', 'Check natural colour, no foul smell, firm feel and a clean reliable source.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
