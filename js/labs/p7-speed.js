/* Phòng thử · KHTN 7 (Bài 10) · p7-speed · kỹ năng p7-speed-graph (Lô PT-2).
 * Distance-time graph (t: 0..2 h, s: 0..36 km) on a shared fixed scale:
 * x(t) = 60 + t * 130 (width 260 px), y(s) = 224 - s * 4 (height 144 px).
 * An stays fixed at 12 km/h (0..2 h -> 24 km).
 * Binh has v in {6, 12, 18} km/h and optional 30-min rest from t = 0.5 h to t = 1 h.
 * Question ids xp-sg-* are new and appear in no lesson.
 * Nguồn tham khảo: SGK KHTN 7 Kết nối tri thức, Bài 10 Đồ thị quãng đường - thời gian (trang 53); lời, số và hình tự viết.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', MUTED = '#475569';
  var AN_C = '#2563eb', BINH_C = '#c2410c', GRID_C = '#e2e8f0', AXIS_C = '#334155';
  var X0 = 60, Y0 = 224, SX = 130, SY = 4; // t=0..2 -> x=60..320; s=0..36 -> y=224..80

  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }
  function fmt(x) { return String(Math.round(x * 100) / 100); }
  function px(t) { return X0 + t * SX; }
  function py(s) { return Y0 - s * SY; }
  function ptsStr(arr) {
    return arr.map(function (p) { return fmt(px(p[0])) + ',' + fmt(py(p[1])); }).join(' ');
  }

  function binhPoints(v, restMin) {
    if (!restMin) return [[0, 0], [2, 2 * v]];
    var sHalf = 0.5 * v;
    return [[0, 0], [0.5, sHalf], [1, sHalf], [2, 1.5 * v]];
  }

  function drawAxes() {
    var s = '';
    // Grid lines
    var tTicks = [0, 0.5, 1, 1.5, 2];
    for (var i = 0; i < tTicks.length; i++) {
      var tx = px(tTicks[i]);
      s += '<line x1="' + fmt(tx) + '" y1="80" x2="' + fmt(tx) + '" y2="' + Y0 + '" stroke="' + GRID_C + '" stroke-width="1"/>';
    }
    var sTicks = [0, 12, 24, 36];
    for (var j = 0; j < sTicks.length; j++) {
      var sy = py(sTicks[j]);
      s += '<line x1="' + X0 + '" y1="' + fmt(sy) + '" x2="320" y2="' + fmt(sy) + '" stroke="' + GRID_C + '" stroke-width="1"/>';
      s += T(X0 - 8, sy + 6, String(sTicks[j]), String(sTicks[j]), { size: 18, weight: 700, fill: MUTED, anchor: 'end' });
    }
    // Axes
    s += '<line x1="' + X0 + '" y1="' + Y0 + '" x2="328" y2="' + Y0 + '" stroke="' + AXIS_C + '" stroke-width="2.2"/>';
    s += '<line x1="' + X0 + '" y1="74" x2="' + X0 + '" y2="' + Y0 + '" stroke="' + AXIS_C + '" stroke-width="2.2"/>';
    // Axis labels & main t tick labels
    s += T(14, 68, 's (km)', 's (km)', { size: 18, weight: 700, fill: INK, anchor: 'start' });
    s += T(px(0), 248, '0', '0', { size: 18, weight: 700, fill: MUTED, anchor: 'middle' });
    s += T(px(1), 248, '1', '1', { size: 18, weight: 700, fill: MUTED, anchor: 'middle' });
    s += T(px(2), 248, '2', '2', { size: 18, weight: 700, fill: MUTED, anchor: 'middle' });
    s += T(340, 248, 't (h)', 't (h)', { size: 18, weight: 700, fill: INK, anchor: 'start' });
    return s;
  }

  function drawModel(v, restMin) {
    var anPts = [[0, 0], [2, 24]];
    var bPts = binhPoints(v, restMin);
    var endAn = 24;
    var endB = bPts[bPts.length - 1][1];

    var headVi = 'An: 12 km/h · Bình: ' + v + ' km/h' + (restMin ? ' (nghỉ 30 phút)' : '');
    var headEn = 'An: 12 km/h · Binh: ' + v + ' km/h' + (restMin ? ' (30 min rest)' : '');
    var s = T(200, 24, headVi, headEn, { size: 18, weight: 700, fill: INK, anchor: 'middle' });
    s += drawAxes();

    // An polyline
    s += '<polyline data-graph="an" points="' + ptsStr(anPts) + '" fill="none" stroke="' + AN_C + '" stroke-width="3.5" stroke-linecap="round"/>';
    s += '<circle cx="' + fmt(px(2)) + '" cy="' + fmt(py(endAn)) + '" r="4.5" fill="' + AN_C + '"/>';

    // Binh polyline
    s += '<polyline data-graph="binh" points="' + ptsStr(bPts) + '" fill="none" stroke="' + BINH_C + '" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>';
    for (var i = 1; i < bPts.length; i++) {
      s += '<circle cx="' + fmt(px(bPts[i][0])) + '" cy="' + fmt(py(bPts[i][1])) + '" r="4.5" fill="' + BINH_C + '"/>';
    }

    // Endpoint labels in right margin (x = 328..396), never overlapping lines or each other
    var yAn = py(endAn) + 6;
    var yB = py(endB) + 6;
    if (endAn === endB) {
      s += T(328, yAn, 'An, Bình', 'An, Binh', { size: 18, weight: 700, fill: INK, anchor: 'start' });
    } else {
      if (Math.abs(yB - yAn) < 42) {
        var mid = (yAn + yB) / 2;
        if (yB < yAn) { yB = mid - 22; yAn = mid + 22; } else { yAn = mid - 22; yB = mid + 22; }
      }
      s += T(328, yAn, 'An', 'An', { size: 18, weight: 700, fill: AN_C, anchor: 'start' });
      s += T(328, yB, 'Bình', 'Binh', { size: 18, weight: 700, fill: BINH_C, anchor: 'start' });
    }
    return svg(400, 268, s);
  }

  KL.labs.define({
    lesson: 'p7-speed',
    skill: 'p7-speed-graph',
    minutes: [1, 3, 2],
    use: B('Đổi tốc độ và thêm đoạn nghỉ trên đồ thị quãng đường – thời gian để thấy độ dốc là tốc độ, còn đoạn nằm ngang là đứng yên.',
      'Adjust speed and add a rest stop on a distance-time graph to see that slope is speed and a flat segment means standing still.'),
    hero: {
      tag: B('Đồ thị quãng đường – thời gian', 'Distance-time graph'),
      question: B('Trên đồ thị quãng đường – thời gian, đường dốc hơn nghĩa là đi lên dốc hay đi nhanh hơn?',
        'On a distance-time graph, does a steeper line mean going uphill or moving faster?'),
      lead: B('Con thử đổi tốc độ của Bình và bật đoạn nghỉ 30 phút để so trực tiếp với đường của An nhé!',
        'Try changing Binh\'s speed and adding a 30-minute rest to compare directly with An\'s line!')
    },
    base: {
      text: B('Đồ thị của An đi đều với tốc độ 12 km/h trong 2 giờ: một đoạn thẳng nghiêng từ gốc (0 giờ; 0 km) tới điểm (2 giờ; 24 km).',
        'An\'s graph at a steady 12 km/h for 2 hours is a straight line from (0 h, 0 km) to (2 h, 24 km).'),
      draw: function () {
        var s = T(200, 24, 'Đồ thị của An: 12 km/h trong 2 giờ', 'An\'s graph: 12 km/h for 2 hours', { size: 18, weight: 700, fill: AN_C, anchor: 'middle' });
        s += drawAxes();
        s += '<polyline data-graph="base-an" points="' + ptsStr([[0, 0], [2, 24]]) + '" fill="none" stroke="' + AN_C + '" stroke-width="3.5" stroke-linecap="round"/>';
        s += '<circle cx="' + fmt(px(2)) + '" cy="' + fmt(py(24)) + '" r="4.5" fill="' + AN_C + '"/>';
        s += T(328, py(24) + 6, 'An', 'An', { size: 18, weight: 700, fill: AN_C, anchor: 'start' });
        return svg(400, 268, s);
      },
      alt: B('Đồ thị quãng đường – thời gian của An là đoạn thẳng từ (0; 0) đến (2 giờ; 24 km).',
        'Distance-time graph of An as a straight line from (0, 0) to (2 h, 24 km).')
    },
    predict: {
      question: B('Trên cùng một hệ trục quãng đường – thời gian, đường của Bình dốc hơn đường của An có nghĩa là gì?',
        'On the same distance-time axes, what does a steeper line for Binh mean compared to An?'),
      options: [
        B('Đường dốc hơn là đi nhanh hơn', 'A steeper line means moving faster'),
        B('Đường dốc hơn là đang leo dốc', 'A steeper line means riding uphill'),
        B('Đường dốc hơn là đi được lâu hơn', 'A steeper line means traveling longer')
      ],
      answer: 0
    },
    model: {
      title: B('Đổi tốc độ và đoạn nghỉ của Bình so với An', 'Change Binh\'s speed and rest stop vs. An'),
      keep: B('Giữ nguyên đồ thị của An (12 km/h trong 2 giờ) và giữ chung tỉ lệ trục thời gian, quãng đường.',
        'Keep An\'s graph (12 km/h for 2 hours) and both axis scales fixed.'),
      controls: [
        {
          id: 'v', kind: 'choice',
          label: B('Tốc độ khi đi của Bình', 'Binh\'s moving speed'),
          values: [6, 12, 18], start: 18,
          text: function (v) { return B(v + ' km/h', v + ' km/h'); },
          spec: {
            change: B('tốc độ di chuyển của Bình', 'Binh\'s speed while moving'),
            unit: B('km/h', 'km/h'),
            range: B('6, 12 hoặc 18 km/h', '6, 12, or 18 km/h'),
            keep: B('đồ thị An (12 km/h) và tỉ lệ hai trục', 'An\'s graph (12 km/h) and both axis scales'),
            rule: B('tốc độ càng lớn thì đoạn đồ thị càng dốc; quãng đường = tốc độ × thời gian đi', 'higher speed gives a steeper slope; distance = speed × moving time')
          }
        },
        {
          id: 'rest', kind: 'choice',
          label: B('Nghỉ giữa đường (từ 0,5 h đến 1 h)', 'Midway rest (from 0.5 h to 1 h)'),
          values: [0, 30], start: 0,
          text: function (r) { return r === 0 ? B('Không nghỉ (0 phút)', 'No rest (0 min)') : B('Nghỉ 30 phút', 'Rest 30 min'); },
          spec: {
            change: B('thời gian Bình dừng nghỉ giữa đường', 'duration of Binh\'s rest stop'),
            unit: B('phút', 'minutes'),
            range: B('0 phút hoặc 30 phút (0,5 giờ)', '0 minutes or 30 minutes (0.5 h)'),
            keep: B('tổng thời gian theo dõi 2 giờ và tốc độ khi đi của Bình', 'total 2-hour window and Binh\'s moving speed'),
            rule: B('khi nghỉ, quãng đường không đổi nên đồ thị nằm ngang và tổng quãng đường giảm đi v × 0,5 km', 'during rest, distance stays constant (horizontal line) and total distance drops by v × 0.5 km')
          }
        }
      ],
      draw: function (v) { return drawModel(v.v, v.rest); },
      alt: function (v) {
        var distB = v.v * (2 - v.rest / 60);
        return B('Đồ thị s – t: An đi đều 12 km/h được 24 km; Bình đi ' + v.v + ' km/h' + (v.rest ? ' (nghỉ 30 phút)' : '') + ' được ' + distB + ' km sau 2 giờ.',
          'Distance-time graph: An travels 24 km at 12 km/h; Binh at ' + v.v + ' km/h' + (v.rest ? ' (30 min rest)' : '') + ' travels ' + distB + ' km in 2 h.');
      },
      readout: function (v) {
        var moveH = 2 - v.rest / 60;
        var distB = v.v * moveH;
        var slopeVi = v.v > 12 ? 'Đoạn đang đi của Bình dốc hơn An (đi nhanh hơn).' : (v.v < 12 ? 'Đoạn đang đi của Bình thoai thoải hơn An (đi chậm hơn).' : 'Đoạn đang đi của Bình song song với An (cùng tốc độ 12 km/h).');
        var slopeEn = v.v > 12 ? 'Binh\'s moving segment is steeper than An\'s (faster).' : (v.v < 12 ? 'Binh\'s moving segment is gentler than An\'s (slower).' : 'Binh\'s moving segment is parallel to An\'s (same 12 km/h speed).');
        return [
          B('Sau 2 giờ: An đi được 24 km · Bình đi được ' + distB + ' km' + (v.rest ? ' (đi 1,5 giờ, nghỉ 0,5 giờ).' : ' (đi đều 2 giờ).'),
            'After 2 h: An covers 24 km · Binh covers ' + distB + ' km' + (v.rest ? ' (1.5 h moving, 0.5 h rest).' : ' (2 h steady).')),
          B(slopeVi, slopeEn)
        ];
      }
    },
    explain: {
      title: B('Độ dốc là tốc độ, đoạn nằm ngang là đứng yên', 'Slope shows speed; a horizontal segment means standing still'),
      lines: [
        B('Đồ thị quãng đường – thời gian không vẽ hình con đường lên hay xuống dốc; nó biểu diễn quãng đường đi được theo thời gian.',
          'A distance-time graph is not a picture of a hill; it plots distance traveled against elapsed time.'),
        B('Trong cùng một khoảng thời gian, vật đi nhanh hơn tăng quãng đường nhiều hơn nên đoạn đồ thị dốc hơn.',
          'Over the same time interval, a faster object covers more distance, producing a steeper line.'),
        B('Khi vật đứng yên (như Bình nghỉ từ 0,5 giờ đến 1 giờ), thời gian vẫn trôi còn quãng đường giữ nguyên nên đồ thị là đoạn nằm ngang.',
          'When an object stops (like Binh resting from 0.5 h to 1 h), time passes while distance stays constant, making a flat horizontal line.')
      ],
      limit: B('Độ dốc của đồ thị s – t cho biết tốc độ trên đoạn đi đều khi hai đồ thị vẽ trên cùng tỉ lệ trục; đoạn nằm ngang là đứng yên, không phải đi đều.',
        'The slope of an s-t graph gives speed on steady-motion segments when axes share the same scale; a horizontal segment means zero speed, not steady motion.')
    },
    transfer: [
      {
        id: 'xp-sg-slope',
        question: B('Trên đồ thị quãng đường – thời gian, một đoạn thẳng nối từ điểm (1 giờ; 8 km) đến điểm (3 giờ; 28 km). Tốc độ của vật trên đoạn này là bao nhiêu?',
          'On a distance-time graph, a straight segment connects (1 h, 8 km) to (3 h, 28 km). What is the object\'s speed on this segment?'),
        options: [
          { text: B('10 km/h', '10 km/h') },
          { text: B('14 km/h (lấy 28 chia 2 mà quên trừ 8 km ban đầu)', '14 km/h (dividing 28 by 2 without subtracting 8 km)'),
            hint: B('Vật không đi cả 28 km trong đoạn này mà đi từ mốc 8 km tới mốc 28 km. Quãng đường đi thêm bằng bao nhiêu?',
              'The object did not travel all 28 km in this interval—it went from 8 km to 28 km. What is the distance change?') },
          { text: B('20 km/h', '20 km/h'),
            hint: B('20 km là quãng đường đi thêm trong 2 giờ (từ 1 giờ đến 3 giờ). Muốn tìm tốc độ mỗi giờ cần chia cho mấy?',
              '20 km is the distance covered over 2 hours (from 1 h to 3 h). Divide by the elapsed time to get speed.') },
          { text: B('9 km/h', '9 km/h'),
            hint: B('Tính độ tăng quãng đường (28 − 8) rồi chia cho khoảng thời gian (3 − 1).',
              'Compute the distance change (28 - 8) and divide by the time interval (3 - 1).') }
        ],
        correct: 0,
        proof: B('Quãng đường đi thêm là 28 − 8 = 20 km. Thời gian đi là 3 − 1 = 2 giờ. Tốc độ là 20 : 2 = 10 km/h.',
          'Distance covered is 28 - 8 = 20 km. Time elapsed is 3 - 1 = 2 h. Speed is 20 ÷ 2 = 10 km/h.')
      },
      {
        id: 'xp-sg-flat',
        question: B('Từ phút 20 đến phút 35 trên đồ thị quãng đường – thời gian, đồ thị của một người đi xe đạp là đoạn thẳng nằm ngang ở mức 4 km. Đoạn này cho biết điều gì?',
          'From minute 20 to minute 35 on a distance-time graph, a cyclist\'s graph is a horizontal segment at 4 km. What does this mean?'),
        options: [
          { text: B('Người đó đứng yên suốt 15 phút', 'The cyclist stands still for 15 minutes') },
          { text: B('Người đó đạp xe đều trên đường bằng phẳng với tốc độ 4 km/h', 'The cyclist rides steadily on flat ground at 4 km/h'),
            hint: B('Nếu vẫn đang đạp xe thì quãng đường s phải tăng dần theo thời gian. Ở đây s giữ nguyên ở mức 4 km suốt 15 phút!',
              'If the cyclist were still moving, distance s would increase over time. Here s stays fixed at 4 km for 15 minutes!') },
          { text: B('Người đó đi thêm được 4 km trong 15 phút', 'The cyclist travels 4 more km in 15 minutes'),
            hint: B('Ở phút 20 quãng đường là 4 km, đến phút 35 quãng đường vẫn là 4 km. Quãng đường tăng thêm bao nhiêu?',
              'At minute 20 distance is 4 km, and at minute 35 it is still 4 km. How much extra distance was covered?') },
          { text: B('Người đó đang quay xe trở lại điểm xuất phát', 'The cyclist is heading back to the start'),
            hint: B('Đoạn đồ thị không đi xuống mà giữ nguyên ở mức 4 km.',
              'The line does not drop; it stays constant at 4 km.') }
        ],
        correct: 0,
        proof: B('Từ phút 20 đến phút 35 (15 phút), quãng đường không đổi (4 − 4 = 0 km). Vậy tốc độ bằng 0, người đó đang đứng yên.',
          'From 20 to 35 min (15 min), distance does not change (4 - 4 = 0 km). Speed is 0, so the cyclist is standing still.')
      },
      {
        id: 'xp-sg-meet',
        question: B('Hai bạn Hoa và Dũng đi cùng hướng từ cùng một điểm xuất phát. Trên đồ thị quãng đường – thời gian, đường của hai bạn cắt nhau tại điểm (2 giờ; 16 km). Giao điểm này cho biết điều gì?',
          'Hoa and Dung travel in the same direction from the same starting point. Their distance-time graphs cross at (2 h, 16 km). What does this intersection mean?'),
        options: [
          { text: B('Hai bạn gặp nhau lúc 2 giờ, cách chỗ xuất phát 16 km', 'They meet at 2 hours, 16 km from the start') },
          { text: B('Hai bạn đang đi với tốc độ bằng nhau tại thời điểm 2 giờ', 'They are moving at the exact same speed at 2 hours'),
            hint: B('Tốc độ thể hiện qua độ dốc của hai đường. Hai đường cắt nhau có độ dốc khác nhau, nhưng tại giao điểm chúng có chung giá trị nào?',
              'Speed is shown by slope. Crossing lines have different slopes, so what quantity do they share at the intersection?') },
          { text: B('Hai bạn cùng dừng lại nghỉ ở mốc 16 km', 'Both stop to rest at the 16 km mark'),
            hint: B('Dừng nghỉ được biểu diễn bằng đoạn nằm ngang, không phải điểm cắt nhau của hai đường nghiêng.',
              'Stopping is shown by a horizontal segment, not where two sloped lines intersect.') },
          { text: B('Hoa và Dũng đã đi tổng cộng 16 km cộng 16 km là 32 km', 'Together they traveled 32 km before crossing'),
            hint: B('Tọa độ (2 giờ; 16 km) chỉ vị trí của mỗi bạn tại thời điểm 2 giờ: cả hai đều ở đúng mốc 16 km.',
              'The point (2 h, 16 km) gives each person\'s position at 2 hours: both are at the 16 km mark.') }
        ],
        correct: 0,
        proof: B('Tại giao điểm (2 giờ; 16 km), cả Hoa và Dũng ở cùng một thời điểm 2 giờ và cùng cách điểm xuất phát 16 km trên cùng hướng đi. Vậy hai bạn gặp nhau tại đó.',
          'At (2 h, 16 km), both Hoa and Dung are at the same distance (16 km) in the same direction at the same time (2 h), so they meet there.')
      }
    ],
    done: B('Trên đồ thị quãng đường – thời gian: đường càng dốc tốc độ càng lớn, đoạn nằm ngang là đứng yên, còn giao điểm hai đường (hai vật cùng xuất phát một chỗ, đi cùng hướng) là lúc hai vật gặp nhau.',
      'On a distance-time graph: steeper slope means faster speed, a flat line means standing still, and where two lines cross (same start, same direction) the travelers meet.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);
