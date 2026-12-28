/* CHỜ ĐỐI CHIẾU SGK
 * s4-light — Thí nghiệm ánh sáng đi thẳng và bóng của vật trên tường (Khoa học lớp 4)
 * Nguồn tham khảo phạm vi: Chương trình GDPT 2018 môn Khoa học lớp 4 (TT 32/2018/TT-BGDĐT).
 * Widget biên soạn mới 100%, tính bóng bằng tam giác đồng dạng, mũi tên ánh sáng đi từ đèn ra.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var CY = 104;
  var OBJ_X = 200;
  var OBJ_H = 40;
  var WALL_X = 340;

  var POSITIONS = [
    { id: 'far',  lampX: 60,  vi: 'Xa vật',  en: 'Far' },
    { id: 'mid',  lampX: 100, vi: 'Giữa',    en: 'Middle' },
    { id: 'near', lampX: 130, vi: 'Gần vật', en: 'Near' }
  ];

  var MATERIALS = [
    { id: 'cardboard', vi: 'Bìa cứng',      en: 'Cardboard',     kind: 'opaque',      fill: '#b45309', stroke: '#78350f', shadowOpacity: 0.85 },
    { id: 'frosted',   vi: 'Giấy bóng mờ',  en: 'Tracing paper', kind: 'translucent', fill: '#cbd5e1', stroke: '#64748b', shadowOpacity: 0.35 },
    { id: 'glass',     vi: 'Kính trong',    en: 'Clear glass',   kind: 'transparent', fill: '#e0f2fe', stroke: '#0284c7', shadowOpacity: 0 }
  ];

  /** Similar-triangles shadow model: returns exact shadow height and top/bottom ray coordinates. */
  function shadow(lampX, objectX, objectH, wallX, centerY) {
    var cy = typeof centerY === 'number' ? centerY : CY;
    var d1 = objectX - lampX;
    var d2 = wallX - lampX;
    var height = (objectH * d2) / d1;
    var topY = cy - height / 2;
    var botY = cy + height / 2;
    return {
      height: height,
      topY: topY,
      botY: botY,
      topRay: [
        { x: lampX, y: cy },
        { x: objectX, y: cy - objectH / 2 },
        { x: wallX, y: topY }
      ],
      botRay: [
        { x: lampX, y: cy },
        { x: objectX, y: cy + objectH / 2 },
        { x: wallX, y: botY }
      ]
    };
  }

  function findPos(id) {
    for (var i = 0; i < POSITIONS.length; i++) if (POSITIONS[i].id === id) return POSITIONS[i];
    return POSITIONS[0];
  }
  function findMat(id) {
    for (var i = 0; i < MATERIALS.length; i++) if (MATERIALS[i].id === id) return MATERIALS[i];
    return MATERIALS[0];
  }

  function bi(vi, en) { return { vi: vi, en: en }; }
  function say(vi, en) {
    if (KL && KL.speak && typeof KL.speak.say === 'function') {
      KL.speak.say(bi(vi, en));
    }
  }

  var cssInjected = false;
  function ensureCss() {
    if (cssInjected || typeof document === 'undefined' || !document.head) return;
    cssInjected = true;
    var st = document.createElement('style');
    st.textContent =
      '.s4l-wrap{background:#f8fafc;border:2px solid #cbd5e1;border-radius:16px;padding:14px;font-family:inherit}' +
      '.s4l-tabs{display:flex;gap:8px;margin-bottom:10px;flex-wrap:wrap}' +
      '.s4l-tab{min-height:56px;padding:8px 14px;border-radius:12px;border:2px solid #cbd5e1;background:#fff;color:#0f172a;font-weight:700;cursor:pointer;flex:1}' +
      '.s4l-tab.on{background:#0369a1;border-color:#0369a1;color:#fff}' +
      '.s4l-tab.on .bi > .en{color:#fff !important}' +
      '.s4l-stage{background:#fff;border:1.5px solid #cbd5e1;border-radius:12px;padding:6px;margin-bottom:10px;text-align:center}' +
      '.s4l-stage svg{max-width:100%;height:auto;display:block;margin:0 auto}' +
      '.s4l-status{background:#eff6ff;border:1.5px solid #93c5fd;border-radius:10px;padding:10px 12px;margin-bottom:10px;font-weight:700;color:#0f172a}' +
      '.s4l-status.ok{background:#dcfce7;border-color:#16a34a;color:#14532d}' +
      '.s4l-status.warn{background:#ffedd5;border-color:#ea580c;color:#7c2d12}' +
      '.s4l-row{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px}' +
      '.s4l-row > button{flex:1}' +
      '.s4l-btn{min-height:56px;padding:8px 10px;border-radius:12px;border:2px solid #cbd5e1;background:#fff;color:#0f172a;font-weight:700;cursor:pointer}' +
      '.s4l-btn.on{background:#0284c7;border-color:#0284c7;color:#fff}' +
      '.s4l-btn.on .bi > .en{color:#fff !important}' +
      '.s4l-btn.primary{background:#15803d;border-color:#15803d;color:#fff}' +
      '.s4l-btn.primary .bi > .en{color:#fff !important}' +
      '.s4l-btn.dark{background:#1e293b;border-color:#1e293b;color:#fff}' +
      '.s4l-btn.dark .bi > .en{color:#fff !important}' +
      '.s4l-sub{font-weight:700;margin:6px 0;color:#334155}';
    document.head.appendChild(st);
  }

  /** Draw a small directional arrowhead along segment (x1,y1)->(x2,y2) at fraction t */
  function addArrowHead(svg, x1, y1, x2, y2, t, color) {
    var mx = x1 + (x2 - x1) * t;
    var my = y1 + (y2 - y1) * t;
    var dx = x2 - x1, dy = y2 - y1;
    var len = Math.sqrt(dx * dx + dy * dy) || 1;
    dx /= len; dy /= len;
    var s = 8;
    var p1x = mx - dx * s - dy * (s * 0.55);
    var p1y = my - dy * s + dx * (s * 0.55);
    var p2x = mx - dx * s + dy * (s * 0.55);
    var p2y = my - dy * s - dx * (s * 0.55);
    svg.appendChild(KL.svg.el('polygon', {
      points: mx.toFixed(1) + ',' + my.toFixed(1) + ' ' + p1x.toFixed(1) + ',' + p1y.toFixed(1) + ' ' + p2x.toFixed(1) + ',' + p2y.toFixed(1),
      fill: color,
      'data-ray-dir': 'right'
    }));
  }

  function buildShadowSvg(lampX, matId, opts) {
    var o = opts || {};
    var objX = o.objX || OBJ_X;
    var mat = findMat(matId);
    var sh = shadow(lampX, objX, OBJ_H, WALL_X, CY);
    var svg = KL.svg.create(400, 238, { role: 'img' });
    svg.setAttribute('data-role', o.role || 'shadow-stage');
    svg.setAttribute('data-lamp-x', String(lampX));
    svg.setAttribute('data-material', mat.id);
    svg.setAttribute('data-shadow-h', String(Math.round(sh.height)));

    // Background & floor
    svg.appendChild(KL.svg.el('rect', { x: 0, y: 0, width: 400, height: 238, rx: 12, fill: '#f8fafc' }));
    svg.appendChild(KL.svg.el('line', { x1: 16, y1: 186, x2: 384, y2: 186, stroke: '#94a3b8', 'stroke-width': 2 }));

    // Light reaches the object; behind it: dark for cardboard, faint for tracing paper, bright for clear glass
    svg.appendChild(KL.svg.el('polygon', {
      points: lampX + ',' + CY + ' ' + objX + ',' + (CY - OBJ_H / 2) + ' ' + objX + ',' + (CY + OBJ_H / 2),
      fill: '#fef08a', opacity: '0.6'
    }));
    svg.appendChild(KL.svg.el('polygon', {
      points: objX + ',' + (CY - OBJ_H / 2) + ' ' + WALL_X + ',' + sh.topY.toFixed(1) + ' ' + WALL_X + ',' + sh.botY.toFixed(1) + ' ' + objX + ',' + (CY + OBJ_H / 2),
      fill: mat.kind === 'opaque' ? '#475569' : '#fef08a',
      opacity: mat.kind === 'opaque' ? '0.25' : (mat.kind === 'transparent' ? '0.6' : '0.3'),
      'data-behind': mat.kind
    }));

    // Wall on right
    svg.appendChild(KL.svg.el('rect', { x: WALL_X, y: 18, width: 22, height: 168, rx: 4, fill: '#e2e8f0', stroke: '#475569', 'stroke-width': 2 }));

    // Shadow band on wall (only when opaque or translucent)
    if (mat.shadowOpacity > 0) {
      svg.appendChild(KL.svg.el('rect', {
        x: WALL_X - 2,
        y: sh.topY.toFixed(1),
        width: 12,
        height: sh.height.toFixed(1),
        rx: 2,
        fill: '#0f172a',
        opacity: String(mat.shadowOpacity),
        'data-shadow-bar': '1'
      }));
    }

    // Two straight light rays grazing object top and bottom, arrows pointing lamp -> wall
    svg.appendChild(KL.svg.el('line', {
      x1: lampX, y1: CY, x2: WALL_X, y2: sh.topY.toFixed(1),
      stroke: '#f59e0b', 'stroke-width': 2.5, 'data-ray': 'top'
    }));
    svg.appendChild(KL.svg.el('line', {
      x1: lampX, y1: CY, x2: WALL_X, y2: sh.botY.toFixed(1),
      stroke: '#f59e0b', 'stroke-width': 2.5, 'data-ray': 'bottom'
    }));
    addArrowHead(svg, lampX, CY, WALL_X, sh.topY, 0.36, '#d97706');
    addArrowHead(svg, lampX, CY, WALL_X, sh.botY, 0.36, '#d97706');

    // Middle ray passes through transparent or translucent material
    if (mat.kind !== 'opaque') {
      svg.appendChild(KL.svg.el('line', {
        x1: lampX, y1: CY, x2: WALL_X, y2: CY,
        stroke: '#f59e0b', 'stroke-width': mat.kind === 'transparent' ? 2.5 : 1.8,
        'stroke-dasharray': mat.kind === 'transparent' ? '' : '5 4',
        'data-ray': 'middle'
      }));
      addArrowHead(svg, lampX, CY, WALL_X, CY, 0.72, '#d97706');
    }

    // Object
    svg.appendChild(KL.svg.el('rect', {
      x: objX - 6, y: CY - OBJ_H / 2, width: 12, height: OBJ_H, rx: 3,
      fill: mat.fill, stroke: mat.stroke, 'stroke-width': 2,
      opacity: mat.kind === 'transparent' ? '0.6' : '1'
    }));

    // Torch / lamp at lampX
    svg.appendChild(KL.svg.el('rect', { x: lampX - 34, y: CY - 10, width: 26, height: 20, rx: 4, fill: '#0284c7', stroke: '#0f172a', 'stroke-width': 2 }));
    svg.appendChild(KL.svg.el('polygon', {
      points: (lampX - 8) + ',' + (CY - 12) + ' ' + lampX + ',' + (CY - 15) + ' ' + lampX + ',' + (CY + 15) + ' ' + (lampX - 8) + ',' + (CY + 12),
      fill: '#facc15', stroke: '#0f172a', 'stroke-width': 1.8
    }));

    // Labels at bottom
    var none = mat.shadowOpacity === 0;
    var lv = KL.svg.el('text', { 'class': 'vi', x: 200, y: 208, 'text-anchor': 'middle', 'font-size': 20, 'font-weight': 700, fill: '#334155' });
    lv.textContent = mat.vi + (none ? ': không có bóng tối' : ': bóng cao ' + Math.round(sh.height));
    var le = KL.svg.el('text', { 'class': 'en', x: 200, y: 228, 'text-anchor': 'middle', 'font-size': 16, 'font-weight': 600, fill: '#475569' });
    le.textContent = mat.en + (none ? ': no dark shadow' : ': shadow height ' + Math.round(sh.height));
    svg.appendChild(KL.svg.el('g', { 'class': 'bi-svg' }, [lv, le]));

    return svg;
  }

  function mount(el, ctx) {
    ensureCss();
    var h = KL.ui.h;
    var state = {
      tab: 'lab',
      posId: 'mid',
      matId: 'cardboard',
      matsSeen: { cardboard: true },
      orderPick: [], // ['far', 'mid', 'near']
      orderDone: false,
      status: bi(
        'Dời đèn pin xa hay gần vật, thử đổi 3 chất liệu rồi xếp thứ tự từ bóng nhỏ tới bóng to.',
        'Move the torch closer or farther, try all 3 materials, then order shadows from small to big.'
      ),
      statusKind: '',
      predGuess: null, // 'bigger' | 'smaller' | 'same'
      predRan: false
    };

    function checkTasks() {
      if (!ctx || typeof ctx.done !== 'function') return;
      if (state.matsSeen.cardboard && state.matsSeen.frosted && state.matsSeen.glass) {
        ctx.done('test-materials');
      }
      if (state.orderDone) {
        ctx.done('order-shadows');
      }
    }

    function renderLab() {
      var pos = findPos(state.posId);
      var stage = h('div', { 'class': 's4l-stage' }, [buildShadowSvg(pos.lampX, state.matId, { role: 'shadow-stage' })]);
      var statusBox = h('div', { 'class': 's4l-status' + (state.statusKind ? ' ' + state.statusKind : ''), 'data-role': 'status' }, [KL.ui.bi(state.status)]);

      var posRow = h('div', { 'class': 's4l-row' }, POSITIONS.map(function (p) {
        return h('button', {
          type: 'button',
          'class': 's4l-btn' + (state.posId === p.id ? ' on' : ''),
          'data-role': 'pos-' + p.id,
          onclick: function () {
            state.posId = p.id;
            state.statusKind = '';
            var sh = shadow(p.lampX, OBJ_X, OBJ_H, WALL_X, CY);
            state.status = state.matId === 'glass' ? bi(
              'Kính trong không tạo bóng tối. Con đổi sang bìa cứng để so chiều cao của bóng nhé.',
              'Clear glass leaves no dark shadow. Switch to cardboard to compare shadow heights.'
            ) : bi(
              'Đèn ở vị trí ' + p.vi.toLowerCase() + ' — chiều cao bóng trên tường là ' + Math.round(sh.height) + ' đơn vị.',
              'Torch at ' + p.en.toLowerCase() + ' — shadow height on the wall is ' + Math.round(sh.height) + ' units.'
            );
            say(state.status.vi, state.status.en);
            render();
          }
        }, [KL.ui.bi(bi('Đèn: ' + p.vi, 'Lamp: ' + p.en))]);
      }));

      var matRow = h('div', { 'class': 's4l-row' }, MATERIALS.map(function (m) {
        return h('button', {
          type: 'button',
          'class': 's4l-btn' + (state.matId === m.id ? ' on' : ''),
          'data-role': 'mat-' + m.id,
          onclick: function () {
            state.matId = m.id;
            state.matsSeen[m.id] = true;
            state.statusKind = '';
            if (m.kind === 'opaque') {
              state.status = bi('Bìa cứng chặn ánh sáng nên tạo bóng tối rõ trên tường.', 'Cardboard blocks light and casts a clear dark shadow.');
            } else if (m.kind === 'translucent') {
              state.status = bi('Giấy bóng mờ cho một phần ánh sáng đi qua nên bóng nhạt hơn.', 'Tracing paper lets some light through, making a faint shadow.');
            } else {
              state.status = bi('Kính trong cho ánh sáng đi thẳng qua nên không tạo bóng tối.', 'Clear glass lets light pass straight through with no dark shadow.');
            }
            checkTasks();
            say(state.status.vi, state.status.en);
            render();
          }
        }, [KL.ui.bi(bi(m.vi, m.en))]);
      }));

      // Ordering 3 shadow sizes from smallest to largest (with cardboard)
      var orderTitle = h('div', { 'class': 's4l-sub' }, [KL.ui.bi(bi(
        'Xếp 3 vị trí đèn theo thứ tự từ bóng NHỎ nhất tới bóng TO nhất (' + state.orderPick.length + '/3):',
        'Tap the 3 lamp positions from SMALLEST shadow to BIGGEST shadow (' + state.orderPick.length + '/3):'
      ))]);

      // Not in the answer order, so tapping left to right does not solve it
      var orderRow = h('div', { 'class': 's4l-row' }, ['mid', 'near', 'far'].map(findPos).map(function (p) {
        var pickedIdx = state.orderPick.indexOf(p.id);
        return h('button', {
          type: 'button',
          'class': 's4l-btn' + (pickedIdx >= 0 ? ' primary' : ''),
          'data-role': 'order-' + p.id,
          onclick: function () {
            if (state.orderPick.length >= 3) state.orderPick = [];
            if (state.orderPick.indexOf(p.id) < 0) state.orderPick.push(p.id);
            if (state.orderPick.length === 3) {
              if (state.orderPick[0] === 'far' && state.orderPick[1] === 'mid' && state.orderPick[2] === 'near') {
                state.orderDone = true;
                state.statusKind = 'ok';
                state.status = bi('Chính xác! Xa vật bóng nhỏ nhất, giữa vừa, gần vật bóng to nhất.', 'Spot on! Far gives the smallest shadow, middle medium, near the biggest.');
                checkTasks();
              } else {
                state.orderDone = false;
                state.statusKind = 'warn';
                state.status = bi('Thứ tự chưa đúng. Con bấm thử lại các nút Đèn ở trên để so chiều cao bóng rồi xếp lại nhé.', 'Not in order yet. Check the shadow heights with the Lamp buttons above and try again.');
                state.orderPick = [];
              }
            } else {
              state.statusKind = '';
              state.status = bi('Đã chọn bước ' + state.orderPick.length + ': ' + p.vi + '. Chọn tiếp vị trí tiếp theo.', 'Picked step ' + state.orderPick.length + ': ' + p.en + '. Pick the next one.');
            }
            say(state.status.vi, state.status.en);
            render();
          }
        }, [KL.ui.bi(bi(pickedIdx >= 0 ? (pickedIdx + 1) + '. ' + p.vi : p.vi, pickedIdx >= 0 ? (pickedIdx + 1) + '. ' + p.en : p.en))]);
      }));

      return h('div', {}, [stage, statusBox, posRow, matRow, orderTitle, orderRow]);
    }

    function renderPredict() {
      // Lamp stays at 60; the card moves from 160 to 260, so the shadow goes from 112 to 56
      var stage = h('div', { 'class': 's4l-stage' }, [buildShadowSvg(60, 'cardboard', { role: 'predict-stage', objX: state.predRan ? 260 : 160 })]);
      var promptBox = h('div', { 'class': 's4l-status', 'data-role': 'pred-prompt' }, [KL.ui.bi(bi(
        'Đèn pin đứng yên. Nếu đẩy tấm bìa ra xa đèn, về phía TƯỜNG, bóng trên tường sẽ thế nào?',
        'The torch stays still. If we move the card away from it, towards the WALL, what happens to the shadow?'
      ))]);

      var guesses = [
        { id: 'bigger',  vi: 'Bóng to ra',  en: 'Gets bigger' },
        { id: 'smaller', vi: 'Bóng nhỏ đi', en: 'Gets smaller' },
        { id: 'same',    vi: 'Bóng như cũ', en: 'Stays the same' }
      ];
      var guessRow = h('div', { 'class': 's4l-row' }, guesses.map(function (g) {
        return h('button', {
          type: 'button',
          'class': 's4l-btn' + (state.predGuess === g.id ? ' on' : ''),
          'data-role': 'pred-' + g.id,
          onclick: function () {
            state.predGuess = g.id;
            state.predRan = false;
            say('Con đoán: ' + g.vi, 'You guessed: ' + g.en);
            render();
          }
        }, [KL.ui.bi(bi(g.vi, g.en))]);
      }));

      var runBtn = h('button', {
        type: 'button',
        'class': 's4l-btn primary',
        'data-role': 'pred-run',
        disabled: !state.predGuess,
        onclick: function () {
          if (!state.predGuess) return;
          state.predRan = true;
          if (ctx && typeof ctx.done === 'function') ctx.done('predict-wall');
          var right = state.predGuess === 'smaller';
          say(
            right ? 'Đúng rồi! Tấm bìa ra xa đèn thì chắn ít tia sáng hơn, bóng nhỏ đi.'
                  : 'Con nhìn trên tường nhé: tấm bìa về gần tường thì bóng nhỏ đi.',
            right ? 'Correct! Farther from the torch, the card blocks fewer rays, so the shadow shrinks.'
                  : 'Look at the wall: with the card nearer the wall, the shadow gets smaller.'
          );
          render();
        }
      }, [KL.ui.bi(bi('Đẩy tấm bìa để xem', 'Move the card'))]);

      var out = [stage, promptBox, guessRow, h('div', { 'class': 's4l-row' }, [runBtn])];
      if (state.predRan) {
        var right = state.predGuess === 'smaller';
        out.push(h('div', { 'class': 's4l-status ' + (right ? 'ok' : 'warn'), 'data-role': 'pred-result' }, [KL.ui.bi(
          right
            ? bi('Đúng rồi! Tấm bìa ra xa đèn thì chắn ít tia sáng hơn, nên bóng từ 112 còn 56.', 'Correct! Farther from the torch, the card blocks fewer rays, so the shadow goes from 112 to 56.')
            : bi('Con nhìn trên tường: bóng từ 112 còn 56. Tấm bìa ra xa đèn thì chắn ít tia sáng hơn.', 'Look at the wall: the shadow goes from 112 to 56. Farther from the torch, the card blocks fewer rays.')
        )]));
      }
      return h('div', {}, out);
    }

    function render() {
      KL.ui.clear(el);
      var tabs = h('div', { 'class': 's4l-tabs' }, [
        h('button', {
          type: 'button',
          'class': 's4l-tab' + (state.tab === 'lab' ? ' on' : ''),
          'data-role': 'tab-lab',
          onclick: function () { state.tab = 'lab'; render(); }
        }, [KL.ui.bi(bi('Thí nghiệm bóng', 'Shadow lab'))]),
        h('button', {
          type: 'button',
          'class': 's4l-tab' + (state.tab === 'predict' ? ' on' : ''),
          'data-role': 'tab-predict',
          onclick: function () { state.tab = 'predict'; render(); }
        }, [KL.ui.bi(bi('Đoán trước', 'Predict'))])
      ]);
      el.appendChild(h('div', { 'class': 's4l-wrap' }, [tabs, state.tab === 'lab' ? renderLab() : renderPredict()]));
    }

    render();
  }

  mount.model = {
    POSITIONS: POSITIONS,
    MATERIALS: MATERIALS,
    OBJ_X: OBJ_X,
    OBJ_H: OBJ_H,
    WALL_X: WALL_X,
    CY: CY,
    shadow: shadow,
    buildShadowSvg: buildShadowSvg
  };

  KL.registerWidget('s4-light/shadow', mount);
})(typeof window !== 'undefined' ? window : globalThis);
