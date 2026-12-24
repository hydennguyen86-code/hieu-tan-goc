/* [Gemini] c8-fertilizers/npk-reader — Đọc ba chỉ số % khối lượng quy đổi N, P₂O₅, K₂O trên bao phân NPK */
(function (root) {
  'use strict';
  var KL = root.KL;

  /* No state may show 20% or 10 kg: c8fe-p4 asks for 50 kg x 20%. 6-12-24 is not the last button on purpose. */
  var PRESETS = [
    {
      id: '12-12-17',
      label: 'NPK 12-12-17',
      n: 12, p: 12, k: 17,
      noteVi: 'Số N và số P₂O₅ bằng nhau, số K₂O lớn hơn.',
      noteEn: 'The N and P₂O₅ numbers are equal; the K₂O number is larger.'
    },
    {
      id: '6-12-24',
      label: 'NPK 6-12-24',
      n: 6, p: 12, k: 24,
      noteVi: 'Ba số tăng dần từ N đến K₂O.',
      noteEn: 'The numbers go up from N to K₂O.'
    },
    {
      id: '16-16-8',
      label: 'NPK 16-16-8',
      n: 16, p: 16, k: 8,
      noteVi: 'Số N và số P₂O₅ bằng nhau, số K₂O nhỏ hơn.',
      noteEn: 'The N and P₂O₅ numbers are equal; the K₂O number is smaller.'
    }
  ];

  var BAG_WEIGHTS = [25, 50];

  function findPreset(id) {
    for (var i = 0; i < PRESETS.length; i++) {
      if (PRESETS[i].id === id) return PRESETS[i];
    }
    return PRESETS[0];
  }

  function nutrientKg(bagKg, pct) {
    return Math.round(bagKg * pct) / 100;
  }

  function bagBreakdown(bagKg, nPct, pPct, kPct) {
    var nKg = nutrientKg(bagKg, nPct);
    var pKg = nutrientKg(bagKg, pPct);
    var kKg = nutrientKg(bagKg, kPct);
    var otherKg = Math.round((bagKg - nKg - pKg - kKg) * 100) / 100;
    return { nKg: nKg, pKg: pKg, kKg: kKg, otherKg: otherKg };
  }

  function fmtVi(v) {
    return String(v).replace('.', ',');
  }

  function richestK() {
    return PRESETS.reduce(function (best, p) { return p.k > best.k ? p : best; }).id;
  }

  /** state.seen: 'blend:kg' pairs shown so far; state.claimed: the blend confirmed as richest in K₂O. */
  function tasksDone(state) {
    var seen = (state && state.seen) || {};
    var out = {};
    if (seen['16-16-8:50']) out['t-16168'] = true;
    if (state && state.claimed === richestK()) out['t-highk'] = true;
    if (PRESETS.some(function (p) { return seen[p.id + ':25'] && seen[p.id + ':50']; })) out['t-25kg'] = true;
    return out;
  }

  function npkReader(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, svg = KL.svg, el = svg.el;
    /* opened: blends looked at since the last wrong confirmation (null = no wrong one, the button is free) */
    var state = { presetId: '12-12-17', bagKg: 50, seen: { '12-12-17:50': true }, claimed: null, opened: null };
    var reported = {};

    var board = svg.create(400, 240, {});
    var readout = h('p.wk-msg', { 'aria-live': 'polite', 'data-role': 'readout' });
    var verdict = h('p.wk-msg', { 'aria-live': 'polite', 'data-role': 'verdict' });

    function checkTasks() {
      var done = tasksDone(state);
      Object.keys(done).forEach(function (id) {
        if (done[id] && !reported[id]) {
          reported[id] = true;
          ctx.done(id);
        }
      });
    }

    function put(node, text) { KL.ui.clear(node); node.appendChild(bi(text)); }

    function show() {
      state.seen[state.presetId + ':' + state.bagKg] = true;
      checkTasks();
      draw();
    }

    function locked() {
      return !!state.opened && PRESETS.some(function (p) { return !state.opened[p.id]; });
    }

    var pBtns = PRESETS.map(function (item) {
      return h('button', {
        type: 'button', 'data-value': item.id,
        onclick: function () {
          state.presetId = item.id;
          if (state.opened) state.opened[item.id] = true;
          if (state.claimed !== richestK()) {
            state.claimed = null;
            tell();
          }
          show();
        }
      }, [item.label]);
    });

    var wBtns = BAG_WEIGHTS.map(function (w) {
      return h('button', {
        type: 'button', 'data-value': String(w),
        onclick: function () { state.bagKg = w; show(); }
      }, [w + ' kg']);
    });

    var claimBtn = h('button.wk-btn', {
      type: 'button', 'data-role': 'claim',
      onclick: function () {
        if (state.claimed === richestK() || locked()) return;
        state.claimed = state.presetId;
        state.opened = state.claimed === richestK() ? null : {};
        checkTasks();
        tell();
      }
    }, [bi({ vi: 'Bao này có % K₂O cao nhất', en: 'This bag has the highest % K₂O' })]);

    function tell() {
      var ks = PRESETS.map(function (p) { return p.k + '%'; });
      claimBtn.setAttribute('aria-disabled', locked() || state.claimed === richestK() ? 'true' : 'false');
      if (state.claimed === richestK()) {
        put(verdict, {
          vi: 'Đúng, đó là NPK ' + state.claimed + '. Ba bao có K₂O lần lượt là ' + ks.join(', ') + '.',
          en: 'Right, it is NPK ' + state.claimed + '. The three bags have K₂O of ' + ks.join(', ') + ' in turn.'
        });
      } else if (locked()) {
        put(verdict, {
          vi: 'Chưa phải bao đó. Mở lại cả ba bao để so K₂O rồi xác nhận lần nữa.',
          en: 'Not that one. Open all three bags again to compare K₂O, then confirm once more.'
        });
      } else {
        put(verdict, {
          vi: 'Bao nào có phần trăm K₂O cao nhất? Mở bao đó rồi bấm nút xác nhận.',
          en: 'Which bag has the highest percentage of K₂O? Open it, then press the confirm button.'
        });
      }
    }

    /* The same text in both languages, or a pair when the decimal mark differs */
    function kgLabel(v, y) {
      return svg.biText(386, y, { vi: fmtVi(v) + ' kg', en: v + ' kg' }, { size: 23, anchor: 'end', weight: 800, fill: '#334155' });
    }
    function label(x, y, text, fill, anchor) {
      return el('text', { x: x, y: y, 'text-anchor': anchor || 'middle', fill: fill, 'font-size': 22, 'font-weight': 800 }, [text]);
    }

    function draw() {
      var p = findPreset(state.presetId);
      var b = bagBreakdown(state.bagKg, p.n, p.p, p.k);
      pBtns.forEach(function (btn, i) { btn.setAttribute('aria-pressed', state.presetId === PRESETS[i].id ? 'true' : 'false'); });
      wBtns.forEach(function (btn, i) { btn.setAttribute('aria-pressed', state.bagKg === BAG_WEIGHTS[i] ? 'true' : 'false'); });

      KL.ui.clear(board);
      board.setAttribute('aria-label', KL.i18n.plain({
        vi: 'Bao ' + p.label + ' nặng ' + state.bagKg + ' kg và ba thanh phần trăm: N ' + p.n + '%, P₂O₅ ' + p.p + '%, K₂O ' + p.k + '%',
        en: state.bagKg + ' kg bag of ' + p.label + ' and three percentage bars: N ' + p.n + '%, P₂O₅ ' + p.p + '%, K₂O ' + p.k + '%'
      }));
      board.appendChild(el('rect', { width: 400, height: 240, rx: 14, fill: '#f8fafc' }));
      board.appendChild(el('rect', { x: 12, y: 18, width: 104, height: 206, rx: 12, fill: '#dcfce7', stroke: '#15803d', 'stroke-width': 3 }));
      board.appendChild(label(64, 66, 'NPK', '#15803d'));
      board.appendChild(label(64, 122, p.id, '#14532d'));
      board.appendChild(label(64, 178, state.bagKg + ' kg', '#166534'));

      /* name and percentage above the bar, kilograms on the right; 9 units for each 1% */
      [
        { label: 'N', pct: p.n, kg: b.nKg, fill: '#22c55e' },
        { label: 'P₂O₅', pct: p.p, kg: b.pKg, fill: '#f59e0b' },
        { label: 'K₂O', pct: p.k, kg: b.kKg, fill: '#8b5cf6' }
      ].forEach(function (r, i) {
        var y = 18 + i * 72;
        board.appendChild(label(130, y + 20, r.label + ': ' + r.pct + '%', '#0f172a', 'start'));
        board.appendChild(kgLabel(r.kg, y + 20));
        board.appendChild(el('rect', { class: 'npk', x: 130, y: y + 32, width: r.pct * 9, height: 22, rx: 5, fill: r.fill }));
      });

      put(readout, {
        vi: p.label + ', bao ' + state.bagKg + ' kg: ' + fmtVi(b.nKg) + ' kg N, ' + fmtVi(b.pKg) + ' kg P₂O₅, ' + fmtVi(b.kKg) + ' kg K₂O (P₂O₅ và K₂O là số quy đổi). ' + p.noteVi,
        en: p.label + ', ' + state.bagKg + ' kg bag: ' + b.nKg + ' kg N, ' + b.pKg + ' kg P₂O₅, ' + b.kKg + ' kg K₂O (P₂O₅ and K₂O are equivalents). ' + p.noteEn
      });
    }

    host.appendChild(board);
    host.appendChild(h('div.wk-controls', null, [h('div.wk-seg', { role: 'group', 'data-role': 'blend', 'aria-label': 'Chọn loại phân NPK / Choose the NPK blend' }, pBtns)]));
    host.appendChild(h('div.wk-controls', null, [h('div.wk-seg', { role: 'group', 'data-role': 'mass', 'aria-label': 'Chọn khối lượng bao / Choose the bag mass' }, wBtns)]));
    host.appendChild(readout);
    host.appendChild(h('div.wk-controls', null, [claimBtn]));
    host.appendChild(verdict);
    draw();
    tell();
  }

  npkReader.model = {
    PRESETS: PRESETS,
    BAG_WEIGHTS: BAG_WEIGHTS,
    nutrientKg: nutrientKg,
    bagBreakdown: bagBreakdown,
    tasksDone: tasksDone
  };

  KL.registerWidget('c8-fertilizers/npk-reader', npkReader);
})(typeof window === 'undefined' ? globalThis : window);
