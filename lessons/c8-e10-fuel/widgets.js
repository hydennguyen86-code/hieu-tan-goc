/* Widget: c8-e10-fuel/lab — Hai trò đoán trước về xăng E10 */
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

  function drawBike(ox, oy, bodyColor, extraBag) {
    let s = '';
    s += circle(ox + 26, oy + 44, 15, { fill: '#e2e8f0', stroke: '#334155', 'stroke-width': 3 });
    s += circle(ox + 104, oy + 44, 15, { fill: '#e2e8f0', stroke: '#334155', 'stroke-width': 3 });
    s += path('M ' + (ox + 26) + ' ' + (oy + 44) + ' L ' + (ox + 56) + ' ' + (oy + 20) + ' L ' + (ox + 92) + ' ' + (oy + 20) + ' L ' + (ox + 104) + ' ' + (oy + 44) + ' Z', {
      fill: bodyColor || '#dc2626', stroke: '#1e293b', 'stroke-width': 2
    });
    s += rect(ox + 44, oy + 12, 34, 9, { rx: 4, fill: '#334155' });
    s += line(ox + 90, oy + 20, ox + 98, oy + 6, { stroke: '#334155', 'stroke-width': 3 });
    if (extraBag) {
      s += rect(ox + 22, oy - 4, 24, 18, { rx: 4, fill: '#fef3c7', stroke: '#b45309', 'stroke-width': 1.8 });
      s += rect(ox + 26, oy - 20, 20, 16, { rx: 4, fill: '#fde68a', stroke: '#b45309', 'stroke-width': 1.8 });
    }
    return s;
  }

  function drawCan(x, y, fillPct) {
    let s = '';
    s += rect(x, y, 48, 56, { rx: 6, fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 2 });
    s += rect(x + 14, y - 9, 20, 10, { rx: 3, fill: '#dc2626', stroke: '#991b1b', 'stroke-width': 1.5 });
    const fh = Math.round(44 * fillPct);
    s += rect(x + 5, y + 51 - fh, 38, fh, { rx: 3, fill: '#fef08a', stroke: '#ca8a04', 'stroke-width': 1.2 });
    return s;
  }

  function drawTube(x, y, fillColor, dots) {
    let s = '';
    s += rect(x, y, 40, 74, { rx: 6, fill: '#f8fafc', stroke: '#475569', 'stroke-width': 2 });
    s += rect(x + 3, y + 18, 34, 53, { rx: 3, fill: fillColor || '#fef08a' });
    for (let i = 0; i < 4; i++) s += line(x + 30, y + 16 + i * 14, x + 38, y + 16 + i * 14, { stroke: '#64748b', 'stroke-width': 1.4 });
    if (dots) {
      [[12, 30], [24, 38], [14, 50], [26, 58], [18, 42]].forEach(([dx, dy]) => {
        s += circle(x + dx, y + dy, 3.2, { fill: '#7c3aed' });
      });
    }
    return s;
  }

  function drawG1(c, revealed) {
    let s = '';
    if (c.kind === 'paint') {
      s += drawBike(48, 36, '#dc2626', false);
      s += same(200, 66, '→', '#475569', 26);
      s += drawBike(228, 36, '#2563eb', false);
    } else if (c.kind === 'rice') {
      s += drawBike(136, 42, '#dc2626', true);
    } else if (c.kind === 'less') {
      s += drawCan(102, 36, 0.5);
      s += lab(232, 62, '1,5 L', '1.5 L', '#0f172a', 22);
    } else if (c.kind === 'more') {
      s += drawCan(102, 36, 0.95);
      s += same(232, 72, '3 L', '#0f172a', 24);
    } else if (c.kind === 'downhill') {
      s += line(26, 46, 374, 102, { stroke: '#475569', 'stroke-width': 4 });
      s += drawBike(126, 20, '#dc2626', false);
    } else {
      s += rect(126, 28, 148, 66, { rx: 10, fill: '#f8fafc', stroke: '#475569', 'stroke-width': 2 });
      s += same(200, 70, '100 km', '#0f172a', 24);
    }

    if (revealed) {
      s += rect(16, 118, 368, 68, { rx: 8, fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 1.8, class: 'found' });
      s += lab(200, 146, c.res.vi, c.res.en, '#92400e');
    } else {
      s += lab(200, 148, 'Mẫu: 2 L → 100 km', 'Base: 2 L → 100 km', '#334155');
    }
    return card(s, 200);
  }

  function drawG2(c, revealed) {
    let s = '';
    if (c.kind === 'clear') {
      s += drawTube(180, 22, '#fef08a', true);
    } else if (c.kind === 'e5') {
      s += rect(144, 18, 112, 82, { rx: 8, fill: '#15803d', stroke: '#14532d', 'stroke-width': 2 });
      s += rect(162, 32, 76, 36, { rx: 4, fill: '#ffffff' });
      s += same(200, 58, 'E5', '#15803d', 24);
    } else if (c.kind === 'puddle') {
      s += rect(60, 56, 280, 44, { rx: 16, fill: '#60a5fa', stroke: '#2563eb', 'stroke-width': 2 });
      s += rect(108, 48, 184, 18, { rx: 9, fill: '#fef08a', stroke: '#ca8a04', 'stroke-width': 1.8 });
    } else if (c.kind === 'cool') {
      s += rect(116, 56, 168, 34, { rx: 14, fill: '#fed7aa', stroke: '#c2410c', 'stroke-width': 2 });
      s += circle(200, 48, 9, { fill: '#fef08a', stroke: '#ca8a04', 'stroke-width': 1.8 });
      s += line(186, 34, 186, 18, { stroke: '#64748b', 'stroke-width': 2 });
      s += line(214, 34, 214, 18, { stroke: '#64748b', 'stroke-width': 2 });
    } else if (c.kind === 'exhaust') {
      s += rect(92, 42, 164, 32, { rx: 6, fill: '#94a3b8', stroke: '#334155', 'stroke-width': 2 });
      s += circle(272, 66, 7, { fill: '#3b82f6' });
      s += circle(286, 84, 6, { fill: '#60a5fa' });
    } else {
      s += circle(200, 58, 38, { fill: '#ffffff', stroke: '#dc2626', 'stroke-width': 5 });
      s += path('M 200 34 Q 214 52 200 74 Q 186 52 200 34 Z', { fill: '#f97316' });
      s += line(174, 32, 226, 84, { stroke: '#dc2626', 'stroke-width': 5 });
    }

    if (revealed) {
      s += rect(16, 118, 368, 68, { rx: 8, fill: '#e0f2fe', stroke: '#0284c7', 'stroke-width': 1.8, class: 'found' });
      s += lab(200, 146, c.res.vi, c.res.en, '#0369a1');
    } else {
      s += lab(200, 148, 'Chọn A, B hay C', 'Pick A, B, or C', '#334155');
    }
    return card(s, 200);
  }

  const GAMES = [
    {
      task: 'c8og-t1',
      name: q('Xe đi được xa hơn hay gần hơn?', 'Will the bike go farther or closer?'),
      picks: [
        q('Xa hơn 100\u00A0km', 'Farther than 100\u00A0km'),
        q('Gần như vẫn thế', 'About the same'),
        q('Gần hơn 100\u00A0km', 'Less than 100\u00A0km')
      ],
      cases: [
        {
          kind: 'paint', answer: 1,
          label: q('1. Sơn xe xanh', '1. Repaint blue'),
          ask: q('Giả sử sơn xe từ màu đỏ sang màu xanh, mọi thứ khác y nguyên.', 'Suppose the bike is repainted from red to blue, everything else unchanged.'),
          res: q('Giả sử: ~100 km', 'Assumed: ~100 km'),
          why: q('Giả sử vẫn chừng 100\u00A0km: màu sơn không đổi lượng xăng hay lực cản.', 'Still about 100\u00A0km: paint color does not change fuel or drag.')
        },
        {
          kind: 'rice', answer: 2,
          label: q('2. Chở hai bao gạo', '2. Two rice sacks'),
          ask: q('Giả sử chở thêm hai bao gạo nặng trên yên sau, giữ nguyên 2\u00A0L E10.', 'Suppose two heavy rice sacks are loaded on the back, still with 2\u00A0L E10.'),
          res: q('Giả sử: ~78 km', 'Assumed: ~78 km'),
          why: q('Giả sử còn chừng 78\u00A0km: xe nặng hơn nên máy cần nhiều nhiên liệu hơn.', 'Assumed ~78\u00A0km: extra load makes the engine burn fuel faster.')
        },
        {
          kind: 'less', answer: 2,
          label: q('3. Chỉ đổ 1,5 L', '3. Only 1.5 L'),
          ask: q('Giả sử chỉ đổ 1,5\u00A0L E10 thay vì 2\u00A0L, đường và người chạy như cũ.', 'Suppose only 1.5\u00A0L E10 is filled instead of 2\u00A0L, same road and rider.'),
          res: q('Giả sử: ~75 km', 'Assumed: ~75 km'),
          why: q('Giả sử còn chừng 75\u00A0km: ít nhiên liệu hơn nên quãng đường ngắn hơn.', 'Assumed ~75\u00A0km: less fuel in the tank means shorter distance.')
        },
        {
          kind: 'more', answer: 0,
          label: q('4. Đổ 3 L', '4. Fill 3 L'),
          ask: q('Giả sử đổ 3\u00A0L E10 thay vì 2\u00A0L, đường và tải như chuyến mẫu.', 'Suppose 3\u00A0L E10 is filled instead of 2\u00A0L, same road and load.'),
          res: q('Giả sử: ~150 km', 'Assumed: ~150 km'),
          why: q('Giả sử tới chừng 150\u00A0km: nhiều nhiên liệu hơn nên xe đi xa hơn.', 'Assumed ~150\u00A0km: more fuel lets the bike travel farther.')
        },
        {
          kind: 'downhill', answer: 0,
          label: q('5. Đường xuôi dốc', '5. Gentle downhill'),
          ask: q('Giả sử chạy đường xuôi dốc nhẹ suốt chuyến với cùng 2\u00A0L E10.', 'Suppose the whole trip runs gently downhill on the same 2\u00A0L E10.'),
          res: q('Giả sử: ~118 km', 'Assumed: ~118 km'),
          why: q('Giả sử tới chừng 118\u00A0km: dốc kéo phụ nên máy đỡ tốn nhiên liệu.', 'Assumed ~118\u00A0km: downhill gravity helps, saving fuel along the way.')
        },
        {
          kind: 'reader', answer: 1,
          label: q('6. Đổi người đọc số', '6. Swap odometer reader'),
          ask: q('Giả sử đổi người đứng đọc đồng hồ cây số ở cuối chuyến, xe vẫn vậy.', 'Suppose a different person reads the odometer at the end, same ride.'),
          res: q('Giả sử: ~100 km', 'Assumed: ~100 km'),
          why: q('Giả sử vẫn chừng 100\u00A0km: người đọc số không đổi mức tiêu hao của xe.', 'Assumed ~100\u00A0km: who reads the meter does not change fuel use.')
        }
      ]
    },
    {
      task: 'c8og-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      picks: [q('A', 'A'), q('B', 'B'), q('C', 'C')],
      cases: [
        {
          kind: 'clear', answer: 2,
          label: q('1. Xăng trong một màu', '1. Clear one color'),
          ask: q(
            'Xăng E10 trong ống nhìn trong suốt một màu. A: Chưa pha ethanol. B: Ethanol đã bay hơi sạch. C: Ethanol đã tan đều, tạo hỗn hợp đồng nhất.',
            'E10 in a tube looks clear and uniform. A: No ethanol was added. B: All ethanol evaporated. C: Ethanol dissolved evenly into a homogeneous mixture.'
          ),
          res: q('C: Hỗn hợp đồng nhất', 'C: Homogeneous mix'),
          why: q('C: Ethanol tan đều trong xăng nên nhìn trong suốt một màu, là hỗn hợp đồng nhất.', 'C: Ethanol dissolves evenly in petrol, forming a clear homogeneous mixture.')
        },
        {
          kind: 'e5', answer: 0,
          label: q('2. Cột bơm ghi E5', '2. Pump says E5'),
          ask: q(
            'Trên cột bơm ghi E5. A: Phần ethanol pha trong xăng tới 5% thể tích. B: Xăng chứa 5\u00A0L mỗi lần bơm. C: Xăng chạy được 500\u00A0km một bình.',
            'A fuel pump reads E5. A: Ethanol content is up to 5% by volume. B: Each fill is 5\u00A0L. C: One tank always goes 500\u00A0km.'
          ),
          res: q('A: Tới 5% ethanol', 'A: Up to 5% ethanol'),
          why: q('A: Chữ E là ethanol, số 5 cho biết phần ethanol tới 5% theo thể tích.', 'A: E stands for ethanol, and 5 means up to 5% ethanol by volume.')
        },
        {
          kind: 'puddle', answer: 0,
          label: q('3. Vệt xăng trên vũng nước', '3. Film on puddle'),
          ask: q(
            'Vệt xăng nổi loang bảy màu trên vũng nước mưa. A: Xăng nhẹ hơn và không tan trong nước. B: Xăng nặng hơn nước nhưng bị gió nâng lên. C: Xăng phản ứng ngay với nước mưa.',
            'A petrol sheen floats on a rain puddle. A: Petrol is less dense and insoluble in water. B: Petrol is denser but lifted by wind. C: Petrol reacts immediately with rain.'
          ),
          res: q('A: Nhẹ hơn, không tan', 'A: Lighter, insoluble'),
          why: q('A: Xăng có khối lượng riêng nhỏ hơn nước và không tan vào nước nên nổi thành màng mỏng.', 'A: Petrol has lower density than water and does not dissolve, so it floats.')
        },
        {
          kind: 'cool', answer: 1,
          label: q('4. Giọt xăng mau khô', '4. A drop dries fast'),
          ask: q(
            'Chú bơm xăng làm rớt một giọt xuống nền, lát sau nền khô queo. A: Nền xi măng biến xăng thành nước. B: Xăng bay hơi rất nhanh ở nhiệt độ thường. C: Giọt xăng đã đông cứng lại.',
            'The attendant spills one drop on the floor and it soon dries. A: Concrete turns petrol into water. B: Petrol evaporates very fast at normal temperature. C: The drop has frozen solid.'
          ),
          res: q('B: Bay hơi rất nhanh', 'B: Fast evaporation'),
          why: q('B: Xăng bay hơi rất nhanh ở nhiệt độ thường nên giọt xăng biến mất, chỉ còn mùi.', 'B: Petrol evaporates very fast at normal temperature, so the drop vanishes and only a smell stays.')
        },
        {
          kind: 'exhaust', answer: 1,
          label: q('5. Giọt nước ống xả', '5. Drops at exhaust'),
          ask: q(
            'Đầu ống xả xe mới nổ máy có giọt nước. A: Ống xả nối thẳng tới bình nước rửa xe. B: Khi nhiên liệu cháy có sinh ra hơi nước. C: Hơi nước từ bánh xe bắn vào ống xả.',
            'Water drops appear at a cold exhaust pipe. A: The pipe connects to wash water. B: Burning fuel produces water vapor. C: Tire spray jumps inside the pipe.'
          ),
          res: q('B: Cháy sinh hơi nước', 'B: Burning makes vapor'),
          why: q('B: Xăng và ethanol cháy đều sinh hơi nước; gặp ống xả còn nguội thì ngưng thành giọt.', 'B: Burning petrol and ethanol forms water vapor that condenses in a cool pipe.')
        },
        {
          kind: 'nofire', answer: 2,
          label: q('6. Biển cấm lửa', '6. No-fire sign'),
          ask: q(
            'Cây xăng dán hình cấm lửa khắp nơi. A: Sợ khói làm mờ chữ trên cột bơm. B: Sợ lửa làm nguội ống dẫn xăng. C: Hơi xăng lan trong không khí rất dễ bắt cháy.',
            'Petrol stations post no-fire signs everywhere. A: Smoke might smudge pump labels. B: Fire cools down fuel pipes. C: Petrol vapor in air catches fire easily.'
          ),
          res: q('C: Hơi xăng dễ cháy', 'C: Vapor catches fire'),
          why: q('C: Xăng bay hơi tạo lớp hơi quanh cột bơm, gặp tia lửa nhỏ cũng bùng cháy ngay.', 'C: Petrol vapor spreads around pumps and ignites easily from a tiny spark.')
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
  KL.widgets['c8-e10-fuel/lab'] = mount;
})(typeof window !== 'undefined' ? window : globalThis);
