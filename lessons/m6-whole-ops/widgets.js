/* Widget for m6-whole-ops: pack a items into groups of b, showing quotient q and remainder r. */
(function (root) {
  'use strict';

  function divmod(a, b) {
    var A = Math.floor(Number(a));
    var B = Math.floor(Number(b));
    if (!isFinite(A) || !isFinite(B) || A < 0 || B <= 0) return null;
    var q = Math.floor(A / B);
    var r = A % B;
    return {
      a: A,
      b: B,
      q: q,
      r: r,
      exact: r === 0,
      validRemainder: r >= 0 && r < B
    };
  }

  function tasksDone(state) {
    var done = [];
    if (!state) return done;
    if (state.sawExact) done.push('exact');
    if (state.sawRem) done.push('remainder');
    if (state.changedB) done.push('change-divisor');
    return done;
  }

  var model = {
    divmod: divmod,
    tasksDone: tasksDone
  };

  function widget(container, ctx) {
    var h = root.KL.ui.h;
    var bi = root.KL.ui.bi;
    var clear = root.KL.ui.clear;

    var state = {
      a: 23,
      b: 5,
      sawExact: false,
      sawRem: false,
      changedB: false
    };

    function sync() {
      var done = tasksDone(state);
      for (var i = 0; i < done.length; i++) ctx.done(done[i]);
    }

    function render() {
      clear(container);
      var res = divmod(state.a, state.b);

      var rowA = h('div', { class: 'wk-row' }, [
        h('span', { class: 'wk-label' }, [bi({ vi: 'Số bị chia a = ' + state.a, en: 'Dividend a = ' + state.a })]),
        h('input', {
          type: 'range',
          min: 6,
          max: 36,
          step: 1,
          value: state.a,
          oninput: function (e) {
            state.a = Number(e.target.value);
            var r = divmod(state.a, state.b);
            if (r.exact) state.sawExact = true;
            else state.sawRem = true;
            sync();
            render();
          }
        })
      ]);

      var rowB = h('div', { class: 'wk-row' }, [
        h('span', { class: 'wk-label' }, [bi({ vi: 'Số chia (cỡ nhóm) b = ' + state.b, en: 'Divisor (group size) b = ' + state.b })]),
        h('input', {
          type: 'range',
          min: 2,
          max: 9,
          step: 1,
          value: state.b,
          oninput: function (e) {
            state.b = Number(e.target.value);
            state.changedB = true;
            var r = divmod(state.a, state.b);
            if (r.exact) state.sawExact = true;
            else state.sawRem = true;
            sync();
            render();
          }
        })
      ]);

      /* Draw groups of b dots + r leftover dots inside viewBox="0 0 400 H". */
      var boxesPerRow = 4;
      var totalBoxes = res.q + (res.r > 0 ? 1 : 0);
      var rows = Math.max(1, Math.ceil(totalBoxes / boxesPerRow));
      var boxW = 86;
      var boxH = 54;
      var gapX = 10;
      var gapY = 10;
      var svgH = 16 + rows * (boxH + gapY);

      var parts = [];
      for (var g = 0; g < res.q; g++) {
        var col = g % boxesPerRow;
        var row = Math.floor(g / boxesPerRow);
        var bx = 12 + col * (boxW + gapX);
        var by = 10 + row * (boxH + gapY);
        parts.push('<rect x="' + bx + '" y="' + by + '" width="' + boxW + '" height="' + boxH + '" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>');
        for (var k = 0; k < res.b; k++) {
          var dc = k % 5;
          var dr = Math.floor(k / 5);
          var cx = bx + 13 + dc * 15;
          var cy = by + 18 + dr * 18;
          parts.push('<circle cx="' + cx + '" cy="' + cy + '" r="5" fill="#1d4ed8"/>');
        }
      }
      if (res.r > 0) {
        var idx = res.q;
        var rCol = idx % boxesPerRow;
        var rRow = Math.floor(idx / boxesPerRow);
        var rx = 12 + rCol * (boxW + gapX);
        var ry = 10 + rRow * (boxH + gapY);
        parts.push('<rect x="' + rx + '" y="' + ry + '" width="' + boxW + '" height="' + boxH + '" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.8" stroke-dasharray="5 3"/>');
        for (var j = 0; j < res.r; j++) {
          var rc = j % 5;
          var rr = Math.floor(j / 5);
          var rcx = rx + 13 + rc * 15;
          var rcy = ry + 18 + rr * 18;
          parts.push('<circle cx="' + rcx + '" cy="' + rcy + '" r="5" fill="#d97706"/>');
        }
      }

      var figBox = h('div');
      figBox.innerHTML = '<svg viewBox="0 0 400 ' + svgH + '" style="width:100%;max-width:440px;display:block;margin:8px auto;background:#f8fafc;border-radius:10px;border:1px solid #cbd5e1">' + parts.join('') + '</svg>';

      var readout = h('div', { class: 'wk-value' }, [
        bi({
          vi: res.a + ' = ' + res.b + ' × ' + res.q + ' + ' + res.r + '   (thương q = ' + res.q + ', dư r = ' + res.r + ')',
          en: res.a + ' = ' + res.b + ' × ' + res.q + ' + ' + res.r + '   (quotient q = ' + res.q + ', remainder r = ' + res.r + ')'
        })
      ]);

      var msg = h('div', { class: 'wk-msg' }, [
        bi({
          vi: res.exact
            ? 'Phép chia hết! Xếp vừa khít ' + res.q + ' nhóm, không thừa chấm nào (r = 0 < ' + res.b + ').'
            : 'Phép chia có dư: xếp đủ ' + res.q + ' nhóm ' + res.b + ' chấm, còn lẻ ' + res.r + ' chấm (0 < ' + res.r + ' < ' + res.b + ').',
          en: res.exact
            ? 'Exact division! Packed cleanly into ' + res.q + ' groups with 0 leftover (r = 0 < ' + res.b + ').'
            : 'Division with remainder: ' + res.q + ' full groups of ' + res.b + ' dots, plus ' + res.r + ' leftover (0 < ' + res.r + ' < ' + res.b + ').'
        })
      ]);

      container.appendChild(rowA);
      container.appendChild(rowB);
      container.appendChild(figBox);
      container.appendChild(readout);
      container.appendChild(msg);
    }

    render();
  }

  widget.model = model;
  root.KL.registerWidget('m6-whole-ops/divmod-lab', widget);
})(typeof window === 'undefined' ? globalThis : window);
