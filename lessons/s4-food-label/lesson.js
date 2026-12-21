/* s4-food-label · Hộp sữa này còn uống được không? (Khoa học 4, CT GDPT 2018).
 * Original Vietnamese-English lesson, inline SVGs via KL.svg, widget s4-food-label/fridge-check.
 * Grounded in CT GDPT 2018 (TT 32/2018/TT-BGDĐT), Nghị định 43/2017/NĐ-CP & 111/2021/NĐ-CP,
 * USDA FSIS Shelf-Stable Food Safety (2024), WHO Five Keys to Safer Food Manual (2006).
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;
  var INK = '#1e293b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#0284c7', AMBER = '#b45309', SLATE = '#475569';

  function b(vi, en) { return { vi: vi, en: en }; }
  function lbl(x, y, vi, en, o) {
    o = o || {};
    return S.t(x, y, vi, en, { size: o.size || 21, weight: o.weight || 800, fill: o.fill || INK, anchor: o.anchor || 'middle' });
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

  /* ---------- SVG figures (viewBox 400 wide, font >= 21, Rule 91 box-fit verified) ---------- */
  var figHook = {
    svg: S.card(
      '<rect x="14" y="14" width="372" height="202" rx="14" fill="#fef2f2" stroke="#fca5a5" stroke-width="2.5"/>' +
      '<path class="obj-carton" d="M54,60 Q40,114 54,168 L138,168 Q152,114 138,60 Z" fill="#fff" stroke="' + RED + '" stroke-width="3"/>' +
      '<polygon points="54,60 96,34 138,60" fill="#fee2e2" stroke="' + RED + '" stroke-width="3"/>' +
      lbl(96, 118, 'Phồng', 'Swollen', { size: 21, fill: RED }) +
      '<rect x="166" y="34" width="206" height="162" rx="12" fill="#fff" stroke="#cbd5e1" stroke-width="2.5"/>' +
      lbl(269, 76, 'Hôm nay: 18/10', 'Today: 18 Oct', { size: 21, fill: SLATE }) +
      lbl(269, 126, 'HSD: 25/10', 'Exp: 25 Oct', { size: 21, fill: BLUE }) +
      lbl(269, 174, 'Vỏ phồng căng', 'Bulging carton', { size: 21, fill: RED }), 230),
    alt: b('Hộp sữa bị phồng căng hai bên dù nhãn ghi hạn sử dụng 25/10 và giả sử hôm nay là 18/10.', 'A milk carton bulging at the sides even though the label reads Exp 25 Oct and today is 18 Oct.')
  };

  var figLabelParts = {
    svg: S.card(
      '<rect x="14" y="14" width="372" height="226" rx="14" fill="#f0f9ff" stroke="#38bdf8" stroke-width="2.5"/>' +
      '<rect x="28" y="28" width="344" height="52" rx="10" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>' +
      lbl(200, 61, 'NSX · HSD (ngày/tháng/năm)', 'MFG · EXP (day/month/year)', { size: 21, fill: BLUE }) +
      '<rect x="28" y="94" width="344" height="52" rx="10" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.5"/>' +
      lbl(200, 127, 'Bảo quản: giữ lạnh', 'Storage: keep chilled', { size: 21, fill: GREEN }) +
      '<rect x="28" y="160" width="344" height="52" rx="10" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2.5"/>' +
      lbl(200, 193, 'Mở nắp: dùng sớm', 'Opened: use soon', { size: 21, fill: AMBER }), 254),
    alt: b('Ba dòng chính trên nhãn thực phẩm: NSX và HSD theo ngày/tháng/năm, điều kiện bảo quản, và hạn sau khi mở nắp.', 'Three key lines on a food label: MFG and EXP dates, storage condition, and after-opening limit.')
  };

  var figCanCheck = {
    svg: S.card(
      '<rect x="14" y="14" width="178" height="206" rx="12" fill="#f0fdf4" stroke="#86efac" stroke-width="2.5"/>' +
      '<rect class="obj-can-ok" x="63" y="42" width="80" height="84" rx="10" fill="#e2e8f0" stroke="' + GREEN + '" stroke-width="3"/>' +
      '<ellipse cx="103" cy="42" rx="40" ry="10" fill="#cbd5e1" stroke="' + GREEN + '" stroke-width="2.5"/>' +
      lbl(103, 168, 'Kín, phẳng', 'Sealed, flat', { size: 21, fill: GREEN }) +
      '<rect x="208" y="14" width="178" height="206" rx="12" fill="#fef2f2" stroke="#fca5a5" stroke-width="2.5"/>' +
      '<path class="obj-can-bad" d="M257,46 Q297,24 337,46 L337,126 L257,126 Z" fill="#fee2e2" stroke="' + RED + '" stroke-width="3"/>' +
      '<path d="M257,74 L274,84 L257,96" fill="none" stroke="' + RED + '" stroke-width="3"/>' +
      lbl(297, 168, 'Phồng, móp', 'Bulged, dented', { size: 21, fill: RED }), 234),
    alt: b('So sánh lon đồ hộp bên trái kín phẳng an toàn và lon bên phải bị phồng nắp, móp sâu mép.', 'Comparison of a flat sealed can on the left versus a bulging, deeply dented can on the right.')
  };

  var figFresh = {
    svg: S.card(
      '<rect x="12" y="14" width="376" height="202" rx="14" fill="#f0fdf4" stroke="#86efac" stroke-width="2.5"/>' +
      '<rect x="22" y="30" width="116" height="168" rx="10" fill="#fff" stroke="' + GREEN + '" stroke-width="2.5"/>' +
      '<circle cx="80" cy="84" r="24" fill="#4ade80" stroke="' + GREEN + '" stroke-width="2.5"/>' +
      lbl(80, 152, 'Màu tươi', 'Fresh', { size: 21, fill: GREEN }) +
      '<rect x="142" y="30" width="116" height="168" rx="10" fill="#fff" stroke="' + BLUE + '" stroke-width="2.5"/>' +
      '<path d="M180,96 Q200,66 220,96" fill="none" stroke="' + BLUE + '" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M188,76 Q200,56 212,76" fill="none" stroke="' + BLUE + '" stroke-width="3.5" stroke-linecap="round"/>' +
      lbl(200, 152, 'Không ôi', 'No odor', { size: 21, fill: BLUE }) +
      '<rect x="262" y="30" width="116" height="168" rx="10" fill="#fff" stroke="' + AMBER + '" stroke-width="2.5"/>' +
      '<rect x="298" y="64" width="44" height="40" rx="10" fill="#fde68a" stroke="' + AMBER + '" stroke-width="2.5"/>' +
      lbl(320, 152, 'Chắc tay', 'Firm', { size: 21, fill: AMBER }), 230),
    alt: b('Ba dấu hiệu chọn thực phẩm tươi không có nhãn: màu sắc tươi tự nhiên, không có mùi ôi, sờ thấy chắc đàn hồi.', 'Three checks for fresh unlabelled food: natural color, no off smell, and firm texture.')
  };

  var figTwoYogurt = {
    svg: S.card(
      '<rect x="14" y="14" width="372" height="214" rx="14" fill="#f8fafc" stroke="#94a3b8" stroke-width="2.5"/>' +
      lbl(200, 48, 'Hôm nay: 14/03 (giả sử)', 'Today: 14 Mar (assumed)', { size: 21, fill: SLATE }) +
      '<rect class="obj-box-a" x="28" y="80" width="164" height="132" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.5"/>' +
      lbl(110, 122, 'Hộp A (kín)', 'Cup A (sealed)', { size: 21, fill: BLUE }) +
      lbl(110, 174, 'HSD: 17/03', 'EXP: 17 Mar', { size: 21, fill: INK }) +
      '<rect class="obj-box-b" x="208" y="80" width="164" height="132" rx="12" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2.5"/>' +
      lbl(290, 122, 'Hộp B (kín)', 'Cup B (sealed)', { size: 21, fill: GREEN }) +
      lbl(290, 174, 'HSD: 22/03', 'EXP: 22 Mar', { size: 21, fill: INK }), 242),
    alt: b('Hai hộp sữa chua kín trong tủ mát vào ngày giả sử 14/03: Hộp A có HSD 17/03, Hộp B có HSD 22/03.', 'Two sealed yogurt cups on assumed date 14 Mar: Cup A EXP 17 Mar, Cup B EXP 22 Mar.')
  };

  var figBreadBags = {
    svg: S.card(
      '<rect x="14" y="14" width="372" height="214" rx="14" fill="#fffbeb" stroke="#fbbf24" stroke-width="2.5"/>' +
      lbl(200, 48, 'Mua: 26/09 · Ăn: 30/09', 'Buy: 26 Sep · Eat: 30 Sep', { size: 21, fill: AMBER }) +
      '<rect class="obj-bag-1" x="28" y="80" width="164" height="132" rx="12" fill="#fff" stroke="#cbd5e1" stroke-width="2.5"/>' +
      lbl(110, 122, 'Túi 1 (kín)', 'Bag 1 (sealed)', { size: 21, fill: INK }) +
      lbl(110, 174, 'HSD: 28/09', 'EXP: 28 Sep', { size: 21, fill: RED }) +
      '<rect class="obj-bag-2" x="208" y="80" width="164" height="132" rx="12" fill="#fff" stroke="' + GREEN + '" stroke-width="2.5"/>' +
      lbl(290, 122, 'Túi 2 (kín)', 'Bag 2 (sealed)', { size: 21, fill: INK }) +
      lbl(290, 174, 'HSD: 02/10', 'EXP: 02 Oct', { size: 21, fill: GREEN }), 242),
    alt: b('Hai túi bánh mì kín mua ngày giả sử 26/09, dự định ăn sáng 30/09: Túi 1 HSD 28/09, Túi 2 HSD 02/10.', 'Two sealed bread bags bought on assumed date 26 Sep for 30 Sep breakfast: Bag 1 EXP 28 Sep, Bag 2 EXP 02 Oct.')
  };

  var figConnect = {
    svg: S.card(
      '<rect x="14" y="14" width="176" height="198" rx="14" fill="#fef2f2" stroke="' + RED + '" stroke-width="2.5"/>' +
      lbl(102, 54, 'Gói lạ rách', 'Torn snack', { size: 21, fill: RED }) +
      lbl(102, 114, 'Không nhãn', 'No label', { size: 21, fill: INK }) +
      lbl(102, 166, 'Không rõ nơi', 'No origin', { size: 21, fill: SLATE }) +
      '<rect x="210" y="14" width="176" height="198" rx="14" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2.5"/>' +
      lbl(298, 54, 'Đồ an toàn', 'Safe food', { size: 21, fill: GREEN }) +
      lbl(298, 114, 'Rõ NSX, HSD', 'Clear dates', { size: 21, fill: INK }) +
      lbl(298, 166, 'Bao bì kín', 'Sealed pack', { size: 21, fill: SLATE }), 228),
    alt: b('So sánh gói đồ ăn vặt rách không có nhãn nguồn gốc bên trái và thực phẩm bao bì kín rõ NSX, HSD bên phải.', 'Comparison of a torn unlabelled snack pack on the left versus a sealed package with clear dates on the right.')
  };

  /* Unique summary map layout for s4-food-label: 3 horizontal stacked banners */
  var figSummary = {
    svg: S.card(
      '<rect x="14" y="14" width="372" height="72" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.5"/>' +
      lbl(200, 56, '1. Đọc NSX, HSD, bảo quản', '1. Read MFG, EXP, storage', { size: 21, fill: BLUE }) +
      '<rect x="14" y="98" width="372" height="72" rx="12" fill="#fef2f2" stroke="' + RED + '" stroke-width="2.5"/>' +
      lbl(200, 140, '2. Kín vỏ, bỏ khi phồng móp', '2. Sealed; skip bulged cans', { size: 21, fill: RED }) +
      '<rect x="14" y="182" width="372" height="72" rx="12" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2.5"/>' +
      lbl(200, 224, '3. Đồ tươi: màu, mùi, độ chắc', '3. Fresh: colour, smell, feel', { size: 21, fill: GREEN }), 268),
    alt: b('Sơ đồ 3 băng ngang chọn thực phẩm an toàn: đọc nhãn NSX, HSD và bảo quản; kiểm bao bì kín phẳng; kiểm đồ tươi qua màu, mùi, độ chắc.', 'Three-banner safe food map: read MFG/EXP/storage; check sealed flat packs; check fresh food by colour, smell and feel.')
  };

  KL.registerLesson({
    id: 's4-food-label',
    version: 1,
    minutes: 20,
    summary: b(
      'Hộp sữa còn hạn nhưng vỏ bị phồng có uống được không? Con đọc nhãn thế nào để chọn đồ ăn an toàn?',
      'Is a bulging milk carton safe if it is within date? How do you read labels to pick safe food?'
    ),
    terms: [
      { vi: 'NSX', en: 'MFG date', note: b('Viết tắt của Ngày sản xuất trên nhãn hàng hoá.', 'Short for manufacturing date on a food label.') },
      { vi: 'HSD', en: 'EXP date', note: b('Viết tắt của Hạn sử dụng; quá mốc này không nên ăn uống.', 'Short for expiry date; do not consume after this date.') },
      { vi: 'sử dụng tốt nhất trước', en: 'best before', note: b('Một kiểu ghi hạn sử dụng đánh dấu mốc chất lượng tốt nhất theo NĐ 43/2017.', 'A type of expiry date marking peak quality under labeling rules.') },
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
          { text: b('Uống ngay vì còn 7 ngày nữa mới hết hạn', 'Drink it now since 7 days remain') },
          { text: b('Mở ra ngửi, không chua thì uống tiếp', 'Smell it and drink if not sour') },
          { text: b('Bỏ đi và báo bố mẹ, không nếm thử', 'Discard and tell parents') }
        ],
        answer: 2,
        reveal: b(
          'Hộp bị phồng báo hiệu bên trong có thể đã hỏng và sinh khí dù chưa tới ngày in trên vỏ. Con bỏ ngay và báo bố mẹ, không nếm thử.',
          'A bulging carton warns that the food inside may have spoiled and built up gas even before the printed date. Discard it and tell your parents without tasting.'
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
              { svg: figCanCheck.svg, alt: figCanCheck.alt, text: b('Còn hạn mà hộp **phồng**, móp mép, rỉ hay hở nắp đều bỏ.', 'Even in date, discard **bulging**, deeply dented, rusty or unsealed packs.') },
              { svg: figFresh.svg, alt: figFresh.alt, text: b('Đồ tươi không nhãn: xem màu, ngửi mùi, sờ chắc tay.', 'Fresh unlabelled food: check color, smell and firmness.') }
            ]
          },
          {
            type: 'callout',
            kind: 'tip',
            text: b(
              'Theo Nghị định 43/2017/NĐ-CP (Điều 14), ngày trên nhãn Việt Nam ghi theo thứ tự ngày/tháng/năm. Còn USDA FSIS khuyên bỏ ngay lon phồng hoặc móp sâu ở mép ghép.',
              'Under Vietnam Decree 43/2017/ND-CP (Art. 14), label dates follow day/month/year order. USDA FSIS advises discarding any swollen can or one deeply dented on a seam.'
            )
          },
          {
            type: 'check',
            question: {
              id: 's4fl-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: b('Trên nhãn hộp bánh ghi "NSX: 05/04/2026" và "HSD: 05/10/2026". Dòng nào cho biết mốc thời gian không nên dùng nữa?', 'A biscuit box reads "NSX: 05/04/2026" and "HSD: 05/10/2026". Which line tells you when to stop eating it?'),
              options: [
                opt('NSX: 05/04/2026 vì đó là ngày đóng gói xong', 'NSX: 05/04/2026 because it is the packing date', 'NSX là ngày sản xuất ra sản phẩm, chưa phải mốc hết hạn sử dụng.', 'NSX is the manufacturing date, not the expiry limit.'),
                opt('HSD: 05/10/2026 vì đó là hạn sử dụng', 'HSD: 05/10/2026 because it is the expiry date', 'Đúng. HSD (hoặc HD) là hạn sử dụng; qua ngày này không nên ăn uống.', 'Right. HSD is the expiry date; stop consuming after this date.', true),
                opt('Cả hai dòng đều chỉ ngày nhập hàng về siêu thị', 'Both lines only show the store delivery date', 'Không phải ngày nhập kho; NSX là ngày sản xuất còn HSD là hạn sử dụng.', 'Neither is a delivery date; NSX is made date and HSD is expiry.')
              ],
              explain: b('NSX là ngày sản xuất, HSD là hạn sử dụng theo thứ tự ngày/tháng/năm (Điều 14 Nghị định 43/2017/NĐ-CP).', 'NSX is manufacturing date and HSD is expiry date in day/month/year order.')
            }
          },
          {
            type: 'callout',
            kind: 'myth',
            text: b(
              '“Cất tủ lạnh thì để bao lâu cũng được.” Sai. Lạnh chỉ làm chậm hỏng, vẫn phải xem HSD.',
              '“Refrigerated food lasts forever.” Wrong. Cold only slows spoilage; always check the expiry date.'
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
                opt('Bỏ đi vì đã quá hạn sau khi mở nắp', 'Discard it since it passed the opened limit', 'Đúng. Khi đã mở nắp, không khí lọt vào nên phải tuân theo hạn sau khi mở.', 'Right. Once opened, air enters so the after-opening limit applies.', true),
                opt('Uống hết vì HSD in trên vỏ vẫn còn 2 tháng', 'Drink it because printed EXP is 2 months away', 'HSD in trên vỏ chỉ áp dụng khi hộp chưa mở và bảo quản đúng điều kiện.', 'Printed EXP only applies while the carton remains sealed.'),
                opt('Đun sôi thật lâu rồi uống lại vào buổi tối', 'Boil it hard and drink it tonight instead', 'Đun lại không đảm bảo loại bỏ hết độc tố nếu sữa đã hỏng; quá hạn mở thì bỏ.', 'Reheating may not remove spoilage toxins; discard once past the opened limit.')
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
          { svg: figFresh.svg, alt: figFresh.alt, text: b('Đồ tươi xem màu, mùi và độ chắc.', 'Fresh food: check color, smell, firmness.') }
        ],
        links: [
          { lesson: 's4-nutrition-diseases', note: b('Bài trước: ăn thiếu hay thừa chất thì sinh bệnh. Bài này: thức ăn còn phải an toàn và còn hạn.', 'Previous lesson: lacking or excess nutrients harms health. Here: food must also be safe and in date.') },
          { lesson: 's3-breakfast-budget', note: b('Bài Bữa sáng đủ chất: chọn đủ nhóm chất cho bữa ăn. Bài này giúp con chọn đúng thực phẩm còn hạn và an toàn.', 'Balanced breakfast: pick nutritious groups. This lesson helps ensure those foods are safe and in date.') },
          { lesson: 's3-harmful', note: b('Bài Phòng tránh chất có hại: từ chối kẹo lạ không rõ nguồn. Với mọi thực phẩm, cũng tránh đồ rách vỏ, không nhãn.', 'Harmful substances: refuse unknown treats. Apply the same habit to torn or unlabelled food.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 's4fl-p1',
            type: 'mcq',
            kind: 'find-error',
            prompt: b('Lan nói: "Gói bánh quy ghi Sử dụng tốt nhất trước 12/03 thì qua ngày 13/03 chắc chắn gây độc ngay như thịt ôi." Lan nhầm ở đâu?', 'Lan says: "Biscuits marked Best before 12 Mar turn instantly toxic on 13 Mar like spoiled meat." What is her mistake?'),
            options: [
              opt('Quá mốc là hết hạn, nhưng không phải độc ngay', 'Past date means expired, not instant poison', 'Đúng. Theo Phụ lục III Nghị định 43/2017/NĐ-CP (sửa đổi bởi NĐ 111/2021), "Sử dụng tốt nhất trước" là một cách ghi HSD đánh dấu mốc chất lượng tốt nhất: quá mốc thì không bán, không nên ăn, nhưng không phải sang ngày sau là thành độc ngay.', 'Right. Under Decree 43/2017/ND-CP (amended by 111/2021), "Best before" is a way of writing EXP for peak quality: do not sell or eat past it, yet it does not turn instantly toxic the next day.', true),
              opt('Bánh quy khô để bao lâu sau mốc đó cũng giữ chất lượng', 'Dry biscuits keep full quality for years past it', 'Đây là một kiểu HSD đánh dấu mốc chất lượng tốt nhất; quá mốc bánh dễ ỉu, giảm chất lượng và không nên ăn.', 'This is a type of EXP for peak quality; past it, biscuits go stale and should not be eaten.'),
              opt('Nhãn thực phẩm ở Việt Nam không bao giờ ghi dòng đó', 'Vietnamese food labels never use that wording', 'Phụ lục III Nghị định 43/2017/NĐ-CP quy định rõ "Sử dụng tốt nhất trước..." là một cách ghi HSD.', 'Decree 43/2017/ND-CP explicitly defines "Best before..." as a way of writing EXP.')
            ],
            explain: b('"Sử dụng tốt nhất trước" là một kiểu ghi HSD đánh dấu mốc chất lượng tốt nhất: quá mốc không bán, không nên ăn, nhưng không phải độc ngay.', '"Best before" is a type of EXP marking peak quality: do not sell or eat past it, though it is not instant poison.')
          },
          {
            id: 's4fl-p2',
            type: 'mcq',
            kind: 'real-world',
            figure: figTwoYogurt,
            prompt: b('Giả sử hôm nay là ngày 14/03 (tháng 3 có 31 ngày). Hai hộp sữa chua kín đều để tủ mát: Hộp A (HSD 17/03) và Hộp B (HSD 22/03). Con nên ăn hộp nào trước và còn mấy ngày?', 'Assume today is 14 Mar (March has 31 days). Two sealed chilled yogurts: Cup A (EXP 17 Mar) and Cup B (EXP 22 Mar). Which do you eat first and how many days remain?'),
            options: [
              opt('Ăn Hộp B trước vì hạn của nó còn xa tới 8 ngày', 'Eat Cup B first since it has 8 days left', 'Ăn hộp hạn xa trước dễ khiến hộp sắp hết hạn bị quá ngày và lãng phí.', 'Eating the later-expiring cup first risks letting the sooner one expire.'),
              opt('Ăn Hộp A trước vì từ 14/03 tới 17/03 chỉ còn 3 ngày', 'Eat Cup A first; only 3 days remain', 'Đúng. 17 − 14 = 3 ngày; ưu tiên dùng món sắp hết hạn trước để tránh lãng phí.', 'Right. 17 − 14 = 3 days left; eat the sooner-expiring item first.', true),
              opt('Ăn Hộp A trước vì từ 14/03 tới 17/03 còn đúng 4 ngày', 'Eat Cup A first because 4 days remain', 'Tính mốc rõ: từ 14/03 đến 17/03 là 17 − 14 = 3 ngày, không phải 4 ngày.', 'From 14 Mar to 17 Mar is 17 − 14 = 3 days, not 4 days.')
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
              { text: b('Lon thịt hộp còn hạn nhưng bị móp sâu ngay mép ghép', 'In-date meat can with a deep dent on its seam'), bucket: 'no', feedback: b('Móp sâu ở mép ghép có thể làm hở kín khí (USDA FSIS), nên bỏ đi.', 'A deep seam dent can break the airtight seal (USDA FSIS), so discard it.') },
              { text: b('Miếng thịt đổi màu xám, sờ vào thấy nhớt dính tay', 'Greyish meat that feels slimy to the touch'), bucket: 'no', feedback: b('Đổi màu và có nhớt là dấu hiệu thịt đã hỏng, không mua hay ăn.', 'Discoloration and slime show spoilage; do not buy or eat it.') },
              { text: b('Hộp sữa kín, vỏ phẳng, còn hạn và để đúng ngăn mát', 'Sealed flat milk carton, in date and kept chilled'), bucket: 'ok', feedback: b('Đủ dấu hiệu an toàn: còn hạn, vỏ nguyên vẹn và bảo quản đúng.', 'Meets safety checks: in date, intact carton and proper storage.') }
            ],
            explain: b('Thực phẩm an toàn cần nguyên vẹn, tươi sạch, đúng điều kiện bảo quản và rõ nguồn gốc.', 'Safe food is intact, fresh, properly stored and from a reliable source.')
          },
          {
            id: 's4fl-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: b('Con đi chợ cùng mẹ mua cá tươi không có nhãn in. Dấu hiệu nào giúp nhận ra con cá còn tươi ngon?', 'Shopping for fresh unlabelled fish with your parent, which signs show the fish is fresh?'),
            figure: figFresh,
            options: [
              opt('Mắt trong, mang đỏ tươi, thân săn chắc đàn hồi', 'Clear eyes, bright red gills, firm flesh', 'Đúng. Cá tươi có mắt trong, mang đỏ, thịt ấn vào đàn hồi và không có mùi ươn.', 'Right. Fresh fish has clear eyes, bright gills, firm flesh and no foul smell.', true),
              opt('Mắt đục mờ, mang thâm nâu và ấn vào bị lõm sâu', 'Cloudy eyes, dark gills and flesh stays dented', 'Đó là dấu hiệu cá đã ươn hỏng, tuyệt đối không chọn mua.', 'Those are signs of spoiled fish; do not buy it.'),
              opt('Con cá càng to nặng thì chắc chắn luôn còn tươi', 'The heaviest fish is always guaranteed fresh', 'Kích thước không cho biết độ tươi; cá to để lâu vẫn bị ươn hỏng.', 'Size never guarantees freshness; large fish spoil too.')
            ],
            explain: b('Với thực phẩm tươi không có nhãn, quan sát màu sắc tự nhiên, mùi bình thường và độ đàn hồi khi ấn nhẹ.', 'For unlabelled fresh food, check natural color, normal smell and firm elasticity.')
          },
          {
            id: 's4fl-p5',
            type: 'mcq',
            kind: 'find-error',
            prompt: b('Minh mở hộp pate đã quá HSD 1 ngày, ngửi không thấy mùi hôi nên nói: "Không có mùi lạ nghĩa là ăn được." Minh nhầm ở đâu?', 'Minh opens pate 1 day past EXP, smells nothing odd, and says: "No bad smell means it is safe." What is his mistake?'),
            options: [
              opt('Nhiều thực phẩm hỏng hoặc có độc không hề có mùi lạ', 'Spoiled or toxic food may have no odd smell', 'Đúng. Mũi không phát hiện được mọi vi sinh vật hay độc tố; quá HSD không nên ăn.', 'Right. Harmful germs or toxins do not always smell; do not eat past EXP.', true),
              opt('Pate quá hạn 1 ngày chỉ bị mặn hơn bình thường thôi', 'Pate 1 day past EXP only tastes slightly saltier', 'Quá hạn làm tăng nguy cơ mất an toàn thực phẩm, không chỉ đổi vị mặn nhạt.', 'Past-EXP food carries safety risks, not just a flavor change.'),
              opt('Chỉ cần phết thêm nhiều tương ớt là ăn sẽ an toàn', 'Adding plenty of chili sauce makes it safe', 'Gia vị chỉ che mùi vị, không làm thực phẩm hết hạn trở nên an toàn.', 'Sauces only mask taste and never make expired food safe.')
            ],
            explain: b('Không dựa duy nhất vào mũi ngửi: thực phẩm hỏng có thể không có mùi lạ, nên quá HSD thì bỏ.', 'Never rely on smell alone: unsafe food can look and smell normal, so discard past EXP.')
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
            prompt: b('Giả sử hôm nay là ngày 26/09 (tháng 9 có 30 ngày). Nhà con muốn mua bánh mì tươi để ăn sáng ngày 30/09. Quầy có Túi 1 (HSD 28/09) và Túi 2 (HSD 02/10). Con chọn túi nào?', 'Assume today is 26 Sep (September has 30 days). Your family wants bread for 30 Sep breakfast. Bag 1 expires 28 Sep; Bag 2 expires 02 Oct. Which do you choose?'),
            options: [
              opt('Chọn Túi 1 vì giá thường rẻ hơn túi kia', 'Pick Bag 1 because it is usually cheaper', 'Túi 1 hết hạn ngày 28/09, tức là đã quá hạn 2 ngày trước bữa sáng 30/09.', 'Bag 1 expires on 28 Sep, two days before your 30 Sep breakfast.'),
              opt('Chọn Túi 2 vì tới 30/09 vẫn còn hạn 2 ngày', 'Pick Bag 2; still 2 days left on 30 Sep', 'Đúng. Tháng 9 có 30 ngày nên 02/10 còn sau 30/09 đúng 2 ngày; Túi 1 hết hạn trước 30/09.', 'Right. September has 30 days, so 02 Oct is 2 days after 30 Sep, while Bag 1 expires earlier.', true),
              opt('Mua cả hai túi vì ngày 30/09 cách 28/09 rất gần', 'Buy both bags since 30 Sep is close to 28 Sep', 'Không mua đồ đã hết hạn trước ngày dự định ăn dù chỉ lệch 2 ngày.', 'Do not buy food that expires before you plan to eat it.')
            ],
            explain: b('So HSD với ngày dự định ăn (30/09): Túi 1 hết hạn 28/09 (quá 2 ngày), Túi 2 HSD 02/10 (còn 2 ngày).', 'Compare EXP with planned eat date (30 Sep): Bag 1 expires 28 Sep, Bag 2 lasts until 02 Oct.')
          },
          {
            id: 's4fl-a2',
            type: 'mcq',
            kind: 'connect',
            figure: figConnect,
            prompt: b('Nối bài Phòng tránh chất có hại: ở quầy tạp hoá có gói ô mai rất rẻ nhưng bao bì rách, không ghi NSX, HSD hay nơi sản xuất. Con quyết định thế nào?', 'Connecting to Harmful Substances: a corner shop sells a very cheap dried-plum pack with a torn wrapper and no MFG, EXP or producer info. What do you decide?'),
            options: [
              opt('Không mua và chọn đồ ăn có nhãn rõ nguồn gốc', 'Do not buy; pick clearly labelled food', 'Đúng. Gói ô mai rách vỏ, không nhãn không kiểm tra được độ an toàn hay hạn dùng.', 'Right. A torn, unlabelled pack cannot be checked for safety or expiry.', true),
              opt('Mua thử một gói nhỏ chia cho bạn ăn cùng xem sao', 'Buy one small pack to test with friends', 'Không thử đồ ăn không rõ nguồn gốc và hở bao bì vì dễ gây đau bụng, ngộ độc.', 'Never test unlabelled, torn food; it risks stomach upset or poisoning.'),
              opt('Mua về cất vào ngăn mát tủ lạnh rồi hôm sau mới ăn', 'Buy it and chill it overnight before eating', 'Tủ lạnh không làm thực phẩm không rõ nguồn gốc hay bị hở vỏ trở nên an toàn.', 'Chilling never makes unlabelled or unsealed food safe.')
            ],
            explain: b('Giống việc từ chối kẹo lạ, con không mua gói ô mai rách bao bì, thiếu NSX, HSD và nơi sản xuất.', 'Just like refusing unknown treats, avoid torn packs missing dates and origin.')
          },
          {
            id: 's4fl-a3',
            type: 'open',
            kind: 'real-world',
            prompt: b('Mẹ mua hộp nước trái cây lớn có dòng "Bảo quản lạnh sau khi mở, dùng trong 3 ngày". Em của con định để trên bàn học đến cuối tuần uống dần. Con giải thích thế nào cho em?', 'Your parent buys a juice carton marked "Keep chilled after opening, use within 3 days". Your sibling wants to leave it on a desk until the weekend. How do you explain?'),
            points: [
              b('Hạn in trên vỏ chỉ đúng khi hộp còn kín; đã mở nắp phải theo hạn sau khi mở.', 'The printed date only applies while sealed; once opened, follow the after-opening rule.'),
              b('Cần cất hộp vào ngăn mát tủ lạnh ngay sau khi rót, không để ngoài bàn học.', 'Keep the carton in the fridge right after pouring, not out on a desk.'),
              b('Chỉ uống trong vòng 3 ngày sau khi mở; quá 3 ngày thì bỏ để tránh đau bụng.', 'Drink it within 3 days of opening; discard after 3 days to avoid getting sick.')
            ],
            model: b(
              'Khi đã mở nắp, hạn in trên vỏ không còn đúng nữa. Em cần cất hộp nước vào ngăn mát tủ lạnh ngay sau khi rót và uống hết trong 3 ngày theo nhãn; nếu để trên bàn học tới cuối tuần, nước dễ hỏng và gây đau bụng.',
              'Once opened, the printed expiry no longer applies. Put the juice in the fridge right after pouring and finish it within 3 days as labelled; leaving it on a desk until the weekend can spoil it and cause illness.'
            ),
            explain: b('Luôn tuân theo cả hai dòng trên nhãn sau khi mở: điều kiện bảo quản lạnh và số ngày dùng tối đa.', 'Always follow both opened-pack rules: chilled storage and maximum days to consume.')
          }
        ],
        mission: b(
          'Cùng bố mẹ mở tủ lạnh ở nhà, đọc NSX, HSD của 3 hộp đồ ăn và xếp món sắp hết hạn ra phía trước.',
          'With your parents, read MFG and EXP dates on 3 fridge items and place the soonest-expiring one in front.'
        )
      },
      review: {
        cards: [
          { id: 's4fl-r1', front: b('NSX và HSD trên nhãn thực phẩm nghĩa là gì?', 'What do NSX (MFG) and HSD (EXP) mean on a label?'), back: b('NSX là ngày sản xuất; HSD là hạn sử dụng (ghi ngày/tháng/năm).', 'NSX is manufacturing date; HSD is expiry date (day/month/year).') },
          { id: 's4fl-r2', front: b('Cụm từ "Sử dụng tốt nhất trước" trên nhãn có ý nghĩa gì?', 'What does "Best before" mean on a food label?'), back: b('Là một kiểu ghi HSD đánh dấu mốc chất lượng tốt nhất; quá mốc không bán và không nên ăn.', 'A type of EXP marking peak quality; do not sell or eat past it.') },
          { id: 's4fl-r3', front: b('Hộp còn hạn nhưng bị phồng hoặc móp sâu mép thì làm sao?', 'What if an in-date carton or can is bulging or seam-dented?'), back: b('Bỏ đi và báo người lớn, không mở nếm thử.', 'Discard it and tell an adult; never taste it.') },
          { id: 's4fl-r4', front: b('Sau khi mở nắp hộp sữa, con xem mốc hạn nào?', 'After opening a milk carton, which limit do you follow?'), back: b('Theo dòng hướng dẫn "sau khi mở" và cách bảo quản trên nhãn.', 'Follow the "after opening" days and storage rule on the label.') },
          { id: 's4fl-r5', front: b('Làm sao chọn thực phẩm tươi khi không có nhãn in?', 'How do you check fresh food that has no printed label?'), back: b('Nhìn màu tự nhiên, ngửi không có mùi ôi, sờ chắc tay và chọn nơi bán sạch.', 'Check natural color, no foul smell, firm feel and a clean reliable source.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
