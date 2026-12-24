/* b8-body-overview widget: "b8-body-overview/organ-match"
 * Pick an organ, see where it lies on a front-view body, then match it to its organ system.
 * Left of the picture = the person's RIGHT (liver); heart and stomach lean to the person's left (viewer's right).
 * A match counts only when the first pick for that organ is right. After a wrong pick the organ is closed: it counts again
 * only after the pupil has placed another organ correctly. "Làm lại" keeps the list of closed organs, so pressing all eight
 * systems one after the other never earns a match. The pancreas and only the pancreas belongs to two systems here.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var SYSTEMS = [
    { id: 'movement', vi: 'Hệ vận động', en: 'Musculoskeletal', roleVi: 'nâng đỡ, bảo vệ và cử động cơ thể', roleEn: 'supports, protects and moves the body' },
    { id: 'circulation', vi: 'Hệ tuần hoàn', en: 'Circulatory', roleVi: 'vận chuyển chất dinh dưỡng, khí và chất thải', roleEn: 'carries nutrients, gases and wastes' },
    { id: 'respiration', vi: 'Hệ hô hấp', en: 'Respiratory', roleVi: 'trao đổi khí O₂ và CO₂ với môi trường', roleEn: 'exchanges O₂ and CO₂ with the air' },
    { id: 'digestion', vi: 'Hệ tiêu hoá', en: 'Digestive', roleVi: 'biến đổi thức ăn và hấp thụ chất dinh dưỡng', roleEn: 'breaks down food and absorbs nutrients' },
    { id: 'excretion', vi: 'Hệ bài tiết', en: 'Excretory', roleVi: 'đưa chất thừa và cặn bã ra khỏi cơ thể', roleEn: 'removes extra substances and wastes' },
    { id: 'nervous', vi: 'Hệ thần kinh', en: 'Nervous', roleVi: 'nhận tín hiệu và gửi tín hiệu đi khắp cơ thể', roleEn: 'receives signals and sends signals around the body' },
    { id: 'endocrine', vi: 'Hệ nội tiết', en: 'Endocrine', roleVi: 'có các tuyến nằm ở nhiều nơi trong cơ thể', roleEn: 'has glands in many parts of the body' },
    { id: 'reproductive', vi: 'Hệ sinh dục', en: 'Reproductive', roleVi: 'thực hiện việc sinh sản', roleEn: 'makes reproduction possible' }
  ];

  /* cx, cy, rx, ry: the ring around the chosen organ (viewBox 0 0 260 420, middle of the body x = 130); second: a second ring of the same size. */
  var ORGANS = [
    { id: 'brain', vi: 'Não bộ', en: 'Brain', system: 'nervous', cavity: 'head', cx: 130, cy: 36, rx: 34, ry: 27 },
    { id: 'lungs', vi: 'Hai lá phổi', en: 'Lungs', system: 'respiration', cavity: 'thoracic', cx: 130, cy: 156, rx: 66, ry: 54 },
    { id: 'heart', vi: 'Tim', en: 'Heart', system: 'circulation', cavity: 'thoracic', cx: 140, cy: 165, rx: 28, ry: 32 },
    { id: 'stomach', vi: 'Dạ dày', en: 'Stomach', system: 'digestion', cavity: 'abdominal', cx: 157, cy: 238, rx: 35, ry: 31 },
    { id: 'pancreas', vi: 'Tuyến tuỵ', en: 'Pancreas', system: 'endocrine', systems: ['endocrine', 'digestion'], cavity: 'abdominal', cx: 138, cy: 272, rx: 34, ry: 14 },
    { id: 'kidneys', vi: 'Thận', en: 'Kidneys', system: 'excretion', cavity: 'abdominal', cx: 76, cy: 285, rx: 17, ry: 27, second: { cx: 184, cy: 279 } },
    { id: 'femur', vi: 'Xương và cơ đùi', en: 'Thigh bone & muscle', system: 'movement', cavity: 'limb', cx: 96, cy: 382, rx: 30, ry: 33 },
    { id: 'gonads', vi: 'Tử cung (ở nữ)', en: 'Uterus (in females)', system: 'reproductive', cavity: 'abdominal', cx: 130, cy: 327, rx: 21, ry: 17 }
  ];

  var CAVITY_LABELS = {
    head: { vi: 'phần đầu', en: 'head' },
    thoracic: { vi: 'khoang ngực', en: 'thoracic cavity' },
    abdominal: { vi: 'khoang bụng', en: 'abdominal cavity' },
    limb: { vi: 'phần chi: tay, chân', en: 'limbs: arms and legs' }
  };

  function organ(id) { return ORGANS.find(function (x) { return x.id === id; }) || null; }
  function systemOf(organId) { var o = organ(organId); return o ? o.system : null; }
  function acceptsSystem(organId, sysId) {
    var o = organ(organId);
    if (!o) return false;
    return o.systems ? o.systems.indexOf(sysId) >= 0 : o.system === sysId;
  }
  function cavityOf(organId) { var o = organ(organId); return o ? o.cavity : null; }
  function diaphragmSeparates() { return { above: 'thoracic', below: 'abdominal' }; }

  function tasksDone(state) {
    var keys = Object.keys((state && state.matched) || {});
    var done = [];
    if (keys.some(function (id) { return cavityOf(id) === 'thoracic'; })) done.push('thoracic');
    if (keys.some(function (id) { return cavityOf(id) === 'abdominal'; })) done.push('abdominal');
    if (keys.length >= 4) done.push('four');
    return done;
  }

  /** One pick, changing state.matched and state.missed. Returns 'match' (counts), 'late' (right but the organ is closed) or 'wrong'. */
  function pick(state, organId, sysId) {
    if (!acceptsSystem(organId, sysId)) {
      // the last unplaced organ stays open: there is no other one left to place first
      if (!state.matched[organId] && ORGANS.some(function (o) { return o.id !== organId && !state.matched[o.id]; })) state.missed[organId] = true;
      return 'wrong';
    }
    if (state.matched[organId]) return 'match';   // already placed: nothing new, closed organs stay closed
    var closed = Boolean(state.missed[organId]);
    if (!closed) state.matched[organId] = sysId;
    state.missed = closed ? (function (o) { o[organId] = true; return o; })({}) : {};   // a right placement opens every other closed organ
    return closed ? 'late' : 'match';
  }

  /* ---------- drawing ---------- */
  function pa(d, f, s, w, cls) {
    return '<path ' + (cls ? 'class="' + cls + '" ' : '') + 'd="' + d + '" fill="' + (f || 'none') + '" stroke="' + (s || 'none') + '" stroke-width="' + (w || 0) + '" stroke-linejoin="round" stroke-linecap="round"/>';
  }
  function at(x, y, k, s) { return '<g transform="translate(' + x + ',' + y + ') scale(' + k + ')">' + s + '</g>'; }
  function limb(d, w) { return pa(d, 'none', '#9a3412', w + 4) + pa(d, 'none', '#ffedd5', w); }

  function drawBodySvg(state) {
    var sel = organ(state.selected) || ORGANS[0];
    var ring = [sel].concat(sel.second || []).map(function (c) {
      return '<ellipse class="organ-ring" data-organ="' + sel.id + '" cx="' + c.cx + '" cy="' + c.cy + '" rx="' + sel.rx + '" ry="' + sel.ry + '" fill="none" stroke="#1d4ed8" stroke-width="4"/>';
    }).join('');
    return '<svg viewBox="0 0 260 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cơ thể nhìn từ trước, viền xanh quanh: ' + sel.vi + ' / Body from the front, blue ring around: ' + sel.en + '">' +
      '<rect width="260" height="420" rx="14" fill="#f8fafc"/>' +
      limb('M46,132L30,214L34,280', 18) + limb('M214,132L230,214L226,280', 18) + limb('M96,338V446', 46) + limb('M164,338V446', 46) +
      '<ellipse cx="130" cy="42" rx="40" ry="38" fill="#ffedd5" stroke="#9a3412" stroke-width="2.5"/>' +
      pa('M108,76V88C70,92 52,102 50,128V344C78,352 182,352 210,344V128C208,102 190,92 152,88V76', '#ffedd5', '#9a3412', 2.5) +
      at(130, 43, 0.92, pa('M-26,8C-36,-6 -26,-24 -10,-22C-2,-32 18,-30 22,-18C36,-14 34,6 22,8C14,18 -14,18 -26,8Z', '#fbcfe8', '#9d174d', 2.5, 'brain-shape') + pa('M0,-26V12M-22,-6C-14,-12 -10,-2 -4,-8M22,-6C14,-12 10,-2 4,-8M-14,8C-10,2 -6,6 -4,2M14,8C10,2 6,6 4,2', 'none', '#9d174d', 2)) +
      at(130, 164, 1, pa('M-14,-52C-40,-56 -58,-10 -56,34C-40,36 -22,28 -14,20Z', '#fbcfe8', '#be185d', 2.5, 'lung-shape') + pa('M14,-52C40,-56 58,-10 56,34C44,36 36,30 32,18C22,8 14,-4 14,-14Z', '#fbcfe8', '#be185d', 2.5, 'lung-shape') + pa('M0,-80V-58L-12,-40M0,-58L12,-40', 'none', '#64748b', 5)) +
      at(138, 168, 0.8, pa('M-2,-18C-16,-30 -30,-12 -16,6L6,28C22,14 30,-2 22,-16C14,-28 2,-26 -2,-18Z', '#dc2626', '#7f1d1d', 2.5, 'heart-shape') + pa('M2,-20C2,-34 14,-34 14,-24M-6,-20V-34', 'none', '#7f1d1d', 4)) +
      /* kidneys: the person's right one (left of the picture) lies a little lower, under the liver */
      pa('M80,268C66,264 64,306 80,302C87,299 81,291 81,285S87,271 80,268Z', '#b45309', '#7c2d12', 2.5, 'kidney-shape') + pa('M180,262C194,258 196,300 180,296C173,293 179,285 179,279S173,265 180,262Z', '#b45309', '#7c2d12', 2.5, 'kidney-shape') +
      pa('M108,274C106,264 118,262 124,268C140,274 154,266 170,264C172,270 160,276 146,279C132,282 112,284 108,274Z', '#fde68a', '#a16207', 2.5, 'pancreas-shape') +
      at(130, 230, 1, pa('M14,-18C22,-14 26,-12 38,-12C56,-8 52,24 30,28C16,30 4,24 0,16C10,16 20,12 18,2Z', '#fecaca', '#b91c1c', 2.5, 'stomach-shape') + pa('M-56,-2C-40,-20 -4,-20 18,-14C16,0 0,8 -10,14C-22,28 -48,34 -56,22Z', '#92400e', '#451a03', 2.5, 'liver-shape')) +
      pa('M64,214C90,188 170,188 196,214', 'none', '#dc2626', 7, 'diaphragm') +
      at(128, 286, 0.5, pa('M-34,2H30C42,2 42,18 30,18H-24C-36,18 -36,34 -24,34H28C40,34 40,50 28,50H-4', 'none', '#9a3412', 14) + pa('M-34,2H30C42,2 42,18 30,18H-24C-36,18 -36,34 -24,34H28C40,34 40,50 28,50H-4', 'none', '#fdba74', 8, 'gut-shape')) +
      pa('M118,320C122,316 138,316 142,320C142,328 136,332 134,338H126C124,332 118,328 118,320Z', '#fecdd3', '#be123c', 2.5, 'uterus-shape') +
      /* thigh: muscle around the bone */
      pa('M84,356C76,370 80,392 84,406H108C112,392 116,370 108,356Z', '#ef4444', '#991b1b', 2.5, 'muscle-shape') + pa('M96,354V408', 'none', '#94a3b8', 11) + pa('M96,354V408', 'none', '#f8fafc', 7, 'bone-shape') +
      ring + '</svg>';
  }

  function organMatch(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi;

    KL.ui.addStyle('b8-body-overview',
      '.bo8-lab{display:flex;flex-direction:column;gap:.65rem}' +
      '.bo8-stage{display:flex;justify-content:center}.bo8-stage svg{width:100%;max-width:230px;height:auto;display:block}' +
      '.bo8-lab .wk-seg button{min-height:44px;font-size:.95rem}' +
      '.bo8-msg{background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:10px;padding:.6rem .75rem;font-size:.95rem}'
    );

    var state = { selected: 'heart', matched: {}, missed: {}, lastSystem: null, feedback: null };
    var reported = {};
    function reportDone() {
      tasksDone(state).forEach(function (id) {
        if (reported[id]) return;
        reported[id] = true;
        if (ctx && ctx.done) ctx.done(id);
      });
    }

    var stageEl = h('div.bo8-stage');
    var infoEl = h('div.wk-msg.bo8-msg', { 'aria-live': 'polite', 'data-role': 'readout' });

    /* Buttons are built once; render() only changes aria-pressed and the ✓, so a keyboard user keeps the focus. */
    var organBtns = ORGANS.map(function (o) {
      var mark = h('span', { 'aria-hidden': 'true' });
      var btn = h('button.wk-btn', { type: 'button', 'data-role': 'organ-' + o.id, 'aria-pressed': 'false', onclick: function () {
        state.selected = o.id; state.lastSystem = null; state.feedback = null; render();
      } }, [mark, bi({ vi: o.vi, en: o.en })]);
      return { id: o.id, btn: btn, mark: mark };
    });
    var systemBtns = SYSTEMS.map(function (s) {
      return { id: s.id, btn: h('button.wk-btn', { type: 'button', 'data-role': 'sys-' + s.id, 'aria-pressed': 'false', onclick: function () { choose(s); } }, bi({ vi: s.vi, en: s.en })) };
    });

    function choose(s) {
      var o = organ(state.selected), was = Boolean(state.matched[o.id]);
      var result = pick(state, o.id, s.id), sysVi = s.vi.toLowerCase(), sysEn = s.en.toLowerCase();
      state.lastSystem = s.id;
      if (result === 'wrong') {
        state.feedback = {
          vi: 'Chưa khớp. ' + s.vi + ' ' + s.roleVi + '. ' + (was ? 'Cơ quan này con đã ghép đúng rồi.' : !state.missed[o.id] ? 'Con thử lại nhé.' : 'Con ghép một cơ quan khác trước, rồi quay lại cơ quan này.'),
          en: 'Not a match. The ' + sysEn + ' system ' + s.roleEn + '. ' + (was ? 'You have already placed this organ correctly.' : !state.missed[o.id] ? 'Try again.' : 'Place another organ first, then come back to this one.')
        };
      } else if (result === 'late') {
        state.feedback = {
          vi: 'Đúng là ' + sysVi + ', nhưng lần chọn đầu bị nhầm nên chưa tính. Con ghép một cơ quan khác trước, rồi quay lại cơ quan này.',
          en: 'It is the ' + sysEn + ' system, but the first pick was wrong, so this does not count yet. Place another organ first, then come back.'
        };
      } else if (was) {
        state.feedback = { vi: 'Đúng rồi. Cơ quan này con đã ghép xong.', en: 'Right. You have already placed this organ.' };
      } else if (o.id === 'pancreas') {
        state.feedback = {
          vi: 'Đúng ngay lần đầu! Tuyến tuỵ làm hai việc nên thuộc cả hệ tiêu hoá và hệ nội tiết.',
          en: 'Right first time! The pancreas does two jobs, so it belongs to both the digestive and endocrine systems.'
        };
      } else {
        state.feedback = {
          vi: 'Đúng ngay lần đầu! ' + o.vi + ' thuộc ' + sysVi + '. Hệ này ' + s.roleVi + '.',
          en: 'Right first time! ' + o.en + ': ' + sysEn + ' system. It ' + s.roleEn + '.'
        };
      }
      reportDone();
      render();
    }

    function render() {
      var sel = organ(state.selected), cav = CAVITY_LABELS[sel.cavity], n = Object.keys(state.matched).length;
      stageEl.innerHTML = drawBodySvg(state);
      organBtns.forEach(function (b) {
        b.btn.setAttribute('aria-pressed', b.id === sel.id ? 'true' : 'false');
        b.mark.textContent = state.matched[b.id] ? '✓ ' : '';
      });
      systemBtns.forEach(function (b) { b.btn.setAttribute('aria-pressed', b.id === state.lastSystem ? 'true' : 'false'); });
      KL.ui.clear(infoEl).appendChild(bi(state.feedback || {
        vi: 'Đang chọn: ' + sel.vi + ' (' + cav.vi + '). Đã ghép đúng: ' + n + '/8 cơ quan.',
        en: 'Selected: ' + sel.en + ' (' + cav.en + '). Matched so far: ' + n + '/8 organs.'
      }));
    }

    var resetBtn = h('button.wk-btn', { type: 'button', 'data-role': 'reset', onclick: function () {
      Object.keys(state.matched).forEach(function (id) { delete state.matched[id]; });
      state.lastSystem = null;
      state.feedback = { vi: 'Đã xoá các dấu ✓. Cơ quan vừa chọn nhầm vẫn phải chờ con ghép đúng một cơ quan khác.', en: 'The ✓ marks are cleared. An organ you just missed still waits until you place another one correctly.' };
      render();
    } }, bi({ vi: 'Làm lại', en: 'Reset' }));

    function group(label, role, aria, list) {
      return h('div.wk-group', null, [bi(label, 'span', 'wk-label'),
        h('div.wk-seg', { role: 'group', 'aria-label': aria, 'data-role': role }, list.map(function (b) { return b.btn; }))]);
    }
    host.appendChild(h('div.bo8-lab', null, [stageEl, infoEl, h('div.wk-controls', null, [
      group({ vi: '1. Chọn cơ quan:', en: '1. Choose an organ:' }, 'organ-group', 'Chọn cơ quan / Choose an organ', organBtns),
      group({ vi: '2. Ghép vào hệ cơ quan:', en: '2. Match it to a system:' }, 'system-group', 'Chọn hệ cơ quan / Choose an organ system', systemBtns),
      resetBtn
    ])]));
    render();
    return { destroy: function () {} };
  }

  organMatch.model = {
    SYSTEMS: SYSTEMS, ORGANS: ORGANS, systemOf: systemOf, acceptsSystem: acceptsSystem, cavityOf: cavityOf,
    diaphragmSeparates: diaphragmSeparates, tasksDone: tasksDone, pick: pick, drawBodySvg: drawBodySvg
  };

  KL.registerWidget('b8-body-overview/organ-match', organMatch);
})(typeof window === 'undefined' ? globalThis : window);
