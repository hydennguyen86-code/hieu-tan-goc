/* b7-dog-bite/dog-signals: interactive dog body-language & guard-zone explorer.
 * Pure model exposed on mount.model for deterministic testing.
 * Original vector art & logic; no external assets or textbook figures.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function T(x, y, vi, en, o) {
    o = o || {};
    var vs = Math.max(21, o.size || 21);
    var es = Math.max(18, o.enSize || 18);
    var gap = Math.max(Math.ceil(vs * 1.15), o.gap || 25);
    var a = o.anchor || 'middle';
    var w = o.weight || 700;
    var f = o.fill || '#1e293b';
    var ef = o.enFill || f;
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + x + '" y="' + y + '" text-anchor="' + a + '" font-size="' + vs + '" font-weight="' + w + '" fill="' + f + '">' + esc(vi) + '</text>' +
      '<text class="en" x="' + x + '" y="' + (y + gap) + '" text-anchor="' + a + '" font-size="' + es + '" font-weight="' + w + '" fill="' + ef + '">' + esc(en) + '</text>' +
      '</g>';
  }

  function setBi(el, bi) {
    el.innerHTML = '';
    el.appendChild(KL.i18n.node(bi));
  }

  var SCENES = [
    {
      id: 'eating',
      label: { vi: 'Đang ăn', en: 'Eating' },
      posture: 'stiff',
      earAngle: -28,
      tailAngle: 12,
      zone: { cx: 292, cy: 158, r: 58, label: { vi: 'Vùng bát ăn', en: 'Food zone' } },
      prop: 'bowl',
      best: 'detour',
      signal: {
        vi: 'Thân cứng, tai cụp nhẹ, mắt nhìn giữ bát thức ăn.',
        en: 'Stiff body, ears back, eyes guarding the food bowl.'
      }
    },
    {
      id: 'puppies',
      label: { vi: 'Giữ chó con', en: 'With puppies' },
      posture: 'stiff',
      earAngle: -24,
      tailAngle: 10,
      zone: { cx: 296, cy: 156, r: 60, label: { vi: 'Ổ chó con', en: 'Puppy zone' } },
      prop: 'puppies',
      best: 'detour',
      signal: {
        vi: 'Chó mẹ che ổ con, thân căng, gầm nhẹ để bảo vệ đàn.',
        en: 'Mother shields her puppies, tense body, low warning growl.'
      }
    },
    {
      id: 'stiff-wag',
      label: { vi: 'Đuôi vẫy cứng', en: 'Stiff high wag' },
      posture: 'alert',
      earAngle: 20,
      tailAngle: 82,
      zone: { cx: 274, cy: 146, r: 72, label: { vi: 'Lãnh thổ sân', en: 'Yard zone' } },
      prop: 'gate',
      best: 'detour',
      signal: {
        vi: 'Đuôi giơ cao vẫy cứng sau cổng, thân căng, nhìn chằm chằm giữ sân.',
        en: 'High stiff wag behind a gate, tense body, fixed stare guarding the yard.'
      }
    },
    {
      id: 'approaching',
      label: { vi: 'Chó lạ tiến sát', en: 'Dog approaching' },
      posture: 'alert',
      earAngle: 18,
      tailAngle: 64,
      zone: null,
      prop: 'path',
      best: 'still',
      signal: {
        vi: 'Chó lạ không dây xích đang tiến sát trên lối đi, tai dựng căng.',
        en: 'An unleashed unfamiliar dog steps close on the path, ears tense.'
      }
    },
    {
      id: 'relaxed',
      label: { vi: 'Thả lỏng có chủ', en: 'Calm with owner' },
      posture: 'relaxed',
      earAngle: 0,
      tailAngle: -18,
      zone: null,
      prop: 'owner',
      best: 'ask',
      signal: {
        vi: 'Thân mềm, tai thả lỏng, đuôi hạ tự nhiên cạnh chủ.',
        en: 'Loose body, soft ears, relaxed tail beside its owner.'
      }
    }
  ];

  var ACTIONS = [
    { id: 'detour', label: { vi: 'Đi vòng xa', en: 'Walk around' } },
    { id: 'still', label: { vi: 'Đứng yên, lùi chậm', en: 'Stand still, back away' } },
    { id: 'ask', label: { vi: 'Hỏi chủ, để chó ngửi', en: 'Ask owner, let it sniff' } }
  ];

  var REASONS = {
    'eating:detour': { vi: 'Đúng: không làm phiền chó đang ăn, đi vòng xa vùng bát ăn.', en: 'Right: leave an eating dog alone and walk around its food zone.' },
    'puppies:detour': { vi: 'Đúng: chó mẹ có tập tính bảo vệ con, hãy đi vòng xa ổ chó con.', en: 'Right: a mother protects her puppies, so give the nest wide space.' },
    'stiff-wag:detour': { vi: 'Đúng: đuôi vẫy cứng khi giữ cổng không phải đang vui; hãy đi vòng xa.', en: 'Right: a stiff high wag at a gate signals tension; walk well around.' },
    'approaching:still': { vi: 'Đúng: khi chó lạ tiến sát trên lối đi, đứng yên, tránh nhìn mắt rồi lùi chậm.', en: 'Right: when an unfamiliar dog nears you, stand still, look away, then back off slowly.' },
    'relaxed:ask': { vi: 'Đúng: dù chó thả lỏng, vẫn luôn hỏi chủ trước và để chó tự lại ngửi tay.', en: 'Right: even when a dog looks calm, ask the owner first and let it sniff.' }
  };

  function sceneById(id) {
    for (var i = 0; i < SCENES.length; i++) {
      if (SCENES[i].id === id) return SCENES[i];
    }
    return SCENES[0];
  }

  function checkChoice(sceneId, actionId) {
    var sc = sceneById(sceneId);
    var ok = sc.best === actionId;
    var key = sc.id + ':' + actionId;
    if (ok) {
      return { ok: true, scene: sc.id, expected: sc.best, text: REASONS[key] };
    }
    var wrongText;
    if (actionId === 'ask' && sc.best !== 'ask') {
      wrongText = {
        vi: 'Chưa an toàn: chó đang bảo vệ hoặc căng thẳng, không nên lại gần vuốt lúc này.',
        en: 'Not safe: the dog is guarding or tense, so do not approach to pet it.'
      };
    } else if (sc.best === 'detour') {
      wrongText = {
        vi: 'Chưa tối ưu: chó đang có vùng bảo vệ rõ ràng, con nên chủ động đi vòng xa.',
        en: 'Not the best choice: the dog is guarding a clear zone, so walk well around it.'
      };
    } else if (sc.best === 'still') {
      wrongText = {
        vi: 'Chưa phù hợp: khi chó lạ tiến sát trên lối đi, đứng yên tránh nhìn mắt rồi lùi chậm sẽ an toàn hơn.',
        en: 'Not the best fit: with an unfamiliar dog nearing on a path, stand still, look away, then back off slowly.'
      };
    } else {
      wrongText = {
        vi: 'Khi chó thả lỏng có chủ ở cạnh và con muốn làm quen, hãy hỏi chủ trước rồi để chó ngửi tay.',
        en: 'When a relaxed dog is with its owner and you want to greet it, ask the owner first and let it sniff.'
      };
    }
    return { ok: false, scene: sc.id, expected: sc.best, text: wrongText };
  }

  function drawScene(sceneId) {
    var sc = sceneById(sceneId);
    var s = '<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="400" height="220" rx="14" fill="#f8fafc"/>' +
      '<rect x="10" y="168" width="380" height="42" rx="8" fill="#e2e8f0"/>';

    if (sc.zone) {
      s += '<circle data-role="guard-zone" cx="' + sc.zone.cx + '" cy="' + sc.zone.cy + '" r="' + sc.zone.r + '" fill="#fee2e2" fill-opacity="0.45" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="7 5"/>';
    }

    if (sc.prop === 'bowl') {
      s += '<path d="M270,168 L276,152 L310,152 L316,168 Z" fill="#f97316" stroke="#9a3412" stroke-width="2"/>' +
        '<ellipse cx="293" cy="152" rx="16" ry="4" fill="#fde68a"/>';
    } else if (sc.prop === 'puppies') {
      s += '<ellipse cx="298" cy="166" rx="34" ry="12" fill="#fed7aa" stroke="#c2410c" stroke-width="2"/>' +
        '<circle cx="286" cy="158" r="10" fill="#b45309"/><circle cx="310" cy="158" r="10" fill="#d97706"/>';
    } else if (sc.prop === 'gate') {
      s += '<rect x="296" y="72" width="84" height="96" fill="none" stroke="#475569" stroke-width="3"/>';
      for (var gx = 310; gx <= 368; gx += 14) {
        s += '<line x1="' + gx + '" y1="72" x2="' + gx + '" y2="168" stroke="#64748b" stroke-width="3"/>';
      }
    } else if (sc.prop === 'owner') {
      s += '<circle cx="322" cy="96" r="16" fill="#fde68a" stroke="#b45309" stroke-width="2"/>' +
        '<rect x="306" y="114" width="32" height="54" rx="10" fill="#2563eb"/>' +
        '<path d="M306,136 Q268,144 236,130" fill="none" stroke="#1e293b" stroke-width="2.5"/>';
    }

    var dogX = 180, dogY = 138;
    var tailRad = sc.tailAngle * Math.PI / 180;
    var tx = (dogX - 42 - 34 * Math.cos(tailRad)).toFixed(1);
    var ty = (dogY - 12 - 34 * Math.sin(tailRad)).toFixed(1);
    var bodyStroke = sc.posture === 'relaxed' ? '#15803d' : '#9a3412';
    var bodyFill = sc.posture === 'relaxed' ? '#f59e0b' : '#d97706';

    s += '<g data-role="dog" data-posture="' + sc.posture + '">' +
      '<line data-role="tail" x1="' + (dogX - 40) + '" y1="' + (dogY - 10) + '" x2="' + tx + '" y2="' + ty + '" stroke="' + bodyStroke + '" stroke-width="7" stroke-linecap="round"/>' +
      '<rect x="' + (dogX - 16) + '" y="' + (dogY + 6) + '" width="10" height="23" rx="5" fill="#6b2f0a"/>' +
      '<rect x="' + (dogX + 3) + '" y="' + (dogY + 6) + '" width="10" height="23" rx="5" fill="#6b2f0a"/>' +
      '<rect x="' + (dogX - 32) + '" y="' + (dogY + 8) + '" width="12" height="24" rx="5" fill="#92400e"/>' +
      '<rect x="' + (dogX + 18) + '" y="' + (dogY + 8) + '" width="12" height="24" rx="5" fill="#92400e"/>' +
      '<rect x="' + (dogX - 44) + '" y="' + (dogY - 22) + '" width="88" height="38" rx="18" fill="' + bodyFill + '" stroke="' + bodyStroke + '" stroke-width="2.5"/>' +
      '<circle cx="' + (dogX + 46) + '" cy="' + (dogY - 24) + '" r="22" fill="' + bodyFill + '" stroke="' + bodyStroke + '" stroke-width="2.5"/>' +
      '<rect x="' + (dogX + 56) + '" y="' + (dogY - 22) + '" width="20" height="14" rx="6" fill="#fef3c7" stroke="' + bodyStroke + '" stroke-width="2"/>' +
      '<circle cx="' + (dogX + 74) + '" cy="' + (dogY - 17) + '" r="3.5" fill="#1e293b"/>' +
      '<circle cx="' + (dogX + 54) + '" cy="' + (dogY - 28) + '" r="3.2" fill="#1e293b"/>' +
      '<g data-role="ear" transform="rotate(' + sc.earAngle + ' ' + (dogX + 38) + ' ' + (dogY - 40) + ')">' +
      '<ellipse cx="' + (dogX + 36) + '" cy="' + (dogY - 48) + '" rx="7" ry="14" fill="#92400e" stroke="' + bodyStroke + '" stroke-width="2"/>' +
      '</g></g>';

    var badgeFill = sc.posture === 'relaxed' ? '#dcfce7' : '#fef3c7';
    var badgeStroke = sc.posture === 'relaxed' ? '#15803d' : '#b45309';
    var badgeTxt = sc.posture === 'relaxed' ? { vi: 'Thả lỏng', en: 'Relaxed' } : { vi: 'Cảnh giác', en: 'Alert' };
    s += '<rect x="14" y="12" width="150" height="56" rx="10" fill="' + badgeFill + '" stroke="' + badgeStroke + '" stroke-width="2"/>' +
      T(89, 35, badgeTxt.vi, badgeTxt.en, { size: 21, weight: 700, fill: badgeStroke });

    if (sc.zone) {
      s += '<rect x="176" y="12" width="210" height="56" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>' +
        T(281, 35, sc.zone.label.vi, sc.zone.label.en, { size: 21, weight: 700, fill: '#b91c1c' });
    }

    s += '</svg>';
    return s;
  }

  function mount(host, ctx) {
    var curScene = 'eating';
    var curAction = null;
    var visited = { eating: true };

    var wrap = document.createElement('div');
    wrap.className = 'b7db-widget';

    var sceneBar = document.createElement('div');
    sceneBar.setAttribute('data-role', 'scene-bar');
    sceneBar.style.display = 'flex';
    sceneBar.style.flexWrap = 'wrap';
    sceneBar.style.gap = '6px';
    sceneBar.style.marginBottom = '10px';

    var sceneBtns = {};
    SCENES.forEach(function (sc) {
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('data-role', 'scene-' + sc.id);
      b.setAttribute('data-scene', sc.id);
      setBi(b, sc.label);
      b.onclick = function () {
        curScene = sc.id;
        curAction = null;
        visited[sc.id] = true;
        if (visited['stiff-wag'] && visited['relaxed'] && ctx && typeof ctx.done === 'function') {
          ctx.done('task-compare-signals');
        }
        render();
      };
      sceneBtns[sc.id] = b;
      sceneBar.appendChild(b);
    });

    var stage = document.createElement('div');
    stage.setAttribute('data-role', 'stage');

    var signalBox = document.createElement('div');
    signalBox.setAttribute('data-role', 'signal-note');
    signalBox.style.margin = '8px 0';

    var actionBar = document.createElement('div');
    actionBar.setAttribute('data-role', 'action-bar');
    actionBar.style.display = 'flex';
    actionBar.style.flexWrap = 'wrap';
    actionBar.style.gap = '6px';
    actionBar.style.margin = '8px 0';

    var actionBtns = {};
    ACTIONS.forEach(function (act) {
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('data-role', 'action-' + act.id);
      b.setAttribute('data-action', act.id);
      setBi(b, act.label);
      b.onclick = function () {
        curAction = act.id;
        var res = checkChoice(curScene, act.id);
        setBi(feedback, res.text);
        feedback.setAttribute('data-ok', res.ok ? '1' : '0');
        if (res.ok && ctx && typeof ctx.done === 'function') {
          if (curScene === 'approaching') ctx.done('task-approaching');
        }
        updateActionStyles();
      };
      actionBtns[act.id] = b;
      actionBar.appendChild(b);
    });

    var feedback = document.createElement('div');
    feedback.setAttribute('data-role', 'feedback');
    feedback.style.marginTop = '8px';

    function updateActionStyles() {
      ACTIONS.forEach(function (act) {
        var b = actionBtns[act.id];
        b.setAttribute('aria-pressed', curAction === act.id ? 'true' : 'false');
      });
    }

    function render() {
      var sc = sceneById(curScene);
      SCENES.forEach(function (item) {
        sceneBtns[item.id].setAttribute('aria-pressed', item.id === curScene ? 'true' : 'false');
      });
      stage.innerHTML = drawScene(curScene);
      setBi(signalBox, sc.signal);
      setBi(feedback, {
        vi: 'Chọn một cách ứng xử an toàn cho tình huống này.',
        en: 'Pick a safe action for this situation.'
      });
      feedback.setAttribute('data-ok', '');
      updateActionStyles();
    }

    wrap.appendChild(sceneBar);
    wrap.appendChild(stage);
    wrap.appendChild(signalBox);
    wrap.appendChild(actionBar);
    wrap.appendChild(feedback);
    host.appendChild(wrap);
    render();
  }

  mount.model = {
    SCENES: SCENES,
    ACTIONS: ACTIONS,
    sceneById: sceneById,
    checkChoice: checkChoice,
    drawScene: drawScene
  };

  KL.registerWidget('b7-dog-bite/dog-signals', mount);
})(typeof window !== 'undefined' ? window : globalThis);
