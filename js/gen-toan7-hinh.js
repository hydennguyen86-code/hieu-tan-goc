/* Mẫu câu sinh theo tham số cho Toán 7, nhóm "hình" (hình học, câu tính số đo, KHÔNG hình vẽ). KL.gen, js/gen.js.
 * Kỹ năng và bài:
 *   ang-pair, ang-bisect (m7-angles): góc kề bù, đối đỉnh; tia phân giác.
 *   par-pairs (m7-parallel): hai đường thẳng song song bị cắt bởi một cát tuyến (góc so le trong, đồng vị, trong cùng phía).
 *   cong-sum (m7-congruent-triangles): góc thứ ba của tam giác, góc ngoài.
 *   rt-angle (m7-right-triangle-congruence): hai góc nhọn của tam giác vuông.
 *   iso-angle (m7-isosceles): góc đáy và góc ở đỉnh của tam giác cân.
 *   tri-ineq (m7-triangle-sides): độ dài cạnh thứ ba (lớn nhất, nhỏ nhất, số giá trị nguyên).
 *   tm-centroid (m7-triangle-medians-bisectors): AG = 2/3 AM, GM = 1/3 AM.
 *   box-cube (m7-prisms, Bài 36): thể tích, diện tích xung quanh hình hộp chữ nhật và hình lập phương.
 *   prism-volume, prism-faces (m7-prisms, Bài 37): thể tích lăng trụ đứng tam giác, tứ giác; số mặt, cạnh, đỉnh.
 * Số đo góc nguyên độ, tam giác luôn tồn tại thật. Đáp số luôn là số nguyên. Mỗi lỗi sai là một lỗi điển hình của kỹ năng.
 * Cách đánh số góc ∠1 … ∠8 như bài m7-parallel: ∠1–∠4 ở P, ∠5–∠8 ở Q; (3,5), (4,6) so le trong; (k, k+4) đồng vị; (4,5), (3,6) trong cùng phía.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.gen) return;
  var G = KL.gen;
  function q(vi, en) { return { vi: vi, en: en }; }
  function E(code, value, vi, en) { return { code: code, value: value, feedback: q(vi, en) }; }
  function dv(x) { return G.dec(x).vi; }
  function de(x) { return G.dec(x).en; }
  /** Lời giải: các bước, rồi "Đáp số: <số>." (khớp quy ước SPEC: kết thúc bằng đáp số). */
  function X(vi, en, ans) { return q(vi + ' Đáp số: ' + dv(ans) + '.', en + ' Answer: ' + de(ans) + '.'); }
  var DEG = q('°', '°'), CM = q('cm', 'cm'), CM2 = q('cm²', 'cm²'), CM3 = q('cm³', 'cm³');
  function skipRight(a) { return a >= 90 ? a + 1 : a; }   // bỏ 90 để "bằng nhau" và "bù nhau" khác nhau
  var TRI = [['A', 'B', 'C'], ['D', 'E', 'F'], ['M', 'N', 'P'], ['X', 'Y', 'Z']];

  /* ====================== ang-pair (m7-angles) ====================== */
  var ANG_SETS = [['x', 'O', 'y', 'z'], ['m', 'O', 'n', 't'], ['a', 'I', 'b', 'c']];

  G.define({ id: 't7h-supp', lesson: 'm7-angles', skill: 'ang-pair', level: 1, num: 'real',
    make: function (r) {
      var s = r.pick(ANG_SETS), a = skipRight(r.int(20, 159)), ans = 180 - a;
      var xy = '∠' + s[0] + s[1] + s[2], yz = '∠' + s[2] + s[1] + s[3];
      return {
        prompt: q('Hai góc ' + xy + ' và ' + yz + ' kề bù. Biết ' + xy + ' = ' + a + '°. Tính ' + yz + '.',
          'Angles ' + xy + ' and ' + yz + ' are a linear pair (adjacent supplementary angles). ' + xy + ' = ' + a + '°. Find ' + yz + '.'),
        answer: ans, unit: DEG,
        errors: [
          E('sub-360', 360 - a, 'Con lấy 360° trừ đi. Hai góc kề bù có tổng 180°, không phải 360°.', 'You took the angle from 360°. A linear pair adds up to 180°, not 360°.'),
          E('equal', a, 'Con cho hai góc bằng nhau. Kề bù thì cộng lại 180°, nên góc kia là 180° − ' + a + '°.', 'You made the two angles equal. A linear pair adds up to 180°, so the other is 180° − ' + a + '°.')
        ],
        wrongFeedback: q('Hai góc kề bù có tổng 180°. Lấy 180° trừ góc đã cho.', 'A linear pair adds up to 180°. Take the given angle from 180°.'),
        explain: X('Hai góc kề bù có tổng 180°: ' + yz + ' = 180° − ' + a + '° = ' + ans + '°.', 'A linear pair sums to 180°: ' + yz + ' = 180° − ' + a + '° = ' + ans + '°.', ans)
      };
    } });

  var LINE_NAMES = [['x', 'y'], ['m', 'n'], ['a', 'b']];
  G.define({ id: 't7h-vert-sum', lesson: 'm7-angles', skill: 'ang-pair', level: 2, num: 'real',
    make: function (r) {
      var s = r.pick(LINE_NAMES), h = skipRight(r.int(20, 159)), b = 2 * h, ans = 180 - h, P = '′';
      var x = s[0], y = s[1], xp = x + P, yp = y + P;
      var xy = '∠' + x + 'O' + y, xpyp = '∠' + xp + 'O' + yp, xyp = '∠' + x + 'O' + yp;
      var errors = [E('vertical', h, 'Con tìm ra ' + xy + ' = ' + h + '° rồi dừng. Đề hỏi ' + xyp + ', kề bù với ' + xy + ', nên còn phải lấy 180° trừ.', 'You found ' + xy + ' = ' + h + '° and stopped. The question asks for ' + xyp + ', which is supplementary to ' + xy + ', so subtract from 180° too.')];
      if (b < 180) errors.push(E('no-halve', 180 - b, 'Con lấy 180° trừ cả tổng ' + b + '°. Hai góc đối đỉnh bằng nhau, nên mỗi góc là ' + b + '° : 2 trước.', 'You took the whole sum ' + b + '° from 180°. Vertical angles are equal, so first halve: each is ' + b + '° ÷ 2.'));
      return {
        prompt: q('Hai đường thẳng ' + x + xp + ' và ' + y + yp + ' cắt nhau tại O. Biết ' + xy + ' + ' + xpyp + ' = ' + b + '°. Tính ' + xyp + '.',
          'Lines ' + x + xp + ' and ' + y + yp + ' meet at O. ' + xy + ' + ' + xpyp + ' = ' + b + '°. Find ' + xyp + '.'),
        answer: ans, unit: DEG, errors: errors,
        wrongFeedback: q('Hai góc đối đỉnh bằng nhau. Chia đôi tổng trước, rồi dùng góc kề bù.', 'Vertical angles are equal. Halve the sum first, then use the linear pair.'),
        explain: X(xy + ' và ' + xpyp + ' đối đỉnh nên bằng nhau: mỗi góc ' + b + '° : 2 = ' + h + '°. ' + xyp + ' kề bù với ' + xy + ': 180° − ' + h + '° = ' + ans + '°.',
          xy + ' and ' + xpyp + ' are vertical, so equal: each is ' + b + '° ÷ 2 = ' + h + '°. ' + xyp + ' is supplementary to ' + xy + ': 180° − ' + h + '° = ' + ans + '°.', ans)
      };
    } });

  G.define({ id: 't7h-supp-diff', lesson: 'm7-angles', skill: 'ang-pair', level: 3, num: 'real',
    make: function (r) {
      var s = r.pick(ANG_SETS), dd = 2 * r.int(5, 75), big = r.next() < 0.5;
      var small = (180 - dd) / 2, large = (180 + dd) / 2, ans = big ? large : small;
      var xy = '∠' + s[0] + s[1] + s[2], yz = '∠' + s[2] + s[1] + s[3], ask = big ? xy : yz;
      return {
        prompt: q('Hai góc ' + xy + ' và ' + yz + ' kề bù, ' + xy + ' lớn hơn ' + yz + ' là ' + dd + '°. Tính ' + ask + '.',
          'Angles ' + xy + ' and ' + yz + ' are a linear pair, and ' + xy + ' is ' + dd + '° bigger than ' + yz + '. Find ' + ask + '.'),
        answer: ans, unit: DEG,
        errors: [
          E('other-angle', big ? small : large, 'Con tính ra góc còn lại rồi. Đọc lại xem đề hỏi góc nào.', 'You found the other angle. Re-read which angle the question asks for.'),
          E('no-halve', big ? 180 + dd : 180 - dd, 'Con chưa chia đôi. 180° ' + (big ? '+' : '−') + ' ' + dd + '° là hai lần góc cần tìm, còn phải chia 2.', 'You did not halve. 180° ' + (big ? '+' : '−') + ' ' + dd + '° is twice the angle, so divide by 2.')
        ],
        wrongFeedback: q('Hai góc có tổng 180° và hiệu ' + dd + '°. Hai lần góc nhỏ = 180° − ' + dd + '°.', 'The angles sum to 180° and differ by ' + dd + '°. Twice the small angle = 180° − ' + dd + '°.'),
        explain: X('Hai lần góc nhỏ = 180° − ' + dd + '° = ' + (180 - dd) + '°, góc nhỏ = ' + small + '°, góc lớn = ' + small + '° + ' + dd + '° = ' + large + '°.',
          'Twice the small angle = 180° − ' + dd + '° = ' + (180 - dd) + '°, small = ' + small + '°, large = ' + small + '° + ' + dd + '° = ' + large + '°.', ans)
      };
    } });

  /* ====================== ang-bisect (m7-angles) ====================== */
  G.define({ id: 't7h-bis-half', lesson: 'm7-angles', skill: 'ang-bisect', level: 1, num: 'real',
    make: function (r) {
      var s = r.pick(ANG_SETS), h = r.int(10, 85), n = 2 * h;
      var xy = '∠' + s[0] + s[1] + s[2], xz = '∠' + s[0] + s[1] + s[3];
      return {
        prompt: q('Tia ' + s[1] + s[3] + ' là tia phân giác của ' + xy + '. Biết ' + xy + ' = ' + n + '°. Tính ' + xz + '.',
          'Ray ' + s[1] + s[3] + ' bisects ' + xy + '. ' + xy + ' = ' + n + '°. Find ' + xz + '.'),
        answer: h, unit: DEG,
        errors: [
          E('no-halve', n, 'Con lấy luôn cả góc ' + n + '°. Tia phân giác chia góc thành hai góc bằng nhau, nên phải chia đôi.', 'You gave the whole angle ' + n + '°. A bisector splits it into two equal parts, so halve it.'),
          E('double', 2 * n, 'Con nhân đôi. Phân giác chia nhỏ góc ra chứ không làm góc to lên.', 'You doubled. A bisector cuts the angle smaller; it does not make it bigger.')
        ],
        wrongFeedback: q('Phân giác chia góc làm hai phần bằng nhau. Lấy cả góc chia 2.', 'A bisector makes two equal parts. Divide the whole angle by 2.'),
        explain: X(xz + ' = ' + xy + ' : 2 = ' + n + '° : 2 = ' + h + '°.', xz + ' = ' + xy + ' ÷ 2 = ' + n + '° ÷ 2 = ' + h + '°.', h)
      };
    } });

  G.define({ id: 't7h-bis-double', lesson: 'm7-angles', skill: 'ang-bisect', level: 1, num: 'real',
    make: function (r) {
      var s = r.pick(ANG_SETS), h = r.int(10, 85), ans = 2 * h;
      var xy = '∠' + s[0] + s[1] + s[2], xz = '∠' + s[0] + s[1] + s[3];
      return {
        prompt: q('Tia ' + s[1] + s[3] + ' là tia phân giác của ' + xy + '. Biết ' + xz + ' = ' + h + '°. Tính ' + xy + '.',
          'Ray ' + s[1] + s[3] + ' bisects ' + xy + '. ' + xz + ' = ' + h + '°. Find ' + xy + '.'),
        answer: ans, unit: DEG,
        errors: [
          E('forgot-double', h, 'Con mới tìm một nửa. ' + h + '° chỉ là một phần, cả ' + xy + ' gồm hai phần bằng nhau.', 'You gave only one half. ' + h + '° is one part; the whole ' + xy + ' is two equal parts.'),
          E('supplement', 180 - h, 'Con lấy 180° trừ. Ở đây không có góc kề bù, chỉ có tia phân giác, nên nhân đôi.', 'You took it from 180°. There is no linear pair here, only a bisector, so double.')
        ],
        wrongFeedback: q('Phân giác chia góc làm hai phần bằng nhau. Cả góc gấp đôi một phần.', 'A bisector makes two equal parts. The whole angle is twice one part.'),
        explain: X(xy + ' = 2 × ' + xz + ' = 2 × ' + h + '° = ' + ans + '°.', xy + ' = 2 × ' + xz + ' = 2 × ' + h + '° = ' + ans + '°.', ans)
      };
    } });

  G.define({ id: 't7h-bis-supp', lesson: 'm7-angles', skill: 'ang-bisect', level: 3, num: 'real',
    make: function (r) {
      var h = r.int(20, 89), n = 2 * h, ans = 180 - h;
      return {
        prompt: q('Tia Oz là tia phân giác của ∠xOy = ' + n + '°. Tia Ot là tia đối của tia Ox. Tính ∠zOt.',
          'Ray Oz bisects ∠xOy = ' + n + '°. Ray Ot is the opposite ray of Ox. Find ∠zOt.'),
        answer: ans, unit: DEG,
        errors: [
          E('half-only', h, 'Con mới tính ∠xOz = ' + h + '°. ∠zOt kề bù với ∠xOz nên còn phải lấy 180° trừ.', 'You only found ∠xOz = ' + h + '°. ∠zOt is supplementary to ∠xOz, so also subtract from 180°.'),
          E('whole-angle', 180 - n, 'Con lấy 180° trừ cả ∠xOy. Nhưng ∠zOt kề bù với ∠xOz (một nửa), không phải với ∠xOy.', 'You took the whole ∠xOy from 180°. But ∠zOt is supplementary to ∠xOz (the half), not to ∠xOy.')
        ],
        wrongFeedback: q('Chia đôi ∠xOy trước. Rồi ∠zOt kề bù với góc vừa tìm.', 'Halve ∠xOy first. Then ∠zOt is supplementary to that angle.'),
        explain: X('∠xOz = ' + n + '° : 2 = ' + h + '°. Ox và Ot là hai tia đối nhau nên ∠zOt kề bù với ∠xOz: 180° − ' + h + '° = ' + ans + '°.',
          '∠xOz = ' + n + '° ÷ 2 = ' + h + '°. Ox and Ot are opposite rays, so ∠zOt is supplementary to ∠xOz: 180° − ' + h + '° = ' + ans + '°.', ans)
      };
    } });

  /* ====================== par-pairs (m7-parallel) ====================== */
  var INTRO = q('Hai đường thẳng a // b bị c cắt tại P, Q (∠1–∠4 ở P, ∠5–∠8 ở Q).',
    'Parallel lines a // b are cut by c at P, Q (∠1–∠4 at P, ∠5–∠8 at Q).');
  var REL = { alt: q('so le trong', 'alternate interior'), corr: q('đồng vị', 'corresponding'), co: q('trong cùng phía', 'co-interior') };
  var PAIRS = {
    alt: [[3, 5], [4, 6]],
    corr: [[1, 5], [2, 6], [3, 7], [4, 8]],
    co: [[4, 5], [3, 6]]
  };
  function pairOf(r, rel) { var p = r.pick(PAIRS[rel]); return r.next() < 0.5 ? [p[0], p[1]] : [p[1], p[0]]; }
  function angX(r) { return skipRight(r.int(30, 149)); }

  G.define({ id: 't7h-par-eq', lesson: 'm7-parallel', skill: 'par-pairs', level: 1, num: 'real',
    make: function (r) {
      var rel = r.pick(['alt', 'corr']), p = pairOf(r, rel), x = angX(r);
      return {
        prompt: q(INTRO.vi + ' Biết ∠' + p[0] + ' = ' + x + '°. Tính ∠' + p[1] + ' (' + REL[rel].vi + ' với ∠' + p[0] + ').',
          INTRO.en + ' ∠' + p[0] + ' = ' + x + '°. Find ∠' + p[1] + ' (' + REL[rel].en + ' to ∠' + p[0] + ').'),
        answer: x, unit: DEG,
        errors: [E('supplement', 180 - x, 'Con lấy 180° trừ. Đó là cách của hai góc trong cùng phía hoặc kề bù. Cặp ' + REL[rel].vi + ' thì bằng nhau khi a // b.', 'You took it from 180°. That is for co-interior or linear pairs. ' + REL[rel].en + ' angles are equal when a // b.')],
        wrongFeedback: q('Hai góc so le trong hoặc đồng vị của hai đường song song thì bằng nhau.', 'Alternate or corresponding angles of parallel lines are equal.'),
        explain: X('a // b nên hai góc ' + REL[rel].vi + ' bằng nhau: ∠' + p[1] + ' = ∠' + p[0] + ' = ' + x + '°.', 'Since a // b, ' + REL[rel].en + ' angles are equal: ∠' + p[1] + ' = ∠' + p[0] + ' = ' + x + '°.', x)
      };
    } });

  G.define({ id: 't7h-par-co', lesson: 'm7-parallel', skill: 'par-pairs', level: 2, num: 'real',
    make: function (r) {
      var p = pairOf(r, 'co'), x = angX(r), ans = 180 - x;
      return {
        prompt: q(INTRO.vi + ' Biết ∠' + p[0] + ' = ' + x + '°. Tính ∠' + p[1] + ' (trong cùng phía với ∠' + p[0] + ').',
          INTRO.en + ' ∠' + p[0] + ' = ' + x + '°. Find ∠' + p[1] + ' (co-interior to ∠' + p[0] + ').'),
        answer: ans, unit: DEG,
        errors: [E('same-as-corr', x, 'Con cho hai góc bằng nhau. Chỉ so le trong và đồng vị mới bằng nhau; trong cùng phía thì cộng lại 180°.', 'You made the two angles equal. Only alternate and corresponding angles are equal; co-interior angles add up to 180°.')],
        wrongFeedback: q('Hai góc trong cùng phía của hai đường song song có tổng 180°.', 'Co-interior angles of parallel lines add up to 180°.'),
        explain: X('a // b nên hai góc trong cùng phía bù nhau: ∠' + p[1] + ' = 180° − ' + x + '° = ' + ans + '°.', 'Since a // b, co-interior angles are supplementary: ∠' + p[1] + ' = 180° − ' + x + '° = ' + ans + '°.', ans)
      };
    } });

  G.define({ id: 't7h-par-two', lesson: 'm7-parallel', skill: 'par-pairs', level: 3, num: 'real',
    make: function (r) {
      var rel = r.pick(['alt', 'corr', 'co']), p = pairOf(r, rel), g = p[0], w = p[1], x = angX(r);
      var base = w <= 4 ? 1 : 5, idx = w - base, linear = r.next() < 0.5, f;
      if (linear) f = base + ((idx + (r.next() < 0.5 ? 1 : 3)) % 4); else f = base + ((idx + 2) % 4);
      var v1 = rel === 'co' ? 180 - x : x, ans = linear ? 180 - v1 : v1;
      var wrongV1 = rel === 'co' ? x : 180 - x, wrongAns = linear ? 180 - wrongV1 : wrongV1;
      var rel2 = linear ? q('kề bù', 'adjacent supplementary') : q('đối đỉnh', 'vertical');
      var why1 = rel === 'co' ? 'trong cùng phía thì bù nhau (tổng 180°)' : REL[rel].vi + ' thì bằng nhau';
      var why1en = rel === 'co' ? 'co-interior angles are supplementary (sum 180°)' : REL[rel].en + ' angles are equal';
      return {
        prompt: q(INTRO.vi + ' Biết ∠' + g + ' = ' + x + '°. ∠' + w + ' ' + REL[rel].vi + ' với ∠' + g + ', ∠' + f + ' ' + rel2.vi + ' với ∠' + w + '. Tính ∠' + f + '.',
          INTRO.en + ' ∠' + g + ' = ' + x + '°. ∠' + w + ' is ' + REL[rel].en + ' to ∠' + g + ', and ∠' + f + ' is ' + rel2.en + ' to ∠' + w + '. Find ∠' + f + '.'),
        answer: ans, unit: DEG,
        errors: [
          E('one-step', v1, 'Con mới tìm ∠' + w + ' = ' + v1 + '° rồi dừng. Đề hỏi ∠' + f + ', còn một bước nữa (' + rel2.vi + ' với ∠' + w + ').', 'You found ∠' + w + ' = ' + v1 + '° and stopped. The question asks ∠' + f + ', one more step (' + rel2.en + ' to ∠' + w + ').'),
          E('mixed-pair', wrongAns, 'Con nhầm bước đầu. ∠' + g + ' và ∠' + w + ' là cặp ' + REL[rel].vi + ': ' + why1 + '.', 'You mixed up the first step. ∠' + g + ' and ∠' + w + ' are ' + REL[rel].en + ' angles: ' + why1en + '.')
        ],
        wrongFeedback: q('Đi từng bước: tìm ∠' + w + ' từ ∠' + g + ', rồi tìm ∠' + f + ' từ ∠' + w + '.', 'Go step by step: ∠' + w + ' from ∠' + g + ', then ∠' + f + ' from ∠' + w + '.'),
        explain: X('a // b, ' + why1 + ': ∠' + w + ' = ' + v1 + '°. ∠' + f + ' ' + rel2.vi + ' với ∠' + w + ': ' + (linear ? '180° − ' + v1 + '° = ' : '∠' + f + ' = ∠' + w + ' = ') + ans + '°.',
          'a // b, ' + why1en + ': ∠' + w + ' = ' + v1 + '°. ∠' + f + ' is ' + rel2.en + ' to ∠' + w + ': ' + (linear ? '180° − ' + v1 + '° = ' : '∠' + f + ' = ∠' + w + ' = ') + ans + '°.', ans)
      };
    } });

  /* ====================== cong-sum (m7-congruent-triangles) ====================== */
  G.define({ id: 't7h-tri-third', lesson: 'm7-congruent-triangles', skill: 'cong-sum', level: 1, num: 'real',
    make: function (r) {
      var t = r.pick(TRI), a = r.int(25, 95), b = r.int(25, 95);
      if (a + b > 160) b = 160 - a;
      var ans = 180 - a - b;
      return {
        prompt: q('Tam giác ' + t.join('') + ' có ∠' + t[0] + ' = ' + a + '° và ∠' + t[1] + ' = ' + b + '°. Tính ∠' + t[2] + '.',
          'Triangle ' + t.join('') + ' has ∠' + t[0] + ' = ' + a + '° and ∠' + t[1] + ' = ' + b + '°. Find ∠' + t[2] + '.'),
        answer: ans, unit: DEG,
        errors: [
          E('one-angle', 180 - a, 'Con mới trừ một góc. Phải trừ cả hai góc đã cho khỏi 180°.', 'You took away only one angle. Take both given angles away from 180°.'),
          E('sum-only', a + b, 'Con cộng hai góc rồi dừng. Tổng ba góc là 180°, nên góc còn lại là 180° trừ tổng đó.', 'You added the two angles and stopped. All three add up to 180°, so the last one is 180° minus that sum.')
        ],
        wrongFeedback: q('Ba góc của tam giác có tổng 180°. Lấy 180° trừ hai góc đã biết.', 'The three angles of a triangle sum to 180°. Take the two known angles from 180°.'),
        explain: X('Tổng ba góc là 180°: ∠' + t[2] + ' = 180° − ' + a + '° − ' + b + '° = ' + ans + '°.', 'The angles sum to 180°: ∠' + t[2] + ' = 180° − ' + a + '° − ' + b + '° = ' + ans + '°.', ans)
      };
    } });

  G.define({ id: 't7h-tri-ext', lesson: 'm7-congruent-triangles', skill: 'cong-sum', level: 2, num: 'real',
    make: function (r) {
      var t = r.pick(TRI), a = r.int(25, 90), b = r.int(25, 90);
      if (a + b === 90) b += 1;
      var ans = a + b, inner = 180 - a - b;
      return {
        prompt: q('Tam giác ' + t.join('') + ' có ∠' + t[0] + ' = ' + a + '°, ∠' + t[1] + ' = ' + b + '°. Tính góc ngoài tại đỉnh ' + t[2] + ' (kề bù với ∠' + t[2] + ').',
          'Triangle ' + t.join('') + ' has ∠' + t[0] + ' = ' + a + '° and ∠' + t[1] + ' = ' + b + '°. Find the exterior angle at ' + t[2] + ' (supplementary to ∠' + t[2] + ').'),
        answer: ans, unit: DEG,
        errors: [E('interior', inner, 'Con tính góc trong ' + t[2] + ' = ' + inner + '°. Góc ngoài kề bù với nó, nên còn lấy 180° trừ nữa (hoặc cộng hai góc kia).', 'You found the interior angle ' + t[2] + ' = ' + inner + '°. The exterior angle is supplementary to it, so subtract from 180° too (or add the other two angles).')],
        wrongFeedback: q('Góc ngoài kề bù với góc trong ở cùng đỉnh, và bằng tổng hai góc trong kia.', 'The exterior angle is supplementary to the interior angle at that vertex, and equals the sum of the other two.'),
        explain: X('Góc ngoài bằng tổng hai góc trong không kề với nó: ' + a + '° + ' + b + '° = ' + ans + '°. (Kiểm tra: ∠' + t[2] + ' = ' + inner + '°, 180° − ' + inner + '° = ' + ans + '°.)',
          'The exterior angle equals the two remote interior angles: ' + a + '° + ' + b + '° = ' + ans + '°. (Check: ∠' + t[2] + ' = ' + inner + '°, 180° − ' + inner + '° = ' + ans + '°.)', ans)
      };
    } });

  G.define({ id: 't7h-tri-ext-back', lesson: 'm7-congruent-triangles', skill: 'cong-sum', level: 3, num: 'real',
    make: function (r) {
      var t = r.pick(TRI), a = r.int(25, 80), e = r.int(a + 25, 170), ans = e - a;
      var errors = [E('sum', e + a, 'Con cộng thay vì trừ. Góc ngoài = tổng hai góc trong kia, nên góc cần tìm = góc ngoài trừ góc đã biết.', 'You added instead of subtracting. Exterior = sum of the two remote angles, so the unknown = exterior minus the known one.'),
        E('inner-b', 180 - e, 'Con tính ∠' + t[1] + ' = ' + (180 - e) + '° (kề bù với góc ngoài). Đề hỏi ∠' + t[2] + '.', 'You found ∠' + t[1] + ' = ' + (180 - e) + '° (supplementary to the exterior angle). The question asks ∠' + t[2] + '.')];
      if (180 - a - e > 0) errors.push(E('ext-as-inner', 180 - a - e, 'Con coi góc ngoài là góc trong. Góc ngoài không nằm trong tổng 180° của ba góc trong.', 'You treated the exterior angle as an interior one. It is not part of the 180° of the three interior angles.'));
      return {
        prompt: q('Tam giác ' + t.join('') + ' có ∠' + t[0] + ' = ' + a + '°, góc ngoài tại đỉnh ' + t[1] + ' bằng ' + e + '°. Tính ∠' + t[2] + '.',
          'Triangle ' + t.join('') + ' has ∠' + t[0] + ' = ' + a + '° and the exterior angle at ' + t[1] + ' is ' + e + '°. Find ∠' + t[2] + '.'),
        answer: ans, unit: DEG, errors: errors,
        wrongFeedback: q('Góc ngoài tại ' + t[1] + ' bằng tổng hai góc trong ở ' + t[0] + ' và ' + t[2] + '.', 'The exterior angle at ' + t[1] + ' equals the sum of the interior angles at ' + t[0] + ' and ' + t[2] + '.'),
        explain: X('Góc ngoài tại ' + t[1] + ' = ∠' + t[0] + ' + ∠' + t[2] + ', nên ∠' + t[2] + ' = ' + e + '° − ' + a + '° = ' + ans + '°.',
          'The exterior angle at ' + t[1] + ' = ∠' + t[0] + ' + ∠' + t[2] + ', so ∠' + t[2] + ' = ' + e + '° − ' + a + '° = ' + ans + '°.', ans)
      };
    } });

  /* ====================== rt-angle (m7-right-triangle-congruence) ====================== */
  var PERMS = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
  function rtNames(r) { var p = r.pick(PERMS), L = ['A', 'B', 'C']; return { right: L[p[0]], g: L[p[1]], o: L[p[2]] }; }

  G.define({ id: 't7h-rt-comp', lesson: 'm7-right-triangle-congruence', skill: 'rt-angle', level: 1, num: 'real',
    make: function (r) {
      var n = rtNames(r), b = r.int(15, 75), ans = 90 - b;
      return {
        prompt: q('Tam giác ABC vuông tại ' + n.right + ', ∠' + n.g + ' = ' + b + '°. Tính ∠' + n.o + '.', 'Triangle ABC has a right angle at ' + n.right + ', ∠' + n.g + ' = ' + b + '°. Find ∠' + n.o + '.'),
        answer: ans, unit: DEG,
        errors: [
          E('minus-180', 180 - b, 'Con lấy 180° trừ. Góc vuông 90° đã chiếm một phần, nên hai góc nhọn chỉ cộng lại 90°.', 'You took it from 180°. The right angle already uses 90°, so the two acute angles add up to 90° only.'),
          E('equal', b, 'Con cho hai góc nhọn bằng nhau. Chỉ tam giác vuông cân mới thế. Ở đây hai góc nhọn phụ nhau: tổng 90°.', 'You made the acute angles equal. That only happens in an isosceles right triangle. In general they are complementary: sum 90°.')
        ],
        wrongFeedback: q('Trong tam giác vuông, hai góc nhọn phụ nhau: tổng 90°. Lấy 90° trừ góc đã cho.', 'In a right triangle the two acute angles are complementary: they sum to 90°. Take the given one from 90°.'),
        explain: X('Hai góc nhọn của tam giác vuông phụ nhau: ∠' + n.o + ' = 90° − ' + b + '° = ' + ans + '°.', 'The acute angles of a right triangle are complementary: ∠' + n.o + ' = 90° − ' + b + '° = ' + ans + '°.', ans)
      };
    } });

  G.define({ id: 't7h-rt-diff', lesson: 'm7-right-triangle-congruence', skill: 'rt-angle', level: 2, num: 'real',
    make: function (r) {
      var dd = 2 * r.int(2, 40), big = r.next() < 0.5, large = (90 + dd) / 2, small = (90 - dd) / 2, ans = big ? large : small;
      var ask = big ? 'B' : 'C';
      return {
        prompt: q('Tam giác ABC vuông tại A, ∠B lớn hơn ∠C là ' + dd + '°. Tính ∠' + ask + '.', 'Triangle ABC has a right angle at A, and ∠B is ' + dd + '° bigger than ∠C. Find ∠' + ask + '.'),
        answer: ans, unit: DEG,
        errors: [
          E('other-angle', big ? small : large, 'Con tìm ra góc còn lại. Đọc lại xem đề hỏi góc nào.', 'You found the other angle. Re-read which angle the question asks for.'),
          E('no-halve', big ? 90 + dd : 90 - dd, 'Con chưa chia đôi. 90° ' + (big ? '+' : '−') + ' ' + dd + '° là hai lần góc cần tìm.', 'You did not halve. 90° ' + (big ? '+' : '−') + ' ' + dd + '° is twice the angle you want.')
        ],
        wrongFeedback: q('∠B + ∠C = 90° và hiệu hai góc là ' + dd + '°. Hai lần góc nhỏ = 90° − ' + dd + '°.', '∠B + ∠C = 90° and they differ by ' + dd + '°. Twice the small angle = 90° − ' + dd + '°.'),
        explain: X('∠B + ∠C = 90°. Hai lần ∠C = 90° − ' + dd + '° = ' + (90 - dd) + '°, nên ∠C = ' + small + '°, ∠B = ' + small + '° + ' + dd + '° = ' + large + '°.',
          '∠B + ∠C = 90°. Twice ∠C = 90° − ' + dd + '° = ' + (90 - dd) + '°, so ∠C = ' + small + '°, ∠B = ' + small + '° + ' + dd + '° = ' + large + '°.', ans)
      };
    } });

  function gcd(x, y) { return y ? gcd(y, x % y) : x; }
  var RATIOS = (function () {
    var out = [], sums = [3, 5, 6, 9, 10, 15, 18, 30];
    sums.forEach(function (s) { for (var p = 1; p < s / 2; p++) if (gcd(p, s - p) === 1) out.push([p, s - p, 90 / s]); });
    return out;
  })();
  G.define({ id: 't7h-rt-ratio', lesson: 'm7-right-triangle-congruence', skill: 'rt-angle', level: 3, num: 'real',
    make: function (r) {
      var rt = r.pick(RATIOS), p = rt[0], qq = rt[1], u = rt[2], flip = r.next() < 0.5, askB = r.next() < 0.5;
      var rb = flip ? qq : p, rc = flip ? p : qq, b = rb * u, c = rc * u, ans = askB ? b : c, ask = askB ? 'B' : 'C', s = p + qq;
      return {
        prompt: q('Tam giác ABC vuông tại A, ∠B : ∠C = ' + rb + ' : ' + rc + '. Tính ∠' + ask + '.', 'Triangle ABC has a right angle at A, and ∠B : ∠C = ' + rb + ' : ' + rc + '. Find ∠' + ask + '.'),
        answer: ans, unit: DEG,
        errors: [
          E('other-angle', askB ? c : b, 'Con tìm ra góc còn lại. Đọc lại xem đề hỏi góc nào.', 'You found the other angle. Re-read which angle the question asks for.'),
          E('use-180', 2 * ans, 'Con chia 180°. Nhưng ∠A đã là 90°, nên ∠B + ∠C chỉ là 90°.', 'You shared out 180°. But ∠A is already 90°, so ∠B + ∠C is only 90°.')
        ],
        wrongFeedback: q('∠B + ∠C = 90°. Chia 90° theo tỉ số, mỗi phần là 90° : ' + s + '.', '∠B + ∠C = 90°. Share 90° by the ratio; one part is 90° ÷ ' + s + '.'),
        explain: X('∠B + ∠C = 90°, ' + rb + ' + ' + rc + ' = ' + s + ' phần, mỗi phần ' + u + '°. ∠B = ' + rb + ' × ' + u + '° = ' + b + '°, ∠C = ' + rc + ' × ' + u + '° = ' + c + '°.',
          '∠B + ∠C = 90° and ' + rb + ' + ' + rc + ' = ' + s + ' parts, each ' + u + '°. ∠B = ' + rb + ' × ' + u + '° = ' + b + '°, ∠C = ' + rc + ' × ' + u + '° = ' + c + '°.', ans)
      };
    } });

  /* ====================== iso-angle (m7-isosceles) ====================== */
  G.define({ id: 't7h-iso-base', lesson: 'm7-isosceles', skill: 'iso-angle', level: 1, num: 'real',
    make: function (r) {
      var t = r.pick(TRI), a = 2 * r.int(10, 80), ans = (180 - a) / 2;
      return {
        prompt: q('Tam giác ' + t.join('') + ' cân tại ' + t[0] + ', ∠' + t[0] + ' = ' + a + '°. Tính ∠' + t[1] + '.', 'Triangle ' + t.join('') + ' is isosceles at ' + t[0] + ', ∠' + t[0] + ' = ' + a + '°. Find ∠' + t[1] + '.'),
        answer: ans, unit: DEG,
        errors: [
          E('no-halve', 180 - a, 'Con mới tính ∠' + t[1] + ' + ∠' + t[2] + ' = ' + (180 - a) + '°. Hai góc đáy bằng nhau nên còn phải chia 2.', 'You found ∠' + t[1] + ' + ∠' + t[2] + ' = ' + (180 - a) + '°. The base angles are equal, so also divide by 2.'),
          E('half-apex', a / 2, 'Con chia đôi góc ở đỉnh. Phải lấy 180° trừ góc ở đỉnh trước, rồi mới chia 2.', 'You halved the apex angle. First take it from 180°, then halve.')
        ],
        wrongFeedback: q('Hai góc đáy bằng nhau và cùng với góc ở đỉnh có tổng 180°. Lấy (180° − góc đỉnh) : 2.', 'The base angles are equal, and with the apex they sum to 180°. Do (180° − apex) ÷ 2.'),
        explain: X('∠' + t[1] + ' + ∠' + t[2] + ' = 180° − ' + a + '° = ' + (180 - a) + '°. Hai góc đáy bằng nhau nên ∠' + t[1] + ' = ' + (180 - a) + '° : 2 = ' + ans + '°.',
          '∠' + t[1] + ' + ∠' + t[2] + ' = 180° − ' + a + '° = ' + (180 - a) + '°. The base angles are equal, so ∠' + t[1] + ' = ' + (180 - a) + '° ÷ 2 = ' + ans + '°.', ans)
      };
    } });

  G.define({ id: 't7h-iso-apex', lesson: 'm7-isosceles', skill: 'iso-angle', level: 2, num: 'real',
    make: function (r) {
      var t = r.pick(TRI), b = r.int(15, 85), ans = 180 - 2 * b;
      return {
        prompt: q('Tam giác ' + t.join('') + ' cân tại ' + t[0] + ', ∠' + t[1] + ' = ' + b + '°. Tính ∠' + t[0] + '.', 'Triangle ' + t.join('') + ' is isosceles at ' + t[0] + ', ∠' + t[1] + ' = ' + b + '°. Find ∠' + t[0] + '.'),
        answer: ans, unit: DEG,
        errors: [
          E('one-base', 180 - b, 'Con mới trừ một góc đáy. ∠' + t[2] + ' cũng bằng ' + b + '°, nên phải trừ hai lần.', 'You took away only one base angle. ∠' + t[2] + ' is also ' + b + '°, so subtract it twice.'),
          E('equal', b, 'Con cho ba góc bằng nhau. Chỉ hai góc đáy bằng nhau; góc ở đỉnh tính từ 180°.', 'You made all three angles equal. Only the two base angles are equal; the apex comes from 180°.')
        ],
        wrongFeedback: q('Hai góc đáy bằng nhau, đều là ' + b + '°. Lấy 180° trừ cả hai.', 'The two base angles are equal, both ' + b + '°. Take both from 180°.'),
        explain: X('∠' + t[2] + ' = ∠' + t[1] + ' = ' + b + '°. Góc ở đỉnh: ∠' + t[0] + ' = 180° − ' + b + '° − ' + b + '° = ' + ans + '°.', '∠' + t[2] + ' = ∠' + t[1] + ' = ' + b + '°. Apex: ∠' + t[0] + ' = 180° − ' + b + '° − ' + b + '° = ' + ans + '°.', ans)
      };
    } });

  G.define({ id: 't7h-iso-ext', lesson: 'm7-isosceles', skill: 'iso-angle', level: 3, num: 'real',
    make: function (r) {
      var t = r.pick(TRI), e = r.int(95, 170), base = 180 - e, ans = 180 - 2 * base;
      return {
        prompt: q('Tam giác ' + t.join('') + ' cân tại ' + t[0] + '. Góc ngoài tại đỉnh ' + t[1] + ' bằng ' + e + '°. Tính ∠' + t[0] + '.',
          'Triangle ' + t.join('') + ' is isosceles at ' + t[0] + '. The exterior angle at ' + t[1] + ' is ' + e + '°. Find ∠' + t[0] + '.'),
        answer: ans, unit: DEG,
        errors: [
          E('base-only', base, 'Con mới tìm góc đáy ∠' + t[1] + ' = ' + base + '°. Đề hỏi góc ở đỉnh ' + t[0] + '.', 'You only found the base angle ∠' + t[1] + ' = ' + base + '°. The question asks for the apex ' + t[0] + '.'),
          E('exterior', e, 'Con lấy luôn góc ngoài. Góc ngoài là kề bù với góc đáy, không phải góc ở đỉnh.', 'You gave the exterior angle itself. It is supplementary to the base angle, not the apex.')
        ],
        wrongFeedback: q('Góc ngoài kề bù với góc đáy. Tìm góc đáy trước, rồi lấy 180° trừ hai góc đáy.', 'The exterior angle is supplementary to the base angle. Find the base angle first, then take both base angles from 180°.'),
        explain: X('∠' + t[1] + ' = 180° − ' + e + '° = ' + base + '°, ∠' + t[2] + ' = ' + base + '° (tam giác cân). ∠' + t[0] + ' = 180° − ' + base + '° − ' + base + '° = ' + ans + '°.',
          '∠' + t[1] + ' = 180° − ' + e + '° = ' + base + '°, ∠' + t[2] + ' = ' + base + '° (isosceles). ∠' + t[0] + ' = 180° − ' + base + '° − ' + base + '° = ' + ans + '°.', ans)
      };
    } });

  /* ====================== tri-ineq (m7-triangle-sides) ====================== */
  function twoSides(r, distinct) {
    var a = r.int(2, 15), b = r.int(2, 15);
    if (distinct && a === b) b = a < 15 ? a + 1 : a - 1;
    return [a, b];
  }
  var ABC_SIDES = [['AB', 'AC', 'BC', 'ABC'], ['DE', 'DF', 'EF', 'DEF'], ['MN', 'MP', 'NP', 'MNP']];

  G.define({ id: 't7h-ti-max', lesson: 'm7-triangle-sides', skill: 'tri-ineq', level: 1, num: 'real',
    make: function (r) {
      var s = r.pick(ABC_SIDES), ab = twoSides(r, false), a = ab[0], b = ab[1], ans = a + b - 1;
      return {
        prompt: q('Tam giác ' + s[3] + ' có ' + s[0] + ' = ' + a + ' cm, ' + s[1] + ' = ' + b + ' cm. ' + s[2] + ' dài một số nguyên cm. ' + s[2] + ' lớn nhất là bao nhiêu?',
          'Triangle ' + s[3] + ' has ' + s[0] + ' = ' + a + ' cm and ' + s[1] + ' = ' + b + ' cm. ' + s[2] + ' is a whole number of cm. What is the largest ' + s[2] + '?'),
        answer: ans, unit: CM,
        errors: [
          E('equal-case', a + b, 'Con lấy luôn ' + (a + b) + ' cm. Nhưng ba cạnh phải thoả ' + s[2] + ' < ' + a + ' + ' + b + ' (nhỏ hơn hẳn), nên ' + s[2] + ' bằng ' + (a + b) + ' thì ba điểm thẳng hàng.', 'You gave ' + (a + b) + ' cm. But ' + s[2] + ' must be strictly less than ' + a + ' + ' + b + '; at ' + (a + b) + ' the three points are on a line.'),
          E('min-side', Math.abs(a - b) + 1, 'Con tính cạnh nhỏ nhất rồi. Đề hỏi cạnh lớn nhất: dùng tổng hai cạnh kia, trừ 1.', 'You found the smallest side. The question asks for the largest: use the sum of the other two, minus 1.')
        ],
        wrongFeedback: q('Cạnh thứ ba nhỏ hơn tổng hai cạnh kia. Số nguyên lớn nhất nhỏ hơn tổng là tổng trừ 1.', 'The third side is less than the sum of the other two. The largest whole number below the sum is the sum minus 1.'),
        explain: X(s[2] + ' < ' + a + ' + ' + b + ' = ' + (a + b) + ', mà ' + s[2] + ' nguyên nên lớn nhất là ' + (a + b) + ' − 1 = ' + ans + ' cm.', s[2] + ' < ' + a + ' + ' + b + ' = ' + (a + b) + ', and ' + s[2] + ' is whole, so the largest is ' + (a + b) + ' − 1 = ' + ans + ' cm.', ans)
      };
    } });

  G.define({ id: 't7h-ti-min', lesson: 'm7-triangle-sides', skill: 'tri-ineq', level: 2, num: 'real',
    make: function (r) {
      var s = r.pick(ABC_SIDES), ab = twoSides(r, true), a = ab[0], b = ab[1], dif = Math.abs(a - b), ans = dif + 1;
      return {
        prompt: q('Tam giác ' + s[3] + ' có ' + s[0] + ' = ' + a + ' cm, ' + s[1] + ' = ' + b + ' cm. ' + s[2] + ' dài một số nguyên cm. ' + s[2] + ' nhỏ nhất là bao nhiêu?',
          'Triangle ' + s[3] + ' has ' + s[0] + ' = ' + a + ' cm and ' + s[1] + ' = ' + b + ' cm. ' + s[2] + ' is a whole number of cm. What is the smallest ' + s[2] + '?'),
        answer: ans, unit: CM,
        errors: [
          E('equal-case', dif, 'Con lấy luôn hiệu ' + dif + ' cm. Nhưng ' + s[2] + ' phải lớn hơn hẳn hiệu hai cạnh kia, nên ' + s[2] + ' = ' + dif + ' thì ba điểm thẳng hàng.', 'You gave the difference ' + dif + ' cm. But ' + s[2] + ' must be strictly more than the difference; at ' + dif + ' the three points are on a line.'),
          E('max-side', a + b - 1, 'Con tính cạnh lớn nhất rồi. Đề hỏi cạnh nhỏ nhất: dùng hiệu hai cạnh kia, cộng 1.', 'You found the largest side. The question asks for the smallest: use the difference of the other two, plus 1.')
        ],
        wrongFeedback: q('Cạnh thứ ba lớn hơn hiệu hai cạnh kia. Số nguyên nhỏ nhất lớn hơn hiệu là hiệu cộng 1.', 'The third side is more than the difference of the other two. The smallest whole number above it is the difference plus 1.'),
        explain: X(s[2] + ' > ' + Math.max(a, b) + ' − ' + Math.min(a, b) + ' = ' + dif + ', mà ' + s[2] + ' nguyên nên nhỏ nhất là ' + dif + ' + 1 = ' + ans + ' cm.', s[2] + ' > ' + Math.max(a, b) + ' − ' + Math.min(a, b) + ' = ' + dif + ', and ' + s[2] + ' is whole, so the smallest is ' + dif + ' + 1 = ' + ans + ' cm.', ans)
      };
    } });

  G.define({ id: 't7h-ti-count', lesson: 'm7-triangle-sides', skill: 'tri-ineq', level: 3, num: 'real',
    make: function (r) {
      var s = r.pick(ABC_SIDES), ab = twoSides(r, false), a = ab[0], b = ab[1], dif = Math.abs(a - b), lo = dif + 1, hi = a + b - 1, ans = hi - lo + 1;
      return {
        prompt: q('Tam giác ' + s[3] + ' có ' + s[0] + ' = ' + a + ' cm, ' + s[1] + ' = ' + b + ' cm. ' + s[2] + ' dài một số nguyên cm. ' + s[2] + ' có thể nhận bao nhiêu giá trị?',
          'Triangle ' + s[3] + ' has ' + s[0] + ' = ' + a + ' cm and ' + s[1] + ' = ' + b + ' cm. ' + s[2] + ' is a whole number of cm. How many values can ' + s[2] + ' take?'),
        answer: ans,
        errors: [
          E('no-plus-1', hi - lo, 'Con lấy lớn nhất trừ nhỏ nhất (' + hi + ' − ' + lo + ') mà quên cộng 1. Đếm từ ' + lo + ' đến ' + hi + ' thì có ' + hi + ' − ' + lo + ' + 1 số.', 'You did largest minus smallest (' + hi + ' − ' + lo + ') and forgot the +1. Counting ' + lo + ' to ' + hi + ' gives ' + hi + ' − ' + lo + ' + 1 numbers.'),
          E('endpoints', a + b - dif + 1, 'Con tính cả hai đầu mút ' + (a + b) + ' và ' + dif + ', nhưng hai giá trị đó đều bị loại (ba điểm thẳng hàng).', 'You counted both endpoints ' + (a + b) + ' and ' + dif + ', but both are excluded (the three points would be on a line).')
        ],
        wrongFeedback: q('Tìm giá trị nhỏ nhất và lớn nhất của cạnh thứ ba, rồi đếm các số nguyên từ nhỏ nhất đến lớn nhất.', 'Find the smallest and largest value of the third side, then count the whole numbers from smallest to largest.'),
        explain: X(dif + ' < ' + s[2] + ' < ' + (a + b) + ' nên ' + s[2] + ' từ ' + lo + ' đến ' + hi + '. Số giá trị: ' + hi + ' − ' + lo + ' + 1 = ' + ans + '.', dif + ' < ' + s[2] + ' < ' + (a + b) + ', so ' + s[2] + ' runs from ' + lo + ' to ' + hi + '. Number of values: ' + hi + ' − ' + lo + ' + 1 = ' + ans + '.', ans)
      };
    } });

  /* ====================== tm-centroid (m7-triangle-medians-bisectors) ====================== */
  var MEDS = [['A', 'M'], ['B', 'N'], ['C', 'P']];

  G.define({ id: 't7h-ctr-ag', lesson: 'm7-triangle-medians-bisectors', skill: 'tm-centroid', level: 1, num: 'real',
    make: function (r) {
      var md = r.pick(MEDS), v = md[0], m = md[1], len = 3 * r.int(2, 40), ans = len / 3 * 2;
      return {
        prompt: q('G là trọng tâm tam giác ABC, ' + v + m + ' là đường trung tuyến. Biết ' + v + m + ' = ' + len + ' cm. Tính ' + v + 'G.',
          'G is the centroid of triangle ABC and ' + v + m + ' is a median. ' + v + m + ' = ' + len + ' cm. Find ' + v + 'G.'),
        answer: ans, unit: CM,
        errors: [
          E('half', len / 2, 'Con lấy một nửa trung tuyến. Trọng tâm chia trung tuyến theo tỉ số 2 : 1, nên ' + v + 'G = 2/3 ' + v + m + ', không phải 1/2.', 'You took half the median. The centroid splits the median 2 : 1, so ' + v + 'G = 2/3 of ' + v + m + ', not 1/2.'),
          E('gm', len / 3, 'Con tính ' + 'G' + m + ' (một phần ba) rồi. ' + v + 'G là phần dài, bằng 2/3 ' + v + m + '.', 'You found G' + m + ' (one third). ' + v + 'G is the longer part, 2/3 of ' + v + m + '.')
        ],
        wrongFeedback: q('Trọng tâm cách đỉnh 2/3 độ dài trung tuyến. Lấy độ dài trung tuyến : 3 × 2.', 'The centroid is 2/3 of the way along the median from the vertex. Do median ÷ 3 × 2.'),
        explain: X(v + 'G = 2/3 × ' + v + m + ' = ' + len + ' : 3 × 2 = ' + ans + ' cm.', v + 'G = 2/3 × ' + v + m + ' = ' + len + ' ÷ 3 × 2 = ' + ans + ' cm.', ans)
      };
    } });

  G.define({ id: 't7h-ctr-am', lesson: 'm7-triangle-medians-bisectors', skill: 'tm-centroid', level: 2, num: 'real',
    make: function (r) {
      var md = r.pick(MEDS), v = md[0], m = md[1], ag = 2 * r.int(2, 30), ans = ag / 2 * 3;
      return {
        prompt: q('G là trọng tâm tam giác ABC, ' + v + m + ' là đường trung tuyến. Biết ' + v + 'G = ' + ag + ' cm. Tính ' + v + m + '.',
          'G is the centroid of triangle ABC and ' + v + m + ' is a median. ' + v + 'G = ' + ag + ' cm. Find ' + v + m + '.'),
        answer: ans, unit: CM,
        errors: [
          E('times-2', 2 * ag, 'Con nhân 2. ' + v + 'G đã là 2/3 trung tuyến, nên trung tuyến dài hơn ' + v + 'G: nhân 3/2, không nhân 2.', 'You doubled. ' + v + 'G is already 2/3 of the median, so the median is 3/2 of it, not 2 times.'),
          E('gm', ag / 2, 'Con tính G' + m + ' = ' + ag / 2 + ' cm. Đề hỏi cả trung tuyến ' + v + m + ' = ' + v + 'G + G' + m + '.', 'You found G' + m + ' = ' + ag / 2 + ' cm. The question asks the whole median ' + v + m + ' = ' + v + 'G + G' + m + '.')
        ],
        wrongFeedback: q(v + 'G là 2 phần, G' + m + ' là 1 phần, cả trung tuyến là 3 phần. Tìm một phần trước.', v + 'G is 2 parts, G' + m + ' is 1 part, the whole median is 3 parts. Find one part first.'),
        explain: X(v + 'G = 2/3 × ' + v + m + ', nên ' + v + m + ' = ' + ag + ' : 2 × 3 = ' + ans + ' cm.', v + 'G = 2/3 × ' + v + m + ', so ' + v + m + ' = ' + ag + ' ÷ 2 × 3 = ' + ans + ' cm.', ans)
      };
    } });

  G.define({ id: 't7h-ctr-two', lesson: 'm7-triangle-medians-bisectors', skill: 'tm-centroid', level: 3, num: 'real',
    make: function (r) {
      var m = r.int(6, 30), n = r.int(6, 30);
      n += (3 - (m + n) % 3) % 3;
      var s = m + n, ans = s / 3 * 2;
      return {
        prompt: q('Hai trung tuyến AM và BN của tam giác ABC cắt nhau tại G. AM = ' + m + ' cm, BN = ' + n + ' cm. Tính AG + BG.',
          'Medians AM and BN of triangle ABC meet at G. AM = ' + m + ' cm, BN = ' + n + ' cm. Find AG + BG.'),
        answer: ans, unit: CM,
        errors: [
          E('half', s / 2, 'Con lấy 1/2 mỗi trung tuyến. Trọng tâm cách đỉnh 2/3 trung tuyến, không phải 1/2.', 'You took 1/2 of each median. The centroid is 2/3 of the way from the vertex, not 1/2.'),
          E('third', s / 3, 'Con lấy 1/3 mỗi trung tuyến, tức là GM + GN. AG và BG là phần dài, bằng 2/3.', 'You took 1/3 of each median, which is GM + GN. AG and BG are the longer parts, 2/3 each.')
        ],
        wrongFeedback: q('AG = 2/3 AM và BG = 2/3 BN. Tính từng cái rồi cộng.', 'AG = 2/3 AM and BG = 2/3 BN. Work out each and add.'),
        explain: X('AG = ' + m + ' × 2/3, BG = ' + n + ' × 2/3, nên AG + BG = (' + m + ' + ' + n + ') : 3 × 2 = ' + s + ' : 3 × 2 = ' + ans + ' cm.', 'AG = ' + m + ' × 2/3, BG = ' + n + ' × 2/3, so AG + BG = (' + m + ' + ' + n + ') ÷ 3 × 2 = ' + s + ' ÷ 3 × 2 = ' + ans + ' cm.', ans)
      };
    } });

  /* ====================== box-cube (m7-prisms, Bài 36) ====================== */
  G.define({ id: 't7h-box-vol', lesson: 'm7-prisms', skill: 'box-cube', level: 1, num: 'real',
    make: function (r) {
      var a = r.int(3, 15), b = r.int(2, 10), c = r.int(2, 9), ans = a * b * c;
      return {
        prompt: q('Hình hộp chữ nhật có chiều dài ' + a + ' cm, chiều rộng ' + b + ' cm, chiều cao ' + c + ' cm. Tính thể tích.',
          'A rectangular prism is ' + a + ' cm long, ' + b + ' cm wide and ' + c + ' cm high. Find its volume.'),
        answer: ans, unit: CM3,
        errors: [
          E('surface', 2 * (a * b + b * c + a * c), 'Con tính diện tích toàn phần. Thể tích là dài × rộng × cao.', 'You found the total surface area. Volume is length × width × height.'),
          E('base-only', a * b, 'Con mới tính diện tích đáy ' + a + ' × ' + b + '. Còn phải nhân với chiều cao ' + c + ' cm.', 'You only found the base area ' + a + ' × ' + b + '. Multiply by the height ' + c + ' cm too.')
        ],
        wrongFeedback: q('Thể tích hình hộp chữ nhật = diện tích đáy × chiều cao.', 'Volume of a rectangular prism = base area × height.'),
        explain: X('V = ' + a + ' × ' + b + ' × ' + c + ' = ' + (a * b) + ' × ' + c + ' = ' + ans + ' cm³.', 'V = ' + a + ' × ' + b + ' × ' + c + ' = ' + (a * b) + ' × ' + c + ' = ' + ans + ' cm³.', ans)
      };
    } });

  G.define({ id: 't7h-box-height', lesson: 'm7-prisms', skill: 'box-cube', level: 2, num: 'real',
    make: function (r) {
      var a = r.int(3, 12), b = r.int(2, 10), h = r.int(2, 12), v = a * b * h;
      return {
        prompt: q('Hình hộp chữ nhật có thể tích ' + v + ' cm³, đáy là hình chữ nhật ' + a + ' cm × ' + b + ' cm. Tính chiều cao.',
          'A rectangular prism has volume ' + v + ' cm³ and a rectangular base ' + a + ' cm × ' + b + ' cm. Find its height.'),
        answer: h, unit: CM,
        errors: [
          E('one-divide', v / a, 'Con mới chia thể tích cho ' + a + '. Diện tích đáy là ' + a + ' × ' + b + ', phải chia cho cả hai.', 'You only divided the volume by ' + a + '. The base area is ' + a + ' × ' + b + ', so divide by both.'),
          E('other-divide', v / b, 'Con mới chia thể tích cho ' + b + '. Diện tích đáy là ' + a + ' × ' + b + ', phải chia cho cả hai.', 'You only divided the volume by ' + b + '. The base area is ' + a + ' × ' + b + ', so divide by both.')
        ],
        wrongFeedback: q('Chiều cao = thể tích : diện tích đáy. Tính diện tích đáy trước.', 'Height = volume ÷ base area. Work out the base area first.'),
        explain: X('Diện tích đáy = ' + a + ' × ' + b + ' = ' + (a * b) + ' cm². Chiều cao = ' + v + ' : ' + (a * b) + ' = ' + h + ' cm.', 'Base area = ' + a + ' × ' + b + ' = ' + (a * b) + ' cm². Height = ' + v + ' ÷ ' + (a * b) + ' = ' + h + ' cm.', h)
      };
    } });

  G.define({ id: 't7h-box-lateral', lesson: 'm7-prisms', skill: 'box-cube', level: 2, num: 'real',
    make: function (r) {
      var a = r.int(3, 15), b = r.int(2, 10), h = r.int(2, 12);
      if (a === b) b -= 1;   // a rectangle base, not a square one
      var c = 2 * (a + b), ans = c * h;
      return {
        prompt: q('Hình hộp chữ nhật có đáy ' + a + ' cm × ' + b + ' cm, chiều cao ' + h + ' cm. Tính diện tích xung quanh.',
          'A rectangular prism has a ' + a + ' cm × ' + b + ' cm base and height ' + h + ' cm. Find its lateral surface area.'),
        answer: ans, unit: CM2,
        errors: [
          E('half-perimeter', (a + b) * h, 'Con lấy ' + a + ' + ' + b + ' là nửa chu vi đáy. Chu vi đáy là 2 × (' + a + ' + ' + b + ') = ' + c + ' cm.', 'You used ' + a + ' + ' + b + ', half the base perimeter. The perimeter is 2 × (' + a + ' + ' + b + ') = ' + c + ' cm.'),
          E('with-bases', ans + 2 * a * b, 'Con cộng cả hai mặt đáy. Diện tích xung quanh chỉ gồm bốn mặt bên.', 'You added the two bases as well. Lateral area counts only the four side faces.'),
          E('volume', a * b * h, 'Con tính thể tích (dài × rộng × cao). Diện tích xung quanh = chu vi đáy × chiều cao.', 'You found the volume (length × width × height). Lateral area = base perimeter × height.')
        ],
        wrongFeedback: q('Diện tích xung quanh = chu vi đáy × chiều cao = 2 × (dài + rộng) × cao.', 'Lateral area = base perimeter × height = 2 × (length + width) × height.'),
        explain: X('Chu vi đáy = 2 × (' + a + ' + ' + b + ') = ' + c + ' cm. Sxq = ' + c + ' × ' + h + ' = ' + ans + ' cm².', 'Base perimeter = 2 × (' + a + ' + ' + b + ') = ' + c + ' cm. Lateral area = ' + c + ' × ' + h + ' = ' + ans + ' cm².', ans)
      };
    } });

  // Hình lập phương: năm kiểu hỏi (thể tích, diện tích xung quanh, diện tích sáu mặt, tìm cạnh từ thể tích hoặc từ Sxq).
  G.define({ id: 't7h-cube', lesson: 'm7-prisms', skill: 'box-cube', level: 3, num: 'real',
    make: function (r) {
      var kind = r.pick(['volume', 'lateral', 'total', 'edge-v', 'edge-l']);
      if (kind === 'volume') {
        var a = r.int(2, 12), v = a * a * a;
        return { prompt: q('Hình lập phương có cạnh ' + a + ' cm. Tính thể tích.', 'A cube has edges of ' + a + ' cm. Find its volume.'),
          answer: v, unit: CM3,
          errors: [
            E('times-three', 3 * a, 'Con lấy ' + a + ' × 3. Thể tích là cạnh × cạnh × cạnh: ' + a + ' × ' + a + ' × ' + a + '.', 'You did ' + a + ' × 3. Volume is edge × edge × edge: ' + a + ' × ' + a + ' × ' + a + '.'),
            E('base-only', a * a, 'Con mới tính diện tích một mặt ' + a + ' × ' + a + '. Còn phải nhân với cạnh ' + a + ' cm nữa.', 'You only found one face, ' + a + ' × ' + a + '. Multiply by the edge ' + a + ' cm once more.')
          ],
          wrongFeedback: q('Thể tích hình lập phương cạnh a là a³ = a × a × a.', 'The volume of a cube with edge a is a³ = a × a × a.'),
          explain: X('V = ' + a + ' × ' + a + ' × ' + a + ' = ' + v + ' cm³.', 'V = ' + a + ' × ' + a + ' × ' + a + ' = ' + v + ' cm³.', v) };
      }
      if (kind === 'lateral' || kind === 'total') {
        var e = r.int(2, 20), face = e * e, k = kind === 'lateral' ? 4 : 6, s = k * face;
        return { prompt: kind === 'lateral'
            ? q('Hình lập phương có cạnh ' + e + ' cm. Tính diện tích xung quanh.', 'A cube has edges of ' + e + ' cm. Find its lateral surface area.')
            : q('Con dán giấy kín cả sáu mặt một hộp lập phương cạnh ' + e + ' cm. Cần bao nhiêu xăng-ti-mét vuông giấy?', 'You cover all six faces of a cube box with edges of ' + e + ' cm. How many square centimetres of paper do you need?'),
          answer: s, unit: CM2,
          errors: kind === 'lateral' ? [
            E('six-faces', 6 * face, 'Con tính cả sáu mặt. Diện tích xung quanh chỉ gồm bốn mặt bên: 4 × ' + face + '.', 'You counted all six faces. Lateral area is only the four side faces: 4 × ' + face + '.'),
            E('perimeter', 4 * e, 'Con lấy 4 × ' + e + ' là chu vi đáy. Mỗi mặt bên có diện tích ' + e + ' × ' + e + ' = ' + face + ' cm².', 'You found 4 × ' + e + ', the base perimeter. Each side face has area ' + e + ' × ' + e + ' = ' + face + ' cm².')
          ] : [
            E('lateral-only', 4 * face, 'Con mới tính bốn mặt bên. Dán kín thì cộng thêm hai mặt đáy: 6 × ' + face + '.', 'You only counted four side faces. Covering it all adds the two bases: 6 × ' + face + '.'),
            E('one-face', face, 'Con mới tính một mặt. Hộp lập phương có sáu mặt bằng nhau.', 'You found one face. A cube box has six equal faces.')
          ],
          wrongFeedback: q('Mỗi mặt của hình lập phương là hình vuông, diện tích cạnh × cạnh.', 'Each face of a cube is a square with area edge × edge.'),
          explain: X('Một mặt có diện tích ' + e + ' × ' + e + ' = ' + face + ' cm². ' + k + ' mặt: ' + k + ' × ' + face + ' = ' + s + ' cm².', 'One face has area ' + e + ' × ' + e + ' = ' + face + ' cm². ' + k + ' faces: ' + k + ' × ' + face + ' = ' + s + ' cm².', s) };
      }
      var d = r.int(2, kind === 'edge-v' ? 10 : 12);
      if (kind === 'edge-v') {
        var vol = d * d * d;
        return { prompt: q('Hình lập phương có thể tích ' + vol + ' cm³. Cạnh dài bao nhiêu?', 'A cube has volume ' + vol + ' cm³. How long is each edge?'),
          answer: d, unit: CM,
          errors: [E('divide-three', vol / 3, 'Con chia thể tích cho 3. Phải tìm số nhân với chính nó ba lần ra ' + vol + '.', 'You divided the volume by 3. Find the number that, multiplied by itself three times, gives ' + vol + '.')],
          wrongFeedback: q('Thử từng số: số nào nhân với chính nó ba lần thì ra thể tích?', 'Try numbers: which one multiplied by itself three times gives the volume?'),
          explain: X(d + ' × ' + d + ' × ' + d + ' = ' + vol + ', nên cạnh dài ' + d + ' cm.', d + ' × ' + d + ' × ' + d + ' = ' + vol + ', so each edge is ' + d + ' cm.', d) };
      }
      var lat = 4 * d * d;
      return { prompt: q('Hình lập phương có diện tích xung quanh ' + lat + ' cm². Cạnh dài bao nhiêu?', 'A cube has lateral surface area ' + lat + ' cm². How long is each edge?'),
        answer: d, unit: CM,
        errors: [
          E('face-area', d * d, 'Con mới tìm được diện tích một mặt ' + lat + ' : 4 = ' + (d * d) + ' cm². Cạnh là số nhân với chính nó ra ' + (d * d) + '.', 'You found one face, ' + lat + ' ÷ 4 = ' + (d * d) + ' cm². The edge is the number that times itself gives ' + (d * d) + '.')
        ],
        wrongFeedback: q('Chia cho 4 được diện tích một mặt, rồi tìm cạnh của hình vuông đó.', 'Divide by 4 to get one face, then find the side of that square.'),
        explain: X('Một mặt có diện tích ' + lat + ' : 4 = ' + (d * d) + ' cm². ' + d + ' × ' + d + ' = ' + (d * d) + ', nên cạnh dài ' + d + ' cm.', 'One face has area ' + lat + ' ÷ 4 = ' + (d * d) + ' cm². ' + d + ' × ' + d + ' = ' + (d * d) + ', so each edge is ' + d + ' cm.', d) };
    } });

  /* ====================== prism-volume (m7-prisms, Bài 37) ====================== */
  G.define({ id: 't7h-tri-prism', lesson: 'm7-prisms', skill: 'prism-volume', level: 1, num: 'real',
    make: function (r) {
      var a = r.int(3, 14), d = r.int(3, 12), h = r.int(4, 15);
      if ((a * d) % 2 === 1) d += 1;
      var area = a * d / 2, ans = area * h;
      return {
        prompt: q('Lăng trụ đứng có đáy là tam giác với một cạnh ' + a + ' cm và đường cao ứng với cạnh đó ' + d + ' cm. Chiều cao lăng trụ ' + h + ' cm. Tính thể tích.',
          'A right prism has a triangular base with one side ' + a + ' cm and the height to that side ' + d + ' cm. The prism is ' + h + ' cm high. Find its volume.'),
        answer: ans, unit: CM3,
        errors: [
          E('no-half', a * d * h, 'Con dùng diện tích đáy ' + a + ' × ' + d + '. Đáy là tam giác nên diện tích chỉ bằng một nửa tích đó.', 'You used base area ' + a + ' × ' + d + '. The base is a triangle, so its area is half of that product.'),
          E('add-height', area + h, 'Con cộng diện tích đáy với chiều cao. Thể tích là diện tích đáy **nhân** chiều cao.', 'You added the base area and the height. Volume is base area **times** height.')
        ],
        wrongFeedback: q('Thể tích lăng trụ = diện tích đáy × chiều cao. Đáy là tam giác: diện tích = cạnh × đường cao : 2.', 'Prism volume = base area × height. The base is a triangle: area = side × height ÷ 2.'),
        explain: X('Diện tích đáy = ' + a + ' × ' + d + ' : 2 = ' + area + ' cm². V = ' + area + ' × ' + h + ' = ' + ans + ' cm³.', 'Base area = ' + a + ' × ' + d + ' ÷ 2 = ' + area + ' cm². V = ' + area + ' × ' + h + ' = ' + ans + ' cm³.', ans)
      };
    } });

  G.define({ id: 't7h-trap-prism', lesson: 'm7-prisms', skill: 'prism-volume', level: 3, num: 'real',
    make: function (r) {
      var a = r.int(3, 10), b = r.int(4, 14), d = r.int(2, 10), h = r.int(4, 12);
      if (a === b) b += 1;
      if (((a + b) * d) % 2 === 1) d += 1;
      var area = (a + b) * d / 2, ans = area * h;
      return {
        prompt: q('Lăng trụ đứng có đáy là hình thang hai đáy ' + a + ' cm và ' + b + ' cm, đường cao hình thang ' + d + ' cm. Chiều cao lăng trụ ' + h + ' cm. Tính thể tích.',
          'A right prism has a trapezium base with parallel sides ' + a + ' cm and ' + b + ' cm, trapezium height ' + d + ' cm. The prism is ' + h + ' cm high. Find its volume.'),
        answer: ans, unit: CM3,
        errors: [
          E('no-half', (a + b) * d * h, 'Con quên chia 2 khi tính diện tích hình thang: (' + a + ' + ' + b + ') × ' + d + ' : 2.', 'You forgot the ÷ 2 in the trapezium area: (' + a + ' + ' + b + ') × ' + d + ' ÷ 2.'),
          E('base-only', area, 'Con mới tính diện tích đáy ' + area + ' cm². Còn phải nhân với chiều cao lăng trụ ' + h + ' cm.', 'You only found the base area ' + area + ' cm². Multiply by the prism height ' + h + ' cm too.')
        ],
        wrongFeedback: q('Diện tích đáy hình thang = (đáy lớn + đáy bé) × đường cao : 2. Rồi nhân với chiều cao lăng trụ.', 'Trapezium area = (sum of parallel sides) × height ÷ 2. Then multiply by the prism height.'),
        explain: X('Diện tích đáy = (' + a + ' + ' + b + ') × ' + d + ' : 2 = ' + area + ' cm². V = ' + area + ' × ' + h + ' = ' + ans + ' cm³.', 'Base area = (' + a + ' + ' + b + ') × ' + d + ' ÷ 2 = ' + area + ' cm². V = ' + area + ' × ' + h + ' = ' + ans + ' cm³.', ans)
      };
    } });

  /* ====================== prism-faces (m7-prisms) ======================
   * Chương trình KNTT 7 chỉ có lăng trụ đứng tam giác (n = 3) và tứ giác (n = 4). Đa dạng đề bằng cách hỏi về
   * một khối hoặc về nhiều khối gộp lại (a khối tam giác và b khối tứ giác). */
  var THING = [
    ['Một lăng trụ đứng có đáy là ', '', 'A right prism whose base is a '],
    ['Một khối gỗ hình lăng trụ đứng, đáy là ', '', 'A wooden block shaped like a right prism, its base a '],
    ['Một hộp quà hình lăng trụ đứng, đáy là ', '', 'A gift box shaped like a right prism, its base a '],
    ['Một chiếc đèn lồng hình lăng trụ đứng, đáy là ', '', 'A lantern shaped like a right prism, its base a ']
  ];
  var BASE_NAME = { 3: ['tam giác', 'triangle'], 4: ['tứ giác', 'quadrilateral'] };
  var OBJS = [['khối gỗ', 'wooden blocks'], ['hộp quà', 'gift boxes'], ['đèn lồng', 'lanterns'], ['mô hình', 'models']];
  /** Mô tả một khối (n = 3 hoặc 4). */
  function oneThing(r) {
    var t = r.pick(THING), n = r.pick([3, 4]);
    return { n: n, vi: t[0] + BASE_NAME[n][0], en: t[2] + BASE_NAME[n][1] };
  }
  /** Mô tả a khối đáy tam giác và b khối đáy tứ giác. */
  function manyThings(r) {
    var o = r.pick(OBJS), a = r.int(2, 7), b = r.int(2, 7);
    return { a: a, b: b,
      vi: 'Con có ' + a + ' ' + o[0] + ' hình lăng trụ đứng tam giác và ' + b + ' ' + o[0] + ' hình lăng trụ đứng tứ giác',
      en: 'You have ' + a + ' ' + o[1] + ' shaped like right triangular prisms and ' + b + ' ' + o[1] + ' shaped like right quadrilateral prisms' };
  }
  var HAS = [['Một lăng trụ đứng', 'A right prism'], ['Một khối gỗ hình lăng trụ đứng', 'A wooden block shaped like a right prism'], ['Một hộp quà hình lăng trụ đứng', 'A gift box shaped like a right prism']];

  G.define({ id: 't7h-pf-faces', lesson: 'm7-prisms', skill: 'prism-faces', level: 1, num: 'real',
    make: function (r) {
      if (r.next() < 0.5) {
        var t = oneThing(r), n = t.n, ans = n + 2;
        return {
          prompt: q(t.vi + '. Có tất cả bao nhiêu mặt?', t.en + '. How many faces does it have in all?'),
          answer: ans,
          errors: [
            E('side-only', n, 'Con mới đếm các mặt bên. Còn hai mặt đáy nữa (trên và dưới).', 'You counted only the side faces. There are two base faces too (top and bottom).'),
            E('one-base', n + 1, 'Con đếm thiếu một mặt đáy. Lăng trụ có hai mặt đáy, trên và dưới.', 'You missed one base. A prism has two bases, top and bottom.')
          ],
          wrongFeedback: q('Đáy có ' + n + ' cạnh thì có ' + n + ' mặt bên. Cộng thêm 2 mặt đáy.', 'A base with ' + n + ' sides gives ' + n + ' side faces. Add the 2 bases.'),
          explain: X(n + ' mặt bên và 2 mặt đáy: ' + n + ' + 2 = ' + ans + '.', n + ' side faces and 2 bases: ' + n + ' + 2 = ' + ans + '.', ans)
        };
      }
      var m = manyThings(r), a = m.a, b = m.b, ans2 = 5 * a + 6 * b, side = 3 * a + 4 * b;
      return {
        prompt: q(m.vi + '. Tất cả có bao nhiêu mặt?', m.en + '. How many faces do they have in all?'),
        answer: ans2,
        errors: [
          E('side-only', side, 'Con mới đếm các mặt bên (' + side + '). Mỗi khối còn hai mặt đáy nữa.', 'You counted only the side faces (' + side + '). Each solid has two bases too.'),
          E('one-base', side + a + b, 'Con đếm thiếu một mặt đáy ở mỗi khối. Mỗi lăng trụ có hai mặt đáy.', 'You missed one base on each solid. Every prism has two bases.')
        ],
        wrongFeedback: q('Lăng trụ đáy tam giác có 3 + 2 = 5 mặt, đáy tứ giác có 4 + 2 = 6 mặt. Nhân với số khối rồi cộng lại.', 'A triangular prism has 3 + 2 = 5 faces, a quadrilateral one has 4 + 2 = 6. Multiply by how many of each, then add.'),
        explain: X('Lăng trụ tam giác có 5 mặt, lăng trụ tứ giác có 6 mặt. Tổng: ' + a + ' × 5 + ' + b + ' × 6 = ' + (5 * a) + ' + ' + (6 * b) + ' = ' + ans2 + '.', 'A triangular prism has 5 faces, a quadrilateral one has 6. Total: ' + a + ' × 5 + ' + b + ' × 6 = ' + (5 * a) + ' + ' + (6 * b) + ' = ' + ans2 + '.', ans2)
      };
    } });

  G.define({ id: 't7h-pf-edges', lesson: 'm7-prisms', skill: 'prism-faces', level: 2, num: 'real',
    make: function (r) {
      if (r.next() < 0.5) {
        var t = oneThing(r), n = t.n, ans = 3 * n;
        return {
          prompt: q(t.vi + '. Có tất cả bao nhiêu cạnh?', t.en + '. How many edges does it have in all?'),
          answer: ans,
          errors: [
            E('no-sides', 2 * n, 'Con đếm cạnh của hai đáy, ' + n + ' + ' + n + ', mà quên các cạnh bên. Có ' + n + ' cạnh bên nữa.', 'You counted the edges of the two bases, ' + n + ' + ' + n + ', and forgot the lateral edges. There are ' + n + ' more.'),
            E('faces', n + 2, 'Con đếm số mặt (' + n + ' + 2). Đề hỏi số cạnh: hai đáy mỗi đáy ' + n + ' cạnh, cộng ' + n + ' cạnh bên.', 'You counted faces (' + n + ' + 2). The question asks for edges: ' + n + ' on each base, plus ' + n + ' lateral edges.')
          ],
          wrongFeedback: q('Mỗi đáy có ' + n + ' cạnh. Thêm ' + n + ' cạnh bên nối hai đáy.', 'Each base has ' + n + ' edges. Add ' + n + ' lateral edges joining the bases.'),
          explain: X('Hai đáy: ' + n + ' + ' + n + ' = ' + (2 * n) + ' cạnh. Cạnh bên: ' + n + '. Tổng ' + (2 * n) + ' + ' + n + ' = ' + ans + '.', 'Two bases: ' + n + ' + ' + n + ' = ' + (2 * n) + ' edges. Lateral edges: ' + n + '. Total ' + (2 * n) + ' + ' + n + ' = ' + ans + '.', ans)
        };
      }
      var m = manyThings(r), a = m.a, b = m.b, ans2 = 9 * a + 12 * b;
      return {
        prompt: q(m.vi + '. Tất cả có bao nhiêu cạnh?', m.en + '. How many edges do they have in all?'),
        answer: ans2,
        errors: [
          E('no-sides', 6 * a + 8 * b, 'Con mới đếm cạnh của các mặt đáy, quên các cạnh bên. Mỗi khối còn có cạnh bên nối hai đáy.', 'You counted only the base edges and forgot the lateral edges. Each solid also has lateral edges joining its bases.'),
          E('faces', 5 * a + 6 * b, 'Con đếm số mặt. Đề hỏi số cạnh: lăng trụ tam giác có 9 cạnh, lăng trụ tứ giác có 12 cạnh.', 'You counted faces. The question asks for edges: a triangular prism has 9 and a quadrilateral one has 12.')
        ],
        wrongFeedback: q('Lăng trụ đáy n cạnh có 3 × n cạnh: tam giác 9 cạnh, tứ giác 12 cạnh. Nhân với số khối rồi cộng lại.', 'A prism with an n-sided base has 3 × n edges: 9 for a triangle base, 12 for a quadrilateral. Multiply by how many of each, then add.'),
        explain: X('Lăng trụ tam giác có 9 cạnh, lăng trụ tứ giác có 12 cạnh. Tổng: ' + a + ' × 9 + ' + b + ' × 12 = ' + (9 * a) + ' + ' + (12 * b) + ' = ' + ans2 + '.', 'A triangular prism has 9 edges, a quadrilateral one has 12. Total: ' + a + ' × 9 + ' + b + ' × 12 = ' + (9 * a) + ' + ' + (12 * b) + ' = ' + ans2 + '.', ans2)
      };
    } });

  G.define({ id: 't7h-pf-vertices', lesson: 'm7-prisms', skill: 'prism-faces', level: 3, num: 'real',
    make: function (r) {
      if (r.next() < 0.4) {
        var f = r.pick([5, 6]), h = r.pick(HAS), n = f - 2, ans = 2 * n;
        return {
          prompt: q(h[0] + ' có ' + f + ' mặt. Hỏi nó có bao nhiêu đỉnh?', h[1] + ' has ' + f + ' faces. How many vertices does it have?'),
          answer: ans,
          errors: [
            E('base-sides', n, 'Con tìm ra số cạnh của đáy (' + n + ') rồi dừng. Mỗi đáy có ' + n + ' đỉnh, hai đáy thì gấp đôi.', 'You found the number of sides of the base (' + n + ') and stopped. Each base has ' + n + ' vertices, and there are two bases.'),
            E('twice-faces', 2 * f, 'Con nhân đôi số mặt. Phải bớt 2 mặt đáy trước để ra số cạnh đáy, rồi mới nhân đôi.', 'You doubled the number of faces. First remove the 2 bases to get the sides of the base, then double.')
          ],
          wrongFeedback: q('Số mặt bên = số mặt − 2 = số cạnh của đáy. Số đỉnh = 2 × số cạnh của đáy.', 'Side faces = faces − 2 = number of sides of the base. Vertices = 2 × sides of the base.'),
          explain: X('Bớt 2 mặt đáy: ' + f + ' − 2 = ' + n + ' mặt bên, nên đáy có ' + n + ' cạnh. Số đỉnh: 2 × ' + n + ' = ' + ans + '.', 'Take off the 2 bases: ' + f + ' − 2 = ' + n + ' side faces, so the base has ' + n + ' sides. Vertices: 2 × ' + n + ' = ' + ans + '.', ans)
        };
      }
      var m = manyThings(r), a = m.a, b = m.b, ans2 = 6 * a + 8 * b;
      return {
        prompt: q(m.vi + '. Tất cả có bao nhiêu đỉnh?', m.en + '. How many vertices do they have in all?'),
        answer: ans2,
        errors: [
          E('one-base', 3 * a + 4 * b, 'Con mới đếm đỉnh của một mặt đáy ở mỗi khối. Mỗi khối có hai mặt đáy nên số đỉnh gấp đôi.', 'You counted the vertices of only one base on each solid. Each solid has two bases, so double it.'),
          E('edges', 9 * a + 12 * b, 'Con đếm số cạnh. Đề hỏi số đỉnh: lăng trụ tam giác có 6 đỉnh, lăng trụ tứ giác có 8 đỉnh.', 'You counted edges. The question asks for vertices: a triangular prism has 6 and a quadrilateral one has 8.')
        ],
        wrongFeedback: q('Số đỉnh = 2 × số cạnh của đáy: tam giác 6 đỉnh, tứ giác 8 đỉnh. Nhân với số khối rồi cộng lại.', 'Vertices = 2 × sides of the base: 6 for a triangle base, 8 for a quadrilateral. Multiply by how many of each, then add.'),
        explain: X('Lăng trụ tam giác có 6 đỉnh, lăng trụ tứ giác có 8 đỉnh. Tổng: ' + a + ' × 6 + ' + b + ' × 8 = ' + (6 * a) + ' + ' + (8 * b) + ' = ' + ans2 + '.', 'A triangular prism has 6 vertices, a quadrilateral one has 8. Total: ' + a + ' × 6 + ' + b + ' × 8 = ' + (6 * a) + ' + ' + (8 * b) + ' = ' + ans2 + '.', ans2)
      };
    } });

  G.define({ id: 't7h-pf-faces-edges', lesson: 'm7-prisms', skill: 'prism-faces', level: 3, num: 'real',
    make: function (r) {
      if (r.next() < 0.4) {
        var n = r.pick([3, 4]), h = r.pick(HAS), e = 3 * n, ans = n + 2;
        return {
          prompt: q(h[0] + ' có ' + e + ' cạnh. Hỏi nó có bao nhiêu mặt?', h[1] + ' has ' + e + ' edges. How many faces does it have?'),
          answer: ans,
          errors: [
            E('no-bases', n, 'Con tìm ra ' + n + ' rồi dừng. Đó là số mặt bên. Còn hai mặt đáy nữa.', 'You found ' + n + ' and stopped. That is the number of side faces. There are two bases too.'),
            E('one-base', n + 1, 'Con đếm thiếu một mặt đáy. Lăng trụ có hai mặt đáy.', 'You missed one base. A prism has two bases.')
          ],
          wrongFeedback: q('Số cạnh = 3 × số cạnh của đáy. Chia số cạnh cho 3, rồi cộng 2 mặt đáy.', 'Edges = 3 × sides of the base. Divide the edges by 3, then add the 2 bases.'),
          explain: X('Số cạnh của đáy: ' + e + ' : 3 = ' + n + ', nên có ' + n + ' mặt bên. Cộng 2 mặt đáy: ' + n + ' + 2 = ' + ans + '.', 'Sides of the base: ' + e + ' ÷ 3 = ' + n + ', so ' + n + ' side faces. Add the 2 bases: ' + n + ' + 2 = ' + ans + '.', ans)
        };
      }
      var m = manyThings(r), a = m.a, b = m.b, ans2 = 3 * a + 4 * b;
      return {
        prompt: q(m.vi + '. Tất cả có bao nhiêu mặt bên?', m.en + '. How many side faces do they have in all?'),
        answer: ans2,
        errors: [
          E('with-bases', 5 * a + 6 * b, 'Con đếm cả hai mặt đáy của mỗi khối. Đề chỉ hỏi các mặt bên.', 'You counted the two bases of each solid too. The question asks only for side faces.'),
          E('bases-only', 2 * (a + b), 'Con đếm các mặt đáy (mỗi khối hai mặt). Đề hỏi các mặt bên.', 'You counted the base faces (two per solid). The question asks for the side faces.')
        ],
        wrongFeedback: q('Số mặt bên bằng số cạnh của đáy: lăng trụ tam giác có 3 mặt bên, tứ giác có 4 mặt bên. Nhân với số khối rồi cộng lại.', 'Side faces = sides of the base: 3 for a triangle base, 4 for a quadrilateral. Multiply by how many of each, then add.'),
        explain: X('Lăng trụ tam giác có 3 mặt bên, lăng trụ tứ giác có 4 mặt bên. Tổng: ' + a + ' × 3 + ' + b + ' × 4 = ' + (3 * a) + ' + ' + (4 * b) + ' = ' + ans2 + '.', 'A triangular prism has 3 side faces, a quadrilateral one has 4. Total: ' + a + ' × 3 + ' + b + ' × 4 = ' + (3 * a) + ' + ' + (4 * b) + ' = ' + ans2 + '.', ans2)
      };
    } });
})(typeof window !== 'undefined' ? window : globalThis);
