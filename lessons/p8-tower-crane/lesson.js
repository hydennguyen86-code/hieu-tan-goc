/* Lesson: p8-tower-crane — Cẩu tháp: sao tay ngắn phía sau phải treo khối bê tông? /
 * Tower cranes: why hang concrete on the short back arm?
 * Bài mở rộng phần Tác dụng làm quay của lực (KHTN 8).
 *
 * Kĩ năng đo:
 * - p8-ct-why: p8ct-c1 p8ct-p1 p8ct-p2 p8ct-p3 p8ct-a1
 * - p8-ct-act: p8ct-c2 p8ct-p4 p8ct-p5 p8ct-p6 p8ct-a2 p8ct-a3
 *
 * Nguồn tham khảo (đọc/xem ngày 2026-12-31; mục [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Potain MC 310 K12, bảng số liệu, https://aspiretowercranes.com.au/wp-content/uploads/2025/03/Potain-MC310K12-Data-Sheet.pdf [trích]:
 *   tay cần 70 m; đối trọng khoảng 24,5 tấn ở cách thân 20,5 m; tới khoảng 21 m nâng 12 tấn; ở 70 m còn 3,2 tấn.
 * - HSM University, https://www.hsmuniversity.org/us/course/irw-310-structural-steel-erection-ii-multi-story-and-heavy-lifts/lesson-2-tower-cranes-and-climbing-cranes [trích]:
 *   tải cho phép giảm khi ra xa vì moment bằng tải nhân khoảng cách; bộ giới hạn moment báo rồi dừng máy; không ai đứng dưới tải.
 * - Engineer Hunter, https://www.youtube.com/watch?v=cdzEek9PrII [xem]:
 *   moment bằng trọng lượng nhân khoảng cách; không tải thì cẩu ngả ra sau; bộ canh moment; móng; gió mạnh thì nhả phanh cho tay cần xoay theo gió.
 * - Mổ xẻ vạn vật, https://www.youtube.com/watch?v=wTfdBN0n2fE [xem, tiếng Việt]:
 *   móng bê tông; tay cần dài tới 70 m; đối trọng 15 tới 20 tấn; không tải thì thân hơi ngả ra sau (không dùng con số nói quá hàng trăm tấn trong video).
 *
 * Quy ước số liệu: mọi số trong câu hỏi (trừ số đo thật có nguồn ở trên) đều là giả sử (ghi rõ trên màn hình);
 * chuyện bao cát ngấm nước (a1) là suy luận, chưa có nguồn đo riêng. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', LINE = '#334155',
    SLATE = '#64748b', YELLOW = '#eab308', GOLD = '#a16207', CONCRETE = '#94a3b8',
    LOAD = '#92400e', FORCE = '#ea580c';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (tấn|m|cm|kN·m|kN|%|câu|lần|chuyến)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (t|m|cm|kN·m|kN|%|sentences?|times?|trips?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + (extra || '') + '/>';
  }
  function path(d, stroke, sw, fill, extra) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (sw || 2) + '"' + (extra || '') + '/>';
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 3.4); }

  function craneSide(cx, y, opts) {
    var o = opts || {};
    var mastX = cx - 44;
    var tx = o.tx != null ? mastX + o.tx : mastX + 94;
    var s = path('M' + (cx - 110) + ',' + (y + 114) + ' H' + (cx + 124), LOAD, 2.2) +
      rect(mastX - 18, y + 106, 50, 12, CONCRETE, INK, 1.4, 2) +
      rect(mastX, y + 20, 14, 86, YELLOW, GOLD, 1.5, 2) +
      path('M' + mastX + ',' + (y + 34) + ' L' + (mastX + 14) + ',' + (y + 48) +
        ' M' + (mastX + 14) + ',' + (y + 34) + ' L' + mastX + ',' + (y + 48) +
        ' M' + mastX + ',' + (y + 62) + ' L' + (mastX + 14) + ',' + (y + 76) +
        ' M' + (mastX + 14) + ',' + (y + 62) + ' L' + mastX + ',' + (y + 76) +
        ' M' + mastX + ',' + (y + 88) + ' L' + (mastX + 14) + ',' + (y + 102) +
        ' M' + (mastX + 14) + ',' + (y + 88) + ' L' + mastX + ',' + (y + 102), GOLD, 1.1) +
      rect(mastX - 54, y + 22, 186, 10, YELLOW, GOLD, 1.5, 2) +
      rect(mastX - 50, y + 32, 24, 18, CONCRETE, INK, 1.4, 2) +
      rect(mastX + 14, y + 30, 14, 14, '#e2e8f0', INK, 1.3, 2) +
      rect(tx - 6, y + 32, 12, 8, RED, INK, 1.2, 2) +
      path('M' + tx + ',' + (y + 40) + ' V' + (y + 66), LINE, 1.6);
    if (!o.emptyHook) {
      var sz = o.loadSz || 20;
      s += rect(tx - sz / 2, y + 66, sz, sz, LOAD, INK, 1.4, 3);
      if (o.forces) {
        s += go(tx, y + 68 + sz, tx, y + 92 + sz, FORCE, 3.2);
      }
    }
    if (o.forces) {
      s += go(mastX - 38, y + 52, mastX - 38, y + 84, FORCE, 3.2);
    }
    return s;
  }

  function miniCrane(cx, y, txOff) {
    var mastX = cx - 22;
    var tx = mastX + txOff;
    return path('M' + (cx - 64) + ',' + (y + 114) + ' H' + (cx + 76), LOAD, 2) +
      rect(mastX - 12, y + 106, 36, 10, CONCRETE, INK, 1.3, 2) +
      rect(mastX, y + 24, 12, 82, YELLOW, GOLD, 1.4, 2) +
      rect(mastX - 34, y + 26, 118, 9, YELLOW, GOLD, 1.4, 2) +
      rect(mastX - 32, y + 35, 16, 14, CONCRETE, INK, 1.2, 2) +
      rect(tx - 5, y + 35, 10, 7, RED, INK, 1.1, 2) +
      path('M' + tx + ',' + (y + 42) + ' V' + (y + 68), LINE, 1.5) +
      rect(tx - 9, y + 68, 18, 18, LOAD, INK, 1.3, 2);
  }

  /* ===== FIGURES ===== */
  var figHook = card(
    craneSide(200, 12, { forces: true }) +
    lab(200, 158, 'sao tay sau treo bê tông?', 'why hang concrete at back?', RED, 22) +
    same(200, 204, '?', RED, 26),
    228
  );

  var figParts = card(
    craneSide(200, 12, {}) +
    lab(200, 158, 'thân đứng, tay cần và xe con', 'mast, long jib, and trolley', INK, 22),
    198
  );

  var figMoment = card(
    craneSide(200, 12, { tx: 108, forces: true }) +
    lab(200, 158, 'hàng xa thân kéo cẩu chúi', 'far load pulls crane forward', FORCE, 22),
    198
  );

  var figCounter = card(
    craneSide(200, 12, { tx: 90, forces: true }) +
    lab(200, 158, 'đối trọng kéo quay ngược lại', 'counterweight pulls back', BLUE, 22),
    198
  );

  var figRealNum = card(
    lab(200, 26, 'Số đo thật cẩu tháp tay 70 m', 'Measured 70 m tower crane', INK, 22) +
    rect(10, 62, 380, 58, '#ffffff', BLUE, 1.8, 10) +
    lab(200, 86, 'Đối trọng 24,5 t ở 20,5 m', '24.5 t back at 20.5 m', BLUE, 22) +
    rect(10, 132, 380, 58, '#ffffff', RED, 1.8, 10) +
    lab(200, 154, 'Gần 12 t; đầu cần 3,2 t', 'Near: 12 t; tip: 3.2 t', RED, 22),
    208
  );

  var figSummary = card(
    craneSide(200, 10, { forces: true }) +
    path('M200,136 V236', '#cbd5e1', 2) +
    lab(100, 160, 'đối trọng sau', 'back weight', BLUE, 22) +
    lab(300, 160, 'hàng trước', 'front load', LOAD, 22) +
    lab(100, 210, 'moment lực', 'turning force', FORCE, 22) +
    lab(300, 210, 'tránh tải', 'stay clear', RED, 22),
    252
  );

  var figC1 = card(
    miniCrane(100, 12, 31) +
    miniCrane(300, 12, 80) +
    lab(100, 152, 'trái: 15 m', 'left: 15 m', BLUE, 22) +
    lab(300, 152, 'phải: 45 m', 'right: 45 m', RED, 22) +
    lab(200, 204, 'cùng 4 tấn, sao phải dừng?', 'same 4 t, why right stops?', RED, 22),
    242
  );

  var figC2 = card(
    craneSide(200, 12, { tx: 112, loadSz: 24, forces: true }) +
    lab(200, 154, '5 tấn sắt ra xa: quá mức', '5 t far out: overloaded', FORCE, 22) +
    lab(200, 204, 'người lớn làm cách nào hợp?', 'which step works best?', RED, 22),
    242
  );

  var figP1 = card(
    rect(12, 20, 176, 104, '#ffffff', LINE, 1.6, 8) +
    rect(212, 20, 176, 104, '#ffffff', LINE, 1.6, 8) +
    same(100, 48, '20 t · 12 m', BLUE, 22) +
    lab(100, 90, 'tay sau', 'back arm', SLATE, 22) +
    same(300, 48, '6 t · 40 m', LOAD, 22) +
    lab(300, 90, 'tay trước', 'front arm', SLATE, 22) +
    lab(200, 160, 'nặng gấp 3, sao vừa cân?', '3x heavier, why balanced?', RED, 22),
    202
  );

  var figP2 = card(
    rect(12, 18, 376, 132, '#ffffff', LINE, 1.8, 12) +
    lab(200, 58, 'Đối trọng nặng càng chắc,', 'Heavier back weight is safer,', INK, 22) +
    lab(200, 106, 'treo gấp đôi khỏi lo ngã!', 'hang double to never tip!', INK, 22) +
    lab(200, 188, 'Bạn Phong nhầm ở chỗ nào?', 'Where is Phong wrong?', RED, 22),
    230
  );

  var figP3 = card(
    craneSide(200, 12, { tx: 112, emptyHook: true }) +
    lab(200, 154, 'vừa đặt hàng xuống, móc nhẹ', 'load placed down, hook empty', BLUE, 22) +
    lab(200, 204, 'đầu cần lên hay xuống?', 'jib tip shifts up or down?', RED, 22),
    242
  );

  var figP4 = card(
    rect(10, 16, 380, 152, '#f8fafc', LINE, 1.6, 8) +
    lab(200, 56, 'mức chịu: 1 200 kN·m', 'limit: 1 200 kN·m', INK, 22) +
    lab(200, 114, 'xe ở 40 m; 1 tấn = 10 kN', 'at 40 m; 1 t = 10 kN', BLUE, 22) +
    lab(200, 198, 'nâng tối đa mấy tấn?', 'max load (t)?', RED, 22),
    242
  );

  var figP5 = (function () {
    var xs = [44, 122, 200, 278, 356], s = '';
    xs.forEach(function (cx, i) {
      s += rect(cx - 27, 68, 54, 62, '#dbeafe', BLUE, 2.4, 10) + same(cx, 108, String(i + 1), BLUE, 26);
      if (i < 4) s += go(cx + 30, 99, xs[i + 1] - 30, 99, LINE, 3.5);
    });
    return card(s, 176);
  })();

  var figP6 = (function () {
    var rows = [
      ['A', '30', '5,0'],
      ['B', '70', '1,0'],
      ['C', '55', '2,6'],
      ['D', '40', '1,8']
    ];
    var s = lab(56, 28, 'Cẩu', 'Crane', SLATE, 22) +
      lab(176, 28, 'Tầm (m)', 'Reach (m)', SLATE, 22) +
      lab(314, 28, 'Đầu (tấn)', 'Tip (t)', SLATE, 22);
    rows.forEach(function (r, i) {
      var y0 = 62 + i * 68;
      s += rect(16, y0, 368, 56, '#ffffff', '#94a3b8', 1.4, 8, ' class="trow" data-crane="' + r[0] + '" data-reach="' + r[1] + '" data-tip="' + r[2] + '"') +
        same(56, y0 + 24, r[0], INK, 22) +
        same(176, y0 + 24, r[1], INK, 22) +
        lab(314, y0 + 24, r[2], r[2].replace(',', '.'), INK, 22);
    });
    return card(s + lab(200, 352, '≥ 50 m và ≥ 2 tấn: ?', '≥ 50 m & ≥ 2 t: ?', RED, 22), 392);
  })();

  var figA1 = card(
    miniCrane(100, 12, 58) +
    miniCrane(300, 12, 58) +
    lab(100, 152, 'trái: có mưa', 'left: rained', RED, 22) +
    lab(300, 152, 'phải: êm', 'right: fine', BLUE, 22) +
    lab(200, 204, 'nghi gì và kiểm thế nào?', 'suspect and test how?', RED, 22),
    242
  );

  var figA2 = card(
    rect(24, 24, 156, 108, '#ffffff', LINE, 1.8, 8) +
    rect(220, 24, 156, 108, '#ffffff', LINE, 1.8, 8) +
    lab(102, 86, 'treo gần', 'hung near', INK, 22) +
    lab(298, 86, 'treo xa', 'hung far', INK, 22) +
    lab(200, 184, 'bày thử công bằng sao?', 'fair test how?', RED, 22),
    228
  );

  var figA3 = card(
    rect(20, 18, 360, 134, '#ffffff', '#64748b', 1.8, 12) +
    lab(200, 58, 'Chui qua hàng rào đứng', 'Sneak past the fence', INK, 22) +
    lab(200, 106, 'dưới cẩu coi cho đã đi!', 'under the crane to watch!', INK, 22) +
    lab(200, 188, 'Con trả lời em sao?', 'How do you reply?', '#334155', 22),
    226
  );

  var altParts = q('Cẩu tháp nhìn ngang có thân khung dọc vàng trên móng xám, tay cần dài bên phải có xe con đỏ treo kiện nâu và tay ngắn bên trái treo đối trọng xám.', 'Side view of yellow tower crane on gray base with long front jib, red trolley holding brown load, and gray counterweights on short back arm.');
  var altMoment = q('Cẩu tháp nhìn ngang với mũi tên cam chỉ xuống ở kiện hàng xa thân và ở đối trọng tay sau.', 'Side view of tower crane with orange downward force arrows on the far front load and back counterweight.');

  function mc(id, kind, prompt, options, explain, figure) {
    var o = {
      id: id, type: 'mcq', kind: kind, prompt: prompt,
      options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }),
      explain: explain
    };
    if (figure) o.figure = figure;
    return o;
  }

  /* ===== LESSON DATA ===== */
  KL.registerLesson({
    id: 'p8-tower-crane',
    version: 1,
    minutes: 30,
    summary: q(
      'Mở rộng Tác dụng làm quay của lực: sao cẩu tháp phải treo khối bê tông ở tay ngắn sau lưng?',
      'Extension on Turning effect of force: why must a tower crane hang concrete on its short back arm?'
    ),
    terms: [
      q('lực', 'force'),
      q('trọng lượng', 'weight'),
      q('trục quay', 'pivot'),
      q('đòn bẩy', 'lever'),
      q('moment lực', 'moment of force'),
      q('khoảng cách tới trục quay', 'distance to pivot'),
      q('cân bằng', 'balance')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Mổ xẻ vạn vật', verified: '2026-12-31', title: q('Bên trong một cây cẩu tháp', 'Inside a tower crane (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=wTfdBN0n2fE' },
      { kind: 'video', lang: 'en', source: 'Engineer Hunter', verified: '2026-12-31', title: q('Cẩu tháp làm việc thế nào và vì sao không ngã (tiếng Anh)', 'How tower cranes work and why they do not tip over'), url: 'https://www.youtube.com/watch?v=cdzEek9PrII' }
    ],
    steps: {
      hook: {
        scenario: q(
          'Đường con đi học có công trường xây chung cư. Cây cẩu tháp cao nghều, tay trước dài thòng móc bó sắt, tay sau cụt ngủn mà treo mấy khối bê tông bự chảng. Con thắc mắc đã nặng rồi còn đeo thêm bê tông chi vậy. Chú bảo vệ cười: "Không có mấy cục đó là nó chúi nhủi rồi con".',
          'On your way to school sits a construction site. The tall tower crane lifts steel bundles on its long front arm while hanging giant concrete blocks on its short back arm. You ask why add more weight. The guard laughs: "Without those blocks, it would pitch nose-first!"'
        ),
        prompt: q(
          'Đã phải nâng bó sắt nặng rồi, vì sao cây cẩu tháp còn phải treo thêm mấy khối bê tông bự ở tay ngắn phía sau?',
          'When it already lifts heavy steel, why must a tower crane also hang huge concrete blocks on its short back arm?'
        ),
        figure: {
          svg: figHook,
          alt: q('Cẩu tháp nhìn ngang có thân vàng, tay cần dài treo kiện nâu phía trước, tay ngắn treo đối trọng xám phía sau và mũi tên lực màu cam kèm dấu hỏi.', 'Side view of tower crane with front brown load, back gray concrete blocks, orange force arrows, and question mark.')
        },
        options: [
          { text: q('Khối bê tông đè cho thân cẩu nặng thêm, nhờ vậy máy tời kéo bó sắt lên khoẻ và nhanh hơn', 'The blocks make the whole crane heavier, so its winch can pull steel up harder and faster') },
          { text: q('Khối bê tông tạo tác dụng làm quay ngược lại để giữ cẩu khỏi chúi về phía kiện hàng', 'Concrete blocks pull the opposite way so the crane does not tip toward the front load') },
          { text: q('Khối bê tông kéo căng tay cần cho thẳng, để tay cần dài khỏi bị võng xuống giữa chừng', 'The blocks pull the long jib tight and straight so that it does not sag in the middle') }
        ],
        answer: 1,
        reveal: q(
          'Kiện hàng treo xa thân tạo moment lực kéo cẩu chúi về phía trước. Các khối bê tông ở tay ngắn là đối trọng, tạo tác dụng làm quay ngược chiều để cân lại và giữ cẩu thăng bằng.',
          'A load out on the long front jib creates a turning moment pulling the crane forward. Concrete counterweights on the short back arm pull the opposite way to keep the crane balanced.'
        )
      },

      explore: {
        intro: q(
          'Lần cẩu mẫu giả sử: kiện 2 tấn, treo cách thân 30 m, moment 600 kN·m. Mọi ca trò 1 đều giả sử. Đoán trước rồi xem.',
          'Supposed baseline lift: 2 t load at 30 m from mast, 600 kN·m. Game 1 cases are supposed. Guess first.'
        ),
        widget: 'p8-tower-crane/lab',
        tasks: [
          { id: 'p8ct-t1', auto: true, text: q('Mở Cẩu bị kéo chúi mạnh hơn hay nhẹ hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Stronger or weaker forward pull? Get 4 cases right on the first guess.') },
          { id: 'p8ct-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'p8ct-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: trong sáu ca vừa đoán, những ca làm cẩu bị kéo khác đi có chung điều gì?', 'Answer for yourself, then tick: in the six cases, what do the ones that changed the pull have in common?') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao cẩu tháp cần có đối trọng ở tay ngắn?', 'Why does a tower crane need counterweights on the short arm?'),
            items: [
              { svg: figParts, alt: altParts,
                text: q('Cẩu tháp có thân đứng, tay cần dài phía trước, tay ngắn phía sau và phần trên quay quanh **trục quay**.', 'A tower crane has a mast, long front jib, short back arm, and upper section turning on a **pivot**.') },
              { svg: figParts, alt: altParts,
                text: q('Xe con chạy dọc tay cần mang theo móc, còn kiện hàng treo phía dưới có **trọng lượng** hướng thẳng xuống.', 'A trolley rolls along the jib carrying the hook, while the hanging load has downward **weight**.') },
              { svg: figMoment, alt: altMoment,
                text: q('**Lực** của kiện hàng treo xa thân muốn kéo cả cẩu chúi về phía trước như một **đòn bẩy**.', 'The **force** of a far load creates a turning pull that tries to tip the crane forward like a **lever**.') },
              { svg: figMoment, alt: altMoment,
                text: q('Tác dụng làm quay đó là **moment lực**, bằng lực nhân với **khoảng cách tới trục quay**.', 'That turning effect is the **moment of force**, equal to force times **distance to pivot**.') },
              { svg: figCounter, alt: altMoment,
                text: q('Khối bê tông treo ở tay sau gọi là đối trọng, tạo moment quay ngược chiều để giữ **cân bằng**.', 'Concrete blocks on the back arm act as counterweights, pulling the opposite way for **balance**.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Đối trọng cho cẩu thêm sức kéo? Không: sức kéo lên là của máy tời, đối trọng chỉ giữ cẩu khỏi chúi.', 'Do counterweights give stronger hoisting power? No: the winch lifts the load; counterweights fight forward tipping.') },
          {
            type: 'check',
            question: mc('p8ct-c1', 'explain',
              q('Giả sử hai cẩu giống nhau cùng treo kiện 4 tấn; cẩu trái để cách thân 15 m chạy êm, cẩu phải ra 45 m thì chuông kêu và tự dừng. Vì sao?',
                'Suppose two identical cranes each hold a 4 t load; left at 15 m runs smoothly, right at 45 m triggers an alarm and auto-stops. Why?'),
              [
                [q('Ra tới 45 m thì dây treo dài hơn nhiều, dây nặng thêm nên kéo cẩu quá mức cho phép', 'At 45 m the hanging cable is much longer, and its extra weight pulls the crane past its limit'),
                  q('Dây có nặng thêm chút đỉnh, nhưng so với 4 tấn thì sao? Còn đại lượng nào tăng hẳn gấp ba?', 'The cable adds a little, but how does that compare with 4 t? Which quantity really tripled?')],
                [q('Cùng trọng lượng kiện hàng nhưng cách thân xa gấp ba nên moment lực kéo chúi lớn gấp ba', 'Same weight at triple the distance makes the forward turning moment three times larger'),
                  q('Moment lực bằng lực nhân khoảng cách: cùng 4 tấn nhưng ra xa gấp ba làm moment lớn gấp ba nên vượt ngưỡng an toàn.', 'Moment equals force times distance: triple the distance triples the moment and trips the safety stop.'), true],
                [q('Xe con chạy đường dài 45 m nên máy nóng lên, chuông kêu để cho máy nghỉ một lúc', 'The trolley ran a long 45 m, so its motor got hot and the alarm rang to give it a rest'),
                  q('Nếu chỉ vì máy nóng thì xe không chở gì chạy ra 45 m cũng phải dừng. Có thứ gì khác nữa không?', 'If heat alone did it, an empty trolley would stop at 45 m too. Is there something else?')],
                [q('Kiện hàng ra xa thì đung đưa mạnh hơn, chuông kêu là vì kiện lắc nhiều chứ không vì sức nặng', 'Far out, the load swings more, so the alarm rang for the swinging and not for the weight'),
                  q('Đề có nói kiện bị lắc không? Thử lấy 4 tấn nhân với 15 m rồi với 45 m xem sao.', 'Does the question mention swinging? Try 4 t times 15 m, then times 45 m.')]
              ],
              q('Moment lực bằng lực nhân khoảng cách tới trục quay. Cùng kiện 4 tấn nhưng để cách thân 45 m (xa gấp ba lần 15 m) tạo ra moment kéo chúi lớn gấp ba, chạm ngưỡng nên máy báo chuông và tự dừng.',
                'Moment equals force times distance to the pivot. The same 4 t load at 45 m (triple 15 m) produces three times the forward turning moment, triggering the alarm and automatic stop.'),
              { svg: figC1, alt: q('Hai cẩu tháp giống nhau cùng treo 4 tấn: cẩu trái ở 15 m, cẩu phải ở 45 m, hỏi sao cẩu phải dừng.', 'Two identical cranes holding 4 t: left at 15 m, right at 45 m, asking why right auto-stops.') })
          },
          {
            type: 'chain',
            title: q('Số đo thật từ một mẫu cẩu tháp ngoài công trường', 'Measured figures from a real tower crane'),
            items: [
              { svg: figRealNum, alt: q('Mẫu cẩu tháp có tay cần dài 70 m, treo chừng 24,5 tấn đối trọng ở cách thân khoảng 20,5 m.', 'A real tower crane has a 70 m jib with about 24.5 t of counterweights at 20.5 m back.'),
                text: q('Một mẫu cẩu tháp tay cần dài 70 m treo chừng 24,5 tấn đối trọng ở cách thân 20,5 m.', 'A real 70 m tower crane hangs roughly 24.5 t of counterweights about 20.5 m behind the mast.') },
              { svg: figRealNum, alt: q('Kiện hàng ở gần thân được nặng tới 12 tấn, ra tới đầu tay cần chỉ còn khoảng 3,2 tấn.', 'Near the mast it lifts up to 12 t, while at the 70 m jib tip only about 3.2 t.'),
                text: q('Kiện hàng ở gần thân được nặng tới 12 tấn, nhưng ra tới đầu tay cần chỉ còn chừng 3,2 tấn.', 'Near the mast it can lift up to 12 t, yet out at the tip only about 3.2 t.') },
              { svg: figCounter, alt: altMoment,
                text: q('Càng ra xa trục quay, tải cho phép càng nhỏ để moment lực luôn nằm trong giới hạn an toàn.', 'Further from the pivot, allowed load shrinks so the turning moment stays safely within limits.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Cẩu đứng được chỉ nhờ thép thân cứng? Không: thép cứng vẫn lật nếu moment hai phía chênh quá lớn.', 'Does steel stiffness alone keep cranes upright? No: rigid steel still tips if moment imbalance gets too large.') },
          {
            type: 'check',
            question: mc('p8ct-c2', 'real-world',
              q('Giả sử phải đưa 5 tấn sắt tới chỗ xa, cẩu báo quá mức. Người lớn làm cách nào sau đây hợp nhất?',
                'Suppose 5 t of steel must reach a far spot and the crane signals overload. Which adult action works best?'),
              [
                [q('Chia bó sắt 5 tấn thành hai chuyến nhẹ hơn để mỗi chuyến nằm trong mức tải an toàn', 'Split the 5 t steel bundle into two lighter trips within the safe limit'),
                  q('Chia thành hai chuyến nhẹ hơn giúp giảm trọng lượng mỗi lần cẩu, giữ moment ở khoảng cách xa dưới ngưỡng an toàn.', 'Splitting into two lighter trips lowers the weight per lift, keeping far-reach moment safely below the limit.'), true],
                [q('Kéo thật chậm và thật êm cả 5 tấn trong một chuyến để kiện hàng khỏi lắc', 'Move all 5 t in one trip, very slowly and smoothly, so the load does not swing'),
                  q('Chạy chậm có làm giảm trọng lượng 5 tấn hay giảm khoảng cách tới thân cẩu không?', 'Does moving slowly reduce the 5 t weight or its distance from the mast?')],
                [q('Hạ bó sắt 5 tấn xuống gần sát mặt đất rồi mới cho xe con chạy ra chỗ xa đó', 'Lower the 5 t bundle near the ground first before rolling the trolley far out'),
                  q('Hạ thấp xuống gần mặt đất có đổi khoảng cách nằm ngang từ kiện hàng tới thân cẩu không?', 'Does lowering the load closer to the ground change its horizontal distance from the mast?')],
                [q('Đổi sang bộ móc và dây cáp thép to hơn hẳn rồi tiếp tục đưa cả 5 tấn ra chỗ xa', 'Swap to a much thicker hook and steel cable, then send all 5 t far out'),
                  q('Cáp to hơn đỡ đứt dây nhưng có làm giảm moment kéo chúi cả cây cẩu ở vị trí xa không?', 'A thicker cable resists snapping, yet does it reduce the crane’s forward turning moment?')]
              ],
              q('Để giữ moment lực dưới ngưỡng an toàn tại vị trí xa, cách đúng là giảm trọng lượng mỗi lần nâng bằng cách chia 5 tấn sắt thành hai chuyến nhẹ hơn. Chạy chậm, hạ thấp hay đổi cáp to đều không làm giảm moment kéo chúi.',
                'To keep moment below the safe limit at far reach, cut the weight per lift by splitting 5 t into two lighter trips. Moving slowly, lowering the hook, or using thicker cable does not reduce the turning moment.'),
              { svg: figC2, alt: q('Cẩu tháp treo bó sắt 5 tấn ở xa báo quá mức, hỏi người lớn làm cách nào hợp nhất.', 'Tower crane holding 5 t of steel far out on overload, asking which adult step works best.') })
          },
          { type: 'callout', kind: 'warning', text: q('Không vào công trường, không đứng hay đi dưới vật đang cẩu, gặp hàng rào thì đi đường khác; trời dông gió thì tránh xa.', 'Never enter sites or stand under loads; detour around fences and stay far away during windy storms.') }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt bốn ý: đối trọng sau, hàng phía trước, moment lực và tránh xa dưới kiện hàng.', 'Summary of four points: back weight, front load, turning force, stay clear under loads.') },
        keyPoints: [
          { svg: figParts, alt: altParts, text: q('Kiện hàng xa thân tạo moment lực kéo cẩu chúi về trước.', 'A far front load creates a moment pulling the crane forward.') },
          { svg: figMoment, alt: altMoment, text: q('Moment lực bằng lực nhân khoảng cách tới trục quay.', 'Moment of force equals force times distance to the pivot.') },
          { svg: figCounter, alt: altMoment, text: q('Đối trọng ở tay ngắn kéo quay ngược lại để giữ cân bằng.', 'Concrete counterweights on the short arm pull backward for balance.') },
          { svg: figRealNum, alt: q('Gần thân nâng nặng hơn đầu tay cần; không bao giờ đứng dưới tải.', 'Near mast lifts more than tip; never stand under loads.'),
            text: q('Càng xa thân càng nâng nhẹ hơn; không đi dưới vật đang cẩu.', 'Further out means lighter loads; never walk under lifted loads.') }
        ],
        links: [
          { lesson: 'p8-lever', note: q('Nối Đòn bẩy: tay cần dài và tay ngắn hoạt động như hai cánh tay đòn quanh thân cẩu.', 'Links to Levers: long jib and short back arm act like two lever arms around the mast.') },
          { lesson: 'p8-pressure', note: q('Nối Áp suất: móng bê tông rộng giúp chia đều trọng lượng lớn của cẩu xuống nền đất.', 'Links to Pressure: a wide concrete base spreads the crane’s huge weight over the ground.') }
        ]
      },

      practice: {
        questions: [
          mc('p8ct-p1', 'connect',
            q('Nối Đòn bẩy: giả sử đối trọng 20 tấn treo cách thân 12 m, kiện hàng 6 tấn treo cách thân 40 m; hai bên vừa cân nhau dù một bên nặng gấp ba. Vì sao?',
              'Link to Levers: suppose 20 t counterweights hang at 12 m back while a 6 t load hangs at 40 m front; both balance despite one being over three times heavier. Why?'),
            [
              [q('Móng bê tông giữ chặt chân cẩu nên hai bên nặng nhẹ thế nào cũng coi như cân', 'The concrete base grips the crane, so the two sides count as balanced whatever they weigh'),
                q('Móng có giữ thật. Nhưng nếu chỉ nhờ móng thì người ta đâu cần chọn đúng 12 m với 40 m?', 'The base does hold. But if it did all the work, why choose 12 m and 40 m so exactly?')],
              [q('Tay trước dài hơn nên tự tay ấy đã nặng thêm tới 14 tấn, bù vừa đủ phần còn thiếu của kiện hàng', 'The front arm is longer and so it weighs 14 t more by itself, which just fills the gap left by the load'),
                q('Đề có cho biết tay cần nặng bao nhiêu không? Hãy dùng hai cặp số có sẵn trong đề.', 'Does the question give the weight of the arms? Use the two pairs of numbers it does give.')],
              [q('Tích trọng lượng với khoảng cách bằng nhau (20 × 12 = 6 × 40 = 240) nên hai moment cân nhau', 'Weight times distance matches on both sides (20 × 12 = 6 × 40 = 240), so the two moments balance'),
                q('Phía sau 20 × 12 = 240 và phía trước 6 × 40 = 240: hai moment lực bằng nhau và ngược chiều nên cân bằng.', 'Back 20 × 12 = 240 matches front 6 × 40 = 240: equal opposite moments keep the crane balanced.'), true],
              [q('Hai bên chỉ cần cùng có vật treo là cân, còn nặng nhẹ hay xa gần thì móng cẩu lo hết', 'Both sides just need something hanging; how heavy or how far is all taken care of by the base'),
                q('Vậy đổi kiện 6 tấn thành 1 tấn thì hai bên có còn cân không?', 'So if the 6 t load became 1 t, would the two sides still balance?')]
            ],
            q('Giống như đòn bẩy, hai bên cân bằng khi moment lực hai phía bằng nhau: phía sau 20 × 12 = 240 và phía trước 6 × 40 = 240 (tấn·m). Vật nặng hơn treo gần thân cân được vật nhẹ hơn treo xa thân.',
              'Like a lever, both sides balance when their moments are equal: back 20 × 12 = 240 matches front 6 × 40 = 240. A heavier weight close to the mast balances a lighter load further out.'),
            { svg: figP1, alt: q('Hai khung so sánh tay sau 20 tấn ở 12 m và tay trước 6 tấn ở 40 m, hỏi sao hai bên vừa cân.', 'Two boxes comparing back arm 20 t at 12 m and front arm 6 t at 40 m, asking why they balance.') }),
          mc('p8ct-p2', 'find-error',
            q('Bạn Phong nói: "Đối trọng càng nặng càng chắc, cứ treo gấp đôi khối bê tông lên tay sau là khỏi lo cẩu ngã!". Bạn Phong nhầm chỗ nào?',
              'Phong says: "The heavier the counterweight the safer—just hang double the concrete on the back arm and the crane will never tip!" Where is Phong wrong?'),
            [
              [q('Treo gấp đôi thì vẫn chắc như cũ, chỉ tốn thêm bê tông chứ không có gì đáng lo', 'Doubling keeps it just as steady; it only wastes concrete and is nothing to worry about'),
                q('Tăng gấp đôi lực ở tay sau sẽ làm moment kéo về phía sau tăng lên ra sao khi móc không có hàng?', 'How does doubling back weight affect the backward turning moment when the front hook is empty?')],
              [q('Treo gấp đôi thì phải làm tay sau dài gấp đôi, mà tay sau dài quá thì vướng nhà bên cạnh', 'Doubling needs a back arm twice as long, which would then bump into the building next door'),
                q('Cứ cho là vẫn đủ chỗ treo. Lúc móc phía trước không có gì thì cẩu bị kéo về đâu?', 'Say there is room for them. With nothing on the front hook, which way is the crane pulled?')],
              [q('Cẩu chỉ cần móng sâu là đứng vững, còn đối trọng thì treo bao nhiêu cũng không thành vấn đề', 'A crane needs only a deep base to stand firm, so the amount of counterweight does not matter'),
                q('Móng cũng chỉ chịu được tới một mức. Lúc móc trống, phần nào sẽ kéo cẩu mạnh nhất?', 'A base has its limit too. With the hook empty, which part pulls the crane the hardest?')],
              [q('Đối trọng quá nặng sẽ kéo cẩu ngả ngược ra phía sau, nhất là lúc móc trước không treo hàng', 'Excess counterweight pulls the crane backward, risking a rear tip especially with an empty hook'),
                q('Khi móc trước trống, đối trọng gấp đôi tạo moment quay ra sau quá lớn có thể làm cẩu ngả ngược về phía sau.', 'With an empty front hook, doubled counterweights create huge backward moment that can tip the crane backward.'), true]
            ],
            q('Đối trọng phải được tính vừa khớp với thiết kế cẩu. Nếu treo nặng gấp đôi, khi không có kiện hàng phía trước kéo lại, moment quá lớn ở tay ngắn có thể kéo cẩu ngả ngược ra phía sau.',
              'Counterweights must match the crane’s design. If doubled, the huge backward moment can tip the crane over backward whenever the front hook carries no load.'),
            { svg: figP2, alt: q('Khung ghi lời bạn Phong nói cứ treo gấp đôi đối trọng là khỏi lo ngã, hỏi bạn Phong nhầm chỗ nào.', 'Frame quoting Phong saying double counterweights prevent tipping, asking where Phong is wrong.') }),
          mc('p8ct-p3', 'what-if',
            q('Giả sử kiện hàng ở đầu tay cần vừa đặt xong xuống sàn, móc nhẹ tênh. Đầu tay cần sẽ nhích lên hay nhích xuống một chút, vì sao?',
              'Suppose a load at the jib tip is just set down on the floor so the hook turns light. Does the jib tip shift slightly up or down, and why?'),
            [
              [q('Đầu tay cần nhích xuống, vì dây treo hết căng nên không còn gì giữ đầu tay cần ở trên cao', 'The tip moves down, as the cable has gone slack and nothing holds the tip up any more'),
                q('Kiện hàng trước đó kéo đầu tay cần hướng lên trên hay kéo xuống dưới?', 'Was the hanging load pulling the jib tip upward or downward before it landed?')],
              [q('Đầu tay cần nhích lên nhẹ vì mất lực kéo xuống phía trước, đối trọng phía sau kéo mạnh hơn', 'The jib tip rises slightly as downward front pull vanishes and the back counterweight pulls harder'),
                q('Mất trọng lượng kiện hàng kéo xuống ở đầu cần, lực kéo của đối trọng phía sau chiếm ưu thế làm đầu cần nhích lên.', 'Once downward front weight disappears, the back counterweight dominates and lifts the jib tip slightly.'), true],
              [q('Đầu tay cần đứng yên, vì khung thép quá cứng nên có hàng hay không có hàng cũng vậy thôi', 'The tip stays still, because the steel frame is so stiff that a load makes no difference'),
                q('Khung thép dài 70 m vẫn đàn hồi nhẹ khi lực kéo xuống hàng tấn đột ngột biến mất — nó sẽ nhích về phía nào?', 'A 70 m steel jib flexes slightly when tons of downward pull suddenly vanish—which way does it spring?')],
              [q('Đầu tay cần nhích xuống, vì kiện hàng nằm trên sàn vẫn còn móc vào dây nên vẫn kéo như cũ', 'The tip moves down, because the load on the floor is still hooked and pulls as before'),
                q('Khi sàn đã đỡ kiện hàng thì dây còn bị kéo căng không?', 'Once the floor holds the load, is the cable still pulled tight?')]
            ],
            q('Khi kiện hàng vừa đặt xuống sàn, lực kéo xuống ở đầu tay cần biến mất. Lúc này đối trọng ở tay ngắn kéo phía sau mạnh hơn nên đầu tay cần sẽ nhích lên một chút.',
              'Once the load rests on the floor, its downward pull at the jib tip disappears. The back counterweights then pull harder, making the jib tip rise slightly.'),
            { svg: figP3, alt: q('Cẩu tháp có móc trống ở đầu tay cần sau khi vừa đặt hàng xuống sàn, hỏi đầu tay cần nhích lên hay xuống.', 'Tower crane with empty hook at jib tip after placing load down, asking whether the tip shifts up or down.') }),
          {
            id: 'p8ct-p4', type: 'numeric', kind: 'compute',
            prompt: q(
              'Giả sử một cẩu chỉ chịu được moment của kiện hàng tới 1 200 kN·m; xe con đang ở cách thân 40 m. Kiện hàng nặng nhất được bao nhiêu tấn (1 tấn có trọng lượng 10 kN)?',
              'Suppose a crane allows a load moment up to 1 200 kN·m and the trolley sits 40 m from the mast. What is the heaviest load allowed in tonnes (1 t weighs 10 kN)?'
            ),
            figure: { svg: figP4, alt: q('Khung ghi mức chịu 1 200 kN·m, xe ở 40 m, 1 tấn bằng 10 kN, hỏi nâng tối đa mấy tấn.', 'Box showing 1 200 kN·m limit, trolley at 40 m, 1 t equals 10 kN, asking max load in tonnes.') },
            answer: 3, tolerance: 0, unit: q('tấn', 't'),
            commonErrors: [
              { value: 30, feedback: q('Con tìm đúng trọng lượng 30 kN rồi; đề hỏi đổi sang tấn (biết 1 tấn là 10 kN) nhé?', 'You found 30 kN correctly; remember to convert to tonnes (1 t is 10 kN)?') },
              { value: 120, feedback: q('Con mới chia cho 10 kN mà quên chia cho khoảng cách 40 m từ kiện tới thân cẩu nhé?', 'You divided by 10 kN but forgot to divide by the 40 m distance from the mast?') },
              { value: 4800, feedback: q('Muốn tìm lực từ moment và khoảng cách, ta chia hay nhân moment với 40 m?', 'To find force from moment and distance, should you divide or multiply by 40 m?') }
            ],
            wrongFeedback: q('Kiểm lại: lấy 1 200 kN·m chia cho khoảng cách 40 m ra lực theo kN, rồi chia cho 10 để đổi ra tấn nhé?', 'Recheck: divide 1 200 kN·m by 40 m to get force in kN, then divide by 10 to convert to tonnes?'),
            hint: q('Lấy 1 200 chia 40 được mấy kN? Với 1 tấn bằng 10 kN thì số kN đó ứng với mấy tấn?', 'What is 1 200 divided by 40 in kN? At 10 kN per tonne, how many tonnes is that?'),
            explain: q('Trọng lượng tối đa của kiện hàng ở 40 m là 1 200 : 40 = 30 kN. Vì 1 tấn có trọng lượng 10 kN nên khối lượng tối đa là 30 : 10 = 3 tấn.',
              'Maximum load weight at 40 m is 1 200 / 40 = 30 kN. Since 1 t weighs 10 kN, maximum mass is 30 / 10 = 3 t.')
          },
          {
            id: 'p8ct-p5', type: 'order', kind: 'explain',
            prompt: q(
              'Con xếp đúng 5 chặng của một chuyến cẩu hàng lên tầng cao.',
              'Put the 5 stages of one tower-crane lift to an upper floor in order.'
            ),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối bằng mũi tên cho câu sắp xếp năm chặng.', 'Five empty numbered boxes 1 to 5 linked by arrows for ordering five stages.') },
            items: [
              { text: q('Người trên công trường cân kiện hàng và tra bảng tải', 'Site workers weigh the load and check the load chart') },
              { text: q('Kiện hàng được buộc chắc vào móc cẩu', 'The load is rigged securely onto the crane hook') },
              { text: q('Tời kéo kiện hàng lên cao hơn các vật cản', 'The winch hoists the load higher than obstacles') },
              { text: q('Tay cần xoay, xe con chạy tới đúng chỗ', 'The jib swings and the trolley rolls to the spot') },
              { text: q('Kiện hàng được hạ xuống sàn và tháo dây', 'The load is lowered onto the floor and unhooked') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Cân và tra bảng tải -> buộc vào móc -> kéo lên cao hơn vật cản -> xoay tay cần và chạy xe con tới chỗ -> hạ xuống sàn và tháo dây.',
              'Weigh and check chart -> rig to hook -> hoist above obstacles -> swing and trolley to spot -> lower and unhook.')
          },
          mc('p8ct-p6', 'real-world',
            q('Bảng bốn cẩu giả sử: công trường cần tầm vươn ít nhất 50 m và nâng được ít nhất 2 tấn ở đầu tay cần. Chọn cẩu nào?',
              'Table of four supposed cranes: the site needs at least 50 m reach and at least 2 t tip capacity. Which crane fits?'),
            [
              [q('Cẩu A, vì nâng được tới 5,0 tấn ở đầu tay cần là khoẻ nhất bảng', 'Crane A, lifting 5.0 t at the tip, the strongest in the table'),
                q('Cẩu A nâng được 5,0 tấn nhưng tầm vươn 30 m có đạt ít nhất 50 m không?', 'Crane A lifts 5.0 t, yet does its 30 m reach meet the 50 m minimum?')],
              [q('Cẩu B, vì tầm vươn xa tới 70 m là dài nhất trong bốn cẩu', 'Crane B, reaching 70 m out, the longest jib of all four'),
                q('Cẩu B vươn tới 70 m nhưng đầu tay cần chỉ nâng 1,0 tấn có đạt 2 tấn không?', 'Crane B reaches 70 m, yet does 1.0 t at the tip meet the 2 t minimum?')],
              [q('Cẩu C, vươn 55 m và nâng 2,6 tấn ở đầu cần, đạt cả hai mức', 'Crane C: reaches 55 m and lifts 2.6 t at tip, meeting both'),
                q('Cẩu C đạt đồng thời hai mức: tầm vươn 55 m (≥ 50 m) và tải đầu cần 2,6 tấn (≥ 2 tấn).', 'Crane C meets both targets: 55 m reach (≥ 50 m) and 2.6 t tip load (≥ 2 t).'), true],
              [q('Cẩu D, vươn 40 m và nâng 1,8 tấn ở đầu cần, nằm ở mức giữa', 'Crane D, reaching 40 m and lifting 1.8 t in the middle'),
                q('So 40 m với 50 m và 1,8 tấn với 2 tấn xem cẩu D có đạt mức nào không?', 'Compare 40 m with 50 m and 1.8 t with 2 t—does Crane D pass either?')]
            ],
            q('Chỉ cẩu C đạt cả hai điều kiện: tầm vươn 55 m (≥ 50 m) và tải ở đầu tay cần 2,6 tấn (≥ 2 tấn). Cẩu A tầm ngắn (30 m), cẩu B tải đầu cần yếu (1,0 tấn), cẩu D trượt cả hai.',
              'Only Crane C meets both needs: 55 m reach (≥ 50 m) and 2.6 t tip load (≥ 2 t). Crane A is too short (30 m), B is too weak at the tip (1.0 t), and D fails both.'),
            { svg: figP6, alt: q('Bảng bốn cẩu giả sử: A 30 m và 5,0 tấn; B 70 và 1,0; C 55 và 2,6; D 40 và 1,8.', 'Table of four supposed cranes: A 30 m and 5.0 t; B 70 and 1.0; C 55 and 2.6; D 40 and 1.8.') })
        ]
      },

      apply: {
        intro: q(
          'Ba tình huống giả sử về bao cát dính mưa báo quá tải, mô hình cẩu bằng gỗ và lời em nhỏ đòi chui qua hàng rào xem cẩu.',
          'Three supposed cases on a rain-soaked sandbag overload, a wooden model crane fair test, and a sibling crossing a fence.'
        ),
        questions: [
          mc('p8ct-a1', 'real-world',
            q('Giả sử hai cẩu giống nhau nâng bao cát ghi 2 tấn ở 38 m; cẩu phải êm, cẩu trái báo quá mức; bao trái ngoài trời đêm qua mưa to. Nghi gì và kiểm sao?',
              'Suppose two identical cranes lift sandbags labeled 2 t at 38 m; right runs fine, left signals overload; left’s bag sat in heavy rain last night. What to suspect and test?'),
            [
              [q('Nghi cát bên trái ngấm nước mưa nặng quá 2 tấn; người lớn hạ xuống cân cả hai bao rồi đổi bao nâng thử', 'Suspect left sand soaked up water past 2 t; adults lower and weigh both bags, then swap bags between cranes'),
                q('Cân lại cả hai bao và đổi chéo bao giữa hai cẩu sẽ kiểm chứng ngay bao cát ướt đã nặng vượt 2 tấn hay cẩu bị lỗi.', 'Weighing both bags and swapping them between the two cranes checks directly whether wet sand exceeds 2 t.'), true],
              [q('Nghi chuông cẩu trái bị hư nên báo sai; thay chuông mới cho cẩu trái, sau đó nâng lại đúng bao cát ấy', 'Suspect a faulty alarm on the left; fit a new alarm there and then lift that very same sandbag again'),
                q('Thay chuông mà nó vẫn kêu thì sao? Đêm qua có chuyện gì chỉ xảy ra với bao bên trái?', 'What if the new alarm rings too? What happened last night to the left bag only?')],
              [q('Nghi cẩu trái đặt đối trọng thiếu; treo thêm bê tông cho cẩu trái tới khi hết báo rồi cho làm tiếp', 'Suspect too little counterweight on the left; add concrete until the alarm stops, then carry on working'),
                q('Hai cẩu giống nhau, hôm qua vẫn êm. Vậy cái gì mới khác đi: cẩu hay bao cát?', 'The cranes are alike and ran well before. So what is new: the crane or the bag?')],
              [q('Nghi mưa làm đất mềm nên cẩu trái bị nghiêng; chờ ba ngày cho đất khô hẳn rồi nâng lại đúng bao cát ấy xem sao', 'Suspect rain softened the ground and tilted the left crane; wait three dry days and then lift that same bag again'),
                q('Chờ ba ngày thì bao cát cũng khô theo. Khi ấy có phân biệt được là do đất hay do bao cát không?', 'In three days the sand dries too. Could you then tell the ground from the bag?')]
            ],
            q('Bao cát để ngoài trời gặp mưa to dễ ngấm nhiều nước nên nặng hơn hẳn con số 2 tấn ghi trên bao, làm moment vượt ngưỡng. Người lớn hạ hàng xuống, cân cả hai bao rồi đổi bao cho hai cẩu nâng thử để chắc chắn.',
              'Sand left out in heavy rain absorbs lots of water and weighs well over its 2 t label, pushing moment past the limit. Adults lower the load, weigh both bags, and swap them between cranes to confirm.'),
            { svg: figA1, alt: q('Hai cẩu cùng treo bao cát ở 38 m: cẩu trái bao dính mưa báo quá mức, cẩu phải chạy êm, hỏi nghi gì và kiểm sao.', 'Two cranes holding sandbags at 38 m: left rained-on bag overloads while right runs fine, asking what to suspect and test.') }),
          mc('p8ct-a2', 'real-world',
            q('Giả sử một nhóm dựng cẩu mô hình bằng gỗ, muốn biết treo vật xa hơn có làm mô hình dễ chúi hơn không. Bày thử sao cho công bằng?',
              'Suppose a group builds a wooden model crane to test if hanging a weight further out tips it more easily. How to run a fair test?'),
            [
              [q('Treo vật nhẹ ở gần trên mô hình gỗ nhẹ, còn treo vật nặng gấp đôi ở xa trên mô hình gỗ nặng hơn', 'Hang a light weight near on a light wood model and double weight far on a heavier wood model'),
                q('Đổi cả khối lượng vật, cỡ mô hình lẫn khoảng cách thì sao biết độ chúi là do khoảng cách?', 'Changing weight, model mass, and distance together hides whether distance caused the tipping.')],
              [q('Dùng cùng một mô hình nhưng lúc treo gần thì đặt nhẹ tay, còn lúc treo xa thì thả rơi mạnh từ trên cao', 'Use the same model, placing the near weight gently while dropping the far weight hard from above'),
                q('Thả rơi mạnh tạo thêm lực giật — phép so sánh giữa treo gần và treo xa có công bằng không?', 'Dropping the weight adds a sudden jerk—is that a fair comparison between near and far?')],
              [q('Chỉ thử treo đúng một lần ở đầu xa rồi nhìn bằng mắt đoán rằng treo gần chắc chắn sẽ đỡ chúi hơn', 'Test just once at the far tip and guess by eye that hanging near would surely tip less'),
                q('Không đo so sánh ở các khoảng cách khác nhau và không lặp lại vài lần thì có đủ bằng chứng không?', 'Without comparing different distances and repeating trials, do you have fair evidence?')],
              [q('Cùng một mô hình, cùng vật nặng, đối trọng, thả nhẹ như nhau; chỉ đổi khoảng cách; lặp vài lần', 'Same model, same weight, same counterweight, same gentle release; vary only distance; repeat several times each'),
                q('Giữ nguyên mô hình, vật nặng, đối trọng và cách thả nhẹ trên nhiều lần lặp, chỉ đổi khoảng cách là công bằng.', 'Holding model, weight, counterweight, and gentle release fixed across repeated trials while varying only distance is fair.'), true]
            ],
            q('Phép thử công bằng giữ nguyên một mô hình, cùng vật nặng, cùng đối trọng và cách thả nhẹ như nhau; chỉ thay đổi khoảng cách treo và lặp lại vài lần ở mỗi khoảng cách.',
              'A fair test keeps the same model, weight, counterweight, and gentle release, changing only hanging distance and repeating several trials at each distance.'),
            { svg: figA2, alt: q('Hai khung trung tính treo gần và treo xa, hỏi bày thử công bằng kiểm tra mô hình cẩu gỗ.', 'Two neutral frames for hung near and hung far, asking how to run a fair wooden model test.') }),
          {
            id: 'p8ct-a3', type: 'open', kind: 'explain',
            prompt: q(
              'Em nhỏ nói: "Mình chui qua hàng rào vô đứng dưới coi cẩu cho đã đi!". Con trả lời em thế nào?',
              'A younger sibling says: "Let’s sneak past the fence and stand right under the crane to watch!" How do you reply?'
            ),
            figure: { svg: figA3, alt: q('Khung trung tính ghi lời em nhỏ đòi chui qua hàng rào đứng dưới cẩu xem, hỏi con trả lời sao.', 'Neutral frame quoting sibling wanting to sneak past the fence under the crane, asking how you reply.') },
            points: [
              q('Ngăn ngay: tuyệt nhiên không chui qua hàng rào vào công trường đang làm việc.', 'Stop right away: never slip past safety fences into an active construction site.'),
              q('Kiện hàng nặng hàng tấn trên cao có thể rơi vật liệu hoặc vướng dây cáp cực nguy hiểm.', 'Multi-tonne loads overhead can drop debris or swing cables, causing grave harm.'),
              q('Muốn xem cẩu thì đứng hẳn bên ngoài hàng rào, cách xa vùng quay của tay cần.', 'Watch only from well outside the fence, far clear of the swinging jib.')
            ],
            model: q(
              'Không được đâu em ơi! Hàng rào công trường dựng lên để bảo vệ mình đó. Phía trên cẩu đang treo mấy tấn sắt đá, lỡ rơi vật liệu hay đứt cáp là nguy hiểm tới tính mạng ngay. Mình đứng hẳn bên ngoài hàng rào, cách xa vùng tay cần quay rồi nhìn từ xa thôi nhé.',
              'No, never! Site fences are there to keep us safe. Tons of steel and materials hang overhead—if anything drops or a cable snaps, it can be fatal. Let’s stay well outside the fence, far away from the swinging jib, and watch safely from a distance.'
            ),
            explain: q('Câu trả lời cần ngăn ngay việc chui rào, nêu rõ rủi ro rơi vật liệu nặng khi đứng dưới cẩu và gợi ý đứng quan sát an toàn từ xa ngoài hàng rào.',
              'A good reply stops fence-crossing immediately, explains the danger of heavy falling materials overhead, and suggests watching safely from well outside the fence.')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà: gác cây thước 30 cm lên cục tẩy ở vạch 10 cm; để một đồng xu ở vạch 30 cm, rồi thử xem phải để mấy đồng xu giống vậy ở đầu bên kia thì thước nằm ngang; ghi số đồng xu và khoảng cách mỗi bên; viết 2 câu nói vì sao số đồng xu hai bên khác nhau.',
          'At-home task: balance a 30 cm ruler on an eraser at the 10 cm mark; place one coin at the 30 cm mark, then test how many identical coins at the other end make the ruler level; record the coin count and distance on each side; write 2 sentences explaining why the coin counts differ.'
        )
      },

      review: {
        cards: [
          { id: 'p8ct-r1', front: q('Moment lực của kiện hàng treo trên cẩu tháp tính bằng gì?', 'How is the turning moment of a crane load calculated?'),
            back: q('Bằng lực (trọng lượng kiện hàng) nhân với khoảng cách từ thân cẩu tới chỗ treo.', 'Force (weight of the load) multiplied by its horizontal distance from the mast.') },
          { id: 'p8ct-r2', front: q('Các khối bê tông treo ở tay ngắn phía sau cẩu tháp gọi là gì và làm việc gì?', 'What are the concrete blocks on the short back arm called, and what do they do?'),
            back: q('Gọi là đối trọng; chúng tạo moment quay ngược chiều để cân lại kiện hàng phía trước.', 'Counterweights; they create an opposite turning moment to balance the front load.') },
          { id: 'p8ct-r3', front: q('Vì sao càng ra gần đầu tay cần, tải trọng cho phép của cẩu càng nhỏ?', 'Why does allowed load shrink closer to the jib tip?'),
            back: q('Vì khoảng cách tới trục quay lớn hơn, chỉ cần tải nhẹ hơn đã chạm ngưỡng moment tối đa.', 'Distance to the pivot is larger, so a lighter load already reaches the maximum safe moment.') },
          { id: 'p8ct-r4', front: q('Mẫu cẩu tháp tay cần 70 m nâng được bao nhiêu gần thân và ở đầu tay cần?', 'How much can the real 70 m crane lift near the mast versus at the tip?'),
            back: q('Gần thân nâng tới 12 tấn, còn ra tới đầu tay cần 70 m chỉ còn khoảng 3,2 tấn.', 'Up to 12 t near the mast, dropping to about 3.2 t out at the 70 m tip.') },
          { id: 'p8ct-r5', front: q('Cần nhớ quy tắc an toàn nào khi đi ngang công trường có cẩu tháp?', 'What safety rules apply near a construction site with a tower crane?'),
            back: q('Không vào công trường, không đứng hay đi dưới vật đang cẩu, đi đường khác khi gặp rào và tránh xa lúc dông gió.', 'Never enter sites or walk under loads; detour around fences and stay clear during windy storms.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
