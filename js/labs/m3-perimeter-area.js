/* Phòng thử · Toán 3 · m3-perimeter-area · kỹ năng pa-area (Mau-HTG-2/GIAO-CLAUDE.md PR B, mục 1).
 * 16 m of fence. Width a whole number 1–4 m, length = 8 − width: 7, 12, 15, 16 m². Predict between 6 × 2 and 5 × 3.
 * Every picture is drawn to scale from the numbers (one square = 1 m × 1 m, the same size in every picture); sizes sit outside the shapes.
 * New questions: tiling 4 × 4 and 5 × 3 with the same square tiles, no gaps, no cuts; then why more rows is not more tiles.
 * Question ids xp-pa-* are new and appear in no lesson (tests/labs.test.js checks).
 * Nguồn tham khảo: ý "cùng chu vi, khác diện tích" theo SGK Toán 3 Kết nối tri thức (bài Diện tích hình chữ nhật); số, lời và hình tự viết.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', SOIL = '#d9eecb', LINE = '#28684c', FENCE = '#9a5b2b';

  /** A garden `len` × `wid` metres at `cell` px per metre, top-left (x, y); sizes outside: length above, width on the left. */
  function garden(x, y, len, wid, cell, opts) {
    opts = opts || {};
    var s = '';
    for (var r = 0; r < wid; r++) for (var c = 0; c < len; c++) {
      s += '<rect x="' + (x + c * cell) + '" y="' + (y + r * cell) + '" width="' + cell + '" height="' + cell + '" fill="' + (opts.fill || SOIL) + '" stroke="' + LINE + '" stroke-width="1.5"/>';
    }
    s += '<rect x="' + x + '" y="' + y + '" width="' + len * cell + '" height="' + wid * cell + '" fill="none" stroke="' + FENCE + '" stroke-width="4"/>';
    s += T(x + len * cell / 2, y - 10, len + ' m', len + ' m', { size: opts.size || 22, weight: 700, fill: INK });
    s += T(x - 8, y + wid * cell / 2 + 8, wid + ' m', wid + ' m', { size: opts.size || 22, weight: 700, fill: INK, anchor: 'end' });
    return s;
  }
  function tiles(x, y, rows, per, cell) {
    var s = '';
    for (var r = 0; r < rows; r++) for (var c = 0; c < per; c++) {
      s += '<rect x="' + (x + c * cell) + '" y="' + (y + r * cell) + '" width="' + cell + '" height="' + cell + '" fill="#f3e3c3" stroke="#8a6a3a" stroke-width="1.5"/>';
    }
    return s;
  }
  function svg(w, h, inner) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>'; }

  var CELL = 24;   // the two original gardens; the trial garden uses 40 px for 1 m (both say "1 ô = 1 m²")
  KL.labs.define({
    lesson: 'm3-perimeter-area', skill: 'pa-area', minutes: [1, 3, 2],
    hero: { tag: B('Khu vườn rau', 'The vegetable garden'), question: B('Cùng một hàng rào, vườn nào rộng hơn?', 'Same fence: which garden is bigger?'),
      lead: B('Con có 16 m hàng rào. Thử đổi hình khu vườn nhé!', 'You have 16 m of fence. Try changing the shape of the garden!') },
    base: {
      text: B('Vườn A dài 6 m, rộng 2 m. Vườn B dài 5 m, rộng 3 m. Cả hai đều dùng 16 m hàng rào. Mỗi ô vuông là 1 m².',
        'Garden A is 6 m by 2 m. Garden B is 5 m by 3 m. Both use 16 m of fence. Each square is 1 m².'),
      draw: function () {
        return svg(420, 175, garden(56, 48, 6, 2, CELL) + garden(270, 48, 5, 3, CELL) +
          T(128, 160, 'A', 'A', { size: 24, weight: 800, fill: INK }) + T(330, 160, 'B', 'B', { size: 24, weight: 800, fill: INK }));
      },
      alt: B('Vườn A: 2 hàng, mỗi hàng 6 ô vuông. Vườn B: 3 hàng, mỗi hàng 5 ô vuông. Ô ở hai vườn to bằng nhau.',
        'Garden A: 2 rows of 6 squares. Garden B: 3 rows of 5 squares. The squares are the same size in both.')
    },
    predict: {
      question: B('Vườn nào trồng được nhiều rau hơn?', 'Which garden has more room for vegetables?'),
      options: [B('Vườn A rộng hơn', 'Garden A is bigger'), B('Vườn B rộng hơn', 'Garden B is bigger'), B('Hai vườn rộng bằng nhau', 'They are the same')],
      answer: 1
    },
    model: {
      title: B('Đổi chiều rộng khu vườn', 'Change the width of the garden'),
      keep: B('Giữ nguyên 16 m hàng rào: chiều dài = 8 − chiều rộng.', 'Keep the 16 m of fence: length = 8 − width.'),
      controls: [{ id: 'w', kind: 'range', label: B('Chiều rộng (m)', 'Width (m)'), values: [1, 2, 3, 4], start: 2,
        text: function (w) { return B(w + ' m', w + ' m'); },
        spec: { change: B('chiều rộng', 'the width'), unit: B('mét', 'metres'), range: B('số nguyên từ 1 đến 4', 'whole numbers 1 to 4'),
          keep: B('hàng rào 16 m', '16 m of fence'), rule: B('dài = 8 − rộng, diện tích = dài × rộng', 'length = 8 − width, area = length × width') } }],
      draw: function (v) {
        var w = v.w, len = 8 - w, cell = 40;
        return svg(400, 50 + 4 * cell + 10, garden(64, 46, len, w, cell, { fill: '#cfe9bd' }));
      },
      alt: function (v) {
        var w = v.w, len = 8 - w;
        return B('Vườn thử dài ' + len + ' m, rộng ' + w + ' m: ' + w + ' hàng, mỗi hàng ' + len + ' ô vuông 1 m².',
          'Trial garden ' + len + ' m by ' + w + ' m: ' + w + ' rows of ' + len + ' squares of 1 m².');
      },
      readout: function (v) {
        var w = v.w, len = 8 - w;
        return [B('Dài ' + len + ' m, rộng ' + w + ' m', len + ' m long, ' + w + ' m wide'),
          B('Hàng rào: (' + len + ' + ' + w + ') × 2 = 16 m', 'Fence: (' + len + ' + ' + w + ') × 2 = 16 m'),
          B('Diện tích: ' + len + ' × ' + w + ' = ' + len * w + ' m²', 'Area: ' + len + ' × ' + w + ' = ' + len * w + ' m²')];
      }
    },
    explain: {
      title: B('Cùng hàng rào, khác diện tích', 'Same fence, different area'),
      lines: [
        B('Vườn A: 6 × 2 = 12 m². Vườn B: 5 × 3 = 15 m². Vườn B rộng hơn.', 'Garden A: 6 × 2 = 12 m². Garden B: 5 × 3 = 15 m². Garden B is bigger.'),
        B('Hàng rào đo vòng quanh vườn. Diện tích đếm số ô 1 m² bên trong.', 'The fence goes around the garden. The area counts the 1 m² squares inside.'),
        B('Với 16 m hàng rào, vườn có thể rộng 7, 12, 15 hoặc 16 m².', 'With 16 m of fence, the garden can be 7, 12, 15 or 16 m².')
      ]
    },
    transfer: [
      { id: 'xp-pa-tiles',
        question: B('Hai sân lát kín bằng cùng một loại gạch vuông, không có khe, không cắt gạch. Sân A có 4 hàng, mỗi hàng 4 viên. Sân B có 5 hàng, mỗi hàng 3 viên. Sân nào nhiều gạch hơn?',
          'Two yards are fully covered with the same square tiles: no gaps, no cut tiles. Yard A has 4 rows of 4 tiles. Yard B has 5 rows of 3 tiles. Which has more tiles?'),
        draw: function () {
          return svg(400, 225, tiles(60, 30, 4, 4, 34) + tiles(260, 13, 5, 3, 34) +
            T(128, 216, 'A', 'A', { size: 24, weight: 800, fill: INK }) + T(311, 216, 'B', 'B', { size: 24, weight: 800, fill: INK }));
        },
        alt: B('Sân A: 4 hàng, mỗi hàng 4 viên gạch. Sân B: 5 hàng, mỗi hàng 3 viên. Gạch to bằng nhau.', 'Yard A: 4 rows of 4 tiles. Yard B: 5 rows of 3 tiles. The tiles are the same size.'),
        options: [
          { text: B('Sân A', 'Yard A') },
          { text: B('Sân B', 'Yard B'), hint: B('Sân B nhiều hàng hơn. Thử nhân số hàng với số viên mỗi hàng ở từng sân nhé.', 'Yard B has more rows. Multiply the rows by the tiles in each row for each yard.') },
          { text: B('Hai sân bằng nhau', 'The same'), hint: B('Tính số viên mỗi sân: số hàng × số viên mỗi hàng. Hai số có bằng nhau không?', 'Work out each yard: rows × tiles per row. Are the two numbers equal?') }
        ], correct: 0,
        proof: B('Sân A: 4 × 4 = 16 viên. Sân B: 5 × 3 = 15 viên.', 'Yard A: 4 × 4 = 16 tiles. Yard B: 5 × 3 = 15 tiles.') },
      { id: 'xp-pa-why',
        question: B('Sân B nhiều hàng hơn mà lại ít gạch hơn. Vì sao?', 'Yard B has more rows but fewer tiles. Why?'),
        options: [
          { text: B('Mỗi hàng của sân B ít viên hơn: 3 viên so với 4 viên', 'Each row of yard B has fewer tiles: 3, not 4') },
          { text: B('Gạch ở sân B to hơn: 1 viên phủ 2 ô', 'The tiles in yard B are bigger: 1 tile covers 2 squares'), hint: B('Đề nói hai sân dùng cùng một loại gạch.', 'Both yards use the same tiles.') },
          { text: B('Sân B chừa trống 1 hàng, không lát', 'Yard B leaves 1 row bare'), hint: B('Đề nói lát kín, không có khe.', 'They are fully covered, with no gaps.') }
        ], correct: 0,
        proof: B('Số viên = số hàng × số viên mỗi hàng. Nhiều hàng hơn mà mỗi hàng ít viên hơn thì chưa chắc nhiều viên hơn.',
          'Tiles = rows × tiles per row. More rows with fewer tiles in each row is not always more tiles.') }
    ],
    done: B('Nhiều hàng hơn chưa chắc nhiều viên hơn: phải nhân số hàng với số viên mỗi hàng.', 'More rows is not always more tiles: multiply the rows by the tiles in each row.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);
