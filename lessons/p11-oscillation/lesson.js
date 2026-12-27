/* Lesson: p11-oscillation — Dao động điều hoà: biên độ, chu kì, tần số, gia tốc, năng lượng (Vật lí 11, Chương I, Bài 1–3 và 5). */
/* Kiến thức chuẩn của chương trình Vật lí 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p11-oscillation/swing-lab'].model, D = M.draw;
  var path = D.path, dot = D.dot, r1 = D.r1;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#b45309', GREY = '#94a3b8';
  function nb(s) { return s.replace(/(\d) (kN|N|km\/h|m\/s²|m\/s|km|cm|kg|m|s|giây|seconds?)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, nb(vi), nb(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, nb(s), nb(s), { size: size || 22, weight: 800, fill: fill || INK }); }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 6); }
  function ground(y, c) { return path('M12,' + y + ' H388', c || GREY, 4); }
  function person(x, y, c) { return dot(x, y - 40, 8, '#f2c79b') + path('M' + x + ',' + (y - 30) + ' V' + (y - 14), c, 10, ' stroke-linecap="round"') + path('M' + (x - 6) + ',' + y + ' L' + x + ',' + (y - 13) + ' L' + (x + 6) + ',' + y, INK, 4, ' stroke-linejoin="round"'); }

  function big(x, y, s, fill, size) { return S.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function tile(x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="' + (c || '#fff') + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  var wave = M.wave, spring = M.spring, block = M.block, r1 = M.draw.r1;
  /** Pendulum: pivot, length in pixels, angle in degrees (right is plus). */
  function bobAt(x, y, l, a) { return [r1(x + l * Math.sin(a * Math.PI / 180)), r1(y + l * Math.cos(a * Math.PI / 180))]; }
  function pend(x, y, l, a, c, r) { var b = bobAt(x, y, l, a); return path('M' + x + ',' + y + ' L' + b[0] + ',' + b[1], INK, 3) + '<circle cx="' + b[0] + '" cy="' + b[1] + '" r="' + (r || 12) + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function beam(x, y, w) { return path('M' + (x - w) + ',' + y + ' h' + 2 * w, INK, 7); }

  var figHook = card(beam(100, 14, 46) + beam(300, 14, 46) + pend(100, 14, 86, 14, '#fda4af') + pend(100, 14, 86, -14, '#ffe4e6') + pend(300, 14, 86, 36, '#93c5fd') + pend(300, 14, 86, -36, '#dbeafe') + lab(100, 142, 'em đu nhẹ', 'a gentle swing', RED) + lab(300, 142, 'anh đu mạnh', 'a big swing', BLUE), 178);

  /* learning part 1 */
  var figBack = card(path('M20,40 V92 H380', INK, 5) + spring(23, 258, 66) + block(280, 67) + path('M180,92 v14 M280,92 v14 M80,92 v14', INK, 3) + go(250, 28, 110, 28, RED) + go(110, 14, 250, 14, RED) + lab(180, 130, 'vị trí cân bằng', 'the resting place'), 166);
  var figAmp = card(path('M50,14 V122', INK, 3) + path('M50,68 H380', INK, 3) + wave(50, 68, 300, 44, 1.5, '#2563eb', 5) + path('M250,68 V24', RED, 7) + big(250, 100, 'A', RED, 30) + lab(200, 150, 'biên độ A', 'amplitude A', RED), 186);
  var figT = card(path('M50,14 V122', INK, 3) + path('M50,74 H380', INK, 3) + wave(50, 74, 300, 40, 2, '#2563eb', 5) + path('M50,18 H200', RED, 6) + path('M50,10 v16 M200,10 v16', RED, 4) + big(236, 38, 'T', RED, 30) + lab(200, 146, 'một chu kì T', 'one period T', RED), 182);

  /* learning part 2 */
  var figPull = card(path('M20,40 V92 H380', INK, 5) + spring(23, 298, 66) + block(320, 67) + path('M180,92 v14 M320,92 v14', INK, 3) + go(300, 26, 200, 26, RED) + big(346, 30, 'F, a', RED, 26) + go(186, 122, 314, 122, BLUE) + lab(250, 150, 'lệch x', 'offset x', BLUE), 186);
  var figFast = card(beam(200, 14, 50) + pend(200, 14, 88, 44, '#dbeafe') + pend(200, 14, 88, -44, '#dbeafe') + pend(200, 14, 88, 0, '#93c5fd') + go(222, 104, 270, 104, GREEN) + lab(200, 142, 'nhanh nhất', 'fastest', GREEN) + lab(70, 104, 'dừng', 'stops', RED) + lab(334, 104, 'dừng', 'stops', RED), 178);
  var figRound = card('<circle cx="100" cy="74" r="54" fill="none" stroke="#94a3b8" stroke-width="4"/>' + dot(138, 36, 10, RED) + go(100, 74, 132, 42, INK) + path('M138,36 H262', '#94a3b8', 2.5) + path('M270,20 V128', INK, 4) + dot(270, 36, 10, BLUE) + go(300, 60, 300, 28, BLUE) + go(300, 88, 300, 120, BLUE) + lab(100, 154, 'đi tròn đều', 'steady circle', RED) + lab(290, 154, 'bóng lên xuống', 'its shadow', BLUE), 190);

  /* learning part 3 */
  function bars(x, k, p) { return '<rect x="' + (x - 26) + '" y="' + (112 - k) + '" width="22" height="' + k + '" fill="#86efac" stroke="' + INK + '" stroke-width="2.5"/><rect x="' + (x + 4) + '" y="' + (112 - p) + '" width="22" height="' + p + '" fill="#fda4af" stroke="' + INK + '" stroke-width="2.5"/>'; }
  var figEnergy = card(path('M20,112 H380', INK, 3) + bars(76, 3, 52) + bars(200, 52, 3) + bars(324, 3, 52) + lab(76, 138, 'mép', 'edge') + lab(200, 138, 'giữa', 'middle') + lab(324, 138, 'mép kia', 'far edge') + lab(110, 26, 'thế năng', 'potential', RED) + lab(290, 26, 'động năng', 'kinetic', GREEN), 174);
  var figLength = card(beam(90, 14, 40) + beam(280, 14, 40) + pend(90, 14, 34, 24, '#fda4af') + pend(280, 14, 104, 24, '#93c5fd') + big(160, 46, '1 s', RED, 28) + big(362, 60, '2 s', BLUE, 28) + lab(90, 90, 'ngắn', 'short', RED) + lab(230, 146, 'dài gấp bốn', 'four times longer', BLUE), 182);

  /* questions */
  function beat(x, y, n, w, c) { var d = 'M' + x + ',' + y, i; for (i = 0; i < n; i++) d += ' h' + r1(w * 0.4) + ' l' + r1(w * 0.1) + ',-30 l' + r1(w * 0.12) + ',46 l' + r1(w * 0.1) + ',-16 h' + r1(w * 0.28); return path(d, c, 4); }
  var figC1 = card(beat(30, 46, 2, 110, BLUE) + beat(30, 118, 4, 55, RED) + lab(320, 46, 'ngồi yên', 'at rest', BLUE) + lab(320, 118, 'vừa chạy', 'after a run', RED), 152);
  var figC2 = card(path('M20,30 V92 H380', INK, 5) + spring(23, 298, 66) + block(320, 67) + big(320, 34, 'v = 0', BLUE, 26) + big(200, 34, 'a = 0 ?', RED, 26) + path('M180,92 v14 M320,92 v14', INK, 3), 116);
  var figP1 = card(beam(120, 14, 50) + pend(120, 14, 84, -32, '#dbeafe') + pend(120, 14, 84, 32, '#93c5fd') + go(92, 112, 150, 112, RED) + '<circle cx="300" cy="62" r="40" fill="#fff" stroke="' + INK + '" stroke-width="4"/>' + big(300, 72, '1 s', RED, 28) + path('M300,22 v-10', INK, 7), 132);
  var figP2 = card(beam(110, 14, 46) + beam(290, 14, 46) + pend(110, 14, 78, 24, '#93c5fd', 11) + pend(290, 14, 78, 24, '#fda4af', 22) + big(62, 92, 'm', BLUE, 28) + big(236, 92, '4 m', RED, 28), 124);
  var figP3 = card(tile(20, 14, 170, 110, '#1e293b') + tile(210, 14, 170, 110, '#1e293b') + path('M40,30 V108', '#fff', 5) + spring(42, 112, 68, '#fde047') + '<circle cx="136" cy="68" r="20" fill="#fff" stroke="#93c5fd" stroke-width="5"/>' + path('M250,30 h90', '#fff', 5) + path('M295,30 q-30,20 6,38 q24,10 14,24', '#fde047', 3) + '<circle cx="322" cy="98" r="11" fill="#fda4af" stroke="#fff" stroke-width="3"/>' + lab(105, 150, 'ghế lò xo', 'spring chair') + lab(295, 150, 'con lắc dây', 'string and bob'), 186);
  var figP4 = card(path('M40,30 V92 H360', INK, 5) + spring(43, 178, 66) + block(200, 67) + go(222, 24, 290, 24, RED) + go(178, 24, 110, 24, RED) + big(250, 124, '8 cm', RED, 26) + big(150, 124, '8 cm', RED, 26) + path('M200,92 v14 M290,92 v14 M110,92 v14', INK, 3), 136);
  function small(x, at, dir) { var c = x + 47 + at * 22; return tile(x, 12, 94, 92, '#f8fafc') + path('M' + (x + 6) + ',80 h82 M' + (x + 47) + ',80 v10', INK, 3) + '<rect x="' + (c - 13) + '" y="52" width="26" height="26" rx="5" fill="#93c5fd" stroke="' + INK + '" stroke-width="2.5"/>' + (dir ? go(x + 47 - dir * 20, 34, x + 47 + dir * 20, 34, RED) : ''); }
  var figP5 = card(small(6, 0, -1) + small(104, 1, 0) + small(202, 0, 1) + small(300, -1, 0) + ['A', 'B', 'C', 'D'].map(function (s, i) { return big(53 + i * 98, 134, s, INK, 26); }).join(''), 150);
  var figP6 = card(path('M40,40 V92 H360', INK, 5) + spring(43, 178, 66) + block(200, 67) + go(226, 66, 290, 66, GREEN) + big(328, 76, 'v ?', GREEN, 28) + S.t(200, 126, 'x = 20cos(5t)', 'x = 20cos(5t)', { size: 26, weight: 800, fill: BLUE }), 144);
  var figA1 = card(tile(60, 10, 100, 130, '#fde68a') + '<circle cx="110" cy="44" r="25" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + path('M110,44 V28 M110,44 h12', INK, 4) + path('M110,72 V122', INK, 3) + '<circle cx="110" cy="112" r="13" fill="#f59e0b" stroke="' + INK + '" stroke-width="3"/>' + dot(110, 132, 5, INK) + go(180, 126, 138, 130, RED) + lab(262, 118, 'ốc chỉnh', 'the nut', RED) + lab(270, 50, 'chạy chậm', 'runs slow', INK), 154);
  var figA2 = card(beam(100, 14, 44) + pend(100, 14, 80, 32, '#93c5fd') + go(128, 104, 100, 112, RED) + path('M220,30 q80,150 160,0', INK, 5) + '<circle cx="342" cy="66" r="12" fill="#fda4af" stroke="' + INK + '" stroke-width="3"/>' + go(326, 60, 306, 84, RED) + lab(80, 146, 'con lắc', 'pendulum') + lab(300, 146, 'bi trong bát', 'ball in a bowl'), 182);
  var figA3 = card(beam(90, 14, 50) + pend(90, 14, 88, 30, '#fda4af') + pend(90, 14, 88, -30, '#ffe4e6') + tile(200, 20, 160, 44, '#fff') + tile(200, 78, 160, 44, '#dcfce7') + big(280, 51, '1 T', RED, 27) + big(280, 109, '10 T', GREEN, 27), 136);
  var figSummary = card(path('M20,20 V112 M20,66 H220', INK, 3) + wave(20, 66, 190, 40, 1.5, '#2563eb', 5) + path('M146.7,66 V26', RED, 6) + big(147, 94, 'A', RED, 26) + beam(310, 14, 40) + pend(310, 14, 84, 28, '#93c5fd') + go(340, 108, 306, 114, RED) + lab(110, 140, 'đồ thị', 'the graph') + lab(310, 146, 'kéo về giữa', 'pull to middle', RED), 182);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p11-oscillation',
    version: 1,
    minutes: 40,
    summary: q('Con nhìn xích đu, lò xo, con lắc và đọc ra biên độ, chu kì, lực kéo về.', 'Watch swings, springs and pendulums, and read off amplitude, period and the pull back to the middle.'),
    terms: [q('dao động điều hoà', 'simple harmonic motion'), q('biên độ', 'amplitude'), q('chu kì', 'period'), q('tần số', 'frequency')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-27', title: q('Vật lí 11, Bài 1: Dao động điều hoà', 'Grade 11 physics: simple harmonic motion (Vietnamese)'), url: 'https://www.youtube.com/watch?v=BwEL6Ot0sD8' },
      { kind: 'video', lang: 'en', source: 'CrashCourse', verified: '2026-12-27', title: q('Dao động điều hoà (tiếng Anh)', 'Simple Harmonic Motion: Crash Course Physics #16'), url: 'https://www.youtube.com/watch?v=jxstE6A_CYQ' }
    ],
    steps: {
      hook: {
        scenario: q('Hai chiếc xích đu dây dài như nhau. Em đu nhè nhẹ, anh đu mạnh hơn. Cả hai bắt đầu cùng lúc từ phía sau.', 'Two swings have ropes of the same length. The little one swings gently, the big one harder. Both start together from the back.'),
        prompt: q('Ai quay lại chỗ xuất phát trước?', 'Who gets back to the start first?'),
        figure: { svg: figHook, alt: q('Hai xích đu dài bằng nhau, một cái đu hẹp, một cái đu rộng.', 'Two swings of equal length, one with a narrow arc, one with a wide arc.') },
        options: [
          { text: q('Em, vì quãng đường ngắn hơn', 'The little one, with less far to go') },
          { text: q('Anh, vì đu nhanh hơn', 'The big one, who moves faster') },
          { text: q('Gần như cùng lúc', 'Almost at the same moment') }
        ],
        answer: 2,
        reveal: q('Gần như cùng lúc. Anh đi xa hơn, nhưng cũng bị kéo về mạnh hơn nên đi nhanh hơn, vừa đủ để bù. Nhờ vậy con lắc mới làm được đồng hồ: đu rộng hay hẹp chút ít, nhịp vẫn đều. Bài này học cách tả thứ nhịp ấy.', 'Almost together. The big one travels further, but is also pulled back harder and so moves faster, just enough to make up for it. That is why a pendulum can run a clock: a little wider or narrower, the beat stays even. This lesson is about describing that beat.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p11-oscillation/swing-lab',
        tasks: [
          { id: 'p11os-t1', auto: true, text: q('Mở Đọc đồ thị. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Read the graph. Get 4 cases right on the first guess.') },
          { id: 'p11os-t2', auto: true, text: q('Mở Vật đang ở đâu? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where is the block? Get 4 cases right on the first guess.') },
          { id: 'p11os-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: quanh con có gì cứ đi qua đi lại đều đặn?', 'Answer for yourself, then tick: what around you keeps going to and fro at a steady beat?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Ba con số tả một nhịp', 'Three numbers for a beat'),
            items: [
              { svg: figBack, alt: q('Vật gắn lò xo đi qua lại quanh vạch giữa.', 'A block on a spring goes to and fro about a middle mark.'), text: q('**Dao động** là chuyển động qua lại quanh một chỗ cân bằng. Khoảng lệch khỏi chỗ ấy gọi là **li độ** x.', 'An **oscillation** is a to-and-fro motion about a resting place. How far off it is, is the **displacement** x.') },
              { svg: figAmp, alt: q('Đồ thị hình sóng, biên độ đo từ trục giữa lên đỉnh.', 'A wavy graph with amplitude measured from the middle line to a peak.'), text: q('Vẽ x theo thời gian được đường lượn sóng. **Biên độ** A là độ lệch lớn nhất, đo từ giữa ra mép.', 'Plot x against time and you get a wavy line. **Amplitude** A is the biggest offset, from middle to edge.') },
              { svg: figT, alt: q('Một chu kì là khoảng giữa hai đỉnh liền nhau.', 'One period lies between two neighbouring peaks.'), text: q('**Chu kì** T là thời gian đi trọn một vòng. **Tần số** f là số vòng mỗi giây (Hz): f = 1/T.', '**Period** T is the time for one full cycle. **Frequency** f is cycles per second: f = 1/T, in hertz (Hz).') }
            ]
          },
          { type: 'check', question: mc('p11os-c1', 'predict',
            q('Ngồi yên, tim Lan đập 75 nhịp mỗi phút. Vừa chạy xong, tim đập 150 nhịp mỗi phút. Chu kì của nhịp tim thay đổi ra sao?', 'At rest, Lan’s heart beats 75 times a minute. After a run it beats 150 times a minute. How does the period of the heartbeat change?'),
            [
              [q('Tăng gấp đôi, vì tim đập nhanh hơn', 'It doubles, since the heart beats faster'), q('Đập nhanh thì mỗi nhịp kéo dài ra hay ngắn lại?', 'With a faster beat, does each beat take more or less time?')],
              [q('Giảm còn một nửa', 'It drops to half of what it was'), q('Từ 0,8 giây xuống 0,4 giây mỗi nhịp.', 'From 0.8 seconds down to 0.4 seconds a beat.'), true],
              [q('Không đổi, vì vẫn là trái tim ấy', 'No change, since it is the same heart'), q('Trong cùng một phút, số nhịp có như cũ không?', 'Is the number of beats in a minute the same?')],
              [q('Giảm đi 75 giây', 'It drops by 75 seconds'), q('75 ở đây đếm nhịp hay đếm giây?', 'Does 75 count beats or seconds here?')]
            ],
            q('Đồng hồ thông minh cũng đo thế: đếm thời gian giữa hai nhịp rồi suy ra số nhịp mỗi phút.', 'Smart watches do the same: they time the gap between beats and work out the beats per minute.'),
            { svg: figC1, alt: q('Nhịp tim lúc ngồi yên thưa, lúc vừa chạy dày gấp đôi.', 'Heartbeats at rest are spread out; after a run they are twice as dense.') }) },
          {
            type: 'chain',
            title: q('Vì sao cứ quay lại mãi?', 'Why does it keep coming back?'),
            items: [
              { svg: figPull, alt: q('Vật lệch phải, lực và gia tốc hướng về bên trái.', 'The block is off to the right; force and acceleration point left.'), text: q('Lệch càng xa, **lực kéo về** càng mạnh và luôn hướng vào giữa. Gia tốc ngược dấu li độ: a = −ω²x.', 'The further off, the stronger the **pull back**, always towards the middle. So acceleration has the opposite sign: a = −ω²x.') },
              { svg: figFast, alt: q('Con lắc dừng ở hai mép, nhanh nhất khi qua giữa.', 'A pendulum stops at both edges and is fastest in the middle.'), text: q('Ở hai mép vật dừng trong chớp mắt. Qua giữa nó nhanh nhất, với tốc độ ωA, nên trớn đưa nó sang bên kia.', 'At the edges it stops for an instant. In the middle it is fastest, at speed ωA, and coasts on across.') },
              { svg: figRound, alt: q('Điểm đi tròn đều, bóng của nó lên xuống trên tường.', 'A point goes steadily round; its shadow moves up and down a wall.'), text: q('Bóng một điểm đi tròn đều cũng dao động thế: x = A cos(ωt + φ). **Tần số góc** ω = 2π/T.', 'The shadow of a point going steadily round moves so: x = A cos(ωt + φ). **Angular frequency** ω = 2π/T.') }
            ]
          },
          { type: 'check', question: mc('p11os-c2', 'explain',
            q('Nam nói: “Ở mép, vật đứng lại, vận tốc bằng 0 thì gia tốc cũng bằng 0.” Lí do nào cho thấy Nam sai?', 'Nam says: “At the edge the block stops. Velocity is 0, so acceleration is 0 too.” Which reason shows Nam is wrong?'),
            [
              [q('Ở mép, vật thật ra vẫn đang chạy rất nhanh', 'At the edge the block is really still very fast'), q('Muốn đổi chiều, vật có phải dừng một thoáng không?', 'To turn round, must it stop for an instant?')],
              [q('Vì gia tốc luôn bằng vận tốc', 'Because acceleration always equals velocity'), q('Gia tốc cho biết vận tốc lớn bao nhiêu, hay thay đổi ra sao?', 'Does acceleration tell how big velocity is, or how it changes?')],
              [q('Nếu thế, vật sẽ nằm luôn ở mép', 'If so, it would stay at the edge for good'), q('Vận tốc bằng 0 mà không đổi thì mãi bằng 0.', 'A velocity of zero that never changes stays zero.'), true],
              [q('Vì ở mép không có lực nào', 'Because no force acts at the edge'), q('Lò xo ở mép đang giãn nhiều nhất hay ít nhất?', 'At the edge, is the spring stretched the most or the least?')]
            ],
            q('Quả bóng ném thẳng lên cũng vậy: ở điểm cao nhất nó dừng, nhưng vẫn bị kéo xuống.', 'A ball thrown straight up is the same: it stops at the top yet is still pulled down.'),
            { svg: figC2, alt: q('Vật ở mép phải, v = 0, còn a = 0 bị đặt dấu hỏi.', 'The block at the right edge, v = 0, with a = 0 in doubt.') }) },
          {
            type: 'chain',
            title: q('Năng lượng và chiều dài', 'Energy and length'),
            items: [
              { svg: figEnergy, alt: q('Ở mép toàn thế năng, ở giữa toàn động năng.', 'At the edges it is all potential energy, in the middle all kinetic.'), text: q('Ở mép là thế năng, ở giữa là động năng, đổi qua đổi lại. Không có ma sát thì tổng không đổi.', 'Potential energy at the edges, kinetic in the middle, swapping back and forth. Without friction the total stays the same.') },
              { svg: figLength, alt: q('Con lắc ngắn 1 giây, con lắc dài gấp bốn 2 giây.', 'A short pendulum takes 1 second; one four times longer takes 2 seconds.'), text: q('Con lắc dây đu hẹp có chu kì tuỳ vào chiều dài. Dây dài gấp bốn thì chu kì chỉ gấp đôi.', 'For small swings, a pendulum’s period depends on its length. Four times longer gives only twice the period.') }
            ]
          },
          { type: 'callout', kind: 'model', text: q('Không ma sát, đu góc nhỏ: đó là mô hình. Xích đu thật yếu dần rồi dừng. Bài sau sẽ kể vì sao.', 'No friction, small angles: that is the model. A real swing dies down and stops. The next lesson tells why.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Đồ thị dao động với biên độ, và con lắc bị kéo về giữa.', 'An oscillation graph with its amplitude, and a pendulum pulled to the middle.') },
        keyPoints: [
          { svg: figAmp, alt: q('Biên độ.', 'Amplitude.'), text: q('Biên độ đo từ giữa ra mép.', 'Amplitude runs from middle to edge.') },
          { svg: figT, alt: q('Chu kì.', 'Period.'), text: q('Chu kì là một vòng trọn; f = 1/T.', 'A period is one full cycle; f = 1/T.') },
          { svg: figPull, alt: q('Lực kéo về.', 'The pull back.'), text: q('Lệch càng xa, kéo về càng mạnh.', 'The further off, the stronger the pull back.') }
        ],
        links: [
          { lesson: 'p10-circular', note: q('Nhìn ngang một vật đi tròn đều sẽ thấy dao động điều hoà.', 'Seen edge-on, steady circular motion is simple harmonic motion.') },
          { lesson: 'p10-energy', note: q('Động năng và thế năng đổi qua lại, cơ năng giữ nguyên.', 'Kinetic and potential energy swap while the total stays put.') }
        ]
      },
      practice: {
        questions: [
          mc('p11os-p1', 'find-error',
            q('Tú bấm đồng hồ lúc con lắc ở mép trái, dừng bấm lúc nó tới mép phải, được 1 giây. Tú ghi: “Chu kì 1 giây.” Tú sai ở đâu?', 'Tu starts the timer when the pendulum is at the left edge and stops when it reaches the right edge: 1 second. Tu writes: “Period 1 second.” What is wrong?'),
            [
              [q('Phải bắt đầu bấm từ mép phải', 'Tu had to start from the right edge'), q('Bấm từ mép phải sang mép trái có ra số khác không?', 'Would timing right to left give a different number?')],
              [q('Phải đẩy mạnh hơn mới đo được', 'Tu had to push harder to measure it'), q('Đu mạnh hơn chút có đổi chu kì không?', 'Does a slightly bigger swing change the period?')],
              [q('Phải nhân với chiều dài sợi dây', 'Tu had to multiply by the string’s length'), q('Nhân giây với mét có ra giây không?', 'Do seconds times metres give seconds?')],
              [q('Mới được nửa vòng, còn lượt về', 'That is only half; the way back is missing'), q('Trọn vòng là trở lại chỗ cũ: 2 giây.', 'A full cycle ends where it began: 2 seconds.'), true]
            ],
            q('Nhiều đồng hồ quả lắc đứng dùng đúng con lắc này: mỗi tiếng “tích” là một lượt, 1 giây.', 'Many grandfather clocks use just such a pendulum: each “tick” is one way across, 1 second.'),
            { svg: figP1, alt: q('Con lắc đi từ trái sang phải, đồng hồ chỉ 1 giây.', 'A pendulum goes from left to right; the timer shows 1 second.') }),
          mc('p11os-p2', 'what-if',
            q('Con lắc dây đang đu đều. Thay quả nặng bằng quả nặng gấp bốn, dây giữ nguyên chiều dài. Chu kì sẽ thế nào?', 'A pendulum swings steadily. Swap the bob for one four times heavier on a string of the same length. What happens to the period?'),
            [
              [q('Dài gấp bốn', 'Four times as long'), q('Quả nặng gấp bốn khó đẩy hơn, nhưng Trái Đất hút nó mạnh gấp mấy?', 'It is harder to move, but how many times harder does the Earth pull it?')],
              [q('Ngắn hơn, vì quả nặng rơi nhanh hơn', 'Shorter, because heavy things fall faster'), q('Không có gió cản, búa và lông chim rơi thế nào?', 'With no air drag, how do a hammer and a feather fall?')],
              [q('Vẫn y như lúc trước', 'It stays the same'), q('Hút mạnh gấp bốn, ì gấp bốn: bù nhau vừa hết.', 'Four times the pull, four times the inertia: they cancel.'), true],
              [q('Dài gấp đôi', 'Twice as long'), q('Gấp đôi là khi đổi chiều dài dây. Ở đây dây có đổi không?', 'Doubling comes from a change of length. Did the length change?')]
            ],
            q('Lò xo thì khác: vật nặng hơn dao động chậm hơn, vì lực lò xo không tăng theo khối lượng.', 'A spring is different: a heavier block is slower, as the spring’s force does not grow with mass.'),
            { svg: figP2, alt: q('Hai con lắc cùng chiều dài, quả nặng m và 4 m.', 'Two pendulums of the same length with bobs m and 4 m.') }),
          mc('p11os-p3', 'explain',
            q('Trên trạm vũ trụ, phi hành gia theo dõi cân nặng bằng cách ngồi lên ghế lò xo rồi đo chu kì. Vì sao không treo mình như con lắc dây?', 'On a space station, astronauts track their mass by sitting on a spring chair and timing its period. Why not hang like a pendulum?'),
            [
              [q('Vì dây ngoài vũ trụ hay bị đứt', 'Because strings often snap in space'), q('Trên trạm, dây có phải gánh sức nặng nào không?', 'Does a string carry any weight up there?')],
              [q('Vì ở đó chỉ có lò xo kéo về được', 'Because only the spring can pull back there'), q('Con lắc dây cần trọng lực kéo về; trên trạm nó chỉ trôi.', 'A pendulum needs gravity to pull it back; up there it just drifts.'), true],
              [q('Vì lò xo nhẹ hơn dây', 'Because springs are lighter than string'), q('Thứ nhẹ hơn có giúp vật quay lại giữa không?', 'Does being light bring anything back to the middle?')],
              [q('Vì con lắc dây đu quá nhanh, không ai kịp đếm nổi', 'Because a pendulum swings too fast for anyone to count'), q('Không có gì kéo về thì nó có đu không?', 'With nothing pulling back, does it swing at all?')]
            ],
            q('Người càng nặng thì ghế lắc càng chậm. Đo chu kì là tính ra khối lượng.', 'The heavier the person, the slower the chair rocks. Time it and you get the mass.'),
            { svg: figP3, alt: q('Ghế gắn lò xo và con lắc dây trôi lơ lửng.', 'A chair on a spring, and a pendulum floating with a slack string.') }),
          {
            id: 'p11os-p4', type: 'numeric', kind: 'compute',
            prompt: q('Vật gắn lò xo có biên độ 8 cm, chu kì 3 giây. Trong 12 giây, nó đi được tổng quãng đường bao nhiêu?', 'A block on a spring has amplitude 8 cm and period 3 seconds. How far does it travel in all in 12 seconds?'),
            figure: { svg: figP4, alt: q('Vật ở giữa, mỗi bên lệch được 8 cm.', 'The block in the middle, able to move 8 cm each way.') },
            answer: 128, tolerance: 0, unit: q('cm', 'cm'),
            commonErrors: [
              { value: 64, feedback: q('Con mới tính lượt đi. Mỗi vòng còn lượt về.', 'You counted only one way. Each cycle also has a way back.') },
              { value: 32, feedback: q('Một vòng dài hơn một biên độ nhiều.', 'One cycle is much longer than one amplitude.') },
              { value: 384, feedback: q('Trong 12 giây có mấy vòng? Nhớ chia cho chu kì.', 'How many cycles are in 12 seconds? Remember to divide by the period.') }
            ],
            wrongFeedback: q('Một vòng đi qua mấy lần biên độ? Có mấy vòng?', 'How many amplitudes make a cycle? How many cycles are there?'),
            hint: q('Một vòng: ra mép, về giữa, sang mép kia, về giữa. Bốn lần biên độ.', 'One cycle: out, back, out the other side, back. Four amplitudes.'),
            explain: q('Có 12 : 3 = 4 vòng, mỗi vòng 4 × 8 = 32 cm, cộng lại 128 cm.', '12 ÷ 3 = 4 cycles, each 4 × 8 = 32 cm, making 128 cm in all.')
          },
          {
            id: 'p11os-p5', type: 'order', kind: 'predict',
            prompt: q('Kéo vật ra mép phải rồi thả. Mũi tên chỉ chiều chạy. Xếp bốn hình theo thứ tự xảy ra trong một vòng.', 'The block is pulled to the right edge and let go. Arrows show which way it moves. Put the four pictures in order for one cycle.'),
            figure: { svg: figP5, alt: q('A: ở giữa, chạy sang trái. B: ở mép phải, đứng. C: ở giữa, chạy sang phải. D: ở mép trái, đứng.', 'A: middle, moving left. B: right edge, still. C: middle, moving right. D: left edge, still.') },
            items: [
              { text: q('Hình B', 'Picture B') },
              { text: q('Hình A', 'Picture A') },
              { text: q('Hình D', 'Picture D') },
              { text: q('Hình C', 'Picture C') }
            ],
            wrongFeedback: q('Bắt đầu ở mép phải. Từ đó vật chỉ có thể chạy về phía nào?', 'It begins at the right edge. Which way can it move from there?'),
            hint: q('Qua giữa hai lần, mỗi lần một chiều.', 'It passes the middle twice, once each way.'),
            explain: q('Mỗi chặng dài một phần tư chu kì. Cùng ở giữa nhưng khác chiều chạy là hai lúc khác nhau.', 'Each stage lasts a quarter of a period. Same place, opposite direction: two different moments.')
          },
          mc('p11os-p6', 'compute',
            q('Li độ của vật là x = 20cos(5t), x tính bằng cm, t bằng giây. Tốc độ lớn nhất của vật là bao nhiêu?', 'A block has displacement x = 20cos(5t), with x in cm and t in seconds. What is its greatest speed?'),
            [
              [q('100 cm/s', '100 cm/s'), q('Tốc độ lớn nhất là ωA = 5 × 20, lúc qua giữa.', 'The top speed is ωA = 5 × 20, in the middle.'), true],
              [q('4 cm/s', '4 cm/s'), q('Dao động nhanh hơn thì tốc độ lớn hơn. Vậy nhân hay chia?', 'A quicker beat means more speed. So multiply or divide?')],
              [q('20 cm/s', '20 cm/s'), q('20 là quãng lệch xa nhất, tính bằng cm.', '20 is the greatest offset, in cm.')],
              [q('500 cm/s', '500 cm/s'), q('Con bình phương ω rồi. Đó là công thức của gia tốc.', 'You squared ω. That is the rule for acceleration.')]
            ],
            q('Còn gia tốc lớn nhất là ω²A, đạt được ở hai mép.', 'The greatest acceleration is ω²A, reached at the two edges.'),
            { svg: figP6, alt: q('Vật qua giữa, vận tốc chưa biết, x = 20cos(5t).', 'The block passes the middle at an unknown speed, x = 20cos(5t).') })
        ]
      },
      apply: {
        intro: q('Đồng hồ của ông, bi lăn trong bát, xích đu ngoài sân: cùng một thứ nhịp.', 'Grandpa’s clock, a ball in a bowl, the swing in the yard: all one kind of beat.'),
        questions: [
          mc('p11os-a1', 'real-world',
            q('Đồng hồ quả lắc của ông mỗi ngày chậm vài phút. Dưới quả lắc có con ốc để nâng hoặc hạ nó. Ông nên làm gì?', 'Grandpa’s pendulum clock loses a few minutes a day. A nut under the bob raises or lowers it. What should Grandpa do?'),
            [
              [q('Vặn ốc nâng quả lắc lên', 'Turn the nut to raise the bob'), q('Con lắc ngắn lại thì chu kì ngắn lại, kim chạy nhanh hơn.', 'A shorter pendulum has a shorter period, so the hands go faster.'), true],
              [q('Vặn ốc hạ quả lắc xuống', 'Turn the nut to lower the bob'), q('Con lắc dài ra thì mỗi nhịp lâu hơn hay mau hơn?', 'If the pendulum gets longer, is each beat longer or shorter?')],
              [q('Thay quả lắc nặng hơn', 'Fit a heavier bob'), q('Khối lượng có làm đổi chu kì con lắc không?', 'Does mass change a pendulum’s period?')],
              [q('Đẩy quả lắc cho đu thật mạnh', 'Push the bob to swing much wider'), q('Đu rộng hay hẹp chút ít, nhịp có đổi mấy không?', 'Does a slightly wider swing change the beat much?')]
            ],
            q('Trời nóng, thanh treo nở dài ra một chút nên đồng hồ quả lắc hay chạy chậm vào mùa hè.', 'In hot weather the rod grows slightly longer, so pendulum clocks tend to run slow in summer.'),
            { svg: figA1, alt: q('Đồng hồ quả lắc, mũi tên chỉ con ốc dưới quả lắc.', 'A pendulum clock with an arrow to the nut under the bob.') }),
          mc('p11os-a2', 'connect',
            q('Con lắc treo bằng dây, viên bi lăn trong lòng bát. Một bên treo, một bên lăn, vậy sao cả hai đều qua lại quanh một chỗ?', 'A pendulum hangs from a string; a ball rolls inside a bowl. One hangs, one rolls. Why do both go to and fro about one place?'),
            [
              [q('Vì cả hai đều nhẹ', 'Because both are light'), q('Quả nặng gấp bốn có thôi đu không?', 'Would a bob four times heavier stop swinging?')],
              [q('Vì cả hai đều không hề chịu lực nào cả', 'Because no force at all acts on either one'), q('Không có lực thì vật quay đầu lại được không?', 'With no force, could anything turn round?')],
              [q('Vì cả hai đều có hình tròn', 'Because both of them are round in shape'), q('Vật trên lò xo là hình hộp. Nó có dao động không?', 'The block on a spring is a box. Does it oscillate?')],
              [q('Vì lệch phía nào cũng bị kéo về giữa', 'Because either way a force brings them back'), q('Có lực kéo về và có trớn là đủ để dao động.', 'A pull back plus momentum is all it takes.'), true]
            ],
            q('Thuyền chòng chành, cành cây rung, cây cầu đung đưa trong gió: đều có chỗ cân bằng để quay về.', 'A rocking boat, a shaking branch, a bridge swaying in wind: each has a resting place to return to.'),
            { svg: figA2, alt: q('Con lắc và bi trong bát, mũi tên đều chỉ về chỗ thấp nhất.', 'A pendulum and a ball in a bowl; both arrows point to the lowest place.') }),
          {
            id: 'p11os-a3', type: 'open', kind: 'explain',
            prompt: q('Muốn đo chu kì xích đu bằng điện thoại, cô dặn: đo 10 vòng rồi chia 10, đừng đo một vòng. Con giải thích vì sao.', 'To find a swing’s period with a phone, the teacher says: time 10 cycles and divide by 10, do not time just one. Explain why.'),
            figure: { svg: figA3, alt: q('Xích đu; đo một chu kì hoặc đo 10 chu kì.', 'A swing; timing one period or 10 periods.') },
            points: [
              q('Tay bấm luôn sớm hoặc muộn một chút, cỡ vài phần mười giây.', 'Your finger is always a bit early or late, by some tenths of a second.'),
              q('Đo nhiều vòng thì sai lệch ấy được chia ra cho nhiều vòng.', 'Over many cycles that error is shared out among them.'),
              q('Làm được vì chu kì gần như không đổi dù đu yếu dần.', 'It works because the period hardly changes as the swing dies down.')
            ],
            model: q('Bấm đồng hồ bằng tay thế nào cũng lệch vài phần mười giây. Đo một vòng thì cả phần lệch ấy nằm trong kết quả. Đo 10 vòng rồi chia, phần lệch cũng chia cho 10 nên nhỏ hẳn. Cách này dùng được vì xích đu có yếu dần thì chu kì vẫn gần như cũ.', 'Timing by hand is always off by some tenths of a second. With one cycle, all of that error is in the answer. Time 10 cycles and divide, and the error is divided by 10 too. This works because the period hardly changes even as the swing dies down.'),
            explain: q('Nên bắt đầu bấm lúc xích đu qua giữa: lúc ấy nó nhanh nhất nên dễ biết đúng thời điểm.', 'Start the timer as the swing passes the middle: it is fastest there, so the moment is sharp.')
          }
        ],
        mission: q('Buộc một con ốc vào sợi chỉ, treo dài 25 cm, đu nhẹ, đo 10 vòng. Rồi thả dây dài 100 cm, đo lại. Chu kì thứ hai có gấp đôi chu kì đầu không?', 'Tie a metal nut to a thread, hang it 25 cm long, swing it gently and time 10 cycles. Then make it 100 cm and time again. Is the second period twice the first?')
      },
      review: {
        cards: [
          { id: 'p11os-r1', front: q('Biên độ đo từ đâu đến đâu?', 'Where is amplitude measured from and to?'), back: q('Từ vị trí cân bằng ra tới mép.', 'From the resting place out to the edge.') },
          { id: 'p11os-r2', front: q('Chu kì và tần số liên hệ thế nào?', 'How are period and frequency linked?'), back: q('f = 1/T. Chu kì càng ngắn, tần số càng lớn.', 'f = 1/T. The shorter the period, the higher the frequency.') },
          { id: 'p11os-r3', front: q('Vật nhanh nhất ở đâu, gia tốc lớn nhất ở đâu?', 'Where is it fastest, and where is acceleration greatest?'), back: q('Nhanh nhất ở giữa, gia tốc lớn nhất ở hai mép.', 'Fastest in the middle; greatest acceleration at the edges.') },
          { id: 'p11os-r4', front: q('Lực kéo về hướng về đâu?', 'Which way does the restoring force point?'), back: q('Luôn hướng về vị trí cân bằng, lệch càng xa càng mạnh.', 'Always to the resting place, stronger the further off.') },
          { id: 'p11os-r5', front: q('Chu kì con lắc dây tuỳ vào gì, không tuỳ vào gì?', 'What does a pendulum’s period depend on, and not on?'), back: q('Tuỳ chiều dài dây và trọng lực. Không tuỳ khối lượng quả nặng.', 'On its length and gravity, not on the mass of the bob.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
