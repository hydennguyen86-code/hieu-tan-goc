/* The balance of valencies shared by three short lessons (c7-valence-read, c7-formula-write, c7-formula-check).
 * It lives here, not in one lesson's widgets.js, because lessons load one at a time (js/loader.js): a lesson may only
 * use its own widgets and what index.html loads. tests/lesson-alone.test.js checks this for every lesson. */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};

  // Pure arithmetic for the short lessons. This is a valency model, not an atomic structure model.
  function balance(item, choice) {
    var left = item.left.slice(), right = item.right.slice();
    if (Array.isArray(choice)) {
      left[0] = choice[0];
      right[0] = choice[1];
    } else {
      left[2] = choice;
    }
    var a = left[0] * left[2], b = right[0] * right[2];
    var x = left[0], y = right[0];
    while (y) { var next = x % y; x = y; y = next; }
    var common = Array.isArray(choice) && x > 1;
    return { left: left, right: right, a: a, b: b, equal: a === b, ok: a === b && !common };
  }

  function shortBalance(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    function label(vi, en) { return { vi: vi, en: en }; }
    function tiles(row, total) {
      return h('div', null, [
        h('strong', null, row[0] + ' ' + row[1] + ' × ' + row[2] + ' = ' + total),
        h('div', { 'aria-hidden': 'true' }, Array.from({ length: total }, function () {
          return h('span', { style: 'display:inline-block;width:.8em;height:.8em;margin:.12em;background:#0369a1;border-radius:.15em' });
        }))
      ]);
    }
    (ctx.props.cases || []).forEach(function (item) {
      var result = h('div', { role: 'status' });
      var buttons = item.options.map(function (option, i) {
        return h('button.btn', { type: 'button', 'data-role': 'balance-option', 'data-choice': String(i), onclick: function () {
          var model = balance(item, option);
          ui.clear(result);
          result.appendChild(h('div.row', null, [tiles(model.left, model.a), tiles(model.right, model.b)]));
          var message = model.ok ? label('Hai tổng bằng nhau. Con đã tìm được đáp án.', 'The totals are equal. You found the answer.')
            : model.equal ? label('Hai tổng bằng nhau. Con thử dùng ít nguyên tử hơn ở cả hai phía.', 'The totals are equal. Try using fewer atoms on both sides.')
              : label('Hai tổng chưa bằng nhau. Con nhìn số ô rồi thử lựa chọn khác.', 'The totals differ. Compare the tiles and try another choice.');
          result.appendChild(bi(message, 'p'));
          result.setAttribute('data-correct', model.ok ? '1' : '0');
          if (model.ok) ctx.done(item.id);
        } }, Array.isArray(option) ? option[0] + ' : ' + option[1] : ['','I','II','III','IV','V','VI'][option]);
      });
      host.appendChild(h('section.card', { 'data-balance-case': item.id }, [
        h('strong', null, item.formula), bi(item.text, 'p'), h('div.row', null, buttons), result
      ]));
    });
  }
  shortBalance.model = { balance: balance };
  ['c7-valence-read', 'c7-formula-write', 'c7-formula-check'].forEach(function (id) {
    KL.registerWidget(id + '/balance', shortBalance);
  });
})(typeof window !== 'undefined' ? window : globalThis);
