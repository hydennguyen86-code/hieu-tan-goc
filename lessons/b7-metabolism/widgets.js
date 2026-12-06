/* b7-metabolism widgets: "Vào và ra" (In & Out sorter) + "Chuỗi năng lượng" (Energy chain).
 * Pure model (no DOM) for tests: KL.widgets['b7-metabolism/exchange-lab'].model
 *   CARDS, CHAINS, check(organism, placements), checkChain(id, order), draw
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', MUTED = '#64748b', GREEN = '#15803d', LEAF = '#4ade80', BLUE = '#2563eb',
    AMBER = '#f59e0b', ORANGE = '#ea580c', RED = '#dc2626', TEAL = '#0d9488';

  var CARDS = [
    { id: 'food', label: { vi: 'Thức ăn', en: 'Food' }, dir: { human: 'in' },
      note: { vi: 'Cơ thể người lấy thức ăn để có chất dinh dưỡng và năng lượng.', en: 'The human body takes in food for nutrients and energy.' } },
    { id: 'water', label: { vi: 'Nước', en: 'Water' }, dir: { human: 'in', plant: 'in' },
      note: { vi: 'Cả người và cây đều lấy nước từ môi trường.', en: 'Both humans and plants take water from the environment.' } },
    { id: 'o2', label: { vi: 'Oxygen (O₂)', en: 'Oxygen (O₂)' }, dir: { human: 'in', plant: 'out' },
      note: { vi: 'Người hít vào oxygen; cây thải oxygen ra khi quang hợp.', en: 'Humans breathe in oxygen; plants release oxygen during photosynthesis.' } },
    { id: 'co2', label: { vi: 'Carbon dioxide (CO₂)', en: 'Carbon dioxide (CO₂)' }, dir: { human: 'out', plant: 'in' },
      note: { vi: 'Người thở ra CO₂; cây lấy CO₂ vào để quang hợp.', en: 'Humans breathe out CO₂; plants take CO₂ in for photosynthesis.' } },
    { id: 'waste', label: { vi: 'Nước tiểu, phân', en: 'Urine and faeces' }, dir: { human: 'out' },
      note: { vi: 'Chất cặn bã và chất thải được cơ thể đẩy ra ngoài.', en: 'Unused waste is pushed out of the body.' } },
    { id: 'heat', label: { vi: 'Nhiệt năng', en: 'Heat energy' }, dir: { human: 'out' },
      note: { vi: 'Khi vận động, cơ thể toả nhiệt ra môi trường.', en: 'When moving, the body gives off heat to the surroundings.' } },
    { id: 'light', label: { vi: 'Ánh sáng', en: 'Light' }, dir: { plant: 'in' },
      note: { vi: 'Cây xanh nhận quang năng từ ánh sáng Mặt Trời.', en: 'Green plants take in light energy from sunlight.' } },
    { id: 'minerals', label: { vi: 'Chất khoáng', en: 'Minerals' }, dir: { plant: 'in' },
      note: { vi: 'Rễ cây hút chất khoáng hoà tan trong nước từ đất.', en: 'Plant roots absorb dissolved minerals from the soil.' } },
    { id: 'vapour', label: { vi: 'Hơi nước', en: 'Water vapour' }, dir: { plant: 'out' },
      note: { vi: 'Cây thoát hơi nước qua khí khổng ở lá.', en: 'Plants release water vapour through leaf stomata.' } }
  ];

  var CHAINS = {
    runner: {
      title: { vi: 'Năng lượng giúp con chạy', en: 'Energy that powers a run' },
      steps: [
        { id: 'sun', label: { vi: 'Quang năng (Mặt Trời)', en: 'Light energy (Sun)' } },
        { id: 'leaf', label: { vi: 'Hoá năng (trong cây)', en: 'Chemical energy (in plant)' } },
        { id: 'food', label: { vi: 'Hoá năng (trong cơm)', en: 'Chemical energy (in food)' } },
        { id: 'run', label: { vi: 'Động năng và nhiệt năng', en: 'Kinetic and heat energy' } }
      ],
      done: { vi: 'Đúng rồi. Quang năng biến thành hoá năng trong thức ăn, rồi thành động năng và nhiệt năng khi con chạy.',
        en: 'Right. Light energy turns into chemical energy in food, then into kinetic and heat energy when you run.' }
    },
    potato: {
      title: { vi: 'Cây khoai tây lớn lên', en: 'A potato plant growing' },
      steps: [
        { id: 'sun2', label: { vi: 'Quang năng (ánh sáng)', en: 'Light energy (sunlight)' } },
        { id: 'sugar', label: { vi: 'Hoá năng (chất hữu cơ ở lá)', en: 'Chemical energy (organic matter)' } },
        { id: 'tuber', label: { vi: 'Hoá năng dự trữ (củ khoai)', en: 'Stored chemical energy (tuber)' } }
      ],
      done: { vi: 'Đúng rồi. Lá chuyển quang năng thành hoá năng rồi tích luỹ trong củ khoai tây.',
        en: 'Right. Leaves turn light energy into chemical energy and store it in the potato tuber.' }
    }
  };

  function cardsFor(organism) {
    return CARDS.filter(function (c) { return c.dir[organism]; });
  }

  function check(organism, placements) {
    var list = cardsFor(organism);
    var wrong = [], missing = 0;
    list.forEach(function (c) {
      var got = placements && placements[c.id];
      if (!got) missing++;
      else if (got !== c.dir[organism]) wrong.push(c.id);
    });
    return {
      ok: wrong.length === 0 && missing === 0,
      wrong: wrong,
      missing: missing,
      total: list.length
    };
  }

  function checkChain(id, order) {
    var ch = CHAINS[id];
    if (!ch || !Array.isArray(order)) return { ok: false, firstWrong: 0 };
    var want = ch.steps.map(function (s) { return s.id; });
    for (var i = 0; i < want.length; i++) {
      if (order[i] !== want[i]) return { ok: false, firstWrong: i };
    }
    return { ok: order.length === want.length, firstWrong: order.length === want.length ? -1 : want.length };
  }

  /* ---------- SVG drawing kit shared with lesson.js ---------- */
  function n(v) { return (Math.round(v * 10) / 10).toString(); }
  function T(x, y, vi, en, o) {
    return KL.svg.t(x, y, vi, en, Object.assign({ size: 20, weight: 700, fill: INK }, o || {}));
  }
  function box(x, y, w, h, fill, stroke, rx) {
    return '<rect x="' + n(x) + '" y="' + n(y) + '" width="' + n(w) + '" height="' + n(h) + '" rx="' + (rx || 12) +
      '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>';
  }
  function arr(x1, y1, x2, y2, color, w) {
    return KL.svg.arrow(x1, y1, x2, y2, color || MUTED, w || 4);
  }
  function drawScene(organism, placements) {
    var s = '<rect width="400" height="260" rx="14" fill="#f8fafc"/>';
    s += box(14, 24, 108, 212, '#ecfdf5', GREEN, 12);
    s += box(278, 24, 108, 212, '#fff7ed', ORANGE, 12);
    s += T(68, 52, 'Lấy vào', 'Take in', { size: 20, weight: 800, fill: GREEN });
    s += T(332, 52, 'Thải ra', 'Give out', { size: 20, weight: 800, fill: ORANGE });
    if (organism === 'human') {
      s += '<circle cx="200" cy="78" r="22" fill="#fde68a" stroke="#b45309" stroke-width="2.5"/>';
      s += '<rect x="176" y="104" width="48" height="68" rx="14" fill="#60a5fa" stroke="' + BLUE + '" stroke-width="2.5"/>';
      s += '<path d="M186,172 L182,216 M214,172 L218,216" stroke="#334155" stroke-width="7" stroke-linecap="round"/>';
      s += T(200, 242, 'Cơ thể người', 'Human body', { size: 18, weight: 800 });
    } else {
      s += '<rect x="176" y="176" width="48" height="32" rx="6" fill="#d6a76c" stroke="#92400e" stroke-width="2"/>';
      s += '<line x1="200" y1="176" x2="200" y2="96" stroke="' + GREEN + '" stroke-width="5" stroke-linecap="round"/>';
      s += '<ellipse cx="176" cy="126" rx="22" ry="11" transform="rotate(-24 176 126)" fill="' + LEAF + '" stroke="' + GREEN + '" stroke-width="2"/>';
      s += '<ellipse cx="224" cy="112" rx="22" ry="11" transform="rotate(24 224 112)" fill="' + LEAF + '" stroke="' + GREEN + '" stroke-width="2"/>';
      s += '<circle cx="200" cy="64" r="16" fill="' + AMBER + '" stroke="' + ORANGE + '" stroke-width="2.5"/>';
      s += T(200, 242, 'Cây xanh', 'Green plant', { size: 18, weight: 800 });
    }
    s += arr(124, 130, 166, 130, GREEN, 4) + arr(234, 130, 276, 130, ORANGE, 4);
    var inCount = 0, outCount = 0;
    cardsFor(organism).forEach(function (c) {
      var p = placements && placements[c.id];
      if (p === 'in') {
        s += box(22, 72 + inCount * 36, 92, 28, '#dcfce7', GREEN, 8);
        s += T(68, 91 + inCount * 36, c.label.vi.split(' (')[0], '', { size: 18, weight: 700, fill: INK });
        inCount++;
      } else if (p === 'out') {
        s += box(286, 72 + outCount * 36, 92, 28, '#ffedd5', ORANGE, 8);
        s += T(332, 91 + outCount * 36, c.label.vi.split(' (')[0], '', { size: 18, weight: 700, fill: INK });
        outCount++;
      }
    });
    return s;
  }

  var model = {
    CARDS: CARDS,
    CHAINS: CHAINS,
    cardsFor: cardsFor,
    check: check,
    checkChain: checkChain,
    draw: { scene: drawScene, box: box, arr: arr, T: T }
  };

  /* ---------- interactive DOM widget ---------- */
  function exchangeLab(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi;
    var st = { mode: 'sort', organism: 'human', placements: {}, chainId: 'runner', picked: [] };
    KL.ui.addStyle('b7-metabolism',
      '.b7m-pane[hidden]{display:none}.b7m-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:.5rem;margin-top:.6rem}' +
      '.b7m-card{border:2px solid #cbd5e1;border-radius:10px;padding:.5rem;background:#fff;display:flex;flex-direction:column;gap:.35rem}' +
      '.b7m-card-name{font-weight:700}.b7m-btns{display:flex;gap:.35rem}.b7m-btns button{flex:1;min-height:40px;font-weight:700}' +
      '.b7m-chain-picks{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.6rem}.b7m-slots{display:flex;flex-wrap:wrap;gap:.4rem;margin:.6rem 0}' +
      '.b7m-slot{padding:.35rem .7rem;border-radius:8px;border:2px dashed #94a3b8;background:#f8fafc;font-weight:700}');

    var wrap = h('div.b7m');
    host.appendChild(wrap);

    function seg(label, options, get, set, role) {
      var bx = h('div.wk-seg', { role: 'group', 'data-role': role });
      function draw() {
        KL.ui.clear(bx);
        options.forEach(function (o) {
          bx.appendChild(h('button', { type: 'button', 'aria-pressed': get() === o.value ? 'true' : 'false', 'data-value': String(o.value),
            onclick: function () { set(o.value); draw(); } }, bi(o.label)));
        });
      }
      draw();
      return h('div.wk-group', null, [bi(label, 'span', 'wk-label'), bx]);
    }
    function say(node, text) { KL.ui.clear(node).appendChild(bi(text)); }

    wrap.appendChild(h('div.wk-controls', null, [
      seg({ vi: 'Chọn hoạt động', en: 'Activity' }, [
        { value: 'sort', label: { vi: 'Vào và ra', en: 'In and out' } },
        { value: 'chain', label: { vi: 'Chuỗi năng lượng', en: 'Energy chain' } }
      ], function () { return st.mode; }, function (v) { st.mode = v; show(); }, 'mode')
    ]));

    /* --- Mode 1: Sort In/Out --- */
    var sortPane = h('div.b7m-pane', { 'data-role': 'sort' });
    var sSvg = S.create(400, 260, { alt: { vi: 'Sơ đồ các chất lấy vào và thải ra của cơ thể', en: 'Diagram of substances taken in and given out' } });
    var sG = el('g'); sSvg.appendChild(sG);
    var sMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'sort-msg' });
    var sCards = h('div.b7m-cards', { 'data-role': 'cards' });
    sortPane.appendChild(h('div.wk-controls', null, [
      seg({ vi: 'Sinh vật', en: 'Organism' }, [
        { value: 'human', label: { vi: 'Người', en: 'Human' } },
        { value: 'plant', label: { vi: 'Cây xanh', en: 'Plant' } }
      ], function () { return st.organism; }, function (v) { st.organism = v; st.placements = {}; drawSort(); say(sMsg, introSort()); }, 'organism')
    ]));
    sortPane.appendChild(sSvg);
    sortPane.appendChild(sMsg);
    sortPane.appendChild(sCards);
    wrap.appendChild(sortPane);

    function introSort() {
      return { vi: 'Chọn “Vào” hoặc “Ra” cho từng thẻ để xếp đúng đường đi các chất.',
        en: 'Pick “In” or “Out” for each card to sort how substances move.' };
    }
    function drawSort() {
      sG.innerHTML = drawScene(st.organism, st.placements);
      KL.ui.clear(sCards);
      cardsFor(st.organism).forEach(function (c) {
        var cur = st.placements[c.id];
        var bIn = h('button.wk-btn', { type: 'button', 'aria-pressed': cur === 'in' ? 'true' : 'false',
          onclick: function () { place(c, 'in'); } }, bi({ vi: 'Vào', en: 'In' }));
        var bOut = h('button.wk-btn', { type: 'button', 'aria-pressed': cur === 'out' ? 'true' : 'false',
          onclick: function () { place(c, 'out'); } }, bi({ vi: 'Ra', en: 'Out' }));
        sCards.appendChild(h('div.b7m-card', null, [bi(c.label, 'div', 'b7m-card-name'), h('div.b7m-btns', null, [bIn, bOut])]));
      });
    }
    function place(c, side) {
      st.placements[c.id] = side;
      drawSort();
      var want = c.dir[st.organism];
      if (side !== want) {
        say(sMsg, { vi: 'Chưa đúng. ' + c.note.vi, en: 'Not quite. ' + c.note.en });
        return;
      }
      var res = check(st.organism, st.placements);
      if (res.ok) {
        say(sMsg, { vi: 'Hoàn thành! Tất cả các chất đã xếp đúng chiều.', en: 'Complete! Every card is on the right side.' });
        ctx.done(st.organism === 'human' ? 'sort-human' : 'sort-plant');
      } else {
        say(sMsg, { vi: 'Đúng rồi. ' + c.note.vi, en: 'Right. ' + c.note.en });
      }
    }

    /* --- Mode 2: Energy Chain --- */
    var chainPane = h('div.b7m-pane', { 'data-role': 'chain' });
    var cSlots = h('div.b7m-slots', { 'data-role': 'slots' });
    var cPicks = h('div.b7m-chain-picks', { 'data-role': 'chain-picks' });
    var cMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'chain-msg' });
    chainPane.appendChild(h('div.wk-controls', null, [
      seg({ vi: 'Ví dụ', en: 'Example' }, [
        { value: 'runner', label: { vi: 'Khi chạy', en: 'Running' } },
        { value: 'potato', label: { vi: 'Cây khoai tây', en: 'Potato plant' } }
      ], function () { return st.chainId; }, function (v) { st.chainId = v; st.picked = []; drawChain(); say(cMsg, introChain()); }, 'example')
    ]));
    chainPane.appendChild(cSlots);
    chainPane.appendChild(cMsg);
    chainPane.appendChild(cPicks);
    chainPane.appendChild(h('div', { style: 'margin-top:.5rem' }, h('button.wk-btn', { type: 'button',
      onclick: function () { st.picked = []; drawChain(); say(cMsg, introChain()); } }, bi({ vi: 'Xếp lại', en: 'Reset' }))));
    wrap.appendChild(chainPane);

    function introChain() {
      return { vi: 'Bấm các dạng năng lượng theo đúng thứ tự biến đổi.', en: 'Tap the energy forms in the order they change.' };
    }
    var SHUFFLE = { runner: [2, 0, 3, 1], potato: [1, 2, 0] };
    function drawChain() {
      var ch = CHAINS[st.chainId];
      KL.ui.clear(cSlots);
      ch.steps.forEach(function (step, i) {
        var id = st.picked[i];
        var found = ch.steps.filter(function (x) { return x.id === id; })[0];
        cSlots.appendChild(h('div.b7m-slot', null, found ? bi(found.label) : bi({ vi: 'Bước ' + (i + 1), en: 'Step ' + (i + 1) })));
      });
      KL.ui.clear(cPicks);
      SHUFFLE[st.chainId].forEach(function (idx) {
        var step = ch.steps[idx];
        var used = st.picked.indexOf(step.id) >= 0;
        cPicks.appendChild(h('button.wk-btn', { type: 'button', disabled: used, onclick: function () { pickStep(step); } }, bi(step.label)));
      });
    }
    function pickStep(step) {
      var pos = st.picked.length;
      var ch = CHAINS[st.chainId];
      if (ch.steps[pos].id !== step.id) {
        say(cMsg, { vi: 'Chưa đúng thứ tự. Năng lượng bắt đầu từ nguồn đầu tiên rồi chuyển dần.', en: 'Not in order yet. Follow where the energy starts and moves next.' });
        return;
      }
      st.picked.push(step.id);
      drawChain();
      if (st.picked.length === ch.steps.length) {
        say(cMsg, ch.done);
        ctx.done('chain');
      } else {
        say(cMsg, { vi: 'Đúng rồi. Bước tiếp theo là dạng năng lượng nào?', en: 'Right. Which energy form comes next?' });
      }
    }

    function show() { sortPane.hidden = st.mode !== 'sort'; chainPane.hidden = st.mode !== 'chain'; }
    drawSort(); say(sMsg, introSort());
    drawChain(); say(cMsg, introChain());
    show();
    return { destroy: function () {} };
  }

  exchangeLab.model = model;
  KL.registerWidget('b7-metabolism/exchange-lab', exchangeLab);
})(typeof window !== 'undefined' ? window : globalThis);
