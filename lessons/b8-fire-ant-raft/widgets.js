/* b8-fire-ant-raft/lab — two predict-before-reveal games (6 cases x 3 picks each, need 4) */
(function (root) {
  'use strict';
  const KL = root.KL;
  const { t, esc } = KL.svg;
  const attrs = (o) => o ? Object.keys(o).map((k) => ' ' + k + '="' + esc(o[k]) + '"').join('') : '';
  const rect = (x, y, w, h, o) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' + attrs(o) + '/>';
  const line = (x1, y1, x2, y2, o) => '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"' + attrs(o) + '/>';
  const circle = (cx, cy, r, o) => '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '"' + attrs(o) + '/>';
  const ellipse = (cx, cy, rx, ry, o) => '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '"' + attrs(o) + '/>';
  const path = (d, o) => '<path d="' + d + '"' + attrs(o) + '/>';
  const lab = (x, y, vi, en, fill, size) => t(x, y, vi, en, { size: Math.max(22, size || 22), weight: 700, fill: fill || '#0f172a', anchor: 'middle' });
  const q = (vi, en) => ({ vi, en });
  const NEED = 4;

  function drawAnt(cx, cy, scale) {
    const s = scale || 1;
    let out = '';
    out += ellipse(cx - 8 * s, cy, 4 * s, 3 * s, { fill: '#9a3412' });
    out += ellipse(cx, cy, 3.5 * s, 2.5 * s, { fill: '#b45309' });
    out += ellipse(cx + 8 * s, cy, 5 * s, 3.5 * s, { fill: '#9a3412' });
    out += line(cx - 3 * s, cy - 2 * s, cx - 7 * s, cy - 7 * s, { stroke: '#7c2d12', 'stroke-width': 1.2 * s });
    out += line(cx, cy - 2 * s, cx, cy - 8 * s, { stroke: '#7c2d12', 'stroke-width': 1.2 * s });
    out += line(cx + 3 * s, cy - 2 * s, cx + 7 * s, cy - 7 * s, { stroke: '#7c2d12', 'stroke-width': 1.2 * s });
    out += line(cx - 3 * s, cy + 2 * s, cx - 7 * s, cy + 7 * s, { stroke: '#7c2d12', 'stroke-width': 1.2 * s });
    out += line(cx, cy + 2 * s, cx, cy + 8 * s, { stroke: '#7c2d12', 'stroke-width': 1.2 * s });
    out += line(cx + 3 * s, cy + 2 * s, cx + 7 * s, cy + 7 * s, { stroke: '#7c2d12', 'stroke-width': 1.2 * s });
    return out;
  }

  function raftPot(cx, cy, potStroke, raftRx, raftRy, extra) {
    let out = '';
    out += rect(cx - 56, cy - 42, 112, 84, { rx: 12, fill: '#bae6fd', stroke: potStroke, 'stroke-width': 2.4 });
    out += ellipse(cx, cy, raftRx, raftRy, { fill: '#9a3412', stroke: '#7c2d12', 'stroke-width': 1.6 });
    out += ellipse(cx - 6, cy - 2, Math.max(6, raftRx * 0.55), Math.max(4, raftRy * 0.5), { fill: '#b45309', opacity: 0.7 });
    if (extra === 'branch') {
      out += line(cx + 12, cy - 6, cx + 52, cy - 34, { stroke: '#78350f', 'stroke-width': 4 });
      out += drawAnt(cx + 34, cy - 22, 0.55);
      out += drawAnt(cx + 44, cy - 29, 0.55);
    } else if (extra === 'add') {
      out += drawAnt(cx - 34, cy - 26, 0.6);
      out += drawAnt(cx + 32, cy - 26, 0.6);
    } else if (extra === 'ruler') {
      out += rect(cx - 40, cy + 22, 80, 10, { rx: 2, fill: '#fef3c7', stroke: '#92400e', 'stroke-width': 1.2 });
    }
    return out;
  }

  const D = {
    g1(c, revealed) {
      let body = '';
      body += rect(0, 0, 400, 248, { rx: 14, fill: '#f8fafc' });
      body += lab(100, 22, 'Chậu mẫu', 'Sample', '#334155', 22);
      body += lab(300, 22, 'Chậu thử', 'Test', '#334155', 22);
      body += line(200, 18, 200, 174, { stroke: '#cbd5e1', 'stroke-width': 2 });

      body += raftPot(100, 114, '#dc2626', 28, 16, '');
      body += lab(100, 202, 'Rộng 40 cm²', 'Area 40 cm²', '#0f172a', 22);

      const strokeCol = c.kind === 'color' ? '#2563eb' : '#dc2626';
      const rx = revealed ? (c.area > 45 ? 40 : (c.area < 30 ? 18 : 28)) : 28;
      const ry = revealed ? (c.area > 45 ? 22 : (c.area < 30 ? 11 : 16)) : 16;
      const extra = c.kind === 'branch' ? 'branch' : (c.kind === 'add' ? 'add' : (c.kind === 'ruler' ? 'ruler' : ''));
      body += raftPot(300, 114, strokeCol, rx, ry, extra);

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
      if (c.scene === 'silver') {
        body += rect(92, 26, 216, 116, { rx: 10, fill: '#bae6fd', stroke: '#0284c7', 'stroke-width': 2 });
        body += ellipse(200, 84, 58, 28, { fill: '#e0f2fe', stroke: '#38bdf8', 'stroke-width': 2.5 });
        body += drawAnt(180, 84, 1.1);
        body += drawAnt(220, 84, 1.1);
        body += circle(154, 72, 5, { fill: '#ffffff', stroke: '#0284c7', 'stroke-width': 1.4 });
        body += circle(246, 94, 5, { fill: '#ffffff', stroke: '#0284c7', 'stroke-width': 1.4 });
      } else if (c.scene === 'hooks') {
        body += rect(84, 26, 232, 116, { rx: 10, fill: '#ffffff', stroke: '#475569', 'stroke-width': 1.8 });
        body += drawAnt(148, 84, 1.3);
        body += drawAnt(252, 84, 1.3);
        body += path('M 176 84 C 190 74, 210 94, 224 84', { fill: 'none', stroke: '#7c2d12', 'stroke-width': 3 });
      } else if (c.scene === 'flat') {
        body += rect(84, 26, 232, 116, { rx: 10, fill: '#bae6fd', stroke: '#0284c7', 'stroke-width': 2 });
        body += rect(108, 78, 184, 16, { rx: 8, fill: '#9a3412', stroke: '#7c2d12', 'stroke-width': 1.8 });
        body += drawAnt(140, 74, 0.8);
        body += drawAnt(200, 74, 0.8);
        body += drawAnt(260, 74, 0.8);
      } else if (c.scene === 'eggs') {
        body += rect(92, 26, 216, 116, { rx: 10, fill: '#bae6fd', stroke: '#0284c7', 'stroke-width': 2 });
        body += ellipse(200, 86, 76, 36, { fill: '#9a3412', stroke: '#7c2d12', 'stroke-width': 1.8 });
        body += ellipse(176, 82, 10, 6, { fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 1.4 });
        body += ellipse(200, 88, 11, 6, { fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 1.4 });
        body += ellipse(224, 82, 10, 6, { fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 1.4 });
      } else if (c.scene === 'mound') {
        body += rect(76, 26, 248, 116, { rx: 10, fill: '#f0fdf4', stroke: '#475569', 'stroke-width': 1.8 });
        body += path('M 116 128 Q 200 42 284 128 Z', { fill: '#d6b48e', stroke: '#92400e', 'stroke-width': 2 });
        body += line(88, 128, 312, 128, { stroke: '#78350f', 'stroke-width': 2 });
      } else {
        body += rect(92, 26, 216, 116, { rx: 10, fill: '#bae6fd', stroke: '#0284c7', 'stroke-width': 2 });
        body += ellipse(200, 86, 78, 38, { fill: '#9a3412', stroke: '#7c2d12', 'stroke-width': 1.8 });
        body += ellipse(200, 86, 20, 12, { fill: '#f59e0b', stroke: '#78350f', 'stroke-width': 1.8 });
        body += drawAnt(146, 86, 0.85);
        body += drawAnt(254, 86, 0.85);
      }

      if (revealed) {
        body += '<g class="found">' + lab(200, 198, c.badge.vi, c.badge.en, '#92400e', 22) + '</g>';
      } else {
        body += lab(200, 198, c.label.vi, c.label.en, '#1d4ed8', 22);
      }
      return body;
    }
  };

  const GAMES = [
    {
      id: 'g1',
      task: 'b8kl-t1',
      name: q('Bè rộng hơn hay nhỏ hơn?', 'Bigger or smaller raft?'),
      picks: [
        q('Rộng hơn 40\u00A0cm²', 'Larger than 40\u00A0cm²'),
        q('Gần như vẫn thế', 'About the same'),
        q('Nhỏ hơn 40\u00A0cm²', 'Smaller than 40\u00A0cm²')
      ],
      cases: [
        {
          kind: 'few', area: 15, answer: 2,
          label: q('Chỉ 1\u00A0000 con', 'Only 1\u00A0000 ants'),
          tag: q('1\u00A0000 con', '1\u00A0000 ants'),
          res: q('Rộng ~15 cm²', 'Area ~15 cm²'),
          ask: q('Giả sử chỉ thả 1\u00A0000 con kiến cùng tổ thay vì 3\u00A0000 con vào chậu nước sạch; bè rộng ra sao?', 'Suppose only 1\u00A0000 ants from the same colony enter clean water instead of 3\u00A0000; how wide is the raft?'),
          why: q('Giả sử rộng khoảng 15\u00A0cm²: ít kiến hơn nên tấm bè hẹp hơn.', 'Assumed ~15\u00A0cm²: fewer ants form a smaller raft.')
        },
        {
          kind: 'many', area: 78, answer: 0,
          label: q('Thả 6\u00A0000 con', 'Drop 6\u00A0000 ants'),
          tag: q('6\u00A0000 con', '6\u00A0000 ants'),
          res: q('Rộng ~78 cm²', 'Area ~78 cm²'),
          ask: q('Giả sử thả 6\u00A0000 con kiến cùng tổ thay vì 3\u00A0000 con vào chậu nước sạch; bè rộng ra sao?', 'Suppose 6\u00A0000 ants from the same colony enter clean water instead of 3\u00A0000; how wide is the raft?'),
          why: q('Giả sử rộng khoảng 78\u00A0cm²: số kiến gấp đôi nên bè trải rộng hơn.', 'Assumed ~78\u00A0cm²: twice as many ants spread into a wider raft.')
        },
        {
          kind: 'add', area: 58, answer: 0,
          label: q('Thêm 1\u00A0500 con', 'Add 1\u00A0500 ants'),
          tag: q('+1\u00A0500 con', '+1\u00A0500 ants'),
          res: q('Rộng ~58 cm²', 'Area ~58 cm²'),
          ask: q('Giả sử thả thêm 1\u00A0500 con cùng tổ vào bè 3\u00A0000 con đang nổi; bè mới rộng ra sao?', 'Suppose 1\u00A0500 more ants from the same colony join the floating 3\u00A0000-ant raft; how wide is it?'),
          why: q('Giả sử rộng khoảng 58\u00A0cm²: tổng số kiến tăng lên nên mặt bè nở rộng thêm.', 'Assumed ~58\u00A0cm²: more total ants expand the raft surface.')
        },
        {
          kind: 'color', area: 40, answer: 1,
          label: q('Chậu màu xanh', 'Blue basin'),
          tag: q('Chậu xanh', 'Blue pot'),
          res: q('Rộng ~40 cm²', 'Area ~40 cm²'),
          ask: q('Giả sử đổi chậu đỏ sang chậu xanh cùng cỡ, cùng 3\u00A0000 con và nước sạch; bè rộng ra sao?', 'Suppose you swap a red basin for a same-size blue one with 3\u00A0000 ants and clean water; how wide is the raft?'),
          why: q('Giả sử vẫn khoảng 40\u00A0cm²: màu của chiếc chậu không làm đổi cỡ bè.', 'Assumed still ~40\u00A0cm²: basin color does not change raft size.')
        },
        {
          kind: 'ruler', area: 40, answer: 1,
          label: q('Đổi người đo', 'Other measurer'),
          tag: q('Người khác', 'Other hand'),
          res: q('Rộng ~40 cm²', 'Area ~40 cm²'),
          ask: q('Giả sử đổi người cầm thước nhưng giữ cùng cách đo trên bè 3\u00A0000 con; số đo diện tích ra sao?', 'Suppose another person holds the ruler using the same method on the 3\u00A0000-ant raft; what happens to its area?'),
          why: q('Giả sử vẫn khoảng 40\u00A0cm²: đổi người đo cùng cách không làm bè to hay nhỏ đi.', 'Assumed still ~40\u00A0cm²: another measurer using the same method does not change the raft.')
        },
        {
          kind: 'branch', area: 20, answer: 2,
          label: q('Nửa đàn lên cây', 'Half onto twig'),
          tag: q('Còn nửa đàn', 'Half left'),
          res: q('Rộng ~20 cm²', 'Area ~20 cm²'),
          ask: q('Giả sử một nửa số kiến đã bò lên nhánh cây chạm vào bè; phần bè còn trên nước rộng ra sao?', 'Suppose half the ants climb onto a twig touching the raft; how wide is the remaining raft on water?'),
          why: q('Giả sử còn khoảng 20\u00A0cm²: bớt nửa số kiến trên nước nên tấm bè thu nhỏ lại.', 'Assumed ~20\u00A0cm²: half as many ants on water leave a smaller raft.')
        }
      ]
    },
    {
      id: 'g2',
      task: 'b8kl-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      picks: [q('A', 'A'), q('B', 'B'), q('C', 'C')],
      cases: [
        {
          scene: 'silver', answer: 1,
          label: q('Ánh bạc dưới nước', 'Silvery sheen'),
          badge: q('B · Có lớp khí', 'B · Air layer'),
          ask: q('Ấn nhẹ bè kiến xuống dưới nước thấy quanh thân kiến óng ánh như bạc. Dấu này nói gì?', 'Pushing an ant raft underwater shows a silvery sheen around the ants. What does this clue show?'),
          opts: [
            q('A: vỏ kiến đổi sang màu bạc khi gặp nước lạnh', 'A: ant shells turn silver in cool water'),
            q('B: có lớp khí mỏng bám quanh thân kiến', 'B: a thin layer of air clings around their bodies'),
            q('C: cát trắng dưới đáy bám kín lên lưng kiến', 'C: white sand from the bottom coats their backs')
          ],
          why: q('B: lớp khí mỏng kẹp giữa vỏ kị nước và nước phản chiếu ánh sáng tạo vẻ óng ánh như bạc.', 'B: the thin air layer trapped against their water-repelling bodies reflects light like silver.')
        },
        {
          scene: 'hooks', answer: 0,
          label: q('Móc nhỏ đầu chân', 'Tiny leg hooks'),
          badge: q('A · Bám chặt nhau', 'A · Grip tightly'),
          ask: q('Soi kính lúp thấy đầu chân kiến lửa có những móc nhỏ. Chi tiết này giúp gì khi kết bè?', 'A magnifier shows tiny hooks at the tips of fire ant legs. How do they help form a raft?'),
          opts: [
            q('A: giúp kiến móc chặt vào chân con bên cạnh', 'A: they hook tightly onto neighboring ants'),
            q('B: giúp kiến quạt nước bơi nhanh về phía bờ', 'B: they paddle water to swim fast to shore'),
            q('C: giúp kiến khoan lỗ nhỏ trên thân gỗ mục', 'C: they drill tiny holes into soft driftwood')
          ],
          why: q('A: các móc nhỏ ở đầu chân giúp kiến liên kết thành tấm bè chắc chắn không tách rời.', 'A: tiny leg hooks let ants link together into a sturdy, tight raft.')
        },
        {
          scene: 'flat', answer: 0,
          label: q('Bè dẹt như bánh', 'Flat pancake raft'),
          badge: q('A · Bò ra mép bè', 'A · Spreads to edge'),
          ask: q('Bè kiến luôn dẹt như bánh tráng chứ không vun cao thành đống tròn. Dấu này nói lên điều gì?', 'An ant raft stays flat like a pancake instead of piling tall. What does this clue show?'),
          opts: [
            q('A: kiến bò ra mép rồi bám lại nên bè nở rộng dần', 'A: ants walk to the edge and grip, widening the raft'),
            q('B: gió thổi mạnh đè dẹp cả đàn xuống mặt nước', 'B: strong wind presses the whole pile completely flat'),
            q('C: kiến không thể trèo lên lưng con khác được', 'C: ants are unable to climb onto another ant back')
          ],
          why: q('A: kiến đi trên mặt bè ra tới mép rồi bám vào cạnh, làm bè trải dẹt và rộng dần.', 'A: ants walk across the top to the edge and latch on, spreading the raft flat.')
        },
        {
          scene: 'eggs', answer: 2,
          label: q('Hạt kem trong bè', 'Cream dots inside'),
          badge: q('C · Trứng, ấu trùng', 'C · Eggs and larvae'),
          ask: q('Nhìn kĩ trong tấm bè thấy nhiều hạt màu kem nhỏ nằm xen giữa đàn kiến. Đó là gì?', 'Looking closely at the raft reveals tiny cream-colored bits tucked inside. What are they?'),
          opts: [
            q('A: hạt cơm nguội kiến góp lại để ăn đường dài', 'A: leftover rice grains packed for the trip'),
            q('B: hạt cát dính sẵn từ bờ ruộng khi nước lên', 'B: sand grains stuck from the muddy bank'),
            q('C: trứng và ấu trùng được kiến thợ mang theo', 'C: eggs and larvae carried by worker ants')
          ],
          why: q('C: kiến thợ tha cả trứng và ấu trùng lên bè để giữ an toàn cho thế hệ non của đàn.', 'C: workers carry eggs and larvae into the raft to keep the young brood safe.')
        },
        {
          scene: 'mound', answer: 2,
          label: q('Gò đất không cửa', 'No-door mound'),
          badge: q('C · Lối ra ở xa', 'C · Far tunnel exits'),
          ask: q('Ổ kiến lửa là gò đất tơi nhưng nhìn mặt trên không thấy lỗ cửa rõ. Vì sao?', 'A fire ant nest is a loose soil mound with no clear top doorway. Why?'),
          opts: [
            q('A: kiến ngủ kín bên trong, không bao giờ ra ngoài', 'A: ants stay sealed inside and never leave'),
            q('B: đàn kiến đã bỏ ổ cũ đi nơi khác từ lâu', 'B: the colony abandoned that old mound long ago'),
            q('C: đường hầm ngầm mở cửa ra ở cách xa gò đất', 'C: underground tunnels open out away from the mound')
          ],
          why: q('C: kiến lửa đào đường hầm ngầm toả ra xa, nên mặt gò đất không cần lỗ cửa lớn.', 'C: fire ants dig underground tunnels opening farther out, so the mound top has no big hole.')
        },
        {
          scene: 'queen', answer: 1,
          label: q('Con bụng to ở giữa', 'Large ant centered'),
          badge: q('B · Kiến chúa được che', 'B · Protected queen'),
          ask: q('Con kiến chúa bụng to thường nằm gọn ở giữa bè thay vì ngoài rìa. Dấu này nói điều gì?', 'The larger-bodied queen sits in the middle of the raft rather than on the rim. What does that show?'),
          opts: [
            q('A: kiến chúa nặng nên tự trượt vào chỗ lõm nhất', 'A: the queen is heavy so she slides into the dent'),
            q('B: giữa bè là nơi được nhiều kiến thợ vây quanh nhất', 'B: the center has the most worker ants shielding her'),
            q('C: kiến chúa không thể bước ra gần mặt nước được', 'C: the queen cannot step near the water surface')
          ],
          why: q('B: kiến chúa nằm giữa bè để được đông đảo kiến thợ che chở an toàn nhất.', 'B: sitting in the center surrounds the queen with the most protective workers.')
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
  KL.registerWidget('b8-fire-ant-raft/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
