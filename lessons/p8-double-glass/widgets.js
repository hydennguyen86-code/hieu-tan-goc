/* Widget: p8-double-glass/lab — Hai trò đoán trước về cửa kính hai lớp */
(function (root) {
  'use strict';
  const KL = root.KL;
  const { t, esc, card } = KL.svg;
  const attrs = (o) => o ? Object.keys(o).filter((k) => o[k] !== undefined && o[k] !== null).map((k) => ' ' + k + '="' + esc(o[k]) + '"').join('') : '';
  const rect = (x, y, w, h, o) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' + attrs(o) + '/>';
  const line = (x1, y1, x2, y2, o) => '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"' + attrs(o) + '/>';
  const circle = (cx, cy, r, o) => '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '"' + attrs(o) + '/>';
  const path = (d, o) => '<path d="' + d + '"' + attrs(o) + '/>';
  const lab = (x, y, vi, en, fill, size) => t(x, y, vi, en, { size: Math.max(22, size || 22), weight: 700, fill: fill || '#0f172a', anchor: 'middle' });
  const same = (x, y, s, fill, size) => t(x, y, s, s, { size: Math.max(22, size || 22), weight: 800, fill: fill || '#0f172a', anchor: 'middle' });
  const q = (vi, en) => ({ vi, en });

  const NEED = 4;

  function drawWindow(x, y, w, h) {
    let s = '';
    s += rect(x, y, w, h, { rx: 4, fill: '#92400e', stroke: '#451a03', 'stroke-width': 2 });
    s += rect(x + 8, y + 8, w - 16, h - 16, { fill: '#bae6fd', stroke: '#475569', 'stroke-width': 1.5 });
    return s;
  }

  function drawG1(c, revealed) {
    let s = '';
    s += rect(20, 18, 178, 86, { rx: 6, fill: '#fed7aa' });
    s += rect(202, 18, 178, 86, { rx: 6, fill: '#e0f2fe' });
    if (c.kind === 'hotter') {
      s += circle(86, 56, 20, { fill: '#f97316', stroke: '#c2410c', 'stroke-width': 2 });
      s += same(148, 66, '+6 °C', '#9a3412', 22);
      s += drawWindow(246, 28, 86, 66);
    } else if (c.kind === 'mild') {
      s += circle(94, 58, 18, { fill: '#e2e8f0', stroke: '#64748b', 'stroke-width': 2 });
      s += circle(116, 58, 15, { fill: '#e2e8f0', stroke: '#64748b', 'stroke-width': 2 });
      s += drawWindow(246, 28, 86, 66);
    } else if (c.kind === 'half') {
      s += drawWindow(158, 36, 42, 52);
      s += same(286, 68, '1/2', '#0f172a', 24);
    } else if (c.kind === 'reader') {
      s += drawWindow(72, 28, 76, 66);
      s += circle(258, 58, 14, { fill: '#cbd5e1', stroke: '#334155', 'stroke-width': 2 });
      s += circle(306, 58, 14, { fill: '#94a3b8', stroke: '#334155', 'stroke-width': 2 });
    } else if (c.kind === 'flower') {
      s += drawWindow(156, 24, 88, 74);
      s += circle(224, 42, 7, { fill: '#ec4899' });
    } else {
      s += drawWindow(136, 24, 62, 74);
      s += path('M 204 28 L 246 42 L 246 88 L 204 94 Z', { fill: '#bae6fd', stroke: '#475569', 'stroke-width': 2 });
      s += line(214, 60, 294, 60, { stroke: '#dc2626', 'stroke-width': 3 });
    }

    if (revealed) {
      s += rect(16, 118, 368, 68, { rx: 8, fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 1.8, class: 'found' });
      s += lab(200, 146, c.res.vi, c.res.en, '#92400e');
    } else {
      s += lab(200, 148, 'Mẫu: tắt 1 giờ → +4 °C', 'Base: off 1 h → +4 °C', '#334155', 21);
    }
    return card(s, 200);
  }

  function drawG2(c, revealed) {
    let s = '';
    if (c.kind === 'beads') {
      s += rect(120, 32, 160, 56, { rx: 6, fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 2 });
      [148, 174, 200, 226, 252].forEach((x) => { s += circle(x, 60, 6, { fill: '#f8fafc', stroke: '#475569', 'stroke-width': 1.5 }); });
    } else if (c.kind === 'reflections') {
      s += rect(116, 26, 168, 68, { rx: 6, fill: '#1e293b' });
      [148, 182, 218, 252].forEach((x) => { s += circle(x, 60, 8, { fill: '#fde047' }); });
    } else if (c.kind === 'label') {
      s += rect(124, 26, 152, 68, { rx: 8, fill: '#ffffff', stroke: '#475569', 'stroke-width': 2 });
      s += same(200, 68, '5-12-5', '#0f172a', 24);
    } else if (c.kind === 'seal') {
      s += rect(154, 20, 18, 82, { fill: '#bae6fd', stroke: '#475569', 'stroke-width': 1.8 });
      s += rect(228, 20, 18, 82, { fill: '#bae6fd', stroke: '#475569', 'stroke-width': 1.8 });
      s += rect(172, 20, 56, 14, { fill: '#1e293b' });
      s += rect(172, 88, 56, 14, { fill: '#1e293b' });
    } else if (c.kind === 'quiet') {
      s += rect(176, 22, 16, 78, { fill: '#bae6fd', stroke: '#475569', 'stroke-width': 1.8 });
      s += rect(208, 22, 16, 78, { fill: '#bae6fd', stroke: '#475569', 'stroke-width': 1.8 });
      s += path('M 118 42 Q 134 61 118 80', { fill: 'none', stroke: '#0284c7', 'stroke-width': 3 });
      s += path('M 138 48 Q 150 61 138 74', { fill: 'none', stroke: '#0284c7', 'stroke-width': 2.5 });
      s += path('M 260 54 Q 266 61 260 68', { fill: 'none', stroke: '#94a3b8', 'stroke-width': 2 });
    } else {
      s += rect(92, 22, 20, 78, { fill: '#bae6fd', stroke: '#475569', 'stroke-width': 1.8 });
      s += circle(82, 46, 4, { fill: '#3b82f6' });
      s += circle(82, 72, 4, { fill: '#3b82f6' });
      s += rect(256, 22, 16, 78, { fill: '#bae6fd', stroke: '#475569', 'stroke-width': 1.8 });
      s += rect(288, 22, 16, 78, { fill: '#bae6fd', stroke: '#475569', 'stroke-width': 1.8 });
    }

    if (revealed) {
      s += rect(8, 118, 384, 68, { rx: 8, fill: '#e0f2fe', stroke: '#0284c7', 'stroke-width': 1.8, class: 'found' });
      s += lab(200, 146, c.res.vi, c.res.en, '#0369a1');
    } else {
      s += lab(200, 148, 'Chọn A, B hay C', 'Pick A, B, or C', '#334155');
    }
    return card(s, 200);
  }

  const GAMES = [
    {
      task: 'p8cn-t1',
      name: q('Phòng nóng lên nhiều hơn hay ít hơn?', 'Does the room warm up more or less?'),
      picks: [
        q('Hơn 4\u00A0°C', 'More than 4\u00A0°C'),
        q('Gần như vẫn thế', 'About the same'),
        q('Ít hơn 4\u00A0°C', 'Less than 4\u00A0°C')
      ],
      cases: [
        {
          kind: 'hotter', answer: 0,
          label: q('1. Sân nóng +6 °C', '1. Yard +6 °C hotter'),
          ask: q('Giả sử ngoài sân nóng thêm 6\u00A0°C nữa, mọi thứ trong phòng giữ y nguyên.', 'Suppose outside gets 6\u00A0°C hotter while everything inside stays the same.'),
          res: q('Giả sử: +5,8 °C', 'Assumed: +5.8 °C'),
          why: q('Giả sử tăng chừng 5,8\u00A0°C: độ chênh nhiệt lớn hơn nên nhiệt vô nhanh hơn.', 'Assumed +5.8\u00A0°C: a bigger temperature gap drives heat in faster.')
        },
        {
          kind: 'mild', answer: 2,
          label: q('2. Trời dịu mát', '2. Mild outside'),
          ask: q('Giả sử trời dịu, ngoài sân chỉ ấm hơn trong phòng một chút.', 'Suppose the weather turns mild, barely warmer outside than inside.'),
          res: q('Giả sử: +1,6 °C', 'Assumed: +1.6 °C'),
          why: q('Giả sử chỉ tăng chừng 1,6\u00A0°C: chênh nhiệt ít nên nhiệt lọt vô chậm hơn.', 'Assumed +1.6\u00A0°C: a small temperature difference slows heat flow.')
        },
        {
          kind: 'half', answer: 2,
          label: q('3. Cửa hẹp một nửa', '3. Half-size window'),
          ask: q('Giả sử ô cửa kính hộp chỉ rộng bằng một nửa, ngoài sân nóng như cũ.', 'Suppose the window is half as wide while outside heat stays the same.'),
          res: q('Giả sử: +2,3 °C', 'Assumed: +2.3 °C'),
          why: q('Giả sử chỉ tăng chừng 2,3\u00A0°C: diện tích cửa nhỏ đi nên nhiệt vô ít hơn.', 'Assumed +2.3\u00A0°C: smaller glass area lets less heat enter the room.')
        },
        {
          kind: 'reader', answer: 1,
          label: q('4. Đổi người đọc', '4. Swap reader'),
          ask: q('Giả sử đổi người đứng đọc nhiệt kế trong phòng, mọi thứ khác y nguyên.', 'Suppose a different person reads the room thermometer, everything else unchanged.'),
          res: q('Giả sử: +4 °C', 'Assumed: +4 °C'),
          why: q('Giả sử vẫn tăng chừng 4\u00A0°C: người đọc nhiệt kế không đổi nhiệt lọt vô phòng.', 'Assumed +4\u00A0°C: who reads the thermometer does not change heat flow.')
        },
        {
          kind: 'flower', answer: 1,
          label: q('5. Dán hoa giấy', '5. Paper flower'),
          ask: q('Giả sử dán một bông hoa giấy nhỏ ở góc kính, cửa vẫn đóng kín.', 'Suppose a tiny paper flower is taped at a corner while the window stays shut.'),
          res: q('Giả sử: +4 °C', 'Assumed: +4 °C'),
          why: q('Giả sử vẫn tăng chừng 4\u00A0°C: bông hoa giấy nhỏ xíu không đổi đáng kể nhiệt truyền.', 'Assumed +4\u00A0°C: a tiny paper flower barely affects total heat transfer.')
        },
        {
          kind: 'open', answer: 0,
          label: q('6. Mở hé cửa', '6. Crack window open'),
          ask: q('Giả sử mở hé cửa kính hộp cho gió nóng ngoài sân lùa vô phòng.', 'Suppose the window is cracked open so hot outdoor air blows inside.'),
          res: q('Giả sử: +7,5 °C', 'Assumed: +7.5 °C'),
          why: q('Giả sử tăng tới chừng 7,5\u00A0°C: gió nóng lùa trực tiếp mang nhiệt vô rất nhanh.', 'Assumed +7.5\u00A0°C: hot air blowing straight in warms the room fast.')
        }
      ]
    },
    {
      task: 'p8cn-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      picks: [q('A', 'A'), q('B', 'B'), q('C', 'C')],
      cases: [
        {
          kind: 'beads', answer: 1,
          label: q('1. Hạt trong thanh đệm', '1. Beads in spacer'),
          ask: q(
            'Trong thanh đệm quanh viền kính hộp có nhiều hạt nhỏ. A: Hạt cát trang trí cho nặng. B: Hạt hút ẩm giữ cho khí bên trong khô. C: Hạt nhựa phát sáng ban đêm.',
            'Tiny beads sit inside the edge spacer bar. A: Decorative sand for weight. B: Desiccant beads keeping trapped air dry. C: Glow-in-the-dark plastic beads.'
          ),
          res: q('B: Hạt hút ẩm giữ khô', 'B: Beads keep air dry'),
          why: q('B: Các hạt nhỏ trong thanh đệm là chất hút ẩm giúp giữ lớp khí giữa hai tấm luôn khô.', 'B: Spacer beads absorb moisture so the trapped air layer stays dry.')
        },
        {
          kind: 'reflections', answer: 0,
          label: q('2. Bốn vệt đèn phản', '2. Four light spots'),
          ask: q(
            'Soi một ngọn đèn vô cửa thấy bốn vệt sáng gần nhau. A: Bốn mặt kính của hai tấm đều phản chiếu. B: Bóng đèn tự tách thành bốn bóng. C: Có bốn tấm kính dán chồng lên nhau.',
            'Shining one lamp shows four close reflections. A: All four surfaces of two panes reflect light. B: The bulb split into four. C: Four panes are stacked together.'
          ),
          res: q('A: Bốn mặt kính phản', 'A: Four glass faces'),
          why: q('A: Mỗi tấm kính có hai mặt trước và sau, nên hai tấm tạo bốn mặt phản chiếu vệt đèn.', 'A: Each pane has a front and back face, so two panes make four reflections.')
        },
        {
          kind: 'label', answer: 0,
          label: q('3. Tem ghi 5-12-5', '3. Label says 5-12-5'),
          ask: q(
            'Trên tem kính hộp ghi 5-12-5. A: Kính 5\u00A0mm, khe 12\u00A0mm, kính 5\u00A0mm. B: Dùng bền trong 5 tới 12 năm. C: Chịu được nhiệt từ 5 tới 12\u00A0°C.',
            'A window label reads 5-12-5. A: 5\u00A0mm glass, 12\u00A0mm gap, 5\u00A0mm glass. B: Lasts 5 to 12 years. C: Safe from 5 to 12\u00A0°C.'
          ),
          res: q('A: Kính 5, khe 12, kính 5', 'A: 5 glass, 12 gap, 5'),
          why: q('A: Kí hiệu 5-12-5 cho biết hai tấm kính dày 5\u00A0mm kẹp khe khí rộng 12\u00A0mm ở giữa.', 'A: 5-12-5 lists two 5\u00A0mm glass panes separated by a 12\u00A0mm air gap.')
        },
        {
          kind: 'seal', answer: 2,
          label: q('4. Lớp keo đen mép', '4. Thick black seal'),
          ask: q(
            'Quanh mép kính hộp có lớp keo đen dày. A: Chỉ để vẽ viền đen cho đẹp mắt. B: Để hút ánh nắng làm ấm cửa. C: Để bịt kín lớp khí bên trong.',
            'A thick black sealant runs around the edge. A: Purely decorative black trim. B: To absorb sunlight and warm glass. C: To seal the trapped air tightly.'
          ),
          res: q('C: Bịt kín lớp khí trong', 'C: Seals trapped air'),
          why: q('C: Lớp keo đen quanh mép bịt kín khoảng trống, giữ lớp khí khô không thoát ra ngoài.', 'C: The black edge sealant locks the dry air layer tightly inside.')
        },
        {
          kind: 'quiet', answer: 2,
          label: q('5. Đóng cửa êm hơn', '5. Quieter indoors'),
          ask: q(
            'Đóng cửa kính hộp lại thấy tiếng xe ngoài đường nhỏ đi rõ rệt. A: Kính hút hết sóng âm biến thành gió. B: Xe ngoài đường chạy chậm hơn khi đóng cửa. C: Hai tấm kính và khe khí cản bớt âm.',
            'Closing the double-glazed window softens street noise. A: Glass turns sound into wind. B: Cars slow down when shut. C: Two panes and the air gap block sound.'
          ),
          res: q('C: Kính và khe cản bớt âm', 'C: Panes and gap damp sound'),
          why: q('C: Hai tấm kính cùng khe khí ở giữa làm giảm năng lượng âm truyền từ ngoài vào phòng.', 'C: Two panes separated by an air gap help dampen outside traffic noise.')
        },
        {
          kind: 'dry', answer: 1,
          label: q('6. Mặt ngoài khô ráo', '6. Dry outer glass'),
          ask: q(
            'Phòng bật máy lạnh, cửa một lớp đọng nước ở mặt ngoài còn kính hộp thì khô. A: Kính hộp tự thổi gió làm khô nước. B: Mặt ngoài kính hộp không bị lạnh. C: Hơi nước ngoài trời tránh kính hộp.',
            'With AC on, single glass sweats outside while double glass stays dry. A: Double glass blows dry air. B: Its outer pane stays warmer. C: Outdoor vapor avoids it.'
          ),
          res: q('B: Mặt ngoài không bị lạnh', 'B: Outer pane stays warm'),
          why: q('B: Khe khí ngăn hơi lạnh trong phòng truyền ra tấm kính ngoài nên hơi nước khó ngưng tụ.', 'B: The air gap stops indoor chill from cooling the outer pane, preventing condensation.')
        }
      ]
    }
  ];

  function mount(el, opts) {
    const h = KL.ui.h;
    let gi = 0, ci = 0;
    const score = [new Set(), new Set()];
    const lock = [{}, {}];
    const doneSent = [false, false];
    let revealed = false;

    const modeBar = h('div.wk-seg', { 'data-role': 'mode' });
    const caseBar = h('div.wk-seg', { 'data-role': 'case' });
    const pic = h('div.wk-pic', { 'data-role': 'picture' });
    const askEl = h('p.wk-msg', { 'data-role': 'ask' });
    const pickBar = h('div.wk-seg', { 'data-role': 'pick' });
    const msgEl = h('p.wk-msg', { 'data-role': 'msg' });

    const modeBtns = GAMES.map((g, i) => {
      const b = h('button', { type: 'button', 'data-value': String(i) }, KL.ui.bi(g.name));
      b.addEventListener('click', () => { gi = i; ci = 0; revealed = false; render(); });
      modeBar.appendChild(b);
      return b;
    });

    const caseBtns = [0, 1, 2, 3, 4, 5].map((i) => {
      const b = h('button', { type: 'button', 'data-value': String(i) });
      b.addEventListener('click', () => { ci = i; revealed = false; render(); });
      caseBar.appendChild(b);
      return b;
    });

    const pickBtns = [0, 1, 2].map((i) => {
      const b = h('button', { type: 'button', 'data-value': String(i) });
      b.addEventListener('click', () => onPick(i));
      pickBar.appendChild(b);
      return b;
    });

    function setMsg(vi, en) {
      msgEl.innerHTML = '';
      msgEl.appendChild(KL.ui.bi(q(vi, en)));
    }

    function unlockOthers(gIdx, keepId) {
      let reopened = false;
      Object.keys(lock[gIdx]).forEach((k) => {
        if (k !== keepId && lock[gIdx][k]) {
          delete lock[gIdx][k];
          reopened = true;
        }
      });
      return reopened;
    }

    function onPick(p) {
      const g = GAMES[gi], c = g.cases[ci], id = String(ci);
      if (revealed) {
        setMsg(
          'Ca này đã hiện kết quả rồi, con bấm sang ca khác rồi quay lại sau nhé.',
          'This case already revealed its result—try another case first.'
        );
        return;
      }
      revealed = true;
      const lockedBefore = !!lock[gi][id];
      const ok = p === c.answer;
      let extraVi = '', extraEn = '';
      if (ok) {
        const reopened = unlockOthers(gi, id);
        if (!lockedBefore) {
          score[gi].add(ci);
          if (score[gi].size >= NEED && !doneSent[gi]) {
            doneSent[gi] = true;
            if (opts && opts.done) opts.done(g.task);
          }
        }
        if (reopened) {
          extraVi = ' Ca khoá trước đó đã mở lại.';
          extraEn = ' The previously locked case is open again.';
        }
      } else {
        lock[gi][id] = true;
        if (Object.keys(lock[gi]).length >= g.cases.length) {
          lock[gi] = {};
          extraVi = ' Các ca đã mở lại, con bấm thử lại từ đầu nhé.';
          extraEn = ' Cases have reopened—try again fresh.';
        }
      }
      render(true);
      setMsg(
        (ok ? 'Đoán khớp! ' : 'Chưa khớp. ') + c.why.vi + ' (' + score[gi].size + '/' + NEED + ')' + extraVi,
        (ok ? 'Spot on! ' : 'Not quite. ') + c.why.en + ' (' + score[gi].size + '/' + NEED + ')' + extraEn
      );
    }

    function render(keepMsg) {
      const g = GAMES[gi], c = g.cases[ci];
      modeBtns.forEach((b, i) => b.setAttribute('aria-pressed', i === gi ? 'true' : 'false'));
      caseBtns.forEach((b, i) => {
        b.innerHTML = '';
        b.appendChild(KL.ui.bi(g.cases[i].label));
        b.setAttribute('aria-pressed', i === ci ? 'true' : 'false');
        const st = score[gi].has(i) ? 'ok' : (lock[gi][String(i)] ? 'lock' : '');
        b.setAttribute('data-mark', st);
      });
      pickBtns.forEach((b, i) => {
        b.innerHTML = '';
        b.appendChild(KL.ui.bi(g.picks[i]));
      });
      pic.innerHTML = gi === 0 ? drawG1(c, revealed) : drawG2(c, revealed);
      askEl.innerHTML = '';
      askEl.appendChild(KL.ui.bi(c.ask));
      if (!keepMsg) {
        setMsg(
          'Chọn một phương án trước để xem kết quả (' + score[gi].size + '/' + NEED + ').',
          'Pick an option first to reveal the result (' + score[gi].size + '/' + NEED + ').'
        );
      }
    }

    el.appendChild(modeBar);
    el.appendChild(caseBar);
    el.appendChild(pic);
    el.appendChild(askEl);
    el.appendChild(pickBar);
    el.appendChild(msgEl);
    render();
  }

  mount.model = { GAMES, NEED };
  KL.widgets = KL.widgets || {};
  KL.widgets['p8-double-glass/lab'] = mount;
})(typeof window !== 'undefined' ? window : globalThis);
