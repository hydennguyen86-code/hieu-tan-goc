/* Widgets for p8-roller-door — Cửa cuốn kéo tay: hai trò đoán trước kết quả */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', GREEN = '#15803d', BLUE = '#1d4ed8', RED = '#dc2626',
    AMBER = '#f59e0b', GOLD = '#facc15', SLATE = '#64748b',
    SKY = '#e0f2fe', LINE = '#334155', STEEL = '#cbd5e1', DARK = '#475569',
    ORANGE = '#f97316', SURF = '#0284c7';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|kg|N|lần|câu|vòng)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|kg|N|times?|cases?|turns?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function bi(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: 22, weight: 700, fill: fill || INK });
  }
  function r1(n) { return Math.round(n * 10) / 10; }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + (extra || '') + '/>';
  }
  function dot(x, y, r, fill, stroke) {
    return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.4"' : '') + '/>';
  }
  function path(d, stroke, w, more) {
    return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>';
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || SURF, w || 5); }

  function coil(x, y, w, turns, broken) {
    var out = '', step = w / turns;
    for (var i = 0; i < turns; i++) {
      if (broken && i === Math.floor(turns / 2)) continue;
      out += rect(x + i * step, y - 6, step * 0.72, 12, ORANGE, '#c2410c', 1.2, 2);
    }
    return out;
  }

  function doorScene(opts) {
    var o = opts || {};
    var out = rect(14, 16, 372, 148, '#f8fafc', SLATE, 2, 10);
    /* Two vertical rails */
    out += rect(108, 36, 8, 120, o.leftShiny ? '#e2e8f0' : DARK, INK, 1.3, 2);
    out += rect(284, 36, 8, 120, o.rightDust ? '#a16207' : DARK, INK, 1.3, 2);
    /* High shaft and center bracket */
    out += rect(96, 34, 208, 8, LINE, INK, 1.2, 3);
    out += rect(196, 26, 8, 22, DARK, INK, 1.2, 2);
    /* Two orange torsion springs */
    out += coil(118, 38, 72, o.open ? 5 : 9, o.broken);
    out += coil(210, 38, 72, o.open ? 5 : 9, false);
    /* Door slats */
    var slatFill = o.alu ? '#e0f2fe' : (o.paint ? '#bfdbfe' : STEEL);
    var topY = 48, botY = o.open ? 78 : (o.half ? 104 : 146);
    out += rect(116, topY, 168, botY - topY, slatFill, LINE, 1.6, 2);
    for (var y = topY + 12; y < botY - 6; y += 12) {
      out += path('M116,' + y + ' H284', SLATE, 1.3);
    }
    /* Bottom bar & handle */
    out += rect(116, botY - 6, 168, 8, DARK, INK, 1.4, 2);
    out += rect(184, botY - 4, 32, 4, '#f8fafc', INK, 1.1, 1);

    if (o.grease) {
      out += dot(112, 74, 4, AMBER) + dot(288, 74, 4, AMBER) + dot(154, 38, 4, AMBER);
    }
    if (o.grit) {
      out += dot(112, 92, 3.5, '#92400e') + dot(112, 114, 3.5, '#92400e') + dot(288, 96, 3.5, '#92400e') + dot(288, 120, 3.5, '#92400e');
    }
    if (o.lock) {
      out += rect(248, botY - 14, 16, 12, GOLD, INK, 1.3, 2);
    }
    if (o.drop) {
      out += go(200, 108, 200, 148, RED, 5);
    }
    if (o.still) {
      out += go(76, 104, 76, 74, GREEN, 4) + go(324, 74, 324, 104, BLUE, 4);
    }
    if (o.stripe) {
      out += path('M124,33 L134,43 M140,33 L150,43 M156,33 L166,43 M172,33 L182,43', '#ffffff', 2.2);
    }
    if (o.bigRoll) {
      out += dot(200, 44, 22, STEEL, LINE) + dot(200, 44, 14, '#e2e8f0', LINE) + dot(200, 44, 6, DARK);
    }
    return out;
  }

  function badge(vi, en, fill, bg) {
    return rect(12, 174, 376, 62, bg || '#f8fafc', fill || SLATE, 2, 10) + lab(200, 198, vi, en, fill || INK);
  }

  function drawG1(c, revealed) {
    var pic = doorScene(c.scene);
    if (!revealed) {
      return card(pic + badge(c.pre.vi, c.pre.en, BLUE, '#eff6ff'), 248);
    }
    var col = c.answer === 0 ? GREEN : (c.answer === 2 ? RED : SLATE);
    var bg = c.answer === 0 ? '#f0fdf4' : (c.answer === 2 ? '#fef2f2' : '#f8fafc');
    var mark = '<g class="found">' + badge(c.post.vi, c.post.en, col, bg) + '</g>';
    return card(pic + mark, 248);
  }

  function drawG2(c, revealed) {
    var pic = doorScene(c.scene);
    if (!revealed) {
      return card(pic + badge(c.pre.vi, c.pre.en, BLUE, '#eff6ff'), 248);
    }
    var mark = '<g class="found">' + badge(c.post.vi, c.post.en, GREEN, '#f0fdf4') + '</g>';
    return card(pic + mark, 248);
  }

  var G1_OPTS = [
    bi('Nhẹ tay hơn', 'Easier to push'),
    bi('Gần như vẫn thế', 'About the same'),
    bi('Nặng tay hơn', 'Harder to push')
  ];

  var GAMES = [
    {
      id: 'g1',
      task: 'p8cu-t1',
      name: bi('Đẩy cửa nhẹ tay hơn hay nặng tay hơn?', 'Easier or harder to push up?'),
      draw: drawG1,
      cases: [
        {
          id: 'g1-1', answer: 0, scene: { grease: true },
          ask: bi('Giả sử ở cửa mẫu đang đóng, thợ bôi mỡ vào ray và lò xo. Đẩy cửa lên sẽ thế nào?', 'In the assumed closed door, a technician greases the rails and springs. How does pushing up feel?'),
          pre: bi('bôi mỡ ray và lò xo', 'grease rails & springs'),
          post: bi('nhẹ tay hơn', 'easier to push'),
          why: bi('Bôi mỡ làm giảm ma sát giữa nan với ray và giữa các vòng lò xo nên lực tay cần đẩy giảm đi.', 'Grease reduces friction in the rails and between spring coils, so less hand push is needed.'),
          opts: G1_OPTS
        },
        {
          id: 'g1-2', answer: 2, scene: { broken: true },
          ask: bi('Giả sử ở cửa mẫu đang đóng, một trong hai lò xo bị gãy. Đẩy cửa lên sẽ thế nào?', 'In the assumed closed door, one of the two springs snaps. How does pushing up feel?'),
          pre: bi('gãy một lò xo', 'one spring snapped'),
          post: bi('nặng tay hơn hẳn', 'much harder to push'),
          why: bi('Mất một nửa lực đỡ của lò xo thì tay phải gánh thêm một phần lớn trọng lượng tấm cửa.', 'Losing half the spring support forces your hand to carry a huge share of the door weight.'),
          opts: G1_OPTS
        },
        {
          id: 'g1-3', answer: 2, scene: { grit: true },
          ask: bi('Giả sử ở cửa mẫu đang đóng, cát và gỉ kẹt đầy trong hai ray. Đẩy cửa lên sẽ thế nào?', 'In the assumed closed door, grit and rust pack both rails. How does pushing up feel?'),
          pre: bi('cát, gỉ kẹt đầy ray', 'grit & rust in rails'),
          post: bi('nặng tay hơn', 'harder to push'),
          why: bi('Cát và gỉ làm tăng mạnh ma sát cản chuyển động trượt của các nan trong ray nên đẩy lên nặng hơn.', 'Grit and rust sharply increase rail friction resisting the slats, making the door harder to push.'),
          opts: G1_OPTS
        },
        {
          id: 'g1-4', answer: 1, scene: { paint: true },
          ask: bi('Giả sử ở cửa mẫu, người ta sơn đổi màu với lớp sơn mỏng như cũ. Đẩy cửa lên sẽ thế nào?', 'In the assumed door, the paint colour changes using the same thin coat. How does pushing up feel?'),
          pre: bi('đổi màu sơn mỏng', 'new thin paint coat'),
          post: bi('gần như vẫn thế', 'about the same'),
          why: bi('Đổi màu với lớp sơn mỏng như cũ không làm thay đổi đáng kể trọng lượng, lực lò xo hay ma sát.', 'Changing colour with the same thin coat barely alters weight, spring lift, or friction.'),
          opts: G1_OPTS
        },
        {
          id: 'g1-5', answer: 1, scene: { lock: true },
          ask: bi('Giả sử ở cửa mẫu, thay ổ khoá mới có khối lượng bằng đúng ổ cũ. Đẩy cửa lên sẽ thế nào?', 'In the assumed door, the lock is replaced by a new one of equal mass. How does pushing up feel?'),
          pre: bi('thay ổ khoá bằng nặng', 'same-weight new lock'),
          post: bi('gần như vẫn thế', 'about the same'),
          why: bi('Tổng trọng lượng tấm cửa không đổi và lò xo, ray giữ nguyên nên lực đẩy gần như không đổi.', 'Total door weight stays the same along with springs and rails, so push force barely changes.'),
          opts: G1_OPTS
        },
        {
          id: 'g1-6', answer: 0, scene: { alu: true },
          ask: bi('Giả sử ở cửa mẫu, thay nan thép bằng nan nhôm cùng cỡ, nhẹ hơn một chút. Đẩy cửa lên sẽ thế nào?', 'In the assumed door, steel slats are swapped for slightly lighter aluminium slats of the same size. Pushing up?'),
          pre: bi('đổi nan nhôm nhẹ hơn', 'lighter aluminium slats'),
          post: bi('nhẹ tay hơn', 'easier to push'),
          why: bi('Trọng lượng phần cửa treo giảm xuống trong khi lực đỡ lò xo giữ nguyên nên đẩy cửa lên nhẹ hơn.', 'Hanging weight decreases while spring support stays the same, so pushing the door up feels lighter.'),
          opts: G1_OPTS
        }
      ]
    },
    {
      id: 'g2',
      task: 'p8cu-t2',
      name: bi('Dấu này nói gì?', 'What does this clue say?'),
      draw: drawG2,
      cases: [
        {
          id: 'g2-1', answer: 1, scene: { half: true, still: true },
          ask: bi('Buông tay ở nửa chừng mà tấm cửa cuốn đứng yên tại chỗ. Dấu này nói gì?', 'Letting go halfway leaves the roller door standing still. What does this clue say?'),
          pre: bi('nửa chừng đứng yên', 'stays still halfway'),
          post: bi('lò xo đỡ vừa đủ', 'springs balance load'),
          why: bi('Tác dụng làm quay của lò xo đang gần cân bằng với trọng lượng phần cửa treo nên cửa đứng yên.', 'The springs’ upward turning effect nearly balances the hanging door’s weight, holding it still.'),
          opts: [
            bi('Tấm cửa đã mất hết khối lượng', 'The door has lost all its mass'),
            bi('Lò xo đỡ vừa đủ phần cửa đang treo', 'Springs just balance the hanging weight'),
            bi('Cả hai lò xo bên trên đã gãy đôi', 'Both springs above have snapped in half')
          ]
        },
        {
          id: 'g2-2', answer: 0, scene: { half: true, drop: true },
          ask: bi('Vừa buông tay ở nửa chừng, tấm cửa lập tức tụt nhanh xuống nền. Dấu này nói gì?', 'Letting go halfway makes the door drop quickly to the floor. What does this clue say?'),
          pre: bi('buông tay tụt nhanh', 'drops fast on release'),
          post: bi('lò xo đỡ không đủ', 'springs too weak'),
          why: bi('Lực đỡ của lò xo yếu hơn nhiều so với trọng lượng phần cửa treo nên trọng lực kéo cửa tụt xuống.', 'Spring support is far weaker than the hanging weight, so gravity pulls the door down rapidly.'),
          opts: [
            bi('Lò xo đỡ không đủ trọng lượng cửa', 'Springs do not support enough weight'),
            bi('Lò xo đang kéo quá mạnh lên trên', 'Springs are pulling way too hard upward'),
            bi('Hai ray đang kẹt cứng không trượt nổi', 'Both rails are jammed completely tight')
          ]
        },
        {
          id: 'g2-3', answer: 0, scene: { stripe: true },
          ask: bi('Vệt sơn kẻ thẳng dọc lò xo lúc tháo rời giờ xoắn thành đường kẹo cây khi cửa đóng. Dấu này nói gì?', 'A paint line straight when unwound now spirals like a candy cane when the door is closed. What does it show?'),
          pre: bi('vệt sơn xoắn nhiều vòng', 'paint stripe spiralled'),
          post: bi('lò xo đang xoắn căng', 'spring wound tightly'),
          why: bi('Khi cửa kéo xuống đóng, trục quay đã xoắn lò xo nhiều vòng để tích năng lượng đàn hồi.', 'Pulling the door closed wound the spring many turns, storing elastic energy inside it.'),
          opts: [
            bi('Lò xo đang bị xoắn nhiều vòng', 'The spring is wound through many turns'),
            bi('Thép lò xo vừa chảy lỏng rồi đông lại', 'Spring steel melted and froze again'),
            bi('Cửa đang mở hết lên sát trần nhà', 'The door is rolled fully up to the ceiling')
          ]
        },
        {
          id: 'g2-4', answer: 2, scene: { open: true, bigRoll: true },
          ask: bi('Khi cửa mở hết, nhìn lên cao thấy cuộn trên trục to hẳn ra so với lúc đóng. Dấu này nói gì?', 'When fully open, the roll on the high shaft looks much thicker than when closed. What does that show?'),
          pre: bi('cuộn trên trục to hẳn', 'roll on shaft thicker'),
          post: bi('nan đã quấn chồng lên', 'slats rolled onto shaft'),
          why: bi('Các nan thép của tấm cửa đã quấn chồng nhiều vòng quanh trục, nên phần cửa còn treo giảm đi rõ rệt.', 'Steel slats have wrapped in layers around the shaft, greatly reducing the hanging weight.'),
          opts: [
            bi('Trục thép tự phồng to khi trời nóng', 'The steel shaft swelled from warm air'),
            bi('Lò xo đẩy các nan rơi ra ngoài tường', 'Springs pushed slats out of the wall'),
            bi('Các nan cửa đã quấn chồng lên trục', 'Door slats have wrapped onto the shaft')
          ]
        },
        {
          id: 'g2-5', answer: 2, scene: { leftShiny: true, rightDust: true },
          ask: bi('Soi đèn thấy ray bên trái sáng bóng vết cọ, còn ray bên phải vẫn phủ bụi đều. Dấu này nói gì?', 'The left rail shines from rubbing while the right rail stays dusty. What does this clue show?'),
          pre: bi('ray trái bóng, phải bụi', 'left shiny, right dusty'),
          post: bi('cửa chạy lệch một bên', 'door rubs off-centre'),
          why: bi('Cửa chạy lệch ép mạnh vào ray trái nên bên đó bị cọ mòn sáng bóng, làm tăng ma sát khi đóng mở.', 'The door tilts and presses against the left rail, polishing it and increasing sliding friction.'),
          opts: [
            bi('Ray bên phải được làm bằng gỗ mềm', 'The right rail is made of soft wood'),
            bi('Cửa cân bằng hoàn hảo ở cả hai bên', 'The door runs perfectly centred'),
            bi('Cửa chạy lệch, cọ mạnh vào một bên', 'The door tracks crooked, rubbing one side')
          ]
        },
        {
          id: 'g2-6', answer: 1, scene: { grease: true },
          ask: bi('Lò xo khô kêu ken két mỗi lần đẩy cửa; thợ bôi mỡ xong thì hết kêu và đẩy nhẹ hơn. Dấu này nói gì?', 'Dry springs squeaked on every push; after greasing, squeaking stopped and pushing felt lighter. What does it show?'),
          pre: bi('bôi mỡ hết kêu, nhẹ hơn', 'greased: quiet & light'),
          post: bi('trước đó ma sát lớn', 'friction was high before'),
          why: bi('Trước khi bôi mỡ, các vòng lò xo khô cọ sát mạnh vào nhau gây tiếng kêu và tốn thêm lực tay.', 'Before greasing, dry spring coils rubbed hard against each other, causing noise and extra resistance.'),
          opts: [
            bi('Mỡ làm trọng lượng tấm cửa giảm một nửa', 'Grease cut the door’s weight in half'),
            bi('Trước đó giữa các vòng có ma sát lớn', 'Friction between coils was high before'),
            bi('Mỡ biến lò xo thành mô tơ chạy điện', 'Grease turned the spring into an electric motor')
          ]
        }
      ]
    }
  ];

  var NEED = 4;

  function setBi(el, t) {
    while (el.firstChild) el.removeChild(el.firstChild);
    var v = document.createElement('span'); v.className = 'vi'; v.textContent = t.vi;
    var e = document.createElement('span'); e.className = 'en'; e.textContent = t.en;
    el.appendChild(v); el.appendChild(e);
  }

  function make(host, ctx) {
    var done = typeof ctx === 'function' ? ctx : (ctx && ctx.done);
    var gi = 0, ci = 0;
    var right = [{}, {}], locked = [{}, {}], finished = {};

    var rootEl = document.createElement('div');
    rootEl.className = 'door-lab';

    var modeBar = document.createElement('div');
    modeBar.className = 'kl-btn-row';
    modeBar.setAttribute('data-role', 'mode');
    var modeBtns = GAMES.map(function (g, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'kl-btn';
      b.setAttribute('data-value', String(i));
      setBi(b, g.name);
      b.addEventListener('click', function () { gi = i; ci = 0; render(false); });
      modeBar.appendChild(b);
      return b;
    });

    var caseBar = document.createElement('div');
    caseBar.className = 'kl-btn-row';
    caseBar.setAttribute('data-role', 'case');
    var caseBtns = [0, 1, 2, 3, 4, 5].map(function (i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'kl-btn';
      b.setAttribute('data-value', String(i));
      setBi(b, bi('Ca ' + (i + 1), 'Case ' + (i + 1)));
      b.addEventListener('click', function () { ci = i; render(false); });
      caseBar.appendChild(b);
      return b;
    });

    var askEl = document.createElement('p');
    var picEl = document.createElement('div');
    picEl.setAttribute('data-role', 'picture');

    var pickBar = document.createElement('div');
    pickBar.className = 'kl-btn-row';
    pickBar.setAttribute('data-role', 'pick');
    var pickBtns = [0, 1, 2].map(function (i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'kl-btn';
      b.setAttribute('data-value', String(i));
      b.addEventListener('click', function () { handlePick(i); });
      pickBar.appendChild(b);
      return b;
    });

    var msgEl = document.createElement('p');
    msgEl.setAttribute('data-role', 'msg');

    rootEl.appendChild(modeBar);
    rootEl.appendChild(caseBar);
    rootEl.appendChild(askEl);
    rootEl.appendChild(picEl);
    rootEl.appendChild(pickBar);
    rootEl.appendChild(msgEl);
    host.appendChild(rootEl);

    function handlePick(choice) {
      var g = GAMES[gi], c = g.cases[ci], id = c.id;
      var R = right[gi], L = locked[gi];
      if (R[id] || L[id]) {
        setBi(msgEl, bi('Ca này đã hiện kết quả rồi. Con chọn ca khác nhé.', 'This case already showed its result. Pick another case.'));
        return;
      }
      var ok = choice === c.answer;
      var note = null;
      if (ok) {
        R[id] = true;
        var hadLock = Object.keys(L).length > 0;
        if (hadLock) {
          locked[gi] = {};
          note = bi('Ca từng đoán nhầm đã mở lại. ' + c.why.vi, 'Locked cases reopened. ' + c.why.en);
        }
        if (!finished[g.task] && Object.keys(R).length >= NEED) {
          finished[g.task] = true;
          if (typeof done === 'function') done(g.task);
        }
      } else {
        L[id] = true;
        var allDone = g.cases.every(function (x) { return R[x.id] || L[x.id]; });
        if (allDone && Object.keys(R).length < NEED) {
          locked[gi] = {};
          note = bi('Hết lượt, các ca nhầm đã mở lại, con bấm thử lại. ' + c.why.vi, 'All tried — locked cases reopened, try again. ' + c.why.en);
        }
      }
      render(true, note || c.why);
    }

    function render(showResult, customMsg) {
      var g = GAMES[gi], c = g.cases[ci], R = right[gi], L = locked[gi];
      modeBtns.forEach(function (b, i) { b.setAttribute('aria-pressed', i === gi ? 'true' : 'false'); });
      caseBtns.forEach(function (b, i) {
        var cid = g.cases[i].id;
        b.setAttribute('aria-pressed', i === ci ? 'true' : 'false');
        b.setAttribute('data-mark', R[cid] ? 'ok' : (L[cid] ? 'lock' : ''));
      });
      setBi(askEl, c.ask);
      pickBtns.forEach(function (b, i) { setBi(b, c.opts[i]); });
      var revealed = showResult || !!R[c.id] || !!L[c.id];
      picEl.innerHTML = g.draw(c, revealed);
      if (customMsg) {
        setBi(msgEl, customMsg);
      } else if (R[c.id] || L[c.id]) {
        setBi(msgEl, bi('Ca này đã hiện kết quả rồi. ' + c.why.vi, 'Result already shown. ' + c.why.en));
      } else {
        setBi(msgEl, bi('Chọn một phương án trước khi xem kết quả.', 'Pick one option before seeing the result.'));
      }
    }

    render(false);
    return { GAMES: GAMES, NEED: NEED };
  }

  make.model = { GAMES: GAMES, NEED: NEED };
  KL.registerWidget('p8-roller-door/lab', make);
})(typeof window !== 'undefined' ? window : globalThis);
