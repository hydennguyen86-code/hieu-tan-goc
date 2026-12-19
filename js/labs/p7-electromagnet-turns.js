/* Phòng thử · KHTN 7 · p7-electromagnet-turns · kỹ năng p7-et-limits (Lô PT-4).
 * Fixed 30 turns; varies iron core (iron / none), cells (1, 2, 3), and switch (on / off) -> 12 combos.
 * Illustrative clip counts: on+iron -> 4, 7, 9; on+none -> 0, 1, 1; off -> 0 ("không có dòng điện").
 * Every control visibly changes SVG even when switch is off (core drawn/removed, 1..3 cells drawn).
 * Question ids xp-em-* are new and appear in no lesson.
 * Nguồn tham khảo: SGK Khoa học tự nhiên 7 Kết nối tri thức, Bài 20 (Nam châm điện), tr. 96; bảng số giả sử tự soạn.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', MUTED = '#475569', COPPER = '#b45309', IRON = '#64748b', CELL_BG = '#fef3c7', ON_C = '#15803d', OFF_C = '#dc2626';

  var CLIPS = {
    iron: { 1: 4, 2: 7, 3: 9 },
    none: { 1: 0, 2: 1, 3: 1 }
  };

  function getClips(core, cells, sw) {
    if (sw === 'off') return 0;
    return CLIPS[core][cells];
  }
  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }

  function drawElectromagnet(core, cells, sw, showClips) {
    var s = '';
    // Circuit wires
    var wireCol = sw === 'on' ? '#0f766e' : '#94a3b8';
    s += '<path d="M72,118 L40,118 L40,196 L104,196" fill="none" stroke="' + wireCol + '" stroke-width="3"/>';
    s += '<path d="M248,118 L276,118 L276,196 L248,196" fill="none" stroke="' + wireCol + '" stroke-width="3"/>';

    // Iron core (or hollow tube if none), wide enough to hold 30 distinct turns
    if (core === 'iron') {
      s += '<rect data-core="iron" x="64" y="104" width="192" height="28" rx="5" fill="' + IRON + '" stroke="' + INK + '" stroke-width="2.2"/>';
      s += '<rect x="56" y="98" width="11" height="40" rx="3" fill="#475569" stroke="' + INK + '" stroke-width="2"/>';
    } else {
      s += '<rect data-core="none" x="70" y="106" width="180" height="24" rx="4" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 4"/>';
    }

    // Exactly 30 countable copper turns (Rule 21)
    for (var i = 0; i < 30; i++) {
      var lx = 78 + i * 5.6;
      s += '<ellipse data-turn="1" cx="' + (Math.round(lx * 10) / 10) + '" cy="118" rx="2.4" ry="18" fill="none" stroke="' + COPPER + '" stroke-width="2"/>';
    }
    s += T(160, 68, 'Cuộn 30 vòng', '30-turn coil', { size: 18, weight: 700, fill: COPPER, anchor: 'middle' });

    // Battery pack (1, 2, or 3 cells drawn explicitly so SVG always changes)
    s += '<g data-cells="' + cells + '">';
    var startX = 104;
    for (var c = 0; c < cells; c++) {
      var cx = startX + c * 36;
      s += '<rect x="' + cx + '" y="180" width="30" height="30" rx="4" fill="' + CELL_BG + '" stroke="' + INK + '" stroke-width="2"/>';
      s += '<rect x="' + (cx + 30) + '" y="188" width="4" height="14" rx="1" fill="' + INK + '"/>';
      s += T(cx + 15, 201, '+', '+', { size: 18, weight: 700, fill: INK, anchor: 'middle' });
    }
    s += '</g>';
    // Wire bridging remaining space to switch
    var endCellX = startX + cells * 36;
    s += '<line x1="' + endCellX + '" y1="196" x2="220" y2="196" stroke="' + wireCol + '" stroke-width="3"/>';

    // Switch at bottom right (x=220..248, y=196)
    s += '<circle cx="220" cy="196" r="4" fill="' + INK + '"/>';
    s += '<circle cx="248" cy="196" r="4" fill="' + INK + '"/>';
    if (sw === 'on') {
      s += '<line data-sw="on" x1="220" y1="196" x2="248" y2="196" stroke="' + ON_C + '" stroke-width="4" stroke-linecap="round"/>';
    } else {
      s += '<line data-sw="off" x1="220" y1="196" x2="244" y2="176" stroke="' + OFF_C + '" stroke-width="4" stroke-linecap="round"/>';
    }
    s += T(160, 234, cells + ' pin · ' + (sw === 'on' ? 'Công tắc đóng' : 'Công tắc mở'),
      cells + (cells === 1 ? ' cell' : ' cells') + ' · ' + (sw === 'on' ? 'Switch closed' : 'Switch open'),
      { size: 18, weight: 700, fill: sw === 'on' ? INK : OFF_C, anchor: 'middle' });

    // Attracted paper clips box on the right (x=290..388); header clear above clips, single count label
    s += '<rect x="290" y="56" width="98" height="176" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>';
    s += T(339, 76, 'Ghim hút', 'Clips', { size: 18, weight: 700, fill: MUTED, anchor: 'middle' });
    if (showClips) {
      var n = getClips(core, cells, sw);
      for (var k = 0; k < n; k++) {
        var col = k % 3;
        var row = Math.floor(k / 3);
        var px = 307 + col * 26;
        var py = 108 + row * 28;
        // Double-loop paper clip path (distinct from digit 0)
        s += '<path data-clip="1" d="M' + (px + 2) + ',' + (py + 16) + ' L' + (px + 2) + ',' + (py + 5) +
          ' A5,5 0 0 1 ' + (px + 12) + ',' + (py + 5) + ' L' + (px + 12) + ',' + (py + 18) +
          ' A3.5,3.5 0 0 1 ' + (px + 5) + ',' + (py + 18) + ' L' + (px + 5) + ',' + (py + 8) +
          '" fill="none" stroke="#0f766e" stroke-width="2.2" stroke-linecap="round"/>';
      }
      s += T(339, 206, n + ' ghim', n + (n === 1 ? ' clip' : ' clips'), { size: 18, weight: 700, fill: n === 0 ? OFF_C : INK, anchor: 'middle' });
    }
    return s;
  }

  KL.labs.define({
    lesson: 'p7-electromagnet-turns',
    skill: 'p7-et-limits',
    minutes: [1, 3, 2],
    use: B('Giữ nguyên cuộn 30 vòng dây, thử thay đổi lõi sắt, số pin và công tắc để thấy vai trò của dòng điện và lõi sắt trong nam châm điện.',
      'Keep the coil fixed at 30 turns and vary the iron core, battery count, and switch to see how current and the iron core control an electromagnet.'),
    hero: {
      tag: B('Lõi sắt và công tắc', 'Iron core and switch'),
      question: B('Rút đinh sắt ra khỏi cuộn dây, nam châm điện còn hút được bao nhiêu ghim?',
        'If you pull the iron nail out of the coil, how many paper clips can the electromagnet still attract?'),
      lead: B('Giữ nguyên 30 vòng dây; thử rút lõi sắt, tăng số pin và đóng mở công tắc rồi quan sát số ghim bị hút.',
        'Keep 30 turns fixed; remove the iron core, change the number of cells, and toggle the switch to observe the clips.')
    },
    base: {
      text: B('Cuộn dây 30 vòng quấn quanh một đinh sắt, nối với 2 pin và công tắc đang đóng: nam châm điện hút được 7 ghim giấy (số giả sử).',
        'A 30-turn coil wrapped around an iron nail, powered by 2 cells with the switch closed, attracts 7 paper clips (illustrative).'),
      draw: function () {
        var s = T(200, 26, '30 vòng · Có lõi sắt · 2 pin · Đóng', '30 turns · Iron core · 2 cells · Closed', { size: 18, weight: 700, fill: INK, anchor: 'middle' });
        s += drawElectromagnet('iron', 2, 'on', true);
        return svg(400, 272, s);
      },
      alt: B('Cuộn dây 30 vòng có lõi đinh sắt nối với 2 pin, công tắc đóng, đang hút 7 ghim giấy.',
        'A 30-turn coil with an iron nail core, 2 cells, closed switch, attracting 7 paper clips.')
    },
    predict: {
      question: B('Giữ nguyên 30 vòng dây, 2 pin và công tắc đóng nhưng rút đinh sắt ra khỏi cuộn dây. Số ghim hút được sẽ thế nào?',
        'Keeping 30 turns, 2 cells, and the switch closed, you pull the iron nail out. What happens to the number of clips?'),
      options: [
        B('Giảm rất mạnh vì không có lõi sắt làm từ trường yếu đi', 'Drops sharply because removing the iron core weakens the field'),
        B('Giữ nguyên 7 ghim vì dòng điện qua 30 vòng dây không đổi', 'Stays at 7 clips because current in the 30 turns is unchanged'),
        B('Tăng lên nhiều hơn 7 ghim vì bớt khối lượng đinh sắt', 'Increases above 7 clips because the nail is no longer in the way')
      ],
      answer: 0
    },
    model: {
      title: B('Đổi lõi sắt, số pin và công tắc (giữ 30 vòng)', 'Change core, cells, and switch (fixed 30 turns)'),
      keep: B('Giữ nguyên 30 vòng dây và cùng loại ghim giấy; bảng số liệu là số giả sử để minh hoạ xu hướng.',
        'Keep 30 turns and identical paper clips; numbers are illustrative to show the trend.'),
      controls: [
        {
          id: 'core', kind: 'choice',
          label: B('Lõi cuộn dây', 'Coil core'),
          values: ['iron', 'none'], start: 'iron',
          text: function (c) { return c === 'iron' ? B('Có lõi sắt', 'Iron core') : B('Không lõi', 'No core'); },
          spec: {
            change: B('có hay không lõi đinh sắt trong lòng cuộn dây', 'presence of the iron nail core'),
            unit: B('trạng thái lõi', 'core type'),
            range: B('có lõi sắt hoặc không lõi', 'iron core or no core'),
            keep: B('30 vòng dây, số pin và công tắc', '30 turns, cells, and switch'),
            rule: B('lõi sắt bị nhiễm từ mạnh nên làm lực hút tăng lên rất nhiều', 'the iron core magnetizes strongly and boosts attraction dramatically')
          }
        },
        {
          id: 'cells', kind: 'range',
          label: B('Số pin nối tiếp', 'Number of cells'),
          values: [1, 2, 3], start: 2,
          text: function (n) { return B(n + ' pin', n + (n === 1 ? ' cell' : ' cells')); },
          spec: {
            change: B('số pin mắc nối tiếp cấp dòng điện', 'number of cells in series'),
            unit: B('pin', 'cells'),
            range: B('1, 2 hoặc 3 pin', '1, 2, or 3 cells'),
            keep: B('30 vòng dây, lõi và trạng thái công tắc', '30 turns, core, and switch state'),
            rule: B('khi mạch đóng và có lõi sắt, tăng pin làm lực hút mạnh hơn nhưng tăng chậm dần', 'when closed with an iron core, more cells strengthen pull with diminishing gains')
          }
        },
        {
          id: 'sw', kind: 'choice',
          label: B('Công tắc', 'Switch'),
          values: ['on', 'off'], start: 'on',
          text: function (w) { return w === 'on' ? B('Đóng mạch', 'Closed') : B('Mở mạch', 'Open'); },
          spec: {
            change: B('đóng hay mở dòng điện trong mạch', 'opening or closing the circuit'),
            unit: B('trạng thái mạch', 'circuit state'),
            range: B('đóng hoặc mở', 'closed or open'),
            keep: B('30 vòng dây, lõi và số pin', '30 turns, core, and cell count'),
            rule: B('mở công tắc thì không có dòng điện, nam châm điện ngừng hút ngay', 'opening the switch cuts the current and turns off the magnet')
          }
        }
      ],
      draw: function (v) {
        var coreVi = v.core === 'iron' ? 'Có lõi sắt' : 'Không lõi';
        var coreEn = v.core === 'iron' ? 'Iron core' : 'No core';
        var topVi = v.sw === 'off' ? (coreVi + ' · Không có dòng điện') : ('30 vòng · ' + coreVi + ' · ' + v.cells + ' pin');
        var topEn = v.sw === 'off' ? (coreEn + ' · No electric current') : ('30 turns · ' + coreEn + ' · ' + v.cells + (v.cells === 1 ? ' cell' : ' cells'));
        var s = T(200, 26, topVi, topEn, { size: 18, weight: 700, fill: v.sw === 'off' ? OFF_C : INK, anchor: 'middle' });
        s += drawElectromagnet(v.core, v.cells, v.sw, true);
        return svg(400, 272, s);
      },
      alt: function (v) {
        var n = getClips(v.core, v.cells, v.sw);
        return B('Nam châm điện 30 vòng, ' + (v.core === 'iron' ? 'có lõi sắt' : 'không lõi') + ', ' + v.cells + ' pin, công tắc ' + (v.sw === 'on' ? 'đóng' : 'mở') + ': hút được ' + n + ' ghim giấy.',
          '30-turn electromagnet, ' + (v.core === 'iron' ? 'iron core' : 'no core') + ', ' + v.cells + ' cells, switch ' + v.sw + ': attracts ' + n + ' clips.');
      },
      readout: function (v) {
        var n = getClips(v.core, v.cells, v.sw);
        if (v.sw === 'off') {
          return [
            B('Công tắc mở: không có dòng điện nên nam châm điện không hút ghim nào.',
              'Switch open: no electric current, so the electromagnet attracts no clips.'),
            B('Muốn có từ trường, cần đóng công tắc để dòng điện chạy qua cuộn dây.',
              'To create a magnetic field, close the switch so current flows through the coil.')
          ];
        }
        return [
          B('Mạch đóng (30 vòng, ' + (v.core === 'iron' ? 'có lõi sắt' : 'không lõi') + ', ' + v.cells + ' pin): hút ' + n + ' ghim.',
            'Circuit closed (30 turns, ' + (v.core === 'iron' ? 'iron core' : 'no core') + ', ' + v.cells + ' cells): attracts ' + n + ' clips.'),
          B(v.core === 'iron'
            ? 'Lõi sắt giúp tăng mạnh lực hút so với cuộn dây rỗng (chỉ 0–1 ghim).'
            : 'Không có lõi sắt nên từ trường rất yếu, dù tăng pin cũng chỉ hút tối đa 1 ghim.',
            v.core === 'iron'
              ? 'The iron core greatly strengthens the pull compared with an empty coil (0-1 clip).'
              : 'Without an iron core the field is very weak, attracting at most 1 clip.')
        ];
      }
    },
    explain: {
      title: B('Dòng điện tạo từ trường, lõi sắt khuếch đại lực hút', 'Current creates the field, the iron core boosts it'),
      lines: [
        B('Khi mở công tắc, không có dòng điện chạy qua cuộn dây nên nam châm điện mất từ tính và thả ghim ra ngay.',
          'Opening the switch stops the current, so the electromagnet loses magnetism and drops the clips immediately.'),
        B('Khi đóng mạch, cuộn dây có dòng điện nhưng nếu rút lõi sắt ra thì lực hút giảm rất mạnh (từ 7 xuống 1 ghim ở 2 pin).',
          'With the circuit closed, removing the iron core drops the pull sharply (from 7 down to 1 clip at 2 cells).'),
        B('Tăng số pin (1 → 2 → 3 pin) làm dòng điện mạnh hơn nên hút nhiều ghim hơn (4 → 7 → 9 ghim), nhưng mức tăng giảm dần.',
          'Adding cells (1 -> 2 -> 3) increases current and clips (4 -> 7 -> 9), with smaller gains each step.')
      ],
      limit: B('Số giả sử cho thấy mỗi pin thêm làm tăng ít hơn pin trước. Khi làm thí nghiệm thật, không để mạch đóng lâu vì dây nóng lên và pin nhanh hết.',
        'These illustrative numbers show each extra cell adds fewer clips than the previous one. In real experiments, do not leave the circuit closed for long because the wire heats up and batteries drain quickly.')
    },
    transfer: [
      {
        id: 'xp-em-switch',
        question: B('Một cần cẩu nam châm điện đang hút giữ bó sắt phế liệu bằng cuộn dây có lõi sắt. Để thả bó sắt xuống xe tải, người điều khiển làm cách nào?',
          'An electromagnet crane is holding scrap iron with a cored coil. How does the operator release the scrap onto a truck?'),
        options: [
          { text: B('Ngắt công tắc để dừng dòng điện, lực hút biến mất', 'Open the switch to stop the current so magnetism disappears') },
          { text: B('Giảm bớt một pin nhưng vẫn giữ công tắc đóng kín', 'Remove one cell while keeping the switch closed'),
            hint: B('Giảm pin chỉ làm yếu bớt lực hút chứ không tắt hẳn; bó sắt có thể vẫn dính một phần.',
              'Reducing cells only weakens the pull; some iron may still cling.') },
          { text: B('Quấn thêm vòng dây trên lõi sắt trong khi vẫn đóng mạch', 'Add more wire turns while keeping the circuit closed'),
            hint: B('Quấn thêm vòng dây còn làm nam châm hút mạnh hơn chứ không thả được sắt.',
              'More turns make the electromagnet stronger, not weaker.') },
          { text: B('Đổi chiều dòng điện trong khi vẫn giữ công tắc đóng', 'Reverse current direction while keeping the switch closed'),
            hint: B('Đổi chiều dòng điện chỉ đảo cực Bắc–Nam, nam châm điện vẫn hút sắt.',
              'Reversing current swaps poles, but the magnet still attracts iron.') }
        ],
        correct: 0,
        proof: B('Nam châm điện chỉ có từ tính khi có dòng điện; ngắt công tắc làm dòng điện bằng 0 nên bó sắt rơi xuống ngay.',
          'An electromagnet is magnetic only while current flows; opening the switch drops current to zero and releases the iron.')
      },
      {
        id: 'xp-em-diff',
        question: B('Theo bảng số giả sử (30 vòng dây, mạch đóng, 3 pin): có lõi sắt hút được 9 ghim, rút lõi sắt ra chỉ còn hút 1 ghim. Lõi sắt giúp tăng thêm bao nhiêu ghim?',
          'In the illustrative table (30 turns, closed, 3 cells), the iron core holds 9 clips while the empty coil holds 1 clip. How many extra clips does the iron core add?'),
        options: [
          { text: B('8 ghim', '8 clips') },
          { text: B('9 ghim', '9 clips'),
            hint: B('Cuộn dây không lõi vẫn tự hút được 1 ghim. Cần lấy 9 trừ 1 để ra phần tăng thêm nhờ lõi sắt.',
              'The coreless coil already holds 1 clip. Subtract 1 from 9 to find the extra clips from the core.') },
          { text: B('7 ghim', '7 clips'),
            hint: B('7 ghim là kết quả ở 2 pin có lõi sắt, không phải hiệu ở 3 pin.',
              '7 clips is the 2-cell cored value, not the difference at 3 cells.') },
          { text: B('3 ghim', '3 clips'),
            hint: B('3 là số pin, không phải hiệu số ghim giữa 9 và 1.',
              '3 is the number of cells, not the difference between 9 and 1.') }
        ],
        correct: 0,
        proof: B('Ở 3 pin, hiệu số ghim giữa có lõi sắt và không lõi là 9 − 1 = 8 ghim.',
          'At 3 cells, the difference between iron core and no core is 9 - 1 = 8 clips.')
      },
      {
        id: 'xp-em-nonlin',
        question: B('Nhìn biểu đồ kết quả giả sử (30 vòng, có lõi sắt): 1 pin hút 4 ghim, 2 pin hút 7 ghim, 3 pin hút 9 ghim. Nhận xét nào đúng?',
          'Look at the illustrative chart (30 turns, iron core): 1 cell holds 4 clips, 2 cells hold 7, 3 cells hold 9. Which statement is correct?'),
        draw: function () {
          var s = T(200, 26, '30 vòng · Có lõi sắt · Mạch đóng', '30 turns · Iron core · Closed', { size: 18, weight: 700, fill: INK, anchor: 'middle' });
          var data = [[1, 4], [2, 7], [3, 9]];
          var baseY = 204;
          s += '<line x1="64" y1="' + baseY + '" x2="346" y2="' + baseY + '" stroke="' + INK + '" stroke-width="2.5"/>';
          for (var i = 0; i < data.length; i++) {
            var x = 94 + i * 92;
            var h = data[i][1] * 11;
            var y = baseY - h;
            s += '<rect data-bar-cells="' + data[i][0] + '" data-bar-clips="' + data[i][1] + '" x="' + x + '" y="' + y + '" width="48" height="' + h + '" rx="4" fill="#0f766e"/>';
            s += T(x + 24, y - 24, data[i][1] + ' ghim', data[i][1] + ' clips', { size: 18, weight: 700, fill: INK, anchor: 'middle' });
            s += T(x + 24, baseY + 24, data[i][0] + ' pin', data[i][0] + (data[i][0] === 1 ? ' cell' : ' cells'), { size: 18, weight: 700, fill: MUTED, anchor: 'middle' });
          }
          return svg(400, 260, s);
        },
        alt: B('Biểu đồ cột số ghim hút được với 30 vòng có lõi sắt: 1 pin được 4 ghim, 2 pin được 7 ghim, 3 pin được 9 ghim.',
          'Bar chart of clips attracted with 30 turns and iron core: 1 cell gives 4 clips, 2 cells give 7, 3 cells give 9.'),
        options: [
          { text: B('Tăng pin làm hút mạnh hơn nhưng mức tăng giảm dần, không tăng mãi', 'More cells pull harder with smaller gains each step, not forever') },
          { text: B('Số ghim tăng đều đặn gấp đôi khi gấp đôi số pin', 'Clips always double whenever the number of cells doubles'),
            hint: B('1 pin được 4 ghim; nếu gấp đôi thì 2 pin phải được 8 ghim, nhưng thực tế bảng chỉ lên 7 ghim.',
              '1 cell gives 4 clips; doubling would give 8 at 2 cells, but the table shows 7.') },
          { text: B('Tăng pin làm số ghim giảm đi vì dây dẫn nóng lên ngay', 'More cells reduce clips immediately because the wire heats up'),
            hint: B('Từ 1 lên 3 pin, số ghim vẫn tăng (4 → 7 → 9), chỉ là mức tăng chậm dần.',
              'From 1 to 3 cells, clips still increase (4 -> 7 -> 9), just at a slower rate.') },
          { text: B('Số ghim không đổi theo số pin mà chỉ phụ thuộc vào lõi sắt', 'Clips do not change with cell count, only with the iron core'),
            hint: B('Khi giữ nguyên lõi sắt, đổi từ 1 pin lên 3 pin làm số ghim tăng từ 4 lên 9.',
              'With the same iron core, going from 1 to 3 cells raises clips from 4 to 9.') }
        ],
        correct: 0,
        proof: B('Mức tăng từ 1→2 pin là 7 − 4 = 3 ghim, từ 2→3 pin còn 9 − 7 = 2 ghim; tăng pin giúp mạnh hơn nhưng không tăng mãi.',
          'Gain from 1 to 2 cells is 7 - 4 = 3 clips, and from 2 to 3 cells is 9 - 7 = 2 clips; pull grows with diminishing returns.')
      }
    ],
    done: B('Nam châm điện cần dòng điện để tạo từ trường, lõi sắt giúp tăng mạnh lực hút, và ngắt công tắc sẽ tắt lực hút ngay lập tức.',
      'An electromagnet needs electric current to work, an iron core greatly boosts its pull, and opening the switch turns it off at once.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);
