/* s4-sound/widgets.js — Trò "Mặt trống rắc hạt gạo" (Khoa học lớp 4)
 * Biên soạn mới 100% cho Hiểu Tận Gốc. Không sao chép nguồn ngoài.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  /**
   * Pure loudness model (Grade 4: loud vs quiet only, 0..3).
   * force: 'gentle' | 'hard'
   * distance: 'near' | 'far'
   * damped: boolean (hand placed on drumhead stops vibration)
   */
  function loud(force, distance, damped) {
    if (damped) return 0;
    if (force === 'hard' && distance === 'near') return 3;
    if (force === 'hard' && distance === 'far') return 2;
    if (force === 'gentle' && distance === 'near') return 2;
    return 1;
  }

  /** Rice grain bounce height in SVG px (0 when damped, 10 for gentle, 26 for hard). */
  function bounce(force, damped) {
    if (damped) return 0;
    return force === 'hard' ? 26 : 10;
  }

  // Four distinct cases with strictly decreasing loudness 3 > 2 > 1 > 0
  var CASES = [
    { id: 'hard-near', force: 'hard', distance: 'near', damped: false, vi: 'Gõ mạnh, đứng gần', en: 'Hit hard, near' },
    { id: 'hard-far', force: 'hard', distance: 'far', damped: false, vi: 'Gõ mạnh, đứng xa', en: 'Hit hard, far' },
    { id: 'gentle-far', force: 'gentle', distance: 'far', damped: false, vi: 'Gõ nhẹ, đứng xa', en: 'Tap gently, far' },
    { id: 'damped', force: 'hard', distance: 'near', damped: true, vi: 'Gõ xong, tay giữ mặt trống', en: 'Hit, then hold it still' }
  ];

  var QUIET = { vi: 'Mặt trống không rung nên đứng đâu cũng không nghe tiếng. Con gõ lại nhé.', en: 'The drumhead is not vibrating, so there is no sound anywhere. Hit it again.' };

  // Display order shuffled so child actually thinks and ranks
  var CASE_DISPLAY = ['gentle-far', 'hard-near', 'damped', 'hard-far'];

  function caseById(id) {
    for (var i = 0; i < CASES.length; i++) {
      if (CASES[i].id === id) return CASES[i];
    }
    return null;
  }

  function checkRank(orderIds) {
    if (!Array.isArray(orderIds) || orderIds.length !== CASES.length) return false;
    var expected = ['hard-near', 'hard-far', 'gentle-far', 'damped'];
    for (var i = 0; i < expected.length; i++) {
      if (orderIds[i] !== expected[i]) return false;
    }
    return true;
  }

  var STYLES = [
    '.s4so-wrap { font-family: system-ui, sans-serif; color: #0f172a; }',
    '.s4so-bar { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 10px; }',
    '.s4so-btn { min-width: 56px; min-height: 56px; padding: 8px 14px; border-radius: 12px; border: 2px solid #cbd5e1; background: #fff; font-size: 16px; font-weight: 700; cursor: pointer; }',
    '.s4so-btn[aria-pressed="true"] { border-color: #0284c7; background: #e0f2fe; color: #0369a1; }',
    '.s4so-btn:focus-visible { outline: 3px solid #f59e0b; outline-offset: 2px; }',
    '.s4so-act { background: #0284c7; color: #fff; border-color: #0369a1; }',
    '.s4so-ok { background: #16a34a; color: #fff; border-color: #15803d; }',
    '.s4so-act .bi > .en, .s4so-ok .bi > .en { color: #fff !important; }',
    '.s4so-msg { padding: 10px 14px; border-radius: 10px; background: #f8fafc; border: 2px solid #e2e8f0; margin: 10px 0; font-size: 16px; font-weight: 600; min-height: 48px; }',
    '.s4so-msg[data-state="ok"] { background: #dcfce7; border-color: #16a34a; color: #166534; }',
    '.s4so-msg[data-state="err"] { background: #fef2f2; border-color: #dc2626; color: #991b1b; }',
    '.s4so-svgbox { background: #f8fafc; border-radius: 14px; padding: 6px; border: 1px solid #e2e8f0; }',
    '@keyframes s4so-bob { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-6px); } }',
    '.s4so-anim .obj-grain { animation: s4so-bob 0.35s ease-in-out 4; }',
    '@media (prefers-reduced-motion: reduce) { .s4so-anim .obj-grain { animation: none; } }'
  ].join('\n');

  function addBiText(svg, x, y, vi, en, opts) {
    var o = opts || {};
    var sz = o.size || 20;
    var g = KL.svg.el('g', { 'class': 'bi-svg' });
    var tVi = KL.svg.el('text', {
      'class': 'vi', x: x, y: y, 'text-anchor': o.anchor || 'middle',
      'font-size': sz, 'font-weight': o.weight || 700, fill: o.fill || '#0f172a'
    });
    tVi.textContent = vi;
    var tEn = KL.svg.el('text', {
      'class': 'en', x: x, y: y + Math.ceil(sz * 1.1), 'text-anchor': o.anchor || 'middle',
      'font-size': Math.max(16, sz - 3), 'font-weight': 600, fill: o.enFill || '#475569'
    });
    tEn.textContent = en;
    g.appendChild(tVi);
    g.appendChild(tEn);
    svg.appendChild(g);
  }

  /** Draw a child with hair, face, eyes, mouth, torso, arms, legs (never a plain circle). */
  function drawPerson(svg, x, y) {
    var g = KL.svg.el('g', { 'class': 'obj-person' });
    // Legs
    g.appendChild(KL.svg.el('line', { x1: x - 6, y1: y + 36, x2: x - 8, y2: y + 58, stroke: '#1e3a8a', 'stroke-width': 5, 'stroke-linecap': 'round' }));
    g.appendChild(KL.svg.el('line', { x1: x + 6, y1: y + 36, x2: x + 8, y2: y + 58, stroke: '#1e3a8a', 'stroke-width': 5, 'stroke-linecap': 'round' }));
    // Shirt / torso
    g.appendChild(KL.svg.el('rect', { x: x - 12, y: y + 8, width: 24, height: 30, rx: 8, fill: '#38bdf8', stroke: '#0369a1', 'stroke-width': 2 }));
    // Arms (one hand cupped gently near ear to listen)
    g.appendChild(KL.svg.el('line', { x1: x - 12, y1: y + 14, x2: x - 20, y2: y + 2, stroke: '#fed7aa', 'stroke-width': 4.5, 'stroke-linecap': 'round' }));
    g.appendChild(KL.svg.el('line', { x1: x + 12, y1: y + 14, x2: x + 20, y2: y + 28, stroke: '#fed7aa', 'stroke-width': 4.5, 'stroke-linecap': 'round' }));
    // Head + ear
    g.appendChild(KL.svg.el('circle', { cx: x - 12, cy: y - 4, r: 3.5, fill: '#fed7aa', stroke: '#9a3412', 'stroke-width': 1.2 }));
    g.appendChild(KL.svg.el('circle', { cx: x, cy: y - 6, r: 12, fill: '#fed7aa', stroke: '#9a3412', 'stroke-width': 1.5 }));
    // Hair
    g.appendChild(KL.svg.el('path', { d: 'M ' + (x - 12) + ' ' + (y - 8) + ' Q ' + x + ' ' + (y - 24) + ' ' + (x + 12) + ' ' + (y - 8) + ' Z', fill: '#1e293b' }));
    // Eyes & smile
    g.appendChild(KL.svg.el('circle', { cx: x - 4, cy: y - 7, r: 1.8, fill: '#0f172a' }));
    g.appendChild(KL.svg.el('circle', { cx: x + 4, cy: y - 7, r: 1.8, fill: '#0f172a' }));
    g.appendChild(KL.svg.el('path', { d: 'M ' + (x - 4) + ' ' + (y - 1) + ' Q ' + x + ' ' + (y + 3) + ' ' + (x + 4) + ' ' + (y - 1), fill: 'none', stroke: '#9a3412', 'stroke-width': 1.6, 'stroke-linecap': 'round' }));
    svg.appendChild(g);
  }

  function mount(el, ctx) {
    var ui = KL.ui;
    ui.addStyle('s4-sound-drum', STYLES);

    var state = {
      mode: 'explore', // 'explore' | 'rank' | 'predict'
      force: 'gentle',
      distance: 'near',
      damped: false,
      animating: false,
      triedActions: {},
      rankOrder: [],
      rankDone: false,
      predictGuess: null,
      predictChecked: false,
      msgState: 'info',
      msg: {
        vi: 'Chọn kiểu gõ trống và vị trí đứng (gần/xa) để xem hạt gạo nảy và độ to của tiếng.',
        en: 'Pick a drum hit and distance (near/far) to watch rice grains bounce and hear loudness.'
      }
    };

    var animTimer = null;

    function triggerAnim() {
      state.animating = !state.damped;
      if (animTimer) { clearTimeout(animTimer); animTimer = null; }
      if (state.animating && typeof setTimeout === 'function') {
        animTimer = setTimeout(function () {
          state.animating = false;
          animTimer = null;
        }, 1600);
      }
    }

    function say(biObj) {
      if (KL.speak && KL.speak.say) KL.speak.say(biObj);
    }

    function levelLabel(lv) {
      if (lv === 3) return { vi: 'Rất to', en: 'Very loud', col: '#dc2626' };
      if (lv === 2) return { vi: 'Vừa', en: 'Medium', col: '#d97706' };
      if (lv === 1) return { vi: 'Nhỏ', en: 'Quiet', col: '#0284c7' };
      return { vi: 'Tắt tiếng', en: 'Silent', col: '#475569' };
    }

    function renderSvg(svgBox) {
      ui.clear(svgBox);
      var showDamped = state.mode === 'predict' ? state.predictChecked : state.damped;
      var showForce = state.mode === 'predict' ? 'hard' : state.force;
      var showDist = state.mode === 'predict' ? 'near' : state.distance;
      var lv = loud(showForce, showDist, showDamped);
      var bh = bounce(showForce, showDamped);
      var lbl = levelLabel(lv);

      var svg = KL.svg.create(400, 224, {
        role: 'img',
        'aria-label': 'Drum with rice grains and listener',
        'class': state.animating && !showDamped ? 's4so-anim' : ''
      });
      svg.appendChild(KL.svg.el('rect', { x: 0, y: 0, width: 400, height: 224, rx: 12, fill: '#f8fafc' }));
      // Floor line
      svg.appendChild(KL.svg.el('line', { x1: 16, y1: 178, x2: 384, y2: 178, stroke: '#cbd5e1', 'stroke-width': 2 }));

      // Drum body
      var drumG = KL.svg.el('g', { 'class': 'obj-drum' });
      drumG.appendChild(KL.svg.el('rect', { x: 40, y: 112, width: 100, height: 64, rx: 8, fill: '#dc2626', stroke: '#991b1b', 'stroke-width': 2.5 }));
      // Drumhead ellipse
      drumG.appendChild(KL.svg.el('ellipse', { cx: 90, cy: 112, rx: 50, ry: 13, fill: '#fef3c7', stroke: '#92400e', 'stroke-width': 2.5 }));
      // Vibration arcs above/below drumhead when not damped
      if (!showDamped) {
        var vibSpan = showForce === 'hard' ? 8 : 4;
        drumG.appendChild(KL.svg.el('path', {
          d: 'M 48 ' + (104 - vibSpan) + ' Q 90 ' + (96 - vibSpan) + ' 132 ' + (104 - vibSpan),
          fill: 'none', stroke: '#f59e0b', 'stroke-width': showForce === 'hard' ? 3 : 2, 'stroke-dasharray': '4 3'
        }));
      }
      svg.appendChild(drumG);

      // 6 rice grains on/above drumhead
      var grainXs = [62, 74, 86, 98, 110, 120];
      for (var i = 0; i < grainXs.length; i++) {
        var lift = showDamped ? 0 : (bh - (i % 2) * (showForce === 'hard' ? 6 : 3));
        svg.appendChild(KL.svg.el('ellipse', {
          'class': 'obj-grain',
          cx: grainXs[i],
          cy: 108 - lift,
          rx: 4.5,
          ry: 2.5,
          fill: '#ffffff',
          stroke: '#475569',
          'stroke-width': 1.2
        }));
      }

      // Hand resting on drumhead if damped
      if (showDamped) {
        var handG = KL.svg.el('g', { 'class': 'obj-hand' });
        handG.appendChild(KL.svg.el('rect', { x: 64, y: 94, width: 52, height: 18, rx: 8, fill: '#fed7aa', stroke: '#9a3412', 'stroke-width': 2 }));
        svg.appendChild(handG);
      }

      // Sound wave arcs between drum and listener
      if (lv > 0) {
        var waveCount = lv; // 1, 2, or 3 arcs
        for (var w = 0; w < waveCount; w++) {
          var wx = 154 + w * 24;
          svg.appendChild(KL.svg.el('path', {
            'class': 'obj-wave',
            d: 'M ' + wx + ' ' + (92 - w * 6) + ' Q ' + (wx + 12) + ' 118 ' + wx + ' ' + (144 + w * 6),
            fill: 'none',
            stroke: lbl.col,
            'stroke-width': 3,
            'stroke-linecap': 'round'
          }));
        }
      }

      // Child standing near (x = 246) or far (x = 344)
      var px = showDist === 'near' ? 246 : 344;
      drawPerson(svg, px, 118);

      // Status caption at top
      addBiText(svg, 200, 32, 'Độ to: ' + lbl.vi, 'Loudness: ' + lbl.en, { size: 22, fill: lbl.col });
      // Distance label at bottom
      addBiText(svg, px, 200, showDist === 'near' ? 'Đứng gần' : 'Đứng xa', showDist === 'near' ? 'Near' : 'Far', { size: 18, fill: '#334155' });

      svgBox.appendChild(svg);
    }

    function render() {
      ui.clear(el);
      var lv = loud(state.force, state.distance, state.damped);

      var wrap = ui.h('div', {
        'class': 's4so-wrap',
        'data-role': 'drum-widget',
        'data-mode': state.mode,
        'data-force': state.force,
        'data-distance': state.distance,
        'data-damped': state.damped ? '1' : '0',
        'data-loud': String(lv),
        'data-rank-done': state.rankDone ? '1' : '0',
        'data-predict-checked': state.predictChecked ? '1' : '0'
      }, []);

      // Mode bar
      wrap.appendChild(ui.h('div', { 'class': 's4so-bar', 'data-role': 'mode-bar' }, [
        ui.h('button', {
          'class': 's4so-btn', type: 'button', 'data-role': 'mode-explore',
          'aria-pressed': state.mode === 'explore' ? 'true' : 'false',
          onclick: function () {
            state.mode = 'explore';
            state.msgState = 'info';
            state.msg = { vi: 'Thử gõ nhẹ, gõ mạnh, đặt tay lên mặt trống và đổi vị trí gần/xa.', en: 'Try gentle tap, hard hit, hand on drumhead, and near/far.' };
            say(state.msg);
            render();
          }
        }, [ui.bi({ vi: 'Thử trống', en: 'Try drum' })]),
        ui.h('button', {
          'class': 's4so-btn', type: 'button', 'data-role': 'mode-rank',
          'aria-pressed': state.mode === 'rank' ? 'true' : 'false',
          onclick: function () {
            state.mode = 'rank';
            state.msgState = 'info';
            state.msg = { vi: 'Bấm chọn 4 trường hợp theo thứ tự từ to nhất đến nhỏ nhất.', en: 'Tap the 4 cases in order from loudest to quietest.' };
            say(state.msg);
            render();
          }
        }, [ui.bi({ vi: 'Xếp thứ tự', en: 'Rank 4 cases' })]),
        ui.h('button', {
          'class': 's4so-btn', type: 'button', 'data-role': 'mode-predict',
          'aria-pressed': state.mode === 'predict' ? 'true' : 'false',
          onclick: function () {
            state.mode = 'predict';
            state.predictGuess = null;
            state.predictChecked = false;
            state.msgState = 'info';
            state.msg = { vi: 'Đoán trước: gõ trống rồi đặt tay lên mặt trống, âm thanh sẽ ra sao?', en: 'Predict: hit the drum then place your hand on it. What happens to the sound?' };
            say(state.msg);
            render();
          }
        }, [ui.bi({ vi: 'Đoán trước', en: 'Predict' })])
      ]));

      var svgBox = ui.h('div', { 'class': 's4so-svgbox', 'data-role': 'svg-box' }, []);
      renderSvg(svgBox);
      wrap.appendChild(svgBox);

      wrap.appendChild(ui.h('div', {
        'class': 's4so-msg',
        'data-role': 'message',
        'data-state': state.msgState,
        role: 'status',
        'aria-live': 'polite'
      }, [ui.bi(state.msg)]));

      if (state.mode === 'explore') {
        // Hit actions
        wrap.appendChild(ui.h('div', { 'class': 's4so-bar', 'data-role': 'hit-bar' }, [
          ui.h('button', {
            'class': 's4so-btn', type: 'button', 'data-role': 'hit-gentle',
            'aria-pressed': (!state.damped && state.force === 'gentle') ? 'true' : 'false',
            onclick: function () {
              state.force = 'gentle';
              state.damped = false;
              state.triedActions.gentle = true;
              triggerAnim();
              state.msgState = 'ok';
              state.msg = { vi: 'Gõ nhẹ: mặt trống rung nhẹ, hạt gạo nảy thấp.', en: 'Gentle tap: drumhead vibrates gently, rice bounces low.' };
              if (Object.keys(state.triedActions).length >= 3 && ctx && ctx.done) ctx.done('try-drum');
              say(state.msg);
              render();
            }
          }, [ui.bi({ vi: 'Gõ nhẹ', en: 'Tap gently' })]),
          ui.h('button', {
            'class': 's4so-btn', type: 'button', 'data-role': 'hit-hard',
            'aria-pressed': (!state.damped && state.force === 'hard') ? 'true' : 'false',
            onclick: function () {
              state.force = 'hard';
              state.damped = false;
              state.triedActions.hard = true;
              triggerAnim();
              state.msgState = 'ok';
              state.msg = { vi: 'Gõ mạnh: mặt trống rung mạnh, hạt gạo nảy cao, tiếng to hơn.', en: 'Hard hit: drumhead vibrates strongly, rice bounces high, louder sound.' };
              if (Object.keys(state.triedActions).length >= 3 && ctx && ctx.done) ctx.done('try-drum');
              say(state.msg);
              render();
            }
          }, [ui.bi({ vi: 'Gõ mạnh', en: 'Hit hard' })]),
          ui.h('button', {
            'class': 's4so-btn', type: 'button', 'data-role': 'hit-damp',
            'aria-pressed': state.damped ? 'true' : 'false',
            onclick: function () {
              state.damped = true;
              state.triedActions.damp = true;
              triggerAnim();
              state.msgState = 'ok';
              state.msg = { vi: 'Đặt tay lên mặt trống: mặt trống ngừng rung, hạt gạo đứng yên, tiếng tắt.', en: 'Hand on drumhead: vibration stops, rice settles, sound stops.' };
              if (Object.keys(state.triedActions).length >= 3 && ctx && ctx.done) ctx.done('try-drum');
              say(state.msg);
              render();
            }
          }, [ui.bi({ vi: 'Đặt tay giữ mặt trống', en: 'Hand on drumhead' })])
        ]));

        // Distance actions
        wrap.appendChild(ui.h('div', { 'class': 's4so-bar', 'data-role': 'dist-bar' }, [
          ui.h('button', {
            'class': 's4so-btn', type: 'button', 'data-role': 'dist-near',
            'aria-pressed': state.distance === 'near' ? 'true' : 'false',
            onclick: function () {
              state.distance = 'near';
              state.msgState = 'info';
              state.msg = state.damped ? QUIET : { vi: 'Đứng gần trống: nghe tiếng to hơn.', en: 'Standing near the drum: sound is louder.' };
              say(state.msg);
              render();
            }
          }, [ui.bi({ vi: 'Đứng gần', en: 'Stand near' })]),
          ui.h('button', {
            'class': 's4so-btn', type: 'button', 'data-role': 'dist-far',
            'aria-pressed': state.distance === 'far' ? 'true' : 'false',
            onclick: function () {
              state.distance = 'far';
              state.msgState = 'info';
              state.msg = state.damped ? QUIET : { vi: 'Đứng xa trống: nghe tiếng nhỏ hơn.', en: 'Standing far away: sound is quieter.' };
              say(state.msg);
              render();
            }
          }, [ui.bi({ vi: 'Đứng xa', en: 'Stand far' })])
        ]));
      } else if (state.mode === 'rank') {
        var cBtns = CASE_DISPLAY.map(function (cid) {
          var c = caseById(cid);
          var pos = state.rankOrder.indexOf(cid);
          var prefix = pos >= 0 ? (pos + 1) + '. ' : '';
          return ui.h('button', {
            'class': 's4so-btn', type: 'button', 'data-role': 'rank-' + cid,
            'aria-pressed': pos >= 0 ? 'true' : 'false',
            onclick: function () {
              if (pos >= 0) return;
              state.rankOrder.push(cid);
              state.force = c.force;
              state.distance = c.distance;
              state.damped = c.damped;
              if (state.rankOrder.length === CASES.length) {
                if (checkRank(state.rankOrder)) {
                  state.rankDone = true;
                  state.msgState = 'ok';
                  state.msg = { vi: 'Đúng rồi! To nhất là gõ mạnh đứng gần, rồi gõ mạnh đứng xa, gõ nhẹ đứng xa, cuối cùng là đặt tay tắt tiếng.', en: 'Correct! Loudest is a hard hit up close, then a hard hit far away, then a gentle tap far away, and last the held drum.' };
                  if (ctx && ctx.done) ctx.done('rank-four');
                } else {
                  state.msgState = 'err';
                  state.msg = { vi: 'Thứ tự chưa chuẩn. Nhớ: gõ mạnh to hơn gõ nhẹ, đứng gần to hơn đứng xa, đặt tay là tắt tiếng. Bấm Xếp lại nhé.', en: 'Not in order yet. A hard hit is louder, near is louder, and a hand stops the sound. Press Reset order.' };
                }
              } else {
                state.msgState = 'info';
                state.msg = { vi: 'Đã chọn ' + state.rankOrder.length + '/4. Chọn tiếp trường hợp nhỏ hơn kế tiếp.', en: 'Picked ' + state.rankOrder.length + '/4. Pick the next quieter case.' };
              }
              say(state.msg);
              render();
            }
          }, [ui.bi({ vi: prefix + c.vi, en: prefix + c.en })]);
        });
        wrap.appendChild(ui.h('div', { 'class': 's4so-bar', 'data-role': 'rank-bar' }, cBtns));

        wrap.appendChild(ui.h('div', { 'class': 's4so-bar', 'data-role': 'rank-reset-bar' }, [
          ui.h('button', {
            'class': 's4so-btn s4so-act', type: 'button', 'data-role': 'rank-reset',
            onclick: function () {
              state.rankOrder = [];
              state.msgState = 'info';
              state.msg = { vi: 'Đã xóa thứ tự. Con chọn lại từ to nhất đến nhỏ nhất.', en: 'Cleared. Pick again from loudest to quietest.' };
              say(state.msg);
              render();
            }
          }, [ui.bi({ vi: 'Xếp lại', en: 'Reset order' })])
        ]));
      } else {
        // Predict mode: hit drum then place hand on drumhead
        var guesses = [
          { id: 'louder', vi: 'Tiếng vang to hơn', en: 'Gets louder' },
          { id: 'stop', vi: 'Tiếng tắt ngay', en: 'Stops right away' },
          { id: 'same', vi: 'Tiếng giữ nguyên', en: 'Stays the same' }
        ];
        wrap.appendChild(ui.h('div', { 'class': 's4so-bar', 'data-role': 'predict-guess-bar' }, guesses.map(function (g) {
          return ui.h('button', {
            'class': 's4so-btn', type: 'button', 'data-role': 'guess-' + g.id,
            'aria-pressed': state.predictGuess === g.id ? 'true' : 'false',
            onclick: function () {
              state.predictGuess = g.id;
              state.predictChecked = false;
              state.msgState = 'info';
              state.msg = { vi: 'Con đoán: ' + g.vi + '. Bấm Thử ngay để kiểm tra.', en: 'You guessed: ' + g.en + '. Press Test now to check.' };
              say(state.msg);
              render();
            }
          }, [ui.bi({ vi: g.vi, en: g.en })]);
        })));

        wrap.appendChild(ui.h('div', { 'class': 's4so-bar', 'data-role': 'predict-act-bar' }, [
          ui.h('button', {
            'class': 's4so-btn s4so-ok', type: 'button', 'data-role': 'btn-predict-test',
            onclick: function () {
              if (!state.predictGuess) {
                state.msgState = 'err';
                state.msg = { vi: 'Con chọn một dự đoán trước khi bấm Thử ngay nhé.', en: 'Pick a guess before pressing Test now.' };
              } else {
                state.predictChecked = true;
                if (ctx && ctx.done) ctx.done('predict-hand');   // guessing, then looking, is the task; a wrong guess counts too
                if (state.predictGuess === 'stop') {
                  state.msgState = 'ok';
                  state.msg = { vi: 'Chính xác! Bàn tay làm mặt trống ngừng rung nên tiếng tắt ngay.', en: 'Spot on! Your hand stops the drumhead vibrating, so the sound stops.' };
                } else {
                  state.msgState = 'err';
                  state.msg = { vi: 'Nhìn mặt trống kìa: bàn tay chặn không cho mặt trống rung nữa nên tiếng tắt ngay.', en: 'Look at the drumhead: the hand stops the vibration, so the sound stops.' };
                }
              }
              say(state.msg);
              render();
            }
          }, [ui.bi({ vi: 'Thử ngay', en: 'Test now' })])
        ]));
      }

      el.appendChild(wrap);
    }

    render();
  }

  mount.model = {
    loud: loud,
    bounce: bounce,
    checkRank: checkRank,
    CASES: CASES
  };

  KL.registerWidget('s4-sound/drum', mount);
})(typeof window !== 'undefined' ? window : globalThis);
