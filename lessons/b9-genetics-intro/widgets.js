(function (root) {
  'use strict';
  var KL = root.KL;

  var CASES = {
    AA: {
      genotype: 'AA',
      phenotype: { vi: 'Hoa tím (tính trạng trội)', en: 'Purple flower (dominant trait)' },
      shortPheno: { vi: 'Hoa tím (trội)', en: 'Purple (dominant)' },
      pure: true,
      pureLabel: { vi: 'Thuần chủng (đồng hợp trội)', en: 'Purebred (homozygous dominant)' },
      alleles: ['A', 'A'],
      color: '#7e22ce',
      bg: '#f3e8ff',
      note: {
        vi: 'Gồm hai allele trội giống nhau (A, A) → biểu hiện hoa tím và là cơ thể thuần chủng.',
        en: 'Two identical dominant alleles (A, A) → shows purple flowers and is purebred.'
      }
    },
    Aa: {
      genotype: 'Aa',
      phenotype: { vi: 'Hoa tím (tính trạng trội)', en: 'Purple flower (dominant trait)' },
      shortPheno: { vi: 'Hoa tím (trội)', en: 'Purple (dominant)' },
      pure: false,
      pureLabel: { vi: 'Không thuần chủng (dị hợp)', en: 'Hybrid (heterozygous)' },
      alleles: ['A', 'a'],
      color: '#9333ea',
      bg: '#faf5ff',
      note: {
        vi: 'Gồm một allele trội A và một allele lặn a → vẫn biểu hiện hoa tím nhưng không thuần chủng.',
        en: 'One dominant A and one recessive a → still purple flowers, but not purebred.'
      }
    },
    aa: {
      genotype: 'aa',
      phenotype: { vi: 'Hoa trắng (tính trạng lặn)', en: 'White flower (recessive trait)' },
      shortPheno: { vi: 'Hoa trắng (lặn)', en: 'White (recessive)' },
      pure: true,
      pureLabel: { vi: 'Thuần chủng (đồng hợp lặn)', en: 'Purebred (homozygous recessive)' },
      alleles: ['a', 'a'],
      color: '#475569',
      bg: '#f1f5f9',
      note: {
        vi: 'Gồm hai allele lặn giống nhau (a, a) → biểu hiện hoa trắng và là cơ thể thuần chủng.',
        en: 'Two identical recessive alleles (a, a) → shows white flowers and is purebred.'
      }
    }
  };

  var model = {
    genotypes: ['AA', 'Aa', 'aa'],
    phenotype: function (genotype) {
      var key = String(genotype || '').trim();
      if (!CASES[key]) return null;
      var c = CASES[key];
      return {
        genotype: c.genotype,
        trait: c.genotype === 'aa' ? 'white' : 'purple',
        dominant: c.genotype !== 'aa',
        pure: c.pure,
        phenotype: c.phenotype,
        pureLabel: c.pureLabel
      };
    }
  };

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    var current = 'AA';
    var seen = {};
    var seenCount = 0;

    var wrap = h('div', { class: 'wk-wrap' });
    var controls = h('div', { class: 'wk-controls' });
    var btns = {};

    model.genotypes.forEach(function (g) {
      var btn = h('button', {
        type: 'button',
        class: 'wk-btn' + (g === current ? ' active' : ''),
        onclick: function () {
          current = g;
          Object.keys(btns).forEach(function (k) {
            btns[k].className = 'wk-btn' + (k === current ? ' active' : '');
          });
          if (!seen[g]) {
            seen[g] = true;
            seenCount++;
          }
          if (ctx && ctx.done) {
            ctx.done('b9gi-t1');
            if (seen.AA && seen.Aa && seen.aa) ctx.done('b9gi-t2');
          }
          render();
        }
      }, bi({ vi: 'Kiểu gene ' + g, en: 'Genotype ' + g }, 'span'));
      btns[g] = btn;
      controls.appendChild(btn);
    });

    var svg = KL.svg.create(400, 220, {
      alt: {
        vi: 'Sơ đồ đọc kiểu gene AA, Aa, aa thành kiểu hình hoa tím hoặc hoa trắng và trạng thái thuần chủng.',
        en: 'Diagram reading genotypes AA, Aa, aa into purple or white flower phenotype and purity.'
      }
    });
    var msg = h('div', { class: 'wk-msg' });

    function render() {
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      var c = CASES[current];
      var S = KL.svg;

      svg.appendChild(S.el('rect', { x: 0, y: 0, width: 400, height: 220, rx: 14, fill: '#f8fafc' }));
      svg.appendChild(S.el('rect', { x: 16, y: 18, width: 152, height: 184, rx: 12, fill: c.bg, stroke: c.color, 'stroke-width': 2.5 }));
      svg.appendChild(S.biText(92, 52, { vi: 'Kiểu gene', en: 'Genotype' }, { size: 19, weight: 700, fill: '#0f172a' }));
      svg.appendChild(S.el('circle', { cx: 64, cy: 118, r: 22, fill: c.alleles[0] === 'A' ? '#7e22ce' : '#cbd5e1', stroke: '#1e293b', 'stroke-width': 2 }));
      svg.appendChild(S.el('text', { x: 64, y: 125, 'text-anchor': 'middle', 'font-size': 20, 'font-weight': 700, fill: c.alleles[0] === 'A' ? '#ffffff' : '#0f172a', text: c.alleles[0] }));
      svg.appendChild(S.el('circle', { cx: 120, cy: 118, r: 22, fill: c.alleles[1] === 'A' ? '#7e22ce' : '#cbd5e1', stroke: '#1e293b', 'stroke-width': 2 }));
      svg.appendChild(S.el('text', { x: 120, y: 125, 'text-anchor': 'middle', 'font-size': 20, 'font-weight': 700, fill: c.alleles[1] === 'A' ? '#ffffff' : '#0f172a', text: c.alleles[1] }));
      svg.appendChild(S.biText(92, 174, { vi: c.pure ? 'Thuần chủng' : 'Dị hợp', en: c.pure ? 'Purebred' : 'Hybrid' }, { size: 19, weight: 700, fill: c.pure ? '#166534' : '#b45309' }));

      svg.appendChild(S.el('line', { x1: 174, y1: 110, x2: 210, y2: 110, stroke: '#334155', 'stroke-width': 3.5 }));
      svg.appendChild(S.el('polygon', { points: '214,110 202,103 202,117', fill: '#334155' }));

      svg.appendChild(S.el('rect', { x: 220, y: 18, width: 164, height: 184, rx: 12, fill: '#ffffff', stroke: c.color, 'stroke-width': 2.5 }));
      svg.appendChild(S.biText(302, 52, { vi: 'Kiểu hình', en: 'Phenotype' }, { size: 19, weight: 700, fill: '#0f172a' }));
      svg.appendChild(S.el('circle', { cx: 302, cy: 108, r: 26, fill: c.genotype === 'aa' ? '#ffffff' : '#9333ea', stroke: '#475569', 'stroke-width': 2.5 }));
      svg.appendChild(S.el('circle', { cx: 302, cy: 108, r: 8, fill: '#facc15' }));
      svg.appendChild(S.biText(302, 166, c.shortPheno, { size: 19, weight: 700, fill: c.genotype === 'aa' ? '#334155' : '#6b21a8' }));

      msg.innerHTML = '';
      msg.appendChild(bi(c.note, 'span'));
    }

    seen.AA = true;
    seenCount = 1;
    render();
    wrap.appendChild(controls);
    wrap.appendChild(svg);
    wrap.appendChild(msg);
    host.appendChild(wrap);
  }

  mount.model = model;
  KL.registerWidget('b9-genetics-intro/genotype-reader', mount);
})(typeof window !== 'undefined' ? window : globalThis);
