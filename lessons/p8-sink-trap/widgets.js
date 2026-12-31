/* p8-sink-trap/lab — two predict-before-reveal games (6 cases x 3 picks each, need 4) */
(function (root) {
  'use strict';
  const KL = root.KL;
  const { t, esc } = KL.svg;
  const attrs = (o) => o ? Object.keys(o).map((k) => ' ' + k + '="' + esc(o[k]) + '"').join('') : '';
  const rect = (x, y, w, h, o) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' + attrs(o) + '/>';
  const line = (x1, y1, x2, y2, o) => '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"' + attrs(o) + '/>';
  const circle = (cx, cy, r, o) => '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '"' + attrs(o) + '/>';
  const path = (d, o) => '<path d="' + d + '"' + attrs(o) + '/>';
  const lab = (x, y, vi, en, fill, size) => t(x, y, vi, en, { size: Math.max(22, size || 22), weight: 700, fill: fill || '#0f172a', anchor: 'middle' });
  const q = (vi, en) => ({ vi, en });
  const NEED = 4;

  function uTrap(cx, topY, waterCm, sinkFill, plug, extra) {
    const lx = cx - 28, rx = cx + 28, botY = topY + 84;
    const fillH = Math.max(10, Math.min(48, Math.round(waterCm * 8)));
    const wTop = botY - fillH;
    let out = '';
    out += path('M ' + (cx - 42) + ' ' + topY + ' L ' + (cx + 42) + ' ' + topY + ' L ' + (cx + 28) + ' ' + (topY + 22) + ' L ' + (cx - 28) + ' ' + (topY + 22) + ' Z', {
      fill: sinkFill, stroke: '#475569', 'stroke-width': 2
    });
    if (plug) {
      out += rect(cx - 10, topY + 17, 20, 6, { rx: 2, fill: '#334155' });
    }
    out += path('M ' + (lx - 8) + ' ' + (topY + 22) + ' L ' + (lx - 8) + ' ' + (botY - 8) + ' A 36 36 0 0 0 ' + (rx + 8) + ' ' + (botY - 8) + ' L ' + (rx + 8) + ' ' + (topY + 46) + ' L ' + (rx + 28) + ' ' + (topY + 46), {
      fill: 'none', stroke: '#475569', 'stroke-width': 3
    });
    out += path('M ' + (lx + 8) + ' ' + (topY + 22) + ' L ' + (lx + 8) + ' ' + (botY - 8) + ' A 20 20 0 0 0 ' + (rx - 8) + ' ' + (botY - 8) + ' L ' + (rx - 8) + ' ' + (topY + 62) + ' L ' + (rx + 28) + ' ' + (topY + 62), {
      fill: 'none', stroke: '#475569', 'stroke-width': 3
    });
    out += path('M ' + (lx - 6) + ' ' + wTop + ' L ' + (lx - 6) + ' ' + (botY - 8) + ' A 34 34 0 0 0 ' + (rx + 6) + ' ' + (botY - 8) + ' L ' + (rx + 6) + ' ' + wTop + ' L ' + (rx - 6) + ' ' + wTop + ' L ' + (rx - 6) + ' ' + (botY - 8) + ' A 22 22 0 0 1 ' + (lx + 6) + ' ' + (botY - 8) + ' L ' + (lx + 6) + ' ' + wTop + ' Z', {
      fill: '#bae6fd', stroke: '#0284c7', 'stroke-width': 1.2
    });
    if (extra === 'hot') {
      out += circle(cx + 38, topY + 10, 9, { fill: '#f59e0b', stroke: '#d97706', 'stroke-width': 1.4 });
    } else if (extra === 'tap') {
      out += line(cx, topY - 12, cx, topY + 14, { stroke: '#0284c7', 'stroke-width': 3.5 });
    } else if (extra === 'ruler') {
      out += rect(lx - 24, topY + 38, 8, 48, { rx: 2, fill: '#fef3c7', stroke: '#92400e', 'stroke-width': 1.2 });
    }
    return out;
  }

  const D = {
    g1(c, revealed) {
      let body = '';
      body += rect(0, 0, 400, 248, { rx: 14, fill: '#f8fafc' });
      body += lab(100, 20, 'Bồn mẫu', 'Sample', '#334155', 22);
      body += lab(300, 20, 'Bồn thử', 'Test', '#334155', 22);
      body += line(200, 18, 200, 174, { stroke: '#cbd5e1', 'stroke-width': 2 });

      body += uTrap(96, 62, 3, '#cbd5e1', false, '');
      body += lab(100, 202, 'Còn 3 cm', 'Left 3 cm', '#0f172a', 22);

      const sinkCol = c.kind === 'ceramic' ? '#ffffff' : '#cbd5e1';
      const cm = revealed ? c.cm : 5;
      const extra = c.kind === 'hot' ? 'hot' : (c.kind === 'tap' ? 'tap' : (c.kind === 'ruler' ? 'ruler' : ''));
      body += uTrap(296, 62, cm, sinkCol, c.kind === 'plug', extra);

      if (revealed) {
        body += '<g class="found">' + lab(300, 202, c.res.vi, c.res.en, '#92400e', 22) + '</g>';
      } else {
        body += lab(300, 202, c.tag.vi, c.tag.en, '#1d4ed8', 22);
      }
      return body;
    },

    g2(c, revealed) {
      let body = '';
      body += rect(0, 0, 400, 248, { rx: 14, fill: '#f8fafc' });
      if (c.scene === 'cap') {
        body += uTrap(196, 48, 4, '#cbd5e1', false, '');
        body += rect(184, 152, 24, 12, { rx: 3, fill: '#f59e0b', stroke: '#92400e', 'stroke-width': 1.8 });
      } else if (c.scene === 'gurgle') {
        body += uTrap(196, 48, 3, '#cbd5e1', false, '');
        body += circle(168, 96, 5, { fill: '#ffffff', stroke: '#0284c7', 'stroke-width': 1.5 });
        body += circle(174, 114, 4, { fill: '#ffffff', stroke: '#0284c7', 'stroke-width': 1.5 });
      } else if (c.scene === 'floor') {
        body += rect(116, 40, 168, 108, { rx: 8, fill: '#e2e8f0', stroke: '#475569', 'stroke-width': 2 });
        body += rect(126, 98, 148, 44, { rx: 4, fill: '#bae6fd', stroke: '#0284c7', 'stroke-width': 1.4 });
        body += path('M 156 122 L 156 68 Q 200 50 244 68 L 244 122', { fill: 'none', stroke: '#334155', 'stroke-width': 4 });
        body += rect(182, 92, 36, 56, { fill: '#f8fafc', stroke: '#475569', 'stroke-width': 2 });
      } else if (c.scene === 'slow') {
        body += uTrap(196, 48, 4, '#cbd5e1', false, '');
        body += rect(178, 126, 36, 12, { rx: 4, fill: '#b45309', opacity: 0.85 });
      } else if (c.scene === 'dye') {
        body += uTrap(126, 48, 4, '#cbd5e1', false, '');
        body += uTrap(276, 48, 4, '#cbd5e1', false, 'tap');
        body += circle(126, 58, 5, { fill: '#2563eb' });
        body += line(184, 104, 214, 104, { stroke: '#475569', 'stroke-width': 2.5 });
      } else {
        body += uTrap(196, 48, 4, '#cbd5e1', false, '');
        body += line(154, 102, 238, 102, { stroke: '#b45309', 'stroke-width': 2.6, 'stroke-dasharray': '5 3' });
      }

      if (revealed) {
        body += '<g class="found">' + lab(200, 202, c.badge.vi, c.badge.en, '#92400e', 22) + '</g>';
      } else {
        body += lab(200, 202, c.label.vi, c.label.en, '#1d4ed8', 22);
      }
      return body;
    }
  };

  const GAMES = [
    {
      id: 'g1',
      task: 'p8bc-t1',
      name: q('Lớp nước còn sâu hơn hay cạn hơn?', 'Deeper or shallower water left?'),
      picks: [
        q('Còn sâu hơn 3\u00A0cm', 'Deeper than 3\u00A0cm'),
        q('Gần như vẫn thế', 'About the same'),
        q('Còn cạn hơn 3\u00A0cm', 'Shallower than 3\u00A0cm')
      ],
      cases: [
        {
          kind: 'ceramic', cm: 3, answer: 1,
          label: q('Đổi sang bồn sứ', 'Ceramic sink'),
          tag: q('Bồn sứ', 'Ceramic'),
          res: q('Còn ~3 cm', 'Left ~3 cm'),
          ask: q('Giả sử đổi bồn inox sang bồn sứ, khúc ống cong phía dưới giữ nguyên; sau 10 ngày mực nước còn ra sao?', 'Suppose you swap a steel sink for a ceramic one with the same bend; after 10 days how deep is the water?'),
          why: q('Giả sử vẫn còn khoảng 3\u00A0cm: chất liệu chậu phía trên không đổi khúc ống nước bên dưới.', 'Assumed still ~3\u00A0cm: the sink material above does not change the trap below.')
        },
        {
          kind: 'long', cm: 1, answer: 2,
          label: q('Bỏ suốt 20 ngày', 'Leave 20 days'),
          tag: q('20 ngày', '20 days'),
          res: q('Còn ~1 cm', 'Left ~1 cm'),
          ask: q('Giả sử không ai mở vòi suốt 20 ngày thay vì 10 ngày, trời vẫn 28\u00A0°C; lớp nước còn ra sao?', 'Suppose nobody runs the tap for 20 days instead of 10 at 28\u00A0°C; how deep is the water left?'),
          why: q('Giả sử còn khoảng 1\u00A0cm: để lâu gấp đôi nên nước mất đi nhiều hơn.', 'Assumed ~1\u00A0cm left: twice the time lets more water escape.')
        },
        {
          kind: 'hot', cm: 1.5, answer: 2,
          label: q('Trời nóng 36 °C', 'Hot 36 °C'),
          tag: q('Nóng 36 °C', 'Hot 36 °C'),
          res: q('Còn ~1,5 cm', 'Left ~1.5 cm'),
          ask: q('Giả sử trời nóng khô 36\u00A0°C suốt 10 ngày thay vì 28\u00A0°C; lớp nước chặn còn ra sao?', 'Suppose dry heat stays at 36\u00A0°C for 10 days instead of 28\u00A0°C; how deep is the water left?'),
          why: q('Giả sử còn khoảng 1,5\u00A0cm: trời nóng khô khiến nước hụt nhanh hơn.', 'Assumed ~1.5\u00A0cm left: hot dry air makes water drop faster.')
        },
        {
          kind: 'tap', cm: 5, answer: 0,
          label: q('Chiều nào cũng xả', 'Daily quick rinse'),
          tag: q('Xả mỗi chiều', 'Daily rinse'),
          res: q('Còn ~5 cm', 'Left ~5 cm'),
          ask: q('Giả sử chiều nào cũng mở vòi xả một chút trong 10 ngày; lớp nước chặn còn ra sao?', 'Suppose someone runs the tap briefly every evening for 10 days; how deep is the water left?'),
          why: q('Giả sử vẫn đầy khoảng 5\u00A0cm: nước xả thêm bù đầy lại khúc cong mỗi ngày.', 'Assumed full at ~5\u00A0cm: daily water refills the bend back to full.')
        },
        {
          kind: 'plug', cm: 4.5, answer: 0,
          label: q('Đậy kín nắp cao su', 'Rubber stopper'),
          tag: q('Đậy nắp kín', 'Plugged drain'),
          res: q('Còn ~4,5 cm', 'Left ~4.5 cm'),
          ask: q('Giả sử đậy kín miệng lỗ thoát bằng nắp cao su suốt 10 ngày ở 28\u00A0°C; lớp nước còn ra sao?', 'Suppose a rubber stopper seals the drain opening for 10 days at 28\u00A0°C; how deep is the water left?'),
          why: q('Giả sử còn khoảng 4,5\u00A0cm: nắp kín hạn chế hơi nước thoát ra ngoài.', 'Assumed ~4.5\u00A0cm left: the stopper limits water vapor escaping upward.')
        },
        {
          kind: 'ruler', cm: 3, answer: 1,
          label: q('Đổi người đo', 'Other measurer'),
          tag: q('Người khác', 'Other hand'),
          res: q('Còn ~3 cm', 'Left ~3 cm'),
          ask: q('Giả sử sau 10 ngày, một người khác đo mực nước theo đúng cách cũ; số đo còn lại ra sao?', 'Suppose after 10 days, another person measures the water depth the same way; what is the reading?'),
          why: q('Giả sử vẫn khoảng 3\u00A0cm: đổi người đo cùng cách không làm mực nước đổi.', 'Assumed still ~3\u00A0cm: another person measuring the same way does not change depth.')
        }
      ]
    },
    {
      id: 'g2',
      task: 'p8bc-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      picks: [q('A', 'A'), q('B', 'B'), q('C', 'C')],
      cases: [
        {
          scene: 'cap', answer: 0,
          label: q('Nút vặn đáy ống', 'Bottom twist cap'),
          badge: q('A · Lấy vật rơi, rác', 'A · Clear debris'),
          ask: q('Ở ngay đáy khúc ống cong có một nút vặn tròn. Dấu này dùng để làm gì?', 'Right at the bottom of the curved pipe sits a twist cap. What is it for?'),
          opts: [
            q('A: chỗ để người lớn mở lấy vật rơi hoặc rác đọng', 'A: a cap for adults to open and clear dropped items or debris'),
            q('B: chỗ để lắp thêm máy bơm đẩy nước lên bồn', 'B: a port to attach a pump pushing water back up'),
            q('C: chỗ để khí từ ngoài phòng thổi ngược xuống cống', 'C: a vent letting room air blow down into the sewer')
          ],
          why: q('A: nút vặn giúp người lớn hứng chậu rồi mở lấy rác hay nhẫn rơi mà không phải cắt ống.', 'A: the twist cap lets adults drain into a bucket and retrieve debris or dropped items.')
        },
        {
          scene: 'gurgle', answer: 1,
          label: q('Tiếng ọc lúc hết nước', 'Gurgle at end'),
          badge: q('B · Kéo không khí', 'B · Air pulled in'),
          ask: q('Khi bồn rửa vừa rút gần hết nước, ta nghe tiếng ọc nhỏ trong ống. Dấu này nói gì?', 'Right as a sink finishes draining, a small gurgle sounds in the pipe. What does that show?'),
          opts: [
            q('A: vỏ ống nhựa đang nở ra do nước nóng', 'A: the plastic pipe is expanding from warm water'),
            q('B: không khí bị kéo xuống theo dòng nước đang rút', 'B: air is being pulled down along with the draining water'),
            q('C: nước từ dưới cống đang phun ngược lên bồn', 'C: water from the sewer is shooting back into the sink')
          ],
          why: q('B: cuối dòng chảy, không khí luồn qua lỗ thoát tạo bọt và phát ra tiếng ọc.', 'B: as flow ends, air slips into the drain with the water, making bubbles and a gurgle.')
        },
        {
          scene: 'floor', answer: 1,
          label: q('Chén úp ở lỗ sàn', 'Cup in floor drain'),
          badge: q('B · Chặn khí bằng nước', 'B · Water seal cup'),
          ask: q('Lỗ thoát sàn nhà tắm không uốn chữ U nhưng bên trong có cái chén úp ngập nước. Đó là gì?', 'A bathroom floor drain has no U-bend, yet holds an inverted cup sitting in water. What is it?'),
          opts: [
            q('A: cái phễu chỉ dùng để đo lượng nước tắm mỗi ngày', 'A: a funnel solely for measuring daily shower water'),
            q('B: một kiểu chặn khí khác, cũng dùng lớp nước đọng', 'B: another gas-blocking trap that also uses standing water'),
            q('C: bộ phận làm nước sàn tự bốc hơi nhanh hơn', 'C: a part that makes floor water evaporate faster')
          ],
          why: q('B: vành chén ngập trong rãnh nước tạo lớp nước kín chặn khí cống giống khúc cong chữ U.', 'B: the inverted cup dips into standing water, forming a water seal just like a U-bend.')
        },
        {
          scene: 'slow', answer: 2,
          label: q('Rút chậm dần từng tuần', 'Drains slower'),
          badge: q('C · Cặn mỡ bám hẹp', 'C · Buildup narrows'),
          ask: q('Mỗi tuần bồn rửa chén lại rút nước chậm hơn một chút dù vòi vẫn mở như cũ. Dấu này nói gì?', 'Each week the kitchen sink drains a little slower even with the same water flow. What does that show?'),
          opts: [
            q('A: ống nhựa tự co nhỏ lại theo thời gian sử dụng', 'A: plastic pipes naturally shrink narrower over time'),
            q('B: nước máy mùa này đặc hơn hẳn so với tuần trước', 'B: tap water is much thicker this week than last week'),
            q('C: cặn mỡ và rác bám dần làm lòng ống hẹp lại', 'C: grease and food scraps build up, narrowing the pipe')
          ],
          why: q('C: dầu mỡ và vụn thức ăn bám vào thành trong khiến dòng nước thoát chậm dần.', 'C: grease and bits stick inside the pipe wall, narrowing the path and slowing flow.')
        },
        {
          scene: 'dye', answer: 2,
          label: q('Xả nước màu lại trong', 'Dye turns clear'),
          badge: q('C · Nước mới thế chỗ', 'C · Fresh water swaps'),
          ask: q('Nhỏ một giọt màu xanh vào khúc cong rồi mở vòi xả; lát sau nước đọng lại trong veo. Vì sao?', 'Drop blue dye into the bend and run the tap; soon the standing water looks clear again. Why?'),
          opts: [
            q('A: thành ống nhựa đã hút hết chất màu vào trong', 'A: the plastic pipe wall soaked up all the dye'),
            q('B: chất màu tự bay hơi biến mất ngay khi gặp vòi', 'B: the dye evaporated instantly when the tap turned on'),
            q('C: dòng nước mới đã đẩy nước cũ đi và thế chỗ', 'C: fresh water pushed the old water out and replaced it')
          ],
          why: q('C: mỗi lần xả, nước mới cuốn phần nước cũ xuống cống rồi tự đọng lại làm lớp chặn mới.', 'C: each flush pushes old water down the drain and leaves fresh water in the bend.')
        },
        {
          scene: 'ring', answer: 0,
          label: q('Vết ố ngang trong ống', 'Horizontal stain'),
          badge: q('A · Mực nước thường đứng', 'A · Usual water level'),
          ask: q('Nhìn ống nhựa trong suốt thấy một vòng ố ngang ở cả hai nhánh chữ U. Vòng đó đánh dấu gì?', 'A clear plastic bend shows a horizontal stain ring on both arms. What does it mark?'),
          opts: [
            q('A: mực nước đọng thường xuyên đứng ở đúng độ cao đó', 'A: the level where standing water normally rests'),
            q('B: đường hàn nhà máy nối hai nửa ống lại với nhau', 'B: the factory seam gluing two pipe halves together'),
            q('C: vạch mực tối đa không bao giờ được xả vượt qua', 'C: a maximum fill line water must never pass')
          ],
          why: q('A: cặn nhỏ lắng lâu ngày ngay mặt thoáng tạo vết ố ngang ở mực nước đọng thường trực.', 'A: tiny residues settle along the resting water surface, leaving a ring at the usual level.')
        }
      ]
    }
  ];

  function mount(host, opts) {
    const { h, bi, clear } = KL.ui;
    const done = opts && typeof opts.done === 'function' ? opts.done : function () {};
    let mode = 0, idx = 0;
    const right = [{}, {}], lock = [{}, {}], shown = [{}, {}];

    const modeRow = h('div.wk-seg', { 'data-role': 'mode' });
    const caseRow = h('div.wk-seg', { 'data-role': 'case' });
    const picBox = KL.svg.create(400, 248, {
      alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. Result shows only after your guess.')
    });
    picBox.setAttribute('data-role', 'picture');
    const askBox = h('div.wk-readout', { 'data-role': 'ask' });
    const pickRow = h('div.wk-seg', { 'data-role': 'pick' });
    const msgBox = h('div.wk-msg', { 'data-role': 'msg' });

    const modeBtns = GAMES.map((g, gi) => {
      const btn = h('button', { type: 'button', 'data-value': String(gi) }, [bi(g.name)]);
      btn.addEventListener('click', () => { mode = gi; idx = 0; render(); });
      modeRow.appendChild(btn);
      return btn;
    });

    const caseBtns = GAMES[0].cases.map((_, ci) => {
      const btn = h('button', { type: 'button', 'data-value': String(ci) });
      btn.addEventListener('click', () => { idx = ci; render(); });
      caseRow.appendChild(btn);
      return btn;
    });

    const pickBtns = [0, 1, 2].map((pi) => {
      const btn = h('button', { type: 'button', 'data-value': String(pi) });
      btn.addEventListener('click', () => onPick(pi));
      pickRow.appendChild(btn);
      return btn;
    });

    function unlockOthers(gIdx, keep) {
      let reopened = false;
      Object.keys(lock[gIdx]).forEach((k) => {
        if (Number(k) !== keep && lock[gIdx][k]) {
          delete lock[gIdx][k];
          delete shown[gIdx][k];
          reopened = true;
        }
      });
      return reopened;
    }

    function allLocked(gIdx) {
      const total = GAMES[gIdx].cases.length;
      let lockedCount = 0, rightCount = 0;
      for (let i = 0; i < total; i++) {
        if (lock[gIdx][i]) lockedCount++;
        if (right[gIdx][i]) rightCount++;
      }
      return lockedCount > 0 && lockedCount + rightCount >= total;
    }

    let lastMsg = q('Chọn một tình huống rồi đoán trước khi xem kết quả.', 'Pick a case and predict before seeing the result.');

    function onPick(pi) {
      const g = GAMES[mode], c = g.cases[idx], id = idx;
      if (right[mode][id]) {
        lastMsg = q('Câu này đã tính điểm rồi. ' + c.why.vi, 'This case is already counted. ' + c.why.en);
        render();
        return;
      }
      if (lock[mode][id]) {
        lastMsg = q('Câu này đã hiện kết quả nên tạm khoá; đoán đúng một câu khác để mở lại.', 'This case already showed the result and is locked; get another case right to reopen it.');
        render();
        return;
      }
      shown[mode][id] = true;
      if (pi === c.answer) {
        right[mode][id] = true;
        const reopened = unlockOthers(mode, id);
        const count = Object.keys(right[mode]).length;
        if (count >= NEED) done(g.task);
        lastMsg = q(
          c.why.vi + (reopened ? ' Các câu tạm khoá đã mở lại.' : '') + ' (' + count + '/' + NEED + ')',
          c.why.en + (reopened ? ' Locked cases are open again.' : '') + ' (' + count + '/' + NEED + ')'
        );
      } else {
        lock[mode][id] = true;
        if (allLocked(mode)) {
          unlockOthers(mode, -1);
          lastMsg = q(
            'Chưa khớp. ' + c.why.vi + ' Tất cả câu tạm khoá đã mở lại, con bấm thử lại nhé.',
            'Not quite. ' + c.why.en + ' All locked cases are open again—try them once more.'
          );
        } else {
          lastMsg = q(
            'Chưa khớp; câu này đã hiện kết quả và tạm khoá. ' + c.why.vi,
            'Not quite; this case showed the result and is temporarily locked. ' + c.why.en
          );
        }
      }
      render();
    }

    function render() {
      const g = GAMES[mode], c = g.cases[idx];
      modeBtns.forEach((btn, gi) => btn.setAttribute('aria-pressed', String(gi === mode)));
      caseBtns.forEach((btn, ci) => {
        const cur = g.cases[ci];
        clear(btn).appendChild(bi(cur.label));
        btn.setAttribute('aria-pressed', String(ci === idx));
        btn.setAttribute('data-mark', right[mode][ci] ? 'ok' : (lock[mode][ci] ? 'lock' : ''));
      });
      pickBtns.forEach((btn, pi) => {
        const lbl = g.id === 'g1' ? g.picks[pi] : c.opts[pi];
        clear(btn).appendChild(bi(lbl));
      });
      picBox.innerHTML = g.id === 'g1' ? D.g1(c, !!shown[mode][idx]) : D.g2(c, !!shown[mode][idx]);
      clear(askBox).appendChild(bi(c.ask));
      clear(msgBox).appendChild(bi(lastMsg));
    }

    host.appendChild(modeRow);
    host.appendChild(caseRow);
    host.appendChild(picBox);
    host.appendChild(askBox);
    host.appendChild(pickRow);
    host.appendChild(msgBox);
    render();
  }

  mount.model = { GAMES, NEED, draw: D };
  KL.registerWidget('p8-sink-trap/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
