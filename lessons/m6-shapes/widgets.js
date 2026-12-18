/* Widget for m6-shapes: interactive tiling lab for rectangle and parallelogram with cut-and-move. */
(function (root) {
  'use strict';

  function area(shape, dims) {
    if (!dims) return 0;
    if (shape === 'rectangle') return dims.a * dims.b;
    if (shape === 'square') return dims.a * dims.a;
    if (shape === 'parallelogram') return dims.a * dims.h;
    if (shape === 'rhombus') return 0.5 * dims.d1 * dims.d2;
    if (shape === 'trapezoid') return 0.5 * (dims.a + dims.b) * dims.h;
    return 0;
  }

  function perimeter(shape, dims) {
    if (!dims) return 0;
    if (shape === 'rectangle') return 2 * (dims.a + dims.b);
    if (shape === 'square') return 4 * dims.a;
    if (shape === 'parallelogram') return 2 * (dims.a + dims.b);
    if (shape === 'rhombus') return 4 * dims.a;
    if (shape === 'trapezoid') {
      var c = dims.c || 0;
      var d = typeof dims.d === 'number' ? dims.d : c;
      return dims.a + dims.b + c + d;
    }
    return 0;
  }

  function tasksDone(state) {
    var done = [];
    if (!state) return done;
    if (state.resizedRect) done.push('resize-rect');
    if (state.sawPara) done.push('switch-para');
    if (state.didCutMove) done.push('cut-move');
    return done;
  }

  var model = {
    area: area,
    perimeter: perimeter,
    tasksDone: tasksDone
  };

  function widget(container, ctx) {
    var h = root.KL.ui.h;
    var bi = root.KL.ui.bi;
    var clear = root.KL.ui.clear;

    var state = {
      shape: 'rectangle',
      a: 6,
      hVal: 4,
      cutMoved: false,
      resizedRect: false,
      sawPara: false,
      didCutMove: false
    };

    function sync() {
      var done = tasksDone(state);
      for (var i = 0; i < done.length; i++) ctx.done(done[i]);
    }

    function render() {
      clear(container);

      var modeRow = h('div', { class: 'wk-row' }, [
        h('button', {
          type: 'button',
          class: 'wk-btn' + (state.shape === 'rectangle' ? ' is-active' : ''),
          onclick: function () {
            state.shape = 'rectangle';
            state.cutMoved = false;
            render();
          }
        }, [bi({ vi: 'Hình chữ nhật', en: 'Rectangle' })]),
        h('button', {
          type: 'button',
          class: 'wk-btn' + (state.shape === 'parallelogram' ? ' is-active' : ''),
          onclick: function () {
            state.shape = 'parallelogram';
            state.sawPara = true;
            sync();
            render();
          }
        }, [bi({ vi: 'Hình bình hành', en: 'Parallelogram' })])
      ]);
      container.appendChild(modeRow);

      var rowA = h('div', { class: 'wk-row' }, [
        h('span', { class: 'wk-label' }, [bi({ vi: 'Cạnh đáy a = ' + state.a, en: 'Base a = ' + state.a })]),
        h('input', {
          type: 'range',
          min: 3,
          max: 8,
          step: 1,
          value: state.a,
          oninput: function (e) {
            state.a = Number(e.target.value);
            if (state.shape === 'rectangle') state.resizedRect = true;
            sync();
            render();
          }
        })
      ]);
      container.appendChild(rowA);

      var rowH = h('div', { class: 'wk-row' }, [
        h('span', { class: 'wk-label' }, [bi({
          vi: state.shape === 'rectangle' ? 'Chiều rộng b = ' + state.hVal : 'Chiều cao h = ' + state.hVal,
          en: state.shape === 'rectangle' ? 'Width b = ' + state.hVal : 'Height h = ' + state.hVal
        })]),
        h('input', {
          type: 'range',
          min: 2,
          max: 5,
          step: 1,
          value: state.hVal,
          oninput: function (e) {
            state.hVal = Number(e.target.value);
            if (state.shape === 'rectangle') state.resizedRect = true;
            sync();
            render();
          }
        })
      ]);
      container.appendChild(rowH);

      if (state.shape === 'parallelogram') {
        container.appendChild(h('div', { class: 'wk-row' }, [
          h('button', {
            type: 'button',
            class: 'wk-btn' + (state.cutMoved ? ' is-active' : ''),
            onclick: function () {
              state.cutMoved = !state.cutMoved;
              if (state.cutMoved) state.didCutMove = true;
              sync();
              render();
            }
          }, [bi({
            vi: state.cutMoved ? 'Trả lại hình bình hành' : 'Cắt ghép thành hình chữ nhật',
            en: state.cutMoved ? 'Restore parallelogram' : 'Cut & move to rectangle'
          })])
        ]));
      }

      /* Draw unit-square grid inside viewBox="0 0 400 206". Unit = 30 px. */
      var u = 30;
      var ox = 56;
      var oy = 24;
      var w = state.a * u;
      var ht = state.hVal * u;
      var parts = [];

      if (state.shape === 'rectangle') {
        for (var r = 0; r < state.hVal; r++) {
          for (var c = 0; c < state.a; c++) {
            parts.push('<rect x="' + (ox + c * u) + '" y="' + (oy + r * u) + '" width="' + u + '" height="' + u + '" fill="#dbeafe" stroke="#3b82f6" stroke-width="1.2"/>');
          }
        }
        parts.push('<rect x="' + ox + '" y="' + oy + '" width="' + w + '" height="' + ht + '" fill="none" stroke="#1d4ed8" stroke-width="2.6"/>');
        parts.push('<text x="' + (ox + w / 2) + '" y="' + (oy + ht + 24) + '" text-anchor="middle" font-size="18" font-weight="700" fill="#1d4ed8">a = ' + state.a + '</text>');
        parts.push('<text x="' + (ox - 24) + '" y="' + (oy + ht / 2 + 6) + '" text-anchor="middle" font-size="18" font-weight="700" fill="#1d4ed8">' + state.hVal + '</text>');
      } else {
        var shift = u; /* 1 unit horizontal skew */
        var bx0 = ox;
        var by0 = oy + ht;
        if (!state.cutMoved) {
          /* Parallelogram: bottom (bx0, by0)-(bx0+w, by0), top (bx0+shift, oy)-(bx0+shift+w, oy) */
          parts.push('<polygon points="' + bx0 + ',' + by0 + ' ' + (bx0 + shift) + ',' + by0 + ' ' + (bx0 + shift) + ',' + oy + '" fill="#fde68a" stroke="#d97706" stroke-width="1.8"/>');
          parts.push('<polygon points="' + (bx0 + shift) + ',' + by0 + ' ' + (bx0 + w) + ',' + by0 + ' ' + (bx0 + shift + w) + ',' + oy + ' ' + (bx0 + shift) + ',' + oy + '" fill="#d1fae5" stroke="#0f766e" stroke-width="2"/>');
          for (var rr = 1; rr < state.hVal; rr++) {
            var yLine = oy + rr * u;
            var xL = bx0 + shift * (1 - rr / state.hVal);
            parts.push('<line x1="' + xL.toFixed(1) + '" y1="' + yLine + '" x2="' + (xL + w).toFixed(1) + '" y2="' + yLine + '" stroke="#10b981" stroke-width="1" stroke-dasharray="3 2"/>');
          }
          parts.push('<line x1="' + (bx0 + shift) + '" y1="' + oy + '" x2="' + (bx0 + shift) + '" y2="' + by0 + '" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="5 3"/>');
          parts.push('<text x="' + (bx0 + w / 2) + '" y="' + (by0 + 24) + '" text-anchor="middle" font-size="18" font-weight="700" fill="#0f766e">a = ' + state.a + '</text>');
          parts.push('<text x="' + (bx0 + shift + 22) + '" y="' + (oy + ht / 2 + 6) + '" text-anchor="middle" font-size="18" font-weight="700" fill="#dc2626">h=' + state.hVal + '</text>');
        } else {
          /* Moved left triangle to the right => exact rectangle from bx0+shift to bx0+shift+w */
          var rx0 = bx0 + shift;
          for (var mr = 0; mr < state.hVal; mr++) {
            for (var mc = 0; mc < state.a; mc++) {
              parts.push('<rect x="' + (rx0 + mc * u) + '" y="' + (oy + mr * u) + '" width="' + u + '" height="' + u + '" fill="#d1fae5" stroke="#10b981" stroke-width="1.2"/>');
            }
          }
          parts.push('<polygon points="' + (rx0 + w - shift) + ',' + by0 + ' ' + (rx0 + w) + ',' + by0 + ' ' + (rx0 + w) + ',' + oy + '" fill="#fde68a" stroke="#d97706" stroke-width="1.8"/>');
          parts.push('<rect x="' + rx0 + '" y="' + oy + '" width="' + w + '" height="' + ht + '" fill="none" stroke="#0f766e" stroke-width="2.6"/>');
          parts.push('<text x="' + (rx0 + w / 2) + '" y="' + (by0 + 24) + '" text-anchor="middle" font-size="18" font-weight="700" fill="#0f766e">a = ' + state.a + '</text>');
          parts.push('<text x="' + (rx0 - 24) + '" y="' + (oy + ht / 2 + 6) + '" text-anchor="middle" font-size="18" font-weight="700" fill="#dc2626">h=' + state.hVal + '</text>');
        }
      }

      var figBox = h('div');
      figBox.innerHTML = '<svg viewBox="0 0 400 206" style="width:100%;max-width:440px;display:block;margin:8px auto;background:#f8fafc;border-radius:10px;border:1px solid #cbd5e1">' + parts.join('') + '</svg>';
      container.appendChild(figBox);

      var S = state.shape === 'rectangle'
        ? area('rectangle', { a: state.a, b: state.hVal })
        : area('parallelogram', { a: state.a, h: state.hVal });
      var C = state.shape === 'rectangle' ? perimeter('rectangle', { a: state.a, b: state.hVal }) : null;

      container.appendChild(h('div', { class: 'wk-value' }, [
        bi({
          vi: state.shape === 'rectangle'
            ? 'S = ' + state.a + ' × ' + state.hVal + ' = ' + S + ' ô vuông   ·   C = 2 × (' + state.a + ' + ' + state.hVal + ') = ' + C
            : 'S = a × h = ' + state.a + ' × ' + state.hVal + ' = ' + S + ' ô vuông',
          en: state.shape === 'rectangle'
            ? 'S = ' + state.a + ' × ' + state.hVal + ' = ' + S + ' unit squares   ·   C = 2 × (' + state.a + ' + ' + state.hVal + ') = ' + C
            : 'S = a × h = ' + state.a + ' × ' + state.hVal + ' = ' + S + ' unit squares'
        })
      ]));

      container.appendChild(h('div', { class: 'wk-msg' }, [
        bi({
          vi: state.shape === 'rectangle'
            ? 'Mỗi hàng có ' + state.a + ' ô, gồm ' + state.hVal + ' hàng nên lát vừa khít ' + S + ' ô vuông đơn vị.'
            : (state.cutMoved
              ? 'Sau khi cắt tam giác vàng bên trái ghép sang phải, ta được đúng hình chữ nhật ' + state.a + ' × ' + state.hVal + ' = ' + S + ' ô vuông!'
              : 'Bấm "Cắt ghép thành hình chữ nhật" để chuyển phần tam giác vàng sang bên phải và đếm đủ ' + S + ' ô vuông.'),
          en: state.shape === 'rectangle'
            ? 'Each row has ' + state.a + ' squares across ' + state.hVal + ' rows, tiling exactly ' + S + ' unit squares.'
            : (state.cutMoved
              ? 'Moving the yellow triangle to the right forms an exact ' + state.a + ' × ' + state.hVal + ' = ' + S + ' square rectangle!'
              : 'Click "Cut & move to rectangle" to slide the yellow triangle right and count all ' + S + ' unit squares.')
        })
      ]));
    }

    render();
  }

  widget.model = model;
  root.KL.registerWidget('m6-shapes/tiling-lab', widget);
})(typeof window === 'undefined' ? globalThis : window);
