/* c8-can-liner/lab — two predict-before-reveal games (6 cases x 3 picks each, need 4) */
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
  const same = (x, y, s, fill, size) => t(x, y, s, s, { size: Math.max(22, size || 22), weight: 800, fill: fill || '#0f172a', anchor: 'middle' });
  const q = (vi, en) => ({ vi, en });
  const NEED = 4;

  function canCup(cx, botY, hCup, liquidFill, foilHalf, showResult, mgLeft, bubbles) {
    const x = cx - 40, topY = botY - hCup;
    const liqTop = botY - Math.round(hCup * 0.65);
    const foilTop = foilHalf ? liqTop - 20 : liqTop + 6;
    const foilBot = foilHalf ? liqTop + 24 : botY - 8;
    const foilW = showResult ? Math.max(8, Math.round(22 - mgLeft * 0.16)) : 22;
    let out = '';
    out += rect(x, topY, 80, hCup, { rx: 8, fill: '#f8fafc', stroke: '#475569', 'stroke-width': 2 });
    out += rect(x + 3, liqTop, 74, botY - liqTop - 3, { rx: 5, fill: liquidFill, opacity: 0.72 });
    out += rect(cx - Math.round(foilW / 2), foilTop, foilW, foilBot - foilTop, {
      rx: 2, fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 1.8
    });
    if (showResult && bubbles > 0) {
      for (let i = 0; i < bubbles; i++) {
        const bx = cx - 18 + (i % 4) * 12;
        const by = liqTop + 14 + Math.floor(i / 4) * 15;
        out += circle(bx, by, 3, { fill: '#ffffff', stroke: '#64748b', 'stroke-width': 1.2 });
      }
    }
    return out;
  }

  const D = {
    g1(c, revealed) {
      let body = '';
      body += rect(0, 0, 400, 248, { rx: 14, fill: '#f8fafc' });
      body += lab(100, 20, 'Li mẫu', 'Sample', '#334155', 22);
      body += lab(300, 20, 'Li thử', 'Test', '#334155', 22);
      body += line(200, 18, 200, 174, { stroke: '#cbd5e1', 'stroke-width': 2 });

      body += canCup(100, 166, 94, '#d9a07e', false, true, 40, 4);
      body += lab(100, 206, 'Mất 40 mg', 'Loses 40 mg', '#0f172a', 20);

      const cupStroke = c.kind === 'color' ? '#94a3b8' : '#475569';
      const cupFill = c.kind === 'color' ? '#ffffff' : '#f8fafc';
      const x = 300 - 40, topY = 72, botY = 166, liqTop = 104;
      const foilHalf = c.kind === 'half';
      const foilTop = foilHalf ? 84 : 110;
      const foilBot = foilHalf ? 128 : 158;
      const foilW = revealed ? Math.max(8, Math.round(22 - c.mg * 0.16)) : 22;
      body += rect(x, topY, 80, 94, { rx: 8, fill: cupFill, stroke: cupStroke, 'stroke-width': 2 });
      body += rect(x + 3, liqTop, 74, botY - liqTop - 3, { rx: 5, fill: '#d9a07e', opacity: 0.72 });
      body += rect(300 - Math.round(foilW / 2), foilTop, foilW, foilBot - foilTop, {
        rx: 2, fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 1.8
      });
      if (c.kind === 'warm') {
        body += path('M 274 70 Q 278 66 274 62 M 300 70 Q 304 66 300 62 M 326 70 Q 330 66 326 62', {
          fill: 'none', stroke: '#ea580c', 'stroke-width': 2
        });
      }
      if (c.kind === 'tongs') {
        body += path('M 326 64 L 306 106 M 334 68 L 310 106', { fill: 'none', stroke: '#64748b', 'stroke-width': 2.2 });
      }
      if (revealed) {
        const bCount = c.mg > 50 ? 8 : (c.mg < 25 ? 2 : 4);
        for (let i = 0; i < bCount; i++) {
          const bx = 282 + (i % 4) * 12;
          const by = 118 + Math.floor(i / 4) * 15;
          body += circle(bx, by, 3, { fill: '#ffffff', stroke: '#64748b', 'stroke-width': 1.2 });
        }
        body += '<g class="found">' + lab(300, 206, c.res.vi, c.res.en, '#92400e', 20) + '</g>';
      } else {
        body += lab(300, 206, c.tag.vi, c.tag.en, '#1d4ed8', 20);
      }
      return body;
    },

    g2(c, revealed) {
      let body = '';
      body += rect(0, 0, 400, 248, { rx: 14, fill: '#f8fafc' });
      if (c.scene === 'taste') {
        body += rect(144, 24, 112, 110, { rx: 10, fill: '#f8fafc', stroke: '#475569', 'stroke-width': 2 });
        body += rect(148, 52, 104, 78, { rx: 6, fill: '#d9a07e', opacity: 0.78 });
        body += same(180, 98, 'H⁺', '#991b1b', 22);
        body += rect(216, 80, 22, 22, { rx: 3, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.6 });
      } else if (c.scene === 'cut') {
        body += rect(112, 26, 76, 106, { rx: 6, fill: '#e2e8f0', stroke: '#475569', 'stroke-width': 2 });
        body += rect(212, 26, 76, 106, { rx: 6, fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 2 });
        body += rect(216, 30, 68, 98, { rx: 4, fill: '#fef08a', opacity: 0.55, stroke: '#ea580c', 'stroke-width': 1.8 });
      } else if (c.scene === 'magnet') {
        body += rect(94, 30, 74, 100, { rx: 8, fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 2 });
        body += path('M 244 48 L 284 48 A 30 30 0 0 1 284 108 L 244 108 L 244 90 L 278 90 A 12 12 0 0 0 278 66 L 244 66 Z', {
          fill: '#dc2626', stroke: '#991b1b', 'stroke-width': 1.8
        });
        body += rect(232, 48, 14, 18, { fill: '#e2e8f0', stroke: '#475569', 'stroke-width': 1.4 });
        body += rect(232, 90, 14, 18, { fill: '#e2e8f0', stroke: '#475569', 'stroke-width': 1.4 });
      } else if (c.scene === 'scrape') {
        body += rect(86, 44, 92, 70, { rx: 6, fill: '#f1f5f9', stroke: '#475569', 'stroke-width': 2 });
        body += rect(222, 44, 92, 70, { rx: 6, fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 2 });
        body += line(188, 79, 212, 79, { stroke: '#475569', 'stroke-width': 2.5 });
      } else if (c.scene === 'bubbles') {
        body += canCup(200, 134, 104, '#d9a07e', false, true, 40, 8);
      } else {
        body += rect(74, 38, 56, 82, { rx: 6, fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 2 });
        body += rect(170, 62, 60, 38, { rx: 14, fill: '#e2e8f0', stroke: '#ea580c', 'stroke-width': 2 });
        body += rect(270, 38, 56, 82, { rx: 6, fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 2 });
        body += line(140, 80, 160, 80, { stroke: '#475569', 'stroke-width': 2.2 });
        body += line(240, 80, 260, 80, { stroke: '#475569', 'stroke-width': 2.2 });
      }
      if (revealed) {
        body += '<g class="found">' + lab(200, 198, c.badge.vi, c.badge.en, '#92400e', 20) + '</g>';
      } else {
        body += lab(200, 198, c.label.vi, c.label.en, '#1d4ed8', 20);
      }
      return body;
    }
  };

  const GAMES = [
    {
      id: 'g1',
      task: 'c8ln-t1',
      name: q('Lá nhôm mất nhiều hơn hay ít hơn?', 'Does the aluminum foil lose more or less?'),
      picks: [
        q('Mất nhiều hơn 40\u00A0mg', 'Loses more than 40\u00A0mg'),
        q('Gần như vẫn thế', 'About the same'),
        q('Mất ít hơn 40\u00A0mg', 'Loses less than 40\u00A0mg')
      ],
      cases: [
        {
          kind: 'short', mg: 15, answer: 2,
          label: q('Ngâm một ngày', 'Soak one day'),
          tag: q('Một ngày', 'One day'),
          res: q('Mất ~15 mg', 'Lost ~15 mg'),
          ask: q('Giả sử chỉ ngâm lá nhôm trong giấm một ngày thay vì ba ngày; khối lượng nhôm mất đi ra sao?', 'Suppose the foil soaks in vinegar for one day instead of three; how much mass is lost?'),
          why: q('Giả sử mất khoảng 15\u00A0mg: thời gian chạm giấm ngắn hơn nên lượng nhôm tan ít hơn.', 'Assumed ~15\u00A0mg lost: less time in vinegar means less aluminum dissolves.')
        },
        {
          kind: 'warm', mg: 65, answer: 0,
          label: q('Li ấm 40 °C', 'Warm 40 °C'),
          tag: q('Ấm 40 °C', 'Warm 40 °C'),
          res: q('Mất ~65 mg', 'Lost ~65 mg'),
          ask: q('Giả sử giữ li giấm ấm ở 40\u00A0°C suốt ba ngày thay vì 28\u00A0°C; lá nhôm mất đi ra sao?', 'Suppose the vinegar cup stays warm at 40\u00A0°C for three days instead of 28\u00A0°C; how much is lost?'),
          why: q('Giả sử mất khoảng 65\u00A0mg: ấm hơn khiến phản ứng diễn ra nhanh hơn.', 'Assumed ~65\u00A0mg lost: warmer liquid makes the reaction run faster.')
        },
        {
          kind: 'long', mg: 75, answer: 0,
          label: q('Để tới sáu ngày', 'Leave six days'),
          tag: q('Sáu ngày', 'Six days'),
          res: q('Mất ~75 mg', 'Lost ~75 mg'),
          ask: q('Giả sử ngâm lá nhôm tới sáu ngày thay vì ba ngày, mọi thứ khác y hệt; lượng mất ra sao?', 'Suppose the foil stays in vinegar for six days instead of three, all else equal; how much is lost?'),
          why: q('Giả sử mất khoảng 75\u00A0mg: thời gian dài gấp đôi nên lượng nhôm tan nhiều hơn.', 'Assumed ~75\u00A0mg lost: double the time lets more aluminum dissolve.')
        },
        {
          kind: 'color', mg: 40, answer: 1,
          label: q('Đổi màu li', 'Swap cup color'),
          tag: q('Li trắng', 'White cup'),
          res: q('Mất ~40 mg', 'Lost ~40 mg'),
          ask: q('Giả sử đổi từ li nhựa xanh sang li nhựa trắng cùng cỡ, mọi thứ khác giữ nguyên; lượng mất ra sao?', 'Suppose you swap a blue plastic cup for a white one of the same size; how much is lost?'),
          why: q('Giả sử vẫn khoảng 40\u00A0mg: màu của chiếc li không ảnh hưởng tới phản ứng bên trong.', 'Assumed still ~40\u00A0mg: the cup color does not change the reaction inside.')
        },
        {
          kind: 'tongs', mg: 40, answer: 1,
          label: q('Đổi người gắp', 'Other helper'),
          tag: q('Người khác', 'Other hand'),
          res: q('Mất ~40 mg', 'Lost ~40 mg'),
          ask: q('Giả sử sau ba ngày, một bạn khác gắp lá nhôm ra rửa và lau khô theo đúng cách cũ; lượng mất ra sao?', 'Suppose after three days, another friend lifts, rinses, and dries the foil the same way; how much is lost?'),
          why: q('Giả sử vẫn khoảng 40\u00A0mg: đổi người gắp cùng cách không làm thay đổi lượng nhôm đã tan.', 'Assumed still ~40\u00A0mg: a different person using the same steps does not change how much dissolved.')
        },
        {
          kind: 'half', mg: 20, answer: 2,
          label: q('Nhúng một nửa', 'Dip half'),
          tag: q('Nửa lá nhôm', 'Half dipped'),
          res: q('Mất ~20 mg', 'Lost ~20 mg'),
          ask: q('Giả sử chỉ nhúng ngập một nửa lá nhôm vào giấm trong ba ngày; lượng nhôm mất đi ra sao?', 'Suppose only half of the aluminum foil dips into the vinegar for three days; how much is lost?'),
          why: q('Giả sử mất khoảng 20\u00A0mg: phần mặt nhôm chạm giấm giảm một nửa nên lượng tan ít hơn.', 'Assumed ~20\u00A0mg lost: half the surface touches vinegar, so less dissolves.')
        }
      ]
    },
    {
      id: 'g2',
      task: 'c8ln-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      picks: [q('A', 'A'), q('B', 'B'), q('C', 'C')],
      cases: [
        {
          scene: 'taste', answer: 0,
          label: q('Vừa ngọt vừa chua', 'Sweet and sour'),
          badge: q('A · Đường và acid', 'A · Sugar and acid'),
          ask: q('Nước ngọt để hết lạnh thấy vừa ngọt vừa chua. Dấu này cho biết điều gì?', 'A warm soft drink tastes both sweet and sour. What does this clue tell you?'),
          opts: [
            q('A: trong nước có cả đường và acid', 'A: the drink has both sugar and acid'),
            q('B: nước lạnh biến đường thành muối', 'B: cold water turns sugar into salt'),
            q('C: vỏ lon tan ra tạo vị ngọt', 'C: the can wall dissolves into sugar')
          ],
          why: q('A: nước ngọt chứa cả đường lẫn acid; khi hết lạnh vị chua lộ rõ hơn.', 'A: soft drinks hold both sugar and acid; warming makes the sour taste stand out.')
        },
        {
          scene: 'cut', answer: 1,
          label: q('Mặt trong hơi mờ', 'Duller inside'),
          badge: q('B · Có màng tráng', 'B · Has a liner'),
          ask: q('Mặt trong lon mờ hơn mép nhôm vừa cắt và sờ thấy trơn. Dấu này nói lên điều gì?', 'The inner can wall looks duller than the cut edge and feels slick. What does that show?'),
          opts: [
            q('A: mặt trong làm bằng giấy ép', 'A: the inner wall is pressed paper'),
            q('B: có lớp màng mỏng tráng trên nhôm', 'B: a thin liner coats the aluminum'),
            q('C: nhôm ở mặt trong dày hơn mép cắt', 'C: inner aluminum is thicker than the edge')
          ],
          why: q('B: nhà máy tráng một lớp màng nhựa mỏng phủ lên mặt trong của vỏ nhôm.', 'B: the factory sprays a thin plastic liner over the inside aluminum.')
        },
        {
          scene: 'magnet', answer: 1,
          label: q('Nam châm không hút', 'Magnet ignores'),
          badge: q('B · Thân bằng nhôm', 'B · Aluminum body'),
          ask: q('Đưa nam châm lại sát thân lon nước ngọt mà không thấy hút. Dấu này gợi điều gì?', 'A magnet held against a drink can does not pull it. What does this clue suggest?'),
          opts: [
            q('A: lớp sơn ngoài chặn hết lực từ', 'A: outer paint blocks all magnetic pull'),
            q('B: thân lon bằng nhôm, không phải thép', 'B: the can body is aluminum, not steel'),
            q('C: nam châm chỉ hút kim loại nặng', 'C: magnets only pull heavy metals')
          ],
          why: q('B: nam châm hút sắt và thép, không hút nhôm.', 'B: magnets pull iron and steel, not aluminum.')
        },
        {
          scene: 'scrape', answer: 2,
          label: q('Cạo sáng rồi xỉn', 'Bright then dull'),
          badge: q('C · Lớp oxide mỏng', 'C · Thin oxide'),
          ask: q('Miếng nhôm mới cạo sáng loáng, để ngoài không khí lát sau hơi xỉn đi. Vì sao?', 'Freshly scraped aluminum shines, then looks slightly dull in air. Why?'),
          opts: [
            q('A: nhôm tự hút bụi bẩn trong phòng', 'A: aluminum pulls room dust onto itself'),
            q('B: hơi nước làm nhôm mềm và mờ đi', 'B: water vapor makes aluminum turn soft'),
            q('C: oxygen trong không khí tạo lớp oxide rất mỏng', 'C: oxygen in air forms a very thin oxide coat')
          ],
          why: q('C: nhôm gặp oxygen trong không khí tạo ngay lớp aluminium oxide rất mỏng.', 'C: aluminum reacts with oxygen in air to form a very thin oxide layer.')
        },
        {
          scene: 'bubbles', answer: 2,
          label: q('Bọt bám lá nhôm', 'Bubbles on foil'),
          badge: q('C · Khí hydrogen', 'C · Hydrogen gas'),
          ask: q('Thả lá nhôm vào li dung dịch acid thấy nhiều bọt nhỏ bám đầy mặt lá. Bọt đó nói gì?', 'Aluminum foil in an acid cup grows tiny bubbles across its surface. What do they show?'),
          opts: [
            q('A: nước trong li đang bắt đầu sôi', 'A: water in the cup is starting to boil'),
            q('B: không khí bám sẵn trên lá đang nổi', 'B: trapped room air is just floating off'),
            q('C: khí hydrogen đang sinh ra từ phản ứng', 'C: hydrogen gas is forming from the reaction')
          ],
          why: q('C: acid tác dụng với nhôm sinh ra muối nhôm tan và khí hydrogen.', 'C: acid reacts with aluminum to form dissolved aluminum salt and hydrogen gas.')
        },
        {
          scene: 'melt', answer: 0,
          label: q('Đúc lại lon mới', 'Melted to new'),
          badge: q('A · Chỉ đổi thể', 'A · State change'),
          ask: q('Lon nhôm cũ đem nấu chảy rồi đúc lại thành tấm làm lon mới. Quá trình nấu chảy đó là gì?', 'Old aluminum cans are melted and cast into sheets for new cans. What is the melting step?'),
          opts: [
            q('A: nhôm vẫn là nhôm, chỉ đổi thể', 'A: aluminum stays aluminum, only changing state'),
            q('B: nhôm đã biến thành kim loại mới', 'B: aluminum turns into a brand-new metal'),
            q('C: lửa đã tạo thêm khối lượng nhôm', 'C: heat creates extra aluminum mass')
          ],
          why: q('A: nóng chảy rồi đông đặc chỉ là đổi thể, không sinh chất mới.', 'A: melting and solidifying only change state; no new substance forms.')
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
  KL.registerWidget('c8-can-liner/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
