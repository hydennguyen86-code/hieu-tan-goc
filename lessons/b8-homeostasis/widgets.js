/* b8-homeostasis/lab-reader. Version 3: three games, guess first and only then see the result (what the body does, a glucose slip, a uric acid slip).
 * Only the first guess of a case counts. All readings are made-up numbers. 18 mg/dL = 1 mmol/L because 1 mol of C6H12O6 is 180 g.
 * No state may show 5.2 (b8ho-p1), 390 (b8ho-p4), 4.8 or 7.3 (b8ho-p6), 7.6 (b8ho-a1), nor say that salt leaves in urine (b8ho-p5). */
(function (root) {
  'use strict';
  var KL = root.KL, NEED = 4, NB = '\u00a0';

  var RANGES = {
    glucose: { min: 3.9, max: 6.4, diabetesFast: 7.0, scaleMin: 2.0, scaleMax: 10.0, unit: 'mmol/L' },
    uricAcid: { male: { min: 210, max: 420 }, female: { min: 150, max: 350 }, scaleMin: 80, scaleMax: 520, unit: 'μmol/L' }
  };
  function getBounds(test, sex) {
    if (test === 'glucose') return { min: RANGES.glucose.min, max: RANGES.glucose.max, unit: RANGES.glucose.unit };
    var s = sex === 'female' ? 'female' : 'male';
    return { min: RANGES.uricAcid[s].min, max: RANGES.uricAcid[s].max, unit: RANGES.uricAcid.unit };
  }
  function place(value, low, high) { return value < low ? 'low' : value > high ? 'high' : 'normal'; }
  function status(test, value, sex) { var b = getBounds(test, sex); return place(value, b.min, b.max); }

  function vi(n) { return String(n).replace('.', ','); }
  /** a sentence in both languages; in Vietnamese a number and its unit never part */
  function q(v, e) { return { vi: v.replace(/(\d) (mmol|μmol|mg)/g, '$1' + NB + '$2'), en: e }; }

  /** First tries of a group of cases. A miss locks the case until a NEW case is right the first time;
   *  when every case left is locked, all of them open again. */
  function marks(ids) {
    var ok = {}, lock = {};
    return {
      ok: ok, lock: lock,
      count: function () { return Object.keys(ok).length; },
      guess: function (id, right) {
        var out = { reopened: false, freed: false };
        if (ok[id] || lock[id]) return out;
        if (right) {
          ok[id] = true; out.freed = Object.keys(lock).length > 0;
          Object.keys(lock).forEach(function (k) { delete lock[k]; });
        } else {
          lock[id] = true;
          if (ids.every(function (k) { return ok[k] || lock[k]; })) {
            out.reopened = true;
            Object.keys(lock).forEach(function (k) { delete lock[k]; });
          }
        }
        return out;
      }
    };
  }

  /* ---------- game 1: something drifts; what does the body do? three pairs that pull in opposite directions ---------- */
  var ACT = {
    fast: q('Thở nhanh, sâu hơn', 'Breathe faster, deeper'), slow: q('Thở chậm lại dần', 'Breathe more slowly'),
    shiver: q('Cơ run lên', 'Muscles shiver'), sweat: q('Đổ mồ hôi', 'Sweat'),
    little: q('Nước tiểu ít, sẫm màu', 'Little, dark urine'), lots: q('Nước tiểu nhiều, nhạt màu', 'Lots of pale urine')
  };
  var CO2 = q('CO₂ trong máu', 'CO₂ in the blood'), HEAT = q('Thân nhiệt', 'Body heat'), WATER = q('Nước trong cơ thể', 'Water in the body');
  var BODY = [
    { id: 'stairs', name: q('Chạy cầu thang', 'Running upstairs'), what: CO2, side: 'high', order: ['fast', 'slow', 'shiver'], result: 'fast',
      say: q('Con chạy một mạch lên tầng bốn. Cơ thải ra nhiều CO₂ vào máu. Cơ thể làm gì?', 'You run straight up to the fourth floor. Your muscles release a lot of CO₂ into the blood. What does the body do?'),
      why: q('Não nhận ra CO₂ tăng và cho phổi thở mạnh hơn, đẩy bớt CO₂ ra ngoài.', 'The brain notices the extra CO₂ and makes the lungs work harder to push it out.') },
    { id: 'cold', name: q('Gió lạnh', 'Cold wind'), what: HEAT, side: 'low', order: ['sweat', 'little', 'shiver'], result: 'shiver',
      say: q('Con mặc áo mỏng đứng chờ xe giữa gió lạnh. Thân nhiệt sắp tụt. Cơ thể làm gì?', 'You wait for a bus in a cold wind, wearing thin clothes. Your body heat is about to drop. What does the body do?'),
      why: q('Cơ co giật liên tục thì sinh thêm nhiệt. Con vẫn nên mặc ấm ngay.', 'Muscles that keep twitching make extra heat. You should still put on something warm at once.') },
    { id: 'dry', name: q('Quên mang nước', 'No water with you'), what: WATER, side: 'low', order: ['lots', 'sweat', 'little'], result: 'little',
      say: q('Sáng nắng, con đi bộ lâu mà quên mang nước. Lúc đi tiểu, con thấy gì?', 'You take a long walk on a sunny morning and forget your water. What do you notice when you pee?'),
      why: q('Thận giữ nước lại cho máu. Thấy nước tiểu sẫm màu thì con uống thêm nước.', 'The kidneys keep water for the blood. If your urine is dark, drink more water.') },
    { id: 'rest', name: q('Ngồi nghỉ', 'Sitting down to rest'), what: CO2, side: 'low', order: ['fast', 'slow', 'shiver'], result: 'slow',
      say: q('Con vừa chạy xong, giờ ngồi nghỉ. Cơ thải ít CO₂ hơn hẳn. Cứ thở gấp mãi thì CO₂ sẽ xuống thấp. Cơ thể làm gì?', 'You stop running and sit down. Your muscles now release far less CO₂. Breathing hard for long would push CO₂ too low. What does the body do?'),
      why: q('Hết việc thì cơ thể giảm bớt. Nó chỉnh được cả hai chiều.', 'When the job is done, the body eases off. It can adjust in both directions.') },
    { id: 'water', name: q('Uống nhiều nước', 'A lot of water'), what: WATER, side: 'high', order: ['little', 'lots', 'shiver'], result: 'lots',
      say: q('Không khát nhưng con vẫn uống liền hai cốc nước to. Lát sau đi tiểu, con thấy gì?', 'You are not thirsty but still drink two big glasses of water. What do you notice when you pee later?'),
      why: q('Cơ thể thừa nước thì thận cho nước ra nhiều hơn.', 'With too much water in the body, the kidneys let more of it out.') },
    { id: 'hot', name: q('Đá bóng trưa hè', 'Football at noon'), what: HEAT, side: 'high', order: ['sweat', 'shiver', 'lots'], result: 'sweat',
      say: q('Con đá bóng giữa trưa hè, người nóng lên nhanh. Cơ thể làm gì?', 'You play football at noon in summer and heat up fast. What does the body do?'),
      why: q('Mồ hôi bay hơi mang bớt nhiệt đi. Con nhớ vào bóng râm nghỉ và uống nước.', 'Sweat carries heat away as it evaporates. Remember to rest in the shade and drink water.') }
  ];

  /* ---------- game 2: a fasting glucose slip; read the unit and the range printed on it ---------- */
  var WHERE = { low: q('Thấp hơn khoảng', 'Below the range'), normal: q('Trong khoảng', 'Inside the range'), high: q('Cao hơn khoảng', 'Above the range') };
  var SLIP = [
    { id: 'plain', name: q('Phiếu 1', 'Slip 1'), value: 4.6, order: ['low', 'normal', 'high'], why: q('4,6 lớn hơn 3,9 và nhỏ hơn 6,4.', '4.6 is more than 3.9 and less than 6.4.') },
    { id: 'unit', name: q('Đơn vị khác', 'Another unit'), value: 90, mg: true, order: ['normal', 'high', 'low'],
      why: q('Đổi đơn vị trước đã. 90 : 18 = 5, tức là 5 mmol/L.', 'Change the unit first. 90 ÷ 18 = 5, so it is 5 mmol/L.') },
    { id: 'digits', name: q('Phiếu 2', 'Slip 2'), value: 3.45, order: ['low', 'high', 'normal'],
      why: q('3,45 dài hơn 3,9 nhưng nhỏ hơn. Con so 3,45 với 3,90 là thấy.', '3.45 has more digits than 3.9 but is smaller. Compare 3.45 with 3.90.') },
    { id: 'own', name: q('Nơi khác', 'Another lab'), value: 3.7, min: 3.5, max: 5.5, order: ['high', 'low', 'normal'],
      why: q('Nơi này in khoảng 3,5 – 5,5. Con so với khoảng in trên chính phiếu ấy.', 'This lab prints 3.5 – 5.5. Compare with the range printed on that very slip.') },
    { id: 'above', name: q('Phiếu 3', 'Slip 3'), value: 8.2, order: ['normal', 'low', 'high'],
      why: q('8,2 lớn hơn 6,4. Từ 7,0 mmol/L trở lên lúc đói, bác sĩ sẽ cho đo lại để biết chắc.', '8.2 is more than 6.4. At 7.0 mmol/L or more while fasting, a doctor will test again to be sure.') },
    { id: 'unit-low', name: q('Lại đơn vị khác', 'That unit again'), value: 54, mg: true, order: ['high', 'low', 'normal'],
      why: q('54 : 18 = 3, tức là 3 mmol/L. Số 54 nghe to chỉ vì khác đơn vị.', '54 ÷ 18 = 3, so it is 3 mmol/L. 54 only sounds big because the unit is different.') }
  ];
  SLIP.forEach(function (c) {
    var u = c.mg ? 'mg/dL' : 'mmol/L';
    c.min = c.min || RANGES.glucose.min; c.max = c.max || RANGES.glucose.max;
    c.mmol = c.mg ? c.value / 18 : c.value; c.result = place(c.mmol, c.min, c.max);
    c.shown = q(vi(c.value) + ' ' + u, c.value + ' ' + u);
    c.band = q(vi(c.min) + ' – ' + vi(c.max) + ' mmol/L', c.min + ' – ' + c.max + ' mmol/L');
    c.say = c.mg ? q('Máy đo ghi ' + c.shown.vi + '. Cứ 18 mg/dL là 1 mmol/L. So với khoảng ' + c.band.vi + ', kết quả này ở đâu?', 'The meter says ' + c.shown.en + '. Every 18 mg/dL is 1 mmol/L. Where is this result, compared with ' + c.band.en + '?')
      : q('Kết quả là ' + c.shown.vi + '. Phiếu in khoảng ' + c.band.vi + '. Kết quả này ở đâu?', 'The result is ' + c.shown.en + '. The slip prints the range ' + c.band.en + '. Where is this result?');
  });

  /* ---------- game 3: one uric acid number, two ranges; ask = the state the number must have ---------- */
  var WHO = { male: q('Nam', 'Men'), female: q('Nữ', 'Women'), both: q('Cả hai', 'Both') };
  var URIC = [
    { id: 'in-185', name: q('Phiếu 185', 'Slip 185'), value: 185, ask: 'normal', order: ['both', 'male', 'female'] },
    { id: 'flag-195', name: q('Phiếu 195', 'Slip 195'), value: 195, ask: 'low', order: ['female', 'male', 'both'],
      say: q('Phiếu ghi 195 μmol/L, bên cạnh có chữ “thấp”. Đó có thể là phiếu của ai?', 'A slip says 195 μmol/L with the word "low" beside it. Whose slip could it be?') },
    { id: 'in-300', name: q('Phiếu 300', 'Slip 300'), value: 300, ask: 'normal', order: ['male', 'both', 'female'] },
    { id: 'low-160', name: q('Phiếu 160', 'Slip 160'), value: 160, ask: 'low', order: ['male', 'both', 'female'] },
    { id: 'flag-170', name: q('Phiếu 170', 'Slip 170'), value: 170, ask: 'normal', order: ['female', 'male', 'both'],
      say: q('Phiếu ghi 170 μmol/L và chữ “trong khoảng”. Đó có thể là phiếu của ai?', 'A slip says 170 μmol/L and "within range". Whose slip could it be?') },
    { id: 'high-460', name: q('Phiếu 460', 'Slip 460'), value: 460, ask: 'high', order: ['male', 'female', 'both'] }
  ];
  var ASK = { low: q('thấp hơn', 'below'), normal: q('nằm trong', 'inside'), high: q('cao hơn', 'above') };
  URIC.forEach(function (c) {
    var m = status('uricAcid', c.value, 'male'), f = status('uricAcid', c.value, 'female');
    c.at = { male: m, female: f };
    c.result = m === c.ask && f === c.ask ? 'both' : m === c.ask ? 'male' : 'female';
    c.say = c.say || q('Phiếu ghi ' + c.value + ' μmol/L. Số này ' + ASK[c.ask].vi + ' khoảng của ai?', 'A slip says ' + c.value + ' μmol/L. Whose range is this number ' + ASK[c.ask].en + '?');
    c.why = q(c.value + ' ' + ASK[m].vi + ' khoảng của nam và ' + ASK[f].vi + ' khoảng của nữ.' + (m === f ? '' : ' Cùng một số, phải biết phiếu của ai mới đọc được.'),
      c.value + ' is ' + ASK[m].en + ' the men\'s range and ' + ASK[f].en + ' the women\'s range.' + (m === f ? '' : ' The same number reads differently, so you must know whose slip it is.'));
  });

  /* ---------- pictures ---------- */
  function text(x, y, v, e, color, size, anchor) { return KL.svg.t(x, y, v, e, { size: size || 23, weight: 700, fill: color || '#0f172a', anchor: anchor || 'middle' }); }
  function back(h) { return '<rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>'; }
  var MARK = text(200, 222, '?', '?', '#64748b', 34);
  function bar(y, a, b) {
    return '<rect class="scale" x="30" y="' + y + '" width="340" height="16" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>' +
      '<rect class="band" x="' + a.toFixed(1) + '" y="' + y + '" width="' + (b - a).toFixed(1) + '" height="16" fill="#86efac" stroke="#15803d" stroke-width="2"/>';
  }
  function pin(x, y) { return '<path class="pin" data-x="' + x.toFixed(1) + '" d="M' + x.toFixed(1) + ',' + (y - 5) + 'V' + (y + 21) + '" stroke="#b91c1c" stroke-width="5" stroke-linecap="round" fill="none"/>'; }
  function paper(v, e) { return '<rect x="24" y="12" width="352" height="64" rx="6" fill="#ffffff" stroke="#475569" stroke-width="2"/>' + text(200, 40, v, e); }
  function drawBody(c, open) {
    var x = c.side === 'high' ? 320 : 80, a = ACT[c.result];
    return back(250) + text(200, 32, c.what.vi, c.what.en, '#1d4ed8') + bar(106, 150, 250) +
      '<path class="drift" data-x="' + x + '" d="M' + (x - 13) + ',78H' + (x + 13) + 'L' + x + ',102Z" fill="#b91c1c"/>' +
      text(55, 152, 'Thấp', 'Low', '#475569') + text(200, 152, 'Mức quen', 'Usual', '#15803d') + text(345, 152, 'Cao', 'High', '#475569') +
      (open ? KL.svg.arrow(x + (x > 200 ? -20 : 20), 90, 200, 90, '#15803d', 5).replace('<path', '<path class="back"') + text(200, 214, a.vi, a.en) : MARK);
  }
  function drawSlip(c, open) {
    var G = RANGES.glucose, X = function (v) { return 30 + (v - G.scaleMin) / (G.scaleMax - G.scaleMin) * 340; };
    var r = q('Kết quả: ' + c.shown.vi, 'Result: ' + c.shown.en), end = c.mg ? q('Tức là ' + vi(c.mmol) + ' mmol/L', 'That is ' + c.mmol + ' mmol/L') : WHERE[c.result];
    return back(250) + paper(r.vi, r.en) + bar(106, X(c.min), X(c.max)) + text(158, 158, c.band.vi, c.band.en, '#15803d') +
      (open ? pin(X(c.mmol), 106) + text(200, 214, end.vi, end.en) : MARK);
  }
  function drawUric(c, open) {
    var U = RANGES.uricAcid, X = function (v) { return 30 + (v - U.scaleMin) / (U.scaleMax - U.scaleMin) * 340; };
    var S = { low: q('Thấp', 'Below'), normal: q('Trong', 'Inside'), high: q('Cao', 'Above') };
    var r = q('Phiếu: ' + c.value + ' μmol/L', 'Slip: ' + c.value + ' μmol/L');
    return back(276) + paper(r.vi, r.en) + [['male', 'Nam', 'Men', 104], ['female', 'Nữ', 'Women', 196]].map(function (s) {
      var b = U[s[0]], n = ' ' + b.min + ' – ' + b.max, y = s[3], w = S[c.at[s[0]]];
      return text(30, y, s[1] + n, s[2] + n, '#15803d', 23, 'start') + bar(y + 36, X(b.min), X(b.max)) +
        (open ? pin(X(c.value), y + 36) + text(370, y, w.vi, w.en, '#b91c1c', 23, 'end') : text(355, y + 6, '?', '?', '#64748b', 30));
    }).join('');
  }

  var GAMES = {
    body: { task: 'normal-glucose', list: BODY, draw: drawBody, labels: ACT, tab: q('Cơ thể tự chỉnh', 'The body adjusts'), pickCase: q('Chuyện gì xảy ra?', 'What happened?'),
      note: q('Chỗ xanh là mức quen của cơ thể.', 'Green is the body\'s usual level.'),
      alt: q('Thanh đo có mức quen màu xanh và một mũi nhọn lệch ra ngoài; đoán xong mới hiện việc cơ thể làm', 'A scale with a green usual level and a pointer that has drifted off; what the body does shows only after the guess') },
    slip: { task: 'high-glucose', list: SLIP, draw: drawSlip, labels: WHERE, tab: q('Đọc phiếu glucose', 'Read a glucose slip'), pickCase: q('Chọn phiếu', 'Pick a slip'),
      note: q('Người lớn, đo lúc đói, kết quả là số giả sử. Khoảng 3,9 – 6,4 là theo SGK; mỗi nơi có thể khác.', 'Adults, fasting, made-up results. The range 3.9 – 6.4 is from the textbook; each lab may differ.'),
      alt: q('Phiếu kết quả glucose và thanh đo có khoảng tham khảo màu xanh; đoán xong mới hiện vạch đỏ', 'A glucose slip and a scale with a green reference range; the red mark shows only after the guess') },
    uric: { task: 'female-uric', list: URIC, draw: drawUric, height: 276, labels: WHO, tab: q('Phiếu của ai?', 'Whose slip?'), pickCase: q('Chọn phiếu', 'Pick a slip'),
      note: q('Uric acid của người lớn, kết quả là số giả sử. Hai khoảng theo SGK; mỗi nơi có thể khác.', 'Uric acid in adults, made-up results. Both ranges are from the textbook; each lab may differ.'),
      alt: q('Phiếu uric acid và hai thanh đo của nam, nữ; đoán xong mới hiện vạch đỏ', 'A uric acid slip and two scales, for men and women; the red marks show only after the guess') }
  };

  function labReader(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg;
    KL.ui.addStyle('b8-homeostasis-w', '.b8ho .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8ho .wk-seg{flex-wrap:wrap}.b8ho .wk-seg button{min-height:46px;min-width:48px}.b8ho .wk-group{margin-top:.6rem}');
    var wrap = h('div.b8ho'), redraw = [], mode = 'body';
    host.appendChild(wrap);

    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v);
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== o.label.vi) { clear(b.el).appendChild(bi(o.label)); b.was = o.label.vi; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role, 'aria-label': label.vi + ' / ' + label.en }, btns.map(function (b) { return b.el; }))]);
    }

    wrap.appendChild(seg('mode', q('Con chơi trò nào?', 'Which game?'), Object.keys(GAMES), function (v) { return { pressed: mode === v, label: GAMES[v].tab }; }, function (v) { mode = v; }));

    Object.keys(GAMES).forEach(function (key) {
      var g = GAMES[key], st = { at: 0, pick: null, seen: null, note: null }, b = marks(g.list.map(function (c) { return c.id; }));
      function now() { return g.list[st.at]; }
      function full(c) { var l = g.labels[c.result]; return q(l.vi + '. ' + c.why.vi, l.en + '. ' + c.why.en); }
      var WAIT = q('Câu này đang để sau. Con đoán đúng một câu mới đã.', 'This one is waiting. Get a new one right first.');
      var pic = S.create(400, g.height || 250, { alt: g.alt });
      pic.setAttribute('data-role', 'picture');
      var ask = h('div.wk-readout', { 'data-role': 'ask-' + key }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg-' + key });
      var panel = h('div', { 'data-role': 'panel-' + key }, [
        seg(key + '-case', g.pickCase, g.list.map(function (_, i) { return i; }), function (i) {
          var c = g.list[i], m = b.ok[c.id] ? 'ok' : b.lock[c.id] ? 'lock' : '', t = m === 'ok' ? ' ✓' : m ? ' ✗' : '';
          return { pressed: st.at === i, mark: m, label: q(c.name.vi + t, c.name.en + t) };
        }, function (i) {
          st.at = i; st.pick = null; st.note = null; st.seen = null;
          if (b.ok[now().id]) { st.seen = now().id; st.note = full(now()); }
          if (b.lock[now().id]) st.note = WAIT;
        }),
        ask, pic,
        seg(key + '-pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) { return { pressed: st.pick === i, label: g.labels[now().order[i]] }; }, function (i) {
          var c = now(), right = c.order[i] === c.result, res, f = full(c), tail;
          if (b.lock[c.id]) { st.note = WAIT; return; }
          if (b.ok[c.id]) { st.note = q('Câu này con đã đoán đúng. Con chọn câu khác nhé.', 'You already have this one. Pick another.'); return; }
          res = b.guess(c.id, right); st.pick = i; st.seen = c.id;
          tail = right ? (res.freed ? q(' Câu sai lúc trước đã mở lại.', ' The one you missed is open again.') : q('', ''))
            : res.reopened ? q(' Con được thử lại các câu còn lại.', ' You can try the remaining ones again.') : q(' Con đoán đúng một câu mới rồi quay lại câu này.', ' Get a new one right, then come back to this one.');
          st.note = q((right ? 'Đúng. ' : 'Chưa đúng. ') + f.vi + tail.vi, (right ? 'Right. ' : 'Not yet. ') + f.en + tail.en);
          if (b.count() >= NEED) ctx.done(g.task);
        }),
        msg, h('p.muted', { 'data-role': 'note-' + key }, [bi(g.note)])]);
      wrap.appendChild(panel);
      var was = '';
      redraw.push(function () {
        var c = now();
        panel.hidden = mode !== key;
        pic.innerHTML = g.draw(c, st.seen === c.id);
        if (was !== c.id) { clear(ask).appendChild(bi(c.say)); was = c.id; }
        clear(msg).appendChild(bi(st.note || q('Đoán trước, rồi mới thấy kết quả. Đã đúng ' + b.count() + ' câu.', 'Guess first, then see the result. Right so far: ' + b.count() + '.')));
      });
    });
    function render() { redraw.forEach(function (f) { f(); }); }
    render();
    return { destroy: function () {} };
  }

  labReader.model = { RANGES: RANGES, getBounds: getBounds, status: status, marks: marks, BODY: BODY, SLIP: SLIP, URIC: URIC, NEED: NEED };
  KL.registerWidget('b8-homeostasis/lab-reader', labReader);
})(typeof window === 'undefined' ? globalThis : window);
