/* Widget: m3-midpoint/find-midpoint — Tìm trung điểm trên thước kẻ (Toán 3 · Bài 16) */
(function (root) {
  'use strict';
  var KL = root.KL;

  var SEGMENTS = [
    { id: 'ab8', labelA: 'A', labelB: 'B', a: 0, b: 10 },
    { id: 'cd12', labelA: 'C', labelB: 'D', a: 4, b: 14 },
    { id: 'ef6', labelA: 'E', labelB: 'F', a: 2, b: 8 }
  ];

  var TASKS = [
    { id: 't-between', text: { vi: 'Đặt M nằm giữa A và B nhưng không phải trung điểm', en: 'Place M between A and B but not at the midpoint' } },
    { id: 't-mid8', text: { vi: 'Tìm đúng trung điểm của đoạn AB dài 10 cm', en: 'Find the exact midpoint of 10 cm segment AB' } },
    { id: 't-mid12', text: { vi: 'Chuyển sang đoạn CD dài 10 cm, đặt chỗ khác, và tìm trung điểm', en: 'Switch to 10 cm segment CD, placed elsewhere, and find its midpoint' } },
    { id: 't-off', text: { vi: 'Thử đưa M ra ngoài đoạn hoặc nhấc M lệch khỏi đường thẳng', en: 'Try moving M outside the segment or off the straight line' } }
  ];

  function segments() {
    return SEGMENTS.map(function (s) {
      return { id: s.id, labelA: s.labelA, labelB: s.labelB, a: s.a, b: s.b, length: Math.abs(s.b - s.a) };
    });
  }

  function between(a, m, b, collinear) {
    if (collinear === false) return false;
    var lo = Math.min(a, b), hi = Math.max(a, b);
    return m > lo && m < hi;
  }

  function midpoint(a, b) {
    return (a + b) / 2;
  }

  function isMidpoint(a, m, b, collinear) {
    if (!between(a, m, b, collinear)) return false;
    return Math.abs((m - a) - (b - m)) < 1e-9;
  }

  function distances(a, m, b) {
    return {
      left: Math.abs(m - a),
      right: Math.abs(b - m),
      total: Math.abs(b - a)
    };
  }

  function status(a, m, b, collinear) {
    if (collinear === false) return 'not-collinear';
    if (!between(a, m, b, true)) return 'outside';
    if (isMidpoint(a, m, b, true)) return 'midpoint';
    return 'between';
  }

  function tasksDone(log) {
    log = log || {};
    var done = {};
    if (log.testedBetween) done['t-between'] = true;
    if (log.foundAb8) done['t-mid8'] = true;
    if (log.foundCd12) done['t-mid12'] = true;
    if (log.testedOff) done['t-off'] = true;
    return done;
  }

  var model = {
    TASKS: TASKS,
    segments: segments,
    between: between,
    midpoint: midpoint,
    isMidpoint: isMidpoint,
    distances: distances,
    status: status,
    tasksDone: tasksDone
  };

  function widget(container, ctx) {
    var segIdx = 0;
    var mPos = 1;
    var collinear = true;
    var log = { testedBetween: false, foundAb8: false, foundCd12: false, testedOff: false };
    var reported = {};

    /* ctx.done(id) là cách app tích việc; mỗi việc báo một lần, chỉ sau thao tác của bé */
    function report(done) {
      Object.keys(done).forEach(function (tid) {
        if (reported[tid]) return;
        reported[tid] = true;
        if (ctx && typeof ctx.done === 'function') ctx.done(tid);
      });
    }

    /* gọi sau khi bé dời hoặc nhấc M; lúc mở bài và lúc đổi đoạn, M do widget đặt nên không tính */
    function record() {
      var seg = SEGMENTS[segIdx];
      var st = status(seg.a, mPos, seg.b, collinear);
      if (st === 'between' && seg.id === 'ab8') log.testedBetween = true;
      if (st === 'midpoint' && seg.id === 'ab8') log.foundAb8 = true;
      if (st === 'midpoint' && seg.id === 'cd12') log.foundCd12 = true;
      if (st === 'outside' || st === 'not-collinear') log.testedOff = true;
      report(tasksDone(log));
    }

    function render() {
      var seg = SEGMENTS[segIdx];
      var st = status(seg.a, mPos, seg.b, collinear);
      var d = distances(seg.a, mPos, seg.b);

      var scale = 24, x0 = 26, yLine = 84;
      function sx(cm) { return x0 + cm * scale; }
      var mY = collinear ? yLine : yLine - 34;

      var ticks = '';
      for (var i = 0; i <= 14; i++) {
        var tx = sx(i);
        ticks += '<line x1="' + tx + '" y1="112" x2="' + tx + '" y2="' + (i % 2 === 0 ? 128 : 122) + '" stroke="#475569" stroke-width="2"/>';
        ticks += '<text x="' + tx + '" y="144" text-anchor="middle" font-size="17" font-weight="700" fill="#334155">' + i + '</text>';
      }

      var statusText = {
        midpoint: { vi: 'TRUNG ĐIỂM! ' + seg.labelA + 'M = M' + seg.labelB + ' = ' + d.left + ' cm', en: 'MIDPOINT! ' + seg.labelA + 'M = M' + seg.labelB + ' = ' + d.left + ' cm', color: '#15803d', bg: '#dcfce7' },
        between: { vi: 'Điểm ở giữa (chưa cách đều: ' + d.left + ' cm và ' + d.right + ' cm)', en: 'In between, not equal yet (' + d.left + ' cm and ' + d.right + ' cm)', color: '#b45309', bg: '#fef3c7' },
        'not-collinear': { vi: 'Không thẳng hàng! M bị nhấc lệch khỏi đoạn thẳng.', en: 'Not collinear! M is lifted off the straight line.', color: '#dc2626', bg: '#fee2e2' },
        outside: { vi: 'Không nằm giữa hai đầu đoạn thẳng.', en: 'Not between the two endpoints.', color: '#dc2626', bg: '#fee2e2' }
      }[st];

      var segBtns = SEGMENTS.map(function (s, idx) {
        var active = idx === segIdx;
        return '<button data-seg="' + idx + '" style="padding:6px 12px;border-radius:8px;border:2px solid ' + (active ? '#1d4ed8' : '#cbd5e1') + ';background:' + (active ? '#dbeafe' : '#fff') + ';font-weight:700;cursor:pointer;">' + s.labelA + s.labelB + ' (' + (s.b - s.a) + ' cm)</button>';
      }).join(' ');

      container.innerHTML =
        '<div style="font-family:system-ui,sans-serif;max-width:440px;margin:0 auto;">' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">' + segBtns + '</div>' +
          '<svg viewBox="0 0 390 162" style="width:100%;background:#f8fafc;border-radius:12px;border:1px solid #cbd5e1;">' +
            '<rect x="14" y="112" width="362" height="40" rx="6" fill="#fef9c3" stroke="#ca8a04" stroke-width="2"/>' +
            ticks +
            '<line x1="' + sx(seg.a) + '" y1="' + yLine + '" x2="' + sx(seg.b) + '" y2="' + yLine + '" stroke="#1d4ed8" stroke-width="5" stroke-linecap="round"/>' +
            '<circle cx="' + sx(seg.a) + '" cy="' + yLine + '" r="6" fill="#1d4ed8"/>' +
            '<circle cx="' + sx(seg.b) + '" cy="' + yLine + '" r="6" fill="#1d4ed8"/>' +
            '<text x="' + sx(seg.a) + '" y="68" text-anchor="middle" font-size="18" font-weight="800" fill="#1d4ed8">' + seg.labelA + '</text>' +
            '<text x="' + sx(seg.b) + '" y="68" text-anchor="middle" font-size="18" font-weight="800" fill="#1d4ed8">' + seg.labelB + '</text>' +
            '<circle cx="' + sx(mPos) + '" cy="' + mY + '" r="8" fill="' + statusText.color + '"/>' +
            '<text x="' + sx(mPos) + '" y="' + (mY - 14) + '" text-anchor="middle" font-size="18" font-weight="800" fill="' + statusText.color + '">M (' + mPos + ')</text>' +
          '</svg>' +
          '<div style="display:flex;align-items:center;gap:8px;margin:10px 0;flex-wrap:wrap;">' +
            '<button data-move="-1" style="padding:6px 12px;border-radius:8px;border:1px solid #94a3b8;background:#fff;font-weight:700;cursor:pointer;">− 1 cm</button>' +
            '<button data-move="1" style="padding:6px 12px;border-radius:8px;border:1px solid #94a3b8;background:#fff;font-weight:700;cursor:pointer;">+ 1 cm</button>' +
            '<button data-col="1" style="padding:6px 12px;border-radius:8px;border:1px solid #94a3b8;background:' + (collinear ? '#fff' : '#fee2e2') + ';font-weight:700;cursor:pointer;">' + (collinear ? 'Nhấc M lệch dòng / Lift M off line' : 'Đưa M về thẳng hàng / Put M on line') + '</button>' +
          '</div>' +
          '<div style="padding:10px 12px;border-radius:10px;background:' + statusText.bg + ';color:' + statusText.color + ';font-weight:700;">' +
            '<div>' + statusText.vi + '</div>' +
            '<div style="font-size:13px;opacity:0.9;">' + statusText.en + '</div>' +
          '</div>' +
        '</div>';

      container.querySelectorAll('[data-seg]').forEach(function (btn) {
        btn.onclick = function () {
          segIdx = Number(btn.getAttribute('data-seg'));
          mPos = SEGMENTS[segIdx].a + 1;
          collinear = true;
          render();
        };
      });
      container.querySelectorAll('[data-move]').forEach(function (btn) {
        btn.onclick = function () {
          mPos = Math.max(0, Math.min(14, mPos + Number(btn.getAttribute('data-move'))));
          record();
          render();
        };
      });
      var colBtn = container.querySelector('[data-col]');
      if (colBtn) {
        colBtn.onclick = function () {
          collinear = !collinear;
          record();
          render();
        };
      }
    }

    render();
  }

  widget.model = model;
  KL.registerWidget('m3-midpoint/find-midpoint', widget);
})(typeof window !== 'undefined' ? window : globalThis);
