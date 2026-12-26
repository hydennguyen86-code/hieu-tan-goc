/* [GPT] Horizontal lever in an ideal, frictionless model.
 * Version 10: three games, guess first. "turn": does this force turn the bar; "pair": which of two forces turns more strongly;
 * "level": where to hang the weights so that the bar stays level. Only the first guess of a case counts. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;
  var BLUE = '#0369a1', RED = '#b91c1c', INK = '#1e293b';

  // The angle is between the radius to the force's point and its line of action.
  function arm(radius, degrees) { return radius * Math.abs(Math.sin(degrees * Math.PI / 180)); }
  function moment(force, distance) { return force * distance; }
  function needed(load, loadArm, effortArm) { return effortArm > 0 ? moment(load, loadArm) / effortArm : null; }
  function balance(load, loadArm, effort, effortArm) {
    var left = moment(load, loadArm), right = moment(effort, effortArm), net = right - left;
    return { left: left, right: right, turn: Math.abs(net) < 1e-9 ? 'level' : net > 0 ? 'right' : 'left' };
  }
  function decimal(n, lang) {
    var s = String(Math.round(n * 100) / 100);
    return lang === 'vi' ? s.replace('.', ',') : s;
  }
  function label(x, y, vi, en, color) { return S.t(x, y, vi, en, { size: 23, weight: 800, fill: color || INK }); }
  /** Dimension line under the bar. A long one has its label in the middle; next to O a short one keeps the label on its own side. */
  function dimension(x1, x2, y, d) {
    if (x1 === x2) return '';
    var left = x2 <= 200, x = left ? Math.min((x1 + x2) / 2, 160) : Math.max((x1 + x2) / 2, 240);
    return '<path d="M' + x1 + ',' + (y - 5) + 'v10 M' + x1 + ',' + y + 'H' + x2 + ' M' + x2 + ',' + (y - 5) + 'v10" fill="none" stroke="#64748b" stroke-width="2"/>' +
      label(x, y + 27, decimal(d, 'vi') + ' m', decimal(d, 'en') + ' m');
  }
  var PX_PER_N = 4;   // every force arrow: 4 px for 1 N, its tip on the bar at y = 107
  function beam(leftForce, leftArm, rightForce, rightArm) {
    var pivot = 200, left = Math.round(pivot - leftArm * 350), right = Math.round(pivot + rightArm * 350), tip = 107;
    var leftTail = tip - PX_PER_N * leftForce, rightTail = tip - PX_PER_N * rightForce;
    return S.card(
      '<path d="M' + pivot + ',118l-16,30h32z" fill="#fde68a" stroke="#92400e" stroke-width="2"/>' +
      '<path d="M38,113H362" stroke="#334155" stroke-width="8" stroke-linecap="round"/>' +
      '<circle cx="200" cy="113" r="5" fill="#f59e0b"/>' +
      S.arrow(left, leftTail, left, tip, BLUE, 3) +
      S.arrow(right, rightTail, right, tip, RED, 3) +
      label(left, leftTail - 12, leftForce + ' N', leftForce + ' N', BLUE) +
      label(right, rightTail - 12, rightForce + ' N', rightForce + ' N', RED) +
      label(168, 146, 'O', 'O') +
      dimension(left, pivot, 163, leftArm) + dimension(pivot, right, 163, rightArm) +
      (rightArm === 0 ? label(250, 190, 'd = 0', 'd = 0', RED) : ''),
      222
    );
  }

  var NEED = 3, TASK = { turn: 'zero', pair: 'far', level: 'balance' };
  /** right: number of cases right in each game, for example { turn: 3 } */
  function tasksDone(right) {
    var out = {};
    Object.keys(TASK).forEach(function (k) { if (((right || {})[k] || 0) >= NEED) out[TASK[k]] = true; });
    return out;
  }

  /** First tries of a group of cases. A miss locks the case until a NEW one is right the first time; when every case left is
   *  locked, the others open again. The one just missed stays shut unless it is the last one. */
  function marks(ids) {
    var ok = {}, lock = {};
    return {
      ok: ok, lock: lock,
      count: function () { return Object.keys(ok).length; },
      guess: function (id, right) {
        var out = { reopened: false, freed: false };
        if (ok[id] || lock[id]) return out;
        if (right) {
          ok[id] = true; out.freed = Object.keys(lock).length > 0;
          Object.keys(lock).forEach(function (k) { delete lock[k]; });
        } else {
          var others = ids.filter(function (k) { return k !== id && !ok[k]; });
          lock[id] = true;
          if (others.every(function (k) { return lock[k]; })) {
            out.reopened = true;
            (others.length ? others : [id]).forEach(function (k) { delete lock[k]; });
          }
        }
        return out;
      }
    };
  }

  /* ---------- cases: the places of the right button are 0 1 1 2, 2 1 1 0 and 2 2 1 1 ---------- */
  /** Vietnamese numbers stay on one line with their unit. */
  function q(vi, en) { return { vi: vi.replace(/(\d) (?=(?:N·m|N|m)(?![\p{L}\d]))/gu, '$1\u00a0'), en: en }; }
  /* O at (70, 120), bar 200 px to the right. at: px from O to the point of the force; dir: where the force points, in degrees, 0 = right, 90 = down */
  var TURN = [
    { id: 't1', force: 10, at: 60, dir: 270 },
    { id: 't2', force: 30, at: 200, dir: 0 },
    { id: 't3', force: 30, at: 0, dir: 90 },
    { id: 't4', force: 20, at: 200, dir: 135 }
  ];
  /** px from O to the line of action, with a sign: + turns the free end down, - turns it up */
  function signedArm(c) { var a = c.at * Math.sin(c.dir * Math.PI / 180); return Math.abs(a) < 1e-9 ? 0 : a; }
  /* two perpendicular pushes: [newtons, meters] */
  var PAIR = [
    { id: 'p1', a: [20, 0.1], b: [8, 0.4] },
    { id: 'p2', a: [14, 0.1], b: [7, 0.2] },
    { id: 'p3', a: [6, 0.5], b: [15, 0.2] },
    { id: 'p4', a: [20, 0.2], b: [9, 0.4] }
  ];
  /* left: [weights, mark]; right: number of weights; ask: the marks on the buttons */
  var LEVEL = [
    { id: 'l1', left: [3, 2], right: 1, ask: [2, 4, 6] },
    { id: 'l2', left: [2, 2], right: 1, ask: [2, 3, 4] },
    { id: 'l3', left: [2, 3], right: 3, ask: [1, 2, 3] },
    { id: 'l4', left: [4, 1], right: 2, ask: [1, 2, 3] }
  ];
  function M(p) { return Math.round(moment(p[0], p[1]) * 100) / 100; }
  function tilt(c, mark) { return balance(c.left[0], c.left[1], c.right, mark).turn; }
  /** place of the right button */
  function answer(game, c) {
    if (game === 'turn') return Math.sign(signedArm(c)) + 1;
    if (game === 'pair') return M(c.a) > M(c.b) ? 0 : M(c.a) < M(c.b) ? 2 : 1;
    return c.ask.findIndex(function (k) { return tilt(c, k) === 'level'; });
  }

  /* ---------- drawings ---------- */
  var GOLD = '#92400e';
  function n1(v) { return +v.toFixed(1); }
  function tag(svg, cls) { return svg.replace('<path ', '<path class="' + cls + '" '); }
  function ln(cls, x1, y1, x2, y2, color, w, extra) {
    return '<line class="' + cls + '" x1="' + n1(x1) + '" y1="' + n1(y1) + '" x2="' + n1(x2) + '" y2="' + n1(y2) + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round"' + (extra || '') + '/>';
  }
  var OX = 70, OY = 120, LEN = 200, PX_TURN = 3;   // 3 px for 1 N
  function turnPicture(c, seen) {
    var a = c.dir * Math.PI / 180, ux = Math.cos(a), uy = Math.sin(a), px = OX + c.at, size = c.force * PX_TURN, s = signedArm(c), out = '';
    /* a push at O ends on O; every other arrow starts at its point on the bar */
    var from = c.at ? [px, OY] : [px - ux * size, OY - uy * size], to = c.at ? [px + ux * size, OY + uy * size] : [px, OY];
    if (seen && s) {
      var g = Math.sign(s) * 15 * Math.PI / 180;
      out += ln('ghost', OX, OY, OX + LEN * Math.cos(g), OY + LEN * Math.sin(g), '#fcd34d', 10) + tag(S.arrow(288, OY, 288, OY + Math.sign(s) * 50, RED, 5), 'move');
    }
    out += ln('bar', OX, OY, OX + LEN, OY, '#334155', 10);
    if (seen) {
      var k = c.dir === 135 ? [-70, 165] : c.dir === 0 ? [-250, 110] : c.at ? [-95, 105] : [-110, 105];
      out += ln('action', px + ux * k[0], OY + uy * k[0], px + ux * k[1], OY + uy * k[1], '#64748b', 2.5, ' stroke-dasharray="7 6"');
      if (s) {
        var along = (OX - px) * ux, fx = px + along * ux, fy = OY + along * uy, low = c.dir === 270 ? 40 : 0;   // d of a push across the bar is drawn below it
        out += ln('arm', OX, OY + low, fx, fy + low, GOLD, 4) + label(low ? 100 : 98, low ? 190 : 198, 'd', 'd', GOLD);
      } else out += label(210, 190, 'd = 0', 'd = 0', GOLD);
    } else out += label(350, 50, '?', '?', RED);
    var name = c.force + ' N', at = { t1: [170, 70], t2: [325, 98], t3: [112, 62], t4: [334, 180] }[c.id];
    return out + tag(S.arrow(n1(from[0]), n1(from[1]), n1(to[0]), n1(to[1]), BLUE, 5), 'force') +
      '<circle class="pivot" cx="' + OX + '" cy="' + OY + '" r="8" fill="#f59e0b" stroke="' + GOLD + '" stroke-width="2"/>' + label(38, 160, 'O', 'O') + label(at[0], at[1], name, name, BLUE);
  }

  var PX_M = 500;   // two bars, 500 px for 1 m, forces 3 px for 1 N
  function pairPicture(c, seen) {
    return [['A', c.a, 100, BLUE], ['B', c.b, 270, RED]].map(function (z) {
      var f = z[1][0], d = z[1][1], y = z[2], x = OX + d * PX_M, name = f + ' N', m = M(z[1]);
      return '<line class="bar" x1="' + OX + '" y1="' + y + '" x2="' + (OX + 260) + '" y2="' + y + '" stroke="#334155" stroke-width="10" stroke-linecap="round"/>' +
        '<circle cx="' + OX + '" cy="' + y + '" r="8" fill="#f59e0b" stroke="' + GOLD + '" stroke-width="2"/>' + label(30, y - 34, z[0], z[0], z[3]) + label(38, y + 36, 'O', 'O') +
        tag(S.arrow(x, y - 8 - f * 3, x, y - 8, z[3], 5), 'force') + label(x + 42, y - 24, name, name, z[3]) +
        '<path class="dist" d="M' + OX + ',' + (y + 18) + 'v10 M' + OX + ',' + (y + 23) + 'H' + x + ' M' + x + ',' + (y + 18) + 'v10" fill="none" stroke="#64748b" stroke-width="2"/>' +
        label(Math.max(OX + 40, (OX + x) / 2), y + 52, decimal(d, 'vi') + ' m', decimal(d, 'en') + ' m') +
        (seen ? m % 1 ? label(324, y + 46, decimal(m, 'vi') + ' N·m', decimal(m, 'en') + ' N·m', GOLD) : label(324, y + 46, m + ' N·m', m + ' N·m', GOLD) : label(344, y + 46, '?', '?', GOLD));
    }).join('');
  }

  var MARK = 27, CY = 78, FLOOR = 226;
  function boxes(cls, x, top, k, color) {
    var out = '';
    for (var i = 0; i < k; i++) out += '<rect class="' + cls + '" x="' + n1(x - 12) + '" y="' + n1(top + i * 21) + '" width="24" height="19" rx="3" fill="' + color + '" stroke="#fff" stroke-width="1"/>';
    return out;
  }
  /** pick: the mark where the right-hand weights hang after the guess */
  function levelPicture(c, seen, pick) {
    var way = seen ? tilt(c, pick) : 'level', g = (way === 'right' ? 9 : way === 'left' ? -9 : 0) * Math.PI / 180, out = '';
    function pt(k) { return [200 + k * MARK * Math.cos(g), CY + k * MARK * Math.sin(g)]; }
    function hang(cls, k, count, color) {
      var p = pt(k);
      return ln('string', p[0], p[1], p[0], p[1] + 16, INK, 2) + boxes(cls, p[0], p[1] + 16, count, color);
    }
    out += '<path class="stand" d="M200,' + CY + 'V' + FLOOR + '" fill="none" stroke="#94a3b8" stroke-width="6"/><path d="M20,' + FLOOR + 'H380" fill="none" stroke="#94a3b8" stroke-width="5"/>';
    out += ln('bar', pt(-6.3)[0], pt(-6.3)[1], pt(6.3)[0], pt(6.3)[1], '#334155', 8);
    [1, 2, 3, 4, 5, 6].forEach(function (k) {
      [-k, k].forEach(function (s) { var p = pt(s); out += '<circle class="mark" cx="' + n1(p[0]) + '" cy="' + n1(p[1]) + '" r="3" fill="#fff"/>' + S.t(n1(p[0]), n1(p[1] - 14), String(k), String(k), { size: 21, weight: 800, fill: INK }); });
    });
    out += '<circle cx="200" cy="' + CY + '" r="7" fill="#f59e0b" stroke="' + GOLD + '" stroke-width="2"/>' + label(200, CY - 14, 'O', 'O');
    out += hang('left', -c.left[1], c.left[0], BLUE);
    if (seen) out += hang('right', pick, c.right, RED);
    else { for (var i = 0; i < c.right; i++) out += boxes('right', 300 + (i - (c.right - 1) / 2) * 30, FLOOR - 22, 1, RED); out += label(300, 178, '?', '?', RED); }
    return out + label(100, 256, 'Trái: ' + c.left[0] + ' quả', 'Left: ' + c.left[0], BLUE) + label(300, 256, 'Phải: ' + c.right + ' quả', 'Right: ' + c.right, RED);
  }

  /* ---------- words ---------- */
  var TURN_ALT = {
    t1: q('lực 10 N hướng lên, đặt gần O', 'a 10 N force pointing up, close to O'),
    t2: q('lực 30 N ở đầu thanh, kéo dọc theo thanh ra xa O', 'a 30 N force at the end, pulling along the bar away from O'),
    t3: q('lực 30 N ấn thẳng xuống ngay tại O', 'a 30 N force pushing straight down at O'),
    t4: q('lực 20 N ở đầu thanh, kéo xiên xuống dưới', 'a 20 N force at the end, pulling down at a slant')
  };
  var TURN_WHY = {
    t1: q('Thanh quay lên. Lực nhỏ và đặt gần O, nhưng giá của lực không đi qua O.', 'The bar turns up. The force is small and close to O, but its line of action misses O.'),
    t2: q('Thanh không quay. Lực khá lớn, nhưng kéo dọc theo thanh nên giá của lực đi qua O.', 'The bar does not turn. The force is quite large, but it pulls along the bar, so its line of action passes through O.'),
    t3: q('Thanh không quay. Lực đặt ngay tại trục nên giá của lực đi qua O.', 'The bar does not turn. The force acts right at the axis, so its line of action passes through O.'),
    t4: q('Thanh quay xuống. Lực kéo xiên, nhưng giá của lực vẫn cách O một đoạn d.', 'The bar turns down. The pull is slanted, but its line of action still misses O by a distance d.')
  };
  function product(p, lang) { return p[0] + (lang === 'vi' ? ' · ' : ' × ') + decimal(p[1], lang) + ' = ' + decimal(M(p), lang); }
  function pairWhy(c) {
    var w = answer('pair', c), vi = 'Lực A cho ' + product(c.a, 'vi') + ' N·m, lực B cho ' + product(c.b, 'vi') + ' N·m. ', en = 'Force A gives ' + product(c.a, 'en') + ' N·m, force B gives ' + product(c.b, 'en') + ' N·m. ';
    return w === 1 ? q(vi + 'Hai lực làm quay mạnh như nhau.', en + 'Both turn the bar equally strongly.') : q(vi + 'Lực ' + 'AB'[w / 2] + ' làm quay mạnh hơn.', en + 'Force ' + 'AB'[w / 2] + ' turns the bar more strongly.');
  }
  function levelWhy(c, pick) {
    var k = c.ask[answer('level', c)], way = tilt(c, pick), L = c.left;
    var vi = 'Bên trái ' + product(L, 'vi') + ', bên phải ' + product([c.right, pick], 'vi') + '. ', en = 'Left ' + product(L, 'en') + ', right ' + product([c.right, pick], 'en') + '. ';
    if (way === 'level') return q(vi + 'Hai bên bằng nhau nên thanh nằm ngang.', en + 'Both sides are equal, so the bar stays level.');
    return q(vi + (way === 'right' ? 'Bên phải' : 'Bên trái') + ' lớn hơn nên hạ xuống. Treo ở vạch ' + k + ' thì hai bên bằng nhau.', en + 'The ' + way + ' side is larger, so it goes down. At mark ' + k + ' both sides are equal.');
  }
  var TURNS = [q('Quay lên', 'Turns up'), q('Không quay', 'Does not turn'), q('Quay xuống', 'Turns down')];
  var AB = [q('Lực A', 'Force A'), q('Bằng nhau', 'The same'), q('Lực B', 'Force B')];
  var GAMES = {
    turn: {
      tab: q('Quay hay không', 'Does it turn'), list: TURN, height: 252, draw: turnPicture,
      alt: function (c, seen) {
        var a = TURN_ALT[c.id], r = TURNS[answer('turn', c)];
        return q('Thanh nằm ngang, trục quay O ở đầu trái, ' + a.vi + '.' + (seen ? ' Kết quả: ' + r.vi.toLowerCase() + '. Nét đứt là giá của lực.' : ''), 'A horizontal bar with its axis O at the left end, ' + a.en + '.' + (seen ? ' Result: ' + r.en.toLowerCase() + '. The dashed line is the line of action.' : ''));
      },
      ask: function (c) { return q('Thanh quay được quanh trục O. Lực ' + c.force + ' N tác dụng như mũi tên xanh. Đầu bên phải của thanh thế nào?', 'The bar can turn about axis O. A ' + c.force + ' N force acts as the blue arrow shows. What does the right end of the bar do?'); },
      label: function (c, i) { return TURNS[i]; },
      why: function (c) { return TURN_WHY[c.id]; },
      hint: q('Giá của lực là đường thẳng chứa mũi tên lực. Đoán xong, con sẽ thấy nó bằng nét đứt. Thanh rất nhẹ.', 'The line of action is the straight line through the force arrow. After the guess it appears as a dashed line. The bar is very light.')
    },
    pair: {
      tab: q('So hai lực', 'Compare two forces'), list: PAIR, height: 360, draw: pairPicture,
      alt: function (c, seen) {
        function one(p, l) { return p[0] + ' N, ' + decimal(p[1], l) + ' m' + (seen ? ', ' + decimal(M(p), l) + ' N·m' : ''); }
        return q('Hai thanh giống nhau, mỗi thanh có một lực ấn vuông góc. Lực A: ' + one(c.a, 'vi') + '. Lực B: ' + one(c.b, 'vi') + '.', 'Two identical bars, each with one perpendicular push. Force A: ' + one(c.a, 'en') + '. Force B: ' + one(c.b, 'en') + '.');
      },
      ask: function () { return q('Hai thanh giống nhau, quay quanh O. Lực nào làm thanh quay mạnh hơn?', 'Two identical bars turn about O. Which force turns its bar more strongly?'); },
      label: function (c, i) { return AB[i]; },
      why: pairWhy,
      hint: q('Đoán xong, con xem phép nhân lực với khoảng cách. Câu sau con thử tính trước rồi mới đoán.', 'After each guess, look at force times distance. In the next case, try working it out before you guess.')
    },
    level: {
      tab: q('Giữ thanh nằm ngang', 'Keep the bar level'), list: LEVEL, height: 292, draw: levelPicture,
      alt: function (c, seen, pick) {
        var way = seen ? tilt(c, pick) : '', vi = { level: 'Thanh nằm ngang.', left: 'Bên trái hạ xuống.', right: 'Bên phải hạ xuống.' }[way], en = { level: 'The bar is level.', left: 'The left side is down.', right: 'The right side is down.' }[way];
        return q('Thanh có trục O ở giữa, mỗi bên 6 vạch cách đều. Bên trái treo ' + c.left[0] + ' quả ở vạch ' + c.left[1] + '. ' + (seen ? 'Bên phải treo ' + c.right + ' quả ở vạch ' + pick + '. ' + vi : 'Bên phải chưa treo ' + c.right + ' quả.'),
          'A bar with axis O in the middle and 6 evenly spaced marks on each side. Left: ' + c.left[0] + ' hanging at mark ' + c.left[1] + '. ' + (seen ? 'Right: ' + c.right + ' hanging at mark ' + pick + '. ' + en : 'Right: ' + c.right + ' not hung yet.'));
      },
      ask: function (c) { return q('Các quả nặng giống hệt nhau. Treo ' + c.right + ' quả đỏ vào vạch nào bên phải thì thanh nằm ngang?', 'All the weights are identical. At which mark on the right should the ' + c.right + ' red ' + (c.right > 1 ? 'weights' : 'weight') + ' hang to keep the bar level?'); },
      label: function (c, i) { return q('Vạch ' + c.ask[i], 'Mark ' + c.ask[i]); },
      why: levelWhy,
      hint: q('Đoán xong, thanh sẽ nghiêng hoặc nằm ngang theo chỗ con chọn.', 'After the guess, the bar tilts or stays level according to your choice.')
    }
  };
  function picture(game, c, seen, i) { return S.card(GAMES[game].draw(c, seen, game === 'level' && seen ? c.ask[i] : null), GAMES[game].height); }

  function leverLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, redraw = [], mode = 'turn', reported = {};
    KL.ui.addStyle('p8-lever-w', '.p8lv .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8lv .wk-seg{flex-wrap:wrap}.p8lv .wk-seg button{min-height:46px;min-width:48px}.p8lv .wk-group{margin-top:.6rem}');
    var wrap = h('div.p8lv');
    host.appendChild(wrap);

    function seg(role, title, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (x) {
          var o = look(x.v);
          x.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          x.el.setAttribute('data-mark', o.mark || '');
          if (x.was !== o.label.vi) { clear(x.el).appendChild(bi(o.label)); x.was = o.label.vi; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(title)]), h('div.wk-seg', { role: 'group', 'aria-label': KL.i18n.plain(title), 'data-role': role }, btns.map(function (x) { return x.el; }))]);
    }
    wrap.appendChild(seg('mode', q('Con chơi trò nào?', 'Which game?'), Object.keys(GAMES), function (v) { return { pressed: mode === v, label: GAMES[v].tab }; }, function (v) { mode = v; }));

    var WAIT = q('Câu này đang để sau. Con đoán đúng một câu mới đã.', 'This one is waiting. Get a new one right first.');
    Object.keys(GAMES).forEach(function (key) {
      var g = GAMES[key], b = marks(g.list.map(function (c) { return c.id; })), st = { at: 0, pick: null, seen: false, note: null }, was = '';
      function now() { return g.list[st.at]; }
      function pickOf() { return key === 'level' && st.seen ? now().ask[st.pick] : null; }
      var pic = S.create(400, g.height, { alt: g.alt(g.list[0], false) });
      pic.setAttribute('data-role', 'picture');
      var ask = h('div.wk-readout', { 'data-role': 'ask-' + key }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg-' + key });
      var panel = h('div', { 'data-role': 'panel-' + key }, [
        seg(key + '-case', q('Con xem câu nào?', 'Which case?'), [0, 1, 2, 3], function (i) {
          var c = g.list[i], m = b.ok[c.id] ? 'ok' : b.lock[c.id] ? 'lock' : '', t = m === 'ok' ? ' ✓' : m ? ' ✗' : '';
          return { pressed: st.at === i, mark: m, label: q('Câu ' + (i + 1) + t, 'Case ' + (i + 1) + t) };
        }, function (i) {
          st.at = i; st.seen = !!b.ok[now().id]; st.pick = st.seen ? answer(key, now()) : null;
          st.note = st.seen ? g.why(now(), pickOf()) : b.lock[now().id] ? WAIT : null;
        }),
        ask, pic,
        seg(key + '-pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) { return { pressed: st.pick === i, label: g.label(now(), i) }; }, function (i) {
          var c = now(), right = answer(key, c) === i, f, res, tail, count = {};
          if (b.lock[c.id]) { st.note = WAIT; return; }
          if (b.ok[c.id]) { st.note = q('Câu này con đã đoán đúng. Con chọn câu khác nhé.', 'You already have this one. Pick another.'); return; }
          res = b.guess(c.id, right); st.pick = i; st.seen = true; f = g.why(c, pickOf());
          tail = right ? (res.freed ? q(' Câu sai lúc trước đã mở lại.', ' The one you missed is open again.') : q('', ''))
            : res.reopened ? (b.lock[c.id] ? q(' Con được thử lại các câu sai trước đó.', ' You can try the ones you missed earlier again.') : q(' Con được thử lại câu này.', ' You can try this one again.')) : q(' Con đoán đúng một câu mới rồi quay lại câu này.', ' Get a new one right, then come back to this one.');
          st.note = q((right ? 'Đúng. ' : 'Chưa đúng. ') + f.vi + tail.vi, (right ? 'Right. ' : 'Not yet. ') + f.en + tail.en);
          count[key] = b.count();
          Object.keys(tasksDone(count)).forEach(function (id) { if (!reported[id]) { reported[id] = true; ctx.done(id); } });
        }),
        msg, h('p.wk-label', { style: 'margin-top:.6rem' }, [bi(g.hint)])]);
      wrap.appendChild(panel);
      redraw.push(function () {
        var c = now();
        panel.hidden = mode !== key;
        pic.innerHTML = picture(key, c, st.seen, st.pick).replace(/^<svg[^>]*>|<\/svg>$/g, '');
        pic.setAttribute('aria-label', KL.i18n.plain(g.alt(c, st.seen, pickOf())));
        if (was !== c.id) { clear(ask).appendChild(bi(g.ask(c))); was = c.id; }
        clear(msg).appendChild(bi(st.note || q('Đoán trước, rồi hình mới hiện kết quả. Đã đúng ' + b.count() + ' câu.', 'Guess first, then the picture shows the result. Right so far: ' + b.count() + '.')));
      });
    });
    function render() { redraw.forEach(function (f) { f(); }); }
    render();
    return { destroy: function () {} };
  }
  leverLab.model = {
    arm: arm, moment: moment, needed: needed, balance: balance, beam: beam,
    NEED: NEED, GAMES: GAMES, marks: marks, answer: answer, tilt: tilt, signedArm: signedArm, tasksDone: tasksDone, picture: picture
  };
  KL.registerWidget('p8-lever/lever-lab', leverLab);
})(typeof window !== 'undefined' ? window : globalThis);
