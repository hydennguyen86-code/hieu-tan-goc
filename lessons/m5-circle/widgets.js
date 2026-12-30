/* m5-circle/roll widget: roll a round object 1 full turn on a ruler marked in diameters
 * (1d, 2d, 3d + short remainder) at exact scale (track_px = 3.14 * diameter_px), then pick
 * the circumference; plus a Predict tab (doubling diameter doubles rolled track length).
 * Pure model exposed at KL.widgets['m5-circle/roll'].model.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var PI_APPROX = 3.14;
  var PX_PER_CM = 9;
  var TRACK_X0 = 42;

  function roundClean(x) {
    return Math.round(x * 10000) / 10000;
  }

  /** Circumference C = d × 3.14 using integer scaling to avoid floating-point noise. */
  function circumference(d) {
    if (typeof d !== 'number' || !isFinite(d) || d <= 0) throw new Error('invalid diameter: ' + d);
    return roundClean((Math.round(d * 100) * 314) / 10000);
  }

  /** Circumference from radius r: C = r × 2 × 3.14. */
  function circumferenceFromR(r) {
    if (typeof r !== 'number' || !isFinite(r) || r <= 0) throw new Error('invalid radius: ' + r);
    return circumference(roundClean(r * 2));
  }

  /** Area S = r × r × 3.14 using integer scaling to avoid floating-point noise. */
  function area(r) {
    if (typeof r !== 'number' || !isFinite(r) || r <= 0) throw new Error('invalid radius: ' + r);
    var r100 = Math.round(r * 100);
    return roundClean((r100 * r100 * 314) / 1000000);
  }

  function formatNum(x, mark) {
    var s = String(roundClean(x));
    var parts = s.split('.');
    var ip = parts[0], out = '';
    while (ip.length > 3) {
      out = ' ' + ip.slice(-3) + out;
      ip = ip.slice(0, -3);
    }
    return ip + out + (parts[1] ? mark + parts[1] : '');
  }

  function formatVi(x) { return formatNum(x, ','); }
  function formatEn(x) { return formatNum(x, '.'); }

  /** Scale geometry for drawing a rolled wheel: diameterPx and trackPx = 3.14 * diameterPx. */
  function rollGeometry(d) {
    var diameterPx = roundClean(d * PX_PER_CM);
    var radiusPx = roundClean(diameterPx / 2);
    var trackPx = roundClean(diameterPx * PI_APPROX);
    return {
      x0: TRACK_X0,
      x1: roundClean(TRACK_X0 + trackPx),
      diameterPx: diameterPx,
      radiusPx: radiusPx,
      trackPx: trackPx
    };
  }

  var OBJECTS = [
    {
      id: 'lid',
      name: { vi: 'Nắp hộp', en: 'Tin lid' },
      d: 4,
      r: 2,
      c: circumference(4),
      colour: '#f97316',
      fill: '#ffedd5',
      choices: [6.28, 12, 12.56]
    },
    {
      id: 'plate',
      name: { vi: 'Đĩa nhỏ', en: 'Small plate' },
      d: 5,
      r: 2.5,
      c: circumference(5),
      colour: '#0284c7',
      fill: '#e0f2fe',
      choices: [15.7, 7.85, 15]
    },
    {
      id: 'wheel',
      name: { vi: 'Bánh xe', en: 'Toy wheel' },
      d: 8,
      r: 4,
      c: circumference(8),
      colour: '#16a34a',
      fill: '#dcfce7',
      choices: [24, 25.12, 12.56]
    },
    {
      id: 'tray',
      name: { vi: 'Khay tròn', en: 'Round tray' },
      d: 10,
      r: 5,
      c: circumference(10),
      colour: '#7c3aed',
      fill: '#ede9fe',
      choices: [15.7, 30, 31.4]
    }
  ];

  var model = {
    PI_APPROX: PI_APPROX,
    PX_PER_CM: PX_PER_CM,
    TRACK_X0: TRACK_X0,
    OBJECTS: OBJECTS,
    roundClean: roundClean,
    circumference: circumference,
    circumferenceFromR: circumferenceFromR,
    area: area,
    formatVi: formatVi,
    formatEn: formatEn,
    rollGeometry: rollGeometry
  };

  function rollWidget(host, ctx) {
    var h = KL.ui.h;
    var bi = KL.ui.bi;
    var S = KL.svg;
    var el = S.el;

    KL.ui.addStyle('m5-circle-roll',
      '.m5c-lab{display:flex;flex-direction:column;gap:.75rem}' +
      '.m5c-row{display:flex;flex-wrap:wrap;gap:.5rem;align-items:center}' +
      '.m5c-btn{min-height:56px;min-width:56px;padding:.55rem .9rem;border-radius:12px;border:2px solid #cbd5e1;background:#fff;font-weight:700;cursor:pointer;font-size:1rem}' +
      '.m5c-btn:focus-visible{outline:3px solid #2563eb;outline-offset:2px}' +
      '.m5c-btn[aria-pressed="true"]{background:#dbeafe;border-color:#2563eb;color:#1e3a8a}' +
      '.m5c-btn.m5c-go{background:#ea580c;border-color:#c2410c;color:#fff}' +
      '.m5c-btn.m5c-go .bi > .en{color:#fff !important}' +
      '.m5c-btn.m5c-ok{background:#dcfce7;border-color:#16a34a;color:#14532d}' +
      '.m5c-btn.m5c-bad{background:#fee2e2;border-color:#dc2626;color:#7f1d1d}' +
      '.m5c-btn:disabled{opacity:.45;cursor:default}' +
      '.m5c-msg{padding:.65rem .85rem;border-radius:12px;background:#f8fafc;border:1.5px solid #cbd5e1;font-weight:600;line-height:1.45}' +
      '.m5c-badge{font-size:.95rem;font-weight:700;color:#475569}'
    );

    var st = {
      mode: 'roll',
      objIdx: 0,
      rolled: false,
      choice: null,
      state: 'idle',
      solved: {},
      predictGuess: null,
      predictRolled: false,
      predictState: 'idle'
    };

    var wrap = h('div', {
      class: 'm5c-lab',
      'data-role': 'roll-lab',
      'data-mode': st.mode,
      'data-obj': OBJECTS[0].id,
      'data-rolled': 'false',
      'data-state': 'idle',
      'data-predict-state': 'idle'
    }, []);
    host.appendChild(wrap);

    var modeRow = h('div', { class: 'm5c-row', role: 'group', 'data-role': 'mode-group' }, []);
    var objRow = h('div', { class: 'm5c-row', role: 'group', 'data-role': 'obj-group' }, []);
    var svg = S.create(400, 250, {
      alt: {
        vi: 'Hình tròn lăn một vòng trên thước đo theo đường kính',
        en: 'A circle rolling one full turn along a diameter ruler'
      }
    });
    svg.setAttribute('data-role', 'roll-svg');
    var actionRow = h('div', { class: 'm5c-row', 'data-role': 'action-row' }, []);
    var choiceRow = h('div', { class: 'm5c-row', role: 'group', 'data-role': 'choice-group' }, []);
    var msgBox = h('div', { class: 'm5c-msg', 'aria-live': 'polite', 'data-role': 'msg' }, []);
    var countBox = h('div', { class: 'm5c-badge', 'data-role': 'solved-count' }, []);

    wrap.appendChild(modeRow);
    wrap.appendChild(objRow);
    wrap.appendChild(svg);
    wrap.appendChild(actionRow);
    wrap.appendChild(choiceRow);
    wrap.appendChild(msgBox);
    wrap.appendChild(countBox);

    function speak(m) {
      if (KL.speak && KL.speak.say) KL.speak.say(m);
    }

    function setMsg(m, shouldSpeak) {
      KL.ui.clear(msgBox);
      msgBox.appendChild(bi(m));
      if (shouldSpeak) speak(m);
    }

    function solvedCount() {
      return Object.keys(st.solved).length;
    }

    function syncDataAttrs() {
      var obj = OBJECTS[st.objIdx];
      wrap.setAttribute('data-mode', st.mode);
      wrap.setAttribute('data-obj', obj.id);
      wrap.setAttribute('data-rolled', st.rolled ? 'true' : 'false');
      wrap.setAttribute('data-state', st.state);
      wrap.setAttribute('data-predict-guess', st.predictGuess === null ? '' : String(st.predictGuess));
      wrap.setAttribute('data-predict-rolled', st.predictRolled ? 'true' : 'false');
      wrap.setAttribute('data-predict-state', st.predictState);
    }

    function addSvgText(x, y, text, opts) {
      var o = opts || {};
      var node = el('text', {
        x: x,
        y: y,
        'text-anchor': o.anchor || 'middle',
        'font-size': o.size || 22,
        'font-weight': o.weight || 700,
        fill: o.fill || '#0f172a'
      });
      node.textContent = text;
      svg.appendChild(node);
      return node;
    }

    /** Vietnamese line with the English line under it (the page shows the reader's language). */
    function addBiText(x, y, vi, en, opts) {
      addSvgText(x, y, vi, opts).setAttribute('class', 'vi');
      addSvgText(x, y + 22, en, { size: 18, weight: 700, fill: opts.fill }).setAttribute('class', 'en');
    }

    function drawWheelAt(cx, cy, r, fill, stroke, markBottom) {
      var g = el('g', { 'data-role': 'wheel' });
      g.appendChild(el('circle', { cx: cx, cy: cy, r: r, fill: fill, stroke: stroke, 'stroke-width': 3 }));
      g.appendChild(el('line', { x1: cx - r, y1: cy, x2: cx + r, y2: cy, stroke: stroke, 'stroke-width': 2, 'stroke-dasharray': '4 3' }));
      g.appendChild(el('circle', { cx: cx, cy: cy, r: 3.5, fill: '#0f172a' }));
      if (markBottom) {
        g.appendChild(el('circle', { cx: cx, cy: cy + r, r: 4.5, fill: '#dc2626' }));
      }
      svg.appendChild(g);
    }

    function drawRollSvg() {
      S.clear(svg);
      var obj = OBJECTS[st.objIdx];
      var g = rollGeometry(obj.d);
      var baseY = 148;
      var cy = baseY - g.radiusPx;

      svg.appendChild(el('rect', { x: 0, y: 0, width: 400, height: 250, rx: 12, fill: '#f8fafc' }));

      // Title line
      addBiText(200, 26, obj.name.vi + ' (d = ' + formatVi(obj.d) + ' cm)', obj.name.en + ' (d = ' + formatEn(obj.d) + ' cm)', { size: 22, weight: 800, fill: '#0f172a' });

      // Ruler baseline
      svg.appendChild(el('line', { x1: 24, y1: baseY, x2: 382, y2: baseY, stroke: '#334155', 'stroke-width': 3 }));

      // Diameter ticks: 0, 1d, 2d, 3d
      for (var k = 0; k <= 3; k++) {
        var tx = roundClean(g.x0 + k * g.diameterPx);
        svg.appendChild(el('line', { x1: tx, y1: baseY - 6, x2: tx, y2: baseY + 12, stroke: '#475569', 'stroke-width': 2.5 }));
        addSvgText(tx, baseY + 34, k === 0 ? '0' : k + 'd', { size: 22, weight: 700, fill: '#334155' });
      }

      if (st.rolled) {
        // Rolled track exact length = 3.14 * diameterPx
        svg.appendChild(el('line', {
          x1: g.x0, y1: baseY, x2: g.x1, y2: baseY,
          stroke: '#dc2626', 'stroke-width': 6, 'stroke-linecap': 'round',
          'data-role': 'track'
        }));
        // Ghost wheel at start
        svg.appendChild(el('circle', {
          cx: g.x0, cy: cy, r: g.radiusPx,
          fill: 'none', stroke: '#94a3b8', 'stroke-width': 2, 'stroke-dasharray': '5 4'
        }));
        // Wheel at end of 1 full turn
        drawWheelAt(g.x1, cy, g.radiusPx, obj.fill, obj.colour, true);
        addBiText(200, 214, '3d và thêm một chút', '3d and a little more', { size: 22, weight: 800, fill: '#b91c1c' });
      } else {
        drawWheelAt(g.x0, cy, g.radiusPx, obj.fill, obj.colour, true);
        addSvgText(200, 212, 'd = ' + formatVi(obj.d) + ' cm', { size: 22, weight: 700, fill: '#475569' });
      }
    }

    function drawPredictSvg() {
      S.clear(svg);
      var g1 = rollGeometry(4);
      var g2 = rollGeometry(8);
      var y1 = 86;
      var y2 = 186;

      svg.appendChild(el('rect', { x: 0, y: 0, width: 400, height: 250, rx: 12, fill: '#f8fafc' }));
      addSvgText(200, 26, 'd = 4 cm  →  d = 8 cm', { size: 22, weight: 800, fill: '#0f172a' });

      svg.appendChild(el('line', { x1: 24, y1: y1, x2: 382, y2: y1, stroke: '#64748b', 'stroke-width': 2.5 }));
      svg.appendChild(el('line', { x1: 24, y1: y2, x2: 382, y2: y2, stroke: '#64748b', 'stroke-width': 2.5 }));

      if (st.predictRolled) {
        svg.appendChild(el('line', {
          x1: g1.x0, y1: y1, x2: g1.x1, y2: y1,
          stroke: '#ea580c', 'stroke-width': 6, 'stroke-linecap': 'round',
          'data-role': 'predict-track-1'
        }));
        svg.appendChild(el('line', {
          x1: g2.x0, y1: y2, x2: g2.x1, y2: y2,
          stroke: '#16a34a', 'stroke-width': 6, 'stroke-linecap': 'round',
          'data-role': 'predict-track-2'
        }));
        drawWheelAt(g1.x1, y1 - g1.radiusPx, g1.radiusPx, '#ffedd5', '#ea580c', true);
        drawWheelAt(g2.x1, y2 - g2.radiusPx, g2.radiusPx, '#dcfce7', '#16a34a', true);
        addBiText(110, y1 + 26, '12,56 cm', '12.56 cm', { size: 22, weight: 800, fill: '#c2410c' });
        addBiText(110, y2 + 28, '25,12 cm', '25.12 cm', { size: 22, weight: 800, fill: '#15803d' });
      } else {
        drawWheelAt(g1.x0, y1 - g1.radiusPx, g1.radiusPx, '#ffedd5', '#ea580c', true);
        drawWheelAt(g2.x0, y2 - g2.radiusPx, g2.radiusPx, '#dcfce7', '#16a34a', true);
        addSvgText(210, y1 - 8, 'd = 4 cm', { size: 22, weight: 700, fill: '#c2410c' });
        addSvgText(210, y2 - 16, 'd = 8 cm', { size: 22, weight: 700, fill: '#15803d' });
      }
    }

    function render(shouldSpeak, msgOverride) {
      syncDataAttrs();

      // Mode buttons
      KL.ui.clear(modeRow);
      [
        { id: 'roll', label: { vi: 'Lăn đo chu vi', en: 'Roll & measure' } },
        { id: 'predict', label: { vi: 'Đoán trước', en: 'Predict' } }
      ].forEach(function (m) {
        modeRow.appendChild(h('button', {
          type: 'button',
          class: 'm5c-btn',
          'data-role': 'mode-' + m.id,
          'aria-pressed': st.mode === m.id ? 'true' : 'false',
          onclick: function () {
            st.mode = m.id;
            var msg = m.id === 'roll'
              ? { vi: 'Con chọn đồ vật rồi bấm Lăn một vòng.', en: 'Pick an object and press Roll one turn.' }
              : { vi: 'Đường kính tăng gấp đôi từ 4 cm lên 8 cm. Con đoán vệt lăn dài gấp mấy lần rồi bấm Lăn kiểm tra.', en: 'The diameter doubles from 4 cm to 8 cm. Guess how many times longer the track is, then roll to check.' };
            render(true, msg);
          }
        }, [bi(m.label)]));
      });

      KL.ui.clear(objRow);
      KL.ui.clear(actionRow);
      KL.ui.clear(choiceRow);

      if (st.mode === 'roll') {
        OBJECTS.forEach(function (o, idx) {
          var isDone = !!st.solved[o.id];
          objRow.appendChild(h('button', {
            type: 'button',
            class: 'm5c-btn' + (isDone ? ' m5c-ok' : ''),
            'data-role': 'obj-' + o.id,
            'data-obj-id': o.id,
            'aria-pressed': st.objIdx === idx ? 'true' : 'false',
            onclick: function () {
              st.objIdx = idx;
              st.rolled = false;
              st.choice = null;
              st.state = 'idle';
              render(true, {
                vi: 'Đã chọn ' + o.name.vi.toLowerCase() + ' có đường kính ' + formatVi(o.d) + ' cm. Con bấm Lăn một vòng nhé.',
                en: 'Selected ' + o.name.en.toLowerCase() + ' with diameter ' + formatEn(o.d) + ' cm. Press Roll one turn.'
              });
            }
          }, [bi({
            vi: o.name.vi + ' (' + formatVi(o.d) + ' cm)',
            en: o.name.en + ' (' + formatEn(o.d) + ' cm)'
          })]));
        });

        var cur = OBJECTS[st.objIdx];
        actionRow.appendChild(h('button', {
          type: 'button',
          class: 'm5c-btn m5c-go',
          'data-role': 'roll-btn',
          onclick: function () {
            st.rolled = true;
            st.choice = null;
            st.state = 'rolled';
            render(true, {
              vi: 'Vệt lăn dài hơn 3 lần đường kính một chút. Con tính ' + formatVi(cur.d) + ' × 3,14 rồi chọn chu vi đúng.',
              en: 'The track is a bit longer than 3 diameters. Work out ' + formatEn(cur.d) + ' × 3.14 and pick the circumference.'
            });
          }
        }, [bi({ vi: 'Lăn một vòng', en: 'Roll one turn' })]));

        if (st.rolled) {
          cur.choices.forEach(function (val) {
            var picked = st.choice === val;
            var cls = 'm5c-btn';
            if (picked) cls += (val === cur.c ? ' m5c-ok' : ' m5c-bad');
            choiceRow.appendChild(h('button', {
              type: 'button',
              class: cls,
              'data-role': 'choice-btn',
              'data-value': String(val),
              'aria-pressed': picked ? 'true' : 'false',
              onclick: function () {
                st.choice = val;
                if (val === cur.c) {
                  st.state = 'correct';
                  st.solved[cur.id] = true;
                  if (solvedCount() >= 1) ctx.done('roll-one');
                  if (solvedCount() >= 3) ctx.done('roll-three');
                  render(true, {
                    vi: 'Đúng rồi! ' + formatVi(cur.d) + ' × 3,14 = ' + formatVi(cur.c) + ' cm.',
                    en: 'Correct! ' + formatEn(cur.d) + ' × 3.14 = ' + formatEn(cur.c) + ' cm.'
                  });
                } else {
                  st.state = 'wrong';
                  var hint = val < cur.d * 3
                    ? { vi: 'Số này nhỏ hơn 3 lần đường kính. Con nhân đường kính với 3,14 nhé.', en: 'This is less than 3 diameters. Multiply the diameter by 3.14.' }
                    : { vi: 'Vệt lăn dài hơn 3 lần đường kính một chút, không phải nhân tròn 3.', en: 'The track is a little over 3 diameters, not just 3 times.' };
                  render(true, hint);
                }
              }
            }, [bi({ vi: formatVi(val) + ' cm', en: formatEn(val) + ' cm' })]));
          });
        }

        drawRollSvg();
      } else {
        // Predict mode
        [2, 3, 4].forEach(function (k) {
          var picked = st.predictGuess === k;
          var cls = 'm5c-btn';
          if (picked && st.predictRolled) cls += (k === 2 ? ' m5c-ok' : ' m5c-bad');
          choiceRow.appendChild(h('button', {
            type: 'button',
            class: cls,
            'data-role': 'predict-' + k,
            'data-value': String(k),
            'aria-pressed': picked ? 'true' : 'false',
            onclick: function () {
              st.predictGuess = k;
              st.predictRolled = false;
              st.predictState = 'guessed';
              render(true, {
                vi: 'Con đoán vệt lăn dài gấp ' + k + ' lần. Giờ bấm Lăn kiểm tra nhé.',
                en: 'You guessed ' + k + ' times as long. Now press Roll to check.'
              });
            }
          }, [bi({ vi: 'Gấp ' + k + ' lần', en: k + ' times' })]));
        });

        actionRow.appendChild(h('button', {
          type: 'button',
          class: 'm5c-btn m5c-go',
          'data-role': 'predict-roll',
          disabled: st.predictGuess === null,
          onclick: function () {
            if (st.predictGuess === null) return;
            st.predictRolled = true;
            ctx.done('predict-double');   // guessing, then watching both tracks, is the task; a wrong guess counts too
            if (st.predictGuess === 2) {
              st.predictState = 'correct';
              render(true, {
                vi: 'Chính xác! 12,56 cm lên 25,12 cm: đường kính gấp đôi thì chu vi cũng gấp đôi.',
                en: 'Spot on! 12.56 cm to 25.12 cm: double the diameter, double the circumference.'
              });
            } else {
              st.predictState = 'wrong';
              render(true, {
                vi: 'Con nhìn hai vệt lăn: 25,12 cm gấp đúng 2 lần 12,56 cm, không phải gấp ' + st.predictGuess + ' lần.',
                en: 'Look at both tracks: 25.12 cm is exactly 2 times 12.56 cm, not ' + st.predictGuess + ' times.'
              });
            }
          }
        }, [bi({ vi: 'Lăn kiểm tra', en: 'Roll to check' })]));

        drawPredictSvg();
      }

      KL.ui.clear(countBox);
      countBox.appendChild(bi({
        vi: 'Đã đo đúng: ' + solvedCount() + ' / ' + OBJECTS.length + ' đồ vật',
        en: 'Measured correctly: ' + solvedCount() + ' / ' + OBJECTS.length + ' objects'
      }));

      if (msgOverride) {
        setMsg(msgOverride, shouldSpeak);
      }
    }

    render(false, {
      vi: 'Con chọn một đồ vật tròn rồi bấm Lăn một vòng để xem vệt lăn dài gấp mấy lần đường kính.',
      en: 'Pick a round object and press Roll one turn to see how many diameters long the track is.'
    });

    return { destroy: function () {} };
  }

  rollWidget.model = model;
  KL.registerWidget('m5-circle/roll', rollWidget);
})(typeof window !== 'undefined' ? window : globalThis);
