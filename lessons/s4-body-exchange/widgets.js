/* s4-body-exchange/widgets.js — Interactive in/out arrow diagram widget for Grade 4 Science.
 * Self-authored 100% original code & SVG for Hiểu Tận Gốc.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL) return;

  var ORGANISMS = [
    { id: 'cow', vi: 'Con bò', en: 'Cow', kind: 'animal' },
    { id: 'fish', vi: 'Con cá', en: 'Fish', kind: 'animal' },
    { id: 'plant-day', vi: 'Cây đậu ban ngày', en: 'Bean plant (day)', kind: 'plant' },
    { id: 'plant-night', vi: 'Cây đậu ban đêm', en: 'Bean plant (night)', kind: 'plant' }
  ];

  var THINGS = [
    { id: 'o2', vi: 'Khí ô-xi', en: 'Oxygen' },
    { id: 'co2', vi: 'Khí các-bô-níc', en: 'Carbon dioxide' },
    { id: 'water', vi: 'Nước', en: 'Water' },
    { id: 'food', vi: 'Thức ăn', en: 'Food' },
    { id: 'minerals', vi: 'Chất khoáng', en: 'Minerals' },
    { id: 'light', vi: 'Ánh sáng', en: 'Sunlight' },
    { id: 'waste', vi: 'Phân và nước tiểu', en: 'Urine and faeces' }
  ];

  /* Water goes both ways in every living thing here (roots and leaves; drinking, breath and urine),
   * so both 'in' and 'out' are accepted in check(), and the diagram then shows both arrows. During the day, plants also
   * respire while making food, so both oxygen and carbon dioxide move in and out. */
  var FLOWS = {
    cow: { in: ['o2', 'water', 'food'], out: ['co2', 'water', 'waste'] },
    fish: { in: ['o2', 'water', 'food'], out: ['co2', 'water', 'waste'] },
    'plant-day': { in: ['o2', 'co2', 'water', 'minerals', 'light'], out: ['o2', 'co2', 'water'] },
    'plant-night': { in: ['o2', 'water', 'minerals'], out: ['co2', 'water'] }
  };

  function check(id, thing, side) {
    var f = FLOWS[id];
    if (!f) return false;
    var isIn = f.in.indexOf(thing) !== -1;
    var isOut = f.out.indexOf(thing) !== -1;
    if (side === 'in') return isIn;
    if (side === 'out') return isOut;
    if (side === 'none') return !isIn && !isOut;
    return false;
  }

  function organHint(id, thing) {
    if (id === 'cow') {
      if (thing === 'o2' || thing === 'co2') {
        return { vi: 'Con nhìn mũi con bò khi hít vào và thở ra xem.', en: 'Look at the cow’s nose as it breathes.' };
      }
      if (thing === 'water' || thing === 'food') {
        return { vi: 'Con nhìn miệng con bò khi ăn cỏ và uống nước xem.', en: 'Look at the cow’s mouth when eating and drinking.' };
      }
      return { vi: 'Con nghĩ xem con bò có bộ phận nào dùng thứ này không.', en: 'Check which body part of the cow deals with this.' };
    }
    if (id === 'fish') {
      if (thing === 'o2' || thing === 'co2') {
        return { vi: 'Con nhìn mang cá ở hai bên đầu khi nước chảy qua.', en: 'Look at the fish’s gills as water flows past them.' };
      }
      if (thing === 'water' || thing === 'food') {
        return { vi: 'Con nghĩ xem cá cần gì khi ăn và khi bơi trong nước.', en: 'Think what a fish needs when it eats and swims.' };
      }
      return { vi: 'Con nghĩ xem cơ thể con cá có dùng trực tiếp thứ này không.', en: 'Think whether the fish’s body handles this directly.' };
    }
    if (thing === 'water' || thing === 'minerals') {
      return { vi: 'Con nhìn bộ rễ cây đậu cắm xuống đất và mặt lá xem.', en: 'Look at the bean plant’s roots in soil and its leaves.' };
    }
    if (thing === 'o2' || thing === 'co2' || thing === 'light') {
      return { vi: 'Con nhìn những chiếc lá cây đậu vào thời điểm này xem.', en: 'Look closely at the bean plant’s leaves at this time.' };
    }
    return { vi: 'Con nhìn rễ và lá cây xem cây có cần hay tạo ra thứ này không.', en: 'Look at the roots and leaves to see if the plant uses this.' };
  }

  /** Animals do need minerals, but they get them in food and water, so that card is only for the plants. */
  function cardsFor(id) {
    return THINGS.filter(function (t) { return t.id !== 'minerals' || id.indexOf('plant') === 0; });
  }

  /** What to say after a right placement. */
  function praise(org, th, side) {
    var plant = org.kind === 'plant', f = FLOWS[org.id];
    var both = f.in.indexOf(th.id) !== -1 && f.out.indexOf(th.id) !== -1;
    if (both && th.id === 'water') {
      return plant ? { vi: 'Đúng rồi! Rễ hút nước vào, lá lại thoát hơi nước ra.', en: 'Right! Roots take water in, and leaves let water vapour out.' }
        : { vi: 'Đúng rồi! Con vật vừa lấy nước vào, vừa thải nước ra, như trong nước tiểu.', en: 'Right! Animals take water in and also give it out, for example in urine.' };
    }
    if (both) {
      return th.id === 'o2' ? { vi: 'Đúng rồi! Cây vừa lấy vào, vừa thải ra khí ô-xi. Lúc nắng, cây thải ra nhiều hơn.', en: 'Right! The plant takes in and gives out oxygen. In sunlight it gives out more.' }
        : { vi: 'Đúng rồi! Cây vừa lấy vào, vừa thải ra khí các-bô-níc. Lúc nắng, cây lấy vào nhiều hơn.', en: 'Right! The plant takes in and gives out carbon dioxide. In sunlight it takes in more.' };
    }
    if (side === 'none') {
      if (th.id === 'food') return { vi: 'Đúng rồi! Cây không ăn thức ăn từ ngoài. Cây tự làm ra thức ăn.', en: 'Right! Plants do not eat food from outside. They make their own.' };
      if (th.id === 'light') return plant ? { vi: 'Đúng rồi! Ban đêm không có nắng cho cây dùng.', en: 'Right! There is no sunlight for the plant at night.' }
        : { vi: 'Đúng rồi! Con vật không dùng ánh sáng để làm ra thức ăn.', en: 'Right! Animals do not use light to make food.' };
      return { vi: 'Đúng rồi! Cây không có phân và nước tiểu như con vật.', en: 'Right! Plants have no urine or faeces.' };
    }
    return { vi: 'Đúng rồi! ' + org.vi + (side === 'in' ? ' lấy vào ' : ' thải ra ') + th.vi.toLowerCase() + '.', en: 'Right! It ' + (side === 'in' ? 'takes in ' : 'gives out ') + th.en.toLowerCase() + '.' };
  }

  var model = {
    cardsFor: cardsFor,
    praise: praise,
    ORGANISMS: ORGANISMS,
    THINGS: THINGS,
    FLOWS: FLOWS,
    check: check,
    organHint: organHint
  };

  function biSpan(doc, vi, en, dark) {
    var wrap = doc.createElement('span');
    wrap.className = 'bi';
    var v = doc.createElement('span');
    v.className = 'vi';
    v.textContent = vi;
    var e = doc.createElement('span');
    e.className = 'en';
    e.textContent = en;
    if (dark) {
      v.style.cssText = 'color:#ffffff;';
      e.style.cssText = 'color:#ffffff;';
    }
    wrap.appendChild(v);
    wrap.appendChild(e);
    return wrap;
  }

  function makeBtn(doc, role, vi, en, opts) {
    opts = opts || {};
    var b = doc.createElement('button');
    b.type = 'button';
    b.setAttribute('data-role', role);
    var bg = opts.active ? '#1d4ed8' : (opts.bg || '#ffffff');
    var col = opts.active || opts.dark ? '#ffffff' : '#1e293b';
    var bd = opts.active ? '#1d4ed8' : (opts.border || '#cbd5e1');
    b.style.cssText = 'min-height:44px;padding:8px 12px;border-radius:10px;border:2px solid ' + bd +
      ';background:' + bg + ';color:' + col + ';font-weight:700;cursor:pointer;font-size:15px;';
    b.appendChild(biSpan(doc, vi, en, opts.active || opts.dark));
    return b;
  }

  function drawOrganismSvg(svg, id) {
    var el = KL.svg.el;
    if (id === 'cow') {
      var g = el('g', { class: 'obj-organism' }, [
        el('ellipse', { cx: 200, cy: 118, rx: 46, ry: 28, fill: '#f8fafc', stroke: '#334155', 'stroke-width': 2.5 }),
        el('ellipse', { cx: 190, cy: 112, rx: 14, ry: 10, fill: '#334155' }),
        el('ellipse', { cx: 222, cy: 124, rx: 11, ry: 8, fill: '#334155' }),
        el('circle', { cx: 152, cy: 100, r: 18, fill: '#f8fafc', stroke: '#334155', 'stroke-width': 2.5 }),
        el('ellipse', { cx: 142, cy: 106, rx: 10, ry: 7, fill: '#fda4af', stroke: '#334155', 'stroke-width': 1.5 }),
        el('circle', { cx: 148, cy: 95, r: 2.5, fill: '#1e293b' }),
        el('rect', { x: 168, y: 140, width: 10, height: 28, rx: 4, fill: '#f8fafc', stroke: '#334155', 'stroke-width': 2 }),
        el('rect', { x: 220, y: 140, width: 10, height: 28, rx: 4, fill: '#f8fafc', stroke: '#334155', 'stroke-width': 2 })
      ]);
      svg.appendChild(g);
    } else if (id === 'fish') {
      var gf = el('g', { class: 'obj-organism' }, [
        el('ellipse', { cx: 196, cy: 116, rx: 46, ry: 24, fill: '#38bdf8', stroke: '#0369a1', 'stroke-width': 2.5 }),
        el('polygon', { points: '240,116 266,94 266,138', fill: '#0284c7', stroke: '#0369a1', 'stroke-width': 2 }),
        el('path', { d: 'M174,102 Q182,116 174,130', fill: 'none', stroke: '#0c4a6e', 'stroke-width': 3 }),
        el('circle', { cx: 162, cy: 110, r: 3.5, fill: '#0f172a' })
      ]);
      svg.appendChild(gf);
    } else {
      var isDay = id === 'plant-day';
      var sky = el('circle', { cx: 246, cy: 62, r: 14, fill: isDay ? '#facc15' : '#cbd5e1', stroke: isDay ? '#d97706' : '#64748b', 'stroke-width': 2 });
      var gp = el('g', { class: 'obj-organism' }, [
        sky,
        el('rect', { x: 158, y: 144, width: 84, height: 24, rx: 6, fill: '#d6a46c', stroke: '#92400e', 'stroke-width': 2 }),
        el('path', { d: 'M200,144 L200,162 M200,150 L184,162 M200,152 L216,162', fill: 'none', stroke: '#78350f', 'stroke-width': 2.5 }),
        el('line', { x1: 200, y1: 144, x2: 200, y2: 78, stroke: '#15803d', 'stroke-width': 5, 'stroke-linecap': 'round' }),
        el('ellipse', { cx: 178, cy: 102, rx: 22, ry: 11, fill: '#22c55e', stroke: '#15803d', 'stroke-width': 2 }),
        el('ellipse', { cx: 222, cy: 96, rx: 22, ry: 11, fill: '#22c55e', stroke: '#15803d', 'stroke-width': 2 }),
        el('ellipse', { cx: 200, cy: 74, rx: 18, ry: 10, fill: '#4ade80', stroke: '#15803d', 'stroke-width': 2 })
      ]);
      svg.appendChild(gp);
    }
  }

  function mount(host, ctx) {
    var doc = host.ownerDocument || root.document;
    var state = {
      tab: 'explore',
      orgId: 'cow',
      selectedThing: 'o2',
      placed: { cow: {}, fish: {}, 'plant-day': {}, 'plant-night': {} },
      feedback: null,
      predChoice: null,
      predRevealed: false,
      doneAnimal: false,
      donePlant: false,
      donePredict: false
    };

    function thingById(tid) {
      for (var i = 0; i < THINGS.length; i++) if (THINGS[i].id === tid) return THINGS[i];
      return THINGS[0];
    }

    function countCorrect(kind) {
      var total = 0;
      ORGANISMS.forEach(function (o) {
        if (o.kind !== kind) return;
        var map = state.placed[o.id];
        Object.keys(map).forEach(function (k) { if (map[k]) total++; });
      });
      return total;
    }

    function renderDiagram(container) {
      var H = 306, el = KL.svg.el;
      var svg = KL.svg.create(400, H, { alt: { vi: 'Sơ đồ mũi tên vào và ra của sinh vật', en: 'In and out arrow diagram for the organism' } });
      svg.appendChild(el('rect', { x: 0, y: 0, width: 400, height: H, rx: 14, fill: state.orgId === 'plant-night' ? '#e0e7ff' : '#f8fafc' }, []));
      svg.appendChild(KL.svg.biText(66, 28, { vi: 'Lấy vào', en: 'Taken in' }, { size: 20, weight: 800, fill: '#15803d' }));
      svg.appendChild(KL.svg.biText(334, 28, { vi: 'Thải ra', en: 'Given out' }, { size: 20, weight: 800, fill: '#b45309' }));
      var body = el('g', { transform: 'translate(200 168) scale(0.8) translate(-200 -118)' }, []);
      drawOrganismSvg(body, state.orgId);
      svg.appendChild(body);
      var map = state.placed[state.orgId];
      [['in', 66, 130, '#15803d', '#14532d'], ['out', 334, 252, '#b45309', '#78350f']].forEach(function (side) {
        THINGS.filter(function (t) { return map[t.id] === side[0] || map[t.id] === 'both'; }).forEach(function (t, i) {
          var y = 84 + i * 44, x = side[2];
          var g = el('g', { class: 'obj-arrow-' + side[0] }, [
            el('line', { x1: x, y1: y, x2: x + 12, y2: y, stroke: side[3], 'stroke-width': 4, 'stroke-linecap': 'round' }, []),
            el('polygon', { points: (x + 20) + ',' + y + ' ' + (x + 9) + ',' + (y - 7) + ' ' + (x + 9) + ',' + (y + 7), fill: side[3] }, [])
          ]);
          svg.appendChild(g);
          var vi = t.id === 'waste' ? 'Chất thải' : t.id === 'co2' ? 'Các-bô-níc' : t.vi, en = t.id === 'waste' ? 'Waste' : t.en;
          svg.appendChild(KL.svg.biText(side[1], y, { vi: vi, en: en }, { size: 17, weight: 700, fill: side[4] }));
        });
      });
      container.appendChild(svg);
    }

    function renderPredictDiagram(container) {
      var svg = KL.svg.create(400, 228, { alt: { vi: 'Sơ đồ hô hấp ban đêm của cây đậu: lấy khí ô-xi, thải khí các-bô-níc', en: 'Night respiration diagram: bean plant takes in oxygen and gives out carbon dioxide' } });
      var el = KL.svg.el;
      svg.appendChild(el('rect', { x: 0, y: 0, width: 400, height: 228, rx: 14, fill: '#eef2ff' }));
      drawOrganismSvg(svg, 'plant-night');
      svg.appendChild(el('g', { class: 'obj-arrow-in' }, [
        el('line', { x1: 92, y1: 102, x2: 144, y2: 102, stroke: '#15803d', 'stroke-width': 4, 'stroke-linecap': 'round' }),
        el('polygon', { points: '144,102 132,96 132,108', fill: '#15803d' })
      ]));
      svg.appendChild(KL.svg.biText(56, 72, { vi: 'Khí ô-xi', en: 'Oxygen' }, { size: 18, weight: 800, fill: '#15803d' }));
      svg.appendChild(el('g', { class: 'obj-arrow-out' }, [
        el('line', { x1: 256, y1: 102, x2: 308, y2: 102, stroke: '#b45309', 'stroke-width': 4, 'stroke-linecap': 'round' }),
        el('polygon', { points: '308,102 296,96 296,108', fill: '#b45309' })
      ]));
      svg.appendChild(KL.svg.biText(340, 72, { vi: 'Các-bô-níc', en: 'Carbon dioxide' }, { size: 18, weight: 800, fill: '#b45309' }));
      svg.appendChild(KL.svg.biText(200, 196, { vi: 'Ban đêm cây vẫn hô hấp', en: 'At night, plants still respire' }, { size: 20, weight: 800, fill: '#1e293b' }));
      container.appendChild(svg);
    }

    function render() {
      host.innerHTML = '';
      var rootDiv = doc.createElement('div');
      rootDiv.style.cssText = 'display:flex;flex-direction:column;gap:12px;';

      var tabRow = doc.createElement('div');
      tabRow.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;';
      var tExp = makeBtn(doc, 'tab-explore', 'Ghép mũi tên', 'Place arrows', { active: state.tab === 'explore' });
      tExp.onclick = function () { state.tab = 'explore'; state.feedback = null; render(); };
      var tPre = makeBtn(doc, 'tab-predict', 'Đoán trước', 'Predict', { active: state.tab === 'predict' });
      tPre.onclick = function () { state.tab = 'predict'; render(); };
      tabRow.appendChild(tExp);
      tabRow.appendChild(tPre);
      rootDiv.appendChild(tabRow);

      if (state.tab === 'explore') {
        var orgRow = doc.createElement('div');
        orgRow.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;';
        ORGANISMS.forEach(function (o) {
          var ob = makeBtn(doc, 'org-' + o.id, o.vi, o.en, { active: state.orgId === o.id });
          ob.onclick = function () { state.orgId = o.id; state.selectedThing = 'o2'; state.feedback = null; render(); };
          orgRow.appendChild(ob);
        });
        rootDiv.appendChild(orgRow);

        var svgWrap = doc.createElement('div');
        renderDiagram(svgWrap);
        rootDiv.appendChild(svgWrap);

        var cardRow = doc.createElement('div');
        cardRow.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap;';
        var curMap = state.placed[state.orgId];
        cardsFor(state.orgId).forEach(function (t) {
          var doneSide = curMap[t.id];
          var cb = makeBtn(doc, 'card-' + t.id, t.vi, t.en, {
            active: state.selectedThing === t.id,
            bg: doneSide ? '#dcfce7' : '#ffffff',
            border: doneSide ? '#15803d' : '#cbd5e1'
          });
          cb.onclick = function () { state.selectedThing = t.id; state.feedback = null; render(); };
          cardRow.appendChild(cb);
        });
        rootDiv.appendChild(cardRow);

        var actRow = doc.createElement('div');
        actRow.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;';
        var sides = [
          { id: 'in', vi: 'Lấy vào', en: 'Taken in', bg: '#15803d', border: '#15803d' },
          { id: 'out', vi: 'Thải ra', en: 'Given out', bg: '#b45309', border: '#b45309' },
          { id: 'none', vi: 'Cả hai đều không', en: 'Neither', bg: '#475569', border: '#475569' }
        ];
        sides.forEach(function (sd) {
          var sb = makeBtn(doc, 'place-' + sd.id, sd.vi, sd.en, { bg: sd.bg, border: sd.border, dark: true });
          sb.onclick = function () {
            var ok = check(state.orgId, state.selectedThing, sd.id);
            if (ok) {
              state.placed[state.orgId][state.selectedThing] = check(state.orgId, state.selectedThing, 'in') && check(state.orgId, state.selectedThing, 'out') ? 'both' : sd.id;
              var pr = praise(ORGANISMS.filter(function (o) { return o.id === state.orgId; })[0], thingById(state.selectedThing), sd.id);
              state.feedback = { ok: true, vi: pr.vi, en: pr.en };
              if (!state.doneAnimal && countCorrect('animal') >= 5) {
                state.doneAnimal = true;
                if (ctx && ctx.done) ctx.done('t-animal');
              }
              if (!state.donePlant && countCorrect('plant') >= 5) {
                state.donePlant = true;
                if (ctx && ctx.done) ctx.done('t-plant');
              }
            } else {
              var h = organHint(state.orgId, state.selectedThing);
              state.feedback = { ok: false, vi: h.vi, en: h.en };
            }
            render();
          };
          actRow.appendChild(sb);
        });
        rootDiv.appendChild(actRow);

        if (state.feedback) {
          var fb = doc.createElement('div');
          fb.style.cssText = 'padding:10px 12px;border-radius:10px;font-weight:600;background:' +
            (state.feedback.ok ? '#dcfce7' : '#fef3c7') + ';color:#1e293b;';
          fb.appendChild(biSpan(doc, state.feedback.vi, state.feedback.en, false));
          rootDiv.appendChild(fb);
        }
      } else {
        var pBox = doc.createElement('div');
        pBox.style.cssText = 'padding:12px;border-radius:12px;background:#f8fafc;border:1px solid #cbd5e1;';
        pBox.appendChild(biSpan(doc, 'Ban đêm không có ánh sáng, cây có lấy khí ô-xi không? Con đoán trước rồi xem sơ đồ.',
          'At night without sunlight, does a plant take in oxygen? Predict first, then view the diagram.', false));
        rootDiv.appendChild(pBox);

        var predRow = doc.createElement('div');
        predRow.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;';
        var preds = [
          { id: 'yes', vi: 'Có, cây vẫn lấy khí ô-xi', en: 'Yes, it takes in oxygen' },
          { id: 'no', vi: 'Không, cây ngừng lấy khí', en: 'No, it stops taking gas' },
          { id: 'co2', vi: 'Chỉ lấy khí các-bô-níc', en: 'Only carbon dioxide' }
        ];
        preds.forEach(function (pr) {
          var pb = makeBtn(doc, 'pred-' + pr.id, pr.vi, pr.en, { active: state.predChoice === pr.id });
          pb.onclick = function () { state.predChoice = pr.id; render(); };
          predRow.appendChild(pb);
        });
        rootDiv.appendChild(predRow);

        var revBtn = makeBtn(doc, 'pred-reveal', 'Xem sơ đồ ban đêm', 'View night diagram', {
          bg: state.predChoice ? '#15803d' : '#94a3b8',
          border: state.predChoice ? '#15803d' : '#94a3b8',
          dark: true
        });
        revBtn.onclick = function () {
          if (!state.predChoice) return;
          state.predRevealed = true;
          if (!state.donePredict) {
            state.donePredict = true;
            if (ctx && ctx.done) ctx.done('t-predict');
          }
          render();
        };
        rootDiv.appendChild(revBtn);

        if (state.predRevealed) {
          var diag = doc.createElement('div');
          renderPredictDiagram(diag);
          rootDiv.appendChild(diag);
          var note = doc.createElement('div');
          note.style.cssText = 'padding:10px 12px;border-radius:10px;background:#e0f2fe;color:#1e293b;font-weight:600;';
          note.appendChild(biSpan(doc, 'Ban đêm cây vẫn hô hấp: lấy khí ô-xi và thải khí các-bô-níc như động vật.',
            'At night, plants still respire: taking in oxygen and giving out carbon dioxide just like animals.', false));
          rootDiv.appendChild(note);
        }
      }

      host.appendChild(rootDiv);
    }

    render();
    if (ctx && ctx.onLang) ctx.onLang(function () { render(); });
  }

  mount.model = model;
  KL.registerWidget('s4-body-exchange/arrows', mount);
})(typeof window !== 'undefined' ? window : globalThis);
