/* b8-reproduction widgets: "b8-reproduction/life-cycle-lab" (Science 8, Chapter VII, Lesson 40: Human reproduction).
 * Textbook-level lab for 13–14-year-olds with 3 tabs; only block diagrams, cells and the uterine lining are drawn:
 *   1) Hệ sinh dục (organs): the parts of the male and female systems and their jobs.
 *   2) Thụ tinh & thụ thai (fert): ovulation -> fertilization -> embryo -> implantation, and where each step happens.
 *   3) Chu kì kinh nguyệt (cycle): the uterine lining after ovulation, with and without an implanted embryo.
 * Every tab asks for a prediction first: until then the pictures show question marks and the result buttons are closed.
 * Hormone facts (read 24/12/2026, own words): progesterone RISES after ovulation and keeps the lining; without pregnancy it falls
 * and the period starts about two weeks after ovulation (NHS: 10 to 16 days). Sources in lesson.js.
 * Pure model & drawing helpers exported at KL.widgets['b8-reproduction/life-cycle-lab'].model.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var T = KL.svg.t, arrow = KL.svg.arrow, card = KL.svg.card;
  var INK = '#1e293b', MUTED = '#64748b', BLUE = '#1d4ed8', PINK = '#be123c',
    GREEN = '#15803d', ORANGE = '#c2410c', PURPLE = '#7c3aed', AMBER = '#a16207', RED = '#b91c1c', SKY = '#0369a1';

  function q(vi, en) { return { vi: vi, en: en }; }

  var ORGANS = {
    male: [
      { id: 'testes', vi: 'Tinh hoàn', en: 'Testes', box: q('Tinh hoàn: tạo ra', 'Testes: made here'), role: q('Tạo tinh trùng và tiết hormone sinh dục nam.', 'Make sperm and male sex hormones.') },
      { id: 'epididymis', vi: 'Mào tinh, ống dẫn tinh', en: 'Epididymis, sperm duct', role: q('Nơi tinh trùng hoàn thiện và được dẫn đi.', 'Where sperm mature and are carried along.') },
      { id: 'glands', vi: 'Túi tinh, tuyến phụ', en: 'Seminal vesicles, glands', role: q('Tiết dịch hoà với tinh trùng thành tinh dịch.', 'Add fluid that mixes with sperm to form semen.') }
    ],
    female: [
      { id: 'ovaries', vi: 'Buồng trứng', en: 'Ovaries', box: q('Buồng trứng: tạo ra', 'Ovary: made here'), role: q('Tạo trứng và tiết hormone sinh dục nữ.', 'Make eggs and female sex hormones.') },
      { id: 'oviduct', vi: 'Ống dẫn trứng', en: 'Oviduct', role: q('Đón trứng rụng và đưa trứng đi tiếp.', 'Catches the released egg and moves it along.') },
      { id: 'uterus', vi: 'Tử cung', en: 'Uterus', role: q('Nơi phôi làm tổ.', 'Where the embryo implants.') }
    ]
  };

  var STAGES = [
    { id: 'ovulation', step: 1, where: 'ovary', title: q('1. Rụng trứng', '1. Ovulation'),
      desc: q('Trứng chín rời buồng trứng và đi vào ống dẫn trứng.', 'A mature egg leaves the ovary and enters the oviduct.') },
    { id: 'fertilization', step: 2, where: 'oviduct', title: q('2. Thụ tinh', '2. Fertilization'),
      desc: q('Tinh trùng gặp trứng ở ống dẫn trứng, tạo thành hợp tử.', 'A sperm meets the egg in the oviduct and a zygote forms.') },
    { id: 'cleavage', step: 3, where: 'oviduct', title: q('3. Tạo phôi', '3. Embryo forms'),
      desc: q('Hợp tử phân chia nhiều lần thành phôi trên đường về tử cung.', 'The zygote divides many times into an embryo on its way to the uterus.') },
    { id: 'implantation', step: 4, where: 'uterus', title: q('4. Thụ thai', '4. Implantation'),
      desc: q('Phôi bám vào niêm mạc tử cung và bắt đầu hình thành nhau thai.', 'The embryo embeds in the uterine lining and the placenta starts to form.') }
  ];
  var PLACES = { ovary: q('Ở buồng trứng', 'In the ovary'), oviduct: q('Ở ống dẫn trứng', 'In the oviduct'), uterus: q('Ở tử cung', 'In the uterus') };

  function stageInfo(id) {
    for (var i = 0; i < STAGES.length; i++) if (STAGES[i].id === id) return STAGES[i];
    return STAGES[0];
  }

  /** progesterone: what it does about two weeks after ovulation (it has risen first in both cases). */
  function cycleOutcome(fertilized) {
    if (fertilized) {
      return {
        fertilized: true, progesterone: 'maintained', lining: 'kept', menstruation: false,
        desc: q('Có thụ tinh và phôi làm tổ: lớp niêm mạc vẫn dày nên không hành kinh.', 'Fertilized and implanted: the lining stays thick, so there is no period.')
      };
    }
    return {
      fertilized: false, progesterone: 'drops', lining: 'sheds', menstruation: true,
      desc: q('Không thụ tinh: khoảng hai tuần sau, lớp niêm mạc bong ra. Đó là kinh nguyệt, chuyện bình thường.', 'Not fertilized: about two weeks later the lining sheds. That is a period, and it is normal.')
    };
  }

  /* ---------- drawing ---------- */
  function lab(x, y, vi, en, color, size, anchor) { return T(x, y, vi, en, { size: size || 23, weight: 800, fill: color || INK, anchor: anchor }); }
  function pa(d, f, s, w, ex) { return '<path d="' + d + '" fill="' + (f || 'none') + '" stroke="' + (s || 'none') + '" stroke-width="' + (w || 0) + '" stroke-linejoin="round" stroke-linecap="round" ' + (ex || '') + '/>'; }
  function box(x, y, w, h, stroke, fill, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r == null ? 14 : r) + '" fill="' + (fill || '#fff') + '" stroke="' + stroke + '" stroke-width="2.5"/>'; }
  function ci(x, y, r, f, s, w, ex) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '" stroke="' + (s || 'none') + '" stroke-width="' + (w || 0) + '" ' + (ex || '') + '/>'; }
  function el(x, y, a, b, f, s, w) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + f + '" stroke="' + s + '" stroke-width="' + w + '"/>'; }
  function egg(x, y, r) { return ci(x, y, r, '#fef3c7', '#d97706', 3) + ci(x, y, +(r * 0.35).toFixed(1), '#f59e0b'); }
  function sperm(x, y) { return el(x, y, 9, 6, '#93c5fd', BLUE, 2) + pa('M' + (x - 9) + ',' + y + 'Q' + (x - 17) + ',' + (y - 8) + ' ' + (x - 25) + ',' + y + 'Q' + (x - 33) + ',' + (y + 8) + ' ' + (x - 41) + ',' + y, 'none', BLUE, 2.5); }
  function embryo(x, y, k) {
    k = k || 1;
    return [[-14, -10], [4, -16], [18, -2], [-18, 8], [0, 4], [12, 14], [-6, 18]].map(function (p) { return ci(+(x + p[0] * k).toFixed(1), +(y + p[1] * k).toFixed(1), +(11 * k).toFixed(1), '#ddd6fe', PURPLE, 2); }).join('');
  }

  /** Block diagram of one system; sex = null: both systems with a question mark (before the prediction is checked). */
  function organsSvg(sex) {
    if (!sex) {
      return card(box(24, 24, 352, 66, PINK, '#fff1f2') + lab(170, 53, 'Hệ sinh dục nữ', 'Female system', PINK) + lab(336, 66, '?', '?', PURPLE, 34) +
        box(24, 112, 352, 66, BLUE, '#eff6ff') + lab(170, 141, 'Hệ sinh dục nam', 'Male system', BLUE) + lab(336, 154, '?', '?', PURPLE, 34), 202);
    }
    var male = sex === 'male', col = male ? BLUE : PINK, soft = male ? '#eff6ff' : '#fff1f2';
    var s = male ? lab(200, 28, 'Đường đi của tinh trùng', 'The path of sperm') : lab(200, 28, 'Đường đi của trứng', 'The path of an egg');
    ORGANS[male ? 'male' : 'female'].forEach(function (it, i) {
      var b = it.box || it;
      s += box(24, 66 + i * 96, 352, 66, col, soft) + lab(200, 95 + i * 96, b.vi, b.en, col);
      if (i < 2) s += arrow(200, 136 + i * 96, 200, 158 + i * 96, INK, 4);
    });
    return card(s, 344);
  }

  /** The four numbered steps; the box below names the place of the step, or only asks for the place of step 2. */
  function fertSvg(stageId, hideWhere) {
    var cur = stageInfo(stageId), col = [ORANGE, PINK, PURPLE, GREEN], on = hideWhere ? 1 : cur.step - 1, c = hideWhere ? PINK : col[on];
    var s = lab(200, 28, 'Từ rụng trứng tới thụ thai', 'Ovulation to implantation');
    col.forEach(function (k, i) {
      var x = 52 + i * 98;
      s += ci(x, 94, i === on ? 28 : 24, i === on ? k : '#fff', k, 3) + lab(x, 102, String(i + 1), String(i + 1), i === on ? '#fff' : k);
      if (i < 3) s += arrow(x + 34, 94, x + 60, 94, INK, 4);
    });
    s += box(24, 136, 352, 66, c, '#fff') + (hideWhere ? lab(200, 165, 'Bước 2: ở đâu?', 'Step 2: where?', c) : lab(200, 165, PLACES[cur.where].vi, PLACES[cur.where].en, c));
    return card(s, 218);
  }

  /** Uterine lining over time. outcome: null = only asked, false = no fertilization (sheds), true = embryo implanted (stays). */
  function cycleSvg(outcome) {
    var up = 'M40,170V146C100,144 140,110 200,96';
    var d = outcome === null ? up + 'V170Z' : outcome ? up + 'C260,84 320,80 380,78V170Z' : up + 'C250,84 310,84 330,88L350,150L380,152V170Z';
    return card(pa('M36,170L384,170', 'none', INK, 3) + pa(d, '#fda4af', PINK, 2.5, 'class="lining"') + pa('M200,58L200,170', 'none', ORANGE, 3, 'stroke-dasharray="6 6"') +
      (outcome === null ? lab(292, 140, '?', '?', PURPLE, 40) : '') +
      lab(200, 24, 'Rụng trứng', 'Ovulation', ORANGE) + lab(118, 200, 'Dày lên', 'Thickens', PINK) + lab(200, 256, 'Niêm mạc tử cung', 'Uterine lining') +
      (outcome === null ? lab(312, 200, 'Sau đó?', 'Then?', PURPLE) : outcome ? lab(312, 200, 'Vẫn dày', 'Stays thick', GREEN) : lab(312, 200, 'Bong ra', 'Sheds', PINK)), 292);
  }

  /** One sperm + one egg -> a zygote that holds both nuclei. */
  function fuseSvg() {
    return card(sperm(66, 70) + lab(100, 80, '+', '+', INK, 32) + egg(154, 72, 30) + arrow(198, 72, 234, 72, INK, 4) + ci(290, 72, 32, '#ede9fe', PURPLE, 3) + ci(281, 72, 8, '#93c5fd', BLUE, 1.5) + ci(300, 72, 8, '#f59e0b') +
      lab(66, 130, 'Tinh trùng', 'Sperm', BLUE) + lab(170, 130, 'Trứng', 'Egg', AMBER) + lab(290, 130, 'Hợp tử', 'Zygote', PURPLE) + lab(200, 192, 'Thụ tinh', 'Fertilization'), 228);
  }
  function implantSvg() {
    return card(box(24, 116, 352, 54, PINK, '#fda4af', 0) + [60, 120, 280, 340].map(function (x) { return pa('M' + x + ',168C' + (x - 10) + ',152 ' + (x + 10) + ',140 ' + x + ',126', 'none', RED, 4); }).join('') + embryo(200, 104) + arrow(200, 40, 200, 72, INK, 4) +
      lab(92, 64, 'Phôi', 'Embryo', PURPLE) + lab(310, 64, 'Làm tổ', 'Implants', GREEN) + lab(200, 200, 'Niêm mạc tử cung', 'Uterine lining', PINK), 238);
  }

  var model = {
    organRoles: function (sex) { return ORGANS[sex === 'male' ? 'male' : 'female']; },
    stages: function () { return STAGES.map(function (s) { return s.id; }); },
    stageInfo: stageInfo,
    cycleOutcome: cycleOutcome,
    draw: { lab: lab, box: box, pa: pa, ci: ci, el: el, egg: egg, sperm: sperm, embryo: embryo, organsSvg: organsSvg, fertSvg: fertSvg, cycleSvg: cycleSvg, fuseSvg: fuseSvg, implantSvg: implantSvg },
    colors: { ink: INK, muted: MUTED, blue: BLUE, pink: PINK, green: GREEN, orange: ORANGE, purple: PURPLE, amber: AMBER, red: RED, sky: SKY }
  };

  function lifeCycleLab(host, opts) {
    var h = KL.ui.h, bi = KL.ui.bi;
    var doneFn = (opts && opts.done) || function () {};
    var reported = {}, seen = {};
    function markDone(id) {
      if (reported[id]) return;
      reported[id] = true;
      doneFn(id);
    }
    /* view.* stays null until the pupil opens a result after a prediction */
    var tab = 'organs', pred = { organs: null, fert: null, cycle: null }, view = { organs: null, fert: null, cycle: null };

    KL.ui.addStyle('b8-reproduction', '.rp8-lab .wk-seg button{min-height:44px}.rp8-lab .wk-seg button:disabled{opacity:.5;cursor:not-allowed}' +
      '.rp8-pane{display:flex;flex-direction:column;gap:.6rem;margin-top:.7rem}.rp8-pane[hidden]{display:none}' +
      '.rp8-fig svg{display:block;width:100%;max-width:430px;height:auto;margin:0 auto}.rp8-note{padding:.75rem;border-radius:12px;background:#f8fafc;border:1px solid #cbd5e1}.rp8-note p{margin:.2rem 0}');

    /** A row of buttons, built once. items: [value, vi, en] */
    function seg(attr, aria, items, onPick) {
      var btns = items.map(function (it) {
        var a = { type: 'button', 'aria-pressed': 'false', onclick: function () { onPick(it[0]); render(); } };
        a[attr] = it[0];
        return h('button.wk-btn', a, bi(q(it[1], it[2])));
      });
      return {
        el: h('div.wk-seg', { role: 'group', 'aria-label': aria }, btns),
        show: function (value, open) {
          btns.forEach(function (b, i) { b.setAttribute('aria-pressed', items[i][0] === value ? 'true' : 'false'); b.disabled = !open; });
        }
      };
    }
    function pane(question, predSeg, viewLabel, viewSeg) {
      var fig = h('div.rp8-fig'), note = h('div.wk-msg.rp8-note', { 'aria-live': 'polite' });
      return { fig: fig, note: note, el: h('div.rp8-pane', null, [
        h('div.wk-group', null, [bi(question, 'span', 'wk-label'), predSeg.el]), h('div.wk-group', null, [bi(viewLabel, 'span', 'wk-label'), viewSeg.el]), fig, note]) };
    }
    function say(note, lines) { KL.ui.clear(note); lines.forEach(function (l) { note.appendChild(bi(l, 'p')); }); }

    var tabs = seg('data-tab', 'Chọn phần khám phá / Choose a part', [
      ['organs', '1. Hệ sinh dục', '1. Organs'], ['fert', '2. Thụ tinh & thụ thai', '2. Fertilize & implant'], ['cycle', '3. Chu kì kinh nguyệt', '3. Cycle']
    ], function (v) { tab = v; });

    var orgPred = seg('data-pred-organs', 'Dự đoán nơi tạo ra tinh trùng và trứng / Predict where sperm and eggs are made', [
      ['gonads', 'Dự đoán: Tinh hoàn & buồng trứng', 'Predict: Testes & ovaries'], ['uterus', 'Dự đoán: Chỉ ở tử cung', 'Predict: Only in uterus']
    ], function (v) { pred.organs = v; });
    var orgView = seg('data-sex', 'Xem hệ sinh dục nữ hoặc nam / Open the female or male system', [
      ['female', 'Hệ sinh dục nữ', 'Female system'], ['male', 'Hệ sinh dục nam', 'Male system']
    ], function (v) { view.organs = v; seen[v] = true; if (seen.female && seen.male) markDone('organs'); });

    var fertPred = seg('data-pred-fert', 'Dự đoán nơi xảy ra thụ tinh / Predict where fertilization happens', [
      ['oviduct', 'Dự đoán: Ống dẫn trứng', 'Predict: Oviduct'], ['uterus', 'Dự đoán: Tử cung', 'Predict: Uterus']
    ], function (v) { pred.fert = v; });
    var fertView = seg('data-stage', 'Chọn bước từ rụng trứng tới thụ thai / Choose a step', STAGES.map(function (s) { return [s.id, s.title.vi, s.title.en]; }), function (v) {
      view.fert = v;
      if (v === 'fertilization') markDone('fert');
      if (v === 'implantation' && reported.fert) markDone('implant');   // the task says: after step 2
    });

    var cycPred = seg('data-pred-cycle', 'Dự đoán khi trứng không thụ tinh / Predict what happens without fertilization', [
      ['sheds', 'Dự đoán: Niêm mạc bong ra', 'Predict: Lining sheds'], ['kept', 'Dự đoán: Niêm mạc giữ nguyên', 'Predict: Lining stays']
    ], function (v) { pred.cycle = v; });
    var cycView = seg('data-cycle', 'Chọn trường hợp / Choose a case', [
      ['unfertilized', 'Trứng không thụ tinh', 'Unfertilized egg'], ['fertilized', 'Trứng được thụ tinh', 'Fertilized egg']
    ], function (v) { view.cycle = v; seen[v] = true; if (seen.unfertilized && seen.fertilized) markDone('cycle'); });

    var panes = {
      organs: pane(q('Tinh trùng và trứng được tạo ra ở đâu?', 'Where are sperm and eggs made?'), orgPred, q('Bấm để kiểm tra:', 'Open to check:'), orgView),
      fert: pane(q('Tinh trùng gặp trứng ở đâu?', 'Where does a sperm meet the egg?'), fertPred, q('Bấm từng bước để kiểm tra:', 'Open each step to check:'), fertView),
      cycle: pane(q('Trứng không thụ tinh thì niêm mạc tử cung sau đó thế nào?', 'If the egg is not fertilized, what happens to the uterine lining later?'), cycPred, q('Bấm để so sánh:', 'Open to compare:'), cycView)
    };
    var SAME = q('Đúng như con dự đoán.', 'Just as you predicted.');
    var OTHER = q('Khác với dự đoán của con. Con xem lại hình nhé.', 'That differs from your prediction. Look at the picture again.');
    var FIRST = q('Con chọn một dự đoán ở hàng trên trước nhé.', 'Pick a prediction in the top row first.');

    function render() {
      tabs.show(tab, true);
      Object.keys(panes).forEach(function (k) { panes[k].el.hidden = k !== tab; });

      orgPred.show(pred.organs, true); orgView.show(view.organs, Boolean(pred.organs));
      panes.organs.fig.innerHTML = organsSvg(view.organs);
      say(panes.organs.note, !pred.organs ? [FIRST] : !view.organs ? [q('Bấm xem cả hai hệ để kiểm tra dự đoán.', 'Open both systems to check your prediction.')] :
        [pred.organs === 'gonads' ? SAME : OTHER].concat(ORGANS[view.organs].map(function (it) { return q('**' + it.vi + '**: ' + it.role.vi, '**' + it.en + '**: ' + it.role.en); })));

      fertPred.show(pred.fert, true); fertView.show(view.fert, Boolean(pred.fert));
      panes.fert.fig.innerHTML = fertSvg(view.fert, !view.fert);
      say(panes.fert.note, !pred.fert ? [FIRST] : !view.fert ? [q('Bấm bước 2 để kiểm tra dự đoán.', 'Open step 2 to check your prediction.')] :
        (view.fert === 'fertilization' ? [pred.fert === 'oviduct' ? SAME : OTHER] : []).concat([stageInfo(view.fert).desc]));

      cycPred.show(pred.cycle, true); cycView.show(view.cycle, Boolean(pred.cycle));
      panes.cycle.fig.innerHTML = cycleSvg(view.cycle ? view.cycle === 'fertilized' : null);
      say(panes.cycle.note, !pred.cycle ? [FIRST] : !view.cycle ? [q('Bấm xem cả hai trường hợp để so sánh.', 'Open both cases to compare them.')] :
        (view.cycle === 'unfertilized' ? [pred.cycle === 'sheds' ? SAME : OTHER] : []).concat([cycleOutcome(view.cycle === 'fertilized').desc]));
    }

    host.appendChild(h('div.rp8-lab', null, [tabs.el, panes.organs.el, panes.fert.el, panes.cycle.el]));
    render();
    return { destroy: function () {} };
  }

  lifeCycleLab.model = model;
  KL.registerWidget('b8-reproduction/life-cycle-lab', lifeCycleLab);
})(typeof window !== 'undefined' ? window : globalThis);
