/* Con thử làm thầy cô · Toán 3 · m3-perimeter-area · kỹ năng pa-area (mẫu chuẩn cho lô TC, Claude viết 18/12/2026).
 * Gấu Mập says: "a rectangle with a larger perimeter always has a larger area". Garden B stays 4 m × 4 m (16 m, 16 m²);
 * the child sets garden A to length 4–8 m and width 1–4 m (20 pairs) and looks for a counterexample:
 * perimeter of A > 16 m but area of A NOT larger than 16 m² (smaller or equal), e.g. 8 m × 1 m (18 m, 8 m²) or 8 m × 2 m (20 m, 16 m²):
 * "always larger" already fails when the area is only equal (Codex 18/12). The claim happens to hold for 5 m × 4 m (18 m, 20 m²).
 * Not "only when one side stays the same": 6 m × 3 m (18 m, 18 m²) beats 4 m × 4 m on both without a shared side.
 * Both gardens are drawn on the same scale (one square = 1 m × 1 m = 1 m²), sizes outside the shapes.
 * Question ids xp-tc-pa-* are new and appear in no lesson.
 * Nguồn tham khảo: đề xuất TC-1 (Gemini Neon, PHONG-THU/TC-1, 18/12/2026), SGK Toán 3 Kết nối tri thức (Chu vi, Diện tích
 * hình chữ nhật); số, lời và hình tự viết, sửa lại phần "chỉ đúng khi" của đề xuất.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', SOIL = '#d9eecb', LINE = '#28684c', FENCE = '#9a5b2b', SOIL_B = '#e7e2f3', LINE_B = '#5b4a8a';
  var CELL = 20, AX = 64, BX = 300, TOP = 62, REF = 4;

  function per(d, r) { return (d + r) * 2; }
  function area(d, r) { return d * r; }
  /** A garden len × wid metres at (x, y): every square drawn, the fence around, sizes outside (length above, width left). */
  function garden(x, y, len, wid, name, fill, line) {
    var s = '<g data-garden="' + name + '" data-cells="' + len * wid + '">';
    for (var r = 0; r < wid; r++) for (var c = 0; c < len; c++) {
      s += '<rect data-cell="1" x="' + (x + c * CELL) + '" y="' + (y + r * CELL) + '" width="' + CELL + '" height="' + CELL + '" fill="' + fill + '" stroke="' + line + '" stroke-width="1.5"/>';
    }
    s += '<rect x="' + x + '" y="' + y + '" width="' + len * CELL + '" height="' + wid * CELL + '" fill="none" stroke="' + FENCE + '" stroke-width="4"/>';
    s += T(x + len * CELL / 2, y - 10, len + ' m', len + ' m', { size: 22, weight: 700, fill: INK });
    s += T(x - 8, y + wid * CELL / 2 + 8, wid + ' m', wid + ' m', { size: 22, weight: 700, fill: INK, anchor: 'end' });
    return s + '</g>';
  }
  function svg(w, h, inner) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>'; }
  function scene(d, r) {
    var s = garden(AX, TOP, d, r, 'A', SOIL, LINE) + garden(BX, TOP, REF, REF, 'B', SOIL_B, LINE_B);
    s += T(AX + d * CELL / 2, 176, 'Vườn A', 'Garden A', { size: 22, weight: 800, fill: LINE });
    s += T(BX + REF * CELL / 2, 176, 'Vườn B', 'Garden B', { size: 22, weight: 800, fill: LINE_B });
    return svg(400, 214, s);
  }
  function cmp(a, b) { return a > b ? B('lớn hơn', 'larger') : a < b ? B('nhỏ hơn', 'smaller') : B('bằng', 'the same as'); }

  KL.labs.define({
    id: 'tc-m3-perimeter-area', kind: 'teacher',
    lesson: 'm3-perimeter-area', skill: 'pa-area', minutes: [1, 3, 2],
    use: B('Tìm trên lưới ô vuông một vườn có viền rào dài hơn mà bên trong không nhiều ô hơn.',
      'Find a garden on the square grid with a longer fence but no more squares inside.'),
    character: {
      name: B('Gấu Mập', 'Big Bear'),
      says: B('“Hình chữ nhật nào có chu vi lớn hơn thì diện tích luôn lớn hơn.”',
        '“A rectangle with a larger perimeter always has a larger area.”')
    },
    hero: {
      tag: B('Con thử làm thầy cô', 'You be the teacher'),
      question: B('Gấu Mập nói chu vi lớn hơn thì diện tích luôn lớn hơn. Bạn ấy nói đúng không?',
        'Big Bear says a larger perimeter always means a larger area. Is that right?'),
      lead: B('Đổi kích thước vườn A rồi so với vườn B nhé.', 'Change garden A and compare it with garden B.')
    },
    base: {
      text: B('Vườn B dài 4 m, rộng 4 m. Vườn A con tự chọn chiều dài và chiều rộng. Mỗi ô vuông là 1 m².',
        'Garden B is 4 m long and 4 m wide. You choose the length and width of garden A. Each square is 1 m².'),
      draw: function () { return scene(4, 4); },
      alt: B('Hai vườn hình vuông A và B, mỗi vườn 4 m × 4 m, vẽ trên cùng lưới ô vuông 1 m.',
        'Two square gardens A and B, each 4 m by 4 m, drawn on the same 1 m grid.')
    },
    predict: {
      question: B('Gấu Mập nói đúng không?', 'Is Big Bear right?'),
      options: [
        B('Sai: có vườn chu vi lớn hơn mà diện tích không lớn hơn', 'Wrong: a garden can have a larger perimeter but no larger area'),
        B('Đúng: viền rào dài hơn thì bên trong cũng rộng hơn', 'Right: a longer fence always holds more inside'),
        B('Đúng, miễn là hai vườn đều là hình chữ nhật', 'Right, as long as both gardens are rectangles')
      ],
      answer: 0
    },
    model: {
      title: B('Đổi chiều dài và chiều rộng của vườn A', 'Change the length and width of garden A'),
      keep: B('Vườn B giữ nguyên 4 m × 4 m: chu vi 16 m, diện tích 16 m².', 'Garden B stays 4 m × 4 m: perimeter 16 m, area 16 m².'),
      controls: [
        { id: 'd', kind: 'range', label: B('Chiều dài vườn A', 'Length of garden A'), values: [4, 5, 6, 7, 8], start: 4,
          text: function (x) { return B(x + ' m', x + ' m'); },
          spec: { change: B('chiều dài vườn A', 'the length of garden A'), unit: B('m', 'm'), range: B('từ 4 m đến 8 m', 'from 4 m to 8 m'),
            keep: B('vườn B 4 m × 4 m và chiều rộng vườn A', 'garden B (4 m × 4 m) and the width of garden A'),
            rule: B('chu vi = (dài + rộng) × 2, diện tích = dài × rộng', 'perimeter = (length + width) × 2, area = length × width') } },
        { id: 'r', kind: 'range', label: B('Chiều rộng vườn A', 'Width of garden A'), values: [1, 2, 3, 4], start: 4,
          text: function (x) { return B(x + ' m', x + ' m'); },
          spec: { change: B('chiều rộng vườn A', 'the width of garden A'), unit: B('m', 'm'), range: B('từ 1 m đến 4 m', 'from 1 m to 4 m'),
            keep: B('vườn B 4 m × 4 m và chiều dài vườn A', 'garden B (4 m × 4 m) and the length of garden A'),
            rule: B('chu vi = (dài + rộng) × 2, diện tích = dài × rộng', 'perimeter = (length + width) × 2, area = length × width') } }
      ],
      /** A counterexample to "larger perimeter → ALWAYS larger area": A's perimeter is larger than B's and A's area is NOT larger
       *  (smaller, or equal: 8 m × 2 m has 20 m and 16 m²). The child need not find the author's own example (Codex 18/12). */
      counter: function (v) { return per(v.d, v.r) > per(REF, REF) && area(v.d, v.r) <= area(REF, REF); },
      /** Where the claim happens to hold: larger perimeter AND larger area. */
      special: function (v) { return per(v.d, v.r) > per(REF, REF) && area(v.d, v.r) > area(REF, REF); },
      example: { d: 8, r: 1 },
      draw: function (v) { return scene(v.d, v.r); },
      alt: function (v) {
        return B('Vườn A ' + v.d + ' m × ' + v.r + ' m có ' + area(v.d, v.r) + ' ô vuông; vườn B 4 m × 4 m có 16 ô vuông.',
          'Garden A, ' + v.d + ' m by ' + v.r + ' m, has ' + area(v.d, v.r) + ' squares; garden B, 4 m by 4 m, has 16 squares.');
      },
      readout: function (v) {
        var P = per(v.d, v.r), S = area(v.d, v.r), cp = cmp(P, 16), cs = cmp(S, 16);
        return [
          B('Vườn A: chu vi (' + v.d + ' + ' + v.r + ') × 2 = ' + P + ' m, diện tích ' + v.d + ' × ' + v.r + ' = ' + S + ' m².',
            'Garden A: perimeter (' + v.d + ' + ' + v.r + ') × 2 = ' + P + ' m, area ' + v.d + ' × ' + v.r + ' = ' + S + ' m².'),
          B('So với vườn B: chu vi ' + cp.vi + ', diện tích ' + cs.vi + '.', 'Compared with garden B: perimeter ' + cp.en + ', area ' + cs.en + '.')
        ];
      }
    },
    explain: {
      title: B('Chu vi lớn hơn chưa chắc diện tích lớn hơn', 'A larger perimeter does not always mean a larger area'),
      lines: [
        B('Vườn A 8 m × 1 m: chu vi (8 + 1) × 2 = 18 m, diện tích 8 × 1 = 8 m².', 'Garden A, 8 m × 1 m: perimeter (8 + 1) × 2 = 18 m, area 8 × 1 = 8 m².'),
        B('Vườn B 4 m × 4 m: chu vi 16 m, diện tích 16 m².', 'Garden B, 4 m × 4 m: perimeter 16 m, area 16 m².'),
        B('Viền rào của A dài hơn mà bên trong lại ít ô hơn. Vậy câu của Gấu Mập sai.', 'A has the longer fence but fewer squares inside. So Big Bear is wrong.'),
        B('Vườn 8 m × 2 m cũng là phản ví dụ: chu vi 20 m dài hơn mà diện tích 16 m² chỉ bằng vườn B, không lớn hơn.',
          'Garden 8 m × 2 m is a counterexample too: its 20 m perimeter is longer, but its 16 m² area is only equal to B, not larger.')
      ],
      limit: B('Có lúc chu vi lớn hơn thì diện tích cũng lớn hơn (5 m × 4 m), có lúc bằng (8 m × 2 m), có lúc nhỏ hơn (8 m × 1 m). Muốn so diện tích, con tính dài × rộng hoặc đếm ô.',
        'Sometimes a larger perimeter comes with a larger area (5 m × 4 m), sometimes the same (8 m × 2 m), sometimes a smaller one (8 m × 1 m). To compare areas, work out length × width or count squares.')
    },
    transfer: [
      {
        id: 'xp-tc-pa-explain',
        question: B('Con giải thích lại cho Gấu Mập thế nào là đúng?', 'Which explanation should you give Big Bear?'),
        options: [
          { text: B('Vườn dài và hẹp có viền rào dài hơn, nhưng bên trong chứa ít ô vuông hơn vườn gần vuông.',
            'A long, thin garden has a longer fence but holds fewer squares than an almost square one.') },
          { text: B('Chu vi và diện tích lúc nào cũng đi ngược nhau: viền rào càng dài thì bên trong càng ít ô vuông.',
            'Perimeter and area always go opposite ways: the longer the fence, the fewer the squares inside.'),
            hint: B('Thử vườn A 5 m × 4 m trên mô hình: so với vườn B, chu vi và diện tích cùng tăng hay đi ngược nhau?',
              'Try garden A at 5 m × 4 m on the model: compared with B, do perimeter and area both grow, or go opposite ways?') },
          { text: B('Chu vi chỉ tính hai cạnh, còn diện tích tính cả bốn cạnh.', 'The perimeter counts only two sides, the area counts all four.'),
            hint: B('Nhìn lại hàng rào quanh vườn B: 4 + 4 + 4 + 4. Chu vi tính mấy cạnh? Diện tích thì đếm gì ở bên trong?',
              'Look at the fence around garden B: 4 + 4 + 4 + 4. How many sides does the perimeter use? What does the area count inside?') }
        ],
        correct: 0,
        proof: B('Vườn 8 m × 1 m có chu vi 18 m mà chỉ có 8 ô; vườn 4 m × 4 m chu vi 16 m mà có 16 ô.',
          'The 8 m × 1 m garden has an 18 m fence but only 8 squares; the 4 m × 4 m garden has a 16 m fence and 16 squares.')
      },
      {
        id: 'xp-tc-pa-squares',
        question: B('Nếu cả hai vườn đều là hình vuông, câu của Gấu Mập có đúng không?', 'If both gardens are squares, is Big Bear right?'),
        options: [
          { text: B('Đúng: hình vuông có chu vi lớn hơn thì cạnh dài hơn, nên có nhiều ô hơn', 'Right: a square with a larger perimeter has longer sides, so it holds more squares') },
          { text: B('Sai, vì vườn 8 m × 1 m đã là phản ví dụ', 'Wrong, because the 8 m × 1 m garden is already a counterexample'),
            hint: B('Vườn 8 m × 1 m có bốn cạnh bằng nhau không? Câu hỏi này chỉ nói về hình vuông.', 'Does the 8 m × 1 m garden have four equal sides? This question is only about squares.') },
          { text: B('Không biết được, phải đếm ô của từng vườn mới nói được', 'You cannot tell: you must count the squares in each garden'),
            hint: B('Thử hình vuông cạnh 4 m và cạnh 5 m: chu vi 16 m và 20 m. Cạnh dài hơn thì số ô thế nào?', 'Try squares with 4 m and 5 m sides: perimeters 16 m and 20 m. With the longer side, how many squares?') }
        ],
        correct: 0,
        proof: B('Hình vuông: cạnh = chu vi : 4. Cạnh 4 m có 16 ô, cạnh 5 m có 25 ô. Cạnh dài hơn thì nhiều ô hơn.',
          'Square: side = perimeter : 4. A 4 m side holds 16 squares, a 5 m side holds 25. The longer side holds more.')
      },
      {
        id: 'xp-tc-pa-beds',
        question: B('Bố rào hai luống rau. Luống 1 dài 7 m, rộng 2 m. Luống 2 dài 5 m, rộng 3 m. Luống nào có diện tích lớn hơn?',
          'Dad fences two vegetable beds. Bed 1 is 7 m by 2 m. Bed 2 is 5 m by 3 m. Which bed has the larger area?'),
        options: [
          { text: B('Luống 2, rộng 15 m²', 'Bed 2, 15 m²') },
          { text: B('Luống 1, vì chu vi 18 m dài hơn', 'Bed 1, because its 18 m perimeter is longer'),
            hint: B('Chu vi dài hơn chưa chắc diện tích lớn hơn. Hãy tính dài × rộng của từng luống.', 'A longer perimeter does not settle it. Work out length × width for each bed.') },
          { text: B('Luống 1, rộng 14 m²', 'Bed 1, 14 m²'),
            hint: B('7 × 2 = 14 m² là của luống 1. Con tính tiếp luống 2 rồi so hai số.', '7 × 2 = 14 m² is bed 1. Work out bed 2 too, then compare.') },
          { text: B('Bằng nhau, vì luống nào cũng có 4 cạnh', 'The same, because both have 4 sides'),
            hint: B('Hai luống đều có 4 cạnh, nhưng số ô vuông bên trong khác nhau. Tính dài × rộng nhé.', 'Both have 4 sides, but they hold different numbers of squares. Work out length × width.') }
        ],
        correct: 0,
        proof: B('Luống 1: 7 × 2 = 14 m², chu vi 18 m. Luống 2: 5 × 3 = 15 m², chu vi 16 m. Luống 2 rộng hơn dù viền ngắn hơn.',
          'Bed 1: 7 × 2 = 14 m², perimeter 18 m. Bed 2: 5 × 3 = 15 m², perimeter 16 m. Bed 2 is bigger though its fence is shorter.')
      }
    ],
    done: B('Con đã chỉ cho Gấu Mập: chu vi lớn hơn chưa chắc diện tích lớn hơn. Muốn so diện tích, tính dài × rộng.',
      'You showed Big Bear: a larger perimeter does not always mean a larger area. To compare areas, work out length × width.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);
