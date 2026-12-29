/* [Gemini] s1-body-parts widgets (grade 1, Tự nhiên và Xã hội).
 * "robot": learners assemble a robot from 6 loose parts (head, trunk, left/right arms, left/right legs)
 * by tapping a part then tapping a slot (no drag-and-drop). Once assembled, they tap an action
 * (Wave hello, Hop on one leg, Throw a ball) to see multiple body parts light up together.
 * Includes a "Predict" tab asking whether throwing a ball into a hoop uses only the arm or also
 * the head, trunk and legs.
 * Pure model: KL.widgets['s1-body-parts/robot'].model (s1-body-parts.test.js).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var SLOTS = ['head', 'trunk', 'armL', 'armR', 'legL', 'legR'];
  var PARTS = ['head', 'trunk', 'armL', 'armR', 'legL', 'legR'];

  var KIND = {
    head: 'head',
    trunk: 'trunk',
    arm: 'arm',
    armL: 'arm',
    armR: 'arm',
    leg: 'leg',
    legL: 'leg',
    legR: 'leg'
  };

  var ACTIONS = {
    wave: {
      vi: 'Vẫy chào',
      en: 'Wave hello',
      parts: ['head', 'armR'],
      msg: {
        vi: 'Đầu nhìn bạn, một tay giơ lên vẫy chào.',
        en: 'The head looks at a friend and one arm waves.'
      }
    },
    hop: {
      vi: 'Nhảy lò cò',
      en: 'Hop on one leg',
      parts: ['trunk', 'armL', 'armR', 'legL', 'legR'],
      msg: {
        vi: 'Một chân nhảy, chân kia co lên. Mình và hai tay giữ thăng bằng.',
        en: 'One leg hops, the other is lifted. The trunk and arms keep balance.'
      }
    },
    throw: {
      vi: 'Ném bóng',
      en: 'Throw a ball',
      parts: ['head', 'trunk', 'armR', 'legL', 'legR'],
      msg: {
        vi: 'Đầu nhìn rổ, mình xoay, tay ném và hai chân đứng vững.',
        en: 'The head aims, the trunk turns, the arm throws and both legs stand firm.'
      }
    }
  };

  var PART_LABEL = {
    head: { vi: 'Đầu', en: 'Head' },
    trunk: { vi: 'Mình', en: 'Trunk' },
    armL: { vi: 'Một tay', en: 'One arm' },
    armR: { vi: 'Tay kia', en: 'Other arm' },
    legL: { vi: 'Một chân', en: 'One leg' },
    legR: { vi: 'Chân kia', en: 'Other leg' }
  };
  // Spaces are named by where they are in the picture, so the child works out which part goes there
  var SLOT_LABEL = {
    head: { vi: 'Ô trên cùng', en: 'Top space' }, trunk: { vi: 'Ô ở giữa', en: 'Middle space' },
    armL: { vi: 'Ô bên trái', en: 'Left side' }, armR: { vi: 'Ô bên phải', en: 'Right side' },
    legL: { vi: 'Dưới, trái', en: 'Bottom left' }, legR: { vi: 'Dưới, phải', en: 'Bottom right' }
  };

  var HINT_WRONG = {
    head: { vi: 'Trên người con, đầu ở phía trên hay phía dưới?', en: 'On your body, is the head at the top or the bottom?' },
    trunk: { vi: 'Phần mình nối đầu, tay và chân. Vậy mình nằm ở đâu?', en: 'The trunk joins the head, arms and legs. So where does it go?' },
    arm: { vi: 'Con dang hai tay ra. Tay ở hai bên hay ở dưới?', en: 'Stretch out your arms. Are they at the sides or the bottom?' },
    leg: { vi: 'Con đứng lên bằng gì? Phần đó ở trên hay ở dưới?', en: 'What do you stand on? Is it at the top or the bottom?' }
  };

  var model = {
    SLOTS: SLOTS,
    PARTS: PARTS,
    ACTIONS: ACTIONS,
    fits: function (part, slot) {
      if (!part || !slot) return false;
      var pk = KIND[part], sk = KIND[slot];
      return Boolean(pk && sk && pk === sk);
    },
    partsFor: function (action) {
      var a = ACTIONS[action];
      return a ? a.parts.slice() : [];
    }
  };

  function slotFill(isFitted, isLit, base) {
    if (!isFitted) return '#e2e8f0';
    return isLit ? '#fde047' : base;
  }
  function slotStroke(isFitted, isLit, base) {
    if (!isFitted) return '#94a3b8';
    return isLit ? '#d97706' : base;
  }

  function drawRobotBody(cx, topY, fitted, lit, pose) {
    var out = [];
    if (fitted.head && fitted.trunk) {
      out.push('<rect x="' + (cx - 10) + '" y="' + (topY + 56) + '" width="20" height="14" rx="4" fill="#94a3b8" stroke="#334155" stroke-width="2"/>');
    }
    var hDash = fitted.head ? '' : ' stroke-dasharray="6 5"';
    out.push('<g class="robot-part" data-part="head" data-lit="' + (lit.head ? 'yes' : 'no') + '">');
    out.push('<rect x="' + (cx - 32) + '" y="' + topY + '" width="64" height="56" rx="16" fill="' + slotFill(fitted.head, lit.head, '#bae6fd') + '" stroke="' + slotStroke(fitted.head, lit.head, '#0369a1') + '" stroke-width="3"' + hDash + '/>');
    if (fitted.head) {
      out.push('<circle cx="' + (cx - 12) + '" cy="' + (topY + 24) + '" r="5" fill="#0f172a"/>');
      out.push('<circle cx="' + (cx + 12) + '" cy="' + (topY + 24) + '" r="5" fill="#0f172a"/>');
      out.push('<path d="M' + (cx - 12) + ',' + (topY + 40) + ' Q' + cx + ',' + (topY + 48) + ' ' + (cx + 12) + ',' + (topY + 40) + '" fill="none" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>');
    }
    out.push('</g>');

    var tDash = fitted.trunk ? '' : ' stroke-dasharray="6 5"';
    out.push('<g class="robot-part" data-part="trunk" data-lit="' + (lit.trunk ? 'yes' : 'no') + '">');
    out.push('<rect x="' + (cx - 38) + '" y="' + (topY + 68) + '" width="76" height="72" rx="14" fill="' + slotFill(fitted.trunk, lit.trunk, '#93c5fd') + '" stroke="' + slotStroke(fitted.trunk, lit.trunk, '#1d4ed8') + '" stroke-width="3"' + tDash + '/>');
    if (fitted.trunk) {
      out.push('<circle cx="' + cx + '" cy="' + (topY + 104) + '" r="11" fill="#ffffff" stroke="#1d4ed8" stroke-width="2.5"/>');
    }
    out.push('</g>');

    var alDash = fitted.armL ? '' : ' stroke-dasharray="6 5"';
    out.push('<g class="robot-part" data-part="armL" data-lit="' + (lit.armL ? 'yes' : 'no') + '">');
    out.push('<rect x="' + (cx - 72) + '" y="' + (topY + 74) + '" width="28" height="60" rx="12" fill="' + slotFill(fitted.armL, lit.armL, '#a7f3d0') + '" stroke="' + slotStroke(fitted.armL, lit.armL, '#047857') + '" stroke-width="3"' + alDash + '/>');
    out.push('</g>');

    var arDash = fitted.armR ? '' : ' stroke-dasharray="6 5"';
    var arY = pose === 'throw' || pose === 'wave' ? topY + 26 : topY + 74;
    out.push('<g class="robot-part" data-part="armR" data-lit="' + (lit.armR ? 'yes' : 'no') + '">');
    out.push('<rect x="' + (cx + 44) + '" y="' + arY + '" width="28" height="60" rx="12" fill="' + slotFill(fitted.armR, lit.armR, '#a7f3d0') + '" stroke="' + slotStroke(fitted.armR, lit.armR, '#047857') + '" stroke-width="3"' + arDash + '/>');
    out.push('</g>');

    var llDash = fitted.legL ? '' : ' stroke-dasharray="6 5"';
    out.push('<g class="robot-part" data-part="legL" data-lit="' + (lit.legL ? 'yes' : 'no') + '">');
    out.push('<rect x="' + (cx - 32) + '" y="' + (topY + 146) + '" width="26" height="52" rx="10" fill="' + slotFill(fitted.legL, lit.legL, '#cbd5e1') + '" stroke="' + slotStroke(fitted.legL, lit.legL, '#334155') + '" stroke-width="3"' + llDash + '/>');
    out.push('</g>');

    var rlDash = fitted.legR ? '' : ' stroke-dasharray="6 5"';
    out.push('<g class="robot-part" data-part="legR" data-lit="' + (lit.legR ? 'yes' : 'no') + '">');
    out.push('<rect x="' + (cx + 6) + '" y="' + (topY + 146) + '" width="26" height="' + (pose === 'hop' ? 28 : 52) + '" rx="10" fill="' + slotFill(fitted.legR, lit.legR, '#cbd5e1') + '" stroke="' + slotStroke(fitted.legR, lit.legR, '#334155') + '" stroke-width="3"' + rlDash + '/>');
    out.push('</g>');

    return out.join('');
  }

  function buildSceneMarkup(fitted, activeParts, pose) {
    var lit = {};
    (activeParts || []).forEach(function (p) { lit[p] = true; });
    return '<rect width="400" height="250" rx="16" fill="#f8fafc"/>' +
      '<rect x="16" y="212" width="368" height="24" rx="8" fill="#e2e8f0"/>' +
      drawRobotBody(200, 16, fitted, lit, pose);
  }

  function predictSceneMarkup(revealed) {
    var rLit = revealed ? { head: true, trunk: true, armR: true, legL: true, legR: true } : {};
    var full = { head: true, trunk: true, armL: true, armR: true, legL: true, legR: true };
    var bx = revealed ? 290 : 190;
    var by = revealed ? 50 : 27;
    return '<rect width="400" height="250" rx="16" fill="#f8fafc"/>' +
      '<rect x="16" y="212" width="368" height="24" rx="8" fill="#e2e8f0"/>' +
      '<rect x="332" y="30" width="12" height="186" rx="4" fill="#64748b"/>' +
      '<rect x="308" y="34" width="32" height="52" rx="4" fill="#ffffff" stroke="#334155" stroke-width="3"/>' +
      '<line x1="274" y1="70" x2="310" y2="70" stroke="#ea580c" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M278,70 L284,100 L302,100 L306,70" fill="none" stroke="#94a3b8" stroke-width="2.5"/>' +
      drawRobotBody(132, 16, full, rLit, 'throw') +
      '<circle cx="' + bx + '" cy="' + by + '" r="15" fill="#f97316" stroke="#9a3412" stroke-width="2.5"/>';
  }

  function robotWidget(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, S = KL.svg;
    KL.ui.addStyle('s1-body-parts',
      '.rb{display:flex;flex-direction:column;gap:.7rem}' +
      '.rb-tabs,.rb-row{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:.6rem}' +
      '.rb-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.55rem}' +
      '.rb .wk-btn{min-height:56px;font-size:1rem;font-weight:800}' +
      '.rb .wk-btn[aria-pressed="true"]{background:var(--primary);color:#fff;border-color:var(--primary)}' +
      '.rb .wk-btn[aria-pressed="true"] *{color:#fff !important}' +
      '.rb .wk-btn.rb-ok{background:#dcfce7;border-color:#16a34a;color:#14532d}' +
      '.rb svg{width:100%;height:auto;display:block}' +
      '.rb-pane[hidden]{display:none}'
    );

    var st = {
      tab: 'build',
      selectedPart: null,
      fitted: {},
      activeAction: null,
      guess: null,
      revealed: false
    };

    function allFitted() {
      return SLOTS.every(function (s) { return Boolean(st.fitted[s]); });
    }

    var wrap = h('div.rb');
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'rb-msg' });

    function showMsg(b, speakNow) {
      KL.ui.clear(msg).appendChild(bi(b));
      if (speakNow && KL.speak) KL.speak.say(b);
    }

    var tabBuild = h('button.wk-btn', { type: 'button', 'data-role': 'tab-build', onclick: function () {
      st.tab = 'build';
      render(false);
      showMsg(allFitted()
        ? { vi: 'Người máy đã lắp xong. Con bấm một việc để xem phần nào sáng.', en: 'The robot is ready. Tap an action to see which parts light up.' }
        : { vi: 'Con chạm một mảnh ở dưới rồi chạm đúng ô để lắp người máy.', en: 'Tap a loose part below, then tap the matching space.' }, true);
    } }, bi({ vi: 'Lắp và chạy', en: 'Build and move' }));

    var tabPred = h('button.wk-btn', { type: 'button', 'data-role': 'tab-predict', onclick: function () {
      st.tab = 'predict';
      render(false);
      showMsg({ vi: 'Người máy sắp ném bóng vào rổ. Con đoán phần nào làm việc rồi bấm Xem thử.', en: 'The robot is about to throw a ball. Guess which parts work, then press Check.' }, true);
    } }, bi({ vi: 'Đoán trước', en: 'Predict' }));

    /* ---- Tab 1: Build and move ---- */
    var buildPane = h('div.rb-pane', { 'data-role': 'pane-build' });
    var buildSvg = S.create(400, 250, { alt: { vi: 'Khung lắp chú người máy gồm đầu, mình, hai tay và hai chân.', en: 'Robot frame with spaces for head, trunk, two arms and two legs.' } });
    buildSvg.setAttribute('data-role', 'robot-svg');

    var partBtns = {};
    var partBtnList = PARTS.map(function (p) {
      var b = h('button.wk-btn', { type: 'button', 'data-role': 'part-' + p, onclick: function () {
        if (st.fitted[p]) return;
        st.selectedPart = p;
        render(false);
        showMsg({
          vi: 'Con chọn ' + PART_LABEL[p].vi.toLowerCase() + '. Giờ chạm vào ô đúng chỗ nhé.',
          en: 'You picked ' + PART_LABEL[p].en.toLowerCase() + '. Now tap the matching space.'
        }, true);
      } }, bi(PART_LABEL[p]));
      partBtns[p] = b;
      return b;
    });

    var slotBtns = {};
    var slotBtnList = SLOTS.map(function (s) {
      var b = h('button.wk-btn', { type: 'button', 'data-role': 'slot-' + s, onclick: function () {
        if (st.fitted[s]) {
          showMsg({ vi: 'Ô này lắp xong rồi. Con chọn ô còn trống nhé.', en: 'This space is already filled. Pick an empty space.' }, true);
          return;
        }
        if (!st.selectedPart) {
          showMsg({ vi: 'Con chạm một mảnh rời trước rồi mới chạm ô nhé.', en: 'Tap a loose part first, then tap a space.' }, true);
          return;
        }
        if (model.fits(st.selectedPart, s)) {
          var chosen = st.selectedPart;
          st.fitted[s] = chosen;
          st.selectedPart = null;
          render(false);
          if (allFitted()) {
            showMsg({ vi: 'Lắp xong người máy rồi! Con bấm một việc để xem phần nào sáng.', en: 'Robot complete! Tap an action to see which parts light up.' }, true);
            ctx.done('assemble');
          } else {
            showMsg({
              vi: 'Đúng chỗ rồi! Đã gắn ' + PART_LABEL[chosen].vi.toLowerCase() + '.',
              en: 'Right spot! Fitted ' + PART_LABEL[chosen].en.toLowerCase() + '.'
            }, true);
          }
        } else {
          var k = KIND[st.selectedPart];
          showMsg(HINT_WRONG[k] || { vi: 'Chưa khớp. Con nhìn lại chỗ trống nhé.', en: 'Not a match. Look at the empty space again.' }, true);
        }
      } }, bi(SLOT_LABEL[s]));
      slotBtns[s] = b;
      return b;
    });

    var actKeys = ['wave', 'hop', 'throw'];
    var actBtns = {};
    var actBtnList = actKeys.map(function (k) {
      var b = h('button.wk-btn', { type: 'button', 'data-role': 'act-' + k, onclick: function () {
        if (!allFitted()) {
          showMsg({ vi: 'Con lắp đủ sáu phần của người máy trước nhé.', en: 'Fit all six robot parts first.' }, true);
          return;
        }
        st.activeAction = k;
        render(false);
        showMsg(ACTIONS[k].msg, true);
        ctx.done('act');
      } }, bi({ vi: ACTIONS[k].vi, en: ACTIONS[k].en }));
      actBtns[k] = b;
      return b;
    });

    var partsWrap = h('div.rb-grid', null, partBtnList);
    var slotsWrap = h('div.rb-grid', null, slotBtnList);
    var actsWrap = h('div.rb-grid', null, actBtnList);

    buildPane.appendChild(buildSvg);
    buildPane.appendChild(partsWrap);
    buildPane.appendChild(slotsWrap);
    buildPane.appendChild(actsWrap);

    /* ---- Tab 2: Predict ---- */
    var predPane = h('div.rb-pane', { 'data-role': 'pane-predict' });
    var predSvg = S.create(400, 250, { alt: { vi: 'Chú người máy cầm bóng đứng trước bảng rổ.', en: 'The robot holding a ball in front of a basketball hoop.' } });
    predSvg.setAttribute('data-role', 'pred-svg');

    var guessArm = h('button.wk-btn', { type: 'button', 'data-role': 'guess-arm', onclick: function () {
      st.guess = 'arm';
      st.revealed = false;
      render(false);
      showMsg({ vi: 'Con đoán chỉ có tay làm việc. Bấm Xem thử nhé.', en: 'You guessed only the arm works. Press Check to see.' }, true);
    } }, bi({ vi: 'Chỉ tay làm', en: 'Only the arm' }));

    var guessTeam = h('button.wk-btn', { type: 'button', 'data-role': 'guess-team', onclick: function () {
      st.guess = 'team';
      st.revealed = false;
      render(false);
      showMsg({ vi: 'Con đoán cả người cùng làm. Bấm Xem thử nhé.', en: 'You guessed the whole body works. Press Check to see.' }, true);
    } }, bi({ vi: 'Cả người cùng làm', en: 'The whole body' }));

    var checkBtn = h('button.wk-btn', { type: 'button', 'data-role': 'pred-check', onclick: function () {
      if (!st.guess) {
        showMsg({ vi: 'Con chọn một dự đoán trước khi bấm Xem thử nhé.', en: 'Pick a guess before pressing Check.' }, true);
        return;
      }
      st.revealed = true;
      render(false);
      showMsg({ vi: 'Đầu nhìn rổ, mình xoay, tay ném và hai chân đứng vững cùng phối hợp.', en: 'The head aims, the trunk turns, the arm throws and both legs stand firm.' }, true);
      ctx.done('predict');
    } }, bi({ vi: 'Xem thử', en: 'Check' }));

    predPane.appendChild(predSvg);
    predPane.appendChild(h('div.rb-row', null, [guessArm, guessTeam]));
    predPane.appendChild(checkBtn);

    function render(initial) {
      buildPane.hidden = st.tab !== 'build';
      predPane.hidden = st.tab !== 'predict';
      tabBuild.setAttribute('aria-pressed', st.tab === 'build' ? 'true' : 'false');
      tabPred.setAttribute('aria-pressed', st.tab === 'predict' ? 'true' : 'false');

      var activeParts = st.activeAction ? model.partsFor(st.activeAction) : [];
      var nFit = SLOTS.filter(function (s) { return Boolean(st.fitted[s]); }).length;
      buildSvg.innerHTML = buildSceneMarkup(st.fitted, activeParts, st.activeAction);
      buildSvg.setAttribute('data-fitted', String(nFit));
      buildSvg.setAttribute('data-action', st.activeAction || '');

      var ready = allFitted();
      PARTS.forEach(function (p) {
        var used = SLOTS.some(function (s) { return st.fitted[s] === p; });
        partBtns[p].disabled = used;
        partBtns[p].setAttribute('aria-pressed', st.selectedPart === p ? 'true' : 'false');
      });
      SLOTS.forEach(function (s) {
        slotBtns[s].setAttribute('aria-pressed', st.fitted[s] ? 'true' : 'false');
      });
      actKeys.forEach(function (k) {
        actBtns[k].disabled = !ready;
        actBtns[k].setAttribute('aria-pressed', st.activeAction === k ? 'true' : 'false');
      });

      predSvg.innerHTML = predictSceneMarkup(st.revealed);
      predSvg.setAttribute('data-revealed', st.revealed ? '1' : '0');
      guessArm.setAttribute('aria-pressed', st.guess === 'arm' ? 'true' : 'false');
      guessTeam.setAttribute('aria-pressed', st.guess === 'team' ? 'true' : 'false');
      checkBtn.disabled = !st.guess;

      if (initial) {
        showMsg({ vi: 'Con chạm một mảnh ở dưới rồi chạm đúng ô để lắp người máy.', en: 'Tap a loose part below, then tap the matching space to build the robot.' }, false);
      }
    }

    wrap.appendChild(h('div.rb-tabs', null, [tabBuild, tabPred]));
    wrap.appendChild(buildPane);
    wrap.appendChild(predPane);
    wrap.appendChild(msg);
    host.appendChild(wrap);
    render(true);
    return { destroy: function () {} };
  }

  robotWidget.model = model;
  KL.registerWidget('s1-body-parts/robot', robotWidget);
})(typeof window !== 'undefined' ? window : globalThis);
