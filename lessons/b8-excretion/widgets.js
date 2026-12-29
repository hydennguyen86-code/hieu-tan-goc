/* b8-excretion widgets: "b8-excretion/kidney-lab". Version 6: four games, guess first and only then see the result
 * (what the filter lets through; what the tubule gives back; which part it is; how the urine changes). Only the first guess of a case counts.
 * Not shown anywhere: glucose being taken back (b8-exc-err-no-reabsorb), the bladder holding urine (c-kidney-bladder), the four parts in
 * the order of the flow (p-path), a blocked ureter (p-whatif), grams of salt per litre (p-stones).
 * Pure model and drawing helpers are at KL.widgets['b8-excretion/kidney-lab'].model; lesson.js reuses them.
 */
(function (root) {
  'use strict';
  var KL = root.KL, NEED = 4;

  var INK = '#1e293b', MUTED = '#64748b', KIDNEY = '#b91c1c', KIDNEY_SOFT = '#fecaca',
    BLOOD = '#dc2626', URINE = '#eab308', URINE_DARK = '#b45309', URINE_PALE = '#fef08a',
    TUBE_EDGE = '#ca8a04', BLADDER = '#fef3c7', BLADDER_EDGE = '#d97706',
    WATER = '#0284c7', UREA = '#7c3aed', PROT = '#0f766e', SKIN = '#fde7d4', SKIN_EDGE = '#d6a77a',
    GREEN = '#15803d', VEIN = '#2563eb', TUBE_TEXT = '#a16207';

  var PATH_STEPS = [
    { id: 'kidney', name: { vi: 'Thận', en: 'Kidneys' }, role: { vi: 'Hai cơ quan hình hạt đậu nằm hai bên cột sống, nhận máu để lọc và tạo dịch lọc ban đầu', en: 'Two bean-shaped organs on either side of the spine that receive blood and filter it' } },
    { id: 'ureter', name: { vi: 'Ống dẫn nước tiểu', en: 'Ureters' }, role: { vi: 'Hai ống mảnh nối từ mỗi quả thận đi xuống phía dưới', en: 'Two narrow tubes running downward from each kidney' } },
    { id: 'bladder', name: { vi: 'Bóng đái (bàng quang)', en: 'Bladder' }, role: { vi: 'Túi cơ co giãn nằm ở bụng dưới, chứa tạm nước tiểu trước khi đi tiểu', en: 'A stretchy muscular sac in the lower abdomen that holds urine temporarily' } },
    { id: 'urethra', name: { vi: 'Ống đái', en: 'Urethra' }, role: { vi: 'Ống ngắn dẫn nước tiểu từ túi chứa ra ngoài cơ thể', en: 'Short tube carrying urine from the storage sac out of the body' } }
  ];

  var PARTICLES = [
    { id: 'rbc', passes: false, vi: 'Tế bào máu đỏ', en: 'Red blood cell', r: 10, fill: BLOOD },
    { id: 'protein', passes: false, vi: 'Protein lớn', en: 'Large protein', r: 9, fill: PROT },
    { id: 'water', passes: true, vi: 'Nước', en: 'Water', r: 5, fill: WATER },
    { id: 'glucose', passes: true, vi: 'Glucose', en: 'Glucose', r: 4.5, fill: GREEN },
    { id: 'urea', passes: true, vi: 'Urea và chất thải', en: 'Urea and waste', r: 5, fill: UREA },
    { id: 'salt', passes: true, vi: 'Muối khoáng', en: 'Mineral salts', r: 4.5, fill: URINE_DARK }
  ];

  var model = {
    PATH_STEPS: PATH_STEPS,
    PARTICLES: PARTICLES,
    colors: { ink: INK, muted: MUTED, kidney: KIDNEY, kidneySoft: KIDNEY_SOFT, blood: BLOOD, urine: URINE, urineDark: URINE_DARK, urinePale: URINE_PALE, bladder: BLADDER, bladderEdge: BLADDER_EDGE, water: WATER, urea: UREA, prot: PROT, skin: SKIN, skinEdge: SKIN_EDGE, vein: VEIN, tubeText: TUBE_TEXT },
    pathOrder: function () { return PATH_STEPS.map(function (s) { return s.id; }); },
    passesFilter: function (id) {
      var p = PARTICLES.filter(function (x) { return x.id === id; })[0];
      return p ? p.passes : null;
    },
    hydration: function (level) {
      if (level === 'low') return { level: 'low', urineColor: '#d97706', crystals: 7, risk: 'high' };
      if (level === 'enough') return { level: 'enough', urineColor: '#fef08a', crystals: 1, risk: 'low' };
      return null;
    }
  };

  function T(x, y, vi, en, size, fill, anchor) {
    return KL.svg.t(x, y, vi, en, { size: size || 23, weight: 700, fill: fill || INK, anchor: anchor });
  }
  function arrow(x1, y1, x2, y2, color, w) { return KL.svg.arrow(x1, y1, x2, y2, color, w || 4); }
  function ln(d, color, w, extra) { return '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + (w || 2.5) + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>'; }

  /* One kidney, hilum towards the spine. side 1: on the left of the picture, side -1: on the right. */
  function kidney(x, y, side, scale, look) {
    function X(v) { return +(x + v * side * scale).toFixed(1); }
    function Y(v) { return +(y + v * scale).toFixed(1); }
    return '<path class="kidney" d="M' + X(12) + ',' + Y(-34) + ' C' + X(-34) + ',' + Y(-46) + ' ' + X(-38) + ',' + Y(46) + ' ' + X(12) + ',' + Y(34) +
      ' C' + X(28) + ',' + Y(28) + ' ' + X(10) + ',' + Y(12) + ' ' + X(10) + ',' + Y(0) + ' C' + X(10) + ',' + Y(-12) + ' ' + X(28) + ',' + Y(-28) + ' ' + X(12) + ',' + Y(-34) + ' Z" ' +
      (look || 'fill="' + KIDNEY_SOFT + '" stroke="' + KIDNEY + '" stroke-width="3"') + '/>';
  }

  /* Urinary system seen from the front (400 x 318), so the person's right side is on the left of the picture:
   * vena cava (blue) left, aorta (red) right; each kidney has one artery and one vein. The artery to the kidney on the left
   * passes behind the vena cava, the vein from the kidney on the right passes in front of the aorta.
   * o: { active: 'kidney'|'ureter'|'bladder'|'urethra'|null, labels: bool } */
  function system(o) {
    o = o || {};
    var act = o.active || null, s = '', i;
    function on(id, base, width) { return act === id ? 'stroke="#0284c7" stroke-width="' + (width + 2.5) + '"' : 'stroke="' + base + '" stroke-width="' + width + '"'; }
    function vessel(cls, d, color, width) { return '<path class="' + cls + '" d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + width + '" stroke-linecap="round"/>'; }
    for (i = 0; i < 7; i++) s += '<rect class="vertebra" x="126" y="' + (16 + i * 25) + '" width="48" height="19" rx="6" fill="#e7e5e4" stroke="#a8a29e" stroke-width="1.5"/>';
    s += vessel('aorta', 'M160,14 L160,190', BLOOD, 9) + vessel('artery', 'M156,82 L104,82', BLOOD, 4) +
      vessel('vena-cava', 'M140,14 L140,190', VEIN, 9) + vessel('vein', 'M136,96 L104,96', VEIN, 5) +
      vessel('artery', 'M164,76 L196,76', BLOOD, 4) + vessel('vein', 'M144,90 L196,90', VEIN, 5);
    s += '<g class="organ" data-organ="ureter">' +
      '<path class="ureter" d="M104,106 C116,150 128,192 138,216" fill="none" ' + on('ureter', TUBE_EDGE, 6) + ' stroke-linecap="round"/>' +
      '<path class="ureter" d="M196,100 C186,150 172,192 162,216" fill="none" ' + on('ureter', TUBE_EDGE, 6) + ' stroke-linecap="round"/></g>';
    var look = 'fill="' + KIDNEY_SOFT + '" ' + on('kidney', KIDNEY, 3);
    s += '<g class="organ" data-organ="kidney">' + kidney(92, 90, 1, 1, look) + kidney(208, 84, -1, 1, look) + '</g>';
    s += '<g class="organ" data-organ="urethra"><path class="urethra" d="M150,262 L150,298" fill="none" ' + on('urethra', TUBE_EDGE, 7) + ' stroke-linecap="round"/></g>';
    s += '<g class="organ" data-organ="bladder"><ellipse class="bladder" cx="150" cy="236" rx="34" ry="27" fill="' + (act === 'bladder' ? '#fde047' : BLADDER) + '" ' + on('bladder', BLADDER_EDGE, 3) + '/></g>';
    if (o.labels !== false) {
      s += ln('M235,80 L262,62', KIDNEY, 2) + T(268, 58, 'Thận', 'Kidneys', 23, KIDNEY, 'start') +
        ln('M184,150 L262,138', TUBE_TEXT, 2) + T(268, 132, 'Ống dẫn', 'Ureters', 23, TUBE_TEXT, 'start') +
        ln('M186,234 L262,212', TUBE_TEXT, 2) + T(268, 206, 'Bóng đái', 'Bladder', 23, TUBE_TEXT, 'start') +
        ln('M157,286 L262,286', TUBE_TEXT, 2) + T(268, 280, 'Ống đái', 'Urethra', 23, TUBE_TEXT, 'start');
    }
    return s;
  }

  /* Filter of the glomerulus (400 x 356). o: { filtered: bool }. Two of each small particle: before, all are in the blood;
   * after, one of each has gone down and one of each is still in the blood. Cells and proteins never move down. */
  function filterSvg(o) {
    o = o || {};
    var done = !!o.filtered, s = '', x;
    function dot(id, cx, cy, side) {
      var p = PARTICLES.filter(function (q) { return q.id === id; })[0], look = ' data-side="' + side + '" fill="' + p.fill + '" stroke="' + (id === 'rbc' ? '#7f1d1d' : id === 'protein' ? '#134e4a' : '#fff') + '" stroke-width="' + (p.passes ? 1 : 2) + '"/>';
      return id === 'protein'
        ? '<rect class="particle p-protein" x="' + (cx - 9) + '" y="' + (cy - 8) + '" width="18" height="16" rx="4"' + look
        : '<circle class="particle p-' + id + '" cx="' + cx + '" cy="' + cy + '" r="' + (p.r + 1) + '"' + look;
    }
    s += T(200, 24, 'Máu ở cầu thận', 'Blood in the glomerulus', 23, KIDNEY);
    s += '<path d="M36,134 L364,134 C360,206 300,236 200,236 C100,236 40,206 36,134 Z" fill="#fef9c3" stroke="' + TUBE_EDGE + '" stroke-width="3"/>';
    s += '<rect x="16" y="58" width="368" height="66" rx="14" fill="#fee2e2" stroke="' + KIDNEY + '" stroke-width="2.5"/>';
    for (x = 40; x <= 340; x += 27) s += '<rect class="filter-wall" x="' + x + '" y="122" width="19" height="11" rx="2" fill="#64748b"/>';
    [[62, 78], [168, 104], [262, 78], [346, 104]].forEach(function (p) { s += dot('rbc', p[0], p[1], 'blood'); });
    [[110, 100], [214, 78], [306, 104]].forEach(function (p) { s += dot('protein', p[0], p[1], 'blood'); });
    [['water', 88, 76], ['glucose', 138, 76], ['salt', 140, 106], ['urea', 190, 86]].forEach(function (p) { s += dot(p[0], p[1], p[2], 'blood'); });
    [['water', 238, 106, 100, 160], ['glucose', 286, 78, 166, 178], ['salt', 326, 76, 232, 160], ['urea', 86, 108, 298, 172]].forEach(function (p) {
      s += done ? dot(p[0], p[3], p[4], 'filtrate') : dot(p[0], p[1], p[2], 'blood');
    });
    s += done ? T(200, 206, 'Dịch lọc', 'Filtrate', 23, TUBE_TEXT) : T(200, 192, '?', '?', 34, TUBE_TEXT);
    s += dot('rbc', 30, 262, 'key') + T(48, 270, 'Tế bào máu', 'Blood cell', 23, INK, 'start') + dot('protein', 222, 262, 'key') + T(240, 270, 'Protein', 'Protein', 23, INK, 'start');
    [['water', 16, 'Nước', 'Water'], ['glucose', 102, 'Glucose', 'Glucose'], ['salt', 230, 'Muối', 'Salts'], ['urea', 317, 'Urea', 'Urea']].forEach(function (p) {
      s += dot(p[0], p[1], 311, 'key') + T(p[1] + 14, 319, p[2], p[3], 23, INK, 'start');
    });
    return s;
  }

  /* Hydration vs kidney stone crystals (400 x 256). level: 'low'|'enough'; nothing chosen yet: an empty beaker without a label */
  function waterSvg(level) {
    var h = model.hydration(level), s = '';
    /* beaker / glass of urine */
    s += '<path d="M132,32 L144,174 Q146,184 156,184 L244,184 Q254,184 256,174 L268,32 Z" fill="#f1f5f9" stroke="#64748b" stroke-width="3"/>';
    if (!h) return s;
    s += '<path d="M138,72 L144,174 Q146,182 156,182 L244,182 Q254,182 256,174 L262,72 Z" fill="' + h.urineColor + '" stroke="' + TUBE_EDGE + '" stroke-width="2"/>';
    s += '<ellipse cx="200" cy="72" rx="62" ry="8" fill="' + (level === 'enough' ? '#fef9c3' : '#f59e0b') + '" stroke="' + TUBE_EDGE + '" stroke-width="1.5"/>';
    /* salt crystals settled at bottom */
    var pts = [[162, 166], [182, 172], [202, 168], [222, 172], [240, 164], [190, 154], [216, 152]];
    for (var i = 0; i < h.crystals; i++) {
      var p = pts[i];
      s += '<polygon class="crystal" points="' + p[0] + ',' + (p[1] - 7) + ' ' + (p[0] + 6) + ',' + p[1] + ' ' + p[0] + ',' + (p[1] + 7) + ' ' + (p[0] - 6) + ',' + p[1] + '" fill="#78350f" stroke="#fef3c7" stroke-width="1.5"/>';
    }
    if (level === 'enough') {
      /* a glass of water beside the sample (nothing is poured into it) */
      s += '<path d="M36,42 L44,90 L76,90 L84,42 Z" fill="#bae6fd" stroke="' + WATER + '" stroke-width="2.5"/>';
      s += T(200, 218, 'Loãng, ít tinh thể', 'Dilute, few crystals', 23, WATER);
    } else {
      s += T(200, 218, 'Đặc, nhiều tinh thể', 'Dark, many crystals', 23, URINE_DARK);
    }
    return s;
  }

  /* ---------------------------------- the four games ---------------------------------- */
  function q(v, e) { return { vi: v, en: e }; }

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

  /* game 1: the filter sorts by size only */
  var SIFT_L = { stay: q('Ở lại trong máu', 'It stays in the blood'), part: q('Một phần lọt qua', 'Some of it passes through'), all: q('Lọt qua hết', 'All of it passes through') };
  var SIFT = [
    { id: 'rbc', name: q('Tế bào máu đỏ', 'Red blood cells'), result: 'stay', order: ['stay', 'all', 'part'],
      say: q('Máu chảy qua cầu thận mang theo rất nhiều tế bào máu đỏ. Chúng có chui qua màng lọc không?', 'Blood flowing through the glomerulus carries a great many red blood cells. Do they get through the filter?'),
      why: q('Tế bào máu đỏ to hơn lỗ của màng lọc rất nhiều nên không chui qua được.', 'A red blood cell is far bigger than the holes of the filter, so it cannot get through.') },
    { id: 'water', name: q('Nước', 'Water'), result: 'part', order: ['stay', 'all', 'part'],
      say: q('Phân tử nước nhỏ hơn lỗ của màng lọc. Khi máu chảy qua, nước trong máu sẽ thế nào?', 'Water molecules are smaller than the holes of the filter. What happens to the water in the blood as it flows past?'),
      why: q('Cứ năm phần nước tới cầu thận thì khoảng một phần lọt qua. Bốn phần kia theo máu chảy tiếp.', 'Of every five parts of water that arrive, about one passes through. The other four flow on with the blood.') },
    { id: 'albumin', name: q('Albumin', 'Albumin'), result: 'stay', order: ['all', 'part', 'stay'],
      say: q('Albumin là một loại protein lớn tan trong máu. Nó đi đâu khi tới màng lọc?', 'Albumin is a large protein dissolved in the blood. Where does it go when it reaches the filter?'),
      why: q('Tan trong máu nhưng phân tử albumin vẫn lớn, nên màng lọc của người khoẻ giữ gần như toàn bộ lại.', 'It is dissolved, but its molecules are still large, so a healthy filter holds back almost all of it.') },
    { id: 'urea', name: q('Urea', 'Urea'), result: 'part', order: ['all', 'part', 'stay'],
      say: q('Urea là chất thải, phân tử nhỏ. Màng lọc có biết chọn riêng nó để đẩy hết ra không?', 'Urea is a waste with small molecules. Can the filter pick it out and push all of it through?'),
      why: q('Màng lọc chỉ phân theo cỡ, không nhận ra đâu là chất thải. Urea theo nước lọt qua một phần, phần kia chờ lượt sau.', 'The filter sorts by size only and cannot tell what is waste. Some urea passes with the water, and the rest waits for another round.') },
    { id: 'salt', name: q('Muối', 'Salt'), result: 'part', order: ['stay', 'part', 'all'],
      say: q('Muối tan trong máu thành những hạt rất nhỏ. Cơ thể còn cần muối. Màng lọc làm gì với nó?', 'Salt dissolved in the blood is in very small particles. The body still needs salt. What does the filter do with it?'),
      why: q('Cần hay không cần, hạt nhỏ đều theo nước lọt qua một phần. Lấy lại hay không là việc của đoạn ống phía sau.', 'Needed or not, small particles pass in part along with the water. Taking them back is the job of the tube that follows.') },
    { id: 'wbc', name: q('Tế bào máu trắng', 'White blood cells'), result: 'stay', order: ['stay', 'part', 'all'],
      say: q('Tế bào máu trắng đi khắp cơ thể để chống vi khuẩn. Tới màng lọc của một quả thận khoẻ thì sao?', 'White blood cells travel round the body to fight germs. What happens at the filter of a healthy kidney?'),
      why: q('Tế bào máu trắng còn to hơn tế bào máu đỏ nên ở lại trong mạch.', 'White blood cells are even bigger than red ones, so they stay in the vessel.') }
  ];

  /* game 2: after the filter. Amounts per day for an adult (OpenStax 25.5, 25.6) */
  var TUBE_L = { back: q('Gần hết được trả về máu', 'Nearly all goes back to the blood'), out: q('Ra theo nước tiểu', 'It leaves in the urine'), never: q('Không có trong dịch lọc', 'It is not in the filtrate') };
  var TUBE = [
    { id: 'water', name: q('180 lít nước', '180 litres of water'), result: 'back', order: ['never', 'back', 'out'],
      say: q('Mỗi ngày cầu thận của một người lớn lọc ra khoảng 180 lít nước. Phần lớn chỗ nước ấy đi đâu?', 'Each day the glomeruli of an adult filter out about 180 litres of water. Where does most of it go?'),
      why: q('Người lớn chỉ đi tiểu khoảng 1 đến 2 lít mỗi ngày. Phần còn lại ống thận đã đưa về máu.', 'An adult passes only about 1 to 2 litres of urine a day. The tubules have returned the rest to the blood.') },
    { id: 'creatinine', name: q('Creatinine', 'Creatinine'), result: 'out', order: ['out', 'back', 'never'],
      say: q('Cơ bắp để lại một chất thải có phân tử nhỏ, tên là creatinine. Nó gặp chuyện gì ở thận?', 'Muscles leave a waste with small molecules called creatinine. What happens to it in the kidney?'),
      why: q('Creatinine lọt qua màng lọc và ống thận không lấy lại. Vì vậy bác sĩ đo chất này để biết thận lọc tốt không.', 'Creatinine passes the filter and the tubule does not take it back. That is why doctors measure it to see how well kidneys filter.') },
    { id: 'platelet', name: q('Tiểu cầu', 'Platelets'), result: 'never', order: ['never', 'out', 'back'],
      say: q('Tiểu cầu giúp cầm máu và nhỏ hơn tế bào máu đỏ. Chuyện gì xảy ra với tiểu cầu ở thận?', 'Platelets help stop bleeding and are smaller than red blood cells. What happens to them in the kidney?'),
      why: q('Nhỏ hơn tế bào máu đỏ nhưng tiểu cầu vẫn quá to so với lỗ màng lọc, nên không vào được ống thận.', 'They are smaller than red cells but still far too big for the holes of the filter, so they never enter the tubule.') },
    { id: 'sodium', name: q('540 gam sodium', '540 grams of sodium'), result: 'back', order: ['out', 'never', 'back'],
      say: q('Mỗi ngày khoảng 540 gam sodium lọt vào dịch lọc của một người lớn, nhiều gấp bội lượng ăn vào. Rồi sao nữa?', 'About 540 grams of sodium enter an adult’s filtrate every day, many times more than anyone eats. What happens next?'),
      why: q('Ống thận lấy lại hơn 99%. Nếu mất hết chỗ ấy, không bữa ăn nào bù kịp.', 'The tubules take back more than 99% of it. No meal could make up for losing all of that.') },
    { id: 'vitc', name: q('Vitamin C thừa', 'Extra vitamin C'), result: 'out', order: ['never', 'back', 'out'],
      say: q('Một người uống nhiều viên vitamin C, quá mức cơ thể cần. Phần thừa đi đâu?', 'Someone takes many vitamin C tablets, more than the body needs. Where does the extra go?'),
      why: q('Cơ thể không cất giữ vitamin C, phần thừa bị thải ra. Uống quá nhiều còn dễ đau bụng, tiêu chảy.', 'The body does not store vitamin C, so the extra is removed. Taking too much can also upset the stomach.') },
    { id: 'antibody', name: q('Kháng thể', 'Antibodies'), result: 'never', order: ['out', 'never', 'back'],
      say: q('Kháng thể là những protein lớn giúp chống mầm bệnh. Ống thận xử lí chúng thế nào?', 'Antibodies are large proteins that fight germs. How does the tubule deal with them?'),
      why: q('Kháng thể là protein lớn nên đã bị giữ lại trong máu từ màng lọc. Ống thận không gặp chúng.', 'They are large proteins, so the filter has already kept them in the blood. The tubule does not meet them.') }
  ];

  /* game 3: which part of the urinary system */
  var PART_L = {}; PATH_STEPS.forEach(function (p) { PART_L[p.id] = p.name; });
  var PART = [
    { id: 'market', name: q('Đôi cật lợn', 'Pig offal'), result: 'kidney', order: ['bladder', 'kidney', 'ureter'],
      say: q('Mẹ mua một đôi cật lợn về xào. “Cật” chính là cơ quan nào?', 'Mum buys a pair of “cật” from a pig to stir-fry: two bean-shaped organs. Which organ is it?'),
      why: q('Cật là thận của con lợn. Thận người cũng có hình hạt đậu.', 'They are the pig’s kidneys. Human kidneys are bean-shaped too.') },
    { id: 'wave', name: q('Co bóp từng đợt', 'Squeezing in waves'), result: 'ureter', order: ['urethra', 'ureter', 'bladder'],
      say: q('Nằm hay đứng, nước tiểu vẫn được đẩy đi nhờ hai ống dài co bóp từng đợt. Đó là bộ phận nào?', 'Lying down or standing, urine is pushed along by two long tubes that squeeze in waves. Which part is it?'),
      why: q('Mỗi ống dài khoảng 30 cm ở người lớn. Thành ống có cơ nên không cần nhờ nước tự chảy xuống.', 'Each is about 30 cm long in an adult. Its wall has muscle, so it need not rely on urine running down by itself.') },
    { id: 'ring', name: q('Vòng cơ siết lại', 'A ring of muscle'), result: 'urethra', order: ['urethra', 'kidney', 'ureter'],
      say: q('Trong giờ học con chưa đi tiểu ngay, nhờ một vòng cơ siết quanh một bộ phận. Vòng cơ ấy ôm bộ phận nào?', 'In class you can wait a little, because a ring of muscle tightens around one part. Which part does it hold?'),
      why: q('Vòng cơ này ôm quanh ống đái và con điều khiển được nó.', 'This ring goes round the urethra, and you can control it.') },
    { id: 'stretch', name: q('Thành dãn mỏng', 'A stretching wall'), result: 'bladder', order: ['bladder', 'urethra', 'kidney'],
      say: q('Siêu âm bụng dưới, bác sĩ thấy một cái túi có thành bằng cơ, lúc xẹp lúc căng. Đó là bộ phận nào?', 'An ultrasound of the lower belly shows a sac with a muscular wall, sometimes flat, sometimes stretched. Which part is it?'),
      why: q('Trong bốn bộ phận, chỉ bóng đái là một cái túi. Thành của nó dãn ra được.', 'Of the four parts, only the bladder is a sac. Its wall can stretch.') },
    { id: 'germ', name: q('Cửa vào của vi khuẩn', 'The way in for germs'), result: 'urethra', order: ['ureter', 'kidney', 'urethra'],
      say: q('Vi khuẩn từ ngoài da lọt vào hệ này thì gặp bộ phận nào đầu tiên?', 'When germs from the skin get into this system, which part do they meet first?'),
      why: q('Ống đái mở ra ngoài cơ thể. Vì vậy cần giữ sạch vùng này.', 'The urethra opens to the outside of the body. That is why this area must be kept clean.') },
    { id: 'layers', name: q('Phần vỏ, phần tuỷ', 'Cortex and medulla'), result: 'kidney', order: ['ureter', 'bladder', 'kidney'],
      say: q('Cắt dọc cơ quan này thấy phần vỏ ở ngoài, phần tuỷ ở trong, cùng khoảng một triệu bộ lọc tí hon. Đó là cơ quan nào?', 'Cut lengthwise, this organ shows an outer cortex, an inner medulla and about a million tiny filters. Which organ is it?'),
      why: q('Mỗi bộ lọc tí hon gồm một cầu thận nối với một ống thận.', 'Each tiny filter is a glomerulus joined to a tubule.') }
  ];

  /* game 4: how the urine changes; look = colour drawn after the guess */
  var URINE_L = { more: q('Nhiều hơn, nhạt màu hơn', 'More, and paler'), less: q('Ít hơn, sẫm màu hơn', 'Less, and darker'), tint: q('Lượng như cũ, màu lạ', 'Same amount, odd colour') };
  var URINE_G = [
    { id: 'soup', name: q('Ba bát canh', 'Three bowls of soup'), result: 'more', order: ['tint', 'less', 'more'], look: '#fef9c3', tag: q('Nhiều, nhạt', 'More, paler'),
      say: q('Tối mát trời, Hà ăn liền ba bát canh bí. Vài giờ sau, nước tiểu của Hà thường thế nào?', 'On a cool evening Ha has three bowls of squash soup. A few hours later, how is her urine likely to be?'),
      why: q('Canh có rất nhiều nước. Nước dư ra theo nước tiểu nên nước tiểu nhiều và loãng.', 'Soup is mostly water. The surplus leaves in urine, so there is more of it and it is dilute.') },
    { id: 'fever', name: q('Sốt cao', 'A high fever'), result: 'less', order: ['less', 'more', 'tint'], look: '#e0a100', tag: q('Ít, sẫm', 'Less, darker'),
      say: q('Bình sốt cao, vã mồ hôi và không muốn uống gì. Nước tiểu thường đổi thế nào?', 'Binh has a high fever, sweats and does not want to drink. How does the urine usually change?'),
      why: q('Cơ thể mất nước mà không được bù nên phải giữ nước lại. Người sốt mà tiểu ít hẳn thì báo ngay người lớn.', 'Water is lost and not replaced, so the body holds on to it. If someone with a fever passes much less urine, tell an adult at once.') },
    { id: 'b2', name: q('Viên vitamin B2', 'A vitamin B2 tablet'), result: 'tint', order: ['tint', 'less', 'more'], look: '#facc15', tag: q('Vàng tươi', 'Bright yellow'),
      say: q('Cô Hoa uống viên vitamin B2 liều cao, còn ăn uống vẫn như mọi ngày. Nước tiểu có thể đổi thế nào?', 'Ms Hoa takes a high-dose vitamin B2 tablet and eats and drinks as usual. How may her urine change?'),
      why: q('Vitamin B2 thừa ra theo nước tiểu và làm màu vàng tươi hẳn lên. Chuyện này vô hại.', 'Extra vitamin B2 leaves in the urine and turns it bright yellow. This is harmless.') },
    { id: 'cold', name: q('Sáng rét đậm', 'A freezing morning'), result: 'more', order: ['less', 'more', 'tint'], look: '#fef9c3', tag: q('Nhiều, nhạt', 'More, paler'),
      say: q('Sáng rét đậm, Mị mặc chưa đủ ấm. Uống nước như mọi ngày, nước tiểu của Mị thường thế nào?', 'On a freezing morning Mi is not dressed warmly enough. She drinks as usual. How is her urine likely to be?'),
      why: q('Gặp lạnh, mạch máu dưới da co lại, máu dồn vào trong. Máu qua thận nhiều hơn nên nước tiểu cũng nhiều hơn.', 'In the cold, vessels under the skin narrow and blood moves inwards. More blood passes the kidneys, so more urine is made.') },
    { id: 'runs', name: q('Bị tiêu chảy', 'Diarrhoea'), result: 'less', order: ['tint', 'less', 'more'], look: '#e0a100', tag: q('Ít, sẫm', 'Less, darker'),
      say: q('Em Bin bị tiêu chảy từ sáng và uống chẳng được bao nhiêu. Nước tiểu của em thường đổi thế nào?', 'Little Bin has had diarrhoea since morning and drinks very little. How does his urine usually change?'),
      why: q('Nước đã mất qua đường ruột. Bị tiêu chảy mà tiểu ít hẳn là dấu hiệu mất nước, phải báo ngay người lớn.', 'Water has been lost through the gut. Passing much less urine with diarrhoea is a sign of dehydration: tell an adult at once.') },
    { id: 'beet', name: q('Đĩa củ dền đỏ', 'A plate of beetroot'), result: 'tint', order: ['more', 'less', 'tint'], look: '#f9a8d4', tag: q('Hồng', 'Pink'),
      say: q('An ăn cả đĩa củ dền đỏ, uống nước như mọi ngày. Nếu nước tiểu đổi khác thì khác kiểu nào?', 'An eats a whole plate of beetroot and drinks as usual. If the urine changes, in what way?'),
      why: q('Màu củ dền có thể làm nước tiểu hồng lên. Máu cũng làm nước tiểu hồng, nên con đừng tự đoán mà báo người lớn.', 'Beetroot can turn urine pink. Blood can do that too, so do not guess: tell an adult.') }
  ];

  /* ---------- pictures ---------- */
  var DOT = { water: WATER, urea: UREA, salt: URINE_DARK, creatinine: UREA, sodium: URINE_DARK, vitc: '#ea580c' };
  function grain(id, x, y) {
    if (id === 'rbc') return '<circle class="grain" cx="' + x + '" cy="' + y + '" r="14" fill="' + BLOOD + '" stroke="#7f1d1d" stroke-width="2"/><circle cx="' + x + '" cy="' + y + '" r="5" fill="#fca5a5"/>';
    if (id === 'wbc') return '<circle class="grain" cx="' + x + '" cy="' + y + '" r="17" fill="#f5f3ff" stroke="#6d28d9" stroke-width="2"/><circle cx="' + (x - 5) + '" cy="' + (y - 3) + '" r="6" fill="#8b5cf6"/><circle cx="' + (x + 5) + '" cy="' + (y + 4) + '" r="6" fill="#8b5cf6"/>';
    if (id === 'platelet') return '<ellipse class="grain" cx="' + x + '" cy="' + y + '" rx="11" ry="7" fill="#fde68a" stroke="#a16207" stroke-width="2"/>';
    if (id === 'albumin') return '<rect class="grain" x="' + (x - 11) + '" y="' + (y - 9) + '" width="22" height="18" rx="6" fill="' + PROT + '" stroke="#134e4a" stroke-width="2"/>';
    if (id === 'antibody') return '<path class="grain" d="M' + x + ',' + (y + 11) + ' V' + y + ' L' + (x - 9) + ',' + (y - 10) + ' M' + x + ',' + y + ' L' + (x + 9) + ',' + (y - 10) + '" fill="none" stroke="' + PROT + '" stroke-width="5" stroke-linecap="round"/>';
    return '<circle class="grain" cx="' + x + '" cy="' + y + '" r="6" fill="' + DOT[id] + '" stroke="#ffffff" stroke-width="1"/>';
  }
  function back(h) { return '<rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>'; }

  /* ten small grains or five large ones; "some passes" = two of ten (about 19% of the plasma is filtered) */
  function drawSift(c, open) {
    var small = !!DOT[c.id], s = back(282) + T(200, 26, 'Máu ở cầu thận', 'Blood in the glomerulus', 23, KIDNEY), x, i, n = small ? 10 : 5;
    s += '<path d="M36,146 L364,146 C360,206 300,232 200,232 C100,232 40,206 36,146 Z" fill="#fef9c3" stroke="' + TUBE_EDGE + '" stroke-width="3"/>' +
      '<rect x="16" y="60" width="368" height="74" rx="14" fill="#fee2e2" stroke="' + KIDNEY + '" stroke-width="2.5"/>';
    for (x = 40; x <= 340; x += 27) s += '<rect class="filter-wall" x="' + x + '" y="133" width="19" height="12" rx="2" fill="#64748b"/>';
    for (i = 0; i < n; i++) {
      if (open && c.result === 'part' && i >= 8) s += grain(c.id, i === 8 ? 90 : 310, 172);
      else s += small ? grain(c.id, 50 + (i % 5) * 75 + (i > 4 ? 18 : 0), i > 4 ? 112 : 82) : grain(c.id, 50 + i * 75, i % 2 ? 108 : 84);
    }
    s += open ? T(200, 190, 'Dịch lọc', 'Filtrate', 23, TUBE_TEXT) : T(200, 204, '?', '?', 40, TUBE_TEXT);
    return s;
  }

  /* One filtering unit, simplified: vessel on top, glomerulus on the left, tubule, collecting beaker.
   * o: { id, where: null | 'back' | 'out' | 'never' }. No id: the plain picture of the lesson (water and useful substances go back). */
  function tubule(o) {
    var w = o.where, s = '', i, at;
    s += '<path class="vessel" d="M24,62 H376" fill="none" stroke="' + BLOOD + '" stroke-width="26" stroke-linecap="round"/><path d="M24,62 H376" fill="none" stroke="#fee2e2" stroke-width="20" stroke-linecap="round"/>';
    s += '<path class="tubule" d="M64,146 H318 V206" fill="none" stroke="' + TUBE_EDGE + '" stroke-width="28" stroke-linejoin="round"/><path d="M64,146 H318 V208" fill="none" stroke="#fef9c3" stroke-width="22" stroke-linejoin="round"/>';
    s += '<circle cx="64" cy="140" r="38" fill="#fef9c3" stroke="' + TUBE_EDGE + '" stroke-width="3"/>' +
      ln('M52,74 V112 C30,120 34,160 56,156 C72,152 50,130 66,124 C84,120 94,150 76,158 M76,74 V112', BLOOD, 6);
    s += '<path d="M282,212 L288,268 Q289,274 296,274 L340,274 Q347,274 348,268 L354,212 Z" fill="#ffffff" stroke="#64748b" stroke-width="3"/><path d="M285,238 L288,268 Q289,272 296,272 L340,272 Q347,272 348,268 L351,238 Z" fill="#fde68a"/>';
    s += T(200, 21, 'Máu', 'Blood', 23, KIDNEY) + T(186, 190, 'Ống thận', 'Tubule', 23, TUBE_TEXT) + T(268, 250, 'Nước tiểu', 'Urine', 23, URINE_DARK, 'end');
    if (w === 'back') s += [150, 210, 270].map(function (x) { return arrow(x, 130, x, 84, '#1d4ed8', 6).replace('<path', '<path class="return"'); }).join('');
    if (!o.id) return s;
    if (!w) return s + T(200, 118, '?', '?', 40, '#475569');
    at = w === 'back' ? [[130, 62], [170, 62], [190, 62], [230, 62], [250, 62], [290, 62], [330, 62], [350, 62], [230, 146], [318, 256]]
      : w === 'out' ? [[150, 62], [230, 62], [310, 62], [130, 146], [180, 146], [230, 146], [280, 146], [318, 180], [302, 252], [318, 262], [334, 252], [306, 264], [330, 264]]
        : [[120, 62], [170, 62], [220, 62], [270, 62], [320, 62]];
    for (i = 0; i < at.length; i++) s += grain(o.id, at[i][0], at[i][1]);
    return s;
  }
  function drawTube(c, open) { return back(290) + tubule({ id: c.id, where: open ? c.result : null }); }

  var TAG = { kidney: q('Thận', 'Kidneys'), ureter: q('Ống dẫn', 'Ureters'), bladder: q('Bóng đái', 'Bladder'), urethra: q('Ống đái', 'Urethra') };
  var TAG_AT = { kidney: ['M235,80 L262,62', 58], ureter: ['M184,150 L262,138', 132], bladder: ['M186,234 L262,212', 206], urethra: ['M157,286 L262,286', 280] };
  function drawPart(c, open) {
    var r = c.result, s = back(318) + system({ active: open ? r : null, labels: false });
    return s + (open ? ln(TAG_AT[r][0], '#0284c7', 2.5) + T(268, TAG_AT[r][1], TAG[r].vi, TAG[r].en, 23, '#0369a1', 'start') : T(310, 170, '?', '?', 46, '#64748b'));
  }

  function cup(x, h, fill, cls) {
    return '<path d="M' + (x - 58) + ',36 L' + (x - 48) + ',178 Q' + (x - 47) + ',186 ' + (x - 38) + ',186 H' + (x + 38) + ' Q' + (x + 47) + ',186 ' + (x + 48) + ',178 L' + (x + 58) + ',36" fill="#ffffff" stroke="#64748b" stroke-width="3"/>' +
      (h ? '<path class="' + cls + '" data-h="' + h + '" d="M' + (x - 46 - h * 0.07).toFixed(1) + ',' + (183 - h) + ' L' + (x - 45) + ',176 Q' + (x - 44) + ',183 ' + (x - 38) + ',183 H' + (x + 38) + ' Q' + (x + 44) + ',183 ' + (x + 45) + ',176 L' + (x + 46 + h * 0.07).toFixed(1) + ',' + (183 - h) + ' Z" fill="' + fill + '" stroke="' + TUBE_EDGE + '" stroke-width="1.5"/>' : '');
  }
  var LEVEL = { more: 120, less: 34, tint: 76 };
  function drawUrine(c, open) {
    return back(250) + cup(106, LEVEL.tint, '#fde68a', 'usual') + T(106, 216, 'Lúc thường', 'As usual', 23, INK) + cup(294, open ? LEVEL[c.result] : 0, c.look, 'now') +
      (open ? T(294, 216, c.tag.vi, c.tag.en, 23, '#1d4ed8') : T(294, 128, '?', '?', 46, '#64748b'));
  }

  model.draw = { kidney: kidney, system: system, filterSvg: filterSvg, waterSvg: waterSvg, tubule: tubule, cup: cup };

  var GAMES = {
    sift: { task: 'predict', list: SIFT, draw: drawSift, height: 282, labels: SIFT_L, tab: q('1. Qua màng lọc', '1. At the filter'),
      note: q('Cầu thận là một búi mạch máu nhỏ trong thận. Thành mạch ở đây là màng lọc có lỗ rất bé.', 'A glomerulus is a small knot of blood vessels in the kidney. Its walls are a filter with tiny holes.'),
      alt: q('Máu chảy trên một màng lọc, bên dưới là túi hứng dịch lọc; đoán xong mới thấy hạt nào lọt qua', 'Blood above a filter with a sac below; which grains pass shows only after the guess') },
    tube: { task: 'filter', list: TUBE, draw: drawTube, height: 290, labels: TUBE_L, tab: q('2. Trong ống thận', '2. In the tubule'),
      note: q('Dịch lọc chảy dọc ống thận. Mạch máu nằm sát ống, nhận lại những chất cơ thể còn cần.', 'Filtrate flows along the tubule. Blood vessels lie against it and receive what the body still needs.'),
      alt: q('Một bộ lọc của thận vẽ đơn giản: mạch máu, cầu thận, ống thận, cốc nước tiểu; đoán xong mới thấy chất ấy ở đâu', 'One filtering unit, simplified: vessel, glomerulus, tubule, urine beaker; where the substance goes shows only after the guess') },
    part: { task: 'pathway', list: PART, draw: drawPart, height: 318, labels: PART_L, tab: q('3. Bộ phận nào?', '3. Which part?'),
      note: q('Hình vẽ hệ bài tiết nước tiểu nhìn từ phía trước. Đoán xong, bộ phận ấy được tô viền xanh.', 'The urinary system from the front. After your guess, that part gets a blue outline.'),
      alt: q('Hệ bài tiết nước tiểu nhìn từ phía trước; đoán xong mới hiện tên bộ phận', 'The urinary system from the front; the name of the part shows only after the guess') },
    urine: { task: 'water', list: URINE_G, draw: drawUrine, height: 250, labels: URINE_L, tab: q('4. Nước tiểu đổi ra sao?', '4. How does urine change?'),
      note: q('Cốc bên trái là nước tiểu lúc bình thường. Lượng và màu chỉ vẽ minh hoạ.', 'The cup on the left is urine on a usual day. Amounts and colours are only illustrations.'),
      alt: q('Hai chiếc cốc: một cốc nước tiểu lúc thường, một cốc chỉ hiện nước tiểu sau khi đoán', 'Two cups: urine on a usual day, and a cup that is filled only after the guess') }
  };

  function kidneyLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg;
    KL.ui.addStyle('b8-excretion', '.ex8-lab .kl-svg{max-width:440px;display:block;margin:.6rem auto}.ex8-lab .wk-seg{flex-wrap:wrap}.ex8-lab .wk-seg button{min-height:46px;min-width:48px}.ex8-lab .wk-group{margin-top:.6rem}');
    var wrap = h('div.ex8-lab'), redraw = [], mode = 'sift';
    host.appendChild(wrap);

    /* Buttons are built once; redraw only changes their state and words, so a keyboard user keeps the focus. */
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

    wrap.appendChild(seg('mode', q('Chọn phần', 'Choose a part'), Object.keys(GAMES), function (v) { return { pressed: mode === v, label: GAMES[v].tab }; }, function (v) { mode = v; }));

    Object.keys(GAMES).forEach(function (key) {
      var g = GAMES[key], st = { at: 0, pick: null, seen: null, note: null }, b = marks(g.list.map(function (c) { return c.id; }));
      function now() { return g.list[st.at]; }
      function full(c) { var l = g.labels[c.result]; return q(l.vi + '. ' + c.why.vi, l.en + '. ' + c.why.en); }
      var WAIT = q('Câu này đang để sau. Con đoán đúng một câu mới đã.', 'This one is waiting. Get a new one right first.');
      var pic = S.create(400, g.height, { alt: g.alt });
      pic.setAttribute('data-role', 'picture');
      var ask = h('div.wk-readout', { 'data-role': 'ask-' + key }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg-' + key });
      var panel = h('div', { 'data-role': 'panel-' + key }, [
        seg(key + '-case', q('Chọn một câu', 'Pick a case'), g.list.map(function (_, i) { return i; }), function (i) {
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

  model.marks = marks; model.NEED = NEED; model.SIFT = SIFT; model.TUBE = TUBE; model.PART = PART; model.URINE = URINE_G;
  kidneyLab.model = model;
  KL.registerWidget('b8-excretion/kidney-lab', kidneyLab);
})(typeof window !== 'undefined' ? window : globalThis);
