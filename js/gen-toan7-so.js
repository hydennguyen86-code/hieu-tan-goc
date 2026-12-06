/* Mẫu câu sinh theo tham số cho Toán 7, nhóm "số" (KL.gen, js/gen.js). Số liệu theo SGK Kết nối tri thức Toán 7, chương số.
 * Kỹ năng và mẫu (id mẫu bắt đầu bằng t7-):
 *   r-sign   (m7-rational)        t7-rsign-add, t7-rsign-sub, t7-rsign-mul, t7-rsign-div        cộng, trừ, nhân, chia số hữu tỉ (thập phân)
 *   r-frac   (m7-rational)        t7-rfrac-add, t7-rfrac-sub, t7-rfrac-mul, t7-rfrac-div        phân số, đáp số thập phân hữu hạn
 *   pow-sign (m7-powers)          t7-powsign-int, t7-powsign-minus, t7-powsign-combo           dấu của luỹ thừa cơ số âm
 *   pow-rules(m7-powers)          t7-powrules-mul, -div, -pow, -mix                            tìm số mũ của kết quả
 *   pow-value(m7-powers)          t7-powval-dec2, t7-powval-dec3, t7-powval-frac               giá trị luỹ thừa cơ số thập phân, phân số
 *   ot-order (m7-order-transpose) t7-otorder-1, t7-otorder-2, t7-otorder-3                     thứ tự thực hiện các phép tính
 *   ot-move  (m7-order-transpose) t7-otmove-add, t7-otmove-mul, t7-otmove-both                tìm x bằng chuyển vế
 *   real-sqrt(m7-real)            t7-sqrt-int, t7-sqrt-dec, t7-sqrt-sum                        căn bậc hai số học
 *   real-round(m7-real)           t7-round-dec, t7-round-int, t7-round-div                     làm tròn đến hàng chỉ định
 *   real-sets(m7-real)            t7-abs-basic, t7-abs-sum, t7-abs-diff                        giá trị tuyệt đối
 * Luỹ thừa viết bằng chữ số mũ (2⁴) như bài m7-powers; nhân dùng × (số hữu tỉ) hoặc · (luỹ thừa, thứ tự phép tính), chia dùng dấu hai chấm (tiếng Anh ÷).
 * Mọi đáp số tự tính bằng JS, thập phân hữu hạn không quá 3 chữ số sau dấu phẩy. tests/gen-toan7-so.test.js kiểm từng mẫu trên 600 seed.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.gen) return;
  var G = KL.gen;
  var RAT = 'm7-rational', POW = 'm7-powers', ORD = 'm7-order-transpose', REAL = 'm7-real';
  var SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹', SUP_N = 'ⁿ';
  var DEC = { vi: 'Viết kết quả dưới dạng số thập phân.', en: 'Write the answer as a decimal.' };

  function bi(fn) { return { vi: fn('vi'), en: fn('en') }; }
  function q(vi, en) { return { vi: vi, en: en }; }
  function n(x, L) { return G.dec(x, L); }                                   // −1,25 / −1.25
  function p(x, L) { var s = G.dec(x, L); return x < 0 ? '(' + s + ')' : s; }   // number in a bracket when negative
  function sup(k) { return String(k).split('').map(function (c) { return SUP.charAt(Number(c)); }).join(''); }
  function zs(k) { return k < 0 ? '\u2212' + (-k) : String(k); }   // a whole number with a real minus sign
  function rd(x) { return Math.round(x * 1e6) / 1e6; }
  function tol(x) { return Math.abs(x - Math.round(x)) < 1e-9 ? undefined : 0.0001; }   // 0,0001: answers go to 3 decimals, so 0 must not pass for 0,001
  function decs(x) { for (var k = 0; k <= 3; k++) { var m = Math.pow(10, k); if (Math.abs(Math.round(x * m) - x * m) < 1e-7) return k; } return -1; }
  function sgn(r) { return r.next() < 0.5 ? -1 : 1; }
  function gcd(a, b) { return b ? gcd(b, a % b) : Math.abs(a); }
  function lcm(a, b) { return a / gcd(a, b) * b; }
  function ipow(b, e) { var v = 1; for (var i = 0; i < e; i++) v *= b; return v; }
  function sameSide(sa, sb) { return sa * sb > 0; }
  function tries(fn) { for (var i = 0; i < 60; i++) { var o = fn(); if (o) return o; } return null; }
  function pair(list, r) { return r.pick(list); }
  function dv(L) { return L === 'en' ? ' ÷ ' : ' : '; }   // division sign: vi ":" as in the textbook, en "÷"
  /** a numerator 1..b−1 that makes a/b a fraction in lowest terms */
  function coprime(r, b) { var list = []; for (var i = 1; i < b; i++) if (gcd(i, b) === 1) list.push(i); return r.pick(list); }

  /** "Tính X." with three wordings, so a child does not meet the same sentence every time. extra: { vi, en } added after the question. */
  function ask(r, ex, extra) {
    var k = r.int(0, 2);
    return bi(function (L) {
      var e = ex(L), s;
      if (L === 'vi') s = k === 0 ? 'Tính ' + e + '.' : k === 1 ? 'Giá trị của ' + e + ' bằng bao nhiêu?' : 'Kết quả của ' + e + ' là bao nhiêu?';
      else s = k === 0 ? 'Compute ' + e + '.' : k === 1 ? 'What is the value of ' + e + '?' : 'What is ' + e + '?';
      return extra ? s + ' ' + extra[L] : s;
    });
  }
  /** a fraction a/b with sign s; wrapped in brackets when negative or when wrap is true */
  function fz(s, a, b, wrap) { var t = a + '/' + b; return s < 0 ? '(−' + t + ')' : wrap ? '(' + t + ')' : t; }
  /** a fraction with a signed numerator, in brackets when negative: (−15/40) */
  function fn_(num, den) { return num < 0 ? '(−' + (-num) + '/' + den + ')' : num + '/' + den; }

  /* =====================================================================================================
   * r-sign: dấu khi cộng, trừ, nhân, chia số hữu tỉ viết dưới dạng thập phân
   * ===================================================================================================== */
  G.define({ id: 't7-rsign-add', lesson: RAT, skill: 'r-sign', level: 1, num: 'real',
    make: function (r) {
      var sa = sgn(r), a = r.int(10, 99) / 10, b = r.int(2, 40) * 0.25, swap = r.next() < 0.5;
      var A = sa * a, B = -sa * b, first = swap ? B : A, second = swap ? A : B;
      var ans = rd(A + B);
      if (ans === 0) return null;
      var aa = Math.abs(A), bb = Math.abs(B), bigAbs = Math.max(aa, bb), smallAbs = Math.min(aa, bb), big = aa > bb ? A : B;
      var ex = function (L) { return p(first, L) + ' + ' + p(second, L); };
      return {
        prompt: ask(r, ex), answer: ans, tolerance: tol(ans),
        errors: [
          { code: 'sign', value: rd(-ans), feedback: bi(function (L) { return L === 'vi' ? 'Con trừ đúng độ lớn nhưng đặt sai dấu. Dấu của tổng là dấu của số có giá trị tuyệt đối lớn hơn, ở đây là ' + p(big, L) + '.' : 'The size is right but the sign is wrong. The sign of the sum is the sign of the number with the larger absolute value, here ' + p(big, L) + '.'; }) },
          { code: 'add-abs', value: rd((big < 0 ? -1 : 1) * (a + b)), feedback: bi(function (L) { return L === 'vi' ? 'Con cộng hai giá trị tuyệt đối. Hai số khác dấu thì phải lấy hiệu: ' + n(bigAbs, L) + ' − ' + n(smallAbs, L) + '.' : 'You added the absolute values. Numbers with different signs need a difference: ' + n(bigAbs, L) + ' − ' + n(smallAbs, L) + '.'; }) }
        ],
        wrongFeedback: q('Hai số khác dấu: lấy hiệu hai giá trị tuyệt đối, dấu theo số có giá trị tuyệt đối lớn hơn.', 'Different signs: subtract the absolute values and keep the sign of the larger one.'),
        explain: bi(function (L) { return L === 'vi' ? 'Hai số khác dấu nên lấy hiệu hai giá trị tuyệt đối: ' + n(bigAbs, L) + ' − ' + n(smallAbs, L) + ' = ' + n(rd(bigAbs - smallAbs), L) + ', mang dấu của ' + p(big, L) + '. Vậy ' + ex(L) + ' = ' + n(ans, L) + '.' : 'Different signs, so subtract the absolute values: ' + n(bigAbs, L) + ' − ' + n(smallAbs, L) + ' = ' + n(rd(bigAbs - smallAbs), L) + ', with the sign of ' + p(big, L) + '. So ' + ex(L) + ' = ' + n(ans, L) + '.'; })
      };
    } });

  G.define({ id: 't7-rsign-sub', lesson: RAT, skill: 'r-sign', level: 2, num: 'real',
    make: function (r) {
      var sa = sgn(r), sb = sgn(r), a = r.int(10, 99) / 10, b = r.int(2, 40) * 0.25;
      if (sa > 0 && sb > 0) sb = -1;
      var A = sa * a, B = sb * b, ans = rd(A - B);
      if (ans === 0) return null;
      var ex = function (L) { return p(A, L) + ' − ' + p(B, L); };
      return {
        prompt: ask(r, ex), answer: ans, tolerance: tol(ans),
        errors: [
          { code: 'no-flip', value: rd(A + B), feedback: bi(function (L) { return L === 'vi' ? 'Con tính ' + p(A, L) + ' + ' + p(B, L) + '. Trừ đi ' + p(B, L) + ' là cộng với số đối của nó, tức ' + p(-B, L) + '.' : 'You did ' + p(A, L) + ' + ' + p(B, L) + '. Subtracting ' + p(B, L) + ' means adding its opposite, ' + p(-B, L) + '.'; }) },
          { code: 'sign', value: rd(-ans), feedback: bi(function (L) { return L === 'vi' ? 'Độ lớn đúng nhưng dấu sai. Viết lại thành ' + p(A, L) + ' + ' + p(-B, L) + ' rồi áp dụng quy tắc cộng hai số.' : 'The size is right but the sign is wrong. Rewrite it as ' + p(A, L) + ' + ' + p(-B, L) + ' and use the rule for adding.'; }) }
        ],
        wrongFeedback: q('Trừ đi một số là cộng với số đối của nó. Đổi phép trừ thành phép cộng trước.', 'Subtracting a number means adding its opposite. Turn the subtraction into an addition first.'),
        explain: bi(function (L) { return L === 'vi' ? 'Trừ đi ' + p(B, L) + ' là cộng với ' + p(-B, L) + ': ' + p(A, L) + ' + ' + p(-B, L) + ' = ' + n(ans, L) + '.' : 'Subtracting ' + p(B, L) + ' means adding ' + p(-B, L) + ': ' + p(A, L) + ' + ' + p(-B, L) + ' = ' + n(ans, L) + '.'; })
      };
    } });

  G.define({ id: 't7-rsign-mul', lesson: RAT, skill: 'r-sign', level: 2, num: 'real',
    make: function (r) {
      var sa = sgn(r), sb = sgn(r), ai = r.int(2, 40), bi_ = r.int(2, 25);
      if (ai === 10) ai = 12;   // no factor ±1: too easy
      if (bi_ === 10) bi_ = 15;
      var a = ai / 10, b = bi_ / 10;
      var A = sa * a, B = sb * b, ab = rd(a * b), ans = rd(A * B), same = sameSide(sa, sb);
      var ex = function (L) { return p(A, L) + ' × ' + p(B, L); };
      var errors = [];
      // the misplaced point only makes sense when both factors really have a decimal digit
      if (ai % 10 !== 0 && bi_ % 10 !== 0) errors.push({ code: 'point', value: rd(ans * 10), feedback: q('Hai thừa số đều có 1 chữ số sau dấu phẩy nên tích có 2 chữ số sau dấu phẩy. Con đặt dấu phẩy sai chỗ.', 'Both factors have 1 decimal digit, so the product has 2. You put the decimal point in the wrong place.') });
      errors.push({ code: 'sign', value: rd(-ans), feedback: same ? q('Hai số cùng dấu thì tích dương. Con đã cho tích âm.', 'Two numbers with the same sign give a positive product. You made it negative.') : q('Hai số khác dấu thì tích âm. Con đã cho tích dương.', 'Two numbers with different signs give a negative product. You made it positive.') });
      return {
        prompt: ask(r, ex), answer: ans, tolerance: tol(ans), errors: errors,
        wrongFeedback: q('Xét dấu trước (cùng dấu: dương, khác dấu: âm), rồi nhân hai giá trị tuyệt đối.', 'Sign first (same sign: positive, different: negative), then multiply the absolute values.'),
        explain: bi(function (L) { return L === 'vi' ? 'Hai số ' + (same ? 'cùng dấu nên tích dương' : 'khác dấu nên tích âm') + '. Độ lớn: ' + n(a, L) + ' × ' + n(b, L) + ' = ' + n(ab, L) + '. Vậy ' + ex(L) + ' = ' + n(ans, L) + '.' : 'The signs are ' + (same ? 'the same, so the product is positive' : 'different, so the product is negative') + '. Size: ' + n(a, L) + ' × ' + n(b, L) + ' = ' + n(ab, L) + '. So ' + ex(L) + ' = ' + n(ans, L) + '.'; })
      };
    } });

  G.define({ id: 't7-rsign-div', lesson: RAT, skill: 'r-sign', level: 3, num: 'real',
    make: function (r) {
      var d = r.pick([0.2, 0.4, 0.5, 1.5, 2.5]), Q = r.int(2, 40) / 10, sa = sgn(r), sb = sgn(r);
      var D = rd(Q * d), A = sa * D, B = sb * d, ans = rd(sa * sb * Q), same = sameSide(sa, sb);
      var ex = function (L) { return p(A, L) + dv(L) + p(B, L); };
      return {
        prompt: ask(r, ex), answer: ans, tolerance: tol(ans),
        errors: [
          { code: 'sign', value: rd(-ans), feedback: same ? q('Hai số cùng dấu thì thương dương. Con đã cho thương âm.', 'Two numbers with the same sign give a positive quotient. You made it negative.') : q('Hai số khác dấu thì thương âm. Con đã cho thương dương.', 'Two numbers with different signs give a negative quotient. You made it positive.') },
          { code: 'point', value: rd(ans / 10), feedback: q('Con dịch dấu phẩy sai. Nhân cả số bị chia và số chia với 10 (hoặc 100) để số chia thành số nguyên rồi mới chia.', 'You moved the decimal point wrongly. Multiply both numbers by 10 (or 100) so the divisor is whole, then divide.') }
        ],
        wrongFeedback: q('Xét dấu trước, rồi chia hai giá trị tuyệt đối.', 'Sign first, then divide the absolute values.'),
        explain: bi(function (L) { return L === 'vi' ? 'Hai số ' + (same ? 'cùng dấu nên thương dương' : 'khác dấu nên thương âm') + '. Độ lớn: ' + n(D, L) + dv(L) + n(d, L) + ' = ' + n(Q, L) + '. Vậy ' + ex(L) + ' = ' + n(ans, L) + '.' : 'The signs are ' + (same ? 'the same, so the quotient is positive' : 'different, so the quotient is negative') + '. Size: ' + n(D, L) + dv(L) + n(d, L) + ' = ' + n(Q, L) + '. So ' + ex(L) + ' = ' + n(ans, L) + '.'; })
      };
    } });

  /* =====================================================================================================
   * r-frac: cộng, trừ, nhân, chia phân số; đáp số viết thập phân hữu hạn
   * ===================================================================================================== */
  var DEN = [2, 4, 5, 8, 10];
  G.define({ id: 't7-rfrac-add', lesson: RAT, skill: 'r-frac', level: 1, num: 'real',
    make: function (r) {
      var b = r.pick(DEN), d = r.pick(DEN.filter(function (x) { return x !== b; })), a = coprime(r, b), c = coprime(r, d);
      var ans = rd(a / b + c / d), L0 = lcm(b, d), na = a * (L0 / b), nb = c * (L0 / d);
      var ex = function () { return a + '/' + b + ' + ' + c + '/' + d; };
      return {
        prompt: ask(r, ex, DEC), answer: ans, tolerance: tol(ans),
        errors: [
          { code: 'tops-bottoms', value: rd((a + c) / (b + d)), feedback: q('Con cộng tử với tử và mẫu với mẫu. Hai phân số khác mẫu phải quy đồng mẫu số rồi mới cộng tử.', 'You added top to top and bottom to bottom. Fractions with different denominators need a common denominator first.') },
          { code: 'multiply', value: rd(a * c / (b * d)), feedback: q('Con nhân hai phân số, nhưng đề cho phép cộng. Quy đồng mẫu số rồi cộng hai tử số.', 'You multiplied, but the question asks for a sum. Use a common denominator, then add the tops.') }
        ],
        wrongFeedback: q('Quy đồng mẫu số, cộng các tử số, rồi đổi kết quả ra số thập phân.', 'Use a common denominator, add the tops, then write the result as a decimal.'),
        explain: bi(function (L) { return L === 'vi' ? 'Quy đồng mẫu số về ' + L0 + ': ' + na + '/' + L0 + ' + ' + nb + '/' + L0 + ' = ' + (na + nb) + '/' + L0 + ' = ' + n(ans, L) + '.' : 'Common denominator ' + L0 + ': ' + na + '/' + L0 + ' + ' + nb + '/' + L0 + ' = ' + (na + nb) + '/' + L0 + ' = ' + n(ans, L) + '.'; })
      };
    } });

  G.define({ id: 't7-rfrac-sub', lesson: RAT, skill: 'r-frac', level: 2, num: 'real',
    make: function (r) { return tries(function () { return makeSub(r); }); } });
  function makeSub(r) {
      var b = r.pick(DEN), d = r.pick(DEN.filter(function (x) { return x !== b; })), a = coprime(r, b), c = coprime(r, d);
      var sa = sgn(r), sb = sgn(r), plus = r.next() < 0.5;
      if (sa > 0 && sb > 0 && plus) sa = -1;
      var L0 = lcm(b, d), na = sa * a * (L0 / b), nb = sb * c * (L0 / d), N = plus ? na + nb : na - nb;
      var ans = rd(N / L0);
      if (ans === 0) return null;
      var topWrong = rd(((sa * a) + (plus ? 1 : -1) * (sb * c)) / (b + d));
      var ex = function () { return fz(sa, a, b) + (plus ? ' + ' : ' − ') + fz(sb, c, d); };
      return {
        prompt: ask(r, ex, DEC), answer: ans, tolerance: tol(ans),
        errors: [
          { code: 'tops-bottoms', value: topWrong, feedback: q('Con cộng, trừ tử với tử và mẫu với mẫu. Phải quy đồng mẫu số rồi mới tính trên các tử số.', 'You worked top with top and bottom with bottom. Make a common denominator first, then work on the tops.') },
          { code: 'sign', value: rd(-ans), feedback: q('Độ lớn đúng nhưng dấu sai. Sau khi quy đồng, tính các tử số như tính số nguyên: chú ý quy tắc dấu.', 'The size is right but the sign is wrong. After the common denominator, work out the tops like whole numbers and mind the signs.') }
        ],
        wrongFeedback: q('Quy đồng mẫu số, tính các tử số (chú ý dấu), rồi đổi ra số thập phân.', 'Use a common denominator, work out the tops (mind the signs), then write it as a decimal.'),
        explain: bi(function (L) { return L === 'vi' ? 'Quy đồng mẫu số về ' + L0 + ': ' + fn_(na, L0) + (plus ? ' + ' : ' − ') + fn_(nb, L0) + ' = ' + zs(N) + '/' + L0 + ' = ' + n(ans, L) + '.' : 'Common denominator ' + L0 + ': ' + fn_(na, L0) + (plus ? ' + ' : ' − ') + fn_(nb, L0) + ' = ' + zs(N) + '/' + L0 + ' = ' + n(ans, L) + '.'; })
      };
  }

  var DEN2 = [2, 3, 4, 5, 6, 8, 10];
  G.define({ id: 't7-rfrac-mul', lesson: RAT, skill: 'r-frac', level: 2, num: 'real',
    make: function (r) {
      return tries(function () {
        var b = r.pick(DEN2), d = r.pick(DEN2), a = r.int(1, 9), c = r.int(1, 9), sa = sgn(r), sb = sgn(r);
        if (gcd(a, b) !== 1 || gcd(c, d) !== 1) return null;   // fractions in lowest terms (and not whole numbers)
        var N = sa * sb * a * c, M = b * d, ans = rd(N / M);
        if (decs(ans) < 0) return null;
        var ex = function () { return fz(sa, a, b, true) + ' × ' + fz(sb, c, d, true); };
        return {
          prompt: ask(r, ex, DEC), answer: ans, tolerance: tol(ans),
          errors: [
            { code: 'add', value: rd(sa * a / b + sb * c / d), feedback: q('Con cộng hai phân số. Đề cho phép nhân: nhân tử với tử, mẫu với mẫu.', 'You added the fractions. This is a product: multiply top by top and bottom by bottom.') },
            { code: 'sign', value: rd(-ans), feedback: sa * sb > 0 ? q('Hai số cùng dấu thì tích dương. Con đã cho tích âm.', 'Two numbers with the same sign give a positive product. You made it negative.') : q('Hai số khác dấu thì tích âm. Con đã cho tích dương.', 'Two numbers with different signs give a negative product. You made it positive.') }
          ],
          wrongFeedback: q('Xét dấu, nhân tử với tử, mẫu với mẫu, rồi đổi ra số thập phân.', 'Sign first, multiply top by top and bottom by bottom, then write it as a decimal.'),
          explain: bi(function (L) { return L === 'vi' ? 'Nhân tử với tử, mẫu với mẫu, chú ý dấu: ' + zs(N) + '/' + M + ' = ' + n(ans, L) + '.' : 'Multiply top by top and bottom by bottom, mind the sign: ' + zs(N) + '/' + M + ' = ' + n(ans, L) + '.'; })
        };
      });
    } });

  G.define({ id: 't7-rfrac-div', lesson: RAT, skill: 'r-frac', level: 3, num: 'real',
    make: function (r) {
      return tries(function () {
        var b = r.pick(DEN2), d = r.pick(DEN2), a = r.int(1, 9), c = r.int(1, 9), sa = sgn(r), sb = sgn(r);
        if (gcd(a, b) !== 1 || gcd(c, d) !== 1) return null;   // fractions in lowest terms (and not whole numbers)
        var N = sa * sb * a * d, M = b * c, ans = rd(N / M);
        if (decs(ans) < 0) return null;
        var ex = function (L) { return fz(sa, a, b, true) + dv(L) + fz(sb, c, d, true); };
        var by = fz(sb, c, d), inv = c === 1 ? (sb < 0 ? '(−' + d + ')' : String(d)) : fz(sb, d, c);   // keep the sign of the divisor
        return {
          prompt: ask(r, ex, DEC), answer: ans, tolerance: tol(ans),
          errors: [
            { code: 'no-flip', value: rd(sa * a / b * (sb * c / d)), feedback: q('Con nhân hai phân số mà không đảo phân số thứ hai. Chia cho một phân số là nhân với số nghịch đảo của nó.', 'You multiplied without flipping the second fraction. Dividing by a fraction means multiplying by its inverse.') },
            { code: 'flip-first', value: rd(sa * sb * (b * c) / (a * d)), feedback: q('Con đảo nhầm phân số thứ nhất. Chỉ đảo phân số đứng sau dấu chia.', 'You flipped the first fraction. Flip only the fraction after the division sign.') }
          ],
          wrongFeedback: q('Đổi phép chia thành phép nhân với số nghịch đảo của phân số thứ hai, rồi xét dấu.', 'Turn the division into a multiplication by the inverse of the second fraction, then check the sign.'),
          explain: bi(function (L) { return L === 'vi' ? 'Chia cho ' + by + ' là nhân với ' + inv + ': ' + zs(N) + '/' + M + ' = ' + n(ans, L) + '.' : 'Dividing by ' + by + ' is multiplying by ' + inv + ': ' + zs(N) + '/' + M + ' = ' + n(ans, L) + '.'; })
        };
      });
    } });

  /* =====================================================================================================
   * pow-sign: dấu của luỹ thừa có cơ số âm
   * ===================================================================================================== */
  var PS_INT = [], PS_MINUS = [];
  (function () {
    var b, e;
    for (b = 2; b <= 30; b++) for (e = 2; e <= 11; e++) if (ipow(b, e) <= 2500) PS_INT.push([b, e]);
    for (b = 2; b <= 20; b++) PS_MINUS.push([b, 2]);
    for (b = 2; b <= 6; b++) PS_MINUS.push([b, 4]);
    PS_MINUS.push([2, 6], [3, 6]);
  })();

  G.define({ id: 't7-powsign-int', lesson: POW, skill: 'pow-sign', level: 1, num: 'real',
    make: function (r) {
      var be = pair(PS_INT, r), b = be[0], e = be[1], even = e % 2 === 0, mag = ipow(b, e), ans = even ? mag : -mag;
      var ex = function () { return '(−' + b + ')' + sup(e); };
      return {
        prompt: ask(r, ex), answer: ans,
        errors: [
          { code: 'sign', value: -ans, feedback: even ? q('Số mũ chẵn nên các dấu trừ ghép thành từng cặp: kết quả phải dương.', 'The exponent is even, so the minus signs pair up: the result is positive.') : q('Số mũ lẻ nên còn thừa một dấu trừ: kết quả phải âm.', 'The exponent is odd, so one minus sign is left over: the result is negative.') },
          { code: 'times', value: -b * e, feedback: bi(function (L) { return L === 'vi' ? 'Con nhân cơ số với số mũ (' + b + ' × ' + e + '). Số mũ cho biết có ' + e + ' thừa số (−' + b + ') nhân với nhau.' : 'You multiplied the base by the exponent (' + b + ' × ' + e + '). The exponent says there are ' + e + ' factors of (−' + b + ') multiplied together.'; }) }
        ],
        wrongFeedback: q('Số mũ cho biết có bao nhiêu thừa số (−cơ số). Mũ chẵn thì dương, mũ lẻ thì âm.', 'The exponent counts the factors. Even exponent: positive. Odd exponent: negative.'),
        explain: bi(function (L) { return L === 'vi' ? 'Có ' + e + ' thừa số (−' + b + '), số mũ ' + (even ? 'chẵn nên kết quả dương' : 'lẻ nên kết quả âm') + '. Độ lớn: ' + b + sup(e) + ' = ' + n(mag, L) + '. Vậy ' + ex() + ' = ' + n(ans, L) + '.' : 'There are ' + e + ' factors of (−' + b + '); the exponent is ' + (even ? 'even, so the result is positive' : 'odd, so the result is negative') + '. Size: ' + b + sup(e) + ' = ' + n(mag, L) + '. So ' + ex() + ' = ' + n(ans, L) + '.'; })
      };
    } });

  G.define({ id: 't7-powsign-minus', lesson: POW, skill: 'pow-sign', level: 2, num: 'real',
    make: function (r) {
      var be = pair(PS_MINUS, r), b = be[0], e = be[1], mag = ipow(b, e), ans = -mag;
      var ex = function () { return '−' + b + sup(e); };
      return {
        prompt: ask(r, ex), answer: ans,
        errors: [
          { code: 'bracket', value: mag, feedback: bi(function (L) { return L === 'vi' ? 'Con coi đó là (−' + b + ')' + sup(e) + '. Không có ngoặc nên chỉ số ' + b + ' được nâng mũ, rồi mới lấy số đối.' : 'You read it as (−' + b + ')' + sup(e) + '. There is no bracket, so only ' + b + ' is raised to the power, then you take the opposite.'; }) },
          { code: 'times', value: -b * e, feedback: bi(function (L) { return L === 'vi' ? 'Con nhân cơ số với số mũ (' + b + ' × ' + e + '). Phải nhân ' + e + ' thừa số ' + b + ' với nhau.' : 'You multiplied the base by the exponent (' + b + ' × ' + e + '). Multiply ' + e + ' factors of ' + b + ' instead.'; }) }
        ],
        wrongFeedback: q('Dấu trừ đứng ngoài, không có ngoặc nên không bị nâng mũ: tính luỹ thừa trước, rồi lấy số đối.', 'The minus sits outside, with no bracket, so it is not raised: do the power first, then take the opposite.'),
        explain: bi(function (L) { return L === 'vi' ? 'Dấu trừ không nằm trong ngoặc nên không bị nâng mũ. ' + b + sup(e) + ' = ' + n(mag, L) + ', rồi lấy số đối. Vậy ' + ex() + ' = ' + n(ans, L) + '.' : 'The minus is not inside a bracket, so it is not raised. ' + b + sup(e) + ' = ' + n(mag, L) + ', then take the opposite. So ' + ex() + ' = ' + n(ans, L) + '.'; })
      };
    } });

  G.define({ id: 't7-powsign-combo', lesson: POW, skill: 'pow-sign', level: 3, num: 'real',
    make: function (r) {
      var A = [[2, 2], [2, 4], [3, 2], [3, 4], [4, 2], [5, 2], [6, 2], [7, 2], [8, 2], [9, 2], [10, 2]], B = [[2, 3], [2, 5], [3, 3], [4, 3], [5, 3]];
      var x = pair(A, r), y = pair(B, r), a = x[0], m = x[1], b = y[0], k = y[1];
      var pa = ipow(a, m), pb = ipow(b, k), ans = pa - pb;
      if (ans === 0) return null;
      var ex = function () { return '(−' + a + ')' + sup(m) + ' + (−' + b + ')' + sup(k); };
      return {
        prompt: ask(r, ex), answer: ans,
        errors: [
          { code: 'even-negative', value: -pa - pb, feedback: bi(function (L) { return L === 'vi' ? 'Con cho (−' + a + ')' + sup(m) + ' âm. Số mũ ' + m + ' chẵn nên (−' + a + ')' + sup(m) + ' = ' + n(pa, L) + ', dương.' : 'You made (−' + a + ')' + sup(m) + ' negative. The exponent ' + m + ' is even, so it is ' + n(pa, L) + ', positive.'; }) },
          { code: 'odd-positive', value: pa + pb, feedback: bi(function (L) { return L === 'vi' ? 'Con cho (−' + b + ')' + sup(k) + ' dương. Số mũ ' + k + ' lẻ nên (−' + b + ')' + sup(k) + ' = −' + n(pb, L) + ', âm.' : 'You made (−' + b + ')' + sup(k) + ' positive. The exponent ' + k + ' is odd, so it is −' + n(pb, L) + ', negative.'; }) }
        ],
        wrongFeedback: q('Xét từng luỹ thừa: mũ chẵn cho số dương, mũ lẻ cho số âm. Rồi mới cộng.', 'Take each power on its own: even exponent gives positive, odd gives negative. Then add.'),
        explain: bi(function (L) { return L === 'vi' ? '(−' + a + ')' + sup(m) + ' = ' + n(pa, L) + ' (mũ chẵn), (−' + b + ')' + sup(k) + ' = ' + n(-pb, L) + ' (mũ lẻ). Cộng: ' + n(pa, L) + ' + ' + p(-pb, L) + ' = ' + n(ans, L) + '.' : '(−' + a + ')' + sup(m) + ' = ' + n(pa, L) + ' (even exponent), (−' + b + ')' + sup(k) + ' = ' + n(-pb, L) + ' (odd exponent). Add: ' + n(pa, L) + ' + ' + p(-pb, L) + ' = ' + n(ans, L) + '.'; })
      };
    } });

  /* =====================================================================================================
   * pow-rules: nhân, chia luỹ thừa cùng cơ số; luỹ thừa của luỹ thừa. Hỏi số mũ n của kết quả.
   * ===================================================================================================== */
  var BASES_ALL = [2, 3, 4, 5, 6, 7, 9, 10, -2, -3, -5], BASES_POS = [2, 3, 4, 5, 6, 7, 9, 10];
  function B(b) { return b < 0 ? '(−' + (-b) + ')' : String(b); }
  function findN(ex) { return bi(function (L) { return (L === 'vi' ? 'Tìm n biết ' : 'Find n such that ') + ex + '.'; }); }

  G.define({ id: 't7-powrules-mul', lesson: POW, skill: 'pow-rules', level: 1, num: 'real',
    make: function (r) {
      var b = r.pick(BASES_ALL), m = r.int(2, 9), k = r.int(2, 9), ans = m + k;
      return {
        prompt: findN(B(b) + sup(m) + ' · ' + B(b) + sup(k) + ' = ' + B(b) + SUP_N), answer: ans,
        errors: [
          { code: 'multiply-exp', value: m * k, feedback: q('Con nhân hai số mũ. Nhân hai luỹ thừa cùng cơ số thì giữ cơ số và **cộng** số mũ.', 'You multiplied the exponents. Multiplying powers of one base keeps the base and **adds** the exponents.') },
          { code: 'subtract-exp', value: m - k, feedback: q('Con trừ hai số mũ, đó là quy tắc của phép chia. Nhân thì cộng số mũ.', 'You subtracted the exponents, which is the rule for division. Multiplication adds them.') }
        ],
        wrongFeedback: q('Cùng cơ số, nhân hai luỹ thừa: giữ cơ số, cộng hai số mũ.', 'Same base, multiplying: keep the base, add the exponents.'),
        explain: q('Giữ cơ số, cộng số mũ: ' + m + ' + ' + k + ' = ' + ans + '. Vậy n = ' + ans + '.', 'Keep the base, add the exponents: ' + m + ' + ' + k + ' = ' + ans + '. So n = ' + ans + '.')
      };
    } });

  G.define({ id: 't7-powrules-div', lesson: POW, skill: 'pow-rules', level: 2, num: 'real',
    make: function (r) {
      var b = r.pick(BASES_ALL), m = r.int(3, 12), k = r.int(2, m - 1), ans = m - k, errs = [];
      errs.push({ code: 'add-exp', value: m + k, feedback: q('Con cộng hai số mũ. Chia hai luỹ thừa cùng cơ số thì giữ cơ số và **trừ** số mũ.', 'You added the exponents. Dividing powers of one base keeps the base and **subtracts** the exponents.') });
      if (m % k === 0) errs.push({ code: 'divide-exp', value: rd(m / k), feedback: q('Con chia số mũ cho số mũ. Phải lấy số mũ ở số bị chia **trừ** đi số mũ ở số chia.', 'You divided the exponents. Take the exponent of the dividend **minus** the exponent of the divisor.') });
      return {
        prompt: bi(function (L) { return (L === 'vi' ? 'Tìm n biết ' : 'Find n such that ') + B(b) + sup(m) + dv(L) + B(b) + sup(k) + ' = ' + B(b) + SUP_N + '.'; }), answer: ans, errors: errs,
        wrongFeedback: q('Cùng cơ số, chia hai luỹ thừa: giữ cơ số, lấy số mũ của số bị chia trừ số mũ của số chia.', 'Same base, dividing: keep the base, subtract the exponent of the divisor from the exponent of the dividend.'),
        explain: q('Giữ cơ số, trừ số mũ: ' + m + ' − ' + k + ' = ' + ans + '. Vậy n = ' + ans + '.', 'Keep the base, subtract the exponents: ' + m + ' − ' + k + ' = ' + ans + '. So n = ' + ans + '.')
      };
    } });

  G.define({ id: 't7-powrules-pow', lesson: POW, skill: 'pow-rules', level: 2, num: 'real',
    make: function (r) {
      var b = r.pick(BASES_POS), m = r.int(2, 6), k = r.int(2, 6), ans;
      if (m === 2 && k === 2) k = 3;
      ans = m * k;
      return {
        prompt: findN('(' + b + sup(m) + ')' + sup(k) + ' = ' + b + SUP_N), answer: ans,
        errors: [
          { code: 'add-exp', value: m + k, feedback: q('Con cộng hai số mũ. Luỹ thừa của luỹ thừa thì giữ cơ số và **nhân** hai số mũ.', 'You added the exponents. A power of a power keeps the base and **multiplies** the exponents.') },
          { code: 'power-exp', value: Math.pow(m, k), feedback: q('Con nâng số mũ lên luỹ thừa. Chỉ cần nhân hai số mũ với nhau.', 'You raised one exponent to the other. Just multiply the two exponents.') }
        ],
        wrongFeedback: q('Luỹ thừa của luỹ thừa: giữ cơ số, nhân hai số mũ.', 'Power of a power: keep the base, multiply the exponents.'),
        explain: q('Giữ cơ số, nhân số mũ: ' + m + ' · ' + k + ' = ' + ans + '. Vậy n = ' + ans + '.', 'Keep the base, multiply the exponents: ' + m + ' · ' + k + ' = ' + ans + '. So n = ' + ans + '.')
      };
    } });

  G.define({ id: 't7-powrules-mix', lesson: POW, skill: 'pow-rules', level: 3, num: 'real',
    make: function (r) {
      var b = r.pick(BASES_POS), m = r.int(2, 4), k = r.int(2, 4), mk = m * k, times = r.next() < 0.5, j;
      if (times) {
        j = r.int(2, 9);
        var ans = mk + j;
        return {
          prompt: findN('(' + b + sup(m) + ')' + sup(k) + ' · ' + b + sup(j) + ' = ' + b + SUP_N), answer: ans,
          errors: [
            { code: 'add-all', value: m + k + j, feedback: q('Con cộng cả ba số mũ. Luỹ thừa của luỹ thừa phải **nhân** số mũ trước, rồi mới cộng với số mũ còn lại.', 'You added all three exponents. A power of a power **multiplies** first, then you add the other exponent.') },
            { code: 'multiply-all', value: m * k * j, feedback: q('Con nhân cả ba số mũ. Chỉ nhân hai số mũ của luỹ thừa của luỹ thừa; còn nhân hai luỹ thừa thì cộng số mũ.', 'You multiplied all three exponents. Multiply only inside the power of a power; multiplying two powers adds exponents.') }
          ],
          wrongFeedback: q('Làm từng bước: luỹ thừa của luỹ thừa thì nhân số mũ; nhân luỹ thừa cùng cơ số thì cộng số mũ.', 'Step by step: a power of a power multiplies exponents; multiplying powers of one base adds them.'),
          explain: q('(' + b + sup(m) + ')' + sup(k) + ' = ' + b + sup(mk) + ' (nhân số mũ: ' + m + ' · ' + k + ' = ' + mk + '). Rồi nhân với ' + b + sup(j) + ': cộng số mũ ' + mk + ' + ' + j + ' = ' + ans + '. Vậy n = ' + ans + '.', '(' + b + sup(m) + ')' + sup(k) + ' = ' + b + sup(mk) + ' (multiply exponents: ' + m + ' · ' + k + ' = ' + mk + '). Then times ' + b + sup(j) + ': add ' + mk + ' + ' + j + ' = ' + ans + '. So n = ' + ans + '.')
        };
      }
      j = r.int(2, Math.min(9, mk - 1));
      var ans2 = mk - j;
      return {
        prompt: bi(function (L) { return (L === 'vi' ? 'Tìm n biết ' : 'Find n such that ') + '(' + b + sup(m) + ')' + sup(k) + dv(L) + b + sup(j) + ' = ' + b + SUP_N + '.'; }), answer: ans2,
        errors: [
          { code: 'add-instead', value: mk + j, feedback: q('Con cộng số mũ. Phép chia hai luỹ thừa cùng cơ số thì **trừ** số mũ.', 'You added the exponents. Dividing powers of one base **subtracts** the exponents.') },
          { code: 'add-all-sub', value: m + k - j, feedback: q('Con cộng hai số mũ trong ngoặc. Luỹ thừa của luỹ thừa phải **nhân** số mũ trước, rồi mới trừ.', 'You added the two exponents in the bracket. A power of a power **multiplies** first, then you subtract.') }
        ],
        wrongFeedback: q('Làm từng bước: luỹ thừa của luỹ thừa thì nhân số mũ; chia luỹ thừa cùng cơ số thì trừ số mũ.', 'Step by step: a power of a power multiplies exponents; dividing powers of one base subtracts them.'),
        explain: q('(' + b + sup(m) + ')' + sup(k) + ' = ' + b + sup(mk) + ' (nhân số mũ: ' + m + ' · ' + k + ' = ' + mk + '). Rồi chia cho ' + b + sup(j) + ': trừ số mũ ' + mk + ' − ' + j + ' = ' + ans2 + '. Vậy n = ' + ans2 + '.', '(' + b + sup(m) + ')' + sup(k) + ' = ' + b + sup(mk) + ' (multiply exponents: ' + m + ' · ' + k + ' = ' + mk + '). Then divide by ' + b + sup(j) + ': subtract ' + mk + ' − ' + j + ' = ' + ans2 + '. So n = ' + ans2 + '.')
      };
    } });

  /* =====================================================================================================
   * pow-value: giá trị luỹ thừa có cơ số thập phân, phân số; đáp số thập phân
   * ===================================================================================================== */
  G.define({ id: 't7-powval-dec2', lesson: POW, skill: 'pow-value', level: 1, num: 'real',
    make: function (r) {
      var T = r.int(1, 29), s = sgn(r);
      if (T % 10 === 0) T++;
      var base = s * T / 10, ans = rd(T * T / 100);
      var ex = function (L) { return s < 0 ? '(' + n(base, L) + ')' + sup(2) : n(base, L) + sup(2); };
      var errs = [
        { code: 'times', value: rd(base * 2), feedback: bi(function (L) { return L === 'vi' ? 'Con nhân cơ số với 2. Bình phương là nhân cơ số với chính nó: ' + n(T / 10, L) + ' × ' + n(T / 10, L) + '.' : 'You multiplied the base by 2. A square multiplies the base by itself: ' + n(T / 10, L) + ' × ' + n(T / 10, L) + '.'; }) },
        { code: 'point', value: rd(ans * 10), feedback: q('Mỗi thừa số có 1 chữ số sau dấu phẩy nên tích có 2 chữ số sau dấu phẩy. Con đặt dấu phẩy sai chỗ.', 'Each factor has 1 decimal digit, so the product has 2. You put the decimal point in the wrong place.') }
      ];
      if (s < 0) errs.push({ code: 'sign', value: -ans, feedback: q('Mũ 2 là chẵn nên hai dấu trừ ghép thành cặp: kết quả dương.', 'The exponent 2 is even, so the two minus signs pair up: the result is positive.') });
      return {
        prompt: ask(r, ex, DEC), answer: ans, tolerance: tol(ans), errors: errs,
        wrongFeedback: q('Bình phương là nhân cơ số với chính nó, rồi đặt dấu phẩy: số chữ số sau dấu phẩy cộng lại.', 'A square multiplies the base by itself; the decimal digits of the two factors add up.'),
        explain: bi(function (L) { return L === 'vi' ? 'Nhân cơ số với chính nó: ' + p(base, L) + ' × ' + p(base, L) + ' = ' + n(ans, L) + (s < 0 ? ' (hai số âm nhân nhau ra dương)' : '') + '. Vậy ' + ex(L) + ' = ' + n(ans, L) + '.' : 'Multiply the base by itself: ' + p(base, L) + ' × ' + p(base, L) + ' = ' + n(ans, L) + (s < 0 ? ' (two negatives give a positive)' : '') + '. So ' + ex(L) + ' = ' + n(ans, L) + '.'; })
      };
    } });

  G.define({ id: 't7-powval-dec3', lesson: POW, skill: 'pow-value', level: 2, num: 'real',
    make: function (r) {
      var T = r.int(1, 20), s = sgn(r);
      if (T % 10 === 0) T--;
      var base = s * T / 10, mag = rd(T * T * T / 1000), ans = s * mag;
      var ex = function (L) { return s < 0 ? '(' + n(base, L) + ')' + sup(3) : n(base, L) + sup(3); };
      var errs = [
        { code: 'times', value: rd(base * 3), feedback: bi(function (L) { return L === 'vi' ? 'Con nhân cơ số với 3. Số mũ 3 nghĩa là nhân ba thừa số ' + n(T / 10, L) + ' với nhau.' : 'You multiplied the base by 3. The exponent 3 means multiplying three factors of ' + n(T / 10, L) + '.'; }) },
        { code: 'point', value: rd(ans * 10), feedback: q('Ba thừa số, mỗi thừa số có 1 chữ số sau dấu phẩy nên kết quả có 3 chữ số sau dấu phẩy. Con đặt dấu phẩy sai chỗ.', 'Three factors with 1 decimal digit each give 3 decimal digits. You put the decimal point in the wrong place.') }
      ];
      if (s < 0) errs.push({ code: 'sign', value: mag, feedback: q('Số mũ 3 là lẻ nên còn thừa một dấu trừ: kết quả âm.', 'The exponent 3 is odd, so one minus sign is left: the result is negative.') });
      return {
        prompt: ask(r, ex, DEC), answer: ans, tolerance: tol(ans), errors: errs,
        wrongFeedback: q('Nhân ba thừa số bằng cơ số, rồi xét dấu: mũ lẻ giữ dấu của cơ số.', 'Multiply three copies of the base, then check the sign: an odd exponent keeps the sign of the base.'),
        explain: bi(function (L) { return L === 'vi' ? 'Độ lớn: ' + n(T / 10, L) + ' × ' + n(T / 10, L) + ' × ' + n(T / 10, L) + ' = ' + n(mag, L) + (s < 0 ? '. Mũ lẻ nên kết quả âm' : '') + '. Vậy ' + ex(L) + ' = ' + n(ans, L) + '.' : 'Size: ' + n(T / 10, L) + ' × ' + n(T / 10, L) + ' × ' + n(T / 10, L) + ' = ' + n(mag, L) + (s < 0 ? '. The exponent is odd, so the result is negative' : '') + '. So ' + ex(L) + ' = ' + n(ans, L) + '.'; })
      };
    } });

  var PV_FRAC = [];
  (function () {
    var list = [[1, 2], [1, 5], [2, 5], [3, 5], [4, 5], [1, 10], [3, 10], [7, 10], [9, 10]], e;
    list.forEach(function (f) { for (e = 2; e <= 3; e++) PV_FRAC.push([f[0], f[1], e]); });
  })();
  G.define({ id: 't7-powval-frac', lesson: POW, skill: 'pow-value', level: 3, num: 'real',
    make: function (r) {
      var f = pair(PV_FRAC, r), a = f[0], b = f[1], e = f[2], s = sgn(r);
      var mag = rd(Math.pow(a / b, e)), ans = (s < 0 && e % 2 === 1) ? -mag : mag;
      var ex = function () { return '(' + (s < 0 ? '−' : '') + a + '/' + b + ')' + sup(e); };
      var errs = [
        { code: 'top-only', value: (s < 0 && e % 2 === 1) ? -rd(Math.pow(a, e) / b) : rd(Math.pow(a, e) / b), feedback: q('Con chỉ nâng tử số lên luỹ thừa. Phải nâng cả tử và mẫu: (a/b)ⁿ = aⁿ/bⁿ.', 'You raised only the top. Raise both: (a/b)ⁿ = aⁿ/bⁿ.') },
        { code: 'times', value: rd((s * a / b) * e), feedback: q('Con nhân phân số với số mũ. Số mũ cho biết có bao nhiêu thừa số bằng phân số đó.', 'You multiplied the fraction by the exponent. The exponent says how many copies of the fraction to multiply.') }
      ];
      if (s < 0) errs.push({ code: 'sign', value: -ans, feedback: e % 2 === 0 ? q('Mũ chẵn nên các dấu trừ ghép thành cặp: kết quả dương.', 'An even exponent pairs up the minus signs: the result is positive.') : q('Mũ lẻ nên còn thừa một dấu trừ: kết quả âm.', 'An odd exponent leaves one minus sign: the result is negative.') });
      return {
        prompt: ask(r, ex, DEC), answer: ans, tolerance: tol(ans), errors: errs,
        wrongFeedback: q('Nâng cả tử và mẫu lên luỹ thừa, xét dấu, rồi đổi ra số thập phân.', 'Raise both top and bottom, check the sign, then write it as a decimal.'),
        explain: bi(function (L) { return L === 'vi' ? 'Nâng cả tử và mẫu lên luỹ thừa ' + e + ': ' + Math.pow(a, e) + '/' + Math.pow(b, e) + ' = ' + n(mag, L) + (s < 0 ? (e % 2 === 0 ? '; mũ chẵn nên dương' : '; mũ lẻ nên âm') : '') + '. Vậy ' + ex() + ' = ' + n(ans, L) + '.' : 'Raise top and bottom to the power ' + e + ': ' + Math.pow(a, e) + '/' + Math.pow(b, e) + ' = ' + n(mag, L) + (s < 0 ? (e % 2 === 0 ? '; even exponent, so positive' : '; odd exponent, so negative') : '') + '. So ' + ex() + ' = ' + n(ans, L) + '.'; })
      };
    } });

  /* =====================================================================================================
   * ot-order: thứ tự thực hiện các phép tính (có số thập phân, số âm, luỹ thừa, ngoặc)
   * ===================================================================================================== */
  G.define({ id: 't7-otorder-1', lesson: ORD, skill: 'ot-order', level: 1, num: 'real',
    make: function (r) {
      var a = r.int(5, 200) / 10, bm = r.int(2, 6), ci = r.int(2, 30), c = (ci === 10 ? 12 : ci) / 10, plus = r.next() < 0.5, neg = r.next() < 0.3;   // never · 1
      var C = neg ? -c : c, P = rd(bm * C), ans = rd(plus ? a + P : a - P);
      if (ans === 0) return null;
      var ex = function (L) { return n(a, L) + (plus ? ' + ' : ' − ') + bm + ' · ' + p(C, L); };
      return {
        prompt: ask(r, ex), answer: ans, tolerance: tol(ans),
        errors: [
          { code: 'left-to-right', value: rd((plus ? a + bm : a - bm) * C), feedback: bi(function (L) { return L === 'vi' ? 'Con ' + (plus ? 'cộng' : 'trừ') + ' trước: ' + n(rd(plus ? a + bm : a - bm), L) + ' · ' + p(C, L) + '. Có ' + (plus ? 'cộng' : 'trừ') + ' và nhân thì nhân trước.' : 'You did the ' + (plus ? 'addition' : 'subtraction') + ' first. With ' + (plus ? '+' : '−') + ' and · , multiply first.'; }) },
          { code: 'forgot-term', value: P, feedback: bi(function (L) { return L === 'vi' ? 'Con mới tính ' + bm + ' · ' + p(C, L) + ' = ' + n(P, L) + ', còn quên ' + (plus ? 'cộng' : 'trừ') + ' với ' + n(a, L) + '.' : 'You only did ' + bm + ' · ' + p(C, L) + ' = ' + n(P, L) + ' and forgot the ' + n(a, L) + '.'; }) }
        ],
        wrongFeedback: q('Nhân trước, cộng trừ sau.', 'Multiply first, add or subtract after.'),
        explain: bi(function (L) { return L === 'vi' ? 'Nhân trước: ' + bm + ' · ' + p(C, L) + ' = ' + n(P, L) + '. Rồi ' + (plus ? 'cộng' : 'trừ') + ': ' + n(a, L) + (plus ? ' + ' : ' − ') + p(P, L) + ' = ' + n(ans, L) + '.' : 'Multiply first: ' + bm + ' · ' + p(C, L) + ' = ' + n(P, L) + '. Then ' + (plus ? 'add' : 'subtract') + ': ' + n(a, L) + (plus ? ' + ' : ' − ') + p(P, L) + ' = ' + n(ans, L) + '.'; })
      };
    } });

  G.define({ id: 't7-otorder-2', lesson: ORD, skill: 'ot-order', level: 2, num: 'real',
    make: function (r) {
      var a = r.int(5, 60) + r.pick([0, 0.5]), bm = r.int(2, 5), c = r.int(2, 4), e = r.int(2, 3), neg = r.next() < 0.4;
      var C = neg ? -c : c, pw = ipow(C, e), ans = rd(a - bm * pw);
      var ex = function (L) { return n(a, L) + ' − ' + bm + ' · ' + (neg ? '(−' + c + ')' : c) + sup(e); };
      var errs = [
        { code: 'subtract-first', value: rd((a - bm) * pw), feedback: bi(function (L) { return L === 'vi' ? 'Con trừ trước: ' + n(rd(a - bm), L) + ' · ' + (neg ? '(−' + c + ')' : c) + sup(e) + '. Phải tính luỹ thừa, rồi nhân, cuối cùng mới trừ.' : 'You subtracted first. Do the power, then the product, and subtract last.'; }) },
        { code: 'merge', value: rd(a - Math.pow(bm * C, e)), feedback: q('Con ghép số nhân vào cơ số: dấu mũ chỉ đứng trên ' + (neg ? '(−' + c + ')' : String(c)) + '. Tính luỹ thừa trước, rồi mới nhân.', 'You pulled the multiplier into the base. The exponent sits only on ' + (neg ? '(−' + c + ')' : String(c)) + '. Do the power first, then multiply.') }
      ];
      if (neg && e % 2 === 0) errs.push({ code: 'lost-sign', value: rd(a + bm * c * c), feedback: q('Con coi (−' + c + ')' + sup(e) + ' là số âm. Mũ chẵn nên (−' + c + ')' + sup(e) + ' = ' + ipow(c, e) + ' là số dương.', 'You made (−' + c + ')' + sup(e) + ' negative. With an even exponent it is ' + ipow(c, e) + ', positive.') });
      return {
        prompt: ask(r, ex), answer: ans, tolerance: tol(ans), errors: errs,
        wrongFeedback: q('Luỹ thừa trước, rồi nhân, cuối cùng mới cộng trừ.', 'Powers first, then products, and add or subtract last.'),
        explain: bi(function (L) { return L === 'vi' ? 'Luỹ thừa trước: ' + (neg ? '(−' + c + ')' : c) + sup(e) + ' = ' + n(pw, L) + '. Nhân: ' + bm + ' · ' + p(pw, L) + ' = ' + n(bm * pw, L) + '. Trừ: ' + n(a, L) + ' − ' + p(bm * pw, L) + ' = ' + n(ans, L) + '.' : 'Power first: ' + (neg ? '(−' + c + ')' : c) + sup(e) + ' = ' + n(pw, L) + '. Multiply: ' + bm + ' · ' + p(pw, L) + ' = ' + n(bm * pw, L) + '. Subtract: ' + n(a, L) + ' − ' + p(bm * pw, L) + ' = ' + n(ans, L) + '.'; })
      };
    } });

  G.define({ id: 't7-otorder-3', lesson: ORD, skill: 'ot-order', level: 3, num: 'real',
    make: function (r) {
      var m = r.int(2, 6), x = r.int(11, 99) / 10, y = r.int(11, 99) / 10, np = r.pick([2, 5]), plus = r.next() < 0.6;
      if (!plus && x === y) return null;
      var S = rd(plus ? x + y : x - y), N2 = np * np, M = rd(m * S), ans = rd(M / N2);
      if (ans === 0 || decs(ans) < 0) return null;
      var ex = function (L) { return m + ' · (' + n(x, L) + (plus ? ' + ' : ' − ') + n(y, L) + ')' + dv(L) + np + sup(2); };
      return {
        prompt: ask(r, ex), answer: ans, tolerance: tol(ans),
        errors: [
          { code: 'no-square', value: rd(M / np), feedback: q('Con chia cho ' + np + ' mà quên bình phương: ' + np + sup(2) + ' = ' + N2 + '. Luỹ thừa phải tính trước.', 'You divided by ' + np + ' and forgot the square: ' + np + sup(2) + ' = ' + N2 + '. The power comes first.') },
          { code: 'skip-bracket', value: rd(m * x + (plus ? y : -y) / N2), feedback: bi(function (L) { return L === 'vi' ? 'Con bỏ qua dấu ngoặc nên chỉ nhân ' + m + ' với ' + n(x, L) + ' và chỉ chia ' + n(y, L) + ' cho ' + N2 + '. Phải tính trong ngoặc trước.' : 'You ignored the bracket, so you multiplied only ' + n(x, L) + ' by ' + m + ' and divided only ' + n(y, L) + ' by ' + N2 + '. Do the bracket first.'; }) }
        ],
        wrongFeedback: q('Thứ tự: ngoặc, luỹ thừa, rồi nhân chia từ trái sang phải.', 'Order: brackets, powers, then multiply and divide from left to right.'),
        explain: bi(function (L) { return L === 'vi' ? 'Trong ngoặc: ' + n(x, L) + (plus ? ' + ' : ' − ') + n(y, L) + ' = ' + n(S, L) + '. Luỹ thừa: ' + np + sup(2) + ' = ' + N2 + '. Nhân, chia từ trái sang: ' + m + ' · ' + p(S, L) + ' = ' + n(M, L) + ', rồi ' + n(M, L) + dv(L) + N2 + ' = ' + n(ans, L) + '.' : 'In the bracket: ' + n(x, L) + (plus ? ' + ' : ' − ') + n(y, L) + ' = ' + n(S, L) + '. Power: ' + np + sup(2) + ' = ' + N2 + '. Multiply and divide left to right: ' + m + ' · ' + p(S, L) + ' = ' + n(M, L) + ', then ' + n(M, L) + dv(L) + N2 + ' = ' + n(ans, L) + '.'; })
      };
    } });

  /* =====================================================================================================
   * ot-move: tìm x bằng quy tắc chuyển vế
   * ===================================================================================================== */
  function find(ex) { return bi(function (L) { return (L === 'vi' ? 'Tìm x biết ' : 'Find x if ') + ex(L) + '.'; }); }
  function term(c, L) { return c < 0 ? ' − ' + n(-c, L) : ' + ' + n(c, L); }
  function xs(c) { return c === 1 ? 'x' : c + 'x'; }

  G.define({ id: 't7-otmove-add', lesson: ORD, skill: 'ot-move', level: 1, num: 'real',
    make: function (r) {
      var plus = r.next() < 0.5, a = r.next() < 0.5 ? r.int(2, 99) / 10 : r.int(2, 40) * 0.25, b = sgn(r) * r.int(2, 99) / 10;
      var ans = rd(plus ? b - a : b + a);
      if (ans === 0) return null;
      var ex = function (L) { return 'x' + (plus ? ' + ' : ' − ') + n(a, L) + ' = ' + n(b, L); };
      return {
        prompt: find(ex), answer: ans, tolerance: tol(ans),
        errors: [
          { code: 'no-flip', value: rd(plus ? b + a : b - a), feedback: bi(function (L) { return L === 'vi' ? 'Con chuyển ' + (plus ? '+' : '−') + n(a, L) + ' sang vế phải mà không đổi dấu. Chuyển vế thì phải đổi dấu: ' + (plus ? '+' : '−') + n(a, L) + ' thành ' + (plus ? '−' : '+') + n(a, L) + '.' : 'You moved ' + (plus ? '+' : '−') + n(a, L) + ' across without flipping the sign. It becomes ' + (plus ? '−' : '+') + n(a, L) + '.'; }) },
          { code: 'sign', value: rd(-ans), feedback: q('Con tính đúng độ lớn nhưng đặt sai dấu. Tính cẩn thận phép cộng, trừ số hữu tỉ ở vế phải.', 'The size is right but the sign is wrong. Work out the right side carefully, with signs.') }
        ],
        wrongFeedback: q('Chuyển số hạng sang vế bên kia và đổi dấu, rồi tính.', 'Move the term to the other side and flip its sign, then work it out.'),
        explain: bi(function (L) { return L === 'vi' ? 'Chuyển ' + (plus ? '+' : '−') + n(a, L) + ' sang vế phải và đổi dấu: x = ' + n(b, L) + (plus ? ' − ' : ' + ') + n(a, L) + ' = ' + n(ans, L) + '.' : 'Move ' + (plus ? '+' : '−') + n(a, L) + ' to the right side and flip the sign: x = ' + n(b, L) + (plus ? ' − ' : ' + ') + n(a, L) + ' = ' + n(ans, L) + '.'; })
      };
    } });

  G.define({ id: 't7-otmove-mul', lesson: ORD, skill: 'ot-move', level: 2, num: 'real',
    make: function (r) {
      var a = r.int(2, 6), x0 = r.int(-60, 60) / 10, b = r.int(2, 99) / 10, s = sgn(r);
      if (x0 === 0) return null;
      var c = rd(a * x0 + s * b), c2 = rd(a * x0);
      var ex = function (L) { return a + 'x' + (s > 0 ? ' + ' : ' − ') + n(b, L) + ' = ' + n(c, L); };
      return {
        prompt: find(ex), answer: x0, tolerance: tol(x0),
        errors: [
          { code: 'no-flip', value: rd((c + s * b) / a), feedback: bi(function (L) { return L === 'vi' ? 'Con chuyển ' + (s > 0 ? '+' : '−') + n(b, L) + ' sang vế phải mà không đổi dấu. Phải thành ' + (s > 0 ? '−' : '+') + n(b, L) + '.' : 'You moved ' + (s > 0 ? '+' : '−') + n(b, L) + ' across without flipping its sign. It becomes ' + (s > 0 ? '−' : '+') + n(b, L) + '.'; }) },
          { code: 'skip-divide', value: c2, feedback: bi(function (L) { return L === 'vi' ? 'Con mới được ' + a + 'x = ' + n(c2, L) + ', chưa chia hai vế cho ' + a + '.' : 'You only reached ' + a + 'x = ' + n(c2, L) + '. Now divide both sides by ' + a + '.'; }) }
        ],
        wrongFeedback: q('Chuyển số hạng tự do sang vế phải (đổi dấu), rồi chia hai vế cho hệ số của x.', 'Move the constant to the right side (flip its sign), then divide both sides by the coefficient of x.'),
        explain: bi(function (L) { return L === 'vi' ? 'Chuyển ' + (s > 0 ? '+' : '−') + n(b, L) + ' sang vế phải và đổi dấu: ' + a + 'x = ' + n(c, L) + (s > 0 ? ' − ' : ' + ') + n(b, L) + ' = ' + n(c2, L) + '. Chia hai vế cho ' + a + ': x = ' + n(c2, L) + ' : ' + a + ' = ' + n(x0, L) + '.' : 'Move ' + (s > 0 ? '+' : '−') + n(b, L) + ' to the right side and flip the sign: ' + a + 'x = ' + n(c, L) + (s > 0 ? ' − ' : ' + ') + n(b, L) + ' = ' + n(c2, L) + '. Divide both sides by ' + a + ': x = ' + n(c2, L) + ' ÷ ' + a + ' = ' + n(x0, L) + '.'; })
      };
    } });

  G.define({ id: 't7-otmove-both', lesson: ORD, skill: 'ot-move', level: 3, num: 'real',
    make: function (r) {
      var a = r.int(3, 6), cc = r.int(1, a - 1), x0 = r.int(-50, 50) / 10, b = sgn(r) * r.int(1, 9);
      if (x0 === 0) return null;
      var d = rd((a - cc) * x0 + b), k = a - cc;
      var ex = function (L) { return xs(a) + term(b, L) + ' = ' + xs(cc) + (d === 0 ? '' : term(d, L)); };
      return {
        prompt: find(ex), answer: x0, tolerance: tol(x0),
        errors: [
          { code: 'no-flip-const', value: rd((d + b) / k), feedback: q('Con chuyển số hạng tự do sang vế phải mà không đổi dấu. Chuyển vế thì phải đổi dấu.', 'You moved the constant across without flipping its sign. A moved term changes sign.') },
          { code: 'no-flip-x', value: rd((d - b) / (a + cc)), feedback: q('Con chuyển ' + xs(cc) + ' sang vế trái mà không đổi dấu, nên cộng thay vì trừ các số hạng chứa x.', 'You moved ' + xs(cc) + ' to the left without flipping its sign, so you added the x-terms instead of subtracting.') }
        ],
        wrongFeedback: q('Chuyển các số hạng chứa x sang một vế, số hạng tự do sang vế kia (đổi dấu), rồi chia.', 'Put the x-terms on one side and the constants on the other (flip signs), then divide.'),
        explain: bi(function (L) { return L === 'vi' ? 'Chuyển ' + xs(cc) + ' sang trái, chuyển số hạng tự do sang phải (đổi dấu): ' + xs(a) + ' − ' + xs(cc) + ' = ' + n(d, L) + (b < 0 ? ' + ' : ' − ') + n(Math.abs(b), L) + ', tức ' + xs(k) + ' = ' + n(rd(k * x0), L) + '. Chia hai vế cho ' + k + ': x = ' + n(x0, L) + '.' : 'Move ' + xs(cc) + ' to the left and the constant to the right (flip signs): ' + xs(a) + ' − ' + xs(cc) + ' = ' + n(d, L) + (b < 0 ? ' + ' : ' − ') + n(Math.abs(b), L) + ', so ' + xs(k) + ' = ' + n(rd(k * x0), L) + '. Divide both sides by ' + k + ': x = ' + n(x0, L) + '.'; })
      };
    } });

  /* =====================================================================================================
   * real-sqrt: căn bậc hai số học
   * ===================================================================================================== */
  G.define({ id: 't7-sqrt-int', lesson: REAL, skill: 'real-sqrt', level: 1, num: 'real',
    make: function (r) {
      var k = r.int(2, 30), sq = k * k;
      var ex = function () { return '√' + sq; };
      return {
        prompt: ask(r, ex), answer: k,
        errors: [
          { code: 'half', value: sq / 2, feedback: q('Con chia ' + sq + ' cho 2. Căn bậc hai không phải là một nửa: cần số không âm mà bình phương ra ' + sq + '.', 'You halved ' + sq + '. A square root is not half: find the non-negative number whose square is ' + sq + '.') },
          { code: 'negative', value: -k, feedback: q('Con lấy số âm. Căn bậc hai **số học** chỉ lấy số không âm, nên ' + ex() + ' = ' + k + '.', 'You gave the negative root. The **arithmetic** square root is the non-negative one, so ' + ex() + ' = ' + k + '.') }
        ],
        wrongFeedback: q('Tìm số không âm mà bình phương lên được số trong dấu căn.', 'Find the non-negative number whose square is the number under the root.'),
        explain: q('Vì ' + k + ' ≥ 0 và ' + k + sup(2) + ' = ' + sq + ' nên ' + ex() + ' = ' + k + '.', 'Since ' + k + ' ≥ 0 and ' + k + sup(2) + ' = ' + sq + ', ' + ex() + ' = ' + k + '.')
      };
    } });

  G.define({ id: 't7-sqrt-dec', lesson: REAL, skill: 'real-sqrt', level: 2, num: 'real',
    make: function (r) {
      var small = r.next() < 0.5, k = small ? r.int(1, 19) : r.int(11, 29);
      if (k % 10 === 0) k++;
      var x = small ? k * k / 100 : k * k / 10000, ans = small ? k / 10 : k / 100;
      x = rd(x); ans = rd(ans);
      var ex = function (L) { return '√' + n(x, L); };
      return {
        prompt: ask(r, ex), answer: ans, tolerance: tol(ans),
        errors: [
          { code: 'point', value: rd(ans / 10), feedback: bi(function (L) { return L === 'vi' ? 'Con đặt dấu phẩy sai chỗ. Thử lại: ' + n(rd(ans / 10), L) + sup(2) + ' không bằng ' + n(x, L) + ', còn ' + n(ans, L) + sup(2) + ' = ' + n(x, L) + '.' : 'The decimal point is misplaced. Check: ' + n(rd(ans / 10), L) + sup(2) + ' is not ' + n(x, L) + ', but ' + n(ans, L) + sup(2) + ' = ' + n(x, L) + '.'; }) },
          { code: 'half', value: rd(x / 2), feedback: q('Con chia số dưới dấu căn cho 2. Căn bậc hai không phải là một nửa; hãy tìm số mà bình phương lên được số đó.', 'You halved the number under the root. A square root is not half: find the number whose square is that number.') }
        ],
        wrongFeedback: q('Thử số có ít chữ số hơn: bình phương lên phải ra đúng số dưới dấu căn.', 'Try a number with half as many decimal digits: its square must be exactly the number under the root.'),
        explain: bi(function (L) { return L === 'vi' ? 'Vì ' + n(ans, L) + ' ≥ 0 và ' + n(ans, L) + sup(2) + ' = ' + n(x, L) + ' nên ' + ex(L) + ' = ' + n(ans, L) + '.' : 'Since ' + n(ans, L) + ' ≥ 0 and ' + n(ans, L) + sup(2) + ' = ' + n(x, L) + ', ' + ex(L) + ' = ' + n(ans, L) + '.'; })
      };
    } });

  G.define({ id: 't7-sqrt-sum', lesson: REAL, skill: 'real-sqrt', level: 3, num: 'real',
    make: function (r) {
      var k = r.int(2, 15), j = r.int(1, 9), sq = k * k, dv = j * j / 100, rj = j / 10, plus = r.next() < 0.6, decFirst = plus && r.next() < 0.5;
      var ans = rd(plus ? k + rj : k - rj);
      var ex = function (L) { return decFirst ? '√' + n(dv, L) + ' + √' + sq : '√' + sq + (plus ? ' + ' : ' − ') + '√' + n(dv, L); };
      return {
        prompt: ask(r, ex), answer: ans, tolerance: tol(ans),
        errors: [
          { code: 'half', value: rd(plus ? k + dv / 2 : k - dv / 2), feedback: q('Con lấy một nửa số thập phân dưới dấu căn. Hãy tìm số mà bình phương lên được ' + n(dv, 'vi') + '.', 'You halved the decimal under the root. Find the number whose square is ' + n(dv, 'en') + '.') }
        ],
        wrongFeedback: q('Tính riêng từng căn bậc hai số học, rồi cộng hoặc trừ kết quả.', 'Work out each arithmetic square root on its own, then add or subtract.'),
        explain: bi(function (L) { return L === 'vi' ? '√' + sq + ' = ' + k + ' và √' + n(dv, L) + ' = ' + n(rj, L) + '. Vậy ' + ex(L) + ' = ' + (decFirst ? n(rj, L) + ' + ' + k : k + (plus ? ' + ' : ' − ') + n(rj, L)) + ' = ' + n(ans, L) + '.' : '√' + sq + ' = ' + k + ' and √' + n(dv, L) + ' = ' + n(rj, L) + '. So ' + ex(L) + ' = ' + (decFirst ? n(rj, L) + ' + ' + k : k + (plus ? ' + ' : ' − ') + n(rj, L)) + ' = ' + n(ans, L) + '.'; })
      };
    } });

  /* =====================================================================================================
   * real-round: làm tròn đến hàng chỉ định (đáp số là số đã làm tròn); tính bằng số nguyên, không dùng số thực
   * ===================================================================================================== */
  var PLACE_DEC = [
    { vi: 'hàng phần mười', en: 'the nearest tenth', short: { vi: 'phần mười', en: 'tenths' } },
    { vi: 'hàng phần trăm', en: 'the nearest hundredth', short: { vi: 'phần trăm', en: 'hundredths' } },
    { vi: 'hàng phần nghìn', en: 'the nearest thousandth', short: { vi: 'phần nghìn', en: 'thousandths' } },
    { vi: 'hàng phần chục nghìn', en: 'the nearest ten-thousandth', short: { vi: 'phần chục nghìn', en: 'ten-thousandths' } }   // only as a wrong place
  ];
  var PLACE_INT = [
    { vi: 'hàng đơn vị', en: 'the nearest whole number', short: { vi: 'hàng đơn vị', en: 'ones' } },
    { vi: 'hàng chục', en: 'the nearest ten', short: { vi: 'hàng chục', en: 'tens' } },
    { vi: 'hàng trăm', en: 'the nearest hundred', short: { vi: 'hàng trăm', en: 'hundreds' } }
  ];
  /** errors common to every rounding question: only cutting off (next digit >= 5) or rounding up (next digit < 5), and rounding to a
   *  neighbouring place `wrong` (value wrongPlace) */
  function roundErrors(nd, trunc, ans, unit, wrongPlace, place, wrong) {
    var errs = [];
    if (nd >= 5) errs.push({ code: 'truncate', value: trunc, feedback: bi(function (L) { return L === 'vi' ? 'Con chỉ cắt bỏ các chữ số phía sau. Chữ số ngay sau ' + place.short.vi + ' là ' + nd + ' (≥ 5) nên phải tăng chữ số cuối thêm 1.' : 'You only cut the digits off. The digit right after the ' + place.short.en + ' place is ' + nd + ' (5 or more), so the last digit goes up by 1.'; }) });
    else errs.push({ code: 'round-up', value: rd(ans + unit), feedback: bi(function (L) { return L === 'vi' ? 'Con làm tròn lên. Nhưng chữ số ngay sau ' + place.short.vi + ' là ' + nd + ' (< 5) nên chữ số cuối giữ nguyên.' : 'You rounded up. But the digit right after the ' + place.short.en + ' place is ' + nd + ' (less than 5), so the last digit stays.'; }) });
    errs.push({ code: 'wrong-place', value: wrongPlace, feedback: q('Con làm tròn đến ' + wrong.vi + '. Đọc kỹ đề: phải làm tròn đến ' + place.vi + '.', 'You rounded to ' + wrong.en + '. Read the question again: round to ' + place.en + '.') });
    return errs;
  }
  G.define({ id: 't7-round-dec', lesson: REAL, skill: 'real-round', level: 1, num: 'real',
    make: function (r) {
      var A = r.int(1, 99), d4 = r.int(1, 9), pl = r.int(1, 3), X = A * 10000 + r.int(0, 999) * 10 + d4;
      var unitI = ipow(10, 4 - pl), R = Math.floor((X + unitI / 2) / unitI) * unitI, T = Math.floor(X / unitI) * unitI;
      var nd = Math.floor(X / ipow(10, 3 - pl)) % 10;
      var wp = pl > 1 ? ipow(10, 5 - pl) : 100;
      var W = Math.floor((X + wp / 2) / wp) * wp;
      var x = X / 10000, ans = rd(R / 10000), place = PLACE_DEC[pl - 1];
      return {
        prompt: bi(function (L) { return L === 'vi' ? 'Làm tròn ' + n(x, L) + ' đến ' + place.vi + '.' : 'Round ' + n(x, L) + ' to ' + place.en + '.'; }),
        answer: ans, tolerance: tol(ans),
        errors: roundErrors(nd, rd(T / 10000), ans, unitI / 10000, rd(W / 10000), place, PLACE_DEC[pl > 1 ? pl - 2 : 1]),
        wrongFeedback: q('Giữ đúng số chữ số sau dấu phẩy. Nhìn chữ số ngay sau hàng làm tròn: từ 5 trở lên thì tăng 1, nhỏ hơn 5 thì giữ nguyên.', 'Keep the right number of decimal digits. Look at the digit right after the rounding place: 5 or more goes up, less than 5 stays.'),
        explain: bi(function (L) { return L === 'vi' ? 'Giữ ' + pl + ' chữ số sau dấu phẩy. Chữ số ngay sau là ' + nd + (nd >= 5 ? ' (≥ 5) nên tăng chữ số cuối thêm 1' : ' (< 5) nên giữ nguyên chữ số cuối') + '. Vậy ' + n(x, L) + ' ≈ ' + n(ans, L) + '.' : 'Keep ' + pl + ' decimal digit' + (pl > 1 ? 's' : '') + '. The next digit is ' + nd + (nd >= 5 ? ' (5 or more), so the last digit goes up by 1' : ' (less than 5), so the last digit stays') + '. So ' + n(x, L) + ' ≈ ' + n(ans, L) + '.'; })
      };
    } });

  G.define({ id: 't7-round-int', lesson: REAL, skill: 'real-round', level: 2, num: 'real',
    make: function (r) {
      var Z = r.int(100, 9999), f = r.int(1, 9), X = Z * 10 + f, pl = r.int(0, 2), unitI = ipow(10, pl + 1);
      var R = Math.floor((X + unitI / 2) / unitI) * unitI, T = Math.floor(X / unitI) * unitI, nd = Math.floor(X / ipow(10, pl)) % 10;
      var wpl = pl === 1 ? 0 : 1, wu = ipow(10, wpl + 1), W = Math.floor((X + wu / 2) / wu) * wu;   // ones ↔ tens, hundreds → tens
      var x = X / 10, ans = R / 10, place = PLACE_INT[pl];
      return {
        prompt: bi(function (L) { return L === 'vi' ? 'Làm tròn ' + n(x, L) + ' đến ' + place.vi + '.' : 'Round ' + n(x, L) + ' to ' + place.en + '.'; }),
        answer: ans, tolerance: tol(ans),
        errors: roundErrors(nd, T / 10, ans, unitI / 10, W / 10, place, PLACE_INT[wpl]),
        wrongFeedback: q('Xác định hàng cần làm tròn, nhìn chữ số ngay bên phải nó: từ 5 trở lên thì tăng 1, nhỏ hơn 5 thì giữ nguyên, các hàng sau thành 0.', 'Find the rounding place and look at the digit right after it: 5 or more goes up, less than 5 stays; the later places become 0.'),
        explain: bi(function (L) { return L === 'vi' ? 'Làm tròn đến ' + place.vi + '. Chữ số ngay sau là ' + nd + (nd >= 5 ? ' (≥ 5) nên tăng thêm 1' : ' (< 5) nên giữ nguyên') + ', các chữ số sau đó bỏ đi. Vậy ' + n(x, L) + ' ≈ ' + n(ans, L) + '.' : 'Round to ' + place.en + '. The next digit is ' + nd + (nd >= 5 ? ' (5 or more), so go up by 1' : ' (less than 5), so it stays') + ', and the later digits are dropped. So ' + n(x, L) + ' ≈ ' + n(ans, L) + '.'; })
      };
    } });

  function fixed(v, k, L) {   // v / 10^k written with k decimals (trailing zeros kept), vi comma or en point
    var s = String(v);
    while (s.length <= k) s = '0' + s;
    return s.slice(0, s.length - k) + (L === 'vi' ? ',' : '.') + s.slice(s.length - k);
  }
  G.define({ id: 't7-round-div', lesson: REAL, skill: 'real-round', level: 3, num: 'real',
    make: function (r) {
      var a = r.int(10, 99), b = r.pick([3, 6, 7, 9, 11, 13]), pl = r.int(1, 3);
      while ((a * 1000000) % b === 0) a++;   // never a quotient that ends: the rounding must matter
      var T = Math.floor(a * ipow(10, pl) / b), nd = Math.floor(a * ipow(10, pl + 1) / b) % 10, R = nd >= 5 ? T + 1 : T;
      var wpl = pl + 1, Tw = Math.floor(a * ipow(10, wpl) / b), ndw = Math.floor(a * ipow(10, wpl + 1) / b) % 10, Rw = ndw >= 5 ? Tw + 1 : Tw;
      var ans = rd(R / ipow(10, pl)), place = PLACE_DEC[pl - 1], show = Math.floor(a * ipow(10, pl + 2) / b);
      return {
        prompt: bi(function (L) { return L === 'vi' ? 'Tính ' + a + ' : ' + b + ' rồi làm tròn kết quả đến ' + place.vi + '.' : 'Work out ' + a + ' ÷ ' + b + ', then round the result to ' + place.en + '.'; }),
        answer: ans, tolerance: tol(ans),
        errors: roundErrors(nd, rd(T / ipow(10, pl)), ans, 1 / ipow(10, pl), rd(Rw / ipow(10, wpl)), place, PLACE_DEC[wpl - 1]),
        wrongFeedback: q('Chia đến hết hàng sau hàng làm tròn một chữ số, rồi xét chữ số đó: từ 5 trở lên thì tăng 1, nhỏ hơn 5 thì giữ nguyên.', 'Divide one digit past the rounding place, then look at that digit: 5 or more goes up, less than 5 stays.'),
        explain: bi(function (L) { return L === 'vi' ? a + ' : ' + b + ' = ' + fixed(show, pl + 2, L) + '… Chữ số ngay sau ' + place.short.vi + ' là ' + nd + (nd >= 5 ? ' (≥ 5) nên tăng chữ số cuối thêm 1' : ' (< 5) nên giữ nguyên chữ số cuối') + '. Vậy ' + a + ' : ' + b + ' ≈ ' + n(ans, L) + '.' : a + ' ÷ ' + b + ' = ' + fixed(show, pl + 2, L) + '... The digit after the ' + place.short.en + ' place is ' + nd + (nd >= 5 ? ' (5 or more), so the last digit goes up by 1' : ' (less than 5), so the last digit stays') + '. So ' + a + ' ÷ ' + b + ' ≈ ' + n(ans, L) + '.'; })
      };
    } });

  /* =====================================================================================================
   * real-sets: giá trị tuyệt đối của số thực
   * ===================================================================================================== */
  function absMag(r) { return r.next() < 0.5 ? r.int(1, 300) / 10 : r.int(1, 500) / 100; }
  G.define({ id: 't7-abs-basic', lesson: REAL, skill: 'real-sets', level: 1, num: 'real',
    make: function (r) {
      var m = absMag(r), s = r.next() < 0.8 ? -1 : 1, A = s * m;
      var ex = function (L) { return '|' + n(A, L) + '|'; };
      return {
        prompt: ask(r, ex), answer: m, tolerance: tol(m),
        errors: [
          { code: 'keep-sign', value: -m, feedback: s < 0 ? q('Con giữ nguyên dấu trừ. Giá trị tuyệt đối là khoảng cách từ số đó đến 0 nên không bao giờ âm.', 'You kept the minus sign. Absolute value is the distance from 0, so it is never negative.') : q('Con đổi số dương thành số âm. Số dương có giá trị tuyệt đối bằng chính nó.', 'You turned a positive number negative. A positive number is its own absolute value.') }
        ],
        wrongFeedback: q('Giá trị tuyệt đối là khoảng cách đến 0: bỏ dấu trừ nếu có.', 'Absolute value is the distance to 0: drop the minus sign if there is one.'),
        explain: bi(function (L) { return L === 'vi' ? (s < 0 ? n(A, L) + ' cách 0 một khoảng ' + n(m, L) + ', nên ' + ex(L) + ' = ' + n(m, L) + '.' : n(A, L) + ' là số dương nên giữ nguyên: ' + ex(L) + ' = ' + n(m, L) + '.') : (s < 0 ? n(A, L) + ' is ' + n(m, L) + ' away from 0, so ' + ex(L) + ' = ' + n(m, L) + '.' : n(A, L) + ' is positive, so it stays: ' + ex(L) + ' = ' + n(m, L) + '.'); })
      };
    } });

  G.define({ id: 't7-abs-sum', lesson: REAL, skill: 'real-sets', level: 2, num: 'real',
    make: function (r) {
      var sa = sgn(r), sb = sgn(r), a = r.int(2, 150) / 10, b = r.int(2, 150) / 10, plus = r.next() < 0.5;
      if (sa > 0 && sb > 0) sa = -1;
      var A = sa * a, B = sb * b, ans = rd(plus ? a + b : a - b);
      if (ans === 0) return null;
      var ex = function (L) { return '|' + n(A, L) + '|' + (plus ? ' + ' : ' − ') + '|' + n(B, L) + '|'; };
      return {
        prompt: ask(r, ex), answer: ans, tolerance: tol(ans),
        errors: [
          { code: 'forgot-abs', value: rd(plus ? A + B : A - B), feedback: q('Con bỏ dấu giá trị tuyệt đối và tính với số có dấu. Phải đổi mỗi giá trị tuyệt đối thành số không âm trước.', 'You ignored the absolute value bars and used the signed numbers. Turn each absolute value into a non-negative number first.') },
          { code: 'sign', value: rd(-ans), feedback: q('Độ lớn đúng nhưng dấu sai. Hai giá trị tuyệt đối đều không âm, rồi mới cộng hoặc trừ.', 'The size is right but the sign is wrong. Both absolute values are non-negative; only then add or subtract.') }
        ],
        wrongFeedback: q('Tính từng giá trị tuyệt đối trước (kết quả không âm), rồi cộng hoặc trừ.', 'Work out each absolute value first (the result is non-negative), then add or subtract.'),
        explain: bi(function (L) { return L === 'vi' ? '|' + n(A, L) + '| = ' + n(a, L) + ' và |' + n(B, L) + '| = ' + n(b, L) + '. Vậy ' + ex(L) + ' = ' + n(a, L) + (plus ? ' + ' : ' − ') + n(b, L) + ' = ' + n(ans, L) + '.' : '|' + n(A, L) + '| = ' + n(a, L) + ' and |' + n(B, L) + '| = ' + n(b, L) + '. So ' + ex(L) + ' = ' + n(a, L) + (plus ? ' + ' : ' − ') + n(b, L) + ' = ' + n(ans, L) + '.'; })
      };
    } });

  G.define({ id: 't7-abs-diff', lesson: REAL, skill: 'real-sets', level: 3, num: 'real',
    make: function (r) {
      var A = sgn(r) * r.int(2, 150) / 10, B = sgn(r) * r.int(2, 150) / 10, inner = rd(A - B), ans = Math.abs(inner);
      if (ans === 0) return null;
      var ex = function (L) { return '|' + p(A, L) + ' − ' + p(B, L) + '|'; };
      return {
        prompt: ask(r, ex), answer: ans, tolerance: tol(ans),
        errors: [
          { code: 'forgot-abs', value: inner, feedback: q('Con quên lấy giá trị tuyệt đối của kết quả. Tính trong dấu | | xong thì bỏ dấu trừ nếu có.', 'You forgot the absolute value of the result. Work out what is inside the bars, then drop a minus sign if there is one.') },
          { code: 'abs-each', value: rd(Math.abs(A) - Math.abs(B)), feedback: q('Con lấy giá trị tuyệt đối của từng số rồi mới trừ. Phải trừ trong dấu | | trước, rồi mới lấy giá trị tuyệt đối.', 'You took the absolute value of each number and then subtracted. Subtract inside the bars first, then take the absolute value.') },
          { code: 'abs-sum', value: rd(Math.abs(A) + Math.abs(B)), feedback: q('Con cộng hai giá trị tuyệt đối. Đề yêu cầu giá trị tuyệt đối của hiệu hai số.', 'You added the two absolute values. The question asks for the absolute value of the difference.') }
        ],
        wrongFeedback: q('Tính hiệu trong dấu | | trước (chú ý dấu), rồi lấy giá trị tuyệt đối của kết quả.', 'Work out the difference inside the bars first (mind the signs), then take the absolute value.'),
        explain: bi(function (L) { return L === 'vi' ? 'Trong dấu | |: ' + p(A, L) + ' − ' + p(B, L) + ' = ' + n(inner, L) + '. Giá trị tuyệt đối: |' + n(inner, L) + '| = ' + n(ans, L) + '.' : 'Inside the bars: ' + p(A, L) + ' − ' + p(B, L) + ' = ' + n(inner, L) + '. Absolute value: |' + n(inner, L) + '| = ' + n(ans, L) + '.'; })
      };
    } });
})(typeof window !== 'undefined' ? window : globalThis);
