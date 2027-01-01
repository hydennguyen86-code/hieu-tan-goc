/*
 * Widget: c8-aircrete-block/lab — hai trò đoán trước về gạch bê tông khí
 * Số liệu và tình huống trong hai trò đều là giả sử phục vụ học tập.
 */
(function (root) {
  'use strict';
  const KL = root.KL;
  const NEED = 4;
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

  const GAMES = [
    {
      id: 'rise',
      task: 'c8kt-t1',
      name: bi('Hồ phồng thấp hơn hay cao hơn?', 'Does the slurry rise lower or higher?'),
      rule: bi(
        'Mẫu giả sử: khuôn hồ ấm đủ vôi và một phần bột nhôm, đo sau 20 phút. Đổi một chi tiết: hồ phồng thế nào?',
        'Made-up base: warm slurry with enough lime and one share of aluminium powder, measured after 20 min. Change one thing: how high does it rise?'
      ),
      choices: [
        bi('Thấp hơn', 'Lower'),
        bi('Gần như vẫn thế', 'About the same'),
        bi('Cao hơn', 'Higher')
      ],
      cases: [
        {
          id: 'paint',
          label: bi('1. Sơn vỏ khuôn', '1. Paint mould'),
          prompt: bi('Sơn mặt ngoài khuôn thép sang màu khác, còn hồ và bột nhôm giữ y nguyên.', 'Paint the outside of the steel mould another colour while keeping slurry and powder the same.'),
          answer: 1,
          why: bi('Lớp sơn bên ngoài không chạm vô hồ nên lượng khí sinh ra vẫn như cũ.', 'Outside paint never touches the slurry, so the amount of gas stays the same.'),
          tag: bi('Sơn vỏ ngoài', 'Painted side'),
          resTag: bi('Khí như cũ', 'Same gas'),
          level: 110
        },
        {
          id: 'half',
          label: bi('2. Nửa bột nhôm', '2. Half powder'),
          prompt: bi('Chỉ cho nửa phần bột nhôm vào mẻ hồ, còn vôi và độ ấm giữ nguyên.', 'Add only half the share of aluminium powder while lime and warmth stay the same.'),
          answer: 0,
          why: bi('Ít bột nhôm hơn nên phản ứng sinh ít khí hơn, hồ phồng thấp hơn.', 'Less aluminium powder makes less gas, so the slurry rises lower.'),
          tag: bi('Chỉ 1/2 nhôm', 'Only half Al'),
          resTag: bi('Ít khí hơn', 'Less gas'),
          level: 132
        },
        {
          id: 'cold',
          label: bi('3. Nước lạnh ngắt', '3. Ice-cold water'),
          prompt: bi('Trộn hồ bằng nước lạnh ngắt nên phản ứng sinh khí chạy rất chậm.', 'Mix the slurry with ice-cold water so the gas-making reaction runs very slowly.'),
          answer: 0,
          why: bi('Phản ứng chạy chậm hơn nên sau 20 phút mới sinh ít khí, hồ còn thấp.', 'A slower reaction makes less gas in 20 minutes, so the slurry stays lower.'),
          tag: bi('Nước lạnh', 'Cold water'),
          resTag: bi('Khí chậm', 'Slow gas'),
          level: 132
        },
        {
          id: 'more',
          label: bi('4. Thêm bột nhôm', '4. More powder'),
          prompt: bi('Cho thêm chút bột nhôm vào mẻ hồ trong khi vôi Ca(OH)₂ vẫn còn dư.', 'Add a bit more aluminium powder while lime Ca(OH)₂ is still in excess.'),
          answer: 2,
          why: bi('Thêm bột nhôm khi vôi còn dư làm sinh nhiều khí hơn, hồ phồng cao hơn.', 'More aluminium with excess lime produces more gas, so the slurry rises higher.'),
          tag: bi('Thêm nhôm', 'Extra Al'),
          resTag: bi('Nhiều khí', 'More gas'),
          level: 78
        },
        {
          id: 'warm',
          label: bi('5. Giữ hồ ấm hơn', '5. Warmer slurry'),
          prompt: bi('Giữ mẻ hồ ấm hơn mức thường nên phản ứng sinh khí diễn ra mau hơn.', 'Keep the slurry warmer than usual so the gas-making reaction runs faster.'),
          answer: 2,
          why: bi('Phản ứng chạy mau hơn nên trong 20 phút sinh nhiều khí hơn, hồ phồng cao hơn.', 'A faster reaction makes more gas in 20 minutes, lifting the slurry higher.'),
          tag: bi('Hồ ấm hơn', 'Warmer mix'),
          resTag: bi('Khí mau', 'Fast gas'),
          level: 78
        },
        {
          id: 'label',
          label: bi('6. Dán nhãn ngày', '6. Date sticker'),
          prompt: bi('Dán thêm tờ nhãn giấy ghi ngày tháng lên thành ngoài khuôn thép.', 'Stick a paper date label onto the outside wall of the steel mould.'),
          answer: 1,
          why: bi('Tờ nhãn dán ngoài thành không đổi phản ứng bên trong nên khí sinh ra vẫn vậy.', 'A paper label outside does not change the reaction inside, so gas stays the same.'),
          tag: bi('Dán nhãn', 'Sticker'),
          resTag: bi('Khí như cũ', 'Same gas'),
          level: 110
        }
      ]
    },
    {
      id: 'role',
      task: 'c8kt-t2',
      name: bi('Trong phản ứng sinh khí, nó là gì?', 'In the gas-making reaction, what is it?'),
      rule: bi(
        'Xét phương trình 2Al + Ca(OH)₂ + 2H₂O → Ca(AlO₂)₂ + 3H₂. Món trong hình đóng vai gì?',
        'Look at 2Al + Ca(OH)₂ + 2H₂O → Ca(AlO₂)₂ + 3H₂. What role does the item play?'
      ),
      choices: [
        bi('Chất tham gia', 'Reactant'),
        bi('Chất tạo thành', 'Product'),
        bi('Không dự phần', 'Not in reaction')
      ],
      cases: [
        {
          id: 'al',
          label: bi('1. Bột nhôm Al', '1. Al powder'),
          prompt: bi('Nhúm bột nhôm Al màu bạc vừa được khuấy đều vào hồ.', 'The pinch of silvery aluminium powder Al just stirred into the slurry.'),
          answer: 0,
          why: bi('Al đứng ở vế trái phương trình, trực tiếp phản ứng với base và nước.', 'Al stands on the left side of the equation and reacts with base and water.'),
          tag: bi('Bột nhôm Al', 'Al powder'),
          resTag: bi('Tham gia', 'Reactant'),
          kind: 'al'
        },
        {
          id: 'mould',
          label: bi('2. Khuôn thép', '2. Steel mould'),
          prompt: bi('Cái khuôn thép chữ U chỉ dùng để đựng và giữ dáng cho khối hồ.', 'The U-shaped steel mould that only holds and shapes the slurry.'),
          answer: 2,
          why: bi('Khuôn thép chỉ đựng hồ, không có mặt trong phản ứng sinh khí.', 'The steel mould only holds the slurry and does not take part in the reaction.'),
          tag: bi('Khuôn thép', 'Steel mould'),
          resTag: bi('Chỉ đựng hồ', 'Holds mix'),
          kind: 'mould'
        },
        {
          id: 'sand',
          label: bi('3. Hạt cát mịn', '3. Fine sand'),
          prompt: bi('Các hạt cát mịn trong hồ tạo khung rắn cho viên gạch.', 'The fine sand grains in the slurry that form the solid body.'),
          answer: 2,
          why: bi('Hạt cát mịn không có trong phương trình sinh khí H₂ của nhôm với vôi.', 'Fine sand grains are not part of the gas-making equation of aluminium with lime.'),
          tag: bi('Hạt cát mịn', 'Fine sand'),
          resTag: bi('Đứng ngoài', 'Not in eq'),
          kind: 'sand'
        },
        {
          id: 'h2',
          label: bi('4. Khí H₂', '4. H₂ gas'),
          prompt: bi('Những bọt khí hydrogen H₂ nhỏ li ti mới nổi lên khắp khối hồ.', 'Tiny hydrogen gas H₂ bubbles freshly forming throughout the slurry.'),
          answer: 1,
          why: bi('H₂ đứng ở vế phải phương trình, là chất khí mới tạo thành làm hồ phồng.', 'H₂ stands on the right side as the newly formed gas that puffs up the slurry.'),
          tag: bi('Bọt khí H₂', 'H₂ bubbles'),
          resTag: bi('Tạo thành', 'Product'),
          kind: 'h2'
        },
        {
          id: 'salt',
          label: bi('5. Ca(AlO₂)₂', '5. Ca(AlO₂)₂'),
          prompt: bi('Chất Ca(AlO₂)₂ mới xuất hiện và nằm lại trong khối hồ sau phản ứng.', 'The substance Ca(AlO₂)₂ newly formed and staying inside the slurry.'),
          answer: 1,
          why: bi('Ca(AlO₂)₂ nằm ở vế phải phương trình, là chất tạo thành cùng với H₂.', 'Ca(AlO₂)₂ sits on the right side of the equation as a product alongside H₂.'),
          tag: bi('Ca(AlO₂)₂', 'Ca(AlO₂)₂ salt'),
          resTag: bi('Tạo thành', 'Product'),
          kind: 'salt'
        },
        {
          id: 'lime',
          label: bi('6. Vôi Ca(OH)₂', '6. Lime Ca(OH)₂'),
          prompt: bi('Chất base Ca(OH)₂ có sẵn từ vôi trộn trong hồ ướt.', 'The base Ca(OH)₂ coming from lime mixed into the wet slurry.'),
          answer: 0,
          why: bi('Ca(OH)₂ đứng ở vế trái phương trình, là chất tham gia cùng nhôm và nước.', 'Ca(OH)₂ stands on the left side as a reactant with aluminium and water.'),
          tag: bi('Vôi Ca(OH)₂', 'Lime Ca(OH)₂'),
          resTag: bi('Tham gia', 'Reactant'),
          kind: 'lime'
        }
      ]
    }
  ];

  function drawRise(c, shown) {
    const baseY = 110;
    const hNow = shown ? c.level : 110;
    const wall = c.id === 'paint' ? '#2563eb' : '#475569';
    const bubbles = shown
      ? (c.answer === 2
        ? '<circle cx="62" cy="112" r="5" fill="none" stroke="#2563eb" stroke-width="2"/><circle cx="96" cy="98" r="5" fill="none" stroke="#2563eb" stroke-width="2"/><circle cx="130" cy="116" r="5" fill="none" stroke="#2563eb" stroke-width="2"/><circle cx="80" cy="136" r="5" fill="none" stroke="#2563eb" stroke-width="2"/><circle cx="116" cy="144" r="5" fill="none" stroke="#2563eb" stroke-width="2"/>'
        : c.answer === 0
          ? '<circle cx="86" cy="148" r="4" fill="none" stroke="#2563eb" stroke-width="2"/><circle cx="116" cy="154" r="4" fill="none" stroke="#2563eb" stroke-width="2"/>'
          : '<circle cx="72" cy="128" r="5" fill="none" stroke="#2563eb" stroke-width="2"/><circle cx="104" cy="142" r="5" fill="none" stroke="#2563eb" stroke-width="2"/><circle cx="130" cy="126" r="5" fill="none" stroke="#2563eb" stroke-width="2"/>')
      : '';
    const extra = c.id === 'half'
      ? '<rect x="92" y="42" width="12" height="12" fill="#cbd5e1" stroke="#334155" stroke-width="2"/>'
      : c.id === 'more'
        ? '<rect x="74" y="42" width="12" height="12" fill="#cbd5e1" stroke="#334155" stroke-width="2"/><rect x="96" y="42" width="12" height="12" fill="#cbd5e1" stroke="#334155" stroke-width="2"/><rect x="118" y="42" width="12" height="12" fill="#cbd5e1" stroke="#334155" stroke-width="2"/>'
        : c.id === 'cold'
          ? '<rect x="44" y="168" width="112" height="14" rx="4" fill="#bfdbfe" stroke="#2563eb" stroke-width="1.5"/>'
          : c.id === 'warm'
            ? '<rect x="44" y="168" width="112" height="14" rx="4" fill="#fed7aa" stroke="#ea580c" stroke-width="1.5"/>'
            : c.id === 'label'
              ? '<rect x="156" y="112" width="22" height="28" rx="3" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>'
              : '';
    const inner =
      '<path d="M 40 66 L 40 166 L 160 166 L 160 66" fill="none" stroke="' + wall + '" stroke-width="5"/>' +
      '<rect x="44" y="' + hNow + '" width="112" height="' + (164 - hNow) + '" fill="#cbd5e1"/>' +
      '<line x1="34" y1="' + baseY + '" x2="166" y2="' + baseY + '" stroke="#64748b" stroke-width="2" stroke-dasharray="5 5"/>' +
      bubbles + extra +
      '<rect x="200" y="34" width="184" height="62" rx="10" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>' +
      tx(292, 58, c.tag.vi, c.tag.en, { bold: true, fill: '#1e293b' }) +
      (shown
        ? '<rect class="found" x="200" y="114" width="184" height="62" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>' +
          tx(292, 138, c.resTag.vi, c.resTag.en, { bold: true, fill: '#1d4ed8' })
        : '<rect x="200" y="114" width="184" height="62" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>' +
          tx(292, 138, 'Phồng: ?', 'Rise: ?', { bold: true, fill: '#475569' }));
    return KL.svg.card(inner, 208);
  }

  function drawRole(c, shown) {
    let art = '';
    if (c.kind === 'al') {
      art = '<rect x="58" y="84" width="22" height="22" fill="#cbd5e1" stroke="#334155" stroke-width="2.5"/>' +
        '<rect x="94" y="112" width="22" height="22" fill="#cbd5e1" stroke="#334155" stroke-width="2.5"/>' +
        '<rect x="128" y="84" width="22" height="22" fill="#cbd5e1" stroke="#334155" stroke-width="2.5"/>';
    } else if (c.kind === 'mould') {
      art = '<path d="M 48 64 L 48 158 L 158 158 L 158 64" fill="none" stroke="#475569" stroke-width="6"/>';
    } else if (c.kind === 'sand') {
      art = '<circle cx="68" cy="112" r="10" fill="#d6c09e" stroke="#92400e" stroke-width="2"/>' +
        '<circle cx="104" cy="96" r="10" fill="#d6c09e" stroke="#92400e" stroke-width="2"/>' +
        '<circle cx="136" cy="124" r="10" fill="#d6c09e" stroke="#92400e" stroke-width="2"/>' +
        '<circle cx="96" cy="136" r="10" fill="#d6c09e" stroke="#92400e" stroke-width="2"/>';
    } else if (c.kind === 'h2') {
      art = '<circle cx="72" cy="100" r="14" fill="none" stroke="#2563eb" stroke-width="3"/>' +
        '<circle cx="116" cy="86" r="12" fill="none" stroke="#2563eb" stroke-width="3"/>' +
        '<circle cx="132" cy="130" r="14" fill="none" stroke="#2563eb" stroke-width="3"/>' +
        '<circle cx="82" cy="140" r="10" fill="none" stroke="#2563eb" stroke-width="3"/>';
    } else if (c.kind === 'salt') {
      art = '<rect x="52" y="76" width="102" height="72" rx="10" fill="#e2e8f0" stroke="#475569" stroke-width="2.5"/>' +
        '<circle cx="84" cy="112" r="8" fill="#64748b"/><circle cx="122" cy="112" r="8" fill="#64748b"/>';
    } else {
      art = '<rect x="52" y="76" width="102" height="72" rx="10" fill="#f1f5f9" stroke="#475569" stroke-width="2.5"/>' +
        '<rect x="64" y="102" width="78" height="36" rx="6" fill="#bfdbfe" stroke="#2563eb" stroke-width="2"/>';
    }
    const inner =
      art +
      '<rect x="196" y="34" width="188" height="62" rx="10" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>' +
      tx(290, 58, c.tag.vi, c.tag.en, { bold: true, fill: '#1e293b' }) +
      (shown
        ? '<rect class="found" x="196" y="114" width="188" height="62" rx="10" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>' +
          tx(290, 138, c.resTag.vi, c.resTag.en, { bold: true, fill: '#166534' })
        : '<rect x="196" y="114" width="188" height="62" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>' +
          tx(290, 138, 'Vai trò: ?', 'Role: ?', { bold: true, fill: '#475569' }));
    return KL.svg.card(inner, 208);
  }

  function draw(gi, ci, shown) {
    const c = GAMES[gi].cases[ci];
    return gi === 0 ? drawRise(c, shown) : drawRole(c, shown);
  }

  function mount(el, ctx) {
    const h = KL.ui.h;
    let gi = 0, ci = 0;
    const right = GAMES.map(() => ({}));
    const lock = GAMES.map(() => ({}));
    const tried = GAMES.map(() => ({}));
    const shown = GAMES.map(() => ({}));
    let note = null;

    const modeSeg = h('div.wk-seg', { 'data-role': 'mode' });
    const ruleEl = h('p.wk-rule');
    const caseSeg = h('div.wk-seg', { 'data-role': 'case' });
    const pic = h('div', { 'data-role': 'picture' });
    const promptEl = h('p.wk-prompt');
    const pickSeg = h('div.wk-seg', { 'data-role': 'pick' });
    const msgEl = h('p.wk-msg', { 'data-role': 'msg' });

    const modeBtns = GAMES.map((g, i) => {
      const b = h('button', { type: 'button', 'data-value': String(i), onclick: () => { gi = i; ci = 0; note = null; render(); } }, KL.ui.bi(g.name));
      modeSeg.appendChild(b);
      return b;
    });

    const caseBtns = [0, 1, 2, 3, 4, 5].map((i) => {
      const b = h('button', { type: 'button', 'data-value': String(i), onclick: () => { ci = i; note = null; render(); } });
      caseSeg.appendChild(b);
      return b;
    });

    const pickBtns = [0, 1, 2].map((i) => {
      const b = h('button', { type: 'button', 'data-value': String(i), onclick: () => onPick(i) });
      pickSeg.appendChild(b);
      return b;
    });

    function onPick(p) {
      const g = GAMES[gi];
      const c = g.cases[ci];
      const id = c.id;
      if (right[gi][id]) {
        note = bi('Câu này con đã đoán đúng rồi. ' + c.why.vi, 'You already got this one right. ' + c.why.en);
        render();
        return;
      }
      if (lock[gi][id]) {
        note = bi('Câu này đã hiện kết quả. Con đoán đúng một câu khác để mở lại nhé. ' + c.why.vi, 'The result is already shown. Get another case right to unlock it. ' + c.why.en);
        render();
        return;
      }
      tried[gi][id] = true;
      shown[gi][id] = true;
      if (p === c.answer) {
        right[gi][id] = true;
        const hadLocked = Object.keys(lock[gi]).length > 0;
        Object.keys(lock[gi]).forEach((k) => { delete lock[gi][k]; delete shown[gi][k]; });
        const count = Object.keys(right[gi]).length;
        if (count >= NEED) ctx.done(g.task);
        note = hadLocked
          ? bi('Khớp rồi! ' + c.why.vi + ' Các câu khoá trước đó đã mở lại (' + count + '/' + NEED + ').', 'Spot on! ' + c.why.en + ' Earlier locked cases are unlocked (' + count + '/' + NEED + ').')
          : bi('Khớp rồi! ' + c.why.vi + ' (' + count + '/' + NEED + ').', 'Spot on! ' + c.why.en + ' (' + count + '/' + NEED + ').');
      } else {
        lock[gi][id] = true;
        const allTried = g.cases.every((x) => tried[gi][x.id]);
        const count = Object.keys(right[gi]).length;
        if (allTried && count < NEED) {
          g.cases.forEach((x) => {
            if (!right[gi][x.id]) {
              delete lock[gi][x.id];
              delete tried[gi][x.id];
              delete shown[gi][x.id];
            }
          });
          shown[gi][id] = true;
          note = bi('Chưa khớp: ' + c.why.vi + ' Các câu chưa đúng đã mở lại, con bấm thử tiếp nhé.', 'Not yet: ' + c.why.en + ' Unfinished cases are unlocked, tap another to try again.');
        } else {
          note = bi('Chưa khớp: ' + c.why.vi + ' Câu này tạm khoá, con đoán đúng một câu khác để mở lại.', 'Not yet: ' + c.why.en + ' This case is locked until you get another right.');
        }
      }
      render();
    }

    function render() {
      const g = GAMES[gi];
      const c = g.cases[ci];
      modeBtns.forEach((b, i) => b.setAttribute('aria-pressed', String(i === gi)));
      KL.ui.clear(ruleEl);
      ruleEl.appendChild(KL.ui.bi(g.rule));
      caseBtns.forEach((b, i) => {
        const item = g.cases[i];
        KL.ui.clear(b);
        b.appendChild(KL.ui.bi(item.label));
        b.setAttribute('aria-pressed', String(i === ci));
        if (right[gi][item.id]) b.setAttribute('data-mark', 'ok');
        else if (lock[gi][item.id]) b.setAttribute('data-mark', 'lock');
        else b.setAttribute('data-mark', '');
      });
      pic.innerHTML = draw(gi, ci, !!shown[gi][c.id]);
      KL.ui.clear(promptEl);
      promptEl.appendChild(KL.ui.bi(c.prompt));
      pickBtns.forEach((b, i) => {
        KL.ui.clear(b);
        b.appendChild(KL.ui.bi(g.choices[i]));
      });
      KL.ui.clear(msgEl);
      if (note) msgEl.appendChild(KL.ui.bi(note));
    }

    el.appendChild(modeSeg);
    el.appendChild(ruleEl);
    el.appendChild(caseSeg);
    el.appendChild(pic);
    el.appendChild(promptEl);
    el.appendChild(pickSeg);
    el.appendChild(msgEl);
    render();
  }

  mount.model = { GAMES, NEED, draw };
  KL.registerWidget('c8-aircrete-block/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
