/* [GPT] Compare steady motion on one straight road with recognizable bicycles, km ticks, and distance prediction.
 * Only the first guess of each case (direction, hours, starting distance) counts; after a guess the same choice comes back with another starting distance. */
(function (root) {
  'use strict';
  var KL = root.KL;

  // Blue 15 km/h, orange 10 km/h; no question of the lesson uses these speeds or starting distances.
  var FAST_V = 15, SLOW_V = 10, GAPS = [65, 75, 63, 73, 77], START_GAP = GAPS[0];
  var X0 = 32, PX = 3.36;   // the road shows 0 to 100 km

  function state(hours, following, gap) {
    var fast = FAST_V * hours, start = gap || START_GAP;
    var slow = start + (following ? 1 : -1) * SLOW_V * hours;
    return { fast: fast, slow: slow, gap: slow - fast };
  }
  function metresPerMinute(kilometresPerHour) { return kilometresPerHour * 1000 / 60; }

  /** Three distances to choose from: the right one, the orange bike standing still, the other direction's rule. Its place changes with each case. */
  function guessChoices(hours, following, turn) {
    var k = turn || 0, g = GAPS[k % GAPS.length];
    if (!hours) return [g];
    var right = state(hours, following, g).gap, still = g - FAST_V * hours, other = state(hours, !following, g).gap;
    var list = following ? (hours === 2 ? [right, other, still] : [other, still, right]) : (hours === 2 ? [still, right, other] : [right, other, still]);
    for (var i = 0; i < k % 3; i++) list.push(list.shift());
    return list;
  }
  function kmToX(km) { return X0 + km * PX; }

  function bikeSvg(x, y, color, dir) {   // (x, y) = middle of the wheels; dir +1 right, -1 left
    return '<g class="bike-icon" transform="translate(' + x.toFixed(2) + ' ' + y + ') scale(' + dir + ' 1)">' +
      '<circle cx="-11" cy="0" r="7" fill="none" stroke="' + color + '" stroke-width="2.6"/>' +
      '<circle cx="11" cy="0" r="7" fill="none" stroke="' + color + '" stroke-width="2.6"/>' +
      '<path d="M-11 0 L-2 -11 L9 -11 L11 0 M-2 -11 L2 0 L-11 0 M-5 -14 H1 M7 -15 H12 L9 -11" fill="none" stroke="' + color + '" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M-10 -24 H11 L5 -29 M11 -24 L5 -19" fill="none" stroke="' + color + '" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g>';
  }

  function travelLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, svg = KL.svg;
    var hours = 0, following = false, turns = {}, guess = null;   // guess: the first guess of the case on screen

    KL.ui.addStyle('m5-speed',
      '.sp5-lab [hidden]{display:none!important}' +
      '.sp5-lab .wk-seg{margin:.38rem 0}' +
      '.sp5-lab .wk-seg button{flex:1 1 0;min-height:44px;padding-left:.2rem;padding-right:.2rem;font-size:.96rem}' +
      '.sp5-lab .wk-btn{min-height:44px}' +
      '.sp5-lab .wk-seg button[aria-pressed="true"]{background:#0369a1;color:#fff;border-color:#0369a1}' +
      '.sp5-lab .wk-seg button[aria-pressed="true"] .en{color:#e0f2fe}'
    );

    function key() { return (following ? 'f' : 'm') + hours; }
    function turn() { return turns[key()] || 0; }
    function gap0() { return hours ? GAPS[turn() % GAPS.length] : START_GAP; }
    /** Leaving a guessed case: next time it starts from another distance. */
    function leave() { if (guess != null) turns[key()] = turn() + 1; guess = null; }
    function setText(el, b) { KL.ui.clear(el); el.appendChild(bi(b)); }
    function group(role, label, kids) { return h('div.wk-seg', { role: 'group', 'data-role': role, 'aria-label': KL.i18n.plain(label) }, kids); }

    var graph = svg.create(400, 208, { alt: { vi: 'Hai xe đạp đi trên cùng một đoạn đường thẳng có vạch ki-lô-mét', en: 'Two bicycles moving on one straight road with kilometre marks' } });
    graph.setAttribute('data-role', 'picture');
    var hourBtns = [0, 1, 2].map(function (n) {
      return h('button', { type: 'button', 'data-hours': String(n), onclick: function () { leave(); hours = n; draw(); } }, [bi({ vi: n + ' giờ', en: n + ' h' })]);
    });
    var dirBtns = [{ vi: 'Về phía nhau', en: 'Towards each other' }, { vi: 'Đuổi theo', en: 'Following' }].map(function (label, i) {
      return h('button', { type: 'button', 'data-dir': i ? 'follow' : 'meet', onclick: function () { leave(); following = !!i; draw(); } }, [bi(label)]);
    });
    var guessBtns = [0, 1, 2].map(function (i) {
      return h('button', { type: 'button', 'data-guess': String(i), onclick: function () { pick(i); } });
    });
    var guessRow = group('guess', { vi: 'Dự đoán khoảng cách', en: 'Predict the distance' }, guessBtns);
    var nextBtn = h('button.wk-btn', { type: 'button', 'data-role': 'next', onclick: function () { leave(); draw(); guessBtns[0].focus(); } }, [bi({ vi: 'Khoảng cách khác', en: 'Another distance' })]);
    var given = h('p.wk-label', { 'data-role': 'given' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    host.appendChild(h('div.sp5-lab', null, [graph, given,
      group('hours', { vi: 'Số giờ', en: 'Hours' }, hourBtns), group('directions', { vi: 'Hướng đi', en: 'Direction' }, dirBtns),
      guessRow, nextBtn, msg]));

    function pick(i) {
      if (!hours || guess != null) return;   // only the first guess counts
      guess = guessChoices(hours, following, turn())[i];
      if (guess === state(hours, following, gap0()).gap) {
        if (hours === 2 && !following) ctx.done('longer');
        if (following) ctx.done('follow');
      }
      draw();
    }

    function message(now) {
      if (!hours) return { vi: 'Hai xe sắp xuất phát cùng lúc từ hai nơi. Con chọn số giờ và hướng đi.', en: 'The bikes are about to set off at the same time from two places. Choose the hours and the direction.' };
      if (guess == null) return { vi: 'Sau ' + hours + ' giờ, hai xe cách nhau bao nhiêu ki-lô-mét? Con đoán trước nhé.', en: 'After ' + hours + ' h, how many kilometres apart are the bikes? Guess first.' };
      if (guess !== now.gap) return { vi: 'Con đoán ' + guess + ' km, nhưng hai xe cách nhau ' + now.gap + ' km. Con xem mỗi xe đi được bao xa, về phía nào, rồi thử khoảng cách khác.',
        en: 'You guessed ' + guess + ' km, but the bikes are ' + now.gap + ' km apart. See how far and which way each bike went, then try another distance.' };
      return { vi: 'Đúng rồi! Sau ' + hours + ' giờ, hai xe cách nhau ' + now.gap + ' km (xuất phát cùng lúc, đường thẳng, đi đều).',
        en: 'Right! After ' + hours + ' h, the bikes are ' + now.gap + ' km apart (set off at the same time, straight road, steady speeds).' };
    }

    function draw() {
      var g = gap0(), moved = !hours || guess != null, now = state(moved ? hours : 0, following, g), Y = 112;
      function trail(a, b, color, cls) { return a === b ? '' : '<line class="' + cls + '" x1="' + kmToX(a).toFixed(2) + '" y1="' + Y + '" x2="' + kmToX(b).toFixed(2) + '" y2="' + Y + '" stroke="' + color + '" stroke-width="5"/>'; }
      var s = '<rect width="400" height="208" rx="16" fill="#f8fafc"/>' +
        (moved ? svg.t(200, 30, (hours ? 'Cách nhau: ' : 'Lúc đầu cách nhau: ') + now.gap + ' km', (hours ? 'Apart: ' : 'Apart at the start: ') + now.gap + ' km', { size: 23, weight: 800, fill: '#15803d' })
          : svg.t(200, 30, 'Sau ' + hours + ' giờ cách nhau ? km', 'After ' + hours + ' h: ? km apart', { size: 23, weight: 800, fill: '#c2410c' })) +
        '<line x1="' + X0 + '" y1="' + Y + '" x2="' + kmToX(100) + '" y2="' + Y + '" stroke="#cbd5e1" stroke-width="5"/>' +
        trail(0, now.fast, '#0369a1', 'trail-blue') + trail(g, now.slow, '#c2410c', 'trail-orange');
      [0, 20, 40, 60, 80, 100].forEach(function (km) {
        var x = kmToX(km).toFixed(1);
        s += '<line class="km-tick" x1="' + x + '" y1="' + (Y - 2) + '" x2="' + x + '" y2="' + (Y + 10) + '" stroke="#475569" stroke-width="2.5"/>' +
          '<text x="' + x + '" y="' + (Y + 32) + '" text-anchor="middle" font-size="23" font-weight="700" fill="#475569">' + km + '</text>';
      });
      s += svg.t(200, 172, 'Đơn vị trên vạch: km', 'Scale unit: km', { size: 23, weight: 700, fill: '#475569' }) +
        bikeSvg(kmToX(now.fast), Y - 13, '#0369a1', 1) + bikeSvg(kmToX(now.slow), Y - 13, '#c2410c', following ? 1 : -1);
      graph.innerHTML = s;

      hourBtns.forEach(function (b, i) { b.setAttribute('aria-pressed', String(hours === i)); });
      dirBtns.forEach(function (b, i) { b.setAttribute('aria-pressed', String(following === !!i)); });
      guessRow.hidden = !hours;
      nextBtn.hidden = !hours || guess == null;
      if (hours) guessChoices(hours, following, turn()).forEach(function (v, i) {
        setText(guessBtns[i], { vi: 'Đoán ' + v + ' km', en: 'Guess ' + v + ' km' });
        guessBtns[i].setAttribute('aria-pressed', String(guess === v));
      });
      setText(given, { vi: 'Giả sử xe xanh đi đều 15 km/giờ, xe cam đi đều 10 km/giờ, lúc đầu cách nhau ' + g + ' km.', en: 'Suppose blue rides a steady 15 km/h, orange a steady 10 km/h, and they start ' + g + ' km apart.' });
      setText(msg, message(now));
    }

    draw();
    return { destroy: function () {} };
  }

  travelLab.model = { FAST_V: FAST_V, SLOW_V: SLOW_V, START_GAP: START_GAP, GAPS: GAPS, PX: PX, state: state, metresPerMinute: metresPerMinute, guessChoices: guessChoices, kmToX: kmToX };
  KL.registerWidget('m5-speed/travel-lab', travelLab);
})(typeof window === 'undefined' ? globalThis : window);
