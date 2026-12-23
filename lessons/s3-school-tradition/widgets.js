/* Widget: s3-school-tradition/school-calendar — Lịch hoạt động năm học (TN&XH 3 · Bài 6) */
(function (root) {
  'use strict';
  var KL = root.KL;

  var EVENTS = [
    { id: 'khai-giang', month: 9, vi: 'Lễ Khai giảng năm học mới', en: 'Opening Ceremony (new school year)' },
    { id: 'nha-giao', month: 11, vi: 'Ngày Nhà giáo Việt Nam (20/11)', en: 'Vietnamese Teachers’ Day (Nov 20)' },
    { id: 'hoi-khoe', month: 3, vi: 'Hội khoẻ Phù Đổng (ví dụ: vào mùa xuân)', en: 'School Sports Day (e.g. in spring)' },
    { id: 'ngay-sach', month: 4, vi: 'Ngày hội Đọc sách (21/4)', en: 'School Book Day (Apr 21)' },
    { id: 'tong-ket', month: 5, vi: 'Lễ Tổng kết năm học', en: 'End-of-Year Closing Ceremony' }
  ];

  var MONTHS = [9, 11, 3, 4, 5];

  var TASKS = [
    { id: 't-sem1', text: { vi: 'Xếp đúng 2 hoạt động học kì I (Tháng 9 và Tháng 11)', en: 'Place both Term 1 events (Sep and Nov) right' } },
    { id: 't-sem2', text: { vi: 'Xếp đúng 3 hoạt động học kì II (Tháng 3, 4, 5)', en: 'Place all 3 Term 2 events (Mar, Apr, May) right' } },
    { id: 't-all', text: { vi: 'Hoàn thành đủ lịch 5 hoạt động năm học', en: 'Complete all 5 school-year events correctly' } }
  ];

  function events() {
    return EVENTS.map(function (e) { return { id: e.id, month: e.month, vi: e.vi, en: e.en }; });
  }

  function monthOf(id) {
    var f = EVENTS.find(function (e) { return e.id === id; });
    return f ? f.month : null;
  }

  function check(placement) {
    placement = placement || {};
    var right = 0, wrong = [];
    EVENTS.forEach(function (e) {
      if (Number(placement[e.id]) === e.month) right++;
      else if (placement[e.id] != null) wrong.push(e.id);
    });
    return { right: right, total: EVENTS.length, wrong: wrong, allCorrect: right === EVENTS.length && wrong.length === 0 };
  }

  function tasksDone(placement) {
    placement = placement || {};
    var done = {};
    var sem1 = Number(placement['khai-giang']) === 9 && Number(placement['nha-giao']) === 11;
    var sem2 = Number(placement['hoi-khoe']) === 3 && Number(placement['ngay-sach']) === 4 && Number(placement['tong-ket']) === 5;
    if (sem1) done['t-sem1'] = true;
    if (sem2) done['t-sem2'] = true;
    if (sem1 && sem2) done['t-all'] = true;
    return done;
  }

  var model = { TASKS: TASKS, events: events, monthOf: monthOf, check: check, tasksDone: tasksDone };

  function widget(container, ctx) {
    var placement = {};

    function render() {
      var res = check(placement);
      if (ctx && ctx.done) {
        var done = tasksDone(placement);
        Object.keys(done).forEach(function (tid) { ctx.done(tid); });
      }
      var rows = EVENTS.map(function (e) {
        var cur = placement[e.id];
        var isRight = Number(cur) === e.month;
        var badge = cur == null ? '' : (isRight ? ' ✓' : ' ✗');
        var border = cur == null ? '#cbd5e1' : (isRight ? '#16a34a' : '#dc2626');
        var btns = MONTHS.map(function (m) {
          var on = Number(cur) === m;
          return '<button data-id="' + e.id + '" data-m="' + m + '" style="padding:4px 8px;border-radius:6px;border:1px solid ' + (on ? '#1d4ed8' : '#94a3b8') + ';background:' + (on ? '#dbeafe' : '#f8fafc') + ';font-weight:700;cursor:pointer;">T' + m + '</button>';
        }).join(' ');
        return '<div style="padding:8px 10px;border-radius:10px;border:2px solid ' + border + ';background:#fff;margin-bottom:6px;">' +
          '<div style="font-weight:700;color:#0f172a;margin-bottom:4px;">' + e.vi + badge + '</div>' +
          '<div style="font-size:12px;color:#475569;margin-bottom:6px;">' + e.en + '</div>' +
          '<div style="display:flex;gap:5px;flex-wrap:wrap;">' + btns + '</div></div>';
      }).join('');

      container.innerHTML =
        '<div style="font-family:system-ui,sans-serif;max-width:460px;margin:0 auto;">' +
          '<div style="margin-bottom:8px;font-weight:700;color:#1e293b;">Đúng: ' + res.right + '/' + res.total + ' hoạt động</div>' +
          rows +
        '</div>';

      container.querySelectorAll('button[data-id]').forEach(function (btn) {
        btn.onclick = function () {
          placement[btn.getAttribute('data-id')] = Number(btn.getAttribute('data-m'));
          render();
        };
      });
    }
    render();
  }

  widget.model = model;
  KL.registerWidget('s3-school-tradition/school-calendar', widget);
})(typeof window !== 'undefined' ? window : globalThis);
