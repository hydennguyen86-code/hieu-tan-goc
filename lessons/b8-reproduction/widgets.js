/* b8-reproduction widgets: "b8-reproduction/life-cycle-lab" (Science 8, Chapter VII, Lesson 40: Human reproduction).
 * Clean, textbook-schematic, age-appropriate interactive lab with 3 tabs:
 *   1) Hệ sinh dục (organs): compare male and female reproductive organ pathways and roles.
 *   2) Thụ tinh & thụ thai (fert): step through ovulation -> fertilization -> cleavage -> implantation.
 *   3) Chu kì kinh nguyệt (cycle): compare unfertilized 28-day cycle vs pregnancy hormone & lining response.
 * Pure model & drawing helpers exported at KL.widgets['b8-reproduction/life-cycle-lab'].model.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var T = KL.svg.t, arrow = KL.svg.arrow;
  var INK = '#1e293b', MUTED = '#64748b', BLUE = '#2563eb', PINK = '#be123c',
    GREEN = '#15803d', ORANGE = '#c2410c', PURPLE = '#7c3aed', TEAL = '#0f766e';

  function q(vi, en) { return { vi: vi, en: en }; }
  function pic(inner, h) {
    h = h || 240;
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>';
  }
  function lab(x, y, vi, en, color, size, anchor) {
    return T(x, y, vi, en, { size: size || 18, weight: 700, fill: color || INK, anchor: anchor });
  }
  function box(x, y, w, h, stroke, fill) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + (fill || '#fff') + '" stroke="' + stroke + '" stroke-width="2.5"/>';
  }

  var ORGANS = {
    male: [
      { id: 'testes', vi: 'Tinh hoàn (trong bìu ~35 °C)', en: 'Testes (in scrotum ~35 °C)', role: q('Sản sinh tinh trùng và tiết hormone sinh dục nam.', 'Produces sperm and male sex hormones.') },
      { id: 'epididymis', vi: 'Mào tinh & ống dẫn tinh', en: 'Epididymis & vas deferens', role: q('Hoàn thiện và dẫn tinh trùng tới túi tinh.', 'Matures and carries sperm to the seminal vesicles.') },
      { id: 'glands', vi: 'Túi tinh & tuyến tiền liệt', en: 'Seminal vesicles & prostate', role: q('Chứa tinh trùng và tiết dịch tạo thành tinh dịch.', 'Stores sperm and adds fluid to form semen.') }
    ],
    female: [
      { id: 'ovaries', vi: 'Buồng trứng', en: 'Ovaries', role: q('Sản sinh trứng và tiết hormone sinh dục nữ (estrogen).', 'Produces eggs and female sex hormones (oestrogen).') },
      { id: 'oviduct', vi: 'Ống dẫn trứng', en: 'Fallopian tubes (oviducts)', role: q('Hứng trứng rụng và là nơi xảy ra thụ tinh.', 'Catches the released egg; site of fertilization.') },
      { id: 'uterus', vi: 'Tử cung', en: 'Uterus', role: q('Nơi phôi làm tổ, tạo nhau thai và nuôi dưỡng thai nhi.', 'Where the embryo implants and the foetus develops.') }
    ]
  };

  var STAGES = [
    { id: 'ovulation', step: 1, where: 'ovary', title: q('1. Rụng trứng', '1. Ovulation'),
      desc: q('Trứng chín rời buồng trứng, được phễu dẫn trứng hứng vào ống dẫn trứng.', 'A mature egg leaves the ovary and enters the oviduct.') },
    { id: 'fertilization', step: 2, where: 'oviduct', title: q('2. Thụ tinh (ống dẫn trứng)', '2. Fertilization (oviduct)'),
      desc: q('Chỉ một tinh trùng kết hợp với một trứng tạo thành hợp tử.', 'Exactly one sperm fuses with one egg to form a zygote.') },
    { id: 'cleavage', step: 3, where: 'oviduct', title: q('3. Phân cắt thành phôi', '3. Cleavage into embryo'),
      desc: q('Hợp tử vừa di chuyển về tử cung vừa phân chia nhiều lần tạo thành phôi.', 'The zygote divides into an embryo while moving toward the uterus.') },
    { id: 'implantation', step: 4, where: 'uterus', title: q('4. Thụ thai (tử cung)', '4. Implantation (uterus)'),
      desc: q('Phôi bám vào niêm mạc tử cung làm tổ và hình thành nhau thai để trao đổi chất với mẹ.', 'The embryo embeds in the uterine lining and forms the placenta to exchange nutrients with the mother.') }
  ];

  function stageInfo(id) {
    for (var i = 0; i < STAGES.length; i++) if (STAGES[i].id === id) return STAGES[i];
    return STAGES[0];
  }

  function cycleOutcome(fertilized) {
    if (fertilized) {
      return {
        fertilized: true, progesterone: 'maintained', lining: 'kept', menstruation: false,
        desc: q('Khi trứng được thụ tinh: thể vàng tiếp tục tiết progesterone giữ dày niêm mạc tử cung nuôi phôi, không có kinh nguyệt.', 'When fertilized: progesterone stays high to keep the uterine lining thick for the embryo; no menstruation.')
      };
    }
    return {
      fertilized: false, progesterone: 'drops', lining: 'sheds', menstruation: true,
      desc: q('Khi trứng không được thụ tinh: sau khoảng 14 ngày progesterone giảm, niêm mạc tử cung bong ra gây kinh nguyệt theo chu kì.', 'When unfertilized: about 14 days later progesterone drops and the uterine lining sheds as menstruation.')
    };
  }

  function organsSvg(sex) {
    var male = sex === 'male';
    var col = male ? BLUE : PINK;
    var soft = male ? '#eff6ff' : '#fff1f2';
    var items = ORGANS[male ? 'male' : 'female'];
    var s = lab(200, 28, male ? 'Cơ quan sinh dục nam' : 'Cơ quan sinh dục nữ', male ? 'Male reproductive organs' : 'Female reproductive organs', col, 19);
    items.forEach(function (it, idx) {
      var y = 46 + idx * 62;
      s += box(24, y, 352, 48, col, soft) + lab(200, y + 30, it.vi, it.en, col, 18);
      if (idx < items.length - 1) s += arrow(200, y + 48, 200, y + 60, MUTED, 4);
    });
    return pic(s, 236);
  }

  function fertSvg(stageId) {
    var cur = stageInfo(stageId);
    var s = lab(200, 26, cur.title.vi, cur.title.en, PURPLE, 18);
    var nodes = [
      { id: 'ovulation', x: 52, vi: 'Rụng trứng', en: 'Ovulation', col: ORANGE },
      { id: 'fertilization', x: 150, vi: 'Thụ tinh', en: 'Fertilize', col: PINK },
      { id: 'cleavage', x: 248, vi: 'Tạo phôi', en: 'Embryo', col: PURPLE },
      { id: 'implantation', x: 346, vi: 'Thụ thai', en: 'Implant', col: GREEN }
    ];
    nodes.forEach(function (n, idx) {
      var active = n.id === cur.id;
      s += '<circle cx="' + n.x + '" cy="108" r="' + (active ? 32 : 24) + '" fill="' + (active ? n.col : '#fff') + '" stroke="' + n.col + '" stroke-width="3"/>';
      s += T(n.x, 114, String(idx + 1), String(idx + 1), { size: 20, weight: 800, fill: active ? '#fff' : n.col });
      if (idx < nodes.length - 1) s += arrow(n.x + 30, 108, nodes[idx + 1].x - 30, 108, MUTED, 4);
    });
    s += box(24, 162, 352, 54, cur.where === 'uterus' ? GREEN : PINK, cur.where === 'uterus' ? '#f0fdf4' : '#fff1f2') +
      lab(200, 194,
        cur.where === 'ovary' ? 'Vị trí: Buồng trứng' : (cur.where === 'oviduct' ? 'Vị trí: Ống dẫn trứng' : 'Vị trí: Niêm mạc tử cung'),
        cur.where === 'ovary' ? 'Place: Ovary' : (cur.where === 'oviduct' ? 'Place: Oviduct' : 'Place: Uterine lining'),
        cur.where === 'uterus' ? GREEN : PINK, 18);
    return pic(s, 230);
  }

  function cycleSvg(fertilized) {
    var col = fertilized ? GREEN : PINK;
    var s =
      '<circle cx="110" cy="116" r="68" fill="none" stroke="#e2e8f0" stroke-width="14"/>' +
      '<path d="M110,48 A68,68 0 0,1 178,116" fill="none" stroke="' + ORANGE + '" stroke-width="14"/>' +
      '<path d="M178,116 A68,68 0 0,1 110,184" fill="none" stroke="' + col + '" stroke-width="14"/>' +
      lab(110, 112, 'Chu kì', 'Cycle', INK, 18) +
      lab(110, 138, '28 ngày', '28 days', MUTED, 18) +
      box(204, 34, 182, 72, ORANGE, '#fffbeb') +
      lab(295, 62, 'Ngày ~14', 'Day ~14', ORANGE, 18) +
      lab(295, 90, 'Rụng trứng', 'Ovulation', INK, 18) +
      box(204, 124, 182, 82, col, fertilized ? '#f0fdf4' : '#fff1f2') +
      lab(295, 156, fertilized ? 'Giữ niêm mạc' : 'Niêm mạc bong', fertilized ? 'Lining kept' : 'Lining sheds', col, 18) +
      lab(295, 188, fertilized ? '(mang thai)' : '(kinh nguyệt)', fertilized ? '(pregnancy)' : '(menstruation)', INK, 18);
    return pic(s, 228);
  }

  var model = {
    organRoles: function (sex) { return ORGANS[sex === 'male' ? 'male' : 'female']; },
    stages: function () { return STAGES.map(function (s) { return s.id; }); },
    stageInfo: stageInfo,
    cycleOutcome: cycleOutcome,
    draw: { pic: pic, lab: lab, box: box, organsSvg: organsSvg, fertSvg: fertSvg, cycleSvg: cycleSvg },
    colors: { ink: INK, muted: MUTED, blue: BLUE, pink: PINK, green: GREEN, orange: ORANGE, purple: PURPLE, teal: TEAL }
  };

  function lifeCycleLab(host, opts) {
    var h = KL.ui.h, bi = KL.ui.bi;
    var done = opts && opts.done || function () {};
    var seen = {};
    function visit(key, other, task) {
      seen[key] = true;
      if (seen[other]) done(task);
    }
    var st = { tab: 'organs', sex: 'female', stage: 'ovulation', fertilized: false };

    KL.ui.addStyle('b8-reproduction', '.rp8-lab .wk-seg button{min-height:46px}.rp8-pane[hidden]{display:none}.rp8-row{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.6rem}.rp8-note{margin-top:.65rem;padding:.75rem;border-radius:12px;background:#f8fafc;border:1px solid #cbd5e1}');

    var rootEl = h('div.rp8-lab');
    var tabs = h('div.wk-seg');
    var panes = {};

    function mkBtn(vi, en, onClick) {
      return h('button.btn', { type: 'button', onclick: onClick }, bi(q(vi, en), 'span'));
    }

    [
      ['organs', '1. Hệ sinh dục', '1. Organs'],
      ['fert', '2. Thụ tinh & thụ thai', '2. Fertilize & implant'],
      ['cycle', '3. Chu kì kinh nguyệt', '3. Cycle']
    ].forEach(function (td) {
      tabs.appendChild(h('button', { type: 'button', 'data-tab': td[0], onclick: function () { st.tab = td[0]; render(); } }, bi(q(td[1], td[2]), 'span')));
    });
    rootEl.appendChild(tabs);

    var pOrgans = h('div.rp8-pane');
    var orgFig = h('div.fig');
    var orgNote = h('div.rp8-note');
    pOrgans.appendChild(orgFig);
    pOrgans.appendChild(h('div.rp8-row', null, [
      mkBtn('Hệ sinh dục nữ', 'Female system', function () { st.sex = 'female'; visit('female', 'male', 'organs'); render(); }),
      mkBtn('Hệ sinh dục nam', 'Male system', function () { st.sex = 'male'; visit('male', 'female', 'organs'); render(); })
    ]));
    pOrgans.appendChild(orgNote);
    panes.organs = pOrgans;

    var pFert = h('div.rp8-pane');
    var fertFig = h('div.fig');
    var fertNote = h('div.rp8-note');
    pFert.appendChild(fertFig);
    pFert.appendChild(h('div.rp8-row', null, STAGES.map(function (sg) {
      return mkBtn(sg.title.vi, sg.title.en, function () {
        st.stage = sg.id;
        if (sg.id === 'fertilization') done('fert');
        if (sg.id === 'implantation') done('implant');
        render();
      });
    })));
    pFert.appendChild(fertNote);
    panes.fert = pFert;

    var pCycle = h('div.rp8-pane');
    var cycFig = h('div.fig');
    var cycNote = h('div.rp8-note');
    pCycle.appendChild(cycFig);
    pCycle.appendChild(h('div.rp8-row', null, [
      mkBtn('Trứng không thụ tinh', 'Unfertilized egg', function () { st.fertilized = false; visit('unfertilized', 'fertilized', 'cycle'); render(); }),
      mkBtn('Trứng được thụ tinh', 'Fertilized egg', function () { st.fertilized = true; visit('fertilized', 'unfertilized', 'cycle'); render(); })
    ]));
    pCycle.appendChild(cycNote);
    panes.cycle = pCycle;

    Object.keys(panes).forEach(function (k) { rootEl.appendChild(panes[k]); });

    function render() {
      Array.prototype.slice.call(tabs.children).forEach(function (b) {
        b.classList.toggle('is-on', b.getAttribute('data-tab') === st.tab);
      });
      Object.keys(panes).forEach(function (k) { panes[k].hidden = k !== st.tab; });

      orgFig.innerHTML = organsSvg(st.sex);
      KL.ui.clear(orgNote);
      ORGANS[st.sex].forEach(function (it) {
        orgNote.appendChild(bi(q('**' + it.vi + '**: ' + it.role.vi, '**' + it.en + '**: ' + it.role.en), 'p'));
      });

      fertFig.innerHTML = fertSvg(st.stage);
      KL.ui.clear(fertNote);
      fertNote.appendChild(bi(stageInfo(st.stage).desc, 'p'));

      cycFig.innerHTML = cycleSvg(st.fertilized);
      KL.ui.clear(cycNote);
      cycNote.appendChild(bi(cycleOutcome(st.fertilized).desc, 'p'));
    }

    host.appendChild(rootEl);
    render();
  }

  lifeCycleLab.model = model;
  KL.registerWidget('b8-reproduction/life-cycle-lab', lifeCycleLab);
})(typeof window !== 'undefined' ? window : globalThis);
