(function (root) {
  'use strict';
  var KL = root.KL;

  var LEVELS = {
    unrelated: {
      relation: 'unrelated',
      level: 'low',
      rank: 1,
      bars: 1,
      viTitle: 'Không cùng huyết thống',
      enTitle: 'Unrelated parents',
      viLevel: 'Thấp (quần thể tự nhiên: 3 – 4%)',
      enLevel: 'Low (general population: 3 – 4%)',
      viMsg: 'Hai người không cùng họ hàng ít mang chung allele lặn gây bệnh nên nguy cơ con đồng hợp lặn ở mức thấp (3 – 4% theo SGK).',
      enMsg: 'Unrelated parents rarely share the same rare recessive disease allele, keeping risk low (3 – 4% in the textbook).',
      color: '#34d399',
      bg: '#064e3b'
    },
    distant: {
      relation: 'distant',
      level: 'medium',
      rank: 2,
      bars: 2,
      viTitle: 'Họ hàng xa (ngoài 3 đời)',
      enTitle: 'Distant relatives (beyond 3 gen.)',
      viLevel: 'Trung bình (giả định 4–5 đời)',
      enLevel: 'Moderate (4–5 generations apart)',
      viMsg: 'Cách xa 4–5 đời làm xác suất cùng nhận chung allele lặn từ tổ tiên giảm đi đáng kể so với họ hàng gần.',
      enMsg: 'Being 4–5 generations apart markedly reduces the chance of inheriting the same recessive allele from a shared ancestor.',
      color: '#fbbf24',
      bg: '#451a03'
    },
    close: {
      relation: 'close',
      level: 'high',
      rank: 3,
      bars: 4,
      viTitle: 'Họ hàng trong phạm vi 3 đời',
      enTitle: 'Within 3 generations (prohibited)',
      viLevel: 'Rất cao (cận huyết: 20 – 30%)',
      enLevel: 'Very high (consanguineous: 20 – 30%)',
      viMsg: 'Kết hôn trong phạm vi 3 đời dễ làm hai allele lặn có hại gặp nhau thành đồng hợp lặn (SGK nêu 20 – 30% con cháu bị ảnh hưởng); Luật nghiêm cấm.',
      enMsg: 'Marriage within 3 generations raises the chance of pairing harmful recessive alleles (20 – 30% affected in the textbook); Vietnamese law prohibits it.',
      color: '#f87171',
      bg: '#450a0a'
    }
  };

  var model = {
    RELATIONS: ['unrelated', 'distant', 'close'],
    riskLevel: function (relation) {
      var key = LEVELS[relation] ? relation : 'unrelated';
      var item = LEVELS[key];
      return {
        relation: item.relation,
        level: item.level,
        rank: item.rank,
        bars: item.bars,
        prohibited: key === 'close'
      };
    }
  };

  function clearSvg(svg) {
    while (svg.firstChild) svg.removeChild(svg.firstChild);
  }

  function mount(container, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    var current = 'unrelated';
    var seen = { unrelated: true, distant: false, close: false };

    var rootEl = h('div', { className: 'wk-wrap' });
    var ctrl = h('div', { className: 'wk-controls' });
    var order = [
      { id: 'unrelated', vi: 'Không cùng huyết thống', en: 'Unrelated' },
      { id: 'distant', vi: 'Họ hàng xa (> 3 đời)', en: 'Distant (> 3 gen.)' },
      { id: 'close', vi: 'Trong phạm vi 3 đời', en: 'Within 3 gen.' }
    ];
    var btns = {};
    order.forEach(function (o) {
      var b = h('button', {
        className: 'wk-btn' + (o.id === current ? ' is-active' : ''),
        type: 'button'
      }, [bi({ vi: o.vi, en: o.en }, 'span')]);
      b.addEventListener('click', function () {
        current = o.id;
        seen[o.id] = true;
        Object.keys(btns).forEach(function (k) {
          btns[k].className = 'wk-btn' + (k === current ? ' is-active' : '');
        });
        render();
      });
      btns[o.id] = b;
      ctrl.appendChild(b);
    });

    var svg = KL.svg.create(400, 220, {
      alt: {
        vi: 'Mức độ nguy cơ gặp cặp gene lặn gây bệnh theo quan hệ họ hàng',
        en: 'Relative risk of pairing recessive disease alleles by family relationship'
      }
    });
    var msg = h('div', { className: 'wk-msg' });

    rootEl.appendChild(ctrl);
    rootEl.appendChild(svg);
    rootEl.appendChild(msg);
    container.appendChild(rootEl);

    function render() {
      clearSvg(svg);
      var item = LEVELS[current];

      svg.appendChild(KL.svg.el('rect', {
        x: 6, y: 6, width: 388, height: 208, rx: 12,
        fill: '#0f172a', stroke: '#334155', 'stroke-width': 1.5
      }));

      svg.appendChild(KL.svg.biText(200, 34, {
        vi: item.viTitle,
        en: item.enTitle
      }, { size: 19, anchor: 'middle', fill: '#f8fafc', bold: true }));

      var totalBars = 4;
      var barW = 72;
      var gap = 14;
      var startX = Math.round((400 - (totalBars * barW + (totalBars - 1) * gap)) / 2);
      for (var i = 0; i < totalBars; i++) {
        var filled = i < item.bars;
        svg.appendChild(KL.svg.el('rect', {
          x: startX + i * (barW + gap), y: 74, width: barW, height: 42, rx: 8,
          fill: filled ? item.color : '#1e293b',
          stroke: filled ? '#ffffff' : '#475569',
          'stroke-width': 1.5
        }));
      }

      svg.appendChild(KL.svg.el('rect', {
        x: 24, y: 132, width: 352, height: 68, rx: 10,
        fill: item.bg, stroke: item.color, 'stroke-width': 2
      }));
      svg.appendChild(KL.svg.biText(200, 160, {
        vi: item.viLevel,
        en: item.enLevel
      }, { size: 19, anchor: 'middle', fill: '#ffffff', bold: true }));

      msg.innerHTML = '';
      msg.appendChild(bi({ vi: item.viMsg, en: item.enMsg }, 'span'));

      if (ctx && ctx.completeTask) {
        if (seen.unrelated) ctx.completeTask('b9hg-t1');
        if (seen.distant) ctx.completeTask('b9hg-t2');
        if (seen.close) ctx.completeTask('b9hg-t3');
      }
    }

    render();
  }

  mount.model = model;
  KL.registerWidget('b9-human-genetics/consanguinity-risk', mount);
})(typeof window !== 'undefined' ? window : globalThis);
