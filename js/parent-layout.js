/* Layout of the parents' page (#/parent). Several modules add their own blocks to it (views.js, insight-views.js, arena-views.js,
 * gold.js, mock-exams.js, today.js, today-path.js). This file runs last and puts them in an order parents can follow:
 *   1. one tab per child; only the chosen child is shown (default: the active learner);
 *   2. for that child: the courses first, each folded to one line (counts), open when something needs attention;
 *      then "Hoạt động và Cúp Vàng", "Bài học và mở khoá", "Đổi tên, xoá tiến độ", folded;
 *   3. what concerns every child (comparison of mistakes, AI analysis) folded; backup and app info last.
 * Nothing is computed twice: the old "kỹ năng bé từng vướng" rows of Toán are left out, the five answers already say it. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.views || !KL.ui || !KL.today) return;
  var V = KL.views, ui = KL.ui, h = ui.h, bi = ui.bi, T = KL.today;
  function B(vi, en) { return { vi: vi, en: en }; }
  var chosen = null, opened = {};   // the chosen child and folds the parent opened or closed: kept when the page is drawn again

  function fold(name, title, body, open, extra) {
    if (opened[name] != null) open = opened[name];
    var attrs = { 'data-fold': name, open: open ? true : null, ontoggle: function (e) { opened[name] = e.currentTarget.open; } };
    return h('details.parent-fold', attrs, [h('summary', null, [bi(title, 'span', 'parent-fold-title'), extra ? bi(extra, 'span', 'parent-fold-note') : null]), h('div.parent-fold-body', null, body)]);
  }
  function courseLine(c) {
    if (!c.seen) return B('Chưa có dữ liệu: cần kiểm tra thêm', 'No data yet: needs more checking');
    var vi = [], en = [];
    if (c.stuck) { vi.push('🔴 ' + c.stuck + ' đang vướng'); en.push('🔴 ' + c.stuck + ' stuck'); }
    if (c.understood) { vi.push('🟢 ' + c.understood + ' tự làm được'); en.push('🟢 ' + c.understood + ' on their own'); }
    if (c.check) { vi.push('⚪ ' + c.check + ' cần kiểm tra thêm'); en.push('⚪ ' + c.check + ' to check'); }
    if (!vi.length) { vi.push('đã có ' + c.seen + ' kỹ năng có câu trả lời'); en.push(c.seen + ' skills answered'); }
    return B(vi.join(' · '), en.join(' · '));
  }
  function child(box, p, gold) {
    var pick = function (sel) { var el = box.querySelector(sel); return el; };
    var head = pick('.card-head'), stats = pick('.stat-row'), chart = pick('.activity');
    var chartTitle = chart && chart.previousElementSibling && chart.previousElementSibling.tagName === 'H3' ? chart.previousElementSibling : null;
    var nameRow = pick('[data-name-input]') ? pick('[data-name-input]').closest('.row') : null;
    var table = pick('.table-scroll');
    var unlockAll = pick('[data-act="unlock-all"]') ? pick('[data-act="unlock-all"]').closest('label') : null;
    var early = pick('[data-act="mock-early"]') ? pick('[data-act="mock-early"]').closest('label') : null;
    var reset = pick('.btn-danger') ? pick('.btn-danger').closest('.row') : null;
    var oldRows = pick('[data-today-parent]');
    if (oldRows) oldRows.remove();
    var goldBox = gold ? gold.querySelector('[data-gold-profile="' + p.id + '"]') : null;
    var rest = Array.prototype.slice.call(box.children).filter(function (el) { return [head, stats, chartTitle, chart, nameRow, table, unlockAll, early, reset].indexOf(el) < 0; });

    var courses = T.coursesOf(p).map(function (c) { return { id: c, n: V.pathCounts(p, c), el: V.pathReport(p, c) }; }).filter(function (c) { return c.el; });
    var any = courses.some(function (c) { return c.n.stuck || c.n.causes; });
    var firstSeen = courses.filter(function (c) { return c.n.seen; })[0] || courses[0];
    var folds = courses.map(function (c) {
      var open = c.n.stuck || c.n.causes || (!any && c === firstSeen);
      var f = fold(p.id + ':course-' + c.id, c.n.label, [c.el], open, courseLine(c.n));
      f.setAttribute('data-course-fold', c.id);
      return f;
    });
    var stuck = courses.reduce(function (s, c) { return s + c.n.stuck; }, 0);
    var overview = h('p.parent-overview', { 'data-parent-overview': p.id }, bi(stuck
      ? B('Đang vướng ' + stuck + ' phần. Mở môn có dấu 🔴 để xem nguyên nhân và việc nên làm hôm nay.', stuck + (stuck === 1 ? ' part is' : ' parts are') + ' stuck. Open a course marked 🔴 for the cause and what to do today.')
      : B('Không có phần nào đang vướng. Mỗi môn có một việc nên làm hôm nay.', 'Nothing is stuck. Each course has one thing to do today.'), 'span'));

    ui.clear(box);
    ui.add(box, [head, overview, stats,
      h('div.parent-courses', null, folds),
      fold(p.id + ':activity', B('Hoạt động 14 ngày và Cúp Vàng', 'Last 14 days and gold cups'), [chartTitle, chart, goldBox], false),
      fold(p.id + ':lessons', B('Bài học, mở khoá và đề thi thử', 'Lessons, unlocking and practice tests'), [table, unlockAll, early], false),
      fold(p.id + ':settings', B('Đổi tên, xoá tiến độ', 'Rename, reset progress'), [nameRow, reset], false)
    ].concat(rest));
    return stuck;
  }

  var show = V.parent;
  V.parent = function (main) {
    show.apply(V, arguments);
    var page = main.querySelector('[data-view="parent"]');
    if (!page) return;
    var boxes = Array.prototype.slice.call(page.querySelectorAll('.parent-profile[data-profile]'));
    if (!boxes.length) return;
    var gold = page.querySelector('[data-view="gold-report"]');
    var ids = boxes.map(function (b) { return b.getAttribute('data-profile'); });
    var active = KL.store.active();
    if (!chosen || ids.indexOf(chosen) < 0) chosen = active && ids.indexOf(active.id) >= 0 ? active.id : ids[0];
    var tabs = h('div.parent-tabs', { role: 'group', 'aria-label': KL.i18n.plain(B('Chọn bé', 'Choose a child')) });
    function select(id) {
      chosen = id;
      boxes.forEach(function (b) { b.hidden = b.getAttribute('data-profile') !== id; });
      Array.prototype.forEach.call(tabs.children, function (t) { t.setAttribute('aria-pressed', String(t.getAttribute('data-parent-tab') === id)); });
    }
    boxes.forEach(function (box) {
      var p = KL.store.profile(box.getAttribute('data-profile'));
      if (!p) return;
      var stuck = child(box, p, gold);
      tabs.appendChild(h('button.parent-tab', { type: 'button', 'data-parent-tab': p.id, onclick: function () { select(p.id); } }, [
        V.avatar ? V.avatar(p, 22) : null, h('span', { text: p.name }), bi(KL.t('grade', { n: p.grade }), 'span', 'muted small'),
        stuck ? h('span.parent-tab-flag', { title: KL.i18n.plain(B(stuck + ' phần đang vướng', stuck + (stuck === 1 ? ' part stuck' : ' parts stuck'))) }, bi(B('🔴 ' + stuck, '🔴 ' + stuck))) : null]));
    });
    page.insertBefore(h('section.card.parent-who', null, [bi(B('Theo dõi từng bé', 'Follow each child'), 'h2'), tabs]), boxes[0]);
    select(chosen);

    /* blocks about every child: after the children, folded */
    var after = boxes[boxes.length - 1];
    var shared = [];
    if (gold) {
      if (gold.querySelector('[data-gold-profile]') || gold.childElementCount > 1) shared.push(fold('gold-sync', B('Cúp Vàng: đồng bộ giữa các máy', 'Gold cups: sync between devices'), [gold], false));
      else gold.remove();
    }
    var insights = page.querySelector('[data-view="parent-insights"]');
    if (insights) shared.push(fold('insights', B('So sánh lỗi hay sai giữa các bé', 'Mistakes of the children side by side'), [insights], false));
    var ai = page.querySelector('[data-view="parent-ai"]');
    if (ai) shared.push(fold('ai', B('Phân tích thêm bằng AI', 'Extra analysis with AI'), [ai], false));
    shared.reverse().forEach(function (f) { after.after(f); });
  };
})(typeof window !== 'undefined' ? window : globalThis);
