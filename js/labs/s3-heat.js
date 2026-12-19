/* Phòng thử · TN&XH 3 · s3-heat · kỹ năng s3-ht-apply (Lô PT-4).
 * Ice cup vs hot cup, unwrapped vs wool scarf, time t = 0, 10, 20, 30 min in a 30 °C room (số giả sử).
 * Question ids xp-ht-* are new and appear in no lesson.
 * Nguồn tham khảo: SGK Tự nhiên và Xã hội 3 Kết nối tri thức (vật dẫn nhiệt, vật cách nhiệt); bảng số giả sử cho phòng 30 °C.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', MUTED = '#475569', ICE_BG = '#e0f2fe', ICE_FG = '#0284c7';
  var HOT_BG = '#ffedd5', HOT_FG = '#ea580c', WOOL = '#d97706', WOOL_ST = '#92400e';

  var HOT_TEMP = {
    none: { 0: 80, 10: 60, 20: 48, 30: 40 },
    wool: { 0: 80, 10: 72, 20: 65, 30: 59 }
  };
  var ICE_LEFT = {
    none: { 0: 6, 10: 4, 20: 2, 30: 0 },
    wool: { 0: 6, 10: 5, 20: 4, 30: 3 }
  };

  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }
  function fmt(x) { return String(Math.round(x * 100) / 100); }

  function cupTemp(cup, wrap, t) {
    if (cup === 'hot') return HOT_TEMP[wrap][t];
    return ICE_LEFT[wrap][t] === 0 ? 8 : 0;
  }

  function drawHeatArrows(cup, wrap) {
    var col = cup === 'hot' ? '#dc2626' : '#ea580c';
    var dir = cup === 'hot' ? 'out' : 'in';
    var ys = wrap === 'wool' ? [126] : [102, 134, 166];
    var sw = wrap === 'wool' ? 2.5 : 3.5;
    var s = '';
    for (var i = 0; i < ys.length; i++) {
      var y = ys[i];
      if (dir === 'in') {
        // Left arrow pointing right into cup
        s += '<line data-heat-dir="in" x1="28" y1="' + y + '" x2="72" y2="' + y + '" stroke="' + col + '" stroke-width="' + sw + '" stroke-linecap="round"/>';
        s += '<polygon points="72,' + (y - 6) + ' 82,' + y + ' 72,' + (y + 6) + '" fill="' + col + '"/>';
        // Right arrow pointing left into cup
        s += '<line data-heat-dir="in" x1="256" y1="' + y + '" x2="212" y2="' + y + '" stroke="' + col + '" stroke-width="' + sw + '" stroke-linecap="round"/>';
        s += '<polygon points="212,' + (y - 6) + ' 202,' + y + ' 212,' + (y + 6) + '" fill="' + col + '"/>';
      } else {
        // Left arrow pointing left out of cup
        s += '<line data-heat-dir="out" x1="80" y1="' + y + '" x2="36" y2="' + y + '" stroke="' + col + '" stroke-width="' + sw + '" stroke-linecap="round"/>';
        s += '<polygon points="36,' + (y - 6) + ' 26,' + y + ' 36,' + (y + 6) + '" fill="' + col + '"/>';
        // Right arrow pointing right out of cup
        s += '<line data-heat-dir="out" x1="204" y1="' + y + '" x2="248" y2="' + y + '" stroke="' + col + '" stroke-width="' + sw + '" stroke-linecap="round"/>';
        s += '<polygon points="248,' + (y - 6) + ' 258,' + y + ' 248,' + (y + 6) + '" fill="' + col + '"/>';
      }
    }
    return s;
  }

  function drawCupScene(cup, wrap, t, showOutcome) {
    var s = '';
    var cx = 142;
    var liquidCol = cup === 'hot' ? HOT_BG : ICE_BG;
    var rimCol = cup === 'hot' ? HOT_FG : ICE_FG;

    // Cup body
    s += '<rect x="92" y="76" width="100" height="128" rx="10" fill="#ffffff" stroke="' + INK + '" stroke-width="3"/>';
    // Water inside
    s += '<rect x="96" y="96" width="92" height="104" rx="6" fill="' + liquidCol + '" stroke="' + rimCol + '" stroke-width="1.5"/>';

    if (cup === 'ice') {
      var cubes = showOutcome ? ICE_LEFT[wrap][t] : 6;
      var pos = [
        [106, 102], [133, 102], [160, 102],
        [106, 126], [133, 126], [160, 126]
      ];
      for (var i = 0; i < cubes; i++) {
        s += '<rect data-ice="1" x="' + pos[i][0] + '" y="' + pos[i][1] +
          '" width="19" height="19" rx="4" fill="#ffffff" stroke="' + ICE_FG + '" stroke-width="2.2"/>';
      }
    } else {
      // Steam waves for hot cup
      var steamCount = showOutcome ? (HOT_TEMP[wrap][t] >= 65 ? 3 : 2) : 3;
      var sx = [118, 142, 166];
      for (var k = 0; k < steamCount; k++) {
        s += '<path d="M' + sx[k] + ',74 Q' + (sx[k] - 5) + ',67 ' + sx[k] + ',60 Q' + (sx[k] + 5) + ',54 ' + sx[k] + ',48" fill="none" stroke="' + HOT_FG + '" stroke-width="2.5" stroke-linecap="round"/>';
      }
    }

    // Wool scarf wrap below both rows of ice cubes (y=158 > 126+19=145, zero overlap)
    if (wrap === 'wool') {
      s += '<rect data-wrap="wool" x="86" y="158" width="112" height="42" rx="8" fill="' + WOOL + '" stroke="' + WOOL_ST + '" stroke-width="2.5" fill-opacity="0.94"/>';
      s += '<line x1="94" y1="172" x2="190" y2="172" stroke="#fef3c7" stroke-width="2" stroke-dasharray="6 5"/>';
      s += '<line x1="94" y1="187" x2="190" y2="187" stroke="#fef3c7" stroke-width="2" stroke-dasharray="6 5"/>';
    } else {
      s += '<g data-wrap="none"></g>';
    }

    if (showOutcome) {
      s += drawHeatArrows(cup, wrap);
    }

    // Thermometer on right (x=318, tube y=64..174, bulb cy=190)
    var temp = showOutcome ? cupTemp(cup, wrap, t) : (cup === 'hot' ? 80 : 0);
    var maxH = 100;
    var h = (temp / 100) * maxH; // strictly proportional to °C (1 px per °C)
    var tubeTop = 74;
    var tubeBot = tubeTop + maxH; // 174
    var barY = tubeBot - h;
    var fillCol = cup === 'hot' ? '#dc2626' : '#0284c7';

    s += '<rect x="310" y="' + (tubeTop - 8) + '" width="16" height="' + (maxH + 16) + '" rx="8" fill="#f8fafc" stroke="' + INK + '" stroke-width="2.5"/>';
    s += '<rect data-therm-h="' + fmt(h) + '" data-temp="' + temp + '" x="313" y="' + fmt(barY) + '" width="10" height="' + fmt(h) + '" rx="3" fill="' + fillCol + '"/>';
    s += '<circle cx="318" cy="190" r="14" fill="' + fillCol + '" stroke="' + INK + '" stroke-width="2.5"/>';
    s += T(340, 200, temp + '°C', temp + '°C', { size: 22, weight: 700, fill: INK, anchor: 'start' });
    return s;
  }

  KL.labs.define({
    lesson: 's3-heat',
    skill: 's3-ht-apply',
    minutes: [1, 3, 2],
    use: B('So sánh cốc đá và cốc nước nóng khi có và không quấn khăn len ở phòng 30 °C để thấy vật cách nhiệt làm chậm truyền nhiệt theo cả hai chiều.',
      'Compare an ice cup and a hot cup with and without a wool scarf in a 30 °C room to see how insulation slows heat transfer both ways.'),
    hero: {
      tag: B('Khăn len và cốc đá', 'Wool scarf and ice cup'),
      question: B('Quấn khăn len quanh cốc đá, đá sẽ tan nhanh hơn hay chậm hơn?',
        'If you wrap a wool scarf around a cup of ice, will the ice melt faster or slower?'),
      lead: B('Con thử đổi cốc đá, cốc nóng và quấn khăn len rồi kéo thời gian để xem nhiệt đi chiều nào nhé!',
        'Switch between ice and hot cups, add or remove the wool scarf, and slide time to see which way heat moves!')
    },
    base: {
      text: B('Trong phòng 30 °C, cốc đang có 6 viên đá và được quấn một chiếc khăn len quanh thành cốc ở phút 0.',
        'In a 30 °C room, a cup holds 6 ice cubes wrapped in a wool scarf at minute 0.'),
      draw: function () {
        var s = T(200, 28, 'Cốc đá có khăn · 0 phút', 'Wrapped ice cup · 0 min', { size: 22, weight: 700, fill: INK, anchor: 'middle' });
        s += drawCupScene('ice', 'wool', 0, false);
        s += T(200, 234, 'Phòng 30 °C · 6 viên đá', '30 °C room · 6 ice cubes', { size: 22, weight: 700, fill: MUTED, anchor: 'middle' });
        return svg(400, 274, s);
      },
      alt: B('Cốc đựng 6 viên đá được quấn khăn len ở phút 0 trong phòng 30 độ C, nhiệt kế chỉ 0 độ C.',
        'A cup with 6 ice cubes wrapped in a wool scarf at minute 0 in a 30 °C room, thermometer at 0 °C.')
    },
    predict: {
      question: B('Ở phòng 30 °C, quấn khăn len quanh cốc đá thì đá tan thế nào so với không quấn?',
        'In a 30 °C room, how does ice melt in a wool-wrapped cup compared with an unwrapped cup?'),
      options: [
        B('Tan chậm hơn vì khăn cản nhiệt từ phòng vào cốc', 'Melts slower because wool slows heat entering'),
        B('Tan nhanh hơn vì khăn len tự sinh nhiệt làm nóng', 'Melts faster because wool creates its own heat'),
        B('Tan y hệt nhau vì khăn chỉ giữ ấm cho nước nóng', 'Melts the same because wool only keeps hot water warm')
      ],
      answer: 0
    },
    model: {
      title: B('Đổi loại cốc, quấn khăn và thời gian', 'Change cup type, scarf, and time'),
      keep: B('Giữ nguyên nhiệt độ phòng 30 °C và số liệu giả sử cùng kích thước cốc.',
        'Keep the room at 30 °C and use the same cup size for this illustrative table.'),
      controls: [
        {
          id: 'cup', kind: 'choice',
          label: B('Loại cốc', 'Cup type'),
          values: ['ice', 'hot'], start: 'ice',
          text: function (c) { return c === 'ice' ? B('Cốc đá', 'Ice cup') : B('Cốc nóng', 'Hot cup'); },
          spec: {
            change: B('đựng đá lạnh hay nước nóng', 'ice water or hot water'),
            unit: B('loại cốc', 'cup type'),
            range: B('cốc đá hoặc cốc nóng', 'ice cup or hot cup'),
            keep: B('nhiệt độ phòng 30 °C và cỡ cốc', '30 °C room and cup size'),
            rule: B('nhiệt luôn truyền từ nơi nóng hơn sang nơi lạnh hơn', 'heat always flows from warmer to cooler')
          }
        },
        {
          id: 'wrap', kind: 'choice',
          label: B('Quấn khăn len', 'Wool scarf'),
          values: ['none', 'wool'], start: 'wool',
          text: function (w) { return w === 'wool' ? B('Có khăn', 'Wrapped') : B('Không khăn', 'Unwrapped'); },
          spec: {
            change: B('có hay không lớp khăn len cách nhiệt', 'with or without a wool scarf'),
            unit: B('lớp bọc', 'wrap'),
            range: B('không khăn hoặc có khăn len', 'unwrapped or wool-wrapped'),
            keep: B('nhiệt độ phòng 30 °C và loại cốc', '30 °C room and cup type'),
            rule: B('khăn len dẫn nhiệt kém nên làm chậm truyền nhiệt cả vào lẫn ra', 'wool conducts heat poorly, slowing heat flow both in and out')
          }
        },
        {
          id: 't', kind: 'range',
          label: B('Thời gian (phút)', 'Time (minutes)'),
          values: [0, 10, 20, 30], start: 20,
          text: function (m) { return B(m + ' phút', m + ' min'); },
          spec: {
            change: B('thời gian để cốc trong phòng', 'time left in the room'),
            unit: B('phút', 'minutes'),
            range: B('0, 10, 20 hoặc 30 phút', '0, 10, 20, or 30 minutes'),
            keep: B('loại cốc, lớp khăn và phòng 30 °C', 'cup type, wrap, and 30 °C room'),
            rule: B('càng để lâu, nhiệt độ cốc càng tiến gần 30 °C', 'the longer it sits, the closer the cup gets to 30 °C')
          }
        }
      ],
      draw: function (v) {
        var cupVi = v.cup === 'ice' ? 'Cốc đá' : 'Cốc nóng';
        var cupEn = v.cup === 'ice' ? 'Ice cup' : 'Hot cup';
        var wrapVi = v.wrap === 'wool' ? 'Có khăn' : 'Không khăn';
        var wrapEn = v.wrap === 'wool' ? 'Wrapped' : 'Unwrapped';
        var s = T(200, 26, cupVi + ' · ' + wrapVi + ' · ' + v.t + ' phút',
          cupEn + ' · ' + wrapEn + ' · ' + v.t + ' min', { size: 22, weight: 700, fill: INK, anchor: 'middle' });
        s += drawCupScene(v.cup, v.wrap, v.t, true);
        var botVi = v.cup === 'ice'
          ? ('Còn ' + ICE_LEFT[v.wrap][v.t] + ' viên đá (phòng 30 °C)')
          : ('Nước ' + HOT_TEMP[v.wrap][v.t] + ' °C (phòng 30 °C)');
        var botEn = v.cup === 'ice'
          ? (ICE_LEFT[v.wrap][v.t] + ' ice cubes left (30 °C room)')
          : ('Water ' + HOT_TEMP[v.wrap][v.t] + ' °C (30 °C room)');
        s += T(200, 242, botVi, botEn, { size: 22, weight: 700, fill: MUTED, anchor: 'middle' });
        return svg(400, 282, s);
      },
      alt: function (v) {
        if (v.cup === 'ice') {
          return B('Cốc đá ' + (v.wrap === 'wool' ? 'có quấn khăn len' : 'không quấn khăn') + ' sau ' + v.t + ' phút trong phòng 30 độ C: còn ' + ICE_LEFT[v.wrap][v.t] + ' viên đá, mũi tên nhiệt đi từ phòng vào cốc.',
            (v.wrap === 'wool' ? 'Wrapped' : 'Unwrapped') + ' ice cup after ' + v.t + ' min in a 30 °C room: ' + ICE_LEFT[v.wrap][v.t] + ' ice cubes left, heat arrows point into the cup.');
        }
        return B('Cốc nước nóng ' + (v.wrap === 'wool' ? 'có quấn khăn len' : 'không quấn khăn') + ' sau ' + v.t + ' phút trong phòng 30 độ C: nước còn ' + HOT_TEMP[v.wrap][v.t] + ' độ C, mũi tên nhiệt đi từ cốc ra phòng.',
          (v.wrap === 'wool' ? 'Wrapped' : 'Unwrapped') + ' hot cup after ' + v.t + ' min in a 30 °C room: water at ' + HOT_TEMP[v.wrap][v.t] + ' °C, heat arrows point out of the cup.');
      },
      readout: function (v) {
        if (v.cup === 'ice') {
          var left = ICE_LEFT[v.wrap][v.t];
          var melted = 6 - left;
          return [
            B('Sau ' + v.t + ' phút: còn ' + left + ' viên đá (đã tan ' + melted + ' viên).',
              'After ' + v.t + ' min: ' + left + ' ice cubes left (' + melted + ' melted).'),
            B(v.wrap === 'wool'
              ? 'Nhiệt đi từ phòng 30 °C vào cốc nhưng khăn len làm chậm lại.'
              : 'Không có khăn cản nên nhiệt từ phòng 30 °C truyền vào cốc nhanh hơn.',
              v.wrap === 'wool'
                ? 'Heat flows from the 30 °C room into the cup, slowed by the wool scarf.'
                : 'With no wrap, heat from the 30 °C room enters the cup faster.')
          ];
        }
        var deg = HOT_TEMP[v.wrap][v.t];
        var drop = 80 - deg;
        return [
          B('Sau ' + v.t + ' phút: nước nóng còn ' + deg + ' °C (giảm ' + drop + ' °C).',
            'After ' + v.t + ' min: hot water is ' + deg + ' °C (dropped ' + drop + ' °C).'),
          B(v.wrap === 'wool'
            ? 'Nhiệt đi từ cốc ra phòng 30 °C nhưng khăn len làm chậm lại.'
            : 'Không có khăn cản nên nhiệt từ cốc truyền ra phòng 30 °C nhanh hơn.',
            v.wrap === 'wool'
              ? 'Heat flows from the cup to the 30 °C room, slowed by the wool scarf.'
              : 'With no wrap, heat leaves the cup into the 30 °C room faster.')
        ];
      }
    },
    explain: {
      title: B('Vật cách nhiệt làm chậm truyền nhiệt cả hai chiều', 'Insulation slows heat flow both ways'),
      lines: [
        B('Khăn len không tự sinh nhiệt; nó chỉ dẫn nhiệt kém nên ngăn nhiệt truyền nhanh qua thành cốc.',
          'A wool scarf does not make heat; it conducts heat poorly and slows heat passing through the cup wall.'),
        B('Với cốc nóng trong phòng 30 °C, nhiệt đi từ cốc ra ngoài nên khăn giúp nước nguội chậm hơn.',
          'For a hot cup in a 30 °C room, heat flows outward, so wool keeps it warm longer.'),
        B('Với cốc đá trong phòng 30 °C, nhiệt đi từ phòng vào cốc nên khăn cũng giúp đá tan chậm hơn.',
          'For an ice cup in a 30 °C room, heat flows inward, so wool also makes the ice melt slower.')
      ],
      limit: B('Bảng trên là số giả sử cho phòng 30 °C. Khăn chỉ làm chậm truyền nhiệt, không chặn hẳn: để đủ lâu, cả cốc đá lẫn cốc nóng đều về gần nhiệt độ phòng 30 °C.',
        'These numbers are illustrative for a 30 °C room. Insulation only slows heat transfer; left long enough, both cups approach room temperature (30 °C).')
    },
    transfer: [
      {
        id: 'xp-ht-flask',
        question: B('Bình giữ nhiệt có vỏ cách nhiệt tốt. Đổ nước đá lạnh vào bình rồi đậy kín ở phòng 30 °C, sau 1 giờ nước sẽ ra sao?',
          'A thermos has an insulated wall. If you pour ice water in and close it in a 30 °C room, what happens after 1 hour?'),
        options: [
          { text: B('Giữ lạnh lâu hơn cốc thường vì nhiệt ngoài khó truyền vào', 'Stays cold longer than a plain cup because outside heat enters slowly') },
          { text: B('Nóng lên nhanh hơn cốc thường vì bình giữ nhiệt sinh nhiệt', 'Warms up faster than a plain cup because a thermos makes heat'),
            hint: B('Bình giữ nhiệt không tự phát nóng; vỏ bình chỉ làm chậm sự truyền nhiệt giữa trong và ngoài.',
              'A thermos does not generate heat; its wall only slows heat transfer between inside and outside.') },
          { text: B('Đông thêm nhiều đá hơn vì vỏ bình tự làm lạnh nước', 'Freezes more ice because the thermos wall cools the water'),
            hint: B('Vỏ cách nhiệt không phải tủ lạnh, nó chỉ ngăn nhiệt bên ngoài tràn vào nhanh.',
              'Insulation is not a freezer; it only slows outside heat from entering.') },
          { text: B('Tan nhanh y hệt cốc thường vì bình chỉ giữ được nước nóng', 'Melts as fast as a plain cup because it only holds hot drinks'),
            hint: B('Vật cách nhiệt làm chậm truyền nhiệt cả chiều ra lẫn chiều vào, nên giữ nóng và giữ lạnh đều được.',
              'Insulation slows heat flow both out and in, so it keeps hot drinks hot and cold drinks cold.') }
        ],
        correct: 0,
        proof: B('Vỏ bình dẫn nhiệt kém nên cản nhiệt từ phòng 30 °C truyền vào, giúp nước đá giữ lạnh lâu hơn cốc thường.',
          'The insulated wall conducts heat poorly, slowing heat from the 30 °C room and keeping the ice water cold longer.')
      },
      {
        id: 'xp-ht-diff',
        question: B('Theo bảng số giả sử ở phòng 30 °C: sau 30 phút, cốc nước nóng quấn khăn còn 59 °C, cốc không quấn còn 40 °C. Cốc quấn khăn ấm hơn cốc không quấn bao nhiêu độ?',
          'In the 30 °C table, after 30 minutes the wrapped hot cup is 59 °C and the unwrapped cup is 40 °C. How many degrees warmer is the wrapped cup?'),
        options: [
          { text: B('19 °C', '19 °C') },
          { text: B('21 °C', '21 °C'),
            hint: B('80 − 59 = 21 °C là độ giảm của cốc quấn khăn so với lúc đầu, không phải hiệu giữa hai cốc ở phút 30.',
              '80 - 59 = 21 °C is how much the wrapped cup cooled from the start, not the difference between the two cups.') },
          { text: B('40 °C', '40 °C'),
            hint: B('80 − 40 = 40 °C là độ giảm của cốc không quấn. Hãy so sánh trực tiếp 59 °C và 40 °C.',
              '80 - 40 = 40 °C is the temperature drop of the unwrapped cup. Compare 59 °C and 40 °C directly.') },
          { text: B('10 °C', '10 °C'),
            hint: B('40 − 30 = 10 °C là hiệu giữa cốc không quấn và nhiệt độ phòng. Đề hỏi hiệu giữa hai cốc.',
              '40 - 30 = 10 °C compares the unwrapped cup to the room, not the two cups to each other.') }
        ],
        correct: 0,
        proof: B('Ở phút 30, hiệu nhiệt độ hai cốc là 59 − 40 = 19 °C.',
          'At minute 30, the temperature difference is 59 - 40 = 19 °C.')
      },
      {
        id: 'xp-ht-long',
        question: B('Người bán hàng để que kem trong thùng xốp đậy kín dưới trời nắng 35 °C. Nếu để nguyên thùng xốp ngoài trời thật lâu (cả ngày), kem sẽ ra sao?',
          'A vendor keeps popsicles in a closed foam box in 35 °C weather. If left outside all day, what happens to the popsicles?'),
        draw: function () {
          var s = T(200, 28, 'Thùng xốp dưới trời 35 °C', 'Foam box in 35 °C air', { size: 22, weight: 700, fill: INK, anchor: 'middle' });
          s += '<rect x="112" y="80" width="176" height="114" rx="10" fill="#f8fafc" stroke="' + INK + '" stroke-width="3"/>';
          s += '<rect x="104" y="68" width="192" height="22" rx="6" fill="#e2e8f0" stroke="' + INK + '" stroke-width="3"/>';
          s += '<rect x="148" y="110" width="36" height="52" rx="8" fill="#bae6fd" stroke="' + ICE_FG + '" stroke-width="2.5"/>';
          s += '<rect x="162" y="162" width="8" height="22" rx="3" fill="#d97706"/>';
          s += '<rect x="216" y="110" width="36" height="52" rx="8" fill="#fecdd3" stroke="#e11d48" stroke-width="2.5"/>';
          s += '<rect x="230" y="162" width="8" height="22" rx="3" fill="#d97706"/>';
          s += T(200, 224, 'Để nguyên cả ngày thì sao?', 'What if left all day?', { size: 22, weight: 700, fill: MUTED, anchor: 'middle' });
          return svg(400, 264, s);
        },
        alt: B('Thùng xốp đậy kín đựng hai que kem dưới trời nóng 35 độ C.',
          'A closed foam box holding two popsicles in 35 °C heat.'),
        options: [
          { text: B('Tan chậm hơn để ngoài, nhưng để cả ngày kem vẫn tan vì nhiệt vẫn truyền vào dần', 'Melts slower than outside, yet left all day it still melts because heat enters slowly') },
          { text: B('Không bao giờ tan vì thùng xốp chặn hết nhiệt bên ngoài', 'Never melts because foam blocks all outside heat'),
            hint: B('Vật cách nhiệt chỉ làm truyền nhiệt chậm đi chứ không chặn hoàn toàn mãi mãi.',
              'Insulation only slows heat transfer; it does not block it forever.') },
          { text: B('Càng để lâu càng đông cứng hơn vì xốp tự làm lạnh', 'Freezes harder over time because foam cools the air'),
            hint: B('Thùng xốp không có nguồn làm lạnh, nó chỉ ngăn nhiệt từ ngoài vào nhanh.',
              'A foam box has no cooling source; it only slows outside heat entering.') },
          { text: B('Tan nhanh hơn để ngoài vì thùng xốp giữ hơi nóng bên trong', 'Melts faster than outside because foam traps heat inside'),
            hint: B('Bên trong đang lạnh hơn trời 35 °C, nên thùng xốp cản nhiệt bên ngoài đi vào chứ không làm nóng thêm.',
              'Inside is cooler than 35 °C air, so foam slows heat entering from outside.') }
        ],
        correct: 0,
        proof: B('Xốp dẫn nhiệt kém nên kem tan chậm hơn để ngoài, nhưng nhiệt vẫn truyền vào dần; để đủ lâu kem sẽ tan và ấm tới gần 35 °C.',
          'Foam slows heat entering, so popsicles melt slower, yet heat still enters slowly until the inside nears 35 °C.')
      }
    ],
    done: B('Vật cách nhiệt không sinh nhiệt; nó làm chậm truyền nhiệt theo cả hai chiều, giúp giữ nóng lẫn giữ lạnh lâu hơn.',
      'Insulators do not make heat; they slow heat transfer both ways, keeping hot things warm and cold things cold longer.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);
