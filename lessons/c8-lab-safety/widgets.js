/* Widget for c8-lab-safety: six lab cases to judge as safe or unsafe, each with a picture. */
(function (root) {
  'use strict';

  var RULES = [
    {
      id: 'pour-label-up',
      category: 'chemical',
      safe: true,
      vi: 'Cô giáo rót hoá chất lỏng, mặt nhãn của lọ hướng lên trên.',
      en: 'The teacher pours a liquid chemical with the bottle label facing up.',
      whyVi: 'An toàn! Nếu có giọt hoá chất chảy dọc cổ lọ thì nó chảy ở mặt dưới, nhãn vẫn đọc được.',
      whyEn: 'Safe! Any drip runs down the lower side, so the label stays readable.'
    },
    {
      id: 'return-leftover',
      category: 'chemical',
      safe: false,
      vi: 'Đổ hoá chất dùng thừa trở lại lọ gốc cho tiết kiệm.',
      en: 'Pour leftover chemical back into the stock bottle to save it.',
      whyVi: 'Không an toàn! Hoá chất thừa dễ làm nhiễm bẩn hoặc gây phản ứng trong lọ gốc; cần xử lí theo hướng dẫn của thầy cô.',
      whyEn: 'Unsafe! Leftovers can contaminate or react inside the stock bottle; dispose of them as the teacher instructs.'
    },
    {
      id: 'heat-away',
      category: 'chemical',
      safe: true,
      vi: 'Thầy cô đun ống nghiệm: kẹp ở 1/3 từ miệng ống, miệng ống hướng về phía không có người.',
      en: 'The teacher heats a test tube: it is clamped 1/3 from the rim, with the mouth aimed away from everyone.',
      whyVi: 'An toàn! Nếu dung dịch sôi trào thì không bắn vào người. Đèn cồn chỉ do thầy cô dùng.',
      whyEn: 'Safe! If the liquid boils over, it will not splash anyone. Only the teacher uses an alcohol lamp.'
    },
    {
      id: 'sniff-direct',
      category: 'chemical',
      safe: false,
      vi: 'Mở lọ mất nhãn rồi đưa mũi lại gần để ngửi xem là chất gì.',
      en: 'Open an unlabeled bottle and bring your nose close to smell what it is.',
      whyVi: 'Không an toàn! Không mở, không ngửi, không tự đổ lọ mất nhãn; báo ngay cho thầy cô.',
      whyEn: 'Unsafe! Never open, sniff, or pour an unlabeled bottle; notify the teacher right away.'
    },
    {
      id: 'dc-led-resistor',
      category: 'electric',
      safe: true,
      vi: 'Có thầy cô bên cạnh, nối dây vào đầu ra DC 6 V (đỏ +, đen –) và mắc điện trở nối tiếp đèn LED.',
      en: 'With the teacher beside you, connect leads to the 6 V DC output (red +, black –) and wire a resistor in series with an LED.',
      whyVi: 'An toàn! Mạch KHTN 8 dùng nguồn DC nhỏ, đúng cực và có điện trở bảo vệ giúp LED không bị cháy.',
      whyEn: 'Safe! Grade 8 circuits use low-voltage DC, proper polarity, and a series resistor to protect the LED.'
    },
    {
      id: 'wet-hands-plug',
      category: 'electric',
      safe: false,
      vi: 'Một bạn tay còn ướt định tự cắm biến áp nguồn vào ổ điện 220 V.',
      en: 'A student whose hands are still wet is about to plug the power supply into the 220 V socket.',
      whyVi: 'Không an toàn! Nước dẫn điện, điện 220 V có thể gây chết người. Học sinh không tự cắm: chỉ thầy cô cắm nguồn, và tay phải khô.',
      whyEn: 'Unsafe! Water conducts electricity and 220 V mains can kill. Students never plug it in: only the teacher does, and with dry hands.'
    }
  ];

  var LABELS = [
    {
      id: 'naoh',
      name: 'Sodium hydroxide',
      formula: 'NaOH',
      state: { vi: 'Chất rắn (500 g)', en: 'Solid (500 g)' },
      hazard: { vi: 'Ăn mòn', en: 'Corrosive' },
      note: { vi: 'Hút ẩm và ăn mòn nhôm; chỉ thầy cô lấy, bằng dụng cụ sạch, khô, không phải nhôm, rồi đậy kín lọ.', en: 'Absorbs moisture and corrodes aluminum; only the teacher takes it, with a clean, dry, non-aluminum tool, then recaps tightly.' }
    },
    {
      id: 'hcl',
      name: 'Hydrochloric acid',
      formula: 'HCl 37%',
      state: { vi: 'Chất lỏng (dung dịch)', en: 'Liquid (solution)' },
      hazard: { vi: 'Ăn mòn · Kích ứng', en: 'Corrosive · Irritant' },
      note: { vi: 'Acid đặc: chỉ thầy cô mở và rót, nhãn hướng lên trên; pha loãng do thầy cô rót từ từ acid vào nước.', en: 'Concentrated acid: only the teacher opens and pours it, label facing up; the teacher dilutes it by pouring acid slowly into water.' }
    },
    {
      id: 'o2',
      name: 'Oxygen',
      formula: 'O₂ (UN 1072)',
      state: { vi: 'Chất khí (25 kg)', en: 'Gas (25 kg)' },
      hazard: { vi: 'Chất oxi hoá', en: 'Oxidizing gas' },
      note: { vi: 'Duy trì sự cháy mạnh; để xa nguồn lửa và nhiệt.', en: 'Supports rapid combustion; keep away from heat and flames.' }
    }
  ];

  function isSafe(id) {
    for (var i = 0; i < RULES.length; i++) {
      if (RULES[i].id === id) return RULES[i].safe;
    }
    return null;
  }

  /* One picture for each case. Before the answer it only shows the things on the bench, never someone doing the unsafe action;
   * after a right answer a green tick or a red "no" sign is added. */
  var ALTS = {
    'pour-label-up': { vi: 'Lọ hoá chất nghiêng trên một cốc thuỷ tinh, nhãn nằm ở mặt trên của lọ.', en: 'A chemical bottle tilted over a beaker, with its label on the upper side.' },
    'return-leftover': { vi: 'Cốc hoá chất thừa, mũi tên có dấu hỏi chỉ về lọ gốc.', en: 'A beaker of leftover chemical and an arrow with a question mark towards the stock bottle.' },
    'heat-away': { vi: 'Ống nghiệm nghiêng được kẹp gần miệng, đáy ở trên ngọn lửa đèn cồn, miệng hướng về chỗ trống.', en: 'A tilted test tube clamped near its mouth, its bottom above an alcohol lamp flame, its mouth towards an empty space.' },
    'sniff-direct': { vi: 'Một lọ đậy nắp, nhãn đã bong mất.', en: 'A closed bottle whose label has come off.' },
    'dc-led-resistor': { vi: 'Nguồn DC 6 V, đèn LED và điện trở mắc thành một vòng nối tiếp.', en: 'A 6 V DC supply, an LED, and a resistor connected in one series loop.' },
    'wet-hands-plug': { vi: 'Ổ điện 220 V, phích cắm chưa cắm và những giọt nước.', en: 'A 220 V socket, a plug that is not plugged in, and drops of water.' }
  };
  function picture(id, solved) {
    var S = root.KL.svg, T = S.t, ink = '#334155';
    function label(x, y, vi, en, fill) { return T(x, y, vi, en, { size: 22, weight: 700, fill: fill || ink }); }
    function beaker(x, y, w, h, level, fill) {
      return '<rect x="' + (x + 2) + '" y="' + (y + h - level) + '" width="' + (w - 4) + '" height="' + (level - 2) + '" fill="' + fill + '"/>' +
        '<path d="M' + x + ' ' + y + ' V' + (y + h) + ' H' + (x + w) + ' V' + y + '" fill="none" stroke="#475569" stroke-width="3"/>';
    }
    function bottle(cx, y, tag) {
      return '<rect x="' + (cx - 14) + '" y="' + y + '" width="28" height="14" rx="4" fill="#475569"/>' +
        '<rect x="' + (cx - 10) + '" y="' + (y + 14) + '" width="20" height="12" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>' +
        '<rect x="' + (cx - 36) + '" y="' + (y + 26) + '" width="72" height="84" rx="10" fill="#e0f2fe" stroke="#475569" stroke-width="3"/>' + tag;
    }
    function drop(x, y) { return '<path data-drop="1" d="M' + x + ' ' + (y - 13) + ' Q' + (x + 12) + ' ' + (y + 4) + ' ' + x + ' ' + (y + 8) + ' Q' + (x - 12) + ' ' + (y + 4) + ' ' + x + ' ' + (y - 13) + ' Z" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>'; }
    /* a point of a tilted thing: u along its axis, n across it */
    function turned(ox, oy, deg) {
      var a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
      return function (list) { return list.map(function (p) { return (ox + p[0] * c - p[1] * s).toFixed(1) + ',' + (oy + p[0] * s + p[1] * c).toFixed(1); }).join(' '); };
    }
    var at, body = '';
    if (id === 'pour-label-up') {
      at = turned(110, 100, 24);
      body = '<path data-part="stream" d="M191 138 Q204 144 206 168" fill="none" stroke="#38bdf8" stroke-width="5"/>' +
        '<polygon points="' + at([[-56, -30], [34, -30], [56, -11], [88, -11], [88, 11], [56, 11], [34, 30], [-56, 30]]) + '" fill="#e0f2fe" stroke="#475569" stroke-width="3"/>' +
        '<polygon data-part="label" points="' + at([[-46, -36], [26, -36], [26, -29], [-46, -29]]) + '" fill="#2563eb"/>' +
        label(250, 40, 'Nhãn ở mặt trên', 'Label on top', '#1d4ed8') + beaker(176, 134, 92, 68, 36, '#bae6fd');
    } else if (id === 'return-leftover') {
      body = beaker(46, 66, 88, 76, 34, '#bae6fd') + label(90, 170, 'Còn thừa', 'Leftover') + S.arrow(156, 104, 238, 104, '#64748b', 4) + label(197, 82, '?', '?', '#b91c1c') +
        bottle(300, 32, '<rect x="272" y="76" width="56" height="42" rx="4" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/><rect x="280" y="88" width="40" height="5" fill="#94a3b8"/><rect x="280" y="100" width="28" height="5" fill="#94a3b8"/>') + label(300, 170, 'Lọ gốc', 'Stock bottle');
    } else if (id === 'heat-away') {
      at = turned(98, 108, -32);
      body = '<path data-part="flame" d="M104 98 Q128 142 104 160 Q80 142 104 98 Z" fill="#fb923c"/><polygon data-part="liquid" points="' + at([[8, -13], [52, -13], [34, 13], [8, 13], [0, 7], [0, -7]]) + '" fill="#7dd3fc"/>' +
        '<polyline data-part="tube" points="' + at([[156, -13], [8, -13], [0, -7], [0, 7], [8, 13], [156, 13]]) + '" fill="none" stroke="#475569" stroke-width="3"/>' +
        '<polygon data-part="clamp" points="' + at([[98, -18], [110, -18], [110, 18], [98, 18]]) + '" fill="#92400e"/>' +
        '<rect x="98" y="158" width="12" height="10" fill="#475569"/><rect x="72" y="168" width="64" height="34" rx="8" fill="#e9d5ff" stroke="#475569" stroke-width="3"/>' +
        label(312, 86, 'Chỗ trống', 'Empty space', '#166534') + label(216, 150, 'Kẹp 1/3', 'Clamp at 1/3', '#92400e');
    } else if (id === 'sniff-direct') {
      body = bottle(200, 32, '<rect x="172" y="76" width="56" height="42" rx="4" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 4"/>' + label(200, 105, '?', '?', '#b91c1c')) + label(200, 170, 'Lọ mất nhãn', 'Unlabeled bottle');
    } else if (id === 'dc-led-resistor') {
      body = '<rect x="70" y="52" width="250" height="100" fill="none" stroke="#334155" stroke-width="3"/>' +
        '<rect x="20" y="66" width="100" height="72" rx="8" fill="#f1f5f9" stroke="#1e293b" stroke-width="2"/><circle data-pole="plus" cx="70" cy="66" r="9" fill="#dc2626"/><circle data-pole="minus" cx="70" cy="138" r="9" fill="#0f172a"/>' + label(70, 110, 'DC 6 V', 'DC 6 V') +
        '<circle cx="320" cy="102" r="17" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/><polygon data-part="led" points="312,95 328,95 320,107" fill="#ca8a04"/><path d="M312 109 H328" fill="none" stroke="#ca8a04" stroke-width="2"/>' + label(268, 108, 'LED', 'LED', '#854d0e') +
        '<rect data-part="resistor" x="170" y="142" width="54" height="20" rx="4" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>' + label(197, 182, 'Điện trở', 'Resistor', '#166534');
    } else {
      body = '<rect x="40" y="38" width="88" height="88" rx="10" fill="#ffffff" stroke="#475569" stroke-width="3"/><circle cx="68" cy="82" r="6" fill="#334155"/><circle cx="100" cy="82" r="6" fill="#334155"/>' + label(104, 164, 'Ổ điện 220 V', '220 V socket', '#b91c1c') +
        '<path d="M262 82 H330 V52" fill="none" stroke="#334155" stroke-width="5"/><rect data-part="plug" x="210" y="62" width="54" height="40" rx="8" fill="#475569"/><path d="M210 72 H186 M210 92 H186" fill="none" stroke="#94a3b8" stroke-width="5"/>' +
        drop(222, 122) + drop(248, 130) + drop(276, 116) + label(296, 164, 'Nước trên tay', 'Water on hands', '#0369a1');
    }
    if (solved) {
      body += isSafe(id) ? '<g data-mark="safe"><circle cx="364" cy="34" r="19" fill="#16a34a"/><path d="M354 35 L361 42 L375 27" fill="none" stroke="#ffffff" stroke-width="5"/></g>'
        : '<g data-mark="unsafe"><circle cx="364" cy="34" r="16" fill="#ffffff" stroke="#dc2626" stroke-width="6"/><path d="M353 23 L375 45" fill="none" stroke="#dc2626" stroke-width="6"/></g>';
    }
    return S.card(body, 214);
  }

  function readLabel(id) {
    for (var i = 0; i < LABELS.length; i++) {
      if (LABELS[i].id === id) return LABELS[i];
    }
    return null;
  }

  function tasksDone(state) {
    var done = [];
    if (!state) return done;
    if (state.checkedChem >= 1) done.push('chemical');
    if (state.checkedElec >= 1) done.push('electric');
    if (state.correctCount >= 4) done.push('four');
    return done;
  }

  var model = {
    RULES: RULES,
    LABELS: LABELS,
    isSafe: isSafe,
    readLabel: readLabel,
    tasksDone: tasksDone,
    ALTS: ALTS,
    picture: picture
  };

  function widget(container, ctx) {
    var h = root.KL.ui.h;
    var bi = root.KL.ui.bi;
    var clear = root.KL.ui.clear;

    /* results: cases answered right. answer: the choice made during the present visit (null = not yet).
     * After a wrong choice the explanation is shown, so the case counts only when it is opened again later. */
    var state = { idx: 0, results: {}, answer: null, checkedChem: 0, checkedElec: 0, correctCount: 0 };
    var reported = {};

    function syncTasks() {
      var chem = 0, elec = 0, total = 0;
      RULES.forEach(function (r) {
        if (!state.results[r.id]) return;
        total++;
        if (r.category === 'chemical') chem++;
        if (r.category === 'electric') elec++;
      });
      state.checkedChem = chem;
      state.checkedElec = elec;
      state.correctCount = total;
      tasksDone(state).forEach(function (id) {
        if (reported[id]) return;
        reported[id] = true;
        ctx.done(id);
      });
    }

    function open(k) {
      if (k !== state.idx) {
        state.idx = k;
        state.answer = state.results[RULES[k].id] ? RULES[k].safe : null;
      }
      draw();
    }

    function choose(answerSafe) {
      var item = RULES[state.idx];
      if (state.answer !== null) return;
      state.answer = answerSafe;
      if (answerSafe === item.safe) state.results[item.id] = true;
      syncTasks();
      draw();
    }

    function put(el, text) { clear(el); el.appendChild(bi(text)); }

    /* Everything is built once; draw() changes only texts, the picture and the pressed state, so the keyboard keeps its place. */
    var tabs = RULES.map(function (r, k) {
      return h('button', { type: 'button', 'data-case': r.id, onclick: function () { open(k); } });
    });
    var choices = [
      h('button', { type: 'button', 'data-choice': 'safe', onclick: function () { choose(true); } }, [bi({ vi: 'An toàn', en: 'Safe' })]),
      h('button', { type: 'button', 'data-choice': 'unsafe', onclick: function () { choose(false); } }, [bi({ vi: 'Không an toàn', en: 'Unsafe' })])
    ];
    var group = h('div', { class: 'wk-label' });
    var text = h('div', { class: 'wk-value' });
    var pic = h('div', { role: 'img', style: 'max-width:420px;margin:.5rem auto' });
    var progress = h('div', { class: 'wk-label', 'data-role': 'progress', style: 'margin-top:.5rem' });
    var msg = h('div', { class: 'wk-msg', 'aria-live': 'polite' });

    function draw() {
      var item = RULES[state.idx], answered = state.answer !== null, ok = state.answer === item.safe;
      tabs.forEach(function (b, k) {
        var mark = state.results[RULES[k].id] ? ' ✓' : '';
        b.setAttribute('aria-pressed', k === state.idx ? 'true' : 'false');
        put(b, { vi: 'Tình huống ' + (k + 1) + mark, en: 'Case ' + (k + 1) + mark });
      });
      choices.forEach(function (b, i) {
        b.setAttribute('aria-pressed', answered && state.answer === (i === 0) ? 'true' : 'false');
        b.setAttribute('aria-disabled', answered ? 'true' : 'false');
      });
      put(group, item.category === 'chemical'
        ? { vi: 'Nhóm: Hoá chất và dụng cụ', en: 'Group: Chemicals and glassware' }
        : { vi: 'Nhóm: Thiết bị điện', en: 'Group: Electrical equipment' });
      put(text, { vi: item.vi, en: item.en });
      pic.innerHTML = picture(item.id, answered && ok);
      pic.setAttribute('aria-label', ALTS[item.id].vi + ' / ' + ALTS[item.id].en);
      put(progress, { vi: 'Đánh giá đúng: ' + state.correctCount + '/' + RULES.length + ' tình huống', en: 'Judged correctly: ' + state.correctCount + '/' + RULES.length + ' cases' });
      put(msg, !answered ? { vi: 'Con nghĩ sao? Chọn “An toàn” hoặc “Không an toàn”.', en: 'What do you think? Pick “Safe” or “Unsafe”.' }
        : ok ? { vi: 'Chính xác! ' + item.whyVi, en: 'Correct! ' + item.whyEn }
          : { vi: 'Chưa đúng. ' + item.whyVi + ' Xem tình huống khác rồi quay lại chọn lại nhé.', en: 'Not quite. ' + item.whyEn + ' Look at another case, then come back and choose again.' });
    }

    clear(container);
    [h('div', { class: 'wk-seg', role: 'group', 'aria-label': 'Tình huống / Cases' }, tabs), group, text, pic,
      h('div', { class: 'wk-seg', role: 'group', 'aria-label': 'Con chọn / Your choice' }, choices), msg, progress].forEach(function (el) { container.appendChild(el); });
    draw();
  }

  widget.model = model;
  root.KL.registerWidget('c8-lab-safety/lab-check', widget);
})(typeof window === 'undefined' ? globalThis : window);
