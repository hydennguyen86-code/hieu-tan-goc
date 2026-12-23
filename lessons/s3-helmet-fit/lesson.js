/* s3-helmet-fit — Đội mũ bảo hiểm thế nào mới bảo vệ được đầu? (Vòng 2 / NC-NEON-29)
 * Liên môn: TNXH 3 (Cơ quan thần kinh — KNTT) × Toán 3 (Đo lường cm, mm; cộng trừ trong phạm vi 100 & năm).
 * Nguồn tham khảo:
 *   - Luật Trật tự, an toàn giao thông đường bộ 2024 (Luật số 36/2024/QH15, hiệu lực 01/01/2025):
 *     Điều 33 Khoản 2 (xe mô tô hai bánh, mô tô ba bánh, xe gắn máy) & Điều 31 Khoản 3 (xe đạp máy, gồm xe đạp điện).
 *   - NHTSA — Easy Steps to Properly Fit a Bicycle Helmet (DOT HS 811 110).
 *   - WHO — Helmets: a road safety manual for decision-makers and practitioners, 2nd ed. (Geneva, 2023).
 *   - SGK Tự nhiên và Xã hội 3 & Toán 3 (Kết nối tri thức với cuộc sống).
 * Luật 43 & 76 (Lớp 3): không dùng %, không số thập phân, không >=/<=; p2 là MCQ quyết định chọn cỡ (53 - 51 = 2 cm).
 * Luật 52, 59, 61, 72, 74, 77, 80, 81, 91: khuôn hình riêng, không lộ đáp án, phương án ngắn < 50 ký tự, VI >= 22, EN >= 18.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', PAPER = '#f8fafc', BLUE = '#2563eb', GREEN = '#15803d', AMBER = '#b45309', SKIN = '#fcd9b6';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  /* Một nhãn hai thứ tiếng: dòng Việt class "vi", dòng Anh class "en" ngay dưới, trong <g class="bi-svg">. */
  function T(x, y, vi, en, o) {
    o = o || {};
    var a = '" text-anchor="' + (o.anchor || 'middle') + '" font-weight="800" fill="' + (o.fill || INK) + '"';
    return '<g class="bi-svg"><text class="vi" x="' + x + '" y="' + y + a + ' font-size="22">' + vi + '</text>' +
      '<text class="en" x="' + x + '" y="' + (y + 25) + a + ' font-size="18">' + en + '</text></g>';
  }
  /* Số đo, dấu hỏi: viết giống nhau ở cả hai thứ tiếng nên không cần cặp vi/en. */
  function N(x, y, text, color, size) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + (size || 22) + '" font-weight="800" fill="' + (color || INK) + '">' + text + '</text>';
  }
  function svgWrap(h, body, bg) {
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="' + (bg || PAPER) + '"/>' + body + '</svg>';
  }
  function at(x, y, s, body) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')">' + body + '</g>'; }
  function line(d, color, w, more) { return '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (more || '') + '/>'; }

  /** Mũ nhìn nghiêng, lưỡi mũ quay sang trái; (x, y) là giữa vành dưới. o.scratch: vài vết trầy ở vỏ. */
  function helmetSide(x, y, s, o) {
    o = o || {};
    return at(x, y, s, line('M-34,-2 Q-26,34 6,44 M44,-2 Q36,30 6,44', '#334155', 6) + '<rect x="-3" y="37" width="18" height="13" rx="3" fill="#0f172a"/>' +
      '<path d="M-66,0 C-72,-58 -36,-84 6,-84 C50,-84 76,-50 70,0 Z" fill="' + BLUE + '" stroke="#1e3a8a" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M-62,-16 Q-96,-14 -98,0 L-60,0 Z" fill="#1d4ed8" stroke="#1e3a8a" stroke-width="3" stroke-linejoin="round"/>' +
      line('M-34,-48 Q-6,-70 28,-62 M-24,-32 Q4,-52 40,-44', '#bfdbfe', 5) + (o.scratch ? line('M34,-34 l18,10 M30,-24 l16,9 M42,-40 l10,6', '#f8fafc', 3) : ''));
  }
  /** Mặt bạn nhỏ nhìn thẳng, đội mũ ngang trán, quai đi trước tai và vòng dưới cằm. (x, y) là giữa mặt. */
  function childFront(x, y, s, o) {
    o = o || {};
    return at(x, y, s, '<path d="M-52,102 Q-50,66 -20,64 H20 Q50,66 52,102 Z" fill="#fbbf24"/><rect x="-13" y="44" width="26" height="26" fill="' + SKIN + '"/>' +
      '<circle cx="-50" cy="8" r="9" fill="' + SKIN + '" stroke="#b97a45" stroke-width="2"/><circle cx="50" cy="8" r="9" fill="' + SKIN + '" stroke="#b97a45" stroke-width="2"/>' +
      '<circle r="50" fill="' + SKIN + '" stroke="#b97a45" stroke-width="2"/>' +
      line('M-28,4 h16 M12,4 h16', INK, 3.5) + '<circle cx="-20" cy="15" r="4.5" fill="' + INK + '"/><circle cx="20" cy="15" r="4.5" fill="' + INK + '"/>' + line('M-14,31 Q0,41 14,31', '#9a3412', 3) +
      (o.strap === false ? '' : line('M-51,-16 L-45,22 Q0,96 45,22 L51,-16', '#334155', 5)) +
      (o.helmet === false ? '<path d="M-50,0 A50,50 0 0 1 50,0 Q34,-24 0,-24 Q-34,-24 -50,0 Z" fill="#3f2a1d"/>' :
        '<path d="M-59,-16 A59,56 0 0 1 59,-16 Z" fill="' + BLUE + '" stroke="#1e3a8a" stroke-width="3" stroke-linejoin="round"/><rect x="-61" y="-24" width="122" height="9" rx="4.5" fill="#1d4ed8"/>' + line('M-22,-34 Q-20,-54 -8,-62 M22,-34 Q20,-54 8,-62', '#bfdbfe', 5)) + (o.more || ''));
  }
  /** n ngón tay đặt ngang, chồng lên nhau, bắt đầu từ y đi xuống (cỡ một ngón = 9). */
  function fingers(x, y, n) {
    var s = '', i;
    for (i = 0; i < n; i++) s += '<rect x="' + (x - 14) + '" y="' + (y + i * 9) + '" width="28" height="9" rx="4.5" fill="#fda4af" stroke="#be123c" stroke-width="1.4"/>';
    return s;
  }
  function bike(x, y, s) {
    return at(x, y, s, '<circle cx="-46" cy="0" r="32" fill="none" stroke="#334155" stroke-width="6"/><circle cx="58" cy="0" r="32" fill="none" stroke="#334155" stroke-width="6"/>' +
      line('M-46,0 L-20,-46 L36,-46 L8,0 Z M-20,-46 L8,0 M58,0 L32,-66 M32,-66 L50,-72', '#dc2626', 6) + line('M-34,-54 H-8', '#0f172a', 8) + '<circle cx="8" cy="0" r="8" fill="#0f172a"/>');
  }

  /**
   * Mũ cắt dọc, đầu nhìn nghiêng quay sang trái. Độ dày xốp vẽ đúng tỉ lệ: 1 mm = 2.
   * thick(độ) trả về số mm ở góc đó (180 = trước trán, 90 = đỉnh, 0 = sau gáy). Vỏ luôn nguyên hình.
   */
  var CUT = { x: 204, y: 180, R: 122, PX: 2 };
  function polar(r, deg) { var a = deg * Math.PI / 180; return [+(CUT.x + r * Math.cos(a)).toFixed(1), +(CUT.y - r * Math.sin(a)).toFixed(1)]; }
  function cutaway(thick) {
    var inner = [], d, R = CUT.R;
    for (d = 0; d <= 180; d += 5) inner.push(polar(R - thick(d) * CUT.PX, d).join(','));
    return '<rect x="' + (CUT.x - 16) + '" y="' + (CUT.y + 50) + '" width="44" height="46" fill="' + SKIN + '"/>' +
      '<path d="M' + (CUT.x - 70) + ',' + CUT.y + ' A72,72 0 0 1 ' + (CUT.x + 72) + ',' + CUT.y + ' Q' + (CUT.x + 72) + ',' + (CUT.y + 44) + ' ' + (CUT.x + 30) + ',' + (CUT.y + 66) + ' L' + (CUT.x - 34) + ',' + (CUT.y + 76) + ' Q' + (CUT.x - 60) + ',' + (CUT.y + 74) + ' ' + (CUT.x - 60) + ',' + (CUT.y + 42) + ' L' + (CUT.x - 78) + ',' + (CUT.y + 38) + ' Z" fill="' + SKIN + '" stroke="#b97a45" stroke-width="2.4" stroke-linejoin="round"/>' +
      '<circle cx="' + (CUT.x - 40) + '" cy="' + (CUT.y + 20) + '" r="4.5" fill="' + INK + '"/><circle cx="' + (CUT.x + 18) + '" cy="' + (CUT.y + 28) + '" r="10" fill="' + SKIN + '" stroke="#b97a45" stroke-width="2.4"/>' + line('M' + (CUT.x - 54) + ',' + (CUT.y + 56) + ' q9,5 18,-1', '#9a3412', 3) +
      '<path d="M' + polar(R, 180).join(',') + ' A' + R + ',' + R + ' 0 0 1 ' + polar(R, 0).join(',') + ' L' + inner.join(' L') + ' Z" fill="#fde68a" stroke="#b45309" stroke-width="2" stroke-linejoin="round" data-part="foam"/>' +
      '<path d="M' + polar(R + 5, 180).join(',') + ' A' + (R + 5) + ',' + (R + 5) + ' 0 0 1 ' + polar(R + 5, 0).join(',') + '" fill="none" stroke="' + BLUE + '" stroke-width="10" data-part="shell"/>';
  }

  /* Mở bài: mũ trầy vỏ cạnh xe đạp, dấu hỏi; không chữ, không vẽ lớp xốp */
  function figHook() {
    return svgWrap(250, '<rect y="196" width="400" height="54" fill="#e2e8f0"/>' + bike(290, 176, 1.04) + helmetSide(106, 186, 0.88, { scratch: true }) + N(108, 78, '?', '#6d28d9', 44));
  }

  /* Chuỗi 1: hai lớp của mũ, nhìn từ bên cắt dọc */
  function figWhyFoam() {
    return svgWrap(290, cutaway(function () { return 24; }) + line('M92,64 L112,92', BLUE, 3) + line('M318,74 L276,108', AMBER, 3) +
      T(62, 34, 'Vỏ cứng', 'Hard shell', { fill: BLUE }) + T(340, 42, 'Lớp xốp', 'Foam', { fill: AMBER }));
  }

  /* Chuỗi 2: hai chỗ kiểm bằng ngón tay */
  function figWhyFit() {
    return svgWrap(290, childFront(120, 126, 1.45, { more: fingers(0, -15, 2) + fingers(0, 51, 1) }) + line('M264,104 L148,118', GREEN, 3) + line('M264,198 L148,206', AMBER, 3) +
      T(322, 98, '2 ngón', '2 fingers', { fill: GREEN }) + T(322, 192, '1 ngón', '1 finger', { fill: AMBER }));
  }

  /* Câu p4: mũ cắt dọc, số đo của bố ở ba chỗ, cùng một màu; chỗ sau dày 16 mm nên vẽ mỏng đúng tỉ lệ */
  function figFoam() {
    function thick(d) { return d <= 35 ? 16 : d >= 80 ? 24 : 20 - 4 * Math.cos((d - 35) / 45 * Math.PI); }   // chuyển dần, không gãy khúc
    function arrow(d) {
      var mm = thick(d), p = polar(CUT.R - 1, d), q2 = polar(CUT.R - mm * CUT.PX + 1, d);
      return line('M' + p.join(',') + ' L' + q2.join(','), INK, 4, ' data-mm="' + mm + '" data-deg="' + d + '"') + '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4.5" fill="' + INK + '"/><circle cx="' + q2[0] + '" cy="' + q2[1] + '" r="4.5" fill="' + INK + '"/>';
    }
    function lead(d, r) { return line('M' + polar(CUT.R + 13, d).join(',') + ' L' + polar(CUT.R + r, d).join(','), '#64748b', 2.5); }
    return svgWrap(290, cutaway(thick) + arrow(150) + arrow(90) + arrow(30) + lead(150, 26) + lead(30, 26) + lead(90, 22) +
      N(46, 100, '24 mm') + N(204, 30, '24 mm') + N(356, 100, '16 mm'));
  }

  /* Sơ đồ tóm tắt: ba hình, ba nhãn */
  function tape(x, y, w) {
    var s = '<path d="M' + (x - w) + ',' + y + ' Q' + x + ',' + (y + 14) + ' ' + (x + w) + ',' + y + ' v14 Q' + x + ',' + (y + 28) + ' ' + (x - w) + ',' + (y + 14) + ' Z" fill="#fde68a" stroke="#b45309" stroke-width="2.4"/>', i, k;
    for (i = -3; i <= 3; i++) { k = i / 4; s += line('M' + (x + k * w).toFixed(1) + ',' + (y + 7 * (1 - k * k) + 1).toFixed(1) + ' v6', '#b45309', 2.2); }
    return s;
  }
  function measured(x, y, s) { return at(x, y, s, childFront(0, 0, 1, { helmet: false, strap: false }) + tape(0, -16, 51)); }
  /** Lau vỏ mũ bằng khăn mềm (không vẽ chỗ cất mũ). */
  function wiped(x, y, s) {
    return at(x, y, s, helmetSide(0, 0, 1) + '<path d="M30,-66 Q52,-76 70,-58 L82,-28 Q62,-22 48,-32 Z" fill="#fff" stroke="#0f766e" stroke-width="3" stroke-linejoin="round"/>' + '<ellipse cx="74" cy="-56" rx="17" ry="12" fill="' + SKIN + '" stroke="#b97a45" stroke-width="2.4"/>' + line('M84,-58 L118,-84', SKIN, 15) + line('M-88,-72 v18 M-97,-63 h18 M-66,-98 v12 M-72,-92 h12', '#f59e0b', 4));
  }
  function figSummaryMap() {
    function cell(x, y, c, bg) { return '<rect x="' + x + '" y="' + y + '" width="188" height="194" rx="16" fill="' + bg + '" stroke="' + c + '" stroke-width="2.5"/>'; }
    return svgWrap(420, cell(8, 8, BLUE, '#eff6ff') + measured(102, 74, 0.7) + T(102, 170, '1. Chọn cỡ', '1. Pick a size', { fill: BLUE }) +
      cell(204, 8, GREEN, '#f0fdf4') + childFront(298, 74, 0.7) + T(298, 170, '2. Đội đúng', '2. Wear it right', { fill: GREEN }) +
      '<rect x="8" y="210" width="384" height="202" rx="16" fill="#fffbeb" stroke="' + AMBER + '" stroke-width="2.5"/>' + wiped(190, 304, 0.86) + T(200, 378, '3. Giữ gìn mũ', '3. Look after it', { fill: AMBER }));
  }

  /* Thẻ ý chính: chỉ có hình, chữ nằm ngay dưới thẻ */
  function kpPick() { return svgWrap(180, measured(122, 82, 1) + helmetSide(292, 116, 0.8)); }
  function kpWear() { return svgWrap(180, childFront(200, 82, 1)); }
  function kpCare() { return svgWrap(180, wiped(190, 122, 1)); }

  KL.registerLesson({
    id: 's3-helmet-fit',
    version: 3,
    minutes: 25,
    summary: q(
      'Vì sao mũ bảo hiểm có lớp xốp bên trong, cần đo cỡ đầu và chỉnh quai thế nào cho vừa vặn, và cần bảo quản mũ ra sao?',
      'Why does a helmet have inner foam, how do you pick the right head size and fit the strap, and how should you care for it?'
    ),
    terms: [
      { vi: 'lớp xốp EPS', en: 'EPS foam liner', note: q('phần xốp đặc nằm bên trong vỏ nhựa cứng của mũ bảo hiểm', 'the dense foam layer inside the hard outer plastic shell of a helmet') },
      { vi: 'chu vi đầu', en: 'head circumference', note: q('độ dài một vòng thước dây đo quanh đầu, ngay phía trên chân mày và tai', 'the distance around the head measured just above the eyebrows and ears') },
      { vi: 'quai cài cằm', en: 'chin strap', note: q('dây vải có khóa bấm vòng qua dưới cằm giúp giữ cố định mũ trên đầu', 'the buckled strap passing under the chin that holds the helmet in place') },
      { vi: 'tem hợp quy CR', en: 'CR safety mark', note: q('nhãn chứng nhận mũ bảo hiểm đã kiểm định đạt quy chuẩn kỹ thuật quốc gia', 'certification mark showing a helmet passed national safety standards') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-20', title: q('Dạy trẻ đội mũ bảo hiểm đúng cách', 'Teaching children to wear a helmet properly (Vietnamese)'), url: 'https://www.youtube.com/watch?v=fuH5zlI9hwQ' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-20', title: q('Hướng dẫn đội mũ bảo hiểm đúng cách khi tham gia giao thông', 'How to wear a helmet properly in traffic (Vietnamese)'), url: 'https://www.youtube.com/watch?v=9EAzz58BG9w' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('How to properly fit a bicycle helmet — NHTSA (tiếng Anh)', 'How to properly fit a bicycle helmet — NHTSA (English)'), url: search('NHTSA easy steps to properly fit a bicycle helmet kids') }
    ],
    steps: {
      hook: {
        scenario: q('Hôm qua An ngã xe đạp, mũ đập mạnh xuống sân. Bố mẹ đã đưa An đi khám, An vẫn khoẻ. Vỏ mũ chỉ trầy, không nứt.', 'Yesterday An fell off a bike and the helmet hit the ground hard. An’s parents went with An for a check and An is fine. The shell is scratched, not cracked.'),
        figure: {
          svg: figHook(),
          alt: q('Chiếc mũ bảo hiểm bị trầy vỏ nằm cạnh xe đạp.', 'A helmet with a scratched shell beside a bicycle.')
        },
        prompt: q('An nên làm gì với chiếc mũ?', 'What should An do with the helmet?'),
        options: [
          { text: q('Đội tiếp, vì vỏ ngoài không nứt', 'Keep wearing it; it has no cracks') },
          { text: q('Nhờ bố mẹ đổi sang một mũ mới', 'Ask parents to get a new helmet') },
          { text: q('Dán băng dính chỗ trầy rồi đội', 'Tape over the scratch and wear it') }
        ],
        answer: 1,
        reveal: q('**Mũ bị va mạnh thì phải thay!** Vỏ còn nguyên nhưng lớp xốp bên trong có thể đã lún, không đỡ được lần sau. Bị va đầu thì con báo người lớn ngay.', '**Replace a helmet after a hard hit!** The shell may look fine, but the foam inside may be crushed and cannot protect you again. If you hit your head, tell an adult right away.')
      },
      explore: {
        intro: q(
          'Chiếc mũ trên hình đang đội ngửa quá cao và cài quai quá lỏng. Hãy bấm các nút chỉnh mũ xuống cho khe trán vừa khoảng 2 ngón tay và siết quai cằm vừa khoảng 1 ngón tay.',
          'The helmet shown is tilted too far back with a loose strap. Click the buttons to bring the forehead gap to 2 fingers and the chin strap gap to 1 finger.'
        ),
        widget: 's3-helmet-fit/helmet-fit',
        tasks: [
          { id: 'fix-forehead', auto: true, text: q('Chỉnh vành mũ nằm ngang cách chân mày đúng 2 ngón tay.', 'Tilt the helmet level so the forehead gap is 2 fingers.') },
          { id: 'fix-strap', auto: true, text: q('Chỉnh quai cằm vừa khít 1 ngón tay trong khi vành mũ vẫn nằm đúng vị trí.', 'Tighten the chin strap to 1 finger while keeping the helmet level.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Cách mũ bảo hiểm bảo vệ não và hai điểm chỉnh vừa vặn', 'How a helmet protects the brain and two fit checks'),
            items: [
              {
                svg: figWhyFoam(),
                alt: q('Mũ cắt dọc: bên ngoài là vỏ cứng, bên trong là lớp xốp dày ôm quanh đầu.', 'A helmet cut open: a hard shell outside and thick foam around the head inside.'),
                text: q('Khi va mạnh, lớp xốp lún xuống, đỡ bớt lực cho đầu.', 'In a hard hit the foam crushes and softens the blow to your head.')
              },
              {
                svg: figWhyFit(),
                alt: q('Bạn nhỏ đội mũ ngang trán. Hai ngón tay nằm giữa chân mày và vành mũ, một ngón tay nằm giữa cằm và quai.', 'A child wears the helmet level. Two fingers fit between eyebrows and brim, one finger fits between chin and strap.'),
                text: q('Đội mũ nằm ngang che trán và cài quai cằm ôm gọn.', 'Sit the helmet level over brow with a snug chin strap.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'model',
            text: q(
              'Theo WHO (2023), đội mũ bảo hiểm khi đi xe giúp giảm mạnh nguy cơ chấn thương đầu.',
              'Per WHO (2023), wearing a helmet when riding greatly cuts head-injury risk.'
            )
          },
          {
            type: 'check',
            question: {
              id: 's3hf-w1',
              type: 'mcq',
              prompt: q('Tú muốn thay lớp xốp bằng bông gòn cho êm đầu. Khi ngã, mũ còn đỡ tốt không?', 'Tu wants to swap the foam for soft cotton wool. In a fall, does the helmet still protect well?'),
              options: [
                { text: q('Không, bông xẹp ngay nên ít đỡ lực', 'No, cotton squashes flat at once'), correct: true, feedback: q('Đúng. Xốp cứng lún từ từ nên đỡ lực tốt hơn.', 'Yes. Firm foam crushes slowly, so it cushions better.') },
                { text: q('Có, bông càng mềm càng đỡ tốt', 'Yes, softer means better protection'), feedback: q('Mềm quá thì xẹp ngay, đầu vẫn bị va mạnh.', 'Too soft goes flat at once, so the head still takes the hit.') },
                { text: q('Có, vì vỏ cứng ở ngoài đỡ hết lực', 'Yes, the hard shell takes it all'), feedback: q('Vỏ cứng không tự đỡ hết. Cần có lớp xốp bên trong.', 'The shell cannot do it alone. It needs foam inside.') },
                { text: q('Không, vì bông nặng hơn lớp xốp', 'No, cotton is heavier than foam'), feedback: q('Nặng hay nhẹ không phải lí do. Cần xem nó đỡ lực thế nào.', 'Weight is not the reason. What matters is how it cushions.') }
              ],
              explain: q('Lớp xốp của mũ lún từ từ nên đỡ bớt lực. Con không tự tháo hay thay lớp xốp.', 'Helmet foam crushes slowly and softens the hit. Never remove or swap it yourself.')
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummaryMap(),
          alt: q('Ba hình: đo vòng đầu để chọn cỡ, đội mũ ngang trán có cài quai, lau mũ bằng khăn mềm.', 'Three pictures: measuring a head to pick a size, a helmet worn level with the strap done up, wiping a helmet with a soft cloth.')
        },
        keyPoints: [
          {
            svg: kpPick(),
            alt: q('Thước dây quấn quanh trán bạn nhỏ, bên cạnh là chiếc mũ.', 'A tape measure around a child’s forehead beside a helmet.'),
            text: q('Đo vòng đầu để chọn đúng cỡ.', 'Measure head for right size.')
          },
          {
            svg: kpWear(),
            alt: q('Bạn nhỏ đội mũ ngang trán, quai vòng dưới cằm.', 'A child wears a level helmet with the strap under the chin.'),
            text: q('Đội ngang che trán, cài quai.', 'Wear level over brow, buckle.')
          },
          {
            svg: kpCare(),
            alt: q('Bàn tay cầm khăn mềm lau vỏ mũ.', 'A hand wipes the helmet shell with a soft cloth.'),
            text: q('Giữ gìn mũ cẩn thận.', 'Look after your helmet.')
          }
        ],
        links: [
          {
            lesson: 's3-nervous',
            note: q('Ôn lại bài Cơ quan thần kinh (TNXH 3) về hộp sọ và cách bảo vệ não bộ.', 'Review the Nervous System (Science 3) on the skull and protecting the brain.')
          },
          {
            lesson: 'm3-measure',
            note: q('Ôn lại bài Đo lường (Toán 3) với đơn vị cm và mm trong chọn cỡ mũ an toàn.', 'Review Measurement (Maths 3) using cm and mm for safe helmet sizing.')
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 's3hf-p1',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Bình đội mũ ngửa hẳn ra sau gáy, quai vẫn cài chắc. Nếu ngã chúi về phía trước, chỗ nào trên đầu dễ bị va nhất?', 'Binh wears his helmet tipped far back, with the strap done up. If he falls forwards, which part of his head is most likely to be hit?'),
            options: [
              { text: q('Trán, vì vành mũ nằm quá cao', 'The forehead; the brim is too high'), correct: true, feedback: q('Đúng. Mũ cần nằm ngang để che cả trán.', 'Yes. A helmet must sit level to cover the forehead.') },
              { text: q('Sau gáy, vì mũ dồn hết ra sau', 'The back; the helmet slid down there'), feedback: q('Phía sau đang được mũ che. Bình lại ngã về phía trước.', 'The back is covered. And Binh falls forwards.') },
              { text: q('Đỉnh đầu, vì mũ đội bị lệch', 'The top; the helmet is crooked'), feedback: q('Đỉnh đầu vẫn có mũ. Con xem phía trước còn gì che.', 'The top is still covered. What covers the front?') },
              { text: q('Không chỗ nào, vì quai đã chắc', 'Nowhere; the strap is done up well'), feedback: q('Quai chỉ giữ mũ. Chỗ không có mũ che vẫn bị va.', 'The strap only holds the helmet. Uncovered parts can still be hit.') }
            ],
            explain: q('Mũ ngửa ra sau làm hở trán. Con chỉnh vành nằm ngang rồi mới cài quai.', 'A tipped-back helmet leaves the forehead bare. Set the brim level, then buckle.')
          },
          {
            id: 's3hf-p2',
            type: 'mcq',
            kind: 'compute',
            prompt: q(
              'Bảng cỡ mũ (giả sử): S (48–51 cm), M (52–55 cm), L (56–59 cm). Vòng đầu An năm nay đo được 53 cm, còn mũ cỡ S cũ chỉ vừa tới 51 cm. An nên chọn cách nào?',
              'Helmet sizes (assumed): S (48–51 cm), M (52–55 cm), L (56–59 cm). An’s head is now 53 cm, while his old Size S fits up to 51 cm. What should An choose?'
            ),
            options: [
              { text: q('Đổi sang cỡ M vì đã vượt cỡ S thêm 2 cm', 'Switch to Size M, 2 cm past old Size S'), correct: true, feedback: q('Chính xác! 53 − 51 = 2 cm vượt cỡ S, và 53 cm nằm gọn trong khung 52 đến 55 cm của cỡ M.', 'Correct! 53 − 51 = 2 cm above Size S, and 53 cm fits squarely inside Size M (52 to 55 cm).') },
              { text: q('Đội tiếp cỡ S vì mũ chật một chút càng ôm', 'Keep old Size S since tighter feels snug'), feedback: q('Mũ chật hơn vòng đầu 2 cm sẽ kẹp đau và không ôm xuống đúng vị trí che trán; cần đổi sang cỡ M.', 'A helmet 2 cm too small pinches and sits too high off the brow; switch to Size M.') },
              { text: q('Mua hẳn cỡ L vì 53 cm sắp chạm mức 56 cm', 'Buy Size L since 53 cm is close to 56 cm'), feedback: q('Cỡ L (56–59 cm) rộng hơn vòng đầu 53 cm nên sẽ lắc lư; cỡ M (52–55 cm) mới vừa đúng.', 'Size L (56–59 cm) is too wide and wobbles on a 53 cm head; Size M is the right fit.') },
              { text: q('Tháo bớt đệm trong mũ S để rộng thêm 2 cm', 'Remove Size S pads to gain 2 cm of room'), feedback: q('Không bao giờ tháo lớp đệm hoặc xốp của mũ vì làm giảm bảo vệ; hãy đổi sang cỡ M.', 'Never remove helmet padding or foam; upgrade to Size M for safe fit.') }
            ],
            explain: q('53 − 51 = 2 cm vượt giới hạn tối đa của cỡ S (48–51 cm), nên An cần đổi sang cỡ M (52–55 cm) để mũ ôm đúng vị trí.', '53 − 51 = 2 cm past Size S (48–51 cm), so An should switch to Size M (52–55 cm) for safe coverage.')
          },
          {
            id: 's3hf-p3',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Trời lạnh, Nam đội mũ len dày rồi mới đội mũ bảo hiểm lên trên. Nam bảo: "Thêm một lớp, càng an toàn!" Con nghĩ gì về lời Nam?', 'On a cold day Nam puts his helmet on over a thick woolly hat. "One more layer, even safer!" he says. What do you think?'),
            options: [
              { text: q('Mũ bị kênh lên, không ôm sát đầu', 'The helmet sits high and is not snug'), correct: true, feedback: q('Đúng. Mũ kênh thì dễ xoay và lệch khi ngã.', 'Yes. A lifted helmet twists and shifts in a fall.') },
              { text: q('Mũ len dày làm hỏng lớp xốp mũ', 'The woolly hat spoils the foam inside'), feedback: q('Len không làm hỏng xốp. Con xem mũ còn vừa đầu không.', 'Wool does not ruin foam. Check whether the helmet still fits.') },
              { text: q('Phải đội mũ len ra ngoài mũ cứng', 'The woolly hat should go on the outside'), feedback: q('Đội ở ngoài cũng dễ trượt và che mắt.', 'On the outside it can slip and cover your eyes.') },
              { text: q('Nam đúng, thêm lớp thì đầu êm hơn', 'Nam is right; more layers are softer'), feedback: q('Êm hơn chưa chắc an toàn. Mũ phải ôm vừa đầu.', 'Softer is not always safer. The helmet must fit the head.') }
            ],
            explain: q('Mũ bảo hiểm phải ôm sát đầu. Trời lạnh, con mặc áo ấm, không đội mũ dày bên trong.', 'A helmet must hug your head. On cold days wear a warm coat, not a thick hat underneath.')
          },
          {
            id: 's3hf-p4',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: figFoam(),
              alt: q('Mũ cắt dọc với lớp xốp phía trước 24 mm, đỉnh 24 mm, phía sau 16 mm.', 'Cutaway helmet with foam 24 mm at the front, 24 mm on top and 16 mm at the back.')
            },
            prompt: q('Nối bài Đo lường: mũ mới có lớp xốp dày 24 mm ở mọi chỗ. Sau cú ngã, bố đo lại như hình (giả sử). Mũ đã bị đập ở chỗ nào?', 'Linking Measurement: a new helmet has foam 24 mm thick everywhere. After a fall Dad measures again, as in the picture (assumed). Where was the helmet hit?'),
            options: [
              { text: q('Phía sau, vì xốp mỏng đi 8 mm', 'At the back; the foam lost 8 mm'), correct: true, feedback: q('Đúng. 24 − 16 = 8 mm. Chỗ xốp lún là chỗ đã đỡ cú va.', 'Yes. 24 − 16 = 8 mm. The crushed spot took the hit.') },
              { text: q('Phía trước, vì xốp vẫn dày 24 mm', 'At the front; it is still 24 mm'), feedback: q('Vẫn 24 mm nghĩa là chỗ đó chưa bị lún.', 'Still 24 mm means that spot was not crushed.') },
              { text: q('Đỉnh đầu, vì chỗ đó cao nhất mũ', 'On top; that is the highest part'), feedback: q('Con xem số đo ở đỉnh: xốp có mỏng đi không?', 'Check the number on top: did the foam get thinner?') },
              { text: q('Cả ba chỗ, vì mũ đã bị ngã mạnh', 'All three; it was a hard fall'), feedback: q('Hai chỗ vẫn dày như mũ mới. Con tìm chỗ khác đi.', 'Two spots are as thick as new. Find the one that changed.') }
            ],
            explain: q('Xốp phía sau từ 24 mm còn 16 mm, mỏng đi 8 mm. Mũ này không dùng nữa.', 'The back foam went from 24 mm to 16 mm, 8 mm thinner. Do not use this helmet again.')
          },
          {
            id: 's3hf-p5',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Mẹ định mua mũ to hơn cỡ đầu để con đội tới lớp 6. Vì sao không nên?', 'Mum plans to buy a helmet bigger than your head size so it lasts until Grade 6. Why is that not a good idea?'),
            options: [
              { text: q('Mũ dễ xoay và tụt xuống che mắt', 'It can twist and slip over your eyes'), correct: true, feedback: q('Đúng. Mũ phải vừa đầu ngay hôm nay.', 'Yes. A helmet must fit your head today.') },
              { text: q('Lớp xốp trong mũ to sẽ cứng hơn', 'Foam in a big helmet is much harder'), feedback: q('Cỡ mũ không làm xốp cứng hơn.', 'Helmet size does not make the foam harder.') },
              { text: q('Mũ to nên mau hết hạn hơn mũ nhỏ', 'A big helmet expires a lot sooner'), feedback: q('Hạn dùng không tính theo cỡ mũ.', 'The lifespan does not depend on size.') },
              { text: q('Đội mũ to thì nóng đầu hơn mũ nhỏ', 'A big helmet makes your head hotter'), feedback: q('Nóng một chút không phải điều nguy hiểm nhất.', 'A little warmth is not the main danger.') }
            ],
            explain: q('Chọn mũ theo vòng đầu bây giờ. Đầu lớn lên thì đổi cỡ.', 'Choose by your head size now. Change size as you grow.')
          },
          {
            id: 's3hf-p6',
            type: 'numeric',
            kind: 'compute',
            prompt: q('Tem trong mũ của Lan ghi: sản xuất năm 2021. Mẹ mua mũ năm 2023 (giả sử). Hãng khuyên thay mũ sau 5 năm kể từ năm sản xuất. Đến năm nào thì nên thay?', 'The label in Lan’s helmet says: made in 2021. Mum bought it in 2023 (assumed). The maker advises replacing it 5 years after it was made. In which year should it be replaced?'),
            answer: 2026,
            tolerance: 0,
            unit: q('năm', 'year'),
            commonErrors: [
              { value: 2028, feedback: q('Con tính từ năm mua. Hãng tính từ năm sản xuất.', 'You counted from the year it was bought; the maker counts from the year it was made.') }
            ],
            wrongFeedback: q('Đọc lại: 5 năm được tính từ năm nào?', 'Read again: the 5 years start from which year?'),
            explain: q('Tính từ năm sản xuất: 2021 + 5 = 2026.', 'Count from the year it was made: 2021 + 5 = 2026.')
          }
        ]
      },
      apply: {
        intro: q('Bốn tình huống ở nhà và trên đường. Con chọn cách giữ đầu và mắt an toàn nhất.', 'Four situations at home and on the road. Pick the safest choice for your head and eyes.'),
        questions: [
          {
            id: 's3hf-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Dì chở Minh bằng xe đạp điện sang nhà bà, rất gần. Minh đã đội mũ nhưng quai chưa cài. Dì giục: "Xe này chậm mà, lên đi con!" Minh nên làm gì?', 'Minh’s aunt is taking him to Grandma’s, very near, on an e-bike. His helmet is on but not fastened. "This bike is slow, hop on!" she says. What should Minh do?'),
            options: [
              { text: q('Xin dì đợi, cài quai xong mới lên', 'Ask her to wait, fasten it, get on'), correct: true, feedback: q('Đúng. Đi gần hay chậm vẫn đội mũ và cài quai.', 'Yes. Near or slow, wear it and fasten it.') },
              { text: q('Lên xe, lấy một tay giữ mũ cho chắc', 'Get on and hold it with one hand'), feedback: q('Tay cần bám xe, và không giữ nổi mũ khi ngã.', 'Your hand must hold on, and cannot keep a helmet on in a fall.') },
              { text: q('Lên xe, ra tới đường lớn mới cài', 'Get on, fasten it on the main road'), feedback: q('Ngã có thể xảy ra ngay trong ngõ.', 'A fall can happen in the lane too.') },
              { text: q('Cất mũ đi, vì nhà bà ở rất gần', 'Put it away, as Grandma lives near'), feedback: q('Đường gần vẫn có thể ngã.', 'You can fall on a short trip too.') }
            ],
            explain: q('Đi xe máy, xe đạp điện, cả người lái và người ngồi sau đều phải đội mũ và cài quai.', 'On motorbikes and e-bikes, both rider and passenger must wear a helmet and fasten the strap.')
          },
          {
            id: 's3hf-a2',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Chi thích một chiếc mũ mỏng, giá rẻ, in hình siêu nhân, bán ở vỉa hè. Trước khi mua để đi xe máy, Chi nên cùng mẹ xem điều gì nhất?', 'Chi likes a thin, cheap helmet with a superhero on it at a street stall. Before buying it for motorbike rides, what should Chi and Mum check first?'),
            options: [
              { text: q('Bên trong có lớp xốp và tem CR không', 'If it has foam inside and a CR mark'), correct: true, feedback: q('Đúng. Thiếu hai thứ đó thì mũ không bảo vệ được đầu.', 'Yes. Without them it cannot protect your head.') },
              { text: q('Các bạn trong lớp có đội loại này không', 'If classmates wear this same kind'), feedback: q('Nhiều bạn đội chưa chắc là mũ tốt.', 'Many friends wearing it does not make it good.') },
              { text: q('Mũ có nhẹ và cất gọn vào cặp không', 'If it is light and fits in a school bag'), feedback: q('Mũ gọn nhẹ mà thiếu lớp xốp thì không an toàn.', 'Light and small is not safe if the foam is missing.') },
              { text: q('Trên mũ có in chữ “bảo hiểm” không', 'If the word “safety” is printed on it'), feedback: q('Chữ in ngoài ai cũng in được. Con tìm tem CR.', 'Anyone can print a word. Look for the CR mark.') }
            ],
            explain: q('Mũ tốt có vỏ cứng, lớp xốp, quai chắc và tem CR.', 'A good helmet has a hard shell, foam, a strong strap and a CR mark.')
          },
          {
            id: 's3hf-a3',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Buổi tối, bố chở Tú bằng xe máy. Tú nên chọn cách nào cho kính gắn trên mũ?', 'In the evening Dad takes Tu on the motorbike. Which choice is best for the visor on the helmet?'),
            options: [
              { text: q('Kính trong đã được lau sạch', 'A clear visor, wiped clean'), correct: true, feedback: q('Đúng. Chắn được bụi mà mắt vẫn thấy rõ.', 'Yes. It stops dust and you still see well.') },
              { text: q('Kính đen cho đỡ chói đèn xe', 'A dark visor to cut the glare'), feedback: q('Trời tối mà đeo kính đen thì gần như không thấy gì.', 'At night a dark visor hides almost everything.') },
              { text: q('Kính trầy mờ vẫn chắn bụi', 'A scratched visor to stop dust'), feedback: q('Kính trầy làm đèn xe loá ra, rất khó nhìn.', 'Scratches spread the headlights and blur your view.') },
              { text: q('Bỏ kính ra cho mát cả mặt', 'No visor, to keep the face cool'), feedback: q('Bụi và côn trùng dễ bay vào mắt.', 'Dust and insects can fly into your eyes.') }
            ],
            explain: q('Kính trong và sạch vừa che bụi vừa cho mắt nhìn rõ.', 'A clean, clear visor keeps dust out and lets you see.')
          },
          {
            id: 's3hf-a4',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Đi học về, An tìm chỗ cất mũ bảo hiểm. Chỗ nào giữ mũ bền nhất?', 'Home from school, An looks for a place to keep the helmet. Where will it last longest?'),
            options: [
              { text: q('Trên kệ trong nhà, cạnh tủ giày', 'On an indoor shelf, by the shoe rack'), correct: true, feedback: q('Đúng. Chỗ mát, khô giữ vỏ và xốp bền lâu.', 'Yes. Cool and dry keeps shell and foam strong.') },
              { text: q('Trong cốp xe đang đỗ ngoài nắng', 'In a motorbike box out in the sun'), feedback: q('Cốp xe ngoài nắng rất nóng, làm yếu nhựa và xốp.', 'A box in the sun gets very hot and weakens plastic and foam.') },
              { text: q('Ngoài ban công nắng cho khô mồ hôi', 'On a sunny balcony to dry the sweat'), feedback: q('Nắng gắt lâu làm nhựa giòn. Mồ hôi thì để chỗ thoáng.', 'Long strong sun makes plastic brittle. Dry sweat in an airy spot.') },
              { text: q('Dưới chồng sách nặng cho khỏi rơi', 'Under heavy books so it stays put'), feedback: q('Vật nặng đè lên có thể làm mũ méo, xốp lún.', 'Heavy things can bend the helmet and crush the foam.') }
            ],
            explain: q('Cất mũ nơi mát, khô, không có vật nặng đè lên.', 'Keep the helmet cool and dry, with nothing heavy on top.')
          }
        ],
        mission: q(
          'Hôm nay ở nhà, hãy cùng bố mẹ kiểm tra chiếc mũ con đang đội: xem tem hợp quy CR, kiểm tra độ sạch của kính chắn và cất mũ ở chỗ râm mát sau khi đi về.',
          'At home today, inspect your helmet with a parent: check for the CR safety mark, make sure the visor is clean, and store the helmet in a cool shaded spot.'
        )
      },
      review: {
        cards: [
          { id: 's3hf-r1', front: q('Lớp xốp EPS bên trong mũ bảo hiểm có tác dụng gì khi va chạm?', 'What does the inner EPS foam liner do during a crash?'), back: q('Nén lún xuống để hấp thụ lực va đập, giúp bảo vệ hộp sọ và não bộ bên trong.', 'It crushes to absorb impact energy, protecting the skull and brain inside.') },
          { id: 's3hf-r2', front: q('Sau cú ngã đập đầu mạnh, vỏ mũ ngoài không nứt nhưng xốp lún thì phải làm gì?', 'After a hard hit, if the outer shell looks fine but inner foam is dented, what should you do?'), back: q('Thay mũ bảo hiểm mới vì lớp xốp chỉ hấp thụ lực va chạm mạnh tốt một lần.', 'Replace the helmet because EPS foam cushions a hard impact well only once.') },
          { id: 's3hf-r3', front: q('Nêu quy tắc kiểm tra nhanh "2 ngón – 1 ngón" khi đội mũ bảo hiểm.', 'What is the quick "2 fingers – 1 finger" helmet fit check?'), back: q('Vành mũ nằm ngang cách chân mày khoảng 2 ngón tay; quai dưới cằm cài vừa khít khoảng 1 ngón tay.', 'Helmet sits level about 2 fingers above eyebrows; chin strap fits snugly with about 1 finger under the chin.') },
          { id: 's3hf-r4', front: q('Vì sao nên chọn mũ có tem hợp quy CR và cất mũ nơi râm mát?', 'Why choose a CR-certified helmet and store it in cool shade?'), back: q('Tem CR chứng nhận mũ đủ vỏ cứng và xốp chuẩn; tránh nắng gắt và cốp nóng giúp nhựa và xốp bền lâu.', 'The CR mark certifies proper shell and foam; shade keeps heat from weakening plastic and EPS foam.') },
          { id: 's3hf-r5', front: q('Khi đi xe máy hay xe đạp điện, người lái và người ngồi sau cần làm gì với mũ bảo hiểm?', 'When riding a motorcycle or e-bike, what must both driver and passenger do with a helmet?'), back: q('Luôn đội mũ bảo hiểm đạt chuẩn và cài quai chắc chắn, kể cả khi đi quãng đường ngắn.', 'Always wear a certified helmet and buckle the chin strap securely, even on short trips.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
