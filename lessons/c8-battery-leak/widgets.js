/* Widget: c8-battery-leak/lab — Hai trò đoán trước về pin kiềm */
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

  function drawCar(x, y, color) {
    let s = '';
    s += rect(x, y + 14, 96, 30, { rx: 8, fill: color || '#3b82f6', stroke: '#1e293b', 'stroke-width': 2 });
    s += rect(x + 18, y, 54, 18, { rx: 6, fill: '#e0f2fe', stroke: '#1e293b', 'stroke-width': 2 });
    s += circle(x + 22, y + 48, 10, { fill: '#334155' });
    s += circle(x + 74, y + 48, 10, { fill: '#334155' });
    return s;
  }

  function drawBattery(x, y, w, h, bulge) {
    let s = '';
    s += rect(x, y, w, h, { rx: 6, fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 2 });
    s += rect(x + Math.round(w * 0.18), y, Math.round(w * 0.42), h, { fill: '#3b82f6' });
    s += rect(x + w, y + Math.round(h * 0.28), 10, Math.round(h * 0.44), { rx: 2, fill: '#94a3b8', stroke: '#475569', 'stroke-width': 1.8 });
    if (bulge) {
      s += path('M ' + x + ' ' + y + ' Q ' + (x - 14) + ' ' + (y + h / 2) + ' ' + x + ' ' + (y + h), { fill: '#cbd5e1', stroke: '#dc2626', 'stroke-width': 2.5 });
    }
    return s;
  }

  function drawG1(c, revealed) {
    let s = '';
    s += rect(20, 16, 360, 88, { rx: 8, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1.5 });
    if (c.kind === 'lights') {
      s += drawCar(118, 32, '#3b82f6');
      s += circle(222, 48, 7, { fill: '#facc15', stroke: '#ca8a04', 'stroke-width': 1.8 });
      s += circle(222, 66, 7, { fill: '#facc15', stroke: '#ca8a04', 'stroke-width': 1.8 });
      s += line(234, 48, 258, 42, { stroke: '#eab308', 'stroke-width': 2.5 });
      s += line(234, 66, 258, 72, { stroke: '#eab308', 'stroke-width': 2.5 });
    } else if (c.kind === 'slow') {
      s += drawCar(152, 32, '#3b82f6');
      s += line(94, 56, 134, 56, { stroke: '#0284c7', 'stroke-width': 3 });
      s += path('M 124 48 L 138 56 L 124 64 Z', { fill: '#0284c7' });
    } else if (c.kind === 'lightcar') {
      s += rect(154, 44, 72, 24, { rx: 6, fill: '#38bdf8', stroke: '#1e293b', 'stroke-width': 2 });
      s += circle(170, 72, 8, { fill: '#334155' });
      s += circle(210, 72, 8, { fill: '#334155' });
    } else if (c.kind === 'paint') {
      s += drawCar(152, 32, '#f97316');
    } else if (c.kind === 'timer') {
      s += drawCar(96, 32, '#3b82f6');
      s += circle(262, 58, 16, { fill: '#ffffff', stroke: '#334155', 'stroke-width': 2 });
      s += line(262, 58, 262, 47, { stroke: '#334155', 'stroke-width': 2 });
      s += line(262, 58, 272, 58, { stroke: '#334155', 'stroke-width': 2 });
    } else {
      s += drawCar(180, 32, '#3b82f6');
      s += line(146, 62, 180, 62, { stroke: '#475569', 'stroke-width': 3 });
      s += rect(74, 34, 72, 38, { rx: 4, fill: '#94a3b8', stroke: '#334155', 'stroke-width': 2 });
      s += circle(92, 78, 9, { fill: '#334155' });
      s += circle(128, 78, 9, { fill: '#334155' });
    }

    if (revealed) {
      s += rect(10, 118, 380, 68, { rx: 8, fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 1.8, class: 'found' });
      s += lab(200, 146, c.res.vi, c.res.en, '#92400e');
    } else {
      s += lab(200, 148, 'Xe mẫu: 2 pin mới → 10 giờ', 'Base car: 2 new cells → 10 h', '#334155', 21);
    }
    return card(s, 200);
  }

  function drawG2(c, revealed) {
    let s = '';
    if (c.kind === 'alkaline') {
      s += rect(86, 22, 216, 68, { rx: 6, fill: '#2563eb', stroke: '#1e3a8a', 'stroke-width': 2 });
      s += rect(302, 41, 10, 30, { rx: 2, fill: '#94a3b8', stroke: '#475569', 'stroke-width': 1.8 });
      s += lab(194, 50, 'Chữ Alkaline', 'Alkaline label', '#ffffff', 21);
    } else if (c.kind === 'spring') {
      s += rect(104, 22, 192, 72, { rx: 6, fill: '#1e293b' });
      s += path('M 140 58 L 154 42 L 168 74 L 182 42 L 196 74 L 210 42 L 224 58', { fill: 'none', stroke: '#94a3b8', 'stroke-width': 3.5 });
      s += circle(168, 56, 5, { fill: '#ffffff', stroke: '#64748b', 'stroke-width': 1.5 });
      s += circle(196, 60, 4, { fill: '#ffffff', stroke: '#64748b', 'stroke-width': 1.5 });
    } else if (c.kind === 'poles') {
      s += drawBattery(116, 30, 158, 56, false);
      s += same(100, 66, '−', '#0f172a', 26);
      s += same(302, 66, '+', '#dc2626', 26);
    } else if (c.kind === 'bulge') {
      s += drawBattery(126, 30, 154, 56, true);
      s += circle(156, 52, 4, { fill: 'none', stroke: '#0f172a', 'stroke-width': 1.8 });
      s += circle(168, 64, 4, { fill: 'none', stroke: '#0f172a', 'stroke-width': 1.8 });
    } else if (c.kind === 'expiry') {
      s += rect(94, 24, 196, 64, { rx: 6, fill: '#f8fafc', stroke: '#475569', 'stroke-width': 2 });
      s += rect(290, 41, 10, 30, { rx: 2, fill: '#94a3b8', stroke: '#475569', 'stroke-width': 1.8 });
      s += same(192, 64, '08-2029', '#0f172a', 22);
    } else {
      s += rect(166, 28, 68, 62, { rx: 4, fill: '#f8fafc', stroke: '#334155', 'stroke-width': 2.5 });
      s += line(158, 28, 242, 28, { stroke: '#334155', 'stroke-width': 3 });
      s += line(156, 20, 244, 96, { stroke: '#dc2626', 'stroke-width': 4 });
      s += line(244, 20, 156, 96, { stroke: '#dc2626', 'stroke-width': 4 });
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
      task: 'c8vl-t1',
      name: q('Pin chạy được lâu hơn hay mau hết hơn?', 'Does the battery last longer or run out faster?'),
      picks: [
        q('Lâu hơn 10 giờ', 'Longer than 10 h'),
        q('Gần như vẫn thế', 'About the same'),
        q('Mau hết hơn 10 giờ', 'Faster than 10 h')
      ],
      cases: [
        {
          kind: 'lights', answer: 2,
          label: q('1. Bật thêm 2 đèn', '1. Add 2 lights'),
          ask: q('Giả sử bật thêm hai đèn sáng trên xe đồ chơi, mọi thứ khác y nguyên.', 'Suppose two bright headlights are switched on while everything else stays unchanged.'),
          res: q('Giả sử: 7 giờ', 'Assumed: 7 h'),
          why: q('Giả sử còn 7 giờ: bật thêm đèn tiêu thụ thêm điện nên pin mau hết hơn.', 'Assumed 7 h: extra lights draw more power so the battery drains faster.')
        },
        {
          kind: 'slow', answer: 0,
          label: q('2. Nấc chạy chậm', '2. Slow gear'),
          ask: q('Giả sử gạt sang nấc chạy chậm nhẹ máy, mọi thứ khác giữ y nguyên.', 'Suppose the car is set to slow low-power gear, everything else unchanged.'),
          res: q('Giả sử: 14 giờ', 'Assumed: 14 h'),
          why: q('Giả sử được 14 giờ: chạy nhẹ máy cần ít điện hơn nên pin lâu hết hơn.', 'Assumed 14 h: lighter load draws less current so the battery lasts longer.')
        },
        {
          kind: 'lightcar', answer: 0,
          label: q('3. Xe nhẹ hơn', '3. Lighter car'),
          ask: q('Giả sử dùng đời xe nhẹ hơn, kéo ít hơn, vẫn lắp hai viên pin mới.', 'Suppose a lighter toy car is used with the same two fresh batteries.'),
          res: q('Giả sử: 13 giờ', 'Assumed: 13 h'),
          why: q('Giả sử được 13 giờ: xe nhẹ cần ít lực kéo nên tiêu hao ít điện hơn.', 'Assumed 13 h: a lighter car needs less push and drains batteries slower.')
        },
        {
          kind: 'paint', answer: 1,
          label: q('4. Sơn màu khác', '4. Different paint'),
          ask: q('Giả sử sơn vỏ xe sang màu cam, cân nặng và máy móc y nguyên.', 'Suppose the car body is painted orange with the same weight and motor.'),
          res: q('Giả sử: 10 giờ', 'Assumed: 10 h'),
          why: q('Giả sử vẫn 10 giờ: màu sơn vỏ xe không làm đổi lượng điện tiêu thụ.', 'Assumed 10 h: shell color does not change how much power the motor uses.')
        },
        {
          kind: 'timer', answer: 1,
          label: q('5. Đổi người bấm giờ', '5. Swap timer'),
          ask: q('Giả sử đổi người cầm đồng hồ bấm giờ theo dõi xe, mọi thứ y nguyên.', 'Suppose a different person holds the stopwatch while everything else matches.'),
          res: q('Giả sử: 10 giờ', 'Assumed: 10 h'),
          why: q('Giả sử vẫn 10 giờ: người bấm giờ không làm thay đổi tốc độ hết pin.', 'Assumed 10 h: who holds the stopwatch does not alter battery drain.')
        },
        {
          kind: 'trailer', answer: 2,
          label: q('6. Kéo thêm toa nặng', '6. Pull heavy cart'),
          ask: q('Giả sử móc thêm một toa hàng nặng sau đuôi xe, vẫn hai pin mới.', 'Suppose a heavy cargo trailer is hitched behind the car with two fresh cells.'),
          res: q('Giả sử: 6 giờ', 'Assumed: 6 h'),
          why: q('Giả sử chỉ còn 6 giờ: kéo nặng làm máy tốn nhiều điện nên mau cạn.', 'Assumed 6 h: pulling extra load makes the motor draw more current and drain faster.')
        }
      ]
    },
    {
      task: 'c8vl-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      picks: [q('A', 'A'), q('B', 'B'), q('C', 'C')],
      cases: [
        {
          kind: 'alkaline', answer: 0,
          label: q('1. Chữ Alkaline', '1. Alkaline label'),
          ask: q(
            'Trên vỏ pin có chữ Alkaline. A: Bên trong dùng dung dịch base. B: Pin này chỉ xài được ngoài trời. C: Pin sạc lại nhiều lần bằng ổ điện.',
            'The battery shell says Alkaline. A: It uses a base solution inside. B: It works only outdoors. C: It recharges from a wall socket.'
          ),
          res: q('A: Dùng dung dịch base', 'A: Uses a base solution'),
          why: q('A: Chữ Alkaline báo hiệu đây là pin kiềm, bên trong có dung dịch base mạnh.', 'A: Alkaline marks a cell containing a strong base solution inside.')
        },
        {
          kind: 'spring', answer: 2,
          label: q('2. Lò xo xỉn và mòn', '2. Tarnished spring'),
          ask: q(
            'Lò xo trong hộp pin bị xỉn đen và mòn rỗ. A: Lò xo tự đổi màu khi ở trong bóng tối. B: Pin mạnh quá làm lò xo chảy thành nước. C: Chất rỉ ra đã ăn mòn kim loại lò xo.',
            'The battery box spring looks dark and pitted. A: Metal darkens in the dark. B: Strong power melted it. C: Leaked liquid corroded the metal.'
          ),
          res: q('C: Chất rỉ ăn kim loại', 'C: Leak corroded metal'),
          why: q('C: Dung dịch kiềm mạnh rỉ ra khỏi pin làm xỉn và ăn mòn lò xo kim loại.', 'C: The strong base leaking out tarnishes and corrodes the metal spring.')
        },
        {
          kind: 'poles', answer: 2,
          label: q('3. Đầu lồi, đầu phẳng', '3. Bump and flat ends'),
          ask: q(
            'Viên pin có một đầu lồi và một đầu phẳng. A: Đầu nào cũng giống nhau, lắp ngược vẫn chạy. B: Đầu phẳng là cực dương, đầu lồi cực âm. C: Đầu lồi là cực dương, đầu phẳng cực âm.',
            'A cell has one bumpy end and one flat end. A: Either way works. B: Flat is plus, bump is minus. C: Bump is positive, flat is negative.'
          ),
          res: q('C: Lồi dương, phẳng âm', 'C: Bump +, flat -'),
          why: q('C: Ở pin trụ gia dụng, đầu có núm lồi là cực dương (+), đầu phẳng là cực âm (−).', 'C: On cylindrical cells, the bumpy cap is positive (+) and the flat end is negative (−).')
        },
        {
          kind: 'bulge', answer: 1,
          label: q('4. Đáy pin hơi phồng', '4. Bulging bottom'),
          ask: q(
            'Đáy viên pin cũ hơi phồng cong ra ngoài. A: Pin đang tự nạp thêm điện dự trữ. B: Khí sinh ra bên trong đang ép đẩy ra. C: Vỏ thép nở rộng do điều khiển nằm ngang.',
            'An old battery bottom bulges outward. A: It is charging itself. B: Trapped gas inside is pushing outward. C: Lying flat stretched the steel.'
          ),
          res: q('B: Khí bên trong ép ra', 'B: Gas pushes outward'),
          why: q('B: Phản ứng chậm bên trong tạo khí hydrogen dồn ép làm phồng đáy và dễ hở miếng bịt.', 'B: Slow internal reaction makes hydrogen gas that presses outward and swells the base.')
        },
        {
          kind: 'expiry', answer: 1,
          label: q('5. In tháng và năm', '5. Month and year'),
          ask: q(
            'Trên vỏ pin in một tháng và một năm như 08-2029. A: Ngày nhà máy bắt đầu làm pin. B: Mốc nên dùng trước lúc đó. C: Số hiệu phiên bản mẫu điều khiển.',
            'A month and year like 08-2029 is printed on the cell. A: Factory start date. B: Best used before that date. C: Remote control model number.'
          ),
          res: q('B: Nên dùng trước hạn', 'B: Best used before date'),
          why: q('B: Mốc tháng-năm là hạn nên sử dụng để pin còn đủ điện và ít nguy cơ rỉ.', 'B: The printed month and year show when to use the cell before power fades or leaks.')
        },
        {
          kind: 'bin', answer: 0,
          label: q('6. Thùng rác gạch chéo', '6. Crossed-out bin'),
          ask: q(
            'Trên vỏ có hình thùng rác bị gạch chéo. A: Không bỏ chung rác nhà, đem tới chỗ thu gom. B: Chỉ được vứt khi pin còn đầy điện. C: Rửa sạch bằng xà phòng rồi tái sử dụng.',
            'A crossed-out trash bin appears on the shell. A: Keep out of home trash; take to collection. B: Toss only when full. C: Wash and reuse.'
          ),
          res: q('A: Đem tới chỗ thu gom', 'A: Take to drop-off bin'),
          why: q('A: Pin cũ có hoá chất và kim loại, cần gom riêng mang tới điểm thu gom pin.', 'A: Used batteries contain chemicals and metals and should go to a battery drop-off point.')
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
  KL.widgets['c8-battery-leak/lab'] = mount;
})(typeof window !== 'undefined' ? window : globalThis);
