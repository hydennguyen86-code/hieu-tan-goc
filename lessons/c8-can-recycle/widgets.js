/*
 * Interactive widget for c8-can-recycle: two predict-then-reveal games.
 * All case figures and numbers in Game 1 are assumed practice values.
 */
(function (root) {
  'use strict';
  const KL = root.KL;
  const { t, esc, card } = KL.svg;
  const attrs = (o) => o ? Object.keys(o).filter((k) => o[k] !== undefined && o[k] !== null).map((k) => ' ' + k + '="' + esc(o[k]) + '"').join('') : '';
  const rect = (x, y, w, h, o) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' + attrs(o) + '/>';
  const line = (x1, y1, x2, y2, o) => '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"' + attrs(o) + '/>';
  const circle = (cx, cy, r, o) => '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '"' + attrs(o) + '/>';
  const path = (d, o) => '<path d="' + d + '"' + attrs(o) + '/>';
  const q = (vi, en) => ({ vi, en });
  const lab = (x, y, vi, en, fill, size) => t(x, y, vi, en, { size: Math.max(22, size || 22), weight: 700, fill: fill || '#0f172a', anchor: 'middle' });
  const same = (x, y, s, fill, size) => t(x, y, s, s, { size: Math.max(22, size || 22), weight: 800, fill: fill || '#0f172a', anchor: 'middle' });

  const NEED = 4;

  function drawCan(x, y, w, h) {
    let s = '';
    s += rect(x, y, w, h, { rx: 6, fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 2 });
    s += path('M ' + (x + 2) + ' ' + (y + h * 0.42) + ' L ' + (x + w * 0.35) + ' ' + (y + h * 0.54) + ' L ' + (x + 2) + ' ' + (y + h * 0.68), {
      fill: 'none', stroke: '#64748b', 'stroke-width': 1.8
    });
    return s;
  }

  function drawFurnace(x, y, w, h) {
    let s = '';
    s += rect(x, y, w, h, { rx: 8, fill: '#c2410c', stroke: '#7c2d12', 'stroke-width': 2.2 });
    s += rect(x + 14, y + 18, w - 28, h - 32, { rx: 6, fill: '#fbbf24', stroke: '#d97706', 'stroke-width': 1.8 });
    return s;
  }

  function drawIngot(x, y, w, h, hi) {
    return rect(x, y, w, h, {
      rx: 6,
      fill: hi ? '#bfdbfe' : '#cbd5e1',
      stroke: hi ? '#1d4ed8' : '#475569',
      'stroke-width': hi ? 2.6 : 2,
      class: hi ? 'found' : undefined
    });
  }

  const GAMES = [
    {
      task: 'c8nl-t1',
      name: q('Nhôm thu được nhiều hơn hay ít hơn?', 'More or less aluminum?'),
      picks: [
        q('Nhiều hơn 95 kg', 'More than 95 kg'),
        q('Gần như vẫn thế', 'About the same'),
        q('Ít hơn 95 kg', 'Less than 95 kg')
      ],
      cases: [
        {
          short: q('200 kg lon', '200 kg cans'),
          ask: q('Giả sử thay vì 100\u00A0kg, ta nấu 200\u00A0kg lon đã rửa sạch ở lò 730\u00A0°C trong 60 phút.', 'Suppose instead of 100\u00A0kg, we melt 200\u00A0kg of clean cans at 730\u00A0°C for 60 minutes.'),
          answer: 0,
          why: q('Giả sử thu khoảng 190\u00A0kg: gấp đôi lượng lon sạch thì nhôm thu được nhiều hơn.', 'Assume about 190\u00A0kg: twice the clean cans yields more aluminum.'),
          draw(rev) {
            let s = '';
            s += drawCan(24, 34, 34, 54) + drawCan(64, 34, 34, 54);
            s += drawFurnace(124, 24, 96, 86);
            s += lab(200, 148, '200 kg lon', '200 kg cans', '#0f172a', 22);
            if (rev) {
              s += drawIngot(246, 32, 130, 34, true);
              s += drawIngot(246, 74, 130, 34, true);
              s += lab(200, 192, 'Nhiều hơn 95 kg', 'More than 95 kg', '#1d4ed8');
            } else {
              s += rect(246, 32, 130, 74, { rx: 8, fill: '#f8fafc', stroke: '#94a3b8', 'stroke-width': 2 });
              s += same(311, 78, '?', '#dc2626', 28);
              s += lab(200, 192, 'Đoán trước nhé', 'Predict first', '#334155');
            }
            return card(s, 238);
          }
        },
        {
          short: q('Khuôn tròn', 'Round mold'),
          ask: q('Giả sử giữ 100\u00A0kg lon sạch ở 730\u00A0°C trong 60 phút, chỉ đổi khuôn vuông sang khuôn tròn cùng sức chứa.', 'Suppose we keep 100\u00A0kg clean cans at 730\u00A0°C for 60 minutes, switching only from a square to a round mold of equal volume.'),
          answer: 1,
          why: q('Giả sử vẫn thu khoảng 95\u00A0kg: đổi hình dáng khuôn không làm đổi lượng nhôm.', 'Assume still about 95\u00A0kg: changing mold shape does not change the aluminum mass.'),
          draw(rev) {
            let s = '';
            s += rect(34, 34, 72, 72, { rx: 6, fill: '#e2e8f0', stroke: '#475569', 'stroke-width': 2 });
            s += line(122, 70, 152, 70, { stroke: '#475569', 'stroke-width': 3 });
            s += circle(202, 70, 36, { fill: '#e2e8f0', stroke: '#475569', 'stroke-width': 2 });
            if (rev) {
              s += drawIngot(264, 46, 114, 48, true);
              s += lab(200, 192, 'Gần như vẫn thế', 'About the same', '#1d4ed8');
            } else {
              s += rect(264, 40, 114, 62, { rx: 8, fill: '#f8fafc', stroke: '#94a3b8', 'stroke-width': 2 });
              s += same(321, 80, '?', '#dc2626', 28);
              s += lab(200, 192, 'Đoán trước nhé', 'Predict first', '#334155');
            }
            return card(s, 238);
          }
        },
        {
          short: q('Đổi người cân', 'New reader'),
          ask: q('Giả sử giữ nguyên mẻ 100\u00A0kg lon sạch ở 730\u00A0°C trong 60 phút, chỉ đổi người đứng đọc cân.', 'Suppose we keep the same 100\u00A0kg clean batch at 730\u00A0°C for 60 minutes, changing only who reads the scale.'),
          answer: 1,
          why: q('Giả sử vẫn thu khoảng 95\u00A0kg: đổi người đọc cân không làm đổi lượng nhôm.', 'Assume still about 95\u00A0kg: changing who reads the scale does not change the mass.'),
          draw(rev) {
            let s = '';
            s += drawFurnace(30, 28, 96, 84);
            s += rect(150, 48, 84, 56, { rx: 8, fill: '#e2e8f0', stroke: '#475569', 'stroke-width': 2 });
            s += circle(192, 76, 16, { fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
            s += line(192, 76, 200, 66, { stroke: '#dc2626', 'stroke-width': 2.2 });
            if (rev) {
              s += drawIngot(260, 46, 116, 48, true);
              s += lab(200, 192, 'Gần như vẫn thế', 'About the same', '#1d4ed8');
            } else {
              s += rect(260, 40, 116, 62, { rx: 8, fill: '#f8fafc', stroke: '#94a3b8', 'stroke-width': 2 });
              s += same(318, 80, '?', '#dc2626', 28);
              s += lab(200, 192, 'Đoán trước nhé', 'Predict first', '#334155');
            }
            return card(s, 238);
          }
        },
        {
          short: q('40 kg lon', '40 kg cans'),
          ask: q('Giả sử giữ lò 730\u00A0°C và 60 phút, nhưng chỉ đưa vào 40\u00A0kg lon đã rửa sạch.', 'Suppose we keep the furnace at 730\u00A0°C for 60 minutes, but load only 40\u00A0kg of clean cans.'),
          answer: 2,
          why: q('Giả sử thu khoảng 38\u00A0kg: lượng lon đưa vào ít hơn nên nhôm thu được ít hơn.', 'Assume about 38\u00A0kg: fewer cans loaded means less aluminum collected.'),
          draw(rev) {
            let s = '';
            s += drawCan(48, 46, 30, 46);
            s += drawFurnace(124, 24, 96, 86);
            s += lab(200, 148, '40 kg lon', '40 kg cans', '#0f172a', 22);
            if (rev) {
              s += drawIngot(266, 56, 78, 34, true);
              s += lab(200, 192, 'Ít hơn 95 kg', 'Less than 95 kg', '#1d4ed8');
            } else {
              s += rect(248, 38, 128, 66, { rx: 8, fill: '#f8fafc', stroke: '#94a3b8', 'stroke-width': 2 });
              s += same(312, 80, '?', '#dc2626', 28);
              s += lab(200, 192, 'Đoán trước nhé', 'Predict first', '#334155');
            }
            return card(s, 238);
          }
        },
        {
          short: q('Đổ mất gáo', 'Spilled ladle'),
          ask: q('Giả sử vẫn nấu 100\u00A0kg lon sạch ở 730\u00A0°C trong 60 phút, nhưng lúc rót bị đổ mất một gáo.', 'Suppose we melt 100\u00A0kg clean cans at 730\u00A0°C for 60 minutes, but one ladle spills while pouring.'),
          answer: 2,
          why: q('Giả sử chỉ còn khoảng 88\u00A0kg: bị đổ ra ngoài nên lượng nhôm vào khuôn ít hơn.', 'Assume only about 88\u00A0kg: spilling liquid outside leaves less metal in the mold.'),
          draw(rev) {
            let s = '';
            s += drawFurnace(32, 26, 94, 84);
            s += path('M 148 56 Q 178 44 196 76', { fill: 'none', stroke: '#f59e0b', 'stroke-width': 7 });
            s += circle(192, 102, 10, { fill: '#f59e0b', stroke: '#d97706', 'stroke-width': 1.6 });
            if (rev) {
              s += drawIngot(260, 52, 92, 38, true);
              s += lab(200, 192, 'Ít hơn 95 kg', 'Less than 95 kg', '#1d4ed8');
            } else {
              s += rect(252, 38, 122, 66, { rx: 8, fill: '#f8fafc', stroke: '#94a3b8', 'stroke-width': 2 });
              s += same(313, 80, '?', '#dc2626', 28);
              s += lab(200, 192, 'Đoán trước nhé', 'Predict first', '#334155');
            }
            return card(s, 238);
          }
        },
        {
          short: q('Rót khéo', 'Clean pour'),
          ask: q('Giả sử vẫn nấu 100\u00A0kg lon sạch ở 730\u00A0°C trong 60 phút, nhưng rót khéo hơn, không để nhôm dính lại thành lò.', 'Suppose we melt 100\u00A0kg clean cans at 730\u00A0°C for 60 minutes, pouring cleanly so no metal sticks to the wall.'),
          answer: 0,
          why: q('Giả sử thu khoảng 97\u00A0kg: ít bị dính lại thành lò nên nhôm vào khuôn nhiều hơn.', 'Assume about 97\u00A0kg: less metal left on furnace walls means more enters the mold.'),
          draw(rev) {
            let s = '';
            s += drawFurnace(32, 26, 94, 84);
            s += path('M 142 66 L 228 66', { fill: 'none', stroke: '#f59e0b', 'stroke-width': 8 });
            if (rev) {
              s += drawIngot(248, 42, 130, 50, true);
              s += lab(200, 192, 'Nhiều hơn 95 kg', 'More than 95 kg', '#1d4ed8');
            } else {
              s += rect(248, 38, 128, 66, { rx: 8, fill: '#f8fafc', stroke: '#94a3b8', 'stroke-width': 2 });
              s += same(312, 80, '?', '#dc2626', 28);
              s += lab(200, 192, 'Đoán trước nhé', 'Predict first', '#334155');
            }
            return card(s, 238);
          }
        }
      ]
    },
    {
      task: 'c8nl-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      picks: [q('A', 'A'), q('B', 'B'), q('C', 'C')],
      cases: [
        {
          short: q('Nam châm', 'Magnet'),
          ask: q('Đưa nam châm lại gần một cái lon rỗng nhưng nam châm không hút.', 'You hold a magnet near an empty drink can and it does not pull.'),
          choices: [
            q('A: lon làm bằng nhựa sơn màu bạc', 'A: the can is plastic painted silver'),
            q('B: lon làm bằng nhôm, không phải thép', 'B: the can is aluminum, not steel'),
            q('C: nam châm bị yếu nên không hút kim loại', 'C: the magnet is too weak for any metal')
          ],
          answer: 1,
          why: q('B: nam châm hút thép chứ không hút nhôm, nên lon không hút là lon nhôm.', 'B: magnets pull steel but not aluminum, so a non-magnetic can is aluminum.'),
          draw(rev) {
            let s = '';
            s += drawCan(94, 34, 56, 86);
            s += path('M 232 42 L 232 94 A 34 34 0 0 0 300 94 L 300 42', { fill: 'none', stroke: '#dc2626', 'stroke-width': 14 });
            s += line(174, 76, 206, 76, { stroke: '#64748b', 'stroke-width': 3 });
            if (rev) {
              s += rect(44, 132, 312, 68, { rx: 8, fill: '#dbeafe', stroke: '#2563eb', 'stroke-width': 2, class: 'found' });
              s += lab(200, 158, 'B: Lon nhôm', 'B: Aluminum', '#1d4ed8');
            } else {
              s += lab(200, 168, 'Chọn A, B hay C?', 'Pick A, B, or C?', '#334155');
            }
            return card(s, 222);
          }
        },
        {
          short: q('Ba mũi tên', 'Three arrows'),
          ask: q('Trên thân lon có in hình ba mũi tên nối vòng thành hình tam giác.', 'The side of the can shows three arrows chasing each other in a loop.'),
          choices: [
            q('A: lon phải giữ lạnh mới uống được', 'A: the can must stay cold before drinking'),
            q('B: lon chỉ chứa được nước có ga', 'B: the can can hold only fizzy drinks'),
            q('C: vật liệu này gom lại dùng tiếp được', 'C: this material can be collected and reused')
          ],
          answer: 2,
          why: q('C: vòng ba mũi tên báo vật liệu có thể gom lại để tái chế.', 'C: the three-arrow loop signals the material can be collected for recycling.'),
          draw(rev) {
            let s = '';
            s += drawCan(156, 24, 88, 98);
            s += path('M 200 44 L 222 86 L 178 86 Z', { fill: 'none', stroke: '#15803d', 'stroke-width': 4 });
            if (rev) {
              s += rect(44, 132, 312, 68, { rx: 8, fill: '#dbeafe', stroke: '#2563eb', 'stroke-width': 2, class: 'found' });
              s += lab(200, 158, 'C: Gom tái chế', 'C: Recyclable', '#1d4ed8');
            } else {
              s += lab(200, 168, 'Chọn A, B hay C?', 'Pick A, B, or C?', '#334155');
            }
            return card(s, 222);
          }
        },
        {
          short: q('Bóp nhẹ móp', 'Easy dent'),
          ask: q('Một cái lon mới mở rỗng, chỉ bóp nhẹ hai ngón tay đã thấy móp.', 'A freshly emptied can dents easily when squeezed gently with two fingers.'),
          choices: [
            q('A: lon làm bằng giấy bọc bạc mỏng', 'A: the can is paper wrapped in foil'),
            q('B: nhôm bị mềm đi khi đựng nước ngọt', 'B: soda makes aluminum turn soft'),
            q('C: vách lon cán rất mỏng cho nhẹ, đỡ tốn nhôm', 'C: walls are rolled very thin to save weight and metal')
          ],
          answer: 2,
          why: q('C: vách lon được cán cực mỏng để nhẹ và đỡ tốn nhôm.', 'C: can walls are rolled paper-thin to stay light and use less aluminum.'),
          draw(rev) {
            let s = '';
            s += path('M 164 26 L 236 26 L 226 68 L 236 114 L 164 114 L 174 68 Z', { fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 2.4 });
            s += line(122, 68, 158, 68, { stroke: '#ea580c', 'stroke-width': 3.5 });
            s += line(278, 68, 242, 68, { stroke: '#ea580c', 'stroke-width': 3.5 });
            if (rev) {
              s += rect(44, 132, 312, 68, { rx: 8, fill: '#dbeafe', stroke: '#2563eb', 'stroke-width': 2, class: 'found' });
              s += lab(200, 158, 'C: Vách rất mỏng', 'C: Thin walls', '#1d4ed8');
            } else {
              s += lab(200, 168, 'Chọn A, B hay C?', 'Pick A, B, or C?', '#334155');
            }
            return card(s, 222);
          }
        },
        {
          short: q('Thỏi nguội', 'Cool ingot'),
          ask: q('Thỏi nhôm mới đúc để nguội hẳn, sờ vào cứng và gõ nghe tiếng đanh.', 'A freshly cast aluminum bar cools completely, feels hard, and rings when tapped.'),
          choices: [
            q('A: nhôm đã đông đặc, vẫn là kim loại', 'A: aluminum solidified and is still metal'),
            q('B: nhôm đã hoá thành một loại đá cứng', 'B: aluminum turned into a type of hard stone'),
            q('C: thỏi nhôm còn rất nóng ở bên trong', 'C: the bar is still very hot inside')
          ],
          answer: 0,
          why: q('A: nhôm lỏng nguội đi thì đông đặc thành rắn và vẫn giữ tính chất kim loại.', 'A: cooled liquid aluminum solidifies back into solid metal.'),
          draw(rev) {
            let s = '';
            s += drawIngot(96, 44, 208, 64, false);
            s += line(160, 22, 186, 42, { stroke: '#64748b', 'stroke-width': 3 });
            s += line(240, 22, 214, 42, { stroke: '#64748b', 'stroke-width': 3 });
            if (rev) {
              s += rect(44, 132, 312, 68, { rx: 8, fill: '#dbeafe', stroke: '#2563eb', 'stroke-width': 2, class: 'found' });
              s += lab(200, 158, 'A: Vẫn là kim loại', 'A: Still metal', '#1d4ed8');
            } else {
              s += lab(200, 168, 'Chọn A, B hay C?', 'Pick A, B, or C?', '#334155');
            }
            return card(s, 222);
          }
        },
        {
          short: q('Lon nhẹ tênh', 'Light can'),
          ask: q('Cầm một cái lon rỗng trên tay thấy nhẹ tênh so với lon cùng cỡ bằng thép.', 'Holding an empty can feels feather-light compared to a steel can of the same size.'),
          choices: [
            q('A: nhôm có khối lượng riêng nhỏ, vách lại mỏng', 'A: aluminum has low density and thin walls'),
            q('B: bên trong lon chứa khí nhẹ nâng lên', 'B: the can holds a light gas that lifts it'),
            q('C: vỏ lon mất hết kim loại sau khi uống', 'C: the shell loses its metal after drinking')
          ],
          answer: 0,
          why: q('A: nhôm nhẹ hơn thép nhiều và vỏ lon cán rất mỏng.', 'A: aluminum is far less dense than steel and rolled very thin.'),
          draw(rev) {
            let s = '';
            s += drawCan(102, 42, 48, 70);
            s += rect(248, 34, 52, 78, { rx: 6, fill: '#64748b', stroke: '#1e293b', 'stroke-width': 2 });
            s += line(82, 118, 318, 118, { stroke: '#475569', 'stroke-width': 3 });
            if (rev) {
              s += rect(44, 132, 312, 68, { rx: 8, fill: '#dbeafe', stroke: '#2563eb', 'stroke-width': 2, class: 'found' });
              s += lab(200, 158, 'A: Nhôm rất nhẹ', 'A: Low density', '#1d4ed8');
            } else {
              s += lab(200, 168, 'Chọn A, B hay C?', 'Pick A, B, or C?', '#334155');
            }
            return card(s, 222);
          }
        },
        {
          short: q('Quặng bauxite', 'Bauxite ore'),
          ask: q('Ở vùng đất đỏ Tây Nguyên có những mỏ chứa nhiều quặng bauxite.', 'Red-soil highlands in Vietnam contain mines rich in bauxite ore.'),
          choices: [
            q('A: trong đất có sẵn từng thỏi nhôm tinh khiết', 'A: pure aluminum bars sit ready in the soil'),
            q('B: nhôm trong đó đang ở dạng hợp chất', 'B: aluminum there is locked inside compounds'),
            q('C: đất đỏ hình thành từ lon cũ chôn dưới đất', 'C: red soil formed from buried old cans')
          ],
          answer: 1,
          why: q('B: trong quặng bauxite, nhôm liên kết chặt trong hợp chất chứ không ở dạng kim loại sẵn.', 'B: in bauxite ore, aluminum is bound tightly in compounds rather than free metal.'),
          draw(rev) {
            let s = '';
            s += path('M 78 106 L 116 42 L 184 52 L 234 36 L 318 106 Z', { fill: '#b45309', stroke: '#78350f', 'stroke-width': 2.2 });
            s += circle(154, 78, 10, { fill: '#dc2626' });
            s += circle(174, 78, 10, { fill: '#cbd5e1' });
            s += circle(234, 72, 10, { fill: '#dc2626' });
            s += circle(254, 72, 10, { fill: '#cbd5e1' });
            if (rev) {
              s += rect(44, 132, 312, 68, { rx: 8, fill: '#dbeafe', stroke: '#2563eb', 'stroke-width': 2, class: 'found' });
              s += lab(200, 158, 'B: Dạng hợp chất', 'B: In compounds', '#1d4ed8');
            } else {
              s += lab(200, 168, 'Chọn A, B hay C?', 'Pick A, B, or C?', '#334155');
            }
            return card(s, 222);
          }
        }
      ]
    }
  ];

  function mount(el, opts) {
    const { h, bi, clear } = KL.ui;
    clear(el);
    let mode = 0;
    const cur = [0, 0];
    const shown = [{}, {}];
    const right = [{}, {}];
    const lock = [{}, {}];
    const last = [null, null];
    let msg = null;

    const modeSeg = h('div.wk-seg', { 'data-role': 'mode' });
    const modeBtns = GAMES.map((g, i) => {
      const b = h('button', { type: 'button', 'data-value': String(i) }, bi(g.name));
      b.addEventListener('click', () => { mode = i; msg = null; draw(); });
      modeSeg.appendChild(b);
      return b;
    });

    const caseSeg = h('div.wk-seg', { 'data-role': 'case' });
    const caseBtns = GAMES[0].cases.map((_, i) => {
      const b = h('button', { type: 'button', 'data-value': String(i) });
      b.addEventListener('click', () => { cur[mode] = i; msg = null; draw(); });
      caseSeg.appendChild(b);
      return b;
    });

    const pic = h('div.wk-pic', { 'data-role': 'picture' });
    const promptEl = h('p.wk-ask');
    const choiceList = h('div.wk-choices');

    const pickSeg = h('div.wk-seg', { 'data-role': 'pick' });
    const pickBtns = [0, 1, 2].map((i) => {
      const b = h('button', { type: 'button', 'data-value': String(i) });
      b.addEventListener('click', () => onPick(i));
      pickSeg.appendChild(b);
      return b;
    });

    const msgEl = h('div.wk-msg', { 'data-role': 'msg' });

    el.appendChild(modeSeg);
    el.appendChild(caseSeg);
    el.appendChild(pic);
    el.appendChild(promptEl);
    el.appendChild(choiceList);
    el.appendChild(pickSeg);
    el.appendChild(msgEl);

    function onPick(p) {
      const g = GAMES[mode];
      const id = cur[mode];
      const c = g.cases[id];
      const wasLock = !!lock[mode][id];
      if (wasLock) {
        shown[mode][id] = true;
        msg = q(
          'Câu này đã hiện kết quả ở lần trước; thử đoán đúng một câu khác để mở lại câu này nhé.',
          'This case already revealed its result earlier; try another case to unlock this one.'
        );
        draw();
        return;
      }
      let unlocked = false;
      if (!shown[mode][id]) {
        if (p === c.answer) {
          right[mode][id] = true;
          Object.keys(lock[mode]).forEach((k) => {
            if (lock[mode][k]) {
              lock[mode][k] = false;
              shown[mode][k] = false;
              unlocked = true;
            }
          });
        } else {
          lock[mode][id] = true;
        }
      }
      shown[mode][id] = true;
      last[mode] = id;

      const allLocked = g.cases.every((_, k) => right[mode][k] || lock[mode][k]);
      const score = Object.keys(right[mode]).filter((k) => right[mode][k]).length;
      if (allLocked && score < NEED) {
        Object.keys(lock[mode]).forEach((k) => {
          if (lock[mode][k]) {
            lock[mode][k] = false;
            shown[mode][k] = false;
          }
        });
        msg = q(
          c.why.vi + ' Các câu sai đã mở lại, con bấm câu khác để thử lại nhé.',
          c.why.en + ' Missed cases are unlocked again; pick another case to retry.'
        );
      } else if (p === c.answer) {
        const extraVi = unlocked ? ' Câu trước đã mở lại rồi đó!' : '';
        const extraEn = unlocked ? ' The earlier locked case is unlocked!' : '';
        msg = q(c.why.vi + extraVi, c.why.en + extraEn);
      } else {
        msg = q(c.why.vi, c.why.en);
      }

      const done = typeof opts === 'function' ? opts : (opts && (opts.done || opts.onTask));
      if (score >= NEED && done) done(g.task);
      draw();
    }

    function draw() {
      const g = GAMES[mode];
      const id = cur[mode];
      const c = g.cases[id];
      const rev = !!shown[mode][id];

      modeBtns.forEach((b, i) => b.setAttribute('aria-pressed', i === mode ? 'true' : 'false'));
      caseBtns.forEach((b, i) => {
        clear(b);
        b.appendChild(bi(g.cases[i].short));
        b.setAttribute('aria-pressed', i === id ? 'true' : 'false');
        if (right[mode][i]) b.setAttribute('data-mark', 'ok');
        else if (lock[mode][i]) b.setAttribute('data-mark', 'lock');
        else b.setAttribute('data-mark', '');
      });

      pic.innerHTML = c.draw(rev);
      clear(promptEl);
      promptEl.appendChild(bi(c.ask));

      clear(choiceList);
      if (c.choices) {
        c.choices.forEach((ch) => choiceList.appendChild(h('p.wk-ch', {}, bi(ch))));
      }

      pickBtns.forEach((b, i) => {
        clear(b);
        b.appendChild(bi(g.picks[i]));
      });

      clear(msgEl);
      if (msg) {
        msgEl.appendChild(bi(msg));
      } else {
        const done = Object.keys(right[mode]).filter((k) => right[mode][k]).length;
        msgEl.appendChild(bi(q(
          'Đoán trước khi xem kết quả (' + done + '/' + NEED + ' câu đúng lần đầu).',
          'Predict before seeing the result (' + done + '/' + NEED + ' right on first try).'
        )));
      }
    }

    draw();
  }

  mount.model = { GAMES, NEED };
  KL.widgets = KL.widgets || {};
  KL.widgets['c8-can-recycle/lab'] = mount;
})(typeof window !== 'undefined' ? window : globalThis);
