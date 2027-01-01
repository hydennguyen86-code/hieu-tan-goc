/* b7-sweat-refill — Cân trước, cân sau: uống bù mồ hôi (Vòng 3)
 * Liên môn: KHTN 7 (Trao đổi nước ở người — KNTT) × Toán 7 (Tỉ lệ thức, phần trăm, tốc độ trung bình).
 * Nguồn tham khảo:
 *   - ACSM Position Stand: Sawka et al. (2007), "Exercise and Fluid Replacement",
 *     Medicine & Science in Sports & Exercise, 39(2): 377–390.
 *   - SGK Khoa học tự nhiên 7 & Toán 7 (Kết nối tri thức với cuộc sống).
 * Luật 52, 59, 61, 69, 72, 74, 77, 80, 81, 82 (Vòng 3):
 *   - Hook mới hoàn toàn (không trùng s88): hai bạn cùng nặng 50,0 kg đá bóng 90 phút, bạn A giảm 1,2 kg, bạn B giảm 0,4 kg.
 *   - Không lộ đáp án trong hình why, thẻ ý chính, giới thiệu khám phá hay widget (bỏ muối khoáng, cộng nước uống, vạch đỏ 2%).
 *   - p2: trừ phần nước tiểu; p6: cộng phần nước đã uống; a4: làm mát da không phải là bù nước.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#0f172a', PAPER = '#f8fafc', BLUE = '#0284c7', GREEN = '#047857', AMBER = '#b45309', RED = '#b91c1c';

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
    var anchor = opt.anchor || 'middle';
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + x + '" y="' + y + '" text-anchor="' + anchor + '" font-size="' + fs + '" font-weight="' + w + '" fill="' + fill + '">' + esc(vi) + '</text>' +
      '<text class="en" x="' + x + '" y="' + (y + gap) + '" text-anchor="' + anchor + '" font-size="' + enFs + '" font-weight="600" fill="' + fill + '" opacity="0.86">' + esc(en) + '</text>' +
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
  /* Player standing, (x, y) = between the feet, about 100 units tall. run = true: one leg back, arms bent. */
  function player(x, y, s, shirt, run) {
    var legs = run ? 'M-5 -36 L-17 -20 L-30 -22 M6 -36 L15 -20 L12 -3' : 'M-6 -36 L-7 -3 M6 -36 L7 -3';
    var arms = run ? 'M-11 -62 L-22 -50 L-14 -40 M11 -62 L24 -54 L30 -64' : 'M-11 -62 L-19 -38 M11 -62 L19 -38';
    return at(x, y, s, '<path d="' + legs + '" fill="none" stroke="#fcd9b6" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="' + arms + '" fill="none" stroke="#fcd9b6" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<rect x="-13" y="-69" width="26" height="28" rx="7" fill="' + shirt + '"/><path d="M-13 -44 H13 L14 -27 H2 L0 -34 L-2 -27 H-14 Z" fill="#1e293b"/>' +
      '<circle cx="0" cy="-83" r="13" fill="#fcd9b6" stroke="#b45309" stroke-width="1.4"/><path d="M-13 -84 Q-12 -99 0 -98 Q12 -99 13 -84 Q6 -91 -13 -84 Z" fill="#3f2412"/>' +
      '<circle cx="-4" cy="-82" r="1.5" fill="#1e293b"/><circle cx="4" cy="-82" r="1.5" fill="#1e293b"/><path d="M-4 -76 Q0 -73 4 -76" fill="none" stroke="#1e293b" stroke-width="1.4"/>', 'player');
  }
  function scalePad(x, y, s) {   // bathroom scale seen from the front; (x, y) = middle of its top
    return at(x, y, s, '<rect x="-34" y="0" width="68" height="11" rx="4" fill="#64748b"/><rect x="-13" y="2" width="26" height="7" rx="2" fill="#e2e8f0"/><path d="M0 9 L5 4" stroke="' + RED + '" stroke-width="1.6"/>', 'scale');
  }
  function ball(x, y, r) {
    return at(x, y, r / 10, '<circle r="10" fill="#ffffff" stroke="#1e293b" stroke-width="1.4"/><polygon points="0,-4.5 4.3,-1.4 2.6,3.6 -2.6,3.6 -4.3,-1.4" fill="#1e293b"/><path d="M0 -4.5 V-10 M4.3 -1.4 L9.5 -3 M2.6 3.6 L6 8 M-2.6 3.6 L-6 8 M-4.3 -1.4 L-9.5 -3" stroke="#1e293b" stroke-width="1.2"/>', 'ball');
  }
  function drop(x, y, s) { return at(x, y, s, '<path d="M0 -8 Q7 1 5 5 Q0 10 -5 5 Q-7 1 0 -8 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="1"/>', 'drop'); }
  function glass(x, y, s) {   // (x, y) = middle of the base
    return at(x, y, s, '<path d="M-11 -26 L-8 0 H8 L11 -26 Z" fill="#f8fafc" stroke="#475569" stroke-width="2"/><path d="M-9.6 -18 L-7 -2 H7 L9.6 -18 Z" fill="#38bdf8"/>', 'glass');
  }
  function bottle(x, y, s) {   // 1 L bottle, full up to its mark; (x, y) = middle of the base
    return at(x, y, s, '<path d="M-13 0 V-40 Q-13 -48 -6 -51 V-58 H6 V-51 Q13 -48 13 -40 V0 Z" fill="#f8fafc" stroke="#475569" stroke-width="2"/><rect x="-11" y="-42" width="22" height="41" fill="#38bdf8"/><rect x="-7" y="-64" width="14" height="7" rx="2" fill="' + BLUE + '"/>', 'bottle');
  }

  /* Hook (viewBox 400×334): two players on scales. The figure repeats the data only. */
  function figHook() {
    return svgWrap(400, 334, [
      T(200, 26, 'Hai bạn cùng đá bóng 90 phút', 'Two friends after 90 min play', { size: 21, weight: 800, fill: INK }),
      '<rect x="14" y="66" width="180" height="202" rx="12" fill="#fef2f2" stroke="' + RED + '" stroke-width="2.5"/>',
      T(104, 92, 'Bạn A (50 kg)', 'Player A (50 kg)', { size: 21, weight: 800, fill: RED }),
      scalePad(104, 198, 1), player(104, 199, 0.76, '#dc2626'),
      T(104, 230, 'Giảm 1,2 kg', 'Lost 1.2 kg', { size: 21, weight: 800, fill: INK }),
      '<rect x="206" y="66" width="180" height="202" rx="12" fill="#ecfdf5" stroke="' + GREEN + '" stroke-width="2.5"/>',
      T(296, 92, 'Bạn B (50 kg)', 'Player B (50 kg)', { size: 21, weight: 800, fill: GREEN }),
      scalePad(296, 198, 1), player(296, 199, 0.76, '#16a34a'),
      T(296, 230, 'Giảm 0,4 kg', 'Lost 0.4 kg', { size: 21, weight: 800, fill: INK }),
      ball(34, 196, 11), ball(366, 196, 11),
      T(200, 294, 'Ai cần nghỉ, bù nước trước?', 'Who needs rest, water first?', { size: 21, weight: 700, fill: BLUE })
    ].join(''), '#f0f9ff');
  }

  /* Why 1 (viewBox 400×338): weigh – play and sweat – weigh again; 1 kg of water fills a 1 L bottle */
  function figWhySweat() {
    return svgWrap(400, 338, [
      T(200, 26, 'Theo dõi nước mất khi tập', 'Tracking water loss in sports', { size: 21, weight: 800, fill: INK }),
      '<rect x="14" y="62" width="372" height="160" rx="12" fill="#e0f2fe" stroke="' + BLUE + '" stroke-width="2"/>',
      scalePad(76, 154, 1), player(76, 155, 0.78, '#2563eb'),
      player(200, 158, 0.78, '#2563eb', true), ball(232, 150, 9), drop(174, 92, 0.8), drop(228, 88, 0.8), drop(168, 112, 0.8), drop(236, 126, 0.8),
      '<path d="M118 116 H142 M258 116 H282" stroke="#64748b" stroke-width="3"/><polygon points="152,116 141,110 141,122" fill="#64748b"/><polygon points="292,116 281,110 281,122" fill="#64748b"/>',
      scalePad(324, 154, 1), player(324, 155, 0.78, '#2563eb'),
      T(76, 184, 'Cân trước', 'Weigh first', { size: 21, weight: 700, fill: '#075985' }),
      T(200, 184, 'Tập', 'Play', { size: 21, weight: 700, fill: '#075985' }),
      T(324, 184, 'Cân sau', 'Weigh again', { size: 21, weight: 700, fill: '#075985' }),
      '<rect x="14" y="234" width="372" height="92" rx="12" fill="#fffbeb" stroke="' + AMBER + '" stroke-width="2"/>',
      bottle(50, 314, 1.05), drop(82, 302, 1.1), drop(82, 274, 0.8),
      T(236, 272, '1 kg sụt ≈ 1 L nước mất', '1 kg drop ≈ 1 L water lost', { size: 21, weight: 700, fill: AMBER })
    ].join(''));
  }

  /* Why 2 (viewBox 400×334): sips during play, then more after play */
  function figWhyRefill() {
    return svgWrap(400, 334, [
      T(200, 26, 'Bù nước theo nhịp cơ thể', 'Pacing your fluid refill', { size: 21, weight: 800, fill: INK }),
      '<rect x="14" y="62" width="170" height="150" rx="10" fill="#e0f2fe" stroke="' + BLUE + '" stroke-width="2"/>',
      player(78, 150, 0.76, '#2563eb', true), ball(112, 142, 9), glass(148, 150, 0.9),
      T(99, 174, 'Trong trận', 'During play', { size: 21, weight: 700, fill: '#075985' }),
      '<polygon points="192,126 208,134 192,142" fill="' + INK + '"/>',
      '<rect x="216" y="62" width="170" height="150" rx="10" fill="#ecfdf5" stroke="' + GREEN + '" stroke-width="2"/>',
      '<path d="M240 124 H308 M250 124 V150 M298 124 V150" stroke="#92400e" stroke-width="5" stroke-linecap="round"/>',
      '<path d="M264 119 L286 121 L288 147" fill="none" stroke="#fcd9b6" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><rect x="254" y="93" width="20" height="30" rx="6" fill="#2563eb"/><path d="M268 100 L284 98" stroke="#fcd9b6" stroke-width="5" stroke-linecap="round"/><circle cx="264" cy="82" r="10" fill="#fcd9b6" stroke="#b45309" stroke-width="1.2"/><path d="M254 81 Q255 70 264 70 Q273 70 274 81 Q268 76 254 81 Z" fill="#3f2412"/>',
      glass(290, 104, 0.6), bottle(344, 150, 0.95),
      T(301, 174, 'Sau trận', 'After play', { size: 21, weight: 700, fill: GREEN }),
      '<rect x="14" y="224" width="372" height="98" rx="12" fill="#fffbeb" stroke="' + AMBER + '" stroke-width="2.5"/>',
      glass(80, 260, 0.85), glass(200, 260, 0.85), glass(320, 260, 0.85),
      '<path d="M102 250 H168 M222 250 H288" stroke="' + AMBER + '" stroke-width="3" stroke-dasharray="6 5"/><polygon points="180,250 168,244 168,256" fill="' + AMBER + '"/><polygon points="300,250 288,244 288,256" fill="' + AMBER + '"/>',
      T(200, 288, 'Bù nước dần theo từng chặng', 'Replace fluids step by step', { size: 21, weight: 800, fill: AMBER })
    ].join(''));
  }

  /* Connect p1 (viewBox 400×334): the two readings only, no subtraction and no percentage */
  function figConnectP1() {
    return svgWrap(400, 334, [
      T(200, 26, 'Cân trước–sau của Nam', 'Nam: two weigh-ins', { size: 21, weight: 800, fill: INK }),
      '<rect x="14" y="66" width="180" height="202" rx="12" fill="#e0f2fe" stroke="' + BLUE + '" stroke-width="2"/>',
      T(104, 92, 'Trước tập', 'Before', { size: 21, weight: 700, fill: '#075985' }),
      scalePad(104, 198, 1), player(104, 199, 0.76, '#f59e0b'),
      T(104, 230, '50,0 kg', '50.0 kg', { size: 22, weight: 800, fill: INK }),
      '<rect x="206" y="66" width="180" height="202" rx="12" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2"/>',
      T(296, 92, 'Sau tập', 'After', { size: 21, weight: 700, fill: AMBER }),
      scalePad(296, 198, 1), player(296, 199, 0.76, '#f59e0b'), drop(262, 142, 0.8), drop(330, 134, 0.8), drop(334, 162, 0.8),
      T(296, 230, '48,8 kg', '48.8 kg', { size: 22, weight: 800, fill: INK }),
      T(200, 294, 'Chưa uống nước lúc tập', 'No water drunk during play', { size: 21, weight: 700, fill: '#334155' })
    ].join(''));
  }

  /* Summary map (viewBox 400×278): scale – sips while playing – scale and refill */
  function figSummaryMap() {
    return svgWrap(400, 278, [
      T(200, 26, 'Dòng thời gian bù nước', 'Hydration timeline for play', { size: 21, weight: 800, fill: INK }),
      '<line x1="40" y1="150" x2="350" y2="150" stroke="#94a3b8" stroke-width="5"/><polygon points="348,142 364,150 348,158" fill="#64748b"/>',
      '<circle cx="72" cy="150" r="7" fill="' + BLUE + '"/><circle cx="200" cy="150" r="7" fill="' + AMBER + '"/><circle cx="328" cy="150" r="7" fill="' + GREEN + '"/>',
      scalePad(72, 128, 0.9), player(72, 129, 0.62, '#2563eb'),
      player(186, 134, 0.62, '#2563eb', true), ball(212, 129, 8), glass(236, 136, 0.8),
      scalePad(306, 128, 0.8), player(306, 129, 0.62, '#2563eb'), bottle(354, 136, 0.8),
      T(72, 184, '1. Trước', '1. Before', { size: 21, weight: 800, fill: '#075985' }),
      T(200, 184, '2. Trong', '2. During', { size: 21, weight: 800, fill: AMBER }),
      T(328, 184, '3. Sau', '3. After', { size: 21, weight: 800, fill: GREEN }),
      T(200, 238, 'Cân trước–sau · Bù nước dần', 'Weigh · Refill step by step', { size: 21, weight: 700, fill: '#334155' })
    ].join(''));
  }

  /* KeyPoint card (viewBox 400×116): a picture on the left, one line of text on the right */
  function figKpDrop(num, accent, bg, vi, en) {
    var art = num === 1 ? '<path d="M18 92 Q52 78 86 92 V104 H18 Z" fill="#fcd9b6" stroke="#d6a077" stroke-width="2"/>' + drop(34, 72, 1.2) + drop(54, 62, 1.5) + drop(72, 74, 1.1)
      : num === 2 ? scalePad(35, 94, 0.62) + player(35, 95, 0.56, '#2563eb') + scalePad(76, 94, 0.62) + player(76, 95, 0.56, '#2563eb') + drop(56, 60, 0.8)
      : glass(26, 100, 0.8) + glass(48, 86, 0.8) + glass(70, 72, 0.8) + '<path d="M22 60 L46 44" stroke="' + accent + '" stroke-width="3"/><polygon points="54,39 41,41 48,51" fill="' + accent + '"/>';
    return '<svg viewBox="0 0 400 116" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="6" y="6" width="388" height="104" rx="12" fill="' + bg + '" stroke="' + accent + '" stroke-width="2"/>' +
      '<rect x="6" y="6" width="388" height="10" rx="5" fill="' + accent + '"/>' + art +
      T(241, 56, vi, en, { size: 21, weight: 800, fill: INK }) + '</svg>';
  }

  KL.registerLesson({
    id: 'b7-sweat-refill',
    version: 4,
    minutes: 25,
    summary: q(
      'Khi vận động ngoài trời, hai lần cân trước–sau nói lên điều gì về lượng mồ hôi mất và cách lập kế hoạch bù nước an toàn?',
      'During outdoor sports, what do before-and-after weigh-ins reveal about sweat loss and how to plan safe fluid replacement?'
    ),
    terms: [
      { vi: 'mất nước qua mồ hôi', en: 'sweat fluid loss', note: q('lượng nước và muối khoáng thoát qua da để bay hơi làm mát cơ thể khi vận động', 'water and electrolytes leaving through skin to evaporate and cool the body during exercise') },
      { vi: 'tỉ lệ phần trăm sụt cân', en: 'percent body-mass loss', note: q('tỉ số giữa khối lượng giảm sau vận động và khối lượng ban đầu tính theo phần trăm', 'the ratio of post-exercise mass drop to starting mass expressed as a percentage') },
      { vi: 'tốc độ ra mồ hôi', en: 'sweat rate', note: q('lượng mồ hôi cơ thể mất trung bình trong mỗi giờ vận động (thường tính theo mL/giờ)', 'average volume of sweat lost per hour of exercise (often in mL/hour)') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-20', title: q('Uống nước thế nào là đúng, đủ khi luyện tập', 'How to drink enough water, the right way, when you exercise (Vietnamese)'), url: 'https://www.youtube.com/watch?v=B77Mo4wvq-4' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('How to calculate sweat rate and rehydrate (tiếng Anh)', 'How to calculate sweat rate and rehydrate (English)'), url: search('how to calculate sweat rate hydration sports science') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Why athletes weigh before and after practice (tiếng Anh)', 'Why athletes weigh before and after practice (English)'), url: search('why athletes weigh before and after practice hydration') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Giả sử hai bạn cùng nặng 50,0 kg chơi bóng đá ngoài sân 90 phút và chưa kịp uống nước. Cân lại sau trận, bạn A giảm 1,2 kg còn bạn B giảm 0,4 kg.',
          'Suppose two 50.0 kg friends play football outdoors for 90 minutes without drinking yet. Weighing right afterward, Player A lost 1.2 kg while Player B lost 0.4 kg.'
        ),
        figure: {
          svg: figHook(),
          alt: q('Hai bạn cùng nặng 50 kg đứng trên cân sau 90 phút đá bóng: bạn A giảm 1,2 kg, bạn B giảm 0,4 kg.', 'Two 50 kg friends on scales after 90 min of football: Player A lost 1.2 kg, Player B lost 0.4 kg.')
        },
        prompt: q('Theo con, bạn nào cần ưu tiên nghỉ mát và uống bù nước trước, vì sao?', 'Who should pause to cool down and rehydrate first, and why?'),
        options: [
          { text: q('Bạn B, vì giảm ít chứng tỏ tuyến mồ hôi đã cạn hết nước.', 'Player B, since a small drop means sweat glands ran dry.') },
          { text: q('Bạn A, vì sụt 1,2 kg sau trận là mất nhiều nước hơn hẳn.', 'Player A, since losing 1.2 kg after play means more water lost.') },
          { text: q('Không bạn nào, vì sụt cân sau đá bóng chỉ là đốt mỡ thừa.', 'Neither friend, since post-match weight loss is just fat.') },
          { text: q('Cả hai như nhau vì thời gian chạy trên sân đều đủ 90 phút.', 'Both equally, since both friends ran for a full 90 minutes.') }
        ],
        answer: 1,
        reveal: q(
          'Chính xác! Sụt cân nhanh ngay sau 90 phút vận động chủ yếu là nước thoát qua mồ hôi (1 kg ≈ 1 L), nên bạn A mất tới ~1,2 L nước — gấp 3 lần bạn B — và cần nghỉ, bù nước trước.',
          'Right! Rapid weight loss after 90 minutes of play is mainly sweat water (1 kg ≈ 1 L), so Player A lost ~1.2 L — three times more than Player B — and needs rest and water first.'
        )
      },
      explore: {
        intro: q(
          'Xem số cân trước và sau (số tham khảo cho người lớn, giả sử), bấm + / − đặt mức bù 1,5 lần lượng cân giảm rồi bấm Kiểm tra.',
          'Read sample adult reference weigh-ins, tap + / − to dial in the 1.5× post-match refill, then tap Check.'
        ),
        widget: 'b7-sweat-refill/hydration-pace',
        tasks: [
          { id: 'refill-short', auto: true, text: q('Ở "Trận ngắn" (54,0 kg → 53,4 kg), chỉnh đúng lượng bù theo mức 1,5 lần rồi bấm Kiểm tra.', 'In "Short match" (54.0 → 53.4 kg), dial the exact 1.5× refill and tap Check.') },
          { id: 'refill-long', auto: true, text: q('Chuyển sang "Trận dài" (58,0 kg → 57,0 kg), chỉnh đúng lượng bù theo mức 1,5 lần rồi bấm Kiểm tra.', 'Switch to "Long match" (58.0 → 57.0 kg), dial the exact 1.5× refill and tap Check.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Ước lượng nước mất từ hai lần cân và lên kế hoạch bù nước', 'Estimating water loss from weigh-ins and planning refill'),
            items: [
              {
                svg: figWhySweat(),
                alt: q('Một bạn cân trước khi tập, chạy ra mồ hôi, rồi cân lại; bên dưới là chai nước 1 L ứng với khoảng 1 kg sụt.', 'A player weighs in, runs and sweats, then weighs again; below, a 1 L bottle stands for a drop of about 1 kg.'),
                text: q('Cân trước và sau buổi tập giúp ước lượng lượng nước mất.', 'Weighing before and after play estimates fluid lost.')
              },
              {
                svg: figWhyRefill(),
                alt: q('Trong trận: bạn chạy theo bóng, cạnh đó có cốc nước. Sau trận: bạn ngồi nghỉ, uống nước. Bên dưới: uống từng cốc, cách quãng.', 'During play: a player runs with a ball, a glass of water nearby. After play: the player sits and drinks. Below: one glass at a time, spaced out.'),
                text: q('Bù nước dần theo từng chặng cả trong và sau buổi tập.', 'Replace fluids step by step during and after play.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'model',
            text: q(
              'Các mốc bù nước là số tham khảo cho người lớn; con tập nặng cần người lớn theo dõi. Nếu chóng mặt: dừng ngay, vào chỗ mát, gọi người lớn. Ai lơ mơ hay ngất: gọi 115, làm mát, không cho uống nước.',
              'Sports rehydration benchmarks are adult reference values; students need adult supervision. If dizzy, stop at once, move to shade and call an adult. If someone is confused or faints: call 115, cool them down, give no drink.'
            )
          },
          {
            type: 'check',
            question: {
              id: 'b7sr-w1',
              type: 'mcq',
              prompt: q('Nếu cầu thủ đứng lên cân sau trận khi áo quần vẫn ướt đẫm mồ hôi, kết quả ước lượng nước mất sẽ bị sai lệch thế nào?', 'If a player weighs in after play while still wearing sweat-soaked clothes, how does that skew the water-loss estimate?'),
              options: [
                { text: q('Cân nhẹ hơn thực tế nên tính dư rất nhiều lượng mồ hôi mất.', 'Scale reads too light, making sweat loss look much larger.'), feedback: q('Nước thấm trong áo vẫn đè lên mặt cân nên cân sau tập sẽ nặng hơn thực tế, không nhẹ hơn.', 'Sweat trapped in clothes still weighs on the scale, so the post-match weight reads heavier, not lighter.') },
                { text: q('Nước thấm trong áo làm cân nặng hơn, nên ước lượng mồ hôi bị thiếu.', 'Sweat held in clothes adds weight, so sweat loss is underestimated.'), correct: true, feedback: q('Chính xác! Mồ hôi đã thoát khỏi cơ thể nhưng còn đọng trong vải nên cân vẫn đếm nó, làm lượng nước mất tính ra bị thấp hơn thực tế.', 'Correct! Sweat already left the body yet still sits in the fabric on the scale, making measured fluid loss look smaller than reality.') },
                { text: q('Áo ướt bay hơi nhanh trên cân nên số cân tự động khớp đúng thực tế.', 'Wet fabric dries on the scale, so the reading matches true loss.'), feedback: q('Trong vài giây đứng trên cân, lượng mồ hôi đọng trong áo quần hầu như chưa bay hơi kịp.', 'During a few seconds on the scale, sweat soaked into clothes barely evaporates.') },
                { text: q('Không ảnh hưởng vì cân điện tử chỉ đo khối lượng cơ thể người đứng.', 'No effect because digital scales measure only the person inside.'), feedback: q('Cân đo tổng khối lượng mọi thứ đặt lên mặt cân, kể cả mồ hôi đọng trong áo quần và giày.', 'A scale measures the total mass on its platform, including sweat soaked into clothes and shoes.') }
              ],
              explain: q('Cần thay đồ khô hoặc lau khô trước khi cân sau tập vì mồ hôi đọng trong quần áo làm cân nặng hơn, dẫn đến ước lượng nước mất bị thiếu.', 'Weighing in sweat-soaked clothes adds trapped water to the scale reading, underestimating actual sweat loss.')
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummaryMap(),
          alt: q('Dòng thời gian ba chặng: trước tập đứng cân, trong trận chạy và có cốc nước, sau trận cân lại và có chai nước.', 'Three-stage timeline: weigh before play, run with a glass of water nearby, then weigh again with a bottle after play.')
        },
        keyPoints: [
          {
            svg: figKpDrop(1, BLUE, '#f0f9ff', 'Mồ hôi lấy đi nước cơ thể', 'Sweat removes body water'),
            alt: q('Khi vận động, mồ hôi lấy đi nước của cơ thể.', 'During exercise, sweat removes body water.'),
            text: q('Khi tập, mồ hôi lấy đi nước của cơ thể.', 'During play, sweat removes body water.')
          },
          {
            svg: figKpDrop(2, AMBER, '#fffbeb', 'Cân hai lần, ước nước mất', 'Two weigh-ins show loss'),
            alt: q('Cân trước và sau buổi tập giúp ước lượng lượng nước đã mất.', 'Weighing before and after exercise estimates fluid lost.'),
            text: q('Cân trước và sau buổi tập để ước lượng nước mất.', 'Weigh before and after play to estimate water lost.')
          },
          {
            svg: figKpDrop(3, GREEN, '#ecfdf5', 'Bù nước dần từng chặng', 'Refill step by step'),
            alt: q('Lên kế hoạch bù nước hợp lí cả trong và sau buổi tập nặng.', 'Plan sensible fluid replacement during and after heavy play.'),
            text: q('Lên kế hoạch bù nước hợp lí trong và sau khi tập.', 'Plan sensible fluid refill during and after play.')
          }
        ],
        links: [
          {
            lesson: 'b7-water-nutrients',
            note: q('Ôn lại vai trò của nước và nhu cầu nước hằng ngày ở người (KHTN 7).', 'Review water’s roles and daily water needs in humans (Science 7).')
          },
          {
            lesson: 'm7-proportion',
            note: q('Ôn lại tỉ lệ thức và phần trăm dùng để quy đổi lượng nước mất và nước bù (Toán 7).', 'Review proportions and percentages used to calculate sweat loss and refill (Maths 7).')
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'b7sr-p1',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: figConnectP1(),
              alt: q('Nam đứng trên cân: trước tập 50,0 kg, sau tập 48,8 kg, chưa uống nước lúc tập (số giả sử).', 'Nam on a scale: 50.0 kg before and 48.8 kg after, with no water drunk (assumed data).')
            },
            prompt: q(
              'Xem hai lần cân giả sử của Nam (chưa uống nước khi tập). Nam đã mất bao nhiêu phần trăm khối lượng cơ thể?',
              'Look at Nam’s sample weigh-ins (no water drunk during play). What percentage of his starting mass did he lose?'
            ),
            options: [
              { text: q('Giảm 1,2% so với mức ban đầu', '1.2% below starting mass'), feedback: q('1,2 kg là mức giảm cân, chưa chia cho 50,0 kg ban đầu.', '1.2 kg is the mass lost, not yet divided by 50.0 kg.') },
              { text: q('Giảm 1,8% so với mức ban đầu', '1.8% below starting mass'), feedback: q('1,8% của 50,0 kg là 0,9 kg, ít hơn mức Nam đã giảm.', '1.8% of 50.0 kg is 0.9 kg, less than Nam actually lost.') },
              { text: q('Giảm 2,4% so với mức ban đầu', '2.4% below starting mass'), correct: true, feedback: q('Chính xác! Mức giảm là 50,0 − 48,8 = 1,2 kg; tỉ lệ là (1,2 / 50,0) × 100% = 2,4%.', 'Correct! Drop is 50.0 − 48.8 = 1.2 kg, so (1.2 / 50.0) × 100% = 2.4%.') },
              { text: q('Giảm 3,6% so với mức ban đầu', '3.6% below starting mass'), feedback: q('3,6% của 50,0 kg sẽ là 1,8 kg, lớn hơn mức giảm 1,2 kg.', '3.6% of 50.0 kg would be 1.8 kg, larger than the actual 1.2 kg drop.') }
            ],
            explain: q('50,0 − 48,8 = 1,2 kg; tỉ lệ phần trăm sụt cân là (1,2 / 50,0) × 100% = 2,4%.', '50.0 − 48.8 = 1.2 kg; percent weight drop is (1.2 / 50.0) × 100% = 2.4%.')
          },
          {
            id: 'b7sr-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Anh Hùng cân 65,0 kg trước buổi tập, 63,3 kg sau tập; không uống nước, đi tiểu khoảng 0,3 L. Anh ghi: “Mồ hôi mất 1,7 L.” Sai ở đâu (1 kg ≈ 1 L)?', 'Hung, an adult, weighs 65.0 kg before training and 63.3 kg after. Hung drank nothing and passed about 0.3 L of urine. Note: “Sweat lost: 1.7 L.” What is wrong (1 kg ≈ 1 L)?'),
            options: [
              { text: q('Phải cộng thêm 0,3 L nước tiểu, ra 2,0 L', 'The 0.3 L of urine must be added: 2.0 L'),
                feedback: q('Nước tiểu đã nằm trong 1,7 kg giảm rồi, cộng thêm là tính hai lần.', 'The urine is already part of the 1.7 kg drop, so adding it counts it twice.') },
              { text: q('Không sai, vì cân giảm đều là do mồ hôi', 'Nothing, since all of the drop is sweat'),
                feedback: q('Cân giảm vì mọi thứ rời cơ thể, gồm cả nước tiểu.', 'The scale drops for everything that leaves the body, urine included.') },
              { text: q('Phải trừ đi 0,3 L nước tiểu, còn 1,4 L', 'The 0.3 L of urine must come off: 1.4 L'), correct: true,
                feedback: q('Đúng! 65,0 − 63,3 = 1,7 kg, trong đó 0,3 L là nước tiểu, nên mồ hôi khoảng 1,4 L.', 'Right! 65.0 − 63.3 = 1.7 kg, of which 0.3 L is urine, so sweat is about 1.4 L.') },
              { text: q('Phải nhân với 1,5 lần nữa, ra 2,55 L', 'It must be multiplied by 1.5: 2.55 L'),
                feedback: q('1,5 lần là mức uống bù tham khảo, không phải lượng mồ hôi đã mất.', '1.5 times is a reference for drinking back, not the sweat that was lost.') }
            ],
            explain: q('Mồ hôi ≈ cân giảm − nước tiểu (khi không uống) = 1,7 − 0,3 = 1,4 L.', 'Sweat ≈ weight drop − urine (with nothing drunk) = 1.7 − 0.3 = 1.4 L.')
          },
          {
            id: 'b7sr-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: q(
              'Trời nắng 33 °C, một bạn định mặc áo khoác nilon kín mít khi chạy bộ vì nghĩ ra nhiều mồ hôi sẽ khỏe hơn. Điều gì sẽ xảy ra?',
              'In 33 °C heat, a student plans to jog in a sealed nylon coat thinking extra sweat is healthier. What will actually happen?'
            ),
            options: [
              { text: q('Áo kín cản mồ hôi bay hơi, làm thân nhiệt tăng nhanh, dễ sốc nhiệt.', 'Sealed nylon blocks evaporation, raising body heat and heat-illness risk.'), correct: true, feedback: q('Chính xác! Không khí bí trong áo nilon ngăn mồ hôi bay hơi làm mát da, làm cơ thể vừa nóng quá mức vừa mất nước nhanh.', 'Correct! Trapped humid air stops sweat from evaporating to cool skin, causing rapid overheating and dehydration.') },
              { text: q('Áo kín giữ mồ hôi trên da giúp cơ thể hấp thu ngược lại toàn bộ nước.', 'The coat traps sweat on skin so the body reabsorbs all the water back.'), feedback: q('Da không hấp thu ngược mồ hôi đã tiết ra; áo kín chỉ làm mồ hôi không bay hơi được và gây quá nhiệt.', 'Skin does not reabsorb sweat; sealed coats block evaporation and dangerously raise body heat.') },
              { text: q('Áo kín làm mồ hôi ra nhiều hơn, nhờ vậy cơ thể mát nhanh hơn.', 'More sweat forms inside the coat, so the body cools down faster.'), feedback: q('Mồ hôi chỉ làm mát khi bay hơi. Trong áo kín, mồ hôi đọng lại nên người càng nóng.', 'Sweat cools only when it evaporates. In a sealed coat it stays put, so the body gets hotter.') },
              { text: q('Áo nilon che nắng chiếu vào da nên cơ thể mát hơn áo thể thao thoáng.', 'The nylon blocks sunlight so the body stays cooler than in breathable wear.'), feedback: q('Áo thể thao thoáng khí giúp mồ hôi bay hơi làm mát hiệu quả hơn nhiều so với áo nilon bí kín.', 'Breathable sportswear lets sweat evaporate to cool you far better than sealed nylon.') }
            ],
            explain: q('Mặc áo nilon kín khi vận động trời nóng cản mồ hôi bay hơi hạ nhiệt, khiến thân nhiệt tăng nhanh và tăng nguy cơ sốc nhiệt.', 'Wearing sealed nylon during hot exercise blocks evaporative cooling, raising body temperature and heat-stroke risk.')
          },
          {
            id: 'b7sr-p4',
            type: 'mcq',
            kind: 'explain',
            prompt: q(
              'Theo mức tham khảo cho người lớn, vì sao lượng nước bù sau buổi tập nặng lại khoảng 1,5 lần mức cân giảm thay vì đúng bằng 1 lần?',
              'Under adult reference guidance, why is post-exercise fluid refill about 1.5 times the weight drop instead of exactly 1 time?'
            ),
            options: [
              { text: q('Vì trong vài giờ uống bù, thận vẫn tiếp tục tạo thêm nước tiểu.', 'Because kidneys keep making urine during the hours of recovery.'), correct: true, feedback: q('Chính xác! Thận vẫn tạo nước tiểu trong lúc cơ thể hồi phục nên cần bù dư khoảng 1,5 lần để khôi phục cân bằng nước.', 'Correct! Kidneys keep making urine while you rehydrate, so ~1.5× covers both the deficit and ongoing urine.') },
              { text: q('Vì một nửa lượng nước uống vào chuyển thẳng thành mồ hôi ngay.', 'Because half of the water drunk turns straight into fresh sweat.'), feedback: q('Lúc đã nghỉ tập, nước uống vào không hoá ngay thành mồ hôi. Con nghĩ xem cơ quan nào vẫn thải nước lúc nghỉ.', 'Once you have stopped exercising, half of what you drink does not turn straight into sweat. Think which organ still removes water during recovery.') },
              { text: q('Vì mỗi 1 kg cân nặng sụt tương ứng tới 1,5 L nước tinh khiết.', 'Because every 1 kg of weight lost equals 1.5 L of pure water.'), feedback: q('1 L nước nặng khoảng 1 kg chứ không phải 1,5 L. Hệ số 1,5 dùng để bù thêm phần nước cơ thể vẫn tiếp tục thải ra khi hồi phục.', '1 L of water weighs about 1 kg, not 1.5 L. The 1.5 factor covers extra water the body keeps losing during recovery.') },
              { text: q('Vì dạ dày chỉ hấp thu phần nhỏ nước rồi giữ nguyên phần còn lại.', 'Because the stomach absorbs little water and holds the rest back.'), feedback: q('Đường tiêu hoá hấp thu tốt nước uống vào. Con xem cơ thể còn mất nước qua đường nào lúc nghỉ nhé.', 'The digestive tract absorbs drinking water well rather than holding most of it in the stomach. Check how else the body loses water while resting.') }
            ],
            explain: q('Trong quá trình bù nước sau tập, thận vẫn tiếp tục tạo nước tiểu nên cần uống khoảng 1,5 lần lượng thiếu ròng (mức tham khảo cho người lớn).', 'Kidneys keep producing urine while rehydrating, so ~1.5× the net deficit restores balance (adult reference).')
          },
          {
            id: 'b7sr-p5',
            type: 'numeric',
            kind: 'compute',
            prompt: q('Giả sử một vận động viên người lớn mất 1,0 L mồ hôi mỗi giờ và uống bù đúng bằng lượng đó, mỗi lần 200 mL. Mỗi giờ uống mấy lần?', 'Suppose an adult athlete loses 1.0 L of sweat per hour and drinks back exactly that amount, 200 mL at a time. How many drinks is that per hour?'),
            answer: 5,
            tolerance: 0,
            unit: q('lần', 'drinks'),
            wrongFeedback: q('Hai lượng nước đang ghi bằng hai đơn vị khác nhau. Đổi về cùng đơn vị rồi xem lượng lớn chứa mấy lần lượng nhỏ.', 'The two amounts are written in different units. Use one unit, then see how many times the small amount fits into the large one.'),
            explain: q('1,0 L = 1 000 mL; 1 000 : 200 = 5 lần mỗi giờ (trung bình cứ 12 phút uống một lần).', '1.0 L = 1,000 mL; 1,000 ÷ 200 = 5 drinks per hour (about one drink every 12 minutes).')
          },
          {
            id: 'b7sr-p6',
            type: 'numeric',
            kind: 'compute',
            prompt: q('Một vận động viên người lớn chạy 2 giờ (giả sử): cân giảm 1,1 kg, đã uống 0,5 L (1 kg ≈ 1 L). Trung bình mỗi giờ ra bao nhiêu mL mồ hôi?', 'An adult athlete runs for 2 hours (assumed): weight drops 1.1 kg and 0.5 L was drunk (1 kg ≈ 1 L). On average, how many mL of sweat is that per hour?'),
            answer: 800,
            tolerance: 0,
            unit: q('mL/giờ', 'mL/h'),
            wrongFeedback: q('Nước uống vào làm cân giảm ít đi, vậy tổng mồ hôi nhiều hơn hay ít hơn mức cân giảm? Nhớ đề hỏi cho mỗi giờ và hỏi theo mL.', 'Water drunk hides part of the weight drop, so is the total sweat more or less than the drop? Remember the question asks per hour, in mL.'),
            explain: q('Tổng mồ hôi = 1,1 + 0,5 = 1,6 L = 1 600 mL; chia cho 2 giờ được 800 mL/giờ.', 'Total sweat = 1.1 + 0.5 = 1.6 L = 1,600 mL; divided by 2 hours gives 800 mL/h.')
          }
        ]
      },
      apply: {
        intro: q('Vận dụng kiến thức về cân bằng nước–muối khoáng, ngưỡng mất nước và an toàn khi vận động trời nắng.', 'Apply water-electrolyte balance, dehydration limits, and hot-weather safety to real sports situations.'),
        questions: [
          {
            id: 'b7sr-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Chạy đường dài trời nắng hơn 2 giờ khiến vận động viên người lớn mất nhiều mồ hôi mặn. Vì sao chỉ uống thật nhiều nước lọc mà không bù muối khoáng lại không tốt?',
              'In a hot race over 2 hours, an adult runner loses lots of salty sweat. Why is drinking huge amounts of plain water without electrolytes unhelpful?'
            ),
            options: [
              { text: q('Vì mồ hôi mất muối natri; chỉ uống quá nhiều nước lọc dễ loãng máu.', 'Because sweat loses sodium; excess plain water can dilute blood sodium.'), correct: true, feedback: q('Chính xác! Mồ hôi chứa cả nước và muối natri; khi tập kéo dài ra rất nhiều mồ hôi, bổ sung chút muối/điện giải (qua thức uống phù hợp hoặc bữa ăn) giúp giữ nước và cân bằng điện giải.', 'Correct! Sweat loses water and sodium; during prolonged heavy sweating, adding electrolytes or salty food helps retain fluid and keep blood sodium balanced.') },
              { text: q('Vì nước lọc không thể thấm qua thành ruột khi cơ thể đang rất nóng.', 'Because plain water cannot cross the gut wall when the body is hot.'), feedback: q('Nước lọc vẫn hấp thu tốt qua ruột; vấn đề khi đổ mồ hôi kéo dài là cơ thể mất cả muối natri nên cần bù cân đối nước và điện giải.', 'Plain water absorbs fine; the issue during prolonged heavy sweating is sodium loss requiring balanced electrolytes.') },
              { text: q('Vì nước lọc chỉ làm đỡ khát miệng chứ không bù được lượng nước mất.', 'Because plain water only wets the mouth and cannot replace lost fluid.'), feedback: q('Nước lọc vẫn bù được nước; vấn đề là mồ hôi mất cả natri, mà natri giúp duy trì cân bằng điện giải và giữ nước trong cơ thể.', 'Plain water does replace fluid; the issue is lost sodium, which maintains electrolyte balance and helps retain fluid.') },
              { text: q('Vì uống nước lọc làm tuyến mồ hôi ngừng tiết ngay lập tức giữa trận.', 'Because plain water shuts down sweat glands right away mid-race.'), feedback: q('Uống nước lọc không khóa tuyến mồ hôi; điểm cần lưu ý khi tập kéo dài ra nhiều mồ hôi là bù thêm muối natri để tránh hạ natri máu.', 'Plain water does not stop sweating; during long heavy sweating, sodium replacement prevents low blood sodium.') }
            ],
            explain: q('Mồ hôi mang theo cả nước và muối natri; khi vận động kéo dài ra rất nhiều mồ hôi, cần bù cân đối cả nước và muối khoáng.', 'Sweat carries both water and sodium; prolonged heavy sweating requires balanced fluid and electrolyte replacement.')
          },
          {
            id: 'b7sr-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Giả sử một vận động viên người lớn nặng 60,0 kg, sau hai hiệp còn 58,5 kg (giảm 2,5% khối lượng). Quyết định an toàn nhất lúc này là gì?',
              'Suppose a 60.0 kg adult athlete drops to 58.5 kg after play (2.5% mass lost). What is the safest decision right now?'
            ),
            options: [
              { text: q('Nghỉ ngắn, làm mát và uống bù nước theo hướng dẫn huấn luyện viên.', 'Rest briefly, cool down, and rehydrate with the coach’s guidance.'), correct: true, feedback: q('Chuẩn xác! Mất 2,5% đã vượt mốc tham khảo ~2% ở người lớn (sức bền và sự tập trung giảm), cần làm mát và bù nước an toàn.', 'Spot on! 2.5% exceeds the ~2% adult reference threshold where stamina and focus decline; cool down and rehydrate.') },
              { text: q('Chơi nốt phần còn lại rồi nghỉ và uống nước một thể cho tiện.', 'Play out the rest, then stop and drink all at once afterward.'), feedback: q('Đã vượt mốc khoảng 2% rồi, chơi tiếp sẽ mất thêm nước và càng mệt.', 'The ~2% mark is already passed. Playing on loses more water and adds fatigue.') },
              { text: q('Uống thật nhanh cho đủ 1,5 L vừa mất rồi vào sân lại ngay.', 'Quickly drink the full 1.5 L that was lost and go straight back.'), feedback: q('Uống dồn dễ đầy bụng, và người vẫn chưa kịp nghỉ, chưa kịp mát lại.', 'Drinking it all at once can upset the stomach, and the body has not rested or cooled down.') },
              { text: q('Không cần uống nước vì mức giảm 2,5% vẫn quá nhỏ để gây mệt mỏi.', 'Skip drinking because a 2.5% drop is far too small to cause fatigue.'), feedback: q('Ở người lớn, mất trên khoảng 2% khối lượng cơ thể đã bắt đầu làm giảm sức bền và sự tập trung.', 'In adults, losing over ~2% of body mass already impairs endurance and focus.') }
            ],
            explain: q('Mất 2,5% đã vượt ngưỡng tham khảo ~2% ở người lớn; cần nghỉ làm mát và bù nước phù hợp dưới sự theo dõi.', '2.5% exceeds the ~2% adult threshold; rest, cool down, and rehydrate safely.')
          },
          {
            id: 'b7sr-a3',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Giả sử sau giải chạy, một người lớn cần uống bù 1,2 L trong 2 giờ, chia đều làm 4 lần (mỗi 30 phút). Mỗi lần uống bao nhiêu mL?',
              'Suppose after a race an adult plans to drink 1.2 L over 2 hours in 4 equal drinks (every 30 min). How many mL per drink?'
            ),
            options: [
              { text: q('Khoảng 200 mL mỗi lần', 'About 200 mL per drink'), feedback: q('4 × 200 = 800 mL, còn thiếu 400 mL so với 1,2 L.', '4 × 200 = 800 mL, still 400 mL short of 1.2 L.') },
              { text: q('Khoảng 400 mL mỗi lần', 'About 400 mL per drink'), feedback: q('4 × 400 = 1 600 mL = 1,6 L, lớn hơn mức cần bù 1,2 L.', '4 × 400 = 1,600 mL = 1.6 L, higher than the 1.2 L needed.') },
              { text: q('Khoảng 300 mL mỗi lần', 'About 300 mL per drink'), correct: true, feedback: q('Chính xác! Tổng lượng bù 1,2 L = 1 200 mL; chia 4 lần được 300 mL mỗi lần.', 'Correct! Total refill 1.2 L = 1,200 mL; divided by 4 gives 300 mL each.') },
              { text: q('Khoảng 600 mL mỗi lần', 'About 600 mL per drink'), feedback: q('4 × 600 = 2 400 mL, gấp đôi lượng cần bù 1 200 mL.', '4 × 600 = 2,400 mL, double the 1,200 mL target.') }
            ],
            explain: q('1,2 L = 1 200 mL; chia đều 4 lần (mỗi 30 phút) là 1 200 : 4 = 300 mL mỗi lần.', '1.2 L = 1,200 mL; across 4 drinks (every 30 min) is 1,200 ÷ 4 = 300 mL each.')
          },
          {
            id: 'b7sr-a4',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Sau trận bóng trời nắng, Bình dội nước lên đầu và gáy, thấy mát hẳn rồi nói: “Thế là bù nước xong!” Bình sai ở đâu?', 'After a match in the sun, Binh pours water over head and neck, feels much cooler and says: “That is my water replaced!” What is wrong?'),
            options: [
              { text: q('Phải dội lên lưng và chân thì nước mới vào người nhiều hơn.', 'Water gets into the body better over the back and legs.'),
                feedback: q('Dội chỗ nào cũng vậy, da không hút nước vào thay cho uống.', 'It is the same anywhere: skin does not take in water in place of drinking.') },
              { text: q('Dội nước chỉ làm mát da, nước đã mất vẫn phải uống bù.', 'Pouring only cools the skin; lost water must still be drunk.'), correct: true,
                feedback: q('Đúng! Thấy mát chưa có nghĩa là đủ nước. Nước mất qua mồ hôi phải uống bù dần.', 'Right! Feeling cool does not mean having enough water. Sweat loss has to be drunk back bit by bit.') },
              { text: q('Phải dùng nước ấm, vì nước mát không thấm được qua da.', 'Warm water is needed, since cool water cannot pass the skin.'),
                feedback: q('Nước ấm hay mát đều không thấm qua da đủ để bù phần đã mất.', 'Warm or cool, water does not pass through skin in amounts that replace the loss.') },
              { text: q('Bình không sai, vì hết nóng nghĩa là cơ thể đã đủ nước.', 'Nothing: once the heat is gone, the body has enough water.'),
                feedback: q('Hết nóng là thân nhiệt hạ bớt, còn lượng nước trong người chưa đổi.', 'Feeling less hot means the body cooled, but its water has not been topped up.') }
            ],
            explain: q('Làm mát và bù nước là hai việc khác nhau. Sau khi vận động nặng cần cả hai.', 'Cooling down and replacing water are two different jobs. After hard exercise you need both.')
          }
        ],
        mission: q(
          'Cuối tuần này khi chơi thể thao ngoài trời cùng gia đình, hãy chuẩn bị bình nước có vạch chia mL và ghi lại lượng nước đã uống sau buổi tập.',
          'This weekend during outdoor sports with family, bring a marked water bottle and note how much water you drink after playing.'
        )
      },
      review: {
        cards: [
          { id: 'b7sr-r1', front: q('Vì sao cân nặng giảm nhanh ngay sau 90 phút đá bóng chủ yếu không phải là giảm mỡ?', 'Why is rapid weight loss right after 90 min of football mostly not fat loss?'), back: q('Phần khối lượng giảm tức thì chủ yếu là nước thoát qua mồ hôi (khoảng 1 kg ≈ 1 L), nên cần uống bù để phục hồi.', 'The immediate drop is mainly water lost through sweat (about 1 kg ≈ 1 L), so drinking to replace it is essential.') },
          { id: 'b7sr-r2', front: q('Viết công thức ước lượng tổng lượng mồ hôi mất khi có uống nước trong trận.', 'How do you estimate total sweat lost when water was drunk during play?'), back: q('Tổng mồ hôi mất ≈ (cân trước − cân sau) + lượng nước đã uống trong trận (1 kg ≈ 1 L).', 'Total sweat lost ≈ (mass before − mass after) + fluid drunk during play (1 kg ≈ 1 L).') },
          { id: 'b7sr-r3', front: q('Ở người lớn, mất trên khoảng bao nhiêu % khối lượng cơ thể bắt đầu giảm sức bền?', 'In adults, losing over about what % of body mass begins to impair endurance?'), back: q('Khoảng 2% khối lượng cơ thể (mức tham khảo cho người lớn; học sinh tập nặng cần người lớn theo dõi).', 'About 2% of body mass (adult reference value; students need adult supervision).') },
          { id: 'b7sr-r4', front: q('Vì sao nên uống bù khoảng 1,5 lần lượng nước thiếu ròng sau vận động nặng?', 'Why replace about 1.5x the net fluid deficit after heavy exercise?'), back: q('Vì thận vẫn tiếp tục tạo nước tiểu trong quá trình bù nước nên cần dư thêm phần đó.', 'Because kidneys keep producing urine while you rehydrate, requiring extra volume.') },
          { id: 'b7sr-r5', front: q('Khi tập kéo dài ra rất nhiều mồ hôi, vì sao cần bù cân đối cả nước và muối khoáng?', 'During prolonged heavy sweating, why replace both water and electrolytes?'), back: q('Mồ hôi mang theo muối natri; chỉ uống quá nhiều nước lọc mà không bù muối dễ làm loãng natri trong máu.', 'Sweat loses sodium; drinking excessive plain water without salt can dilute blood sodium.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
