/* Widget: b8-dung-beetle/lab — Hai trò đoán trước về bọ hung lăn phân */
(function (root) {
  'use strict';
  const KL = root.KL;
  const { t, esc, card } = KL.svg;
  const attrs = (o) => o ? Object.keys(o).filter((k) => o[k] !== undefined && o[k] !== null).map((k) => ' ' + k + '="' + esc(o[k]) + '"').join('') : '';
  const rect = (x, y, w, h, o) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' + attrs(o) + '/>';
  const line = (x1, y1, x2, y2, o) => '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"' + attrs(o) + '/>';
  const circle = (cx, cy, r, o) => '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '"' + attrs(o) + '/>';
  const ellipse = (cx, cy, rx, ry, o) => '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '"' + attrs(o) + '/>';
  const path = (d, o) => '<path d="' + d + '"' + attrs(o) + '/>';
  const lab = (x, y, vi, en, fill, size) => t(x, y, vi, en, { size: Math.max(22, size || 22), weight: 700, fill: fill || '#0f172a', anchor: 'middle' });
  const same = (x, y, s, fill, size) => t(x, y, s, s, { size: Math.max(22, size || 22), weight: 800, fill: fill || '#0f172a', anchor: 'middle' });
  const q = (vi, en) => ({ vi, en });

  const NEED = 4;

  function drawBeetle(cx, cy, sc) {
    const k = sc || 1;
    let s = '';
    s += ellipse(cx, cy, 16 * k, 11 * k, { fill: '#1e293b', stroke: '#0f172a', 'stroke-width': 1.8 });
    s += path('M ' + (cx - 16 * k) + ' ' + (cy - 5 * k) + ' L ' + (cx - 24 * k) + ' ' + (cy - 2 * k) + ' L ' + (cx - 24 * k) + ' ' + (cy + 2 * k) + ' L ' + (cx - 16 * k) + ' ' + (cy + 5 * k) + ' Z', { fill: '#334155' });
    [-8, 0, 8].forEach((dx) => {
      s += line(cx + dx * k, cy - 10 * k, cx + (dx - 3) * k, cy - 17 * k, { stroke: '#0f172a', 'stroke-width': 2 });
      s += line(cx + dx * k, cy + 10 * k, cx + (dx - 3) * k, cy + 17 * k, { stroke: '#0f172a', 'stroke-width': 2 });
    });
    return s;
  }

  function drawPat(cx, cy, rx, ry) {
    return ellipse(cx, cy, rx, ry, { fill: '#78350f', stroke: '#451a03', 'stroke-width': 2 });
  }

  function drawG1(c, revealed) {
    let s = '';
    s += rect(20, 88, 360, 18, { rx: 4, fill: '#d6b48c' });
    if (c.kind === 'few') {
      s += drawPat(136, 80, 42, 16);
      s += drawBeetle(210, 82, 0.7);
      s += lab(306, 52, '20 con', '20 bugs', '#0f172a', 22);
    } else if (c.kind === 'many') {
      s += drawPat(136, 80, 42, 16);
      [196, 224, 252].forEach((x) => { s += drawBeetle(x, 82, 0.6); });
      s += lab(326, 52, '100 con', '100 bugs', '#0f172a', 22);
    } else if (c.kind === 'half') {
      s += drawPat(136, 82, 26, 11);
      s += drawBeetle(194, 82, 0.7);
      s += lab(300, 52, '0,5 kg', '0.5 kg', '#0f172a', 22);
    } else if (c.kind === 'counter') {
      s += drawPat(140, 80, 40, 15);
      s += circle(258, 52, 14, { fill: '#e2e8f0', stroke: '#334155', 'stroke-width': 2 });
      s += circle(304, 52, 14, { fill: '#cbd5e1', stroke: '#334155', 'stroke-width': 2 });
    } else if (c.kind === 'flag') {
      s += drawPat(148, 80, 40, 15);
      s += line(246, 88, 246, 30, { stroke: '#475569', 'stroke-width': 3 });
      s += path('M 246 30 L 284 42 L 246 54 Z', { fill: '#dc2626' });
    } else {
      s += drawPat(136, 76, 58, 22);
      s += drawBeetle(216, 82, 0.7);
      s += lab(312, 52, '2 ký', '2 kg', '#0f172a', 22);
    }

    if (revealed) {
      s += rect(16, 118, 368, 68, { rx: 8, fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 1.8, class: 'found' });
      s += lab(200, 146, c.res.vi, c.res.en, '#92400e');
    } else {
      s += lab(200, 148, 'Mẫu: 1 kg, 50 con → 40 giờ', 'Base: 1 kg, 50 → 40 h', '#334155', 21);
    }
    return card(s, 200);
  }

  function drawG2(c, revealed) {
    let s = '';
    if (c.kind === 'head') {
      s += ellipse(218, 62, 46, 26, { fill: '#1e293b', stroke: '#0f172a', 'stroke-width': 2 });
      s += path('M 172 48 L 132 42 L 138 56 L 128 62 L 138 68 L 132 82 L 172 76 Z', { fill: '#334155', stroke: '#0f172a', 'stroke-width': 2 });
    } else if (c.kind === 'leg') {
      s += ellipse(224, 62, 34, 22, { fill: '#1e293b', stroke: '#0f172a', 'stroke-width': 2 });
      s += path('M 192 58 L 146 44 L 136 52 L 148 62 L 136 72 L 152 78 L 192 68 Z', { fill: '#334155', stroke: '#0f172a', 'stroke-width': 2 });
    } else if (c.kind === 'burrow') {
      s += rect(20, 74, 360, 32, { rx: 4, fill: '#d6b48c' });
      s += drawPat(200, 68, 46, 16);
      [118, 282].forEach((x) => {
        s += ellipse(x, 76, 14, 6, { fill: '#451a03' });
        s += rect(x - 6, 76, 12, 26, { fill: '#57534e' });
      });
    } else if (c.kind === 'spin') {
      s += circle(200, 78, 26, { fill: '#92400e', stroke: '#451a03', 'stroke-width': 2 });
      s += drawBeetle(200, 44, 0.75);
      s += path('M 164 34 Q 200 14 236 34', { fill: 'none', stroke: '#0284c7', 'stroke-width': 2.5 });
    } else if (c.kind === 'pair') {
      s += circle(200, 68, 24, { fill: '#92400e', stroke: '#451a03', 'stroke-width': 2 });
      s += drawBeetle(156, 72, 0.7);
      s += drawBeetle(244, 72, 0.7);
    } else {
      s += circle(200, 64, 32, { fill: '#92400e', stroke: '#451a03', 'stroke-width': 2 });
      s += ellipse(200, 64, 12, 8, { fill: '#fefce8', stroke: '#a16207', 'stroke-width': 1.5 });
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
      task: 'b8bh-t1',
      name: q('Phân biến mất mau hơn hay lâu hơn?', 'Does the dung vanish faster or slower?'),
      picks: [
        q('Mau hơn 40\u00A0giờ', 'Faster than 40\u00A0h'),
        q('Gần như vẫn thế', 'About the same'),
        q('Lâu hơn 40\u00A0giờ', 'Slower than 40\u00A0h')
      ],
      cases: [
        {
          kind: 'few', answer: 2,
          label: q('1. Còn 20 con', '1. Only 20 beetles'),
          ask: q('Giả sử chỉ còn 20 con bọ hung thay vì 50 con, bãi phân vẫn nặng 1\u00A0kg.', 'Suppose only 20 dung beetles work instead of 50 on the same 1\u00A0kg pat.'),
          res: q('Giả sử: ~95 giờ', 'Assumed: ~95 h'),
          why: q('Giả sử mất chừng 95\u00A0giờ: ít bọ hung hơn nên mỗi giờ vùi được ít hơn.', 'Assumed ~95\u00A0h: fewer beetles bury less dung each hour.')
        },
        {
          kind: 'many', answer: 0,
          label: q('2. Tới 100 con', '2. 100 beetles'),
          ask: q('Giả sử có tới 100 con bọ hung cùng làm việc trên bãi phân 1\u00A0kg.', 'Suppose 100 dung beetles work together on the same 1\u00A0kg pat.'),
          res: q('Giả sử: ~21 giờ', 'Assumed: ~21 h'),
          why: q('Giả sử chỉ chừng 21\u00A0giờ: đông bọ hung hơn nên bãi phân hết mau hơn.', 'Assumed ~21\u00A0h: more beetles clear the pat much faster.')
        },
        {
          kind: 'half', answer: 0,
          label: q('3. Bãi nửa ký', '3. Half-kg pat'),
          ask: q('Giả sử bãi phân chỉ nặng 0,5\u00A0kg, vẫn có 50 con bọ hung làm việc.', 'Suppose the pat weighs only 0.5\u00A0kg with the same 50 beetles.'),
          res: q('Giả sử: ~22 giờ', 'Assumed: ~22 h'),
          why: q('Giả sử chỉ chừng 22\u00A0giờ: khối lượng phân ít hơn một nửa nên xong mau hơn.', 'Assumed ~22\u00A0h: half as much dung takes less time to bury.')
        },
        {
          kind: 'counter', answer: 1,
          label: q('4. Đổi người đếm', '4. Swap timer'),
          ask: q('Giả sử đổi người đứng ghi đồng hồ, bãi phân 1\u00A0kg và 50 con giữ nguyên.', 'Suppose a different person watches the clock, same 1\u00A0kg pat and 50 beetles.'),
          res: q('Giả sử: ~40 giờ', 'Assumed: ~40 h'),
          why: q('Giả sử vẫn chừng 40\u00A0giờ: người đứng đếm không đổi tốc độ làm việc của bọ.', 'Assumed ~40\u00A0h: who watches the clock does not change beetle speed.')
        },
        {
          kind: 'flag', answer: 1,
          label: q('5. Cắm cờ nhỏ', '5. Small flag'),
          ask: q('Giả sử cắm thêm một cây cờ nhỏ bên cạnh để đánh dấu, mọi thứ khác y nguyên.', 'Suppose a tiny marker flag is placed nearby, everything else unchanged.'),
          res: q('Giả sử: ~40 giờ', 'Assumed: ~40 h'),
          why: q('Giả sử vẫn chừng 40\u00A0giờ: cây cờ nhỏ bên cạnh không đổi lượng phân hay số bọ.', 'Assumed ~40\u00A0h: a small flag beside the pat changes neither mass nor count.')
        },
        {
          kind: 'double', answer: 2,
          label: q('6. Bãi nặng 2 kg', '6. 2 kg pat'),
          ask: q('Giả sử bãi phân nặng tới 2\u00A0kg, vẫn chỉ có 50 con bọ hung làm việc.', 'Suppose the dung pat weighs 2\u00A0kg with the same 50 beetles working.'),
          res: q('Giả sử: ~78 giờ', 'Assumed: ~78 h'),
          why: q('Giả sử tới chừng 78\u00A0giờ: bãi phân nặng gấp đôi nên cần nhiều thời gian hơn.', 'Assumed ~78\u00A0h: double the dung mass takes longer to bury.')
        }
      ]
    },
    {
      task: 'b8bh-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      picks: [q('A', 'A'), q('B', 'B'), q('C', 'C')],
      cases: [
        {
          kind: 'head', answer: 1,
          label: q('1. Đầu dẹt có khía', '1. Flat notched head'),
          ask: q(
            'Đầu con bọ dẹt và có khía như cái xẻng. A: Để phát ra tiếng kêu gọi bầy. B: Để xúc và cắt mẩu phân. C: Để giữ thăng bằng khi bay xa.',
            'The beetle’s head is flat and notched like a shovel. A: To call its flock. B: To scoop and cut dung. C: To balance in long flight.'
          ),
          res: q('B: Xúc và cắt phân', 'B: Scoop and cut dung'),
          why: q('B: Phần đầu dẹt có khía giúp bọ hung xúc, cắt phân thành mẩu rồi vo viên.', 'B: The shovel-like notched head helps scoop and cut dung into pieces.')
        },
        {
          kind: 'leg', answer: 2,
          label: q('2. Chân trước có gai', '2. Spiny front legs'),
          ask: q(
            'Đôi chân trước của bọ hung to bản và có gai cứng. A: Để bám lên ngọn cỏ cao ngủ. B: Để quạt mát cho bãi phân. C: Để đào đất chôn viên phân.',
            'The beetle’s front legs are broad with sturdy spines. A: To perch on tall grass. B: To fan the dung pat. C: To dig soil and bury balls.'
          ),
          res: q('C: Dùng để đào đất', 'C: Built to dig soil'),
          why: q('C: Đôi chân trước to có gai cứng như cặp xẻng giúp bọ đào đất rất khoẻ.', 'C: Broad spiny front legs work like shovels for digging into soil.')
        },
        {
          kind: 'burrow', answer: 2,
          label: q('3. Lỗ tròn quanh bãi', '3. Holes by the pat'),
          ask: q(
            'Quanh bãi phân có mấy lỗ tròn và đất mới đùn lên. A: Do nước mưa xói thành hố. B: Do bò giẫm lún xuống đất. C: Có loài bọ hung đào hầm ngay bên dưới.',
            'Small round holes and fresh soil mounds ring the pat. A: Rainwater eroded holes. B: Cattle hooves sank in. C: Tunneling beetles dug burrows beneath.'
          ),
          res: q('C: Loài đào hầm dưới bãi', 'C: Tunnelers dug below'),
          why: q('C: Nhiều loài bọ hung không lăn viên đi xa mà đào hầm ngay dưới bãi phân.', 'C: Many dung beetles skip rolling and dig tunnels straight under the pat.')
        },
        {
          kind: 'spin', answer: 0,
          label: q('4. Leo lên xoay vòng', '4. Climbs and spins'),
          ask: q(
            'Con bọ leo lên đỉnh viên phân xoay một vòng rồi mới đẩy tiếp. A: Nó dò lại hướng để đẩy thẳng. B: Nó kiểm xem viên có bị ướt không. C: Nó đếm xem có mấy con bò gần đó.',
            'The beetle climbs atop the ball, spins once, then rolls on. A: It checks direction to roll straight. B: It tests if the ball is wet. C: It counts nearby cows.'
          ),
          res: q('A: Dò lại hướng đi', 'A: Checks its bearing'),
          why: q('A: Xoay một vòng trên đỉnh viên giúp bọ dò lại hướng để đẩy thẳng ra xa chỗ đông.', 'A: Spinning on top lets the beetle check its bearing and roll straight away.')
        },
        {
          kind: 'pair', answer: 0,
          label: q('5. Hai con cùng bám', '5. Two on one ball'),
          ask: q(
            'Hai con bọ cùng bám vào một viên phân tròn. A: Có khi là một đôi, có khi đang giành nhau. B: Luôn là mẹ cõng con nhỏ đi chơi. C: Một con đang ngủ nhờ trên lưng con kia.',
            'Two beetles cling to the same dung ball. A: Sometimes a pair, sometimes rivals fighting. B: Always a mother giving a ride. C: One is napping on the other.'
          ),
          res: q('A: Đôi hoặc giành nhau', 'A: Pair or rivals'),
          why: q('A: Bãi phân rất đông nên hai con trên một viên có thể là một đôi ghép cặp hoặc đang tranh giành.', 'A: Two beetles on one ball can be a mating pair or rivals competing for it.')
        },
        {
          kind: 'egg', answer: 1,
          label: q('6. Hạt trắng kem', '6. Cream-white speck'),
          ask: q(
            'Bẻ viên phân cũ chôn dưới đất thấy một hạt trắng kem bên trong. A: Hạt cát rơi vào lúc lăn. B: Trứng hay ấu trùng của bọ hung. C: Mẩu cỏ trắng bò chưa kịp nhai.',
            'Breaking a buried dung ball reveals a cream-white speck inside. A: Sand picked up while rolling. B: A dung beetle egg or larva. C: Unchewed white grass.'
          ),
          res: q('B: Trứng hoặc ấu trùng', 'B: Beetle egg or larva'),
          why: q('B: Bọ hung chôn viên phân rồi đẻ trứng vào đó để ấu trùng nở ra có sẵn thức ăn.', 'B: Beetles lay an egg inside the buried ball so the larva has food ready.')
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
  KL.widgets['b8-dung-beetle/lab'] = mount;
})(typeof window !== 'undefined' ? window : globalThis);
