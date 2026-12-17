(function (root) {
  'use strict';
  var KL = root.KL;

  var model = {
    GAMETES_FATHER: ['X', 'Y'],
    GAMETES_MOTHER: ['X', 'X'],
    cross: function (fatherGamete, motherGamete) {
      var pairs = [];
      var xx = 0, xy = 0;
      for (var i = 0; i < this.GAMETES_FATHER.length; i++) {
        for (var j = 0; j < this.GAMETES_MOTHER.length; j++) {
          var fg = this.GAMETES_FATHER[i];
          var mg = this.GAMETES_MOTHER[j];
          var zygote = (fg === 'Y' || mg === 'Y') ? 'XY' : 'XX';
          if (zygote === 'XX') xx++; else xy++;
          pairs.push({ father: fg, mother: mg, zygote: zygote, sex: zygote === 'XX' ? 'female' : 'male' });
        }
      }
      var selected = null;
      if (fatherGamete && motherGamete) {
        var f = fatherGamete === 'Y' ? 'Y' : 'X';
        var m = 'X';
        var z = f === 'Y' ? 'XY' : 'XX';
        selected = {
          father: f,
          mother: m,
          zygote: z,
          karyotype: z === 'XY' ? '44A + XY' : '44A + XX',
          sex: z === 'XY' ? 'male' : 'female'
        };
      }
      return {
        pairs: pairs,
        xxCount: xx,
        xyCount: xy,
        ratioXX: xx / pairs.length,
        ratioXY: xy / pairs.length,
        ratioLabel: '1 : 1',
        selected: selected
      };
    }
  };

  function clearSvg(svg) {
    while (svg.firstChild) svg.removeChild(svg.firstChild);
  }

  function mount(container, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    var fatherChoice = 'X';
    var seenX = false;
    var seenY = false;
    var seenAll = false;
    var showGrid = false;

    var rootEl = h('div', { className: 'wk-wrap' });
    var ctrl = h('div', { className: 'wk-controls' });
    var btnX = h('button', { className: 'wk-btn is-active', type: 'button' }, [
      bi({ vi: 'Tinh trùng 22A + X', en: 'Sperm 22A + X' }, 'span')
    ]);
    var btnY = h('button', { className: 'wk-btn', type: 'button' }, [
      bi({ vi: 'Tinh trùng 22A + Y', en: 'Sperm 22A + Y' }, 'span')
    ]);
    var btnAll = h('button', { className: 'wk-btn', type: 'button' }, [
      bi({ vi: 'Xem đủ 4 tổ hợp (1 : 1)', en: 'Show all 4 pairs (1 : 1)' }, 'span')
    ]);
    ctrl.appendChild(btnX);
    ctrl.appendChild(btnY);
    ctrl.appendChild(btnAll);

    var svg = KL.svg.create(400, 220, {
      alt: {
        vi: 'Sơ đồ thụ tinh ghép tinh trùng X hoặc Y với trứng X ở người',
        en: 'Fertilization diagram pairing sperm X or Y with egg X in humans'
      }
    });
    var msg = h('div', { className: 'wk-msg' });

    rootEl.appendChild(ctrl);
    rootEl.appendChild(svg);
    rootEl.appendChild(msg);
    container.appendChild(rootEl);

    function render() {
      clearSvg(svg);
      var res = model.cross(fatherChoice, 'X');
      var sel = res.selected;
      var isBoy = sel.sex === 'male';

      svg.appendChild(KL.svg.el('rect', {
        x: 6, y: 6, width: 388, height: 208, rx: 12,
        fill: '#0f172a', stroke: '#334155', 'stroke-width': 1.5
      }));

      if (!showGrid) {
        svg.appendChild(KL.svg.el('rect', {
          x: 20, y: 24, width: 145, height: 76, rx: 10,
          fill: isBoy ? '#1e3a5f' : '#3b1d4a',
          stroke: isBoy ? '#38bdf8' : '#f472b6', 'stroke-width': 2
        }));
        svg.appendChild(KL.svg.biText(92, 54, {
          vi: 'Bố: 22A + ' + sel.father,
          en: 'Father: 22A + ' + sel.father
        }, { size: 19, anchor: 'middle', fill: '#f8fafc', bold: true }));

        svg.appendChild(KL.svg.el('rect', {
          x: 235, y: 24, width: 145, height: 76, rx: 10,
          fill: '#3b1d4a', stroke: '#f472b6', 'stroke-width': 2
        }));
        svg.appendChild(KL.svg.biText(307, 54, {
          vi: 'Mẹ: 22A + X',
          en: 'Mother: 22A + X'
        }, { size: 19, anchor: 'middle', fill: '#f8fafc', bold: true }));

        svg.appendChild(KL.svg.biText(200, 66, {
          vi: '+', en: '+'
        }, { size: 22, anchor: 'middle', fill: '#fbbf24', bold: true }));

        svg.appendChild(KL.svg.el('line', {
          x1: 200, y1: 102, x2: 200, y2: 124,
          stroke: '#fbbf24', 'stroke-width': 2.5
        }));

        svg.appendChild(KL.svg.el('rect', {
          x: 42, y: 128, width: 316, height: 72, rx: 12,
          fill: isBoy ? '#0c4a6e' : '#500724',
          stroke: isBoy ? '#38bdf8' : '#f472b6', 'stroke-width': 2.5
        }));
        svg.appendChild(KL.svg.biText(200, 158, {
          vi: isBoy ? 'Con trai: 44A + XY' : 'Con gái: 44A + XX',
          en: isBoy ? 'Boy: 44A + XY' : 'Girl: 44A + XX'
        }, { size: 20, anchor: 'middle', fill: '#ffffff', bold: true }));
      } else {
        svg.appendChild(KL.svg.biText(200, 32, {
          vi: 'Tỉ lệ lí thuyết: 2 XX : 2 XY = 1 : 1',
          en: 'Theoretical ratio: 2 XX : 2 XY = 1 : 1'
        }, { size: 19, anchor: 'middle', fill: '#fbbf24', bold: true }));

        var cells = [
          { x: 24, y: 58, label: 'XX', subVi: 'Gái (44A+XX)', subEn: 'Girl', fill: '#500724', stroke: '#f472b6' },
          { x: 210, y: 58, label: 'XX', subVi: 'Gái (44A+XX)', subEn: 'Girl', fill: '#500724', stroke: '#f472b6' },
          { x: 24, y: 136, label: 'XY', subVi: 'Trai (44A+XY)', subEn: 'Boy', fill: '#0c4a6e', stroke: '#38bdf8' },
          { x: 210, y: 136, label: 'XY', subVi: 'Trai (44A+XY)', subEn: 'Boy', fill: '#0c4a6e', stroke: '#38bdf8' }
        ];
        for (var i = 0; i < cells.length; i++) {
          var c = cells[i];
          svg.appendChild(KL.svg.el('rect', {
            x: c.x, y: c.y, width: 166, height: 64, rx: 10,
            fill: c.fill, stroke: c.stroke, 'stroke-width': 2
          }));
          svg.appendChild(KL.svg.biText(c.x + 83, c.y + 30, {
            vi: c.subVi, en: c.subEn + ' (' + c.label + ')'
          }, { size: 19, anchor: 'middle', fill: '#f8fafc', bold: true }));
        }
      }

      msg.innerHTML = '';
      if (!showGrid) {
        msg.appendChild(bi({
          vi: isBoy
            ? 'Trứng luôn mang X; tinh trùng mang Y tạo hợp tử 44A + XY (con trai).'
            : 'Trứng luôn mang X; tinh trùng mang X tạo hợp tử 44A + XX (con gái).',
          en: isBoy
            ? 'The egg always carries X; a Y sperm forms a 44A + XY zygote (boy).'
            : 'The egg always carries X; an X sperm forms a 44A + XX zygote (girl).'
        }, 'span'));
      } else {
        msg.appendChild(bi({
          vi: 'Bố tạo hai loại tinh trùng X và Y ngang nhau nên tỉ lệ trai : gái xấp xỉ 1 : 1.',
          en: 'Father makes equal X and Y sperm, so the theoretical boy : girl ratio is 1 : 1.'
        }, 'span'));
      }

      if (ctx && ctx.completeTask) {
        if (seenX) ctx.completeTask('b9sl-t1');
        if (seenY) ctx.completeTask('b9sl-t2');
        if (seenAll) ctx.completeTask('b9sl-t3');
      }
    }

    function setActive(btn) {
      btnX.className = 'wk-btn' + (btn === btnX ? ' is-active' : '');
      btnY.className = 'wk-btn' + (btn === btnY ? ' is-active' : '');
      btnAll.className = 'wk-btn' + (btn === btnAll ? ' is-active' : '');
    }

    btnX.addEventListener('click', function () {
      fatherChoice = 'X';
      showGrid = false;
      seenX = true;
      setActive(btnX);
      render();
    });
    btnY.addEventListener('click', function () {
      fatherChoice = 'Y';
      showGrid = false;
      seenY = true;
      setActive(btnY);
      render();
    });
    btnAll.addEventListener('click', function () {
      showGrid = true;
      seenAll = true;
      setActive(btnAll);
      render();
    });

    seenX = true;
    render();
  }

  mount.model = model;
  KL.registerWidget('b9-sex-linkage/sex-determiner', mount);
})(typeof window !== 'undefined' ? window : globalThis);
