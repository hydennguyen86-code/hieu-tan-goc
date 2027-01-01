/*
 * p8-road-roller/lab — Hai trò chơi dự đoán trước cho bài Xe lu (KHTN 8).
 * Các tình huống trên màn hình đều là giả sử để học sinh đoán trước khi xem hình kết quả.
 */
(function (root) {
  'use strict';
  const KL = root.KL;
  const bi = (vi, en) => ({ vi, en });
  const tx = (x, y, vi, en, opt) => {
    const o = opt || {};
    return KL.svg.t(x, y, vi, en, {
      size: o.size || 22,
      anchor: o.anchor || 'middle',
      fill: o.fill || '#0f172a',
      weight: o.bold ? 700 : 500
    });
  };

  const NEED = 4;

  const GAMES = [
    {
      task: 'p8xl-t1',
      name: bi('Cán xong, đất chặt ít hơn hay nhiều hơn?', 'After rolling, is the soil packed less or more?'),
      opts: [
        bi('Kém chặt hơn', 'Less packed'),
        bi('Gần như vẫn thế', 'Almost the same'),
        bi('Chặt hơn', 'More packed')
      ],
      cases: [
        {
          id: 'paint',
          label: bi('Sơn màu khác', 'New paint'),
          prompt: bi('Giả sử sơn lại thân xe lu màu khác, giữ nguyên xe 10 tấn và cán 6 lượt.', 'Suppose the roller body is repainted, keeping 10 tonnes and 6 passes.'),
          answer: 1,
          why: bi('Màu sơn không đổi lực ép hay số lần ép, nên khoảng khí giữa các hạt gần như vẫn thế.', 'Paint colour changes neither pressing force nor passes, so air gaps stay almost the same.')
        },
        {
          id: 'two-pass',
          label: bi('Chỉ cán 2 lượt', 'Only 2 passes'),
          prompt: bi('Giả sử giữ xe lu 10 tấn nhưng chỉ cán 2 lượt rồi thôi thay vì 6 lượt.', 'Suppose the 10-tonne roller makes only 2 passes instead of 6.'),
          answer: 0,
          why: bi('Số lần ép ít hẳn đi nên ít khí bị đẩy ra, các hạt đất còn thưa hơn.', 'Far fewer passes push out less air, leaving the soil grains looser.')
        },
        {
          id: 'light-roller',
          label: bi('Xe nhỏ 2 tấn', 'Small 2-t roller'),
          prompt: bi('Giả sử đổi qua xe lu nhỏ chỉ nặng 2 tấn và vẫn cán 6 lượt.', 'Suppose you switch to a small 2-tonne roller for the same 6 passes.'),
          answer: 0,
          why: bi('Xe nhẹ hơn nhiều nên lực ép xuống đất yếu hơn, hạt đất khó xích sát nhau.', 'A much lighter roller presses with less force, so grains stay farther apart.')
        },
        {
          id: 'water-drum',
          label: bi('Châm nước trống', 'Water in drum'),
          prompt: bi('Giả sử bơm nước đầy trống lăn cho xe nặng thêm rồi vẫn cán 6 lượt.', 'Suppose water fills the steel drum to add weight for the same 6 passes.'),
          answer: 2,
          why: bi('Xe nặng thêm làm lực ép mạnh hơn, đẩy thêm khí ra nên các hạt xích sát hơn.', 'Extra weight increases pressing force, pushing out more air so grains pack closer.')
        },
        {
          id: 'extra-pass',
          label: bi('Thêm 2 lượt', '2 extra passes'),
          prompt: bi('Giả sử giữ xe lu 10 tấn và cán thêm 2 lượt nữa so với mẫu 6 lượt.', 'Suppose the 10-tonne roller makes 2 extra passes beyond the 6-pass reference.'),
          answer: 2,
          why: bi('Thêm số lần ép giúp đẩy thêm khoảng khí giữa các hạt, lớp đất chặt hơn.', 'Extra passes push out more air gaps between grains, packing the soil tighter.')
        },
        {
          id: 'flag',
          label: bi('Gắn cờ nóc xe', 'Small roof flag'),
          prompt: bi('Giả sử gắn thêm một lá cờ nhỏ lên nóc xe lu, giữ nguyên 10 tấn và 6 lượt.', 'Suppose a small flag is added to the roller roof, keeping 10 tonnes and 6 passes.'),
          answer: 1,
          why: bi('Lá cờ quá nhẹ nên lực ép và số lần ép gần như không đổi, độ chặt vẫn thế.', 'A tiny flag barely changes force or passes, so packing stays almost the same.')
        }
      ]
    },
    {
      task: 'p8xl-t2',
      name: bi('Việc này làm lớp đất ra sao?', 'What does this do to the soil layer?'),
      opts: [
        bi('A: Chặt lại', 'A: Packs tighter'),
        bi('B: Tơi ra', 'B: Loosens up'),
        bi('C: Gần như vẫn thế', 'C: Almost the same')
      ],
      cases: [
        {
          id: 'roll-back',
          label: bi('Xe lu chạy cán', 'Roller passes'),
          prompt: bi('Giả sử xe lu chạy tới chạy lui nhiều lượt trên lớp đất vừa gạt.', 'Suppose a road roller drives back and forth over freshly spread soil.'),
          answer: 0,
          why: bi('Trống thép nặng ép các hạt đất xích sát lại và đẩy bớt khí ra ngoài.', 'The heavy steel drum presses grains closer and pushes air out.')
        },
        {
          id: 'sign-board',
          label: bi('Đặt bảng tên', 'Place sign'),
          prompt: bi('Giả sử đặt tấm bảng tên công trình ngoài lề đường, không đụng vào ô đất.', 'Suppose a site signboard is set beside the road without touching the soil.'),
          answer: 2,
          why: bi('Không có lực ép hay xới nào tác động lên ô đất nên khoảng khí vẫn thế.', 'No pressing or digging acts on the soil bed, so air gaps stay the same.')
        },
        {
          id: 'fence-rope',
          label: bi('Giăng dây rào', 'Set barrier'),
          prompt: bi('Giả sử giăng dây rào quanh ô đất để ngăn người đi vào.', 'Suppose barrier tape is strung around the soil bed to keep people out.'),
          answer: 2,
          why: bi('Dây rào ở xung quanh không ép cũng không xới lớp đất bên trong.', 'Tape around the edge neither presses nor stirs the soil inside.')
        },
        {
          id: 'rake-soil',
          label: bi('Máy cào xới', 'Machine rakes'),
          prompt: bi('Giả sử máy cào xới tung lớp đất đang nằm yên.', 'Suppose a machine rakes and churns up the resting soil layer.'),
          answer: 1,
          why: bi('Cào xới làm các hạt đất tách xa nhau, thêm nhiều khoảng trống chứa khí.', 'Raking separates soil grains and opens more air spaces between them.')
        },
        {
          id: 'dig-drop',
          label: bi('Gầu xúc đổ lại', 'Bucket dumps'),
          prompt: bi('Giả sử gầu xúc đào đất lên rồi đổ xuống lại thành đống mới.', 'Suppose an excavator bucket scoops soil up and dumps it back down.'),
          answer: 1,
          why: bi('Đào lên rồi đổ rơi xuống làm hạt đất rời rạc, kẽ khí tăng nên đất tơi ra.', 'Scooping and dumping leaves grains loose with wider air gaps.')
        },
        {
          id: 'tamper',
          label: bi('Máy đầm nện', 'Plate tamper'),
          prompt: bi('Giả sử thợ dùng máy đầm nện đều khắp mặt lớp đất.', 'Suppose workers tamp evenly across the whole soil surface.'),
          answer: 0,
          why: bi('Lực ép liên tiếp đẩy khí ra ngoài làm các hạt đất xích lại chặt hơn.', 'Repeated pressing forces air out so the soil grains pack closer.')
        }
      ]
    }
  ];

  function rollerSvg(x, y, scale, bodyColor, flag, water) {
    const s = scale || 1;
    const dr = Math.round(24 * s);
    const bw = Math.round(62 * s);
    const bh = Math.round(30 * s);
    return (
      '<g data-scale="' + s + '">' +
      '<rect x="' + (x - bw) + '" y="' + (y - bh - 8) + '" width="' + bw + '" height="' + bh + '" rx="6" fill="' + (bodyColor || '#facc15') + '" stroke="#334155" stroke-width="2.5"/>' +
      '<rect x="' + (x - bw + 10) + '" y="' + (y - bh - 26) + '" width="' + Math.round(26 * s) + '" height="' + Math.round(18 * s) + '" rx="4" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>' +
      '<circle cx="' + (x - bw + 14) + '" cy="' + (y - 10) + '" r="' + Math.round(12 * s) + '" fill="#475569"/>' +
      '<circle cx="' + (x + 14) + '" cy="' + (y - dr + 2) + '" r="' + dr + '" fill="' + (water ? '#60a5fa' : '#94a3b8') + '" stroke="#334155" stroke-width="2.5"/>' +
      '<circle cx="' + (x + 14) + '" cy="' + (y - dr + 2) + '" r="' + Math.round(dr * 0.35) + '" fill="#475569"/>' +
      (flag ? '<line x1="' + (x - bw + 20) + '" y1="' + (y - bh - 26) + '" x2="' + (x - bw + 20) + '" y2="' + (y - bh - 46) + '" stroke="#334155" stroke-width="2"/><polygon points="' + (x - bw + 20) + ',' + (y - bh - 46) + ' ' + (x - bw + 36) + ',' + (y - bh - 41) + ' ' + (x - bw + 20) + ',' + (y - bh - 36) + '" fill="#ef4444"/>' : '') +
      '</g>'
    );
  }

  function grainsSvg(x, y, w, h, dense) {
    const out = ['<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="#e7d5b8" stroke="#92400e" stroke-width="2"/>'];
    const cols = dense ? 7 : 5;
    const rows = dense ? 3 : 2;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cx = x + 16 + Math.round((w - 32) * c / (cols - 1));
        const cy = y + 14 + Math.round((h - 28) * r / Math.max(1, rows - 1));
        out.push('<circle cx="' + cx + '" cy="' + cy + '" r="6" fill="#92400e"/>');
      }
    }
    return out.join('');
  }

  function draw(gi, ci, shown) {
    const c = GAMES[gi].cases[ci];
    let scene = '';
    if (gi === 0) {
      const body = c.id === 'paint' ? '#38bdf8' : '#facc15';
      const sc = c.id === 'light-roller' ? 0.72 : 1;
      const flag = c.id === 'flag';
      const water = c.id === 'water-drum';
      const passes = c.id === 'two-pass' ? '2 lượt' : (c.id === 'extra-pass' ? '8 lượt' : '6 lượt');
      const passesEn = c.id === 'two-pass' ? '2 passes' : (c.id === 'extra-pass' ? '8 passes' : '6 passes');
      scene += rollerSvg(124, 154, sc, body, flag, water);
      scene += grainsSvg(28, 162, 164, 58, false);
      scene += '<rect x="210" y="34" width="174" height="72" rx="10" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>';
      scene += tx(297, 60, passes, passesEn, { bold: true, fill: '#1e293b' });
      if (shown) {
        const ansTxt = [
          ['Kém chặt', 'Looser'],
          ['Vẫn thế', 'Same'],
          ['Chặt hơn', 'Tighter']
        ][c.answer];
        const col = ['#ea580c', '#475569', '#15803d'][c.answer];
        scene += '<g class="found"><rect class="badge" data-ans="' + c.answer + '" x="210" y="132" width="174" height="74" rx="10" fill="#fef3c7" stroke="' + col + '" stroke-width="2.5"/>';
        scene += tx(297, 158, ansTxt[0], ansTxt[1], { bold: true, fill: col }) + '</g>';
      } else {
        scene += '<rect x="210" y="132" width="174" height="74" rx="10" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>';
        scene += tx(297, 158, 'Độ chặt: ?', 'Packing: ?', { bold: true, fill: '#334155' });
      }
    } else {
      if (c.id === 'roll-back') {
        scene += rollerSvg(124, 154, 0.9, '#facc15', false, false);
      } else if (c.id === 'sign-board') {
        scene += '<rect x="148" y="84" width="44" height="32" rx="4" fill="#fef3c7" stroke="#92400e" stroke-width="2"/><line x1="170" y1="116" x2="170" y2="162" stroke="#475569" stroke-width="4"/>';
      } else if (c.id === 'fence-rope') {
        scene += '<line x1="36" y1="126" x2="184" y2="126" stroke="#dc2626" stroke-width="3" stroke-dasharray="8 6"/><line x1="36" y1="120" x2="36" y2="162" stroke="#475569" stroke-width="4"/><line x1="184" y1="120" x2="184" y2="162" stroke="#475569" stroke-width="4"/>';
      } else if (c.id === 'rake-soil') {
        scene += '<line x1="60" y1="118" x2="160" y2="118" stroke="#334155" stroke-width="4"/><line x1="80" y1="118" x2="74" y2="156" stroke="#334155" stroke-width="3"/><line x1="110" y1="118" x2="104" y2="156" stroke="#334155" stroke-width="3"/><line x1="140" y1="118" x2="134" y2="156" stroke="#334155" stroke-width="3"/>';
      } else if (c.id === 'dig-drop') {
        scene += '<path d="M 76 112 L 138 112 L 126 144 L 88 144 Z" fill="#94a3b8" stroke="#334155" stroke-width="2.5"/><circle cx="102" cy="154" r="5" fill="#92400e"/><circle cx="116" cy="156" r="5" fill="#92400e"/>';
      } else {
        scene += '<rect x="82" y="128" width="60" height="22" rx="4" fill="#64748b" stroke="#334155" stroke-width="2"/><line x1="112" y1="86" x2="112" y2="128" stroke="#dc2626" stroke-width="4"/><polygon points="112,130 104,116 120,116" fill="#dc2626"/>';
      }
      const isDense = shown && c.answer === 0;
      scene += grainsSvg(28, 162, 164, 58, isDense);
      scene += '<rect x="210" y="34" width="174" height="72" rx="10" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>';
      scene += tx(297, 60, 'Lớp đất', 'Soil layer', { bold: true, fill: '#1e293b' });
      if (shown) {
        const letter = 'ABC'[c.answer];
        const col = ['#15803d', '#ea580c', '#475569'][c.answer];
        scene += '<g class="found"><rect x="210" y="132" width="174" height="74" rx="10" fill="#fef3c7" stroke="' + col + '" stroke-width="2.5"/>';
        scene += '<text x="297" y="177" text-anchor="middle" font-size="26" font-weight="700" fill="' + col + '">' + letter + '</text></g>';
      } else {
        scene += '<rect x="210" y="132" width="174" height="74" rx="10" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>';
        scene += tx(297, 158, 'Ra sao: ?', 'Result: ?', { bold: true, fill: '#334155' });
      }
    }
    return KL.svg.card(scene, 250);
  }

  function mount(host, ctx) {
    const h = KL.ui.h;
    let gi = 0, ci = 0;
    const won = [{}, {}];
    const lock = [{}, {}];
    const shown = [{}, {}];
    let msg = bi('Chọn một câu rồi đoán trước khi xem kết quả.', 'Pick a case and guess before seeing the result.');

    const modeBtns = GAMES.map((g, i) =>
      h('button', { 'data-value': String(i), onclick: () => { gi = i; ci = 0; msg = GAMES[gi].cases[ci].prompt; render(); } }, KL.ui.bi(g.name))
    );
    const caseBtns = [0, 1, 2, 3, 4, 5].map((i) =>
      h('button', {
        'data-value': String(i),
        onclick: () => {
          ci = i;
          const id = GAMES[gi].cases[ci].id;
          if (lock[gi][id]) {
            msg = bi('Câu này đã hiện kết quả ở lượt trước; con đoán câu khác để mở lại nhé.', 'This case already showed its result; guess another case to unlock it.');
          } else {
            msg = GAMES[gi].cases[ci].prompt;
          }
          render();
        }
      }, '')
    );
    const pickBtns = [0, 1, 2].map((i) =>
      h('button', { 'data-value': String(i), onclick: () => onPick(i) }, '')
    );

    const pic = h('div', { 'data-role': 'picture' });
    const msgEl = h('div.wk-msg', { 'data-role': 'msg' });

    const modeRow = h('div.wk-seg', { 'data-role': 'mode' }, modeBtns);
    const caseRow = h('div.wk-seg', { 'data-role': 'case' }, caseBtns);
    const pickRow = h('div.wk-seg', { 'data-role': 'pick' }, pickBtns);

    host.appendChild(modeRow);
    host.appendChild(caseRow);
    host.appendChild(pic);
    host.appendChild(pickRow);
    host.appendChild(msgEl);

    function onPick(p) {
      const g = GAMES[gi];
      const c = g.cases[ci];
      const id = c.id;
      if (lock[gi][id]) {
        msg = bi('Câu này đã hiện kết quả ở lượt trước rồi; con chuyển sang câu khác trước nhé.', 'This case already showed its result earlier; try another case first.');
        render();
        return;
      }
      if (won[gi][id]) {
        shown[gi][id] = true;
        msg = c.why;
        render();
        return;
      }
      const hadLocked = Object.keys(lock[gi]).filter((k) => lock[gi][k] && k !== id);
      shown[gi][id] = true;
      if (p === c.answer) {
        won[gi][id] = true;
        hadLocked.forEach((k) => { lock[gi][k] = false; shown[gi][k] = false; });
        const count = Object.keys(won[gi]).filter((k) => won[gi][k]).length;
        if (count >= NEED) ctx.done(g.task);
        msg = hadLocked.length
          ? bi('Khớp rồi! ' + c.why.vi + ' Câu khoá trước đã mở lại.', 'Spot on! ' + c.why.en + ' Earlier locked cases are unlocked.')
          : c.why;
      } else {
        lock[gi][id] = true;
        const allTried = g.cases.every((x) => won[gi][x.id] || lock[gi][x.id]);
        if (allTried) {
          g.cases.forEach((x) => { if (!won[gi][x.id]) { lock[gi][x.id] = false; shown[gi][x.id] = false; } });
          msg = bi(c.why.vi + ' Hết vòng mà chưa đủ 4 câu trúng: các câu chưa trúng đã mở lại, con bấm thử lại nhé.', c.why.en + ' Round finished under 4 right: missed cases are unlocked, tap to try again.');
        } else {
          msg = bi('Chưa khớp ở lần đầu. ' + c.why.vi, 'Not on the first try. ' + c.why.en);
        }
      }
      render();
    }

    function render() {
      const g = GAMES[gi];
      const c = g.cases[ci];
      modeBtns.forEach((b, i) => {
        b.setAttribute('data-on', i === gi ? '1' : '0');
      });
      caseBtns.forEach((b, i) => {
        const x = g.cases[i];
        KL.ui.clear(b);
        b.appendChild(KL.ui.bi(x.label));
        b.setAttribute('data-on', i === ci ? '1' : '0');
        b.setAttribute('data-mark', won[gi][x.id] ? 'ok' : (lock[gi][x.id] ? 'lock' : ''));
      });
      pickBtns.forEach((b, i) => {
        KL.ui.clear(b);
        b.appendChild(KL.ui.bi(g.opts[i]));
      });
      pic.innerHTML = draw(gi, ci, !!shown[gi][c.id]);
      KL.ui.clear(msgEl);
      msgEl.appendChild(KL.ui.bi(msg));
    }

    msg = GAMES[0].cases[0].prompt;
    render();
  }

  mount.model = { GAMES, NEED, draw };
  KL.registerWidget('p8-road-roller/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
