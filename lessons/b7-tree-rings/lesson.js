/* b7-tree-rings — Đọc vòng gỗ đoán tuổi cây
 * Liên môn: KHTN 7 (Bài 36: Sinh trưởng và phát triển ở sinh vật — mô phân sinh bên, KNTT tr. 149–150)
 *         × Toán 7 (Thu thập và biểu diễn dữ liệu, biểu đồ cột).
 * Quy tắc 62: ước lượng từ chu vi lệch nhẹ so với đếm vòng thật kèm giải thích giả định.
 * Quy tắc 64: vùng nhiệt đới mưa đều có vòng gỗ thường kém rõ — dùng cây thông (pine) làm ví dụ vòng rõ.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', PAPER = '#f8fafc', SLATE = '#475569';
  var GREEN = '#15803d', BLUE = '#2563eb', AMBER = '#b45309', RED = '#dc2626';

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function T(x, y, vi, en, opt) {
    opt = opt || {};
    var fs = opt.size || 21;
    var enFs = Math.max(18, Math.round(fs * 0.86));
    var gap = Math.ceil(fs * 1.15);
    var w = opt.weight || 700;
    var fill = opt.fill || INK;
    var enFill = opt.enFill || fill;
    var anchor = opt.anchor || 'middle';
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + x + '" y="' + y + '" text-anchor="' + anchor + '" font-size="' + fs + '" font-weight="' + w + '" fill="' + fill + '">' + esc(vi) + '</text>' +
      '<text class="en" x="' + x + '" y="' + (y + gap) + '" text-anchor="' + anchor + '" font-size="' + enFs + '" font-weight="600" fill="' + enFill + '" opacity="0.86">' + esc(en) + '</text>' +
      '</g>';
  }
  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function svgWrap(w, h, body, bg) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="' + w + '" height="' + h + '" rx="14" fill="' + (bg || PAPER) + '"/>' + body + '</svg>';
  }

  /* ---- Drawing parts (no text inside, so they may be scaled) ---- */
  function at(x, y, s, inner, role) {
    return '<g' + (role ? ' data-role="' + role + '"' : '') + ' transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')">' + inner + '</g>';
  }
  function r1(v) { return Math.round(v * 10) / 10; }
  /* Cross-section of a trunk, centre (x, y), radius 40 at s = 1: bark, rings of a light and a dark band each, pith. */
  function disc(x, y, s, rings) {
    var g = '<circle r="40" fill="#5c3a21"/>', n = rings || 3, step = 32 / n;
    for (var i = n; i > 0; i--) g += '<circle data-ring="1" r="' + r1(4 + step * i) + '" fill="#b7793f"/><circle r="' + r1(4 + step * i - step * 0.3) + '" fill="#f3d5a5"/>';
    return at(x, y, s, g + '<circle r="4" fill="#92400e"/>', 'disc');
  }
  /* Living tree, (x, y) = foot of the trunk, about 100 units tall; tape = measuring tape round the trunk. */
  function tree(x, y, s, tape) {
    return at(x, y, s, '<path d="M-11 0 Q-8 -28 -8 -52 H8 Q8 -28 11 0 Z" fill="#8b5a2b" stroke="#5c3a21" stroke-width="1.6"/>' +
      '<circle cx="-20" cy="-62" r="18" fill="#16a34a"/><circle cx="20" cy="-62" r="18" fill="#16a34a"/><circle cx="0" cy="-78" r="22" fill="#22c55e"/>' +
      (tape ? '<path d="M-11.5 -22 Q0 -15 11.5 -22 V-30 Q0 -23 -11.5 -30 Z" fill="#fde047" stroke="#a16207" stroke-width="1.4"/><path d="M-6 -26.5 V-23 M0 -25 V-21 M6 -26.5 V-23" stroke="#1e293b" stroke-width="1.2"/>' : ''), 'tree');
  }

  /* Hook (viewBox 400×314, Luật 91): mặt cắt gốc cây 6 vòng đúng tỉ lệ bề rộng [5,6,2,5,6,5] */
  function figHook() {
    var widths = [5, 6, 2, 5, 6, 5];
    var scale = 2.5, pith = 10, r = pith, radii = [];
    for (var i = 0; i < widths.length; i++) {
      r = Math.round((r + widths[i] * scale) * 10) / 10;
      radii.push(r);
    }
    var cx = 200, cy = 154;
    var s = [
      T(200, 26, 'Gốc cây sau bão', 'Storm-felled stump', { size: 21, weight: 800, fill: AMBER }),
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + (radii[radii.length - 1] + 8) + '" fill="#5c3a21" data-part="bark"/>'
    ];
    for (var j = radii.length - 1; j >= 0; j--) {
      var isNarrow = j === 2;
      var fill = isNarrow ? '#fecaca' : (j % 2 === 0 ? '#f3d5a5' : '#e6bd82');
      var stroke = isNarrow ? RED : '#78350f';
      var sw = isNarrow ? '2.6' : '1.8';
      s.push('<circle cx="' + cx + '" cy="' + cy + '" r="' + radii[j] + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + sw + '" data-ring-idx="' + j + '"/>');
    }
    s.push('<circle cx="' + cx + '" cy="' + cy + '" r="' + pith + '" fill="#92400e" data-part="pith"/>');
    s.push(T(200, 272, '1 vòng hẹp ghi lại điều gì?', 'What does a narrow ring show?', { size: 21, weight: 700, fill: RED }));
    return svgWrap(400, 314, s.join(''));
  }

  /* Why 1 (viewBox 400×300): a slice of the trunk from the pith to the bark. Each ring = light band + dark band;
   * the thin green layer under the bark is the lateral meristem. */
  var SLICE = { cx: 26, cy: 118, half: 9, pith: 22, rings: 3, light: 64, dark: 28, meristem: 9, bark: 26 };
  function figWhyMeristem() {
    var c = Math.cos(SLICE.half * Math.PI / 180), k = Math.sin(SLICE.half * Math.PI / 180);
    function band(r0, r1_, fill, role) {
      var p = function (r, sg) { return r1(SLICE.cx + r * c) + ' ' + r1(SLICE.cy + sg * r * k); };
      return '<path data-role="' + role + '" data-r="' + r0 + ' ' + r1_ + '" d="M' + p(r0, -1) + ' L' + p(r1_, -1) + ' A' + r1_ + ' ' + r1_ + ' 0 0 1 ' + p(r1_, 1) + ' L' + p(r0, 1) + ' Z" fill="' + fill + '" stroke="#78350f" stroke-width="1"/>';
    }
    var r = SLICE.pith, parts = [];
    for (var i = 0; i < SLICE.rings; i++) {
      parts.unshift(band(r, r + SLICE.light, i === SLICE.rings - 1 ? '#fbe7c3' : '#f3d5a5', 'light'), band(r + SLICE.light, r + SLICE.light + SLICE.dark, '#b7793f', 'dark'));
      r += SLICE.light + SLICE.dark;
    }
    parts.unshift(band(r + SLICE.meristem, r + SLICE.meristem + SLICE.bark, '#5c3a21', 'bark'), band(r, r + SLICE.meristem, '#22c55e', 'meristem'));
    parts.push(band(0, SLICE.pith, '#92400e', 'pith'));
    return svgWrap(400, 300, [
      T(200, 26, 'Mô phân sinh bên tạo gỗ', 'Lateral meristem adds wood', { size: 21, weight: 800, fill: INK }),
      parts.join(''),
      '<path d="M40 132 V178 M140 146 V178 M250 164 V178 M350 176 V182" stroke="#64748b" stroke-width="2"/>',
      T(40, 200, 'Tâm', 'Pith', { size: 21, weight: 800, fill: '#7c2d12' }),
      T(140, 200, 'Gỗ cũ', 'Old wood', { size: 21, weight: 700, fill: INK }),
      T(250, 200, 'Gỗ mới', 'New wood', { size: 21, weight: 700, fill: INK }),
      T(350, 200, 'Vỏ', 'Bark', { size: 21, weight: 700, fill: INK }),
      '<rect x="30" y="250" width="20" height="24" rx="4" fill="#22c55e" stroke="#15803d" stroke-width="2"/>',
      T(214, 260, 'Mô phân sinh nằm dưới vỏ', 'Meristem lies under bark', { size: 21, weight: 700, fill: GREEN })
    ].join(''));
  }

  /* Why 2 (viewBox 400×322): tape round the trunk → radius of the disc → rings along the radius */
  function figWhyEstimate() {
    var rings = '';
    for (var i = 0; i < 6; i++) rings += '<rect x="' + (284 + i * 15) + '" y="92" width="10.5" height="34" fill="#f3d5a5"/><rect x="' + (294.5 + i * 15) + '" y="92" width="4.5" height="34" fill="#b7793f"/>';
    return svgWrap(400, 322, [
      T(200, 26, 'Ước tuổi cây sống từ chu vi', 'Estimate age from girth', { size: 21, weight: 800, fill: INK }),
      '<rect x="12" y="62" width="118" height="190" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>',
      tree(71, 144, 0.75, true),
      T(71, 168, 'Chu vi C', 'Girth C', { size: 21, weight: 800, fill: BLUE }),
      T(71, 220, 'd=C/3,14', 'd=C/3.14', { size: 21, weight: 700, fill: INK }),
      '<rect x="141" y="62" width="118" height="190" rx="10" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2"/>',
      disc(200, 107, 0.92, 3), '<path d="M200 107 H237" stroke="' + RED + '" stroke-width="3.4"/><circle cx="200" cy="107" r="3.6" fill="' + RED + '"/>',
      T(200, 168, 'Bán kính', 'Radius r', { size: 21, weight: 800, fill: GREEN }),
      T(200, 220, 'r = d/2', 'r = d/2', { size: 21, weight: 700, fill: INK }),
      '<rect x="270" y="62" width="118" height="190" rx="10" fill="#fffbeb" stroke="' + AMBER + '" stroke-width="2"/>',
      rings + '<path d="M284 82 H374 M284 77 V87 M374 77 V87" stroke="' + RED + '" stroke-width="2.6"/>',
      T(329, 168, 'Tuổi ước', 'Est. age', { size: 21, weight: 800, fill: AMBER }),
      T(329, 220, 'Gần đúng', 'Approx.', { size: 21, weight: 700, fill: SLATE }),
      '<path d="M131 107 H140 M260 107 H269" stroke="#64748b" stroke-width="2.6"/>',
      T(200, 280, 'Có thể lệch nhẹ đếm thật', 'May differ from real count', { size: 21, weight: 700, fill: SLATE })
    ].join(''));
  }

  /* Connect figure (viewBox 400×356, Luật 91): số liệu giả định 2015–2019 (khác widget 2021–2026).
   * Năm nào cũng cùng màu: hình không chỉ sẵn năm nào đáng chú ý. */
  function figConnect() {
    var rows = [
      { yr: '15', ring: 4, rain: 1600 },
      { yr: '16', ring: 5, rain: 1850 },
      { yr: '17', ring: 2, rain: 850 },
      { yr: '18', ring: 5, rain: 1800 },
      { yr: '19', ring: 6, rain: 2100 }
    ];
    var s = [
      T(200, 26, 'Vòng gỗ và mưa (giả định)', 'Rings and rain (assumed)', { size: 21, weight: 800, fill: INK }),
      '<rect x="12" y="66" width="376" height="278" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.8"/>',
      T(118, 94, 'Vòng (mm)', 'Ring (mm)', { size: 21, weight: 800, fill: AMBER }),
      T(292, 94, 'Mưa (mm)', 'Rain (mm)', { size: 21, weight: 800, fill: BLUE })
    ];
    for (var i = 0; i < rows.length; i++) {
      var row = rows[i];
      var ry = 138 + i * 40;
      var ringW = row.ring * 14;
      var rainW = Math.round((row.rain / 2100) * 96);
      s.push('<text x="46" y="' + (ry + 18) + '" text-anchor="middle" font-size="21" font-weight="700" fill="' + INK + '">20' + row.yr + '</text>');
      s.push('<rect x="78" y="' + ry + '" width="' + ringW + '" height="22" rx="4" fill="#d97706" data-ring-bar="' + row.yr + '"/>');
      s.push('<text x="170" y="' + (ry + 18) + '" text-anchor="start" font-size="21" font-weight="700" fill="' + INK + '">' + row.ring + '</text>');
      s.push('<rect x="206" y="' + ry + '" width="' + rainW + '" height="22" rx="4" fill="#0284c7" data-rain-bar="' + row.yr + '"/>');
      s.push('<text x="312" y="' + (ry + 18) + '" text-anchor="start" font-size="21" font-weight="700" fill="' + INK + '">' + row.rain + '</text>');
    }
    return svgWrap(400, 356, s.join(''));
  }

  /* Small pictures shared by the summary map and the key-point cards; (x, y) = centre, about 80 × 60. */
  function iconMeristem(x, y) { return disc(x, y, 0.78, 3) + '<circle cx="' + x + '" cy="' + y + '" r="26.6" fill="none" stroke="#22c55e" stroke-width="3.2"/>'; }
  function iconWidths(x, y) {   // bands of unequal width, light + dark for each ring
    var w = [20, 9, 16, 26], s = '', p = x - 40;
    w.forEach(function (v) { s += '<rect data-role="year" x="' + p + '" y="' + (y - 24) + '" width="' + r1(v * 0.7) + '" height="48" fill="#f3d5a5"/><rect x="' + r1(p + v * 0.7) + '" y="' + (y - 24) + '" width="' + r1(v * 0.3) + '" height="48" fill="#b7793f"/>'; p += v; });
    return s + '<rect x="' + p + '" y="' + (y - 24) + '" width="9" height="48" fill="#5c3a21"/>';
  }
  function iconClimate(x, y) {
    return '<circle cx="' + (x - 24) + '" cy="' + (y - 10) + '" r="11" fill="#facc15" stroke="#ca8a04" stroke-width="2"/>' +
      at(x + 14, y, 1, '<path d="M-22 4 Q-24 -8 -11 -8 Q-6 -20 6 -14 Q20 -18 20 -4 Q28 0 24 6 Z" fill="#cbd5e1" stroke="#64748b" stroke-width="1.6"/><path d="M-12 11 l-4 10 M2 11 l-4 10 M16 11 l-4 10" stroke="#0284c7" stroke-width="2.8" stroke-linecap="round"/>');
  }

  /* Summary map (viewBox 400×314, Luật 91): 3 tầng kiến thức */
  function figSummaryMap() {
    return svgWrap(400, 314, [
      T(200, 26, 'Vòng gỗ và dữ liệu khí hậu', 'Tree rings and climate data', { size: 21, weight: 800, fill: INK }),
      '<rect x="14" y="66" width="372" height="74" rx="10" fill="#ecfdf5" stroke="' + GREEN + '" stroke-width="2.2"/>', iconMeristem(62, 103),
      T(242, 98, 'Sinh học: mô phân sinh', 'Biology: lateral meristem', { size: 21, weight: 800, fill: GREEN }),
      '<rect x="14" y="148" width="372" height="74" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.2"/>', tree(62, 217, 0.64, true),
      T(242, 180, 'Toán: chu vi, biểu đồ', 'Maths: girth and chart', { size: 21, weight: 800, fill: BLUE }),
      '<rect x="14" y="230" width="372" height="74" rx="10" fill="#fffbeb" stroke="' + AMBER + '" stroke-width="2.2"/>', iconClimate(62, 265),
      T(242, 262, 'Giới hạn: khí hậu, loài', 'Limits: climate, species', { size: 21, weight: 800, fill: AMBER })
    ].join(''));
  }

  /* KeyPoint card (viewBox 400×116, Luật 91) */
  function figKpCard(accent, bg, vi, en, icon) {
    return '<svg viewBox="0 0 400 116" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="6" y="8" width="388" height="100" rx="10" fill="' + bg + '" stroke="' + accent + '" stroke-width="1.8"/>' + icon +
      T(242, 52, vi, en, { size: 21, weight: 700, fill: INK }) + '</svg>';
  }

  KL.registerLesson({
    id: 'b7-tree-rings',
    version: 4,
    minutes: 30,
    summary: q(
      'Mặt cắt một gốc cây gỗ hé lộ điều gì về tuổi cây và các năm hạn hán? Làm sao ước lượng tuổi cây sống mà không cần chặt cây?',
      'What does a tree stump reveal about age and past droughts, and how can you estimate a living tree’s age without cutting it?'
    ),
    terms: [
      { vi: 'mô phân sinh bên', en: 'lateral meristem', note: q('lớp tế bào phân chia sát dưới vỏ ở cây hai lá mầm thân gỗ, giúp thân tăng chiều ngang và tạo lớp gỗ mới', 'dividing layer beneath the bark of woody dicots that thickens the trunk with new wood') },
      { vi: 'vòng gỗ năm', en: 'annual growth ring', note: q('một cặp dải gỗ sáng (mọc nhanh) và gỗ sẫm (mọc chậm) hình thành theo chu kì mùa ở thân gỗ', 'a light fast-growth band paired with a dark slow-growth band formed seasonally in woody trunks') },
      { vi: 'thực vật một lá mầm', en: 'monocot plant', note: q('nhóm thực vật như dừa, cau, tre không có mô phân sinh bên nên không tạo vòng gỗ năm đồng tâm', 'plants like coconut palms and bamboo that lack lateral meristem and form no annual wood rings') },
      { vi: 'ước lượng từ chu vi', en: 'circumference estimate', note: q('đo chu vi thân cây sống để tính bán kính gần đúng rồi chia cho bề rộng vòng trung bình giả định', 'measuring living trunk girth to find approximate radius and dividing by an assumed ring width') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19', title: q('Cách xác định tuổi cây dựa vào vòng gỗ trên thân', 'How tree rings reveal tree age (Vietnamese)'), url: 'https://www.youtube.com/watch?v=meFCu3GtgYM' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('How tree rings record age and climate (tiếng Anh)', 'Tree rings age and climate for kids (English)'), url: search('how tree rings tell age and climate for kids') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Trên mặt cắt gốc cây gỗ vừa đổ sau bão, có nhiều vòng đồng tâm xen kẽ sáng–sẫm và một vòng mảnh bất thường.',
          'On a storm-felled wooden stump, you see concentric light-and-dark rings including one unusually narrow ring.'
        ),
        figure: {
          svg: figHook(),
          alt: q('Mặt cắt gốc cây gỗ gồm 6 vòng đồng tâm theo tỉ lệ bề rộng, nổi bật 1 vòng rất hẹp màu đỏ.', 'Tree stump cross-section with 6 proportional concentric rings and one highlighted narrow red ring.')
        },
        prompt: q('Các vòng gỗ đồng tâm trên mặt cắt thân cây gỗ cho biết điều gì?', 'What do concentric wood rings on a trunk cross-section tell us?'),
        options: [
          { text: q('Số cành chính đã mọc quanh thân cây trong suốt đời sống.', 'The count of main branches grown around the trunk over time.') },
          { text: q('Số lần người trồng cắt tỉa cành hay bón phân cho gốc cây.', 'How many times growers pruned branches or fertilised the base.') },
          { text: q('Các chu kì sinh trưởng theo mùa và lượng nước mưa từng năm.', 'Seasonal growth cycles and yearly rainfall conditions of the tree.') }
        ],
        answer: 2,
        reveal: q(
          'Chuẩn xác! Ở nhiều loài cây gỗ hai lá mầm nơi có mùa rõ rệt, mô phân sinh bên thường tạo một vòng gỗ mỗi năm, và bề rộng vòng phản ánh lượng nước, ánh sáng năm đó.',
          'Spot on! In many woody dicots where seasons contrast clearly, lateral meristem usually adds one ring per year whose width reflects that year’s water and light.'
        )
      },
      explore: {
        intro: q(
          'Quan sát mặt cắt thân cây đổ năm 2026 gồm 6 vòng gỗ (từ trong ra ngoài): dự đoán năm tạo vòng đầu tiên để mở khóa bề rộng, rồi kéo thanh năm so với biểu đồ mưa.',
          'Inspect a 6-ring stump felled in 2026: predict the first-ring year to unlock exact widths, then slide across years to compare rings with rainfall.'
        ),
        widget: 'b7-tree-rings/tree-ring-lab',
        tasks: [
          { id: 'predict-start', auto: true, text: q('Cây đổ năm 2026 có 6 vòng gỗ; dự đoán năm tạo vòng gỗ đầu tiên để mở khóa số đo bề rộng.', 'The tree fell in 2026 with 6 rings; predict the year of its first ring to unlock ring widths.') },
          { id: 'inspect-years', auto: true, text: q('Kéo thanh chọn ít nhất 4 năm khác nhau từ 2021 đến 2026 để so sánh vòng gỗ và lượng mưa.', 'Slide through at least 4 years from 2021 to 2026 to compare wood rings and rainfall.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Cách vòng gỗ hình thành và cách ước lượng tuổi cây sống', 'How wood rings form and how to estimate living-tree age'),
            items: [
              {
                svg: figWhyMeristem(),
                alt: q('Lát cắt thân cây từ tâm ra vỏ: gỗ cũ ở trong, gỗ mới ở ngoài, lớp mô phân sinh bên màu xanh nằm ngay dưới vỏ.', 'A slice of the trunk from pith to bark: old wood inside, new wood outside, and the green lateral meristem right under the bark.'),
                text: q('Mô phân sinh bên đắp lớp gỗ mới bọc ngoài lớp cũ, giúp thân tăng chiều ngang theo chu kì mùa.', 'Lateral meristem adds new wood layers outside older ones, thickening the trunk seasonally.')
              },
              {
                svg: figWhyEstimate(),
                alt: q('Ba hình: thước dây quấn quanh thân cây đo chu vi C; mặt cắt tròn có bán kính r; các vòng gỗ xếp dọc bán kính cho tuổi gần đúng.', 'Three pictures: a tape round the trunk measures girth C; a round cross-section shows radius r; rings along the radius give an approximate age.'),
                text: q('Đo chu vi C tính bán kính r để ước tuổi cây sống; kết quả thường lệch nhẹ đếm thật.', 'Measuring girth C gives radius r to estimate living-tree age, slightly differing from real counts.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'model',
            text: q(
              'Lưu ý: không phải loài cây hay vùng khí hậu nào cũng tạo vòng gỗ rõ như nhau; cần xét đặc điểm giải phẫu và môi trường sống của cây.',
              'Note: ring clarity varies by plant group and climate; always consider trunk anatomy and local growing conditions.'
            )
          },
          {
            type: 'check',
            question: {
              id: 'b7tr-w1',
              type: 'mcq',
              prompt: q('Mỗi vòng gỗ năm thường gồm một dải sáng và một dải sẫm ghép lại. Vì sao trong cùng một năm lại có hai dải màu khác nhau như vậy?', 'Each annual wood ring pairs a light band with a dark band. Why do two different-coloured bands form within the same year?'),
              options: [
                { text: q('Dải sáng tạo vào ban ngày có nắng, còn dải sẫm tạo vào ban đêm tối.', 'Light wood grows in daytime sun, while dark wood grows at night.'), feedback: q('Sự đổi màu diễn ra theo chu kì mùa kéo dài nhiều tháng, không phải theo chu kì ngày và đêm.', 'The colour shift follows multi-month seasons, not daily light and dark cycles.') },
                { text: q('Dải sẫm là đất bùn rễ hút lên thân, còn dải sáng là phần gỗ sạch.', 'Dark bands are soil mud drawn up by roots, while light wood is clean.'), feedback: q('Rễ chỉ hút nước và muối khoáng hòa tan, không hút đất bùn tạo vệt màu trong thân gỗ.', 'Roots absorb water and dissolved minerals, not mud streaks inside the trunk.') },
                { text: q('Mùa thuận lợi tế bào gỗ to và sáng; mùa khô lạnh tế bào nhỏ, sẫm.', 'In favourable seasons cells grow large and light; in dry cold, small, dark.'), correct: true, feedback: q('Chính xác! Mùa mưa ấm cây sinh trưởng nhanh tạo dải gỗ sớm sáng màu; mùa khô lạnh sinh trưởng chậm tạo dải gỗ muộn đặc và sẫm màu.', 'Correct! Fast growth in wet warm seasons builds wide, light cells; slow growth in dry or cold seasons builds dense, dark cells.') },
                { text: q('Mỗi dải sáng và mỗi dải sẫm là hai năm sinh trưởng tách rời nhau.', 'Each light band and each dark band count as two separate years.'), feedback: q('Một cặp dải sáng + dải sẫm hợp lại mới tính là một vòng gỗ của một năm sinh trưởng.', 'One light band paired with one dark band together form a single annual growth ring.') }
              ],
              explain: q('Trong một năm, mùa thuận lợi tạo dải gỗ sáng (tế bào to, vách mỏng), còn mùa bất lợi tạo dải gỗ sẫm (tế bào nhỏ, vách dày).', 'Within a year, favourable seasons build a light band of large cells, while stressful seasons build a dark band of small cells.')
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummaryMap(),
          alt: q('Ba hàng có hình: mặt cắt thân với lớp mô phân sinh, cây được đo chu vi, và mặt trời cùng mây mưa cho giới hạn khí hậu.', 'Three picture rows: a trunk section with its meristem layer, a tree being measured round the trunk, and sun with a rain cloud for climate limits.')
        },
        keyPoints: [
          {
            svg: figKpCard(GREEN, '#f0fdf4', 'Mô phân sinh bên tạo gỗ', 'Lateral meristem builds wood', iconMeristem(54, 58)),
            alt: q('Mô phân sinh bên tạo các lớp gỗ mới giúp thân tăng chiều ngang.', 'Lateral meristem adds new wood layers that thicken the trunk.'),
            text: q('Mô phân sinh bên tạo các lớp gỗ mới.', 'Lateral meristem adds new wood layers.')
          },
          {
            svg: figKpCard(BLUE, '#eff6ff', 'Bề rộng đổi theo từng năm', 'Width varies year by year', iconWidths(54, 58)),
            alt: q('Bề rộng vòng gỗ thay đổi theo điều kiện sinh trưởng từng năm.', 'Wood ring widths vary with yearly growing conditions.'),
            text: q('Bề rộng vòng gỗ thay đổi theo từng năm.', 'Wood ring widths vary from year to year.')
          },
          {
            svg: figKpCard(AMBER, '#fffbeb', 'Ước tuổi cây từ chu vi', 'Age estimate from girth', tree(54, 102, 0.86, true)),
            alt: q('Đo chu vi giúp ước lượng tuổi cây sống kèm sai số giả định.', 'Measuring girth helps estimate a living tree’s age with tolerances.'),
            text: q('Đo chu vi giúp ước lượng tuổi cây sống.', 'Girth helps estimate a living tree’s age.')
          }
        ],
        links: [
          {
            lesson: 'b7-growth',
            note: q('Ôn lại mô phân sinh đỉnh, mô phân sinh bên và mô phân sinh lóng ở thực vật (KHTN 7 Bài 36).', 'Review apical, lateral, and intercalary meristems in Science 7 Lesson 36.')
          },
          {
            lesson: 'm7-data',
            note: q('Ôn lại cách đọc biểu đồ cột và phân tích dữ liệu thực tế trong Toán 7.', 'Review reading bar charts and analysing real data in Maths 7.')
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'b7tr-p3',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Trên gốc cây đổ, Minh đếm từ tâm ra được 12 vòng thì gặp chỗ gỗ mục gần vỏ nên dừng và nói: “Cây 12 tuổi.” Minh sai ở đâu?', 'On a fallen tree’s stump, Minh counts 12 rings out from the centre, stops at rotten wood near the bark and says: “It is 12 years old.” Where is Minh wrong?'),
            options: [
              { text: q('Các vòng từ chỗ mục ra tới vỏ chưa được đếm.', 'The rings from the rot out to the bark are uncounted.'), correct: true,
                feedback: q('Đúng! Đó là những năm gần đây nhất của cây. 12 mới chỉ là số tuổi tối thiểu.', 'Right! Those are the tree’s most recent years. 12 is only a minimum age.') },
              { text: q('Phải đếm từ vỏ vào tâm thì số vòng mới đúng được.', 'Only counting from the bark inward gives a true number.'),
                feedback: q('Đếm chiều nào cũng ra cùng số vòng, miễn là đếm đủ từ tâm tới vỏ.', 'Either direction gives the same number, as long as you count all the way.') },
              { text: q('Gỗ mục cho biết cây đã ngừng lớn ngay từ năm đó.', 'Rotten wood shows that the tree stopped growing then.'),
                feedback: q('Gỗ có thể mục sau này. Phía ngoài chỗ mục vẫn còn vòng gỗ, nên cây vẫn lớn tiếp.', 'Wood can rot later. There are rings outside the rot, so the tree kept growing.') },
              { text: q('Mỗi vòng ứng với hai năm nên phải nhân đôi số đếm.', 'Each ring stands for two years, so double the count.'),
                feedback: q('Ở nơi có mùa rõ, mỗi năm cây thường tạo một vòng.', 'Where seasons are clear, a tree usually makes one ring a year.') }
            ],
            explain: q('Tuổi cây là số vòng đếm đủ từ tâm tới sát vỏ. Thiếu đoạn nào thì phải nói “ít nhất”.', 'A tree’s age is the full ring count from centre to bark. If a part is missing, say “at least”.')
          },
          {
            id: 'b7tr-p1',
            type: 'numeric',
            kind: 'compute',
            prompt: q(
              'Một cây thông vùng bốn mùa bị đổ năm 2026, trên mặt cắt đếm được 18 vòng gỗ rõ (vòng đầu tạo ở năm sau khi trồng). Ước tính cây được trồng khoảng năm nào?',
              'A pine tree in a four-season climate fell in 2026 with 18 clear annual rings (first ring formed the year after planting). Around what year was it planted?'
            ),
            answer: 2008,
            unit: q('năm', 'year'),
            wrongFeedback: q('Vòng ngoài cùng là năm cây đổ. Đếm lùi đủ số vòng để tới vòng đầu, rồi lùi thêm một năm tới lúc trồng.', 'The outermost ring is the year the tree fell. Count back through all the rings to the first one, then one more year to planting.'),
            explain: q('Mỗi vòng ứng với xấp xỉ 1 năm sinh trưởng nên năm trồng ước tính là 2026 − 18 = 2008 (vòng gỗ đầu tiên ứng với năm 2009, năm trồng là năm trước đó: 2008).', 'Each ring represents roughly 1 year of growth, so 2026 − 18 = 2008 (first ring is 2009; planting year is the year before: 2008).')
          },
          {
            id: 'b7tr-p5',
            type: 'mcq',
            kind: 'what-if',
            prompt: q(
              'Cùng một loài cây gỗ, cây ở vùng ôn đới có mùa đông lạnh khác cây ở vùng nhiệt đới mưa đều quanh năm ở điểm nào về vòng gỗ?',
              'For the same woody species, how do growth rings differ between a cold-winter temperate climate and a steady-rain tropical climate?'
            ),
            options: [
              { text: q('Cây vùng nhiệt đới không tăng đường kính thân vì thiếu mùa đông lạnh.', 'Tropical trees never thicken their trunks since cold winters are absent.'), feedback: q('Cây nhiệt đới vẫn tăng đường kính thân mạnh nhờ mô phân sinh bên. Con so sánh độ tương phản mùa giữa hai vùng nhé.', 'Tropical trees still increase stem diameter strongly via lateral meristem. Compare the seasonal contrast between the two climates.') },
              { text: q('Cây vùng nhiệt đới thường có ranh giới vòng gỗ mờ và khó tách năm hơn.', 'Tropical trees often show fainter, harder-to-separate annual ring lines.'), correct: true, feedback: q('Đúng rồi! Mưa ấm đều quanh năm làm cây sinh trưởng liên tục hơn nên ít tạo đường ranh giới đậm giữa hai năm.', 'Right! Steady warmth and rain allow continuous growth, leaving fainter boundaries between years.') },
              { text: q('Cây vùng nhiệt đới luôn tạo đúng gấp đôi số vòng mỗi năm bất kể mưa.', 'Tropical trees always build exactly double the rings each year overall.'), feedback: q('Không có quy luật luôn tạo gấp đôi số vòng mỗi năm. Con nghĩ xem khí hậu mưa đều quanh năm làm vòng gỗ hiện rõ hay mờ nhé.', 'There is no rule of always forming double the rings each year. Think about how year-round rain affects ring visibility.') },
              { text: q('Cả hai cây đều có vòng gỗ sắc nét như nhau vì chỉ do kiểu gen quy định.', 'Both trees show equally sharp rings because only genetics controls them.'), feedback: q('Độ rõ và bề rộng vòng gỗ phụ thuộc rất mạnh vào sự tương phản mùa của khí hậu nơi cây sống.', 'Ring clarity and width strongly depend on seasonal climate contrasts where the tree grows.') }
            ],
            explain: q('Ở vùng nhiệt đới mưa đều quanh năm, tốc độ sinh trưởng ít bị ngắt quãng nên ranh giới vòng gỗ thường kém rõ hơn vùng ôn đới.', 'Steady tropical rainfall allows continuous growth, so ring boundaries are often less distinct than in temperate regions.')
          },
          {
            id: 'b7tr-p4',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: figConnect(),
              alt: q('Biểu đồ thanh ngang số liệu giả định, bề rộng vòng và lượng mưa: 2015: 4 mm và 1600 mm; 2016: 5 mm và 1850 mm; 2017: 2 mm và 850 mm; 2018: 5 mm và 1800 mm; 2019: 6 mm và 2100 mm.', 'Horizontal bar chart of assumed data, ring width and rainfall: 2015: 4 mm and 1600 mm; 2016: 5 mm and 1850 mm; 2017: 2 mm and 850 mm; 2018: 5 mm and 1800 mm; 2019: 6 mm and 2100 mm.')
            },
            prompt: q('Đọc biểu đồ giả định 2015–2019 về bề rộng vòng gỗ và lượng mưa. Nhận xét nào khớp với số liệu?', 'Read the assumed 2015–2019 chart of ring width and rainfall. Which statement fits the data?'),
            options: [
              { text: q('Năm 2016 mưa nhiều hơn 2018 nhưng hai vòng rộng bằng nhau.', '2016 had more rain than 2018, yet the two rings are equally wide.'), correct: true,
                feedback: q('Đúng! 1850 mm và 1800 mm khác nhau, hai vòng vẫn cùng 5 mm. Lượng mưa không quyết định tất cả.', 'Right! 1850 mm and 1800 mm differ, yet both rings are 5 mm. Rain does not decide everything.') },
              { text: q('Năm 2015 mưa ít hơn 2017 nên vòng gỗ năm 2015 hẹp hơn.', '2015 had less rain than 2017, so the 2015 ring is narrower.'),
                feedback: q('Năm 2015 mưa 1600 mm, nhiều hơn năm 2017 (850 mm), và vòng cũng rộng hơn.', '2015 had 1600 mm, more than 2017 (850 mm), and its ring is wider too.') },
              { text: q('Năm nào mưa trên 1700 mm thì vòng gỗ cũng rộng đúng 6 mm.', 'Every year above 1700 mm of rain has a ring exactly 6 mm wide.'),
                feedback: q('Năm 2016 và 2018 đều mưa trên 1700 mm nhưng vòng chỉ rộng 5 mm.', '2016 and 2018 both had over 1700 mm, but their rings are only 5 mm wide.') },
              { text: q('Bề rộng vòng tăng đều mỗi năm dù lượng mưa lên hay xuống.', 'Ring width grows steadily each year whether rain rises or falls.'),
                feedback: q('Từ 2016 sang 2017, bề rộng giảm từ 5 mm còn 2 mm.', 'From 2016 to 2017 the width falls from 5 mm to 2 mm.') }
            ],
            explain: q('Mưa nhiều thường đi với vòng rộng, nhưng không khớp từng mm. Nhiệt độ, ánh sáng và sâu bệnh cũng ảnh hưởng.', 'More rain usually goes with wider rings, but not to the millimetre. Temperature, light and pests matter too.')
          },
          {
            id: 'b7tr-p6',
            type: 'mcq',
            kind: 'explain',
            prompt: q(
              'Vì sao khi cưa ngang thân cây dừa già, ta không thấy các vòng gỗ năm đồng tâm rõ như ở cây thông hay cây sồi?',
              'Why does a cut old coconut palm trunk lack clear concentric annual wood rings like a pine or oak tree?'
            ),
            options: [
              { text: q('Vì dừa là thực vật một lá mầm, không có mô phân sinh bên tạo vòng.', 'Because coconut is a monocot lacking lateral meristem to build rings.'), correct: true, feedback: q('Chuẩn xác! Theo KHTN 7, thực vật một lá mầm (dừa, cau, tre) không có mô phân sinh bên như cây gỗ hai lá mầm hay cây thông.', 'Spot on! Monocots like coconut and bamboo lack the lateral meristem that builds concentric rings in pine or oak.') },
              { text: q('Vì cây dừa cũng có vòng gỗ năm nhưng lớp vỏ dày bên ngoài che kín.', 'Because coconut palms form annual rings, yet thick bark hides them.'), feedback: q('Kể cả khi cưa ngang thân bóc vỏ, thân dừa và tre chỉ có các bó mạch rải rác chứ không tạo vòng gỗ năm.', 'Even on a clean cut trunk, coconut and bamboo have scattered vascular bundles rather than annual wood rings.') },
              { text: q('Vì cây dừa chỉ sống vài năm ngắn ngủi nên chưa kịp tạo đủ vòng gỗ.', 'Because coconut palms live too briefly to build full annual rings.'), feedback: q('Cây dừa có thể sống hàng chục năm. Con xem thân cây một lá mầm khác thân cây gỗ ở điểm nào nhé.', 'Coconut palms can live for decades, so short lifespan is not the reason. Check how monocot stem structure differs from woody dicots.') },
              { text: q('Vì mọi vòng gỗ dừa đều rộng bằng nhau nên dính liền thành một khối.', 'Because all coconut rings share one width and fuse into one block.'), feedback: q('Thân dừa không tạo các vòng gỗ đồng tâm. Con nhớ lại dừa thuộc nhóm thực vật nào nhé.', 'Coconut trunks do not form merged concentric rings. Recall which plant group coconut belongs to and its lateral growth tissue.') }
            ],
            explain: q('Cây dừa thuộc nhóm một lá mầm, không có mô phân sinh bên tạo lớp mạch gỗ đồng tâm theo từng năm.', 'Coconut palms are monocots without lateral meristem to form concentric annual wood rings.')
          },
          {
            id: 'b7tr-p2',
            type: 'numeric',
            kind: 'compute',
            prompt: q(
              'Đo chu vi một cây gỗ sống được C = 157 cm (π ≈ 3,14). Giả sử bề rộng vòng trung bình 5 mm/năm và bỏ qua vỏ, ước tính cây khoảng bao nhiêu tuổi?',
              'A living tree has circumference C = 157 cm (π ≈ 3.14). Assuming 5 mm/year ring width and ignoring bark, estimate its age in years.'
            ),
            answer: 50,
            unit: q('tuổi', 'years'),
            wrongFeedback: q('Từ chu vi tìm đường kính, rồi bán kính. Kiểm tra xem bán kính và bề rộng vòng đã cùng đơn vị chưa.', 'Go from the girth to the diameter, then to the radius. Check that the radius and the ring width use the same unit.'),
            explain: q('Đường kính d = 157 / 3,14 = 50 cm, bán kính r = 25 cm = 250 mm; chia cho 5 mm/năm được ước lượng khoảng 50 tuổi.', 'Diameter d = 157 / 3.14 = 50 cm, radius r = 25 cm = 250 mm; dividing by 5 mm/year gives ~50 years.')
          }
        ]
      },
      apply: {
        intro: q('Vận dụng kiến thức mô phân sinh bên, dữ liệu khí hậu và sai số ước lượng vào các tình huống ngoài tự nhiên.', 'Apply lateral meristem, climate data, and estimation limits to real-world situations.'),
        questions: [
          {
            id: 'b7tr-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Lan đếm lần lượt mọi dải sáng và dải sẫm từ tâm ra vỏ trên một khúc thông, được 26 dải. Cây thông này khoảng bao nhiêu tuổi?', 'Lan counts every light band and every dark band from centre to bark on a pine log and gets 26 bands. About how old was the pine?'),
            options: [
              { text: q('Khoảng 13 năm tuổi', 'About 13 years old'), correct: true,
                feedback: q('Đúng! Mỗi năm có một dải sáng và một dải sẫm, nên 26 dải là 13 vòng.', 'Right! Each year has one light and one dark band, so 26 bands make 13 rings.') },
              { text: q('Khoảng 26 năm tuổi', 'About 26 years old'),
                feedback: q('Đếm như vậy là coi mỗi dải là một năm. Một năm có mấy dải?', 'That treats each band as a year. How many bands does one year have?') },
              { text: q('Khoảng 27 năm tuổi', 'About 27 years old'),
                feedback: q('Cộng thêm năm trồng chưa đúng chỗ. Trước hết hãy xem một năm ứng với mấy dải.', 'Adding the planting year is not the issue here. First check how many bands go with one year.') },
              { text: q('Khoảng 52 năm tuổi', 'About 52 years old'),
                feedback: q('Con đã nhân đôi. Thử nghĩ xem một năm ứng với mấy dải.', 'That doubles the count. Think how many bands go with one year.') }
            ],
            explain: q('Một vòng gỗ năm = một dải sáng + một dải sẫm. 26 : 2 = 13 vòng, khoảng 13 năm.', 'One annual ring = one light band + one dark band. 26 ÷ 2 = 13 rings, about 13 years.')
          },
          {
            id: 'b7tr-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Từ chu vi, người ta ước một cây công viên 50 tuổi (giả định 5 mm/năm). Bão làm đổ cây, đếm được 46 vòng. Vì sao lệch 4 năm?', 'From its girth, a park tree was estimated at 50 years (assuming 5 mm/year). A storm felled it and 46 rings were counted. Why the 4-year gap?'),
            options: [
              { text: q('Vì số π ≈ 3,14 chỉ dùng cho hình tròn trên giấy, không dùng cho cây.', 'Because π ≈ 3.14 works only on paper circles and never for trunks.'), feedback: q('Công thức chu vi vẫn xấp xỉ tốt tiết diện thân cây. Con kiểm tra lại các giả định dùng khi tính ước lượng 50 năm nhé.', 'The circumference formula still approximates the trunk cross-section well. Check the assumptions used in the 50-year estimate.') },
              { text: q('Vì vòng ngoài cùng già nhất nên đo bên ngoài vỏ luôn thừa 4 năm.', 'Because the outer ring is oldest, measuring around bark adds 4 years.'), feedback: q('Vòng ngoài cùng sát vỏ mới là vòng trẻ nhất, không phải già nhất. Con xem giả định 5 mm/năm có luôn đúng không nhé.', 'The outermost ring next to the bark is the youngest, not the oldest. Check whether the fixed 5 mm/year assumption always holds.') },
              { text: q('Vì bề rộng vòng đổi theo mưa nắng và vỏ, không cố định 5 mm/năm.', 'Because ring width shifts with rain and bark, not fixed 5 mm/year.'), correct: true, feedback: q('Chuẩn xác! Những năm mưa thuận vòng rộng hơn 5 mm cộng thêm bề dày lớp vỏ khiến ước lượng chu vi lệch nhẹ so với đếm vòng thật.', 'Spot on! Wider rings in wet years plus bark thickness make girth estimates differ slightly from real ring counts.') },
              { text: q('Vì mọi vòng gỗ đều rộng hệt 5 mm nên chỉ do đặt thước dây nghiêng.', 'Because every ring is strictly 5 mm wide, so only tape tilt errs.'), feedback: q('Vòng gỗ thực tế thay đổi theo thời tiết từng năm chứ không bao giờ rộng bằng nhau cố định 5 mm/năm.', 'Real rings vary with yearly weather and are never fixed at an identical 5 mm/year.') }
            ],
            explain: q('Ước lượng từ chu vi dùng giả định bề rộng vòng trung bình cố định và bỏ qua lớp vỏ, nên luôn có sai số nhẹ so với đếm vòng thật.', 'Circumference estimates assume constant ring width and ignore bark, so they naturally differ slightly from counted rings.')
          },
          {
            id: 'b7tr-a3',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Hai gốc thông cùng rừng đều có 3 vòng gỗ liên tiếp rất hẹp nằm cách vỏ ngoài 10 vòng. Dữ liệu trùng khớp này gợi ý điều gì hợp lí nhất?',
              'Two pine stumps from the same forest both show 3 consecutive narrow rings located 10 rings inward from the bark. What does this match suggest?'
            ),
            options: [
              { text: q('Cả hai cây bị cùng loài sâu ăn lá cắn đúng một bên cành 10 năm.', 'Both trees were chewed on one side by the same pest for 10 years.'), feedback: q('Ba vòng hẹp đồng bộ quanh cả thân ở nhiều cây là dấu hiệu thời tiết chung của cả khu rừng.', 'Three synchronised narrow rings across multiple trees point to shared forest-wide weather.') },
              { text: q('Khu rừng từng gặp đợt hạn hán ~3 năm vào khoảng 10 năm trước đó.', 'The forest likely faced a ~3-year drought about 10 years earlier.'), correct: true, feedback: q('Tuyệt vời! Chuỗi vòng hẹp khớp vị trí từ vỏ ở nhiều cây cùng rừng là bằng chứng mạnh của một đợt khí hậu khắc nghiệt chung.', 'Great! Synchronised narrow rings at the same count from the bark across trees point to a shared climate stress.') },
              { text: q('Hai cây thông chắc chắn nảy mầm cùng ngày và có số tuổi bằng nhau.', 'Both pines definitely sprouted on the same day with equal ages.'), feedback: q('Hai cây khác tuổi vẫn cùng ghi lại một đợt hạn hán ở cùng khoảng cách tính từ vỏ ngoài.', 'Trees of different total ages still record the same drought at the same ring count from the bark.') },
              { text: q('Vòng hẹp chỉ do hai cây đứng gần nhau nên không liên quan thời tiết.', 'Narrow rings came solely from crowding and have no climate link.'), feedback: q('Cạnh tranh ánh sáng diễn ra kéo dài chứ không tạo đúng 3 vòng hẹp đồng loạt rồi rộng lại như nhau.', 'Crowding persists over many years rather than causing an identical 3-year dip and recovery.') }
            ],
            explain: q('Chuỗi 3 vòng hẹp khớp vị trí từ vỏ trên nhiều cây cùng rừng phản ánh một đợt hạn hán hoặc khí hậu bất lợi chung kéo dài khoảng 3 năm.', 'Matching 3-ring dips counted inward from the bark across trees in one forest point to a shared ~3-year dry spell.')
          },
          {
            id: 'b7tr-a4',
            type: 'open',
            kind: 'real-world',
            prompt: q('Hai bạn cùng đếm vòng trên một gốc cây đổ: một bạn được 31, một bạn được 33. Nêu hai lí do có thể làm số đếm lệch và cách đếm lại cho chắc.', 'Two friends count rings on the same fallen stump: one gets 31, the other 33. Give two possible reasons for the difference and a way to recount carefully.'),
            points: [
              q('Có vòng rất hẹp hoặc ranh giới mờ nên bị bỏ sót hay đếm gộp.', 'Some rings are very narrow or faint, so they are missed or counted as one.'),
              q('Có bạn đếm một dải sáng và một dải sẫm thành hai vòng, hoặc không bắt đầu từ sát tâm.', 'Someone counted a light band and a dark band as two rings, or did not start right at the centre.'),
              q('Đếm lại từ tâm ra vỏ theo hai hướng khác nhau, đánh dấu mỗi 10 vòng rồi so kết quả.', 'Recount from centre to bark along two different directions, mark every 10 rings, then compare.')
            ],
            model: q('Có thể một bạn bỏ sót vòng quá hẹp hoặc mờ. Cũng có thể một bạn đếm dải sáng và dải sẫm của cùng một năm thành hai vòng. Hai bạn nên đếm lại từ tâm ra vỏ theo hai hướng, đánh dấu mỗi 10 vòng rồi so kết quả.', 'One friend may have missed a ring that was very narrow or faint. The other may have counted the light and dark bands of one year as two rings. They should recount from centre to bark along two directions, mark every 10 rings and compare.'),
            explain: q('Số vòng chỉ đáng tin khi đếm đủ từ tâm tới vỏ và đếm lại ra cùng kết quả.', 'A ring count is reliable only when it runs from centre to bark and a recount agrees.')
          }
        ],
        mission: q(
          'Cầm thước dây đo chu vi một thân cây bóng mát ở sân trường hoặc công viên gần nhà (không làm hại vỏ cây), rồi thử tính bán kính gần đúng bằng công thức r ≈ C / 6,28.',
          'Use a tape measure to gently measure a shade tree’s trunk circumference at school or a park, then calculate its approximate radius via r ≈ C / 6.28.'
        )
      },
      review: {
        cards: [
          { id: 'b7tr-r1', front: q('Bộ phận nào giúp thân cây hai lá mầm tăng chiều ngang và tạo vòng gỗ?', 'Which tissue thickens woody dicot trunks and builds wood rings?'), back: q('Mô phân sinh bên nằm sát dưới vỏ, đắp lớp gỗ mới ở phía ngoài lớp gỗ cũ.', 'Lateral meristem just beneath the bark, adding new wood outside older wood.') },
          { id: 'b7tr-r2', front: q('Trên mặt cắt thân cây gỗ, vòng nào già nhất và vòng nào trẻ nhất?', 'On a trunk cross-section, which ring is oldest and which is youngest?'), back: q('Vòng trong cùng sát tâm gỗ là già nhất; vòng ngoài cùng sát vỏ cây là trẻ nhất.', 'The innermost ring near the pith is oldest; the outermost ring near the bark is youngest.') },
          { id: 'b7tr-r3', front: q('Vòng gỗ hẹp bất thường trên mặt cắt thường phản ánh điều gì?', 'What does an unusually narrow wood ring usually indicate?'), back: q('Năm đó cây gặp điều kiện bất lợi như hạn hán, ít nước mưa nên tốc độ sinh trưởng chậm lại.', 'That year brought stressful conditions such as drought or low rainfall, slowing growth.') },
          { id: 'b7tr-r4', front: q('Vì sao cây dừa và cây tre không có vòng gỗ năm đồng tâm?', 'Why do coconut palms and bamboo lack concentric annual wood rings?'), back: q('Vì chúng là thực vật một lá mầm, không có mô phân sinh bên như cây gỗ hai lá mầm hay cây thông.', 'Because they are monocots without lateral meristem like woody dicots or pine.') },
          { id: 'b7tr-r5', front: q('Làm sao xác định tuổi cây gỗ sống mà không cần chặt hạ cây?', 'How can you find a living tree’s age without cutting it down?'), back: q('Đo chu vi thân, tính bán kính rồi chia cho bề rộng vòng trung bình. Kết quả chỉ gần đúng.', 'Measure the girth, work out the radius and divide by the average ring width. The result is only approximate.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
