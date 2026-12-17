(function (root) {
  'use strict';

  var KL = root.KL;
  var PARENTS = ['AABB', 'AaBb', 'Aabb', 'aaBb', 'aabb'];

  function normalizePair(ch1, ch2) {
    if (ch1 === ch1.toUpperCase() && ch2 === ch2.toLowerCase()) return ch1 + ch2;
    if (ch2 === ch2.toUpperCase() && ch1 === ch1.toLowerCase()) return ch2 + ch1;
    return ch1 + ch2;
  }

  function gametes(genotype) {
    var a1 = genotype[0], a2 = genotype[1], b1 = genotype[2], b2 = genotype[3];
    return [a1 + b1, a1 + b2, a2 + b1, a2 + b2];
  }

  function combine(g1, g2) {
    return normalizePair(g1[0], g2[0]) + normalizePair(g1[1], g2[1]);
  }

  function classifyPhenotype(genotype) {
    var yellow = genotype.indexOf('A') !== -1;
    var round = genotype.indexOf('B') !== -1;
    if (yellow && round) return 'YR';
    if (yellow && !round) return 'YW';
    if (!yellow && round) return 'GR';
    return 'GW';
  }

  function gcd(a, b) {
    a = Math.abs(a);
    b = Math.abs(b);
    while (b) {
      var t = a % b;
      a = b;
      b = t;
    }
    return a || 1;
  }

  function punnett(p1, p2) {
    var g1 = gametes(p1);
    var g2 = gametes(p2);
    var counts = { YR: 0, YW: 0, GR: 0, GW: 0 };
    var genotypeSet = {};
    var cells = [];
    for (var r = 0; r < 4; r++) {
      var row = [];
      for (var c = 0; c < 4; c++) {
        var geno = combine(g1[r], g2[c]);
        var pheno = classifyPhenotype(geno);
        counts[pheno]++;
        genotypeSet[geno] = true;
        row.push({ genotype: geno, phenotype: pheno });
      }
      cells.push(row);
    }
    var nonZero = [counts.YR, counts.YW, counts.GR, counts.GW].filter(function (n) { return n > 0; });
    var g = nonZero.reduce(function (acc, n) { return gcd(acc, n); }, nonZero[0] || 1);
    var ratio = {
      YR: counts.YR / g,
      YW: counts.YW / g,
      GR: counts.GR / g,
      GW: counts.GW / g
    };
    return {
      p1: p1,
      p2: p2,
      g1: g1,
      g2: g2,
      cells: cells,
      counts: counts,
      ratio: ratio,
      uniqueGenotypes: Object.keys(genotypeSet).length,
      total: 16
    };
  }

  var PHENO_META = {
    YR: { vi: 'Vàng, trơn',  en: 'Yellow, round',    bg: '#fef08a', border: '#ca8a04', text: '#854d0e' },
    YW: { vi: 'Vàng, nhăn',  en: 'Yellow, wrinkled', bg: '#fed7aa', border: '#ea580c', text: '#9a3412' },
    GR: { vi: 'Xanh, trơn',  en: 'Green, round',     bg: '#bbf7d0', border: '#16a34a', text: '#166534' },
    GW: { vi: 'Xanh, nhăn',  en: 'Green, wrinkled',  bg: '#cbd5e1', border: '#475569', text: '#1e293b' }
  };

  function punnettWidget(container, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi, svgApi = KL.svg, el = svgApi.el;
    var p1 = 'AaBb';
    var p2 = 'AaBb';

    var wrap = h('div', { class: 'wk-wrap' });
    var presetBar = h('div', { style: 'display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;' });
    var presets = [
      { a: 'AaBb', b: 'AaBb', vi: 'F1 × F1 (AaBb × AaBb)', en: 'F1 × F1 (AaBb × AaBb)' },
      { a: 'AaBb', b: 'aabb', vi: 'Lai phân tích (AaBb × aabb)', en: 'Testcross (AaBb × aabb)' },
      { a: 'AaBb', b: 'Aabb', vi: 'AaBb × Aabb', en: 'AaBb × Aabb' },
      { a: 'AABB', b: 'aabb', vi: 'P thuần chủng (AABB × aabb)', en: 'Pure P (AABB × aabb)' }
    ];
    presets.forEach(function (pr) {
      var btn = h('button', { type: 'button', class: 'btn btn-ghost' }, [
        bi({ vi: pr.vi, en: pr.en }, 'span')
      ]);
      btn.addEventListener('click', function () {
        p1 = pr.a;
        p2 = pr.b;
        sel1.value = p1;
        sel2.value = p2;
        render();
      });
      presetBar.appendChild(btn);
    });
    wrap.appendChild(presetBar);

    var selectRow = h('div', { style: 'display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin-bottom:10px;' });
    var sel1 = h('select', { class: 'wk-select', 'aria-label': 'Parent 1 genotype' });
    var sel2 = h('select', { class: 'wk-select', 'aria-label': 'Parent 2 genotype' });
    PARENTS.forEach(function (g) {
      sel1.appendChild(h('option', { value: g }, g));
      sel2.appendChild(h('option', { value: g }, g));
    });
    sel1.value = p1;
    sel2.value = p2;
    sel1.addEventListener('change', function () { p1 = sel1.value; render(); });
    sel2.addEventListener('change', function () { p2 = sel2.value; render(); });

    selectRow.appendChild(bi({ vi: 'Bố/Mẹ 1:', en: 'Parent 1:' }, 'span'));
    selectRow.appendChild(sel1);
    selectRow.appendChild(bi({ vi: '× Bố/Mẹ 2:', en: '× Parent 2:' }, 'span'));
    selectRow.appendChild(sel2);
    wrap.appendChild(selectRow);

    var svg = svgApi.create(400, 180, { alt: { vi: 'Biểu đồ số tổ hợp theo 4 kiểu hình', en: 'Bar chart of offspring counts across 4 phenotypes' } });
    wrap.appendChild(svg);

    var summaryEl = h('div', { class: 'wk-msg', style: 'margin:8px 0;font-weight:700;' });
    wrap.appendChild(summaryEl);

    var tableBox = h('div', { style: 'overflow-x:auto;' });
    wrap.appendChild(tableBox);
    container.appendChild(wrap);

    function renderSvg(res) {
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      svg.appendChild(el('rect', { x: 4, y: 4, width: 392, height: 172, rx: 12, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1.5 }));
      var keys = ['YR', 'YW', 'GR', 'GW'];
      var shortVi = { YR: 'V-Trơn', YW: 'V-Nhăn', GR: 'X-Trơn', GW: 'X-Nhăn' };
      var shortEn = { YR: 'Y-Rnd', YW: 'Y-Wrk', GR: 'G-Rnd', GW: 'G-Wrk' };
      var maxH = 78;
      for (var i = 0; i < 4; i++) {
        var k = keys[i];
        var cnt = res.counts[k];
        var barH = Math.round((cnt / 16) * maxH);
        var x = 22 + i * 94;
        var y = 110 - barH;
        var meta = PHENO_META[k];
        svg.appendChild(el('rect', { x: x, y: y, width: 74, height: Math.max(barH, 4), rx: 6, fill: meta.bg, stroke: meta.border, 'stroke-width': 2 }));
        svg.appendChild(el('text', { x: x + 37, y: Math.max(y - 6, 24), 'text-anchor': 'middle', 'font-size': 19, 'font-weight': 700, fill: meta.text, text: cnt + '/16' }));
        svg.appendChild(svgApi.biText(x + 37, 134, { vi: shortVi[k], en: shortEn[k] }, { size: 19, weight: 600, fill: '#0f172a' }));
      }
    }

    function render() {
      var res = punnett(p1, p2);
      renderSvg(res);

      if (p1 === 'AaBb' && p2 === 'AaBb' && ctx && ctx.done) {
        ctx.done('b9dh-t1');
      }
      if (((p1 === 'AaBb' && p2 === 'aabb') || (p1 === 'aabb' && p2 === 'AaBb')) && ctx && ctx.done) {
        ctx.done('b9dh-t2');
      }

      while (summaryEl.firstChild) summaryEl.removeChild(summaryEl.firstChild);
      var ratioStr = res.ratio.YR + ' : ' + res.ratio.YW + ' : ' + res.ratio.GR + ' : ' + res.ratio.GW;
      summaryEl.appendChild(bi({
        vi: 'Tỉ lệ kiểu hình (Vàng trơn : Vàng nhăn : Xanh trơn : Xanh nhăn) = ' + ratioStr + ' (' + res.uniqueGenotypes + ' kiểu gene).',
        en: 'Phenotype ratio (Y-Rnd : Y-Wrk : G-Rnd : G-Wrk) = ' + ratioStr + ' (' + res.uniqueGenotypes + ' genotypes).'
      }, 'span'));

      while (tableBox.firstChild) tableBox.removeChild(tableBox.firstChild);
      var tbl = h('table', { style: 'width:100%;border-collapse:collapse;text-align:center;font-size:0.95em;' });
      var thead = h('tr');
      thead.appendChild(h('th', { style: 'padding:6px;border:1px solid #cbd5e1;background:#e2e8f0;' }, p1 + ' \\ ' + p2));
      res.g2.forEach(function (g) {
        thead.appendChild(h('th', { style: 'padding:6px;border:1px solid #cbd5e1;background:#e2e8f0;font-weight:700;' }, g));
      });
      tbl.appendChild(thead);

      for (var r = 0; r < 4; r++) {
        var tr = h('tr');
        tr.appendChild(h('th', { style: 'padding:6px;border:1px solid #cbd5e1;background:#e2e8f0;font-weight:700;' }, res.g1[r]));
        for (var c = 0; c < 4; c++) {
          var cell = res.cells[r][c];
          var meta = PHENO_META[cell.phenotype];
          tr.appendChild(h('td', {
            style: 'padding:6px;border:1px solid ' + meta.border + ';background:' + meta.bg + ';color:' + meta.text + ';font-weight:700;'
          }, cell.genotype));
        }
        tbl.appendChild(tr);
      }
      tableBox.appendChild(tbl);
    }

    render();
  }

  punnettWidget.model = {
    gametes: gametes,
    classifyPhenotype: classifyPhenotype,
    punnett: punnett,
    PARENTS: PARENTS.slice()
  };

  KL.registerWidget('b9-dihybrid/punnett-4x4', punnettWidget);
})(typeof window === 'undefined' ? globalThis : window);
