/* p9-work-power. Every situation, force, distance and time is made up ("giả sử") and worked out again in the test.
 * Sources (read 2026-12-25):
 * - Holding a load still or carrying it on level ground does no work on it, though the muscles still use energy:
 *   OpenStax, "College Physics 2e", 7.1 Work: The Scientific Definition, https://openstax.org/books/college-physics-2e/pages/7-1-work-the-scientific-definition
 * - 1 hp = 746 W; a person running up stairs reaches a few hundred watts (538 W in the example):
 *   OpenStax, "College Physics 2e", 7.7 Power, https://openstax.org/books/college-physics-2e/pages/7-7-power
 * - The heart gives about 1 W to the blood at rest: MDCalc, "Cardiac Power Output (CPO)", https://www.mdcalc.com/calc/10494/cardiac-power-output-cpo (seen as a search result);
 *   about 1 J a beat is the value used at school.
 * All figures are drawn for this lesson. */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  /* ---------- drawing kit ---------- */
  var INK = '#1e293b', LINE = '#334155', BLUE = '#1d4ed8', RED = '#b91c1c', GREEN = '#15803d', BROWN = '#92400e';
  function lab(x, y, vi, en, fill, anchor, size) { return T(x, y, vi, en, { size: size || 23, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, anchor, size) { return lab(x, y, s, s, fill, anchor, size); }
  function box(x, y, w, h, fill, line) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="' + (fill || '#ffffff') + '" stroke="' + (line || '#94a3b8') + '" stroke-width="2"/>'; }
  function ground(y, x1, x2) { return '<path d="M' + (x1 || 10) + ',' + y + ' H' + (x2 || 390) + '" stroke="' + LINE + '" stroke-width="4"/>'; }
  function crate(x, bottom, ghost) {
    return '<rect class="' + (ghost ? 'ghost' : 'load') + '" x="' + (x - 24) + '" y="' + (bottom - 34) + '" width="48" height="34" fill="' + (ghost ? 'none' : '#fbbf24') + '" stroke="' + (ghost ? '#94a3b8' : BROWN) + '" stroke-width="3"' + (ghost ? ' stroke-dasharray="6 5"' : '') + '/>';
  }
  function cart(x, y, ghost) {   // the middle of the cart is x, the wheels stand on y
    var c = ghost ? '#94a3b8' : BLUE, d = ghost ? ' stroke-dasharray="6 5"' : '';
    return '<path d="M' + (x - 34) + ',' + (y - 58) + ' L' + (x - 24) + ',' + (y - 14) + ' H' + (x + 26) + ' V' + (y - 46) + ' H' + (x - 31) + '" fill="' + (ghost ? 'none' : '#bfdbfe') + '" stroke="' + c + '" stroke-width="3" stroke-linejoin="round"' + d + '/><circle cx="' + (x - 16) + '" cy="' + (y - 7) + '" r="6" fill="' + (ghost ? 'none' : LINE) + '" stroke="' + c + '" stroke-width="2"/><circle cx="' + (x + 18) + '" cy="' + (y - 7) + '" r="6" fill="' + (ghost ? 'none' : LINE) + '" stroke="' + c + '" stroke-width="2"/>';
  }
  function force(x1, y1, x2, y2) { return arrow(x1, y1, x2, y2, RED, 6).replace('<path', '<path class="force"'); }
  function dash(x1, y1, x2, y2, cls) { return '<line class="' + (cls || 'way') + '" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (cls === 'along' ? GREEN : BLUE) + '" stroke-width="' + (cls === 'along' ? 8 : 4) + '"' + (cls === 'along' ? '' : ' stroke-dasharray="8 6"') + '/>'; }
  function clock(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="24" fill="#ffffff" stroke="' + LINE + '" stroke-width="4"/><path d="M' + x + ',' + (y - 16) + ' V' + y + ' H' + (x + 11) + '" fill="none" stroke="' + LINE + '" stroke-width="4" stroke-linecap="round"/>'; }
  function pusher(x, y) { return '<circle cx="' + x + '" cy="' + (y - 78) + '" r="10" fill="#fed7aa" stroke="' + LINE + '" stroke-width="3"/><path d="M' + (x - 2) + ',' + (y - 67) + ' L' + (x - 10) + ',' + (y - 34) + ' L' + (x - 2) + ',' + y + ' M' + (x - 10) + ',' + (y - 34) + ' L' + (x - 28) + ',' + y + ' M' + (x - 4) + ',' + (y - 60) + ' L' + (x + 24) + ',' + (y - 58) + '" fill="none" stroke="' + LINE + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'; }

  function figHook() {
    return card(ground(214) + '<circle cx="150" cy="104" r="15" fill="#fed7aa" stroke="' + LINE + '" stroke-width="4"/><path d="M150,120 V168 M126,214 L134,190 L150,168 L166,190 L174,214 M106,52 L120,90 L150,126 L180,90 L194,52" fill="none" stroke="' + LINE + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M46,50 H254" stroke="#64748b" stroke-width="6"/><rect x="36" y="16" width="16" height="68" rx="4" fill="#475569"/><rect x="58" y="26" width="10" height="48" rx="3" fill="#94a3b8"/><rect x="248" y="16" width="16" height="68" rx="4" fill="#475569"/><rect x="232" y="26" width="10" height="48" rx="3" fill="#94a3b8"/>' +
      clock(330, 92) + lab(330, 152, '10 giây', '10 seconds', INK), 230);
  }
  function figPush() {
    return card(ground(150) + cart(120, 150, true) + pusher(226, 150) + cart(286, 150) + force(318, 118, 374, 118) + lab(330, 64, 'Lực đẩy', 'Push', RED) + dash(120, 170, 286, 170) + lab(203, 200, 'Xe chạy tới', 'The cart moves', BLUE), 232);
  }
  function figWork() {   // 80 px a metre
    return card(ground(130) + cart(90, 130, true) + cart(250, 130) + force(284, 98, 362, 98) + same(326, 70, 'F = 50 N', RED) + dash(90, 150, 250, 150, 'along') + same(170, 186, 's = 2 m', GREEN) + same(200, 226, 'A = F · s = 50 · 2 = 100 J', INK), 244);
  }
  function figZero() {
    return card(ground(170) + '<path d="M176,152 V120 H214 V92 H256 V152 Z" fill="#fb923c" stroke="#9a3412" stroke-width="3"/><path d="M168,162 V60 M168,110 H112" stroke="' + LINE + '" stroke-width="5" fill="none"/><circle cx="192" cy="158" r="11" fill="' + LINE + '"/><circle cx="240" cy="158" r="11" fill="' + LINE + '"/>' + crate(138, 108) +
      force(138, 68, 138, 20) + lab(122, 40, 'Lực nâng', 'Lift force', RED, 'end', 22) + arrow(276, 122, 352, 122, BLUE) + lab(308, 74, 'Hướng đi', 'Motion', BLUE) + same(200, 208, 'A = 0', INK, 'middle', 25), 226);
  }
  function figPart() {   // 40 px a metre: 4 m across, 3 m up, 5 m along the path
    return card(ground(186) + crate(90, 186, true) + crate(250, 66) + dash(90, 186, 250, 66) + dash(250, 186, 250, 66, 'along') + same(150, 118, '5 m', BLUE, 'end') + same(266, 140, '3 m', GREEN, 'start') + force(296, 72, 296, 22) + same(314, 54, 'F', RED, 'start') + same(200, 226, 'A = F · 3', INK, 'middle', 25), 244);
  }
  function figRace() {   // one block = 100 J in each second
    function row(y, A, t, p, fill) {
      var s = same(16, y, A + ' J', INK, 'start') + same(116, y, t + ' s', INK, 'start');
      for (var i = 0; i < p / 100; i++) s += '<rect class="block" x="' + (178 + 48 * i) + '" y="' + (y - 24) + '" width="44" height="30" rx="4" fill="' + fill + '" stroke="' + LINE + '" stroke-width="2"/>';
      return s + same(388, y, p + ' W', GREEN, 'end');
    }
    return card(lab(202, 36, 'Mỗi giây làm được', 'Done each second', GREEN) + row(104, 600, 3, 200, '#86efac') + row(164, 900, 9, 100, '#86efac'), 192);
  }
  function figWatt() {   // 100 px a metre
    return card(ground(166) + '<circle class="ghost" cx="120" cy="148" r="15" fill="none" stroke="#94a3b8" stroke-width="3" stroke-dasharray="6 5"/><circle class="load" cx="120" cy="48" r="15" fill="#ef4444" stroke="#7f1d1d" stroke-width="3"/><path d="M120,33 V24" stroke="#166534" stroke-width="4"/>' + force(84, 74, 84, 28) + same(68, 60, '1 N', RED, 'end') + dash(154, 148, 154, 48, 'along') + same(168, 106, '1 m', GREEN, 'start') + clock(290, 70) + same(290, 130, '1 s') + same(200, 206, 'P = 1 J : 1 s = 1 W', INK, 'middle', 25), 224);
  }
  function figUnits() {
    return card(box(9, 10, 382, 118, '#eff6ff', BLUE) + '<path d="M34,58 C34,36 52,40 56,42 C60,40 78,36 78,58 C78,78 64,90 56,86 C48,90 34,78 34,58 Z" fill="#fca5a5" stroke="#b91c1c" stroke-width="3"/><path d="M56,42 V28" stroke="' + GREEN + '" stroke-width="4"/>' + lab(98, 42, '1 kJ = 1 000 J', '1 kJ = 1,000 J', BLUE, 'start') + lab(98, 95, '1 cal = 4,186 J', '1 cal = 4.186 J', BLUE, 'start') +
      box(9, 140, 382, 108, '#fef3c7', BROWN) + '<g transform="translate(52 192)"><rect x="-26" y="-6" width="34" height="28" rx="6" fill="#93c5fd" stroke="#1e3a8a" stroke-width="3"/><circle cx="16" cy="8" r="14" fill="#60a5fa" stroke="#1e3a8a" stroke-width="3"/><path d="M16,-6 V-28 M-28,28 H30" stroke="#1e3a8a" stroke-width="6"/></g>' + lab(98, 176, '1 kW = 1 000 W', '1 kW = 1,000 W', BROWN, 'start') + same(98, 232, '1 HP = 746 W', BROWN, 'start'), 260);
  }
  function figMap() {
    return card(box(14, 12, 168, 44, '#fee2e2', RED) + same(98, 42, 'F (N)', RED) + box(218, 12, 168, 44, '#dbeafe', BLUE) + same(302, 42, 's (m)', BLUE) + arrow(110, 60, 150, 88) + arrow(290, 60, 250, 88) +
      box(60, 94, 280, 50, '#dcfce7', GREEN) + same(200, 127, 'A = F · s (J)', GREEN, 'middle', 25) + arrow(200, 150, 200, 200) + same(222, 184, ': t', INK, 'start') + clock(310, 176) +
      box(60, 208, 280, 50, '#fef3c7', BROWN) + same(200, 241, 'P = A : t (W)', BROWN, 'middle', 25), 270);
  }
  function figShelf() {   // 80 px a metre
    return card(ground(196) + '<path d="M196,76 H330 M322,76 V196" stroke="' + BROWN + '" stroke-width="6" fill="none"/>' +
      '<path class="bag" d="M224,73 V42 Q224,30 236,30 H264 Q276,30 276,42 V73 Z" fill="#93c5fd" stroke="' + BLUE + '" stroke-width="3"/><path d="M240,30 V20 H260 V30" fill="none" stroke="' + BLUE + '" stroke-width="4"/>' +
      '<path class="ghost" d="M94,193 V162 Q94,150 106,150 H134 Q146,150 146,162 V193 Z" fill="none" stroke="#94a3b8" stroke-width="3" stroke-dasharray="6 5"/>' + same(120, 132, '40 N') + '<path d="M210,82 V192 M202,92 L210,82 L218,92 M202,182 L210,192 L218,182" fill="none" stroke="' + LINE + '" stroke-width="3"/>' + lab(228, 142, '1,5 m', '1.5 m', INK, 'start'), 212);
  }

  KL.registerLesson({
    id: 'p9-work-power',
    version: 2,
    minutes: 30,
    summary: q('Mệt nhoài mà vật lí vẫn bảo công bằng 0. Khi nào lực mới sinh công, và làm nhiều có chắc là mạnh hơn?', 'You are worn out, yet physics says the work is 0. When does a force do work, and does doing more mean having more power?'),
    terms: [
      { vi: 'công cơ học', en: 'mechanical work' },
      { vi: 'jun (J)', en: 'joule (J)' },
      { vi: 'công suất', en: 'power' },
      { vi: 'oát (W)', en: 'watt (W)' },
      { vi: 'mã lực (HP)', en: 'horsepower (HP)' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-17', title: { vi: 'Công và công suất', en: 'Work and power' }, url: 'https://www.youtube.com/watch?v=9C46Jk4DYUo' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Tính công, công suất', en: 'Computing work and power' }, url: 'https://www.youtube.com/watch?v=JiVxrDYL5KM' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Công suất trong đời sống', en: 'Power in daily life' }, url: 'https://www.youtube.com/watch?v=GK83XaGbLi0' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Công cơ học và công suất (tiếng Anh)', 'Mechanical work and power (English)'), url: search('physics mechanical work and power explained middle school') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Phân biệt công và công suất (tiếng Anh)', 'Work joules vs power watts (English)'), url: search('difference between work joules and power watts') }
    ],
    steps: {
      hook: {
        scenario: q('Một vận động viên đã nâng xong thanh tạ. Bây giờ người đó đứng im, giữ tạ trên đầu suốt 10 giây, tay run lên vì mỏi.', 'A weightlifter has finished lifting a barbell. Now they stand still and hold it overhead for 10 seconds, arms shaking with effort.'),
        figure: { svg: figHook(), alt: q('Vận động viên đứng im giữ thanh tạ trên đầu, đồng hồ bên cạnh chỉ 10 giây.', 'A weightlifter standing still with a barbell overhead, next to a clock marked 10 seconds.') },
        prompt: q('Trong 10 giây đó, tay có truyền thêm năng lượng cho thanh tạ không?', 'During those 10 seconds, do the arms give the barbell any more energy?'),
        options: [
          { text: q('Không truyền thêm chút nào', 'No, none at all') },
          { text: q('Có, vì tay phải gồng rất mạnh', 'Yes, because the arms push very hard') },
          { text: q('Có, giữ càng lâu càng nhiều', 'Yes, and more the longer they hold') }
        ],
        answer: 0,
        reveal: q('Không chút nào. Thanh tạ không lên cao hơn, cũng không chạy nhanh hơn, nên năng lượng của tạ giữ nguyên. Vật lí nói lực của tay lúc đó không sinh công. Người vẫn mỏi, vì cơ bắp gồng lên vẫn tốn năng lượng của cơ thể.',
          'None at all. The barbell gets no higher and no faster, so its energy stays the same. Physics says the arms do no work on it then. The lifter still gets tired, because tense muscles keep using the body’s own energy.')
      },
      explore: {
        intro: q('Có hai trò, mỗi trò sáu câu. Con nhìn hình rồi đoán, đoán xong hình mới hiện kết quả. Lần đoán đầu của mỗi câu mới được tính.', 'There are two games with six questions each. Look at the picture and guess; then the result appears. Only your first guess counts.'),
        widget: 'p9-work-power/lift-crate',
        tasks: [
          { id: 'p9wp-t1', auto: true, text: q('Trò “Công bao nhiêu”. Con đoán đúng ngay lần đầu ở 4 câu.', 'Game “How much work”. Get 4 questions right on the first guess.') },
          { id: 'p9wp-t2', auto: true, text: q('Trò “Ai công suất lớn”. Con đoán đúng ngay lần đầu ở 4 câu.', 'Game “Who has more power”. Get 4 questions right on the first guess.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Khi nào lực sinh công?', 'When does a force do work?'),
            items: [
              { svg: figPush(), alt: q('Một người đẩy xe hàng từ chỗ cũ (nét đứt) tới chỗ mới, lực đẩy hướng tới trước.', 'A person pushes a cart from its old place (dashed) to a new one; the push points forward.'),
                text: q('Con đẩy, xe đang đứng yên bắt đầu chạy. Năng lượng đã truyền từ con sang xe.', 'You push, and a cart at rest starts to move. Energy has passed from you to the cart.') },
              { svg: figWork(), alt: q('Lực 50 N đẩy xe đi 2 m theo hướng của lực, công là 100 J.', 'A 50 N force pushes a cart 2 m along its own direction; the work is 100 J.'),
                text: q('Phần năng lượng lực truyền đi gọi là công. Lực không đổi, vật đi theo hướng của lực thì A = F · s.', 'The energy a force passes on is called work. For a steady force, with motion along it, A = F · s.') },
              { svg: figZero(), alt: q('Xe nâng giữ thùng hàng và chạy ngang. Lực nâng hướng lên, hướng đi nằm ngang, công bằng 0.', 'A forklift holds a crate and drives sideways. The lift force points up, the motion is level, the work is 0.'),
                text: q('Lực vuông góc với hướng đi không đẩy vật tới, cũng không cản lại. Công của lực đó bằng 0.', 'A force at right angles to the motion neither pushes the object on nor holds it back. Its work is 0.') },
              { svg: figPart(), alt: q('Thùng hàng đi chéo 5 m, lên cao 3 m. Lực F hướng lên, công là F nhân 3.', 'A crate moves 5 m on a slant and gets 3 m higher. The force F points up; the work is F times 3.'),
                text: q('Vật đi chéo thì chỉ tính phần đi theo hướng của lực. Ở đây là 3 m, không phải 5 m.', 'On a slanted path, count only the part along the force: here 3 m, not 5 m.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('“Mệt nghĩa là đã sinh công.” Không hẳn. Con đẩy bức tường toát mồ hôi, nhưng tường đứng yên thì chẳng nhận năng lượng nào từ lực đẩy.', '“Being tired means you did work.” Not quite. Push a wall until you sweat: it stays put, so your push gives it no energy.') },
          {
            type: 'check',
            question: {
              id: 'p9wp-c1', type: 'mcq',
              prompt: q('Con đẩy xe siêu thị chạy thẳng trên sàn nằm ngang. Xe chịu lực đẩy hướng tới trước, trọng lực và lực đỡ của sàn. Những lực nào sinh công lên xe?', 'You push a shopping cart straight across a level floor. It feels your forward push, gravity and the support of the floor. Which of them do work on the cart?'),
              options: [
                { text: q('Chỉ có lực đẩy', 'Only the push'), correct: true, feedback: q('Xe đi ngang, hai lực còn lại đều thẳng đứng.', 'The cart moves level, and the other two forces are vertical.') },
                { text: q('Chỉ có trọng lực', 'Only gravity'), feedback: q('Con xem xe có đi xuống thấp hơn chút nào không.', 'Check whether the cart gets any lower.') },
                { text: q('Lực đẩy và trọng lực', 'The push and gravity'), feedback: q('Con so hướng của từng lực với hướng xe chạy.', 'Compare the direction of each force with the way the cart goes.') },
                { text: q('Cả ba lực', 'All three forces'), feedback: q('Có lực tác dụng thôi chưa đủ. Con xem vật có đi theo hướng của lực đó không.', 'A force alone is not enough. Check whether the object moves along that force.') }
              ],
              explain: q('Trọng lực kéo xuống, sàn đỡ lên, cả hai vuông góc với hướng xe chạy nên công bằng 0. Chỉ lực đẩy cùng hướng với xe.', 'Gravity pulls down and the floor pushes up, both at right angles to the motion, so their work is 0. Only the push points the way the cart goes.')
            }
          },
          {
            type: 'chain',
            title: q('Làm nhanh hay chậm?', 'How fast is the work done?'),
            items: [
              { svg: figRace(), alt: q('Máy trên làm 600 J trong 3 s, mỗi giây 200 J. Máy dưới làm 900 J trong 9 s, mỗi giây 100 J.', 'The top machine does 600 J in 3 s, 200 J each second. The bottom one does 900 J in 9 s, 100 J each second.'),
                text: q('Máy dưới làm nhiều công hơn nhưng lâu hơn. Muốn biết máy nào làm nhanh, con tính công trong mỗi giây.', 'The bottom machine does more work but takes longer. To see which is faster, find the work done each second.') },
              { svg: figWatt(), alt: q('Quả táo nặng 1 N được nâng lên 1 m trong 1 s, công suất 1 W.', 'An apple weighing 1 N is lifted 1 m in 1 s; the power is 1 W.'),
                text: q('Công trong mỗi giây gọi là công suất, P = A : t. Mỗi giây 1 J là 1 W.', 'Work done each second is called power, P = A : t. One joule each second is 1 W.') },
              { svg: figUnits(), alt: q('Công và năng lượng: 1 kJ = 1 000 J, 1 cal = 4,186 J. Công suất: 1 kW = 1 000 W, 1 HP = 746 W.', 'Work and energy: 1 kJ = 1,000 J, 1 cal = 4.186 J. Power: 1 kW = 1,000 W, 1 HP = 746 W.'),
                text: q('Jun đo công, oát đo công suất. Máy bơm, xe máy còn hay ghi mã lực, viết tắt là HP.', 'Joules measure work, watts measure power. Pumps and motorbikes are often marked in horsepower, HP.') }
            ]
          },
          { type: 'callout', kind: 'tip', text: q('Đèn, bếp có công suất điện. Số BTU/h trên điều hoà là công suất làm lạnh, không phải công suất điện. 1 BTU/h khoảng 0,293 W.', 'Lamps and hobs have electrical power. The BTU/h on an air conditioner is its cooling power, not its electrical power. 1 BTU/h is about 0.293 W.') },
          { type: 'callout', kind: 'myth', text: q('“Công suất lớn thì sinh nhiều công.” Chưa chắc. Máy mạnh chỉ chạy một giây có thể làm ít công hơn máy yếu chạy cả giờ.', '“More power means more work.” Not always. A strong machine running for one second may do less work than a weak one running for an hour.') },
          { type: 'callout', kind: 'model', text: q('Bài này coi lực không đổi và vật được nâng đều, nên lực nâng bằng trọng lượng. Vật 1 kg nặng khoảng 10 N.', 'Here forces stay the same and loads rise steadily, so the lifting force equals the weight. A mass of 1 kg weighs about 10 N.') }
        ]
      },
      summary: {
        figure: { svg: figMap(), alt: q('Lực F nhân với quãng đường s theo hướng của lực được công A; chia A cho thời gian t được công suất P.', 'Force F times the distance s along the force gives the work A; dividing A by the time t gives the power P.'),
          caption: q('Có công rồi, chia cho thời gian mới ra công suất.', 'Once you have the work, divide by the time to get the power.') },
        keyPoints: [
          { svg: figWork(), alt: q('Lực 50 N đẩy xe đi 2 m, công 100 J.', 'A 50 N force pushes a cart 2 m: 100 J of work.'), text: q('Công A = F · s, đo bằng jun (J).', 'Work A = F · s, measured in joules (J).') },
          { svg: figPart(), alt: q('Vật đi chéo 5 m, lên cao 3 m, chỉ tính 3 m.', 'The load moves 5 m on a slant, 3 m up; only 3 m count.'), text: q('Quãng đường s chỉ tính theo hướng của lực.', 'The distance s counts only along the force.') },
          { svg: figZero(), alt: q('Lực nâng vuông góc với hướng đi, công bằng 0.', 'The lift force is at right angles to the motion; the work is 0.'), text: q('Vật đứng yên hoặc đi vuông góc với lực thì A = 0.', 'If the object stays still or moves at right angles, A = 0.') },
          { svg: figWatt(), alt: q('Nâng quả táo 1 N lên 1 m trong 1 s, công suất 1 W.', 'Lifting a 1 N apple 1 m in 1 s: 1 W.'), text: q('Công suất P = A : t, đo bằng oát (W).', 'Power P = A : t, measured in watts (W).') }
        ],
        links: [{ lesson: 'p9-mechanical-energy', note: q('Ở bài Cơ năng con đã gặp động năng và thế năng. Sinh công lên vật là cách làm hai năng lượng đó tăng lên.', 'In the lesson on mechanical energy you met kinetic and potential energy. Doing work on an object is a way to raise them.') }]
      },
      practice: {
        questions: [
          {
            id: 'p9wp-p1', type: 'mcq', kind: 'explain',
            prompt: q('Con ném quả bóng. Sau khi rời tay, bóng bay thêm 10 m mới chạm đất. Trong 10 m đó, tay con có sinh công lên bóng không?', 'You throw a ball. After leaving your hand it flies 10 m before landing. Over those 10 m, does your hand do work on the ball?'),
            options: [
              { text: q('Không, vì tay không còn đẩy bóng', 'No, the hand no longer pushes it'), correct: true, feedback: q('Muốn sinh công thì phải có lực tác dụng lên bóng.', 'To do work, a force must act on the ball.') },
              { text: q('Không, vì bóng nhẹ nên không đáng kể', 'No, the ball is too light to matter'), feedback: q('Con thử thay bằng quả tạ nặng. Lí do này còn đúng không?', 'Try a heavy shot instead. Does this reason still hold?') },
              { text: q('Có, vì bóng bay được là nhờ tay ném', 'Yes, it flies because the hand threw it'), feedback: q('Tay đã truyền năng lượng lúc ném. Con xem lúc bóng đang bay, tay còn chạm bóng không.', 'The hand gave energy during the throw. In flight, is it still touching the ball?') },
              { text: q('Có, bằng lực ném nhân với 10 m', 'Yes, the throwing force times 10 m'), feedback: q('F và s phải ứng với cùng một đoạn đường. Con xem lực ném có mặt trên đoạn nào.', 'F and s must belong to the same stretch. On which stretch does the throwing force act?') }
            ],
            explain: q('Tay chỉ sinh công trong đoạn ngắn lúc còn đẩy bóng. Khi bóng bay, chỉ còn trọng lực và sức cản không khí tác dụng lên bóng.', 'The hand does work only over the short stretch while it pushes the ball. In flight, only gravity and air resistance act on it.')
          },
          {
            id: 'p9wp-p2', type: 'numeric', kind: 'compute',
            prompt: q('Bác bảo vệ đẩy cánh cổng sắt trượt ngang bằng lực 300 N, cùng hướng cổng chạy. Trong 10 giây, cổng trượt được 4 m. Lực đẩy sinh công bao nhiêu jun?', 'A guard slides a steel gate sideways with a 300 N push in the direction it moves. In 10 seconds the gate slides 4 m. How many joules of work does the push do?'),
            answer: 1200, unit: q('J', 'J'),
            wrongFeedback: q('Đề cho ba số nhưng công chỉ cần hai. Con xem lại công phụ thuộc những gì.', 'The question gives three numbers, but work needs only two. Check what work depends on.'),
            explain: q('Công của lực đẩy là 300 · 4 = 1 200 J. Thời gian chỉ cần khi tính công suất.', 'The push does 300 · 4 = 1,200 J of work. Time matters only for power.')
          },
          {
            id: 'p9wp-p3', type: 'mcq', kind: 'find-error',
            prompt: q('Máy bơm thứ nhất ghi 500 W, máy thứ hai ghi 1 HP. Nam nói: “500 lớn hơn 1 nên máy thứ nhất mạnh hơn.” Nam sai ở đâu?', 'One pump is marked 500 W, another 1 HP. Nam says, “500 is greater than 1, so the first pump is stronger.” What is his mistake?'),
            options: [
              { text: q('Nam so hai số chưa cùng đơn vị', 'He compares numbers in different units'), correct: true, feedback: q('Đổi về cùng một đơn vị thì mới so được.', 'They can be compared only in the same unit.') },
              { text: q('Nam chưa nhân với thời gian máy chạy', 'He did not multiply by the running time'), feedback: q('Nhân với thời gian thì ra công. Nam đang hỏi máy nào mạnh hơn.', 'That would give the work. Nam is asking which pump is stronger.') },
              { text: q('Nam quên rằng HP là đơn vị đo công', 'He forgot that HP is a unit of work'), feedback: q('Con xem lại HP nằm cùng nhóm với J hay với W.', 'Check whether HP belongs with J or with W.') },
              { text: q('Nam chưa đổi cả hai số ra jun', 'He did not change both numbers to joules'), feedback: q('Jun đo công. Con xem số ghi trên máy bơm đo đại lượng nào.', 'Joules measure work. Check which quantity the pump labels give.') }
            ],
            explain: q('1 HP = 746 W, lớn hơn 500 W. Vậy máy thứ hai mới mạnh hơn.', '1 HP = 746 W, which is more than 500 W. So the second pump is the stronger one.')
          },
          {
            id: 'p9wp-p4', type: 'numeric', kind: 'compute',
            prompt: q('Thang nâng ở nhà kho đưa đều một thùng hàng nặng 400 N lên cao 6 m, hết 8 giây. Lực nâng thùng có công suất bao nhiêu oát?', 'A warehouse hoist lifts a 400 N crate steadily by 6 m in 8 seconds. What is the power of the force lifting the crate, in watts?'),
            answer: 300, unit: q('W', 'W'),
            wrongFeedback: q('Bài này có hai bước. Con tìm công của lực nâng trước, rồi xem mỗi giây làm được bao nhiêu.', 'This takes two steps. Find the work of the lifting force first, then how much is done each second.'),
            explain: q('Công là 400 · 6 = 2 400 J. Công suất là 2 400 : 8 = 300 W.', 'The work is 400 · 6 = 2,400 J. The power is 2,400 : 8 = 300 W.')
          },
          {
            id: 'p9wp-p5', type: 'mcq', kind: 'what-if',
            prompt: q('Máy nâng đang đưa mỗi lượt một bao gạo lên kho. Nếu mỗi lượt đưa hai bao như thế, lên cùng độ cao, mà chỉ mất nửa thời gian cũ, công suất nâng gạo thay đổi thế nào?', 'A hoist takes one sack of rice up per trip. What if it took two such sacks to the same height in half the time? How would its lifting power change?'),
            options: [
              { text: q('Gấp 4 lần', '4 times as much'), correct: true, feedback: q('Công và thời gian cùng thay đổi, con đã tính cả hai.', 'Both the work and the time change, and you counted both.') },
              { text: q('Gấp đôi', 'Twice as much'), feedback: q('Con mới tính một thay đổi. Đề có hai thay đổi.', 'You counted one change. There are two in the question.') },
              { text: q('Vẫn như cũ', 'The same as before'), feedback: q('Hai thay đổi này không bù cho nhau. Con xét từng cái một.', 'The two changes do not cancel out. Take them one at a time.') },
              { text: q('Còn một nửa', 'Half as much'), feedback: q('Làm xong nhanh hơn thì công trong mỗi giây tăng hay giảm?', 'If it finishes sooner, does the work each second go up or down?') }
            ],
            explain: q('Hai bao thì công gấp đôi. Thời gian còn một nửa thì công mỗi giây lại gấp đôi nữa. Vậy công suất gấp 2 · 2 = 4 lần.', 'Two sacks double the work. Half the time doubles the work per second again. So the power is 2 · 2 = 4 times as much.')
          },
          {
            id: 'p9wp-p6', type: 'mcq', kind: 'connect',
            figure: { svg: figShelf(), alt: q('Cặp sách nặng 40 N được nâng từ sàn lên kệ cao 1,5 m.', 'A 40 N school bag is lifted from the floor to a shelf 1.5 m high.') },
            prompt: q('Con nâng đều chiếc cặp 40 N từ sàn lên kệ cao 1,5 m rồi đặt yên. So với lúc ở sàn, năng lượng của cặp thay đổi thế nào?', 'You lift a 40 N bag steadily from the floor onto a shelf 1.5 m high and leave it there. How has its energy changed since it was on the floor?'),
            options: [
              { text: q('Thêm 60 J, do tay con truyền sang', 'It has 60 J more, given by your hands'), correct: true, feedback: q('Công của lực nâng đã thành thế năng của cặp.', 'The work of the lift became potential energy of the bag.') },
              { text: q('Thêm 60 J, do cặp tự sinh ra', 'It has 60 J more, made by the bag itself'), feedback: q('Năng lượng không tự sinh ra. Con tìm xem cặp nhận từ đâu.', 'Energy is never made from nothing. Find where the bag got it.') },
              { text: q('Thêm 40 J, bằng trọng lượng của cặp', 'It has 40 J more, equal to its weight'), feedback: q('40 là số niutơn, không phải số jun. Con còn thiếu độ cao.', '40 is in newtons, not joules. The height is still missing.') },
              { text: q('Không đổi, vì cặp lại nằm yên', 'No change, because the bag is still again'), feedback: q('Nằm yên thì động năng bằng 0. Con xem thế năng có đổi không.', 'At rest the kinetic energy is 0. Check the potential energy.') }
            ],
            explain: q('Lực nâng sinh công 40 · 1,5 = 60 J. Cặp nằm yên trên kệ nên phần năng lượng này là thế năng.', 'The lifting force does 40 · 1.5 = 60 J of work. The bag rests on the shelf, so this energy is potential energy.')
          }
        ]
      },
      apply: {
        intro: q('Con dùng công và công suất để chọn máy, đo chính mình và phân xử một cuộc cãi nhau. Số liệu là giả sử.', 'Use work and power to choose a pump, measure yourself and settle an argument. The numbers are made up.'),
        questions: [
          {
            id: 'p9wp-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Nhà Lan cần đưa 1 000 lít nước, nặng 10 000 N, lên bể cao 12 m trong 10 phút. Coi như không hao phí. Máy nào nhỏ nhất mà vẫn kịp?', 'Lan’s family must raise 1,000 litres of water, weighing 10,000 N, to a tank 12 m up in 10 minutes. Ignore losses. Which is the smallest pump that makes it in time?'),
            options: [
              { text: q('Máy 250 W', 'The 250 W pump'), correct: true, feedback: q('Con đã đổi phút ra giây rồi mới chia.', 'You turned minutes into seconds before dividing.') },
              { text: q('Máy 125 W', 'The 125 W pump'), feedback: q('Con tính xem trong 10 phút máy này làm được bao nhiêu jun.', 'Work out how many joules this pump does in 10 minutes.') },
              { text: q('Máy 750 W', 'The 750 W pump'), feedback: q('Máy này kịp giờ. Con xem còn máy nào nhỏ hơn mà vẫn kịp không.', 'This one makes it. Is there a smaller one that still does?') },
              { text: q('Máy 12 000 W', 'The 12,000 W pump'), feedback: q('Oát là jun trên giây. Con xem lại đơn vị của thời gian.', 'A watt is a joule per second. Check the unit of the time.') }
            ],
            explain: q('Công cần làm là 10 000 · 12 = 120 000 J, trong 600 giây. Vậy cần ít nhất 200 W. Máy thật luôn có hao phí nên phải chọn máy lớn hơn mức này nhiều.', 'The work needed is 10,000 · 12 = 120,000 J in 600 seconds, so at least 200 W. Real pumps lose energy, so you would choose one well above this.')
          },
          {
            id: 'p9wp-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Con muốn biết công suất nâng cơ thể mình khi đi đều lên cầu thang. Con cần đo những gì?', 'You want to find your power in lifting your own body as you walk steadily up some stairs. What must you measure?'),
            options: [
              { text: q('Trọng lượng, độ cao cầu thang và thời gian', 'Your weight, the height of the stairs and the time'), correct: true, feedback: q('Ba số này đủ để tính công rồi chia cho thời gian.', 'These three give the work, then you divide by the time.') },
              { text: q('Trọng lượng, chiều dài dốc thang và thời gian', 'Your weight, the slanting length of the stairs and the time'), feedback: q('Lực nâng cơ thể hướng thẳng lên. Con xem chiều dài dốc có theo hướng đó không.', 'The force lifting you points straight up. Does the slanting length go that way?') },
              { text: q('Trọng lượng và độ cao cầu thang, không cần gì thêm', 'Your weight and the height of the stairs, nothing else'), feedback: q('Hai số này mới cho biết công. Đi nhanh hay chậm thì sao?', 'These two give only the work. What about going fast or slowly?') },
              { text: q('Số bậc thang và thời gian đi hết cầu thang', 'The number of steps and the time to climb them all'), feedback: q('Người nặng, người nhẹ leo cùng số bậc thì công có như nhau không?', 'Do a heavy and a light person do the same work on the same steps?') }
            ],
            explain: q('Ví dụ con nặng 450 N, lên cao 3 m trong 9 giây thì P = 450 · 3 : 9 = 150 W.', 'For example, if you weigh 450 N and go up 3 m in 9 seconds, P = 450 · 3 : 9 = 150 W.')
          },
          {
            id: 'p9wp-a3', type: 'mcq', kind: 'real-world',
            prompt: q('Lúc nghỉ, mỗi nhịp tim sinh công khoảng 1 J để đẩy máu đi. Con đếm được 36 nhịp trong 30 giây. Công suất đẩy máu của tim khoảng bao nhiêu?', 'At rest, each heartbeat does about 1 J of work pushing blood. You count 36 beats in 30 seconds. About how much power does the heart put into the blood?'),
            options: [
              { text: q('1,2 W', '1.2 W'), correct: true, feedback: q('Con đã tìm tổng công rồi chia cho số giây.', 'You found the total work and divided by the seconds.') },
              { text: q('36 W', '36 W'), feedback: q('36 J là công trong cả lần đếm. Con xem mỗi giây được bao nhiêu.', '36 J is the work for the whole count. How much is it each second?') },
              { text: q('0,83 W', '0.83 W'), feedback: q('Con xem lại công suất là công chia cho thời gian, hay ngược lại.', 'Is power work divided by time, or the other way round?') },
              { text: q('1 080 W', '1,080 W'), feedback: q('Số này lớn hơn cả một mã lực. Con xem lại phép tính với thời gian.', 'This is more than one horsepower. Check what you did with the time.') }
            ],
            explain: q('36 nhịp sinh công khoảng 36 J trong 30 giây, nên P = 36 : 30 = 1,2 W. Nhỏ thôi, nhưng tim làm việc suốt ngày đêm.', '36 beats do about 36 J in 30 seconds, so P = 36 : 30 = 1.2 W. It is small, but the heart works day and night.')
          },
          {
            id: 'p9wp-a4', type: 'open', kind: 'explain',
            prompt: q('An và Bình nặng bằng nhau, cùng leo từ tầng 1 lên tầng 3. An mất 20 giây, Bình mất 60 giây. Bình nói: “Tớ leo lâu hơn nên tớ sinh nhiều công hơn.” Con trả lời Bình thế nào?', 'An and Binh weigh the same and both climb from floor 1 to floor 3. An takes 20 seconds, Binh 60 seconds. Binh says, “I climbed longer, so I did more work.” What would you answer?'),
            points: [
              q('Cùng trọng lượng, cùng độ cao nên công nâng cơ thể A = F · s bằng nhau', 'Same weight and same height, so the work of lifting the body, A = F · s, is equal'),
              q('Thời gian không có trong công thức tính công', 'Time is not in the formula for work'),
              q('An leo nhanh gấp ba nên công suất P = A : t gấp ba', 'An climbs three times as fast, so the power P = A : t is three times as large')
            ],
            model: q('Hai bạn nặng bằng nhau và lên cùng độ cao, nên công nâng cơ thể bằng nhau. Leo lâu hay mau không làm công này thay đổi. Cái khác nhau là công suất. An chỉ mất một phần ba thời gian nên công suất gấp ba Bình.',
              'You both weigh the same and go up the same height, so the work of lifting your bodies is equal. Taking longer does not change that work. What differs is the power. An needs only a third of the time, so An’s power is three times Binh’s.'),
            explain: q('Công xét lực và quãng đường. Công suất xét thêm thời gian.', 'Work looks at force and distance. Power also looks at time.')
          }
        ],
        mission: q('Con đo công suất đi cầu thang của mình. Đo độ cao một bậc rồi nhân với số bậc, bấm giờ một lượt đi bình thường. Trọng lượng lấy số kg nhân 10. Con vịn tay vịn, không chạy, không vừa đi vừa nhìn đồng hồ, nhờ người nhà bấm giờ giúp.', 'Measure your power on the stairs. Measure the height of one step, multiply by the number of steps and time one normal walk up. For your weight, multiply your kg by 10. Hold the rail, do not run or watch the clock as you climb, and let someone at home do the timing.')
      },
      review: {
        cards: [
          { id: 'p9wp-r1', front: q('Công thức tính công cơ học khi lực cùng hướng dịch chuyển?', 'Formula for work when force is along motion?'), back: q('A = F · s (F tính bằng N, s tính bằng m, A tính bằng J).', 'A = F · s (F in N, s in m, A in J).') },
          { id: 'p9wp-r2', front: q('Khi nào lực tác dụng không thực hiện công cơ học?', 'When does a force do zero mechanical work?'), back: q('Khi vật đứng yên (s = 0) hoặc vật dịch chuyển vuông góc với phương của lực.', 'When the object does not move (s = 0) or moves perpendicular to the force.') },
          { id: 'p9wp-r3', front: q('Công suất là gì và tính bằng công thức nào?', 'What is power and its formula?'), back: q('Công suất là tốc độ thực hiện công: P = A / t (đơn vị oát, 1 W = 1 J/s).', 'Power is the rate of doing work: P = A / t (unit watt, 1 W = 1 J/s).') },
          { id: 'p9wp-r4', front: q('Quy đổi 1 kJ, 1 kW và 1 HP sang đơn vị chuẩn?', 'Convert 1 kJ, 1 kW, and 1 HP to SI units?'), back: q('1 kJ = 1 000 J; 1 kW = 1 000 W; 1 HP = 746 W.', '1 kJ = 1,000 J; 1 kW = 1,000 W; 1 HP = 746 W.') },
          { id: 'p9wp-r5', front: q('Bóng đèn ghi 50 W có ý nghĩa gì?', 'What does a 50 W rating on a bulb mean?'), back: q('Mỗi giây bóng đèn chuyển hoá 50 J điện năng thành quang năng và nhiệt năng.', 'Each second the bulb converts 50 J of electrical energy into light and heat.') },
          { id: 'p9wp-r6', front: q('Máy làm nhiều công hơn có luôn có công suất lớn hơn không?', 'Does doing more work always mean higher power?'), back: q('Không; cần chia công A cho thời gian t để biết tốc độ thực hiện công.', 'No; you must divide work A by time t to compare power.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
