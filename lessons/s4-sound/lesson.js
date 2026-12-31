/* CHỜ ĐỐI CHIẾU SGK
 * s4-sound — Âm thanh từ đâu ra và đi xa thế nào? (Khoa học lớp 4)
 * Nguồn tham khảo phạm vi: Chương trình GDPT 2018 môn Khoa học lớp 4 (TT 32/2018/TT-BGDĐT).
 * Lời văn, hình minh hoạ SVG, widget và câu hỏi biên soạn mới 100%, không sao chép nguồn ngoài.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  function bi(vi, en) { return { vi: vi, en: en }; }
  function ytSearch(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  function svgWrap(h, body) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 ' + h + '" width="400" height="' + h + '">' +
      '<rect x="0" y="0" width="400" height="' + h + '" rx="12" fill="#f8fafc"/>' +
      body + '</svg>';
  }

  function biSvg(x, y, vi, en, opts) {
    var o = opts || {};
    var sz = o.size || 22;
    var esz = o.enSize || Math.max(18, sz - 4);
    var dy = o.dy || Math.ceil(sz * 1.12);
    var anc = o.anchor || 'middle';
    var fill = o.fill || '#0f172a';
    var efill = o.enFill || '#475569';
    var w = o.weight || 700;
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + x + '" y="' + y + '" text-anchor="' + anc + '" font-size="' + sz + '" font-weight="' + w + '" fill="' + fill + '">' + vi + '</text>' +
      '<text class="en" x="' + x + '" y="' + (y + dy) + '" text-anchor="' + anc + '" font-size="' + esz + '" font-weight="600" fill="' + efill + '">' + en + '</text>' +
      '</g>';
  }

  /** Draw a real-looking child (hair, eyes, smile, shirt, arms, legs — never a plain circle head). */
  function personSvg(x, y, shirt, opts) {
    var o = opts || {};
    var armToThroat = !!o.armToThroat;
    var armLeft = armToThroat
      ? '<line x1="' + (x - 11) + '" y1="' + (y + 14) + '" x2="' + (x - 3) + '" y2="' + (y + 6) + '" stroke="#fed7aa" stroke-width="4.5" stroke-linecap="round"/>'
      : '<line x1="' + (x - 11) + '" y1="' + (y + 14) + '" x2="' + (x - 20) + '" y2="' + (y + 26) + '" stroke="#fed7aa" stroke-width="4.5" stroke-linecap="round"/>';
    return '<g class="obj-person">' +
      '<line x1="' + (x - 6) + '" y1="' + (y + 36) + '" x2="' + (x - 8) + '" y2="' + (y + 56) + '" stroke="#1e3a8a" stroke-width="5" stroke-linecap="round"/>' +
      '<line x1="' + (x + 6) + '" y1="' + (y + 36) + '" x2="' + (x + 8) + '" y2="' + (y + 56) + '" stroke="#1e3a8a" stroke-width="5" stroke-linecap="round"/>' +
      '<rect x="' + (x - 12) + '" y="' + (y + 8) + '" width="24" height="29" rx="7" fill="' + (shirt || '#38bdf8') + '" stroke="#0369a1" stroke-width="1.8"/>' +
      armLeft +
      '<line x1="' + (x + 11) + '" y1="' + (y + 14) + '" x2="' + (x + 20) + '" y2="' + (y + 26) + '" stroke="#fed7aa" stroke-width="4.5" stroke-linecap="round"/>' +
      '<circle cx="' + x + '" cy="' + (y - 6) + '" r="12" fill="#fed7aa" stroke="#9a3412" stroke-width="1.5"/>' +
      '<path d="M ' + (x - 12) + ' ' + (y - 8) + ' Q ' + x + ' ' + (y - 23) + ' ' + (x + 12) + ' ' + (y - 8) + ' Z" fill="#1e293b"/>' +
      '<circle cx="' + (x - 4) + '" cy="' + (y - 7) + '" r="1.7" fill="#0f172a"/>' +
      '<circle cx="' + (x + 4) + '" cy="' + (y - 7) + '" r="1.7" fill="#0f172a"/>' +
      '<path d="M ' + (x - 4) + ' ' + (y - 1) + ' Q ' + x + ' ' + (y + 3) + ' ' + (x + 4) + ' ' + (y - 1) + '" fill="none" stroke="#9a3412" stroke-width="1.6" stroke-linecap="round"/>' +
      '</g>';
  }

  /** Small drum icon helper. */
  function drumSvg(x, y, vib) {
    return '<g class="obj-drum">' +
      '<rect x="' + x + '" y="' + y + '" width="68" height="44" rx="6" fill="#dc2626" stroke="#991b1b" stroke-width="2"/>' +
      '<ellipse cx="' + (x + 34) + '" cy="' + y + '" rx="34" ry="9" fill="#fef3c7" stroke="#92400e" stroke-width="2"/>' +
      (vib ? '<path d="M ' + (x + 6) + ' ' + (y - 10) + ' Q ' + (x + 34) + ' ' + (y - 18) + ' ' + (x + 62) + ' ' + (y - 10) + '" fill="none" stroke="#f59e0b" stroke-width="2.5" stroke-dasharray="4 3"/>' : '') +
      '</g>';
  }

  /* ---- SVG figures ---- */

  // Hook: child touching throat while saying "Aaa!" vs silent
  var svgHook = svgWrap(214,
    personSvg(112, 86, '#38bdf8', { armToThroat: true }) +
    '<path d="M 140 74 Q 150 82 140 90" fill="none" stroke="#0284c7" stroke-width="2.8" stroke-linecap="round"/>' +
    '<path d="M 150 68 Q 162 82 150 96" fill="none" stroke="#0284c7" stroke-width="2.8" stroke-linecap="round"/>' +
    biSvg(112, 174, 'Đang nói', 'Speaking', { size: 22, fill: '#0369a1' }) +
    '<line x1="200" y1="24" x2="200" y2="196" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="5 4"/>' +
    personSvg(288, 86, '#fb923c', { armToThroat: true }) +
    biSvg(288, 174, 'Im lặng', 'Silent', { size: 22, fill: '#64748b' })
  );

  // Chain 1: vibrating ruler on desk edge makes sound
  var svgChain1 = svgWrap(200,
    '<rect x="24" y="96" width="166" height="22" rx="4" fill="#d97706" stroke="#92400e" stroke-width="2"/>' +
    '<rect x="130" y="88" width="170" height="8" rx="3" fill="#38bdf8" stroke="#0369a1" stroke-width="1.8"/>' +
    '<path d="M 205 74 Q 252 62 298 76" fill="none" stroke="#0284c7" stroke-width="2.5" stroke-dasharray="4 3"/>' +
    '<path d="M 205 112 Q 252 124 298 110" fill="none" stroke="#0284c7" stroke-width="2.5" stroke-dasharray="4 3"/>' +
    biSvg(200, 158, 'Vật rung tạo ra âm thanh', 'Vibrating objects make sound', { size: 22, fill: '#0369a1' })
  );

  // Chain 2: 3 media — air, water, solid
  var svgChain2 = svgWrap(210,
    '<g class="obj-media">' +
      '<rect x="14" y="24" width="114" height="122" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>' +
      '<path d="M 48 64 Q 71 52 94 64" fill="none" stroke="#0284c7" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M 44 82 Q 71 70 98 82" fill="none" stroke="#0284c7" stroke-width="3" stroke-linecap="round"/>' +
      biSvg(71, 114, 'Không khí', 'Air', { size: 21, enSize: 18, dy: 22, fill: '#0369a1' }) +
    '</g>' +
    '<g class="obj-media">' +
      '<rect x="143" y="24" width="114" height="122" rx="12" fill="#cffafe" stroke="#0891b2" stroke-width="2"/>' +
      '<path d="M 162 66 Q 181 56 200 66 T 238 66" fill="none" stroke="#0891b2" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M 162 84 Q 181 74 200 84 T 238 84" fill="none" stroke="#0891b2" stroke-width="3" stroke-linecap="round"/>' +
      biSvg(200, 114, 'Nước', 'Water', { size: 21, enSize: 18, dy: 22, fill: '#0e7490' }) +
    '</g>' +
    '<g class="obj-media">' +
      '<rect x="272" y="24" width="114" height="122" rx="12" fill="#ffedd5" stroke="#ea580c" stroke-width="2"/>' +
      '<rect x="294" y="54" width="70" height="32" rx="4" fill="#fb923c" stroke="#9a3412" stroke-width="2"/>' +
      biSvg(329, 114, 'Vật rắn', 'Solids', { size: 21, enSize: 18, dy: 22, fill: '#c2410c' }) +
    '</g>' +
    biSvg(200, 178, 'Truyền qua khí, nước, vật rắn', 'Travels in air, water, solids', { size: 21, enSize: 18, dy: 22, fill: '#0f172a' })
  );

  // Chain 3: near vs far from drum
  var svgChain3 = svgWrap(210,
    drumSvg(26, 86, true) +
    '<path d="M 106 72 Q 118 96 106 120" fill="none" stroke="#dc2626" stroke-width="3" stroke-linecap="round"/>' +
    '<path d="M 122 66 Q 136 96 122 126" fill="none" stroke="#f59e0b" stroke-width="2.5" stroke-linecap="round"/>' +
    personSvg(186, 84, '#38bdf8') +
    biSvg(186, 174, 'Gần: to', 'Near: loud', { size: 21, enSize: 18, dy: 22, fill: '#dc2626' }) +
    personSvg(334, 84, '#4ade80') +
    biSvg(334, 174, 'Xa: nhỏ', 'Far: quiet', { size: 21, enSize: 18, dy: 22, fill: '#0284c7' })
  );

  // Check 1: one ear resting on a wooden desk, a hand knocking at the other end
  var svgTable = svgWrap(200,
    '<rect x="36" y="102" width="328" height="18" rx="4" fill="#d97706" stroke="#92400e" stroke-width="2"/>' +
    '<rect x="54" y="120" width="14" height="66" fill="#92400e"/>' +
    '<rect x="332" y="120" width="14" height="66" fill="#92400e"/>' +
    '<g class="obj-person">' +
      '<path d="M 40 100 Q 38 62 74 66 L 92 74 L 92 100 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>' +
      '<circle cx="112" cy="80" r="20" fill="#fed7aa" stroke="#9a3412" stroke-width="2"/>' +
      '<path d="M 95 90 Q 88 60 112 59 Q 122 59 128 67 Q 106 66 103 96 Z" fill="#1e293b"/>' +
      '<circle cx="121" cy="76" r="2.2" fill="#0f172a"/>' +
      '<path d="M 124 87 Q 128 88 130 85" fill="none" stroke="#9a3412" stroke-width="2" stroke-linecap="round"/>' +
      '<ellipse cx="112" cy="99" rx="6" ry="3.5" fill="#fdba74" stroke="#9a3412" stroke-width="1.5"/>' +
    '</g>' +
    '<g class="obj-knock">' +
      '<path d="M 366 34 L 326 72" stroke="#4ade80" stroke-width="15" stroke-linecap="round"/>' +
      '<rect x="300" y="70" width="28" height="24" rx="9" fill="#fed7aa" stroke="#9a3412" stroke-width="2"/>' +
      '<path d="M 307 94 V 84 M 314 94 V 84 M 321 94 V 84" stroke="#9a3412" stroke-width="1.6"/>' +
      '<path d="M 290 96 L 282 90 M 292 86 L 286 78" stroke="#dc2626" stroke-width="3" stroke-linecap="round"/>' +
    '</g>' +
    biSvg(200, 152, 'Gõ nhẹ một đầu bàn', 'A gentle tap at one end', { size: 21, enSize: 18, dy: 22, fill: '#334155' })
  );

  // Myth figure: sound does not need wind — calm room still carries sound
  var svgMyth = svgWrap(210,
    drumSvg(34, 78, true) +
    '<path d="M 116 68 Q 128 94 116 120" fill="none" stroke="#0284c7" stroke-width="3" stroke-linecap="round"/>' +
    '<path d="M 136 62 Q 150 94 136 126" fill="none" stroke="#0284c7" stroke-width="2.5" stroke-linecap="round"/>' +
    '<path d="M 156 56 Q 172 94 156 132" fill="none" stroke="#0284c7" stroke-width="2" stroke-linecap="round"/>' +
    personSvg(294, 78, '#fb923c') +
    biSvg(200, 174, 'Phòng kín không gió vẫn nghe rõ', 'Still room carries sound clearly', { size: 21, enSize: 18, dy: 22, fill: '#0369a1' })
  );

  // Summary figure: 3 key pillars
  var svgSummary = svgWrap(210,
    '<g class="obj-box">' +
      '<rect x="14" y="20" width="116" height="168" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>' +
      biSvg(72, 62, 'Vật rung', 'Vibrates', { size: 21, enSize: 18, dy: 24, fill: '#0369a1' }) +
      biSvg(72, 130, 'Ngừng: tắt', 'Stops: quiet', { size: 20, enSize: 18, dy: 22, fill: '#0f172a' }) +
    '</g>' +
    '<g class="obj-box">' +
      '<rect x="142" y="20" width="116" height="168" rx="12" fill="#ffedd5" stroke="#ea580c" stroke-width="2.5"/>' +
      biSvg(200, 62, 'Truyền đi', 'Travels', { size: 21, enSize: 18, dy: 24, fill: '#c2410c' }) +
      biSvg(200, 130, 'Xa: nhỏ', 'Far: quiet', { size: 20, enSize: 18, dy: 22, fill: '#0f172a' }) +
    '</g>' +
    '<g class="obj-box">' +
      '<rect x="270" y="20" width="116" height="168" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>' +
      biSvg(328, 62, 'Giữ tai', 'Ear care', { size: 21, enSize: 18, dy: 24, fill: '#15803d' }) +
      biSvg(328, 130, 'Tránh ồn', 'Keep it low', { size: 20, enSize: 18, dy: 22, fill: '#0f172a' }) +
    '</g>'
  );

  // Practice Q1: two divers underwater, one knocks two stones together
  function diver(x, y, dir, suit) {
    return '<g class="obj-diver" transform="translate(' + x + ' ' + y + ') scale(' + dir + ' 1)">' +
      '<path d="M -44 8 L -78 0 L -80 14 L -46 18 Z M -44 18 L -76 26 L -72 38 L -42 26 Z" fill="' + suit + '" stroke="#0f172a" stroke-width="1.8"/>' +
      '<path d="M -78 0 L -98 -6 L -96 14 L -80 14 Z M -76 26 L -94 30 L -88 44 L -72 38 Z" fill="#facc15" stroke="#854d0e" stroke-width="1.8"/>' +
      '<rect x="-40" y="-14" width="42" height="14" rx="7" fill="#94a3b8" stroke="#475569" stroke-width="2"/>' +
      '<rect x="-48" y="0" width="58" height="26" rx="12" fill="' + suit + '" stroke="#0f172a" stroke-width="1.8"/>' +
      '<path d="M 0 18 L 26 30" stroke="' + suit + '" stroke-width="9" stroke-linecap="round"/>' +
      '<circle cx="22" cy="4" r="15" fill="#fed7aa" stroke="#9a3412" stroke-width="1.8"/>' +
      '<path d="M 8 0 Q 12 -14 26 -11 L 22 -4 Z" fill="#1e293b"/>' +
      '<rect x="22" y="-5" width="16" height="12" rx="4" fill="#e0f2fe" stroke="#0f172a" stroke-width="2.4"/>' +
      '<circle cx="31" cy="1" r="2" fill="#0f172a"/>' +
      '</g>';
  }
  var svgDiver = svgWrap(200,
    '<rect x="8" y="10" width="384" height="182" rx="10" fill="#bae6fd"/>' +
    '<path d="M 8 22 Q 32 10 56 22 T 104 22 T 152 22 T 200 22 T 248 22 T 296 22 T 344 22 T 392 22" fill="none" stroke="#0284c7" stroke-width="3"/>' +
    diver(112, 84, 1, '#0ea5e9') + diver(290, 84, -1, '#f97316') +
    '<ellipse cx="146" cy="116" rx="9" ry="7" fill="#78716c" stroke="#292524" stroke-width="2"/>' +
    '<ellipse cx="161" cy="112" rx="9" ry="7" fill="#a8a29e" stroke="#292524" stroke-width="2"/>' +
    '<path d="M 176 102 Q 184 114 176 126 M 188 96 Q 198 114 188 132 M 200 90 Q 212 114 200 138" fill="none" stroke="#0369a1" stroke-width="3" stroke-linecap="round"/>' +
    biSvg(200, 160, 'Gõ hai viên đá dưới nước', 'Two stones knocked underwater', { size: 21, enSize: 18, dy: 22, fill: '#0c4a6e' })
  );

  // Apply Q1: paper-cup string telephone (taut string)
  var svgCupPhone = svgWrap(200,
    personSvg(90, 82, '#38bdf8') +
    '<polygon points="104,76 124,70 124,96 104,90" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/>' +
    '<line x1="124" y1="83" x2="276" y2="83" stroke="#0f172a" stroke-width="2.5"/>' +
    '<polygon points="296,76 276,70 276,96 296,90" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/>' +
    personSvg(310, 82, '#fb923c') +
    biSvg(200, 168, 'Dây chỉ căng giữa hai cốc giấy', 'Taut string between two cups', { size: 21, enSize: 18, dy: 22, fill: '#334155' })
  );

  // Practice: rice on cling film stretched over a bowl, a small speaker beside it (not touching)
  var svgFilm = svgWrap(200,
    '<path d="M 60 92 L 78 146 Q 80 152 88 152 L 172 152 Q 180 152 182 146 L 200 92 Z" fill="#fde68a" stroke="#b45309" stroke-width="2.5"/>' +
    '<ellipse cx="130" cy="92" rx="70" ry="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>' +
    [[92, 92], [108, 88], [122, 95], [136, 89], [150, 95], [166, 91]].map(function (p) {
      return '<ellipse class="obj-grain" cx="' + p[0] + '" cy="' + p[1] + '" rx="5" ry="2.6" fill="#ffffff" stroke="#475569" stroke-width="1.3"/>';
    }).join('') +
    '<g class="obj-speaker"><rect x="262" y="66" width="64" height="86" rx="8" fill="#334155" stroke="#0f172a" stroke-width="2.5"/>' +
    '<circle cx="294" cy="122" r="20" fill="#94a3b8" stroke="#0f172a" stroke-width="2"/><circle cx="294" cy="122" r="7" fill="#334155"/>' +
    '<circle cx="294" cy="84" r="9" fill="#94a3b8" stroke="#0f172a" stroke-width="2"/></g>' +
    '<path d="M 248 84 Q 236 104 248 124 M 234 76 Q 220 104 234 132" fill="none" stroke="#dc2626" stroke-width="3" stroke-linecap="round"/>' +
    biSvg(130, 48, 'Màng bọc căng', 'Tight cling film', { size: 21, enSize: 18, dy: 22, fill: '#0369a1' }) +
    biSvg(294, 172, 'Loa nhỏ', 'Small speaker', { size: 21, enSize: 18, dy: 20, fill: '#334155' })
  );

  // Apply Q2: a tissue box with three rubber bands
  var svgBands = svgWrap(192,
    '<path d="M 66 58 L 98 30 L 334 30 L 334 118 L 302 148 L 66 148 Z" fill="#d6a77a" stroke="#78350f" stroke-width="2.5" stroke-linejoin="round"/>' +
    '<rect x="66" y="58" width="236" height="90" fill="#eac39b" stroke="#78350f" stroke-width="2.5"/>' +
    '<ellipse cx="184" cy="103" rx="62" ry="30" fill="#44403c" stroke="#292524" stroke-width="2"/>' +
    '<g class="obj-band" stroke="#dc2626" stroke-width="4" fill="none"><path d="M 66 88 H 302"/><path d="M 66 103 H 302"/><path d="M 66 118 H 302"/></g>' +
    biSvg(200, 170, 'Hộp giấy căng ba dây thun', 'Paper box with three rubber bands', { size: 21, enSize: 18, dy: 19, fill: '#334155' })
  );

  KL.registerLesson({
    id: 's4-sound',
    version: 1,
    minutes: 25,
    summary: bi(
      'Vật phát ra âm thanh đều rung; âm thanh truyền qua không khí, nước, vật rắn và nhỏ dần khi ra xa.',
      'Sound comes from vibrating objects, travels through air, water and solids, and fades with distance.'
    ),
    terms: [
      { vi: 'rung', en: 'vibrate', note: bi('chuyển động qua lại rất nhanh của vật phát ra âm thanh', 'rapid back-and-forth motion of a sound-making object') },
      { vi: 'nguồn âm', en: 'sound source', note: bi('vật đang rung và phát ra âm thanh như mặt trống, dây đàn', 'a vibrating object making sound, such as a drum or string') },
      { vi: 'truyền âm', en: 'sound travel', note: bi('âm thanh đi từ nguồn âm tới tai qua không khí, nước hoặc vật rắn', 'sound moving from a source to your ears through air, water or solids') }
    ],
    videos: [
      {
        kind: 'search',
        lang: 'vi',
        source: 'YouTube',
        title: bi('Âm thanh Khoa học lớp 4', 'Sound Science Grade 4'),
        url: ytSearch('am thanh khoa hoc lop 4')
      },
      {
        kind: 'search',
        lang: 'en',
        source: 'YouTube',
        title: bi('Âm thanh và sự rung cho học sinh tiểu học (tiếng Anh)', 'Sound and vibration for kids (English)'),
        url: ytSearch('sound vibration travels air water solids kids')
      }
    ],
    steps: {
      hook: {
        scenario: bi(
          'Minh đặt nhẹ đầu ngón tay lên cổ họng rồi nói lớn «Aaa!». Sau đó Minh im lặng và đặt tay lại chỗ cũ.',
          'Minh places fingertips lightly on the throat, says "Aaa!", then stays silent and feels again.'
        ),
        figure: {
          svg: svgHook,
          alt: bi('Bạn nhỏ đặt tay lên cổ họng khi đang nói và khi im lặng', 'A child touching their throat while speaking versus staying silent')
        },
        prompt: bi(
          'Khi đang nói lớn, đầu ngón tay Minh cảm nhận thấy gì ở cổ họng?',
          'While speaking aloud, what do Minh’s fingertips feel on the throat?'
        ),
        options: [
          { text: bi('Cổ họng rung nhẹ', 'The throat vibrates') },
          { text: bi('Cổ họng nóng lên hẳn', 'The throat turns hot') },
          { text: bi('Cổ họng đứng yên hẳn', 'The throat stays still') }
        ],
        answer: 0,
        reveal: bi(
          'Khi nói, dây thanh trong cổ họng rung nên tay thấy rung nhẹ. Khi im lặng, cổ họng ngừng rung và hết tiếng.',
          'When you speak, your vocal cords vibrate so your fingers feel it. When silent, the vibration and sound stop.'
        )
      },

      explore: {
        intro: bi(
          'Con hãy thử gõ cái trống có rắc hạt gạo, đổi chỗ đứng gần hoặc xa, rồi xếp thứ tự độ to nhé.',
          'Try tapping the rice-covered drum, move near or far, and rank the loudness.'
        ),
        widget: 's4-sound/drum',
        tasks: [
          {
            id: 'try-drum',
            auto: true,
            text: bi('Thử đủ 3 kiểu: gõ nhẹ, gõ mạnh và đặt tay giữ mặt trống.', 'Try all 3 actions: tap gently, hit hard, and place a hand on the drumhead.')
          },
          {
            id: 'rank-four',
            auto: true,
            text: bi('Sang mục Xếp thứ tự và xếp đúng 4 trường hợp từ to nhất đến nhỏ nhất.', 'Open Rank 4 cases and order them from loudest to quietest.')
          },
          {
            id: 'predict-hand',
            auto: true,
            text: bi('Sang mục Đoán trước: đoán chuyện xảy ra khi đặt tay lên mặt trống rồi bấm Thử ngay.', 'Open Predict: guess what happens when a hand touches the drumhead, then press Test now.')
          }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: bi('Từ vật rung tới tai người nghe', 'From vibration to your ears'),
            items: [
              {
                svg: svgChain1,
                alt: bi('Thước nhựa đặt nhô khỏi mép bàn đang rung tạo âm thanh', 'A ruler vibrating on a desk edge to make sound'),
                text: bi('Mọi vật phát ra âm thanh đều rung; ngừng rung thì tiếng tắt.', 'Every sound source vibrates; when vibration stops, sound stops.')
              },
              {
                svg: svgChain2,
                alt: bi('Ba thẻ minh hoạ không khí, nước và vật rắn đều truyền âm', 'Three cards showing air, water and solids all carry sound'),
                text: bi('Âm thanh truyền tới tai qua không khí, nước và vật rắn.', 'Sound reaches your ears through air, water and solids.')
              },
              {
                svg: svgChain3,
                alt: bi('Bạn đứng gần trống nghe to, bạn đứng xa trống nghe nhỏ', 'Child near the drum hears loud sound; child far hears quiet'),
                text: bi('Càng đứng xa nguồn âm, con nghe tiếng càng nhỏ đi.', 'The farther you stand from the source, the quieter it sounds.')
              }
            ]
          },
          {
            type: 'check',
            question: {
            id: 'c-media-solid',
            type: 'mcq',
            kind: 'explain',
            prompt: bi('Lan ngồi thẳng thì nghe tiếng gõ bàn rất khẽ. Áp nhẹ tai xuống bàn, Lan nghe rõ hẳn. Vì sao?', 'Sitting up, Lan hears the desk tap only faintly. With one ear on the desk it is much clearer. Why?'),
            figure: {
              svg: svgTable,
              alt: bi('Một bạn áp nhẹ tai xuống mặt bàn gỗ, một bàn tay gõ nhẹ ở đầu bàn kia', 'A child rests one ear on a wooden desk while a hand taps gently at the other end')
            },
            options: [
              {
                text: bi('Bàn làm bạn gõ mạnh hơn', 'The desk makes the tap harder'),
                correct: false,
                feedback: bi('Bạn vẫn gõ nhẹ như cũ. Con xem tai Lan đang chạm vào vật gì.', 'The tap is as gentle as before. Look at what Lan’s ear is touching.')
              },
              {
                text: bi('Tiếng gõ đi qua gỗ tới tai', 'The tap goes through the wood'),
                correct: true,
                feedback: bi('Đúng rồi! Gỗ là vật rắn và truyền tiếng gõ tới tai Lan rất rõ.', 'Correct! Wood is a solid and carries the tap clearly to Lan’s ear.')
              },
              {
                text: bi('Không khí không truyền tiếng gõ', 'Air cannot carry the tap'),
                correct: false,
                feedback: bi('Lúc ngồi thẳng Lan vẫn nghe khẽ. Vậy không khí có truyền tiếng gõ.', 'Sitting up, Lan still hears it faintly. So air does carry the tap.')
              }
            ],
            explain: bi('Vật rắn như mặt bàn gỗ truyền âm thanh tốt, nên áp tai xuống nghe rõ hơn.', 'Solids like a wooden desk carry sound well, so it is clearer with an ear on the desk.')
          }
          },
          {
            type: 'check',
            question: {
            id: 'c-near-far',
            type: 'mcq',
            kind: 'explain',
            prompt: bi('Trống trường vang lên. An nghe rất to, Bình chỉ nghe nho nhỏ. Điều nào đúng?', 'The school drum sounds. An hears it very loud, Binh hears it only softly. Which is right?'),
            options: [
              {
                text: bi('Bình đứng gần trống hơn An', 'Binh is nearer the drum'),
                correct: false,
                feedback: bi('Con nhớ lại lúc đổi chỗ đứng trong trò chơi: gần hay xa thì nghe to?', 'Think of the game: did it sound louder near the drum or far away?')
              },
              {
                text: bi('Hai bạn đứng cách trống bằng nhau', 'Both are equally far away'),
                correct: false,
                feedback: bi('Nếu cách trống bằng nhau thì hai bạn nghe to gần như nhau.', 'If they were equally far, it would sound about the same to both.')
              },
              {
                text: bi('An đứng gần trống hơn Bình', 'An is nearer the drum'),
                correct: true,
                feedback: bi('Đúng rồi! Cùng một tiếng trống, ai đứng gần hơn thì nghe to hơn.', 'Correct! With the same drum sound, the nearer child hears it louder.')
              }
            ],
            explain: bi('Âm thanh yếu dần khi lan ra xa, nên người đứng gần nghe to hơn.', 'Sound gets weaker as it spreads out, so the nearer person hears it louder.')
          }
          },
          {
            type: 'figure',
            svg: svgMyth,
            alt: bi('Trong phòng kín không có gió, tiếng trống vẫn truyền tới tai bạn nhỏ', 'In a closed room with no wind, drum sound still reaches the child'),
            caption: bi(
              'Không cần gió thổi, không khí đứng yên trong phòng vẫn truyền âm thanh tới tai ta.',
              'No wind is needed; still air in a room carries sound straight to your ears.'
            )
          },
          {
            type: 'callout',
            kind: 'myth',
            title: bi('Không phải gió thổi mới mang được âm thanh', 'Sound does not need wind to travel'),
            text: bi(
              'Nhiều người tưởng hết gió là hết nghe. Thực ra âm thanh truyền qua không khí yên, nước và cả vật rắn như tường, cửa gỗ.',
              'Some think no wind means no sound. Actually sound travels through still air, water, and solids like wood and walls.'
            )
          }
        ]
      },

      summary: {
        keyPoints: [
          { svg: svgChain1, alt: bi('Thước rung tạo âm thanh', 'Vibrating ruler makes sound'), text: bi('Vật rung tạo ra âm thanh.', 'Vibrating things make sound.') },
          { svg: svgChain2, alt: bi('Âm truyền qua khí, nước, vật rắn', 'Sound travels in air, water, solids'), text: bi('Truyền qua khí, nước và vật rắn.', 'Travels through air, water, solids.') },
          { svg: svgChain3, alt: bi('Đứng xa nghe nhỏ hơn đứng gần', 'Far sounds quieter than near'), text: bi('Càng xa nguồn âm càng nghe nhỏ.', 'Farther away sounds quieter.') },
          { svg: svgSummary, alt: bi('Bảo vệ tai khỏi âm thanh quá to', 'Protecting ears from loud sounds'), text: bi('Tránh tiếng quá to để giữ tai.', 'Avoid very loud sound to protect ears.') }
        ],
        figure: {
          svg: svgSummary,
          alt: bi('Ba thẻ tóm tắt: vật rung, truyền qua khí nước rắn, giữ tai tránh tiếng quá to', 'Three summary cards: vibration, media, ear protection')
        },
        links: [
          {
            lesson: 's4-air',
            note: bi('Ôn lại không khí bao quanh ta ở khắp nơi.', 'Review how air surrounds us everywhere.')
          }
        ]
      },

      practice: {
        questions: [
          {
            id: 'p-media-water',
            type: 'mcq',
            kind: 'explain',
            prompt: bi('Hai thợ lặn cùng ở dưới nước. Một người gõ hai viên đá vào nhau. Người kia nghe được nhờ đâu?', 'Two divers are underwater. One knocks two stones together. How does the other hear it?'),
            figure: {
              svg: svgDiver,
              alt: bi('Hai thợ lặn đeo kính và bình khí ở dưới nước, một người gõ hai viên đá', 'Two divers with masks and tanks underwater, one knocking two stones')
            },
            options: [
              {
                text: bi('Nhờ nước truyền tiếng gõ', 'The water carries the sound'),
                correct: true,
                feedback: bi('Đúng rồi! Nước cũng truyền được âm thanh, không cần có không khí ở giữa.', 'Correct! Water carries sound too, with no air needed in between.')
              },
              {
                text: bi('Nhờ không khí trên mặt nước', 'The air above carries it'),
                correct: false,
                feedback: bi('Cả hai người đều ở dưới nước. Con xem giữa hai người có gì.', 'Both divers are underwater. Look at what lies between them.')
              },
              {
                text: bi('Nhờ dòng nước chảy đẩy tiếng đi', 'Moving water pushes it along'),
                correct: false,
                feedback: bi('Trong bể nước đứng yên, người lặn vẫn nghe được tiếng gõ.', 'Even in a still pool, a diver can hear the knock.')
              }
            ],
            explain: bi('Giữa hai thợ lặn chỉ có nước. Tiếng gõ truyền qua nước tới tai.', 'Only water lies between the divers. The knock travels through it to the ear.')
          },
          {
            id: 'p-find-error',
            type: 'mcq',
            kind: 'find-error',
            prompt: bi('Huy nói: «Gõ trống mạnh hơn thì tiếng trống tới tai nhanh hơn.» Sửa câu của Huy thế nào cho đúng?', 'Huy says: "A harder hit makes the drum sound reach your ears faster." How should this be corrected?'),
            options: [
              {
                text: bi('Gõ mạnh thì tiếng đi chậm lại', 'A harder hit makes it slower'),
                correct: false,
                feedback: bi('Con nhớ lại hạt gạo khi gõ mạnh: mặt trống thay đổi thế nào?', 'Think of the rice after a hard hit: how did the drumhead change?')
              },
              {
                text: bi('Gõ mạnh thì tiếng to hơn', 'A harder hit makes it louder'),
                correct: true,
                feedback: bi('Đúng rồi! Mặt trống rung mạnh hơn nên tiếng to hơn, không phải nhanh hơn.', 'Correct! The drumhead vibrates more, so it is louder, not faster.')
              },
              {
                text: bi('Gõ mạnh thì trống rung ít đi', 'A harder hit shakes it less'),
                correct: false,
                feedback: bi('Khi gõ mạnh, hạt gạo nảy cao hay thấp hơn? Con thử lại trong trò chơi.', 'After a hard hit, does the rice jump higher or lower? Try it in the game.')
              }
            ],
            explain: bi('Gõ mạnh làm mặt trống rung mạnh hơn, nên tiếng to hơn chứ không đi nhanh hơn.', 'A harder hit makes the drumhead vibrate more, so the sound is louder, not faster.')
          },
          {
            id: 'p-whatif-film',
            type: 'mcq',
            kind: 'what-if',
            prompt: bi('Rắc vài hạt gạo lên màng bọc căng trên miệng bát, rồi bật nhạc từ loa để cạnh bát. Gạo sẽ thế nào?', 'Put rice on cling film stretched over a bowl, then play music from a speaker beside it. What does the rice do?'),
            figure: {
              svg: svgFilm,
              alt: bi('Bát phủ màng bọc căng có vài hạt gạo, loa nhỏ đặt bên cạnh không chạm vào bát', 'A bowl covered with tight film and rice grains, a small speaker beside it not touching')
            },
            options: [
              {
                text: bi('Nằm yên vì loa không chạm bát', 'Stay still, nothing touches it'),
                correct: false,
                feedback: bi('Loa không chạm bát, nhưng giữa loa và bát có không khí.', 'The speaker does not touch the bowl, but there is air between them.')
              },
              {
                text: bi('Chỉ nảy sau khi tắt nhạc', 'Jump only after the music stops'),
                correct: false,
                feedback: bi('Khi tắt nhạc thì không còn âm thanh tới màng nữa.', 'Once the music stops, no more sound reaches the film.')
              },
              {
                text: bi('Nảy lên vì màng bị rung theo', 'Jump, as the film vibrates too'),
                correct: true,
                feedback: bi('Đúng rồi! Âm thanh qua không khí tới màng, làm màng rung và gạo nảy.', 'Correct! Sound crosses the air to the film, makes it vibrate, and the rice jumps.')
              }
            ],
            explain: bi('Âm thanh từ loa truyền qua không khí, làm màng bọc rung nên gạo nảy lên.', 'Sound from the speaker crosses the air and makes the film vibrate, so the rice jumps.')
          },
          {
            id: 'p-ear-care',
            type: 'mcq',
            kind: 'explain',
            prompt: bi('Loa ngoài sân mở quá to khiến con thấy chói tai. Cách nào bảo vệ tai ngay lúc đó?', 'A speaker in the yard is painfully loud. What protects your ears right away?'),
            options: [
              {
                text: bi('Vặn nhỏ loa hoặc đi xa ra', 'Lower volume or step away'),
                correct: true,
                feedback: bi('Đúng rồi! Giảm âm lượng, đi xa nguồn âm hoặc đóng cửa giúp giảm độ to, bảo vệ tai.', 'Correct! Turning volume down, moving farther away, or closing doors protects your ears.')
              },
              {
                text: bi('Đứng sát loa nghe cho quen', 'Stand closer to get used to it'),
                correct: false,
                feedback: bi('Đứng sát nguồn âm sẽ nghe càng to hơn và dễ hại tai.', 'Standing closer makes it even louder and can harm your ears.')
              },
              {
                text: bi('Mở nhạc của mình to hơn', 'Play your own music louder'),
                correct: false,
                feedback: bi('Thêm một tiếng to nữa thì tai càng mệt hơn.', 'Adding another loud sound is even harder on your ears.')
              }
            ],
            explain: bi('Tiếng quá to có thể hại tai; hãy vặn nhỏ, đứng xa hơn hoặc đóng bớt cửa.', 'Very loud sound can harm hearing; turn it down, move away, or close doors.')
          }
        ]
      },

      apply: {
        intro: bi(
          'Giờ con dùng điều vừa học cho hai món đồ chơi tự làm.',
          'Now use what you learned with two home-made toys.'
        ),
        questions: [
          {
            id: 'a-cup-phone',
            type: 'mcq',
            kind: 'real-world',
            prompt: bi('Hai bạn chơi điện thoại bằng cốc giấy nối dây chỉ. Vì sao phải kéo dây căng mới nghe rõ?', 'Two friends play with a paper-cup string phone. Why must the string be pulled taut to hear clearly?'),
            figure: {
              svg: svgCupPhone,
              alt: bi('Hai bạn cầm hai cốc giấy nối với nhau bằng sợi dây chỉ kéo căng', 'Two children holding paper cups connected by a taut string')
            },
            options: [
              {
                text: bi('Dây chùng làm rách cốc', 'A loose string tears the cups'),
                correct: false,
                feedback: bi('Cốc không rách mà vẫn nghe không rõ. Con nghĩ xem tiếng nói đi theo đường nào.', 'The cups stay whole, yet it is still unclear. Think about which way the voice travels.')
              },
              {
                text: bi('Dây căng truyền rung rõ hơn', 'Taut string carries vibration'),
                correct: true,
                feedback: bi('Đúng rồi! Đáy cốc rung làm sợi dây căng rung theo, truyền âm thanh tới tai bạn kia.', 'Correct! The taut string carries the cup’s vibrations straight to the other ear.')
              },
              {
                text: bi('Dây căng giữ gió trong cốc', 'A taut string traps wind inside'),
                correct: false,
                feedback: bi('Âm thanh không cần gió. Con xem vật gì nối hai cái cốc với nhau.', 'Sound does not need wind. Look at what joins the two cups.')
              }
            ],
            explain: bi('Sợi dây kéo căng là vật rắn truyền rung động từ cốc người nói sang cốc người nghe.', 'A taut solid string carries vibrations from the speaker’s cup to the listener’s cup.')
          },
          {
            id: 'a-box-guitar',
            type: 'mcq',
            kind: 'real-world',
            prompt: bi('Con làm đàn bằng hộp giấy căng dây thun. Muốn tiếng đàn to hơn thì làm gì?', 'You make a guitar from a paper box and rubber bands. How can you make it louder?'),
            figure: {
              svg: svgBands,
              alt: bi('Hộp giấy có lỗ tròn, căng ba dây thun ngang qua lỗ', 'A paper box with a hole and three rubber bands stretched across it')
            },
            options: [
              {
                text: bi('Đặt tay giữ lên dây thun', 'Rest a hand on the bands'),
                correct: false,
                feedback: bi('Tay giữ dây thì dây rung ít đi. Con nhớ lại bàn tay trên mặt trống.', 'A hand on the bands lets them vibrate less. Think of the hand on the drum.')
              },
              {
                text: bi('Để đàn ra thật xa mình', 'Move the box far away'),
                correct: false,
                feedback: bi('Đàn ở xa thì con nghe thế nào? Nhớ lại lúc đứng xa trống.', 'How would it sound from far away? Think of standing far from the drum.')
              },
              {
                text: bi('Gảy dây thun mạnh hơn', 'Pluck the bands harder'),
                correct: true,
                feedback: bi('Đúng rồi! Gảy mạnh hơn thì dây rung mạnh hơn nên tiếng to hơn.', 'Correct! A harder pluck makes the bands vibrate more, so it is louder.')
              }
            ],
            explain: bi('Dây rung càng mạnh thì tiếng càng to. Gảy mạnh vừa phải kẻo đứt dây.', 'The more the bands vibrate, the louder the sound. Do not pluck so hard that they snap.')
          }
        ],
        mission: bi(
          'Thí nghiệm tại nhà: căng một sợi dây thun quanh hộp giấy rỗng rồi gảy nhẹ để xem dây rung; sau đó áp nhẹ tai lên mặt bàn gỗ nghe người lớn gõ thật khẽ ở đầu bàn bên kia. An toàn: chỉ gõ nhẹ, không gõ sát tai, không kéo dây thun về phía mặt.',
          'Home experiment: stretch a rubber band around an empty paper box and pluck it gently to watch it vibrate; then rest one ear lightly on a wooden table while someone taps very gently at the far end. Safety: never tap loudly near an ear, and never aim a rubber band toward anyone’s face.'
        )
      },

      review: {
        cards: [
          {
            id: 'r-vibrate',
            front: bi('Mọi vật đang phát ra âm thanh có điểm chung gì?', 'What do all sound-making objects have in common?'),
            back: bi('Chúng đều rung; khi vật ngừng rung thì âm thanh cũng tắt.', 'They all vibrate; when vibration stops, the sound stops.')
          },
          {
            id: 'r-media',
            front: bi('Âm thanh truyền được qua những môi trường nào?', 'Which materials can sound travel through?'),
            back: bi('Âm thanh truyền được qua không khí, nước và các vật rắn.', 'Sound travels through air, water and solids.')
          },
          {
            id: 'r-distance',
            front: bi('Đứng xa nguồn âm hơn thì nghe âm thanh thay đổi ra sao?', 'How does a sound change when you move farther from its source?'),
            back: bi('Càng đứng xa nguồn âm thì nghe âm thanh càng nhỏ đi.', 'The farther you move from the source, the quieter the sound gets.')
          },
          {
            id: 'r-hit-hard',
            front: bi('Gõ trống mạnh hơn làm thay đổi điều gì ở âm thanh?', 'What does hitting a drum harder change about the sound?'),
            back: bi('Mặt trống rung mạnh hơn nên tiếng to hơn, chứ không truyền đi nhanh hơn.', 'The drumhead vibrates more so it sounds louder, not faster.')
          },
          {
            id: 'r-ear-care',
            front: bi('Khi gặp tiếng ồn quá to, làm sao để bảo vệ đôi tai?', 'How can you protect your ears from very loud sounds?'),
            back: bi('Vặn nhỏ âm lượng, di chuyển ra xa nguồn âm hoặc đóng bớt cửa.', 'Turn the volume down, move farther from the source, or close doors and windows.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
