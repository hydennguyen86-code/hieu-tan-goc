/* Luyện thêm Toán 7 · Định lí và độ dày chồng giấy: 4 kĩ năng, mỗi kĩ năng 2 câu, 8 câu, 1 bộ.
 * Bài gốc: m7-theorems, m7-paper-stack. Số đo độ dày đều là số giả sử.
 * Tệp THUẦN DỮ LIỆU, cùng khuôn drills/toan-ky-nang-them.js. Dòng "lỗi" ở chú thích là lỗi thật ứng với lựa chọn sai.
 * Gắn kĩ năng: js/skill-map.js, tags 'luyen-dinh-li-do-day-toan7'. Kiểm: tests/drills-toan7-dinh-li-do-day.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};
  var T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', BLUE = '#2563eb', RED = '#dc2626';

  function o(vi, en, fbVi, fbEn, correct) {
    var x = { text: { vi: vi, en: en }, feedback: { vi: fbVi, en: fbEn } };
    if (correct) x.correct = true;
    return x;
  }
  function q(id, kind, level, review, pVi, pEn, options, eVi, eEn, figure) {
    var x = { id: id, type: 'mcq', kind: kind, level: level, review: review, prompt: { vi: pVi, en: pEn }, options: options, explain: { vi: eVi, en: eEn } };
    if (figure) x.figure = figure;
    return x;
  }
  function r1(n) { return Math.round(n * 10) / 10; }
  function line(x1, y1, x2, y2, cls, color, w) {
    return '<line' + (cls ? ' class="' + cls + '"' : '') + ' x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + (color || INK) + '" stroke-width="' + (w || 3) + '" stroke-linecap="round"/>';
  }
  function label(x, y, vi, en, opt) { return T(r1(x), r1(y), vi, en || '', Object.assign({ size: 25, weight: 700, fill: INK }, opt || {})); }
  function pt(c, r, deg) { var a = deg * Math.PI / 180; return [c[0] + r * Math.cos(a), c[1] - r * Math.sin(a)]; }

  /** a và b nằm ngang, c nghiêng `slope` độ cắt a tại A, cắt b tại B. marks: [[đỉnh, góc đầu, góc cuối, nhãn, r nhãn]]. */
  function cut(slope, marks, altVi, altEn) {
    var ya = 85, yb = 195, t = Math.tan(slope * Math.PI / 180), A = [200 + 55 / t, ya], B = [200 - 55 / t, yb];
    var top = [A[0] + 60 / t, ya - 60], bot = [B[0] - 50 / t, yb + 50], s = line(40, ya, 360, ya, 'a') + line(40, yb, 360, yb, 'b');
    marks.forEach(function (m) {
      var c = m[0] === 'A' ? A : B, p0 = pt(c, 26, m[1]), p1 = pt(c, 26, m[2]), l = pt(c, m[4] || 48, (m[1] + m[2]) / 2);
      s += '<path class="arc" d="M' + r1(p0[0]) + ' ' + r1(p0[1]) + ' A26 26 0 0 0 ' + r1(p1[0]) + ' ' + r1(p1[1]) + '" fill="none" stroke="' + (m[5] || BLUE) + '" stroke-width="4"/>' + label(l[0], l[1] + 8, m[3], '', { fill: m[5] || BLUE, size: 23 });
    });
    s += line(bot[0], bot[1], top[0], top[1], 'c') + label(376, ya + 8, 'a') + label(376, yb + 8, 'b') + label(top[0] + 18, top[1] + 12, 'c');
    [[A, 'A', -20, -12], [B, 'B', -22, -12]].forEach(function (p) { s += '<circle cx="' + r1(p[0][0]) + '" cy="' + r1(p[0][1]) + '" r="5" fill="' + RED + '"/>' + label(p[0][0] + p[2], p[0][1] + p[3], p[1]); });
    return { svg: card(s, 265), alt: { vi: altVi, en: altEn } };
  }

  var FIG = {};
  FIG['thm-gtkl-de1'] = cut(60, [['A', 180, 240, 'A1', 50], ['B', 0, 60, 'B1', 50]],
    'Đường thẳng c cắt a tại A và cắt b tại B. Góc A1 ở dưới a, bên trái c; góc B1 ở trên b, bên phải c.',
    'Line c meets a at A and b at B. Angle A1 is below a, left of c; angle B1 is above b, right of c.');
  FIG['thm-proof-de1'] = cut(60, [['A', 180, 240, 'A1', 50], ['A', 240, 360, 'A2', 48, '#b45309'], ['B', 0, 60, 'B1', 50]],
    'Đường thẳng c cắt a tại A và cắt b tại B. Ở A, dưới a, có góc A1 bên trái c và góc A2 bên phải c. Ở B, trên b, có góc B1 bên phải c.',
    'Line c meets a at A and b at B. Below a at A are angle A1, left of c, and angle A2, right of c. Above b at B is angle B1, right of c.');
  FIG['thm-proof-de2'] = cut(65, [['A', 0, 65, '65°', 58]],
    'Đường thẳng c cắt a tại A và cắt b tại B. Góc A1 ở trên a, bên phải c, ghi 65 độ. Ở B chưa ghi số đo nào.',
    'Line c meets a at A and b at B. Angle A1, above a and right of c, is marked 65 degrees. No measure is given at B.');
  /* 11 đơn vị khung cho 1 mm: quyển 9 mm và 17 mm; bìa mỗi tấm 2,5 mm. */
  FIG['m7-pk-cover-de1'] = (function () {
    var K = 11, base = 212, s = line(20, base, 380, base, '', '#64748b', 3);
    [[92, 9, '50 tờ', '50 sheets'], [288, 17, '150 tờ', '150 sheets']].forEach(function (b) {
      var x = b[0], H = b[1] * K, c = 2.5 * K, w = 92, top = base - H;
      s += '<rect class="book" x="' + x + '" y="' + top + '" width="' + w + '" height="' + H + '" fill="#fff7ed"/>';
      for (var y = top + c + 5; y < base - c - 1; y += 5) s += '<line x1="' + x + '" y1="' + y + '" x2="' + (x + w) + '" y2="' + y + '" stroke="#cbd5e1" stroke-width="1.5"/>';
      [top, base - c].forEach(function (yy) { s += '<rect class="cover" x="' + x + '" y="' + yy + '" width="' + w + '" height="' + c + '" fill="#60a5fa" stroke="' + INK + '" stroke-width="2"/>'; });
      s += line(x - 12, top, x - 12, base, 'dim', INK, 2.5) + line(x - 19, top, x - 5, top, '', INK, 2.5) + line(x - 19, base, x - 5, base, '', INK, 2.5);
      s += label(x - 22, base - H / 2 + 8, b[1] + ' mm', '', { anchor: 'end', size: 22 }) + label(x + w / 2, base + 32, b[2], b[3]);
    });
    return { svg: card(s, 288), alt: { vi: 'Hai quyển sổ cùng loại giấy, cùng bìa: quyển 50 tờ dày 9 mm, quyển 150 tờ dày 17 mm.', en: 'Two notebooks with the same paper and covers: 50 sheets, 9 mm thick; 150 sheets, 17 mm thick.' } };
  })();

  KL.toan7TheoremStackDrills = [
    { id: 'dinh-li-do-day-toan7', title: { vi: 'Luyện thêm · Định lí và độ dày chồng giấy', en: 'Extra practice · Theorems and paper stacks' },
      goal: { vi: 'Mỗi kĩ năng 2 câu, có câu tìm lỗi sai và câu thiếu dữ kiện. Các số đo độ dày đều là giả sử.', en: 'Two questions per skill, including spotting an error and noticing missing data. All thicknesses are made up.' },
      reviews: ['m7-theorems', 'm7-paper-stack'],
      levels: [
        { key: 'thm-gtkl', title: { vi: 'Định lí, giả thiết và kết luận', en: 'Theorems, hypotheses and conclusions' }, count: 2 },
        { key: 'thm-proof', title: { vi: 'Chứng minh bằng các bước có căn cứ', en: 'Proofs with a reason for each step' }, count: 2 },
        { key: 'm7-pk-direct', title: { vi: 'Độ dày chồng giấy tỉ lệ thuận với số tờ', en: 'Stack thickness is proportional to the sheet count' }, count: 2 },
        { key: 'm7-pk-cover', title: { vi: 'Quyển sổ có hai bìa cố định', en: 'Notebooks with two fixed covers' }, count: 2 }
      ],
      questions: [
        q('thm-gtkl-de1', 'explain', 'thm-gtkl', 'm7-theorems',
          'Định lí: “Nếu một đường thẳng cắt hai đường thẳng song song thì hai góc so le trong bằng nhau.” Theo hình, viết GT, KL thế nào là đúng?',
          'Theorem: “If a line cuts two parallel lines, then alternate interior angles are equal.” Using the figure, which is the correct hypothesis (H) and conclusion (C)?',
          [
            o('GT: c cắt a và b, ∠A1 = ∠B1; KL: a // b', 'H: c cuts a and b, ∠A1 = ∠B1; C: a // b', 'Cách này đổi chỗ GT và KL, tức là viết định lí đảo. Con xem phần nào đứng sau chữ “thì”.', 'This swaps the hypothesis and the conclusion, so it states the converse. Check what comes after “then”.'), // lỗi: đảo GT và KL
            o('GT: a // b, ∠A1 = ∠B1; KL: c cắt a và b', 'H: a // b, ∠A1 = ∠B1; C: c cuts a and b', 'Việc c cắt a và b là điều cho trước, nằm sau chữ “nếu”, nên không thể là KL.', 'That c cuts a and b is given, after “if”, so it cannot be the conclusion.'), // lỗi: lấy một phần GT làm KL
            o('GT: a // b, c cắt a và b; KL: ∠A1 = ∠B1', 'H: a // b, c cuts a and b; C: ∠A1 = ∠B1', 'Đúng! Sau “nếu” là các điều cho trước, sau “thì” là điều cần chứng minh.', 'Right! After “if” comes what is given; after “then” comes what must be proved.', true),
            o('GT: c cắt a và b; KL: a // b và ∠A1 = ∠B1', 'H: c cuts a and b; C: a // b and ∠A1 = ∠B1', 'Cách này bỏ mất một điều kiện của GT. Nếu a, b không song song thì hai góc này không bằng nhau.', 'This drops a condition from the hypothesis. If a and b are not parallel, these angles are not equal.') // lỗi: chuyển điều kiện song song sang KL
          ],
          'Phần sau “nếu” là GT: a // b và c cắt cả hai đường. Phần sau “thì” là KL: hai góc so le trong A1, B1 bằng nhau.',
          'After “if” is the hypothesis: a // b and c cuts both lines. After “then” is the conclusion: alternate interior angles A1 and B1 are equal.', FIG['thm-gtkl-de1']),
        q('thm-gtkl-de2', 'find-error', 'thm-gtkl', 'm7-theorems',
          'An khẳng định: “Nếu hai góc có tổng số đo bằng 180° thì hai góc đó kề bù.” Phản ví dụ nào cho thấy An sai?',
          'An claims: “If two angles add up to 180°, then they form a linear pair.” Which counterexample shows that An is wrong?',
          [
            o('Góc 70° và góc 110° nằm rời nhau', 'A 70° angle and a separate 110° angle', 'Đúng! Tổng bằng 180° nên thoả mãn GT, nhưng hai góc không có cạnh chung nên không kề bù.', 'Right! They add up to 180°, so the hypothesis holds, but they share no side, so they are not a linear pair.', true),
            o('Góc 70° và góc 110° kề bù với nhau', 'A 70° and a 110° angle in a linear pair', 'Cặp góc này đúng cả GT lẫn KL nên hợp với lời của An, chưa bác bỏ được.', 'This pair fits both the hypothesis and the conclusion, so it agrees with An and refutes nothing.'), // lỗi: chọn ví dụ thoả cả KL
            o('Góc 70° và góc 100° nằm rời nhau', 'A 70° angle and a separate 100° angle', 'Con thử cộng hai số đo. Cặp góc không thoả mãn GT thì không phải phản ví dụ.', 'Add the two measures. A pair that fails the hypothesis is not a counterexample.'), // lỗi: ví dụ không thoả GT
            o('Hai góc vuông kề bù với nhau', 'Two right angles in a linear pair', 'Hai góc này vẫn kề bù, tức là KL của An đúng. Phản ví dụ phải làm KL sai.', 'These still form a linear pair, so An’s conclusion holds. A counterexample must break the conclusion.') // lỗi: tưởng góc vuông là ngoại lệ
          ],
          'Phản ví dụ phải thoả mãn GT (tổng 180°) mà làm KL sai (không kề bù). Hai góc bù nhau có thể nằm rời nhau.',
          'A counterexample must meet the hypothesis (sum 180°) but break the conclusion (not a linear pair). Two such angles can be apart.'),

        q('thm-proof-de1', 'find-error', 'thm-proof', 'm7-theorems',
          'Cho a // b. Khôi chứng minh ∠A2 + ∠B1 = 180°. Bước 1: ∠A1 = ∠B1 (so le trong). Bước 2: ∠A1 + ∠A2 = 180° (đối đỉnh). Bước 3: Suy ra ∠A2 + ∠B1 = 180°. Khôi sai ở đâu?',
          'Given a // b, Khoi proves ∠A2 + ∠B1 = 180°. Step 1: ∠A1 = ∠B1 (alternate interior). Step 2: ∠A1 + ∠A2 = 180° (vertical angles). Step 3: So ∠A2 + ∠B1 = 180°. What is wrong?',
          [
            o('Bước 1: căn cứ phải là hai góc đồng vị', 'Step 1: the reason must be corresponding angles', 'A1 và B1 nằm giữa a và b, ở hai phía của c, nên gọi là so le trong là đúng.', 'A1 and B1 lie between a and b on opposite sides of c, so “alternate interior” is correct.'), // lỗi: nhầm so le trong với đồng vị
            o('Bước 2: căn cứ phải là hai góc kề bù', 'Step 2: the reason must be a linear pair', 'Đúng! A1 và A2 có cạnh chung, hai cạnh kia là hai tia đối nhau, nên tổng bằng 180° vì kề bù.', 'Right! A1 and A2 share a side and their other sides are opposite rays, so they add to 180° as a linear pair.', true),
            o('Bước 3: phải suy ra ∠A2 = ∠B1 mới đúng', 'Step 3: it should conclude ∠A2 = ∠B1', 'Thay ∠A1 bằng ∠B1 vào tổng ở bước 2 thì được một tổng, không được hai góc bằng nhau.', 'Replacing ∠A1 by ∠B1 in step 2 gives a sum, not two equal angles.'), // lỗi: nhầm bù nhau với bằng nhau
            o('Không sai, vì kết luận cuối cùng đúng', 'Nothing, because the final result is true', 'Kết luận đúng chưa đủ. Mỗi bước trong chứng minh đều phải có căn cứ đúng.', 'A true result is not enough. Every step of a proof needs a correct reason.') // lỗi: chỉ nhìn kết luận
          ],
          'Hai góc đối đỉnh thì bằng nhau, còn hai góc kề bù mới có tổng 180°. Sửa căn cứ của bước 2 thì chứng minh đúng.',
          'Vertical angles are equal; it is a linear pair that adds up to 180°. With that reason corrected in step 2, the proof works.', FIG['thm-proof-de1']),
        q('thm-proof-de2', 'explain', 'thm-proof', 'm7-theorems',
          'Đường thẳng c cắt a tại A và cắt b tại B, biết ∠A1 = 65° như hình. Cần biết thêm điều nào để chứng minh được a // b?',
          'Line c cuts a at A and b at B, with ∠A1 = 65° as shown. Which extra fact lets you prove a // b?',
          [
            o('Góc đối đỉnh với ∠A1 bằng 65°', 'The angle vertical to ∠A1 is 65°', 'Điều này luôn đúng với mọi vị trí của b, nên không nói gì về b.', 'This is always true wherever b is, so it says nothing about b.'), // lỗi: dùng điều hiển nhiên ở A
            o('Góc kề bù với ∠A1 bằng 115°', 'The angle in a linear pair with ∠A1 is 115°', 'Điều này suy ra ngay từ ∠A1, chưa cho biết gì ở đỉnh B.', 'This follows from ∠A1 alone and tells you nothing at vertex B.'), // lỗi: chỉ dùng góc ở A
            o('Nhìn trên hình thấy a và b không cắt nhau', 'In the picture a and b do not meet', 'Hình chỉ vẽ một phần đường thẳng, nhìn bằng mắt không phải là căn cứ chứng minh.', 'The picture shows only part of each line, and looking is not a reason in a proof.'), // lỗi: chứng minh bằng mắt
            o('Góc đồng vị với ∠A1 tại B bằng 65°', 'The angle at B corresponding to ∠A1 is 65°', 'Đúng! Hai góc đồng vị bằng nhau là dấu hiệu nhận biết a // b.', 'Right! Equal corresponding angles are a test for a // b.', true)
          ],
          'Muốn kết luận a // b phải có một góc ở B để so với góc ở A. Hai góc đồng vị cùng bằng 65° thì a // b.',
          'To conclude a // b, you need an angle at B to compare with the one at A. If the corresponding angles are both 65°, then a // b.', FIG['thm-proof-de2']),

        q('m7-pk-direct-de1', 'compute', 'm7-pk-direct', 'm7-paper-stack',
          'Giả sử chồng 250 tờ giấy cùng loại, không bìa, dày 20 mm. Chồng 400 tờ giấy đó dày bao nhiêu mi-li-mét?',
          'Suppose a stack of 250 identical sheets, with no covers, is 20 mm thick. How thick is a stack of 400 of these sheets?',
          [
            o('12,5 mm', '12.5 mm', 'Số này nhỏ hơn 20 mm. Nhiều tờ hơn thì chồng phải dày hơn, vì hai đại lượng này tỉ lệ thuận.', 'This is less than 20 mm. More sheets make a thicker stack, because the two are directly proportional.'), // lỗi: tính như tỉ lệ nghịch 20 × 250 : 400
            o('40 mm', '40 mm', 'Số này đúng khi số tờ gấp đôi. Con xem 400 có gấp đôi 250 không.', 'This would be right if the number of sheets doubled. Is 400 twice 250?'), // lỗi: coi là gấp đôi
            o('35 mm', '35 mm', 'Cách này cho 150 tờ thêm vào dày 15 mm, tức là đoán mỗi tờ 0,1 mm. Con tính độ dày mỗi tờ từ chồng 250 tờ.', 'This makes the extra 150 sheets 15 mm thick, guessing 0.1 mm each. Work out one sheet from the 250-sheet stack.'), // lỗi: dùng độ dày quen thuộc 0,1 mm
            o('32 mm', '32 mm', 'Đúng! Mỗi tờ dày 20 : 250 = 0,08 mm, nên 400 tờ dày 0,08 × 400 = 32 mm.', 'Right! Each sheet is 20 ÷ 250 = 0.08 mm, so 400 sheets are 0.08 × 400 = 32 mm.', true)
          ],
          'Không có bìa nên độ dày tỉ lệ thuận với số tờ: 20 : 250 = 0,08 mm mỗi tờ, 0,08 × 400 = 32 mm.',
          'With no covers, thickness is proportional to the number of sheets: 20 ÷ 250 = 0.08 mm each, and 0.08 × 400 = 32 mm.'),
        q('m7-pk-direct-de2', 'what-if', 'm7-pk-direct', 'm7-paper-stack',
          'Thước chia 1 mm có sai số đọc ±0,5 mm. Nếu thay chồng 40 tờ bằng chồng 400 tờ cùng loại thì sai số tính cho mỗi tờ thay đổi thế nào?',
          'A ruler marked in 1 mm has a reading error of ±0.5 mm. If a 40-sheet stack is replaced by a 400-sheet stack of the same paper, what happens to the error per sheet?',
          [
            o('Lớn gấp 10 lần', 'It is 10 times larger', 'Độ dày cả chồng gấp 10 lần, còn sai số đọc của thước vẫn thế và được chia cho nhiều tờ hơn.', 'The stack is 10 times thicker, but the reading error stays the same and is shared among more sheets.'), // lỗi: cho sai số tăng theo số tờ
            o('Nhỏ đi 10 lần', 'It is 10 times smaller', 'Đúng! 0,5 : 40 = 0,0125 mm, còn 0,5 : 400 = 0,00125 mm.', 'Right! 0.5 ÷ 40 = 0.0125 mm, while 0.5 ÷ 400 = 0.00125 mm.', true),
            o('Vẫn như cũ', 'It stays the same', 'Sai số của cả lần đo thì như cũ. Đề hỏi sai số tính cho mỗi tờ, nên còn phải chia cho số tờ.', 'The error of the whole reading stays the same. The question is about each sheet, so divide by the number of sheets.'), // lỗi: nhầm sai số cả lần đo với mỗi tờ
            o('Bằng 0', 'It becomes 0', 'Chồng dày đến đâu thì đọc thước vẫn có sai số. Sai số cho mỗi tờ chỉ nhỏ đi, không mất hẳn.', 'However thick the stack is, reading a ruler has some error. The error per sheet shrinks but never disappears.') // lỗi: tưởng hết sai số
          ],
          'Sai số đọc 0,5 mm được chia đều cho số tờ. Số tờ gấp 10 lần thì sai số mỗi tờ giảm 10 lần.',
          'The 0.5 mm reading error is shared by all the sheets. With 10 times as many sheets, the error per sheet is 10 times smaller.'),

        q('m7-pk-cover-de1', 'compute', 'm7-pk-cover', 'm7-paper-stack',
          'Giả sử hai quyển sổ cùng loại giấy, cùng bộ bìa: quyển 50 tờ dày 9 mm, quyển 150 tờ dày 17 mm. Cả hai tấm bìa của một quyển dày bao nhiêu mi-li-mét?',
          'Suppose two notebooks have the same paper and the same covers: 50 sheets make 9 mm and 150 sheets make 17 mm. How thick are the two covers of one notebook together?',
          [
            o('5 mm', '5 mm', 'Đúng! 100 tờ dày 17 − 9 = 8 mm nên 50 tờ dày 4 mm. Hai bìa dày 9 − 4 = 5 mm.', 'Right! 100 sheets are 17 − 9 = 8 mm, so 50 sheets are 4 mm. The two covers are 9 − 4 = 5 mm.', true),
            o('8 mm', '8 mm', 'Số này là 17 − 9. Hai quyển cùng bìa, nên phần chênh lệch là của 100 tờ giấy, không phải của bìa.', 'This is 17 − 9. The covers are the same, so the difference is 100 sheets of paper, not covers.'), // lỗi: coi phần chênh là bìa
            o('4 mm', '4 mm', 'Số này là độ dày của 50 tờ giấy. Con lấy độ dày cả quyển 50 tờ trừ phần giấy.', 'This is the thickness of 50 sheets of paper. Take the paper away from the whole 50-sheet notebook.'), // lỗi: dừng ở phần giấy
            o('2,5 mm', '2.5 mm', 'Số này mới là một tấm bìa. Đề hỏi cả hai tấm.', 'This is just one cover. The question asks for both.') // lỗi: tính một tấm bìa
          ],
          'Phần chênh 17 − 9 = 8 mm là của 100 tờ giấy, nên 50 tờ dày 4 mm. Hai bìa dày 9 − 4 = 5 mm. Thử lại: 150 tờ dày 12 mm, 12 + 5 = 17 mm.',
          'The difference, 17 − 9 = 8 mm, is 100 sheets, so 50 sheets are 4 mm. The covers are 9 − 4 = 5 mm. Check: 150 sheets are 12 mm, and 12 + 5 = 17 mm.', FIG['m7-pk-cover-de1']),
        q('m7-pk-cover-de2', 'explain', 'm7-pk-cover', 'm7-paper-stack',
          'Giả sử một quyển sổ 120 tờ có hai bìa cứng, dày tất cả 15 mm, chưa biết bìa dày bao nhiêu. Có thể nói gì về quyển 240 tờ cùng loại giấy, cùng bộ bìa?',
          'Suppose a 120-sheet notebook with two hard covers is 15 mm thick in total, and the cover thickness is unknown. What can you say about a 240-sheet notebook with the same paper and covers?',
          [
            o('Dày đúng 30 mm, vì số tờ gấp đôi', 'It is exactly 30 mm, as the sheets doubled', 'Chỉ phần giấy dày gấp đôi. Quyển mới vẫn chỉ có hai tấm bìa như cũ.', 'Only the paper doubles. The new notebook still has just the same two covers.'), // lỗi: coi cả quyển tỉ lệ thuận
            o('Dày hơn 30 mm, vì còn phải thêm hai bìa', 'It is over 30 mm, as covers must be added', 'Trong 15 mm đã có hai bìa rồi, gấp đôi lên thì bìa bị tính hai lần.', 'The 15 mm already includes two covers, so doubling it counts the covers twice.'), // lỗi: cộng thêm bìa
            o('Dày dưới 30 mm, chưa tính được đúng số', 'It is under 30 mm, exact value unknown', 'Đúng! Gấp đôi 15 mm là tính hai lần bìa nên phải dưới 30 mm. Thiếu độ dày bìa thì chưa ra số chính xác.', 'Right! Doubling 15 mm counts the covers twice, so it is under 30 mm. Without the cover thickness, there is no exact value.', true),
            o('Không nói được gì, vì chưa biết độ dày bìa', 'Nothing at all, as the covers are unknown', 'Thiếu độ dày bìa thì chưa ra số chính xác, nhưng vẫn so được với hai lần 15 mm. Con thử xem bìa bị tính mấy lần.', 'Without the covers there is no exact value, but you can still compare with twice 15 mm. How many times are the covers counted?') // lỗi: thiếu một dữ kiện thì bỏ hẳn
          ],
          'Gọi hai bìa dày 2c. Quyển 240 tờ dày 2 × (15 − 2c) + 2c = 30 − 2c, luôn nhỏ hơn 30 mm. Muốn có số chính xác phải biết thêm 2c.',
          'Let the two covers be 2c thick. The 240-sheet notebook is 2 × (15 − 2c) + 2c = 30 − 2c, always less than 30 mm. For an exact value you also need 2c.')
      ] }
  ];

  if (KL.drills) KL.drills.register('toan7', KL.toan7TheoremStackDrills);
  if (typeof module !== 'undefined' && module.exports) module.exports = { toan7: KL.toan7TheoremStackDrills };
})(typeof window === 'undefined' ? globalThis : window);
