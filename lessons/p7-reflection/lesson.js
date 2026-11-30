/* [Opus-B] p7-reflection - Sự phản xạ ánh sáng / Reflection of light (KHTN 7 Bài 16-17).
 * Content only (graph data lives in lessons/manifest.js). All words and figures are original.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, P = KL.svg.polar, ARC = KL.svg.arcPath;
  var INK = '#1e293b', BLUE = '#2563eb', RED = '#dc2626', GREEN = '#15803d', MUTED = '#64748b', ORANGE = '#ea580c', YELLOW = '#d97706';

  function box(x, y, w, h, fill, stroke) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>';
  }
  function marker(id, color) {
    return '<marker id="' + id + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="' + color + '"/></marker>';
  }
  function f1(n) { return (Math.round(n * 10) / 10).toString(); }
  function ln(x1, y1, x2, y2, color, w, extra) {
    return '<line x1="' + f1(x1) + '" y1="' + f1(y1) + '" x2="' + f1(x2) + '" y2="' + f1(y2) + '" stroke="' + color + '" stroke-width="' + (w || 4) + '" stroke-linecap="round"' + (extra || '') + '/>';
  }
  /** A light ray: straight line with an arrowhead in the middle showing the direction of travel. */
  function ray(x1, y1, x2, y2, color, id, w) {
    var mx = x1 + (x2 - x1) * 0.56, my = y1 + (y2 - y1) * 0.56;
    return ln(x1, y1, x2, y2, color, w) + ln(x1 + (x2 - x1) * 0.44, y1 + (y2 - y1) * 0.44, mx, my, color, w, ' marker-end="url(#' + id + ')"');
  }
  function dashed(x1, y1, x2, y2, color, w) { return ln(x1, y1, x2, y2, color, w || 2.5, ' stroke-dasharray="7 6"'); }
  function mirrorH(x0, x1, y) {
    var s = '<rect x="' + x0 + '" y="' + y + '" width="' + (x1 - x0) + '" height="8" fill="#cbd5e1"/>';
    for (var x = x0 + 6; x < x1; x += 14) s += ln(x, y + 8, x - 8, y + 20, '#94a3b8', 2.5);
    return s + ln(x0, y, x1, y, '#0f172a', 4);
  }
  function mirrorV(x, y0, y1) {
    var s = '<rect x="' + x + '" y="' + y0 + '" width="8" height="' + (y1 - y0) + '" fill="#cbd5e1"/>';
    for (var y = y0 + 6; y < y1; y += 14) s += ln(x + 8, y, x + 20, y - 8, '#94a3b8', 2.5);
    return s + ln(x, y0, x, y1, '#0f172a', 4);
  }
  function eye(x, y, flip) {
    var k = flip ? -1 : 1;
    return '<path d="M' + (x - 26 * k) + ',' + y + ' Q' + x + ',' + (y - 22) + ' ' + (x + 26 * k) + ',' + y + ' Q' + x + ',' + (y + 22) + ' ' + (x - 26 * k) + ',' + y + ' Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' +
      '<circle cx="' + (x + 8 * k) + '" cy="' + y + '" r="8" fill="#1d4ed8"/><circle cx="' + (x + 10 * k) + '" cy="' + y + '" r="3.5" fill="#0f172a"/>';
  }
  function upArrow(x, base, h, color, dash) {
    return ln(x, base, x, base - h + 14, color, 6, dash ? ' stroke-dasharray="7 6"' : '') +
      '<path d="M' + (x - 13) + ',' + (base - h + 18) + ' L' + x + ',' + (base - h) + ' L' + (x + 13) + ',' + (base - h + 18) + (dash ? '' : ' Z') + '" fill="' + (dash ? 'none' : color) + '" stroke="' + color + '" stroke-width="' + (dash ? 4 : 2) + '"' + (dash ? ' stroke-dasharray="6 5"' : '') + ' stroke-linejoin="round"/>';
  }
  function lamp(x, y) {
    return '<circle cx="' + x + '" cy="' + y + '" r="22" fill="#fde68a" stroke="' + YELLOW + '" stroke-width="3"/>' +
      [0, 45, 90, 135, 180, 225, 270, 315].map(function (a) { var p = P(x, y, 30, a), q = P(x, y, 42, a); return ln(p.x, p.y, q.x, q.y, YELLOW, 3); }).join('');
  }

  /* Hook: a mirror and a sheet of white paper under the same lamp */
  var figHook = '<svg viewBox="0 0 640 260" xmlns="http://www.w3.org/2000/svg">' +
    '<rect width="640" height="260" fill="#f8fafc"/>' + lamp(320, 46) +
    '<rect x="70" y="80" width="190" height="150" rx="10" fill="#e0f2fe" stroke="#0f172a" stroke-width="4"/>' +
    '<circle cx="165" cy="140" r="34" fill="#fcd9b6" stroke="#9a3412" stroke-width="3"/><circle cx="153" cy="134" r="4" fill="#0f172a"/><circle cx="177" cy="134" r="4" fill="#0f172a"/><path d="M151,152 Q165,162 179,152" fill="none" stroke="#9a3412" stroke-width="3"/>' +
    T(165, 252, 'Gương: thấy rõ mặt mình', 'Mirror: you see your face', { size: 15, weight: 700, fill: INK }) +
    '<rect x="380" y="80" width="190" height="150" rx="4" fill="#ffffff" stroke="#94a3b8" stroke-width="3"/>' +
    T(475, 160, '?', '?', { size: 40, weight: 800, fill: '#cbd5e1' }) +
    T(475, 252, 'Giấy trắng: không thấy mặt', 'White paper: no face', { size: 15, weight: 700, fill: INK }) +
    '</svg>';

  /* Why: how we see a non-glowing object */
  var figSee = '<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg"><defs>' + marker('rf-y', YELLOW) + marker('rf-o', ORANGE) + marker('rf-g', '#cbd5e1') + '</defs>' +
    '<rect width="640" height="300" fill="#f8fafc"/>' + lamp(80, 70) + T(80, 140, 'Nguồn sáng', 'Light source', { size: 14, weight: 700, fill: YELLOW }) +
    '<rect x="290" y="200" width="90" height="60" rx="6" fill="#86efac" stroke="#166534" stroke-width="3"/>' + T(335, 286, 'Quyển sách (không tự phát sáng)', 'A book (gives off no light of its own)', { size: 14, weight: 700, fill: '#166534' }) +
    ray(118, 92, 300, 202, YELLOW, 'rf-y') +
    ray(352, 200, 540, 120, ORANGE, 'rf-o') +
    ray(330, 200, 300, 120, '#fdba74', 'rf-o', 3) + ray(370, 200, 420, 130, '#fdba74', 'rf-o', 3) + ray(316, 204, 220, 170, '#fdba74', 'rf-o', 3) +
    eye(570, 106, true) + T(570, 150, 'Mắt', 'Eye', { size: 14, weight: 700, fill: INK }) +
    ln(530, 70, 410, 70, '#cbd5e1', 3, ' stroke-dasharray="6 6" marker-end="url(#rf-g)"') +
    ln(455, 56, 485, 84, RED, 4) + ln(485, 56, 455, 84, RED, 4) +
    T(470, 38, 'Mắt KHÔNG phát tia ra', 'The eye does NOT send rays out', { size: 14, weight: 700, fill: RED }) +
    '</svg>';

  /* Why: the law of reflection, angles from the normal */
  var I = { x: 320, y: 290 }, Lp = P(320, 290, 220, 130), Rp = P(320, 290, 220, 50);
  var figLaw = '<svg viewBox="0 0 640 350" xmlns="http://www.w3.org/2000/svg"><defs>' + marker('rf-r', RED) + marker('rf-o2', ORANGE) + '</defs>' +
    '<rect width="640" height="350" fill="#f8fafc"/>' + mirrorH(70, 570, 290) +
    dashed(320, 290, 320, 56, '#475569', 3) + T(320, 38, 'pháp tuyến', 'normal', { size: 15, weight: 800, fill: '#475569' }) +
    ray(Lp.x, Lp.y, I.x, I.y, RED, 'rf-r') + ray(I.x, I.y, Rp.x, Rp.y, ORANGE, 'rf-o2') +
    T(Lp.x - 6, Lp.y - 14, 'tia tới', 'incident ray', { size: 15, weight: 800, fill: RED }) +
    T(Rp.x + 6, Rp.y - 14, 'tia phản xạ', 'reflected ray', { size: 15, weight: 800, fill: ORANGE }) +
    '<path d="' + ARC(320, 290, 74, 90, 130) + '" fill="none" stroke="' + RED + '" stroke-width="3.5"/>' +
    '<path d="' + ARC(320, 290, 74, 50, 90) + '" fill="none" stroke="' + ORANGE + '" stroke-width="3.5"/>' +
    T(282, 196, 'i', 'i', { size: 20, weight: 800, fill: RED }) + T(360, 196, "i'", "i'", { size: 20, weight: 800, fill: ORANGE }) +
    '<path d="' + ARC(320, 290, 44, 130, 180) + '" fill="none" stroke="#94a3b8" stroke-width="3" stroke-dasharray="4 4"/>' +
    T(170, 256, 'góc với mặt gương', 'angle with the mirror', { size: 13, fill: MUTED }) +
    T(170, 218, 'KHÔNG phải góc tới', 'NOT the angle of incidence', { size: 13, weight: 800, fill: MUTED }) +
    '<circle cx="320" cy="290" r="5" fill="' + INK + '"/>' + T(340, 334, 'điểm tới', 'point of incidence', { size: 13, fill: MUTED, anchor: 'start' }) +
    T(560, 334, "i' = i", "i' = i", { size: 18, weight: 800, fill: INK, anchor: 'end' }) +
    '</svg>';

  /* Why: specular vs diffuse reflection */
  /* Computed with the same geometry as the lab (law of reflection at each local facet), not hand-drawn. */
  function panel(x0, bumpy) {
    var M = KL.widgets['p7-reflection/mirror-lab'].model, y0 = 250, inc = 30, rad = inc * Math.PI / 180;
    var pts = bumpy ? M.bumpy(x0 + 20, x0 + 310, 22, 6, y0, 5) : M.flat(x0 + 20, x0 + 310, y0);
    var d = 'M' + pts.map(function (p) { return f1(p.x) + ',' + f1(p.y); }).join(' L');
    var s = '<path d="' + d + ' L' + (x0 + 310) + ',' + (y0 + 30) + ' L' + (x0 + 20) + ',' + (y0 + 30) + ' Z" fill="' + (bumpy ? '#e7e5e4' : '#cbd5e1') + '"/>' +
      '<path d="' + d + '" fill="none" stroke="#0f172a" stroke-width="3.5" stroke-linejoin="round"/>';
    M.beam(pts, inc, [70, 110, 150, 190, 230].map(function (a) { return x0 + a; }), y0).forEach(function (r) {
      s += ray(r.p.x - Math.sin(rad) * 160, r.p.y - Math.cos(rad) * 160, r.p.x, r.p.y, '#f87171', 'rf-r3', 3);
      s += ray(r.p.x, r.p.y, r.p.x + r.out.x * 120, r.p.y + r.out.y * 120, '#fb923c', 'rf-o3', 3);
      if (bumpy) s += dashed(r.p.x, r.p.y, r.p.x + r.n.x * 40, r.p.y + r.n.y * 40, '#475569', 2.5);
    });
    return s;
  }
  var figDiffuse = '<svg viewBox="0 0 680 330" xmlns="http://www.w3.org/2000/svg"><defs>' + marker('rf-r3', '#f87171') + marker('rf-o3', '#fb923c') + '</defs>' +
    '<rect width="680" height="330" fill="#f8fafc"/>' +
    T(170, 28, 'Mặt nhẵn: phản xạ gương', 'Smooth: specular reflection', { size: 16, weight: 800, fill: INK }) +
    T(510, 28, 'Mặt gồ ghề: phản xạ khuếch tán', 'Bumpy: diffuse reflection', { size: 16, weight: 800, fill: INK }) +
    panel(10, false) + panel(350, true) +
    T(170, 312, 'tia tới song song, tia phản xạ song song', 'parallel in, parallel out', { size: 13, fill: MUTED }) +
    T(510, 312, 'mỗi chỗ một pháp tuyến: tia toả mọi hướng', 'each spot its own normal: rays scatter', { size: 13, fill: MUTED }) +
    '</svg>';

  /* Why: how a plane mirror forms an image (two rays, dashed extensions meet behind the mirror) */
  var figImage = '<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg"><defs>' + marker('rf-r4', RED) + marker('rf-o4', ORANGE) + '</defs>' +
    '<rect width="640" height="360" fill="#f8fafc"/>' + mirrorV(380, 46, 300) + T(380, 20, 'gương phẳng', 'plane mirror', { size: 14, weight: 700, fill: INK }) +
    ln(20, 290, 620, 290, '#cbd5e1', 2.5) +
    upArrow(220, 290, 100, BLUE) + T(220, 160, 'Vật', 'Object', { size: 15, weight: 800, fill: BLUE }) +
    upArrow(540, 290, 100, '#64748b', true) + T(540, 160, 'Ảnh ảo', 'Virtual image', { size: 15, weight: 800, fill: '#475569' }) +
    ray(220, 190, 380, 153.3, RED, 'rf-r4', 3.5) + ray(380, 153.3, 104, 90, ORANGE, 'rf-o4', 3.5) +
    ray(220, 190, 380, 230, RED, 'rf-r4', 3.5) + ray(380, 230, 250, 262.5, ORANGE, 'rf-o4', 3.5) +
    dashed(380, 153.3, 540, 190, '#94a3b8') + dashed(380, 230, 540, 190, '#94a3b8') +
    eye(80, 90, false) + T(80, 134, 'Mắt', 'Eye', { size: 14, weight: 700, fill: INK }) +
    ln(222, 318, 376, 318, BLUE, 3) + ln(384, 318, 538, 318, '#64748b', 3, ' stroke-dasharray="6 4"') +
    T(300, 344, 'd', 'd', { size: 17, weight: 800, fill: BLUE }) + T(460, 344, 'd', 'd', { size: 17, weight: 800, fill: '#475569' }) +
    '</svg>';

  /* Summary map */
  var figMap = '<svg viewBox="0 0 760 480" xmlns="http://www.w3.org/2000/svg"><defs>' + marker('rf-m1', RED) + marker('rf-m2', ORANGE) + '</defs>' +
    '<rect width="760" height="480" fill="#f8fafc"/>' +
    '<g stroke="#94a3b8" stroke-width="3" fill="none"><path d="M380,190 L190,140"/><path d="M380,190 L570,140"/><path d="M380,290 L190,330"/><path d="M380,290 L570,330"/></g>' +
    box(230, 186, 300, 108, '#dbeafe', BLUE) +
    T(380, 222, 'PHẢN XẠ ÁNH SÁNG', 'REFLECTION OF LIGHT', { size: 21, weight: 800, fill: '#1e3a8a' }) +
    T(380, 268, 'ánh sáng gặp mặt vật và bị hắt lại', 'light meets a surface and bounces back', { size: 13, fill: INK }) +
    box(14, 20, 350, 124, '#ffffff', MUTED) +
    T(189, 48, 'Nhìn thấy một vật', 'Seeing an object', { size: 16, weight: 800, fill: INK }) +
    lamp(52, 100) + '<rect x="150" y="96" width="44" height="30" rx="4" fill="#86efac" stroke="#166534" stroke-width="2.5"/>' +
    ray(80, 106, 150, 110, YELLOW, 'rf-m2', 3) + ray(194, 108, 280, 100, ORANGE, 'rf-m2', 3) + eye(316, 100, true) +
    box(396, 20, 350, 124, '#ffffff', MUTED) +
    T(571, 48, 'Định luật phản xạ', 'Law of reflection', { size: 16, weight: 800, fill: INK }) +
    mirrorH(470, 670, 126) + dashed(570, 126, 570, 64, '#475569') +
    ray(510, 70, 570, 126, RED, 'rf-m1', 3) + ray(570, 126, 630, 70, ORANGE, 'rf-m2', 3) +
    T(700, 90, "i' = i", "i' = i", { size: 16, weight: 800, fill: INK }) + T(440, 90, 'từ pháp tuyến', 'from the normal', { size: 12.5, fill: MUTED }) +
    box(14, 330, 350, 134, '#fef3c7', '#b45309') +
    T(189, 358, 'Nhẵn hay gồ ghề?', 'Smooth or bumpy?', { size: 16, weight: 800, fill: '#78350f' }) +
    T(189, 396, 'Nhẵn: phản xạ gương, cho ảnh', 'Smooth: specular, forms an image', { size: 13.5, fill: INK }) +
    T(189, 432, 'Gồ ghề: khuếch tán, vẫn theo định luật', 'Bumpy: diffuse, still obeys the law', { size: 13.5, fill: INK }) +
    box(396, 330, 350, 134, '#dcfce7', GREEN) +
    T(571, 358, 'Ảnh qua gương phẳng', 'Image in a plane mirror', { size: 16, weight: 800, fill: '#14532d' }) +
    T(571, 396, 'ảnh ảo, không hứng được trên màn', 'virtual, cannot be caught on a screen', { size: 13.5, fill: INK }) +
    T(571, 432, 'lớn bằng vật, cách gương bằng vật', 'same size, same distance behind', { size: 13.5, fill: INK }) +
    '</svg>';

  /* Apply: how tall must a mirror be to see yourself head to toe? */
  var figFull = '<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg"><defs>' + marker('rf-r5', RED) + marker('rf-o5', ORANGE) + '</defs>' +
    '<rect width="640" height="320" fill="#f8fafc"/>' + ln(20, 300, 620, 300, '#cbd5e1', 2.5) +
    '<circle cx="180" cy="56" r="18" fill="#fcd9b6" stroke="#9a3412" stroke-width="3"/>' + ln(180, 74, 180, 200, '#334155', 8) + ln(180, 200, 166, 298, '#334155', 7) + ln(180, 200, 194, 298, '#334155', 7) +
    mirrorV(380, 45, 175) +
    ray(180, 38, 380, 45, RED, 'rf-r5', 2.5) + ray(380, 45, 190, 52, ORANGE, 'rf-o5', 2.5) +
    ray(180, 298, 380, 175, RED, 'rf-r5', 2.5) + ray(380, 175, 190, 52, ORANGE, 'rf-o5', 2.5) +
    dashed(400, 45, 470, 45, '#475569') + dashed(400, 175, 470, 175, '#475569') + ln(460, 51, 460, 169, '#475569', 3) +
    T(470, 122, 'gương cần cao bao nhiêu?', 'how tall must it be?', { size: 14, weight: 800, fill: INK, anchor: 'start' }) +
    '</svg>';

  KL.registerLesson({
    id: 'p7-reflection',
    version: 2,
    minutes: 35,
    summary: { vi: 'Tờ giấy trắng cũng hắt lại ánh sáng, vậy sao chỉ gương mới cho con thấy mặt mình?', en: 'White paper bounces light back too, so why does only the mirror show you your face?' },

    terms: [
      { vi: 'nguồn sáng', en: 'light source' },
      { vi: 'tia sáng', en: 'light ray', note: { vi: 'mô hình: đường thẳng có mũi tên chỉ hướng truyền', en: 'a model: a straight line with an arrow for the direction' } },
      { vi: 'sự phản xạ ánh sáng', en: 'reflection of light' },
      { vi: 'tia tới, tia phản xạ', en: 'incident ray, reflected ray' },
      { vi: 'điểm tới', en: 'point of incidence' },
      { vi: 'pháp tuyến', en: 'normal', note: { vi: 'đường vuông góc với mặt gương tại điểm tới', en: 'the line at right angles to the mirror at the point of incidence' } },
      { vi: 'góc tới, góc phản xạ', en: 'angle of incidence, angle of reflection' },
      { vi: 'phản xạ gương', en: 'specular (mirror) reflection' },
      { vi: 'phản xạ khuếch tán', en: 'diffuse reflection' },
      { vi: 'gương phẳng', en: 'plane mirror' },
      { vi: 'ảnh ảo', en: 'virtual image' }
    ],

    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: { vi: 'Bài giảng Sự phản xạ ánh sáng (KHTN 7): định luật phản xạ', en: 'Vietnamese lessons on reflection of light (Science 7): the law of reflection' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('sự phản xạ ánh sáng KHTN 7 định luật phản xạ thí nghiệm') },
      { kind: 'video', lang: 'en', source: 'Khan Academy India - English', verified: '2026-11-28',
        title: { vi: 'Định luật phản xạ ánh sáng', en: 'Law of reflection' },
        url: 'https://www.youtube.com/watch?v=9rV_mijMF0Y' },
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: { vi: 'Bài giảng Ảnh của vật qua gương phẳng (KHTN 7)', en: 'Vietnamese lessons on images in a plane mirror (Science 7)' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('ảnh của vật tạo bởi gương phẳng KHTN 7') },
      { kind: 'video', lang: 'en', source: 'Khan Academy India - English', verified: '2026-11-28',
        title: { vi: 'Đặc điểm của ảnh qua gương phẳng', en: 'Characteristics of the image formed by a plane mirror' },
        url: 'https://www.youtube.com/watch?v=AdWY3rwEWjM' }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: { vi: 'Buổi sáng con soi gương và thấy rõ mặt mình. Rồi con cầm một tờ giấy trắng tinh đưa lên trước mặt, dưới cùng ngọn đèn. Tờ giấy trông sáng trắng. Vậy mà trong tờ giấy chẳng có khuôn mặt nào.', en: 'In the morning you look in the mirror and see your face clearly. Then you hold up a clean sheet of white paper under the same lamp. The paper looks bright white. Yet there is no face in the paper.' },
        figure: { svg: figHook, alt: { vi: 'Bên trái: gương cho thấy khuôn mặt. Bên phải: tờ giấy trắng sáng nhưng không có khuôn mặt nào.', en: 'Left: a mirror shows a face. Right: a bright white sheet of paper shows no face.' } },
        prompt: { vi: 'Vì sao tờ giấy không cho con thấy mặt mình?', en: 'Why does the paper not show you your face?' },
        options: [
          { text: { vi: 'Giấy không hắt ánh sáng, nó hút hết ánh sáng chiếu vào.', en: 'Paper does not bounce light back; it soaks up all the light that hits it.' } },
          { text: { vi: 'Giấy cũng hắt ánh sáng, nhưng hắt tứ tung nên hình mặt con không hiện ra.', en: 'Paper bounces light too, but all over the place, so your face does not show up.' } },
          { text: { vi: 'Gương tự phát ra ánh sáng để soi, còn giấy thì không tự phát sáng.', en: 'A mirror gives off light of its own to show you; paper gives off none.' } }
        ],
        answer: 1,
        reveal: { vi: 'Cả gương và giấy đều hắt ánh sáng. Mặt gương nhẵn nên các tia từ mặt con hắt ra vẫn giữ đúng trật tự, và mắt con dựng lại được khuôn mặt. Mặt giấy nhìn kĩ thì gồ ghề, mỗi chỗ nghiêng một kiểu, nên các tia toả đi tứ tung và "bức hình" bị xáo trộn. Đó là phản xạ khuếch tán, và từng tia vẫn tuân theo cùng một định luật.', en: 'Both the mirror and the paper bounce light back. The mirror is smooth, so the rays from your face come off in the same order and your eye can rebuild your face. Paper, seen up close, is bumpy, each spot tilted differently, so the rays fly off every which way and the "picture" is jumbled. That is diffuse reflection, and each ray still obeys the very same law.' }
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: { vi: 'Phòng thí nghiệm gương có ba phần. Mỗi tia sáng là một đường thẳng có **mũi tên chỉ hướng ánh sáng đi**. Nét đứt dọc là **pháp tuyến**: đường vuông góc với mặt gương tại chỗ tia chạm vào.', en: 'The mirror lab has three parts. Each light ray is a straight line with an **arrow showing which way the light goes**. The dashed upright line is the **normal**: the line at right angles to the mirror where the ray lands.' },
        widget: 'p7-reflection/mirror-lab',
        tasks: [
          { id: 'equal', auto: true, text: { vi: 'Phần 1: kéo đèn laze tới ít nhất ba chỗ khác nhau. So sánh góc tới và góc phản xạ mỗi lần.', en: 'Part 1: drag the laser to at least three different places. Compare the angle of incidence and the angle of reflection each time.' } },
          { id: 'graze', auto: true, text: { vi: 'Chiếu tia gần như lướt sát mặt gương. Góc tới lúc đó lớn hay nhỏ? Góc với mặt gương thì sao?', en: 'Make the ray almost skim the mirror. Is the angle of incidence large or small then? And the angle with the mirror surface?' } },
          { id: 'rough', auto: true, text: { vi: 'Phần 2: đổi sang mặt gồ ghề. Các tia phản xạ còn song song không? Tia đậm có còn góc tới bằng góc phản xạ không?', en: 'Part 2: switch to the bumpy surface. Are the reflected rays still parallel? Does the bold ray still have equal angles?' } },
          { id: 'image', auto: true, text: { vi: 'Phần 3: kéo vật lại gần rồi ra xa gương. Ảnh di chuyển thế nào? So sánh hai khoảng cách.', en: 'Part 3: drag the object closer to and further from the mirror. How does the image move? Compare the two distances.' } },
          { id: 'screen', auto: true, text: { vi: 'Đặt một màn chắn đúng chỗ ảnh. Màn có hứng được ảnh không?', en: 'Put a screen exactly where the image is. Does the screen catch the image?' } }
        ],
        phet: {
          sim: 'bending-light', locale: 'vi',
          title: { vi: 'Khúc xạ ánh sáng (chỉ xem tia phản xạ)', en: 'Bending Light (look only at the reflected ray)' },
          task: { vi: 'Mở màn đầu tiên (Intro). Bật đèn laze, lấy thước đo góc đặt ở điểm tới. Đo góc giữa tia tới và pháp tuyến, rồi góc giữa tia phản xạ (tia hắt ngược lên) và pháp tuyến. Đổi góc chiếu vài lần. Tia đi xuống phía dưới là khúc xạ, con sẽ học sau.', en: 'Open the first screen (Intro). Turn on the laser and put the protractor at the point where the ray lands. Measure the angle between the incoming ray and the normal, then between the reflected ray (the one bouncing back up) and the normal. Try several angles. The ray going down into the lower material is refraction, for later.' }
        }
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: { vi: 'Mặt Trời, bóng đèn, ngọn nến tự phát ra ánh sáng: đó là **nguồn sáng**. Ánh sáng mang năng lượng (nó sưởi ấm, chạy được pin mặt trời). Trong không khí hay nước trong, ánh sáng đi theo **đường thẳng**; vì thế vật chắn sáng mới tạo ra vùng tối (bóng) sau nó. Ta vẽ đường đi ấy bằng **tia sáng**: một đường thẳng có mũi tên.', en: 'The Sun, a light bulb and a candle give off light of their own: they are **light sources**. Light carries energy (it warms things and runs solar panels). In air or clear water light travels in **straight lines**; that is why an object that blocks light casts a shadow behind it. We draw that path as a **light ray**: a straight line with an arrow.' } },
          { type: 'chain', title: { vi: 'Vì sao con nhìn thấy quyển sách?', en: 'Why can you see a book?' }, items: [
            { vi: 'Quyển sách không tự phát sáng. Ánh sáng từ đèn chiếu tới nó.', en: 'A book gives off no light of its own. Light from the lamp falls on it.' },
            { vi: 'Mặt sách hắt ánh sáng đó ra nhiều hướng. Một phần đi thẳng vào mắt con.', en: 'The book bounces that light off in many directions. Some of it goes straight into your eye.' },
            { vi: 'Mắt nhận ánh sáng đó và não "vẽ" ra quyển sách. Vậy ta **nhìn thấy một vật khi có ánh sáng từ vật đó truyền vào mắt**.', en: 'Your eye receives that light and your brain "draws" the book. So we **see an object when light from it enters our eyes**.' },
            { vi: 'Bằng chứng: trong phòng tối om, mở to mắt cỡ nào con cũng không thấy sách. Mắt chỉ nhận ánh sáng, không phát ra thứ gì để "chạm" vào vật.', en: 'Evidence: in a pitch-dark room you cannot see the book however wide you open your eyes. The eye only receives light; it sends nothing out to "touch" objects.' }
          ] },
          { type: 'figure', svg: figSee,
            alt: { vi: 'Ánh sáng từ đèn chiếu tới quyển sách, sách hắt ánh sáng ra nhiều hướng, một tia vào mắt. Mũi tên từ mắt ra bị gạch chéo.', en: 'Light from a lamp falls on a book, the book bounces light many ways, one ray enters the eye. An arrow going out of the eye is crossed out.' },
            caption: { vi: 'Mũi tên luôn đi TỪ vật TỚI mắt.', en: 'The arrow always goes FROM the object TO the eye.' } },
          { type: 'callout', kind: 'myth', text: { vi: '**"Mắt phát ra tia nhìn tới vật."** Nhiều người xưa đã nghĩ vậy, và trẻ em hay vẽ mũi tên từ mắt ra. Nếu đúng thế thì trong phòng tối ta vẫn phải thấy mọi thứ. Khi vẽ đường đi của ánh sáng, mũi tên luôn chỉ từ nguồn sáng tới vật rồi từ vật vào mắt.', en: '**"The eye sends out rays to things."** Many people long ago believed this, and children often draw arrows coming out of the eye. If it were true, we would see everything in a dark room. When drawing the path of light, the arrow always points from the source to the object and from the object into the eye.' } },
          { type: 'callout', kind: 'model', text: { vi: '**Tia sáng** là một mô hình. Ánh sáng thật đi thành chùm có bề rộng, không phải một sợi chỉ mảnh. Tia sáng chỉ vẽ *hướng đi* của ánh sáng, giúp ta suy luận bằng hình học. Đèn laze cho một chùm rất hẹp nên trông gần giống một tia. Ánh sáng đi thẳng trong môi trường đồng đều; bài này coi không khí quanh gương là đồng đều.', en: 'A **light ray** is a model. Real light travels as a beam with some width, not a thin thread. A ray only shows the *direction* light travels, so we can reason with geometry. A laser makes a very narrow beam, so it looks almost like a ray. Light travels straight through a uniform medium; here the air around the mirror is taken as uniform.' } },
          { type: 'figure', svg: figLaw,
            alt: { vi: 'Tia tới màu đỏ chạm gương ở điểm tới, pháp tuyến nét đứt vuông góc với gương, tia phản xạ màu cam. Góc i và góc i phẩy đo từ pháp tuyến và bằng nhau. Góc với mặt gương vẽ nét xám, ghi chú không phải góc tới.', en: 'A red incident ray meets the mirror at the point of incidence, a dashed normal stands at right angles to the mirror, an orange reflected ray leaves. Angles i and i prime are measured from the normal and are equal. The angle with the mirror surface is grey and labelled as not the angle of incidence.' } },
          { type: 'chain', title: { vi: 'Định luật phản xạ ánh sáng', en: 'The law of reflection' }, items: [
            { vi: 'Chỗ tia sáng chạm gương là **điểm tới**. Tại đó dựng **pháp tuyến**: đường vuông góc với mặt gương. Pháp tuyến là "thước chuẩn" để đo góc.', en: 'Where the ray meets the mirror is the **point of incidence**. There we draw the **normal**: the line at right angles to the mirror. The normal is the "ruler" for measuring angles.' },
            { vi: '**Góc tới** i là góc giữa tia tới và pháp tuyến. **Góc phản xạ** i\' là góc giữa tia phản xạ và pháp tuyến. Cả hai đo từ pháp tuyến, không đo từ mặt gương.', en: 'The **angle of incidence** i is between the incident ray and the normal. The **angle of reflection** i\' is between the reflected ray and the normal. Both are measured from the normal, not from the mirror.' },
            { vi: 'Trong thí nghiệm, dù con kéo đèn tới đâu, hai góc luôn bằng nhau. Chiếu thẳng vuông góc (góc tới 0°) thì tia hắt ngược lại đúng đường cũ.', en: 'In the lab, wherever you dragged the laser, the two angles were always equal. Shine straight in (incidence 0°) and the ray bounces straight back along its path.' },
            { vi: 'Tia tới, pháp tuyến và tia phản xạ luôn nằm trên cùng một mặt phẳng, giống như cùng nằm trên một tờ giấy phẳng. Tia phản xạ không bao giờ "lệch ra khỏi trang giấy".', en: 'The incident ray, the normal and the reflected ray always lie in one flat plane, as if drawn on the same flat sheet of paper. The reflected ray never "leaves the page".' },
            { vi: 'Gộp lại thành **định luật phản xạ ánh sáng**: tia phản xạ nằm trong mặt phẳng chứa tia tới và pháp tuyến tại điểm tới; **góc phản xạ bằng góc tới**.', en: 'Together this is the **law of reflection**: the reflected ray lies in the plane containing the incident ray and the normal at the point of incidence; **the angle of reflection equals the angle of incidence**.' }
          ] },
          { type: 'callout', kind: 'myth', text: { vi: '**"Góc tới là góc giữa tia sáng và mặt gương."** Sai, và đây là lỗi hay gặp nhất. Khi tia lướt sát mặt gương, góc với mặt gương rất nhỏ nhưng góc tới lại rất lớn, gần 90°. Hai góc này cộng lại luôn bằng 90°, vì pháp tuyến vuông góc với gương.', en: '**"The angle of incidence is between the ray and the mirror."** Wrong, and the most common slip. When a ray skims the mirror, the angle with the mirror is tiny but the angle of incidence is large, close to 90°. These two angles always add up to 90°, because the normal is at right angles to the mirror.' } },
          { type: 'check', question: { id: 'c-angle', type: 'mcq',
            prompt: { vi: 'Một tia sáng chiếu tới gương phẳng, hợp với MẶT GƯƠNG một góc 30°. Góc phản xạ bằng bao nhiêu?', en: 'A ray hits a plane mirror making 30° with the MIRROR SURFACE. What is the angle of reflection?' },
            options: [
              { text: { vi: '60°', en: '60°' }, correct: true, feedback: { vi: 'Góc tới đo từ pháp tuyến: 90° − 30° = 60°. Góc phản xạ bằng góc tới nên cũng là 60°.', en: 'The angle of incidence is measured from the normal: 90° − 30° = 60°. The angle of reflection equals it, so 60° too.' } },
              { text: { vi: '30°', en: '30°' }, feedback: { vi: '30° là góc với mặt gương, không phải góc tới. Phải đo từ pháp tuyến (nét đứt vuông góc với gương).', en: '30° is the angle with the mirror, not the angle of incidence. Measure from the normal (the dashed line at right angles to the mirror).' } },
              { text: { vi: '120°', en: '120°' }, feedback: { vi: 'Góc tới và góc phản xạ đều nhỏ hơn 90°, vì cả hai nằm giữa pháp tuyến và mặt gương. 120° là góc giữa hai tia, vì 60° + 60° = 120°.', en: 'The angles of incidence and reflection are both under 90°, since each lies between the normal and the mirror. 120° is the angle between the two rays: 60° + 60° = 120°.' } }
            ],
            explain: { vi: 'Luôn tìm pháp tuyến trước, rồi mới đo góc. Góc với mặt gương và góc tới cộng lại bằng 90°.', en: 'Always find the normal first, then measure. The angle with the mirror and the angle of incidence add up to 90°.' } } },
          { type: 'figure', svg: figDiffuse,
            alt: { vi: 'Trái: mặt nhẵn, các tia tới song song hắt ra vẫn song song. Phải: mặt gồ ghề, mỗi chỗ có pháp tuyến riêng, các tia hắt ra toả nhiều hướng.', en: 'Left: a smooth surface, parallel rays come off still parallel. Right: a bumpy surface, each spot has its own normal and the rays scatter.' },
            caption: { vi: 'Giấy, vải, tường, da người đều gồ ghề nếu phóng to: chúng phản xạ khuếch tán.', en: 'Paper, cloth, walls and skin are all bumpy when magnified: they reflect diffusely.' } },
          { type: 'callout', kind: 'myth', text: { vi: '**"Phản xạ khuếch tán không theo định luật phản xạ."** Sai. Ở phần 2 của thí nghiệm, tia đậm trên mặt gồ ghề vẫn có góc tới bằng góc phản xạ, đo từ pháp tuyến *ở đúng chỗ nó chạm*. Giống mặt bàn phóng to trong bài ma sát, mặt giấy được mô hình hoá như vô số mặt phẳng nhỏ nghiêng đủ kiểu, nên pháp tuyến mỗi chỗ một hướng và các tia toả ra. Nhờ thế ta thấy tờ giấy từ mọi chỗ ngồi.', en: '**"Diffuse reflection does not obey the law."** Wrong. In part 2 of the lab, the bold ray on the bumpy surface still had equal angles, measured from the normal *right where it landed*. Like the magnified table top in the friction lesson, paper is modelled as countless tiny flat faces tilted every way, so the normals point every way and the rays spread out. That is why you can see the paper from any seat.' } },
          { type: 'chain', title: { vi: 'Vì sao thấy ảnh "ở sau gương"?', en: 'Why does the image seem to be "behind the mirror"?' }, items: [
            { vi: 'Từ đầu mũi tên (vật), ánh sáng toả ra nhiều hướng. Các tia tới gương bị hắt lại, mỗi tia theo đúng định luật phản xạ.', en: 'Light spreads out in many directions from the tip of the arrow (the object). The rays that reach the mirror bounce off, each one obeying the law of reflection.' },
            { vi: 'Mắt và não luôn "tin" rằng ánh sáng đi thẳng. Nên mắt lần ngược các tia vào mắt theo đường thẳng, ra phía sau gương.', en: 'The eye and brain always "assume" light travels straight. So they trace the rays entering the eye backwards in straight lines, to behind the mirror.' },
            { vi: 'Kéo dài ngược các tia phản xạ (nét đứt), chúng gặp nhau tại đúng một điểm sau gương. Mắt thấy đầu mũi tên ở điểm đó: đó là **ảnh**.', en: 'Extend the reflected rays backwards (dashed) and they meet at exactly one point behind the mirror. The eye sees the arrow tip there: that is the **image**.' },
            { vi: 'Thật ra không tia sáng nào đi tới chỗ đó (mặt sau gương có lớp tráng kim loại và sơn, ánh sáng không đi qua được). Chỉ các đường kéo dài gặp nhau ở đó nên đặt màn chắn vào cũng không hứng được gì: ảnh qua gương phẳng là **ảnh ảo**.', en: 'In fact no light reaches that spot (behind the glass is an opaque coating). Only the extended lines meet there, so a screen placed there catches nothing: the image in a plane mirror is a **virtual image**.' },
            { vi: 'Vì góc tới bằng góc phản xạ, hình vẽ đối xứng hoàn toàn qua mặt gương. Nên ảnh **lớn bằng vật**, và **khoảng cách từ ảnh tới gương bằng khoảng cách từ vật tới gương**.', en: 'Because the angles are equal, the drawing is perfectly symmetrical about the mirror. So the image is **the same size as the object**, and **the image is as far behind the mirror as the object is in front**.' }
          ] },
          { type: 'figure', svg: figImage,
            alt: { vi: 'Vật là mũi tên xanh trước gương phẳng dựng đứng. Hai tia từ đầu mũi tên tới gương và hắt ra, một tia vào mắt. Đường kéo dài nét đứt của hai tia phản xạ gặp nhau ở đầu ảnh sau gương. Ảnh nét đứt cao bằng vật; hai khoảng cách d bằng nhau.', en: 'The object is a blue arrow in front of an upright plane mirror. Two rays from its tip reflect off the mirror, one into the eye. The dashed backward extensions of the two reflected rays meet at the tip of the image behind the mirror. The dashed image is as tall as the object; the two distances d are equal.' },
            caption: { vi: 'Nét liền là đường ánh sáng đi thật; nét đứt chỉ là đường kéo dài và ảnh ảo.', en: 'Solid lines are where light really goes; dashed lines are only extensions and the virtual image.' } },
          { type: 'check', question: { id: 'c-screen', type: 'mcq',
            prompt: { vi: 'Con đứng cách gương 1 m. Bạn con vòng ra sau gương, cầm một tấm bìa trắng đặt cách gương 1 m, đúng chỗ ảnh của con. Trên tấm bìa có gì?', en: 'You stand 1 m from a mirror. A friend goes behind the mirror and holds a white card 1 m behind it, exactly where your image is. What appears on the card?' },
            options: [
              { text: { vi: 'Không có gì: ánh sáng từ con không đi tới chỗ đó', en: 'Nothing: light from you does not reach that spot' }, correct: true, feedback: { vi: 'Ánh sáng bị gương hắt lại về phía con, không đi ra sau gương. Ảnh chỉ là chỗ các đường kéo dài gặp nhau, nên là ảnh ảo.', en: 'The mirror bounces the light back towards you; none goes behind it. The image is only where the extended lines meet, so it is virtual.' } },
              { text: { vi: 'Hình của con hiện lên mờ mờ trên tấm bìa, vì có chút ánh sáng lọt qua', en: 'A faint picture of you appears on the card, because a little light leaks through' }, feedback: { vi: 'Muốn hiện hình trên bìa thì phải có ánh sáng thật từ vật chiếu tới bìa. Thí nghiệm màn chắn cho thấy: màn đặt ở chỗ ảnh không hiện ảnh của vật.', en: 'For a picture to appear on the card, real light from the object must reach the card. The screen in the lab showed it: a screen at the image shows no image of the object.' } },
              { text: { vi: 'Hình của con hiện lên rõ nét, vì ảnh nằm đúng chỗ đó, cách gương 1 m', en: 'A sharp picture of you, because the image is right there, 1 m behind the mirror' }, feedback: { vi: 'Ảnh "nằm" đó chỉ trong mắt người nhìn vào gương. Không có tia sáng nào thật sự đi qua chỗ đó.', en: 'The image is "there" only for someone looking into the mirror. No ray of light actually passes through that spot.' } }
            ],
            explain: { vi: 'Ảnh ảo không hứng được trên màn chắn, vì ánh sáng không thật sự đi tới đó.', en: 'A virtual image cannot be caught on a screen, because light does not really get there.' } } }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: { vi: 'Sơ đồ: phản xạ ánh sáng ở giữa, nối tới bốn ô: nhìn thấy vật khi ánh sáng từ vật vào mắt; định luật phản xạ góc phản xạ bằng góc tới đo từ pháp tuyến; nhẵn thì phản xạ gương, gồ ghề thì khuếch tán nhưng vẫn theo định luật; ảnh qua gương phẳng là ảnh ảo, lớn bằng vật, cách gương bằng vật.', en: 'Diagram: reflection of light in the centre, linked to four boxes: we see an object when its light enters the eye; the law of reflection, angle of reflection equals angle of incidence, from the normal; smooth gives specular reflection, bumpy gives diffuse but still obeys the law; the image in a plane mirror is virtual, same size, same distance.' },
          caption: { vi: 'Cả bài trong một hình.', en: 'The whole lesson in one picture.' } },
        keyPoints: [
          { vi: 'Ta nhìn thấy một vật khi có ánh sáng từ vật đó truyền vào mắt; mắt không phát tia ra.', en: 'We see an object when light from it enters the eye; the eye sends no rays out.' },
          { vi: 'Định luật phản xạ: tia phản xạ nằm trong mặt phẳng chứa tia tới và pháp tuyến; góc phản xạ bằng góc tới.', en: 'Law of reflection: the reflected ray lies in the plane of the incident ray and the normal; the angle of reflection equals the angle of incidence.' },
          { vi: 'Góc tới và góc phản xạ đo từ pháp tuyến, không đo từ mặt gương.', en: 'Both angles are measured from the normal, not from the mirror surface.' },
          { vi: 'Mặt nhẵn cho phản xạ gương; mặt gồ ghề cho phản xạ khuếch tán, trong đó từng tia vẫn theo định luật.', en: 'Smooth surfaces give specular reflection; bumpy ones give diffuse reflection, where each ray still obeys the law.' },
          { vi: 'Ảnh qua gương phẳng là ảnh ảo, không hứng được trên màn, lớn bằng vật, cách gương bằng khoảng cách từ vật tới gương.', en: 'The image in a plane mirror is virtual, cannot be caught on a screen, is the same size as the object and as far behind the mirror as the object is in front.' }
        ],
        links: [
          { lesson: 'm7-angles', note: { vi: 'Định luật phản xạ được phát biểu bằng góc. Pháp tuyến vuông góc với gương nên góc tới và góc với mặt gương cộng lại 90°; con dùng cách tính góc của bài Toán để suy ra góc này từ góc kia.', en: 'The law of reflection is stated with angles. The normal is at right angles to the mirror, so the angle of incidence and the angle with the mirror add up to 90°; use the angle reasoning from the maths lesson to get one from the other.' } },
          { lesson: 'p7-friction', note: { vi: 'Giống hình mặt bàn phóng to trong bài ma sát: mặt trông nhẵn mà phóng to lên thì gồ ghề, và chính sự gồ ghề ấy làm ánh sáng bị khuếch tán.', en: 'Like the magnified table top in the friction lesson: a surface that looks smooth is bumpy up close, and that bumpiness is what makes light scatter.' } },
          { lesson: 'p7-sound', note: { vi: 'Âm cũng bị phản xạ khi gặp vật cản (tiếng vang). Khác biệt lớn: ánh sáng đi được qua chân không, âm thì không.', en: 'Sound also reflects off obstacles (echoes). The big difference: light crosses a vacuum and sound does not.' } }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-eye-arrow', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Để giải thích vì sao nhìn thấy cái cốc trên bàn, Tuấn vẽ một mũi tên từ mắt mình tới cái cốc. Hình vẽ sai ở đâu?', en: 'To explain how he sees a cup on the table, Tuan draws an arrow from his eye to the cup. What is wrong with the drawing?' },
            options: [
              { text: { vi: 'Mũi tên phải đi từ cốc vào mắt: ánh sáng hắt từ cốc đi vào mắt', en: 'The arrow should go from the cup into the eye: light bounced off the cup enters the eye' }, correct: true, feedback: { vi: 'Mũi tên chỉ hướng ánh sáng đi. Ánh sáng đi từ nguồn tới cốc, rồi từ cốc vào mắt Tuấn.', en: 'The arrow shows which way light travels. Light goes from the source to the cup, then from the cup into Tuan\'s eye.' } },
              { text: { vi: 'Không sai: mắt phải phát ra tia sáng tới cốc thì mới nhìn thấy được cốc', en: 'Nothing is wrong: the eye must send out a ray to the cup to see the cup' }, feedback: { vi: 'Nếu mắt tự chiếu tia thì trong phòng tối ta vẫn nhìn thấy cốc. Thực tế tắt đèn là không thấy gì, dù mắt vẫn mở.', en: 'If eyes shone their own rays, we would see the cup in a dark room. In reality, lights off means you see nothing, eyes open or not.' } },
              { text: { vi: 'Chỉ cần vẽ thêm mũi tên ở cả hai đầu, vì ánh sáng đi qua lại giữa mắt và cốc', en: 'It just needs arrowheads at both ends, because light goes back and forth between eye and cup' }, feedback: { vi: 'Ánh sáng không đi qua lại giữa mắt và cốc. Chỉ có một chiều đúng: từ vật vào mắt.', en: 'Light does not travel back and forth between the eye and the cup. There is only one right direction: from the object into the eye.' } }
            ],
            explain: { vi: 'Nhìn thấy = ánh sáng từ vật vào mắt. Mũi tên trên tia sáng luôn chỉ hướng ánh sáng truyền.', en: 'Seeing = light from the object entering the eye. The arrow on a ray always shows the direction light travels.' } },

          { id: 'p-surface', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Tia sáng chiếu tới gương phẳng, hợp với mặt gương một góc 25°. Góc phản xạ bằng bao nhiêu độ?', en: 'A ray hits a plane mirror making 25° with the mirror surface. How many degrees is the angle of reflection?' },
            answer: 65, tolerance: 0, unit: { vi: '°', en: '°' },
            commonErrors: [
              { value: 25, feedback: { vi: '25° là góc với mặt gương. Góc tới và góc phản xạ đo từ pháp tuyến, tức đường vuông góc với gương.', en: '25° is the angle with the mirror. Incidence and reflection are measured from the normal, the line at right angles to the mirror.' } },
              { value: 130, feedback: { vi: '130° là góc giữa tia tới và tia phản xạ (65° + 65°). Câu hỏi chỉ hỏi góc phản xạ.', en: '130° is the angle between the incident and reflected rays (65° + 65°). The question asks only for the angle of reflection.' } },
              { value: 50, feedback: { vi: '50° là hai lần góc với mặt gương. Hãy dựng pháp tuyến rồi đo góc từ pháp tuyến.', en: '50° is twice the angle with the mirror. Draw the normal and measure from it.' } }
            ],
            wrongFeedback: { vi: 'Dựng pháp tuyến trước. Pháp tuyến hợp với mặt gương 90°, vậy tia tới hợp với pháp tuyến bao nhiêu độ?', en: 'Draw the normal first. It makes 90° with the mirror, so what angle does the ray make with the normal?' },
            explain: { vi: 'Góc tới = 90° − 25° = 65°. Góc phản xạ bằng góc tới: 65°.', en: 'Angle of incidence = 90° − 25° = 65°. The angle of reflection equals it: 65°.' } },

          { id: 'p-turn', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Lúc đầu góc tới là 30°. Nếu con xoay đèn để góc tới tăng thêm 10° thì góc giữa tia tới và tia phản xạ thay đổi thế nào?', en: 'At first the angle of incidence is 30°. If you turn the lamp so the angle of incidence grows by 10°, how does the angle between the incident and reflected rays change?' },
            options: [
              { text: { vi: 'Tăng thêm 20°, từ 60° lên 80°', en: 'It grows by 20°, from 60° to 80°' }, correct: true, feedback: { vi: 'Góc giữa hai tia = góc tới + góc phản xạ = 2 lần góc tới. Góc tới tăng 10° thì góc phản xạ cũng tăng 10°, tổng tăng 20°.', en: 'The angle between the rays = incidence + reflection = twice the incidence. Incidence up 10° means reflection up 10° too, so 20° in total.' } },
              { text: { vi: 'Tăng thêm 10°', en: 'It grows by 10°' }, feedback: { vi: 'Con mới tính phần của tia tới. Tia phản xạ cũng xoay theo để góc phản xạ bằng góc tới, nên nó cũng thêm 10°.', en: 'You counted only the incident ray. The reflected ray also turns to keep the angles equal, adding another 10°.' } },
              { text: { vi: 'Không đổi, vì gương không đổi', en: 'It stays the same, because the mirror has not changed' }, feedback: { vi: 'Gương đứng yên nhưng tia tới đổi hướng. Trong thí nghiệm, kéo đèn là tia phản xạ xoay theo ngay.', en: 'The mirror stays put but the incident ray changes direction. In the lab, moving the laser turned the reflected ray straight away.' } }
            ],
            explain: { vi: 'Vì góc phản xạ luôn bằng góc tới, góc giữa hai tia bằng hai lần góc tới.', en: 'Since reflection always equals incidence, the angle between the two rays is twice the angle of incidence.' } },

          { id: 'p-straight', type: 'mcq', kind: 'predict',
            prompt: { vi: 'Chiếu đèn laze thẳng góc vào gương (dọc theo pháp tuyến). Tia phản xạ đi đâu?', en: 'Shine a laser straight at a mirror (along the normal). Where does the reflected ray go?' },
            options: [
              { text: { vi: 'Hắt ngược lại đúng đường cũ, về phía đèn', en: 'Straight back along the same path, towards the laser' }, correct: true, feedback: { vi: 'Góc tới bằng 0° nên góc phản xạ cũng bằng 0°: tia phản xạ nằm ngay trên pháp tuyến, đi ngược lại.', en: 'The angle of incidence is 0°, so the angle of reflection is 0° too: the reflected ray lies on the normal, going back.' } },
              { text: { vi: 'Đi lướt dọc theo mặt gương, vì tia chiếu thẳng không có hướng nào để lệch', en: 'Along the mirror surface, because a straight-on ray has no direction to tilt to' }, feedback: { vi: 'Lướt dọc mặt gương nghĩa là góc phản xạ 90°, trong khi góc tới là 0°. Hai góc phải bằng nhau.', en: 'Skimming along the mirror would mean a 90° angle of reflection, while the incidence is 0°. The angles must be equal.' } },
              { text: { vi: 'Xuyên qua gương sang phía sau, vì tia chiếu thẳng góc thì không bị chặn', en: 'Straight through to the back of the mirror, because a straight-on ray is not blocked' }, feedback: { vi: 'Lớp tráng kim loại ở mặt sau gương chắn sáng; ánh sáng bị hắt lại chứ không đi xuyên qua.', en: 'The coating on the back blocks light; the light bounces back rather than passing through.' } }
            ],
            explain: { vi: 'Định luật vẫn đúng cả khi góc tới bằng 0°: tia phản xạ trùng với tia tới nhưng đi ngược chiều.', en: 'The law still holds at 0°: the reflected ray lies along the incident ray but travels the other way.' } },

          { id: 'p-diffuse-law', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Lan nói: "Tờ giấy hắt ánh sáng đi lung tung vì ở đó ánh sáng không tuân theo định luật phản xạ." Câu này sai ở đâu?', en: 'Lan says: "Paper scatters light every which way because there light does not obey the law of reflection." What is wrong?' },
            options: [
              { text: { vi: 'Mỗi tia vẫn theo định luật; pháp tuyến mỗi chỗ gồ ghề một hướng', en: 'Each ray still obeys the law; the normal points a different way at each bump' }, correct: true, feedback: { vi: 'Ở phần 2 của thí nghiệm, tia đậm trên mặt gồ ghề vẫn có góc tới bằng góc phản xạ, đo từ pháp tuyến tại chỗ nó chạm.', en: 'In part 2 of the lab, the bold ray on the bumpy surface still had equal angles, measured from the normal where it landed.' } },
              { text: { vi: 'Không sai: định luật chỉ áp dụng cho mặt gương nhẵn, mặt giấy thì không theo', en: 'Nothing is wrong: the law only applies to smooth mirrors, paper does not follow it' }, feedback: { vi: 'Định luật đúng với mọi chỗ ánh sáng bị hắt lại. Nếu giấy "phá luật" thì phóng to lên ta sẽ thấy tia hắt ra bất kì, nhưng thực tế mỗi mặt nhỏ vẫn hắt đúng luật.', en: 'The law holds wherever light bounces. If paper "broke the rule" we would see random rays even up close, but each tiny face still reflects by the law.' } },
              { text: { vi: 'Sai vì giấy không hề hắt ánh sáng, mà chỉ hút ánh sáng vào trong giấy', en: 'Wrong because paper does not bounce light at all, it only soaks light into itself' }, feedback: { vi: 'Giấy trắng hắt rất nhiều ánh sáng, nên mới trông sáng trắng và đọc được chữ trên đó từ mọi phía.', en: 'White paper bounces back lots of light; that is why it looks bright and you can read it from any side.' } }
            ],
            explain: { vi: 'Phản xạ gương và phản xạ khuếch tán theo cùng một định luật. Khác nhau chỉ ở bề mặt: nhẵn hay gồ ghề.', en: 'Specular and diffuse reflection obey the same law. The only difference is the surface: smooth or bumpy.' } },

          { id: 'p-mirror-point', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Cách dựng ảnh nhanh: ảnh S\' là điểm đối xứng của S qua gương, nên đường nối SS\' vuông góc với gương và gương cắt đoạn SS\' ở chính giữa. Một bóng đèn nhỏ S đặt trước gương phẳng, cách gương 4 ô vuông (1 ô = 10 cm). Khoảng cách từ S tới ảnh S\' là bao nhiêu ô?', en: 'A quick way to find an image: the image S\' is the mirror-symmetric point of S, so the line SS\' is at right angles to the mirror and the mirror cuts SS\' exactly in the middle. A small lamp S stands in front of a plane mirror, 4 grid squares away (1 square = 10 cm). How many squares is it from S to its image S\'?' },
            answer: 8, tolerance: 0, unit: { vi: 'ô', en: 'squares' },
            commonErrors: [
              { value: 4, feedback: { vi: '4 ô chỉ là khoảng cách từ S tới gương. Ảnh nằm sau gương, cũng cách gương 4 ô, nên phải cộng cả hai đoạn.', en: '4 squares is only the distance from S to the mirror. The image is behind the mirror, also 4 squares from it, so add both stretches.' } },
              { value: 0, feedback: { vi: 'Ảnh không nằm ngay trên gương. Ảnh ảo nằm sau gương, cách gương đúng bằng khoảng cách từ vật tới gương.', en: 'The image is not on the mirror itself. The virtual image sits behind it, as far behind as the object is in front.' } },
              { value: 16, feedback: { vi: '16 là nhân đôi một lần quá nhiều. Mỗi bên gương có 4 ô, cộng lại là 8.', en: '16 doubles one time too many. Each side of the mirror has 4 squares; together that is 8.' } }
            ],
            wrongFeedback: { vi: 'S cách gương 4 ô; ảnh S\' đối xứng nên nằm sau gương cũng 4 ô. Cộng hai đoạn lại.', en: 'S is 4 squares from the mirror; S\' is symmetric so it lies 4 squares behind it. Add the two stretches.' },
            explain: { vi: 'S\' nằm sau gương, cách gương 4 ô, nên SS\' = 4 + 4 = 8 ô (80 cm). Để vẽ: từ S hạ đường vuông góc xuống gương, kéo dài một đoạn bằng đúng như thế ra phía sau gương, đó là S\'. Từ S\' nối tới mắt: chỗ cắt gương là điểm tới của tia phản xạ.', en: 'S\' is behind the mirror, 4 squares from it, so SS\' = 4 + 4 = 8 squares (80 cm). To draw it: drop a perpendicular from S to the mirror and extend it by the same length behind the mirror; that is S\'. Join S\' to the eye: where that line crosses the mirror is the point where the reflected ray leaves.' } },

          { id: 'p-image-facts', type: 'classify', kind: 'explain',
            prompt: { vi: 'Mỗi câu sau về ảnh của một vật qua gương phẳng là đúng hay sai?', en: 'Is each statement about the image of an object in a plane mirror true or false?' },
            buckets: [ { id: 'yes', label: { vi: 'Đúng', en: 'True' } }, { id: 'no', label: { vi: 'Sai', en: 'False' } } ],
            items: [
              { text: { vi: 'Ảnh là ảnh ảo', en: 'The image is virtual' }, bucket: 'yes', feedback: { vi: 'Chỉ các đường kéo dài gặp nhau ở chỗ ảnh, ánh sáng không thật sự tới đó.', en: 'Only the extended lines meet at the image; light does not really get there.' } },
              { text: { vi: 'Ảnh hứng được trên màn chắn đặt sau gương', en: 'The image can be caught on a screen behind the mirror' }, bucket: 'no', feedback: { vi: 'Màn chắn đặt ở chỗ ảnh không hiện ảnh của vật, vì không có ánh sáng từ vật đi ra sau gương.', en: 'A screen at the image shows no image of the object, since no light from the object goes behind the mirror.' } },
              { text: { vi: 'Ảnh lớn bằng vật', en: 'The image is the same size as the object' }, bucket: 'yes', feedback: { vi: 'Hình đối xứng qua gương nên đầu và chân của ảnh cách nhau đúng như của vật.', en: 'The drawing is symmetrical about the mirror, so the image is exactly as tall as the object.' } },
              { text: { vi: 'Ảnh nằm ngay trên mặt gương', en: 'The image lies on the surface of the mirror' }, bucket: 'no', feedback: { vi: 'Ảnh nằm sau gương, cách gương đúng bằng vật cách gương. Trong thí nghiệm, kéo vật ra xa là ảnh lùi sâu vào sau gương.', en: 'The image is behind the mirror, as far behind as the object is in front. In the lab, moving the object away pushed the image deeper behind the mirror.' } },
              { text: { vi: 'Khoảng cách từ ảnh tới gương bằng khoảng cách từ vật tới gương', en: 'The image is as far from the mirror as the object is' }, bucket: 'yes', feedback: { vi: 'Đúng như hai số đo khoảng cách luôn bằng nhau trong phần 3 của thí nghiệm.', en: 'Just like the two distance readings that always matched in part 3 of the lab.' } },
              { text: { vi: 'Vật ra xa gương thì ảnh nhỏ lại', en: 'When the object moves away, its image gets smaller' }, bucket: 'no', feedback: { vi: 'Ảnh vẫn lớn bằng vật. Nó chỉ *trông* nhỏ hơn vì ở xa mắt hơn, giống như mọi vật ở xa.', en: 'The image stays the same size as the object. It only *looks* smaller because it is further from your eye, like anything far away.' } }
            ],
            explain: { vi: 'Ảnh qua gương phẳng: ảo, lớn bằng vật, đối xứng với vật qua mặt gương.', en: 'Image in a plane mirror: virtual, same size, and the mirror image of the object across the mirror surface.' } },

          { id: 'p-step', type: 'numeric', kind: 'what-if',
            prompt: { vi: 'Con đứng cách gương phẳng 2 m, rồi bước lại gần gương thêm 0,5 m. Bây giờ con cách ảnh của mình bao nhiêu mét?', en: 'You stand 2 m from a plane mirror, then step 0.5 m closer. How many metres are you from your image now?' },
            answer: 3, tolerance: 0, unit: { vi: 'm', en: 'm' },
            commonErrors: [
              { value: 1.5, feedback: { vi: '1,5 m là khoảng cách từ con tới gương (và từ ảnh tới gương). Khoảng cách tới ảnh gồm cả hai đoạn.', en: '1.5 m is from you to the mirror (and from the image to the mirror). The distance to the image is both stretches together.' } },
              { value: 4, feedback: { vi: '4 m là lúc chưa bước. Con lại gần 0,5 m thì ảnh cũng lại gần gương 0,5 m.', en: '4 m was before the step. You moved 0.5 m closer, and so did your image.' } },
              { value: 3.5, feedback: { vi: 'Khi con bước tới, ảnh cũng tiến về gương đúng bằng đoạn đó. Khoảng cách giảm hai lần 0,5 m.', en: 'As you step forward, the image also moves towards the mirror by the same amount. The gap shrinks by twice 0.5 m.' } }
            ],
            wrongFeedback: { vi: 'Tính khoảng cách con – gương sau khi bước, rồi nhớ ảnh ở sau gương xa đúng bằng thế.', en: 'Work out you-to-mirror after the step, then remember the image is just as far behind.' },
            explain: { vi: 'Con cách gương 1,5 m nên ảnh cũng cách gương 1,5 m: tổng 3 m.', en: 'You are 1.5 m from the mirror, so the image is 1.5 m behind it: 3 m in total.' } }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: { vi: 'Gương và sự phản xạ có mặt ở khắp nơi: phòng tắm, xe cộ, mặt đường lúc mưa đêm. Định luật phản xạ giải thích được hết.', en: 'Mirrors and reflection are everywhere: the bathroom, vehicles, a road on a rainy night. The law of reflection explains them all.' },
        questions: [
          { id: 'a-full', type: 'mcq', kind: 'real-world',
            figure: { svg: figFull, alt: { vi: 'Một người đứng trước gương dựng đứng. Một tia từ đỉnh đầu và một tia từ bàn chân phản xạ trên gương vào mắt.', en: 'A person stands in front of an upright mirror. A ray from the top of the head and one from the feet reflect off the mirror into the eye.' } },
            prompt: { vi: 'Bố cao 1,7 m muốn treo gương để soi được từ đầu tới chân. Gương phải cao ít nhất bao nhiêu?', en: 'Dad is 1.7 m tall and wants a mirror to see himself from head to toe. How tall must it be at least?' },
            options: [
              { text: { vi: 'Khoảng 0,85 m (nửa chiều cao), xa hay gần đều được', en: 'About 0.85 m (half his height), near or far' }, correct: true, feedback: { vi: 'Tia từ chân tới mắt phản xạ ở điểm giữa chân và mắt; tia từ đỉnh đầu phản xạ ở điểm giữa đầu và mắt. Hai điểm đó cách nhau nửa chiều cao người, dù đứng ở đâu.', en: 'The ray from the feet to the eye reflects halfway between feet and eye; the ray from the head reflects halfway between head and eye. Those points are half his height apart, wherever he stands.' } },
              { text: { vi: 'Ít nhất 1,7 m, vì ảnh lớn bằng vật nên gương cũng phải lớn bằng người', en: 'At least 1.7 m, because the image is as big as the object so the mirror must be as big as the person' }, feedback: { vi: 'Ảnh cao 1,7 m thật, nhưng nó nằm sau gương xa gấp đôi khoảng cách mắt – gương. Các tia vào mắt chỉ cần một mảnh gương bằng nửa chiều cao.', en: 'The image is 1.7 m tall, but it is twice as far from the eye as the mirror is. The rays reaching the eye only need a strip of mirror half that height.' } },
              { text: { vi: 'Tuỳ: đứng càng xa thì gương càng nhỏ cũng đủ, vì ảnh bé đi khi lùi ra', en: 'It depends: the further away, the smaller the mirror can be, since the image shrinks as you step back' }, feedback: { vi: 'Lùi ra xa thì ảnh lùi theo, hai hiệu ứng bù nhau đúng hết. Con có thể thử bằng nhiệm vụ ở nhà: dấu băng dính trên gương không phải dời đi.', en: 'Step back and the image steps back too; the two effects cancel exactly. Try it with the mission at home: the tape marks on the mirror do not need moving.' } }
            ],
            explain: { vi: 'Nhờ góc tới bằng góc phản xạ, mỗi tia vào mắt chạm gương ở điểm "chính giữa". Kết quả: chỉ cần gương cao bằng nửa người.', en: 'Because the angles are equal, each ray to the eye lands on the mirror at the "halfway" point. Result: the mirror only needs to be half your height.' } },

          { id: 'a-ambulance', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Ở nhiều nước, chữ AMBULANCE (xe cứu thương) ở đầu xe được viết ngược như trong gương. Vì sao?', en: 'In many countries the word AMBULANCE on the front of the vehicle is written reversed, as in a mirror. Why?' },
            options: [
              { text: { vi: 'Để người lái xe phía trước thấy chữ xuôi qua gương chiếu hậu và nhường đường', en: 'So drivers ahead see it the right way round in their rear-view mirror and make way' }, correct: true, feedback: { vi: 'Giống như áp tờ giấy còn ướt mực lên kính: chữ in sang bị ngược. Gương cũng đảo chiều trước – sau, nên chữ viết ngược trông thành xuôi trong gương.', en: 'It is like pressing a sheet of wet ink onto glass: the print comes out reversed. A mirror also reverses front and back, so reversed writing looks normal in the mirror.' } },
              { text: { vi: 'Để chữ trông lạ mắt, dễ gây chú ý hơn trên đường, chứ không liên quan tới gương', en: 'Just to make the word look odd and catch attention on the road, nothing to do with mirrors' }, feedback: { vi: 'Nếu chỉ cần lạ mắt thì có nhiều cách khác. Chữ được viết ngược đúng kiểu ảnh trong gương vì người phía trước thường nhìn thấy xe phía sau qua gương chiếu hậu.', en: 'There are many other ways to stand out. It is reversed exactly like a mirror image because people ahead usually see vehicles behind them in a mirror.' } },
              { text: { vi: 'Vì gương lộn ngược ảnh trên – dưới, nên phải viết lộn ngược để chữ thành đứng', en: 'Because a mirror turns images upside down, so the word is written flipped to come out upright' }, feedback: { vi: 'Gương phẳng không lộn ngược trên – dưới: đầu con vẫn ở trên trong ảnh. Thứ bị đảo là chiều trước – sau, theo hướng vuông góc với mặt gương.', en: 'A plane mirror does not flip top and bottom: your head is still on top in the image. What is reversed is front and back, along the direction at right angles to the mirror.' } }
            ],
            explain: { vi: 'Ta hay nói gương "đổi trái – phải", nhưng chính xác hơn là gương đảo trước – sau. Khi ta quay người lại để so sánh với ảnh, trái và phải mới có vẻ bị đổi.', en: 'People say a mirror "swaps left and right", but more exactly it reverses front and back. Left and right only seem swapped when we turn around in our heads to compare ourselves with the image.' } },

          { id: 'a-wet-road', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Ban đêm trời mưa, mặt đường phủ một lớp nước phẳng. Người lái xe thấy mặt đường trước mặt tối hẳn, vạch kẻ đường khó nhìn, còn đèn xe ngược chiều thì loá mắt hơn. Vì sao?', en: 'On a rainy night the road is covered by a flat film of water. Drivers find the road ahead looks dark, the lane markings are hard to see, and oncoming headlights dazzle more. Why?' },
            options: [
              { text: { vi: 'Mặt đường ướt nhẵn như gương: ánh đèn hắt về phía trước thay vì về mắt, còn đèn xe đối diện hắt thẳng vào mắt', en: 'The wet road is smooth like a mirror: headlight light bounces forward instead of back to the driver, while oncoming light bounces straight into the eye' }, correct: true, feedback: { vi: 'Đường khô gồ ghề nên khuếch tán, một phần ánh đèn quay về mắt người lái. Đường ướt phẳng thì phản xạ gương: tia đèn chiếu xiên xuống sẽ hắt xiên lên phía trước, không quay lại.', en: 'A dry road is bumpy, so it scatters light and some returns to the driver. A wet, flat road reflects like a mirror: a headlight ray slanting down bounces up and forward, not back.' } },
              { text: { vi: 'Nước hút hết ánh sáng chiếu xuống nên đường tối; đèn xe ngược chiều loá vì mắt nhạy hơn khi trời mưa', en: 'Water swallows the light shining down so the road is dark; oncoming lights dazzle because eyes are more sensitive in rain' }, feedback: { vi: 'Nếu nước hút hết ánh sáng thì đèn xe đối diện đã không loá hơn. Ánh sáng không mất đi, nó bị hắt đi theo một hướng khác.', en: 'If water swallowed the light, oncoming headlights would not dazzle more. The light is not lost; it is bounced off in another direction.' } },
              { text: { vi: 'Mưa làm đèn xe yếu đi nên đường tối hơn, còn đèn xe ngược chiều loá vì giọt mưa phóng to ánh sáng', en: 'Rain makes headlights weaker so the road is darker, while oncoming lights dazzle because raindrops magnify the glow' }, feedback: { vi: 'Đèn vẫn sáng như cũ. Thứ thay đổi là mặt đường: từ gồ ghề (khuếch tán) thành nhẵn (phản xạ gương).', en: 'The lamps are as bright as before. What changes is the road: from bumpy (diffuse) to smooth (specular).' } }
            ],
            explain: { vi: 'Cùng một định luật phản xạ, nhưng bề mặt nhẵn hay gồ ghề quyết định ánh sáng đi về đâu. Vì thế đêm mưa phải đi chậm và cẩn thận hơn.', en: 'The same law of reflection, but whether the surface is smooth or bumpy decides where the light goes. That is why you must drive slower and more carefully on rainy nights.' } }
        ],
        mission: { vi: 'Đứng trước gương soi trong nhà tắm. Nhờ người lớn dán hai mẩu băng dính lên mặt gương: một chỗ thấy đỉnh đầu con, một chỗ thấy cằm con. Đo khoảng cách giữa hai mẩu băng dính và so với chiều dài khuôn mặt con. Bây giờ lùi ra xa hai bước: đỉnh đầu và cằm trong gương còn nằm đúng ở hai mẩu băng dính không?', en: 'Stand in front of the bathroom mirror. Ask an adult to stick two bits of tape on the glass: one where you see the top of your head, one where you see your chin. Measure the gap between the tapes and compare it with the length of your face. Now take two steps back: are the top of your head and your chin still at the two tapes?' }
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'see', front: { vi: 'Khi nào ta nhìn thấy một vật không tự phát sáng, như quyển sách?', en: 'When do we see an object that gives off no light, such as a book?' },
            back: { vi: 'Khi ánh sáng (từ một nguồn sáng) chiếu tới vật, bị vật hắt lại và truyền vào mắt ta.', en: 'When light (from a light source) falls on it, bounces off it and travels into our eyes.' } },
          { id: 'eye-myth', front: { vi: 'Đúng hay sai: "Mắt phát ra tia nhìn tới vật." Lấy bằng chứng.', en: 'True or false: "The eye sends out rays to objects." Give evidence.' },
            back: { vi: 'Sai. Trong phòng tối om, mở mắt vẫn không thấy gì. Mắt chỉ nhận ánh sáng từ vật.', en: 'False. In a pitch-dark room you see nothing with open eyes. The eye only receives light from objects.' } },
          { id: 'normal', front: { vi: 'Pháp tuyến là gì, và vì sao cần nó?', en: 'What is the normal, and why do we need it?' },
            back: { vi: 'Đường vuông góc với mặt gương tại điểm tới. Góc tới và góc phản xạ đều đo từ nó.', en: 'The line at right angles to the mirror at the point of incidence. Both angles are measured from it.' } },
          { id: 'law', front: { vi: 'Phát biểu định luật phản xạ ánh sáng.', en: 'State the law of reflection.' },
            back: { vi: 'Tia phản xạ nằm trong mặt phẳng chứa tia tới và pháp tuyến tại điểm tới; góc phản xạ bằng góc tới.', en: 'The reflected ray lies in the plane of the incident ray and the normal at the point of incidence; the angle of reflection equals the angle of incidence.' },
            figure: { svg: figLaw, alt: { vi: 'Tia tới, pháp tuyến, tia phản xạ và hai góc bằng nhau.', en: 'Incident ray, normal, reflected ray and the two equal angles.' } } },
          { id: 'from-surface', front: { vi: 'Tia sáng hợp với mặt gương 40°. Góc tới bằng bao nhiêu? Vì sao?', en: 'A ray makes 40° with the mirror surface. What is the angle of incidence? Why?' },
            back: { vi: '50°. Góc tới đo từ pháp tuyến, mà pháp tuyến vuông góc với gương: 90° − 40° = 50°.', en: '50°. The angle of incidence is measured from the normal, which is at right angles to the mirror: 90° − 40° = 50°.' } },
          { id: 'diffuse', front: { vi: 'Vì sao giấy trắng không cho ảnh như gương? Giấy có "phá" định luật phản xạ không?', en: 'Why does white paper not form an image like a mirror? Does paper "break" the law of reflection?' },
            back: { vi: 'Mặt giấy gồ ghề, pháp tuyến mỗi chỗ một hướng nên tia toả mọi hướng (khuếch tán). Từng tia vẫn theo định luật.', en: 'Paper is bumpy, with normals pointing every way, so rays scatter (diffuse). Each ray still obeys the law.' } },
          { id: 'image', front: { vi: 'Nêu ba đặc điểm của ảnh qua gương phẳng.', en: 'Give three features of the image in a plane mirror.' },
            back: { vi: 'Ảnh ảo (không hứng được trên màn), lớn bằng vật, cách gương bằng khoảng cách từ vật tới gương.', en: 'Virtual (cannot be caught on a screen), same size as the object, as far behind the mirror as the object is in front.' },
            figure: { svg: figImage, alt: { vi: 'Dựng ảnh qua gương phẳng bằng hai tia phản xạ kéo dài.', en: 'Finding the image in a plane mirror with two extended reflected rays.' } } },
          { id: 'virtual-why', front: { vi: 'Vì sao ảnh qua gương phẳng gọi là ảnh ảo?', en: 'Why is the image in a plane mirror called virtual?' },
            back: { vi: 'Không ánh sáng nào thật sự tới chỗ ảnh; chỉ các đường kéo dài của tia phản xạ gặp nhau ở đó, nên màn chắn không hứng được.', en: 'No light really reaches the image; only the backward extensions of the reflected rays meet there, so a screen catches nothing.' } },
          { id: 'front-back', front: { vi: 'Gương phẳng thật ra đảo chiều nào của vật? Cho một ví dụ trong đời sống.', en: 'Which direction does a plane mirror really reverse? Give an everyday example.' },
            back: { vi: 'Chiều trước – sau (vuông góc với gương), không đảo trên – dưới. Ví dụ: chữ AMBULANCE viết ngược để đọc được qua gương chiếu hậu.', en: 'Front and back (at right angles to the mirror), not top and bottom. Example: AMBULANCE written reversed so it reads correctly in a rear-view mirror.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
