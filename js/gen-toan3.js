/* Mẫu câu sinh theo tham số cho Toán 3 (KL.gen, js/gen.js). Pilot: bài m3-expressions, kỹ năng ex-order và ex-left.
 * Mỗi mẫu: số trong phạm vi 100 000, phép nhân, chia với số có một chữ số (đúng phạm vi lớp 3), kết quả là số tự nhiên.
 * errors: lỗi sai thường gặp, mỗi lỗi có lời giải thích riêng; tests/gen.test.js kiểm mọi mẫu với nhiều seed.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.gen) return;
  var G = KL.gen, f = G.fmt;
  function q(vi, en) { return { vi: vi, en: en }; }
  function thousands(r, lo, hi) { return r.int(lo, hi) * 1000; }
  var LESSON = 'm3-expressions', Y = 'T3-PT-4';

  /* ---------- ex-order: có cả cộng/trừ và nhân/chia, không có ngoặc ---------- */
  G.define({ id: 'ex3-add-mul', lesson: LESSON, skill: 'ex-order', yccd: Y, level: 1,
    make: function (r) {
      var k = r.int(2, 5), b = r.pick([1000, 2000, 3000, 4000, 1500, 2500]), a = thousands(r, 1, 20);
      var bk = b * k, ans = a + bk;
      return {
        prompt: q('Tính giá trị của biểu thức: ' + f(a) + ' + ' + f(b) + ' × ' + k + '.', 'Work out the value: ' + f(a) + ' + ' + f(b) + ' × ' + k + '.'),
        answer: ans,
        errors: [
          { code: 'left-to-right', value: (a + b) * k, feedback: q('Con cộng trước: ' + f(a + b) + ' × ' + k + '. Có cộng và nhân thì nhân trước.', 'You added first: ' + f(a + b) + ' × ' + k + '. With + and ×, multiply first.') },
          { code: 'forgot-term', value: bk, feedback: q('Con mới tính ' + f(b) + ' × ' + k + ' = ' + f(bk) + ', còn quên cộng thêm ' + f(a) + '.', 'You did ' + f(b) + ' × ' + k + ' = ' + f(bk) + ' but forgot to add ' + f(a) + '.') }
        ],
        wrongFeedback: q('Tìm phép nhân, tính nó trước. Rồi mới cộng.', 'Find the ×, work it out first. Then add.'),
        explain: q('Nhân trước: ' + f(b) + ' × ' + k + ' = ' + f(bk) + '. Rồi cộng: ' + f(a) + ' + ' + f(bk) + ' = ' + f(ans) + '.', 'Multiply first: ' + f(b) + ' × ' + k + ' = ' + f(bk) + '. Then add: ' + f(a) + ' + ' + f(bk) + ' = ' + f(ans) + '.')
      };
    } });

  G.define({ id: 'ex3-sub-mul', lesson: LESSON, skill: 'ex-order', yccd: Y, level: 2,
    make: function (r) {
      var k = r.int(2, 4), b = thousands(r, 1, 5), bk = b * k, a = bk + thousands(r, 2, 30);
      var ans = a - bk, wrong = (a - b) * k;
      return {
        prompt: q('Tính giá trị của biểu thức: ' + f(a) + ' − ' + f(b) + ' × ' + k + '.', 'Work out the value: ' + f(a) + ' − ' + f(b) + ' × ' + k + '.'),
        answer: ans,
        errors: [
          { code: 'left-to-right', value: wrong, feedback: q('Con trừ trước: ' + f(a - b) + ' × ' + k + '. Có trừ và nhân thì nhân trước.', 'You subtracted first: ' + f(a - b) + ' × ' + k + '. With − and ×, multiply first.') },
          { code: 'forgot-term', value: bk, feedback: q('Con mới tính ' + f(b) + ' × ' + k + ' = ' + f(bk) + ', còn quên lấy ' + f(a) + ' trừ đi.', 'You did ' + f(b) + ' × ' + k + ' = ' + f(bk) + ' but forgot to take it from ' + f(a) + '.') }
        ],
        wrongFeedback: q('Tìm phép nhân, tính nó trước. Rồi mới trừ.', 'Find the ×, work it out first. Then subtract.'),
        explain: q('Nhân trước: ' + f(b) + ' × ' + k + ' = ' + f(bk) + '. Rồi trừ: ' + f(a) + ' − ' + f(bk) + ' = ' + f(ans) + '.', 'Multiply first: ' + f(b) + ' × ' + k + ' = ' + f(bk) + '. Then subtract: ' + f(a) + ' − ' + f(bk) + ' = ' + f(ans) + '.')
      };
    } });

  G.define({ id: 'ex3-add-div', lesson: LESSON, skill: 'ex-order', yccd: Y, level: 2,
    make: function (r) {
      var k = r.int(2, 5), m = thousands(r, 1, 6), b = m * k, a = k * thousands(r, 1, 4);
      var ans = a + m;
      return {
        prompt: q('Tính giá trị của biểu thức: ' + f(a) + ' + ' + f(b) + ' : ' + k + '.', 'Work out the value: ' + f(a) + ' + ' + f(b) + ' ÷ ' + k + '.'),
        answer: ans,
        errors: [
          { code: 'left-to-right', value: (a + b) / k, feedback: q('Con cộng trước rồi mới chia: ' + f(a + b) + ' : ' + k + '. Có cộng và chia thì chia trước.', 'You added first, then divided: ' + f(a + b) + ' ÷ ' + k + '. With + and ÷, divide first.') },
          { code: 'forgot-term', value: m, feedback: q('Con mới tính ' + f(b) + ' : ' + k + ' = ' + f(m) + ', còn quên cộng thêm ' + f(a) + '.', 'You did ' + f(b) + ' ÷ ' + k + ' = ' + f(m) + ' but forgot to add ' + f(a) + '.') }
        ],
        wrongFeedback: q('Tìm phép chia, tính nó trước. Rồi mới cộng.', 'Find the ÷, work it out first. Then add.'),
        explain: q('Chia trước: ' + f(b) + ' : ' + k + ' = ' + f(m) + '. Rồi cộng: ' + f(a) + ' + ' + f(m) + ' = ' + f(ans) + '.', 'Divide first: ' + f(b) + ' ÷ ' + k + ' = ' + f(m) + '. Then add: ' + f(a) + ' + ' + f(m) + ' = ' + f(ans) + '.')
      };
    } });

  G.define({ id: 'ex3-sub-div', lesson: LESSON, skill: 'ex-order', yccd: Y, level: 2,
    make: function (r) {
      var k = r.int(2, 5), m = thousands(r, 1, 5), b = m * k, a = b + k * thousands(r, 1, 5);
      var ans = a - m;
      return {
        prompt: q('Tính giá trị của biểu thức: ' + f(a) + ' − ' + f(b) + ' : ' + k + '.', 'Work out the value: ' + f(a) + ' − ' + f(b) + ' ÷ ' + k + '.'),
        answer: ans,
        errors: [
          { code: 'left-to-right', value: (a - b) / k, feedback: q('Con trừ trước rồi mới chia: ' + f(a - b) + ' : ' + k + '. Có trừ và chia thì chia trước.', 'You subtracted first, then divided: ' + f(a - b) + ' ÷ ' + k + '. With − and ÷, divide first.') },
          { code: 'forgot-term', value: m, feedback: q('Con mới tính ' + f(b) + ' : ' + k + ' = ' + f(m) + ', còn quên lấy ' + f(a) + ' trừ đi.', 'You did ' + f(b) + ' ÷ ' + k + ' = ' + f(m) + ' but forgot to take it from ' + f(a) + '.') }
        ],
        wrongFeedback: q('Tìm phép chia, tính nó trước. Rồi mới trừ.', 'Find the ÷, work it out first. Then subtract.'),
        explain: q('Chia trước: ' + f(b) + ' : ' + k + ' = ' + f(m) + '. Rồi trừ: ' + f(a) + ' − ' + f(m) + ' = ' + f(ans) + '.', 'Divide first: ' + f(b) + ' ÷ ' + k + ' = ' + f(m) + '. Then subtract: ' + f(a) + ' − ' + f(m) + ' = ' + f(ans) + '.')
      };
    } });

  /* ---------- ex-left: chỉ có cộng, trừ (hoặc chỉ nhân, chia) thì làm từ trái sang; có ngoặc thì làm trong ngoặc trước ---------- */
  G.define({ id: 'ex3-sub-add', lesson: LESSON, skill: 'ex-left', yccd: Y, level: 1,
    make: function (r) {
      var b = thousands(r, 2, 9), c = thousands(r, 1, 9), a = b + c + thousands(r, 1, 30);
      var ans = a - b + c;
      return {
        prompt: q('Tính giá trị của biểu thức: ' + f(a) + ' − ' + f(b) + ' + ' + f(c) + '.', 'Work out the value: ' + f(a) + ' − ' + f(b) + ' + ' + f(c) + '.'),
        answer: ans,
        errors: [
          { code: 'add-first', value: a - (b + c), feedback: q('Con cộng ' + f(b) + ' + ' + f(c) + ' trước. Chỉ có cộng, trừ thì làm từ trái sang: trừ trước.', 'You added ' + f(b) + ' + ' + f(c) + ' first. With only + and −, go left to right: subtract first.') },
          { code: 'one-step', value: a - b, feedback: q('Con mới làm bước đầu. Còn phải cộng thêm ' + f(c) + '.', 'That is only the first step. You still have to add ' + f(c) + '.') }
        ],
        wrongFeedback: q('Chỉ có cộng, trừ: làm lần lượt từ trái sang phải.', 'Only + and −: work from left to right.'),
        explain: q('Từ trái sang: ' + f(a) + ' − ' + f(b) + ' = ' + f(a - b) + ', rồi ' + f(a - b) + ' + ' + f(c) + ' = ' + f(ans) + '.', 'Left to right: ' + f(a) + ' − ' + f(b) + ' = ' + f(a - b) + ', then ' + f(a - b) + ' + ' + f(c) + ' = ' + f(ans) + '.')
      };
    } });

  G.define({ id: 'ex3-div-mul', lesson: LESSON, skill: 'ex-left', yccd: Y, level: 2,
    make: function (r) {
      var b = r.int(2, 5), c = r.int(2, 5), m = thousands(r, 1, 12), a = m * b;
      if (a > 60000) { m = thousands(r, 1, 6); a = m * b; }
      var ans = m * c;
      return {
        prompt: q('Tính giá trị của biểu thức: ' + f(a) + ' : ' + b + ' × ' + c + '.', 'Work out the value: ' + f(a) + ' ÷ ' + b + ' × ' + c + '.'),
        answer: ans,
        errors: [
          { code: 'mul-first', value: a % (b * c) === 0 ? a / (b * c) : -1, feedback: q('Con nhân ' + b + ' × ' + c + ' trước. Chỉ có nhân, chia thì làm từ trái sang: chia trước.', 'You did ' + b + ' × ' + c + ' first. With only × and ÷, go left to right: divide first.') },
          { code: 'one-step', value: m, feedback: q('Con mới làm bước đầu. Còn phải nhân với ' + c + '.', 'That is only the first step. You still have to multiply by ' + c + '.') }
        ],
        wrongFeedback: q('Chỉ có nhân, chia: làm lần lượt từ trái sang phải.', 'Only × and ÷: work from left to right.'),
        explain: q('Từ trái sang: ' + f(a) + ' : ' + b + ' = ' + f(m) + ', rồi ' + f(m) + ' × ' + c + ' = ' + f(ans) + '.', 'Left to right: ' + f(a) + ' ÷ ' + b + ' = ' + f(m) + ', then ' + f(m) + ' × ' + c + ' = ' + f(ans) + '.')
      };
    } });

  G.define({ id: 'ex3-brackets-mul', lesson: LESSON, skill: 'ex-left', yccd: Y, level: 1,
    make: function (r) {
      var k = r.int(2, 4), a = thousands(r, 1, 9), b = thousands(r, 1, 9), s = a + b, ans = s * k;
      return {
        prompt: q('Tính giá trị của biểu thức: (' + f(a) + ' + ' + f(b) + ') × ' + k + '.', 'Work out the value: (' + f(a) + ' + ' + f(b) + ') × ' + k + '.'),
        answer: ans,
        errors: [
          { code: 'ignored-brackets', value: a + b * k, feedback: q('Con nhân ' + f(b) + ' × ' + k + ' trước. Có ngoặc thì làm trong ngoặc trước.', 'You did ' + f(b) + ' × ' + k + ' first. With brackets, work inside them first.') },
          { code: 'one-step', value: s, feedback: q('Con mới làm phần trong ngoặc. Còn phải nhân với ' + k + '.', 'That is only the part in brackets. You still have to multiply by ' + k + '.') }
        ],
        wrongFeedback: q('Làm phép tính trong ngoặc trước.', 'Work out the brackets first.'),
        explain: q('Trong ngoặc trước: ' + f(a) + ' + ' + f(b) + ' = ' + f(s) + '. Rồi nhân: ' + f(s) + ' × ' + k + ' = ' + f(ans) + '.', 'Brackets first: ' + f(a) + ' + ' + f(b) + ' = ' + f(s) + '. Then multiply: ' + f(s) + ' × ' + k + ' = ' + f(ans) + '.')
      };
    } });

  G.define({ id: 'ex3-brackets-div', lesson: LESSON, skill: 'ex-left', yccd: Y, level: 2,
    make: function (r) {
      var k = r.int(2, 5), ans = r.int(2, 24) * 500, d = ans * k, b = k * thousands(r, 1, 5), a = d + b;
      return {
        prompt: q('Tính giá trị của biểu thức: (' + f(a) + ' − ' + f(b) + ') : ' + k + '.', 'Work out the value: (' + f(a) + ' − ' + f(b) + ') ÷ ' + k + '.'),
        answer: ans,
        errors: [
          { code: 'ignored-brackets', value: a - b / k, feedback: q('Con chia ' + f(b) + ' : ' + k + ' trước. Có ngoặc thì làm trong ngoặc trước.', 'You did ' + f(b) + ' ÷ ' + k + ' first. With brackets, work inside them first.') },
          { code: 'one-step', value: d, feedback: q('Con mới làm phần trong ngoặc. Còn phải chia cho ' + k + '.', 'That is only the part in brackets. You still have to divide by ' + k + '.') }
        ],
        wrongFeedback: q('Làm phép tính trong ngoặc trước.', 'Work out the brackets first.'),
        explain: q('Trong ngoặc trước: ' + f(a) + ' − ' + f(b) + ' = ' + f(d) + '. Rồi chia: ' + f(d) + ' : ' + k + ' = ' + f(ans) + '.', 'Brackets first: ' + f(a) + ' − ' + f(b) + ' = ' + f(d) + '. Then divide: ' + f(d) + ' ÷ ' + k + ' = ' + f(ans) + '.')
      };
    } });
})(typeof window !== 'undefined' ? window : globalThis);
