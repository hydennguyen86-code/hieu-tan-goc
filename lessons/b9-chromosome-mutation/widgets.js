(function (root) {
  'use strict';
  var KL = root.KL;

  var BASE = ['A', 'B', 'C', 'D', 'E'];

  var model = {
    BASE: BASE,
    mutate: function (kind) {
      var before = BASE.slice();
      var after;
      var changed;
      if (kind === 'deletion') {
        after = ['A', 'B', 'D', 'E'];
        changed = 'C';
      } else if (kind === 'duplication') {
        after = ['A', 'B', 'C', 'C', 'D', 'E'];
        changed = 'C';
      } else if (kind === 'inversion') {
        after = ['A', 'D', 'C', 'B', 'E'];
        changed = 'BCD';
      } else if (kind === 'translocation') {
        after = ['A', 'B', 'C', 'D', 'E', 'M'];
        changed = 'M';
      } else {
        after = before.slice();
        changed = '';
      }
      return {
        kind: kind,
        before: before,
        after: after,
        beforeLength: before.length,
        afterLength: after.length,
        changed: changed
      };
    }
  };

  var META = {
    deletion: {
      viLabel: 'Mất đoạn (mất C)', enLabel: 'Deletion (lose C)',
      viMsg: 'Mất đoạn làm giảm số lượng gene trên NST (ví dụ hội chứng mèo kêu mất đoạn NST số 5).',
      enMsg: 'Deletion removes genes from the chromosome (e.g., cri-du-chat syndrome on chromosome 5).'
    },
    duplication: {
      viLabel: 'Lặp đoạn (lặp C)', enLabel: 'Duplication (repeat C)',
      viMsg: 'Lặp đoạn làm tăng số bản sao của một đoạn gene (ví dụ mắt dẹt ở ruồi giấm).',
      enMsg: 'Duplication repeats a gene segment (e.g., bar-eye trait in fruit flies).'
    },
    inversion: {
      viLabel: 'Đảo đoạn (B-C-D -> D-C-B)', enLabel: 'Inversion (B-C-D -> D-C-B)',
      viMsg: 'Đảo đoạn giữ nguyên số lượng đoạn nhưng quay ngược 180° trình tự các gene.',
      enMsg: 'Inversion keeps segment count the same but flips gene order by 180 degrees.'
    },
    translocation: {
      viLabel: 'Chuyển đoạn (gắn thêm M)', enLabel: 'Translocation (add M)',
      viMsg: 'Chuyển đoạn trao đổi đoạn giữa các NST không tương đồng (như giữa NST số 9 và 22).',
      enMsg: 'Translocation moves a segment from a non-homologous chromosome (like chromosomes 9 and 22).'
    }
  };

  function clearSvg(svg) {
    while (svg.firstChild) svg.removeChild(svg.firstChild);
  }

  function drawRow(svg, y, segments, highlightSet, fillNorm, fillHi) {
    var count = segments.length;
    var segW = count <= 5 ? 58 : 50;
    var gap = 6;
    var totalW = count * segW + (count - 1) * gap;
    var startX = Math.round((400 - totalW) / 2);
    for (var i = 0; i < count; i++) {
      var seg = segments[i];
      var isHi = highlightSet[seg] === true || (highlightSet.idx === i);
      var x = startX + i * (segW + gap);
      svg.appendChild(KL.svg.el('rect', {
        x: x, y: y, width: segW, height: 42, rx: 8,
        fill: isHi ? fillHi : fillNorm,
        stroke: isHi ? '#fbbf24' : '#64748b',
        'stroke-width': isHi ? 2.5 : 1.5
      }));
      svg.appendChild(KL.svg.el('text', {
        x: x + segW / 2, y: y + 28,
        'text-anchor': 'middle',
        fill: '#ffffff',
        'font-size': 20,
        'font-weight': '700',
        text: seg
      }));
    }
  }

  function mount(container, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    var current = 'deletion';
    var seen = { deletion: true, duplication: false, inversion: false, translocation: false };

    var rootEl = h('div', { className: 'wk-wrap' });
    var ctrl = h('div', { className: 'wk-controls' });
    var kinds = [
      { id: 'deletion', vi: 'Mất đoạn', en: 'Deletion' },
      { id: 'duplication', vi: 'Lặp đoạn', en: 'Duplication' },
      { id: 'inversion', vi: 'Đảo đoạn', en: 'Inversion' },
      { id: 'translocation', vi: 'Chuyển đoạn', en: 'Translocation' }
    ];
    var btns = {};
    kinds.forEach(function (k) {
      var b = h('button', {
        className: 'wk-btn' + (k.id === current ? ' is-active' : ''),
        type: 'button'
      }, [bi({ vi: k.vi, en: k.en }, 'span')]);
      b.addEventListener('click', function () {
        current = k.id;
        seen[k.id] = true;
        Object.keys(btns).forEach(function (key) {
          btns[key].className = 'wk-btn' + (key === current ? ' is-active' : '');
        });
        render();
      });
      btns[k.id] = b;
      ctrl.appendChild(b);
    });

    var svg = KL.svg.create(400, 220, {
      alt: {
        vi: 'So sánh NST gồm 5 đoạn A B C D E trước và sau đột biến cấu trúc',
        en: 'Comparison of chromosome segments A B C D E before and after structural mutation'
      }
    });
    var msg = h('div', { className: 'wk-msg' });

    rootEl.appendChild(ctrl);
    rootEl.appendChild(svg);
    rootEl.appendChild(msg);
    container.appendChild(rootEl);

    function render() {
      clearSvg(svg);
      var res = model.mutate(current);
      var info = META[current];

      svg.appendChild(KL.svg.el('rect', {
        x: 6, y: 6, width: 388, height: 208, rx: 12,
        fill: '#0f172a', stroke: '#334155', 'stroke-width': 1.5
      }));

      svg.appendChild(KL.svg.biText(200, 30, {
        vi: 'Trước đột biến (5 đoạn)',
        en: 'Before mutation (5 segments)'
      }, { size: 19, anchor: 'middle', fill: '#94a3b8', bold: true }));
      drawRow(svg, 46, res.before, {}, '#1e293b', '#1e293b');

      svg.appendChild(KL.svg.biText(200, 126, {
        vi: 'Sau: ' + info.viLabel,
        en: 'After: ' + info.enLabel
      }, { size: 19, anchor: 'middle', fill: '#fbbf24', bold: true }));

      var hi = {};
      if (current === 'duplication') hi = { C: true };
      if (current === 'inversion') hi = { B: true, C: true, D: true };
      if (current === 'translocation') hi = { M: true };
      drawRow(svg, 152, res.after, hi, '#0c4a6e', '#7c2d12');

      msg.innerHTML = '';
      msg.appendChild(bi({ vi: info.viMsg, en: info.enMsg }, 'span'));

      if (ctx && ctx.completeTask) {
        if (seen.deletion && seen.duplication) ctx.completeTask('b9cm-t1');
        if (seen.inversion) ctx.completeTask('b9cm-t2');
        if (seen.translocation) ctx.completeTask('b9cm-t3');
      }
    }

    render();
  }

  mount.model = model;
  KL.registerWidget('b9-chromosome-mutation/chrom-editor', mount);
})(typeof window !== 'undefined' ? window : globalThis);
