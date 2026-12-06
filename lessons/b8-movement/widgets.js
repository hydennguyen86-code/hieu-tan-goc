/* b8-movement widgets: "b8-movement/lever-lab" (Science 8, Chapter VII, Lesson 31: Human musculoskeletal system).
 * Three tabs:
 *   1) Khung xương & cơ (parts): inspect head, trunk and limb bones + organic/mineral balance.
 *   2) Co duỗi kiểu đòn bẩy (arm): predict & toggle flex vs extend to see biceps/triceps and elbow fulcrum.
 *   3) Cột sống & mật độ xương (health): compare good vs slouched posture and normal vs osteoporotic bone.
 * Pure model & drawing helpers exported at KL.widgets['b8-movement/lever-lab'].model.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var T = KL.svg.t, arrow = KL.svg.arrow;
  var INK = '#1e293b', MUTED = '#64748b', BLUE = '#2563eb', RED = '#dc2626',
    GREEN = '#15803d', ORANGE = '#c2410c', PURPLE = '#7c3aed', BONE = '#fef3c7', BONE_EDGE = '#b45309';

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

  var PARTS = {
    head: {
      id: 'head', name: q('Xương đầu', 'Skull'),
      role: q('Bảo vệ não và tạo hình khuôn mặt; các khớp sọ là khớp bất động.', 'Protects the brain and shapes the face; skull joints are fixed.')
    },
    trunk: {
      id: 'trunk', name: q('Xương thân', 'Trunk bones'),
      role: q('Gồm cột sống và lồng ngực (xương ức, xương sườn) nâng đỡ cơ thể và bảo vệ tim, phổi.', 'Includes the spine and ribcage to support the body and protect heart and lungs.')
    },
    limbs: {
      id: 'limbs', name: q('Xương chi', 'Limb bones'),
      role: q('Xương tay và xương chân nối nhau qua khớp động, giúp cầm nắm và di chuyển linh hoạt.', 'Arm and leg bones meet at movable joints for gripping and moving.')
    }
  };

  function armState(mode) {
    if (mode === 'extend') {
      return {
        mode: 'extend', biceps: 'relaxed', triceps: 'contracted', fulcrum: 'elbow',
        desc: q('Khi duỗi tay: cơ nhị đầu (trước) dãn, cơ tam đầu (sau) co kéo xương cẳng tay duỗi thẳng.', 'Extending: biceps (front) relaxes, triceps (back) contracts to straighten the forearm.')
      };
    }
    return {
      mode: 'flex', biceps: 'contracted', triceps: 'relaxed', fulcrum: 'elbow',
      desc: q('Khi co tay: cơ nhị đầu (trước) co kéo cẳng tay lên quanh điểm tựa khớp khuỷu; cơ tam đầu (sau) dãn.', 'Flexing: biceps (front) contracts to pull the forearm up around the elbow fulcrum; triceps relaxes.')
    };
  }

  function boneHealth(state) {
    if (state === 'osteoporosis') {
      return {
        state: 'osteoporosis', density: 'low', fractureRisk: 'high', minerals: 'deficient',
        desc: q('Loãng xương: thiếu calcium và phosphorus làm mô xương xốp, giòn và dễ gãy khi va chạm.', 'Osteoporosis: lacking calcium and phosphorus makes bone porous, brittle and easy to break.')
      };
    }
    return {
      state: 'normal', density: 'high', fractureRisk: 'low', minerals: 'sufficient',
      desc: q('Xương khoẻ: đủ chất khoáng (bền chắc) và chất hữu cơ (mềm dẻo), chịu tải tốt khi vận động.', 'Healthy bone: enough minerals (strength) and organic matter (flexibility) to bear loads well.')
    };
  }

  function postureRisk(state) {
    if (state === 'slouch') {
      return {
        state: 'slouch', spine: 'curved', risk: 'scoliosis',
        desc: q('Ngồi vẹo, cúi sát bàn hoặc đeo cặp nặng một vai lâu ngày dễ gây tật cong vẹo cột sống.', 'Slouching or carrying a heavy bag on one shoulder can cause spinal curvature (scoliosis).')
      };
    }
    return {
      state: 'good', spine: 'aligned', risk: 'low',
      desc: q('Ngồi thẳng lưng, hai vai cân, đeo ba lô hai quai giúp cột sống giữ đúng độ cong sinh lí.', 'Sitting upright with balanced shoulders and a two-strap backpack keeps the spine aligned.')
    };
  }

  function partsSvg(sel) {
    var hFill = sel === 'head' ? '#fde68a' : BONE;
    var tFill = sel === 'trunk' ? '#fde68a' : BONE;
    var lFill = sel === 'limbs' ? '#fde68a' : BONE;
    var s =
      '<circle cx="110" cy="48" r="24" fill="' + hFill + '" stroke="' + (sel === 'head' ? RED : BONE_EDGE) + '" stroke-width="3"/>' +
      '<rect x="86" y="80" width="48" height="72" rx="14" fill="' + tFill + '" stroke="' + (sel === 'trunk' ? RED : BONE_EDGE) + '" stroke-width="3"/>' +
      '<path d="M94,96 L126,96 M94,112 L126,112 M94,128 L126,128" stroke="' + BONE_EDGE + '" stroke-width="3"/>' +
      '<path d="M84,88 L52,146 M136,88 L168,146 M96,154 L88,224 M124,154 L132,224" stroke="' + (sel === 'limbs' ? RED : BONE_EDGE) + '" stroke-width="9" stroke-linecap="round"/>' +
      '<circle cx="52" cy="146" r="6" fill="' + lFill + '" stroke="' + BONE_EDGE + '" stroke-width="2"/>' +
      '<circle cx="168" cy="146" r="6" fill="' + lFill + '" stroke="' + BONE_EDGE + '" stroke-width="2"/>' +
      box(196, 18, 192, 62, sel === 'head' ? RED : '#cbd5e1', sel === 'head' ? '#fef2f2' : '#fff') +
      lab(292, 54, '1. Xương đầu', '1. Skull', sel === 'head' ? RED : INK, 18) +
      box(196, 92, 192, 62, sel === 'trunk' ? RED : '#cbd5e1', sel === 'trunk' ? '#fef2f2' : '#fff') +
      lab(292, 128, '2. Xương thân', '2. Trunk', sel === 'trunk' ? RED : INK, 18) +
      box(196, 166, 192, 62, sel === 'limbs' ? RED : '#cbd5e1', sel === 'limbs' ? '#fef2f2' : '#fff') +
      lab(292, 202, '3. Xương chi', '3. Limbs', sel === 'limbs' ? RED : INK, 18);
    return pic(s, 246);
  }

  function armSvg(mode) {
    var flex = mode !== 'extend';
    var elbowX = 180, elbowY = 154;
    var wristX = flex ? 286 : 338, wristY = flex ? 72 : 154;
    var biColor = flex ? RED : '#fca5a5';
    var triColor = flex ? '#fca5a5' : RED;
    var s =
      '<line x1="86" y1="48" x2="' + elbowX + '" y2="' + elbowY + '" stroke="' + BONE_EDGE + '" stroke-width="14" stroke-linecap="round"/>' +
      '<line x1="' + elbowX + '" y1="' + elbowY + '" x2="' + wristX + '" y2="' + wristY + '" stroke="' + BONE_EDGE + '" stroke-width="12" stroke-linecap="round"/>' +
      '<circle cx="' + elbowX + '" cy="' + elbowY + '" r="11" fill="' + BLUE + '" stroke="#fff" stroke-width="2.5"/>' +
      /* biceps (front/top) */
      '<ellipse cx="144" cy="84" rx="' + (flex ? 26 : 32) + '" ry="' + (flex ? 18 : 11) + '" transform="rotate(36 144 84)" fill="' + biColor + '" stroke="' + RED + '" stroke-width="2.5"/>' +
      /* triceps (back/bottom) */
      '<ellipse cx="116" cy="122" rx="' + (flex ? 30 : 24) + '" ry="' + (flex ? 10 : 17) + '" transform="rotate(36 116 122)" fill="' + triColor + '" stroke="' + RED + '" stroke-width="2.5"/>' +
      /* load in hand */
      '<circle cx="' + wristX + '" cy="' + wristY + '" r="16" fill="#fde047" stroke="' + ORANGE + '" stroke-width="2.5"/>' +
      lab(200, 26, flex ? 'Co tay: cơ trước co' : 'Duỗi tay: cơ sau co', flex ? 'Flex: front muscle pulls' : 'Extend: back muscle pulls', RED, 18) +
      lab(180, 198, 'Điểm tựa (khớp khuỷu)', 'Fulcrum (elbow joint)', BLUE, 18) +
      (flex ? arrow(234, 108, 212, 86, RED, 4) : arrow(262, 134, 294, 148, RED, 4)) +
      lab(322, flex ? 46 : 124, 'Tải', 'Load', ORANGE, 18);
    return pic(s, 224);
  }

  function healthSvg(posture, bone) {
    var slouch = posture === 'slouch';
    var osteo = bone === 'osteoporosis';
    var spinePath = slouch ? 'M96,42 Q126,96 76,144 Q112,174 96,192' : 'M96,42 L96,192';
    var s =
      box(12, 16, 180, 206, slouch ? RED : GREEN, slouch ? '#fef2f2' : '#f0fdf4') +
      '<path d="' + spinePath + '" fill="none" stroke="' + (slouch ? RED : GREEN) + '" stroke-width="10" stroke-linecap="round"/>' +
      lab(102, 210, slouch ? 'Cong vẹo cột sống' : 'Cột sống thẳng', slouch ? 'Curved spine' : 'Aligned spine', slouch ? RED : GREEN, 18) +
      box(208, 16, 180, 206, osteo ? ORANGE : BLUE, osteo ? '#fff7ed' : '#eff6ff') +
      '<circle cx="298" cy="108" r="52" fill="' + BONE + '" stroke="' + BONE_EDGE + '" stroke-width="3"/>';
    var holes = osteo
      ? [[276, 86, 10], [308, 82, 12], [326, 112, 10], [282, 126, 11], [308, 132, 9], [296, 104, 11]]
      : [[284, 96, 4], [312, 96, 4], [298, 122, 4]];
    holes.forEach(function (h) {
      s += '<circle cx="' + h[0] + '" cy="' + h[1] + '" r="' + h[2] + '" fill="#fff" stroke="' + BONE_EDGE + '" stroke-width="1.5"/>';
    });
    s += lab(298, 210, osteo ? 'Xương xốp, giòn' : 'Mô xương đặc chắc', osteo ? 'Porous, brittle' : 'Dense, strong', osteo ? ORANGE : BLUE, 18);
    return pic(s, 236);
  }

  var model = {
    parts: function () { return ['head', 'trunk', 'limbs']; },
    partInfo: function (id) { return PARTS[id] || PARTS.head; },
    armState: armState,
    boneHealth: boneHealth,
    postureRisk: postureRisk,
    draw: { pic: pic, lab: lab, box: box, partsSvg: partsSvg, armSvg: armSvg, healthSvg: healthSvg },
    colors: { ink: INK, muted: MUTED, blue: BLUE, red: RED, green: GREEN, orange: ORANGE, purple: PURPLE, bone: BONE, boneEdge: BONE_EDGE }
  };

  function leverLab(host, opts) {
    var h = KL.ui.h, bi = KL.ui.bi;
    var done = opts && opts.done || function () {};
    var seen = {};
    function visit(key, required, task) {
      seen[key] = true;
      if (required.every(function (id) { return seen[id]; })) done(task);
    }
    var st = { tab: 'parts', part: 'head', arm: 'flex', predicted: false, posture: 'good', bone: 'normal' };

    KL.ui.addStyle('b8-movement', '.mv8-lab .wk-seg button{min-height:46px}.mv8-pane[hidden]{display:none}.mv8-row{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.6rem}.mv8-note{margin-top:.65rem;padding:.75rem;border-radius:12px;background:#f8fafc;border:1px solid #cbd5e1}');

    var rootEl = h('div.mv8-lab');
    var tabs = h('div.wk-seg');
    var panes = {};

    function mkBtn(vi, en, onClick) {
      return h('button.btn', { type: 'button', onclick: onClick }, bi(q(vi, en), 'span'));
    }

    var tabDefs = [
      ['parts', '1. Bộ xương', '1. Skeleton'],
      ['arm', '2. Đòn bẩy tay', '2. Arm lever'],
      ['health', '3. Cột sống & xương', '3. Spine & bone']
    ];
    tabDefs.forEach(function (td) {
      var b = h('button', { type: 'button', 'data-tab': td[0], onclick: function () { st.tab = td[0]; render(); } }, bi(q(td[1], td[2]), 'span'));
      tabs.appendChild(b);
    });
    rootEl.appendChild(tabs);

    /* Pane 1: parts */
    var pParts = h('div.mv8-pane');
    var partsFig = h('div.fig');
    var partsNote = h('div.mv8-note');
    var partsRow = h('div.mv8-row', null, [
      mkBtn('Xương đầu', 'Skull', function () { st.part = 'head'; visit('head', ['head', 'trunk', 'limbs'], 'parts'); render(); }),
      mkBtn('Xương thân', 'Trunk', function () { st.part = 'trunk'; visit('trunk', ['head', 'trunk', 'limbs'], 'parts'); render(); }),
      mkBtn('Xương chi', 'Limbs', function () { st.part = 'limbs'; visit('limbs', ['head', 'trunk', 'limbs'], 'parts'); render(); })
    ]);
    pParts.appendChild(partsFig);
    pParts.appendChild(partsRow);
    pParts.appendChild(partsNote);
    panes.parts = pParts;

    /* Pane 2: arm lever */
    var pArm = h('div.mv8-pane');
    var armFig = h('div.fig');
    var armNote = h('div.mv8-note');
    var armRow = h('div.mv8-row', null, [
      mkBtn('Co tay (nâng vật)', 'Flex arm (lift)', function () { st.arm = 'flex'; done('flex'); render(); }),
      mkBtn('Duỗi tay', 'Extend arm', function () { st.arm = 'extend'; done('extend'); render(); })
    ]);
    pArm.appendChild(armFig);
    pArm.appendChild(armRow);
    pArm.appendChild(armNote);
    panes.arm = pArm;

    /* Pane 3: spine & bone */
    var pHealth = h('div.mv8-pane');
    var healthFig = h('div.fig');
    var healthNote = h('div.mv8-note');
    var healthRow = h('div.mv8-row', null, [
      mkBtn('Ngồi thẳng', 'Good posture', function () { st.posture = 'good'; render(); }),
      mkBtn('Ngồi lệch / cặp nặng', 'Slouch / heavy bag', function () { st.posture = 'slouch'; visit('slouch', ['slouch', 'osteoporosis'], 'health'); render(); }),
      mkBtn('Đủ calcium', 'Enough calcium', function () { st.bone = 'normal'; render(); }),
      mkBtn('Thiếu calcium (loãng xương)', 'Low calcium (osteoporosis)', function () { st.bone = 'osteoporosis'; visit('osteoporosis', ['slouch', 'osteoporosis'], 'health'); render(); })
    ]);
    pHealth.appendChild(healthFig);
    pHealth.appendChild(healthRow);
    pHealth.appendChild(healthNote);
    panes.health = pHealth;

    Object.keys(panes).forEach(function (k) { rootEl.appendChild(panes[k]); });

    function render() {
      Array.prototype.slice.call(tabs.children).forEach(function (b) {
        b.classList.toggle('is-on', b.getAttribute('data-tab') === st.tab);
      });
      Object.keys(panes).forEach(function (k) { panes[k].hidden = k !== st.tab; });

      partsFig.innerHTML = partsSvg(st.part);
      KL.ui.clear(partsNote);
      partsNote.appendChild(bi(PARTS[st.part].role, 'p'));

      armFig.innerHTML = armSvg(st.arm);
      KL.ui.clear(armNote);
      armNote.appendChild(bi(armState(st.arm).desc, 'p'));

      healthFig.innerHTML = healthSvg(st.posture, st.bone);
      KL.ui.clear(healthNote);
      healthNote.appendChild(bi(postureRisk(st.posture).desc, 'p'));
      healthNote.appendChild(bi(boneHealth(st.bone).desc, 'p'));
    }

    host.appendChild(rootEl);
    render();
  }

  leverLab.model = model;
  KL.registerWidget('b8-movement/lever-lab', leverLab);
})(typeof window !== 'undefined' ? window : globalThis);
