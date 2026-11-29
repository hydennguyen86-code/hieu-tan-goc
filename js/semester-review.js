/* Curated semester practice. The original lesson questions remain the source. */
(function (root) {
  'use strict';
  var KL = root.KL, ui = KL.ui, h = ui.h, bi = ui.bi;
  var groups = [
    { title: { vi: 'Phần 1 · Nguyên tử, bảng tuần hoàn và liên kết', en: 'Part 1 · Atoms, the periodic table and bonds' }, ids: [
      ['c7-atom', 'p-neutral'], ['c7-elements', 'p-same-element'], ['c7-atom', 'p-aluminium'],
      ['c7-molecules', 'p-ion-error'], ['c7-molecules', 'p-fluorine'], ['c7-molecules', 'p-na2o'],
      ['c7-valence', 'p-copper'], ['c7-valence', 'a-hematite']
    ] },
    { title: { vi: 'Phần 2 · Tốc độ và âm thanh', en: 'Part 2 · Speed and sound' }, ids: [
      ['p7-speed', 'p-error'], ['p7-speed', 'p-late'], ['p7-speed', 'a-sign'], ['p7-braking', 'p-phone'],
      ['p7-sound', 'p-wind'], ['p7-sound', 'p-louder-faster'], ['p7-sound-reflection', 'p-close'],
      ['p7-sound-reflection', 'p-surface']
    ] },
    { title: { vi: 'Phần 3 · Ánh sáng', en: 'Part 3 · Light' }, ids: [
      ['p7-light-shadow', 'p-energy'], ['p7-light-shadow', 'p-dark'], ['p7-reflection', 'p-straight'],
      ['p7-reflection', 'p-diffuse-law']
    ] },
    { title: { vi: 'Ôn thêm · Nam châm và từ trường', en: 'Optional · Magnets and magnetic fields' }, ids: [
      ['p7-magnet', 'p-two-s'], ['p7-magnet', 'p-distance'], ['p7-magnet', 'p-compass-end']
    ] }
  ];
  var TITLE = { vi: 'Đề ôn học kỳ 1 · Khoa học tự nhiên 7', en: 'Semester 1 practice · Grade 7 science' };

  function questions() {
    return groups.map(function (group) {
      return { title: group.title, items: group.ids.map(function (pair) {
        var steps = KL.lessons[pair[0]].steps;
        var q = steps.practice.questions.concat(steps.apply.questions).find(function (item) { return item.id === pair[1]; });
        if (!q || q.type !== 'mcq') throw new Error('Missing semester question ' + pair.join('/'));
        return { lesson: pair[0], question: q };
      }) };
    });
  }
  KL.semesterReview = { questions: questions };
  if (!root.document) return;

  function text(vi, en, tag) { return bi({ vi: vi, en: en }, tag); }

  KL.views.semesterReview = function (main) {
    if (KL.store.active().grade !== 7) { root.location.hash = '#/home'; return; }
    var parts = questions(), page = h('article.semester', { 'data-view': 'semester-review' });
    var status = h('div', { role: 'status', tabindex: '-1' });
    var result = h('section.card', { hidden: true, tabindex: '-1', 'data-role': 'semester-result' });
    var optional = h('input', { type: 'checkbox', 'data-act': 'semester-optional' });
    var questionsHost = h('div');
    var form = h('form', { onsubmit: grade }, [questionsHost, status,
      h('button.btn.btn-primary', { type: 'submit', 'data-act': 'semester-submit' }, text('Nộp bài và xem lời giải', 'Submit and see explanations', 'span')), result]);
    var extra, rows = [];

    function question(item, index, groupIndex) {
      var q = item.question, id = 'semester-' + index;
      var choices = q.options.slice();
      for (var slot = choices.length - 1; slot > 0; slot--) {
        var pick = Math.floor(Math.random() * (slot + 1));
        var choice = choices[pick];
        choices[pick] = choices[slot];
        choices[slot] = choice;
      }
      var feedback = h('div.semester-feedback', { hidden: true });
      var inputs = [];
      var field = h('fieldset.card.semester-question', { 'data-semester-question': index }, [
        h('legend', null, [h('span', { text: String(index) + '. ' }), bi(q.prompt, 'span')]),
        q.figure ? ui.figure(q.figure, { lessonId: item.lesson, grade: 7 }) : null,
        choices.map(function (choice, i) {
          var input = h('input', { type: 'radio', name: id, value: String(i) });
          inputs.push({ input: input, choice: choice });
          return h('label.semester-option', null, [input, bi(choice.text, 'span')]);
        }), feedback
      ]);
      rows.push({ field: field, inputs: inputs, feedback: feedback, item: item, group: groupIndex });
      return field;
    }

    function grade(event) {
      event.preventDefault();
      if (!result.hidden) return;
      var active = rows.filter(function (row) { return row.group < 3 || optional.checked; });
      var missing = active.filter(function (row) { return !row.inputs.some(function (entry) { return entry.input.checked; }); });
      ui.clear(status);
      if (missing.length) {
        status.appendChild(text('Còn ' + missing.length + ' câu chưa trả lời.', missing.length + ' questions are unanswered.', 'p'));
        missing[0].inputs[0].input.focus();
        return;
      }
      var scores = parts.map(function () { return { right: 0, total: 0 }; });
      active.forEach(function (row) {
        var selected = row.inputs.find(function (entry) { return entry.input.checked; });
        var right = row.item.question.options.find(function (choice) { return choice.correct; });
        var score = scores[row.group];
        score.total++;
        if (selected.choice.correct) score.right++;
        row.inputs.forEach(function (entry) { entry.input.disabled = true; });
        row.feedback.hidden = false;
        row.feedback.appendChild(selected.choice.correct ? text('Đúng', 'Correct', 'strong') :
          h('div', null, [text('Đáp án đúng', 'Correct answer', 'strong'), bi(right.text, 'p')]));
        row.feedback.appendChild(bi(row.item.question.explain, 'p'));
        row.feedback.appendChild(h('a', { href: '#/lesson/' + row.item.lesson },
          bi(KL.nodes[row.item.lesson].title, 'span')));
      });
      optional.disabled = true;
      form.querySelector('[data-act="semester-submit"]').disabled = true;
      result.hidden = false;
      var score = scores.slice(0, 3).reduce(function (sum, part) { return sum + part.right; }, 0);
      result.appendChild(text('Kết quả đề chính · ' + score + '/20', 'Main score · ' + score + '/20', 'h2'));
      result.appendChild(h('ul', null, scores.map(function (part, i) {
        return part.total ? h('li', null, [bi(parts[i].title, 'span'), ' · ' + part.right + '/' + part.total]) : null;
      })));
      result.appendChild(h('button.btn', { type: 'button', onclick: function () { ui.clear(main); KL.views.semesterReview(main); root.scrollTo(0, 0); } },
        text('Làm lại đề', 'Try the test again', 'span')));
      result.focus();
    }

    var number = 0;
    parts.forEach(function (part, i) {
      var section = h('section.semester-part', null, [bi(part.title, 'h2'), part.items.map(function (item) {
        return question(item, ++number, i);
      })]);
      questionsHost.appendChild(section);
      if (i === 3) { extra = section; extra.hidden = true; }
    });
    optional.addEventListener('change', function () { extra.hidden = !optional.checked; });
    page.appendChild(h('section.card', null, [
      h('a', { href: '#/home' }, text('Về trang chủ', 'Back to home', 'span')),
      bi(TITLE, 'h1'),
      text('20 câu · khoảng 30 phút. Làm hết rồi nộp để xem lời giải và điểm từng phần.', '20 questions · about 30 minutes. Submit for explanations and a score for each part.', 'p'),
      text('Đề ôn phần Lý–Hóa trong app. Đối chiếu thêm đề cương của trường nếu có phần Sinh hoặc tự luận.', 'This covers the app’s physics and chemistry topics. Check the school outline for biology or written questions.', 'p'),
      h('label.semester-option', null, [optional, text('Thêm 3 câu Nam châm nếu có trong đề cương', 'Add 3 magnetism questions if on your syllabus', 'span')])
    ]));
    page.appendChild(form);
    main.appendChild(page);
  };

  var showHome = KL.views.home;
  KL.views.home = function (main) {
    showHome(main);
    if (KL.store.active().grade !== 7) return;
    var home = main.querySelector('.home');
    home.insertBefore(h('section.card', { 'data-view': 'semester-entry' }, [
      bi(TITLE, 'h2'), h('a.btn.btn-primary', { href: '#/semester-review' }, text('Làm đề ôn · 20 câu', 'Start practice · 20 questions', 'span'))
    ]), home.firstChild);
  };
})(typeof window === 'undefined' ? globalThis : window);
