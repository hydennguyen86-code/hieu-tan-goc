/* s3-school-safety widgets (TNXH 3 · Bài 7, Giữ an toàn và vệ sinh ở trường): "s3-school-safety/school-tour".
 * "Đi một vòng trường": 4 places at school (stairs, yard, toilet, classroom).
 * For each place, tap a choice to see green (safe) or red (unsafe) with a short reason.
 * Tasks ticked via ctx.done: safe-stairs, safe-hygiene, safe-all.
 * Pure model: KL.widgets['s3-school-safety/school-tour'].model. Shared SVG helpers: .draw.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var RED = '#dc2626', GREEN = '#15803d', BLUE = '#2563eb';

  function q(vi, en) { return { vi: vi, en: en }; }

  var PLACES = [
    {
      id: 'stairs',
      name: q('Cầu thang', 'Stairs'),
      choices: [
        { id: 'walk', safe: true, text: q('Đi từng bậc, bám tay vịn', 'Walk one step at a time, hold rail'),
          reason: q('An toàn! Đi chậm bên phải và vịn tay giúp con không trượt ngã.', 'Safe! Walking slowly and holding the rail prevents falls.') },
        { id: 'slide', safe: false, text: q('Trượt trên lan can cho nhanh', 'Slide down the railing fast'),
          reason: q('Nguy hiểm! Trượt lan can rất dễ mất thăng bằng và ngã từ trên cao.', 'Unsafe! Sliding on railings easily causes a bad fall.') },
        { id: 'push', safe: false, text: q('Chạy đuổi và chen lấn bạn', 'Run and push classmates'),
          reason: q('Nguy hiểm! Chen lấn trên cầu thang dễ làm cả nhóm ngã dây chuyền.', 'Unsafe! Pushing on stairs can cause a chain-reaction fall.') }
      ]
    },
    {
      id: 'yard',
      name: q('Sân chơi', 'Playground'),
      choices: [
        { id: 'play-fair', safe: true, text: q('Chơi đúng khu, tránh vũng nước', 'Play in safe area, avoid puddles'),
          reason: q('An toàn! Chơi gọn gàng, tránh sàn ướt giúp không trượt chân hay va đập.', 'Safe! Avoiding wet ground and rough play prevents slips and bumps.') },
        { id: 'shove', safe: false, text: q('Đẩy bạn ngã để trêu đùa', 'Shove a friend as a joke'),
          reason: q('Nguy hiểm! Đẩy bạn có thể làm bạn đập đầu xuống sân cứng rất đau.', 'Unsafe! Shoving can make a friend hit their head on hard ground.') },
        { id: 'climb', safe: false, text: q('Trèo lên tường rào cao', 'Climb the high school fence'),
          reason: q('Nguy hiểm! Tường rào cao và trơn rất dễ trượt tay ngã gãy xương.', 'Unsafe! High fences are slippery and can cause broken bones.') }
      ]
    },
    {
      id: 'toilet',
      name: q('Nhà vệ sinh', 'School toilet'),
      choices: [
        { id: 'flush-wash', safe: true, text: q('Xả nước, rửa tay bằng xà phòng', 'Flush and wash hands with soap'),
          reason: q('Sạch sẽ và an toàn! Giữ bồn sạch và rửa tay giúp tránh vi khuẩn gây bệnh.', 'Clean and safe! Flushing and washing with soap keeps germs away.') },
        { id: 'splash', safe: false, text: q('Té nước ướt hết sàn nhà', 'Splash water all over the floor'),
          reason: q('Nguy hiểm! Sàn ướt rất trơn, bạn đi vào sau dễ trượt ngã.', 'Unsafe! A wet floor is slippery and makes the next student fall.') },
        { id: 'skip-wash', safe: false, text: q('Đi ra luôn không xả nước', 'Leave without flushing or washing'),
          reason: q('Mất vệ sinh! Không xả nước gây mùi hôi và lây vi khuẩn cho mọi người.', 'Unsanitary! Not flushing creates bad odors and spreads germs.') }
      ]
    },
    {
      id: 'classroom',
      name: q('Lớp học', 'Classroom'),
      choices: [
        { id: 'tidy-bin', safe: true, text: q('Bỏ rác đúng thùng, ngồi xa cửa sổ', 'Use trash bin, stay back from window'),
          reason: q('Sạch và an toàn! Lớp gọn gàng và không leo trèo cửa sổ tầng cao.', 'Clean and safe! A tidy room and staying off windowsills keep everyone safe.') },
        { id: 'lean-window', safe: false, text: q('Chồm người ra ngoài cửa sổ tầng 2', 'Lean out of the second-floor window'),
          reason: q('Rất nguy hiểm! Chồm ra cửa sổ tầng cao dễ bị rơi xuống sân.', 'Very unsafe! Leaning out of upper windows risks a serious fall.') },
        { id: 'fix-broken', safe: false, text: q('Tự sửa chốt cửa sổ bị gãy', 'Try to fix a broken window latch yourself'),
          reason: q('Nguy hiểm! Thấy đồ hỏng con cần báo thầy cô, không tự sửa kẻo kẹt tay.', 'Unsafe! Report broken fixtures to teachers instead of fixing them yourself.') }
      ]
    }
  ];

  var BY_PLACE = {};
  PLACES.forEach(function (p) { BY_PLACE[p.id] = p; });

  var TASK_REQ = {
    'safe-stairs': ['stairs'],
    'safe-hygiene': ['toilet', 'classroom'],
    'safe-all': ['stairs', 'yard', 'toilet', 'classroom']
  };

  var model = {
    PLACES: PLACES,
    TASKS: Object.keys(TASK_REQ),
    TASK_REQ: TASK_REQ,
    places: function () { return PLACES.map(function (p) { return p.id; }); },
    choices: function (place) { return BY_PLACE[place] ? BY_PLACE[place].choices.slice() : []; },
    isSafe: function (place, choiceId) {
      var p = BY_PLACE[place];
      if (!p) return false;
      var c = p.choices.find(function (x) { return x.id === choiceId; });
      return !!(c && c.safe);
    },
    choiceInfo: function (place, choiceId) {
      var p = BY_PLACE[place];
      if (!p) return null;
      return p.choices.find(function (x) { return x.id === choiceId; }) || null;
    },
    tasksDone: function (selected) {
      var map = selected || {};
      return model.TASKS.filter(function (t) {
        return TASK_REQ[t].every(function (pl) { return model.isSafe(pl, map[pl]); });
      });
    }
  };

  /* ---------- drawing kit ---------- */
  function g(x, y, s, inner, cls) {
    return '<g' + (cls ? ' class="' + cls + '"' : '') + ' transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')">' + inner + '</g>';
  }
  function okMark(x, y) {
    return '<g class="ok-mark"><circle cx="' + x + '" cy="' + y + '" r="15" fill="' + GREEN + '"/>' +
      '<path d="M' + (x - 6) + ',' + y + ' l4,5 l9,-10" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></g>';
  }
  function noMark(x, y, r) {
    r = r || 15;
    var d = (r * 0.65).toFixed(1);
    return '<g class="no-mark"><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fef2f2" stroke="' + RED + '" stroke-width="4"/>' +
      '<path d="M' + (x - d) + ',' + (y - d) + ' L' + (x + +d) + ',' + (y + +d) + ' M' + (x + +d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + +d) + '" stroke="' + RED + '" stroke-width="4" stroke-linecap="round"/></g>';
  }
  function spotPin(x, y, fill) {
    return '<g class="spot-pin"><circle cx="' + x + '" cy="' + y + '" r="13" fill="' + (fill || BLUE) + '" stroke="#fff" stroke-width="3"/>' +
      '<circle cx="' + x + '" cy="' + y + '" r="4.5" fill="#fff"/></g>';
  }

  function schoolTourWidget(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi;
    KL.ui.addStyle('s3-school-safety',
      '.ss{display:flex;flex-direction:column;gap:.65rem}' +
      '.ss-tabs{display:grid;grid-template-columns:repeat(2,1fr);gap:.45rem}' +
      '.ss-tab{min-height:48px;padding:.4rem .55rem;border:3px solid var(--line);border-radius:12px;background:#fff;cursor:pointer;font-weight:800;font-size:.96rem}' +
      '.ss-tab[data-active="1"]{border-color:#2563eb;background:#eff6ff}' +
      '.ss-tab[data-done="1"]{border-color:#16a34a;background:#f0fdf4}' +
      '.ss-list{display:flex;flex-direction:column;gap:.45rem}' +
      '.ss-opt{min-height:52px;padding:.55rem .75rem;text-align:left;border:3px solid var(--line);border-radius:12px;background:#fff;cursor:pointer;font-weight:800;font-size:.98rem;line-height:1.3}' +
      '.ss-opt[data-state="ok"]{border-color:#16a34a;background:#f0fdf4}' +
      '.ss-opt[data-state="bad"]{border-color:#dc2626;background:#fef2f2}' +
      '.ss .wk-btn{min-height:48px;font-size:1rem}');

    var current = 'stairs';
    var selected = {};
    var wrap = h('div.ss', { 'data-role': 'ss-board' });
    var tabs = h('div.ss-tabs', { 'data-role': 'ss-tabs' });
    var list = h('div.ss-list', { 'data-role': 'ss-choices' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'ss-msg' });
    var tabBtns = {};

    function say(b) { KL.ui.clear(msg).appendChild(bi(b)); if (KL.speak && KL.speak.say) KL.speak.say(b); }

    PLACES.forEach(function (pl) {
      var b = h('button.ss-tab', { type: 'button', 'data-place': pl.id, 'data-role': 'place-' + pl.id }, bi(pl.name));
      b.addEventListener('click', function () {
        current = pl.id;
        KL.ui.clear(msg);
        draw();
      });
      tabBtns[pl.id] = b;
      tabs.appendChild(b);
    });

    var reset = h('button.wk-btn', { type: 'button', 'data-role': 'reset' }, bi(q('Đi lại từ đầu', 'Tour again')));
    reset.addEventListener('click', function () { selected = {}; current = 'stairs'; KL.ui.clear(msg); draw(); });

    function draw() {
      PLACES.forEach(function (pl) {
        var tb = tabBtns[pl.id];
        tb.setAttribute('data-active', pl.id === current ? '1' : '0');
        tb.setAttribute('data-done', model.isSafe(pl.id, selected[pl.id]) ? '1' : '0');
      });
      KL.ui.clear(list);
      var pl = BY_PLACE[current];
      pl.choices.forEach(function (ch) {
        var b = h('button.ss-opt', { type: 'button', 'data-choice': ch.id, 'data-role': 'choice-' + ch.id }, bi(ch.text));
        if (selected[current] === ch.id) {
          b.setAttribute('data-state', ch.safe ? 'ok' : 'bad');
        }
        b.addEventListener('click', function () { pick(current, ch.id); });
        list.appendChild(b);
      });
      var safeCount = PLACES.filter(function (p) { return model.isSafe(p.id, selected[p.id]); }).length;
      wrap.setAttribute('data-safe-count', String(safeCount));
    }

    function pick(placeId, choiceId) {
      selected[placeId] = choiceId;
      var info = model.choiceInfo(placeId, choiceId);
      draw();
      if (info) say(info.reason);
      var done = model.tasksDone(selected);
      done.forEach(function (t) { ctx.done(t); });
      if (done.indexOf('safe-all') >= 0) {
        say(q('Xuất sắc! Con đã chọn đúng cách giữ an toàn và sạch sẽ ở cả 4 khu vực trong trường.',
          'Well done! You picked the safe and clean choice in all 4 school areas.'));
      }
    }

    wrap.appendChild(tabs);
    wrap.appendChild(list);
    wrap.appendChild(msg);
    wrap.appendChild(reset);
    host.appendChild(wrap);
    draw();
    return { destroy: function () {} };
  }

  schoolTourWidget.model = model;
  schoolTourWidget.draw = { g: g, okMark: okMark, noMark: noMark, spotPin: spotPin };
  KL.registerWidget('s3-school-safety/school-tour', schoolTourWidget);
})(typeof window !== 'undefined' ? window : globalThis);
