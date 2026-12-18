/* Phòng thử · Toán 3 · m3-midpoint · kỹ năng mp-mid (Lô PT-4).
 * Ruler 0..16 cm (1 cm ticks); segment AB starting at start (0, 2, 3, 6) with length len (4, 6, 8, 10), B = start + len <= 16.
 * Midpoint M = start + len / 2; AM and MB drawn in two colors with exact geometry (|AM - MB| < 0.5 px).
 * Question ids xp-mp-* are new and appear in no lesson.
 * Nguồn tham khảo: SGK Toán 3 Kết nối tri thức (Trung điểm của đoạn thẳng); lời, số và hình tự viết.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', MUTED = '#475569', AM_C = '#0f766e', MB_C = '#c2410c', RULER_BG = '#fef9c3', RULER_ST = '#b45309';

  var X0 = 24, PX_PER_CM = 22; // 0..16 cm -> x = 24..376 (width 352)
  function rx(cm) { return X0 + cm * PX_PER_CM; }
  function fmt(x) { return String(Math.round(x * 100) / 100); }
  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }

  function drawRuler(yTop) {
    var s = '<rect x="' + (X0 - 8) + '" y="' + yTop + '" width="' + (16 * PX_PER_CM + 16) + '" height="48" rx="6" fill="' + RULER_BG + '" stroke="' + RULER_ST + '" stroke-width="2"/>';
    for (var cm = 0; cm <= 16; cm++) {
      var x = rx(cm);
      var major = cm % 2 === 0;
      var tickH = major ? 16 : 9;
      s += '<line data-tick="' + cm + '" x1="' + fmt(x) + '" y1="' + yTop + '" x2="' + fmt(x) + '" y2="' + (yTop + tickH) +
        '" stroke="' + INK + '" stroke-width="' + (major ? 2.2 : 1.4) + '"/>';
      if (major) {
        s += T(x, yTop + 39, String(cm), String(cm), { size: 22, weight: 700, fill: INK, anchor: 'middle' });
      }
    }
    return s;
  }

  function drawSegment(aCm, bCm, showMid, lblA, lblB) {
    var ySeg = 94;
    var yRuler = 122;
    var ax = rx(aCm), bx = rx(bCm);
    var s = drawRuler(yRuler);

    // Dashed guides from endpoints to ruler top (never cover ticks below yRuler)
    s += '<line x1="' + fmt(ax) + '" y1="' + (ySeg + 7) + '" x2="' + fmt(ax) + '" y2="' + (yRuler - 2) + '" stroke="' + MUTED + '" stroke-width="1.8" stroke-dasharray="4 3"/>';
    s += '<line x1="' + fmt(bx) + '" y1="' + (ySeg + 7) + '" x2="' + fmt(bx) + '" y2="' + (yRuler - 2) + '" stroke="' + MUTED + '" stroke-width="1.8" stroke-dasharray="4 3"/>';

    if (showMid) {
      var mCm = (aCm + bCm) / 2;
      var mx = rx(mCm);
      s += '<line x1="' + fmt(mx) + '" y1="' + (ySeg + 7) + '" x2="' + fmt(mx) + '" y2="' + (yRuler - 2) + '" stroke="' + INK + '" stroke-width="2" stroke-dasharray="4 3"/>';
      s += '<line data-seg="am" x1="' + fmt(ax) + '" y1="' + ySeg + '" x2="' + fmt(mx) + '" y2="' + ySeg + '" stroke="' + AM_C + '" stroke-width="7" stroke-linecap="round"/>';
      s += '<line data-seg="mb" x1="' + fmt(mx) + '" y1="' + ySeg + '" x2="' + fmt(bx) + '" y2="' + ySeg + '" stroke="' + MB_C + '" stroke-width="7" stroke-linecap="round"/>';
      s += '<circle data-pt="M" cx="' + fmt(mx) + '" cy="' + ySeg + '" r="6.5" fill="#ffffff" stroke="' + INK + '" stroke-width="3"/>';
      s += T(mx, ySeg - 16, 'M', 'M', { size: 22, weight: 700, fill: INK, anchor: 'middle' });
    } else {
      s += '<line data-seg="ab" x1="' + fmt(ax) + '" y1="' + ySeg + '" x2="' + fmt(bx) + '" y2="' + ySeg + '" stroke="' + AM_C + '" stroke-width="7" stroke-linecap="round"/>';
    }

    s += '<circle data-pt="' + lblA + '" cx="' + fmt(ax) + '" cy="' + ySeg + '" r="6" fill="' + AM_C + '"/>';
    s += '<circle data-pt="' + lblB + '" cx="' + fmt(bx) + '" cy="' + ySeg + '" r="6" fill="' + (showMid ? MB_C : AM_C) + '"/>';
    s += T(ax, ySeg - 16, lblA, lblA, { size: 22, weight: 700, fill: AM_C, anchor: 'middle' });
    s += T(bx, ySeg - 16, lblB, lblB, { size: 22, weight: 700, fill: showMid ? MB_C : AM_C, anchor: 'middle' });
    return s;
  }

  KL.labs.define({
    lesson: 'm3-midpoint',
    skill: 'mp-mid',
    minutes: [1, 3, 2],
    use: B('Dịch đầu đoạn thẳng AB khỏi vạch 0 trên thước 0–16 cm để thấy trung điểm M luôn nằm đúng giữa A và B chứ không phải ở vạch bằng nửa độ dài AB.',
      'Slide segment AB away from 0 on a 0-16 cm ruler to see that midpoint M sits halfway between A and B, not at half the length.'),
    hero: {
      tag: B('Trung điểm trên thước', 'Midpoint on a ruler'),
      question: B('A ở vạch 3, B ở vạch 11. Trung điểm của AB ở vạch nào?',
        'A is at 3 cm and B is at 11 cm. Which mark is the midpoint of AB?'),
      lead: B('Con thử dời vạch bắt đầu A và đổi độ dài AB trên thước rồi kiểm tra AM có bằng MB không nhé!',
        'Try moving start mark A and changing length AB on the ruler, then check whether AM equals MB!')
    },
    base: {
      text: B('Trên thước xăng-ti-mét, đầu A đặt ở vạch 3 và đầu B đặt ở vạch 11 (đoạn AB dài 8 cm).',
        'On a centimeter ruler, A sits at 3 cm and B sits at 11 cm (segment AB is 8 cm long).'),
      draw: function () {
        var s = T(200, 28, 'A ở vạch 3 · B ở vạch 11', 'A at 3 cm · B at 11 cm', { size: 22, weight: 700, fill: INK, anchor: 'middle' });
        s += drawSegment(3, 11, false, 'A', 'B');
        s += T(200, 206, 'Đơn vị: cm · M ở vạch nào?', 'Unit: cm · Where is M?', { size: 22, weight: 700, fill: MUTED, anchor: 'middle' });
        return svg(400, 246, s);
      },
      alt: B('Thước kẻ từ 0 đến 16 cm với đoạn thẳng AB từ vạch 3 đến vạch 11, chưa đánh dấu trung điểm.',
        'A 0-16 cm ruler showing segment AB from mark 3 to mark 11 without marking the midpoint.')
    },
    predict: {
      question: B('A ở vạch 3, B ở vạch 11. Trung điểm M của đoạn thẳng AB ở vạch nào?',
        'A is at mark 3 and B is at mark 11. Which mark is midpoint M of AB?'),
      options: [
        B('Vạch 7', 'Mark 7'),
        B('Vạch 4', 'Mark 4'),
        B('Vạch 8', 'Mark 8')
      ],
      answer: 0
    },
    model: {
      title: B('Dời vạch bắt đầu A và đổi độ dài AB', 'Move start mark A and change length AB'),
      keep: B('Giữ nguyên thước chia vạch 1 cm từ 0 đến 16 cm; M luôn nằm giữa A và B với AM = MB.',
        'Keep the 0-16 cm ruler with 1 cm ticks; M stays between A and B with AM = MB.'),
      controls: [
        {
          id: 'start', kind: 'choice',
          label: B('Vạch điểm A (cm)', 'Mark of point A (cm)'),
          values: [0, 2, 3, 6], start: 3,
          text: function (v) { return B('Vạch ' + v, 'Mark ' + v); },
          spec: {
            change: B('vị trí điểm đầu A trên thước', 'starting mark of A on the ruler'),
            unit: B('cm', 'cm'),
            range: B('vạch 0, 2, 3 hoặc 6 cm', '0, 2, 3, or 6 cm'),
            keep: B('độ dài đoạn AB đã chọn', 'chosen length of AB'),
            rule: B('khi A dịch thêm bao nhiêu cm, B và M cũng dịch theo đúng bấy nhiêu cm', 'shifting A shifts both B and M by the same amount')
          }
        },
        {
          id: 'len', kind: 'range',
          label: B('Độ dài AB (cm)', 'Length AB (cm)'),
          values: [4, 6, 8, 10], start: 8,
          text: function (v) { return B(v + ' cm', v + ' cm'); },
          spec: {
            change: B('độ dài đoạn thẳng AB', 'length of segment AB'),
            unit: B('cm', 'cm'),
            range: B('4, 6, 8 hoặc 10 cm', '4, 6, 8, or 10 cm'),
            keep: B('vạch bắt đầu của điểm A', 'starting mark of A'),
            rule: B('mỗi nửa AM và MB đều bằng một nửa độ dài AB', 'each half AM and MB equals half of AB')
          }
        }
      ],
      draw: function (v) {
        var bCm = v.start + v.len;
        var half = v.len / 2;
        var mCm = v.start + half;
        var s = T(200, 28, 'A: ' + v.start + ' · M: ' + mCm + ' · B: ' + bCm + ' (cm)',
          'A: ' + v.start + ' · M: ' + mCm + ' · B: ' + bCm + ' (cm)', { size: 22, weight: 700, fill: INK, anchor: 'middle' });
        s += drawSegment(v.start, bCm, true, 'A', 'B');
        s += T(200, 206, 'AM = ' + half + ' cm · MB = ' + half + ' cm',
          'AM = ' + half + ' cm · MB = ' + half + ' cm', { size: 22, weight: 700, fill: AM_C, anchor: 'middle' });
        return svg(400, 240, s);
      },
      alt: function (v) {
        var bCm = v.start + v.len;
        var half = v.len / 2;
        var mCm = v.start + half;
        return B('Thước 0–16 cm có A ở vạch ' + v.start + ', B ở vạch ' + bCm + ' và trung điểm M ở vạch ' + mCm + '; hai nửa AM và MB đều dài ' + half + ' cm.',
          'A 0-16 cm ruler with A at ' + v.start + ', B at ' + bCm + ', and midpoint M at ' + mCm + '; both halves AM and MB are ' + half + ' cm.');
      },
      readout: function (v) {
        var bCm = v.start + v.len;
        var half = v.len / 2;
        var mCm = v.start + half;
        return [
          B('Độ dài AB = ' + bCm + ' − ' + v.start + ' = ' + v.len + ' cm; mỗi nửa dài ' + v.len + ' : 2 = ' + half + ' cm.',
            'Length AB = ' + bCm + ' - ' + v.start + ' = ' + v.len + ' cm; each half is ' + v.len + ' ÷ 2 = ' + half + ' cm.'),
          B('Trung điểm M ở vạch ' + v.start + ' + ' + half + ' = ' + mCm + ' (kiểm tra: ' + mCm + ' − ' + v.start + ' = ' + bCm + ' − ' + mCm + ' = ' + half + ' cm).',
            'Midpoint M is at ' + v.start + ' + ' + half + ' = ' + mCm + ' (check: ' + mCm + ' - ' + v.start + ' = ' + bCm + ' - ' + mCm + ' = ' + half + ' cm).')
        ];
      }
    },
    explain: {
      title: B('Tìm trung điểm khi A không ở vạch 0', 'Finding the midpoint when A is not at 0'),
      lines: [
        B('Bước 1: Tìm độ dài đoạn thẳng AB bằng cách lấy vạch B trừ vạch A (11 − 3 = 8 cm).',
          'Step 1: Find the length AB by subtracting A from B (11 - 3 = 8 cm).'),
        B('Bước 2: Chia đôi độ dài AB để biết mỗi nửa dài bao nhiêu (8 : 2 = 4 cm).',
          'Step 2: Divide the length by 2 to get each half (8 ÷ 2 = 4 cm).'),
        B('Bước 3: Từ vạch A cộng thêm một nửa độ dài đó để ra vạch trung điểm M (3 + 4 = 7).',
          'Step 3: Add one half to mark A to get midpoint M (3 + 4 = 7).')
      ],
      limit: B('Muốn là trung điểm của AB, điểm M phải vừa nằm giữa A và B (ba điểm thẳng hàng) vừa cách đều hai đầu: AM = MB. Chỉ ở giữa thôi là chưa đủ.',
        'To be the midpoint of AB, M must lie between A and B on the same straight line and have AM = MB. Being somewhere in between is not enough.')
    },
    transfer: [
      {
        id: 'xp-mp-shift',
        question: B('Trên thước xăng-ti-mét, C ở vạch 4 và D ở vạch 14. Trung điểm I của đoạn thẳng CD ở vạch nào?',
          'On a centimeter ruler, C is at mark 4 and D is at mark 14. Which mark is midpoint I of segment CD?'),
        options: [
          { text: B('Vạch 9', 'Mark 9') },
          { text: B('Vạch 5', 'Mark 5'),
            hint: B('5 cm mới là độ dài mỗi nửa CI và ID. Vì C bắt đầu ở vạch 4, con cần cộng thêm 5 cm từ vạch 4.',
              '5 cm is the length of each half CI and ID. Since C starts at mark 4, add 5 cm starting from 4.') },
          { text: B('Vạch 10', 'Mark 10'),
            hint: B('14 − 4 = 10 cm là cả độ dài đoạn CD. Con cần chia đôi độ dài đó rồi cộng vào vạch của C.',
              '14 - 4 = 10 cm is the full length of CD. Halve it and add that to mark C.') },
          { text: B('Vạch 7', 'Mark 7'),
            hint: B('Lấy 14 : 2 = 7 chỉ đúng khi C ở vạch 0. Ở đây C ở vạch 4 nên từ 4 đến 7 chỉ dài 3 cm, không bằng từ 7 đến 14.',
              '14 ÷ 2 = 7 only works when C is at 0. Here 4 to 7 is 3 cm, which does not equal 7 to 14.') }
        ],
        correct: 0,
        proof: B('Độ dài CD = 14 − 4 = 10 cm; mỗi nửa dài 10 : 2 = 5 cm; trung điểm I ở vạch 4 + 5 = 9.',
          'Length CD = 14 - 4 = 10 cm; each half is 10 ÷ 2 = 5 cm; midpoint I is at 4 + 5 = 9.')
      },
      {
        id: 'xp-mp-end',
        question: B('Trên thước kẻ, P ở vạch 5 và M ở vạch 9 là trung điểm của đoạn thẳng PQ. Điểm Q ở vạch nào?',
          'On a ruler, P is at mark 5 and M at mark 9 is the midpoint of PQ. Which mark is point Q?'),
        options: [
          { text: B('Vạch 13', 'Mark 13') },
          { text: B('Vạch 4', 'Mark 4'),
            hint: B('9 − 5 = 4 cm là độ dài nửa đoạn PM. Vì M là trung điểm, từ M đi tiếp thêm 4 cm nữa mới tới Q.',
              '9 - 5 = 4 cm is the half-length PM. Go 4 cm past M to reach Q.') },
          { text: B('Vạch 14', 'Mark 14'),
            hint: B('Nếu Q ở vạch 14 thì MQ = 14 − 9 = 5 cm, khác PM = 4 cm. Hãy làm cho MQ đúng bằng PM.',
              'If Q were at 14, MQ = 14 - 9 = 5 cm, not equal to PM = 4 cm. Make MQ equal to PM.') },
          { text: B('Vạch 11', 'Mark 11'),
            hint: B('Từ 5 đến 9 là 4 cm, còn từ 9 đến 11 chỉ là 2 cm. Hai nửa chưa bằng nhau.',
              'From 5 to 9 is 4 cm, while 9 to 11 is only 2 cm. The two halves are not equal.') }
        ],
        correct: 0,
        proof: B('Độ dài PM = 9 − 5 = 4 cm. Vì M là trung điểm nên MQ = 4 cm, vậy Q ở vạch 9 + 4 = 13.',
          'PM = 9 - 5 = 4 cm. Since M is the midpoint, MQ = 4 cm, so Q is at 9 + 4 = 13.')
      },
      {
        id: 'xp-mp-ruler',
        question: B('Nhìn đoạn thẳng EF đặt trên thước kẻ. Trung điểm của đoạn thẳng EF ở vạch nào?',
          'Look at segment EF on the ruler. Which mark is the midpoint of segment EF?'),
        draw: function () {
          var s = T(200, 28, 'Đoạn thẳng EF trên thước', 'Segment EF on the ruler', { size: 22, weight: 700, fill: INK, anchor: 'middle' });
          s += drawSegment(6, 12, false, 'E', 'F');
          s += T(200, 206, 'E ở vạch 6 · F ở vạch 12', 'E at 6 cm · F at 12 cm', { size: 22, weight: 700, fill: MUTED, anchor: 'middle' });
          return svg(400, 246, s);
        },
        alt: B('Thước kẻ 0–16 cm có điểm E ở vạch 6 và điểm F ở vạch 12, chưa đánh dấu trung điểm.',
          'A 0-16 cm ruler with E at mark 6 and F at mark 12 without marking the midpoint.'),
        options: [
          { text: B('Vạch 9', 'Mark 9') },
          { text: B('Vạch 3', 'Mark 3'),
            hint: B('3 cm là độ dài mỗi nửa, không phải số vạch trên thước. Từ vạch E là 6, con cộng thêm 3 cm nữa.',
              '3 cm is the length of each half, not the mark on the ruler. Start from E at 6 and add 3 cm.') },
          { text: B('Vạch 6', 'Mark 6'),
            hint: B('Vạch 6 chính là đầu E, không thể nằm ở giữa E và F. Hãy lấy nửa độ dài EF cộng vào vạch 6.',
              'Mark 6 is endpoint E itself, not between E and F. Add half of EF to mark 6.') },
          { text: B('Vạch 8', 'Mark 8'),
            hint: B('Kiểm tra hai nửa: 8 − 6 = 2 cm, còn 12 − 8 = 4 cm. Hai nửa chưa bằng nhau.',
              'Check both halves: 8 - 6 = 2 cm, while 12 - 8 = 4 cm. They are not equal.') }
        ],
        correct: 0,
        proof: B('Độ dài EF = 12 − 6 = 6 cm; mỗi nửa dài 6 : 2 = 3 cm; trung điểm ở vạch 6 + 3 = 9.',
          'Length EF = 12 - 6 = 6 cm; each half is 6 ÷ 2 = 3 cm; the midpoint is at 6 + 3 = 9.')
      }
    ],
    done: B('Khi đoạn thẳng không bắt đầu ở vạch 0, lấy vạch đầu cộng với một nửa độ dài đoạn thẳng để tìm trung điểm.',
      'When a segment does not start at 0, add half its length to the starting mark to find the midpoint.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);
