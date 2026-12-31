/* [Gemini] s1-senses-care/help · Interactive sense-care room & predict tab (grade 1, Tự nhiên và Xã hội).
 * Pure model: better(scene, choice), loudAt(steps), SCENES.
 */
(function (root) {
  'use strict';
  var KL = root.KL, styled = false;
  var INK = '#1e293b', SKIN = '#fcd9b6', LINE = '#9a3412';

  function q(vi, en) { return { vi: vi, en: en }; }

  /* ---------- Pure model ---------- */
  var SCENES = [
    {
      id: 'read',
      title: q('Đọc sách', 'Reading'),
      good: 'lamp',
      prompt: q('Phòng hơi tối khi đọc sách. Con giúp bạn nhỏ chọn nhé.', 'The room is dim for reading. Help the child choose.'),
      choices: [
        { id: 'lamp', text: q('Bật thêm đèn sáng', 'Turn on the lamp') },
        { id: 'close', text: q('Đưa sách sát mắt', 'Hold book very close') }
      ],
      okMsg: q('Đèn sáng rồi! Đủ ánh sáng và giữ khoảng cách giúp mắt dễ chịu.', 'Nice and bright! Good light and space keep eyes comfortable.'),
      badMsg: q('Con nhìn góc bàn tối om kìa. Đưa sách sát mắt làm mắt nhanh mỏi lắm.', 'Look at the dark desk corner. Holding the book too close tires eyes quickly.')
    },
    {
      id: 'sound',
      title: q('Nghe loa', 'Speaker'),
      good: 'lower',
      prompt: q('Chiếc loa đang mở tiếng rất to. Con chọn cách nào?', 'The speaker is playing very loudly. What should we do?'),
      choices: [
        { id: 'near', text: q('Ngồi sát gần loa', 'Sit right by speaker') },
        { id: 'lower', text: q('Vặn nhỏ loa lại', 'Turn volume down') }
      ],
      okMsg: q('Tiếng loa dịu xuống rồi! Nghe âm lượng vừa phải giúp giữ gìn đôi tai.', 'Much gentler now! A soft volume looks after your ears.'),
      badMsg: q('Con nhìn các vòng tiếng to từ loa kìa. Ngồi sát thêm sẽ càng chói tai.', 'Look at the big sound waves from the speaker. Sitting closer makes it even louder.')
    },
    {
      id: 'hot',
      title: q('Cốc nóng', 'Hot cup'),
      good: 'cool',
      prompt: q('Cốc nước nóng mới rót, còn bốc hơi nhiều. Con giúp bạn nhé.', 'The freshly poured drink is still steaming. Help the child.'),
      choices: [
        { id: 'cool', text: q('Thổi cho bớt nóng', 'Blow to cool it') },
        { id: 'sip', text: q('Uống ngay lúc nóng', 'Drink while steaming') }
      ],
      okMsg: q('Nước nguội bớt rồi! Chờ và thổi nguội giúp lưỡi không bị bỏng.', 'Cooler now! Waiting and blowing gently keeps the tongue safe.'),
      badMsg: q('Con nhìn làn hơi đang bay lên từ miệng cốc kìa. Uống ngay dễ bỏng lưỡi.', 'Look at the steam rising from the cup. Sipping right away can burn the tongue.')
    },
    {
      id: 'sun',
      title: q('Ra nắng', 'Sunny out'),
      good: 'hat',
      prompt: q('Ngoài sân đang nắng gắt, bạn nhỏ chuẩn bị đi ra ngoài.', 'It is very sunny outside and the child is heading out.'),
      choices: [
        { id: 'bare', text: q('Đi đầu trần luôn', 'Go with no hat') },
        { id: 'hat', text: q('Đội mũ che nắng', 'Wear a sun hat') }
      ],
      okMsg: q('Bạn đã đội mũ rộng vành! Che nắng giúp bảo vệ cả da và mắt.', 'Sun hat on! Shading yourself protects both skin and eyes.'),
      badMsg: q('Con nhìn nắng chiếu thẳng xuống sân kìa. Ra ngoài cần che nắng cho da.', 'Look at the bright sun overhead. Skin needs shade when going outside.')
    }
  ];

  function better(sceneId, choiceId) {
    var sc = SCENES.find(function (s) { return s.id === sceneId; });
    return !!(sc && sc.good === choiceId);
  }

  /* Strictly decreasing loudness level (unitless, never printed as a number on screen) */
  function loudAt(steps) {
    var n = Number(steps);
    if (!Number.isFinite(n) || n < 0) n = 0;
    return 1 / (1 + n);
  }

  /* ---------- SVG drawing helpers (clothed child with hair, eyes, mouth, arms, legs) ---------- */
  function childSvg(cx, cy, s, opts) {
    opts = opts || {};
    var shirt = opts.shirt || '#38bdf8';
    var hat = opts.hat
      ? '<path d="M-24,-34 Q0,-56 24,-34 Z" fill="#f59e0b" stroke="#b45309" stroke-width="2.5"/><ellipse cx="0" cy="-34" rx="30" ry="6" fill="#fbbf24" stroke="#b45309" stroke-width="2.2"/>'
      : '';
    var glasses = opts.glasses
      ? '<circle cx="-7" cy="-24" r="6" fill="none" stroke="#1e3a8a" stroke-width="2.4"/><circle cx="7" cy="-24" r="6" fill="none" stroke="#1e3a8a" stroke-width="2.4"/><line x1="-1" y1="-24" x2="1" y2="-24" stroke="#1e3a8a" stroke-width="2.2"/>'
      : '';
    var mouth = opts.uneasy
      ? '<path d="M-5,-12 Q0,-16 5,-12" fill="none" stroke="' + LINE + '" stroke-width="2.4" stroke-linecap="round"/>'
      : '<path d="M-6,-15 Q0,-9 6,-15" fill="none" stroke="' + LINE + '" stroke-width="2.4" stroke-linecap="round"/>';
    return '<g transform="translate(' + cx + ' ' + cy + ') scale(' + (s || 1) + ')">' +
      '<rect x="-13" y="34" width="10" height="26" rx="4" fill="#334155"/>' +
      '<rect x="3" y="34" width="10" height="26" rx="4" fill="#334155"/>' +
      '<line x1="-18" y1="8" x2="-32" y2="24" stroke="' + SKIN + '" stroke-width="8" stroke-linecap="round"/>' +
      '<line x1="18" y1="8" x2="32" y2="24" stroke="' + SKIN + '" stroke-width="8" stroke-linecap="round"/>' +
      '<rect x="-19" y="0" width="38" height="36" rx="10" fill="' + shirt + '" stroke="#1e3a8a" stroke-width="2.2"/>' +
      '<circle cx="0" cy="-22" r="19" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="2.4"/>' +
      '<path d="M-19,-25 Q-15,-44 0,-42 Q15,-44 19,-25 Q10,-33 0,-33 Q-10,-33 -19,-25 Z" fill="' + INK + '"/>' +
      '<circle cx="-7" cy="-24" r="2.6" fill="' + INK + '"/><circle cx="7" cy="-24" r="2.6" fill="' + INK + '"/>' +
      glasses + mouth + hat +
      '</g>';
  }

  function soundWaves(x, y, count) {
    var s = '';
    for (var i = 0; i < count; i++) {
      s += '<path d="M' + (x + i * 16) + ',' + (y - 16 - i * 8) + ' q12,' + (16 + i * 8) + ' 0,' + (32 + i * 16) + '" fill="none" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/>';
    }
    return s;
  }

  /* One loud speaker: the same waves always leave it, and they fade on the way */
  function fadingWaves(x, y) {
    var s = '';
    for (var i = 0; i < 6; i++) {
      s += '<path d="M' + (x + i * 32) + ',' + (y - 18 - i * 7) + ' q12,' + (18 + i * 7) + ' 0,' + (36 + i * 14) + '" fill="none" stroke="#dc2626" stroke-width="' + (6 - i * 0.9).toFixed(1) + '" stroke-opacity="' + (1 - i * 0.15).toFixed(2) + '" stroke-linecap="round"/>';
    }
    return s;
  }

  function sceneSvg(sceneId, fixed) {
    if (sceneId === 'read') {
      var bg = fixed ? '#fefce8' : '#334155';
      var lampFill = fixed ? '#fde047' : '#94a3b8';
      var glow = fixed ? '<polygon points="296,64 236,164 356,164" fill="#fef08a" opacity="0.45"/>' : '';
      return '<rect width="400" height="190" rx="14" fill="' + bg + '"/>' +
        glow +
        childSvg(114, 108, 0.95, { shirt: '#22c55e', uneasy: !fixed }) +
        '<rect x="24" y="146" width="352" height="22" rx="6" fill="#d97706"/>' +
        '<rect x="292" y="64" width="8" height="82" fill="#475569"/>' +
        '<path d="M270,64 L322,64 L310,40 L282,40 Z" fill="' + lampFill + '" stroke="#475569" stroke-width="2.5"/>' +
        '<rect x="172" y="128" width="66" height="18" rx="4" fill="#ffffff" stroke="#3b82f6" stroke-width="2.5"/>';
    }
    if (sceneId === 'sound') {
      return '<rect width="400" height="190" rx="14" fill="#f8fafc"/>' +
        '<rect x="34" y="60" width="62" height="86" rx="10" fill="#334155" stroke="#0f172a" stroke-width="3"/>' +
        '<circle cx="65" cy="86" r="10" fill="#94a3b8"/><circle cx="65" cy="120" r="18" fill="#64748b" stroke="#cbd5e1" stroke-width="2.5"/>' +
        soundWaves(112, 102, fixed ? 1 : 4) +
        childSvg(292, 114, 0.95, { shirt: '#38bdf8', uneasy: !fixed });
    }
    if (sceneId === 'hot') {
      var steam = fixed
        ? '<path d="M254,96 q-4,-8 0,-16" fill="none" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round"/>'
        : '<path d="M236,100 q-8,-12 0,-24 q8,-12 0,-24 M256,100 q-8,-12 0,-24 q8,-12 0,-24 M276,100 q-8,-12 0,-24 q8,-12 0,-24" fill="none" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>';
      return '<rect width="400" height="190" rx="14" fill="#fffbeb"/>' +
        childSvg(124, 110, 0.95, { shirt: '#f97316', uneasy: !fixed }) +
        '<rect x="24" y="148" width="352" height="20" rx="6" fill="#d97706"/>' +
        '<path d="M226,106 L286,106 L278,148 L234,148 Z" fill="#fef3c7" stroke="#92400e" stroke-width="3.5" stroke-linejoin="round"/>' +
        '<path d="M284,114 C304,114 304,138 282,138" fill="none" stroke="#92400e" stroke-width="3.5" stroke-linecap="round"/>' +
        steam;
    }
    /* sun */
    var rays = '';
    for (var i = 0; i < 8; i++) {
      var a = i * Math.PI / 4;
      rays += '<line x1="' + (318 + Math.cos(a) * 26).toFixed(1) + '" y1="' + (52 + Math.sin(a) * 26).toFixed(1) + '" x2="' + (318 + Math.cos(a) * 38).toFixed(1) + '" y2="' + (52 + Math.sin(a) * 38).toFixed(1) + '" stroke="#f59e0b" stroke-width="4" stroke-linecap="round"/>';
    }
    return '<rect width="400" height="190" rx="14" fill="#e0f2fe"/>' +
      '<rect x="0" y="144" width="400" height="46" fill="#86efac"/>' +
      rays + '<circle cx="318" cy="52" r="20" fill="#fbbf24" stroke="#f59e0b" stroke-width="3"/>' +
      childSvg(146, 114, 0.95, { shirt: '#ec4899', hat: fixed, uneasy: !fixed });
  }

  /* ---------- Styles ---------- */
  var CSS = [
    '.sc-wrap{display:flex;flex-direction:column;gap:12px;font-family:inherit}',
    '.sc-tabs,.sc-scenes,.sc-actions{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}',
    '.sc-btn{min-height:56px;min-width:56px;padding:8px 14px;border-radius:14px;border:2.5px solid #cbd5e1;background:#fff;color:#1e293b;font-weight:700;font-size:16px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:8px}',
    '.sc-btn.active{border-color:#2563eb;background:#eff6ff;color:#1d4ed8}',
    '.sc-btn.done{border-color:#16a34a;background:#f0fdf4;color:#15803d}',
    '.sc-btn:disabled{opacity:.45;cursor:not-allowed}',
    '.sc-btn:focus-visible{outline:3px solid #2563eb;outline-offset:2px}',
    '.sc-stage{background:#f8fafc;border:2px solid #cbd5e1;border-radius:16px;padding:8px;display:flex;justify-content:center}',
    '.sc-stage svg{width:100%;max-width:400px;height:auto;display:block}',
    '.sc-msg{min-height:52px;padding:10px 14px;border-radius:14px;background:#eff6ff;border:2px solid #bfdbfe;color:#1e293b;font-weight:700;font-size:17px;text-align:center}'
  ].join('\n');

  /* ---------- Widget ---------- */
  function widget(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi;
    if (!styled) { KL.ui.addStyle('s1-sc', CSS); styled = true; }

    var mode = 'room';
    var sceneIdx = 0;
    var solved = {};      // sceneId -> true once helped
    var fixed = {};       // sceneId -> what the picture shows now (last choice)
    var guess = null;     // 'louder' | 'quieter' | 'same'
    var revealed = false;

    var msgEl = h('div', { 'class': 'sc-msg', 'data-role': 'sc-msg', 'aria-live': 'polite' }, []);
    var bodyEl = h('div', { 'class': 'sc-body' }, []);
    var tabRoom = h('button', { type: 'button', 'class': 'sc-btn', 'data-role': 'tab-room', onclick: function () { switchMode('room'); } }, [bi(q('Giúp bạn nhỏ', 'Help out'))]);
    var tabPredict = h('button', { type: 'button', 'class': 'sc-btn', 'data-role': 'tab-predict', onclick: function () { switchMode('predict'); } }, [bi(q('Đoán trước', 'Predict'))]);

    var wrap = h('div', { 'class': 'sc-wrap' }, [
      h('div', { 'class': 'sc-tabs' }, [tabRoom, tabPredict]),
      bodyEl,
      msgEl
    ]);
    KL.ui.clear(host);
    host.appendChild(wrap);

    function setMsg(textObj, speakNow) {
      KL.ui.clear(msgEl);
      msgEl.appendChild(bi(textObj));
      if (speakNow && KL.speak && KL.speak.say) KL.speak.say(textObj);
    }

    function solvedCount() { return Object.keys(solved).length; }

    function switchMode(next) {
      mode = next;
      render();
      if (mode === 'room') {
        setMsg(SCENES[sceneIdx].prompt, true);
      } else {
        setMsg(q('Loa đang phát to. Nếu bạn nhỏ bước ra xa loa, tiếng nghe thế nào?', 'The speaker is loud. If the child steps far back, how will it sound?'), true);
      }
    }

    function selectScene(i) {
      sceneIdx = i;
      render();
      setMsg(SCENES[sceneIdx].prompt, true);
    }

    function pickChoice(choiceId) {
      var sc = SCENES[sceneIdx];
      if (better(sc.id, choiceId)) {
        solved[sc.id] = fixed[sc.id] = true;
        if (ctx && ctx.done) {
          ctx.done('help-one');
          if (solvedCount() === SCENES.length) ctx.done('help-all');
        }
        render();
        setMsg(sc.okMsg, true);
      } else {
        fixed[sc.id] = false;
        render();
        setMsg(sc.badMsg, true);
      }
    }

    function renderRoom() {
      var sc = SCENES[sceneIdx];
      var isFixed = !!fixed[sc.id];

      var sceneBtns = SCENES.map(function (s, i) {
        var cls = 'sc-btn' + (i === sceneIdx ? ' active' : '') + (solved[s.id] ? ' done' : '');
        return h('button', {
          type: 'button',
          'class': cls,
          'data-role': 'scene-' + s.id,
          onclick: function () { selectScene(i); }
        }, [bi(s.title)]);
      });

      var svgEl = KL.svg.create(400, 190);
      svgEl.setAttribute('data-role', 'room-svg');
      svgEl.setAttribute('data-scene', sc.id);
      svgEl.setAttribute('data-fixed', isFixed ? '1' : '0');
      svgEl.setAttribute('data-solved', String(solvedCount()));
      svgEl.innerHTML = sceneSvg(sc.id, isFixed);

      var choiceBtns = sc.choices.map(function (ch) {
        return h('button', {
          type: 'button',
          'class': 'sc-btn',
          'data-role': 'choice-' + ch.id,
          onclick: function () { pickChoice(ch.id); }
        }, [bi(ch.text)]);
      });

      return h('div', { 'class': 'sc-wrap' }, [
        h('div', { 'class': 'sc-scenes' }, sceneBtns),
        h('div', { 'class': 'sc-stage' }, [svgEl]),
        h('div', { 'class': 'sc-actions' }, choiceBtns)
      ]);
    }

    function renderPredict() {
      var steps = revealed ? 3 : 0;
      var childX = revealed ? 336 : 150;
      var svgEl = KL.svg.create(400, 190);
      svgEl.setAttribute('data-role', 'pred-svg');
      svgEl.setAttribute('data-revealed', revealed ? '1' : '0');
      svgEl.setAttribute('data-steps', String(steps));
      svgEl.innerHTML = '<rect width="400" height="190" rx="14" fill="#f8fafc"/>' +
        '<rect x="26" y="62" width="58" height="82" rx="10" fill="#334155" stroke="#0f172a" stroke-width="3"/>' +
        '<circle cx="55" cy="86" r="9" fill="#94a3b8"/><circle cx="55" cy="118" r="16" fill="#64748b" stroke="#cbd5e1" stroke-width="2.5"/>' +
        fadingWaves(98, 102) +
        childSvg(childX, 114, 0.92, { shirt: '#38bdf8', uneasy: !revealed });

      function pickGuess(val) {
        guess = val;
        revealed = false;
        render();
        setMsg(q('Con đã đoán rồi. Bây giờ bấm "Bước ra xa" để xem nhé.', 'Good guess. Now press "Step back" to see.'), true);
      }

      var bLoud = h('button', { type: 'button', 'class': 'sc-btn' + (guess === 'louder' ? ' active' : ''), 'data-role': 'guess-louder', onclick: function () { pickGuess('louder'); } }, [bi(q('To hơn', 'Louder'))]);
      var bQuiet = h('button', { type: 'button', 'class': 'sc-btn' + (guess === 'quieter' ? ' active' : ''), 'data-role': 'guess-quieter', onclick: function () { pickGuess('quieter'); } }, [bi(q('Nhỏ hơn', 'Quieter'))]);
      var bSame = h('button', { type: 'button', 'class': 'sc-btn' + (guess === 'same' ? ' active' : ''), 'data-role': 'guess-same', onclick: function () { pickGuess('same'); } }, [bi(q('Như cũ', 'The same'))]);

      var btnCheck = h('button', {
        type: 'button',
        'class': 'sc-btn',
        'data-role': 'pred-check',
        onclick: function () {
          if (!guess) return;
          revealed = true;
          if (ctx && ctx.done) ctx.done('predict');
          render();
          var msg = guess === 'quieter'
            ? q('Đúng rồi! Bước ra xa loa thì tiếng nghe nhỏ dịu hơn hẳn, dễ chịu cho tai.', 'Right! Stepping far from the speaker makes the sound much gentler for ears.')
            : q('Nhìn này! Khi bước ra xa loa, tiếng đến tai nhỏ dịu hơn hẳn.', 'Look! Stepping away from the speaker makes the sound reach your ears more gently.');
          setMsg(msg, true);
        }
      }, [bi(q('Bước ra xa', 'Step back'))]);
      btnCheck.disabled = !guess;

      return h('div', { 'class': 'sc-wrap' }, [
        h('div', { 'class': 'sc-stage' }, [svgEl]),
        h('div', { 'class': 'sc-actions' }, [bLoud, bQuiet, bSame]),
        h('div', { 'class': 'sc-actions' }, [btnCheck])
      ]);
    }

    function render() {
      tabRoom.className = 'sc-btn' + (mode === 'room' ? ' active' : '');
      tabPredict.className = 'sc-btn' + (mode === 'predict' ? ' active' : '');
      KL.ui.clear(bodyEl);
      bodyEl.appendChild(mode === 'room' ? renderRoom() : renderPredict());
    }

    render();
    setMsg(SCENES[0].prompt, false);
  }

  widget.model = {
    better: better,
    loudAt: loudAt,
    SCENES: SCENES
  };
  widget.art = {
    childSvg: childSvg
  };

  KL.registerWidget('s1-senses-care/help', widget);
})(typeof window !== 'undefined' ? window : globalThis);
