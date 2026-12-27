/* Lesson: b8-blood-groups. Nhóm máu ABO và truyền khối hồng cầu (KHTN 8, Bài 33, phần nhóm máu và truyền máu).
 * Sources, read 2026-12-26:
 * - Vietnam Ministry of Health, Circular 26/2013/TT-BYT on blood transfusion (16/9/2013), read on https://caselaw.vn/van-ban-phap-luat/265626-thong-tu-26-2013-tt-byt-huong-dan-hoat-dong-truyen-mau-do-bo-truong-bo-y-te-ban-hanh :
 *   Art. 44 (red cells: O gets O; A gets A, O; B gets B, O; AB gets all four; Rh(D)-negative gets Rh(D)-negative), Art. 43 (ABO group by two methods;
 *   blood is issued only when the compatibility test shows no clumping and no haemolysis), Art. 45 (emergency without time for full testing: doctor's written consent,
 *   full tests afterwards), Art. 50 (ABO group of patient and bag tested again at the bedside).
 * - WHO, Safe Blood and Blood Products, Module 3, section 6.3: same red-cell rules; the plasma rules (AB plasma to anyone, O plasma to group O only); red-cell concentrates
 *   without plasma are preferable when the group is not the same; ABO-incompatible red cells can cause fatal haemolytic reactions.
 *   https://cdn.who.int/media/docs/default-source/blood-transfusion-safety/guidelines-and-principles-for-safe-blood-transfusion-practice-module-3-.pdf (search extract)
 * - NHS, Blood groups, https://www.nhs.uk/conditions/blood-groups/ : antigens and antibodies of the four groups, clumping test, test against donor cells.
 * - NHS Blood and Transplant: Blood Essentials v2.0 (June 2025), antibodies develop in early childhood, group-specific issue saves group O;
 *   INF437/5 (30 Jan 2025), give group O red cells while waiting for the group, antibodies against antigens outside ABO also destroy red cells (search extracts).
 * - NZ Blood Service, Transfusion Medicine Handbook, 3rd ed. (2016), 4.1-4.2: ABO-identical red cells first; shock and renal failure after a wrong match (search extract).
 * - Australian Red Cross Lifeblood, Component compatibility, https://www.lifeblood.com.au/health-professionals/products/component-compatibility :
 *   ABO-identical first; anti-D may develop after Rh(D)-positive cells (search extract).
 * - Personality: Nawata K., Shinrigaku Kenkyu 85 (2014) 148-156, PubMed 25016835, https://doi.org/10.4992/jjpsy.85.13016 : over 10,000 people in Japan and the US,
 *   blood group explained less than 0.3 % of the variance.
 * The imaginary antigen X (p2), the people and all stock numbers are made up. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1e3a8a', ORANGE = '#f59e0b', TEAL = '#2563eb', DARK = '#7f1d1d', LINE = '#475569';
  function q(vi, en) { return { vi: vi, en: en }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, anchor) { return lab(x, y, s, s, fill, anchor); }

  /* Antigen A = yellow triangle, B = blue ball, D = purple diamond, on the rim of a red cell. */
  function mark(x, y, k, s) {
    x = +x.toFixed(1); y = +y.toFixed(1);
    if (k === 'B') return '<circle class="ag" data-k="B" cx="' + x + '" cy="' + y + '" r="' + s * 0.85 + '" fill="' + TEAL + '" stroke="#ffffff" stroke-width="1.5"/>';
    var p = k === 'A' ? [[0, -s], [s, s * 0.8], [-s, s * 0.8]] : [[0, -s], [s, 0], [0, s], [-s, 0]];
    return '<polygon class="ag" data-k="' + k + '" points="' + p.map(function (v) { return (x + v[0]).toFixed(1) + ',' + (y + v[1]).toFixed(1); }).join(' ') + '" fill="' + (k === 'A' ? ORANGE : '#7c3aed') + '" stroke="' + INK + '" stroke-width="1.5"/>';
  }
  function cell(cx, cy, r, g) {
    var kinds = g === 'O' ? [] : g.split(''), n = kinds.length > 1 ? 8 : 6, s = '<g class="cell" data-g="' + g + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#ef4444" stroke="' + DARK + '" stroke-width="2.5"/><circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.42).toFixed(1) + '" fill="#f87171"/>';
    if (kinds.length) for (var i = 0; i < n; i++) { var a = i * 2 * Math.PI / n - Math.PI / 2; s += mark(cx + r * Math.cos(a), cy + r * Math.sin(a), kinds[i % kinds.length], Math.max(5, r * 0.27)); }
    return s + '</g>';
  }
  /* Antibody: a Y whose two tips fit one antigen (hollow triangle or hollow ball). */
  function anti(x, y, k, deg) {
    function tip(tx) { return k === 'B' ? '<circle cx="' + tx + '" cy="-15" r="5" fill="#ffffff" stroke="' + TEAL + '" stroke-width="3"/>' : '<polygon points="' + tx + ',-21 ' + (tx + 6) + ',-10 ' + (tx - 6) + ',-10" fill="#ffffff" stroke="#b45309" stroke-width="3"/>'; }
    return '<g class="anti" data-k="' + k + '" transform="translate(' + x + ' ' + y + ') rotate(' + (deg || 0) + ')"><path d="M0,16 V0 L-10,-10 M0,0 L10,-10" fill="none" stroke="' + (k === 'B' ? TEAL : '#b45309') + '" stroke-width="4" stroke-linecap="round"/>' + tip(-11) + tip(11) + '</g>';
  }
  var CLUMP = [[0, 0], [-41, -8], [40, -14], [-23, 36], [24, 35], [-2, -42]];
  function clump(cx, cy, g, k) { return CLUMP.map(function (p) { return cell(cx + p[0], cy + p[1], 15, g); }).join('') + anti(cx - 23, cy - 24, k, 315) + anti(cx + 22, cy - 26, k, 45) + anti(cx + 1, cy + 28, k, 0); }
  /* A drop of blood seen from above: even, or full of clumps. */
  function drop(cx, cy, r, clumped) {
    var s = '<g class="drop" data-s="' + (clumped ? 'clump' : 'smooth') + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + (clumped ? '#fee2e2' : '#f87171') + '" stroke="' + DARK + '" stroke-width="2.5"/>', i, a;
    if (clumped) [[-0.4, -0.35], [0.38, -0.42], [0.45, 0.3], [-0.3, 0.45], [0.02, -0.02]].forEach(function (p) {
      for (i = 0; i < 5; i++) { a = i * 1.26 + p[0]; s += '<circle cx="' + (cx + r * p[0] + r * 0.11 * Math.cos(a)).toFixed(1) + '" cy="' + (cy + r * p[1] + r * 0.11 * Math.sin(a)).toFixed(1) + '" r="' + (r * 0.12).toFixed(1) + '" fill="#991b1b"/>'; }
    });
    return s + '</g>';
  }
  function bag(x, y, g) {
    return '<path d="M' + (x + 32) + ',' + y + ' v-10 h20 v10 M' + (x + 42) + ',' + (y + 104) + ' v16" fill="none" stroke="' + LINE + '" stroke-width="4"/><rect class="bag" data-g="' + g + '" x="' + x + '" y="' + y + '" width="84" height="104" rx="14" fill="#b91c1c" stroke="' + DARK + '" stroke-width="3"/><rect x="' + (x + 13) + '" y="' + (y + 30) + '" width="58" height="42" rx="6" fill="#ffffff"/>' + same(x + 42, y + 59, g);
  }
  function person(x, y, g) {   // lying in bed, group on the card at the foot of the bed
    return '<path d="M' + x + ',' + (y - 24) + ' V' + (y + 74) + ' M' + (x + 156) + ',' + (y + 10) + ' V' + (y + 74) + '" stroke="' + LINE + '" stroke-width="7" stroke-linecap="round"/><rect x="' + x + '" y="' + (y + 26) + '" width="156" height="24" rx="6" fill="#e2e8f0" stroke="' + LINE + '" stroke-width="2.5"/><circle cx="' + (x + 32) + '" cy="' + (y + 6) + '" r="19" fill="#fcd9b6" stroke="' + INK + '" stroke-width="2.5"/><path d="M' + (x + 14) + ',' + y + ' q18,-32 36,0 z" fill="#1f2937"/><path d="M' + (x + 24) + ',' + (y + 8) + ' h5 M' + (x + 36) + ',' + (y + 8) + ' h5" stroke="' + INK + '" stroke-width="3"/>' +
      '<rect x="' + (x + 56) + '" y="' + (y - 12) + '" width="94" height="44" rx="12" fill="#93c5fd" stroke="' + BLUE + '" stroke-width="2.5"/>' + (g ? same(x + 103, y + 18, g) : '');
  }
  function yes(x, y) { return '<path class="yes" d="M' + (x - 11) + ',' + y + ' l8,9 l15,-19" fill="none" stroke="' + GREEN + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function no(x, y) { return '<path class="no" d="M' + (x - 10) + ',' + (y - 10) + ' l20,20 M' + (x + 10) + ',' + (y - 10) + ' l-20,20" fill="none" stroke="' + RED + '" stroke-width="6" stroke-linecap="round"/>'; }

  var figHook = card(bag(46, 34, 'AB') + S.arrow(142, 92, 198, 92) + '<circle cx="170" cy="56" r="19" fill="#ffffff" stroke="' + RED + '" stroke-width="3"/>' + same(170, 64, '?', RED) + person(216, 82, 'A') +
    lab(88, 190, 'chú Tám', 'Mr Tam') + lab(294, 190, 'anh Nam', 'Nam'), 226);

  var figAntigen = card(lab(200, 34, 'kháng nguyên', 'antigens') + cell(200, 136, 56, 'AB') + mark(56, 130, 'A', 17) + same(56, 176, 'A') + mark(344, 130, 'B', 17) + same(344, 176, 'B') +
    S.arrow(84, 130, 130, 130) + S.arrow(316, 130, 270, 130) + lab(200, 234, 'hồng cầu', 'red blood cell'), 270);

  var COLS = [['A', 56], ['B', 152], ['AB', 248], ['O', 344]], HAS = { A: 'B', B: 'A', AB: '', O: 'AB' };
  var figGroups = card(COLS.map(function (c) { return cell(c[1], 62, 30, c[0]) + same(c[1], 134, c[0]); }).join(''), 152);
  function tube(x, y, g) {
    var k = HAS[g].split('');
    return '<rect class="plasma" data-g="' + g + '" x="' + (x - 38) + '" y="' + y + '" width="76" height="92" rx="14" fill="#fef9c3" stroke="#a16207" stroke-width="2.5"/>' + (k.length && k[0] ? anti(x - 14, y + 31, k[0], 0) + anti(x + 14, y + 68, k[k.length - 1], 0) : '');
  }
  var figPlasma = card(COLS.map(function (c) { return cell(c[1], 48, 24, c[0]) + tube(c[1], 92, c[0]) + same(c[1], 216, c[0]); }).join(''), 234);

  var figClump = card(cell(48, 56, 18, 'A') + cell(116, 48, 18, 'A') + cell(52, 142, 18, 'A') + cell(122, 146, 18, 'A') + anti(84, 80, 'A', 30) + anti(88, 122, 'A', 200) + anti(30, 100, 'A', 90) + S.arrow(158, 98, 214, 98) +
    clump(294, 100, 'A', 'A') + lab(88, 196, 'gặp anti-A', 'meets anti-A') + lab(294, 196, 'dính thành cụm', 'clumped', RED), 232);

  function burst(cx, cy) {
    return '<g class="burst"><path d="M' + (cx - 22) + ',' + (cy + 8) + ' q-4,-30 18,-32 M' + (cx + 10) + ',' + (cy - 22) + ' q18,8 12,30 M' + (cx - 14) + ',' + (cy + 20) + ' q14,8 26,-2" fill="none" stroke="' + DARK + '" stroke-width="4" stroke-linecap="round"/>' +
      [[-4, -2], [6, 6], [32, -14], [30, 18], [-32, -12], [-30, 22], [4, -32], [2, 34]].map(function (p) { return '<circle cx="' + (cx + p[0]) + '" cy="' + (cy + p[1]) + '" r="4" fill="#ef4444"/>'; }).join('') + '</g>';
  }
  var figHarm = card('<rect x="-20" y="24" width="440" height="128" fill="#fee2e2"/><path d="M0,24 H400 M0,152 H400" stroke="#be123c" stroke-width="8"/>' + cell(60, 62, 18, 'B') + burst(138, 98) + cell(212, 116, 18, 'B') + burst(284, 82) + cell(354, 114, 18, 'B') +
    lab(200, 188, 'hồng cầu lạ bị vỡ', 'foreign red cells burst', RED), 224);

  function plate(sA, sB, words) {
    return '<rect x="16" y="14" width="368" height="' + (words ? 206 : 168) + '" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2.5"/>' + same(110, 44, 'anti-A') + same(290, 44, 'anti-B') + drop(110, 112, 48, sA) + drop(290, 112, 48, sB) +
      (words ? [[110, sA], [290, sB]].map(function (p) { return p[1] ? lab(p[0], 186, 'dính cụm', 'clumps', RED) : lab(p[0], 186, 'không dính', 'no clumps', GREEN); }).join('') : '');
  }
  var figTest = card(plate(true, false, true), 236);

  var figRule = card(lab(200, 30, 'huyết tương nhóm B', 'group B plasma') + '<rect class="plasma" data-g="B" x="100" y="64" width="200" height="54" rx="14" fill="#fef9c3" stroke="#a16207" stroke-width="2.5"/>' + anti(140, 94, 'A') + anti(200, 94, 'A') + anti(260, 94, 'A') +
    [['B', 70, yes], ['O', 200, yes], ['A', 330, no]].map(function (c) { return S.arrow(c[1], 156, c[1], 130) + cell(c[1], 192, 25, c[0]) + same(c[1], 252, c[0]) + c[2](c[1], 278); }).join(''), 300);

  function small(x, y, g, on) { return (on ? '<rect class="pick" x="' + (x - 9) + '" y="' + (y - 9) + '" width="82" height="98" rx="12" fill="none" stroke="' + GREEN + '" stroke-width="5"/>' : '') + '<rect class="bag" data-g="' + g + '" x="' + x + '" y="' + y + '" width="64" height="80" rx="12" fill="#b91c1c" stroke="' + DARK + '" stroke-width="3"/><rect x="' + (x + 7) + '" y="' + (y + 22) + '" width="50" height="38" rx="6" fill="#ffffff"/>' + same(x + 32, y + 49, g); }
  var figSame = card('<rect x="14" y="14" width="372" height="134" rx="12" fill="#e0f2fe" stroke="' + LINE + '" stroke-width="3"/><path d="M14,130 H386" stroke="' + LINE + '" stroke-width="5"/>' + small(34, 42, 'A') + small(124, 42, 'B', true) + small(212, 42, 'AB') + small(302, 42, 'O') +
    S.arrow(156, 160, 156, 188) + person(118, 218, 'B'), 304);

  var figCross = card(small(44, 24, 'B') + lab(76, 138, 'hồng cầu', 'red cells') + '<rect x="290" y="24" width="48" height="80" rx="14" fill="#fef9c3" stroke="#a16207" stroke-width="3"/>' + anti(314, 66, 'A') + lab(314, 138, 'huyết tương', 'plasma') +
    S.arrow(120, 70, 146, 84) + S.arrow(276, 70, 236, 86) + drop(190, 104, 38, false) + lab(200, 196, 'phải không dính', 'must not clump', GREEN), 230);

  function rhCell(cx, on) { var s = cell(cx, 72, 36, 'O').replace('data-g="O"', 'data-g="' + (on ? 'D' : 'none') + '"'); if (on) for (var i = 0; i < 5; i++) { var a = i * 2 * Math.PI / 5 - Math.PI / 2; s += mark(cx + 36 * Math.cos(a), 72 + 36 * Math.sin(a), 'D', 10); } return s; }
  var figRh = card(rhCell(110, true) + rhCell(290, false) + lab(110, 150, 'có D', 'has D') + lab(290, 150, 'không có D', 'no D') + same(110, 204, 'Rh+') + same(290, 204, 'Rh−'), 222);

  var figSummary = card(lab(200, 32, 'hồng cầu', 'red cells') + COLS.map(function (c) { return cell(c[1], 96, 26, c[0]) + tube(c[1], 138, c[0]) + same(c[1], 262, c[0]); }).join('') + lab(200, 296, 'huyết tương', 'plasma'), 332);

  /* p4: the two drops of the test; p5: two tests of one patient. */
  /* practice 3: a plasma bag of unknown group meets the group A patient's red cells */
  var figP3 = card('<rect x="54" y="26" width="64" height="88" rx="12" fill="#fef9c3" stroke="#a16207" stroke-width="3"/>' + same(86, 80, '?', RED) + S.arrow(142, 70, 206, 70) + cell(256, 70, 22, 'A') + cell(326, 70, 22, 'A') +
    lab(86, 150, 'huyết tương', 'plasma') + lab(291, 150, 'người bệnh A', 'group A patient'), 188);
  var figP4 = card(plate(false, true, true), 236);
  var figP5 = card(lab(200, 30, 'hồng cầu người bệnh', 'patient red cells') + drop(110, 104, 36, true) + drop(290, 104, 36, false) + same(110, 168, 'anti-A') + same(290, 168, 'anti-B') + '<path d="M20,186 H380" stroke="#94a3b8" stroke-width="2.5"/>' +
    lab(200, 216, 'huyết tương người bệnh', 'patient plasma') + drop(110, 290, 36, false) + drop(290, 290, 36, false) + lab(110, 354, 'hồng cầu A', 'A cells') + lab(290, 354, 'hồng cầu B', 'B cells'), 390);

  KL.registerLesson({
    id: 'b8-blood-groups',
    version: 1,
    minutes: 30,
    summary: q(
      'Vì sao truyền nhầm nhóm máu làm hồng cầu dính cụm? Con tự suy ra ai nhận được hồng cầu của ai.',
      'Why does the wrong blood group make red cells clump? Work out for yourself who can receive whose red cells.'
    ),
    terms: [
      q('nhóm máu', 'blood group'),
      q('kháng nguyên', 'antigen'),
      q('kháng thể', 'antibody'),
      q('huyết tương', 'plasma'),
      q('kết dính hồng cầu', 'clumping of red cells'),
      q('truyền máu', 'blood transfusion'),
      q('thử chéo', 'cross-match')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Bệnh viện ĐKQT Vinmec', verified: '2026-12-26', title: q('Sẽ ra sao nếu truyền nhầm nhóm máu?', 'What happens if the wrong blood group is given? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=liwB_WxnH7o' },
      { kind: 'video', lang: 'vi', source: 'Dương Trần Văn', verified: '2026-12-26', title: q('Nhóm máu và truyền máu, KHTN 8', 'Blood groups and transfusion, Science 8 (Vietnamese)'), url: 'https://www.youtube.com/watch?v=oizzajMU9pQ' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-26', title: q('Vì sao nhóm máu lại quan trọng? (tiếng Anh)', 'Why do blood types matter?'), url: 'https://www.youtube.com/watch?v=xfZhb6lmxjk' }
    ],
    steps: {
      hook: {
        scenario: q('Anh Nam nhóm máu A, sắp mổ và cần truyền hồng cầu. Chú Tám hàng xóm nhóm máu AB xin hiến cho anh. Chú nói trong máu mình cũng có A.', 'Nam has blood group A. He is about to have an operation and needs red blood cells. His neighbour, Mr Tam, is group AB and offers his blood. He says his blood has A in it too.'),
        prompt: q('Con đoán xem anh Nam có nhận được hồng cầu của chú Tám không?', 'What do you think: can Nam receive red cells from Mr Tam?'),
        figure: { svg: figHook, alt: q('Túi máu ghi AB của chú Tám, mũi tên có dấu hỏi chỉ sang anh Nam nhóm A đang nằm trên giường.', 'A bag marked AB from Mr Tam; an arrow with a question mark points to Nam, group A, lying in bed.') },
        options: [
          { text: q('Được, vì hai người đều có A', 'Yes, because both have A') },
          { text: q('Không được, dù cùng có A', 'No, even though both have A') },
          { text: q('Được, nếu chỉ truyền một ít', 'Yes, if only a little is given') }
        ],
        answer: 1,
        reveal: q('Không được. Hồng cầu của chú Tám có A nhưng có thêm B. Trong máu anh Nam có sẵn những phân tử bám vào B. Hồng cầu của chú sẽ bị dính thành cụm rồi vỡ. Chỉ một lượng nhỏ cũng có thể gây chết người. Có chung một chữ cái chưa đủ để cho nhau máu.', 'No. Mr Tam’s red cells have A, but they also have B. Nam’s blood already holds molecules that stick to B. The new red cells would clump together and burst. Even a small amount can kill. Sharing one letter is not enough to share blood.')
      },

      explore: {
        intro: q('Hồng cầu có thể mang kháng nguyên A (tam giác vàng), kháng nguyên B (chấm xanh), cả hai hoặc không có. Kháng thể anti-A chỉ bám vào A, anti-B chỉ bám vào B. Bị bám thì hồng cầu dính thành cụm. Con nhìn hình rồi đoán. Mỗi ca chỉ tính lần đoán đầu.', 'Red cells may carry antigen A (yellow triangles), antigen B (blue balls), both or neither. The antibody anti-A sticks only to A, and anti-B only to B. Red cells that are stuck this way form clumps. Look at the picture, then guess. Only the first guess of each case counts.'),
        widget: 'b8-blood-groups/clump-test',
        tasks: [
          { id: 'b8bg-t1', auto: true, text: q('Mở Thử nhóm máu. Đoán đúng ngay lần đầu ở 3 mẫu máu.', 'Open Test the group. Get 3 blood samples right on the first guess.') },
          { id: 'b8bg-t2', auto: true, text: q('Mở Truyền hồng cầu. Đoán đúng ngay lần đầu ở 4 ca.', 'Open Give red cells. Get 4 cases right on the first guess.') },
          { id: 'b8bg-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: muốn biết có dính hay không, con phải nhìn thứ gì của người cho và thứ gì của người nhận?', 'Answer for yourself, then tick: to know whether cells clump, what must you look at in the donor, and what in the patient?') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Nhóm máu từ đâu mà có', 'Where blood groups come from'),
            items: [
              { svg: figAntigen, alt: q('Một hồng cầu to, trên vành có tam giác vàng là A và chấm xanh là B.', 'A large red cell; yellow triangles on its rim are A, blue balls are B.'),
                text: q('Mặt hồng cầu có những phân tử giống như nhãn dán, gọi là **kháng nguyên**. Hệ ABO xét loại A và loại B.', 'Red cells carry molecules like labels, called **antigens**. The ABO system looks at two of them, A and B.') },
              { svg: figGroups, alt: q('Bốn hồng cầu: nhóm A có tam giác, nhóm B có chấm, nhóm AB có cả hai, nhóm O trơn.', 'Four red cells: A has triangles, B has balls, AB has both, O is bare.'),
                text: q('Hồng cầu có A là nhóm A, có B là nhóm B. Có cả hai là nhóm AB, không có gì là nhóm O.', 'Cells with A are group A, cells with B are group B. Both make group AB, and neither makes group O.') },
              { svg: figPlasma, alt: q('Dưới mỗi hồng cầu là huyết tương: nhóm A có anti-B, nhóm B có anti-A, nhóm AB không có, nhóm O có cả hai.', 'Below each cell is the plasma: A holds anti-B, B holds anti-A, AB holds none, O holds both.'),
                text: q('Từ nhỏ, huyết tương đã có **kháng thể** chống loại mà hồng cầu mình thiếu. Nhóm O có hai loại, nhóm AB không có.', 'From early childhood, plasma holds **antibodies** against whichever of A and B our own cells lack. O has both, AB has none.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('“Nhóm máu quyết định tính cách.” Một nghiên cứu trên hơn 10 000 người ở Nhật và Mỹ không thấy mối liên hệ nào đáng kể.', '“Your blood group decides your character.” A study of more than 10,000 people in Japan and the US found no meaningful link.') },
          { type: 'check', question:
            {
              id: 'b8bg-c1', type: 'mcq', kind: 'explain',
              prompt: q('Giả sử huyết tương của một người nhóm AB bỗng có anti-A. Điều gì dễ xảy ra với người đó?', 'Suppose the plasma of a group AB person suddenly held anti-A. What would probably happen to that person?'),
              options: [
                { text: q('Không sao, vì kháng thể chỉ bám vào hồng cầu lạ', 'Nothing, as antibodies stick only to foreign cells'),
                  feedback: q('Kháng thể không biết hồng cầu là của ai. Con xem đầu của anti-A khớp với cái gì.', 'An antibody cannot tell whose cell it is. Look at what the tips of anti-A fit.') },
                { text: q('Người đó đổi sang nhóm B vì anti-A xoá mất A', 'The group changes to B, as anti-A wipes out A'),
                  feedback: q('Kháng thể bám vào kháng nguyên chứ không gỡ kháng nguyên đi.', 'An antibody sticks to the antigen; it does not take it off.') },
                { text: q('Chính hồng cầu của người đó bị dính thành cụm', 'That person’s own red cells would clump'), correct: true,
                  feedback: q('Hồng cầu nhóm AB mang A nên anti-A bám được ngay.', 'Group AB cells carry A, so anti-A can stick to them at once.') },
                { text: q('Chỉ có hại khi người đó đem máu cho người khác', 'It does harm only if they give blood to others'),
                  feedback: q('Con xem trong mạch máu của chính người đó đã có đủ cả hai thứ để dính chưa.', 'Check whether both things needed for clumping are already in their own vessels.') }
              ],
              explain: q('Hồng cầu nhóm AB mang cả A lẫn B, nên có kháng thể nào trong hai loại cũng tự hại mình. Bởi vậy người nhóm AB không có sẵn loại nào.', 'Group AB cells carry both A and B, so either antibody would harm the person’s own cells. That is why AB people naturally have neither.')
            } },
          {
            type: 'chain',
            title: q('Vì sao truyền nhầm lại nguy hiểm', 'Why a wrong match is dangerous'),
            items: [
              { svg: figClump, alt: q('Bên trái, các hồng cầu mang A rời nhau và ba kháng thể anti-A. Bên phải, chúng dính thành một cụm.', 'Left: separate cells with A and three anti-A antibodies. Right: the cells are stuck in one clump.'),
                text: q('Một kháng thể có nhiều đầu bám. Mỗi đầu giữ một hồng cầu, nên nhiều hồng cầu bị kéo dính vào nhau.', 'One antibody has several tips. Each tip holds a red cell, so many cells are pulled together.') },
              { svg: figHarm, alt: q('Trong mạch máu người nhóm B, hồng cầu mang B còn nguyên, hai hồng cầu lạ vỡ ra thành mảnh.', 'In the vessel of a group B person, cells with B are whole; two foreign cells have burst into bits.'),
                text: q('Trong mạch máu, hồng cầu lạ bị bám sẽ vỡ hàng loạt. Người bệnh có thể sốc, suy thận, thậm chí tử vong.', 'Inside the vessels, the foreign cells burst in large numbers. The patient may go into shock, lose kidney function or die.') },
              { svg: figTest, alt: q('Thẻ thử máu: giọt có anti-A dính cụm, giọt có anti-B không dính.', 'A test card: the drop with anti-A has clumps, the drop with anti-B does not.'),
                text: q('Ở phòng xét nghiệm, dính cụm lại có ích. Giọt máu gặp anti-A mà dính thì hồng cầu có A. Với anti-B cũng vậy.', 'In the laboratory clumping is useful. If blood clumps with anti-A, its cells carry A. The same goes for anti-B.') }
            ]
          },
          { type: 'callout', kind: 'warning', text: q('Con không tự chích máu hay thử nhóm máu ở nhà, không chạm vào máu người khác vì máu có thể mang mầm bệnh. Muốn thử thì tới cơ sở y tế.', 'Never prick yourself or test blood at home. Do not touch other people’s blood; it may carry germs. For a test, go to a clinic.') },
          {
            type: 'chain',
            title: q('Bệnh viện chọn máu thế nào', 'How a hospital chooses blood'),
            items: [
              { svg: figRule, alt: q('Huyết tương nhóm B có anti-A. Hồng cầu B và O hợp, hồng cầu A không hợp.', 'Group B plasma holds anti-A. B and O cells fit, A cells do not.'),
                text: q('Khi truyền hồng cầu, con chỉ cần hỏi: kháng thể của **người nhận** có gặp đúng kháng nguyên trên hồng cầu **người cho** không?', 'For red cells, ask one question: will the **patient’s** antibodies meet their matching antigen on the **donor’s** cells?') },
              { svg: figSame, alt: q('Tủ máu có túi A, B, AB, O. Túi B được khoanh và đưa cho người bệnh nhóm B.', 'A blood fridge with bags A, B, AB and O. Bag B is framed and goes to a group B patient.'),
                text: q('Bệnh viện chọn túi cùng nhóm trước. Túi O cần để dành cho người nhóm O, vì họ không nhận được nhóm khác.', 'Hospitals pick the same group first. O bags are kept for O patients, who can take nothing else.') },
              { svg: figRh, alt: q('Hai hồng cầu: một cái có hình thoi tím là D, ghi Rh cộng; một cái không có D, ghi Rh trừ.', 'Two red cells: one with purple diamonds, D, marked Rh plus; one without D, marked Rh minus.'),
                text: q('Có kháng nguyên D là Rh+, không có là Rh−. Người Rh− có thể tạo kháng thể chống D sau khi nhận máu Rh+.', 'Cells with antigen D are Rh+, cells without it are Rh−. Rh− people may make antibodies to D after receiving Rh+ blood.') },
              { svg: figCross, alt: q('Hồng cầu từ túi máu và huyết tương người bệnh cùng nhỏ vào một giọt, giọt không dính.', 'Red cells from the bag and the patient’s plasma are put in one drop; it does not clump.'),
                text: q('Trước khi truyền còn phải **thử chéo**: trộn hồng cầu của túi máu với huyết tương người bệnh xem có dính không.', 'Before giving blood there is also a **cross-match**: cells from the bag are mixed with the patient’s plasma to see if they clump.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('“Cùng nhóm A, B, O thì khỏi thử.” Hồng cầu còn nhiều kháng nguyên khác ngoài A, B, D. Thử chéo giúp tìm ra chỗ không hợp ấy.', '“Same ABO group, so no test is needed.” Red cells have many antigens besides A, B and D. A cross-match helps find such a mismatch.') },
          { type: 'callout', kind: 'model', text: q('Bài này nói về túi hồng cầu đã bỏ gần hết huyết tương. Hệ Rh thật phức tạp hơn nhiều. Truyền máu gì là do bác sĩ quyết định.', 'This lesson is about bags of red cells with most plasma removed. The real Rh system is far more complex. Doctors decide on transfusions.') },
          { type: 'check', question:
            {
              id: 'b8bg-c2', type: 'mcq', kind: 'explain',
              prompt: q('Thử máu một người, cả giọt anti-A lẫn giọt anti-B đều không dính. Sau đó mới biết lọ anti-B đã hỏng. Người này có thể thuộc nhóm nào?', 'In a blood test, neither the anti-A drop nor the anti-B drop clumps. Later the anti-B bottle turns out to be spoiled. Which group could this person be?'),
              options: [
                { text: q('Nhóm B hoặc nhóm O', 'Group B or group O'), correct: true,
                  feedback: q('Giọt anti-A còn tin được, giọt kia thì chưa nói lên điều gì.', 'The anti-A drop can be trusted; the other one tells us nothing yet.') },
                { text: q('Chắc chắn nhóm O', 'Certainly group O'),
                  feedback: q('Lọ đã hỏng thì hồng cầu có B cũng không dính. Con xem lại giọt thứ hai còn đáng tin không.', 'With a spoiled bottle, even cells with B would not clump. Can the second drop still be trusted?') },
                { text: q('Nhóm A hoặc nhóm AB', 'Group A or group AB'),
                  feedback: q('Hai nhóm này có kháng nguyên A. Con xem giọt anti-A đã cho thấy gì.', 'Both of these carry antigen A. Check what the anti-A drop showed.') },
                { text: q('Cả bốn nhóm đều có thể', 'Any of the four groups'),
                  feedback: q('Chỉ có một lọ bị hỏng. Lọ còn lại vẫn cho con một manh mối.', 'Only one bottle was spoiled. The other one still gives you a clue.') }
              ],
              explain: q('Giọt anti-A không dính nên hồng cầu không có A, loại được nhóm A và AB. Có B hay không thì phải thử lại bằng lọ anti-B mới.', 'The anti-A drop did not clump, so the cells have no A. That rules out A and AB. To learn about B, test again with a fresh bottle of anti-B.')
            } }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: q('Bốn cột A, B, AB, O. Hàng trên là hồng cầu với kháng nguyên, hàng dưới là huyết tương với kháng thể.', 'Four columns A, B, AB, O. The top row shows red cells with antigens, the bottom row plasma with antibodies.') },
        keyPoints: [
          { svg: figGroups, alt: q('Hồng cầu của bốn nhóm máu', 'Red cells of the four groups'), text: q('Kháng nguyên trên hồng cầu cho biết nhóm A, B, AB hay O.', 'Antigens on red cells decide the group: A, B, AB or O.') },
          { svg: figClump, alt: q('Anti-A kéo hồng cầu mang A dính thành cụm', 'Anti-A pulls cells with A into a clump'), text: q('Anti-A gặp A, anti-B gặp B thì hồng cầu dính cụm rồi vỡ.', 'When anti-A meets A, or anti-B meets B, red cells clump and burst.') },
          { svg: figRule, alt: q('Kháng thể của người nhận gặp hồng cầu của ba nhóm', 'The patient’s antibodies meet cells of three groups'), text: q('Truyền hồng cầu: so kháng thể người nhận với kháng nguyên người cho.', 'Giving red cells: compare patient antibodies with donor antigens.') },
          { svg: figCross, alt: q('Thử chéo trong một giọt', 'A cross-match in one drop'), text: q('Bệnh viện chọn túi cùng nhóm trước, rồi thử chéo với máu người bệnh.', 'Hospitals choose the same group first, then cross-match it with the patient.') }
        ],
        links: [
          { lesson: 'b8-circulation',
            note: q('Ở bài Máu và hệ tuần hoàn con đã biết máu gồm huyết tương và các tế bào máu. Kháng nguyên A, B nằm trên hồng cầu, còn kháng thể nằm trong huyết tương.', 'In Blood and the circulatory system you learned that blood is plasma plus blood cells. Antigens A and B sit on red cells, while the antibodies are in the plasma.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'b8bg-p1', type: 'numeric', kind: 'compute',
            prompt: q('Tủ lạnh còn các túi hồng cầu: 7 túi A, 5 túi B, 4 túi AB, 8 túi O. Chỉ xét hệ ABO, có bao nhiêu túi hợp với người bệnh nhóm B?', 'A fridge holds bags of red cells: 7 of A, 5 of B, 4 of AB and 8 of O. By ABO alone, how many bags fit a group B patient?'),
            answer: 13, tolerance: 0, unit: q('túi', 'bags'),
            commonErrors: [
              { value: 5, feedback: q('Con mới đếm túi cùng nhóm. Còn túi nào mà kháng thể của người bệnh không có gì để bám không?', 'You counted only the same group. Is there another kind of bag with nothing for the patient’s antibodies to stick to?') },
              { value: 9, feedback: q('Con tính cả túi AB. Hồng cầu AB ngoài B còn mang gì nữa?', 'You included the AB bags. What else do AB cells carry besides B?') },
              { value: 17, feedback: q('Con xem lại từng loại túi: trên hồng cầu có thứ mà anti-A bám vào không?', 'Check each kind of bag again: do its cells carry something anti-A sticks to?') },
              { value: 24, feedback: q('Con đã cộng tất cả các túi. Người nhóm B có một loại kháng thể, nên sẽ có túi phải bỏ ra.', 'You added every bag. A group B person has one kind of antibody, so some bags must be left out.') }
            ],
            hint: q('Con viết ra kháng thể của người bệnh trước, rồi gạch những túi có kháng nguyên khớp với kháng thể ấy.', 'First write down the patient’s antibody. Then cross out the bags whose antigens fit it.'),
            wrongFeedback: q('Con làm từng loại túi một. Túi nào có kháng nguyên bị kháng thể của người bệnh bám vào thì bỏ ra, còn lại thì cộng.', 'Take one kind of bag at a time. Leave out those whose antigen meets the patient’s antibody, then add up the rest.'),
            explain: q('Người nhóm B có anti-A nên bỏ túi A và túi AB. Còn 5 + 8 = 13 túi. Bệnh viện sẽ dùng 5 túi B trước.', 'A group B patient has anti-A, so the A and AB bags are out. That leaves 5 + 8 = 13 bags. The hospital would use the 5 B bags first.')
          },
          {
            id: 'b8bg-p2', type: 'mcq', kind: 'what-if',
            prompt: q('Giả sử ngoài A, B còn kháng nguyên X, và ai không có X thì huyết tương có sẵn anti-X. Túi hồng cầu mang A và X hợp với người nào?', 'Suppose there is also an antigen X, and anyone without X has anti-X in the plasma. Whom does a bag of cells carrying A and X fit?'),
            options: [
              { text: q('Người chỉ có A và B', 'Someone with only A and B'),
                feedback: q('Người này thiếu X. Vậy trong huyết tương có gì?', 'This person lacks X. So what is in the plasma?') },
              { text: q('Người chỉ có B và X', 'Someone with only B and X'),
                feedback: q('Người này không sợ X, nhưng con xem lại A.', 'X is no problem for this person, but check A again.') },
              { text: q('Người không có loại nào', 'Someone with none of them'),
                feedback: q('Hồng cầu trơn thì cho dễ. Còn khi nhận, huyết tương người này có những kháng thể nào?', 'Bare cells are easy to give. But when receiving, which antibodies does this plasma hold?') },
              { text: q('Người có đủ A, B và X', 'Someone with A, B and X'), correct: true,
                feedback: q('Có đủ ba loại thì huyết tương không có kháng thể chống loại nào.', 'With all three antigens, the plasma has no antibody against any of them.') }
            ],
            explain: q('Người nhận phải không có cả anti-A lẫn anti-X, tức là hồng cầu của họ mang cả A và X. Có thêm B cũng không sao, vì B nằm ở người nhận chứ không ở túi máu.', 'The patient must have neither anti-A nor anti-X, so their own cells must carry both A and X. Having B as well does no harm: that B is in the patient, not in the bag.')
          },
          {
            id: 'b8bg-p3', type: 'mcq', kind: 'connect',
            prompt: q('Con đã học máu gồm huyết tương và tế bào máu. Một người nhóm A chỉ cần truyền huyết tương, mà kho hết huyết tương nhóm A. Túi huyết tương nào hợp?', 'You know that blood is plasma plus blood cells. A group A patient needs only plasma, but group A plasma has run out. Which bag of plasma fits?'),
            figure: { svg: figP3, alt: q('Túi huyết tương chưa rõ nhóm, mũi tên chỉ sang hồng cầu mang A của người bệnh.', 'A plasma bag of unknown group, with an arrow to the patient’s red cells, which carry A.') },
            options: [
              { text: q('Huyết tương nhóm O', 'Group O plasma'),
                feedback: q('Nhóm O dễ cho hồng cầu. Nhưng túi này chứa huyết tương, con xem trong đó có kháng thể gì.', 'Group O is easy to give as red cells. But this bag holds plasma. Which antibodies are in it?') },
              { text: q('Huyết tương nhóm AB', 'Group AB plasma'), correct: true,
                feedback: q('Túi này không có anti-A để bám vào hồng cầu người bệnh.', 'This bag has no anti-A to stick to the patient’s red cells.') },
              { text: q('Huyết tương nhóm B', 'Group B plasma'),
                feedback: q('Con tìm xem kháng thể trong túi này có gặp được hồng cầu của người bệnh không.', 'Check whether the antibody in this bag would meet the patient’s red cells.') },
              { text: q('Nhóm nào cũng hợp', 'Any group will fit'),
                feedback: q('Không có hồng cầu lạ, nhưng trong huyết tương vẫn có thứ khác. Con nhớ lại đó là gì.', 'There are no foreign red cells, but plasma still holds something else. Recall what it is.') }
            ],
            explain: q('Truyền huyết tương thì câu hỏi đảo lại: kháng thể trong túi có gặp kháng nguyên của người bệnh không? Huyết tương B và O đều có anti-A, còn huyết tương AB không có anti-A, anti-B.', 'With plasma the question turns round: will the antibodies in the bag meet the patient’s antigens? B and O plasma both hold anti-A. AB plasma holds neither anti-A nor anti-B.')
          },
          {
            id: 'b8bg-p4', type: 'mcq', kind: 'find-error',
            figure: { svg: figP4, alt: q('Thẻ thử máu: giọt anti-A không dính, giọt anti-B dính cụm.', 'A test card: the anti-A drop has no clumps, the anti-B drop has clumps.') },
            prompt: q('An nhìn thẻ thử máu và viết: “Giọt anti-B dính, vậy người này có kháng thể anti-B, nên là nhóm A.” An sai ở đâu?', 'An looks at the test card and writes: "The anti-B drop clumps, so this person has the antibody anti-B, so the group is A." Where is the mistake?'),
            options: [
              { text: q('Anti-B ở đây là của lọ thử, không phải của người đó', 'The anti-B came from the test bottle, not from the person'), correct: true,
                feedback: q('Giọt thử cho biết trên hồng cầu có gì, không cho biết huyết tương có gì.', 'The drop shows what is on the red cells, not what is in the plasma.') },
              { text: q('Phải thấy cả hai giọt cùng dính thì mới được kết luận', 'Both drops must clump before anyone can draw a conclusion'),
                feedback: q('Giọt không dính cũng là một manh mối. Con nghĩ xem nó cho biết điều gì.', 'A drop without clumps is a clue too. Think about what it tells you.') },
              { text: q('Có anti-B trong huyết tương thì phải là nhóm B mới đúng', 'A person with anti-B in the plasma has to be group B'),
                feedback: q('Nếu vậy thì kháng thể sẽ bám vào hồng cầu của chính người đó.', 'Then the antibody would stick to that person’s own red cells.') },
              { text: q('Giọt không dính mới cho biết hồng cầu mang kháng nguyên', 'It is the drop without clumps that shows an antigen'),
                feedback: q('Con nhớ lại vì sao hồng cầu dính vào nhau, cần có những gì.', 'Remember why red cells stick together and what that needs.') }
            ],
            explain: q('Người ta nhỏ sẵn anti-B vào giọt máu. Máu dính nghĩa là hồng cầu mang B. Giọt anti-A không dính nên không có A. Người này nhóm B.', 'Anti-B is added to the blood on purpose. Clumping means the cells carry B. The anti-A drop did not clump, so there is no A. This person is group B.')
          },
          {
            id: 'b8bg-p5', type: 'mcq', kind: 'explain',
            figure: { svg: figP5, alt: q('Bốn giọt. Hồng cầu người bệnh dính với anti-A, không dính với anti-B. Huyết tương người bệnh không làm dính hồng cầu A, cũng không làm dính hồng cầu B.', 'Four drops. The patient’s red cells clump with anti-A, not with anti-B. The patient’s plasma clumps neither A cells nor B cells.') },
            prompt: q('Phòng xét nghiệm thử một người bệnh bằng hai cách, thử hồng cầu và thử huyết tương. Kết quả ở trong hình. Kết luận nào đúng?', 'A laboratory tests one patient in two ways: the red cells and the plasma. The picture shows the results. Which conclusion is right?'),
            options: [
              { text: q('Người bệnh nhóm A, dựa theo cách thử hồng cầu', 'The patient is group A, going by the red-cell test'),
                feedback: q('Nếu là nhóm A thì huyết tương phải làm dính loại hồng cầu nào? Con đối chiếu với hàng dưới.', 'If the group were A, which cells should the plasma clump? Compare with the bottom row.') },
              { text: q('Người bệnh nhóm AB, dựa theo cách thử huyết tương', 'The patient is group AB, going by the plasma test'),
                feedback: q('Nếu là nhóm AB thì giọt anti-B phải ra sao? Con xem lại hàng trên.', 'If the group were AB, how should the anti-B drop look? Check the top row again.') },
              { text: q('Người bệnh nhóm O, vì có tới ba giọt không dính', 'The patient is group O, as three drops do not clump'),
                feedback: q('Đếm số giọt không cho biết nhóm máu. Con đọc từng giọt xem hồng cầu mang gì.', 'Counting drops does not give the group. Read each drop to see what the cells carry.') },
              { text: q('Chưa kết luận được, phải tìm nguyên nhân và thử lại', 'No conclusion yet; look for the cause and test again'), correct: true,
                feedback: q('Không nhóm máu nào trong bốn nhóm khớp với cả bốn giọt.', 'None of the four groups fits all four drops.') }
            ],
            explain: q('Hồng cầu nói là nhóm A, nhưng nhóm A thì huyết tương phải có anti-B và làm dính hồng cầu B. Hai kết quả chọi nhau. Có thể lấy nhầm mẫu hoặc thử hỏng, nên phải tìm nguyên nhân và thử lại.', 'The red cells say group A, but group A plasma should hold anti-B and clump the B cells. The two results disagree. The sample may be mixed up or a test may have failed, so find the cause and test again.')
          },
          {
            id: 'b8bg-p6', type: 'order', kind: 'explain',
            prompt: q('Một người bệnh sắp được truyền hồng cầu, không gấp. Con xếp các việc theo thứ tự an toàn.', 'A patient is going to receive red cells, and there is no rush. Put the steps in a safe order.'),
            items: [
              { text: q('Lấy mẫu máu người bệnh, ghi đúng tên', 'Take a blood sample and label it with the right name') },
              { text: q('Thử nhóm ABO và Rh của mẫu máu', 'Test the sample for its ABO and Rh group') },
              { text: q('Lấy túi hồng cầu cùng nhóm trong kho', 'Take a bag of the same group from the store') },
              { text: q('Thử chéo túi ấy với máu người bệnh', 'Cross-match that bag with the patient’s blood') },
              { text: q('Tại giường, thử lại nhóm rồi truyền', 'At the bedside, check the groups again, then give it') }
            ],
            wrongFeedback: q('Con hỏi ở mỗi việc: muốn làm việc này thì phải biết trước điều gì, phải có sẵn thứ gì?', 'For each step ask: what must be known, or be ready, before this can be done?'),
            explain: q('Chưa có mẫu thì chưa thử được nhóm, chưa biết nhóm thì chưa chọn được túi, chưa có túi thì chưa thử chéo được. Lần thử cuối ở giường bệnh giúp phát hiện nhầm người hoặc nhầm túi.', 'Without a sample there is no group test; without the group no bag can be chosen; without a bag there is no cross-match. The last check at the bedside catches a wrong patient or a wrong bag.')
          }
        ]
      },

      apply: {
        intro: q('Con làm người giữ kho máu của một bệnh viện nhỏ và ra vài quyết định khó.', 'You look after the blood store of a small hospital and make some hard decisions.'),
        mission: q('Con cắt bốn thẻ hồng cầu A, B, AB, O và bốn thẻ người bệnh, vẽ kháng thể lên thẻ người bệnh. Một người trong nhà rút một thẻ người bệnh. Con chọn những thẻ hồng cầu hợp và nói vì sao. Chỉ chơi bằng giấy, không dùng máu.', 'Cut out four red-cell cards, A, B, AB and O, and four patient cards. Draw the antibodies on the patient cards. Someone in your family picks a patient card. Choose the red-cell cards that fit and say why. Use paper only, never blood.'),
        questions: [
          {
            id: 'b8bg-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Ba người bệnh nhóm O, A và AB, mỗi người cần gấp một túi hồng cầu. Kho chỉ còn ba túi: O, A và B. Chia thế nào để ai cũng có túi hợp hệ ABO?', 'Three patients, groups O, A and AB, each urgently need one bag of red cells. Only three bags are left: O, A and B. How can everyone get a bag that fits by ABO?'),
            options: [
              { text: q('Người O túi A, người A túi O, người AB túi B', 'O gets bag A, A gets bag O, AB gets bag B'),
                feedback: q('Con xem người nhóm O có những kháng thể nào.', 'Check which antibodies the group O patient has.') },
              { text: q('Người O túi B, người A túi A, người AB túi O', 'O gets bag B, A gets bag A, AB gets bag O'),
                feedback: q('Hai người sau thì ổn. Còn người đầu, kháng thể có gặp B không?', 'The last two are fine. As for the first, will an antibody meet B?') },
              { text: q('Người O túi O, người A túi A, người AB túi B', 'O gets bag O, A gets bag A, AB gets bag B'), correct: true,
                feedback: q('Người khó tính nhất được chọn trước, người dễ nhất nhận túi còn lại.', 'The patient with the fewest choices goes first; the easiest one takes what is left.') },
              { text: q('Người O túi O, người A túi B, người AB túi A', 'O gets bag O, A gets bag B, AB gets bag A'),
                feedback: q('Con kiểm lại người thứ hai: huyết tương người ấy có gì?', 'Check the second patient again: what is in that plasma?') }
            ],
            explain: q('Người O chỉ nhận được O nên phải giữ túi O cho họ. Người A lúc này chỉ còn túi A là hợp. Người AB không có anti-A, anti-B nên nhận được túi B.', 'The O patient can take only O, so that bag must be kept for them. For the A patient, only bag A now fits. The AB patient has neither anti-A nor anti-B, so bag B is fine.')
          },
          {
            id: 'b8bg-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Một người bị tai nạn mất rất nhiều máu, chưa ai biết nhóm máu, chờ thêm có thể chết. Kho có 10 túi hồng cầu A, 8 túi B, 3 túi AB, 4 túi O. Bác sĩ nên làm gì?', 'An accident victim has lost a lot of blood. Nobody knows the group, and waiting could be fatal. The store has 10 bags of A red cells, 8 of B, 3 of AB and 4 of O. What should the doctor do?'),
            options: [
              { text: q('Dùng túi A trước vì kho có nhiều nhất, rồi thử nhóm sau', 'Use A first, as there is most of it, and test the group later'),
                feedback: q('Kho có nhiều không làm túi máu an toàn hơn. Nếu người ấy có anti-A thì sao?', 'Having plenty does not make a bag safer. What if this person has anti-A?') },
              { text: q('Dùng túi O trước, đồng thời lấy mẫu máu đem thử ngay', 'Use O first and send a blood sample for testing at once'), correct: true,
                feedback: q('Hồng cầu O không có A, B. Biết nhóm rồi thì đổi sang túi cùng nhóm.', 'O cells have neither A nor B. Once the group is known, change to the same group.') },
              { text: q('Dùng túi AB trước vì nhóm này hợp được với mọi người', 'Use AB first, as this group fits with everyone'),
                feedback: q('Người nhóm AB nhận dễ. Còn hồng cầu AB đem cho thì mang những gì?', 'AB patients receive easily. But what do AB cells carry when they are given?') },
              { text: q('Chờ thử xong nhóm và thử chéo rồi mới truyền túi đầu', 'Wait for the group and the cross-match before the first bag'),
                feedback: q('Lúc bình thường thì đúng. Con đọc lại xem người này có chờ được không.', 'That is right on a normal day. Read again: can this person wait?') }
            ],
            explain: q('Đây là lựa chọn ít nguy hiểm nhất khi không thể chờ. Bác sĩ vẫn phải cân nhắc cả Rh, và bệnh viện phải làm nốt các phép thử. Kho chỉ có 4 túi O nên càng cần biết nhóm thật sớm.', 'This is the least dangerous choice when waiting is impossible. The doctor must still think about Rh, and the hospital must complete the tests. With only 4 bags of O, finding the group early matters even more.')
          },
          {
            id: 'b8bg-a3', type: 'open', kind: 'explain',
            prompt: q('Có người nói: “Nhóm O cho được mọi người. Vậy bệnh viện cứ trữ toàn máu O, khỏi thử cho nhanh.” Con thấy câu này đúng ở đâu, sai ở đâu?', 'Someone says: "Group O can give to everyone. So hospitals should stock only O and skip the tests to save time." What is right and what is wrong in this?'),
            points: [
              q('Đúng: hồng cầu O không có A, B nên anti-A, anti-B không bám vào.', 'Right: O cells have no A or B, so anti-A and anti-B cannot stick.'),
              q('Sai: hồng cầu O vẫn có thể mang D và kháng nguyên khác, nên phải thử.', 'Wrong: O cells may still carry D and other antigens, so tests are needed.'),
              q('Sai: người nhóm O chỉ nhận được O, dùng O cho mọi người thì họ thiếu máu.', 'Wrong: O patients can take only O; if all use it, they run short.')
            ],
            model: q('Hồng cầu O không có A, B nên hợp với cả bốn nhóm về hệ ABO. Nhưng chúng vẫn có thể mang D và kháng nguyên khác, nên vẫn phải thử Rh và thử chéo. Người nhóm O chỉ nhận được O, dùng O cho tất cả thì sẽ thiếu cho họ.', 'O red cells have no A or B, so by ABO they fit all four groups. But they may still carry D and other antigens, so Rh and cross-match tests are needed. O patients can take only O, so giving O to everyone would leave them short.'),
            explain: q('Bài làm tốt nói được cả phần đúng lẫn hai lí do sai: còn kháng nguyên khác, và người nhóm O sẽ thiếu máu.', 'A good answer gives the part that is right and both reasons why the rest is wrong: other antigens, and a shortage for O patients.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'b8bg-r1', front: q('Điều gì quyết định một người thuộc nhóm A, B, AB hay O?', 'What decides whether a person is group A, B, AB or O?'), back: q('Kháng nguyên trên hồng cầu. Có A là nhóm A, có B là nhóm B, có cả hai là AB, không có loại nào là O.', 'The antigens on the red cells: A gives group A, B gives group B, both give AB, neither gives O.') },
          { id: 'b8bg-r2', front: q('Huyết tương mỗi nhóm máu có kháng thể nào?', 'Which antibodies are in the plasma of each group?'), back: q('Nhóm A có anti-B, nhóm B có anti-A, nhóm O có cả hai, nhóm AB không có loại nào.', 'Group A has anti-B, group B has anti-A, group O has both, group AB has neither.') },
          { id: 'b8bg-r3', front: q('Vì sao truyền nhầm nhóm hồng cầu lại nguy hiểm?', 'Why is it dangerous to give red cells of a wrong group?'), back: q('Kháng thể của người nhận bám vào kháng nguyên trên hồng cầu người cho. Hồng cầu dính cụm rồi vỡ, có thể gây sốc, suy thận, tử vong.', 'The patient’s antibodies stick to antigens on the donor cells. The cells clump and burst, which can cause shock, kidney failure or death.') },
          { id: 'b8bg-r4', front: q('Giọt máu dính khi gặp anti-A, không dính khi gặp anti-B thì là nhóm nào?', 'Blood clumps with anti-A but not with anti-B. Which group is it?'), back: q('Nhóm A. Dính với anti-A nghĩa là hồng cầu có A, không dính với anti-B nghĩa là không có B.', 'Group A. Clumping with anti-A means the cells carry A; no clumping with anti-B means no B.') },
          { id: 'b8bg-r5', front: q('Vì sao cùng nhóm ABO rồi mà bệnh viện vẫn thử chéo?', 'Why do hospitals still cross-match blood of the same ABO group?'), back: q('Hồng cầu còn kháng nguyên D của hệ Rh và nhiều kháng nguyên khác. Thử chéo cho biết túi máu đó có hợp với đúng người bệnh đó không.', 'Red cells also have antigen D of the Rh system and many other antigens. A cross-match shows whether this bag fits this patient.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
