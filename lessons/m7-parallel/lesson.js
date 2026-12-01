/* [Sonnet-A] m7-parallel - lesson: alternate interior angles, corresponding angles and parallel lines.
 * Original content and figures. Angle numbering used EVERYWHERE (figures, widget, text):
 *   at P (on a): 1 = upper right, 2 = upper left, 3 = lower left, 4 = lower right;
 *   at Q (on b): 5, 6, 7, 8 in the same positions.
 *   alternate interior (Z): (3,5) and (4,6)   corresponding (F): (1,5) (2,6) (3,7) (4,8)   co-interior (C): (3,6) and (4,5)
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b', BLUE = '#2563eb', ORANGE = '#ea580c', GREEN = '#15803d', MUTED = '#64748b', PURPLE = '#7c3aed', RED = '#dc2626', TEAL = '#0d9488';
  var RAD = Math.PI / 180;
  var uid = 0;

  function f(n) { return Math.round(n * 10) / 10; }
  function box(x, y, w, h, fill, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>'; }
  function L(x, y, s, color, size, anchor) {
    return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 18) + '" font-weight="800" fill="' + (color || INK) + '" stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round">' + s + '</text>';
  }

  /** Fragment: lines a, b (turned by `tilt`) and c (direction gamma); optional rotation / flip of the WHOLE figure, extra noise lines,
   *  numbered angles, coloured marks [{k, color, text}] and a Z / F / C shape for two angle numbers.
   *  Figure space is 620 × 300; clipped. Angle numbering: see file header. */
  function tf(o) {
    var CX = 310, CY = 150, G = 100, g = o.gamma || 60, t = o.tilt || 0, rot = o.rot || 0, flip = !!o.flip, id = 'tfc' + (++uid);
    function dirT(d) { return flip ? 180 - (d - rot) : d - rot; }
    function T0(p) {
      var dx = p.x - CX, dy = p.y - CY, x, y;
      if (rot === 90) { x = -dy; y = dx; } else if (rot === 180) { x = -dx; y = -dy; } else if (rot === 270) { x = dy; y = -dx; } else { x = dx; y = dy; }
      if (flip) x = -x;
      return { x: CX + x, y: CY + y };
    }
    function pol(v, r, deg) { var a = deg * RAD; return { x: v.x + r * Math.cos(a), y: v.y - r * Math.sin(a) }; }
    function sect(v, r, start, size, color, op) {
      var s0 = flip ? dirT(start + size) : dirT(start), p0 = pol(v, r, s0), p1 = pol(v, r, s0 + size);
      return '<path d="M' + f(v.x) + ',' + f(v.y) + ' L' + f(p0.x) + ',' + f(p0.y) + ' A' + r + ',' + r + ' 0 ' + (size > 180 ? 1 : 0) + ' 0 ' + f(p1.x) + ',' + f(p1.y) + ' Z" fill="' + color + '" fill-opacity="' + op + '" stroke="' + color + '" stroke-width="2"/>';
    }
    function line(v, d, color, w, dash) {
      var a = dirT(d) * RAD, N = 900;
      return '<line x1="' + f(v.x - N * Math.cos(a)) + '" y1="' + f(v.y + N * Math.sin(a)) + '" x2="' + f(v.x + N * Math.cos(a)) + '" y2="' + f(v.y - N * Math.sin(a)) + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>';
    }
    function ray(v, d, len, color, w, op) { var e = pol(v, len, dirT(d)); return '<line x1="' + f(v.x) + '" y1="' + f(v.y) + '" x2="' + f(e.x) + '" y2="' + f(e.y) + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round" stroke-opacity="' + op + '"/>'; }
    function region(k, rho) {
      var u = g - rho, kk = ((k - 1) % 4) + 1;
      return [{ start: rho, size: u }, { start: g, size: 180 - u }, { start: rho + 180, size: u }, { start: g + 180, size: 180 - u }][kk - 1];
    }
    var off = (G / 2) / Math.tan(g * RAD);
    var Pb = { x: CX + off, y: CY - G / 2 }, Qb = { x: CX - off, y: CY + G / 2 }, P = T0(Pb), Q = T0(Qb), s = '';
    s += '<clipPath id="' + id + '"><rect width="620" height="300"/></clipPath><g clip-path="url(#' + id + ')">';
    if (o.noise) {
      var n1 = T0({ x: CX - 140, y: CY - 70 }), n2 = T0({ x: CX + 150, y: CY + 90 });
      s += '<line x1="' + f(n1.x - (n2.x - n1.x)) + '" y1="' + f(n1.y - (n2.y - n1.y)) + '" x2="' + f(n2.x + (n2.x - n1.x)) + '" y2="' + f(n2.y + (n2.y - n1.y)) + '" stroke="#cbd5e1" stroke-width="3" stroke-dasharray="9 7"/>';
    }
    var marked = {};
    (o.marks || []).forEach(function (m) { marked[m.k] = m; });
    for (var k = 1; k <= 8; k++) {
      var v = k <= 4 ? P : Q, rg = region(k, k <= 4 ? 0 : t), m = marked[k], mid = dirT(rg.start + rg.size / 2);
      if (m) s += sect(v, 40, rg.start, rg.size, m.color, 0.35);
      else if (o.nums) s += sect(v, 28, rg.start, rg.size, '#94a3b8', 0.12);
      var lp = pol(v, m ? 62 : 50, mid);
      if (m) s += L(lp.x, lp.y + 6, m.text, m.color, 19);
      else if (o.nums) s += L(lp.x, lp.y + 6, String(k), MUTED, 17);
    }
    if (o.shape) {
      var col = o.shapeColor || BLUE;
      s += '<line x1="' + f(P.x) + '" y1="' + f(P.y) + '" x2="' + f(Q.x) + '" y2="' + f(Q.y) + '" stroke="' + col + '" stroke-width="10" stroke-linecap="round" stroke-opacity="0.4"/>';
      o.shape.forEach(function (k2, i) {
        var v2 = i === 0 ? P : Q, rg2 = region(k2, i === 0 ? 0 : t);
        s += ray(v2, rg2.start, 105, col, 10, 0.4) + ray(v2, rg2.start + rg2.size, 105, col, 10, 0.4);
      });
    }
    s += line(P, 0, INK, 4) + line(Q, t, INK, 4) + line(P, g, GREEN, 4);
    var la = T0({ x: Pb.x - 135, y: Pb.y - 14 }), lb = T0({ x: Qb.x + 140 * Math.cos(t * RAD) + 4, y: Qb.y - 140 * Math.sin(t * RAD) - 14 }), lc = T0({ x: Pb.x + 72 * Math.cos(g * RAD) + 12, y: Pb.y - 72 * Math.sin(g * RAD) });
    s += L(la.x, la.y, 'a', INK, 22) + L(lb.x, lb.y, 'b', INK, 22) + L(lc.x, lc.y, 'c', GREEN, 22);
    s += '<circle cx="' + f(P.x) + '" cy="' + f(P.y) + '" r="6" fill="' + INK + '"/><circle cx="' + f(Q.x) + '" cy="' + f(Q.y) + '" r="6" fill="' + INK + '"/>';
    s += L(P.x + (flip ? -16 : 16) * (rot === 0 || rot === 180 ? 1 : 0.2), P.y - 16, 'P', INK, 18) + L(Q.x - (flip ? -16 : 16) * (rot === 0 || rot === 180 ? 1 : 0.2), Q.y + 28, 'Q', INK, 18);
    return s + '</g>';
  }
  function svgOf(frag, bg) { return '<svg viewBox="0 0 620 300" xmlns="http://www.w3.org/2000/svg"><rect width="620" height="300" fill="' + (bg || '#f8fafc') + '"/>' + frag + '</svg>'; }

  function cap(x, vi, en, color) { return '<rect x="0" y="254" width="620" height="46" fill="#f8fafc" fill-opacity="0.92"/>' + T(x, 276, vi, en, { size: 14, weight: 700, fill: color || MUTED }); }
  var figHook = svgOf(tf({ gamma: 62, tilt: 2, marks: [{ k: 1, color: BLUE, text: '?' }, { k: 5, color: ORANGE, text: '?' }] }) +
    cap(310, 'hai thanh gỗ a và b, thanh ngang c', 'two wooden bars a and b, cross bar c', MUTED));
  var figEight = svgOf(tf({ gamma: 60, tilt: 0, nums: true }));
  var figZ = svgOf(tf({ gamma: 62, tilt: 0, marks: [{ k: 3, color: BLUE, text: '3' }, { k: 5, color: BLUE, text: '5' }], shape: [3, 5], shapeColor: BLUE }) +
    cap(310, 'Chữ Z: ∠3 và ∠5 (hai cạnh ngoài là hai nét ngang của chữ Z)', 'Z shape: ∠3 and ∠5 (the two outer sides are the bars of the Z)', BLUE));
  var figF = svgOf(tf({ gamma: 62, tilt: 0, marks: [{ k: 1, color: ORANGE, text: '1' }, { k: 5, color: ORANGE, text: '5' }], shape: [1, 5], shapeColor: ORANGE }) +
    cap(310, 'Chữ F: ∠1 và ∠5 (cùng vị trí ở hai chỗ cắt)', 'F shape: ∠1 and ∠5 (same position at the two crossings)', '#c2410c'));
  var figSlide = svgOf(tf({ gamma: 62, tilt: 0, marks: [{ k: 1, color: PURPLE, text: '1' }, { k: 5, color: PURPLE, text: '5' }] }) +
    '<path d="M375,100 L270,214" stroke="' + PURPLE + '" stroke-width="5" stroke-dasharray="10 8" fill="none" marker-end="url(#sl-ar)"/>' +
    '<defs><marker id="sl-ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="' + PURPLE + '"/></marker></defs>' +
    T(490, 138, 'trượt xuống dọc c', 'slide down along c', { size: 14, weight: 800, fill: PURPLE }));
  // recognition figures: rotated / flipped, with a distracting extra line
  var figRecogZ = svgOf(tf({ gamma: 55, tilt: 0, rot: 90, noise: true, marks: [{ k: 4, color: BLUE, text: 'x' }, { k: 6, color: BLUE, text: 'y' }] }));
  var figRecogF = svgOf(tf({ gamma: 118, tilt: 0, flip: true, noise: true, marks: [{ k: 2, color: ORANGE, text: 'x' }, { k: 6, color: ORANGE, text: 'y' }] }));
  var figRecogC = svgOf(tf({ gamma: 70, tilt: 0, rot: 180, marks: [{ k: 3, color: TEAL, text: 'x' }, { k: 6, color: TEAL, text: 'y' }] }));
  var figConnect = svgOf(tf({ gamma: 65, tilt: 0, marks: [{ k: 1, color: BLUE, text: '65°' }, { k: 6, color: ORANGE, text: '?' }] }) +
    cap(310, 'a // b', 'a // b', GREEN));
  var figCompute = svgOf(tf({ gamma: 72, tilt: -3, marks: [{ k: 3, color: BLUE, text: '72°' }, { k: 5, color: ORANGE, text: '75°' }] }));
  var figRail = svgOf(tf({ gamma: 88, tilt: -2, marks: [{ k: 1, color: BLUE, text: '88°' }, { k: 5, color: ORANGE, text: '90°' }] }) +
    cap(310, 'hai thanh ray a, b và thanh tà vẹt c', 'two rails a, b and a cross sleeper c', MUTED));
  var figShelf = svgOf(tf({ gamma: 50, tilt: 0, marks: [{ k: 3, color: BLUE, text: '50°' }, { k: 5, color: ORANGE, text: '?' }] }) +
    cap(310, 'kệ sách: hai thanh ngang song song', 'bookshelf: two parallel shelves', MUTED));

  /* One-picture map of the lesson */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 760 480" xmlns="http://www.w3.org/2000/svg"><rect width="760" height="480" fill="#f8fafc"/>';
    s += T(380, 28, 'MỘT ĐƯỜNG CẮT HAI ĐƯỜNG TẠO TÁM GÓC, GỌI TÊN THEO VỊ TRÍ', 'ONE LINE CUTS TWO LINES: EIGHT ANGLES, NAMED BY POSITION', { size: 17, weight: 800, fill: '#4c1d95' });
    s += '<g transform="translate(240,50) scale(0.45)">' + tf({ gamma: 62, tilt: 0, marks: [{ k: 4, color: BLUE, text: '4' }, { k: 6, color: BLUE, text: '6' }, { k: 1, color: ORANGE, text: '1' }, { k: 5, color: ORANGE, text: '5' }] }) + '</g>';
    s += box(20, 200, 350, 130, '#ffffff', BLUE) + T(195, 226, 'So le trong (chữ Z): cặp 4 và 6', 'Alternate interior (Z): pair 4 and 6', { size: 15, weight: 800, fill: INK });
    s += T(195, 262, '"trong": giữa a và b', '"interior": between a and b', { size: 13, fill: INK }) + T(195, 296, '"so le": hai phía khác nhau của c', '"alternate": opposite sides of c', { size: 13, fill: INK });
    s += box(390, 200, 350, 130, '#ffffff', ORANGE) + T(565, 226, 'Đồng vị (chữ F): cặp 1 và 5', 'Corresponding (F): pair 1 and 5', { size: 15, weight: 800, fill: INK });
    s += T(565, 262, 'cùng vị trí ở hai chỗ cắt', 'same position at the two crossings', { size: 13, fill: INK }) + T(565, 296, 'ví dụ cùng ở phía trên bên phải', 'for example both upper right', { size: 13, fill: INK });
    s += box(20, 346, 350, 122, '#ecfdf5', GREEN) + T(195, 372, 'TÍNH CHẤT: a // b  ⇒  góc bằng nhau', 'PROPERTY: a // b  ⇒  angles equal', { size: 14.5, weight: 800, fill: '#14532d' });
    s += T(195, 408, 'so le trong bằng nhau, đồng vị bằng nhau', 'alternate and corresponding angles equal', { size: 12.5, fill: INK }) + T(195, 442, 'trong cùng phía: tổng 180°', 'co-interior: sum 180°', { size: 12.5, fill: INK });
    s += box(390, 346, 350, 122, '#fef3c7', '#b45309') + T(565, 372, 'DẤU HIỆU: góc bằng nhau  ⇒  a // b', 'TEST: angles equal  ⇒  a // b', { size: 14.5, weight: 800, fill: '#78350f' });
    s += T(565, 408, 'một cặp so le trong (hoặc đồng vị) bằng nhau', 'one equal alternate (or corresponding) pair', { size: 12.5, fill: INK }) + T(565, 442, 'hai chiều khác nhau, đừng lẫn lộn', 'two DIFFERENT directions, do not mix them up', { size: 12.5, weight: 700, fill: '#78350f' });
    return s + '</svg>';
  })();

  KL.registerLesson({
    id: 'm7-parallel',
    version: 2,
    minutes: 40,
    summary: { vi: 'Làm sao biết hai thanh đã song song mà không cần kéo dài mãi? Con sẽ trượt một góc xuống và nhìn thấy "góc so le trong" là gì.', en: 'How can you tell two bars are parallel without extending them forever? You will slide an angle down and see what "alternate interior angles" really are.' },

    terms: [
      { vi: 'hai đường thẳng song song', en: 'parallel lines', note: { vi: 'không bao giờ cắt nhau dù kéo dài mãi', en: 'never meet, however far they are extended' } },
      { vi: 'cát tuyến', en: 'transversal', note: { vi: 'đường thẳng cắt hai đường thẳng khác', en: 'a line that cuts two other lines' } },
      { vi: 'góc so le trong', en: 'alternate interior angles', note: { vi: 'ở giữa hai đường, hai phía khác nhau của cát tuyến (chữ Z)', en: 'between the two lines, on opposite sides of the transversal (Z shape)' } },
      { vi: 'góc đồng vị', en: 'corresponding angles', note: { vi: 'cùng vị trí ở hai chỗ cắt (chữ F)', en: 'same position at the two crossings (F shape)' } },
      { vi: 'góc trong cùng phía', en: 'co-interior (same-side interior) angles', note: { vi: 'ở giữa hai đường, cùng một phía của cát tuyến', en: 'between the two lines, on the same side of the transversal' } },
      { vi: 'tiên đề Euclid', en: 'parallel postulate', note: { vi: 'qua một điểm ngoài đường thẳng chỉ có một đường song song', en: 'through a point off a line there is exactly one parallel' } },
      { vi: 'tính chất', en: 'property', note: { vi: 'đã biết song song, suy ra góc bằng nhau', en: 'we know the lines are parallel and conclude the angles are equal (or add to 180°)' } },
      { vi: 'dấu hiệu nhận biết', en: 'test (criterion)', note: { vi: 'thấy một cặp so le trong (hoặc đồng vị) bằng nhau, kết luận song song', en: 'we see one equal alternate (or corresponding) pair and conclude the lines are parallel' } },
      { vi: 'góc đối đỉnh', en: 'vertical angles' }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-11-30',
        title: { vi: 'Góc so le trong và góc đồng vị', en: 'Alternate interior and corresponding angles' },
        url: 'https://www.youtube.com/watch?v=6pOcN34pQgo' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-11-30',
        title: { vi: 'Dấu hiệu hai đường thẳng song song', en: 'Tests for parallel lines' },
        url: 'https://www.youtube.com/watch?v=J1vk4mcEDH0' },
      { kind: 'video', lang: 'en', source: 'Khan Academy', verified: '2026-11-30',
        title: { vi: 'Các cặp góc khi một đường cắt hai đường thẳng', en: 'Angle pairs formed by a transversal' },
        url: 'https://www.youtube.com/watch?v=H-E5rlpCVu4' }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: { vi: 'Bố đang đóng một cái kệ sách. Hai thanh gỗ a và b trông có vẻ song song. Nhưng nếu chúng lệch nhau dù chỉ một chút thì kệ sẽ bị xiêu, mà muốn thấy chúng cắt nhau, con có thể phải kéo dài ra cả trăm mét. Bố chỉ có một cái thước đo góc và một thanh gỗ thứ ba là c, cắt ngang qua cả hai thanh.', en: 'Dad is building a bookshelf. Two wooden bars a and b look parallel. If they are even slightly off, the shelf will lean, and you might have to extend them a hundred metres to see them meet. All Dad has is a protractor and a third bar c crossing both.' },
        figure: { svg: figHook, alt: { vi: 'Hai thanh a và b gần như nằm ngang, thanh c cắt ngang cả hai. Hai góc ở cùng vị trí (phía trên bên phải của hai chỗ cắt) được đánh dấu bằng dấu hỏi.', en: 'Bars a and b are almost horizontal and bar c crosses both. The two angles in the same position (upper right of each crossing) are marked with question marks.' } },
        prompt: { vi: 'Làm sao biết a và b có song song không mà không cần kéo dài chúng?', en: 'How can you tell whether a and b are parallel without extending them?' },
        options: [
          { text: { vi: 'Nhìn thật kĩ từ xa, nếu thấy song song thì là song song.', en: 'Look carefully from far away: if they look parallel, they are parallel.' } },
          { text: { vi: 'Đo hai góc ở cùng vị trí tại hai chỗ c cắt, nếu bằng nhau thì song song.', en: 'Measure the two angles in the same position at the two crossings; if they are equal, the bars are parallel.' } },
          { text: { vi: 'Đo chiều dài hai thanh, nếu dài bằng nhau thì song song.', en: 'Measure the length of the two bars; if they are equally long, they are parallel.' } }
        ],
        answer: 1,
        reveal: { vi: 'Hai góc ở cùng vị trí như thế gọi là **góc đồng vị**. Nếu chúng bằng nhau thì a // b, và ngược lại, nếu a // b thì chúng bằng nhau. Mắt nhìn thì không đủ tin cậy, vì lệch 1° là mắt không thấy. Còn độ dài thì chẳng liên quan, vì hai thanh dài bằng nhau vẫn có thể chéo nhau. Hôm nay con sẽ **trượt** một góc xuống để tự thấy vì sao.', en: 'Two angles in the same position like that are called **corresponding angles**. If they are equal then a // b, and the other way round: if a // b then they are equal. The eye is not reliable (a 1° error is invisible), and length is irrelevant: two equally long bars can still be slanted. Today you will **slide** an angle down to see why.' }
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: { vi: 'Đường c cắt a tại P và cắt b tại Q, tạo tám góc đánh số 1 đến 8 (1 đến 4 ở P, 5 đến 8 ở Q). **Cụm góc màu tím** là bản sao của các góc ở P. Con hãy trượt cụm này dọc theo c xuống Q. Sau đó con xoay b, xoay c, tô màu các cặp góc và xoay cả hình.', en: 'Line c cuts a at P and b at Q, making eight angles numbered 1 to 8 (1 to 4 at P, 5 to 8 at Q). The **purple cluster** is a copy of the angles at P: slide it down c to Q. Then turn b, turn c, colour pairs of angles and turn the whole figure.' },
        widget: 'm7-parallel/transversal',
        tasks: [
          { id: 'slide', auto: true, text: { vi: 'Khi b đang nghiêng, trượt cụm góc tím xuống Q. Nó có khít với các góc ở Q không? Lệch bao nhiêu độ?', en: 'With b tilted, slide the purple cluster down to Q. Does it fit the angles at Q? By how many degrees is it off?' } },
          { id: 'fit', auto: true, text: { vi: 'Xoay b về 0° rồi trượt lại. Điều gì xảy ra với cụm góc? Lúc đó hai đường a, b thế nào?', en: 'Turn b to 0° and slide again. What happens to the cluster? What are a and b doing now?' } },
          { id: 'alt', auto: true, text: { vi: 'Chọn "So le trong (Z)". Khi b nghiêng, hai góc so le trong thế nào? Rồi xoay b cho chúng bằng nhau. Lúc đó b đã song song với a chưa?', en: 'Choose "Alternate interior (Z)". While b is tilted, how do the alternate angles compare? Then turn b until they are equal: is b parallel to a?' } },
          { id: 'rotate', auto: true, text: { vi: 'Con tô màu một kiểu cặp góc, rồi bấm "Xoay hình 90°" hoặc "Lật hình". Chữ Z (hay F) còn nhận ra được không?', en: 'With a type of pair coloured, press "Turn figure 90°" or "Flip figure". Can you still see the Z (or F)?' } },
          { id: 'far', auto: true, text: { vi: 'Chọn "Thu xa". Khi b nghiêng ít, a và b cắt nhau ở đâu? Rồi đưa b về 0°. Giao điểm còn không?', en: 'Choose "Zoom out". With b tilted a little, where do a and b meet? Then bring b to 0°: is there still a meeting point?' } }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: { vi: 'Khi đường c cắt hai đường a, b, ta có tám góc và gọi tên chúng theo **vị trí**. Góc **"trong"** là góc nằm giữa a và b. Hai góc **"so le"** ở hai phía khác nhau của c. Hai góc **"đồng vị"** có cùng một vị trí ở hai chỗ cắt (ví dụ cùng ở phía trên bên phải). Hai góc **"trong cùng phía"** nằm giữa a và b, cùng một phía của c.', en: 'When line c cuts lines a and b we get eight angles and name them by **position**. **"Interior"**: between a and b. **"Alternate"**: on opposite sides of c. **"Corresponding"**: the same position at the two crossings (for example both upper right). **"Co-interior"**: between a and b, on the same side of c.' } },
          { type: 'figure', svg: figEight,
            alt: { vi: 'Đường c cắt a tại P và b tại Q. Tám góc được đánh số: 1 phía trên bên phải, 2 trên trái, 3 dưới trái, 4 dưới phải tại P; 5, 6, 7, 8 cùng vị trí tại Q.', en: 'Line c cuts a at P and b at Q. The eight angles are numbered: 1 upper right, 2 upper left, 3 lower left, 4 lower right at P; 5, 6, 7, 8 in the same positions at Q.' },
            caption: { vi: 'Cách đánh số góc dùng trong cả bài.', en: 'The numbering used in this whole lesson.' } },
          { type: 'figure', svg: figZ,
            alt: { vi: 'Hình có chữ Z tô đậm: hai góc 3 và 5 là hai góc so le trong; chúng nằm giữa a và b, ở hai phía khác nhau của c.', en: 'A figure with a bold Z: angles 3 and 5 are alternate interior angles, between a and b on opposite sides of c.' },
            caption: { vi: 'So le trong tạo thành hình chữ Z (hoặc Z ngược).', en: 'Alternate interior angles make a Z (or a mirrored Z).' } },
          { type: 'figure', svg: figF,
            alt: { vi: 'Hình có chữ F tô đậm: hai góc 1 và 5 là hai góc đồng vị, cùng ở phía trên bên phải của hai chỗ cắt.', en: 'A figure with a bold F: angles 1 and 5 are corresponding angles, both upper right at the two crossings.' },
            caption: { vi: 'Đồng vị tạo thành hình chữ F (xoay hoặc lật cũng vẫn là F).', en: 'Corresponding angles make an F (turned or flipped it is still an F).' } },
          { type: 'text', text: { vi: 'Ý then chốt là một **tiên đề**, tức là điều ta chấp nhận mà không cần chứng minh. Đó là tiên đề Euclid. **Qua một điểm nằm ngoài đường thẳng a, chỉ có đúng một đường thẳng song song với a.** Nói cách khác, trong mọi đường thẳng đi qua Q, chỉ có một đường duy nhất "cùng hướng" với a.', en: 'The key idea is an **axiom** (something we accept): **through a point off line a there is exactly one line parallel to a** (the parallel postulate, due to Euclid). So through Q, among all lines, exactly one has "the same direction" as a.' } },
          { type: 'chain', title: { vi: 'Vì sao a // b thì hai góc đồng vị bằng nhau?', en: 'Why are corresponding angles equal when a // b?' }, items: [
            { vi: 'Lấy cụm góc tại P (gồm đường a và đường c) rồi **trượt** nó dọc c xuống Q mà không xoay. Trượt không làm đổi số đo góc nào.', en: 'Take the cluster of angles at P (made by lines a and c) and **slide** it along c down to Q without turning. Sliding changes no angle.' },
            { vi: 'Khi tới Q, nét ngang của cụm là một đường thẳng đi qua Q và song song với a vì nó chỉ bị dời đi chứ không xoay.', en: 'At Q, the horizontal line of the cluster passes through Q and is parallel to a (it was only moved, not turned).' },
            { vi: 'Theo tiên đề Euclid, qua Q chỉ có một đường song song với a. Nếu b // a thì b chính là đường đó, nên b **trùng** nét ngang của cụm.', en: 'By the parallel postulate, only one line through Q is parallel to a. If b // a then b is that line, so b **coincides** with the horizontal line of the cluster.' },
            { vi: 'Cụm góc chồng khít lên các góc ở Q, nên ∠1 = ∠5, ∠2 = ∠6, ∠3 = ∠7, ∠4 = ∠8. Vậy các góc đồng vị bằng nhau.', en: 'The cluster fits exactly on the angles at Q, so ∠1 = ∠5, ∠2 = ∠6, ∠3 = ∠7, ∠4 = ∠8: corresponding angles are equal.' }
          ] },
          { type: 'figure', svg: figSlide,
            alt: { vi: 'Góc 1 ở P được trượt dọc đường c xuống Q và chồng khít lên góc 5 khi a song song b.', en: 'Angle 1 at P slides along c down to Q and fits exactly on angle 5 when a is parallel to b.' },
            caption: { vi: 'Hai góc đồng vị thực ra là cùng một góc, chỉ bị trượt đi.', en: 'Corresponding angles are the same angle, just slid along.' } },
          { type: 'callout', kind: 'model', text: { vi: 'Hình "trượt" là cách nhìn bằng mắt, chưa phải toàn bộ chứng minh. Sách giáo khoa chứng minh tính chất này chặt chẽ hơn, xuất phát từ tiên đề Euclid. Ở đây, hình trượt giúp con thấy **vì sao** nó đúng và nhớ nó lâu.', en: 'The "slide" picture is an intuition, not the whole proof. Textbooks prove this property more formally from the parallel postulate. Here the slide helps you see **why** it is true and remember it.' } },
          { type: 'check', question: { id: 'c-corr', type: 'mcq',
            prompt: { vi: 'Biết a // b và ∠1 = 65°. Góc ∠5 (đồng vị với ∠1) bằng bao nhiêu?', en: 'We know a // b and ∠1 = 65°. How big is ∠5 (corresponding to ∠1)?' },
            options: [
              { text: { vi: '65°', en: '65°' }, correct: true, feedback: { vi: 'Vì a // b nên cụm góc ở P trượt xuống là khít với các góc ở Q, tức là góc đồng vị bằng nhau.', en: 'a // b, so the cluster at P slides down and fits at Q: corresponding angles are equal.' } },
              { text: { vi: '115°', en: '115°' }, feedback: { vi: '115° = 180° − 65° là góc kề bù với ∠1 (tức ∠2 ở P hoặc ∠6 ở Q), không phải góc đồng vị.', en: '115° = 180° − 65° is the supplementary neighbour of ∠1 (∠2 at P, or ∠6 at Q), not the corresponding angle.' } },
              { text: { vi: '25°', en: '25°' }, feedback: { vi: 'Con lấy 90° trừ 65°. Hình này không có góc vuông nào, nên không có lí do gì để lấy 90° trừ đi.', en: 'That is 90° − 65°. There is no right angle in this figure, so 90° has no role here.' } }
            ],
            explain: { vi: 'Song song → trượt khít → đồng vị bằng nhau.', en: 'Parallel → the slide fits → corresponding angles are equal.' } } },
          { type: 'chain', title: { vi: 'Từ đồng vị suy ra so le trong (dùng bài trước)', en: 'From corresponding to alternate interior (using the last lesson)' }, items: [
            { vi: 'Giả sử a // b. Ta muốn chứng tỏ cặp so le trong ∠3 và ∠5 bằng nhau.', en: 'Suppose a // b. We want to show that the alternate interior pair ∠3 and ∠5 is equal.' },
            { vi: '∠3 và ∠1 là hai góc **đối đỉnh** ở P (bài trước), nên ∠3 = ∠1.', en: '∠3 and ∠1 are **vertical angles** at P (previous lesson), so ∠3 = ∠1.' },
            { vi: '∠1 và ∠5 là hai góc đồng vị, và a // b nên ∠1 = ∠5.', en: '∠1 and ∠5 are corresponding angles, and a // b, so ∠1 = ∠5.' },
            { vi: 'Vậy ∠3 = ∠1 = ∠5, tức là hai góc so le trong bằng nhau. Cặp ∠4 và ∠6 cũng làm y như vậy.', en: 'So ∠3 = ∠1 = ∠5: the alternate interior angles are equal. The pair ∠4, ∠6 works the same way.' }
          ] },
          { type: 'callout', kind: 'myth', text: { vi: '**"Hai góc so le trong lúc nào cũng bằng nhau."** Không. Chúng chỉ bằng nhau **khi a // b**. Khi b nghiêng 15°, hai góc so le trong lệch nhau đúng 15°, như con đã thấy trên thanh trượt. Đừng dùng tính chất này khi đề chưa cho biết hai đường song song.', en: '**"Alternate interior angles are always equal."** No. They are equal only **when a // b**. When b is tilted by 15°, the alternate interior angles differ by exactly 15°, as you saw with the slider. Do not use this property when the problem has not told you the lines are parallel.' } },
          { type: 'chain', title: { vi: 'Chiều ngược lại, góc bằng nhau thì a // b (dấu hiệu)', en: 'The other direction: equal angles mean a // b (the test)' }, items: [
            { vi: 'Qua Q, vẽ đường b\' song song với a (theo tiên đề Euclid, có và chỉ có một đường như thế).', en: 'Through Q draw the line b\' parallel to a (the parallel postulate: there is exactly one).' },
            { vi: 'Vì b\' // a, góc đồng vị của ∠1 tại Q (giữa b\' và c) bằng ∠1 (đã chứng minh ở trên).', en: 'Since b\' // a, the corresponding angle of ∠1 at Q (between b\' and c) equals ∠1 (shown above).' },
            { vi: 'Giả sử ta đo thấy ∠5 = ∠1. Khi đó b và b\' cùng đi qua Q và cùng tạo với tia Qc một góc như nhau, cùng phía.', en: 'Suppose we measure ∠5 = ∠1. Then b and b\' both pass through Q and make the same angle with ray Qc, on the same side.' },
            { vi: 'Chỉ có một đường qua Q tạo với tia Qc góc như vậy, nên b trùng b\', tức b // a.', en: 'Only one line through Q makes that angle with ray Qc, so b is b\', that is, b // a.' }
          ] },
          { type: 'callout', kind: 'myth', text: { vi: '**"Song song là nhìn trong hình thấy chúng không cắt nhau."** Không. Hai đường lệch nhau chỉ 1° hay 2° thì mắt không phân biệt được, nhưng bấm "Thu xa" sẽ thấy chúng cắt nhau ở rất xa (lệch cỡ 10° thì mắt đã thấy xiên rõ). **Song song** nghĩa là không bao giờ cắt nhau, và ta chỉ biết điều đó nhờ lập luận hoặc dấu hiệu góc.', en: '**"Parallel means they do not seem to meet in the picture."** No. Two lines only 1° or 2° apart look parallel to the eye, but press "Zoom out" and you see them meet very far away (at about 10° the tilt is already easy to see). **Parallel** means never meeting, and we know that only from an argument or an angle test.' } },
          { type: 'check', question: { id: 'c-sign', type: 'mcq',
            prompt: { vi: 'Thợ đo được hai góc so le trong ∠3 = 70° và ∠5 = 70° (dụng cụ chính xác). Kết luận nào đúng?', en: 'A builder measures the alternate interior angles ∠3 = 70° and ∠5 = 70° (with an accurate tool). Which conclusion is correct?' },
            options: [
              { text: { vi: 'a // b, theo dấu hiệu nhận biết hai đường thẳng song song.', en: 'a // b, by the test for parallel lines.' }, correct: true, feedback: { vi: 'Một cặp so le trong bằng nhau đủ để kết luận a // b, không cần kéo dài.', en: 'One equal pair of alternate interior angles is enough to conclude a // b, with no extending needed.' } },
              { text: { vi: 'Chưa kết luận được, phải kéo dài a và b thật xa xem có cắt nhau không.', en: 'No conclusion yet: we must extend a and b far away to see whether they meet.' }, feedback: { vi: 'Không cần. Chính dấu hiệu góc cho ta biết trước kết quả của việc kéo dài vô tận.', en: 'Not needed. The angle test tells us in advance what endless extending would show.' } },
              { text: { vi: 'Chỉ biết hai góc bằng nhau, không suy ra gì về a và b.', en: 'We only know two angles are equal; nothing follows about a and b.' }, feedback: { vi: 'Đây chính là điều dấu hiệu cho phép: góc so le trong bằng nhau thì hai đường song song.', en: 'That is exactly what the test allows: equal alternate interior angles mean parallel lines.' } }
            ],
            explain: { vi: 'Dấu hiệu đi từ góc bằng nhau ra song song. Tính chất đi từ song song ra góc bằng nhau. Hai chiều này khác nhau.', en: 'The test: equal angles ⇒ parallel. The property: parallel ⇒ equal angles. Two different directions.' } } }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: { vi: 'Sơ đồ: một đường cắt hai đường tạo tám góc. Hai ô tên góc: so le trong (chữ Z) và đồng vị (chữ F). Hai ô dưới: tính chất (song song thì góc bằng nhau) và dấu hiệu (góc bằng nhau thì song song), hai chiều khác nhau.', en: 'Diagram: one line cutting two lines makes eight angles. Two boxes naming pairs: alternate interior (Z) and corresponding (F). Two boxes below: the property (parallel means equal angles) and the test (equal angles mean parallel), two different directions.' },
          caption: { vi: 'Cả bài trong một hình.', en: 'The whole lesson in one picture.' } },
        keyPoints: [
          { vi: 'Góc so le trong nằm giữa a và b, ở hai phía khác nhau của c (chữ Z). Góc đồng vị có cùng vị trí ở hai chỗ cắt (chữ F).', en: 'Alternate interior angles: between a and b, on opposite sides of c (Z). Corresponding angles: the same position at the two crossings (F).' },
          { vi: 'Theo tính chất, nếu a // b thì các cặp so le trong bằng nhau, các cặp đồng vị bằng nhau, và hai góc trong cùng phía bù nhau.', en: 'Property: if a // b then alternate pairs are equal, corresponding pairs are equal, and co-interior angles add to 180°.' },
          { vi: 'Theo dấu hiệu, nếu một cặp so le trong (hoặc đồng vị) bằng nhau thì a // b. Đây là chiều ngược lại của tính chất.', en: 'Test: if one pair of alternate (or corresponding) angles is equal then a // b. This is the reverse direction of the property.' },
          { vi: 'Góc đồng vị bằng nhau vì cụm góc trượt dọc c thì khít lên nhau. Góc so le trong bằng nhau vì cùng bằng một góc đồng vị, nhờ góc đối đỉnh.', en: 'Corresponding angles are equal because the cluster slides along c and fits; alternate angles are equal because both equal a corresponding angle via a vertical angle.' },
          { vi: 'Đừng dùng hình vẽ để "chứng minh" song song, vì hai đường lệch rất ít vẫn trông song song.', en: 'Never use a drawing to "prove" parallel: two lines slightly off still look parallel.' }
        ],
        links: [
          { lesson: 'm7-angles', note: { vi: 'Bài này dùng góc đối đỉnh (∠3 = ∠1) và góc kề bù (∠6 = 180° − ∠5) để đi từ góc đồng vị sang góc so le trong và các góc còn lại.', en: 'We used vertical angles (∠3 = ∠1) and supplementary angles (∠6 = 180° − ∠5) to move from corresponding angles to alternate angles and the rest.' } }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-recog-z', type: 'mcq', kind: 'explain',
            figure: { svg: figRecogZ, alt: { vi: 'Hình bị xoay 90° và có thêm một đường nét đứt nhiễu. Hai góc x và y được tô xanh nằm giữa hai đường song song, ở hai phía khác nhau của đường cắt.', en: 'A figure turned 90° with a distracting dashed line. Angles x and y, shaded blue, lie between the two parallel lines on opposite sides of the cutting line.' } },
            prompt: { vi: 'Hai góc x và y trong hình (đã bị xoay, có thêm đường nét đứt không liên quan) là cặp góc nào?', en: 'Which kind of pair are angles x and y in this figure (turned, with an unrelated dashed line)?' },
            options: [
              { text: { vi: 'So le trong', en: 'Alternate interior' }, correct: true, feedback: { vi: 'Cả hai nằm giữa hai đường và ở hai phía khác nhau của đường cắt, đó là chữ Z bị xoay. Đường nét đứt không tham gia nên con bỏ qua.', en: 'Both lie between the two lines and on opposite sides of the cutting line: a Z (turned). The dashed line takes no part, so ignore it.' } },
              { text: { vi: 'Đồng vị', en: 'Corresponding' }, feedback: { vi: 'Góc đồng vị phải cùng phía của đường cắt và cùng vị trí (một góc nằm trong, một góc nằm ngoài). Ở đây cả hai đều nằm giữa hai đường.', en: 'Corresponding angles are on the same side of the cutting line, one inside and one outside. Here both are between the two lines.' } },
              { text: { vi: 'Trong cùng phía', en: 'Co-interior' }, feedback: { vi: 'Trong cùng phía thì hai góc ở **cùng** một phía của đường cắt. Hai góc này ở hai phía khác nhau.', en: 'Co-interior angles are on the SAME side of the cutting line. These two are on opposite sides.' } }
            ],
            explain: { vi: 'Con hỏi lần lượt hai điều. Hai góc có nằm giữa hai đường không (trong)? Có ở hai phía khác nhau của đường cắt không (so le)? Xoay hình thì câu trả lời vẫn vậy.', en: 'Ask in turn: between the two lines (interior)? On opposite sides of the cutting line (alternate)? Turning the figure does not change the answer.' } },

          { id: 'p-recog-f', type: 'mcq', kind: 'explain',
            figure: { svg: figRecogF, alt: { vi: 'Hình bị lật và có thêm đường nét đứt. Hai góc x và y tô cam: sau khi lật, cả hai cùng ở phía trên bên phải của hai chỗ cắt.', en: 'A flipped figure with a dashed distraction. Angles x and y, shaded orange, are both upper right after the flip, the same position at the two crossings.' } },
            prompt: { vi: 'Hai góc x và y tô cam là cặp góc nào?', en: 'Which kind of pair are the orange angles x and y?' },
            options: [
              { text: { vi: 'Đồng vị', en: 'Corresponding' }, correct: true, feedback: { vi: 'Hai góc cùng vị trí ở hai chỗ cắt và cùng phía của đường cắt, đó là chữ F bị lật. Một góc nằm giữa hai đường, một góc nằm phía ngoài.', en: 'The same position at the two crossings, on the same side of the cutting line: an F (flipped). One is between the lines, the other outside.' } },
              { text: { vi: 'So le trong', en: 'Alternate interior' }, feedback: { vi: 'So le trong thì cả hai nằm giữa hai đường và ở hai phía khác nhau. Ở đây một góc nằm ngoài.', en: 'Alternate interior angles are both between the lines, on opposite sides. Here one angle is outside.' } },
              { text: { vi: 'Hai góc kề bù', en: 'A linear pair' }, feedback: { vi: 'Kề bù cần chung đỉnh. Hai góc này ở hai đỉnh khác nhau (P và Q).', en: 'A linear pair needs a shared vertex. These angles have different vertices (P and Q).' } }
            ],
            explain: { vi: 'Đồng vị nghĩa là "cùng một chỗ" ở hai ngã cắt. Lật hay xoay hình thì chữ F vẫn là chữ F.', en: 'Corresponding = "the same spot" at the two crossings. Flip or turn the figure and the F is still an F.' } },

          { id: 'p-reverse', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Đề cho hai đường a, b bị c cắt và ∠3 = 70°, ngoài ra không nói gì thêm. Nam thấy a, b trông song song nên viết: "Vì hai góc so le trong bằng nhau nên ∠5 = ∠3 = 70°." Nam sai ở đâu?', en: 'The problem gives lines a and b cut by c and ∠3 = 70°, nothing more. Nam writes: "Alternate interior angles are equal, so ∠5 = ∠3 = 70°." (Nam thinks a and b look parallel.) What is wrong?' },
            options: [
              { text: { vi: 'Đề chưa cho a // b, và "trông song song" không phải bằng chứng.', en: 'The problem does not say a // b, and "looks parallel" is no evidence.' }, correct: true, feedback: { vi: 'Đúng. Nam dùng tính chất (song song ⇒ góc bằng nhau) khi chưa có điều kiện của nó. Trên thanh trượt, b lệch 1° là mắt không thấy mà góc đã khác.', en: 'Right. Nam used the property (parallel ⇒ equal angles) without its condition. With the slider, a 1° tilt is invisible yet the angles already differ.' } },
              { text: { vi: 'Chỉ góc đồng vị mới bằng nhau, còn so le trong thì không bằng.', en: 'Only corresponding angles can be equal; alternate interior angles cannot.' }, feedback: { vi: 'Khi a // b, cả so le trong lẫn đồng vị đều bằng nhau. Lỗi không nằm ở tên góc mà ở điều kiện song song.', en: 'When a // b, both alternate and corresponding angles are equal. The mistake is not the name of the angles but the missing parallel condition.' } },
              { text: { vi: 'Nam không sai, vì hai góc so le trong lúc nào cũng bằng nhau.', en: 'Nam is not wrong: alternate interior angles are always equal.' }, feedback: { vi: 'Con thử nghiêng b đi 15°, hai góc so le trong sẽ lệch nhau 15°. Vậy chúng không "luôn" bằng nhau.', en: 'Counter-example: tilt b by 15° and the alternate interior angles differ by 15°. They are not "always" equal.' } },
              { text: { vi: 'Nam sai vì phải lấy ∠5 = 180° − 70° = 110°, không phải 70°.', en: 'Nam is wrong: it should be ∠5 = 180° − 70° = 110°, not 70°.' }, feedback: { vi: '∠5 = 110° có thể xảy ra, nhưng không suy ra được từ đề. ∠3 và ∠5 không kề nhau (khác đỉnh) nên không có lí do để lấy 180° trừ đi, mà đề cũng chưa cho a // b.', en: '∠5 = 110° is possible, but it does not follow from the given facts: ∠3 and ∠5 are not neighbours (different vertices), so there is no basis for subtracting from 180°, and a // b is not given either.' } }
            ],
            explain: { vi: 'Con luôn tự hỏi: "Đề có cho a // b không?" Nếu có thì dùng tính chất. Nếu muốn chứng minh a // b thì dùng dấu hiệu.', en: 'Always ask: "Is a // b given?" If yes, use the property; if you want to prove a // b, use the test.' } },

          { id: 'p-whatif5', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Ban đầu a // b, nên ∠3 = ∠5 = 70°. Con xoay b thêm 5° quanh Q (a và c giữ nguyên). Điều nào đúng?', en: 'At first a // b, so ∠3 = ∠5 = 70°. You turn b by 5° about Q (a and c stay put). Which statement is right?' },
            options: [
              { text: { vi: 'Mọi cặp so le trong và đồng vị lệch đúng 5°; chỉ cặp đối đỉnh tại Q còn bằng nhau.', en: 'All alternate and corresponding pairs now differ by exactly 5°; only vertical pairs at the same crossing (like ∠5 and ∠7) are still equal.' }, correct: true, feedback: { vi: 'Đúng. Các góc ở P không đổi, còn mọi góc ở Q đổi đúng 5°. Cặp ở hai chỗ cắt khác nhau thì lệch 5°. Hai góc đối đỉnh ở cùng Q thì vẫn bằng nhau.', en: 'Right. Angles at P do not change, while every angle at Q changes by exactly 5°, so pairs across the two crossings differ by 5°. Vertical angles at the same crossing Q stay equal.' } },
              { text: { vi: 'Góc so le trong vẫn bằng nhau, chỉ các cặp góc đồng vị bị lệch 5°.', en: 'Alternate angles stay equal; only corresponding angles change.' }, feedback: { vi: 'Hai loại cặp này cùng phụ thuộc vào một điều kiện, đó là b có song song với a hay không. Nên chúng hoặc cùng bị lệch, hoặc cùng bằng nhau.', en: 'Both kinds of pairs depend on the same condition (whether b is parallel to a). They are either both equal or both off.' } },
              { text: { vi: 'Cả so le trong và đồng vị vẫn bằng nhau, vì tổng các góc quanh Q vẫn là 360°.', en: 'Alternate and corresponding pairs stay equal because the angles around Q still total 360°.' }, feedback: { vi: 'Tổng 360° quanh một điểm luôn đúng, nhưng nó không nói gì về việc các góc ở P và Q có bằng nhau không.', en: 'The 360° total around a point is always true, but it says nothing about whether the angles at P and Q match.' } },
              { text: { vi: 'Mọi cặp góc ở Q đều lệch nhau 5°, kể cả hai góc đối đỉnh, vì b đã xoay.', en: 'Every pair of angles at Q is now 5° apart, even the vertical angles.' }, feedback: { vi: 'Hai góc đối đỉnh luôn bằng nhau dù hai đường xoay thế nào (bài trước). Chỉ cặp góc ở hai chỗ cắt khác nhau mới lệch.', en: 'Vertical angles are always equal however the lines turn (previous lesson). Only pairs across different crossings differ.' } }
            ],
            explain: { vi: 'Nếu xoay b thêm một góc t thì mọi cặp so le trong và đồng vị đều lệch đúng t, và a, b không còn song song.', en: 'Turn b by an angle t and every alternate/corresponding pair differs by exactly t, and a and b are no longer parallel.' } },

          { id: 'p-connect', type: 'numeric', kind: 'connect',
            figure: { svg: figConnect, alt: { vi: 'Hai đường a // b bị c cắt. ∠1 = 65° tại P; cần tìm ∠6 tại Q (phía trên bên trái).', en: 'Parallel lines a // b cut by c. ∠1 = 65° at P; find ∠6 at Q (upper left).' } },
            prompt: { vi: 'Cho a // b và ∠1 = 65°. Tính ∠6 (đơn vị độ). Gợi ý: con dùng góc đồng vị, rồi dùng góc kề bù ở bài trước.', en: 'Given a // b and ∠1 = 65°, find ∠6 (in degrees). Hint: use corresponding angles, then supplementary angles from the previous lesson.' },
            answer: 115, tolerance: 0, unit: { vi: 'độ', en: 'degrees' },
            commonErrors: [
              { value: 65, feedback: { vi: 'Con đang coi ∠6 bằng ∠1. Nhưng ∠6 không đồng vị với ∠1. ∠6 kề bù với ∠5, còn ∠5 mới đồng vị với ∠1.', en: 'You treated ∠6 as equal to ∠1. But ∠6 is not corresponding to ∠1; it is the supplementary neighbour of ∠5 (which corresponds to ∠1).' } },
              { value: 25, feedback: { vi: 'Con lấy 90° trừ 65°. Hai góc kề bù cộng thành 180°, không phải 90°.', en: 'You did 90° − 65°. A linear pair adds up to 180°, not 90°.' } }
            ],
            wrongFeedback: { vi: 'Trước hết, ∠5 đồng vị với ∠1 và a // b nên ∠5 = 65°. Sau đó, ∠5 và ∠6 kề bù nên ∠6 = 180° − 65°.', en: 'Step 1: ∠5 corresponds to ∠1 and a // b, so ∠5 = 65°. Step 2: ∠5 and ∠6 are a linear pair, so ∠6 = 180° − 65°.' },
            explain: { vi: '∠5 = ∠1 = 65° (đồng vị), ∠6 = 180° − 65° = 115° (kề bù). Hai bài học nối với nhau.', en: '∠5 = ∠1 = 65° (corresponding), ∠6 = 180° − 65° = 115° (linear pair). The two lessons link up.' } },

          { id: 'p-compute', type: 'numeric', kind: 'compute',
            figure: { svg: figCompute, alt: { vi: 'Hai thanh a, b bị c cắt. Đo được hai góc so le trong ∠3 = 72° và ∠5 = 75°.', en: 'Bars a and b cut by c. The alternate interior angles measure ∠3 = 72° and ∠5 = 75°.' } },
            prompt: { vi: 'Đo được ∠3 = 72° và ∠5 = 75° (so le trong). Hai thanh a và b lệch nhau bao nhiêu độ?', en: 'You measure ∠3 = 72° and ∠5 = 75° (alternate interior). By how many degrees are bars a and b off from being parallel?' },
            answer: 3, tolerance: 0, unit: { vi: 'độ', en: 'degrees' },
            commonErrors: [
              { value: 147, feedback: { vi: 'Con cộng hai góc. Nhưng độ lệch là hiệu của hai góc so le trong, không phải tổng.', en: 'You added the angles. But the deviation is the difference of the alternate angles, not the sum.' } },
              { value: 0, feedback: { vi: 'Hai góc không bằng nhau nên a, b không song song, vì vậy độ lệch khác 0.', en: 'The angles are not equal, so a and b are not parallel; the deviation is not 0.' } }
            ],
            wrongFeedback: { vi: 'Nếu a // b thì hai góc so le trong bằng nhau. Chúng lệch nhau bao nhiêu thì hai đường lệch nhau bấy nhiêu.', en: 'If a // b the alternate angles are equal. Whatever they differ by is how far the lines are from parallel.' },
            explain: { vi: '75° − 72° = 3°. Hai thanh không song song, nên kéo dài đủ xa thì chúng sẽ cắt nhau.', en: '75° − 72° = 3°. The bars are not parallel; extended far enough they will meet.' } },

          { id: 'p-multi', type: 'multi', kind: 'explain',
            prompt: { vi: 'Cho a // b bị c cắt, c không vuông góc với a (đánh số như trong bài). Chọn **tất cả** khẳng định đúng.', en: 'Given a // b cut by c, with c not perpendicular to a (numbered as in the lesson). Choose **all** the true statements.' },
            options: [
              { text: { vi: '∠3 = ∠5 (so le trong)', en: '∠3 = ∠5 (alternate interior)' }, correct: true, feedback: { vi: 'Đúng, vì a // b nên so le trong bằng nhau.', en: 'True: a // b, so alternate interior angles are equal.' } },
              { text: { vi: '∠2 = ∠6 (đồng vị)', en: '∠2 = ∠6 (corresponding)' }, correct: true, feedback: { vi: 'Đúng, vì ∠2 và ∠6 cùng vị trí (trên trái) nên bằng nhau.', en: 'True: ∠2 and ∠6 are in the same position (upper left), so they are equal.' } },
              { text: { vi: '∠3 + ∠6 = 180° (trong cùng phía)', en: '∠3 + ∠6 = 180° (co-interior)' }, correct: true, feedback: { vi: 'Đúng, vì ∠3 = ∠5 và ∠5 + ∠6 = 180° (kề bù) nên ∠3 + ∠6 = 180°.', en: 'True: ∠3 = ∠5 and ∠5 + ∠6 = 180° (linear pair), so ∠3 + ∠6 = 180°.' } },
              { text: { vi: '∠3 = ∠6 (trong cùng phía)', en: '∠3 = ∠6 (co-interior)' }, feedback: { vi: 'Hai góc trong cùng phía cộng thành 180°, chỉ bằng nhau khi cùng là 90°.', en: 'Co-interior angles add to 180°; they are equal only when both are 90°.' } },
              { text: { vi: '∠4 = ∠5', en: '∠4 = ∠5' }, feedback: { vi: '∠4 và ∠5 là hai góc trong cùng phía, cộng thành 180°. Chúng bằng nhau chỉ khi đường c vuông góc.', en: '∠4 and ∠5 are co-interior angles that add to 180°. They are equal only if c is perpendicular.' } }
            ],
            explain: { vi: 'Khi a // b, các cặp so le trong bằng nhau, các cặp đồng vị bằng nhau, và các cặp trong cùng phía bù nhau (tổng 180°).', en: 'When a // b: alternate pairs are equal, corresponding pairs are equal, co-interior pairs add to 180°.' } }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: { vi: 'Hai đường song song có ở khắp nơi, như thanh ray, bậc thang, kệ sách, vạch kẻ đường. Con hãy dùng đúng chiều của mệnh đề. Khi đã biết song song thì dùng **tính chất**. Khi muốn kiểm tra xem có song song không thì dùng **dấu hiệu**.', en: 'Parallel lines are everywhere: rails, stair steps, shelves, road markings. Use the right direction: the **property** when parallel is known, the **test** when you want to check.' },
        figure: { svg: figRail, alt: { vi: 'Hai thanh ray a, b gần nằm ngang, thanh tà vẹt c gần thẳng đứng cắt cả hai. Hai góc đồng vị đo được 88° tại P và 90° tại Q.', en: 'Two rails a, b nearly horizontal, and a sleeper c nearly vertical cutting both. The corresponding angles measure 88° at P and 90° at Q.' } },
        questions: [
          { id: 'a-rail', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Thợ đặt hai thanh ray a, b và dùng dụng cụ chính xác đo hai góc đồng vị với thanh tà vẹt c và được 88° và 90°. Kết luận đúng là gì?', en: 'A worker lays two rails a and b and uses an accurate tool to measure the corresponding angles with the sleeper c: 88° and 90°. What is the right conclusion?' },
            options: [
              { text: { vi: 'Hai ray không song song (lệch 2°), kéo dài đủ xa sẽ cắt nhau, cần chỉnh lại.', en: 'The rails are not parallel (2° off); left like this and extended far enough they would meet, so they need adjusting.' }, correct: true, feedback: { vi: 'Đồng vị không bằng nhau nên a, b không song song. Lệch 2° thì mắt khó thấy nhưng tàu thì "thấy".', en: 'Corresponding angles are not equal, so a and b are not parallel. 2° is hard for the eye, but a train will notice.' } },
              { text: { vi: 'Hai ray song song, vì 88° và 90° chỉ khác nhau một chút, đo thế là chính xác rồi.', en: 'The rails are parallel, because 88° and 90° differ only slightly, which is accurate enough.' }, feedback: { vi: '"Gần bằng" không phải "bằng". Dấu hiệu song song đòi hỏi hai góc bằng nhau. Chỉ cần lệch 1° là hai đường sẽ cắt nhau ở đâu đó.', en: '"Nearly equal" is not "equal". The test needs the angles equal; even 1° off and the lines meet somewhere.' } },
              { text: { vi: 'Chưa kết luận được, phải đo thêm độ dài hai ray và khoảng cách giữa chúng.', en: 'Nothing can be said yet; we must also measure the rail lengths and the gap between them.' }, feedback: { vi: 'Độ dài không liên quan đến việc song song. Chỉ cần cặp góc đồng vị (hoặc so le trong).', en: 'Length is irrelevant to being parallel. One pair of corresponding (or alternate) angles is enough.' } }
            ],
            explain: { vi: 'Đo hai góc đồng vị rồi so: bằng nhau thì song song, lệch bao nhiêu thì hai đường lệch bấy nhiêu.', en: 'Measure two corresponding angles and compare: equal means parallel; the difference is how far off the lines are.' } },

          { id: 'a-shelf', type: 'mcq', kind: 'real-world',
            figure: { svg: figShelf, alt: { vi: 'Kệ sách có hai thanh ngang a // b và thanh chéo c. Góc ∠3 = 50° tại P; cần tìm ∠5 tại Q.', en: 'A bookshelf with two parallel shelves a // b and a diagonal bar c. ∠3 = 50° at P; find ∠5 at Q.' } },
            prompt: { vi: 'Kệ sách có hai thanh ngang a // b và một thanh chéo c. Góc ∠3 = 50°. Góc ∠5 (so le trong với ∠3) là bao nhiêu và vì sao?', en: 'A bookshelf has two parallel shelves a // b and a diagonal bar c. ∠3 = 50°. How big is ∠5 (alternate interior to ∠3) and why?' },
            options: [
              { text: { vi: '50°, vì a // b nên hai góc so le trong bằng nhau.', en: '50°, because a // b so alternate interior angles are equal.' }, correct: true, feedback: { vi: 'Đã biết a // b nên dùng tính chất: so le trong bằng nhau.', en: 'a // b is given, so use the property: alternate interior angles are equal.' } },
              { text: { vi: '130°, vì a // b nên ∠3 và ∠5 phải bù nhau, cộng thành 180°.', en: '130°, because a // b makes ∠3 and ∠5 supplementary, adding to 180°.' }, feedback: { vi: 'Hai góc bù nhau là trong cùng phía (∠3 với ∠6). ∠3 và ∠5 là so le trong nên bằng nhau.', en: 'The supplementary pair is the co-interior one (∠3 with ∠6). ∠3 and ∠5 are alternate interior, so equal.' } },
              { text: { vi: 'Không tính được, vì chưa biết độ dài thanh chéo c và khoảng cách a, b.', en: 'It cannot be found without the length of the diagonal bar c and the gap between a and b.' }, feedback: { vi: 'Số đo góc không phụ thuộc độ dài cạnh. Chỉ cần a // b và ∠3.', en: 'An angle does not depend on the length of its sides. a // b and ∠3 are enough.' } }
            ],
            explain: { vi: 'Khi đã biết song song, ta dùng tính chất so le trong bằng nhau, rồi dùng kề bù và đối đỉnh để tìm các góc còn lại.', en: 'Knowing parallel, use the property: alternate interior angles are equal, then use supplementary and vertical angles for the rest.' } },

          { id: 'a-eye', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Hai vạch kẻ trên đường "trông" song song. Cách kiểm tra ngắn nhất bằng thước đo góc mà không kéo dài vạch là gì?', en: 'Two painted road lines "look" parallel. What is the shortest way to check with a protractor without extending them?' },
            options: [
              { text: { vi: 'Vẽ một đường cắt ngang cả hai, đo một cặp so le trong (hoặc đồng vị) rồi so.', en: 'Draw a line cutting both, measure one alternate interior (or corresponding) pair, then compare.' }, correct: true, feedback: { vi: 'Hai góc bằng nhau (trong sai số của thước đo) thì song song; lệch rõ rệt thì không. Chỉ một cặp là đủ, không cần kéo dài.', en: 'Equal within the protractor\'s error means parallel; a clear difference means not. One pair is enough; no extending needed.' } },
              { text: { vi: 'Đứng thật xa nhìn dọc theo hai vạch xem chúng có hội tụ về một điểm không.', en: 'Stand far away and look along the lines to see whether they seem to meet at a point.' }, feedback: { vi: 'Mắt không phân biệt được độ lệch 1° hay 2°, nên cách này không đủ tin cậy.', en: 'The eye cannot tell 1° or 2° off, so this is not reliable.' } },
              { text: { vi: 'Đo khoảng cách giữa hai vạch ở một chỗ, nếu đủ rộng như một làn xe thì song song.', en: 'Measure the distance between the lines at one place; if it is as wide as a traffic lane they are parallel.' }, feedback: { vi: 'Đo ở **một** chỗ không cho biết gì. Phải đo ở nhiều chỗ, và vẫn khó. Dấu hiệu góc nhanh hơn nhiều.', en: 'Measuring at ONE place says nothing. You would need many places, and it is still hard. The angle test is much quicker.' } }
            ],
            explain: { vi: 'Dấu hiệu góc biến câu hỏi "kéo dài mãi" thành phép đo hai góc ngay chỗ ta đứng. Nhưng con nhớ là thước đo luôn có sai số nhỏ.', en: 'The angle test turns the "extend forever" question into measuring two angles right where you stand; remember a protractor always has a small error.' } }
        ],
        mission: { vi: 'Con lấy một trang vở kẻ ngang (các dòng kẻ song song). Con vẽ một đường thẳng cắt qua hai dòng, rồi dùng thước đo góc đo hai góc so le trong và hai góc đồng vị. Sau đó con vẽ hai đường nghiêng nhau chừng 3° (gần như song song) và cũng đo như vậy. Con rút ra điều gì về tính chất và dấu hiệu?', en: 'Take a page of lined paper (the lines are parallel). Draw a line cutting two lines and measure two alternate interior angles and two corresponding angles with a protractor. Then draw two lines about 3° apart (almost parallel) and measure the same way. What do you learn about the property and the test?' }
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'name-alt', front: { vi: 'Hai góc so le trong nằm ở đâu? Nhận ra chúng bằng hình gì?', en: 'Where are alternate interior angles? What shape helps you spot them?' }, back: { vi: 'Nằm giữa hai đường, ở hai phía khác nhau của cát tuyến. Chúng tạo thành chữ Z (hoặc Z ngược), xoay hay lật vẫn vậy.', en: 'Between the two lines, on opposite sides of the transversal. They form a Z (or mirrored Z); turned or flipped it is the same.' } },
          { id: 'name-corr', front: { vi: 'Hai góc đồng vị là gì? Nhận ra chúng bằng hình gì?', en: 'What are corresponding angles? What shape helps?' }, back: { vi: 'Hai góc cùng vị trí ở hai chỗ cắt (ví dụ cùng ở phía trên bên phải). Chúng tạo thành chữ F.', en: 'Two angles in the same position at the two crossings (for example both upper right). They form an F.' } },
          { id: 'property', front: { vi: 'Tính chất của hai đường thẳng song song bị cát tuyến cắt là gì?', en: 'What is the property of two parallel lines cut by a transversal?' }, back: { vi: 'Nếu a // b thì các cặp so le trong bằng nhau, các cặp đồng vị bằng nhau, các cặp trong cùng phía bù nhau (tổng 180°).', en: 'If a // b: alternate interior angles are equal, corresponding angles are equal, co-interior angles add to 180°.' } },
          { id: 'test', front: { vi: 'Dấu hiệu nhận biết hai đường thẳng song song là gì? Khác gì tính chất?', en: 'What is the test for parallel lines? How is it different from the property?' }, back: { vi: 'Nếu một cặp so le trong (hoặc đồng vị) bằng nhau thì a // b. Dấu hiệu ngược chiều với tính chất, tức là góc bằng nhau ⇒ song song.', en: 'If one pair of alternate (or corresponding) angles is equal then a // b. It runs the opposite way to the property: equal angles ⇒ parallel.' } },
          { id: 'slide', front: { vi: 'Vì sao góc đồng vị bằng nhau khi a // b? Hãy giải thích bằng hình "trượt".', en: 'Why are corresponding angles equal when a // b? (use the "slide" picture)' }, back: { vi: 'Trượt cụm góc ở P dọc cát tuyến xuống Q. Vì qua Q chỉ có một đường song song với a, nên b trùng với đường đó và cụm góc khít vào các góc ở Q.', en: 'Slide the cluster at P along the transversal down to Q. Only one line through Q is parallel to a, so b is that line and the cluster fits.' } },
          { id: 'alt-from-corr', front: { vi: 'Làm sao suy ra so le trong bằng nhau từ đồng vị?', en: 'How do you get alternate angles equal from corresponding angles?' }, back: { vi: '∠3 = ∠1 (đối đỉnh) và ∠1 = ∠5 (đồng vị), nên ∠3 = ∠5.', en: '∠3 = ∠1 (vertical) and ∠1 = ∠5 (corresponding), so ∠3 = ∠5.' } },
          { id: 'myth-always', front: { vi: 'So le trong có luôn bằng nhau không? Nếu b nghiêng thêm t° thì sao?', en: 'Are alternate interior angles always equal? What if b is tilted by t°?' }, back: { vi: 'Không, chỉ khi a // b. Nếu b nghiêng thêm t° thì hai góc lệch nhau đúng t°.', en: 'No, only when a // b. If b is tilted by t°, the two angles differ by exactly t°.' } },
          { id: 'myth-look', front: { vi: 'Hai đường "trông song song" trong hình có chắc song song không?', en: 'Do two lines that "look parallel" in a drawing have to be parallel?' }, back: { vi: 'Không. Hai đường lệch 1° vẫn trông song song nhưng sẽ cắt nhau rất xa. Phải dùng dấu hiệu góc.', en: 'No. Lines 1° apart still look parallel but meet very far away. Use the angle test.' } },
          { id: 'postulate', front: { vi: 'Phát biểu tiên đề Euclid về đường thẳng song song.', en: 'State the parallel postulate.' }, back: { vi: 'Qua một điểm nằm ngoài một đường thẳng, có đúng một đường thẳng song song với đường thẳng đó.', en: 'Through a point not on a line, there is exactly one line parallel to that line.' } },
          { id: 'link-angles', front: { vi: 'Hai điều của bài "Góc kề bù, góc đối đỉnh" được dùng ở đâu trong bài này?', en: 'Where did this lesson use the two facts from "Supplementary and vertical angles"?' }, back: { vi: 'Góc đối đỉnh giúp đổi ∠1 thành ∠3 để có cặp so le trong. Góc kề bù giúp tìm ∠6 = 180° − ∠5 từ ∠5.', en: 'Vertical: turn ∠1 into ∠3 to get alternate angles. Supplementary: from ∠5 find ∠6 = 180° − ∠5.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
