/* Widget p8-boot-studs/lab: two predict-then-see games about football boot studs and pressure.
 * All cases use made-up scenarios for practice.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b', BLUE = '#2563eb',
    SOLE = '#e2e8f0', STUD = '#ea580c', SOIL = '#d6b892', HARD = '#cbd5e1',
    GRASS = '#16a34a', RED = '#dc2626', GREEN = '#15803d';

  function q(vi, en) { return { vi: vi, en: en }; }
  function t(x, y, vi, en, opts) { return KL.svg.t(x, y, vi, en, opts); }

  function rect(x, y, w, h, fill, stroke, sw, rx) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + '/>';
  }
  function path(d, stroke, sw, extra) {
    return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' + (extra || '') + '/>';
  }
  function dot(x, y, r, fill, stroke) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.4"' : '') + '/>';
  }

  /* Side-view football boot: blue upper, dark grey border, thick off-white sole, orange studs/turf nubs */
  function boot(x, y, s, opts) {
    opts = opts || {};
    s = s || 1;
    var laceCol = opts.lace || '#ffffff';
    var upper = '<path d="M-46,-28 L-14,-28 L-2,-10 L46,-4 C52,-2 52,6 46,8 L-48,8 Z" fill="' + BLUE + '" stroke="' + LINE + '" stroke-width="2" stroke-linejoin="round"/>';
    var laces = path('M-10,-22 L-2,-18 M-5,-16 L3,-12 M0,-10 L8,-7', laceCol, 2.4, ' stroke-linecap="round"');
    var sole = rect(-48, 8, 96, 8, SOLE, LINE, 1.8, 3);
    var studs = '';
    if (opts.kind === 'turf') {
      for (var gx = -42; gx <= 40; gx += 9) {
        studs += rect(gx, 16, 5, 5, STUD, '#9a3412', 1, 1);
      }
    } else if (opts.kind === 'narrow') {
      [-38, -20, 4, 24, 38].forEach(function (sx) {
        studs += '<polygon points="' + (sx - 3) + ',16 ' + (sx + 3) + ',16 ' + (sx + 1.5) + ',29 ' + (sx - 1.5) + ',29" fill="' + STUD + '" stroke="#9a3412" stroke-width="1.2"/>';
      });
    } else if (opts.kind === 'wide') {
      [-38, -18, 6, 26, 40].forEach(function (sx) {
        studs += '<polygon points="' + (sx - 6) + ',16 ' + (sx + 6) + ',16 ' + (sx + 5) + ',26 ' + (sx - 5) + ',26" fill="' + STUD + '" stroke="#9a3412" stroke-width="1.2"/>';
      });
    } else if (opts.kind === 'half') {
      [-38, 12, 38].forEach(function (sx) {
        studs += '<polygon points="' + (sx - 4.5) + ',16 ' + (sx + 4.5) + ',16 ' + (sx + 3) + ',29 ' + (sx - 3) + ',29" fill="' + STUD + '" stroke="#9a3412" stroke-width="1.2"/>';
      });
    } else {
      [-38, -20, 4, 24, 38].forEach(function (sx) {
        studs += '<polygon points="' + (sx - 4.5) + ',16 ' + (sx + 4.5) + ',16 ' + (sx + 3) + ',29 ' + (sx - 3) + ',29" fill="' + STUD + '" stroke="#9a3412" stroke-width="1.2"/>';
      });
    }
    var tag = opts.heelTag ? rect(-46, -20, 12, 8, '#facc15', '#854d0e', 1.2, 2) : '';
    return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">' + upper + laces + tag + sole + studs + '</g>';
  }

  /* Soft soil strip with grass blades */
  function softGround(x, y, w, h) {
    var g = rect(x, y, w, h, SOIL, '#92400e', 1.6, 4);
    for (var gx = x + 10; gx < x + w - 8; gx += 18) {
      g += path('M' + gx + ',' + y + ' L' + (gx - 3) + ',' + (y - 7) + ' M' + (gx + 3) + ',' + y + ' L' + (gx + 6) + ',' + (y - 6), GRASS, 1.8, ' stroke-linecap="round"');
    }
    return g;
  }

  /* Hard pitch strip with sparse diagonal hatches */
  function hardGround(x, y, w, h) {
    var g = rect(x, y, w, h, HARD, LINE, 1.6, 4);
    for (var hx = x + 12; hx < x + w - 10; hx += 22) {
      g += path('M' + hx + ',' + (y + h - 2) + ' L' + (hx + 10) + ',' + (y + 2), SLATE, 1.3);
    }
    return g;
  }

  /* Red downward force arrow */
  function forceArrow(x, y1, y2) {
    return path('M' + x + ',' + y1 + ' V' + (y2 - 8), RED, 3.2, ' stroke-linecap="round"') +
      '<polygon points="' + x + ',' + y2 + ' ' + (x - 6) + ',' + (y2 - 10) + ' ' + (x + 6) + ',' + (y2 - 10) + '" fill="' + RED + '"/>';
  }

  var DRAW = {
    rect: rect, path: path, dot: dot, boot: boot,
    softGround: softGround, hardGround: hardGround, forceArrow: forceArrow
  };

  /* ---------- Two games ---------- */
  var GAMES = [
    {
      id: 'g1',
      task: 'p8gn-t1',
      name: q('Đinh lún nông hơn hay sâu hơn?', 'Do studs sink shallower or deeper?'),
      picks: [
        q('Nông hơn', 'Shallower'),
        q('Gần như vẫn thế', 'Much the same'),
        q('Sâu hơn', 'Deeper')
      ],
      cases: [
        {
          id: 'c0', kind: 'lace', answer: 1,
          label: q('Đổi dây trắng sang vàng', 'Swap white laces to yellow'),
          prompt: q('Mẫu giả sử: cùng bạn mang đôi 12 đinh đứng yên trên sân đất ẩm. Thay dây giày trắng bằng dây vàng.',
            'Baseline: same player in 12-stud boots standing on damp soil. Swap white laces for yellow laces.'),
          why: q('Đổi màu dây giày không đổi lực ép, diện tích chạm hay độ cứng mặt đất nên đinh lún gần như vẫn thế.',
            'Changing lace colour alters neither pressing force, contact area, nor soil firmness, so depth stays similar.')
        },
        {
          id: 'c1', kind: 'turf', answer: 0,
          label: q('Đổi sang đôi 71 gai', 'Switch to 71 short studs'),
          prompt: q('Mẫu giả sử: cùng bạn đứng trên sân đất ẩm. Đổi đôi 12 đinh sang đôi 71 gai cùng cỡ đầu.',
            'Baseline: same player on damp soil. Switch from 12 studs to 71 short studs of the same tip size.'),
          why: q('Cùng lực ép mà diện tích chạm tăng mạnh nên áp suất nhỏ đi và gai lún nông hơn.',
            'Same force spread across a much larger contact area lowers pressure, so studs sink shallower.')
        },
        {
          id: 'c2', kind: 'dry', answer: 0,
          label: q('Sân phơi nắng khô cứng', 'Pitch dries hard in sun'),
          prompt: q('Mẫu giả sử: cùng bạn mang đôi 12 đinh. Sân đất ẩm được phơi nắng nhiều ngày nên khô cứng lại.',
            'Baseline: same player in 12-stud boots. The damp soil pitch dries hard under the sun.'),
          why: q('Đất khô cứng khó biến dạng hơn nhiều dù lực ép và diện tích chạm không đổi nên đinh lún nông hơn.',
            'Hard, dry soil resists sinking even with the same force and area, so studs sink shallower.')
        },
        {
          id: 'c3', kind: 'pack', answer: 2,
          label: q('Đeo thêm ba lô nặng', 'Wear a heavy backpack'),
          prompt: q('Mẫu giả sử: cùng bạn mang đôi 12 đinh trên sân đất ẩm. Đeo thêm ba lô nặng trên lưng.',
            'Baseline: same player in 12-stud boots on damp soil. Put on a heavy backpack.'),
          why: q('Lực ép xuống tăng trong khi diện tích chạm không đổi nên áp suất lớn hơn và đinh lún sâu hơn.',
            'Pressing force increases over the same contact area, raising pressure so studs sink deeper.')
        },
        {
          id: 'c4', kind: 'narrow', answer: 2,
          label: q('Đinh nhỏ đầu hơn', 'Narrower stud tips'),
          prompt: q('Mẫu giả sử: cùng bạn trên sân đất ẩm. Đổi sang đôi cũng 12 đinh nhưng đầu đinh nhỏ hơn.',
            'Baseline: same player on damp soil. Switch to another 12-stud pair with narrower tips.'),
          why: q('Cùng lực ép mà diện tích chạm nhỏ hơn nên áp suất tăng và đinh lún sâu hơn.',
            'Same pressing force on a smaller contact area raises pressure, so studs sink deeper.')
        },
        {
          id: 'c5', kind: 'tag', answer: 1,
          label: q('Dán nhãn nhỏ ở gót', 'Small sticker on heel'),
          prompt: q('Mẫu giả sử: cùng bạn mang đôi 12 đinh trên sân đất ẩm. Dán thêm miếng nhãn giấy nhỏ lên gót giày.',
            'Baseline: same player in 12-stud boots on damp soil. Stick a tiny paper label on the heel.'),
          why: q('Miếng nhãn rất nhẹ, gần như không đổi lực ép hay diện tích chạm nên đinh lún gần như vẫn thế.',
            'A tiny paper label barely changes force or contact area, so depth stays much the same.')
        }
      ]
    },
    {
      id: 'g2',
      task: 'p8gn-t2',
      name: q('Đổi vậy là đụng tới thứ nào?', 'Which factor does this change?'),
      picks: [
        q('Lực ép xuống', 'Pressing force'),
        q('Diện tích chạm', 'Contact area'),
        q('Độ cứng mặt sân', 'Pitch hardness')
      ],
      cases: [
        {
          id: 's0', kind: 'heavier', answer: 0,
          label: q('Bạn nặng hơn mang thử', 'Heavier player tries boots'),
          prompt: q('Một bạn nặng hơn mang thử đúng đôi giày đó đứng trên cùng mặt sân.',
            'A heavier player tries the exact same pair of boots on the same pitch.'),
          why: q('Người nặng hơn làm trọng lượng và lực ép xuống sân tăng lên.',
            'A heavier player increases weight and pressing force on the pitch.')
        },
        {
          id: 's1', kind: 'roller', answer: 2,
          label: q('Xe lu lăn cho đất chặt', 'Roller compacts soil'),
          prompt: q('Xe lu lăn qua sân đất cho nền đất nén chặt và cứng lại.',
            'A roller rolls over the soil pitch to pack the ground firm and hard.'),
          why: q('Nén chặt nền đất làm tăng độ cứng mặt sân, không đổi người hay giày.',
            'Compacting the ground changes pitch hardness, not the player or boots.')
        },
        {
          id: 's2', kind: 'till', answer: 2,
          label: q('Xới tơi lớp đất mặt', 'Loosen top soil layer'),
          prompt: q('Thợ chăm sân xới tơi lớp đất trên cùng cho mặt sân mềm hơn.',
            'Groundskeepers loosen the top soil layer to make the pitch softer.'),
          why: q('Xới tơi đất làm giảm độ cứng mặt sân, giữ nguyên lực ép và đế giày.',
            'Loosening soil changes pitch hardness while force and sole stay the same.')
        },
        {
          id: 's3', kind: 'add4', answer: 1,
          label: q('Gắn thêm 4 đinh mỗi đế', 'Add 4 studs per sole'),
          prompt: q('Gắn thêm 4 cây đinh giống hệt vô mỗi đế giày.',
            'Attach 4 extra matching studs onto each boot sole.'),
          why: q('Thêm đinh làm tổng diện tích chạm dưới đế giày tăng lên.',
            'Adding studs increases total contact area under the boot sole.')
        },
        {
          id: 's4', kind: 'wider', answer: 1,
          label: q('Thay đinh đầu to hơn', 'Swap to wider stud tips'),
          prompt: q('Thay bộ đinh đầu nhỏ bằng bộ đinh có đầu to hơn cùng số lượng.',
            'Replace narrow-tip studs with the same number of wider-tip studs.'),
          why: q('Đầu đinh to hơn làm tăng diện tích chạm của đế giày xuống sân.',
            'Wider stud tips increase the boot’s contact area on the ground.')
        },
        {
          id: 's5', kind: 'rice', answer: 0,
          label: q('Ôm thêm bao gạo', 'Hold a rice sack'),
          prompt: q('Bạn mang nguyên đôi giày đó và ôm thêm một bao gạo khi đứng.',
            'The same player wears the same boots while holding a sack of rice.'),
          why: q('Ôm thêm bao gạo làm tổng trọng lượng và lực ép xuống sân tăng lên.',
            'Holding a rice sack increases total weight and pressing force down.')
        }
      ]
    }
  ];

  var NEED = 4;

  function drawScene(gi, c, revealed) {
    var b = '<rect width="400" height="280" rx="16" fill="#f1f5f9"/>';
    if (gi === 0) {
      var groundY = 126;
      if (c.kind === 'dry') {
        b += hardGround(38, groundY, 324, 24);
      } else {
        b += softGround(38, groundY, 324, 24);
      }
      var sink = revealed ? (c.answer === 0 ? 3 : c.answer === 2 ? 14 : 8) : 0;
      var bootY = groundY - 29 + sink;
      if (c.kind === 'lace') {
        b += boot(200, bootY, 1.1, { lace: '#facc15' });
      } else if (c.kind === 'turf') {
        b += boot(200, bootY + 8, 1.1, { kind: 'turf' });
      } else if (c.kind === 'pack') {
        b += rect(178, 22, 44, 34, '#f97316', '#9a3412', 1.8, 6) +
          forceArrow(200, 56, 78) + boot(200, bootY, 1.1);
      } else if (c.kind === 'narrow') {
        b += boot(200, bootY, 1.1, { kind: 'narrow' });
      } else if (c.kind === 'tag') {
        b += boot(200, bootY, 1.1, { heelTag: true });
      } else {
        b += boot(200, bootY, 1.1);
      }
      b += t(200, 192, c.label.vi, c.label.en, { size: 22, weight: 700, fill: INK });
      if (revealed) {
        var rVi = c.answer === 0 ? 'Lún nông hơn' : c.answer === 2 ? 'Lún sâu hơn' : 'Gần như vẫn thế';
        var rEn = c.answer === 0 ? 'Shallower' : c.answer === 2 ? 'Deeper' : 'Much the same';
        var col = c.answer === 0 ? BLUE : c.answer === 2 ? RED : SLATE;
        b += '<g class="found">' + t(200, 244, rVi, rEn, { size: 22, weight: 800, fill: col }) + '</g>';
      } else {
        b += t(200, 244, 'Đinh lún ra sao ?', 'How deep ?', { size: 22, weight: 800, fill: RED });
      }
      return b;
    }

    /* Game 2: Which factor does this change? */
    if (c.kind === 'heavier') {
      b += forceArrow(180, 32, 82) + forceArrow(220, 32, 82) + boot(200, 114, 1.0) + softGround(56, 140, 288, 16);
    } else if (c.kind === 'roller') {
      b += rect(148, 52, 84, 48, '#f59e0b', '#92400e', 1.8, 6) +
        dot(246, 102, 22, '#64748b', LINE) + hardGround(56, 128, 288, 24);
    } else if (c.kind === 'till') {
      b += path('M170,48 L194,116 M200,48 L200,116 M230,48 L206,116', LINE, 2.6, ' stroke-linecap="round"') +
        softGround(56, 124, 288, 26);
    } else if (c.kind === 'add4') {
      b += boot(200, 96, 1.15, { kind: 'turf' }) + softGround(56, 136, 288, 18);
    } else if (c.kind === 'wider') {
      b += boot(200, 96, 1.15, { kind: 'wide' }) + softGround(56, 136, 288, 18);
    } else {
      b += rect(166, 28, 68, 42, '#fef3c7', '#92400e', 1.8, 12) +
        forceArrow(200, 72, 92) + boot(200, 120, 0.95) + softGround(56, 144, 288, 14);
    }
    b += t(200, 192, c.label.vi, c.label.en, { size: 22, weight: 700, fill: INK });
    if (revealed) {
      var g2Vi = c.answer === 0 ? 'Lực ép xuống' : c.answer === 1 ? 'Diện tích chạm' : 'Độ cứng mặt sân';
      var g2En = c.answer === 0 ? 'Pressing force' : c.answer === 1 ? 'Contact area' : 'Pitch hardness';
      var g2Col = c.answer === 0 ? RED : c.answer === 1 ? BLUE : GREEN;
      b += '<g class="found">' + t(200, 244, g2Vi, g2En, { size: 22, weight: 800, fill: g2Col }) + '</g>';
    } else {
      b += t(200, 244, 'Đụng tới thứ nào ?', 'Which factor ?', { size: 22, weight: 800, fill: RED });
    }
    return b;
  }

  function mount(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    var mode = 0, idx = 0;
    var won = [{}, {}], lock = [{}, {}], shown = [{}, {}];

    var modeRow = h('div.wk-seg', { 'data-role': 'mode' });
    var caseRow = h('div.wk-seg', { 'data-role': 'case' });
    var pickRow = h('div.wk-seg', { 'data-role': 'pick' });
    var pic = KL.svg.create(400, 280, { alt: q('Phòng thử đinh giày đá banh và áp suất', 'Football boot studs and pressure lab') });
    pic.setAttribute('data-role', 'picture');
    var msg = h('div.wk-msg', { 'data-role': 'msg' });

    var modeBtns = GAMES.map(function (g, i) {
      var b = h('button', { type: 'button', 'data-value': String(i), onclick: function () { mode = i; idx = 0; render(); } }, [bi(g.name)]);
      modeRow.appendChild(b);
      return b;
    });
    var caseBtns = [0, 1, 2, 3, 4, 5].map(function (i) {
      var b = h('button', { type: 'button', 'data-value': String(i), onclick: function () { idx = i; render(); } }, [bi(q('Ca ' + (i + 1), 'Case ' + (i + 1)))]);
      caseRow.appendChild(b);
      return b;
    });
    var pickBtns = [0, 1, 2].map(function (i) {
      var b = h('button', { type: 'button', 'data-value': String(i), onclick: function () { choose(i); } });
      pickRow.appendChild(b);
      return b;
    });

    host.appendChild(modeRow);
    host.appendChild(caseRow);
    host.appendChild(pic);
    host.appendChild(pickRow);
    host.appendChild(msg);

    function score(g) { return Object.keys(won[g]).length; }

    function marks(g, id, ok) {
      if (ok) {
        won[g][id] = true;
        delete lock[g][id];
      } else {
        lock[g][id] = true;
      }
    }

    function unlockOthers(g, keepId) {
      var any = false;
      Object.keys(lock[g]).forEach(function (k) {
        if (k !== keepId) { delete lock[g][k]; any = true; }
      });
      return any;
    }

    function setMsg(vi, en) {
      clear(msg).appendChild(bi(q(vi, en)));
    }

    function choose(p) {
      var g = GAMES[mode], c = g.cases[idx], id = c.id;
      if (won[mode][id]) {
        setMsg('Ca này đã xong (' + score(mode) + '/' + NEED + '). Chọn ca khác nhé.',
          'Case done (' + score(mode) + '/' + NEED + '). Pick another case.');
        return;
      }
      if (lock[mode][id]) {
        setMsg('Ca này đã hiện kết quả. Thử ca khác trước để mở lại nhé.',
          'Result already shown. Try another case first to reopen this one.');
        return;
      }
      shown[mode][id] = true;
      var ok = (p === c.answer);
      marks(mode, id, ok);
      var reopened = false;
      if (ok) {
        reopened = unlockOthers(mode, id);
      } else {
        var remaining = g.cases.filter(function (x) { return !won[mode][x.id] && !lock[mode][x.id]; });
        if (remaining.length === 0 && score(mode) < NEED) {
          Object.keys(lock[mode]).forEach(function (k) { delete lock[mode][k]; });
          reopened = true;
        }
      }
      if (score(mode) >= NEED && ctx && ctx.done) ctx.done(g.task);
      render();
      if (ok) {
        var extraVi = reopened ? ' Ca sai trước đã mở lại.' : '';
        var extraEn = reopened ? ' Earlier missed cases reopened.' : '';
        setMsg('Chuẩn! (' + score(mode) + '/' + NEED + ') ' + c.why.vi + extraVi,
          'Spot on! (' + score(mode) + '/' + NEED + ') ' + c.why.en + extraEn);
      } else if (reopened) {
        setMsg('Chưa khớp. ' + c.why.vi + ' Các ca chưa trúng đã mở lại, con bấm thử lại nhé.',
          'Not a match. ' + c.why.en + ' Unsolved cases have reopened, try again.');
      } else {
        setMsg('Chưa khớp. ' + c.why.vi + ' Thử ca khác rồi quay lại nhé.',
          'Not a match. ' + c.why.en + ' Try another case then come back.');
      }
    }

    function render() {
      var g = GAMES[mode], c = g.cases[idx], id = c.id;
      modeBtns.forEach(function (b, i) { b.setAttribute('aria-pressed', i === mode ? 'true' : 'false'); });
      caseBtns.forEach(function (b, i) {
        var cid = g.cases[i].id;
        b.setAttribute('aria-pressed', i === idx ? 'true' : 'false');
        b.setAttribute('data-mark', won[mode][cid] ? 'ok' : lock[mode][cid] ? 'lock' : '');
      });
      pickBtns.forEach(function (b, i) {
        clear(b).appendChild(bi(g.picks[i]));
      });
      var isShown = !!(shown[mode][id] && (won[mode][id] || lock[mode][id]));
      pic.innerHTML = drawScene(mode, c, isShown);
      if (!isShown) {
        setMsg(c.prompt.vi + ' (' + score(mode) + '/' + NEED + ')',
          c.prompt.en + ' (' + score(mode) + '/' + NEED + ')');
      } else if (lock[mode][id]) {
        setMsg('Ca này đã hiện kết quả. ' + c.why.vi,
          'Result already shown. ' + c.why.en);
      }
    }

    render();
  }

  mount.model = { GAMES: GAMES, NEED: NEED, draw: DRAW };
  KL.registerWidget('p8-boot-studs/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
