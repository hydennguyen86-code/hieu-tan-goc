(function (root) {
  'use strict';
  const KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  const NEED = 4;

  const GAMES = [
    {
      task: 'b8vv-t1',
      name: { vi: 'Tơ hồng lan chậm hơn hay nhanh hơn?', en: 'Does dodder spread slower or faster?' },
      hint: {
        vi: 'So với ca mẫu giả sử (bụi tơ hồng trên hàng rào cây lá mềm mọc sát nhau, đủ nắng): thay đổi này làm dây lan chậm hơn, gần như vẫn thế hay nhanh hơn?',
        en: 'Compared with a supposed hedge of close soft-leafed plants in full sun, does this change make dodder spread slower, much the same or faster?'
      },
      picks: [
        { vi: 'Chậm hơn', en: 'Slower' },
        { vi: 'Gần như vẫn thế', en: 'Much the same' },
        { vi: 'Nhanh hơn', en: 'Faster' }
      ],
      cases: [
        {
          id: 'gate',
          tag: { vi: 'Sơn cổng sắt', en: 'Paint iron gate' },
          ask: {
            vi: 'Giả sử sơn lại cánh cổng sắt bên cạnh hàng rào sang một màu khác.',
            en: 'Suppose the iron gate beside the hedge is painted a different colour.'
          },
          answer: 1,
          scene: 'gate',
          why: {
            vi: 'Màu cổng sắt không đổi khoảng cách giữa các cây hay ánh nắng, nên dây lan gần như vẫn thế.',
            en: 'Gate colour changes neither plant spacing nor sunlight, so dodder spreads much the same.'
          }
        },
        {
          id: 'space',
          tag: { vi: 'Trồng thưa 2\u00a0m', en: 'Space 2\u00a0m apart' },
          ask: {
            vi: 'Giả sử trồng lại hàng rào thưa ra, cây cách cây 2\u00a0m thay vì mọc sát nhau.',
            en: 'Suppose the hedge is replanted 2\u00a0m apart instead of crowded together.'
          },
          answer: 0,
          scene: 'space',
          why: {
            vi: 'Khoảng trống rộng làm ngọn dây khó vươn sang chạm cây kế bên, nên lan chậm hơn.',
            en: 'Wide gaps make it harder for growing tips to reach the next plant, so spread slows.'
          }
        },
        {
          id: 'shade',
          tag: { vi: 'Trong bóng râm', en: 'Deep shade' },
          ask: {
            vi: 'Giả sử hàng rào nằm dưới bóng râm dày suốt cả ngày.',
            en: 'Suppose the hedge sits in thick shade all day long.'
          },
          answer: 0,
          scene: 'shade',
          why: {
            vi: 'Chỗ râm dày làm dây tơ hồng quấn kém và chậm tìm cành mới, nên lan chậm hơn.',
            en: 'Thick shade weakens coiling and slows reaching new stems, so dodder spreads slower.'
          }
        },
        {
          id: 'weeds',
          tag: { vi: 'Cỏ mềm mọc chen', en: 'Soft weeds grow' },
          ask: {
            vi: 'Giả sử cỏ dại thân mềm mọc chen kín giữa các cây hàng rào.',
            en: 'Suppose soft-stemmed weeds grow thickly between the hedge plants.'
          },
          answer: 2,
          scene: 'weeds',
          why: {
            vi: 'Cỏ mềm làm cầu nối liên tục cho dây bám qua cây kế bên dễ dàng, nên lan nhanh hơn.',
            en: 'Soft weeds form bridges so tips reach neighbouring plants easily, making spread faster.'
          }
        },
        {
          id: 'seeds',
          tag: { vi: 'Ra bông rớt hạt', en: 'Flowers & seeds' },
          ask: {
            vi: 'Giả sử để bụi tơ hồng ra bông, rớt hạt xuống đất rồi coi sang mùa sau.',
            en: 'Suppose the dodder flowers and drops seeds to the ground for next season.'
          },
          answer: 2,
          scene: 'seeds',
          why: {
            vi: 'Thêm nhiều hạt rơi quanh gốc giúp mùa sau có thêm nhiều cây non bám lên hàng rào, nên lan nhanh hơn.',
            en: 'Extra seeds around the hedge produce more seedlings next season, speeding up spread.'
          }
        },
        {
          id: 'sign',
          tag: { vi: 'Treo bảng tên', en: 'Hang street sign' },
          ask: {
            vi: 'Giả sử treo thêm một tấm bảng tên đường lên cọc hàng rào.',
            en: 'Suppose a street-name sign is hung on one of the fence posts.'
          },
          answer: 1,
          scene: 'sign',
          why: {
            vi: 'Tấm bảng trên cọc không làm dây dễ hay khó chạm cành cây mới, nên tốc độ lan gần như vẫn thế.',
            en: 'A sign on a post changes nothing about reaching new stems, so spread stays much the same.'
          }
        }
      ]
    },
    {
      task: 'b8vv-t2',
      name: { vi: 'Nó kiếm đồ ăn kiểu nào?', en: 'How does it get its food?' },
      hint: {
        vi: 'Xem mỗi sinh vật dưới đây rồi đoán cách nó kiếm đồ ăn: tự quang hợp, lấy từ cây đang sống hay ăn đồ mục.',
        en: 'Look at each organism below and guess how it gets food: photosynthesises, takes from a live plant or feeds on decay.'
      },
      picks: [
        { vi: 'Tự quang hợp', en: 'Photosynthesises' },
        { vi: 'Lấy từ cây đang sống', en: 'Takes from live plant' },
        { vi: 'Ăn đồ mục', en: 'Feeds on decay' }
      ],
      cases: [
        {
          id: 'tomato',
          tag: { vi: 'Bụi cà chua', en: 'Tomato plant' },
          ask: {
            vi: 'Bụi cà chua lá xanh mọc ngoài nắng trong luống vườn.',
            en: 'A green-leafed tomato plant growing in a sunny garden bed.'
          },
          answer: 0,
          scene: 'tomato',
          why: {
            vi: 'Lá cà chua có diệp lục nên tự quang hợp dưới ánh nắng để tạo đường nuôi cây.',
            en: 'Green tomato leaves hold chlorophyll and photosynthesise in sunlight to make their own food.'
          }
        },
        {
          id: 'mushroom',
          tag: { vi: 'Nấm rơm', en: 'Straw mushroom' },
          ask: {
            vi: 'Nấm rơm mọc thành chùm trên đống rơm rạ mục ẩm.',
            en: 'Straw mushrooms sprouting in clusters on damp rotting rice straw.'
          },
          answer: 2,
          scene: 'mushroom',
          why: {
            vi: 'Nấm rơm không có diệp lục; nó phân giải rơm mục để lấy chất dinh dưỡng.',
            en: 'Straw mushrooms lack chlorophyll and break down decaying straw for nutrients.'
          }
        },
        {
          id: 'worm',
          tag: { vi: 'Trùn đất', en: 'Earthworm' },
          ask: {
            vi: 'Trùn đất chui trong lớp đất ẩm, ăn vụn lá khô đang mục.',
            en: 'An earthworm burrowing in damp soil, eating bits of rotting leaves.'
          },
          answer: 2,
          scene: 'worm',
          why: {
            vi: 'Trùn đất ăn xác lá và mùn thực vật đang mục trong đất chứ không bám hút cây sống.',
            en: 'Earthworms feed on decaying leaf litter in soil rather than drawing food from live plants.'
          }
        },
        {
          id: 'dodder',
          tag: { vi: 'Tơ hồng trên cúc', en: 'Dodder on daisy' },
          ask: {
            vi: 'Dây tơ hồng vàng không lá xanh quấn quanh cành bụi cúc đang tươi.',
            en: 'Leafless golden dodder twining around a living daisy bush.'
          },
          answer: 1,
          scene: 'dodder',
          why: {
            vi: 'Dây tơ hồng cắm giác mút vô cành bụi cúc đang sống để hút nước và đường.',
            en: 'Dodder drives haustoria into the live daisy stem to take water and sugars.'
          }
        },
        {
          id: 'aphid',
          tag: { vi: 'Rệp trên đậu', en: 'Aphid on bean' },
          ask: {
            vi: 'Đàn rệp nhỏ bám dày trên cọng đậu non, chích hút nhựa cây.',
            en: 'Tiny aphids clustered on a young bean stem, piercing it to suck sap.'
          },
          answer: 1,
          scene: 'aphid',
          why: {
            vi: 'Rệp chích vòi trực tiếp vào cọng đậu đang sống để lấy nhựa cây làm thức ăn.',
            en: 'Aphids pierce the living bean stem directly to drink plant sap for food.'
          }
        },
        {
          id: 'duckweed',
          tag: { vi: 'Bèo tấm', en: 'Duckweed' },
          ask: {
            vi: 'Những lá bèo tấm xanh mướt nổi đầy trên mặt ao có nắng.',
            en: 'Tiny bright-green duckweed fronds floating on a sunlit pond.'
          },
          answer: 0,
          scene: 'duckweed',
          why: {
            vi: 'Bèo tấm có lá xanh chứa diệp lục, tự quang hợp nhờ ánh nắng trên mặt ao.',
            en: 'Duckweed has green fronds with chlorophyll and photosynthesises on the sunlit water.'
          }
        }
      ]
    }
  ];

  function drawHedge(x1, x2, dodge) {
    return (
      '<rect x="20" y="218" width="214" height="24" rx="6" fill="#d6c3a5"/>' +
      '<circle cx="' + x1 + '" cy="168" r="36" fill="#22c55e" stroke="#15803d" stroke-width="2.5"/>' +
      '<circle cx="' + x2 + '" cy="168" r="36" fill="#22c55e" stroke="#15803d" stroke-width="2.5"/>' +
      '<line x1="' + x1 + '" y1="196" x2="' + x1 + '" y2="218" stroke="#78350f" stroke-width="5"/>' +
      '<line x1="' + x2 + '" y1="196" x2="' + x2 + '" y2="218" stroke="#78350f" stroke-width="5"/>' +
      '<path d="M ' + (x1 - 24) + ' 156 Q ' + x1 + ' 132 ' + (x1 + 22) + ' 158 Q ' + (x1 + 4) + ' 174 ' + (x1 - 16) + ' 168" fill="none" stroke="#f59e0b" stroke-width="4"/>' +
      (dodge || '')
    );
  }

  function draw(gIdx, cIdx, revealed) {
    const g = GAMES[gIdx];
    const c = g.cases[cIdx];
    const ans = c.answer;
    if (gIdx === 0) {
      let sceneSvg = '';
      if (c.scene === 'gate') {
        sceneSvg = drawHedge(76, 152) +
          '<rect x="184" y="136" width="46" height="82" rx="4" fill="#cbd5e1" stroke="#475569" stroke-width="2.5"/>' +
          '<line x1="198" y1="136" x2="198" y2="218" stroke="#64748b" stroke-width="2"/>' +
          '<line x1="214" y1="136" x2="214" y2="218" stroke="#64748b" stroke-width="2"/>';
      } else if (c.scene === 'space') {
        sceneSvg = drawHedge(64, 190) +
          '<line x1="104" y1="170" x2="150" y2="170" stroke="#64748b" stroke-width="2.5" stroke-dasharray="5 5"/>';
      } else if (c.scene === 'shade') {
        sceneSvg = drawHedge(80, 158) +
          '<rect x="24" y="42" width="206" height="62" rx="14" fill="#64748b" opacity="0.55"/>';
      } else if (c.scene === 'weeds') {
        sceneSvg = drawHedge(72, 182,
          '<ellipse cx="127" cy="188" rx="22" ry="18" fill="#86efac" stroke="#16a34a" stroke-width="2"/>' +
          '<ellipse cx="127" cy="172" rx="16" ry="14" fill="#86efac" stroke="#16a34a" stroke-width="2"/>'
        );
      } else if (c.scene === 'seeds') {
        sceneSvg = drawHedge(80, 158,
          '<circle cx="72" cy="142" r="4" fill="#fef08a" stroke="#ca8a04" stroke-width="1.5"/>' +
          '<circle cx="90" cy="146" r="4" fill="#fef08a" stroke="#ca8a04" stroke-width="1.5"/>' +
          '<circle cx="76" cy="212" r="3.5" fill="#92400e"/>' +
          '<circle cx="92" cy="214" r="3.5" fill="#92400e"/>' +
          '<circle cx="110" cy="212" r="3.5" fill="#92400e"/>'
        );
      } else if (c.scene === 'sign') {
        sceneSvg = drawHedge(76, 152) +
          '<line x1="208" y1="112" x2="208" y2="218" stroke="#64748b" stroke-width="4"/>' +
          '<rect x="184" y="102" width="48" height="24" rx="4" fill="#1d4ed8" stroke="#1e3a8a" stroke-width="2"/>';
      }

      let badge = '<rect x="252" y="100" width="132" height="80" rx="12" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2"/>' +
                  '<text x="318" y="149" text-anchor="middle" font-size="26" font-weight="700" fill="#475569">?</text>';
      if (revealed) {
        const bg = ans === 0 ? '#dbeafe' : ans === 1 ? '#e2e8f0' : '#fee2e2';
        const br = ans === 0 ? '#1d4ed8' : ans === 1 ? '#475569' : '#b91c1c';
        const txVi = ans === 0 ? 'Chậm hơn' : ans === 1 ? 'Vẫn thế' : 'Nhanh hơn';
        const txEn = ans === 0 ? 'Slower' : ans === 1 ? 'Same' : 'Faster';
        const extra = ans === 2
          ? '<path d="M 96 154 Q 134 132 178 158 Q 160 176 130 166" fill="none" stroke="#f59e0b" stroke-width="4.5"/>'
          : '';
        sceneSvg += extra;
        badge = '<g class="found">' +
                '<rect x="248" y="100" width="138" height="80" rx="12" fill="' + bg + '" stroke="' + br + '" stroke-width="2.5"/>' +
                KL.svg.t(317, 134, txVi, txEn, { size: 22, weight: 700, fill: br }) + '</g>';
      }
      return '<rect width="400" height="280" rx="16" fill="#f1f5f9"/>' + sceneSvg + badge;
    }

    // Game 2: organism illustration on left + classification card on right
    let art = '';
    if (c.scene === 'tomato') {
      art = '<circle cx="182" cy="72" r="14" fill="#fde047" stroke="#ca8a04" stroke-width="2"/>' +
            '<line x1="122" y1="214" x2="122" y2="112" stroke="#15803d" stroke-width="5"/>' +
            '<ellipse cx="96" cy="144" rx="22" ry="12" fill="#22c55e" stroke="#15803d" stroke-width="2"/>' +
            '<ellipse cx="148" cy="144" rx="22" ry="12" fill="#22c55e" stroke="#15803d" stroke-width="2"/>' +
            '<circle cx="106" cy="176" r="11" fill="#ef4444" stroke="#b91c1c" stroke-width="2"/>' +
            '<circle cx="138" cy="178" r="11" fill="#ef4444" stroke="#b91c1c" stroke-width="2"/>';
    } else if (c.scene === 'mushroom') {
      art = '<rect x="58" y="196" width="128" height="22" rx="6" fill="#d6c3a5" stroke="#a16207" stroke-width="2"/>' +
            '<rect x="92" y="160" width="16" height="36" rx="4" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>' +
            '<path d="M 76 164 Q 100 124 124 164 Z" fill="#a8a29e" stroke="#57534e" stroke-width="2"/>' +
            '<rect x="136" y="168" width="14" height="28" rx="4" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>' +
            '<path d="M 122 172 Q 143 138 164 172 Z" fill="#a8a29e" stroke="#57534e" stroke-width="2"/>';
    } else if (c.scene === 'worm') {
      art = '<rect x="54" y="148" width="136" height="68" rx="10" fill="#d6c3a5" stroke="#92400e" stroke-width="2"/>' +
            '<path d="M 78 182 Q 102 162 122 184 Q 142 204 166 178" fill="none" stroke="#be185d" stroke-width="8" stroke-linecap="round"/>' +
            '<ellipse cx="96" cy="144" rx="16" ry="6" fill="#a16207"/>' +
            '<ellipse cx="144" cy="144" rx="16" ry="6" fill="#a16207"/>';
    } else if (c.scene === 'dodder') {
      art = '<circle cx="122" cy="162" r="42" fill="#22c55e" stroke="#15803d" stroke-width="2.5"/>' +
            '<path d="M 88 156 Q 122 118 156 158 Q 126 184 96 170" fill="none" stroke="#f59e0b" stroke-width="4.5"/>' +
            '<circle cx="106" cy="144" r="4.5" fill="#c2410c"/>' +
            '<circle cx="136" cy="148" r="4.5" fill="#c2410c"/>';
    } else if (c.scene === 'aphid') {
      art = '<line x1="122" y1="214" x2="122" y2="98" stroke="#16a34a" stroke-width="8" stroke-linecap="round"/>' +
            '<ellipse cx="104" cy="136" rx="9" ry="6" fill="#84cc16" stroke="#3f6212" stroke-width="2"/>' +
            '<ellipse cx="140" cy="156" rx="9" ry="6" fill="#84cc16" stroke="#3f6212" stroke-width="2"/>' +
            '<ellipse cx="104" cy="176" rx="9" ry="6" fill="#84cc16" stroke="#3f6212" stroke-width="2"/>';
    } else if (c.scene === 'duckweed') {
      art = '<rect x="54" y="156" width="136" height="60" rx="10" fill="#93c5fd" stroke="#2563eb" stroke-width="2"/>' +
            '<ellipse cx="86" cy="156" rx="14" ry="6" fill="#22c55e" stroke="#15803d" stroke-width="2"/>' +
            '<ellipse cx="122" cy="156" rx="16" ry="6" fill="#22c55e" stroke="#15803d" stroke-width="2"/>' +
            '<ellipse cx="158" cy="156" rx="14" ry="6" fill="#22c55e" stroke="#15803d" stroke-width="2"/>' +
            '<circle cx="176" cy="80" r="14" fill="#fde047" stroke="#ca8a04" stroke-width="2"/>';
    }

    let rightBox = '<rect x="242" y="96" width="142" height="88" rx="12" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2"/>' +
                   '<text x="313" y="149" text-anchor="middle" font-size="26" font-weight="700" fill="#475569">?</text>';
    if (revealed) {
      const bg = ans === 0 ? '#dcfce7' : ans === 1 ? '#fef3c7' : '#e2e8f0';
      const br = ans === 0 ? '#15803d' : ans === 1 ? '#b45309' : '#334155';
      const txVi = ans === 0 ? 'Quang hợp' : ans === 1 ? 'Cây sống' : 'Đồ mục';
      const txEn = ans === 0 ? 'Light' : ans === 1 ? 'Live host' : 'Decay';
      rightBox = '<g class="found">' +
                 '<rect x="242" y="96" width="142" height="88" rx="12" fill="' + bg + '" stroke="' + br + '" stroke-width="2.5"/>' +
                 KL.svg.t(313, 130, txVi, txEn, { size: 22, weight: 700, fill: br }) + '</g>';
    }
    return (
      '<rect width="400" height="280" rx="16" fill="#f1f5f9"/>' +
      '<rect x="34" y="48" width="180" height="186" rx="14" fill="#ffffff" stroke="#64748b" stroke-width="2"/>' +
      art +
      '<line x1="218" y1="140" x2="238" y2="140" stroke="#64748b" stroke-width="3"/>' +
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
        vi: 'Hình minh hoạ hàng rào có dây tơ hồng hoặc sinh vật cần phân loại cách kiếm đồ ăn.',
        en: 'Diagram of a hedge with golden dodder or an organism to classify by how it gets food.'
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
  KL.registerWidget('b8-dodder-vine/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
