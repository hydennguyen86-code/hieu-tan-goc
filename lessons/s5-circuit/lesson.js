/* CHỜ ĐỐI CHIẾU SGK
 * s5-circuit — Vì sao bóng đèn sáng? Mạch điện, vật dẫn điện (Khoa học lớp 5)
 * Nguồn tham khảo phạm vi: Chương trình GDPT 2018 môn Khoa học lớp 5 (TT 32/2018/TT-BGDĐT);
 * hướng dẫn an toàn điện gia đình của Tập đoàn Điện lực Việt Nam (EVN).
 * Lời văn, hình SVG, widget và câu hỏi biên soạn mới 100%, không sao chép nguồn ngoài.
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
    var sz = o.size || 20;
    var esz = o.enSize || Math.max(16, sz - 4);
    var dy = o.dy || 22;
    var anc = o.anchor || 'middle';
    var fill = o.fill || '#0f172a';
    var efill = o.enFill || '#475569';
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + x + '" y="' + y + '" text-anchor="' + anc + '" font-size="' + sz + '" font-weight="' + (o.weight || 700) + '" fill="' + fill + '">' + vi + '</text>' +
      '<text class="en" x="' + x + '" y="' + (y + dy) + '" text-anchor="' + anc + '" font-size="' + esz + '" font-weight="600" fill="' + efill + '">' + en + '</text>' +
      '</g>';
  }

  function txt(x, y, s, opts) {
    var o = opts || {};
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (o.anchor || 'middle') +
      '" font-size="' + (o.size || 20) + '" font-weight="' + (o.weight || 700) +
      '" fill="' + (o.fill || '#0f172a') + '">' + s + '</text>';
  }

  /** Helper: small 1.5 V battery centered at cx, top cy..cy+78 */
  function batterySvg(cx, cy) {
    return '<g class="obj-battery">' +
      '<rect x="' + (cx - 10) + '" y="' + cy + '" width="20" height="8" rx="2" fill="#94a3b8" stroke="#334155" stroke-width="1.5"/>' +
      '<rect x="' + (cx - 22) + '" y="' + (cy + 8) + '" width="44" height="70" rx="6" fill="#0284c7" stroke="#0f172a" stroke-width="2"/>' +
      '<rect x="' + (cx - 22) + '" y="' + (cy + 8) + '" width="44" height="20" rx="4" fill="#f59e0b" stroke="#0f172a" stroke-width="1.5"/>' +
      txt(cx, cy + 24, '+', { size: 18, fill: '#0f172a' }) +
      '<g class="bi-svg"><text class="vi" x="' + cx + '" y="' + (cy + 50) + '" text-anchor="middle" font-size="15" font-weight="700" fill="#ffffff">1,5 V</text><text class="en en-swap" x="' + cx + '" y="' + (cy + 50) + '" text-anchor="middle" font-size="15" font-weight="700" fill="#ffffff">1.5 V</text></g>' +
      txt(cx, cy + 72, '−', { size: 20, fill: '#ffffff' }) +
    '</g>';
  }

  /** Helper: small bulb centered at cx, globe center (cx, cy), side contact on the left, bottom tip below.
   *  isLit: true / false, or null when the pupil has to decide (a "?" covers the bulb). */
  function bulbSvg(cx, cy, isLit) {
    var glow = isLit
      ? '<circle cx="' + cx + '" cy="' + cy + '" r="32" fill="#fef08a" opacity="0.8"/>' +
        '<line x1="' + cx + '" y1="' + (cy - 42) + '" x2="' + cx + '" y2="' + (cy - 32) + '" stroke="#f59e0b" stroke-width="3" stroke-linecap="round"/>' +
        '<line x1="' + (cx + 34) + '" y1="' + (cy - 22) + '" x2="' + (cx + 26) + '" y2="' + (cy - 16) + '" stroke="#f59e0b" stroke-width="3" stroke-linecap="round"/>' +
        '<line x1="' + (cx + 38) + '" y1="' + cy + '" x2="' + (cx + 28) + '" y2="' + cy + '" stroke="#f59e0b" stroke-width="3" stroke-linecap="round"/>' +
        '<line x1="' + (cx - 34) + '" y1="' + (cy - 22) + '" x2="' + (cx - 26) + '" y2="' + (cy - 16) + '" stroke="#f59e0b" stroke-width="3" stroke-linecap="round"/>'
      : '';
    return '<g class="obj-bulb">' + glow +
      '<circle cx="' + cx + '" cy="' + cy + '" r="20" fill="' + (isLit ? '#fde047' : '#e2e8f0') + '" stroke="#334155" stroke-width="2"/>' +
      (isLit === null ? txt(cx, cy + 8, '?', { size: 24, fill: '#0369a1' }) : '<polyline points="' + (cx - 7) + ',' + (cy + 16) + ' ' + (cx - 7) + ',' + (cy - 2) + ' ' + cx + ',' + (cy - 10) + ' ' + (cx + 7) + ',' + (cy - 2) + ' ' + (cx + 7) + ',' + (cy + 16) + '" fill="none" stroke="' + (isLit ? '#b45309' : '#64748b') + '" stroke-width="2"/>') +
      '<rect x="' + (cx - 13) + '" y="' + (cy + 16) + '" width="26" height="18" rx="3" fill="#94a3b8" stroke="#334155" stroke-width="1.8"/>' +
      '<circle cx="' + (cx - 14) + '" cy="' + (cy + 24) + '" r="3.5" fill="#0f172a"/>' +
      '<rect x="' + (cx - 6) + '" y="' + (cy + 34) + '" width="12" height="8" rx="2" fill="#475569" stroke="#0f172a" stroke-width="1.5"/>' +
      '<circle cx="' + cx + '" cy="' + (cy + 42) + '" r="3.5" fill="#0f172a"/>' +
    '</g>';
  }

  /* ---- SVG figures ---- */

  // Hook: 1.5 V battery + bulb, bottom wire slipped off the negative terminal (no answer text)
  var svgHook = svgWrap(210,
    '<polyline points="72,62 72,34 268,34 268,86 298,86" fill="none" stroke="#334155" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<polyline points="312,104 312,140 120,140" fill="none" stroke="#334155" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
    batterySvg(72, 62) +
    bulbSvg(312, 62, null) +
    biSvg(200, 174, 'Một đầu dây tuột khỏi cực âm', 'One wire slipped off the minus end', { size: 20, enSize: 16, dy: 22, fill: '#334155' })
  );

  // Chain 1: Closed circuit (battery + -> bulb side -> bulb tip -> battery -) bulb LIT
  var svgChain1 = svgWrap(214,
    '<polyline points="74,62 74,34 266,34 266,86 298,86" fill="none" stroke="#ea580c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<polyline points="312,104 312,140 74,140" fill="none" stroke="#ea580c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
    batterySvg(74, 62) +
    bulbSvg(312, 62, true) +
    biSvg(200, 174, 'Mạch kín vòng trọn: đèn sáng', 'Full closed loop: bulb lights up', { size: 20, enSize: 16, dy: 22, fill: '#15803d' })
  );

  // Chain 2: Switch closed vs switch open
  var svgChain2 = svgWrap(206,
    '<rect x="18" y="20" width="174" height="114" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>' +
    '<line x1="42" y1="64" x2="78" y2="64" stroke="#15803d" stroke-width="4"/>' +
    '<line x1="132" y1="64" x2="168" y2="64" stroke="#15803d" stroke-width="4"/>' +
    '<line x1="78" y1="64" x2="132" y2="64" stroke="#15803d" stroke-width="4"/>' +
    '<circle cx="78" cy="64" r="5" fill="#0f172a"/><circle cx="132" cy="64" r="5" fill="#0f172a"/>' +
    biSvg(105, 102, 'Đóng: mạch kín', 'Closed: full loop', { size: 20, enSize: 16, dy: 20, fill: '#15803d' }) +
    '<rect x="208" y="20" width="174" height="114" rx="10" fill="#ffedd5" stroke="#ea580c" stroke-width="2"/>' +
    '<line x1="232" y1="64" x2="268" y2="64" stroke="#334155" stroke-width="4"/>' +
    '<line x1="322" y1="64" x2="358" y2="64" stroke="#334155" stroke-width="4"/>' +
    '<line x1="268" y1="64" x2="316" y2="40" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/>' +
    '<circle cx="268" cy="64" r="5" fill="#0f172a"/><circle cx="322" cy="64" r="5" fill="#0f172a"/>' +
    biSvg(295, 102, 'Ngắt: mạch hở', 'Open: broken loop', { size: 20, enSize: 16, dy: 20, fill: '#c2410c' }) +
    biSvg(200, 168, 'Công tắc đóng thì dòng điện chạy qua', 'Closed switch lets current flow', { size: 20, enSize: 16, dy: 22, fill: '#0369a1' })
  );

  // Chain 3: Conductors (metal) vs Insulators (plastic, rubber, dry wood)
  var svgChain3 = svgWrap(208,
    '<rect x="18" y="20" width="174" height="116" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>' +
    '<rect x="52" y="42" width="106" height="22" rx="6" fill="#ea580c" stroke="#9a3412" stroke-width="2"/>' +
    biSvg(105, 96, 'Dẫn điện', 'Conductors', { size: 20, enSize: 16, dy: 22, fill: '#0369a1' }) +
    '<rect x="208" y="20" width="174" height="116" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
    '<rect x="242" y="42" width="106" height="22" rx="6" fill="#38bdf8" stroke="#0284c7" stroke-width="2"/>' +
    biSvg(295, 96, 'Cách điện', 'Insulators', { size: 20, enSize: 16, dy: 22, fill: '#92400e' }) +
    biSvg(200, 170, 'Đồng dẫn điện; nhựa cách điện', 'Copper conducts; plastic insulates', { size: 20, enSize: 16, dy: 22, fill: '#0f172a' })
  );

  // Check 1 figure: subtle gap at the switch (looks almost closed, but blade does NOT touch right contact!)
  var svgSubtleGap = svgWrap(204,
    '<polyline points="72,60 72,34 148,34" fill="none" stroke="#334155" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<polyline points="202,34 268,34 268,84 298,84" fill="none" stroke="#334155" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<polyline points="312,102 312,138 72,138" fill="none" stroke="#334155" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<circle cx="148" cy="34" r="4.5" fill="#0f172a"/>' +
    '<circle cx="202" cy="34" r="4.5" fill="#0f172a"/>' +
    '<line x1="148" y1="34" x2="196" y2="20" stroke="#334155" stroke-width="4" stroke-linecap="round"/>' +
    batterySvg(72, 60) +
    bulbSvg(312, 60, null) +
    biSvg(200, 170, 'Quan sát kỹ công tắc và dây nối', 'Look closely at switch and wires', { size: 20, enSize: 16, dy: 22, fill: '#334155' })
  );

  // Practice 1 figure: closed circuit with aluminium spoon bridging gap, neutral bulb (no spoiler glow!)
  var svgSpoonCircuit = svgWrap(206,
    '<polyline points="72,60 72,34 148,34" fill="none" stroke="#334155" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<line x1="148" y1="34" x2="200" y2="34" stroke="#334155" stroke-width="4"/>' +
    '<circle cx="148" cy="34" r="4.5" fill="#0f172a"/><circle cx="200" cy="34" r="4.5" fill="#0f172a"/>' +
    '<polyline points="200,34 268,34 268,84 298,84" fill="none" stroke="#334155" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<polyline points="312,102 312,138 242,138" fill="none" stroke="#334155" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<polyline points="148,138 72,138" fill="none" stroke="#334155" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<rect x="148" y="130" width="94" height="16" rx="8" fill="#94a3b8" stroke="#334155" stroke-width="2"/>' +
    '<circle cx="148" cy="138" r="4.5" fill="#0f172a"/><circle cx="242" cy="138" r="4.5" fill="#0f172a"/>' +
    batterySvg(72, 60) +
    bulbSvg(312, 60, null) +
    biSvg(200, 172, 'Công tắc đóng + thìa nhôm', 'Closed switch + aluminium spoon', { size: 20, enSize: 16, dy: 22, fill: '#334155' })
  );

  // Safe figure for why step: insulated electric wire (copper core inside, plastic sheath outside) + 1.5 V safe note
  var svgSafeWire = svgWrap(198,
    '<rect x="34" y="42" width="220" height="48" rx="24" fill="#0284c7" stroke="#0f172a" stroke-width="2"/>' +
    '<rect x="254" y="54" width="108" height="24" rx="10" fill="#ea580c" stroke="#9a3412" stroke-width="2"/>' +
    biSvg(144, 122, 'Vỏ nhựa cách điện', 'Plastic sheath', { size: 20, enSize: 16, dy: 22, fill: '#0369a1' }) +
    biSvg(308, 122, 'Lõi đồng', 'Copper core', { size: 20, enSize: 16, dy: 22, fill: '#c2410c' }) +
    biSvg(200, 174, 'Thí nghiệm chỉ dùng pin nhỏ 1,5 V', 'Only experiment with 1.5 V cells', { size: 20, enSize: 16, dy: 20, fill: '#15803d' })
  );

  // Summary figure: 4 boxes (2x2 grid)
  var svgSummary = svgWrap(238,
    '<g class="obj-box">' +
      '<rect x="12" y="12" width="182" height="100" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>' +
      biSvg(103, 44, 'Mạch kín', 'Closed loop', { size: 20, enSize: 16, dy: 20, fill: '#15803d' }) +
      biSvg(103, 88, 'Đèn mới sáng', 'Bulb lights up', { size: 20, enSize: 15, dy: 18, fill: '#0f172a' }) +
    '</g>' +
    '<g class="obj-box">' +
      '<rect x="206" y="12" width="182" height="100" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>' +
      biSvg(297, 44, 'Công tắc đóng', 'Switch closed', { size: 20, enSize: 16, dy: 20, fill: '#0369a1' }) +
      biSvg(297, 88, 'Nối kín mạch', 'Joins the loop', { size: 20, enSize: 15, dy: 18, fill: '#0f172a' }) +
    '</g>' +
    '<g class="obj-box">' +
      '<rect x="12" y="124" width="182" height="100" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
      biSvg(103, 156, 'Dẫn / Cách điện', 'Conduct / Insulate', { size: 20, enSize: 15, dy: 20, fill: '#92400e' }) +
      biSvg(103, 200, 'Kim loại / Nhựa', 'Metal / Plastic', { size: 20, enSize: 15, dy: 18, fill: '#0f172a' }) +
    '</g>' +
    '<g class="obj-box">' +
      '<rect x="206" y="124" width="182" height="100" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>' +
      biSvg(297, 156, 'An toàn điện', 'Stay safe', { size: 20, enSize: 16, dy: 20, fill: '#b91c1c' }) +
      biSvg(297, 200, 'Chỉ dùng pin nhỏ', 'Use 1.5 V only', { size: 20, enSize: 15, dy: 18, fill: '#0f172a' }) +
    '</g>'
  );

  KL.registerLesson({
    id: 's5-circuit',
    version: 1,
    minutes: 25,
    summary: bi(
      'Bóng đèn chỉ sáng khi mạch điện kín nối đủ hai cực pin qua bóng đèn và vật dẫn điện; thí nghiệm chỉ dùng pin nhỏ 1,5 V.',
      'A bulb lights only in a closed circuit connecting both battery terminals through the bulb and conductors; experiment only with 1.5 V batteries.'
    ),
    terms: [
      { vi: 'mạch điện kín', en: 'closed circuit', note: bi('đường dây nối liền không đứt quãng từ cực dương qua bóng đèn về cực âm của pin', 'an unbroken loop from one battery terminal through the bulb back to the other') },
      { vi: 'vật dẫn điện', en: 'conductor', note: bi('vật cho dòng điện chạy qua, thường là kim loại như đồng, sắt, nhôm', 'a material that lets electric current flow, such as copper, iron, or aluminium') },
      { vi: 'vật cách điện', en: 'insulator', note: bi('vật không cho dòng điện chạy qua, như nhựa, cao su, gỗ khô, thủy tinh', 'a material that blocks electric current, such as plastic, rubber, dry wood, or glass') }
    ],
    videos: [
      {
        kind: 'search',
        lang: 'vi',
        source: 'YouTube',
        title: bi('Mạch điện thắp sáng và vật dẫn điện, vật cách điện Khoa học lớp 5', 'Simple electric circuits, conductors and insulators Grade 5'),
        url: ytSearch('mach dien thap sang vat dan dien vat cach dien khoa hoc lop 5')
      },
      {
        kind: 'search',
        lang: 'en',
        source: 'YouTube',
        title: bi('Mạch điện đơn giản, vật dẫn điện và an toàn điện (tiếng Anh)', 'Simple circuits, conductors and electrical safety for kids'),
        url: ytSearch('simple electric circuit conductors insulators kids science')
      }
    ],
    steps: {
      hook: {
        scenario: bi(
          'Nam nối pin 1,5 V với bóng đèn nhỏ bằng hai sợi dây đồng, nhưng một đầu dây bị tuột khỏi cực âm của pin.',
          'Nam joins a 1.5 V battery to a small bulb with two copper wires, but one wire slips off the minus end of the battery.'
        ),
        figure: {
          svg: svgHook,
          alt: bi('Mạch điện gồm pin 1,5 V và bóng đèn nhỏ, dây trên nối kín còn dây dưới tuột khỏi cực âm của pin', 'A 1.5 V battery and small bulb with the top wire joined and the bottom wire detached from the minus terminal')
        },
        prompt: bi(
          'Lúc này bóng đèn nhỏ có sáng không?',
          'Does the small bulb light up right now?'
        ),
        options: [
          { text: bi('Sáng rất mạnh', 'Lights up brightly') },
          { text: bi('Không sáng chút nào', 'Does not light up') },
          { text: bi('Sáng yếu rồi tắt', 'Glows dimly then fades') }
        ],
        answer: 1,
        reveal: bi(
          'Không sáng chút nào! Dây bị tuột làm mạch điện bị hở, dòng điện không thể chạy thành vòng kín qua bóng đèn.',
          'Not at all! The loose wire breaks the loop, so electric current cannot flow in a closed circuit through the bulb.'
        )
      },

      explore: {
        intro: bi(
          'Con đặt từng vật vào khoảng thử, đóng hoặc ngắt công tắc rồi bấm Thử mạch để xếp vật dẫn điện và vật cách điện.',
          'Place items in the test gap, open or close the switch, press Test, and sort conductors from insulators.'
        ),
        widget: 's5-circuit/bench',
        tasks: [
          {
            id: 'light-bulb',
            auto: true,
            text: bi('Đóng công tắc và đặt một vật dẫn điện vào khoảng thử, bấm Thử mạch để đèn sáng.', 'Close the switch, place a conductor in the gap, and press Test to light the bulb.')
          },
          {
            id: 'sort-items',
            auto: true,
            text: bi('Thử với công tắc đóng và xếp đúng ít nhất 4 vật vào hai nhóm dẫn điện và cách điện.', 'Test with the switch closed and sort at least 4 items into conductors and insulators.')
          },
          {
            id: 'predict-switch',
            auto: true,
            text: bi('Sang mục Đoán trước: đặt đinh sắt nhưng công tắc đang ngắt, đoán xem đèn sáng không rồi bấm Thử.', 'Open Predict: iron nail in the gap with an open switch — guess the bulb state and test.')
          }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: bi('Vì sao bóng đèn sáng trong mạch điện?', 'Why does a bulb light up in a circuit?'),
            items: [
              {
                svg: svgChain1,
                alt: bi('Mạch kín nối từ cực dương pin qua hai điểm tiếp xúc của bóng đèn về cực âm làm đèn sáng', 'Closed circuit from battery plus through both bulb contacts back to minus lighting the bulb'),
                text: bi('Đèn sáng khi mạch kín nối liền hai cực pin qua bóng đèn.', 'A bulb lights when a closed loop joins both battery ends.')
              },
              {
                svg: svgChain2,
                alt: bi('Công tắc đóng tạo mạch kín làm đèn sáng; công tắc ngắt tạo mạch hở làm đèn tắt', 'Closed switch completes the circuit; open switch breaks it'),
                text: bi('Công tắc đóng tạo mạch kín; công tắc ngắt làm mạch hở.', 'A closed switch completes the loop; an open switch breaks it.')
              },
              {
                svg: svgChain3,
                alt: bi('Kim loại như đồng, sắt dẫn điện; nhựa, cao su, gỗ khô cách điện', 'Metals like copper conduct electricity; plastic, rubber, and dry wood insulate'),
                text: bi('Kim loại là vật dẫn điện; nhựa, cao su, gỗ khô cách điện.', 'Metals are conductors; plastic, rubber, and dry wood are insulators.')
              }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'c-closed-look',
              type: 'mcq',
              prompt: bi('Nhìn kỹ mạch điện trong hình. Bóng đèn có sáng không?', 'Look closely at the circuit shown. Does the bulb light up?'),
              figure: {
                svg: svgSubtleGap,
                alt: bi('Mạch điện có pin 1,5 V, bóng đèn và công tắc ở cạnh trên hơi hở khỏi chốt phải', 'Circuit with 1.5 V battery, bulb, and a top switch blade slightly raised off the right contact')
              },
              options: [
                {
                  text: bi('Có sáng vì có đủ pin và hai dây', 'Yes, it has a battery and two wires'),
                  correct: false,
                  feedback: bi('Có đủ đồ thì chưa chắc mạch đã liền. Con dò ngón tay theo cả vòng dây xem có chỗ nào đứt không.', 'Having all the parts is not enough. Trace the whole loop with your finger: is there a break?')
                },
                {
                  text: bi('Không sáng, thanh công tắc còn hở', 'No, the switch blade leaves a gap'),
                  correct: true,
                  feedback: bi('Chính xác! Công tắc ở cạnh trên còn hở một khe nhỏ nên mạch chưa kín, đèn không sáng.', 'Spot on! The switch at the top leaves a small gap, so the circuit is open and the bulb stays off.')
                },
                {
                  text: bi('Sáng mờ vì dòng điện nhảy qua khe', 'Dimly, as current jumps the gap'),
                  correct: false,
                  feedback: bi('Với pin nhỏ 1,5 V, dòng điện không thể nhảy qua khe không khí. Mạch phải liền hẳn mới có dòng điện.', 'With a small 1.5 V cell, current cannot jump an air gap. The loop must be completely joined.')
                }
              ],
              explain: bi('Chỉ cần một khe hở nhỏ ở công tắc là mạch điện đã hở và bóng đèn không sáng.', 'Even a small gap at the switch opens the circuit, so the bulb stays off.')
            }
          },
          {
            type: 'check',
            question: {
              id: 'c-switch-word',
              type: 'mcq',
              prompt: bi('Đời thường hay nói "mở đèn", nhưng khi đèn sáng thì công tắc ở trạng thái nào?', 'When you turn a light on, what state is the switch in?'),
              options: [
                {
                  text: bi('Công tắc đang ngắt để hở mạch điện', 'The switch is open to break the loop'),
                  correct: false,
                  feedback: bi('Khi mạch bị hở, dòng điện có chạy được thành vòng tròn qua bóng đèn không?', 'When the circuit is broken, can electric current flow around the loop through the bulb?')
                },
                {
                  text: bi('Công tắc tháo rời hẳn khỏi dây đồng', 'The switch is detached from the wire'),
                  correct: false,
                  feedback: bi('Nếu tháo rời công tắc thì mạch bị đứt đoạn ở giữa. Đèn cần đường dây liền nhau.', 'Detaching the switch leaves a gap in the path. The bulb needs an unbroken path.')
                },
                {
                  text: bi('Công tắc đang đóng để nối kín mạch', 'The switch is closed to join the loop'),
                  correct: true,
                  feedback: bi('Đúng rồi! Ta quen miệng gọi "mở đèn", nhưng thực chất là đóng công tắc cho mạch kín.', 'Correct! Turning a light on means closing the switch, so the loop is complete.')
                }
              ],
              explain: bi('Đóng công tắc nối liền hai đầu dây để tạo mạch kín, giúp dòng điện chạy qua làm đèn sáng.', 'Closing the switch joins both contacts to form a closed circuit so current lights the bulb.')
            }
          },
          {
            type: 'figure',
            svg: svgSafeWire,
            alt: bi('Dây điện gồm vỏ nhựa cách điện bọc ngoài và lõi đồng dẫn điện bên trong, kèm lời nhắc chỉ thí nghiệm với pin 1,5 V', 'Insulated wire showing plastic sheath outside and copper core inside, with a reminder to experiment only with 1.5 V cells'),
            caption: bi(
              'Thí nghiệm chỉ dùng pin nhỏ 1,5 V; không nối tắt hai cực pin bằng dây trần vì dây sẽ nóng lên.',
              'Experiment only with small 1.5 V cells; never join both battery ends with a bare wire as it gets hot.'
            )
          },
          {
            type: 'callout',
            kind: 'warning',
            title: bi('Quy tắc an toàn điện bắt buộc nhớ', 'Electrical safety rules you must remember'),
            text: bi(
              'Không chọc ổ điện tường, không chạm phích cắm khi tay ướt. Gặp dây hở vỏ hay người bị giật, tuyệt đối không chạm, gọi ngay người lớn ngắt nguồn.',
              'Never poke wall sockets or touch plugs with wet hands. For frayed wires or electric shock, never touch — tell an adult at once to switch off the power.'
            )
          }
        ]
      },

      summary: {
        keyPoints: [
          { svg: svgChain1, alt: bi('Mạch kín nối hai cực pin qua đèn', 'Closed circuit joins battery and bulb'), text: bi('Mạch kín hoàn chỉnh thì đèn sáng.', 'A complete closed loop lights bulbs.') },
          { svg: svgChain2, alt: bi('Công tắc đóng làm mạch kín', 'Closed switch completes circuit'), text: bi('Đóng công tắc là nối kín mạch.', 'Closing a switch completes the loop.') },
          { svg: svgChain3, alt: bi('Kim loại dẫn điện, nhựa cách điện', 'Metals conduct, plastic insulates'), text: bi('Kim loại dẫn điện; nhựa cách điện.', 'Metals conduct; plastic insulates.') },
          { svg: svgSafeWire, alt: bi('Chỉ thí nghiệm với pin 1,5 V', 'Experiment only with 1.5 V cells'), text: bi('An toàn: chỉ dùng pin 1,5 V.', 'Safety: use 1.5 V batteries only.') }
        ],
        figure: {
          svg: svgSummary,
          alt: bi('Bốn thẻ tóm tắt: Mạch kín đèn sáng; Công tắc đóng nối mạch; Vật dẫn và cách điện; An toàn chỉ dùng pin nhỏ', 'Four summary cards covering closed circuits, switches, conductors/insulators, and electrical safety')
        },
        links: [
          {
            lesson: 'p8-circuits',
            note: bi('Lên lớp 8, con sẽ học thêm kí hiệu sơ đồ mạch điện và cách mắc nhiều bóng đèn.', 'In Grade 8, you will learn circuit symbols and how to wire multiple bulbs.')
          }
        ]
      },

      practice: {
        questions: [
          {
            id: 'p-lit-check',
            type: 'mcq',
            kind: 'compute',
            prompt: bi('Mạch trong hình có công tắc đã đóng và thìa nhôm nối qua khoảng thử. Bóng đèn có sáng không?', 'The circuit shown has a closed switch and an aluminium spoon in the gap. Does the bulb light up?'),
            figure: {
              svg: svgSpoonCircuit,
              alt: bi('Mạch điện nối kín từ cực dương pin 1,5 V qua công tắc đóng, qua hai tiếp điểm bóng đèn, qua thìa nhôm ở khoảng thử về cực âm', 'Closed circuit from 1.5 V battery plus through closed switch, both bulb contacts, and an aluminium spoon back to minus')
            },
            options: [
              {
                text: bi('Có sáng vì mạch kín và nhôm dẫn điện', 'Yes, closed loop and aluminium conducts'),
                correct: true,
                feedback: bi('Đúng rồi! Thìa nhôm là kim loại dẫn điện, công tắc đóng và hai dây nối đúng hai cực nên đèn sáng.', 'Correct! Aluminium conducts electricity, the switch is closed, and wires touch both contacts, so the bulb lights.')
              },
              {
                text: bi('Không sáng vì thìa nhôm làm đứt mạch', 'No, aluminium spoon breaks the circuit'),
                correct: false,
                feedback: bi('Nhôm thuộc nhóm kim loại giống đồng và sắt. Con nhớ lại kết quả thử thìa nhôm trên bàn thí nghiệm nhé.', 'Aluminium is a metal like copper and iron. Recall what happened with the spoon on the lab bench.')
              },
              {
                text: bi('Không sáng vì công tắc chưa nối mạch', 'No, the switch is not joining the loop'),
                correct: false,
                feedback: bi('Con nhìn lại thanh công tắc: nó đã chạm cả hai chốt chưa?', 'Look at the switch again: does the blade touch both contacts?')
              }
            ],
            explain: bi('Công tắc đóng, dây chạm đủ hai tiếp điểm của đèn và thìa nhôm dẫn điện nên mạch kín, đèn sáng.', 'With a closed switch, both bulb contacts wired, and a conducting aluminium spoon, the loop is closed and the bulb lights.')
          },
          {
            id: 'p-find-error',
            type: 'mcq',
            kind: 'find-error',
            prompt: bi('Bình nói: "Chỉ cần nối 1 sợi dây từ cực dương của pin sang bóng đèn là đèn sáng." Bình nhầm ở đâu?', 'Binh says: "Just connect 1 wire from the battery plus end to the bulb and it lights." What is Binh’s mistake?'),
            options: [
              {
                text: bi('Pin 1,5 V yếu nên cần ghép 3 viên pin', 'A 1.5 V cell is weak and needs 3 cells'),
                correct: false,
                feedback: bi('Một viên pin 1,5 V vẫn thắp sáng bóng đèn nhỏ được. Vấn đề nằm ở đường đi của dòng điện.', 'One 1.5 V cell can light a small bulb. Look at the path the current needs to travel.')
              },
              {
                text: bi('Thiếu đường dây nối kín về cực âm pin', 'Missing return wire to the minus end'),
                correct: true,
                feedback: bi('Chính xác! Chỉ có 1 sợi dây thì mạch bị hở; cần thêm đường dẫn từ bóng đèn về cực âm của pin.', 'Spot on! One wire leaves an open loop; you need a return path from the bulb back to the minus terminal.')
              },
              {
                text: bi('Phải dùng dây vỏ nhựa thay cho lõi đồng', 'Must use plastic sheath instead of copper'),
                correct: false,
                feedback: bi('Nhựa là vật cách điện nên không dẫn điện thay cho lõi đồng được. Hãy xem lại điều kiện mạch kín.', 'Plastic is an insulator and cannot carry current like copper. Re-check what makes a circuit closed.')
              }
            ],
            explain: bi('Dòng điện cần một vòng kín nối từ cực dương qua hai tiếp điểm của bóng đèn trở về cực âm của pin.', 'Current needs a complete loop from the positive end through both bulb contacts back to the negative end.')
          },
          {
            id: 'p-whatif-swap',
            type: 'mcq',
            kind: 'what-if',
            prompt: bi('Đèn đang sáng nhờ một chiếc đinh sắt nối ở khoảng thử. Nếu thay đinh bằng ống hút nhựa thì sao?', 'A bulb is lit, with an iron nail bridging the gap. What if you swap the nail for a plastic straw?'),
            options: [
              {
                text: bi('Đèn sáng mạnh hơn vì ống hút to hơn', 'It gets brighter as the straw is wider'),
                correct: false,
                feedback: bi('Độ lớn của vật không quyết định việc dẫn điện — chất liệu nhựa có cho dòng điện chạy qua không?', 'Size does not decide conductivity — does plastic let electric current flow through it?')
              },
              {
                text: bi('Đèn sáng như cũ vì khoảng hở đã được nối', 'It stays the same as the gap is bridged'),
                correct: false,
                feedback: bi('Có vật nằm ở khoảng hở chưa đủ. Con nghĩ xem dòng điện có đi qua được vật đó không.', 'Having something in the gap is not enough. Can electric current pass through it?')
              },
              {
                text: bi('Đèn tắt vì nhựa là vật cách điện', 'It goes out as plastic insulates'),
                correct: true,
                feedback: bi('Đúng rồi! Ống hút nhựa là vật cách điện, không cho dòng điện đi qua nên mạch hở và đèn tắt ngay.', 'Correct! A plastic straw is an insulator and blocks current, so the circuit opens and the bulb goes out.')
              }
            ],
            explain: bi('Sắt dẫn điện còn nhựa cách điện; thay bằng ống hút nhựa làm mạch hở nên đèn tắt.', 'Iron conducts while plastic insulates; swapping in a plastic straw opens the circuit and turns the bulb off.')
          },
          {
            id: 'p-plier-grip',
            type: 'mcq',
            kind: 'real-world',
            prompt: bi('Kìm của thợ điện làm bằng thép nhưng tay cầm bọc cao su. Lớp cao su dùng để làm gì?', 'An electrician’s pliers are steel, but the handles are covered in rubber. What is the rubber for?'),
            options: [
              {
                text: bi('Ngăn dòng điện truyền tới tay', 'To stop current reaching the hand'),
                correct: true,
                feedback: bi('Đúng rồi! Cao su là vật cách điện. Dù vậy thợ điện vẫn ngắt nguồn trước khi sửa.', 'Correct! Rubber is an insulator. Even so, electricians switch off the power first.')
              },
              {
                text: bi('Cho dòng điện qua kìm dễ hơn', 'To help current pass through the pliers'),
                correct: false,
                feedback: bi('Con nhớ lại dây thun cao su lúc thử mạch: đèn có sáng không?', 'Remember the rubber band in the test circuit: did the bulb light?')
              },
              {
                text: bi('Làm cho thép không dẫn điện nữa', 'To stop the steel from conducting'),
                correct: false,
                feedback: bi('Thép vẫn là kim loại dù có gì bọc ngoài. Con xem lớp bọc nằm giữa thép và cái gì.', 'Steel is still a metal whatever covers it. What does the cover sit between?')
              }
            ],
            explain: bi('Thép dẫn điện, cao su cách điện. Lớp cao su nằm giữa thép và tay nên dòng điện không truyền tới tay.', 'Steel conducts and rubber insulates. The rubber sits between the steel and the hand, so current cannot reach the hand.')
          }
        ]
      },

      apply: {
        intro: bi(
          'Giờ con áp dụng kiến thức mạch kín và an toàn điện vào hai tình huống gặp ngay tại nhà.',
          'Now apply closed circuits and electrical safety to two everyday situations at home.'
        ),
        questions: [
          {
            id: 'a-torch-check',
            type: 'mcq',
            kind: 'real-world',
            prompt: bi('Bật công tắc đèn pin nhưng đèn không sáng. Việc đầu tiên con nên kiểm tra là gì?', 'You switch on a torch but it does not light. What should you check first?'),
            options: [
              {
                text: bi('Lau kính đèn cho thật trong', 'Wipe the torch glass clean'),
                correct: false,
                feedback: bi('Kính bẩn chỉ làm ánh sáng mờ đi. Đèn không sáng chút nào thì mạch điện đang có vấn đề ở đâu?', 'Dirty glass only dims the light. If there is no light at all, where could the circuit be broken?')
              },
              {
                text: bi('Xem pin có lắp ngược, lỏng hay hết pin', 'Check if batteries are loose, reversed or flat'),
                correct: true,
                feedback: bi('Đúng rồi! Kiểm tra pin lắp đúng chiều, chạm kín tiếp điểm hay hết pin và xem bóng đèn có vặn lỏng không.', 'Correct! Check that the batteries sit tightly the right way round, are not flat, and the bulb is firmly fitted.')
              },
              {
                text: bi('Để một lúc cho pin tự đầy lại', 'Wait for the batteries to refill'),
                correct: false,
                feedback: bi('Pin hết điện không tự đầy lại được. Con nghĩ xem dòng điện đi từ đâu tới bóng đèn.', 'Flat batteries do not refill by themselves. Think about where the current starts and how it reaches the bulb.')
              }
            ],
            explain: bi('Đèn pin không sáng thường do pin lỏng, lắp ngược cực, hết pin hoặc bóng đèn vặn chưa khít làm hở mạch.', 'A torch fails to light most often because batteries are loose, reversed, flat, or the bulb is loose, breaking the circuit.')
          },
          {
            id: 'a-frayed-wire',
            type: 'mcq',
            kind: 'real-world',
            prompt: bi('Con thấy dây quạt điện đang cắm ổ tường bị sờn vỏ nhựa, lộ lõi đồng. Con cần làm gì ngay?', 'You spot a plugged-in fan cable with frayed plastic showing bare copper. What should you do right away?'),
            options: [
              {
                text: bi('Tránh xa và báo ngay người lớn', 'Stay back and tell an adult'),
                correct: true,
                feedback: bi('Chính xác! Giữ khoảng cách an toàn, tuyệt đối không chạm vào dây hay phích cắm và báo người lớn ngắt nguồn điện.', 'Spot on! Keep clear, never touch the cable or plug, and tell an adult immediately to switch off the power.')
              },
              {
                text: bi('Tự lấy băng keo dán lại khi đang cắm điện', 'Tape it yourself while still plugged in'),
                correct: false,
                feedback: bi('Rất nguy hiểm! Dây đang cắm ổ tường có điện rất mạnh. Trẻ em không chạm vào và không tự sửa.', 'Very dangerous! A plugged-in wall cable carries high mains electricity; children must never touch or mend it.')
              },
              {
                text: bi('Tự nắm phích cắm rút ra thật nhanh', 'Pull the plug out quickly yourself'),
                correct: false,
                feedback: bi('Lại gần dây hở là đã nguy hiểm. Việc ngắt điện để người lớn làm.', 'Just going near a bare cable is dangerous. Leave switching off to an adult.')
              }
            ],
            explain: bi('Gặp dây điện tường bị sờn vỏ hoặc có mùi khét, phải tránh xa, không chạm vào và báo ngay người lớn ngắt nguồn.', 'If a mains cable is frayed or smells burnt, stay away, do not touch it, and tell an adult to switch off the power.')
          }
        ],
        mission: bi(
          'Cùng người lớn kiểm tra một chiếc đèn pin ở nhà: mở nắp xem chiều lắp pin (+ nối −), vị trí công tắc và các điểm tiếp xúc kim loại rồi lắp lại cho đèn sáng (chỉ làm với đèn dùng pin nhỏ, không mở thiết bị cắm ổ tường).',
          'With an adult, inspect a battery torch at home: check battery direction (+ to −), the switch, and the metal contacts, then reassemble it to light up (battery torches only, never mains appliances).'
        )
      },

      review: {
        cards: [
          {
            id: 'r-closed',
            front: bi('Điều kiện để bóng đèn trong mạch điện đơn giản phát sáng là gì?', 'What is needed for a bulb in a simple circuit to light up?'),
            back: bi('Phải có mạch điện kín nối liền từ cực dương qua hai tiếp điểm bóng đèn và vật dẫn điện về cực âm của pin.', 'A closed circuit joining the battery positive end through both bulb contacts and conductors back to the negative end.')
          },
          {
            id: 'r-switch',
            front: bi('Công tắc đóng và công tắc ngắt khác nhau thế nào trong mạch điện?', 'How do a closed switch and an open switch differ in a circuit?'),
            back: bi('Công tắc đóng nối kín mạch làm đèn sáng; công tắc ngắt tạo khe hở làm mạch hở và đèn tắt.', 'A closed switch completes the loop to light the bulb; an open switch breaks the loop and turns it off.')
          },
          {
            id: 'r-cond-ins',
            front: bi('Kể tên 3 vật dẫn điện và 3 vật cách điện quen thuộc.', 'Name 3 common conductors and 3 common insulators.'),
            back: bi('Vật dẫn điện: đồng, sắt, nhôm (kim loại). Vật cách điện: nhựa, cao su, gỗ khô (và thủy tinh).', 'Conductors: copper, iron, aluminium (metals). Insulators: plastic, rubber, dry wood (and glass).')
          },
          {
            id: 'r-wire',
            front: bi('Vì sao dây điện có lõi kim loại bên trong và vỏ nhựa bên ngoài?', 'Why do electric wires have a metal core inside and a plastic sheath outside?'),
            back: bi('Lõi kim loại dẫn điện cho dòng điện đi qua; vỏ nhựa cách điện giúp người dùng cầm nắm an toàn.', 'The metal core conducts electric current; the plastic sheath insulates to keep users safe.')
          },
          {
            id: 'r-safety',
            front: bi('Nếu thấy dây điện hở vỏ hoặc có người bị điện giật, con phải làm gì?', 'If you see a frayed mains wire or someone getting shocked, what must you do?'),
            back: bi('Tuyệt đối không chạm vào dây hay vào người bị giật; tránh xa và gọi ngay người lớn ngắt nguồn điện.', 'Never touch the wire or the person; stay clear and call an adult immediately to switch off the power.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
