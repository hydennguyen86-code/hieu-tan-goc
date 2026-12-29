/* c8-lab-safety/lab-check. Bản 3: ba trò đoán trước rồi mới thấy kết quả (lấy hoá chất, nối mạch điện, quy tắc để làm gì).
 * Chỉ tính lần đoán đầu của mỗi câu. Nguồn của các lời giải thích ghi ở đầu lesson.js. Số đo trong trò là số giả sử.
 * No state may show what a later question asks for: the spoon for NaOH (c1), when to squeeze the dropper (p4), a tube on the wick (p3),
 * where the resistor stands (p5), 4 cells or Reset (p6), a 6 V source on a 15 V scale (a1), water near the mains (a2). */
(function (root) {
  'use strict';
  var KL = root.KL, NEED = 4, NB = '\u00a0';
  /** a number and its unit never part in Vietnamese */
  function q(v, e) { return { vi: v.replace(/(\d) (V|A|mL)(?![a-zA-Zà-ỹ])/g, '$1' + NB + '$2'), en: e }; }

  /** First tries of a group of cases. A miss locks the case until a NEW case is right the first time;
   *  when every case left is locked, all of them open again. */
  function marks(ids) {
    var ok = {}, lock = {};
    return {
      ok: ok, lock: lock,
      count: function () { return Object.keys(ok).length; },
      guess: function (id, right) {
        var out = { reopened: false, freed: false };
        if (ok[id] || lock[id]) return out;
        if (right) {
          ok[id] = true; out.freed = Object.keys(lock).length > 0;
          Object.keys(lock).forEach(function (k) { delete lock[k]; });
        } else {
          lock[id] = true;
          if (ids.every(function (k) { return ok[k] || lock[k]; })) {
            out.reopened = true;
            Object.keys(lock).forEach(function (k) { delete lock[k]; });
          }
        }
        return out;
      }
    };
  }

  /* ---------- small drawings (strings), picture 400 x 244 ---------- */
  var INK = '#334155', GLASS = '#475569', WATER = '#bae6fd';
  function T(x, y, v, e, color, size) { return KL.svg.t(x, y, v, e, { size: size || 23, weight: 800, fill: color || INK }); }
  function same(x, y, s, color, size) { return T(x, y, s, s, color, size); }
  function line(d, color, w, extra) { return '<path d="' + d + '" fill="none" stroke="' + (color || INK) + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>'; }
  function shape(d, fill, stroke, w, extra) { return '<path d="' + d + '" fill="' + fill + '" stroke="' + (stroke || GLASS) + '" stroke-width="' + (w || 3) + '" stroke-linejoin="round"' + (extra || '') + '/>'; }
  function disc(x, y, r, fill, stroke, w, extra) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (w || 0) + '"' + (extra || '') + '/>'; }
  function box(x, y, w, h, fill, stroke, rx) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 0) + '" fill="' + fill + '" stroke="' + (stroke || GLASS) + '" stroke-width="3"/>'; }
  function drops(list, color) { return list.map(function (p) { return disc(p[0], p[1], p[2] || 5, color || '#0284c7', null, 0, ' data-part="drop"'); }).join(''); }
  function jar(x, fill) { return shape('M' + (x + 8) + ',70H' + (x + 92) + 'V84Q' + (x + 100) + ',88 ' + (x + 100) + ',98V170Q' + (x + 100) + ',180 ' + (x + 90) + ',180H' + (x + 10) + 'Q' + x + ',180 ' + x + ',170V98Q' + x + ',88 ' + (x + 8) + ',84Z', '#f1f5f9') + (fill || ''); }
  function beaker(x, y, w, h, level, color) { return '<rect x="' + (x + 2) + '" y="' + (y + h - level) + '" width="' + (w - 4) + '" height="' + (level - 2) + '" fill="' + (color || WATER) + '"/>' + line('M' + x + ',' + y + 'V' + (y + h) + 'H' + (x + w) + 'V' + y, GLASS, 3.5); }
  function bottle(cx, label) { return box(cx - 13, 24, 26, 16, GLASS, GLASS, 4) + box(cx - 10, 40, 20, 14, '#e2e8f0') + box(cx - 44, 54, 88, 118, '#e0f2fe', GLASS, 12) + '<rect x="' + (cx - 36) + '" y="78" width="72" height="70" rx="4" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>' + label; }
  function spoon(x, y, heap) { return line('M' + (x + 26) + ',' + (y - 10) + 'L' + (x + 84) + ',' + (y - 62), '#64748b', 7) + '<ellipse cx="' + x + '" cy="' + y + '" rx="34" ry="15" fill="#cbd5e1" stroke="#64748b" stroke-width="3"/>' + (heap || ''); }
  function lamp(x, y) { return shape('M' + x + ',' + (y - 58) + 'Q' + (x + 20) + ',' + (y - 22) + ' ' + x + ',' + (y - 4) + 'Q' + (x - 20) + ',' + (y - 22) + ' ' + x + ',' + (y - 58) + 'Z', '#fb923c', '#c2410c', 2, ' data-part="flame"') + box(x - 6, y, 12, 9, GLASS) + box(x - 34, y + 9, 68, 34, '#e9d5ff', GLASS, 9); }
  function face(x, y, extra) { return disc(x, y, 44, '#fde8d0', '#92400e', 3) + (extra || ''); }
  function eyes(x, y) { return disc(x - 15, y - 6, 4, INK) + disc(x + 15, y - 6, 4, INK) + line('M' + (x - 11) + ',' + (y + 20) + 'Q' + x + ',' + (y + 27) + ' ' + (x + 11) + ',' + (y + 20), INK, 3); }
  /** what is needed goes in this frame after the guess */
  function frame(open, inner) { return '<rect x="222" y="16" width="162" height="176" rx="14" fill="#ffffff" stroke="#94a3b8" stroke-width="2.5" stroke-dasharray="7 6"/>' + (open ? '<g data-part="result">' + inner + '</g>' : same(303, 118, '?', '#64748b', 44)); }
  function tick(x, y) { return '<g data-part="result">' + disc(x, y, 18, '#16a34a') + line('M' + (x - 9) + ',' + (y + 1) + 'L' + (x - 2) + ',' + (y + 8) + 'L' + (x + 10) + ',' + (y - 7), '#ffffff', 5) + '</g>'; }
  function powder(x, y) { return shape('M' + (x - 26) + ',' + (y - 3) + 'Q' + x + ',' + (y - 30) + ' ' + (x + 26) + ',' + (y - 3) + 'Z', '#3b82f6', '#1d4ed8', 2); }
  function lump(x, y) { return shape('M' + (x - 13) + ',' + (y + 6) + 'L' + (x - 9) + ',' + (y - 9) + 'L' + (x + 6) + ',' + (y - 12) + 'L' + (x + 14) + ',' + y + 'L' + (x + 7) + ',' + (y + 11) + 'Z', '#94a3b8', '#475569', 2); }

  /* ---------- game 1: how to take a chemical ---------- */
  var TAKE = [
    { id: 'powder', name: q('Bột', 'Powder'), right: 1, order: [q('Panh', 'Forceps'), q('Thìa', 'A spoon'), q('Ống hút nhỏ giọt', 'A dropper')],
      say: q('Thầy cô cần một ít bột copper(II) sulfate khô trong lọ. Lấy bằng gì?', 'The teacher needs a little dry copper(II) sulfate powder from a jar. What takes it out?'),
      why: q('Thìa xúc gọn được bột. Panh chỉ kẹp được miếng to, ống hút chỉ hút được chất lỏng.', 'A spoon scoops up powder neatly. Forceps only grip larger pieces, and a dropper only takes liquid.'),
      draw: function (o) { return jar(56, shape('M60,140Q106,118 152,140V168Q152,176 144,176H68Q60,176 60,168Z', '#3b82f6', '#1d4ed8', 2)) + T(106, 206, 'Bột khô', 'Dry powder') + frame(o, spoon(280, 146, powder(280, 144))); } },
    { id: 'lump', name: q('Viên to', 'Large pieces'), right: 0, order: [q('Panh', 'Forceps'), q('Tay không', 'Bare fingers'), q('Ống hút nhỏ giọt', 'A dropper')],
      say: q('Lọ này đựng những viên kẽm to. Thầy cô lấy ra một viên bằng gì?', 'This jar holds large pieces of zinc. What does the teacher use to take one out?'),
      why: q('Panh kẹp chắc được một viên to, và tay không phải chạm vào hoá chất.', 'Forceps grip a large piece firmly, and no finger touches the chemical.'),
      draw: function (o) { return jar(56, lump(80, 164) + lump(106, 164) + lump(132, 164) + lump(94, 142) + lump(120, 142)) + T(106, 206, 'Viên kẽm', 'Zinc pieces') + frame(o, line('M303,34Q276,84 292,146', '#64748b', 6) + line('M303,34Q332,84 316,146', '#64748b', 6) + lump(303, 150)); } },
    { id: 'measure', name: q('Đo thể tích', 'Measure a volume'), right: 0, order: [q('Ống đong', 'A measuring cylinder'), q('Cốc thuỷ tinh', 'A beaker'), q('Ống nghiệm', 'A test tube')],
      say: q('Nhóm con cần đo 30 mL nước muối loãng cho sát nhất. Rót vào đâu?', 'Your group must measure 30 mL of dilute salt water as closely as possible. Pour it into what?'),
      why: q('Vạch trên cốc chỉ để ước lượng. Ống đong hẹp, các vạch sát nhau nên đo sát hơn.', 'The marks on a beaker are only a rough guide. A cylinder is narrow with close marks, so it measures more closely.'),
      draw: function (o) {
        var m = ''; for (var v = 5; v <= 50; v += 5) m += '<path data-ml="' + v + '" d="M288,' + (176 - 2.6 * v) + 'H' + (v % 10 ? 296 : 303) + '" stroke="#334155" stroke-width="2"/>';
        return beaker(60, 70, 92, 108, 74) + T(106, 206, 'Cần 30 mL', 'Need 30 mL') + frame(o, '<rect data-part="level" x="288" y="' + (176 - 2.6 * 30) + '" width="30" height="78" fill="#7dd3fc"/>' + line('M288,34V176H318V34', GLASS, 3.5) + line('M272,178H334', GLASS, 6) + m);
      } },
    { id: 'funnel', name: q('Chai miệng nhỏ', 'Narrow neck'), right: 2, order: [q('Thìa', 'A spoon'), q('Panh', 'Forceps'), q('Phễu', 'A funnel')],
      say: q('Rót nước muối loãng từ cốc sang chai miệng rất nhỏ. Cần thêm gì?', 'Dilute salt water goes from a beaker into a bottle with a very narrow neck. What else do you need?'),
      why: q('Phễu hứng rộng rồi dồn chất lỏng vào miệng chai, nên ít bị đổ ra ngoài.', 'A funnel catches the liquid widely and guides it into the neck, so less is spilled.'),
      draw: function (o) {
        function flask(x) { return shape('M' + (x - 8) + ',92V122L' + (x - 34) + ',144V176Q' + (x - 34) + ',182 ' + (x - 28) + ',182H' + (x + 28) + 'Q' + (x + 34) + ',182 ' + (x + 34) + ',176V144L' + (x + 8) + ',122V92Z', '#e0f2fe'); }
        return beaker(26, 108, 66, 72, 46) + flask(154) + T(106, 206, 'Cốc và chai', 'Beaker and bottle') + frame(o, flask(303) + shape('M262,40H344L308,84V108H298V84Z', '#f8fafc', '#b45309', 3.5));
      } },
    { id: 'reuse', name: q('Thìa vừa dùng', 'A used spoon'), right: 2, order: [q('Phủi thìa rồi xúc', 'Shake it off, then scoop'), q('Xúc luôn cho nhanh', 'Scoop straight away'), q('Lấy thìa sạch khác', 'Take another clean spoon')],
      say: q('Chiếc thìa vừa xúc muối ở lọ 1. Giờ cần xúc đường ở lọ 2. Làm thế nào?', 'This spoon has just scooped salt from jar 1. Now sugar is needed from jar 2. What do you do?'),
      why: q('Vài hạt muối còn bám sẽ rơi vào lọ đường. Mỗi lọ một thìa sạch thì không lẫn.', 'A few grains of salt still cling to it and would fall into the sugar. One clean spoon for each jar keeps them pure.'),
      draw: function (o) {
        function small(x, n) { return box(x, 32, 56, 68, '#f1f5f9', GLASS, 8) + same(x + 28, 75, n, INK, 26); }
        return small(36, '1') + small(126, '2') + spoon(70, 178, [[54, 175], [66, 179], [78, 174], [86, 180]].map(function (p) { return '<rect data-part="grain" x="' + p[0] + '" y="' + p[1] + '" width="5" height="5" fill="#0f172a"/>'; }).join('')) + frame(o, spoon(280, 140));
      } },
    { id: 'blurred', name: q('Nhãn nhoè', 'A blurred label'), right: 1, order: [q('Lọ A, ngửi thử trước', 'A, after a sniff'), q('Chỉ lọ B', 'Only B'), q('Cả hai lọ', 'Both of them')],
      say: q('Hai lọ dung dịch đều trong suốt. Nhãn lọ A nhoè hết chữ, nhãn lọ B còn rõ. Lọ nào dùng được?', 'Both solutions are clear. The label on A is blurred, the one on B is easy to read. Which can be used?'),
      why: q('Trong suốt chưa chắc là nước. Nhãn không đọc được thì coi như mất nhãn, không ai mở hay ngửi thử.', 'Clear does not mean water. A label nobody can read is no label at all: no one opens or sniffs it.'),
      draw: function (o) {
        return bottle(110, line('M82,100L92,94L100,102L112,94L122,102L138,96M82,122L94,114L104,124L116,115L126,123L138,118', '#94a3b8', 7)) + bottle(290, same(290, 106, 'NaCl', '#1e3a8a', 23) + same(290, 136, '5%', INK, 23)) + same(110, 204, 'A', INK, 26) + same(290, 204, 'B', INK, 26) + (o ? tick(358, 60) : '');
      } }
  ];

  /* ---------- game 2: electrical equipment ---------- */
  function dial(cx, max, v, open) {   // half-dial, -60 to 60 degrees; the needle shows v of max after the guess
    function at(r, a) { a = a * Math.PI / 180; return (cx + r * Math.sin(a)).toFixed(1) + ',' + (150 - r * Math.cos(a)).toFixed(1); }
    var marks = ''; for (var i = 0; i <= 6; i++) marks += 'M' + at(76, -60 + 20 * i) + 'L' + at(88, -60 + 20 * i);
    return box(cx - 86, 40, 172, 130, '#ffffff', '#1e293b', 12) + line(marks, INK, 3) + (open ? '<path data-part="needle" data-max="' + max + '" d="M' + cx + ',150L' + at(72, -60 + 120 * v / max) + '" stroke="#dc2626" stroke-width="4" fill="none"/>' : same(cx, 126, '?', '#64748b', 34)) + disc(cx, 150, 7, '#1e293b');
  }
  var WIRE = [
    { id: 'pole', name: q('Tìm cực dương', 'Find the + pole'), right: 0, order: [q('Chốt đỏ, phía DC', 'Red, DC side'), q('Chốt đen, phía DC', 'Black, DC side'), q('Một chốt phía AC', 'One on the AC side')],
      say: q('Nguồn đang tắt. Dây này phải nối vào cực dương của điện một chiều. Cắm vào chốt nào?', 'The supply is off. This lead must go to the positive pole of the direct current. Which terminal?'),
      why: q('DC là điện một chiều: đỏ là cực dương, đen là cực âm. AC là điện xoay chiều, hai chốt đổi vai liên tục.', 'DC is direct current: red is positive, black is negative. AC is alternating current, where the two terminals keep swapping.'),
      draw: function (o) {
        return box(24, 14, 352, 200, '#f1f5f9', '#1e293b', 14) + line('M200,28V200', '#94a3b8', 2.5) + same(112, 48, 'DC', INK, 26) + same(288, 48, 'AC', INK, 26) +
          disc(70, 112, 22, '#dc2626', '#7f1d1d', 3) + disc(154, 112, 22, '#0f172a', '#0f172a', 3) + disc(246, 112, 22, '#fbbf24', '#92400e', 3) + disc(330, 112, 22, '#fbbf24', '#92400e', 3) +
          T(70, 172, 'Đỏ', 'Red', '#b91c1c') + T(154, 172, 'Đen', 'Black') + (o ? '<g data-part="result">' + disc(70, 112, 31, 'none', '#16a34a', 5) + same(70, 120, '+', '#ffffff', 26) + same(154, 120, '–', '#ffffff', 26) + '</g>' : '');
      } },
    { id: 'knob', name: q('Vặn núm nguồn', 'Set the knob'), right: 2, order: [q('24 V', '24 V'), q('3 V', '3 V'), q('9 V', '9 V')],
      say: q('Quạt nhỏ ghi 9 V. Trước khi bật nguồn, vặn núm về số nào?', 'The small fan says 9 V. Where do you set the knob before switching on?'),
      why: q('Số ghi trên quạt là số vôn nó cần. Ít quá thì quạt quay yếu hoặc đứng im, nhiều quá thì dễ cháy.', 'The number on the fan is the voltage it needs. Too little and it turns weakly or not at all, too much and it may burn out.'),
      draw: function (o) {
        var N = [3, 6, 9, 12, 18, 24], s = box(16, 12, 220, 206, '#f1f5f9', '#1e293b', 14);
        N.forEach(function (n, i) { var p = KL.svg.onCircle(126, 122, 78, -125 + 50 * i); s += same(p.x, +(p.y + 8).toFixed(1), String(n), INK, 23); });
        s += disc(126, 122, 40, '#cbd5e1', '#475569', 4);
        if (o) { var e = KL.svg.onCircle(126, 122, 36, -25); s += '<path data-part="needle" d="M126,122L' + e.x + ',' + e.y + '" stroke="#dc2626" stroke-width="7" stroke-linecap="round" fill="none"/>'; }
        [0, 120, 240].forEach(function (a) { s += bladeAt(a); });
        return s + disc(312, 96, 9, '#1e293b') + line('M312,108V160M284,160H340', GLASS, 6) + T(312, 194, 'Quạt 9 V', '9 V fan');
        function bladeAt(a) { var c = KL.svg.onCircle(312, 96, 48, a - 22), d = KL.svg.onCircle(312, 96, 48, a + 22); return shape('M312,96L' + c.x + ',' + c.y + 'L' + d.x + ',' + d.y + 'Z', '#7dd3fc', '#0369a1', 3); }
      } },
    { id: 'swap', name: q('Thay bóng đèn', 'Change the bulb'), right: 2, order: [q('Lắp bóng mới', 'Fit the new bulb'), q('Tháo bóng cũ', 'Take out the old bulb'), q('Tắt nguồn', 'Switch off the supply')],
      say: q('Mạch pin đang sáng, con muốn thay bóng đèn. Việc nào làm trước?', 'The low-voltage circuit is on and you want to change the bulb. What comes first?'),
      why: q('Tắt rồi mới chạm vào dây và bóng thì khỏi lo chập mạch. Bóng vừa sáng còn nóng, chờ nguội đã.', 'With the power off, touching wires and bulb cannot cause a short circuit. A bulb that was just on is hot, so let it cool.'),
      draw: function (o) {
        return line('M80,104V50H320V104M80,150V190H320V150', GLASS, 4) + box(32, 96, 96, 62, '#f1f5f9', '#1e293b', 10) + T(80, 122, 'Nguồn', 'Supply', INK, 23) +
          (o ? '' : line([50, 90, 130, 230, 310].map(function (a) { var p = KL.svg.onCircle(320, 120, 38, a), r = KL.svg.onCircle(320, 120, 52, a); return 'M' + p.x + ',' + p.y + 'L' + r.x + ',' + r.y; }).join(''), '#f59e0b', 4, ' data-part="glow"')) +
          disc(320, 120, 30, o ? '#e2e8f0' : '#fde047', '#92400e', 4) + line('M300,100L340,140M340,100L300,140', '#92400e', 3) +
          (o ? '<g data-part="result">' + T(212, 114, 'Đã tắt', 'Off', '#166534') + '</g>' : T(212, 114, 'Đang bật', 'On', '#b45309'));
      } },
    { id: 'cable', name: q('Dây hở lõi', 'A bare cable'), right: 1, order: [q('Quấn băng dính rồi dùng', 'Tape it, then use it'), q('Không chạm, báo thầy cô', 'Hands off, tell the teacher'), q('Cầm chỗ vỏ còn lành', 'Hold it where the cover is whole')],
      say: q('Dây cắm điện của biến áp nguồn bị nứt vỏ, lộ lõi đồng. Con làm gì?', 'The mains cable of the power supply is split and bare copper shows. What do you do?'),
      why: q('Lõi đồng có thể đang mang điện 220 V. Thiết bị hỏng phải cất riêng, chờ người có chuyên môn sửa.', 'The bare copper may be live at 220 V. Broken equipment is put aside until a qualified person repairs it.'),
      draw: function (o) {
        return box(16, 58, 84, 84, '#ffffff', GLASS, 10) + disc(44, 100, 6, INK) + disc(72, 100, 6, INK) + same(58, 176, '220 V', '#b91c1c', 23) +
          line('M112,100H176M244,100H292', '#1e293b', 16) + line('M176,94Q210,84 244,94M176,100H244M176,106Q210,116 244,106', '#ea580c', 3.5, ' data-part="bare"') + box(292, 62, 90, 76, '#f1f5f9', '#1e293b', 10) + T(337, 176, 'Biến áp', 'Supply') +
          (o ? '<g data-part="result">' + disc(210, 100, 34, 'none', '#dc2626', 7) + line('M186,76L234,124', '#dc2626', 7) + '</g>' : '');
      } },
    { id: 'joule', name: q('Joulemeter', 'Joulemeter'), right: 1, order: [q('Điện áp', 'Voltage'), q('Năng lượng', 'Energy'), q('Công suất', 'Power')],
      say: q('Con muốn biết từ lúc bắt đầu đo tới giờ, dây đun đã dùng tất cả bao nhiêu điện. Chọn mục nào trên joulemeter?', 'You want to know how much electricity the heater has used in all since measuring began. Which quantity do you choose on the joulemeter?'),
      why: q('Năng lượng cộng dồn theo thời gian. Công suất chỉ cho biết đang dùng nhanh hay chậm.', 'Energy adds up over time. Power only tells how fast it is being used right now.'),
      draw: function (o) {
        return box(20, 28, 170, 150, '#dbeafe', '#1e3a8a', 14) + box(38, 48, 134, 58, '#0f172a', '#0f172a', 6) + (o ? '<g data-part="result">' + same(105, 88, 'J', '#4ade80', 34) + '</g>' : same(105, 88, '?', '#ffffff', 34)) + disc(62, 142, 13, '#16a34a') + disc(105, 142, 13, '#f59e0b') + disc(148, 142, 13, '#dc2626') +
          T(105, 204, 'Máy đo', 'Joulemeter', '#1e3a8a') + beaker(262, 62, 100, 116, 88) + line('M190,60H292V140L300,124L308,152L316,124L324,152L332,140V44H190', '#b45309', 4) + T(312, 204, 'Dây đun', 'Heater', '#b45309');
      } },
    { id: 'fine', name: q('Chọn thang đo', 'Pick a scale'), right: 0, order: [q('Thang 0,6 A', 'The 0.6 A scale'), q('Thang 3 A', 'The 3 A scale'), q('Thang nào cũng thế', 'It makes no difference')],
      say: q('Dòng điện khoảng 0,2 A. Ampe kế có thang 0,6 A và thang 3 A. Thang nào đọc rõ hơn?', 'The current is about 0.2 A. The ammeter has a 0.6 A scale and a 3 A scale. Which one is easier to read?'),
      why: q('Cả hai thang đều đủ chỗ cho 0,2 A. Ở thang 0,6 A, kim quay nhiều hơn nên dễ đọc hơn.', 'Both scales have room for 0.2 A. On the 0.6 A scale the needle turns further, so it is easier to read.'),
      draw: function (o) { return dial(102, 0.6, 0.2, o) + dial(298, 3, 0.2, o) + T(102, 200, 'Thang 0,6 A', '0.6 A scale') + T(298, 200, 'Thang 3 A', '3 A scale'); } }
  ];

  /* ---------- game 3: what does the rule prevent? ---------- */
  var RISK = [
    { id: 'goggles', name: q('Đeo kính', 'Goggles'), right: 2, order: [q('Hơi bay vào mũi', 'Fumes in the nose'), q('Mắt bị mỏi', 'Tired eyes'), q('Giọt bắn vào mắt', 'Drops in the eyes')],
      say: q('Bạn bên cạnh rót dung dịch, con chỉ ngồi xem mà vẫn đeo kính bảo hộ. Kính ngăn điều gì?', 'A classmate next to you is pouring a solution. You only watch, yet you wear goggles. What do they stop?'),
      why: q('Giọt bắn trúng cả người làm lẫn người xem. Kính che mắt, không che mũi.', 'A splash hits workers and watchers alike. Goggles cover the eyes, not the nose.'),
      draw: function (o) {
        return beaker(50, 104, 90, 78, 44) + face(290, 104, line('M279,130Q290,136 301,130', INK, 3)) + '<rect data-part="goggles" x="248" y="80" width="84" height="32" rx="14" fill="#dbeafe" stroke="#1d4ed8" stroke-width="5"/>' + disc(275, 96, 4, INK) + disc(305, 96, 4, INK) +
          (o ? '<g data-part="result">' + drops([[118, 92], [144, 70], [174, 62], [204, 68], [232, 84, 7]]) + '</g>' : '') + T(290, 184, 'Người xem', 'Watcher');
      } },
    { id: 'hair', name: q('Buộc tóc', 'Tie hair back'), right: 0, order: [q('Tóc bén lửa', 'Hair catching fire'), q('Tóc che mất đèn', 'Hair hiding the lamp'), q('Tóc rụng xuống bàn', 'Hair falling on the bench')],
      say: q('Tóc dài phải buộc gọn trước khi thầy cô châm đèn cồn. Làm vậy để tránh điều gì nguy hiểm?', 'Long hair is tied back before the teacher lights the alcohol lamp. Which danger does this prevent?'),
      why: q('Khi con cúi nhìn, tóc xoã rơi tới trước và dễ chạm ngọn lửa hoặc hoá chất.', 'When you lean in to look, loose hair falls forward and can touch the flame or a chemical.'),
      draw: function (o) {
        return disc(80, 76, 18, '#78350f') + face(126, 96, eyes(130, 100)) + shape('M84,88Q88,46 128,48Q166,50 170,86Q128,62 84,88Z', '#78350f', '#451a03', 2) + lamp(286, 150) +
          (o ? '<g data-part="result">' + line('M164,74Q214,72 274,122M168,88Q216,92 272,134', '#dc2626', 4, ' stroke-dasharray="9 7"') + '</g>' : '') + (o ? T(126, 178, 'Nếu tóc xoã', 'If hair is loose', '#b91c1c') : T(126, 178, 'Tóc đã buộc', 'Hair tied back'));
      } },
    { id: 'eat', name: q('Không ăn kẹo', 'No sweets'), right: 0, order: [q('Hoá chất theo tay vào miệng', 'Chemicals reaching the mouth'), q('Mùi kẹo làm sai số đo', 'The smell spoiling a reading'), q('Vỏ kẹo rơi xuống sàn', 'Wrappers dropping on the floor')],
      say: q('Bàn thí nghiệm trông rất sạch mà cả lớp vẫn không được ăn kẹo. Tránh điều gì nguy hiểm?', 'The lab bench looks very clean, yet nobody may eat sweets there. Which danger does this prevent?'),
      why: q('Vết hoá chất khô có khi không nhìn thấy. Tay chạm bàn rồi cầm kẹo là đưa nó vào miệng.', 'A dry trace of a chemical may be invisible. Touch the bench, pick up a sweet, and it goes into your mouth.'),
      draw: function (o) {
        return box(16, 142, 214, 14, '#d6a66b', '#92400e', 3) + shape('M106,122L84,110V134ZM150,122L172,110V134Z', '#f9a8d4', '#9d174d', 3) + '<ellipse cx="128" cy="122" rx="24" ry="16" fill="#f472b6" stroke="#9d174d" stroke-width="3"/>' + face(312, 92, eyes(312, 92)) + T(126, 188, 'Bàn trông sạch', 'Bench looks clean') +
          (o ? '<g data-part="result">' + drops([[40, 136], [58, 134], [76, 137], [196, 136], [214, 134], [118, 116], [136, 126]], '#7c3aed') + KL.svg.arrow(166, 98, 256, 106, '#7c3aed', 5) + '</g>' : '');
      } },
    { id: 'vapour', name: q('Cất chai cồn', 'The alcohol bottle'), right: 1, order: [q('Cồn bị đông lại', 'The alcohol freezing'), q('Hơi cồn bắt lửa', 'The vapour catching fire'), q('Nhãn chai phai màu', 'The label fading')],
      say: q('Trước khi châm lửa, thầy cô đậy kín chai cồn và để ra thật xa. Tránh điều gì?', 'Before lighting a flame, the teacher closes the alcohol bottle and moves it far away. What does this prevent?'),
      why: q('Hơi cồn không nhìn thấy được. Nếu chai để mở, hơi có thể lan tới ngọn lửa rồi bốc cháy.', 'Alcohol vapour is invisible. From an open bottle it can drift to a flame and catch fire.'),
      draw: function (o) {
        return (o ? '' : box(71, 34, 30, 16, GLASS, GLASS, 4)) + shape('M76,52H96V74L120,92V176Q120,184 112,184H60Q52,184 52,176V92L76,74Z', '#e0f2fe') + '<rect x="54" y="118" width="64" height="64" fill="#c7d2fe"/>' + lamp(320, 142) + T(190, 112, 'Cồn', 'Alcohol', '#3730a3') +
          (o ? '<g data-part="result">' + line('M88,40Q118,8 150,36Q182,66 216,60Q256,58 302,112', '#dc2626', 5, ' stroke-dasharray="4 11"') + T(208, 176, 'Nếu để mở', 'If left open', '#b91c1c') + '</g>' : '');
      } },
    { id: 'mouth', name: q('Miệng ống nghiệm', 'Mouth of the tube'), right: 1, order: [q('Ống tuột khỏi kẹp', 'The tube slipping out'), q('Chất lỏng sôi phụt vào người', 'Hot liquid shooting out'), q('Khói che mất lửa', 'Smoke hiding the flame from view')],
      say: q('Khi thầy cô đun, miệng ống nghiệm không hướng vào ai, kể cả người đang cầm. Tránh điều gì?', 'While the teacher heats a test tube, its mouth points at nobody, not even the holder. What does this prevent?'),
      why: q('Chất lỏng có thể sôi bùng lên bất ngờ rồi phụt ra khỏi miệng ống.', 'The liquid can suddenly boil up and shoot out of the mouth of the tube.'),
      draw: function (o) {
        function at(u, n) { var a = -32 * Math.PI / 180; return (88 + u * Math.cos(a) - n * Math.sin(a)).toFixed(1) + ',' + (112 + u * Math.sin(a) + n * Math.cos(a)).toFixed(1); }
        return lamp(96, 162) + shape('M' + at(52, 13) + 'L' + at(8, 13) + 'L' + at(0, 7) + 'L' + at(0, -7) + 'L' + at(8, -13) + 'L' + at(10.4, -13) + 'Z', '#7dd3fc', '#0284c7', 1) +
          line('M' + at(156, -13) + 'L' + at(8, -13) + 'L' + at(0, -7) + 'L' + at(0, 7) + 'L' + at(8, 13) + 'L' + at(156, 13), GLASS, 3.5) + line('M' + at(104, -20) + 'L' + at(104, 20), '#92400e', 10) +
          (o ? '<g data-part="result">' + drops([[232, 24, 7], [252, 34, 5], [256, 12, 6], [274, 24, 5], [284, 48, 5], [300, 30, 4]]) + '</g>' : '') + T(292, 116, 'Chỗ trống', 'Empty space', '#166534');
      } },
    { id: 'crack', name: q('Cốc có vết nứt', 'A cracked beaker'), right: 2, order: [q('Nước trong cốc có mùi', 'The water smelling'), q('Vạch đo mờ dần', 'The marks wearing off'), q('Cốc vỡ khi đang dùng', 'The beaker breaking in use')],
      say: q('Cốc có vết nứt nhỏ, nước chưa rỉ ra mà vẫn phải bỏ riêng. Tránh điều gì?', 'A beaker has a small crack and does not leak yet, but it must be put aside. What does this prevent?'),
      why: q('Vết nứt có thể dài thêm, nhất là khi cốc bị đun nóng. Lúc vỡ thì cả mảnh sắc lẫn hoá chất đều dễ gây thương tích.', 'The crack can grow, above all when the beaker is heated. If it breaks, both sharp pieces and chemicals can injure.'),
      draw: function (o) {
        return o ? '<g data-part="result">' + line('M140,50V178H186L176,150L192,128L180,104', GLASS, 5) + line('M262,60L268,186L212,182L206,154L222,132L208,110', GLASS, 5) + shape('M150,194Q200,180 262,196Q200,210 150,194Z', WATER, '#0284c7', 2) + '</g>'
          : beaker(140, 48, 120, 132, 84) + line('M200,178L192,158L204,142L196,124', '#dc2626', 4) + T(338, 150, 'Vết nứt', 'Crack', '#b91c1c') + line('M272,146L216,148', '#b91c1c', 3);
      } }
  ];

  var GAMES = {
    take: { task: 'chemical', list: TAKE, tab: q('Lấy hoá chất', 'Take a chemical'), pickCase: q('Con chọn một câu', 'Pick a case'),
      alt: q('Việc cần làm trong phòng thí nghiệm; đoán xong mới hiện dụng cụ hay cách làm phù hợp', 'A lab job; the suitable tool or action shows only after the guess') },
    wire: { task: 'electric', list: WIRE, tab: q('Thiết bị điện', 'Electrical gear'), pickCase: q('Con chọn một câu', 'Pick a case'),
      alt: q('Thiết bị điện trong phòng thí nghiệm; đoán xong mới hiện kết quả trên hình', 'Electrical lab equipment; the result shows on it only after the guess') },
    risk: { task: 'four', list: RISK, tab: q('Quy tắc để làm gì?', 'Why this rule?'), pickCase: q('Con chọn một quy tắc', 'Pick a rule'),
      alt: q('Một quy tắc an toàn; đoán xong mới hiện mối nguy mà quy tắc ấy ngăn', 'A safety rule; the danger it prevents shows only after the guess') }
  };

  function labCheck(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg;
    KL.ui.addStyle('c8-lab-safety-w', '.c8ls .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8ls .wk-seg{flex-wrap:wrap}.c8ls .wk-seg button{min-height:46px;min-width:48px}.c8ls .wk-group{margin-top:.6rem}');
    var wrap = h('div.c8ls'), redraw = [], mode = 'take';
    host.appendChild(wrap);

    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v);
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== o.label.vi) { clear(b.el).appendChild(bi(o.label)); b.was = o.label.vi; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))]);
    }

    wrap.appendChild(seg('mode', q('Con chơi trò nào?', 'Which game?'), Object.keys(GAMES), function (v) { return { pressed: mode === v, label: GAMES[v].tab }; }, function (v) { mode = v; }));

    Object.keys(GAMES).forEach(function (key) {
      var g = GAMES[key], st = { at: 0, pick: null, seen: null, note: null }, b = marks(g.list.map(function (c) { return c.id; }));
      function now() { return g.list[st.at]; }
      function full(c) { var l = c.order[c.right]; return q(l.vi + '. ' + c.why.vi, l.en + '. ' + c.why.en); }
      var WAIT = q('Câu này đang để sau. Con đoán đúng một câu mới đã.', 'This one is waiting. Get a new one right first.');
      var pic = S.create(400, 244, { alt: g.alt });
      pic.setAttribute('data-role', 'picture');
      var ask = h('div.wk-readout', { 'data-role': 'ask-' + key }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg-' + key });
      var panel = h('div', { 'data-role': 'panel-' + key }, [
        seg(key + '-case', g.pickCase, g.list.map(function (_, i) { return i; }), function (i) {
          var c = g.list[i], m = b.ok[c.id] ? 'ok' : b.lock[c.id] ? 'lock' : '', t = m === 'ok' ? ' ✓' : m ? ' ✗' : '';
          return { pressed: st.at === i, mark: m, label: { vi: c.name.vi + t, en: c.name.en + t } };
        }, function (i) {
          st.at = i; st.pick = null; st.note = null; st.seen = null;
          if (b.ok[now().id]) { st.seen = now().id; st.note = full(now()); }
          if (b.lock[now().id]) st.note = WAIT;
        }),
        ask, pic,
        seg(key + '-pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) { return { pressed: st.pick === i, label: now().order[i] }; }, function (i) {
          var c = now(), right = i === c.right, res, f = full(c), tail;
          if (b.lock[c.id]) { st.note = WAIT; return; }
          if (b.ok[c.id]) { st.note = q('Câu này con đã đoán đúng. Con chọn câu khác nhé.', 'You already have this one. Pick another.'); return; }
          res = b.guess(c.id, right); st.pick = i; st.seen = c.id;
          tail = right ? (res.freed ? q(' Câu sai lúc trước đã mở lại.', ' The one you missed is open again.') : q('', ''))
            : res.reopened ? q(' Con được thử lại các câu còn lại.', ' You can try the remaining ones again.') : q(' Con đoán đúng một câu mới rồi quay lại câu này.', ' Get a new one right, then come back to this one.');
          st.note = q((right ? 'Đúng. ' : 'Chưa đúng. ') + f.vi + tail.vi, (right ? 'Right. ' : 'Not yet. ') + f.en + tail.en);
          if (b.count() >= NEED) ctx.done(g.task);
        }),
        msg]);
      wrap.appendChild(panel);
      var was = '';
      redraw.push(function () {
        var c = now();
        panel.hidden = mode !== key;
        pic.innerHTML = '<rect width="400" height="244" rx="16" fill="#f8fafc"/>' + c.draw(st.seen === c.id);
        if (was !== c.id) { clear(ask).appendChild(bi(c.say)); was = c.id; }
        clear(msg).appendChild(bi(st.note || q('Đoán trước, rồi mới thấy kết quả. Đã đúng ' + b.count() + ' câu.', 'Guess first, then see the result. Right so far: ' + b.count() + '.')));
      });
    });
    function render() { redraw.forEach(function (f) { f(); }); }
    render();
    return { destroy: function () {} };
  }

  labCheck.model = { marks: marks, GAMES: GAMES, NEED: NEED };
  KL.registerWidget('c8-lab-safety/lab-check', labCheck);
})(typeof window === 'undefined' ? globalThis : window);
