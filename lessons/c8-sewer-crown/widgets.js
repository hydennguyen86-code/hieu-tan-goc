(function (root) {
  'use strict';
  const KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  const NEED = 4;

  const GAMES = [
    {
      task: 'c8bc-t1',
      name: { vi: 'Nóc cống mòn chậm hơn hay nhanh hơn?', en: 'Does the roof wear slower or faster?' },
      hint: {
        vi: 'So với ống bê tông trần, nước thải chảy êm ngập nửa ống: thay đổi này làm nóc cống mòn chậm hơn, gần như vẫn thế hay nhanh hơn?',
        en: 'Compared with a bare concrete pipe half-full of calm wastewater, does this change make roof wear slower, much the same or faster?'
      },
      picks: [
        { vi: 'Chậm hơn', en: 'Slower' },
        { vi: 'Gần như vẫn thế', en: 'Much the same' },
        { vi: 'Nhanh hơn', en: 'Faster' }
      ],
      cases: [
        {
          tag: { vi: 'Sơn nắp cống', en: 'Paint the lid' },
          ask: {
            vi: 'Sơn lại chữ số mới trên nắp cống ngoài mặt đường.',
            en: 'Repaint the number on the street-level manhole lid.'
          },
          answer: 1,
          scene: 'lid',
          why: {
            vi: 'Sơn trên mặt đường không đổi lượng khí H₂S hay màng ẩm bên trong ống, nên nóc cống mòn gần như vẫn thế.',
            en: 'Paint on the street lid does not change H₂S gas or the moist film inside the pipe, so roof wear stays much the same.'
          }
        },
        {
          tag: { vi: 'Lót nhựa kín', en: 'Plastic liner' },
          ask: {
            vi: 'Lót một lớp nhựa kín che toàn bộ mặt trong ống bê tông.',
            en: 'Line the entire inside wall of the concrete pipe with plastic.'
          },
          answer: 0,
          scene: 'liner',
          why: {
            vi: 'Lớp nhựa ngăn acid chạm vào lớp bê tông bên dưới, nên nóc cống mòn chậm hơn hẳn.',
            en: 'The plastic barrier keeps acid off the concrete underneath, so the roof wears much more slowly.'
          }
        },
        {
          tag: { vi: 'Sục thêm khí', en: 'Aerate water' },
          ask: {
            vi: 'Sục khí đều để nước thải luôn có đủ oxygen hoà tan.',
            en: 'Aerate the wastewater steadily so dissolved oxygen stays high.'
          },
          answer: 0,
          scene: 'aerate',
          why: {
            vi: 'Có đủ oxygen thì vi khuẩn dưới nước tạo rất ít H₂S, kéo theo ít acid trên nóc cống nên mòn chậm hơn.',
            en: 'With enough oxygen, bacteria in the water make very little H₂S, so less acid forms on the roof and wear slows.'
          }
        },
        {
          tag: { vi: 'Nước ứ nhiều giờ', en: 'Stagnant hours' },
          ask: {
            vi: 'Nước thải chảy rất chậm và ứ lại trong ống nhiều giờ liền.',
            en: 'Wastewater slows to a crawl and sits in the pipe for hours.'
          },
          answer: 2,
          scene: 'stagnant',
          why: {
            vi: 'Nước ứ lâu nhanh cạn oxygen, vi khuẩn sinh nhiều H₂S bay lên nóc thành acid, làm nóc cống mòn nhanh hơn.',
            en: 'Stagnant water soon loses oxygen, bacteria release more H₂S to form roof acid, and the roof wears faster.'
          }
        },
        {
          tag: { vi: 'Mùa nóng nước ấm', en: 'Warm months' },
          ask: {
            vi: 'Vào mùa nóng, nhiệt độ nước thải trong ống tăng lên rõ rệt.',
            en: 'In hot months, the wastewater temperature rises clearly.'
          },
          answer: 2,
          scene: 'warm',
          why: {
            vi: 'Nước ấm làm vi khuẩn hoạt động mạnh hơn và sinh nhiều H₂S hơn, nên acid tạo ra nhiều và nóc cống mòn nhanh hơn.',
            en: 'Warmer water speeds up bacteria and raises H₂S release, creating more roof acid and faster wear.'
          }
        },
        {
          tag: { vi: 'Đổi đèn đường', en: 'New streetlamp' },
          ask: {
            vi: 'Thay bóng đèn chiếu sáng trên cột đèn phía trên vỉa hè.',
            en: 'Replace the bulb in the streetlamp on the sidewalk above.'
          },
          answer: 1,
          scene: 'lamp',
          why: {
            vi: 'Đèn ngoài vỉa hè không làm đổi oxygen, khí H₂S hay màng ẩm dưới lòng cống, nên tốc độ mòn gần như vẫn thế.',
            en: 'A lamp on the sidewalk changes nothing about oxygen, H₂S or moisture underground, so wear stays much the same.'
          }
        }
      ]
    },
    {
      task: 'c8bc-t2',
      name: { vi: 'Nó là acid, base hay muối?', en: 'Is it an acid, base or salt?' },
      hint: {
        vi: 'Xem tên chất và vai trò của nó trong hệ thống cống, rồi phân loại là acid, base hay muối.',
        en: 'Read the substance and its role in the sewer system, then classify it as an acid, base or salt.'
      },
      picks: [
        { vi: 'Acid', en: 'Acid' },
        { vi: 'Base', en: 'Base' },
        { vi: 'Muối', en: 'Salt' }
      ],
      cases: [
        {
          tag: { vi: 'H₂SO₄ ở nóc', en: 'Roof H₂SO₄' },
          ask: {
            vi: 'H₂SO₄ hình thành trong màng ẩm trên nóc cống bê tông.',
            en: 'H₂SO₄ formed inside the moist film on the concrete roof.'
          },
          answer: 0,
          scene: 'h2so4',
          why: {
            vi: 'H₂SO₄ là sulfuric acid mạnh, chính nó phản ứng với chất có tính base trong bê tông.',
            en: 'H₂SO₄ is a strong sulfuric acid; it reacts directly with the basic material in concrete.'
          }
        },
        {
          tag: { vi: 'CaSO₄ trắng bở', en: 'Soft CaSO₄' },
          ask: {
            vi: 'CaSO₄ dạng bột trắng bở rụng xuống từ mảng nóc cống bị mục.',
            en: 'Soft white CaSO₄ crumbling down from a corroded roof patch.'
          },
          answer: 2,
          scene: 'caso4',
          why: {
            vi: 'CaSO₄ là muối calcium sulfate tạo ra sau khi H₂SO₄ phản ứng với Ca(OH)₂ trong bê tông.',
            en: 'CaSO₄ is the salt calcium sulfate, formed when H₂SO₄ reacts with Ca(OH)₂ in concrete.'
          }
        },
        {
          tag: { vi: 'CaCO₃ trong đá', en: 'Stone CaCO₃' },
          ask: {
            vi: 'CaCO₃ có trong hạt đá nghiền dùng để trộn bê tông.',
            en: 'CaCO₃ inside the crushed limestone gravel mixed into concrete.'
          },
          answer: 2,
          scene: 'caco3',
          why: {
            vi: 'CaCO₃ là muối calcium carbonate (không tan trong nước sạch, nhưng vẫn phản ứng với acid mạnh).',
            en: 'CaCO₃ is the salt calcium carbonate (insoluble in plain water, yet reactive with strong acid).'
          }
        },
        {
          tag: { vi: 'Ca(OH)₂ xi măng', en: 'Cement Ca(OH)₂' },
          ask: {
            vi: 'Ca(OH)₂ sinh ra khi xi măng đông cứng, tạo pH cao cho bê tông mới.',
            en: 'Ca(OH)₂ formed as cement hardens, giving fresh concrete a high pH.'
          },
          answer: 1,
          scene: 'caoh2',
          why: {
            vi: 'Ca(OH)₂ là base (calcium hydroxide), giúp bề mặt bê tông mới có pH khoảng 10.',
            en: 'Ca(OH)₂ is a base (calcium hydroxide), giving fresh concrete a surface pH near 10.'
          }
        },
        {
          tag: { vi: 'Mg(OH)₂ xử lí', en: 'Dosed Mg(OH)₂' },
          ask: {
            vi: 'Mg(OH)₂ được kĩ sư châm vào nước thải để giữ pH ổn định.',
            en: 'Mg(OH)₂ dosed into wastewater by engineers to keep pH steady.'
          },
          answer: 1,
          scene: 'mgoh2',
          why: {
            vi: 'Mg(OH)₂ là base (magnesium hydroxide), giúp giảm lượng H₂S thoát lên không khí.',
            en: 'Mg(OH)₂ is a base (magnesium hydroxide) that helps curb H₂S escaping into the air.'
          }
        },
        {
          tag: { vi: 'H₂S tan nước', en: 'Dissolved H₂S' },
          ask: {
            vi: 'Khí H₂S tan một phần trong nước, tạo dung dịch có tính acid rất yếu.',
            en: 'H₂S gas dissolved in water, forming a very weak acidic solution.'
          },
          answer: 0,
          scene: 'h2s',
          why: {
            vi: 'Dung dịch H₂S trong nước là một acid rất yếu; khi lên nóc gặp oxygen mới chuyển thành acid mạnh H₂SO₄.',
            en: 'Dissolved H₂S in water is a very weak acid; only with oxygen on the roof does it turn into strong H₂SO₄.'
          }
        }
      ]
    }
  ];

  function drawPipeBase(extraTop, extraWater) {
    return (
      '<rect width="400" height="280" rx="16" fill="#f1f5f9"/>' +
      '<circle cx="145" cy="146" r="88" fill="#cbd5e1" stroke="#64748b" stroke-width="4"/>' +
      '<circle cx="145" cy="146" r="68" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>' +
      '<path d="M 77 146 A 68 68 0 0 0 213 146 Z" fill="#93c5fd"/>' +
      '<line x1="77" y1="146" x2="213" y2="146" stroke="#3b82f6" stroke-width="2"/>' +
      (extraTop || '') +
      (extraWater || '')
    );
  }

  function draw(gIdx, cIdx, revealed) {
    const g = GAMES[gIdx];
    const c = g.cases[cIdx];
    const ans = c.answer;
    if (gIdx === 0) {
      let top = '';
      let water = '';
      if (c.scene === 'lid') {
        top = '<rect x="108" y="24" width="74" height="14" rx="4" fill="#94a3b8" stroke="#475569" stroke-width="2"/>' +
              '<line x1="126" y1="31" x2="164" y2="31" stroke="#f8fafc" stroke-width="3"/>';
      } else if (c.scene === 'liner') {
        top = '<circle cx="145" cy="146" r="64" fill="none" stroke="#0284c7" stroke-width="6"/>';
      } else if (c.scene === 'aerate') {
        water = '<circle cx="118" cy="182" r="5" fill="#ffffff" stroke="#1d4ed8" stroke-width="2"/>' +
                '<circle cx="145" cy="172" r="6" fill="#ffffff" stroke="#1d4ed8" stroke-width="2"/>' +
                '<circle cx="172" cy="184" r="5" fill="#ffffff" stroke="#1d4ed8" stroke-width="2"/>';
      } else if (c.scene === 'stagnant') {
        water = '<line x1="100" y1="168" x2="190" y2="168" stroke="#475569" stroke-width="3" stroke-dasharray="6 6"/>' +
                '<circle cx="122" cy="126" r="6" fill="none" stroke="#a16207" stroke-width="2.5"/>' +
                '<circle cx="148" cy="116" r="6" fill="none" stroke="#a16207" stroke-width="2.5"/>' +
                '<circle cx="170" cy="128" r="6" fill="none" stroke="#a16207" stroke-width="2.5"/>';
      } else if (c.scene === 'warm') {
        water = '<path d="M 116 178 Q 122 164 128 178" fill="none" stroke="#b91c1c" stroke-width="2.5"/>' +
                '<path d="M 142 178 Q 148 164 154 178" fill="none" stroke="#b91c1c" stroke-width="2.5"/>' +
                '<path d="M 168 178 Q 174 164 180 178" fill="none" stroke="#b91c1c" stroke-width="2.5"/>' +
                '<circle cx="132" cy="122" r="6" fill="none" stroke="#a16207" stroke-width="2.5"/>' +
                '<circle cx="162" cy="118" r="6" fill="none" stroke="#a16207" stroke-width="2.5"/>';
      } else if (c.scene === 'lamp') {
        top = '<line x1="258" y1="224" x2="258" y2="44" stroke="#64748b" stroke-width="4"/>' +
              '<line x1="258" y1="44" x2="226" y2="44" stroke="#64748b" stroke-width="4"/>' +
              '<circle cx="222" cy="52" r="8" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/>';
      }

      let badge = '<rect x="252" y="104" width="132" height="72" rx="12" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2"/>' +
                  '<text x="318" y="149" text-anchor="middle" font-size="26" font-weight="700" fill="#475569">?</text>';
      if (revealed) {
        const bg = ans === 0 ? '#dbeafe' : ans === 1 ? '#e2e8f0' : '#fee2e2';
        const br = ans === 0 ? '#1d4ed8' : ans === 1 ? '#475569' : '#b91c1c';
        const txVi = ans === 0 ? 'Chậm hơn' : ans === 1 ? 'Vẫn thế' : 'Nhanh hơn';
        const txEn = ans === 0 ? 'Slower' : ans === 1 ? 'Same' : 'Faster';
        const roofMark = ans === 2
          ? '<path d="M 106 86 L 122 92 L 138 82 L 154 92 L 170 84 L 184 88" fill="none" stroke="#b91c1c" stroke-width="4"/>' +
            '<circle cx="136" cy="100" r="4" fill="#db2777"/><circle cx="156" cy="100" r="4" fill="#db2777"/>'
          : '<path d="M 106 86 A 64 64 0 0 1 184 86" fill="none" stroke="#bae6fd" stroke-width="4"/>';
        top += roofMark;
        badge = '<g class="found">' +
                '<rect x="248" y="100" width="138" height="80" rx="12" fill="' + bg + '" stroke="' + br + '" stroke-width="2.5"/>' +
                KL.svg.t(317, 134, txVi, txEn, { size: 22, weight: 700, fill: br }) + '</g>';
      }
      return drawPipeBase(top, water) + badge;
    }

    // Game 2: substance card on left + classification box on right
    const formulaMap = {
      h2so4: 'H₂SO₄',
      caso4: 'CaSO₄',
      caco3: 'CaCO₃',
      caoh2: 'Ca(OH)₂',
      mgoh2: 'Mg(OH)₂',
      h2s: 'H₂S (aq)'
    };
    const dotMap = {
      h2so4: '<circle cx="122" cy="186" r="8" fill="#db2777"/><circle cx="148" cy="186" r="8" fill="#db2777"/>',
      caso4: '<rect x="92" y="176" width="84" height="22" rx="6" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>' +
             '<circle cx="110" cy="187" r="2.5" fill="#94a3b8"/><circle cx="134" cy="187" r="2.5" fill="#94a3b8"/><circle cx="158" cy="187" r="2.5" fill="#94a3b8"/>',
      caco3: '<polygon points="104,196 122,174 146,176 164,196" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/>',
      caoh2: '<rect x="96" y="176" width="76" height="22" rx="6" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>',
      mgoh2: '<rect x="96" y="176" width="76" height="22" rx="6" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>',
      h2s: '<circle cx="118" cy="186" r="7" fill="none" stroke="#a16207" stroke-width="2.5"/>' +
           '<circle cx="148" cy="186" r="7" fill="none" stroke="#a16207" stroke-width="2.5"/>'
    };
    let rightBox = '<rect x="246" y="96" width="136" height="88" rx="12" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2"/>' +
                   '<text x="314" y="149" text-anchor="middle" font-size="26" font-weight="700" fill="#475569">?</text>';
    if (revealed) {
      const bg = ans === 0 ? '#fce7f3' : ans === 1 ? '#dbeafe' : '#f1f5f9';
      const br = ans === 0 ? '#be185d' : ans === 1 ? '#1d4ed8' : '#334155';
      const txVi = ans === 0 ? 'Là acid' : ans === 1 ? 'Là base' : 'Là muối';
      const txEn = ans === 0 ? 'Acid' : ans === 1 ? 'Base' : 'Salt';
      rightBox = '<g class="found">' +
                 '<rect x="246" y="96" width="136" height="88" rx="12" fill="' + bg + '" stroke="' + br + '" stroke-width="2.5"/>' +
                 KL.svg.t(314, 130, txVi, txEn, { size: 24, weight: 700, fill: br }) + '</g>';
    }
    const formulaLabel = c.scene === 'h2s'
      ? KL.svg.t(122, 122, 'H₂S (tan)', 'H₂S (aq)', { size: 24, weight: 700, fill: '#0f172a' })
      : '<text x="122" y="138" text-anchor="middle" font-size="26" font-weight="700" fill="#0f172a">' + formulaMap[c.scene] + '</text>';
    return (
      '<rect width="400" height="280" rx="16" fill="#f1f5f9"/>' +
      '<rect x="34" y="76" width="176" height="140" rx="14" fill="#ffffff" stroke="#64748b" stroke-width="2.5"/>' +
      formulaLabel +
      dotMap[c.scene] +
      '<line x1="216" y1="140" x2="240" y2="140" stroke="#64748b" stroke-width="3"/>' +
      rightBox
    );
  }

  function mount(host, ctx) {
    const h = KL.ui.h;
    let gIdx = 0;
    let cIdx = 0;
    const picked = [[], []];
    const lock = [{}, {}];
    const right = [{}, {}];

    const modeBar = h('div.wk-seg', { 'data-role': 'mode' });
    const caseBar = h('div.wk-seg', { 'data-role': 'case' });
    const pickBar = h('div.wk-seg', { 'data-role': 'pick' });
    const hintBox = h('p.wk-note');
    const askBox = h('p.wk-ask');
    const msgBox = h('p.wk-msg');
    const scoreBox = h('p.wk-score');

    const pic = KL.svg.create(400, 280, {
      alt: {
        vi: 'Hình minh hoạ mặt cắt cống bê tông hoặc chất hoá học cần phân loại.',
        en: 'Diagram of a concrete sewer pipe cross-section or substance to classify.'
      }
    });
    pic.setAttribute('data-role', 'picture');

    const modeBtns = GAMES.map((g, i) => {
      const b = h('button.wk-btn', { type: 'button', 'data-value': String(i), onclick: () => { gIdx = i; cIdx = 0; render(); } });
      b.appendChild(KL.ui.bi(g.name));
      modeBar.appendChild(b);
      return b;
    });

    const caseBtns = [0, 1, 2, 3, 4, 5].map((i) => {
      const b = h('button.wk-btn', { type: 'button', 'data-value': String(i), onclick: () => { cIdx = i; render(); } });
      caseBar.appendChild(b);
      return b;
    });

    const pickBtns = [0, 1, 2].map((i) => {
      const b = h('button.wk-btn', { type: 'button', 'data-value': String(i), onclick: () => choose(i) });
      pickBar.appendChild(b);
      return b;
    });

    host.appendChild(modeBar);
    host.appendChild(hintBox);
    host.appendChild(caseBar);
    host.appendChild(askBox);
    host.appendChild(pic);
    host.appendChild(pickBar);
    host.appendChild(msgBox);
    host.appendChild(scoreBox);

    let lastMsg = null;

    function unlockOthers(g, skipId) {
      let reopened = false;
      Object.keys(lock[g]).forEach((k) => {
        if (Number(k) !== skipId && lock[g][k]) {
          delete lock[g][k];
          delete picked[g][k];
          reopened = true;
        }
      });
      return reopened;
    }

    function choose(p) {
      const g = gIdx;
      const id = cIdx;
      const c = GAMES[g].cases[id];
      if (right[g][id]) {
        lastMsg = c.why;
        render();
        return;
      }
      if (lock[g][id]) {
        lastMsg = {
          vi: 'Câu này đã hiện kết quả ở lượt trước rồi. Con chuyển sang câu khác trước, rồi quay lại sau.',
          en: 'This case already showed its result. Try another case first, then come back later.'
        };
        render();
        return;
      }
      picked[g][id] = p;
      const ok = p === c.answer;
      if (ok) {
        right[g][id] = true;
        const reopened = unlockOthers(g, id);
        lastMsg = reopened
          ? {
              vi: c.why.vi + ' Các câu trước đã mở lại để con thử tiếp.',
              en: c.why.en + ' Earlier cases have reopened so you can try again.'
            }
          : c.why;
        if (Object.keys(right[g]).length >= NEED) {
          ctx.done(GAMES[g].task);
        }
      } else {
        lock[g][id] = true;
        const allClosed = GAMES[g].cases.every((_, k) => right[g][k] || lock[g][k]);
        if (allClosed) {
          unlockOthers(g, -1);
          lastMsg = {
            vi: c.why.vi + ' Tất cả các câu chưa đúng đã mở lại, con bấm chọn để thử lại từ đầu.',
            en: c.why.en + ' All missed cases have reopened; click a case to try again.'
          };
        } else {
          lastMsg = c.why;
        }
      }
      render();
    }

    function render() {
      const g = GAMES[gIdx];
      const c = g.cases[cIdx];
      const shown = picked[gIdx][cIdx] !== undefined;

      modeBtns.forEach((b, i) => b.setAttribute('aria-pressed', i === gIdx ? 'true' : 'false'));
      KL.ui.clear(hintBox);
      hintBox.appendChild(KL.ui.bi(g.hint));

      caseBtns.forEach((b, i) => {
        KL.ui.clear(b);
        b.appendChild(KL.ui.bi(g.cases[i].tag));
        b.setAttribute('aria-pressed', i === cIdx ? 'true' : 'false');
        if (right[gIdx][i]) b.setAttribute('data-mark', 'ok');
        else if (lock[gIdx][i]) b.setAttribute('data-mark', 'lock');
        else b.setAttribute('data-mark', '');
      });

      KL.ui.clear(askBox);
      askBox.appendChild(KL.ui.bi(c.ask));

      pic.innerHTML = draw(gIdx, cIdx, shown);

      pickBtns.forEach((b, i) => {
        KL.ui.clear(b);
        b.appendChild(KL.ui.bi(g.picks[i]));
        b.setAttribute('aria-pressed', shown && picked[gIdx][cIdx] === i ? 'true' : 'false');
      });

      KL.ui.clear(msgBox);
      if (lastMsg && (shown || Object.keys(lock[gIdx]).length === 0)) {
        msgBox.appendChild(KL.ui.bi(lastMsg));
      } else if (shown) {
        msgBox.appendChild(KL.ui.bi(c.why));
      }

      const got = Object.keys(right[gIdx]).length;
      KL.ui.clear(scoreBox);
      scoreBox.appendChild(KL.ui.bi({
        vi: 'Đúng ngay lần đầu: ' + got + ' / ' + NEED + ' câu.',
        en: 'Right on first try: ' + got + ' / ' + NEED + ' cases.'
      }));
    }

    render();
  }

  mount.model = { GAMES: GAMES, NEED: NEED, draw: draw };
  KL.registerWidget('c8-sewer-crown/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
