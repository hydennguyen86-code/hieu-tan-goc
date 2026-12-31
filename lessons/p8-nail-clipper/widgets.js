/*
 * p8-nail-clipper/lab — Hai trò đoán trước cho bài Cái bấm móng tay (KHTN 8).
 * Các con số lực trong trò 1 là số giả sử để học sinh luyện so sánh.
 */
(function (root) {
  'use strict';
  const KL = root.KL;
  const { t, esc } = KL.svg;
  const q = (vi, en) => ({ vi, en });
  const attrs = (o) => o ? Object.keys(o).filter((k) => o[k] !== undefined && o[k] !== null).map((k) => ' ' + k + '="' + esc(o[k]) + '"').join('') : '';
  const rect = (x, y, w, hh, o) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + hh + '"' + attrs(o) + '/>';
  const line = (x1, y1, x2, y2, o) => '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"' + attrs(o) + '/>';
  const circle = (cx, cy, r, o) => '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '"' + attrs(o) + '/>';
  const path = (d, o) => '<path d="' + d + '"' + attrs(o) + '/>';
  const lab = (x, y, vi, en, fill, size) => t(x, y, vi, en, { size: Math.max(22, size || 22), weight: 700, fill: fill || '#0f172a', anchor: 'middle' });
  const same = (x, y, s, fill, size) => t(x, y, s, s, { size: Math.max(22, size || 22), weight: 800, fill: fill || '#0f172a', anchor: 'middle' });

  function drawClipper(ox, oy, opts) {
    const o = opts || {};
    const leverFill = o.leverColor || '#2563eb';
    const jawThick = o.thick ? 14 : 9;
    const bumpX = o.nearPin ? ox + 78 : ox + 90;
    let s = '';
    // Lower and upper steel jaws
    s += rect(ox + 60, oy + 54, 150, jawThick, { rx: 4, fill: '#e2e8f0', stroke: '#475569', 'stroke-width': 1.8 });
    s += rect(ox + 60, oy + 34, 150, jawThick, { rx: 4, fill: '#e2e8f0', stroke: '#475569', 'stroke-width': 1.8 });
    // Curved blades at left
    s += path('M ' + (ox + 60) + ' ' + (oy + 34) + ' Q ' + (ox + 48) + ' ' + (oy + 44) + ' ' + (ox + 56) + ' ' + (oy + 48), { fill: 'none', stroke: '#475569', 'stroke-width': 2.5 });
    s += path('M ' + (ox + 60) + ' ' + (oy + 54 + jawThick) + ' Q ' + (ox + 48) + ' ' + (oy + 54) + ' ' + (ox + 56) + ' ' + (oy + 50), { fill: 'none', stroke: '#475569', 'stroke-width': 2.5 });
    // Rivet at tail
    s += circle(ox + 196, oy + 49, 4.5, { fill: '#334155' });
    // Vertical pin near blades
    s += rect(ox + 68, oy + 14, 7, 54, { rx: 2, fill: '#334155' });
    // Blue lever bar on top
    s += path('M ' + (ox + 68) + ' ' + (oy + 18) + ' L ' + (ox + 214) + ' ' + (oy + 4) + ' L ' + (ox + 216) + ' ' + (oy + 14) + ' L ' + (ox + 70) + ' ' + (oy + 26) + ' Z', {
      fill: leverFill, stroke: '#1e3a8a', 'stroke-width': 1.6
    });
    // Orange fulcrum bump under lever
    s += rect(bumpX, oy + 22, 10, 12, { rx: 3, fill: '#f97316', stroke: '#c2410c', 'stroke-width': 1.4 });
    return s;
  }

  const NEED = 4;
  const GAMES = [
    {
      task: 'p8oc-t1',
      name: q('Lưỡi ép mạnh hơn hay nhẹ hơn?', 'Stronger or weaker jaw squeeze?'),
      rule: q(
        'Mẫu giả sử: ngón tay ấn 10\u00A0N ở đầu cần, lưỡi ép 60\u00A0N. Đoán xem mỗi thay đổi làm lưỡi ép mạnh hơn, gần như vẫn thế hay nhẹ hơn 60\u00A0N.',
        'Assumed sample: thumb presses 10\u00A0N at the lever tip, blades squeeze 60\u00A0N. Predict if each change makes the squeeze stronger, about the same, or weaker than 60\u00A0N.'
      ),
      picks: [
        q('Mạnh hơn 60\u00A0N', 'Stronger than 60\u00A0N'),
        q('Gần như vẫn thế', 'About the same'),
        q('Nhẹ hơn 60\u00A0N', 'Weaker than 60\u00A0N')
      ],
      cases: [
        {
          tag: q('Ca 1', 'Case 1'),
          ask: q('Giả sử ngón tay ấn mạnh gấp đôi, lên 20\u00A0N ở cùng chỗ trên cần.', 'Suppose the thumb presses twice as hard, 20\u00A0N at the same spot.'),
          answer: 0,
          why: q('Lực ấn tăng gấp đôi lên 20\u00A0N nên lưỡi ép tăng lên khoảng 120\u00A0N, mạnh hơn 60\u00A0N.', 'Doubling thumb force to 20\u00A0N raises the squeeze to about 120\u00A0N, stronger than 60\u00A0N.'),
          draw(done) {
            let s = drawClipper(60, 26);
            s += lab(200, 134, 'Ấn 20 N', 'Press 20 N', '#0f172a');
            if (done) {
              s += rect(28, 172, 344, 56, { rx: 8, fill: '#dcfce7', stroke: '#16a34a', 'stroke-width': 2, class: 'found' });
              s += same(200, 208, '≈ 120 N (> 60 N)', '#166534', 22);
            }
            return s;
          }
        },
        {
          tag: q('Ca 2', 'Case 2'),
          ask: q('Giả sử ngón tay chỉ ấn nhẹ một nửa, còn 5\u00A0N ở đầu cần.', 'Suppose the thumb presses half as hard, only 5\u00A0N at the tip.'),
          answer: 2,
          why: q('Lực ấn giảm một nửa xuống 5\u00A0N nên lưỡi ép giảm còn khoảng 30\u00A0N, nhẹ hơn 60\u00A0N.', 'Halving thumb force to 5\u00A0N drops the squeeze to about 30\u00A0N, weaker than 60\u00A0N.'),
          draw(done) {
            let s = drawClipper(60, 26);
            s += lab(200, 134, 'Ấn 5 N', 'Press 5 N', '#0f172a');
            if (done) {
              s += rect(28, 172, 344, 56, { rx: 8, fill: '#fee2e2', stroke: '#dc2626', 'stroke-width': 2, class: 'found' });
              s += same(200, 208, '≈ 30 N (< 60 N)', '#991b1b', 22);
            }
            return s;
          }
        },
        {
          tag: q('Ca 3', 'Case 3'),
          ask: q('Giả sử hai hàm thép làm dày cứng hơn, tốn thêm lực để ép khép lại, tay vẫn ấn 10\u00A0N.', 'Suppose thicker, stiffer steel jaws take more force to bend shut while pressing 10\u00A0N.'),
          answer: 2,
          why: q('Một phần lực mất vào việc bẻ cong hàm cứng nên lực ép lên móng còn khoảng 45\u00A0N, nhẹ hơn 60\u00A0N.', 'Part of the force goes into bending the stiffer jaw, leaving about 45\u00A0N, weaker than 60\u00A0N.'),
          draw(done) {
            let s = drawClipper(60, 26, { thick: true });
            s += lab(200, 134, 'Hàm dày cứng hơn', 'Stiffer thick jaws', '#0f172a');
            if (done) {
              s += rect(28, 172, 344, 56, { rx: 8, fill: '#fee2e2', stroke: '#dc2626', 'stroke-width': 2, class: 'found' });
              s += same(200, 208, '≈ 45 N (< 60 N)', '#991b1b', 22);
            }
            return s;
          }
        },
        {
          tag: q('Ca 4', 'Case 4'),
          ask: q('Giả sử đổi cần sơn đỏ sang cần sơn xanh cùng cỡ, tay vẫn ấn 10\u00A0N ở đầu cần.', 'Suppose you swap a red-painted lever for an identical blue one, pressing 10\u00A0N.'),
          answer: 1,
          why: q('Màu sơn không đổi chiều dài hay đòn bẩy nên lưỡi vẫn ép khoảng 60\u00A0N, gần như vẫn thế.', 'Paint color does not alter the lever geometry, so the squeeze stays about 60\u00A0N.'),
          draw(done) {
            let s = drawClipper(60, 26, { leverColor: '#ef4444' });
            s += lab(200, 134, 'Đổi màu sơn cần', 'Swap paint color', '#0f172a');
            if (done) {
              s += rect(28, 170, 344, 60, { rx: 8, fill: '#e0f2fe', stroke: '#0284c7', 'stroke-width': 2, class: 'found' });
              s += lab(200, 194, 'Vẫn ≈ 60 N', 'Still ≈ 60 N', '#0369a1');
            }
            return s;
          }
        },
        {
          tag: q('Ca 5', 'Case 5'),
          ask: q('Giả sử đổi từ tay phải sang tay trái nhưng vẫn ấn đúng 10\u00A0N vào cùng chỗ trên cần.', 'Suppose you switch from right hand to left hand while pressing the same 10\u00A0N at the tip.'),
          answer: 1,
          why: q('Cùng lực ấn 10\u00A0N ở cùng vị trí thì lưỡi vẫn ép khoảng 60\u00A0N, gần như vẫn thế.', 'The same 10\u00A0N at the same spot produces about 60\u00A0N regardless of which hand presses.'),
          draw(done) {
            let s = drawClipper(60, 26);
            s += lab(200, 134, 'Đổi tay, cùng 10 N', 'Swap hand, 10 N', '#0f172a');
            if (done) {
              s += rect(28, 170, 344, 60, { rx: 8, fill: '#e0f2fe', stroke: '#0284c7', 'stroke-width': 2, class: 'found' });
              s += lab(200, 194, 'Vẫn ≈ 60 N', 'Still ≈ 60 N', '#0369a1');
            }
            return s;
          }
        },
        {
          tag: q('Ca 6', 'Case 6'),
          ask: q('Giả sử dời mấu tì lại sát chốt hơn trong khi tay vẫn ấn 10\u00A0N ở đầu cần.', 'Suppose the fulcrum bump sits closer to the pin while the thumb still presses 10\u00A0N.'),
          answer: 0,
          why: q('Cánh tay đòn từ chốt tới mấu tì ngắn lại nên lực đẩy xuống tăng lên khoảng 75\u00A0N, mạnh hơn 60\u00A0N.', 'Shortening the pin-to-bump arm multiplies the push to about 75\u00A0N, stronger than 60\u00A0N.'),
          draw(done) {
            let s = drawClipper(60, 26, { nearPin: true });
            s += lab(200, 134, 'Mấu tì sát chốt hơn', 'Bump closer to pin', '#0f172a');
            if (done) {
              s += rect(28, 172, 344, 56, { rx: 8, fill: '#dcfce7', stroke: '#16a34a', 'stroke-width': 2, class: 'found' });
              s += same(200, 208, '≈ 75 N (> 60 N)', '#166534', 22);
            }
            return s;
          }
        }
      ]
    },
    {
      task: 'p8oc-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q(
        'Nhìn chi tiết trên cái bấm móng tay, chọn giải thích hợp lí nhất (A, B hay C).',
        'Inspect each detail on the nail clipper and pick the most reasonable explanation (A, B, or C).'
      ),
      picks: [q('A', 'A'), q('B', 'B'), q('C', 'C')],
      cases: [
        {
          tag: q('Dấu 1', 'Clue 1'),
          ask: q(
            'Lưỡi bấm hơi cong vô trong. A: Vì thép bị cong khi sấy nóng; B: Để giấu bớt lưỡi cho đẹp; C: Cho hợp với đường cong của đầu móng.',
            'The blades curve slightly inward. A: Steel warped when heated; B: To hide the blade for looks; C: To match the natural curve of a nail.'
          ),
          answer: 2,
          why: q('Lưỡi cong giúp ôm sát đường cong tự nhiên của móng tay, cắt gọn từng nhịp.', 'Curved blades follow the nail’s natural arc for a neat cut.'),
          draw(done) {
            let s = rect(80, 28, 240, 88, { rx: 10, fill: '#f8fafc', stroke: '#64748b', 'stroke-width': 1.8 });
            s += path('M 140 52 Q 200 84 260 52', { fill: 'none', stroke: '#475569', 'stroke-width': 5 });
            s += path('M 140 90 Q 200 58 260 90', { fill: 'none', stroke: '#475569', 'stroke-width': 5 });
            s += lab(200, 146, 'Lưỡi hơi cong vô', 'Curved blades', '#0f172a');
            if (done) {
              s += rect(16, 172, 368, 60, { rx: 8, fill: '#dcfce7', stroke: '#16a34a', 'stroke-width': 2, class: 'found' });
              s += lab(200, 196, 'C: Ôm đường cong móng', 'C: Fits nail curve', '#166534');
            }
            return s;
          }
        },
        {
          tag: q('Dấu 2', 'Clue 2'),
          ask: q(
            'Đuôi hai hàm có một cái đinh tán. A: Làm chỗ hàm trên xoay quanh khi khép; B: Để móc chìa khoá cho khỏi rơi; C: Để tăng khối lượng cho nặng tay.',
            'A rivet pins the two jaws at the tail. A: Pivot where the upper jaw bends when closing; B: A loop for keys; C: Extra weight for balance.'
          ),
          answer: 0,
          why: q('Đinh tán giữ chặt đuôi hai hàm làm điểm tựa để hàm trên uốn xoay khi khép xuống.', 'The tail rivet holds both jaws together as the pivot when the upper jaw closes.'),
          draw(done) {
            let s = drawClipper(60, 22);
            s += circle(256, 71, 14, { fill: 'none', stroke: '#f97316', 'stroke-width': 2.5 });
            s += lab(200, 134, 'Đinh tán ở đuôi', 'Rivet at tail', '#0f172a');
            if (done) {
              s += rect(16, 172, 368, 60, { rx: 8, fill: '#dcfce7', stroke: '#16a34a', 'stroke-width': 2, class: 'found' });
              s += lab(200, 196, 'A: Điểm tựa hàm trên', 'A: Upper-jaw pivot', '#166534');
            }
            return s;
          }
        },
        {
          tag: q('Dấu 3', 'Clue 3'),
          ask: q(
            'Trên mặt cần có khía nhỏ hoặc uốn hơi lõm. A: Để ngón cái bám chắc khỏi trượt khi ấn; B: Để cạo vỏ trái cây; C: Để giảm bớt giá thành thép.',
            'The lever top has tiny ridges or a thumb dip. A: Keeps the thumb from slipping when pressing; B: For peeling fruit; C: To cut steel costs.'
          ),
          answer: 0,
          why: q('Các đường khía tăng độ nhám giúp ngón cái không bị trượt dọc theo cần khi ấn xuống.', 'Ridges increase grip so the thumb does not slip along the lever while pressing.'),
          draw(done) {
            let s = rect(60, 42, 280, 46, { rx: 8, fill: '#2563eb', stroke: '#1e3a8a', 'stroke-width': 1.8 });
            [240, 256, 272, 288, 304].forEach((x) => {
              s += line(x, 48, x, 82, { stroke: '#93c5fd', 'stroke-width': 3 });
            });
            s += lab(200, 126, 'Khía trên mặt cần', 'Ridges on lever', '#0f172a');
            if (done) {
              s += rect(16, 168, 368, 60, { rx: 8, fill: '#dcfce7', stroke: '#16a34a', 'stroke-width': 2, class: 'found' });
              s += lab(200, 192, 'A: Ngón cái khỏi trượt', 'A: Prevents thumb slip', '#166534');
            }
            return s;
          }
        },
        {
          tag: q('Dấu 4', 'Clue 4'),
          ask: q(
            'Giấy bị cắt thử xong có mép thẳng gọn đều. A: Vì tờ giấy rất ẩm; B: Vì hai lưỡi khép khít đều với nhau; C: Vì ngón tay ấn cực chậm.',
            'A test strip of paper shows a crisp, even cut edge. A: The paper is wet; B: Both blades meet evenly along the edge; C: The thumb pressed very slowly.'
          ),
          answer: 1,
          why: q('Mép cắt gọn đều chứng tỏ hai lưỡi chạm khít dọc suốt chiều rộng miệng cắt.', 'A clean even cut shows the two blades meet evenly across the full width.'),
          draw(done) {
            let s = rect(80, 32, 240, 74, { rx: 6, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
            s += line(110, 69, 290, 69, { stroke: '#16a34a', 'stroke-width': 3 });
            s += lab(200, 134, 'Mép giấy đứt gọn', 'Clean even cut', '#0f172a');
            if (done) {
              s += rect(16, 172, 368, 60, { rx: 8, fill: '#dcfce7', stroke: '#16a34a', 'stroke-width': 2, class: 'found' });
              s += lab(200, 196, 'B: Hai lưỡi khít đều', 'B: Blades meet evenly', '#166534');
            }
            return s;
          }
        },
        {
          tag: q('Dấu 5', 'Clue 5'),
          ask: q(
            'Chỗ đầu chốt đứng lâu ngày mòn sáng bóng. A: Do ánh nắng chiếu thẳng vô chốt; B: Do cần tì và cọ vào đó mỗi lần xoay; C: Do sơn trắng bám lên chốt.',
            'The top of the vertical pin wears shiny over time. A: Direct sunlight polishes it; B: The lever rubs against it each time it pivots; C: White paint sticks there.'
          ),
          answer: 1,
          why: q('Mỗi lần ấn cần, móc cần xoay và cọ sát quanh đầu chốt nên bề mặt kim loại mòn bóng.', 'Each press pivots the lever hook against the pin top, polishing the metal by friction.'),
          draw(done) {
            let s = drawClipper(60, 22);
            s += circle(131, 40, 14, { fill: 'none', stroke: '#eab308', 'stroke-width': 2.5 });
            s += lab(200, 134, 'Đầu chốt mòn bóng', 'Shiny worn pin', '#0f172a');
            if (done) {
              s += rect(16, 172, 368, 60, { rx: 8, fill: '#dcfce7', stroke: '#16a34a', 'stroke-width': 2, class: 'found' });
              s += lab(200, 196, 'B: Cần cọ khi xoay', 'B: Lever rubs pin', '#166534');
            }
            return s;
          }
        },
        {
          tag: q('Dấu 6', 'Clue 6'),
          ask: q(
            'Mảnh móng văng đi xa ngay lúc đứt. A: Vì cái bấm có lò xo bắn móng; B: Vì có luồng gió thổi từ đáy hàm; C: Vì mảnh móng bị ép cong rồi bật ra.',
            'A clipped nail piece flies away the instant it snaps. A: A hidden spring shoots it; B: Air blows out of the jaws; C: The nail bends under pressure then snaps free.'
          ),
          answer: 2,
          why: q('Trước khi đứt, mảnh móng bị ép cong tích trữ biến dạng rồi bật phăng đi ngay lúc tách rời.', 'The nail bends under the blades just before snapping, then springs off as it breaks free.'),
          draw(done) {
            let s = drawClipper(80, 24);
            s += path('M 116 68 Q 74 44 46 60', { fill: 'none', stroke: '#f97316', 'stroke-width': 2.5 });
            s += lab(200, 134, 'Móng bật văng đi', 'Nail snaps away', '#0f172a');
            if (done) {
              s += rect(16, 172, 368, 60, { rx: 8, fill: '#dcfce7', stroke: '#16a34a', 'stroke-width': 2, class: 'found' });
              s += lab(200, 196, 'C: Bị ép cong rồi bật', 'C: Bent then springs', '#166534');
            }
            return s;
          }
        }
      ]
    }
  ];

  function mount(el, opts) {
    const h = KL.ui.h;
    const doneCb = opts && opts.done ? opts.done : function () {};
    let mode = 0, idx = 0;
    const won = [new Set(), new Set()];
    const lock = [{}, {}];
    const shown = [{}, {}];

    const modeBtns = GAMES.map((g, gi) => h('button', {
      type: 'button', 'data-value': String(gi),
      onclick() { mode = gi; idx = 0; render(); }
    }, KL.ui.bi(g.name)));

    const ruleEl = h('div.wk-msg');
    const caseBtns = GAMES[0].cases.map((_, ci) => h('button', {
      type: 'button', 'data-value': String(ci),
      onclick() { idx = ci; render(); }
    }, ''));

    const askEl = h('div.wk-msg');
    const picEl = KL.svg.el('svg', { viewBox: '0 0 400 236', 'data-role': 'picture' });
    const pickBtns = [0, 1, 2].map((pi) => h('button', {
      type: 'button', 'data-value': String(pi),
      onclick() { onPick(pi); }
    }, ''));

    const msgEl = h('div.wk-msg', { 'data-role': 'msg' });

    el.appendChild(h('div.wk-seg', { 'data-role': 'mode' }, modeBtns));
    el.appendChild(ruleEl);
    el.appendChild(h('div.wk-seg', { 'data-role': 'case' }, caseBtns));
    el.appendChild(askEl);
    el.appendChild(picEl);
    el.appendChild(h('div.wk-seg', { 'data-role': 'pick' }, pickBtns));
    el.appendChild(msgEl);

    function setBi(node, bi) {
      node.textContent = '';
      node.appendChild(KL.ui.bi(bi));
    }

    function onPick(pi) {
      const g = GAMES[mode], c = g.cases[idx], id = idx;
      if (shown[mode][id]) {
        setBi(msgEl, q(
          'Câu này đã hiện kết quả rồi. Con sang câu khác đoán ngay lần đầu nhé.',
          'This case already showed its result. Try another case on your first guess.'
        ));
        return;
      }
      shown[mode][id] = true;
      const prevLocks = Object.keys(lock[mode]).filter((k) => lock[mode][k]).map(Number);
      if (pi === c.answer) {
        won[mode].add(id);
        let noteVi = c.why.vi, noteEn = c.why.en;
        if (prevLocks.length) {
          prevLocks.forEach((k) => { lock[mode][k] = false; shown[mode][k] = false; });
          noteVi += ' Câu bị khoá trước đó đã mở lại.';
          noteEn += ' Earlier locked cases are open again.';
        }
        setBi(msgEl, q(noteVi, noteEn));
        if (won[mode].size >= NEED) doneCb(g.task);
      } else {
        lock[mode][id] = true;
        const allLocked = g.cases.every((_, k) => won[mode].has(k) || lock[mode][k]);
        if (allLocked) {
          g.cases.forEach((_, k) => { if (!won[mode].has(k)) { lock[mode][k] = false; shown[mode][k] = false; } });
          setBi(msgEl, q(
            c.why.vi + ' Các câu sai đã mở lại, con bấm thử lại từ đầu nhé.',
            c.why.en + ' Missed cases are open again—click to try fresh.'
          ));
        } else {
          setBi(msgEl, q(
            c.why.vi + ' Câu này tạm khoá; đoán đúng một câu khác để mở lại.',
            c.why.en + ' This case is locked; get another case right to unlock it.'
          ));
        }
      }
      render(true);
    }

    function render(keepMsg) {
      const g = GAMES[mode], c = g.cases[idx];
      modeBtns.forEach((b, i) => b.setAttribute('aria-pressed', i === mode ? 'true' : 'false'));
      setBi(ruleEl, g.rule);
      caseBtns.forEach((b, i) => {
        setBi(b, g.cases[i].tag);
        b.setAttribute('aria-pressed', i === idx ? 'true' : 'false');
        const mark = won[mode].has(i) ? 'ok' : (lock[mode][i] ? 'lock' : '');
        b.setAttribute('data-mark', mark);
      });
      setBi(askEl, c.ask);
      pickBtns.forEach((b, i) => setBi(b, g.picks[i]));
      picEl.innerHTML = c.draw(!!shown[mode][idx]);
      if (!keepMsg) {
        if (shown[mode][idx]) {
          setBi(msgEl, q(
            'Câu này đã hiện kết quả rồi. Con chọn câu khác nhé.',
            'This case already showed its result. Pick another case.'
          ));
        } else {
          setBi(msgEl, q(
            'Đoán trước khi bấm chọn một nút bên dưới. Đạt ' + won[mode].size + '/' + NEED + ' câu đúng lần đầu.',
            'Predict before clicking a choice below. Score: ' + won[mode].size + '/' + NEED + ' first-try hits.'
          ));
        }
      }
    }

    render(false);
  }

  mount.model = { GAMES, NEED };
  KL.widgets = KL.widgets || {};
  KL.widgets['p8-nail-clipper/lab'] = mount;
})(typeof window !== 'undefined' ? window : globalThis);
