/* Optional explorations. Keep the original example visible while varying one input.
 * These local predictions and transfer checks never update lesson gates or scores. */
(function (KL) {
  'use strict';
  var h = KL.ui.h, bi = KL.ui.bi;

  function q(vi, en) { return { vi: vi, en: en }; }

  function picture(width, height, alt, children) {
    var image = KL.svg.create(width, height, { alt: alt, class: 'xp-picture' });
    children.forEach(function (child) { image.appendChild(child); });
    return image;
  }

  function press(group, index) {
    Array.prototype.forEach.call(group.children, function (child, i) {
      child.setAttribute('aria-pressed', String(i === index));
    });
  }

  function buttons(label, items, onPick) {
    var group = h('div.xp-buttons', { role: 'group', 'aria-label': KL.i18n.plain(label) });
    items.forEach(function (item, index) {
      var button = h('button', { type: 'button', 'aria-pressed': 'false', onclick: function () {
        press(group, index);
        onPick(index);
      } }, bi(item));
      group.appendChild(button);
    });
    return group;
  }

  function render(lessonId) {
    var lesson = KL.lessons && KL.lessons[lessonId];
    var example = lesson && lesson.exploration;
    if (!example) return null;
    var trial = h('div.xp-trial', { hidden: true });
    var response = h('div', { role: 'status' });
    var result = h('div.xp-result', { 'aria-live': 'polite' });
    var feedback = h('div', { role: 'status' });

    function update(value) {
      KL.ui.clear(result);
      result.appendChild(example.draw(value));
      example.explain(value).forEach(function (line) {
        result.appendChild(bi(line, 'div', typeof line === 'string' ? 'xp-math' : 'xp-caption'));
      });
    }

    var controls = buttons(example.control, example.choices, function (index) {
      update(example.values[index]);
    });
    var prediction = buttons(example.predict, example.guesses, function (index) {
      KL.ui.clear(response).appendChild(bi(index === example.correct ?
        q('Đúng rồi! Thử thay đổi dữ kiện nhé.', 'Yes! Try changing the input.') :
        q('Cùng xem hình để kiểm tra lại nhé.', 'Check your guess using the picture.'), 'p'));
      trial.hidden = false;
      press(controls, example.values.indexOf(example.first));
      update(example.first);
    });
    var answers = buttons(example.transfer, example.answers, function (index) {
      KL.ui.clear(feedback);
      if (index === example.solution) {
        feedback.appendChild(bi(q('Đúng rồi!', 'Correct!'), 'strong'));
        feedback.appendChild(bi(example.proof, 'div'));
      } else {
        feedback.appendChild(bi(example.hint, 'p'));
      }
    });
    KL.ui.add(trial, [
      bi(example.control, 'p', 'xp-label'), controls, result,
      h('div.xp-transfer', null, [
        bi(q('Con tự thử', 'Try it yourself'), 'strong'), bi(example.transfer, 'p'), answers, feedback
      ])
    ]);
    return h('div.xp-lab', { 'data-exploration': lessonId }, [
      h('div.xp-base', null, [bi(example.base, 'p'), example.draw(example.start)]),
      bi(example.predict, 'p', 'xp-label'), prediction, response, trial
    ]);
  }

  KL.explorations = { render: render, picture: picture };
})(window.KL);
